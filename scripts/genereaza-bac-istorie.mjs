// BAC Istorie cu BOBO: generează fișele gratuite (pagini statice, pentru Google) din bac-istorie/date/gratuit.json:
//   bac-istorie/teme/index.html și bac-istorie/teme/<id>/index.html;
// și ghidurile de examen din scripts/ghiduri/bac-istorie.mjs:
//   bac-istorie/ghiduri/index.html și bac-istorie/ghiduri/<id>/index.html.
// Prezentarea (bac-istorie/index.html), ghidul (bac-istorie/ghid/), aplicația și paginile legale sunt scrise de mână.
// Conținutul plătit NU e în acest depozit (stă pe serverul de licențe). Rulare:
//   node scripts/genereaza-bac-istorie.mjs && node scripts/actualizeaza-pagini.mjs
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, esc } from './lib/sablon.mjs';
import GHIDURI from './ghiduri/bac-istorie.mjs';

const data = JSON.parse(fs.readFileSync(path.join(ROOT, 'bac-istorie/date/gratuit.json'), 'utf8'));
const FONTS = '/fonts/fonturi.css';
const DOMENIU = 'https://bobobrowser.eu';

// titlul și descrierea fiecărei fișe, pentru Google: titlu cel mult 60 de caractere, descriere 120-158
const SEO = {
  romanitatea: ['Romanitatea românilor: fișă BAC istorie 2027 | BOBO', 'Romanitatea românilor pentru BAC istorie: etnogeneza, izvoarele medievale, cronicarii, Școala Ardeleană, Roesler și Xenopol, plus cronologie și greșeli.'],
  'democratie-totalitarism': ['Democrație și totalitarism: fișă BAC istorie 2027 | BOBO', 'Secolul XX pentru BAC istorie: democrație, comunism, fascism și nazism, regimurile autoritare din România și practicile politice comuniste. Fișă gratuită.'],
  constitutii: ['Constituțiile României: fișă BAC istorie 2027 | BOBO', 'Constituțiile României pentru BAC istorie: 1866, 1923, 1938, 1948, 1952, 1965 și 1991. Principii, drepturi, context, cronologie și greșeli frecvente.'],
  'autonomii-institutii': ['Autonomii locale și instituții centrale: fișă BAC | BOBO', 'Autonomii locale și instituții centrale, secolele IX-XVIII: voievodate, întemeierea statelor medievale, domnia, Sfatul domnesc, fanarioții. Fișă BAC istorie.'],
  'statul-modern': ['Statul român modern: fișă BAC istorie 2027 | BOBO', 'Statul român modern pentru BAC istorie: proiecte politice, 1848, Unirea din 1859, reformele lui Cuza, independența și Marea Unire. Fișă cu cronologie.'],
  'romania-postbelica': ['România postbelică: fișă BAC istorie 2027 | BOBO', 'România postbelică pentru BAC istorie: stalinismul, național-comunismul, disidența anticomunistă, decembrie 1989 și democrația de după. Fișă gratuită.'],
  'diplomatie-conflict': ['Diplomație și conflict: fișă BAC istorie 2027 | BOBO', 'Spațiul românesc între diplomație și conflict: tratate, alianțe și bătălii de la Mircea cel Bătrân la Dimitrie Cantemir. Fișă BAC istorie cu cronologie.'],
  'concertul-european': ['România și concertul european: fișă BAC istorie | BOBO', 'România și concertul european pentru BAC istorie: criza orientală, 1877-1878, alianțele interbelice, pierderile din 1940 și cele două războaie mondiale.'],
  'razboiul-rece': ['România în războiul rece: fișă BAC istorie 2027 | BOBO', 'România în perioada războiului rece, pentru BAC istorie: CAER, Tratatul de la Varșovia, declarația din 1964, august 1968 și izolarea din anii 1980. Fișă.'],
};

function shell({ R, title, desc, body, jsonld, og = '' }) {
  if (title.length > 60) throw new Error(`titlu prea lung (${title.length}): ${title}`);
  if (desc.length < 120 || desc.length > 158) throw new Error(`descriere de ${desc.length} caractere (trebuie 120-158): ${desc}`);
  return `<!doctype html>
<html lang="ro">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="icon" href="${R}favicon.ico" sizes="any">
<link rel="stylesheet" href="${FONTS}">
<link rel="stylesheet" href="${R}css/site.css">
<link rel="stylesheet" href="${R}bac-istorie/bac.css">
${jsonld ? `<script type="application/ld+json">${JSON.stringify(jsonld).replace(/</g, '\\u003c')}</script>` : ''}${og}
</head>
<body>
<!-- #antet --><!-- /antet -->
<!-- #subnav --><!-- /subnav -->
<main id="continut">
${body}
</main>
<!-- #subsol --><!-- /subsol -->
<script src="${R}js/site.js"></script>
</body>
</html>
`;
}

