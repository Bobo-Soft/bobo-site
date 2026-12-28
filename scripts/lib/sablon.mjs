// Șablonul comun al site-ului BOBO: antet, sub-meniu de produs și subsol, puse în fiecare pagină între marcaje.
// Paginile rămân HTML static (merg și deschise direct din disc); scriptul doar rescrie zonele marcate:
//   <!-- #antet --> … <!-- /antet -->   <!-- #subnav --> … <!-- /subnav -->   <!-- #subsol --> … <!-- /subsol -->
// Ca să adaugi un produs: o intrare în partials/antet.html (meniu), una în partials/subsol.html,
// un card în index.html (secțiunea #produse) și, dacă are mai multe pagini, o intrare în SUBNAV mai jos.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');

export const SUBNAV = {
  cabinet: {
    titlu: 'BOBO Cabinet',
    linkuri: [
      ['cabinet/index.html', 'Prezentare'],
      ['cabinet/index.html#functii', 'Funcții'],
      ['cabinet/index.html#pret', 'Preț'],
      ['cabinet/ghid/index.html', 'Instalare și ghid'],
      ['cabinet/ghiduri/index.html', 'Ghiduri'],
      ['cabinet/index.html#intrebari', 'Întrebări'],
      ['cabinet/termeni/index.html', 'Termeni și confidențialitate'],
      ['cabinet/retragere/index.html', 'Retrage-te din contract'],
    ],
  },
  kineto: {
    titlu: 'BOBO Kineto',
    linkuri: [
      ['kineto/index.html', 'Prezentare'],
      ['kineto/index.html#functii', 'Funcții'],
      ['kineto/index.html#pret', 'Preț'],
      ['kineto/ghid/index.html', 'Instalare și ghid'],
      ['kineto/ghiduri/index.html', 'Ghiduri'],
      ['kineto/index.html#intrebari', 'Întrebări'],
      ['kineto/termeni/index.html', 'Termeni și confidențialitate'],
      ['kineto/retragere/index.html', 'Retrage-te din contract'],
    ],
  },
  traducator: {
    titlu: 'BOBO Traducător',
    linkuri: [
      ['traducator/index.html', 'Prezentare'],
      ['traducator/index.html#functii', 'Funcții'],
      ['traducator/index.html#pret', 'Preț'],
      ['traducator/ghid/index.html', 'Instalare și ghid'],
      ['traducator/ghiduri/index.html', 'Ghiduri'],
      ['traducator/index.html#intrebari', 'Întrebări'],
      ['traducator/termeni/index.html', 'Termeni și confidențialitate'],
      ['traducator/retragere/index.html', 'Retrage-te din contract'],
    ],
  },
  nutritie: {
    titlu: 'BOBO Nutriție',
    linkuri: [
      ['nutritie/index.html', 'Prezentare'],
      ['nutritie/index.html#functii', 'Funcții'],
      ['nutritie/index.html#pret', 'Preț'],
      ['nutritie/ghid/index.html', 'Instalare și ghid'],
      ['nutritie/ghiduri/index.html', 'Ghiduri'],
      ['nutritie/index.html#intrebari', 'Întrebări'],
      ['nutritie/termeni/index.html', 'Termeni și confidențialitate'],
      ['nutritie/retragere/index.html', 'Retrage-te din contract'],
    ],
  },
  ssm: {
    titlu: 'BOBO SSM',
    linkuri: [
      ['ssm/index.html', 'Prezentare'],
      ['ssm/index.html#functii', 'Funcții'],
      ['ssm/index.html#pret', 'Preț'],
      ['ssm/ghid/index.html', 'Instalare și ghid'],
      ['ssm/ghiduri/index.html', 'Ghiduri'],
      ['ssm/index.html#intrebari', 'Întrebări'],
      ['ssm/termeni/index.html', 'Termeni și confidențialitate'],
      ['ssm/retragere/index.html', 'Retrage-te din contract'],
    ],
  },
  haccp: {
    titlu: 'BOBO HACCP',
    linkuri: [
      ['haccp/index.html', 'Prezentare'],
      ['haccp/index.html#functii', 'Funcții'],
      ['haccp/index.html#pret', 'Preț'],
      ['haccp/ghid/index.html', 'Instalare și ghid'],
      ['haccp/ghiduri/index.html', 'Ghiduri'],
      ['haccp/index.html#intrebari', 'Întrebări'],
      ['haccp/termeni/index.html', 'Termeni și confidențialitate'],
      ['haccp/retragere/index.html', 'Retrage-te din contract'],
    ],
  },
  service: {
    titlu: 'BOBO Service',
    linkuri: [
      ['service/index.html', 'Prezentare'],
      ['service/index.html#functii', 'Funcții'],
      ['service/index.html#pret', 'Preț'],
      ['service/ghid/index.html', 'Instalare și ghid'],
      ['service/tutoriale/index.html', 'Tutoriale'],
      ['service/ghiduri/index.html', 'Ghiduri'],
      ['service/index.html#intrebari', 'Întrebări'],
      ['service/termeni/index.html', 'Termeni și confidențialitate'],
      ['service/retragere/index.html', 'Retrage-te din contract'],
    ],
  },
  rsvti: {
    titlu: 'BOBO RSVTI',
    linkuri: [
      ['rsvti/index.html', 'Prezentare'],
      ['rsvti/index.html#functii', 'Funcții'],
      ['rsvti/index.html#pret', 'Preț'],
      ['rsvti/ghid/index.html', 'Instalare și ghid'],
      ['rsvti/tutoriale/index.html', 'Tutoriale'],
      ['rsvti/index.html#intrebari', 'Întrebări'],
      ['rsvti/termeni/index.html', 'Termeni și confidențialitate'],
      ['rsvti/retragere/index.html', 'Retrage-te din contract'],
    ],
  },
  'bac-istorie': {
    titlu: 'BAC Istorie',
    linkuri: [
      ['bac-istorie/index.html', 'Prezentare'],
      ['bac-istorie/aplicatie/index.html', 'Aplicația'],
      ['bac-istorie/teme/index.html', 'Fișe gratuite'],
      ['bac-istorie/ghid/index.html', 'Ghid de învățare'],
      ['bac-istorie/ghiduri/index.html', 'Ghiduri de examen'],
      ['bac-istorie/index.html#pret', 'Preț'],
      ['bac-istorie/index.html#intrebari', 'Întrebări'],
      ['bac-istorie/termeni/index.html', 'Termeni și confidențialitate'],
      ['bac-istorie/retragere/index.html', 'Retrage-te din contract'],
    ],
  },
  'limbile-bibliei': {
    titlu: 'Limbile Bibliei cu BOBO',
    linkuri: [
      ['limbile-bibliei/index.html', 'Prezentare'],
      ['limbile-bibliei/aplicatie/index.html', 'Aplicația'],
      ['limbile-bibliei/index.html#cuprins', 'Cuprins'],
      ['limbile-bibliei/index.html#pret', 'Preț'],
      ['limbile-bibliei/ghiduri/index.html', 'Ghiduri'],
      ['limbile-bibliei/index.html#intrebari', 'Întrebări'],
      ['limbile-bibliei/termeni/index.html', 'Termeni și confidențialitate'],
      ['limbile-bibliei/retragere/index.html', 'Retrage-te din contract'],
    ],
  },
  transcriere: {
    titlu: 'BOBO Transcriere',
    linkuri: [
      ['transcriere/index.html', 'Prezentare'],
      ['transcriere/functii/index.html', 'Funcții'],
      ['transcriere/preturi/index.html', 'Prețuri'],
      ['transcriere/descarcare/index.html', 'Descărcare'],
      ['transcriere/organizatii/index.html', 'Pentru organizații'],
      ['transcriere/manual/index.html', 'Manual'],
      ['transcriere/ghiduri/index.html', 'Ghiduri'],
      ['transcriere/intrebari-frecvente/index.html', 'Întrebări frecvente'],
      ['transcriere/legal/index.html', 'Legal'],
      ['transcriere/retragere/index.html', 'Retrage-te din contract'],
    ],
  },
  browser: {
    titlu: 'BOBO Browser',
    linkuri: [
      ['browser/index.html', 'Prezentare'],
      ['browser/index.html#descarcare', 'Descărcare'],
      ['browser/index.html#instalare', 'Instalare pe Android'],
      ['browser/confidentialitate/index.html', 'Confidențialitate'],
    ],
  },
  foto: {
    titlu: 'BOBO Foto',
    linkuri: [
      ['foto/index.html', 'Prezentare'],
      ['foto/functii/index.html', 'Funcții'],
      ['foto/preturi/index.html', 'Prețuri'],
      ['foto/ghiduri/index.html', 'Ghiduri'],
      ['foto/descarcare/index.html', 'Descărcare'],
      ['foto/instalare/index.html', 'Instalare'],
      ['foto/folosire/index.html', 'Cum se folosește'],
      ['foto/intrebari-frecvente/index.html', 'Întrebări'],
      ['foto/legal/index.html', 'Legal'],
      ['foto/retragere/index.html', 'Retrage-te din contract'],
    ],
  },
  mypc: {
    titlu: 'My PC',
    linkuri: [
      ['mypc/index.html', 'Prezentare'],
      ['mypc/functii/index.html', 'Funcții'],
      ['mypc/descarcare/index.html', 'Descărcare'],
      ['mypc/instalare/index.html', 'Instalare'],
      ['mypc/folosire/index.html', 'Cum se folosește'],
      ['mypc/ghiduri/index.html', 'Ghiduri'],
      ['mypc/intrebari-frecvente/index.html', 'Întrebări'],
      ['mypc/confidentialitate/index.html', 'Confidențialitate'],
    ],
  },
  scandoc: {
    titlu: 'ScanDoc',
    linkuri: [
      ['scandoc/index.html', 'Prezentare'],
      ['scandoc/functii/index.html', 'Funcții'],
      ['scandoc/preturi/index.html', 'Prețuri'],
      ['scandoc/descarcare/index.html', 'Descărcare'],
      ['scandoc/instalare/index.html', 'Instalare'],
      ['scandoc/folosire/index.html', 'Cum se folosește'],
      ['scandoc/ghiduri/index.html', 'Ghiduri'],
      ['scandoc/intrebari-frecvente/index.html', 'Întrebări'],
      ['scandoc/confidentialitate/index.html', 'Confidențialitate'],
    ],
  },
};

