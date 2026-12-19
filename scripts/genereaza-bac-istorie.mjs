// BAC Istorie cu BOBO: generează fișele gratuite (pagini statice, pentru Google) din bac-istorie/date/gratuit.json:
//   bac-istorie/teme/index.html și bac-istorie/teme/<id>/index.html.
// Conținutul plătit NU e în acest depozit (stă pe serverul de licențe). Rulare:
//   node scripts/genereaza-bac-istorie.mjs && node scripts/actualizeaza-pagini.mjs
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, esc } from './lib/sablon.mjs';

const data = JSON.parse(fs.readFileSync(path.join(ROOT, 'bac-istorie/date/gratuit.json'), 'utf8'));
const FONTS = '/fonts/fonturi.css';

function shell({ R, title, desc, body, jsonld }) {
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
${jsonld ? `<script type="application/ld+json">${JSON.stringify(jsonld).replace(/</g, '\\u003c')}</script>` : ''}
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
    ${cta(R)}
    <p class="muted small" style="margin-top:24px">Fișă realizată de BOBO după programa de bacalaureat la istorie și modelul oficial de subiect 2027. Ai găsit o greșeală? Scrie-ne la <a href="mailto:grigore.bobo.d@gmail.com">grigore.bobo.d@gmail.com</a>.</p>
    <p class="bac-row">${prev ? `<a href="${R}bac-istorie/teme/${prev.id}/index.html">← ${esc(prev.scurt)}</a>` : ''} ${next ? `<a href="${R}bac-istorie/teme/${next.id}/index.html" style="margin-left:auto">${esc(next.scurt)} →</a>` : ''}</p>
  </div>
</section>`;
  const title = `${t.scurt}: fișă BAC istorie 2027 | BOBO`;
  const desc = `Fișă gratuită pentru BAC la istorie: ${t.titlu}. Idei principale, cronologie, termeni și greșeli frecvente.`.slice(0, 300);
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
    <p class="lead">Recapitulare pentru proba de istorie de la bacalaureat 2027: idei principale, cronologie, termeni și greșelile pe care le fac cei mai mulți elevi.</p>
  </div>
</div>
<section class="sec">
  <div class="wrap">
    <div class="bac-cards">
${data.teme.map((t) => `      <a class="bac-card" href="${R}bac-istorie/teme/${t.id}/index.html"><span>${t.nr}. ${esc(t.domeniu)}</span><b>${esc(t.titlu)}</b></a>`).join('\n')}
    </div>
    ${cta(R)}
  </div>
</section>`;
  return shell({ R, title: 'Fișe BAC istorie 2027, gratuite, pe toate temele | BOBO', desc: 'Fișe gratuite pentru BAC la istorie 2027, pe cele 9 teme din programă: romanitatea, constituțiile, statul român modern, România postbelică, relațiile internaționale și altele.', body });
}

const out = (rel, html) => { const f = path.join(ROOT, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, html); };
out('bac-istorie/teme/index.html', indexPage());
data.teme.forEach((t, i) => out(`bac-istorie/teme/${t.id}/index.html`, temaPage(t, i)));
console.log(`genereaza-bac-istorie: ${data.teme.length + 1} pagini`);
