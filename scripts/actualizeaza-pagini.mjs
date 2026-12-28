// Actualizează toate paginile site-ului BOBO, fără build complicat:
//  1) pune antetul, sub-meniul și subsolul comune (partials/*.html) între marcaje, în fiecare pagină;
//  2) copiază static în HTML valorile din config/descarcari.json și config/plati.json
//     (ca pagina să arate corect și fără JavaScript; cu JavaScript, site.js citește oricum JSON-ul la încărcare);
//  3) pune canonical, Open Graph absolut și FAQPage (scripts/lib/seo.mjs);
//  4) scrie pe prima pagină legăturile spre ghiduri (<!-- ghiduri:acasa -->) și pagina ghiduri/index.html cu toate ghidurile, din listele …/ghiduri/index.html;
//  5) reface sitemap.xml.
// Rulare:  node scripts/actualizeaza-pagini.mjs   [--domeniu https://bobobrowser.eu]
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, SUBNAV, applyTemplate, allPages, esc, pageShell, rootPrefix } from './lib/sablon.mjs';
import crypto from 'node:crypto';
import { applySeo, eArhiva } from './lib/seo.mjs';

const arg = process.argv.indexOf('--domeniu');
const DOMAIN = (arg > 0 ? process.argv[arg + 1] : 'https://bobobrowser.eu').replace(/\/+$/, '');

const descarcari = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/descarcari.json'), 'utf8'));
const plati = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/plati.json'), 'utf8'));
const checkout = typeof plati.checkout_url === 'string' && /^https:\/\//.test(plati.checkout_url.trim()) ? plati.checkout_url.trim() : '';
// Oferta de lansare (config/plati.json → lansare): activă dacă acum < pana_la. După expirare, o nouă rulare
// golește blocurile <!-- lansare:… --> și pune la loc prețul normal; până atunci, js/site.js le ascunde în browser.
const L = plati.lansare && typeof plati.lansare === 'object' ? plati.lansare : null;
const lansareMs = L ? Date.parse(L.pana_la || '') : NaN;
const lansareActiva = Number.isFinite(lansareMs) && Date.now() < lansareMs;
const pretNormal = plati.pret || '49,45 € / 248 lei';
const pret = lansareActiva ? L.pret : pretNormal;

function fmtSize(b) {
  if (typeof b !== 'number' || !isFinite(b) || b <= 0) return '';
  if (b >= 1073741824) return (b / 1073741824).toFixed(2).replace('.', ',') + ' GB';
  if (b >= 1048576) return (b / 1048576).toFixed(1).replace('.', ',') + ' MB';
  return Math.round(b / 1024) + ' KB';
}

function setField(block, f, value) {
  if (value === undefined || value === null || value === '') return block;
  const re = new RegExp(`(<(\\w+)[^>]*\\sdata-f="${f}"[^>]*>)[^<]*(</\\2>)`, 'g');
  return block.replace(re, (_, open, tag, close) => open + esc(value) + close);
}

function bakeDownloads(html) {
  return html.replace(/<!-- dl:(\w+) -->([\s\S]*?)<!-- \/dl:\1 -->/g, (all, key, block) => {
    const d = descarcari[key];
    if (!d) return all;
    block = setField(block, 'versiune', d.versiune);
    block = setField(block, 'nume_fisier', d.nume_fisier);
    block = setField(block, 'marime', d.marime_text || fmtSize(d.marime_octeti));
    block = setField(block, 'sha256', d.sha256);
    const ok = d.disponibil === true && /^https?:\/\//.test(d.url || '');
    block = block.replace(/<a ([^>]*?)data-f="link"[^>]*>/, (tag) => {
      const cls = (tag.match(/class="([^"]*)"/) || [, 'btn gold'])[1].replace(/\s*\bdisabled\b/g, '');
      return ok
        ? `<a class="${cls}" data-f="link" href="${esc(d.url)}" rel="noopener">`
        : `<a class="${cls} disabled" data-f="link" aria-disabled="true">`;
    });
    block = block.replace(/(<\w+[^>]*data-f="indisponibil")(\shidden)?/, (_, open) => open + (ok ? ' hidden' : ''));
    return `<!-- dl:${key} -->${block}<!-- /dl:${key} -->`;
  });
}

