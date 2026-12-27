// Limbile Bibliei cu BOBO: generează paginile limbile-bibliei/ (prezentare, aplicație, termeni, retragere).
// Termenii vin din limbile-bibliei/TERMENI.md, lecțiile gratuite din limbile-bibliei/date/gratuit.json. Cursul plătit NU e în acest depozit (stă pe serverul de licențe).
// Rulare: node scripts/genereaza-limbile-bibliei.mjs && node scripts/actualizeaza-pagini.mjs
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, esc, pageShell } from './lib/sablon.mjs';
import { markdown } from './lib/md.mjs';
import { srcset } from './imagini-mici.mjs';

const LEI = '149', EUR = '29'; // aceleași cu PACHETE_LIMBI din serverul de licențe și cu Stripe
const COS = 'https://bobobrowser.eu/api/licente/checkout/start?produs=limbile-bibliei';
const D = JSON.parse(fs.readFileSync(path.join(ROOT, 'limbile-bibliei/date/gratuit.json'), 'utf8'));
const { gr, eb } = D.cuprins;
const suma = (l, k) => l.reduce((s, x) => s + x[k], 0);
const cuvinte = suma(gr.lectii, 'n') + suma(eb.lectii, 'n');
const out = (rel, o) => {
  const f = path.join(ROOT, rel), R = '../'.repeat(rel.split('/').length - 1);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, pageShell({ rel, ...o }).replace('</head>', `<link rel="stylesheet" href="${R}limbile-bibliei/limbile-bibliei.css">\n</head>`));
};
const STIL = `<style>
.eg{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,270px),1fr));gap:18px;margin-top:20px}
.eg2{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr));gap:22px;margin-top:20px}
.erand{display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin:20px 0 10px}
.efata{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:18px;margin-top:26px}
.efata p{margin:0}.efata .v{font-size:1.7rem;line-height:1.7;margin:6px 0}
.ecuprins{margin:10px 0 0;padding-left:1.6em}.ecuprins li{margin:5px 0}
.faq details>p{padding:0 18px 14px;margin:0}.sec[id]{scroll-margin-top:90px}
.shot{display:block;aspect-ratio:auto;background:none}.shot img{width:100%;height:auto;border-radius:12px;border:1px solid var(--line)}
</style>`;
/** Titlul unei lecții, cu literele grecești și ebraice în fontul lor. */
const tit = (s) => esc(s).replace(/[\u0370-\u03ff\u1f00-\u1fff]+/g, '<span class="gr" lang="el">$&</span>').replace(/[\u0590-\u05ff]+/g, '<span class="eb" lang="he" dir="rtl">$&</span>');
const cuprins = (c) => `<ol class="ecuprins">${c.lectii.map((l) => `<li>${tit(l.titlu)}${l.gratuit ? ' <b class="muted small">gratuit</b>' : ''}</li>`).join('')}</ol><p class="muted">Texte de citit: ${c.lecturi.map((l) => esc(l.ref)).join('; ')}.</p>`;
const poza = (n, alt) => (fs.existsSync(path.join(ROOT, `limbile-bibliei/img/${n}.jpg`)) ? `<a class="shot" href="img/${n}.jpg"><img src="img/${n}.jpg"${srcset(`limbile-bibliei/img/${n}.jpg`, `img/${n}.jpg`, 1280, 'jumatate')} width="1280" height="860" alt="${alt}" loading="lazy"></a>` : '');

