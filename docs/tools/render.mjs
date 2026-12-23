// Nimmt die Demo Bild für Bild auf.
// Aufruf:  node docs/tools/render.mjs <zielordner> [landscape|portrait|social] [fps] [zeiten]
// "zeiten" ist optional: kommagetrennte Millisekunden für einzelne Standbilder.
// Danach macht docs/tools/build-media.sh daraus GIF und MP4.
import { createRequire } from "node:module";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const { chromium } = createRequire(import.meta.url)("playwright");

const docs = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.resolve(process.argv[2] || "frames");
const layout = process.argv[3] || "landscape";
const fps = Number(process.argv[4] || 20);
const only = process.argv[5] ? process.argv[5].split(",").map(Number) : null;

const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".png": "image/png" };
const server = http.createServer((req, res) => {
  const file = path.join(docs, decodeURIComponent(req.url.split("?")[0]));
  if (!file.startsWith(docs) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { "content-type": types[path.extname(file)] || "application/octet-stream" });
  fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const port = server.address().port;

const browser = await chromium.launch();

if (layout === "social") {
  // Vorschaubild für Messenger: ein einzelnes Bild, 1280 x 640.
  const page = await browser.newPage({ viewport: { width: 1280, height: 640 }, deviceScaleFactor: 1 });
  await page.goto(`http://127.0.0.1:${port}/tools/social-preview.html`);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);
  fs.mkdirSync(out, { recursive: true });
  await page.screenshot({ path: path.join(out, "social-preview.png") });
  console.log(`Vorschaubild in ${out}`);
  await browser.close();
  server.close();
  process.exit(0);
}

const size = layout === "portrait" ? { width: 440, height: 820 } : { width: 1200, height: 675 };
const page = await browser.newPage({ viewport: size, deviceScaleFactor: 2 });
await page.goto(`http://127.0.0.1:${port}/demo.html?capture=1&layout=${layout}`);
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(300);

fs.mkdirSync(out, { recursive: true });
const total = await page.evaluate(() => window.demo.duration);
const times = only || Array.from({ length: Math.round((total / 1000) * fps) }, (_, i) => (i * 1000) / fps);
let n = 0;
for (const t of times) {
  await page.evaluate((ms) => window.demo.renderAt(ms), t);
  const name = only ? `still-${String(t).padStart(5, "0")}.png` : `f-${String(n).padStart(4, "0")}.png`;
  await page.screenshot({ path: path.join(out, name), clip: { x: 0, y: 0, ...size } });
  n++;
}
console.log(`${n} Bilder in ${out} (${layout}, ${only ? "Standbilder" : fps + " fps"}, Dauer ${total} ms)`);
await browser.close();
server.close();
