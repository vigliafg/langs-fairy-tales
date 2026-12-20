# Dibattito sulla traduzione automatica delle folktales: cinque voci in difesa, una voce antitetica, un giudizio finale

**The Lang Folktale Library — documento esteso**

*Un confronto argomentativo fra Claude (Anthropic, in due ruoli), GPT (OpenAI), Muse (Meta) e DeepSeek — con la voce antitetica di Mistral 5 (Mistral AI) — coordinato da un moderatore, sulle opportunità, l'efficienza e la qualità del sistema di traduzione automatica della biblioteca.*

> **Nota di composizione.** Il ruolo di «qualità e verifica» era originariamente assegnato a Gemini (Google). Poiché il modello non ha restituito l'intervento nel corso della sessione, il ruolo è stato coperto da una seconda voce di Claude (Anthropic), Claude Opus 5.5, con lo stesso mandato e gli stessi vincoli. Il dibattito è poi stato arricchito da una **voce antitetica** affidata a **Mistral 5 Flash (Mistral AI)**, incaricata di costruire lo steelman della critica al sistema. Chiude il documento il **giudizio finale di un modello Gemini forte** (Gemini 4 Carbon), chiamato a valutare il confronto. Il dibattito resta a cinque voci in difesa più una voce antitetica.

---

## Premessa del moderatore

Questo documento raccoglie e ordina gli interventi di cinque voci in difesa e di una voce antitetica, chiamate a confrontarsi, da prospettive diverse e complementari, sul sistema di traduzione automatica adottato da **The Lang Folktale Library**. Non si tratta di una gara di slogan né di un esercizio di stile: ogni partecipante ha ricevuto gli stessi fatti verificati sul progetto, gli stessi vincoli di onestà intellettuale e un ruolo argomentativo distinto. Il moderatore ha poi composto il dibattito in un quadro unitario, verificando la coerenza logica delle tesi, eliminando le sovrapposizioni e traducendo le intuizioni dei partecipanti in un'analisi delle **opportunità**, dell'**efficienza** e della **qualità** offerte dal sistema.

Il punto di partenza è una tesi editoriale precisa, dichiarata dalla biblioteca stessa: il folktale non ha un originale unico né un autore riconoscibile; vive in varianti; tradurre significa trasferire la struttura narrativa, non imitare la voce di un autore. Da questa premessa discendono il metodo di lavoro, il ruolo della macchina e i criteri con cui il risultato deve essere giudicato.

### I fatti del progetto

| Dato | Valore |
|---|---:|
| Libri | 49 |
| Voci (racconti) | 2.342 |
| Lingue del sito | 6 (EN, IT, FR, DE, ES, PT) |
| Voci-lingua (2.342 × 6) | 14.052 |
| Parole nei testi narrativi in sei lingue | 24.814.600 |
| Parole non inglesi | 20.498.702 |
| Testi originali siciliani di Pitrè | 300 voci (~0,27 milioni di parole) |
| Illustrazioni | 417 |
| Volumi PDF conservati come scansioni | 3 |

Ripartizione delle voci: **Lang** 25 libri / 952 voci; **Before Lang** 5 raccolte / 646 voci (Straparola 75, Basile 50, Perrault 11, Grimm 210, Pitrè 300); **Beyond Lang** 19 raccolte / 744 voci.

Ripartizione delle parole nei testi narrativi (sei lingue):

| Sezione | Libri | Voci | Parole (6 lingue) |
|---|---:|---:|---:|
| Before Lang | 5 | 646 | 5.010.264 |
| Lang — Coloured Fairy Books | 13 | 472 | 7.940.186 |
| Lang — Other Tales | 12 | 480 | 5.410.753 |
| Beyond Lang | 19 | 744 | 6.453.397 |
| **Totale** | **49** | **2.342** | **24.814.600** |

*Nota di misurazione: i conteggi provengono dai campi `words` di `data/library.js` per le sei lingue del sito; il conteggio del siciliano deriva dai file `data/books/pitre/scn.js`. Arrotondamenti di una parola dipendono dalla somma dei campi per voce.*

### Il metodo dichiarato

1. **Scelta della fonte**: quale edizione, quale curatore, quale variante.
2. **Estrazione della struttura**: capitoli, paragrafi, versi, apparati, note.
3. **Traduzione**: il passaggio linguistico, affidato a un modello linguistico.
4. **Controllo della struttura**: verifica che nulla sia scomparso, che i versi restino versi, che i paragrafi coincidano.
5. **Revisione editoriale**: una passata finale di senso, tono e leggibilità.
6. **Pubblicazione**: il testo diventa una voce nel lettore, comparabile con le altre lingue.

Nel progetto il traduttore è **Meta Muse Ember 1.1** e la revisione editoriale è affidata a **Gemini 3.1 Flash Lite**. Per Pitrè il percorso è esplicito: **siciliano → italiano corrente → altre cinque lingue**. Le traduzioni sono **versioni del progetto**, non edizioni critiche; le note del curatore restano in italiano; ogni lotto è passato attraverso verifiche di struttura; la macchina è uno strumento di trasferimento linguistico, non l'autrice del progetto. La responsabilità editoriale resta di chi seleziona, organizza, controlla e confronta.

### I ruoli del dibattito

| Partecipante | Modello | Ruolo |
|---|---|---|
| Claude (Anthropic) — voce 1 | Claude Opus 5.5 | Fondamento teorico ed etico |
| GPT (OpenAI) | GPT-6.3 Astra | Economia, scala, opportunità |
| Claude (Anthropic) — voce 2 | Claude Opus 5.5 | Qualità e verifica (sostituisce Gemini 4 Neon) |
| Muse (Meta) | Muse Glimmer 1.5 | Arte della lingua e oralità |
| DeepSeek | DeepSeek V4 Pro | Logica e confutazione |
| Mistral (Mistral AI) — voce antitetica | Mistral 5 Flash | Steelman della critica al sistema |
| Gemini (Google) — giudice finale | Gemini 4 Carbon | Valutazione del dibattito e verdetto |

### L'asse concettuale del dibattito: la fiaba non è un testo letterario

Tutti gli interventi convergono su un unico asse, che il moderatore pone come criterio di lettura dell'intero confronto:

> **La fiaba non è un testo letterario.** Al suo nucleo essa è una **struttura** che appartiene alle **tradizioni orali**, alla **coscienza umana** e ai **valori umani**. Tradurre una fiaba non è, dunque, tradurre letteratura: è tradurre strutture legate al pensare e all'agire dell'essere umano in quanto umano.

Questa tesi non è un espediente retorico per giustificare la macchina. È la descrizione di ciò che il corpus è. La biblioteca riunisce Lang, Straparola, Basile, Perrault, Grimm, Pitrè e diciannove raccolte extraeuropee sotto un'unica categoria perché quei testi condividono qualcosa che non dipende dalla firma di chi li ha scritti: una grammatica dell'azione, una geometria di relazioni, un repertorio di figure e valori che attraversano secoli e continenti. Chi traduce un folktale non sta riscrivendo lo stile di un autore — quell'autore non esiste — ma trasferendo in un'altra lingua le forme con cui una comunità umana racconta il desiderio, il divieto, la prova, il dono, il tradimento, la perdita, la trasformazione.

Da questa premessa derivano cinque conseguenze che il dibattito sviluppa:

1. **Conseguenza ontologica.** Il folktale non ha un originale unico né un autore riconoscibile: vive in varianti. Ciò che permane non è la frase, ma l'intelaiatura — trama, sequenze, personaggi, relazioni, evoluzione, azioni, prove, oggetti simbolici, motivi, ripetizioni, formule, versi, adattamenti del curatore. Propp (31 funzioni, 7 sfere d'azione), Greimas (modello attanziale) e Jung (archetipi) descrivono ciascuno, a livelli diversi, questa struttura antropologica.
2. **Conseguenza traduttologica.** La fedeltà dovuta è **fedeltà strutturale**, non imitazione stilistica. La fedeltà letterale può tradire la formula, la rima, il rito; una resa strutturalmente fedele può cambiare parole e salvare ciò che rende il racconto riconoscibile come umano.
3. **Conseguenza metodologica.** Poiché la struttura è esplicitable, essa può essere verificata: presenza e ordine di funzioni, ruoli e relazioni, prove, oggetti simbolici, motivi, formule, versi, varianti del curatore. La qualità diventa un processo controllabile, non un atto di fede.
4. **Conseguenza tecnologica.** Trasferire strutture è un compito diverso dal replicare la voce di un autore. I modelli linguistici sono particolarmente forti su pattern, formule, ripetizioni, coerenza a lungo termine e resa di strutture ricorrenti; non viene chiesto loro di possedere un'anima, ma di trasferire una forma verificabile. Il luogo dell'umano resta la scelta della fonte, l'interpretazione, il controllo e la responsabilità editoriale.
5. **Conseguenza etica e politica.** Se la fiaba appartiene alla coscienza e ai valori umani, tenerla chiusa in poche lingue è una perdita per l'umanità intera. Renderla leggibile in sei lingue, conservando gli originali e dichiarando i limiti, prolunga la circolazione di quel patrimonio; non lo sostituisce. Per questo il dibattito non chiede «la macchina può sostituire un traduttore letterario?», ma: **«la macchina può trasferire, sotto vincolo e verifica, strutture del pensare e dell'agire umano?»** La risposta dei cinque partecipanti è: sì, a condizioni dichiarate, verificabili e falsificabili.

---

## Regole del confronto

Per evitare che la difesa si riduca a una petizione di principio, i partecipanti hanno ricevuto tre vincoli comuni:

1. **Nessun dato inventato.** Tutti i numeri del progetto sono quelli misurati; ogni stima esterna (produttività di un traduttore, costi per parola, tempi) è dichiarata come *parametro illustrativo*, non come fatto accertato.
2. **Distinzione dei piani.** Si distingue sempre fra (a) dati del progetto, (b) aritmetica e ordini di grandezza, (c) ragionamento generale.
3. **Onere della prova.** Chi difende il sistema deve dire *a quali condizioni* la difesa vale e *che cosa il sistema non pretende di essere*. Una difesa che non dichiara i propri limiti non è una difesa: è una pubblicità.

---

## Gli interventi

### 1. Claude (Anthropic) — voce 1 — La fedeltà alla struttura come dovere

**Tesi.** Il sistema di traduzione della Lang Folktale Library non è un compromesso al ribasso, cioè non sacrifica la qualità alla quantità. Discende in modo coerente da una teoria precisa di che cosa sia un folktale. Se il folktale è anzitutto una struttura narrativa che vive in varianti, la fedeltà dovuta è fedeltà a quella struttura. Un metodo che la fissa come vincolo esplicito, affida il trasferimento a un modello linguistico e lascia all'uomo la verifica e la responsabilità non tradisce il testo. È il modo di trattarlo per quello che è.

Una nota di metodo: distinguo sempre tre cose — (a) i **dati del progetto**; (b) i **calcoli illustrativi**, segnalati come tali; (c) il **ragionamento generale**. Non cito studi né percentuali che non posso verificare.

#### 1. Premessa ontologica: il folktale non ha un originale da imitare

Nella traduzione letteraria classica il dovere di fedeltà ha un oggetto preciso: il testo di un autore, con le sue scelte lessicali, il suo ritmo e la sua voce. Chi traduce risponde a quell'autore.

Il folktale non ha questo oggetto. Non ha un autore riconoscibile e non ha un originale unico: è la tesi editoriale fondativa del progetto. Ogni testo stampato è una variante: la registrazione di un racconto in una forma, in un luogo, attraverso un curatore. Il "Cenerentola" di Perrault, quello dei Grimm e quello di Basile non sono traduzioni l'uno dell'altro: sono realizzazioni diverse di una stessa costellazione narrativa.

Ne segue che ciò che resta costante tra le varianti non è la superficie verbale. È l'intelaiatura: la sequenza delle azioni, i ruoli, le prove, gli oggetti, le formule. È esattamente ciò che descrivono gli strumenti teorici adottati dal progetto: le 31 funzioni e le 7 sfere d'azione di Propp, il modello attanziale di Greimas, gli archetipi junghiani. Sono teorie diverse, ma convergono su un punto: l'identità di un racconto tradizionale sta a un livello più profondo della frase.

Conclusione del primo passaggio: se l'identità del folktale sta nella struttura, una traduzione è fedele quando trasferisce intatta la struttura. Lo stile conta, ma al servizio della struttura e del senso, non come fine.

#### 2. Perché la fedeltà letterale può tradire

L'obiezione intuitiva dice che l'unica fedeltà seria è quella parola per parola. Sostengo il contrario: nel folktale la fedeltà alla lettera spesso produce infedeltà proprio sugli elementi che il racconto custodisce. Tre casi di natura diversa (ragionamento generale, con esempi noti).

**Le formule.** La domanda allo specchio nella "Biancaneve" dei Grimm — *Spieglein, Spieglein an der Wand, / wer ist die Schönste im ganzen Land?* — non è un'informazione. È una formula rituale: rimata, ripetuta, riconoscibile, con un ruolo nella struttura del racconto, perché ogni volta che torna annuncia una svolta. Una resa letterale come "Specchietto, specchietto sulla parete, chi è la più bella in tutto il paese?" conserva ogni parola e distrugge la funzione: niente rima, niente cadenza, niente segnale di rito. Una resa strutturalmente fedele può cambiare qualche parola e salvare ciò che conta: la ripetizione, la forma di domanda e risposta, la marcatura sonora. Per questo il vincolo del progetto nomina espressamente "motivi, ripetizioni, formule" e "versi e filastrocche".

**Le aperture e le chiusure.** *C'era una volta*, *Once upon a time*, *Es war einmal*, *Il était une fois*: nessuna di queste formule è la traduzione letterale delle altre, eppure tutte svolgono la stessa funzione di soglia. Tradurre l'apertura tedesca con un calco al posto della formula italiana corrispondente è un errore strutturale, perché sostituisce un segnale di genere con una frase qualunque. Lo stesso vale per le chiusure rimate della narrazione popolare, siciliana compresa: il loro senso è il congedo, non il contenuto lessicale.

**Le varianti del curatore.** Questo è il caso più delicato dal punto di vista filologico. Molte voci di Lang sono già traduzioni e adattamenti: il curatore ha tagliato, attenuato e ricomposto. Un traduttore che, in nome di un'idea astratta di "originale", correggesse queste scelte verso una fonte presunta più autentica non sarebbe più fedele: starebbe confondendo le varianti, cioè la sostanza stessa della tradizione. Per questo il vincolo di fedeltà del progetto include "varianti e adattamenti già compiuti dal curatore". Il testo da rispettare è la variante pubblicata, non un archetipo immaginario.

In tutti e tre i casi la fedeltà alla superficie verbale e la fedeltà a ciò che il racconto è vanno in direzioni opposte. Quando divergono, una teoria coerente del folktale deve scegliere la seconda.

#### 3. La macchina come conseguenza, non come ripiego

Se ciò che va trasferito è una struttura esplicitabile, il lavoro di traduzione si scompone. Una parte è il trasferimento linguistico. L'altra è la definizione e la verifica dei vincoli strutturali. Sono competenze diverse.

La premessa del metodo 2026 è che i modelli linguistici abbiano una competenza interlinguistica sufficiente per il trasferimento del testo. Non serve che siano grandi stilisti: la teoria del punto 1 non chiede loro di imitare un autore. Chiede di riprodurre in un'altra lingua una trama, dei ruoli, delle formule. Su questo la loro abilità può essere verificata, perché i vincoli sono esplicitati prima.

Il lavoro umano non scompare, si sposta: scelta della fonte, estrazione della struttura, traduzione affidata al modello, controllo della struttura, revisione editoriale, pubblicazione. Nella biblioteca il traduttore è Meta Muse Ember 1.1 e la revisione editoriale è affidata a Gemini 3.1 Flash Lite. Ogni lotto ha passato verifiche di struttura.

**La scala (calcolo illustrativo).** Il corpus misurato sui file del sito conta circa 24,8 milioni di parole, di cui circa 20,5 milioni nelle cinque lingue diverse dall'inglese (dato del progetto). Supponiamo, *solo a scopo illustrativo*, un ritmo di 2.500 parole al giorno per un traduttore umano: servirebbero circa 8.200 giornate lavorative, cioè decenni di lavoro per una sola persona. Il numero esatto non conta e dipende dall'ipotesi. Conta l'ordine di grandezza: senza questo metodo, la scelta concreta non è fra traduzione umana e traduzione automatica. È fra traduzione automatica vincolata e assenza di traduzione per gran parte delle 2.342 voci.

Il metodo non abbassa lo standard per necessità economica. Ridefinisce lo standard in base a ciò che la teoria indica come essenziale e lo rende verificabile. Un vincolo esplicito e controllato lotto per lotto è più rigoroso di una "sensibilità" del traduttore che nessuno può ispezionare.

#### 4. Il rischio di appiattimento, preso sul serio

Non sarebbe onesto negarlo: un modello linguistico tende a normalizzare. Livella i registri, sostituisce il ruvido con il levigato, avvicina testi diversi a un italiano o a un francese medio. Il rischio è reale, soprattutto per Pitrè, dove la catena è siciliano → italiano corrente → altre cinque lingue. Ogni passaggio può erodere qualcosa.

La prima difesa è teorica. L'appiattimento minaccia soprattutto ciò che la teoria considera secondario, cioè la grana stilistica. Non minaccia necessariamente ciò che considera essenziale. Le verifiche di struttura sono costruite proprio per impedire che il livellamento raggiunga la trama, i ruoli e le formule.

La seconda difesa è architettonica. I testi siciliani originali di Pitrè restano nella biblioteca (circa 0,27 milioni di parole, dato del progetto). La versione derivata non sostituisce la fonte: le sta accanto. Chi vuole la voce dialettale la trova intatta. L'appiattimento di una traduzione diventa grave quando cancella l'originale, e qui non lo cancella.

La terza difesa è dichiarativa. L'italiano corrente usato come lingua ponte è una scelta esplicita, non nascosta. Il lettore sa che le versioni francese o portoghese di Pitrè passano attraverso l'italiano e può pesarle di conseguenza.

**Il residuo.** Resta una perdita di grana, e non va negata. Ma va confrontata con l'alternativa reale (punto 3): una perdita dichiarata, circoscritta allo stile e accompagnata dall'originale disponibile, è eticamente diversa da una perdita occulta. È anche diversa dall'inaccessibilità totale del testo per chi non legge il siciliano o l'inglese.

#### 5. Responsabilità e trasparenza: i limiti dichiarati come forma di rigore

Una macchina non può essere responsabile: non risponde, non firma, non può essere chiamata a rendere conto. Per questo il progetto afferma che la macchina è strumento e che la responsabilità editoriale resta umana. Non è una formula di cortesia. È l'unica collocazione coerente della responsabilità: sta con chi sceglie le fonti, fissa i vincoli, verifica i lotti e decide di pubblicare.

Il progetto dichiara che le sue traduzioni sono **versioni del progetto, non edizioni critiche**, e che le note del curatore restano in italiano. Qualcuno leggerà queste dichiarazioni come ammissioni di debolezza. Sostengo il contrario, con un argomento in tre passi: (i) il rigore filologico non consiste nel pretendere il massimo statuto possibile, ma nel dichiarare con esattezza lo statuto che si ha; (ii) un'edizione critica richiede collazione dei testimoni, apparato e discussione delle lezioni, e il progetto non sostiene di fare nulla di tutto questo; (iii) quindi definirsi "versione" è la descrizione corretta. Il contrario sarebbe un'usurpazione di statuto, e l'usurpazione, non la modestia, è l'errore che la filologia condanna.

La trasparenza sui nomi (quale modello traduce, quale rivede) e sul percorso (la lingua ponte per Pitrè) mette il lettore in condizione di dare alla versione la fiducia che merita, né più né meno. È il contrario dell'inganno.

#### 6. L'obiezione principale e la sua confutazione

**L'obiezione, nella forma più forte.** «Affidare a una macchina un patrimonio di tradizione orale e dialettale è un atto di omologazione. La voce di comunità concrete, già filtrata da curatori ottocenteschi, viene filtrata una seconda volta da un sistema che non ha esperienza di quelle culture. Presentare il risultato in sei lingue con la stessa veste crea un'illusione di equivalenza. Eticamente è una mancanza di rispetto verso i portatori della tradizione; filologicamente è la produzione di testi senza garanzia.»

**Confutazione.** L'obiezione presuppone che esista una voce originaria intatta da proteggere. Ma la premessa ontologica vale proprio qui: i testi che leggiamo sono già mediazioni, cioè trascrizioni, adattamenti, traduzioni ottocentesche. Il problema etico non è se mediare, perché la tradizione arriva a noi soltanto mediata. È come mediare: in modo dichiarato o occulto, sotto vincolo o senza, con la fonte visibile o senza.

Sul "come" il sistema risponde punto per punto: i vincoli sono esplicitati, non lasciati al gusto; le verifiche di struttura sono avvenute lotto per lotto; gli originali siciliani sono conservati accanto alle versioni; lo statuto è dichiarato; la responsabilità è umana e nominata. L'obiezione colpirebbe un sistema che nascondesse la macchina, cancellasse le fonti o si spacciasse per edizione critica. Non colpisce questo.

Sull'"illusione di equivalenza": la veste uniforme di sei lingue non afferma che le versioni siano identiche all'originale. Afferma che trasferiscono la stessa struttura, ed è proprio ciò che il metodo verifica. L'equivalenza promessa è quella strutturale, e quella è sottoposta a controllo.

Sul rispetto verso i portatori della tradizione: il racconto popolare è nato per circolare, cambiare bocca e cambiare lingua. Rendere 2.342 voci leggibili in sei lingue, conservando gli originali dove esistono, prolunga quella circolazione. Lasciarle chiuse nelle lingue di registrazione per scrupolo di purezza non sarebbe rispetto, ma un'altra forma di silenzio.

**Ciò che dell'obiezione resta valido.** Il rischio di perdita stilistica e culturale nei passaggi di lingua è reale. Ma non è un argomento contro il sistema: è un argomento per i limiti che il sistema già dichiara, e per mantenere la vigilanza editoriale.

#### Conclusione

Il folktale è struttura che vive in varianti. Quindi la fedeltà dovuta è fedeltà alla struttura. Questa fedeltà è esplicitabile e verificabile, quindi il trasferimento linguistico può essere affidato a un modello sotto vincolo, con controllo e responsabilità umani. Data la scala del corpus, l'alternativa reale non è una traduzione migliore ma l'assenza di traduzione. I limiti dichiarati — versioni e non edizioni critiche, note in italiano, lingua ponte esplicita — sono la descrizione onesta di ciò che si fa, e l'onestà sullo statuto di un testo è il primo dovere filologico.

Il sistema della Lang Folktale Library non chiede al lettore di credere che la macchina sia un autore. Chiede di riconoscere che nel folktale l'autore non c'è mai stato, e che ciò che va custodito è altrove: nella sequenza delle prove, nel ritorno della formula, nella figura che aiuta e in quella che inganna. Custodire questo, dichiarando ciò che si perde e firmando ciò che si pubblica, è la conseguenza più coerente di ciò che si sa su questi racconti, non un compromesso.

---

### 2. GPT (OpenAI) — L'economia della traduzione: quale biblioteca possiamo permetterci?

**Tesi.** La traduzione automatica adottata dalla *Lang Folktale Library* è giustificata da una considerazione economica che ha conseguenze culturali precise: rende realizzabile, con le risorse di un progetto indipendente, una biblioteca multilingue la cui estensione richiederebbe altrimenti un investimento di ordine istituzionale. La sua legittimità dipende da due condizioni: che la qualità sia valutata rispetto alla funzione editoriale dichiarata e che il risparmio ottenuto nella produzione linguistica consenta di conservare un controllo responsabile sui testi. Soddisfatte queste condizioni, il confronto pertinente è fra le biblioteche effettivamente realizzabili con le risorse disponibili.

