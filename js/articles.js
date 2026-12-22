/* adresy stron artykułów/case (js/km-strony.js); bez niego stary adres ?slug= */
function kmUrl(p, s) { return window.kmU ? window.kmU(p, s) : p + "?slug=" + encodeURIComponent(s); }
/* Artykuły — dane z arkusza Google (Dysk Google → Plik → Udostępnij → Opublikuj w internecie → CSV).
   Kolumny arkusza: tytul | slug | kategoria | data (RRRR-MM-DD) | czas_czytania | zajawka | url | wyrozniony (TAK/NIE) */
(function () {
  "use strict";
  var CONFIG = {
    // Arkusz „Artykuły_CMS" na Dysku Google (publiczny: „Każdy, kto ma link — Przeglądający").
    // Zakładka 1 (gid=0): metadane artykułów. Zakładka „Tresci" (gid poniżej): pełne treści.
    SHEET_CSV_URL: "https://docs.google.com/spreadsheets/d/1sxqitjESZckLXDduOcaM3FIkbyvKlIe5VNhwG-dSYdw/export?format=csv",
    GID_META: "0"
  };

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

  function kmValidBody(raw) {
    raw = (raw || "").trim();
    if (!raw) return "";
    if (/\.(docx?|pdf|pages|md|txt)\s*$/i.test(raw)) return "";
    if (raw.length < 120 && raw.indexOf("\n") === -1) return "";
    return raw;
  }

  function fmtDate(d) {
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(d);
    return m ? m[3] + "." + m[2] + "." + m[1] : d;
  }

  function leaf(scope, test) {
    var out = null;
    scope.querySelectorAll("div").forEach(function (el) {
      if (!out && el.children.length === 0 && test((el.textContent || "").trim())) out = el;
    });
    return out;
  }

  function init(arts) {
    var grid = [];
    document.querySelectorAll("div").forEach(function (el) {
      var kids = el.children;
      if (kids.length < 4 || kids.length > 7) return;
      /* liść albo tytuł z jednym linkiem <a> (generator wpisuje prawdziwe linki dla botów) */
      for (var i = 0; i < kids.length; i++) {
        var ch = kids[i].children;
        if (ch.length > 1 || (ch.length === 1 && ch[0].tagName !== "A")) return;
      }
      if (!/Czytaj więcej/.test(el.textContent || "")) return;
      grid.push(el);
    });
    if (!grid.length) return;
    arts.sort(function (a, b) { return (b.data || "").localeCompare(a.data || ""); });
    /* wyróżniony = oznaczony w arkuszu, ale tylko gdy pasuje do aktywnego filtra;
       inaczej najnowszy z filtra, a gdy filtr jest pusty – sekcja ukryta */
    var pinned = arts.filter(function (a) { return /^tak$/i.test(a.wyrozniony || ""); })[0] || arts[0];
    var featured = pinned;
    var rest = arts.filter(function (a) { return a !== featured; });
    function matches(a, name) {
      if (name === "Wszystkie") return true;
      var k = (a.kategoria || "").toLowerCase(), w = name.toLowerCase();
      return k === w || k.indexOf(w) !== -1 || (k && w.indexOf(k) !== -1);
    }

    var fTitle = document.querySelector('[data-pencil-name="FTytuł"]');
    var fScope = fTitle ? fTitle.parentElement : null;
    var fSection = fTitle ? (fTitle.closest('[data-pencil-name="Featured"]') || fScope) : null;
    var fa = fTitle ? fTitle.querySelector("a") : null;
    var fZaj = document.querySelector('[data-pencil-name="FZajawka"]');
    var fKat = document.querySelector('[data-pencil-name="Featured"] [data-pencil-name="KatT"]') || (fScope ? leaf(fScope.parentElement || fScope, function (t) { return t === "BADANIA UX"; }) : null);
    var fMeta = document.querySelector('[data-pencil-name="Data"]');
    if (fScope) {
      fScope.style.cursor = "pointer";
      fScope.addEventListener("click", function (e) {
        if (e.target.closest && e.target.closest("a")) return;
        if (featured && featured._href) window.open(featured._href, "_self");
      });
    }
    /* karty listy nie mogą leżeć w sekcji wyróżnionej (dawniej dublowały artykuł) */
    if (fSection) grid = grid.filter(function (c) { return !fSection.contains(c); });
    if (!grid.length) return;
    function paintFeatured() {
      if (!fTitle) return;
      if (!featured) { fSection.style.display = "none"; return; }
      fSection.style.display = "";
      if (fa) { fa.textContent = featured.tytul; if (featured._href) fa.setAttribute("href", featured._href); }
      else fTitle.innerText = featured.tytul;
      fTitle.style.whiteSpace = "normal";
      if (fZaj) fZaj.innerText = featured.zajawka || "";
      if (fKat) fKat.innerText = (featured.kategoria || "").toUpperCase();
      if (fMeta) fMeta.innerText = fmtDate(featured.data) + "  ·  " + (featured.czas_czytania || "") + " MIN CZYTANIA";
    }

    /* lista jak w projekcie mobile: karty w kolumnie, 4 na stronę, paginacja bez strzałek */
    var PAGE = 4;
    var state = { filter: "Wszystkie", page: 0 };
    var rowSet = [];
    grid.forEach(function (card) {
      var r = card.parentElement;
      if (rowSet.indexOf(r) === -1) rowSet.push(r);
      card.style.flex = "none";
      card.style.width = "100%";
    });
    rowSet.forEach(function (r) {
      r.style.flexDirection = "column";
      r.style.gap = "24px";
      r.style.height = "auto";
    });
    var lastRow = rowSet[rowSet.length - 1];
    /* statyczna paginacja z eksportu (1 2 3 →) — zastępuje ją dynamiczna poniżej */
    var statPag = document.querySelector('[data-pencil-name="Paginacja"]');
    if (statPag) statPag.style.display = "none";
    var pagRow = document.createElement("div");
    pagRow.style.cssText = "display:flex;flex-direction:row;gap:12px;justify-content:center;align-items:center;width:100%;padding:28px 0 0;";
    lastRow.parentNode.insertBefore(pagRow, lastRow.nextSibling);
    grid.forEach(function (card) {
      card.style.cursor = "pointer";
      card.addEventListener("click", function () { if (card._href) window.open(card._href, "_self"); });
    });
    function filtered() {
      var all = arts.filter(function (a) { return matches(a, state.filter); });
      featured = all.indexOf(pinned) !== -1 ? pinned : (all[0] || null);
      rest = all.filter(function (a) { return a !== featured; });
      paintFeatured();
      return rest;
    }
    function render() {
      var list = filtered();
      var pages = Math.max(1, Math.ceil(list.length / PAGE));
      if (state.page >= pages) state.page = 0;
      grid.forEach(function (card, i) {
        var a = i < PAGE ? list[state.page * PAGE + i] : null;
        if (!a) { card.style.display = "none"; card._href = ""; return; }
        card.style.display = "flex"; /* pusty zapis kasował układ karty i odstępy między tekstami */
        var meta = leaf(card, function (t) { return /·/.test(t); });
        var kids = Array.prototype.filter.call(card.children, function (c) { return (c.textContent || "").trim(); });
        if (meta) meta.innerText = (a.kategoria || "").toUpperCase() + "  ·  " + fmtDate(a.data) + "  ·  " + (a.czas_czytania || "") + " MIN";
        if (kids[1]) {
          var ta = kids[1].querySelector("a");
          if (ta) { ta.textContent = a.tytul || ""; if (a._href) ta.setAttribute("href", a._href); }
          else kids[1].innerText = a.tytul || "";
        }
        if (kids[2]) kids[2].innerText = a.zajawka || "";
        card._href = a._href || "";
      });
      pagRow.innerHTML = "";
      pagRow.style.display = pages > 1 ? "flex" : "none";
      for (var p = 0; p < pages; p++) (function (p) {
        var b = document.createElement("div");
        b.textContent = String(p + 1);
        var active = p === state.page;
        b.style.cssText = "width:44px;height:44px;display:flex;align-items:center;justify-content:center;cursor:pointer;font-family:Inter,system-ui,sans-serif;font-size:17px;font-weight:500;" + (active ? "background:#5205E7;color:#FFFFFF;" : "background:#FFFFFF;color:#15172C;border:1px solid #D4D0F8;");
        b.addEventListener("click", function () { state.page = p; render(); });
        pagRow.appendChild(b);
      })(p);
    }
    /* chipy tagów: stan aktywny, ukrywanie pustych, filtr z ?tag= */
    var chipEls = {};
    var chipStyles = { active: null, idle: null, activeLeaf: null, idleLeaf: null };
    document.querySelectorAll("div").forEach(function (chip) {
      var t = (chip.textContent || "").trim();
      if (chip.children.length !== 1 || chip.offsetHeight > 60 || chip.offsetHeight < 30) return;
      if (!/^(Wszystkie|Badania UX|Segmentacja|Audyt UX|Strategia|Narzędzia)$/.test(t)) return;
      chipEls[t] = chip;
      var st = chip.getAttribute("style") || "";
      var lf = chip.firstElementChild ? (chip.firstElementChild.getAttribute("style") || "") : "";
      if (t === "Wszystkie") { chipStyles.active = st; chipStyles.activeLeaf = lf; }
      else if (!chipStyles.idle) { chipStyles.idle = st; chipStyles.idleLeaf = lf; }
      chip.style.cursor = "pointer";
      chip.addEventListener("click", function () {
        state.filter = t;
        state.page = 0;
        render();
      });
    });
    function paintChips() {
      Object.keys(chipEls).forEach(function (name) {
        var chip = chipEls[name];
        if (name !== "Wszystkie") {
          /* chip bez żadnej pozycji (łącznie z wyróżnioną) jest ukryty */
          var cnt = arts.filter(function (a) { return matches(a, name); }).length;
          if (!cnt) { chip.style.display = "none"; return; }
        }
        var active = name === state.filter;
        if (chipStyles.active && chipStyles.idle) chip.setAttribute("style", active ? chipStyles.active : chipStyles.idle);
        if (chip.firstElementChild && chipStyles.activeLeaf && chipStyles.idleLeaf) chip.firstElementChild.setAttribute("style", active ? chipStyles.activeLeaf : chipStyles.idleLeaf);
        chip.style.cursor = "pointer";
        chip.style.display = "";
      });
    }
    var tagQ = new URLSearchParams(location.search).get("tag") || "";
    if (tagQ) {
      Object.keys(chipEls).forEach(function (n) {
        var a = n.toLowerCase(), b = tagQ.toLowerCase();
        if (a === b || a.indexOf(b) !== -1 || b.indexOf(a) !== -1) state.filter = n;
      });
    }
    var renderBase = render;
    render = function () { renderBase(); paintChips(); };
    render();
  }

  if (!/artykuly\.html/.test(location.pathname)) return;
  if (!CONFIG.SHEET_CSV_URL) return;
  fetch(CONFIG.SHEET_CSV_URL + "&gid=" + CONFIG.GID_META)
    .then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status + " — arkusz nie jest publiczny?");
      return r.text();
    })
    .then(function (text) {
      var rows = parseCSV(text);
      if (!rows.length || rows[0].join(",").toLowerCase().indexOf("tytul") === -1) {
        throw new Error("odpowiedź nie wygląda na CSV z kolumną 'tytul' (sprawdź udostępnianie arkusza)");
      }
      var arts = toObjects(rows).filter(function (a) { return a.tytul; });
      arts.forEach(function (a) {
                var full = kmValidBody(/^https:\/\/docs\.google\.com\/document\//.test((a.tresc || "").trim()) ? (a.tresc_md || "").trim() : (a.tresc || "").trim());
        a._href = full ? kmUrl("artykul.html", a.slug) : (a.url || "");
      });
      arts = arts.filter(function (a) { return a._href; });
      if (arts.length) init(arts);
    })
    .catch(function (e) { console.warn("Artykuły: zostają karty statyczne —", e.message || e); });
})();
