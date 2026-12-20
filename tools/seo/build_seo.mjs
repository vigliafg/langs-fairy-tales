#!/usr/bin/env node
/**
 * Build the static SEO and AI-search layer for The Lang Folktale Library.
 *
 * Classic SEO: pre-rendered language-specific landing pages, canonical URLs,
 * hreflang alternates, Open Graph / Twitter cards, JSON-LD, sitemap and robots.
 * AI search: llms.txt, llms-full.txt, clean semantic HTML and structured data.
 *
 * Run from the repository root:
 *   node tools/seo/build_seo.mjs
 */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const BASE = "https://lang-folktale-library.vigliafg.workers.dev/";
const LANGS = ["en", "it", "fr", "de", "es", "pt"];
const LOCALES = { en: "en-US", it: "it-IT", fr: "fr-FR", de: "de-DE", es: "es-ES", pt: "pt-PT" };
const OG_LOCALES = { en: "en_US", it: "it_IT", fr: "fr_FR", de: "de_DE", es: "es_ES", pt: "pt_PT" };
const LANG_NAMES = { en: "English", it: "Italiano", fr: "Français", de: "Deutsch", es: "Español", pt: "Português" };
const TODAY = new Date().toISOString().slice(0, 10);

function esc(value) {
  return String(value == null ? "" : value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function plain(html) {
  return String(html == null ? "" : html)
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}
function trimText(text, max = 180) {
  const t = plain(text);
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  const at = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("; "), cut.lastIndexOf(", "));
  return (at > max * 0.55 ? cut.slice(0, at + 1) : cut) + "…";
}
function fmtNum(n, lc) {
  return new Intl.NumberFormat(LOCALES[lc] || "en-US").format(n);
}
function loadWindowFile(rel) {
  const ctx = { window: {} };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, rel), "utf8"), ctx, { filename: rel });
  return ctx.window;
}
function extractObject(name) {
  const src = fs.readFileSync(path.join(ROOT, "assets/js/app.js"), "utf8");
  const start = src.indexOf("var " + name + " = {");
  if (start < 0) throw new Error("Object not found in app.js: " + name);
  let i = src.indexOf("{", start);
  let depth = 0, quote = null, escNext = false, lineComment = false, blockComment = false;
  for (let j = i; j < src.length; j++) {
    const c = src[j], n = src[j + 1];
    if (lineComment) { if (c === "\n") lineComment = false; continue; }
    if (blockComment) { if (c === "*" && n === "/") { blockComment = false; j++; } continue; }
    if (quote) {
      if (escNext) { escNext = false; continue; }
      if (c === "\\") { escNext = true; continue; }
      if (c === quote) quote = null;
      continue;
    }
    if (c === "/" && n === "/") { lineComment = true; j++; continue; }
    if (c === "/" && n === "*") { blockComment = true; j++; continue; }
    if (c === '"' || c === "'" || c === "`") { quote = c; continue; }
    if (c === "{") depth++;
    else if (c === "}") { depth--; if (depth === 0) return new Function("return " + src.slice(i, j + 1))(); }
  }
  throw new Error("Unbalanced object in app.js: " + name);
}

const LIB = loadWindowFile("data/library.js").TALES_LIBRARY;
const PRES = loadWindowFile("data/presentation.js").TALES_PRESENTATION;
const GUIDANCE = fs.existsSync(path.join(ROOT, "data/reading-guidance.js"))
  ? (loadWindowFile("data/reading-guidance.js").TALES_READING_GUIDANCE || {})
  : {};
const G_TAGS = ["paura", "violenza", "morte", "crudelta", "sessualita", "sacro_religione", "alcol_sostanze", "stereotipi", "morale_punizione"];
const G_BANDS = { A: "bandA", B: "bandB", C: "bandC", D: "bandD", E: "bandE" };
const G_MEDS = { nessuna: "mediationNone", consigliata: "mediationAdvised", necessaria: "mediationRequired" };
function guidanceFor(bookId, slug) { return GUIDANCE[bookId + "/" + slug] || null; }
function guidanceForBook(bookId) { return Object.keys(GUIDANCE).some((k) => k.startsWith(bookId + "/")); }
function bandParts(lc, band) {
  const r = STR[lc];
  const label = r[G_BANDS[band]] || band;
  const m = label.match(/^([A-E])\s*·\s*(\d+\+)\s*(.*)$/);
  const ages = { A: "4+", B: "6+", C: "8+", D: "11+", E: "14+" };
  return { code: m ? m[1] : band, age: m ? m[2] : (ages[band] || ""), desc: m ? m[3] : label };
}
function ageBadgeStatic(lc, band, sizeCls) {
  const p = bandParts(lc, band);
  return `<span class="age-badge${sizeCls ? " " + sizeCls : ""}" data-band="${esc(band)}"><span class="age-badge-code">${esc(p.code)}</span><span class="age-badge-age">${esc(p.age)}</span></span>`;
}
function guidanceMini(lc, g) {
  const r = STR[lc];
  const p = bandParts(lc, g.ageBand);
  return `<span class="c-guide" data-mediation="${esc(g.mediation)}">${ageBadgeStatic(lc, g.ageBand)}<span class="c-guide-copy"><span class="c-guide-band">${esc(p.desc)}</span><span class="c-guide-med">${esc(r.mediationLabel)}: ${esc(r[G_MEDS[g.mediation]] || g.mediation)}</span></span></span>`;
}
function guidanceLegend(lc, book) {
  const r = STR[lc];
  const counts = { A: 0, B: 0, C: 0, D: 0, E: 0 };
  let total = 0;
  (book.stories || []).forEach((s) => {
    const g = guidanceFor(book.id, s.slug);
    if (g && counts[g.ageBand] !== undefined) { counts[g.ageBand]++; total++; }
  });
  if (!total) return "";
  const cells = ["A", "B", "C", "D", "E"].map((b) => {
    const p = bandParts(lc, b);
    return `<span class="age-cell age-cell--static">${ageBadgeStatic(lc, b)}<span class="age-cell-count">${counts[b]}</span><span class="age-cell-desc">${esc(p.desc)}</span></span>`;
  }).join("");
  return `<section class="book-age-panel" aria-label="${esc(r.guidanceByAgeTitle)}"><div class="book-age-head"><p class="book-age-title">${esc(r.guidanceByAgeTitle)}</p><p class="book-age-hint">${esc(r.guidanceByAgeHint)}</p></div><div class="book-age-grid">${cells}</div><div class="book-age-foot"><p>${esc(r.guidanceLegendIntro)}</p><p>${esc(r.guidancePilotNote)}</p><p>${esc(r.mediationLabel)}: ${esc(r.mediationNone)} / ${esc(r.mediationAdvised)} / ${esc(r.mediationRequired)}</p></div></section>`;
}
const STR = extractObject("STR");
for (const name of ["BEFORE_STRINGS", "PITRE_STRINGS", "PRESENTATION_UI_STRINGS"]) {
  const add = extractObject(name);
  for (const lc of LANGS) Object.assign(STR[lc], add[lc] || {});
}
const ESSAYS = extractObject("ESSAYS");

