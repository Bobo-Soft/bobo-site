// SEO comun pentru toate paginile site-ului BOBO (apelat din actualizeaza-pagini.mjs).
// Pune sau actualizează, în <head>, pentru fiecare pagină reală (nu pentru redirecționări și 404):
//   - <link rel="canonical"> cu adresa absolută, fără „index.html” (o singură adresă pe pagină pentru Google);
//   - og:url, og:locale, og:type, og:site_name, og:title, og:description, og:image absolute (previzualizări Facebook/WhatsApp);
//   - twitter:card;
//   - pe paginile cu întrebări <details><summary> (cel puțin 3): date structurate FAQPage, generate din text.
//   - date structurate despre produs (PRODUSE), filme (FILME) și firul de navigare (BreadcrumbList), dacă pagina nu le are deja;
//   - noindex pe arhivele termenilor (…/termeni/vX-Y/), ca să nu concureze cu versiunea curentă.
// Totul e idempotent: rularea de mai multe ori dă același rezultat.

const OG_IMG = '/img/og-bobo-soft-2026.png';

const D = 'https://bobobrowser.eu';
const ORG = { '@type': 'Organization', name: 'BOBO Soft', url: D + '/' };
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
  'traducator/index.html': cabinetLd('traducator', 'BOBO Traducător', 'Program pentru traducători și interpreți autorizați: comenzi, termene, numărarea paginilor, formula de certificare, registre, chitanțe și facturi, criptate pe calculatorul traducătorului.', 'Program pentru traducători autorizați', 'lucrare'),
  // BOBO Nutriție nu este la vânzare: fără date de produs și preț (config/nutritie.json → la_vanzare)
  // 'nutritie/index.html': cabinetLd('nutritie', 'BOBO Nutriție', 'Program pentru cabinetul de nutriție și dietetică: programări, evaluări, necesarul de energie, planuri alimentare, rețete, registru, chitanțe și facturi, criptate pe calculatorul nutriționistului.', 'Program pentru nutriționiști și dieteticieni', 'client'),
  'bac-istorie/index.html': {
    '@type': 'WebApplication', name: 'BAC Istorie cu BOBO', description: 'Aplicație web pentru proba de istorie la bacalaureat 2027: fișe gratuite pe toate temele, teste grilă, eseuri cu barem și variante complete.', url: D + '/bac-istorie/', image: D + OG_IMG,
    operatingSystem: 'Orice sistem, în browser', applicationCategory: 'EducationalApplication', inLanguage: 'ro', publisher: ORG,
    offers: [oferta(99, 'RON', D + '/bac-istorie/#pret', { eligibleRegion: 'RO', description: 'Versiunea completă, o singură plată. Fișele sunt gratuite.' }), oferta('19.90', 'EUR', D + '/bac-istorie/#pret', { description: 'Prețul pentru cumpărătorii din afara României.' })],
  },
};
const film = (id, f, name, description, duration, poster) => ({ '@type': 'VideoObject', name, description, duration, uploadDate: '2026-12-22T12:00:00+02:00', inLanguage: 'ro', thumbnailUrl: `${D}/${id}/img/${poster}.jpg`, contentUrl: `${D}/${id}/video/${f}.mp4`, publisher: ORG });
const FILME = {
  'cabinet/ghid/index.html': [film('cabinet', 'instalare', 'Cum instalezi BOBO Cabinet', 'Instalarea programului pentru psihologi BOBO Cabinet și prima pornire, pas cu pas.', 'PT1M24S', 'azi'), film('cabinet', 'folosire', 'O zi de lucru în BOBO Cabinet', 'Programări, dosarul clientului, notițe și facturi în BOBO Cabinet.', 'PT1M27S', 'dosar')],
  'kineto/ghid/index.html': [film('kineto', 'instalare', 'Cum instalezi BOBO Kineto', 'Instalarea programului pentru fizioterapeuți BOBO Kineto și prima pornire, pas cu pas.', 'PT1M25S', 'azi'), film('kineto', 'folosire', 'O zi de lucru în BOBO Kineto', 'Programări, evaluare, plan, exerciții și registrul de pacienți în BOBO Kineto.', 'PT1M57S', 'dosar')],
  'ssm/ghid/index.html': [{ ...film('ssm', 'instalare', 'Cum instalezi BOBO SSM', 'Instalarea programului BOBO SSM și prima pornire, pas cu pas.', 'PT1M32S', 'azi'), uploadDate: '2026-12-24T12:00:00+02:00' }, { ...film('ssm', 'folosire', 'O firmă în BOBO SSM', 'Posturi, evaluarea riscurilor, plan de prevenire, instruiri, test pe telefon și echipament de protecție în BOBO SSM.', 'PT2M14S', 'dosar'), uploadDate: '2026-12-24T12:00:00+02:00' }],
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
    const a = text(m[2]);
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

  // FAQPage din <details><summary>
  head = head.replace(/\n?<script type="application\/ld\+json" data-seo="faq">[\s\S]*?<\/script>/i, '');
  const faq = faqJsonLd(html);
  if (faq) head = head.replace(/<\/head>/i, `<script type="application/ld+json" data-seo="faq">${faq.replace(/</g, '\\u003c')}</script>\n</head>`);

  // produs, filme, fir
  const p = PRODUSE[rel];
  if (p) for (const o of p.offers) if (!html.includes(o.price.replace('.', ',') + (o.priceCurrency === 'RON' ? ' lei' : ' €'))) throw new Error(`${rel}: prețul ${o.price} ${o.priceCurrency} din datele structurate nu apare în pagină`);
  head = blocLd(head, 'produs', p);
  head = blocLd(head, 'filme', FILME[rel] && { '@graph': FILME[rel] });
  head = blocLd(head, 'fir', null);
  if (!/"BreadcrumbList"/.test(head)) head = blocLd(head, 'fir', firLd(rel, url, domain, nume));

  if (eArhiva(rel)) head = upsertMeta(head, 'name', 'robots', 'noindex,follow');

  return html.replace(hm[0], () => head);
}