/* ------------------------------------------------ prezentarea */
out('limbile-bibliei/index.html', {
  title: 'Limbile Bibliei cu BOBO: curs de greacă și ebraică biblică',
  description: `Înveți să citești Noul Testament în greacă și Biblia ebraică: 44 de lecții în română, ${cuvinte} de cuvinte, teste și texte cu fiecare cuvânt analizat. Începi gratuit.`,
  body: `${STIL}
<div class="page-head"><div class="wrap">
  <div class="eyebrow">Limbile Bibliei cu BOBO · curs web, pe telefon și pe calculator</div>
  <h1>Citește Biblia în greacă și în ebraică, începând de la alfabet.</h1>
  <p class="lead">Un curs în română, pas cu pas: literele, gramatica pe scurt, cuvintele cele mai folosite și versete adevărate, în care apeși pe orice cuvânt și vezi cum se citește, ce înseamnă și ce formă are.</p>
  <p class="erand"><a class="btn gold" href="aplicatie/index.html">Începe gratuit</a> <a class="btn ghost" href="#pret">Cursul complet: ${LEI} lei, o singură dată</a></p>
  <p class="price-line">Fără cont · fără card pentru lecțiile gratuite · fără abonament</p>
  <div class="efata">
    <div class="card"><p class="muted small">Ioan 1:1</p><p class="v gr" lang="el">Ἐν ἀρχῇ ἦν ὁ Λόγος</p><p><i>En archḗ ḗn ho Lógos</i></p><p>La început era Cuvântul</p></div>
    <div class="card"><p class="muted small">Geneza 1:1</p><p class="v eb" lang="he" dir="rtl">בְּרֵאשִׁית בָּרָא אֱלֹהִים</p><p><i>bəreshit bara elohim</i></p><p>La început a creat Dumnezeu</p></div>
  </div>
</div></div>

<section class="sec"><div class="wrap">
  <div class="eyebrow">Cum înveți</div>
  <h2>Câte puțin, cu text adevărat de la început</h2>
  <div class="eg">
    <div class="card"><h3>Lecții scurte</h3><p>22 de lecții de greacă și 22 de ebraică, scrise simplu, cu tabele și cu exemple luate din Biblie. La sfârșitul fiecăreia ai un test cu explicații.</p></div>
    <div class="card"><h3>Cuvinte care revin la timp</h3><p>${cuvinte} de cuvinte: cele mai folosite și cele din textele de citit. Cele pe care le greșești se întorc repede, cele știute se întorc tot mai rar.</p></div>
    <div class="card"><h3>Citire cuvânt cu cuvânt</h3><p>${gr.lecturi.length + eb.lecturi.length} texte de citit, de la prologul lui Ioan la Psalmul 23. Poți arăta sensul sub fiecare cuvânt sau poți ascunde tot și încerca singur.</p></div>
    <div class="card"><h3>Exerciții de analiză</h3><p>Vezi o formă din text și îi spui cazul, timpul, persoana sau tiparul. Formele sunt din Biblie, nu inventate.</p></div>
    <div class="card"><h3>Merge și fără internet</h3><p>După prima deschidere, cursul rămâne în browserul tău. Îl poți pune pe ecranul telefonului, ca pe o aplicație.</p></div>
    <div class="card"><h3>Progresul e doar al tău</h3><p>Nu ai cont și nu ne trimiți răspunsurile. Progresul stă pe dispozitivul tău și îl poți salva într-un fișier.</p></div>
  </div>
  <div class="eg2">${poza('lectie', 'Limbile Bibliei cu BOBO: o lecție de greacă, cu tabel și un verset din Ioan')}${poza('citire', 'Limbile Bibliei cu BOBO: Psalmul 23 în ebraică, cu sensul sub fiecare cuvânt')}</div>
</div></section>

<section class="sec" id="video"><div class="wrap">
  <div class="eyebrow">Tutorial</div>
  <h2>Vezi cum se folosește</h2>
  <figure class="eme-film"><video controls preload="none" playsinline aria-label="Tutorial: cursul Limbile Bibliei, pas cu pas" poster="video/tutorial.jpg" width="1920" height="1080"><source src="video/tutorial.mp4" type="video/mp4"></video><figcaption class="muted small">Cursul, pas cu pas: lecții, test, cuvinte, texte și cheia. 1 minut și 41 de secunde, cu explicații scrise, fără voce.</figcaption></figure>
  <div class="eme-filme">
    <figure class="eme-film"><video controls preload="none" playsinline aria-label="Ioan 3:16 în greacă, cuvânt cu cuvânt" poster="video/reel-1.jpg" width="1080" height="1920"><source src="video/reel-1.mp4" type="video/mp4"></video><figcaption class="muted small">Ioan 3:16 în greacă, cuvânt cu cuvânt</figcaption></figure>
    <figure class="eme-film"><video controls preload="none" playsinline aria-label="Binecuvântarea din Numeri 6, în ebraică" poster="video/reel-2.jpg" width="1080" height="1920"><source src="video/reel-2.mp4" type="video/mp4"></video><figcaption class="muted small">Binecuvântarea din Numeri 6, în ebraică</figcaption></figure>
  </div>
</div></section>

<section class="sec" id="cuprins"><div class="wrap">
  <div class="eyebrow">Cuprins</div>
  <h2>Ce conține cursul</h2>
  <div class="eg2">
    <div class="card"><h3>Greaca Noului Testament</h3>${cuprins(gr)}</div>
    <div class="card"><h3>Ebraica biblică</h3>${cuprins(eb)}</div>
  </div>
  <p class="muted">După curs vei recunoaște literele, cuvintele frecvente și formele de bază și vei putea urmări un text cu un dicționar alături. Nu vei citi liber orice pagină: pentru asta e nevoie de mai mult timp și de mai mult text.</p>
  <p class="muted">Ghiduri: <a href="ghiduri/alfabetul-grecesc-litere-pronuntie/index.html">alfabetul grecesc</a> · <a href="ghiduri/alfabetul-ebraic-litere-forme-finale/index.html">alfabetul ebraic</a> · <a href="ghiduri/cum-inveti-singur-greaca-biblica/index.html">cum înveți singur greaca biblică</a> · <a href="ghiduri/in-ce-limbi-a-fost-scrisa-biblia/index.html">în ce limbi a fost scrisă Biblia</a></p>
</div></section>

<section class="sec"><div class="wrap">
  <div class="eyebrow">Pe ce se bazează</div>
  <h2>Texte publice, verificate cuvânt cu cuvânt</h2>
  <p class="lead">Textul grecesc este ediția Nestle din 1904, iar cel ebraic este Codicele din Leningrad (Open Scriptures Hebrew Bible). Analiza gramaticală a fiecărui cuvânt vine din aceleași surse deschise, folosite și în alte programe de studiu biblic.</p>
  <p>Lecțiile și traducerile sunt scrise pentru acest curs cu ajutorul inteligenței artificiale. Fiecare formă grecească și ebraică din lecții a fost căutată automat în textul biblic, iar formele-model din tabele au fost verificate separat. Traducerile sunt cât mai apropiate de original, ca să vezi construcția; nu țin locul traducerii pe care o folosești. Dacă găsești o greșeală, scrie-ne și o corectăm pentru toți.</p>
  <p class="muted small">Limbile Bibliei cu BOBO este un produs al Denciuț Grigore Bogdan I.I. Nu este legat de vreo biserică, facultate sau societate biblică. Sursele și licențele lor sunt în aplicație, la „Progres”.</p>
</div></section>

<section class="sec" id="pret"><div class="wrap">
  <div class="g2">
    <div class="plan"><h2>Gratuit</h2><p class="price">0 lei</p>
      <ul><li>Primele 3 lecții de greacă și primele 3 de ebraică</li><li>Alfabetele, cu exerciții</li><li>Ioan 3:16-17 și Numeri 6:24-26, cuvânt cu cuvânt</li><li>Fără cont și fără email</li></ul>
      <div class="actions"><a class="btn ghost" href="aplicatie/index.html">Deschide aplicația</a></div></div>
    <div class="plan featured"><h2>Cursul complet</h2><p class="price">${LEI} lei <span class="muted small">/ ${EUR} €</span></p><p class="per">o singură plată, pentru ambele limbi · accesul nu expiră</p>
      <ul><li>Toate cele 44 de lecții, cu teste</li><li>Toate cele ${cuvinte} de cuvinte, cu repetare la timp</li><li>Toate cele ${gr.lecturi.length + eb.lecturi.length} texte de citit</li><li>Exercițiile de analiză</li><li>În cel mult 3 browsere: telefon, laptop, tabletă</li></ul>
      <div class="actions"><a class="btn gold" href="${COS}" rel="nofollow">Cumpără: ${LEI} lei / ${EUR} €</a>
      <p class="guarantee"><strong>Ai 14 zile în care primești toți banii înapoi, fără să spui motivul</strong> (<a href="termeni/index.html">termeni</a>, pct. 8). Plata se face prin Stripe, cu TVA inclus: ${LEI} lei din România, ${EUR} € din alte țări. Cheia apare imediat după plată și vine și pe email. <a href="retragere/index.html">Retrage-te din contract aici</a>. Consumatorii au și garanția legală de conformitate pentru conținut digital (OUG 141/2021).</p></div></div>
  </div>
</div></section>

<section class="sec" id="intrebari"><div class="wrap faq">
  <h2>Întrebări frecvente</h2>
  <details><summary>Trebuie să știu ceva dinainte?</summary><p>Nu. Prima lecție începe cu literele. Termenii de gramatică sunt explicați când apar.</p></details>
  <details><summary>Cu ce limbă încep?</summary><p>Cu oricare. Greaca are litere mai ușor de recunoscut și cuvinte cunoscute din română. Ebraica are alfabetul mai greu la început, dar mai puține forme de învățat. Poți trece de la una la alta oricând.</p></details>
  <details><summary>Cât durează?</summary><p>O lecție cere cam o jumătate de oră, cu tot cu test, dar unele merită reluate. Cu două lecții pe săptămână și repetarea zilnică a cuvintelor, o limbă se parcurge în aproximativ trei luni. Este o estimare; ritmul îl alegi tu.</p></details>
  <details><summary>Ce pronunție învăț?</summary><p>La greacă, pronunția erasmiană, folosită în multe facultăți. La ebraică, una simplificată, apropiată de cea modernă. Dacă dispozitivul tău are o voce greacă sau ebraică, poți asculta cuvintele, dar în pronunția modernă, care la greacă este diferită de cea din curs.</p></details>
  <details><summary>Cum primesc cursul după plată?</summary><p>Pe pagina de confirmare apare cheia și un buton care deschide cursul deblocat. Cheia vine și pe email. Pe alt dispozitiv deschizi aplicația și lipești cheia.</p></details>
  <details><summary>Dacă schimb telefonul?</summary><p>Lipești aceeași cheie pe cel nou. Din „Progres” salvezi o copie pe telefonul vechi și o aduci pe cel nou.</p></details>
  <details><summary>Pot primi banii înapoi?</summary><p>Da, în 14 zile de la plată, toți, fără motiv, chiar dacă ai folosit cursul. Folosești pagina <a href="retragere/index.html">Retrage-te din contract aici</a> sau ne scrii la grigore.bobo.d@gmail.com.</p></details>
</div></section>` });

