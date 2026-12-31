// SEO comun pentru toate paginile site-ului BOBO (apelat din actualizeaza-pagini.mjs).
// Pune sau actualizează, în <head>, pentru fiecare pagină reală (nu pentru redirecționări și 404):
//   - <link rel="canonical"> cu adresa absolută, fără „index.html” (o singură adresă pe pagină pentru Google);
//   - og:url, og:locale, og:type, og:site_name, og:title, og:description, og:image absolute (previzualizări Facebook/WhatsApp);
//   - twitter:card;
//   - pe paginile cu întrebări <details><summary> (cel puțin 3): date structurate FAQPage, generate din text.
//   - date structurate despre produs (PRODUSE), filme (FILME) și firul de navigare (BreadcrumbList), dacă pagina nu le are deja;
//   - <link rel="alternate" hreflang> la paginile cu variantă în engleză (PERECHI) și lang="en" pe cele scrise în engleză;
//   - width/height la imaginile locale (citite din fișier), ca pagina să nu sară la încărcare;
//   - noindex pe arhivele termenilor (…/termeni/vX-Y/), ca să nu concureze cu versiunea curentă, și pe paginile de serviciu (NOINDEX).
// Totul e idempotent: rularea de mai multe ori dă același rezultat.

import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from './sablon.mjs';

const OG_IMG = '/img/og-bobo-soft-2026.png';

