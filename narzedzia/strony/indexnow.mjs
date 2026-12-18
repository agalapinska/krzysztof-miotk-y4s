// IndexNow: zgłasza Bingowi (i innym wyszukiwarkom IndexNow) strony zmienione między dwoma commitami.
// Użycie: node narzedzia/strony/indexnow.mjs <commit_przed> <commit_po>
// Klucz leży w pliku /<klucz>.txt w katalogu głównym strony (nie usuwać, inaczej Bing odrzuci zgłoszenia).
import { execFileSync } from "node:child_process";

const SITE = "https://krzysztofmiotk.pl/";
const KEY = "a4946fe980dfbce59806fea27d696e97";
const [before, after = "HEAD"] = process.argv.slice(2);
const zero = !before || /^0+$/.test(before);
const names = execFileSync("git", ["diff", "--name-only", zero ? after + "~1" : before, after], { encoding: "utf8" })
  .split("\n").map((s) => s.trim()).filter(Boolean);
// Szablony (?slug=), 404 i plik weryfikacyjny Google nie są stronami do indeksowania
const SKIP = /^(404|artykul|case-study|google[0-9a-f]+)\.html$/;
const urls = [...new Set(names.filter((f) => /\.html$/.test(f) && !f.includes("/") ? !SKIP.test(f) : /^polityka-prywatnosci\/index\.html$/.test(f))
  .map((f) => SITE + (f === "index.html" ? "" : f.replace(/index\.html$/, ""))))];
if (!urls.length) { console.log("IndexNow: brak zmienionych stron"); process.exit(0); }
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: "krzysztofmiotk.pl", key: KEY, keyLocation: SITE + KEY + ".txt", urlList: urls }),
});
console.log("IndexNow:", res.status, urls.length, "adresów");
urls.forEach((u) => console.log(" ", u));
// 200/202 = przyjęte; 403 = klucz jeszcze niewidoczny na stronie (pierwsze wdrożenie) – nie przerywamy przebiegu
if (res.status >= 400 && res.status !== 403) process.exitCode = 1;
