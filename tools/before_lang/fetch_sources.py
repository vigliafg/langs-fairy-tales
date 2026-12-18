#!/usr/bin/env python3
"""Fetch and extract public-domain source texts for the Before Lang collections.

All raw responses are cached in /tmp/before-lang/raw so parsing can be iterated
without hitting Wikimedia again.
"""
import hashlib
import html
import json
import os
import re
import sys
import time
from pathlib import Path

import requests
from bs4 import BeautifulSoup, NavigableString, Tag

ROOT = Path('/tmp/before-lang')
RAW = ROOT / 'raw'
OUT = ROOT / 'sources'
RAW.mkdir(parents=True, exist_ok=True)
OUT.mkdir(parents=True, exist_ok=True)

SESSION = requests.Session()
SESSION.headers.update({
    'User-Agent': 'BeforeLangTranslation/1.0 (literary translation project; local)'
})
_last_host_req = {}


def log(*a):
    print(time.strftime('[%H:%M:%S]'), *a, flush=True)


def cached_get(url, path, min_interval=0.8, timeout=60, binary=False):
    path = Path(path)
    if path.exists() and path.stat().st_size > 20:
        return path.read_bytes() if binary else path.read_text('utf-8')
    host = url.split('/')[2]
    last = _last_host_req.get('global', 0.0)
    wait = min_interval - (time.monotonic() - last)
    if wait > 0:
        time.sleep(wait)
    for attempt in range(8):
        _last_host_req['global'] = time.monotonic()
        try:
            r = SESSION.get(url, timeout=timeout)
            if r.status_code == 429:
                sleep = 8 * (attempt + 1)
                log('429, sleeping', sleep, 's', url[:90])
                time.sleep(sleep)
                continue
            if r.status_code >= 500:
                time.sleep(4 * (attempt + 1))
                continue
            r.raise_for_status()
            path.parent.mkdir(parents=True, exist_ok=True)
            if binary:
                path.write_bytes(r.content)
                return r.content
            text = r.text
            path.write_text(text, encoding='utf-8')
            return text
        except requests.RequestException as e:
            log('request error', e, url[:90])
            time.sleep(3 * (attempt + 1))
    raise RuntimeError('failed ' + url)


def ws_parse(host, title, cache_name=None):
    key = cache_name or hashlib.sha1((host + '|' + title).encode()).hexdigest()[:16]
    from urllib.parse import urlencode
    url = f'https://{host}/w/api.php?' + urlencode({
        'action': 'parse', 'page': title, 'prop': 'text', 'format': 'json', 'formatversion': 2
    })
    raw = cached_get(url, RAW / 'ws' / host / (key + '.json'))
    data = json.loads(raw)
    if 'parse' not in data:
        raise RuntimeError(f'parse failed for {title}: {str(data)[:200]}')
    return data['parse']['text']


def ws_render(host, title, cache_name=None, min_interval=0.35):
    """Fetch rendered HTML via index.php?action=render (much less rate-limited than API parse)."""
    from urllib.parse import quote
    key = cache_name or hashlib.sha1((host + '|render|' + title).encode()).hexdigest()[:16]
    url = f'https://{host}/w/index.php?title={quote(title)}&action=render'
    return cached_get(url, RAW / 'render' / host / (key + '.html'), min_interval=min_interval)


def ws_raw(host, title, cache_name=None):
    from urllib.parse import quote
    key = cache_name or hashlib.sha1((host + '|raw|' + title).encode()).hexdigest()[:16]
    url = f'https://{host}/w/index.php?title={quote(title)}&action=raw'
    return cached_get(url, RAW / 'wsraw' / host / (key + '.txt'))


def pg_text(ebook_id):
    p = RAW / 'pg' / f'pg{ebook_id}.txt'
    data = cached_get(f'https://www.gutenberg.org/cache/epub/{ebook_id}/pg{ebook_id}.txt', p, min_interval=0.2)
    return data


def clean_text(s):
    s = html.unescape(s)
    s = s.replace('\xa0', ' ').replace('\u200b', '')
    s = re.sub(r'\[p\.\s*[^\]]+\]', '', s)
    s = re.sub(r'\[\s*\d+\s*\]', '', s)
    s = re.sub(r'\s+', ' ', s).strip()
    return s


def esc(s):
    return html.escape(s, quote=False)


def p_html(s):
    return '<p>' + esc(s) + '</p>'


def clean_root(ws_html, remove_textcursor=False):
    soup = BeautifulSoup(ws_html, 'lxml')
    root = soup.select_one('.mw-parser-output') or soup
    for sel in ['style', 'script', '.ws-noexport', '.headertemplate', '.noprint',
                '.mw-editsection', 'sup.reference', '.references', '.PageNumber',
                '.pagenum', '.ws-pagenum', '.navbox', '.catlinks', '.printfooter',
                'table.ws-noexport']:
        for el in root.select(sel):
            el.decompose()
    for br in root.find_all('br'):
        br.replace_with(' ')
    return root


# ---------------------------------------------------------------------------
# PERRAULT
# ---------------------------------------------------------------------------