const SEO_UI = {
  en: {
    homeDesc: "The Lang Folktale Library: 49 books and 2,342 folktales in six languages — Andrew Lang’s coloured fairy books, five Before Lang collections and nineteen Beyond Lang collections, free to read and compare.",
    openInteractive: "Open the interactive library",
    openBookInteractive: "Read this book in the interactive library",
    openPresentation: "Open the interactive presentation",
    openGuide: "Open the interactive reading guide",
    allTitles: "Tales in this collection",
    altTitles: "Title in the other site languages",
    section: "Collection",
    bookDesc: "{title} ({year}) — {count} {tales} in six languages, with contents, cover and publication details in The Lang Folktale Library.",
    skip: "Skip to content",
    navBooks: "Books in the library"
  },
  it: {
    homeDesc: "The Lang Folktale Library: 49 libri e 2.342 fiabe in sei lingue — i libri colorati di Andrew Lang, cinque raccolte Before Lang e diciannove raccolte Beyond Lang, da leggere e confrontare gratuitamente.",
    openInteractive: "Apri la biblioteca interattiva",
    openBookInteractive: "Leggi questo libro nella biblioteca interattiva",
    openPresentation: "Apri la presentazione interattiva",
    openGuide: "Apri la guida interattiva",
    allTitles: "Fiabe di questa raccolta",
    altTitles: "Titolo nelle altre lingue del sito",
    section: "Raccolta",
    bookDesc: "{title} ({year}) — {count} {tales} in sei lingue, con indice, copertina e dati di pubblicazione in The Lang Folktale Library.",
    skip: "Vai al contenuto",
    navBooks: "I libri della biblioteca"
  },
  fr: {
    homeDesc: "The Lang Folktale Library : 49 livres et 2 342 contes populaires en six langues — les livres de fées colorés d’Andrew Lang, cinq recueils Before Lang et dix-neuf recueils Beyond Lang, à lire et comparer gratuitement.",
    openInteractive: "Ouvrir la bibliothèque interactive",
    openBookInteractive: "Lire ce livre dans la bibliothèque interactive",
    openPresentation: "Ouvrir la présentation interactive",
    openGuide: "Ouvrir le guide interactif",
    allTitles: "Contes de ce recueil",
    altTitles: "Titre dans les autres langues du site",
    section: "Recueil",
    bookDesc: "{title} ({year}) — {count} {tales} en six langues, avec sommaire, couverture et détails de publication dans The Lang Folktale Library.",
    skip: "Aller au contenu",
    navBooks: "Les livres de la bibliothèque"
  },
  de: {
    homeDesc: "The Lang Folktale Library: 49 Bücher und 2.342 Märchen in sechs Sprachen — Andrew Langs farbige Märchenbücher, fünf Before-Lang-Sammlungen und neunzehn Beyond-Lang-Sammlungen, kostenlos zu lesen und vergleichen.",
    openInteractive: "Die interaktive Bibliothek öffnen",
    openBookInteractive: "Dieses Buch in der interaktiven Bibliothek lesen",
    openPresentation: "Die interaktive Präsentation öffnen",
    openGuide: "Den interaktiven Leseführer öffnen",
    allTitles: "Märchen dieser Sammlung",
    altTitles: "Titel in den anderen Sprachen der Website",
    section: "Sammlung",
    bookDesc: "{title} ({year}) — {count} {tales} in sechs Sprachen, mit Inhaltsverzeichnis, Cover und Publikationsangaben in The Lang Folktale Library.",
    skip: "Zum Inhalt springen",
    navBooks: "Die Bücher der Bibliothek"
  },
  es: {
    homeDesc: "The Lang Folktale Library: 49 libros y 2.342 cuentos populares en seis lenguas — los libros de hadas de colores de Andrew Lang, cinco colecciones Before Lang y diecinueve colecciones Beyond Lang, para leer y comparar gratis.",
    openInteractive: "Abrir la biblioteca interactiva",
    openBookInteractive: "Leer este libro en la biblioteca interactiva",
    openPresentation: "Abrir la presentación interactiva",
    openGuide: "Abrir la guía interactiva",
    allTitles: "Cuentos de esta colección",
    altTitles: "Título en las otras lenguas del sitio",
    section: "Colección",
    bookDesc: "{title} ({year}) — {count} {tales} en seis lenguas, con índice, portada y datos de publicación en The Lang Folktale Library.",
    skip: "Ir al contenido",
    navBooks: "Los libros de la biblioteca"
  },
  pt: {
    homeDesc: "The Lang Folktale Library: 49 livros e 2.342 contos populares em seis línguas — os livros de fadas coloridos de Andrew Lang, cinco coleções Before Lang e dezanove coleções Beyond Lang, para ler e comparar gratuitamente.",
    openInteractive: "Abrir a biblioteca interativa",
    openBookInteractive: "Ler este livro na biblioteca interativa",
    openPresentation: "Abrir a apresentação interativa",
    openGuide: "Abrir o guia interativo",
    allTitles: "Contos desta coleção",
    altTitles: "Título nas outras línguas do site",
    section: "Coleção",
    bookDesc: "{title} ({year}) — {count} {tales} em seis línguas, com índice, capa e dados de publicação em The Lang Folktale Library.",
    skip: "Saltar para o conteúdo",
    navBooks: "Os livros da biblioteca"
  }
};

