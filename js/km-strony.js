/* Generowane przez narzedzia/strony/generuj.mjs – nie edytować ręcznie. */
window.KM_STRONY = {"a":["jak-zaplanowac-badania-ux","segmentacja-krok-po-kroku","rite-w-praktyce","jtbd-bledy-interpretacji","badanie-sciezki-klienta-w-czasach-ai","audyt-ux-czlowiek-czy-ai","czy-badania-ux-sie-oplacaja","badania-ux-co-to-jest","cele-pytania-hipotezy-badawcze","jakie-badania-w-fazie-produktu","scenariusz-badania-ux-wzor","audyt-ux-czy-testy-z-uzytkownikami","plan-badan-ux-na-rok","jak-zbadac-lojalnosc-klientow","xtb-optymalizacja-sciezek","pomysl-na-produkt","badania-ux-bez-dzialu-badawczego-erli","komu-zlecic-badania-ux","ile-kosztuje-audyt-ux","raport-z-badan-w-szufladzie","audyt-dostepnosci","european-accessibility-act","warsztaty-w-segmentacji","waga-bledu-ux","ile-trwa-badanie-ux","analityka-czy-rozmowy","zapalniki-akcji","insight","badania-dzienniczkowe","propozycja-wartosci","premortem","raport-z-audytu-ux","segmentacja-behawioralna-rfm","warsztaty-z-interesariuszami","zespol-ux-scentralizowany-czy-rozproszony","omnichannel","priorytetyzacja-wnioskow","dlaczego-klienci-odchodza","koszyk-i-checkout","badania-ux-w-banku","jak-zalozyc-oki-w-xtb","badanie-interesariuszy","kto-za-co-odpowiada-w-badaniach"],"c":["gemini-badania-rite","olx-segmentacja-klientow","zarzadzanie-ux-case-study-start-upu-finansowego","mobywatel-testy-uzytecznosci-przed-wdrozeniem","marka-premium-meble-audyt-ux-i-badania","ubezpieczenie-w-aplikacji-banku","erli-customer-journey-map","badania-ux-prywatna-klinika","globalny-marketplace-ekspansja","badania-ux-ksiegarnia-online","marketplace-badania-usa-i-europa","segmentacja-nowego-produktu-ubezpieczeniowego","ergo-hestia-samsung-badania-ux","metoda-platnosci-badania-ux"]};
window.KM_PRZEKIEROWANIA = {"c":{"archetypy-behawioralne-olx-segmentacja-klienta":"olx-segmentacja-klientow","xtb-optymalizacja-sciezek":"a:xtb-optymalizacja-sciezek"}};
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
  var m = /\/(artykul|case-study)\.html$/.exec(location.pathname);
  var slug = new URLSearchParams(location.search).get("slug");
  if (m && slug) {
    var typ = m[1] === "artykul" ? "a" : "c";
    var cel = window.kmCel(typ, slug);
    if ((window.KM_STRONY[cel[0]] || []).indexOf(cel[1]) > -1) location.replace(window.kmHref(cel[0], cel[1]));
  }
})();
