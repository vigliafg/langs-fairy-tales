# Before Lang · stato di produzione delle traduzioni

## Regole di produzione

- Ogni lotto viene tradotto **dal testo originale**, con la scheda di stile dell’opera.
- Target di qualità: **8,5/10** (prosa, versi, coerenza terminologica).
- Ogni fiaba produce un JSON in `docs/before-lang/batches/<raccolta>/<n>-<slug>.json` con i 6 contenuti pronti per la conversione in `data/books/<raccolta>/<lang>.js`.
- Prima di chiudere un lotto: controllo paragrafi, blocchi `poem`, titoli, conteggio parole e revisione delle moralità.

## Lotti

| Lotto | Raccolta | Stato | Contenuto |
|---|---|---|---|
| Pilota v2 | Perrault | Completato e revisionato | `Les Fées` (n. 5) in 6 lingue, JSON in `batches/perrault/05-les-fees.json` |
| 1 | Perrault | Completato (11/11) | Tutti gli 11 testi in 6 lingue, prodotti con Meta Muse Ember 1.1 (reasoning minimo) e revisione Gemini 3.1 Flash Lite |
| 2 | Straparola | Completato (75/75) | 75 favole in 6 lingue (italiano antico conservato come `it`) |
| 3 | Basile | Completato (50/50) | 50 fiabe in 6 lingue (traduzione dal napoletano) |
| 4 | Grimm | Completato (210/210) | 200 fiabe + 10 leggende in 6 lingue (tedesco 1857 conservato come `de`) |
| 5 | Pitrè | Completato (300/300) | 300 fiabe siciliane: originale `scn`, italiano corrente e 5 lingue; annotazioni del curatore in italiano |

## File

- `perrault-style-guide.md` — scheda di stile Perrault (v1, da estendere con glossario dei nomi delle fiabe).
- `pilot-perrault-les-fees.md` — testo leggibile del pilota v2.
- `batches/perrault/05-les-fees.json` — *Les Fées* (n. 5), pronto per l’integrazione.
- `batches/perrault/02-le-petit-chaperon-rouge.md` e `.json` — *Le Petit Chaperon rouge* (n. 2).
- `batches/pitre/<slug>.json` — 300 fiabe siciliane: `scn` originale, `it` corrente, `en/fr/de/es/pt`, più `annotations.it` (Varianti e riscontri + note del curatore).
- `batches/<altre raccolte>/<slug>.json` — le 346 fiabe delle altre quattro raccolte in 6 lingue.
- `tools/before_lang/fetch_sources.py` — acquisizione e pulizia delle fonti.
- `tools/before_lang/translate.py` — pipeline di traduzione (Meta Muse Ember 1.1, reasoning minimo) e revisione editoriale (Gemini 3.1 Flash Lite).
- `tools/before_lang/fetch_pitre.py` — estrazione dei 4 EPUB Liber Liber / Progetto Manuzio (300 fiabe, varianti e note).
- `tools/before_lang/translate_pitre.py` — traduzione a due fasi (siciliano → italiano corrente → altre 5 lingue) con Muse Ember 1.1 + revisione Gemini 3.1 Flash Lite.
- `tools/before_lang/build_site_data.py` — conversione dei lotti in `data/books/`, `data/library.js`, sommari, classificazione, copertine e indice di ricerca.

## Nota sulla scala

Le cinque raccolte complete sono **646 testi** (49 libri, 2.342 voci nel sito), integrate nella sezione **Before Lang**; le 300 fiabe di Pitrè hanno in più l’originale siciliano e le annotazioni del curatore in italiano.
