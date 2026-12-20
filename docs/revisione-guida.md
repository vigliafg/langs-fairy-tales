# Revisione pubblica della guida di lettura

**The Lang Folktale Library — come contribuire senza un comitato editoriale formale**

Le 2.243 schede di `data/reading-guidance.js` (46 libri: 13 libri colorati, 9 Other Tales testuali, 19 raccolte Beyond Lang, 5 raccolte Before Lang) sono **proposte automatiche** (`status: "proposta"`): non sono state revisionate da persone. Restano non classificate solo le 99 voci dei 3 volumi PDF. Chiunque — insegnante, genitore, bibliotecario, folklorista, lettore — può segnalare o contestare una scheda.

## Che cosa si può segnalare

- fascia di età sbagliata o troppo prudente;
- mediazione non necessaria o necessaria;
- contenuto sensibile mancante o esagerato (paura, violenza, morte, crudeltà, sessualità, religione, alcol, stereotipi, morale/punizione);
- nota poco chiara o errata;
- lunghezza, complessità, tempo di lettura o presenza di versi sbagliati;
- problemi del testo (come `grey/20`–`grey/21` o `truestory/25-the-outdoor-world`).

## Come segnalare

1. Dal lettore di una fiaba: apri **«Guida di lettura»** e clicca **«Segnala o contesta questa scheda»**. Si apre una segnalazione GitHub già precompilata con chiave, fascia e mediazione.
2. Oppure apri direttamente una segnalazione: <https://github.com/vigliafg/langs-fairy-tales/issues>.
3. In alternativa, consulta la coda di revisione `data/review-queue.csv` (colonne: `key`, `title`, `ageBand`, `mediation`, `priority`, `reasons`, `status`, `crossCheck`) e proponi una correzione per una o più voci.

## Priorità

La coda CSV assegna una priorità:

- **alta (539 voci)**: fascia E, oppure fascia D con mediazione necessaria, oppure crudeltà/sessualità 3, oppure controllo incrociato discordante;
- **media (834 voci)**: fascia D, mediazione necessaria, o fascia C con contenuti forti;
- **bassa (870 voci)**: restanti.

Si consiglia di partire dalle voci ad alta priorità e dai confini B/C e D/E.

## Come viene gestita una segnalazione

1. La segnalazione viene discussa pubblicamente nell'issue GitHub.
2. Se accolta, la scheda viene aggiornata in `data/reading-guidance.js` con:
   - modifica di fascia, mediazione, punteggi o nota;
   - eventuale nuovo campo `review`: `{ "status": "revisionata", "reviewedBy": "...", "reviewedAt": "YYYY-MM-DD" }`.
3. Le voci restano `proposta` finché non c'è una revisione umana tracciata.
4. Il sito mostra lo stato aggiornato; le pagine statiche vengono rigenerate.

## Controllo incrociato automatico

In assenza di revisori umani è stato eseguito un **controllo incrociato automatico indipendente** su **tutte le 139 voci di fascia E** e su un **campione stratificato di 48 voci A–D**: un secondo modello riclassifica il testo completo senza vedere la scheda esistente. Risultati:
- **Fascia E (139)**: accordo sulla fascia **87/139 (62,6%)**, accordo sulla mediazione **132/139 (95,0%)**.
- **Campione A–D (48)**: accordo sulla fascia **32/48 (66,7%)**, accordo sulla mediazione **38/48 (79,2%)**.
- **74 schede discordanti** complessive, segnate con `crossCheck.agreement = false`, priorità alta e motivo «Controllo incrociato discordante» nella coda CSV.

Il risultato è dichiarato come **controllo algoritmico, non revisione umana**. I disaccordi riguardano soprattutto i confini D/E (la seconda lettura tende a scegliere D dove la prima ha scelto E) e alcuni confini B/C e C/D.

## Trasparenza

- Nessuna scheda `proposta` va presentata come certificata.
- Le segnalazioni respinte vanno motivate.
- Le modifiche vanno registrate nel changelog Git del repository.
