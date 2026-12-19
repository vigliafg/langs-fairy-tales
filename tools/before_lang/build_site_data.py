#!/usr/bin/env python3
"""Integrate the translated Before Lang batches into the static site.

Produces:
- data/library.js (adds 4 books and 346 stories)
- data/books/<book>/<lang>.js (6 languages per book)
- data/summaries.js (auto-summaries from each language text)
- data/classification.js (basic Before Lang classification entries)
- data/search/* (full-text index regenerated for all 2,042 stories)
- assets/covers/before-*.svg (typographic covers)
"""
import base64
import html
import json
import re
import sys
import time
import unicodedata
from pathlib import Path

from bs4 import BeautifulSoup

ROOT = Path('/home/vigliafg/Documenti/GitHub/langs-fairy-tales')
BATCH = ROOT / 'docs/before-lang/batches'
LANGS = ['en', 'it', 'fr', 'de', 'es', 'pt']
SECTIONS = ['straparola', 'basile', 'perrault', 'grimm', 'pitre']

BOOK_META = {
    'straparola': {
        'order': 120, 'year': 1550, 'cover': 'assets/covers/before-straparola.svg',
        'title': {
            'en': 'The Pleasant Nights', 'it': 'Le piacevoli notti',
            'fr': 'Les Nuits plaisantes', 'de': 'Die ergötzlichen Nächte',
            'es': 'Las noches placenteras', 'pt': 'As Noites Agradáveis',
        },
        'origin': 'Italian · Giovanni Francesco Straparola, Le piacevoli notti (1550–1553)',
        'source': 'Before Lang · Wikisource / Project Gutenberg',
    },
    'basile': {
        'order': 121, 'year': 1634, 'cover': 'assets/covers/before-basile.svg',
        'title': {
            'en': 'The Tale of Tales (Pentamerone)', 'it': 'Lo cunto de li cunti (Pentamerone)',
            'fr': 'Le Conte des contes (Pentaméron)', 'de': 'Das Märchen der Märchen (Pentamerone)',
            'es': 'El cuento de los cuentos (Pentamerone)', 'pt': 'O Conto dos Contos (Pentamerão)',
        },
        'origin': 'Italian · Giambattista Basile, Lo cunto de li cunti (1634–1636)',
        'source': 'Before Lang · Project Gutenberg',
    },
    'perrault': {
        'order': 122, 'year': 1697, 'cover': 'assets/covers/before-perrault.svg',
        'title': {
            'en': 'Histories or Tales of Past Times', 'it': 'Storie o racconti del tempo passato',
            'fr': 'Histoires ou contes du temps passé', 'de': 'Geschichten oder Erzählungen vergangener Zeiten',
            'es': 'Historias o cuentos del tiempo pasado', 'pt': 'Histórias ou Contos do Tempo Passado',
        },
        'origin': 'French · Charles Perrault, Histoires ou contes du temps passé (1697)',
        'source': 'Before Lang · Project Gutenberg / Wikisource',
    },
    'pitre': {
        'order': 124, 'year': 1875, 'cover': 'assets/covers/before-pitre.svg',
        'title': {
            'en': 'Fairy Tales, Novellas and Popular Sicilian Stories',
            'it': 'Fiabe, novelle e racconti popolari siciliani',
            'fr': 'Contes, nouvelles et récits populaires siciliens',
            'de': 'Sizilianische Märchen, Novellen und Volkserzählungen',
            'es': 'Cuentos, novelas y relatos populares sicilianos',
            'pt': 'Contos, Novelas e Histórias Populares Sicilianas',
        },
        'origin': 'Italian · Giuseppe Pitrè, Fiabe novelle e racconti popolari siciliani (1875)',
        'source': 'Before Lang · Liber Liber / Progetto Manuzio',
    },
    'grimm': {
        'order': 123, 'year': 1812, 'cover': 'assets/covers/before-grimm.svg',
        'title': {
            'en': 'Children’s and Household Tales', 'it': 'Fiabe per bambini e per la casa',
            'fr': 'Contes de l’enfance et du foyer', 'de': 'Kinder- und Hausmärchen',
            'es': 'Cuentos de niños y del hogar', 'pt': 'Contos para a Infância e para a Casa',
        },
        'origin': 'German · Jacob and Wilhelm Grimm, Kinder- und Hausmärchen (1812–1857)',
        'source': 'Before Lang · Project Gutenberg / Wikisource',
    },
}

EXPECTED = {'straparola': 75, 'basile': 50, 'perrault': 11, 'grimm': 210, 'pitre': 300}


