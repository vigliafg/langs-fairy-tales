# The Lang Folktale Library · La biblioteca delle fiabe di Lang

**The Lang Folktale Library** is a six-language static website with **49 books** and **2,342
entries** in six site languages (English, Italian, French, German, Spanish
and Portuguese), plus Giuseppe Pitrè's original Sicilian texts:

- **Andrew Lang and the Lang library** — twenty-five books by Andrew and
  Leonora Blanche Lang: the twelve colour Fairy Books (1889–1910), *The
  Arabian Nights Entertainments* (1898) and the twelve companion volumes of
  the **Other Tales** section (1891–1913), 952 entries and 417 interior
  illustrations. The last three volumes are faithful PDF scans of the
  original editions, opened in the browser PDF viewer.
- **Before Lang** — five foundational collections behind the literary fairy
  tale, with their own sidebar: Giovanni Francesco Straparola's *Le
  piacevoli notti* (1550–1553, 75 favole), Giambattista Basile's *Lo cunto de
  li cunti / Pentamerone* (1634–1636, 50 fiabe), Charles Perrault's
  *Histoires ou contes du temps passé* (1697, 11 texts), Jacob and Wilhelm
  Grimm's *Kinder- und Hausmärchen* (1812–1857, 200 tales and 10 legends) and
  Giuseppe Pitrè's *Fiabe, novelle e racconti popolari siciliani* (1875, 300
  tales). That is 646 entries. Pitrè's tales are available in the original
  Sicilian, in current Italian and in the five other site languages, with
  the curator's *Varianti e riscontri* and lexical notes in Italian. The
  section sidebar shows only these five collections on the section, book and
  reader pages.
- **Presentation** (`#/presentation`) — the project's statement in six
  languages: a library of folktales rather than authors, the Lang nucleus,
  Before Lang and Beyond Lang, the difference between folktales and literary
  fairy tales, narrative structure and character relations after Propp,
  Greimas and Jung, translation as structural transmission, the 2026
  linguistic level, who the site is for, and the reading guide for Lang’s,
  Before Lang and Beyond Lang collections. The section has its own sidebar
  with the twelve chapters.
- **Beyond Lang** — nineteen public-domain collections outside Lang's
  twenty-five books, 744 tales, with their own sidebar: *The Chinese Fairy
  Book* (1921), *Korean Folk Tales* (1913), *Czechoslovak Fairy Tales*
  (1919), *The Laughing Prince* (1921), *Mighty Mikko* (1922), *Where Animals
  Talk* (1912), *A Chinese Wonder Book* (1919), *The Shoemaker's Apron*
  (1920), *The Swedish Fairy Book* (1921), *Filipino Popular Tales* (1921),
  *The Jewish Fairy Book* (1920), *Forty-Four Turkish Fairy Tales* (1913),
  *Tibetan Folk Tales* (1925), *The Myths of Mexico & Peru* (1913),
  *Australian Legendary Tales* (1896), *Rumanian Bird and Beast Stories*
  (1915), *Japanese Fairy Tales* (1908), *The Danish Fairy Book* (1922) and
  *West African Folk-Tales* (1917).

**The Lang Folktale Library** è un sito statico in sei lingue con **49 libri** e **2.342 voci** in
sei lingue del sito (inglese, italiano, francese, tedesco, spagnolo e
portoghese), più i testi originali siciliani di Giuseppe Pitrè:

- **Andrew Lang e la biblioteca Lang** — venticinque libri di Andrew e
  Leonora Blanche Lang: i dodici libri colorati (1889–1910), *Le mille e una
  notte* (1898) e i dodici volumi compagni della sezione **Altre storie**
  (1891–1913), 952 voci e 417 illustrazioni nel testo. Gli ultimi tre volumi
  sono scansioni PDF fedeli delle edizioni originali, aperte nel
  visualizzatore PDF del browser.
- **Before Lang** — cinque raccolte fondative alle origini della fiaba
  letteraria, con una propria barra laterale: *Le piacevoli notti* di
  Giovanni Francesco Straparola (1550–1553, 75 favole), *Lo cunto de li cunti
  / Pentamerone* di Giambattista Basile (1634–1636, 50 fiabe), *Histoires ou
  contes du temps passé* di Charles Perrault (1697, 11 testi), *Kinder- und
  Hausmärchen* di Jacob e Wilhelm Grimm (1812–1857, 200 fiabe e 10 leggende)
  e *Fiabe, novelle e racconti popolari siciliani* di Giuseppe Pitrè (1875,
  300 fiabe). In totale 646 voci. Le fiabe di Pitrè sono disponibili nel testo
  originale siciliano, in italiano corrente e nelle altre cinque lingue del
  sito, con le *Varianti e riscontri* e le note lessicali del curatore in
  italiano. La barra laterale mostra solo queste cinque raccolte nelle pagine
  della sezione, dei libri e del lettore.