PERRAULT_PROSE = [
    # order, slug, source title (1697 Original page), 1902 page
    (1, '01-la-belle-au-bois-dormant', 'La belle au bois dormant', 'La Belle au Bois dormant'),
    (3, '03-la-barbe-bleue', 'La Barbe bleue', 'La Barbe-Bleue'),
    (4, '04-le-maitre-chat-ou-le-chat-botte', 'Le Maistre Chat', 'Le maître Chat ou le Chat botté'),
    (6, '06-cendrillon', 'Cendrillon', 'Cendrillon ou la petite Pantoufle de verre'),
    (7, '07-riquet-a-la-houppe', 'Riquet à la Houppe', 'Riquet à la Houppe'),
    (8, '08-le-petit-poucet', 'Le petit Poucet', 'Le Petit Poucet'),
]

PERRAULT_TITLES_FR = {
    '01-la-belle-au-bois-dormant': 'La Belle au bois dormant',
    '03-la-barbe-bleue': 'La Barbe bleue',
    '04-le-maitre-chat-ou-le-chat-botte': 'Le Maître chat ou le Chat botté',
    '06-cendrillon': 'Cendrillon ou la Petite Pantoufle de verre',
    '07-riquet-a-la-houppe': 'Riquet à la Houppe',
    '08-le-petit-poucet': 'Le Petit Poucet',
    '09-la-marquise-de-saluces': 'La Marquise de Salusses ou la Patience de Griselidis',
    '10-les-souhaits-ridicules': 'Les Souhaits ridicules',
    '11-peau-dane': 'Peau d’Âne',
}


def extract_ws_paragraphs(root):
    out = []
    for p in root.find_all('p'):
        # skip paragraphs inside nested note templates
        if p.find_parent(['table', 'figure']):
            continue
        txt = clean_text(p.get_text(' ', strip=True))
        if not txt:
            continue
        out.append(txt)
    return out


def extract_moralities_1697(ws_html):
    """Return list of (heading, [verse lines]) from a 1697 Original page."""
    soup = BeautifulSoup(ws_html, 'lxml')
    root = soup.select_one('.mw-parser-output') or soup
    for sel in ['style', 'script', '.ws-noexport', 'table']:
        for el in root.select(sel):
            el.decompose()
    pp = root.select_one('.prp-pages-output') or root

    # Flatten visible text with line semantics preserved from <br> and blocks.
    # Find all heading-like blocks containing MORALIT(E) (accents may be missing in original).
    heads = []
    for el in pp.find_all(['h1', 'h2', 'h3', 'h4', 'center', 'div', 'p', 'span']):
        # only leaf-ish blocks: direct text matches heading and no child block
        txt = clean_text(el.get_text(' ', strip=True))
        if not re.match(r'^(AUTRE\s+)?MORALIT[EÉ]\.?\s*$', txt, re.I):
            continue
        if el.find(['div', 'p', 'center']):
            continue
        # ascend to top-level block under pp
        blk = el
        while blk.parent and blk.parent != pp and blk.parent.name not in ('body',):
            if blk.parent.get('class') and 'prp-pages-output' in blk.parent.get('class', []):
                break
            blk = blk.parent
        heads.append((blk, txt))

    # Deduplicate by block
    seen = set()
    uniq = []
    for blk, txt in heads:
        if id(blk) in seen:
            continue
        seen.add(id(blk))
        uniq.append((blk, txt))

    results = []
    for idx, (head_blk, head_txt) in enumerate(uniq):
        # collect following siblings until next moral heading or end, using parent traversal
        # usually heading blocks are direct children of pp or inside a wrapper; gather from following siblings in parent, then parent's following siblings
        chunks = []
        cur = head_blk
        stop_ids = {id(b) for b, _ in uniq[idx + 1:]}
        while cur is not None:
            sib = cur.next_sibling
            while sib is not None:
                if getattr(sib, 'name', None):
                    if id(sib) in stop_ids:
                        sib = None
                        cur = None
                        break
                    # stop at another heading-looking block
                    st = clean_text(sib.get_text(' ', strip=True))
                    if re.match(r'^(AUTRE\s+)?MORALIT[EÉ]', st, re.I):
                        sib = None
                        cur = None
                        break
                    # if sibling contains a moral heading, stop before it
                    if sib.find(string=lambda x: x and re.match(r'^(AUTRE\s+)?MORALIT[EÉ]', x.strip(), re.I)):
                        sib = None
                        cur = None
                        break
                    # collect verse lines
                    lines = []
                    # Prefer <i> tags if they form lines, else split by <br>
                    ital = sib.find_all('i')
                    if len(ital) >= 2 and all(len(clean_text(i.get_text(' ', strip=True))) < 140 for i in ital):
                        for i in ital:
                            t = clean_text(i.get_text(' ', strip=True))
                            if t:
                                lines.append(t)
                    else:
                        # split inner html on <br>
                        tmp = BeautifulSoup(str(sib), 'lxml')
                        for br in tmp.find_all('br'):
                            br.replace_with('\n')
                        for line in tmp.get_text('\n').split('\n'):
                            t = clean_text(line)
                            if t:
                                lines.append(t)
                    if lines:
                        # skip prose header/nav/footer that isn't verse
                        if any('djvu' in x or 'Perrault -' in x for x in lines):
                            pass
                        else:
                            chunks.extend(lines)
                sib = sib.next_sibling
            if cur is None:
                break
            cur = cur.parent
            if cur is None or cur == pp or (cur.get('class') and 'mw-parser-output' in cur.get('class', [])):
                break
            # only ascend within pp
            if not cur.find_parent() or (cur.get('class') and 'prp-pages-output' in cur.get('class', [])):
                break
        # filter junk
        lines = [x for x in chunks if x and not re.match(r'^\[?\s*p\.?\s*\d+', x) and 'modifica' not in x]
        # drop trailing source notes / categories
        clean_lines = []
        for x in lines:
            if x in ('FIN', 'FIN.'):
                continue
            clean_lines.append(x)
        if clean_lines:
            results.append((head_txt, clean_lines))
    return results