def log(*a):
    print(time.strftime('[%H:%M:%S]'), *a, flush=True)


def load_js_json(path, prefix):
    s = Path(path).read_text(encoding='utf-8')
    start = s.find('{')
    end = s.rfind('}')
    if start == -1 or end == -1:
        raise ValueError(f'cannot parse {path}')
    return json.loads(s[start:end + 1])


def write_js_global(path, var_name, obj):
    path = Path(path)
    path.parent.mkdir(parents=True, exist_ok=True)
    text = 'window.' + var_name + ' = ' + json.dumps(obj, ensure_ascii=False, separators=(',', ':')) + ';\n'
    tmp = path.with_suffix(path.suffix + '.tmp')
    tmp.write_text(text, encoding='utf-8')
    tmp.replace(path)


def plain_text(html_str):
    soup = BeautifulSoup(html_str, 'html.parser')
    txt = soup.get_text(' ', strip=True)
    txt = html.unescape(txt)
    return re.sub(r'\s+', ' ', txt).strip()


def word_count(html_str):
    txt = plain_text(html_str)
    return len(re.findall(r"[A-Za-zÀ-ÖØ-öø-ÿĀ-ž0-9]+(?:[’'\-][A-Za-zÀ-ÖØ-öø-ÿĀ-ž0-9]+)*", txt))


def make_summary(html_str, limit=230):
    txt = plain_text(html_str)
    if not txt:
        return ''
    if txt.startswith('— '):
        pass
    # Try to cut at a sentence boundary up to limit
    if len(txt) <= limit:
        return txt
    cut = txt[:limit]
    # find last sentence end in a reasonable range
    matches = list(re.finditer(r'[.!?…](?=\s|$)', cut))
    if matches:
        pos = matches[-1].end()
        if pos >= 80:
            return cut[:pos].strip()
    # otherwise cut at a word boundary
    sp = cut.rfind(' ')
    if sp > 80:
        cut = cut[:sp]
    return cut.rstrip(' ,;:—-') + '…'


def load_batches(collection, expected_count):
    files = sorted((BATCH / collection).glob('*.json'))
    items = []
    for f in files:
        d = json.loads(f.read_text(encoding='utf-8'))
        if d.get('book') != collection:
            continue
        items.append(d)
    items.sort(key=lambda x: (x.get('order', 0), x.get('slug', '')))
    if len(items) != expected_count:
        raise RuntimeError(f'{collection}: expected {expected_count} batch files, found {len(items)}')
    orders = [x.get('order') for x in items]
    if orders != list(range(1, expected_count + 1)):
        raise RuntimeError(f'{collection}: unexpected orders {orders[:10]}...{orders[-5:]}')
    slugs = [x.get('slug') for x in items]
    if len(set(slugs)) != len(slugs):
        raise RuntimeError(f'{collection}: duplicate slugs')
    for it in items:
        for lang in LANGS:
            t = (it.get('titles') or {}).get(lang)
            c = (it.get('contents') or {}).get(lang)
            if not isinstance(t, str) or not t.strip():
                raise RuntimeError(f'{collection}/{it.get("slug")}: missing title {lang}')
            if not isinstance(c, str) or not c.strip():
                raise RuntimeError(f'{collection}/{it.get("slug")}: missing content {lang}')
        if collection == 'pitre':
            if not (it.get('titles') or {}).get('scn') or not (it.get('contents') or {}).get('scn'):
                raise RuntimeError(f'pitre/{it.get("slug")}: missing original scn text')
    return items


