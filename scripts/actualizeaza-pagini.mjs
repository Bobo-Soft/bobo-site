// Actualizează toate paginile site-ului BOBO, fără build complicat:
//  1) pune antetul, sub-meniul și subsolul comune (partials/*.html) între marcaje, în fiecare pagină;
//  2) copiază static în HTML valorile din config/descarcari.json și config/plati.json
//     (ca pagina să arate corect și fără JavaScript; cu JavaScript, site.js citește oricum JSON-ul la încărcare);
//  3) pune canonical, Open Graph absolut și FAQPage (scripts/lib/seo.mjs);
//  4) reface sitemap.xml.
// Rulare:  node scripts/actualizeaza-pagini.mjs   [--domeniu https://bobobrowser.eu]
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, SUBNAV, applyTemplate, allPages, esc, rootPrefix } from './lib/sablon.mjs';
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
function lansareBlock(tip, R) {
  if (!lansareActiva) return '';
  const pana = esc(L.pana_la);
  const ro = `<strong>${esc(L.pret_ron)}</strong> în loc de <s>${esc(L.pret_normal_ron)}</s> · <strong>${esc(L.pret_eur)}</strong> în loc de <s>${esc(L.pret_normal_eur)}</s> · preț de lansare ${esc(L.text_ro)}`;
  const en = `<strong>${esc(L.pret_eur)}</strong> instead of <s>${esc(L.pret_normal_eur)}</s> · <strong>${esc(L.pret_ron)}</strong> instead of <s>${esc(L.pret_normal_ron)}</s> · launch price ${esc(L.text_en)}`;
  if (tip === 'banda') {
    return `<div class="launch-bar" data-lansare-pana="${pana}" role="note"><div class="wrap"><span>${ro}</span> <a href="${R}transcriere/preturi/index.html">Vezi prețurile →</a></div></div>`;
  }
  if (tip === 'linie') return `<p class="launch-line" data-lansare-pana="${pana}">${ro}</p>`;
  if (tip === 'scurt') return `<span class="launch-line" data-lansare-pana="${pana}" data-i18n-html="trLaunch">${ro}</span>`;
  return '';
}

function bakeLaunch(html, rel) {
  const R = rootPrefix(rel);
  return html.replace(/<!-- lansare:([\w-]+) -->[\s\S]*?<!-- \/lansare:\1 -->/g, (_, tip) => `<!-- lansare:${tip} -->${lansareBlock(tip, R)}<!-- /lansare:${tip} -->`);
}

function bakeBuy(html) {
  html = html.replace(/(<\w+[^>]*data-pret[^>]*>)[^<]*(<\/\w+>)/g, (_, a, b) => a + esc(pret) + b);
  html = html.replace(/<a ([^>]*?)data-buy[^>]*>([\s\S]*?)<\/a>/g, (all, _a, inner) => {
    inner = inner.replace(/(<span data-buy-label>)[^<]*(<\/span>)/, (_, a, b) => a + (checkout ? `Cumpără licența pe viață — ${esc(pret)}` : 'Disponibil în curând') + b);
    return checkout
      ? `<a class="btn gold" data-buy href="${esc(checkout)}" rel="noopener">${inner}</a>`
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
const numeCache = new Map();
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

const pages = allPages();
let changed = 0;
for (const rel of pages) {
  const f = path.join(ROOT, rel);
  const before = fs.readFileSync(f, 'utf8');
  if (/http-equiv="refresh"/i.test(before)) continue; // paginile de redirecționare rămân minimale
  let html = applyTemplate(before, rel);
  html = bakeDownloads(html);
  html = bakeLaunch(html, rel);
  html = bakeBuy(html);
  html = bakeOferta(html, rel);
  html = applySeo(html, rel, DOMAIN, nume);
  if (html !== before) { fs.writeFileSync(f, html); changed++; }
}

// sitemap.xml: paginile reale (fără redirecționări, 404 și arhivele termenilor). lastmod = ziua în care s-a schimbat
// conținutul din <main>, ținută în config/sitemap-date.json; dacă toate paginile ar avea data de azi, Google ar ignora datele.
const DATE_F = path.join(ROOT, 'config/sitemap-date.json');
const vechi = fs.existsSync(DATE_F) ? JSON.parse(fs.readFileSync(DATE_F, 'utf8')) : {};
const noi = {};
const today = new Date().toISOString().slice(0, 10);
const reale = pages.filter((rel) => rel !== '404.html' && !eArhiva(rel)).map((rel) => [rel, fs.readFileSync(path.join(ROOT, rel), 'utf8')]).filter(([, h]) => !/http-equiv="refresh"|name="robots" content="noindex/i.test(h));
for (const [rel, h] of reale) {
  const main = (h.match(/<main[\s\S]*<\/main>/i) || [h])[0].replace(/\r\n/g, '\n');
  const amprenta = crypto.createHash('sha256').update(main).digest('hex').slice(0, 16);
  const v = vechi[rel];
  noi[rel] = v && (v.amprenta === amprenta || !v.amprenta) ? { data: v.data, amprenta } : { data: today, amprenta };
}
fs.writeFileSync(DATE_F, JSON.stringify(noi, null, 1) + '\n');
const urls = reale.map(([rel]) => [DOMAIN + '/' + rel.replace(/(^|\/)index\.html$/, '$1'), noi[rel].data]).sort((a, b) => (a[0] < b[0] ? -1 : 1));
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  urls.map(([u, d]) => `  <url><loc>${u}</loc><lastmod>${d}</lastmod></url>`).join('\n') + '\n</urlset>\n');

console.log(`actualizeaza-pagini: ${pages.length} pagini, ${changed} modificate; sitemap: ${urls.length} adrese (${DOMAIN}); checkout: ${checkout ? 'setat' : 'gol → „Disponibil în curând”'}; preț de lansare: ${lansareActiva ? 'activ până la ' + L.pana_la : 'inactiv'}`);
