# The Lang Fairy Books · I libri delle fate di Andrew Lang

A bilingual English/Italian website with Andrew Lang's thirteen fairy books:
the twelve colour Fairy Books (1889–1910) and *The Arabian Nights
Entertainments* (1898), read tale by tale in both languages.

Sito bilingue inglese/italiano con i tredici libri di fiabe di Andrew Lang:
i dodici libri colorati (1889–1910) e *Le mille e una notte* (1898),
letti fiaba per fiaba in entrambe le lingue.

**Live site / Sito pubblicato:** https://vigliafg.github.io/langs-fairy-tales/

## Structure / Struttura

- `index.html`, `assets/css`, `assets/js` — the website (sidebar of all
  tales, reader with English/Italian tabs, book pages, "Lang and his
  times" essay, reading guide).
- `data/library.js`, `data/books/` — story texts in English and Italian
  (472 tales, with the Brown and Olive illustrations by H. J. Ford).
- `assets/covers/`, `assets/images/` — covers, title pages and interior
  illustrations.
- `tales/` — the original EPUB books, in English and Italian, including
  the two combined volumes.

## Run locally / Eseguire in locale

```sh
python3 -m http.server 8999
# then open http://127.0.0.1:8999/
```

## Credits / Crediti

English texts and the Brown/Olive illustrations come from Project
Gutenberg eBooks of the Longmans editions. Covers and title pages are
scans of early Longmans editions from the Internet Archive, except the
Blue and Red covers preserved in their Project Gutenberg eBooks.
Italian texts are the companion translations prepared for this
collection.
