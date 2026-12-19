#!/usr/bin/env python3
"""Batch translation pipeline for Before Lang.

Translator: Meta Muse Ember 1.1 (minimal reasoning) via OpenRouter.
Editor:     Google Gemini 3.1 Flash Lite via OpenRouter.

Resumable: each story/language result is cached in /tmp/before-lang/results/.
Final JSON/Markdown batches are written to docs/before-lang/batches/<book>/.
"""
import argparse
import concurrent.futures
import html
import json
import os
import re
import sys
import threading
import time
from pathlib import Path

import requests
from bs4 import BeautifulSoup

ROOT = Path('/home/vigliafg/Documenti/GitHub/langs-fairy-tales')
SRC_DIR = Path('/tmp/before-lang/sources')
RES_DIR = Path('/tmp/before-lang/results')
OUT_DIR = ROOT / 'docs/before-lang/batches'
LOG_PATH = Path('/tmp/before-lang/translation.log')
USAGE_PATH = Path('/tmp/before-lang/usage.jsonl')
KEY_PATH = Path('/home/vigliafg/openr.txt')

KEY = KEY_PATH.read_text().strip()
MODEL_TRANSLATOR = 'meta/muse-ember-1.1'
MODEL_EDITOR = 'google/gemini-3.1-flash-lite'
OPENROUTER_URL = 'https://openrouter.ai/api/v1/chat/completions'

LANGS = ['en', 'it', 'fr', 'de', 'es', 'pt']
LANG_NAMES = {
    'en': 'English', 'it': 'Italian', 'fr': 'French',
    'de': 'German', 'es': 'Spanish', 'pt': 'European Portuguese',
}
LANG_ADJ = {
    'en': 'English', 'it': 'Italian', 'fr': 'French',
    'de': 'German', 'es': 'Spanish', 'pt': 'European Portuguese',
}
SOURCE_LANG_LABEL = {
    'fr': 'French', 'it': '16th-century Italian', 'nap': '17th-century Neapolitan',
    'de': '19th-century German',
}

COLLECTIONS = {
    'perrault': {
        'source_lang': 'fr',
        'title_key': 'title_fr', 'content_key': 'content_fr',
        'preserve_source': False,  # French is modernised by the pipeline (old verse spelling)
        'target_langs': LANGS,
    },
    'straparola': {
        'source_lang': 'it',
        'title_key': 'title_it', 'content_key': 'content_it',
        'preserve_source': True,  # keep original old Italian as 'it'
        'target_langs': ['en', 'fr', 'de', 'es', 'pt'],
    },
    'basile': {
        'source_lang': 'nap',
        'title_key': 'title_nap', 'content_key': 'content_nap',
        'preserve_source': False,  # Neapolitan is not one of the six site languages
        'target_langs': LANGS,
    },
    'grimm': {
        'source_lang': 'de',
        'title_key': 'title_de', 'content_key': 'content_de',
        'preserve_source': True,  # keep original 1857 German as 'de'
        'target_langs': ['en', 'it', 'fr', 'es', 'pt'],
    },
}

COLLECTION_STYLE = {
    'perrault': """Œuvre : Charles Perrault, Histoires ou contes du temps passé / Contes de ma mère l'Oye (1697).
Registre : prose de cour limpide, élégante, concise, ironique et mondaine ; détails concrets précis ; formules et proverbes sans modernisation anachronique ; moralités finales en vers rimés.
Conserver le nombre exact de paragraphes, les blocs de vers (<div class="poem">, <div class="stanza">, <span>) et chaque moralité en vers rimés avec exactement le même nombre de vers. Ne pas transformer les vers en prose.""",
    'straparola': """Opera: Giovanni Francesco Straparola, Le piacevoli notti (1550-1553), edizione Rua.
Registro: novella cinquecentesca italiana, narrazione orale vivace, arguzia, proverbi, meraviglioso, ironia, riferimenti cortigiani. Tradurre l'italiano antico/rinascimentale con precisione filologica, senza banalizzare né censurare i dettagli comici o licenziosi e senza arcaismi forzati nella lingua d'arrivo. I versi/enigmi/madrigali vanno resi in versi, con lo stesso numero esatto di righe e, dove possibile, rima o assonanza. Per l'italiano (it) conservare il testo originale così com'è.""",
    'basile': """Opera: Giambattista Basile, Lo cunto de li cunti / Pentamerone (1634-1636), testo napoletano.
Registro: barocco napoletano, prosa metaforica ed esuberante, iperboli, grottesco, proverbi, giochi verbali, immagini dialettali. Tradurre in lingua letteraria ricca e leggibile, mantenendo la ricchezza barocca e l'ironia, senza appiattire né edulcorare. I proverbi e i versi finali vanno resi in versi con lo stesso numero esatto di righe. Per l'italiano: italiano letterario colto e scorrevole, di sapore barocco ma pienamente comprensibile, non napoletano e senza slang moderno.""",
    'grimm': """Werk: Brüder Grimm, Kinder- und Hausmärchen (1857).
Registrum: schlichte, mündliche Volksmärchenprosa, kurze klare Sätze, Wiederholungen, formelhafte Eingänge, volkstümliche Wendungen, gelegentlich derber Humor; keine viktorianische Beschönigung, keine hinzugefügten Lehren. Lieder, Verse und Reime in Versen mit exakt derselben Zeilenzahl wiedergeben, wenn möglich mit Reim. Den Originaltext (de) unverändert lassen.""",
}