function prefix(lc) { return lc === "en" ? "" : lc + "/"; }
function routeRel(lc, kind, id) {
  const p = prefix(lc);
  if (kind === "home") return p;
  if (kind === "book") return p + "book/" + encodeURIComponent(id) + "/";
  return p + kind + "/";
}
function routeUrl(lc, kind, id) { return BASE + routeRel(lc, kind, id); }
function outFile(lc, kind, id) {
  const rel = routeRel(lc, kind, id);
  return path.join(ROOT, rel, "index.html");
}
function relPrefixForFile(file) {
  const dir = path.dirname(path.relative(ROOT, file));
  const depth = dir === "." || dir === "" ? 0 : dir.split(path.sep).length;
  return "../".repeat(depth);
}
function absoluteAsset(rel) { return BASE + rel.replace(/^\/+/, ""); }
function bookTitle(book, lc) { return (book.title && (book.title[lc] || book.title.en)) || book.id; }
function countWord(book, lc) {
  if (lc === "en") return book.storyCount === 1 ? "tale" : "tales";
  return STR[lc].tales;
}
function sectionName(book, lc) {
  if (book.section === "before") return STR[lc].beforeHead || STR[lc].navBefore;
  if (book.section === "beyond") return STR[lc].beyondHead;
  return "Andrew Lang";
}
function sectionPageUrl(book, lc) {
  if (book.section === "before") return routeUrl(lc, "before");
  if (book.section === "beyond") return routeUrl(lc, "beyond");
  return lc === "en" ? BASE : routeUrl(lc, "home");
}
function sortedBooks() {
  return LIB.books.slice().sort((a, b) => (a.year - b.year) || (a.order - b.order));
}
function hreflangLinks(kind, id) {
  return LANGS.map((lc) => `<link rel="alternate" hreflang="${lc}" href="${esc(routeUrl(lc, kind, id))}" data-seo-hreflang="${lc}">`).join("\n") +
    `\n<link rel="alternate" hreflang="x-default" href="${esc(routeUrl("en", kind, id))}" data-seo-hreflang="x-default">`;
}
function orgNode() {
  return {
    "@type": "Organization",
    "@id": BASE + "#organization",
    "name": "The Lang Folktale Library",
    "url": BASE,
    "description": "A six-language digital library of folktales: Andrew Lang’s twenty-five books, five Before Lang collections and nineteen Beyond Lang collections.",
    "logo": { "@type": "ImageObject", "url": absoluteAsset("assets/covers/blue.jpg"), "width": 760, "height": 1140 }
  };
}
function websiteNode(lc, desc) {
  return {
    "@type": "WebSite",
    "@id": BASE + "#website",
    "name": "The Lang Folktale Library",
    "alternateName": "The Lang Folktale Library — before, with and beyond Andrew Lang",
    "url": routeUrl(lc, "home"),
    "description": desc,
    "inLanguage": LANGS,
    "publisher": { "@id": BASE + "#organization" }
  };
}
function datasetNode(lc, desc) {
  return {
    "@type": "Dataset",
    "@id": BASE + "#dataset",
    "name": "The Lang Folktale Library — multilingual folktale corpus",
    "description": desc,
    "url": BASE,
    "keywords": ["folktales", "fairy tales", "Andrew Lang", "Before Lang", "Beyond Lang", "public domain", "multilingual", "Vladimir Propp", "Carl Gustav Jung", "Algirdas Julien Greimas", "translation"],
    "inLanguage": LANGS,
    "isAccessibleForFree": true,
    "creator": { "@id": BASE + "#organization" },
    "publisher": { "@id": BASE + "#organization" },
    "temporalCoverage": "1550/1925",
    "spatialCoverage": ["Europe", "Asia", "Africa", "Latin America", "Australia"]
  };
}
function itemListBooks(lc, books, name, pageUrl) {
  return {
    "@type": "ItemList",
    "@id": pageUrl + "#books",
    "name": name || SEO_UI[lc].navBooks,
    "numberOfItems": books.length,
    "itemListElement": books.map((b, i) => ({
      "@type": "ListItem",
      "position": i + 1,
      "name": bookTitle(b, lc),
      "url": routeUrl(lc, "book", b.id)
    }))
  };
}
function homeJsonLd(lc, pageUrl) {
  const desc = SEO_UI[lc].homeDesc;
  return {
    "@context": "https://schema.org",
    "@graph": [
      orgNode(),
      websiteNode(lc, desc),
      datasetNode(lc, desc),
      {
        "@type": "CollectionPage",
        "@id": pageUrl + "#webpage",
        "url": pageUrl,
        "name": `${STR[lc].brand} — ${STR[lc].homeHead}`,
        "description": desc,
        "inLanguage": lc,
        "isPartOf": { "@id": BASE + "#website" },
        "about": { "@id": BASE + "#dataset" },
        "primaryImageOfPage": { "@type": "ImageObject", "url": absoluteAsset("assets/images/lang/andrew-leonora-reimagined.jpg") }
      },
      itemListBooks(lc, sortedBooks(), SEO_UI[lc].navBooks, pageUrl)
    ]
  };
}
function articleJsonLd(lc, pageUrl, headline, description, bodyText, about, imageRel) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": pageUrl + "#article",
    "headline": headline,
    "description": description,
    "inLanguage": lc,
    "datePublished": "2026-12-19",
    "dateModified": TODAY,
    "author": { "@id": BASE + "#organization" },
    "publisher": { "@id": BASE + "#organization" },
    "mainEntityOfPage": { "@type": "WebPage", "@id": pageUrl },
    "isPartOf": { "@id": BASE + "#website" },
    "image": absoluteAsset(imageRel || "assets/images/lang/andrew-leonora-reimagined.jpg"),
    "articleBody": bodyText,
    "wordCount": bodyText ? bodyText.split(/\s+/).filter(Boolean).length : 0,
    "about": about,
    "isAccessibleForFree": true
  };
}
function presentationBodyText(pres) {
  const parts = [pres.subtitle, pres.thesis];
  for (const sec of pres.sections || []) {
    parts.push(sec.title);
    for (const b of sec.blocks || []) {
      if (b.type === "p") parts.push(plain(b.text));
      else if (b.type === "ul" || b.type === "ol") parts.push(...(b.items || []).map(plain));
      else if (b.type === "table") {
        parts.push((b.head || []).join(" — "));
        for (const row of b.rows || []) parts.push(row.map(plain).join(" — "));
      } else if (b.type === "flow") {
        for (const it of b.items || []) parts.push(plain(it.title) + ": " + plain(it.text));
      }
    }
  }
  parts.push(plain(pres.closing));
  return parts.filter(Boolean).join(" ");
}
function essayBodyText(doc) {
  const parts = [doc.stand];
  for (const sec of doc.sections || []) {
    parts.push(sec.head, ...(sec.paras || []).map(plain), ...(sec.list || []).map(plain));
  }
  for (const row of doc.timeline || []) parts.push(row[0] + ": " + row[1] + " — " + row[2]);
  return parts.filter(Boolean).join(" ");
}

/* ---------- HTML builders ---------- */