def poem_html_from_lines(lines, stanzas=None):
    if not lines:
        return ''
    if stanzas is None:
        stanzas = [lines]
    inner = ''.join('<div class="stanza">' + ''.join('<span>' + esc(x) + '</span>' for x in st) + '</div>'
                    for st in stanzas if st)
    if not inner:
        return ''
    return '<div class="poem">' + inner + '</div>'


def poem_from_div(div):
    """Convert a Wikisource <div class="poem"> with <br> line breaks into site HTML."""
    tmp = BeautifulSoup(str(div), 'lxml')
    for el in tmp.select('style, script, sup.reference, .pagenum, .ws-pagenum'):
        el.decompose()
    for br in tmp.find_all('br'):
        br.replace_with('\n')
    stanzas = []
    cur = []
    for line in tmp.get_text('\n').split('\n'):
        t = clean_text(line.replace('\ufeff', ''))
        if t:
            cur.append(t)
        else:
            if cur:
                stanzas.append(cur)
                cur = []
    if cur:
        stanzas.append(cur)
    return poem_html_from_lines([x for st in stanzas for x in st], stanzas=stanzas)


def extract_all_moralities_1697():
    """Extract every morality from the 1697 Texte entier in document order."""
    ws = ws_parse('fr.wikisource.org',
                  'Histoires ou Contes du temps passé (1697)/Original/Texte entier',
                  cache_name='fr1697_texte_entier')
    soup = BeautifulSoup(ws, 'lxml')
    root = soup.select_one('.mw-parser-output') or soup
    for sel in ['style', 'script', '.ws-noexport', 'figure']:
        for el in root.select(sel):
            el.decompose()
    for el in root.select('.pagenum, .ws-pagenum'):
        el.decompose()
    # truncate after FIN.
    for el in root.find_all(['div', 'span', 'p']):
        t = ' '.join(el.get_text(' ', strip=True).split())
        if t.upper() == 'FIN.' and len(t) <= 10:
            cur = el
            while cur.parent and cur.parent != root:
                cur = cur.parent
            sib = cur
            while sib:
                nxt = sib.next_sibling
                if hasattr(sib, 'extract'):
                    sib.extract()
                sib = nxt
            break

    head_re = re.compile(r'^(AUTRE\s+)?MORALIT[EÉ]\.?$', re.I)
    title_set = {'LA BARBE BLEÜE', 'LA BARBE BLEUE', 'LES FÉES.', 'LES FÉES', 'CENDRILLON', 'LA PETITE',
                 'RIQUET', 'LE PETIT POUCET', 'CONTE', 'CONTE.', 'FIN', 'FIN.',
                 'PETIT CHAPERON', 'ROUGE', 'LE MAISTRE CHAT', 'OU', 'LE CHAT BOTTÉ', 'LE CHAT BOTTE',
                 'LE PETIT', 'POUCET'}
    block_tags = {'p', 'div', 'center', 'td', 'tr', 'table', 'h1', 'h2', 'h3', 'h4', 'li'}
    morals = []
    state = {'cur': None, 'buf': '', 'lines': []}

    def hidden(el):
        for a in [el] + list(el.parents):
            st = (a.get('style') or '').replace(' ', '')
            if 'visibility:hidden' in st or 'color:transparent' in st:
                return True
        return False

    def flush_buf():
        txt = ' '.join(state['buf'].split())
        if txt and txt.upper() not in title_set:
            state['lines'].append(txt)
        state['buf'] = ''

    def close():
        flush_buf()
        if state['cur'] is not None:
            ls = [x for x in state['lines'] if x and not head_re.match(x) and x.upper() not in title_set]
            if ls:
                # normalise old long s
                ls = [x.replace('ſ', 's') for x in ls]
                # fix drop-cap capitalisation: POur -> Pour, QVelque -> Quelque, etc.
                m = re.match(r'^([A-Z])([A-Z])(?=[a-zà-ÿ])', ls[0])
                if m:
                    ls[0] = ls[0][0] + ls[0][1].lower() + ls[0][2:]
                morals.append((state['cur'], ls))
        state['cur'] = None
        state['lines'] = []

    def walk(node):
        for child in node.children:
            if isinstance(child, NavigableString):
                if hidden(node):
                    continue
                t = html.unescape(str(child))
                if not t.strip():
                    continue
                s = ' '.join(t.split())
                if head_re.match(s):
                    close()
                    state['cur'] = s.strip()
                    continue
                if state['cur'] is not None:
                    if s.upper() in title_set and len(s) < 60:
                        close()
                        continue
                    state['buf'] += t
                continue
            if not isinstance(child, Tag):
                continue
            if hidden(child):
                continue
            if child.name in ('style', 'script', 'figure'):
                continue
            if child.name == 'br':
                if state['cur'] is not None:
                    flush_buf()
                continue
            if child.name in block_tags:
                walk(child)
                if state['cur'] is not None:
                    flush_buf()
            else:
                walk(child)

    walk(root)
    close()
    return morals


