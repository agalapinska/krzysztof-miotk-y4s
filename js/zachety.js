/* Zachęty przy dolnej krawędzi strony („friendly reminder”): mały dymek z zapisem e-maila do Sendera.
   - raport: skrót raportu z audytu UX sklepu noo.ma; strona główna po przewinięciu połowy, case-studies.html od razu po wejściu,
   - newsletter: artykuły (artykul-*.html), gdy czytelnik minie 1/3 tekstu; artykuł o OKI w XTB: po 1/2 tekstu i z własnym opisem.
   Dymek bez przyciemnienia strony. Czeka, aż ktoś zdecyduje w banerze Cookiebota, omija jego ikonę, chowa się przy stopce
   i formularzach na stronie, przy otwartym menu na telefonie i przy panelu kalendarza. Po zamknięciu (krzyżyk, Esc) nie wraca
   przez PRZERWA_DNI, po zapisie wcale; w jednej wizycie najwyżej jeden dymek, nigdy dwa naraz.
   Wisi na <html>, poza <body>, bo body ma zoom (jak panel kalendarza w pen-fx.js). Style: css/zachety.css (ładowane stąd, z tym samym ?v=).
   Skrypt dołączają: index.html, case-studies.html i szablon artykul.html (z niego generuj.mjs robi wszystkie artykul-*.html). */