function navLinks(lc, kind, id) {
  const link = (href, label, current) => `<a href="${esc(href)}"${current ? ' aria-current="page"' : ""}>${esc(label)}</a>`;
  const r = STR[lc];
  const homeRel = routeRel(lc, "home");
  const home = homeRel === "" ? "./" : homeRel;
  return [
    link(home, r.navHome, kind === "home"),
    link(routeRel(lc, "before"), r.navBefore || r.navBefore || r.beforeHead || "Before Lang", kind === "before"),
    link(routeRel(lc, "beyond"), r.navBeyond, kind === "beyond"),
    link(routeRel(lc, "presentation"), r.navPresentation, kind === "presentation"),
    link(routeRel(lc, "guide"), r.navGuide, kind === "guide"),
    link(routeRel(lc, "lang"), r.navLang, kind === "lang"),
    link(`?lang=${lc}#/summaries`, r.navSummaries, false),
    link(`?lang=${lc}#/search`, r.navSearch, false)
  ].join("\n        ");
}
function langLinks(lc, kind, id) {
  return LANGS.map((l) => {
    const rel = routeRel(l, kind, id);
    const href = rel === "" ? "./" : rel;
    return `<a href="${esc(href)}" hreflang="${l}" lang="${l}"${l === lc ? ' aria-current="page"' : ""}>${l.toUpperCase()}</a>`;
  }).join("\n        ");
}
function staticHeader(lc, kind, id) {
  const r = STR[lc];
  return `<a class="skip-link" href="#main">${esc(SEO_UI[lc].skip)}</a>
<header class="topbar seo-header">
  <a class="brand" href="${esc(routeRel(lc, "home") || "./")}" aria-label="${esc(r.brand)}, home">
    <span class="brand-mark" aria-hidden="true">L</span>
    <span>
      <span class="brand-name">${esc(r.brand)}</span><br>
      <span class="brand-sub">${esc(r.brandSub)}</span>
    </span>
  </a>
  <nav class="seo-nav" aria-label="${esc(r.navHome)}">
        ${navLinks(lc, kind, id)}
  </nav>
  <nav class="seo-langs" aria-label="Language">
        ${langLinks(lc, kind, id)}
  </nav>
</header>`;
}
function staticFooter(lc, extraCta) {
  const r = STR[lc];
  const presHref = routeRel(lc, "presentation");
  const issues = "https://github.com/vigliafg/langs-fairy-tales/issues";
  return `<footer class="footer-note seo-footer">
  <div><strong>${esc(r.sourceTitle)}</strong><br>${esc(r.sourceText)}</div>
  <div><strong>${esc(r.brand)}</strong><br>${esc(r.brandSub)}${extraCta ? `<br><a href="${esc(extraCta.href)}">${esc(extraCta.label)}</a>` : ""}</div>
  <div class="footer-trust">
    <p class="footer-trust-title">${esc(r.trustHeading)}</p>
    <p>${esc(r.projectVersionNote)} <a href="${esc(presHref)}">${esc(r.trustMethodLink)}</a> · <a href="${issues}" target="_blank" rel="noopener noreferrer">${esc(r.trustReportLink)}</a></p>
    <p>${esc(r.trustCitation)}</p>
    <p>${esc(r.trustPrivacy)}</p>
    <p class="footer-trust-advisory">${esc(r.trustContent)}</p>
  </div>
</footer>`;
}
function headCommon(lc, opts) {
  const {
    title, description, canonical, kind, id, ogType = "website", image = "assets/images/lang/andrew-leonora-reimagined.jpg",
    imageAlt = STR[lc].langPhotoAlt, jsonLd, basePrefix = "", extraHead = ""
  } = opts;
  const imageUrl = absoluteAsset(image);
  const r = STR[lc];
  return `<!doctype html>
<html lang="${lc}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<base href="${esc(basePrefix)}">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1">
<meta name="googlebot" content="index,follow,max-image-preview:large">
<link rel="canonical" href="${esc(canonical)}">
${hreflangLinks(kind, id)}
<meta property="og:site_name" content="The Lang Folktale Library">
<meta property="og:type" content="${esc(ogType)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${esc(canonical)}">
<meta property="og:image" content="${esc(imageUrl)}">
<meta property="og:image:alt" content="${esc(imageAlt)}">
<meta property="og:locale" content="${OG_LOCALES[lc]}">
${LANGS.filter((l) => l !== lc).map((l) => `<meta property="og:locale:alternate" content="${OG_LOCALES[l]}">`).join("\n")}
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${esc(imageUrl)}">
<meta name="twitter:image:alt" content="${esc(imageAlt)}">
<meta name="theme-color" content="#f7f4ec">
<link rel="describedby" href="${BASE}llms.txt" type="text/plain" title="LLM-friendly site guide">
<link rel="icon" href="assets/covers/blue.jpg" type="image/jpeg">
<link rel="preload" href="assets/fonts/bricolage-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="assets/fonts/sourceserif4-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/css/site.css">
<link rel="stylesheet" href="assets/css/seo.css">
${extraHead}
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, "\\u003c")}</script>
</head>`;
}
function bookRowHtml(book, lc) {
  const title = bookTitle(book, lc);
  const href = routeRel(lc, "book", book.id);
  const otherLc = lc === "en" ? "it" : "en";
  const peer = bookTitle(book, otherLc);
  const talesWord = countWord(book, lc);
  return `<a class="book-row" data-book="${esc(book.id)}" href="${esc(href)}">
  <img src="${esc(book.cover)}" alt="${esc(STR[lc].coverHead)}: ${esc(title)}" width="${book.coverWidth || 760}" height="${book.coverHeight || 1140}" loading="lazy" decoding="async">
  <span class="book-row-main">
    <span class="book-row-title">${esc(title)}</span>
    <span class="book-row-peer" lang="${otherLc}">${esc(peer)}</span>
    <span class="book-row-meta"><span>${book.year}</span><span>${fmtNum(book.storyCount, lc)} ${esc(talesWord)}</span>${book.figures ? `<span>${book.figures} ${esc(STR[lc].illustrations)}</span>` : ""}</span>
  </span>
  <span class="book-row-link">${esc(STR[lc].openBook)}</span>
</a>`;
}
function figuresBand(items, label) {
  return `<section class="figures-band" aria-label="${esc(label)}">
  ${items.map((it, i) => `<div class="figure-cell"><div class="figure-num"${it.small ? ' style="font-size:clamp(1.9rem,2.4vw,2.7rem);line-height:1.15;padding-top:0.35rem"' : ""}>${esc(it.num)}</div><div class="figure-label">${esc(it.label)}</div></div>`).join("\n  ")}
</section>`;
}
function booksBySection() {
  const sections = { coloured: [], other: [], before: [], beyond: [] };
  for (const book of LIB.books) {
    if (book.section === "before") sections.before.push(book);
    else if (book.section === "beyond") sections.beyond.push(book);
    else if (book.section === "other" || book.id === "bluepoetry" || book.section === "coloured") {
      if (book.id === "bluepoetry" || (book.section === "coloured" && book.title.en && /Poetry/.test(book.title.en))) sections.other.push(book);
      else sections.coloured.push(book);
    } else sections.coloured.push(book);
  }
  // The library section field is "coloured" for the 13 Fairy Books and "other" for Other Tales.
  sections.coloured = LIB.books.filter((b) => b.section === "coloured");
  sections.other = LIB.books.filter((b) => b.section === "other");
  sections.before = LIB.books.filter((b) => b.section === "before");
  sections.beyond = LIB.books.filter((b) => b.section === "beyond");
  for (const k of Object.keys(sections)) sections[k].sort((a, b) => (a.year - b.year) || (a.order - b.order));
  return sections;
}
function homeBody(lc) {
  const r = STR[lc];
  const sec = booksBySection();
  const figures = LIB.meta.figureCount;
  const appHome = `?lang=${lc}#/`;
  return `<div class="page-home">
<section class="hero opens">
  <h1>${esc(r.homeHead)}</h1>
  <div class="hero-row"><p class="standfirst">${esc(r.homeStand)}</p>
  <div><p class="hero-actions"><a class="btn btn--primary" href="${esc(appHome)}">${esc(SEO_UI[lc].openInteractive)}</a>
  <a class="btn btn--secondary" href="${esc(routeRel(lc, "presentation"))}">${esc(r.navPresentation)}</a></p></div></div>
</section>
<section class="home-about opens">
  <p class="home-motto">${esc(r.homeMotto)}</p>
  <div class="home-about-grid">
    <div><h2>${esc(r.homePurposeHead)}</h2><p>${esc(r.homePurpose)}</p></div>
    <div><h2>${esc(r.homeContentsHead)}</h2><p>${esc(r.homeContents)}</p></div>
  </div>
</section>
${figuresBand([
    { num: LIB.meta.bookCount, label: r.statBooks },
    { num: fmtNum(LIB.meta.storyCount, lc), label: r.statTales },
    { num: fmtNum(figures, lc), label: r.statFigs },
    { num: r.statRange, label: r.statYears, small: true }
  ], r.statTales)}
<section class="section-block"><div class="section-head opens"><h2>${esc(r.shelfHead)}</h2><p>${esc(r.shelfText)}</p></div><div class="book-index">
${sec.coloured.map((b) => bookRowHtml(b, lc)).join("\n")}
</div></section>
<section class="section-block"><div class="section-head opens"><h2>${esc(r.otherHead)}</h2><p>${esc(r.otherText)}</p></div><div class="book-index">
${sec.other.map((b) => bookRowHtml(b, lc)).join("\n")}
</div></section>
<section class="section-block"><div class="section-head opens"><h2><a href="${esc(routeRel(lc, "before"))}">${esc(r.beforeHead)}</a></h2><p>${esc(r.beforeText)}</p></div><div class="book-index">
${sec.before.map((b) => bookRowHtml(b, lc)).join("\n")}
</div></section>
<section class="section-block"><div class="section-head opens"><h2><a href="${esc(routeRel(lc, "beyond"))}">${esc(r.beyondHead)}</a></h2><p>${esc(r.beyondText)}</p></div><div class="book-index">
${sec.beyond.map((b) => bookRowHtml(b, lc)).join("\n")}
</div></section>
${staticFooter(lc)}
</div>`;
}
function sectionBody(lc, kind) {
  const r = STR[lc];
  const isBefore = kind === "before";
  const books = LIB.books.filter((b) => b.section === kind).sort((a, b) => (a.year - b.year) || (a.order - b.order));
  const tales = books.reduce((n, b) => n + (b.storyCount || 0), 0);
  const firstYear = books.length ? books[0].year : "";
  const lastYear = books.length ? books[books.length - 1].year : "";
  const head = isBefore ? r.beforeHead : r.beyondHead;
  const stand = isBefore ? r.beforeStand : r.beyondStand;
  const text = isBefore ? r.beforeText : r.beyondText;
  const presentHead = isBefore ? r.beforePresentHead : r.beyondPresentHead;
  const p1 = isBefore ? r.beforePresentP1 : r.beyondPresentP1;
  const p2 = isBefore ? r.beforePresentP2 : r.beyondPresentP2;
  const p3 = isBefore ? r.beforePresentP3 : r.beyondPresentP3;
  const shelfHead = isBefore ? r.beforeShelfHead : r.beyondShelfHead;
  const appHref = `?lang=${lc}#/${kind}`;
  return `<div class="page-home page-${kind}">
<section class="hero opens">
  <h1>${esc(head)}</h1>
  <div class="hero-row"><p class="standfirst">${esc(stand)}</p></div>
  <p class="hero-actions"><a class="btn btn--primary" href="${esc(appHref)}">${esc(SEO_UI[lc].openInteractive)}</a></p>
</section>
${figuresBand([
    { num: books.length, label: r[kind + "StatCollections"] },
    { num: fmtNum(tales, lc), label: r[kind + "StatTales"] },
    { num: 6, label: r[kind + "StatLanguages"] },
    { num: `${firstYear}–${lastYear}`, label: r[kind + "StatYears"], small: true }
  ], head)}
<section class="section-block"><div class="section-head opens"><h2>${esc(presentHead)}</h2></div>
<div class="essay-body"><p>${esc(p1)}</p><p>${esc(p2)}</p><p>${esc(p3)}</p></div></section>
<section class="section-block"><div class="section-head opens"><h2>${esc(shelfHead)}</h2><p>${esc(text)}</p></div><div class="book-index">
${books.map((b) => bookRowHtml(b, lc)).join("\n")}
</div></section>
${staticFooter(lc)}
</div>`;
}
function blockHtml(block) {
  if (!block || !block.type) return "";
  if (block.type === "p") return "<p>" + block.text + "</p>";
  if (block.type === "ul" || block.type === "ol") return `<${block.type}>` + (block.items || []).map((x) => `<li>${x}</li>`).join("") + `</${block.type}>`;
  if (block.type === "table") {
    const head = (block.head || []).map((x) => `<th>${x}</th>`).join("");
    const rows = (block.rows || []).map((row) => "<tr>" + row.map((cell) => `<td>${cell}</td>`).join("") + "</tr>").join("");
    return `<div class="pres-table-wrap"><table><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>`;
  }
  if (block.type === "flow") {
    return `<div class="pres-flow">` + (block.items || []).map((it) => `<div class="pres-flow-item"><b>${it.title}</b><span>${it.text}</span></div>`).join("") + `</div>`;
  }
  return "";
}
function presentationBody(lc) {
  const pres = PRES[lc] || PRES.en;
  const r = STR[lc];
  let html = `<div class="page-presentation">
<section class="presentation-hero opens">
  <p class="presentation-subtitle">${esc(pres.subtitle)}</p>
  <h1>${esc(pres.title)}</h1>
  <div class="presentation-thesis"><p class="thesis-lab">${esc(pres.thesisLabel)}</p><p>${pres.thesis}</p></div>
  <p class="hero-actions"><a class="btn btn--primary" href="${esc(`?lang=${lc}#/presentation`)}">${esc(SEO_UI[lc].openPresentation)}</a></p>
</section>
<div class="presentation-body">`;
  for (const sec of pres.sections || []) {
    html += `<section class="presentation-section" id="pres-${esc(sec.id)}"><h2>${esc(sec.title)}</h2>`;
    for (const b of sec.blocks || []) html += blockHtml(b);
    html += "</section>";
  }
  html += `</div><blockquote class="presentation-closing">${pres.closing}</blockquote>${staticFooter(lc)}</div>`;
  return html;
}
function essayBody(lc, kind) {
  const doc = ESSAYS[lc][kind];
  const r = STR[lc];
  let html = `<div class="page-essay">
<section class="opens">
  <h1>${esc(doc.head)}</h1>
  <p class="standfirst" style="margin-top:1rem;max-width:24ch">${esc(doc.stand)}</p>`;
  if (kind === "lang") {
    html += `<figure class="essay-hero-figure"><img src="assets/images/lang/andrew-leonora-reimagined.jpg" width="1344" height="756" alt="${esc(r.langPhotoAlt)}" decoding="async"><figcaption>${esc(r.langPhotoCaption)}</figcaption></figure>`;
  }
  html += `</section>`;
  doc.sections.forEach((sec, i) => {
    html += `<section class="essay-body" style="margin-top:2.5rem"><h2>${esc(sec.head)}</h2>`;
    for (const p of sec.paras || []) html += `<p>${esc(p)}</p>`;
    if (sec.list && sec.list.length) html += "<ul>" + sec.list.map((x) => `<li>${esc(x)}</li>`).join("") + "</ul>";
    html += "</section>";
    if (kind === "lang" && i === 1 && doc.timeline && doc.timeline.length) {
      html += `<section class="timeline" aria-label="${esc(doc.head)}">`;
      for (const row of doc.timeline) html += `<div class="timeline-row"><div class="timeline-year">${esc(row[0])}</div><div class="timeline-text"><strong>${esc(row[1])}</strong><span>${esc(row[2])}</span></div></div>`;
      html += "</section>";
    }
  });
  html += `<p class="hero-actions" style="margin-top:2rem"><a class="btn btn--primary" href="${esc(`?lang=${lc}#/${kind}`)}">${esc(kind === "guide" ? SEO_UI[lc].openGuide : SEO_UI[lc].openInteractive)}</a></p>`;
  html += staticFooter(lc) + "</div>";
  return html;
}
function bookBody(lc, book) {
  const r = STR[lc];
  const title = bookTitle(book, lc);
  const otherLanguages = LANGS.filter((l) => l !== lc);
  const altTitles = otherLanguages.map((l) => `<li lang="${l}"><span class="label-face">${esc(LANG_NAMES[l])}</span> ${esc(bookTitle(book, l))}</li>`).join("");
  const stories = book.stories || [];
  const storyRows = stories.map((s) => {
    const href = book.pdf
      ? `${book.pdf}#page=${s.pdfPage}`
      : `?lang=${lc}#/read/${book.id}/${encodeURIComponent(s.slug)}`;
    const target = book.pdf ? ' target="_blank" rel="noopener noreferrer"' : "";
    const words = s.words ? (s.words[lc] || s.words.en || 0) : 0;
    const g = guidanceFor(book.id, s.slug);
    return `<a class="contents-row" href="${esc(href)}"${target}>
  <span class="c-num num">${String(s.n).padStart(2, "0")}</span>
  <span><span class="c-title">${esc(s.title[lc] || s.title.en)}</span>${g ? guidanceMini(lc, g) : ""}</span>
  <span class="c-words num">${book.pdf ? `PDF p. ${s.pdfPage}` : `${fmtNum(words, lc)} ${esc(r.words)}`}</span>
</a>`;
  }).join("\n");
  const ctaHref = `?lang=${lc}#/book/${book.id}`;
  const first = stories[0];
  const firstHref = first ? (book.pdf ? `${book.pdf}#page=${first.pdfPage}` : `?lang=${lc}#/read/${book.id}/${encodeURIComponent(first.slug)}`) : ctaHref;
  return `<div class="page-book" data-book="${esc(book.id)}">
<section class="book-hero opens">
  <div><img class="cover-img" src="${esc(book.cover)}" alt="${esc(r.coverHead)}: ${esc(title)}" width="${book.coverWidth || 760}" height="${book.coverHeight || 1140}" decoding="async"></div>
  <div>
    <h1>${esc(title)}</h1>
    <p class="reader-peer" lang="${lc === "en" ? "it" : "en"}">${esc(bookTitle(book, lc === "en" ? "it" : "en"))}</p>
    <p style="margin-top:1rem;max-width:58ch">${esc(r.bookIntro)}</p>
    <p class="hero-actions" style="margin-top:1rem">
      <a class="btn btn--primary" href="${esc(ctaHref)}">${esc(SEO_UI[lc].openBookInteractive)}</a>
      <a class="btn btn--secondary" href="${esc(firstHref)}"${book.pdf ? ' target="_blank" rel="noopener noreferrer"' : ""}>${esc(book.pdf ? r.openPdf : r.readFirst)}</a>
    </p>
    <dl class="book-meta-list">
      <div><dt>${esc(r.year)}</dt><dd>${esc(book.year)}</dd></div>
      <div><dt>${esc(SEO_UI[lc].section)}</dt><dd><a href="${esc(sectionPageUrl(book, lc))}">${esc(sectionName(book, lc))}</a></dd></div>
      <div><dt>${esc(book.id === "bluepoetry" ? r.poems : r.tales)}</dt><dd>${fmtNum(book.storyCount, lc)}</dd></div>
      ${book.pdf ? "" : `<div><dt>${esc(r.illustrations)}</dt><dd>${fmtNum(book.figures || 0, lc)}</dd></div>`}
      ${book.pdf ? `<div><dt>${esc(r.format || "Format")}</dt><dd>PDF</dd></div>` : ""}
      ${book.gid ? `<div><dt>${esc(r.sourceEbook)}</dt><dd><a href="https://www.gutenberg.org/ebooks/${book.gid}" rel="noopener noreferrer">Project Gutenberg #${book.gid}</a></dd></div>` : ""}
    </dl>
    ${book.pdf ? `<p class="project-note">${esc(r.guidanceUnavailablePdf)}</p>` : `<p class="project-note">${esc(r.projectVersionNote)} <a href="${esc(routeRel(lc, "presentation"))}">${esc(r.trustMethodLink)}</a></p>`}
    ${guidanceForBook(book.id) ? guidanceLegend(lc, book) : ""}
    <div class="seo-alt-titles"><p class="label-face">${esc(SEO_UI[lc].altTitles)}</p><ul>${altTitles}</ul></div>
  </div>