#### 1. La dimensione economica del problema

Cominciamo dai dati del progetto. La biblioteca comprende 49 libri e 2.342 voci, distribuite fra le raccolte di Lang, quelle che lo precedono e quelle che estendono il perimetro della sua opera. Le sei lingue del sito producono:

**2.342 × 6 = 14.052 combinazioni fra voce e lingua**, alle quali si aggiungono i testi originali siciliani di Pitrè.

Il corpus misurato sui file del sito contiene circa 24,8 milioni di parole. Le cinque lingue diverse dall'inglese rappresentano complessivamente circa 20,5 milioni di parole, in gran parte tradotte automaticamente.

Quest'ultimo valore offre una base per stimare l'ordine di grandezza del lavoro. Occorre precisare che si tratta di parole presenti nei testi di destinazione: il conteggio non coincide necessariamente con quello delle parole sorgente fatturabili, né identifica con esattezza la quota prodotta mediante traduzione. Lo utilizzerò come approssimazione del volume di una produzione multilingue equivalente.

Introduciamo ora due parametri puramente illustrativi, che **non sono dati economici del progetto né tariffe professionali accertate**: una produttività compresa fra 1.500 e 2.500 parole al giorno per traduttore e un compenso compreso fra 0,08 e 0,15 euro per parola. Supponiamo inoltre 220 giornate produttive annue.

Il calcolo restituisce questi risultati:

| Grandezza | Ipotesi più favorevole | Ipotesi più onerosa |
|---|---:|---:|
| Giornate di traduzione | 20.500.000 ÷ 2.500 = 8.200 | 20.500.000 ÷ 1.500 ≈ 13.667 |
| Anni-persona | 8.200 ÷ 220 ≈ 37 | 13.667 ÷ 220 ≈ 62 |
| Compensi di traduzione | 20.500.000 × 0,08 = € 1.640.000 | 20.500.000 × 0,15 = € 3.075.000 |

A questi importi andrebbero eventualmente aggiunti il coordinamento fra traduttori, la revisione indipendente, la gestione terminologica e la preparazione editoriale.

La conclusione resiste anche a ipotesi molto più favorevoli. Dimezziamo arbitrariamente il volume da tradurre, portandolo a 10,25 milioni di parole. Alla produttività massima ipotizzata e al compenso minimo resterebbero circa 4.100 giornate, cioè circa 19 anni-persona, e 820.000 euro.

Non conosciamo il bilancio del progetto e quindi non possiamo dimostrarne contabilmente l'insufficienza. Possiamo però stabilire che una produzione integralmente umana di questa estensione richiederebbe, anche in condizioni favorevoli, risorse difficilmente compatibili con quelle ordinariamente mobilitabili da un'iniziativa editoriale indipendente.

#### 2. Il costo opportunità: quali racconti rimarrebbero esclusi?

Il prezzo della traduzione umana ha una conseguenza meno evidente del suo ammontare: determina la composizione della biblioteca.

Consideriamo un ulteriore esempio ipotetico. Un progetto dispone di 50.000 euro interamente destinabili alla traduzione e ottiene un compenso concordato di 0,10 euro per parola. Può acquistare 500.000 parole di traduzione. Se le distribuisce uniformemente fra cinque lingue di destinazione, dispone di 100.000 parole per lingua. A quel punto deve scegliere: privilegiare le raccolte più celebri, concentrare le risorse su una sola lingua, oppure pubblicare una selezione di racconti per ciascun autore.

Sono tutte decisioni editoriali legittime. Ciascuna comporta tuttavia la perdita di una proprietà fondamentale della biblioteca attuale: la possibilità di attraversare un corpus esteso mantenendo relativamente costante la disponibilità linguistica.

La selezione economica tende inoltre a favorire i testi per i quali esiste già una domanda riconoscibile. Una raccolta celebre offre ragioni più immediate per giustificare un investimento rispetto a una variante locale di un racconto poco conosciuto. Eppure proprio quella variante potrebbe contenere l'elemento che interessa a uno studioso della circolazione dei motivi narrativi.

La completezza relativa di una raccolta ha dunque un valore autonomo. Permette al lettore di formulare domande che il curatore non aveva previsto. Una biblioteca costruita esclusivamente attraverso una selezione preventiva trasferisce invece al curatore una parte del potere di decidere quali domande future potranno ricevere risposta. La traduzione automatica attenua questo vincolo economico e rende possibile includere testi il cui valore individuale è incerto, ma il cui valore all'interno di una serie può essere considerevole.

#### 3. Perché una lingua franca non basta

L'obiezione economicamente più forte è semplice: se l'obiettivo è rendere accessibile il patrimonio internazionale delle fiabe, perché non tradurre tutto in inglese? Una sola lingua comune ridurrebbe il costo e concentrerebbe le risorse disponibili sulla qualità.

L'argomento sarebbe convincente se la conoscenza dell'inglese fosse distribuita uniformemente fra i destinatari e se leggere un racconto in una lingua appresa producesse sempre gli stessi risultati della lettura nella propria lingua. Nessuna delle due condizioni può essere assunta come premessa generale.

Una biblioteca di racconti popolari si rivolge anche a bambini, famiglie, insegnanti, lettori occasionali e comunità interessate alle proprie tradizioni. Per questi destinatari, la lingua determina concretamente quali usi siano possibili. Un insegnante può leggere una fiaba alla classe, un genitore raccontarla a un bambino, un lettore riconoscervi una formula ascoltata durante l'infanzia. La disponibilità del testo nella lingua appropriata riduce il lavoro necessario per ciascuna di queste attività.

Esiste poi un problema di distribuzione dei costi. Pubblicare soltanto in inglese trasferisce parte del lavoro linguistico dall'editore ai lettori. Ogni insegnante che prepara una versione per la propria classe, ogni famiglia che traduce durante la lettura, ogni ricercatore che deve ricostruire termini comprensibili ai propri interlocutori sostiene una quota di quel lavoro. Una traduzione pubblicata e riutilizzabile permette di svolgerlo una volta e di distribuirne il beneficio fra molti utenti. Quanto più numerosi e diversi sono gli usi del testo, tanto più rilevante diventa questa economia.

La lingua franca conserva una funzione preziosa di comunicazione internazionale. Farne l'unica porta d'accesso alla biblioteca introdurrebbe però una barriera proprio dove il progetto dispone degli strumenti per ridurla.

#### 4. Il rendimento crescente di un corpus multilingue

Una biblioteca digitale acquista valore anche attraverso le relazioni che rende possibili fra i suoi elementi. Se una voce è disponibile in sei lingue, le coppie linguistiche distinte che si possono mettere a confronto sono **6 × 5 ÷ 2 = 15**. Una settima versione completa porterebbe le coppie a 21, aggiungendo sei possibilità di confronto per ogni voce interessata. È un semplice risultato combinatorio: non dimostra che tutte le coppie siano scientificamente equivalenti, ma descrive una componente dell'effetto rete: ogni nuova lingua entra in relazione con quelle già disponibili.

La ricerca a testo pieno beneficia della stessa estensione. Un lettore può cercare nella propria lingua un oggetto simbolico, una parentela, una prova o una formula ricorrente e individuare racconti appartenenti a tradizioni differenti. Il ricercatore può quindi restringere il campo delle fonti da esaminare direttamente.

Qui è necessaria una distinzione metodologica. Le traduzioni generate dallo stesso sistema non costituiscono testimonianze indipendenti della tradizione orale. Una coincidenza lessicale potrebbe derivare dalle preferenze del modello; una differenza potrebbe essere stata introdotta durante il trasferimento linguistico. Il corpus tradotto è particolarmente utile per l'esplorazione e la formulazione di ipotesi. La verifica filologica richiede il ritorno alle fonti pertinenti.

Questa distinzione assume particolare importanza per il siciliano di Pitrè e per la tradizione napoletana di Basile. La disponibilità di versioni accessibili può ampliare il pubblico interessato a patrimoni linguistici che molti lettori incontrerebbero altrimenti soltanto attraverso una mediazione specialistica. Nel caso di Pitrè, la conservazione dei testi siciliani accanto alle versioni del progetto permette anche di risalire alla testimonianza linguistica pubblicata dal raccoglitore. La restituzione pubblica consiste precisamente nella possibilità di rendere questo patrimonio consultabile da comunità diverse, comprese quelle che vi riconoscono una parte della propria storia culturale.

#### 5. Il risparmio si paga necessariamente in qualità?

È questa l'obiezione decisiva. Un sistema capace di produrre milioni di parole può anche moltiplicare un errore, uniformare registri differenti o cancellare particolarità culturali. La scala amplifica entrambe le possibilità.

Per rispondere occorre definire la prestazione richiesta. La *Lang Folktale Library* presenta le proprie traduzioni come versioni editoriali del progetto, senza attribuire loro lo statuto di edizioni critiche. Assume come vincoli fondamentali la trama, l'ordine delle sequenze, i personaggi e le loro relazioni, le prove, gli oggetti simbolici, i motivi, le ripetizioni, le formule, i versi e gli adattamenti già introdotti dai curatori. Questi vincoli consentono di organizzare il controllo intorno a proprietà identificabili. Una prova omessa, una parentela invertita o una ripetizione soppressa costituiscono difetti verificabili rispetto alla fonte. Anche lo stile richiede attenzione quando sostiene il ritmo, la memoria, l'ironia o il significato di una sequenza.

Nel progetto, la traduzione è affidata a Meta Muse Ember 1.1 e la revisione editoriale a Gemini 3.1 Flash Lite. Ogni lotto ha superato verifiche di struttura. La responsabilità editoriale rimane umana. Queste informazioni documentano un metodo; non permettono di quantificare gli errori residui né di affermare un'equivalenza generale con il lavoro di un traduttore letterario esperto. Per Pitrè, inoltre, il passaggio dal siciliano all'italiano corrente e successivamente alle altre cinque lingue introduce un rischio specifico: un'interpretazione erronea nella versione intermedia può propagarsi a tutte le successive.

La risposta economica consiste nell'allocare il lavoro umano dove la sua capacità di giudizio produce il beneficio maggiore: scelta delle fonti, interpretazione dei passaggi ambigui, controllo delle trasformazioni narrative, esame delle formule culturalmente sensibili e correzione degli errori identificati.

Un ulteriore vantaggio deriva dall'aggiornabilità. In una biblioteca digitale statica, il costo marginale di distribuire una copia aggiuntiva di un testo già pubblicato può essere prossimo allo zero. La produzione di una nuova traduzione e la revisione conservano invece costi reali. Tuttavia, una correzione effettuata sul testo pubblicato può beneficiare tutti i lettori successivi, senza richiedere una nuova tiratura. La convenienza del sistema dipende quindi anche dalla capacità di mantenere e migliorare il corpus nel tempo.

#### Conclusione

La questione economica può essere formulata con precisione. Una biblioteca di questa estensione richiederebbe, nelle ipotesi illustrative adottate, decine di anni-persona di traduzione e compensi dell'ordine di milioni di euro. Rinunciare alla traduzione automatica imporrebbe verosimilmente una riduzione sostanziale del numero di testi, delle lingue disponibili o di entrambi.

Quella riduzione avrebbe conseguenze culturali: minore accessibilità, meno occasioni di confronto, una selezione più severa delle tradizioni rappresentate e maggiori costi linguistici trasferiti ai lettori.

Il merito economico della *Lang Folktale Library* consiste nell'aver reso praticabile una diversa distribuzione delle risorse. La macchina assume gran parte del lavoro linguistico ripetibile; il giudizio umano conserva la responsabilità delle decisioni editoriali e dei criteri di fedeltà. Il risultato da difendere è la possibilità di offrire a pubblici diversi un patrimonio narrativo esteso, consultabile, confrontabile e correggibile. È su questa possibilità concreta, e sulla qualità con cui viene mantenuta nel tempo, che il sistema di traduzione merita di essere giudicato.

---

### 3. Claude (Anthropic) — voce 2 — Qualità e verifica: la fedeltà come processo misurabile

#### 1. Tesi e premesse

Il mio compito in questo dibattito è il più esposto all'accusa di ingenuità: affermare che una traduzione automatica di fiabe può essere *di qualità*. Lo sostengo in forma precisa. **Tesi:** nel caso del folktale la qualità della traduzione non è un giudizio di gusto da accettare sulla fiducia. È una proprietà che si può verificare e, in buona parte, misurare, perché ciò che va conservato è una struttura e una struttura si può controllare.

Per arrivarci servono tre premesse.

- **P1 (dato editoriale del progetto).** Il folktale non ha un originale unico né un autore riconoscibile e vive in varianti. Il vincolo di fedeltà dichiarato da The Lang Folktale Library riguarda la trama e l'ordine delle sequenze; i personaggi, le loro relazioni e la loro evoluzione; azioni, prove e oggetti simbolici; motivi, ripetizioni e formule; versi e filastrocche; gli adattamenti già compiuti dal curatore. Lo stile è secondario e sta al servizio della struttura.
- **P2 (ragionamento generale).** Se l'oggetto della fedeltà è un insieme di elementi che si possono enumerare (sequenze, attanti, oggetti, formule, versi), la sua conservazione si può confrontare, elemento per elemento, fra testo di partenza e testo di arrivo.
- **P3 (ragionamento generale).** Ciò che si confronta elemento per elemento può essere controllato in modo sistematico: con regole automatiche dove l'elemento è formale, con una revisione guidata da criteri dove è semantico.

**Inferenza:** la qualità di una traduzione di fiabe, definita come fedeltà strutturale, è controllabile per costruzione. Questo non vale per la traduzione letteraria d'autore, dove il valore sta nell'idioletto, nel ritmo e nella scelta lessicale irripetibile, cioè in proprietà che non si lasciano enumerare. È qui che passa la distinzione centrale del dibattito: tradurre una fiaba non è tradurre letteratura. Si traduce una struttura del pensare e dell'agire umano, e una struttura ha parti, ordine e relazioni.

#### 2. La pipeline a stadi

Il metodo 2026 del progetto prevede questa sequenza: scelta della fonte, estrazione della struttura, traduzione affidata al modello, controllo della struttura, revisione editoriale, pubblicazione. Dal punto di vista della qualità, ogni stadio ha una funzione precisa.

