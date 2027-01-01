/* adresy stron artykułów/case (js/km-strony.js); bez niego stary adres ?slug= */
function kmUrl(p, s) { return window.kmU ? window.kmU(p, s) : p + "?slug=" + encodeURIComponent(s); }
/* Mikrointerakcje na eksportach z pen.dev — porty animacji z krzysztof-miotk/js/main.js */
(function () {
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  /* Taśmy w ruchu: kursor nad taśmą albo przytrzymanie palcem lub myszą zatrzymuje ruch, puszczenie go wznawia.
     Zamiast osobnego przycisku pauzy (decyzja Krzysztofa 27.12.2026). Zdarzenia pointer*, bo po dotknięciu
     przeglądarka dosyła sztuczne mouseenter i taśma stała potem do następnego stuknięcia obok. */
  function kmStop(el, ustaw) {
    var nad = false, trzyma = false;
    function daj() { ustaw(nad || trzyma); }
    el.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") { nad = true; daj(); } });
    el.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse") { nad = false; trzyma = false; daj(); } });
    el.addEventListener("pointerdown", function () { trzyma = true; daj(); });
    ["pointerup", "pointercancel"].forEach(function (n) { el.addEventListener(n, function () { trzyma = false; daj(); }); });
  }
  /* Rezerwacja rozmowy: kalendarz Calendly w panelu wysuwanym z prawej, na telefonie na cały ekran.
     Zastąpił widżet wbudowany w stronę i okno Calendly: strona pod spodem nie zmienia układu (decyzja Krzysztofa 27.12.2026).
     Panel wisi na <html>, poza <body>, bo body ma zoom i panel skalowałby się razem ze stroną. Style: .km-kal w pen-fx.css.
     Zamykanie: przycisk, tło, Esc i „wstecz” w przeglądarce (na telefonie to odruch przy panelu na cały ekran). */
  var KM_CAL = "https://calendly.com/krzysiek-quale/15min?hide_gdpr_banner=1";
  var kmKal = null;
  function kmKalZamknij() {
    if (!kmKal || !kmKal.otwarty) return;
    kmKal.otwarty = false;
    kmKal.el.classList.remove("is-on");
    document.documentElement.classList.remove("km-kal-otwarty");
    document.documentElement.style.paddingRight = "";
    if (kmKal.wroc && kmKal.wroc.focus) { try { kmKal.wroc.focus({ preventScroll: true }); } catch (e) {} }
  }
  function kmKalendarz(ev) {
    var d = document, html = d.documentElement;
    if (ev && ev.preventDefault) ev.preventDefault();
    if (!kmKal) {
      var el = d.createElement("div");
      el.className = "km-kal";
      el.innerHTML = '<div class="km-kal-tlo"></div>' +
        '<div class="km-kal-panel" role="dialog" aria-modal="true" aria-labelledby="km-kal-t">' +
        '<div class="km-kal-gl"><div><p id="km-kal-t" class="km-kal-t">Umów bezpłatną rozmowę</p><p class="km-kal-p">15 minut, online</p></div>' +
        '<button type="button" class="km-kal-x" aria-label="Zamknij kalendarz"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg></button></div>' +
        '<div class="km-kal-ramka"><p class="km-kal-czek">Wczytuję kalendarz…</p></div>' +
        '<p class="km-kal-zap">Kalendarz się nie wczytał? <a href="' + KM_CAL + '" target="_blank" rel="noopener">Otwórz go w nowej karcie</a></p></div>';
      html.appendChild(el);
      kmKal = { el: el, panel: el.querySelector(".km-kal-panel"), x: el.querySelector(".km-kal-x"), ramka: el.querySelector(".km-kal-ramka"), otwarty: false, wroc: null };
      var zamknij = function () {
        if (!kmKal.otwarty) return;
        if (history.state && history.state.kmKal) history.back(); else kmKalZamknij();
      };
      el.querySelector(".km-kal-tlo").addEventListener("click", zamknij);
      kmKal.x.addEventListener("click", zamknij);
      window.addEventListener("popstate", kmKalZamknij);
      d.addEventListener("keydown", function (e) {
        if (!kmKal.otwarty) return;
        if (e.key === "Escape") { e.preventDefault(); zamknij(); return; }
        if (e.key !== "Tab") return;
        /* fokus zostaje w panelu: przycisk zamknięcia, kalendarz, link zapasowy */
        var f = kmKal.panel.querySelectorAll("button, iframe, a[href]"), pierwszy = f[0], ostatni = f[f.length - 1];
        if (!kmKal.panel.contains(d.activeElement)) { e.preventDefault(); pierwszy.focus(); }
        else if (e.shiftKey && d.activeElement === pierwszy) { e.preventDefault(); ostatni.focus(); }
        else if (!e.shiftKey && d.activeElement === ostatni) { e.preventDefault(); pierwszy.focus(); }
      });
    }
    if (kmKal.otwarty) return;
    if (!kmKal.ramka.querySelector("iframe")) {
      /* kalendarz wczytuje się dopiero przy pierwszym otwarciu, więc strona nie ładuje Calendly bez potrzeby */
      var fr = d.createElement("iframe");
      fr.title = "Kalendarz: wybór terminu rozmowy";
      fr.src = KM_CAL + "&hide_event_type_details=1&embed_type=Inline&embed_domain=" + encodeURIComponent(location.hostname || "krzysztofmiotk.pl");
      fr.addEventListener("load", function () { kmKal.ramka.classList.add("is-jest"); });
      kmKal.ramka.appendChild(fr);
    }
    kmKal.wroc = d.activeElement;
    kmKal.otwarty = true;
    var pasek = window.innerWidth - html.clientWidth;
    html.classList.add("km-kal-otwarty");
    if (pasek > 0) html.style.paddingRight = pasek + "px"; /* znika pasek przewijania, strona nie może przez to skoczyć w bok */
    void kmKal.el.offsetWidth;
    kmKal.el.classList.add("is-on");
    try { history.pushState({ kmKal: 1 }, ""); } catch (e) {}
    setTimeout(function () { if (kmKal.otwarty) kmKal.x.focus(); }, 80);
  }

  /* Elementy z napisami z eksportu Pencil: bloki i nagłówki. h3 tylko z rozmiarem wpisanym w HTML; śródtytuły z treści
     artykułów (.km-h3), case studies i FAQ mają własne reguły w CSS, więc skrypt ich nie przestawia. */
  var TXT = "div, h1, h2, h3[style]:not(.km-h3)";
  var TXT_B = "body div, body h1, body h2, body h3[style]:not(.km-h3)";
  /* dziecko, które czyni z elementu kontener (tytuły kart to h3, wcześniej div) */
  function kmBlok(c) { return c.tagName === "DIV" || c.tagName === "H3"; }

  /* --- 0. Pełna szerokość ekranu: skala proporcjonalna + marginesy 140px ≥1480px.
         Poniżej 768px: tryb mobilny — baza 430px + linearyzacja layoutu (0b). --- */
  var MOBILE_BP = 900, MBASE = 430;
  var isMob = document.documentElement.clientWidth < MOBILE_BP;
  (function () {
    /* Korzeń strony to nie zawsze pierwsze dziecko body: baner Cookiebota wstawia się przed nim i bywa szybszy
       od tego skryptu – wtedy skala liczyła się od szerokości banera (900 px) i strona rosła ponad dwukrotnie. */
    var root = document.querySelector("body > [data-pencil-name]") ||
      Array.prototype.filter.call(document.body.children, function (k) { return k.tagName === "DIV" && !/^(Cybot|Cookie)/i.test(k.id || ""); })[0];
    if (!root) return;
    if (!root.getAttribute("data-pencil-name")) {
      var page = null;
      Array.prototype.forEach.call(root.children, function (k) {
        if (k.tagName !== "DIV" || getComputedStyle(k).position !== "absolute") return;
        if (k.offsetWidth >= 1200 && (!page || k.offsetWidth > page.offsetWidth)) page = k;
      });
      if (page) {
        Array.prototype.forEach.call(root.children, function (k) {
          if (k !== page) k.style.display = "none";
        });
        page.style.position = "relative";
        page.style.left = "0";
        page.style.top = "0";
        root.style.width = "auto";
        root.style.height = "auto";
        root = page;
      }
    }
    /* Przyklejone menu na wszystkich podstronach: korzeń z overflow:hidden jest kontenerem przewijania i psuje
       position:sticky paska menu (strony usług, kontakt, lista case studies). clip przycina tak samo, a sticky działa. */
    if (window.CSS && CSS.supports && CSS.supports("overflow", "clip") && /hidden/.test(getComputedStyle(root).overflow)) root.style.overflow = "clip";
    var designW = root.offsetWidth || 1440;
    var isHome = root.getAttribute("data-pencil-name") === "Strona główna" || /^\/(index\.html)?$/.test(location.pathname);
    var padEls = null;
    function collectPads() {
      padEls = [];
      document.querySelectorAll(TXT).forEach(function (el) {
        if (el.offsetWidth < designW - 200) return;
        var cs = getComputedStyle(el);
        if (cs.paddingLeft === "100px" && cs.paddingRight === "100px") padEls.push(el);
      });
    }
    /* Tła sekcji na boki, do krawędzi okna: po obu stronach kolumny 1440 px kładzie lustrzane odbicie tła
       każdej sekcji na pełną szerokość (lustro = brak szwu przy gradientach i teksturach) oraz przedłużenie paska menu. */
    var bleedBox = null, bleedW = 0, bleedT = 0, bleedSrc = [];
    /* Boki wchodzą razem ze środkiem: sekcja z wejściem przy przewijaniu (.km-reveal, sekcja 5) rozjaśnia się 0,6 s,
       a jej kopie po bokach stały od razu w pełnym kolorze – przez chwilę biały środek miał fioletowe boki. */
    function bleedReveal() {
      if (!bleedBox) return;
      Array.prototype.forEach.call(bleedBox.querySelectorAll("[data-i]"), function (c) {
        var s = bleedSrc[+c.getAttribute("data-i")], r = s && s.closest(".km-reveal");
        if (!r && c.__base == null) return;
        if (c.__base == null) { c.__base = c.style.transform || ""; c.style.transition = "opacity .6s ease, transform .6s ease"; }
        var hid = !!r && !r.classList.contains("is-in");
        c.style.opacity = hid ? "0" : "1";
        c.style.transform = ((hid ? "translateY(22px) " : "") + c.__base) || "none";
      });
    }
    window.__kmBleedReveal = bleedReveal;
    function bleedTop(el) {
      var y = 0;
      while (el && el !== root && el !== document.body) { y += el.offsetTop; el = el.offsetParent; }
      return y;
    }
    function kmBleed(bodyW) {
      bleedW = bodyW;
      var G = (bodyW - designW) / 2;
      if (G < 1) { if (bleedBox) bleedBox.style.display = "none"; return; }
      if (!bleedBox) {
        bleedBox = document.createElement("div");
        bleedBox.setAttribute("aria-hidden", "true");
        bleedBox.style.cssText = "position:absolute;left:0;top:0;width:100%;overflow:hidden;overflow:clip;z-index:-1;pointer-events:none";
        document.body.appendChild(bleedBox);
        if (window.ResizeObserver) {
          new ResizeObserver(function () {
            clearTimeout(bleedT);
            bleedT = setTimeout(function () { kmBleed(bleedW); }, 60);
          }).observe(root);
        }
      }
      bleedBox.style.display = "";
      var html = "", src = [], rootH = root.offsetHeight;
      var nav = root.querySelector(".km-nav-wrap");
      if (nav && nav.offsetHeight) {
        var sticks = getComputedStyle(nav).position === "sticky" && !/hidden|auto|scroll/.test(getComputedStyle(root).overflow);
        html += '<div class="km-nav-wrap" style="position:' + (sticks ? "sticky" : "absolute") + ";left:0;top:" + (sticks ? 0 : bleedTop(nav)) +
          "px;width:100%;z-index:1;height:" + nav.offsetHeight + 'px"></div>';
      }
      var skip = '[data-pencil-name="Artykuł Header"], [data-pencil-name="Artykuł Body"], .km-nav-wrap';
      root.querySelectorAll("div, section, footer, main, header").forEach(function (el) {
        if (el.offsetWidth < designW - 2 || !el.offsetHeight || el.closest(skip)) return;
        var cs = getComputedStyle(el);
        var img = cs.backgroundImage, col = cs.backgroundColor;
        var m = /rgba?\(([^)]+)\)/.exec(col), p = m ? m[1].split(/[,\s\/]+/).map(parseFloat) : null;
        var plain = !p || (p.length > 3 && p[3] === 0) || (p[0] > 250 && p[1] > 250 && p[2] > 250 && !(p.length > 3 && p[3] < 1));
        if (img === "none" && plain) return;
        var top = bleedTop(el), h = (cs.boxSizing === "border-box" && parseFloat(cs.height)) || el.offsetHeight; /* nie z getBoundingClientRect: animacja wejścia skaluje sekcję */
        if (top + h >= rootH - 1) h += 2; /* ostatni pas: bez białej kreski nad mapą linków */
        /* animowane tła (dryf gradientu, poświaty w stopce) – te same klasy, żeby boki żyły razem ze środkiem */
        var anim = (el.className || "").split(/\s+/).filter(function (c) { return c === "km-drift" || c === "km-glows"; }).join(" ");
        var css = "position:absolute;top:" + top + "px;width:" + el.offsetWidth + "px;height:" + h + "px;transform:scaleX(-1);overflow:hidden;" +
          "background-color:" + col + ";background-image:" + img.replace(/"/g, "'") + ";background-size:" + cs.backgroundSize +
          ";background-repeat:" + cs.backgroundRepeat + ";" + (anim ? "" : "background-position:" + cs.backgroundPosition + ";");
        var tag = '<div data-i="' + src.length + '"' + (anim ? ' class="' + anim + '"' : "") + ' style="' + css;
        html += tag + "left:" + (G - el.offsetWidth) + 'px"></div>' + tag + "left:" + (G + designW) + 'px"></div>';
        /* trzecia kopia pod samą kolumną (niewidoczna): dzięki niej szkło menu po bokach rozmywa to samo tło co na środku */
        html += tag.replace("transform:scaleX(-1);", "") + "left:" + G + 'px"></div>';
        src.push(el);
      });
      /* Fale z „Jak wygląda współpraca?” biegną dalej po bokach kolumny zamiast urywać się na jej krawędzi.
         Okres fali = połowa szerokości projektu, więc kopia przesunięta o szerokość kolumny łączy się bez szwu.
         Prawą stronę odsłania przewijanie razem z falą na środku (sekcja 4e). */
      var waves = root.querySelectorAll('svg[data-pencil-name^="Wave"]');
      if (waves.length) {
        var wsec = waves[0].parentElement;
        if (wsec.classList.contains("km-wave-wrap")) wsec = wsec.parentElement;
        var wtop = bleedTop(wsec), wcopies = "";
        Array.prototype.forEach.call(waves, function (sv) {
          var vb = sv.getAttribute("viewBox"), vbW = +vb.split(/[ ,]+/)[2];
          wcopies += '<svg viewBox="' + vb + '" preserveAspectRatio="none" style="position:absolute;overflow:visible;left:' +
            (parseFloat(sv.style.left) || 0) + "px;top:" + (parseFloat(sv.style.top) || 0) + "px;width:" + sv.style.width + ";height:" + sv.style.height + '">' +
            sv.innerHTML.replace(/\sd="([^"]+)"/g, function (all, d) { return ' d="' + kmWaveLong(d, vbW) + '"'; }) + "</svg>";
        });
        var wbox = "position:absolute;overflow:hidden;top:" + wtop + "px;width:" + designW + "px;height:" + wsec.offsetHeight + "px;";
        html += '<div data-i="' + src.length + '" style="' + wbox + "left:" + (G - designW) + 'px">' + wcopies + "</div>" +
          '<div data-i="' + src.length + '" class="km-wave-r" style="' + wbox + "left:" + (G + designW) + 'px;visibility:hidden;-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat">' + wcopies + "</div>";
        src.push(wsec);
      }
      bleedBox.style.height = (rootH + 2) + "px";
      if (bleedBox.__h === html) return;
      bleedBox.innerHTML = html; bleedBox.__h = html; bleedSrc = src;
      bleedReveal();
      if (window.__kmWaveSync) window.__kmWaveSync();
      /* zgranie animacji kopii z oryginałem (ten sam moment startu), inaczej na krawędzi kolumny widać szew */
      try {
        bleedBox.querySelectorAll(".km-drift, .km-glows").forEach(function (c) {
          var from = src[+c.getAttribute("data-i")].getAnimations({ subtree: true });
          c.getAnimations({ subtree: true }).forEach(function (a) {
            from.forEach(function (o) {
              if (o.effect.target === src[+c.getAttribute("data-i")] && o.animationName === a.animationName &&
                  o.effect.pseudoElement === a.effect.pseudoElement && o.startTime != null) a.startTime = o.startTime;
            });
          });
        });
      } catch (e) {}
    }
    function fit() {
      var w = document.documentElement.clientWidth;
      if ((w < MOBILE_BP) !== isMob) { location.reload(); return; }
      if (isMob) { document.body.style.zoom = Math.min(w / MBASE, 1.3); return; }
      if (padEls === null) collectPads();
      var wide = w >= 1480;
      padEls.forEach(function (el) {
        el.style.paddingLeft = wide ? "140px" : "100px";
        el.style.paddingRight = wide ? "140px" : "100px";
      });
      /* Powyżej szerokości projektu (1440 px) strony nie rosną już razem z oknem – na 1920 px wszystko było
         o 1/3 większe, na 2560 px prawie dwa razy i wyglądało jak ściana tekstu. Układ zostaje w kolumnie 1440 px
         na środku, powiększany tylko lekko (1920 → ×1,08, 2560 → ×1,19); powyżej 2560 px rośnie już proporcjonalnie,
         żeby na 4K wyglądał tak samo jak na 2560. Tła sekcji dociąga do krawędzi okna kmBleed().
         Strona główna też (decyzja Krzysztofa 1.01.2027; wcześniej rosła z oknem i na 2560 px tekst miał 36 px). */
      var CAP_W = 2560, capZ = 1 + (CAP_W / designW - 1) * 0.25;
      var z = w <= designW ? w / designW : (w <= CAP_W ? 1 + (w / designW - 1) * 0.25 : capZ * w / CAP_W);
      /* Kolumna na całych pikselach ekranu: przy ułamkowym położeniu (np. okno 2545 px, czyli 2560 z paskiem przewijania)
         na jej prawej krawędzi prześwitywało białe tło korzenia – pionowa biała kreska przez całą stronę. */
      if (w > designW) {
        var colW = Math.round(designW * z);
        if ((w - colW) % 2) colW -= 1;
        z = colW / designW;
      }
      root.style.marginLeft = root.style.marginRight = "auto";
      document.body.style.zoom = z;
      kmBleed(w / z);
      /* Artykuły i case studies: tekst w rzeczywistych pikselach (16 px), bez powiększania razem z oknem –
         na monitorze 1920 px litery rosły do 21 px, na 2560 px do 28 px. Menu i stopka skalują się jak dotąd. */
      /* Powyżej 2560 px (okna 4K bez skalowania systemu) treść rośnie proporcjonalnie razem z resztą strony,
         inaczej tekst 16 px ginie przy powiększonym menu. --km-z = wysokość menu w pikselach treści. */
      var k = w > CAP_W ? w / CAP_W : 1;
      document.documentElement.style.setProperty("--km-z", z / k);
      document.querySelectorAll('[data-pencil-name="Artykuł Header"], [data-pencil-name="Artykuł Body"]').forEach(function (el) {
        el.style.zoom = k / z;
      });
    }
    if (isMob) { kmMobilize(); document.body.classList.add("km-mob"); kmMobilizeWrap(); kmMobileNav(); if (isHome) kmHeroKolaz(); }
    fit();
    if (isMob) requestAnimationFrame(function () { kmMobilizeWrap(); });
    var t;
    window.addEventListener("resize", function () { clearTimeout(t); t = setTimeout(fit, 80); });
  })();

  /* --- 0b. Tryb mobilny: linearyzacja eksportu 1440px do jednej kolumny ~430px.
         Wiersze flex układane w kolumnę, stałe szerokości i paddingi klamrowane,
         „kanwy" z absolutnie pozycjonowanymi dziećmi pomniejszane w całości (zoom). --- */
  var kmCanvases = [];
  function kmMobilize() {
    var MAXW = MBASE, PAD = 20, CONTENT = MAXW - 2 * PAD;
    /* Łamania wierszy ustawione pod komputer zostawiały na telefonie pojedyncze słowa w wierszu („tracisz”, „uwagę”).
       Znikają tylko w środku zdania; po kropce, po „·” i przy wersalikach zostają. */
    document.querySelectorAll("br").forEach(function (br) {
      var a = br.previousSibling, z = br.nextSibling;
      if (!a || !z || a.nodeType !== 3 || z.nodeType !== 3 || br.closest('[data-pencil-name="Artykuł Body"]')) return;
      if (!/[a-ząćęłńóśźż,]\s*$/.test(a.data) || !/^\s*[A-Za-zĄĆĘŁŃÓŚŹŻąćęłńóśźż]/.test(z.data)) return;
      if (br.closest("h1") && !/,\s*$/.test(a.data)) return; /* hasło na stronie głównej ma łamanie ustawione celowo */
      if ((a.data + z.data).replace(/\s+/g, " ").trim().length < 40) return; /* „Wystarczy kliknąć / w kalendarz :)” przy strzałce ma zostać w dwóch wierszach */
      a.data = a.data.replace(/\s*$/, " ");
      br.style.display = "none";
    });
    document.querySelectorAll(TXT_B).forEach(function (el) {
      if (el.children.length !== 1) return;
      var h = /px/.test(el.style.height || "") ? parseFloat(el.style.height) : 0;
      if (!h || h > 100 || getComputedStyle(el).position !== "relative") return;
      var kid = el.firstElementChild;
      if (kid.tagName !== "DIV") return;
      var kcs = getComputedStyle(kid);
      if (kcs.position !== "absolute" || kcs.display !== "flex") return;
      kid.style.position = "static";
      kid.style.left = "";
      kid.style.top = "";
      kid.style.transform = "none";
      el.style.height = "auto";
      el.style.width = "auto";
    });
    document.querySelectorAll(TXT_B).forEach(function (el) {
      if (el.offsetWidth < 1200) return;
      var kids = Array.prototype.filter.call(el.children, kmBlok);
      if (kids.length < 2) return;
      var abs = kids.filter(function (k) { return getComputedStyle(k).position === "absolute"; });
      if (abs.length !== kids.length) return;
      el.style.height = "auto";
      el.style.display = "flex";
      el.style.flexDirection = "column";
      el.style.gap = "28px";
      el.style.padding = "40px 20px";
      kids.forEach(function (k) { k.style.position = "static"; k.style.left = ""; k.style.top = ""; });
    });
    var divs = Array.prototype.slice.call(document.querySelectorAll(TXT_B));
    var meta = [];
    divs.forEach(function (el) {
      var cs = getComputedStyle(el);
      var kids = Array.prototype.filter.call(el.children, function (k) {
        if (/^Wave/.test(k.getAttribute && k.getAttribute("data-pencil-name") || "")) return false;
        return kmBlok(k) || k.tagName === "H1" || k.tagName === "H2" || k.tagName === "IMG" || k.tagName === "svg";
      });
      meta.push({
        el: el, w: el.offsetWidth, kids: kids,
        display: cs.display, dir: cs.flexDirection, pos: cs.position,
        padL: parseFloat(cs.paddingLeft) || 0, padR: parseFloat(cs.paddingRight) || 0,
        nowrap: cs.whiteSpace === "nowrap", inlineW: /px/.test(el.style.width || "") ? parseFloat(el.style.width) : 0,
        inlineH: /px/.test(el.style.height || "") ? parseFloat(el.style.height) : 0,
        kidW: kids.map(function (k) { return k.offsetWidth; }),
        kidAbs: kids.filter(function (k) { return getComputedStyle(k).position === "absolute"; }).length
      });
    });
    var canvases = [];
    meta.forEach(function (m) {
      if (m.w <= CONTENT || m.kids.length < 2) return;
      if (m.kidAbs >= 2 && m.kidAbs >= m.kids.length - 1) canvases.push(m.el);
    });
    canvases = canvases.filter(function (c) {
      return !canvases.some(function (o) { return o !== c && o.contains(c); });
    });
    kmCanvases = canvases;
    function inCanvas(el) {
      return canvases.some(function (c) { return c === el || c.contains(el); });
    }
    /* na tablecie strona jest szersza niż 430 px, a kolaż demo zostawał w rozmiarze telefonu, węższy od paska pod nim */
    var SZER = Math.max(CONTENT, window.innerWidth / Math.min(window.innerWidth / MBASE, 1.3) - 2 * PAD);
    canvases.forEach(function (c) {
      c.style.zoom = Math.min(1, SZER / c.offsetWidth);
    });
    /* Typografia mobile wg projektu Pen (Mobile — Strona główna):
       hero 56→40, nagłówki 40→32, tytuły kart 32→24, kroki 36→28, duże liczby →64 */
    document.querySelectorAll(TXT_B).forEach(function (el) {
      if (inCanvas(el)) return;
      if (Array.prototype.some.call(el.children, kmBlok)) return;
      var st = el.getAttribute("style") || "";
      var fm = /font-size:\s*([\d.]+)px/.exec(st);
      if (!fm) return;
      var f = parseFloat(fm[1]);
      var nf = null;
      if (f >= 100) nf = 28;
      else if (f >= 56) nf = 40;
      else if (f >= 46) nf = 36;
      else if (f >= 40) nf = 32;
      else if (f >= 34) nf = 28;
      else if (f >= 30) nf = 24;
      else if (f >= 26 && f < 28) nf = 24;
      else if (f > 20 && f < 24) nf = 20;
      else if (f > 18 && f < 20) nf = 18;
      else if (f < 13.5) nf = 14;
      if (!nf || nf === f) return;
      var ratio = nf / f;
      el.style.fontSize = nf + "px";
      var lh = /line-height:\s*([\d.]+)px/.exec(st);
      if (lh) el.style.lineHeight = Math.round(parseFloat(lh[1]) * ratio) + "px";
      var ls = /letter-spacing:\s*(-?[\d.]+)px/.exec(st);
      if (ls) el.style.letterSpacing = (Math.round(parseFloat(ls[1]) * ratio * 100) / 100) + "px";
    });
    /* statystyki (liczba + opis): wiersz z liczbą 28px/120px — wg projektu mobile */
    document.querySelectorAll(TXT_B).forEach(function (el) {
      if (el.children.length || inCanvas(el)) return;
      var t = (el.textContent || "").replace(/ /g, " ").trim();
      if (!/^#?\d[\d\s]*(?:[–-]\s*\d[\d\s]*)?(?:\+|tyg\.)?$/.test(t)) return;
      if (parseFloat(getComputedStyle(el).fontSize) < 30) return;
      var cell = el.parentElement;
      if (!cell || cell.children.length !== 2) return;
      el.style.fontSize = "28px";
      el.style.lineHeight = "34px";
      el.style.width = "120px";
      el.style.flexShrink = "0";
      el.style.whiteSpace = "nowrap";
      cell.style.display = "flex";
      cell.style.flexDirection = "row";
      cell.style.alignItems = "flex-start";
      cell.style.gap = "16px";
      cell.style.height = "auto";
    });
    meta.forEach(function (m) {
      if (inCanvas(m.el)) return;
      if (m.padL >= 60) m.el.style.paddingLeft = PAD + "px";
      if (m.padR >= 60) m.el.style.paddingRight = PAD + "px";
      /* sekcje pełnej szerokości: pionowe paddingi wg projektu mobile (40–56) */
      if (m.w >= 1200) {
        var cs2 = getComputedStyle(m.el);
        var pt = parseFloat(cs2.paddingTop) || 0, pb = parseFloat(cs2.paddingBottom) || 0;
        if (pt >= 72) m.el.style.paddingTop = "56px"; else if (pt >= 48) m.el.style.paddingTop = "40px";
        if (pb >= 72) m.el.style.paddingBottom = "56px"; else if (pb >= 48) m.el.style.paddingBottom = "40px";
      }
    });
    meta.forEach(function (m) {
      if (inCanvas(m.el)) return;
      if (m.display !== "flex" || m.dir !== "row" || m.w < 560) return;
      var big = m.kidW.filter(function (w) { return w >= 150; }).length;
      if (big < 2) return;
      /* statystyki: liczba + opis zostają w wierszu (wg projektu mobile) */
      var k0 = m.kids[0];
      if (k0 && k0.children && k0.children.length === 0 && /^#?\d[\d\s ]*(?:[–-]\s*\d[\d\s ]*)?(?:\+|tyg\.)?$/.test((k0.textContent || "").trim())) {
        m.el.style.alignItems = "flex-start";
        k0.style.width = "120px";
        k0.style.flexShrink = "0";
        return;
      }
      m.el.style.flexDirection = "column";
      m.el.style.alignItems = "stretch";
      m.el.style.height = "auto";
      var cg = parseFloat(getComputedStyle(m.el).columnGap) || 28;
      m.el.style.rowGap = Math.min(cg, 40) + "px";
    });
    meta.forEach(function (m) {
      if (inCanvas(m.el)) return;
      if (m.w > CONTENT || m.inlineW > CONTENT) {
        if (m.el.style.width) m.el.style.width = "auto";
        m.el.style.maxWidth = "100%";
        m.el.style.minWidth = "0";
        m.el.style.boxSizing = "border-box";
      }
      if (m.inlineH >= 300 && m.el.offsetWidth > 200) m.el.style.height = "auto";
      if (!m.el.children.length && m.nowrap && m.w > CONTENT - 40) m.el.style.whiteSpace = "normal";
    });
    document.querySelectorAll("img").forEach(function (im) {
      if (inCanvas(im.parentElement || im)) return;
      if (im.offsetWidth > CONTENT) { im.style.maxWidth = "100%"; im.style.height = "auto"; }
    });
    /* usztywnione wysokości: tekst po przełamaniu linii rośnie zamiast nachodzić */
    document.querySelectorAll(TXT_B).forEach(function (el) {
      if (inCanvas(el)) return;
      if (!/height:\s*[\d.]+px/.test(el.getAttribute("style") || "")) return;
      if (getComputedStyle(el).overflow === "hidden") return;
      if (el.scrollHeight > el.clientHeight + 4) el.style.height = "auto";
    });
  }

  /* --- 0b2. Strona główna, telefon: trzy karty ze zdjęciami obok słowa „Strategia" ---
     Tylne karty mają białą poświatę i rozmycie, czas i krzywa ruchu jak w talii na desktopie (heroDeck).
     Zmiana sama co 3,5 s; stuknięcie zatrzymuje i wznawia. Wymiary w px projektu mobile (szerokość 430). */
  function kmHeroKolaz() {
    var h1 = document.querySelector(".km-h1-hero");
    if (!h1 || !h1.animate) return;
    var col = h1.parentElement.parentElement, sec = col.parentElement;
    var marki = Array.prototype.filter.call(col.children, function (e) { return /^PRACOWAŁEM/i.test((e.textContent || "").trim()); })[0];
    if (!marki) return;
    /* odstępy i widoczność w pen-fx.css: tylko do 480 px, bo szerzej hasło łamie się na 2 wiersze i karty by na nie weszły */
    sec.classList.add("km-hero-kolaz-sekcja");
    marki.classList.add("km-hero-kolaz-marki");
    var CO = 3500, OPTS = { duration: 1250, easing: "cubic-bezier(.45,.05,.18,1)" };
    /* lewa, środek, prawa: x, skala, warstwa, poświata, rozmycie; TYL = przejście za plecami środkowej karty */
    var M = [[-12, 0.74, 1, 0.5, 0.75], [54, 1, 3, 0, 0], [120, 0.74, 1, 0.5, 0.75]], TYL = [54, 0.66, 0, 0.75, 1.2];
    var box = document.createElement("button");
    box.type = "button";
    box.className = "km-hero-kolaz";
    box.style.cssText = "position:absolute;right:20px;top:12px;width:200px;height:118px;padding:0;border:0;background:none;cursor:pointer;-webkit-tap-highlight-color:transparent;";
    var karty = ["scena", "portret", "kanapa"].map(function (n) {
      var d = document.createElement("span"), v = document.createElement("span");
      d.style.cssText = "position:absolute;left:0;top:0;width:92px;height:118px;background:url('assets/img/hero-mobile-" + n + ".webp') center/cover no-repeat;will-change:transform,filter;";
      v.style.cssText = "position:absolute;inset:0;background:#fff;";
      d.appendChild(v);
      d._veil = v;
      box.appendChild(d);
      return d;
    });
    var krok = 0, stoi = reduced, zegar = 0;
    function miejsce(i, n) { return M[(i - n % 3 + 3) % 3]; }
    function kf(m) { return { transform: "translate(" + m[0] + "px,0) scale(" + m[1] + ")", filter: "blur(" + m[4] + "px)" }; }
    function ustaw() {
      karty.forEach(function (d, i) {
        var m = miejsce(i, krok), k = kf(m);
        d.style.transform = k.transform;
        d.style.filter = k.filter;
        d.style.zIndex = m[2];
        d._veil.style.opacity = m[3];
      });
    }
    function dalej() {
      if (document.hidden || !box.offsetWidth) return;
      var bylo = karty.map(function (_, i) { return miejsce(i, krok); });
      krok++;
      ustaw();
      karty.forEach(function (d, i) {
        var a = bylo[i], b = miejsce(i, krok), droga = a === M[0] ? [a, TYL, b] : [a, b];
        if (a === M[0]) d.style.zIndex = 0;
        d.animate(droga.map(kf), OPTS);
        d._veil.animate(droga.map(function (m) { return { opacity: m[3] }; }), OPTS);
      });
    }
    function start() {
      clearInterval(zegar);
      if (!stoi) zegar = setInterval(dalej, CO);
      box.setAttribute("aria-label", "Zdjęcia Krzysztofa Miotka: " + (stoi ? "wznów" : "zatrzymaj") + " zmianę zdjęć");
    }
    box.addEventListener("click", function () { stoi = !stoi; start(); });
    ustaw();
    start();
    sec.appendChild(box);
  }

  /* --- 0c. Mobilny nav wg komponentu Pen „Nav-mobile": logo + hamburger, sticky --- */
  function kmMobileNav() {
    var nav = document.querySelector('[data-pencil-name="Nav-top"], [data-pencil-name="Nav"]');
    if (!nav || nav._kmMob) return;
    nav._kmMob = 1;
    var logo = nav.querySelector('[data-pencil-name*="Logo"], [data-pencil-name="Layer_1"]');
    Array.prototype.forEach.call(nav.children, function (k) {
      if (!logo || !k.contains(logo)) k.style.display = "none";
    });
    if (logo) logo.classList.add("km-mob-logo");
    nav.style.display = "flex";
    nav.style.flexDirection = "row";
    nav.style.justifyContent = "space-between";
    nav.style.alignItems = "center";
    nav.style.width = "100%";
    nav.style.height = "auto";
    nav.style.padding = "16px 20px";
    nav.style.position = "sticky";
    nav.style.top = "0";
    nav.style.zIndex = "80";
    nav.style.background = "rgba(255, 255, 255, .72)";
    nav.style.webkitBackdropFilter = "blur(14px) saturate(1.5)";
    nav.style.backdropFilter = "blur(14px) saturate(1.5)";
    var ICO_BURGER = '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#15172C" stroke-width="2" stroke-linecap="round"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></svg>';
    var ICO_CLOSE = '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#15172C" stroke-width="2" stroke-linecap="round"><line x1="5" y1="5" x2="19" y2="19"/><line x1="19" y1="5" x2="5" y2="19"/></svg>';
    var btn = document.createElement("button");
    btn.className = "km-burger";
    btn.setAttribute("aria-label", "Menu");
    btn.setAttribute("aria-expanded", "false");
    btn.innerHTML = ICO_BURGER;
    nav.appendChild(btn);
    if (logo && !/index\.html$|\/$/.test(location.pathname)) {
      logo.style.cursor = "pointer";
      logo.addEventListener("click", function () { window.location.href = "index.html"; });
    }
    var panel = document.createElement("div");
    panel.className = "km-mobnav";
    var PATH9 = location.pathname.split("/").pop() || "index.html";
    var ACTIVE9 = /^(uslugi|badania-ux|strategia-w-biznesie|segmentacja-klientow|audyt-ux|dyrektor-ux|konsultacje-i-mentoring|wystapienia-i-szkolenia)\.html$/.test(PATH9) ? "Moja Oferta"
      : /^case-stud/.test(PATH9) ? "Case studies"
      : /^artykul/.test(PATH9) ? "Artykuły"
      : /^kontakt\.html$/.test(PATH9) ? "Kontakt" : "";
    [["Moja Oferta", "uslugi.html"], ["Case studies", "case-studies.html"], ["Artykuły", "artykuly.html"], ["Kontakt", "kontakt.html"]].forEach(function (l) {
      var a = document.createElement("a");
      a.href = l[1];
      a.textContent = l[0];
      if (l[0] === ACTIVE9) a.classList.add("is-active");
      panel.appendChild(a);
    });
    var cta = document.createElement("a");
    cta.href = "kontakt.html";
    cta.className = "km-mobnav-cta";
    cta.innerHTML = '<span>Umów darmową rozmowę</span><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1D0055" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><line x1="16" y1="3" x2="16" y2="7"/><line x1="8" y1="3" x2="8" y2="7"/><line x1="3" y1="10" x2="21" y2="10"/><line x1="12" y1="13" x2="12" y2="17"/><line x1="10" y1="15" x2="14" y2="15"/></svg>';
    panel.appendChild(cta);
    nav.parentNode.insertBefore(panel, nav.nextSibling);
    btn.addEventListener("click", function () {
      var open = panel.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.innerHTML = open ? ICO_CLOSE : ICO_BURGER;
    });
    /* karty usług: ikona po lewej, kolumna treści po prawej, ciasne odstępy (wg projektu mobile) */
    document.querySelectorAll('[data-pencil-name="Ikona usługi"]').forEach(function (ic) {
      var row = ic.parentElement;
      if (!row) return;
      row.classList.add("km-svc-fix");
      row.style.display = "flex";
      row.style.flexFlow = "row nowrap";
      row.style.alignItems = "flex-start";
      row.style.gap = "20px";
      row.style.width = "100%";
      ic.style.flexShrink = "0";
      var textCol = null;
      Array.prototype.forEach.call(row.children, function (k) {
        if (k === ic) return;
        textCol = k;
        k.classList.add("km-svc-fix");
        k.style.flex = "1 1 0";
        k.style.minWidth = "0";
        k.style.width = "auto";
      });
      /* ciaśniejsze odstępy w karcie */
      var col = row.parentElement;
      if (col) { col.style.gap = "16px"; col.style.width = "100%"; }
      var srow = col && col.parentElement;
      if (srow && /Services Row/.test(srow.getAttribute("data-pencil-name") || "")) {
        srow.style.gap = "16px";
        srow.style.width = "100%";
        var card = srow.parentElement;
        if (card && card.classList.contains("km-metal-fx")) { card.style.gap = "16px"; card.style.width = "100%"; }
      }
      /* „Przykładowi klienci" do kolumny treści (wcięcie jak w projekcie) */
      if (textCol) {
        var card2 = row.closest(".km-metal-fx") || srow || col;
        if (card2) {
          var kl = null;
          card2.querySelectorAll(TXT).forEach(function (d) {
            if (!kl && !textCol.contains(d) && d.children.length === 0 && /^Przykładowi klienci/.test((d.textContent || "").replace(/ /g, " ").trim())) kl = d;
          });
          if (kl) { kl.style.width = "auto"; textCol.appendChild(kl); }
        }
      }
    });
    /* kroki procesu: ikona po lewej, treść po prawej, odstęp między kartami 20px (wg projektu mobile) */
    document.querySelectorAll('[data-pencil-name="Icon Ring"]').forEach(function (ring) {
      var step = ring.parentElement;
      if (!step || step.children.length !== 2) return;
      step.style.display = "flex";
      step.style.flexDirection = "row";
      step.style.alignItems = "flex-start";
      step.style.gap = "20px";
      step.style.flex = "0 0 auto";
      step.style.padding = "0";
      ring.style.flexShrink = "0";
      var col = step.parentElement;
      if (col) {
        col.style.padding = "0";
        col.style.gap = "20px";
      }
    });
    /* hero bez kolażu zdjęć + kalendarz bez zdjęcia i logo (wg projektu mobile) */
    var colPhoto = document.querySelector('div[style*="krzysztof-portret"], div[style*="image-2.jpg"], div[style*="image-2.png"]');
    if (colPhoto && colPhoto.parentElement) colPhoto.parentElement.style.display = "none";
    var calPhoto = document.querySelector('div[style*="image-6.webp"], div[style*="image-6.png"]');
    if (calPhoto) {
      calPhoto.style.display = "none";
      var sib = calPhoto.nextElementSibling;
      if (sib && sib.getAttribute("data-pencil-name") === "Logo-short-white") sib.style.display = "none";
    }
    /* paddingi i gapy sekcji 1:1 z projektem mobile (K4r2oV) */
    var NRM = function (s) { return (s || "").replace(/ /g, " ").trim(); };
    [
      [/^Strategia doświadczeń/, "56px 20px", "40px"],
      [/^Zadbaj o strategię/, "64px 20px", "40px"],
      [/^Od pytania biznesowego/, "40px 20px", "24px"],
      [/^Jak wygląda współpraca/, "56px 20px", "70px"],
      [/^(Co mówią klienci|Opinie po wystąpieniach)/, "40px 20px", "40px"],
      [/^Zobacz demo raportu/, "64px 20px", "40px"],
      [/^Raporty i artykuły$/, "0px", "0px"],
      [/^Kilka historii/, "40px 20px", "12px"],
      [/^Co warto wziąć/, "40px 20px", "20px"],
      [/^O czym ostatnio pisałem/, "80px 20px 64px", "46px"],
      [/^Wybierz termin w/, "40px 20px", "20px"],
      [/^Poznaj mnie od innej strony/, "40px 20px", "20px"]
    ].forEach(function (sp) {
      var h = null;
      document.querySelectorAll(TXT).forEach(function (d) {
        if (h) return;
        if (Array.prototype.some.call(d.children, kmBlok)) return;
        if (sp[0].test(NRM(d.textContent))) h = d;
      });
      if (!h) return;
      var BW = document.body.offsetWidth || MBASE;
      var sec = h.parentElement;
      while (sec && sec !== document.body) {
        var cs = getComputedStyle(sec);
        if (sec.offsetWidth >= BW - 8 && parseFloat(cs.paddingLeft) >= 12) break;
        sec = sec.parentElement;
      }
      if (sec && sec !== document.body) {
        sec.style.padding = sp[1];
        sec.style.gap = sp[2];
      }
    });
    /* sekcja „Od pytania biznesowego…" wg HOOxu: teksty 18/27, ikony 34 */
    (function () {
      var h8 = null;
      document.querySelectorAll(TXT).forEach(function (d) {
        if (!h8 && /^Od pytania biznesowego/.test((d.textContent || "").replace(/\u00A0/g, " ").trim()) && !d.querySelector("div")) h8 = d;
      });
      if (!h8) return;
      var sec8 = h8.parentElement;
      while (sec8 && sec8 !== document.body && sec8.offsetWidth < document.body.offsetWidth - 8) sec8 = sec8.parentElement;
      if (!sec8 || sec8 === document.body) return;
      sec8.querySelectorAll("div").forEach(function (d) {
        if (d.children.length) return;
        var fs = parseFloat(getComputedStyle(d).fontSize);
        if (fs === 20) { d.style.fontSize = "18px"; d.style.lineHeight = "27px"; }
      });
      sec8.querySelectorAll("svg").forEach(function (sv) {
        var w = sv.getBoundingClientRect().width;
        if (w > 20 && w < 40) { sv.style.width = "34px"; sv.style.height = "34px"; }
      });
    })();
    /* demo raportu: button „Pobierz Demo Raportu" pod kolażem (wg projektu mobile) */
    (function () {
      var dl = null;
      document.querySelectorAll(TXT).forEach(function (d) {
        if (!dl && d.offsetHeight > 30 && d.offsetHeight < 90 && d.querySelector("svg") && /background-color/.test(d.getAttribute("style") || "") && /^Pobierz Demo Raportu/.test((d.textContent || "").replace(/ /g, " ").trim())) dl = d;
      });
      var anim = document.querySelector('[data-pencil-name="animation"]');
      if (!dl || !anim) return;
      dl.style.width = "fit-content";
      dl.style.alignSelf = "flex-start";
      dl.style.justifyContent = "center";
      var common = dl.parentElement;
      while (common && common !== document.body && !common.contains(anim)) common = common.parentElement;
      if (!common || common === document.body) return;
      var ab = anim;
      while (ab.parentElement !== common) ab = ab.parentElement;
      common.insertBefore(dl, ab.nextSibling);
      dl.style.marginTop = "8px";
    })();
    /* newsletter „Raporty i artykuły": ciasny panel, input nad buttonem (wg projektu mobile) */
    (function () {
      var t = null;
      document.querySelectorAll(TXT).forEach(function (d) {
        if (!t && d.children.length === 0 && /^Raporty i artykuły$/.test((d.textContent || "").replace(/ /g, " ").trim())) t = d;
      });
      if (!t) return;
      var panel = t.closest('div[style*="linear-gradient"]');
      if (!panel) return;
      panel.style.gap = "28px";
      panel.style.padding = "40px 20px";
      panel.style.width = "100%";
      var zap = null;
      panel.querySelectorAll(TXT).forEach(function (d) {
        if (!zap && /^Zapisz się$/.test((d.textContent || "").replace(/ /g, " ").trim()) && d.children.length <= 1) zap = d;
      });
      var btn = zap && zap.closest('div[style*="background-color"]') !== zap ? zap.parentElement : zap;
      if (btn) {
        var row = btn.parentElement;
        row.style.display = "flex";
        row.style.flexFlow = "column nowrap";
        row.style.alignItems = "stretch";
        row.style.gap = "12px";
        Array.prototype.forEach.call(row.children, function (k) {
          k.style.width = "100%";
          k.style.minWidth = "0";
        });
        btn.style.width = "fit-content";
      }
      var nlInp = panel.querySelector(".km-nl-input");
      if (nlInp) {
        nlInp.style.width = "100%";
        var nlBox = nlInp.parentElement;
        if (nlBox) { nlBox.style.width = "100%"; nlBox.style.flex = "1 1 auto"; }
        if (nlBox && nlBox.parentElement) { nlBox.parentElement.style.width = "100%"; }
      }
    })();
    /* karuzela case: ciaśniejsze karty, strzałki ciemne/na środku/120%, 40px do końca sekcji */
    (function () {
      var h = null;
      document.querySelectorAll(TXT).forEach(function (d) {
        if (!h && d.children.length === 0 && /^Kilka historii/.test((d.textContent || "").replace(/ /g, " ").trim())) h = d;
      });
      if (!h) return;
      var sec = h.parentElement;
      sec.style.paddingBottom = "40px";
      sec.querySelectorAll(TXT).forEach(function (d) {
        var cs = getComputedStyle(d);
        var pl = parseFloat(cs.paddingLeft) || 0, pt = parseFloat(cs.paddingTop) || 0;
        if (pl >= 36 && d.offsetWidth < 420 && d !== sec) {
          d.style.paddingLeft = "24px";
          d.style.paddingRight = "24px";
          if (pt >= 36) { d.style.paddingTop = "32px"; d.style.paddingBottom = "32px"; }
        }
      });
      sec.querySelectorAll('[data-pencil-name="Frame 701"]').forEach(function (f701) {
        f701.style.justifyContent = "center";
        f701.style.gap = "72px";
        f701.style.padding = "24px 0 0 0";
        f701.style.width = "100%";
        var bars = f701.querySelector('[data-pencil-name="Frame 733"]');
        if (bars) bars.style.display = "none";
        Array.prototype.forEach.call(f701.children, function (k) {
          if (k.tagName === "svg") { k.style.width = "26.4px"; k.style.height = "26.4px"; }
        });
      });
    })();
    /* FAQ: panel formularza pytania na pełną szerokość, inputy 100% (wg projektu mobile) */
    (function () {
      var inp = document.querySelector('[data-pencil-name="Input"]');
      if (!inp) return;
      var panel = inp.closest('div[style*="backdrop-filter"]');
      if (!panel) return;
      panel.style.width = "100%";
      panel.style.flex = "0 0 auto";
      var pw = panel.parentElement;
      if (pw) { pw.style.width = "100%"; pw.style.alignItems = "stretch"; pw.style.height = "auto"; }
      panel.querySelectorAll('[data-pencil-name="Input"], [data-pencil-name="Input with label"], [data-pencil-name="Input field"], [data-pencil-name="Content"]').forEach(function (el) {
        el.style.width = "100%";
        el.style.maxWidth = "100%";
      });
      var faqSubmit = panel.querySelector(".km-ghost-hover");
      if (faqSubmit) faqSubmit.style.alignSelf = "flex-end";
    })();
    /* buttony wg projektu mobile: historie projektu 100%, artykuły jako tekst, CTA 100% */
    (function () {
      var NB = function (s) { return (s || "").replace(/ /g, " ").trim(); };
      document.querySelectorAll("div").forEach(function (d) {
        var t = NB(d.textContent);
        if (!d.querySelector("svg") || d.offsetHeight < 30 || d.offsetHeight > 95) return;
        if (/^Przeczytaj historię projektu$/.test(t)) {
          d.style.width = "100%";
        } else if (/^Zobacz wszystkie artykuły$/.test(t)) {
          d.style.backgroundColor = "transparent";
          d.style.width = "100%";
          d.style.justifyContent = "center";
          var lbl5 = d.querySelector("div");
          if (lbl5) lbl5.style.color = "#15172C";
          var rw = d.querySelector(".km-roll-wrap");
          if (rw) rw.style.display = "none";
          d.classList.remove("km-roll-btn");
        } else if (/^Umów [vw]ideorozmowę$/.test(t)) {
          d.style.width = "100%";
          d.style.justifyContent = "center";
        }
      });
    })();
    /* podstrony usług (template TxBlS): stat „Ponad X…" jako wiersz liczba+opis */
    var kmStatDone = false;
    document.querySelectorAll(TXT).forEach(function (el) {
      if (kmStatDone || el._kmStat) return;
      if (Array.prototype.some.call(el.children, kmBlok)) return;
      var t = (el.textContent || "").replace(/ /g, " ").trim();
      var m = /^Ponad\s+([\d\s]+?)\s+(\D.{8,})$/.exec(t);
      if (!m) return;
      if (parseFloat(getComputedStyle(el).fontSize) < 20) return;
      el._kmStat = 1;
      kmStatDone = true;
      el.textContent = "";
      el.style.display = "flex";
      el.style.flexDirection = "row";
      el.style.alignItems = "flex-start";
      el.style.gap = "16px";
      var num = document.createElement("div");
      num.textContent = m[1].replace(/\s+/g, "").trim() + "+";
      num.setAttribute("style", "font-family: Nexa, system-ui, sans-serif; font-size: 28px; line-height: 34px; color: #5205E7; width: 120px; flex-shrink: 0; white-space: nowrap;");
      var rest = document.createElement("div");
      rest.textContent = m[2];
      rest.setAttribute("style", "font-family: Inter, system-ui, sans-serif; font-size: 18px; line-height: 26px; color: #4A4A61; flex: 1 1 0; min-width: 0;");
      el.appendChild(num);
      el.appendChild(rest);
    });
    /* podstrony usług: panel cytatu na fioletowy gradient z białym tekstem */
    (function () {
      var glyph = null;
      document.querySelectorAll("div").forEach(function (d) {
        if (!glyph && d.children.length === 0 && /^[„""]$/.test((d.textContent || "").trim()) && parseFloat(getComputedStyle(d).fontSize) >= 24) glyph = d;
      });
      if (!glyph) return;
      var qp = glyph.parentElement;
      while (qp && qp !== document.body && !/background/.test(qp.getAttribute("style") || "")) qp = qp.parentElement;
      if (!qp || qp === document.body) return;
      qp.style.background = "linear-gradient(135deg, #4C16C9 0%, #2E0E7E 100%)";
      qp.querySelectorAll("div").forEach(function (d) {
        if (d.children.length === 0 && (d.textContent || "").trim()) d.style.color = "#FFFFFF";
      });
    })();
    /* podstrony usług: „Zobacz całą ofertę" pod kartami „Poznaj inne historie" */
    (function () {
      if (/(^|\/)(uslugi|kontakt)\.html$/.test(location.pathname)) return;
      var N3 = function (s) { return (s || "").replace(/ /g, " ").trim(); };
      var cards3 = Array.prototype.filter.call(document.querySelectorAll("div"), function (d) {
        var t = N3(d.textContent);
        return d.offsetHeight > 150 && d.offsetHeight < 650 && /Zobacz usługę/.test(t) && !/Zobacz usługę[\s\S]*Zobacz usługę/.test(t);
      });
      if (!cards3.length) return;
      var sec = cards3[cards3.length - 1];
      while (sec && sec !== document.body && sec.offsetWidth < document.body.offsetWidth - 8) sec = sec.parentElement;
      /* tablet: przy wczytywaniu sekcja jest jeszcze węższa od strony, pętla dochodziła do <main> i link lądował na samym dole, na stopce */
      if (sec && (sec === document.body || sec.parentElement === document.body || sec.getAttribute("data-pencil-name") === "main")) {
        sec = cards3[cards3.length - 1];
        while (sec.parentElement && sec.parentElement.getAttribute("data-pencil-name") !== "section") sec = sec.parentElement;
        if (!sec.parentElement) return;
      }
      if (!sec || sec === document.body) return;
      var link = document.createElement("div");
      link.textContent = "Zobacz całą ofertę";
      link.className = "km-link-fx";
      link.setAttribute("style", "font-family: Inter, system-ui, sans-serif; font-size: 18px; color: #15172C; text-align: center; width: 100%; padding: 16px 0 0; cursor: pointer;");
      link.addEventListener("click", function () { window.location.href = "uslugi.html"; });
      sec.appendChild(link);
    })();
    /* podstrony usług: zdjęcie INFOSHARE nad kartą „Wystąpienia i szkolenia" (wg TxBlS) */
    (function () {
      if (/(^|\/)(uslugi|kontakt)\.html$/.test(location.pathname)) return;
      var N4 = function (s) { return (s || "").replace(/ /g, " ").trim(); };
      var wcard = Array.prototype.find.call(document.querySelectorAll("div"), function (d) {
        var t = N4(d.textContent);
        return d.offsetHeight > 150 && d.offsetHeight < 650 && /Wystąpienia i szkolenia/.test(t) && /Zobacz usługę/.test(t) && !/Zobacz usługę[\s\S]*Zobacz usługę/.test(t);
      });
      if (!wcard || wcard._kmFoto) return;
      wcard._kmFoto = 1;
      var wrap4 = document.createElement("div");
      wrap4.style.cssText = "display:flex;flex-direction:column;width:100%;";
      wcard.parentNode.insertBefore(wrap4, wcard);
      var foto = document.createElement("div");
      foto.style.cssText = "width:100%;height:190px;background-image:url('assets/img/krzysztof-prelekcja.jpg');background-size:cover;background-position:center 28%;position:relative;";
      var chip = document.createElement("div");
      chip.textContent = "INFOSHARE";
      chip.style.cssText = "position:absolute;left:16px;bottom:14px;background:rgba(13,0,51,0.85);color:#ffffff;font-family:'Geist Mono',ui-monospace,monospace;font-size:12px;letter-spacing:2px;padding:5px 10px;";
      foto.appendChild(chip);
      wrap4.appendChild(foto);
      wrap4.appendChild(wcard);
    })();
    /* podstrony usług: strzałki pod panelem case — rotacja historii klientów (wg TxBlS) */
    (function () {
      if (/(^|\/)uslugi\.html$/.test(location.pathname)) return;
      var N5 = function (s) { return (s || "").replace(/ /g, " ").trim(); };
      var csLeaf = null;
      document.querySelectorAll("div").forEach(function (d) {
        if (!csLeaf && d.children.length === 0 && /^(Zobacz Case Study|Przeczytaj, jak to zrobili|Obejrzyj wystąpienie)$/i.test(N5(d.textContent))) csLeaf = d;
      });
      if (!csLeaf) return;
      var panel = csLeaf.parentElement;
      while (panel && panel !== document.body && !/gradient/.test(panel.getAttribute("style") || "")) panel = panel.parentElement;
      if (!panel || panel === document.body || panel._kmRot) return;
      panel._kmRot = 1;
      var title = panel.querySelector("h2");
      var desc = null;
      panel.querySelectorAll("div").forEach(function (d) {
        if (desc || d.children.length) return;
        var t = N5(d.textContent);
        if (t.length > 60 && parseFloat(getComputedStyle(d).fontSize) >= 16) desc = d;
      });
      var CS = [
        { t: "Apteka Gemini: 7\u00a0koncepcji w\u00a014\u00a0dni", d: "Plan zakładał 3\u00a0koncepcje w\u00a0miesiąc. Metodą RITE przebadaliśmy 7\u00a0w\u00a02\u00a0tygodnie, a\u00a0wybrana działa bez zmian od ponad 2\u00a0lat.", slug: "gemini-badania-rite" },
        { t: "Marka premium: audyt UX i 24 wywiady", d: "Audyt UX i wywiady z kupującymi pokazały, dlaczego klienci kupowali tańsze produkty u konkurencji. Nowa komunikacja podniosła konwersję z reklamy na kartę produktu o blisko 40%.", slug: "marka-premium-meble-audyt-ux-i-badania" },
        { t: "OLX: segmentacja behawioralna", d: "Połączenie danych behawioralnych z wywiadami pogłębionymi w jedną mapę segmentów, która uporządkowała roadmapę zespołu.", slug: "olx-segmentacja-klientow" }
      ];
      /* Strony usług: strzałki chodzą tylko po projektach związanych z usługą (to samo co narzedzia/strony/case-studies-uslug.json). */
      var USL = {"segmentacja-klientow":[{"t":"Archetypy behawioralne OLX","d":"OLX Group potrzebowało segmentacji opartej na zachowaniach, a nie kolejnych person.","slug":"olx-segmentacja-klientow"},{"t":"Segmentacja nowej linii ubezpieczeń","d":"Firma miała nową linię produktową, ale ani jednego klienta.","slug":"segmentacja-nowego-produktu-ubezpieczeniowego"},{"t":"Badania UX w prywatnej klinice","d":"Klinika chciała mieć więcej nowych pacjentów i niższy koszt obsługi.","slug":"badania-ux-prywatna-klinika"}],"audyt-ux":[{"t":"Audyt UX i 24 wywiady z kupującymi","d":"Marka miała lepszy produkt niż konkurencja, a klienci i tak kupowali gdzie indziej.","slug":"marka-premium-meble-audyt-ux-i-badania"},{"t":"Ubezpieczenie w aplikacji banku","d":"Najwięcej osób odpadało na pierwszym ekranie zakupu ubezpieczenia.","slug":"ubezpieczenie-w-aplikacji-banku"},{"t":"Badania modułu mObywatel","d":"Zespół chciał wiedzieć, co w usłudze dla firm zostawić, a co poprawić.","slug":"mobywatel-testy-uzytecznosci-przed-wdrozeniem"}],"badania-ux":[{"t":"Badania RITE dla Apteki Gemini","d":"Zespół UX przyszedł z 3 koncepcjami i planem na miesiąc testów.","slug":"gemini-badania-rite"},{"t":"Customer journey map ERLI","d":"ERLI chciało zmniejszyć ryzyko porzuceń na ścieżce zakupowej.","slug":"erli-customer-journey-map"},{"t":"Nowa strona główna po badaniach w USA i Europie","d":"Marketplace chciał sprawdzić nową stronę główną, zanim zobaczą ją klienci na całym świecie.","slug":"marketplace-badania-usa-i-europa"}],"strategia-w-biznesie":[{"t":"Zarządzanie UX w start-upie fintech","d":"Start-up potrzebował przejść od pomysłu do MVP w 3 miesiące.","slug":"zarzadzanie-ux-case-study-start-upu-finansowego"},{"t":"Segmentacja nowej linii ubezpieczeń","d":"Firma miała nową linię produktową, ale ani jednego klienta.","slug":"segmentacja-nowego-produktu-ubezpieczeniowego"},{"t":"Udana ekspansja globalnego marketplace’u","d":"Marketplace chciał wyjść poza swoich dotychczasowych klientów.","slug":"globalny-marketplace-ekspansja"}],"dyrektor-ux":[{"t":"Zarządzanie UX w start-upie fintech","d":"Start-up potrzebował przejść od pomysłu do MVP w 3 miesiące.","slug":"zarzadzanie-ux-case-study-start-upu-finansowego"},{"t":"Customer journey map ERLI","d":"ERLI chciało zmniejszyć ryzyko porzuceń na ścieżce zakupowej.","slug":"erli-customer-journey-map"}],"konsultacje-i-mentoring":[{"t":"Customer journey map ERLI","d":"ERLI chciało zmniejszyć ryzyko porzuceń na ścieżce zakupowej.","slug":"erli-customer-journey-map"}]};
      CS = USL[(location.pathname.split("/").pop() || "").replace(/.html$/, "")] || CS;
      /* Strona usługi ma w HTML własny projekt, dopasowany do usługi (albo artykuł lub nagranie wystąpienia).
         Idzie pierwszy, a strzałki przechodzą potem po pozostałych. Etykieta i napis przycisku zmieniają się razem z nim. */
      var chipLeaf = null;
      panel.querySelectorAll("div").forEach(function (d) {
        if (!chipLeaf && d.children.length === 0 && /^(CASE STUDY|ARTYKUŁ|WIDEO)$/.test(N5(d.textContent))) chipLeaf = d;
      });
      var a0 = title && title.querySelector("a[href]"), h0 = a0 ? a0.getAttribute("href") : "";
      var slug0 = (/case-study-(.+)\.html$/.exec(h0) || [])[1];
      if (h0 && slug0 !== CS[0].slug) {
        CS = [{ t: a0.textContent.trim(), d: desc ? desc.textContent.replace(/[ \t\r\n]+/g, " ").trim() : "", h: h0, zewn: /^https?:/.test(h0),
                c: chipLeaf ? N5(chipLeaf.textContent) : "", b: N5(csLeaf.textContent) }]
          .concat(CS.filter(function (c) { return c.slug !== slug0; }));
      }
      function adres5(c) { return c.h || kmUrl("case-study.html", c.slug); }
      var idx = 0;
      var btnWrap = csLeaf.parentElement;
      btnWrap.style.cursor = "pointer";
      btnWrap.addEventListener("click", function (e) {
        e.preventDefault(); /* w środku jest <a> z 4z, bez tego wygrywał jego adres */
        e.stopPropagation();
        if (CS[idx].zewn) window.open(CS[idx].h, "_blank", "noopener"); else window.location.href = adres5(CS[idx]);
      }, true);
      function rotate(dir) {
        idx = (idx + dir + CS.length) % CS.length;
        panel.style.transition = "opacity .18s ease";
        panel.style.opacity = "0";
        setTimeout(function () {
          var c5 = CS[idx], url5 = adres5(c5), aT = title && title.querySelector("a"), aB = btnWrap.querySelector("a");
          [aT, aB].forEach(function (a) {
            if (!a) return;
            a.setAttribute("href", url5);
            if (c5.zewn) { a.setAttribute("target", "_blank"); a.setAttribute("rel", "noopener"); } else { a.removeAttribute("target"); a.removeAttribute("rel"); }
          });
          if (aT) aT.textContent = c5.t; else if (title) title.textContent = c5.t;
          if (desc) desc.textContent = kmNbsp(c5.d);
          if (chipLeaf) chipLeaf.textContent = c5.c || "CASE STUDY";
          (csLeaf.querySelector("a") || csLeaf).textContent = c5.b || "Zobacz Case Study";
          panel.style.opacity = "1";
        }, 180);
      }
      var row5 = document.createElement("div");
      row5.style.cssText = "display:flex;flex-direction:row;justify-content:center;align-items:center;gap:72px;width:100%;padding:24px 0 0;";
      var mk = function (dir) {
        var s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        s.setAttribute("viewBox", "0 0 24 24");
        s.setAttribute("width", "26");
        s.setAttribute("height", "26");
        s.style.cursor = "pointer";
        s.innerHTML = dir < 0
          ? '<path d="M19 12H5M12 19l-7-7 7-7" fill="none" stroke="#3C00AB" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
          : '<path d="M5 12h14M12 5l7 7-7 7" fill="none" stroke="#3C00AB" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>';
        s.addEventListener("click", function () { rotate(dir); });
        return s;
      };
      row5.appendChild(mk(-1));
      row5.appendChild(mk(1));
      if (CS.length > 1) panel.parentNode.insertBefore(row5, panel.nextSibling);
    })();
    /* kontakt.html: buttony outline na pełną szerokość, wyśrodkowane */
    (function () {
      if (!/(^|\/)kontakt\.html$/.test(location.pathname)) return;
      ["Napisz wiadomość", "Wyceń projekt"].forEach(function (txt) {
        var leaf = null;
        document.querySelectorAll("div").forEach(function (d) {
          if (!leaf && d.children.length === 0 && (d.textContent || "").replace(/ /g, " ").trim() === txt) leaf = d;
        });
        var btn = leaf && leaf.parentElement;
        if (!btn) return;
        btn.style.width = "100%";
        btn.style.justifyContent = "center";
      });
    })();
    /* stopka po całej szerokości: bez białej ramki, pasek flush pod gradientem */
    var foot = document.querySelector('[data-pencil-name="Footer"]');
    if (foot) {
      foot.style.padding = "0";
      foot.style.gap = "0";
      foot.style.width = "100%";
      foot.style.maxWidth = "100%";
      Array.prototype.forEach.call(foot.children, function (k) {
        k.style.width = "100%";
        k.style.maxWidth = "100%";
      });
    }
    /* stopka: dolny pasek (logo + copyright) w kolumnę, bez nachodzenia */
    document.querySelectorAll(TXT).forEach(function (bar) {
      var st = bar.getAttribute("style") || "";
      if (!/background-color:\s*(#1D0055|rgb\(29,\s*0,\s*85\))/i.test(st)) return;
      if (!/polityka prywatno/i.test(bar.textContent || "")) return;
      bar.style.position = "static";
      bar.style.display = "flex";
      bar.style.flexDirection = "column";
      bar.style.alignItems = "flex-start";
      bar.style.gap = "18px";
      bar.style.height = "auto";
      bar.style.width = "100%";
      bar.style.padding = "20px";
      Array.prototype.forEach.call(bar.children, function (k) {
        if (getComputedStyle(k).position === "absolute") {
          k.style.position = "relative";
          k.style.left = "";
          k.style.top = "";
        }
      });
    });
    /* po zbudowaniu wszystkich sekcji: buttony i pola wg projektu mobile
       (setTimeout zamiast rAF — rAF nie odpala w ukrytej karcie) */
    setTimeout(function () {
      window._kmRafRan = 1;
      var NB = function (s) { return (s || "").replace(/ /g, " ").trim(); };
      /* „Pobierz Demo Raportu": pod kolaż, pełna szerokość */
      var dl = null;
      document.querySelectorAll("div").forEach(function (d) {
        if (!dl && d.querySelector("svg") && /background-color/.test(d.getAttribute("style") || "") && d.offsetHeight > 20 && d.offsetHeight < 120 && /^Pobierz Demo Raportu/.test(NB(d.textContent))) dl = d;
      });
      var anim = document.querySelector('[data-pencil-name="animation"]');
      if (dl && anim && !dl._kmMoved) {
        dl._kmMoved = 1;
        var common = dl.parentElement;
        while (common && common !== document.body && !common.contains(anim)) common = common.parentElement;
        if (common && common !== document.body) {
          var ab = anim;
          while (ab.parentElement !== common) ab = ab.parentElement;
          common.insertBefore(dl, ab.nextSibling);
          dl.style.marginTop = "8px";
        }
        dl.style.width = "fit-content";
        dl.style.alignSelf = "flex-start";
        dl.style.justifyContent = "center";
      }
      /* newsletter: input na pełną szerokość */
      var nlInp = document.querySelector(".km-nl-input");
      if (nlInp) {
        nlInp.style.width = "100%";
        var nlBox = nlInp.parentElement;
        if (nlBox) { nlBox.style.width = "100%"; nlBox.style.flex = "1 1 auto"; }
        if (nlBox && nlBox.parentElement) nlBox.parentElement.style.width = "100%";
      }
      /* uslugi (Moja Oferta): poprawki wg projektu aLb03 */
      if (/(^|\/)uslugi\.html$/.test(location.pathname)) {
        /* benefity „Co zyskasz…": ikona po lewej, bez plakietki */
        var czH = null;
        document.querySelectorAll("h2, div").forEach(function (d) {
          if (!czH && !Array.prototype.some.call(d.children, function (c) { return c.tagName === "DIV"; }) && /^Co zyskasz/.test(NB(d.textContent))) czH = d;
        });
        if (czH) {
          var czSec = czH.parentElement;
          while (czSec && czSec !== document.body && czSec.offsetWidth < document.body.offsetWidth - 8) czSec = czSec.parentElement;
          if (czSec && czSec !== document.body) {
            czSec.querySelectorAll("div").forEach(function (item) {
              if (item._kmBen) return;
              var kids6 = Array.prototype.slice.call(item.children);
              if (kids6.length < 2) return;
              var badge6 = kids6[0];
              var bs6 = badge6.getAttribute && (badge6.getAttribute("style") || "");
              if (!badge6.querySelector || !badge6.querySelector("svg") || badge6.offsetWidth > 72 || !/background-color/.test(bs6)) return;
              var texts6 = kids6.filter(function (k) { return k !== badge6 && (k.textContent || "").trim(); });
              if (!texts6.length) return;
              item._kmBen = 1;
              badge6.style.backgroundColor = "transparent";
              var row6 = document.createElement("div");
              row6.style.cssText = "display:flex;flex-direction:row;gap:16px;align-items:flex-start;width:100%;";
              var col6 = document.createElement("div");
              col6.style.cssText = "display:flex;flex-direction:column;gap:8px;flex:1 1 0;min-width:0;";
              item.insertBefore(row6, item.firstChild);
              row6.appendChild(badge6);
              row6.appendChild(col6);
              texts6.forEach(function (t6) { col6.appendChild(t6); });
              var next6 = item.nextElementSibling;
              if (next6 && next6.children.length === 0 && (next6.textContent || "").trim()) col6.appendChild(next6);
              item.style.gap = "0";
            });
          }
        }
        /* (strzałki karuzeli na uslugi: obsługiwane przez zsyntetyzowany Frame 701 w 4i) */
      }
      /* demo: logosy „PRACOWAŁEM MIĘDZY INNYMI Z:" w jednej przyciętej linii */
      var dLbl = null;
      document.querySelectorAll("div").forEach(function (d) {
        if (!dLbl && d.children.length === 0 && /^PRACOWAŁEM MIĘDZY INNYMI Z:/.test(NB(d.textContent))) dLbl = d;
      });
      if (dLbl) {
        var dRow = dLbl.nextElementSibling || (dLbl.parentElement && dLbl.parentElement.nextElementSibling);
        if (dRow && dRow.children.length >= 4) {
          dRow.classList.add("km-logos-vp");
          dRow.style.flexWrap = "nowrap";
          dRow.style.overflow = "hidden";
          dRow.style.maxWidth = "100%";
          dRow.style.height = "auto";
          Array.prototype.forEach.call(dRow.children, function (c) { c.style.flexShrink = "0"; });
        }
      }
      /* FAQ: „Zadaj mi pytanie" do prawej */
      document.querySelectorAll(".km-ghost-hover").forEach(function (b) {
        if (b.closest('[data-pencil-name="form"]')) { b.style.alignSelf = "stretch"; b.style.width = "100%"; }
        else { b.style.alignSelf = "flex-end"; }
      });
      var kmLateFix = function () {
      window._kmLateRuns = (window._kmLateRuns || 0) + 1;
      /* podstrony usług: panel case „Apteka Gemini" w układ kolumnowy wg TxBlS (chip na górze, button pełna szerokość) */
      document.querySelectorAll("div").forEach(function (b9) {
        var st9 = b9.getAttribute("style") || "";
        if (!/linear-gradient\(-94\.58deg/.test(st9)) return;
        var left9, right9;
        if (b9._kmCs) { left9 = b9._kmCsL; right9 = b9._kmCsR; }
        else {
          left9 = b9.children[0]; right9 = b9.children[1];
          if (!left9 || !right9) return;
          b9._kmCs = 1; b9._kmCsL = left9; b9._kmCsR = right9;
        }
        if (!left9 || !right9) return;
        b9.style.flexDirection = "column";
        b9.style.alignItems = "stretch";
        b9.style.gap = "16px";
        var chip9, btn9;
        if (b9._kmCsChip) { chip9 = b9._kmCsChip; btn9 = b9._kmCsBtn; }
        else { chip9 = right9.children[0]; btn9 = right9.children[1]; b9._kmCsChip = chip9; b9._kmCsBtn = btn9; }
        if (chip9 && !/e-mail/i.test(chip9.textContent || "")) { b9.insertBefore(chip9, left9); chip9.style.alignSelf = "flex-start"; } /* newsletter ma ten sam gradient, a etykieta „Twój e-mail” zostaje nad polem */
        right9.style.width = "100%";
        right9.style.alignItems = "stretch";
        if (btn9) {
          btn9.style.width = "100%";
          var in9 = btn9.children[0];
          if (in9) { in9.style.width = "100%"; in9.style.justifyContent = "center"; }
        }
      });
      /* wstawiona karta case (do 21.12.2026 XTB, potem marka premium) w „Poznaj inne historie": pełna szerokość po klamrach */
      document.querySelectorAll('[onclick*="xtb-optymalizacja"], [onclick*="marka-premium-meble"]').forEach(function (xc) {
        xc.style.width = "100%";
        xc.style.maxWidth = "100%";
        if (xc.parentElement) { xc.parentElement.style.width = "100%"; xc.parentElement.style.maxWidth = "100%"; }
        var ar = xc.querySelector("svg");
        if (ar && ar.parentElement) {
          ar.parentElement.style.display = "flex";
          ar.parentElement.style.flexDirection = "row";
          ar.parentElement.style.justifyContent = "flex-end";
          ar.parentElement.style.width = "100%";
        }
      });
      /* wystąpienia: zdjęcie „Scena Infoshare” zapada się po linearyzacji — przywróć wysokość */
      document.querySelectorAll("div").forEach(function (p9) {
        var st9b = p9.getAttribute("style") || "";
        if (!/krzysztof-prelekcja\.jpg/.test(st9b) || !/flex: 1 1 0/.test(st9b)) return;
        p9.style.flex = "none";
        p9.style.width = "100%";
        if (p9.offsetHeight < 40) p9.style.height = "240px";
        var fr9 = p9.parentElement;
        if (fr9) { fr9.style.height = "auto"; fr9.style.width = "100%"; fr9.style.alignItems = "center"; }
      });
      };
      kmLateFix();
      setTimeout(kmLateFix, 500);
      setTimeout(kmLateFix, 1600);
      /* pozostałe buttony */
      var widen = function (el) {
        var a = el.parentElement, g = 0, BW = document.body.offsetWidth;
        while (a && a !== document.body && g++ < 4 && a.offsetWidth < BW - 8) {
          a.style.width = "100%";
          a.style.maxWidth = "100%";
          if (getComputedStyle(a).alignItems === "flex-end") a.style.alignItems = "stretch";
          a = a.parentElement;
        }
      };
      document.querySelectorAll("div").forEach(function (d) {
        if (!d.querySelector("svg") || d.offsetHeight < 20 || d.offsetHeight > 120) return;
        var t = NB(d.textContent);
        if (/^Przeczytaj historię projektu$/.test(t)) {
          d.style.width = "100%";
        } else if (/^Zobacz historie moich klientów/.test(t) && d.children.length <= 3) {
          d.style.width = "100%";
          d.style.display = "flex";
          d.style.flexWrap = "nowrap";
          d.style.gap = "0";
          d.style.alignItems = "stretch";
          if (d.children[0]) {
            d.children[0].style.flex = "1 1 auto";
            d.children[0].style.justifyContent = "center";
            d.children[0].style.height = "auto";
          }
          if (d.children[1]) {
            d.children[1].style.flex = "0 0 auto";
            d.children[1].style.height = "auto";
            d.children[1].style.display = "flex";
            d.children[1].style.alignItems = "center";
            d.children[1].style.margin = "0";
          }
          widen(d);
        } else if (/^Zobacz wszystkie artykuły$/.test(t) && d.children.length <= 3) {
          d.style.backgroundColor = "transparent";
          d.style.width = "100%";
          d.style.justifyContent = "center";
          var lbl5 = d.querySelector("div");
          if (lbl5) lbl5.style.color = "#15172C";
          var rw = d.querySelector(".km-roll-wrap");
          if (rw) rw.style.display = "none";
          d.classList.remove("km-roll-btn");
        } else if (/^Umów [vw]ideorozmowę$/.test(t) && d.children.length <= 3) {
          d.style.width = "100%";
          d.style.justifyContent = "center";
          widen(d);
        } else if (/^Napisz (o referencje|do mnie)/.test(t) && d.children.length <= 3 && /background-color/.test(d.getAttribute("style") || "")) {
          d.style.width = "100%";
          d.style.justifyContent = "center";
          widen(d);
        }
      });
    }, 0);
  }

  function kmMobilizeWrap() {
    document.querySelectorAll(TXT_B).forEach(function (el) {
      if (el.closest && el.closest(".km-logos-vp, .km-op-scroll")) return;
      if (el.classList && el.classList.contains("km-svc-fix")) return;
      if (kmCanvases.some(function (c) { return c === el || c.contains(el); })) return;
      if (el.scrollWidth <= el.clientWidth + 4) return;
      if (!el.querySelector("div")) {
        el.style.whiteSpace = "normal";
        el.style.height = "auto";
        return;
      }
      if (getComputedStyle(el).display === "flex") {
        el.style.flexWrap = "wrap";
        el.style.height = "auto";
      }
    });
  }

  /* --- 1. Dryfujący gradient + poświaty na dużych sekcjach gradientowych --- */
  document.querySelectorAll('[style*="linear-gradient"], [style*="radial-gradient"]').forEach(function (el) {
    var r = el.getBoundingClientRect ? el.getBoundingClientRect() : null;
    var w = el.offsetWidth || 0, h = el.offsetHeight || 0;
    if (w > 900 && h > 160) {
      el.classList.add("km-drift", "km-glows");
      var st = getComputedStyle(el);
      if (st.overflow !== "hidden") el.style.overflow = "hidden";
    }
  });

  /* --- 1b. Typografia: bękarty — jednoliterowe spójniki łamane twardą spacją --- */
  function kmNbsp(t) {
    /* po literze może stać spacja albo złamanie wiersza z wcięciem ze źródła HTML („się o\n   50-100 osób") */
    var re = /(^|[\s\u00A0(\u201E>])([aiouwzAIOUWZ])[ \t\r\n]+(?=\S)/g;
    return t.replace(re, "$1$2\u00A0").replace(re, "$1$2\u00A0");
  }
  function kmNbspIn(rootEl) {
    if (!rootEl) return;
    var nodes = [];
    if (rootEl.nodeType === 3) nodes.push(rootEl);
    else if (rootEl.nodeType === 1) {
      var walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT, null);
      while (walker.nextNode()) nodes.push(walker.currentNode);
    }
    nodes.forEach(function (n) {
      var t = n.nodeValue;
      if (!t || t.length < 3) return;
      var p = n.parentElement;
      if (!p || /^(SCRIPT|STYLE|INPUT|TEXTAREA|PRE|CODE)$/.test(p.tagName)) return;
      var r = kmNbsp(t);
      /* litera na końcu węzła, a dalej element w tej samej linii („badania w <b>banku</b>") */
      if (n.nextSibling && n.nextSibling.nodeType === 1) r = r.replace(/(^|[\s\u00A0(\u201E>])([aiouwzAIOUWZ])[ \t\r\n]+$/, "$1$2\u00A0");
      if (r !== t) n.nodeValue = r;
    });
  }
  window.kmNbspIn = kmNbspIn;
  (function () {
    kmNbspIn(document.body);
    /* treści dokładane później (artykuły i case studies z CMS, karuzele, FAQ) */
    if (!window.MutationObserver) return;
    var queue = [], timer = 0;
    new MutationObserver(function (muts) {
      muts.forEach(function (m) {
        Array.prototype.forEach.call(m.addedNodes, function (n) {
          if (n.nodeType === 1 || n.nodeType === 3) queue.push(n);
        });
      });
      if (!queue.length || timer) return;
      timer = setTimeout(function () {
        timer = 0;
        var q = queue; queue = [];
        q.forEach(function (n) { if (n.isConnected) kmNbspIn(n); });
      }, 120);
    }).observe(document.body, { childList: true, subtree: true });
  })();

  /* --- 1c. Hero: logosy klientów — pozioma taśma (prawo→lewo, hover pauza) --- */
  (function () {
    if (reduced && isMob) return;
    var label = null;
    document.querySelectorAll(TXT).forEach(function (el) {
      if (!label && el.children.length === 0 && /^PRACOWAŁEM Z:/.test((el.textContent || "").trim())) label = el;
    });
    if (!label) return;
    var wrapRow = label.parentElement;
    var row = null;
    Array.prototype.forEach.call(wrapRow.children, function (el) {
      if (el !== label && el.querySelectorAll(TXT).length >= 5) row = el;
    });
    if (!row) return;
    var gap = getComputedStyle(row).columnGap || "32px";
    var vp = document.createElement("div");
    vp.className = "km-logos-vp";
    vp.style.cssText = isMob
      ? "overflow:hidden;width:100%;max-width:100%;flex:0 0 auto;position:relative;"
      : "overflow:hidden;width:660px;max-width:660px;flex:0 0 auto;position:relative;";
    row.parentNode.insertBefore(vp, row);
    var track = document.createElement("div");
    track.style.cssText = "display:flex;align-items:center;gap:" + gap + ";width:max-content;will-change:transform;";
    vp.appendChild(track);
    track.appendChild(row);
    if (isMob) {
      row.style.flexWrap = "nowrap";
      row.style.width = "max-content";
      row.style.maxWidth = "none";
      row.style.minWidth = "0";
      Array.prototype.forEach.call(row.children, function (c) { c.style.flexShrink = "0"; });
    }
    row.style.flexShrink = "0";
    /* animacje wyłączone w systemie: ten sam pasek, tylko stoi i daje się przewinąć; bez niego lista marek
       rozpychała pierwszy ekran i zdjęcie wypadało poza okno */
    if (reduced) { vp.style.overflowX = "auto"; vp.style.scrollbarWidth = "none"; return; }
    var clone = row.cloneNode(true);
    clone.style.flexShrink = "0";
    track.appendChild(clone);
    var pos = 0, hovered = false, last = performance.now(), SPEED = 30;
    function frame(now) {
      var dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      if (!hovered) {
        pos -= SPEED * dt;
        var w = row.offsetWidth + parseFloat(gap);
        if (-pos >= w) pos += w;
        track.style.transform = "translateX(" + pos + "px)";
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
    kmStop(vp, function (s) { hovered = s; });
  })();

  /* --- 1c2. Mobile, strony usług: sekcja „Dlaczego warto…" — punkty rozdzielone paskami z nazwami marek.
         Każdy pasek to inna branża, żeby nie przewijały się wciąż te same nazwy. --- */
  (function () {
    if (!isMob) return;
    var GROUPS = [
      ["PayU", "BLIK", "mBank", "ING", "Santander BP", "Alior Bank"],
      ["OLX", "OtoMoto", "ERLI", "Reserved", "G2A", "OtoDom", "GOG", "Tantis", "Tubądzin"],
      ["UNIQA", "Compensa", "Ergo Hestia"]
    ];
    var head = null;
    document.querySelectorAll("h2").forEach(function (el) {
      if (!head && /^Dlaczego warto /.test((el.textContent || "").replace(/\s+/g, " ").trim())) head = el;
    });
    if (!head || !head.parentElement) return;
    var list = head.parentElement.querySelector('[data-pencil-name="Frame 712"]');
    if (!list) return;
    var items = Array.prototype.filter.call(list.children, function (c) { return c.children.length >= 2; });
    var GAP = 32, SPEED = 26;
    function build(names, before) {
      var strip = document.createElement("div");
      /* km-logos-vp: kmMobilizeWrap pomija wnętrze taśm i nie zawija nazw do kolejnych linii */
      strip.className = "km-brand-strip km-logos-vp";
      strip.setAttribute("aria-hidden", "true");
      var track = document.createElement("div");
      track.className = "km-brand-track";
      var row = document.createElement("div");
      row.className = "km-brand-row";
      names.forEach(function (name) {
        var s = document.createElement("span");
        s.textContent = name;
        row.appendChild(s);
      });
      track.appendChild(row);
      strip.appendChild(track);
      list.insertBefore(strip, before);
      var clone = null;
      if (!reduced) { clone = row.cloneNode(true); track.appendChild(clone); }
      function measure() {
        var n = row.children.length, gap = GAP, vpW = strip.clientWidth;
        row.style.gap = GAP + "px";
        var rowW = row.offsetWidth;
        /* krótka lista (3 ubezpieczycieli): odstępy rosną tak, by jedna nazwa nie była widoczna dwa razy naraz */
        if (vpW && rowW + GAP < vpW) gap = Math.ceil((vpW - (rowW - GAP * (n - 1))) / n);
        row.style.gap = gap + "px";
        track.style.gap = gap + "px";
        if (!clone) return;
        clone.style.gap = gap + "px";
        rowW = row.offsetWidth;
        track.style.setProperty("--km-brand-shift", "-" + (rowW + gap) + "px");
        track.style.animationDuration = ((rowW + gap) / SPEED).toFixed(1) + "s";
        track.classList.add("is-run");
      }
      measure();
      kmStop(strip, function (s) { track.style.animationPlayState = s ? "paused" : ""; });
      /* po dociągnięciu fontu Inter szerokości nazw się zmieniają — bez przeliczenia pętla by przeskakiwała */
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
    }
    for (var i = 0; i < items.length - 1 && i < GROUPS.length; i++) build(GROUPS[i], items[i + 1]);
  })();

  /* --- 1d. Statystyki: liczby kalkulują się przy wejściu w widok --- */
  (function () {
    var items = [];
    document.querySelectorAll(TXT).forEach(function (el) {
      if (el.children.length) return;
      var t = (el.textContent || "").trim();
      if (!/^#?\d[\d\s\u00A0]*(?:[–-]\s*\d[\d\s\u00A0]*)?(?:\+|tyg\.)?$/.test(t)) return;
      if (parseFloat(getComputedStyle(el).fontSize) < (isMob ? 26 : 34)) return;
      items.push({ el: el, tpl: t, done: false });
    });
    if (!items.length) return;
    function run(it) {
      it.done = true;
      if (reduced || document.hidden) { it.el.textContent = it.tpl; return; }
      var t0 = performance.now(), D = 1400;
      function fr(now) {
        var t = Math.min(1, (now - t0) / D);
        var k = 1 - Math.pow(1 - t, 3);
        it.el.textContent = it.tpl.replace(/\d+/g, function (num) {
          return String(Math.round(parseInt(num, 10) * k));
        });
        if (t < 1) requestAnimationFrame(fr); else it.el.textContent = it.tpl;
      }
      requestAnimationFrame(fr);
    }
    function check() {
      items.forEach(function (it) {
        if (it.done) return;
        var r = it.el.getBoundingClientRect();
        if (r.top < window.innerHeight * 0.88 && r.bottom > 0) run(it);
      });
    }
    window.addEventListener("scroll", check, { passive: true });
    check();
    setTimeout(check, 600);
  })();

  /* --- 2. Karty i wiersze — glow za kursorem + lift --- */
  var cardSel = [
    '[data-pencil-name*="Card"]', '[data-pencil-name*="card"]',
    '[data-pencil-name*="Services Row"]',
    '[data-pencil-name*="Frame 707"]',
    '[data-pencil-name^="Artykuł:"]', '[data-pencil-name^="Case:"]',
    '[data-pencil-name="Article Col"]'
  ].join(",");
  function kmColoredBg(el) {
    var n = el.parentElement;
    for (var i = 0; i < 6 && n && n !== document.body; i++) {
      var st = n.getAttribute("style") || "";
      if (/linear-gradient|radial-gradient|background-image:\s*url\(/.test(st)) return true;
      n = n.parentElement;
    }
    return false;
  }
  document.querySelectorAll(cardSel).forEach(function (card) {
    if (card.offsetWidth < 120 || card.offsetHeight < 60) return;
    if (kmColoredBg(card)) {
      var panel = card, pn = card;
      for (var i = 0; i < 3 && pn && pn !== document.body; i++) {
        if (/background-color:\s*(#|rgb)/.test(pn.getAttribute("style") || "")) { panel = pn; break; }
        pn = pn.parentElement;
      }
      panel.classList.add("km-metal-fx");
      return;
    }
    card.classList.add("km-card-fx");
    if (reduced) return;
    if (!card.querySelector(".card-glow")) {
      var g = document.createElement("div");
      g.className = "card-glow";
      card.insertBefore(g, card.firstChild);
    }
    card.addEventListener("mousemove", function (e) {
      var r = card.getBoundingClientRect();
      var px = e.clientX - r.left, py = e.clientY - r.top;
      var gl = card.querySelector(".card-glow");
      if (gl) {
        gl.style.opacity = "1";
        gl.style.background = "radial-gradient(240px circle at " + px + "px " + py + "px, oklch(57.2% 0.21 280 / .14), transparent 70%)";
      }
    });
    card.addEventListener("mouseleave", function () {
      var gl = card.querySelector(".card-glow");
      if (gl) gl.style.opacity = "0";
    });
  });

  /* --- 3. Przyciski — ripple + lift + nawigacja --- */
  var CONTACT = "kontakt.html", SERVICES = "uslugi.html", HOME = "index.html", ARTICLES = "artykuly.html", CASESTUDIES = "case-studies.html";
  /* URL aplikacji internetowej Apps Script (narzedzia/google-sheet-webhook.gs) — wspólny dla wszystkich formularzy. */
  var KM_FORMS_WEBHOOK = "https://script.google.com/macros/s/AKfycbyaLTAImbAVU8t_alB7832lxvfyyHyWY7ec-jVk94cI54ocN2x7XpyJCHm0JguSYRSYag/exec";
  var PAGES = {
    "Badania UX": "badania-ux.html",
    "Strategia w biznesie": "strategia-w-biznesie.html",
    "Zewnętrzny Dyrektor UX": "dyrektor-ux.html",
    "Segmentacja klientów": "segmentacja-klientow.html",
    "Audyt UX": "audyt-ux.html",
    "Konsultacje i mentoring": "konsultacje-i-mentoring.html",
    "Wystąpienia i szkolenia": "wystapienia-i-szkolenia.html"
  };
  var PAGE_NAMES = Object.keys(PAGES);
  function serviceCardTarget(el) {
    var node = el.parentElement;
    for (var i = 0; i < 6 && node; i++) {
      var txt = (node.textContent || "").replace(/\u00a0/g, " "); /* „Konsultacje i mentoring”: po „i” stoi twarda spacja i bez zamiany karta trafiała do innej usługi */
      for (var j = 0; j < PAGE_NAMES.length; j++) {
        if (txt.indexOf(PAGE_NAMES[j]) !== -1) return PAGES[PAGE_NAMES[j]];
      }
      node = node.parentElement;
    }
    return SERVICES;
  }
  var btnRules = [
    [/umów|napisz wiadomość|wyślij|pobierz|^kontakt$/i, CONTACT],
    [/zobacz usług|zobacz wszystkie usługi/i, SERVICES]
  ];
  function buttonTarget(el) {
    var t = (el.textContent || "").trim();
    if (t.length > 60) return null;
    if (/zobacz usługę/i.test(t)) return serviceCardTarget(el);
    for (var i = 0; i < btnRules.length; i++) if (btnRules[i][0].test(t)) return btnRules[i][1];
    return null;
  }
  document.querySelectorAll("[data-pencil-name]").forEach(function (el) {
    var name = el.getAttribute("data-pencil-name") || "";
    var looksBtn = /button|umów|zobacz|wyślij|zapisz|pobierz|napisz/i.test(name);
    if (!looksBtn) return;
    if (el.closest('[data-pencil-name="form"]')) return;
    var style = el.getAttribute("style") || "";
    if (!/background/.test(style) && !/border/.test(style)) return;
    if (el.offsetHeight < 30 || el.offsetHeight > 90) return;
    el.classList.add("km-btn-fx");
    if (/background-color:\s*#ffffff/i.test(style) && !/border(?!-box)|outline/i.test(style)) el.classList.add("km-metal-under");
    var target = buttonTarget(el);
    el.addEventListener("click", function (e) {
      if (!reduced && !el.classList.contains("km-metal-under")) {
        var r = el.getBoundingClientRect();
        var s = document.createElement("span");
        s.className = "km-ripple";
        var size = Math.max(r.width, r.height);
        s.style.width = s.style.height = size + "px";
        s.style.left = (e.clientX - r.left - size / 2) + "px";
        s.style.top = (e.clientY - r.top - size / 2) + "px";
        s.style.animation = "km-ripple .6s cubic-bezier(.22,.61,.36,1) forwards";
        el.appendChild(s);
        setTimeout(function () { s.remove(); }, 650);
      }
      if (target) setTimeout(function () { window.location.href = target; }, reduced ? 0 : 180);
    });
  });

  /* --- 3e. Przyciski na jasnym tle — hover z gradientem sekcji usług --- */
  document.querySelectorAll(TXT).forEach(function (el) {
    var st = el.getAttribute("style") || "";
    if (!/background-color:\s*#f2f2f7/i.test(st)) return;
    if (el.offsetHeight < 30 || el.offsetHeight > 90) return;
    if (!el.querySelector("svg")) return;
    el.classList.add("km-grad-btn");
    if (/Umów darmową rozmowę/.test((el.textContent || "").replace(/\u00A0/g, " "))) el.classList.add("km-grad-primary");
  });

  /* --- 3f. Przyciski na ciemnym półprzezroczystym tle — jasny metaliczny border na hover --- */
  document.querySelectorAll('div[style*="#1a064f86" i]').forEach(function (el) {
    if (el.offsetHeight < 30 || el.offsetHeight > 90) return;
    if (!el.querySelector("svg")) return;
    el.classList.add("km-metal-fx");
  });

  /* --- 3g. Strzałki w przyciskach — rolka jak w hero CTA --- */
  document.querySelectorAll('svg[data-icon-name="arrow-right"]').forEach(function (svg) {
    if (svg.classList.contains("km-case-arrow") || svg.closest(".km-split-arrow")) return;
    var btn = svg.closest(".km-btn-fx, .km-grad-btn, .km-metal-under, .km-metal-fx");
    if (!btn) {
      var n = svg.parentElement;
      for (var i = 0; i < 3 && n; i++) {
        var st = n.getAttribute("style") || "";
        if (/background-color/.test(st) && n.offsetHeight >= 30 && n.offsetHeight <= 90) { btn = n; break; }
        n = n.parentElement;
      }
    }
    if (!btn) return;
    var cs = getComputedStyle(svg);
    var wrap = document.createElement("span");
    wrap.className = "km-roll-wrap";
    wrap.style.width = cs.width;
    wrap.style.height = cs.height;
    svg.parentNode.insertBefore(wrap, svg);
    wrap.appendChild(svg);
    btn.classList.add("km-roll-btn");
  });

  /* --- 4. Nawigacja tekstowa --- */
  var page = location.pathname.split("/").pop() || "index.html";
  var navMap = {
    "Badania UX": PAGES["Badania UX"],
    "Strategia w biznesie": PAGES["Strategia w biznesie"],
    "Segmentacja klientów": PAGES["Segmentacja klientów"],
    "Audyt UX": PAGES["Audyt UX"],
    "Konsultacje": PAGES["Konsultacje i mentoring"],
    "Konsultacje i mentoring": PAGES["Konsultacje i mentoring"],
    "Wystąpienia": PAGES["Wystąpienia i szkolenia"],
    "Wystąpienia i szkolenia": PAGES["Wystąpienia i szkolenia"],
    "Zewnętrzny Dyrektor UX": PAGES["Zewnętrzny Dyrektor UX"],
    "Usługi": SERVICES, "Usługi/": SERVICES, "Kontakt": CONTACT, "Start/": HOME, "Start": HOME,
    "Strona główna": HOME, "Strona Główna": HOME, "Artykuły": ARTICLES, "Artykuły/": ARTICLES,
    "Case studies": CASESTUDIES, "Case studies/": CASESTUDIES,
    "Moja Oferta": SERVICES, "Case Study": CASESTUDIES
  };
  document.querySelectorAll(TXT + ", span, p").forEach(function (el) {
    if (el.children.length > 0) return;
    var t = (el.textContent || "").replace(/ /g, " ").trim();
    if (/^Zobacz wszystkie artyku/i.test(t)) {
      el.classList.add("km-link-fx");
      el._kmNavHref = ARTICLES;
      el.addEventListener("click", function () { window.location.href = ARTICLES; });
      return;
    }
    if (/^(Zobacz case study|Przeczytaj, jak to zrobili|Obejrzyj wystąpienie)$/i.test(t) && !/(^|\/)case-studies\.html$/.test(location.pathname)) {
      /* w panelu z jednym projektem przycisk otwiera ten projekt (adres z tytułu); poza panelem listę wszystkich */
      var panCs = el.closest('div[style*="-94.58deg"]');
      var aCs = panCs && panCs.querySelector("h2 a[href]");
      var celCs = aCs ? aCs.getAttribute("href") : CASESTUDIES;
      el.classList.add("km-link-fx");
      el._kmNavHref = celCs;
      el.addEventListener("click", function () { window.location.href = celCs; });
      return;
    }
    if (!(t in navMap)) return;
    if (el.closest(".km-btn-fx")) return;
    /* chipy filtrów (artykuły, case studies) filtrują listę – nie prowadzą do podstron usług */
    if (el.closest('[data-pencil-name^="Chip "]')) return;
    el.classList.add("km-link-fx");
    el._kmNavHref = navMap[t];
    el.addEventListener("click", function () { window.location.href = navMap[t]; });
  });
  document.querySelectorAll('[data-pencil-name*="Logo"], [data-pencil-name="Layer_1"]').forEach(function (el) {
    var top = el.closest("header, [data-pencil-name*='menu'], [data-pencil-name*='Nav'], [data-pencil-name*='nav']");
    if (top || el.getBoundingClientRect().top < 120) {
      el.style.cursor = "pointer";
      el.addEventListener("click", function () { window.location.href = HOME; });
    }
  });

  /* --- 3b. Split buttony (primary): równe segmenty + drift + rolka strzałki --- */
  document.querySelectorAll(TXT).forEach(function (el) {
    if (el.children.length !== 2) return;
    var main = el.children[0], arrow = el.children[1];
    if (!(arrow.children.length === 1 && arrow.querySelector('svg[data-icon-name="arrow-right"], svg[data-icon-name="arrow_right_alt"]'))) return;
    var mStyle = main.getAttribute("style") || "", aStyle = arrow.getAttribute("style") || "";
    if (!/background-color/.test(mStyle) || !/background-color/.test(aStyle)) return;
    if (!(main.textContent || "").trim()) return;
    el.classList.add("km-splitbtn");
    main.classList.add("km-split-main");
    arrow.classList.add("km-split-arrow");
  });

  /* --- 3c. Przyciski kart „Zobacz usługę" bez dopasowanej nazwy --- */
  document.querySelectorAll('[data-pencil-name*="Frame 707"], [data-pencil-name*="button-secondary"]').forEach(function (el) {
    if (el.classList.contains("km-btn-fx")) return;
    var t = (el.textContent || "").trim();
    if (!/zobacz usługę/i.test(t) || t.length > 40) return;
    el.classList.add("km-btn-fx");
    el.style.cursor = "pointer";
    var target = serviceCardTarget(el);
    el.addEventListener("click", function () { window.location.href = target; });
  });

  /* --- 3d. Stany hover/active — z tablicy „Komponenty — stany" w projekcie Pen --- */
  var STATE_MAP = {
    "rgb(82, 5, 231)": ["#3C00AB", "#1D0055"],
    "rgb(60, 0, 171)": ["#1D0055", "#0D0033"],
    "rgb(46, 16, 101)": ["#1D0055", "#0D0033"],
    "rgb(242, 242, 247)": ["#E9E9F7", "#D4D0F8"],
    "rgb(233, 233, 247)": ["#D4D0F8", "#A399FD"]
  };
  document.querySelectorAll(".km-btn-fx").forEach(function (el) {
    if (el.closest(".km-splitbtn") || el.classList.contains("km-splitbtn")) return;
    var t = (el.textContent || "").trim();
    if (/zobacz usługę/i.test(t)) { el.classList.add("km-cardbtn"); return; }
    var cs = getComputedStyle(el);
    if (/napisz wiadomość|^kontakt$/i.test(t) && cs.backgroundColor === "rgb(255, 255, 255)") {
      el.classList.add("km-linkbtn");
      return;
    }
    var m = STATE_MAP[cs.backgroundColor];
    if (m) {
      el.classList.add("km-btn-state");
      el.style.setProperty("--km-hover", m[0]);
      el.style.setProperty("--km-active", m[1]);
    }
  });

  /* --- 4b. Mega-menu „Usługi" (stan otwarty z projektu Pen) --- */
  (function () {
    if (isMob) return;
    var nav = document.querySelector('[data-pencil-name="Nav-top"], [data-pencil-name="Nav"]');
    if (!nav) return;
    var wrap = document.createElement("div");
    wrap.className = "km-nav-wrap";
    wrap.style.width = "100%";
    wrap.style.alignSelf = "stretch";
    wrap.style.flexShrink = "0";
    nav.parentNode.insertBefore(wrap, nav);
    wrap.appendChild(nav);
    nav.style.backgroundColor = "transparent"; /* szkło daje .km-nav-wrap (backdrop-filter) */
    var ITEMS = [
      ["Badania UX", "Pozyskaj wiedzę o użytkownikach i przekuj ją w biznes z moją pomocą."],
      ["Strategia w biznesie", "Lojalizacja i strategia całej ścieżki klienta dla Twojego produktu (od fizycznego po cyfrowy)."],
      ["Zewnętrzny Dyrektor UX", "Oddeleguj zarządzanie doświadczeniami Twoich klientów bez kosztów etatu."],
      ["Segmentacja klientów", "Zrozum, którzy klienci przynoszą największy zysk i jak o nich zadbać."],
      ["Audyt UX", "Zacznij od przeglądu UX w Twoim produkcie na bazie mojej wiedzy i analityki."],
      ["Konsultacje i mentoring", "Indywidualnie przedyskutuj rzeczy lub podnieś swoje kompetencje w UX."],
      ["Wystąpienia i szkolenia", "Zaproś mnie na konferencję lub podnieś kompetencje swojego zespołu."]
    ];
    var rows = [ITEMS.slice(0, 3), ITEMS.slice(3, 6), ITEMS.slice(6)];
    var ARROW9 = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"></path></svg>';
    function mkMega(label, title, allTxt, allHref) {
      var m = document.createElement("div");
      m.className = "km-mega";
      m.innerHTML =
        '<div class="km-mega__inner">' +
          '<div class="km-mega__left">' +
            '<div class="km-mega__label">' + label + '</div>' +
            '<div class="km-mega__title">' + title + '</div>' +
            '<a class="km-mega__all" href="' + allHref + '">' + allTxt + ' ' + ARROW9 + '</a>' +
          '</div>' +
          '<div class="km-mega__grid"></div>' +
        '</div>';
      wrap.appendChild(m);
      return m;
    }
    var megaS = mkMega("USŁUGI", "Wsparcie UX dopasowane do etapu Twojego produktu", "Wszystkie usługi", "uslugi.html");
    megaS.querySelector(".km-mega__grid").innerHTML = rows.map(function (row) {
      return '<div class="km-mega__row">' + row.map(function (it) {
        return '<a class="km-mega__item" href="' + (PAGES[it[0]] || "uslugi.html") + '"><strong>' + it[0] + '</strong><p>' + it[1] + '</p></a>';
      }).join("") + '</div>';
    }).join("");
    var megaC = mkMega("CASE STUDY", "Zobacz, jak badania zmieniają produkty i decyzje", "Wszystkie case studies", "case-studies.html");
    var megaA = mkMega("ARTYKUŁY", "Praktyczna wiedza z 2500+ sesji badawczych", "Wszystkie artykuły", "artykuly.html");
    /* 3 najnowsze case studies / artykuły z arkusza (dociągane przy pierwszym najechaniu na nav) */
    var SHEET9 = "https://docs.google.com/spreadsheets/d/1sxqitjESZckLXDduOcaM3FIkbyvKlIe5VNhwG-dSYdw/export?format=csv";
    function esc9b(s) { return (s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
    function parse9(text) {
      var rws = [], row = [], cell = "", q = false;
      for (var i = 0; i < text.length; i++) {
        var ch = text[i];
        if (q) { if (ch === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += ch; }
        else if (ch === '"') q = true;
        else if (ch === ",") { row.push(cell); cell = ""; }
        else if (ch === "\n") { row.push(cell.replace(/\r$/, "")); rws.push(row); row = []; cell = ""; }
        else cell += ch;
      }
      if (cell.length || row.length) { row.push(cell.replace(/\r$/, "")); rws.push(row); }
      var head = rws[0].map(function (h) { return h.trim().toLowerCase(); });
      return rws.slice(1).filter(function (r) { return r.join("").trim(); }).map(function (r) {
        var o = {};
        head.forEach(function (h, j) { o[h] = (r[j] || "").trim(); });
        return o;
      });
    }
    function href9(a, page) {
      var raw = /^https:\/\/docs\.google\.com\/document\//.test((a.tresc || "").trim()) ? (a.tresc_md || "").trim() : (a.tresc || "").trim();
      var full = raw && !/\.(docx?|pdf|pages|md|txt)\s*$/i.test(raw) && (raw.length >= 120 || raw.indexOf("\n") !== -1);
      return full && a.slug ? kmUrl(page, a.slug) : (a.url || "");
    }
    function fillMega(m, list, page) {
      var its = list
        .filter(function (a) { return a.tytul && href9(a, page); })
        .sort(function (a, b) { return (b.data || "").localeCompare(a.data || ""); })
        .slice(0, 3);
      if (!its.length) return;
      m.querySelector(".km-mega__grid").innerHTML = '<div class="km-mega__row">' + its.map(function (a) {
        return '<a class="km-mega__item" href="' + esc9b(href9(a, page)) + '"><strong>' + esc9b(a.tytul) + '</strong><p>' + esc9b(a.zajawka || "") + '</p></a>';
      }).join("") + '</div>';
    }
    var megaLoading = false;
    function loadMegas() {
      if (megaLoading) return;
      megaLoading = true;
      Promise.all([
        fetch(SHEET9 + "&gid=770001").then(function (r) { return r.text(); }),
        fetch(SHEET9 + "&gid=0").then(function (r) { return r.text(); })
      ]).then(function (res) {
        fillMega(megaC, parse9(res[0]), "case-study.html");
        fillMega(megaA, parse9(res[1]), "artykul.html");
      }).catch(function () { megaLoading = false; });
    }
    var MEGAS = [megaS, megaC, megaA];
    var LBL2MEGA = { "Moja Oferta": megaS, "Case Study": megaC, "Case studies": megaC, "Artykuły": megaA };
    var hideT;
    function open(m) {
      clearTimeout(hideT);
      MEGAS.forEach(function (x) { x.classList.toggle("is-on", x === m); });
      wrap.classList.add("is-open");
    }
    function close() {
      hideT = setTimeout(function () {
        MEGAS.forEach(function (x) { x.classList.remove("is-on"); });
        wrap.classList.remove("is-open");
      }, 160);
    }
    function overButton(t) {
      return !!(t && t.closest && t.closest('.km-btn-fx, [data-pencil-name="Frame 710"]'));
    }
    function megaFor(t) {
      var el = t;
      for (var i = 0; i < 5 && el && el !== nav && el.textContent; i++) {
        var txt = (el.textContent || "").replace(/ /g, " ").trim();
        if (LBL2MEGA[txt]) return LBL2MEGA[txt];
        el = el.parentElement;
      }
      return null;
    }
    nav.addEventListener("mouseover", function (e) {
      loadMegas();
      if (overButton(e.target)) { close(); return; }
      var m = megaFor(e.target);
      /* neutralne obszary nav nie zamykają menu — inaczej kursor nie zdąży
         dojechać do pozycji w panelu; zamyka dopiero wyjście poza wrap */
      if (m) open(m);
    });
    wrap.addEventListener("mouseenter", function () { clearTimeout(hideT); });
    wrap.addEventListener("mouseleave", close);
    /* cień pod przyklejoną nawigacją po przewinięciu */
    var stuck = false;
    function kmStuck() {
      var s = window.scrollY > 4;
      if (s !== stuck) { stuck = s; wrap.classList.toggle("is-stuck", s); }
    }
    window.addEventListener("scroll", kmStuck, { passive: true });
    kmStuck();
  })();

  /* --- 4d. Animacje talii zdjęć (hero i demo raportu) wg klatek z Pen --- */
  (function () {
    if (reduced) return;
    var EASE = "cubic-bezier(.45,.05,.18,1)", DUR = 1250, LOAD = 3500;

    function getUrl(el) { var m = (el.style.backgroundImage || "").match(/url\(['"]?([^'")]+)['"]?\)/); return m && m[1]; }
    function setUrl(el, u) { el.style.backgroundImage = el.style.backgroundImage.replace(/url\(['"]?[^'")]+['"]?\)/, "url('" + u + "')"); }
    function slotOf(el, addL, addT) { return { l: (addL || 0) + el.offsetLeft, t: (addT || 0) + el.offsetTop, w: el.offsetWidth, h: el.offsetHeight }; }
    function geomKf(s) { return { left: s.l + "px", top: s.t + "px", width: s.w + "px", height: s.h + "px" }; }
    function lerpSlot(a, b, t) {
      return { l: a.l + (b.l - a.l) * t, t: a.t + (b.t - a.t) * t, w: a.w + (b.w - a.w) * t, h: a.h + (b.h - a.h) * t };
    }
    var VEIL_BACK = 0.6, VEIL_MID = 0.4, BLUR_BACK = 1, BLUR_MID = 0.5;
    function mkClone(container, url, slot, z) {
      var c = document.createElement("div");
      c.style.cssText = "position:absolute;z-index:" + z + ";background-image:url('" + url + "');background-size:cover;background-position:center;" +
        "left:" + slot.l + "px;top:" + slot.t + "px;width:" + slot.w + "px;height:" + slot.h + "px;";
      var v = document.createElement("div");
      v.style.cssText = "position:absolute;inset:0;background:#ffffff;opacity:0;";
      c.appendChild(v);
      c._veil = v;
      return c;
    }
    function restyleLayer(el, whiteAlpha, blurPx) {
      var u = null;
      var m = (el.style.backgroundImage || "").match(/url\(['"]?([^'")]+)['"]?\)/);
      if (m) u = m[1]; else return;
      el.style.backgroundImage = "linear-gradient(rgba(255,255,255," + whiteAlpha + "), rgba(255,255,255," + whiteAlpha + ")), url('" + u + "')";
      el.style.backgroundSize = "100% 100%, cover";
      el.style.backgroundPosition = "0% 0%, center";
      el.style.backgroundRepeat = "no-repeat, no-repeat";
      el.style.filter = "blur(" + blurPx + "px)";
      el.style.opacity = "1";
    }

    function deckSwap(cfg, done) {
      var uF = getUrl(cfg.front), uM = getUrl(cfg.mid), uB = getUrl(cfg.back);
      var F = cfg.F, M = cfg.M, B = cfg.B;
      var cloneNew = mkClone(cfg.container, uF, B, 0);
      var cloneBack = mkClone(cfg.container, uB, B, 1);
      var cloneIn = mkClone(cfg.container, uM, M, 2);
      var cloneOut = mkClone(cfg.container, uF, F, 2);
      cfg.container.appendChild(cloneNew);
      cfg.container.appendChild(cloneBack);
      cfg.container.appendChild(cloneIn);
      cfg.container.appendChild(cloneOut);
      cfg.front.style.visibility = "hidden";
      cfg.mid.style.visibility = "hidden";
      cfg.back.style.visibility = "hidden";
      var opts = { duration: DUR, easing: EASE, fill: "forwards" };
      cloneIn.animate([
        Object.assign(geomKf(M), { filter: "blur(" + BLUR_MID + "px)" }),
        Object.assign(geomKf(F), { filter: "blur(0px)" })
      ], opts);
      cloneIn._veil.animate([{ opacity: VEIL_MID }, { opacity: 0 }], opts);
      cloneBack.animate([
        Object.assign(geomKf(B), { filter: "blur(" + BLUR_BACK + "px)" }),
        Object.assign(geomKf(M), { filter: "blur(" + BLUR_MID + "px)" })
      ], opts);
      cloneBack._veil.animate([{ opacity: VEIL_BACK }, { opacity: VEIL_MID }], opts);
      var EXIT = { l: F.l + (F.l - M.l) * 0.9, t: F.t + (F.t - M.t) * 0.9, w: F.w * 1.06, h: F.h * 1.06 };
      var ENTRY = { l: B.l + (B.l - M.l) * 0.9, t: B.t + (B.t - M.t) * 0.9, w: B.w * 0.9, h: B.h * 0.9 };
      cloneOut.animate([
        Object.assign(geomKf(F), { opacity: "1", filter: "blur(0px)" }),
        Object.assign(geomKf(lerpSlot(F, EXIT, 0.45)), { opacity: "0.55", offset: 0.45 }),
        Object.assign(geomKf(EXIT), { opacity: "0", filter: "blur(0px)" })
      ], opts);
      cloneNew.animate([
        Object.assign(geomKf(ENTRY), { opacity: "0", filter: "blur(" + BLUR_BACK + "px)" }),
        Object.assign(geomKf(lerpSlot(ENTRY, B, 0.4)), { opacity: "0.4", offset: 0.4 }),
        Object.assign(geomKf(B), { opacity: "1", filter: "blur(" + BLUR_BACK + "px)" })
      ], opts);
      cloneNew._veil.animate([{ opacity: VEIL_BACK }, { opacity: VEIL_BACK }], opts);
      setTimeout(function () {
        setUrl(cfg.front, uM); setUrl(cfg.mid, uB); setUrl(cfg.back, uF);
        cfg.front.style.visibility = "";
        cfg.mid.style.visibility = "";
        cfg.back.style.visibility = "";
        cloneIn.remove(); cloneBack.remove(); cloneOut.remove(); cloneNew.remove();
        done();
      }, DUR + 60);
    }

    function armFill(scope) {
      var track = null, fill = null;
      Array.prototype.forEach.call(scope.querySelectorAll(TXT), function (el) {
        var cs = getComputedStyle(el);
        if (!track && cs.backgroundColor === "rgb(233, 233, 247)" && el.offsetHeight <= 16) track = el;
        if (!fill && cs.backgroundColor === "rgb(82, 5, 231)" && el.offsetHeight <= 16) fill = el;
      });
      if (!track || !fill) return null;
      var host = track.parentElement === fill.parentElement ? track : track;
      host.style.position = "relative";
      host.appendChild(fill);
      fill.style.left = ""; fill.style.top = ""; fill.style.width = ""; fill.style.height = "";
      fill.classList.add("km-hero-fill");
      return fill;
    }

    function armHover(cfg, state) {
      var els = [cfg.front, cfg.mid, cfg.back];
      els.forEach(function (el) { el.style.transition = "transform .6s cubic-bezier(.22,.61,.36,1)"; });
      var factors = [[10, 8], [3, 2], [-6, -5]];
      cfg.container.addEventListener("mousemove", function (e) {
        if (state.swapping || Date.now() - (state.dotyk || 0) < 1200) return; /* po dotknięciu przeglądarka dosyła sztuczny ruch myszy */
        var r = cfg.container.getBoundingClientRect();
        var nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
        var ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
        els.forEach(function (el, i) {
          el.style.transform = "translate(" + (nx * factors[i][0]).toFixed(1) + "px," + (ny * factors[i][1]).toFixed(1) + "px)" +
            (i === 0 ? " rotate(" + (nx * 0.8).toFixed(2) + "deg)" : "");
        });
        state.hovered = true;
        if (state.fill) state.fill.style.animationPlayState = "paused";
      });
      cfg.container.addEventListener("mouseleave", function () {
        state.hovered = false;
        els.forEach(function (el) { el.style.transform = ""; });
        if (state.fill) state.fill.style.animationPlayState = "";
      });
      /* dotyk: przytrzymanie palca zatrzymuje talię, puszczenie ją wznawia */
      cfg.container.addEventListener("pointerdown", function (e) {
        if (e.pointerType === "mouse") return;
        state.dotyk = Date.now(); state.hovered = true;
        if (state.fill) state.fill.style.animationPlayState = "paused";
      });
      ["pointerup", "pointercancel"].forEach(function (n) {
        cfg.container.addEventListener(n, function (e) {
          if (e.pointerType === "mouse") return;
          state.dotyk = Date.now(); state.hovered = false;
          if (state.fill) state.fill.style.animationPlayState = "";
        });
      });
    }

    function runDeck(cfg, fill) {
      var state = { hovered: false, swapping: false, fill: fill };
      armHover(cfg, state);
      var els = [cfg.front, cfg.mid, cfg.back];
      function attempt() {
        if (document.hidden || state.hovered) { setTimeout(attempt, 400); return; }
        state.swapping = true;
        deckSwap(cfg, function () {
          void els[0].offsetWidth;
          els.forEach(function (el) { el.style.transition = "transform .6s cubic-bezier(.22,.61,.36,1)"; });
          state.swapping = false;
          cycle();
        });
        els.forEach(function (el) { el.style.transition = "none"; el.style.transform = ""; });
      }
      function cycle() {
        if (fill) { fill.style.animationPlayState = ""; fill.classList.remove("is-run"); void fill.offsetWidth; fill.classList.add("is-run"); }
        setTimeout(attempt, LOAD);
      }
      cycle();
    }

    (function heroDeck() {
      var f662 = document.querySelector('[data-pencil-name="Frame 662"]');
      if (!f662) return;
      var photo = f662.firstElementChild;
      if (!photo || !/url\(/.test(photo.style.backgroundImage || "")) return;
      var container = f662.parentElement;
      var abs = Array.prototype.filter.call(container.children, function (el) {
        return el !== f662 && /url\(/.test(el.style.backgroundImage || "");
      });
      if (abs.length < 2) return;
      var backEl = abs[0], midEl = abs[1];
      if (backEl.offsetLeft < midEl.offsetLeft) { var t = backEl; backEl = midEl; midEl = t; }
      restyleLayer(backEl, VEIL_BACK, BLUR_BACK);
      restyleLayer(midEl, VEIL_MID, BLUR_MID);
      var cfg = {
        container: container, front: photo, mid: midEl, back: backEl,
        F: slotOf(photo, f662.offsetLeft, f662.offsetTop), M: slotOf(midEl), B: slotOf(backEl),
        bulgeL: 130, bulgeT: 12
      };
      runDeck(cfg, armFill(f662));
    })();

    (function reportDeck() {
      var container = document.querySelector('[data-pencil-name="animation"]');
      if (!container) return;
      var layers = Array.prototype.filter.call(container.children, function (el) {
        return /url\(/.test(el.style.backgroundImage || "");
      });
      if (layers.length < 3) return;
      layers.sort(function (a, b) { return (parseInt(a.style.zIndex, 10) || 0) - (parseInt(b.style.zIndex, 10) || 0); });
      var backEl = layers[0], midEl = layers[1], frontEl = layers[2];
      restyleLayer(backEl, VEIL_BACK, BLUR_BACK);
      restyleLayer(midEl, VEIL_MID, BLUR_MID);
      var cfg = {
        container: container, front: frontEl, mid: midEl, back: backEl,
        F: slotOf(frontEl), M: slotOf(midEl), B: slotOf(backEl),
        bulgeL: 0, bulgeT: 95
      };
      var wrap = container.parentElement;
      runDeck(cfg, armFill(wrap));
    })();
  })();


  /* Fala narysowana o jeden okres dalej w obie strony: na krawędzi kolumny nie ma wtedy końcówki kreski,
     więc łączenie z kopią obok kolumny (kmBleed) jest niewidoczne. Ścieżka to „M0 y c…” z odcinkami względnymi. */
  function kmWaveLong(d, vbW) {
    var m = /^\s*M0[ ,]([-\d.]+)\s*c\s*(.+?)\s*$/.exec(d || "");
    return m ? "M-" + vbW + " " + m[1] + "c" + m[2] + " " + m[2] + " " + m[2] : d;
  }

  /* --- 4e. „Jak wygląda współpraca?": scrollowe odsłanianie fali (miękka maska) + aktywacja ikon --- */
  (function () {
    if (isMob) return;
    var firstWave = document.querySelector('[data-pencil-name="Wave 1"]');
    if (!firstWave) return;
    var section = firstWave.parentElement;
    var waves = Array.prototype.filter.call(section.children, function (el) {
      return /^Wave/.test(el.getAttribute("data-pencil-name") || "");
    });
    if (!waves.length) return;
    var cols = [];
    var content = section.querySelector('[data-pencil-name="Frame 661"]');
    if (content) {
      var grid = null;
      Array.prototype.forEach.call(content.children, function (el) {
        if (!grid && el.children.length >= 4 && el.offsetHeight > 250) grid = el;
      });
      if (grid) cols = Array.prototype.slice.call(grid.children, 0, 4);
    }
    var rings = section.querySelectorAll('[data-pencil-name="Icon Ring"]');

    var wrap = document.createElement("div");
    wrap.className = "km-wave-wrap";
    wrap.style.cssText = "position:absolute;left:0;top:0;right:0;bottom:0;pointer-events:none;z-index:0;-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat;";
    section.insertBefore(wrap, waves[0]);
    waves.forEach(function (w) {
      wrap.appendChild(w);
      var vbW = +(w.getAttribute("viewBox") || "").split(/[ ,]+/)[2];
      if (vbW) Array.prototype.forEach.call(w.querySelectorAll("path"), function (pt) { pt.setAttribute("d", kmWaveLong(pt.getAttribute("d"), vbW)); });
    });
    if (getComputedStyle(section).position === "static") section.style.position = "relative";

    var DIM = [1, 1, 0.8, 0.65];
    var CENTERS = [275, 585, 895, 1205];
    var W0 = 179, W1 = 1620, FEATHER = 170;
    var RAMPS = {
      outer: [0, 0, 0.05, 0.25],
      r673: [0, 0, 0.30, 0.50],
      r674: [0, 0.25, 0.35, 0.80],
      dot: [0, 0, 0.25, 0.90],
      icon: [0.75, 1, 1, 1]
    };
    var ringLayers = Array.prototype.map.call(rings, function (ring) {
      ring.style.outline = "3px solid rgba(255,255,255,0)";
      ring.style.outlineOffset = "-1.5px";
      var f673 = ring.querySelector('[data-pencil-name="Frame 673"]');
      var f674 = ring.querySelector('[data-pencil-name="Frame 674"]');
      if (f673) f673.style.border = "3px solid rgba(255,255,255,0)";
      if (f674) f674.style.border = "3px solid rgba(255,255,255,0)";
      return {
        outer: ring,
        r673: ring.querySelector('[data-pencil-name="Frame 673"]'),
        r674: ring.querySelector('[data-pencil-name="Frame 674"]'),
        dot: ring.querySelector('[data-pencil-name="Frame 672"]'),
        icon: ring.querySelector("svg"),
        glyphs: ring.querySelectorAll("svg path, svg circle, svg rect, svg line, svg polyline")
      };
    });
    function rampVal(r, s) { var i = Math.min(2, Math.floor(s)); var f = s - i; return r[i] + (r[i + 1] - r[i]) * f; }
    function whiteA(a) { return "rgba(255,255,255," + a.toFixed(3) + ")"; }
    function iconColor(s) {
      var t = Math.max(0, Math.min(1, s - 2));
      var r = Math.round(255 + (29 - 255) * t), g = Math.round(255 - 255 * t), b = Math.round(255 + (85 - 255) * t);
      return "rgb(" + r + "," + g + "," + b + ")";
    }
    function ease(t) { return t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t); }
    /* prawa kopia fal obok kolumny (buduje ją kmBleed): fala odsłania się dalej, aż do krawędzi okna */
    var sideR = null;
    function sideGap() {
      if (!sideR || !sideR.isConnected) sideR = document.querySelector(".km-wave-r");
      if (!sideR || !sideR.offsetWidth) return 0;
      return Math.max(0, (sideR.parentElement.offsetWidth - section.offsetWidth) / 2);
    }
    function setProgress(p) {
      var gap = sideGap(), secW = section.offsetWidth;
      var w = W0 + (W1 + gap - W0) * p;
      var maskCss = "linear-gradient(90deg, #000 " + Math.max(0, w - FEATHER) + "px, rgba(0,0,0,0) " + w + "px)";
      wrap.style.webkitMaskImage = maskCss;
      wrap.style.maskImage = maskCss;
      if (gap) {
        var sideCss = "linear-gradient(90deg, #000 " + (w - FEATHER - secW) + "px, rgba(0,0,0,0) " + (w - secW) + "px)";
        sideR.style.webkitMaskImage = sideCss;
        sideR.style.maskImage = sideCss;
        sideR.style.visibility = w > secW ? "visible" : "hidden";
      }
      cols.forEach(function (col, i) {
        var sp = ease((w - CENTERS[i]) / 220 + 0.5);
        var base = DIM[i];
        col.style.opacity = String(base + (1 - base) * sp);
        var L = ringLayers[i];
        if (!L) return;
        var s = sp * 3;
        L.outer.style.outlineColor = whiteA(rampVal(RAMPS.outer, s));
        if (L.r673) L.r673.style.borderColor = whiteA(rampVal(RAMPS.r673, s));
        if (L.r674) L.r674.style.borderColor = whiteA(rampVal(RAMPS.r674, s));
        if (L.dot) L.dot.style.backgroundColor = whiteA(rampVal(RAMPS.dot, s));
        if (L.icon) L.icon.style.opacity = String(rampVal(RAMPS.icon, s));
        var gc = iconColor(s);
        Array.prototype.forEach.call(L.glyphs, function (g) { g.style.fill = gc; });
      });
    }
    function easeOut(t) { return 1 - Math.pow(1 - t, 4); }
    var target = 0, current = 0, rafId = null, synced = false;
    function calcTarget() {
      var r = section.getBoundingClientRect();
      var vh = window.innerHeight;
      var start = vh * 0.70, end = vh * 0.08;
      var t = (start - r.top) / (start - end);
      return Math.max(0, Math.min(1, t));
    }
    function tick() {
      current += (target - current) * 0.16;
      if (Math.abs(target - current) < 0.002) current = target;
      setProgress(current);
      rafId = current !== target ? requestAnimationFrame(tick) : null;
    }
    function sync() {
      target = calcTarget();
      if (!synced || document.hidden) {
        synced = true;
        current = target;
        setProgress(current);
        return;
      }
      if (rafId === null && target !== current) rafId = requestAnimationFrame(tick);
    }
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    window.__kmWaveSync = function () { setProgress(current); };
    setProgress(0);
    sync();
    setTimeout(sync, 800);
    window.addEventListener("load", sync);

    var ctaPanel = null;
    Array.prototype.forEach.call(section.querySelectorAll(TXT), function (el) {
      if (!ctaPanel && /^#14053333$/i.test(((el.getAttribute("style") || "").match(/background-color:\s*(#[0-9a-f]{8})/i) || [])[1] || "")) ctaPanel = el;
    });
    if (ctaPanel) { ctaPanel.classList.add("km-proc-cta"); ctaPanel.classList.add("km-metal-fx"); }
  })();

  /* --- 4e2. Mobile: aktywacja ikon procesu sprzężona ze scrollem (logika jak na desktopie) --- */
  (function () {
    if (!isMob) return;
    var firstWave = document.querySelector('[data-pencil-name="Wave 1"]');
    if (!firstWave) return;
    var section = firstWave.parentElement;
    var rings = section.querySelectorAll('[data-pencil-name="Icon Ring"]');
    if (!rings.length) return;
    var RAMPS = {
      outer: [0, 0, 0.05, 0.25],
      r673: [0, 0, 0.30, 0.50],
      r674: [0, 0.25, 0.35, 0.80],
      dot: [0, 0, 0.25, 0.90],
      icon: [0.75, 1, 1, 1]
    };
    var layers = Array.prototype.map.call(rings, function (ring) {
      ring.style.outline = "3px solid rgba(255,255,255,0)";
      ring.style.outlineOffset = "-1.5px";
      var f673 = ring.querySelector('[data-pencil-name="Frame 673"]');
      var f674 = ring.querySelector('[data-pencil-name="Frame 674"]');
      if (f673) f673.style.border = "3px solid rgba(255,255,255,0)";
      if (f674) f674.style.border = "3px solid rgba(255,255,255,0)";
      return {
        ring: ring,
        step: ring.parentElement,
        r673: f673,
        r674: f674,
        dot: ring.querySelector('[data-pencil-name="Frame 672"]'),
        icon: ring.querySelector("svg"),
        glyphs: ring.querySelectorAll("svg path, svg circle, svg rect, svg line, svg polyline")
      };
    });
    function rampVal(r, s) { var i = Math.min(2, Math.floor(s)); var f = s - i; return r[i] + (r[i + 1] - r[i]) * f; }
    function whiteA(a) { return "rgba(255,255,255," + a.toFixed(3) + ")"; }
    function iconColor(s) {
      var t = Math.max(0, Math.min(1, s - 2));
      var r = Math.round(255 + (29 - 255) * t), g = Math.round(255 - 255 * t), b = Math.round(255 + (85 - 255) * t);
      return "rgb(" + r + "," + g + "," + b + ")";
    }
    function ease(t) { return t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t); }
    var target = [0, 0, 0, 0], current = [0, 0, 0, 0], rafId = null, synced = false;
    function calc() {
      var vh = window.innerHeight;
      return layers.map(function (L) {
        var r = L.ring.getBoundingClientRect();
        var c = r.top + r.height / 2;
        return ease((vh * 0.60 - c) / 200 + 0.5);
      });
    }
    function apply(vals) {
      layers.forEach(function (L, i) {
        var sp = vals[i], s = sp * 3;
        L.ring.style.outlineColor = whiteA(rampVal(RAMPS.outer, s));
        if (L.r673) L.r673.style.borderColor = whiteA(rampVal(RAMPS.r673, s));
        if (L.r674) L.r674.style.borderColor = whiteA(rampVal(RAMPS.r674, s));
        if (L.dot) L.dot.style.backgroundColor = whiteA(rampVal(RAMPS.dot, s));
        if (L.icon) L.icon.style.opacity = String(rampVal(RAMPS.icon, s));
        var gc = iconColor(s);
        Array.prototype.forEach.call(L.glyphs, function (g) { g.style.fill = gc; });
        if (L.step) L.step.style.opacity = String(0.65 + 0.35 * sp);
      });
    }
    function tick() {
      var done = true;
      current = current.map(function (c, i) {
        var n = c + (target[i] - c) * 0.16;
        if (Math.abs(target[i] - n) < 0.002) n = target[i]; else done = false;
        return n;
      });
      apply(current);
      rafId = done ? null : requestAnimationFrame(tick);
    }
    function sync() {
      target = calc();
      if (!synced || document.hidden) {
        synced = true;
        current = target.slice();
        apply(current);
        return;
      }
      if (rafId === null) rafId = requestAnimationFrame(tick);
    }
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    apply([0, 0, 0, 0]);
    sync();
    setTimeout(sync, 800);
    window.addEventListener("load", sync);
  })();

  /* --- 4ef. Opinie: pełny zestaw 7 referencji + awatary z inicjałami --- */
  (function () {
    var OPS = [
      { q: "Współpraca z Krzyśkiem to comiesięczna oszczędność na designie i wdrożeniach, a także gwarancja zawsze trafionych decyzji UX-owych. Krzysiek nie przytakuje — konfrontuje się z nami, pozostając partnerem w dyskusji, i przenosi doświadczenie z różnych branż na nasz produkt.", name: "Jarek Piotrowski", role: "Product Manager @Traffit" },
      { q: "Kris has been a long-term partner at OLX. He delivered high-quality research work for multiple teams, on a range of topics, and collaborated well with our research and product teams. I'd recommend him, especially if you're looking for someone who gets up to speed quickly, and delivers results quick.", name: "Hailey Griffiths", role: "Product Research Manager @OLX" },
      { q: "Krzysztof wraz ze swoją agencją zbadał dla nas 7 koncepcji projektowych w 2 tygodnie. Rekomendacje były złotym środkiem między trendami na rynku światowym a regulacjami prawnymi nałożonymi na e-commerce z branży farmaceutycznej.", name: "Michał Bączek", role: "UX/UI Department Manager @Apteka Gemini" },
      { q: "Pod przewodnictwem Krzysztofa Miotka zespół Quale UX zadbał nie tylko o metodologiczną poprawność badań, ale również o efektywną komunikację z interesariuszami, w tym naszym partnerem biznesowym, firmą Uniqa. Z pełnym przekonaniem polecamy współpracę z agencją Quale UX oraz Krzysztofem jako kierownikiem badań.", name: "Karolina Kozłowska", role: "Menedżer Wydziału Centrum Klienta @mBank" },
      { q: "Naszym największym wyzwaniem w Kosmopedii było zwiększenie użyteczności aplikacji przy ograniczeniach technologicznych. Badania w pełni nadzorował Krzysztof — w szybkim tempie mieliśmy wyniki testów i rekomendacje. Quale na każdym etapie szukało kompromisu między użytecznością, potrzebami użytkowniczek i technologią, dzięki czemu dostarczyło projekt, z którego jesteśmy dumne.", name: "Justyna Żerańska", role: "Dyrektorka Generalna @Polski Związek Przemysłu Kosmetycznego" },
      { q: "Krzysztof pomógł nam zaplanować cały proces badawczy dla naszego produktu AI. Dzięki temu wyniki nie były zbiorem luźnych obserwacji, tylko materiałem, na którym mogliśmy realnie oprzeć decyzje produktowe i pozycjonowanie marki. Polecam każdemu produktowi AI, który potrzebuje profesjonalizmu badawczego bez zwalniania tempa pracy zespołu.", name: "Jan Wyrwiński", role: "CEO @PilotGo" },
      { q: "Zespół Quale UX pod kierownictwem Krzysztofa Miotka przeprowadził kompleksowy proces badawczy, którego celem było zmniejszenie wskaźnika nietrafności i porzuceń formularzy w ekosystemie ERGO Hestii. Na moderowanych przez Krzysztofa warsztatach wypracowaliśmy konkretne usprawnienia formularzy oraz koncepcję asystenta AI odciążającego obsługę i likwidację szkód.", name: "Sylwia Polańska", role: "@ERGO Hestia" }
    ];
    /* opinie organizatorów konferencji – na stronie wystąpień idą przed opiniami klientów */
    var OPS_SCENA = [
      { q: "Krzysztof to charyzmatyczny prelegent, który potrafi nawiązać natychmiastowy kontakt z publicznością. Jest ekspertem w obszarach UX i marketingu. Jego wystąpienia są wciągające i pełne humoru. Krzysztof przedstawia praktyczne przykłady i śledzi najnowsze trendy, dzięki czemu jego prelekcje gwarantują dostarczenie wartości dla uczestników konferencji, co nie raz udowodnił podczas konferencji Infoshare, zapełniając salę po brzegi.", m: ["potrafi nawiązać natychmiastowy kontakt z publicznością","zapełniając salę po brzegi"], name: "Patrycja Zacharzewska", role: "Head of Event Operations @Infoshare" },
      { q: "Krzysztof był jednym z prelegentów naszej konferencji imPULS’26. To, co szczególnie cenię w jego wystąpieniu, to umiejętność mówienia o badaniach i strategiach biznesowych w sposób merytoryczny, ale z dużą dawką humoru. Utrzymał uwagę uczestników do ostatniej minuty, a bardzo dobre opinie, które zbieraliśmy po konferencji, tylko potwierdziły, że był to świetny wybór. Z perspektywy organizatora bardzo dobrze oceniam naszą współpracę i z przyjemnością zaproszę Krzysztofa na kolejne wydarzenia. Zdecydowanie polecam!", m: ["Utrzymał uwagę uczestników do ostatniej minuty","z przyjemnością zaproszę Krzysztofa na kolejne wydarzenia"], name: "Marta Turek", role: "Kierownik Zespołu Komunikacji @Bank BPS, organizator imPULS’26" },
      { q: "Miałem przyjemność obserwować wystąpienie Krzysztofa na konferencji IT „Beyond Code”, w której obaj braliśmy udział jako prelegenci. Było to jedno z tych wystąpień, które zostają w pamięci na długo. Krzysztof łączy w sobie ogromną wiedzę merytoryczną, świetne umiejętności storytellingowe i autentyczne poczucie humoru, które sprawiają, że jego prezentacje są nie tylko wartościowe, ale i angażujące.", m: ["jedno z tych wystąpień, które zostają w pamięci na długo"], name: "Bartek Olejniczak", role: "Prelegent @Beyond Code, trener biznesu i podcaster" },
      { q: "Miałam przyjemność współpracować z Krzysztofem przy okazji realizacji bootcampu sprintED, organizowanego przez INCO Polska. Z chęcią podzielił się swoim doświadczeniem, wiedzą i umiejętnościami. W profesjonalny i przyjazny sposób przekazał zaplanowany materiał, a jego prezentacja została przez uczestników_czki bootcampu oceniona bardzo pozytywnie. Serdecznie polecam współpracę z Krzysztofem!", m: ["jego prezentacja została przez uczestników_czki bootcampu oceniona bardzo pozytywnie"], name: "Paulina Ołtusek", role: "Senior PM @INCO Polska, bootcamp sprintED" },
      { q: "Serdecznie polecam współpracę z Krzysztofem! Mieliśmy przyjemność gościć go na scenie podczas semKRK#24 BIG w Krakowie w czerwcu 2026 roku. Krzysiek przygotował świetną prezentację, która spotkała się z bardzo pozytywnym odbiorem uczestników. Całą współpracę oceniam na 5+.", m: ["świetną prezentację, która spotkała się z bardzo pozytywnym odbiorem uczestników","Całą współpracę oceniam na 5+."], name: "Kamil Leśniak", role: "Event & Marketing Manager @DevaGroup, organizator semKRK/semWAW" }
    ];
    /* na stronie wystąpień tylko opinie o wystąpieniach, bez opinii biznesowych */
    if (/wystapienia-i-szkolenia/.test(location.pathname)) OPS = OPS_SCENA;
    var strona = location.pathname.split("/").pop().replace(/\.html$/, "");
    /* na stronie każdej usługi najpierw opinie o tej usłudze (strategia: decyzje, partnerstwo, warsztaty); reszta w stałej kolejności */
    var pierwsze = {
      "strategia-w-biznesie": ["Jan Wyrwiński", "Jarek Piotrowski", "Sylwia Polańska"],
      "badania-ux": ["Michał Bączek", "Karolina Kozłowska"],
      "segmentacja-klientow": ["Hailey Griffiths", "Jan Wyrwiński"],
      "audyt-ux": ["Sylwia Polańska", "Justyna Żerańska"],
      "dyrektor-ux": ["Jarek Piotrowski", "Karolina Kozłowska"],
      "konsultacje-i-mentoring": ["Jan Wyrwiński", "Jarek Piotrowski"],
      "wystapienia-i-szkolenia": ["Kamil Leśniak", "Marta Turek", "Bartek Olejniczak", "Paulina Ołtusek"]
    }[strona];
    if (pierwsze) {
      OPS = pierwsze.map(function (n) { return OPS.filter(function (o) { return o.name === n; })[0]; }).filter(Boolean)
        .concat(OPS.filter(function (o) { return pierwsze.indexOf(o.name) < 0; }));
    }
    /* na stronie każdej usługi pogrubione 1–2 najważniejsze fragmenty każdej opinii, dobrane do tej usługi
       (segmentacja: segmenty i decyzje, audyt: wyniki i wdrożenia, dyrektor UX: stała współpraca i oszczędności).
       Fragment to dosłowny wycinek cytatu, treść opinii bez zmian. Na wystąpieniach fragmenty stoją w OPS_SCENA (m). */
    var MOCNE = {
      "strategia-w-biznesie": {
        "Jan Wyrwiński": ["mogliśmy realnie oprzeć decyzje produktowe i pozycjonowanie marki"],
        "Jarek Piotrowski": ["gwarancja zawsze trafionych decyzji UX-owych", "Krzysiek nie przytakuje"],
        "Sylwia Polańska": ["wypracowaliśmy konkretne usprawnienia formularzy oraz koncepcję asystenta AI"],
        "Hailey Griffiths": ["Kris has been a long-term partner at OLX"],
        "Michał Bączek": ["złotym środkiem między trendami na rynku światowym a regulacjami prawnymi"],
        "Karolina Kozłowska": ["efektywną komunikację z interesariuszami, w tym naszym partnerem biznesowym"],
        "Justyna Żerańska": ["szukało kompromisu między użytecznością, potrzebami użytkowniczek i technologią"]
      },
      "badania-ux": {
        "Michał Bączek": ["zbadał dla nas 7 koncepcji projektowych w 2 tygodnie"],
        "Karolina Kozłowska": ["metodologiczną poprawność badań", "efektywną komunikację z interesariuszami"],
        "Jarek Piotrowski": ["gwarancja zawsze trafionych decyzji UX-owych", "przenosi doświadczenie z różnych branż na nasz produkt"],
        "Hailey Griffiths": ["delivered high-quality research work for multiple teams"],
        "Justyna Żerańska": ["w szybkim tempie mieliśmy wyniki testów i rekomendacje"],
        "Jan Wyrwiński": ["wyniki nie były zbiorem luźnych obserwacji", "realnie oprzeć decyzje produktowe"],
        "Sylwia Polańska": ["zmniejszenie wskaźnika nietrafności i porzuceń formularzy"]
      },
      "segmentacja-klientow": {
        "Hailey Griffiths": ["delivered high-quality research work for multiple teams"],
        "Jan Wyrwiński": ["mogliśmy realnie oprzeć decyzje produktowe i pozycjonowanie marki"],
        "Jarek Piotrowski": ["gwarancja zawsze trafionych decyzji UX-owych"],
        "Michał Bączek": ["Rekomendacje były złotym środkiem"],
        "Karolina Kozłowska": ["efektywną komunikację z interesariuszami"],
        "Justyna Żerańska": ["potrzebami użytkowniczek"],
        "Sylwia Polańska": ["Na moderowanych przez Krzysztofa warsztatach"]
      },
      "audyt-ux": {
        "Sylwia Polańska": ["zmniejszenie wskaźnika nietrafności i porzuceń formularzy", "konkretne usprawnienia formularzy"],
        "Justyna Żerańska": ["w szybkim tempie mieliśmy wyniki testów i rekomendacje", "dostarczyło projekt, z którego jesteśmy dumne"],
        "Jarek Piotrowski": ["comiesięczna oszczędność na designie i wdrożeniach"],
        "Hailey Griffiths": ["gets up to speed quickly, and delivers results quick"],
        "Michał Bączek": ["Rekomendacje były złotym środkiem"],
        "Karolina Kozłowska": ["metodologiczną poprawność badań"],
        "Jan Wyrwiński": ["wyniki nie były zbiorem luźnych obserwacji"]
      },
      "dyrektor-ux": {
        "Jarek Piotrowski": ["comiesięczna oszczędność na designie i wdrożeniach", "gwarancja zawsze trafionych decyzji UX-owych"],
        "Karolina Kozłowska": ["Pod przewodnictwem Krzysztofa Miotka", "efektywną komunikację z interesariuszami"],
        "Hailey Griffiths": ["Kris has been a long-term partner at OLX"],
        "Michał Bączek": ["złotym środkiem między trendami na rynku światowym a regulacjami prawnymi"],
        "Justyna Żerańska": ["Badania w pełni nadzorował Krzysztof"],
        "Jan Wyrwiński": ["profesjonalizmu badawczego bez zwalniania tempa pracy zespołu"],
        "Sylwia Polańska": ["koncepcję asystenta AI odciążającego obsługę i likwidację szkód"]
      },
      "konsultacje-i-mentoring": {
        "Jan Wyrwiński": ["Krzysztof pomógł nam zaplanować cały proces badawczy"],
        "Jarek Piotrowski": ["Krzysiek nie przytakuje — konfrontuje się z nami", "przenosi doświadczenie z różnych branż na nasz produkt"],
        "Hailey Griffiths": ["gets up to speed quickly"],
        "Michał Bączek": ["Rekomendacje były złotym środkiem"],
        "Karolina Kozłowska": ["metodologiczną poprawność badań"],
        "Justyna Żerańska": ["Badania w pełni nadzorował Krzysztof"],
        "Sylwia Polańska": ["Na moderowanych przez Krzysztofa warsztatach"]
      }
    }[strona];
    if (MOCNE) OPS.forEach(function (o) { if (MOCNE[o.name]) o.m = MOCNE[o.name]; });
    var head = null;
    document.querySelectorAll(TXT).forEach(function (el) {
      if (!head && el.children.length === 0 && /^(Co mówią klienci|Opinie po wystąpieniach)$/.test((el.textContent || "").trim())) head = el;
    });
    if (!head) return;
    var scope = head.parentElement;
    var f663 = scope && scope.querySelector('[data-pencil-name="Frame 663"]');
    if (!f663 || !f663.children.length) return;
    /* karty budowane od zera w układzie ze strony głównej — jednolicie na każdej stronie,
       bo taśma 4f zakłada card > kolumna > [cytat, Frame 722] */
    f663.innerHTML = "";
    f663.style.flexDirection = "row";
    f663.style.width = "100%";
    f663.style.gap = "80px";
    OPS.forEach(function (op) {
      var card = document.createElement("div");
      card.style.cssText = "align-items:flex-start;box-sizing:border-box;display:flex;flex-direction:row;flex:1 1 0;gap:20px;height:fit-content;justify-content:flex-start";
      var col = document.createElement("div");
      col.style.cssText = "align-items:flex-start;box-sizing:border-box;display:flex;flex-direction:column;flex:1 1 0;gap:20px;height:fit-content;justify-content:flex-start";
      var q = document.createElement("div");
      q.style.cssText = "box-sizing:border-box;color:#63637C;font-family:Inter,system-ui,sans-serif;font-size:20px;font-style:italic;font-weight:400;letter-spacing:0px;line-height:30px;text-align:left;width:100%";
      /* op.m = najmocniejsze fragmenty opinii, pogrubione; treść cytatu bez zmian (fragmenty w kolejności z tekstu) */
      var reszta = "„" + op.q + "”";
      (op.m || []).slice().sort(function (a, b) { return reszta.indexOf(a) - reszta.indexOf(b); }).forEach(function (z) {
        var i = reszta.indexOf(z);
        if (i < 0) return;
        q.appendChild(document.createTextNode(reszta.slice(0, i)));
        var b = document.createElement("strong");
        b.style.cssText = "font-weight:600;color:#15172C";
        b.textContent = z;
        q.appendChild(b);
        reszta = reszta.slice(i + z.length);
      });
      q.appendChild(document.createTextNode(reszta));
      var au = document.createElement("div");
      au.setAttribute("data-pencil-name", "Frame 722");
      au.style.cssText = "align-items:flex-start;box-sizing:border-box;display:flex;flex-direction:row;flex-shrink:0;gap:20px;height:fit-content;justify-content:flex-start;width:100%";
      var av = document.createElement("div");
      av.style.cssText = "background-color:#E7E1FA;box-sizing:border-box;flex-shrink:0;height:80px;width:80px;display:flex;align-items:center;justify-content:center;font-family:'Geist Mono',system-ui,sans-serif;font-size:24px;color:#5205E7;letter-spacing:1px";
      av.textContent = op.name.split(/\s+/).map(function (w) { return w.charAt(0); }).slice(0, 2).join("");
      var nm = document.createElement("div");
      nm.style.cssText = "box-sizing:border-box;color:#15172C;flex:1 1 0;font-family:'Geist Mono',system-ui,sans-serif;font-size:15px;font-style:normal;font-weight:400;letter-spacing:0px;line-height:24px;text-align:left";
      nm.appendChild(document.createTextNode(op.name + " ·"));
      nm.appendChild(document.createElement("br"));
      nm.appendChild(document.createTextNode(op.role));
      au.appendChild(av);
      au.appendChild(nm);
      col.appendChild(q);
      col.appendChild(au);
      card.appendChild(col);
      f663.appendChild(card);
    });
  })();

  /* --- 4f. Opinie: pozioma taśma (prawo→lewo, hover pauza);
         na mobile karuzela palcem: karta prawie na całą szerokość,
         wyrównana do nagłówka, z prawej wystaje brzeg następnej --- */
  (function () {
    var head = null;
    document.querySelectorAll(TXT).forEach(function (el) {
      if (!head && el.children.length === 0 && /^(Co mówią klienci|Opinie po wystąpieniach)$/.test((el.textContent || "").trim())) head = el;
    });
    if (!head) return;
    var scope = head.parentElement;
    var f663 = scope && scope.querySelector('[data-pencil-name="Frame 663"]');
    if (!f663) return;
    var cards = Array.prototype.slice.call(f663.children);
    if (!cards.length) return;
    if (isMob) {
      var padR = parseFloat(getComputedStyle(scope).paddingRight) || 0;
      var padL = parseFloat(getComputedStyle(scope).paddingLeft) || 0;
      var MW = f663.parentNode.offsetWidth || (scope.offsetWidth - padL - padR);
      var PEEK = 44, MGAP = 20;
      var MCW = Math.round(MW - PEEK);
      var sc = document.createElement("div");
      sc.className = "km-op-scroll";
      /* przewijanie do prawej krawędzi ekranu, żeby następna karta wychodziła spod brzegu */
      sc.style.cssText = "display:flex;gap:" + MGAP + "px;align-items:stretch;overflow-x:auto;overflow-y:hidden;" +
        "scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;scrollbar-width:none;overscroll-behavior-x:contain;" +
        "box-sizing:border-box;width:" + (MW + padR) + "px;max-width:none;margin-right:-" + padR + "px;padding-right:" + padR + "px;";
      f663.parentNode.insertBefore(sc, f663);
      cards.forEach(function (c) {
        c.style.flex = "0 0 " + MCW + "px";
        c.style.width = MCW + "px";
        c.style.height = "auto";
        c.style.scrollSnapAlign = "start";
        var col = c.firstElementChild;
        if (col) col.style.height = "100%";
        var q = col && col.firstElementChild;
        if (q) { q.style.fontSize = "18px"; q.style.lineHeight = "28px"; }
        /* autorzy w jednej linii na dole kart */
        var author = c.querySelector('[data-pencil-name="Frame 722"]');
        if (author) author.style.marginTop = "auto";
        sc.appendChild(c);
      });
      /* odstęp za ostatnią kartą, żeby dała się dociągnąć do lewej */
      var tail = document.createElement("div");
      tail.style.cssText = "flex:0 0 1px;";
      sc.appendChild(tail);
      f663.remove();
      var st = document.getElementById("km-op-scroll-css");
      if (!st) {
        st = document.createElement("style");
        st.id = "km-op-scroll-css";
        st.textContent = ".km-op-scroll::-webkit-scrollbar{display:none}";
        document.head.appendChild(st);
      }
      return;
    }
    var W = f663.offsetWidth;
    var vp = document.createElement("div");
    vp.className = "km-logos-vp";
    vp.style.cssText = "overflow:hidden;width:" + W + "px;position:relative;";
    f663.parentNode.insertBefore(vp, f663);
    var track = document.createElement("div");
    track.style.cssText = "display:flex;gap:48px;align-items:stretch;width:max-content;will-change:transform;";
    vp.appendChild(track);
    var CW = isMob ? 320 : 430;
    function prepCard(c) {
      c.style.width = CW + "px";
      c.style.flexShrink = "0";
      c.style.height = "auto";
      var col = c.firstElementChild;
      if (col) { col.style.height = "100%"; }
      var author = c.querySelector('[data-pencil-name="Frame 722"]');
      if (author) author.style.marginTop = "auto";
      c.querySelectorAll(TXT).forEach(function (d) {
        var m = (d.getAttribute("style") || "").match(/width:\s*([\d.]+)px/);
        if (m && parseFloat(m[1]) > CW - 50) { d.style.width = "auto"; d.style.maxWidth = "100%"; }
        if (getComputedStyle(d).whiteSpace === "nowrap" && d.scrollWidth > CW - 50) d.style.whiteSpace = "normal";
      });
    }
    cards.forEach(function (c) { track.appendChild(c); prepCard(c); });
    if (reduced) {
      /* animacje wyłączone w systemie: pasek stoi i przewija się ręcznie; wcześniej 7 opinii ściskało się
         w wąskie kolumny i wjeżdżało na następną sekcję */
      f663.remove();
      vp.style.overflowX = "auto";
      vp.style.scrollbarWidth = "thin";
      vp.style.paddingBottom = "16px";
      vp.tabIndex = 0;
      vp.setAttribute("role", "region");
      vp.setAttribute("aria-label", "Opinie klientów");
      return;
    }
    cards.forEach(function (c) {
      var k = c.cloneNode(true);
      k.style.flexShrink = "0";
      track.appendChild(k);
    });
    f663.remove();
    var pos = 0, hovered = false, down = false, pauseUntil = 0, last = performance.now(), SPEED = 26;
    function wrapPos() {
      var half = track.scrollWidth / 2 + 24;
      if (-pos >= half) pos += half;
      if (pos > 0) pos -= half;
    }
    function paint() { track.style.transform = "translateX(" + pos + "px)"; }
    function frame(now) {
      var dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      if (!hovered && !down && now > pauseUntil) {
        pos -= SPEED * dt;
        wrapPos();
        paint();
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
    kmStop(vp, function (s) { hovered = s; });
    /* przesuwanie taśmy palcem/myszą; w trakcie (i chwilę po) taśma stoi */
    vp.style.touchAction = "pan-y";
    vp.style.cursor = "grab";
    var dragX = 0, dragPos = 0;
    function zoom9f() { return parseFloat(document.body.style.zoom) || 1; }
    vp.addEventListener("pointerdown", function (e) {
      down = true;
      dragX = e.clientX;
      dragPos = pos;
      vp.style.cursor = "grabbing";
      if (e.pointerType === "mouse") e.preventDefault();
      try { vp.setPointerCapture(e.pointerId); } catch (err) {}
    });
    vp.addEventListener("pointermove", function (e) {
      if (!down) return;
      pos = dragPos + (e.clientX - dragX) / zoom9f();
      wrapPos();
      paint();
    });
    function dragEnd() {
      if (!down) return;
      down = false;
      vp.style.cursor = "grab";
      pauseUntil = performance.now() + 4000;
    }
    vp.addEventListener("pointerup", dragEnd);
    vp.addEventListener("pointercancel", dragEnd);
  })();

  /* --- 4g. Tooltip przy kursorze na „Pobierz Demo Raportu" --- */
  (function () {
    if (isMob) return;
    var btns = [];
    document.querySelectorAll(TXT).forEach(function (el) {
      if (el.children.length !== 0 || !/^pobierz demo raportu$/i.test((el.textContent || "").trim())) return;
      var b = el;
      for (var i = 0; i < 4 && b; i++) {
        if (/background-color/.test(b.getAttribute("style") || "")) { btns.push(b); return; }
        b = b.parentElement;
      }
    });
    if (!btns.length) return;
    btns.forEach(function (b) { b.classList.add("km-btn-fx"); });
    var tip = document.createElement("div");
    tip.className = "km-dl-tip";
    tip.textContent = "Wyślę raport na Twój e-mail";
    document.body.appendChild(tip);
    function zoom() { return parseFloat(document.body.style.zoom) || 1; }
    btns.forEach(function (b) {
      b.addEventListener("mousemove", function (e) {
        var z = zoom();
        tip.style.left = (e.clientX / z) + "px";
        tip.style.top = (e.clientY / z - 34) + "px";
        tip.classList.add("is-on");
      });
      b.addEventListener("mouseleave", function () { tip.classList.remove("is-on"); });
    });
  })();

  /* --- 4h. Newsletter: działający input + zapis --- */
  (function () {
    document.querySelectorAll(TXT).forEach(function (el) {
      if (el.children.length !== 0 || (el.textContent || "").trim() !== "Wpisz swój adres e-mail") return;
      var box = el.parentElement;
      var input = document.createElement("input");
      input.type = "email";
      input.placeholder = "Wpisz swój adres e-mail";
      input.className = "km-nl-input";
      el.replaceWith(input);
      box.style.cursor = "text";
      box.addEventListener("click", function () { input.focus(); });
      var row = box.parentElement;
      var btn = Array.prototype.find.call(row.children, function (c) { return /zapisz się/i.test(c.textContent || ""); });
      /* Zapis idzie do formularza Sendera „Newsletter – krzysztofmiotk.pl” (id dNxDMm),
         który dopisuje do grupy o tej samej nazwie, bez double opt-in. */
      var SENDER_SUBSCRIBE = "https://stats.sender.net/forms/dNxDMm/subscribe";
      var errEl = null;
      function errMsg(text) {
        if (!errEl) {
          errEl = document.createElement("div");
          errEl.className = "km-nl-err";
          errEl.setAttribute("role", "alert");
          errEl.style.cssText = "width:100%;margin-top:8px;font:400 14px/1.4 Inter,system-ui,sans-serif;color:#C2185B;";
          row.parentNode.insertBefore(errEl, row.nextSibling);
        }
        errEl.textContent = text;
      }
      function okMsg() {
        if (errEl) errEl.textContent = "";
        row.style.transition = "opacity .3s ease";
        row.style.opacity = "0";
        setTimeout(function () {
          row.innerHTML = '<div class="km-nl-ok">Dzięki! Jesteś na liście ✨</div>';
          row.style.opacity = "1";
        }, 300);
      }
      var sending = false;
      function submit() {
        var v = input.value.trim();
        if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) {
          input.classList.add("is-bad");
          input.focus();
          setTimeout(function () { input.classList.remove("is-bad"); }, 1200);
          return;
        }
        if (sending) return;
        sending = true;
        fetch(SENDER_SUBSCRIBE, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: v, site_visit: false, url: location.href })
        })
          .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, j: j }; }); })
          .then(function (res) {
            sending = false;
            if (res.ok && res.j && res.j.success) { if (window.kmTrack) window.kmTrack("newsletter_signup"); okMsg(); }
            else if (res.j && res.j.type === "validation") {
              input.classList.add("is-bad");
              errMsg("Ten adres e-mail wygląda na niepoprawny. Sprawdź go i spróbuj jeszcze raz.");
            } else errMsg("Nie udało się zapisać. Spróbuj ponownie za chwilę albo napisz do mnie przez formularz kontaktowy.");
          })
          .catch(function () { sending = false; errMsg("Nie udało się zapisać. Sprawdź połączenie i spróbuj ponownie."); });
      }
      if (btn) btn.addEventListener("click", submit);
      input.addEventListener("keydown", function (e) { if (e.key === "Enter") submit(); });
    });
  })();

  /* --- 4i. Historie klientów: karuzela case study + gradientowe przejęcie sekcji --- */
  (function () {
    var head = null;
    document.querySelectorAll(TXT).forEach(function (el) {
      if (!head && el.children.length === 0 && (el.textContent || "").trim() === "Kilka historii moich klientów") head = el;
    });
    if (!head) return;
    var sec = head.parentElement, secBg = null;
    while (sec) {
      var st = sec.getAttribute("style") || "";
      var minW = isMob ? 400 : 1400;
      if (/background-color/.test(st) && sec.offsetWidth >= minW) { secBg = sec; break; }
      if (sec.offsetWidth >= minW && !secBg) secBg = sec;
      sec = sec.parentElement;
    }
    sec = secBg;
    if (!sec) return;
    var title = null, desc = null, tag = null, paras = [];
    sec.querySelectorAll(TXT).forEach(function (el) {
      var t = (el.textContent || "").trim();
      if (t.indexOf("7 KONCEPCJI") === 0 && !el.querySelector("div")) title = el;
      if (!desc && el.children.length === 0 && /Badania RITE/.test(t)) desc = el;
      if (!tag && el.children.length === 0 && (t.indexOf("CASE /") === 0 || /\/ CASE STUDY$/.test(t))) tag = el;
      if (el.children.length === 0 && /Dlatego nie dostarczam raportów/.test(t)) paras.push(el);
    });
    /* na stronach usług karta startowa to inny case (OLX, marka premium) — wyznacz title/desc z panelu gradientowego */
    if (tag && (!title || !desc)) {
      var lp2 = tag.parentElement;
      while (lp2 && lp2 !== sec && !/linear-gradient/.test(lp2.getAttribute("style") || "")) lp2 = lp2.parentElement;
      if (lp2 && lp2 !== sec) {
        var best = null, bestSz = 0;
        lp2.querySelectorAll(TXT).forEach(function (el) {
          if (el === tag || el.querySelector("div")) return;
          var t = (el.textContent || "").trim();
          if (!t) return;
          var sz = parseFloat(getComputedStyle(el).fontSize) || 0;
          if (sz > bestSz) { best = el; bestSz = sz; }
        });
        if (!title && best && bestSz >= 28) title = best;
        if (!desc && title) {
          lp2.querySelectorAll(TXT).forEach(function (el) {
            if (desc || el === tag || el === title || el.querySelector("div")) return;
            if (((el.textContent || "").trim()).length > 40) desc = el;
          });
        }
      }
    }
    if (!title || !desc || !tag) return;
    var leftPanel = title;
    while (leftPanel && !/linear-gradient/.test(leftPanel.getAttribute("style") || "")) leftPanel = leftPanel.parentElement;
    var cardRow = leftPanel ? leftPanel.parentElement : null;
    if (!cardRow) return;
    var rightPara = null, lead = null;
    paras.forEach(function (el) {
      if (cardRow.contains(el)) rightPara = el; else lead = el;
    });

    var rightPanel = Array.prototype.find.call(cardRow.children, function (el) {
      return /background-color:\s*#FFFFFF/i.test(el.getAttribute("style") || "");
    });
    /* mobile: po linearyzacji biały panel nie jest dzieckiem cardRow — znajdź go od buttona w górę */
    if (!rightPanel) {
      var phLeaf = null;
      sec.querySelectorAll("div").forEach(function (el) {
        if (!phLeaf && el.children.length === 0 && /Przeczytaj historię projektu/.test(el.textContent || "")) phLeaf = el;
      });
      if (phLeaf) {
        var wp = phLeaf.parentElement;
        while (wp && wp !== sec && !/background-color:\s*(#FFFFFF|rgb\(255,\s*255,\s*255\))/i.test(wp.getAttribute("style") || "")) wp = wp.parentElement;
        if (wp && wp !== sec) rightPanel = wp;
      }
    }
    cardRow.style.alignItems = "stretch";
    if (rightPanel) {
      rightPanel.style.height = "auto";
      rightPanel.style.justifyContent = "space-between";
      var linkWrap = null;
      rightPanel.querySelectorAll(TXT).forEach(function (el) {
        if (!linkWrap && /Przeczytaj historię projektu/.test(el.textContent || "")) {
          var w = el;
          while (w.parentElement !== rightPanel) w = w.parentElement;
          linkWrap = w;
        }
      });
      if (linkWrap) {
        linkWrap.style.alignSelf = "flex-end";
        linkWrap.style.marginTop = "auto";
      }
    }


    var state = { hover: false };
    var fill = null;
    var f701 = sec.querySelector('[data-pencil-name="Frame 701"]');
    /* pusty Frame 701 z eksportu (bez pasków i strzałek) — usuń i zsyntetyzuj pełny */
    if (f701 && !f701.querySelector('[data-pencil-name^="Case bar"]') && !f701.querySelector("svg")) {
      f701.remove();
      f701 = null;
    }
    if (!f701 && cardRow) {
      f701 = document.createElement("div");
      f701.setAttribute("data-pencil-name", "Frame 701");
      f701.style.cssText = "display:flex;flex-direction:row;align-items:center;justify-content:center;gap:24px;width:100%;padding:28px 0 0 0;";
      var mkAr = function (dir) {
        var sv = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        sv.setAttribute("viewBox", "0 0 24 24");
        sv.setAttribute("width", "26");
        sv.setAttribute("height", "26");
        sv.innerHTML = dir < 0
          ? '<path d="M19 12H5M12 19l-7-7 7-7" fill="none" stroke="#3C00AB" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
          : '<path d="M5 12h14M12 5l7 7-7 7" fill="none" stroke="#3C00AB" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>';
        return sv;
      };
      var bars733 = document.createElement("div");
      bars733.setAttribute("data-pencil-name", "Frame 733");
      bars733.style.cssText = "display:flex;flex-direction:row;gap:10px;align-items:center;";
      for (var bi = 0; bi < 3; bi++) {
        var bar1 = document.createElement("div");
        bar1.setAttribute("data-pencil-name", "Case bar " + (bi + 1));
        bar1.style.cssText = "width:72px;height:4px;";
        bars733.appendChild(bar1);
      }
      f701.appendChild(mkAr(-1));
      f701.appendChild(bars733);
      f701.appendChild(mkAr(1));
      cardRow.parentElement.insertBefore(f701, cardRow.nextSibling);
    }
    var slots = [], arrows = [];
    if (f701) {
      slots = Array.prototype.slice.call(f701.querySelectorAll('[data-pencil-name^="Case bar"]'));
      slots.forEach(function (slot) {
        slot.classList.add("km-case-slot");
        slot.style.backgroundColor = "#E9E9F7";
        slot.style.overflow = "hidden";
        slot.style.position = "relative";
      });
      if (slots.length) {
        fill = document.createElement("div");
        fill.className = "km-slot-fill";
        slots[0].appendChild(fill);
      }
      arrows = Array.prototype.filter.call(f701.children, function (el) {
        return (el.tagName || "").toLowerCase() === "svg" || (el.querySelector && el.querySelector("svg") && !el.querySelector('[data-pencil-name^="Case bar"]'));
      });
    }
    if (rightPanel) {
      rightPanel.classList.add("km-metal-fx");
      rightPanel.classList.add("km-metal-violet");
      rightPanel.style.cursor = "pointer";
      rightPanel.addEventListener("click", function () {
        var c = CASES[idx];
        if (c && c.slug) window.location.href = kmUrl("case-study.html", c.slug);
      });
    }
    kmStop(cardRow, function (s) {
      state.hover = s;
      if (fill) fill.style.animationPlayState = s ? "paused" : "";
    });

    var CASES = [
      { title: "7 KONCEPCJI\n14 DNI.", desc: "Badania RITE: szybka walidacja siedmiu koncepcji procesu. Efekty nie wymagają zmian od kilku lat.", tag: "APTEKA GEMINI / CASE STUDY", slug: "gemini-badania-rite", right: "Dlatego nie dostarczam raportów do szuflady: pokazuję, gdzie tracisz pieniądze w doświadczeniu klienta i co zrobić, żeby je odzyskać." },
      { title: "24 WYWIADY\n+ AUDYT UX.", desc: "Dlaczego klienci kupowali tańsze produkty u konkurencji? Audyt UX i wywiady z kupującymi pokazały bariery zakupu.", tag: "MARKA PREMIUM / CASE STUDY", slug: "marka-premium-meble-audyt-ux-i-badania", right: "Nowa komunikacja oparta na słowach kupujących podniosła konwersję z reklamy na kartę produktu o blisko 40%." },
      { title: "SEGMENTACJA\nBEHAWIORALNA.", desc: "Połączenie danych behawioralnych z wywiadami pogłębionymi w jedną mapę segmentów.", tag: "OLX / CASE STUDY", slug: "olx-segmentacja-klientow", right: "Segmentacja, która uporządkowała roadmapę: zespół skupił się na segmentach o największym potencjale wzrostu." }
    ];
    var idx = 0;
    var tag0 = (tag.textContent || "").trim().toUpperCase();
    CASES.forEach(function (c, ci) { if (c.tag.toUpperCase() === tag0) idx = ci; });
    if (reduced) return;
    var SLIDE = 700, EASECR = "cubic-bezier(.45,.05,.2,1)";
    function setCase(c) {
      title.innerText = c.title;
      desc.innerText = kmNbsp(c.desc);
      tag.innerText = c.tag;
      if (rightPara) rightPara.innerText = kmNbsp(c.right);
    }
    var timer = null;
    sec._kmAdvance = function (dir) { advance(dir); };
    sec._kmCardRow = cardRow;
    function advance(dir) {
      if (document.hidden || state.hover) { timer = setTimeout(function () { advance(dir); }, 400); return; }
      dir = dir || 1;
      idx = (idx + dir + CASES.length) % CASES.length;
      var parent = cardRow.parentElement;
      if (getComputedStyle(parent).position === "static") parent.style.position = "relative";
      if (getComputedStyle(parent).overflow !== "hidden") parent.style.overflow = "hidden";
      var W = cardRow.offsetWidth;
      var clone = cardRow.cloneNode(true);
      clone.style.position = "absolute";
      clone.style.left = cardRow.offsetLeft + "px";
      clone.style.top = cardRow.offsetTop + "px";
      clone.style.width = W + "px";
      clone.style.zIndex = "2";
      parent.appendChild(clone);
      setCase(CASES[idx]);
      var blurKf = { filter: ["blur(0px)", "blur(7px)", "blur(0px)"], offset: [0, 0.5, 1] };
      var opts = { duration: SLIDE, easing: EASECR, fill: "forwards" };
      clone.animate({ transform: ["translateX(0px)", "translateX(" + (-dir * W) + "px)"] }, opts);
      clone.animate(blurKf, opts);
      cardRow.animate({ transform: ["translateX(" + (dir * W) + "px)", "translateX(0px)"] }, opts);
      cardRow.animate(blurKf, opts);
      setTimeout(function () { clone.remove(); cycle(); }, SLIDE + 40);
    }
    function cycle() {
      if (fill && slots.length) {
        slots[idx % slots.length].appendChild(fill);
        fill.style.animationPlayState = "";
        fill.classList.remove("is-run");
        void fill.offsetWidth;
        fill.classList.add("is-run");
      }
      clearTimeout(timer);
      timer = setTimeout(advance, 5000);
    }
    function goTo(target) {
      if (target === idx) return;
      clearTimeout(timer);
      var n = CASES.length;
      var dir = target === (idx + 1) % n ? 1 : target === (idx - 1 + n) % n ? -1 : (target > idx ? 1 : -1);
      idx = (target - dir + n) % n;
      advance(dir);
    }
    slots.forEach(function (slot, i) {
      slot.addEventListener("click", function () { goTo(i % CASES.length); });
    });
    if (arrows.length >= 2) {
      arrows.forEach(function (a) { a.classList.add("km-case-arrow"); });
      arrows[0].style.cursor = "pointer";
      arrows[arrows.length - 1].style.cursor = "pointer";
      arrows[0].addEventListener("click", function () { goTo((idx - 1 + CASES.length) % CASES.length); });
      arrows[arrows.length - 1].addEventListener("click", function () { goTo((idx + 1) % CASES.length); });
    }
    cycle();
  })();

  /* --- 4j. „Poznaj mnie od innej strony": logo UX w Lesie + widget Spotify --- */
  (function () {
    document.querySelectorAll(TXT).forEach(function (el) {
      if (el.children.length) return;
      var t = (el.textContent || "").replace(/\u00A0/g, " ").trim();
      if (t === "UX w Lesie") {
        el.style.whiteSpace = "normal";
        el.innerHTML = '<a href="https://www.uxwlesie.pl" target="_blank" rel="noopener" style="display:inline-block"><img src="assets/uxwlesie.png" alt="UX w Lesie" style="height:56px;display:block"/></a>';
        var row = el.closest('[data-pencil-name="Frame 732"]');
        if (row) { row.style.alignItems = "center"; row.style.justifyContent = "center"; }
      } else if (t === "Spotify pasek widget") {
        var p = el.parentElement;
        var w = p ? Math.min(p.clientWidth || 600, 640) : 600;
        el.style.whiteSpace = "normal";
        el.style.width = isMob ? "100%" : w + "px";
        if (isMob) {
          var row2 = el.closest('[data-pencil-name="Frame 732"]');
          if (row2) {
            row2.style.gap = "24px";
            row2.style.width = "100%";
            row2.style.maxWidth = "100%";
            Array.prototype.forEach.call(row2.children, function (cell) {
              cell.style.padding = "0";
              cell.style.width = "100%";
              Array.prototype.forEach.call(cell.children, function (inner) { inner.style.width = "100%"; });
            });
          }
        }
        el.innerHTML = '<iframe style="border-radius:12px" src="https://open.spotify.com/embed/show/1SOUA8UPfusGYKE1oj2YTC?utm_source=generator&theme=0&si=74e6eb26634e4618" width="100%" height="152" frameborder="0" allowfullscreen allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" title="Podcast UX w Lesie na Spotify"></iframe>';
      }
    });
  })();

  /* --- 4j2. Moja Oferta: karty jak na stronie głównej + metaliczny obrys na hover, klik całą kartą --- */
    (function () {
      if (!/(^|\/)uslugi\.html$/.test(location.pathname)) return;
      var N2 = function (s) { return (s || "").replace(/\u00A0/g, " ").trim(); };
      var cards = Array.prototype.filter.call(document.querySelectorAll("div"), function (d) {
        var st = d.getAttribute("style") || "";
        if (!/border: 1px solid/.test(st) || !/background-color/.test(st)) return false;
        if (d.offsetHeight < 150 || d.offsetHeight > 650) return false;
        var t = N2(d.textContent);
        return /Zobacz usługę/.test(t) && !/Zobacz usługę[\s\S]*Zobacz usługę/.test(t);
      });
      if (cards.length < 4) return;
      var LINKS7 = {
        "Badania UX": "badania-ux.html",
        "Strategia w biznesie": "strategia-w-biznesie.html",
        "Dyrektor UX": "dyrektor-ux.html",
        "Zewnętrzny Dyrektor UX": "dyrektor-ux.html",
        "Segmentacja klientów": "segmentacja-klientow.html",
        "Audyt UX": "audyt-ux.html",
        "Wystąpienia i szkolenia": "wystapienia-i-szkolenia.html",
        "Konsultacje i mentoring": "konsultacje-i-mentoring.html",
        "Konsultacje i Mentoring": "konsultacje-i-mentoring.html"
      };
      cards.forEach(function (card) {
        card.classList.add("km-tile", "km-metal-fx", "km-metal-violet");
        card.style.position = "relative";
        var t7 = null;
        card.querySelectorAll(TXT).forEach(function (d) {
          if (!t7 && d.children.length === 0 && LINKS7[N2(d.textContent)]) t7 = N2(d.textContent);
        });
        /* mobile: ikona po lewej, treść w kolumnie (jak karty na stronie głównej) */
        if (isMob) {
          var wrap = card.firstElementChild;
          if (wrap && getComputedStyle(wrap).flexDirection === "column" && !wrap._kmTileRow) {
            var wkids = Array.prototype.slice.call(wrap.children);
            var badge = null;
            wkids.forEach(function (k) {
              var ks = k.getAttribute("style") || "";
              if (!badge && k.offsetWidth <= 72 && /background-color|position: relative/.test(ks) && k.querySelector && k.querySelector("svg")) badge = k;
              if (k.getAttribute("data-pencil-name") === "spacer") k.style.display = "none";
            });
            if (badge) {
              wrap._kmTileRow = 1;
              var row3 = document.createElement("div");
              row3.style.cssText = "display:flex;flex-direction:row;gap:16px;align-items:flex-start;width:100%;";
              var col3 = document.createElement("div");
              col3.style.cssText = "display:flex;flex-direction:column;gap:10px;flex:1 1 0;min-width:0;";
              wrap.insertBefore(row3, wrap.firstChild);
              row3.appendChild(badge);
              row3.appendChild(col3);
              Array.prototype.slice.call(wrap.children).forEach(function (k) {
                if (k !== row3) col3.appendChild(k);
              });
              wrap.style.gap = "16px";
            }
          }
        }
        if (LINKS7[t7] && !card._kmNav7) {
          card._kmNav7 = 1;
          card.style.cursor = "pointer";
          card.addEventListener("click", function () { window.location.href = LINKS7[t7]; });
        }
      });
    })();

  /* --- 4k. Karty „O czym ostatnio pisałem?" — równa wysokość, button zawsze w tym samym miejscu --- */
  (function () {
    var cols = document.querySelectorAll('[data-pencil-name="Article Col"]');
    cols.forEach(function (c) {
      c.style.height = "auto";
      c.style.justifyContent = "space-between";
      Array.prototype.forEach.call(c.children, function (k) {
        if (k.children.length === 0 && /font-size:\s*18px/.test(k.getAttribute("style") || "")) {
          k.style.flex = "1 1 0";
          k.style.fontWeight = "500";
        }
      });
      var row = c.parentElement;
      if (row && /Articles Row/.test(row.getAttribute("data-pencil-name") || "")) row.style.alignItems = "stretch";
      /* button karty: zawsze tekst + ikona, bez tła, hover = sam metaliczny border */
      var btn = Array.prototype.find.call(c.children, function (k) { return k.querySelector && k.querySelector("svg"); });
      if (btn) {
        btn.classList.remove("km-grad-btn", "km-grad-primary");
        btn.classList.add("km-metal-fx", "km-metal-violet", "km-flat-metal");
        var hasText = Array.prototype.some.call(btn.children, function (k) { return k.tagName === "DIV" && (k.textContent || "").trim(); });
        if (!hasText) {
          var lbl = document.createElement("div");
          lbl.setAttribute("style", "box-sizing: border-box; color: #4A4A61; font-family: Inter, system-ui, sans-serif; font-size: 18px; font-style: normal; font-weight: 400; letter-spacing: 0px; line-height: normal; text-align: left; white-space: nowrap");
          lbl.textContent = "Przeczytaj artykuł";
          btn.insertBefore(lbl, btn.firstChild);
        }
        /* label delikatnie jaśniejszy, żeby nie konkurował z tytułem */
        Array.prototype.forEach.call(btn.children, function (k) {
          if (k.tagName === "DIV" && (k.textContent || "").trim()) k.style.color = "#4A4A61";
        });
      }
    });
    /* Karty usług — hover podkreśla tytuł, cała karta klika do podstrony */
    var SVC_LINKS = {
      "Badania UX": "badania-ux.html",
      "Strategia w biznesie": "strategia-w-biznesie.html",
      "Dyrektor UX": "dyrektor-ux.html",
      "Segmentacja klientów": "segmentacja-klientow.html",
      "Audyt UX": "audyt-ux.html",
      "Wystąpienia i szkolenia": "wystapienia-i-szkolenia.html",
      "Konsultacje i Mentoring": "konsultacje-i-mentoring.html",
      "Konsultacje i mentoring": "konsultacje-i-mentoring.html"
    };
    document.querySelectorAll(".km-metal-fx").forEach(function (card) {
      var cst = card.getAttribute("style") || "";
      if (!/backdrop-filter/.test(cst) || !(/#1c00544d/i.test(cst) || /rgba\(28,\s*0,\s*84/.test(cst))) return;
      var title = null;
      card.querySelectorAll(TXT).forEach(function (d) {
        if (title || d.children.length) return;
        var st = d.getAttribute("style") || "";
        if (/Nexa/.test(st) && /font-size:\s*(2[4-9]|[34][0-9])px/.test(st)) title = d;
      });
      if (!title) return;
      title.classList.add("km-svc-title");
      var href = SVC_LINKS[(title.textContent || "").replace(/ /g, " ").trim()];
      if (href && !card._kmNav) {
        card._kmNav = 1;
        card.style.cursor = "pointer";
        card.addEventListener("click", function () { window.location.href = href; });
      }
    });
    /* Buttony „Przeczytaj artykuł" — link do artykułu przypisanego do karty (z arkusza CMS) */
    if (cols.length) {
      fetch("https://docs.google.com/spreadsheets/d/1sxqitjESZckLXDduOcaM3FIkbyvKlIe5VNhwG-dSYdw/export?format=csv&gid=0")
        .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.text(); })
        .then(function (text) {
          var rows = [], row = [], cell = "", q = false;
          for (var i = 0; i < text.length; i++) {
            var ch = text[i];
            if (q) { if (ch === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += ch; }
            else if (ch === '"') q = true;
            else if (ch === ",") { row.push(cell); cell = ""; }
            else if (ch === "\n") { row.push(cell.replace(/\r$/, "")); rows.push(row); row = []; cell = ""; }
            else cell += ch;
          }
          if (cell.length || row.length) { row.push(cell.replace(/\r$/, "")); rows.push(row); }
          var head = rows[0].map(function (h) { return h.trim().toLowerCase(); });
          var arts = rows.slice(1).map(function (r2) {
            var o = {}; head.forEach(function (h, j) { o[h] = (r2[j] || "").trim(); }); return o;
          }).filter(function (a) { return a.tytul; });
          function norm(s) { return (s || "").replace(/ /g, " ").replace(/\s+/g, " ").trim().toLowerCase(); }
          cols.forEach(function (c) {
            var title = null;
            Array.prototype.forEach.call(c.children, function (k) {
              if (!title && k.children.length === 0 && /font-size:\s*18px/.test(k.getAttribute("style") || "")) title = k;
            });
            if (!title) return;
            var tt = norm(title.textContent);
            var art = arts.filter(function (a) {
              var at = norm(a.tytul);
              return at === tt || at.indexOf(tt.slice(0, 30)) === 0 || tt.indexOf(at.slice(0, 30)) === 0;
            })[0];
            if (!art) return;
            var full = /^https:\/\/docs\.google\.com\/document\//.test(art.tresc || "") ? (art.tresc_md || "") : (art.tresc || "");
            var href = full && art.slug ? kmUrl("artykul.html", art.slug) : (art.url || "");
            if (!href) return;
            var cardBtn = Array.prototype.find.call(c.children, function (k) { return k.querySelector && k.querySelector("svg"); });
            if (cardBtn && !cardBtn._kmArt) {
              cardBtn._kmArt = 1;
              cardBtn.style.cursor = "pointer";
              cardBtn.addEventListener("click", function () { window.location.href = href; });
            }
            /* wg K4r2oV (mobile-first, też desktop): karta bez buttona, klikalna w całości */
            if (cardBtn) cardBtn.style.display = "none";
            if (!c._kmArtCard) {
              c._kmArtCard = 1;
              c.style.cursor = "pointer";
              c.addEventListener("click", function () { window.location.href = href; });
            }
          });
        })
        .catch(function (e) { console.warn("Karty artykułów: brak linków —", e.message || e); });
    }
    /* „Zobacz wszystkie artykuły" — szerokość hug, do lewej */
    document.querySelectorAll(TXT).forEach(function (el) {
      if (el.children.length) return;
      if (!/^Zobacz wszystkie artyku/i.test((el.textContent || "").trim())) return;
      var btn = el.parentElement;
      if (!btn) return;
      /* jeden wzór: na stronach usług był to sam napis, teraz ten sam przycisk co na stronie głównej */
      if (!/background-color/.test(btn.getAttribute("style") || "") && btn.children.length === 1) {
        btn.style.backgroundColor = "#3C00AB";
        btn.style.padding = "18px 28px";
        btn.style.cursor = "pointer";
        el.style.color = "#FFFFFF";
      }
      if (!/background-color/.test(btn.getAttribute("style") || "")) return;
      btn.style.width = "fit-content";
      btn.style.alignSelf = "flex-start";
      btn.style.justifyContent = "flex-start";
    });
  })();

  /* --- 4l. Rezerwacja rozmowy w sekcji terminów: karta z przyciskiem, kalendarz otwiera panel boczny (kmKalendarz) --- */
  (function () {
    var targets = [];
    document.querySelectorAll(TXT).forEach(function (el) {
      if (el.children.length) return;
      if (/Tu pojawi się (widżet|kalendarz) rezerwacji/.test(el.textContent || "")) targets.push(el);
    });
    if (!targets.length) return;
    targets.forEach(function (el) {
      var float = el.closest('[data-pencil-name="div - float"]');
      el.style.display = "none";
      if (float) {
        if (float._kmCal) return;
        float._kmCal = 1;
        float.style.cursor = "pointer";
        float.addEventListener("click", kmKalendarz);
      } else {
        var box = el.parentElement || el;
        box.style.padding = isMob ? "0" : "0 0 24px 40px";
        if (isMob) {
          box.style.width = "100%";
          if (box.parentElement) box.parentElement.style.alignItems = "stretch";
          var anc = box.parentElement, guard = 0;
          while (anc && guard++ < 4) {
            if (anc.querySelector("h2")) break; /* cała sekcja z nagłówkiem, nie pośrednik: zostają jej marginesy (Kontakt) */
            anc.style.width = "100%";
            anc.style.maxWidth = "100%";
            anc.style.paddingLeft = "0";
            anc.style.paddingRight = "0";
            if (/Frame 676/.test(anc.getAttribute("data-pencil-name") || "")) break;
            anc = anc.parentElement;
          }
        }
        var w = document.createElement("div");
        w.className = "km-kal-slot";
        w.innerHTML = '<svg class="km-kal-slot-ik" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>' +
          '<p class="km-kal-slot-t">Bezpłatna rozmowa, 15\u00a0minut</p>' +
          '<p class="km-kal-slot-p">Online. Wybierasz dzień i\u00a0godzinę bez opuszczania strony.</p>' +
          '<button type="button" class="km-kal-slot-b">Wybierz termin<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg></button>';
        w.querySelector("button").addEventListener("click", kmKalendarz);
        box.appendChild(w);
        box.style.height = "auto";
        /* poza sekcją ze zdjęciem (Kontakt) karta zajmuje całą kolumnę, jak formularz nad nią */
        if (!isMob && !box.closest('[data-pencil-name="Frame 676"]')) { box.style.padding = "0"; w.style.maxWidth = "none"; }
        /* Strona główna: sekcja ze zdjęciem (Frame 676) miała 612 px wysokości pod wbudowany kalendarz.
           Karta jest niska, więc sekcja kurczy się do wysokości zdjęcia, a karta staje w prawej kolumnie,
           dołem równo ze zdjęciem. Wymiary i położenie: .km-kal-fr* w pen-fx.css. */
        if (!isMob) {
          var frm = box.closest('[data-pencil-name="Frame 676"]');
          if (frm) {
            frm.classList.add("km-kal-fr");
            box.classList.add("km-kal-fr-b");
            if (box.parentElement) box.parentElement.classList.add("km-kal-fr-w");
          }
        }
      }
    });
  })();

  /* --- 4l2. „Umów wideorozmowę" — tekst/button otwiera Calendly --- */
  (function () {
    var openCal = kmKalendarz;
    document.querySelectorAll(TXT).forEach(function (el) {
      if (el.children.length) return;
      var t = (el.textContent || "").replace(/ /g, " ").trim();
      if (!/^Umów [vw]ideorozmowę$/.test(t)) return;
      var btn = el.parentElement && el.parentElement.classList.contains("km-roll-btn") ? el.parentElement : el;
      if (btn._kmCal) return;
      btn._kmCal = 1;
      btn.style.cursor = "pointer";
      if (btn === el) el.classList.add("km-link-fx");
      btn.addEventListener("click", openCal);
    });
  })();

  /* --- 4l2. „Napisz o referencje": mailto --- */
  (function () {
    document.querySelectorAll("div").forEach(function (d) {
      if (d.children.length) return;
      if (!/^Napisz o referencje$/.test((d.textContent || "").replace(/ /g, " ").trim())) return;
      var b = d.parentElement;
      while (b && b !== document.body && !/background-color/.test(b.getAttribute("style") || "")) b = b.parentElement;
      if (!b || b === document.body || b._kmRef) return;
      b._kmRef = 1;
      b.style.cursor = "pointer";
      b.addEventListener("click", function () { window.location.href = "mailto:krzysiek@quale.agency?subject=" + encodeURIComponent("Referencje"); });
    });
  })();

  /* --- 4n2. Artykuł/Case study: nagłówek meta + panel CTA wg JIwZX/esXoP (mobile i desktop) --- */
  (function () {
    if (!/artykul(\.html|-)|case-study(\.html|-)/.test(location.pathname)) {
      /* poza szablonami tylko mobilna poprawka hero case-studies */
      if (isMob) {
        var zadajM = document.querySelector('[data-pencil-name="Zadaj mi pytanie"]');
        if (zadajM) zadajM.style.width = "100%";
      }
      return;
    }
    /* meta nad plakietką kategorii, plakietka na pełną szerokość */
    var dataT = document.querySelector('[data-pencil-name="DataT"]');
    var kat9 = document.querySelector('[data-pencil-name="Kat"]');
    if (dataT && kat9 && dataT.parentElement === kat9.parentElement) {
      var m9 = dataT.parentElement;
      m9.style.flexDirection = "column";
      m9.style.alignItems = "flex-start";
      m9.style.width = "100%";
      m9.style.gap = "10px";
      m9.insertBefore(dataT, kat9);
      kat9.style.width = "100%";
    }
    /* panel CTA: nagłówek na białym, szary box z dwoma pełnoszerokimi split-buttonami */
    var ctaP = document.querySelector('[data-pencil-name="CTA Panel"]');
    if (ctaP && !ctaP._kmFix) {
      ctaP._kmFix = 1;
      var sec9 = ctaP.parentElement;
      var h9 = ctaP.querySelector('[data-pencil-name="CTA H"]');
      var btnRow9 = ctaP.querySelector('[data-pencil-name="CTA Btn"]');
      var wrap9 = document.createElement("div");
      wrap9.style.cssText = "display:flex;flex-direction:column;width:100%;";
      sec9.insertBefore(wrap9, ctaP);
      if (h9) {
        h9.style.whiteSpace = "normal";
        h9.style.color = "#15172C";
        h9.style.width = "100%"; /* rozmiar: pen-fx.css, „Nagłówki pod treścią” */
        wrap9.appendChild(h9);
        var sub9 = document.createElement("div");
        sub9.className = "km-cta-sub";
        sub9.textContent = "Wolisz napisać od razu? Odpowiadam na każdą wiadomość.";
        wrap9.appendChild(sub9);
      }
      wrap9.appendChild(ctaP);
      ctaP.style.backgroundImage = "none";
      ctaP.style.backgroundColor = "#F2F2F7";
      ctaP.style.flexDirection = "column";
      ctaP.style.alignItems = "stretch";
      ctaP.style.gap = "16px";
      ctaP.style.padding = "24px 20px";
      var mail9 = document.createElement("div");
      mail9.style.cssText = "display:flex;flex-direction:row;flex-wrap:nowrap;width:100%;height:52px;cursor:pointer;";
      mail9.innerHTML = '<div style="flex:1 1 auto;display:flex;align-items:center;background:#5205E7;color:#FFFFFF;font-family:Inter,system-ui,sans-serif;font-size:17px;font-weight:400;padding:14px 20px;box-sizing:border-box;">krzysiek@quale.agency</div><div style="flex:0 0 auto;display:flex;align-items:center;background:#3C00AB;padding:16px;box-sizing:border-box;"><svg viewBox="0 0 24 24" width="20" height="20" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="5" width="18" height="14" fill="none" stroke="#FFFFFF" stroke-width="2"/><path d="M3 7l9 6 9-6" fill="none" stroke="#FFFFFF" stroke-width="2"/></svg></div>';
      mail9.addEventListener("click", function () { window.location.href = "mailto:krzysiek@quale.agency"; });
      if (btnRow9) {
        ctaP.insertBefore(mail9, btnRow9);
        btnRow9.style.width = "100%";
        btnRow9.style.flexWrap = "nowrap";
        if (!isMob) { mail9.style.maxWidth = "320px"; btnRow9.style.maxWidth = "320px"; }
        var sgA = btnRow9.children[0], sgB = btnRow9.children[1];
        if (sgA) { sgA.style.flex = "1 1 auto"; sgA.style.height = "100%"; sgA.style.flexWrap = "nowrap"; sgA.style.flexDirection = "row"; }
        if (sgB) { sgB.style.flex = "0 0 auto"; sgB.style.height = "100%"; }
      } else {
        ctaP.appendChild(mail9);
      }
      /* komputer: zachęta po lewej, przyciski po prawej – szary pas nie stoi w połowie pusty */
      if (!isMob && btnRow9 && h9) {
        var lewa9 = document.createElement("div"), prawa9 = document.createElement("div");
        lewa9.className = "km-cta-lewa";
        prawa9.className = "km-cta-prawa";
        lewa9.appendChild(h9);
        var sub9b = wrap9.querySelector(".km-cta-sub");
        if (sub9b) lewa9.appendChild(sub9b);
        prawa9.appendChild(mail9);
        prawa9.appendChild(btnRow9);
        ctaP.appendChild(lewa9);
        ctaP.appendChild(prawa9);
        ctaP.classList.add("km-cta-dwa");
        mail9.style.maxWidth = "none"; /* oba przyciski na całą prawą kolumnę, równej szerokości */
        btnRow9.style.maxWidth = "none";
        ctaP.style.flexDirection = "row";
        ctaP.style.alignItems = "center";
        ctaP.style.gap = "48px";
        ctaP.style.padding = "36px 40px";
      }
    }
  })();


  /* --- 4j4. Panel case „Apteka Gemini" (strony usług): układ kolumnowy wg TxBlS, także desktop --- */
  (function () {
    document.querySelectorAll("div").forEach(function (b9) {
      var st9 = b9.getAttribute("style") || "";
      if (!/linear-gradient\(-94\.58deg/.test(st9)) return;
      var left9, right9, chip9, btn9;
      if (b9._kmCs) { left9 = b9._kmCsL; right9 = b9._kmCsR; chip9 = b9._kmCsChip; btn9 = b9._kmCsBtn; }
      else {
        left9 = b9.children[0]; right9 = b9.children[1];
        if (!left9 || !right9) return;
        chip9 = right9.children[0]; btn9 = right9.children[1];
        b9._kmCs = 1; b9._kmCsL = left9; b9._kmCsR = right9; b9._kmCsChip = chip9; b9._kmCsBtn = btn9;
      }
      b9.style.flexDirection = "column";
      b9.style.alignItems = "stretch";
      b9.style.gap = "16px";
      if (chip9 && !/e-mail/i.test(chip9.textContent || "")) { b9.insertBefore(chip9, left9); chip9.style.alignSelf = "flex-start"; } /* newsletter ma ten sam gradient, a etykieta „Twój e-mail” zostaje nad polem */
      right9.style.width = "100%";
      right9.style.alignItems = "stretch";
      if (btn9) {
        btn9.style.width = "100%";
        btn9.style.flexWrap = "nowrap";
        var in9 = btn9.children[0];
        if (in9) { in9.style.width = "100%"; in9.style.justifyContent = "center"; }
      }
    });
  })();

  /* --- 4j4b. Karty Oferta/CEO: buttony mail i link zawsze na tej samej wysokości --- */
  (function () {
    var brief = null;
    document.querySelectorAll("div").forEach(function (d) {
      if (!brief && d.children.length === 0 && /^Wycena briefu w ciągu 48h$/.test((d.textContent || "").replace(/\u00A0/g, " ").trim())) brief = d;
    });
    if (!brief) return;
    var aside = brief.closest('[data-pencil-name="aside"]');
    if (!aside) return;
    aside.style.alignItems = "stretch";
    Array.prototype.forEach.call(aside.children, function (card) {
      card.style.height = "auto";
      card.style.display = "flex";
      card.style.flexDirection = "column";
      var btnRow = card.querySelector('[data-pencil-name="Frame 707"]');
      if (btnRow) btnRow.style.marginTop = "auto";
    });
  })();

  /* --- 4j5. uslugi: benefity „Co zyskasz…" — ikona po lewej, tytuł+opis w kolumnie (aLb03, także desktop) --- */
  (function () {
    if (!/(^|\/)uslugi\.html$/.test(location.pathname)) return;
    var NB2 = function (s2) { return (s2 || "").replace(/\u00A0/g, " ").trim(); };
    var czH = null;
    document.querySelectorAll("h2, div").forEach(function (d) {
      if (!czH && !Array.prototype.some.call(d.children, function (c) { return c.tagName === "DIV"; }) && /^Co zyskasz/.test(NB2(d.textContent))) czH = d;
    });
    if (!czH) return;
    var czSec = czH.parentElement;
    while (czSec && czSec !== document.body && czSec.offsetWidth < document.body.offsetWidth - 8) czSec = czSec.parentElement;
    if (!czSec || czSec === document.body) return;
    czSec.querySelectorAll("div").forEach(function (item) {
      if (item._kmBen) return;
      var kids6 = Array.prototype.slice.call(item.children);
      if (kids6.length < 2) return;
      var badge6 = kids6[0];
      var bs6 = badge6.getAttribute && (badge6.getAttribute("style") || "");
      if (!badge6.querySelector || !badge6.querySelector("svg") || badge6.offsetWidth > 72 || !/background-color/.test(bs6)) return;
      var texts6 = kids6.filter(function (k) { return k !== badge6 && (k.textContent || "").trim(); });
      if (!texts6.length) return;
      item._kmBen = 1;
      badge6.style.backgroundColor = "transparent";
      var row6 = document.createElement("div");
      row6.style.cssText = "display:flex;flex-direction:row;gap:16px;align-items:flex-start;width:100%;";
      var col6 = document.createElement("div");
      col6.style.cssText = "display:flex;flex-direction:column;gap:8px;flex:1 1 0;min-width:0;";
      item.insertBefore(row6, item.firstChild);
      row6.appendChild(badge6);
      row6.appendChild(col6);
      texts6.forEach(function (t6) { col6.appendChild(t6); });
      var next6 = item.nextElementSibling;
      if (next6 && next6.children.length === 0 && (next6.textContent || "").trim()) col6.appendChild(next6);
      item.style.gap = "0";
    });
  })();

  /* --- 4k3. „O czym ostatnio pisałem?" na stronach usług: realne artykuły z arkusza + licznik --- */
  (function () {
    var cards = Array.prototype.slice.call(document.querySelectorAll('[data-pencil-name="Article Col"]'));
    var counters = [];
    document.querySelectorAll("div").forEach(function (d) {
      if (d.children.length === 0 && /^Zobacz wszystkie artyku/i.test((d.textContent || "").replace(/\u00A0/g, " ").trim())) counters.push(d);
    });
    if (!cards.length && !counters.length) return;
    /* Strony usług: generator wpisuje do HTML artykuły dobrane do usługi (narzedzia/strony/artykuly-uslug.json).
       Zostają pierwsze także po odświeżeniu z arkusza; na stronie głównej dalej trzy najnowsze. */
    var dobrane = /^\/(index\.html)?$/.test(location.pathname) ? [] : cards.map(function (c) {
      var a = c.querySelector('a[href^="artykul-"]');
      return a ? (/^artykul-(.+)\.html/.exec(a.getAttribute("href")) || [])[1] : "";
    }).filter(Boolean);
    fetch("https://docs.google.com/spreadsheets/d/1sxqitjESZckLXDduOcaM3FIkbyvKlIe5VNhwG-dSYdw/export?format=csv&gid=0")
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.text(); })
      .then(function (text) {
        var rows = [], row = [], cell = "", q = false;
        for (var i = 0; i < text.length; i++) {
          var ch = text[i];
          if (q) { if (ch === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += ch; }
          else if (ch === '"') q = true;
          else if (ch === ",") { row.push(cell); cell = ""; }
          else if (ch === "\n") { row.push(cell.replace(/\r$/, "")); rows.push(row); row = []; cell = ""; }
          else cell += ch;
        }
        if (cell.length || row.length) { row.push(cell.replace(/\r$/, "")); rows.push(row); }
        var head = rows[0].map(function (h) { return h.trim().toLowerCase(); });
        var arts = rows.slice(1).map(function (r2) { var o = {}; head.forEach(function (h, j) { o[h] = (r2[j] || "").trim(); }); return o; }).filter(function (a) { return a.tytul; });
        arts.sort(function (a, b) { return (b.data || "").localeCompare(a.data || ""); });
        var fmt = function (d) { var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(d || ""); return m ? m[3] + "." + m[2] + "." + m[1] : (d || ""); };
        var hrefOf = function (a) {
          var raw = /^https:\/\/docs\.google\.com\/document\//.test((a.tresc || "").trim()) ? (a.tresc_md || "").trim() : (a.tresc || "").trim();
          var full = raw && !/\.(docx?|pdf|pages|md|txt)\s*$/i.test(raw) && (raw.length >= 120 || raw.indexOf("\n") !== -1) ? raw : "";
          return full && a.slug ? kmUrl("artykul.html", a.slug) : (a.url || "");
        };
        arts = arts.filter(function (a) { return hrefOf(a); });
        var moje = dobrane.map(function (s) { return arts.filter(function (a) { return a.slug === s; })[0]; }).filter(Boolean);
        var wKartach = moje.concat(arts.filter(function (a) { return moje.indexOf(a) < 0; }));
        cards.forEach(function (card, i) {
          var a = wKartach[i];
          if (!a) { card.style.display = "none"; return; }
          /* karta 1:1 wg projektu (node yDQgI): meta mono · tytuł · zajawka · „Czytaj więcej →" */
          card.innerHTML = "";
          card.style.display = "flex";
          card.style.flexDirection = "column";
          card.style.alignItems = "stretch";
          card.style.gap = "12px";
          card.style.padding = "28px 26px";
          card.style.height = "auto";
          card.style.backgroundColor = "#FFFFFF";
          card.style.border = "1px solid #D4D0F8";
          var glow = document.createElement("div");
          glow.className = "card-glow";
          card.appendChild(glow);
          var meta = document.createElement("div");
          meta.textContent = (a.kategoria || "").toUpperCase() + "  ·  " + fmt(a.data) + "  ·  " + (a.czas_czytania || "5") + " MIN";
          meta.setAttribute("style", /^\/(index\.html)?$/.test(location.pathname)
            ? "font-family:'Geist Mono',ui-monospace,monospace;font-size:11.5px;letter-spacing:1px;color:#9094A6;"
            : "font-family:'Geist Mono',ui-monospace,monospace;font-size:13px;line-height:18px;letter-spacing:1px;color:#6B6F82;");
          var tt = document.createElement("h3");
          tt.textContent = a.tytul || "";
          tt.setAttribute("style", "margin:0;font-family:Nexa,system-ui,sans-serif;font-weight:400;font-size:" + (document.body.classList.contains("km-mob") ? 18 : 19) + "px;line-height:1.3;color:#15172C;");
          var zaj = document.createElement("div");
          zaj.textContent = kmNbsp(a.zajawka || "");
          zaj.setAttribute("style", "font-family:Inter,system-ui,sans-serif;font-size:14.5px;line-height:1.45;color:#585B6E;");
          var cta = document.createElement("div");
          cta.textContent = "Czytaj więcej →";
          cta.setAttribute("style", "font-family:Inter,system-ui,sans-serif;font-size:14.5px;font-weight:600;color:#5205E7;");
          card.appendChild(meta); card.appendChild(tt); card.appendChild(zaj); card.appendChild(cta);
          var href = hrefOf(a);
          if (href && !card._kmArt3) {
            card._kmArt3 = 1;
            card.style.cursor = "pointer";
            card.addEventListener("click", function () { window.location.href = href; });
          }
        });
        counters.forEach(function (c) {
          c.textContent = "Zobacz wszystkie artykuły [" + arts.length + "]";
          var btn = c.parentElement;
          var t = btn && /background-color/.test(btn.getAttribute("style") || "") ? btn : c;
          if (!t._kmArtAll) {
            t._kmArtAll = 1;
            t.style.cursor = "pointer";
            t.addEventListener("click", function () { window.location.href = "artykuly.html"; });
          }
        });
      })
      .catch(function (e) { console.warn("Artykuły (sekcja): zostają statyczne —", e.message || e); });
  })();

  /* --- 4k4. Wyszukiwarka w stopce (wg projektu: Footer / NL Input) — podpowiada artykuły i case studies --- */
  (function () {
    var SHEET = "https://docs.google.com/spreadsheets/d/1sxqitjESZckLXDduOcaM3FIkbyvKlIe5VNhwG-dSYdw/export?format=csv";
    var scope = document.querySelector('[data-pencil-name="Footer"]') || document.body;
    var kont = null;
    scope.querySelectorAll("div").forEach(function (d) {
      if (!kont && d.children.length === 0 && (d.textContent || "").trim() === "KONTAKT") kont = d;
    });
    if (!kont) return;
    var col = kont.parentElement;
    if (!col || col._kmFs) return;
    col._kmFs = 1;
    var wrap = document.createElement("div");
    wrap.className = "km-fsearch";
    wrap.innerHTML = '<div class="km-fsearch-list" role="listbox" aria-label="Wyniki wyszukiwania"></div>' +
      '<div class="km-fsearch-box"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="11" cy="11" r="8" stroke="#D4D0F8" stroke-width="2"/><path d="m21 21-4.3-4.3" stroke="#D4D0F8" stroke-width="2" stroke-linecap="round"/></svg>' +
      '<input class="km-fsearch-input" type="search" placeholder="Szukaj" aria-label="Szukaj artykułów i case studies" /></div>';
    col.appendChild(wrap);
    var input = wrap.querySelector(".km-fsearch-input");
    var list = wrap.querySelector(".km-fsearch-list");
    var ITEMS = null, loading = false;
    function parse(text) {
      var rows = [], row = [], cell = "", q = false;
      for (var i = 0; i < text.length; i++) {
        var ch = text[i];
        if (q) { if (ch === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += ch; }
        else if (ch === '"') q = true;
        else if (ch === ",") { row.push(cell); cell = ""; }
        else if (ch === "\n") { row.push(cell.replace(/\r$/, "")); rows.push(row); row = []; cell = ""; }
        else cell += ch;
      }
      if (cell.length || row.length) { row.push(cell.replace(/\r$/, "")); rows.push(row); }
      var head = rows[0].map(function (h) { return h.trim().toLowerCase(); });
      return rows.slice(1).filter(function (r) { return r.join("").trim(); }).map(function (r) {
        var o = {};
        head.forEach(function (h, j) { o[h] = (r[j] || "").trim(); });
        return o;
      });
    }
    function hrefOf(a, page) {
      var raw = /^https:\/\/docs\.google\.com\/document\//.test((a.tresc || "").trim()) ? (a.tresc_md || "").trim() : (a.tresc || "").trim();
      var full = raw && !/\.(docx?|pdf|pages|md|txt)\s*$/i.test(raw) && (raw.length >= 120 || raw.indexOf("\n") !== -1);
      return full && a.slug ? kmUrl(page, a.slug) : (a.url || "");
    }
    function load() {
      if (ITEMS || loading) return;
      loading = true;
      Promise.all([
        fetch(SHEET + "&gid=0").then(function (r) { return r.text(); }),
        fetch(SHEET + "&gid=770001").then(function (r) { return r.text(); })
      ]).then(function (res) {
        ITEMS = [];
        parse(res[0]).forEach(function (a) {
          var href = a.tytul && hrefOf(a, "artykul.html");
          if (href) ITEMS.push({ type: "ARTYKUŁ", t: a.tytul, href: href, hay: (a.tytul + " " + (a.kategoria || "") + " " + (a.zajawka || "")).toLowerCase() });
        });
        parse(res[1]).forEach(function (a) {
          var href = a.tytul && hrefOf(a, "case-study.html");
          if (href) ITEMS.push({ type: "CASE STUDY", t: a.tytul, href: href, hay: (a.tytul + " " + (a.branza || "") + " " + (a.klient || "") + " " + (a.zajawka || "")).toLowerCase() });
        });
        render();
      }).catch(function () { loading = false; });
    }
    function render() {
      var q = (input.value || "").trim().toLowerCase();
      if (!q || !ITEMS) { list.style.display = "none"; list.innerHTML = ""; return; }
      var hits = ITEMS.filter(function (it) { return it.hay.indexOf(q) !== -1; }).slice(0, 7);
      list.innerHTML = "";
      if (!hits.length) {
        var e = document.createElement("div");
        e.className = "km-fsearch-empty";
        e.textContent = "Brak wyników dla „" + input.value.trim() + "”.";
        list.appendChild(e);
      }
      hits.forEach(function (it) {
        var row = document.createElement("div");
        row.className = "km-fsearch-item";
        row.setAttribute("role", "option");
        var ty = document.createElement("div");
        ty.className = "km-fsearch-type";
        ty.textContent = it.type;
        var tt = document.createElement("div");
        tt.className = "km-fsearch-title";
        tt.textContent = it.t;
        row.appendChild(ty);
        row.appendChild(tt);
        row._kmHref = it.href;
        row.addEventListener("mousedown", function (ev) { ev.preventDefault(); window.location.href = it.href; });
        list.appendChild(row);
      });
      list.style.display = "block";
    }
    input.addEventListener("focus", load);
    input.addEventListener("input", function () { load(); render(); });
    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        var first = list.querySelector(".km-fsearch-item");
        if (first && first._kmHref) window.location.href = first._kmHref;
      } else if (e.key === "Escape") {
        list.style.display = "none";
      }
    });
    input.addEventListener("blur", function () { setTimeout(function () { list.style.display = "none"; }, 150); });
  })();

  /* --- 4p. Calendly popup dla buttonów „Umów…", mailto dla krzysiek@quale.agency, link quale.agency --- */
  (function () {
    var openCal = kmKalendarz;
    var NT = function (el) { return (el.textContent || "").replace(/\u00A0/g, " ").trim(); };
    function climb(d, test) {
      var b = d;
      for (var i = 0; i < 3 && b.parentElement; i++) {
        if (test(b)) break;
        b = b.parentElement;
      }
      /* nie bindujemy wielkich kontenerów (np. kolumn stopki) — wtedy klikalny jest sam tekst */
      if (b !== d && (b.offsetHeight > 90 || !test(b))) return d;
      return b;
    }
    function kmScrollWycena() {
      var h = null;
      document.querySelectorAll("h1, h2, div").forEach(function (x) {
        if (!h && x.children.length === 0 && /^Chcesz otrzymać wycenę/.test((x.textContent || "").replace(/\u00A0/g, " ").trim())) h = x;
      });
      if (h) h.scrollIntoView({ block: "start" });
    }
    function kmScrollKalendarz() {
      var h = null;
      document.querySelectorAll("h1, h2, div").forEach(function (x) {
        if (!h && x.children.length === 0 && /^Wrzuć spotkanie w mój kalendarz/.test((x.textContent || "").replace(/\u00A0/g, " ").trim())) h = x;
      });
      if (h) h.scrollIntoView({ block: "start" });
    }
    if (/(^|\/)kontakt\.html$/.test(location.pathname) && location.hash === "#wycena") {
      setTimeout(kmScrollWycena, 400);
      setTimeout(kmScrollWycena, 1800);
    }
    if (/(^|\/)kontakt\.html$/.test(location.pathname) && location.hash === "#kalendarz") {
      setTimeout(kmScrollKalendarz, 400);
      setTimeout(kmScrollKalendarz, 1800);
    }
    var RXCAL = /^(Umów się na rozmowę( online!?)?|Umów [vw]ideorozmowę|Umów darmową rozmowę|Porozmawiajmy( o projekcie)?)$/;
    document.querySelectorAll("div, span, a").forEach(function (d) {
      if (d.children.length) return;
      if (/^H[1-6]$/.test(d.tagName) || parseFloat(getComputedStyle(d).fontSize) > 26) return;
      var t = NT(d);
      if (RXCAL.test(t)) {
        var b = climb(d, function (x) {
          var st = (x.getAttribute && x.getAttribute("style")) || "";
          var nm = (x.getAttribute && x.getAttribute("data-pencil-name")) || "";
          return /background/.test(st) || /^(a|button)$/.test(nm) || (x.classList && x.classList.contains("km-mobnav-cta"));
        });
        if (b._kmCal) return;
        b._kmCal = 1;
        b.style.cursor = "pointer";
        b.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); openCal(); }, true);
      } else if (t === "Umów rozmowę") {
        /* strona główna, „Jak wygląda współpraca?”: klika cały panel z kamerą, nie tylko napis. Napisu nie było na liście
           RXCAL, więc panel wyglądał na klikalny, a nic nie robił */
        var pr = d;
        for (var pi = 0; pi < 4 && pr.parentElement && !/Bezpłatna konsultacja/.test(pr.textContent); pi++) pr = pr.parentElement;
        if (!/Bezpłatna konsultacja/.test(pr.textContent)) pr = d;
        if (pr._kmCal) return;
        pr._kmCal = 1;
        pr.style.cursor = "pointer";
        pr.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); openCal(); }, true);
      } else if (t === "krzysiek@quale.agency") {
        var m = climb(d, function (x) { return /background-color/.test((x.getAttribute && x.getAttribute("style")) || ""); });
        if (m._kmMailB) return;
        m._kmMailB = 1;
        m.style.cursor = "pointer";
        m.addEventListener("click", function (e) { e.stopPropagation(); window.location.href = "mailto:krzysiek@quale.agency"; }, true);
      } else if (/^Napisz wiadomość$/.test(t)) {
        var nw = climb(d, function (x) { return /background-color|border/.test((x.getAttribute && x.getAttribute("style")) || ""); });
        if (nw._kmMsg) return;
        nw._kmMsg = 1;
        nw.style.cursor = "pointer";
        nw.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); window.location.href = "mailto:krzysiek@quale.agency"; }, true);
      } else if (/^(Wyceń projekt|Wycena bez spotkania)$/.test(t)) {
        var wy = climb(d, function (x) { return /background-color|border/.test((x.getAttribute && x.getAttribute("style")) || ""); });
        if (wy._kmWyc) return;
        wy._kmWyc = 1;
        wy.style.cursor = "pointer";
        wy.addEventListener("click", function (e) {
          e.preventDefault();
          e.stopPropagation();
          if (/(^|\/)kontakt\.html$/.test(location.pathname)) { kmScrollWycena(); }
          else { window.location.href = "kontakt.html#wycena"; }
        }, true);
      } else if (/^Pobierz demo( raportu)?$/i.test(t)) { /* „Pobierz demo” na Audycie UX otwierało Kontakt zamiast pliku */
        var pd = climb(d, function (x) { return /background-color/.test((x.getAttribute && x.getAttribute("style")) || ""); });
        if (pd._kmDemo) return;
        pd._kmDemo = 1;
        pd.style.cursor = "pointer";
        pd.addEventListener("click", function (e) { e.stopPropagation(); window.location.href = "https://drive.google.com/uc?export=download&id=1i2jCNOw_7D6RibchM1QZjVXg1fIcm3do"; }, true);
      } else if (/^Zobacz historie moich klientów$/.test(t)) {
        var zh = climb(d, function (x) { return /background-color/.test((x.getAttribute && x.getAttribute("style")) || ""); });
        zh = zh.parentElement && /flex/.test((zh.parentElement.getAttribute("style") || "")) && zh.parentElement.querySelector("svg") ? zh.parentElement : zh;
        if (zh._kmHist) return;
        zh._kmHist = 1;
        zh.style.cursor = "pointer";
        zh.addEventListener("click", function (e) { e.stopPropagation(); window.location.href = "case-studies.html"; }, true);
      } else if (/^© \d{4} KRZYSZTOF MIOTK/.test(t) && /POLITYKA PRYWATNOŚCI/.test(t)) {
        if (d._kmCopy) return;
        d._kmCopy = 1;
        d.innerHTML = t.replace(/POLITYKA PRYWATNOŚCI/, '<a href="/polityka-prywatnosci/" style="color: inherit; text-decoration: none; cursor: pointer;">POLITYKA PRYWATNOŚCI</a>')
          .replace(/QUALE\.AGENCY ?↗?/, '<a href="https://quale.agency/" target="_blank" rel="noopener" style="color: inherit; text-decoration: none; cursor: pointer;">QUALE.AGENCY ↗</a>');
      } else if (/politykę prywatności/.test(t) && t.length < 220 && !d.querySelector("a")) {
        if (d._kmPriv) return;
        d._kmPriv = 1;
        var esc9 = t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
        d.innerHTML = esc9.replace(/politykę prywatności/, '<a href="/polityka-prywatnosci/" style="color: inherit; text-decoration: underline;">politykę prywatności</a>');
      } else if (/^quale\.agency$/i.test(t) || /^QUALE\.AGENCY/.test(t)) {
        var q = climb(d, function (x) { return /background-color|border/.test((x.getAttribute && x.getAttribute("style")) || ""); });
        if (q._kmQual) return;
        q._kmQual = 1;
        q.style.cursor = "pointer";
        q.addEventListener("click", function (e) { e.stopPropagation(); window.open("https://quale.agency/", "_blank", "noopener"); }, true);
      }
    });
    /* ikony social w stopce */
    var SOC = { linkedin: "https://www.linkedin.com/in/miotkkrzysztof/", instagram: "https://www.instagram.com/krzysiek_miotk/" };
    document.querySelectorAll('svg[data-icon-name="linkedin"], svg[data-icon-name="instagram"]').forEach(function (ic) {
      if (ic._kmSoc) return;
      ic._kmSoc = 1;
      var url = SOC[ic.getAttribute("data-icon-name")];
      ic.style.cursor = "pointer";
      ic.addEventListener("click", function (e) { e.stopPropagation(); window.open(url, "_blank", "noopener"); });
    });
  })();

  /* --- 4m0. Formularze na stronie Kontakt (prawdziwe pola + walidacja; zapis do Google Sheet przez webhook, fallback mailto) --- */
  (function () {
    var MAIL = "krzysiek@quale.agency";
    /* URL aplikacji internetowej Apps Script (narzedzia/google-sheet-webhook.gs). Pusty = fallback mailto. */
    var FORMS_WEBHOOK = KM_FORMS_WEBHOOK;
    var USLUGI_OPT = ["Badania UX", "Strategia w biznesie", "Zewnętrzny Dyrektor UX", "Segmentacja klientów", "Audyt UX", "Konsultacje i mentoring", "Wystąpienia i szkolenia", "Jeszcze nie wiem"];
    document.querySelectorAll('[data-pencil-name="form"]').forEach(function (form) {
      if (form._km) return;
      form._km = 1;
      var fields = [];
      form.querySelectorAll(TXT).forEach(function (box) {
        var st = box.getAttribute("style") || "";
        if (!/border: 1px solid (#d0d0d9|rgb\(208,\s*208,\s*217\))/i.test(st)) return;
        var group = box.parentElement;
        var label = null;
        Array.prototype.forEach.call(group.children, function (d) {
          if (!label && d !== box && d.children.length === 0 && /Nexa/.test(d.getAttribute("style") || "")) label = d;
        });
        var lt = label ? (label.textContent || "").replace(/ /g, " ").trim() : "";
        var required = /\*\s*$/.test(lt);
        var name = (box.getAttribute("data-pencil-name") || "").toLowerCase();
        var phLeaf = box.querySelector("div");
        var ph = phLeaf ? (phLeaf.textContent || "").replace(/ /g, " ").trim() : "";
        var isMail = /e-mail/i.test(lt);
        var kind = name === "select" ? "select" : (name === "textarea" || box.offsetHeight >= 100 ? "textarea" : "input");
        box.innerHTML = "";
        var ctl;
        if (kind === "select") {
          ctl = document.createElement("select");
          var o0 = document.createElement("option");
          o0.value = ""; o0.textContent = "Wybierz usługę…";
          ctl.appendChild(o0);
          USLUGI_OPT.forEach(function (u) {
            var o = document.createElement("option");
            o.value = u; o.textContent = u;
            ctl.appendChild(o);
          });
        } else {
          ctl = document.createElement(kind === "textarea" ? "textarea" : "input");
          if (kind === "input") ctl.type = isMail ? "email" : "text";
          ctl.placeholder = ph;
        }
        ctl.className = "km-field";
        if (kind === "textarea") ctl.style.height = "100%";
        if (kind === "select") ctl.style.cssText = "width:100%;height:100%;border:0;outline:0;background:transparent;font-family:Inter,system-ui,sans-serif;font-size:16px;color:#15172C;padding:0 12px;";
        ctl.setAttribute("aria-label", lt.replace(/\s*\*\s*$/, "") || ph);
        if (required) ctl.setAttribute("aria-required", "true");
        if (!/padding/.test(st) && kind !== "select") box.style.padding = "12px 16px";
        box.classList.add("km-kbox");
        box.style.overflow = "visible";
        box.appendChild(ctl);
        box.addEventListener("click", function () { ctl.focus(); });
        ctl.addEventListener("input", function () {
          box.classList.remove("km-invalid");
          var e2 = group.querySelector(".km-form-err");
          if (e2) e2.remove();
        });
        fields.push({ box: box, group: group, ctl: ctl, required: required, isMail: isMail, label: lt.replace(/\s*\*\s*$/, "").trim() || ph });
      });
      if (!fields.length) return;
      var btn = form.querySelector('[data-pencil-name="button"]');
      var subject = btn ? (btn.textContent || "").trim() : "Formularz kontaktowy";
      function mark(f, msg) {
        f.box.classList.add("km-invalid");
        if (!f.group.querySelector(".km-form-err")) {
          var d = document.createElement("div");
          d.className = "km-form-err";
          d.setAttribute("role", "alert");
          d.textContent = msg;
          f.group.appendChild(d);
        }
      }
      function submit() {
        form.querySelectorAll(".km-form-err").forEach(function (x) { x.remove(); });
        form.querySelectorAll(".km-invalid").forEach(function (x) { x.classList.remove("km-invalid"); });
        var bad = false;
        fields.forEach(function (f) {
          var v = (f.ctl.value || "").trim();
          if (f.required && !v) { mark(f, "To pole jest wymagane."); bad = true; }
          else if (f.isMail && v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) { mark(f, "Podaj poprawny adres e-mail."); bad = true; }
        });
        if (bad) {
          var fb = form.querySelector(".km-invalid");
          if (fb) { fb.scrollIntoView({ block: "center", behavior: "smooth" }); var ff = fb.querySelector(".km-field"); if (ff) ff.focus(); }
          return;
        }
        var ok = form.querySelector(".km-form-ok");
        if (!ok) {
          ok = document.createElement("div");
          ok.className = "km-form-ok";
          ok.setAttribute("role", "status");
          form.appendChild(ok);
        }
        if (FORMS_WEBHOOK) {
          var isWycena = /wycen/i.test(subject);
          var data = new URLSearchParams();
          data.set("form", isWycena ? "wycena" : "kontakt");
          data.set("zrodlo", location.pathname.split("/").pop() + " — " + subject);
          fields.forEach(function (f) {
            var l = (f.label || "").toLowerCase();
            var v = (f.ctl.value || "").trim();
            var key =
              /imię i nazwisko/.test(l) ? "imie_nazwisko" :
              /^imię/.test(l) ? "imie" :
              /e-mail|mail/.test(l) ? "email" :
              /strona www|aplikacji/.test(l) ? "strona_www" :
              /stanowisko/.test(l) ? "stanowisko" :
              /produkt|usług/.test(l) ? "usluga" :
              /grup/.test(l) ? "grupa_docelowa" :
              /cel/.test(l) ? "cel_biznesowy" :
              isWycena ? "opis" : "wiadomosc";
            data.set(key, v);
          });
          fetch(FORMS_WEBHOOK, { method: "POST", mode: "no-cors", body: data })
            .then(function () {
              ok.textContent = "Dzięki! Wiadomość zapisana — odezwę się najszybciej, jak się da.";
              if (window.kmTrack) window.kmTrack("generate_lead", { form: isWycena ? "wycena" : "kontakt" });
              fields.forEach(function (f) { f.ctl.value = ""; });
            })
            .catch(function () {
              window.location.href = "mailto:" + MAIL + "?subject=" + encodeURIComponent("Strona — " + subject);
              ok.textContent = "Nie udało się zapisać — otwieram Twój program pocztowy. Możesz też napisać na " + MAIL + ".";
            });
          return;
        }
        var body = fields.map(function (f) { return f.label + ": " + (f.ctl.value || "").trim(); }).join("\n");
        window.location.href = "mailto:" + MAIL + "?subject=" + encodeURIComponent("Strona — " + subject) + "&body=" + encodeURIComponent(body);
        ok.textContent = "Otwieram Twój program pocztowy — jeśli nic się nie wydarzyło, napisz na " + MAIL + ".";
      }
      if (btn) {
        btn.style.cursor = "pointer";
        btn.style.width = "100%";
        btn.style.alignSelf = "stretch";
        btn.classList.add("km-metal-fx");
        btn.classList.add("km-rock-icon");
        btn.classList.add("km-ghost-hover");
        btn.addEventListener("click", submit);
      }
      fields.forEach(function (f) {
        f.ctl.addEventListener("keydown", function (e) {
          if (e.key === "Enter" && f.ctl.tagName === "INPUT") { e.preventDefault(); submit(); }
        });
      });
    });
  })();

  /* --- 4m. Formularz pytań: prawdziwe pola + walidacja + wysyłka mailem --- */
  (function () {
    var MAILTO = "krzysiek@quale.agency";
    var boxes = Array.prototype.slice.call(document.querySelectorAll('[data-pencil-name="Input"]'));
    if (!boxes.length) return;
    function labelFor(box) {
      var p = box.parentElement, prev = box.previousElementSibling;
      while (!prev && p && p !== document.body) { prev = p.previousElementSibling; p = p.parentElement; }
      return prev ? (prev.textContent || "").replace(/\u00A0/g, " ").trim() : "";
    }
    var panels = [];
    boxes.forEach(function (box) {
      var label = labelFor(box);
      var isEmail = /mail/i.test(label);
      var content = box.querySelector('[data-pencil-name="Content"]') || box;
      var field = document.createElement(isEmail ? "input" : "textarea");
      field.className = "km-field";
      field.setAttribute("aria-label", label || (isEmail ? "Adres e-mail" : "Treść wiadomości"));
      if (isEmail) {
        field.type = "email";
        field.name = "email";
        field.autocomplete = "email";
        field.inputMode = "email";
        field.placeholder = "jan@firma.pl";
      } else {
        field.name = "message";
        field.rows = 1;
        field.placeholder = "Napisz, w czym mogę pomóc…";
        field.addEventListener("input", function () {
          field.style.height = "auto";
          field.style.height = Math.min(220, Math.max(24, field.scrollHeight)) + "px";
        });
      }
      field.required = true;
      content.style.height = "auto";
      content.style.minHeight = "24px";
      content.appendChild(field);
      box.style.cursor = "text";
      box.addEventListener("click", function () { field.focus(); });
      box._kmField = field;
      var panel = box;
      for (var i = 0; i < 5 && panel && panel !== document.body; i++) {
        panel = panel.parentElement;
        if (panel && panel.querySelectorAll('[data-pencil-name="Input"]').length >= 1 && /Zadaj mi pytanie|Wyślij/i.test(panel.textContent || "")) break;
      }
      if (panel && panels.indexOf(panel) === -1) panels.push(panel);
    });
    function errFor(box) {
      var e = box._kmErr;
      if (!e) {
        e = document.createElement("div");
        e.className = "km-form-err";
        e.setAttribute("role", "alert");
        box.parentNode.insertBefore(e, box.nextSibling);
        box._kmErr = e;
      }
      return e;
    }
    function clearErr(box) {
      box.classList.remove("km-invalid");
      box._kmField.removeAttribute("aria-invalid");
      if (box._kmErr) box._kmErr.textContent = "";
    }
    function setErr(box, msg) {
      box.classList.add("km-invalid");
      box._kmField.setAttribute("aria-invalid", "true");
      errFor(box).textContent = msg;
    }
    panels.forEach(function (panel) {
      var pBoxes = Array.prototype.slice.call(panel.querySelectorAll('[data-pencil-name="Input"]'));
      var btnLeaf = null;
      Array.prototype.forEach.call(panel.querySelectorAll(TXT), function (el) {
        if (!btnLeaf && el.children.length === 0 && /^(Zadaj mi pytanie|Wyślij wiadomość|Wyślij)$/i.test((el.textContent || "").replace(/\u00A0/g, " ").trim())) btnLeaf = el;
      });
      var clickable = btnLeaf ? btnLeaf.parentElement : null;
      function submit() {
        var ok = true, email = "", msg = "";
        pBoxes.forEach(function (box) {
          clearErr(box);
          var f = box._kmField;
          var v = (f.value || "").trim();
          if (f.type === "email") {
            email = v;
            if (!v) { setErr(box, "Podaj adres e-mail — na niego odpowiem."); ok = false; }
            else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) { setErr(box, "Ten adres wygląda na niepełny — sprawdź literówkę."); ok = false; }
          } else {
            msg = v;
            if (!v) { setErr(box, "Napisz chociaż zdanie — o co chcesz zapytać?"); ok = false; }
          }
        });
        if (!ok) {
          var firstBad = pBoxes.filter(function (b) { return b.classList.contains("km-invalid"); })[0];
          if (firstBad) firstBad._kmField.focus();
          return;
        }
        var okMsg = panel.querySelector(".km-form-ok");
        if (!okMsg) {
          okMsg = document.createElement("div");
          okMsg.className = "km-form-ok";
          okMsg.setAttribute("role", "status");
          var last = pBoxes[pBoxes.length - 1];
          (last._kmErr || last).parentNode.appendChild(okMsg);
        }
        if (KM_FORMS_WEBHOOK) {
          var data = new URLSearchParams();
          data.set("form", "kontakt");
          data.set("email", email);
          data.set("wiadomosc", msg);
          data.set("zrodlo", location.pathname.split("/").pop() + " — Zadaj mi pytanie");
          fetch(KM_FORMS_WEBHOOK, { method: "POST", mode: "no-cors", body: data })
            .then(function () {
              okMsg.textContent = "Dzięki! Pytanie zapisane — odpowiem na podany adres.";
              if (window.kmTrack) window.kmTrack("generate_lead", { form: "pytanie" });
              pBoxes.forEach(function (box) { box._kmField.value = ""; });
            })
            .catch(function () {
              window.location.href = "mailto:" + MAILTO + "?subject=" + encodeURIComponent("Pytanie ze strony krzysztofmiotk.pl") + "&body=" + encodeURIComponent(msg + "\n\n—\nOdpowiedz na: " + email);
              okMsg.textContent = "Nie udało się zapisać — otwieram Twój program pocztowy. Możesz też napisać na " + MAILTO + ".";
            });
          return;
        }
        window.location.href = "mailto:" + MAILTO + "?subject=" + encodeURIComponent("Pytanie ze strony krzysztofmiotk.pl") + "&body=" + encodeURIComponent(msg + "\n\n—\nOdpowiedz na: " + email);
        okMsg.textContent = "Otwieram Twój program pocztowy z gotową wiadomością — wystarczy kliknąć „Wyślij”.";
      }
      pBoxes.forEach(function (box) {
        box._kmField.addEventListener("keydown", function (e) {
          if (e.key === "Enter" && box._kmField.tagName === "INPUT") { e.preventDefault(); submit(); }
        });
        box._kmField.addEventListener("input", function () { clearErr(box); });
      });
      if (clickable) {
        clickable.style.cursor = "pointer";
        clickable.classList.add("km-metal-fx");
        clickable.classList.add("km-rock-icon");
        clickable.classList.add("km-ghost-hover");
        clickable.addEventListener("click", submit);
      }
    });
  })();

  /* --- 4c. Dryfujący akcent na stronach usług: button „Umów się na rozmowę" → panel rezerwacji (kmKalendarz) ---
     Przypięty w prawym dolnym rogu (decyzja Krzysztofa 27.12.2026). Wcześniej stał u góry, pod przyklejonym nagłówkiem,
     i wystawał z niego tylko wąski pasek. Widać go od końca pierwszego widoku do sekcji opinii. --- */
  (function () {
    var OFFER_PAGE = /(^|\/)(badania-ux|strategia-w-biznesie|segmentacja-klientow|audyt-ux|konsultacje-i-mentoring|dyrektor-ux|wystapienia-i-szkolenia)\.html$/;
    var existing = document.querySelector('[data-pencil-name="div - float"]');
    if (existing) existing.style.display = "none";
    if (isMob || !OFFER_PAGE.test(location.pathname)) return;
    var float = document.createElement("div");
    float.className = "km-cal-cta is-hidden";
    float.setAttribute("role", "button");
    float.setAttribute("tabindex", "0");
    float.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") kmKalendarz(e); });
    float.textContent = "Umów się na rozmowę";
    document.body.appendChild(float);
    float.addEventListener("click", kmKalendarz);

    var target = null;
    document.querySelectorAll(TXT).forEach(function (el) {
      if (!target && el.children.length === 0 && /^(Co mówią klienci|Opinie po wystąpieniach)$/.test((el.textContent || "").trim())) target = el;
    });
    if (target) {
      var sec = target;
      for (var i = 0; i < 5 && sec.parentElement; i++) {
        sec = sec.parentElement;
        if ((sec.getAttribute("data-pencil-name") || "") === "section" || sec.offsetHeight > 600) break;
      }
      target = sec;
    }
    var hero = document.querySelector('[data-pencil-name="section"]');
    function syncFloat() {
      var f = float.getBoundingClientRect();
      var afterHero = true;
      if (hero) afterHero = hero.getBoundingClientRect().bottom < 110; /* pierwszy widok z własnymi przyciskami schował się pod nagłówkiem */
      var beforeEnd = true;
      if (target) beforeEnd = target.getBoundingClientRect().top > f.bottom + 40;
      float.classList.toggle("is-hidden", !(afterHero && beforeEnd));
    }
    window.addEventListener("scroll", syncFloat, { passive: true });
    window.addEventListener("resize", syncFloat);
    syncFloat();
  })();

  /* --- 4u. Strony usług: ruch w grafikach pierwszego widoku i na osi kroków (HTML w plikach stron, style: km-us-* w pen-fx.css) ---
     Każda animacja gra raz, gdy element wejdzie w widok. Bez JS i przy ograniczonym ruchu wszystko stoi od razu na miejscu. */
  (function () {
    if (reduced || !("IntersectionObserver" in window)) return;
    function raz(el, prog, fn) {
      new IntersectionObserver(function (w, o) {
        w.forEach(function (x) { if (x.isIntersecting) { o.disconnect(); fn(); } });
      }, { threshold: prog }).observe(el);
    }
    /* segmentacja: kropki rozsypane po wykresie układają się w trzy segmenty */
    var seg = document.querySelector(".km-us-fig--seg");
    if (seg) {
      var kropki = Array.prototype.slice.call(seg.querySelectorAll(".km-us-seg-k"));
      kropki.forEach(function (k) {
        var s = (k.getAttribute("data-s") || "").split(",");
        k._kmCel = k.style.transform;
        k._kmKolor = k.getAttribute("fill");
        if (s.length === 2) k.style.transform = "translate(" + s[0] + "px," + s[1] + "px)";
        k.style.fill = "#B9B6C9";
      });
      seg.classList.add("is-czeka");
      raz(seg, 0.3, function () {
        setTimeout(function () {
          seg.classList.add("is-ruch");
          void seg.offsetWidth;
          seg.classList.remove("is-czeka");
          kropki.forEach(function (k, i) { k.style.transitionDelay = (i * 7) + "ms"; k.style.transform = k._kmCel; k.style.fill = k._kmKolor; });
        }, 650);
      });
    }
    /* konsultacje: pytania klientów pojawiają się po kolei */
    var pyt = document.querySelector(".km-us-fig--pyt");
    if (pyt) {
      pyt.classList.add("is-czeka");
      raz(pyt, 0.4, function () {
        Array.prototype.forEach.call(pyt.querySelectorAll("li"), function (li, i) { li.style.transitionDelay = (350 + i * 380) + "ms"; });
        pyt.classList.add("is-ruch");
        void pyt.offsetWidth;
        pyt.classList.remove("is-czeka");
      });
    }
    /* oś kroków (strategia i segmentacja): linia i numery zapalają się krok po kroku */
    Array.prototype.forEach.call(document.querySelectorAll(".km-str-o, .km-us-os"), function (os) {
      os.classList.add("km-os-czeka");
      void os.offsetWidth;
      os.classList.add("km-os-anim");
      raz(os, isMob ? 0.2 : 0.5, function () {
        Array.prototype.forEach.call(os.children, function (li, i) { setTimeout(function () { li.classList.add("km-os-juz"); }, i * 230); });
      });
    });
  })();

  /* --- 5. Reveal przy scrollu --- */
  var main = document.querySelector('[data-pencil-name="main"]') || document.body;
  var sections = Array.prototype.slice.call(main.children);
  /* Oferta: większość sekcji leży obok <main>, a nie w nim, więc jako jedyna strona nie miała wejść sekcji */
  if (/(^|\/)uslugi\.html$/.test(location.pathname) && main.parentElement && main !== document.body) {
    Array.prototype.forEach.call(main.parentElement.children, function (el) {
      if (el !== main && el.tagName === "DIV" && !/km-nav-wrap/.test(el.className || "") && el.getAttribute("data-pencil-name") !== "Footer") sections.push(el);
    });
  }
  sections = sections.filter(function (el) {
    return el.offsetHeight > 100;
  });
  var revealTargets = [];
  sections.forEach(function (sec) {
    Array.prototype.slice.call(sec.children).forEach(function (child) {
      if (child.offsetHeight > 40 && child.offsetHeight < 2200) revealTargets.push(child);
    });
  });
  if (!reduced && "IntersectionObserver" in window && revealTargets.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
      if (window.__kmBleedReveal) window.__kmBleedReveal();
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealTargets.forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top > window.innerHeight) { el.classList.add("km-reveal"); io.observe(el); }
    });
    if (window.__kmBleedReveal) window.__kmBleedReveal();
  }

  /* --- 6. Lawendowe taśmy/markery — wjazd scaleX --- */
  document.querySelectorAll('[style*="#A399FD"], [style*="163, 153, 253"]').forEach(function (el) {
    var st = el.getAttribute("style") || "";
    if (!/background[^;]*(#A399FD|163,\s*153,\s*253)/i.test(st)) return;
    if (el.offsetHeight > 90 || el.offsetWidth < 30) return;
    if (el.querySelector("svg") || el.tagName === "svg" || el.tagName === "path") return;
    el.classList.add("km-tape", "km-tape-hidden");
  });
  if (!reduced && "IntersectionObserver" in window) {
    var tio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.remove("km-tape-hidden");
          en.target.classList.add("km-tape-in");
          tio.unobserve(en.target);
        }
      });
    }, { threshold: 0.5 });
    document.querySelectorAll(".km-tape").forEach(function (el) { tio.observe(el); });
  } else {
    document.querySelectorAll(".km-tape").forEach(function (el) { el.classList.remove("km-tape-hidden"); });
  }
})();