def extract_1902_prose(page_title):
    ws = ws_parse('fr.wikisource.org', 'Contes de Perrault (éd. 1902)/' + page_title,
                  cache_name='fr1902_' + hashlib.sha1(page_title.encode()).hexdigest()[:12])
    root = clean_root(ws)
    pp = root.select_one('.prp-pages-output') or root
    paras = []
    for p in pp.find_all('p'):
        txt = clean_text(p.get_text(' ', strip=True))
        if not txt:
            continue
        if txt.startswith('Pour les autres éditions'):
            continue
        if re.fullmatch(r'[\d\s\.\-–—:;,]+', txt):
            continue
        # stop at editorial notes
        if txt.startswith('Notes') and len(txt) < 80:
            break
        paras.append(txt)
    return paras


def extract_verse_1902(page_title):
    ws = ws_parse('fr.wikisource.org', 'Contes de Perrault (éd. 1902)/' + page_title,
                  cache_name='fr1902_' + hashlib.sha1(page_title.encode()).hexdigest()[:12])
    root = clean_root(ws)
    pp = root.select_one('.prp-pages-output') or root
    # keep order of poem blocks and any prose heading/paragraph (skip header/nav).
    out = []
    poems = pp.select('div.poem')
    # If the page stores verse inside div.poem (Souhaits/Peau), build from them.
    if poems:
        # include an initial heading if it is "CONTE."? We skip it; title is separate.
        for div in poems:
            h = poem_from_div(div)
            if h:
                out.append(h)
        return '\n'.join(out)
    # Fallback: paragraph-level verse
    for p in pp.find_all('p'):
        txt = clean_text(p.get_text(' ', strip=True))
        if txt and not txt.startswith('Pour les autres éditions'):
            out.append(p_html(txt))
    return '\n'.join(out)


def extract_perrault():
    all_morals = extract_all_moralities_1697()
    log('1697 moralities extracted:', [(h, len(l)) for h, l in all_morals])
    if len(all_morals) != 13:
        log('WARN expected 13 moralities, got', len(all_morals))
    moral_map = {
        1: [0],
        3: [2, 3],
        4: [4, 5],
        6: [8, 9],
        7: [10, 11],
        8: [12],
    }
    items = []
    for order, slug, src_title, p1902 in PERRAULT_PROSE:
        paras = extract_1902_prose(p1902)
        body = '\n'.join(p_html(x) for x in paras)
        for mi in moral_map.get(order, []):
            head, lines = all_morals[mi]
            h = 'Autre moralité' if head.upper().startswith('AUTRE') else 'Moralité'
            body += '\n<h3>' + h + '</h3>\n' + poem_html_from_lines(lines)
        log('perrault', slug, 'paras', len(paras), 'morals', len(moral_map.get(order, [])))
        items.append({
            'order': order, 'slug': slug, 'source_lang': 'fr',
            'title_fr': PERRAULT_TITLES_FR[slug],
            'content_fr': body,
            'meta': {'source': 'Wikisource: Contes de Perrault (éd. 1902) + moralités 1697'}
        })
        time.sleep(0.2)

    for order, slug, page_title in [
        (10, '10-les-souhaits-ridicules', 'Les Souhaits ridicules'),
        (11, '11-peau-dane', 'Peau d’Âne'),
    ]:
        body = extract_verse_1902(page_title)
        log('perrault verse', slug, 'chars', len(body), 'poems', body.count('class="poem"'))
        items.append({
            'order': order, 'slug': slug, 'source_lang': 'fr',
            'title_fr': PERRAULT_TITLES_FR[slug],
            'content_fr': body,
            'meta': {'source': 'Wikisource: Contes de Perrault (éd. 1902)'}
        })

    # Griselidis: tale verse = poem divs from "Au pied des célèbres montagnes" through poem 49
    titre = 'Œuvres choisies de Charles Perrault, édition 1826/Contes de ma mère l’Oye/Griselidis'
    ws = ws_parse('fr.wikisource.org', titre, cache_name='fr_griselidis')
    soup = BeautifulSoup(ws, 'lxml')
    root = soup.select_one('.mw-parser-output') or soup
    for sel in ['style', 'script', '.ws-noexport', 'table']:
        for el in root.select(sel):
            el.decompose()
    pp = root.select_one('.prp-pages-output') or root
    poems = pp.select('div.poem')
    # tale starts at "Au pied des célèbres montagnes" and ends before "A MADEMOISELLE***"
    tale_poems = []
    started = False
    for div in poems:
        txt = clean_text(div.get_text(' ', strip=True))
        if not started:
            if txt.startswith('Au pied des célèbres montagnes'):
                started = True
            else:
                continue
        if 'A MADEMOISELLE' in txt.upper():
            break
        # stop at epilogue poems after poem ending "On doit un si parfait modèle."
        tale_poems.append(poem_from_div(div))
        if 'On doit un si parfait modèle' in txt:
            break
    body = '\n'.join(tale_poems)
    log('perrault griselidis chars', len(body), 'poems', len(tale_poems))
    items.append({
        'order': 9, 'slug': '09-la-marquise-de-saluces', 'source_lang': 'fr',
        'title_fr': PERRAULT_TITLES_FR['09-la-marquise-de-saluces'],
        'content_fr': body,
        'meta': {'source': 'Wikisource: Œuvres choisies de Charles Perrault (1826)/Griselidis'}
    })
    items.sort(key=lambda x: x['order'])
    (OUT / 'perrault.json').write_text(json.dumps({'collection': 'perrault', 'items': items}, ensure_ascii=False, indent=2) + '\n')
    log('wrote perrault.json', len(items), 'items; total chars', sum(len(i['content_fr']) for i in items))