const cta = (R) => `<div class="notice" style="margin-top:28px">
  <p><strong>Exersează tema în aplicație:</strong> teste grilă cu explicații, eseuri cu barem pe care te verifici singur și variante complete în formatul modelului oficial BAC 2027. Ai și un plan de învățare lună cu lună în <a href="${R}bac-istorie/ghid/index.html">ghid</a>.</p>
  <p style="margin-top:12px"><a class="btn gold" href="${R}bac-istorie/aplicatie/index.html">Deschide aplicația (gratuit)</a> <a class="btn ghost" href="${R}bac-istorie/index.html#pret">Vezi versiunea completă</a></p>
</div>`;

const ghiduriLinkuri = (R) => `<h2>Cum aduni punctele la examen</h2>
    <ul class="bac-list">
${GHIDURI.map((g) => `      <li><a href="${R}bac-istorie/ghiduri/${g.id}/index.html">${esc(g.card)}</a></li>`).join('\n')}
    </ul>`;

// trimiterea din fiecare fișă (sub cronologie) la ghidul care ajută cel mai mult la tema ei: [ghid, înainte, textul legăturii, după]
const GHID_TEMA = {
  romanitatea: ['cum-inveti-anii-personalitatile', 'Încurci autorii și operele? Vezi ', 'cum înveți anii și personalitățile', '.'],
  'democratie-totalitarism': ['intrebari-pe-surse', 'La o practică politică nu ajunge numele. Vezi ', 'cum o prezinți cu două informații', '.'],
  constitutii: ['cronologie-pe-teme', 'Unii dintre acești ani apar și la alte teme. Îi găsești în ', 'cronologia pentru BAC, pe teme', '.'],
  'autonomii-institutii': ['cronologie-pe-teme', 'Greșești la secole și jumătăți de secol? Vezi ', 'cum le traduci în ani', '.'],
  'statul-modern': ['cum-scrii-eseul', 'Pe tema aceasta ai și un ', 'eseu model, comentat pe barem', '.'],
  'romania-postbelica': ['cum-inveti-anii-personalitatile', 'Anii 1945-1948 se învață ușor împreună. Vezi ', 'cum legi anii în lanțuri', '.'],
  'diplomatie-conflict': ['cum-inveti-anii-personalitatile', 'Prea multe tratate? Vezi ', 'cum ții minte anii doi câte doi', '.'],
  'concertul-european': ['relatia-cauza-efect', 'Ai un exercițiu rezolvat despre vara anului 1940 în ghidul despre ', 'relația cauză-efect', '.'],
  'razboiul-rece': ['relatia-cauza-efect', 'Leagă anii între ei, nu îi învăța separat: vezi ', 'cum formulezi relația cauză-efect', '.'],
};
function ghidTema(id, R) {
  const [g, inainte, text, dupa] = GHID_TEMA[id];
  if (!GHIDURI.some((x) => x.id === g)) throw new Error(`ghid inexistent pentru tema ${id}: ${g}`);
  return `<p>${esc(inainte)}<a href="${R}bac-istorie/ghiduri/${g}/index.html">${esc(text)}</a>${esc(dupa)}</p>`;
}

