// O singură rulare: pune BOBO SSM în meniu, subsol, submeniu, pe prima pagină și în datele pentru Google, imediat după BOBO Nutriție
// (dacă nu este pe site, după BOBO Traducător, apoi după BOBO Kineto). Idempotent.
// Rulare din bobo-site: node scripts/integreaza-ssm.mjs && node scripts/genereaza-ssm.mjs && node scripts/actualizeaza-pagini.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const citeste = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');
// reperul trebuie să fie în toate cele patru locuri, altfel am schimba numai o parte din site
const LOCURI = ['partials/antet.html', 'partials/subsol.html', 'scripts/lib/sablon.mjs', 'index.html'];
const [id, nume] = [['nutritie', 'Nutriție'], ['traducator', 'Traducător'], ['kineto', 'Kineto']].find(([x]) => LOCURI.every((f) => citeste(f).includes(f.endsWith('.mjs') ? `  ${x}: {` : `${x}/index.html`))) ?? (() => { throw new Error('nu găsesc niciun reper în toate locurile'); })();
console.log('reper: BOBO', nume);
/** Copia unei bucăți, cu numele SSM. Paginile pe care SSM nu le are („ghiduri”) nu se copiază. */
const K = (t) => t.replace(new RegExp(`^.*\\b${id}/ghiduri/.*\\r?\\n`, 'gm'), '').replaceAll(`${id}/`, 'ssm/').replaceAll(`"${id}"`, '"ssm"').replaceAll(nume, 'SSM');
const LINK = new RegExp(`^[ \\t]*(?:<li>)?<a href="(?:\\{\\{R\\}\\})?${id}\\/[^"]*"[^>]*>[^<]*<\\/a>(?:<\\/li>)?\\r?\\n`, 'gm');
const ART_DE = (x) => new RegExp(`[ \\t]*<article class="prod">(?:(?!<\\/article>)[\\s\\S])*?${x}\\/index\\.html(?:(?!<\\/article>)[\\s\\S])*?<\\/article>\\r?\\n`);
/** Cardurile „De vânzare” au pastila „sale”; un program scos de la vânzare (Nutriția, 25.12.2026) are cardul numai în „În lucru”. */
const DE_VANZARE = (x, t) => /class="pill sale"/.test(t.match(CARD(x))?.[0] ?? '');
/** Cardul din fila „De vânzare”: un rând. Dacă reperul nu are card, se folosește cel al lui BOBO Kineto. */
const CARD = (x) => new RegExp(`^[ \\t]*<div class="card">.*${x}\\/index\\.html.*<\\/div>\\r?\\n`, 'm');
const TEXT = 'Evaluarea riscurilor, planul de prevenire, instruiri, echipament de protecție, registre și termene pentru toate firmele tale. Datele stau criptate pe calculatorul tău.';
/** Dublează, cu numele SSM, fiecare bucată găsită de `re`. */
function dubleaza(t, re, minim, rel, schimba = K) {
  let n = 0; const nou = t.replace(re, (x) => (n++, x + schimba(x)));
  if (n < minim) throw new Error(`${rel}: am găsit ${n} locuri, trebuiau ${minim}`);
  console.log(rel, n, 'locuri'); return nou;
}
/** Prima pagină: articolul produsului, cardul de vânzare, apoi legăturile din meniu și subsol, fără cele din articole. */
function primaPagina(t) {
  // articolul și cardul se copiază după ultimul program aflat la vânzare; legăturile din meniu și subsol, după reper
  const [ia, na] = [[id, nume], ['traducator', 'Traducător'], ['kineto', 'Kineto']].find(([x]) => ART_DE(x).test(t) && DE_VANZARE(x, t)) ?? []; if (!ia) throw new Error('index.html: niciun program cu articol și card de vânzare');
  const ART = ART_DE(ia), c = ia, KA = (x) => x.replaceAll(`${ia}/`, 'ssm/').replaceAll(na, 'SSM');
  console.log('index.html: articolul și cardul după BOBO', na);
  const nou = t.split(/(<article[\s\S]*?<\/article>)/).map((b) => (b.startsWith('<article') ? b : b.replace(LINK, (x) => x + K(x)))).join('')
    .replace(ART, (x) => x + KA(x).replace(/<div class="eyebrow">[^<]*<\/div>/, '<div class="eyebrow">Pentru specialiști SSM · Windows 10 și 11</div>').replace(/alt="[^"]*"/, 'alt="BOBO SSM: vizitele zilei și termenele de la firme"')
      .replace(/<h3>BOBO SSM<\/h3>(\s*)<p>[^<]*<\/p>/, `<h3>BOBO SSM</h3>$1<p>${TEXT}</p>`))
    .replace(CARD(c), (x) => x + x.replaceAll(`${c}/`, 'ssm/').replace(/<div class="eyebrow"[^>]*>[^<]*<\/div><h3>[^<]*<\/h3><p[^>]*>[^<]*<\/p>/, '<div class="eyebrow" data-i18n="sSsmE">Securitatea muncii · Windows</div><h3>BOBO SSM</h3><p data-i18n="sSsmP">Riscuri, plan de prevenire, instruiri, registre și termene, criptate pe calculatorul tău. 30 de zile gratuit, apoi 299 lei, o singură plată.</p>'));
  // cardul „Urmează” din fila „În lucru” nu mai este adevărat
  const fara = nou.replace(/^[ \t]*<div class="card">.*data-i18n="wSsmH".*<\/div>\r?\n/m, '');
  if (fara.includes('data-i18n="wSsmH"')) throw new Error('index.html: cardul „Urmează” pentru SSM nu s-a scos');
  if (nou.split(TEXT).length !== 2 || nou.split('<h3>BOBO SSM</h3>').length !== 3) throw new Error('index.html: articolul sau cardul nu s-a adăugat o singură dată');
  // textele în engleză ale cardului, în locul celor de la „Urmează”
  const en = /wSsmE:"[^"]*",wSsmH:"[^"]*",wSsmP:"[^"]*",/; if (!en.test(fara)) throw new Error('index.html: lipsesc textele în engleză ale cardului SSM');
  return fara.replace(en, 'sSsmE:"Occupational safety · Windows",sSsmP:"Risk assessments, prevention plan, training records, registers and deadlines, encrypted on your computer. In Romanian. 30 days free, then €59, paid once.",');
}
/** Datele pentru Google: produsul și filmele. */
function seo(t) {
  const rand = (re, nou) => { let n = 0; const r = t.replace(re, (x) => (n++, x + nou)); if (n !== 1) throw new Error(`seo.mjs: ${re} se potrivește de ${n} ori`); t = r; };
  rand(/^  'kineto\/index\.html': cabinetLd\(.*\),\r?\n/m, "  'ssm/index.html': cabinetLd('ssm', 'BOBO SSM', 'Program pentru specialiști în securitatea și sănătatea în muncă: evaluarea riscurilor, plan de prevenire, instruiri, echipament de protecție, registre și termene, criptate pe calculatorul specialistului.', 'Program pentru securitatea și sănătatea în muncă'),\n");
  rand(/^  'kineto\/ghid\/index\.html': \[film\(.*\],\r?\n/m, "  'ssm/ghid/index.html': [{ ...film('ssm', 'instalare', 'Cum instalezi BOBO SSM', 'Instalarea programului BOBO SSM și prima pornire, pas cu pas.', 'PT1M32S', 'azi'), uploadDate: '2026-12-24T12:00:00+02:00' }, { ...film('ssm', 'folosire', 'O firmă în BOBO SSM', 'Posturi, evaluarea riscurilor, plan de prevenire, instruiri, test pe telefon și echipament de protecție în BOBO SSM.', 'PT2M14S', 'dosar'), uploadDate: '2026-12-24T12:00:00+02:00' }],\n");
  return t;
}
// întâi se pregătește tot, apoi se scrie: o greșeală la un fișier nu lasă site-ul pe jumătate
const gata = [...LOCURI, 'scripts/lib/seo.mjs'].map((rel) => {
  const t = citeste(rel);
  if (rel.endsWith('sablon.mjs') ? /^  ssm: \{/m.test(t) : t.includes('ssm/index.html')) { console.log(rel, 'avea deja SSM'); return null; }
  if (rel === 'index.html') return [rel, primaPagina(t)];
  if (rel.endsWith('seo.mjs')) return [rel, seo(t)];
  if (rel.endsWith('.mjs')) return [rel, dubleaza(t, new RegExp(`^  ${id}: \\{\\r?\\n[\\s\\S]*?^  \\},\\r?\\n`, 'm'), 1, rel, (x) => K(x).replace(new RegExp(`^  ${id}:`), '  ssm:'))];
  return [rel, dubleaza(t, LINK, rel.includes('subsol') ? 3 : 1, rel)];
}).filter(Boolean);
gata.forEach(([rel, t]) => fs.writeFileSync(path.join(ROOT, rel), t));
console.log('integreaza-ssm:', gata.length, 'fișiere scrise');