# ---------------------------------------------------------------------------
# STRAPAROLA
# ---------------------------------------------------------------------------

INTRO_PAGES = re.compile(r'^(Le piacevoli notti/(Prefazione|Lettera|Appendice|Notte [IVX]+$))')


def extract_straparola():
    # get all favola titles by listing allpages prefix via API cached
    from urllib.parse import urlencode
    api_url = 'https://it.wikisource.org/w/api.php?' + urlencode({
        'action': 'query', 'list': 'allpages', 'apprefix': 'Le piacevoli notti/Notte',
        'aplimit': 500, 'format': 'json'
    })
    raw = cached_get(api_url, RAW / 'straparola_allpages.json')
    d = json.loads(raw)
    titles = [p['title'] for p in d['query']['allpages']]
    favole = [t for t in titles if re.match(r'Le piacevoli notti/Notte [IVX]+/Favola [IVX]+$', t)]
    log('straparola pages', len(favole))
    # order by night/favola roman
    roman = {'I': 1, 'II': 2, 'III': 3, 'IV': 4, 'V': 5, 'VI': 6, 'VII': 7, 'VIII': 8,
             'IX': 9, 'X': 10, 'XI': 11, 'XII': 12, 'XIII': 13}

    def sort_key(t):
        m = re.search(r'Notte ([IVX]+)/Favola ([IVX]+)$', t)
        return (roman[m.group(1)], roman[m.group(2)])

    favole.sort(key=sort_key)
    items = []
    for order, title in enumerate(favole, 1):
        m = re.search(r'Notte ([IVX]+)/Favola ([IVX]+)$', title)
        night, fav = m.group(1), m.group(2)
        ws = ws_render('it.wikisource.org', title, cache_name=f'straparola_render_{order:02d}')
        soup = BeautifulSoup(ws, 'lxml')
        root = soup.select_one('.mw-parser-output') or soup
        for sel in ['style', 'script', '.ws-noexport', '.pagenum', '.ws-pagenum']:
            for el in root.select(sel):
                el.decompose()
        pp = root.select_one('.prp-pages-output') or root
        # remove page-number spans inside paragraphs
        for sp in pp.select('.pagenum, .ws-pagenum'):
            sp.decompose()

        # gather blocks in order after the argument div
        arg_div = pp.select_one('div.indent')
        arg_text = clean_text(arg_div.get_text(' ', strip=True)) if arg_div else ''
        blocks = []
        blocks.append(('p', arg_text)) if arg_text else None

        # find last poem (enigma); collect content before it
        elems = list(pp.find_all(['p', 'div'], recursive=True))
        # only top-level-ish: skip elements inside div.poem (we'll handle poem separately)
        # walk direct child tree in order via recursive function
        ordered = []
        def walk(node):
            for child in node.children:
                if getattr(child, 'name', None):
                    if child.name == 'p':
                        ordered.append(child)
                    elif child.name == 'div' and 'poem' in (child.get('class') or []):
                        ordered.append(child)
                    elif child.name == 'div' and child is not arg_div:
                        # recurse into wrapper divs, but not the header/arg
                        if 'prp-pages-output' in (child.get('class') or []) or True:
                            walk(child)
        walk(pp)
        # find last poem index
        last_poem_idx = -1
        for i, el in enumerate(ordered):
            if el.name == 'div' and 'poem' in (el.get('class') or []):
                last_poem_idx = i
        # Keep the complete page body: argument, favola, closing frame, enigma and its brief discussion.
        spec = ordered
        seen_texts = set()
        for el in spec:
            if el is arg_div or (arg_div and arg_div in el.parents):
                continue
            if el.name == 'p':
                # skip if inside arg_div
                if arg_div and (el is arg_div or arg_div in el.parents):
                    continue
                txt = clean_text(el.get_text(' ', strip=True))
                if not txt or re.fullmatch(r'\[?p\.\s*\d+.*', txt):
                    continue
                if re.fullmatch(r'FAVOLA\s+[IVXLC]+\.?', txt):
                    continue
                if txt in seen_texts:
                    continue
                seen_texts.add(txt)
                blocks.append(('p', txt))
            elif el.name == 'div' and 'poem' in (el.get('class') or []):
                ph = poem_from_div(el)
                if ph:
                    blocks.append(('html', ph))
        # build HTML
        parts = []
        if arg_text:
            parts.append('<p><em>' + esc(arg_text) + '</em></p>')
        for kind, val in blocks:
            if kind == 'p' and val != arg_text:
                parts.append(p_html(val))
            elif kind == 'poem':
                parts.append(poem_html_from_lines(val))
            elif kind == 'html':
                parts.append(val)
        body = '\n'.join(parts)
        base_title_fr = f'Notte {night} · Favola {fav}'
        items.append({
            'order': order, 'slug': f'{order:02d}-notte-{night.lower()}-favola-{fav.lower()}',
            'source_lang': 'it',
            'title_it': base_title_fr,
            'content_it': body,
            'meta': {'wikisource': title, 'night': night, 'favola': fav,
                     'blocks': len(parts)}
        })
        if order % 10 == 0 or order == len(favole):
            log('straparola parsed', order, '/', len(favole), title, 'chars', len(body))
        time.sleep(0.05)
    (OUT / 'straparola.json').write_text(json.dumps({'collection': 'straparola', 'items': items}, ensure_ascii=False, indent=2) + '\n')
    log('wrote straparola.json', len(items), 'items; total chars', sum(len(i['content_it']) for i in items))