/* ------------------------------------------------ aplicația */
out('limbile-bibliei/aplicatie/index.html', {
  title: 'Aplicația Limbile Bibliei cu BOBO: greacă și ebraică biblică',
  description: 'Deschide cursul Limbile Bibliei cu BOBO: lecții, cartonașe, exerciții și texte biblice în greacă și ebraică. Primele lecții sunt gratuite, fără cont.',
  body: `<div class="wrap eme-app"><h1 class="eme-titlu">Limbile Bibliei cu BOBO</h1>
<div id="eme"><p>Se încarcă lecțiile…</p><noscript><p>Aplicația are nevoie de JavaScript. Pornește-l în setările browserului și reîncarcă pagina.</p></noscript></div></div>` });
{ const f = path.join(ROOT, 'limbile-bibliei/aplicatie/index.html');
  fs.writeFileSync(f, fs.readFileSync(f, 'utf8').replace('</head>', '<meta name="referrer" content="no-referrer">\n<link rel="manifest" href="manifest.webmanifest">\n<meta name="theme-color" content="#2E1248">\n</head>').replace('</body>', '<script>(function f(n){var s=document.createElement(\'script\');s.src=\'app.js\';s.onerror=function(){if(n)setTimeout(function(){f(n-1)},200)};document.body.appendChild(s)})(3)</script>\n</body>')); }