/* --- 4z. Prawdziwe linki i klawiatura (SEO + WCAG 2.1.1) ---
   Na końcu, po wszystkich heurystykach opartych na „liściach” DOM:
   1) napisy z navMap (menu, stopka, okruszki) dostają w środku <a href> – Google przechodzi po linkach;
   2) pozostałe klikalne elementy (cursor: pointer, bez linku w środku) dostają tabindex i Enter/Spację. */
(function () {
  function run() {
    document.querySelectorAll(".km-link-fx").forEach(function (el) {
      var h = el._kmNavHref;
      if (!h || el._kmA || el.children.length || el.closest("a")) return;
      var a = document.createElement("a");
      a.href = h;
      a.className = "km-a";
      a.textContent = el.textContent;
      el.textContent = "";
      el.appendChild(a);
      el._kmA = 1;
    });
    document.querySelectorAll("body *").forEach(function (el) {
      if (el._kmKb || el.closest("a, button, [data-km-kb], [data-km-kb-in]")) return;
      if (/^(A|BUTTON|INPUT|TEXTAREA|SELECT|LABEL|OPTION|svg|path|IFRAME)$/i.test(el.tagName)) return;
      if (getComputedStyle(el).cursor !== "pointer" || !el.offsetParent && getComputedStyle(el).position !== "fixed") return;
      /* klikalny blok z linkiem w środku (np. karta usługi): link wystarczy, reszta karty bez osobnych przystanków */
      if (el.querySelector("a, button, input, textarea, select, iframe")) { el.setAttribute("data-km-kb-in", ""); return; }
      el._kmKb = 1;
      el.setAttribute("data-km-kb", "");
      el.setAttribute("tabindex", "0");
      if (!el.getAttribute("role")) el.setAttribute("role", "link");
      el.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); el.click(); }
      });
    });
  }
  function later() { setTimeout(run, 0); setTimeout(run, 2500); }
  if (document.readyState === "complete") later(); else window.addEventListener("load", later);
})();

