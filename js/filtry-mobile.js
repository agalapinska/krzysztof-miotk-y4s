/* Telefon i tablet: filtry przewijane w bok (Artykuły, Case studies).
   Rząd sięga krawędzi ekranu, a ostatni widoczny filtr jest zawsze wyraźnie przecięty, żeby było widać, że można przewijać.
   Szerokość filtrów jest lekko korygowana do szerokości ekranu. Gdy wszystkie się mieszczą, nic się nie zmienia. */
(function () {
  "use strict";
  var MIN = 0.42, MAX = 0.7; /* jaka część przeciętego filtra ma być widoczna */
  var css = document.createElement("style");
  css.textContent =
    '.km-peek{box-sizing:border-box!important;width:calc(100% + 2*var(--km-bok))!important;max-width:none!important;margin-left:calc(-1*var(--km-bok))!important;margin-right:calc(-1*var(--km-bok))!important;padding-left:var(--km-bok)!important;padding-right:var(--km-bok)!important}.km-peek[data-pencil-name="Kategorie"]{padding-bottom:1px!important}' +
    ".km-peek-chip>*{padding-left:var(--km-peek)!important;padding-right:var(--km-peek)!important}" +
    ".km-peek-kafel>*{width:var(--km-peek)!important}";
  document.head.appendChild(css);

  function dopasuj(row, kafel) {
    row.classList.remove("km-peek", "km-peek-chip", "km-peek-kafel");
    if (!document.body.classList.contains("km-mob") || !row.children.length) return;
    if (getComputedStyle(row).overflowX !== "auto" || row.scrollWidth <= row.clientWidth + 1) return;
    row.style.setProperty("--km-bok", getComputedStyle(row.parentElement).paddingLeft);
    row.classList.add("km-peek");
    if (row.scrollWidth <= row.clientWidth + 1) return;

    var st = getComputedStyle(row), gap = parseFloat(st.columnGap) || 0, start = parseFloat(st.paddingLeft) || 0;
    var ekran = row.clientWidth, w = Array.prototype.map.call(row.children, function (c) { return c.offsetWidth; }).filter(Boolean);
    var baza = kafel ? w[0] : parseFloat(getComputedStyle(row.children[0]).paddingLeft) || 0;

    /* widoczna część filtra na krawędzi ekranu, gdy każdy filtr jest szerszy o d */
    function widac(d) {
      for (var i = 0, x = start; i < w.length; i++) {
        if (x + w[i] + d > ekran) return Math.max(0, (ekran - x) / (w[i] + d));
        x += w[i] + d + gap;
      }
      return 1;
    }
    var naj = 0, blad = Infinity;
    for (var n = 0; n <= (kafel ? 70 : 20) && blad > 0; n += 2) {
      [n, -n].forEach(function (d) {
        if (d < (kafel ? 0 : -16)) return;
        var v = widac(d), b = v < MIN ? MIN - v : v > MAX ? v - MAX : 0;
        if (b < blad) { blad = b; naj = d; }
      });
    }
    row.style.setProperty("--km-peek", (kafel ? baza + naj : baza + naj / 2) + "px");
    row.classList.add(kafel ? "km-peek-kafel" : "km-peek-chip");
  }

  function wszystkie() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-pencil-name="Kategorie"], .cs-chips'), function (r) { dopasuj(r, false); });
    Array.prototype.forEach.call(document.querySelectorAll(".cs-goals"), function (r) { dopasuj(r, true); });
  }

  wszystkie();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(wszystkie);
  /* układ mobilny (km-mob) włącza pen-fx.js, także po obróceniu telefonu */
  var mob = document.body.classList.contains("km-mob");
  new MutationObserver(function () {
    var teraz = document.body.classList.contains("km-mob");
    if (teraz !== mob) { mob = teraz; wszystkie(); }
  }).observe(document.body, { attributes: true, attributeFilter: ["class"] });
  var szer = window.innerWidth;
  window.addEventListener("resize", function () { if (window.innerWidth !== szer) { szer = window.innerWidth; wszystkie(); } });
})();
