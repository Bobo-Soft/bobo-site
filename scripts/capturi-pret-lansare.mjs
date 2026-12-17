// Capturi pentru prețul de lansare: pagina de prețuri, banda, descărcare, prima pagină, organizații, promotori,
// la 1366 px și 375 px, plus aceeași pagină de prețuri cu ceasul mutat după 1 ian 2027 (oferta trebuie să dispară).
// Rulare: node scripts/capturi-pret-lansare.mjs   → docs/capturi/pret-lansare/
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { pathToFileURL } from 'node:url';
import { ROOT } from './lib/sablon.mjs';

const TR = process.env.BOBO_TRANSCRIERE_DIR || 'F:/DESKTOP/bobo-transcriere';
process.env.PLAYWRIGHT_BROWSERS_PATH ||= path.join(TR, 'vendor/ms-playwright');
const { chromium } = await import(pathToFileURL(path.join(TR, 'app/node_modules/playwright-core/index.mjs')).href);
const OUT = path.join(ROOT, 'docs/capturi/pret-lansare');
fs.mkdirSync(OUT, { recursive: true });
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.ico': 'image/x-icon', '.svg': 'image/svg+xml' };
const server = http.createServer((req, res) => {
  let f = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]));
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!f.startsWith(ROOT) || !fs.existsSync(f)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const BASE = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch({ headless: true });
const VIEWS = [{ n: 'desktop-1366', w: 1366, h: 768, m: false }, { n: 'telefon-375', w: 375, h: 812, m: true }];
const PAGES = [
  ['preturi', '/transcriere/preturi/', true],
  ['descarcare', '/transcriere/descarcare/', true],
  ['acasa', '/', true],
  ['organizatii', '/transcriere/organizatii/', true],
  ['promotori', '/transcriere/promotori/', true],
];
const report = [];
for (const v of VIEWS) {
  for (const after of [false, true]) {
    const ctx = await browser.newContext({ viewport: { width: v.w, height: v.h }, isMobile: v.m, hasTouch: v.m, deviceScaleFactor: 2, locale: 'ro-RO' });
    if (after) await ctx.addInitScript(() => { const T = Date.parse('2027-01-01T00:00:05+02:00'); const D = Date; Date.now = () => T; });
    const page = await ctx.newPage();
    for (const [name, url, full] of PAGES) {
      if (after && name !== 'preturi') continue;
      await page.goto(BASE + url, { waitUntil: 'networkidle' });
      const suffix = after ? '-dupa-1-ian-2027' : '';
      // banda (doar partea de sus)
      if (name === 'preturi' && !after) await page.screenshot({ path: path.join(OUT, `banda-${v.n}.png`), clip: { x: 0, y: 0, width: v.w, height: Math.min(260, v.h) } });
      await page.screenshot({ path: path.join(OUT, `${name}${suffix}-${v.n}.png`), fullPage: full });
      const info = await page.evaluate(() => ({
        banda: !!document.querySelector('.launch-bar:not([hidden])'),
        linii: document.querySelectorAll('.launch-line:not([hidden])').length,
        pret: (document.querySelector('[data-pret]') || {}).textContent || '',
        buton: (document.querySelector('[data-buy-label]') || {}).textContent || '',
        lat: document.documentElement.scrollWidth <= document.documentElement.clientWidth,
      }));
      report.push({ v: v.n, name: name + suffix, ...info });
    }
    await ctx.close();
  }
}
await browser.close();
server.close();
console.table(report);
