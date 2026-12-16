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

Sito bilingue inglese/italiano con venticinque libri di Andrew e Leonora
Blanche Lang: i dodici libri colorati (1889–1910) e *Le mille e una notte*
(1898), più i dodici volumi compagni della sezione **Altre storie**
(1891–1913), letti voce per voce in entrambe le lingue (952 voci,
417 illustrazioni nel testo). Gli ultimi tre volumi sono scansioni PDF
fedeli delle edizioni originali, aperte nel visualizzatore PDF del browser.

**Live site / Sito pubblicato:** https://vigliafg.github.io/langs-fairy-tales/

## Structure / Struttura

- `index.html`, `assets/css`, `assets/js` — the website (sidebar in two
  groups, Coloured Fairy Books and Other Tales, reader with
  English/Italian tabs, book pages with prefaces, "Lang and his times"
  essay, reading guide).
- `data/library.js`, `data/books/` — story texts in English and Italian.
- `assets/covers/`, `assets/images/` — covers, title pages and interior
  illustrations.
- `tales/` — the EPUB books, in English and Italian (22 books in both
  languages, plus the two combined Coloured/Arabian Nights volumes).
- `assets/pdf/` — faithful PDF scans from the Internet Archive of the
  three volumes with no text edition: *The Red Book of Animal Stories*
  (1899), *The All Sorts of Stories Book* (1911), *The Book of Saints and
  Heroes* (1912).

## Run locally / Eseguire in locale

```sh
python3 -m http.server 8999
# then open http://127.0.0.1:8999/
```

## Credits / Crediti

English texts and illustrations come from Project Gutenberg eBooks of the
Longmans editions. Covers and title pages are scans of early Longmans
editions from Project Gutenberg and the Internet Archive. Italian texts
are the companion translations prepared for this collection (the Other
Tales text volumes were translated with the Noesis ebook translator engine
via OpenRouter, model meta/muse-spark-1.3-contributor; the three PDF
volumes are Internet Archive scans of the original Longmans editions).