# ---------------------------------------------------------------------------
# GRIMM
# ---------------------------------------------------------------------------

def extract_grimm_page(title):
    ws = ws_render('de.wikisource.org', title, cache_name='grimm_render_' + hashlib.sha1(title.encode()).hexdigest()[:12])
    soup = BeautifulSoup(ws, 'lxml')
    root = soup.select_one('.mw-parser-output') or soup
    for sel in ['style', 'script', '.textdaten', '.ws-noexport', '.headertemplate', '.noprint',
                '.mw-editsection', 'sup.reference', '.references', '.navbox', '.catlinks']:
        for el in root.select(sel):
            el.decompose()
    # main content: largest direct child div of root
    candidates = [c for c in root.find_all('div', recursive=False)]
    main = max(candidates, key=lambda c: len(c.get_text())) if candidates else root
    for sel in ['.PageNumber', '.pagenum', '.ws-pagenum', '.PageNumber', 'span.PageNumber']:
        for el in main.select(sel):
            el.decompose()

    # Extract source title: first non-empty block with pattern N. Title or heading before first p
    # We'll derive title from page name by default and refine from content.
    blocks = []
    # inspect direct children in order
    title_text = None
    children = list(main.children)
    # if main contains nested wrapper div(s) around actual content, descend to largest child with p
    if not main.find('p', recursive=False):
        sub = main.find('div')
        while sub is not None and not sub.find('p', recursive=False):
            nxt = sub.find('div')
            if nxt is None:
                break
            sub = nxt
        if sub is not None and sub.find('p', recursive=False):
            main = sub
            children = list(main.children)

    def add_el(el):
        nonlocal title_text
        if el.name in ('div', 'p'):
            cls = el.get('class') or []
        cls = el.get('class') or []
        # get direct clean text
        if el.name == 'div' and 'poem' in cls:
            tmp = BeautifulSoup(str(el), 'lxml')
            for br in tmp.find_all('br'):
                br.replace_with('\n')
            # if spans used
            spans = [clean_text(s.get_text(' ', strip=True)) for s in tmp.select('span') if clean_text(s.get_text(' ', strip=True))]
            if len(spans) >= 2:
                lines = spans
            else:
                lines = [clean_text(x) for x in tmp.get_text('\n').split('\n') if clean_text(x)]
            if lines:
                blocks.append(('poem', lines))
            return
        txt = clean_text(el.get_text(' ', strip=True))
        if not txt:
            return
        if title_text is None and el.find('p') is None:
            # heading like "1. Der Froschkönig..."
            m = re.match(r'^(\d+[a-zA-Z]?)\.?\s+(.+?)\.?$', txt)
            if m and len(txt) < 150:
                title_text = m.group(2).strip()
                return
        if el.name == 'p':
            # skip leftover page number / nav / line of bare page number
            if re.fullmatch(r'[\d\s\.\-\[\]]+', txt):
                return
            blocks.append(('p', txt))
        elif el.name in ('div', 'center') and el.find(['p', 'div']) is None:
            # plain text block (subtitle/heading inside story)
            if len(txt) < 150:
                pass
            else:
                blocks.append(('p', txt))

    # walk recursive, picking p and div.poem in document order, not descending into them
    def walk(node):
        for child in node.children:
            if not getattr(child, 'name', None):
                continue
            cls = child.get('class') or []
            if child.name == 'p':
                add_el(child)
            elif child.name == 'div' and 'poem' in cls:
                add_el(child)
            elif child.name in ('div', 'center', 'blockquote', 'section'):
                # skip known nav/footer text
                t = clean_text(child.get_text(' ', strip=True))
                if t.startswith('Dieser Quellentext') or t.startswith('Datei speichern') or t.startswith('Dieser Text'):
                    continue
                walk(child)
            elif child.name in ('h2', 'h3'):
                t = clean_text(child.get_text(' ', strip=True))
                if t:
                    blocks.append(('h3', t))

    walk(main)
    # remove trailing junk
    while blocks and (blocks[-1][0] == 'p' and ('Datei speichern' in blocks[-1][1] or 'Lizenz' in blocks[-1][1])):
        blocks.pop()
    parts = []
    for kind, val in blocks:
        if kind == 'p':
            parts.append(p_html(val))
        elif kind == 'poem':
            parts.append(poem_html_from_lines(val))
        elif kind == 'h3':
            parts.append('<h3>' + esc(val) + '</h3>')
    return title_text, '\n'.join(parts)


