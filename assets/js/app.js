(function () {
  "use strict";

  var LIB = window.TALES_LIBRARY;
  var view = document.getElementById("view");
  var viewer = document.getElementById("viewer");
  var sidebarBooks = document.getElementById("sidebarBooks");
  var searchInput = document.getElementById("taleSearch");
  var searchClear = document.getElementById("searchClear");
  var searchResults = document.getElementById("searchResults");
  var sidebarNav = document.getElementById("sidebarNav");
  var contentsToggle = document.getElementById("contentsToggle");
  var scrim = document.getElementById("scrim");
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightboxImg");
  var lightboxCaption = document.getElementById("lightboxCaption");
  var lastFocus = null;
  var loadPromises = {};

  function storedLang() {
    try {
      var q = new URLSearchParams(window.location.search).get("lang");
      if (q === "en" || q === "it") return q;
    } catch (e0) { /* ignore */ }
    try {
      var v = window.localStorage.getItem("tales-lang");
      if (v === "en" || v === "it") return v;
    } catch (e) { /* localStorage can be unavailable on file pages */ }
    return (navigator.language || "en").toLowerCase().indexOf("it") === 0 ? "it" : "en";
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
    fontStep: 1
  };
  try {
    var fs = parseInt(window.localStorage.getItem("tales-font") || "1", 10);
    if (fs >= 0 && fs <= 3) state.fontStep = fs;
  } catch (e2) { /* ignore */ }
  var FONT_SIZES = ["1.05rem", "1.18rem", "1.32rem", "1.48rem"];

  var STR = {
    en: {
      skip: "Skip to reading area", contents: "Contents", brand: "Lang’s Fairy Tales", bgLabel: "Reading background", bgPaper: "Porcelain paper", bgSepia: "Sepia paper", bgSage: "Sage paper", bgNotte: "Night background",
      brandSub: "Andrew Lang, in English and Italian", navHome: "Books",
      navLang: "Lang and his times", navGuide: "Reading guide",
      sidebarTitle: "All the tales", sidebarNote: "Twenty-five books in two groups. Tap a book title to open its page. Use + to see every tale.",
      searchLabel: "Search tales in both languages", searchPh: "Cinderella, Cenerentola", clear: "Clear", close: "Close", sideYears: "1844 to 1912", sideGuide: "How to read",
      tales: "tales", tale: "tale", book: "book", books: "books", illustrations: "illustrations",
      bookPage: "Book page", readFirst: "Read the first tale", backBooks: "All books",
      contentsWord: "Contents", preface: "Preface", previous: "Previous tale", next: "Next tale", backToBook: "Back to the book",
      words: "words", inThisBook: "in this book", storyOf: "Tale", figure: "illustration", figures: "illustrations",
      decrease: "Decrease text size", increase: "Increase text size",
      loading: "Loading the tale...", loadError: "The tale could not be loaded. Check that the data files are beside this page, then try again.",
      retry: "Try again", notFound: "This page does not exist in the library.",
      results: "results", noResults: "No tale matches that search in either language.",
      searchHint: "Titles are searched in English and Italian, together with the book titles.",
      homeHead: "Twenty-five books, one reading room.",
      homeStand: "Andrew Lang's colour fairy books, The Arabian Nights and the nine companion story books, read side by side in English and Italian.",
      homeNote: "Choose a book from the shelf, or open the sidebar and pick a tale. The two language tabs at the top of the reader change the tale, not the page around it.",
      startReading: "Start reading", readGuide: "How to read this site",
      statBooks: "books", statTales: "entries to read", statFigs: "interior illustrations", statYears: "first to last book in the series", statRange: "1889 to 1913", poem: "Poem", poems: "poems", otherHead: "Other Tales", otherNote: "Twelve companion volumes, 1891 to 1913.", openPdf: "Read the original PDF", pdfNote: "Original scan: opens in the browser PDF viewer at the tale\u2019s page.", format: "Format", pdfScan: "PDF (original scan)", sideColouredHead: "The Coloured Fairy Books", otherText: "Twelve further volumes from the same Longmans series, 1891 to 1913: poems, true stories, animal stories, romances, princes and heroes, and the posthumous Strange Story Book that closes the series. Three of them, for which no text edition exists, are presented as faithful PDF scans of the original editions, opened in the browser\u2019s PDF viewer.",
      shelfHead: "The shelf, in publication order", shelfText: "The twelve colour books appeared between 1889 and 1910. The Arabian Nights Entertainments, published in 1898, sits between the Pink and Grey books here because that is where it belongs in time.",
      coverHead: "The covers", coverText: "Every book shows its early cover or title page, scanned from a Longmans edition. Most volumes also carry Henry J. Ford's interior illustrations in the tales, here as in print.",
      sourceTitle: "Sources and credits", sourceText: "English texts and illustrations come from Project Gutenberg eBooks of the Longmans editions. Covers and title pages are scans of early Longmans editions from Project Gutenberg and the Internet Archive. Italian texts are the companion translations prepared for this collection. Book years are first publication years.",
      langCredit: "Edited by Andrew Lang, with much of the translation and adaptation credited in his prefaces to Leonora Blanche Lang.",
      openBook: "Open", year: "Year", sourceEbook: "Project Gutenberg eBook", inText: "Interior illustrations in the reading texts"
    },
    it: {
      skip: "Vai alla zona di lettura", contents: "Indice", brand: "Lang’s Fairy Tales", bgLabel: "Sfondo di lettura", bgPaper: "Carta porcellana", bgSepia: "Carta seppia", bgSage: "Carta salvia", bgNotte: "Sfondo notte",
      brandSub: "Andrew Lang, in inglese e in italiano", navHome: "Libri",
      navLang: "Lang e i suoi tempi", navGuide: "Guida alla lettura",
      sidebarTitle: "Tutte le fiabe", sidebarNote: "Venticinque libri in due gruppi. Tocca il titolo di un libro per aprire la sua pagina. Usa + per vedere tutte le fiabe.",
      searchLabel: "Cerca le fiabe in entrambe le lingue", searchPh: "Cenerentola, Cinderella", clear: "Pulisci", close: "Chiudi", sideYears: "dal 1844 al 1912", sideGuide: "Come leggere",
      tales: "fiabe", tale: "fiaba", book: "libro", books: "libri", illustrations: "illustrazioni",
      bookPage: "Pagina del libro", readFirst: "Leggi la prima fiaba", backBooks: "Tutti i libri",
      contentsWord: "Indice", preface: "Prefazione", previous: "Fiaba precedente", next: "Fiaba successiva", backToBook: "Torna al libro",
      words: "parole", inThisBook: "in questo libro", storyOf: "Fiaba", figure: "illustrazione", figures: "illustrazioni",
      decrease: "Riduci il corpo del testo", increase: "Aumenta il corpo del testo",
      loading: "Caricamento della fiaba in corso...", loadError: "La fiaba non può essere caricata. Verifica che i file dati siano accanto a questa pagina e riprova.",
      retry: "Riprova", notFound: "Questa pagina non esiste nella biblioteca.",
      results: "risultati", noResults: "Nessuna fiaba corrisponde alla ricerca in nessuna delle due lingue.",
      searchHint: "La ricerca guarda i titoli in inglese e in italiano, insieme ai titoli dei libri.",
      homeHead: "Venticinque libri, una sala di lettura.",
      homeStand: "I libri colorati di fiabe di Andrew Lang, Le mille e una notte e gli altri nove libri di storie, letti fianco a fianco in inglese e in italiano.",
      homeNote: "Scegli un libro dallo scaffale, oppure apri la barra laterale e scegli una fiaba. I due tab di lingua in alto al lettore cambiano la fiaba, non la pagina che la circonda.",
      startReading: "Comincia a leggere", readGuide: "Come leggere questo sito",
      statBooks: "libri", statTales: "voci da leggere", statFigs: "illustrazioni nel testo", statYears: "primo e ultimo libro della serie", statRange: "dal 1889 al 1913", poem: "Poesia", poems: "poesie", otherHead: "Altre storie", otherNote: "Dodici volumi compagni, dal 1891 al 1913.", openPdf: "Leggi il PDF originale", pdfNote: "Scansione originale: si apre nel visualizzatore PDF del browser alla pagina della fiaba.", format: "Formato", pdfScan: "PDF (scansione originale)", sideColouredHead: "I libri colorati delle fate", otherText: "Dodici volumi ulteriori della stessa serie Longmans, dal 1891 al 1913: poesie, storie vere, storie di animali, romanzi cavallereschi, principi ed eroi, e il postumo Il libro delle storie strane che chiude la serie. Tre di essi, per cui non esiste un\u2019edizione in testo, sono presentati come scansioni PDF fedeli delle edizioni originali, aperte nel visualizzatore PDF del browser.",
      shelfHead: "Lo scaffale, in ordine di pubblicazione", shelfText: "I dodici libri colorati uscirono tra il 1889 e il 1910. Le mille e una notte, pubblicato nel 1898, sta qui tra il libro rosa e il libro grigio perché è questo il suo posto nel tempo.",
      coverHead: "Le copertine", coverText: "Ogni libro mostra la sua copertina o la sua pagina del titolo antica, scansionata da un'edizione Longmans. La maggior parte dei volumi porta anche le illustrazioni interne di Henry J. Ford dentro le fiabe, qui come a stampa.",
      sourceTitle: "Fonti e crediti", sourceText: "I testi inglesi e le illustrazioni vengono dagli eBook del Progetto Gutenberg delle edizioni Longmans. Copertine e pagine del titolo sono scansioni di edizioni Longmans antiche dal Progetto Gutenberg e dall'Internet Archive. I testi italiani sono le traduzioni compagne preparate per questa raccolta. Gli anni indicati sono gli anni di prima pubblicazione.",
      langCredit: "Curati da Andrew Lang, con gran parte della traduzione e dell'adattamento accreditata nelle sue prefazioni a Leonora Blanche Lang.",
      openBook: "Apri", year: "Anno", sourceEbook: "eBook del Progetto Gutenberg", inText: "Illustrazioni interne nei testi di lettura"
    }
  };

  function t(key) { return (STR[state.lang] && STR[state.lang][key]) || STR.en[key] || key; }
  function otherLang() { return state.lang === "en" ? "it" : "en"; }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function fmtNum(n) {
    try { return new Intl.NumberFormat(state.lang === "it" ? "it-IT" : "en-US").format(n); }
    catch (e) { return String(n); }
  }
  function sortedBooks() {
    return LIB.books.slice().sort(function (a, b) {
      return (a.year - b.year) || (a.order - b.order);
    });
  }
  function sectionOf(book) { return book.section === "other" ? "other" : "coloured"; }
  function sectionBooks(section) {
    return sortedBooks().filter(function (b) { return sectionOf(b) === section; });
  }
  function countWord(book) {
    if (book.id === "bluepoetry") return t("poems");
    return book.storyCount === 1 ? t("tale") : t("tales");
  }
  function bookById(id) {
    for (var i = 0; i < LIB.books.length; i++) if (LIB.books[i].id === id) return LIB.books[i];
    return null;
  }
  function bookTitle(book) { return book.title[state.lang]; }
  function peerTitle(book) { return book.title[otherLang()]; }
  function storyTitle(story) { return story.title[state.lang]; }
  function peerStoryTitle(story) { return story.title[otherLang()]; }
  function normalize(s) {
    return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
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
    document.title = state.lang === "it"
      ? "Lang’s Fairy Tales. Andrew Lang in inglese e italiano"
      : "Lang’s Fairy Tales. Andrew Lang in English and Italian";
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
    var narrow = window.matchMedia("(max-width: 40rem)").matches;
    document.querySelectorAll(".lang-switch [data-lang-choice]").forEach(function (btn) {
      var full = btn.getAttribute("data-lang-choice") === "en" ? "English" : "Italiano";
      btn.textContent = narrow ? full.slice(0, 2).toUpperCase() : full;
      btn.setAttribute("aria-label", full);
    });
  }

  function setLang(lang, keepScroll) {
    if (lang !== "en" && lang !== "it") return;
    var st = viewer ? viewer.scrollTop : 0;
    state.lang = lang;
    try { window.localStorage.setItem("tales-lang", lang); } catch (e) { /* ignore */ }
    applyStaticStrings();
    renderSidebar();
    renderSearchResults();
    renderRoute({ keepScroll: keepScroll ? st : null });
  }

  function loadBook(bid) {
    if (window.TALES_BOOKS && window.TALES_BOOKS[bid]) return Promise.resolve(window.TALES_BOOKS[bid]);
    if (loadPromises[bid]) return loadPromises[bid];
    loadPromises[bid] = new Promise(function (resolve, reject) {
      var script = document.createElement("script");
      script.src = "data/books/" + encodeURIComponent(bid) + ".js";
      script.onload = function () {
        if (window.TALES_BOOKS && window.TALES_BOOKS[bid]) resolve(window.TALES_BOOKS[bid]);
        else reject(new Error("Book data missing"));
      };
      script.onerror = function () { reject(new Error("Book data failed")); };
      document.body.appendChild(script);
    });
    return loadPromises[bid];
  }

  function parseRoute() {
    var raw = (window.location.hash || "#/").replace(/^#\/?/, "");
    var parts = raw.split("/").filter(function (p) { return p.length > 0; }).map(function (p) {
      try { return decodeURIComponent(p); } catch (e) { return p; }
    });
    if (parts.length === 0) return { name: "home" };
    if (parts[0] === "lang") return { name: "lang" };
    if (parts[0] === "guide") return { name: "guide" };
    if (parts[0] === "book" && parts[1]) return { name: "book", bid: parts[1] };
    if (parts[0] === "read" && parts[1] && parts[2]) return { name: "read", bid: parts[1], slug: parts[2] };
    return { name: "notfound" };
  }

  function setCurrentNav() {
    var route = state.route;
    document.querySelectorAll("[data-nav]").forEach(function (a) {
      var nav = a.getAttribute("data-nav");
      var current = (nav === "home" && (route.name === "home" || route.name === "book" || route.name === "read")) ||
        (nav === "lang" && route.name === "lang") || (nav === "guide" && route.name === "guide");
      if (current) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
  }

  function closeSidebar() {
    document.body.classList.remove("sidebar-open");
    scrim.hidden = true;
    scrim.classList.remove("is-open");
    contentsToggle.setAttribute("aria-expanded", "false");
  }
  function openSidebar() {
    document.body.classList.add("sidebar-open");
    scrim.hidden = false;
    requestAnimationFrame(function () { scrim.classList.add("is-open"); });
    contentsToggle.setAttribute("aria-expanded", "true");
  }
  function isMobileSidebar() { return window.matchMedia("(max-width: 56rem)").matches; }

  function sidebarBookHtml(book, route) {
      var expanded = state.expandedBook === book.id;
      var talesWord = countWord(book);
      var toggleLabel = state.lang === "it"
        ? "Mostra o nascondi le fiabe di " + bookTitle(book)
        : "Show or hide the tales in " + bookTitle(book);
      var html = '<div class="book-group">'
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
    var html = '<p class="side-section-title">' + esc(t("sideColouredHead")) + '</p>';
    sectionBooks("coloured").forEach(function (book) { html += sidebarBookHtml(book, route); });
    html += '<p class="side-section-title">' + esc(t("otherHead")) + '</p>'
      + '<p class="side-section-note">' + esc(t("otherNote")) + '</p>';
    sectionBooks("other").forEach(function (book) { html += sidebarBookHtml(book, route); });
    sidebarBooks.innerHTML = html;
  }

  function renderSearchResults() {
    if (!searchInput || !searchResults) return;
    var q = normalize(searchInput.value);
    if (!q) {
      searchResults.hidden = true;
      searchResults.innerHTML = "";
      if (sidebarNav) sidebarNav.hidden = false;
      if (searchClear) searchClear.hidden = true;
      return;
    }
    if (sidebarNav) sidebarNav.hidden = true;
    if (searchClear) searchClear.hidden = false;
    var terms = q.split(/\s+/).filter(Boolean);
    var hits = [];
    sortedBooks().forEach(function (book) {
      var bookHay = normalize(book.title.en + " " + book.title.it);
      book.stories.forEach(function (story) {
        var hay = normalize(story.title.en + " " + story.title.it + " " + bookHay);
        var ok = terms.every(function (term) { return hay.indexOf(term) !== -1; });
        if (ok) hits.push({ book: book, story: story });
      });
    });
    var html = '<p class="search-count">' + hits.length + ' ' + esc(t("results")) + '</p>';
    if (hits.length === 0) html += '<p class="noResults empty-note">' + esc(t("noResults")) + '</p>';
    hits.slice(0, 60).forEach(function (hit) {
      html += '<button type="button" class="result-item" data-result-book="' + esc(hit.book.id) + '" data-result-slug="' + esc(hit.story.slug) + '">'
        + '<span class="r-book">' + esc(bookTitle(hit.book)) + ', ' + hit.book.year + '</span>'
        + '<span class="r-title">' + esc(storyTitle(hit.story)) + '</span>'
        + '<span class="r-other">' + esc(peerStoryTitle(hit.story)) + '</span></button>';
    });
    if (hits.length > 60) html += '<p class="search-count">' + esc(t("searchHint")) + '</p>';
    searchResults.innerHTML = html;
    searchResults.hidden = false;
  }

  function footerNote() {
    return '<div class="footer-note"><div><strong>' + esc(t("sourceTitle")) + '</strong><br>' + esc(t("sourceText")) + '</div>'
      + '<div>' + esc(t("langCredit")) + '<br><span lang="en">Longmans, Green and Co.</span></div></div>';
  }

  function coverImg(book, cls) {
    var attrs = "";
    if (book.coverWidth && book.coverHeight) attrs = ' width="' + book.coverWidth + '" height="' + book.coverHeight + '"';
    return '<img class="' + (cls || "cover-img") + '" src="' + esc(book.cover) + '" alt="' + esc(t("coverHead")) + ': ' + esc(bookTitle(book)) + '"' + attrs + ' loading="lazy" decoding="async">';
  }

  function renderHome() {
    var first = bookById("blue");
    var books = sectionBooks("coloured");
    var otherBooks = sectionBooks("other");
    var allBooks = sortedBooks();
    var figures = allBooks.reduce(function (sum, b) { return sum + (b.figures || 0); }, 0);
    function bookRowHtml(book) {
      var talesWord = countWord(book);
      return '<a class="book-row" href="#/book/' + esc(book.id) + '">'
        + coverImg(book, "")
        + '<span class="book-row-main"><span class="book-row-title">' + esc(bookTitle(book)) + '</span>'
        + '<span class="book-row-peer" lang="' + otherLang() + '">' + esc(peerTitle(book)) + '</span>'
        + '<span class="book-row-meta"><span>' + book.year + '</span><span>' + book.storyCount + ' ' + esc(talesWord) + '</span>'
        + (book.figures ? '<span>' + book.figures + ' ' + esc(t("illustrations")) + '</span>' : "")
        + '</span></span><span class="book-row-link">' + esc(t("openBook")) + '</span></a>';
    }
    var html = '<div class="page-home"><section class="hero opens">'
      + '<h1>' + esc(t("homeHead")) + '</h1>'
      + '<div class="hero-row"><p class="standfirst">' + esc(t("homeStand")) + '</p>'
      + '<div><p class="hero-actions">'
      + (first ? '<a class="btn btn--primary" href="#/read/blue/' + encodeURIComponent(first.stories[0].slug) + '">' + esc(t("startReading")) + '</a>' : "")
      + '<a class="btn btn--secondary" href="#/guide">' + esc(t("readGuide")) + '</a></p></div></div>'
      + '</section>'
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
    html += '<section class="section-block"><div class="section-head opens"><h2>' + esc(t("coverHead")) + '</h2><p>' + esc(t("coverText")) + '</p></div><div class="cover-shelf">';
    allBooks.forEach(function (book) {
      html += '<figure><a href="#/book/' + esc(book.id) + '" aria-label="' + esc(bookTitle(book)) + '">' + coverImg(book, "") + '</a><figcaption>' + esc(bookTitle(book)) + '<br>' + book.year + '</figcaption></figure>';
    });
    html += '</div></section>' + footerNote() + '</div>';
    view.innerHTML = html;
  }

  function renderBook(bid) {
    var book = bookById(bid);
    if (!book) { renderNotFound(); return; }
    var first = book.stories[0];
    var gid = book.gid ? '<a href="https://www.gutenberg.org/ebooks/' + esc(book.gid) + '" target="_blank" rel="noopener noreferrer">Project Gutenberg #' + esc(book.gid) + '</a>' : "";
    var html = '<div class="page-book"><section class="book-hero opens"><div>' + coverImg(book, "cover-img") + '</div>'
      + '<div><h1>' + esc(bookTitle(book)) + '</h1><p class="reader-peer" lang="' + otherLang() + '">' + esc(peerTitle(book)) + '</p>'
      + '<p style="margin-top:1rem;max-width:58ch">' + (state.lang === "it"
        ? "Apri una fiaba dall'indice qui sotto, oppure comincia dalla prima e continua libro per libro con i collegamenti in fondo a ogni fiaba."
        : "Open a tale from the contents below, or begin with the first and continue through the book with the links at the foot of each tale.") + '</p>'
      + '<p class="hero-actions" style="margin-top:1rem">'
      + (book.pdf
        ? '<a class="btn btn--primary" href="' + esc(book.pdf) + '" target="_blank" rel="noopener noreferrer">' + esc(t("openPdf")) + '</a>'
        : '<a class="btn btn--primary" href="#/read/' + esc(book.id) + '/' + encodeURIComponent(first.slug) + '">' + esc(t("readFirst")) + '</a>')
      + '<a class="btn btn--secondary" href="#/">' + esc(t("backBooks")) + '</a></p>'
      + '<dl class="book-meta-list">'
      + '<div><dt>' + esc(t("year")) + '</dt><dd>' + book.year + '</dd></div>'
      + '<div><dt>' + esc(t(book.id === "bluepoetry" ? "poems" : "tales")) + '</dt><dd>' + book.storyCount + '</dd></div>'
      + (book.pdf ? "" : '<div><dt>' + esc(t("inText")) + '</dt><dd>' + (book.figures || 0) + '</dd></div>')
      + (book.pdf ? '<div><dt>' + esc(t("format")) + '</dt><dd>' + esc(t("pdfScan")) + '</dd></div>' : "")
      + (gid ? '<div><dt>' + esc(t("sourceEbook")) + '</dt><dd>' + gid + '</dd></div>' : "")
      + '</dl></div></section>'
      + '<section class="preface-section" id="bookPreface" hidden></section>'
      + '<section><div class="section-head opens" style="margin-top:3rem"><h2>' + esc(t("contentsWord")) + '</h2></div><div class="contents-rows">';
    book.stories.forEach(function (story) {
      if (book.pdf) {
        html += '<a class="contents-row" href="' + esc(book.pdf) + '#page=' + story.pdfPage + '" target="_blank" rel="noopener noreferrer">'
          + '<span class="c-num num">' + String(story.n).padStart(2, "0") + '</span>'
          + '<span><span class="c-title">' + esc(storyTitle(story)) + '</span><span class="c-peer" lang="' + otherLang() + '">' + esc(peerStoryTitle(story)) + '</span></span>'
          + '<span class="c-words num">PDF p. ' + story.pdfPage + '</span></a>';
        return;
      }
      var words = story.words ? story.words[state.lang] : 0;
      html += '<a class="contents-row" href="#/read/' + esc(book.id) + '/' + encodeURIComponent(story.slug) + '">'
        + '<span class="c-num num">' + String(story.n).padStart(2, "0") + '</span>'
        + '<span><span class="c-title">' + esc(storyTitle(story)) + '</span><span class="c-peer" lang="' + otherLang() + '">' + esc(peerStoryTitle(story)) + '</span></span>'
        + '<span class="c-words num">' + fmtNum(words) + ' ' + esc(t("words")) + '</span></a>';
    });
    html += '</div></section>' + footerNote() + '</div>';
    view.innerHTML = html;
    if (book.pdf) return;
    loadBook(book.id).then(function (data) {
      if (state.route.name !== "book" || state.route.bid !== book.id) return;
      var pf = data.preface && data.preface[state.lang];
      var sec = document.getElementById("bookPreface");
      if (!sec || !pf || !pf.html) return;
      sec.innerHTML = '<div class="section-head opens"><h2>' + esc(t("preface")) + '</h2></div>'
        + '<p class="reader-meta" style="margin-bottom:1rem"><span>' + fmtNum(pf.words) + ' ' + esc(t("words")) + '</span></p>'
        + '<div class="story-body preface-body" lang="' + state.lang + '">' + pf.html + '</div>';
      sec.hidden = false;
    }).catch(function () { /* the contents still show if the data file cannot load */ });
  }

  function readerToolbar(book, story) {
    var enSel = state.lang === "en";
    return '<div class="reader-toolbar" role="group" aria-label="' + esc(state.lang === "it" ? "Lingua e lettura" : "Language and reading") + '">'
      + '<div class="lang-tabs" role="tablist" aria-label="' + esc(state.lang === "it" ? "Lingua della fiaba" : "Story language") + '">'
      + '<button type="button" role="tab" id="tab-en" aria-selected="' + (enSel ? "true" : "false") + '" aria-controls="storyPanel" tabindex="' + (enSel ? "0" : "-1") + '" data-lang-choice="en" lang="en">English</button>'
      + '<button type="button" role="tab" id="tab-it" aria-selected="' + (!enSel ? "true" : "false") + '" aria-controls="storyPanel" tabindex="' + (!enSel ? "0" : "-1") + '" data-lang-choice="it" lang="it">Italiano</button>'
      + '</div>'
      + '<span class="toolbar-meta">' + esc(bookTitle(book)) + ', ' + esc(t("storyOf")) + ' ' + story.n + ' ' + esc(t("inThisBook")) + '</span>'
      + '<span class="toolbar-actions">'
      + '<span class="font-controls" role="group" aria-label="' + esc(state.lang === "it" ? "Corpo del testo" : "Text size") + '">'
      + '<button type="button" data-font-step="-1" aria-label="' + esc(t("decrease")) + '" ' + (state.fontStep === 0 ? "disabled" : "") + '>A−</button>'
      + '<button type="button" data-font-step="1" aria-label="' + esc(t("increase")) + '" ' + (state.fontStep === FONT_SIZES.length - 1 ? "disabled" : "") + '>A+</button>'
      + '</span>'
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
      + '<article class="reader-article"><header class="reader-head opens">'
      + '<p class="reader-bookline"><a href="#/book/' + esc(book.id) + '">' + esc(bookTitle(book)) + '</a><span class="toolbar-meta">' + book.year + ', ' + esc(t("storyOf")) + ' ' + story.n + ' ' + esc(t("inThisBook")) + '</span></p>'
      + '<h1>' + esc(storyTitle(story)) + '</h1>'
      + '<p class="reader-peer" lang="' + otherLang() + '">' + esc(peerStoryTitle(story)) + '</p>'
      + '<p class="reader-meta"><span>' + fmtNum(story.words ? story.words[state.lang] : 0) + ' ' + esc(t("words")) + '</span>'
      + (story.figures ? '<span>' + story.figures + ' ' + esc(story.figures === 1 ? t("figure") : t("figures")) + '</span>' : "")
      + '</p></header>'
      + '<div role="tabpanel" id="storyPanel" aria-labelledby="tab-' + state.lang + '"><p class="loading-note">' + esc(t("loading")) + '</p></div>'
      + storyNav(book, story) + '</article>';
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
    loadBook(bid).then(function (data) {
      if (state.route.name !== "read" || state.route.bid !== bid || state.route.slug !== slug) return;
      var item = data.stories[slug];
      var panel = document.getElementById("storyPanel");
      if (!item || !panel) return;
      panel.innerHTML = '<div class="story-body" lang="' + state.lang + '">' + item.content[state.lang] + '</div>';
      // Keep toolbar tab focus semantics after a language switch.
      updateProgress();
    }).catch(function () {
      if (state.route.name !== "read") return;
      var panel = document.getElementById("storyPanel");
      if (panel) panel.innerHTML = '<p class="error-note">' + esc(t("loadError")) + ' <button type="button" class="btn btn--primary btn--small" data-retry>' + esc(t("retry")) + '</button></p>';
    });
  }

  function renderNotFound() {
    view.innerHTML = '<div class="page-home"><section class="opens"><h1>' + esc(t("notFound")) + '</h1><p style="margin-top:1rem"><a class="btn btn--primary" href="#/">' + esc(t("backBooks")) + '</a></p></section></div>';
  }

  var ESSAYS = {
    en: {
      lang: {
        head: "Andrew Lang and his times",
        stand: "A Scottish man of letters who treated fairy tales as serious reading, at the moment when folklore became a discipline and children's books became a shelf of their own.",
        sections: [
          {
            head: "A life in outline",
            paras: [
              "Andrew Lang was born at Selkirk on 31 March 1844 and died at Banchory on 20 July 1912. He was educated at the University of St Andrews and at Balliol College, Oxford, after a year at Glasgow on the Snell exhibition. He took a first in classical schools at Oxford in 1868 and became a fellow of Merton College, a post he held until 1875.",
              "In 1875 Lang moved to London, married Leonora Blanche Alleyne, and began the double career that made his name: journalism and criticism on one side, and books on mythology, history, Homer and fairy tales on the other. He translated prose versions of the Odyssey in 1879, with S. H. Butcher, and of the Iliad in 1883, with Walter Leaf and Ernest Myers. He wrote poetry, novels, essays and a history of Scotland. The fairy books are only the best known part of a very large output."
            ]
          },
          {
            head: "The colour books",
            paras: [
              "The Blue Fairy Book appeared in 1889, published by Longmans, Green and Co. Eleven colour books followed, ending with the Lilac Fairy Book in 1910, and The Arabian Nights Entertainments was published in 1898. Each volume gathered thirty or more tales from many countries and many earlier collections. They were edited, translated and retold for English speaking children, which is a different thing from collecting them raw from the field.",
              "Lang said so himself. His prefaces credit his wife Leonora, herself a gifted linguist, with much of the translation and adaptation. In the preface to the Lilac Fairy Book he describes the fairy books as almost wholly her work, with his part that of superintending. That division of labour was normal in Victorian publishing, and it is also why the books read so consistently: one editorial hand, and then a growing one, holds the whole shelf together."
            ]
          },
          {
            head: "Folklore before the fairy books",
            paras: [
              "Lang did not invent the published fairy tale. The Grimms had collected German tales in the nineteenth century, Perrault had literary versions ready by 1697, and Madame d'Aulnoy and other French writers had made the form fashionable long before. What changed in Lang's lifetime was the claim that tales were evidence. The Folklore Society was founded in London in 1878, its journal gave collectors a place to print variants, and Lang, its president from 1888 to 1892, argued in Custom and Myth and later books that a tale told by a grandmother in one country could illuminate a custom or a belief in another.",
              "That scholarly frame matters on this site because the source lines still show. Many tales end with a bracketed note naming a collection, a translator or a journal. The books were also for children, and the tension between footnote and fireside is part of their character."
            ]
          },
          {
            head: "Pictures, print and a wider shelf",
            paras: [
              "The colour in the titles was first of all a bookseller's device, a way to name a growing series in a shop or a nursery. Henry Justice Ford became its defining illustrator, and his black and white plates give the Brown and Olive books on this site their interior pictures. Other hands share the earliest volumes. Colour plates, present from the Violet book onward in the printed series, belong to the physical books and are not reproduced inside the tales here, and this site shows cover and title page scans in their place, with the text illustrations of Brown and Olive inside the tales.",
              "The shelf widened as it grew. The Blue volume leans on Perrault, the Grimms and Madame d'Aulnoy. Later volumes reach further: Japanese tales in the Pink book, African and Native American stories in the Brown and Orange books, and a long Hungarian and Polish strain in the Yellow book. Read in order, the thirteen books move from the nursery canon of Europe toward a world collection, told in the same even voice."
            ]
          },
          {
            head: "After Lang",
            paras: [
              "Lang died in 1912, after the last colour book. His fairy books stayed in print, in reprints and in the memories of readers who had no idea how much editing stood behind the smooth page. In 1939 J. R. R. Tolkien gave the Andrew Lang Lecture at St Andrews, the lecture that grew into On Fairy-Stories. The honour is a fair measure of the change: tales Lang had defended as fit for serious attention had become a subject fit for a lecture."
            ]
          }
        ],
        timeline: [
          ["1844", "Born at Selkirk", "Andrew Lang is born on 31 March, the eldest of eight children, and grows up in the Scottish Borders, close to the ballad country his later histories returned to."],
          ["1868", "Oxford and Merton", "Lang takes a first in classical schools at Oxford and becomes a fellow of Merton College. He holds the fellowship until 1875."],
          ["1875", "London", "Lang leaves Oxford, settles in London and marries Leonora Blanche Alleyne. Journalism, criticism and translation follow in rapid succession."],
          ["1879", "Homer in prose", "The prose Odyssey, translated with S. H. Butcher, appears. A prose Iliad with Walter Leaf and Ernest Myers follows in 1883."],
          ["1884", "Custom and Myth", "Lang sets out his comparative argument about myth and custom, the scholarly ground on which the fairy books would later stand."],
          ["1888", "President of the Folklore Society", "Lang serves as president of the Folklore Society, founded ten years earlier. His own fairy tale The Gold of Fairnilee appears the same year."],
          ["1889", "The Blue Fairy Book", "The first colour book is published by Longmans, Green and Co. It becomes the model for eleven successors."],
          ["1898", "The Arabian Nights Entertainments", "Lang's selection from the Nights appears, with a preface that insists the tales were told for grown-ups, not only for children."],
          ["1910", "The Lilac Fairy Book", "The twelfth and last colour book closes the series. The same year brings The World of Homer, a book Lang had been preparing in pieces for decades."],
          ["1912", "Death", "Andrew Lang dies at Banchory on 20 July 1912. Leonora Lang survives him by more than twenty years and keeps his books before the public."]
        ]
      },
      guide: {
        head: "Reading guide",
        stand: "One sidebar, one reading column, two languages. Everything on the site follows from that arrangement.",
        sections: [
          {
            head: "Finding a tale",
            paras: [
              "The sidebar lists all thirteen books. Open a book and every tale in it appears in order, numbered as it stands in the book. Click a title and the tale opens in the area to the right of the sidebar. On a phone the sidebar becomes a drawer: use the Contents button at the top left, and it closes itself once you choose a tale.",
              "The search box above the list searches tale titles and book titles in both English and Italian at once. Search for Cenerentola or Cinderella and the same tale answers. Accents do not matter, so Perche finds Perché."
            ],
            list: ["Book page: the cover, the year, and the full contents with word counts.", "Tale links: each title jumps straight to its reading page.", "Sidebar year and tale count: shown beside every book so the shelf scan stays quick."]
          },
          {
            head: "The two language tabs",
            paras: [
              "At the top of every tale sit two tabs, English and Italiano. They switch the tale you are reading, and they also switch the language of the site around it. The other language is never hidden for long: the book's contents and the sidebar show the paired title, so you can compare Cinderella with Cenerentola, o la piccola scarpetta di vetro before you cross over.",
              "Paragraphs, verse, notes and picture captions move together. If the English tale has a source line at the end, the Italian tale has the same line in Italian. The reading text itself is the same tale in both languages, aligned story by story across the two collections."
            ]
          },
          {
            head: "Reading controls",
            paras: [
              "The A minus and A plus buttons change the size of the reading text in four steps. The choice is remembered on this device. A thin green line at the top of the reader shows how far through the tale you are, and it moves as you scroll.",
              "At the foot of each tale, Previous and Next carry you through the book in order. The middle button returns to the book contents. Stories that are long enough to need a pause need no saving: your place is simply where you stop, and the sidebar always shows which tale is open."
            ]
          },
          {
            head: "Pictures and notes",
            paras: [
              "Every book page shows its cover. Inside the tales, the Brown and Olive books carry the Henry J. Ford illustrations printed with those texts, each with its printed caption. Click or tap a picture to see it large, and close it with the Close button or the Escape key.",
              "Footnotes inside a tale are links: the small number in the text takes you to the note at the foot of the tale. Bracketed lines at the end of a tale name the collection or journal the story was taken or adapted from. Verse interludes keep their line breaks and their indent, as printed."
            ]
          },
          {
            head: "Four ways through the shelf",
            paras: ["There is no required order. Four routes cover most moods:"],
            list: [
              "In order, by publication year, from the Blue book of 1889 to the Lilac book of 1910, with the Arabian Nights of 1898 in its proper place between Pink and Grey.",
              "The nursery canon first: Little Red Riding Hood, Cinderella, Beauty and the Beast and their neighbours in the Blue book.",
              "The frame tale whole: begin with the introduction to The Arabian Nights, then follow the Merchant and the Genio, the fisherman, Sindbad's voyages and the tales nested inside tales.",
              "The illustrated pair last: the Brown and Olive books, where Ford's pictures sit inside the stories and the reading slows down."
            ]
          },
          {
            head: "Counts, grouping and small print",
            paras: [
              "This reader holds 952 entries: the 472 of the thirteen opening books, 381 in the nine Other Tales volumes, and 99 more in the three PDF volumes that close this section. That number is a reading count, not a claim about the printed contents pages. In the Project Gutenberg Yellow eBook, fourteen tales are printed under three headings with no separate heading anchor. They are separated here under their own titles, the Donkey Cabbage, the Wizard King and the rest, so that the sidebar promises no more than it can open.",
              "In the Arabian Nights, the seven voyages of Sindbad keep their own entries, as they are printed. Two frame discussions, a preface and a contents list, stay out of the tale count. Texts come from Project Gutenberg eBooks. Covers and title pages are Internet Archive scans of early Longmans editions, except the Blue and Red covers preserved in their eBooks. The Italian tales are the companion translations of the same English stories, tale for tale."
            ]
          }
        ],
        timeline: []
      }
    },
    it: {
      lang: {
        head: "Andrew Lang e i suoi tempi",
        stand: "Un uomo di lettere scozzese che trattò le fiabe come lettura seria, nel momento in cui il folclore diventava una disciplina e i libri per l'infanzia acquistavano uno scaffale proprio.",
        sections: [
          {
            head: "Una vita in sintesi",
            paras: [
              "Andrew Lang nacque a Selkirk il 31 marzo 1844 e morì a Banchory il 20 luglio 1912. Studiò all'Università di St Andrews e al Balliol College di Oxford, dopo un anno a Glasgow con la Snell exhibition. Prese il massimo dei voti in classical schools a Oxford nel 1868 e divenne fellow del Merton College, carica che mantenne fino al 1875.",
              "Nel 1875 Lang si trasferì a Londra, sposò Leonora Blanche Alleyne e iniziò la doppia carriera che lo rese noto: giornalismo e critica da un lato, libri su mito, storia, Omero e fiabe dall'altro. Tradusse in prosa l'Odissea nel 1879, con S. H. Butcher, e l'Iliade nel 1883, con Walter Leaf ed Ernest Myers. Scrisse poesie, romanzi, saggi e una storia della Scozia. I libri di fiabe sono solo la parte più nota di una produzione vastissima."
            ]
          },
          {
            head: "I libri colorati",
            paras: [
              "Il libro blu uscì nel 1889, pubblicato da Longmans, Green and Co. Seguono undici libri colorati, fino al libro lilla del 1910, e Le mille e una notte uscì nel 1898. Ogni volume raccoglie trenta o più fiabe da molti paesi e da molte raccolte precedenti. Furono curati, tradotti e adattati per i bambini di lingua inglese, che è cosa diversa dal raccoglierli grezzi sul campo.",
              "Lo disse Lang stesso. Le sue prefazioni accreditano alla moglie Leonora, linguista dotata, gran parte della traduzione e dell'adattamento. Nella prefazione al libro lilla descrive i libri di fiabe come quasi interamente opera sua, con il proprio ruolo di supervisore. Quella divisione del lavoro era normale nell'editoria vittoriana, ed è anche il motivo per cui i libri scorrono con tanta uniformità: una mano editoriale, e poi una seconda in crescita, tiene insieme l'intero scaffale."
            ]
          },
          {
            head: "Il folclore prima dei libri di fiabe",
            paras: [
              "Lang non inventò la fiaba pubblicata. I fratelli Grimm avevano raccolto fiabe tedesche nel XIX secolo, Perrault aveva versioni letterarie pronte nel 1697, e Madame d'Aulnoy e altri scrittori francesi ne avevano reso la forma alla moda molto prima. Ciò che cambiò al tempo di Lang fu la pretesa che le fiabe fossero prove. La Folklore Society fu fondata a Londra nel 1878, la sua rivista diede ai raccoglitori un posto dove stampare le varianti, e Lang, suo presidente dal 1888 al 1892, sostenne in Custom and Myth e nei libri successivi che una fiaba raccontata da una nonna in un paese potesse illuminare un costume o una credenza in un altro.",
              "Questa cornice scientifica conta su questo sito perché le righe di fonte restano visibili. Molte fiabe si chiudono con una nota tra parentesi che nomina una raccolta, un traduttore o una rivista. I libri erano anche per bambini, e la tensione tra nota e camino fa parte del loro carattere."
            ]
          },
          {
            head: "Immagini, stampa e uno scaffale più vasto",
            paras: [
              "Il colore nei titoli fu prima di tutto uno strumento dei librai, un modo per nominare una serie crescente in un negozio o in una nursery. Henry Justice Ford ne divenne l'illustratore che definisce la serie, e le sue tavole in bianco e nero danno ai libri marrone e oliva di questo sito le loro immagini interne. Altre mani condividono i primissimi volumi. Le tavole a colori, presenti dal libro viola in avanti nella serie a stampa, appartengono ai volumi fisici e non sono riprodotte dentro le fiabe qui, e questo sito mostra scansioni di copertine e pagine del titolo al loro posto, con le illustrazioni nel testo di marrone e oliva dentro le fiabe.",
              "Lo scaffale si allargò crescendo. Il volume blu si appoggia a Perrault, ai Grimm e a Madame d'Aulnoy. I volumi successivi arrivano più lontano: fiabe giapponesi nel libro rosa, storie africane e dei nativi americani nei libri marrone e arancione, e una lunga vena ungherese e polacca nel libro giallo. Letti in ordine, i tredici libri si spostano dal canone europeo della nursery verso una raccolta mondiale, raccontata con la stessa voce piana."
            ]
          },
          {
            head: "Dopo Lang",
            paras: [
              "Lang morì nel 1912, dopo l'ultimo libro colorato. I suoi libri di fiabe restarono in stampa, nelle ristampe e nella memoria di lettori che non avevano idea di quanto lavoro editoriale stesse dietro la pagina scorrevole. Nel 1939 J. R. R. Tolkien tenne la Andrew Lang Lecture a St Andrews, la conferenza che crebbe fino a diventare On Fairy-Stories. L'onore misura bene il cambiamento: le fiabe che Lang aveva difeso come degne di attenzione seria erano diventate un soggetto degno di una conferenza."
            ]
          }
        ],
        timeline: [
          ["1844", "Nascita a Selkirk", "Andrew Lang nasce il 31 marzo, il maggiore di otto figli, e cresce nelle Borders scozzesi, vicino al paese delle ballate a cui le sue storie posteriori tornarono spesso."],
          ["1868", "Oxford e Merton", "Lang prende il massimo dei voti in classical schools a Oxford e diventa fellow del Merton College. Mantiene la carica fino al 1875."],
          ["1875", "Londra", "Lang lascia Oxford, si stabilisce a Londra e sposa Leonora Blanche Alleyne. Giornalismo, critica e traduzione seguono in rapida successione."],
          ["1879", "Omero in prosa", "Esce l'Odissea in prosa, tradotta con S. H. Butcher. Un'Iliade in prosa con Walter Leaf ed Ernest Myers segue nel 1883."],
          ["1884", "Custom and Myth", "Lang espone il suo argomento comparativo su mito e costume, il terreno scientifico su cui sarebbero poi stati i libri di fiabe."],
          ["1888", "Presidente della Folklore Society", "Lang è presidente della Folklore Society, fondata dieci anni prima. Lo stesso anno esce la sua fiaba Il tesoro di Fairnilee."],
          ["1889", "Il libro delle fate blu", "Longmans, Green and Co. pubblica il primo libro colorato. Diventa il modello per undici successori."],
          ["1898", "Le mille e una notte", "Esce la selezione di Lang dalle Notti, con una prefazione che insiste sul fatto che le storie furono raccontate per adulti, non solo per bambini."],
          ["1910", "Il libro delle fate lilla", "Il dodicesimo e ultimo libro colorato chiude la serie. Lo stesso anno esce The World of Homer, libro preparato a pezzi per decenni."],
          ["1912", "Morte", "Andrew Lang muore a Banchory il 20 luglio 1912. Leonora Lang gli sopravvive di oltre vent'anni e mantiene i suoi libri davanti al pubblico."]
        ]
      },
      guide: {
        head: "Guida alla lettura",
        stand: "Una barra laterale, una colonna di lettura, due lingue. Tutto il sito segue da questa disposizione.",
        sections: [
          {
            head: "Trovare una fiaba",
            paras: [
              "La barra laterale elenca tutti i tredici libri. Apri un libro e ogni fiaba appare in ordine, numerata come sta nel libro. Clicca un titolo e la fiaba si apre nella zona a destra della barra. Su un telefono la barra diventa un cassetto: usa il pulsante Indice in alto a sinistra, e il cassetto si chiude da solo quando scegli una fiaba.",
              "La casella di ricerca sopra l'elenco cerca i titoli delle fiabe e dei libri in inglese e in italiano insieme. Cerca Cenerentola o Cinderella e risponde la stessa fiaba. Gli accenti non contano, quindi Perche trova Perché."
            ],
            list: ["Pagina del libro: copertina, anno e indice completo con conteggio delle parole.", "Collegamenti alle fiabe: ogni titolo porta dritto alla sua pagina di lettura.", "Anno e numero di fiabe nella barra: accanto a ogni libro, per scorrere lo scaffale in fretta."]
          },
          {
            head: "I due tab di lingua",
            paras: [
              "In alto a ogni fiaba stanno due tab, English e Italiano. Cambiano la fiaba che stai leggendo, e cambiano anche la lingua del sito intorno. L'altra lingua non resta nascosta a lungo: l'indice del libro e la barra laterale mostrano il titolo accoppiato, così puoi confrontare Cenerentola, o la piccola scarpetta di vetro con Cinderella, or the Little Glass Slipper prima di passare dall'altra parte.",
              "Paragrafi, versi, note e didascalie si spostano insieme. Se la fiaba inglese ha una riga di fonte alla fine, la fiaba italiana ha la stessa riga in italiano. Il testo di lettura è la stessa fiaba in entrambe le lingue, allineata storia per storia nelle due raccolte."
            ]
          },
          {
            head: "Controlli di lettura",
            paras: [
              "I pulsanti A meno e A più cambiano la dimensione del testo di lettura in quattro passi. La scelta viene ricordata su questo dispositivo. Una sottile linea verde in alto al lettore mostra a che punto della fiaba sei, e si muove mentre scorri.",
              "In fondo a ogni fiaba, Precedente e Successiva ti portano attraverso il libro in ordine. Il pulsante centrale torna all'indice del libro. Le fiabe abbastanza lunghe da richiedere una pausa non hanno bisogno di essere salvate: il tuo posto è semplicemente dove ti fermi, e la barra laterale mostra sempre quale fiaba è aperta."
            ]
          },
          {
            head: "Immagini e note",
            paras: [
              "Ogni pagina di libro mostra la sua copertina. Dentro le fiabe, i libri marrone e oliva portano le illustrazioni di Henry J. Ford stampate con quei testi, ciascuna con la sua didascalia originale. Clicca o tocca un'immagine per vederla grande, e chiudila con il pulsante Chiudi o il tasto Esc.",
              "Le note a piè di pagina dentro una fiaba sono collegamenti: il numeretto nel testo ti porta alla nota in fondo alla fiaba. Le righe tra parentesi alla fine di una fiaba nominano la raccolta o la rivista da cui la storia fu presa o adattata. Gli intermezzi in versi conservano le loro interruzioni di riga e il loro rientro, come a stampa."
            ]
          },
          {
            head: "Quattro strade attraverso lo scaffale",
            paras: ["Nessun ordine è obbligatorio. Quattro percorsi coprono la maggior parte degli umori:"],
            list: [
              "In ordine, per anno di pubblicazione, dal libro blu del 1889 al libro lilla del 1910, con Le mille e una notte del 1898 al suo posto giusto tra rosa e grigio.",
              "Prima il canone della nursery: Cappuccetto Rosso, Cenerentola, La bella e la bestia e le loro vicine nel libro blu.",
              "Il racconto cornice per intero: comincia dall'introduzione a Le mille e una notte, poi segui il mercante e il Genio, il pescatore, i viaggi di Sindbad e le storie dentro le storie.",
              "Per ultima la coppia illustrata: i libri marrone e oliva, dove le immagini di Ford stanno dentro le storie e la lettura rallenta."
            ]
          },
          {
            head: "Conteggi, raggruppamenti e caratteri piccoli",
            paras: [
              "Questo lettore contiene 952 voci: le 472 dei tredici libri iniziali, 381 nei nove volumi delle Altre storie e altre 99 nei tre volumi PDF che chiudono questa sezione. Quel numero è un conteggio di lettura, non una pretesa sugli indici a stampa. Nell'eBook giallo del Progetto Gutenberg, quattordici fiabe sono stampate sotto tre titoli senza un'ancora separata. Qui sono separate con i loro titoli, Il cavolo dell'asino, Il re mago e le altre, così che la barra laterale non prometta più di quanto possa aprire.",
              "Ne Le mille e una notte, i sette viaggi di Sindbad conservano le loro voci, come sono stampati. Una prefazione e un indice restano fuori dal conteggio delle fiabe. I testi vengono dagli eBook del Progetto Gutenberg. Copertine e pagine del titolo sono scansioni dell'Internet Archive di edizioni Longmans antiche, tranne le copertine blu e rossa conservate nei loro eBook. Le fiabe italiane sono le traduzioni compagne delle stesse storie inglesi, fiaba per fiaba."
            ]
          }
        ],
        timeline: []
      }
    }
  };

  function renderEssay(kind) {
    var doc = ESSAYS[state.lang][kind];
    var html = '<div class="page-essay"><section class="opens"><h1>' + esc(doc.head) + '</h1>'
      + '<p class="standfirst" style="margin-top:1rem;max-width:24ch">' + esc(doc.stand) + '</p></section>';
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

  function renderRoute(opts) {
    opts = opts || {};
    state.route = parseRoute();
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
    else if (r.name === "book") renderBook(r.bid);
    else if (r.name === "read") renderReader(r.bid, r.slug);
    else if (r.name === "lang") renderEssay("lang");
    else if (r.name === "guide") renderEssay("guide");
    else renderNotFound();
    if (typeof opts.keepScroll === "number") {
      viewer.scrollTop = opts.keepScroll;
    } else {
      viewer.scrollTop = 0;
    }
    updateProgress();
    if (isMobileSidebar()) closeSidebar();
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

  function openLightbox(img) {
    lastFocus = document.activeElement;
    var src = img.getAttribute("src") || "";
    lightboxImg.src = src;
    lightboxImg.alt = img.getAttribute("alt") || "";
    var figure = img.closest("figure");
    var cap = figure ? figure.querySelector("figcaption") : null;
    lightboxCaption.textContent = cap ? cap.textContent.trim() : (img.getAttribute("alt") || "");
    lightbox.hidden = false;
    lightbox.classList.add("is-open");
    var closeBtn = lightbox.querySelector("[data-close-lightbox]");
    if (closeBtn) closeBtn.focus();
  }
  function closeLightbox() {
    if (lightbox.hidden) return;
    lightbox.hidden = true;
    lightbox.classList.remove("is-open");
    lightboxImg.src = "";
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  }

  function initEvents() {
    window.addEventListener("hashchange", function () { renderRoute(); });
    document.addEventListener("click", function (event) {
      var bgBtn = event.target.closest("[data-bg-choice]");
      if (bgBtn) { applyBg(bgBtn.getAttribute("data-bg-choice")); return; }
      var langBtn = event.target.closest("[data-lang-choice]");
      if (langBtn) {
        event.preventDefault();
        setLang(langBtn.getAttribute("data-lang-choice"), true);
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
      var fontBtn = event.target.closest("[data-font-step]");
      if (fontBtn && !fontBtn.disabled) {
        state.fontStep += parseInt(fontBtn.getAttribute("data-font-step"), 10);
        state.fontStep = Math.max(0, Math.min(FONT_SIZES.length - 1, state.fontStep));
        applyFontSize();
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
        if (isMobileSidebar()) closeSidebar();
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
      if (event.key === "Escape") {
        if (!lightbox.hidden) closeLightbox();
        else if (document.body.classList.contains("sidebar-open")) closeSidebar();
      }
    });

    if (contentsToggle) contentsToggle.addEventListener("click", function () {
      if (document.body.classList.contains("sidebar-open")) closeSidebar(); else openSidebar();
    });
    if (scrim) scrim.addEventListener("click", closeSidebar);

    var deb = null;
    if (searchInput) searchInput.addEventListener("input", function () {
      if (deb) clearTimeout(deb);
      deb = setTimeout(renderSearchResults, 110);
    });
    if (searchClear) searchClear.addEventListener("click", function () {
      searchInput.value = "";
      renderSearchResults();
      searchInput.focus();
    });

    if (viewer) viewer.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", function () {
      if (!isMobileSidebar()) closeSidebar();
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
    renderRoute();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