const D = 'https://bobobrowser.eu';
const ORG = { '@type': 'Organization', '@id': D + '/#org', name: 'BOBO Soft', url: D + '/' };
const oferta = (price, priceCurrency, url, extra = {}) => ({ '@type': 'Offer', price: String(price), priceCurrency, availability: 'https://schema.org/InStock', url, ...extra });
const cabinetLd = (id, nume, desc, sub, poza = 'dosar') => ({
  '@type': 'SoftwareApplication', name: nume, description: desc, url: `${D}/${id}/`, image: `${D}/${id}/img/azi.jpg`, screenshot: ['azi', 'calendar', poza].map((x) => `${D}/${id}/img/${x}.jpg`),
  operatingSystem: 'Windows 10, Windows 11', applicationCategory: 'BusinessApplication', applicationSubCategory: sub, inLanguage: 'ro', publisher: ORG,
  offers: [oferta(299, 'RON', `${D}/${id}/#pret`, { eligibleRegion: 'RO', description: 'Licență pe viață pentru o persoană, o singură plată. 30 de zile de probă gratuită.' }), oferta(59, 'EUR', `${D}/${id}/#pret`, { description: 'Prețul pentru cumpărătorii din afara României.' })],
});
// Prețurile trebuie să fie cele afișate pe pagină (verificate mai jos: dacă suma nu apare în pagină, rularea se oprește).
const PRODUSE = {
  'cabinet/index.html': cabinetLd('cabinet', 'BOBO Cabinet', 'Program pentru cabinetul de psihologie: programări, dosare, notițe, contracte, registre profesionale, chitanțe și facturi, criptate pe calculatorul psihologului.', 'Program pentru psihologi'),
  'kineto/index.html': cabinetLd('kineto', 'BOBO Kineto', 'Program pentru cabinetul de kinetoterapie: programări, evaluări, planuri, exerciții cu desene, registru de pacienți, chitanțe și facturi, criptate pe calculatorul fizioterapeutului.', 'Program pentru fizioterapeuți'),
  'ssm/index.html': cabinetLd('ssm', 'BOBO SSM', 'Program pentru specialiști în securitatea și sănătatea în muncă: evaluarea riscurilor, plan de prevenire, instruiri, echipament de protecție, registre și termene, criptate pe calculatorul specialistului.', 'Program pentru securitatea și sănătatea în muncă'),
  'haccp/index.html': cabinetLd('haccp', 'BOBO HACCP', 'Program pentru unități alimentare și consultanți: plan HACCP, registre zilnice, rețete și alergeni, loturi, curățenie și instruiri, criptate pe calculatorul utilizatorului.', 'Program pentru siguranța alimentelor', 'plan-pcc'),
  'service/index.html': cabinetLd('service', 'BOBO Service', 'Program pentru service-uri de reparații: fișe de service pentru telefoane, laptopuri, electrocasnice, scule și biciclete, devize, piese, garanții și mesaje pentru client, criptate pe calculatorul utilizatorului.', 'Program pentru service de reparații', 'fisa'),
  'rsvti/index.html': cabinetLd('rsvti', 'BOBO RSVTI', 'Program pentru operatori RSVTI: instalații, scadențe, verificări, procese-verbale, personal de deservire, registre și situația lunară, criptate pe calculatorul utilizatorului.', 'Program pentru operatori RSVTI', 'firma'),
  'traducator/index.html': cabinetLd('traducator', 'BOBO Traducător', 'Program pentru traducători și interpreți autorizați: comenzi, termene, numărarea paginilor, formula de certificare, registre, chitanțe și facturi, criptate pe calculatorul traducătorului.', 'Program pentru traducători autorizați', 'lucrare'),
  'nutritie/index.html': cabinetLd('nutritie', 'BOBO Nutriție', 'Program pentru cabinetul de nutriție și dietetică: programări, evaluări, necesarul de energie, planuri alimentare, rețete, registru, chitanțe și facturi, criptate pe calculatorul nutriționistului.', 'Program pentru nutriționiști și dieteticieni', 'client'),
  'bac-istorie/index.html': {
    '@type': 'WebApplication', name: 'BAC Istorie cu BOBO', description: 'Aplicație web pentru proba de istorie la bacalaureat 2027: fișe gratuite pe toate temele, teste grilă, eseuri cu barem și variante complete.', url: D + '/bac-istorie/', image: D + OG_IMG,
    operatingSystem: 'Orice sistem, în browser', applicationCategory: 'EducationalApplication', inLanguage: 'ro', publisher: ORG,
    offers: [oferta(99, 'RON', D + '/bac-istorie/#pret', { eligibleRegion: 'RO', description: 'Versiunea completă, o singură plată. Fișele sunt gratuite.' }), oferta('19.90', 'EUR', D + '/bac-istorie/#pret', { description: 'Prețul pentru cumpărătorii din afara României.' })],
  },
  'limbile-bibliei/index.html': {
    '@type': 'WebApplication', name: 'Limbile Bibliei cu BOBO', description: 'Curs web în română de greacă și ebraică biblică: 44 de lecții, cartonașe, exerciții și texte biblice cu fiecare cuvânt analizat.', url: D + '/limbile-bibliei/', image: D + OG_IMG,
    operatingSystem: 'Orice sistem, în browser', applicationCategory: 'EducationalApplication', inLanguage: 'ro', publisher: ORG,
    offers: [oferta(149, 'RON', D + '/limbile-bibliei/#pret', { eligibleRegion: 'RO', description: 'Cursul complet, o singură plată. Primele lecții sunt gratuite.' }), oferta(29, 'EUR', D + '/limbile-bibliei/#pret', { description: 'Prețul pentru cumpărătorii din afara României.' })],
  },
};
Object.assign(PRODUSE, {
  'foto/index.html': {
    '@type': 'SoftwareApplication', name: 'BOBO Foto', description: 'Program pentru Windows care repară poze vechi, șterge obiecte din poză, colorează poze alb-negru și mărește pozele pentru tablouri și postere până la 300×200 cm, pe calculatorul tău.', url: D + '/foto/', image: D + '/foto/img/poza-veche-inainte-dupa.jpg', screenshot: ['07-pas2-fa-un-tablou', '12-pas3-verifica-inainte-dupa', '18-mod-avansat'].map((x) => `${D}/foto/img/${x}.jpg`),
    operatingSystem: 'Windows 10, Windows 11', applicationCategory: 'MultimediaApplication', applicationSubCategory: 'Repararea și mărirea pozelor', inLanguage: 'ro', downloadUrl: D + '/foto/descarcare/', publisher: ORG,
    offers: [oferta('49.45', 'EUR', D + '/foto/preturi/', { description: 'Licență pe viață, o singură plată, fără abonament. 30 de zile de probă gratuită.' })],
  },
  'mypc/index.html': {
    '@type': 'SoftwareApplication', name: 'My PC', description: 'Aplicație pentru telefon și program pentru calculator: vezi ecranul calculatorului pe telefon și îl controlezi, criptat, fără cont și fără reclame.', url: D + '/mypc/', image: D + '/mypc/img/prezentare.jpg', screenshot: ['lista', 'control', 'meniu'].map((x) => `${D}/mypc/img/telefon-${x}.jpg`),
    operatingSystem: 'Android 7.0+, Windows 10, Windows 11', applicationCategory: 'UtilitiesApplication', inLanguage: 'ro', downloadUrl: D + '/mypc/descarcare/', publisher: ORG,
    offers: [oferta(0, 'EUR', D + '/mypc/descarcare/', { description: 'Gratuit.' })],
  },
  'browser/index.html': {
    '@type': 'SoftwareApplication', name: 'BOBO Browser', alternateName: ['BoboBrowser', 'Bobo Browser'], description: 'Browser privat pentru Windows și Android: fără istoric, fără cookies persistente, cu blocarea reclamelor. Gratuit.', url: D + '/browser/', image: D + '/browser/img/bobo-browser-logo.png', screenshot: ['desktop-start', 'android-start', 'android-setari'].map((x) => `${D}/browser/img/${x}.jpg`),
    operatingSystem: 'Windows 10, Windows 11, Android 7.0+', applicationCategory: 'BrowserApplication', downloadUrl: D + '/browser/#descarcare', publisher: ORG,
    offers: [oferta(0, 'EUR', D + '/browser/', { description: 'Gratuit.' })],
  },
  // Pro nu se poate cumpăra încă: doar varianta gratuită are ofertă
  'scandoc/index.html': {
    '@type': 'SoftwareApplication', name: 'ScanDoc', description: 'Scaner de documente pentru Android: PDF, PDF căutabil, Word și Excel din poze, unelte PDF, semnătură electronică și verificarea semnăturilor, fără cont, fără reclame și fără internet.', url: D + '/scandoc/', image: D + '/scandoc/img/prezentare.jpg', screenshot: ['acasa', 'ajustare', 'excel-optiuni'].map((x) => `${D}/scandoc/img/tut/tel-${x}.jpg`),
    operatingSystem: 'Android 9+', applicationCategory: 'BusinessApplication', applicationSubCategory: 'Scaner de documente', downloadUrl: D + '/scandoc/descarcare/', publisher: ORG,
    offers: [oferta(0, 'EUR', D + '/scandoc/descarcare/', { description: 'Varianta gratuită. Primele 30 de zile includ toate funcțiile.' })],
  },
});
// Versiunea din datele structurate e cea scrisă în pagină („Versiunea 1.3.0”), ca să nu rămână în urmă la o lansare.
const CU_VERSIUNE = new Set(['mypc/index.html', 'browser/index.html', 'scandoc/index.html']);