def target_register(lang, collection, source_lang):
    if collection == 'perrault' and lang == 'fr':
        return ("TÂCHE SPÉCIFIQUE FRANÇAIS : moderniser uniquement l'orthographe ancienne et la ponctuation du texte source "
                "(par ex. ſ -> s, & -> et, voyelles nasales anciennes, majuscules de gravure), sans rien réécrire, sans changer "
                "le vocabulaire ni le style, en conservant strictement les paragraphes et chaque vers des moralités à l'identique. "
                "Le corps en prose est déjà en français moderne.")
    notes = {
        'en': "Use clear, slightly classical literary English with natural fairy-tale cadence; avoid Victorian pastiche and modern slang.",
        'it': "Usa un italiano letterario limpido e scorrevole, con cadenza fiabesca naturale; evita arcaismi forzati e colloquialismi moderni.",
        'fr': "Use a clear literary French with classic fairy-tale cadence; avoid modern slang and forced archaisms.",
        'de': "Use literary German with Präteritum narration, clear rhythm and natural fairy-tale tone; avoid modern slang.",
        'es': "Usa un español literario clásico de narración en pasado («Érase una vez…»), léxico limpio, sin modismos modernos.",
        'pt': "Use European Portuguese literary prose in the past tense; avoid Brazilian gerunds and constructions, and modern slang.",
    }
    return notes[lang]


def log(msg):
    line = time.strftime('[%H:%M:%S] ') + msg
    print(line, flush=True)
    try:
        with LOG_PATH.open('a', encoding='utf-8') as f:
            f.write(line + '\n')
    except Exception:
        pass


_usage_lock = threading.Lock()


def record_usage(model, usage, task_id):
    try:
        rec = {
            'time': time.time(), 'model': model, 'task': task_id,
            'prompt_tokens': usage.get('prompt_tokens'),
            'completion_tokens': usage.get('completion_tokens'),
            'cost': usage.get('cost'),
            'reasoning_tokens': (usage.get('completion_tokens_details') or {}).get('reasoning_tokens', 0),
        }
        with _usage_lock:
            with USAGE_PATH.open('a', encoding='utf-8') as f:
                f.write(json.dumps(rec, ensure_ascii=False) + '\n')
    except Exception:
        pass


def estimate_max_tokens(source_html, multiplier=4.2):
    text = BeautifulSoup(source_html, 'lxml').get_text(' ', strip=True)
    words = len(re.findall(r"\w+", text, re.UNICODE))
    # generous cap: output is in another language plus HTML markup; reasoning minimal
    return max(2500, min(60000, int(words * multiplier) + 1800))