fs.writeFileSync(path.join(ROOT, 'limbile-bibliei/aplicatie/manifest.webmanifest'), JSON.stringify({ name: 'Limbile Bibliei cu BOBO: greacă și ebraică biblică', short_name: 'Limbile Bibliei', lang: 'ro', start_url: './', scope: './', display: 'standalone', background_color: '#2E1248', theme_color: '#2E1248', icons: [192, 512].map((n) => ({ src: `../img/icon-${n}.png`, sizes: `${n}x${n}`, type: 'image/png' })) }, null, 1) + '\n');

/* ------------------------------------------------ termenii: versiunea curentă și arhiva ei */
const md = fs.readFileSync(path.join(ROOT, 'limbile-bibliei/TERMENI.md'), 'utf8');
const ver = md.match(/^Versiunea (\d+)\.(\d+)/m), arh = `v${ver[1]}-${ver[2]}`;
const corp = (nota) => `<div class="page-head"><div class="wrap"><p class="crumbs"><a href="/limbile-bibliei/">Limbile Bibliei cu BOBO</a> › Termeni</p></div></div><section class="sec" style="padding-top:20px"><div class="wrap prose">${nota}${markdown(md).replace(/<h1([^>]*)>(Partea[^<]*)<\/h1>/g, '<h2$1>$2</h2>')}</div></section>`;
const T = { title: 'Termeni și confidențialitate: Limbile Bibliei cu BOBO', description: 'Termenii de vânzare, retragerea în 14 zile și confidențialitatea pentru cursul Limbile Bibliei cu BOBO, de greacă și ebraică biblică.' };
out('limbile-bibliei/termeni/index.html', { ...T, body: corp(`<p class="muted small"><a href="${arh}/index.html">Versiunea ${ver[1]}.${ver[2]}, pagină care nu se mai schimbă</a></p>`) });
if (!fs.existsSync(path.join(ROOT, `limbile-bibliei/termeni/${arh}/index.html`)) || process.argv.includes('--rescrie-arhiva')) out(`limbile-bibliei/termeni/${arh}/index.html`, { ...T, title: `Termeni Limbile Bibliei cu BOBO, versiunea ${ver[1]}.${ver[2]}`, body: corp('') });