def extract_grimm():
    # get page lists from cached or fetch band pages
    links = []
    for band_idx, title in enumerate(['Kinder- und Haus-Märchen Band 1 (1857)', 'Kinder- und Haus-Märchen Band 2 (1857)'], 1):
        ws = ws_render('de.wikisource.org', title, cache_name=f'grimm_band_render_{band_idx}', min_interval=0.7)
        soup = BeautifulSoup(ws, 'lxml')
        root = soup.select_one('.mw-parser-output') or soup
        seen = set()
        for a in root.select('a[href]'):
            hr = a.get('href', '')
            if '(1857)' not in hr or '#Seite_' not in hr:
                continue
            if '/wiki/' not in hr:
                continue
            page = requests.utils.unquote(hr.split('#')[0].split('/wiki/')[1]).replace(' ', '_')
            if page not in seen:
                seen.add(page)
                links.append(page)
    log('grimm links', len(links), 'first', links[:2], 'last', links[-2:])
    # dedupe preserve order; inspect/remove non-story entries if any
    # Known: 200 tales + 10 legends = 210.
    # We'll fetch all; extraction will detect stories. Some extra link may be non-story.
    items = []
    for idx, page in enumerate(links, 1):
        title = page.replace('_', ' ')
        try:
            src_title, body = extract_grimm_page(title)
        except Exception as e:
            log('grimm error', idx, title, e)
            raise
        if not body or len(body) < 40:
            log('grimm empty, skipping', idx, title)
            continue
        # KHM 151* is an extra variant not among the standard 200 tales
        if title.strip() == 'Die zwölf faulen Knechte (1857)':
            log('grimm skipping extra KHM 151*:', title)
            continue
        clean_title = re.sub(r'\s*\(1857\)\s*$', '', (src_title or title)).strip()
        items.append({
            'order': len(items) + 1, 'slug': f'{len(items)+1:03d}-' + re.sub(r'[^a-z0-9]+', '-', clean_title.lower()).strip('-'),
            'source_lang': 'de',
            'title_de': clean_title,
            'content_de': body,
            'meta': {'wikisource': title, 'link_index': idx}
        })
        if len(items) % 10 == 0:
            log('grimm parsed', len(items), '/', len(links), title, 'chars', len(body))
    (OUT / 'grimm.json').write_text(json.dumps({'collection': 'grimm', 'items': items}, ensure_ascii=False, indent=2) + '\n')
    log('wrote grimm.json', len(items), 'items; total chars', sum(len(i['content_de']) for i in items))


# ---------------------------------------------------------------------------
# BASILE (Neapolitan text from PG #77385/#77386)
# ---------------------------------------------------------------------------

DAY_STARTS = {
    'Primma': 1, 'Seconda': 2, 'Terza': 3, 'Quarta': 4, 'Quinta': 5,
    'I': 1, 'II': 2, 'III': 3, 'IV': 4, 'V': 5,
}


def _blocks_from_pg_lines(lines):
    """Split lines into blank-line separated blocks."""
    blocks = []
    cur = []
    for l in lines:
        if l.strip():
            cur.append(l.rstrip())
        else:
            if cur:
                blocks.append(cur)
                cur = []
    if cur:
        blocks.append(cur)
    return blocks


def _parse_basile_block(block):
    """Return ('p', text) or ('poem', lines) from raw block lines."""
    # strip leading/trailing
    ls = [l for l in block if l.strip()]
    if not ls:
        return None
    # detect verse: >=2 lines, lines indented and short-ish, or each line _italic_
    stripped = [l.strip() for l in ls]
    indented = all(l.startswith(('    ', '\t')) for l in ls)
    short = all(len(x) < 80 for x in stripped)
    italic = all(x.startswith('_') and x.endswith('_') for x in stripped)
    single_verse = len(ls) == 1 and re.match(r'^\s{4,}_.*_$', ls[0]) and len(stripped[0]) < 100
    if (len(ls) >= 2 and indented and (short or italic)) or single_verse:
        # remove outer underscores per line
        out = []
        for x in stripped:
            x = re.sub(r'^_+|_+$', '', x).strip()
            if x:
                out.append(x)
        return ('poem', out)
    # prose: join lines
    text = ' '.join(x.strip() for x in ls)
    # handle italic markers around entire paragraph / parts
    italic_whole = text.startswith('_') and text.endswith('_')
    if italic_whole:
        text = text[1:-1].strip()
    text = clean_text(text)
    # convert inline _text_ to <em> later
    return ('p', text, italic_whole)


