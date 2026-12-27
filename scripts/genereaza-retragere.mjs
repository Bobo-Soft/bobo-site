// Paginile „Retrage-te din contract aici” pentru BOBO Transcriere și BOBO Foto (art. 11^1 OUG 34/2014, din 19 iunie 2026).
// Celelalte produse au pagina în generatorul lor. Trimiterea: retragere.js → /api/licente/<produs>/retragere.
// Rulare: node scripts/genereaza-retragere.mjs && node scripts/actualizeaza-pagini.mjs
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, pageShell } from './lib/sablon.mjs';

// formularul, stilul și scriptul sunt cele de la BOBO Cabinet, ca să rămână la fel peste tot
const model = fs.readFileSync(path.join(ROOT, 'cabinet/retragere/index.html'), 'utf8');
const STIL = model.match(/<style>[\s\S]*?<\/style>/)[0];
const JS = fs.readFileSync(path.join(ROOT, 'cabinet/retragere/retragere.js'), 'utf8');

for (const p of [
  { id: 'transcriere', nume: 'BOBO Transcriere', fisier: 'BOBO-Transcriere', loc: 'BOBO-XXXX-XXXX-XXXX-XXXX', raman: 'Transcrierile făcute rămân ale tale', conf: 'confidentialitate', en: '../en/legal/terms/index.html' },
  { id: 'foto', nume: 'BOBO Foto', fisier: 'BOBO-Foto', loc: 'BOBO-FOTO-XXXX-XXXX-XXXX-XXXX', raman: 'Pozele salvate rămân ale tale', conf: 'confidentialitate', en: '../legal/terms-en/index.html' },
]) {
  const rel = `${p.id}/retragere/index.html`;
  fs.mkdirSync(path.join(ROOT, p.id, 'retragere'), { recursive: true });
  fs.writeFileSync(path.join(ROOT, p.id, 'retragere/retragere.js'), JS.replace('(BOBO Cabinet)', `(${p.nume})`).replace('/api/licente/cabinet/retragere', `/api/licente/${p.id}/retragere`).replace('BOBO-Cabinet-retragere-', `${p.fisier}-retragere-`));
  fs.writeFileSync(path.join(ROOT, rel), pageShell({
    rel,
    title: `Retrage-te din contract | ${p.nume}`,
    description: `Retragerea din contract pentru licența ${p.nume}: în 14 zile de la plată, fără motiv, cu toți banii înapoi.`,
    body: `${STIL}
<div class="page-head"><div class="wrap"><p class="crumbs"><a href="../index.html">${p.nume}</a> › Retragere</p><h1>Retrage-te din contract aici</h1>
<p class="lead">Dacă ai cumpărat licența în ultimele 14 zile, te poți retrage fără să ne spui motivul. Primești toți banii înapoi în cel mult 14 zile. ${p.raman} (<a href="../legal/termeni/index.html">termeni</a>, pct. 5).</p>
<p class="muted" lang="en">Withdraw from the contract here: fill in your name and email and press “Confirmă retragerea” (Confirm withdrawal). Full refund within 14 days (<a href="${p.en}">terms</a>, section 5).</p></div></div>
<section class="sec"><div class="wrap prose">
<form id="retragere" class="cab-form" novalidate>
  <label for="rNume">Numele tău <span class="muted small" lang="en">(name)</span></label><input id="rNume" type="text" autocomplete="name" required maxlength="120">
  <label for="rEmail">Adresa de email, ideal cea folosită la plată <span class="muted small" lang="en">(email)</span></label><input id="rEmail" type="email" autocomplete="email" required maxlength="254">
  <label for="rCheie">Cheia de licență, opțional <span class="muted small" lang="en">(licence key, optional)</span></label><input id="rCheie" type="text" autocomplete="off" spellcheck="false" maxlength="40" placeholder="${p.loc}">
  <label for="rData">Data plății, opțional <span class="muted small" lang="en">(payment date, optional)</span></label><input id="rData" type="date">
  <label for="rMesaj">Mesaj, opțional <span class="muted small" lang="en">(message, optional)</span></label><textarea id="rMesaj" maxlength="500" rows="3"></textarea>
  <p class="muted small">Prin „Confirmă retragerea” ne declari că te retragi din contractul privind licența ${p.nume}. Datele le folosim ca să îți rezolvăm cererea și le păstrăm 3 ani, ca dovadă (<a href="../legal/${p.conf}/index.html">politica de confidențialitate</a>, pct. 5).</p>
  <button type="submit" class="btn gold" id="rTrimite">Confirmă retragerea</button><p id="rMsg" role="status" aria-live="polite"></p>
</form>
<noscript><p>Formularul are nevoie de JavaScript. Scrie-ne la grigore.bobo.d@gmail.com că te retragi din contractul ${p.nume}, cu numele și emailul folosit la plată.</p></noscript>
<div id="rGata" class="card" hidden tabindex="-1"></div>
<p class="muted">Poți trimite cererea și pe email la <a href="mailto:grigore.bobo.d@gmail.com">grigore.bobo.d@gmail.com</a> sau pe WhatsApp la +40 758 078 781, cu orice formulare clară.</p>
</div></section><script src="retragere.js" defer></script>` }));
}
console.log('genereaza-retragere: 2 pagini');
