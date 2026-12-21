/* Generowane przez narzedzia/strony/generuj.mjs – nie edytować ręcznie. */
window.KM_STRONY = {"a":["jak-zaplanowac-badania-ux","segmentacja-krok-po-kroku","rite-w-praktyce","badanie-sciezki-klienta-w-czasach-ai","audyt-ux-czlowiek-czy-ai","czy-badania-ux-sie-oplacaja","badania-ux-co-to-jest","cele-pytania-hipotezy-badawcze","jakie-badania-w-fazie-produktu","scenariusz-badania-ux-wzor","audyt-ux-czy-testy-z-uzytkownikami","plan-badan-ux-na-rok","jak-zbadac-lojalnosc-klientow"],"c":["gemini-badania-rite","xtb-optymalizacja-sciezek","olx-segmentacja-klientow","zarzadzanie-ux-case-study-start-upu-finansowego","archetypy-behawioralne-olx-segmentacja-klienta","marka-premium-meble-audyt-ux-i-badania"]};
window.KM_PRZEKIEROWANIA = {};
window.kmHref = function (typ, slug) {
  slug = (window.KM_PRZEKIEROWANIA[typ] || {})[slug] || slug;
  var s = window.KM_STRONY[typ] || [];
  if (s.indexOf(slug) > -1) return (typ === "a" ? "artykul-" : "case-study-") + slug + ".html";
  return (typ === "a" ? "artykul.html" : "case-study.html") + "?slug=" + encodeURIComponent(slug);
};
window.kmU = function (page, slug) { return window.kmHref(/^artykul/.test(page) ? "a" : "c", slug); };
(function () {
  /* stare adresy ?slug= (także slugi połączonych tekstów) → nowe strony */
  var m = /\/(artykul|case-study)\.html$/.exec(location.pathname);
  var slug = new URLSearchParams(location.search).get("slug");
  if (m && slug) {
    var typ = m[1] === "artykul" ? "a" : "c";
    var cel = (window.KM_PRZEKIEROWANIA[typ] || {})[slug] || slug;
    if ((window.KM_STRONY[typ] || []).indexOf(cel) > -1) location.replace(window.kmHref(typ, cel));
  }
})();