/* --- Analityka: GA4 dopiero po zgodzie na statystykę w Cookiebocie + zdarzenia do GA4 i Clarity.
       Clarity ładuje snippet w <head> (Cookiebot, statistics). Do zdarzeń nie przekazujemy danych osobowych. --- */
(function () {
  "use strict";
  var GA_ID = "G-NWM71DXRFY";
  var on = false, loaded = false;
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };

  window.kmTrack = function (name, params) {
    if (!on) return;
    var p = params || {};
    p.page = location.pathname;
    window.gtag("event", name, p);
    if (window.clarity) window.clarity("event", name);
  };

  function start() {
    on = true;
    window["ga-disable-" + GA_ID] = false;
    window.clarity = window.clarity || function () { (window.clarity.q = window.clarity.q || []).push(arguments); };
    window.clarity("consentv2", { ad_Storage: "denied", analytics_Storage: "granted" });
    if (loaded) return;
    loaded = true;
    window.gtag("consent", "default", { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
    window.gtag("js", new Date());
    window.gtag("config", GA_ID);
    var sc = document.createElement("script");
    sc.async = true;
    sc.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
    document.head.appendChild(sc);
  }
  function stop() {
    if (!on) return;
    on = false;
    window["ga-disable-" + GA_ID] = true;
    if (window.clarity) window.clarity("consentv2", { ad_Storage: "denied", analytics_Storage: "denied" });
    var root = location.hostname.split(".").slice(-2).join(".");
    document.cookie.split(";").forEach(function (c) {
      var n = c.split("=")[0].trim();
      if (!/^(_ga|_clck|_clsk)/.test(n)) return;
      ["", "; domain=." + root].forEach(function (d) {
        document.cookie = n + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/" + d;
      });
    });
  }
  function sync() {
    var cb = window.Cookiebot;
    if (cb && cb.consent && cb.consent.statistics) start(); else stop();
  }
  ["CookiebotOnConsentReady", "CookiebotOnAccept", "CookiebotOnDecline"].forEach(function (n) { window.addEventListener(n, sync); });
  sync();

  document.addEventListener("click", function (e) {
    var t = e.target && e.target.closest ? e.target : null;
    if (!t) return;
    if (t.closest('a[href^="mailto:"]')) { window.kmTrack("email_click"); return; }
    var s = t.closest("summary"), d = s && s.parentElement;
    if (d && d.tagName === "DETAILS" && !d.open) {
      window.kmTrack("faq_open", { question: (s.textContent || "").trim().slice(0, 100) });
    }
  }, true);

  /* Calendly (kalendarz na stronie i popup) zgłasza wybór terminu i rezerwację przez postMessage */
  window.addEventListener("message", function (e) {
    if (e.origin !== "https://calendly.com" || !e.data || typeof e.data.event !== "string") return;
    if (e.data.event === "calendly.date_and_time_selected") window.kmTrack("calendly_time_selected");
    if (e.data.event === "calendly.event_scheduled") window.kmTrack("calendly_booked");
  });
})();