def call_openrouter(model, messages, max_tokens, temperature, effort=None, task_id=''):
    """Return parsed JSON object {title, content} from a structured chat completion."""
    schema = {
        'type': 'object',
        'properties': {'title': {'type': 'string'}, 'content': {'type': 'string'}},
        'required': ['title', 'content'],
        'additionalProperties': False,
    }
    payload = {
        'model': model,
        'messages': messages,
        'max_tokens': max_tokens,
        'temperature': temperature,
        'response_format': {
            'type': 'json_schema',
            'json_schema': {'name': 'translation_result', 'strict': True, 'schema': schema},
        },
    }
    if effort:
        payload['reasoning'] = {'effort': effort}
    headers = {
        'Authorization': 'Bearer ' + KEY,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://lang-folktale-library.vigliafg.workers.dev/',
        'X-Title': 'Before Lang literary translation',
    }
    last_err = None
    for attempt in range(7):
        try:
            r = requests.post(OPENROUTER_URL, headers=headers, json=payload, timeout=240)
            if r.status_code == 429 or r.status_code >= 500:
                wait = min(60, 3 * (2 ** attempt))
                try:
                    ra = r.headers.get('Retry-After')
                    if ra and ra.isdigit():
                        wait = max(wait, int(ra))
                except Exception:
                    pass
                log(f'HTTP {r.status_code} {model} {task_id}; retry in {wait}s')
                time.sleep(wait)
                continue
            if r.status_code != 200:
                body = r.text[:800]
                raise RuntimeError(f'HTTP {r.status_code}: {body}')
            data = r.json()
            usage = data.get('usage') or {}
            record_usage(model, usage, task_id)
            if not usage.get('prompt_tokens'):
                raise ValueError(f'provider returned empty usage / likely safety truncation')
            choice = data['choices'][0]
            finish = choice.get('finish_reason')
            msg = choice['message']
            content = msg.get('content')
            if finish == 'length' or not content:
                if max_tokens < 62000:
                    new_max = min(64000, int(max_tokens * 1.6) + 1000)
                    log(f'length/empty {model} {task_id} (finish={finish}, max={max_tokens}); raising to {new_max}')
                    max_tokens = new_max
                    payload['max_tokens'] = max_tokens
                    continue
                raise RuntimeError(f'empty/truncated response (finish={finish})')
            text = content.strip()
            text = re.sub(r'^```(?:json)?\s*', '', text)
            text = re.sub(r'\s*```$', '', text)
            try:
                obj = json.loads(text, strict=False)
            except Exception:
                # try to strip any leading/trailing chatter
                start = text.find('{')
                end = text.rfind('}')
                if start != -1 and end > start:
                    candidate = text[start:end+1]
                    try:
                        obj = json.loads(candidate, strict=False)
                    except Exception as e2:
                        raise ValueError(f'response is not JSON: {e2}: ' + text[:240])
                else:
                    raise ValueError('response is not JSON (unclosed): ' + text[:240])
            if not isinstance(obj, dict) or not isinstance(obj.get('title'), str) or not isinstance(obj.get('content'), str):
                raise ValueError('invalid JSON schema keys: ' + str(obj)[:200])
            return obj, usage
        except Exception as e:
            last_err = e
            if isinstance(e, (KeyboardInterrupt, SystemExit)):
                raise
            # do not retry schema/parse failures internally: outer validation loops retry with feedback
            if 'not JSON' in str(e) or 'invalid JSON' in str(e) or 'empty usage' in str(e) or 'invalid JSON schema' in str(e):
                raise
            # network errors: retry with backoff
            if attempt < 6:
                wait = min(30, 2 * (attempt + 1))
                log(f'ERR {model} {task_id} attempt {attempt+1}: {str(e)[:180]}; retry {wait}s')
                time.sleep(wait)
            else:
                break
    raise RuntimeError(f'OpenRouter call failed for {model} {task_id}: {last_err}')


def plain_text(html_str):
    return BeautifulSoup(html_str, 'html.parser').get_text(' ', strip=True)


def html_stats(html_str):
    soup = BeautifulSoup(html_str, 'html.parser')
    plain = html.unescape(soup.get_text(' ', strip=True))
    return {
        'paragraphs': len(soup.find_all('p')),
        'poems': len(soup.select('div.poem')),
        'stanza_lines': len(soup.select('div.poem span')),
        'headings': len(soup.find_all('h3')),
        'words': len(re.findall(r"[A-Za-zÀ-ÖØ-öø-ÿĀ-ž0-9]+(?:[’'\-][A-Za-zÀ-ÖØ-öø-ÿĀ-ž0-9]+)*", plain)),
    }


def tag_counts(soup):
    return {
        'p': len(soup.find_all('p')),
        'h3': len(soup.find_all('h3')),
        'poem': len(soup.select('div.poem')),
        'stanza': len(soup.select('div.stanza')),
        'line': len(soup.select('div.poem span')),
        'em': len(soup.find_all(['em', 'i'])),
    }


