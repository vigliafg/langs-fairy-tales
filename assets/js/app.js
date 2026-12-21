(function () {
  "use strict";

  var LIB = window.TALES_LIBRARY;
  var view = document.getElementById("view");
  var viewer = document.getElementById("viewer");
  var sidebarBooks = document.getElementById("sidebarBooks");
  var sidebar = document.getElementById("sidebar");
  var searchInput = document.getElementById("taleSearch");
  var sidebarNav = document.getElementById("sidebarNav");
  var contentsToggle = document.getElementById("contentsToggle");
  var scrim = document.getElementById("scrim");
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightboxImg");
  var lightboxCaption = document.getElementById("lightboxCaption");
  var lastFocus = null;
  var loadPromises = {};
  var lightboxCloseTimer = null;
  var presSpy = null;

  var LANGS = ["en", "it", "fr", "de", "es", "pt"];
  var LANG_LABELS = { en: "English", it: "Italiano", fr: "Fran\u00e7ais", de: "Deutsch", es: "Espa\u00f1ol", pt: "Portugu\u00eas" };
  var LANG_CODES = { en: "EN", it: "IT", fr: "FR", de: "DE", es: "ES", pt: "PT" };
  var LOCALES = { en: "en-US", it: "it-IT", fr: "fr-FR", de: "de-DE", es: "es-ES", pt: "pt-PT" };
  function storedLang() {
    try {
      var q = new URLSearchParams(window.location.search).get("lang");
      if (LANGS.indexOf(q) !== -1) return q;
    } catch (e0) { /* ignore */ }
    try {
      var v = window.localStorage.getItem("tales-lang");
      if (LANGS.indexOf(v) !== -1) return v;
    } catch (e) { /* localStorage can be unavailable on file pages */ }
    var navLang = (navigator.language || "en").toLowerCase();
    for (var li = 0; li < LANGS.length; li++) {
      if (navLang.indexOf(LANGS[li]) === 0) return LANGS[li];
    }
    return "en";
  }
  var BG_THEMES = ["paper", "sepia", "sage", "notte"];
  function storedBg() {
    try {
      var v = window.localStorage.getItem("tales-bg");
      if (BG_THEMES.indexOf(v) !== -1) return v;
    } catch (e) { /* ignore */ }
    return "paper";
  }
  var state = {
    lang: storedLang(),
    bg: storedBg(),
    route: { name: "home" },
    expandedBook: null,
    fontStep: 1,
    search: { book: "", genre: "", chapter: "", band: "", mediation: "", full: false, q: "" },
    archive: { book: "", chapter: "", genre: "", band: "", mediation: "", q: "", limit: 60 },
    showOriginal: false
  };
  var ARCHIVE_PAGE = 60;
  try {
    var fs = parseInt(window.localStorage.getItem("tales-font") || "1", 10);
    if (fs >= 0 && fs <= 3) state.fontStep = fs;
  } catch (e2) { /* ignore */ }
  var FONT_SIZES = ["1.05rem", "1.18rem", "1.32rem", "1.48rem"];

  var STR = {
 "en": {
  "showHideTales": "Show or hide the tales in",
  "readingLangGroup": "Language and reading",
  "storyLanguage": "Story language",
  "textSize": "Text size",
  "bookIntro": "Open a tale from the contents below, or begin with the first and continue through the book with the links at the foot of each tale.",
  "openIllustration": "Open illustration",
  "loadMore": "Show more tales",
  "docSub": "Before Lang, Andrew Lang and Beyond Lang in six languages",
  "skip": "Skip to reading area",
  "contents": "Contents",
  "brand": "The Lang Folktale Library",
  "bgLabel": "Reading background",
  "bgPaper": "Porcelain paper",
  "bgSepia": "Sepia paper",
  "bgSage": "Sage paper",
  "bgNotte": "Night background",
  "brandSub": "Before Lang · Andrew Lang · Beyond Lang",
  "navHome": "Books",
  "navLang": "Lang and his times",
  "navBeyond": "Beyond Lang",
  "beyondHead": "Beyond Lang",
  "beyondShelfHead": "The collections",
  "beyondStand": "Nineteen collections of fairy tales and legends from beyond Andrew Lang’s coloured books: from China, Korea and Japan to Finland, Denmark, West Africa, the Philippines, Turkey, Tibet, Latin America, Australia and Romania, in six languages.",
  "beyondNote": "Collections outside Lang’s twenty-five books. The sidebar shows only this section.",
  "beyondText": "Nineteen public-domain collections and 744 tales, from China and Korea to Finland, Denmark, West Africa, the Philippines, Turkey, Tibet, Latin America, Australia and Romania — all read in six languages.",
  "beyondBack": "Back to the Lang Folktale Library",
  "beyondPresentHead": "About this section",
  "beyondPresentP1": "Beyond Lang is a shelf of its own: nineteen public-domain collections of fairy tales and legends that stand outside Andrew Lang’s twenty-five books. They are not retellings of Lang, but independent collections published between 1896 and 1925, chosen because they extend the map of the coloured fairy books towards China, Korea, Japan, the Philippines, the Jewish tradition, Turkey, Tibet, Mexico and Peru, Australia, Romania, Finland, Denmark and West Africa.",
  "beyondPresentP2": "The section holds 744 tales. Every tale is available in all six languages of the site — English, Italian, French, German, Spanish and Portuguese — with the same reader, the same typographic controls, summaries, ATU classification where known, and the same search index as the Lang library. Each collection has its own book page, cover and contents; the sidebar on these pages shows only Beyond Lang titles, so the new shelf can be read on its own.",
  "beyondPresentP3": "The English texts come from Project Gutenberg, Wikisource, the Internet Archive and the Internet Sacred Text Archive; they are public domain. The translations were prepared for this site. Use the Search page to search the whole library, or open one of the collections below and begin reading.",
  "beyondStatCollections": "collections",
  "beyondStatTales": "tales",
  "beyondStatLanguages": "languages",
  "beyondStatYears": "publication years",
  "beyondCredit": "Beyond Lang · public-domain collections, translated for this site in six languages.",

  "navGuide": "Reading guide",
  "sidebarTitle": "All the tales",
  "sidebarNote": "Andrew Lang's twenty-five books in two groups. Tap a book title to open its page. Use + to see every tale.",
  "searchLabel": "Search for a tale",
  "searchPh": "Try: Cinderella, wolf, magic…",
  "clear": "Clear",
  "close": "Close",
  "sideYears": "1844 to 1912",
  "sideGuide": "How to read",
  "tales": "tales",
  "tale": "tale",
  "book": "book",
  "books": "books",
  "illustrations": "illustrations",
  "bookPage": "Book page",
  "readFirst": "Read the first tale",
  "backBooks": "All books",
  "contentsWord": "Contents",
  "preface": "Preface",
  "previous": "Previous tale",
  "next": "Next tale",
  "backToBook": "Back to the book",
  "words": "words",
  "inThisBook": "in this book",
  "storyOf": "Tale",
  "figure": "illustration",
  "figures": "illustrations",
  "decrease": "Decrease text size",
  "increase": "Increase text size",
  "loading": "Loading the tale...",
  "loadError": "The tale could not be loaded. Check that the data files are beside this page, then try again.",
  "retry": "Try again",
  "notFound": "This page does not exist in the library.",
  "results": "results",
  "noResults": "No tale matches that search in any of the six languages.",
  "searchHint": "Titles, summaries, ATU types, motifs and origins are searched in all six languages. Add full-text search with the box below.",
  "homeHead": "Forty-four books, one reading room.",
  "homeStand": "Andrew Lang's colour fairy books, The Arabian Nights, the twelve companion volumes and the nineteen Beyond Lang collections, read side by side in six languages.",
  "homeMotto": "Fairy tales are the oldest way we humans have of telling each other who we are, where we come from and what we hope for.",
  "homePurposeHead": "Why this site exists",
  "homePurpose": "This site brings together the fairy tales edited by Andrew and Leonora Lang and other folk collections from around the world, so they can be read, compared and passed on in six languages. The purpose is simple: keep these stories within reach of anyone who wants to read them.",
  "homeContentsHead": "What you will find here",
  "homeContents": "The twenty-five books of Andrew and Leonora Lang — the twelve colour fairy books, The Arabian Nights and the twelve Other Tales volumes — and the nineteen Beyond Lang collections. Every tale is here in English, Italian, French, German, Spanish and Portuguese, with illustrations from the original editions and three volumes kept as PDF scans.",
  "homeNote": "Choose a book from the shelf, or open the sidebar and pick a tale. The language tabs at the top of the reader change both the tale and the language of the site around it.",
  "startReading": "Start reading",
  "readGuide": "How to read this site",
  "statBooks": "books",
  "statTales": "entries to read",
  "statFigs": "interior illustrations",
  "statYears": "first to last book in the library",
  "statRange": "1889 to 1925",
  "poem": "Poem",
  "poems": "poems",
  "otherHead": "Other Tales",
  "otherNote": "Twelve companion volumes, 1891 to 1913.",
  "openPdf": "Read the original PDF",
  "pdfNote": "Original scan: opens in the browser PDF viewer at the tale’s page.",
  "format": "Format",
  "pdfScan": "PDF (original scan)",
  "sideColouredHead": "The Coloured Fairy Books",
  "otherText": "Twelve further volumes from the same Longmans series, 1891 to 1913: poems, true stories, animal stories, romances, princes and heroes, and the posthumous Strange Story Book that closes the series. Three of them, for which no text edition exists, are presented as faithful PDF scans of the original editions, opened in the browser’s PDF viewer.",
  "shelfHead": "The shelf, in publication order",
  "shelfText": "The twelve colour books appeared between 1889 and 1910. The Arabian Nights Entertainments, published in 1898, sits between the Pink and Grey books here because that is where it belongs in time.",
  "coverHead": "The covers",
  "coverText": "The Lang books show their early covers or title pages, scanned from Longmans editions; the Beyond Lang volumes carry new covers made for this section. Most Lang volumes also include Henry J. Ford's interior illustrations.",
  "readingGuideTitle": "Reading guide",
  "guidanceByAgeTitle": "Reading age of the tales",
  "guidanceByAgeHint": "Choose a band to see matching tales in the contents.",
  "guidanceAllBands": "All bands",
  "guidanceLegendIntro": "Each tale has its own entry: age band, mediation and content.",

  "bandLabel": "Band",
  "bandA": "A · 4+ early childhood",
  "bandB": "B · 6+ first reading",
  "bandC": "C · 8+ independent readers",
  "bandD": "D · 11+ older children",
  "bandE": "E · 14+ teenagers and adults",
  "mediationLabel": "Mediation",
  "mediationNone": "none",
  "mediationAdvised": "recommended",
  "mediationRequired": "required",
  "tagPaura": "Fear",
  "tagViolenza": "Violence",
  "tagMorte": "Death",
  "tagCrudelta": "Cruelty",
  "tagSessualita": "Sexuality",
  "tagSacro": "Religion and the sacred",
  "tagAlcol": "Alcohol and substances",
  "tagStereotipi": "Period stereotypes",
  "tagMorale": "Morality and punishment",
  "guidancePilotNote": "Automatic proposal — not yet reviewed by a person.",
  "filterBand": "Band",
  "filterMediation": "Mediation",
  "bandNone": "Unclassified",
  "guidanceReportLink": "Report or challenge this entry",
  "guidanceUnavailablePdf": "Reading guide unavailable: scanned volume, text not classified.",
  "guidanceCrossAgree": "Automated cross-check: agrees (not human review).",
  "guidanceCrossDiffer": "Automated cross-check: disagrees — to be reviewed (not human review).",
  "guidanceAgeLabel": "Reading age",
  "guidanceContentsLabel": "Key content",
  "guidanceOpen": "Open the guide",
  "guidanceClose": "Close the guide",
  "guidanceAutoShort": "Automatic proposal",
  "guidanceOtherSignals": "more signals in the guide: {n}",
  "guidanceNoSignals": "No sensitive content",
  "guidanceProfile": "Content profile",
  "guidanceIntensity": "Intensity from 0 to 3",
  "guidanceHowRead": "How it reads",
  "guidanceForm": "Form",
  "guidanceRegister": "Register",
  "guidanceScoreAria": "Intensity {n} on 3.",
  "guidanceCrossAgreeDiff": "Automated cross-check: agrees on band and mediation; {n} sensitivity scores out of 9 differ. Not human review.",
  "guidanceCrossAgreeAll": "Automated cross-check: agrees on band, mediation and all 9 sensitivity scores. Not human review.",
  "guidanceCrossDifferDetail": "Automated cross-check: disagrees (second reading: band {band}, mediation {med}); to be reviewed. Not human review.",
  "formVerseFrame": "in verse, with a frame",
  "formVerse": "in verse",
  "formFrame": "in prose, with a frame",
  "formProse": "in prose",
  "regMoralistico": "moralistic",
  "regUmoristico": "humorous",
  "regOrrorifico": "macabre",
  "regFavolistico": "fable-like",
  "regAvventuroso": "adventurous",
  "regSentimentale": "sentimental",

  "guidanceLength": "Length",
  "guidanceTime": "Read-aloud time",
  "guidanceComplexity": "Complexity",
  "guidanceEnding": "Ending",
  "guidanceWhy": "Reason for the classification",
  "lenBreve": "short",
  "lenMedia": "medium",
  "lenLunga": "long",
  "cxSemplice": "simple",
  "cxMedia": "medium",
  "cxComplessa": "complex",
  "endLieto": "happy",
  "endAgrodolce": "bittersweet",
  "endTragico": "tragic",
  "endAperto": "open",
  "minUnit": "min",
  "projectVersionNote": "Project version: translations are machine-made and editorially revised; not a critical edition.",
  "trustHeading": "Trust and method",
  "trustMethodLink": "Method, limits and verifications",
  "trustReportLink": "Report an error or suggest a correction",
  "trustCitation": "How to cite: The Lang Folktale Library, entry title, page address, date consulted.",
  "trustPrivacy": "Static site: no advertising, no accounts, no tracking.",
  "trustContent": "A note for families and schools: folktales may contain violence, cruelty, or moral and religious themes; choose according to age.",
  "sourceTitle": "Sources and credits",
  "sourceText": "The Lang books come from Project Gutenberg eBooks of the Longmans editions, with covers and title pages scanned from early Longmans editions; their Italian, French, German, Spanish and Portuguese texts are companion translations prepared for this site. The Beyond Lang collections come from Project Gutenberg, Wikisource, the Internet Archive and the Internet Sacred Text Archive; their English texts are public domain and their translations were prepared for this site. Book years are first publication years.",
  "langCredit": "Edited by Andrew Lang, with much of the translation and adaptation credited in his prefaces to Leonora Blanche Lang.",
  "langPhotoAlt": "Andrew Lang and Leonora Blanche Lang in a reimagined portrait",
  "langPhotoCaption": "Reimagined image: an imaginary reconstruction made from a photograph of Andrew Lang and a portrait of Leonora Blanche Lang.",
  "openBook": "Open",
  "year": "Year",
  "sourceEbook": "Project Gutenberg eBook",
  "inText": "Interior illustrations in the reading texts",
  "navSummaries": "Summaries",
  "summariesHead": "The summary archive",
  "summariesStand": "Every tale in the library with a short plot summary, its language, its ATU tale type where one is known, its motifs and its origin.",
  "summary": "Summary",
  "atuLabel": "ATU tale type",
  "chapterLabel": "Chapter",
  "genreLabel": "Genre",
  "tagsLabel": "Motifs",
  "originLabel": "Origin",
  "sourceLabel": "Source",
  "variantsLabel": "Same tale type in Lang",
  "filterBook": "Book",
  "filterChapter": "ATU chapter",
  "filterGenre": "Genre",
  "allOption": "All",
  "searchFull": "Search the full texts too",
  "searchLoading": "Searching…",
  "searchKeysHint": "Type any word: a title, a character, a place. Or pick a filter below.",
  "chAnimal": "Animal tales",
  "chMagic": "Tales of magic",
  "chReligious": "Religious tales",
  "chRealistic": "Realistic tales",
  "chOgre": "Tales of the stupid ogre",
  "chAnecdote": "Anecdotes and jokes",
  "chFormula": "Formula tales",
  "genreFairytale": "Fairy tale",
  "genreAnimaltale": "Animal tale",
  "genrePoetry": "Poetry",
  "genreTruestory": "True story",
  "genreAnimalstory": "Animal story",
  "genreRomance": "Romance",
  "genrePrincestale": "Princes and princesses",
  "genreHero": "Hero legend",
  "genreSaint": "Saint’s legend",
  "genreStrange": "Strange story",
  "genreMixed": "Mixed stories",
  "regEurope": "Europe",
  "regAfrica": "Africa",
  "regAsia": "Asia",
  "regAmericas": "The Americas",
  "regMiddleEast": "Middle East and Central Asia",
  "regCeltic": "Celtic lands",
  "regOceania": "Oceania",
  "regUnknown": "Unknown",
  "tagAnimals": "animals",
  "tagMagic": "magic",
  "tagRoyalty": "royalty",
  "tagJourney": "journey",
  "tagTrick": "trickery",
  "tagLove": "love",
  "tagDanger": "danger",
  "tagFamily": "family",
  "tagTransform": "transformation",
  "tagReward": "treasure",
  "tagFaith": "faith",
  "tagHumour": "humour",
  "tagNature": "nature",
  "searchFilters": "Filters",
  "clearFilters": "Remove filters",
  "searchSuggest": "No exact match. Did you mean:",
  "readTale": "Read the tale",
  "archiveSearchPh": "Filter these summaries…",
  "chipCinderella": "Cinderella",
  "chipMagic": "magic",
  "chipAnimals": "animals",
  "chipPoetry": "poetry",
  "chipWolf": "wolf",
  "navSearch": "Search",
  "searchHead": "Search the tales",
  "searchStand": "One box for titles, summaries, ATU tale types, motifs, origins and full texts, in all six languages.",
  "searchSubmit": "Search",
  "homeSearchLabel": "What are you looking for?",
  "homeSearchPh": "Title, character, theme…",
  "sidebarSearchHint": "Press Enter or Search to open the full search page.",
  "searchEmptyHint": "Type a word above, or choose a filter. Every result opens with one click.",
  "browseSummaries": "Browse the summary archive",
  "searchPageHint": "Type any word: a title, a character, a place. The filters below work even without typing."
 },
 "it": {
  "showHideTales": "Mostra o nascondi le fiabe di",
  "readingLangGroup": "Lingua e lettura",
  "storyLanguage": "Lingua della fiaba",
  "textSize": "Corpo del testo",
  "bookIntro": "Apri una fiaba dall'indice qui sotto, oppure comincia dalla prima e continua libro per libro con i collegamenti in fondo a ogni fiaba.",
  "openIllustration": "Apri illustrazione",
  "loadMore": "Mostra altre fiabe",
  "docSub": "Before Lang, Andrew Lang e Beyond Lang in sei lingue",
  "skip": "Vai alla zona di lettura",
  "contents": "Indice",
  "brand": "The Lang Folktale Library",
  "bgLabel": "Sfondo di lettura",
  "bgPaper": "Carta porcellana",
  "bgSepia": "Carta seppia",
  "bgSage": "Carta salvia",
  "bgNotte": "Sfondo notte",
  "brandSub": "Before Lang · Andrew Lang · Beyond Lang",
  "navHome": "Libri",
  "navLang": "Lang e i suoi tempi",
  "navBeyond": "Beyond Lang",
  "beyondHead": "Beyond Lang",
  "beyondShelfHead": "Le raccolte",
  "beyondStand": "Diciannove raccolte di fiabe e leggende fuori dai libri colorati di Andrew Lang: dalla Cina alla Corea e al Giappone, dalla Finlandia alla Danimarca, dall’Africa occidentale alle Filippine, dalla Turchia al Tibet, dall’America latina all’Australia e alla Romania, in sei lingue.",
  "beyondNote": "Raccolte esterne ai venticinque libri di Lang. La barra laterale mostra solo questa sezione.",
  "beyondText": "Diciannove raccolte di pubblico dominio e 744 fiabe, dalla Cina alla Corea, dalla Finlandia alla Danimarca, dall’Africa occidentale alle Filippine, dalla Turchia al Tibet, dall’America latina all’Australia e alla Romania — tutte da leggere in sei lingue.",
  "beyondBack": "Torna alla Lang Folktale Library",
  "beyondPresentHead": "La sezione",
  "beyondPresentP1": "Beyond Lang è uno scaffale a sé: diciannove raccolte di fiabe e leggende di pubblico dominio che stanno fuori dai venticinque libri di Andrew Lang. Non sono riscritture di Lang, ma raccolte indipendenti pubblicate tra il 1896 e il 1925, scelte per allargare la mappa dei libri colorati verso Cina, Corea, Giappone, Filippine, tradizione ebraica, Turchia, Tibet, Messico e Perù, Australia, Romania, Finlandia, Danimarca e Africa occidentale.",
  "beyondPresentP2": "La sezione raccoglie 744 fiabe. Ogni fiaba è disponibile in tutte e sei le lingue del sito — inglese, italiano, francese, tedesco, spagnolo e portoghese — con lo stesso lettore, gli stessi controlli tipografici, sommari, classificazione ATU dove nota e lo stesso indice di ricerca della biblioteca Lang. Ogni raccolta ha la propria pagina, copertina e indice; la barra laterale di queste pagine mostra solo i titoli Beyond Lang, così il nuovo scaffale si può leggere da solo.",
  "beyondPresentP3": "I testi inglesi provengono da Project Gutenberg, Wikisource, Internet Archive e Internet Sacred Text Archive; sono di pubblico dominio. Le traduzioni sono state preparate per questo sito. Usa la pagina Cerca per cercare in tutta la biblioteca, oppure apri una delle raccolte qui sotto e comincia a leggere.",
  "beyondStatCollections": "raccolte",
  "beyondStatTales": "fiabe",
  "beyondStatLanguages": "lingue",
  "beyondStatYears": "anni di pubblicazione",
  "beyondCredit": "Beyond Lang · raccolte di pubblico dominio, tradotte per questo sito in sei lingue.",

  "navGuide": "Guida alla lettura",
  "sidebarTitle": "Tutte le fiabe",
  "sidebarNote": "I venticinque libri di Andrew Lang in due gruppi. Tocca il titolo di un libro per aprire la sua pagina. Usa + per vedere tutte le fiabe.",
  "searchLabel": "Cerca una fiaba",
  "searchPh": "Prova: Cenerentola, lupo, magia…",
  "clear": "Pulisci",
  "close": "Chiudi",
  "sideYears": "dal 1844 al 1912",
  "sideGuide": "Come leggere",
  "tales": "fiabe",
  "tale": "fiaba",
  "book": "libro",
  "books": "libri",
  "illustrations": "illustrazioni",
  "bookPage": "Pagina del libro",
  "readFirst": "Leggi la prima fiaba",
  "backBooks": "Tutti i libri",
  "contentsWord": "Indice",
  "preface": "Prefazione",
  "previous": "Fiaba precedente",
  "next": "Fiaba successiva",
  "backToBook": "Torna al libro",
  "words": "parole",
  "inThisBook": "in questo libro",
  "storyOf": "Fiaba",
  "figure": "illustrazione",
  "figures": "illustrazioni",
  "decrease": "Riduci il corpo del testo",
  "increase": "Aumenta il corpo del testo",
  "loading": "Caricamento della fiaba in corso...",
  "loadError": "La fiaba non può essere caricata. Verifica che i file dati siano accanto a questa pagina e riprova.",
  "retry": "Riprova",
  "notFound": "Questa pagina non esiste nella biblioteca.",
  "results": "risultati",
  "noResults": "Nessuna fiaba corrisponde alla ricerca in nessuna delle sei lingue.",
  "searchHint": "Si cercano titoli, sommari, tipi ATU, motivi e origini in tutte e sei le lingue. Attiva la ricerca nel testo completo con la casella qui sotto.",
  "homeHead": "Quarantaquattro libri, una sola sala di lettura.",
  "homeStand": "I libri colorati di fiabe di Andrew Lang, Le mille e una notte, i dodici volumi compagni e le diciannove raccolte Beyond Lang, letti fianco a fianco in sei lingue.",
  "homeMotto": "Le favole sono il modo più antico che noi esseri umani abbiamo per raccontarci chi siamo, da dove veniamo e cosa speriamo.",
  "homePurposeHead": "Perché questo sito",
  "homePurpose": "Questo sito riunisce le fiabe curate da Andrew e Leonora Lang e altre raccolte popolari di tutto il mondo, per leggerle, confrontarle e tramandarle in sei lingue. Lo scopo è semplice: tenere queste storie alla portata di chiunque voglia leggerle.",
  "homeContentsHead": "Cosa trovi qui",
  "homeContents": "I venticinque libri di Andrew e Leonora Lang — i dodici libri colorati, Le mille e una notte e i dodici volumi delle Altre storie — e le diciannove raccolte Beyond Lang. Ogni fiaba è qui in inglese, italiano, francese, tedesco, spagnolo e portoghese, con le illustrazioni delle edizioni originali e tre volumi in scansione PDF.",
  "homeNote": "Scegli un libro dallo scaffale, oppure apri la barra laterale e scegli una fiaba. I tab di lingua in alto al lettore cambiano sia la fiaba sia la lingua del sito che la circonda.",
  "startReading": "Comincia a leggere",
  "readGuide": "Come leggere questo sito",
  "statBooks": "libri",
  "statTales": "voci da leggere",
  "statFigs": "illustrazioni nel testo",
  "statYears": "primo e ultimo libro della biblioteca",
  "statRange": "dal 1889 al 1925",
  "poem": "Poesia",
  "poems": "poesie",
  "otherHead": "Altre storie",
  "otherNote": "Dodici volumi compagni, dal 1891 al 1913.",
  "openPdf": "Leggi il PDF originale",
  "pdfNote": "Scansione originale: si apre nel visualizzatore PDF del browser alla pagina della fiaba.",
  "format": "Formato",
  "pdfScan": "PDF (scansione originale)",
  "sideColouredHead": "I libri colorati delle fate",
  "otherText": "Dodici volumi ulteriori della stessa serie Longmans, dal 1891 al 1913: poesie, storie vere, storie di animali, romanzi cavallereschi, principi ed eroi, e il postumo Il libro delle storie strane che chiude la serie. Tre di essi, per cui non esiste un’edizione in testo, sono presentati come scansioni PDF fedeli delle edizioni originali, aperte nel visualizzatore PDF del browser.",
  "shelfHead": "Lo scaffale, in ordine di pubblicazione",
  "shelfText": "I dodici libri colorati uscirono tra il 1889 e il 1910. Le mille e una notte, pubblicato nel 1898, sta qui tra il libro rosa e il libro grigio perché è questo il suo posto nel tempo.",
  "coverHead": "Le copertine",
  "coverText": "I libri di Lang mostrano le loro antiche copertine o pagine del titolo, scansionate da edizioni Longmans; i volumi Beyond Lang hanno nuove copertine create per questa sezione. La maggior parte dei volumi di Lang include anche le illustrazioni interne di Henry J. Ford.",
  "readingGuideTitle": "Guida di lettura",
  "guidanceByAgeTitle": "Età di lettura delle fiabe",
  "guidanceByAgeHint": "Scegli una fascia per vedere le fiabe corrispondenti nell’indice.",
  "guidanceAllBands": "Tutte le fasce",
  "guidanceLegendIntro": "Ogni fiaba ha la propria scheda: fascia di età, mediazione e contenuti.",

  "bandLabel": "Fascia",
  "bandA": "A · 4+ prima infanzia",
  "bandB": "B · 6+ prime letture",
  "bandC": "C · 8+ lettori autonomi",
  "bandD": "D · 11+ ragazzi",
  "bandE": "E · 14+ adolescenti e adulti",
  "mediationLabel": "Mediazione",
  "mediationNone": "nessuna",
  "mediationAdvised": "consigliata",
  "mediationRequired": "necessaria",
  "tagPaura": "Paura",
  "tagViolenza": "Violenza",
  "tagMorte": "Morte",
  "tagCrudelta": "Crudeltà",
  "tagSessualita": "Sessualità",
  "tagSacro": "Religione e sacro",
  "tagAlcol": "Alcol e sostanze",
  "tagStereotipi": "Stereotipi d’epoca",
  "tagMorale": "Morale e punizione",
  "guidancePilotNote": "Proposta automatica — non ancora revisionata da una persona.",
  "filterBand": "Fascia",
  "filterMediation": "Mediazione",
  "bandNone": "Non classificata",
  "guidanceReportLink": "Segnala o contesta questa scheda",
  "guidanceUnavailablePdf": "Guida di lettura non disponibile: volume in scansione, testo non classificato.",
  "guidanceCrossAgree": "Controllo incrociato automatico: concorde (non è revisione umana).",
  "guidanceCrossDiffer": "Controllo incrociato automatico: discordante — da rivedere (non è revisione umana).",
  "guidanceAgeLabel": "Età di lettura",
  "guidanceContentsLabel": "Contenuti principali",
  "guidanceOpen": "Apri la guida",
  "guidanceClose": "Chiudi la guida",
  "guidanceAutoShort": "Proposta automatica",
  "guidanceOtherSignals": "altri segnali nella scheda: {n}",
  "guidanceNoSignals": "Nessun contenuto sensibile",
  "guidanceProfile": "Profilo dei contenuti",
  "guidanceIntensity": "Intensità da 0 a 3",
  "guidanceHowRead": "Come si legge",
  "guidanceForm": "Forma",
  "guidanceRegister": "Registro",
  "guidanceScoreAria": "Intensità {n} su 3.",
  "guidanceCrossAgreeDiff": "Controllo incrociato automatico: concorde su fascia e mediazione; {n} punteggi di sensibilità su 9 differiscono. Non è revisione umana.",
  "guidanceCrossAgreeAll": "Controllo incrociato automatico: concorde su fascia, mediazione e tutti i 9 punteggi di sensibilità. Non è revisione umana.",
  "guidanceCrossDifferDetail": "Controllo incrociato automatico: discordante (seconda lettura: fascia {band}, mediazione {med}); da rivedere. Non è revisione umana.",
  "formVerseFrame": "in versi, con cornice",
  "formVerse": "in versi",
  "formFrame": "in prosa, con cornice",
  "formProse": "in prosa",
  "regMoralistico": "moralistico",
  "regUmoristico": "umoristico",
  "regOrrorifico": "orrorifico",
  "regFavolistico": "favolistico",
  "regAvventuroso": "avventuroso",
  "regSentimentale": "sentimentale",

  "guidanceLength": "Lunghezza",
  "guidanceTime": "Lettura ad alta voce",
  "guidanceComplexity": "Complessità",
  "guidanceEnding": "Finale",
  "guidanceWhy": "Motivo della classificazione",
  "lenBreve": "breve",
  "lenMedia": "media",
  "lenLunga": "lunga",
  "cxSemplice": "semplice",
  "cxMedia": "media",
  "cxComplessa": "complessa",
  "endLieto": "lieto",
  "endAgrodolce": "agrodolce",
  "endTragico": "tragico",
  "endAperto": "aperto",
  "minUnit": "min",
  "projectVersionNote": "Versione del progetto: le traduzioni sono automatiche e riviste editorialmente; non è un’edizione critica.",
  "trustHeading": "Fiducia e metodo",
  "trustMethodLink": "Metodo, limiti e verifiche",
  "trustReportLink": "Segnala un errore o proponi una correzione",
  "trustCitation": "Come citare: The Lang Folktale Library, titolo della voce, indirizzo della pagina, data di consultazione.",
  "trustPrivacy": "Sito statico, senza pubblicità, senza account e senza tracciamento.",
  "trustContent": "Nota per famiglie e scuole: le fiabe possono contenere violenza, crudeltà o temi morali e religiosi; scegliete in base all’età.",
  "sourceTitle": "Fonti e crediti",
  "sourceText": "I libri di Lang vengono dagli eBook del Progetto Gutenberg delle edizioni Longmans, con copertine e pagine del titolo scansionate da antiche edizioni Longmans; i testi italiani, francesi, tedeschi, spagnoli e portoghesi sono traduzioni compagne preparate per questo sito. Le raccolte Beyond Lang provengono da Project Gutenberg, Wikisource, Internet Archive e Internet Sacred Text Archive; i testi inglesi sono di pubblico dominio e le traduzioni sono state preparate per questo sito. Gli anni indicati sono gli anni di prima pubblicazione.",
  "langCredit": "Curati da Andrew Lang, con gran parte della traduzione e dell'adattamento accreditata nelle sue prefazioni a Leonora Blanche Lang.",
  "langPhotoAlt": "Andrew Lang e Leonora Blanche Lang in un ritratto rievocato",
  "langPhotoCaption": "Immagine rievocata: ricostruzione immaginaria realizzata a partire da una fotografia di Andrew Lang e da un ritratto di Leonora Blanche Lang.",
  "openBook": "Apri",
  "year": "Anno",
  "sourceEbook": "eBook del Progetto Gutenberg",
  "inText": "Illustrazioni interne nei testi di lettura",
  "navSummaries": "Sommari",
  "summariesHead": "L’archivio dei sommari",
  "summariesStand": "Tutte le voci della biblioteca con un breve sommario della trama, la lingua, il tipo ATU quando è noto, i motivi e l’origine.",
  "summary": "Sommario",
  "atuLabel": "Tipo ATU",
  "chapterLabel": "Capitolo",
  "genreLabel": "Genere",
  "tagsLabel": "Motivi",
  "originLabel": "Origine",
  "sourceLabel": "Fonte",
  "variantsLabel": "Stesso tipo nella raccolta Lang",
  "filterBook": "Libro",
  "filterChapter": "Capitolo ATU",
  "filterGenre": "Genere",
  "allOption": "Tutti",
  "searchFull": "Cerca anche nel testo completo",
  "searchLoading": "Ricerca in corso…",
  "searchKeysHint": "Scrivi una parola qualsiasi: un titolo, un personaggio, un luogo. Oppure scegli un filtro qui sotto.",
  "chAnimal": "Fiabe di animali",
  "chMagic": "Fiabe di magia",
  "chReligious": "Fiabe religiose",
  "chRealistic": "Fiabe realistiche",
  "chOgre": "Fiabe dell’orco stolto",
  "chAnecdote": "Aneddoti e facezie",
  "chFormula": "Fiabe a formula",
  "genreFairytale": "Fiaba",
  "genreAnimaltale": "Fiaba di animali",
  "genrePoetry": "Poesia",
  "genreTruestory": "Storia vera",
  "genreAnimalstory": "Storia di animali",
  "genreRomance": "Romanzo",
  "genrePrincestale": "Principi e principesse",
  "genreHero": "Leggenda eroica",
  "genreSaint": "Leggenda agiografica",
  "genreStrange": "Storia strana",
  "genreMixed": "Storie varie",
  "regEurope": "Europa",
  "regAfrica": "Africa",
  "regAsia": "Asia",
  "regAmericas": "Le Americhe",
  "regMiddleEast": "Medio Oriente e Asia centrale",
  "regCeltic": "Terre celtiche",
  "regOceania": "Oceania",
  "regUnknown": "Sconosciuta",
  "tagAnimals": "animali",
  "tagMagic": "magia",
  "tagRoyalty": "regalità",
  "tagJourney": "viaggio",
  "tagTrick": "inganno",
  "tagLove": "amore",
  "tagDanger": "pericolo",
  "tagFamily": "famiglia",
  "tagTransform": "metamorfosi",
  "tagReward": "tesoro",
  "tagFaith": "fede",
  "tagHumour": "umorismo",
  "tagNature": "natura",
  "searchFilters": "Filtri",
  "clearFilters": "Rimuovi filtri",
  "searchSuggest": "Nessun risultato esatto. Forse cercavi:",
  "readTale": "Leggi la fiaba",
  "archiveSearchPh": "Filtra i sommari…",
  "chipCinderella": "Cenerentola",
  "chipMagic": "magia",
  "chipAnimals": "animali",
  "chipPoetry": "poesia",
  "chipWolf": "lupo",
  "navSearch": "Cerca",
  "searchHead": "Cerca nelle fiabe",
  "searchStand": "Un solo campo per titoli, sommari, tipi ATU, motivi, origini e testi completi, in tutte e sei le lingue.",
  "searchSubmit": "Cerca",
  "homeSearchLabel": "Cosa stai cercando?",
  "homeSearchPh": "Titolo, personaggio, tema…",
  "sidebarSearchHint": "Premi Invio o Cerca per aprire la pagina di ricerca completa.",
  "searchEmptyHint": "Scrivi una parola qui sopra oppure scegli un filtro. Ogni risultato si apre con un clic.",
  "browseSummaries": "Sfoglia l’archivio dei sommari",
  "searchPageHint": "Scrivi una parola qualsiasi: un titolo, un personaggio, un luogo. I filtri qui sotto funzionano anche senza digitare."
 },
 "fr": {
  "showHideTales": "Afficher ou masquer les contes de",
  "readingLangGroup": "Langue et lecture",
  "storyLanguage": "Langue du conte",
  "textSize": "Taille du texte",
  "bookIntro": "Ouvrez un conte dans le sommaire ci-dessous, ou commencez par le premier et poursuivez le volume grâce aux liens au bas de chaque conte.",
  "openIllustration": "Ouvrir l’illustration",
  "loadMore": "Afficher plus de contes",
  "skip": "Aller à la zone de lecture",
  "contents": "Sommaire",
  "brand": "The Lang Folktale Library",
  "bgLabel": "Fond de lecture",
  "bgPaper": "Papier porcelaine",
  "bgSepia": "Papier sépia",
  "bgSage": "Papier sauge",
  "bgNotte": "Fond nuit",
  "brandSub": "Before Lang · Andrew Lang · Beyond Lang",
  "navHome": "Livres",
  "navLang": "Lang et son époque",
  "navBeyond": "Beyond Lang",
  "beyondHead": "Beyond Lang",
  "beyondShelfHead": "Les recueils",
  "beyondStand": "Dix-neuf recueils de contes et de légendes hors des livres colorés d’Andrew Lang : de la Chine, de la Corée et du Japon à la Finlande, au Danemark, à l’Afrique de l’Ouest, aux Philippines, à la Turquie, au Tibet, à l’Amérique latine, à l’Australie et à la Roumanie, en six langues.",
  "beyondNote": "Recueils extérieurs aux vingt-cinq livres de Lang. La barre latérale n’affiche que cette section.",
  "beyondText": "Dix-neuf recueils du domaine public et 744 contes, de la Chine à la Corée, de la Finlande au Danemark, de l’Afrique de l’Ouest aux Philippines, de la Turquie au Tibet, de l’Amérique latine à l’Australie et à la Roumanie — à lire en six langues.",
  "beyondBack": "Retour à la Lang Folktale Library",
  "beyondPresentHead": "La section",
  "beyondPresentP1": "Beyond Lang est une étagère à part : dix-neuf recueils de contes et de légendes du domaine public qui se situent hors des vingt-cinq livres d’Andrew Lang. Ce ne sont pas des réécritures de Lang, mais des recueils indépendants publiés entre 1896 et 1925, choisis pour élargir la carte des livres colorés vers la Chine, la Corée, le Japon, les Philippines, la tradition juive, la Turquie, le Tibet, le Mexique et le Pérou, l’Australie, la Roumanie, la Finlande, le Danemark et l’Afrique de l’Ouest.",
  "beyondPresentP2": "La section réunit 744 contes. Chaque conte est disponible dans les six langues du site — anglais, italien, français, allemand, espagnol et portugais — avec le même lecteur, les mêmes réglages typographiques, des résumés, la classification ATU lorsqu’elle est connue et le même index de recherche que la bibliothèque Lang. Chaque recueil a sa propre page, sa couverture et son sommaire ; la barre latérale de ces pages n’affiche que les titres Beyond Lang, afin que cette nouvelle étagère puisse se lire seule.",
  "beyondPresentP3": "Les textes anglais proviennent de Project Gutenberg, Wikisource, Internet Archive et Internet Sacred Text Archive ; ils sont du domaine public. Les traductions ont été préparées pour ce site. Utilisez la page Recherche pour chercher dans toute la bibliothèque, ou ouvrez l’un des recueils ci-dessous pour commencer.",
  "beyondStatCollections": "recueils",
  "beyondStatTales": "contes",
  "beyondStatLanguages": "langues",
  "beyondStatYears": "années de publication",
  "beyondCredit": "Beyond Lang · recueils du domaine public, traduits pour ce site en six langues.",

  "navGuide": "Guide de lecture",
  "sidebarTitle": "Tous les contes",
  "sidebarNote": "Les vingt-cinq livres d’Andrew Lang en deux groupes. Appuyez sur le titre d’un livre pour ouvrir sa page. Utilisez + pour voir chaque conte.",
  "searchLabel": "Chercher un conte",
  "searchPh": "Essayez : Cendrillon, loup, magie…",
  "clear": "Effacer",
  "close": "Fermer",
  "sideYears": "1844 à 1912",
  "sideGuide": "Comment lire",
  "tales": "contes",
  "tale": "conte",
  "book": "livre",
  "books": "livres",
  "illustrations": "illustrations",
  "bookPage": "Page du livre",
  "readFirst": "Lire le premier conte",
  "backBooks": "Tous les livres",
  "contentsWord": "Sommaire",
  "preface": "Préface",
  "previous": "Conte précédent",
  "next": "Conte suivant",
  "backToBook": "Retour au livre",
  "words": "mots",
  "inThisBook": "dans ce livre",
  "storyOf": "Conte",
  "figure": "illustration",
  "figures": "illustrations",
  "decrease": "Réduire la taille du texte",
  "increase": "Augmenter la taille du texte",
  "loading": "Chargement du conte...",
  "loadError": "Le conte n’a pas pu être chargé. Vérifiez que les fichiers de données se trouvent à côté de cette page, puis réessayez.",
  "retry": "Réessayer",
  "notFound": "Cette page n’existe pas dans la bibliothèque.",
  "results": "résultats",
  "noResults": "Aucun conte ne correspond à cette recherche dans aucune des six langues.",
  "searchHint": "Titres, résumés, types ATU, motifs et origines sont cherchés dans les six langues. Activez la recherche dans le texte intégral ci-dessous.",
  "homeHead": "Quarante-quatre livres, une seule salle de lecture.",
  "homeStand": "Les livres de fées en couleurs d’Andrew Lang, « The Arabian Nights », les douze volumes complémentaires et les dix-neuf recueils Beyond Lang, à lire côte à côte en six langues.",
  "homeMotto": "Les contes sont la plus ancienne façon que nous ayons, nous les humains, de nous raconter qui nous sommes, d’où nous venons et ce que nous espérons.",
  "homePurposeHead": "Pourquoi ce site existe",
  "homePurpose": "Ce site réunit les contes édités par Andrew et Leonora Lang et d’autres recueils populaires du monde entier, pour qu’on puisse les lire, les comparer et les transmettre en six langues. Le but est simple : garder ces histoires à la portée de tous ceux qui veulent les lire.",
  "homeContentsHead": "Ce que vous trouverez ici",
  "homeContents": "Les vingt-cinq livres d’Andrew et Leonora Lang — les douze livres de fées en couleurs, Les Mille et Une Nuits et les douze volumes d’Autres contes — et les dix-neuf recueils Beyond Lang. Chaque conte est ici en anglais, italien, français, allemand, espagnol et portugais, avec les illustrations des éditions originales et trois volumes conservés en PDF.",
  "homeNote": "Choisissez un livre sur l’étagère, ou ouvrez le panneau latéral et choisissez un conte. Les onglets de langue en haut du lecteur changent à la fois le conte et la langue du site qui l’entoure.",
  "startReading": "Commencer la lecture",
  "readGuide": "Comment lire ce site",
  "statBooks": "livres",
  "statTales": "entrées à lire",
  "statFigs": "illustrations intérieures",
  "statYears": "du premier au dernier livre de la bibliothèque",
  "statRange": "1889 à 1925",
  "poem": "Poème",
  "poems": "poèmes",
  "otherHead": "Autres contes",
  "otherNote": "Douze volumes complémentaires, 1891 à 1913.",
  "openPdf": "Lire le PDF original",
  "pdfNote": "Numérisation originale : s’ouvre dans la visionneuse PDF du navigateur à la page du conte.",
  "format": "Format",
  "pdfScan": "PDF (numérisation originale)",
  "sideColouredHead": "Les livres de fées en couleurs",
  "otherText": "Douze autres volumes de la même collection Longmans, de 1891 à 1913 : poèmes, histoires vraies, histoires d’animaux, romances, princes et héros, et le posthume « Strange Story Book » qui clôt la collection. Trois d’entre eux, pour lesquels il n’existe pas d’édition en texte, sont présentés en fidèles numérisations PDF des éditions originales, ouvertes dans la visionneuse PDF du navigateur.",
  "shelfHead": "L’étagère, par ordre de publication",
  "shelfText": "Les douze livres en couleurs ont paru entre 1889 et 1910. « The Arabian Nights Entertainments », publié en 1898, se place ici entre le « Pink » et le « Grey » car c’est là sa place chronologique.",
  "coverHead": "Les couvertures",
  "coverText": "Les livres de Lang montrent leur couverture ou page de titre d’époque, numérisée d’après une édition Longmans ; les volumes Beyond Lang ont de nouvelles couvertures créées pour cette section. La plupart des volumes de Lang reprennent aussi les illustrations intérieures d’Henry J. Ford.",
  "readingGuideTitle": "Guide de lecture",
  "guidanceByAgeTitle": "Âge de lecture des contes",
  "guidanceByAgeHint": "Choisissez un niveau pour voir les contes correspondants dans le sommaire.",
  "guidanceAllBands": "Tous les niveaux",
  "guidanceLegendIntro": "Chaque conte a sa propre fiche : niveau, médiation et contenus.",

  "bandLabel": "Niveau",
  "bandA": "A · 4+ petite enfance",
  "bandB": "B · 6+ premières lectures",
  "bandC": "C · 8+ lecteurs autonomes",
  "bandD": "D · 11+ préadolescents",
  "bandE": "E · 14+ adolescents et adultes",
  "mediationLabel": "Médiation",
  "mediationNone": "aucune",
  "mediationAdvised": "conseillée",
  "mediationRequired": "nécessaire",
  "tagPaura": "Peur",
  "tagViolenza": "Violence",
  "tagMorte": "Mort",
  "tagCrudelta": "Cruauté",
  "tagSessualita": "Sexualité",
  "tagSacro": "Religion et sacré",
  "tagAlcol": "Alcool et substances",
  "tagStereotipi": "Stéréotypes d’époque",
  "tagMorale": "Morale et punition",
  "guidancePilotNote": "Proposition automatique — pas encore révisée par une personne.",
  "filterBand": "Niveau",
  "filterMediation": "Médiation",
  "bandNone": "Non classé",
  "guidanceReportLink": "Signaler ou contester cette fiche",
  "guidanceUnavailablePdf": "Guide de lecture indisponible : volume numérisé, texte non classé.",
  "guidanceCrossAgree": "Contrôle croisé automatique : concordant (pas une révision humaine).",
  "guidanceCrossDiffer": "Contrôle croisé automatique : discordant — à revoir (pas une révision humaine).",
  "guidanceAgeLabel": "Âge de lecture",
  "guidanceContentsLabel": "Contenus principaux",
  "guidanceOpen": "Ouvrir le guide",
  "guidanceClose": "Fermer le guide",
  "guidanceAutoShort": "Proposition automatique",
  "guidanceOtherSignals": "autres signaux dans la fiche : {n}",
  "guidanceNoSignals": "Aucun contenu sensible",
  "guidanceProfile": "Profil des contenus",
  "guidanceIntensity": "Intensité de 0 à 3",
  "guidanceHowRead": "Comment le lire",
  "guidanceForm": "Forme",
  "guidanceRegister": "Registre",
  "guidanceScoreAria": "Intensité {n} sur 3.",
  "guidanceCrossAgreeDiff": "Contrôle croisé automatique : concordant sur le niveau et la médiation ; {n} scores de sensibilité sur 9 diffèrent. Pas une révision humaine.",
  "guidanceCrossAgreeAll": "Contrôle croisé automatique : concordant sur le niveau, la médiation et les 9 scores de sensibilité. Pas une révision humaine.",
  "guidanceCrossDifferDetail": "Contrôle croisé automatique : discordant (seconde lecture : niveau {band}, médiation {med}) ; à revoir. Pas une révision humaine.",
  "formVerseFrame": "en vers, avec cadre",
  "formVerse": "en vers",
  "formFrame": "en prose, avec cadre",
  "formProse": "en prose",
  "regMoralistico": "moraliste",
  "regUmoristico": "humoristique",
  "regOrrorifico": "horrifique",
  "regFavolistico": "merveilleux",
  "regAvventuroso": "aventureux",
  "regSentimentale": "sentimental",

  "guidanceLength": "Longueur",
  "guidanceTime": "Lecture à voix haute",
  "guidanceComplexity": "Complexité",
  "guidanceEnding": "Fin",
  "guidanceWhy": "Motif de la classification",
  "lenBreve": "courte",
  "lenMedia": "moyenne",
  "lenLunga": "longue",
  "cxSemplice": "simple",
  "cxMedia": "moyenne",
  "cxComplessa": "complexe",
  "endLieto": "heureux",
  "endAgrodolce": "doux-amer",
  "endTragico": "tragique",
  "endAperto": "ouvert",
  "minUnit": "min",
  "projectVersionNote": "Version du projet : les traductions sont automatiques et révisées éditorialement ; ce n’est pas une édition critique.",
  "trustHeading": "Confiance et méthode",
  "trustMethodLink": "Méthode, limites et vérifications",
  "trustReportLink": "Signaler une erreur ou proposer une correction",
  "trustCitation": "Comment citer : The Lang Folktale Library, titre de la notice, adresse de la page, date de consultation.",
  "trustPrivacy": "Site statique : sans publicité, sans compte et sans suivi.",
  "trustContent": "Note pour les familles et les écoles : les contes peuvent contenir de la violence, de la cruauté ou des thèmes moraux et religieux ; choisissez selon l’âge.",
  "sourceTitle": "Sources et crédits",
  "sourceText": "Les livres de Lang proviennent des eBooks Project Gutenberg des éditions Longmans, avec des couvertures et pages de titre numérisées d’anciennes éditions Longmans ; leurs textes italiens, français, allemands, espagnols et portugais sont des traductions d’accompagnement préparées pour ce site. Les recueils Beyond Lang proviennent de Project Gutenberg, Wikisource, Internet Archive et Internet Sacred Text Archive ; leurs textes anglais sont du domaine public et leurs traductions ont été préparées pour ce site. Les années des livres sont celles de leur première publication.",
  "langCredit": "Édité par Andrew Lang, une grande partie de la traduction et de l’adaptation étant attribuée dans ses préfaces à Leonora Blanche Lang.",
  "langPhotoAlt": "Andrew Lang et Leonora Blanche Lang dans un portrait réimaginé",
  "langPhotoCaption": "Image réimaginée : reconstitution imaginaire réalisée à partir d’une photographie d’Andrew Lang et d’un portrait de Leonora Blanche Lang.",
  "openBook": "Ouvrir",
  "year": "Année",
  "sourceEbook": "eBook Project Gutenberg",
  "inText": "Illustrations intérieures des textes de lecture",
  "docSub": "Before Lang, Andrew Lang et Beyond Lang en six langues",
  "navSummaries": "Résumés",
  "summariesHead": "L’archive des résumés",
  "summariesStand": "Chaque conte de la bibliothèque avec un court résumé de l’intrigue, sa langue, son type ATU lorsqu’il est connu, ses motifs et son origine.",
  "summary": "Résumé",
  "atuLabel": "Type ATU",
  "chapterLabel": "Chapitre",
  "genreLabel": "Genre",
  "tagsLabel": "Motifs",
  "originLabel": "Origine",
  "sourceLabel": "Source",
  "variantsLabel": "Même type dans Lang",
  "filterBook": "Livre",
  "filterChapter": "Chapitre ATU",
  "filterGenre": "Genre",
  "allOption": "Tous",
  "searchFull": "Chercher aussi dans le texte intégral",
  "searchLoading": "Recherche…",
  "searchKeysHint": "Tapez n’importe quel mot : un titre, un personnage, un lieu. Ou choisissez un filtre ci-dessous.",
  "chAnimal": "Contes d’animaux",
  "chMagic": "Contes de magie",
  "chReligious": "Contes religieux",
  "chRealistic": "Contes réalistes",
  "chOgre": "Contes de l’ogre stupide",
  "chAnecdote": "Anecdotes et plaisanteries",
  "chFormula": "Contes à formule",
  "genreFairytale": "Conte de fées",
  "genreAnimaltale": "Conte d’animaux",
  "genrePoetry": "Poésie",
  "genreTruestory": "Histoire vraie",
  "genreAnimalstory": "Histoire d’animaux",
  "genreRomance": "Roman",
  "genrePrincestale": "Princes et princesses",
  "genreHero": "Légende héroïque",
  "genreSaint": "Légende hagiographique",
  "genreStrange": "Histoire étrange",
  "genreMixed": "Histoires diverses",
  "regEurope": "Europe",
  "regAfrica": "Afrique",
  "regAsia": "Asie",
  "regAmericas": "Les Amériques",
  "regMiddleEast": "Moyen-Orient et Asie centrale",
  "regCeltic": "Pays celtes",
  "regOceania": "Océanie",
  "regUnknown": "Inconnue",
  "tagAnimals": "animaux",
  "tagMagic": "magie",
  "tagRoyalty": "royauté",
  "tagJourney": "voyage",
  "tagTrick": "ruse",
  "tagLove": "amour",
  "tagDanger": "danger",
  "tagFamily": "famille",
  "tagTransform": "métamorphose",
  "tagReward": "trésor",
  "tagFaith": "foi",
  "tagHumour": "humour",
  "tagNature": "nature",
  "searchFilters": "Filtres",
  "clearFilters": "Retirer les filtres",
  "searchSuggest": "Aucun résultat exact. Vouliez-vous dire :",
  "readTale": "Lire le conte",
  "archiveSearchPh": "Filtrer les résumés…",
  "chipCinderella": "Cendrillon",
  "chipMagic": "magie",
  "chipAnimals": "animaux",
  "chipPoetry": "poésie",
  "chipWolf": "loup",
  "navSearch": "Recherche",
  "searchHead": "Rechercher dans les contes",
  "searchStand": "Un seul champ pour les titres, résumés, types ATU, motifs, origines et textes intégraux, dans les six langues.",
  "searchSubmit": "Chercher",
  "homeSearchLabel": "Que cherchez-vous ?",
  "homeSearchPh": "Titre, personnage, thème…",
  "sidebarSearchHint": "Appuyez sur Entrée ou Chercher pour ouvrir la page de recherche complète.",
  "searchEmptyHint": "Tapez un mot ci-dessus ou choisissez un filtre. Chaque résultat s’ouvre en un clic.",
  "browseSummaries": "Parcourir l’archive des résumés",
  "searchPageHint": "Tapez n’importe quel mot : un titre, un personnage, un lieu. Les filtres ci-dessous fonctionnent même sans texte."
 },
 "de": {
  "showHideTales": "Geschichten ein- oder ausblenden in",
  "readingLangGroup": "Sprache und Lesen",
  "storyLanguage": "Sprache der Geschichte",
  "textSize": "Textgröße",
  "bookIntro": "Öffne eine Geschichte aus dem Inhaltsverzeichnis unten oder beginne mit der ersten und folge dem Buch über die Links am Ende jeder Geschichte.",
  "openIllustration": "Illustration öffnen",
  "loadMore": "Mehr Geschichten anzeigen",
  "skip": "Zum Lesebereich springen",
  "contents": "Inhalt",
  "brand": "The Lang Folktale Library",
  "bgLabel": "Lesehintergrund",
  "bgPaper": "Porzellanpapier",
  "bgSepia": "Sepiapapier",
  "bgSage": "Salbeipapier",
  "bgNotte": "Nachthintergrund",
  "brandSub": "Before Lang · Andrew Lang · Beyond Lang",
  "navHome": "Bücher",
  "navLang": "Lang und seine Zeit",
  "navBeyond": "Beyond Lang",
  "beyondHead": "Beyond Lang",
  "beyondShelfHead": "Die Sammlungen",
  "beyondStand": "Neunzehn Sammlungen von Märchen und Legenden jenseits von Andrew Langs bunten Büchern: von China, Korea und Japan bis Finnland, Dänemark, Westafrika, die Philippinen, die Türkei, Tibet, Lateinamerika, Australien und Rumänien, in sechs Sprachen.",
  "beyondNote": "Sammlungen außerhalb von Langs fünfundzwanzig Büchern. Die Seitenleiste zeigt nur diesen Abschnitt.",
  "beyondText": "Neunzehn gemeinfreie Sammlungen und 744 Märchen, von China und Korea bis Finnland und Dänemark, von Westafrika bis zu den Philippinen, von der Türkei bis Tibet, von Lateinamerika bis Australien und Rumänien — alle in sechs Sprachen zu lesen.",
  "beyondBack": "Zurück zur Lang Folktale Library",
  "beyondPresentHead": "Der Abschnitt",
  "beyondPresentP1": "Beyond Lang ist ein eigenes Regal: neunzehn gemeinfreie Sammlungen von Märchen und Legenden außerhalb der fünfundzwanzig Bücher von Andrew Lang. Es sind keine Nacherzählungen Langs, sondern eigenständige Sammlungen aus den Jahren 1896 bis 1925, ausgewählt, um die Landkarte der bunten Märchenbücher nach China, Korea, Japan, auf die Philippinen, in die jüdische Tradition, in die Türkei, nach Tibet, Mexiko und Peru, Australien, Rumänien, Finnland, Dänemark und Westafrika zu erweitern.",
  "beyondPresentP2": "Der Abschnitt versammelt 744 Märchen. Jedes Märchen ist in allen sechs Sprachen der Seite verfügbar — Englisch, Italienisch, Französisch, Deutsch, Spanisch und Portugiesisch — mit demselben Leser, denselben typografischen Steuerungen, Zusammenfassungen, ATU-Klassifikation, wo bekannt, und demselben Suchindex wie die Lang-Bibliothek. Jede Sammlung hat ihre eigene Buchseite, ihren Umschlag und ihr Inhaltsverzeichnis; die Seitenleiste auf diesen Seiten zeigt nur Beyond-Lang-Titel, sodass das neue Regal für sich gelesen werden kann.",
  "beyondPresentP3": "Die englischen Texte stammen aus Project Gutenberg, Wikisource, dem Internet Archive und dem Internet Sacred Text Archive; sie sind gemeinfrei. Die Übersetzungen wurden für diese Seite erstellt. Nutzen Sie die Suchseite, um die ganze Bibliothek zu durchsuchen, oder öffnen Sie eine der Sammlungen unten und beginnen Sie zu lesen.",
  "beyondStatCollections": "Sammlungen",
  "beyondStatTales": "Märchen",
  "beyondStatLanguages": "Sprachen",
  "beyondStatYears": "Erscheinungsjahre",
  "beyondCredit": "Beyond Lang · gemeinfreie Sammlungen, für diese Seite in sechs Sprachen übersetzt.",

  "navGuide": "Leseführer",
  "sidebarTitle": "Alle Märchen",
  "sidebarNote": "Andrew Langs fünfundzwanzig Bücher in zwei Gruppen. Tippen Sie auf einen Buchtitel, um seine Seite zu öffnen. Nutzen Sie + , um jedes Märchen zu sehen.",
  "searchLabel": "Geschichte suchen",
  "searchPh": "Versuche: Aschenputtel, Wolf, Magie…",
  "clear": "Löschen",
  "close": "Schließen",
  "sideYears": "1844 bis 1912",
  "sideGuide": "Anleitung zum Lesen",
  "tales": "Märchen",
  "tale": "Märchen",
  "book": "Buch",
  "books": "Bücher",
  "illustrations": "Illustrationen",
  "bookPage": "Buchseite",
  "readFirst": "Lies das erste Märchen",
  "backBooks": "Alle Bücher",
  "contentsWord": "Inhaltsverzeichnis",
  "preface": "Vorwort",
  "previous": "Vorheriges Märchen",
  "next": "Nächstes Märchen",
  "backToBook": "Zurück zum Buch",
  "words": "Wörter",
  "inThisBook": "in diesem Buch",
  "storyOf": "Märchen",
  "figure": "Illustration",
  "figures": "Illustrationen",
  "decrease": "Textgröße verkleinern",
  "increase": "Textgröße vergrößern",
  "loading": "Märchen wird geladen...",
  "loadError": "Das Märchen konnte nicht geladen werden. Vergewissern Sie sich, dass die Datendateien neben dieser Seite liegen, und versuchen Sie es erneut.",
  "retry": "Erneut versuchen",
  "notFound": "Diese Seite existiert nicht in der Bibliothek.",
  "results": "Ergebnisse",
  "noResults": "Kein Märchen entspricht dieser Suche in einer der sechs Sprachen.",
  "searchHint": "Titel, Zusammenfassungen, ATU-Typen, Motive und Herkünfte werden in allen sechs Sprachen durchsucht. Volltextsuche über das Kästchen unten.",
  "homeHead": "Vierundvierzig Bücher, ein Lesesaal.",
  "homeStand": "Die farbigen Märchenbücher von Andrew Lang, The Arabian Nights, die zwölf Begleitbände und die neunzehn Beyond-Lang-Sammlungen, Seite an Seite in sechs Sprachen gelesen.",
  "homeMotto": "Märchen sind die älteste Art, wie wir Menschen einander erzählen, wer wir sind, woher wir kommen und worauf wir hoffen.",
  "homePurposeHead": "Wozu diese Seite da ist",
  "homePurpose": "Diese Seite versammelt die Märchen, die Andrew und Leonora Lang herausgegeben haben, und andere Volkserzählungen aus aller Welt, damit man sie in sechs Sprachen lesen, vergleichen und weitergeben kann. Das Ziel ist einfach: Diese Geschichten sollen für alle erreichbar bleiben, die sie lesen möchten.",
  "homeContentsHead": "Was du hier findest",
  "homeContents": "Die fünfundzwanzig Bücher von Andrew und Leonora Lang — die zwölf bunten Märchenbücher, Die Geschichten aus Tausendundeiner Nacht und die zwölf Bände der Anderen Erzählungen — dazu die neunzehn Beyond-Lang-Sammlungen. Jedes Märchen gibt es hier auf Englisch, Italienisch, Französisch, Deutsch, Spanisch und Portugiesisch, mit den Illustrationen der Originalausgaben und drei Bänden als PDF-Scans.",
  "homeNote": "Wählen Sie ein Buch aus dem Regal oder öffnen Sie die Seitenleiste und wählen Sie ein Märchen aus. Die Sprach-Tabs oben im Lesebereich wechseln sowohl das Märchen als auch die Sprache der Seite darum herum.",
  "startReading": "Jetzt lesen",
  "readGuide": "So lesen Sie diese Seite",
  "statBooks": "Bücher",
  "statTales": "Zu lesende Einträge",
  "statFigs": "Innenillustrationen",
  "statYears": "Erstes bis letztes Buch der Bibliothek",
  "statRange": "1889 bis 1925",
  "poem": "Gedicht",
  "poems": "Gedichte",
  "otherHead": "Andere Erzählungen",
  "otherNote": "Zwölf Begleitbände, 1891 bis 1913.",
  "openPdf": "Das Original-PDF lesen",
  "pdfNote": "Originalscan: öffnet sich im PDF-Viewer des Browsers auf der Seite des Märchens.",
  "format": "Format",
  "pdfScan": "PDF (Originalscan)",
  "sideColouredHead": "Die bunten Märchenbücher",
  "otherText": "Zwölf weitere Bände aus derselben Longmans-Reihe, 1891 bis 1913: Gedichte, wahre Geschichten, Tiergeschichten, Romanzen, Prinzen und Helden sowie das posthum erschienene Strange Story Book, das die Reihe abschließt. Drei davon, für die keine Textausgabe existiert, werden als originalgetreue PDF-Scans der Originalausgaben präsentiert und im PDF-Viewer des Browsers geöffnet.",
  "shelfHead": "Das Regal in Erscheinungsreihenfolge",
  "shelfText": "Die zwölf Farbbücher erschienen zwischen 1889 und 1910. Die Arabian Nights Entertainments, 1898 veröffentlicht, steht hier zwischen dem rosa und dem grauen Buch, weil es dort zeitlich hingehört.",
  "coverHead": "Die Einbände",
  "coverText": "Die Lang-Bände zeigen ihre frühen Cover oder Titelseiten aus Longmans-Ausgaben; die Beyond-Lang-Bände tragen neue, für diesen Abschnitt gestaltete Cover. Die meisten Lang-Bände enthalten zudem die Innenillustrationen von Henry J. Ford.",
  "readingGuideTitle": "Lesehinweis",
  "guidanceByAgeTitle": "Lesealter der Märchen",
  "guidanceByAgeHint": "Wählen Sie eine Stufe, um passende Märchen im Inhalt zu sehen.",
  "guidanceAllBands": "Alle Stufen",
  "guidanceLegendIntro": "Jedes Märchen hat seinen eigenen Eintrag: Stufe, Begleitung und Inhalte.",

  "bandLabel": "Stufe",
  "bandA": "A · 4+ frühe Kindheit",
  "bandB": "B · 6+ erste Lektüre",
  "bandC": "C · 8+ selbstständige Leser",
  "bandD": "D · 11+ Jugendliche",
  "bandE": "E · 14+ Jugendliche und Erwachsene",
  "mediationLabel": "Begleitung",
  "mediationNone": "keine",
  "mediationAdvised": "empfohlen",
  "mediationRequired": "erforderlich",
  "tagPaura": "Angst",
  "tagViolenza": "Gewalt",
  "tagMorte": "Tod",
  "tagCrudelta": "Grausamkeit",
  "tagSessualita": "Sexualität",
  "tagSacro": "Religion und Sakrales",
  "tagAlcol": "Alkohol und Substanzen",
  "tagStereotipi": "Zeittypische Stereotype",
  "tagMorale": "Moral und Strafe",
  "guidancePilotNote": "Automatischer Vorschlag — noch nicht von einer Person geprüft.",
  "filterBand": "Stufe",
  "filterMediation": "Begleitung",
  "bandNone": "Nicht klassifiziert",
  "guidanceReportLink": "Diesen Eintrag melden oder anfechten",
  "guidanceUnavailablePdf": "Lesehinweis nicht verfügbar: gescannter Band, Text nicht klassifiziert.",
  "guidanceCrossAgree": "Automatischer Abgleich: übereinstimmend (keine menschliche Prüfung).",
  "guidanceCrossDiffer": "Automatischer Abgleich: abweichend — zu prüfen (keine menschliche Prüfung).",
  "guidanceAgeLabel": "Lesealter",
  "guidanceContentsLabel": "Wichtigste Inhalte",
  "guidanceOpen": "Hinweis öffnen",
  "guidanceClose": "Hinweis schließen",
  "guidanceAutoShort": "Automatischer Vorschlag",
  "guidanceOtherSignals": "weitere Signale im Hinweis: {n}",
  "guidanceNoSignals": "Keine sensiblen Inhalte",
  "guidanceProfile": "Profil der Inhalte",
  "guidanceIntensity": "Intensität von 0 bis 3",
  "guidanceHowRead": "Wie es sich liest",
  "guidanceForm": "Form",
  "guidanceRegister": "Register",
  "guidanceScoreAria": "Intensität {n} von 3.",
  "guidanceCrossAgreeDiff": "Automatischer Abgleich: übereinstimmend bei Stufe und Begleitung; {n} von 9 Sensibilitätswerten weichen ab. Keine menschliche Prüfung.",
  "guidanceCrossAgreeAll": "Automatischer Abgleich: übereinstimmend bei Stufe, Begleitung und allen 9 Sensibilitätswerten. Keine menschliche Prüfung.",
  "guidanceCrossDifferDetail": "Automatischer Abgleich: abweichend (zweite Lesung: Stufe {band}, Begleitung {med}); zu prüfen. Keine menschliche Prüfung.",
  "formVerseFrame": "in Versen, mit Rahmen",
  "formVerse": "in Versen",
  "formFrame": "in Prosa, mit Rahmen",
  "formProse": "in Prosa",
  "regMoralistico": "moralisierend",
  "regUmoristico": "humorvoll",
  "regOrrorifico": "schauerlich",
  "regFavolistico": "märchenhaft",
  "regAvventuroso": "abenteuerlich",
  "regSentimentale": "sentimental",

  "guidanceLength": "Länge",
  "guidanceTime": "Vorlesezeit",
  "guidanceComplexity": "Komplexität",
  "guidanceEnding": "Ende",
  "guidanceWhy": "Grund der Einstufung",
  "lenBreve": "kurz",
  "lenMedia": "mittel",
  "lenLunga": "lang",
  "cxSemplice": "einfach",
  "cxMedia": "mittel",
  "cxComplessa": "komplex",
  "endLieto": "glücklich",
  "endAgrodolce": "bitter-süß",
  "endTragico": "tragisch",
  "endAperto": "offen",
  "minUnit": "Min.",
  "projectVersionNote": "Projektversion: Die Übersetzungen sind maschinell erstellt und redaktionell überarbeitet; keine kritische Ausgabe.",
  "trustHeading": "Vertrauen und Methode",
  "trustMethodLink": "Methode, Grenzen und Prüfungen",
  "trustReportLink": "Fehler melden oder Korrektur vorschlagen",
  "trustCitation": "Zitierweise: The Lang Folktale Library, Titel des Eintrags, Seitenadresse, Datum des Zugriffs.",
  "trustPrivacy": "Statische Website: keine Werbung, keine Konten, kein Tracking.",
  "trustContent": "Hinweis für Familien und Schulen: Märchen können Gewalt, Grausamkeit oder moralische und religiöse Themen enthalten; wählen Sie altersgerecht aus.",
  "sourceTitle": "Quellen und Nachweise",
  "sourceText": "Die Lang-Bücher stammen aus Project-Gutenberg-eBooks der Longmans-Ausgaben, mit Umschlägen und Titelseiten aus Scans früher Longmans-Ausgaben; ihre italienischen, französischen, deutschen, spanischen und portugiesischen Texte sind für diese Seite erstellte Begleitübersetzungen. Die Beyond-Lang-Sammlungen stammen aus Project Gutenberg, Wikisource, dem Internet Archive und dem Internet Sacred Text Archive; ihre englischen Texte sind gemeinfrei, ihre Übersetzungen wurden für diese Seite erstellt. Die Buchjahre sind die Jahre der Erstveröffentlichung.",
  "langCredit": "Herausgegeben von Andrew Lang, wobei ein Großteil der Übersetzung und Bearbeitung in seinen Vorworten Leonora Blanche Lang zugeschrieben wird.",
  "langPhotoAlt": "Andrew Lang und Leonora Blanche Lang in einem neu interpretierten Porträt",
  "langPhotoCaption": "Neu interpretiertes Bild: eine imaginäre Rekonstruktion auf der Grundlage eines Fotos von Andrew Lang und eines Porträts von Leonora Blanche Lang.",
  "openBook": "Öffnen",
  "year": "Jahr",
  "sourceEbook": "Project Gutenberg eBook",
  "inText": "Innenillustrationen in den Lesetexten",
  "docSub": "Before Lang, Andrew Lang und Beyond Lang in sechs Sprachen",
  "navSummaries": "Zusammenfassungen",
  "summariesHead": "Das Zusammenfassungsarchiv",
  "summariesStand": "Jede Geschichte der Bibliothek mit einer kurzen Inhaltsangabe, ihrer Sprache, ihrem ATU-Typ, wo bekannt, ihren Motiven und ihrer Herkunft.",
  "summary": "Zusammenfassung",
  "atuLabel": "ATU-Typ",
  "chapterLabel": "Kapitel",
  "genreLabel": "Gattung",
  "tagsLabel": "Motive",
  "originLabel": "Herkunft",
  "sourceLabel": "Quelle",
  "variantsLabel": "Gleicher Typ bei Lang",
  "filterBook": "Buch",
  "filterChapter": "ATU-Kapitel",
  "filterGenre": "Gattung",
  "allOption": "Alle",
  "searchFull": "Auch im Volltext suchen",
  "searchLoading": "Suche läuft…",
  "searchKeysHint": "Gib irgendein Wort ein: einen Titel, eine Figur, einen Ort. Oder wähle unten einen Filter.",
  "chAnimal": "Tiergeschichten",
  "chMagic": "Zaubermärchen",
  "chReligious": "Religiöse Märchen",
  "chRealistic": "Realistische Märchen",
  "chOgre": "Geschichten vom dummen Riesen",
  "chAnecdote": "Anekdoten und Schwänke",
  "chFormula": "Formelmärchen",
  "genreFairytale": "Märchen",
  "genreAnimaltale": "Tiergeschichte",
  "genrePoetry": "Dichtung",
  "genreTruestory": "Wahre Geschichte",
  "genreAnimalstory": "Tiergeschichte",
  "genreRomance": "Ritterroman",
  "genrePrincestale": "Prinzen und Prinzessinnen",
  "genreHero": "Heldensage",
  "genreSaint": "Heiligenlegende",
  "genreStrange": "Seltsame Geschichte",
  "genreMixed": "Vermischte Geschichten",
  "regEurope": "Europa",
  "regAfrica": "Afrika",
  "regAsia": "Asien",
  "regAmericas": "Amerika",
  "regMiddleEast": "Naher Osten und Zentralasien",
  "regCeltic": "Keltische Länder",
  "regOceania": "Ozeanien",
  "regUnknown": "Unbekannt",
  "tagAnimals": "Tiere",
  "tagMagic": "Magie",
  "tagRoyalty": "Königtum",
  "tagJourney": "Reise",
  "tagTrick": "List",
  "tagLove": "Liebe",
  "tagDanger": "Gefahr",
  "tagFamily": "Familie",
  "tagTransform": "Verwandlung",
  "tagReward": "Schatz",
  "tagFaith": "Glaube",
  "tagHumour": "Humor",
  "tagNature": "Natur",
  "searchFilters": "Filter",
  "clearFilters": "Filter entfernen",
  "searchSuggest": "Kein genauer Treffer. Meintest du:",
  "readTale": "Geschichte lesen",
  "archiveSearchPh": "Zusammenfassungen filtern…",
  "chipCinderella": "Aschenputtel",
  "chipMagic": "Magie",
  "chipAnimals": "Tiere",
  "chipPoetry": "Dichtung",
  "chipWolf": "Wolf",
  "navSearch": "Suche",
  "searchHead": "Die Geschichten durchsuchen",
  "searchStand": "Ein Feld für Titel, Zusammenfassungen, ATU-Typen, Motive, Herkünfte und Volltexte in allen sechs Sprachen.",
  "searchSubmit": "Suchen",
  "homeSearchLabel": "Wonach suchst du?",
  "homeSearchPh": "Titel, Figur, Thema…",
  "sidebarSearchHint": "Enter drücken oder Suchen wählen, um die vollständige Suchseite zu öffnen.",
  "searchEmptyHint": "Gib oben ein Wort ein oder wähle einen Filter. Jedes Ergebnis öffnet sich mit einem Klick.",
  "browseSummaries": "Das Zusammenfassungsarchiv durchsuchen",
  "searchPageHint": "Gib irgendein Wort ein: einen Titel, eine Figur, einen Ort. Die Filter unten funktionieren auch ohne Eingabe."
 },
 "es": {
  "showHideTales": "Mostrar u ocultar los cuentos de",
  "readingLangGroup": "Lengua y lectura",
  "storyLanguage": "Lengua del cuento",
  "textSize": "Tamaño del texto",
  "bookIntro": "Abre un cuento del índice de abajo, o empieza por el primero y sigue el libro con los enlaces al final de cada cuento.",
  "openIllustration": "Abrir ilustración",
  "loadMore": "Mostrar más cuentos",
  "skip": "Saltar a la zona de lectura",
  "contents": "Índice",
  "brand": "The Lang Folktale Library",
  "bgLabel": "Fondo de lectura",
  "bgPaper": "Papel porcelana",
  "bgSepia": "Papel sepia",
  "bgSage": "Papel salvia",
  "bgNotte": "Fondo nocturno",
  "brandSub": "Before Lang · Andrew Lang · Beyond Lang",
  "navHome": "Libros",
  "navLang": "Lang y su época",
  "navBeyond": "Beyond Lang",
  "beyondHead": "Beyond Lang",
  "beyondShelfHead": "Las colecciones",
  "beyondStand": "Diecinueve colecciones de cuentos y leyendas fuera de los libros de colores de Andrew Lang: de China, Corea y Japón a Finlandia, Dinamarca, África occidental, Filipinas, Turquía, Tíbet, América latina, Australia y Rumanía, en seis lenguas.",
  "beyondNote": "Colecciones ajenas a los veinticinco libros de Lang. La barra lateral muestra solo esta sección.",
  "beyondText": "Diecinueve colecciones de dominio público y 744 cuentos, de China y Corea a Finlandia y Dinamarca, de África occidental a Filipinas, de Turquía a Tíbet, de América latina a Australia y Rumanía — todos para leer en seis lenguas.",
  "beyondBack": "Volver a la Lang Folktale Library",
  "beyondPresentHead": "La sección",
  "beyondPresentP1": "Beyond Lang es una estantería propia: diecinueve colecciones de cuentos y leyendas de dominio público que quedan fuera de los veinticinco libros de Andrew Lang. No son recreaciones de Lang, sino colecciones independientes publicadas entre 1896 y 1925, elegidas para ampliar el mapa de los libros de colores hacia China, Corea, Japón, Filipinas, la tradición judía, Turquía, Tíbet, México y Perú, Australia, Rumanía, Finlandia, Dinamarca y África occidental.",
  "beyondPresentP2": "La sección reúne 744 cuentos. Cada cuento está disponible en las seis lenguas del sitio —inglés, italiano, francés, alemán, español y portugués— con el mismo lector, los mismos controles tipográficos, resúmenes, clasificación ATU cuando se conoce y el mismo índice de búsqueda que la biblioteca Lang. Cada colección tiene su propia página, portada e índice; la barra lateral de estas páginas muestra solo los títulos de Beyond Lang, para que la nueva estantería pueda leerse por separado.",
  "beyondPresentP3": "Los textos ingleses proceden de Project Gutenberg, Wikisource, Internet Archive e Internet Sacred Text Archive; son de dominio público. Las traducciones se prepararon para este sitio. Usa la página Buscar para buscar en toda la biblioteca, o abre una de las colecciones de abajo y empieza a leer.",
  "beyondStatCollections": "colecciones",
  "beyondStatTales": "cuentos",
  "beyondStatLanguages": "lenguas",
  "beyondStatYears": "años de publicación",
  "beyondCredit": "Beyond Lang · colecciones de dominio público, traducidas para este sitio en seis lenguas.",

  "navGuide": "Guía de lectura",
  "sidebarTitle": "Todos los cuentos",
  "sidebarNote": "Los veinticinco libros de Andrew Lang en dos grupos. Pulsa el título de un libro para abrir su página. Usa + para ver todos los cuentos.",
  "searchLabel": "Buscar un cuento",
  "searchPh": "Prueba: Cenicienta, lobo, magia…",
  "clear": "Borrar",
  "close": "Cerrar",
  "sideYears": "1844 a 1912",
  "sideGuide": "Cómo leer",
  "tales": "cuentos",
  "tale": "cuento",
  "book": "libro",
  "books": "libros",
  "illustrations": "ilustraciones",
  "bookPage": "Página del libro",
  "readFirst": "Leer el primer cuento",
  "backBooks": "Todos los libros",
  "contentsWord": "Índice",
  "preface": "Prefacio",
  "previous": "Cuento anterior",
  "next": "Siguiente cuento",
  "backToBook": "Volver al libro",
  "words": "palabras",
  "inThisBook": "en este libro",
  "storyOf": "Cuento",
  "figure": "ilustración",
  "figures": "ilustraciones",
  "decrease": "Reducir el tamaño del texto",
  "increase": "Aumentar el tamaño del texto",
  "loading": "Cargando el cuento...",
  "loadError": "El cuento no se ha podido cargar. Comprueba que los archivos de datos están junto a esta página y vuelve a intentarlo.",
  "retry": "Intentarlo de nuevo",
  "notFound": "Esta página no existe en la biblioteca.",
  "results": "resultados",
  "noResults": "Ningún cuento coincide con esa búsqueda en ninguno de los seis idiomas.",
  "searchHint": "Se buscan títulos, resúmenes, tipos ATU, motivos y orígenes en las seis lenguas. Activa la búsqueda en el texto completo abajo.",
  "homeHead": "Cuarenta y cuatro libros, una sala de lectura.",
  "homeStand": "Los libros de hadas de colores de Andrew Lang, The Arabian Nights, los doce volúmenes complementarios y las diecinueve colecciones Beyond Lang, para leer en paralelo en seis idiomas.",
  "homeMotto": "Los cuentos son la forma más antigua que tenemos los seres humanos de contar quiénes somos, de dónde venimos y qué esperamos.",
  "homePurposeHead": "Para qué sirve este sitio",
  "homePurpose": "Este sitio reúne los cuentos editados por Andrew y Leonora Lang y otras colecciones populares de todo el mundo, para que se puedan leer, comparar y transmitir en seis idiomas. La idea es sencilla: que estas historias sigan al alcance de cualquiera que quiera leerlas.",
  "homeContentsHead": "Qué vas a encontrar aquí",
  "homeContents": "Los veinticinco libros de Andrew y Leonora Lang — los doce libros de hadas de colores, Las mil y una noches y los doce volúmenes de Otros cuentos — y las diecinueve colecciones Beyond Lang. Todos los cuentos están aquí en inglés, italiano, francés, alemán, español y portugués, con las ilustraciones de las ediciones originales y tres volúmenes en PDF.",
  "homeNote": "Elige un libro de la estantería o abre la barra lateral y escoge un cuento. Las pestañas de idioma de la parte superior del lector cambian tanto el cuento como el idioma del sitio que lo rodea.",
  "startReading": "Empezar a leer",
  "readGuide": "Cómo leer este sitio",
  "statBooks": "libros",
  "statTales": "entradas para leer",
  "statFigs": "ilustraciones interiores",
  "statYears": "del primer al último libro de la biblioteca",
  "statRange": "1889 a 1925",
  "poem": "Poema",
  "poems": "poemas",
  "otherHead": "Otros cuentos",
  "otherNote": "Doce volúmenes complementarios, de 1891 a 1913.",
  "openPdf": "Leer el PDF original",
  "pdfNote": "Escaneo original: se abre en el visor de PDF del navegador en la página del cuento.",
  "format": "Formato",
  "pdfScan": "PDF (escaneo original)",
  "sideColouredHead": "Los libros de hadas de colores",
  "otherText": "Doce volúmenes más de la misma serie de Longmans, de 1891 a 1913: poemas, historias verdaderas, historias de animales, romances, príncipes y héroes, y el póstumo Strange Story Book que cierra la serie. Tres de ellos, de los que no existe edición de texto, se presentan como fieles escaneos en PDF de las ediciones originales, que se abren en el visor de PDF del navegador.",
  "shelfHead": "La estantería, por orden de publicación",
  "shelfText": "Los doce libros de colores aparecieron entre 1889 y 1910. The Arabian Nights Entertainments, publicado en 1898, se sitúa aquí entre los libros Pink y Grey porque ese es el lugar que le corresponde cronológicamente.",
  "coverHead": "Las portadas",
  "coverText": "Los libros de Lang muestran su portada o portadilla original, escaneada de una edición de Longmans; los volúmenes Beyond Lang llevan nuevas portadas creadas para esta sección. La mayoría de los volúmenes de Lang incluyen también las ilustraciones interiores de Henry J. Ford.",
  "readingGuideTitle": "Guía de lectura",
  "guidanceByAgeTitle": "Edad de lectura de los cuentos",
  "guidanceByAgeHint": "Elige una franja para ver los cuentos correspondientes en el índice.",
  "guidanceAllBands": "Todas las franjas",
  "guidanceLegendIntro": "Cada cuento tiene su propia ficha: franja, mediación y contenidos.",

  "bandLabel": "Franja",
  "bandA": "A · 4+ primera infancia",
  "bandB": "B · 6+ primeras lecturas",
  "bandC": "C · 8+ lectores autónomos",
  "bandD": "D · 11+ preadolescentes",
  "bandE": "E · 14+ adolescentes y adultos",
  "mediationLabel": "Mediación",
  "mediationNone": "ninguna",
  "mediationAdvised": "recomendada",
  "mediationRequired": "necesaria",
  "tagPaura": "Miedo",
  "tagViolenza": "Violencia",
  "tagMorte": "Muerte",
  "tagCrudelta": "Crueldad",
  "tagSessualita": "Sexualidad",
  "tagSacro": "Religión y sagrado",
  "tagAlcol": "Alcohol y sustancias",
  "tagStereotipi": "Estereotipos de época",
  "tagMorale": "Moral y castigo",
  "guidancePilotNote": "Propuesta automática — aún no revisada por una persona.",
  "filterBand": "Franja",
  "filterMediation": "Mediación",
  "bandNone": "Sin clasificar",
  "guidanceReportLink": "Informar o impugnar esta ficha",
  "guidanceUnavailablePdf": "Guía de lectura no disponible: volumen escaneado, texto sin clasificar.",
  "guidanceCrossAgree": "Control cruzado automático: coincidente (no es revisión humana).",
  "guidanceCrossDiffer": "Control cruzado automático: discrepante — a revisar (no es revisión humana).",
  "guidanceAgeLabel": "Edad de lectura",
  "guidanceContentsLabel": "Contenidos principales",
  "guidanceOpen": "Abrir la guía",
  "guidanceClose": "Cerrar la guía",
  "guidanceAutoShort": "Propuesta automática",
  "guidanceOtherSignals": "más señales en la ficha: {n}",
  "guidanceNoSignals": "Ningún contenido sensible",
  "guidanceProfile": "Perfil de los contenidos",
  "guidanceIntensity": "Intensidad de 0 a 3",
  "guidanceHowRead": "Cómo se lee",
  "guidanceForm": "Forma",
  "guidanceRegister": "Registro",
  "guidanceScoreAria": "Intensidad {n} sobre 3.",
  "guidanceCrossAgreeDiff": "Control cruzado automático: coincidente en franja y mediación; {n} puntuaciones de sensibilidad de 9 difieren. No es revisión humana.",
  "guidanceCrossAgreeAll": "Control cruzado automático: coincidente en franja, mediación y las 9 puntuaciones de sensibilidad. No es revisión humana.",
  "guidanceCrossDifferDetail": "Control cruzado automático: discrepante (segunda lectura: franja {band}, mediación {med}); a revisar. No es revisión humana.",
  "formVerseFrame": "en verso, con marco",
  "formVerse": "en verso",
  "formFrame": "en prosa, con marco",
  "formProse": "en prosa",
  "regMoralistico": "moralista",
  "regUmoristico": "humorístico",
  "regOrrorifico": "terrorífico",
  "regFavolistico": "fabuloso",
  "regAvventuroso": "aventurero",
  "regSentimentale": "sentimental",

  "guidanceLength": "Longitud",
  "guidanceTime": "Lectura en voz alta",
  "guidanceComplexity": "Complejidad",
  "guidanceEnding": "Final",
  "guidanceWhy": "Motivo de la clasificación",
  "lenBreve": "breve",
  "lenMedia": "media",
  "lenLunga": "larga",
  "cxSemplice": "sencilla",
  "cxMedia": "media",
  "cxComplessa": "compleja",
  "endLieto": "feliz",
  "endAgrodolce": "agridulce",
  "endTragico": "trágico",
  "endAperto": "abierto",
  "minUnit": "min",
  "projectVersionNote": "Versión del proyecto: las traducciones son automáticas y revisadas editorialmente; no es una edición crítica.",
  "trustHeading": "Confianza y método",
  "trustMethodLink": "Método, límites y verificaciones",
  "trustReportLink": "Informar de un error o proponer una corrección",
  "trustCitation": "Cómo citar: The Lang Folktale Library, título de la entrada, dirección de la página, fecha de consulta.",
  "trustPrivacy": "Sitio estático: sin publicidad, sin cuentas y sin rastreo.",
  "trustContent": "Nota para familias y escuelas: los cuentos pueden contener violencia, crueldad o temas morales y religiosos; elíjanlos según la edad.",
  "sourceTitle": "Fuentes y créditos",
  "sourceText": "Los libros de Lang proceden de los eBooks de Project Gutenberg de las ediciones de Longmans, con cubiertas y portadas escaneadas de antiguas ediciones de Longmans; sus textos en italiano, francés, alemán, español y portugués son traducciones complementarias preparadas para este sitio. Las colecciones Beyond Lang proceden de Project Gutenberg, Wikisource, Internet Archive e Internet Sacred Text Archive; sus textos ingleses son de dominio público y sus traducciones se prepararon para este sitio. Los años de los libros corresponden a su primera publicación.",
  "langCredit": "Editado por Andrew Lang, quien en sus prefacios atribuye gran parte de la traducción y la adaptación a Leonora Blanche Lang.",
  "langPhotoAlt": "Andrew Lang y Leonora Blanche Lang en un retrato reimaginado",
  "langPhotoCaption": "Imagen reimaginada: reconstrucción imaginaria realizada a partir de una fotografía de Andrew Lang y de un retrato de Leonora Blanche Lang.",
  "openBook": "Abrir",
  "year": "Año",
  "sourceEbook": "Project Gutenberg eBook",
  "inText": "Ilustraciones interiores en los textos de lectura",
  "docSub": "Before Lang, Andrew Lang y Beyond Lang en seis idiomas",
  "navSummaries": "Resúmenes",
  "summariesHead": "El archivo de resúmenes",
  "summariesStand": "Cada cuento de la biblioteca con un breve resumen de la trama, su lengua, su tipo ATU cuando se conoce, sus motivos y su origen.",
  "summary": "Resumen",
  "atuLabel": "Tipo ATU",
  "chapterLabel": "Capítulo",
  "genreLabel": "Género",
  "tagsLabel": "Motivos",
  "originLabel": "Origen",
  "sourceLabel": "Fuente",
  "variantsLabel": "Mismo tipo en Lang",
  "filterBook": "Libro",
  "filterChapter": "Capítulo ATU",
  "filterGenre": "Género",
  "allOption": "Todos",
  "searchFull": "Buscar también en el texto completo",
  "searchLoading": "Buscando…",
  "searchKeysHint": "Escribe cualquier palabra: un título, un personaje, un lugar. O elige un filtro abajo.",
  "chAnimal": "Cuentos de animales",
  "chMagic": "Cuentos de magia",
  "chReligious": "Cuentos religiosos",
  "chRealistic": "Cuentos realistas",
  "chOgre": "Cuentos del ogro tonto",
  "chAnecdote": "Anécdotas y chistes",
  "chFormula": "Cuentos de fórmula",
  "genreFairytale": "Cuento de hadas",
  "genreAnimaltale": "Cuento de animales",
  "genrePoetry": "Poesía",
  "genreTruestory": "Historia verdadera",
  "genreAnimalstory": "Historia de animales",
  "genreRomance": "Romance",
  "genrePrincestale": "Príncipes y princesas",
  "genreHero": "Leyenda heroica",
  "genreSaint": "Leyenda hagiográfica",
  "genreStrange": "Historia extraña",
  "genreMixed": "Historias varias",
  "regEurope": "Europa",
  "regAfrica": "África",
  "regAsia": "Asia",
  "regAmericas": "Las Américas",
  "regMiddleEast": "Oriente Medio y Asia central",
  "regCeltic": "Tierras celtas",
  "regOceania": "Oceanía",
  "regUnknown": "Desconocida",
  "tagAnimals": "animales",
  "tagMagic": "magia",
  "tagRoyalty": "realeza",
  "tagJourney": "viaje",
  "tagTrick": "engaño",
  "tagLove": "amor",
  "tagDanger": "peligro",
  "tagFamily": "familia",
  "tagTransform": "metamorfosis",
  "tagReward": "tesoro",
  "tagFaith": "fe",
  "tagHumour": "humor",
  "tagNature": "naturaleza",
  "searchFilters": "Filtros",
  "clearFilters": "Quitar filtros",
  "searchSuggest": "Sin resultados exactos. ¿Querías decir:",
  "readTale": "Leer el cuento",
  "archiveSearchPh": "Filtrar los resúmenes…",
  "chipCinderella": "Cenicienta",
  "chipMagic": "magia",
  "chipAnimals": "animales",
  "chipPoetry": "poesía",
  "chipWolf": "lobo",
  "navSearch": "Buscar",
  "searchHead": "Buscar en los cuentos",
  "searchStand": "Un solo campo para títulos, resúmenes, tipos ATU, motivos, orígenes y textos completos, en las seis lenguas.",
  "searchSubmit": "Buscar",
  "homeSearchLabel": "¿Qué buscas?",
  "homeSearchPh": "Título, personaje, tema…",
  "sidebarSearchHint": "Pulsa Intro o Buscar para abrir la página de búsqueda completa.",
  "searchEmptyHint": "Escribe una palabra arriba o elige un filtro. Cada resultado se abre con un clic.",
  "browseSummaries": "Explorar el archivo de resúmenes",
  "searchPageHint": "Escribe cualquier palabra: un título, un personaje, un lugar. Los filtros de abajo funcionan incluso sin escribir."
 },
 "pt": {
  "showHideTales": "Mostrar ou ocultar os contos de",
  "readingLangGroup": "Língua e leitura",
  "storyLanguage": "Língua do conto",
  "textSize": "Tamanho do texto",
  "bookIntro": "Abra um conto no índice abaixo, ou comece pelo primeiro e siga o livro pelos links no fim de cada conto.",
  "openIllustration": "Abrir ilustração",
  "loadMore": "Mostrar mais contos",
  "skip": "Saltar para a área de leitura",
  "contents": "Índice",
  "brand": "The Lang Folktale Library",
  "bgLabel": "Fundo de leitura",
  "bgPaper": "Papel porcelana",
  "bgSepia": "Papel sépia",
  "bgSage": "Papel sálvia",
  "bgNotte": "Fundo noturno",
  "brandSub": "Before Lang · Andrew Lang · Beyond Lang",
  "navHome": "Livros",
  "navLang": "Lang e o seu tempo",
  "navBeyond": "Beyond Lang",
  "beyondHead": "Beyond Lang",
  "beyondShelfHead": "As coleções",
  "beyondStand": "Dezanove coleções de contos e lendas fora dos livros coloridos de Andrew Lang: da China, da Coreia e do Japão à Finlândia, Dinamarca, África Ocidental, Filipinas, Turquia, Tibete, América Latina, Austrália e Roménia, em seis línguas.",
  "beyondNote": "Coleções exteriores aos vinte e cinco livros de Lang. A barra lateral mostra apenas esta secção.",
  "beyondText": "Dezanove coleções do domínio público e 744 contos, da China e da Coreia à Finlândia e à Dinamarca, da África Ocidental às Filipinas, da Turquia ao Tibete, da América Latina à Austrália e à Roménia — todos para ler em seis línguas.",
  "beyondBack": "Voltar à Lang Folktale Library",
  "beyondPresentHead": "A secção",
  "beyondPresentP1": "Beyond Lang é uma estante à parte: dezanove coleções de contos e lendas do domínio público que ficam fora dos vinte e cinco livros de Andrew Lang. Não são recontos de Lang, mas coleções independentes publicadas entre 1896 e 1925, escolhidas para alargar o mapa dos livros coloridos à China, Coreia, Japão, Filipinas, tradição judaica, Turquia, Tibete, México e Peru, Austrália, Roménia, Finlândia, Dinamarca e África Ocidental.",
  "beyondPresentP2": "A secção reúne 744 contos. Cada conto está disponível nas seis línguas do sítio — inglês, italiano, francês, alemão, espanhol e português — com o mesmo leitor, os mesmos controlos tipográficos, resumos, classificação ATU quando conhecida e o mesmo índice de pesquisa da biblioteca Lang. Cada coleção tem a sua própria página, capa e índice; a barra lateral destas páginas mostra apenas os títulos Beyond Lang, para que a nova estante possa ser lida por si só.",
  "beyondPresentP3": "Os textos ingleses provêm do Project Gutenberg, Wikisource, Internet Archive e Internet Sacred Text Archive; são do domínio público. As traduções foram preparadas para este sítio. Use a página Pesquisar para pesquisar em toda a biblioteca, ou abra uma das coleções abaixo e comece a ler.",
  "beyondStatCollections": "coleções",
  "beyondStatTales": "contos",
  "beyondStatLanguages": "línguas",
  "beyondStatYears": "anos de publicação",
  "beyondCredit": "Beyond Lang · coleções do domínio público, traduzidas para este sítio em seis línguas.",

  "navGuide": "Guia de leitura",
  "sidebarTitle": "Todos os contos",
  "sidebarNote": "Os vinte e cinco livros de Andrew Lang em dois grupos. Toque no título de um livro para abrir a sua página. Use + para ver todos os contos.",
  "searchLabel": "Pesquisar um conto",
  "searchPh": "Experimente: Cinderela, lobo, magia…",
  "clear": "Limpar",
  "close": "Fechar",
  "sideYears": "1844 a 1912",
  "sideGuide": "Como ler",
  "tales": "contos",
  "tale": "conto",
  "book": "livro",
  "books": "livros",
  "illustrations": "ilustrações",
  "bookPage": "Página do livro",
  "readFirst": "Ler o primeiro conto",
  "backBooks": "Todos os livros",
  "contentsWord": "Índice",
  "preface": "Prefácio",
  "previous": "Conto anterior",
  "next": "Próximo conto",
  "backToBook": "Voltar ao livro",
  "words": "palavras",
  "inThisBook": "neste livro",
  "storyOf": "Conto",
  "figure": "ilustração",
  "figures": "ilustrações",
  "decrease": "Diminuir o tamanho do texto",
  "increase": "Aumentar o tamanho do texto",
  "loading": "A carregar o conto...",
  "loadError": "Não foi possível carregar o conto. Verifique se os ficheiros de dados estão junto a esta página e tente novamente.",
  "retry": "Tentar novamente",
  "notFound": "Esta página não existe na biblioteca.",
  "results": "resultados",
  "noResults": "Nenhum conto corresponde a essa pesquisa em qualquer das seis línguas.",
  "searchHint": "Pesquisam-se títulos, resumos, tipos ATU, motivos e origens nas seis línguas. Ative a pesquisa no texto completo na caixa abaixo.",
  "homeHead": "Quarenta e quatro livros, uma sala de leitura.",
  "homeStand": "Os livros coloridos de contos de fadas de Andrew Lang, The Arabian Nights, os doze volumes companheiros e as dezanove coleções Beyond Lang, para ler lado a lado em seis línguas.",
  "homeMotto": "Os contos são a forma mais antiga que nós, seres humanos, temos de contar uns aos outros quem somos, de onde viemos e o que esperamos.",
  "homePurposeHead": "Para que serve este site",
  "homePurpose": "Este site reúne os contos editados por Andrew e Leonora Lang e outras coleções populares de todo o mundo, para que possam ser lidos, comparados e transmitidos em seis línguas. O objetivo é simples: manter estas histórias ao alcance de quem as quiser ler.",
  "homeContentsHead": "O que pode encontrar aqui",
  "homeContents": "Os vinte e cinco livros de Andrew e Leonora Lang — os doze livros de fadas coloridos, As mil e uma noites e os doze volumes de Outros Contos — e as dezanove coleções Beyond Lang. Todos os contos estão aqui em inglês, italiano, francês, alemão, espanhol e português, com as ilustrações das edições originais e três volumes em PDF.",
  "homeNote": "Escolha um livro da estante, ou abra a barra lateral e escolha um conto. Os separadores de idioma no topo do leitor mudam tanto o conto como a língua do sítio em redor.",
  "startReading": "Começar a ler",
  "readGuide": "Como ler este site",
  "statBooks": "livros",
  "statTales": "entradas para ler",
  "statFigs": "ilustrações interiores",
  "statYears": "do primeiro ao último livro da biblioteca",
  "statRange": "1889 a 1925",
  "poem": "Poema",
  "poems": "poemas",
  "otherHead": "Outros Contos",
  "otherNote": "Doze volumes complementares, 1891 a 1913.",
  "openPdf": "Ler o PDF original",
  "pdfNote": "Digitalização original: abre no visualizador de PDF do navegador na página do conto.",
  "format": "Formato",
  "pdfScan": "PDF (digitalização original)",
  "sideColouredHead": "Os Livros de Fadas Coloridos",
  "otherText": "Doze outros volumes da mesma série da Longmans, de 1891 a 1913: poemas, histórias verídicas, histórias de animais, romances, príncipes e heróis, e o póstumo Strange Story Book que encerra a série. Três deles, para os quais não existe edição em texto, são apresentados como digitalizações fiéis em PDF das edições originais, abertas no visualizador de PDF do navegador.",
  "shelfHead": "A estante, por ordem de publicação",
  "shelfText": "Os doze livros coloridos foram publicados entre 1889 e 1910. O Arabian Nights Entertainments, publicado em 1898, surge aqui entre os livros Rosa e Cinzento porque é esse o seu lugar na ordem cronológica.",
  "coverHead": "As capas",
  "coverText": "Os livros de Lang mostram a sua capa ou página de rosto inicial, digitalizada a partir de uma edição da Longmans; os volumes Beyond Lang têm novas capas criadas para esta secção. A maioria dos volumes de Lang inclui também as ilustrações interiores de Henry J. Ford.",
  "readingGuideTitle": "Guia de leitura",
  "guidanceByAgeTitle": "Idade de leitura dos contos",
  "guidanceByAgeHint": "Escolhe uma faixa para ver os contos correspondentes no índice.",
  "guidanceAllBands": "Todas as faixas",
  "guidanceLegendIntro": "Cada conto tem a sua própria ficha: faixa, mediação e conteúdos.",

  "bandLabel": "Faixa",
  "bandA": "A · 4+ primeira infância",
  "bandB": "B · 6+ primeiras leituras",
  "bandC": "C · 8+ leitores autónomos",
  "bandD": "D · 11+ pré-adolescentes",
  "bandE": "E · 14+ adolescentes e adultos",
  "mediationLabel": "Mediação",
  "mediationNone": "nenhuma",
  "mediationAdvised": "recomendada",
  "mediationRequired": "necessária",
  "tagPaura": "Medo",
  "tagViolenza": "Violência",
  "tagMorte": "Morte",
  "tagCrudelta": "Crueldade",
  "tagSessualita": "Sexualidade",
  "tagSacro": "Religião e sagrado",
  "tagAlcol": "Álcool e substâncias",
  "tagStereotipi": "Estereótipos de época",
  "tagMorale": "Moral e punição",
  "guidancePilotNote": "Proposta automática — ainda não revista por uma pessoa.",
  "filterBand": "Faixa",
  "filterMediation": "Mediação",
  "bandNone": "Não classificado",
  "guidanceReportLink": "Comunicar ou contestar esta ficha",
  "guidanceUnavailablePdf": "Guia de leitura indisponível: volume digitalizado, texto não classificado.",
  "guidanceCrossAgree": "Controlo cruzado automático: concordante (não é revisão humana).",
  "guidanceCrossDiffer": "Controlo cruzado automático: discordante — a rever (não é revisão humana).",
  "guidanceAgeLabel": "Idade de leitura",
  "guidanceContentsLabel": "Conteúdos principais",
  "guidanceOpen": "Abrir o guia",
  "guidanceClose": "Fechar o guia",
  "guidanceAutoShort": "Proposta automática",
  "guidanceOtherSignals": "mais sinais na ficha: {n}",
  "guidanceNoSignals": "Nenhum conteúdo sensível",
  "guidanceProfile": "Perfil dos conteúdos",
  "guidanceIntensity": "Intensidade de 0 a 3",
  "guidanceHowRead": "Como se lê",
  "guidanceForm": "Forma",
  "guidanceRegister": "Registo",
  "guidanceScoreAria": "Intensidade {n} em 3.",
  "guidanceCrossAgreeDiff": "Controlo cruzado automático: concordante na faixa e na mediação; {n} pontuações de sensibilidade em 9 diferem. Não é revisão humana.",
  "guidanceCrossAgreeAll": "Controlo cruzado automático: concordante na faixa, na mediação e nas 9 pontuações de sensibilidade. Não é revisão humana.",
  "guidanceCrossDifferDetail": "Controlo cruzado automático: discordante (segunda leitura: faixa {band}, mediação {med}); a rever. Não é revisão humana.",
  "formVerseFrame": "em verso, com moldura",
  "formVerse": "em verso",
  "formFrame": "em prosa, com moldura",
  "formProse": "em prosa",
  "regMoralistico": "moralista",
  "regUmoristico": "humorístico",
  "regOrrorifico": "terrorífico",
  "regFavolistico": "fabulesco",
  "regAvventuroso": "aventureiro",
  "regSentimentale": "sentimental",

  "guidanceLength": "Extensão",
  "guidanceTime": "Leitura em voz alta",
  "guidanceComplexity": "Complexidade",
  "guidanceEnding": "Final",
  "guidanceWhy": "Motivo da classificação",
  "lenBreve": "breve",
  "lenMedia": "média",
  "lenLunga": "longa",
  "cxSemplice": "simples",
  "cxMedia": "média",
  "cxComplessa": "complexa",
  "endLieto": "feliz",
  "endAgrodolce": "agridoce",
  "endTragico": "trágico",
  "endAperto": "aberto",
  "minUnit": "min",
  "projectVersionNote": "Versão do projeto: as traduções são automáticas e revistas editorialmente; não é uma edição crítica.",
  "trustHeading": "Confiança e método",
  "trustMethodLink": "Método, limites e verificações",
  "trustReportLink": "Comunicar um erro ou propor uma correção",
  "trustCitation": "Como citar: The Lang Folktale Library, título da entrada, endereço da página, data de consulta.",
  "trustPrivacy": "Site estático: sem publicidade, sem contas e sem rastreamento.",
  "trustContent": "Nota para famílias e escolas: os contos podem conter violência, crueldade ou temas morais e religiosos; escolham de acordo com a idade.",
  "sourceTitle": "Fontes e créditos",
  "sourceText": "Os livros de Lang provêm dos eBooks do Project Gutenberg das edições Longmans, com capas e folhas de rosto digitalizadas de antigas edições Longmans; os seus textos em italiano, francês, alemão, espanhol e português são traduções complementares preparadas para este sítio. As coleções Beyond Lang provêm do Project Gutenberg, Wikisource, Internet Archive e Internet Sacred Text Archive; os seus textos ingleses são do domínio público e as traduções foram preparadas para este sítio. Os anos indicados são os anos de primeira publicação.",
  "langCredit": "Editado por Andrew Lang, com grande parte da tradução e adaptação atribuída nos seus prefácios a Leonora Blanche Lang.",
  "langPhotoAlt": "Andrew Lang e Leonora Blanche Lang num retrato reimaginado",
  "langPhotoCaption": "Imagem reimaginada: reconstrução imaginária realizada a partir de uma fotografia de Andrew Lang e de um retrato de Leonora Blanche Lang.",
  "openBook": "Abrir",
  "year": "Ano",
  "sourceEbook": "Project Gutenberg eBook",
  "inText": "Ilustrações interiores nos textos de leitura",
  "docSub": "Before Lang, Andrew Lang e Beyond Lang em seis línguas",
  "navSummaries": "Resumos",
  "summariesHead": "O arquivo de resumos",
  "summariesStand": "Cada conto da biblioteca com um breve resumo da trama, a sua língua, o seu tipo ATU quando conhecido, os seus motivos e a sua origem.",
  "summary": "Resumo",
  "atuLabel": "Tipo ATU",
  "chapterLabel": "Capítulo",
  "genreLabel": "Género",
  "tagsLabel": "Motivos",
  "originLabel": "Origem",
  "sourceLabel": "Fonte",
  "variantsLabel": "Mesmo tipo em Lang",
  "filterBook": "Livro",
  "filterChapter": "Capítulo ATU",
  "filterGenre": "Género",
  "allOption": "Todos",
  "searchFull": "Pesquisar também no texto completo",
  "searchLoading": "A pesquisar…",
  "searchKeysHint": "Escreva qualquer palavra: um título, uma personagem, um lugar. Ou escolha um filtro abaixo.",
  "chAnimal": "Contos de animais",
  "chMagic": "Contos de magia",
  "chReligious": "Contos religiosos",
  "chRealistic": "Contos realistas",
  "chOgre": "Contos do ogro tolo",
  "chAnecdote": "Anedotas e piadas",
  "chFormula": "Contos de fórmula",
  "genreFairytale": "Conto de fadas",
  "genreAnimaltale": "Conto de animais",
  "genrePoetry": "Poesia",
  "genreTruestory": "História verdadeira",
  "genreAnimalstory": "História de animais",
  "genreRomance": "Romance",
  "genrePrincestale": "Príncipes e princesas",
  "genreHero": "Lenda heroica",
  "genreSaint": "Lenda hagiográfica",
  "genreStrange": "História estranha",
  "genreMixed": "Histórias várias",
  "regEurope": "Europa",
  "regAfrica": "África",
  "regAsia": "Ásia",
  "regAmericas": "As Américas",
  "regMiddleEast": "Oriente Médio e Ásia Central",
  "regCeltic": "Terras celtas",
  "regOceania": "Oceania",
  "regUnknown": "Desconhecida",
  "tagAnimals": "animais",
  "tagMagic": "magia",
  "tagRoyalty": "realeza",
  "tagJourney": "viagem",
  "tagTrick": "astúcia",
  "tagLove": "amor",
  "tagDanger": "perigo",
  "tagFamily": "família",
  "tagTransform": "metamorfose",
  "tagReward": "tesouro",
  "tagFaith": "fé",
  "tagHumour": "humor",
  "tagNature": "natureza",
  "searchFilters": "Filtros",
  "clearFilters": "Remover filtros",
  "searchSuggest": "Sem resultado exato. Queria dizer:",
  "readTale": "Ler o conto",
  "archiveSearchPh": "Filtrar os resumos…",
  "chipCinderella": "Cinderela",
  "chipMagic": "magia",
  "chipAnimals": "animais",
  "chipPoetry": "poesia",
  "chipWolf": "lobo",
  "navSearch": "Pesquisar",
  "searchHead": "Pesquisar nos contos",
  "searchStand": "Um só campo para títulos, resumos, tipos ATU, motivos, origens e textos completos, nas seis línguas.",
  "searchSubmit": "Pesquisar",
  "homeSearchLabel": "O que procura?",
  "homeSearchPh": "Título, personagem, tema…",
  "sidebarSearchHint": "Pressione Enter ou Pesquisar para abrir a página de pesquisa completa.",
  "searchEmptyHint": "Escreva uma palavra acima ou escolha um filtro. Cada resultado abre com um clique.",
  "browseSummaries": "Explorar o arquivo de resumos",
  "searchPageHint": "Escreva qualquer palavra: um título, uma personagem, um lugar. Os filtros abaixo funcionam mesmo sem escrever."
 }
};


  var BEFORE_STRINGS = {
    en: {
      docSub: "Before Lang, Andrew Lang and Beyond Lang in six languages",
      brandSub: "Before Lang · Andrew Lang · Beyond Lang",
      navBefore: "Before Lang",
      beforeHead: "Before Lang",
      beforeShelfHead: "The four collections",
      beforeStand: "The sources behind the fairy tale: Straparola’s Le piacevoli notti, Basile’s Lo cunto de li cunti, Perrault’s Histoires ou contes du temps passé and the Brothers Grimm’s Kinder- und Hausmärchen, read in six languages.",
      beforeNote: "Foundational collections before Andrew Lang. The sidebar shows only this section.",
      beforeText: "Four foundational collections and 346 tales, from Renaissance Italy to the Brothers Grimm — all read in six languages.",
      beforeBack: "Back to the Lang Folktale Library",
      beforePresentHead: "About this section",
      beforePresentP1: "Before Lang gathers the collections that prepared the ground for Andrew Lang’s coloured fairy books: Giovanni Francesco Straparola’s Le piacevoli notti (1550–1553), Giambattista Basile’s Lo cunto de li cunti (1634–1636), Charles Perrault’s Histoires ou contes du temps passé (1697) and Jacob and Wilhelm Grimm’s Kinder- und Hausmärchen (1812–1857).",
      beforePresentP2: "The section holds 346 tales in six languages. Every tale has its own reader, summary, classification and search entry; the sidebar on these pages shows only the four Before Lang collections, so this shelf can be read on its own.",
      beforePresentP3: "The source texts are public domain. The translations were prepared for this site with Meta Muse Ember 1.1 and editorially revised with Gemini 3.1 Flash Lite. Use Search to look across the whole library, or open a collection below and begin reading.",
      beforeStatCollections: "collections",
      beforeStatTales: "tales",
      beforeStatLanguages: "languages",
      beforeStatYears: "publication years",
      beforeCredit: "Before Lang · foundational collections, translated for this site in six languages.",
      homeHead: "Forty-eight books, one reading room.",
      statRange: "1550 to 1925",
      homeStand: "Andrew Lang’s colour fairy books, The Arabian Nights, the twelve companion volumes, the four Before Lang collections and the nineteen Beyond Lang collections, read side by side in six languages.",
      homeContents: "The twenty-five books of Andrew and Leonora Lang — the twelve colour fairy books, The Arabian Nights and the twelve Other Tales volumes — the four foundational Before Lang collections (Straparola, Basile, Perrault and Grimm) and the nineteen Beyond Lang collections. Every tale is here in English, Italian, French, German, Spanish and Portuguese: 2,042 entries, with illustrations from the original editions and three volumes kept as PDF scans.",
      sidebarNote: "Andrew Lang’s twenty-five books in two groups, plus the Before Lang and Beyond Lang shelves in the links above. Tap a book title to open its page. Use + to see every tale.",
      coverText: "The Lang books show their early covers or title pages, scanned from Longmans editions; the Before Lang and Beyond Lang volumes carry new typographic covers made for this site. Most Lang volumes also include Henry J. Ford’s interior illustrations.",
      sourceText: "The Lang books come from Project Gutenberg eBooks of the Longmans editions, with covers and title pages scanned from early Longmans editions; their companion translations were prepared for this site. The Before Lang collections come from Project Gutenberg and Wikisource (Straparola, Basile, Perrault, Grimm), translated into six languages with Meta Muse Ember 1.1 and editorial revision with Gemini 3.1 Flash Lite. The Beyond Lang collections come from Project Gutenberg, Wikisource, the Internet Archive and the Internet Sacred Text Archive. Book years are first publication years."
    },
    it: {
      docSub: "Before Lang, Andrew Lang e Beyond Lang in sei lingue",
      brandSub: "Before Lang · Andrew Lang · Beyond Lang",
      navBefore: "Before Lang",
      beforeHead: "Before Lang",
      beforeShelfHead: "Le quattro raccolte",
      beforeStand: "Le fonti dietro la fiaba: Le piacevoli notti di Straparola, Lo cunto de li cunti di Basile, gli Histoires ou contes du temps passé di Perrault e i Kinder- und Hausmärchen dei fratelli Grimm, in sei lingue.",
      beforeNote: "Raccolte fondative prima di Andrew Lang. La barra laterale mostra solo questa sezione.",
      beforeText: "Quattro raccolte fondative e 346 fiabe, dall’Italia rinascimentale ai fratelli Grimm — tutte in sei lingue.",
      beforeBack: "Torna alla Lang Folktale Library",
      beforePresentHead: "La sezione",
      beforePresentP1: "Before Lang riunisce le raccolte che hanno preparato il terreno ai libri colorati di Andrew Lang: Le piacevoli notti di Giovanni Francesco Straparola (1550–1553), Lo cunto de li cunti di Giambattista Basile (1634–1636), gli Histoires ou contes du temps passé di Charles Perrault (1697) e i Kinder- und Hausmärchen di Jacob e Wilhelm Grimm (1812–1857).",
      beforePresentP2: "La sezione raccoglie 346 fiabe in sei lingue. Ogni fiaba ha il proprio lettore, sommario, classificazione e voce di ricerca; la barra laterale di queste pagine mostra solo le quattro raccolte Before Lang, così lo scaffale si può leggere da solo.",
      beforePresentP3: "I testi fonte sono di pubblico dominio. Le traduzioni sono state preparate per questo sito con Meta Muse Ember 1.1 e riviste editorialmente con Gemini 3.1 Flash Lite. Usa Cerca per cercare in tutta la biblioteca, oppure apri una raccolta qui sotto e inizia a leggere.",
      beforeStatCollections: "raccolte",
      beforeStatTales: "fiabe",
      beforeStatLanguages: "lingue",
      beforeStatYears: "anni di pubblicazione",
      beforeCredit: "Before Lang · raccolte fondative, tradotte per questo sito in sei lingue.",
      homeHead: "Quarantotto libri, una sola sala di lettura.",
      statRange: "1550–1925",
      homeStand: "I libri colorati di fiabe di Andrew Lang, Le mille e una notte, i dodici volumi compagni, le quattro raccolte Before Lang e le diciannove raccolte Beyond Lang, letti fianco a fianco in sei lingue.",
      homeContents: "I venticinque libri di Andrew e Leonora Lang — i dodici libri colorati, Le mille e una notte e i dodici volumi delle Altre storie — le quattro raccolte fondative Before Lang (Straparola, Basile, Perrault e Grimm) e le diciannove raccolte Beyond Lang. Ogni fiaba è qui in inglese, italiano, francese, tedesco, spagnolo e portoghese: 2.042 voci, con le illustrazioni delle edizioni originali e tre volumi in scansione PDF.",
      sidebarNote: "I venticinque libri di Andrew Lang in due gruppi, più gli scaffali Before Lang e Beyond Lang nei collegamenti qui sopra. Tocca il titolo di un libro per aprire la sua pagina. Usa + per vedere tutte le fiabe.",
      coverText: "I libri di Lang mostrano le loro antiche copertine o pagine del titolo, scansionate da edizioni Longmans; i volumi Before Lang e Beyond Lang hanno nuove copertine tipografiche create per questo sito. La maggior parte dei volumi di Lang include anche le illustrazioni interne di Henry J. Ford.",
      sourceText: "I libri di Lang vengono dagli eBook del Progetto Gutenberg delle edizioni Longmans, con copertine e pagine del titolo scansionate da antiche edizioni Longmans; le traduzioni compagne sono state preparate per questo sito. Le raccolte Before Lang provengono da Project Gutenberg e Wikisource (Straparola, Basile, Perrault, Grimm), tradotte in sei lingue con Meta Muse Ember 1.1 e revisione editoriale con Gemini 3.1 Flash Lite. Le raccolte Beyond Lang provengono da Project Gutenberg, Wikisource, Internet Archive e Internet Sacred Text Archive. Gli anni indicati sono gli anni di prima pubblicazione."
    },
    fr: {
      docSub: "Before Lang, Andrew Lang et Beyond Lang en six langues",
      brandSub: "Before Lang · Andrew Lang · Beyond Lang",
      navBefore: "Before Lang",
      beforeHead: "Before Lang",
      beforeShelfHead: "Les quatre recueils",
      beforeStand: "Les sources derrière le conte : Les Nuits plaisantes de Straparola, Le Conte des contes de Basile, les Histoires ou contes du temps passé de Perrault et les Kinder- und Hausmärchen des frères Grimm, en six langues.",
      beforeNote: "Recueils fondateurs antérieurs à Andrew Lang. La barre latérale n’affiche que cette section.",
      beforeText: "Quatre recueils fondateurs et 346 contes, de l’Italie de la Renaissance aux frères Grimm — à lire en six langues.",
      beforeBack: "Retour à la Lang Folktale Library",
      beforePresentHead: "La section",
      beforePresentP1: "Before Lang réunit les recueils qui ont préparé le terrain aux livres de fées en couleurs d’Andrew Lang : Le piacevoli notti de Giovanni Francesco Straparola (1550–1553), Lo cunto de li cunti de Giambattista Basile (1634–1636), les Histoires ou contes du temps passé de Charles Perrault (1697) et les Kinder- und Hausmärchen de Jacob et Wilhelm Grimm (1812–1857).",
      beforePresentP2: "La section réunit 346 contes en six langues. Chaque conte a son lecteur, son résumé, sa classification et son entrée de recherche ; la barre latérale de ces pages n’affiche que les quatre recueils Before Lang, afin que ce rayon se lise seul.",
      beforePresentP3: "Les textes sources sont du domaine public. Les traductions ont été préparées pour ce site avec Meta Muse Ember 1.1 et révisées éditorialement avec Gemini 3.1 Flash Lite. Utilisez Recherche pour parcourir toute la bibliothèque, ou ouvrez un recueil ci-dessous et commencez à lire.",
      beforeStatCollections: "recueils",
      beforeStatTales: "contes",
      beforeStatLanguages: "langues",
      beforeStatYears: "années de publication",
      beforeCredit: "Before Lang · recueils fondateurs, traduits pour ce site en six langues.",
      homeHead: "Quarante-huit livres, une seule salle de lecture.",
      statRange: "1550 à 1925",
      homeStand: "Les livres de fées en couleurs d’Andrew Lang, « The Arabian Nights », les douze volumes complémentaires, les quatre recueils Before Lang et les dix-neuf recueils Beyond Lang, à lire côte à côte en six langues.",
      homeContents: "Les vingt-cinq livres d’Andrew et Leonora Lang — les douze livres de fées en couleurs, Les Mille et Une Nuits et les douze volumes d’Autres contes — les quatre recueils fondateurs Before Lang (Straparola, Basile, Perrault et Grimm) et les dix-neuf recueils Beyond Lang. Chaque conte est ici en anglais, italien, français, allemand, espagnol et portugais : 2 042 entrées, avec les illustrations des éditions originales et trois volumes conservés en PDF.",
      sidebarNote: "Les vingt-cinq livres d’Andrew Lang en deux groupes, plus les rayons Before Lang et Beyond Lang dans les liens ci-dessus. Appuyez sur le titre d’un livre pour ouvrir sa page. Utilisez + pour voir chaque conte.",
      coverText: "Les livres de Lang montrent leur couverture ou page de titre d’époque, numérisée d’après une édition Longmans ; les volumes Before Lang et Beyond Lang ont de nouvelles couvertures typographiques créées pour ce site. La plupart des volumes de Lang reprennent aussi les illustrations intérieures d’Henry J. Ford.",
      sourceText: "Les livres de Lang proviennent des eBooks Project Gutenberg des éditions Longmans, avec des couvertures et pages de titre numérisées d’anciennes éditions Longmans ; leurs traductions d’accompagnement ont été préparées pour ce site. Les recueils Before Lang proviennent de Project Gutenberg et de Wikisource (Straparola, Basile, Perrault, Grimm), traduits en six langues avec Meta Muse Ember 1.1 et révisés par Gemini 3.1 Flash Lite. Les recueils Beyond Lang proviennent de Project Gutenberg, Wikisource, Internet Archive et Internet Sacred Text Archive. Les années des livres sont celles de leur première publication."
    },
    de: {
      docSub: "Before Lang, Andrew Lang und Beyond Lang in sechs Sprachen",
      brandSub: "Before Lang · Andrew Lang · Beyond Lang",
      navBefore: "Before Lang",
      beforeHead: "Before Lang",
      beforeShelfHead: "Die vier Sammlungen",
      beforeStand: "Die Quellen hinter dem Märchen: Straparolas Le piacevoli notti, Basiles Lo cunto de li cunti, Perraults Histoires ou contes du temps passé und die Kinder- und Hausmärchen der Brüder Grimm, in sechs Sprachen.",
      beforeNote: "Grundlegende Sammlungen vor Andrew Lang. Die Seitenleiste zeigt nur diesen Abschnitt.",
      beforeText: "Vier grundlegende Sammlungen und 346 Märchen, vom Italien der Renaissance bis zu den Brüdern Grimm — alle in sechs Sprachen.",
      beforeBack: "Zurück zur Lang Folktale Library",
      beforePresentHead: "Der Abschnitt",
      beforePresentP1: "Before Lang versammelt die Sammlungen, die den Boden für Andrew Langs bunte Märchenbücher bereitet haben: Giovanni Francesco Straparolas Le piacevoli notti (1550–1553), Giambattista Basiles Lo cunto de li cunti (1634–1636), Charles Perraults Histoires ou contes du temps passé (1697) und Jacob und Wilhelm Grimms Kinder- und Hausmärchen (1812–1857).",
      beforePresentP2: "Der Abschnitt umfasst 346 Märchen in sechs Sprachen. Jedes Märchen hat seinen eigenen Leser, eine Zusammenfassung, eine Klassifikation und einen Sucheintrag; die Seitenleiste dieser Seiten zeigt nur die vier Before-Lang-Sammlungen, sodass dieses Regal für sich gelesen werden kann.",
      beforePresentP3: "Die Quellentexte sind gemeinfrei. Die Übersetzungen wurden für diese Seite mit Meta Muse Ember 1.1 erstellt und redaktionell mit Gemini 3.1 Flash Lite überarbeitet. Nutzen Sie die Suche für die ganze Bibliothek oder öffnen Sie eine Sammlung unten und beginnen Sie zu lesen.",
      beforeStatCollections: "Sammlungen",
      beforeStatTales: "Märchen",
      beforeStatLanguages: "Sprachen",
      beforeStatYears: "Erscheinungsjahre",
      beforeCredit: "Before Lang · grundlegende Sammlungen, für diese Seite in sechs Sprachen übersetzt.",
      homeHead: "Achtundvierzig Bücher, ein Lesesaal.",
      statRange: "1550 bis 1925",
      homeStand: "Die farbigen Märchenbücher von Andrew Lang, The Arabian Nights, die zwölf Begleitbände, die vier Before-Lang-Sammlungen und die neunzehn Beyond-Lang-Sammlungen, Seite an Seite in sechs Sprachen gelesen.",
      homeContents: "Die fünfundzwanzig Bücher von Andrew und Leonora Lang — die zwölf bunten Märchenbücher, Die Geschichten aus Tausendundeiner Nacht und die zwölf Bände der Anderen Erzählungen — die vier grundlegenden Before-Lang-Sammlungen (Straparola, Basile, Perrault und Grimm) und die neunzehn Beyond-Lang-Sammlungen. Jedes Märchen gibt es hier auf Englisch, Italienisch, Französisch, Deutsch, Spanisch und Portugiesisch: 2.042 Einträge, mit den Illustrationen der Originalausgaben und drei Bänden als PDF-Scans.",
      sidebarNote: "Andrew Langs fünfundzwanzig Bücher in zwei Gruppen, dazu die Before-Lang- und Beyond-Lang-Regale in den Links oben. Tippen Sie auf einen Buchtitel, um seine Seite zu öffnen. Nutzen Sie +, um jedes Märchen zu sehen.",
      coverText: "Die Lang-Bände zeigen ihre frühen Cover oder Titelseiten aus Longmans-Ausgaben; die Before-Lang- und Beyond-Lang-Bände tragen neue typografische Cover, die für diese Seite gestaltet wurden. Die meisten Lang-Bände enthalten zudem die Innenillustrationen von Henry J. Ford.",
      sourceText: "Die Lang-Bücher stammen aus Project-Gutenberg-eBooks der Longmans-Ausgaben, mit Umschlägen und Titelseiten aus Scans früher Longmans-Ausgaben; ihre Begleitübersetzungen wurden für diese Seite erstellt. Die Before-Lang-Sammlungen stammen aus Project Gutenberg und Wikisource (Straparola, Basile, Perrault, Grimm), übersetzt in sechs Sprachen mit Meta Muse Ember 1.1 und redaktionell überarbeitet mit Gemini 3.1 Flash Lite. Die Beyond-Lang-Sammlungen stammen aus Project Gutenberg, Wikisource, dem Internet Archive und dem Internet Sacred Text Archive. Die Buchjahre sind die Jahre der Erstveröffentlichung."
    },
    es: {
      docSub: "Before Lang, Andrew Lang y Beyond Lang en seis lenguas",
      brandSub: "Before Lang · Andrew Lang · Beyond Lang",
      navBefore: "Before Lang",
      beforeHead: "Before Lang",
      beforeShelfHead: "Las cuatro colecciones",
      beforeStand: "Las fuentes detrás del cuento: Las noches placenteras de Straparola, El cuento de los cuentos de Basile, las Historias o cuentos del tiempo pasado de Perrault y los Cuentos de niños y del hogar de los hermanos Grimm, en seis lenguas.",
      beforeNote: "Colecciones fundacionales anteriores a Andrew Lang. La barra lateral solo muestra esta sección.",
      beforeText: "Cuatro colecciones fundacionales y 346 cuentos, de la Italia renacentista a los hermanos Grimm — todos en seis lenguas.",
      beforeBack: "Volver a la Lang Folktale Library",
      beforePresentHead: "La sección",
      beforePresentP1: "Before Lang reúne las colecciones que prepararon el terreno para los libros de hadas de colores de Andrew Lang: Le piacevoli notti de Giovanni Francesco Straparola (1550–1553), Lo cunto de li cunti de Giambattista Basile (1634–1636), las Histoires ou contes du temps passé de Charles Perrault (1697) y los Kinder- und Hausmärchen de Jacob y Wilhelm Grimm (1812–1857).",
      beforePresentP2: "La sección reúne 346 cuentos en seis lenguas. Cada cuento tiene su propio lector, resumen, clasificación y entrada de búsqueda; la barra lateral de estas páginas solo muestra las cuatro colecciones Before Lang, para que este estante se pueda leer por separado.",
      beforePresentP3: "Los textos fuente son de dominio público. Las traducciones se prepararon para este sitio con Meta Muse Ember 1.1 y se revisaron editorialmente con Gemini 3.1 Flash Lite. Usa Buscar para recorrer toda la biblioteca o abre una colección abajo y empieza a leer.",
      beforeStatCollections: "colecciones",
      beforeStatTales: "cuentos",
      beforeStatLanguages: "lenguas",
      beforeStatYears: "años de publicación",
      beforeCredit: "Before Lang · colecciones fundacionales, traducidas para este sitio en seis lenguas.",
      homeHead: "Cuarenta y ocho libros, una sola sala de lectura.",
      statRange: "1550 a 1925",
      homeStand: "Los libros de hadas de colores de Andrew Lang, Las mil y una noches, los doce volúmenes compañeros, las cuatro colecciones Before Lang y las diecinueve colecciones Beyond Lang, leídos juntos en seis lenguas.",
      homeContents: "Los veinticinco libros de Andrew y Leonora Lang — los doce libros de hadas de colores, Las mil y una noches y los doce volúmenes de Otros cuentos — las cuatro colecciones fundacionales Before Lang (Straparola, Basile, Perrault y Grimm) y las diecinueve colecciones Beyond Lang. Cada cuento está aquí en inglés, italiano, francés, alemán, español y portugués: 2.042 entradas, con las ilustraciones de las ediciones originales y tres volúmenes en PDF.",
      sidebarNote: "Los veinticinco libros de Andrew Lang en dos grupos, además de los estantes Before Lang y Beyond Lang en los enlaces de arriba. Pulsa el título de un libro para abrir su página. Usa + para ver cada cuento.",
      coverText: "Los libros de Lang muestran sus antiguas cubiertas o portadas, escaneadas de ediciones Longmans; los volúmenes Before Lang y Beyond Lang llevan nuevas cubiertas tipográficas creadas para este sitio. La mayoría de los volúmenes de Lang incluyen además las ilustraciones interiores de Henry J. Ford.",
      sourceText: "Los libros de Lang proceden de los eBooks de Project Gutenberg de las ediciones Longmans, con cubiertas y portadas escaneadas de antiguas ediciones Longmans; sus traducciones compañeras se prepararon para este sitio. Las colecciones Before Lang proceden de Project Gutenberg y Wikisource (Straparola, Basile, Perrault, Grimm), traducidas a seis lenguas con Meta Muse Ember 1.1 y revisadas editorialmente con Gemini 3.1 Flash Lite. Las colecciones Beyond Lang proceden de Project Gutenberg, Wikisource, Internet Archive e Internet Sacred Text Archive. Los años de los libros son los de su primera publicación."
    },
    pt: {
      docSub: "Before Lang, Andrew Lang e Beyond Lang em seis línguas",
      brandSub: "Before Lang · Andrew Lang · Beyond Lang",
      navBefore: "Before Lang",
      beforeHead: "Before Lang",
      beforeShelfHead: "As quatro coleções",
      beforeStand: "As fontes por trás do conto: As Noites Agradáveis de Straparola, O Conto dos Contos de Basile, as Histórias ou Contos do Tempo Passado de Perrault e os Contos para a Infância e para a Casa dos irmãos Grimm, em seis línguas.",
      beforeNote: "Coleções fundadoras anteriores a Andrew Lang. A barra lateral mostra apenas esta seção.",
      beforeText: "Quatro coleções fundadoras e 346 contos, da Itália renascentista aos irmãos Grimm — todos em seis línguas.",
      beforeBack: "Voltar à Lang Folktale Library",
      beforePresentHead: "A seção",
      beforePresentP1: "Before Lang reúne as coleções que prepararam o terreno para os livros de fadas coloridos de Andrew Lang: Le piacevoli notti de Giovanni Francesco Straparola (1550–1553), Lo cunto de li cunti de Giambattista Basile (1634–1636), as Histoires ou contes du temps passé de Charles Perrault (1697) e os Kinder- und Hausmärchen de Jacob e Wilhelm Grimm (1812–1857).",
      beforePresentP2: "A seção reúne 346 contos em seis línguas. Cada conto tem o seu leitor, resumo, classificação e entrada de pesquisa; a barra lateral destas páginas mostra apenas as quatro coleções Before Lang, para que esta prateleira possa ser lida por si só.",
      beforePresentP3: "Os textos fuente são de domínio público. As traduções foram preparadas para este site com Meta Muse Ember 1.1 e revistas editorialmente com Gemini 3.1 Flash Lite. Usa Pesquisar para percorrer toda a biblioteca, ou abre uma coleção abaixo e começa a ler.",
      beforeStatCollections: "coleções",
      beforeStatTales: "contos",
      beforeStatLanguages: "línguas",
      beforeStatYears: "anos de publicação",
      beforeCredit: "Before Lang · coleções fundadoras, traduzidas para este site em seis línguas.",
      homeHead: "Quarenta e oito livros, uma só sala de leitura.",
      statRange: "1550 a 1925",
      homeStand: "Os livros de fadas coloridos de Andrew Lang, As Mil e Uma Noites, os doze volumes companheiros, as quatro coleções Before Lang e as dezanove coleções Beyond Lang, lidos lado a lado em seis línguas.",
      homeContents: "Os vinte e cinco livros de Andrew e Leonora Lang — os doze livros de fadas coloridos, As Mil e Uma Noites e os doze volumes de Outros Contos — as quatro coleções fundadoras Before Lang (Straparola, Basile, Perrault e Grimm) e as dezanove coleções Beyond Lang. Cada conto está aqui em inglês, italiano, francês, alemão, espanhol e português: 2 042 entradas, com as ilustrações das edições originais e três volumes em PDF.",
      sidebarNote: "Os vinte e cinco livros de Andrew Lang em dois grupos, mais as prateleiras Before Lang e Beyond Lang nas ligações acima. Toca no título de um livro para abrir a sua página. Usa + para ver cada conto.",
      coverText: "Os livros de Lang mostram as suas antigas capas ou páginas de título, digitalizadas de edições Longmans; os volumes Before Lang e Beyond Lang têm novas capas tipográficas criadas para este site. A maioria dos volumes de Lang inclui também as ilustrações interiores de Henry J. Ford.",
      sourceText: "Os livros de Lang vêm dos eBooks do Project Gutenberg das edições Longmans, com capas e páginas de título digitalizadas de antigas edições Longmans; as suas traduções companheiras foram preparadas para este site. As coleções Before Lang vêm do Project Gutenberg e da Wikisource (Straparola, Basile, Perrault, Grimm), traduzidas em seis línguas com Meta Muse Ember 1.1 e revistas editorialmente com Gemini 3.1 Flash Lite. As coleções Beyond Lang vêm do Project Gutenberg, Wikisource, Internet Archive e Internet Sacred Text Archive. Os anos dos livros são os da primeira publicação."
    }
  };
  Object.keys(BEFORE_STRINGS).forEach(function (lc) {
    var add = BEFORE_STRINGS[lc];
    var dst = STR[lc] || (STR[lc] = {});
    Object.keys(add).forEach(function (k) { dst[k] = add[k]; });
  });

  var PITRE_STRINGS = {
    en: {
      beforeShelfHead: "The five collections",
      beforeStand: "The sources behind the fairy tale, now including Sicily: Straparola’s Le piacevoli notti, Basile’s Lo cunto de li cunti, Perrault’s Histoires ou contes du temps passé, the Brothers Grimm’s Kinder- und Hausmärchen and Giuseppe Pitrè’s Fiabe, novelle e racconti popolari siciliani, with the Sicilian original, current Italian and the site’s languages.",
      beforeText: "Five foundational collections and 646 tales, from Renaissance Italy and Sicily to the Brothers Grimm — with Pitrè’s Sicilian originals and current Italian versions.",
      beforePresentP1: "Before Lang gathers the collections that prepared the ground for Andrew Lang’s coloured fairy books: Giovanni Francesco Straparola’s Le piacevoli notti (1550–1553), Giambattista Basile’s Lo cunto de li cunti (1634–1636), Charles Perrault’s Histoires ou contes du temps passé (1697), Jacob and Wilhelm Grimm’s Kinder- und Hausmärchen (1812–1857) and Giuseppe Pitrè’s Fiabe, novelle e racconti popolari siciliani (1875). Pitrè’s 300 Sicilian tales were translated first into current Italian and then from Italian into the other five site languages.",
      beforePresentP2: "The section holds 646 tales in six languages. Every tale has its own reader, summary, classification and search entry; Pitrè’s tales also offer the original Sicilian text, together with the curator’s variants, cross-references and lexical notes in Italian. The sidebar on these pages shows only the five Before Lang collections, so this shelf can be read on its own.",
      beforePresentP3: "The source texts are public domain. The translations were prepared for this site with Meta Muse Ember 1.1 and editorially revised with Gemini 3.1 Flash Lite. Pitrè’s source comes from Liber Liber / Progetto Manuzio. Use Search to look across the whole library, or open a collection below and begin reading.",
      homeHead: "Forty-nine books, one reading room.",
      homeStand: "Andrew Lang’s colour fairy books, The Arabian Nights, the twelve companion volumes, the five Before Lang collections and the nineteen Beyond Lang collections, read side by side in six languages.",
      homeContents: "The twenty-five books of Andrew and Leonora Lang — the twelve colour fairy books, The Arabian Nights and the twelve Other Tales volumes — the five foundational Before Lang collections (Straparola, Basile, Perrault, Grimm and Pitrè) and the nineteen Beyond Lang collections. Every tale is here in English, Italian, French, German, Spanish and Portuguese: 2,342 entries, with illustrations from the original editions and three volumes kept as PDF scans.",
      sourceText: "The Lang books come from Project Gutenberg eBooks of the Longmans editions, with covers and title pages scanned from early Longmans editions; their companion translations were prepared for this site. The Before Lang collections come from Project Gutenberg, Wikisource and Liber Liber / Progetto Manuzio (Straparola, Basile, Perrault, Grimm, Pitrè); Pitrè’s Sicilian text comes from the Liber Liber edition, with his original variants, cross-references and notes in Italian. Translations were prepared with Meta Muse Ember 1.1 and editorially revised with Gemini 3.1 Flash Lite. The Beyond Lang collections come from Project Gutenberg, Wikisource, the Internet Archive and the Internet Sacred Text Archive. Book years are first publication years.",
      originalText: "Original Sicilian",
      curatorNotes: "Curator’s notes (original Italian)"
    },
    it: {
      beforeShelfHead: "Le cinque raccolte",
      beforeStand: "Le fonti dietro la fiaba, ora anche dalla Sicilia: Le piacevoli notti di Straparola, Lo cunto de li cunti di Basile, gli Histoires ou contes du temps passé di Perrault, i Kinder- und Hausmärchen dei fratelli Grimm e le Fiabe, novelle e racconti popolari siciliani di Giuseppe Pitrè, con l’originale siciliano, la versione in italiano corrente e le altre lingue del sito.",
      beforeText: "Cinque raccolte fondative e 646 fiabe, dall’Italia rinascimentale e dalla Sicilia ai fratelli Grimm — con gli originali siciliani di Pitrè e la versione in italiano corrente.",
      beforePresentP1: "Before Lang riunisce le raccolte che hanno preparato il terreno ai libri colorati di Andrew Lang: Le piacevoli notti di Giovanni Francesco Straparola (1550–1553), Lo cunto de li cunti di Giambattista Basile (1634–1636), gli Histoires ou contes du temps passé di Charles Perrault (1697), i Kinder- und Hausmärchen di Jacob e Wilhelm Grimm (1812–1857) e le Fiabe, novelle e racconti popolari siciliani di Giuseppe Pitrè (1875). Le 300 fiabe siciliane di Pitrè sono state tradotte prima in italiano corrente e poi dall’italiano nelle altre cinque lingue del sito.",
      beforePresentP2: "La sezione raccoglie 646 fiabe in sei lingue. Ogni fiaba ha il proprio lettore, sommario, classificazione e voce di ricerca; le fiabe di Pitrè offrono anche il testo originale siciliano, insieme alle varianti, ai riscontri e alle note lessicali del curatore in italiano. La barra laterale di queste pagine mostra solo le cinque raccolte Before Lang, così lo scaffale si può leggere da solo.",
      beforePresentP3: "I testi fonte sono di pubblico dominio. Le traduzioni sono state preparate per questo sito con Meta Muse Ember 1.1 e riviste editorialmente con Gemini 3.1 Flash Lite. Il testo di Pitrè proviene da Liber Liber / Progetto Manuzio. Usa Cerca per cercare in tutta la biblioteca, oppure apri una raccolta qui sotto e inizia a leggere.",
      homeHead: "Quarantanove libri, una sola sala di lettura.",
      homeStand: "I libri colorati di fiabe di Andrew Lang, Le mille e una notte, i dodici volumi compagni, le cinque raccolte Before Lang e le diciannove raccolte Beyond Lang, letti fianco a fianco in sei lingue.",
      homeContents: "I venticinque libri di Andrew e Leonora Lang — i dodici libri colorati, Le mille e una notte e i dodici volumi delle Altre storie — le cinque raccolte fondative Before Lang (Straparola, Basile, Perrault, Grimm e Pitrè) e le diciannove raccolte Beyond Lang. Ogni fiaba è qui in inglese, italiano, francese, tedesco, spagnolo e portoghese: 2.342 voci, con le illustrazioni delle edizioni originali e tre volumi in scansione PDF.",
      sourceText: "I libri di Lang vengono dagli eBook del Progetto Gutenberg delle edizioni Longmans, con copertine e pagine del titolo scansionate da antiche edizioni Longmans; le traduzioni compagne sono state preparate per questo sito. Le raccolte Before Lang provengono da Project Gutenberg, Wikisource e Liber Liber / Progetto Manuzio (Straparola, Basile, Perrault, Grimm, Pitrè); il testo siciliano di Pitrè proviene dall’edizione Liber Liber, con varianti, riscontri e note originali del curatore in italiano. Le traduzioni sono state preparate con Meta Muse Ember 1.1 e riviste editorialmente con Gemini 3.1 Flash Lite. Le raccolte Beyond Lang provengono da Project Gutenberg, Wikisource, Internet Archive e Internet Sacred Text Archive. Gli anni indicati sono gli anni di prima pubblicazione.",
      originalText: "Originale siciliano",
      curatorNotes: "Note del curatore (testo originale in italiano)"
    },
    fr: {
      beforeShelfHead: "Les cinq recueils",
      beforeStand: "Les sources derrière le conte, désormais aussi de Sicile : Les Nuits plaisantes de Straparola, Le Conte des contes de Basile, les Histoires ou contes du temps passé de Perrault, les Kinder- und Hausmärchen des frères Grimm et les Fiabe, novelle e racconti popolari siciliani de Giuseppe Pitrè, avec l’original sicilien, la version en italien courant et les langues du site.",
      beforeText: "Cinq recueils fondateurs et 646 contes, de l’Italie de la Renaissance et de la Sicile aux frères Grimm — avec les originaux siciliens de Pitrè et leur version en italien courant.",
      beforePresentP1: "Before Lang réunit les recueils qui ont préparé le terrain aux livres de fées en couleurs d’Andrew Lang : Le piacevoli notti de Giovanni Francesco Straparola (1550–1553), Lo cunto de li cunti de Giambattista Basile (1634–1636), les Histoires ou contes du temps passé de Charles Perrault (1697), les Kinder- und Hausmärchen de Jacob et Wilhelm Grimm (1812–1857) et les Fiabe, novelle e racconti popolari siciliani de Giuseppe Pitrè (1875). Les 300 contes siciliens de Pitrè ont été traduits d’abord en italien courant, puis de l’italien vers les cinq autres langues du site.",
      beforePresentP2: "La section réunit 646 contes en six langues. Chaque conte a son lecteur, son résumé, sa classification et son entrée de recherche ; les contes de Pitrè offrent aussi le texte sicilien original, avec les variantes, les rapprochements et les notes lexicales du curateur en italien. La barre latérale de ces pages n’affiche que les cinq recueils Before Lang, afin que ce rayon se lise seul.",
      beforePresentP3: "Les textes sources sont du domaine public. Les traductions ont été préparées pour ce site avec Meta Muse Ember 1.1 et révisées éditorialement avec Gemini 3.1 Flash Lite. Le texte de Pitrè provient de Liber Liber / Progetto Manuzio. Utilisez Recherche pour parcourir toute la bibliothèque, ou ouvrez un recueil ci-dessous et commencez à lire.",
      homeHead: "Quarante-neuf livres, une seule salle de lecture.",
      homeStand: "Les livres de fées en couleurs d’Andrew Lang, « The Arabian Nights », les douze volumes complémentaires, les cinq recueils Before Lang et les dix-neuf recueils Beyond Lang, à lire côte à côte en six langues.",
      homeContents: "Les vingt-cinq livres d’Andrew et Leonora Lang — les douze livres de fées en couleurs, Les Mille et Une Nuits et les douze volumes d’Autres contes — les cinq recueils fondateurs Before Lang (Straparola, Basile, Perrault, Grimm et Pitrè) et les dix-neuf recueils Beyond Lang. Chaque conte est ici en anglais, italien, français, allemand, espagnol et portugais : 2 342 entrées, avec les illustrations des éditions originales et trois volumes conservés en PDF.",
      sourceText: "Les livres de Lang proviennent des eBooks Project Gutenberg des éditions Longmans, avec des couvertures et pages de titre numérisées d’anciennes éditions Longmans ; leurs traductions d’accompagnement ont été préparées pour ce site. Les recueils Before Lang proviennent de Project Gutenberg, Wikisource et Liber Liber / Progetto Manuzio (Straparola, Basile, Perrault, Grimm, Pitrè) ; le texte sicilien de Pitrè provient de l’édition Liber Liber, avec ses variantes, rapprochements et notes originales en italien. Les traductions ont été préparées avec Meta Muse Ember 1.1 et révisées par Gemini 3.1 Flash Lite. Les recueils Beyond Lang proviennent de Project Gutenberg, Wikisource, Internet Archive et Internet Sacred Text Archive. Les années des livres sont celles de leur première publication.",
      originalText: "Original sicilien",
      curatorNotes: "Notes du curateur (texte original en italien)"
    },
    de: {
      beforeShelfHead: "Die fünf Sammlungen",
      beforeStand: "Die Quellen hinter dem Märchen, nun auch aus Sizilien: Straparolas Le piacevoli notti, Basiles Lo cunto de li cunti, Perraults Histoires ou contes du temps passé, die Kinder- und Hausmärchen der Brüder Grimm und Giuseppe Pitrès Fiabe, novelle e racconti popolari siciliani — mit dem sizilianischen Original, der aktuellen italienischen Fassung und den Sprachen der Seite.",
      beforeText: "Fünf grundlegende Sammlungen und 646 Märchen, vom Italien der Renaissance und von Sizilien bis zu den Brüdern Grimm — mit Pitrès sizilianischen Originalen und der italienischen Fassung.",
      beforePresentP1: "Before Lang versammelt die Sammlungen, die den Boden für Andrew Langs bunte Märchenbücher bereitet haben: Giovanni Francesco Straparolas Le piacevoli notti (1550–1553), Giambattista Basiles Lo cunto de li cunti (1634–1636), Charles Perraults Histoires ou contes du temps passé (1697), Jacob und Wilhelm Grimms Kinder- und Hausmärchen (1812–1857) und Giuseppe Pitrès Fiabe, novelle e racconti popolari siciliani (1875). Pitrès 300 sizilianische Märchen wurden zuerst ins heutige Italienisch und dann aus dem Italienischen in die fünf anderen Sprachen der Seite übersetzt.",
      beforePresentP2: "Der Abschnitt umfasst 646 Märchen in sechs Sprachen. Jedes Märchen hat seinen eigenen Leser, eine Zusammenfassung, eine Klassifikation und einen Sucheintrag; Pitrès Märchen bieten zusätzlich den sizilianischen Originaltext sowie die Varianten, Vergleiche und Wortnotizen des Herausgebers auf Italienisch. Die Seitenleiste dieser Seiten zeigt nur die fünf Before-Lang-Sammlungen, sodass dieses Regal für sich gelesen werden kann.",
      beforePresentP3: "Die Quellentexte sind gemeinfrei. Die Übersetzungen wurden für diese Seite mit Meta Muse Ember 1.1 erstellt und redaktionell mit Gemini 3.1 Flash Lite überarbeitet. Pitrès Text stammt aus Liber Liber / Progetto Manuzio. Nutzen Sie die Suche für die ganze Bibliothek oder öffnen Sie eine Sammlung unten und beginnen Sie zu lesen.",
      homeHead: "Neunundvierzig Bücher, ein Lesesaal.",
      homeStand: "Die farbigen Märchenbücher von Andrew Lang, The Arabian Nights, die zwölf Begleitbände, die fünf Before-Lang-Sammlungen und die neunzehn Beyond-Lang-Sammlungen, Seite an Seite in sechs Sprachen gelesen.",
      homeContents: "Die fünfundzwanzig Bücher von Andrew und Leonora Lang — die zwölf bunten Märchenbücher, Die Geschichten aus Tausendundeiner Nacht und die zwölf Bände der Anderen Erzählungen — die fünf grundlegenden Before-Lang-Sammlungen (Straparola, Basile, Perrault, Grimm und Pitrè) und die neunzehn Beyond-Lang-Sammlungen. Jedes Märchen gibt es hier auf Englisch, Italienisch, Französisch, Deutsch, Spanisch und Portugiesisch: 2.342 Einträge, mit den Illustrationen der Originalausgaben und drei Bänden als PDF-Scans.",
      sourceText: "Die Lang-Bücher stammen aus Project-Gutenberg-eBooks der Longmans-Ausgaben, mit Umschlägen und Titelseiten aus Scans früher Longmans-Ausgaben; ihre Begleitübersetzungen wurden für diese Seite erstellt. Die Before-Lang-Sammlungen stammen aus Project Gutenberg, Wikisource und Liber Liber / Progetto Manuzio (Straparola, Basile, Perrault, Grimm, Pitrè); Pitrès sizilianischer Text stammt aus der Liber-Liber-Ausgabe, mit seinen originalen Varianten, Vergleichen und Notizen auf Italienisch. Die Übersetzungen wurden mit Meta Muse Ember 1.1 erstellt und redaktionell mit Gemini 3.1 Flash Lite überarbeitet. Die Beyond-Lang-Sammlungen stammen aus Project Gutenberg, Wikisource, dem Internet Archive und dem Internet Sacred Text Archive. Die Buchjahre sind die Jahre der Erstveröffentlichung.",
      originalText: "Sizilianisches Original",
      curatorNotes: "Anmerkungen des Herausgebers (italienischer Originaltext)"
    },
    es: {
      beforeShelfHead: "Las cinco colecciones",
      beforeStand: "Las fuentes detrás del cuento, ahora también de Sicilia: Las noches placenteras de Straparola, El cuento de los cuentos de Basile, las Historias o cuentos del tiempo pasado de Perrault, los Cuentos de niños y del hogar de los hermanos Grimm y las Fiabe, novelle e racconti popolari siciliani de Giuseppe Pitrè, con el original siciliano, la versión en italiano actual y las lenguas del sitio.",
      beforeText: "Cinco colecciones fundacionales y 646 cuentos, de la Italia renacentista y Sicilia a los hermanos Grimm — con los originales sicilianos de Pitrè y su versión en italiano actual.",
      beforePresentP1: "Before Lang reúne las colecciones que prepararon el terreno para los libros de hadas de colores de Andrew Lang: Le piacevoli notti de Giovanni Francesco Straparola (1550–1553), Lo cunto de li cunti de Giambattista Basile (1634–1636), las Histoires ou contes du temps passé de Charles Perrault (1697), los Kinder- und Hausmärchen de Jacob y Wilhelm Grimm (1812–1857) y las Fiabe, novelle e racconti popolari siciliani de Giuseppe Pitrè (1875). Los 300 cuentos sicilianos de Pitrè se tradujeron primero al italiano actual y luego del italiano a las otras cinco lenguas del sitio.",
      beforePresentP2: "La sección reúne 646 cuentos en seis lenguas. Cada cuento tiene su propio lector, resumen, clasificación y entrada de búsqueda; los cuentos de Pitrè ofrecen también el texto original siciliano, junto con las variantes, concordancias y notas léxicas del curador en italiano. La barra lateral de estas páginas solo muestra las cinco colecciones Before Lang, para que este estante se pueda leer por separado.",
      beforePresentP3: "Los textos fuente son de dominio público. Las traducciones se prepararon para este sitio con Meta Muse Ember 1.1 y se revisaron editorialmente con Gemini 3.1 Flash Lite. El texto de Pitrè procede de Liber Liber / Progetto Manuzio. Usa Buscar para recorrer toda la biblioteca o abre una colección abajo y empieza a leer.",
      homeHead: "Cuarenta y nueve libros, una sola sala de lectura.",
      homeStand: "Los libros de hadas de colores de Andrew Lang, Las mil y una noches, los doce volúmenes compañeros, las cinco colecciones Before Lang y las diecinueve colecciones Beyond Lang, leídos juntos en seis lenguas.",
      homeContents: "Los veinticinco libros de Andrew y Leonora Lang — los doce libros de hadas de colores, Las mil y una noches y los doce volúmenes de Otros cuentos — las cinco colecciones fundacionales Before Lang (Straparola, Basile, Perrault, Grimm y Pitrè) y las diecinueve colecciones Beyond Lang. Cada cuento está aquí en inglés, italiano, francés, alemán, español y portugués: 2.342 entradas, con las ilustraciones de las ediciones originales y tres volúmenes en PDF.",
      sourceText: "Los libros de Lang proceden de los eBooks de Project Gutenberg de las ediciones Longmans, con cubiertas y portadas escaneadas de antiguas ediciones Longmans; sus traducciones compañeras se prepararon para este sitio. Las colecciones Before Lang proceden de Project Gutenberg, Wikisource y Liber Liber / Progetto Manuzio (Straparola, Basile, Perrault, Grimm, Pitrè); el texto siciliano de Pitrè procede de la edición de Liber Liber, con sus variantes, concordancias y notas originales en italiano. Las traducciones se prepararon con Meta Muse Ember 1.1 y se revisaron editorialmente con Gemini 3.1 Flash Lite. Las colecciones Beyond Lang proceden de Project Gutenberg, Wikisource, Internet Archive e Internet Sacred Text Archive. Los años de los libros son los de su primera publicación.",
      originalText: "Original siciliano",
      curatorNotes: "Notas del curador (texto original en italiano)"
    },
    pt: {
      beforeShelfHead: "As cinco coleções",
      beforeStand: "As fontes por trás do conto, agora também da Sicília: As Noites Agradáveis de Straparola, O Conto dos Contos de Basile, as Histórias ou Contos do Tempo Passado de Perrault, os Contos para a Infância e para a Casa dos irmãos Grimm e as Fiabe, novelle e racconti popolari siciliani de Giuseppe Pitrè, com o original siciliano, a versão em italiano atual e as línguas do site.",
      beforeText: "Cinco coleções fundadoras e 646 contos, da Itália renascentista e da Sicília aos irmãos Grimm — com os originais sicilianos de Pitrè e a versão em italiano atual.",
      beforePresentP1: "Before Lang reúne as coleções que prepararam o terreno para os livros de fadas coloridos de Andrew Lang: Le piacevoli notti de Giovanni Francesco Straparola (1550–1553), Lo cunto de li cunti de Giambattista Basile (1634–1636), as Histoires ou contes du temps passé de Charles Perrault (1697), os Kinder- und Hausmärchen de Jacob e Wilhelm Grimm (1812–1857) e as Fiabe, novelle e racconti popolari siciliani de Giuseppe Pitrè (1875). Os 300 contos sicilianos de Pitrè foram traduzidos primeiro para italiano atual e depois do italiano para as outras cinco línguas do site.",
      beforePresentP2: "A seção reúne 646 contos em seis línguas. Cada conto tem o seu leitor, resumo, classificação e entrada de pesquisa; os contos de Pitrè oferecem também o texto original siciliano, com as variantes, confrontos e notas lexicais do curador em italiano. A barra lateral destas páginas mostra apenas as cinco coleções Before Lang, para que esta prateleira possa ser lida por si só.",
      beforePresentP3: "Os textos fuente são de domínio público. As traduções foram preparadas para este site com Meta Muse Ember 1.1 e revistas editorialmente com Gemini 3.1 Flash Lite. O texto de Pitrè provém da Liber Liber / Progetto Manuzio. Usa Pesquisar para percorrer toda a biblioteca, ou abre uma coleção abaixo e começa a ler.",
      homeHead: "Quarenta e nove livros, uma só sala de leitura.",
      homeStand: "Os livros de fadas coloridos de Andrew Lang, As Mil e Uma Noites, os doze volumes companheiros, as cinco coleções Before Lang e as dezanove coleções Beyond Lang, lidos lado a lado em seis línguas.",
      homeContents: "Os vinte e cinco livros de Andrew e Leonora Lang — os doze livros de fadas coloridos, As Mil e Uma Noites e os doze volumes de Outros Contos — as cinco coleções fundadoras Before Lang (Straparola, Basile, Perrault, Grimm e Pitrè) e as dezanove coleções Beyond Lang. Cada conto está aqui em inglês, italiano, francês, alemão, espanhol e português: 2 342 entradas, com as ilustrações das edições originais e três volumes em PDF.",
      sourceText: "Os livros de Lang vêm dos eBooks do Project Gutenberg das edições Longmans, com capas e páginas de título digitalizadas de antigas edições Longmans; as suas traduções companheiras foram preparadas para este site. As coleções Before Lang vêm do Project Gutenberg, Wikisource e Liber Liber / Progetto Manuzio (Straparola, Basile, Perrault, Grimm, Pitrè); o texto siciliano de Pitrè vem da edição Liber Liber, com as suas variantes, confrontos e notas originais em italiano. As traduções foram preparadas com Meta Muse Ember 1.1 e revistas editorialmente com Gemini 3.1 Flash Lite. As coleções Beyond Lang vêm do Project Gutenberg, Wikisource, Internet Archive e Internet Sacred Text Archive. Os anos dos livros são os da primeira publicação.",
      originalText: "Original siciliano",
      curatorNotes: "Notas do curador (texto original em italiano)"
    }
  };
  Object.keys(PITRE_STRINGS).forEach(function (lc) {
    var add = PITRE_STRINGS[lc];
    var dst = STR[lc] || (STR[lc] = {});
    Object.keys(add).forEach(function (k) { dst[k] = add[k]; });
  });

  var PRESENTATION_UI_STRINGS = {
    en: { navPresentation: "Presentation", presentationHead: "Presentation", presentationNote: "The idea, the method, the aim.", presentationBack: "Back to the library", presentationCredit: "The Lang Folktale Library · project presentation", presentationTocLabel: "Chapters", sidePresentation: "The idea" },
    it: { navPresentation: "Presentazione", presentationHead: "Presentazione", presentationNote: "L’idea, il metodo, l’obiettivo.", presentationBack: "Torna alla biblioteca", presentationCredit: "The Lang Folktale Library · presentazione del progetto", presentationTocLabel: "Capitoli", sidePresentation: "L’idea" },
    fr: { navPresentation: "Présentation", presentationHead: "Présentation", presentationNote: "L’idée, la méthode, le but.", presentationBack: "Retour à la bibliothèque", presentationCredit: "The Lang Folktale Library · présentation du projet", presentationTocLabel: "Chapitres", sidePresentation: "L’idée" },
    de: { navPresentation: "Präsentation", presentationHead: "Präsentation", presentationNote: "Die Idee, die Methode, das Ziel.", presentationBack: "Zurück zur Bibliothek", presentationCredit: "The Lang Folktale Library · Projektvorstellung", presentationTocLabel: "Kapitel", sidePresentation: "Die Idee" },
    es: { navPresentation: "Presentación", presentationHead: "Presentación", presentationNote: "La idea, el método, el objetivo.", presentationBack: "Volver a la biblioteca", presentationCredit: "The Lang Folktale Library · presentación del proyecto", presentationTocLabel: "Capítulos", sidePresentation: "La idea" },
    pt: { navPresentation: "Apresentação", presentationHead: "Apresentação", presentationNote: "A ideia, o método, o objetivo.", presentationBack: "Voltar à biblioteca", presentationCredit: "The Lang Folktale Library · apresentação do projeto", presentationTocLabel: "Capítulos", sidePresentation: "A ideia" }
  };
  Object.keys(PRESENTATION_UI_STRINGS).forEach(function (lc) {
    var add = PRESENTATION_UI_STRINGS[lc];
    var dst = STR[lc] || (STR[lc] = {});
    Object.keys(add).forEach(function (k) { dst[k] = add[k]; });
  });

  var FRONTMATTER_UI_STRINGS = {
    en: { dedication: "Dedication", introduction: "Introduction", notes: "Notes" },
    it: { dedication: "Dedica", introduction: "Introduzione", notes: "Note" },
    fr: { dedication: "Dédicace", introduction: "Introduction", notes: "Notes" },
    de: { dedication: "Widmung", introduction: "Einleitung", notes: "Anmerkungen" },
    es: { dedication: "Dedicatoria", introduction: "Introducción", notes: "Notas" },
    pt: { dedication: "Dedicatória", introduction: "Introdução", notes: "Notas" }
  };
  Object.keys(FRONTMATTER_UI_STRINGS).forEach(function (lc) {
    var add = FRONTMATTER_UI_STRINGS[lc];
    var dst = STR[lc] || (STR[lc] = {});
    Object.keys(add).forEach(function (k) { dst[k] = add[k]; });
  });

  function t(key) { return (STR[state.lang] && STR[state.lang][key]) || STR.en[key] || key; }
  function otherLang() { return state.lang === "en" ? "it" : "en"; }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function prefersReducedMotion() {
    try { return window.matchMedia("(prefers-reduced-motion: reduce)").matches; }
    catch (e) { return false; }
  }
  function animateRouteEntrance() {
    if (!view || prefersReducedMotion()) return;
    view.classList.remove("is-route-entering");
    void view.offsetWidth;
    view.classList.add("is-route-entering");
    var child = view.firstElementChild;
    if (child) child.addEventListener("animationend", function () {
      view.classList.remove("is-route-entering");
    }, { once: true });
  }
  function fmtNum(n) {
    try { return new Intl.NumberFormat(LOCALES[state.lang] || "en-US").format(n); }
    catch (e) { return String(n); }
  }
  function sortedBooks() {
    return LIB.books.slice().sort(function (a, b) {
      return (a.year - b.year) || (a.order - b.order);
    });
  }
  function sectionOf(book) {
    if (book.section === "other" || book.section === "beyond" || book.section === "before") return book.section;
    return "coloured";
  }
  function sectionBooks(section) {
    return sortedBooks().filter(function (b) { return sectionOf(b) === section; });
  }
  function routeIsSection(route, section) {
    route = route || state.route;
    if (!route) return false;
    if (route.name === section) return true;
    if ((route.name === "book" || route.name === "read") && route.bid) {
      var b = bookById(route.bid);
      return !!(b && sectionOf(b) === section);
    }
    return false;
  }
  function routeIsBeyond(route) { return routeIsSection(route, "beyond"); }
  function routeIsBefore(route) { return routeIsSection(route, "before"); }
  function routeIsPresentation(route) { return !!(route && route.name === "presentation"); }
  function countWord(book) {
    if (book.id === "bluepoetry") return t("poems");
    return book.storyCount === 1 ? t("tale") : t("tales");
  }
  function bookById(id) {
    for (var i = 0; i < LIB.books.length; i++) if (LIB.books[i].id === id) return LIB.books[i];
    return null;
  }
  function bookTitle(book) { return book.title[state.lang] || book.title.en || ""; }
  function peerTitle(book) { return book.title[otherLang()] || book.title.en || ""; }
  function storyTitle(story) { return story.title[state.lang] || story.title.en || ""; }
  function peerStoryTitle(story) { return story.title[otherLang()] || story.title.en || ""; }
  function normalize(s) {
    return String(s || "").toLowerCase().replace(/ß/g, "ss").replace(/œ/g, "oe").replace(/æ/g, "ae").replace(/ø/g, "o").replace(/ł/g, "l")
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
  }

  function applyStaticStrings() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (STR[state.lang][key]) el.textContent = STR[state.lang][key];
    });
    document.querySelectorAll("[data-lang-choice]").forEach(function (btn) {
      var isTop = btn.closest(".lang-switch") !== null;
      if (isTop) btn.setAttribute("aria-pressed", btn.getAttribute("data-lang-choice") === state.lang ? "true" : "false");
    });
    if (searchInput) searchInput.placeholder = t("searchPh");
    populateSearchFilters();
    renderSearchChips();
    document.title = t("brand") + ". " + (STR[state.lang].docSub || STR.en.docSub || "");
    var picker = document.querySelector(".bg-picker");
    if (picker) picker.setAttribute("aria-label", t("bgLabel"));
    document.querySelectorAll("[data-bg-choice]").forEach(function (btn) {
      var name = t("bg" + btn.getAttribute("data-bg-choice").charAt(0).toUpperCase() + btn.getAttribute("data-bg-choice").slice(1));
      btn.setAttribute("aria-label", name);
      btn.setAttribute("title", name);
    });
    syncLangLabels();
  }

  function applyBg(theme) {
    if (BG_THEMES.indexOf(theme) === -1) theme = "paper";
    state.bg = theme;
    if (theme === "paper") document.documentElement.removeAttribute("data-theme");
    else document.documentElement.setAttribute("data-theme", theme);
    document.querySelectorAll("[data-bg-choice]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-bg-choice") === theme ? "true" : "false");
    });
    try { window.localStorage.setItem("tales-bg", theme); } catch (e) { /* ignore */ }
  }

  function syncLangLabels() {
    document.querySelectorAll(".lang-switch [data-lang-choice]").forEach(function (btn) {
      var code = btn.getAttribute("data-lang-choice");
      btn.textContent = LANG_CODES[code] || code.toUpperCase();
      btn.setAttribute("aria-label", LANG_LABELS[code] || code);
    });
  }

  function setLang(lang, keepScroll) {
    if (LANGS.indexOf(lang) === -1) return;
    var st = viewer ? viewer.scrollTop : 0;
    state.showOriginal = false;
    state.lang = lang;
    try { window.localStorage.setItem("tales-lang", lang); } catch (e) { /* ignore */ }
    applyStaticStrings();
    renderSidebar();
    renderRoute({ keepScroll: keepScroll ? st : null });
  }

  function getBook(bid, lang) {
    return (window.TALES_BOOKS && window.TALES_BOOKS[bid] && window.TALES_BOOKS[bid][lang]) || null;
  }
  function loadBook(bid, lang) {
    lang = lang || state.lang;
    var cached = getBook(bid, lang);
    if (cached) return Promise.resolve(cached);
    var key = bid + ":" + lang;
    if (loadPromises[key]) return loadPromises[key];
    loadPromises[key] = new Promise(function (resolve, reject) {
      var script = document.createElement("script");
      script.src = "data/books/" + encodeURIComponent(bid) + "/" + encodeURIComponent(lang) + ".js";
      script.onload = function () {
        var data = getBook(bid, lang);
        if (data) resolve(data);
        else { delete loadPromises[key]; reject(new Error("Book data missing")); }
      };
      script.onerror = function () { delete loadPromises[key]; reject(new Error("Book data failed")); };
      document.body.appendChild(script);
    });
    return loadPromises[key];
  }

  var annotationPromises = {};
  function getAnnotations(bid) {
    return (window.TALES_ANNOTATIONS && window.TALES_ANNOTATIONS[bid]) || null;
  }
  function loadAnnotations(bid) {
    var cached = getAnnotations(bid);
    if (cached) return Promise.resolve(cached);
    if (annotationPromises[bid]) return annotationPromises[bid];
    annotationPromises[bid] = new Promise(function (resolve, reject) {
      var script = document.createElement("script");
      script.src = "data/books/" + encodeURIComponent(bid) + "/annotations.js";
      script.onload = function () {
        var data = getAnnotations(bid);
        if (data) resolve(data);
        else { delete annotationPromises[bid]; reject(new Error("Annotations missing")); }
      };
      script.onerror = function () { delete annotationPromises[bid]; reject(new Error("Annotations failed")); };
      document.body.appendChild(script);
    });
    return annotationPromises[bid];
  }

  function parseRoute() {
    var raw = (window.location.hash || "#/").replace(/^#\/?/, "");
    var hashQuery = "";
    var qi = raw.indexOf("?");
    if (qi !== -1) { hashQuery = raw.slice(qi + 1); raw = raw.slice(0, qi); }
    var parts = raw.split("/").filter(function (p) { return p.length > 0; }).map(function (p) {
      try { return decodeURIComponent(p); } catch (e) { return p; }
    });
    if (parts.length === 0) return { name: "home" };
    if (parts[0] === "beyond") return { name: "beyond" };
    if (parts[0] === "before") return { name: "before" };
    if (parts[0] === "presentation") return { name: "presentation" };
    if (parts[0] === "lang") return { name: "lang" };
    if (parts[0] === "guide") return { name: "guide" };
    if (parts[0] === "book" && parts[1]) return { name: "book", bid: parts[1] };
    if (parts[0] === "summaries") return { name: "summaries" };
    if (parts[0] === "search") {
      var q = "";
      try { q = new URLSearchParams(hashQuery).get("q") || ""; } catch (e) { q = ""; }
      return { name: "search", q: q, qProvided: hashQuery.indexOf("q=") !== -1 };
    }
    if (parts[0] === "read" && parts[1] && parts[2]) return { name: "read", bid: parts[1], slug: parts[2] };
    return { name: "notfound" };
  }

  function setCurrentNav() {
    var route = state.route;
    document.querySelectorAll("[data-nav]").forEach(function (a) {
      var nav = a.getAttribute("data-nav");
      var beyond = routeIsBeyond(route);
      var before = routeIsBefore(route);
      var presentation = routeIsPresentation(route);
      var current = (nav === "home" && !beyond && !before && !presentation && (route.name === "home" || route.name === "book" || route.name === "read")) ||
        (nav === "beyond" && beyond) || (nav === "before" && before) || (nav === "presentation" && presentation) ||
        (nav === "lang" && route.name === "lang") || (nav === "guide" && route.name === "guide") ||
        (nav === "summaries" && route.name === "summaries") || (nav === "search" && route.name === "search");
      if (current) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
  }

  function setInert(selector, on) {
    document.querySelectorAll(selector).forEach(function (el) {
      if (on) el.setAttribute("inert", "");
      else el.removeAttribute("inert");
    });
  }
  function syncSidebarA11y() {
    if (!sidebar) return;
    var mobile = isMobileSidebar();
    var open = document.body.classList.contains("sidebar-open");
    if (mobile) {
      if (open) {
        sidebar.removeAttribute("inert");
        sidebar.removeAttribute("aria-hidden");
        sidebar.setAttribute("role", "dialog");
        sidebar.setAttribute("aria-modal", "true");
      } else {
        sidebar.setAttribute("inert", "");
        sidebar.setAttribute("aria-hidden", "true");
        sidebar.removeAttribute("role");
        sidebar.removeAttribute("aria-modal");
      }
    } else {
      sidebar.removeAttribute("inert");
      sidebar.removeAttribute("aria-hidden");
      sidebar.removeAttribute("role");
      sidebar.removeAttribute("aria-modal");
    }
    if (contentsToggle) contentsToggle.setAttribute("aria-expanded", mobile && open ? "true" : "false");
  }

  function closeSidebar(opts) {
    opts = opts || {};
    var wasOpen = document.body.classList.contains("sidebar-open");
    document.body.classList.remove("sidebar-open");
    scrim.hidden = true;
    scrim.classList.remove("is-open");
    setInert(".topbar, .viewer, .skip-link", false);
    syncSidebarA11y();
    if (wasOpen && opts.restoreFocus !== false && isMobileSidebar() && contentsToggle) {
      contentsToggle.focus({ preventScroll: true });
    }
  }
  function openSidebar() {
    if (!isMobileSidebar()) return;
    document.body.classList.add("sidebar-open");
    scrim.hidden = false;
    requestAnimationFrame(function () { scrim.classList.add("is-open"); });
    setInert(".topbar, .viewer, .skip-link", true);
    syncSidebarA11y();
    if (sidebar) sidebar.focus({ preventScroll: true });
  }
  function isMobileSidebar() { return window.matchMedia("(max-width: 64rem)").matches; }

  function sidebarBookHtml(book, route) {
      var expanded = state.expandedBook === book.id;
      var talesWord = countWord(book);
      var toggleLabel = t("showHideTales") + " " + bookTitle(book);
      var html = '<div class="book-group" data-book="' + esc(book.id) + '">'
        + '<div class="book-head">'
        + '<a class="book-title-link" href="#/book/' + esc(book.id) + '" title="' + esc(peerTitle(book)) + '">'
        + '<span class="bt-title">' + esc(bookTitle(book)) + '</span>'
        + '<span class="bt-meta num">' + book.year + ', ' + book.storyCount + ' ' + esc(talesWord) + '</span>'
        + '</a>'
        + '<button type="button" class="book-toggle" data-book-toggle="' + esc(book.id) + '" aria-expanded="' + (expanded ? "true" : "false") + '" aria-controls="panel-' + esc(book.id) + '" aria-label="' + esc(toggleLabel) + '">'
        + '<span class="bt-caret" aria-hidden="true">+</span>'
        + '</button>'
        + '</div>'
        + '<div class="book-panel" id="panel-' + esc(book.id) + '"' + (expanded ? "" : " hidden") + '>'
        + (book.pdf ? '<p class="pdf-panel-note">' + esc(t("pdfNote")) + '</p>' : "");
      book.stories.forEach(function (story) {
        if (book.pdf) {
          html += '<a class="tale-link" href="' + esc(book.pdf) + '#page=' + story.pdfPage + '" target="_blank" rel="noopener noreferrer" title="' + esc(peerStoryTitle(story)) + '">'
            + '<span class="tale-num num">' + String(story.n).padStart(2, "0") + '</span>'
            + '<span class="tale-title">' + esc(storyTitle(story)) + '</span></a>';
          return;
        }
        var current = route.name === "read" && route.bid === book.id && route.slug === story.slug;
        html += '<a class="tale-link" href="#/read/' + esc(book.id) + '/' + encodeURIComponent(story.slug) + '"'
          + (current ? ' aria-current="true"' : "") + ' title="' + esc(peerStoryTitle(story)) + '">'
          + '<span class="tale-num num">' + String(story.n).padStart(2, "0") + '</span>'
          + '<span class="tale-title">' + esc(storyTitle(story)) + '</span></a>';
      });
      html += '</div></div>';
      return html;
  }

  function renderSidebar() {
    if (!LIB || !sidebarBooks) return;
    var route = state.route;
    var beyondMode = routeIsBeyond(route);
    var beforeMode = routeIsBefore(route);
    var presentationMode = routeIsPresentation(route);
    if (sidebar) {
      sidebar.classList.toggle("beyond-mode", beyondMode);
      sidebar.classList.toggle("before-mode", beforeMode);
      sidebar.classList.toggle("presentation-mode", presentationMode);
    }
    var st = document.querySelector(".sidebar-title");
    var sn = document.querySelector(".sidebar-note");
    if (st) st.textContent = presentationMode ? t("presentationHead") : (beforeMode ? t("beforeHead") : (beyondMode ? t("beyondHead") : t("sidebarTitle")));
    if (sn) sn.textContent = presentationMode ? t("presentationNote") : (beforeMode ? t("beforeNote") : (beyondMode ? t("beyondNote") : t("sidebarNote")));
    var html = "";
    if (presentationMode) {
      var pres = (window.TALES_PRESENTATION && (window.TALES_PRESENTATION[state.lang] || window.TALES_PRESENTATION.en)) || null;
      html = "";
      if (pres && pres.sections) {
        html += '<nav class="presentation-toc" aria-label="' + esc(t("presentationTocLabel")) + '">';
        pres.sections.forEach(function (sec, idx) {
          html += '<a href="#/presentation" data-pres-jump="' + esc(sec.id) + '"><span class="toc-num">' + String(idx + 1).padStart(2, "0") + '</span><span>' + esc(sec.title) + '</span></a>';
        });
        html += '</nav>';
      }
      html += '<p class="side-back"><a href="#/">← ' + esc(t("presentationBack")) + '</a></p>';
      sidebarBooks.innerHTML = html;
      return;
    }
    if (beforeMode) {
      html = '<p class="side-section-title">' + esc(t("beforeHead")) + '</p>'
        + '<p class="side-section-note">' + esc(t("beforeNote")) + '</p>';
      sectionBooks("before").forEach(function (book) { html += sidebarBookHtml(book, route); });
      html += '<p class="side-back"><a href="#/">← ' + esc(t("beforeBack")) + '</a></p>';
      sidebarBooks.innerHTML = html;
      return;
    }
    if (beyondMode) {
      html = '<p class="side-section-title">' + esc(t("beyondHead")) + '</p>'
        + '<p class="side-section-note">' + esc(t("beyondNote")) + '</p>';
      sectionBooks("beyond").forEach(function (book) { html += sidebarBookHtml(book, route); });
      html += '<p class="side-back"><a href="#/">← ' + esc(t("beyondBack")) + '</a></p>';
      sidebarBooks.innerHTML = html;
      return;
    }
    html = '<p class="side-section-title">' + esc(t("sideColouredHead")) + '</p>';
    sectionBooks("coloured").forEach(function (book) { html += sidebarBookHtml(book, route); });
    html += '<p class="side-section-title">' + esc(t("otherHead")) + '</p>'
      + '<p class="side-section-note">' + esc(t("otherNote")) + '</p>';
    sectionBooks("other").forEach(function (book) { html += sidebarBookHtml(book, route); });
    sidebarBooks.innerHTML = html;
  }

  var searchDocs = null;
  var auxPromise = null;
  var searchSeq = 0;
  var shardCache = {};
  var metaVocab = null;
  var FIELD_ALIASES = {
    atu: "atu", tipo: "atu", type: "atu", typ: "atu",
    cap: "chapter", capitolo: "chapter", chapter: "chapter", chapitre: "chapter", kapitel: "chapter", capitulo: "chapter", "capítulo": "chapter",
    tag: "tag", motivo: "tag", motivi: "tag", motif: "tag", motifs: "tag", theme: "tag", tema: "tag", thema: "tag",
    paese: "region", regione: "region", region: "region", pays: "region", land: "region", pais: "region", "país": "region", "región": "region", "região": "region",
    fonte: "source", source: "source", quelle: "source", fuente: "source",
    genere: "genre", genre: "genre", gattung: "genre", "género": "genre", genero: "genre",
    libro: "book", book: "book", livre: "book", buch: "book",
    anno: "year", year: "year", jahr: "year", "año": "year", ano: "year",
    titolo: "title", title: "title", titre: "title", titel: "title", "título": "title",
    sommario: "summary", summary: "summary", "résumé": "summary", resume: "summary", zusammenfassung: "summary", resumen: "summary", resumo: "summary",
    testo: "text", text: "text", texte: "text", texto: "text"
  };

  var ORIGIN_I18N = {
    "french": { en: "French", it: "francese", fr: "français", de: "französisch", es: "francés", pt: "francês", alt: "francia france frankreich francia franca" },
    "german": { en: "German", it: "tedesco", fr: "allemand", de: "deutsch", es: "alemán", pt: "alemão", alt: "germania allemagne deutschland alemania alemanha" },
    "slavic": { en: "Slavic", it: "slavo", fr: "slave", de: "slawisch", es: "eslavo", pt: "eslavo", alt: "slavi" },
    "danish": { en: "Danish", it: "danese", fr: "danois", de: "dänisch", es: "danés", pt: "dinamarquês", alt: "danimarca danemark dänemark dinamarca" },
    "italian": { en: "Italian", it: "italiano", fr: "italien", de: "italienisch", es: "italiano", pt: "italiano", alt: "italia italie italien" },
    "icelandic": { en: "Icelandic", it: "islandese", fr: "islandais", de: "isländisch", es: "islandés", pt: "islandês", alt: "islanda islande island islandia islândia" },
    "norwegian": { en: "Norwegian", it: "norvegese", fr: "norvégien", de: "norwegisch", es: "noruego", pt: "norueguês", alt: "norvegia norvège norwegen noruega" },
    "scotland": { en: "Scotland", it: "Scozia", fr: "Écosse", de: "Schottland", es: "Escocia", pt: "Escócia", alt: "scottish scozzese écossais schottisch escocés escocês" },
    "scottish": { en: "Scottish", it: "scozzese", fr: "écossais", de: "schottisch", es: "escocés", pt: "escocês", alt: "scotland scozia écosse schottland escocia escócia" },
    "japanese": { en: "Japanese", it: "giapponese", fr: "japonais", de: "japanisch", es: "japonés", pt: "japonês", alt: "giappone japon japan japón japão" },
    "indian": { en: "Indian", it: "indiano", fr: "indien", de: "indisch", es: "indio", pt: "indiano", alt: "india indie indien indien" },
    "hungarian": { en: "Hungarian", it: "ungherese", fr: "hongrois", de: "ungarisch", es: "húngaro", pt: "húngaro", alt: "ungheria hongrie ungarn hungría hungria" },
    "native american": { en: "Native American", it: "nativo americano", fr: "amérindien", de: "indianisch", es: "nativo americano", pt: "nativo americano", alt: "indiani d'america amérindiens" },
    "russian": { en: "Russian", it: "russo", fr: "russe", de: "russisch", es: "ruso", pt: "russo", alt: "russia russie russland rusia" },
    "estonian": { en: "Estonian", it: "estone", fr: "estonien", de: "estnisch", es: "estonio", pt: "estónio", alt: "estonia estonie estland estónia" },
    "lapp": { en: "Lapp", it: "lappone", fr: "lapon", de: "lappländisch", es: "lapón", pt: "lapão", alt: "lapland lapponia lappland lapponia lapônia" },
    "romanian": { en: "Romanian", it: "rumeno", fr: "roumain", de: "rumänisch", es: "rumano", pt: "romeno", alt: "romania roumanie rumänien rumanía roménia" },
    "spanish": { en: "Spanish", it: "spagnolo", fr: "espagnol", de: "spanisch", es: "español", pt: "espanhol", alt: "spagna espagne spanien españa espanha" },
    "serbian": { en: "Serbian", it: "serbo", fr: "serbe", de: "serbisch", es: "serbio", pt: "sérvio", alt: "serbia serbie serbien" },
    "portuguese": { en: "Portuguese", it: "portoghese", fr: "portugais", de: "portugiesisch", es: "portugués", pt: "português", alt: "portogallo portugal" },
    "english": { en: "English", it: "inglese", fr: "anglais", de: "englisch", es: "inglés", pt: "inglês", alt: "inghilterra angleterre england inglaterra" },
    "catalan": { en: "Catalan", it: "catalano", fr: "catalan", de: "katalanisch", es: "catalán", pt: "catalão", alt: "catalogna catalogne katalonien cataluña catalunha" },
    "scandinavian": { en: "Scandinavian", it: "scandinavo", fr: "scandinave", de: "skandinavisch", es: "escandinavo", pt: "escandinavo", alt: "scandinavia scandinavie skandinavien escandinavia" },
    "berber": { en: "Berber", it: "berbero", fr: "berbère", de: "berberisch", es: "bereber", pt: "berbere", alt: "berberi berbères" },
    "irish": { en: "Irish", it: "irlandese", fr: "irlandais", de: "irisch", es: "irlandés", pt: "irlandês", alt: "irlanda irlande irland irlandia" },
    "greek": { en: "Greek", it: "greco", fr: "grec", de: "griechisch", es: "griego", pt: "grego", alt: "grecia grèce griechenland grecia grécia" },
    "polish": { en: "Polish", it: "polacco", fr: "polonais", de: "polnisch", es: "polaco", pt: "polaco", alt: "polonia pologne polen" },
    "turkish": { en: "Turkish", it: "turco", fr: "turc", de: "türkisch", es: "turco", pt: "turco", alt: "turchia turquie türkei turquía turquia" },
    "welsh": { en: "Welsh", it: "gallese", fr: "gallois", de: "walisisch", es: "galés", pt: "galês", alt: "galles pays de galles wales gales" },
    "swedish": { en: "Swedish", it: "svedese", fr: "suédois", de: "schwedisch", es: "sueco", pt: "sueco", alt: "svezia suède schweden suecia suécia" },
    "brazilian": { en: "Brazilian", it: "brasiliano", fr: "brésilien", de: "brasilianisch", es: "brasileño", pt: "brasileiro", alt: "brasile brasile brésil brasilien brasil" },
    "arabian nights": { en: "Arabian Nights", it: "Le mille e una notte", fr: "Les Mille et Une Nuits", de: "Tausendundeine Nacht", es: "Las mil y una noches", pt: "As Mil e Uma Noites", alt: "mille e una notte arabian nights mille et une nuits tausendundeine nacht mil y una noches mil e uma noites" },
    "arabian": { en: "Arabian", it: "arabo", fr: "arabe", de: "arabisch", es: "árabe", pt: "árabe", alt: "arabia arabie arabien" },
    "persian": { en: "Persian", it: "persiano", fr: "persan", de: "persisch", es: "persa", pt: "persa", alt: "persia perse persien" },
    "chinese": { en: "Chinese", it: "cinese", fr: "chinois", de: "chinesisch", es: "chino", pt: "chinês", alt: "cina chine china" },
    "korean": { en: "Korean", it: "coreano", fr: "coréen", de: "koreanisch", es: "coreano", pt: "coreano", alt: "corea corée korea coreia" },
    "czech": { en: "Czech", it: "ceco", fr: "tchèque", de: "tschechisch", es: "checo", pt: "checo", alt: "cechia czechia repubblica ceca tchéquie tschechien chequia" },
    "yugoslav": { en: "Yugoslav", it: "jugoslavo", fr: "yougoslave", de: "jugoslawisch", es: "yugoslavo", pt: "jugoslavo", alt: "jugoslavia yougoslavie jugoslawien" },
    "finnish": { en: "Finnish", it: "finlandese", fr: "finlandais", de: "finnisch", es: "finlandés", pt: "finlandês", alt: "finlandia finlande finnland finlândia" },
    "west african": { en: "West African", it: "dell’Africa occidentale", fr: "d’Afrique occidentale", de: "westafrikanisch", es: "de África occidental", pt: "da África Ocidental", alt: "africa occidentale afrique de l'ouest westafrika áfrica occidental áfrica ocidental gabon" },
    "filipino": { en: "Filipino", it: "filippino", fr: "philippin", de: "philippinisch", es: "filipino", pt: "filipino", alt: "filippine philippines philippinen filipinas" },
    "jewish": { en: "Jewish", it: "ebraico", fr: "juif", de: "jüdisch", es: "judío", pt: "judeu", alt: "ebraismo judaísmo juif judentum" },
    "tibetan": { en: "Tibetan", it: "tibetano", fr: "tibétain", de: "tibetisch", es: "tibetano", pt: "tibetano", alt: "tibet tibetano" },
    "mexican and peruvian": { en: "Mexican and Peruvian", it: "messicano e peruviano", fr: "mexicain et péruvien", de: "mexikanisch und peruanisch", es: "mexicano y peruano", pt: "mexicano e peruano", alt: "messico perù messico e perù méxico perú mexico peru" },
    "australian": { en: "Australian", it: "australiano", fr: "australien", de: "australisch", es: "australiano", pt: "australiano", alt: "australia australie australien" },
    "african": { en: "African", it: "africano", fr: "africain", de: "afrikanisch", es: "africano", pt: "africano", alt: "africa afrique afrika áfrica" },
    "swahili tales": { en: "Swahili Tales", it: "Racconti swahili", fr: "Contes swahili", de: "Swahili-Geschichten", es: "Cuentos swahili", pt: "Contos suaíli", alt: "swahili suaíli" }
  };
  function originSegmentInfo(seg) {
    var key = normalize(seg);
    return ORIGIN_I18N[key] || null;
  }
  function localizeOriginDetail(detail, lc) {
    if (!detail) return "";
    var lang = lc || state.lang;
    return detail.split(/\s*·\s*/).map(function (seg) {
      var info = originSegmentInfo(seg);
      if (!info) return seg;
      return info[lang] || info.en || seg;
    }).join(" · ");
  }
  function originSearchText(detail) {
    if (!detail) return "";
    var parts = [];
    detail.split(/\s*·\s*/).forEach(function (seg) {
      var info = originSegmentInfo(seg);
      if (info) {
        LANGS.forEach(function (lc) { if (info[lc]) parts.push(info[lc]); });
        if (info.alt) parts.push(info.alt);
      } else {
        parts.push(seg);
      }
    });
    return parts.join(" ");
  }

  function populateSearchFilters() {
    var sb = document.getElementById("pageSearchBook");
    var sg = document.getElementById("pageSearchGenre");
    var sc = document.getElementById("pageSearchChapter");
    var sband = document.getElementById("pageSearchBand");
    var smed = document.getElementById("pageSearchMediation");
    if (!sb || !sg || !sc) return;
    var allOpt = '<option value="">' + esc(t("allOption")) + '</option>';
    sb.innerHTML = allOpt + sortedBooks().map(function (b) {
      return '<option value="' + esc(b.id) + '"' + (state.search.book === b.id ? " selected" : "") + '>' + esc(b.title[state.lang] || b.title.en) + '</option>';
    }).join("");
    sg.innerHTML = allOpt + ["fairytale","animaltale","poetry","truestory","animalstory","romance","princestale","herolegend","saintlegend","strangestory","mixedstory"].map(function (g) {
      return '<option value="' + esc(g) + '"' + (state.search.genre === g ? " selected" : "") + '>' + esc(keyLabel("genre", g)) + '</option>';
    }).join("");
    sc.innerHTML = allOpt + ["animal","magic","religious","realistic","ogre","anecdote","formula"].map(function (c) {
      return '<option value="' + esc(c) + '"' + (state.search.chapter === c ? " selected" : "") + '>' + esc(keyLabel("ch", c)) + '</option>';
    }).join("");
    if (sband) {
      sband.innerHTML = allOpt + ["A", "B", "C", "D", "E"].map(function (b) {
        return '<option value="' + b + '"' + (state.search.band === b ? " selected" : "") + '>' + esc(t(GUIDANCE_BANDS[b])) + '</option>';
      }).join("") + '<option value="none"' + (state.search.band === "none" ? " selected" : "") + '>' + esc(t("bandNone")) + '</option>';
    }
    if (smed) {
      smed.innerHTML = allOpt + ["nessuna", "consigliata", "necessaria"].map(function (m) {
        return '<option value="' + m + '"' + (state.search.mediation === m ? " selected" : "") + '>' + esc(t(GUIDANCE_MEDIATIONS[m])) + '</option>';
      }).join("");
    }
  }
  function renderSearchChips() {
    var el = document.getElementById("pageSearchChips");
    if (!el) return;
    var keys = ["chipCinderella","chipMagic","chipAnimals","chipPoetry","chipWolf"];
    el.innerHTML = keys.map(function (k) {
      return '<button type="button" class="search-chip" data-search-chip="' + esc(t(k)) + '">' + esc(t(k)) + '</button>';
    }).join("");
  }
  function resetSearchFilters() {
    state.search.book = ""; state.search.genre = ""; state.search.chapter = "";
    state.search.band = ""; state.search.mediation = "";
    ["pageSearchBook", "pageSearchGenre", "pageSearchChapter", "pageSearchBand", "pageSearchMediation"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.value = "";
    });
  }

  function loadAux() {
    if (window.TALES_SUMMARIES && window.TALES_CLASSIFICATION) { buildSearchDocs(); return Promise.resolve(); }
    if (auxPromise) return auxPromise;
    function addScript(srcPath) {
      return new Promise(function (resolve) {
        if (window.TALES_SUMMARIES && srcPath.indexOf("summaries") !== -1) { resolve(); return; }
        if (window.TALES_CLASSIFICATION && srcPath.indexOf("classification") !== -1) { resolve(); return; }
        var s = document.createElement("script");
        s.src = srcPath;
        s.onload = function () { resolve(); };
        s.onerror = function () { resolve(); };
        document.body.appendChild(s);
      });
    }
    auxPromise = addScript("data/classification.js")
      .then(function () { return addScript("data/summaries.js"); })
      .then(function () { buildSearchDocs(); });
    return auxPromise;
  }

  function storyKey(bookId, slug) { return bookId + "/" + slug; }
  function keyLabel(prefix, val, lc) {
    if (!val) return "";
    var camel = val === "middleeast" ? "MiddleEast" : (val.charAt(0).toUpperCase() + val.slice(1));
    var k = prefix + camel;
    var dict = STR[lc || state.lang] || STR.en;
    return dict[k] || STR.en[k] || val;
  }
  function allLangLabels(prefix, val) {
    if (!val) return "";
    return LANGS.map(function (lc) { return keyLabel(prefix, val, lc); }).join(" ") + " " + val;
  }
  function summaryFor(bookId, slug) {
    var all = window.TALES_SUMMARIES || {};
    var s = all[storyKey(bookId, slug)] || {};
    var txt = s[state.lang] || s.en || "";
    var used = s[state.lang] ? state.lang : "en";
    return { text: txt, lang: used };
  }
  function classFor(bookId, slug) {
    var all = (window.TALES_CLASSIFICATION && window.TALES_CLASSIFICATION.stories) || {};
    return all[storyKey(bookId, slug)] || {};
  }
  function buildSearchDocs() {
    if (searchDocs || !LIB) return;
    searchDocs = [];
    var allS = window.TALES_SUMMARIES || {};
    var allC = (window.TALES_CLASSIFICATION && window.TALES_CLASSIFICATION.stories) || {};
    sortedBooks().forEach(function (book) {
      book.stories.forEach(function (story) {
        var key = storyKey(book.id, story.slug);
        var cls = allC[key] || {};
        var sm = allS[key] || {};
        var titles = LANGS.map(function (lc) { return story.title[lc] || ""; }).join(" ");
        var sums = LANGS.map(function (lc) { return sm[lc] || ""; }).join(" ");
        var btitle = LANGS.map(function (lc) { return book.title[lc] || ""; }).join(" ");
        var atuTxt = (cls.atu || []).map(function (a) { return a.code + " " + (a.name || ""); }).join(" ");
        var chapterTxt = cls.chapter ? allLangLabels("ch", cls.chapter) : "";
        var genreTxt = cls.genre ? allLangLabels("genre", cls.genre) : "";
        var tagTxt = (cls.tags || []).map(function (tg) { return allLangLabels("tag", tg); }).join(" ");
        var regionTxt = (cls.region ? allLangLabels("reg", cls.region) : "") + " " + (cls.origin || "") + " " + originSearchText(cls.origin || "");
        var fields = {
          title: normalize(titles),
          summary: normalize(sums),
          atu: normalize(atuTxt),
          chapter: normalize(chapterTxt),
          genre: normalize(genreTxt),
          tag: normalize(tagTxt),
          region: normalize(regionTxt),
          source: normalize(cls.source || ""),
          book: normalize(btitle + " " + book.id),
          year: normalize(String(book.year)),
          all: normalize([titles, sums, btitle, atuTxt, chapterTxt, genreTxt, tagTxt, regionTxt, cls.source || "", book.id, book.year].join(" "))
        };
        searchDocs.push({ idx: searchDocs.length, book: book, story: story, key: key, cls: cls, sm: sm, fields: fields });
      });
    });
    if (!metaVocab) {
      var vs = {};
      searchDocs.forEach(function (doc) {
        Object.keys(doc.fields).forEach(function (fk) {
          doc.fields[fk].split(" ").forEach(function (w) { if (w.length >= 4 && w.length <= 18) vs[w] = true; });
        });
      });
      metaVocab = Object.keys(vs);
    }
  }
  function editDistanceAtMost(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    var prev = [], cur = [], i, j;
    for (j = 0; j <= b.length; j++) prev[j] = j;
    for (i = 1; i <= a.length; i++) {
      cur[0] = i;
      var rowMin = cur[0];
      for (j = 1; j <= b.length; j++) {
        var cost = a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1;
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
        if (cur[j] < rowMin) rowMin = cur[j];
      }
      if (rowMin > max) return max + 1;
      prev = cur.slice();
    }
    return prev[b.length];
  }
  function suggestWords(term) {
    if (!term || term.indexOf(" ") !== -1 || term.length < 4 || !metaVocab) return [];
    var maxD = term.length >= 8 ? 2 : 1;
    var out = [];
    metaVocab.forEach(function (w) {
      if (Math.abs(w.length - term.length) > maxD) return;
      if (maxD === 1 && w.charAt(0) !== term.charAt(0)) return;
      var d = editDistanceAtMost(term, w, maxD);
      if (d <= maxD) out.push([d, w]);
    });
    out.sort(function (x, y) { return (x[0] - y[0]) || x[1].localeCompare(y[1]); });
    var seen = {}, res = [];
    out.forEach(function (x) { if (!seen[x[1]]) { seen[x[1]] = true; res.push(x[1]); } });
    return res.slice(0, 5);
  }
  function parseSearchQuery(raw) {
    var tokens = String(raw || "").match(/[^\s"]+:"[^"]*"|"[^"]*"|\S+/g) || [];
    var out = { free: [], filters: {}, textTerms: [] };
    tokens.forEach(function (tok) {
      var m = tok.match(/^([^:"]+):"([^"]*)"$/);
      var field = "", val = "";
      if (m) { field = normalize(m[1]); val = normalize(m[2]); }
      else if (tok.charAt(0) === '"') { val = normalize(tok.slice(1, -1)); }
      else {
        var ci = tok.indexOf(":");
        if (ci > 0) { field = normalize(tok.slice(0, ci)); val = normalize(tok.slice(ci + 1)); if (!FIELD_ALIASES[field]) { val = normalize(tok); field = ""; } }
        else { val = normalize(tok); }
      }
      if (!val) return;
      if (field) {
        field = FIELD_ALIASES[field];
        if (field === "text") out.textTerms.push(val);
        else { if (!out.filters[field]) out.filters[field] = []; out.filters[field].push(val); }
      } else {
        out.free.push(val);
      }
    });
    return out;
  }
  function decodeIds(b64) {
    var bin = atob(b64), ids = [], prev = 0, i = 0;
    while (i < bin.length) {
      var d = 0, shift = 0, b;
      do { b = bin.charCodeAt(i++); d |= (b & 0x7f) << shift; shift += 7; } while (b & 0x80);
      prev += d; ids.push(prev);
    }
    return ids;
  }
  function fetchShard(lc, bucket) {
    var id = lc + "/" + bucket;
    if (shardCache[id]) return shardCache[id];
    shardCache[id] = fetch("data/search/" + lc + "/" + bucket + ".json").then(function (res) {
      if (!res.ok) return null;
      return res.json();
    }).catch(function () { return null; });
    return shardCache[id];
  }
  function fulltextWordSets(words) {
    var result = {};
    var tasks = words.map(function (word) {
      var bucket = /^[a-z]/.test(word) ? word.charAt(0) : "0";
      return Promise.all(LANGS.map(function (lc) { return fetchShard(lc, bucket); })).then(function (shards) {
        var found = {};
        shards.forEach(function (sh) {
          if (sh && sh.terms && sh.terms[word]) {
            decodeIds(sh.terms[word]).forEach(function (idx) { found[idx] = true; });
          }
        });
        result[word] = found;
      });
    });
    return Promise.all(tasks).then(function () { return result; });
  }
  function wordsOf(term) { return term.split(/\s+/).filter(Boolean); }
  function bodyHas(wordSets, word, idx) { return !!(wordSets && wordSets[word] && wordSets[word][idx]); }
  function termInBody(wordSets, term, idx) {
    var ws = wordsOf(term);
    for (var i = 0; i < ws.length; i++) if (!bodyHas(wordSets, ws[i], idx)) return false;
    return ws.length > 0;
  }
  function classBadgesHtml(cls, withMeta) {
    if (!cls) return "";
    var html = "";
    (cls.atu || []).forEach(function (a) {
      html += '<span class="badge badge--atu">ATU ' + esc(a.code) + (a.name ? ' · <span lang="en">' + esc(a.name) + '</span>' : '') + '</span>';
    });
    if (cls.chapter) html += '<span class="badge badge--chapter">' + esc(keyLabel("ch", cls.chapter)) + '</span>';
    if (cls.genre) html += '<span class="badge badge--genre">' + esc(keyLabel("genre", cls.genre)) + '</span>';
    (cls.tags || []).forEach(function (tg) {
      html += '<span class="badge badge--tag">' + esc(keyLabel("tag", tg)) + '</span>';
    });
    if (withMeta) {
      if (cls.region && cls.region !== "unknown") {
        html += '<span class="badge badge--origin">' + esc(t("originLabel")) + ': ' + esc(keyLabel("reg", cls.region)) + (cls.origin ? ' · ' + esc(localizeOriginDetail(cls.origin)) : '') + '</span>';
      }
      if (cls.source) html += '<span class="badge badge--source">' + esc(t("sourceLabel")) + ': <span lang="en">' + esc(cls.source) + '</span></span>';
    }
    return html;
  }
  function resultTarget(doc) {
    if (doc.book.pdf) return 'href="' + esc(doc.book.pdf) + '#page=' + doc.story.pdfPage + '" target="_blank" rel="noopener noreferrer"';
    return 'href="#/read/' + esc(doc.book.id) + '/' + encodeURIComponent(doc.story.slug) + '"';
  }
  function performSearch(raw, cfg) {
    cfg = cfg || {};
    var p = parseSearchQuery(raw);
    var useFull = !!cfg.full || p.textTerms.length > 0;
    var hasFilters = !!(cfg.book || cfg.genre || cfg.chapter || cfg.band || cfg.mediation || Object.keys(p.filters).length);
    var fullWords = [];
    p.free.concat(p.textTerms).forEach(function (term) {
      wordsOf(term).forEach(function (w) { if (w && fullWords.indexOf(w) === -1) fullWords.push(w); });
    });
    var fullPromise = (useFull && fullWords.length) ? fulltextWordSets(fullWords) : Promise.resolve(null);
    return fullPromise.then(function (wordSets) {
      var hits = [];
      searchDocs.forEach(function (doc) {
        var ok = true;
        if (cfg.book && doc.book.id !== cfg.book) return;
        if (cfg.chapter && (doc.cls.chapter || "") !== cfg.chapter) return;
        if (cfg.genre && (doc.cls.genre || "") !== cfg.genre) return;
        if (cfg.band || cfg.mediation) {
          var gd = guidanceFor(doc.book.id, doc.story.slug);
          if (cfg.band === "none") { if (gd) return; }
          else if (cfg.band && (!gd || gd.ageBand !== cfg.band)) return;
          if (cfg.mediation && (!gd || gd.mediation !== cfg.mediation)) return;
        }
        var filterKeys = Object.keys(p.filters);
        for (var fi = 0; fi < filterKeys.length && ok; fi++) {
          var fk = filterKeys[fi];
          var fvals = p.filters[fk];
          for (var vi = 0; vi < fvals.length; vi++) {
            var fv = fvals[vi];
            if (fk === "atu") {
              var codes = (doc.cls.atu || []).map(function (a) { return normalize(a.code + " " + (a.name || "")); }).join(" ");
              if (codes.indexOf(fv) === -1) { ok = false; break; }
            } else if ((doc.fields[fk] || "").indexOf(fv) === -1) { ok = false; break; }
          }
        }
        if (!ok) return;
        for (var ti = 0; ti < p.free.length && ok; ti++) {
          var term = p.free[ti];
          var metaHit = doc.fields.all.indexOf(term) !== -1;
          var textHit = useFull && termInBody(wordSets, term, doc.idx);
          if (!metaHit && !textHit) ok = false;
        }
        for (var xi = 0; xi < p.textTerms.length && ok; xi++) {
          if (!useFull || !termInBody(wordSets, p.textTerms[xi], doc.idx)) ok = false;
        }
        if (!ok) return;
        var score = 0;
        var allFree = p.free.join(" ");
        if (allFree && doc.fields.title === allFree) score += 100;
        p.free.forEach(function (term) {
          if (doc.fields.title.indexOf(term) !== -1) score += 35;
          if (doc.fields.atu.indexOf(term) !== -1) score += 45;
          if (doc.fields.tag.indexOf(term) !== -1 || doc.fields.genre.indexOf(term) !== -1 || doc.fields.chapter.indexOf(term) !== -1) score += 18;
          if (doc.fields.summary.indexOf(term) !== -1) score += 10;
          if (doc.fields.region.indexOf(term) !== -1 || doc.fields.source.indexOf(term) !== -1) score += 12;
          if (doc.fields.book.indexOf(term) !== -1) score += 8;
          if (useFull && termInBody(wordSets, term, doc.idx)) score += 4;
        });
        if (p.textTerms.length) p.textTerms.forEach(function (term) { if (termInBody(wordSets, term, doc.idx)) score += 4; });
        if (p.filters.atu) score += 12;
        hits.push({ doc: doc, score: score });
      });
      hits.sort(function (a, b) { return (b.score - a.score) || (a.doc.idx - b.doc.idx); });
      var html = '<p class="search-count" role="status">' + hits.length + ' ' + esc(t("results")) + '</p>';
      if (hits.length === 0) {
        html += '<div class="noResults empty-note"><p>' + esc(t("noResults")) + '</p>';
        if (hasFilters) html += '<p><button type="button" class="search-chip" data-clear-filters>' + esc(t("clearFilters")) + '</button></p>';
        if (p.free.length) {
          var sugg = suggestWords(p.free[0]);
          if (sugg.length) {
            html += '<p class="search-suggest-label">' + esc(t("searchSuggest")) + '</p><div class="search-chips">';
            sugg.forEach(function (word) {
              html += '<button type="button" class="search-chip" data-search-suggest="' + esc(word) + '">' + esc(word) + '</button>';
            });
            html += '</div>';
          }
        }
        html += '</div>';
      }
      hits.slice(0, 60).forEach(function (hit) {
        var doc = hit.doc;
        var sm = summaryFor(doc.book.id, doc.story.slug);
        html += '<button type="button" class="result-item" data-book="' + esc(doc.book.id) + '" data-result-book="' + esc(doc.book.id) + '" data-result-slug="' + esc(doc.story.slug) + '">'
          + '<span class="r-book">' + esc(bookTitle(doc.book)) + ', ' + doc.book.year + '</span>'
          + '<span class="r-title">' + esc(storyTitle(doc.story)) + '</span>'
          + '<span class="r-other" lang="' + otherLang() + '">' + esc(peerStoryTitle(doc.story)) + '</span>'
          + (sm.text ? '<span class="r-summary"' + (sm.lang !== state.lang ? ' lang="' + sm.lang + '"' : '') + '>' + esc(sm.text) + '</span>' : '')
          + '<span class="r-badges">' + classBadgesHtml(doc.cls, false) + guidanceBadgeHtml(guidanceFor(doc.book.id, doc.story.slug)) + '</span>'
          + '<span class="r-action">' + esc(doc.book.pdf ? t("openPdf") : t("readTale")) + ' <span aria-hidden="true">→</span></span>'
          + '</button>';
      });
      if (hits.length > 60) html += '<p class="search-count">' + esc(t("searchHint")) + '</p>';
      return html;
    });
  }
  function renderPageSearch() {
    var resultsEl = document.getElementById("pageSearchResults");
    if (!resultsEl) return;
    if (!searchDocs) { loadAux().then(function () { renderPageSearch(); }); return; }
    var q = state.search.q || "";
    var hasFilters = !!(state.search.book || state.search.genre || state.search.chapter || state.search.band || state.search.mediation);
    if (!q.trim() && !hasFilters) {
      resultsEl.innerHTML = '<p class="empty-note">' + esc(t("searchEmptyHint")) + '</p>';
      return;
    }
    var mySeq = ++searchSeq;
    resultsEl.innerHTML = '<p class="search-count">' + esc(t("searchLoading")) + '</p>';
    performSearch(q, { full: state.search.full, book: state.search.book, genre: state.search.genre, chapter: state.search.chapter, band: state.search.band, mediation: state.search.mediation }).then(function (html) {
      if (mySeq !== searchSeq) return;
      resultsEl.innerHTML = html;
    });
  }
  function syncSearchUrl() {
    if (state.route.name !== "search") return;
    var q = (state.search.q || "").trim();
    var hash = "#/search" + (q ? "?q=" + encodeURIComponent(q) : "");
    try { window.history.replaceState(null, "", window.location.pathname + window.location.search + hash); } catch (e) { /* ignore */ }
  }
  function goToSearch(q) {
    var h = "#/search" + (q ? "?q=" + encodeURIComponent(q) : "");
    if (window.location.hash === h) renderRoute();
    else window.location.hash = h;
    if (isMobileSidebar()) closeSidebar({ restoreFocus: false });
  }
  function renderSearchPage(route) {
    if (route && route.qProvided) state.search.q = route.q;
    view.innerHTML = '<div class="page-search"><section class="hero opens"><h1>' + esc(t("searchHead")) + '</h1>'
      + '<p class="standfirst">' + esc(t("searchStand")) + '</p></section>'
      + '<div class="search-page-panel">'
      + '<form class="page-search-form" id="pageSearchForm" role="search">'
      + '<label for="pageSearch">' + esc(t("searchLabel")) + '</label>'
      + '<div class="search-row search-row--page">'
      + '<input id="pageSearch" type="search" autocomplete="off" spellcheck="false" placeholder="' + esc(t("searchPh")) + '" value="' + esc(state.search.q || "") + '">'
      + '<button type="button" class="btn btn--secondary btn--small" id="pageSearchClear">' + esc(t("clear")) + '</button>'
      + '</div></form>'
      + '<p class="search-keys-hint">' + esc(t("searchPageHint")) + '</p>'
      + '<div class="search-chips" id="pageSearchChips"></div>'
      + '<label class="search-toggle"><input type="checkbox" id="pageSearchFull"' + (state.search.full ? " checked" : "") + '> <span>' + esc(t("searchFull")) + '</span></label>'
      + '<div class="search-filter-grid search-filter-grid--page">'
      + '<label>' + esc(t("filterBook")) + '<select id="pageSearchBook"></select></label>'
      + '<label>' + esc(t("filterGenre")) + '<select id="pageSearchGenre"></select></label>'
      + '<label>' + esc(t("filterChapter")) + '<select id="pageSearchChapter"></select></label>'
      + '<label>' + esc(t("filterBand")) + '<select id="pageSearchBand"></select></label>'
      + '<label>' + esc(t("filterMediation")) + '<select id="pageSearchMediation"></select></label>'
      + '</div></div>'
      + '<p class="search-count" id="pageSearchStatus" role="status"></p>'
      + '<div class="search-results search-results--page" id="pageSearchResults" aria-live="polite"></div>'
      + '<p class="archive-crosslink"><a href="#/summaries">' + esc(t("browseSummaries")) + '</a></p>'
      + '</div>';
    populateSearchFilters();
    renderSearchChips();
    renderPageSearch();
    var inp = document.getElementById("pageSearch");
    if (inp && route && route.qProvided) {
      try { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); } catch (e) { /* ignore */ }
    }
  }

  function fillReaderSummary(book, story) {
    var el = document.getElementById("storySummary");
    if (!el) return;
    loadAux().then(function () {
      if (state.route.name !== "read" || state.route.bid !== book.id || state.route.slug !== story.slug) return;
      var sm = summaryFor(book.id, story.slug);
      var cls = classFor(book.id, story.slug);
      var html = '<div class="story-summary-card"><p class="summary-kicker">' + esc(t("summary")) + '</p>'
        + '<p class="summary-text"' + (sm.lang !== state.lang ? ' lang="' + sm.lang + '"' : '') + '>' + esc(sm.text) + '</p>';
      var badges = classBadgesHtml(cls, true);
      if (badges) html += '<div class="class-badges">' + badges + '</div>';
      var atu = (cls.atu || [])[0];
      if (atu && searchDocs) {
        var variants = [];
        searchDocs.forEach(function (d) {
          if (d.key === storyKey(book.id, story.slug)) return;
          if ((d.cls.atu || []).some(function (a) { return a.code === atu.code; })) variants.push(d);
        });
        if (variants.length) {
          html += '<div class="atu-variants"><span class="variants-label">' + esc(t("variantsLabel")) + ':</span> ';
          html += variants.slice(0, 8).map(function (d) {
            return '<a href="#/read/' + esc(d.book.id) + '/' + encodeURIComponent(d.story.slug) + '">' + esc(d.story.title[state.lang] || d.story.title.en) + '</a>';
          }).join(' · ');
          html += '</div>';
        }
      }
      html += '</div>';
      el.innerHTML = html;
      el.hidden = false;
    });
  }

  function archiveFilteredDocs() {
    if (!searchDocs) return [];
    var f = state.archive;
    return searchDocs.filter(function (doc) {
      if (f.book && doc.book.id !== f.book) return false;
      if (f.chapter && (doc.cls.chapter || "") !== f.chapter) return false;
      if (f.genre && (doc.cls.genre || "") !== f.genre) return false;
      if (f.band || f.mediation) {
        var gd = guidanceFor(doc.book.id, doc.story.slug);
        if (f.band === "none") { if (gd) return false; }
        else if (f.band && (!gd || gd.ageBand !== f.band)) return false;
        if (f.mediation && (!gd || gd.mediation !== f.mediation)) return false;
      }
      if (f.q && normalize(f.q)) {
        var qterms = normalize(f.q).split(/\s+/).filter(Boolean);
        for (var i = 0; i < qterms.length; i++) {
          if (doc.fields.all.indexOf(qterms[i]) === -1) return false;
        }
      }
      return true;
    });
  }
  function updateArchiveGrid() {
    var grid = document.getElementById("archiveGrid");
    var count = document.getElementById("archiveCount");
    var more = document.getElementById("archiveMore");
    if (!grid || !searchDocs) return;
    var docs = archiveFilteredDocs();
    if (count) count.textContent = docs.length + " " + t("results");
    var limit = state.archive.limit || ARCHIVE_PAGE;
    var shown = docs.slice(0, limit);
    var html = "";
    shown.forEach(function (doc) {
      var sm = summaryFor(doc.book.id, doc.story.slug);
      html += '<article class="archive-card" data-book="' + esc(doc.book.id) + '">'
        + '<p class="archive-book">' + esc(bookTitle(doc.book)) + ' · ' + doc.book.year + '</p>'
        + '<h2 class="archive-title"><a ' + resultTarget(doc) + '>' + esc(storyTitle(doc.story)) + '</a></h2>'
        + '<p class="archive-peer" lang="' + otherLang() + '">' + esc(peerStoryTitle(doc.story)) + '</p>'
        + '<p class="summary-text"' + (sm.lang !== state.lang ? ' lang="' + sm.lang + '"' : '') + '>' + esc(sm.text) + '</p>'
        + '<div class="class-badges">' + classBadgesHtml(doc.cls, true) + guidanceBadgeHtml(guidanceFor(doc.book.id, doc.story.slug)) + '</div>'
        + '<p class="archive-actions"><a class="archive-link" ' + resultTarget(doc) + '>' + esc(t("openBook")) + '</a></p>'
        + '</article>';
    });
    if (!docs.length) html = '<p class="empty-note">' + esc(t("noResults")) + '</p>';
    grid.innerHTML = html;
    if (more) {
      var remaining = docs.length - shown.length;
      more.hidden = remaining <= 0;
      more.textContent = remaining > 0 ? t("loadMore") + " (" + remaining + ")" : "";
    }
  }
  function renderSummaries() {
    var html = '<div class="page-archive"><section class="hero opens"><h1>' + esc(t("summariesHead")) + '</h1>'
      + '<p class="standfirst">' + esc(t("summariesStand")) + '</p></section>'
      + '<p class="loading-note">' + esc(t("loading")) + '</p></div>';
    view.innerHTML = html;
    loadAux().then(function () {
      if (state.route.name !== "summaries") return;
      var chapterVals = {}, genreVals = {};
      searchDocs.forEach(function (d) {
        if (d.cls.chapter) chapterVals[d.cls.chapter] = true;
        if (d.cls.genre) genreVals[d.cls.genre] = true;
      });
      var bookOptions = '<option value="">' + esc(t("allOption")) + '</option>' + sortedBooks().map(function (b) {
        return '<option value="' + esc(b.id) + '"' + (state.archive.book === b.id ? " selected" : "") + '>' + esc(b.title[state.lang] || b.title.en) + '</option>';
      }).join("");
      var chapterOptions = '<option value="">' + esc(t("allOption")) + '</option>' + Object.keys(chapterVals).sort().map(function (c) {
        return '<option value="' + esc(c) + '"' + (state.archive.chapter === c ? " selected" : "") + '>' + esc(keyLabel("ch", c)) + '</option>';
      }).join("");
      var genreOptions = '<option value="">' + esc(t("allOption")) + '</option>' + Object.keys(genreVals).sort().map(function (g) {
        return '<option value="' + esc(g) + '"' + (state.archive.genre === g ? " selected" : "") + '>' + esc(keyLabel("genre", g)) + '</option>';
      }).join("");
      var bandOptions = '<option value="">' + esc(t("allOption")) + '</option>' + ["A", "B", "C", "D", "E"].map(function (b) {
        return '<option value="' + b + '"' + (state.archive.band === b ? " selected" : "") + '>' + esc(t(GUIDANCE_BANDS[b])) + '</option>';
      }).join("") + '<option value="none"' + (state.archive.band === "none" ? " selected" : "") + '>' + esc(t("bandNone")) + '</option>';
      var medOptions = '<option value="">' + esc(t("allOption")) + '</option>' + ["nessuna", "consigliata", "necessaria"].map(function (m) {
        return '<option value="' + m + '"' + (state.archive.mediation === m ? " selected" : "") + '>' + esc(t(GUIDANCE_MEDIATIONS[m])) + '</option>';
      }).join("");
      view.innerHTML = '<div class="page-archive"><section class="hero opens"><h1>' + esc(t("summariesHead")) + '</h1>'
        + '<p class="standfirst">' + esc(t("summariesStand")) + '</p></section>'
        + '<div class="archive-search-row"><label for="archiveSearch">' + esc(t("searchLabel")) + '</label>'
        + '<input id="archiveSearch" type="search" autocomplete="off" spellcheck="false" placeholder="' + esc(t("archiveSearchPh")) + '" value="' + esc(state.archive.q || "") + '"></div>'
        + '<div class="archive-filters">'
        + '<label>' + esc(t("filterBook")) + '<select id="archiveBook">' + bookOptions + '</select></label>'
        + '<label>' + esc(t("filterChapter")) + '<select id="archiveChapter">' + chapterOptions + '</select></label>'
        + '<label>' + esc(t("filterGenre")) + '<select id="archiveGenre">' + genreOptions + '</select></label>'
        + '<label>' + esc(t("filterBand")) + '<select id="archiveBand">' + bandOptions + '</select></label>'
        + '<label>' + esc(t("filterMediation")) + '<select id="archiveMediation">' + medOptions + '</select></label>'
        + '</div><p class="search-count" id="archiveCount" role="status"></p><div class="archive-grid" id="archiveGrid"></div>'
        + '<div class="archive-more"><button type="button" class="btn btn--secondary btn--small" id="archiveMore" hidden></button></div></div>';
      updateArchiveGrid();
    });
  }

  var TRUST_REPORT_URL = "https://github.com/vigliafg/langs-fairy-tales/issues";

  var GUIDANCE_TAGS = [
    ["paura", "tagPaura"], ["violenza", "tagViolenza"], ["morte", "tagMorte"],
    ["crudelta", "tagCrudelta"], ["sessualita", "tagSessualita"], ["sacro_religione", "tagSacro"],
    ["alcol_sostanze", "tagAlcol"], ["stereotipi", "tagStereotipi"], ["morale_punizione", "tagMorale"]
  ];
  var GUIDANCE_BANDS = { A: "bandA", B: "bandB", C: "bandC", D: "bandD", E: "bandE" };
  var GUIDANCE_MEDIATIONS = { nessuna: "mediationNone", consigliata: "mediationAdvised", necessaria: "mediationRequired" };
  var GUIDANCE_REGISTERS = {
    moralistico: "regMoralistico", umoristico: "regUmoristico", orrorifico: "regOrrorifico",
    favolistico: "regFavolistico", avventuroso: "regAvventuroso", sentimentale: "regSentimentale"
  };
  var GUIDANCE_BAND_SEQUENCE = ["A", "B", "C", "D", "E"];

  function tFormat(key, vars) {
    return t(key).replace(/\{(\w+)\}/g, function (m, k) {
      return vars && vars[k] != null ? String(vars[k]) : m;
    });
  }

  function guidanceFor(bookId, slug) {
    var all = window.TALES_READING_GUIDANCE;
    return (all && all[bookId + "/" + slug]) || null;
  }

  function guidanceForBook(bookId) {
    var all = window.TALES_READING_GUIDANCE || {};
    return Object.keys(all).some(function (k) { return k.indexOf(bookId + "/") === 0; });
  }

  function guidanceSummary(g) {
    if (!g) return "";
    var parts = [t(GUIDANCE_BANDS[g.ageBand] || g.ageBand)];
    if (g.mediation) parts.push(t("mediationLabel") + ": " + t(GUIDANCE_MEDIATIONS[g.mediation] || g.mediation));
    var tags = [];
    GUIDANCE_TAGS.forEach(function (pair) {
      var n = g.scores && g.scores[pair[0]] || 0;
      if (n > 0) tags.push(t(pair[1]) + " " + n);
    });
    if (tags.length) parts.push(tags.join(" · "));
    return parts.join(" · ");
  }

  var BAND_AGES = { A: "4+", B: "6+", C: "8+", D: "11+", E: "14+" };
  function bandParts(band) {
    var label = t(GUIDANCE_BANDS[band] || band);
    var m = label.match(/^([A-E])\s*·\s*(\d+\+)\s*(.*)$/);
    return { code: m ? m[1] : (band || ""), age: m ? m[2] : (BAND_AGES[band] || ""), desc: m ? m[3] : label };
  }
  function ageBadgeHtml(g, sizeCls) {
    if (!g) return "";
    var p = bandParts(g.ageBand);
    return '<span class="age-badge' + (sizeCls ? ' ' + sizeCls : '') + '" data-band="' + esc(g.ageBand || "") + '">'
      + '<span class="age-badge-code">' + esc(p.code) + '</span>'
      + '<span class="age-badge-age">' + esc(p.age) + '</span></span>';
  }
  function guidanceMeterHtml(n) {
    var out = "";
    for (var i = 0; i < 3; i++) out += '<i' + (i < n ? ' class="is-on"' : '') + '></i>';
    return out;
  }

  function guidanceFormText(r) {
    if (typeof r.versi !== "boolean" && typeof r.cornice !== "boolean") return "";
    if (r.versi && r.cornice) return t("formVerseFrame");
    if (r.versi) return t("formVerse");
    if (r.cornice) return t("formFrame");
    return t("formProse");
  }

  function guidanceCrossCheckText(g) {
    var c = g.crossCheck;
    if (!c) return "";
    if (c.agreement) {
      var d = typeof c.scoreDifferences === "number" ? c.scoreDifferences : null;
      if (d === 0) return t("guidanceCrossAgreeAll");
      if (d > 0) return tFormat("guidanceCrossAgreeDiff", { n: d });
      return t("guidanceCrossAgree");
    }
    var band = c.independentAgeBand || g.ageBand || "";
    var med = c.independentMediation ? t(GUIDANCE_MEDIATIONS[c.independentMediation] || c.independentMediation) : "";
    return tFormat("guidanceCrossDifferDetail", { band: band, med: med });
  }

  function guidanceHtml(g, bookId, slug) {
    if (!g) return "";
    var p = bandParts(g.ageBand);
    var noteObj = g.note || {};
    var noteLang = noteObj[state.lang] ? state.lang : (noteObj.en ? "en" : (noteObj.it ? "it" : ""));
    var note = noteLang ? noteObj[noteLang] : "";
    var r = g.reading || {};

    var allTags = GUIDANCE_TAGS.map(function (pair, index) {
      var n = (g.scores && Number(g.scores[pair[0]])) || 0;
      return { key: pair[0], labelKey: pair[1], n: n, index: index };
    });
    var activeTags = allTags.filter(function (x) { return x.n > 0; }).sort(function (a, b) {
      return (b.n - a.n) || (a.index - b.index);
    });
    var topTags = activeTags.slice(0, 3);
    var moreSignals = activeTags.length - topTags.length;
    var signalSummary = topTags.length
      ? topTags.map(function (x) { return esc(t(x.labelKey)) + ' <b>' + x.n + '</b>'; }).join(", ")
      : esc(t("guidanceNoSignals"));

    var gauge = GUIDANCE_BAND_SEQUENCE.map(function (b) {
      return '<i' + (b === g.ageBand ? ' class="is-on"' : '') + '></i>';
    }).join("");

    var profileHtml = allTags.map(function (x) {
      return '<li class="rn-tag" data-level="' + x.n + '">'
        + '<span class="rn-tag-label">' + esc(t(x.labelKey)) + '</span>'
        + '<span class="rn-tag-score">' + x.n + '</span>'
        + '<span class="rn-meter" aria-hidden="true">' + guidanceMeterHtml(x.n) + '</span>'
        + '<span class="visually-hidden">' + esc(tFormat("guidanceScoreAria", { n: x.n })) + '</span>'
        + '</li>';
    }).join("");

    var facts = [];
    if (r.lunghezza) facts.push([t("guidanceLength"), t({ breve: "lenBreve", media: "lenMedia", lunga: "lenLunga" }[r.lunghezza] || r.lunghezza)]);
    if (r.complessita) facts.push([t("guidanceComplexity"), t({ semplice: "cxSemplice", media: "cxMedia", complessa: "cxComplessa" }[r.complessita] || r.complessita)]);
    if (r.tempo_lettura) facts.push([t("guidanceTime"), "~" + r.tempo_lettura + " " + t("minUnit")]);
    if (g.ending) facts.push([t("guidanceEnding"), t({ lieto: "endLieto", agrodolce: "endAgrodolce", tragico: "endTragico", aperto: "endAperto" }[g.ending] || g.ending)]);
    var formText = guidanceFormText(r);
    if (formText) facts.push([t("guidanceForm"), formText]);
    if (r.registro) facts.push([t("guidanceRegister"), t(GUIDANCE_REGISTERS[r.registro] || r.registro)]);
    var factsHtml = facts.map(function (f) {
      return '<div class="rn-fact"><dt>' + esc(f[0]) + '</dt><dd>' + esc(f[1]) + '</dd></div>';
    }).join("");

    var crossText = guidanceCrossCheckText(g);
    var provenance = '<p>' + esc(t("guidancePilotNote")) + '</p>';
    if (crossText) provenance += '<p>' + esc(crossText) + '</p>';

    var html = '<details class="reading-note">'
      + '<summary class="reading-note__summary">'
      + '<span class="rn-cell rn-age">'
      + '<span class="rn-label">' + esc(t("guidanceAgeLabel")) + '</span>'
      + '<span class="rn-age-line"><strong class="rn-band">' + esc(p.code) + '</strong><span class="rn-age">' + esc(p.age) + '</span>'
      + '<span class="rn-gauge" aria-hidden="true">' + gauge + '</span></span>'
      + '<span class="rn-age-desc">' + esc(p.desc) + '</span>'
      + '</span>'
      + '<span class="rn-cell rn-med"><span class="rn-label">' + esc(t("mediationLabel")) + '</span><span class="rn-mediation">' + esc(t(GUIDANCE_MEDIATIONS[g.mediation] || g.mediation)) + '</span></span>'
      + '<span class="rn-cell rn-signals"><span class="rn-label">' + esc(t("guidanceContentsLabel")) + '</span><span class="rn-signal-list">' + signalSummary + '</span>'
      + (moreSignals > 0 ? '<span class="rn-signal-more">' + esc(tFormat("guidanceOtherSignals", { n: moreSignals })) + '</span>' : '')
      + '</span>'
      + '<span class="rn-cell rn-toggle"><span class="rn-toggle-line">'
      + '<span class="rn-toggle-open">' + esc(t("guidanceOpen")) + '</span>'
      + '<span class="rn-toggle-close">' + esc(t("guidanceClose")) + '</span>'
      + '<svg class="rn-chevron" viewBox="0 0 14 14" aria-hidden="true"><path d="M2.5 5.25 7 9.75l4.5-4.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter"/></svg>'
      + '</span><span class="rn-proposal">' + esc(t("guidanceAutoShort")) + '</span></span>'
      + '</summary>'
      + '<div class="reading-note__panel">'
      + '<div class="rn-panel-grid">'
      + '<section class="rn-block rn-why" aria-labelledby="rn-why-title">'
      + '<h2 class="rn-block-title" id="rn-why-title">' + esc(t("guidanceWhy")) + '</h2>'
      + (note ? '<p' + (noteLang && noteLang !== state.lang ? ' lang="' + noteLang + '"' : '') + '>' + esc(note) + '</p>' : '')
      + '</section>'
      + '<section class="rn-block rn-profile" aria-labelledby="rn-profile-title">'
      + '<div class="rn-profile-head"><h2 class="rn-block-title" id="rn-profile-title">' + esc(t("guidanceProfile")) + '</h2>'
      + '<span class="rn-profile-scale">' + esc(t("guidanceIntensity")) + '</span></div>'
      + '<ul class="rn-profile-grid">' + profileHtml + '</ul>'
      + '</section>'
      + '</div>'
      + (facts.length ? '<section class="rn-block rn-facts" aria-labelledby="rn-facts-title">'
        + '<h2 class="rn-block-title" id="rn-facts-title">' + esc(t("guidanceHowRead")) + '</h2>'
        + '<dl class="rn-facts-grid">' + factsHtml + '</dl></section>' : '')
      + '<div class="rn-foot"><div class="rn-provenance">' + provenance + '</div>';
    if (bookId && slug) {
      var issueTitle = "Revisione guida di lettura: " + bookId + "/" + slug;
      var issueBody = "Scheda: " + bookId + "/" + slug + "\nFascia proposta: " + g.ageBand + "\nMediazione: " + g.mediation + "\n\nSegnalazione (età, contenuto, motivo):\n";
      var reportUrl = TRUST_REPORT_URL + "/new?title=" + encodeURIComponent(issueTitle) + "&body=" + encodeURIComponent(issueBody);
      html += '<a class="rn-report" href="' + esc(reportUrl) + '" target="_blank" rel="noopener noreferrer">' + esc(t("guidanceReportLink")) + '</a>';
    }
    html += '</div></div></details>';
    return html;
  }

  function guidanceMini(g) {
    if (!g) return "";
    var p = bandParts(g.ageBand);
    return '<span class="c-guide" data-mediation="' + esc(g.mediation) + '">'
      + ageBadgeHtml(g)
      + '<span class="c-guide-copy"><span class="c-guide-band">' + esc(p.desc) + '</span>'
      + '<span class="c-guide-med">' + esc(t("mediationLabel")) + ': ' + esc(t(GUIDANCE_MEDIATIONS[g.mediation] || g.mediation)) + '</span></span></span>';
  }

  function guidanceBadgeHtml(g) {
    if (!g) return "";
    return '<span class="badge badge--guide">' + ageBadgeHtml(g) + ' <span>' + esc(t(GUIDANCE_MEDIATIONS[g.mediation] || g.mediation)) + '</span></span>';
  }

  function bookAgeCounts(book) {
    var counts = { A: 0, B: 0, C: 0, D: 0, E: 0 }, total = 0;
    book.stories.forEach(function (s) {
      var g = guidanceFor(book.id, s.slug);
      if (g && counts[g.ageBand] !== undefined) { counts[g.ageBand]++; total++; }
    });
    return total ? counts : null;
  }

  function bookAgeOverviewHtml(book) {
    var counts = bookAgeCounts(book);
    if (!counts) return "";
    var cells = ["A", "B", "C", "D", "E"].map(function (b) {
      var p = bandParts(b);
      return '<button type="button" class="age-cell" data-book-band="' + b + '" aria-pressed="false">'
        + ageBadgeHtml({ ageBand: b })
        + '<span class="age-cell-count">' + counts[b] + '</span>'
        + '<span class="age-cell-desc">' + esc(p.desc) + '</span></button>';
    }).join("");
    return '<section class="book-age-panel" aria-label="' + esc(t("guidanceByAgeTitle")) + '">'
      + '<div class="book-age-head"><p class="book-age-title">' + esc(t("guidanceByAgeTitle")) + '</p>'
      + '<p class="book-age-hint">' + esc(t("guidanceByAgeHint")) + '</p></div>'
      + '<div class="book-age-grid">' + cells + '</div>'
      + '<div class="book-age-foot"><p>' + esc(t("guidanceLegendIntro")) + '</p>'
      + '<p>' + esc(t("guidancePilotNote")) + '</p>'
      + '<p>' + esc(t("mediationLabel")) + ': ' + esc(t("mediationNone")) + ' / ' + esc(t("mediationAdvised")) + ' / ' + esc(t("mediationRequired")) + '</p>'
      + '<button type="button" class="age-reset" data-book-band="all">' + esc(t("guidanceAllBands")) + '</button></div></section>';
  }

  function projectNoteHtml() {
    return '<p class="project-note"><span>' + esc(t("projectVersionNote")) + '</span> <a href="#/presentation">' + esc(t("trustMethodLink")) + '</a></p>';
  }

  function trustFooterHtml() {
    return '<div class="footer-trust">'
      + '<p class="footer-trust-title">' + esc(t("trustHeading")) + '</p>'
      + '<p>' + esc(t("projectVersionNote")) + ' <a href="#/presentation">' + esc(t("trustMethodLink")) + '</a> · <a href="' + TRUST_REPORT_URL + '" target="_blank" rel="noopener noreferrer">' + esc(t("trustReportLink")) + '</a></p>'
      + '<p>' + esc(t("trustCitation")) + '</p>'
      + '<p>' + esc(t("trustPrivacy")) + '</p>'
      + '<p class="footer-trust-advisory">' + esc(t("trustContent")) + '</p>'
      + '</div>';
  }

  function footerNote() {
    var beyond = routeIsBeyond();
    var before = routeIsBefore();
    var presentation = routeIsPresentation();
    var second = presentation ? esc(t("presentationCredit")) : (before ? esc(t("beforeCredit")) : (beyond ? esc(t("beyondCredit")) : (esc(t("langCredit")) + '<br><span lang="en">Longmans, Green and Co.</span>')));
    return '<footer class="footer-note"><div><strong>' + esc(t("sourceTitle")) + '</strong><br>' + esc(t("sourceText")) + '</div>'
      + '<div>' + second + '</div>' + trustFooterHtml() + '</footer>';
  }

  function coverImg(book, cls) {
    var attrs = "";
    if (book.coverWidth && book.coverHeight) attrs = ' width="' + book.coverWidth + '" height="' + book.coverHeight + '"';
    return '<img class="' + (cls || "cover-img") + '" src="' + esc(book.cover) + '" alt="' + esc(t("coverHead")) + ': ' + esc(bookTitle(book)) + '"' + attrs + ' loading="lazy" decoding="async">';
  }

  function bookRowHtml(book) {
    var talesWord = countWord(book);
    return '<a class="book-row" data-book="' + esc(book.id) + '" href="#/book/' + esc(book.id) + '">'
      + coverImg(book, "")
      + '<span class="book-row-main"><span class="book-row-title">' + esc(bookTitle(book)) + '</span>'
      + '<span class="book-row-peer" lang="' + otherLang() + '">' + esc(peerTitle(book)) + '</span>'
      + '<span class="book-row-meta"><span>' + book.year + '</span><span>' + book.storyCount + ' ' + esc(talesWord) + '</span>'
      + (book.figures ? '<span>' + book.figures + ' ' + esc(t("illustrations")) + '</span>' : "")
      + '</span></span><span class="book-row-link">' + esc(t("openBook")) + '</span></a>';
  }

  function renderBeyond() {
    var books = sectionBooks("beyond");
    var tales = books.reduce(function (n, b) { return n + (b.storyCount || 0); }, 0);
    var firstYear = books.length ? books[0].year : "";
    var lastYear = books.length ? books[books.length - 1].year : "";
    var html = '<div class="page-home page-beyond"><section class="hero opens">'
      + '<h1>' + esc(t("beyondHead")) + '</h1>'
      + '<div class="hero-row"><p class="standfirst">' + esc(t("beyondStand")) + '</p></div>'
      + '</section>'
      + '<section class="figures-band" aria-label="' + esc(t("beyondHead")) + '">'
      + '<div class="figure-cell"><div class="figure-num">' + books.length + '</div><div class="figure-label">' + esc(t("beyondStatCollections")) + '</div></div>'
      + '<div class="figure-cell"><div class="figure-num">' + fmtNum(tales) + '</div><div class="figure-label">' + esc(t("beyondStatTales")) + '</div></div>'
      + '<div class="figure-cell"><div class="figure-num">6</div><div class="figure-label">' + esc(t("beyondStatLanguages")) + '</div></div>'
      + '<div class="figure-cell"><div class="figure-num" style="font-size:clamp(1.9rem,2.4vw,2.7rem);line-height:1.15;padding-top:0.35rem">' + esc(firstYear + "–" + lastYear) + '</div><div class="figure-label">' + esc(t("beyondStatYears")) + '</div></div>'
      + '</section>'
      + '<section class="section-block beyond-present"><div class="section-head opens"><h2>' + esc(t("beyondPresentHead")) + '</h2></div>'
      + '<div class="essay-body"><p>' + esc(t("beyondPresentP1")) + '</p><p>' + esc(t("beyondPresentP2")) + '</p><p>' + esc(t("beyondPresentP3")) + '</p></div></section>'
      + '<section class="section-block"><div class="section-head opens"><h2>' + esc(t("beyondShelfHead")) + '</h2><p>' + esc(t("beyondText")) + '</p></div><div class="book-index">';
    books.forEach(function (book) { html += bookRowHtml(book); });
    html += '</div></section>' + footerNote() + '</div>';
    view.innerHTML = html;
  }

  function renderBefore() {
    var books = sectionBooks("before");
    var tales = books.reduce(function (n, b) { return n + (b.storyCount || 0); }, 0);
    var html = '<div class="page-home page-before"><section class="hero opens">'
      + '<h1>' + esc(t("beforeHead")) + '</h1>'
      + '<div class="hero-row"><p class="standfirst">' + esc(t("beforeStand")) + '</p></div>'
      + '</section>'
      + '<section class="figures-band" aria-label="' + esc(t("beforeHead")) + '">'
      + '<div class="figure-cell"><div class="figure-num">' + books.length + '</div><div class="figure-label">' + esc(t("beforeStatCollections")) + '</div></div>'
      + '<div class="figure-cell"><div class="figure-num">' + fmtNum(tales) + '</div><div class="figure-label">' + esc(t("beforeStatTales")) + '</div></div>'
      + '<div class="figure-cell"><div class="figure-num">6</div><div class="figure-label">' + esc(t("beforeStatLanguages")) + '</div></div>'
      + '<div class="figure-cell"><div class="figure-num" style="font-size:clamp(1.9rem,2.4vw,2.7rem);line-height:1.15;padding-top:0.35rem">1550–1875</div><div class="figure-label">' + esc(t("beforeStatYears")) + '</div></div>'
      + '</section>'
      + '<section class="section-block before-present"><div class="section-head opens"><h2>' + esc(t("beforePresentHead")) + '</h2></div>'
      + '<div class="essay-body"><p>' + esc(t("beforePresentP1")) + '</p><p>' + esc(t("beforePresentP2")) + '</p><p>' + esc(t("beforePresentP3")) + '</p></div></section>'
      + '<section class="section-block"><div class="section-head opens"><h2>' + esc(t("beforeShelfHead")) + '</h2><p>' + esc(t("beforeText")) + '</p></div><div class="book-index">';
    books.forEach(function (book) { html += bookRowHtml(book); });
    html += '</div></section>' + footerNote() + '</div>';
    view.innerHTML = html;
  }

  function presentationBlockHtml(block) {
    if (!block || !block.type) return "";
    if (block.type === "p") return "<p>" + block.text + "</p>";
    if (block.type === "ul" || block.type === "ol") {
      return "<" + block.type + ">" + (block.items || []).map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</" + block.type + ">";
    }
    if (block.type === "table") {
      var head = (block.head || []).map(function (x) { return "<th>" + x + "</th>"; }).join("");
      var rows = (block.rows || []).map(function (row) {
        return "<tr>" + row.map(function (cell) { return "<td>" + cell + "</td>"; }).join("") + "</tr>";
      }).join("");
      return '<div class="pres-table-wrap"><table><thead><tr>' + head + '</tr></thead><tbody>' + rows + '</tbody></table></div>';
    }
    if (block.type === "flow") {
      return '<div class="pres-flow">' + (block.items || []).map(function (it) {
        return '<div class="pres-flow-item"><b>' + it.title + '</b><span>' + it.text + '</span></div>';
      }).join("") + '</div>';
    }
    return "";
  }

  function setPresentationActive(id) {
    if (!sidebarBooks) return;
    sidebarBooks.querySelectorAll(".presentation-toc a[data-pres-jump]").forEach(function (link) {
      if (link.getAttribute("data-pres-jump") === id) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }
  function disconnectPresentationSpy() {
    if (presSpy) {
      presSpy.disconnect();
      presSpy = null;
    }
  }
  function initPresentationSpy() {
    disconnectPresentationSpy();
    if (!viewer || !view || state.route.name !== "presentation") return;
    var links = sidebarBooks ? Array.prototype.slice.call(sidebarBooks.querySelectorAll(".presentation-toc a[data-pres-jump]")) : [];
    if (!links.length) return;
    var sections = [];
    links.forEach(function (link) {
      var sec = document.getElementById("pres-" + link.getAttribute("data-pres-jump"));
      if (sec) sections.push(sec);
    });
    if (!sections.length) return;
    setPresentationActive(sections[0].id.replace(/^pres-/, ""));
    if (typeof IntersectionObserver === "undefined") return;
    var visible = {};
    presSpy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) { visible[entry.target.id] = entry.isIntersecting; });
      var active = null;
      for (var i = 0; i < sections.length; i++) {
        if (visible[sections[i].id]) { active = sections[i]; break; }
      }
      if (!active) {
        var line = viewer.getBoundingClientRect().top + Math.max(80, viewer.clientHeight * 0.28);
        for (var j = 0; j < sections.length; j++) {
          if (sections[j].getBoundingClientRect().top <= line) active = sections[j];
        }
      }
      if (active) setPresentationActive(active.id.replace(/^pres-/, ""));
    }, { root: viewer, rootMargin: "-8% 0px -72% 0px", threshold: 0 });
    sections.forEach(function (sec) { presSpy.observe(sec); });
  }

  function renderPresentation() {
    var pres = (window.TALES_PRESENTATION && (window.TALES_PRESENTATION[state.lang] || window.TALES_PRESENTATION.en)) || null;
    if (!pres) {
      view.innerHTML = '<div class="page-home"><p class="error-note">' + esc(t("loadError")) + '</p></div>';
      return;
    }
    var html = '<div class="page-presentation"><section class="presentation-hero opens">'
      + '<p class="presentation-subtitle">' + esc(pres.subtitle) + '</p>'
      + '<h1>' + esc(pres.title) + '</h1>'
      + '<div class="presentation-thesis"><p class="thesis-lab">' + esc(pres.thesisLabel) + '</p><p>' + pres.thesis + '</p></div>'
      + '</section><div class="presentation-body">';
    (pres.sections || []).forEach(function (sec) {
      html += '<section class="presentation-section" id="pres-' + esc(sec.id) + '"><h2>' + esc(sec.title) + '</h2>';
      (sec.blocks || []).forEach(function (b) { html += presentationBlockHtml(b); });
      html += '</section>';
    });
    html += '</div><blockquote class="presentation-closing">' + pres.closing + '</blockquote>'
      + footerNote() + '</div>';
    view.innerHTML = html;
  }

  function renderHome() {
    var first = bookById("blue");
    var books = sectionBooks("coloured");
    var otherBooks = sectionBooks("other");
    var beforeBooks = sectionBooks("before");
    var beyondBooks = sectionBooks("beyond");
    var allBooks = sortedBooks();
    var figures = allBooks.reduce(function (sum, b) { return sum + (b.figures || 0); }, 0);
    var html = '<div class="page-home"><section class="hero opens">'
      + '<h1>' + esc(t("homeHead")) + '</h1>'
      + '<div class="hero-row"><p class="standfirst">' + esc(t("homeStand")) + '</p>'
      + '<div><p class="hero-actions">'
      + (first ? '<a class="btn btn--primary" href="#/read/blue/' + encodeURIComponent(first.stories[0].slug) + '">' + esc(t("startReading")) + '</a>' : "")
      + '<a class="btn btn--secondary" href="#/guide">' + esc(t("readGuide")) + '</a></p></div></div>'
      + '<form class="home-search" id="homeSearchForm" role="search">'
      + '<label for="homeSearch">' + esc(t("homeSearchLabel")) + '</label>'
      + '<div class="home-search-row"><input id="homeSearch" type="search" autocomplete="off" spellcheck="false" placeholder="' + esc(t("homeSearchPh")) + '">'
      + '<button type="submit" class="btn btn--primary">' + esc(t("searchSubmit")) + '</button></div></form>'
      + '</section>'
      + '<section class="home-about opens">'
      + '<p class="home-motto">' + esc(t("homeMotto")) + '</p>'
      + '<div class="home-about-grid">'
      + '<div><h2>' + esc(t("homePurposeHead")) + '</h2><p>' + esc(t("homePurpose")) + '</p></div>'
      + '<div><h2>' + esc(t("homeContentsHead")) + '</h2><p>' + esc(t("homeContents")) + '</p></div>'
      + '</div></section>'
      + '<section class="figures-band" aria-label="' + esc(t("statTales")) + '">'
      + '<div class="figure-cell"><div class="figure-num">' + LIB.meta.bookCount + '</div><div class="figure-label">' + esc(t("statBooks")) + '</div></div>'
      + '<div class="figure-cell"><div class="figure-num">' + fmtNum(LIB.meta.storyCount) + '</div><div class="figure-label">' + esc(t("statTales")) + '</div></div>'
      + '<div class="figure-cell"><div class="figure-num">' + fmtNum(figures) + '</div><div class="figure-label">' + esc(t("statFigs")) + '</div></div>'
      + '<div class="figure-cell"><div class="figure-num" style="font-size:clamp(1.9rem,2.4vw,2.7rem);line-height:1.15;padding-top:0.35rem">' + esc(t("statRange")) + '</div><div class="figure-label">' + esc(t("statYears")) + '</div></div>'
      + '</section>'
      + '<section class="section-block"><div class="section-head opens"><h2>' + esc(t("shelfHead")) + '</h2><p>' + esc(t("shelfText")) + '</p></div><div class="book-index">';
    books.forEach(function (book) { html += bookRowHtml(book); });
    html += '</div></section>';
    if (otherBooks.length) {
      html += '<section class="section-block"><div class="section-head opens"><h2>' + esc(t("otherHead")) + '</h2><p>' + esc(t("otherText")) + '</p></div><div class="book-index">';
      otherBooks.forEach(function (book) { html += bookRowHtml(book); });
      html += '</div></section>';
    }
    if (beforeBooks.length) {
      html += '<section class="section-block"><div class="section-head opens"><h2>' + esc(t("beforeHead")) + '</h2><p>' + esc(t("beforeText")) + '</p></div><div class="book-index">';
      beforeBooks.forEach(function (book) { html += bookRowHtml(book); });
      html += '</div></section>';
    }
    if (beyondBooks.length) {
      html += '<section class="section-block"><div class="section-head opens"><h2>' + esc(t("beyondHead")) + '</h2><p>' + esc(t("beyondText")) + '</p></div><div class="book-index">';
      beyondBooks.forEach(function (book) { html += bookRowHtml(book); });
      html += '</div></section>';
    }
    html += '<section class="section-block"><div class="section-head opens"><h2>' + esc(t("coverHead")) + '</h2><p>' + esc(t("coverText")) + '</p></div><div class="cover-shelf">';
    allBooks.forEach(function (book) {
      html += '<figure data-book="' + esc(book.id) + '"><a href="#/book/' + esc(book.id) + '" aria-label="' + esc(bookTitle(book)) + '">' + coverImg(book, "") + '</a><figcaption>' + esc(bookTitle(book)) + '<br>' + book.year + '</figcaption></figure>';
    });
    html += '</div></section>' + footerNote() + '</div>';
    view.innerHTML = html;
  }

  function renderBook(bid) {
    var book = bookById(bid);
    if (!book) { renderNotFound(); return; }
    var first = book.stories[0];
    var gid = book.gid ? '<a href="https://www.gutenberg.org/ebooks/' + esc(book.gid) + '" target="_blank" rel="noopener noreferrer">Project Gutenberg #' + esc(book.gid) + '</a>' : "";
    var html = '<div class="page-book" data-book="' + esc(book.id) + '"><section class="book-hero opens"><div>' + coverImg(book, "cover-img") + '</div>'
      + '<div><h1>' + esc(bookTitle(book)) + '</h1><p class="reader-peer" lang="' + otherLang() + '">' + esc(peerTitle(book)) + '</p>'
      + '<p style="margin-top:1rem;max-width:58ch">' + esc(t("bookIntro")) + '</p>'
      + '<p class="hero-actions" style="margin-top:1rem">'
      + (book.pdf
        ? '<a class="btn btn--primary" href="' + esc(book.pdf) + '" target="_blank" rel="noopener noreferrer">' + esc(t("openPdf")) + '</a>'
        : '<a class="btn btn--primary" href="#/read/' + esc(book.id) + '/' + encodeURIComponent(first.slug) + '">' + esc(t("readFirst")) + '</a>')
      + '<a class="btn btn--secondary" href="' + (sectionOf(book) === "beyond" ? "#/beyond" : (sectionOf(book) === "before" ? "#/before" : "#/")) + '">' + esc(t("backBooks")) + '</a></p>'
      + '<dl class="book-meta-list">'
      + '<div><dt>' + esc(t("year")) + '</dt><dd>' + book.year + '</dd></div>'
      + '<div><dt>' + esc(t(book.id === "bluepoetry" ? "poems" : "tales")) + '</dt><dd>' + book.storyCount + '</dd></div>'
      + (book.pdf ? "" : '<div><dt>' + esc(t("inText")) + '</dt><dd>' + (book.figures || 0) + '</dd></div>')
      + (book.pdf ? '<div><dt>' + esc(t("format")) + '</dt><dd>' + esc(t("pdfScan")) + '</dd></div>' : "")
      + (gid ? '<div><dt>' + esc(t("sourceEbook")) + '</dt><dd>' + gid + '</dd></div>' : "")
      + '</dl>' + (book.pdf ? '<p class="project-note">' + esc(t("guidanceUnavailablePdf")) + '</p>' : projectNoteHtml())
      + (guidanceForBook(book.id) ? bookAgeOverviewHtml(book) : "")
      + '</div></section>'
      + '<section class="preface-section" id="bookPreface" hidden></section>'
      + '<section id="bookContents"><div class="section-head opens" style="margin-top:3rem"><h2>' + esc(t("contentsWord")) + '</h2>'
      + '<p class="book-filter-bar" id="bookFilterBar" hidden></p></div><div class="contents-rows">';
    book.stories.forEach(function (story) {
      if (book.pdf) {
        html += '<a class="contents-row" href="' + esc(book.pdf) + '#page=' + story.pdfPage + '" target="_blank" rel="noopener noreferrer">'
          + '<span class="c-num num">' + String(story.n).padStart(2, "0") + '</span>'
          + '<span><span class="c-title">' + esc(storyTitle(story)) + '</span><span class="c-peer" lang="' + otherLang() + '">' + esc(peerStoryTitle(story)) + '</span></span>'
          + '<span class="c-words num">PDF p. ' + story.pdfPage + '</span></a>';
        return;
      }
      var words = story.words ? (story.words[state.lang] || story.words.en || 0) : 0;
      var guide = guidanceFor(book.id, story.slug);
      html += '<a class="contents-row" data-guide-band="' + esc(guide ? guide.ageBand : "") + '" href="#/read/' + esc(book.id) + '/' + encodeURIComponent(story.slug) + '">'
        + '<span class="c-num num">' + String(story.n).padStart(2, "0") + '</span>'
        + '<span><span class="c-title">' + esc(storyTitle(story)) + '</span><span class="c-peer" lang="' + otherLang() + '">' + esc(peerStoryTitle(story)) + '</span>' + guidanceMini(guide) + '</span>'
        + '<span class="c-words num">' + fmtNum(words) + ' ' + esc(t("words")) + '</span></a>';
    });
    html += '</div></section>' + footerNote() + '</div>';
    view.innerHTML = html;
    loadBook(book.id, state.lang).then(function (data) {
      if (state.route.name !== "book" || state.route.bid !== book.id) return;
      var pf = data.preface;
      var sec = document.getElementById("bookPreface");
      if (!sec || !pf) return;
      if (pf.sections && pf.sections.length) {
        var parts = [];
        pf.sections.forEach(function (part, idx) {
          if (!part || !part.html) return;
          var notes = part.notes_html ? '<div class="frontmatter-notes"><p class="notes-label">' + esc(t("notes")) + '</p>' + part.notes_html + '</div>' : '';
          if (part.collapsible) {
            parts.push('<details class="book-introduction"' + (idx === 0 ? ' id="bookIntroduction"' : '') + '><summary><span class="introduction-title">' + esc(part.label || t("introduction")) + '</span>'
              + '<span class="introduction-meta">' + fmtNum(part.words || 0) + ' ' + esc(t("words")) + '</span></summary>'
              + '<div class="introduction-body story-body preface-body" lang="' + state.lang + '">' + part.html + notes + '</div></details>');
          } else {
            parts.push('<section class="book-preface book-frontmatter-section"><div class="section-head opens"><h2>' + esc(part.label || t("preface")) + '</h2></div>'
              + '<p class="reader-meta" style="margin-bottom:1rem"><span>' + fmtNum(part.words || 0) + ' ' + esc(t("words")) + '</span></p>'
              + '<div class="story-body preface-body" lang="' + state.lang + '">' + part.html + notes + '</div></section>');
          }
        });
        if (!parts.length) return;
        sec.innerHTML = parts.join('');
        sec.hidden = false;
        return;
      }
      if (pf.html) {
        sec.innerHTML = '<div class="section-head opens"><h2>' + esc(t("preface")) + '</h2></div>'
          + '<p class="reader-meta" style="margin-bottom:1rem"><span>' + fmtNum(pf.words) + ' ' + esc(t("words")) + '</span></p>'
          + '<div class="story-body preface-body" lang="' + state.lang + '">' + pf.html + '</div>';
        sec.hidden = false;
        return;
      }
      var front = [];
      if (pf.dedication && pf.dedication.html) {
        front.push('<section class="book-dedication"><div class="section-head opens"><h2>' + esc(t("dedication")) + '</h2></div>'
          + '<div class="story-body dedication-body" lang="' + state.lang + '">' + pf.dedication.html + '</div></section>');
      }
      if (pf.preface && pf.preface.html) {
        front.push('<section class="book-preface"><div class="section-head opens"><h2>' + esc(t("preface")) + '</h2></div>'
          + '<p class="reader-meta" style="margin-bottom:1rem"><span>' + fmtNum(pf.preface.words || 0) + ' ' + esc(t("words")) + '</span></p>'
          + '<div class="story-body preface-body" lang="' + state.lang + '">' + pf.preface.html + '</div></section>');
      }
      if (pf.introduction && pf.introduction.html) {
        front.push('<details class="book-introduction" id="bookIntroduction"><summary><span class="introduction-title">' + esc(t("introduction")) + '</span>'
          + '<span class="introduction-meta">' + fmtNum(pf.introduction.words || 0) + ' ' + esc(t("words")) + '</span></summary>'
          + '<div class="introduction-body story-body preface-body" lang="' + state.lang + '">' + pf.introduction.html
          + (pf.introduction.notes_html ? '<div class="frontmatter-notes"><p class="notes-label">' + esc(t("notes")) + '</p>' + pf.introduction.notes_html + '</div>' : '')
          + '</div></details>');
      }
      if (!front.length) return;
      sec.innerHTML = front.join('');
      sec.hidden = false;
    }).catch(function () { /* the contents still show if the data file cannot load */ });
  }

  function readerToolbar(book, story) {
    var tabsHtml = LANGS.map(function (lc) {
      var sel = state.lang === lc;
      return '<button type="button" role="tab" id="tab-' + lc + '" aria-selected="' + (sel ? "true" : "false") + '" aria-controls="storyPanel" tabindex="' + (sel ? "0" : "-1") + '" data-lang-choice="' + lc + '" lang="' + lc + '" aria-label="' + esc(LANG_LABELS[lc]) + '">' + LANG_CODES[lc] + '</button>';
    }).join("");
    return '<div class="reader-toolbar" data-book="' + esc(book.id) + '" role="group" aria-label="' + esc(t("readingLangGroup")) + '">'
      + '<div class="lang-tabs" role="tablist" aria-label="' + esc(t("storyLanguage")) + '">'
      + tabsHtml
      + '</div>'
      + '<span class="toolbar-meta">' + esc(bookTitle(book)) + ', ' + esc(t("storyOf")) + ' ' + story.n + ' ' + esc(t("inThisBook")) + '</span>'
      + '<span class="toolbar-actions">'
      + '<span class="font-controls" role="group" aria-label="' + esc(t("textSize")) + '">'
      + '<button type="button" data-font-step="-1" aria-label="' + esc(t("decrease")) + '" ' + (state.fontStep === 0 ? "disabled" : "") + '>A−</button>'
      + '<button type="button" data-font-step="1" aria-label="' + esc(t("increase")) + '" ' + (state.fontStep === FONT_SIZES.length - 1 ? "disabled" : "") + '>A+</button>'
      + '</span>'
      + (book.sourceLang ? '<button type="button" class="btn btn--secondary btn--small original-toggle" data-original-toggle aria-pressed="' + (state.showOriginal ? "true" : "false") + '">' + esc(t("originalText")) + '</button>' : "")
      + '<a class="btn btn--secondary btn--small" href="#/book/' + esc(book.id) + '">' + esc(t("contentsWord")) + '</a>'
      + '</span><div class="progress-track" aria-hidden="true"><div class="progress-bar" id="progressBar"></div></div></div>';
  }

  function storyNav(book, story) {
    var idx = book.stories.findIndex(function (s) { return s.slug === story.slug; });
    var prev = idx > 0 ? book.stories[idx - 1] : null;
    var next = idx >= 0 && idx < book.stories.length - 1 ? book.stories[idx + 1] : null;
    var left = prev
      ? '<a class="btn btn--secondary sn-main" href="#/read/' + esc(book.id) + '/' + encodeURIComponent(prev.slug) + '"><span class="sn-label">' + esc(t("previous")) + '</span><span class="sn-title">' + esc(storyTitle(prev)) + '</span></a>'
      : '<a class="btn btn--secondary sn-main" href="#/book/' + esc(book.id) + '"><span class="sn-label">' + esc(t("backToBook")) + '</span><span class="sn-title">' + esc(bookTitle(book)) + '</span></a>';
    var right = next
      ? '<a class="btn btn--secondary sn-main sn-next" href="#/read/' + esc(book.id) + '/' + encodeURIComponent(next.slug) + '"><span class="sn-label">' + esc(t("next")) + '</span><span class="sn-title">' + esc(storyTitle(next)) + '</span></a>'
      : '<a class="btn btn--secondary sn-main sn-next" href="#/book/' + esc(book.id) + '"><span class="sn-label">' + esc(t("backToBook")) + '</span><span class="sn-title">' + esc(bookTitle(book)) + '</span></a>';
    return '<nav class="story-nav" aria-label="' + esc(t("contentsWord")) + '">' + left
      + '<a class="btn btn--primary" href="#/book/' + esc(book.id) + '">' + esc(t("contentsWord")) + '</a>' + right + '</nav>';
  }

  function renderReaderSkeleton(book, story) {
    return readerToolbar(book, story)
      + '<article class="reader-article" data-book="' + esc(book.id) + '"><header class="reader-head opens">'
      + '<p class="reader-bookline"><a href="#/book/' + esc(book.id) + '">' + esc(bookTitle(book)) + '</a><span class="toolbar-meta">' + book.year + ', ' + esc(t("storyOf")) + ' ' + story.n + ' ' + esc(t("inThisBook")) + '</span></p>'
      + '<h1>' + esc(storyTitle(story)) + '</h1>'
      + '<p class="reader-peer" lang="' + otherLang() + '">' + esc(peerStoryTitle(story)) + '</p>'
      + '<p class="reader-meta"><span>' + fmtNum(story.words ? (story.words[state.lang] || story.words.en || 0) : 0) + ' ' + esc(t("words")) + '</span>'
      + (story.figures ? '<span>' + story.figures + ' ' + esc(story.figures === 1 ? t("figure") : t("figures")) + '</span>' : "")
      + '</p>' + projectNoteHtml() + guidanceHtml(guidanceFor(book.id, story.slug), book.id, story.slug) + '</header>'
      + '<div class="story-summary" id="storySummary" hidden></div>'
      + '<div role="tabpanel" id="storyPanel" aria-labelledby="tab-' + state.lang + '"><p class="loading-note">' + esc(t("loading")) + '</p></div>'
      + '<div class="story-annotations" id="storyAnnotations" hidden></div>'
      + storyNav(book, story) + '</article>';
  }

  function originalStoryTitle(story) {
    return (story.title && (story.title.scn || story.title.it)) || storyTitle(story);
  }

  function updateReaderHeader(book, story, useOriginal) {
    var h1 = document.querySelector(".reader-head h1");
    if (h1) h1.textContent = useOriginal ? originalStoryTitle(story) : storyTitle(story);
    var mspan = document.querySelector(".reader-meta span");
    if (mspan) {
      var w = useOriginal ? (story.words && story.words.scn) : (story.words && (story.words[state.lang] || story.words.en));
      mspan.textContent = fmtNum(w || 0) + " " + t("words");
    }
    var toggle = document.querySelector("[data-original-toggle]");
    if (toggle) toggle.setAttribute("aria-pressed", useOriginal ? "true" : "false");
  }

  function fillReaderPanel(book, story, lang, useOriginal) {
    return loadBook(book.id, lang).then(function (data) {
      if (state.route.name !== "read" || state.route.bid !== book.id || state.route.slug !== story.slug) return;
      var html = data.stories ? data.stories[story.slug] : "";
      var panel = document.getElementById("storyPanel");
      if (!panel) return;
      if (typeof html !== "string") throw new Error("Story content missing");
      panel.innerHTML = '<div class="story-body" lang="' + lang + '">' + html + '</div>';
      panel.querySelectorAll("a.fig-zoom").forEach(function (a) {
        a.setAttribute("aria-label", t("openIllustration"));
      });
      updateReaderHeader(book, story, useOriginal);
      updateProgress();
    });
  }

  function renderAnnotations(book, story) {
    var box = document.getElementById("storyAnnotations");
    if (!box) return;
    if (!book.hasAnnotations) { box.hidden = true; return; }
    loadAnnotations(book.id).then(function (map) {
      if (state.route.name !== "read" || state.route.bid !== book.id || state.route.slug !== story.slug) return;
      var html = map[story.slug] || "";
      if (!html.trim()) { box.innerHTML = ""; box.hidden = true; return; }
      box.innerHTML = '<details class="curator-notes"><summary>' + esc(t("curatorNotes")) + '</summary>'
        + '<div class="story-body notes-body" lang="it">' + html + '</div></details>';
      box.hidden = false;
    }).catch(function () { box.hidden = true; });
  }

  function renderReader(bid, slug) {
    var book = bookById(bid);
    if (!book) { renderNotFound(); return; }
    var story = null;
    book.stories.forEach(function (s) { if (s.slug === slug) story = s; });
    if (!story) { renderNotFound(); return; }
    if (book.pdf) { renderBook(bid); return; }
    view.innerHTML = renderReaderSkeleton(book, story);
    updateProgress();
    fillReaderPanel(book, story, state.lang, false).then(function () {
      if (state.route.name !== "read" || state.route.bid !== bid || state.route.slug !== slug) return;
      fillReaderSummary(book, story);
      updateProgress();
    }).catch(function () {
      if (state.route.name !== "read") return;
      var panel = document.getElementById("storyPanel");
      if (panel) panel.innerHTML = '<p class="error-note">' + esc(t("loadError")) + ' <button type="button" class="btn btn--primary btn--small" data-retry>' + esc(t("retry")) + '</button></p>';
    });
    renderAnnotations(book, story);
  }

  function renderNotFound() {
    view.innerHTML = '<div class="page-home"><section class="opens"><h1>' + esc(t("notFound")) + '</h1><p style="margin-top:1rem"><a class="btn btn--primary" href="#/">' + esc(t("backBooks")) + '</a></p></section></div>';
  }

  var ESSAYS = {
 "en": {
  "lang": {
   "head": "Andrew Lang and his times",
   "stand": "A Scottish man of letters who treated fairy tales as serious reading, at the moment when folklore became a discipline and children's books became a shelf of their own.",
   "sections": [
    {
     "head": "A life in outline",
     "paras": [
      "Andrew Lang was born at Selkirk on 31 March 1844 and died at Banchory on 20 July 1912. He was educated at the University of St Andrews and at Balliol College, Oxford, after a year at Glasgow on the Snell exhibition. He took a first in classical schools at Oxford in 1868 and became a fellow of Merton College, a post he held until 1875.",
      "In 1875 Lang moved to London, married Leonora Blanche Alleyne, and began the double career that made his name: journalism and criticism on one side, and books on mythology, history, Homer and fairy tales on the other. He translated prose versions of the Odyssey in 1879, with S. H. Butcher, and of the Iliad in 1883, with Walter Leaf and Ernest Myers. He wrote poetry, novels, essays and a history of Scotland. The fairy books are only the best known part of a very large output."
     ]
    },
    {
     "head": "The colour books",
     "paras": [
      "The Blue Fairy Book appeared in 1889, published by Longmans, Green and Co. Eleven colour books followed, ending with the Lilac Fairy Book in 1910, and The Arabian Nights Entertainments was published in 1898. Each volume gathered thirty or more tales from many countries and many earlier collections. They were edited, translated and retold for English speaking children, which is a different thing from collecting them raw from the field.",
      "Lang said so himself. His prefaces credit his wife Leonora, herself a gifted linguist, with much of the translation and adaptation. In the preface to the Lilac Fairy Book he describes the fairy books as almost wholly her work, with his part that of superintending. That division of labour was normal in Victorian publishing, and it is also why the books read so consistently: one editorial hand, and then a growing one, holds the whole shelf together."
     ]
    },
    {
     "head": "Leonora Blanche Lang",
     "paras": [
      "Leonora Blanche ‘Nora’ Lang, née Alleyne, was born at Clifton, Bristol, on 8 March 1851, the seventh child and youngest daughter of Charles Thomas Alleyne, whose family estates lay in Barbados. She married Andrew Lang in Clifton in April 1875; the marriage obliged him to give up his fellowship at Merton College, Oxford, and they settled in Kensington, London. They had no children. The couple later spent winters in St Andrews for Andrew’s health, and it was there, in the cathedral precincts, that Leonora was buried after her death in Kensington on 10 July 1933.",
      "She was a writer, editor and translator, and the closest collaborator in the fairy-book project. The early volumes were presented as Andrew Lang’s, but in The Green Fairy Book (1892) he thanked ‘Mrs. Lang’ among the translators, and by the 1890s she had taken charge of the series, working with a team of women that included May Kendall, Violet Hunt, Alma Alleyne, Eleanor Sellar and May Sellar. In the preface to The Lilac Fairy Book (1910) he wrote that the fairy books had been ‘almost wholly the work of Mrs. Lang, who has translated and adapted them from the French, German, Portuguese, Italian, Spanish, Catalan, and other languages’, and he compared his own part to Adam’s in the Garden of Eden: Eve worked, Adam supervised.",
      "Beyond the twelve colour books she worked on many companion volumes, and later children’s books such as The Red Book of Heroes (1909) and The Book of Saints and Heroes (1912) appeared under the name ‘Mrs. Lang’; she also wrote essays, collected in Men, Women and Minxes (1912), and translated from several languages. After Andrew’s death she learned Russian and corresponded with Russian soldiers in British hospitals and camps. Modern scholarship has restored her as co-author and editor of the series, and Tolkien’s praise of the twelve colour books as books ‘we owe to Andrew Lang and to his wife’ is a fitting summary of their partnership."
     ]
    },
    {
     "head": "Folklore before the fairy books",
     "paras": [
      "Lang did not invent the published fairy tale. The Grimms had collected German tales in the nineteenth century, Perrault had literary versions ready by 1697, and Madame d'Aulnoy and other French writers had made the form fashionable long before. What changed in Lang's lifetime was the claim that tales were evidence. The Folklore Society was founded in London in 1878, its journal gave collectors a place to print variants, and Lang, its president from 1888 to 1892, argued in Custom and Myth and later books that a tale told by a grandmother in one country could illuminate a custom or a belief in another.",
      "That scholarly frame matters on this site because the source lines still show. Many tales end with a bracketed note naming a collection, a translator or a journal. The books were also for children, and the tension between footnote and fireside is part of their character."
     ]
    },
    {
     "head": "Pictures, print and a wider shelf",
     "paras": [
      "The colour in the titles was first of all a bookseller's device, a way to name a growing series in a shop or a nursery. Henry Justice Ford became its defining illustrator, and his black and white plates give the Brown and Olive books on this site their interior pictures. Other hands share the earliest volumes. Colour plates, present from the Violet book onward in the printed series, belong to the physical books and are not reproduced inside the tales here, and this site shows cover and title page scans in their place, with the text illustrations of Brown and Olive inside the tales.",
      "The shelf widened as it grew. The Blue volume leans on Perrault, the Grimms and Madame d'Aulnoy. Later volumes reach further: Japanese tales in the Pink book, African and Native American stories in the Brown and Orange books, and a long Hungarian and Polish strain in the Yellow book. Read in order, the thirteen colour books move from the nursery canon of Europe toward a world collection, told in the same even voice. Beside them stand twelve companion volumes, from The Blue Poetry Book of 1891 to The Strange Story Book of 1913, three of them preserved only as original scans; together they form the Lang library, the twenty-five books of the coloured and companion series, widening the shelf through poetry, true stories, animal stories, romance and hero tales. The Beyond Lang section adds nineteen more public-domain collections and 744 tales, with its own sidebar and the same six-language reader."
     ]
    },
    {
     "head": "After Lang",
     "paras": [
      "Lang died in 1912, after the last colour book. His fairy books stayed in print, in reprints and in the memories of readers who had no idea how much editing stood behind the smooth page. In 1939 J. R. R. Tolkien gave the Andrew Lang Lecture at St Andrews, the lecture that grew into On Fairy-Stories. The honour is a fair measure of the change: tales Lang had defended as fit for serious attention had become a subject fit for a lecture."
     ]
    }
   ],
   "timeline": [
    [
     "1844",
     "Born at Selkirk",
     "Andrew Lang is born on 31 March, the eldest of eight children, and grows up in the Scottish Borders, close to the ballad country his later histories returned to."
    ],
    [
     "1868",
     "Oxford and Merton",
     "Lang takes a first in classical schools at Oxford and becomes a fellow of Merton College. He holds the fellowship until 1875."
    ],
    [
     "1875",
     "London",
     "Lang leaves Oxford, settles in London and marries Leonora Blanche Alleyne. Journalism, criticism and translation follow in rapid succession."
    ],
    [
     "1879",
     "Homer in prose",
     "The prose Odyssey, translated with S. H. Butcher, appears. A prose Iliad with Walter Leaf and Ernest Myers follows in 1883."
    ],
    [
     "1884",
     "Custom and Myth",
     "Lang sets out his comparative argument about myth and custom, the scholarly ground on which the fairy books would later stand."
    ],
    [
     "1888",
     "President of the Folklore Society",
     "Lang serves as president of the Folklore Society, founded ten years earlier. His own fairy tale The Gold of Fairnilee appears the same year."
    ],
    [
     "1889",
     "The Blue Fairy Book",
     "The first colour book is published by Longmans, Green and Co. It becomes the model for eleven successors."
    ],
    [
     "1898",
     "The Arabian Nights Entertainments",
     "Lang's selection from the Nights appears, with a preface that insists the tales were told for grown-ups, not only for children."
    ],
    [
     "1910",
     "The Lilac Fairy Book",
     "The twelfth and last colour book closes the series. The same year brings The World of Homer, a book Lang had been preparing in pieces for decades."
    ],
    [
     "1912",
     "Death",
     "Andrew Lang dies at Banchory on 20 July 1912. Leonora Lang survives him by more than twenty years and keeps his books before the public."
    ]
   ]
  },
  "guide": {
   "head": "Reading guide",
   "stand": "One sidebar, one reading column, six languages. Everything on the site follows from that arrangement.",
   "sections": [
    {
     "head": "Finding a tale",
     "paras": [
      "The sidebar lists all twenty-five Lang books; the Beyond Lang section has its own separate sidebar with its nineteen collections. Open a book and every tale in it appears in order, numbered as it stands in the book. Click a title and the tale opens in the area to the right of the sidebar. On a phone the sidebar becomes a drawer: use the Contents button at the top left, and it closes itself once you choose a tale.",
      "The search box above the list searches tale titles and book titles in all six languages at once. Search for Cenerentola or Cinderella and the same tale answers. Accents do not matter, so Perche finds Perché."
     ],
     "list": [
      "Book page: the cover, the year, and the full contents with word counts.",
      "Tale links: each title jumps straight to its reading page.",
      "Sidebar year and tale count: shown beside every book so the shelf scan stays quick."
     ]
    },
    {
     "head": "The language tabs",
     "paras": [
      "At the top of every tale sit six tabs, English, Italiano, Français, Deutsch, Español and Português. They switch the tale you are reading, and they also switch the language of the site around it. The other languages are never hidden for long: the book's contents and the sidebar show the paired title, so you can compare Cinderella with Cenerentola, o la piccola scarpetta di vetro before you cross over.",
      "Paragraphs, verse, notes and picture captions move together. If the English tale has a source line at the end, each translated tale has the same line in its own language. The reading text itself is the same tale in all six languages, aligned story by story across the six collections."
     ]
    },
    {
     "head": "Reading controls",
     "paras": [
      "The A minus and A plus buttons change the size of the reading text in four steps. The choice is remembered on this device. A thin green line at the top of the reader shows how far through the tale you are, and it moves as you scroll.",
      "At the foot of each tale, Previous and Next carry you through the book in order. The middle button returns to the book contents. Stories that are long enough to need a pause need no saving: your place is simply where you stop, and the sidebar always shows which tale is open."
     ]
    },
    {
     "head": "Pictures and notes",
     "paras": [
      "Every book page shows its cover. Inside the tales, the Brown and Olive books carry the Henry J. Ford illustrations printed with those texts, each with its printed caption. Click or tap a picture to see it large, and close it with the Close button or the Escape key.",
      "Footnotes inside a tale are links: the small number in the text takes you to the note at the foot of the tale. Bracketed lines at the end of a tale name the collection or journal the story was taken or adapted from. Verse interludes keep their line breaks and their indent, as printed."
     ]
    },
    {
     "head": "Five ways through the shelf",
     "paras": [
      "There is no required order. Five routes cover most moods:"
     ],
     "list": [
      "In order, by publication year, from the Blue book of 1889 to the Lilac book of 1910, with the Arabian Nights of 1898 in its proper place between Pink and Grey.",
      "The nursery canon first: Little Red Riding Hood, Cinderella, Beauty and the Beast and their neighbours in the Blue book.",
      "The frame tale whole: begin with the introduction to The Arabian Nights, then follow the Merchant and the Genio, the fisherman, Sindbad's voyages and the tales nested inside tales.",
      "The illustrated pair last: the Brown and Olive books, where Ford's pictures sit inside the stories and the reading slows down.",
      "The wider shelf: the twelve Other Tales, from the poetry book to the strange stories, with three PDF volumes for the books that exist only as scans."
     ]
    },
    {
     "head": "Counts, grouping and small print",
     "paras": [
      "This reader holds 2,342 entries: 952 in the Lang library — the 472 of the thirteen opening books, 381 in the nine Other Tales volumes and 99 more in the three PDF volumes that close this section — 744 in the nineteen Beyond Lang collections and 646 in the five Before Lang collections. That number is a reading count, not a claim about the printed contents pages. In the Project Gutenberg Yellow eBook, fourteen tales are printed under three headings with no separate heading anchor. They are separated here under their own titles, the Donkey Cabbage, the Wizard King and the rest, so that the sidebar promises no more than it can open.",
      "In the Arabian Nights, the seven voyages of Sindbad keep their own entries, as they are printed. Two frame discussions, a preface and a contents list, stay out of the tale count. Texts come from Project Gutenberg eBooks. Covers and title pages are Internet Archive scans of early Longmans editions, except the Blue and Red covers preserved in their eBooks. The Italian, French, German, Spanish and Portuguese tales are the companion translations of the same English stories, tale for tale."
     ]
    }
   ],
   "timeline": []
  }
 },
 "it": {
  "lang": {
   "head": "Andrew Lang e i suoi tempi",
   "stand": "Un uomo di lettere scozzese che trattò le fiabe come lettura seria, nel momento in cui il folclore diventava una disciplina e i libri per l'infanzia acquistavano uno scaffale proprio.",
   "sections": [
    {
     "head": "Una vita in sintesi",
     "paras": [
      "Andrew Lang nacque a Selkirk il 31 marzo 1844 e morì a Banchory il 20 luglio 1912. Studiò all'Università di St Andrews e al Balliol College di Oxford, dopo un anno a Glasgow con la Snell exhibition. Prese il massimo dei voti in classical schools a Oxford nel 1868 e divenne fellow del Merton College, carica che mantenne fino al 1875.",
      "Nel 1875 Lang si trasferì a Londra, sposò Leonora Blanche Alleyne e iniziò la doppia carriera che lo rese noto: giornalismo e critica da un lato, libri su mito, storia, Omero e fiabe dall'altro. Tradusse in prosa l'Odissea nel 1879, con S. H. Butcher, e l'Iliade nel 1883, con Walter Leaf ed Ernest Myers. Scrisse poesie, romanzi, saggi e una storia della Scozia. I libri di fiabe sono solo la parte più nota di una produzione vastissima."
     ]
    },
    {
     "head": "I libri colorati",
     "paras": [
      "Il libro blu uscì nel 1889, pubblicato da Longmans, Green and Co. Seguono undici libri colorati, fino al libro lilla del 1910, e Le mille e una notte uscì nel 1898. Ogni volume raccoglie trenta o più fiabe da molti paesi e da molte raccolte precedenti. Furono curati, tradotti e adattati per i bambini di lingua inglese, che è cosa diversa dal raccoglierli grezzi sul campo.",
      "Lo disse Lang stesso. Le sue prefazioni accreditano alla moglie Leonora, linguista dotata, gran parte della traduzione e dell'adattamento. Nella prefazione al libro lilla descrive i libri di fiabe come quasi interamente opera sua, con il proprio ruolo di supervisore. Quella divisione del lavoro era normale nell'editoria vittoriana, ed è anche il motivo per cui i libri scorrono con tanta uniformità: una mano editoriale, e poi una seconda in crescita, tiene insieme l'intero scaffale."
     ]
    },
    {
     "head": "Leonora Blanche Lang",
     "paras": [
      "Leonora Blanche «Nora» Lang, nata Alleyne, nacque a Clifton, Bristol, l’8 marzo 1851, settima figlia e ultima femmina di Charles Thomas Alleyne, le cui tenute di famiglia si trovavano a Barbados. Sposò Andrew Lang a Clifton nell’aprile 1875; il matrimonio lo obbligò a lasciare il fellowship del Merton College di Oxford, e i due si stabilirono a Kensington, Londra. Non ebbero figli. Più tardi la coppia trascorse gli inverni a St Andrews per la salute di Andrew, e proprio lì, nel recinto della cattedrale, Leonora fu sepolta dopo la morte avvenuta a Kensington il 10 luglio 1933.",
      "Fu scrittrice, curatrice e traduttrice, e la più stretta collaboratrice del progetto dei libri colorati. I primi volumi furono presentati come libri di Andrew Lang, ma in The Green Fairy Book (1892) egli ringraziò «Mrs. Lang» tra i traduttori, e già negli anni Novanta dell’Ottocento lei aveva assunto la direzione della serie, lavorando con un gruppo di donne che comprendeva May Kendall, Violet Hunt, Alma Alleyne, Eleanor Sellar e May Sellar. Nella prefazione a The Lilac Fairy Book (1910) scrisse che i libri di fiabe erano stati «quasi interamente opera di Mrs. Lang, che li ha tradotti e adattati dal francese, dal tedesco, dal portoghese, dall’italiano, dallo spagnolo, dal catalano e da altre lingue», e paragonò il proprio ruolo a quello di Adamo nel giardino dell’Eden: Eva lavorava, Adamo sovrintendeva.",
      "Oltre ai dodici libri colorati, lavorò a molti volumi compagni, e più tardi libri per ragazzi come The Red Book of Heroes (1909) e The Book of Saints and Heroes (1912) uscirono sotto il nome di «Mrs. Lang»; scrisse anche saggi, raccolti in Men, Women and Minxes (1912), e tradusse da diverse lingue. Dopo la morte di Andrew imparò il russo e corrispose con soldati russi ricoverati in ospedali e campi britannici. La ricerca moderna l’ha restituita come coautrice e curatrice della serie, e l’elogio di Tolkien dei dodici libri colorati come libri «che dobbiamo ad Andrew Lang e a sua moglie» riassume bene la loro partnership."
     ]
    },
    {
     "head": "Il folclore prima dei libri di fiabe",
     "paras": [
      "Lang non inventò la fiaba pubblicata. I fratelli Grimm avevano raccolto fiabe tedesche nel XIX secolo, Perrault aveva versioni letterarie pronte nel 1697, e Madame d'Aulnoy e altri scrittori francesi ne avevano reso la forma alla moda molto prima. Ciò che cambiò al tempo di Lang fu la pretesa che le fiabe fossero prove. La Folklore Society fu fondata a Londra nel 1878, la sua rivista diede ai raccoglitori un posto dove stampare le varianti, e Lang, suo presidente dal 1888 al 1892, sostenne in Custom and Myth e nei libri successivi che una fiaba raccontata da una nonna in un paese potesse illuminare un costume o una credenza in un altro.",
      "Questa cornice scientifica conta su questo sito perché le righe di fonte restano visibili. Molte fiabe si chiudono con una nota tra parentesi che nomina una raccolta, un traduttore o una rivista. I libri erano anche per bambini, e la tensione tra nota e camino fa parte del loro carattere."
     ]
    },
    {
     "head": "Immagini, stampa e uno scaffale più vasto",
     "paras": [
      "Il colore nei titoli fu prima di tutto uno strumento dei librai, un modo per nominare una serie crescente in un negozio o in una nursery. Henry Justice Ford ne divenne l'illustratore che definisce la serie, e le sue tavole in bianco e nero danno ai libri marrone e oliva di questo sito le loro immagini interne. Altre mani condividono i primissimi volumi. Le tavole a colori, presenti dal libro viola in avanti nella serie a stampa, appartengono ai volumi fisici e non sono riprodotte dentro le fiabe qui, e questo sito mostra scansioni di copertine e pagine del titolo al loro posto, con le illustrazioni nel testo di marrone e oliva dentro le fiabe.",
      "Lo scaffale si allargò crescendo. Il volume blu si appoggia a Perrault, ai Grimm e a Madame d'Aulnoy. I volumi successivi arrivano più lontano: fiabe giapponesi nel libro rosa, storie africane e dei nativi americani nei libri marrone e arancione, e una lunga vena ungherese e polacca nel libro giallo. Letti in ordine, i tredici libri colorati si spostano dal canone europeo della nursery verso una raccolta mondiale, raccontata con la stessa voce piana. Accanto a loro stanno dodici volumi compagni, dal Libro delle poesie blu del 1891 al Libro delle storie strane del 1913, tre dei quali conservati solo come scansioni originali: insieme formano la biblioteca Lang, i venticinque libri delle serie colorata e compagna, allargando lo scaffale tra poesia, storie vere, storie di animali, romanzi e racconti di eroi. La sezione Beyond Lang aggiunge altre diciannove raccolte di pubblico dominio e 744 fiabe, con una barra laterale propria e lo stesso lettore in sei lingue."
     ]
    },
    {
     "head": "Dopo Lang",
     "paras": [
      "Lang morì nel 1912, dopo l'ultimo libro colorato. I suoi libri di fiabe restarono in stampa, nelle ristampe e nella memoria di lettori che non avevano idea di quanto lavoro editoriale stesse dietro la pagina scorrevole. Nel 1939 J. R. R. Tolkien tenne la Andrew Lang Lecture a St Andrews, la conferenza che crebbe fino a diventare On Fairy-Stories. L'onore misura bene il cambiamento: le fiabe che Lang aveva difeso come degne di attenzione seria erano diventate un soggetto degno di una conferenza."
     ]
    }
   ],
   "timeline": [
    [
     "1844",
     "Nascita a Selkirk",
     "Andrew Lang nasce il 31 marzo, il maggiore di otto figli, e cresce nelle Borders scozzesi, vicino al paese delle ballate a cui le sue storie posteriori tornarono spesso."
    ],
    [
     "1868",
     "Oxford e Merton",
     "Lang prende il massimo dei voti in classical schools a Oxford e diventa fellow del Merton College. Mantiene la carica fino al 1875."
    ],
    [
     "1875",
     "Londra",
     "Lang lascia Oxford, si stabilisce a Londra e sposa Leonora Blanche Alleyne. Giornalismo, critica e traduzione seguono in rapida successione."
    ],
    [
     "1879",
     "Omero in prosa",
     "Esce l'Odissea in prosa, tradotta con S. H. Butcher. Un'Iliade in prosa con Walter Leaf ed Ernest Myers segue nel 1883."
    ],
    [
     "1884",
     "Custom and Myth",
     "Lang espone il suo argomento comparativo su mito e costume, il terreno scientifico su cui sarebbero poi stati i libri di fiabe."
    ],
    [
     "1888",
     "Presidente della Folklore Society",
     "Lang è presidente della Folklore Society, fondata dieci anni prima. Lo stesso anno esce la sua fiaba Il tesoro di Fairnilee."
    ],
    [
     "1889",
     "Il libro delle fate blu",
     "Longmans, Green and Co. pubblica il primo libro colorato. Diventa il modello per undici successori."
    ],
    [
     "1898",
     "Le mille e una notte",
     "Esce la selezione di Lang dalle Notti, con una prefazione che insiste sul fatto che le storie furono raccontate per adulti, non solo per bambini."
    ],
    [
     "1910",
     "Il libro delle fate lilla",
     "Il dodicesimo e ultimo libro colorato chiude la serie. Lo stesso anno esce The World of Homer, libro preparato a pezzi per decenni."
    ],
    [
     "1912",
     "Morte",
     "Andrew Lang muore a Banchory il 20 luglio 1912. Leonora Lang gli sopravvive di oltre vent'anni e mantiene i suoi libri davanti al pubblico."
    ]
   ]
  },
  "guide": {
   "head": "Guida alla lettura",
   "stand": "Una barra laterale, una colonna di lettura, sei lingue. Tutto il sito segue da questa disposizione.",
   "sections": [
    {
     "head": "Trovare una fiaba",
     "paras": [
      "La barra laterale elenca tutti i venticinque libri di Lang; la sezione Beyond Lang ha una barra laterale propria con le sue diciannove raccolte. Apri un libro e ogni fiaba appare in ordine, numerata come sta nel libro. Clicca un titolo e la fiaba si apre nella zona a destra della barra. Su un telefono la barra diventa un cassetto: usa il pulsante Indice in alto a sinistra, e il cassetto si chiude da solo quando scegli una fiaba.",
      "La casella di ricerca sopra l'elenco cerca i titoli delle fiabe e dei libri in tutte e sei le lingue insieme. Cerca Cenerentola o Cinderella e risponde la stessa fiaba. Gli accenti non contano, quindi Perche trova Perché."
     ],
     "list": [
      "Pagina del libro: copertina, anno e indice completo con conteggio delle parole.",
      "Collegamenti alle fiabe: ogni titolo porta dritto alla sua pagina di lettura.",
      "Anno e numero di fiabe nella barra: accanto a ogni libro, per scorrere lo scaffale in fretta."
     ]
    },
    {
     "head": "I tab di lingua",
     "paras": [
      "In alto a ogni fiaba stanno sei tab: English, Italiano, Français, Deutsch, Español e Português. Cambiano la fiaba che stai leggendo, e cambiano anche la lingua del sito intorno. Le altre lingue non restano nascoste a lungo: l'indice del libro e la barra laterale mostrano il titolo accoppiato, così puoi confrontare Cenerentola, o la piccola scarpetta di vetro con Cinderella, or the Little Glass Slipper prima di passare dall'altra parte.",
      "Paragrafi, versi, note e didascalie si spostano insieme. Se la fiaba inglese ha una riga di fonte alla fine, ogni fiaba tradotta ha la stessa riga nella propria lingua. Il testo di lettura è la stessa fiaba in tutte e sei le lingue, allineata storia per storia nelle sei raccolte."
     ]
    },
    {
     "head": "Controlli di lettura",
     "paras": [
      "I pulsanti A meno e A più cambiano la dimensione del testo di lettura in quattro passi. La scelta viene ricordata su questo dispositivo. Una sottile linea verde in alto al lettore mostra a che punto della fiaba sei, e si muove mentre scorri.",
      "In fondo a ogni fiaba, Precedente e Successiva ti portano attraverso il libro in ordine. Il pulsante centrale torna all'indice del libro. Le fiabe abbastanza lunghe da richiedere una pausa non hanno bisogno di essere salvate: il tuo posto è semplicemente dove ti fermi, e la barra laterale mostra sempre quale fiaba è aperta."
     ]
    },
    {
     "head": "Immagini e note",
     "paras": [
      "Ogni pagina di libro mostra la sua copertina. Dentro le fiabe, i libri marrone e oliva portano le illustrazioni di Henry J. Ford stampate con quei testi, ciascuna con la sua didascalia originale. Clicca o tocca un'immagine per vederla grande, e chiudila con il pulsante Chiudi o il tasto Esc.",
      "Le note a piè di pagina dentro una fiaba sono collegamenti: il numeretto nel testo ti porta alla nota in fondo alla fiaba. Le righe tra parentesi alla fine di una fiaba nominano la raccolta o la rivista da cui la storia fu presa o adattata. Gli intermezzi in versi conservano le loro interruzioni di riga e il loro rientro, come a stampa."
     ]
    },
    {
     "head": "Cinque strade attraverso lo scaffale",
     "paras": [
      "Nessun ordine è obbligatorio. Cinque percorsi coprono la maggior parte degli umori:"
     ],
     "list": [
      "In ordine, per anno di pubblicazione, dal libro blu del 1889 al libro lilla del 1910, con Le mille e una notte del 1898 al suo posto giusto tra rosa e grigio.",
      "Prima il canone della nursery: Cappuccetto Rosso, Cenerentola, La bella e la bestia e le loro vicine nel libro blu.",
      "Il racconto cornice per intero: comincia dall'introduzione a Le mille e una notte, poi segui il mercante e il Genio, il pescatore, i viaggi di Sindbad e le storie dentro le storie.",
      "Per ultima la coppia illustrata: i libri marrone e oliva, dove le immagini di Ford stanno dentro le storie e la lettura rallenta.",
      "Lo scaffale più ampio: i dodici altri racconti, dal libro di poesie alle storie strane, con tre volumi PDF per i libri che esistono solo come scansioni."
     ]
    },
    {
     "head": "Conteggi, raggruppamenti e caratteri piccoli",
     "paras": [
      "Questo lettore contiene 2.342 voci: 952 nella biblioteca Lang — le 472 dei tredici libri iniziali, 381 nei nove volumi delle Altre storie e 99 nei tre volumi PDF che chiudono questa sezione — 744 nelle diciannove raccolte Beyond Lang e 646 nelle cinque raccolte Before Lang. Quel numero è un conteggio di lettura, non una pretesa sugli indici a stampa. Nell'eBook giallo del Progetto Gutenberg, quattordici fiabe sono stampate sotto tre titoli senza un'ancora separata. Qui sono separate con i loro titoli, Il cavolo dell'asino, Il re mago e le altre, così che la barra laterale non prometta più di quanto possa aprire.",
      "Ne Le mille e una notte, i sette viaggi di Sindbad conservano le loro voci, come sono stampati. Una prefazione e un indice restano fuori dal conteggio delle fiabe. I testi vengono dagli eBook del Progetto Gutenberg. Copertine e pagine del titolo sono scansioni dell'Internet Archive di edizioni Longmans antiche, tranne le copertine blu e rossa conservate nei loro eBook. Le fiabe italiane, francesi, tedesche, spagnole e portoghesi sono le traduzioni compagne delle stesse storie inglesi, fiaba per fiaba."
     ]
    }
   ],
   "timeline": []
  }
 },
 "fr": {
  "lang": {
   "head": "Andrew Lang et son époque",
   "stand": "Un homme de lettres écossais qui considérait les contes de fées comme une lecture sérieuse, au moment où le folklore devenait une discipline et où les livres pour enfants devenaient un rayon à part entière.",
   "sections": [
    {
     "head": "Une vie en bref",
     "paras": [
      "Andrew Lang est né à Selkirk le 31 mars 1844 et est mort à Banchory le 20 juillet 1912. Il a étudié à la University of St Andrews et au Balliol College, Oxford, après une année à Glasgow dans le cadre de la Snell exhibition. Il a obtenu un first en lettres classiques à Oxford en 1868 et est devenu fellow du Merton College, poste qu’il a occupé jusqu’en 1875.",
      "En 1875, Lang s’installe à Londres, épouse Leonora Blanche Alleyne, et entame la double carrière qui a fait sa renommée : le journalisme et la critique d’un côté, et de l’autre des livres sur la mythologie, l’histoire, Homère et les contes de fées. Il a traduit en prose l’Odyssey en 1879, avec S. H. Butcher, et l’Iliad en 1883, avec Walter Leaf et Ernest Myers. Il a écrit de la poésie, des romans, des essais et une histoire de l’Écosse. Les fairy books ne sont que la partie la plus connue d’une œuvre très vaste."
     ]
    },
    {
     "head": "Les livres couleur",
     "paras": [
      "The Blue Fairy Book parut en 1889, publié par Longmans, Green and Co. Onze livres couleur suivirent, jusqu’au Lilac Fairy Book en 1910, et The Arabian Nights Entertainments fut publié en 1898. Chaque volume rassemblait trente contes ou plus, venus de nombreux pays et de nombreux recueils antérieurs. Ils furent édités, traduits et adaptés pour les enfants anglophones, ce qui est bien différent de les collecter bruts sur le terrain.",
      "Lang le dit lui-même. Ses préfaces attribuent à son épouse Leonora, elle-même linguiste douée, une grande part de la traduction et de l’adaptation. Dans la préface du Lilac Fairy Book, il décrit les fairy books comme étant presque entièrement son œuvre, son rôle à lui se limitant à la supervision. Cette répartition du travail était normale dans l’édition victorienne, et c’est aussi pourquoi ces livres se lisent avec tant de cohérence : une même main éditoriale, puis une main qui s’élargit, tient tout le rayon ensemble."
     ]
    },
    {
     "head": "Leonora Blanche Lang",
     "paras": [
      "Leonora Blanche « Nora » Lang, née Alleyne, naquit à Clifton, Bristol, le 8 mars 1851, septième enfant et plus jeune fille de Charles Thomas Alleyne, dont les domaines familiaux se trouvaient à la Barbade. Elle épousa Andrew Lang à Clifton en avril 1875 ; le mariage l’obligea à renoncer à son fellowship du Merton College d’Oxford, et le couple s’installa à Kensington, Londres. Ils n’eurent pas d’enfants. Plus tard, ils passèrent leurs hivers à St Andrews pour la santé d’Andrew, et c’est là, dans l’enceinte de la cathédrale, que Leonora fut enterrée après sa mort à Kensington le 10 juillet 1933.",
      "Écrivaine, éditrice et traductrice, elle fut la plus proche collaboratrice du projet des livres colorés. Les premiers volumes étaient présentés comme ceux d’Andrew Lang, mais dans The Green Fairy Book (1892) celui-ci remercia « Mrs. Lang » parmi les traducteurs, et dès les années 1890 elle prit la direction de la série, travaillant avec une équipe de femmes comprenant May Kendall, Violet Hunt, Alma Alleyne, Eleanor Sellar et May Sellar. Dans la préface de The Lilac Fairy Book (1910), il écrivit que les livres de fées avaient été « presque entièrement l’œuvre de Mrs. Lang, qui les a traduits et adaptés du français, de l’allemand, du portugais, de l’italien, de l’espagnol, du catalan et d’autres langues », et compara son propre rôle à celui d’Adam dans le jardin d’Éden : Ève travaillait, Adam supervisait.",
      "Outre les douze livres colorés, elle travailla à de nombreux volumes complémentaires, et des livres pour enfants comme The Red Book of Heroes (1909) et The Book of Saints and Heroes (1912) parurent sous le nom de « Mrs. Lang » ; elle écrivit aussi des essais, réunis dans Men, Women and Minxes (1912), et traduisit de plusieurs langues. Après la mort d’Andrew, elle apprit le russe et correspondit avec des soldats russes dans les hôpitaux et les camps britanniques. Les recherches récentes lui ont rendu son rôle de coautrice et d’éditrice de la série, et l’éloge de Tolkien des douze livres colorés, « que nous devons à Andrew Lang et à sa femme », résume bien leur partenariat."
     ]
    },
    {
     "head": "Le folklore avant les livres de fées",
     "paras": [
      "Lang n’a pas inventé le conte de fées publié. Les Grimms avaient collecté des contes allemands au XIXe siècle, Perrault avait des versions littéraires prêtes dès 1697, et Madame d’Aulnoy et d’autres écrivains français avaient rendu le genre à la mode bien avant. Ce qui changea du vivant de Lang, c’est l’idée que les contes étaient des preuves. La Folklore Society fut fondée à Londres en 1878, sa revue offrit aux collecteurs un lieu pour publier des variantes, et Lang, son président de 1888 à 1892, soutint dans Custom and Myth et dans des livres ultérieurs qu’un conte raconté par une grand-mère dans un pays pouvait éclairer une coutume ou une croyance dans un autre.",
      "Ce cadre érudit importe sur ce site, car les mentions de source restent visibles. Beaucoup de contes s’achèvent sur une note entre crochets nommant un recueil, un traducteur ou une revue. Ces livres étaient aussi destinés aux enfants, et la tension entre la note de bas de page et le coin du feu fait partie de leur caractère."
     ]
    },
    {
     "head": "Images, impression et une étagère élargie",
     "paras": [
      "La couleur des titres était d’abord un procédé de libraire, une façon de désigner une série en expansion dans une boutique ou une chambre d’enfant. Henry Justice Ford en est devenu l’illustrateur emblématique, et ses planches en noir et blanc fournissent à ce site les images intérieures des livres Brown et Olive. D’autres mains se partagent les premiers volumes. Les planches en couleur, présentes à partir du Violet book dans la série imprimée, appartiennent aux livres physiques et ne sont pas reproduites à l’intérieur des contes ici, et ce site montre à leur place des reproductions des couvertures et des pages de titre, avec les illustrations du texte de Brown et Olive à l’intérieur des contes.",
      "L’étagère s’est élargie à mesure qu’elle s’étoffait. Le volume Blue s’appuie sur Perrault, les Grimm et Madame d’Aulnoy. Les volumes suivants vont plus loin : des contes japonais dans le Pink book, des récits africains et amérindiens dans les livres Brown et Orange, et une longue veine hongroise et polonaise dans le Yellow book. Lus dans l’ordre, les treize livres en couleurs passent du canon européen de la chambre d’enfant à une collection mondiale, racontée de la même voix égale. À côté d’eux se trouvent douze volumes complémentaires, du Blue Poetry Book de 1891 au Strange Story Book de 1913, dont trois ne subsistent que sous forme de numérisations originales : ensemble, ils forment la bibliothèque Lang, les vingt-cinq livres des séries colorée et complémentaire, élargissant l’étagère à la poésie, aux histoires vraies, aux histoires d’animaux, aux romans et aux récits de héros. La section Beyond Lang ajoute dix-neuf autres recueils du domaine public et 744 contes, avec sa propre barre latérale et le même lecteur en six langues."
     ]
    },
    {
     "head": "Après Lang",
     "paras": [
      "Lang est mort en 1912, après le dernier livre de couleur. Ses livres de fées sont restés disponibles, en réimpressions et dans la mémoire de lecteurs qui n’avaient aucune idée du travail éditorial dissimulé derrière la page lisse. En 1939, J. R. R. Tolkien a prononcé la conférence Andrew Lang à St Andrews, celle qui est devenue « On Fairy-Stories ». Cet honneur mesure bien le changement : des contes que Lang avait défendus comme dignes d’une attention sérieuse étaient devenus un sujet digne d’une conférence."
     ]
    }
   ],
   "timeline": [
    [
     "1844",
     "Né à Selkirk",
     "Andrew Lang naît le 31 mars, aîné de huit enfants, et grandit dans les Scottish Borders, près du pays des ballades auquel ses histoires ultérieures reviendront."
    ],
    [
     "1868",
     "Oxford et Merton",
     "Lang obtient un first en lettres classiques à Oxford et devient fellow du Merton College. Il conserve ce poste jusqu’en 1875."
    ],
    [
     "1875",
     "Londres",
     "Lang quitte Oxford, s’installe à Londres et épouse Leonora Blanche Alleyne. Le journalisme, la critique et la traduction s’enchaînent rapidement."
    ],
    [
     "1879",
     "Homère en prose",
     "L’Odyssée en prose, traduite avec S. H. Butcher, paraît. Une Iliade en prose avec Walter Leaf et Ernest Myers suit en 1883."
    ],
    [
     "1884",
     "Coutume et mythe",
     "Lang expose son argument comparatif sur le mythe et la coutume, le fondement savant sur lequel reposeront plus tard ses recueils de contes de fées."
    ],
    [
     "1888",
     "Président de la Folklore Society",
     "Lang est président de la Folklore Society, fondée dix ans plus tôt. Son propre conte de fées The Gold of Fairnilee paraît la même année."
    ],
    [
     "1889",
     "The Blue Fairy Book",
     "Le premier livre de couleur est publié par Longmans, Green and Co. Il devient le modèle des onze volumes suivants."
    ],
    [
     "1898",
     "The Arabian Nights Entertainments",
     "Le recueil de Lang tiré des Nuits paraît, avec une préface qui insiste sur le fait que ces contes étaient racontés pour les adultes, et pas seulement pour les enfants."
    ],
    [
     "1910",
     "The Lilac Fairy Book",
     "Le douzième et dernier livre couleur clôt la série. La même année paraît The World of Homer, un livre que Lang préparait par fragments depuis des décennies."
    ],
    [
     "1912",
     "Mort",
     "Andrew Lang meurt à Banchory le 20 juillet 1912. Leonora Lang lui survit plus de vingt ans et maintient ses livres devant le public."
    ]
   ]
  },
  "guide": {
   "head": "Guide de lecture",
   "stand": "Une barre latérale, une colonne de lecture, six langues. Tout sur le site découle de cette disposition.",
   "sections": [
    {
     "head": "Trouver un conte",
     "paras": [
      "La barre latérale énumère les vingt-cinq livres de Lang ; la section Beyond Lang a sa propre barre latérale avec ses dix-neuf recueils. Ouvrez un livre et tous les contes qu’il contient apparaissent dans l’ordre, numérotés tels qu’ils figurent dans le livre. Cliquez sur un titre et le conte s’ouvre dans la zone à droite de la barre latérale. Sur téléphone, la barre latérale devient un tiroir : utilisez le bouton « Contents » en haut à gauche, et il se referme dès que vous choisissez un conte.",
      "Le champ de recherche au-dessus de la liste interroge à la fois les titres de contes et les titres de livres dans les six langues. Cherchez « Cenerentola » ou « Cinderella » et le même conte répond. Les accents n’ont pas d’importance, ainsi « Perche » trouve « Perché »."
     ],
     "list": [
      "Page du livre : la couverture, l’année et le sommaire complet avec le nombre de mots.",
      "Liens des contes : chaque titre mène directement à sa page de lecture.",
      "Année et nombre de contes dans la barre latérale : affichés à côté de chaque livre pour un survol rapide de l’étagère."
     ]
    },
    {
     "head": "Les onglets de langue",
     "paras": [
      "En haut de chaque conte se trouvent six onglets : English, Italiano, Français, Deutsch, Español et Português. Ils changent la langue du conte que vous lisez, ainsi que celle du site qui l’entoure. Les autres langues ne sont jamais cachées longtemps : le sommaire du livre et la barre latérale affichent le titre correspondant, vous pouvez donc comparer « Cinderella » avec « Cenerentola, o la piccola scarpetta di vetro » avant de passer d’une langue à l’autre.",
      "Les paragraphes, les vers, les notes et les légendes des images avancent ensemble. Si le conte anglais comporte une mention de source à la fin, chaque conte traduit comporte la même mention dans sa langue. Le texte de lecture lui-même est le même conte dans les six langues, aligné histoire par histoire dans les six collections."
     ]
    },
    {
     "head": "Commandes de lecture",
     "paras": [
      "Les boutons A moins et A plus modifient la taille du texte de lecture en quatre étapes. Le choix est mémorisé sur cet appareil. Une fine ligne verte en haut du lecteur indique votre progression dans le conte, et elle avance au fil du défilement.",
      "Au bas de chaque conte, Précédent et Suivant vous font parcourir le livre dans l’ordre. Le bouton central ramène au sommaire du livre. Les histoires assez longues pour nécessiter une pause n’ont besoin d’aucune sauvegarde : votre place est simplement là où vous vous arrêtez, et la barre latérale indique toujours quel conte est ouvert."
     ]
    },
    {
     "head": "Images et notes",
     "paras": [
      "Chaque page de livre montre sa couverture. Dans les contes, les livres « Brown » et « Olive » reprennent les illustrations de Henry J. Ford imprimées avec ces textes, chacune avec sa légende imprimée. Cliquez ou touchez une image pour la voir en grand, et fermez-la avec le bouton Close ou la touche Escape.",
      "Les notes à l’intérieur d’un conte sont des liens : le petit chiffre dans le texte vous mène à la note au bas du conte. Les lignes entre crochets à la fin d’un conte nomment le recueil ou la revue dont l’histoire a été tirée ou adaptée. Les interludes en vers conservent leurs sauts de ligne et leur retrait, comme dans l’imprimé."
     ]
    },
    {
     "head": "Cinq façons de parcourir les rayons",
     "paras": [
      "Il n’y a pas d’ordre imposé. Cinq parcours couvrent la plupart des envies :"
     ],
     "list": [
      "Dans l’ordre, par année de publication, du « Blue book » de 1889 au « Lilac book » de 1910, avec « Arabian Nights » de 1898 à sa juste place entre « Pink » et « Grey ».",
      "Le canon enfantin d’abord : « Little Red Riding Hood », « Cinderella », « Beauty and the Beast » et leurs voisins dans le « Blue book ».",
      "Le récit-cadre dans son intégralité : commencez par l’introduction de « The Arabian Nights », puis suivez « the Merchant and the Genio », « the fisherman », « Sindbad's voyages » et les contes emboîtés dans les contes.",
      "Le duo illustré pour finir : les livres « Brown » et « Olive », où les images de Ford s’insèrent dans les récits et où la lecture ralentit.",
      "L’étagère élargie : les douze autres contes, du livre de poésie aux histoires étranges, avec trois volumes PDF pour les livres qui n’existent que sous forme de numérisations."
     ]
    },
    {
     "head": "Chiffres, regroupement et petits caractères",
     "paras": [
      "Ce lecteur comprend 2 342 entrées : 952 dans la bibliothèque Lang — les 472 des treize livres d’ouverture, 381 dans les neuf volumes « Other Tales » et 99 de plus dans les trois volumes PDF qui ferment cette section — 744 dans les dix-neuf recueils Beyond Lang et 646 dans les cinq recueils Before Lang. Ce nombre est un compte de lecture, non une affirmation sur les sommaires imprimés. Dans le livre numérique « Yellow » de Project Gutenberg, quatorze contes sont imprimés sous trois rubriques sans ancre de rubrique distincte. Ils sont ici séparés sous leurs propres titres, « Donkey Cabbage », « Wizard King » et les autres, afin que la barre latérale ne promette pas plus qu’elle ne peut ouvrir.",
      "Dans « Les Mille et Une Nuits », les sept voyages de Sindbad conservent leurs propres entrées, comme dans l’édition imprimée. Deux discussions d’encadrement, une préface et une table des matières restent exclues du compte des contes. Les textes proviennent des livres numériques Project Gutenberg. Les couvertures et pages de titre sont des numérisations Internet Archive d’anciennes éditions Longmans, à l’exception des couvertures « Blue » et « Red » conservées dans leurs livres numériques. Les contes italiens, français, allemands, espagnols et portugais sont les traductions d’accompagnement des mêmes histoires anglaises, conte pour conte."
     ]
    }
   ],
   "timeline": []
  }
 },
 "de": {
  "lang": {
   "head": "Andrew Lang und seine Zeit",
   "stand": "Ein schottischer Literat, der Märchen als ernsthafte Lektüre behandelte, in dem Moment, als Folklore zu einer Disziplin wurde und Kinderbücher ein eigenes Regal erhielten.",
   "sections": [
    {
     "head": "Ein Leben im Überblick",
     "paras": [
      "Andrew Lang wurde am 31. März 1844 in Selkirk geboren und starb am 20. Juli 1912 in Banchory. Er studierte an der University of St Andrews und am Balliol College, Oxford, nach einem Jahr in Glasgow mit der Snell exhibition. Er erzielte 1868 einen First in Classical Schools in Oxford und wurde Fellow des Merton College, eine Stelle, die er bis 1875 innehatte.",
      "1875 zog Lang nach London, heiratete Leonora Blanche Alleyne und begann die Doppelkarriere, die ihn berühmt machte: Journalismus und Kritik auf der einen Seite und Bücher über Mythologie, Geschichte, Homer und Märchen auf der anderen. Er übersetzte 1879 mit S. H. Butcher Prosaversionen der Odyssey und 1883 mit Walter Leaf und Ernest Myers die Iliad. Er schrieb Poesie, Romane, Essays und eine Geschichte Schottlands. Die Fairy Books sind nur der bekannteste Teil eines sehr umfangreichen Werks."
     ]
    },
    {
     "head": "Die Farbbücher",
     "paras": [
      "The Blue Fairy Book erschien 1889, veröffentlicht von Longmans, Green and Co. Elf weitere Colour Books folgten, endend mit dem Lilac Fairy Book im Jahr 1910, und The Arabian Nights Entertainments wurde 1898 veröffentlicht. Jeder Band versammelte dreißig oder mehr Erzählungen aus vielen Ländern und vielen früheren Sammlungen. Sie wurden für englischsprachige Kinder herausgegeben, übersetzt und nacherzählt, was etwas anderes ist, als sie roh im Feld zu sammeln.",
      "Lang sagte es selbst. Seine Vorworte schreiben seiner Frau Leonora, selbst einer begabten Linguistin, einen großen Teil der Übersetzung und Bearbeitung zu. Im Vorwort zum Lilac Fairy Book beschreibt er die Fairy Books als fast vollständig ihr Werk, wobei sein Anteil in der Aufsicht bestand. Diese Arbeitsteilung war im viktorianischen Verlagswesen normal, und sie ist auch der Grund, warum sich die Bücher so einheitlich lesen: eine redaktionelle Hand, und dann eine wachsende, hält das ganze Regal zusammen."
     ]
    },
    {
     "head": "Leonora Blanche Lang",
     "paras": [
      "Leonora Blanche „Nora“ Lang, geborene Alleyne, wurde am 8. März 1851 in Clifton, Bristol, als siebtes Kind und jüngste Tochter von Charles Thomas Alleyne geboren, dessen Familiengüter auf Barbados lagen. Im April 1875 heiratete sie Andrew Lang in Clifton; die Heirat zwang ihn, sein Fellowship am Merton College in Oxford aufzugeben, und das Paar ließ sich in Kensington, London, nieder. Sie hatten keine Kinder. Später verbrachten sie die Winter wegen Andrews Gesundheit in St Andrews, und dort, im Bezirk der Kathedrale, wurde Leonora nach ihrem Tod in Kensington am 10. Juli 1933 beigesetzt.",
      "Sie war Schriftstellerin, Herausgeberin und Übersetzerin und die engste Mitarbeiterin des Märchenbuch-Projekts. Die frühen Bände erschienen als Andrew Langs Bücher, doch in The Green Fairy Book (1892) dankte er unter den Übersetzern „Mrs. Lang“, und in den 1890er Jahren übernahm sie die Leitung der Reihe und arbeitete mit einem Frauenteam, zu dem May Kendall, Violet Hunt, Alma Alleyne, Eleanor Sellar und May Sellar gehörten. Im Vorwort zu The Lilac Fairy Book (1910) schrieb er, die Märchenbücher seien „fast ganz das Werk von Mrs. Lang, die sie aus dem Französischen, Deutschen, Portugiesischen, Italienischen, Spanischen, Katalanischen und anderen Sprachen übersetzt und bearbeitet hat“, und verglich seine Rolle mit Adams im Garten Eden: Eva arbeitete, Adam beaufsichtigte.",
      "Neben den zwölf Farbbüchern arbeitete sie an vielen Begleitbänden, und spätere Kinderbücher wie The Red Book of Heroes (1909) und The Book of Saints and Heroes (1912) erschienen unter dem Namen „Mrs. Lang“; sie schrieb außerdem Essays, gesammelt in Men, Women and Minxes (1912), und übersetzte aus mehreren Sprachen. Nach Andrews Tod lernte sie Russisch und korrespondierte mit russischen Soldaten in britischen Krankenhäusern und Lagern. Die neuere Forschung hat sie als Mitautorin und Herausgeberin der Reihe wieder sichtbar gemacht, und Tolkiens Lob der zwölf Farbbücher als Bücher, die „wir Andrew Lang und seiner Frau verdanken“, fasst ihre Partnerschaft gut zusammen."
     ]
    },
    {
     "head": "Folklore vor den Märchenbüchern",
     "paras": [
      "Lang hat das veröffentlichte Märchen nicht erfunden. Die Grimms hatten im neunzehnten Jahrhundert deutsche Erzählungen gesammelt, Perrault hatte bis 1697 literarische Fassungen bereit, und Madame d'Aulnoy und andere französische Schriftsteller hatten die Form lange zuvor in Mode gebracht. Was sich zu Langs Lebzeiten änderte, war die Behauptung, dass Erzählungen Beweise seien. The Folklore Society wurde 1878 in London gegründet, ihre Zeitschrift gab Sammlern einen Ort, um Varianten zu drucken, und Lang, ihr Präsident von 1888 bis 1892, argumentierte in Custom and Myth und späteren Büchern, dass eine Erzählung, die von einer Großmutter in einem Land erzählt werde, einen Brauch oder einen Glauben in einem anderen Land erhellen könne.",
      "Dieser gelehrte Rahmen ist auf dieser Seite von Bedeutung, weil die Quellenangaben noch sichtbar sind. Viele Märchen enden mit einer eingeklammerten Anmerkung, die eine Sammlung, einen Übersetzer oder eine Zeitschrift nennt. Die Bücher waren auch für Kinder bestimmt, und die Spannung zwischen Fußnote und Kaminfeuer gehört zu ihrem Charakter."
     ]
    },
    {
     "head": "Bilder, Druck und ein breiteres Regal",
     "paras": [
      "Die Farbe in den Titeln war zunächst ein Kunstgriff der Buchhändler, eine Möglichkeit, eine wachsende Reihe im Laden oder im Kinderzimmer zu benennen. Henry Justice Ford wurde ihr prägender Illustrator, und seine schwarz-weißen Tafeln geben den Braunen und Oliven Büchern auf dieser Seite ihre Innenbilder. Andere Hände teilen sich die frühesten Bände. Farbtafeln, die in der gedruckten Reihe ab dem Violetten Buch vorhanden sind, gehören zu den physischen Büchern und werden hier in den Märchen nicht wiedergegeben, und diese Seite zeigt an ihrer Stelle Scans von Einband und Titelseite, mit den Textillustrationen von Braun und Olive in den Märchen.",
      "Das Regal verbreiterte sich mit dem Wachstum. Der Blaue Band stützt sich auf Perrault, die Grimms und Madame d'Aulnoy. Spätere Bände reichen weiter: japanische Märchen im Rosa Buch, afrikanische und amerikanisch-indigene Erzählungen in den Braunen und Orangen Büchern sowie ein langer ungarischer und polnischer Strang im Gelben Buch. In der Reihenfolge gelesen, bewegen sich die dreizehn farbigen Bücher vom Kinderkanon Europas hin zu einer Weltsammlung, erzählt in derselben ebenmäßigen Stimme. Daneben stehen zwölf Begleitbände, vom Blue Poetry Book von 1891 bis zum Strange Story Book von 1913, drei davon nur als Original-Scans erhalten: zusammen bilden sie die Lang-Bibliothek, die fünfundzwanzig Bücher der farbigen Reihe und der Begleitbände, und erweitern das Regal um Lyrik, wahre Geschichten, Tiergeschichten, Romane und Heldensagen. Der Abschnitt Beyond Lang fügt neunzehn weitere gemeinfreie Sammlungen und 744 Märchen hinzu, mit eigener Seitenleiste und demselben Leser in sechs Sprachen."
     ]
    },
    {
     "head": "Nach Lang",
     "paras": [
      "Lang starb 1912, nach dem letzten Farbenbuch. Seine Märchenbücher blieben im Druck, in Nachdrucken und in den Erinnerungen von Lesern, die keine Ahnung hatten, wie viel Redaktion hinter der glatten Seite stand. 1939 hielt J. R. R. Tolkien die Andrew Lang Lecture in St Andrews, die Vorlesung, aus der On Fairy-Stories erwuchs. Die Ehre ist ein treffendes Maß für den Wandel: Märchen, die Lang als ernster Aufmerksamkeit würdig verteidigt hatte, waren zu einem vorlesungswürdigen Gegenstand geworden."
     ]
    }
   ],
   "timeline": [
    [
     "1844",
     "Geboren in Selkirk",
     "Andrew Lang wird am 31. März als Ältestes von acht Kindern geboren und wächst in den Scottish Borders auf, nahe dem Balladenland, zu dem seine späteren Geschichtswerke zurückkehrten."
    ],
    [
     "1868",
     "Oxford und Merton",
     "Lang erhält einen erstklassigen Abschluss in den Klassischen Schulen in Oxford und wird Fellow des Merton College. Er behält das Fellowship bis 1875."
    ],
    [
     "1875",
     "London",
     "Lang verlässt Oxford, lässt sich in London nieder und heiratet Leonora Blanche Alleyne. Journalismus, Kritik und Übersetzung folgen in rascher Folge."
    ],
    [
     "1879",
     "Homer in Prosa",
     "Die Prosa-Odyssee, übersetzt mit S. H. Butcher, erscheint. Eine Prosa-Ilias mit Walter Leaf und Ernest Myers folgt 1883."
    ],
    [
     "1884",
     "Custom and Myth",
     "Lang legt sein vergleichendes Argument zu Mythos und Brauchtum dar, die wissenschaftliche Grundlage, auf der die Märchenbücher später stehen sollten."
    ],
    [
     "1888",
     "Präsident der Folklore Society",
     "Lang amtiert als Präsident der Folklore Society, die zehn Jahre zuvor gegründet wurde. Sein eigenes Märchen The Gold of Fairnilee erscheint im selben Jahr."
    ],
    [
     "1889",
     "The Blue Fairy Book",
     "Das erste Farbbuch wird von Longmans, Green and Co. veröffentlicht. Es wird zum Vorbild für elf Nachfolger."
    ],
    [
     "1898",
     "The Arabian Nights Entertainments",
     "Langs Auswahl aus den Nights erscheint, mit einem Vorwort, das betont, dass die Erzählungen für Erwachsene erzählt wurden, nicht nur für Kinder."
    ],
    [
     "1910",
     "The Lilac Fairy Book",
     "Das zwölfte und letzte Farbbuch schließt die Reihe ab. Dasselbe Jahr bringt The World of Homer, ein Buch, das Lang seit Jahrzehnten in Teilen vorbereitet hatte."
    ],
    [
     "1912",
     "Tod",
     "Andrew Lang stirbt am 20. Juli 1912 in Banchory. Leonora Lang überlebt ihn um mehr als zwanzig Jahre und hält seine Bücher vor der Öffentlichkeit."
    ]
   ]
  },
  "guide": {
   "head": "Leseanleitung",
   "stand": "Eine Seitenleiste, eine Lesespalte, sechs Sprachen. Alles auf der Seite folgt aus dieser Anordnung.",
   "sections": [
    {
     "head": "Ein Märchen finden",
     "paras": [
      "Die Seitenleiste listet alle fünfundzwanzig Lang-Bücher auf; der Abschnitt Beyond Lang hat eine eigene Seitenleiste mit seinen neunzehn Sammlungen. Öffnen Sie ein Buch, und jedes Märchen darin erscheint in Reihenfolge, nummeriert wie im Buch. Klicken Sie auf einen Titel, und das Märchen öffnet sich im Bereich rechts neben der Seitenleiste. Auf einem Telefon wird die Seitenleiste zu einer Schublade: Verwenden Sie die Schaltfläche Inhalte oben links, und sie schließt sich von selbst, sobald Sie ein Märchen wählen.",
      "Das Suchfeld über der Liste durchsucht Märchentitel und Buchtitel in allen sechs Sprachen gleichzeitig. Suchen Sie nach Cenerentola oder Cinderella, und dasselbe Märchen erscheint. Akzente spielen keine Rolle, sodass Perche auch Perché findet."
     ],
     "list": [
      "Buchseite: das Cover, das Jahr und das vollständige Inhaltsverzeichnis mit Wortanzahlen.",
      "Märchenlinks: Jeder Titel springt direkt zu seiner Leseseite.",
      "Jahr und Märchenanzahl in der Seitenleiste: Sie werden neben jedem Buch angezeigt, damit der Blick über das Regal schnell bleibt."
     ]
    },
    {
     "head": "Die Sprachtabs",
     "paras": [
      "Oben in jedem Märchen befinden sich sechs Tabs: English, Italiano, Français, Deutsch, Español und Português. Sie wechseln das Märchen, das Sie lesen, und sie wechseln auch die Sprache der Seite darum herum. Die anderen Sprachen bleiben nie lange verborgen: Das Inhaltsverzeichnis des Buches und die Seitenleiste zeigen den zugehörigen Titel, sodass Sie Cinderella mit Cenerentola, o la piccola scarpetta di vetro vergleichen können, bevor Sie wechseln.",
      "Absätze, Verse, Anmerkungen und Bildunterschriften bewegen sich gemeinsam. Wenn das englische Märchen am Ende eine Quellenzeile hat, hat jedes übersetzte Märchen dieselbe Zeile in seiner Sprache. Der Lesetext selbst ist dasselbe Märchen in allen sechs Sprachen, Geschichte für Geschichte über die sechs Sammlungen hinweg zugeordnet."
     ]
    },
    {
     "head": "Lesesteuerung",
     "paras": [
      "Die Tasten A minus und A plus ändern die Größe des Lesetextes in vier Stufen. Die Auswahl wird auf diesem Gerät gespeichert. Eine dünne grüne Linie oben im Lesebereich zeigt, wie weit Sie im Märchen sind, und sie bewegt sich, während Sie scrollen.",
      "Am Fuß jedes Märchens führen Previous und Next Sie der Reihe nach durch das Buch. Die mittlere Schaltfläche kehrt zum Inhaltsverzeichnis des Buches zurück. Geschichten, die lang genug für eine Pause sind, müssen nicht gespeichert werden: Ihre Stelle ist einfach dort, wo Sie aufhören, und die Seitenleiste zeigt immer, welches Märchen geöffnet ist."
     ]
    },
    {
     "head": "Bilder und Anmerkungen",
     "paras": [
      "Jede Buchseite zeigt ihr Cover. In den Erzählungen enthalten die Brown and Olive books die mit diesen Texten gedruckten Henry J. Ford Illustrationen, jede mit ihrer gedruckten Bildunterschrift. Klicken oder tippen Sie auf ein Bild, um es groß zu sehen, und schließen Sie es mit der Schaltfläche Close oder der Taste Escape.",
      "Fußnoten innerhalb einer Erzählung sind Links: die kleine Zahl im Text führt zur Anmerkung am Fuß der Erzählung. Eingeklammerte Zeilen am Ende einer Erzählung nennen die Sammlung oder Zeitschrift, aus der die Geschichte entnommen oder adaptiert wurde. Verseinlagen behalten ihre Zeilenumbrüche und ihren Einzug, wie gedruckt."
     ]
    },
    {
     "head": "Fünf Wege durch das Regal",
     "paras": [
      "Es gibt keine vorgeschriebene Reihenfolge. Fünf Routen decken die meisten Stimmungen ab:"
     ],
     "list": [
      "Der Reihe nach, nach Erscheinungsjahr, vom Blue book von 1889 bis zum Lilac book von 1910, mit den Arabian Nights von 1898 an ihrem richtigen Platz zwischen Pink and Grey.",
      "Zuerst der Kanon des Kinderzimmers: Little Red Riding Hood, Cinderella, Beauty and the Beast und ihre Nachbarn im Blue book.",
      "Die Rahmenerzählung als Ganzes: beginnen Sie mit der Einleitung zu The Arabian Nights, folgen Sie dann dem Merchant and the Genio, dem fisherman, Sindbad's voyages und den in Erzählungen verschachtelten Erzählungen.",
      "Zuletzt das illustrierte Paar: die Brown and Olive books, in denen die Bilder von Ford in den Geschichten stehen und sich das Lesen verlangsamt.",
      "Das erweiterte Regal: die zwölf Other Tales, vom Gedichtband bis zu den seltsamen Geschichten, mit drei PDF-Bänden für die Bücher, die nur als Scans existieren."
     ]
    },
    {
     "head": "Zählungen, Gruppierung und Kleingedrucktes",
     "paras": [
      "Dieses Lesebuch enthält 2.342 Einträge: 952 in der Lang-Bibliothek — die 472 der dreizehn einleitenden Bücher, 381 in den neun Bänden der Other Tales und 99 weitere in den drei PDF-Bänden, die diesen Abschnitt abschließen — 744 in den neunzehn Beyond-Lang-Sammlungen und 646 in den fünf Before-Lang-Sammlungen. Diese Zahl ist eine Lesezählung, kein Anspruch über die gedruckten Inhaltsseiten. Im Project Gutenberg Yellow eBook sind vierzehn Erzählungen unter drei Überschriften ohne eigenen Anker für die Überschrift gedruckt. Sie sind hier unter ihren eigenen Titeln getrennt, the Donkey Cabbage, the Wizard King und die Übrigen, damit die Seitenleiste nicht mehr verspricht, als sie öffnen kann.",
      "In den Arabian Nights behalten die sieben Reisen des Sindbad ihre eigenen Einträge, so wie sie gedruckt sind. Zwei Rahmengespräche, ein Vorwort und ein Inhaltsverzeichnis bleiben von der Erzählungszählung ausgeschlossen. Die Texte stammen aus Project Gutenberg eBooks. Umschläge und Titelseiten sind Internet Archive Scans früher Longmans Ausgaben, mit Ausnahme der in ihren eBooks erhaltenen Blue und Red Umschläge. Die italienischen, französischen, deutschen, spanischen und portugiesischen Erzählungen sind die begleitenden Übersetzungen derselben englischen Geschichten, Erzählung für Erzählung."
     ]
    }
   ],
   "timeline": []
  }
 },
 "es": {
  "lang": {
   "head": "Andrew Lang y su época",
   "stand": "Un hombre de letras escocés que trató los cuentos de hadas como lectura seria, en el momento en que el folclore se convirtió en una disciplina y los libros infantiles pasaron a ocupar su propia estantería.",
   "sections": [
    {
     "head": "Una vida en resumen",
     "paras": [
      "Andrew Lang nació en Selkirk el 31 March 1844 y falleció en Banchory el 20 July 1912. Se formó en la University of St Andrews y en el Balliol College de Oxford, tras un año en Glasgow con la Snell exhibition. Obtuvo un first en estudios clásicos en Oxford en 1868 y fue elegido fellow del Merton College, cargo que ocupó hasta 1875.",
      "En 1875 Lang se trasladó a London, se casó con Leonora Blanche Alleyne e inició la doble carrera que le dio fama: periodismo y crítica por un lado, y libros sobre mitología, historia, Homer y cuentos de hadas por otro. Tradujo versiones en prosa de Odyssey en 1879, con S. H. Butcher, y de Iliad en 1883, con Walter Leaf y Ernest Myers. Escribió poesía, novelas, ensayos y una historia de Scotland. Los fairy books son solo la parte más conocida de una producción vastísima."
     ]
    },
    {
     "head": "Los colour books",
     "paras": [
      "The Blue Fairy Book apareció en 1889, publicado por Longmans, Green and Co. Le siguieron once colour books, hasta The Lilac Fairy Book en 1910, y The Arabian Nights Entertainments se publicó en 1898. Cada volumen reunía treinta o más cuentos de muchos países y de muchas recopilaciones anteriores. Fueron editados, traducidos y adaptados para niños de habla inglesa, lo cual es distinto de recogerlos directamente sobre el terreno.",
      "El propio Lang lo reconoció. Sus prefacios atribuyen a su esposa Leonora, ella misma una dotada lingüista, gran parte de la traducción y la adaptación. En el prefacio a The Lilac Fairy Book describe los fairy books como obra casi por entero suya, reservándose él la labor de supervisión. Ese reparto del trabajo era normal en la edición victoriana, y es también la razón por la que los libros se leen con tanta coherencia: una mano editorial, y luego una en formación, mantiene unida toda la colección."
     ]
    },
    {
     "head": "Leonora Blanche Lang",
     "paras": [
      "Leonora Blanche «Nora» Lang, de soltera Alleyne, nació en Clifton, Bristol, el 8 de marzo de 1851, séptima hija y la menor de Charles Thomas Alleyne, cuyas propiedades familiares estaban en Barbados. Se casó con Andrew Lang en Clifton en abril de 1875; el matrimonio le obligó a renunciar a su fellowship del Merton College de Oxford, y la pareja se estableció en Kensington, Londres. No tuvieron hijos. Más tarde pasaron los inviernos en St Andrews por la salud de Andrew, y allí, en el recinto de la catedral, fue enterrada Leonora tras su muerte en Kensington el 10 de julio de 1933.",
      "Fue escritora, editora y traductora, y la colaboradora más cercana del proyecto de los libros de hadas. Los primeros volúmenes se presentaban como libros de Andrew Lang, pero en The Green Fairy Book (1892) él agradeció a «Mrs. Lang» entre los traductores, y en la década de 1890 ella ya dirigía la serie, trabajando con un equipo de mujeres que incluía a May Kendall, Violet Hunt, Alma Alleyne, Eleanor Sellar y May Sellar. En el prefacio de The Lilac Fairy Book (1910) escribió que los libros de hadas habían sido «casi por completo obra de Mrs. Lang, que los ha traducido y adaptado del francés, alemán, portugués, italiano, español, catalán y otras lenguas», y comparó su propio papel con el de Adán en el jardín del Edén: Eva trabajaba, Adán supervisaba.",
      "Además de los doce libros de colores, trabajó en muchos volúmenes complementarios, y libros infantiles posteriores como The Red Book of Heroes (1909) y The Book of Saints and Heroes (1912) aparecieron con el nombre de «Mrs. Lang»; escribió también ensayos, reunidos en Men, Women and Minxes (1912), y tradujo de varias lenguas. Tras la muerte de Andrew aprendió ruso y se carteó con soldados rusos en hospitales y campamentos británicos. La investigación reciente ha recuperado su papel de coautora y editora de la serie, y el elogio de Tolkien a los doce libros de colores como libros «que debemos a Andrew Lang y a su esposa» resume bien su asociación."
     ]
    },
    {
     "head": "El folclore antes de los fairy books",
     "paras": [
      "Lang no inventó el cuento de hadas publicado. Los Grimms habían recopilado cuentos alemanes en el siglo XIX, Perrault ya tenía listas versiones literarias en 1697, y Madame d'Aulnoy y otros escritores franceses habían puesto de moda el género mucho antes. Lo que cambió en vida de Lang fue la idea de que los cuentos eran pruebas. La Folklore Society se fundó en London en 1878, su revista ofreció a los recopiladores un lugar donde publicar variantes, y Lang, su presidente de 1888 a 1892, sostuvo en Custom and Myth y en libros posteriores que un cuento narrado por una abuela en un país podía iluminar una costumbre o una creencia en otro.",
      "Ese marco erudito importa en este sitio porque las menciones de procedencia siguen visibles. Muchos cuentos terminan con una nota entre corchetes que nombra una colección, un traductor o una revista. Los libros también estaban destinados a los niños, y la tensión entre la nota al pie y el cuento junto al fuego forma parte de su carácter."
     ]
    },
    {
     "head": "Ilustraciones, imprenta y una estantería más amplia",
     "paras": [
      "El color de los títulos fue ante todo un recurso de librero, una forma de nombrar una serie creciente en una tienda o en un cuarto de niños. Henry Justice Ford se convirtió en su ilustrador definitorio, y sus láminas en blanco y negro aportan a los libros Brown y Olive de este sitio sus ilustraciones interiores. Otras manos comparten los primeros volúmenes. Las láminas en color, presentes desde el libro Violet en adelante en la serie impresa, pertenecen a los libros físicos y no se reproducen dentro de los cuentos aquí, y este sitio muestra en su lugar escaneos de la cubierta y la portada, con las ilustraciones de texto de Brown y Olive dentro de los cuentos.",
      "La estantería se amplió a medida que crecía. El volumen Blue se apoya en Perrault, los Grimm y Madame d'Aulnoy. Los volúmenes posteriores llegan más lejos: cuentos japoneses en el libro Pink, historias africanas y de nativos americanos en los libros Brown y Orange, y una larga veta húngara y polaca en el libro Yellow. Leídos en orden, los trece libros de colores pasan del canon infantil europeo a una colección mundial, contada con la misma voz serena. Junto a ellos están doce volúmenes complementarios, desde The Blue Poetry Book de 1891 hasta The Strange Story Book de 1913, tres de ellos conservados solo como escaneos originales: juntos forman la biblioteca Lang, los veinticinco libros de las series de colores y complementaria, ampliando la estantería con poesía, historias verdaderas, historias de animales, romances y relatos de héroes. La sección Beyond Lang añade otras diecinueve colecciones de dominio público y 744 cuentos, con su propia barra lateral y el mismo lector en seis lenguas."
     ]
    },
    {
     "head": "Después de Lang",
     "paras": [
      "Lang murió en 1912, después del último libro de color. Sus libros de hadas siguieron en circulación, en reimpresiones y en el recuerdo de lectores que no tenían idea de cuánto trabajo editorial había detrás de la página pulida. En 1939 J. R. R. Tolkien pronunció la Andrew Lang Lecture en St Andrews, la conferencia que se convirtió en On Fairy-Stories. El honor es una justa medida del cambio: cuentos que Lang había defendido como dignos de atención seria se habían convertido en un tema digno de una conferencia."
     ]
    }
   ],
   "timeline": [
    [
     "1844",
     "Nace en Selkirk",
     "Andrew Lang nace el 31 de marzo, el mayor de ocho hermanos, y crece en los Scottish Borders, cerca del país de baladas al que regresarían sus historias posteriores."
    ],
    [
     "1868",
     "Oxford y Merton",
     "Lang obtiene la máxima calificación en estudios clásicos en Oxford y se convierte en fellow del Merton College. Mantiene el puesto hasta 1875."
    ],
    [
     "1875",
     "Londres",
     "Lang deja Oxford, se instala en Londres y se casa con Leonora Blanche Alleyne. El periodismo, la crítica y la traducción se suceden rápidamente."
    ],
    [
     "1879",
     "Homero en prosa",
     "Se publica la Odisea en prosa, traducida junto a S. H. Butcher. En 1883 le sigue una Ilíada en prosa con Walter Leaf y Ernest Myers."
    ],
    [
     "1884",
     "Custom and Myth",
     "Lang expone su argumento comparativo sobre el mito y la costumbre, la base erudita sobre la que más tarde se sostendrían los libros de hadas."
    ],
    [
     "1888",
     "Presidente de la Folklore Society",
     "Lang ejerce como presidente de la Folklore Society, fundada diez años antes. Su propio cuento de hadas The Gold of Fairnilee aparece el mismo año."
    ],
    [
     "1889",
     "The Blue Fairy Book",
     "El primer libro de colores lo publica Longmans, Green and Co. Se convierte en el modelo para once sucesores."
    ],
    [
     "1898",
     "The Arabian Nights Entertainments",
     "Aparece la selección de Lang de las Nights, con un prefacio que insiste en que los cuentos se contaban para adultos, no solo para niños."
    ],
    [
     "1910",
     "The Lilac Fairy Book",
     "El duodécimo y último libro de colores cierra la serie. El mismo año aparece The World of Homer, un libro que Lang llevaba décadas preparando por partes."
    ],
    [
     "1912",
     "Muerte",
     "Andrew Lang muere en Banchory el 20 de julio de 1912. Leonora Lang le sobrevive más de veinte años y mantiene sus libros ante el público."
    ]
   ]
  },
  "guide": {
   "head": "Guía de lectura",
   "stand": "Una barra lateral, una columna de lectura, seis idiomas. Todo en el sitio parte de esa disposición.",
   "sections": [
    {
     "head": "Encontrar un cuento",
     "paras": [
      "La barra lateral enumera los veinticinco libros de Lang; la sección Beyond Lang tiene su propia barra lateral con sus diecinueve colecciones. Abre un libro y todos sus cuentos aparecen en orden, numerados tal como figuran en el libro. Haz clic en un título y el cuento se abrirá en la zona a la derecha de la barra lateral. En el móvil, la barra lateral se convierte en un panel desplegable: usa el botón Contenido, arriba a la izquierda, que se cierra solo cuando eliges un cuento.",
      "El cuadro de búsqueda situado encima de la lista busca a la vez en los títulos de los cuentos y en los títulos de los libros en los seis idiomas. Busca Cenerentola o Cinderella y responderá el mismo cuento. Los acentos no importan, así que Perche encuentra Perché."
     ],
     "list": [
      "Página del libro: la portada, el año y el índice completo con el número de palabras.",
      "Enlaces de los cuentos: cada título salta directamente a su página de lectura.",
      "Año y número de cuentos en la barra lateral: se muestran junto a cada libro para que el repaso de la estantería siga siendo rápido."
     ]
    },
    {
     "head": "Las pestañas de idioma",
     "paras": [
      "En la parte superior de cada cuento hay seis pestañas: English, Italiano, Français, Deutsch, Español y Português. Cambian el cuento que estás leyendo y también cambian el idioma del sitio que lo rodea. Los otros idiomas nunca quedan ocultos por mucho tiempo: el índice del libro y la barra lateral muestran el título emparejado, para que puedas comparar Cinderella con Cenerentola, o la piccola scarpetta di vetro antes de pasar al otro lado.",
      "Los párrafos, los versos, las notas y los pies de ilustración avanzan juntos. Si el cuento en inglés tiene una línea de fuente al final, cada cuento traducido tiene la misma línea en su idioma. El texto de lectura en sí es el mismo cuento en los seis idiomas, alineado historia por historia entre las seis colecciones."
     ]
    },
    {
     "head": "Controles de lectura",
     "paras": [
      "Los botones A menos y A más cambian el tamaño del texto de lectura en cuatro pasos. La elección se recuerda en este dispositivo. Una fina línea verde en la parte superior del lector muestra en qué punto del cuento te encuentras, y se desplaza a medida que avanzas.",
      "Al pie de cada cuento, Previous y Next te llevan por el libro en orden. El botón central vuelve al índice del libro. Las historias lo bastante largas como para necesitar una pausa no necesitan guardarse: tu lugar es simplemente donde te detienes, y la barra lateral muestra siempre qué cuento está abierto."
     ]
    },
    {
     "head": "Imágenes y notas",
     "paras": [
      "Cada página de libro muestra su portada. Dentro de los cuentos, the Brown and Olive books incluyen las ilustraciones de Henry J. Ford publicadas con esos textos, cada una con su pie impreso. Haga clic o toque una imagen para verla en grande y ciérrela con el botón Close o con la tecla Escape.",
      "Las notas a pie de página dentro de un cuento son enlaces: el número pequeño del texto le lleva a la nota al pie del cuento. Las líneas entre corchetes al final de un cuento indican la colección o la revista de la que se tomó o adaptó la historia. Los interludios en verso conservan sus saltos de línea y su sangría, tal como se imprimieron."
     ]
    },
    {
     "head": "Cinco formas de recorrer la estantería",
     "paras": [
      "No hay un orden obligatorio. Cinco rutas cubren la mayoría de los estados de ánimo:"
     ],
     "list": [
      "En orden, por año de publicación, desde el Blue book de 1889 hasta el Lilac book de 1910, con el Arabian Nights de 1898 en su lugar correspondiente entre Pink y Grey.",
      "Primero el canon infantil: Little Red Riding Hood, Cinderella, Beauty and the Beast y sus vecinos en el Blue book.",
      "El relato marco íntegro: comience con la introducción a The Arabian Nights y continúe con the Merchant and the Genio, the fisherman, Sindbad's voyages y los cuentos anidados unos dentro de otros.",
      "Por último, la pareja ilustrada: the Brown and Olive books, donde las imágenes de Ford aparecen dentro de las historias y la lectura se ralentiza.",
      "La estantería ampliada: los doce Other Tales, desde el libro de poesía hasta las historias extrañas, con tres volúmenes PDF para los libros que solo existen como escaneos."
     ]
    },
    {
     "head": "Recuentos, agrupación y letra pequeña",
     "paras": [
      "Este lector contiene 2.342 entradas: 952 en la biblioteca Lang — las 472 de los trece libros iniciales, 381 en los nueve volúmenes de Other Tales y 99 más en los tres volúmenes en PDF que cierran esta sección — 744 en las diecinueve colecciones Beyond Lang y 646 en las cinco colecciones Before Lang. Esa cifra es un recuento de lectura, no una afirmación sobre los índices impresos. En el eBook Yellow de Project Gutenberg, catorce cuentos aparecen impresos bajo tres encabezamientos sin ancla separada para el encabezamiento. Aquí se separan bajo sus propios títulos, Donkey Cabbage, Wizard King y los demás, para que el menú lateral no prometa más de lo que puede abrir.",
      "En Arabian Nights, los siete viajes de Sindbad conservan sus propias entradas, tal como aparecen impresos. Dos discusiones del marco, un prefacio y un índice de contenidos quedan fuera del recuento de cuentos. Los textos proceden de los eBooks de Project Gutenberg. Las cubiertas y portadas son escaneos de Internet Archive de las primeras ediciones de Longmans, excepto las cubiertas Blue y Red conservadas en sus eBooks. Los cuentos italianos, franceses, alemanes, españoles y portugueses son las traducciones complementarias de las mismas historias inglesas, cuento por cuento."
     ]
    }
   ],
   "timeline": []
  }
 },
 "pt": {
  "lang": {
   "head": "Andrew Lang e o seu tempo",
   "stand": "Um homem de letras escocês que tratou os contos de fadas como leitura séria, no momento em que o folclore se tornou uma disciplina e os livros infantis passaram a constituir uma prateleira própria.",
   "sections": [
    {
     "head": "Uma vida em resumo",
     "paras": [
      "Andrew Lang nasceu em Selkirk a 31 de março de 1844 e morreu em Banchory a 20 de julho de 1912. Estudou na University of St Andrews e no Balliol College, em Oxford, após um ano em Glasgow com a Snell exhibition. Obteve a classificação máxima em estudos clássicos em Oxford em 1868 e tornou-se fellow do Merton College, cargo que ocupou até 1875.",
      "Em 1875 Lang mudou-se para Londres, casou com Leonora Blanche Alleyne e iniciou a dupla carreira que o celebrizou: jornalismo e crítica de um lado, e livros sobre mitologia, história, Homero e contos de fadas do outro. Traduziu versões em prosa da Odyssey em 1879, com S. H. Butcher, e da Iliad em 1883, com Walter Leaf e Ernest Myers. Escreveu poesia, romances, ensaios e uma história da Escócia. Os livros de fadas são apenas a parte mais conhecida de uma obra vastíssima."
     ]
    },
    {
     "head": "Os livros a cores",
     "paras": [
      "The Blue Fairy Book surgiu em 1889, publicado por Longmans, Green and Co. Seguiram-se onze livros a cores, a terminar com The Lilac Fairy Book em 1910, e The Arabian Nights Entertainments foi publicado em 1898. Cada volume reunia trinta ou mais contos de muitos países e de muitas coletâneas anteriores. Foram editados, traduzidos e recontados para crianças de língua inglesa, o que é diferente de os recolher em bruto no terreno.",
      "Lang disse-o ele próprio. Os seus prefácios atribuem à sua mulher Leonora, ela própria uma linguista dotada, grande parte da tradução e da adaptação. No prefácio de The Lilac Fairy Book descreve os livros de fadas como quase inteiramente obra dela, cabendo-lhe a si a parte de supervisão. Essa divisão do trabalho era normal na edição vitoriana, e é também por isso que os livros se leem de forma tão consistente: uma mão editorial, e depois uma mão em crescimento, mantém toda a coleção unida."
     ]
    },
    {
     "head": "Leonora Blanche Lang",
     "paras": [
      "Leonora Blanche «Nora» Lang, nascida Alleyne, nasceu em Clifton, Bristol, a 8 de março de 1851, sétima filha e filha mais nova de Charles Thomas Alleyne, cujas propriedades da família ficavam em Barbados. Casou com Andrew Lang em Clifton, em abril de 1875; o casamento obrigou-o a abandonar o seu fellowship do Merton College, em Oxford, e o casal instalou-se em Kensington, Londres. Não tiveram filhos. Mais tarde passaram os invernos em St Andrews, por causa da saúde de Andrew, e foi ali, no recinto da catedral, que Leonora foi sepultada depois de morrer em Kensington a 10 de julho de 1933.",
      "Foi escritora, editora e tradutora, e a mais próxima colaboradora do projeto dos livros de fadas. Os primeiros volumes eram apresentados como livros de Andrew Lang, mas em The Green Fairy Book (1892) ele agradeceu a «Mrs. Lang» entre os tradutores, e nos anos 1890 ela já dirigia a série, trabalhando com uma equipa de mulheres que incluía May Kendall, Violet Hunt, Alma Alleyne, Eleanor Sellar e May Sellar. No prefácio de The Lilac Fairy Book (1910) escreveu que os livros de fadas tinham sido «quase inteiramente obra de Mrs. Lang, que os traduziu e adaptou do francês, alemão, português, italiano, espanhol, catalão e outras línguas», e comparou o seu próprio papel ao de Adão no jardim do Éden: Eva trabalhava, Adão supervisionava.",
      "Além dos doze livros coloridos, trabalhou em muitos volumes companheiros, e livros infantis posteriores como The Red Book of Heroes (1909) e The Book of Saints and Heroes (1912) saíram com o nome de «Mrs. Lang»; escreveu também ensaios, reunidos em Men, Women and Minxes (1912), e traduziu de várias línguas. Depois da morte de Andrew aprendeu russo e correspondeu-se com soldados russos em hospitais e campos britânicos. A investigação recente recuperou o seu papel de coautora e editora da série, e o elogio de Tolkien aos doze livros coloridos como livros «que devemos a Andrew Lang e à sua mulher» resume bem a sua parceria."
     ]
    },
    {
     "head": "O folclore antes dos livros de fadas",
     "paras": [
      "Lang não inventou o conto de fadas publicado. Os Grimms tinham recolhido contos alemães no século XIX, Perrault já tinha versões literárias prontas em 1697, e Madame d'Aulnoy e outros escritores franceses tinham posto a forma na moda muito antes. O que mudou durante a vida de Lang foi a ideia de que os contos eram prova. A Folklore Society foi fundada em Londres em 1878, a sua revista deu aos coletores um lugar para publicarem variantes, e Lang, seu presidente de 1888 a 1892, defendeu em Custom and Myth e em livros posteriores que um conto contado por uma avó num país podia iluminar um costume ou uma crença noutro.",
      "Essa moldura erudita importa neste sítio porque as linhas de origem continuam visíveis. Muitos contos terminam com uma nota entre parênteses retos que nomeia uma coletânea, um tradutor ou uma revista. Os livros eram também para crianças, e a tensão entre a nota de rodapé e a lareira faz parte do seu carácter."
     ]
    },
    {
     "head": "Imagens, impressão e uma estante mais ampla",
     "paras": [
      "A cor nos títulos foi, antes de mais, um artifício de livreiro, uma forma de nomear uma série em crescimento numa loja ou num quarto de crianças. Henry Justice Ford tornou-se o seu ilustrador por excelência, e as suas pranchas a preto e branco dão aos livros Brown e Olive neste sítio as suas ilustrações interiores. Outras mãos partilham os volumes mais antigos. As pranchas a cores, presentes a partir do livro Violet na série impressa, pertencem aos livros físicos e não são aqui reproduzidas dentro dos contos, e este sítio apresenta em seu lugar digitalizações da capa e da folha de rosto, com as ilustrações de texto de Brown e Olive dentro dos contos.",
      "A estante alargou-se à medida que crescia. O volume Blue apoia-se em Perrault, nos Grimms e em Madame d'Aulnoy. Os volumes posteriores vão mais longe: contos japoneses no livro Pink, histórias africanas e nativo-americanas nos livros Brown e Orange, e uma longa veia húngara e polaca no livro Yellow. Lidos por ordem, os treze livros coloridos passam do cânone infantil da Europa para uma coleção mundial, contada na mesma voz serena. Ao lado deles estão doze volumes companheiros, do The Blue Poetry Book de 1891 ao The Strange Story Book de 1913, três deles conservados apenas como digitalizações originais: juntos formam a biblioteca Lang, os vinte e cinco livros das séries colorida e companheira, alargando a estante à poesia, às histórias verdadeiras, às histórias de animais, aos romances e aos contos de heróis. A secção Beyond Lang acrescenta outras dezanove coleções do domínio público e 744 contos, com uma barra lateral própria e o mesmo leitor em seis línguas."
     ]
    },
    {
     "head": "Depois de Lang",
     "paras": [
      "Lang morreu em 1912, depois do último livro a cores. Os seus livros de fadas continuaram a ser publicados, em reimpressões e nas memórias de leitores que não faziam ideia de quanta edição estava por detrás da página fluida. Em 1939, J. R. R. Tolkien proferiu a Andrew Lang Lecture em St Andrews, a conferência que deu origem a On Fairy-Stories. A honra é uma justa medida da mudança: contos que Lang defendera como dignos de atenção séria tinham-se tornado um tema digno de uma conferência."
     ]
    }
   ],
   "timeline": [
    [
     "1844",
     "Nascimento em Selkirk",
     "Andrew Lang nasce a 31 de março, o mais velho de oito filhos, e cresce na Scottish Borders, perto da terra das baladas a que as suas histórias posteriores regressariam."
    ],
    [
     "1868",
     "Oxford e Merton",
     "Lang obtém a classificação máxima em estudos clássicos em Oxford e torna-se fellow do Merton College. Mantém o cargo até 1875."
    ],
    [
     "1875",
     "Londres",
     "Lang deixa Oxford, instala-se em Londres e casa com Leonora Blanche Alleyne. Seguem-se em rápida sucessão o jornalismo, a crítica e a tradução."
    ],
    [
     "1879",
     "Homero em prosa",
     "É publicada a Odisseia em prosa, traduzida com S. H. Butcher. Segue-se em 1883 uma Ilíada em prosa com Walter Leaf e Ernest Myers."
    ],
    [
     "1884",
     "Custom and Myth",
     "Lang expõe o seu argumento comparativo sobre o mito e o costume, o fundamento erudito sobre o qual os livros de contos de fadas viriam mais tarde a assentar."
    ],
    [
     "1888",
     "Presidente da Folklore Society",
     "Lang assume a presidência da Folklore Society, fundada dez anos antes. O seu próprio conto de fadas The Gold of Fairnilee é publicado no mesmo ano."
    ],
    [
     "1889",
     "The Blue Fairy Book",
     "O primeiro livro a cores é publicado pela Longmans, Green and Co. Torna-se o modelo para onze sucessores."
    ],
    [
     "1898",
     "The Arabian Nights Entertainments",
     "A seleção de Lang das Nights é publicada, com um prefácio que insiste em que os contos eram contados para adultos, não apenas para crianças."
    ],
    [
     "1910",
     "The Lilac Fairy Book",
     "O décimo segundo e último livro colorido encerra a série. O mesmo ano traz The World of Homer, um livro que Lang vinha a preparar em partes há décadas."
    ],
    [
     "1912",
     "Morte",
     "Andrew Lang morre em Banchory a 20 de julho de 1912. Leonora Lang sobrevive-lhe mais de vinte anos e mantém os seus livros perante o público."
    ]
   ]
  },
  "guide": {
   "head": "Guia de leitura",
   "stand": "Uma barra lateral, uma coluna de leitura, seis línguas. Tudo no sítio decorre dessa disposição.",
   "sections": [
    {
     "head": "Encontrar um conto",
     "paras": [
      "A barra lateral lista os vinte e cinco livros de Lang; a secção Beyond Lang tem a sua própria barra lateral com as suas dezanove coleções. Abra um livro e todos os contos nele aparecem por ordem, numerados tal como estão no livro. Clique num título e o conto abre-se na área à direita da barra lateral. No telemóvel, a barra lateral torna-se uma gaveta: use o botão Índice no canto superior esquerdo, e fecha-se sozinha depois de escolher um conto.",
      "A caixa de pesquisa acima da lista pesquisa títulos de contos e títulos de livros nas seis línguas ao mesmo tempo. Pesquise por Cenerentola ou Cinderella e o mesmo conto responde. Os acentos não importam, por isso Perche encontra Perché."
     ],
     "list": [
      "Página do livro: a capa, o ano e o índice completo com contagem de palavras.",
      "Ligações dos contos: cada título salta diretamente para a sua página de leitura.",
      "Ano e número de contos na barra lateral: mostrados junto a cada livro para que a vista pela estante continue rápida."
     ]
    },
    {
     "head": "Os separadores de idioma",
     "paras": [
      "No topo de cada conto estão seis separadores: English, Italiano, Français, Deutsch, Español e Português. Eles mudam o conto que está a ler, e também mudam a língua do sítio à volta. As outras línguas nunca ficam escondidas por muito tempo: o índice do livro e a barra lateral mostram o título emparelhado, para que possa comparar Cinderella com Cenerentola, o la piccola scarpetta di vetro antes de passar para o outro lado.",
      "Os parágrafos, os versos, as notas e as legendas das imagens avançam em conjunto. Se o conto em inglês tem uma linha de fonte no fim, cada conto traduzido tem a mesma linha na sua língua. O texto de leitura em si é o mesmo conto nas seis línguas, alinhado história a história entre as seis coleções."
     ]
    },
    {
     "head": "Controlos de leitura",
     "paras": [
      "Os botões A menos e A mais alteram o tamanho do texto de leitura em quatro passos. A escolha é memorizada neste dispositivo. Uma fina linha verde no topo do leitor mostra até onde já leu no conto e desloca-se à medida que percorre a página.",
      "No fim de cada conto, os botões Anterior e Seguinte permitem percorrer o livro por ordem. O botão do meio regressa ao índice do livro. As histórias suficientemente longas para precisar de uma pausa não precisam de ser guardadas: o seu lugar é simplesmente onde parou, e a barra lateral mostra sempre qual o conto que está aberto."
     ]
    },
    {
     "head": "Imagens e notas",
     "paras": [
      "Cada página de livro mostra a sua capa. Dentro dos contos, os livros Brown e Olive trazem as ilustrações de Henry J. Ford impressas com esses textos, cada uma com a sua legenda impressa. Clique ou toque numa imagem para a ver em grande, e feche-a com o botão Close ou a tecla Escape.",
      "As notas de rodapé dentro de um conto são ligações: o número pequeno no texto conduz à nota no rodapé do conto. As linhas entre parênteses retos no fim de um conto indicam a coletânea ou revista de onde a história foi retirada ou adaptada. Os interlúdios em verso mantêm as quebras de linha e a indentação, tal como foram impressos."
     ]
    },
    {
     "head": "Cinco percursos pela estante",
     "paras": [
      "Não há uma ordem obrigatória. Cinco percursos cobrem a maioria dos estados de espírito:"
     ],
     "list": [
      "Por ordem, por ano de publicação, desde o Blue book de 1889 até ao Lilac book de 1910, com o Arabian Nights de 1898 no seu lugar próprio entre Pink e Grey.",
      "Primeiro o cânone da infância: Little Red Riding Hood, Cinderella, Beauty and the Beast e os seus vizinhos no Blue book.",
      "O conto-moldura por inteiro: comece pela introdução de The Arabian Nights, depois siga o Merchant and the Genio, o pescador, as viagens de Sindbad e os contos encaixados uns dentro dos outros.",
      "Por fim, o par ilustrado: os livros Brown e Olive, onde as imagens de Ford estão dentro das histórias e a leitura abranda.",
      "A estante ampliada: os doze Other Tales, do livro de poesia às histórias estranhas, com três volumes PDF para os livros que só existem como digitalizações."
     ]
    },
    {
     "head": "Contagens, agrupamento e letras pequenas",
     "paras": [
      "Este leitor contém 2.342 entradas: 952 na biblioteca Lang — as 472 dos treze livros iniciais, 381 nos nove volumes Other Tales e mais 99 nos três volumes PDF que encerram esta secção — 744 nas dezanove coleções Beyond Lang e 646 nas cinco coleções Before Lang. Esse número é uma contagem de leitura, não uma afirmação sobre as páginas de índice impressas. No eBook Yellow do Project Gutenberg, catorze contos surgem impressos sob três títulos sem âncora separada para o título. Estão aqui separados sob os seus próprios títulos, the Donkey Cabbage, the Wizard King e os restantes, para que a barra lateral não prometa mais do que consegue abrir.",
      "Em Arabian Nights, as sete viagens de Sindbad mantêm as suas próprias entradas, tal como estão impressas. Duas discussões de enquadramento, um prefácio e uma lista de conteúdos ficam fora da contagem dos contos. Os textos provêm dos eBooks do Project Gutenberg. As capas e as folhas de rosto são digitalizações do Internet Archive de edições antigas da Longmans, exceto as capas Blue e Red preservadas nos seus eBooks. Os contos italianos, franceses, alemães, espanhóis e portugueses são as traduções companheiras das mesmas histórias inglesas, conto por conto."
     ]
    }
   ],
   "timeline": []
  }
 }
};

  function renderEssay(kind) {
    var doc = ESSAYS[state.lang][kind];
    var html = '<div class="page-essay"><section class="opens"><h1>' + esc(doc.head) + '</h1>'
      + '<p class="standfirst" style="margin-top:1rem;max-width:24ch">' + esc(doc.stand) + '</p>';
    if (kind === "lang") {
      html += '<figure class="essay-hero-figure"><img src="assets/images/lang/andrew-leonora-reimagined.jpg" width="1344" height="756" alt="' + esc(t("langPhotoAlt")) + '" decoding="async"><figcaption>' + esc(t("langPhotoCaption")) + '</figcaption></figure>';
    }
    html += '</section>';
    doc.sections.forEach(function (sec, i) {
      html += '<section class="essay-body" style="margin-top:2.5rem"><h2>' + esc(sec.head) + '</h2>';
      (sec.paras || []).forEach(function (p) { html += '<p>' + esc(p) + '</p>'; });
      if (sec.list && sec.list.length) {
        html += '<ul>';
        sec.list.forEach(function (item) { html += '<li>' + esc(item) + '</li>'; });
        html += '</ul>';
      }
      html += '</section>';
      if (kind === "lang" && i === 1 && doc.timeline && doc.timeline.length) {
        html += '<section class="timeline" aria-label="' + esc(doc.head) + '">';
        doc.timeline.forEach(function (row) {
          html += '<div class="timeline-row"><div class="timeline-year">' + esc(row[0]) + '</div><div class="timeline-text"><strong>' + esc(row[1]) + '</strong><span>' + esc(row[2]) + '</span></div></div>';
        });
        html += '</section>';
      }
    });
    html += footerNote() + '</div>';
    view.innerHTML = html;
  }

  function updateProgress() {
    var bar = document.getElementById("progressBar");
    if (!bar || !viewer) return;
    var max = viewer.scrollHeight - viewer.clientHeight;
    var ratio = max > 0 ? Math.min(1, Math.max(0, viewer.scrollTop / max)) : 0;
    bar.style.transform = "scaleX(" + ratio + ")";
  }

  var SEO_BASE = "https://lang-folktale-library.vigliafg.workers.dev/";
  var SEO_OG_LOCALES = { en: "en_US", it: "it_IT", fr: "fr_FR", de: "de_DE", es: "es_ES", pt: "pt_PT" };
  var SEO_LANG_NAMES = { en: "English", it: "Italiano", fr: "Français", de: "Deutsch", es: "Español", pt: "Português" };
  function seoTrim(text, max) {
    var t = String(text == null ? "" : text).replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
    if (t.length <= max) return t;
    return t.slice(0, max - 1).replace(/\s+\S*$/, "") + "…";
  }
  function seoKindForRoute(route) {
    if (!route || route.name === "home") return { kind: "home", id: null };
    if (route.name === "presentation") return { kind: "presentation", id: null };
    if (route.name === "before") return { kind: "before", id: null };
    if (route.name === "beyond") return { kind: "beyond", id: null };
    if (route.name === "guide") return { kind: "guide", id: null };
    if (route.name === "lang") return { kind: "lang", id: null };
    if (route.name === "book" || route.name === "read") return { kind: "book", id: route.bid };
    return null;
  }
  function seoPrefix(lang) { return lang === "en" ? "" : lang + "/"; }
  function seoStaticUrl(lang, kind, id) {
    var p = SEO_BASE + seoPrefix(lang);
    if (kind === "home") return p;
    if (kind === "book") return p + "book/" + encodeURIComponent(id) + "/";
    return p + kind + "/";
  }
  function seoDescriptionForRoute(route) {
    var lc = state.lang;
    var r = STR[lc] || STR.en;
    if (!route) return r.homeStand || "";
    if (route.name === "home") return r.homeStand || r.docSub || "";
    if (route.name === "before") return r.beforeStand || r.beforeText || "";
    if (route.name === "beyond") return r.beyondStand || r.beyondText || "";
    if (route.name === "presentation") {
      var pres = window.TALES_PRESENTATION && (window.TALES_PRESENTATION[lc] || window.TALES_PRESENTATION.en);
      return pres ? seoTrim(pres.thesis, 190) : t("navPresentation");
    }
    if (route.name === "guide" || route.name === "lang") {
      var doc = ESSAYS[lc] && ESSAYS[lc][route.name];
      return doc ? (doc.stand || doc.head) : t(route.name === "guide" ? "navGuide" : "navLang");
    }
    if (route.name === "book" || route.name === "read") {
      var book = bookById(route.bid);
      if (!book) return r.homeStand || "";
      if (route.name === "read") {
        var story = null;
        book.stories.forEach(function (s) { if (s.slug === route.slug) story = s; });
        var stitle = story ? storyTitle(story) : bookTitle(book);
        return stitle + " · " + bookTitle(book) + " — " + t("brand");
      }
      return bookTitle(book) + " (" + book.year + ") — " + book.storyCount + " " + countWord(book) + " · " + t("brand");
    }
    if (route.name === "search") return t("searchHead") + " — " + t("brand");
    if (route.name === "summaries") return t("summariesStand") || t("summariesHead");
    return t("brand");
  }
  function seoSetMeta(attr, key, content) {
    var sel = "meta[" + attr + "=\"" + key.replace(/"/g, '\\"') + "\"]";
    var el = document.head.querySelector(sel);
    if (!el) {
      el = document.createElement("meta");
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content || "");
  }
  function seoSetCanonical(href) {
    var el = document.head.querySelector('link[rel="canonical"]');
    if (!el) {
      el = document.createElement("link");
      el.setAttribute("rel", "canonical");
      document.head.appendChild(el);
    }
    el.setAttribute("href", href);
  }
  function seoUpdateHreflang(kindInfo) {
    var links = document.head.querySelectorAll('link[rel="alternate"][hreflang]');
    if (!links.length) return;
    var info = kindInfo || { kind: "home", id: null };
    links.forEach(function (link) {
      var hl = link.getAttribute("hreflang");
      var target = hl === "x-default" ? "en" : hl;
      if (LANGS.indexOf(target) === -1) return;
      link.setAttribute("href", seoStaticUrl(target, info.kind, info.id));
      link.setAttribute("data-seo-hreflang", hl);
    });
  }
  function seoRouteJsonLd(route, kindInfo, canonical, desc) {
    var lc = state.lang;
    var orgRef = { "@id": SEO_BASE + "#organization" };
    var siteRef = { "@id": SEO_BASE + "#website" };
    var script = document.getElementById("routeJsonLd");
    if (route.name === "search" || route.name === "notfound") {
      if (script) script.remove();
      return;
    }
    var graph = null;
    if (route.name === "home") {
      graph = {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "CollectionPage",
            "@id": canonical + "#webpage",
            "url": canonical,
            "name": document.title,
            "description": desc,
            "inLanguage": lc,
            "isPartOf": siteRef,
            "about": { "@id": SEO_BASE + "#dataset" }
          },
          {
            "@type": "ItemList",
            "@id": canonical + "#books",
            "name": (STR[lc] || STR.en).navHome,
            "numberOfItems": sortedBooks().length,
            "itemListElement": sortedBooks().map(function (book, idx) {
              return { "@type": "ListItem", "position": idx + 1, "name": bookTitle(book), "url": seoStaticUrl(lc, "book", book.id) };
            })
          }
        ]
      };
    } else if (kindInfo && kindInfo.kind === "presentation") {
      graph = {
        "@context": "https://schema.org",
        "@type": "Article",
        "@id": canonical + "#article",
        "headline": document.title,
        "description": desc,
        "inLanguage": lc,
        "author": orgRef,
        "publisher": orgRef,
        "mainEntityOfPage": { "@type": "WebPage", "@id": canonical },
        "isPartOf": siteRef,
        "about": [
          { "@type": "Thing", "name": "Folktales" },
          { "@type": "Thing", "name": "Literary fairy tale" },
          { "@type": "Person", "name": "Vladimir Propp" },
          { "@type": "Person", "name": "Carl Gustav Jung" },
          { "@type": "Person", "name": "Algirdas Julien Greimas" }
        ]
      };
    } else if (kindInfo && kindInfo.kind === "book") {
      var book = bookById(kindInfo.id);
      if (book) {
        graph = {
          "@context": "https://schema.org",
          "@type": "Book",
          "@id": canonical + "#book",
          "name": bookTitle(book),
          "alternateName": LANGS.filter(function (l) { return l !== lc; }).map(function (l) { return (book.title && (book.title[l] || book.title.en)) || book.id; }),
          "inLanguage": lc,
          "url": canonical,
          "description": desc,
          "image": /\.svg$/i.test(book.cover) ? SEO_BASE + "assets/images/lang/andrew-leonora-reimagined.jpg" : SEO_BASE + book.cover,
          "datePublished": String(book.year),
          "bookFormat": "https://schema.org/EBook",
          "isAccessibleForFree": true,
          "publisher": orgRef,
          "isPartOf": { "@id": siteRef }
        };
      }
    } else if (kindInfo && (kindInfo.kind === "before" || kindInfo.kind === "beyond")) {
      var books = sectionBooks(kindInfo.kind);
      graph = {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "CollectionPage",
            "@id": canonical + "#webpage",
            "url": canonical,
            "name": document.title,
            "description": desc,
            "inLanguage": lc,
            "isPartOf": siteRef,
            "about": { "@id": SEO_BASE + "#dataset" }
          },
          {
            "@type": "ItemList",
            "@id": canonical + "#books",
            "numberOfItems": books.length,
            "itemListElement": books.map(function (b, idx) {
              return { "@type": "ListItem", "position": idx + 1, "name": bookTitle(b), "url": seoStaticUrl(lc, "book", b.id) };
            })
          }
        ]
      };
    } else if (kindInfo && (kindInfo.kind === "guide" || kindInfo.kind === "lang")) {
      graph = {
        "@context": "https://schema.org",
        "@type": "Article",
        "@id": canonical + "#article",
        "headline": document.title,
        "description": desc,
        "inLanguage": lc,
        "author": orgRef,
        "publisher": orgRef,
        "mainEntityOfPage": { "@type": "WebPage", "@id": canonical },
        "isPartOf": siteRef
      };
    } else if (route.name === "read") {
      graph = {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "@id": canonical + "#reader",
        "url": canonical,
        "name": document.title,
        "description": desc,
        "inLanguage": lc,
        "isPartOf": siteRef
      };
    }
    if (!graph) { if (script) script.remove(); return; }
    if (!script) {
      script = document.createElement("script");
      script.type = "application/ld+json";
      script.id = "routeJsonLd";
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(graph).replace(/</g, "\\u003c");
  }
  function updateSeo() {
    if (!document.head) return;
    var route = state.route || { name: "home" };
    var lc = state.lang;
    var kindInfo = seoKindForRoute(route);
    var canonical = kindInfo ? seoStaticUrl(lc, kindInfo.kind, kindInfo.id) : seoStaticUrl(lc, "home", null);
    var desc = seoDescriptionForRoute(route);
    var image = SEO_BASE + "assets/images/lang/andrew-leonora-reimagined.jpg";
    var imageAlt = (STR[lc] && STR[lc].langPhotoAlt) || "The Lang Folktale Library";
    if (kindInfo && kindInfo.kind === "book") {
      var b = bookById(kindInfo.id);
      if (b) {
        image = /\.svg$/i.test(b.cover) ? SEO_BASE + "assets/images/lang/andrew-leonora-reimagined.jpg" : SEO_BASE + b.cover;
        imageAlt = (STR[lc].coverHead || "Cover") + ": " + bookTitle(b);
      }
    }
    var noindex = route.name === "search" || route.name === "notfound";
    seoSetMeta("name", "robots", noindex ? "noindex,follow" : "index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1");
    seoSetMeta("name", "description", desc);
    seoSetMeta("property", "og:type", (route.name === "presentation" || route.name === "guide" || route.name === "lang" || route.name === "book") ? "article" : "website");
    seoSetMeta("property", "og:title", document.title);
    seoSetMeta("property", "og:description", desc);
    seoSetMeta("property", "og:url", canonical);
    seoSetMeta("property", "og:image", image);
    seoSetMeta("property", "og:image:alt", imageAlt);
    seoSetMeta("property", "og:locale", SEO_OG_LOCALES[lc] || "en_US");
    seoSetMeta("name", "twitter:card", "summary_large_image");
    seoSetMeta("name", "twitter:title", document.title);
    seoSetMeta("name", "twitter:description", desc);
    seoSetMeta("name", "twitter:image", image);
    seoSetMeta("name", "twitter:image:alt", imageAlt);
    seoSetCanonical(canonical);
    seoUpdateHreflang(kindInfo);
    seoRouteJsonLd(route, kindInfo, canonical, desc);
  }

  function documentTitleForRoute(route) {
    var brand = t("brand");
    if (!route) return brand;
    if (route.name === "home") {
      return brand + " — " + t("homeHead").replace(/\.$/, "") + " · " + (t("docSub") || "");
    }
    if (route.name === "book") {
      var book = bookById(route.bid);
      return (book ? bookTitle(book) + " (" + book.year + ") · " : "") + brand;
    }
    if (route.name === "read") {
      var readBook = bookById(route.bid);
      var readStory = null;
      if (readBook) readBook.stories.forEach(function (s) { if (s.slug === route.slug) readStory = s; });
      return (readStory ? storyTitle(readStory) + " · " : "") + (readBook ? bookTitle(readBook) + " · " : "") + brand;
    }
    if (route.name === "search") return t("searchHead") + " · " + brand;
    if (route.name === "summaries") return t("summariesHead") + " · " + brand;
    if (route.name === "beyond") return t("beyondHead") + " · " + brand;
    if (route.name === "before") return t("beforeHead") + " · " + brand;
    if (route.name === "presentation") {
      var pd = window.TALES_PRESENTATION && (window.TALES_PRESENTATION[state.lang] || window.TALES_PRESENTATION.en);
      return (pd && pd.title ? pd.title + " · " : "") + brand;
    }
    if (route.name === "lang") {
      var langDoc = ESSAYS[state.lang] && ESSAYS[state.lang].lang;
      return (langDoc && langDoc.head ? langDoc.head : t("navLang")) + " · " + brand;
    }
    if (route.name === "guide") {
      var guideDoc = ESSAYS[state.lang] && ESSAYS[state.lang].guide;
      return (guideDoc && guideDoc.head ? guideDoc.head : t("navGuide")) + " · " + brand;
    }
    if (route.name === "notfound") return t("notFound") + " · " + brand;
    return brand + ". " + (STR[state.lang].docSub || STR.en.docSub || "");
  }

  function renderRoute(opts) {
    opts = opts || {};
    state.showOriginal = false;
    state.route = parseRoute();
    disconnectPresentationSpy();
    if (view) view.classList.remove("is-route-entering");
    document.title = documentTitleForRoute(state.route);
    if (state.route.name === "book" || state.route.name === "read") state.expandedBook = state.route.bid;
    setCurrentNav();
    renderSidebar();
    document.querySelectorAll("[role=\"tab\"][data-lang-choice]").forEach(function (btn) {
      var sel = btn.getAttribute("data-lang-choice") === state.lang;
      btn.setAttribute("aria-selected", sel ? "true" : "false");
      btn.setAttribute("tabindex", sel ? "0" : "-1");
    });
    var r = state.route;
    if (r.name === "home") renderHome();
    else if (r.name === "beyond") renderBeyond();
    else if (r.name === "before") renderBefore();
    else if (r.name === "presentation") renderPresentation();
    else if (r.name === "book") renderBook(r.bid);
    else if (r.name === "read") renderReader(r.bid, r.slug);
    else if (r.name === "lang") renderEssay("lang");
    else if (r.name === "guide") renderEssay("guide");
    else if (r.name === "summaries") renderSummaries();
    else if (r.name === "search") renderSearchPage(r);
    else renderNotFound();
    if (typeof opts.keepScroll === "number") {
      viewer.scrollTop = opts.keepScroll;
    } else {
      viewer.scrollTop = 0;
    }
    updateProgress();
    updateSeo();
    if (state.route.name === "presentation") initPresentationSpy();
    if (opts.navigated) animateRouteEntrance();
    if (isMobileSidebar()) closeSidebar({ restoreFocus: false });
    if (opts.navigated) {
      var heading = view.querySelector("h1");
      if (heading) {
        heading.setAttribute("tabindex", "-1");
        heading.focus({ preventScroll: true });
      }
    }
  }

  function applyFontSize() {
    document.documentElement.style.setProperty("--reader-size", FONT_SIZES[state.fontStep]);
    try { window.localStorage.setItem("tales-font", String(state.fontStep)); } catch (e) { /* ignore */ }
    document.querySelectorAll("[data-font-step]").forEach(function (btn) {
      var step = parseInt(btn.getAttribute("data-font-step"), 10);
      var next = state.fontStep + step;
      btn.disabled = next < 0 || next >= FONT_SIZES.length;
    });
  }

  function finishLightboxClose() {
    lightbox.hidden = true;
    lightbox.classList.remove("is-open", "is-closing");
    lightboxImg.src = "";
    setInert(".topbar, .app-shell, .skip-link", false);
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  }
  function openLightbox(img) {
    if (lightboxCloseTimer) {
      clearTimeout(lightboxCloseTimer);
      lightboxCloseTimer = null;
    }
    lastFocus = img.closest("a.fig-zoom") || document.activeElement;
    var src = img.getAttribute("src") || "";
    lightboxImg.src = src;
    lightboxImg.alt = img.getAttribute("alt") || "";
    var figure = img.closest("figure");
    var cap = figure ? figure.querySelector("figcaption") : null;
    lightboxCaption.textContent = cap ? cap.textContent.trim() : (img.getAttribute("alt") || "");
    lightbox.classList.remove("is-closing");
    lightbox.hidden = false;
    lightbox.classList.add("is-open");
    setInert(".topbar, .app-shell, .skip-link", true);
    var closeBtn = lightbox.querySelector(".lightbox-close");
    if (closeBtn) {
      closeBtn.focus();
      requestAnimationFrame(function () { closeBtn.focus(); });
    }
  }
  function closeLightbox() {
    if (lightbox.hidden || lightbox.classList.contains("is-closing")) return;
    if (prefersReducedMotion()) {
      finishLightboxClose();
      return;
    }
    lightbox.classList.remove("is-open");
    lightbox.classList.add("is-closing");
    lightboxCloseTimer = window.setTimeout(function () {
      lightboxCloseTimer = null;
      finishLightboxClose();
    }, 220);
  }

  function initEvents() {
    window.addEventListener("hashchange", function () { renderRoute({ navigated: true }); });
    document.addEventListener("click", function (event) {
      var bgBtn = event.target.closest("[data-bg-choice]");
      if (bgBtn) { applyBg(bgBtn.getAttribute("data-bg-choice")); return; }
      var origBtn = event.target.closest("[data-original-toggle]");
      if (origBtn) {
        if (state.route.name !== "read" || !state.route.bid || !state.route.slug) return;
        var ob = bookById(state.route.bid);
        var os = null;
        if (ob) ob.stories.forEach(function (x) { if (x.slug === state.route.slug) os = x; });
        if (!ob || !os || !ob.sourceLang) return;
        state.showOriginal = !state.showOriginal;
        var useOrig = state.showOriginal;
        fillReaderPanel(ob, os, useOrig ? ob.sourceLang : state.lang, useOrig).catch(function () {
          state.showOriginal = false;
          fillReaderPanel(ob, os, state.lang, false);
        });
        return;
      }
      var langBtn = event.target.closest("[data-lang-choice]");
      if (langBtn) {
        event.preventDefault();
        var isReaderTab = langBtn.getAttribute("role") === "tab";
        setLang(langBtn.getAttribute("data-lang-choice"), true);
        if (isReaderTab) {
          var nt = document.getElementById("tab-" + state.lang);
          if (nt) nt.focus();
        }
        return;
      }
      if (event.target.closest("[data-close-sidebar]")) {
        closeSidebar();
        return;
      }
      var presJump = event.target.closest("[data-pres-jump]");
      if (presJump) {
        event.preventDefault();
        var pid = presJump.getAttribute("data-pres-jump");
        var ptarget = document.getElementById("pres-" + pid);
        if (isMobileSidebar()) closeSidebar({ restoreFocus: false });
        if (ptarget) {
          ptarget.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
          ptarget.setAttribute("tabindex", "-1");
          ptarget.focus({ preventScroll: true });
          setPresentationActive(pid);
        }
        return;
      }
      var sidebarLink = event.target.closest("#sidebarBooks a");
      if (sidebarLink && isMobileSidebar() && document.body.classList.contains("sidebar-open")) {
        var linkHref = sidebarLink.getAttribute("href") || "";
        var willNavigate = linkHref.indexOf("#/") === 0 && linkHref !== window.location.hash;
        closeSidebar({ restoreFocus: !willNavigate });
        return;
      }
      var toggle = event.target.closest("[data-book-toggle]");
      if (toggle) {
        var bid = toggle.getAttribute("data-book-toggle");
        state.expandedBook = state.expandedBook === bid ? null : bid;
        renderSidebar();
        var again = document.querySelector('[data-book-toggle="' + bid + '"]');
        if (again) again.focus();
        return;
      }
      var ageBtn = event.target.closest("[data-book-band]");
      if (ageBtn) {
        var bandVal = ageBtn.getAttribute("data-book-band");
        var rows = view.querySelectorAll(".contents-row[data-guide-band]");
        if (!rows.length) return;
        var active = bandVal !== "all" && ageBtn.getAttribute("aria-pressed") === "true";
        var nextBand = (bandVal === "all" || active) ? "all" : bandVal;
        rows.forEach(function (r) {
          r.hidden = nextBand !== "all" && r.getAttribute("data-guide-band") !== nextBand;
        });
        view.querySelectorAll(".age-cell").forEach(function (b) {
          b.setAttribute("aria-pressed", nextBand !== "all" && b.getAttribute("data-book-band") === nextBand ? "true" : "false");
        });
        var filterBar = document.getElementById("bookFilterBar");
        if (filterBar) {
          if (nextBand === "all") { filterBar.hidden = true; filterBar.innerHTML = ""; }
          else {
            var bandText = bandParts(nextBand);
            filterBar.hidden = false;
            filterBar.innerHTML = '<span>' + esc(bandText.code + ' ' + bandText.age + ' ' + bandText.desc) + '</span> <button type="button" class="age-reset" data-book-band="all">' + esc(t("guidanceAllBands")) + '</button>';
          }
        }
        if (bandVal !== "all") {
          var contentsSection = document.getElementById("bookContents");
          if (contentsSection) contentsSection.scrollIntoView({ block: "start" });
        }
        return;
      }
      var fontBtn = event.target.closest("[data-font-step]");
      if (fontBtn && !fontBtn.disabled) {
        state.fontStep += parseInt(fontBtn.getAttribute("data-font-step"), 10);
        state.fontStep = Math.max(0, Math.min(FONT_SIZES.length - 1, state.fontStep));
        applyFontSize();
        return;
      }
      if (event.target.closest("#pageSearchClear")) {
        state.search.q = "";
        resetSearchFilters();
        var pi = document.getElementById("pageSearch");
        if (pi) { pi.value = ""; pi.focus(); }
        syncSearchUrl();
        renderPageSearch();
        return;
      }
      var chip = event.target.closest("[data-search-chip]");
      if (chip) {
        resetSearchFilters();
        var ci = document.getElementById("pageSearch");
        if (ci) {
          ci.value = chip.getAttribute("data-search-chip");
          state.search.q = ci.value;
          syncSearchUrl();
          loadAux().then(renderPageSearch);
          ci.focus();
        } else {
          goToSearch(chip.getAttribute("data-search-chip"));
        }
        return;
      }
      var sugg = event.target.closest("[data-search-suggest]");
      if (sugg) {
        var si = document.getElementById("pageSearch");
        if (si) {
          si.value = sugg.getAttribute("data-search-suggest");
          state.search.q = si.value;
          syncSearchUrl();
          loadAux().then(renderPageSearch);
          si.focus();
        }
        return;
      }
      if (event.target.closest("[data-clear-filters]")) {
        resetSearchFilters();
        renderPageSearch();
        return;
      }
      var result = event.target.closest("[data-result-book]");
      if (result) {
        var rbid = result.getAttribute("data-result-book");
        var rslug = result.getAttribute("data-result-slug");
        var rbook = bookById(rbid);
        if (rbook && rbook.pdf) {
          var rstory = null;
          rbook.stories.forEach(function (st) { if (st.slug === rslug) rstory = st; });
          window.open(rbook.pdf + (rstory ? "#page=" + rstory.pdfPage : ""), "_blank", "noopener");
        } else {
          window.location.hash = "#/read/" + encodeURIComponent(rbid) + "/" + encodeURIComponent(rslug);
        }
        if (isMobileSidebar()) closeSidebar({ restoreFocus: false });
        return;
      }
      var archiveMore = event.target.closest("#archiveMore");
      if (archiveMore) {
        state.archive.limit = (state.archive.limit || ARCHIVE_PAGE) + ARCHIVE_PAGE;
        updateArchiveGrid();
        return;
      }
      if (event.target.closest("[data-retry]")) { renderRoute(); return; }
      if (event.target.closest("[data-close-lightbox]")) { closeLightbox(); return; }
      var zoom = event.target.closest("a.fig-zoom");
      if (zoom) {
        event.preventDefault();
        var image = zoom.querySelector("img");
        if (image) openLightbox(image);
        return;
      }
      var storyAnchor = event.target.closest('.story-body a[href^="#"]');
      if (storyAnchor) {
        var targetId = storyAnchor.getAttribute("href").slice(1);
        var target = document.getElementById(targetId);
        if (target) {
          event.preventDefault();
          target.setAttribute("tabindex", "-1");
          target.scrollIntoView({ block: "center" });
          target.focus({ preventScroll: true });
        }
      }
    });

    document.addEventListener("keydown", function (event) {
      var tabList = event.target.closest && event.target.closest('[role="tablist"]');
      if (tabList && (event.key === "ArrowRight" || event.key === "ArrowLeft")) {
        var tabs = Array.prototype.slice.call(tabList.querySelectorAll('[role="tab"]'));
        var idx = tabs.indexOf(event.target);
        if (idx !== -1) {
          event.preventDefault();
          var nextIdx = event.key === "ArrowRight" ? (idx + 1) % tabs.length : (idx - 1 + tabs.length) % tabs.length;
          setLang(tabs[nextIdx].getAttribute("data-lang-choice"), true);
          var nt = document.getElementById("tab-" + state.lang);
          if (nt) nt.focus();
        }
        return;
      }
      if (event.key === "Escape" && event.target && event.target.id === "pageSearch") {
        event.target.value = "";
        state.search.q = "";
        resetSearchFilters();
        syncSearchUrl();
        renderPageSearch();
        return;
      }
      if (event.key === "Tab" && document.body.classList.contains("sidebar-open") && isMobileSidebar() && sidebar) {
        var focusables = Array.prototype.slice.call(sidebar.querySelectorAll('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])')).filter(function (el) {
          return !el.hasAttribute("hidden") && el.getClientRects().length > 0 && !el.closest("[inert]");
        });
        if (focusables.length) {
          var firstF = focusables[0], lastF = focusables[focusables.length - 1];
          if (event.shiftKey && (document.activeElement === firstF || document.activeElement === sidebar)) {
            event.preventDefault();
            lastF.focus();
          } else if (!event.shiftKey && document.activeElement === lastF) {
            event.preventDefault();
            firstF.focus();
          }
        }
      }
      if (event.key === "Escape") {
        if (!lightbox.hidden) closeLightbox();
        else if (document.body.classList.contains("sidebar-open")) closeSidebar();
      }
    });

    if (contentsToggle) contentsToggle.addEventListener("click", function () {
      if (document.body.classList.contains("sidebar-open")) closeSidebar(); else openSidebar();
    });
    if (scrim) scrim.addEventListener("click", function () { closeSidebar(); });

    var searchDeb = null;
    document.addEventListener("submit", function (event) {
      var form = event.target;
      if (!form) return;
      if (form.id === "pageSearchForm") {
        event.preventDefault();
        var pageInput = form.querySelector("input[type=search]");
        state.search.q = pageInput ? pageInput.value : "";
        syncSearchUrl();
        renderPageSearch();
        return;
      }
      if (form.id !== "homeSearchForm" && form.id !== "sidebarSearchForm") return;
      event.preventDefault();
      var inp = form.querySelector("input[type=search]");
      var q = inp ? inp.value.trim() : "";
      if (form.id === "sidebarSearchForm" && inp) inp.value = "";
      goToSearch(q);
    });
    document.addEventListener("change", function (event) {
      var el = event.target;
      if (!el) return;
      if (el.id === "archiveBook") { state.archive.book = el.value; state.archive.limit = ARCHIVE_PAGE; updateArchiveGrid(); }
      else if (el.id === "archiveChapter") { state.archive.chapter = el.value; state.archive.limit = ARCHIVE_PAGE; updateArchiveGrid(); }
      else if (el.id === "archiveGenre") { state.archive.genre = el.value; state.archive.limit = ARCHIVE_PAGE; updateArchiveGrid(); }
      else if (el.id === "archiveBand") { state.archive.band = el.value; state.archive.limit = ARCHIVE_PAGE; updateArchiveGrid(); }
      else if (el.id === "archiveMediation") { state.archive.mediation = el.value; state.archive.limit = ARCHIVE_PAGE; updateArchiveGrid(); }
      else if (el.id === "pageSearchFull") { state.search.full = el.checked; renderPageSearch(); }
      else if (el.id === "pageSearchBook") { state.search.book = el.value; renderPageSearch(); }
      else if (el.id === "pageSearchGenre") { state.search.genre = el.value; renderPageSearch(); }
      else if (el.id === "pageSearchChapter") { state.search.chapter = el.value; renderPageSearch(); }
      else if (el.id === "pageSearchBand") { state.search.band = el.value; renderPageSearch(); }
      else if (el.id === "pageSearchMediation") { state.search.mediation = el.value; renderPageSearch(); }
    });
    document.addEventListener("input", function (event) {
      var el = event.target;
      if (!el) return;
      if (el.id === "archiveSearch") { state.archive.q = el.value; state.archive.limit = ARCHIVE_PAGE; updateArchiveGrid(); }
      else if (el.id === "pageSearch") {
        state.search.q = el.value;
        if (searchDeb) clearTimeout(searchDeb);
        searchDeb = setTimeout(function () { syncSearchUrl(); loadAux().then(renderPageSearch); }, 140);
      }
    });

    if (viewer) viewer.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", function () {
      if (!isMobileSidebar()) closeSidebar({ restoreFocus: false });
      syncSidebarA11y();
      syncLangLabels();
      updateProgress();
    });
  }

  function init() {
    if (!LIB || !LIB.books) {
      view.innerHTML = '<div class="page-home"><p class="error-note">' + esc(t("loadError")) + '</p></div>';
      return;
    }
    applyBg(state.bg);
    applyStaticStrings();
    applyFontSize();
    initEvents();
    syncSidebarA11y();
    renderRoute();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
  syncSidebarA11y();
})();
