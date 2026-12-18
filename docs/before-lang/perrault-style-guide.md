# Before Lang · Perrault — scheda di stile per la traduzione

## Opera e testo base

- **Autore**: Charles Perrault (1628–1703)
- **Raccolta**: *Histoires ou contes du temps passé, avec des moralités* / *Contes de ma mère l’Oye*, Paris, Claude Barbin, 1697.
- **Testo base**: edizione francese moderna del 1697 (Project Gutenberg #28891, *Le Cabinet des Fées*), ripulita dalle note del curatore.
- **Lingua di partenza**: francese.
- **Lingue di arrivo**: inglese, italiano, tedesco, spagnolo, portoghese (più il francese originale nella versione del sito).

## Voce e registro

Perrault scrive per un pubblico di corte: prosa limpida, elegante, concisa, con un sottofondo ironico e mondano. Le fiabe non sono “popolari” nella forma, ma rielaborazioni letterarie raffinate. Le traduzioni devono conservare:

- **semplicità narrativa** e ritmo rapido;
- **precisione dei dettagli concreti** (casa, cucina, fonte, brocca, fiasco d’argento);
- **tono cortese e leggermente malizioso**;
- **formule e proverbi** senza modernizzarli in modo anacronistico;
- **le due “moralità” finali in versi**, con rima e misura.

Registro consigliato per lingua:

- **Francese**: testo originale (ortografia moderna, punteggiatura leggibile).
- **Inglese**: prosa letteraria chiara, leggermente classica, non vittoriana né eccessivamente moderna.
- **Italiano**: italiano letterario moderno, scorrevole, con cadenza fiabesca; evitare arcaismi forzati e colloquialismi.
- **Tedesco**: passato narrativo (Präteritum), sintassi semplice e ritmica, tono popolare-letterario.
- **Spagnolo**: passato narrativo classico (“Érase una vez…”), lessico limpido, senza ispanismi moderni.
- **Portoghese**: portoghese letterario europeo, passato narrativo, evitare gerundio e costruzioni brasiliane.

## Glossario e decisioni ricorrenti

| Francese | Italiano | Inglese | Tedesco | Spagnolo | Portoghese |
|---|---|---|---|---|---|
| Les Fées | Le fate | The Fairies | Die Feen | Las hadas | As fadas |
| Il était une fois | C’era una volta / Erano… | Once upon a time | Es war einmal | Érase una vez | Era uma vez |
| une veuve | una vedova | a widow | eine Witwe | una viuda | uma viúva |
| l’aînée / la cadette | la maggiore / la minore | the elder / the younger | die ältere / die jüngere | la mayor / la menor | a mais velha / a mais nova |
| honnêteté / honnête | gentilezza / gentile | honesty / kind | Freundlichkeit / freundlich | honestidad / honesta | honestidade / honesta |
| une fée | una fata | a fairy | eine Fee | un hada | uma fada |
| une cruche | una brocca | a pitcher | ein Krug | un cántaro | um cântaro |
| un flacon d’argent | un fiasco d’argento | a silver flask | eine silberne Flasche | un frasco de plata | um frasco de prata |
| Fanchon | Fanchon | Fanchon | Fanchon | Fanchon | Fanchon |
| le fils du roi | il figlio del re | the king’s son | der Königssohn | el hijo del rey | o filho do rei |
| vipères / crapauds | vipere / rospi | vipers / toads | Nattern / Kröten | víboras / sapos | víboras / sapos |
| pistoles | monete | pieces of gold | Goldstücke | monedas | moedas |

### Modi di dire e scelte

- **« Oui-dà »** → italiano « Volentieri »; inglese « Yes, indeed »; tedesco « Ja doch »; spagnolo « Sí, por cierto »; portoghese « Sim, com certeza ».
- **« Il me ferait beau voir »** → resa ironica: « Sarebbe proprio un bel vedere… »; inglese « A fine sight it would be… »; tedesco « Das wäre mir eine schöne Sache… »; spagnolo « ¡Bonito sería… »; portoghese « Seria bem bonito… ».
- **« buvez à même »** → « bevete pure dal fiasco »; inglese « drink straight from it »; tedesco « trinkt daraus »; spagnolo « bebe de él »; portoghese « bebe dele ».
- **« elle me le paiera »** → mantenere la minaccia colloquiale: « me la pagherà » / « she shall pay for it » / « die soll es mir büßen » / « me la pagará » / « há de pagá-la ».
- **Moralità**: sempre in versi, con schema di rima e lunghezza simile all’originale. Dove la rima perfetta sacrificherebbe il senso, ammessa rima imperfetta o assonanza, ma mai prosa.

## Convenzioni HTML per il sito

- Contenuto in HTML senza `<p>` esterno alla radice; paragrafi `<p>…</p>`.
- Dialoghi introdotti da `— ` (em dash) dentro `<p>`.
- Moralità dentro `<div class="poem">` con `<div class="stanza"><span>verso</span>…</div>`; titoli `<h3>Moralité</h3>` / `<h3>Autre moralité</h3>` tradotti.
- Nessun CSS inline, nessun link esterno nel corpo, nessuna nota del curatore inglese.
- Virgolette francesi « … » solo nel testo francese; nelle altre lingue virgolette tipografiche o trattini coerenti.