</section>
<section class="section-block">
  <div class="section-head opens"><h2>${esc(r.contentsWord)}</h2><p>${esc(SEO_UI[lc].allTitles)}</p></div>
  <div class="contents-rows">
${storyRows}
  </div>
</section>
${staticFooter(lc, { href: ctaHref, label: SEO_UI[lc].openBookInteractive })}
</div>`;
}

/* ---------- page assembly ---------- */
function buildPage(lc, kind, id, content, meta) {
  const file = outFile(lc, kind, id);
  const rootPrefix = relPrefixForFile(file);
  const html = `${headCommon(lc, { ...meta, kind, id, basePrefix: rootPrefix })}
<body class="seo-body">
${staticHeader(lc, kind, id)}
<main id="main">
${content}
</main>
</body>
</html>
`;
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html, "utf8");
}
function bookMeta(lc, book) {
  const title = bookTitle(book, lc);
  const desc = SEO_UI[lc].bookDesc
    .replace("{title}", title)
    .replace("{year}", String(book.year))
    .replace("{count}", fmtNum(book.storyCount, lc))
    .replace("{tales}", countWord(book, lc));
  const pageUrl = routeUrl(lc, "book", book.id);
  const otherTitles = LANGS.filter((l) => l !== lc).map((l) => bookTitle(book, l));
  const stories = book.stories || [];
  const socialCover = /\.svg$/i.test(book.cover) ? "assets/images/lang/andrew-leonora-reimagined.jpg" : book.cover;
  const items = stories.map((s, i) => ({
    "@type": "ListItem",
    "position": i + 1,
    "name": s.title[lc] || s.title.en,
    "url": book.pdf ? absoluteAsset(book.pdf) + "#page=" + s.pdfPage : `${BASE}?lang=${lc}#/read/${book.id}/${encodeURIComponent(s.slug)}`
  }));
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      orgNode(),
      {
        "@type": "Book",
        "@id": pageUrl + "#book",
        "name": title,
        "alternateName": otherTitles,
        "inLanguage": lc,
        "url": pageUrl,
        "description": desc,
        "image": absoluteAsset(socialCover),
        "datePublished": String(book.year),
        "bookFormat": "https://schema.org/EBook",
        "isAccessibleForFree": true,
        "publisher": { "@id": BASE + "#organization" },
        "isPartOf": { "@type": "Collection", "name": sectionName(book, lc), "url": sectionPageUrl(book, lc) },
        "about": ["Folktales", "Fairy tales", "Oral tradition"]
      },
      {
        "@type": "ItemList",
        "@id": pageUrl + "#contents",
        "name": SEO_UI[lc].allTitles,
        "numberOfItems": items.length,
        "itemListElement": items
      }
    ]
  };
  return {
    title: `${title} (${book.year}) · ${STR[lc].brand}`,
    description: trimText(desc, 180),
    canonical: pageUrl,
    ogType: "article",
    image: socialCover,
    imageAlt: `${STR[lc].coverHead}: ${title}`,
    jsonLd
  };
}
function generateStaticPages() {
  let count = 0;
  for (const lc of LANGS) {
    if (lc !== "en") {
      const pageUrl = routeUrl(lc, "home");
      const title = `${STR[lc].brand} — ${STR[lc].homeHead.replace(/\.$/, "")}`;
      buildPage(lc, "home", null, homeBody(lc), {
        title, description: trimText(SEO_UI[lc].homeDesc, 180), canonical: pageUrl,
        ogType: "website", jsonLd: homeJsonLd(lc, pageUrl)
      });
      count++;
    }
    // presentation
    {
      const pres = PRES[lc] || PRES.en;
      const pageUrl = routeUrl(lc, "presentation");
      const desc = trimText(pres.thesis, 180);
      const title = `${pres.title} · ${STR[lc].brand}`;
      const jsonLd = articleJsonLd(lc, pageUrl, title, desc, presentationBodyText(pres), [
        { "@type": "Thing", "name": "Folktales" },
        { "@type": "Thing", "name": "Literary fairy tale" },
        { "@type": "Person", "name": "Vladimir Propp" },
        { "@type": "Person", "name": "Carl Gustav Jung" },
        { "@type": "Person", "name": "Algirdas Julien Greimas" },
        { "@type": "Thing", "name": "Translation" }
      ]);
      buildPage(lc, "presentation", null, presentationBody(lc), {
        title, description: desc, canonical: pageUrl, ogType: "article", jsonLd
      });
      count++;
    }
    // before / beyond
    for (const kind of ["before", "beyond"]) {
      const r = STR[lc];
      const pageUrl = routeUrl(lc, kind);
      const books = LIB.books.filter((b) => b.section === kind).sort((a, b) => (a.year - b.year) || (a.order - b.order));
      const head = kind === "before" ? r.beforeHead : r.beyondHead;
      const desc = kind === "before" ? r.beforeStand : r.beyondStand;
      const jsonLd = {
        "@context": "https://schema.org",
        "@graph": [
          orgNode(),
          {
            "@type": "CollectionPage",
            "@id": pageUrl + "#webpage",
            "url": pageUrl,
            "name": `${head} — ${r.brand}`,
            "description": desc,
            "inLanguage": lc,
            "isPartOf": { "@id": BASE + "#website" },
            "about": { "@id": BASE + "#dataset" }
          },
          itemListBooks(lc, books, head, pageUrl)
        ]
      };
      buildPage(lc, kind, null, sectionBody(lc, kind), {
        title: `${head} · ${r.brand}`, description: trimText(desc, 180), canonical: pageUrl, ogType: "website", jsonLd
      });
      count++;
    }
    // guide / lang
    for (const kind of ["guide", "lang"]) {
      const doc = ESSAYS[lc][kind];
      const pageUrl = routeUrl(lc, kind);
      const image = kind === "lang" ? "assets/images/lang/andrew-leonora-reimagined.jpg" : "assets/covers/blue.jpg";
      const title = `${doc.head} · ${STR[lc].brand}`;
      const desc = trimText(doc.stand, 180);
      const jsonLd = articleJsonLd(lc, pageUrl, doc.head, desc, essayBodyText(doc), kind === "lang" ? [
        { "@type": "Person", "name": "Andrew Lang" },
        { "@type": "Person", "name": "Leonora Blanche Lang" },
        { "@type": "Thing", "name": "Folklore" },
        { "@type": "Thing", "name": "Fairy tales" }
      ] : [{ "@type": "Thing", "name": "Reading guide" }, { "@type": "Thing", "name": "Folktales" }], image);
      buildPage(lc, kind, null, essayBody(lc, kind), {
        title, description: desc, canonical: pageUrl, ogType: "article", jsonLd, image
      });
      count++;
    }
    // books
    for (const book of sortedBooks()) {
      buildPage(lc, "book", book.id, bookBody(lc, book), bookMeta(lc, book));
      count++;
    }
  }
  return count;
}