function temaPage(t, i) {
  const R = '../../../';
  const prev = data.teme[i - 1], next = data.teme[i + 1];
  const body = `
<div class="page-head">
  <div class="wrap">
    <p class="crumbs"><a href="${R}bac-istorie/index.html">BAC Istorie</a> › <a href="${R}bac-istorie/teme/index.html">Fișe pe teme</a></p>
    <div class="eyebrow">Tema ${t.nr} · ${esc(t.domeniu)}</div>
    <h1>${esc(t.titlu)}</h1>
    <p class="lead">${esc(t.rezumat)}</p>
  </div>
</div>
<section class="sec">
  <div class="wrap prose bac-view">
${t.sectiuni.map((s) => `    <h2>${esc(s.titlu)}</h2>
    <ul class="bac-list">
${s.puncte.map((p) => `      <li>${esc(p)}</li>`).join('\n')}
    </ul>`).join('\n')}
    <h2>Cronologie</h2>
    <ul class="bac-time">
${t.cronologie.map((c) => `      <li><b>${esc(c.an)}</b> ${esc(c.ev)}</li>`).join('\n')}
    </ul>
    ${ghidTema(t.id, R)}
    <h2>Termeni de știut</h2>
    <div class="bac-terms">
${t.termeni.map((x) => `      <div><b>${esc(x.t)}</b>: ${esc(x.d)}</div>`).join('\n')}
    </div>
    <h2>Greșeli frecvente la BAC</h2>
    <div class="bac-warn"><ul class="bac-list">
${t.greseli.map((g) => `      <li>${esc(g)}</li>`).join('\n')}
    </ul></div>
    <h2>Vezi pe hartă</h2>
    <p>${t.atlas.map((a) => `<a class="btn ghost" href="${esc(a.url)}" target="_blank" rel="noopener">${esc(a.text)} ↗</a>`).join(' ')}</p>
    ${ghiduriLinkuri(R)}
    ${cta(R)}
    <p class="muted small" style="margin-top:24px">Fișă realizată de BOBO după programa de bacalaureat la istorie și modelul oficial de subiect 2027. Ai găsit o greșeală? Scrie-ne la <a href="mailto:grigore.bobo.d@gmail.com">grigore.bobo.d@gmail.com</a>.</p>
    <p class="bac-row">${prev ? `<a href="${R}bac-istorie/teme/${prev.id}/index.html">← ${esc(prev.scurt)}</a>` : ''} ${next ? `<a href="${R}bac-istorie/teme/${next.id}/index.html" style="margin-left:auto">${esc(next.scurt)} →</a>` : ''}</p>
  </div>
</section>`;
  const [title, desc] = SEO[t.id];
  const jsonld = { '@context': 'https://schema.org', '@type': 'LearningResource', name: t.titlu, inLanguage: 'ro', educationalLevel: 'clasa a XII-a, bacalaureat', learningResourceType: 'fișă de recapitulare', isAccessibleForFree: true, provider: { '@type': 'Organization', name: 'BOBO Soft', url: 'https://bobobrowser.eu/' } };
  return shell({ R, title, desc, body, jsonld });
}

function indexPage() {
  const R = '../../';
  const body = `
<div class="page-head">
  <div class="wrap">
    <p class="crumbs"><a href="${R}bac-istorie/index.html">BAC Istorie</a></p>
    <div class="eyebrow">Gratuit</div>
    <h1>Fișe BAC istorie pe cele 9 teme din programă</h1>
    <p class="lead">Recapitulare pentru proba de istorie de la bacalaureat 2027: idei principale, cronologie, termeni și greșeli frecvente.</p>
  </div>
</div>
<section class="sec">
  <div class="wrap">
    <div class="bac-cards">
${data.teme.map((t) => `      <a class="bac-card" href="${R}bac-istorie/teme/${t.id}/index.html"><span>${t.nr}. ${esc(t.domeniu)}</span><b>${esc(t.titlu)}</b></a>`).join('\n')}
    </div>
    <p style="margin-top:20px">Știi temele, dar nu și cum se dau punctele? Citește <a href="${R}bac-istorie/ghiduri/index.html">ghidurile de examen</a>: structura subiectului, eseul, cerințele pe surse și greșelile frecvente. Pentru organizare ai un <a href="${R}bac-istorie/ghiduri/plan-recapitulare-12-8-4-saptamani/index.html">plan de recapitulare pe săptămâni</a>.</p>
    ${cta(R)}
  </div>
</section>`;
  return shell({ R, title: 'Fișe BAC istorie 2027, gratuite, pe toate temele | BOBO', desc: 'Fișe gratuite pentru BAC istorie 2027, pe toate cele 9 teme din programă: idei principale, cronologie, termeni și greșeli frecvente. Se citesc fără cont.', body });
}

