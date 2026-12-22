// Wstawia na stronę usługi sekcję „FAQ i ceny” z pliku markdown (zaakceptowana treść, słowo w słowo).
// Użycie: node narzedzia/faq/wstaw-faq.mjs <strona.html> <tresc.md>
// Format pliku: „## nagłówek”, tabela „| … |”, „### pytanie” + akapity odpowiedzi, „> cytat”.
// Sekcja ląduje nad „Bezpośredni kontakt”, między znacznikami <!--km-faq-->, więc ponowne uruchomienie ją podmienia.
// Style są w <head> tej strony (<!--km-faq-css-->), a dane FAQPage obok bloku <!--km-ld--> generatora (generuj.mjs ich nie rusza).
import { readFileSync, writeFileSync } from "node:fs";

const [strona, plikMd] = process.argv.slice(2);
if (!strona || !plikMd) { console.error("Użycie: node wstaw-faq.mjs <strona.html> <tresc.md>"); process.exit(1); }
const SITE = "https://krzysztofmiotk.pl/";
const md = readFileSync(plikMd, "utf8").replace(/\r\n?/g, "\n").trim();

// --- te same reguły tekstu co w generuj.mjs ---
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const LINK = /\[([^\]\n]+)\]\(((?:https?:\/\/)[^)\s]+|[a-z0-9][a-z0-9-]*\.html(?:#[\w-]+)?)\)/g;
function rich(s) {
  const nb = /(^|[\s („>])([aiouwzAIOUWZ]) /g;
  s = s.replace(nb, "$1$2\u00a0").replace(nb, "$1$2\u00a0");
  s = s.replace(/(\d) (?=\d{3}(?!\d))/g, "$1\u00a0").replace(/(\d) (h|zł|tys\.|mln|dni|tygodnie|tygodni|miesiące|miesięcy)(?![\p{L}])/gu, "$1\u00a0$2"); // liczba nie odrywa się od jednostki
  return esc(s).replace(/\u00a0/g, "&nbsp;").replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(LINK, (m, t, u) => {
    const wew = u.startsWith(SITE) || !/^https?:/.test(u);
    const href = u.startsWith(SITE) ? u.slice(SITE.length) || "./" : u;
    return `<a href="${href.replace(/"/g, "&quot;")}"${wew ? "" : ' target="_blank" rel="noopener"'}>${t}</a>`;
  });
}
const plain = (s) => s.replace(/\*\*/g, "").replace(LINK, "$1").replace(/\s+/g, " ").trim();

// --- markdown → klocki ---
const H2 = 'margin: 0; box-sizing: border-box; color: #15172c; font-family: Nexa, system-ui, sans-serif; font-size: 40px; font-style: normal; font-weight: 400; letter-spacing: 0px; line-height: 44px; text-align: left; width: 100%';
const html = [], pytania = [];
let q = null, ostatniH2 = "", nrPytania = 0;
const zamknij = () => { if (q) { html.push(`      <details class="km-faq-q"${++nrPytania === 1 ? " open" : ""}>\n        <summary><h3>${rich(q.q)}</h3></summary>\n        <div class="km-faq-a">\n${q.html.join("\n")}\n        </div>\n      </details>`); q = null; } };
for (const blok of md.split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean)) {
  if (blok.startsWith("## ")) { zamknij(); ostatniH2 = blok.slice(3).trim(); html.push(`      <h2 class="km-faq-h" style="${H2}">${rich(ostatniH2)}</h2>`); continue; }
  if (blok.startsWith("### ")) { zamknij(); q = { q: blok.slice(4).trim(), html: [], txt: [] }; pytania.push(q); continue; }
  const linie = blok.split("\n").map((l) => l.trim());
  if (linie.every((l) => l.startsWith("|"))) {
    const wiersze = linie.filter((l) => !/^\|[\s:|-]+\|$/.test(l)).map((l) => l.replace(/^\||\|$/g, "").split("|").map((c) => c.trim()));
    const [glowa, ...reszta] = wiersze;
    html.push(`      <table class="km-faq-tab">\n        <thead><tr>${glowa.map((c) => `<th scope="col">${rich(c)}</th>`).join("")}</tr></thead>\n        <tbody>\n${reszta.map((w) => `          <tr>${w.map((c, i) => `<td data-k="${esc(glowa[i] || "")}">${rich(c)}</td>`).join("")}</tr>`).join("\n")}\n        </tbody>\n      </table>`);
    // tabela też trafia do FAQPage: pytaniem jest nagłówek nad nią, odpowiedzią wiersze w jednym zdaniu każdy
    pytania.push({ q: ostatniH2, html: [], txt: reszta.map((w) => `${plain(w[0])}: ${w.slice(1).map((c, i) => `${plain(glowa[i + 1]).toLowerCase()} ${plain(c)}`).join(", ")}.`), tabela: true });
    continue;
  }
  if (!q) { html.push(`      <p class="km-faq-p">${rich(linie.join(" "))}</p>`); continue; }
  if (linie.every((l) => l.startsWith(">"))) {
    const t = linie.map((l) => l.replace(/^>\s?/, "")).join(" ");
    q.html.push(`          <blockquote class="km-faq-cyt">${rich(t)}</blockquote>`); q.txt.push(plain(t));
  } else { q.html.push(`          <p>${rich(linie.join(" "))}</p>`); q.txt.push(plain(linie.join(" "))); }
}
zamknij();

const sekcja = `<!--km-faq-->
        <div data-pencil-name="FAQ i ceny" class="km-faq" id="faq">
          <section class="km-faq-in" aria-label="Ceny i najczęstsze pytania">
${html.join("\n")}
          </section>
        </div>
        <!--/km-faq-->`;

const css = `<!--km-faq-css--><style>
.km-faq{box-sizing:border-box;width:100%;padding:0 100px 80px;background:#fff}
.km-faq-in{display:block;width:900px;max-width:100%}
.km-faq-h+.km-faq-q,.km-faq-h+.km-faq-tab,.km-faq-h+.km-faq-p{margin-top:28px}
.km-faq-tab{width:100%;border-collapse:collapse;margin:0 0 72px;font-family:Inter,system-ui,sans-serif;font-size:18px;line-height:28px;color:#2B2D42}
.km-faq-tab th{text-align:left;background:#15172C;color:#fff;font-weight:600;padding:14px 18px}
.km-faq-tab td{padding:18px;border-bottom:1px solid #E3E1EC;vertical-align:top}
.km-faq-tab td+td{white-space:nowrap}
.km-faq-tab td:last-child{font-weight:600;color:#15172C}
.km-faq-q{border-bottom:1px solid #E3E1EC}
.km-faq-q summary{list-style:none;cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:24px;padding:24px 0}
.km-faq-q summary::-webkit-details-marker{display:none}
.km-faq-q summary:focus-visible{outline:2px solid #5205E7;outline-offset:4px}
.km-faq-q summary h3{margin:0;font-family:Nexa,system-ui,sans-serif;font-size:24px;font-weight:400;line-height:28px;color:#15172c}
.km-faq-q summary::after{content:"+";flex-shrink:0;width:32px;text-align:center;font-family:Inter,system-ui,sans-serif;font-size:32px;font-weight:300;line-height:28px;color:#5205E7}
.km-faq-q[open] summary::after{content:"\\2212"}
.km-faq-q summary:hover h3{color:#5205E7}
.km-faq-a{padding:0 56px 28px 0}
.km-faq-a p,.km-faq-p{margin:0 0 14px;font-family:Inter,system-ui,sans-serif;font-size:20px;line-height:32px;color:#3a3d52}
.km-faq-a p:last-child{margin-bottom:0}
.km-faq-a strong{font-weight:600;color:#15172c}
.km-faq-a a{color:#5205E7;text-decoration:underline;text-underline-offset:3px}
.km-faq-cyt{margin:6px 0 0;padding:18px 22px;border-left:4px solid #5205E7;background:#F3EEFF;font-family:Inter,system-ui,sans-serif;font-size:20px;line-height:32px;font-weight:500;color:#15172C}
.km-mob .km-faq{padding-top:56px}
.km-mob .km-faq-in{width:auto}
.km-mob .km-faq-tab{margin-bottom:48px}
.km-mob .km-faq-tab thead{display:none}
.km-mob .km-faq-tab,.km-mob .km-faq-tab tbody,.km-mob .km-faq-tab tr,.km-mob .km-faq-tab td{display:block;width:100%;box-sizing:border-box}
.km-mob .km-faq-tab tr{border-bottom:1px solid #E3E1EC;padding:14px 0}
.km-mob .km-faq-tab td{border:0;padding:4px 0;white-space:normal}
.km-mob .km-faq-tab td::before{content:attr(data-k);display:block;font-size:13px;line-height:18px;font-weight:600;color:#5205E7;text-transform:uppercase;letter-spacing:.04em}
.km-mob .km-faq-q summary{padding:20px 0;gap:16px;align-items:flex-start}
.km-mob .km-faq-a{padding:0 0 24px}
.km-mob .km-faq-a p,.km-mob .km-faq-p,.km-mob .km-faq-cyt{font-size:18px;line-height:29px}
</style><!--/km-faq-css-->`;

const ld = `<!--km-faq-ld--><script type="application/ld+json">${JSON.stringify({
  "@context": "https://schema.org", "@type": "FAQPage", "@id": SITE + strona.replace(/^.*[\\/]/, "") + "#faq", inLanguage: "pl-PL",
  mainEntity: pytania.filter((p) => p.txt.length).map((p) => ({ "@type": "Question", name: plain(p.q), acceptedAnswer: { "@type": "Answer", text: p.txt.join(" ") } })),
}).replace(/</g, "\\u003c")}</script><!--/km-faq-ld-->`;

let h = readFileSync(strona, "utf8");
const nl = h.includes("\r\n") ? "\r\n" : "\n";
const podmien = (re, blok, wstaw) => { h = re.test(h) ? h.replace(re, () => blok) : wstaw(); };
// 1) sekcja: nad „Bezpośredni kontakt” (początek jej zewnętrznego <div data-pencil-name="div">)
podmien(/<!--km-faq-->[\s\S]*?<!--\/km-faq-->/, sekcja, () => {
  const k = h.search(/<h2[^>]*>\s*Bezpośredni kontakt\s*<\/h2>/);
  if (k < 0) throw new Error("Nie znalazłem nagłówka „Bezpośredni kontakt”");
  const tlo = h.lastIndexOf("background-color: #f2f2f780", k);
  const start = h.lastIndexOf("<div", tlo);
  if (tlo < 0 || start < 0 || k - start > 2500) throw new Error("Nie znalazłem początku sekcji „Bezpośredni kontakt”");
  return h.slice(0, start) + sekcja + "\n        " + h.slice(start);
});
// 2) style i 3) dane strukturalne w <head>
podmien(/<!--km-faq-css-->[\s\S]*?<!--\/km-faq-css-->/, css, () => h.replace("</head>", css + "\n</head>"));
podmien(/<!--km-faq-ld-->[\s\S]*?<!--\/km-faq-ld-->/, ld, () => (h.includes("<!--/km-ld-->") ? h.replace("<!--/km-ld-->", "<!--/km-ld-->" + ld) : h.replace("</head>", ld + "\n</head>")));
writeFileSync(strona, h.replace(/\r?\n/g, nl));
console.log(`${strona}: sekcja FAQ wstawiona (${pytania.length} pytań w FAQPage, w tym ${pytania.filter((p) => p.tabela).length} z tabeli)`);
