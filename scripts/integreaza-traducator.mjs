// O singură rulare: pune BOBO Traducător în meniu, subsol, submeniu și pe prima pagină, imediat după BOBO Kineto. Idempotent.
// Rulare din bobo-site: node scripts/integreaza-traducator.mjs && node scripts/genereaza-traducator.mjs && node scripts/actualizeaza-pagini.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const K = (t) => t.replaceAll('kineto/', 'traducator/').replaceAll('"kineto"', '"traducator"').replaceAll('BOBO Kineto', 'BOBO Traducător');
/** Dublează, cu numele Traducător, fiecare bucată găsită de `re`. */
function dubleaza(rel, re, minim, schimba = K) {
  const f = path.join(ROOT, rel), t = fs.readFileSync(f, 'utf8');
  if (t.includes('traducator/index.html')) return console.log(rel, 'avea deja Traducător');
  let n = 0; const nou = t.replace(re, (x) => (n++, x + schimba(x)));
  if (n < minim) throw new Error(`${rel}: am găsit ${n} locuri, trebuiau ${minim}`);
  fs.writeFileSync(f, nou); console.log(rel, n, 'locuri');
}
const LINK = /^[ \t]*(?:<li>)?<a href="(?:\{\{R\}\})?kineto\/[^"]*"[^>]*>[^<]*<\/a>(?:<\/li>)?\r?\n/gm;
dubleaza('partials/antet.html', LINK, 1);
dubleaza('partials/subsol.html', LINK, 3);
dubleaza('scripts/lib/sablon.mjs', /^  kineto: \{\r?\n[\s\S]*?^  \},\r?\n/m, 1, (x) => K(x).replace(/^  kineto:/, '  traducator:').replace(/^.*traducator\/ghiduri\/.*\r?\n/m, '')); // încă nu are ghiduri
// prima pagină: întâi articolul, apoi legăturile din meniu și subsol
const ART = /[ \t]*<article class="prod">(?:(?!<\/article>)[\s\S])*?kineto\/index\.html(?:(?!<\/article>)[\s\S])*?<\/article>\r?\n/;
const f = path.join(ROOT, 'index.html'); let t = fs.readFileSync(f, 'utf8');
if (!t.includes('traducator/index.html')) {
  if (!ART.test(t)) throw new Error('index.html: lipsește articolul BOBO Kineto');
  t = t.replace(LINK, (x) => x + K(x)).replace(ART, (x) => x + K(x).replace(/alt="[^"]*"/, 'alt="BOBO Traducător: lucrări cu termen apropiat, programări și solicitări"').replace('Pentru fizioterapeuți', 'Pentru traducători autorizați').replace(/<h3>BOBO Traducător<\/h3>(\s*)<p>[^<]*<\/p>/, '<h3>BOBO Traducător</h3>$1<p>Numără paginile, face oferta, scrie formula de certificare, completează registrul și face factura. Actele stau criptate pe calculatorul tău.</p>'));
  if (!t.includes('Numără paginile, face oferta')) throw new Error('index.html: textul articolului nu s-a schimbat');
  // catalogul „De vânzare”: cardul lui, după BOBO Kineto, iar cardul „În lucru” al aceluiași program dispare
  const card = /^[ \t]*<div class="card">.*data-i18n="sKinE".*\r?\n/m, lucru = /^[ \t]*<div class="card">.*data-i18n="wTraE".*\r?\n/m;
  if (!card.test(t) || !lucru.test(t)) throw new Error('index.html: lipsesc cardurile din catalog');
  t = t.replace(lucru, '').replace(card, (x) => x + K(x).replace(/data-i18n="sKinE">[^<]*/, 'data-i18n="sTraE">Traducători autorizați · Windows').replace(/data-i18n="sKinP">[^<]*/, 'data-i18n="sTraP">Numărarea paginilor, oferte, formula de certificare, registre și facturi. 30 de zile gratuit, apoi 299 lei, o singură plată.'));
  const en = /wTraE:"[^"]*",wTraH:"[^"]*",wTraP:"[^"]*",/;
  if (!en.test(t)) throw new Error('index.html: lipsesc textele în engleză');
  t = t.replace(en, 'sTraE:"Certified translators · Windows",sTraP:"Page counting, quotes, certification wording, registers and invoices. In Romanian. 30 days free, then €59, paid once.",');
  fs.writeFileSync(f, t); console.log('index.html gata');
}
// date structurate pentru Google, ca la celelalte programe
const S = path.join(ROOT, 'scripts/lib/seo.mjs'); let s = fs.readFileSync(S, 'utf8');
if (!s.includes("'traducator/index.html'")) {
  const p = /^  'kineto\/index\.html': cabinetLd\(.*\r?\n/m, v = /^  'kineto\/ghid\/index\.html': \[film\(.*\r?\n/m;
  if (!p.test(s) || !v.test(s)) throw new Error('seo.mjs: lipsesc rândurile BOBO Kineto');
  s = s.replace(/screenshot: \[`\$\{D\}\/\$\{id\}\/img\/azi\.jpg`, `\$\{D\}\/\$\{id\}\/img\/calendar\.jpg`, `\$\{D\}\/\$\{id\}\/img\/dosar\.jpg`\]/, "screenshot: ['azi', 'calendar', poza].map((x) => `${D}/${id}/img/${x}.jpg`)").replace('const cabinetLd = (id, nume, desc, sub) =>', "const cabinetLd = (id, nume, desc, sub, poza = 'dosar') =>");
  if (!s.includes("poza = 'dosar'") || !s.includes("'calendar', poza]")) throw new Error('seo.mjs: cabinetLd s-a schimbat');
  s = s.replace(p, (x) => x + `  'traducator/index.html': cabinetLd('traducator', 'BOBO Traducător', 'Program pentru traducători și interpreți autorizați: comenzi, termene, numărarea paginilor, formula de certificare, registre, chitanțe și facturi, criptate pe calculatorul traducătorului.', 'Program pentru traducători autorizați', 'lucrare'),\n`)
    .replace(v, (x) => x + `  'traducator/ghid/index.html': [film('traducator', 'instalare', 'Cum instalezi BOBO Traducător', 'Instalarea programului pentru traducători autorizați BOBO Traducător și prima pornire, pas cu pas.', 'PT1M32S', 'azi'), film('traducator', 'folosire', 'O zi de lucru în BOBO Traducător', 'De la cererea clientului la traducerea certificată, registru și factură, în BOBO Traducător.', 'PT1M53S', 'lucrare')].map((v) => ({ ...v, uploadDate: '2026-12-24T12:00:00+02:00' })),\n`);
  fs.writeFileSync(S, s); console.log('seo.mjs gata');
}