- **Presentazione** (`#/presentation`) — il testo di presentazione del
  progetto in sei lingue: una biblioteca di racconti, non di autori; il nucleo
  Lang, Before Lang e Beyond Lang; differenza fra folktales e fiabe d’autore;
  struttura, personaggi e relazioni (Propp, Greimas, Jung); la traduzione
  come trasferimento strutturale; il livello linguistico del 2026; a chi si
  rivolge il sito; la guida di lettura per le raccolte di Lang, Before Lang e
  Beyond Lang. La sezione ha una propria barra laterale con i dodici capitoli.
- **Beyond Lang** — diciannove raccolte di pubblico dominio esterne ai
  venticinque libri di Lang, 744 fiabe, con una propria barra laterale: *The
  Chinese Fairy Book* (1921), *Korean Folk Tales* (1913), *Czechoslovak
  Fairy Tales* (1919), *The Laughing Prince* (1921), *Mighty Mikko* (1922),
  *Where Animals Talk* (1912), *A Chinese Wonder Book* (1919), *The
  Shoemaker's Apron* (1920), *The Swedish Fairy Book* (1921), *Filipino
  Popular Tales* (1921), *The Jewish Fairy Book* (1920), *Forty-Four Turkish
  Fairy Tales* (1913), *Tibetan Folk Tales* (1925), *The Myths of Mexico &
  Peru* (1913), *Australian Legendary Tales* (1896), *Rumanian Bird and Beast
  Stories* (1915), *Japanese Fairy Tales* (1908), *The Danish Fairy Book*
  (1922) e *West African Folk-Tales* (1917).

**Live site / Sito pubblicato:** https://lang-folktale-library.vigliafg.workers.dev/

## Structure / Struttura

- `index.html`, `assets/css`, `assets/js` — the website (sidebar in two
  groups, Coloured Fairy Books and Other Tales, plus the Before Lang and
  Beyond Lang sections with dedicated sidebars; reader with six language
  tabs; book pages with prefaces; "Lang and his times" essay; reading
  guide).
- `data/presentation.js` — the project presentation in the six site languages.
- `data/library.js`, `data/books/<book>/<language>.js` — story texts in
  English, Italian, French, German, Spanish and Portuguese, split by book and
  language so the reader loads only the text it needs.
- `assets/covers/`, `assets/images/` — covers, title pages and interior
  illustrations, including the new Before Lang and Beyond Lang covers.
- `data/books/pitre/{scn,annotations}.js` — Pitrè’s original Sicilian texts
  and the curator’s Italian apparatus.
- `tales/` — the EPUB books, in English and Italian (22 books in both
  languages, plus the two combined Coloured/Arabian Nights volumes).
- `assets/pdf/` — faithful PDF scans from the Internet Archive of the
  three volumes with no text edition: *The Red Book of Animal Stories*
  (1899), *The All Sorts of Stories Book* (1911) and *The Book of Saints
  and Heroes* (1912).

## SEO and AI discovery / SEO e ricerca AI

The site ships a full classic-SEO and AI-discovery layer, generated by
`tools/seo/build_seo.mjs`:

- static language and section landing pages with canonical URLs, hreflang
  alternates, Open Graph / Twitter cards and JSON-LD (`/`, `/presentation/`,
  `/before/`, `/beyond/`, `/guide/`, `/lang/`, `/it/`, `/fr/`, `/de/`, `/es/`,
  `/pt/`);
- static pages for all 49 books in all six languages (`/book/<id>/` and
  `/<lang>/book/<id>/`) with contents, cover, metadata and `Book` + `ItemList`
  structured data;
- `sitemap.xml` with hreflang alternates for all 330 URLs and `robots.txt`
  explicitly allowing search engines and AI crawlers;
- `llms.txt` and `llms-full.txt` (the full English presentation and catalog
  for AI answer engines);
- semantic, pre-rendered fallback content in the root `index.html`, plus
  dynamic metadata, canonical/hreflang and route-level JSON-LD in the app.

Il sito include un livello completo di **SEO classico e SEO per AI**,
generato da `tools/seo/build_seo.mjs`:

- pagine statiche per lingua e sezione con URL canonici, hreflang, Open Graph /
  Twitter e JSON-LD (`/`, `/presentation/`, `/before/`, `/beyond/`,
  `/guide/`, `/lang/`, `/it/`, `/fr/`, `/de/`, `/es/`, `/pt/`);
- pagine statiche per tutti i 49 libri in tutte e sei le lingue
  (`/book/<id>/` e `/<lang>/book/<id>/`) con indice, copertina, metadati e
  dati strutturati `Book` + `ItemList`;