def validate_translation(source_html, out_html, source_title, out_title, target_lang, source_lang):
    errs = []
    if not out_html or not out_html.strip():
        return ['empty content']
    if '```' in out_html or '<html' in out_html.lower() or '<body' in out_html.lower():
        errs.append('markdown fence or html/body wrapper present')
    try:
        src = BeautifulSoup(source_html, 'html.parser')
        out = BeautifulSoup(out_html, 'html.parser')
    except Exception as e:
        return [f'HTML parse error: {e}']
    allowed = {'p', 'div', 'span', 'h3', 'em', 'i', 'strong'}
    for tag in out.find_all(True):
        if tag.name not in allowed:
            errs.append(f'disallowed tag <{tag.name}>')
            break
        if tag.name == 'div' and 'poem' not in (tag.get('class') or []) and 'stanza' not in (tag.get('class') or []):
            errs.append(f'unexpected div class {tag.get("class")}')
            break
    sc = tag_counts(src)
    oc = tag_counts(out)
    for k in ['p', 'h3', 'poem']:
        if sc[k] != oc[k]:
            errs.append(f'{k} count mismatch: source={sc[k]} output={oc[k]}')
    line_diff = abs(sc['line'] - oc['line'])
    line_tol = 0 if sc['line'] <= 60 else min(4, max(1, int(sc['line'] * 0.006)))
    if line_diff > line_tol:
        errs.append(f'line count mismatch: source={sc["line"]} output={oc["line"]}')
    # no empty paragraphs
    for i, p in enumerate(out.find_all('p')):
        if not clean_ws(p.get_text(' ', strip=True)):
            errs.append(f'empty paragraph #{i+1}')
            break
    for i, line in enumerate(out.select('div.poem span')):
        if not clean_ws(line.get_text(' ', strip=True)):
            errs.append(f'empty verse line #{i+1}')
            break
    # check paragraph content non-junk
    src_plain = clean_ws(src.get_text(' ', strip=True))
    out_plain = clean_ws(out.get_text(' ', strip=True))
    if not out_plain:
        errs.append('no text content')
    elif len(src_plain) > 80 and len(out_plain) < len(src_plain) * 0.20:
        errs.append(f'output suspiciously short ({len(out_plain)} vs source {len(src_plain)} chars)')
    for bad in ['{{', '}}', '[p.', 'Page:', 'https://']:
        if bad in out_plain:
            errs.append(f'source markup artifact present: {bad}')
            break
    if not out_title or not out_title.strip():
        errs.append('empty title')
    # no source-language untranslated copy check only for obvious full-copy
    if target_lang != source_lang and len(src_plain) > 300 and out_plain == src_plain:
        errs.append('body is identical to source (untranslated)')
    return errs


def clean_ws(s):
    return re.sub(r'\s+', ' ', s).strip()


def translator_messages(collection, item, target_lang, source_title, source_html, feedback=None):
    src_lang = COLLECTIONS[collection]['source_lang']
    style = COLLECTION_STYLE[collection]
    reg = target_register(target_lang, collection, src_lang)
    feedback_block = ''
    if feedback:
        feedback_block = "\n\nThe previous attempt had structural problems that MUST be fixed:\n- " + "\n- ".join(feedback)
    ssrc = BeautifulSoup(source_html, 'html.parser')
    struct_line = (f"\nSTRUCTURE TO PRESERVE EXACTLY: {len(ssrc.find_all('p'))} <p> blocks, "
                   f"{len(ssrc.find_all('h3'))} <h3> headings, {len(ssrc.select('div.poem'))} poem blocks, "
                   f"{len(ssrc.select('div.stanza'))} stanzas, {len(ssrc.select('div.poem span'))} verse lines.")
    system = (
        f"You are a master literary translator specializing in classic European fairy tales and early modern literature. "
        f"You translate directly from the source language ({SOURCE_LANG_LABEL.get(src_lang, src_lang)}) into {LANG_NAMES[target_lang]}.\n\n"
        f"WORK AND STYLE:\n{style}\n\n"
        f"TARGET-LANGUAGE REGISTER ({LANG_NAMES[target_lang]}):\n{reg}\n\n"
        "STRICT OUTPUT CONTRACT:\n"
        "1. Return ONLY a JSON object with keys \"title\" (natural translated title) and \"content\" (translated HTML body).\n"
        "2. Preserve the HTML structure EXACTLY: same number and order of <p>, <h3>, <div class=\"poem\">, <div class=\"stanza\"> and <span> verse lines. Never merge, split, add or drop paragraphs, stanzas, verses or headings. Do not add inline <br>, lists, links or any tags other than those present in the source (<p>, <h3>, <div class=\"poem\">, <div class=\"stanza\">, <span>, <em>).\n"
        "3. Translate the full content faithfully, with no summaries, omissions, additions, notes, footnotes, prefaces, commentary or translator explanations.\n"
        "4. VERSE / POEMS: when the source contains <div class=\"poem\"> or verse lines, you MUST render them as authentic verse in the target language, not literal prose broken into lines. Preserve the exact number of lines and stanzas, preserve the meaning, but use meter, rhythm and a rhyme scheme comparable to the original (rhyming endings or rich assonance wherever the original rhymes). Revise any flat or non-rhyming verse before answering.\n"
        "5. Keep dialogue punctuation with em dashes (—), typographic quotes where natural, and consistent names/terms throughout.\n"
        "6. No Markdown, no code fences, no extra text outside the JSON object."
        + struct_line + feedback_block
    )
    user = (
        f"TARGET LANGUAGE: {LANG_ADJ[target_lang]}\n"
        f"SOURCE TITLE: {source_title}\n"
        f"SOURCE HTML:\n{source_html}"
    )
    return [{'role': 'system', 'content': system}, {'role': 'user', 'content': user}]