/** prefixul relativ către rădăcina site-ului pentru o pagină (cale cu „/”, relativă la ROOT) */
export function rootPrefix(rel) {
  if (rel === '404.html') return '/'; // 404 e servită la orice adresă: căi absolute
  const depth = rel.split('/').length - 1;
  return depth ? '../'.repeat(depth) : '';
}

/** secțiunea (primul folder) a paginii: „transcriere”, „browser” sau „” */
export function sectionOf(rel) {
  const first = rel.split('/')[0];
  return SUBNAV[first] ? first : '';
}

function subnavHtml(rel, R) {
  const sec = sectionOf(rel);
  if (!sec) return '';
  const s = SUBNAV[sec];
  // pagina activă: potrivire exactă; altfel, cel mai lung prefix de folder (ex. transcriere/legal/eula/ → Legal)
  let active = s.linkuri.find(([href]) => href === rel)?.[0];
  if (!active) {
    const cand = s.linkuri.filter(([href]) => !href.includes('#') && href.endsWith('/index.html') && rel.startsWith(href.replace(/index\.html$/, '')));
    cand.sort((a, b) => b[0].length - a[0].length);
    active = cand[0]?.[0];
  }
  const links = s.linkuri.map(([href, label]) => `<a href="${R}${href}"${href === active ? ' aria-current="page"' : ''}>${label}</a>`).join('\n    ');
  // banda ofertei de lansare (umplută de actualizeaza-pagini.mjs din config/plati.json; goală după expirare)
  const banda = sec === 'transcriere' ? '<!-- lansare:banda --><!-- /lansare:banda -->\n' : '';
  return `${banda}<nav class="subnav" aria-label="Pagini ${s.titlu}">\n  <div class="wrap">\n    <b>${s.titlu}</b>\n    ${links}\n  </div>\n</nav>`;
}