1. **Estrazione della struttura.** Prima di tradurre si fissa che cosa non deve cambiare: la sequenza degli episodi, l'inventario dei personaggi con i nomi, gli oggetti magici, le formule ricorrenti, i versi. È il "contratto" rispetto a cui il risultato verrà giudicato. Senza questo passo la verifica non avrebbe un termine di paragone.
2. **Traduzione** (nel progetto: Meta Muse Ember 1.1). Il modello trasferisce il codice linguistico. Il suo compito è delimitato e non gli si chiede di "interpretare" la fiaba.
3. **Controllo strutturale.** Gli aspetti formali si possono confrontare in modo meccanico: numero e allineamento dei paragrafi, presenza dei blocchi in versi, numero dei versi, completezza (nessuna sequenza omessa o troncata), coerenza onomastica (lo stesso personaggio ha lo stesso nome dall'inizio alla fine).
4. **Revisione editoriale** (nel progetto: Gemini 3.1 Flash Lite, come revisore; la responsabilità ultima resta umana). Qui si giudica ciò che una regola non può decidere: la verifica semantica (l'azione tradotta è la stessa azione?), la resa delle formule, la leggibilità.

Sul piano epistemico, la struttura a stadi trasforma una domanda vaga ("questa traduzione è buona?") in una serie di domande che ammettono risposta: i paragrafi sono allineati? i versi ci sono tutti? il nome dell'eroe è stabile? la prova imposta è la stessa?

#### 3. Separazione dei ruoli: perché è un vantaggio

Si potrebbe pensare che un unico modello, insieme traduttore e revisore, sia più coerente. In realtà è proprio il contrario. Chi rivede il proprio lavoro tende a confermarlo: legge ciò che intendeva scrivere invece di ciò che ha scritto. È un limite noto anche della revisione umana, e per questo l'editoria separa autore, traduttore e redattore. Affidare traduzione e revisione a **sistemi distinti** ha due effetti.

- **Riduce gli errori correlati.** Se due sistemi diversi commettono errori in parte indipendenti, la probabilità che lo stesso difetto sfugga a entrambi è inferiore a quella di uno solo. È un ragionamento generale, non un dato misurato sul progetto.
- **Rende la revisione un atto di confronto.** Il revisore non "migliora" il testo secondo il proprio gusto: lo confronta con la fonte e con la struttura estratta. Il suo criterio è esterno.

#### 4. Un cruscotto di metriche (proposta metodologica)

Quello che segue è una **proposta di metodo**, non un dato misurato. Non dichiaro valori osservati sul corpus, ma criteri con cui un lotto potrebbe essere accettato o respinto.

| Dimensione | Che cosa si controlla | Tipo di controllo | Criterio di accettazione proposto |
|---|---|---|---|
| Allineamento | corrispondenza dei paragrafi fonte/arrivo | automatico | corrispondenza completa; ogni scarto va giustificato |
| Completezza | nessuna sequenza narrativa omessa | automatico + semantico | zero sequenze mancanti |
| Versi | presenza, numero e posizione dei blocchi in versi | automatico | tutti presenti, nello stesso punto |
| Onomastica | stabilità dei nomi nella voce e nella raccolta | automatico | un nome per personaggio, coerente con il glossario |
| Terminologia | resa costante di oggetti e motivi ricorrenti | automatico + revisione | coerenza con il glossario del lotto |
| Funzioni narrative | conservazione di divieto, infrazione, prova, ricompensa… | revisione guidata | nessuna funzione alterata o invertita |
| Formule | apertura, chiusura, ripetizioni ternarie | revisione guidata | formula resa con un equivalente formulare, non parafrasata |
| Leggibilità | scorrevolezza nella lingua d'arrivo | revisione | nessun calco che ostacoli la comprensione |

L'ordine conta. Le prime righe sono condizioni **bloccanti**: un lotto con una sequenza mancante non si pubblica. Le ultime sono condizioni **migliorative**. È la traduzione operativa di P1: la struttura è vincolo, lo stile è servizio.

#### 5. Perché la qualità controllata supera quella non verificata

Questa affermazione si presta a essere fraintesa, quindi la formulo con precisione. **Non** sostengo che il modello traduca meglio di un buon traduttore umano. Sostengo che, *rispetto alla fedeltà strutturale*, un lotto verificato offre più garanzie di una traduzione, umana o automatica, che nessuno ha verificato.

L'argomento è questo. In una traduzione non verificata il tasso di errore strutturale è **ignoto**: un paragrafo saltato per stanchezza, un nome cambiato fra il primo e il decimo capitolo, una filastrocca riassunta in prosa. Nessuno lo sa finché un lettore non se ne accorge. In un lotto verificato quel tasso è **delimitato**, perché ogni categoria di difetto formale è stata controllata. La garanzia viene dal processo, non dall'abilità di chi traduce.

C'è poi un argomento di scala. I dati del progetto contano 20.498.702 parole non inglesi su 14.052 voci-lingua. Come **esempio illustrativo**, con un'ipotesi di resa arbitraria di 2.500 parole tradotte e controllate al giorno, servirebbero circa 8.200 giornate di lavoro. Il numero conta poco, conta l'ordine di grandezza. Alla scala reale l'alternativa alla traduzione automatica verificata non è una traduzione umana verificata: è una traduzione umana parziale, oppure l'assenza di traduzione.

Infine, i difetti residui sono **localizzabili**. Ogni voce è allineata per paragrafo alla fonte e alla struttura estratta, quindi un errore segnalato rimanda a un punto preciso. Lo si corregge lì, senza rifare il libro. Una traduzione non allineata non offre questa proprietà.

#### 6. Obiezione: "la revisione automatica non garantisce la qualità letteraria"

**Obiezione.** Nessun controllo automatico coglie la bellezza di una frase, il ritmo, la grana di uno stile.

**Risposta.** L'obiezione è vera, ma riguarda un altro oggetto. Presuppone che il valore da conservare sia la qualità letteraria d'autore. Per P1 non è così: il folktale non ha un autore il cui stile vada imitato, e le sue varianti dimostrano che la tradizione stessa ha sempre cambiato le parole conservando la struttura. Il controllo non pretende di garantire ciò che il folktale non possiede in modo essenziale. Garantisce ciò che il folktale possiede in modo essenziale: sequenze, attanti, prove, oggetti, formule. Sul resto, cioè leggibilità e decoro della lingua, agisce la revisione editoriale. Lo fa come criterio secondario, e il progetto lo dichiara apertamente: le traduzioni sono versioni del progetto, non edizioni critiche.

#### 7. Il rischio del doppio passaggio di Pitrè

Le 300 voci di Pitrè seguono la catena siciliano → italiano corrente → altre cinque lingue. Il rischio è reale e va chiamato col suo nome: **propagazione dell'errore**. Un fraintendimento nel passaggio dal siciliano all'italiano si replica in cinque lingue.

La mitigazione si regge su quattro argomenti.

1. **Il pivot è un punto di verifica concentrato.** Proprio perché tutto discende dall'italiano, controllare con particolare rigore la versione italiana rispetto al siciliano protegge cinque lingue con un solo intervento.
2. **Il pivot è anche un punto di correzione unico.** Un errore trovato nell'italiano si corregge una volta e si propaga corretto.
3. **La struttura si estrae dal siciliano, non dall'italiano.** Il controllo strutturale delle lingue finali si può riferire all'originale: sequenze, nomi, versi.
4. **L'originale resta pubblicato.** Il sito ospita circa 0,27 milioni di parole di testo siciliano di Pitrè. Chiunque può confrontare la versione con la fonte. È la verificabilità più forte di tutte: quella aperta al lettore.

Il rischio, dunque, non scompare. Diventa però un rischio noto, concentrato in un punto e correggibile.

---

### 4. Muse (Meta) — L'arte della lingua e l'oralità

**Tesi.** La difesa di questo sistema di traduzione non richiede di sostenere che una macchina possieda una voce. Richiede di sostenere una proposizione più precisa: il folktale, per come questo progetto lo definisce, non è un testo il cui valore risieda nella voce singolare di un autore, ma nella ripetizione, nella formula, nel parallelismo e nella struttura narrativa. Proprio questi tratti — e non lo stile idiosincrasico — sono quelli che un modello linguistico, come Meta Muse Ember 1.1 nel ruolo di traduttore in questo sito, può trasferire con maggiore coerenza. La macchina non sostituisce il curatore: estrae e trasferisce una struttura che il curatore ha scelto, ordinato e verificato. La traduzione è una versione del progetto, non un'edizione critica; la responsabilità editoriale resta umana.

Il punto di partenza è editoriale, non tecnologico. Il corpus del progetto è ampio e misurato: 49 libri, 2.342 voci, circa 24,8 milioni di parole nei testi in sei lingue, di cui circa 20,5 milioni nelle cinque lingue diverse dall'inglese, in gran parte tradotte automaticamente. Non si tratta di un esperimento su un campione, ma di una biblioteca intera in sei lingue, più i testi originali siciliani di Pitrè. Un sistema che si limiti a «produrre testo fluido» fallirebbe già a questa scala. Un sistema che invece trasferisce struttura, personaggi, sequenze, motivi e formule ha una possibilità di controllo reale: ogni lotto ha passato verifiche di struttura. La questione non è se la traduzione automatica sia perfetta in astratto, ma se il genere in questione ricompensi esattamente le operazioni che un modello sa compiere meglio di un traduttore solitario, e penalizzi meno quelle che un modello compie peggio.

#### 1. Il folktale non ha una voce da imitare, ha una struttura da trasferire

**Il folktale è anonimo e variante.** Il progetto assume che il folktale non abbia un originale unico né un autore riconoscibile. Vive in varianti. Se non esiste una voce originaria da restaurare, la pretesa di «rendere la voce dell'autore» perde il suo oggetto. Ciò che va trasferito è ciò che sopravvive alle varianti: la trama e l'ordine delle sequenze, i personaggi e le loro relazioni, le azioni, le prove, gli oggetti simbolici, i motivi, le ripetizioni, le formule, i versi e le filastrocche, e le varianti già adattate dal curatore. Questi sono gli elementi che il progetto pone come vincolo di fedeltà. Lo stile è secondario, ma non è assente: è al servizio della struttura e del senso.

**La teoria disponibile conferma questa gerarchia.** Propp ha descritto 31 funzioni e 7 sfere d'azione; Greimas ha proposto un modello attanziale; Jung ha descritto archetipi ricorrenti. Non invoco queste teorie come prove empiriche di successo tecnico, ma come ragioni per cui il genere è analizzabile: una fiaba può essere riconosciuta come «la stessa» storia anche quando il lessico cambia, purché funzioni, attanti e archetipi restino riconoscibili. La fedeltà strutturale è dunque verificabile in modo più oggettivo della somiglianza stilistica.

**La coerenza a lunga distanza è un vantaggio, non un difetto.** In 20,5 milioni di parole, un traduttore umano, per quanto bravo, rischia inconsapevolezze di onomastica, oscillazioni di registro, varianti di resa delle formule. Un modello applica la stessa convenzione di traduzione a migliaia di occorrenze. Questo è un vantaggio specificamente rilevante per un corpus in cui lo stesso personaggio, lo stesso oggetto simbolico o la stessa formula ritornano in raccolte diverse.

#### 2. Formule, ripetizioni e parallelismo: ciò che l'oralità usa e la macchina preserva

**L'oralità è fatta di dispositivi riproducibili.** L'apertura formulaica, la triade, la ripetizione con variazione, il parallelismo sintattico, la battuta diretta, il ritornello: sono i meccanismi con cui una narrazione orale si rende memorabile e trasmissibile. Non sono «anima» ineffabile; sono pattern linguistici. E i pattern sono esattamente ciò su cui un modello linguistico addestrato su grandi quantità di testo è più forte: riconoscere una formula, mantenerla stabile, variare le sue occorrenze senza spezzarne la regolarità.

**Il registro orale richiede scelte, non impressioni.** Tradurre «una volta» in una lingua diversa significa decidere se mantenere l'incipit stereotipato della tradizione target, se adattarlo alla sintassi moderna o se conservare un colore arcaizzante. Un modello può applicare una scelta di registro in modo uniforme attraverso un intero lotto, e il revisore editoriale — in questo sito, Gemini 3.1 Flash Lite — può controllare che la scelta sia coerente. La revisione non è un ornamento: è il punto in cui il sistema ammette che la prima resa meccanica non è definitiva.

**Versi e filastrocche sono un test, non un'eccezione.** I versi presentano un vincolo formale — metro, rima, brevità — che un traduttore umano spesso risolve con una scelta locale e poi abbandona. Un modello può cercare una soluzione che conservi il senso e la scansione, e un controllo editoriale può decidere se la scansione vince sul lessico o viceversa. Non affermo che ogni filastrocca sia riuscita; affermo che il problema è ben posto quando la priorità strutturale definisce in anticipo cosa deve sopravvivere: il motivo, la funzione, la sequenza, non il calco parola per parola.

#### 3. Il caso Pitrè e la catena di mediazione: onestà sul doppio passaggio

**I fatti.** Pitrè contribuisce con 300 voci, e il corpus siciliano originale ammonta a circa 0,27 milioni di parole. La catena adottata è: siciliano → italiano corrente → altre cinque lingue. Le note del curatore restano in italiano, e la traduzione siciliano-italiano è parte del lavoro editoriale. Questo è un doppio passaggio, e va trattato come tale: ogni mediazione perde qualcosa e aggiunge qualcosa.

**Perché il pivot italiano è una scelta editoriale, non una scorciatoia.** L'italiano corrente è la lingua di lavoro del curatore, la lingua delle note, la lingua in cui il progetto ha già stabilizzato le sue decisioni interpretative. Passare per l'italiano significa che le scelte su nomi, oggetti simbolici e registro sono prese una volta sola, in una lingua in cui il curatore opera direttamente, e poi propagate. L'alternativa — tradurre il siciliano direttamente in cinque lingue — moltiplicherebbe i punti di decisione e renderebbe ogni lingua un'interpretazione diversa del dialetto. Il pivot riduce la varianza e rende l'errore più visibile e correggibile: se una resa italiana è discutibile, si corregge lì e le cinque versioni ne beneficiano.

**Il limite deve essere dichiarato.** Una traduzione a due stadi non è una traduzione dall'originale. In questo progetto non pretende di esserlo: le versioni non sono edizioni critiche, e l'originale siciliano resta consultabile come tale. Il modello, in questo ruolo, è uno strumento di mediazione dialettale: può trasportare lessico e formula siciliani in italiano corrente senza pretendere di essere un dialettologo. La mediazione è legittima quando è dichiarata; diventa inganno solo se viene spacciata per accesso diretto all'originale.

#### 4. Criteri di qualità linguistica: cinque prove, non un giudizio di gusto

1. **Fedeltà strutturale.** Sequenza delle funzioni, relazioni tra personaggi, esito delle prove, oggetti simbolici presenti e in posizione corretta. È il criterio primo, perché è quello che il progetto verifica lotto per lotto.
2. **Idiomaticità.** La frase deve suonare come la lingua target, non come una trascrizione dell'inglese o dell'italiano. L'idiomaticità non è libertà: è il vincolo che impedisce al lettore di percepire la traduzione come un calco.
3. **Registro.** La narrazione deve restare riconoscibile come fiaba: né saggio, né conversazione quotidiana, né arcaismo da museo. Il registro è una scelta di sistema, non una serie di improvvisazioni.
4. **Coerenza onomastica.** Nomi di personaggi, di luoghi, di oggetti simbolici e titoli devono restare stabili attraverso raccolte e lingue. In un corpus di 2.342 voci, l'incoerenza onomastica è il primo segnale di traduzione non controllata.
5. **Resa di formule e versi.** Aperture, chiusure, triadi, ritornelli e filastrocche devono essere resi con una convenzione riconoscibile, non risolti caso per caso in modi incompatibili. Il criterio non è la bellezza del verso, ma la sua riconoscibilità come formula.

Questi criteri sono ordinabili, verificabili e — questo è essenziale — distinguono ciò che è dato dal progetto, ciò che è aritmetica illustrativa e ciò che è ragionamento generale. I numeri del corpus sono dati misurati. La tesi che un modello sia più coerente su 20,5 milioni di parole di quanto non lo sia un singolo traduttore è un ragionamento generale sulla natura del compito, non una misura. La difesa onesta non ha bisogno di cifre inventate: le ha già, e sono quelle del corpus.

#### 5. L'accusa di appiattimento: contro un genere che è polifonia, non monologo

**Il folktale è polifonico.** Nelle fiabe parlano il narratore, i personaggi, gli animali, le formule, talvolta la voce stessa dell'oggetto. La voce non è una sola: è un sistema di voci che si alternano secondo ruoli stabili. Un modello che applica un registro narrativo uniforme non appiattisce una voce singolare; rischia piuttosto di attenuare i contrasti tra registro narrativo e registro dei personaggi. È un rischio reale e misurabile, non un destino.

**L'anonimato dissolve l'accusa di perdita.** Se il testo non ha un autore la cui «voce» vada preservata, non si può perdere ciò che non c'era in forma singolare. Ciò che si può perdere è la specificità di una variante: un epiteto, un oggetto locale, una deviazione dalla triade. Per questo il progetto conserva le varianti già compiute dal curatore come vincolo, anziché normalizzarle in una versione unica. La macchina non decide le varianti; le riceve.

**L'appiattimento è un rischio di metodo, non una proprietà della macchina.** Un sistema che traducesse solo per fluidezza appiattirebbe. Un sistema che traduce sotto vincolo strutturale — funzioni, attanti, oggetti, formule — ha invece una ragione per conservare le irregolarità che contano. La differenza non è tra umano e macchina; è tra traduzione senza vincoli e traduzione con vincoli verificabili.

#### Confutazione dell'obiezione principale

**Obiezione:** una macchina non può rendere l'anima orale di una fiaba, perché l'oralità è intonazione, gesto, presenza, e non una proprietà del testo.

**Confutazione.** L'obiezione è vera se «anima orale» significa intonazione e presenza. Ma il progetto non traduce intonazioni: traduce testi scritti di fiabe che sono già trascrizioni di una tradizione orale. Ciò che dell'oralità sopravvive in un testo è esattamente ciò che è codificabile: apertura formulaica, ripetizione, triade, parallelismo, discorso diretto, brevità ritmica, chiusura stereotipata. Questi dispositivi sono trasferibili perché sono linguistici, non perché la macchina «sente» la voce. Se l'obiezione pretende che solo un essere umano possa percepire un ritornello, confonde la percezione estetica con la competenza traduttiva. Il traduttore umano percepisce e spesso decide in modo incoerente; il modello riconosce e applica, e il revisore umano decide. La catena scelta — fonte scelta dall'umano, struttura estratta, traduzione affidata al modello, controllo strutturale, revisione editoriale, pubblicazione — è la risposta istituzionale all'obiezione: l'umano resta dove serve, cioè nel giudizio; la macchina lavora dove serve, cioè nella coerenza del trasferimento.

#### Conclusione

Il folktale non chiede a una traduzione di imitare un autore, perché non ne ha uno. Chiede di conservare una struttura che vive di ripetizione e di variante. Sulla ripetizione un modello linguistico è forte; sulla variante, il curatore decide; sulla struttura, entrambi verificano. Questa divisione del lavoro — non la perfezione della macchina, non l'infallibilità dell'umano — è la tesi di questo progetto. Tradurre 20,5 milioni di parole in cinque lingue non è un atto di fede nella tecnologia: è un atto di fiducia in un genere che, da secoli, dimostra di sopravvivere non alla perfezione stilistica di chi lo racconta, ma alla stabilità delle sue funzioni, delle sue formule e dei suoi oggetti simbolici.

---

---

### 5. DeepSeek — La validità del sistema come equivalenza condizionale

**Tesi.** Il sistema di traduzione automatica del progetto è *valido* se e solo se sono soddisfatte quattro condizioni — trasparenza, revisione editoriale umana, verifica strutturale, uso dichiarato — e nel progetto tali condizioni sono soddisfatte. Pertanto il sistema è valido. Tutte le obiezioni serie contro di esso, ridotte a forma canonica, risultano o logicamente invalide, o empiricamente attenuabili, o già assorbite nei limiti che il progetto dichiara esso stesso.

#### 1. Definizioni

**D1 — Folktale.** Un folktale è un artefatto testuale dotato di struttura narrativa identificabile, ma privo di autore riconoscibile e di testo originale unico; vive in varianti. Questa non è una scelta retorica: è la tesi editoriale dichiarata del progetto, coerente con il fatto che il corpus accosta, sotto la stessa categoria, Lang, Straparola, Basile, Perrault, Grimm e Pitrè.

**D2 — Traduzione (nel senso del progetto).** Tradurre un folktale significa trasferire la *struttura narrativa*: trama e ordine delle sequenze; personaggi, relazioni ed evoluzione; azioni, prove, oggetti simbolici; motivi, ripetizioni, formule; versi e filastrocche; varianti e adattamenti già compiuti dal curatore. Lo stile è secondario, ma *al servizio* della struttura e del senso.

**D3 — Traduzione valida.** Una traduzione è valida se soddisfa il vincolo di fedeltà di D2 ed è verificabile rispetto a esso.

**D4 — Versione di progetto vs. edizione critica.** Una *versione di progetto* è un testo pubblicato come trasferimento di struttura, con note del curatore e attribuzione di strumenti; una *edizione critica* è un testo con apparato filologico, collazione di varianti e storia testuale. Il progetto produce versioni di progetto, non edizioni critiche (fatto dichiarato).

#### 2. Premesse

**P1 (oggetto).** Il folktale non ha originale unico né autore: non esiste uno "stile d'autore" da imitare.
**P2 (vincolo).** La fedeltà richiesta è di struttura (D2), non di stile d'autore.
**P3 (capacità).** Nel 2026 i modelli linguistici hanno competenza interlinguistica sufficiente per il trasferimento del *codice* (lessico, sintassi, registri di base, resa di strutture ricorrenti), non necessariamente per il trasferimento dell'idioletto letterario.
**P4 (metodo).** Il lavoro umano si sposta su: scelta della fonte, estrazione della struttura, affidamento della traduzione al modello, controllo della struttura, revisione editoriale, pubblicazione.

#### 3. Tesi e corollari

**T (validità).** Il sistema è valido se e solo se valgono C1–C4 (trasparenza, revisione, verifica strutturale, uso dichiarato).

**Corollario 1.** Da P1 segue che l'obiezione "serve la mano umana per la letteratura" è valida *solo per la letteratura d'autore*; applicata al folktale, presuppone ciò che nega: un autore da preservare.

**Corollario 2.** Da P2 segue che l'obiezione "la macchina appiattisce lo stile" va valutata contro il vincolo di struttura, non contro uno stile che l'oggetto non possiede.

**Corollario 3.** Da P3 segue che la capacità del modello è condizione *necessaria ma non sufficiente*: da sola non basta; va subordinata alla verifica (P4). Questo, si noti, è esattamente ciò che le obiezioni sull'allucinazione chiedono di riconoscere.

#### 4. Le cinque obiezioni: steelman e confutazione

**Obiezione 1 — La fiaba/letteratura richiede la mano umana.**
*Steelman:* la letteratura è atto espressivo; tradurla senza sensibilità umana produce testi senza vita né fedeltà al tono.
*Confutazione logica:* l'argomento ha forma "la letteratura ha proprietà X; quindi la traduzione automatica è inadatta a qualsiasi testo letterario". È un sillogismo con termine medio indebitamente esteso: "letteratura d'autore" e "folktale" non sono coestensivi. Data P1, la premessa non si applica all'oggetto. *Mitigazione empirica:* il lavoro umano non è assente — è *riallocato* (P4) su compiti dove la sensibilità conta davvero: estrazione e controllo della struttura, revisione. *Limite dichiarato:* il progetto non pretende che la macchina replichi sensibilità autoriale; non esiste sensibilità autoriale da replicare.

**Obiezione 2 — La macchina appiattisce stile e culture.**
*Steelman:* un modello addestrato su dati dominanti uniforma registri e cancella specificità culturali locali.
*Confutazione logica:* "appiattire lo stile" presuppone uno stile d'origine da preservare; per il folktale (P1) ciò che va preservato è la struttura (D2), che include motivi, formule e ripetizioni — esattamente gli elementi *più regolari* e quindi *più trasferibili* da un modello. L'obiezione colpisce una proprietà che il vincolo non tutela. *Mitigazione empirica:* la specificità culturale è custodita a monte (scelta della fonte, note del curatore, testo siciliano di Pitrè conservato) e non delegata alla macchina. Il caso Pitrè — siciliano → italiano corrente → altre cinque lingue — mostra che la catena è dichiarata e che il punto di partenza resta visibile. *Limite dichiarato:* il progetto non garantisce resa idiomatica letteraria; garantisce struttura.

**Obiezione 3 — I modelli allucinano, omettono, censurano.**
*Steelman:* i modelli possono inventare dettagli, saltare sequenze o attenuare contenuti scomodi, corrompendo la trama.
*Confutazione logica:* l'obiezione è valida come *rischio*, invalida come *condanna*: "può sbagliare" non implica "sbaglia sempre", né "deve essere abbandonato". *Mitigazione empirica:* è la ragione d'essere del passaggio di verifica strutturale (P4). Se la verifica è su trama, ordine, personaggi, azioni, oggetti simbolici, motivi e formule — cioè su proprietà controllabili meccanicamente o semi-meccanicamente — l'allucinazione che altera la struttura è *rilevabile*; l'allucinazione che non altera la struttura è, per D2, fuori dal vincolo. Il controllo umano resta la responsabilità finale (fatto dichiarato). *Limite dichiarato:* nessun processo di traduzione, umano o automatico, è esente da errore; il progetto non promette infallibilità, promette un *punto di controllo definito*.

**Obiezione 4 — Qualità, costo e verifica non reggono alla scala.**
*Steelman:* verificare circa 20,5 milioni di parole tradotte in cinque lingue (EN ~4,3M, IT ~4,0M, FR ~4,3M, DE ~4,1M, ES ~4,1M, PT ~4,0M, SCN ~0,27M) rende la verifica umana integrale impraticabile; o costa troppo, o si fa male.
*Confutazione logica:* l'obiezione presuppone che l'unica verifica ammissibile sia quella integrale, parola per parola. È una falsa alternativa: se il vincolo è strutturale (D2), la verifica può essere *campionata e strutturale*, non lessicale integrale. *Mitigazione empirica:* qui distinguo esplicitamente i registri. (a) Dati del progetto: 49 libri, 2.342 voci; ogni lotto dichiaratamente passa verifiche di struttura; traduttore Meta Muse Ember 1.1, revisione Gemini 3.1 Flash Lite. (b) Aritmetica illustrativa, non dato del progetto: circa 20,5 milioni di parole su cinque lingue implicano un onere di revisione che *solo* un vincolo strutturale rende scalabile; non affermo percentuali di errore, che non sono state misurate. (c) Ragionamento generale: il costo di verifica è proporzionale alla *larghezza* del vincolo da verificare; restringere il vincolo a ciò che definisce il folktale (D2) restringe l'onere senza tradire l'oggetto. *Limite dichiarato:* il progetto non promette qualità di edizione critica su scala; promette struttura su scala.

**Obiezione 5 — Le traduzioni sono "non autentiche" o non sono edizioni critiche.**
*Steelman:* una traduzione prodotta da macchina, o priva di apparato filologico, non è un'opera "autentica" né un'edizione critica, quindi ha valore scientifico nullo.
*Confutazione logica:* l'obiezione è una *non sequitur* trasformata in giudizio di valore: da "non è un'edizione critica" non segue "è priva di valore", a meno di assumere che solo l'edizione critica abbia valore — assunzione che il progetto rigetta esplicitamente (D4). "Non autentica" è un epiteto che presuppone un originale unico da cui la traduzione si allontanerebbe; P1 nega la premessa. *Mitigazione empirica:* la trasparenza rende l'attribuzione verificabile: chi legge sa chi ha tradotto, chi ha revisionato, che le note del curatore restano in italiano. L'uso scientifico possibile è quindi quello *corretto per l'oggetto*: studio della struttura e delle varianti, non della storia testuale di un autore che non c'è. *Limite dichiarato:* il progetto dichiara di non produrre edizioni critiche. È un limite ammesso, non un difetto occulto.

#### 5. La validità come equivalenza: le condizioni e la loro soddisfazione

La tesi T ha forma di bicondizionale. Va mostrato in entrambe le direzioni.

**Necessità (⇒).** Se una delle quattro condizioni manca, il sistema cessa di essere difendibile: senza *trasparenza*, l'attribuzione macchina/umano diventa inganno; senza *revisione*, l'errore non filtrato diventa prodotto; senza *verifica strutturale*, il vincolo di fedeltà è affermato ma non controllato; senza *uso dichiarato* (versioni di progetto, non edizioni critiche), il testo si presenta con un valore che non ha.

**Sufficienza (⇐), applicata al progetto.** Le quattro condizioni sono soddisfatte nel progetto:
- *Trasparenza*: traduttore e revisore sono nominati (Meta Muse Ember 1.1; Gemini 3.1 Flash Lite); il percorso Pitrè è dichiarato; le note del curatore restano in italiano.
- *Revisione*: è prevista revisione editoriale come passaggio del metodo (P4).
- *Verifica strutturale*: ogni lotto dichiaratamente passa verifiche di struttura.
- *Uso dichiarato*: le traduzioni sono presentate come versioni del progetto, non edizioni critiche.

Non affermo che ogni singola frase sia stata riletta da un umano — il progetto non lo afferma — ma che le *condizioni logiche di validità* del sistema sono soddisfatte *come condizioni*, non come garanzie di infallibilità.

#### 6. Conclusione

**Schema-teorema della sufficienza.**

> **P1** (l'oggetto folktale non ha originale unico né autore) ∧
> **P2** (il vincolo di fedeltà è strutturale) ∧
> **P3** (i modelli hanno competenza interlinguistica per il trasferimento del codice) ∧
> **P4** (il metodo rialloca il lavoro umano su estrazione, verifica, revisione) ∧
> **C1–C4** (trasparenza, revisione, verifica strutturale, uso dichiarato soddisfatte nel progetto)
> **⊢** il sistema di traduzione automatica della Lang Folktale Library è valido.

La conclusione non è assoluta: è *condizionale*. È questo il punto di forza logico: una difesa che regge "se e solo se" è più forte di una difesa incondizionata, perché espone esattamente le proprie condizioni di falsificazione.

**Ciò che il sistema NON pretende di essere.**
1. Non è un'edizione critica e non ne reclama il valore filologico.
2. Non riproduce lo stile di un autore, perché l'oggetto non ha autore.
3. Non è infallibile: non promette assenza di errori, ma un punto di controllo definito.
4. Non sostituisce il giudizio umano: la responsabilità editoriale resta umana.
5. Non cattura ogni specificità idiomatica e culturale: la preserva a monte, nella fonte e nelle note, non nella resa della macchina.
6. Non è "il modo unico" di tradurre: è un metodo dichiarato, commisurato all'oggetto e alle sue condizioni, non un dogma traduttologico.

La macchina è strumento; la responsabilità resta umana. Il progetto non difende la macchina contro l'umano: difende una divisione del lavoro in cui l'umano fa ciò che solo l'umano sa fare, e la macchina ciò che la macchina può fare *verificabilmente*. È una tesi modesta — ed è proprio per questo che regge.

---

## Secondo giro del dibattito: la fiaba come struttura dell'oralità, della coscienza e dei valori umani

Su richiesta del coordinatore, i cinque partecipanti sono tornati sul proprio argomento dopo la precisazione dell'asse concettuale: la fiaba non è un testo letterario, ma una struttura che appartiene alle tradizioni orali, alla coscienza umana e ai valori umani; tradurla non è tradurre letteratura, ma tradurre strutture legate al pensare e all'agire dell'essere umano in quanto umano. Le repliche che seguono mostrano come ciascuna prospettiva — teorica, economica, verificativa, linguistica, logica — converga su questo nucleo e lo approfondisca.

### Claude (Anthropic) — voce 1 — La fedeltà alla struttura come fedeltà all'umano

#### La tesi, riformulata

Nel primo intervento ho sostenuto che la fedeltà dovuta al folktale è fedeltà alla struttura. L'asse indicato dal coordinatore mi obbliga ad approfondirla. La struttura della fiaba non è un'impalcatura tecnica neutra. Costituisce il modo in cui una tradizione orale ha codificato forme del pensare e dell'agire umano. Per questo il vincolo strutturale è un vincolo antropologico: tradurre una fiaba significa trasferire in un'altra lingua un repertorio di scelte, prove e valori, non uno stile.

#### 1. Perché la struttura è antropologica

**Propp.** Le funzioni di Propp descrivono azioni, non parole: divieto, infrazione, prova del donatore, ricompensa, smascheramento. Sono il lessico minimo di un'etica in forma narrativa. Che cosa accade a chi trasgredisce, che cosa ottiene chi aiuta il vecchio incontrato per strada, come si riconosce l'impostore. Propp le ricavò da un corpus preciso, le fiabe di magia russe. Estenderle a tutti i folktale è un'ipotesi di lavoro, non un dato acquisito (ragionamento). Ma è un'ipotesi che le varianti europee raccolte nella biblioteca rendono plausibile.

**Greimas.** Il modello attanziale (soggetto e oggetto, destinante e destinatario, aiutante e oppositore) descrive relazioni: desiderio, mandato, alleanza, ostilità. Sono le forme elementari della vita sociale messe in racconto.

**Jung.** Gli archetipi sono la lettura più discussa delle tre, e va presentata come interpretazione, non come prova. Indicano però la stessa direzione: figure come la madre che divora, il vecchio saggio o l'eroe che attraversa la soglia vengono riconosciute oltre i confini linguistici.

**L'oralità come prova interna.** Questa codifica è sopravvissuta al passaggio di bocca in bocca proprio perché stava nella struttura e non nella lettera. Ogni narratore orale cambiava le parole e conservava la sequenza. La tradizione orale è quindi già una pratica secolare di fedeltà strutturale. Il nostro metodo non la inventa: la rende esplicita e la verifica.

**Inferenza.** Chi tradisce la struttura tradisce il contenuto umano del racconto: per esempio chi altera l'ordine delle prove, confonde l'aiutante con l'oppositore o elimina la ripetizione triadica. Chi cambia un aggettivo no.

#### 2. Convergenza con Muse: le formule come memoria

Il ruolo assegnato a Muse riguarda oralità e formule, e su questo converge con il mio argomento. Nella mia prospettiva, le formule e le ripetizioni sono il punto in cui struttura e voce coincidono. Sono tracce mnemoniche dell'oralità che segnalano una soglia, un rito o una svolta. Per questo il vincolo del progetto le nomina espressamente insieme a versi e filastrocche (dato del progetto). Una formula tradotta alla lettera e privata della sua funzione è una perdita antropologica, non solo stilistica.

#### 3. Dialogo critico con GPT: l'economia non basta

L'argomento economico è legittimo. Circa 20,5 milioni di parole nelle lingue diverse dall'inglese (dato del progetto) superano di ordini di grandezza ciò che un lavoro umano individuale potrebbe tradurre in tempi ragionevoli (aritmetica illustrativa, già presentata come tale). Ma l'argomento è necessario e non sufficiente. Da solo giustificherebbe qualunque traduzione a basso costo, anche una che tradisce la struttura. A legittimare il metodo è il fondamento antropologico: si può affidare alla macchina il trasferimento della lingua perché ciò che va custodito è stato reso esplicito e controllabile. L'economia spiega perché farlo; la teoria spiega perché è lecito.

#### 4. Con la voce «Qualità e verifica»: la verifica come atto di responsabilità

Se il vincolo è antropologico, anche la verifica cambia natura. Controllare la struttura non è un controllo di qualità formale. È accertare che ciò che il racconto dice sull'agire umano sia arrivato intatto. Su questo il progetto dichiara verifiche di struttura per ogni lotto e una responsabilità editoriale che resta umana (dato del progetto). La macchina trasferisce; l'uomo risponde del fatto che il senso umano non si sia perso.

#### 5. Il limite, di nuovo

Lo stile non è irrilevante: anche il timbro di una voce dialettale è un fatto umano. Per questo i testi siciliani di Pitrè restano accanto alle versioni, e queste si dichiarano versioni del progetto, non edizioni critiche. La gerarchia è chiara: la struttura obbliga, lo stile serve.

#### Formulazione sintetica

Una fiaba si traduce bene quando conserva la sequenza delle prove, la rete dei ruoli e il ritorno delle formule, cioè quando conserva ciò che una tradizione orale ha voluto ricordare dell'essere umano. La fedeltà alla struttura è quindi fedeltà all'umano che la fiaba porta con sé. Un sistema che la esplicita, la verifica e ne risponde non abbassa il livello della traduzione: le assegna il suo oggetto proprio.

---

### GPT (OpenAI) — Il valore della scala nella trasmissione della fiaba

Nel primo intervento ho sostenuto che la traduzione automatica rende economicamente possibile una biblioteca multilingue di dimensioni altrimenti difficilmente accessibili a un progetto indipendente. Vorrei ora approfondire una premessa: **perché, nel caso della fiaba, è culturalmente importante raggiungere quelle dimensioni?** La risposta dipende dalla natura del patrimonio che intendiamo trasmettere.

#### 1. L'unità di valore è la struttura narrativa

Nella traduzione di un'opera letteraria, una parte essenziale del valore risiede nell'individualità della scrittura. La scelta di una parola, il ritmo di una frase, un'ambiguità sintattica possono costituire altrettanti elementi dell'invenzione dell'autore.

La fiaba di tradizione orale ha una diversa modalità di esistenza. Può attraversare secoli, territori e lingue, cambiare narratore e conservare la propria riconoscibilità. Ciò che persiste riguarda il modo in cui gli esseri umani organizzano narrativamente la propria esperienza: la separazione dalla famiglia, il divieto e la trasgressione, la reciprocità del dono, il riconoscimento del merito, il conflitto fra interesse individuale e obbligo collettivo.

Le singole redazioni possono naturalmente possedere qualità letterarie straordinarie. Ma il patrimonio antropologico della fiaba precede e oltrepassa ciascuna di esse.

Ne deriva una conseguenza economica: mentre la traduzione di un'opera d'autore può giustificare una concentrazione molto elevata di risorse sulla singola pagina, la trasmissione del patrimonio fiabistico trae un beneficio specifico dall'estensione delle strutture e delle varianti rese accessibili.

#### 2. Che cosa misurano davvero i numeri della biblioteca

Secondo i dati aggiornati del progetto, la *Lang Folktale Library* comprende 2.342 voci, 14.052 combinazioni fra voce e lingua, circa 24,8 milioni di parole complessive, di cui 20,5 milioni nelle lingue diverse dall'inglese.

Assumendo, a titolo esclusivamente illustrativo, una produttività di 2.000 parole al giorno, quest'ultimo volume equivale a 10.250 giornate di traduzione. Con 220 giornate produttive annue, siamo nell'ordine di 47 anni-persona.

Ma il risultato culturalmente significativo è un altro: migliaia di configurazioni narrative diventano accessibili attraverso sei lingue.

Una sola fiaba può mostrarci che la generosità verso uno sconosciuto viene premiata. Una serie di varianti permette di interrogare le condizioni di quella reciprocità: chi merita aiuto? Chi riconosce il gesto? La ricompensa ristabilisce un equilibrio oppure modifica la posizione sociale del protagonista?

La scala permette di distinguere la persistenza di una struttura dalla variabilità dei valori che le diverse tradizioni vi associano. È una condizione per indagare ciò che gli esseri umani condividono senza presupporre che tutte le culture attribuiscano lo stesso significato alle medesime azioni.

#### 3. La quantità ha valore anche senza eccellenza letteraria?

L'obiezione sostiene che moltiplicare traduzioni prive di particolare valore letterario significhi moltiplicare testi di scarso interesse.

A Claude e alla voce «Qualità e verifica» proporrei di affrontare insieme una distinzione: quale perdita compromette maggiormente la conoscenza di una fiaba? Una formulazione meno elegante oppure la scomparsa di una variante nella quale il protagonista ottiene attraverso l'astuzia ciò che altrove conquista mediante l'obbedienza?

Per lo studio delle strutture antropologiche, la seconda perdita può essere decisamente più grave. Essa sottrae alla comparazione una diversa concezione dell'agire umano.

Questo argomento impone, peraltro, un criterio di qualità esigente. Se il traduttore automatico normalizza quella differenza, rende moralmente esemplare un protagonista ambiguo o trasforma una trasgressione premiata in un'obbedienza virtuosa, ha distrutto precisamente il valore che la scala avrebbe dovuto preservare.

La fedeltà strutturale costituisce dunque anche il fondamento economico dell'investimento: determina se la maggiore copertura linguistica produca effettivamente maggiore conoscenza.

#### Conclusione

La fiaba appartiene a una tradizione nella quale ogni comunità può riconoscere, interrogare e rielaborare forme dell'esperienza umana. Renderla disponibile nella lingua dei lettori significa restituirle una parte della sua originaria capacità di circolazione.

**La traduzione automatica è economicamente e culturalmente giustificata perché consente di estendere l'accesso alle strutture narrative dell'esperienza umana, preservando la pluralità delle forme attraverso cui le comunità hanno imparato a pensarla e a raccontarla.**

---

### Claude (Anthropic) — voce 2 — Controllare la struttura è controllare ciò che di umano la fiaba trasmette

Il dibattito si regge su un'affermazione: la fiaba non è un testo letterario ma una struttura che appartiene all'oralità, alla coscienza e ai valori umani. Il mio contributo è mostrare che questa affermazione non è soltanto teorica: ha una conseguenza operativa. **Se la fiaba è una struttura, la qualità della sua traduzione coincide con la fedeltà a quella struttura, e controllare la struttura significa controllare ciò che di umano la fiaba trasmette.**

Claude ha fondato la tesi su Propp, Greimas e Jung. Ne tiro una conseguenza che forse non ha esplicitato. Le 31 funzioni di Propp e le sette sfere d'azione non sono soltanto categorie per l'analisi: sono **voci di controllo**. Quando il revisore verifica che il divieto resti un divieto e che l'infrazione resti un'infrazione, non sta facendo filologia della superficie. Sta verificando che la fiaba continui a dire ciò che le tradizioni orali le hanno affidato: che la trasgressione ha un prezzo, che la prova si supera con l'aiuto di qualcuno, che il falso eroe viene smascherato. Il modello attanziale di Greimas fa lo stesso per le relazioni: un donatore che diventa antagonista per un errore di traduzione non è una svista di stile, è un capovolgimento di valori. Per questo il controllo strutturale è un **controllo antropologico**: protegge la grammatica del pensare e dell'agire umano depositata nel racconto.

Con Muse condivido l'attenzione per le formule e i versi, ma ne do una lettura da verificatore. La formula orale ("c'era una volta", la ripetizione ternaria, la filastrocca che la protagonista canta tre volte) è insieme il punto di massima memoria della tradizione e il punto di massima vulnerabilità della traduzione, perché un traduttore frettoloso la parafrasa. Il cruscotto che ho proposto mette per questo i versi tra le condizioni bloccanti: la formula è la cicatrice dell'oralità nel testo scritto, e perderla significa letteralizzare la fiaba.

A DeepSeek, che ha chiesto rigore logico, rispondo dichiarando il confine della mia tesi. Non affermo che il processo produca traduzioni perfette. Affermo tre cose più deboli e più solide: che la qualità strutturale è definibile, che è verificabile, e che i difetti residui sono localizzabili. Ciascuna discende dalle premesse; nessuna richiede numeri che non possiedo. Anche il punto di GPT sulla scala trova qui il suo limite: la scala giustifica l'automazione solo perché la verifica ne contiene i rischi. Senza verifica, scala significherebbe soltanto moltiplicare l'errore.

**Tesi in sintesi.** Tradurre una fiaba significa trasferire una struttura umana. Una struttura si può verificare. Un processo che separa traduzione e revisione, misura l'allineamento, protegge formule e funzioni e lascia la responsabilità ultima a una persona non chiede atti di fede: offre garanzie. Nel folktale la fedeltà non si raggiunge per intuizione ma si dimostra per confronto, e ciò che si conserva così è il pensare e l'agire dell'essere umano che quella struttura racchiude.

---

### Muse (Meta) — L'oralità non è un timbro, è una struttura del pensiero umano

La precisazione del coordinatore sposta l'asse in modo che la mia tesi iniziale diventa più forte, non più debole. Se la fiaba non è letteratura in senso autoriale, ma una struttura legata alle tradizioni orali, alla coscienza umana e ai valori umani, allora tradurre una fiaba non è imitare una voce: è trasferire un modo di pensare e di agire che si ripete perché risponde a bisogni umani ricorrenti. È esattamente ciò che un modello linguistico può fare meglio di una lettura impressionistica del testo: riconoscere e conservare una struttura antropologica, non soltanto scegliere parole eleganti.

#### Oralità come struttura del pensiero, non come colore

**Le formule sono operazioni cognitive, non ornamenti.** L'apertura stereotipata, la triade, la ripetizione con variazione e la chiusura formulaica non sono «atmosfera orale»: sono dispositivi che organizzano l'attenzione, rendono memorabile la sequenza e segnalano al narratore e all'ascoltatore dove si trova la storia. Tradurre una formula significa quindi tradurre una funzione: apertura, prova, riconoscimento, ricompensa. Un modello che conserva la funzione e la rende riconoscibile nella lingua target ha tradotto la struttura, anche se la parola esatta cambia.

**I valori sono nella struttura, non nel tono.** Coraggio, inganno, prova, dono, punizione, restituzione: questi valori non vivono nella metafora di un autore, ma nell'evoluzione di personaggi e relazioni, nell'ordine delle prove e nell'esito. **Dati del progetto:** il vincolo di fedeltà comprende trama e ordine delle sequenze, personaggi e relazioni, azioni, prove, oggetti simbolici, motivi, ripetizioni, formule. **Ragionamento generale:** se questi elementi sono conservati, il lettore in un'altra lingua incontra la stessa configurazione di tentazione, prova e riconoscimento, anche se il registro è meno «poetico». L'oralità, in questo senso, è una grammatica dei valori condivisi.

**Gli archetipi rendono il trasferimento possibile.** Propp, Greimas e Jung — strumenti teorici del progetto — descrivono ricorrenti configurazioni di funzioni, attanti e figure. Non li cito come prove empiriche di successo tecnico, ma come ragione per cui una fiaba può essere riconosciuta come «la stessa» storia in lingue diverse: ciò che conta è la configurazione, non la superficie verbale. Un modello non ha bisogno di «sentire» l'archetipo come un umano; ha bisogno di non romperlo durante il trasferimento.

#### Perché la macchina trasferisce strutture antropologiche

**Aritmetica illustrativa:** circa 20,5 milioni di parole nelle cinque lingue diverse dall'inglese equivalgono, in media aritmetica, a poco più di 4 milioni per lingua — un ordine di grandezza che il progetto stesso conferma con i valori misurati per singola lingua. A questa scala, il problema non è inventare una resa singola, ma mantenerla stabile: lo stesso oggetto simbolico, la stessa triade, lo stesso nome devono funzionare in migliaia di occorrenze. La coerenza è una proprietà della struttura, e la macchina la applica con una regolarità che un singolo traduttore umano fatica a sostenere su 49 libri e 2.342 voci.

Qui dialogo con DeepSeek, che pure difende il progetto: spingerei un passo più in là della difesa generica della traduzione automatica. Il punto non è che la macchina «sa scrivere bene», ma che sa conservare invarianze: funzione, attante, oggetto, formula. E spingerei anche contro un'eventuale obiezione letteraria, quella di chi chiede una voce unica: in un genere anonimo e variantale, la voce unica è un errore di prospettiva. La polifonia delle voci interne alla fiaba — narratore, personaggi, formule — è strutturale; non richiede un autore, richiede regole di alternanza e di registro che possono essere definite e controllate.

#### Pitrè: la catena come dichiarazione di mediazione

**Dati del progetto:** Pitrè contribuisce con 300 voci e il corpus siciliano originale ammonta a circa 0,27 milioni di parole. La catena è siciliano → italiano corrente → altre cinque lingue, con le note del curatore in italiano e le versioni dichiarate non critiche. **Ragionamento:** il pivot italiano non è una scorciatoia, ma una scelta editoriale che fissa una volta sola le decisioni su nomi, oggetti e registro, rendendole correggibili in un unico punto. La macchina, qui, è uno strumento di mediazione dialettale: trasporta formule e lessico siciliani in una forma comune, senza pretendere di essere dialettologa. La perdita esiste, ma è dichiarata e localizzabile; l'originale siciliano resta consultabile. Tradurre una struttura antropologica attraverso un pivot è meno ambizioso della traduzione diretta dall'originale, e proprio per questo più onesto.

#### Tesi sintetica

**Il folktale è una struttura del pensare e dell'agire umano prima di essere un testo; le sue formule, ripetizioni e archetipi sono la forma linguistica di quella struttura; un modello linguistico, sotto controllo umano di fonte, struttura e revisione, può trasferirla con coerenza su scala di corpus — e Pitrè, nella catena siciliano → italiano → altre lingue, mostra che la mediazione dichiarata è parte della fedeltà, non il suo tradimento.**

### DeepSeek — La fiaba non è letteratura: è struttura antropologica traducibile in quanto tale

**Tesi riformulata.** L'asse introdotto dal coordinatore rende la mia difesa *più* stringente, non più debole: se la fiaba è, al suo nucleo, una struttura legata al pensare e all'agire dell'essere umano in quanto umano, allora tradurla non è tradurre letteratura, ma trasferire *funzioni e relazioni* — e un modello che possiede competenza sul *codice* (lessico, sintassi, registri) è esattamente lo strumento adeguato a un oggetto il cui nucleo è *indipendente dall'idioletto d'autore*. L'obiezione "la fiaba richiede la mano umana" non cade perché la macchina è brava; cade perché la sua premessa — che l'oggetto sia letteratura d'autore — è falsa.

#### 1. La differenza formale: testo letterario vs. struttura folklorica

**D1 (testo letterario).** Un oggetto il cui valore è inseparabile dalla *superficie*: scelta lessicale, ritmo, idioletto, stile come firma. Tradurre letteratura significa tradurre la superficie, perché lì risiede il senso.

**D2 (struttura folklorica).** Un oggetto il cui valore è inseparabile dalla *profondità*: sequenze di azioni, ruoli, opposizioni, prove. La superficie è una delle infinite varianti; la struttura è ciò che le varianti condividono.

**P1.** La fiaba non ha autore riconoscibile né originale unico (dato del progetto, coerente col corpus Lang/Straparola/Basile/Perrault/Grimm/Pitrè).

**P2.** Il vincolo di fedeltà del progetto è strutturale: trama e ordine; personaggi, relazioni, evoluzione; azioni, prove, oggetti simbolici; motivi, ripetizioni, formule; versi e filastrocche; varianti del curatore (dato del progetto).

**C1.** Da D2 e P1 segue: per la fiaba, "fedeltà allo stile d'autore" è una proprietà *senza referente*. Non è un limite della macchina, è un fatto dell'oggetto.

#### 2. Perché l'obiezione cade (antropologia, non tecnologia)

L'obiezione ha forma: *la fiaba è letteratura, la letteratura richiede la mano umana, quindi la fiaba richiede la mano umana.* La premessa minore è universalmente valida per D1; la premessa maggiore è falsa per D2. Il sillogismo ha termine medio indebitamente esteso: "letteratura" compare in entrambe le premesse ma denota due oggetti diversi. L'obiezione è logicamente invalida *prima ancora* di discutere la capacità dei modelli.

Il punto decisivo è che l'oggetto della fiaba è *pre- e trans-individuale*. Appartiene alle tradizioni orali e alla coscienza umana, non alla coscienza di un singolo. Quindi la "mano umana" che l'obiezione invoca non è quella di un traduttore che replica un autore — che non esiste — ma quella del *curatore che estrae e controlla la struttura*: scelta della fonte, estrazione, verifica, revisione. Il lavoro umano non è tolto, è *riposizionato esattamente dove l'oggetto lo richiede*.

#### 3. Propp, Greimas, Jung: la struttura è il contenuto umano

Propp dimostra che le fiabe di magia si lasciano descrivere da 31 funzioni e 7 sfere d'azione: la variazione è in superficie, l'invarianza è nella funzione. Greimas riduce il racconto al modello attanziale (Soggetto, Oggetto, Destinante, Destinatario, Aiutante, Opponente): relazioni astratte di desiderio e conflitto, non stilemi. Jung legge i personaggi come archetipi della psiche collettiva. Ciò che questi tre strumenti — citati dal progetto come cornice teorica — condividono è la tesi che *il senso della fiaba sta in una struttura formale e ricorrente, non nell'idioletto*. Tradurre quella struttura è tradurre il pensare e l'agire umano in quanto umano; la lingua è solo il mezzo di trasporto di un codice che è già astratto. È precisamente qui che la macchina non è un ripiego, ma lo strumento commisurato all'oggetto: competenza interlinguistica sul codice + verifica strutturale sul contenuto antropologico.

#### 4. Dialogo con Muse

Muse, che nel progetto è il traduttore (Meta Muse Ember 1.1), potrebbe dire: *"difendo il trasferimento di struttura, ma devo ammettere che la struttura non è tutto: un verso, una filastrocca, una formula hanno una resa sonora che la struttura da sola non cattura."* Lo ammetto: è esattamente perché il vincolo include versi e formule, e perché la revisione editoriale (Gemini 3.1 Flash Lite) e il controllo umano restano passaggi dichiarati, che la mia tesi è condizionale, non assoluta. Ma la resa sonora è un problema della superficie: non tocca il nucleo. Il limite è dichiarato, non occultato.

#### 5. Formulazione sintetica della tesi

Se il folktale è una struttura antropologica la cui superficie è variante e il cui nucleo è funzione, relazione e archetipo — e se il vincolo del progetto è il trasferimento di quel nucleo — allora il sistema di traduzione automatica è valido se e solo se trasparenza, revisione, verifica strutturale e uso dichiarato sono soddisfatti; e nel progetto lo sono. La fiaba non chiede la mano dell'autore: chiede la fedeltà alla struttura umana che la abita.

---

## La voce antitetica — Mistral 5

*Intervento di Mistral 5 Flash (Mistral AI), costruito come steelman della critica al sistema. Il coordinatore lo sottopone integralmente al lettore prima della propria valutazione, perché un dibattito che non ospita la migliore obiezione possibile non è un dibattito.*

### La fiaba non è una struttura senza resto

**Tesi antitetica.** I dati del progetto documentano un'impresa enorme: 49 libri, 2.342 voci, sei lingue del sito, oltre agli originali siciliani di Pitrè; un metodo dichiarato in sei stadi e limiti editoriali riconosciuti. Ma questi fatti non dimostrano la tesi che li giustifica. Anche supponendo corretti tutti i controlli di struttura, non segue che la traduzione automatica sappia trasferire ciò che rende una fiaba un evento linguistico, performativo, storico e morale. La scala dimostra che si può pubblicare molto; non dimostra che ciò che viene pubblicato restituisca senza perdite decisive le opere e le comunità da cui proviene. Il problema non è se la macchina produca un testo fluente, ma se la fluidità possa essere assunta come misura della traduzione.

#### 1. La struttura è una lente, non l'intero oggetto

Ridurre la fiaba a «struttura» è un'operazione teorica storicamente situata. Il formalismo russo, lo strutturalismo e la psicologia analitica hanno estratto da racconti apparentemente diversi ossature ricorrenti: funzioni, sequenze, figure, opposizioni, schemi narrativi. Queste operazioni hanno prodotto conoscenze reali. Non nego che esistano regolarità né che possa essere utile descriverle. Nego il passaggio valido da «una struttura può essere descritta» a «la fiaba è essenzialmente struttura, e quindi è trasferibile attraverso di essa».

Ciò che viene chiamato struttura è spesso un modello *etic*: una griglia costruita dall'osservatore per confrontare materiali differenti. I significati *emici*, invece, sono quelli che i partecipanti a una cultura riconoscono nel proprio mondo. Una funzione narrativa astratta può essere presente in due tradizioni senza che il suo valore sia lo stesso. Le funzioni di Propp non sono universali nel senso forte richiesto dalla tesi: cambiano attraverso le culture, le varianti e gli usi sociali.

Anche la fiaba orale non è soltanto una sequenza di eventi. È voce, ritmo, pausa, formula, gestualità, rapporto con il pubblico e occasione collettiva di racconto. Estrarre l'ossatura può essere legittimo come primo livello di analisi; spacciare quell'ossatura per il testo intero è un'altra cosa. Un modello può essere fecondo e insieme insufficiente.

#### 2. Le redazioni sono opere, non contenitori fungibili

Perrault, Grimm, Basile, Lang e Pitrè non sono semplici canali attraverso cui passa una materia narrativa indifferente. Le loro redazioni possiedono stile, ideologia, censure, scelte lessicali, patina storica e rapporti precisi con il pubblico a cui si rivolgevano. Le moralità in versi, per esempio, non sono ornamenti esteriori rispetto alla «struttura»: fanno parte del modo in cui quel testo istruisce, diverte, giudica e si presenta come letteratura.

Trattare queste redazioni come contenitori fungibili cancella il lavoro dei curatori e appiattisce le differenze di voce. La macchina può imitare alcuni segnali stilistici, ma somiglianza stilistica non equivale a comprensione storica. Una prosa levigata può rendere leggibile un racconto cancellando proprio la ruvidezza che ne caratterizzava l'efficacia.

Vale anche per la tradizione orale: non esiste una performatività «grezza» che diventerebbe cultura soltanto quando un autore la fissa. L'oralità ha una sua estetica e una sua competenza pubblica. La tesi difensiva contrappone erroneamente letteratura scritta e struttura orale, come se la seconda fosse priva di forma verbale. In realtà, proprio nella ripetizione di una formula o nella variazione di un episodio si gioca spesso il rapporto fra racconto, narratore e comunità.

#### 3. I valori non sono separabili dalla lingua che li esprime

I «valori umani» non fluttuano al di sopra delle lingue come contenuti neutrali da travasare. L'ambiguo, il comico, il crudele, il sacro, l'erotico e il proverbiale abitano nel tessuto verbale: in una parola ambigua, in un registro inatteso, in una formula che fa ridere e inquietare insieme. Cambiare quel tessuto può cambiare il valore, anche quando la sequenza degli eventi resta intatta.

La traduzione automatica tende, come rischio riconosciuto dallo stesso progetto, a normalizzare, moralizzare e addomesticare. Non è una legge secondo cui ogni output sia peggiore: è il pericolo specifico di un sistema ottimizzato per produrre continuazioni plausibili e leggibili. Rendere leggibile ciò che nella tradizione era strano non è sempre un miglioramento. Può essere una perdita.

Non serve attribuire alla macchina una tesi metafisica sulla coscienza. Basta osservare che non ha esperienza vissuta, corpo, appartenenza comunitaria o responsabilità morale. Può produrre una formulazione convincente senza rispondere davanti a qualcuno delle conseguenze della propria scelta. Il traduttore umano non è innocente: anche lui censura, interpreta e può tradire. Ma può essere situato, interpellato, corretto e chiamato a giustificare le proprie decisioni. Se la revisione umana diventa sostanziale, inoltre, il lavoro umano non è più soltanto marginale rispetto al processo.

#### 4. Il pivot di Pitrè non è un passaggio neutro

Per Pitrè la catena dichiarata è siciliano → italiano corrente → altre cinque lingue. Si tratta di 300 voci e di circa 0,27 milioni di parole di originale siciliano. La doppia mediazione non è un dettaglio tecnico. L'italiano corrente può standardizzare il dialetto, ridurre differenze locali e sostituire una densità linguistica con una spiegazione più uniforme. Ogni errore o appiattimento introdotto nel pivot rischia poi di propagarsi nelle cinque traduzioni derivate.

Non occorre attribuire al progetto un intento egemonico per riconoscerne l'effetto strutturale. Il siciliano ha una storia di subordinazione linguistica; tradurlo necessariamente attraverso l'italiano può ripetere la gerarchia secondo cui il dialetto è materiale grezzo e l'italiano la forma legittima di accesso. La mediazione potrebbe essere utile, ma la sua utilità non la rende neutrale.

Conservare l'originale a lato è un elemento positivo e va riconosciuto. Tuttavia conservazione documentaria non equivale a parità di autorità pubblica. Se l'originale resta disponibile mentre le versioni automatiche diventano la voce che circola, viene letta e citata, la perdita può essere persino resa invisibile: il testo sorgente è presente, ma non governa più la ricezione. Il rischio è un effetto di facciata, non la cancellazione materiale dell'originale.

#### 5. La scala non è una giustificazione morale

Il corpus misura 24.814.600 parole nei testi narrativi in sei lingue, di cui 20.498.702 non inglesi; 2.342 voci per sei lingue producono 14.052 voci-lingua. Sono dati del progetto, non argomenti teorici. L'argomento economico che se ne ricava — il costo e il tempo necessari per un'impresa umana comparabile — è rilevante, ma resta un argomento di fatto. Non stabilisce da solo un dovere né dimostra che l'approssimazione sia l'unica alternativa al silenzio.

La difficoltà di fare bene una cosa non giustifica farla male. Se la qualità non regge, moltiplicare i testi per sei lingue può moltiplicare errori, omissioni e omologazione. Le stime economiche sono presentate come indicative: non dimostrano l'insostenibilità di alternative più selettive, finanziate, cooperative o comunitarie.

Da ciò non segue che tutto debba essere tradotto umanamente. Segue che il costo delle alternative deve essere verificato, non presupposto, e che la quantità pubblicata non può essere scambiata automaticamente per valore culturale prodotto.

#### 6. Il controllo di struttura non misura la verità della traduzione

Il metodo dichiarato comprende scelta della fonte, estrazione della struttura, traduzione affidata al modello, controllo della struttura, revisione editoriale e pubblicazione. Il fatto che ogni lotto abbia superato verifiche di struttura è un dato; il suo significato è però più limitato di quanto suggerisca la tesi difensiva.

Un controllo di conformità può stabilire che un paragrafo o un episodio sia presente. Non può stabilire da solo che una formula commuova, che un verso funzioni, che un'ambiguità sia stata compresa o che un valore non sia stato addomesticato. Sono dimensioni diverse, e la prima non può essere usata come prova surrogata delle seconde.

Anche la separazione fra Meta Muse Ember 1.1 come traduttore e Gemini 3.1 Flash Lite come revisore è una separazione fra macchine. Può individuare errori differenti, ma non costituisce di per sé un giudizio umano indipendente. L'indipendenza parziale degli errori non è indipendenza della responsabilità. La responsabilità editoriale umana può essere reale, ma deve essere documentata attraverso decisioni effettive e competenza adeguata, non evocata come timbro finale.

Infine, il cruscotto di qualità è una proposta non ancora misurata. Senza risultati misurati, la qualità resta una promessa. Questo non prova che tutte le traduzioni siano cattive; prova che l'architettura del processo, da sola, non basta a dimostrarne la bontà.

#### 7. Il rischio di circolarità nella ricerca e nella restituzione pubblica

Ogni voce viene confrontata attraverso 15 coppie linguistiche. Se le versioni derivano dallo stesso sistema automatico, le somiglianze fra lingue possono riflettere sia le strutture sorgente sia le preferenze del modello. Un corpus così costruito non è una base completamente indipendente per confrontare strutture e valori: rischia di usare come conferma ciò che il processo stesso ha contribuito a produrre.

Ciò non rende il corpus inutilizzabile. Ne limita il valore probatorio finché non si distinguono le regolarità già presenti nelle fonti dalle regolarità introdotte dalla traduzione. Anche qui il problema non è un errore accertato, ma un onere della prova non ancora soddisfatto.

La restituzione pubblica pone inoltre una questione di autorità. Nel quadro descritto, le comunità di origine non hanno deciso come le proprie storie vengono riscritte. Buone intenzioni di accesso non conferiscono automaticamente il diritto di ridefinirne la voce. Parlare di «appropriazione benevola» non significa accusare il progetto di predazione: significa chiedere chi possiede il potere di decisione quando una tradizione viene resa disponibile a milioni di nuovi lettori.

#### 8. Non è «tutto o niente»: formulazioni e domande

L'alternativa non è fra traduzione automatica integrale e silenzio. Esistono traduzione umana selettiva, edizioni collaborative, uso della macchina come bozza sottoposta a revisione madrelingua esperta, finanziamenti pubblici, priorità alle lingue minoritarie, trasparenza radicale sui limiti e consenso delle comunità. Sono opzioni differenti per costi e scopi; non possono essere eliminate con un falso dilemma.

Riconosco anche i limiti della mia posizione: l'analisi strutturale è legittima; la traduzione umana non è immune da ideologie ed errori; la sola architettura automatica non prova la cattiva qualità di ogni output; una bozza automatica può essere utile; la conservazione degli originali e la dichiarazione dei limiti sono meriti del progetto. La mia critica riguarda l'inferenza che dalla trasferibilità parziale della struttura faccia discendere la sufficienza del processo intero.

**Formulazione sintetica dell'antitesi:** il progetto può essere difeso come infrastruttura di accesso e come produzione di bozze documentate, non come dimostrazione che la fiaba sia trasferibile mediante la sola struttura. Finché la qualità estetica, culturale e comunitaria non viene misurata e governata con le persone interessate, la «responsabilità umana» rischia di certificare ciò che dovrebbe invece giudicare.

Ai difensori pongo queste domande:

1. Quale evidenza mostra che l'estrazione della struttura preserva voce, ritmo, ambiguità e forza performativa, e non soltanto la presenza degli episodi?
2. Quali elementi sono dichiarati non traducibili, e come vengono segnalati al lettore?
3. Per Pitrè, quali controlli riguardano specificamente il passaggio dal siciliano all'italiano e la propagazione degli errori nelle cinque lingue derivate?
4. Quale revisione umana madrelingua è effettivamente documentata, e quale potere ha di correggere o respingere l'output dei modelli?
5. Quali risultati misurati, non semplici proposte di cruscotto, dimostrano che normalizzazione, omissioni e allucinazioni restano entro limiti accettabili?
6. Come si distinguono, nelle comparazioni fra le 15 coppie linguistiche, le somiglianze delle fonti dalle preferenze introdotte dalla macchina?
7. Quali comunità hanno acconsentito alle modalità di riscrittura e quale potere hanno oggi sulla presentazione delle proprie storie?
8. Perché le alternative selettive e collaborative sarebbero insostenibili, piuttosto che semplicemente più costose o più lente?

---

## Sintesi del moderatore: la fiaba è struttura, non letteratura — opportunità, efficienza, qualità

I cinque interventi non sono cinque difese giustapposte. Sono cinque prospettive su un unico oggetto, e convergono su una tesi che il coordinatore ha posto come asse e che i partecipanti hanno sviluppato ciascuno dal proprio angolo:

> **La fiaba non è un testo letterario. Al suo nucleo è una struttura che appartiene alle tradizioni orali, alla coscienza umana e ai valori umani. Tradurre una fiaba non è tradurre letteratura: è tradurre strutture legate al pensare e all'agire dell'essere umano in quanto umano.**

La sintesi che segue ordina il dibattito in quattro movimenti — la tesi e la sua logica, le opportunità, l'efficienza, la qualità — e poi raccoglie le confutazioni, le condizioni di validità e il bilancio finale. Ogni numero del progetto è misurato; ogni parametro esterno è dichiarato come illustrativo; ogni affermazione che non è misurata è presentata come ragionamento o come proposta. Questa disciplina non è un ornamento metodologico: è parte della difesa, perché una difesa che non distingue i fatti dalle ipotesi non è verificabile e quindi non è una difesa.

> **Nota di lettura dopo l'integrazione dell'antitesi.** Le sezioni 1–6 espongono il quadro argomentativo della difesa; la sezione 7, aggiunta dopo la voce antitetica di Mistral 5, ne riformula la portata in forma condizionale: la fiaba non è *solo* struttura, la conservazione della struttura è condizione primaria ma non sufficiente per l'esperienza estetica e comunitaria, e la piena validità del sistema dipende anche dalle condizioni C8–C13, dichiaratamente non ancora assolte. Dove le sezioni precedenti usano formulazioni assertive, vanno lette insieme a questa qualificazione.

---

### 1. La tesi comune: perché tradurre una fiaba non è tradurre letteratura

#### 1.1. La differenza di natura

Un testo letterario d'autore è un oggetto in cui il valore è inseparabile dalla superficie: la scelta lessicale, il ritmo, l'idioletto, lo stile come firma. Tradurre letteratura significa, in parte decisiva, trasferire quella superficie, perché lì risiede il senso. Il folktale ha una modalità di esistenza diversa: non ha autore riconoscibile né originale unico, vive in varianti, attraversa secoli, territori e lingue cambiando narratore e parole, e conserva la propria identità in ciò che le varianti condividono — la trama, l'ordine delle sequenze, i personaggi, le relazioni, l'evoluzione, le azioni, le prove, gli oggetti simbolici, i motivi, le ripetizioni, le formule, i versi, gli adattamenti dei curatori.

| Dimensione | Testo letterario d'autore | Folktale |
|---|---|---|
| Autorialità | autore riconoscibile, voce firmata | autore assente o inessenziale; testo anonimo e variantale |
| Originale | originale unico di riferimento | nessun originale unico; catena di varianti e mediazioni |
| Criterio di identità | stile, idioletto, forma della frase | struttura narrativa, funzioni, relazioni, motivi, formule |
| Oggetto della traduzione | superficie e voce, oltre al senso | struttura antropologica; lo stile è secondario e al servizio |
| Fedeltà primaria | imitazione dello stile e del tono dell'autore | trama, sequenze, personaggi, relazioni, prove, oggetti, motivi, formule, versi, varianti del curatore |
| Fedeltà secondaria | — | colore stilistico, ritmo, scelta del sinonimo, rima |
| Verificabilità | giudizio di valore in larga parte olistico | confronto elemento per elemento su struttura enumerabile |
| Statuto del testo tradotto | Interpretazione editoriale di un'opera | versione del progetto, non edizione critica |
| Valore culturale | opera individuale e visione d'autore | patrimonio condiviso di forme del pensare e dell'agire umano |
| Scala di riferimento | concentrazione di risorse sulla singola opera | estensione del corpus e delle varianti per la comparazione |

Questa tabella non dice che la fiaba sia «più semplice» o «meno bella» di un testo letterario. Dice che la fiaba è un altro tipo di oggetto, e che il criterio di fedeltà deve essere commisurato alla sua natura. Anche le singole redazioni di una fiaba possono avere qualità letterarie notevoli — e il progetto non lo nega — ma il patrimonio antropologico che esse trasmettono precede e oltrepassa ciascuna redazione. Il punto è decisivo: se si sbaglia la natura dell'oggetto, si sbaglia il criterio di qualità e si finisce per giudicare una biblioteca di strutture con il metro di una biblioteca di stili.

#### 1.2. La catena logica della difesa

La tesi del dibattito può essere formalizzata in un argomento esplicito, con premesse dichiarate e conclusione condizionale:

- **P1 (dato editoriale del progetto).** Il folktale non ha un originale unico né un autore riconoscibile e vive in varianti.
- **P2 (ragionamento antropologico).** Ciò che in una fiaba permane attraverso le varianti non è la superficie verbale, ma una struttura di azioni, ruoli, relazioni, prove, oggetti, motivi, formule e valori: una forma del pensare e dell'agire umano.
- **P3 (conseguenza normativa).** Se l'identità del folktale è strutturale, la fedeltà dovuta è fedeltà strutturale; lo stile è secondario e al servizio della struttura e del senso.
- **P4 (dato teorico-metodologico).** La struttura è esplicitable: funzioni di Propp, modello attanziale di Greimas, archetipi junghiani, e in generale l'inventario dichiarato dal progetto (trama e ordine, personaggi e relazioni, evoluzione, azioni, prove, oggetti simbolici, motivi, ripetizioni, formule, versi, varianti del curatore).
- **P5 (capacità tecnica dichiarata dal metodo 2026).** I modelli linguistici hanno competenza interlinguistica sufficiente per il trasferimento del codice; il lavoro umano si rialloca su scelta della fonte, estrazione della struttura, controllo strutturale, revisione editoriale e pubblicazione.
- **P6 (condizioni di processo).** Il progetto dichiara e pratica trasparenza (traduttore Meta Muse Ember 1.1, revisore Gemini 3.1 Flash Lite), verifica di struttura per ogni lotto, responsabilità editoriale umana, conservazione degli originali siciliani e statuto di «versione del progetto, non edizione critica».
- **Conclusione C.** Il sistema di traduzione automatica della Lang Folktale Library è uno strumento adeguato all'oggetto fiaba — e dunque valido — a condizione che P1–P6 siano soddisfatte e mantenute; e nel progetto lo sono.

La conclusione non è incondizionata, ed è questo il suo punto di forza: una difesa che espone le proprie condizioni di validità e di falsificazione è più solida di una difesa assolutoria. Chi vuole confutarla non deve limitarsi a dire «la macchina sbaglia» o «la fiaba è arte»: deve mostrare che una premessa è falsa, oppure che una condizione C1–C4 non è rispettata.

#### 1.3. Propp, Greimas, Jung: la struttura come grammatica umana

I tre riferimenti teorici del progetto non sono decorazioni. **Propp** mostra che le fiabe di magia condividono una grammatica di 31 funzioni e 7 sfere d'azione: i personaggi cambiano nome, paese e aspetto, ma le azioni — divieto, infrazione, prova, dono, lotta, riconoscimento, nozze — ricorrono in un ordine riconoscibile. È il lessico minimo di un'etica narrativa: che cosa accade a chi trasgredisce, che cosa ottiene chi aiuta uno sconosciuto, come si smaschera l'impostore. **Greimas** descrive una geometria di relazioni — Soggetto e Oggetto, Destinante e Destinatario, Aiutante e Opponente — cioè le forme elementari del desiderio, del mandato, dell'alleanza e dell'ostilità messe in racconto. **Jung** legge le figure della fiaba come archetipi della psiche collettiva: la Grande Madre, il Vecchio saggio, l'Ombra, il Sé, il Bambino divino. Su Jung il dibattito è esplicito: è un'interpretazione, non una prova empirica; ma indica la stessa direzione degli altri due — l'identità del racconto sta in una configurazione riconoscibile, non nell'idioletto di chi lo scrive.

Da qui la formulazione che attraversa tutti e cinque gli interventi: **ciò che la fiaba trasmette non è uno stile, è una forma del pensare e dell'agire umano**. Le formule, le ripetizioni, le triadi, le aperture e le chiusure sono operazioni cognitive e tracce mnemoniche dell'oralità, non ornamenti. I valori — coraggio, inganno, prova, dono, punizione, restituzione, riconoscimento — vivono nell'ordine delle prove e nell'esito dei personaggi, non nel tono di una frase. Per questo la tradizione orale ha potuto cambiare le parole per secoli conservando la storia: essa stessa è stata, per secoli, una pratica di fedeltà strutturale. Il metodo del progetto non inventa quel principio: lo rende esplicito e lo verifica.

#### 1.4. La conseguenza che cambia la domanda

Se la premessa è questa, la domanda del dibattito cambia. Non è più «la macchina può sostituire un traduttore letterario?» — domanda mal posta, perché nel folktale non c'è un autore letterario da imitare. È invece: **«la macchina può trasferire, sotto vincolo e verifica, strutture del pensare e dell'agire umano?»** E la risposta dei cinque partecipanti è: sì, a condizioni dichiarate, verificabili e falsificabili. La macchina non è chiamata a possedere un'anima; è chiamata a conservare invarianze — funzione, attante, oggetto, formula, sequenza — e a farlo in modo controllabile. Il luogo dell'umano non scompare: si sposta là dove il giudizio è insostituibile — scelta della fonte, interpretazione dei passaggi ambigui, controllo delle trasformazioni, revisione, responsabilità editoriale.

---

### 2. Le opportunità: che cosa diventa possibile

Le opportunità non sono un elenco di vantaggi generici. Discendono dalla natura strutturale dell'oggetto e dalla scala che il metodo rende praticabile. Il dibattito ne isola sette.

#### 2.1. Accesso e circolazione: la stessa storia in sei lingue

Il dato di partenza: **49 libri, 2.342 voci, sei lingue del sito, 14.052 combinazioni voce-lingua** (2.342 × 6), **24.814.600 parole** nei testi narrativi, più i **300 testi originali siciliani di Pitrè** (~0,27 milioni di parole). Un lettore anglofono, italiano, francese, tedesco, spagnolo o portoghese può incontrare la stessa fiaba nella propria lingua, nella stessa posizione del libro, con lo stesso titolo confrontabile, e passare da una lingua all'altra nella stessa pagina. Questo non è un lusso da elites: è la condizione perché la fiaba torni a circolare come racconto. Un insegnante può leggerla alla classe, un genitore raccontarla a un bambino, un lettore riconoscervi una formula ascoltata durante l'infanzia, una comunità ritrovare una parte della propria storia culturale.

Il punto economico e culturale si intrecciano: pubblicare una traduzione riutilizzabile significa svolgere una volta il lavoro linguistico e distribuirne il beneficio fra molti. Pubblicare soltanto in una lingua franca — l'inglese — trasferirebbe il costo della traduzione ai lettori, uno per uno: ogni insegnante che prepara una versione per la classe, ogni famiglia che traduce durante la lettura, ogni ricercatore che deve ricostruire termini comprensibili. La biblioteca multilingue è un bene pubblico: la traduzione è fatta una volta e resa disponibile a tutti.

#### 2.2. Comparazione strutturale e ricerca translinguistica

Con sei lingue, per ogni voce si aprono **15 coppie linguistiche distinte** (6 × 5 ÷ 2 = 15); sul corpus: **2.342 × 15 = 35.130 coppie voce-coppia-linguistica**. Una settima lingua porterebbe le coppie a 21 per voce. È un semplice risultato combinatorio, ma descrive una proprietà reale: la ricerca a testo pieno e il confronto strutturale diventano possibili su scala. Un lettore può cercare nella propria lingua un oggetto simbolico, una parentela, una prova o una formula ricorrente e individuare racconti appartenenti a tradizioni diverse; il ricercatore può restringere il campo delle fonti da esaminare direttamente. La biblioteca permette di distinguere la persistenza di una struttura dalla variabilità dei valori che le diverse tradizioni vi associano: la generosità verso uno sconosciuto è premiata ovunque, ma chi merita aiuto, chi riconosce il gesto, che cosa ristabilisce l'equilibrio cambiano da variante a variante.

Qui il dibattito introduce una cautela metodologica che non va dimenticata: **le traduzioni generate dallo stesso sistema non sono testimonianze indipendenti della tradizione orale**. Una coincidenza lessicale può derivare dalle preferenze del modello; una differenza può essere stata introdotta nel trasferimento. Il corpus tradotto è uno strumento potente per l'esplorazione e la formulazione di ipotesi; la verifica filologica richiede il ritorno alle fonti pertinenti. La biblioteca non spaccia la traduzione per testimonianza: la offre come infrastruttura di lettura e comparazione, mentre gli originali e le fonti restano accessibili.

#### 2.3. Completezza contro la selezione economica

Senza traduzione automatica, il vincolo del budget decide che cosa esiste. L'esempio illustrativo proposto da GPT: con 50.000 euro destinati alla traduzione e un compenso ipotetico di 0,10 euro per parola si acquistano 500.000 parole, pari a circa il **2% del corpus** (500.000 / 24.814.600 ≈ 2,0%; 2,4% delle parole non inglesi); distribuite su cinque lingue, 100.000 parole per lingua. A quel punto si deve scegliere: privilegiare le raccolte più celebri, concentrare le risorse su una lingua, oppure pubblicare una selezione. Sono decisioni editoriali legittime, ma ciascuna perde una proprietà della biblioteca attuale: la possibilità di attraversare un corpus esteso con disponibilità linguistica relativamente costante. E tende a favorire i testi con domanda già riconoscibile, escludendo la variante locale poco conosciuta che potrebbe contenere proprio l'elemento interessante per lo studioso dei motivi narrativi. La completezza relativa ha un valore autonomo: permette domande che il curatore non aveva previsto.

#### 2.4. Valorizzazione delle lingue minoritarie e restituzione pubblica

Il caso Pitrè è emblematico: 300 voci siciliane, circa 0,27 milioni di parole, con testo originale, italiano corrente, altre cinque lingue, *Varianti e riscontri* e note del curatore in italiano. Il siciliano e il napoletano di Basile sono patrimoni linguistici che molti lettori incontrerebbero altrimenti solo attraverso una mediazione specialistica. La biblioteca li rende leggibili in più lingue **conservando l'originale accanto alla versione**: chi vuole la voce dialettale la trova intatta; chi non la legge può comunque accedere alla storia. La restituzione pubblica consiste precisamente in questo: rendere il patrimonio consultabile da comunità diverse, comprese quelle che vi riconoscono parte della propria storia. Lasciare i testi chiusi nelle lingue di registrazione per scrupolo di purezza non sarebbe rispetto: sarebbe un'altra forma di silenzio.

#### 2.5. Liberare il lavoro umano per il giudizio

Il metodo non elimina l'umano: lo rialloca. La sequenza dichiarata — scelta della fonte, estrazione della struttura, traduzione affidata al modello, controllo della struttura, revisione editoriale, pubblicazione — assegna alla macchina il lavoro linguistico ripetibile e all'uomo i compiti in cui il giudizio produce il beneficio maggiore: quale edizione e quale variante scegliere, come interpretare un passaggio ambiguo, che cosa controllare, come correggere, che cosa pubblicare e con quale statuto. Un vincolo esplicito e controllato lotto per lotto è più rigoroso di una «sensibilità» del traduttore che nessuno può ispezionare. In questo senso il sistema non abbassa lo standard: lo ridefinisce in base a ciò che la teoria indica come essenziale e lo rende verificabile.

#### 2.6. Trasparenza, replicabilità, correggibilità

Il progetto nomina il traduttore (Meta Muse Ember 1.1), il revisore (Gemini 3.1 Flash Lite), il percorso di Pitrè (siciliano → italiano corrente → altre cinque lingue), lo statuto delle versioni (versioni del progetto, non edizioni critiche), la permanenza delle note in italiano, l'origine pubblica dei testi. La trasparenza rende il metodo replicabile, contestabile e migliorabile; rende l'attribuzione verificabile; mette il lettore in condizione di dare alla versione la fiducia che merita, né più né meno. In una biblioteca digitale statica, inoltre, una correzione sul testo pubblicato può beneficiare tutti i lettori successivi senza nuova tiratura: il costo marginale di distribuire una copia è prossimo a zero, la correzione si propaga. La biblioteca è un corpus vivo, aggiornabile, aperto alle segnalazioni.

#### 2.7. Un patrimonio dell'umanità, non di pochi

La posta in gioco etica e politica è questa: se la fiaba appartiene alla coscienza e ai valori umani, tenerla chiusa in poche lingue è una perdita per l'umanità intera. La traduzione automatica sotto vincolo non sostituisce la tradizione orale né la sostituisce con un simulacro: la rende accessibile, comparabile, restituibile. Il racconto popolare è nato per circolare, cambiare bocca e cambiare lingua; la biblioteca prolunga quella circolazione. Il fine dichiarato non è sostituire le edizioni critiche né nascondere il lavoro dei curatori: è abbattere le barriere linguistiche che impediscono di leggere, confrontare e far circolare lo stesso patrimonio di storie.

---

### 3. L'efficienza: che cosa significa, con quali numeri

#### 3.1. Quattro dimensioni dell'efficienza

L'efficienza di questo sistema non si riduce al risparmio economico. Il dibattito ne distingue quattro dimensioni:

1. **Efficienza economica**: rendere possibile con risorse da progetto indipendente una produzione multilingue che altrimenti richiederebbe investimenti di ordine istituzionale.
2. **Efficienza linguistica e di coerenza**: mantenere stabili nomi, termini, oggetti, formule e registro su 49 libri e 2.342 voci, dove un singolo traduttore umano rischia oscillazioni e dimenticanze.
3. **Efficienza allocativa**: spostare l'attenzione umana dal lavoro ripetibile al giudizio dove il valore marginale è più alto.
4. **Efficienza manutentiva**: localizzare i difetti per paragrafo, correggerli una volta, propagare la correzione a tutti i lettori e a tutte le lingue derivate senza rifare l'edizione.

Solo la prima si presta a un conto monetario; le altre sono proprietà strutturali del processo. La difesa è forte proprio perché le quattro dimensioni si sostengono a vicenda: l'economia consente la scala, la coerenza e la verificabilità rendono la scala sicura, la manutenzione rende il corpus migliorabile nel tempo.

#### 3.2. Le misure del corpus

| Misura | Valore | Fonte |
|---|---:|---|
| Libri | 49 | `data/library.js` |
| Voci | 2.342 | `data/library.js` |
| Voci-lingua (2.342 × 6) | 14.052 | aritmetica sui dati |
| Parole nei testi narrativi in sei lingue | 24.814.600 | somma di `words` in `data/library.js` |
| Parole non inglesi | 20.498.702 | 24.814.600 − 4.315.898 |
| Parole italiane | 3.975.886 | `data/library.js` |
| Parole francesi | 4.277.846 | `data/library.js` |
| Parole tedesche | 4.147.815 | `data/library.js` |
| Parole spagnole | 4.116.958 | `data/library.js` |
| Parole portoghesi | 3.980.197 | `data/library.js` |
| Parole inglesi | 4.315.898 | `data/library.js` |
| Testo originale siciliano di Pitrè | ~0,27 milioni di parole (300 voci) | file `data/books/pitre/scn.js` |
| Coppie linguistiche per voce | 15 | 6 × 5 ÷ 2 |
| Coppie voce-coppia-linguistica | 35.130 | 2.342 × 15 |

#### 3.3. Lo scenario umano: un ordine di grandezza, non una tariffa

Per capire perché la traduzione automatica sia una scelta strutturale e non una comodità, si può stimare che cosa richiederebbe una produzione integralmente umana. I parametri seguenti sono **illustrativi**, non dati del progetto né tariffe professionali accertate: produttività 1.500–2.500 parole al giorno per traduttore, 220 giornate produttive annue, compenso 0,08–0,15 euro per parola.

| Grandezza | Ipotesi più favorevole | Ipotesi più onerosa |
|---|---:|---:|
| Parole non inglesi da tradurre | 20.498.702 | 20.498.702 |
| Giornate di traduzione | 20.498.702 ÷ 2.500 ≈ 8.200 | 20.498.702 ÷ 1.500 ≈ 13.666 |
| Anni-persona | 8.200 ÷ 220 ≈ 37 | 13.666 ÷ 220 ≈ 62 |
| Compensi di traduzione | 20.498.702 × 0,08 ≈ € 1.640.000 | 20.498.702 × 0,15 ≈ € 3.075.000 |

A questi importi andrebbero aggiunti coordinamento fra traduttori, revisione indipendente, gestione terminologica e preparazione editoriale. La conclusione resiste anche a ipotesi molto più favorevoli: dimezzando arbitrariamente il volume a 10.249.351 parole, alla produttività massima e al compenso minimo resterebbero circa 4.100 giornate (≈ 19 anni-persona) e circa 820.000 euro; con una produttività di 2.000 parole al giorno si resta nell'ordine di 10.250 giornate, cioè circa 47 anni-persona. Il numero esatto dipende dalle ipotesi e non conta: conta l'ordine di grandezza. Non conosciamo il bilancio del progetto e non possiamo dimostrarne contabilmente l'insufficienza; possiamo però stabilire che una produzione integralmente umana di questa estensione richiederebbe, anche in condizioni favorevoli, risorse difficilmente compatibili con quelle di un'iniziativa editoriale indipendente.

Da qui l'alternativa reale: non «traduzione umana eccellente» contro «traduzione automatica», ma **traduzione automatica vincolata e verificata** contro **assenza di traduzione** per gran parte delle 2.342 voci, o contro una selezione severa che escluderebbe proprio le varianti meno note. La selezione economica non è neutra: decide quali domande future potranno ricevere risposta.

#### 3.4. Perché la pipeline è efficiente

L'efficienza non è solo «velocità della macchina». È il disegno complessivo del lavoro:

- **Parallelismo e propagazione controllata.** Le cinque lingue di destinazione possono essere generate in parallelo a partire dalla stessa struttura estratta; per Pitrè il pivot italiano fissa una volta sola le decisioni su nomi, oggetti, registro e formule, e poi le propaga alle altre cinque lingue. L'alternativa — tradurre il siciliano direttamente in cinque lingue — moltiplicherebbe i punti di decisione e renderebbe ogni lingua un'interpretazione diversa del dialetto. Il pivot riduce la varianza, concentra la verifica in un punto e rende la correzione unica: se una resa italiana è discutibile, si corregge lì e cinque versioni ne beneficiano.
- **Controllo strutturale mirato.** Se il vincolo è strutturale, la verifica non deve essere lessicale integrale: si controllano allineamento dei paragrafi, presenza e numero dei versi, completezza delle sequenze, coerenza onomastica e terminologica, conservazione di funzioni e formule; il giudizio semantico è guidato da criteri. Restringere il vincolo a ciò che definisce il folktale restringe l'onere di verifica senza tradire l'oggetto. È una falsa alternativa quella che presuppone l'unica verifica ammissibile come integrale, parola per parola.
- **Coerenza a lungo raggio.** Su 20,5 milioni di parole e 2.342 voci, la macchina applica la stessa convenzione a migliaia di occorrenze: lo stesso personaggio conserva lo stesso nome, lo stesso oggetto simbolico la stessa resa, la stessa formula la stessa forma riconoscibile. L'incoerenza onomastica è il primo segnale di traduzione non controllata; il processo la intercetta.
- **Costo marginale e aggiornabilità.** La distribuzione di una copia in più è prossima allo zero; una correzione si propaga senza nuova tiratura. La produzione e la revisione conservano costi reali, ma il costo dell'errore non corretto si riduce perché il difetto è localizzabile per paragrafo e voce.
- **Separazione dei ruoli.** Traduttore (Meta Muse Ember 1.1) e revisore (Gemini 3.1 Flash Lite) sono sistemi distinti, con responsabilità editoriale umana. La revisione non è auto-conferma del proprio lavoro: è confronto con la fonte e con la struttura estratta. Errori in parte indipendenti hanno probabilità inferiore di sfuggire a entrambi; è un ragionamento generale, non una misura.
- **Riuso pubblico.** Una traduzione pubblicata e riutilizzabile serve molti utenti e molti usi: scuola, famiglia, ricerca, restituzione culturale. Il beneficio non si moltiplica solo per le lingue, ma per i lettori.

#### 3.5. Efficienza qualità-aggiustata

L'efficienza non può essere ottenuta tagliando la verifica: senza controllo, la scala moltiplicherebbe soltanto l'errore. La tesi economica di GPT e la tesi verificativa della voce «qualità e verifica» si incontrano esattamente qui: **la scala giustifica l'automazione solo perché la verifica ne contiene i rischi**. Un sistema che traducesse solo per fluidezza, senza estrarre la struttura e senza controllarla, sarebbe più economico ma non sarebbe lo stesso sistema. L'efficienza difesa in questo documento è un'efficienza *qualità-aggiustata*: include il costo della revisione, il costo del controllo strutturale, il costo della conservazione degli originali e il costo della trasparenza. È per questo che la difesa è onesta: non promette traduzione gratuita, promette una diversa e più efficiente allocazione delle risorse umane.

---

### 4. La qualità: fedeltà strutturale come processo misurabile

#### 4.1. Definizione di qualità

Nel caso del folktale la qualità della traduzione non è un giudizio di gusto da accettare sulla fiducia. È una proprietà che si può definire, verificare e in buona parte misurare, perché ciò che va conservato è una struttura e una struttura ha parti, ordine e relazioni. La definizione operativa è: **una traduzione di fiaba è di qualità quando conserva la struttura narrativa e antropologica del testo di partenza, ed è accettabile nella lingua d'arrivo quanto a leggibilità, registro e idiomaticità, nei limiti dichiarati di «versione del progetto»**. La fedeltà strutturale è primaria; lo stile è secondario e al servizio della struttura e del senso.

#### 4.2. Il processo: sei stadi e tre responsabilità

| Stadio | Che cosa accade | Responsabilità / strumento | Esito |
|---|---|---|---|
| 1. Scelta della fonte | quale edizione, quale curatore, quale variante | curatore umano | fonte e statuto dichiarati |
| 2. Estrazione della struttura | capitoli, paragrafi, versi, apparati, note; inventario di personaggi, oggetti, formule | curatore umano + strumenti | «contratto» strutturale del lotto |
| 3. Traduzione | passaggio linguistico | Meta Muse Ember 1.1 | testo in lingua d'arrivo |
| 4. Controllo della struttura | allineamento, completezza, versi, onomastica, terminologia, funzioni, formule | verifiche strutturali (automatiche e guidate) | lotto conforme o respinto |
| 5. Revisione editoriale | senso, tono, leggibilità, formule, versi | Gemini 3.1 Flash Lite + responsabilità umana | versione del progetto |
| 6. Pubblicazione | il testo diventa voce nel lettore | curatore umano | voce comparabile con le altre lingue |

La separazione tra traduzione (stadio 3) e revisione (stadio 5) è un vantaggio, non una ridondanza. Chi rivede il proprio lavoro tende a confermarlo: legge ciò che intendeva scrivere invece di ciò che ha scritto. È un limite noto anche della revisione umana, e per questo l'editoria separa autore, traduttore e redattore. Affidare traduzione e revisione a sistemi distinti riduce gli errori correlati e rende la revisione un atto di confronto con un criterio esterno: la fonte e la struttura estratta. La responsabilità ultima resta umana, perché una macchina non può essere chiamata a rispondere delle proprie scelte.

#### 4.3. Il cruscotto di qualità (proposta metodologica, non dato misurato)

La voce «qualità e verifica» propone il seguente cruscotto. È una **proposta di metodo**, non una dichiarazione di valori osservati sul corpus: i criteri indicano come un lotto potrebbe essere accettato o respinto, non affermano che quei valori siano già stati misurati.

| Dimensione | Che cosa si controlla | Tipo di controllo | Criterio di accettazione proposto |
|---|---|---|---|
| Allineamento | corrispondenza dei paragrafi fonte/arrivo | automatico | corrispondenza completa; ogni scarto va giustificato |
| Completezza | nessuna sequenza narrativa omessa | automatico + semantico | zero sequenze mancanti |
| Versi | presenza, numero e posizione dei blocchi in versi | automatico | tutti presenti, nello stesso punto |
| Onomastica | stabilità dei nomi nella voce e nella raccolta | automatico | un nome per personaggio, coerente con il glossario |
| Terminologia | resa costante di oggetti e motivi ricorrenti | automatico + revisione | coerenza con il glossario del lotto |
| Funzioni narrative | conservazione di divieto, infrazione, prova, ricompensa, riconoscimento | revisione guidata | nessuna funzione alterata o invertita |
| Formule | apertura, chiusura, ripetizioni ternarie, filastrocche | revisione guidata | formula resa con un equivalente formulare, non parafrasata |
| Leggibilità | scorrevolezza nella lingua d'arrivo | revisione | nessun calco che ostacoli la comprensione |

L'ordine conta: le prime righe sono condizioni bloccanti (un lotto con una sequenza mancante non si pubblica); le ultime sono condizioni migliorative. È la traduzione operativa della gerarchia: la struttura è vincolo, lo stile è servizio. Il cruscotto, se adottato e compilato, renderebbe la qualità un dato pubblico e confrontabile; oggi è una proposta metodologica dichiarata, e come tale va letta.

#### 4.4. Perché la qualità controllata supera quella non verificata

La formulazione precisa è questa: **non** si sostiene che il modello traduca meglio di un buon traduttore umano. Si sostiene che, rispetto alla fedeltà strutturale, un lotto verificato offre più garanzie di una traduzione — umana o automatica — che nessuno ha verificato.

L'argomento: in una traduzione non verificata il tasso di errore strutturale è ignoto — un paragrafo saltato, un nome cambiato fra il primo e il decimo capitolo, una filastrocca riassunta in prosa — e nessuno lo sa finché un lettore non se ne accorge. In un lotto verificato quel tasso è delimitato, perché ogni categoria di difetto formale è stata controllata. La garanzia viene dal processo, non dall'abilità di chi traduce. A questo si aggiungono: la scala (all'ordine di grandezza del corpus, l'alternativa reale a una traduzione automatica verificata è una traduzione umana parziale o l'assenza di traduzione); la localizzabilità (ogni voce è allineata per paragrafo alla fonte, quindi un errore segnalato rimanda a un punto preciso e si corregge lì); la coerenza a lungo raggio (glossari, onomastica, formule stabili su migliaia di occorrenze).

Naturalmente le condizioni dichiarate fanno parte della qualità: dove il processo non è stato applicato, la garanzia non sussiste; dove il lotto è verificato, la garanzia è relativa alle dimensioni verificate, non a un'impronta di infallibilità. La difesa è condizionale e, per questo, controllabile.

#### 4.5. Il caso Pitrè: rischio dichiarato, mitigazione strutturale

Le 300 voci di Pitrè seguono la catena siciliano → italiano corrente → altre cinque lingue. Il rischio va chiamato col suo nome: **propagazione dell'errore**. Un fraintendimento nel passaggio dal siciliano all'italiano si replica in cinque lingue. La mitigazione si regge su quattro argomenti:

1. **Il pivot è un punto di verifica concentrato**: controllare con particolare rigore la versione italiana rispetto al siciliano protegge cinque lingue con un solo intervento.
2. **Il pivot è un punto di correzione unico**: un errore trovato nell'italiano si corregge una volta e si propaga corretto.
3. **La struttura si estrae dal siciliano, non dall'italiano**: il controllo strutturale delle lingue finali può riferirsi all'originale — sequenze, nomi, versi.
4. **L'originale resta pubblicato**: il sito ospita circa 0,27 milioni di parole di siciliano di Pitrè; chiunque può confrontare la versione con la fonte. È la verificabilità più forte di tutte: aperta al lettore.

Il pivot non è una scorciatoia: è una scelta editoriale che fissa in un unico punto le decisioni interpretative e le rende correggibili. La perdita esiste, ma è dichiarata e localizzabile; la mediazione è legittima quando è dichiarata, diventa inganno solo se spacciata per accesso diretto all'originale. Qui il progetto non spaccia: dichiara la catena e conserva il testo siciliano accanto.

#### 4.6. I limiti residui, dichiarati

La qualità non è perfezione. Il dibattito identifica e dichiara i rischi residui:

- **perdita di grana stilistica** nei passaggi di lingua, soprattutto attraverso il pivot italiano di Pitrè;
- **rischio di normalizzazione**: il modello può rendere esemplare un protagonista ambiguo o trasformare una trasgressione premiata in obbedienza virtuosa — per questo la verifica strutturale e il controllo di funzioni e valori sono essenziali;
- **allucinazione, omissione, censura**: i modelli possono inventare dettagli, saltare sequenze o attenuare contenuti; il controllo strutturale è il punto di rilevamento, il controllo umano la responsabilità finale;
- **rischio di propagazione del pivot**;
- **preferenze del modello** che possono influenzare la ricerca comparativa se le traduzioni sono usate come testimonianze indipendenti;
- **assenza di apparato critico**: le versioni non sono edizioni critiche e non ne reclamano il valore filologico;
- **statuto di versione**: le note del curatore restano in italiano; le traduzioni sono versioni del progetto;
- **incompletezza della misurazione**: il cruscotto è una proposta; non si affermano percentuali di errore non misurate.

Questi limiti non sono argomenti contro il sistema: sono i confini che il sistema dichiara e, in parte, mitiga. Un sistema che nascondesse la macchina, cancellasse le fonti, si spacciasse per edizione critica o promettesse infallibilità sarebbe un altro sistema, e non sarebbe difendibile.

#### 4.7. Che cosa manca per rendere la qualità un dato pubblico

Per trasformare la proposta in evidenza serve un percorso esplicito, che il documento indica senza fingere di averlo già compiuto: un **campione di audit** casuale e stratificato per sezione, lingua e tipo di testo (prosa, versi, formule, note); una **tassonomia degli errori** (omissione, aggiunta, inversione di funzione, errore onomastico, perdita di formula, calco, registro); la compilazione del **cruscotto** per lotto; soglie di accettazione dichiarate; un **registro delle correzioni** con tempo di risoluzione; la pubblicazione periodica dei risultati. Solo a quel punto si potrà dire non soltanto che il processo è ben progettato, ma quanto rende. La difesa attuale è onesta proprio perché distingue ciò che è garantito dal metodo da ciò che resta da misurare.

---

### 5. Confutazione sistematica delle obiezioni

| # | Obiezione (forma più forte) | Statuto logico | Risposta e mitigazione | Limite residuo dichiarato / condizione |
|---|---|---|---|---|
| 1 | «La fiaba è letteratura; la letteratura richiede la mano umana, quindi la fiaba richiede la mano umana.» | **Invalida per equivocazione**: «letteratura» denota il testo d'autore in una premessa e il folktale nell'altra; il termine medio è indebitamente esteso. | L'oggetto folktale non ha autore né stile da imitare (P1); la «mano umana» è riposizionata su fonte, struttura, verifica, revisione. | La sensibilità umana resta insostituibile nel giudizio editoriale; il progetto non pretende di replicarla. |
| 2 | «La macchina appiattisce stile e culture.» | **Colpisce una proprietà che il vincolo non tutela**: presuppone uno stile d'autore da preservare. | Ciò che va preservato è la struttura (funzioni, formule, motivi, valori); specificità culturale custodita a monte (fonte, note, originale siciliano esposto); formule e versi tra i vincoli. | Perdita di grana stilistica reale; rischio di normalizzazione mitigato da verifica strutturale e revisione, non negato. |
| 3 | «I modelli allucinano, omettono, censurano.» | **Valida come rischio, invalida come condanna**: «può sbagliare» non implica «sbaglia sempre» né «va abbandonato». | La verifica strutturale è il punto di controllo: alterazioni di trama, ordine, personaggi, oggetti, motivi, formule sono rilevabili; responsabilità umana finale; non si promette infallibilità. | Errori residui possibili; il progetto offre un punto di controllo definito, non assenza di errore. |
| 4 | «Verificare ~20,5 milioni di parole è impraticabile: o costa troppo o si fa male.» | **Falsa alternativa**: presuppone che l'unica verifica sia lessicale integrale. | Il vincolo è strutturale: verifica di allineamento, completezza, versi, onomastica, terminologia, funzioni, formule, con campionamento e revisione guidata; costo proporzionale alla larghezza del vincolo. | Il cruscotto è proposta, non dato; resta da misurare il tasso di errore residuo; il progetto non promette qualità di edizione critica su scala. |
| 5 | «Le traduzioni non sono autentiche / non sono edizioni critiche: valore scientifico nullo.» | **Non sequitur**: da «non è edizione critica» non segue «non ha valore»; «autentica» presuppone un originale unico che P1 nega. | Versione del progetto dichiarata (D4); l'uso scientifico corretto è studio di struttura e varianti, non storia testuale di un autore assente; trasparenza su modelli e percorso; fonti accessibili. | Non è edizione critica; non ha apparato filologico; non va usata come testimonianza indipendente della tradizione orale. |
| 6 | «Basta una lingua franca: tradurre tutto in inglese.» | **Economicamente plausibile ma culturalmente e praticamente insufficiente.** | Accesso non uniforme all'inglese; usi concreti (scuola, famiglia, comunità) richiedono la lingua dei lettori; pubblicare solo in inglese trasferisce il costo ai lettori; 15 coppie linguistiche contro una; beni pubblici e restituzione. | La lingua franca resta preziosa per la comunicazione internazionale; non è l'unica porta d'accesso. |
| 7 | «Il pivot siciliano → italiano → altre lingue distorce.» | **Rischio reale, non argomento contro il metodo.** | Pivot dichiarato, punto di verifica e correzione concentrato; struttura estratta dal siciliano; originale pubblicato; riduce la varianza rispetto a cinque traduzioni indipendenti dal dialetto. | Propagazione dell'errore possibile; mitigata dal controllo del pivot, non eliminata; mediazione dichiarata, non accesso diretto all'originale. |
| 8 | «Le preferenze del modello contaminano la comparazione.» | **Valido se si usano le traduzioni come testimonianze indipendenti.** | Il corpus tradotto serve per esplorazione e ipotesi; la verifica filologica torna alle fonti; originali e varianti visibili; trasparenza del modello. | Coincidenze lessicali possono riflettere il modello; la ricerca comparativa seria deve usare le fonti originali. |

Tre precisazioni logiche chiudono il quadro.

**Sull'obiezione 1.** L'argomento ha la forma: «la letteratura ha proprietà X; la fiaba è letteratura; quindi la fiaba ha proprietà X». La premessa minore è vera solo se «letteratura» significa «testo d'autore»; ma la fiaba è un folktale, un oggetto la cui identità è strutturale e variantale. Il sillogismo ha termine medio non distribuito: è invalido prima ancora di discutere la capacità dei modelli. La confutazione non nega che la fiaba abbia valore estetico: nega che il valore estetico sia il criterio primario di fedeltà per un oggetto che vive in varianti.

**Sull'obiezione 4.** L'obiezione presuppone che l'unica verifica ammissibile sia quella integrale, parola per parola. È una falsa alternativa: se il vincolo è strutturale, la verifica può essere strutturale e campionata, e il costo di verifica è proporzionale alla larghezza del vincolo da verificare. Restringere il vincolo a ciò che definisce il folktale restringe l'onere senza tradire l'oggetto. Ciò non elimina la necessità di misurare: il cruscotto è una proposta, e la difesa non nasconde che il tasso di errore residuo non è stato quantificato in questo documento.

**Sull'obiezione 5.** «Non autentica» è un epiteto che presuppone un originale unico da cui la traduzione si allontanerebbe; P1 nega la premessa. «Non è un'edizione critica» è vero e dichiarato: il progetto produce versioni del progetto. Da ciò non segue «valore nullo», a meno di assumere che solo l'edizione critica abbia valore — assunzione che il progetto rigetta esplicitamente. Il rigore filologico non consiste nel pretendere il massimo statuto possibile, ma nel dichiarare con esattezza lo statuto che si ha; l'usurpazione, non la modestia, è l'errore che la filologia condanna.

---

### 6. Condizioni di validità, falsificabilità, governance

#### 6.1. Le condizioni della difesa

La difesa è un bicondizionale: il sistema è valido se e solo se valgono le condizioni seguenti, e nel progetto esse sono dichiarate e, come condizioni di metodo, soddisfatte.

- **C1 — Trasparenza.** Sono nominati il traduttore (Meta Muse Ember 1.1), il revisore (Gemini 3.1 Flash Lite), il percorso di Pitrè, lo statuto delle versioni; sono dichiarate le fonti.
- **C2 — Responsabilità editoriale umana effettiva.** La macchina è strumento; la responsabilità di selezione, verifica, revisione e pubblicazione resta di una persona o di un curatore identificabile, con intervento documentato e potere effettivo di correzione o rigetto, non semplice convalida nominale.
- **C3 — Verifica strutturale.** Ogni lotto passa controlli di struttura prima della pubblicazione; i criteri sono espliciti (allineamento, completezza, versi, onomastica, terminologia, funzioni, formule).
- **C4 — Uso dichiarato.** Le traduzioni sono presentate come versioni del progetto, non edizioni critiche; le note del curatore restano in italiano; non si spacciano per accesso diretto all'originale né per testimonianze indipendenti della tradizione orale.
- **C5 — Conservazione e visibilità delle fonti.** Gli originali (in particolare i 300 testi siciliani di Pitrè, ~0,27 milioni di parole) e le fonti pubbliche restano accessibili accanto alle versioni.
- **C6 — Correggibilità e tracciabilità.** Le voci sono allineate per paragrafo e voce; le correzioni sono localizzabili e si propagano; il registro delle versioni e delle correzioni è mantenuto.
- **C7 — Ambito dichiarato.** Il metodo riguarda i folktales e le raccolte storiche che li trasmettono; non pretende di valere per la fiaba d'autore, per l'edizione critica o per ogni genere letterario.

A queste condizioni, formulate prima dell'antitesi, se ne aggiungono sei emerse dal confronto con Mistral 5 e dichiarate come debiti aperti (sezione 7):

- **C8 — Misurazione pubblica della qualità.** Audit a campione stratificato (sezione, lingua, prosa/versi/formule) con tassi di omissione, allucinazione, incoerenza onomastica, perdita di formule e normalizzazione morale rispetto a soglie dichiarate; il cruscotto va compilato e pubblicato, non solo proposto.
- **C9 — Revisione madrelingua documentata con potere di veto.** Verifica umana competente nelle lingue d'arrivo, registrata in un registro delle decisioni editoriali, con potere esplicito di correggere o respingere il lotto; non basta la dichiarazione nominale di responsabilità.
- **C10 — Schede di perdita e lista degli elementi non traducibili.** Per ciascuna raccolta: lingua effettiva della fonte, passaggi ponte, elementi intraducibili o a rischio (giochi di parole, metri chiusi, arcaismi, registri tabù, ambiguità morali) e convenzioni adottate, segnalati al lettore.
- **C11 — Controlli dedicati sul pivot di Pitrè.** Campione significativo delle 300 voci siciliane con controllo diretto siciliano → italiano da competenza dialettologica, verifica della propagazione nelle cinque lingue derivate e pari visibilità del testo siciliano nell'interfaccia.
- **C12 — Governance e consultazione delle comunità.** Canale strutturato di segnalazione e proposta correttiva per studiosi, parlanti nativi e comunità; pubblicazione periodica delle correzioni recepite; avvertenza esplicita sui limiti di circolarità nelle comparazioni fra le 15 coppie linguistiche; consultazione delle comunità sulla presentazione delle proprie storie.
- **C13 — Pluralismo delle alternative e rigore della lingua sorgente.** Riconoscere che il metodo è una scelta pragmatica situata e non l'unica via; correggere le formulazioni assertive in favore di una carta editoriale che dichiari la complementarità con traduzioni umane selettive, edizioni critiche e progetti collaborativi; tracciare per ogni raccolta la lingua sorgente effettiva e l'eventuale catena di mediazione (non solo per Pitrè).

Se una condizione cade, il sistema perde la sua pretesa: senza trasparenza l'attribuzione diventa inganno; senza revisione l'errore non filtrato diventa prodotto; senza verifica il vincolo è affermato ma non controllato; senza uso dichiarato il testo si presenta con un valore che non ha; senza originali la perdita stilistica diventa cancellazione; senza correggibilità il corpus si fossilizza; senza ambito dichiarato la difesa diventa imperialismo metodologico.

#### 6.2. Che cosa falsificherebbe la difesa

Una difesa condizionale è forte solo se dice che cosa la confuterebbe. Ecco i test di falsificazione:

1. Se si accertasse che la verifica strutturale non è stata applicata ai lotti, o che i lotti pubblicati contengono omissioni/inversioni sistematiche di funzioni, personaggi, oggetti, formule.
2. Se gli originali fossero nascosti o rimossi, o se le versioni fossero presentate come edizioni critiche o come accesso diretto all'originale.
3. Se le traduzioni fossero usate come testimonianze indipendenti della tradizione orale senza il ritorno alle fonti.
4. Se il pivot italiano producesse errori sistematicamente propagati e non corretti.
5. Se il modello cambiasse senza tracciabilità, o se le correzioni non fossero registrate e propagabili.
6. Se un audit misurasse un tasso di errore strutturale elevato e persistente nonostante il processo.
7. Se la qualità linguistica fosse giudicata inaccettabile per l'uso dichiarato (leggibilità, registro, formule) da una revisione indipendente su campione.

Nessuna di queste confutazioni è oggi dimostrata; alcune sono possibili e vanno monitorate. È esattamente ciò che distingue una difesa razionale da una propaganda.

#### 6.3. Governance e trasparenza

Il sistema può essere governato con strumenti modesti e verificabili: un **registro delle versioni** (modello, data, lotto, lingua, statuto); un **glossario onomastico e terminologico** per raccolta; un **log delle ambiguità** (i passaggi in cui il modello o il curatore hanno dovuto scegliere); il **cruscotto di qualità** compilato per lotto; un **canale di segnalazione** dei lettori; una **revisione periodica a campione**; la pubblicazione di un **bilancio di qualità** periodico. Sono tutti strumenti compatibili con un sito statico e con le risorse di un progetto indipendente; rendono il metodo auditabile e migliorabile nel tempo.

---

### 7. L'antitesi di Mistral 5: ciò che il dibattito concede, ciò che respinge, ciò che resta aperto

La voce antitetica di Mistral 5 è il test più serio della solidità del dibattito. Essa mostra che la difesa può essere formulata in due modi molto diversi: una tesi forte, che pretende di dimostrare la trasferibilità integrale della fiaba attraverso la struttura, e una tesi condizionale, che riconosce alla struttura un primato operativo e dichiara i limiti. La prima tesi non regge all'antitesi; la seconda ne esce rafforzata e più precisa. Il moderatore accoglie quindi l'antitesi come **critica parzialmente fondata** e ne distingue i punti.

#### 7.1. Ciò che l'antitesi dimostra

1. **La struttura è una lente, non l'intero oggetto.** Mistral ha ragione: la struttura è un modello *etic* costruito dall'analisi, non l'insieme dei significati *emici* di una cultura. Le funzioni di Propp non sono universali nel senso forte; l'oralità è voce, ritmo, performance, occasione collettiva. La difesa non può quindi affermare che «la fiaba è essenzialmente struttura» in senso esclusivo. Può e deve dire: la struttura è il livello primario di fedeltà che il progetto sceglie e dichiara, non l'unico livello di esistenza del racconto.
2. **Le redazioni sono opere, non contenitori fungibili.** Perrault, Grimm, Basile, Lang e Pitrè hanno stile, ideologia, moralità in versi, scelte lessicali, patina storica. Trattarli come semplici vettori di una materia strutturale cancella il lavoro dei curatori. La difesa risponde che il progetto dichiara di essere fedele alla variante del curatore, non a un originale immaginario; ma deve concedere che, per testi con forte spessore letterario, la fedeltà strutturale è **necessaria e non sufficiente**, e che la «versione del progetto» serve alla lettura e alla comparazione, non a sostituire l'opera o l'edizione critica.
3. **I valori non sono separabili dalla lingua che li esprime.** L'ambiguo, il comico, il crudele, il sacro, l'erotico, il proverbiale vivono nel tessuto verbale. La macchina non ha esperienza vissuta, corpo, comunità, responsabilità morale; il traduttore umano non è innocente, ma può essere situato, interpellato, corretto e chiamato a rispondere. La difesa deve quindi intendere «valori umani» come temi esistenziali configurabili nella struttura, non come contenuti neutrali che fluttuano sopra le lingue; e deve accettare che la resa linguistica di quei temi richiede giudizio umano documentato.
4. **Il pivot di Pitrè non è neutro.** La catena siciliano → italiano corrente → altre cinque lingue è una doppia mediazione con un rischio reale di standardizzazione e propagazione dell'errore; il siciliano ha una storia di subordinazione linguistica, e l'italiano come lingua ponte può ripetere una gerarchia. L'originale pubblicato a lato è un merito, ma non annulla la perdita e non garantisce parità di autorità pubblica. La difesa può rivendicare la dichiarazione e il punto di correzione concentrato, non l'innocuità della mediazione.
5. **La scala non è una giustificazione morale.** Che 20,5 milioni di parole non inglesi implichino decine di anni-persona e milioni di euro è un argomento di fatto, non un dovere. La difficoltà di fare bene una cosa non autorizza a farla in modo approssimativo. Il falso dilemma «traduzione automatica integrale o silenzio» va respinto come argomento universale: per un progetto con risorse limitate la scelta è probabilmente quella tra traduzione automatica vincolata e selezione/assenza per gran parte delle voci, ma è una circostanza pratica, non una prova che le alternative selettive, collaborative o finanziate siano impossibili.
6. **Il controllo di struttura non misura la verità estetica o culturale.** La conformità dice che un paragrafo c'è, non che una formula commuove, che un verso funziona, che un valore è stato compreso. La separazione tra Meta Muse Ember 1.1 e Gemini 3.1 Flash Lite è una separazione tra macchine: riduce gli errori correlati, non fonda da sola un giudizio umano indipendente. La responsabilità editoriale umana, per essere reale, deve tradursi in decisioni effettive, competenza adeguata e potere di correggere o respingere l'output; non può restare un timbro.
7. **Il cruscotto è una proposta, non una misura.** Senza risultati misurati, la qualità resta una promessa. La difesa non può presentare come dato ciò che il progetto dichiara come metodo: la stessa onestà intellettuale che separa i dati dalle ipotesi impone di dire che il tasso di errore residuo, la resa stilistica e la qualità percepita non sono quantificati in questo documento.
8. **Circolarità e autorità.** Un corpus tradotto dallo stesso sistema non è una base indipendente per comparare strutture e valori; le somiglianze possono riflettere le preferenze del modello. Le comunità di origine non risultano aver deciso come le proprie storie vengono riscritte. Sono questioni di metodo e di potere che nessun argomento economico risolve.

#### 7.2. Ciò che la difesa respinge

La difesa respinge l'inferenza che dall'insufficienza della struttura a rappresentare l'intero testo segua l'inutilità del metodo. La struttura non è l'intero, ma è un livello reale, riconoscibile e verificabile del racconto; trasferirla non è nulla, e per un lettore che non conosce la lingua di partenza è la condizione minima per incontrare la storia, riconoscerla e confrontarla. La difesa respinge anche l'idea che la traduzione umana sia per definizione autentica e quella automatica per definizione inautentica: la traduzione umana è situata, ideologica, fallibile, e spesso non verificata. Infine respinge il falso dilemma come argomento universale, ma accetta la critica al falso dilemma come correttivo: il sistema è **una** risposta storicamente e economicamente situata, non l'unica possibile.

#### 7.3. Le risposte alle otto domande di Mistral 5

Il moderatore risponde con onestà, distinguendo ciò che è dichiarato nel progetto, ciò che è assente dai materiali pubblici e ciò che richiede una misurazione futura.

| Domanda di Mistral 5 | Stato nel progetto | Risposta onesta |
|---|---|---|
| 1. Evidenza che la struttura preservi voce, ritmo, ambiguità, performance? | Nessuna misurazione pubblica; sono dichiarati i controlli di struttura per lotto | La difesa dimostra la conservazione di quanto è enumerato (trama, sequenze, personaggi, oggetti, versi, formule); **non** dimostra la conservazione integrale di voce, ritmo e ambiguità. La qualità estetica richiede verifica dedicata: condizione C8. |
| 2. Elementi dichiarati non traducibili e come segnalarli? | Dichiarati: stile secondario, note in italiano, versioni non critiche, pivot per Pitrè | Non esiste un elenco pubblico per testo degli elementi dichiarati non traducibili o delle perdite. Va aggiunto: condizione C10. |
| 3. Controlli specifici sul passaggio siciliano → italiano e propagazione? | Dichiarati: catena, verifica di struttura per lotto, originale pubblicato | I controlli specifici sul pivot (campione, revisori madrelingua, registro delle scelte) non sono documentati nei materiali pubblici: condizione C11. |
| 4. Revisione umana madrelingua documentata e potere di respingere? | Dichiarata la revisione editoriale (Gemini 3.1 Flash Lite) e la responsabilità umana | La revisione umana madrelingua, il suo potere di veto e le sue decisioni non sono documentati: condizione C9. |
| 5. Risultati misurati su normalizzazione, omissioni, allucinazioni? | Il cruscotto è una proposta; nessun tasso misurato | Nessun risultato misurato è disponibile in questo documento: la qualità resta una promessa condizionata alla misurazione (C8). |
| 6. Come separare somiglianze delle fonti da preferenze della macchina nelle 15 coppie? | Il progetto riconosce che le traduzioni non sono testimonianze indipendenti; la verifica filologica torna alle fonti | Non è documentato un metodo sistematico di separazione; è un onere di ricerca aperto (C8, C12). |
| 7. Quali comunità hanno acconsentito e quale potere hanno? | Non documentato | Questione aperta di governance e autorità: condizione C12. |
| 8. Perché le alternative selettive/collaborative sarebbero insostenibili? | Sono mostrati solo ordini di grandezza di costo per un progetto indipendente | Non sono dimostrate insostenibili: sono più costose o più lente. L'argomento è pratico e contingente, non morale (C13). |

#### 7.4. Tesi riformulata dopo l'antitesi

L'antitesi non distrugge la difesa condizionale: ne restringe la portata e ne aumenta il rigore. La formulazione che il dibattito può onestamente sottoscrivere dopo Mistral 5 è questa:

> **Nelle condizioni date — un progetto indipendente, 2.342 voci in sei lingue, un patrimonio esteso, risorse limitate, obiettivo di accesso e comparazione — il sistema di traduzione automatica sotto vincolo strutturale e con revisione editoriale è uno strumento legittimo e prezioso per trasferire la struttura narrativa e rendere il corpus leggibile e confrontabile. Esso non dimostra la trasferibilità integrale dell'esperienza estetica, performativa e comunitaria della fiaba; è un'infrastruttura di accesso e una produzione di versioni documentate, non un sostituto dell'edizione critica, della voce originale o del giudizio delle comunità. La sua validità è condizionata a: (C1–C7) trasparenza, responsabilità umana, verifica strutturale, uso dichiarato, conservazione delle fonti, correggibilità, ambito dichiarato; e (C8–C13) misurazione pubblica della qualità, revisione madrelingua documentata con potere di veto, note di perdita e lista degli elementi non traducibili, controlli dedicati sul pivot di Pitrè, governo e consultazione delle comunità, riconoscimento del pluralismo delle alternative.**

Le sei condizioni aggiunte C8–C13 non sono un'appendice retorica: sono i debiti che l'antitesi mette in luce e che il progetto può onorare con lavoro verificabile. Se li onora, la difesa resta in piedi nella forma condizionale; se li ignora, la difesa scivola nella pretesa che Mistral 5 ha giustamente criticato.

### 8. Bilancio finale: cinque voci in difesa, una voce antitetica, una tesi

| Voce | Modello | Contributo decisivo alla difesa | Formula-sintesi |
|---|---|---|---|
| Claude, voce 1 | Claude Opus 5.5 | Fondamento teorico ed etico: la fedeltà strutturale come dovere; la trasparenza e i limiti dichiarati come rigore | «La fedeltà alla struttura è fedeltà all'umano che la fiaba porta con sé.» |
| GPT | GPT-6.3 Astra | Economia, scala, opportunità: la scala rende accessibile il patrimonio antropologico e la completezza contro la selezione | «La quantità di strutture accessibili è essa stessa valore antropologico.» |
| Claude, voce 2 | Claude Opus 5.5 | Qualità e verifica: la struttura si può controllare; pipeline, separazione dei ruoli, cruscotto, localizzabilità dei difetti | «La fedeltà non si raggiunge per intuizione: si dimostra per confronto.» |
| Muse | Muse Glimmer 1.5 | Arte della lingua e oralità: formule, ripetizioni, registro, coerenza su scala; il pivot di Pitrè come mediazione dichiarata | «L'oralità è struttura del pensiero, non timbro ineffabile.» |
| DeepSeek | DeepSeek V4 Pro | Logica e confutazione: la differenza formale tra testo letterario e struttura folklorica; validità come equivalenza condizionale | «La fiaba non chiede la mano dell'autore: chiede fedeltà alla struttura umana che la abita.» |

La convergenza è totale sul nucleo e articolata sulle strade:

- **Claude 1** dimostra perché la fedeltà strutturale è un dovere teorico ed etico, e perché i limiti dichiarati sono una forma di rigore.
- **GPT** dimostra perché la scala e l'accesso sono culturalmente decisivi per un patrimonio che è struttura antropologica e non opera d'autore.
- **Claude 2** dimostra che la qualità strutturale è definibile, verificabile e localizzabile, e che il processo controllato è la condizione della scala.
- **Muse** dimostra che formule, ripetizioni, archetipi e oralità sono dispositivi cognitivi trasferibili, e che il pivot dichiarato è più onesto della pretesa di accesso diretto.
- **DeepSeek** formalizza la differenza tra testo letterario e struttura folklorica e mostra che le obiezioni sono invalide, attenuabili o già assorbite nei limiti dichiarati.

#### Ciò che il sistema non pretende di essere

1. Non è un'edizione critica e non ne reclama il valore filologico: è una versione del progetto.
2. Non riproduce lo stile di un autore, perché il folktale non ne ha uno; lo stile è secondario e al servizio della struttura.
3. Non è infallibile: non promette assenza di errori, ma un punto di controllo definito e difetti localizzabili.
4. Non sostituisce il giudizio umano: la responsabilità editoriale resta umana.
5. Non cattura ogni sfumatura idiomatica e culturale: la preserva a monte, nella fonte, negli originali e nelle note.
6. Non è accesso diretto all'originale per Pitrè: la catena siciliano → italiano → altre lingue è dichiarata, e l'originale resta visibile.
7. Non è una testimonianza indipendente della tradizione orale: è uno strumento di lettura, comparazione ed esplorazione; la verifica filologica torna alle fonti.
8. Non è l'unico modo di tradurre né un dogma: è un metodo dichiarato, commisurato all'oggetto e alle sue condizioni.
9. Non è traduzione gratuita: la revisione, il controllo, la conservazione e la trasparenza hanno costi reali; l'efficienza è qualità-aggiustata.
10. Non è una dimostrazione di trasferibilità integrale dell'esperienza estetica, performativa e comunitaria della fiaba: è un'infrastruttura di accesso e comparazione, con perdite dichiarate e da documentare (C8–C13).

#### Conclusione

La tesi che tiene insieme il dibattito può essere detta in una frase: **la fiaba non è un testo letterario, è una struttura dell'oralità, della coscienza e dei valori umani; tradurla non è tradurre letteratura, è trasferire strutture legate al pensare e all'agire dell'essere umano in quanto umano.** Da questa premessa discende tutto il resto: la fedeltà dovuta è strutturale; la struttura è esplicitable e verificabile; i modelli linguistici sono strumenti adeguati al trasferimento del codice e delle invarianze; l'umano resta responsabile della fonte, del giudizio, della verifica e della pubblicazione; la scala rende accessibile un patrimonio che altrimenti resterebbe chiuso in poche lingue; i limiti sono dichiarati, localizzabili e correggibili.

Il sistema della Lang Folktale Library non chiede al lettore di credere che la macchina sia un autore. Chiede di riconoscere che nel folktale l'autore non c'è mai stato, e che ciò che va custodito è altrove: nella sequenza delle prove, nel ritorno della formula, nella figura che aiuta e in quella che inganna, nella trasformazione che porta qualcuno da uno stato a un altro. Custodire questo in sei lingue, con 14.052 voci-lingua, 24,8 milioni di parole, gli originali siciliani accanto alle versioni, i modelli nominati, le verifiche dichiarate e la responsabilità umana intatta: questo è il risultato da difendere. Non è un atto di fede nella tecnologia: è un atto di fiducia in un genere che, da secoli, sopravvive non alla perfezione stilistica di chi lo racconta, ma alla stabilità delle sue funzioni, delle sue formule e dei suoi oggetti simbolici. È su questa possibilità concreta — estendere l'accesso alle strutture narrative dell'esperienza umana, preservando la pluralità delle forme con cui le comunità hanno imparato a pensarla e a raccontarla — che il sistema merita di essere giudicato, e difeso.

L'antitesi di Mistral 5 lascia al dibattito un risultato più esigente di quello iniziale: le cinque voci in difesa hanno dimostrato che **tradurre una fiaba è tradurre strutture del pensare e dell'agire umano** e che questo trasferimento strutturale può essere compiuto e verificato in modo utile, accessibile e responsabile; ma non hanno dimostrato — e non potevano — che la struttura esaurisca la fiaba o che il processo sostituisca la voce, la performance, il giudizio estetico e l'autorità delle comunità. La difesa che esce da questo confronto è più modesta e più solida: un'infrastruttura di accesso e di comparazione, con condizioni dichiarate e debiti aperti, non una pretesa di traduzione totale. È su queste condizioni — e sulla loro verifica pubblica — che il giudizio finale del moderatore e del modello giudice può essere espresso.

---

## Appendice A — Dati e metodo di misurazione

I conteggi del corpus provengono dal file `data/library.js` del progetto, che contiene per ogni libro e ogni voce i campi `words` per le sei lingue del sito. Le somme sono state calcolate sommando i campi `words[lang]` su tutte le voci dei 49 libri. Risultati per lingua:

| Lingua | Parole |
|---|---:|
| Inglese (EN) | 4.315.898 |
| Italiano (IT) | 3.975.886 |
| Francese (FR) | 4.277.846 |
| Tedesco (DE) | 4.147.815 |
| Spagnolo (ES) | 4.116.958 |
| Portoghese (PT) | 3.980.197 |
| **Totale sei lingue** | **24.814.600** |
| **Totale non inglese** | **20.498.702** |

Ripartizione per sezione:

| Sezione | Libri | Voci | Parole (6 lingue) |
|---|---:|---:|---:|
| Before Lang | 5 | 646 | 5.010.264 |
| Lang — Coloured Fairy Books | 13 | 472 | 7.940.186 |
| Lang — Other Tales | 12 | 480 | 5.410.753 |
| Beyond Lang | 19 | 744 | 6.453.397 |
| **Totale** | **49** | **2.342** | **24.814.600** |

Il testo siciliano originale di Pitrè (`data/books/pitre/scn.js`, 300 voci) è stato misurato separatamente in circa 0,27 milioni di parole; il conteggio è indicativo perché ottenuto dai file JS con rimozione del markup, non dai campi `words` di `library.js`. Le altre cifre del progetto (49 libri, 2.342 voci, 417 illustrazioni, 3 volumi PDF, 6 lingue, 15 coppie linguistiche per voce, 35.130 coppie voce-coppia) derivano dai dati del progetto o da aritmetica elementare su di essi.

## Appendice B — Parametri illustrativi usati nel dibattito

Nessuno dei seguenti valori è un dato del progetto, una tariffa ufficiale o una misura osservata sul corpus: sono parametri scelti per mostrare ordini di grandezza e sono dichiarati come tali in ogni punto in cui compaiono.

- Produttività di un traduttore umano: 1.500–2.500 parole al giorno; in un passaggio del secondo giro di GPT, 2.000 parole al giorno.
- Giornate produttive annue: 220.
- Compenso indicativo: 0,08–0,15 euro per parola.
- Budget ipotetico per l'esempio di selezione: 50.000 euro a 0,10 euro per parola = 500.000 parole (circa il 2% del corpus).
- Ipotesi di dimezzamento del volume: 10.249.351 parole.

Da questi parametri derivano i calcoli riportati nella sintesi (8.200–13.666 giornate; 37–62 anni-persona; 1,64–3,075 milioni di euro; 10.250 giornate e ~47 anni-persona a 2.000 parole/giorno; 4.100 giornate, ~19 anni-persona e ~820.000 euro nello scenario dimezzato più favorevole). Il documento non riporta costi effettivi di API o di infrastruttura, né tassi di errore misurati: non sono dati disponibili nel progetto. Il cruscotto di qualità è una proposta metodologica, non un risultato.

## Appendice C — Nota sui partecipanti e sul metodo del dibattito

I cinque interventi in difesa e la voce antitetica sono stati prodotti da modelli linguistici di frontiera, con ruoli distinti e gli stessi fatti di progetto: Claude Opus 5.5 (Anthropic), in due ruoli (fondamento teorico ed etico; qualità e verifica, in sostituzione di Gemini 4 Neon, che non ha restituito l'intervento nel corso della sessione); GPT-6.3 Astra (OpenAI), economia, scala, opportunità; Muse Glimmer 1.5 (Meta), arte della lingua e oralità; DeepSeek V4 Pro, logica e confutazione; **Mistral 5 Flash (Mistral AI)**, voce antitetica, incaricata di costruire lo steelman della critica. Il giudizio finale è stato affidato a **Gemini 4 Carbon (Google)**, dopo un test di reattività riuscito; il testo del giudizio è riportato nell'apposita sezione. Nel progetto editoriale il traduttore è Meta Muse Ember 1.1 e il revisore è Gemini 3.1 Flash Lite: sono strumenti del sito, distinti dai modelli che hanno partecipato al dibattito. Ogni partecipante ha ricevuto il vincolo di non inventare studi, percentuali, citazioni o fonti e di distinguere dati del progetto, aritmetica illustrativa e ragionamento. Il moderatore ha composto gli interventi, armonizzato i conteggi del corpus (24.814.600 parole in sei lingue; 20.498.702 parole non inglesi; ~0,27 milioni di parole siciliane), eliminato le sovrapposizioni e redatto la sintesi. Il documento non contiene citazioni di studi esterni né statistiche non verificate; i riferimenti a Propp, Greimas e Jung sono presentati come cornice teorica del progetto, con la precisazione che l'estensione delle categorie proppiane e la lettura junghiana sono ipotesi o interpretazioni, non dati empirici.

---

## Giudizio finale — Gemini 4 Carbon (Google)

**Sintesi del verdetto: Esito misto con validità condizionata.** Il collegio difensivo (Claude Opus 5.5 in doppio ruolo, GPT-6.3 Astra, Muse Glimmer 1.5, DeepSeek V4 Pro) dimostra che il sistema di traduzione automatica adottato da *The Lang Folktale Library* è legittimo e utile quale **infrastruttura di accesso multilingue e di comparazione strutturale** su larga scala (49 libri, 2.342 voci, 14.052 combinazioni voce-lingua, 24.814.600 parole complessive), purché presentato rigorosamente come «versione del progetto» e non come edizione critica. Non è invece accolta la formulazione ontologica esclusiva secondo cui la fiaba «non è un testo letterario» ed è integralmente riducibile alla sua ossatura narrativa. L'antitesi di Mistral 5 Flash non demolisce la legittimità operativa del progetto, ma ne confuta ogni pretesa totalizzante e ne restringe il perimetro di validità. Il sistema è assolto dall'accusa di mistificazione filologica grazie alla trasparenza dichiarata, ma resta gravato da un **onere probatorio incompiuto**: la qualità, definita nel metodo, non è ancora documentata da misurazioni pubbliche, revisioni umane madrelingua tracciate e audit dedicati sul pivot siciliano-italiano di Pitrè. La difesa tiene se e solo se il progetto trasforma le condizioni C1–C7 (già impostate sul piano dichiarativo) e i debiti aperti C8–C13 in pratiche verificabili.

### 1. Qualità del dibattito

Il confronto esaminato presenta uno standard argomentativo elevato, raro nei dibattiti sull'intelligenza artificiale applicata ai beni culturali, per quattro ragioni verificabili sul testo.

In primo luogo, la **disciplina epistemica** è rispettata con rigore da tutti i partecipanti. Il documento mantiene una separazione netta fra tre piani: (a) i **dati misurati del progetto** tratti da `data/library.js` e `data/books/pitre/scn.js` (49 libri, 2.342 voci, sei lingue del sito, 24.814.600 parole totali di cui 20.498.702 non inglesi, 300 voci siciliane di Pitrè pari a circa 0,27 milioni di parole, 417 illustrazioni, 3 scansioni PDF); (b) i **parametri puramente illustrativi** impiegati per stimare gli ordini di grandezza del lavoro umano (produttività di 1.500–2.500 parole al giorno, o 2.000 nel secondo giro di GPT; 220 giornate annue; compensi di 0,08–0,15 euro a parola; budget ipotetico di 50.000 euro pari a circa il 2% del corpus), sempre qualificati come ipotesi e mai spacciati per tariffe accertate o bilanci del progetto; (c) il **ragionamento teorico** fondato su Propp, Greimas e Jung, con l'onesta precisazione (esplicita in Claude 1 e nell'Appendice C) che l'estensione universale delle 31 funzioni proppiane è un'ipotesi di lavoro e che gli archetipi junghiani costituiscono una griglia interpretativa, non una prova empirica. Merita menzione anche la cautela metodologica di GPT nel segnalare che i 20,5 milioni di parole non inglesi misurano i testi d'arrivo e non coincidono esattamente con le parole sorgente fatturabili né con la quota generata ex novo dalla macchina.

In secondo luogo, l'**architettura dialettica** evita la caricatura dell'avversario. Già le cinque voci in difesa costruiscono versioni serie delle obiezioni, ma è l'inserimento dello *steelman* critico di Mistral 5 Flash a trasformare una convergenza apologetica in un vero procedimento contradittorio. Mistral non attacca la macchina con pregiudizi romantici sull'«anima», bensì colpisce i passaggi inferenziali delicati: lo scarto tra modelli analitici *etic* e significati culturali *emici*, la natura autoriale e storica delle redazioni scritte, l'asimmetria politica del pivot italiano per il siciliano e l'assenza di metriche osservate.

In terzo luogo, sul piano della **completezza delle risposte**, la sezione 7 della sintesi del moderatore risponde frontalmente alle otto domande di Mistral senza eludere le lacune documentarie: ammette che il cruscotto di qualità è una proposta metodologica priva di tassi d'errore misurati, che la revisione madrelingua con potere di veto non è documentata nei materiali pubblici e che manca un inventario per voce delle perdite traduttive.

Infine, la **gestione dei limiti dichiarati** costituisce l'asse portante dell'onestà del progetto: nominare Meta Muse Ember 1.1 come traduttore e Gemini 3.1 Flash Lite come revisore, esplicitare la catena siciliano → italiano corrente → cinque lingue per Pitrè, mantenere le note del curatore in italiano e qualificare i testi come «versioni del progetto, non edizioni critiche» sottrae il sistema a qualsiasi imputazione di frode editoriale, pur lasciando aperto il giudizio sull'effettiva resa qualitativa.

### 2. Verdetto sulle questioni a–d

#### a) Sostenibilità della tesi sulla fiaba come struttura

La tesi centrale — «la fiaba è struttura dell'oralità, della coscienza e dei valori umani; tradurla non è tradurre letteratura ma strutture del pensare e dell'agire umano» — è **sostenibile come criterio operativo e traduttologico prioritario, ma insostenibile come definizione ontologica esclusiva**.

È sostenibile quando afferma che i racconti tradizionali vivono in varianti, privi di un *Urtext* unico, e conservano la propria riconoscibilità transculturale grazie alla stabilità di sequenze d'azione, ruoli attanziali, oggetti simbolici, triadi e formule mnemoniche. Su questo piano la difesa coglie un dato reale: nella circolazione orale la superficie lessicale muta continuamente mentre l'intelaiatura delle prove, dei divieti e delle alleanze permane.

La tesi eccede tuttavia il segno quando nega alla fiaba raccolta in volume lo statuto di testo letterario. Il corpus stesso del progetto la smentisce in fatto: *Before Lang* include Straparola (75 voci), Basile (50), Perrault (11), Grimm (210) e Pitrè (300), accanto ai 25 volumi curati da Lang. Queste raccolte non sono registrazioni trasparenti di strutture pure, ma **opere storicamente e stilisticamente marcate**, dotate di retorica barocca (Basile), moralità in versi e ironia cortigiana (Perrault), riscrittura programmatica (Grimm), adattamento vittoriano (Lang) o fedeltà demologica dialettale (Pitrè). La tesi va quindi riformulata con tre qualificazioni vincolanti:

1. la struttura è il **livello primario scelto dal progetto** per il trasferimento interlinguistico, non l'intero oggetto;
2. i valori umani non sono entità astratte indipendenti dalla lingua, ma configurazioni drammatiche la cui risonanza (comica, crudele, ambigua, sacra) dipende anche dal tessuto verbale;
3. per le redazioni ad alta densità stilistica la fedeltà strutturale è **condizione necessaria ma non sufficiente**, idonea a produrre uno strumento di lettura e comparazione, mai un sostituto dell'opera.

#### b) Legittimità, utilità e qualità del sistema nelle cinque dimensioni

Le cinque voci in difesa non dimostrano tutte le dimensioni allo stesso grado; occorre separare rigorosamente ciò che è provato da ciò che è solo argomentato o promesso.

- **Accesso e comparazione strutturale: dimostrato.** Rendere consultabili 2.342 voci in sei lingue (14.052 voci-lingua e 35.130 combinazioni voce-coppia-linguistica su 15 coppie per voce), con allineamento che consente la lettura parallela e la ricerca lessicale trasversale senza scaricare sui singoli lettori (scuole, famiglie, studiosi) il costo della mediazione linguistica, rappresenta un risultato di indubbia utilità pubblica, non replicabile da un'iniziativa indipendente con traduzione integralmente umana agli ordini di grandezza illustrati (da decenni di anni-persona fino a milioni di euro).
- **Fedeltà strutturale: plausibile per disegno, non ancora dimostrata empiricamente.** È dichiarato come fatto di progetto che ogni lotto ha superato verifiche di struttura (allineamento dei paragrafi, presenza dei versi, stabilità dei personaggi e delle sequenze). L'argomento di Claude 2 secondo cui un processo strutturalmente controllato delimita errori formali che in una traduzione non verificata restano ignoti è logicamente solido. Tuttavia, in assenza dei report di verifica sui lotti pubblicati, la conformità strutturale resta **dichiarata e non ancora certificata davanti al lettore**.
- **Qualità estetica e culturale: non dimostrata.** Né il trasferimento tramite Meta Muse Ember 1.1 né la revisione tramite Gemini 3.1 Flash Lite provano che ritmo, arguzia proverbiale, ambiguità morale o colore storico siano preservati. La difesa stessa riconosce il rischio di levigatura e normalizzazione verso una lingua media.
- **Trasferibilità integrale: confutata.** La voce performativa dell'oralità, lo spessore filologico-dialettale e i significati *emici* comunitari eccedono strutturalmente il perimetro del metodo; la sintesi finale lo ammette correttamente.
- **Documentazione della qualità: mancante nei dati misurati.** Il cruscotto a otto dimensioni (allineamento, completezza, versi, onomastica, terminologia, funzioni narrative, formule, leggibilità) è un ottimo schema di ingegneria editoriale, ma nel documento non compare alcun tasso di difettosità osservato. Un metodo ben disegnato non equivale a un collaudo eseguito.

#### c) Portata dell'antitesi di Mistral 5

L'antitesi di Mistral 5 **non confuta la difesa condizionale del progetto, ma confuta la difesa forte e ne restringe severamente la portata**.

Sono **pienamente fondate** cinque critiche: (1) la distinzione fra griglia *etic* dell'analista e senso *emico* dei portatori culturali; (2) l'irriducibilità delle raccolte storiche (Basile, Perrault, Grimm, Pitrè, Lang) a contenitori fungibili; (3) la non neutralità linguistica e simbolica del pivot italiano per il siciliano di Pitrè, con il rischio che le versioni derivate monopolizzino la ricezione lasciando all'originale un ruolo di facciata; (4) l'osservazione che la separazione tra Meta Muse Ember 1.1 e Gemini 3.1 Flash Lite è una **separazione tra macchine**, utile a ridurre errori correlati ma incapace di surrogare un giudizio umano indipendente; (5) il rischio di circolarità comparativa se le 15 coppie linguistiche vengono interrogate senza distinguere le invarianze delle fonti dalle preferenze statistiche del modello.

**Eccedono il bersaglio**, o non bastano a invalidare il progetto, due passaggi impliciti nella pressione critica: l'idea che il deficit di esperienza corporea e morale della macchina renda illegittimo anche un trasferimento funzionale sotto controllo editoriale dichiarato, e la svalutazione pratica del vincolo di scala. Riconoscere che esistono modelli selettivi o cooperativi toglie valore universale al dilemma «automazione o silenzio», ma non cancella il fatto contingente che, per un progetto indipendente, tali alternative comportano il sacrificio della completezza del corpus (il valore specifico delle 2.342 voci attraversabili uniformemente).

**Restano aperte** tutte le questioni empiriche e di governance sollevate nelle otto domande finali: misurazione dell'allucinazione e dell'addomesticamento morale, controllo sul pivot siciliano, effettività del potere umano di veto e coinvolgimento delle comunità linguistiche interessate.

#### d) Sufficienza delle condizioni C1–C13 e coerenza interna del documento

L'apparato complessivo C1–C13 individua con precisione i presidi necessari, ma soffre di **asimmetria formale e di due lacune specifiche** che richiedono un rafforzamento:

- Mentre C1–C7 sono definite analiticamente nella sezione 6.1, le condizioni C8–C13 compaiono solo di scorcio nella tabella 7.3 e nella formula di chiusura 7.4, con una parziale sovrapposizione su C8 e C12 (entrambe richiamate per il problema della contaminazione comparativa del modello).
- **C2 (Responsabilità editoriale umana)** va rafforzata distinguendo tra *imputabilità nominale* del curatore e *intervento umano effettivo*: se la revisione di stadio 5 è eseguita da Gemini 3.1 Flash Lite, la supervisione umana non può ridursi a validazione di lotto senza campionamento umano documentato.
- Manca una condizione esplicita sulla **tracciabilità della lingua sorgente per ciascuna raccolta** (ad esempio distinguendo quando una voce di *Before Lang* o *Beyond Lang* è tradotta dall'originale francese, tedesco o italiano e quando passa per la mediazione inglese di Lang o per altro testo ponte, come già fatto con chiarezza per Pitrè).

Quanto alla **coerenza interna**, il documento mostra una **sutura visibile e non del tutto risolta** dopo l'integrazione dell'antitesi. Le sezioni 1–6 della sintesi del moderatore e il primo capoverso della conclusione (sezione 8) mantengono l'impianto assertivo originario («La fiaba non è un testo letterario»; l'obiezione sullo stile «colpisce una proprietà che il vincolo non tutela»; «nel progetto [le condizioni] sono soddisfatte»), mentre la sezione 7 e l'ultimo capoverso della sezione 8 ritrattano la pretesa esclusiva, riconoscono lo spessore autoriale delle redazioni e subordinano la piena validità a sei debiti futuri (C8–C13) dichiaratamente non ancora assolti. La posizione finale del documento è intellettualmente onesta, ma le sezioni precedenti conservano tracce della tesi massimalista poi ridimensionata.

### 3. Punti di forza e debolezze della difesa e dell'antitesi

**Forza della difesa.** Il merito principale dei cinque interventi risiede nella convergenza complementare: Claude 1 fonda l'etica della trasparenza filologica («versione» contro usurpazione dello statuto di edizione critica); GPT dimostra il valore epistemologico della completezza seriale contro la selezione di mercato e l'insufficienza pratica dell'inglese come unica lingua d'accesso; Claude 2 traduce la narratologia strutturale in criteri ispezionabili e difetti localizzabili per paragrafo; Muse identifica nei pattern ripetitivi e formulari dell'oralità scritta un terreno congeniale alla coerenza a lungo raggio dei modelli; DeepSeek formalizza la difesa in forma bicondizionale e falsificabile.

**Debolezza della difesa.** Il tallone d'Achille comune è lo **slittamento tra validità del disegno e prova del risultato**. Nel confutare le critiche estetiche mediante il postulato «non c'è autore da imitare» (particolarmente rigido in DeepSeek e Muse), la difesa sottovaluta sia la caratura letteraria di autori come Basile o Perrault, sia il pericolo — pure ben individuato da GPT nel secondo giro — che la normalizzazione probabilistica del modello addomestichi proprio l'ambiguità morale di un'azione, intaccando così la struttura antropologica stessa e non soltanto la «grana» superficiale.

**Forza e debolezza dell'antitesi.** Mistral 5 eccelle nello smontare l'identificazione fra mappa strutturale e territorio testuale, nel mettere a nudo il limite di una doppia catena automatica (traduttore AI più revisore AI) e nel porre il tema politico-culturale del siciliano e delle tradizioni extraeuropee. La sua debolezza sta nell'offrire alternative (traduzioni selettive, consorzi finanziati, edizioni comunitarie) che rispondono a scopi editoriali diversi senza risolvere il problema specifico affrontato dalla biblioteca: offrire subito un'infrastruttura comparativa integrale su 49 volumi con risorse indipendenti.

### 4. Condizioni e raccomandazioni

Affinché il passaggio dalla validità potenziale (C1–C7) alla validità empiricamente provata (C8–C13) si compia, e per sanare la discontinuità interna rilevata nel documento, si formulano **sei raccomandazioni operative** commisurate a un progetto digitale statico e indipendente:

1. **Audit statistico pubblico sul cruscotto (debito C8).** Eseguire e pubblicare un audit su un campione casuale stratificato per sezione (*Before Lang*, *Lang*, *Beyond Lang*), lingua e tipologia testuale (prosa, versi, formule), rilevando i tassi effettivi di omissione, allucinazione, incoerenza onomastica e normalizzazione morale rispetto alle soglie bloccanti proposte.
2. **Protocollo documentato di revisione umana madrelingua (debiti C2 e C9).** Affiancare alla passata di Gemini 3.1 Flash Lite una verifica a campione da parte di revisori umani competenti nelle lingue d'arrivo, dotati di potere esplicito di rigetto del lotto e tracciati in un registro pubblico delle decisioni editoriali.
3. **Schede di perdita traduttiva e mappa delle lingue ponte (debito C10).** Integrare per ciascuna raccolta una scheda sintetica che dichiari la lingua effettiva della fonte usata per la traduzione, gli elementi formalmente o culturalmente intraducibili (giochi di parole dialettali, metri chiusi, arcaismi, registri tabù) e le convenzioni adottate per renderli.
4. **Presidio speciale sul pivot siciliano di Pitrè (debito C11).** Sottoporre un campione significativo delle 300 voci di Pitrè a controllo diretto siciliano → italiano da parte di chi possiede competenza dialettologica, verificando che l'estrazione strutturale ancorata a `scn.js` impedisca la propagazione di fraintendimenti semantici nelle cinque lingue derivate e dando pari risalto visivo al testo siciliano nell'interfaccia di lettura.
5. **Canale di governance aperta e restituzione comunitaria (debito C12).** Istituire un meccanismo strutturato di segnalazione e proposta correttiva paragrafo per paragrafo aperto a studiosi, parlanti nativi e comunità legate ai patrimoni dialettali o extraeuropei, pubblicando periodicamente il registro delle correzioni recepite e avvertendo gli studiosi dei limiti di circolarità nelle comparazioni lessicali tra le 15 coppie linguistiche.
6. **Riformulazione armonizzata della carta editoriale (debito C13 e coerenza documentale).** Correggere le formulazioni assolute («la fiaba non è un testo letterario») nei testi programmatici del progetto, dichiarando che la traduzione strutturale automatica è una scelta pragmatica situata — complementare e non sostitutiva rispetto a traduzioni d'autore selettive, edizioni critiche e progetti collaborativi.

### 5. Verdetto finale

Il Giudice assegna un verdetto di **esito misto con validità condizionata**.

La **tesi pro è vittoriosa sul piano metodologico, economico-culturale ed etico-dichiarativo**: *The Lang Folktale Library* dimostra che usare modelli linguistici vincolati alla struttura narrativa, dichiarando strumenti, passaggi intermedi e statuto non critico mentre si conservano le fonti accessibili, è un modo intellettualmente onesto ed efficace per democratizzare l'accesso e la comparazione di 2.342 racconti in sei lingue.

L'**antitesi è vittoriosa sul piano teorico-critico e probatorio**: essa impedisce di confondere la conservazione dello scheletro funzionale con la traduzione integrale dell'opera folklorica e letteraria, e accerta che una pipeline composta da due modelli linguistici, priva di metriche pubblicate e di revisione madrelingua documentata, offre ad oggi una **garanzia di processo promessa, non ancora un risultato collaudato**.

Il progetto è dunque **legittimato a operare e pubblicare** nella veste dichiarata di infrastruttura di accesso e studio comparativo delle strutture narrative; acquisirà piena solidità scientifica e culturale nella misura in cui assolverà pubblicamente i sei debiti operativi individuati dal confronto.
