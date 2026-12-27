// Verificarea site-ului BOBO (Node ≥ 20, fără pachete instalate în acest folder).
//  1) servește folderul site-ului pe un port local;
//  2) verifică toate linkurile și resursele interne (href/src/srcset) din toate paginile: fără 404, ancorele (#id) există;
//  3) deschide fiecare pagină în Chromium headless (playwright-core din bobo-transcriere) la 375×812 și 1366×768
//     și verifică document.documentElement.scrollWidth <= clientWidth (fără derulare laterală);
//  4) salvează capturi în docs/capturi/.
// Opțional: --extern verifică și linkurile externe (HEAD/GET), --latimi verifică și 360/414/1024/1920 px,
// --fara-capturi sare peste capturi.
// Rulare:  node scripts/verifica-site.mjs
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { pathToFileURL } from 'node:url';
import { ROOT, allPages } from './lib/sablon.mjs';

const TR = process.env.BOBO_TRANSCRIERE_DIR || 'F:/DESKTOP/bobo-transcriere';
process.env.PLAYWRIGHT_BROWSERS_PATH ||= path.join(TR, 'vendor/ms-playwright');
const PW = path.join(TR, 'app/node_modules/playwright-core/index.mjs');
const ARGS = new Set(process.argv.slice(2));
const OUT = path.join(ROOT, 'docs/capturi');

const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.ico': 'image/x-icon', '.svg': 'image/svg+xml', '.apk': 'application/vnd.android.package-archive', '.xml': 'application/xml', '.txt': 'text/plain', '.webmanifest': 'application/manifest+json' };

function resolveFile(urlPath) {
  let p = decodeURIComponent(urlPath.split('?')[0].split('#')[0]);
  let f = path.join(ROOT, p);
  if (!f.startsWith(ROOT)) return null;
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  return fs.existsSync(f) ? f : null;
}