def make_cover_svg(meta, accent, label, author, title_lines, subtitle, year, note, out_path):
    w, h = 760, 1140
    # simple elegant typographic cover with colored band and framed title
    texts = []
    y = 176
    # top label
    texts.append(f'<text x="72" y="96" font-family="Helvetica, Arial, sans-serif" font-size="19" letter-spacing="5" fill="{accent}">BEFORE LANG</text>')
    texts.append(f'<line x1="72" y1="126" x2="688" y2="126" stroke="{accent}" stroke-width="2"/>')
    texts.append(f'<text x="688" y="96" text-anchor="end" font-family="Helvetica, Arial, sans-serif" font-size="16" letter-spacing="2" fill="#6d6458">{label}</text>')
    # big central colored monogram / numeral block
    texts.append(f'<rect x="72" y="220" width="616" height="8" fill="{accent}"/>')
    # author
    texts.append(f'<text x="72" y="310" font-family="Georgia, serif" font-size="24" letter-spacing="2.2" fill="#3a342d">{author}</text>')
    # title lines
    title_size = 78 if max(len(x) for x in title_lines) <= 13 else (66 if max(len(x) for x in title_lines) <= 17 else 56)
    ty = 425
    for line in title_lines:
        texts.append(f'<text x="72" y="{ty}" font-family="Georgia, serif" font-size="{title_size}" font-weight="700" letter-spacing="-0.5" fill="#211e1a">{line}</text>')
        ty += int(title_size * 1.02)
    # subtitle
    sy = min(ty + 18, 820)
    for i, line in enumerate(subtitle.split('\n')):
        texts.append(f'<text x="72" y="{sy + i*34}" font-family="Georgia, serif" font-style="italic" font-size="25" fill="{accent}">{line}</text>')
    # bottom accent block
    texts.append(f'<rect x="72" y="938" width="616" height="2" fill="{accent}"/>')
    texts.append(f'<text x="72" y="996" font-family="Helvetica, Arial, sans-serif" font-size="22" letter-spacing="1.5" fill="#3a342d">{year}</text>')
    texts.append(f'<text x="688" y="996" text-anchor="end" font-family="Helvetica, Arial, sans-serif" font-size="17" fill="#6d6458">{note}</text>')
    # reverting to top? add small diamond ornament
    texts.append(f'<text x="72" y="1070" font-family="Georgia, serif" font-size="18" letter-spacing="1.6" fill="#6d6458">BEFORE LANG · CLASSIC FAIRY-TALE SOURCES</text>')
    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">
