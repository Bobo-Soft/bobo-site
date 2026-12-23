// Anunță Bing (și celelalte motoare din IndexNow: Yandex, Seznam, Naver etc.; nu și Google) ce pagini s-au schimbat.
// Se rulează DUPĂ publicare, când site-ul live are fișierul cheii (<cheie>.txt din rădăcină).
//   node scripts/indexnow.mjs                  paginile cu data de azi în sitemap.xml
//   node scripts/indexnow.mjs --de 2026-12-22  paginile schimbate din acea zi încoace
//   node scripts/indexnow.mjs --proba          doar arată lista, nu trimite
import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from './lib/sablon.mjs';

const HOST = 'bobobrowser.eu';
const cheie = fs.readdirSync(ROOT).map((f) => (f.match(/^([0-9a-f]{32})\.txt$/) || [])[1]).find((k) => k && fs.readFileSync(path.join(ROOT, k + '.txt'), 'utf8').trim() === k);
if (!cheie) throw new Error('lipsește fișierul cheii (32 de caractere hexazecimale, .txt) din rădăcina site-ului');
const i = process.argv.indexOf('--de');
const de = i > 0 ? process.argv[i + 1] : new Date().toISOString().slice(0, 10);
if (!/^\d{4}-\d{2}-\d{2}$/.test(de || '')) throw new Error('--de cere o dată de forma 2026-12-22');
const urlList = [...fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8').matchAll(/<loc>([^<]+)<\/loc><lastmod>([^<]+)</g)].filter((m) => m[2] >= de).map((m) => m[1]);
console.log(`${urlList.length} pagini schimbate din ${de}:\n  ${urlList.join('\n  ')}`);
if (process.argv.includes('--proba') || !urlList.length) process.exit(0);

const keyLocation = `https://${HOST}/${cheie}.txt`;
const live = await fetch(keyLocation);
if (!live.ok || (await live.text()).trim() !== cheie) throw new Error(`cheia nu este încă pe site-ul live (${live.status}); publică întâi`);
const r = await fetch('https://api.indexnow.org/indexnow', { method: 'POST', headers: { 'content-type': 'application/json; charset=utf-8' }, body: JSON.stringify({ host: HOST, key: cheie, keyLocation, urlList }) });
console.log(`IndexNow a răspuns ${r.status} (200 = primit, 202 = primit, cheia se verifică)`);
if (r.status !== 200 && r.status !== 202) { console.error(await r.text()); process.exit(1); }
