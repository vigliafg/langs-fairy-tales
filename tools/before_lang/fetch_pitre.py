#!/usr/bin/env python3
"""Extract the 300 main Sicilian tales + curator annotations from Giuseppe Pitrè,
Fiabe novelle e racconti popolari siciliani (4 vols., 1875), using the Liber Liber
/ Progetto Manuzio EPUB editions.

Output: /tmp/before-lang/sources/pitre.json
Each item: title_scn, content_scn (paragraphs in Sicilian), annotations_it
(VARIANTI E RISCONTRI + footnote notes, original Italian apparatus), meta.
"""
import html
import json
import re
import unicodedata
import urllib.request
import warnings
import zipfile
from pathlib import Path

from bs4 import BeautifulSoup, XMLParsedAsHTMLWarning
warnings.filterwarnings('ignore', category=XMLParsedAsHTMLWarning)

VOLS = [1, 2, 3, 4]
URLS = {
    1: 'https://www.liberliber.eu/mediateca/libri/p/pitre/fiabe_novelle_e_racconti_1/epub/pitre_fiabe_novelle_e_racconti_1.epub',
    2: 'https://www.liberliber.eu/mediateca/libri/p/pitre/fiabe_novelle_e_racconti_2/epub/pitre_fiabe_novelle_e_racconti_2.epub',
    3: 'https://www.liberliber.eu/mediateca/libri/p/pitre/fiabe_novelle_e_racconti_3/epub/pitre_fiabe_novelle_3.epub',
    4: 'https://www.liberliber.eu/mediateca/libri/p/pitre/fiabe_novelle_e_racconti_4/epub/pitre_fiabe_novelle_4.epub',
}
RAW = Path('/tmp/before-lang/raw/pitre')
OUT = Path('/tmp/before-lang/sources/pitre.json')


def esc(s):
    return html.escape(s, quote=False)


def tidy(s):
    s = html.unescape(s or '')
    s = s.replace('\xa0', ' ').replace('\u00ad', '')
    s = re.sub(r'\s+', ' ', s).strip()
    s = re.sub(r'\s+([,.;:!?…])', r'\1', s)
    return s


def to_roman(n):
    vals = [(1000, 'M'), (900, 'CM'), (500, 'D'), (400, 'CD'), (100, 'C'), (90, 'XC'),
            (50, 'L'), (40, 'XL'), (10, 'X'), (9, 'IX'), (5, 'V'), (4, 'IV'), (1, 'I')]
    out = ''
    for v, s in vals:
        while n >= v:
            out += s; n -= v
    return out


def slugify(s):
    s = s.lower().replace('’', "'").replace('«', '').replace('»', '')
    for a, b in [('à', 'a'), ('è', 'e'), ('é', 'e'), ('ì', 'i'), ('ò', 'o'), ('ù', 'u'),
                 ('ü', 'u'), ('ö', 'o'), ('ä', 'a'), ('ë', 'e'), ('ï', 'i'), ('ç', 'c'), ('ñ', 'n')]:
        s = s.replace(a, b)
    s = unicodedata.normalize('NFD', s)
    s = ''.join(c for c in s if unicodedata.category(c) != 'Mn')
    return re.sub(r'[^a-z0-9]+', '-', s).strip('-')


def fetch_volumes():
    RAW.mkdir(parents=True, exist_ok=True)
    for v in VOLS:
        p = RAW / f'pitre_{v}.epub'
        if p.exists() and p.stat().st_size > 10000:
            continue
        req = urllib.request.Request(URLS[v], headers={'User-Agent': 'Mozilla/5.0'})
        data = urllib.request.urlopen(req, timeout=120).read()
        if len(data) < 10000 or not data.startswith(b'PK'):
            raise RuntimeError(f'bad EPUB download for volume {v}')
        p.write_bytes(data)


def parse_epub(path):
    z = zipfile.ZipFile(path)
    opf = z.read('OEBPS/content.opf').decode()
    items = dict(re.findall(r'<item id="([^"]+)" href="([^"]+)"', opf))
    spine = re.findall(r'<itemref idref="([^"]+)"', opf)
    out = []
    for idref in spine:
        href = items.get(idref)
        if not href:
            continue
        h = z.read('OEBPS/' + href).decode('utf-8', 'replace')
        out.append((idref, href, h))
    return out