const org = { '@type': 'Organization', name: 'BOBO Soft', url: DOMENIU + '/', logo: { '@type': 'ImageObject', url: DOMENIU + '/icon-512.png' } };
const IMG = DOMENIU + '/bac-istorie/img/aplicatie.jpg';
function ghidPage(g) {
  const R = '../../../';
  const alte = GHIDURI.filter((x) => x !== g);
  const body = `
<div class="page-head">
  <div class="wrap">
    <p class="crumbs"><a href="${R}bac-istorie/index.html">BAC Istorie</a> › <a href="${R}bac-istorie/ghiduri/index.html">Ghiduri de examen</a></p>
    <div class="eyebrow">Ghid gratuit · bacalaureat 2027</div>
    <h1>${esc(g.titlu)}</h1>
    <p class="lead">${esc(g.lead)}</p>
  </div>
</div>
<section class="sec">
  <div class="wrap">
    <article class="prose">
${g.corp}
    </article>
    <div class="prose">
    <h2>Citește și</h2>
    <ul>
${alte.map((x) => `      <li><a href="../${x.id}/index.html">${esc(x.card)}</a></li>`).join('\n')}
      <li><a href="${R}bac-istorie/ghid/index.html">Planul de învățare lună cu lună</a></li>
    </ul>
    ${cta(R)}
    <p class="muted small" style="margin-top:24px">${g.nota}</p>
    <p class="muted small">BAC Istorie cu BOBO este un produs independent al Denciuț Grigore Bogdan I.I. și nu este afiliat Ministerului Educației. Ai găsit o greșeală? Scrie-ne la <a href="mailto:grigore.bobo.d@gmail.com">grigore.bobo.d@gmail.com</a>.</p>
    </div>
  </div>
</section>`;
  const jsonld = { '@context': 'https://schema.org', '@type': 'Article', headline: g.titlu, description: g.desc, inLanguage: 'ro', isAccessibleForFree: true, datePublished: g.data, dateModified: g.modificat || g.data, image: IMG, mainEntityOfPage: `${DOMENIU}/bac-istorie/ghiduri/${g.id}/`, author: org, publisher: org };
  const og = `\n<meta property="og:type" content="article">\n<meta property="og:title" content="${esc(g.titlu)}">\n<meta property="og:image" content="${IMG}">`;
  return shell({ R, title: g.title, desc: g.desc, body, jsonld, og });
}

function ghiduriIndex() {
  const R = '../../';
  const body = `
<div class="page-head">
  <div class="wrap">
    <p class="crumbs"><a href="${R}bac-istorie/index.html">BAC Istorie</a> › Ghiduri de examen</p>
    <div class="eyebrow">Gratuit</div>
    <h1>Ghiduri pentru BAC la istorie 2027</h1>
    <p class="lead">Cum arată subiectul, cum se dau punctele și ce să scrii ca să le iei, plus un plan pe săptămâni și anii de reținut. Pentru lecții, folosește <a href="${R}bac-istorie/teme/index.html">fișele pe cele 9 teme</a>.</p>
  </div>
</div>
<section class="sec">
  <div class="wrap">
    <div style="display:grid;gap:18px">
${GHIDURI.map((g) => `      <a class="card" style="display:block;text-decoration:none" href="${g.id}/index.html"><h2 style="font-size:1.25rem">${esc(g.titlu)}</h2><p>${esc(g.desc)}</p></a>`).join('\n')}
      <a class="card" style="display:block;text-decoration:none" href="${R}bac-istorie/ghid/index.html"><h2 style="font-size:1.25rem">Cum înveți pentru BAC la istorie 2027</h2><p>Planul lună cu lună până la probă și pașii prin care folosești aplicația.</p></a>
    </div>
    ${cta(R)}
  </div>
</section>`;
  return shell({ R, title: 'Ghiduri BAC istorie 2027: subiecte, eseu, punctaj | BOBO', desc: 'Ghiduri gratuite pentru BAC istorie 2027: structura subiectului și punctajul, eseul pe barem, cerințele pe surse și greșelile frecvente, cu exemple rezolvate.', body });
}

const out = (rel, html) => { const f = path.join(ROOT, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, html); };
out('bac-istorie/teme/index.html', indexPage());
data.teme.forEach((t, i) => out(`bac-istorie/teme/${t.id}/index.html`, temaPage(t, i)));
out('bac-istorie/ghiduri/index.html', ghiduriIndex());
GHIDURI.forEach((g) => out(`bac-istorie/ghiduri/${g.id}/index.html`, ghidPage(g)));
console.log(`genereaza-bac-istorie: ${data.teme.length + GHIDURI.length + 2} pagini`);