function headerHtml(rel, R) {
  let h = read('partials/antet.html').replace(/\{\{R\}\}/g, R).trim();
  const sec = sectionOf(rel);
  if (sec) h = h.replace(`data-nav="${sec}"`, `data-nav="${sec}" aria-current="page"`);
  return h;
}

export function applyTemplate(html, rel) {
  const R = rootPrefix(rel);
  const swap = (src, name, content) => {
    const re = new RegExp(`<!-- #${name} -->[\\s\\S]*?<!-- /${name} -->`);
    if (!re.test(src)) return src;
    return src.replace(re, () => `<!-- #${name} -->\n${content}\n<!-- /${name} -->`);
  };
  html = swap(html, 'antet', headerHtml(rel, R));
  html = swap(html, 'subnav', subnavHtml(rel, R));
  html = swap(html, 'subsol', read('partials/subsol.html').replace(/\{\{R\}\}/g, R).trim());
  html = html.replace(/<body([^>]*?)\sdata-root="[^"]*"/, '<body$1').replace(/<body/, `<body data-root="${R}"`);
  return html;
}

/** pagina completă pentru textele generate (legal, manual) */
export function pageShell({ rel, title, description, body, lang = 'ro' }) {
  const R = rootPrefix(rel);
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="icon" href="${R}favicon.ico" sizes="any">
<link rel="stylesheet" href="/fonts/fonturi.css">
<link rel="stylesheet" href="${R}css/site.css">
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
  return applyTemplate(html, rel);
}

export function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/** toate paginile HTML ale site-ului (fără docs/, partials/, scripts/) */
export function allPages(dir = ROOT, base = '') {
  const skip = new Set(['docs', 'partials', 'scripts', 'node_modules', 'config', '.git']);
  let out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.isDirectory()) { if ((!skip.has(e.name) && !/^(backup-|[-_]secrete)/.test(e.name)) || base) out = out.concat(allPages(path.join(dir, e.name), base + e.name + '/')); }
    else if (e.name.endsWith('.html')) out.push(base + e.name);
  }
  return out;
}
