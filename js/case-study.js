/* Pełna treść case study z arkusza Google (karta „Case_study_tresci").
   Format treści: puste linie rozdzielają akapity, „## ” zaczyna śródtytuł,
   linie „- ” tworzą listę, **pogrubienie** działa w akapitach i listach. */
(function () {
  "use strict";
  var SHEET = "https://docs.google.com/spreadsheets/d/1sxqitjESZckLXDduOcaM3FIkbyvKlIe5VNhwG-dSYdw/export?format=csv";
  var GID_META = "770001";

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
  function rich(s) {
    var nb = /(^|[\s („>])([aiouwzAIOUWZ]) /g;
    s = s.replace(nb, "$1$2 ").replace(nb, "$1$2 ");
    return esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  }

  if (!/case-study(\.html|-)/.test(location.pathname)) return;
  /* Strona statyczna z generuj.mjs ma treść w HTML i slug w <html data-km-slug>;
     wtedy skrypt dokłada tylko „Kolejne" i klik w branżę. */
  var STATIC = document.documentElement.getAttribute("data-km-slug") || "";
  var slug = STATIC || new URLSearchParams(location.search).get("slug") || "";
  if (!slug) { location.replace("case-studies.html"); return; }

  /* Boczny spis treści: zaznacza sekcję, którą właśnie widać */
  (function () {
    var links = Array.prototype.slice.call(document.querySelectorAll(".km-cs-toc a"));
    if (!links.length) return;
    var heads = links.map(function (a) { return document.getElementById(a.getAttribute("href").slice(1)); });
    var tick = 0;
    function mark() {
      tick = 0;
      var on = 0, line = window.innerHeight * 0.3;
      heads.forEach(function (h, i) { if (h && h.getBoundingClientRect().top < line) on = i; });
      links.forEach(function (a, i) { a.classList.toggle("is-on", i === on); });
    }
    window.addEventListener("scroll", function () { if (!tick) tick = requestAnimationFrame(mark); }, { passive: true });
    mark();
  })();

  fetch(SHEET + "&gid=" + GID_META).then(function (r) { return r.text(); }).then(function (text) {
    var all = toObjects(parseCSV(text)).filter(function (a) { return a.tytul && a.slug; });
    var meta = all.filter(function (a) { return a.slug === slug; })[0];
    var body = pickTresc(meta);
    if (STATIC && !meta) return;
    if (!meta || (!body && !STATIC)) { location.replace("case-studies.html"); return; }

    if (!STATIC) {
    document.title = meta.tytul_seo || (meta.tytul + " — Krzysztof Miotk");
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", meta.opis_seo || meta.zajawka || "");
    var canon = document.querySelector('link[rel="canonical"]');
    if (!canon) { canon = document.createElement("link"); canon.rel = "canonical"; document.head.appendChild(canon); }
    canon.href = "https://krzysztofmiotk.pl/case-study.html?slug=" + encodeURIComponent(slug);
    var ld = document.createElement("script");
    ld.type = "application/ld+json";
    ld.textContent = JSON.stringify({
      "@context": "https://schema.org", "@type": "Article",
      "headline": meta.tytul, "datePublished": meta.data,
      "articleSection": meta.branza, "description": meta.opis_seo || meta.zajawka || "",
      "about": meta.klient ? { "@type": "Organization", "name": meta.klient } : undefined,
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
    if (kat) kat.innerText = (meta.branza || "").toUpperCase();
    var katBox = document.querySelector('[data-pencil-name="Kat"]');
    if (katBox && meta.branza) {
      katBox.style.cursor = "pointer";
      katBox.addEventListener("click", function () { window.location.href = "case-studies.html?tag=" + encodeURIComponent(meta.branza); });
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
      h2: function (txt) { var el = tplH2.cloneNode(false); el.innerHTML = rich(txt); el.style.paddingTop = "14px"; return el; },
      li: function (txt) {
        var el = tplLi.cloneNode(true);
        var t = el.querySelector('[data-pencil-name="liT"]');
        if (t) t.innerHTML = rich(txt);
        return el;
      }
    };
    while (bodyC.firstChild) bodyC.removeChild(bodyC.firstChild);
    body.split(/\n\s*\n/).forEach(function (block) {
      block = block.trim();
      if (!block) return;
      if (block.indexOf("## ") === 0) { bodyC.appendChild(mk.h2(block.slice(3))); return; }
      var lines = block.split("\n");
      var isList = lines.every(function (l) { return /^- /.test(l.trim()); });
      if (isList) {
        lines.forEach(function (l) { bodyC.appendChild(mk.li(l.trim().slice(2))); });
        return;
      }
      lines.forEach(function (l) {
        if (/^## /.test(l)) bodyC.appendChild(mk.h2(l.slice(3)));
        else if (/^- /.test(l.trim())) bodyC.appendChild(mk.li(l.trim().slice(2)));
        else bodyC.appendChild(mk.p(l));
      });
    });

    /* Podgląd wideo na końcu treści — na sztywno dla wybranych case studies */
    var KM_VIDEO = {
      "archetypy-behawioralne-olx-segmentacja-klienta": "-c_febSOoNk",
      "zarzadzanie-ux-case-study-start-upu-finansowego": "YdD2xazGUQw"
    };
    if (KM_VIDEO[slug]) {
      var vw = document.createElement("div");
      vw.style.cssText = "position:relative;width:100%;padding-top:56.25%;margin-top:32px;background:#0D0033;";
      var ifr = document.createElement("iframe");
      ifr.src = "https://www.youtube-nocookie.com/embed/" + KM_VIDEO[slug];
      ifr.title = "Wideo: " + meta.tytul;
      ifr.loading = "lazy";
      ifr.setAttribute("allow", "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share");
      ifr.setAttribute("allowfullscreen", "");
      ifr.style.cssText = "position:absolute;inset:0;width:100%;height:100%;border:0;";
      vw.appendChild(ifr);
      bodyC.appendChild(vw);
    }
    }

    /* „Kolejne" (wg XMAtc): następne pozycje po bieżącej, zapętlone, karty klikalne */
    var seq = all.slice().sort(function (a, b) { return (b.data || "").localeCompare(a.data || ""); });
    var ci = -1;
    seq.forEach(function (a, i) { if (a.slug === slug) ci = i; });
    var cards = document.querySelectorAll('[data-pencil-name^="Case: "]');
    var next = [];
    for (var k = 1; k <= seq.length - 1 && next.length < cards.length; k++) {
      var cand = seq[(ci + k + seq.length) % seq.length];
      if (ci >= 0 && seq[ci].branza && cand.branza === seq[ci].branza) continue; /* projekty z innych branż, tak samo jak w generatorze */
      if (pickTresc(cand) || cand.url) next.push(cand);
    }
    Array.prototype.forEach.call(cards, function (card, i) {
      var a = next[i];
      if (!a) { card.style.display = "none"; return; }
      var mEl = card.querySelector('[data-pencil-name="Meta"]');
      var tEl = card.querySelector('[data-pencil-name="Tytuł"]');
      var zEl = card.querySelector('[data-pencil-name="Zajawka"]');
      if (mEl) mEl.innerText = (a.branza || "").toUpperCase() + "  ·  " + fmtDate(a.data) + "  ·  " + (a.czas_czytania || "") + " MIN";
      if (tEl) tEl.innerText = a.tytul;
      if (zEl) zEl.innerText = a.zajawka || "";
      card._kmHref = pickTresc(a) ? (window.kmHref ? window.kmHref("c", a.slug) : "case-study.html?slug=" + encodeURIComponent(a.slug)) : (a.url || "");
      card.style.cursor = "pointer";
      if (!card._kmNext) {
        card._kmNext = 1;
        card.addEventListener("click", function () { if (card._kmHref) window.location.href = card._kmHref; });
      }
    });
  }).catch(function (e) {
    console.warn("Case study: nie udało się pobrać treści —", e.message || e);
  });
})();
