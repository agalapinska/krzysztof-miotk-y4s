/* Pełna treść artykułu z arkusza Google (zakładka „Tresci").
   Format treści: puste linie rozdzielają akapity, „## ” zaczyna śródtytuł,
   linie „- ” tworzą listę, **pogrubienie** działa w akapitach i listach. */
(function () {
  "use strict";
  var SHEET = "https://docs.google.com/spreadsheets/d/1sxqitjESZckLXDduOcaM3FIkbyvKlIe5VNhwG-dSYdw/export?format=csv";
  var GID_META = "0";

  function parseCSV(text) {
    var rows = [], row = [], cell = "", q = false;
    for (var i = 0; i < text.length; i++) {
      var ch = text[i];
      if (q) {
        if (ch === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; }
        else cell += ch;
      } else if (ch === '"') q = true;
      else if (ch === ",") { row.push(cell); cell = ""; }
      else if (ch === "\n") { row.push(cell.replace(/\r$/, "")); rows.push(row); row = []; cell = ""; }
      else cell += ch;
    }
    if (cell.length || row.length) { row.push(cell.replace(/\r$/, "")); rows.push(row); }
    return rows;
  }
  function toObjects(rows) {
    var head = rows[0].map(function (h) { return h.trim().toLowerCase(); });
    return rows.slice(1).filter(function (r) { return r.join("").trim(); }).map(function (r) {
      var o = {};
      head.forEach(function (h, i) { o[h] = (r[i] || "").trim(); });
      return o;
    });
  }
  function fmtDate(d) {
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(d);
    return m ? m[3] + "." + m[2] + "." + m[1] : d;
  }
  function docLink(s) {
    return /^https:\/\/docs\.google\.com\/document\//.test((s || "").trim());
  }
  function pickTresc(t) {
    if (!t) return "";
    var raw = docLink(t.tresc) ? (t.tresc_md || "").trim() : (t.tresc || "").trim();
    return kmValidBody(raw);
  }
  function kmValidBody(raw) {
    raw = (raw || "").trim();
    if (!raw) return "";
    if (/\.(docx?|pdf|pages|md|txt)\s*$/i.test(raw)) return "";
    if (raw.length < 120 && raw.indexOf("\n") === -1) return "";
    return raw;
  }
  function esc(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function kotwica(t) { return t.replace(/\*\*/g, "").toLowerCase().replace(/ł/g, "l").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, ""); }
  function rich(s) {
    var nb = /(^|[\s („>])([aiouwzAIOUWZ]) /g;
    s = s.replace(nb, "$1$2 ").replace(nb, "$1$2 ");
    return esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/(^|[^*\p{L}\p{N}])\*(?![\s*])([^*\n]*?[^\s*])\*(?![*\p{L}\p{N}])/gu, "$1<em>$2</em>")
      .replace(/\[([^\]\n]+)\]\(((?:https?:\/\/)[^)\s]+|[a-z0-9][a-z0-9-]*\.html(?:#[\w-]+)?|#[a-z0-9-]+)\)/g, function (m, t, u) {
        var ext = /^https?:\/\//.test(u) && u.indexOf("https://krzysztofmiotk.pl/") !== 0;
        return '<a href="' + u.replace(/"/g, "&quot;") + '"' + (ext ? ' target="_blank" rel="noopener"' : "") + ">" + t + "</a>";
      });
  }

  if (!/artykul(\.html|-)/.test(location.pathname)) return;
  /* Strona statyczna z generuj.mjs ma treść w HTML i slug w <html data-km-slug>;
     wtedy skrypt dokłada tylko „Kolejne" i klik w kategorię. */
  var STATIC = document.documentElement.getAttribute("data-km-slug") || "";
  var slug = STATIC || new URLSearchParams(location.search).get("slug") || "";
  if (!slug) { location.replace("artykuly.html"); return; }

  fetch(SHEET + "&gid=" + GID_META).then(function (r) { return r.text(); }).then(function (text) {
    var all = toObjects(parseCSV(text)).filter(function (a) { return a.tytul && a.slug; });
    var meta = all.filter(function (a) { return a.slug === slug; })[0];
    var body = pickTresc(meta);
    if (STATIC && !meta) return;
    if (!meta || (!body && !STATIC)) { location.replace("artykuly.html"); return; }

    if (!STATIC) {
    document.title = meta.tytul_seo || (meta.tytul + " — Krzysztof Miotk");
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", meta.opis_seo || meta.zajawka || "");
    var canon = document.querySelector('link[rel="canonical"]');
    if (!canon) { canon = document.createElement("link"); canon.rel = "canonical"; document.head.appendChild(canon); }
    canon.href = "https://krzysztofmiotk.pl/artykul.html?slug=" + encodeURIComponent(slug);
    var ld = document.createElement("script");
    ld.type = "application/ld+json";
    ld.textContent = JSON.stringify({
      "@context": "https://schema.org", "@type": "Article",
      "headline": meta.tytul, "datePublished": meta.data,
      "articleSection": meta.kategoria, "description": meta.opis_seo || meta.zajawka || "",
      "author": { "@type": "Person", "name": "Krzysztof Miotk", "jobTitle": "Badacz UX i strateg biznesowy" }
    });
    document.head.appendChild(ld);
    }

    var hdr = document.querySelector('[data-pencil-name="Artykuł Header"]');
    var bodyC = document.querySelector('[data-pencil-name="Artykuł Body"]');
    if (!hdr || !bodyC) return;
    var bc3 = document.querySelector('[data-pencil-name="bc3"]');
    if (bc3) bc3.innerText = meta.tytul.length > 46 ? meta.tytul.slice(0, 44) + "…" : meta.tytul;
    var kat = document.querySelector('[data-pencil-name="KatT"]');
    if (kat) kat.innerText = (meta.kategoria || "").toUpperCase();
    var katBox = document.querySelector('[data-pencil-name="Kat"]');
    if (katBox && meta.kategoria) {
      katBox.style.cursor = "pointer";
      katBox.addEventListener("click", function () { window.location.href = "artykuly.html?tag=" + encodeURIComponent(meta.kategoria); });
    }
    var dt = document.querySelector('[data-pencil-name="DataT"]');
    if (dt) dt.innerText = fmtDate(meta.data) + "  ·  " + (meta.czas_czytania || "") + " MIN CZYTANIA";
    var h1 = document.querySelector('[data-pencil-name="H1"]');
    if (h1) h1.innerHTML = rich(meta.tytul);

    if (!STATIC) {
    var tplP = bodyC.querySelector('[data-pencil-name="p"]');
    var tplH2 = bodyC.querySelector('[data-pencil-name="h2"]');
    var tplLi = bodyC.querySelector('[data-pencil-name="li"]');
    var mk = {
      p: function (txt) { var el = tplP.cloneNode(false); el.innerHTML = rich(txt); return el; },
      h2: function (txt) { var el = tplH2.cloneNode(false); el.id = kotwica(txt); el.style.scrollMarginTop = "84px"; el.innerHTML = rich(txt); el.style.paddingTop = "14px"; return el; },
      li: function (txt) {
        var el = tplLi.cloneNode(true);
        var t = el.querySelector('[data-pencil-name="liT"]');
        if (t) t.innerHTML = rich(txt);
        return el;
      }
    };
    mk.h3 = function (txt) { var el = tplH2.cloneNode(false); el.id = kotwica(txt); el.style.scrollMarginTop = "84px"; el.innerHTML = rich(txt); el.className = "km-h3"; el.style.paddingTop = "6px"; el.style.fontSize = "21px"; el.style.whiteSpace = "normal"; return el; };
    mk.wyr = function (txt) { var el = document.createElement(/^\s*[„"“]/.test(txt) ? "blockquote" : "div"); el.className = "km-wyr"; el.innerHTML = rich(txt); return el; };
    /* ![opis](plik) – plik bez ścieżki leży w assets/tresc/<slug>/ (jak w generuj.mjs) */
    mk.img = function (alt, file) {
      var src = /^(https?:)?\/\//.test(file) || file.indexOf("/") > -1 ? file : "assets/tresc/" + slug + "/" + file;
      var el = document.createElement("figure"); el.className = "km-fig";
      var im = document.createElement("img"); im.src = src; im.alt = alt.replace(/\*\*/g, ""); im.loading = "lazy";
      el.appendChild(im); return el;
    };
    mk.tab = function (rows) {
      function cells(l) { return l.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map(function (c) { return c.trim(); }); }
      var b = rows.filter(function (l) { return !/^\|?\s*:?-{2,}/.test(l.trim()); }).map(cells);
      var head = b[0], rest = b.slice(1);
      var el = document.createElement("div"); el.className = "km-tab";
      el.innerHTML = "<table><thead><tr>" + head.map(function (c) { return "<th>" + rich(c) + "</th>"; }).join("") + "</tr></thead><tbody>" +
        rest.map(function (r) { return "<tr>" + r.map(function (c, i) { return '<td data-k="' + esc((head[i] || "").replace(/\*\*/g, "")).replace(/"/g, "&quot;") + '">' + rich(c) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table>";
      return el;
    };
    while (bodyC.firstChild) bodyC.removeChild(bodyC.firstChild);
    /* jak w generuj.mjs: tytułu z początku Dokumentu nie powtarzamy pod H1, a długie zdanie w stylu nagłówka jest akapitem */
    var slowa = function (s) { return (s || "").toLowerCase().match(/[a-ząćęłńóśźż0-9]+/g) || []; };
    var bloki = body.split(/\n\s*\n/).map(function (b) { return b.trim(); }).filter(Boolean);
    var m1 = /^#{2,3} (.+)$/.exec(bloki[0] || "");
    if (m1) {
      var wa = slowa(m1[1]), wb = slowa(meta.tytul);
      if (wa.filter(function (w) { return wb.indexOf(w) > -1; }).length / Math.max(wa.length, wb.length, 1) >= 0.8) bloki.shift();
    }
    bloki.forEach(function (block) {
      if (/^#{2,3} [^\n]{120,}\.$/.test(block)) block = block.replace(/^#+ /, "");
      if (block.indexOf("### ") === 0 && block.indexOf("\n") === -1) { bodyC.appendChild(mk.h3(block.slice(4))); return; }
      if (block.indexOf("## ") === 0 && block.indexOf("\n") === -1) { bodyC.appendChild(mk.h2(block.slice(3))); return; }
      var im = /^!\[([^\]]*)\]\(([^)\s]+)\)$/.exec(block);
      if (im) { bodyC.appendChild(mk.img(im[1], im[2])); return; }
      var lines = block.split("\n");
      if (lines.every(function (l) { return /^>/.test(l.trim()); })) { bodyC.appendChild(mk.wyr(lines.map(function (l) { return l.trim().replace(/^>\s?/, ""); }).join(" "))); return; }
      if (lines.length > 1 && lines.every(function (l) { return /^\|/.test(l.trim()); })) { bodyC.appendChild(mk.tab(lines)); return; }
      var isList = lines.every(function (l) { return /^- /.test(l.trim()); });
      if (isList) {
        lines.forEach(function (l) { bodyC.appendChild(mk.li(l.trim().slice(2))); });
        return;
      }
      lines.forEach(function (l) {
        if (/^### /.test(l)) bodyC.appendChild(mk.h3(l.slice(4)));
        else if (/^## /.test(l)) bodyC.appendChild(mk.h2(l.slice(3)));
        else if (/^- /.test(l.trim())) bodyC.appendChild(mk.li(l.trim().slice(2)));
        else bodyC.appendChild(mk.p(l));
      });
    });
    }

    /* „Kolejne" (wg XMAtc): następne pozycje po bieżącej, zapętlone, karty klikalne */
    var seq = all.slice().sort(function (a, b) { return (b.data || "").localeCompare(a.data || ""); });
    var ci = -1;
    seq.forEach(function (a, i) { if (a.slug === slug) ci = i; });
    var cards = document.querySelectorAll('[data-pencil-name^="Artykuł: "]');
    var next = [];
    for (var k = 1; k <= seq.length - 1 && next.length < cards.length; k++) {
      var cand = seq[(ci + k + seq.length) % seq.length];
      if (pickTresc(cand) || cand.url) next.push(cand);
    }
    Array.prototype.forEach.call(cards, function (card, i) {
      var a = next[i];
      if (!a) { card.style.display = "none"; return; }
      var mEl = card.querySelector('[data-pencil-name="Meta"]');
      var tEl = card.querySelector('[data-pencil-name="Tytuł"]');
      var zEl = card.querySelector('[data-pencil-name="Zajawka"]');
      if (mEl) mEl.innerText = (a.kategoria || "").toUpperCase() + "  ·  " + fmtDate(a.data) + "  ·  " + (a.czas_czytania || "") + " MIN";
      if (tEl) tEl.innerText = a.tytul;
      if (zEl) zEl.innerText = a.zajawka || "";
      card._kmHref = pickTresc(a) ? (window.kmHref ? window.kmHref("a", a.slug) : "artykul.html?slug=" + encodeURIComponent(a.slug)) : (a.url || "");
      card.style.cursor = "pointer";
      if (!card._kmNext) {
        card._kmNext = 1;
        card.addEventListener("click", function () { if (card._kmHref) window.location.href = card._kmHref; });
      }
    });
  }).catch(function (e) {
    console.warn("Artykuł: nie udało się pobrać treści —", e.message || e);
  });
})();