// blocurile ofertei: <!-- lansare:TIP -->…<!-- /lansare:TIP -->, cu TIP = banda | linie | linie-en | scurt
function lansareBlock(tip, R, eng) {
  if (!lansareActiva) return '';
  const pana = esc(L.pana_la);
  // fără preț tăiat / „în loc de”: regula Omnibus (prețul anterior = cel mai mic din ultimele 30 de zile)
  const ro = `Preț de lansare: <strong>${esc(L.pret_ron)} / ${esc(L.pret_eur)}</strong> ${esc(L.text_ro)}. De la 1 ianuarie: ${esc(L.pret_normal_ron)} / ${esc(L.pret_normal_eur)}.`;
  const euro = (p) => '€' + esc(p).replace(/[^\d,]/g, '').replace(',', '.');
  const en = `Launch price: <strong>${euro(L.pret_eur)}</strong> ${esc(L.text_en)}. From 1 January: ${euro(L.pret_normal_eur)}.`;
  if (tip === 'banda') {
    return `<div class="launch-bar" data-lansare-pana="${pana}" role="note"><div class="wrap"><span>${eng ? en : ro}</span> <a href="${R}transcriere/preturi/index.html"${eng ? ' hreflang="ro"' : ''}>${eng ? 'See prices (in Romanian) →' : 'Vezi prețurile →'}</a></div></div>`;
  }
  if (tip === 'linie') return `<p class="launch-line" data-lansare-pana="${pana}">${ro}</p>`;
  if (tip === 'scurt') return `<span class="launch-line" data-lansare-pana="${pana}" data-i18n-html="trLaunch">${ro}</span>`;
  return '';
}

function bakeLaunch(html, rel) {
  const R = rootPrefix(rel);
  return html.replace(/<!-- lansare:([\w-]+) -->[\s\S]*?<!-- \/lansare:\1 -->/g, (_, tip) => `<!-- lansare:${tip} -->${lansareBlock(tip, R, rel.startsWith('transcriere/en/'))}<!-- /lansare:${tip} -->`);
}