def parse_note_defs(sections):
    notes = {}
    for idref, href, h in sections:
        if not ('Section0100' in href or 'Section0011' in href):
            continue
        soup = BeautifulSoup(h, 'lxml')
        if not soup.find(id=re.compile(r'^fn\d+$')):
            continue
        for el in soup.find_all(id=re.compile(r'^fn\d+$')):
            node = el
            if node.name != 'li':
                li = node.find_parent('li')
                if li:
                    node = li
            c = BeautifulSoup(str(node), 'lxml')
            for x in c.find_all('sup'):
                x.decompose()
            for a in c.find_all('a'):
                if 'testo_nota_torna' in (a.get('class') or []) or a.get_text(strip=True) in ('↩', '↩︎'):
                    a.decompose()
            txt = tidy(c.get_text(' ', strip=True))
            if txt:
                notes[el.get('id')] = txt
    return notes


def text_no_sups(el):
    c = BeautifulSoup(str(el), 'lxml')
    for sup in c.find_all('sup'):
        sup.decompose()
    root = c.body or c
    return tidy(root.get_text(' ', strip=True))


def collect_refs(elements):
    refs = []
    for el in elements:
        for a in el.find_all('a', class_='testo_nota'):
            m = re.search(r'#(fn\d+)$', a.get('href', ''))
            if m:
                refs.append(m.group(1))
    return refs


def element_paragraphs(el):
    c = BeautifulSoup(str(el), 'lxml')
    for sup in c.find_all('sup'):
        sup.decompose()
    out = []
    ps = c.find_all(['p', 'div'], recursive=False)
    if ps:
        for p in ps:
            t = tidy(p.get_text(' ', strip=True))
            if t:
                out.append(t)
    else:
        t = tidy(c.get_text(' ', strip=True))
        if t:
            out.append(t)
    return out


def para_html(s):
    return '<p>' + esc(s) + '</p>'


def title_from_heading(el):
    txt = text_no_sups(el)
    txt = re.sub(r'^[IVXLC]+\.?\s*', '', txt).strip()
    txt = re.sub(r'\s*[.,]+\s*$', '', txt).strip()
    return txt


def process_segment(segment_elements, notes, meta):
    marker_idx = None
    for i, el in enumerate(segment_elements):
        t = text_no_sups(el).upper().strip(' .')
        if t.startswith('VARIANTI E RISCONTRI'):
            marker_idx = i
            break
    main_els = segment_elements[:marker_idx] if marker_idx is not None else segment_elements
    ann_els = segment_elements[marker_idx + 1:] if marker_idx is not None else []
    refs = collect_refs(segment_elements)

    main_paras = []
    for el in main_els:
        if el.name in ('h1', 'h2', 'h3'):
            continue
        main_paras.extend(element_paragraphs(el))
    ann_paras = []
    for el in ann_els:
        if el.name in ('h1', 'h2', 'h3'):
            continue
        ann_paras.extend(element_paragraphs(el))

    note_lines = []
    seen = set()
    for rid in refs:
        if rid in seen:
            continue
        seen.add(rid)
        if rid in notes:
            note_lines.append((rid[2:], notes[rid]))

    content = '\n'.join(para_html(p) for p in main_paras)
    ann_parts = []
    if ann_paras:
        ann_parts.append('<h3>VARIANTI E RISCONTRI</h3>')
        ann_parts.extend(para_html(p) for p in ann_paras)
    if note_lines:
        ann_parts.append('<h3>Note</h3>')
        for num, nt in note_lines:
            ann_parts.append(para_html(f'{num}. {nt}'))
    annotations = '\n'.join(ann_parts)
    meta = dict(meta)
    meta.update({'annotation_paragraphs': len(ann_paras), 'footnote_count': len(note_lines)})
    return content, annotations, meta


