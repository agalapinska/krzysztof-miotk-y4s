/* Lista artykułów (artykuly.html): filtr kategorii, wyróżniony artykuł i strony po 9 kart.
   Karty wszystkich artykułów są gotowe w HTML (narzedzia/strony/generuj.mjs, między <!--km-al-->), skrypt tylko je pokazuje i ukrywa.
   Adres ?tag=<kategoria> (ze strony artykułu) włącza filtr. Wygląd: css/pen-fx.css („Lista artykułów”). */
(function () {
  "use strict";
  var lista = document.querySelector(".km-al");
  if (!lista) return;
  var karty = Array.prototype.slice.call(lista.children);
  var strony = document.querySelector(".km-al-strony");
  var NA_STRONE = 9;
  var stan = { filtr: "Wszystkie", strona: 0 };
  var przypiety = lista.querySelector("li[data-wyr]") || karty[0];

  var fTytul = document.querySelector('[data-pencil-name="FTytuł"]');
  var fSekcja = fTytul ? fTytul.closest('[data-pencil-name="Featured"]') : null;
  var fKarta = fTytul ? fTytul.closest('[data-pencil-name="Featured Card"]') : null;
  var fZajawka = document.querySelector('[data-pencil-name="FZajawka"]');
  var fKat = fSekcja ? fSekcja.querySelector('[data-pencil-name="KatT"]') : null;
  var fData = fSekcja ? fSekcja.querySelector('[data-pencil-name="Data"]') : null;
  var wyrozniony = null;

  function pasuje(li, nazwa) {
    if (nazwa === "Wszystkie") return true;
    var k = (li.getAttribute("data-kat") || "").toLowerCase(), w = nazwa.toLowerCase();
    return k === w || k.indexOf(w) !== -1 || (k && w.indexOf(k) !== -1);
  }

  function pokazWyrozniony(li) {
    wyrozniony = li;
    if (!fSekcja) return;
    fSekcja.style.display = li ? "" : "none";
    if (!li) return;
    var a = li.querySelector("a"), fa = fTytul.querySelector("a");
    if (fa) { fa.innerHTML = li.querySelector("h2").innerHTML; fa.setAttribute("href", a.getAttribute("href")); }
    if (fZajawka) fZajawka.innerHTML = li.querySelector("p").innerHTML;
    if (fKat) fKat.textContent = (li.getAttribute("data-kat") || "").toUpperCase();
    if (fData) fData.textContent = li.getAttribute("data-data") + "  ·  " + li.getAttribute("data-min") + " MIN CZYTANIA";
    var stara = fKarta ? fKarta.querySelector(".km-al-wyr") : null, okl = li.querySelector(".km-al-okl");
    if (stara && okl) {
      var nowa = okl.cloneNode(true);
      nowa.className = nowa.className.replace("km-al-okl", "km-al-wyr");
      nowa.removeAttribute("loading");
      stara.parentNode.replaceChild(nowa, stara);
    }
  }

  /* przyciski kategorii z projektu: wygląd aktywnego i zwykłego bierzemy z HTML, żeby nie dublować stylów */
  var chipy = {}, styl = { aktywny: null, zwykly: null, aktywnyTekst: null, zwyklyTekst: null };

  function rysuj(przewin) {
    var pasujace = karty.filter(function (li) { return pasuje(li, stan.filtr); });
    /* wyróżniony = oznaczony w arkuszu, o ile pasuje do filtra; inaczej najnowszy z filtra */
    pokazWyrozniony(pasujace.indexOf(przypiety) !== -1 ? przypiety : (pasujace[0] || null));
    var reszta = pasujace.filter(function (li) { return li !== wyrozniony; });
    var ile = Math.max(1, Math.ceil(reszta.length / NA_STRONE));
    if (stan.strona >= ile) stan.strona = 0;
    var widoczne = reszta.slice(stan.strona * NA_STRONE, stan.strona * NA_STRONE + NA_STRONE);
    karty.forEach(function (li) { li.hidden = widoczne.indexOf(li) === -1; });
    if (strony) {
      strony.innerHTML = "";
      strony.hidden = ile < 2;
      for (var i = 0; i < ile && ile > 1; i++) (function (i) {
        var b = document.createElement("button");
        b.type = "button";
        b.textContent = String(i + 1);
        b.setAttribute("aria-label", "Strona " + (i + 1));
        if (i === stan.strona) b.setAttribute("aria-current", "page");
        b.addEventListener("click", function () { stan.strona = i; rysuj(true); });
        strony.appendChild(b);
      })(i);
    }
    Object.keys(chipy).forEach(function (nazwa) {
      var chip = chipy[nazwa], aktywny = nazwa === stan.filtr;
      if (nazwa !== "Wszystkie" && !karty.some(function (li) { return pasuje(li, nazwa); })) { chip.style.display = "none"; return; }
      if (styl.aktywny && styl.zwykly) chip.setAttribute("style", aktywny ? styl.aktywny : styl.zwykly);
      if (chip.firstElementChild && styl.aktywnyTekst && styl.zwyklyTekst) chip.firstElementChild.setAttribute("style", aktywny ? styl.aktywnyTekst : styl.zwyklyTekst);
      chip.style.cursor = "pointer";
      chip.setAttribute("aria-pressed", String(aktywny));
    });
    if (przewin) {
      var cel = fSekcja && fSekcja.style.display !== "none" ? fSekcja : lista;
      if (cel.getBoundingClientRect().top < 0) cel.scrollIntoView({ block: "start" });
    }
  }

  Array.prototype.forEach.call(document.querySelectorAll('[data-pencil-name="Kategorie"] > [data-pencil-name^="Chip "]'), function (chip) {
    var nazwa = (chip.textContent || "").replace(/\u00a0/g, " ").trim();
    chipy[nazwa] = chip;
    var s = chip.getAttribute("style") || "", t = chip.firstElementChild ? (chip.firstElementChild.getAttribute("style") || "") : "";
    if (nazwa === "Wszystkie") { styl.aktywny = s; styl.aktywnyTekst = t; }
    else if (!styl.zwykly) { styl.zwykly = s; styl.zwyklyTekst = t; }
    chip.setAttribute("role", "button");
    chip.setAttribute("tabindex", "0");
    var wybierz = function () { stan.filtr = nazwa; stan.strona = 0; rysuj(false); };
    chip.addEventListener("click", wybierz);
    chip.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); wybierz(); } });
  });

  /* cała karta wyróżnionego prowadzi do artykułu */
  if (fKarta) {
    fKarta.style.cursor = "pointer";
    fKarta.addEventListener("click", function (e) {
      if (e.target.closest && e.target.closest("a")) return;
      var a = wyrozniony && wyrozniony.querySelector("a");
      if (a) window.location.href = a.getAttribute("href");
    });
  }

  var tag = new URLSearchParams(location.search).get("tag") || "";
  if (tag) {
    Object.keys(chipy).forEach(function (n) {
      var a = n.toLowerCase(), b = tag.toLowerCase();
      if (a === b || a.indexOf(b) !== -1 || b.indexOf(a) !== -1) stan.filtr = n;
    });
  }
  rysuj(false);
})();
