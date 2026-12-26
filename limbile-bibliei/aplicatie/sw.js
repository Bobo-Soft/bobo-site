/* Limbile Bibliei cu BOBO: aplicația se deschide și fără internet. Păstrează doar fișierele ei; cererile către serverul de licențe nu trec pe aici. */
const CACHE = 'limbile-bibliei-2';
const RABDARE = 4000; // cât așteptăm rețeaua când avem deja o copie
let mutaPana = 0; // rețeaua a tăcut: o vreme răspundem direct din copie, ca să nu așteptăm la fiecare fișier
const FISIERE = ['./', 'app.js', '../limbile-bibliei.css', '../date/gratuit.json', '../fonturi/gentium-book-plus-greek-400-normal.woff2', '../fonturi/gentium-book-plus-greek-ext-400-normal.woff2', '../fonturi/noto-serif-hebrew-hebrew-400-normal.woff2', '../../css/site.css', '../../js/site.js', '/fonts/fonturi.css', '../../img/bobo-wordmark-360.png'];
// Unele antivirusuri care verifică traficul taie câte o cerere din două: cererea căzută se mai încearcă.
const inca = (f, n) => f().catch((e) => { if (!n || navigator.onLine === false) throw e; return new Promise((ok) => setTimeout(ok, 150)).then(() => inca(f, n - 1)); });
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => Promise.all(FISIERE.map((f) => inca(() => c.add(new Request(f, { cache: 'reload' })), 3).catch(() => { /* un fișier lipsă nu oprește instalarea */ })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith('limbile-bibliei-') && x !== CACHE).map((x) => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.startsWith('/api/')) return;
  // Întâi rețeaua (ca să vină corecturile), apoi copia păstrată: dacă nu e internet, dacă rețeaua tace sau dacă serverul dă eroare.
  const retea = inca(() => fetch(e.request), 2).then(async (r) => {
    mutaPana = 0;
    if (r.ok) { const copie = r.clone(); await caches.open(CACHE).then((c) => c.put(e.request, copie)).catch(() => { /* fără loc */ }); }
    return r;
  });
  e.waitUntil(retea.catch(() => { /* fără rețea */ }));
  e.respondWith((async () => {
    const copie = (await caches.match(e.request, { ignoreSearch: true })) || (e.request.mode === 'navigate' && (await caches.match('./'))) || null;
    if (!copie) return Date.now() < mutaPana ? Response.error() : retea;
    if (Date.now() < mutaPana) return copie;
    const r = await Promise.race([retea.catch(() => null), new Promise((ok) => setTimeout(() => { mutaPana = Date.now() + 30000; ok(null); }, RABDARE))]);
    return r && r.status < 500 ? r : copie;
  })());
});