- `sitemap.xml` con alternati hreflang per tutti i 330 URL e `robots.txt`
  che consente esplicitamente motori di ricerca e crawler AI;
- `llms.txt` e `llms-full.txt` (presentazione e catalogo completi in inglese
  per i motori di risposta AI);
- contenuto semantico pre-renderizzato in `index.html`, più metadati dinamici,
  canonical/hreflang e JSON-LD per rotta nell'app.

To rebuild the SEO files / Per rigenerare i file SEO:

```sh
node tools/seo/build_seo.mjs
```

## Run locally / Eseguire in locale

```sh
python3 -m http.server 8999
# then open http://127.0.0.1:8999/
```

## Credits / Crediti

English texts and illustrations of the Lang books come from Project
Gutenberg eBooks of the Longmans editions. Covers and title pages are scans
of early Longmans editions from Project Gutenberg and the Internet Archive.
Italian texts are the companion translations prepared for this collection
(the Other Tales text volumes were translated with the Noesis ebook
translator engine).

The dedication, preface and introduction of *The Blue Fairy Book* (1889)
come from the Wikisource transcription of the 1889 Longmans edition and are
included on the book page in all six site languages; the long introduction is
kept in a collapsed disclosure above the contents.

Prefaces, notes, forewords and introductions are included for 26 further
books (Before Lang, Beyond Lang and the three scanned Lang volumes), drawn
from Project Gutenberg, Wikisource, the Liber Liber edition of Pitrè and
cleaned OCR from the Internet Archive scans of the illustrated volumes, and
translated in all six site languages. Long prefatory texts (including those
of Rumanian Bird and Beast Stories and Pitrè’s first volume) open in collapsed
disclosures above the contents. *A Chinese Wonder Book* has no preface in its
1919 edition and therefore none is shown.

The Before Lang collections come from public-domain editions on Project
Gutenberg and Wikisource: Straparola from Wikisource (edition Rua) and
Project Gutenberg; Basile from Project Gutenberg (#77385–#77386); Perrault
from Wikisource (1697 and 1902 editions) and Project Gutenberg; Grimm from
Wikisource (1857 edition). Pitrè’s *Fiabe, novelle e racconti popolari
siciliani* (1875) comes from the Liber Liber / Progetto Manuzio digital
edition (four volumes, CC BY-NC-SA 4.0 for the digital edition; the original
1875 work is in the public domain), including the *Varianti e riscontri* and
footnotes kept as the curator’s Italian apparatus. Pitrè’s tales were
translated in two stages (Sicilian → current Italian → English, French,
German, Spanish, Portuguese) with Meta Muse Ember 1.1 and editorial
revision with Gemini 3.1 Flash Lite. The Before
Lang covers are new typographic covers created for this section.

The nineteen Beyond Lang collections come from Project Gutenberg, Wikisource
and the Internet Sacred Text Archive:

- Project Gutenberg: *The Chinese Fairy Book* (#29939), *Korean Folk Tales*
  (#51002), *Czechoslovak Fairy Tales* (#32217), *The Laughing Prince*
  (#19713), *Mighty Mikko* (#38112), *Where Animals Talk* (#58900),
  *A Chinese Wonder Book* (#18674), *The Shoemaker's Apron* (#33002), *The
  Swedish Fairy Book* (#37193), *Filipino Popular Tales* (#8299), *The Myths
  of Mexico & Peru* (#53080), *Australian Legendary Tales* (#3833) and
  *Rumanian Bird and Beast Stories* (#43059), *Japanese Fairy Tales* (#4018)
  and *West African Folk-Tales* (#66923).
- Wikisource: *The Jewish Fairy Book* (Gerald Friedlander, 1920).
- Internet Archive: *The Danish Fairy Book* (1922).
- Internet Sacred Text Archive: *Forty-Four Turkish Fairy Tales* (1913) and
  *Tibetan Folk Tales* (1925).

Their English texts are public domain; their translations into Italian,
French, German, Spanish and Portuguese were produced for this site with
Meta Muse Ember 1.1. The Beyond Lang covers are new typographic covers
created for this section.

Note on *West African Folk-Tales*: the work is public domain in the USA
(published 1917; W. H. Barker died in 1929), and Project Gutenberg distributes
it as public domain. No death date is recorded in the Library of Congress or
VIAF authority records for Cecilia Sinclair, so the EU life+70 status should
be checked separately before any commercial EU reuse.

The biography page uses a reimagined portrait of Andrew and Leonora Lang,
produced from a photograph of Lang and a portrait of his wife; it is an
imaginary reconstruction, not a historical photograph.
