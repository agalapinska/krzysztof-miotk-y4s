// Generator stron statycznych artykułów i case studies z arkusza CMS.
// Uruchomienie z katalogu głównego repo:  node narzedzia/strony/generuj.mjs
// Tworzy: artykul-<slug>.html, case-study-<slug>.html, js/km-strony.js, sitemap.xml.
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
const MAPA = [["Strona główna", "/"], ["Usługi", "/uslugi.html"], ["Badania UX", "/badania-ux.html"], ["Audyt UX", "/audyt-ux.html"],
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
  "zarzadzanie-ux-case-study-start-upu-finansowego": "YdD2xazGUQw",
};
const TYPES = [
  { key: "a", gid: "0", tpl: "artykul.html", prefix: "artykul-", list: "artykuly.html", section: "kategoria", label: "Artykuł" },
  { key: "c", gid: "770001", tpl: "case-study.html", prefix: "case-study-", list: "case-studies.html", section: "branza", label: "Case study" },
];
const STATIC_PAGES = ["", "uslugi.html", "badania-ux.html", "dyrektor-ux.html", "segmentacja-klientow.html", "audyt-ux.html",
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
  return esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(LINK, (m, t, u) => {
    const ext = /^https?:\/\//.test(u) && !u.startsWith(SITE);
    return `<a href="${u.replace(/"/g, "&quot;")}"${ext ? ' target="_blank" rel="noopener"' : ""}>${t}</a>`;
  });
}
// Linki w treści: [tekst](adres) – adres pełny (https://…) albo strona serwisu (artykul-….html, badania-ux.html, kontakt.html#…).
const LINK = /\[([^\]\n]+)\]\(((?:https?:\/\/|\.\/)[^)\s]+|[a-z0-9][a-z0-9-]*\.html(?:#[\w-]+)?)\)/g;
const plain = (s) => (s || "").replace(/\*\*/g, "").replace(LINK, "$1");
const slugOk = (s) => /^[a-z0-9]+(-[a-z0-9]+)*$/.test(s);

async function load(gid) {
  const r = await fetch(SHEET + gid);
  if (!r.ok) throw new Error(`arkusz gid=${gid}: HTTP ${r.status}`);
  return toObjects(parseCSV(await r.text())).filter((a) => a.tytul && a.slug);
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
    h2: (t) => { const el = heading("h2"); el.innerHTML = rich(t); el.style.paddingTop = "14px"; return el; },
    li: (t) => { const el = tplLi.cloneNode(true); const x = q("liT", el); if (x) x.innerHTML = rich(t); return el; },
    h3: (t) => { const el = heading("h3"); el.innerHTML = rich(t); el.className = "km-h3"; el.style.paddingTop = "6px"; el.style.fontSize = "21px"; el.style.whiteSpace = "normal"; return el; },
    wyr: (t) => { const el = document.createElement("div"); el.className = "km-wyr"; el.innerHTML = rich(t); return el; },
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
  md.split(/\n\s*\n/).forEach((block) => {
    // Linia złożona z samych gwiazdek („****”) to puste pogrubienie z Dokumentu, więc ją pomijamy.
    block = block.split("\n").filter((l) => !/^\s*\*{2,}\s*$/.test(l)).join("\n").trim(); if (!block) return;
    if (block.indexOf("### ") === 0 && block.indexOf("\n") === -1) { bodyC.appendChild(mk.h3(block.slice(4))); return; }
    if (block.indexOf("## ") === 0 && block.indexOf("\n") === -1) { bodyC.appendChild(mk.h2(block.slice(3))); return; }
    const lines = block.split("\n");
    if (lines.every((l) => /^>/.test(l.trim()))) { bodyC.appendChild(mk.wyr(lines.map((l) => l.trim().replace(/^>\s?/, "")).join(" "))); return; }
    if (lines.length > 1 && lines.every((l) => /^\|/.test(l.trim()))) { bodyC.appendChild(mk.tab(lines)); return; }
    if (lines.every((l) => /^- /.test(l.trim()))) { lines.forEach((l) => bodyC.appendChild(mk.li(l.trim().slice(2)))); return; }
    lines.forEach((l) => {
      if (/^### /.test(l)) bodyC.appendChild(mk.h3(l.slice(4)));
      else if (/^## /.test(l)) bodyC.appendChild(mk.h2(l.slice(3)));
      else if (/^- /.test(l.trim())) bodyC.appendChild(mk.li(l.trim().slice(2)));
      else bodyC.appendChild(mk.p(l));
    });
  });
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
  return withMapa("<!doctype html>\n" + document.documentElement.outerHTML + "\n");
}

const today = new Date().toISOString().slice(0, 10);
const manifest = {};
const urls = STATIC_PAGES.map((p) => ({ loc: SITE + p }));
for (const T of TYPES) {
  const tpl = readFileSync(join(ROOT, T.tpl), "utf8");
  const rows = (await load(T.gid)).filter((m) => slugOk(m.slug) && pickTresc(m));
  manifest[T.key] = rows.map((m) => m.slug);
  const keep = new Set(rows.map((m) => `${T.prefix}${m.slug}.html`));
  for (const f of readdirSync(ROOT)) {
    if (f.startsWith(T.prefix) && f.endsWith(".html") && !keep.has(f)) { unlinkSync(join(ROOT, f)); console.log("usunięto", f); }
  }
  for (const m of rows) {
    const file = `${T.prefix}${m.slug}.html`;
    const html = build(T, tpl, m);
    const old = existsSync(join(ROOT, file)) ? readFileSync(join(ROOT, file), "utf8") : "";
    if (old !== html) { writeFileSync(join(ROOT, file), html); console.log("zapisano", file); }
    urls.push({ loc: SITE + file, lastmod: /^\d{4}-\d{2}-\d{2}$/.test(m.data) ? m.data : today });
  }
}
// Karty „O czym ostatnio pisałem?” na stronach usług: prawdziwe artykuły w HTML (dla botów bez JS).
// pen-fx.js (4k3) i tak przerysowuje je w przeglądarce. Zmiana tylko tekstu w kartach, reszta pliku bez zmian.
{
  const arts = (await load("0")).filter((m) => slugOk(m.slug) && pickTresc(m))
    .sort((a, b) => (b.data || "").localeCompare(a.data || ""));
  const LEAF = /(>\s*)((?:<a [^>]*>)?[^<]*?(?:<\/a>)?)(\s*<\/div>)/g;
  for (const page of ["index.html", "audyt-ux.html", "badania-ux.html", "dyrektor-ux.html", "konsultacje-i-mentoring.html", "segmentacja-klientow.html", "wystapienia-i-szkolenia.html"]) {
    const p = join(ROOT, page);
    if (!existsSync(p)) continue;
    const old = readFileSync(p, "utf8");
    const parts = old.split('data-pencil-name="Article Col"');
    for (let i = 1; i < parts.length; i++) {
      const a = arts[i - 1];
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
  // Lista artykułów (artykuly.html): wyróżniony + karty z prawdziwymi tytułami i linkami w HTML.
  // js/articles.js w przeglądarce i tak przerysowuje karty (toleruje link w tytule).
  const lp = join(ROOT, "artykuly.html");
  if (existsSync(lp)) {
    const old = readFileSync(lp, "utf8");
    const { document } = parseHTML(old);
    const featured = arts.find((a) => /^tak$/i.test(a.wyrozniony || "")) || arts[0];
    const rest = arts.filter((a) => a !== featured);
    const link = (a) => `<a href="artykul-${a.slug}.html" style="color: inherit; text-decoration: none">${esc(plain(a.tytul))}</a>`;
    const meta = (a) => `${(a.kategoria || "").toUpperCase()}  ·  ${fmtDate(a.data)}  ·  ${a.czas_czytania || ""} MIN`;
    const fT = document.querySelector('[data-pencil-name="FTytuł"]');
    if (fT && featured) {
      fT.innerHTML = link(featured);
      const fZ = document.querySelector('[data-pencil-name="FZajawka"]'); if (fZ) fZ.textContent = featured.zajawka || "";
      const fD = document.querySelector('[data-pencil-name="Data"]');
      if (fD) fD.textContent = `${fmtDate(featured.data)}  ·  ${featured.czas_czytania || ""} MIN CZYTANIA`;
    }
    [...document.querySelectorAll('[data-pencil-name="Tytuł"]')].forEach((t, i) => {
      const card = t.parentElement, a = rest[i];
      if (!a) return;
      t.innerHTML = link(a);
      const z = card.querySelector('[data-pencil-name="Zajawka"]'); if (z) z.textContent = a.zajawka || "";
      const m = card.querySelector('[data-pencil-name="Meta"]'); if (m) m.textContent = meta(a);
    });
    // Tylko zawartość kart; reszta pliku bez zmian (podmiana fragmentów zamiast serializacji całego DOM).
    let html = old;
    const swap = (name, nth, inner) => {
      let k = -1;
      html = html.replace(new RegExp(`(data-pencil-name="${name}"[^>]*>)([\\s\\S]*?)(</div>)`, "g"), (m, a, _b, c) => (++k === nth ? a + inner + c : m));
    };
    if (fT && featured) {
      swap("FTytuł", 0, fT.innerHTML);
      const fZ = document.querySelector('[data-pencil-name="FZajawka"]'); if (fZ) swap("FZajawka", 0, esc(fZ.textContent));
      const fD = document.querySelector('[data-pencil-name="Data"]'); if (fD) swap("Data", 0, esc(fD.textContent));
    }
    // „Meta” i „KatT” są też w sekcji wyróżnionej (przed kartami) – liczymy je osobno,
    // inaczej pierwsza karta nadpisywała meta wyróżnionego i psuła jego znaczniki.
    const fSec = document.querySelector('[data-pencil-name="Featured"]');
    const metaOff = fSec ? fSec.querySelectorAll('[data-pencil-name="Meta"]').length : 0;
    if (fSec && featured && fSec.querySelector('[data-pencil-name="KatT"]')) swap("KatT", 0, esc((featured.kategoria || "").toUpperCase()));
    const ts = [...document.querySelectorAll('[data-pencil-name="Tytuł"]')];
    ts.forEach((t, i) => {
      if (!rest[i]) return;
      swap("Tytuł", i, t.innerHTML);
      swap("Zajawka", i, esc(rest[i].zajawka || ""));
      swap("Meta", i + metaOff, esc(meta(rest[i])));
    });
    if (html !== old) { writeFileSync(lp, html); console.log("zapisano artykuly.html (lista artykułów)"); }
  }
}
// Lista case studies (case-studies.html): wyróżniony + karty WSZYSTKICH case studies z linkami w HTML (dla botów bez JS).
// Szablon karty = pierwsza karta w „Artykuły Grid”; karty po 3 w rzędzie. js/case-studies.js w przeglądarce
// i tak przerysowuje karty i paginację (toleruje link w tytule).
{
  const lp = join(ROOT, "case-studies.html");
  if (existsSync(lp)) {
    const cases = (await load("770001")).filter((m) => slugOk(m.slug) && pickTresc(m))
      .sort((a, b) => (b.data || "").localeCompare(a.data || ""));
    const featured = cases.find((a) => /^tak$/i.test(a.wyrozniony || "")) || cases[0];
    const rest = cases.filter((a) => a !== featured);
    const old = readFileSync(lp, "utf8");
    // [początek, koniec) elementu <div> o danej nazwie Pencil (n-te wystąpienie) – liczenie zagnieżdżeń <div>
    const span = (html, name, nth = 0, from = 0) => {
      let at = from;
      for (let k = 0; k <= nth; k++) { at = html.indexOf(`data-pencil-name="${name}"`, at); if (at < 0) return null; at++; }
      const start = html.lastIndexOf("<div", at);
      const re = /<div\b|<\/div>/g; re.lastIndex = start; let depth = 0, m;
      while ((m = re.exec(html))) { depth += m[0] === "</div>" ? -1 : 1; if (!depth) return [start, re.lastIndex]; }
      return null;
    };
    const setLeaf = (frag, name, inner) => {
      const s = span(frag, name); if (!s) return frag;
      const open = frag.indexOf(">", frag.indexOf(`data-pencil-name="${name}"`)) + 1;
      return frag.slice(0, open) + inner + frag.slice(s[1] - 6);
    };
    const link = (a) => `<a href="case-study-${a.slug}.html" style="color: inherit; text-decoration: none">${esc(plain(a.tytul))}</a>`;
    const meta = (a) => `${(a.branza || "").toUpperCase()}  ·  ${fmtDate(a.data)}  ·  ${a.czas_czytania || ""} MIN`;
    let html = old;
    const fs0 = span(html, "Featured");
    if (fs0 && featured) {
      let f = html.slice(fs0[0], fs0[1]);
      f = setLeaf(f, "FTytuł", link(featured));
      f = setLeaf(f, "FZajawka", esc(featured.zajawka || ""));
      f = setLeaf(f, "KatT", esc((featured.branza || "").toUpperCase()));
      f = setLeaf(f, "Data", esc(`${fmtDate(featured.data)}  ·  ${featured.czas_czytania || ""} MIN CZYTANIA`));
      html = html.slice(0, fs0[0]) + f + html.slice(fs0[1]);
    }
    const g = span(html, "Artykuły Grid");
    if (g && rest.length && /data-pencil-name="Row 1"/.test(html.slice(g[0], g[1])) && /data-pencil-name="Case:/.test(html.slice(g[0], g[1]))) {
      const grid = html.slice(g[0], g[1]);
      // brak rzędu albo karty-wzoru (zmiana w projekcie Pencil) → lista zostaje bez zmian, reszta generatora działa dalej
      const r1 = span(grid, "Row 1"); const row = r1 ? grid.slice(r1[0], r1[1]) : "";
      const rowOpen = row.slice(0, row.indexOf(">") + 1);
      const cardName = (row.match(/data-pencil-name="(Case:[^"]*)"/) || [])[1];
      const c1 = cardName && span(row, cardName); const tpl = c1 ? row.slice(c1[0], c1[1]) : "";
      if (!tpl) console.warn("case-studies.html: nie znalazłem karty-wzoru – lista bez zmian");
      const card = (a) => {
        let c = tpl.replace(/data-pencil-name="Case:[^"]*"/, `data-pencil-name="Case: ${attr(a.slug)}"`);
        c = setLeaf(c, "Meta", esc(meta(a)));
        c = setLeaf(c, "Tytuł", link(a));
        return setLeaf(c, "Zajawka", esc(a.zajawka || ""));
      };
      const rows = [];
      for (let i = 0; i < rest.length; i += 3) rows.push(rowOpen.replace(/data-pencil-name="Row \d+"/, `data-pencil-name="Row ${rows.length + 1}"`) + "\n" +
        rest.slice(i, i + 3).map(card).join("\n") + "\n</div>");
      const gOpen = grid.slice(0, grid.indexOf(">") + 1);
      html = html.slice(0, g[0]) + gOpen + "\n" + rows.join("\n") + "\n</div>" + html.slice(g[1]);
    }
    if (html !== old) { writeFileSync(lp, html); console.log("zapisano case-studies.html (lista case studies)"); }
  }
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
  const USLUGI = ["badania-ux.html", "audyt-ux.html", "segmentacja-klientow.html", "dyrektor-ux.html", "konsultacje-i-mentoring.html", "wystapienia-i-szkolenia.html"];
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
window.kmHref = function (typ, slug) {
  var s = window.KM_STRONY[typ] || [];
  if (s.indexOf(slug) > -1) return (typ === "a" ? "artykul-" : "case-study-") + slug + ".html";
  return (typ === "a" ? "artykul.html" : "case-study.html") + "?slug=" + encodeURIComponent(slug);
};
window.kmU = function (page, slug) { return window.kmHref(/^artykul/.test(page) ? "a" : "c", slug); };
(function () {
  /* stare adresy ?slug= → nowe strony */
  var m = /\\/(artykul|case-study)\\.html$/.exec(location.pathname);
  var slug = new URLSearchParams(location.search).get("slug");
  if (m && slug) {
    var typ = m[1] === "artykul" ? "a" : "c";
    if ((window.KM_STRONY[typ] || []).indexOf(slug) > -1) location.replace(window.kmHref(typ, slug));
  }
})();
`);
writeFileSync(join(ROOT, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  urls.map((u) => `  <url><loc>${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ""}</url>`).join("\n") + "\n</urlset>\n");
console.log(`gotowe: ${manifest.a.length} artykułów, ${manifest.c.length} case studies`);