def editor_messages(collection, item, target_lang, source_title, source_html, draft_title, draft_content, feedback=None):
    src_lang = COLLECTIONS[collection]['source_lang']
    style = COLLECTION_STYLE[collection]
    reg = target_register(target_lang, collection, src_lang)
    feedback_block = ''
    if feedback:
        feedback_block = "\n\nThe previous edited output failed structural validation; fix it:\n- " + "\n- ".join(feedback)
    ssrc = BeautifulSoup(source_html, 'html.parser')
    struct_line = (f"\nSTRUCTURE TO PRESERVE EXACTLY: {len(ssrc.find_all('p'))} <p> blocks, "
                   f"{len(ssrc.find_all('h3'))} <h3> headings, {len(ssrc.select('div.poem'))} poem blocks, "
                   f"{len(ssrc.select('div.stanza'))} stanzas, {len(ssrc.select('div.poem span'))} verse lines. "
                   "Do not merge or split stanzas or lines unless they exceed the exact counts above.")
    system = (
        f"You are a senior bilingual literary editor and native speaker of {LANG_NAMES[target_lang]}, reviewing a translation "
        f"from {SOURCE_LANG_LABEL.get(src_lang, src_lang)} into {LANG_NAMES[target_lang]} for publication (target quality 8.5/10).\n\n"
        f"WORK AND STYLE:\n{style}\n\n"
        f"TARGET-LANGUAGE REGISTER ({LANG_NAMES[target_lang]}):\n{reg}\n\n"
        "EDITORIAL TASK:\n"
        "- Compare the SOURCE and the DRAFT carefully. Correct every mistranslation, omission, addition, wrong tone, awkward literal phrasing, inconsistent proper name, weak rhythm, faulty rhyme or punctuation error.\n"
        "- Preserve the author's style and all details; do not simplify, censor or add explanations.\n"
        "- VERSE / POEMS: keep the exact verse line count and stanza count, and actively improve rhyme, meter and poetic diction so the target verse sounds like real rhyming poetry (not a literal prose gloss cut into lines). Preserve faithful meaning and the original's rhetorical shape.\n"
        "- Keep the HTML structure EXACTLY as in the source: same number and order of <p>, <h3>, <div class=\"poem\">, <div class=\"stanza\">, <span> lines; only allowed tags are <p>, <h3>, <div class=\"poem\">, <div class=\"stanza\">, <span>, <em>.\n"
        "- Return ONLY a JSON object with keys \"title\" and \"content\" containing the corrected final title and final HTML body. No Markdown, no code fences, no commentary."
        + struct_line + feedback_block
    )
    user = (
        f"TARGET LANGUAGE: {LANG_ADJ[target_lang]}\n\n"
        f"SOURCE TITLE:\n{source_title}\n\n"
        f"SOURCE HTML:\n{source_html}\n\n"
        f"DRAFT TITLE:\n{draft_title}\n\n"
        f"DRAFT HTML:\n{draft_content}"
    )
    return [{'role': 'system', 'content': system}, {'role': 'user', 'content': user}]


def task_cache_path(collection, slug, lang):
    return RES_DIR / collection / slug / f'{lang}.json'