/* ------------------------------------------------ retragerea din contract */
out('limbile-bibliei/retragere/index.html', {
  title: 'Retrage-te din contract | Limbile Bibliei cu BOBO',
  description: 'Retragerea din contract pentru cursul complet Limbile Bibliei cu BOBO: în 14 zile de la plată, fără motiv, cu toți banii înapoi.',
  body: `${STIL}
<div class="page-head"><div class="wrap"><p class="crumbs"><a href="../index.html">Limbile Bibliei cu BOBO</a> › Retragere</p><h1>Retrage-te din contract aici</h1>
<p class="lead">Dacă ai cumpărat cursul complet în ultimele 14 zile, te poți retrage fără să ne spui motivul. Primești toți banii înapoi în cel mult 14 zile (<a href="../termeni/index.html">termeni</a>, pct. 8).</p></div></div>
<section class="sec"><div class="wrap prose">
<form id="retragere" class="eme-form" novalidate>
  <label for="rNume">Numele tău</label><input id="rNume" type="text" autocomplete="name" required maxlength="120">
  <label for="rEmail">Adresa de email (ideal, cea folosită la plată)</label><input id="rEmail" type="email" autocomplete="email" required maxlength="254">
  <label for="rCheie">Cheia de acces (opțional)</label><input id="rCheie" type="text" autocomplete="off" spellcheck="false" maxlength="40" placeholder="BOBO-XXXX-XXXX-XXXX-XXXX">
  <label for="rData">Data plății (opțional)</label><input id="rData" type="date">
  <label for="rMesaj">Mesaj (opțional)</label><textarea id="rMesaj" maxlength="500" rows="3"></textarea>
  <p class="muted small">Prin „Confirmă retragerea” ne declari că te retragi din contractul privind cursul complet Limbile Bibliei cu BOBO. Datele le folosim ca să îți rezolvăm cererea și le păstrăm 3 ani, ca dovadă (<a href="../termeni/index.html">termeni</a>, pct. 16).</p>
  <button type="submit" class="btn gold" id="rTrimite">Confirmă retragerea</button><p id="rMsg" role="status" aria-live="polite"></p>
</form>
<noscript><p>Formularul are nevoie de JavaScript. Scrie-ne la grigore.bobo.d@gmail.com că te retragi din contractul Limbile Bibliei cu BOBO, cu numele și emailul folosit la plată.</p></noscript>
<div id="rGata" class="card" hidden tabindex="-1"></div>
<p class="muted">Poți trimite cererea și pe email la <a href="mailto:grigore.bobo.d@gmail.com">grigore.bobo.d@gmail.com</a> sau pe WhatsApp la +40 758 078 781, cu orice formulare clară.</p>
</div></section><script src="retragere.js" defer></script>` });
console.log('genereaza-limbile-bibliei: 5 pagini, termenii', arh);
