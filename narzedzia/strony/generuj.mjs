// Generator stron statycznych artykułów i case studies z arkusza CMS.
// Uruchomienie z katalogu głównego repo:  node narzedzia/strony/generuj.mjs
// Tworzy: artykul-<slug>.html, case-study-<slug>.html, strony z przekierowaniem (PRZEKIEROWANIA), js/km-strony.js, sitemap.xml.
// Treść w HTML (widoczna dla botów bez JS); szablon = artykul.html / case-study.html.
import { readFileSync, writeFileSync, readdirSync, unlinkSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { parseHTML } from "linkedom";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const SITE = "https://krzysztofmiotk.pl/";
const SHEET = "https://docs.google.com/spreadsheets/d/1sxqitjESZckLXDduOcaM3FIkbyvKlIe5VNhwG-dSYdw/export?format=csv&gid=";
const PERSON_ID = SITE + "#krzysztof-miotk";
const AUTHOR = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: "Krzysztof Miotk",
  jobTitle: "Badacz UX i strateg biznesowy",
  url: SITE,
  sameAs: ["https://www.linkedin.com/in/miotkkrzysztof/", "https://www.instagram.com/krzysiek_miotk/", "https://open.spotify.com/show/1SOUA8UPfusGYKE1oj2YTC", "https://www.wikidata.org/wiki/Q139850887", "https://cdv.pl/osoby/krzysztof-miotk-2/"],
  worksFor: { "@type": "Organization", "@id": "https://quale.agency/#organization", name: "Quale", url: "https://quale.agency/" },
};
// Widoczna lista linków w stopce każdej strony: prawdziwe <a href> w HTML dla botów bez JavaScriptu
// (menu i kafelki dostają linki dopiero w przeglądarce, w pen-fx.js). Wstawiana między znacznikami, więc idempotentna.
const MAPA = [["Strona główna", "/"], ["Usługi", "/uslugi.html"], ["Badania UX", "/badania-ux.html"], ["Strategia w biznesie", "/strategia-w-biznesie.html"], ["Audyt UX", "/audyt-ux.html"],
  ["Segmentacja klientów", "/segmentacja-klientow.html"], ["Zewnętrzny dyrektor UX", "/dyrektor-ux.html"],
  ["Konsultacje i mentoring", "/konsultacje-i-mentoring.html"], ["Wystąpienia i szkolenia", "/wystapienia-i-szkolenia.html"],
  ["Artykuły", "/artykuly.html"], ["Case studies", "/case-studies.html"], ["Kontakt", "/kontakt.html"], ["Polityka prywatności", "/polityka-prywatnosci/"]];
const MAPA_HTML = '<!--km-mapa--><nav class="km-mapa" id="km-mapa" aria-label="Mapa strony">' +
  MAPA.map(([t, u]) => `<a href="${u}">${t}</a>`).join("") + "</nav><!--/km-mapa-->";
const withMapa = (html) => {
  const clean = html.replace(/<!--km-mapa-->[\s\S]*?<!--\/km-mapa-->\r?\n?/g, "");
  return clean.replace(/<\/body>/i, MAPA_HTML + "\n</body>");
};
// Ramka autora pod treścią (wzór: Jakub Biel). Notka z sekcji „## O autorze” w treści, inaczej domyślna.
const AUTOR_BIO = "Badacz UX i strateg biznesowy, CEO Quale. Przeprowadził ponad 2500 sesji badawczych dla e-commerce, marketplace'ów, SaaS i ubezpieczeń.";
const AUTOR_KLIENCI = "BLIK, mBank, Santander Bank Polska, OLX, OtoMoto, ERLI, mObywatel, Reserved, G2A.";
// Nota o pomocy AI pod artykułami (decyzja Krzysztofa 15.12.2026).
const AUTOR_NOTA_AI = "Merytoryka tekstu pochodzi ode mnie i z rozmów ze mną. Redakcja tekstu jest wspierana przez AI.";
const AUTOR_LINKI = [
  ["linkedin", "https://www.linkedin.com/in/miotkkrzysztof/"],
  ["podcast UX po Godzinach", "https://open.spotify.com/show/1SOUA8UPfusGYKE1oj2YTC", "https://www.wikidata.org/wiki/Q139850887", "https://cdv.pl/osoby/krzysztof-miotk-2/"],
  ["instagram", "https://www.instagram.com/krzysiek_miotk/"],
  ["quale.agency", "https://quale.agency/"],
];
// Wideo na końcu treści (było na sztywno w js/case-study.js)
const KM_VIDEO = {
  "archetypy-behawioralne-olx-segmentacja-klienta": "-c_febSOoNk",
  // 21.12.2026: dwa case'y OLX połączone w jeden; treść i wideo (Infoshare 2023) jak na quale.agency/work/olx-segmentacja
  "olx-segmentacja-klientow": "-g8xH4NT6cA",
  "zarzadzanie-ux-case-study-start-upu-finansowego": "YdD2xazGUQw",
};
// Stare adresy połączonych albo przeniesionych tekstów → nowy slug (a = artykuł, c = case study).
// Cel w tym samym typie to sam slug; cel w drugim typie ma przedrostek „a:” albo „c:” (tekst przeniesiony między kartami arkusza).
// Działa dopiero, gdy starego sluga nie ma już w swojej karcie arkusza, a cel jest: pod starym adresem zostaje wtedy strona
// z przekierowaniem (GitHub Pages nie robi 301), a js/km-strony.js przenosi stare adresy ?slug=.
// Wpisów nie usuwamy: stare linki żyją w mailach kursów i na innych stronach.
const PRZEKIEROWANIA = {
  c: {
    "archetypy-behawioralne-olx-segmentacja-klienta": "olx-segmentacja-klientow", // 21.12.2026: ten sam projekt OLX
    "xtb-optymalizacja-sciezek": "a:xtb-optymalizacja-sciezek", // 21.12.2026: XTB to artykuł, nie case study (Krzysztof)
  },
};
const TYPES = [
  { key: "a", gid: "0", tpl: "artykul.html", prefix: "artykul-", list: "artykuly.html", section: "kategoria", label: "Artykuł" },
  { key: "c", gid: "770001", tpl: "case-study.html", prefix: "case-study-", list: "case-studies.html", section: "branza", label: "Case study" },
];
const STATIC_PAGES = ["", "uslugi.html", "badania-ux.html", "strategia-w-biznesie.html", "dyrektor-ux.html", "segmentacja-klientow.html", "audyt-ux.html",
  "konsultacje-i-mentoring.html", "wystapienia-i-szkolenia.html", "artykuly.html", "case-studies.html", "kontakt.html", "polityka-prywatnosci/"];

