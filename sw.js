/* BOBO: unele antivirusuri care verifică traficul taie câte o cerere din două, iar pagina următoare nu se mai deschide.
   Aici, cererea căzută se încearcă din nou. Nu se păstrează nimic: fără memorie, fără date despre vizitator. */
const DE_CATE_ORI = 6;
const asteapta = (ms) => new Promise((ok) => setTimeout(ok, ms));
let coada = Promise.resolve(); // reîncercările merg pe rând: cererile făcute deodată cad împreună
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || u.pathname.startsWith('/cdn-cgi/')) return;
  if (r.headers.has('range') || /\.(?:apk|zip|exe|mp4|pdf)$/i.test(u.pathname)) return; // descărcările și filmele merg direct
  e.respondWith(fetch(r).catch((eroare) => {
    if (r.signal.aborted || navigator.onLine === false) throw eroare;
    const incearca = async () => {
      let ultima = eroare;
      for (let i = 0; i < DE_CATE_ORI; i++) {
        await asteapta(40 + 80 * i);
        try { return await fetch(r); } catch (x) { ultima = x; if (r.signal.aborted) break; }
      }
      throw ultima;
    };
    const p = coada.then(incearca);
    coada = p.catch(() => {});
    return p;
  }));
});
