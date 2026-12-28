// O singură rulare: pune BOBO RSVTI în meniu, subsol, submeniu, pe prima pagină, în datele pentru Google și în sitemap.xml, imediat după BOBO HACCP
// (dacă nu este pe site sau nu are articol pe prima pagină, după BOBO HACCP, BOBO SSM, BOBO Nutriție, BOBO Traducător sau BOBO Kineto). Idempotent.
// Rulare din bobo-site: node scripts/integreaza-rsvti.mjs && node scripts/genereaza-rsvti.mjs && node scripts/actualizeaza-pagini.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const citeste = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');
// reperul trebuie să fie în toate cele patru locuri, altfel am schimba numai o parte din site
const LOCURI = ['partials/antet.html', 'partials/subsol.html', 'scripts/lib/sablon.mjs', 'index.html'];
const areArticol = (x) => new RegExp(`<article class="prod">(?:(?!<\\/article>)[\\s\\S])*?${x}\\/index\\.html`).test(citeste('index.html'));
const [id, nume] = [['service', 'Service'], ['haccp', 'HACCP'], ['ssm', 'SSM'], ['nutritie', 'Nutriție'], ['traducator', 'Traducător'], ['kineto', 'Kineto']].find(([x]) => areArticol(x) && LOCURI.every((f) => citeste(f).includes(f.endsWith('.mjs') ? `  ${x}: {` : `${x}/index.html`))) ?? (() => { throw new Error('nu găsesc niciun reper în toate locurile'); })();
console.log('reper: BOBO', nume);
/** Copia unei bucăți, cu numele RSVTI. Paginile pe care RSVTI nu le are („ghiduri”) nu se copiază. */
const K = (t) => t.replace(new RegExp(`^.*\\b${id}/ghiduri/.*\\r?\\n`, 'gm'), '').replaceAll(`${id}/`, 'rsvti/').replaceAll(`"${id}"`, '"rsvti"').replaceAll(nume, 'RSVTI');
const LINK = new RegExp(`^[ \\t]*(?:<li>)?<a href="(?:\\{\\{R\\}\\})?${id}\\/[^"]*"[^>]*>[^<]*<\\/a>(?:<\\/li>)?\\r?\\n`, 'gm');
const ART = new RegExp(`[ \\t]*<article class="prod">(?:(?!<\\/article>)[\\s\\S])*?${id}\\/index\\.html(?:(?!<\\/article>)[\\s\\S])*?<\\/article>\\r?\\n`);
/** Cardul din fila „De vânzare”: un rând. Dacă reperul nu are card, se folosește cel al lui BOBO Kineto. */
const CARD = (x) => new RegExp(`^[ \\t]*<div class="card">.*${x}\\/index\\.html.*<\\/div>\\r?\\n`, 'm');
const TEXT = 'Instalații, scadențe, verificări, procese-verbale, personal de deservire, registre și situația lunară. Datele stau criptate pe calculatorul tău.';
/** Dublează, cu numele RSVTI, fiecare bucată găsită de `re`. */
function dubleaza(t, re, minim, rel, schimba = K) {
  let n = 0; const nou = t.replace(re, (x) => (n++, x + schimba(x)));
  if (n < minim) throw new Error(`${rel}: am găsit ${n} locuri, trebuiau ${minim}`);
  console.log(rel, n, 'locuri'); return nou;
}
/** Prima pagină: articolul produsului, cardul de vânzare, apoi legăturile din meniu și subsol, fără cele din articole. */
function primaPagina(t) {
  if (!ART.test(t)) throw new Error(`index.html: lipsește articolul BOBO ${nume}`);
  const c = [id, 'service', 'haccp', 'ssm', 'traducator', 'kineto'].find((x) => CARD(x).test(t)); if (!c) throw new Error('index.html: lipsește cardul din „De vânzare”');
  const nou = t.split(/(<article[\s\S]*?<\/article>)/).map((b) => (b.startsWith('<article') ? b : b.replace(LINK, (x) => x + K(x)))).join('')
    .replace(ART, (x) => x + K(x)/* fără cheile de traducere ale reperului (ar pune textul lui în engleză) și fără pozele mici, pe care RSVTI nu le are */.replace(/ data-i18n="p[A-Z]\w*"/g, (k) => (k.includes('pLife') ? k : '')).replace(/ srcset="[^"]*" sizes="[^"]*"/, '').replace(/<div class="eyebrow">[^<]*<\/div>/, '<div class="eyebrow">Pentru operatori RSVTI · Windows 10 și 11</div>').replace(/alt="[^"]*"/, 'alt="BOBO RSVTI: instalațiile cu scadența depășită și termenele care urmează"')
      .replace(/<h3>BOBO RSVTI<\/h3>(\s*)<p>[^<]*<\/p>/, `<h3>BOBO RSVTI</h3>$1<p>${TEXT}</p>`))
    .replace(CARD(c), (x) => x + x.replaceAll(`${c}/`, 'rsvti/').replace(/<div class="eyebrow"[^>]*>[^<]*<\/div><h3>[^<]*<\/h3><p[^>]*>[^<]*<\/p>/, '<div class="eyebrow">Operatori RSVTI · Windows</div><h3>BOBO RSVTI</h3><p>Instalații, scadențe, verificări și procese-verbale, criptate pe calculatorul tău. 30 de zile gratuit, apoi 299 lei, o singură plată.</p>'));
  if (nou.split(TEXT).length !== 2 || nou.split('<h3>BOBO RSVTI</h3>').length !== 3) throw new Error('index.html: articolul sau cardul nu s-a adăugat o singură dată');
  return nou;
}
/** Datele pentru Google: produsul și filmele, după BOBO HACCP (altfel după primul găsit). Filmele se adaugă când există. */
function seo(t) {
  const dupa = ['service', 'haccp', 'ssm', 'traducator', 'kineto'].find((x) => t.includes(`  '${x}/index.html': cabinetLd(`));
  const rand = (re, nou) => { let n = 0; const r = t.replace(re, (x) => (n++, x + nou)); if (n !== 1) throw new Error(`seo.mjs: ${re} se potrivește de ${n} ori`); t = r; };
  rand(new RegExp(`^  '${dupa}\\/index\\.html': cabinetLd\\(.*\\),\\r?\\n`, 'm'), "  'rsvti/index.html': cabinetLd('rsvti', 'BOBO RSVTI', 'Program pentru operatori RSVTI: instalații, scadențe, verificări, procese-verbale, personal de deservire, registre și situația lunară, criptate pe calculatorul utilizatorului.', 'Program pentru operatori RSVTI', 'firma'),\n");
  return t;
}
/** Harta site-ului: paginile RSVTI după cele ale lui HACCP. Dacă actualizeaza-pagini.mjs o rescrie, rămâne la fel de bună. */
function harta(t) {
  const u = [...t.matchAll(/[ \t]*<url>(?:(?!<\/url>)[\s\S])*?<\/url>[ \t]*\r?\n?/g)], ale = (x) => u.filter((m) => new RegExp(`<loc>[^<]*\\/${x}\\/`).test(m[0]));
  const rep = [id, 'service', 'haccp', 'ssm', 'kineto'].find((x) => ale(x).length); if (!rep) { console.log('sitemap.xml: fără reper, rămâne pentru actualizeaza-pagini.mjs'); return null; }
  const l = ale(rep), sfarsit = l.at(-1).index + l.at(-1)[0].length, bune = new RegExp(`\/${rep}\/(?:(?:ghid|termeni|termeni\/v1-0|retragere)\/)?(?:index\.html)?<\/loc>`);
  const noi = l.map((m) => m[0]).filter((x) => bune.test(x)).map((x) => x.replaceAll(`/${rep}/`, '/rsvti/').replace(/<lastmod>[^<]*<\/lastmod>/, '<lastmod>2026-12-28</lastmod>')).flatMap((x) => (/\/rsvti\/ghid\//.test(x) ? [x, x.replace('/rsvti/ghid/', '/rsvti/tutoriale/')] : [x])).join('');
  return t.slice(0, sfarsit) + noi + t.slice(sfarsit);
}
// întâi se pregătește tot, apoi se scrie: o greșeală la un fișier nu lasă site-ul pe jumătate
const gata = [...LOCURI, 'scripts/lib/seo.mjs', ...(fs.existsSync(path.join(ROOT, 'sitemap.xml')) ? ['sitemap.xml'] : [])].map((rel) => {
  const t = citeste(rel);
  if (rel.endsWith('sablon.mjs') ? /^  rsvti: \{/m.test(t) : rel === 'sitemap.xml' ? t.includes('/rsvti/') : t.includes('rsvti/index.html')) { console.log(rel, 'avea deja RSVTI'); return null; }
  if (rel === 'index.html') return [rel, primaPagina(t)];
  if (rel.endsWith('seo.mjs')) return [rel, seo(t)];
  if (rel === 'sitemap.xml') { const n = harta(t); return n && [rel, n]; }
  if (rel.endsWith('.mjs')) return [rel, dubleaza(t, new RegExp(`^  ${id}: \\{\\r?\\n[\\s\\S]*?^  \\},\\r?\\n`, 'm'), 1, rel, (x) => K(x).replace(new RegExp(`^  ${id}:`), '  rsvti:').replace(/^( *)\['rsvti\/ghid\/index\.html'.*\r?\n/m, (g, s) => (x.includes(`'${id}/tutoriale/index.html'`) ? g : `${g}${s}['rsvti/tutoriale/index.html', 'Tutoriale'],\n`)))];
  return [rel, dubleaza(t, LINK, rel.includes('subsol') ? 3 : 1, rel)];
}).filter(Boolean);
gata.forEach(([rel, t]) => fs.writeFileSync(path.join(ROOT, rel), t));
console.log('integreaza-rsvti:', gata.length, 'fișiere scrise');
