// Okładki kart na liście artykułów (artykuly.html): górna część pierwszej infografiki z tekstu artykułu, 720 px szerokości.
// Uruchomienie z katalogu głównego repo:  node narzedzia/strony/miniatury.mjs
// Wymaga pakietu @napi-rs/canvas (nie jest w package.json, bo automat go nie potrzebuje):
//   npm i --no-save --prefix narzedzia/strony @napi-rs/canvas   albo   KM_CANVAS=<katalog z node_modules> node narzedzia/strony/miniatury.mjs
// Artykuł bez miniatury dostaje na liście oryginalną infografikę (cięższą), a bez infografiki jasną okładkę z kategorią.
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const { createCanvas, loadImage } = createRequire(process.env.KM_CANVAS ? join(process.env.KM_CANVAS, "x.js") : import.meta.url)("@napi-rs/canvas");
const SRC = join(ROOT, "assets/tresc"), OUT = join(ROOT, "assets/miniatury");
mkdirSync(OUT, { recursive: true });
let n = 0;
for (const slug of readdirSync(SRC)) {
  const strona = join(ROOT, `artykul-${slug}.html`);
  if (!existsSync(strona)) continue; // tylko artykuły, nie case studies
  // okładka = pierwsza infografika (png/webp) w kolejności z tekstu; zdjęcia jpg tylko wtedy, gdy nie ma nic innego
  const pliki = readdirSync(join(SRC, slug)).filter((f) => /\.(png|webp|jpe?g)$/i.test(f)).sort();
  const wTekscie = [...readFileSync(strona, "utf8").matchAll(new RegExp(`assets/tresc/${slug}/([^"' )]+)`, "g"))].map((m) => m[1]).filter((f) => pliki.includes(f));
  const plik = wTekscie.find((f) => /\.(png|webp)$/i.test(f)) || pliki.find((f) => /\.(png|webp)$/i.test(f)) || wTekscie[0] || pliki[0];
  if (!plik) continue;
  const im = await loadImage(readFileSync(join(SRC, slug, plik))), W = 720, H = Math.min(Math.round((im.height * W) / im.width), 900);
  const c = createCanvas(W, H), x = c.getContext("2d");
  x.fillStyle = "#fff"; x.fillRect(0, 0, W, H); x.drawImage(im, 0, 0, W, Math.round((im.height * W) / im.width));
  writeFileSync(join(OUT, slug + ".jpg"), c.toBuffer("image/jpeg", 80)); n++;
}
console.log("miniatury:", n);