// Aceeași pagină în română și în engleză: [ro, en] → hreflang în ambele sensuri.
const PERECHI = [
  ['browser/confidentialitate', 'browser/privacy'],
  ...[['eula', 'eula'], ['confidentialitate', 'privacy'], ['confidentialitate-store', 'privacy-store'], ['termeni', 'terms'], ['prima-pornire', 'first-run']].map(([a, b]) => [`transcriere/legal/${a}`, `transcriere/en/legal/${b}`]),
  ...[['eula', 'eula-en'], ['confidentialitate', 'privacy-en'], ['termeni', 'terms-en']].map(([a, b]) => [`foto/legal/${a}`, `foto/legal/${b}`]),
].map((p) => p.map((x) => x + '/index.html'));
// Pagini de serviciu, deschise din aplicație (nu se caută pe Google).
const NOINDEX = new Set(['mypc/leaga/index.html', 'scandoc/ancorare.html']);

const film = (id, f, name, description, duration, poster) => ({ '@type': 'VideoObject', name, description, duration, uploadDate: '2026-12-22T12:00:00+02:00', inLanguage: 'ro', thumbnailUrl: `${D}/${id}/img/${poster}.jpg`, contentUrl: `${D}/${id}/video/${f}.mp4`, publisher: ORG });
const FILME = {
  'cabinet/ghid/index.html': [film('cabinet', 'instalare', 'Cum instalezi BOBO Cabinet', 'Instalarea programului pentru psihologi BOBO Cabinet și prima pornire, pas cu pas.', 'PT1M24S', 'azi'), film('cabinet', 'folosire', 'O zi de lucru în BOBO Cabinet', 'Programări, dosarul clientului, notițe și facturi în BOBO Cabinet.', 'PT1M27S', 'dosar')],
  'kineto/ghid/index.html': [film('kineto', 'instalare', 'Cum instalezi BOBO Kineto', 'Instalarea programului pentru fizioterapeuți BOBO Kineto și prima pornire, pas cu pas.', 'PT1M25S', 'azi'), film('kineto', 'folosire', 'O zi de lucru în BOBO Kineto', 'Programări, evaluare, plan, exerciții și registrul de pacienți în BOBO Kineto.', 'PT1M57S', 'dosar')],
  'ssm/ghid/index.html': [{ ...film('ssm', 'instalare', 'Cum instalezi BOBO SSM', 'Instalarea programului BOBO SSM și prima pornire, pas cu pas.', 'PT1M32S', 'azi'), uploadDate: '2026-12-24T12:00:00+02:00' }, { ...film('ssm', 'folosire', 'O firmă în BOBO SSM', 'Posturi, evaluarea riscurilor, plan de prevenire, instruiri, test pe telefon și echipament de protecție în BOBO SSM.', 'PT2M14S', 'dosar'), uploadDate: '2026-12-24T12:00:00+02:00' }],
  'haccp/ghid/index.html': [{ ...film('haccp', 'instalare', 'Cum instalezi BOBO HACCP', 'Instalarea programului BOBO HACCP și prima pornire, pas cu pas.', 'PT1M32S', 'azi'), uploadDate: '2026-12-25T12:00:00+02:00' }, { ...film('haccp', 'folosire', 'O zi în BOBO HACCP', 'Planul HACCP, temperaturi, curățenie, recepție, alergeni, loturi și foaia zilei pe telefon în BOBO HACCP.', 'PT2M29S', 'luna'), uploadDate: '2026-12-25T12:00:00+02:00' }],
  'service/ghid/index.html': [{ ...film('service', 'instalare', 'Cum instalezi BOBO Service', 'Instalarea programului pentru service-uri de reparații BOBO Service și prima pornire, pas cu pas.', 'PT1M39S', 'azi'), uploadDate: '2026-12-26T12:00:00+02:00' }],
  'service/tutoriale/index.html': [{ ...film('service', 'zi', 'O zi întreagă în BOBO Service', 'De la primirea aparatului la predare: fișa, devizul, piesele, plata și garanția în BOBO Service.', 'PT2M5S', 'azi'), uploadDate: '2026-12-26T12:00:00+02:00' }],
  'rsvti/ghid/index.html': [film('rsvti', 'instalare', 'Cum instalezi BOBO RSVTI', 'Instalarea programului pentru operatori RSVTI BOBO RSVTI și prima pornire, pas cu pas.', 'PT1M14S', 'azi')].map((v) => ({ ...v, uploadDate: '2026-12-31T12:00:00+02:00' })),
  'rsvti/tutoriale/index.html': [film('rsvti', 'zi', 'O zi de lucru în BOBO RSVTI', 'De la termenele dimineții la verificare, raport și registru, în BOBO RSVTI.', 'PT1M48S', 'azi'), film('rsvti', 'firma', 'Prima firmă și prima instalație în BOBO RSVTI', 'Cum treci prima firmă și prima instalație, cu verificările și termenele ei, în BOBO RSVTI.', 'PT50S', 'instalatie-noua'), film('rsvti', 'verificare', 'O verificare și raportul ei în BOBO RSVTI', 'Cum faci o verificare după listă și închei raportul în BOBO RSVTI.', 'PT1M9S', 'verificare'), film('rsvti', 'situatia', 'Situația lunară în BOBO RSVTI', 'Cum pregătești situația lunară din registrul Adf/VTU în BOBO RSVTI.', 'PT44S', 'situatie'), film('rsvti', 'personal', 'Personalul de deservire în BOBO RSVTI', 'Cum ții la zi autorizațiile, instruirile și testele personalului de deservire în BOBO RSVTI.', 'PT1M5S', 'personal'), film('rsvti', 'excel', 'Instalațiile din Excel în BOBO RSVTI', 'Cum aduci lista de instalații dintr-un fișier Excel în BOBO RSVTI.', 'PT52S', 'import')].map((v) => ({ ...v, uploadDate: '2026-12-31T12:00:00+02:00' })),
  'traducator/ghid/index.html': [film('traducator', 'instalare', 'Cum instalezi BOBO Traducător', 'Instalarea programului pentru traducători autorizați BOBO Traducător și prima pornire, pas cu pas.', 'PT1M32S', 'azi'), film('traducator', 'folosire', 'O zi de lucru în BOBO Traducător', 'De la cererea clientului la traducerea certificată, registru și factură, în BOBO Traducător.', 'PT1M53S', 'lucrare')].map((v) => ({ ...v, uploadDate: '2026-12-24T12:00:00+02:00' })),
  'nutritie/ghid/index.html': [film('nutritie', 'instalare', 'Cum instalezi BOBO Nutriție', 'Instalarea programului pentru nutriționiști BOBO Nutriție și prima pornire, pas cu pas.', 'PT1M32S', 'azi'), film('nutritie', 'folosire', 'O zi de lucru în BOBO Nutriție', 'De la evaluarea clientului la planul alimentar și fișierul pentru telefon, în BOBO Nutriție.', 'PT2M26S', 'plan')].map((v) => ({ ...v, uploadDate: '2026-12-24T12:00:00+02:00' })),
};
export const eArhiva = (rel) => /\/termeni\/v\d+-\d+\/index\.html$/.test(rel);

