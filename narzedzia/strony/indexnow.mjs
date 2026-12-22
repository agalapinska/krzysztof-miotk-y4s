// IndexNow: zgłasza Bingowi (i innym wyszukiwarkom IndexNow) strony zmienione między dwoma commitami.
// Użycie: node narzedzia/strony/indexnow.mjs <commit_przed> <commit_po>
// Klucz leży w pliku /<klucz>.txt w katalogu głównym strony (nie usuwać, inaczej Bing odrzuci zgłoszenia).
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";

const SITE = "https://krzysztofmiotk.pl/";
const KEY = "a4946fe980dfbce59806fea27d696e97";
const [before, after = "HEAD"] = process.argv.slice(2);
// brak „przed” (ręczne uruchomienie, pierwszy push) albo commit nieznany po force-pushu → porównaj z rodzicem
const known = (c) => { try { execFileSync("git", ["cat-file", "-e", c + "^{commit}"], { stdio: "ignore" }); return true; } catch { return false; } };
const base = before && !/^0+$/.test(before) && known(before) ? before : after + "~1";
const names = execFileSync("git", ["diff", "--name-only", base, after], { encoding: "utf8" })
  .split("\n").map((s) => s.trim()).filter(Boolean);
// Szablony (?slug=), 404 i plik weryfikacyjny Google nie są stronami do indeksowania
const SKIP = /^(404|artykul|case-study|google[0-9a-f]+)\.html$/;
// strony ukryte (noindex) nie są zgłaszane
const noindex = (f) => existsSync(f) && /<meta name="robots" content="noindex/.test(readFileSync(f, "utf8"));
const urls = [...new Set(names.filter((f) => !noindex(f)).filter((f) => /\.html$/.test(f) && !f.includes("/") ? !SKIP.test(f) : /^polityka-prywatnosci\/index\.html$/.test(f))
  .map((f) => SITE + (f === "index.html" ? "" : f.replace(/index\.html$/, ""))))];
if (!urls.length) { console.log("IndexNow: brak zmienionych stron"); process.exit(0); }
const send = () => fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: "krzysztofmiotk.pl", key: KEY, keyLocation: SITE + KEY + ".txt", urlList: urls }),
});
// 403 = Bing nie widzi jeszcze pliku klucza (GitHub Pages wdraża do ~7 min) – ponawiamy kilka razy
let res = await send();
for (let i = 0; i < 4 && res.status === 403; i++) { await new Promise((r) => setTimeout(r, 90000)); res = await send(); }
console.log("IndexNow:", res.status, urls.length, "adresów");
urls.forEach((u) => console.log(" ", u));
// 200/202 = przyjęte
if (res.status >= 400) process.exitCode = 1;