// --- te same reguły co w js/artykul.js ---
function parseCSV(text) {
  const rows = []; let row = [], cell = "", q = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (q) { if (ch === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += ch; }
    else if (ch === '"') q = true;
    else if (ch === ",") { row.push(cell); cell = ""; }
    else if (ch === "\n") { row.push(cell.replace(/\r$/, "")); rows.push(row); row = []; cell = ""; }
    else cell += ch;
  }
  if (cell.length || row.length) { row.push(cell.replace(/\r$/, "")); rows.push(row); }
  return rows;
}
function toObjects(rows) {
  const head = rows[0].map((h) => h.trim().toLowerCase());
  return rows.slice(1).filter((r) => r.join("").trim()).map((r) => {
    const o = {}; head.forEach((h, i) => { o[h] = (r[i] || "").trim(); }); return o;
  });
}
const fmtDate = (d) => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(d || ""); return m ? `${m[3]}.${m[2]}.${m[1]}` : d || ""; };
const docLink = (s) => /^https:\/\/docs\.google\.com\/document\//.test((s || "").trim());
function validBody(raw) {
  raw = (raw || "").trim();
  if (!raw) return "";
  if (/\.(docx?|pdf|pages|md|txt)\s*$/i.test(raw)) return "";
  if (raw.length < 120 && raw.indexOf("\n") === -1) return "";
  return raw;
}
// Miękki enter z Dokumentu (Shift+Enter) apps-script/cms.gs zapisuje w tresc_md jako „\r”.
// Zamieniamy go na zwykłą nową linię, bo przeglądarka pokazałaby go jako spację i dwa akapity zlałyby się w jeden.
const pickTresc = (t) => (t ? validBody(docLink(t.tresc) ? t.tresc_md : t.tresc) : "").replace(/\r\n?/g, "\n");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const attr = (s) => esc(s || "").replace(/"/g, "&quot;");
function rich(s) {
  const nb = /(^|[\s („>])([aiouwzAIOUWZ]) /g;
  s = s.replace(nb, "$1$2 ").replace(nb, "$1$2 ");
  // „~~” tuż przed liczbą to przybliżenie wpisane podwójnie, nie przekreślenie (tego generator i tak nie obsługuje).
  s = s.replace(/~~(?=\d)/g, "~");
  // „…40%.**.” – kropka w pogrubieniu i druga zaraz za nim (ślad po edycji w Dokumencie) to jedna kropka
  s = s.replace(/\.\*\*\.(?=\s|$)/g, ".**");
  return esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(ITAL, "$1<em>$2</em>").replace(LINK, (m, t, u) => {
    const ext = /^https?:\/\//.test(u) && !u.startsWith(SITE);
    return `<a href="${u.replace(/"/g, "&quot;")}"${ext ? ' target="_blank" rel="noopener"' : ""}>${t}</a>`;
  });
}
// Linki w treści: [tekst](adres) – adres pełny (https://…) albo strona serwisu (artykul-….html, badania-ux.html, kontakt.html#…).
const LINK = /\[([^\]\n]+)\]\(((?:https?:\/\/|\.\/)[^)\s]+|[a-z0-9][a-z0-9-]*\.html(?:#[\w-]+)?|#[a-z0-9-]+)\)/g;
// Kursywa: *tekst* (pojedyncza gwiazdka z obu stron, bez spacji przy gwiazdkach), np. przykładowy wiersz tabeli.
const ITAL = /(^|[^*\p{L}\p{N}])\*(?![\s*])([^*\n]*?[^\s*])\*(?![*\p{L}\p{N}])/gu;
const plain = (s) => (s || "").replace(/\*\*/g, "").replace(ITAL, "$1$2").replace(LINK, "$1");
// kotwica śródtytułu: link [tekst](#dlaczego-…) w treści
const kotwica = (t) => plain(t).toLowerCase().replace(/ł/g, "l").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
const slugOk = (s) => /^[a-z0-9]+(-[a-z0-9]+)*$/.test(s);

async function load(gid) {
  const r = await fetch(SHEET + gid);
  if (!r.ok) throw new Error(`arkusz gid=${gid}: HTTP ${r.status}`);
  const rows = toObjects(parseCSV(await r.text())).filter((a) => a.tytul && a.slug).map(podglad);
  // podgląd nowych, jeszcze niewpisanych do arkusza tekstów: <folder>/<slug>.json (pola wiersza + "gid") i <slug>.md
  const dir = process.env.KM_PODGLAD;
  if (dir) for (const f of readdirSync(dir).filter((x) => x.endsWith(".json"))) {
    const m = JSON.parse(readFileSync(join(dir, f), "utf8"));
    if (String(m.gid) === String(gid) && m.slug && !rows.some((a) => a.slug === m.slug)) rows.push(podglad({ ...m }));
  }
  return rows;
}
// Podgląd przed publikacją: KM_PODGLAD=<folder> podmienia treść wiersza plikiem <folder>/<slug>.md
// (tylko lokalnie; automat na GitHubie tej zmiennej nie ustawia, więc bierze treść z arkusza).
function podglad(a) {
  const dir = process.env.KM_PODGLAD;
  if (dir && existsSync(join(dir, a.slug + ".json"))) Object.assign(a, JSON.parse(readFileSync(join(dir, a.slug + ".json"), "utf8")));
  if (dir && existsSync(join(dir, a.slug + ".md"))) {
    a.tresc = "https://docs.google.com/document/d/podglad";
    a.tresc_md = readFileSync(join(dir, a.slug + ".md"), "utf8");
  }
  return a;
}

function build(T, tplHtml, meta) {
  const { document } = parseHTML(tplHtml);
  const url = SITE + T.prefix + meta.slug + ".html";
  const title = meta.tytul_seo || `${plain(meta.tytul)} — Krzysztof Miotk`;
  const desc = meta.opis_seo || meta.zajawka || "";
  document.documentElement.setAttribute("data-km-slug", meta.slug);
  document.querySelector("title").textContent = title;
  const set = (sel, v) => { const el = document.querySelector(sel); if (el) el.setAttribute("content", v); };
  set('meta[name="description"]', desc);
  set('meta[property="og:title"]', title);
  set('meta[property="og:description"]', desc);
  set('meta[property="og:url"]', url);
  if (meta.ukryta) set('meta[name="robots"]', "noindex, nofollow");
  document.querySelector('link[rel="canonical"]').setAttribute("href", url);
  const ld = document.createElement("script");
  ld.setAttribute("type", "application/ld+json");
  const art = {
    "@context": "https://schema.org", "@type": "Article",
    headline: plain(meta.tytul), description: desc, url, mainEntityOfPage: url,
    datePublished: meta.data || undefined,
    // kolumna „aktualizacja” (RRRR-MM-DD) w arkuszu jest opcjonalna; bez niej data zmiany = data publikacji
    dateModified: meta.aktualizacja || meta.data || undefined,
    articleSection: meta[T.section] || undefined,
    inLanguage: "pl-PL", author: AUTHOR, publisher: { "@id": PERSON_ID },
    image: SITE + "assets/img/krzysztof-prelekcja.jpg",
  };
  if (T.key === "c" && meta.klient) art.about = { "@type": "Organization", name: meta.klient };
  ld.textContent = JSON.stringify(art);
  document.head.appendChild(ld);

  const q = (n, root = document) => root.querySelector(`[data-pencil-name="${n}"]`);
  const bc3 = q("bc3"); if (bc3) bc3.textContent = meta.tytul.length > 46 ? meta.tytul.slice(0, 44) + "…" : meta.tytul;
  const kat = q("KatT"); if (kat) kat.textContent = (meta[T.section] || "").toUpperCase();
  const akt = meta.aktualizacja && meta.aktualizacja !== meta.data ? `  ·  ZAKTUALIZOWANO ${fmtDate(meta.aktualizacja)}` : "";
  const dt = q("DataT"); if (dt) dt.textContent = `${fmtDate(meta.data)}${akt}  ·  ${meta.czas_czytania || ""} MIN CZYTANIA`;
  const h1 = q("H1"); if (h1) h1.innerHTML = rich(meta.tytul);

  const bodyC = q("Artykuł Body");
  const tplP = q("p", bodyC), tplH2 = q("h2", bodyC), tplLi = q("li", bodyC);
  // Śródtytuły jako prawdziwe <h2>/<h3> (dla botów i czytników ekranu, WCAG 1.3.1), z atrybutami i stylem szablonu,
  // więc CSS ([data-pencil-name="h2"], .km-h3) i wygląd się nie zmieniają.
  const heading = (tag) => {
    const el = document.createElement(tag);
    for (const a of tplH2.attributes) el.setAttribute(a.name, a.value);
    el.style.margin = "0";
    return el;
  };
  const mk = {
    p: (t) => { const el = tplP.cloneNode(false); el.innerHTML = rich(t); return el; },
    h2: (t) => { const el = heading("h2"); el.id = kotwica(t); el.style.scrollMarginTop = "84px"; el.innerHTML = rich(t); el.style.paddingTop = "14px"; return el; },
    li: (t) => { const el = tplLi.cloneNode(true); const x = q("liT", el); if (x) x.innerHTML = rich(t); return el; },
    h3: (t) => { const el = heading("h3"); el.id = kotwica(t); el.style.scrollMarginTop = "84px"; el.innerHTML = rich(t); el.className = "km-h3"; el.style.paddingTop = "6px"; el.style.fontSize = "21px"; el.style.whiteSpace = "normal"; return el; },
    // „> ” w treści: wyróżnienie (fioletowa ramka); cytat „…” dostaje znacznik <blockquote>, wygląd ten sam
    wyr: (t) => { const el = document.createElement(/^\s*[„"“]/.test(t) ? "blockquote" : "div"); el.className = "km-wyr"; el.innerHTML = rich(t); return el; },
    tab: (rows) => {
      const cells = (l) => l.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((c) => c.trim());
      const body = rows.filter((l) => !/^\|?\s*:?-{2,}/.test(l.trim()));
      const [head, ...rest] = body.map(cells);
      const el = document.createElement("div"); el.className = "km-tab";
      el.innerHTML = "<table><thead><tr>" + head.map((c) => "<th>" + rich(c) + "</th>").join("") + "</tr></thead><tbody>" +
        rest.map((r) => "<tr>" + r.map((c, i) => '<td data-k="' + attr(plain(head[i] || "")) + '">' + rich(c) + "</td>").join("") + "</tr>").join("") + "</tbody></table>";
      return el;
    },
  };
  while (bodyC.firstChild) bodyC.removeChild(bodyC.firstChild);
  let md = pickTresc(meta), bio = AUTOR_BIO, klienci = AUTOR_KLIENCI;
  const oa = /(^|\n)## O autorze[^\n]*\n([\s\S]*?)(?=\n## |$)/.exec(md);
  if (oa) {
    md = md.slice(0, oa.index) + md.slice(oa.index + oa[0].length);
    let t = oa[2].trim().replace(/\s*\n\s*/g, " ").replace(/^Krzysztof Miotk\s*[-–—]\s*/, "");
    t = t.charAt(0).toUpperCase() + t.slice(1);
    const kl = /\s*Pracował m\.in\. dla (.+)$/.exec(t);
    if (kl) { klienci = AUTOR_KLIENCI; t = t.slice(0, kl.index); }
    else klienci = "";
    bio = t;
  }
  const faq = [];
  const fq = /(^|\n)## (Najczęstsze pytania|FAQ)[^\n]*\n([\s\S]*?)(?=\n## |$)/.exec(md);
  if (fq) fq[3].split(/\n\s*\n/).forEach((b) => {
    b = b.trim(); if (!b) return;
    if (/^### /.test(b)) faq.push({ q: plain(b.slice(4).trim()), a: [] });
    else if (faq.length) faq[faq.length - 1].a.push(plain(b).replace(/^- /gm, "").replace(/\n/g, " "));
  });
  if (faq.length) {
    const fl = document.createElement("script");
    fl.setAttribute("type", "application/ld+json");
    fl.textContent = JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", inLanguage: "pl-PL",
      mainEntity: faq.filter((x) => x.a.length).map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a.join(" ") } })) });
    document.head.appendChild(fl);
  }
  // --- Treść → lista klocków (kolejność i reguły jak dotąd), dopiero potem HTML ---
  const tokens = [];
  md.split(/\n\s*\n/).forEach((block) => {
    // Linia złożona z samych gwiazdek („****”) to puste pogrubienie z Dokumentu, więc ją pomijamy.
    block = block.split("\n").filter((l) => !/^\s*\*{2,}\s*$/.test(l)).join("\n").trim(); if (!block) return;
    if (block.indexOf("### ") === 0 && block.indexOf("\n") === -1) { tokens.push({ t: "h3", x: block.slice(4) }); return; }
    if (block.indexOf("## ") === 0 && block.indexOf("\n") === -1) { tokens.push({ t: "h2", x: block.slice(3) }); return; }
    const lines = block.split("\n");
    if (lines.every((l) => /^>/.test(l.trim()))) { tokens.push({ t: "wyr", x: lines.map((l) => l.trim().replace(/^>\s?/, "")).join(" ") }); return; }
    if (lines.length > 1 && lines.every((l) => /^\|/.test(l.trim()))) { tokens.push({ t: "tab", rows: lines }); return; }
    if (lines.every((l) => /^- /.test(l.trim()))) { lines.forEach((l) => tokens.push({ t: "li", x: l.trim().slice(2) })); return; }
    lines.forEach((l) => {
      if (/^### /.test(l)) tokens.push({ t: "h3", x: l.slice(4) });
      else if (/^## /.test(l)) tokens.push({ t: "h2", x: l.slice(3) });
      else if (/^- /.test(l.trim())) tokens.push({ t: "li", x: l.trim().slice(2) });
      else tokens.push({ t: "p", x: l });
    });
  });
  // Dokument zaczyna się czasem od tytułu, a ten stoi już w H1, więc nagłówka z tytułem nie powtarzamy.
  // Zdanie zapisane stylem nagłówka (długie, z kropką na końcu) jest akapitem.
  const slowa = (s) => plain(s).toLowerCase().match(/[a-ząćęłńóśźż0-9]+/g) || [];
  if (tokens[0] && /^h[23]$/.test(tokens[0].t)) {
    const a = slowa(tokens[0].x), b = slowa(meta.tytul);
    if (a.filter((w) => b.includes(w)).length / Math.max(a.length, b.length, 1) >= 0.8) tokens.shift();
  }
  tokens.forEach((k) => { if (/^h[23]$/.test(k.t) && k.x.length > 120 && /\.\s*$/.test(k.x)) k.t = "p"; });
  // Obrazy i wykresy wpisywane w treści jako zwykłe akapity (da się je wpisać w Dokumencie Google):
  //   [obraz: plik.png | Podpis pod obrazem]      → plik z assets/tresc/<slug>/ (albo pełna ścieżka / adres)
  //   [wykres: Tytuł wykresu]                      → kolejne akapity „Etykieta | 82%” to słupki,
  //   Źródło: …                                     → opcjonalny podpis zaraz pod słupkami
  const RE_IMG = /^(?:!\[([^\]]*)\]\(([^)\s]+)\)|\[obraz:\s*([^|\]]+?)\s*(?:\|\s*([^\]]*))?\])$/i;
  const RE_WYK = /^\[wykres(?::\s*([^\]]*))?\]$/i;
  const RE_SLUPEK = /^(.+?)\s*\|\s*(\d+(?:[.,]\d+)?)\s*([^|]*)$/;
  const imgSize = (src) => {
    try {
      const b = readFileSync(join(ROOT, src));
      if (b.toString("ascii", 1, 4) === "PNG") return [b.readUInt32BE(16), b.readUInt32BE(20)];
      if (b.toString("ascii", 0, 4) === "RIFF" && b.toString("ascii", 8, 12) === "WEBP") {
        const k = b.toString("ascii", 12, 16);
        if (k === "VP8X") return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
        if (k === "VP8 ") return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
        if (k === "VP8L") { const v = b.readUInt32LE(21); return [1 + (v & 0x3fff), 1 + ((v >> 14) & 0x3fff)]; }
      }
      if (b[0] === 0xff && b[1] === 0xd8) for (let o = 2; o + 9 < b.length;) {
        if (b[o] !== 0xff) { o++; continue; }
        const mk = b[o + 1], len = b.readUInt16BE(o + 2);
        if (mk >= 0xc0 && mk <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(mk)) return [b.readUInt16BE(o + 7), b.readUInt16BE(o + 5)];
        o += 2 + len;
      }
    } catch { console.warn(`${meta.slug}: brak pliku obrazu ${src}`); }
    return null;
  };
  const toks = [];
  for (let i = 0; i < tokens.length; i++) {
    const tk = tokens[i], x = tk.t === "p" ? tk.x.trim() : "";
    const im = x && RE_IMG.exec(x), wy = x && RE_WYK.exec(x);
    if (im) {
      const file = (im[2] || im[3]).trim(), alt = (im[2] ? im[1] : im[4] || "").trim();
      const src = /^(https?:)?\/\//.test(file) || file.includes("/") ? file : `assets/tresc/${meta.slug}/${file}`;
      toks.push({ t: "img", src, alt, cap: !im[2], size: /^(https?:)?\/\//.test(src) ? null : imgSize(src) });
    } else if (wy) {
      const w = { t: "wyk", title: (wy[1] || "").trim(), rows: [], src: "" };
      while (tokens[i + 1] && tokens[i + 1].t === "p" && RE_SLUPEK.test(tokens[i + 1].x.trim())) {
        const m = RE_SLUPEK.exec(tokens[++i].x.trim());
        w.rows.push({ l: m[1], v: parseFloat(m[2].replace(",", ".")), txt: m[2] + (m[3] || "").trim().replace(/^(?!%)/, " ").trimEnd(), pct: (m[3] || "").trim() === "%" });
      }
      if (tokens[i + 1] && tokens[i + 1].t === "p" && /^(Źródło|Podpis):/i.test(tokens[i + 1].x.trim())) w.src = tokens[++i].x.trim().replace(/^Podpis:\s*/i, "");
      if (w.rows.length) toks.push(w); else toks.push(tk);
    } else toks.push(tk);
  }
  const node = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const add = (parent, ...els) => { els.flat().forEach((e) => e && parent.appendChild(e)); return parent; };
  mk.fig = (tk) => {
    const f = node("figure", "km-fig");
    // obraz węższy niż kolumna tekstu (720 px) zostaje w swojej szerokości, bez rozciągania i rozmycia
    f.innerHTML = `<img src="${attr(tk.src)}" alt="${attr(plain(tk.alt))}" loading="lazy"${tk.size ? ` width="${tk.size[0]}" height="${tk.size[1]}"` : ""}${tk.size && tk.size[0] < 720 ? ` style="width:${tk.size[0]}px;max-width:100%"` : ""}>` +
      (tk.alt && tk.cap ? `<figcaption>${rich(tk.alt)}</figcaption>` : "");
    return f;
  };
  mk.figs = (list) => (list.length === 1 ? mk.fig(list[0]) : add(node("section", "km-figs km-figs-" + Math.min(list.length, 3)), list.map(mk.fig)));
  mk.wyk = (tk) => {
    const max = tk.rows.every((r) => r.pct) ? 100 : Math.max(...tk.rows.map((r) => r.v)) || 1;
    const f = node("figure", "km-wykres");
    f.innerHTML = (tk.title ? `<figcaption>${rich(tk.title)}</figcaption>` : "") + "<ul>" +
      tk.rows.map((r) => `<li><span class="km-wykres-l">${rich(r.l)}</span><span class="km-wykres-b"><i style="width:${Math.max(1, Math.round((r.v / max) * 1000) / 10)}%"></i></span><span class="km-wykres-v">${esc(r.txt)}</span></li>`).join("") +
      "</ul>" + (tk.src ? `<p class="km-wykres-zr">${rich(tk.src)}</p>` : "");
    return f;
  };
  // Zwykły układ (artykuły): klocek po klocku, jak dotąd.
  const flat = (list) => {
    for (let i = 0; i < list.length; i++) {
      const tk = list[i];
      if (tk.t === "img") { const g = [tk]; while (list[i + 1] && list[i + 1].t === "img") g.push(list[++i]); bodyC.appendChild(mk.figs(g)); }
      else if (tk.t === "wyk") bodyC.appendChild(mk.wyk(tk));
      else if (tk.t === "tab") bodyC.appendChild(mk.tab(tk.rows));
      else bodyC.appendChild(mk[tk.t](tk.x));
    }
  };
  if (T.key !== "c") flat(toks);
  else {
    // --- Case study: te same treści, ale sekcje rozpoznane po nazwie dostają formę wizualną ---
    // (liczby → kafle, proces → oś kroków, ograniczenia i efekty → karty, cytaty → wyróżnione, lekcja → ramka).
    const kind = (t) => {
      t = t.trim();
      if (/^(dodatkowe\s+)?ograniczenia/i.test(t)) return "ogr";
      if (/^(projekt\s+)?w liczbach/i.test(t)) return "liczby";
      if (/^(jak wyglądał proces|jak pracowaliśmy|proces)\b/i.test(t)) return "proces";
      if (/^(efekty|wyniki|rezultaty)\b/i.test(t)) return "efekty";
      if (/^(co zrobił(a)?bym|czego nauczył|wnioski|lekcj)/i.test(t)) return "lekcja";
      if (/^(rekomendacja|opinia) klienta/i.test(t)) return "rek";
      if (/^(problem|wyzwanie)/i.test(t)) return "problem";
      if (/^(z czym przysz|czego się dowiedzieli|co pokazał|dlaczego|najczęstsze pytania|faq|zobacz|posłuchaj|źródła|o kliencie|o projekcie|metod|zespół|podsumowanie)/i.test(t)) return "txt";
      return "";
    };
    const ids = new Set();
    const idOf = (t) => { let id = idRaw(t) || "sekcja", n = 2; while (ids.has(id)) id = idRaw(t) + "-" + n++; ids.add(id); return id; };
    const idRaw = (t) => plain(t).toLowerCase().replace(/ł/g, "l").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
    const secs = [{ kind: "lead", title: "", items: [], tok: [] }];
    let cur = secs[0];
    for (const tk of toks) {
      if (tk.t === "h2" || tk.t === "h3") {
        const txt = plain(tk.x).trim(), num = /^(\d+)[.)]\s+/.exec(txt), k = kind(txt);
        if (cur.kind === "proces" && num) { cur.items.push({ n: num[1], title: tk.x.replace(/^\s*\d+[.)]\s+/, ""), tok: [] }); continue; }
        if (cur.kind === "efekty" && !num && (!k || (k === "txt" && tk.t === "h3"))) { cur.items.push({ title: tk.x, tok: [] }); continue; }
        cur = { kind: k || "txt", title: tk.x, items: [], tok: [] }; secs.push(cur); continue;
      }
      (cur.items.length ? cur.items[cur.items.length - 1].tok : cur.tok).push(tk);
    }
    const RE_CYTAT = /^[„"“]([\s\S]+?)[”"“]\s*(?:\(([^()]+)\))?$/;
    const stat = (x) => {
      let m = /^\*\*(.+?)\*\*\s*(.+)$/.exec(x);
      if (m && m[1].length <= 16) return { n: m[1], l: m[2] };
      const all = /^\*\*(.+)\*\*$/.exec(x), txt = all ? all[1] : x;
      m = /^(.*?)\s+((?:~+|ok\.\s|blisko\s|ponad\s)?\d+(?:[.,]\d+)?\s?%)\.?$/.exec(txt);
      if (m) return { n: m[2], l: m[1].replace(/\s+o$/, "") };
      m = /^(\d[\d\s.,]*\+?)\s+(.+)$/.exec(txt);
      if (m && !all) return { n: m[1].trim(), l: m[2] };
      return { n: "", l: txt };
    };
    const lists = {
      ul: (xs) => add(node("ul", "km-cs-ul"), xs.map((x) => node("li", "", rich(x)))),
      check: (xs) => add(node("ul", "km-cs-check"), xs.map((x) => node("li", "", rich(x)))),
      liczby: (xs) => add(node("ul", "km-cs-liczby"), xs.map((x) => {
        const s = stat(x);
        return node("li", s.n ? "" : "km-cs-liczby-t", (s.n ? `<strong>${rich(s.n)}</strong>` : "") + `<span>${rich(s.l)}</span>`);
      })),
      ogr: (xs) => add(node("ul", "km-cs-ogr"), xs.map((x) => {
        const m = /^\*\*(.+?)\*\*([:.]?)\s*(.*)$/.exec(x);
        if (m && m[3] && m[1].length <= 90 && (m[2] || /[.:!?]$/.test(m[1])) && !/\*\*/.test(m[3]))
          return node("li", "", `<strong>${rich(m[1].replace(/[.:]$/, ""))}</strong><span>${rich(m[3].charAt(0).toUpperCase() + m[3].slice(1))}</span>`);
        return node("li", "", `<span>${rich(x)}</span>`);
      })),
    };
    // Klocki → elementy; top = bezpośrednio w kolumnie tekstu (akapity w stylu szablonu), inaczej wnętrze karty.
    const flow = (list, top, li = "ul") => {
      const out = [];
      for (let i = 0; i < list.length; i++) {
        const tk = list[i];
        if (tk.t === "li") { const xs = [tk.x]; while (list[i + 1] && list[i + 1].t === "li") xs.push(list[++i].x); out.push(lists[li](xs)); }
        else if (tk.t === "img") { const g = [tk]; while (list[i + 1] && list[i + 1].t === "img") g.push(list[++i]); out.push(mk.figs(g)); }
        else if (tk.t === "wyk") out.push(mk.wyk(tk));
        else if (tk.t === "tab") out.push(mk.tab(tk.rows));
        else if (tk.t === "wyr") out.push(mk.wyr(tk.x));
        else if (tk.t === "p") {
          const c = RE_CYTAT.exec(tk.x.trim());
          if (c) {
            let kto = c[2] ? esc(c[2]) : "";
            const nx = list[i + 1];
            if (!kto && nx && nx.t === "p" && /^\*\*[^*]+\*\*/.test(nx.x.trim()) && nx.x.length < 160) { kto = rich(nx.x.trim()); i++; }
            // podpis pod opinią jak w opiniach na stronach usług: „Stanowisko @Firma” (bez spacji po @)
            kto = kto.replace(/(^|\s)@\s+(?=\S)/g, "$1@");
            out.push(node("blockquote", "km-cs-cytat", `<p>${rich(c[1].trim())}</p>` + (kto ? `<footer>${kto}</footer>` : "")));
          } else out.push(top ? mk.p(tk.x) : node("p", "", rich(tk.x)));
        } else out.push(top ? mk[tk.t](tk.x) : node("h4", "", rich(tk.x)));
      }
      return out;
    };
    const toc = [];
    const head = (s) => { const h = mk.h2(s.title); h.id = idOf(s.title); toc.push([h.id, plain(s.title)]); return h; };
    const parts = [];
    for (const s of secs) {
      if (s.kind === "lead") { parts.push(...flow(s.tok, true)); parts.push("BOK"); continue; }
      if (s.kind === "lekcja" || s.kind === "rek") {
        const h = node("h2", "", rich(s.title)); h.id = idOf(s.title); toc.push([h.id, plain(s.title)]);
        parts.push(add(node("section", "km-cs-" + s.kind), h, flow(s.tok, false)));
        continue;
      }
      parts.push(head(s));
      if (s.kind === "proces" && s.items.length > 1) {
        parts.push(...flow(s.tok, true));
        parts.push(add(node("ol", "km-cs-pasek"), s.items.map((it, i) =>
          node("li", "", `<a href="#krok-${i + 1}"><span class="km-cs-nr">${esc(it.n)}</span><span class="km-cs-pasek-t">${rich(it.title)}</span></a>`))));
        parts.push(add(node("ol", "km-cs-proces"), s.items.map((it, i) => {
          const li = node("li", "", `<span class="km-cs-nr" aria-hidden="true">${esc(it.n)}</span>`); li.id = `krok-${i + 1}`;
          return add(li, add(node("section", ""), node("h3", "", rich(it.title)), flow(it.tok, false)));
        })));
      } else if (s.kind === "efekty") {
        parts.push(...flow(s.tok, true, "check"));
        if (s.items.length) parts.push(add(node("ul", "km-cs-efekty"), s.items.map((it) => add(node("li", ""), node("h3", "", rich(it.title)), flow(it.tok, false)))));
      } else {
        parts.push(...flow(s.tok, true, s.kind === "ogr" || s.kind === "liczby" ? s.kind : s.kind === "problem" ? "ogr" : "ul"));
        // sekcja „Proces” bez numerowanych kroków albo inne podtytuły w zwykłej sekcji
        s.items.forEach((it) => { parts.push(mk.h3((it.n ? it.n + ". " : "") + it.title)); parts.push(...flow(it.tok, true)); });
      }
    }
    // Boczna karta projektu i spis treści (na szerokim ekranie z prawej, przyklejone; na wąskim krótki pasek pod wstępem).
    const dane = [["Klient", meta.klient], ["Branża", meta.branza], ["Zakres", meta.zakres], ["Czas trwania", meta.czas_trwania]].filter(([, v]) => v);
    const bok = node("aside", "km-cs-bok",
      '<section class="km-cs-bok-in">' +
      (dane.length ? '<dl class="km-cs-karta">' + dane.map(([k, v]) => `<dt>${k}</dt><dd>${rich(v)}</dd>`).join("") + "</dl>" : "") +
      (toc.length > 2 ? '<nav class="km-cs-toc" aria-label="W tym case study"><p>W tym case study</p><ol>' +
        toc.map(([id, t]) => `<li><a href="#${id}">${esc(t)}</a></li>`).join("") + "</ol></nav>" : "") +
      "</section>");
    bodyC.classList.add("km-cs");
    const hdr = q("Artykuł Header"); if (hdr) hdr.classList.add("km-cs");
    parts.forEach((p) => bodyC.appendChild(p === "BOK" ? bok : p));
  }
  if (T.key === "c" && KM_VIDEO[meta.slug]) {
    const vw = document.createElement("div");
    vw.setAttribute("style", "position:relative;width:100%;padding-top:56.25%;margin-top:32px;background:#0D0033;");
    vw.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${KM_VIDEO[meta.slug]}" title="Wideo: ${attr(plain(meta.tytul))}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen style="position:absolute;inset:0;width:100%;height:100%;border:0;"></iframe>`;
    bodyC.appendChild(vw);
  }
  const ab = document.createElement("div");
  ab.className = "km-autor";
  ab.innerHTML = '<img src="assets/img/krzysztof-autor.jpg" alt="Krzysztof Miotk" width="120" height="120" loading="lazy">' +
    '<div class="km-autor-t"><div class="km-autor-l">Autor</div><div class="km-autor-n">Krzysztof Miotk</div>' +
    '<p>' + rich(bio) + (klienci ? '<br>Klienci: ' + rich(klienci) : '') + '</p>' +
    '<p class="km-autor-w">Więcej: ' + AUTOR_LINKI.map(([t, u]) => '<a href="' + u + '" target="_blank" rel="noopener">' + t + '</a>').join(" · ") + '</p>' +
    (T.key === "a" ? '<p class="km-autor-ai">' + AUTOR_NOTA_AI + '</p>' : '') + '</div>';
  bodyC.appendChild(ab);
  // Karty pod treścią: następne teksty z linkami już w HTML (dla botów bez JS). artykul.js / case-study.js liczą je tak samo.
  const seq = WIERSZE[T.key].slice().sort((a, b) => (b.data || "").localeCompare(a.data || ""));
  const ci = seq.findIndex((a) => a.slug === meta.slug);
  // Case studies: czytelnik dostaje projekty z innych branż niż ta, którą właśnie przeczytał
  const dalej = seq.slice(ci + 1).concat(seq.slice(0, Math.max(ci, 0))).filter((a) => T.key === "a" || !meta.branza || a.branza !== meta.branza);
  document.querySelectorAll('[data-pencil-name="Kolejne"] [data-pencil-name="Tytuł"]').forEach((t, i) => {
    const card = t.parentElement, a = dalej[i] || null;
    if (!a) { card.remove(); return; }
    t.innerHTML = `<a href="${T.prefix}${a.slug}.html" style="color: inherit; text-decoration: none">${esc(plain(a.tytul))}</a>`;
    const z = q("Zajawka", card), m = q("Meta", card);
    if (z) z.textContent = a.zajawka || "";
    if (m) m.textContent = `${((T.key === "a" ? a.kategoria : a.branza) || "").toUpperCase()}  ·  ${fmtDate(a.data)}  ·  ${a.czas_czytania || ""} MIN`;
  });
  return withMapa("<!doctype html>\n" + document.documentElement.outerHTML + "\n");
}

// Strona pod starym adresem: przekierowanie bez JS (meta refresh), z JS (location.replace) i canonical na nowy adres.
function przekierowanie(href, meta) {
  const tytul = esc(plain(meta.tytul));
  return `<!doctype html>
<html lang="pl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${tytul} — Krzysztof Miotk</title>
<link rel="canonical" href="${SITE}${href}">
<meta http-equiv="refresh" content="0; url=${href}">
<script>location.replace(${JSON.stringify(href)} + location.hash);</script>
</head>
<body>
<p>Ten tekst jest teraz tutaj: <a href="${href}">${tytul}</a></p>
</body>
</html>
`;
}

const today = new Date().toISOString().slice(0, 10);
const manifest = {}, przekierowania = {};
// Strony ukryte: narzedzia/strony/ukryte/<slug>.json (pola wiersza + "gid") i <slug>.md. Działają pod swoim adresem
// (np. do akceptacji klienta), ale mają noindex i nie ma ich na listach ani w sitemap.xml.
// Publikacja: wiersz w arkuszu z tym samym slugiem (ma pierwszeństwo), potem usunąć oba pliki.
const UKRYTE_DIR = join(ROOT, "narzedzia", "strony", "ukryte");
const UKRYTE = existsSync(UKRYTE_DIR) ? readdirSync(UKRYTE_DIR).filter((f) => f.endsWith(".json")).map((f) => ({
  ...JSON.parse(readFileSync(join(UKRYTE_DIR, f), "utf8")), tresc: readFileSync(join(UKRYTE_DIR, f.replace(/json$/, "md")), "utf8"), ukryta: true,
})) : [];
const urls = STATIC_PAGES.map((p) => ({ loc: SITE + p }));
// Wiersze obu kart naraz: przekierowanie może prowadzić z case study do artykułu i odwrotnie.
const WIERSZE = {};
for (const T of TYPES) WIERSZE[T.key] = (await load(T.gid)).filter((m) => slugOk(m.slug) && pickTresc(m));
const celP = (typ, na) => (/^[ac]:/.test(na) ? { typ: na[0], slug: na.slice(2) } : { typ, slug: na });
for (const T of TYPES) {
  const tpl = readFileSync(join(ROOT, T.tpl), "utf8");
  const rows = WIERSZE[T.key];
  manifest[T.key] = rows.map((m) => m.slug);
  const przek = Object.entries(PRZEKIEROWANIA[T.key] || {}).filter(([z, na]) => {
    const c = celP(T.key, na);
    return !manifest[T.key].includes(z) && WIERSZE[c.typ].some((m) => m.slug === c.slug);
  });
  if (przek.length) przekierowania[T.key] = Object.fromEntries(przek);
  const ukryte = UKRYTE.filter((m) => m.gid === T.gid && slugOk(m.slug) && !manifest[T.key].includes(m.slug));
  const keep = new Set([...rows.map((m) => `${T.prefix}${m.slug}.html`), ...przek.map(([z]) => `${T.prefix}${z}.html`), ...ukryte.map((m) => `${T.prefix}${m.slug}.html`)]);
  for (const f of readdirSync(ROOT)) {
    if (f.startsWith(T.prefix) && f.endsWith(".html") && !keep.has(f)) { unlinkSync(join(ROOT, f)); console.log("usunięto", f); }
  }
  for (const m of [...rows, ...ukryte]) {
    const file = `${T.prefix}${m.slug}.html`;
    const html = build(T, tpl, m);
    const old = existsSync(join(ROOT, file)) ? readFileSync(join(ROOT, file), "utf8") : "";
    if (old !== html) { writeFileSync(join(ROOT, file), html); console.log("zapisano", file); }
    if (!m.ukryta) urls.push({ loc: SITE + file, lastmod: /^\d{4}-\d{2}-\d{2}$/.test(m.data) ? m.data : today });
  }
  // strony z przekierowaniem pod starymi adresami (bez wpisu w sitemap.xml)
  for (const [z, na] of przek) {
    const file = `${T.prefix}${z}.html`;
    const c = celP(T.key, na), TT = TYPES.find((t) => t.key === c.typ);
    const html = przekierowanie(`${TT.prefix}${c.slug}.html`, WIERSZE[c.typ].find((m) => m.slug === c.slug));
    const old = existsSync(join(ROOT, file)) ? readFileSync(join(ROOT, file), "utf8") : "";
    if (old !== html) { writeFileSync(join(ROOT, file), html); console.log("zapisano", file, "(przekierowanie na", na + ")"); }
  }
}
// Karty „O czym ostatnio pisałem?” na stronach usług: prawdziwe artykuły w HTML (dla botów bez JS).
// pen-fx.js (4k3) i tak przerysowuje je w przeglądarce. Zmiana tylko tekstu w kartach, reszta pliku bez zmian.
{
  const arts = (await load("0")).filter((m) => slugOk(m.slug) && pickTresc(m))
    .sort((a, b) => (b.data || "").localeCompare(a.data || ""));
  const LEAF = /(>\s*)((?:<a [^>]*>)?[^<]*?(?:<\/a>)?)(\s*<\/(?:div|h3)>)/g; // tytuł karty to <h3>, reszta <div>
  // Strona usługi pokazuje artykuły dobrane do usługi (artykuly-uslug.json): wskazane, potem najnowsze z kategorii, potem reszta.
  const DOBOR = JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), "artykuly-uslug.json"), "utf8"));
  const dobor = (page) => {
    const d = DOBOR[page]; if (!d) return arts;
    const wsk = (d.slugi || []).map((sl) => arts.find((a) => a.slug === sl)).filter(Boolean);
    const kat = d.kategoria ? arts.filter((a) => (a.kategoria || "").trim() === d.kategoria && !wsk.includes(a)) : [];
    return [...wsk, ...kat, ...arts.filter((a) => !wsk.includes(a) && !kat.includes(a))];
  };
  for (const page of ["index.html", "audyt-ux.html", "badania-ux.html", "dyrektor-ux.html", "konsultacje-i-mentoring.html", "segmentacja-klientow.html", "strategia-w-biznesie.html", "wystapienia-i-szkolenia.html"]) {
    const p = join(ROOT, page);
    if (!existsSync(p)) continue;
    const old = readFileSync(p, "utf8");
    const parts = old.split('data-pencil-name="Article Col"');
    const wybrane = dobor(page);
    for (let i = 1; i < parts.length; i++) {
      const a = wybrane[i - 1];
      if (!a) continue;
      const vals = [`${a.czas_czytania || "5"} min`, fmtDate(a.data),
        `<a href="artykul-${a.slug}.html" style="color: inherit; text-decoration: none">${esc(plain(a.tytul))}</a>`];
      let n = 0;
      parts[i] = parts[i].replace(LEAF, (m, s1, _t, s3) => (n < 3 ? s1 + vals[n++] + s3 : m));
    }
    const html = parts.join('data-pencil-name="Article Col"')
      .replace(/(>\s*)Zobacz wszystkie artyku[lł]y(?: \[\d+\])?(\s*<\/div>)/g, `$1Zobacz wszystkie artykuły [${arts.length}]$2`);
    if (html !== old) { writeFileSync(p, html); console.log("zapisano", page, "(ostatnie artykuły)"); }
  }
  // Lista artykułów (artykuly.html): wyróżniony + karty WSZYSTKICH artykułów z okładkami i linkami w HTML (między <!--km-al-->).
  // js/articles.js tylko filtruje i dzieli na strony; wygląd: css/pen-fx.css („Lista artykułów”). Okładki: narzedzia/strony/miniatury.mjs.
  const lp = join(ROOT, "artykuly.html");
  if (existsSync(lp)) {
    const old = readFileSync(lp, "utf8");
    const { document } = parseHTML(old);
    const featured = arts.find((a) => /^tak$/i.test(a.wyrozniony || "")) || arts[0];
    const link = (a) => `<a href="artykul-${a.slug}.html" style="color: inherit; text-decoration: none">${esc(plain(a.tytul))}</a>`;
    const fT = document.querySelector('[data-pencil-name="FTytuł"]');
    if (fT && featured) {
      fT.innerHTML = link(featured);
      const fZ = document.querySelector('[data-pencil-name="FZajawka"]'); if (fZ) fZ.textContent = featured.zajawka || "";
      const fD = document.querySelector('[data-pencil-name="Data"]');
      if (fD) fD.textContent = `${fmtDate(featured.data)}  ·  ${featured.czas_czytania || ""} MIN CZYTANIA`;
    }
    // Tylko zawartość kart; reszta pliku bez zmian (podmiana fragmentów zamiast serializacji całego DOM).
    let html = old;
    const swap = (name, nth, inner) => {
      let k = -1;
      html = html.replace(new RegExp(`(data-pencil-name="${name}"[^>]*>)([\\s\\S]*?)(</(?:div|h[1-6])>)`, "g"), (m, a, _b, c) => (++k === nth ? a + inner + c : m));
    };
    if (fT && featured) {
      swap("FTytuł", 0, fT.innerHTML);
      const fZ = document.querySelector('[data-pencil-name="FZajawka"]'); if (fZ) swap("FZajawka", 0, esc(fZ.textContent));
      const fD = document.querySelector('[data-pencil-name="Data"]'); if (fD) swap("Data", 0, esc(fD.textContent));
    }
    const fSec = document.querySelector('[data-pencil-name="Featured"]');
    if (fSec && featured && fSec.querySelector('[data-pencil-name="KatT"]')) swap("KatT", 0, esc((featured.kategoria || "").toUpperCase()));
    // Okładka: gotowa miniatura, a gdy jej nie ma, pierwsza infografika z tekstu artykułu; bez infografiki jasne pole z kategorią
    const okladka = (slug) => {
      if (existsSync(join(ROOT, `assets/miniatury/${slug}.jpg`))) return `assets/miniatury/${slug}.jpg`;
      const dir = join(ROOT, "assets/tresc", slug);
      if (!existsSync(dir)) return "";
      const pliki = readdirSync(dir).filter((f) => /\.(png|webp)$/i.test(f)).sort();
      const strona = join(ROOT, `artykul-${slug}.html`);
      const wTekscie = existsSync(strona) ? [...readFileSync(strona, "utf8").matchAll(new RegExp(`assets/tresc/${slug}/([^"' )]+)`, "g"))].map((m) => m[1]) : [];
      const plik = wTekscie.find((f) => pliki.includes(f)) || pliki[0];
      return plik ? `assets/tresc/${slug}/${plik}` : "";
    };
    const obraz = (a, kl) => { const o = okladka(a.slug); return o ? `<img class="${kl}" src="${attr(o)}" alt="" loading="lazy" decoding="async">` : `<span class="${kl} km-al-zast">${esc(a.kategoria || "")}</span>`; };
    const karta = (a) => `<li data-kat="${attr(a.kategoria)}" data-data="${attr(fmtDate(a.data))}" data-min="${attr(a.czas_czytania || "5")}"${a === featured ? " data-wyr" : ""}><a href="artykul-${a.slug}.html">${obraz(a, "km-al-okl")}` +
      `<span class="km-al-meta">${esc(a.kategoria || "")} · ${fmtDate(a.data)} · ${esc(a.czas_czytania || "5")} min</span><h2>${rich(plain(a.tytul))}</h2><p>${rich(plain(a.zajawka || ""))}</p></a></li>`;
    const reMiejsce = (zn) => new RegExp(`<!--${zn}-->[\\s\\S]*?<!--/${zn}-->`);
    if (reMiejsce("km-al").test(html)) {
      html = html.replace(reMiejsce("km-al"), () => `<!--km-al--><ul class="km-al">\n${arts.map(karta).join("\n")}\n</ul><nav class="km-al-strony" aria-label="Strony listy artykułów"></nav><!--/km-al-->`);
      if (featured) html = html.replace(reMiejsce("km-al-wyr"), () => `<!--km-al-wyr-->${obraz(featured, "km-al-wyr")}<!--/km-al-wyr-->`);
    } else console.warn("artykuly.html: brak znacznika <!--km-al--> – lista bez zmian");
    if (html !== old) { writeFileSync(lp, html); console.log("zapisano artykuly.html (lista artykułów)"); }
  }
}
// Lista case studies (case-studies.html): karty WSZYSTKICH case studies z linkami w HTML, między znacznikami <!--km-lista-->.
// Wynik, cele i kolejność: lista-case-studies.json; reszta z arkusza. Filtruje js/case-studies.js, wygląd: css/lista-case-studies.css.
{
  const IKONY = {
    "E-commerce": '<circle cx="9" cy="20" r="1.3"/><circle cx="18" cy="20" r="1.3"/><path d="M2 3h3l2.6 12h11L21 7H6"/>',
    "Marketplace": '<path d="M4 10v10h16V10M3 9l2-5h14l2 5a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0M10 20v-5h4v5"/>',
    "Ubezpieczenia": '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.500-1-8-4-8-9V6zM8.500 12l2.500 2.500 4.500-5"/>',
    "Fintech": '<path d="M3 17l6-6 4 4 8-9M15 6h6v6"/>',
    "Sektor publiczny": '<path d="M3 9l9-6 9 6zM5 20h14M3 21.500h18M6 10v8M10 10v8M14 10v8M18 10v8"/>',
    "Zdrowie": '<path d="M12 20s-8-5-8-11a4.500 4.500 0 0 1 8-2.500A4.500 4.500 0 0 1 20 9c0 6-8 11-8 11zM6 12h3l1.500-3 2.500 5 1.500-2H18"/>',
  };
  const lp = join(ROOT, "case-studies.html");
  const old = existsSync(lp) ? readFileSync(lp, "utf8") : "";
  if (/<!--km-lista-->[\s\S]*?<!--\/km-lista-->/.test(old)) {
    const L = JSON.parse(readFileSync(join(ROOT, "narzedzia/strony/lista-case-studies.json"), "utf8"));
    const wpis = (slug) => L.projekty.findIndex((p) => p.slug === slug);
    const cases = (await load("770001")).filter((m) => slugOk(m.slug) && pickTresc(m))
      .sort((a, b) => (b.data || "").localeCompare(a.data || ""))
      .map((m) => {
        const i = wpis(m.slug), p = L.projekty[i] || {};
        if (i < 0) console.warn(`case-studies.html: „${m.slug}” nie ma wpisu w lista-case-studies.json – karta z tytułem i zajawką`);
        for (const c of p.cele || []) if (!L.cele[c]) throw new Error(`lista-case-studies.json: nieznany cel „${c}” (${m.slug})`);
        return { slug: m.slug, klient: p.klient || m.klient || "", znana: !!p.znana_firma, wyrozniony: !!p.wyrozniony, miejsce: p.miejsce || 0, cele: p.cele || [], branze: p.branze || [m.branza].filter(Boolean),
          wynik: p.wynik, dopisek: p.dopisek, tytul: p.tytul || plain(m.tytul), wyzwanie: p.wyzwanie || m.zajawka || "", nr: i < 0 ? Infinity : i };
      })
      .sort((a, b) => b.znana - a.znana || (a.nr === b.nr ? 0 : a.nr - b.nr));
    // „miejsce” w lista-case-studies.json stawia projekt na stałym miejscu, niezależnie od tego, czy klient jest podany z nazwy
    for (const c of cases.filter((c) => c.miejsce).sort((a, b) => a.miejsce - b.miejsce)) { cases.splice(cases.indexOf(c), 1); cases.splice(c.miejsce - 1, 0, c); }
    const t = (s) => rich(s || "");
    const slowo = (n) => (n === 1 ? "projekt" : n % 10 > 1 && n % 10 < 5 && (n % 100 < 10 || n % 100 > 20) ? "projekty" : "projektów");
    const karta = (c, i) => `<a class="cs-card${c.znana ? " cs-name" : ""}${c.wyrozniony ? " cs-mocny" : ""}${i === 0 && cases.length % 2 ? " cs-wide" : ""}" href="case-study-${c.slug}.html" data-cele="${attr(c.cele.join("|"))}" data-branze="${attr(c.branze.join("|"))}">` +
      `<div class="cs-who"><b>${!c.znana && IKONY[c.branze[0]] ? `<svg viewBox="0 0 24 24" aria-hidden="true">${IKONY[c.branze[0]]}</svg>` : ""}${esc(c.klient)}</b><span>${esc(c.branze[0] || "")}</span></div>` +
      `<div class="cs-body">${c.wynik ? `<div><p class="cs-res">${t(c.wynik)}</p>${c.dopisek ? `<p class="cs-sub">${t(c.dopisek)}</p>` : ""}</div>` : ""}` +
      `<div class="cs-txt"><h3>${t(c.tytul)}</h3><p class="cs-why">${t(c.wyzwanie)}</p><span class="cs-go">Zobacz case study →</span></div></div></a>`;
    const cele = Object.entries(L.cele).map(([k, n]) => [k, n, cases.filter((c) => c.cele.includes(k)).length]).filter(([, , n]) => n);
    // branża spoza listy w pliku też dostaje przycisk, a branża bez projektów znika
    const branze = [...new Set([...L.branze, ...cases.flatMap((c) => c.branze)])].filter((b) => cases.some((c) => c.branze.includes(b)));
    const blok = `<!--km-lista--><section class="cs" aria-label="Lista case studies">
<h2>Co chcesz osiągnąć?</h2>
<div class="cs-goals" role="group" aria-label="Cel">${cele.map(([k, n, ile]) => `<button type="button" value="${attr(k)}" aria-pressed="false">${t(n)}<small>${ile} ${slowo(ile)}</small></button>`).join("")}</div>
<div class="cs-chips" role="group" aria-label="Branża"><button type="button" value="" aria-pressed="true">Wszystkie</button>${branze.map((b) => `<button type="button" value="${attr(b)}" aria-pressed="false">${esc(b)}</button>`).join("")}</div>
<div class="cs-count"><span aria-live="polite">${cases.length} ${slowo(cases.length)}</span><button type="button" hidden>Pokaż wszystkie</button></div>
<div class="cs-grid">
${cases.map(karta).join("\n")}
</div>
</section><!--/km-lista-->`;
    const html = old.replace(/<!--km-lista-->[\s\S]*?<!--\/km-lista-->/, () => blok);
    if (html !== old) { writeFileSync(lp, html); console.log("zapisano case-studies.html (lista case studies)"); }
    // Kontakt: pod „Poznaj historie moich klientów” trzy pierwsze projekty z listy – te same karty, równa szerokość (między <!--km-historie-->).
    const kp = join(ROOT, "kontakt.html"), kOld = existsSync(kp) ? readFileSync(kp, "utf8") : "";
    if (/<!--km-historie-->[\s\S]*?<!--\/km-historie-->/.test(kOld)) {
      const kBlok = `<!--km-historie--><section class="cs cs-trzy" aria-label="Historie klientów">
<div class="cs-grid">
${cases.slice(0, 3).map((c) => karta(c, 1)).join("\n")}
</div>
<p class="cs-wszystkie"><a href="case-studies.html">Zobacz wszystkie case studies →</a></p>
</section><!--/km-historie-->`;
      const kHtml = kOld.replace(/<!--km-historie-->[\s\S]*?<!--\/km-historie-->/, () => kBlok);
      if (kHtml !== kOld) { writeFileSync(kp, kHtml); console.log("zapisano kontakt.html (historie klientów)"); }
    }
    // Strony usług: karty case studies związanych z usługą (case-studies-uslug.json), bez projektu opisanego już w treści.
    const U = JSON.parse(readFileSync(join(ROOT, "narzedzia/strony/case-studies-uslug.json"), "utf8"));
    for (const [strona, slugi] of Object.entries(U)) {
      if (strona.startsWith("_")) continue;
      const up = join(ROOT, strona + ".html"), uOld = readFileSync(up, "utf8");
      const stary = /<!--km-uslugi-cs-->[^]*?<!--\/km-uslugi-cs-->\r?\n?/;
      const bez = uOld.replace(stary, "").replace(/<!--km-mapa-->[^]*?<!--\/km-mapa-->/, "");
      const wybrane = slugi.filter((sl) => !bez.includes(`href="case-study-${sl}.html`)).map((sl) => cases.find((c) => c.slug === sl)).filter(Boolean);
      const h2 = uOld.indexOf("Sprawdź inne moje usługi"), sek = uOld.lastIndexOf('data-pencil-name="section"', h2), od = uOld.lastIndexOf("<div", sek);
      if (h2 < 0 || sek < 0) { console.warn(strona + ".html: brak sekcji z usługami – karty case studies bez zmian"); continue; }
      const uBlok = wybrane.length ? `<!--km-uslugi-cs--><section class="cs cs-trzy cs-ile-${wybrane.length}" aria-label="Case studies związane z usługą">
<h2>Podobne projekty</h2>
<div class="cs-grid">
${wybrane.map((c) => karta(c, 1)).join("\n")}
</div>
<p class="cs-wszystkie"><a href="case-studies.html">Zobacz wszystkie case studies →</a></p>
</section><!--/km-uslugi-cs-->
` : "";
      const uHtml = stary.test(uOld) ? uOld.replace(stary, () => uBlok) : uOld.slice(0, od) + uBlok + uOld.slice(od);
      if (uHtml !== uOld) { writeFileSync(up, uHtml); console.log("zapisano " + strona + ".html (case studies usługi)"); }
    }
  } else console.warn("case-studies.html: brak znacznika <!--km-lista--> – lista bez zmian");
}
// Dane strukturalne stron stałych (JSON-LD w <head>, między znacznikami <!--km-ld-->, więc idempotentne).
// Wszystko łączy się przez @id z osobą (PERSON_ID) i z Quale (QUALE_ID) – jak w A3 strategii.
{
  const QUALE_ID = "https://quale.agency/#organization";
  // odwołanie z typem i nazwą: Google nie łączy @id między stronami, więc samo @id byłoby „osobą bez nazwy”
  const P = { "@type": "Person", "@id": PERSON_ID, name: AUTHOR.name, url: SITE };
  const head = (html) => ({
    name: ((/<title>([^<]*)<\/title>/.exec(html) || [])[1] || "").split(" — ")[0].trim(),
    desc: ((/<meta name="description" content="([^"]*)"/.exec(html) || [])[1] || "").replace(/&quot;/g, '"').replace(/&amp;/g, "&"),
  });
  const crumbs = (...items) => ({ "@type": "BreadcrumbList", itemListElement: items.map(([n, u], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: SITE + u })) });
  const USLUGI = ["badania-ux.html", "strategia-w-biznesie.html", "audyt-ux.html", "segmentacja-klientow.html", "dyrektor-ux.html", "konsultacje-i-mentoring.html", "wystapienia-i-szkolenia.html"];
  const itemList = (urls) => ({ "@type": "ItemList", itemListElement: urls.map(([n, u], i) => ({ "@type": "ListItem", position: i + 1, name: n, url: SITE + u })) });
  const listOf = async (gid, prefix) => (await load(gid)).filter((m) => slugOk(m.slug) && pickTresc(m))
    .sort((a, b) => (b.data || "").localeCompare(a.data || "")).map((m) => [plain(m.tytul), `${prefix}${m.slug}.html`]);
  const pages = {
    "index.html": () => [
      { "@type": "WebSite", "@id": SITE + "#website", url: SITE, name: "Krzysztof Miotk", inLanguage: "pl-PL", publisher: P },
      { "@type": "ProfilePage", "@id": SITE + "#profil", url: SITE, isPartOf: { "@id": SITE + "#website" }, mainEntity: P, inLanguage: "pl-PL" },
      { "@type": "Organization", "@id": QUALE_ID, name: "Quale", url: "https://quale.agency/", founder: P },
    ],
    "uslugi.html": (h) => [
      { "@type": "CollectionPage", url: SITE + "uslugi.html", name: h.name, description: h.desc, about: P,
        mainEntity: itemList(USLUGI.map((u) => [head(readFileSync(join(ROOT, u), "utf8")).name, u])) },
      crumbs(["Start", ""], ["Usługi", "uslugi.html"]),
    ],
    "kontakt.html": (h) => [
      { "@type": "ContactPage", url: SITE + "kontakt.html", name: h.name, description: h.desc, mainEntity: P },
      crumbs(["Start", ""], ["Kontakt", "kontakt.html"]),
    ],
  };
  for (const u of USLUGI) pages[u] = (h) => [
    { "@type": "Service", "@id": SITE + u + "#usluga", name: h.name, serviceType: h.name, description: h.desc, url: SITE + u,
      provider: P, areaServed: { "@type": "Country", name: "Polska" } },
    crumbs(["Start", ""], ["Usługi", "uslugi.html"], [h.name, u]),
  ];
  const arts = await listOf("0", "artykul-"), cases = await listOf("770001", "case-study-");
  pages["artykuly.html"] = () => [{ "@type": "ItemList", "@id": SITE + "artykuly.html#lista", name: "Artykuły", ...itemList(arts) }];
  pages["case-studies.html"] = () => [{ "@type": "ItemList", "@id": SITE + "case-studies.html#lista", name: "Case studies", ...itemList(cases) }];
  for (const [page, fn] of Object.entries(pages)) {
    const f = join(ROOT, page);
    if (!existsSync(f)) continue;
    const old = readFileSync(f, "utf8");
    const json = JSON.stringify({ "@context": "https://schema.org", "@graph": fn(head(old)) }).replace(/</g, "\\u003c");
    const block = `<!--km-ld--><script type="application/ld+json">${json}</script><!--/km-ld-->`;
    let html = /<!--km-ld-->[\s\S]*?<!--\/km-ld-->/.test(old) ? old.replace(/<!--km-ld-->[\s\S]*?<!--\/km-ld-->/, () => block)
      : old.replace(/<\/head>/i, () => block + "\n</head>");
    // autor bloga i kolekcji wskazuje na tę samą osobę (@id), nie na anonimową kopię
    html = html.replace(/("author":\{"@type":"Person",)("name":"Krzysztof Miotk")/g, `$1"@id":"${PERSON_ID}",$2`);
    if (html !== old) { writeFileSync(f, html); console.log("zapisano", page, "(dane strukturalne)"); }
  }
}
// Mapa linków w stopce stron stałych
for (const page of STATIC_PAGES) {
  const f = join(ROOT, page === "" ? "index.html" : page.endsWith("/") ? page + "index.html" : page);
  if (!existsSync(f)) continue;
  const old = readFileSync(f, "utf8"), html = withMapa(old);
  if (html !== old) { writeFileSync(f, html); console.log("zapisano", f.slice(ROOT.length + 1), "(mapa linków)"); }
}
writeFileSync(join(ROOT, "js", "km-strony.js"),
`/* Generowane przez narzedzia/strony/generuj.mjs – nie edytować ręcznie. */
window.KM_STRONY = ${JSON.stringify(manifest)};
window.KM_PRZEKIEROWANIA = ${JSON.stringify(przekierowania)};
/* dokąd prowadzi stary slug: [typ, slug]; cel z przedrostkiem „a:”/„c:” to tekst przeniesiony do drugiej karty */
window.kmCel = function (typ, slug) {
  var p = (window.KM_PRZEKIEROWANIA[typ] || {})[slug];
  if (!p) return [typ, slug];
  return /^[ac]:/.test(p) ? [p.charAt(0), p.slice(2)] : [typ, p];
};
window.kmHref = function (typ, slug) {
  var c = window.kmCel(typ, slug);
  typ = c[0]; slug = c[1];
  var s = window.KM_STRONY[typ] || [];
  if (s.indexOf(slug) > -1) return (typ === "a" ? "artykul-" : "case-study-") + slug + ".html";
  return (typ === "a" ? "artykul.html" : "case-study.html") + "?slug=" + encodeURIComponent(slug);
};
window.kmU = function (page, slug) { return window.kmHref(/^artykul/.test(page) ? "a" : "c", slug); };
(function () {
  /* stare adresy ?slug= (także slugi połączonych tekstów) → nowe strony */
  var m = /\\/(artykul|case-study)\\.html$/.exec(location.pathname);
  var slug = new URLSearchParams(location.search).get("slug");
  if (m && slug) {
    var typ = m[1] === "artykul" ? "a" : "c";
    var cel = window.kmCel(typ, slug);
    if ((window.KM_STRONY[cel[0]] || []).indexOf(cel[1]) > -1) location.replace(window.kmHref(cel[0], cel[1]));
  }
})();
`);
writeFileSync(join(ROOT, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  urls.map((u) => `  <url><loc>${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ""}</url>`).join("\n") + "\n</urlset>\n");
console.log(`gotowe: ${manifest.a.length} artykułów, ${manifest.c.length} case studies`);