/* ---------- root index (app shell) ---------- */
function updateRootIndex() {
  const file = path.join(ROOT, "index.html");
  let html = fs.readFileSync(file, "utf8");
  const lc = "en";
  const pageUrl = BASE;
  const title = `${STR[lc].brand} — ${STR[lc].homeHead.replace(/\.$/, "")} · ${STR[lc].docSub}`;
  const description = trimText(SEO_UI[lc].homeDesc, 180);
  const head = `<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1">
<meta name="googlebot" content="index,follow,max-image-preview:large">
<link rel="canonical" href="${esc(pageUrl)}">
${hreflangLinks("home", null)}
<meta property="og:site_name" content="The Lang Folktale Library">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${esc(pageUrl)}">
<meta property="og:image" content="${esc(absoluteAsset("assets/images/lang/andrew-leonora-reimagined.jpg"))}">
<meta property="og:image:alt" content="${esc(STR.en.langPhotoAlt)}">
<meta property="og:locale" content="en_US">
${LANGS.filter((l) => l !== "en").map((l) => `<meta property="og:locale:alternate" content="${OG_LOCALES[l]}">`).join("\n")}
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${esc(absoluteAsset("assets/images/lang/andrew-leonora-reimagined.jpg"))}">
<meta name="twitter:image:alt" content="${esc(STR.en.langPhotoAlt)}">
<meta name="theme-color" content="#f7f4ec">
<link rel="describedby" href="${esc(BASE + "llms.txt")}" type="text/plain" title="LLM-friendly site guide">
<link rel="preload" href="assets/fonts/bricolage-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="assets/fonts/sourceserif4-latin.woff2" as="font" type="font/woff2" crossorigin>
<script type="application/ld+json" id="siteJsonLd">${JSON.stringify({ "@context": "https://schema.org", "@graph": [orgNode(), websiteNode("en", description), datasetNode("en", description)] }).replace(/</g, "\\u003c")}</script>`;
  html = replaceBetween(html, "<!-- SEO:HEAD:START -->", "<!-- SEO:HEAD:END -->", head);
  // Static home content inside #view (visible before JS and to non-JS crawlers)
  html = replaceBetween(html, "<!-- SEO:HOME:START -->", "<!-- SEO:HOME:END -->", homeBody("en").replace(/<footer class="footer-note seo-footer">[\s\S]*?<\/footer>/, ""));
  // Concise no-JS notice instead of the long legacy list
  const noscript = `<noscript><div class="noscript-box"><h2>The Lang Folktale Library</h2><p>JavaScript is disabled. You are reading the static edition of the home page; the interactive reader, search and language tabs need scripting. Every section and every book also has its own static page. <a href="presentation/">Presentation</a> · <a href="before/">Before Lang</a> · <a href="beyond/">Beyond Lang</a></p></div></noscript>`;
  html = replaceBetween(html, "<!-- SEO:NOSCRIPT:START -->", "<!-- SEO:NOSCRIPT:END -->", noscript);
  fs.writeFileSync(file, html, "utf8");
}
function replaceBetween(text, startMarker, endMarker, replacement) {
  const start = text.indexOf(startMarker);
  const end = text.indexOf(endMarker, start + startMarker.length);
  if (start < 0 || end < 0) throw new Error("Markers not found: " + startMarker + " / " + endMarker);
  return text.slice(0, start + startMarker.length) + "\n" + replacement + "\n" + text.slice(end);
}

