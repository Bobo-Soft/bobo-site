// O singură rulare: pune BOBO Nutriție în meniu, subsol, submeniu și pe prima pagină, imediat după BOBO Traducător
// (sau după BOBO Kineto, dacă Traducătorul nu este încă pe site). Idempotent.
// Rulare din bobo-site: node scripts/integreaza-nutritie.mjs && node scripts/genereaza-nutritie.mjs && node scripts/actualizeaza-pagini.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const citeste = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');
// reperul trebuie să fie în toate cele patru locuri, altfel am schimba numai o parte din site
const LOCURI = ['partials/antet.html', 'partials/subsol.html', 'scripts/lib/sablon.mjs', 'index.html'];
const [id, nume, pentru, cod] = [['traducator', 'Traducător', 'Pentru traducători autorizați', 'sTra'], ['kineto', 'Kineto', 'Pentru fizioterapeuți', 'sKin']].find(([x]) => LOCURI.every((f) => citeste(f).includes(f.endsWith('.mjs') ? `  ${x}: {` : `${x}/index.html`))) ?? (() => { throw new Error('nu găsesc nici Traducător, nici Kineto în toate locurile'); })();
console.log('reper: BOBO', nume);
const K = (t) => t.replaceAll(`${id}/`, 'nutritie/').replaceAll(`"${id}"`, '"nutritie"').replaceAll(nume, 'Nutriție');
const LINK = new RegExp(`^[ \\t]*(?:<li>)?<a href="(?:\\{\\{R\\}\\})?${id}\\/[^"]*"[^>]*>[^<]*<\\/a>(?:<\\/li>)?\\r?\\n`, 'gm');
const ART = new RegExp(`[ \\t]*<article class="prod">(?:(?!<\\/article>)[\\s\\S])*?${id}\\/index\\.html(?:(?!<\\/article>)[\\s\\S])*?<\\/article>\\r?\\n`);
/** Dublează, cu numele Nutriție, fiecare bucată găsită de `re`. */
function dubleaza(t, re, minim, rel, schimba = K) {
  let n = 0; const nou = t.replace(re, (x) => (n++, x + schimba(x)));
  if (n < minim) throw new Error(`${rel}: am găsit ${n} locuri, trebuiau ${minim}`);
  console.log(rel, n, 'locuri'); return nou;
}
/** Catalogul: cardul „Urmează” devine card „De vânzare”, după cel al reperului; textele în engleză la fel. */
function catalogul(t) {
  const card = new RegExp(`^[ \\t]*<div class="card">.*data-i18n="${cod}E".*\\r?\\n`, 'm'), urmeaza = /^[ \t]*<div class="card">.*data-i18n="wNutE".*\r?\n/m, en = /wNutE:"[^"]*",wNutH:"[^"]*",wNutP:"[^"]*",/;
  if (!card.test(t) || !urmeaza.test(t) || !en.test(t)) throw new Error('index.html: lipsesc cardurile sau textele catalogului');
  return t.replace(urmeaza, '')
    .replace(card, (x) => x + K(x).replace(new RegExp(`data-i18n="${cod}E">[^<]*`), 'data-i18n="sNutE">Nutriționiști și dieteticieni · Windows').replace(new RegExp(`data-i18n="${cod}P">[^<]*`), 'data-i18n="sNutP">Evaluări, necesarul de energie, planuri alimentare, rețete, registru și facturi. 30 de zile gratuit, apoi 299 lei, o singură plată.'))
    .replace(en, 'sNutE:"Nutritionists and dietitians · Windows",sNutP:"Assessments, energy needs, meal plans, recipes, registers and invoices. In Romanian. 30 days free, then €59, paid once.",');
}
/** Date structurate pentru Google (produsul și filmele), ca la celelalte programe. */
function dateGoogle(s) {
  const p = new RegExp(`^  '${id}/index\\.html': cabinetLd\\(.*\\r?\\n`, 'm'), v = new RegExp(`^  '${id}/ghid/index\\.html': \\[film\\(.*\\r?\\n`, 'm');
  if (!p.test(s) || !v.test(s)) throw new Error(`seo.mjs: lipsesc rândurile BOBO ${nume}`);
  if (!s.includes("poza = 'dosar'")) s = s.replace(/screenshot: \[`\$\{D\}\/\$\{id\}\/img\/azi\.jpg`, `\$\{D\}\/\$\{id\}\/img\/calendar\.jpg`, `\$\{D\}\/\$\{id\}\/img\/dosar\.jpg`\]/, "screenshot: ['azi', 'calendar', poza].map((x) => `${D}/${id}/img/${x}.jpg`)").replace('const cabinetLd = (id, nume, desc, sub) =>', "const cabinetLd = (id, nume, desc, sub, poza = 'dosar') =>");
  if (!s.includes("poza = 'dosar'") || !s.includes("'calendar', poza]")) throw new Error('seo.mjs: cabinetLd s-a schimbat');
  return s.replace(p, (x) => x + `  'nutritie/index.html': cabinetLd('nutritie', 'BOBO Nutriție', 'Program pentru cabinetul de nutriție și dietetică: programări, evaluări, necesarul de energie, planuri alimentare, rețete, registru, chitanțe și facturi, criptate pe calculatorul nutriționistului.', 'Program pentru nutriționiști și dieteticieni', 'client'),\n`)
    .replace(v, (x) => x + `  'nutritie/ghid/index.html': [film('nutritie', 'instalare', 'Cum instalezi BOBO Nutriție', 'Instalarea programului pentru nutriționiști BOBO Nutriție și prima pornire, pas cu pas.', 'PT1M32S', 'azi'), film('nutritie', 'folosire', 'O zi de lucru în BOBO Nutriție', 'De la evaluarea clientului la planul alimentar și fișierul pentru telefon, în BOBO Nutriție.', 'PT2M26S', 'plan')].map((v) => ({ ...v, uploadDate: '2026-12-24T12:00:00+02:00' })),\n`);
}
/** Prima pagină: articolul produsului, apoi legăturile din meniu și subsol, fără cele din articole. */
function primaPagina(t) {
  if (!ART.test(t)) throw new Error(`index.html: lipsește articolul BOBO ${nume}`);
  const nou = t.split(/(<article[\s\S]*?<\/article>)/).map((b) => (b.startsWith('<article') ? b : b.replace(LINK, (x) => x + K(x)))).join('')
    .replace(ART, (x) => x + K(x.replace(pentru, 'Pentru nutriționiști și dieteticieni')).replace(/alt="[^"]*"/, 'alt="BOBO Nutriție: programările zilei și ce ai de urmărit la clienți"')
      .replace(/<h3>BOBO Nutriție<\/h3>(\s*)<p>[^<]*<\/p>/, '<h3>BOBO Nutriție</h3>$1<p>Calculează necesarul, face planul alimentar cu alimente din tabele oficiale și îl pregătește ca fișier pentru telefonul clientului. Dosarele stau criptate pe calculatorul tău.</p>'));
  if (!nou.includes('Calculează necesarul, face planul')) throw new Error('index.html: textul articolului nu s-a schimbat');
  if (nou.split('<article').length !== t.split('<article').length + 1) throw new Error('index.html: articolul nu s-a adăugat o singură dată');
  return catalogul(nou);
}
// întâi se pregătește tot, apoi se scrie: o greșeală la un fișier nu lasă site-ul pe jumătate
const gata = LOCURI.map((rel) => {
  const t = citeste(rel);
  if (rel.endsWith('.mjs') ? /^  nutritie: \{/m.test(t) : t.includes('nutritie/index.html')) { console.log(rel, 'avea deja Nutriție'); return null; }
  if (rel === 'index.html') return [rel, primaPagina(t)];
  if (rel.endsWith('.mjs')) return [rel, dubleaza(t, new RegExp(`^  ${id}: \\{\\r?\\n[\\s\\S]*?^  \\},\\r?\\n`, 'm'), 1, rel, (x) => K(x).replace(new RegExp(`^  ${id}:`), '  nutritie:').replace(/^.*nutritie\/ghiduri\/.*\r?\n/m, ''))];
  return [rel, dubleaza(t, LINK, rel.includes('subsol') ? 3 : 1, rel)];
}).filter(Boolean);
if (!citeste('scripts/lib/seo.mjs').includes("'nutritie/index.html'")) gata.push(['scripts/lib/seo.mjs', dateGoogle(citeste('scripts/lib/seo.mjs'))]);
gata.forEach(([rel, t]) => fs.writeFileSync(path.join(ROOT, rel), t));
console.log('integreaza-nutritie:', gata.length, 'fișiere scrise');
