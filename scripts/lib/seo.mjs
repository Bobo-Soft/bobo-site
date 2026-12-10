// SEO comun pentru toate paginile site-ului BOBO (apelat din actualizeaza-pagini.mjs).
// Pune sau actualizează, în <head>, pentru fiecare pagină reală (nu pentru redirecționări și 404):
//   - <link rel="canonical"> cu adresa absolută, fără „index.html” (o singură adresă pe pagină pentru Google);
//   - og:url, og:locale, og:type, og:site_name, og:title, og:description, og:image absolute (previzualizări Facebook/WhatsApp);
//   - twitter:card;
//   - pe paginile cu întrebări <details><summary> (cel puțin 3): date structurate FAQPage, generate din text.
// Totul e idempotent: rularea de mai multe ori dă același rezultat.

const OG_IMG = '/img/og-bobo-soft-2026.png';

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

export function applySeo(html, rel, domain) {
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

  return html.replace(hm[0], head);
}