def extract():
    fetch_volumes()
    all_sections = {}
    all_notes = {}
    for v in VOLS:
        secs = parse_epub(RAW / f'pitre_{v}.epub')
        all_sections[v] = secs
        all_notes[v] = parse_note_defs(secs)

    raw = []
    # Volume 1: story I is inside Section0020 after SERIE PRIMA; II-L are Section0021..0069
    for idref, href, h in all_sections[1]:
        if idref == 'Section0020':
            soup = BeautifulSoup(h, 'lxml')
            kids = [c for c in soup.body.children if getattr(c, 'name', None)]
            idx_i = next((i for i, c in enumerate(kids) if c.name == 'p' and tidy(c.get_text(' ', strip=True)) == 'I.'), None)
            if idx_i is None:
                raise RuntimeError('story I not found in Volume 1 Section0020')
            title = re.sub(r'\s*[.,]+\s*$', '', text_no_sups(kids[idx_i + 1])).strip()
            content, ann, meta = process_segment(kids[idx_i + 2:], all_notes[1], {'vol': 1, 'idref': idref})
            raw.append({'title': title, 'content': content, 'annotations': ann, 'meta': meta})
        elif re.match(r'^Section00(2[1-9]|[3-5][0-9]|6[0-9])$', idref):
            soup = BeautifulSoup(h, 'lxml')
            kids = [c for c in soup.body.children if getattr(c, 'name', None)]
            if not kids or kids[0].name != 'h1':
                continue
            title = title_from_heading(kids[0])
            if not title:
                continue
            content, ann, meta = process_segment(kids[1:], all_notes[1], {'vol': 1, 'idref': idref})
            raw.append({'title': title, 'content': content, 'annotations': ann, 'meta': meta})

    # Volumes 2 and 3: one h1 story per section
    for v in (2, 3):
        for idref, href, h in all_sections[v]:
            if not re.match(r'^Section00\d\d?$', idref):
                continue
            if idref in ('Section0001', 'Section0002', 'Section0003', 'Section0004', 'Section0005'):
                continue
            soup = BeautifulSoup(h, 'lxml')
            kids = [c for c in soup.body.children if getattr(c, 'name', None)]
            if not kids or kids[0].name != 'h1':
                continue
            if not re.match(r'^[IVXLC]+\.?\s', text_no_sups(kids[0])):
                continue
            title = title_from_heading(kids[0])
            if not title:
                continue
            content, ann, meta = process_segment(kids[1:], all_notes[v], {'vol': v, 'idref': idref})
            raw.append({'title': title, 'content': content, 'annotations': ann, 'meta': meta})

    # Volume 4: three large sections containing multiple h2 stories; stop at Saggio albanese
    for idref, href, h in all_sections[4]:
        if not any(x in href for x in ('Section0006.xhtml', 'Section0007.xhtml', 'Section0008.xhtml')):
            continue
        soup = BeautifulSoup(h, 'lxml')
        kids = [c for c in soup.body.children if getattr(c, 'name', None)]
        current = None
        def flush():
            nonlocal current
            if current is not None:
                c, a, m = process_segment(current['elements'], all_notes[4], {'vol': 4, 'idref': idref})
                raw.append({'title': current['title'], 'content': c, 'annotations': a, 'meta': m})
                current = None
        for c in kids:
            txt = text_no_sups(c) if getattr(c, 'name', None) else ''
            if c.name == 'h1' and 'SAGGIO DI NOVELLINE' in txt.upper():
                break
            if c.name == 'h1' and ('SERIE' in txt.upper() or 'APPENDICE' in txt.upper()):
                continue
            if c.name == 'h2' and re.match(r'^[IVXLC]+\.?\s', txt):
                flush()
                current = {'title': title_from_heading(c), 'elements': []}
            elif current is not None:
                current['elements'].append(c)
        flush()

    if len(raw) != 300:
        raise RuntimeError(f'expected 300 tales, got {len(raw)}')

    used = {}
    items = []
    for i, s in enumerate(raw, 1):
        if not s['title'] or not s['content'].strip():
            raise RuntimeError(f'empty story at {i}')
        base_slug = f'{i:03d}-{slugify(s["title"])}'
        slug = base_slug
        k = 2
        while slug in used:
            slug = f'{base_slug}-{k}'; k += 1
        used[slug] = 1
        items.append({
            'order': i, 'slug': slug, 'source_lang': 'scn',
            'title_scn': s['title'], 'content_scn': s['content'],
            'annotations_it': s['annotations'],
            'meta': dict(s['meta'], roman=to_roman(i)),
        })
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps({'collection': 'pitre', 'items': items}, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
    from bs4 import BeautifulSoup as BS
    words = [len(re.findall(r'\w+', BS(it['content_scn'], 'lxml').get_text(' ', strip=True))) for it in items]
    aw = [len(re.findall(r'\w+', BS(it['annotations_it'], 'lxml').get_text(' ', strip=True))) for it in items]
    print('wrote', OUT, 'items', len(items), 'story words', sum(words), 'annotation words', sum(aw),
          'notes', sum(it['meta']['footnote_count'] for it in items))
    print('first:', items[0]['order'], items[0]['title_scn'], '| last:', items[-1]['order'], items[-1]['title_scn'])


if __name__ == '__main__':
    extract()