const decode = (s) => s
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/&quot;/g, '"').replace(/&#39;/g, "'");
const attr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const text = (html) => decode(html.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();

export function pageUrl(domain, rel) {
  return domain + '/' + rel.replace(/(^|\/)index\.html$/, '$1');
}

function upsertMeta(head, key, keyVal, content, { overwrite = true } = {}) {
  const re = new RegExp(`<meta\\s+${key}="${keyVal}"[^>]*>`, 'i');
  const tag = `<meta ${key}="${keyVal}" content="${attr(content)}">`;
  if (re.test(head)) return overwrite ? head.replace(re, tag) : head;
  return head.replace(/<\/head>/i, `${tag}\n</head>`);
}

function faqJsonLd(html) {
  const items = [];
  for (const m of html.matchAll(/<details\b[^>]*>\s*<summary[^>]*>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/gi)) {
    const q = text(m[1]);
    const a = text(m[2]).replace(/ ([.,;:!?])(?=\s|$)/g, '$1');
    if (q && a) items.push({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } });
  }
  if (items.length < 3) return '';
  return JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items });
}

/** pune sau înlocuiește un bloc JSON-LD marcat; fără date, îl scoate */
function blocLd(head, marcaj, obj) {
  head = head.replace(new RegExp(`\\n?<script type="application/ld\\+json" data-seo="${marcaj}">[\\s\\S]*?</script>`, 'i'), '');
  if (!obj) return head;
  const j = JSON.stringify({ '@context': 'https://schema.org', ...obj }).replace(/</g, '\\u003c');
  return head.replace(/\n?<\/head>/i, () => `\n<script type="application/ld+json" data-seo="${marcaj}">${j}</script>\n</head>`);
}