const server = http.createServer((req, res) => {
  const f = resolveFile(req.url);
  if (!f) { res.writeHead(404, { 'content-type': 'text/html; charset=utf-8' }); res.end(fs.readFileSync(path.join(ROOT, '404.html'))); return; }
  res.writeHead(200, { 'content-type': TYPES[path.extname(f).toLowerCase()] || 'application/octet-stream' });
  if (req.method === 'HEAD') return res.end();
  fs.createReadStream(f).pipe(res);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const BASE = `http://127.0.0.1:${server.address().port}`;
const errors = [];
const warn = [];

// ---------- 1. linkuri interne ----------
const pages = allPages();
const idsCache = new Map();
function idsOf(file) {
  if (!idsCache.has(file)) idsCache.set(file, new Set([...fs.readFileSync(file, 'utf8').matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  return idsCache.get(file);
}
const external = new Set();
let checked = 0;
for (const rel of pages) {
  const html = fs.readFileSync(path.join(ROOT, rel), 'utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, (m) => (/\ssrc=/.test(m) ? m.replace(/>[\s\S]*$/, '>') : ''));
  const refs = [];
  for (const m of html.matchAll(/\s(?:href|src)="([^"]*)"/g)) refs.push(m[1]);
  for (const m of html.matchAll(/\ssrcset="([^"]*)"/g)) m[1].split(',').forEach((s) => refs.push(s.trim().split(/\s+/)[0]));
  for (const m of html.matchAll(/http-equiv="refresh" content="\d+;\s*url=([^"]+)"/gi)) refs.push(m[1]);
  for (let ref of refs) {
    ref = ref.replace(/&amp;/g, '&');
    if (!ref) { errors.push(`${rel}: link gol`); continue; }
    if (/^(mailto:|tel:|javascript:|data:)/.test(ref)) continue;
    if (/^https?:\/\//.test(ref) || ref.startsWith('//')) { external.add(ref); continue; }
    const url = new URL(ref, `${BASE}/${rel}`);
    const target = url.pathname === `/${rel}` && ref.startsWith('#') ? path.join(ROOT, rel) : resolveFile(url.pathname);
    checked++;
    if (!target) { errors.push(`${rel}: link rupt → ${ref}`); continue; }
    if (url.hash && target.endsWith('.html')) {
      const id = decodeURIComponent(url.hash.slice(1));
      if (!idsOf(target).has(id)) errors.push(`${rel}: ancoră lipsă → ${ref}`);
    }
  }
}
console.log(`linkuri interne verificate: ${checked} în ${pages.length} pagini; externe distincte: ${external.size}`);

// ---------- 1b. linkuri externe (opțional) ----------
if (ARGS.has('--extern')) {
  for (const u of external) {
    if (/^https:\/\/fonts\.(googleapis|gstatic)\.com\/?$/.test(u)) continue; // preconnect
    try {
      let r = await fetch(u, { method: 'HEAD', redirect: 'follow', signal: AbortSignal.timeout(15000), headers: { 'user-agent': 'Mozilla/5.0 (verificare link)' } });
      if (r.status === 405 || r.status === 403) r = await fetch(u, { method: 'GET', redirect: 'follow', signal: AbortSignal.timeout(15000), headers: { 'user-agent': 'Mozilla/5.0 (verificare link)' } });
      if (r.status >= 400) warn.push(`extern ${r.status}: ${u}`);
    } catch (e) { warn.push(`extern eroare (${e.name}): ${u}`); }
  }
  console.log(`linkuri externe verificate: ${external.size}`);
}

// ---------- 2. lățime + capturi ----------
let browser;
try {
  const { chromium } = await import(pathToFileURL(PW).href);
  browser = await chromium.launch({ headless: true });
} catch (e) {
  errors.push(`nu pot porni Chromium (${e.message.split('\n')[0]}). PLAYWRIGHT_BROWSERS_PATH=${process.env.PLAYWRIGHT_BROWSERS_PATH}`);
}
if (browser) {
  fs.mkdirSync(OUT, { recursive: true });
  const VIEWS = [{ name: 'telefon', width: 375, height: 812, mobile: true }, { name: 'desktop', width: 1366, height: 768, mobile: false }];
  // --latimi: verifică în plus 360, 414, 1024 și 1920 px (fără capturi)
  if (ARGS.has('--latimi')) VIEWS.push({ name: 'w360', width: 360, height: 740, mobile: true, noShot: true }, { name: 'w414', width: 414, height: 896, mobile: true, noShot: true }, { name: 'w1024', width: 1024, height: 768, mobile: false, noShot: true }, { name: 'w1920', width: 1920, height: 1080, mobile: false, noShot: true });
  // --parte=1/3: doar a treia parte din pagini, ca verificarea să se poată rula în paralel
  const parte = (process.argv.find((a) => a.startsWith('--parte=')) || '--parte=1/1').slice(8).split('/').map(Number);
  const htmlPages = pages.filter((p) => !/http-equiv="refresh"/i.test(fs.readFileSync(path.join(ROOT, p), 'utf8'))).filter((_, i) => i % parte[1] === parte[0] - 1);
  for (const v of VIEWS) {
    const ctx = await browser.newContext({ viewport: { width: v.width, height: v.height }, isMobile: v.mobile, hasTouch: v.mobile, deviceScaleFactor: 1 });
    // fără internet în test: fonturile Google și API-ul de contoare sunt blocate (pagina trebuie să arate bine și așa)
    await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/, (route) => route.abort());
    const page = await ctx.newPage();
    page.setDefaultNavigationTimeout(180000); // calculator încărcat: prima pagină poate porni greu
    const consoleErr = [];
    page.on('pageerror', (e) => consoleErr.push(e.message));
    for (const rel of htmlPages) {
      consoleErr.length = 0;
      const resp = await page.goto(`${BASE}/${rel}`, { waitUntil: 'load' });
      if (!resp || resp.status() !== 200) errors.push(`${rel}: status ${resp && resp.status()}`);
      await page.waitForTimeout(150);
      const m = await page.evaluate(() => {
        const de = document.documentElement;
        const wide = [];
        if (de.scrollWidth > de.clientWidth) {
          for (const el of document.querySelectorAll('body *')) {
            const r = el.getBoundingClientRect();
            if (r.right > de.clientWidth + 1 && getComputedStyle(el).position !== 'fixed') wide.push(`${el.tagName.toLowerCase()}${el.id ? '#' + el.id : ''}${el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/).join('.') : ''} (${Math.round(r.right)}px)`);
            if (wide.length > 5) break;
          }
        }
        const broken = [...document.images].filter((i) => i.complete && i.naturalWidth === 0 && !/^https?:\/\/(?!127)/.test(i.src)).map((i) => i.getAttribute('src'));
        return { sw: de.scrollWidth, cw: de.clientWidth, wide, broken };
      });
      if (m.sw > m.cw) errors.push(`${rel} @${v.width}px: derulare laterală (scrollWidth ${m.sw} > ${m.cw}) — ${m.wide.join(', ')}`);
      for (const b of m.broken) errors.push(`${rel} @${v.width}px: imagine care nu se încarcă → ${b}`);
      for (const e of consoleErr) errors.push(`${rel} @${v.width}px: eroare JavaScript → ${e}`);
      if (!ARGS.has('--fara-capturi') && !v.noShot) {
        const name = rel.replace(/\/index\.html$|\.html$/, '').replace(/\//g, '_') || 'acasa';
        await page.screenshot({ path: path.join(OUT, `${name === 'index' ? 'acasa' : name}-${v.name}.png`), fullPage: true });
      }
    }
    await ctx.close();
  }
  await browser.close();
  console.log(`pagini verificate în browser: ${htmlPages.length} × ${VIEWS.length} dimensiuni${ARGS.has('--fara-capturi') ? '' : `; capturi în ${path.relative(ROOT, OUT)}`}`);
}

server.close();
for (const w of warn) console.warn('AVERTISMENT: ' + w);
if (errors.length) {
  console.error(`\n${errors.length} PROBLEME:\n  ` + errors.join('\n  '));
  process.exit(1);
}
console.log('\nOK: niciun link rupt, nicio derulare laterală.');
