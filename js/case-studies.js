/* Lista case studies: filtr „Co chcesz osiągnąć?” i branże.
   Karty są gotowe w HTML (narzedzia/strony/generuj.mjs + lista-case-studies.json), skrypt tylko je pokazuje i ukrywa.
   Projekt może mieć kilka celów i kilka branż. Adres ?tag=<branża> (ze strony case study) włącza filtr branży. */
(function () {
  "use strict";
  var root = document.querySelector(".cs");
  if (!root) return;
  var all = function (sel) { return Array.prototype.slice.call(root.querySelectorAll(sel)); };
  var cards = all(".cs-card"), goalBtns = all(".cs-goals button"), tagBtns = all(".cs-chips button");
  var count = root.querySelector(".cs-count span"), clear = root.querySelector(".cs-count button");
  var goal = "", tag = "";

  function has(card, key, value) { return !value || (card.getAttribute(key) || "").split("|").indexOf(value) !== -1; }
  function hits(g, t) { return cards.filter(function (c) { return has(c, "data-cele", g) && has(c, "data-branze", t); }); }
  function word(n) { return n === 1 ? "projekt" : n % 10 > 1 && n % 10 < 5 && (n % 100 < 10 || n % 100 > 20) ? "projekty" : "projektów"; }

  function draw() {
    var on = hits(goal, tag);
    cards.forEach(function (c) {
      c.hidden = on.indexOf(c) === -1;
      /* nieparzysta liczba kart: pierwsza na całą szerokość, żeby nie zostało puste miejsce */
      c.classList.toggle("cs-wide", c === on[0] && on.length % 2 === 1);
    });
    goalBtns.forEach(function (b) { b.setAttribute("aria-pressed", String(b.value === goal)); });
    tagBtns.forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.value === tag));
      b.disabled = !hits(goal, b.value).length;
    });
    count.textContent = on.length + " " + word(on.length);
    clear.hidden = !goal && !tag;
  }

  goalBtns.forEach(function (b) {
    b.addEventListener("click", function () {
      goal = goal === b.value ? "" : b.value;
      if (!hits(goal, tag).length) tag = "";
      draw();
    });
  });
  tagBtns.forEach(function (b) { b.addEventListener("click", function () { tag = b.value; draw(); }); });
  clear.addEventListener("click", function () { goal = tag = ""; draw(); tagBtns[0].focus(); });

  var q = (new URLSearchParams(location.search).get("tag") || "").toLowerCase();
  if (q) tagBtns.forEach(function (b) { if (b.value && q.split(/\s*,\s*/).indexOf(b.value.toLowerCase()) !== -1) tag = tag || b.value; });
  draw();
})();
