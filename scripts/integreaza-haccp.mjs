// O singură rulare: pune BOBO HACCP în meniu, subsol, submeniu, pe prima pagină, în datele pentru Google și în sitemap.xml, imediat după BOBO SSM
// (dacă nu este pe site, după BOBO Nutriție, BOBO Traducător sau BOBO Kineto). Idempotent.
// Rulare din bobo-site: node scripts/integreaza-haccp.mjs && node scripts/genereaza-haccp.mjs && node scripts/actualizeaza-pagini.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const citeste = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');
// reperul trebuie să fie în toate cele patru locuri, altfel am schimba numai o parte din site
const LOCURI = ['partials/antet.html', 'partials/subsol.html', 'scripts/lib/sablon.mjs', 'index.html'];
const [id, nume] = [['ssm', 'SSM'], ['nutritie', 'Nutriție'], ['traducator', 'Traducător'], ['kineto', 'Kineto']].find(([x]) => LOCURI.every((f) => citeste(f).includes(f.endsWith('.mjs') ? `  ${x}: {` : `${x}/index.html`))) ?? (() => { throw new Error('nu găsesc niciun reper în toate locurile'); })();
console.log('reper: BOBO', nume);
/** Copia unei bucăți, cu numele HACCP. Paginile pe care HACCP nu le are („ghiduri”) nu se copiază. */
const K = (t) => t.replace(new RegExp(`^.*\\b${id}/ghiduri/.*\\r?\\n`, 'gm'), '').replaceAll(`${id}/`, 'haccp/').replaceAll(`"${id}"`, '"haccp"').replaceAll(nume, 'HACCP');
const LINK = new RegExp(`^[ \\t]*(?:<li>)?<a href="(?:\\{\\{R\\}\\})?${id}\\/[^"]*"[^>]*>[^<]*<\\/a>(?:<\\/li>)?\\r?\\n`, 'gm');
const ART = new RegExp(`[ \\t]*<article class="prod">(?:(?!<\\/article>)[\\s\\S])*?${id}\\/index\\.html(?:(?!<\\/article>)[\\s\\S])*?<\\/article>\\r?\\n`);
/** Cardul din fila „De vânzare”: un rând. Dacă reperul nu are card, se folosește cel al lui BOBO Kineto. */
const CARD = (x) => new RegExp(`^[ \\t]*<div class="card">.*${x}\\/index\\.html.*<\\/div>\\r?\\n`, 'm');
const TEXT = 'Planul HACCP, registrele zilnice, rețete și alergeni, loturi, curățenie și instruiri. Datele stau criptate pe calculatorul tău.';
/** Dublează, cu numele HACCP, fiecare bucată găsită de `re`. */
function dubleaza(t, re, minim, rel, schimba = K) {
  let n = 0; const nou = t.replace(re, (x) => (n++, x + schimba(x)));
  if (n < minim) throw new Error(`${rel}: am găsit ${n} locuri, trebuiau ${minim}`);
  console.log(rel, n, 'locuri'); return nou;
}
/** Prima pagină: articolul produsului, cardul de vânzare, apoi legăturile din meniu și subsol, fără cele din articole. */
function primaPagina(t) {
  if (!ART.test(t)) throw new Error(`index.html: lipsește articolul BOBO ${nume}`);
  const c = [id, 'kineto'].find((x) => CARD(x).test(t)); if (!c) throw new Error('index.html: lipsește cardul din „De vânzare”');
  let nou = t.split(/(<article[\s\S]*?<\/article>)/).map((b) => (b.startsWith('<article') ? b : b.replace(LINK, (x) => x + K(x)))).join('')
    .replace(ART, (x) => x + K(x).replace(/<div class="eyebrow">[^<]*<\/div>/, '<div class="eyebrow">Pentru unități alimentare și consultanți · Windows 10 și 11</div>').replace(/alt="[^"]*"/, 'alt="BOBO HACCP: registrele zilei și temperaturile aparatelor"')
      .replace(/<h3>BOBO HACCP<\/h3>(\s*)<p>[^<]*<\/p>/, `<h3>BOBO HACCP</h3>$1<p>${TEXT}</p>`))
    .replace(CARD(c), (x) => x + x.replaceAll(`${c}/`, 'haccp/').replace(/<div class="eyebrow"[^>]*>[^<]*<\/div><h3>[^<]*<\/h3><p[^>]*>[^<]*<\/p>/, '<div class="eyebrow" data-i18n="sHacE">Siguranța alimentelor · Windows</div><h3>BOBO HACCP</h3><p data-i18n="sHacP">Plan HACCP, registre zilnice, alergeni și loturi, criptate pe calculatorul tău. 30 de zile gratuit, apoi 299 lei, o singură plată.</p>'));
  // varianta în engleză a cardului; fără dicționar, cardul rămâne în română
  if (nou.split('window.BOBO_EN={').length !== 2) throw new Error('index.html: lipsește dicționarul în engleză');
  nou = nou.replace('window.BOBO_EN={', () => 'window.BOBO_EN={sHacE:"Food safety · Windows",sHacP:"HACCP plan, daily records, allergens and batches, encrypted on your computer. In Romanian. 30 days free, then €59, paid once.",');
  if (nou.split(TEXT).length !== 2 || nou.split('<h3>BOBO HACCP</h3>').length !== 3) throw new Error('index.html: articolul sau cardul nu s-a adăugat o singură dată');
  return nou;
}
/** Datele pentru Google: produsul și filmele, după BOBO SSM (altfel după BOBO Kineto). */
function seo(t) {
  const dupa = t.includes("  'ssm/index.html': cabinetLd(") ? 'ssm' : 'kineto';
  const rand = (re, nou) => { let n = 0; const r = t.replace(re, (x) => (n++, x + nou)); if (n !== 1) throw new Error(`seo.mjs: ${re} se potrivește de ${n} ori`); t = r; };
  rand(new RegExp(`^  '${dupa}\\/index\\.html': cabinetLd\\(.*\\),\\r?\\n`, 'm'), "  'haccp/index.html': cabinetLd('haccp', 'BOBO HACCP', 'Program pentru unități alimentare și consultanți: plan HACCP, registre zilnice, rețete și alergeni, loturi, curățenie și instruiri, criptate pe calculatorul utilizatorului.', 'Program pentru siguranța alimentelor'),\n");
  rand(new RegExp(`^  '${dupa}\\/ghid\\/index\\.html': \\[.*\\],\\r?\\n`, 'm'), "  'haccp/ghid/index.html': [{ ...film('haccp', 'instalare', 'Cum instalezi BOBO HACCP', 'Instalarea programului BOBO HACCP și prima pornire, pas cu pas.', 'PT1M32S', 'azi'), uploadDate: '2026-12-25T12:00:00+02:00' }, { ...film('haccp', 'folosire', 'O zi în BOBO HACCP', 'Planul HACCP, temperaturi, curățenie, recepție, alergeni, loturi și foaia zilei pe telefon în BOBO HACCP.', 'PT2M29S', 'luna'), uploadDate: '2026-12-25T12:00:00+02:00' }],\n");
  return t;
}
/** Harta site-ului: paginile HACCP după cele ale lui SSM. Dacă actualizeaza-pagini.mjs o rescrie, rămâne la fel de bună. */
function harta(t) {
  const u = [...t.matchAll(/[ \t]*<url>(?:(?!<\/url>)[\s\S])*?<\/url>[ \t]*\r?\n?/g)], ale = (x) => u.filter((m) => new RegExp(`<loc>[^<]*\\/${x}\\/`).test(m[0]));
  const rep = [id, 'ssm', 'kineto'].find((x) => ale(x).length); if (!rep) { console.log('sitemap.xml: fără reper, rămâne pentru actualizeaza-pagini.mjs'); return null; }
  const l = ale(rep), sfarsit = l.at(-1).index + l.at(-1)[0].length, bune = new RegExp(`\/${rep}\/(?:(?:ghid|termeni|termeni\/v1-0|retragere)\/)?(?:index\.html)?<\/loc>`);
  const noi = l.map((m) => m[0]).filter((x) => bune.test(x)).map((x) => x.replaceAll(`/${rep}/`, '/haccp/').replace(/<lastmod>[^<]*<\/lastmod>/, '<lastmod>2026-12-25</lastmod>')).join('');
  return t.slice(0, sfarsit) + noi + t.slice(sfarsit);
}
// întâi se pregătește tot, apoi se scrie: o greșeală la un fișier nu lasă site-ul pe jumătate
const gata = [...LOCURI, 'scripts/lib/seo.mjs', ...(fs.existsSync(path.join(ROOT, 'sitemap.xml')) ? ['sitemap.xml'] : [])].map((rel) => {
  const t = citeste(rel);
  if (rel.endsWith('sablon.mjs') ? /^  haccp: \{/m.test(t) : rel === 'sitemap.xml' ? t.includes('/haccp/') : t.includes('haccp/index.html')) { console.log(rel, 'avea deja HACCP'); return null; }
  if (rel === 'index.html') return [rel, primaPagina(t)];
  if (rel.endsWith('seo.mjs')) return [rel, seo(t)];
  if (rel === 'sitemap.xml') { const n = harta(t); return n && [rel, n]; }
  if (rel.endsWith('.mjs')) return [rel, dubleaza(t, new RegExp(`^  ${id}: \\{\\r?\\n[\\s\\S]*?^  \\},\\r?\\n`, 'm'), 1, rel, (x) => K(x).replace(new RegExp(`^  ${id}:`), '  haccp:'))];
  return [rel, dubleaza(t, LINK, rel.includes('subsol') ? 3 : 1, rel)];
}).filter(Boolean);
gata.forEach(([rel, t]) => fs.writeFileSync(path.join(ROOT, rel), t));
console.log('integreaza-haccp:', gata.length, 'fișiere scrise');
