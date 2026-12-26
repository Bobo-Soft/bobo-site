// O singură rulare: pune „Limbile Bibliei cu BOBO” în meniu, subsol, submeniu, pe prima pagină, în datele pentru Google și în sitemap.xml,
// imediat după BAC Istorie. Idempotent; întâi se pregătește tot, apoi se scrie.
// Rulare din bobo-site: node scripts/integreaza-limbile-bibliei.mjs && node scripts/genereaza-limbile-bibliei.mjs && node scripts/actualizeaza-pagini.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ID = 'limbile-bibliei', NUME = 'Limbile Bibliei cu BOBO';
const DESC = 'Curs web în română de greacă și ebraică biblică: 44 de lecții, cartonașe, exerciții și texte biblice cu fiecare cuvânt analizat.';
/** Adaugă `nou` imediat după singurul loc găsit de `re`. */
function dupa(t, re, nou, rel) {
  const n = [...t.matchAll(new RegExp(re.source, re.flags.includes('g') ? re.flags : re.flags + 'g'))].length;
  if (n !== 1) throw new Error(`${rel}: ${re} se potrivește de ${n} ori`);
  return t.replace(re, (x) => x + (typeof nou === 'function' ? nou(x) : nou));
}
const RAND = (pagina, inainte = '') => new RegExp(`^[ \\t]*${inainte}<a href="(?:\\{\\{R\\}\\})?bac-istorie/${pagina}index\\.html"[^>]*>[^<]*</a>(?:</li>)?\\r?\\n`, 'm');
const legatura = (text) => (x) => x.replaceAll('bac-istorie', ID).replace(/>[^<>]+<\/a>/, `>${text}</a>`);
const meniu = (t, rel) => dupa(t, RAND(''), legatura('Limbile Bibliei'), rel);
const subsol = (t, rel) => dupa(dupa(dupa(t, RAND('', '<li>'), legatura(NUME), rel), RAND('termeni/', '<li>'), legatura(`Termeni ${NUME}`), rel), RAND('retragere/', '<li>'), legatura(`Retrage-te din contract aici (${NUME})`), rel);
const ARTICOL = `      <article class="prod">
        <div class="pimg"><img src="${ID}/img/lectie.jpg" width="1280" height="860" alt="${NUME}: o lecție de greacă biblică" loading="lazy"></div>
        <div class="pbody">
          <div class="eyebrow">Curs web · telefon și calculator</div>
          <h3>${NUME}</h3>
          <p>Greacă și ebraică biblică, de la alfabet la citirea textului. 44 de lecții în română, cartonașe și texte cu fiecare cuvânt explicat.</p>
          <div class="pfoot"><span class="pill free">Primele lecții gratuite</span><a href="${ID}/index.html" data-i18n="more">Detalii →</a></div>
        </div>
      </article>
`;
const CARD = `      <div class="card"><div class="eyebrow" data-i18n="sLimE">Greacă și ebraică biblică · Web</div><h3>${NUME}</h3><p data-i18n="sLimP">44 de lecții în română, cartonașe și texte biblice cu fiecare cuvânt explicat. Primele lecții gratuite, apoi 149 lei, o singură plată.</p><div class="foot"><span class="pill sale" data-i18n="pLife">Licență pe viață</span><a href="${ID}/index.html" data-i18n="open">Deschide →</a></div></div>\n`;
function primaPagina(t, rel) {
  // meniul și subsolul, fără legăturile din articole; apoi articolul, cardul și varianta în engleză a cardului
  const m = t.match(/<article class="prod">(?:(?!<\/article>)[\s\S])*?bac-istorie\/index\.html(?:(?!<\/article>)[\s\S])*?<\/article>\r?\n/);
  if (!m) throw new Error(`${rel}: lipsește articolul BAC Istorie`);
  let nou = dupa(t, RAND(''), legatura('Limbile Bibliei'), rel);
  nou = subsol(nou, rel).replace(m[0], () => m[0] + ARTICOL);
  nou = dupa(nou, /^[ \t]*<div class="card">.*<h3>BAC Istorie cu BOBO<\/h3>.*<\/div>\r?\n/m, CARD, rel);
  return dupa(nou, /window\.BOBO_EN=\{/, 'sLimE:"Biblical Greek and Hebrew · Web",sLimP:"44 lessons, flashcards and Bible texts with every word explained. In Romanian. First lessons free, then €29, paid once.",', rel);
}
const LD = `  '${ID}/index.html': {
    '@type': 'WebApplication', name: '${NUME}', description: '${DESC}', url: D + '/${ID}/', image: D + OG_IMG,
    operatingSystem: 'Orice sistem, în browser', applicationCategory: 'EducationalApplication', inLanguage: 'ro', publisher: ORG,
    offers: [oferta(149, 'RON', D + '/${ID}/#pret', { eligibleRegion: 'RO', description: 'Cursul complet, o singură plată. Primele lecții sunt gratuite.' }), oferta(29, 'EUR', D + '/${ID}/#pret', { description: 'Prețul pentru cumpărătorii din afara României.' })],
  },
`;
const SUBNAV = `  'limbile-bibliei': {
    titlu: 'Limbile Bibliei cu BOBO',
    linkuri: [
      ['limbile-bibliei/index.html', 'Prezentare'],
      ['limbile-bibliei/aplicatie/index.html', 'Aplicația'],
      ['limbile-bibliei/index.html#cuprins', 'Cuprins'],
      ['limbile-bibliei/index.html#pret', 'Preț'],
      ['limbile-bibliei/index.html#intrebari', 'Întrebări'],
      ['limbile-bibliei/termeni/index.html', 'Termeni și confidențialitate'],
      ['limbile-bibliei/retragere/index.html', 'Retrage-te din contract'],
    ],
  },
`;
const harta = (t) => t.replace(/([ \t]*)<\/urlset>/, (x) => ['', 'aplicatie/', 'retragere/', 'termeni/'].map((p) => `  <url><loc>https://bobobrowser.eu/${ID}/${p}</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod></url>\n`).join('') + x);
/** Un „%” stricat după # în adresă oprea scriptul comun al site-ului. */
const ANCORA = "var el = document.getElementById(decodeURIComponent(location.hash.slice(1)));";
const ancora = (t, rel) => { if (!t.includes(ANCORA)) { console.log(rel, 'nu mai are ancora veche'); return t; } return t.replace(ANCORA, () => "var el = null;\n    try { el = document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch (e) { /* ancoră scrisă greșit */ }"); };
const LUCRU = [['partials/antet.html', meniu], ['partials/subsol.html', subsol], ['index.html', primaPagina], ['scripts/lib/seo.mjs', (t, rel) => dupa(t, /^  'bac-istorie\/index\.html': \{\r?\n[\s\S]*?^  \},\r?\n/m, LD, rel)], ['scripts/lib/sablon.mjs', (t, rel) => dupa(t, /^  'bac-istorie': \{\r?\n[\s\S]*?^  \},\r?\n/m, SUBNAV, rel)], ['sitemap.xml', harta], ['js/site.js', ancora]];
const gata = LUCRU.filter(([rel]) => fs.existsSync(path.join(ROOT, rel))).map(([rel, f]) => {
  const t = fs.readFileSync(path.join(ROOT, rel), 'utf8');
  if (t.includes(`${ID}/`)) { console.log(rel, 'avea deja', NUME); return null; }
  const nou = f(t, rel);
  return nou === t ? null : [rel, nou];
}).filter(Boolean);
gata.forEach(([rel, t]) => fs.writeFileSync(path.join(ROOT, rel), t));
console.log('integreaza-limbile-bibliei:', gata.map(([r]) => r).join(', ') || 'nimic de scris');