function bakeBuy(html) {
  html = html.replace(/(<\w+[^>]*data-pret[^>]*>)[^<]*(<\/\w+>)/g, (_, a, b) => a + esc(pret) + b);
  html = html.replace(/<a ([^>]*?)data-buy[^>]*>([\s\S]*?)<\/a>/g, (all, _a, inner) => {
    const stil = (all.match(/^<a [^>]*?( style="[^"]*")/) || [])[1] || ''; // aranjarea textului pe telefon rămâne
    inner = inner.replace(/(<span data-buy-label>)[^<]*(<\/span>)/, (_, a, b) => a + (checkout ? `Cumpără licența pe viață — ${esc(pret)}` : 'Disponibil în curând') + b);
    return checkout
      ? `<a class="btn gold" data-buy href="${esc(checkout)}" rel="noopener"${stil}>${inner}</a>`
      : `<a class="btn gold disabled" data-buy aria-disabled="true">${inner}</a>`;
  });
  html = html.replace(/(<div[^>]*data-buy-soon)(\shidden)?/g, (_, open) => open + (checkout ? ' hidden' : ''));
  return html;
}

// prețul din datele structurate ale paginii BOBO Transcriere = prețul afișat (cu termen, cât ține oferta)
function bakeOferta(html, rel) {
  if (rel !== 'transcriere/index.html') return html;
  const eur = (s) => s.replace(/[^\d,]/g, '').replace(',', '.');
  return html.replace(/"offers": ?\{"@type": ?"Offer", ?"price": ?"[^"]*"(, ?"priceValidUntil": ?"[^"]*")?/, () => `"offers": {"@type": "Offer", "price": "${eur(lansareActiva ? L.pret_eur : plati.pret_eur)}"` + (lansareActiva ? `, "priceValidUntil": "${new Date(lansareMs).toISOString()}"` : ''));
}

// numele scurt al unei pagini, pentru firul de navigare: numele produsului la pagina lui, altfel h1
// verificare.html și ancorare.html au h1 „ScanDoc”, ca produsul: în fir li se dă numele paginii
const numeCache = new Map([['scandoc/verificare.html', 'Verificarea semnăturii'], ['scandoc/ancorare.html', 'Ancorare']]);
function nume(rel) {
  if (!numeCache.has(rel)) {
    const f = path.join(ROOT, rel), sec = rel.replace(/\/index\.html$/, '');
    let n = '';
    if (SUBNAV[sec]) n = SUBNAV[sec].titlu;
    else if (fs.existsSync(f)) {
      const h = fs.readFileSync(f, 'utf8');
      if (!/http-equiv="refresh"/i.test(h)) n = ((h.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || [, ''])[1]).replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();
    }
    numeCache.set(rel, n);
  }
  return numeCache.get(rel);
}

// ghidurile de pe prima pagină: primele GHIDURI_MAX din fiecare listă, în ordinea din listă; lista care nu există e sărită
const GHIDURI_MAX = 4;
const GHIDURI = [
  ['transcriere/ghiduri', 'Transcriere audio'], ['cabinet/ghiduri', 'Psihologi'], ['kineto/ghiduri', 'Fizioterapeuți'], ['traducator/ghiduri', 'Traducători autorizați'],
  ['nutritie/ghiduri', 'Nutriționiști și dieteticieni'], ['ssm/ghiduri', 'Securitatea muncii'], ['haccp/ghiduri', 'Firme alimentare'], ['service/ghiduri', 'Service-uri de reparații'], ['bac-istorie/teme', 'Elevi · BAC istorie', ['guiAllT', 'Toate fișele →']], ['limbile-bibliei/ghiduri', 'Greacă și ebraică biblică'], ['foto/ghiduri', 'Poze și tablouri'], ['mypc/ghiduri', 'Calculatorul de pe telefon'], ['scandoc/ghiduri', 'Documente pe telefon'],
];
// paginile de ghid din lista unei secțiuni, în ordinea din listă
function ghiduriDin(dir) {
  const f = path.join(ROOT, dir, 'index.html');
  if (!fs.existsSync(f)) return [];
  const main = (fs.readFileSync(f, 'utf8').match(/<main[\s\S]*<\/main>/i) || [''])[0];
  return [...new Set([...main.matchAll(/<a\b[^>]*\shref="([^"#?]+)"/g)].map((m) => path.posix.normalize(m[1].startsWith('/') ? m[1].slice(1) : `${dir}/${m[1]}`).replace(/\/$/, '/index.html')))]
    .filter((r) => r.startsWith(dir + '/') && r !== `${dir}/index.html` && r.endsWith('/index.html') && fs.existsSync(path.join(ROOT, r)) && nume(r));
}
// ghiduri/index.html: toate ghidurile, pe secțiuni; titlul fiecărei secțiuni e h1-ul paginii ei de cuprins
const CUPRINS = 'ghiduri/index.html';
function paginaCuprins() {
  const dirs = GHIDURI.flatMap(([dir, pentru]) => (dir === 'bac-istorie/teme' ? [[dir, pentru], ['bac-istorie/ghiduri', pentru]] : [[dir, pentru]]));
  const sectiuni = dirs.map(([dir, pentru]) => [dir, pentru, ghiduriDin(dir)]).filter(([, , rele]) => rele.length);
  return pageShell({
    rel: CUPRINS, title: 'Toate ghidurile gratuite, pe domenii | BOBO Soft',
    description: 'Lista ghidurilor BOBO Soft, pe domenii: psihologie, kinetoterapie, traduceri, nutriție, SSM, HACCP, service, transcriere, poze, scanare și BAC istorie.',
    body: `<div class="page-head"><div class="wrap"><p class="crumbs"><a href="../index.html">BOBO Soft</a> › Ghiduri</p><h1>Toate ghidurile</h1></div></div>
<section class="sec"><div class="wrap" style="columns:2 420px;column-gap:18px">
${sectiuni.map(([dir, pentru, rele]) => `<div class="box" style="break-inside:avoid;margin-bottom:18px"><div class="eyebrow">${pentru}</div><h2 style="font-size:1.25rem"><a href="../${dir}/index.html">${esc(nume(`${dir}/index.html`))}</a></h2><ul>${rele.map((r) => `<li><a href="../${r}">${esc(nume(r))}</a></li>`).join('')}</ul></div>`).join('\n')}
</div></section>` });
}
function bakeGhiduri(html) {
  return html.replace(/<!-- ghiduri:acasa -->[\s\S]*?<!-- \/ghiduri:acasa -->/, () => {
    const carduri = GHIDURI.map(([dir, pentru, toate = ['guiAll', 'Toate ghidurile →']]) => {
      const rele = ghiduriDin(dir).slice(0, GHIDURI_MAX);
      if (!rele.length) return '';
      return `      <div class="card"><div class="eyebrow">${pentru}</div><h3>${esc(SUBNAV[dir.split('/')[0]].titlu)}</h3><ul class="feat">${rele.map((r) => `<li><a href="${r}">${esc(nume(r))}</a></li>`).join('')}</ul><div class="foot"><a href="${dir}/index.html" data-i18n="${toate[0]}">${toate[1]}</a></div></div>`;
    }).filter(Boolean);
    return `<!-- ghiduri:acasa -->\n    <div class="grid">\n${carduri.join('\n')}\n    </div>\n    <p class="center" style="margin:28px 0 0"><a class="btn ghost" href="${CUPRINS}" data-i18n="guiEvery">Toate ghidurile, pe domenii</a></p>\n    <!-- /ghiduri:acasa -->`;
  });
}

// amprenta conținutului din <main>. Nu sunt conținut, deci nu schimbă data din sitemap: mărimile imaginilor (puse de seo.mjs),
// variantele mici ale imaginilor (srcset, sizes) și blocul „Citește și”. fel: 0 = tot, 1 = fără mărimi (cum s-a calculat înainte), 2 = fără toate trei.
const amprentaDin = (h, fel) => {
  let main = (h.match(/<main[\s\S]*<\/main>/i) || [h])[0].replace(/\r\n/g, '\n').replace(/\n?<!-- citeste-si -->[\s\S]*?<!-- \/citeste-si -->/g, '');
  if (fel) main = main.replace(/<img\b[^>]*>/gi, (t) => t.replace(fel === 2 ? /\s(?:width|height|srcset|sizes)="[^"]*"/gi : /\s(?:width|height)="\d+"/gi, ''));
  return crypto.createHash('sha256').update(main).digest('hex').slice(0, 16);
};
const inainte = new Map(); // amprentele paginii dinainte de rulare

// partials/retea.html, chiar după <meta charset>: ce cade pe drum (Bitdefender + HTTP/2) se cere din nou
const RETEA = fs.readFileSync(path.join(ROOT, 'partials/retea.html'), 'utf8').replace(/\r\n/g, '\n').trim();
const puneRetea = (html) => html.replace(/\r?\n?<script data-retea>[\s\S]*?<\/script>/g, '').replace(/<meta charset="utf-8"\s*\/?>/i, (m) => m + '\n' + RETEA);
fs.mkdirSync(path.join(ROOT, 'ghiduri'), { recursive: true });
const cuprinsVechi = fs.existsSync(path.join(ROOT, CUPRINS)) ? fs.readFileSync(path.join(ROOT, CUPRINS), 'utf8') : '';
fs.writeFileSync(path.join(ROOT, CUPRINS), paginaCuprins());
const pages = allPages();
let changed = 0;
// Cititoarele de ecran cer titlurile în ordine: între h1 și primul h3 al cardurilor stă un h2 care nu se vede.
const TITLU_ASCUNS = {
  'foto/descarcare/index.html': 'Fișierul de instalare', 'foto/ghiduri/index.html': 'Lista ghidurilor', 'mypc/descarcare/index.html': 'Fișierele de instalare',
  'mypc/ghiduri/index.html': 'Lista ghidurilor', 'scandoc/descarcare/index.html': 'Fișierele de instalare', 'scandoc/ghiduri/index.html': 'Lista ghidurilor',
  'scandoc/preturi/index.html': 'Variantele', 'transcriere/functii/index.html': 'Lista funcțiilor', 'transcriere/legal/index.html': 'Lista documentelor',
};
function titluAscuns(html, rel) {
  const t = TITLU_ASCUNS[rel.replace(/\\/g, '/')];
  if (!t || html.includes('<h2 data-ascuns')) return html;
  return html.replace(/<section class="sec"[^>]*>\s*<div class="wrap">/, (m) => m + `<h2 data-ascuns style="position:absolute;width:1px;height:1px;margin:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap">${t}</h2>`);
}

for (const rel of pages) {
  const f = path.join(ROOT, rel);
  const before = fs.readFileSync(f, 'utf8');
  if (/http-equiv="refresh"/i.test(before)) continue; // paginile de redirecționare rămân minimale
  inainte.set(rel, [amprentaDin(before, 0), amprentaDin(before, 2)]);
  let html = applyTemplate(before, rel);
  html = bakeDownloads(html);
  html = bakeLaunch(html, rel);
  html = bakeBuy(html);
  html = bakeOferta(html, rel);
  if (rel === 'index.html') html = bakeGhiduri(html);
  html = applySeo(html, rel, DOMAIN, nume);
  html = puneRetea(html);
  html = titluAscuns(html, rel);
  if (html !== before) { fs.writeFileSync(f, html); if (rel !== CUPRINS || html !== cuprinsVechi) changed++; }
}

// sitemap.xml: paginile reale (fără redirecționări, 404 și arhivele termenilor). lastmod = ziua în care s-a schimbat
// conținutul din <main>, ținută în config/sitemap-date.json; dacă toate paginile ar avea data de azi, Google ar ignora datele.
const DATE_F = path.join(ROOT, 'config/sitemap-date.json');
const vechi = fs.existsSync(DATE_F) ? JSON.parse(fs.readFileSync(DATE_F, 'utf8')) : {};
const noi = {};
const today = new Date().toISOString().slice(0, 10);
const reale = pages.filter((rel) => rel !== '404.html' && !eArhiva(rel)).map((rel) => [rel, fs.readFileSync(path.join(ROOT, rel), 'utf8')]).filter(([, h]) => !/http-equiv="refresh"|name="robots" content="noindex/i.test(h));
for (const [rel, h] of reale) {
  const amprenta = amprentaDin(h, 2);
  const v = vechi[rel];
  // și amprentele vechi (calculate cu tot cu mărimi sau cu srcset) rămân valabile, dacă de atunci s-au schimbat doar acestea
  const [bruta, curata] = inainte.get(rel) || [];
  const laFel = v && (!v.amprenta || v.amprenta === amprenta || v.amprenta === amprentaDin(h, 1) || (v.amprenta === bruta && curata === amprenta));
  noi[rel] = laFel ? { data: v.data, amprenta } : { data: today, amprenta };
}
// Articolele: dateModified = ziua în care s-a schimbat conținutul (aceeași cu cea din sitemap), dacă e după data scrisă în ghid.
for (const [rel, h] of reale) {
  const nou = h.replace(/<script type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/g, (b) => (/"@type": ?"Article"/.test(b)
    ? b.replace(/("dateModified": ?")(\d{4}-\d\d-\d\d)"/, (_, a, d) => `${a}${noi[rel].data > d ? noi[rel].data : d}"`) : b));
  if (nou !== h) fs.writeFileSync(path.join(ROOT, rel), nou);
}
fs.writeFileSync(DATE_F, JSON.stringify(noi, null, 1) + '\n');
const urls = reale.map(([rel]) => [DOMAIN + '/' + rel.replace(/(^|\/)index\.html$/, '$1'), noi[rel].data]).sort((a, b) => (a[0] < b[0] ? -1 : 1));
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  urls.map(([u, d]) => `  <url><loc>${u}</loc><lastmod>${d}</lastmod></url>`).join('\n') + '\n</urlset>\n');

console.log(`actualizeaza-pagini: ${pages.length} pagini, ${changed} modificate; sitemap: ${urls.length} adrese (${DOMAIN}); checkout: ${checkout ? 'setat' : 'gol → „Disponibil în curând”'}; preț de lansare: ${lansareActiva ? 'activ până la ' + L.pana_la : 'inactiv'}`);
