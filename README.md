# The Lang Fairy Books · I libri delle fate di Andrew Lang

A bilingual English/Italian website with twenty-five books by Andrew and
Leonora Blanche Lang: the twelve colour Fairy Books (1889–1910) and *The
Arabian Nights Entertainments* (1898), plus the twelve companion volumes of
the **Other Tales** section (1891–1913) — *The Blue Poetry Book*, *The True
Story Book*, *The Red True Story Book*, *The Animal Story Book*, *The Red
Book of Animal Stories*, *The Book of Romance*, *The Red Romance Book*,
*The Book of Princes and Princesses*, *The Red Book of Heroes*, *The All
Sorts of Stories Book*, *The Book of Saints and Heroes* and *The Strange
Story Book* — read tale by tale in both languages (952 entries, 417
interior illustrations). The last three volumes are faithful PDF scans of
the original editions, opened in the browser PDF viewer.

The site also has a **Beyond Lang** section with nineteen public-domain
collections outside Lang's twenty-five books: *The Chinese Fairy Book*
(1921), *Korean Folk Tales* (1913), *Czechoslovak Fairy Tales* (1919), *The
Laughing Prince* (1921), *Mighty Mikko* (1922), *Where Animals Talk* (1912),
*A Chinese Wonder Book* (1919), *The Shoemaker's Apron* (1920), *The Swedish
Fairy Book* (1921), *Filipino Popular Tales* (1921), *The Jewish Fairy
Book* (1920), *Forty-Four Turkish Fairy Tales* (1913), *Tibetan Folk Tales*
(1925), *The Myths of Mexico & Peru* (1913), *Australian Legendary Tales*
(1896), *Rumanian Bird and Beast Stories* (1915), *Japanese Fairy Tales*
(1908), *The Danish Fairy Book* (1922) and *West African Folk-Tales* (1917).
The section has its own
sidebar listing only its own books and tales; its 744 tales are translated
into all six site languages (1,696 entries in total).

Sito bilingue inglese/italiano con venticinque libri di Andrew e Leonora
Blanche Lang: i dodici libri colorati (1889–1910) e *Le mille e una notte*
(1898), più i dodici volumi compagni della sezione **Altre storie**
(1891–1913), letti voce per voce in entrambe le lingue (952 voci,
417 illustrazioni nel testo). Gli ultimi tre volumi sono scansioni PDF
fedeli delle edizioni originali, aperte nel visualizzatore PDF del browser.

Il sito include inoltre la sezione **Beyond Lang**, con diciannove raccolte di
pubblico dominio esterne ai venticinque libri di Lang: *The Chinese Fairy
Book* (1921), *Korean Folk Tales* (1913), *Czechoslovak Fairy Tales* (1919),
*The Laughing Prince* (1921), *Mighty Mikko* (1922), *Where Animals Talk*
(1912), *A Chinese Wonder Book* (1919), *The Shoemaker's Apron* (1920),
*The Swedish Fairy Book* (1921), *Filipino Popular Tales* (1921), *The
Jewish Fairy Book* (1920), *Forty-Four Turkish Fairy Tales* (1913), *Tibetan
Folk Tales* (1925), *The Myths of Mexico & Peru* (1913), *Australian
Legendary Tales* (1896), *Rumanian Bird and Beast Stories* (1915),
*Japanese Fairy Tales* (1908), *The Danish Fairy Book* (1922) e *West African
Folk-Tales* (1917). La
sezione ha una propria barra laterale con il solo indice dei propri libri e
delle proprie fiabe; le 744 fiabe sono tradotte in tutte e sei le lingue del
sito (1.696 voci in totale).

**Live site / Sito pubblicato:** https://vigliafg.github.io/langs-fairy-tales/

## Structure / Struttura

- `index.html`, `assets/css`, `assets/js` — the website (sidebar in two
  groups, Coloured Fairy Books and Other Tales, plus the Beyond Lang
  section; reader with English/Italian tabs; book pages with prefaces;
  "Lang and his times" essay; reading guide).
- `data/library.js`, `data/books/<book>/<language>.js` — story texts in
  English, Italian, French, German, Spanish and Portuguese, split by book and
  language so the reader loads only the text it needs.
- `assets/covers/`, `assets/images/` — covers, title pages and interior
  illustrations, including the new Beyond Lang covers.
- `tales/` — the EPUB books, in English and Italian (22 books in both
  languages, plus the two combined Coloured/Arabian Nights volumes).
- `assets/pdf/` — faithful PDF scans from the Internet Archive of the
  three volumes with no text edition: *The Red Book of Animal Stories*
  (1899), *The All Sorts of Stories Book* (1911) and *The Book of Saints
  and Heroes* (1912).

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
translator engine via OpenRouter).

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
French, German, Spanish and Portuguese were produced for this site via
OpenRouter. The originally requested `meta/muse-spark-1.3-contributor` model
was unavailable on OpenRouter (HTTP 404 / provider deprecation), so the
translations used its official successor `meta/muse-ember-1.1` on the same
OpenRouter key. The Beyond Lang covers are new typographic covers created
for this section.

Note on *West African Folk-Tales*: the work is public domain in the USA
(published 1917; W. H. Barker died in 1929), and Project Gutenberg distributes
it as public domain. No death date is recorded in the Library of Congress or
VIAF authority records for Cecilia Sinclair, so the EU life+70 status should
be checked separately before any commercial EU reuse.

The biography page uses a reimagined portrait of Andrew and Leonora Lang,
produced from a photograph of Lang and a portrait of his wife; it is an
imaginary reconstruction, not a historical photograph.