def atomic_write_json(path, obj):
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_suffix(path.suffix + '.tmp')
    tmp.write_text(json.dumps(obj, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    tmp.replace(path)


def translate_task(collection, item, target_lang):
    """Translate and editorially review one story into one language. Cached."""
    cfg = COLLECTIONS[collection]
    slug = item['slug']
    cache = task_cache_path(collection, slug, target_lang)
    if cache.exists():
        try:
            cached = json.loads(cache.read_text())
            if cached.get('status') == 'done' and cached.get('content'):
                return cached
        except Exception:
            pass

    src_lang = cfg['source_lang']
    source_title = item[cfg['title_key']]
    source_html = item[cfg['content_key']]

    # source language preserved, no API call
    if target_lang == src_lang and cfg.get('preserve_source'):
        res = {
            'status': 'done', 'lang': target_lang, 'title': source_title,
            'content': source_html, 'model_translator': 'source-preserved',
            'model_editor': 'none', 'attempts': 0,
        }
        atomic_write_json(cache, res)
        return res

    task_id = f'{collection}/{slug}/{target_lang}'
    max_tok = estimate_max_tokens(source_html)
    log(f'START {task_id} (max_tokens~{max_tok})')

    # 1. Translation with validation / retries
    feedback = None
    draft = None
    draft_errs = None
    trans_attempts = 0
    for attempt in range(3):
        trans_attempts += 1
        msgs = translator_messages(collection, item, target_lang, source_title, source_html, feedback)
        try:
            obj, usage = call_openrouter(MODEL_TRANSLATOR, msgs, max_tok, temperature=0.18, effort='minimal', task_id=task_id)
        except Exception as e:
            log(f'TRANSLATOR call failed {task_id} attempt {attempt+1}: {str(e)[:200]}')
            feedback = [f'previous response failed: {str(e)[:120]}']
            continue
        errs = validate_translation(source_html, obj['content'], source_title, obj['title'], target_lang, src_lang)
        if not errs:
            draft = obj
            draft_errs = []
            break
        draft = obj
        draft_errs = errs
        feedback = errs
        log(f'VALIDATION translator {task_id} attempt {attempt+1}: {errs[:4]}')
    if draft is None:
        raise RuntimeError(f'translation failed for {task_id}: {draft_errs}')

    # 2. Editorial review (or structural repair if draft still invalid)
    final = draft
    edit_attempts = 0
    feedback = None if not draft_errs else draft_errs
    for attempt in range(2):
        edit_attempts += 1
        msgs = editor_messages(collection, item, target_lang, source_title, source_html,
                               draft['title'], draft['content'], feedback)
        try:
            obj, usage = call_openrouter(MODEL_EDITOR, msgs, max_tok + 1000, temperature=0.08, effort=None, task_id=task_id + '/edit')
        except Exception as e:
            log(f'EDITOR call failed {task_id} attempt {attempt+1}: {str(e)[:200]}')
            feedback = [f'previous editor response failed: {str(e)[:120]}']
            continue
        errs = validate_translation(source_html, obj['content'], source_title, obj['title'], target_lang, src_lang)
        if not errs:
            final = obj
            break
        feedback = errs
        log(f'VALIDATION editor {task_id} attempt {attempt+1}: {errs[:4]}')
    else:
        # editors failed structure: if translator draft was valid use it, else retry/edit failure
        if not draft_errs:
            log(f'EDITOR structural failure for {task_id}; keeping valid translator draft')
            final = draft
        else:
            raise RuntimeError(f'editor failed and draft invalid for {task_id}: {feedback}')

    res = {
        'status': 'done',
        'lang': target_lang,
        'title': final['title'].strip(),
        'content': final['content'].strip(),
        'model_translator': MODEL_TRANSLATOR,
        'model_editor': MODEL_EDITOR,
        'translator_attempts': trans_attempts,
        'editor_attempts': edit_attempts,
        'stats': html_stats(final['content']),
    }
    atomic_write_json(cache, res)
    log(f'DONE {task_id} title={res["title"][:60]!r} words={res["stats"]["words"]}')
    return res


def maybe_write_batch(collection, item, cfg, results, lock):
    slug = item['slug']
    need_langs = LANGS
    caches = {}
    for lang in need_langs:
        p = task_cache_path(collection, slug, lang)
        if not p.exists():
            return
        try:
            c = json.loads(p.read_text())
            if c.get('status') != 'done' or not c.get('content'):
                return
            caches[lang] = c
        except Exception:
            return
    # Verify all six present
    if len(caches) != 6:
        return
    with lock:
        out_dir = OUT_DIR / collection
        out_dir.mkdir(parents=True, exist_ok=True)
        out_path = out_dir / f'{slug}.json'
        if out_path.exists():
            try:
                existing = json.loads(out_path.read_text())
                if existing.get('status') == 'translated-v1' and len(existing.get('contents', {})) == 6:
                    return
            except Exception:
                pass
        data = {
            'status': 'translated-v1',
            'book': collection,
            'order': item['order'],
            'slug': slug,
            'source': {cfg['source_lang']: item.get('meta', {})},
            'titles': {lang: caches[lang]['title'] for lang in LANGS},
            'contents': {lang: caches[lang]['content'] for lang in LANGS},
            'stats': {lang: caches[lang].get('stats') or html_stats(caches[lang]['content']) for lang in LANGS},
        }
        atomic_write_json(out_path, data)
        # Markdown readable version
        md = [f"# Before Lang · {collection} · {item['order']} · {data['titles'].get('en') or data['titles'].get(cfg['source_lang'])}", '']
        md.append(f"- **Raccolta**: {collection}")
        md.append(f"- **Ordine**: {item['order']}")
        md.append(f"- **Slug**: {slug}")
        md.append('')
        md.append('---')
        md.append('')
        md_names = {'fr': 'Français', 'en': 'English', 'it': 'Italiano', 'de': 'Deutsch', 'es': 'Español', 'pt': 'Português'}
        for lang in LANGS:
            md.append(f"## {md_names[lang]}")
            md.append('')
            md.append(f"### {data['titles'][lang]}")
            md.append('')
            md.append(data['contents'][lang])
            md.append('')
            md.append('---')
            md.append('')
        (out_dir / f'{slug}.md').write_text('\n'.join(md), encoding='utf-8')
        log(f'BATCH WRITTEN {collection}/{slug}.json')


def process_collection(collection, max_workers, limit=None, overwrite=False):
    src_path = SRC_DIR / f'{collection}.json'
    if not src_path.exists():
        log(f'NO SOURCE for {collection}')
        return
    src = json.loads(src_path.read_text())
    items = src['items']
    if limit:
        items = items[:limit]
    cfg = COLLECTIONS[collection]
    log(f'=== {collection}: {len(items)} stories, langs {LANGS} ===')
    tasks = []
    for item in items:
        for lang in LANGS:
            cache = task_cache_path(collection, item['slug'], lang)
            if overwrite and cache.exists():
                cache.unlink()
            tasks.append((collection, item, lang))
    lock = threading.Lock()
    done_count = 0
    total = len(tasks)
    errors = []
    # deterministic shuffle? submit order by language grouping to get first stories complete early
    # Process per story: all langs order; tasks submitted in list order (items sorted order).
    with concurrent.futures.ThreadPoolExecutor(max_workers=max_workers) as ex:
        fut_map = {ex.submit(translate_task, c, it, lang): (it, lang) for (c, it, lang) in tasks}
        for fut in concurrent.futures.as_completed(fut_map):
            item, lang = fut_map[fut]
            done_count += 1
            try:
                fut.result()
                maybe_write_batch(collection, item, cfg, None, lock)
            except Exception as e:
                log(f'FAILED {collection}/{item["slug"]}/{lang}: {e}')
                errors.append((item['slug'], lang, str(e)))
            if done_count % 25 == 0 or done_count == total:
                log(f'PROGRESS {collection} {done_count}/{total} (errors={len(errors)})')
    log(f'=== {collection} FINISHED: {done_count}/{total}, errors={len(errors)} ===')
    if errors:
        (Path('/tmp/before-lang') / f'errors_{collection}.json').write_text(json.dumps(errors, ensure_ascii=False, indent=2))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('collections', nargs='+', choices=list(COLLECTIONS.keys()))
    ap.add_argument('--workers', type=int, default=32)
    ap.add_argument('--limit', type=int, default=None)
    ap.add_argument('--overwrite', action='store_true')
    args = ap.parse_args()
    for c in args.collections:
        process_collection(c, args.workers, limit=args.limit, overwrite=args.overwrite)
    log('ALL REQUESTED COLLECTIONS COMPLETE')


if __name__ == '__main__':
    main()