def extract_basile():
    vol1 = pg_text('77385')
    vol2 = pg_text('77386')
    days_vol = [(vol1, [1, 2, 3]), (vol2, [4, 5])]
    items = []

    for raw, days in days_vol:
        # isolate standard text
        start = raw.find('*** START OF THE PROJECT GUTENBERG EBOOK')
        if start >= 0:
            raw = raw[start:]
        lines = raw.splitlines()
        # find all heading occurrences
        headings = []
        for i, l in enumerate(lines):
            if re.match(r'^\s*TRATTENEMIENTO\s+[IVXL]+\.?', l, re.I):
                # determine day: look at heading and nearby previous day marker
                # derive ordinal from Roman
                m = re.search(r'TRATTENEMIENTO\s+([IVXL]+)', l, re.I)
                roman = m.group(1).upper()
                ordinal = {'I': 1, 'II': 2, 'III': 3, 'IV': 4, 'V': 5, 'VI': 6, 'VII': 7,
                           'VIII': 8, 'IX': 9, 'X': 10}.get(roman, 0)
                headings.append((i, ordinal, l))
        # map headings to days by sequence: first 10 in vol1 are days 1,2,3? Wait vol1 has 30 headings (3 days x 10); vol2 has 20.
        if days == [1, 2, 3]:
            day_groups = [1, 2, 3]
        else:
            day_groups = [4, 5]
        if len(headings) != len(day_groups) * 10:
            log('WARN basile headings', len(headings), 'days', days)
        for hi, (h_idx, ordinal, hline) in enumerate(headings):
            day = day_groups[hi // 10]
            tale_no = hi % 10 + 1
            # title is previous non-empty line(s) above heading; usually one line
            ti = h_idx - 1
            while ti >= 0 and not lines[ti].strip():
                ti -= 1
            title_line = lines[ti].strip()
            # if title line is generic sequence text or heading, look further up
            title = title_line.rstrip('.').strip()
            if day == 5 and tale_no == 10:
                title = 'LO CUNTO DE LI CUNTI (SCOMPETURA)'
            # body starts after heading line; skip following day-line if separate
            b_start = h_idx + 1
            # skip lines until content; skip "De la Jornata ..." continuation
            while b_start < len(lines) and (not lines[b_start].strip() or re.match(r'^\s*(DE\s+LA\s+JORNATA|De\s+la\s+Jornata|Jornata\s+\w+\.?$)', lines[b_start], re.I)):
                b_start += 1
            # find end: before next heading's title line, or before EGROCA/SCOMPETURA/day marker
            if hi + 1 < len(headings):
                next_h = headings[hi + 1][0]
                nti = next_h - 1
                while nti >= 0 and not lines[nti].strip():
                    nti -= 1
                end_limit = nti  # stop before next title
            else:
                end_limit = len(lines)
            # also stop at day-ending markers within range
            end = end_limit
            for j in range(b_start, end_limit):
                s = lines[j].strip()
                if re.match(r'^(EGRO[CG]A|SCOMPETURA|SCOMPOSIZIONE|FINE DEL TOMO|GIORNATA\s|JORNATA\s|IL PENTAMERONE|TRATTENEMIENTO|Fornette a ttiempo|Scompette a ttiempo|Scompette a tiempo)', s, re.I) and not re.match(r'^TRATTENEMIENTO\s+[IVXL]+', s, re.I):
                    end = j
                    break
            body_lines = lines[b_start:end]
            blocks = _blocks_from_pg_lines(body_lines)
            # skip first block if it is the italic argomento (starts with _ and short-ish)
            parsed = []
            for bi, b in enumerate(blocks):
                # detect argomento: first block usually indented italic summary
                first_txt = ' '.join(x.strip() for x in b).strip()
                if bi == 0 and first_txt.startswith('_') and first_txt.endswith('_') and len(first_txt) < 1200:
                    continue
                pb = _parse_basile_block(b)
                if pb:
                    parsed.append(pb)
            # find the main narrative; optional cornice filter done later in pipeline/source post-processing
            html_parts = []
            for pb in parsed:
                if pb[0] == 'poem':
                    html_parts.append(poem_html_from_lines(pb[1]))
                else:
                    text = pb[1]
                    # convert leftover _..._ to <em>
                    text = esc(text)
                    text = re.sub(r'_([^_]+)_', r'<em>\1</em>', text)
                    html_parts.append('<p>' + text + '</p>')
            body = '\n'.join(html_parts)
            items.append({
                'order': len(items) + 1, 'slug': f'{len(items)+1:02d}-' + re.sub(r'[^a-z0-9]+', '-', title.lower()).strip('-'),
                'source_lang': 'nap',
                'title_nap': title,
                'content_nap': body,
                'meta': {'day': day, 'tale': tale_no, 'source': f'Project Gutenberg #{77385 if day <= 3 else 77386}'}
            })
            if len(items) % 10 == 0:
                log('basile parsed', len(items), 'day', day, 'title', title[:40], 'chars', len(body))

    (OUT / 'basile.json').write_text(json.dumps({'collection': 'basile', 'items': items}, ensure_ascii=False, indent=2) + '\n')
    log('wrote basile.json', len(items), 'items; total chars', sum(len(i['content_nap']) for i in items))


def main():
    which = sys.argv[1:] or ['perrault', 'basile', 'straparola', 'grimm']
    for name in which:
        log('=== START', name)
        if name == 'perrault':
            extract_perrault()
        elif name == 'straparola':
            extract_straparola()
        elif name == 'grimm':
            extract_grimm()
        elif name == 'basile':
            extract_basile()
        log('=== DONE', name)


if __name__ == '__main__':
    main()
