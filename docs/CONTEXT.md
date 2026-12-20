# Contesto di ripresa — The Lang Folktale Library / Before Lang

Ultimo aggiornamento: 20 dicembre 2026.

## 1. Progetto

Sito statico bilingue/multilingue in `/home/vigliafg/Documenti/GitHub/langs-fairy-tales`, pubblicato su GitHub Pages:

- https://lang-folktale-library.vigliafg.workers.dev/
- Stack: HTML/CSS/JS vanilla, nessuna build, `python3 -m http.server 8999` per il locale.
- Dati: `data/library.js`, `data/books/<libro>/<lingua>.js`, `data/summaries.js`, `data/classification.js`, `data/search/`.

### Stato editoriale attuale del sito

- 49 libri: 25 Lang (13 Coloured + 12 Other Tales) + 5 Before Lang (Straparola, Basile, Perrault, Grimm, Pitrè) + 19 Beyond Lang.
- *The Blue Fairy Book*: pagina libro arricchita con dedica in poesia, prefazione e introduzione lunga (quest'ultima in `<details>` chiuso di default) in tutte e sei le lingue (`data/books/blue/<lang>.js`).
- Prefazioni, note, premesse e introduzioni presenti nella pagina libro di 48 libri su 49, in tutte e sei le lingue: oltre a Blue, aggiunte per 26 libri (5 Before Lang, 18 Beyond Lang e i 3 volumi PDF `allsorts`, `redanimal`, `saints`); i testi lunghi (Rumanian, Pitrè, Straparola, Grimm, West African, All Sorts) sono in `<details>` chiusi di default. Manca solo *A Chinese Wonder Book* (1919), privo di prefazione nell'edizione originale.
- 2.342 voci totali, 6 lingue (`en`, `it`, `fr`, `de`, `es`, `pt`) + originale siciliano `scn` per Pitrè, 417 illustrazioni.
- Sezione Before Lang integrata: rotta `#/before`, sidebar dedicata, 646 testi (346 + 300 Pitrè) tradotti/indicizzati; Pitrè ha originale siciliano, italiano corrente, altre 5 lingue e annotazioni del curatore in italiano.
- Sezioni con sidebar dedicata:
  - Lang: Coloured + Other Tales
  - Beyond Lang: 19 raccolte (sidebar propria, 744 fiabe)
  - Presentazione del progetto (`#/presentation`): 10 capitoli in sei lingue in `data/presentation.js` (folktales vs fiabe d’autore, Propp, Greimas, Jung), sidebar con indice dei capitoli e salto diretto; fondata sulla bozza `docs/presentazione-draft.md`.
- `Beyond Lang` è definita come raccolte 1896–1925 esterne a Lang.

## 2. Lavoro già completato e committato

Commit `eedecef` (pushato su `origin/main`):
- audit tecnico Impeccable e fix: contrasto temi/placeholder, paginazione archivio sommari (60 schede, DOM ridotto), focus drawer/lightbox/tab, titolo documento per route, i18n etichette, badge, misura di riga;
- split dei dati libro per lingua in `data/books/<bid>/<lang>.js`;
- carico lazy di summaries/classification dopo il testo;
- modifiche contestuali già presenti nel working tree (motto/scopo/contenuti home) incluse nel commit;
- README aggiornato.

## 3. Modifiche non committate

- `assets/css/site.css` e `assets/js/app.js`: estensione cromatica “Book-cover accents” (15 token `--book-*`, attributi `data-book`, colori derivati `--book-ink`, `--book-rule`, `--book-tint`, `--book-tint-strong`, applicati a sidebar, righe libro, copertine, pagina libro, lettore, ricerca, sommari).
- `docs/` (nuovo, non committato): materiale Before Lang.
- Parole chiave richieste dall’utente per il design: **eleganza e praticità**.

## 4. Decisione architetturale: nuova sezione Before Lang

L’utente ha approvato una **nuova sezione “Before Lang”** separata da Lang e Beyond Lang:

- 4 raccolte:
  1. Straparola — *Le piacevoli notti* (1550–1553), 75 favole
  2. Basile — *Lo cunto de li cunti / Pentamerone* (1634–1636), 50 fiabe
  3. Perrault — *Histoires ou contes du temps passé / Mamma Oca* (1697), 11 testi (8 prosa + 3 versi)
  4. Grimm — *Kinder- und Hausmärchen* (1812–1857), 200 fiabe + 10 leggende = 210
- Totale previsto: da 44 a **48 libri**, da 1.696 a **2.042 voci**.
- **Deve avere una sidebar dedicata** esattamente come Beyond Lang: in modalità Before Lang mostra solo i 4 libri e le loro fiabe, con link di ritorno a Lang; per libri/lettori Before Lang la sidebar passa automaticamente in modalità Before Lang; su home/Lang/Beyond/search/summaries resta la sidebar normale.
- Rotta prevista: `#/before`; libri `#/book/<id>` e lettori `#/read/<id>/<slug>`.
- Da generalizzare il meccanismo attuale `routeIsBeyond` / `.beyond-mode` in un `sectionOfRoute` + modalità generica.
- Colori previsti per i 4 libri: Straparola → ocra, Basile → blu, Perrault → rosa, Grimm → verde.
- Ordine home: Lang → Other Tales → Before Lang → Beyond Lang (da confermare in implementazione).

### Decisioni ancora da confermare (non bloccanti per il pilota)

- Perrault: includere 11 testi (8 prosa + 3 versi) — consigliato.
- Grimm: includere 210 testi (200 + 10 leggende) — consigliato.
- Tutte le voci in tutte e 6 le lingue — consigliato/coerente col sito.
- Copertine: scansioni storiche o copertine tipografiche nuove.
- Illustrazioni: subito o fase 2 (per ora `figures: 0`).

## 5. Traduzioni Before Lang: metodo e stato

### Metodo approvato

- Traduzione “in proprio” da parte dell’agente, senza servizi esterni.
- Sistema **a lotti**, con qualità target **8,5/10**.
- Ogni raccolta ha una scheda di stile e glossario; per ogni fiaba:
  - francese/tedesco/napoletano originale come fonte;
  - 5 traduzioni (`en`, `it`, `de`, `es`, `pt`);
  - controllo paragrafi, blocchi `poem`, titoli, conteggio parole;
  - revisione stilistica (soprattutto moralità in versi di Perrault).
- Output intermedi in `docs/before-lang/batches/<raccolta>/<n>-<slug>.md` + `.json` (JSON con `contents` per lingua, `stats`, `titles`, `order`, `slug`).
- Integrazione nel sito solo dopo la chiusura dei lotti (conversione in `data/books/<bid>/<lang>.js` e affini).

### Stato reale

- **Perrault: 2/11 completati**
  - `05-les-fees` — *Les Fées* (revisione v2, target 8,5): file leggibile `docs/before-lang/pilot-perrault-les-fees.md`, JSON `docs/before-lang/batches/perrault/05-les-fees.json`
  - `02-le-petit-chaperon-rouge` — *Le Petit Chaperon rouge*: file leggibile `docs/before-lang/batches/perrault/02-le-petit-chaperon-rouge.md`, JSON `docs/before-lang/batches/perrault/02-le-petit-chaperon-rouge.json`
- Scheda di stile: `docs/before-lang/perrault-style-guide.md`
- Stato lotti: `docs/before-lang/STATUS.md`
- Prossimo in sequenza: ***La Belle au bois dormant*** (n. 1 Perrault), poi gli altri Perrault, poi Straparola, Basile, Grimm.

### Limite pratico già discusso con l’utente

- 346 testi × 6 lingue = oltre 2.000 versioni, milioni di parole: non completabile in una singola esecuzione; servono molte sessioni/lotti oppure una pipeline API autorizzata (non ancora autorizzata/usata).
- L’utente ha chiesto di procedere **senza ulteriori conferme**; il lavoro va avanzato nella prossima sessione partendo dal prossimo lotto.

## 6. Fonti individuate per Before Lang

- **Straparola**: Wikisource IT ed. Rua 1899 completa (75 favole); EN PG #75257 vol. 1 (Waters 1894) + Internet Archive per vol. 2.
- **Basile**: napoletano Wikisource (Croce 1891), PG #77385/#77386; italiano Croce PG #79919/#79920; inglese Taylor PG #2198 (solo 31/50).
- **Perrault**: francese Wikisource 1697 / PG #28891 (testo moderno, attenzione: manca qualche testo/moralità in quell’edizione); EN PG #29021; IT Collodi Wikisource (`I racconti delle fate`).
- **Grimm**: tedesco Wikisource ed. 1857; EN Margaret Hunt PG #5314 (200 + 10 leggende).

## 6bis. SEO classico e SEO per AI

- Generatore: `tools/seo/build_seo.mjs` (rieseguire dopo modifiche a dati, traduzioni, presentazione o copy dell'app).
- Output generati: `sitemap.xml` (330 URL con hreflang), `robots.txt`, `llms.txt`, `llms-full.txt`, `.nojekyll`, `assets/css/seo.css`, cartelle statiche `presentation/`, `before/`, `beyond/`, `guide/`, `lang/`, `book/<id>/` e `{it,fr,de,es,pt}/...`.
- `index.html` contiene marker `SEO:HEAD`, `SEO:HOME`, `SEO:NOSCRIPT` rigenerati dallo script e un fallback statico per crawler senza JavaScript.
- `assets/js/app.js` aggiorna dinamicamente title, description, canonical, hreflang, Open Graph/Twitter e JSON-LD per rotta e lingua; la rotta `search` e le pagine non trovate sono `noindex,follow`.
- Dati strutturati: `WebSite`, `Organization`, `Dataset`, `CollectionPage`, `ItemList`, `Book`, `Article`.

## 7. Comandi utili

```bash
cd /home/vigliafg/Documenti/GitHub/langs-fairy-tales
python3 -m http.server 8999
node --check assets/js/app.js
# detector preciso: usare script Impeccable
/home/vigliafg/.config/opencode/skills/impeccable/scripts/impeccable detect --json --changed
```