<rect width="{w}" height="{h}" fill="#f4eee1"/>
<rect x="28" y="28" width="{w-56}" height="{h-56}" fill="none" stroke="{accent}" stroke-width="3"/>
<rect x="42" y="42" width="{w-84}" height="{h-84}" fill="none" stroke="#d8cdb8" stroke-width="1"/>
{''.join(texts)}
</svg>
'''
    out_path = Path(out_path)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(svg, encoding='utf-8')
    return out_path


def generate_covers():
    specs = [
        ('before-straparola.svg', '#8a6a2f', 'I', 'GIOVANNI FRANCESCO STRAPAROLA',
         ['LE PIA-', 'CEVOLI', 'NOTTI'], 'The Pleasant Nights', '1550–1553', '75 favole'),
        ('before-basile.svg', '#2f5a8a', 'II', 'GIAMBATTISTA BASILE',
         ['LO CUNTO', 'DE LI CUNTI'], 'Pentamerone\nThe Tale of Tales', '1634–1636', '50 fiabe'),
        ('before-perrault.svg', '#a34f63', 'III', 'CHARLES PERRAULT',
         ['HISTOIRES', 'OU CONTES', 'DU TEMPS', 'PASSÉ'], 'Mother Goose · 1697', '1697', '11 testi'),
        ('before-grimm.svg', '#2f6b4f', 'IV', 'JACOB &amp; WILHELM GRIMM',
         ['KINDER- UND', 'HAUSMÄRCHEN'], 'Children’s and Household Tales', '1812–1857', '200 fiabe + 10 leggende'),
        ('before-pitre.svg', '#5d3f72', 'V', 'GIUSEPPE PITRÈ',
         ['FIABE, NOVELLE', 'E RACCONTI', 'POPOLARI SICILIANI'], 'Sicilian Folk Tales', '1875', '300 fiabe'),
    ]
    for fn, accent, label, author, lines, sub, year, note in specs:
        p = ROOT / 'assets/covers' / fn
        make_cover_svg(None, accent, label, author, lines, sub, year, note, p)
        log('wrote cover', p.name)


def normalize_tokens(text):
    s = text.lower()
    for a, b in [('ß', 'ss'), ('œ', 'oe'), ('æ', 'ae'), ('ø', 'o'), ('ł', 'l')]:
        s = s.replace(a, b)
    s = unicodedata.normalize('NFD', s)
    s = ''.join(c for c in s if unicodedata.category(c) != 'Mn')
    s = re.sub(r'[^a-z0-9]+', ' ', s).strip()
    return s.split()


def encode_postings(ids):
    prev = 0
    out = bytearray()
    for n in sorted(set(ids)):
        d = n - prev
        prev = n
        while d >= 0x80:
            out.append((d & 0x7f) | 0x80)
            d >>= 7
        out.append(d)
    return base64.b64encode(bytes(out)).decode('ascii')


def build_search_index():
    log('building search index...')
    lib = load_js_json(ROOT / 'data/library.js', '')
    books_sorted = sorted(lib['books'], key=lambda b: (b['year'], b.get('order', 0)))
    docs = []
    for b in books_sorted:
        for s in b['stories']:
            docs.append((b['id'], s))
    log('search docCount', len(docs))

    # load all book content per language from data/books
    book_by_id = {b['id']: b for b in lib['books']}
    all_content = {lc: {} for lc in LANGS}
    for b in lib['books']:
        bid = b['id']
        for lc in LANGS:
            p = ROOT / 'data/books' / bid / (lc + '.js')
            if not p.exists():
                if b.get('pdf'):
                    continue
                raise RuntimeError(f'missing data file {p}')
            s = p.read_text(encoding='utf-8')
            m = re.search(r'\]\["' + lc + r'"\]\s*=\s*(\{.*\});\s*$', s, re.S)
            if not m:
                raise RuntimeError(f'cannot parse {p}')
            data = json.loads(m.group(1))
            for slug, h in data.get('stories', {}).items():
                all_content[lc][(bid, slug)] = h
            if len(data.get('stories', {})) != b['storyCount']:
                log(f'WARN story count mismatch {bid}/{lc}: {len(data.get("stories", {}))} vs {b["storyCount"]}')

    buckets = ['0'] + [chr(ord('a') + i) for i in range(26)]
    out_dir = ROOT / 'data/search'
    manifest = {'version': 1, 'languages': {}, 'docCount': len(docs)}
    for lc in LANGS:
        t0 = time.time()
        terms = {}  # term -> list of doc idx
        for idx, (bid, story) in enumerate(docs):
            h = all_content[lc].get((bid, story['slug']))
            if h is None:
                # PDF-only volumes have no text edition and no full-text postings
                b = book_by_id[bid]
                if not b.get('pdf'):
                    raise RuntimeError(f'missing content for {bid}/{story["slug"]}/{lc}')
                continue
            toks = set(w for w in normalize_tokens(plain_text(h)) if 2 <= len(w) <= 40)
            for w in toks:
                terms.setdefault(w, []).append(idx)
        by_bucket = {b: {} for b in buckets}
        postings_total = 0
        for term in sorted(terms):
            ids = terms[term]
            postings_total += len(ids)
            b = term[0] if 'a' <= term[0] <= 'z' else '0'
            by_bucket[b][term] = encode_postings(ids)
        total_bytes = 0
        ldir = out_dir / lc
        ldir.mkdir(parents=True, exist_ok=True)
        for b in buckets:
            obj = {'terms': by_bucket[b]}
            text = json.dumps(obj, ensure_ascii=False, separators=(',', ':'))
            p = ldir / (b + '.json')
            p.write_text(text, encoding='utf-8')
            total_bytes += len(text.encode('utf-8'))
        manifest['languages'][lc] = {
            'buckets': buckets,
            'terms': len(terms),
            'postings': postings_total,
            'bytes': total_bytes,
        }
        log(f'search {lc}: terms={len(terms)} postings={postings_total} bytes={total_bytes} ({time.time()-t0:.1f}s)')
    (out_dir / 'manifest.json').write_text(json.dumps(manifest, ensure_ascii=False, separators=(',', ':')) + '\n', encoding='utf-8')
    log('search manifest updated')


def main():
    log('=== load batches')
    all_batches = {}
    for coll in SECTIONS:
        all_batches[coll] = load_batches(coll, EXPECTED[coll])
        log(coll, len(all_batches[coll]), 'stories ok')

    # Load existing library and remove any previous before books for idempotency
    lib = load_js_json(ROOT / 'data/library.js', '')
    lib['books'] = [b for b in lib['books'] if b.get('section') != 'before']
    existing_ids = {b['id'] for b in lib['books']}

    # Build new books
    new_books = []
    summary_new = {}
    class_new = {}
    for coll in SECTIONS:
        meta = BOOK_META[coll]
        stories = []
        for n, batch in enumerate(all_batches[coll], 1):
            slug = batch['slug']
            title = {lc: batch['titles'][lc].strip() for lc in LANGS}
            words = {}
            for lc in LANGS:
                stats = (batch.get('stats') or {}).get(lc) or {}
                w = stats.get('words')
                if not isinstance(w, int) or w <= 0:
                    w = word_count(batch['contents'][lc])
                words[lc] = w
            sid = f"{coll}-{n:02d}"
            if coll == 'pitre':
                title['scn'] = batch['titles']['scn']
                words['scn'] = ((batch.get('stats') or {}).get('scn') or {}).get('words') or word_count(batch['contents']['scn'])
            stories.append({
                'n': n, 'id': sid, 'slug': slug, 'title': title,
                'words': words, 'figures': 0,
            })
            key = f"{coll}/{slug}"
            summary_new[key] = {lc: make_summary(batch['contents'][lc]) for lc in LANGS}
            class_new[key] = {
                'atu': [],
                'chapter': '',
                'region': 'europe',
                'origin': meta['origin'],
                'source': meta['source'],
                'genre': 'fairytale',
                'tags': (['magic', 'humour'] if coll == 'pitre' else ['magic']),
            }
        book = {
            'id': coll,
            'order': meta['order'],
            'year': meta['year'],
            'title': meta['title'],
            'cover': meta['cover'],
            'coverWidth': 760,
            'coverHeight': 1140,
            'section': 'before',
            'storyCount': len(stories),
            'figures': 0,
            'stories': stories,
        }
        if coll == 'pitre':
            book['sourceLang'] = 'scn'
            book['hasAnnotations'] = True
        new_books.append(book)
        # write data/books/<coll>/<lang>.js
        for lc in LANGS:
            stories_map = {b['slug']: b['contents'][lc] for b in all_batches[coll]}
            data = {'id': coll, 'lang': lc, 'stories': stories_map, 'preface': None}
            out = ROOT / 'data/books' / coll / (lc + '.js')
            out.parent.mkdir(parents=True, exist_ok=True)
            text = ('window.TALES_BOOKS = window.TALES_BOOKS || {};\n'
                    f'window.TALES_BOOKS["{coll}"] = window.TALES_BOOKS["{coll}"] || {{}};\n'
                    f'window.TALES_BOOKS["{coll}"]["{lc}"] = '
                    + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ';\n')
            out.write_text(text, encoding='utf-8')
        if coll == 'pitre':
            scn_map = {b['slug']: b['contents']['scn'] for b in all_batches[coll]}
            scn_data = {'id': coll, 'lang': 'scn', 'stories': scn_map, 'preface': None}
            p = ROOT / 'data/books/pitre/scn.js'
            p.parent.mkdir(parents=True, exist_ok=True)
            p.write_text(
                'window.TALES_BOOKS = window.TALES_BOOKS || {};\n'
                'window.TALES_BOOKS["pitre"] = window.TALES_BOOKS["pitre"] || {};\n'
                'window.TALES_BOOKS["pitre"]["scn"] = ' + json.dumps(scn_data, ensure_ascii=False, separators=(',', ':')) + ';\n',
                encoding='utf-8')
            ann_map = {b['slug']: (b.get('annotations') or {}).get('it', '') for b in all_batches[coll]
                       if (b.get('annotations') or {}).get('it', '').strip()}
            ap = ROOT / 'data/books/pitre/annotations.js'
            ap.write_text(
                'window.TALES_ANNOTATIONS = window.TALES_ANNOTATIONS || {};\n'
                'window.TALES_ANNOTATIONS["pitre"] = ' + json.dumps(ann_map, ensure_ascii=False, separators=(',', ':')) + ';\n',
                encoding='utf-8')
            log('wrote pitre scn.js + annotations.js', len(scn_map), len(ann_map))
        log('wrote data/books/' + coll, len(stories), 'stories')

    # library merge (chronological ordering not required but keep existing order and append)
    lib['books'].extend(new_books)
    # sort books chronologically like site does (year, order) for stable metadata
    lib['books'].sort(key=lambda b: (b['year'], b.get('order', 0)))
    lib['meta']['bookCount'] = len(lib['books'])
    lib['meta']['storyCount'] = sum(b.get('storyCount', 0) for b in lib['books'])
    fig = sum(b.get('figures', 0) for b in lib['books'])
    lib['meta']['figureCount'] = fig
    write_js_global(ROOT / 'data/library.js', 'TALES_LIBRARY', lib)
    log('library updated:', lib['meta'])

    # Summaries
    summaries = load_js_json(ROOT / 'data/summaries.js', '')
    for k in list(summaries.keys()):
        if k.split('/')[0] in SECTIONS:
            del summaries[k]
    summaries.update(summary_new)
    write_js_global(ROOT / 'data/summaries.js', 'TALES_SUMMARIES', summaries)
    log('summaries updated:', len(summaries), 'entries')

    # Classification
    classification = load_js_json(ROOT / 'data/classification.js', '')
    stories_cls = classification.setdefault('stories', {})
    for k in list(stories_cls.keys()):
        if k.split('/')[0] in SECTIONS:
            del stories_cls[k]
    stories_cls.update(class_new)
    write_js_global(ROOT / 'data/classification.js', 'TALES_CLASSIFICATION', classification)
    log('classification updated:', len(stories_cls), 'entries')

    generate_covers()
    build_search_index()
    log('ALL SITE DATA BUILT')


if __name__ == '__main__':
    main()
