#!/usr/bin/env python3
"""Translate Pitrè's 300 Sicilian tales in two stages:

1. Sicilian -> current Italian (Meta Muse Ember 1.1, minimal reasoning; Gemini 3.1 Flash Lite editor).
2. Current Italian -> English, French, German, Spanish, Portuguese.

Curator annotations (VARIANTI E RISCONTRI + Pitrè's footnotes) are kept in their
original Italian and stored separately, attached to each story.
"""
import argparse
import concurrent.futures
import json
import re
import sys
import threading
import time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import translate as base
from translate import LANGS, LANG_NAMES, LANG_ADJ

ROOT = Path('/home/vigliafg/Documenti/GitHub/langs-fairy-tales')
SRC = Path('/tmp/before-lang/sources/pitre.json')
RES = Path('/tmp/before-lang/results/pitre')
OUT = ROOT / 'docs/before-lang/batches/pitre'
OTHER_LANGS = ['en', 'fr', 'de', 'es', 'pt']


def log(*a):
    base.log(*a)


def ensure_dirs():
    RES.mkdir(parents=True, exist_ok=True)
    OUT.mkdir(parents=True, exist_ok=True)


def task_cache(slug, lang):
    return RES / slug / f'{lang}.json'


def atomic(path, obj):
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_suffix(path.suffix + '.tmp')
    tmp.write_text(json.dumps(obj, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    tmp.replace(path)


def register_notes(lang):
    notes = {
        'en': "Use clear, vivid literary English with a natural oral storytelling rhythm; avoid modern slang and over-Victorian phrasing.",
        'fr': "Use a clear, vivid literary French with a natural oral storytelling rhythm; avoid modern slang and heavy archaisms.",
        'de': "Use literary German with natural oral storytelling rhythm, clear syntax; avoid modern slang.",
        'es': "Use clear literary Spanish with natural oral storytelling rhythm; avoid modern slang and forced archaic forms.",
        'pt': "Use European Portuguese literary prose with natural oral storytelling rhythm; avoid Brazilian gerunds/constructions and modern slang.",
    }
    return notes[lang]


def translator_messages(stage, target_lang, source_title, source_html, feedback=None):
    fb = ''
    if feedback:
        fb = "\n\nThe previous attempt had structural problems that MUST be fixed:\n- " + "\n- ".join(feedback)
    if stage == 'it':
        system = (
            "Sei un traduttore letterario ed editore specializzato nella narrativa popolare siciliana dell'Ottocento. "
            "Traduci integralmente dal siciliano di Giuseppe Pitrè all'italiano corrente, chiaro e scorrevole.\n\n"
            "STILE E REGISTRO:\n"
            "- conserva il sapore popolare, l'andamento orale, le formule, i proverbi, le ripetizioni, l'ironia e la vivacità del racconto;\n"
            "- non toscanizzare, non cancellare i tratti siciliani, non edulcorare e non censurare dettagli crudi o comici;\n"
            "- evita arcaismi forzati e italiano burocratico; nomi propri e toponimi siciliani restano invariati;\n"
            "- i versi, le filastrocche e i proverbi in versi devono restare versi (stesso numero di righe/paragrafi);\n"
            "- non aggiungere note, spiegazioni o commenti nel corpo; traduci anche il titolo in italiano corrente.\n\n"
            "CONTRATTO DI OUTPUT:\n"
            "Restituisci SOLO un oggetto JSON con chiavi \"title\" e \"content\" (HTML tradotto). "
            "Conserva esattamente il numero e l'ordine dei blocchi <p> del testo fonte; nessun blocco in più o in meno, nessun tag estraneo (usa solo <p> ed eventuali <em>); nessun markdown, nessuna nota, nessun commento."
            + fb
        )
        user = f"LINGUA D'ARRIVO: italiano corrente\nTITOLO SICILIANO: {source_title}\nTESTO SICILIANO (HTML):\n{source_html}"
    else:
        sys_prompt = (
            f"Sei un traduttore letterario specializzato in fiabe e racconti popolari. Traduci dall'italiano corrente in {LANG_NAMES[target_lang]}.\n\n"
            "OPERA: Giuseppe Pitrè, Fiabe, novelle e racconti popolari siciliani (1875). Il testo di partenza è la versione italiana corrente della fiaba siciliana.\n"
            "STILE E REGISTRO:\n"
            "- narrazione folklorica vivace, orale, con formule, proverbi, ripetizioni, ironia e dettagli concreti; non edulcorare e non censurare;\n"
            "- evita un registro troppo letterario o vittoriano e evita slang moderno; mantieni i nomi propri e i toponimi siciliani;\n"
            f"- {register_notes(target_lang)}\n"
            "- i versi, le filastrocche e i proverbi in versi restano versi (stesso numero di righe/paragrafi);\n"
            "- traduci anche il titolo in modo naturale.\n\n"
            "CONTRATTO DI OUTPUT:\n"
            "Restituisci SOLO un oggetto JSON con chiavi \"title\" e \"content\" (HTML tradotto). "
            "Conserva esattamente il numero e l'ordine dei blocchi <p> del testo fonte; nessun blocco in più o in meno, nessun tag estraneo (usa solo <p> ed eventuali <em>); nessun markdown, nessuna nota, nessun commento."
            + fb
        )
        system = sys_prompt
        user = f"LINGUA D'ARRIVO: {LANG_NAMES[target_lang]}\nTITOLO ITALIANO: {source_title}\nTESTO ITALIANO (HTML):\n{source_html}"
    return [{'role': 'system', 'content': system}, {'role': 'user', 'content': user}]


def editor_messages(stage, target_lang, source_title, source_html, draft_title, draft_content, feedback=None):
    fb = ''
    if feedback:
        fb = "\n\nIl precedente output non ha superato la validazione strutturale; correggi:\n- " + "\n- ".join(feedback)
    if stage == 'it':
        system = (
            "Sei un editor letterario madrelingua italiano, revisore di traduzioni dal siciliano all'italiano corrente. "
            "Confronta il TESTO SICILIANO e la BOZZA ITALIANA e restituisci la versione finale pubblicabile (qualità target 8,5/10).\n\n"
            "CONTROLLA E CORREGGI:\n"
            "- fedeltà al testo siciliano (nessuna omissione, aggiunta o interpretazione arbitraria);\n"
            "- italiano corrente scorrevole ma fedele al registro popolare, all'oralità, ai proverbi e all'ironia;\n"
            "- nomi propri e toponimi; punteggiatura, dialoghi con trattino lungo (—);\n"
            "- eventuali versi/filastrocche: stesso numero di righe/paragrafi;\n"
            "- NON aggiungere note o commenti; non censurare.\n\n"
            "STRUTTURA: conserva esattamente il numero e l'ordine dei blocchi <p> del fonte (solo <p>, eventuale <em>), nessun tag estraneo, nessun markdown. "
            "Restituisci SOLO un oggetto JSON con chiavi \"title\" e \"content\"."
            + fb
        )
        user = (
            f"TITOLO SICILIANO:\n{source_title}\n\nTESTO SICILIANO (HTML):\n{source_html}\n\n"
            f"TITOLO BOZZA:\n{draft_title}\n\nBOZZA ITALIANA (HTML):\n{draft_content}"
        )
    else:
        system = (
            f"Sei un editor letterario madrelingua di {LANG_NAMES[target_lang]}, revisore di traduzioni di fiabe popolari. "
            f"Confronta il TESTO ITALIANO e la BOZZA in {LANG_NAMES[target_lang]} e restituisci la versione finale pubblicabile (qualità target 8,5/10).\n\n"
            "CONTROLLA E CORREGGI:\n"
            "- fedeltà al testo italiano (nessuna omissione, aggiunta o spiegazione);\n"
            "- registro popolare e orale vivo, naturale nella lingua d'arrivo; evita edulcorazioni, vittorianesimo e slang moderno;\n"
            "- nomi propri, toponimi, proverbi e ripetizioni; punteggiatura e dialoghi coerenti;\n"
            "- versi/filastrocche: stesso numero di righe/paragrafi;\n"
            f"- {register_notes(target_lang)}\n\n"
            "STRUTTURA: conserva esattamente il numero e l'ordine dei blocchi <p> del fonte (solo <p>, eventuale <em>), nessun tag estraneo, nessun markdown. "
            "Restituisci SOLO un oggetto JSON con chiavi \"title\" e \"content\"."
            + fb
        )
        user = (
            f"TITOLO ITALIANO:\n{source_title}\n\nTESTO ITALIANO (HTML):\n{source_html}\n\n"
            f"TITOLO BOZZA:\n{draft_title}\n\nBOZZA {LANG_NAMES[target_lang].upper()} (HTML):\n{draft_content}"
        )
    return [{'role': 'system', 'content': system}, {'role': 'user', 'content': user}]


def translate_task(item, target_lang):
    ensure_dirs()
    slug = item['slug']
    cache = task_cache(slug, target_lang)
    if cache.exists():
        try:
            c = json.loads(cache.read_text())
            if c.get('status') == 'done' and c.get('content'):
                return c
        except Exception:
            pass

    if target_lang == 'it':
        stage = 'it'
        source_lang = 'scn'
        source_title = item['title_scn']
        source_html = item['content_scn']
    else:
        stage = 'other'
        source_lang = 'it'
        it_cache = task_cache(slug, 'it')
        if not it_cache.exists():
            return {'status': 'waiting', 'lang': target_lang}
        it = json.loads(it_cache.read_text())
        if it.get('status') != 'done' or not it.get('content'):
            return {'status': 'waiting', 'lang': target_lang}
        source_title = it['title']
        source_html = it['content']

    task_id = f'pitre/{slug}/{target_lang}'
    max_tok = base.estimate_max_tokens(source_html)
    log(f'START {task_id} (max_tokens~{max_tok})')

    feedback = None
    draft = None
    draft_errs = None
    trans_attempts = 0
    for attempt in range(3):
        trans_attempts += 1
        msgs = translator_messages(stage, target_lang, source_title, source_html, feedback)
        try:
            obj, usage = base.call_openrouter(base.MODEL_TRANSLATOR, msgs, max_tok, temperature=0.18, effort='minimal', task_id=task_id)
        except Exception as e:
            log(f'TRANSLATOR call failed {task_id} attempt {attempt+1}: {str(e)[:200]}')
            feedback = [f'previous response failed: {str(e)[:120]}']
            continue
        errs = base.validate_translation(source_html, obj['content'], source_title, obj['title'], target_lang, source_lang)
        draft = obj
        draft_errs = errs
        if not errs:
            break
        feedback = errs
        log(f'VALIDATION translator {task_id} attempt {attempt+1}: {errs[:4]}')
    if draft is None:
        raise RuntimeError(f'translation failed for {task_id}: {draft_errs}')

    final = draft
    edit_attempts = 0
    feedback = None if not draft_errs else draft_errs
    for attempt in range(2):
        edit_attempts += 1
        msgs = editor_messages(stage, target_lang, source_title, source_html, draft['title'], draft['content'], feedback)
        try:
            obj, usage = base.call_openrouter(base.MODEL_EDITOR, msgs, max_tok + 1000, temperature=0.08, effort=None, task_id=task_id + '/edit')
        except Exception as e:
            log(f'EDITOR call failed {task_id} attempt {attempt+1}: {str(e)[:200]}')
            feedback = [f'previous editor response failed: {str(e)[:120]}']
            continue
        errs = base.validate_translation(source_html, obj['content'], source_title, obj['title'], target_lang, source_lang)
        if not errs:
            final = obj
            break
        feedback = errs
        log(f'VALIDATION editor {task_id} attempt {attempt+1}: {errs[:4]}')
    else:
        if not draft_errs:
            log(f'EDITOR structural failure for {task_id}; keeping valid translator draft')
        else:
            raise RuntimeError(f'editor failed and draft invalid for {task_id}: {feedback}')

    res = {
        'status': 'done', 'lang': target_lang,
        'title': final['title'].strip(),
        'content': final['content'].strip(),
        'model_translator': base.MODEL_TRANSLATOR,
        'model_editor': base.MODEL_EDITOR,
        'translator_attempts': trans_attempts,
        'editor_attempts': edit_attempts,
        'stats': base.html_stats(final['content']),
    }
    atomic(cache, res)
    log(f'DONE {task_id} title={res["title"][:60]!r} words={res["stats"]["words"]}')
    return res


def run_phase(items, langs, workers, label):
    tasks = []
    for item in items:
        for lang in langs:
            cache = task_cache(item['slug'], lang)
            if lang != 'it':
                ic = task_cache(item['slug'], 'it')
                if not ic.exists():
                    continue
            if cache.exists():
                try:
                    c = json.loads(cache.read_text())
                    if c.get('status') == 'done' and c.get('content'):
                        continue
                except Exception:
                    pass
            tasks.append((item, lang))
    log(f'=== phase {label}: {len(tasks)} tasks, workers={workers} ===')
    errors = []
    lock = threading.Lock()
    done = 0
    with concurrent.futures.ThreadPoolExecutor(max_workers=workers) as ex:
        futs = {ex.submit(translate_task, it, lang): (it, lang) for it, lang in tasks}
        for f in concurrent.futures.as_completed(futs):
            it, lang = futs[f]
            done += 1
            try:
                f.result()
            except Exception as e:
                log(f'FAILED pitre/{it["slug"]}/{lang}: {e}')
                with lock:
                    errors.append((it['slug'], lang, str(e)))
            if done % 25 == 0 or done == len(tasks):
                log(f'PROGRESS {label} {done}/{len(tasks)} errors={len(errors)}')
    log(f'=== phase {label} finished: {done}/{len(tasks)}, errors={len(errors)} ===')
    return errors


def write_batches(items):
    ensure_dirs()
    nwritten = 0
    all_langs = ['scn'] + LANGS
    for item in items:
        slug = item['slug']
        caches = {}
        ok = True
        for lang in LANGS:
            p = task_cache(slug, lang)
            if not p.exists():
                ok = False; break
            c = json.loads(p.read_text())
            if c.get('status') != 'done' or not c.get('content'):
                ok = False; break
            caches[lang] = c
        if not ok:
            continue
        titles = {'scn': item['title_scn'], **{l: caches[l]['title'] for l in LANGS}}
        contents = {'scn': item['content_scn'], **{l: caches[l]['content'] for l in LANGS}}
        stats = {'scn': base.html_stats(item['content_scn']), **{l: (caches[l].get('stats') or base.html_stats(caches[l]['content'])) for l in LANGS}}
        data = {
            'status': 'translated-v1',
            'book': 'pitre',
            'order': item['order'],
            'slug': slug,
            'source_language': 'scn',
            'source': {
                'scn': 'Giuseppe Pitrè, Fiabe, novelle e racconti popolari siciliani (1875), Liber Liber / Progetto Manuzio',
                'it': 'Traduzione italiana corrente dal siciliano',
            },
            'titles': titles,
            'contents': contents,
            'annotations': {'it': item.get('annotations_it', '')},
            'stats': stats,
            'meta': item.get('meta', {}),
        }
        out_path = OUT / f'{slug}.json'
        if out_path.exists():
            try:
                old = json.loads(out_path.read_text())
                if old.get('status') == 'translated-v1' and len(old.get('contents', {})) == 7:
                    continue
            except Exception:
                pass
        atomic(out_path, data)
        nwritten += 1
    log(f'=== batches written: {nwritten} ===')


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--workers', type=int, default=48)
    ap.add_argument('--limit', type=int, default=None)
    ap.add_argument('--stage', choices=['all', 'it', 'other', 'write'], default='all')
    args = ap.parse_args()
    src = json.loads(SRC.read_text(encoding='utf-8'))
    items = src['items']
    if args.limit:
        items = items[:args.limit]
    ensure_dirs()
    errors = []
    if args.stage in ('all', 'it'):
        errors += run_phase(items, ['it'], args.workers, 'sicilian->italian')
    if args.stage in ('all', 'other'):
        errors += run_phase(items, OTHER_LANGS, args.workers, 'italian->other')
    if args.stage in ('all', 'write'):
        write_batches(items)
    if errors:
        (Path('/tmp/before-lang') / 'errors_pitre.json').write_text(json.dumps(errors, ensure_ascii=False, indent=2))
    log('PITRE PIPELINE COMPLETE' if args.stage != 'it' and args.stage != 'other' else 'PITRE PHASE COMPLETE')


if __name__ == '__main__':
    main()