/** mărimea unei imagini PNG, JPEG sau WebP, citită din antetul fișierului; [lățime, înălțime] sau null */
const marimi = new Map();
function marime(f) {
  if (!marimi.has(f)) {
    let m = null;
    if (fs.existsSync(f) && fs.statSync(f).isFile()) {
      const b = fs.readFileSync(f);
      if (b.length > 30 && b.readUInt32BE(0) === 0x89504e47) m = [b.readUInt32BE(16), b.readUInt32BE(20)];
      else if (b.length > 30 && b.toString('latin1', 0, 4) === 'RIFF' && b.toString('latin1', 8, 16) === 'WEBPVP8X') m = [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1];
      else if (b[0] === 0xff && b[1] === 0xd8) {
        for (let i = 2; i + 9 < b.length && b[i] === 0xff;) {
          const t = b[i + 1];
          if (t >= 0xc0 && t <= 0xcf && t !== 0xc4 && t !== 0xc8 && t !== 0xcc) { m = [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)]; break; }
          i += 2 + b.readUInt16BE(i + 2);
        }
      }
    }
    marimi.set(f, m);
  }
  return marimi.get(f);
}

/** width/height la imaginile locale: le pune unde lipsesc amândouă; unde proporția nu e cea a fișierului, corectează înălțimea */
function imagini(html, rel) {
  const bucati = html.split(/(<script\b[\s\S]*?<\/script>|<!--[\s\S]*?-->)/i);
  return bucati.map((s, i) => (i % 2 ? s : s.replace(/<img\b[^>]*>/gi, (tag) => {
    const src = (tag.match(/\ssrc="([^"]+)"/i) || [])[1];
    if (!src || /^([a-z]+:|\/\/)/i.test(src)) return tag;
    const cale = decodeURIComponent(src.split(/[?#]/)[0]);
    const m = marime(cale.startsWith('/') ? path.join(ROOT, cale) : path.join(ROOT, path.dirname(rel), cale));
    if (!m) return tag;
    const w = tag.match(/\swidth="(\d+)"/i), h = tag.match(/\sheight="(\d+)"/i);
    if (!w && !h && !/\s(width|height)=/i.test(tag)) return tag.replace(/(\ssrc="[^"]+")/i, `$1 width="${m[0]}" height="${m[1]}"`);
    if (w && h && Math.abs((w[1] * m[1]) / (h[1] * m[0]) - 1) > 0.03) return tag.replace(h[0], ` height="${Math.round((w[1] * m[1]) / m[0])}"`);
    return tag;
  }))).join('');
}

/** firul: BOBO Soft › secțiune › (folder părinte cu pagină) › pagina; numele vin din h1-ul fiecărei pagini, prin `nume(rel)` */
function firLd(rel, url, domain, nume) {
  const parti = rel.replace(/(^|\/)index\.html$/, '').replace(/\.html$/, '').split('/').filter(Boolean);
  if (!parti.length) return null;
  const el = [['BOBO Soft', domain + '/']];
  for (let i = 1; i < parti.length; i++) {
    const n = nume(parti.slice(0, i).join('/') + '/index.html');
    if (n) el.push([n, `${domain}/${parti.slice(0, i).join('/')}/`]);
  }
  el.push([nume(rel), url]);
  if (el.some(([n]) => !n)) return null;
  return { '@type': 'BreadcrumbList', itemListElement: el.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) };
}

export function applySeo(html, rel, domain, nume = () => '') {
  if (rel === '404.html' || /http-equiv="refresh"/i.test(html)) return html;
  html = imagini(html, rel);
  const pereche = PERECHI.find((p) => p.includes(rel));
  if (pereche && pereche[1] === rel) html = html.replace(/(<html[^>]*\slang=")[^"]*"/i, '$1en"');
  const hm = html.match(/<head>([\s\S]*?)<\/head>/i);
  if (!hm) return html;
  let head = hm[0];
  const url = pageUrl(domain, rel);
  const lang = (html.match(/<html[^>]*\slang="([^"]+)"/i) || [, 'ro'])[1];
  const title = text((head.match(/<title>([\s\S]*?)<\/title>/i) || [, ''])[1]);
  const desc = decode((head.match(/<meta name="description" content="([^"]*)"/i) || [, ''])[1]);

  // canonical
  const canon = `<link rel="canonical" href="${url}">`;
  head = /<link rel="canonical"[^>]*>/i.test(head)
    ? head.replace(/<link rel="canonical"[^>]*>/i, canon)
    : head.replace(/(<meta name="description"[^>]*>)/i, `$1\n${canon}`);
  if (!head.includes(canon)) head = head.replace(/<\/head>/i, `${canon}\n</head>`);

  // hreflang: numai între pagini cu adrese diferite (o adresă cu # e, pentru Google, aceeași pagină)
  head = head.replace(/\n?<link rel="alternate" hreflang="[^"]*" href="[^"]*#[^"]*">/gi, '');
  if (pereche) {
    head = head.replace(/\n?<link rel="alternate" hreflang="[^"]*"[^>]*>/gi, '');
    const alt = [['ro', pereche[0]], ['en', pereche[1]]].map(([l, r]) => `<link rel="alternate" hreflang="${l}" href="${pageUrl(domain, r)}">`).join('\n');
    head = head.replace(canon, () => `${canon}\n${alt}`);
  }

  // Open Graph
  head = upsertMeta(head, 'property', 'og:url', url);
  head = upsertMeta(head, 'property', 'og:locale', lang.startsWith('en') ? 'en_US' : 'ro_RO');
  head = upsertMeta(head, 'property', 'og:type', 'website', { overwrite: false });
  head = upsertMeta(head, 'property', 'og:site_name', 'BOBO Soft', { overwrite: false });
  if (title) head = upsertMeta(head, 'property', 'og:title', title, { overwrite: false });
  if (desc) head = upsertMeta(head, 'property', 'og:description', desc, { overwrite: false });
  const img = (head.match(/<meta property="og:image" content="([^"]*)"/i) || [, ''])[1];
  const absImg = img ? new URL(img, url).href : domain + OG_IMG;
  head = upsertMeta(head, 'property', 'og:image', absImg);
  head = upsertMeta(head, 'name', 'twitter:card', 'summary_large_image', { overwrite: false });

  if (eArhiva(rel) || NOINDEX.has(rel)) head = upsertMeta(head, 'name', 'robots', 'noindex,follow');

  // FAQPage din <details><summary>
  head = head.replace(/\n?<script type="application\/ld\+json" data-seo="faq">[\s\S]*?<\/script>/i, '');
  const faq = faqJsonLd(html);
  if (faq) head = head.replace(/<\/head>/i, `<script type="application/ld+json" data-seo="faq">${faq.replace(/</g, '\\u003c')}</script>\n</head>`);

  // produs, filme, fir
  let p = PRODUSE[rel];
  if (p && CU_VERSIUNE.has(rel)) {
    const v = (html.match(/Versiunea (\d+(?:\.\d+)+)/) || [])[1];
    if (v) p = { ...p, softwareVersion: v };
  }
  // blocul scris de mână în pagină (fără data-seo) despre același produs e înlocuit de cel de aici
  if (p) head = head.replace(/\n?<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi, (b, j) => (/"@type":\s*"SoftwareApplication"/.test(j) ? '' : b));
  if (p) for (const o of p.offers) if (o.price === '0' ? !/gratuit/i.test(html) : !html.includes(o.price.replace('.', ',') + (o.priceCurrency === 'RON' ? ' lei' : ' €'))) throw new Error(`${rel}: prețul ${o.price} ${o.priceCurrency} din datele structurate nu apare în pagină`);
  head = blocLd(head, 'produs', p);
  head = blocLd(head, 'filme', FILME[rel] && { '@graph': FILME[rel] });
  head = blocLd(head, 'fir', null);
  if (!/"BreadcrumbList"/.test(head)) head = blocLd(head, 'fir', firLd(rel, url, domain, nume));

  return html.replace(hm[0], () => head);
}