(function () {
  "use strict";

  /* ===== KONFIGURACJA – włączenie albo wyłączenie wariantu to zmiana WLACZONE w tym jednym miejscu =====
     GitHub Pages trzyma pliki w przeglądarce 10 minut, więc zmiana dotrze do wszystkich bez podbijania ?v=. */
  var ZACHETY = {
    raport: {
      /* Włączone 28.12.2026: link w mailu z automatyzacji Noo.ma podmieniony na nowy skrót i przetestowany. */
      WLACZONE: true,
      /* Sender: formularz „Raport UX/UI - Noo.ma - KrzysztofMiotk.pl” → grupy „LM: Raport UX/UI Noo.ma” i „Pobrał Lead Magnet”
         → automatyzacja „Raport UX/UI - Noo.ma - KrzysztofMiotk.pl Workflow” (mail o skróconym raporcie noo.ma).
         Formularz „Raport Audyt UX” (dLg6E4) uruchamia automatyzację „Lead Magnet - Audyt UX”, której mail mówi o raporcie O.W.C.A.,
         więc do tego dymka pasuje dopiero po zmianie maila. */
      formularz: "aMjDG3",
      tytul: "Przykładowy raport?",
      opis: "Skrócona wersja raportu z\u00a0audytu UX sklepu noo.ma. Wyślę ją na\u00a0Twój e-mail.",
      przycisk: "Chcę raport",
      wyslij: "Wyślij raport",
      zgoda: "Oprócz raportu dostaniesz mój newsletter o\u00a0UX. Wypiszesz się jednym kliknięciem. Administrator danych: Krzysztof Miotk ({polityka}).",
      dzieki: "Dzięki! Raport jest już w\u00a0drodze. Jeśli nie zobaczysz maila w\u00a0ciągu kilku minut, zajrzyj do spamu."
    },
    newsletter: {
      WLACZONE: true,
      /* Sender: formularz „Newsletter – krzysztofmiotk.pl” → grupa o tej samej nazwie, bez potwierdzania zapisu (ten sam co w stopce, pen-fx.js 4h). */
      formularz: "dNxDMm",
      tytul: "Nowe artykuły na\u00a0maila?",
      opis: "Raz w\u00a0miesiącu, tylko konkrety. Zero spamu.",
      przycisk: "Zapisz mnie",
      wyslij: "Zapisuję się",
      zgoda: "Zapisując się, zgadzasz się na\u00a0maile o\u00a0UX (artykuły, przemyślenia, oferty). Wypiszesz się jednym kliknięciem. Administrator danych: Krzysztof Miotk ({polityka}).",
      dzieki: "Dzięki! Jesteś na\u00a0liście. Kolejny newsletter przyjdzie prosto na\u00a0Twoją skrzynkę."
    }
  };
  var PRZERWA_DNI = 30;  /* po zamknięciu dymek nie wraca przez 30 dni (przerwa z artykułu o pop-upach) */
  var PO_COOKIES_MS = 1500;  /* odstęp od zamknięcia banera Cookiebota: nigdy dwa okna jedno po drugim */

  /* gdzie i kiedy; strefy = elementy, przy których dymek się chowa (stopka, formularze na stronie, kalendarz, koniec artykułu) */
  var REGULY = [
    { typ: "raport", strona: /^\/(index\.html)?$/, kiedy: "polowa-strony",
      strefy: '[data-pencil-name="Footer"], .km-nl-input, .km-kal-slot' },
    { typ: "raport", strona: /\/case-studies\.html$/, kiedy: "od-razu",
      strefy: '[data-pencil-name="Footer"], [data-pencil-name="Newsletter Band"]' },
    /* Artykuł o OKI w XTB (2.01.2027, polecenie Krzysztofa): dymek po połowie tekstu, z informacją, że newsletter to UX i to, co u Krzysztofa w życiu, też w finansach.
       „inne” podmienia teksty wariantu tylko na tej stronie; formularz i pamięć zamknięcia są wspólne z pozostałymi artykułami. */
    { typ: "newsletter", strona: /\/artykul-jak-zalozyc-oki-w-xtb\.html$/, kiedy: "polowa-tekstu",
      inne: {
        tytul: "UX i\u00a0co u\u00a0mnie, na\u00a0maila?",
        opis: "Piszę o\u00a0UX i\u00a0o\u00a0tym, co u\u00a0mnie w\u00a0życiu - również w\u00a0finansach. Raz w\u00a0miesiącu, zero spamu.",
        zgoda: "Zapisując się, zgadzasz się na\u00a0maile o\u00a0UX i\u00a0o\u00a0tym, co u\u00a0mnie, również w\u00a0finansach (artykuły, przemyślenia, oferty). Wypiszesz się jednym kliknięciem. Administrator danych: Krzysztof Miotk ({polityka})."
      },
      strefy: '[data-pencil-name="Artykuł CTA"], [data-pencil-name="Kolejne"], [data-pencil-name="Footer"]' },
    { typ: "newsletter", strona: /\/artykul(-[a-z0-9-]+)?\.html$/, kiedy: "tretina-tekstu",
      strefy: '[data-pencil-name="Artykuł CTA"], [data-pencil-name="Kolejne"], [data-pencil-name="Footer"]' }
  ];
  /* przyciski i linki „demo raportu” (dawniej pobranie z Dysku bez e-maila): od 01.01.2027 otwierają formularz z e-mailem */
  var DEMO_A = 'a[href*="1i2jCNOw_7D6RibchM1QZjVXg1fIcm3do"], a[href*="Ivy42q8xUOy3LQSoy4vm4mPrRQ1q8gn2BjzgpZSg"]';
  var DEMO_T = /^pobierz demo( raportu)?$/i;

  var d = document, html = d.documentElement;
  var skrypt = d.currentScript;

  /* --- pamięć: localStorage (zamknięcie, zapis), sessionStorage (jeden dymek na wizytę) --- */
  function stan(typ) { try { return JSON.parse(localStorage.getItem("km-zacheta-" + typ) || "null"); } catch (e) { return null; } }
  function ustaw(typ, s) { try { localStorage.setItem("km-zacheta-" + typ, JSON.stringify({ s: s, t: Date.now() })); } catch (e) {} }
  function pamiecDziala() {
    try {
      localStorage.setItem("km-zacheta-test", "1"); localStorage.removeItem("km-zacheta-test");
      sessionStorage.setItem("km-zacheta-test", "1"); sessionStorage.removeItem("km-zacheta-test");
      return true;
    } catch (e) { return false; }
  }
  function wstrzymany(typ) {
    /* zapis po raport to też zgoda na newsletter, więc o newsletter już nie pytamy */
    if (typ === "newsletter") { var r = stan("raport"); if (r && r.s === "zapisany") return true; }
    var z = stan(typ);
    if (!z) return false;
    if (z.s === "zamkniety") return Date.now() - (z.t || 0) < PRZERWA_DNI * 864e5;
    return true; /* „zapisany” albo „ma-raport”: nie pytamy więcej */
  }
  function byloWSesji() { try { return !!sessionStorage.getItem("km-zacheta-sesja"); } catch (e) { return true; } }

  function sledz(nazwa, p) {
    try { if (window.kmTrack) window.kmTrack(nazwa, p || { typ: R ? R.typ : "" }); } catch (e) {}
  }

  /* Zapis z pola w stopce (pen-fx.js 4h zgłasza „newsletter_signup”): ta osoba jest już na liście. */
  (function () {
    var org = window.kmTrack;
    if (typeof org !== "function" || org._kmZach) return;
    var nowy = function (nazwa) {
      if (nazwa === "newsletter_signup") ustaw("newsletter", "zapisany");
      return org.apply(this, arguments);
    };
    nowy._kmZach = 1;
    window.kmTrack = nowy;
  })();

  /* Klik w „Pobierz Demo Raportu” albo link do PDF: zamiast pobrania formularz. Przechwycenie na document (capture)
     wyprzedza obsługę z pen-fx.js. Bez JavaScriptu link działa jak dawniej. */
  function czyDemo(t) {
    if (!t || !t.closest) return false;
    if (t.closest(DEMO_A)) return true;
    for (var x = t, i = 0; x && x !== d.body && i < 5; x = x.parentElement, i++) {
      if (DEMO_T.test((x.textContent || "").replace(/s+/g, " ").trim())) return true;
    }
    return false;
  }
  d.addEventListener("click", function (e) {
    if (!ZACHETY.raport.WLACZONE || !czyDemo(e.target)) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    naZadanie();
  }, true);

  var P = location.pathname, R = null;
  for (var i = 0; i < REGULY.length; i++) if (REGULY[i].strona.test(P)) { R = REGULY[i]; break; }
  var C = R && ZACHETY[R.typ];
  if (C && R.inne) { var C0 = C; C = {}; for (var k in C0) C[k] = C0[k]; for (k in R.inne) C[k] = R.inne[k]; }
  /* auto = dymek sam się pokazuje; bez tego działa tylko na kliknięcie w demo raportu */
  var auto = !!(C && C.WLACZONE) && !window.kmZacheta;  /* nigdy dwa naraz, nawet gdyby skrypt trafił na stronę dwa razy */
  if (auto) {
    window.kmZacheta = R.typ;
    /* bez pamięci przeglądarki nie zapamiętamy zamknięcia, a wtedy dymek wracałby na każdej stronie */
    if (!pamiecDziala() || wstrzymany(R.typ) || byloWSesji()) auto = false;
  }

  /* --- style: dopiero gdy dymek ma szansę się pokazać --- */
  var cssOk = false;
  function ladujCss(potem) {
    var v = skrypt && /[?&]v=([^&#]+)/.exec(skrypt.src || "");
    var l = d.createElement("link");
    l.rel = "stylesheet";
    l.href = new URL("../css/zachety.css" + (v ? "?v=" + v[1] : ""), (skrypt && skrypt.src) || location.href).href;
    l.onload = function () { cssOk = true; potem(); };
    d.head.appendChild(l);
  }
  if (auto) ladujCss(function () { sprobuj(); });

  /* --- kiedy: próg przewinięcia albo od razu po wczytaniu --- */
  var wyzwolony = false, ramka = 0;
  function prog() {
    ramka = 0;
    if (wyzwolony) return;
    if (R.kiedy === "polowa-strony") {
      var max = html.scrollHeight - window.innerHeight;
      if (max > 0 && window.scrollY / max >= 0.5) wyzwolony = true;
    } else if (R.kiedy === "tretina-tekstu" || R.kiedy === "polowa-tekstu") {
      var b = d.querySelector('[data-pencil-name="Artykuł Body"]');
      if (!b) return;
      var r = b.getBoundingClientRect();
      /* linia czytania w połowie ekranu minęła 1/3 (albo 1/2) tekstu */
      if (r.height > 0 && (window.innerHeight / 2 - r.top) / r.height >= (R.kiedy === "polowa-tekstu" ? 1 / 2 : 1 / 3)) wyzwolony = true;
    }
    if (wyzwolony) { window.removeEventListener("scroll", naScroll); sprobuj(); }
  }
  function naScroll() { if (!ramka) ramka = requestAnimationFrame(prog); }
  if (!auto) {
    /* bez samoczynnego pokazywania */
  } else if (R.kiedy === "od-razu") {
    var start = function () { setTimeout(function () { wyzwolony = true; sprobuj(); }, 1000); };
    if (d.readyState === "complete") start(); else window.addEventListener("load", start);
  } else {
    window.addEventListener("scroll", naScroll, { passive: true });
    if (window.scrollY > 0) naScroll(); /* strona wczytana już przewinięta (powrót, odświeżenie) */
  }

  /* --- Cookiebot: dymek dopiero po decyzji w banerze, nigdy razem z nim --- */
  function bannerWidac() {
    var b = d.getElementById("CybotCookiebotDialog");
    if (!b) return false;
    var s = getComputedStyle(b);
    return s.display !== "none" && s.visibility !== "hidden" && b.getBoundingClientRect().height > 0;
  }
  var cbWolny = false;
  (function () {
    var cb = window.Cookiebot;
    /* gdy uc.js się nie wczytał (np. bloker), window.Cookiebot to sam <script id="Cookiebot"> – wtedy banera nie ma */
    if (!cb || typeof cb.hasResponse !== "boolean" || (cb.hasResponse && !bannerWidac())) { cbWolny = true; return; }
    var juz = false;
    var dalej = function () {
      if (juz || bannerWidac()) return;
      juz = true;
      setTimeout(function () { cbWolny = true; sprobuj(); }, PO_COOKIES_MS);
    };
    ["CookiebotOnAccept", "CookiebotOnDecline"].forEach(function (n) { window.addEventListener(n, function () { setTimeout(dalej, 50); }); });
    /* banera nie ma mimo braku decyzji (domena spoza Cookiebota, podgląd lokalny): po 6 s sprawdzamy jeszcze raz */
    setTimeout(dalej, 6000);
  })();
  /* baner otwarty ponownie (ikona Cookiebota) albo spóźniony: dymek chowa się na ten czas */
  window.addEventListener("CookiebotOnDialogDisplay", function () { if (el) el.classList.add("is-cb"); });
  ["CookiebotOnAccept", "CookiebotOnDecline"].forEach(function (n) {
    window.addEventListener(n, function () {
      setTimeout(function () { if (el) { el.classList.remove("is-cb"); odsun(); } }, PO_COOKIES_MS);
    });
  });

  function sprobuj() {
    if (el || !wyzwolony || !cssOk || !cbWolny || wstrzymany(R.typ)) return;
    pokaz();
  }

  function naZadanie() {
    if (el && R && R.typ === "raport") { el.classList.remove("is-schowany"); rozwin(); return; }
    if (el) zamknij(false);
    wyzwolony = false;
    auto = false;
    R = { typ: "raport", strefy: ".km-zach-brak" };
    C = ZACHETY.raport;
    var otworz = function () {
      if (el) return;
      pokaz();
      ioGotowy = true;
      el.classList.remove("is-schowany");
      void el.offsetWidth;
      rozwin();
    };
    if (cssOk) otworz(); else ladujCss(otworz);
  }

  /* --- dymek --- */
  var IKONY = {
    raport: '<svg viewBox="0 0 48 48" fill="none" focusable="false"><g class="km-zach-dok">' +
      '<path d="M11 5h18l9 9v29H11z" fill="#fff" stroke="#5205E7" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M29 5v9h9" stroke="#5205E7" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M16 14h8M16 19h15" stroke="#A399FD" stroke-width="2" stroke-linecap="round"/>' +
      '<path d="M16 38V30M22.5 38V25M29 38v-6" stroke="#5205E7" stroke-width="3.2"/>' +
      '<path d="M14 38.5h19" stroke="#A399FD" stroke-width="1.6" stroke-linecap="round"/></g></svg>',
    newsletter: '<svg viewBox="0 0 48 48" fill="none" focusable="false">' +
      '<g class="km-zach-list"><path d="M13 7h22v22H13z" fill="#fff" stroke="#A399FD" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M18 13h12M18 18h8" stroke="#A399FD" stroke-width="2" stroke-linecap="round"/></g>' +
      '<path d="M6 19l18 13 18-13v22H6z" fill="#F6F4FD" stroke="#5205E7" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M6 41l14-12M42 41L28 29" stroke="#5205E7" stroke-width="2" stroke-linecap="round"/></svg>'
  };
  var STRZALKA = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 12h14M12 5l7 7-7 7"/></svg>';
  var KRZYZYK = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M18 6 6 18M6 6l12 12"/></svg>';

  var el = null, cta, x, form, inp, btn, err, ok, poprzedni = null, wysyla = false, zakryte = false, io = null, ioGotowy = false, czasOk = 0, widziany = false;

  function pokaz() {
    el = d.createElement("section");
    el.className = "km-zach km-zach--" + R.typ + " is-schowany";
    el.setAttribute("aria-labelledby", "km-zach-t");
    el.innerHTML =
      '<div class="km-zach-k">' +
        '<div class="km-zach-g">' +
          '<span class="km-zach-ik" aria-hidden="true">' + IKONY[R.typ] + "</span>" +
          '<p class="km-zach-t" id="km-zach-t">' + C.tytul + "</p>" +
          '<p class="km-zach-p">' + C.opis + "</p>" +
          '<button type="button" class="km-zach-o" aria-expanded="false" aria-controls="km-zach-f">' + C.przycisk + STRZALKA + "</button>" +
        "</div>" +
        '<button type="button" class="km-zach-x" aria-label="Zamknij">' + KRZYZYK + "</button>" +
        '<div class="km-zach-d">' +
        '<form class="km-zach-f" id="km-zach-f" novalidate hidden>' +
          '<label class="km-zach-l" for="km-zach-e">Twój e-mail</label>' +
          '<div class="km-zach-r">' +
            '<input class="km-zach-i" id="km-zach-e" name="email" type="email" autocomplete="email" inputmode="email" enterkeyhint="send" ' +
              'required placeholder="imie@firma.pl" aria-describedby="km-zach-err km-zach-z" data-clarity-mask="true">' +
            '<button type="submit" class="km-zach-b">' + C.wyslij + "</button>" +
          "</div>" +
          '<p class="km-zach-err" id="km-zach-err" role="alert"></p>' +
          '<p class="km-zach-z" id="km-zach-z">' + C.zgoda.replace("{polityka}", '<a href="/polityka-prywatnosci/">polityka prywatności</a>') + "</p>" +
        "</form>" +
        '<p class="km-zach-ok" role="status"></p>' +
        "</div>" +
      "</div>";
    html.appendChild(el);
    cta = el.querySelector(".km-zach-o");
    x = el.querySelector(".km-zach-x");
    form = el.querySelector("form");
    inp = el.querySelector(".km-zach-i");
    btn = el.querySelector(".km-zach-b");
    err = el.querySelector(".km-zach-err");
    ok = el.querySelector(".km-zach-ok");

    cta.addEventListener("click", rozwin);
    x.addEventListener("click", function () { zamknij(true); });
    form.addEventListener("submit", wyslij);
    inp.addEventListener("input", function () { if (err.textContent) { err.textContent = ""; inp.removeAttribute("aria-invalid"); } });
    el.addEventListener("focusin", odswiez);
    el.addEventListener("focusout", function () { setTimeout(odswiez, 0); });

    strefy();
    odsun();
    [1000, 3000, 6000].forEach(function (t) { setTimeout(odsun, t); }); /* ikona Cookiebota pojawia się chwilę po zgodzie */
    window.addEventListener("resize", odsun);
    if (window.visualViewport) {
      window.visualViewport.addEventListener("resize", klawiatura);
      window.visualViewport.addEventListener("scroll", klawiatura);
    }
    /* wejście: transform i przezroczystość, więc bez przesunięć układu (CLS) */
    void el.offsetWidth;
    requestAnimationFrame(function () { odswiez(); });
  }

  function rozwin() {
    if (!el || el.classList.contains("is-rozwiniety")) return;
    el.classList.add("is-rozwiniety");
    cta.setAttribute("aria-expanded", "true");
    form.hidden = false;
    zapas();
    sledz("zacheta_rozwin");
    try { inp.focus({ preventScroll: true }); } catch (e) { inp.focus(); }
  }

  function blad(t) {
    err.textContent = t;
    if (t) { inp.setAttribute("aria-invalid", "true"); try { inp.focus({ preventScroll: true }); } catch (e) {} }
  }

  function wyslij(ev) {
    ev.preventDefault();
    var v = (inp.value || "").trim();
    /* komunikaty mieszczą się w jednej linii (miejsce na nią jest zarezerwowane w css) */
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) { blad("Wpisz pełny adres e-mail."); return; }
    if (wysyla) return;
    wysyla = true;
    /* aria-disabled zamiast disabled: wyłączony przycisk gubi fokus, a ten ma zostać w dymku */
    btn.setAttribute("aria-disabled", "true");
    err.textContent = "";
    var koniec = function () { wysyla = false; btn.removeAttribute("aria-disabled"); };
    fetch("https://stats.sender.net/forms/" + C.formularz + "/subscribe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: v, site_visit: false, url: location.href })
    })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, j: j }; }); })
      .then(function (res) {
        koniec();
        if (res.ok && res.j && res.j.success) { sukces(); return; }
        if (res.j && res.j.type === "validation") { blad("Ten adres e-mail jest niepoprawny."); return; }
        blad("Nie udało się zapisać. Spróbuj za chwilę.");
      })
      .catch(function () { koniec(); blad("Brak połączenia. Spróbuj za chwilę."); });
  }

  function sukces() {
    ustaw(R.typ, "zapisany");
    if (R.typ === "newsletter") sledz("newsletter_signup", { zrodlo: "dymek" });
    sledz("zacheta_zapis");
    var wSrodku = el.contains(d.activeElement);
    /* podziękowanie kładzie się na formularzu, a ten zostaje (niewidoczny): dymek nie zmienia wysokości, więc nic nie skacze */
    el.classList.add("is-gotowe");
    ok.textContent = C.dzieki;
    if (wSrodku) { ok.setAttribute("tabindex", "-1"); try { ok.focus({ preventScroll: true }); } catch (e) {} }
    czasOk = setTimeout(function () { zamknij(false); }, 10000);
  }

  /* zamknięcie: z przyciskiem albo Esc = przerwa PRZERWA_DNI; po zapisie dymek po prostu znika */
  function zamknij(przezUzytkownika) {
    if (!el) return;
    clearTimeout(czasOk);
    if (przezUzytkownika && !el.classList.contains("is-gotowe")) { ustaw(R.typ, "zamkniety"); sledz("zacheta_zamknij"); }
    var wSrodku = el.contains(d.activeElement);
    var stary = el;
    el = null;
    zapas();
    stary.classList.add("is-schowany");
    if (io) { io.disconnect(); io = null; }
    window.removeEventListener("resize", odsun);
    setTimeout(function () { if (stary.parentNode) stary.parentNode.removeChild(stary); }, 400);
    if (wSrodku && poprzedni && d.contains(poprzedni)) { try { poprzedni.focus({ preventScroll: true }); } catch (e) {} }
  }
  function schowajNaDobre() { zamknij(false); }

  /* Esc zamyka dymek, gdy fokus jest w nim albo nigdzie (nie przejmuje Esc z innych pól ani z panelu kalendarza) */
  d.addEventListener("keydown", function (e) {
    if (e.key !== "Escape" || !el || el.classList.contains("is-schowany") || getComputedStyle(el).visibility === "hidden") return;
    if (html.classList.contains("km-kal-otwarty")) return;
    var a = d.activeElement;
    if (el.contains(a) || !a || a === d.body || a === html) { e.preventDefault(); zamknij(true); }
  });
  /* skąd wrócić fokusem po zamknięciu */
  d.addEventListener("focusin", function (e) { if (!el || !el.contains(e.target)) poprzedni = e.target; }, true);

  /* stopka, formularze na stronie, kalendarz, koniec artykułu: zwinięty dymek chowa się, żeby ich nie zasłaniać */
  function strefy() {
    var lista = Array.prototype.slice.call(d.querySelectorAll(R.strefy));
    if (R.typ === "raport") {
      lista = lista.concat(Array.prototype.slice.call(d.querySelectorAll(DEMO_A)));
      Array.prototype.forEach.call(d.querySelectorAll("body div"), function (k) {
        if (!k.children.length && DEMO_T.test((k.textContent || "").trim())) lista.push(k.parentElement || k);
      });
    }
    if (!lista.length || !("IntersectionObserver" in window)) { ioGotowy = true; return; }
    var naEkranie = 0;
    io = new IntersectionObserver(function (wpisy) {
      wpisy.forEach(function (w) {
        var bylo = !!w.target._kmZach;
        w.target._kmZach = w.isIntersecting;
        if (bylo !== w.isIntersecting) naEkranie += w.isIntersecting ? 1 : -1;
      });
      zakryte = naEkranie > 0;
      ioGotowy = true; /* pierwszy odczyt stref: dopiero teraz wiadomo, czy dymek może wjechać */
      odswiez();
    });
    lista.forEach(function (k) { io.observe(k); });
  }
  function odswiez() {
    if (!el) return;
    var zajety = el.classList.contains("is-rozwiniety") || el.contains(d.activeElement);
    var schowany = !ioGotowy || (zakryte && !zajety);
    el.classList.toggle("is-schowany", schowany);
    zapas();
    /* wizyta „zużyta” dopiero, gdy dymek naprawdę był na ekranie */
    if (!schowany && !widziany) {
      widziany = true;
      try { sessionStorage.setItem("km-zacheta-sesja", R.typ); } catch (e) {}
      sledz("zacheta_pokaz");
    }
  }

  /* Fokus z klawiatury nie chowa się pod dymkiem (WCAG 2.4.11): przeglądarka przewija stronę z zapasem na dole.
     scroll-padding nie przesuwa układu, zmienia tylko to, dokąd przewija się do elementu. */
  function zapas() {
    if (!el || el.classList.contains("is-schowany")) { html.style.scrollPaddingBottom = ""; return; }
    html.style.scrollPaddingBottom = Math.max(0, Math.ceil(window.innerHeight - el.getBoundingClientRect().top + 8)) + "px";
  }

  /* Położenie: ikona Cookiebota (na dole po lewej) – na wąskim ekranie dymek zaczyna się za nią, a gdyby stała po prawej,
     dymek idzie nad nią. W artykule na szerokim ekranie dymek mieści się na marginesie obok kolumny tekstu, jeśli jest miejsce. */
  function odsun() {
    if (!el) return;
    /* kolumna tekstu to akapity; sam „Artykuł Body” ma pełną szerokość z wcięciami */
    var szer = 0, kol = R.typ === "newsletter" && html.clientWidth > 640 &&
      (d.querySelector('[data-pencil-name="Artykuł Body"] [data-pencil-name="p"]') || d.querySelector('[data-pencil-name="Artykuł Body"]'));
    if (kol) {
      var wolne = html.clientWidth - kol.getBoundingClientRect().right - 24 - 16;
      if (wolne >= 290) szer = Math.min(360, Math.floor(wolne));
    }
    if (szer) el.style.setProperty("--km-zach-w", szer + "px"); else el.style.removeProperty("--km-zach-w");
    var w = d.getElementById("CookiebotWidget"), l = 0, b = 0;
    if (w) {
      var s = getComputedStyle(w), r = w.getBoundingClientRect(), vw = html.clientWidth;
      if (s.display !== "none" && s.visibility !== "hidden" && r.width && r.bottom > window.innerHeight - 140) {
        var zLewej = r.left + r.width / 2 < vw / 2;
        if (zLewej && vw <= 640) l = Math.ceil(r.right + 8);  /* ta sama granica co w css/zachety.css */
        else if (!zLewej) b = Math.ceil(window.innerHeight - r.top + 8);
      }
    }
    if (l) el.style.setProperty("--km-zach-l", l + "px"); else el.style.removeProperty("--km-zach-l");
    if (b) el.style.setProperty("--km-zach-b", b + "px"); else el.style.removeProperty("--km-zach-b");
    zapas();
  }

  /* klawiatura ekranowa na telefonie: dymek z polem e-mail jedzie nad nią (translate, bez przesuwania układu) */
  function klawiatura() {
    if (!el) return;
    var vv = window.visualViewport, kb = Math.max(0, window.innerHeight - vv.height - vv.offsetTop);
    if (kb > 80) el.style.setProperty("--km-zach-kb", Math.round(kb) + "px");
    else el.style.removeProperty("--km-zach-kb");
  }

  /* zamknięty w innej karcie albo strona wróciła z pamięci przeglądarki: nie pokazujemy go dalej */
  function sprawdzPamiec() { if (el && wstrzymany(R.typ) && !el.classList.contains("is-gotowe")) zamknij(false); }
  window.addEventListener("storage", function (e) { if (e.key && e.key.indexOf("km-zacheta-") === 0) sprawdzPamiec(); });
  window.addEventListener("pageshow", function (e) { if (e.persisted) sprawdzPamiec(); });
})();