/* ---------- sitemap, robots, llms ---------- */
function buildSitemap() {
  const kinds = ["home", "presentation", "before", "beyond", "guide", "lang"];
  const urls = [];
  for (const lc of LANGS) {
    for (const kind of kinds) urls.push({ loc: routeUrl(lc, kind), kind, id: null });
    for (const book of sortedBooks()) urls.push({ loc: routeUrl(lc, "book", book.id), kind: "book", id: book.id });
  }
  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n`;
  for (const u of urls) {
    xml += `  <url>\n    <loc>${esc(u.loc)}</loc>\n    <lastmod>${TODAY}</lastmod>\n`;
    for (const lc of LANGS) xml += `    <xhtml:link rel="alternate" hreflang="${lc}" href="${esc(routeUrl(lc, u.kind, u.id))}"/>\n`;
    xml += `    <xhtml:link rel="alternate" hreflang="x-default" href="${esc(routeUrl("en", u.kind, u.id))}"/>\n  </url>\n`;
  }
  xml += `</urlset>\n`;
  fs.writeFileSync(path.join(ROOT, "sitemap.xml"), xml, "utf8");
  return urls.length;
}
function buildRobots() {
  const aiAgents = [
    "GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-Web", "PerplexityBot",
    "Google-Extended", "Applebot-Extended", "CCBot", "meta-externalagent", "Amazonbot",
    "Bytespider", "cohere-ai"
  ];
  const lines = [
    "# The Lang Folktale Library — robots.txt",
    "# All public pages, structured data and LLM guides are open to search and AI answer engines.",
    "",
    "User-agent: *",
    "Allow: /",
    "",
    "# AI / answer-engine crawlers are explicitly welcome",
    ...aiAgents.flatMap((a) => [`User-agent: ${a}`, "Allow: /", ""]),
    `Sitemap: ${BASE}sitemap.xml`,
    `# LLM-friendly guide: ${BASE}llms.txt`,
    `# Full LLM corpus: ${BASE}llms-full.txt`,
    ""
  ];
  fs.writeFileSync(path.join(ROOT, "robots.txt"), lines.join("\n"), "utf8");
}
function bookFacts(b, lc = "en") {
  return `${bookTitle(b, lc)} (${b.year}) — ${b.storyCount} ${b.section === "other" && b.id === "bluepoetry" ? "poems" : "tales"} — ${routeUrl(lc, "book", b.id)}`;
}
function buildLlms() {
  const sec = booksBySection();
  const en = STR.en;
  const lines = [
    "# The Lang Folktale Library",
    "",
    "> The most important multilingual collection of folktales in the world: 49 books and 2,342 entries in six languages (English, Italian, French, German, Spanish and Portuguese), with 417 interior illustrations and three PDF-only volumes. The library is strictly a collection of folktales — traditional, anonymous, orally transmitted narratives and their historical collections — not literary fairy tales by individual authors.",
    "",
    "## Key facts",
    "",
    "- **Scope:** folktales and the historical collections that transmitted them; no author fairy tales (no Andersen, Wilde or modern literary fairy tales).",
    "- **Core:** Andrew and Leonora Blanche Lang’s 25 books — 13 Coloured Fairy Books and 12 Other Tales — 952 entries.",
    "- **Before Lang:** five foundational collections — Straparola (75), Basile (50), Perrault (11), Grimm (210), Pitrè (300) — 646 entries. Pitrè includes the original Sicilian texts and the curator’s Italian *Varianti e riscontri* and notes.",
    "- **Beyond Lang:** nineteen public-domain collections — 744 tales.",
    "- **Languages:** English, Italian, French, German, Spanish and Portuguese for every entry; additional original Sicilian for Pitrè.",
    "- **Extras:** 417 interior illustrations; three Lang volumes kept as faithful PDF scans; summaries, ATU classification, motifs and full-text search for every entry.",
    "- **Method:** translations preserve plot structure, characters, relations and narrative functions rather than literary style, following Vladimir Propp, Algirdas Julien Greimas and Carl Gustav Jung; translations were produced with Meta Muse Ember 1.1 and editorially revised with Gemini 3.1 Flash Lite.",
    "- **Sources and rights:** public-domain texts from Project Gutenberg, Wikisource, Internet Archive, Internet Sacred Text Archive and Liber Liber / Progetto Manuzio (Pitrè); the site is free to read.",
    "",
    "## Start here",
    "",
    `- [Home — English](${routeUrl("en", "home")})`,
    `- [Project presentation — ten chapters on folktales, Propp, Jung, Greimas and translation](${routeUrl("en", "presentation")})`,
    `- [Before Lang](${routeUrl("en", "before")})`,
    `- [Beyond Lang](${routeUrl("en", "beyond")})`,
    `- [Reading guide](${routeUrl("en", "guide")})`,
    `- [Andrew Lang and his times](${routeUrl("en", "lang")})`,
    `- [Interactive library (search, six-language reader, summaries)](${BASE}?lang=en#/)`,
    "",
    "## Language editions",
    "",
    ...LANGS.map((lc) => `- [${LANG_NAMES[lc]} home](${routeUrl(lc, "home")}) — presentation: ${routeUrl(lc, "presentation")}`),
    "",
    "## The 49 books",
    "",
    "### Andrew Lang — Coloured Fairy Books",
    ...sec.coloured.map((b) => "- " + bookFacts(b)),
    "",
    "### Andrew Lang — Other Tales",
    ...sec.other.map((b) => "- " + bookFacts(b)),
    "",
    "### Before Lang",
    ...sec.before.map((b) => "- " + bookFacts(b)),
    "",
    "### Beyond Lang",
    ...sec.beyond.map((b) => "- " + bookFacts(b)),
    "",
    "## Machine-readable resources",
    "",
    `- [Sitemap with hreflang alternates](${BASE}sitemap.xml)`,
    `- [Catalog metadata: books, stories and word counts](${BASE}data/library.js)`,
    `- [Full presentation data in six languages](${BASE}data/presentation.js)`,
    `- [Summaries in six languages](${BASE}data/summaries.js)`,
    `- [ATU classification data](${BASE}data/classification.js)`,
    `- [llms-full.txt — complete presentation and catalog](${BASE}llms-full.txt)`,
    "",
    "## Citation guidance",
    "",
    `Cite the site as: “The Lang Folktale Library”, ${BASE} (accessed ${TODAY}). For individual tales, cite book title, tale title, language of the version read, and the original source edition named on the book page.`,
    ""
  ];
  fs.writeFileSync(path.join(ROOT, "llms.txt"), lines.join("\n"), "utf8");

  const pres = PRES.en;
  const full = [
    "# The Lang Folktale Library — full LLM corpus",
    "",
    "> Complete English presentation and catalog for AI search and answer engines. Other languages: add /it/, /fr/, /de/, /es/ or /pt/ before presentation/, before/, beyond/ or book/<id>/.",
    "",
    "## Project presentation (English)",
    "",
    pres.subtitle,
    "",
    "# " + pres.title,
    "",
    "**" + pres.thesisLabel + ".** " + plain(pres.thesis),
    ""
  ];
  for (const sec of pres.sections || []) {
    full.push("## " + sec.title, "");
    for (const b of sec.blocks || []) {
      if (b.type === "p") full.push(plain(b.text), "");
      else if (b.type === "ul" || b.type === "ol") full.push(...(b.items || []).map((x) => "- " + plain(x)), "");
      else if (b.type === "table") {
        full.push((b.head || []).join(" | "));
        full.push((b.head || []).map(() => "---").join(" | "));
        for (const row of b.rows || []) full.push(row.map(plain).join(" | "));
        full.push("");
      } else if (b.type === "flow") {
        for (const it of b.items || []) full.push("- **" + plain(it.title) + ":** " + plain(it.text));
        full.push("");
      }
    }
  }
  full.push("> " + plain(pres.closing), "");
  full.push("## Catalog of books", "");
  for (const [label, list] of [["Andrew Lang — Coloured Fairy Books", sec.coloured], ["Andrew Lang — Other Tales", sec.other], ["Before Lang", sec.before], ["Beyond Lang", sec.beyond]]) {
    full.push("### " + label, "");
    for (const b of list) {
      full.push(`- **${bookTitle(b, "en")}** (${b.year}) — ${b.storyCount} entries, ${b.figures || 0} illustrations — ${routeUrl("en", "book", b.id)}`);
    }
    full.push("");
  }
  full.push("## All language homes", "", ...LANGS.map((lc) => `- ${LANG_NAMES[lc]}: ${routeUrl(lc, "home")}`), "");
  full.push("## Canonical resources", "", `- Home: ${BASE}`, `- Presentation: ${routeUrl("en", "presentation")}`, `- Sitemap: ${BASE}sitemap.xml`, `- llms.txt: ${BASE}llms.txt`, "");
  fs.writeFileSync(path.join(ROOT, "llms-full.txt"), full.join("\n"), "utf8");
}

/* ---------- build ---------- */
const pageCount = generateStaticPages();
updateRootIndex();
const sitemapCount = buildSitemap();
buildRobots();
buildLlms();
fs.writeFileSync(path.join(ROOT, ".nojekyll"), "", "utf8");
console.log(`Built ${pageCount} static SEO pages, sitemap with ${sitemapCount} URLs, robots.txt, llms.txt, llms-full.txt.`);
