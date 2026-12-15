// Mini-site-ul My PC (modelul BOBO Transcriere / BOBO Foto): prezentare, funcții, descărcare, instalare, folosire,
// ghiduri pe tipuri de utilizatori, întrebări, confidențialitate.
// Sursele (proiectul F:\BOBO-MOBILE):
//   - docs\my-pc\tutorial\continut.py (INSTALARE, UTILIZARE)   → mypc/instalare/, mypc/folosire/
//   - docs\my-pc\POLITICA-CONFIDENTIALITATE-MY-PC.md           → mypc/confidentialitate/
//   - config/mypc.json (versiune, linkuri, mărimi, SHA-256)
// Imaginile și filmele se pregătesc înainte cu:  python scripts/pregateste-mypc.py
// Rulare:  node scripts/genereaza-mypc.mjs   apoi   node scripts/actualizeaza-pagini.mjs
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { ROOT, pageShell, esc } from './lib/sablon.mjs';
import { markdown } from './lib/md.mjs';

const SRC = process.env.BOBO_MYPC_SRC || 'F:/BOBO-MOBILE';
const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/mypc.json'), 'utf8'));
const EMAIL = 'grigore.bobo.d@gmail.com';
const WA = '40758078781';
const V = cfg.versiune;

const tut = JSON.parse(execFileSync('python', ['-I', '-c',
  'import json,sys; sys.path.insert(0, sys.argv[1]); from continut import INSTALARE, UTILIZARE; print(json.dumps({"instalare": INSTALARE, "utilizare": UTILIZARE}))',
  path.join(SRC, 'docs/my-pc/tutorial')], { encoding: 'utf8' }));

function write(rel, html) {
  const f = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, html);
  console.log('scris', rel);
}
function pagina(rel, title, description, body) {
  body = body.replace(/<ul class="feat"([^>]*)>([\s\S]*?)<\/ul>/g, (_, attrs, inner) =>
    `<ul class="feat"${attrs}>` + inner.replace(/<li>/g, '<li><span>').replace(/<\/li>/g, '</span></li>') + '</ul>');
  write(rel, pageShell({ rel, title, description, body }));
}
const mb = b => (b / 1048576).toFixed(1).replace('.', ',') + ' MB';
const kb = b => Math.round(b / 1024) + ' KB';

const ICO = {
  ecran: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
  cursor: '<path d="M5 3l14 8-6 2-2 6z"/>',
  lupa: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4M11 8v6M8 11h6"/>',
  lista: '<path d="M4 6h16M4 12h16M4 18h10"/>',
  putere: '<path d="M12 3v9"/><path d="M6.3 7.5a8 8 0 1 0 11.4 0"/>',
  scut: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',
  lacat: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  glob: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  sigiliu: '<circle cx="12" cy="9" r="6"/><path d="m9 14-1.5 7L12 19l4.5 2L15 14"/><path d="m9.5 9 1.8 1.8L14.8 7.5"/>',
};
const ico = k => `<div class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICO[k]}</svg></div>`;

function cap(eyebrow, titlu, lead) {
  return `<div class="page-head"><div class="wrap">
    <div class="eyebrow">${eyebrow}</div>
    <h1>${titlu}</h1>
    ${lead ? `<p class="lead">${lead}</p>` : ''}
  </div></div>`;
}
const btnAndroid = (txt = 'Descarcă pentru Android') => `<a class="btn green" href="${cfg.android.url}" download>${txt}</a>`;
const btnWindows = (txt = 'Descarcă programul pentru Windows') => `<a class="btn gold" href="${cfg.windows.url}" download>${txt}</a>`;
const video = (R, n, w = 320) => `<video src="${R}mypc/video/${n}.mp4?v=${V}" poster="${R}mypc/img/reel-${n}.jpg" controls playsinline preload="none" style="width:min(${w}px,80vw);aspect-ratio:9/16;border-radius:16px;border:1px solid var(--line);background:#120820"></video>`;
const tel = (R, img, alt, cap) => `<figure><img src="${R}mypc/img/tut/${img}.jpg" width="270" height="600" loading="lazy" alt="${esc(alt)}"><figcaption>${cap}</figcaption></figure>`;

const GHIDURI = [
  ['calculator-la-televizor', 'Acasă', 'Calculatorul legat la televizor: filme și YouTube din canapea',
    'Calculatorul e legat la televizor, tu stai pe canapea. Pornești filmul, dai pe tot ecranul, scrii în căutare, totul de pe telefon.'],
  ['prezentari-la-proiector', 'Profesori, preoți, vorbitori', 'Prezentări la proiector: dai slide-urile de pe telefon',
    'Laptopul e la proiector, tu ești în mijlocul sălii. Dai slide-urile, pornești un clip, deschizi alt fișier, fără să te întorci la masă.'],
  ['calculatorul-care-lucreaza-singur', 'Lucrări lungi', 'Calculatorul care lucrează singur: verifici din altă cameră sau din oraș',
    'Descărcări mari, randări, transcrieri peste noapte: vezi cum merg, închizi ce s-a blocat, repornești, fără să mergi până la calculator.'],
  ['siguranta-datelor', 'Cine ține la datele lui', 'De ce nimeni nu-ți poate vedea ecranul: datele tale rămân la tine',
    'Fără cont, criptat cap‑la‑cap între telefon și calculator, acasă și de oriunde. Ce înseamnă asta, pe înțelesul tuturor.'],
];

// ---------------------------------------------------------------- prezentare
function acasa() {
  const rel = 'mypc/index.html', R = '../';
  const body = `
<div class="phero logo">
  <div class="wrap">
    <div>
      <div class="eyebrow">My PC · Android + Windows · gratuit</div>
      <h1>Calculatorul tău, în buzunar. <span class="gold">Direct, criptat, fără nimeni la mijloc.</span></h1>
      <p class="lead">Vezi ecranul calculatorului pe telefon și lucrezi pe el ca și cum ai fi lângă el: miști mouse-ul, scrii, deschizi programe, închizi aplicații blocate, repornești calculatorul. Acasă sau de oriunde, pe date mobile sau alt Wi‑Fi, fără cont și fără setări în router.</p>
      <div class="cta">
        <a class="btn gold" href="descarcare/index.html">Descarcă gratuit</a>
        <a class="btn ghost" href="instalare/index.html">Cum se instalează</a>
      </div>
      <p class="note">Versiunea ${V} · Android 7.0+ și Windows 10/11 · gratuit, fără reclame</p>
    </div>
    <div class="logo-tile"><img src="img/my-pc-logo.png" alt="Sigla My PC: BOBO auriu și un monitor auriu pe fundal mov" width="512" height="512"></div>
  </div>
</div>

<section class="sec">
  <div class="wrap center">
    <div class="eyebrow">Pentru cine</div>
    <h2>Calculatorul e acolo. Tu ești aici.</h2>
    <p class="lead">Calculatorul legat la televizor, laptopul de la proiector, calculatorul din birou care descarcă ceva peste noapte. Cu My PC le comanzi de pe telefon, din canapea, din mijlocul sălii sau din altă cameră.</p>
    <ul class="uses"><li>Acasă</li><li>Televizor</li><li>Prezentări</li><li>Școli</li><li>Biserici</li><li>Birou</li><li>Lucrări peste noapte</li></ul>
  </div>
</section>

<section class="sec alt" id="clienti">
  <div class="wrap">
    <div class="center" style="margin-bottom:30px"><div class="eyebrow">Cine folosește My PC</div><h2>Fiecare îl folosește altfel</h2>
      <p class="lead">Câteva feluri de oameni și ce fac ei cu My PC, în viața de zi cu zi.</p></div>
    <div class="g3">
      <div class="box"><div class="eyebrow">Familii</div><h3>Calculatorul de la televizor</h3><p>Filmul, YouTube, pozele de vacanță pe ecranul mare. Pornești, oprești și cauți din canapea, cu telefonul în mână.</p><p><a href="ghiduri/calculator-la-televizor/index.html">Cum se face →</a></p></div>
      <div class="box"><div class="eyebrow">Profesori și formatori</div><h3>Ora sau cursul, din mijlocul clasei</h3><p>Laptopul stă la proiector, tu te miști printre elevi. Dai slide-urile, pornești clipul, deschizi alt fișier de pe telefon.</p><p><a href="ghiduri/prezentari-la-proiector/index.html">Cum se face →</a></p></div>
      <div class="box"><div class="eyebrow">Preoți și parohii</div><h3>Cateheze și conferințe în parohie</h3><p>Prezentarea sau cântările pe proiector, conduse din sală. Laptopul parohiei se blochează singur când pleci.</p><p><a href="ghiduri/prezentari-la-proiector/index.html">Cum se face →</a></p></div>
      <div class="box"><div class="eyebrow">Creatori și pasionați</div><h3>Lucrări lungi, peste noapte</h3><p>Randări, descărcări mari, transcrieri cu BOBO Transcriere, poze mărite cu BOBO Foto: vezi progresul din pat și închizi ce s-a blocat.</p><p><a href="ghiduri/calculatorul-care-lucreaza-singur/index.html">Cum se face →</a></p></div>
      <div class="box"><div class="eyebrow">Birouri mici, ateliere</div><h3>Calculatorul din camera de alături</h3><p>Verifici o comandă, deschizi un fișier, repornești calculatorul din magazin sau din atelier, fără să lași clientul singur.</p><p><a href="folosire/index.html">Cum se folosește →</a></p></div>
      <div class="box"><div class="eyebrow">Cine ține la datele lui</div><h3>Fără cont, criptat cap‑la‑cap</h3><p>Pentru cine nu vrea ca ecranul și tastele lui să fie văzute de altcineva: cheile le au doar telefonul și calculatorul tău.</p><p><a href="ghiduri/siguranta-datelor/index.html">Ce înseamnă asta →</a></p></div>
    </div>
  </div>
</section>

<section class="sec">
  <div class="wrap">
    <div class="center" style="margin-bottom:30px"><div class="eyebrow">De ce My PC</div><h2>Al tău, fără intermediari</h2></div>
    <div class="g3">
      <div class="box">${ico('scut')}<h3>De oriunde, fără router</h3><p>Acasă, telefonul vorbește direct cu calculatorul. Plecat, se întâlnesc la punctul de întâlnire BOBO, care trece mai departe doar date criptate. Nu există cont.</p></div>
      <div class="box">${ico('lacat')}<h3>Criptat cap‑la‑cap</h3><p>Imaginea, mouse-ul și tastele circulă criptat, cu chei noi la fiecare conectare. Codul de împerechere nu trece niciodată prin rețea.</p></div>
      <div class="box">${ico('putere')}<h3>Se blochează când pleci</h3><p>Cu un comutator, calculatorul trece singur la ecranul de blocare Windows în clipa în care te deconectezi de pe telefon.</p></div>
      <div class="box">${ico('cursor')}<h3>Touchpad și tastatură</h3><p>Clic, dublu clic, clic dreapta, tragere, derulare, tastatura telefonului și tastele speciale: Ctrl, Alt, Win, F1–F12.</p></div>
      <div class="box">${ico('lista')}<h3>Task Manager și procese</h3><p>Vezi programele pornite și îl închizi pe cel blocat. Repornești sau oprești calculatorul, cu 20 de secunde în care te poți răzgândi.</p></div>
      <div class="box">${ico('sigiliu')}<h3>Fișiere verificabile</h3><p>Fiecare fișier publicat are amprentă SHA-256 și dovadă de dată în blockchain (OpenTimestamps). Știi sigur că ai exact ce am publicat noi.</p></div>
    </div>
    <p class="center" style="margin-top:26px"><a class="btn ghost" href="functii/index.html">Toate funcțiile</a></p>
  </div>
</section>

<section class="sec alt">
  <div class="wrap">
    <div class="g2" style="align-items:center">
      <div>
        <div class="eyebrow">Cum funcționează</div>
        <h2>Trei pași, 5 minute</h2>
        <ol class="vsteps">
          <li><div><strong>Pe calculator</strong> instalezi programul mic My PC Host (sub 150 KB). Îți arată adresa și codul de împerechere.</div></li>
          <li><div><strong>Pe telefon</strong> instalezi aplicația și adaugi calculatorul: adresa, portul, codul.</div></li>
          <li><div>Apeși <strong>„Conectează”</strong>. Ecranul calculatorului e pe telefon.</div></li>
        </ol>
        <div class="cta" style="margin-top:18px"><a class="btn" href="instalare/index.html">Tutorialul de instalare →</a><a class="btn ghost" href="folosire/index.html">Cum se folosește →</a></div>
      </div>
      <div class="center">${video(R, '3-promo')}<p class="small muted">My PC în 30 de secunde.</p></div>
    </div>
  </div>
</section>

<section class="sec" id="capturi">
  <div class="wrap">
    <div class="center" style="margin-bottom:30px"><div class="eyebrow">Capturi</div><h2>Cum arată pe telefon</h2></div>
    <div class="phones">
      ${tel(R, 'app-lista', 'Lista calculatoarelor, cu butoanele Conectează și Modifică', 'Calculatoarele tale')}
      ${tel(R, 'app-control', 'Ecranul calculatorului pe telefon, cu bara de comenzi', 'Ecranul calculatorului')}
      ${tel(R, 'app-meniu', 'Meniul de comenzi: Task Manager, procese, repornire, scurtături', 'Meniul de comenzi')}
      ${tel(R, 'app-autolock', 'Comutatorul de blocare automată la deconectare', 'Blocare automată')}
    </div>
  </div>
</section>

<section class="sec alt" id="ghiduri">
  <div class="wrap">
    <div class="center" style="margin-bottom:24px"><div class="eyebrow">Ghiduri</div><h2>Pentru ce poți folosi My PC</h2></div>
    <div class="g2" style="max-width:980px;margin:0 auto">
${GHIDURI.map(([slug, cine, titlu, rez]) => `      <div class="box"><div class="eyebrow">${esc(cine)}</div><h3><a href="ghiduri/${slug}/index.html">${esc(titlu)}</a></h3><p>${esc(rez)}</p></div>`).join('\n')}
    </div>
  </div>
</section>

<section class="sec" id="siguranta">
  <div class="wrap center">
    <div class="eyebrow">Siguranța</div>
    <h2>Cine poate intra pe calculatorul tău</h2>
    <p class="lead">Doar cine are codul de împerechere. Nimeni altcineva.</p>
    <div class="table-wrap" style="max-width:780px;margin:24px auto 0">
      <table class="cmp">
        <thead><tr><th>Protecție</th><th>Cum funcționează</th></tr></thead>
        <tbody>
          <tr><td>Cod de împerechere</td><td>20 de caractere, făcut pe calculatorul tău. Nu circulă prin rețea: se verifică printr-o semnătură.</td></tr>
          <tr><td>Coduri greșite</td><td>După 5 încercări greșite, adresa respectivă e blocată 15 minute.</td></tr>
          <tr><td>Criptare cap‑la‑cap</td><td class="yes">Chei noi la fiecare conectare (ECDH P‑256), conținut criptat cu ChaCha20 și verificat cu HMAC‑SHA256. Cheile le au doar telefonul și calculatorul tău.</td></tr>
          <tr><td>De unde se acceptă legături</td><td>Din rețeaua casei și, prin punctul de întâlnire BOBO, de oriunde, numai criptat și numai cu codul tău. Accesul de oriunde se oprește dintr-un clic pe calculator.</td></tr>
          <tr><td>Blocare automată</td><td>Când te deconectezi, calculatorul trece la ecranul de blocare Windows. Dacă legătura cade singură, după un minut.</td></tr>
          <tr><td>Date colectate de BOBO</td><td class="yes">Niciuna. Fără cont, fără statistici; punctul de întâlnire vede doar date criptate și nu le salvează. <a href="confidentialitate/index.html">Politica de confidențialitate</a></td></tr>
        </tbody>
      </table>
    </div>
  </div>
</section>

<section class="sec alt">
  <div class="wrap center">
    <div class="eyebrow">Gratuit</div>
    <h2>Încearcă acum</h2>
    <p class="lead">Aplicația pentru telefon și programul pentru calculator sunt gratuite, fără reclame și fără cont.</p>
    <div class="cta" style="justify-content:center;margin-top:22px">${btnAndroid()}${btnWindows()}</div>
    <p style="margin-top:14px"><a href="intrebari-frecvente/index.html">Întrebări frecvente →</a></p>
  </div>
</section>`;
  pagina(rel, 'My PC — calculatorul tău pe telefon, de oriunde, criptat',
    'Controlează calculatorul cu Windows de pe telefonul Android: mouse, tastatură, programe, Task Manager, repornire. De acasă sau de oriunde, criptat cap-la-cap, fără cont și fără setări în router. Gratuit.', body);
}

// ---------------------------------------------------------------- funcții
function functii() {
  const rel = 'mypc/functii/index.html', R = '../../';
  const sec = (id, titlu, html, img, alt, alterna = false, lat = false) => `
<section class="sec${alterna ? ' alt' : ''}" id="${id}">
  <div class="wrap"><div class="g2" style="align-items:center">
    <div><h2>${titlu}</h2>${html}</div>
    <div class="center">${lat
      ? `<figure class="figure"><img src="${R}mypc/img/tut/${img}.jpg" alt="${esc(alt)}" loading="lazy"></figure>`
      : `<div class="phones">${tel(R, img, alt, '')}</div>`}</div>
  </div></div>
</section>`;
  const body = cap('Funcții', 'Tot ce face My PC', 'Toate funcțiile sunt gratuite. Legătura e directă între telefonul și calculatorul tău.') +
  sec('ecran', 'Ecranul real al calculatorului', `
    <p>Lucrezi pe ecranul adevărat: cine e în cameră vede mouse-ul mișcându-se și programele deschizându-se. Imaginea vine în timp real, iar calitatea o alegi după rețea: mică, medie sau mare.</p>
    <ul class="feat">
      <li>Modul touchpad: plimbi un deget și miști cursorul, ca pe un laptop.</li>
      <li>Modul atingere: clicul cade exact unde atingi.</li>
      <li>Clic, dublu clic, clic dreapta, tragere, derulare cu două sau trei degete.</li>
      <li>Telefonul întors pe lățime, pentru o imagine mai mare.</li>
    </ul>`, 'app-control', 'Ecranul calculatorului pe telefon') +
  sec('marire', 'Mărire ca la o fotografie', `
    <p>Depărtezi două degete și mărești până la 10×, apoi plimbi desktopul cu două degete, ca pe o poză din galerie. Butonul cu lupă face mărirea rapidă: 2×, 3×, 4×, apoi tot ecranul.</p>`, 'app-marit', 'Imaginea mărită a desktopului', true) +
  sec('tastatura', 'Tastatură și scurtături', `
    <ul class="feat">
      <li>Tastatura telefonului: ce scrii apare pe calculator.</li>
      <li>Taste speciale: Esc, Tab, Ctrl, Alt, Shift, Win, săgeți, F1–F12. Ctrl, Alt, Shift și Win rămân apăsate până la tasta următoare.</li>
      <li>Scurtături gata făcute: Start, Desktop, Explorer, Alt+Tab, Alt+F4, Copiază, Lipește, Decupează, Anulează, Selectează tot, Salvează.</li>
    </ul>`, 'app-meniu', 'Meniul de comenzi cu scurtăturile') +
  sec('procese', 'Task Manager și programe blocate', `
    <p>Lista programelor pornite pe calculator, cu memoria folosită de fiecare și buton „Închide”. Procesele de sistem sunt protejate, ca să nu oprești Windows din greșeală. Tot din meniu pornești Task Manager.</p>
    <p>Repornire și oprire de la distanță, cu 20 de secunde în care poți apăsa „Anulează”.</p>`, 'app-procese', 'Lista proceselor de pe calculator', true) +
  sec('blocare', 'Blocare automată la deconectare', `
    <p>Un comutator la fiecare calculator: când te deconectezi, calculatorul trece singur la ecranul de blocare Windows (ca la Win+L). Dacă legătura cade singură, calculatorul te așteaptă un minut și abia apoi se blochează.</p>
    <p>Se vede tot timpul: în listă scrie „🔒 se blochează la deconectare”, iar butonul din meniu devine „Deconectare (PC-ul se blochează)”.</p>
    <p><strong>Ai nevoie de parola Windows.</strong> Calculatorul blocat se deschide doar cu parola (sau PIN-ul) contului. Dacă Windows intră singur în cont la pornire, fără să tastezi nimic, programul My PC Host 1.1.1 nu blochează deloc acel calculator și aplicația îți spune de ce: nu rămâi niciodată în fața unei parole pe care n-o știi.</p>`, 'app-autolock', 'Comutatorul de blocare automată') +
  sec('afara', 'De oriunde, fără setări în router', `
    <p>Legi telefonul o singură dată, acasă: pe calculator deschizi „Date de conectare” și scanezi codul QR cu camera telefonului. Din acel moment apeși „Conectează” oriunde ai fi: pe date mobile (orice cartelă, și eSIM), la birou sau pe Wi‑Fi-ul dintr-o cafenea.</p>
    <p class="small muted">Programul de pe calculator ține singur legătura cu punctul de întâlnire BOBO, deci nu umbli în router, nu ai nevoie de adresa casei și nu activezi nimic când ești plecat. Merge și la furnizorii cu CGNAT. <a href="${R}mypc/instalare/index.html#partea-6">Cum merge</a>.</p>`, 'schema-punct', 'Acasă, telefonul vorbește direct cu calculatorul; plecat, se întâlnesc la punctul de întâlnire BOBO, criptat cap-la-cap', true, true) +
  sec('siguranta', 'Siguranța, fără compromisuri', `
    <ul class="feat">
      <li>Criptare cap‑la‑cap: ECDH P‑256 pentru chei noi la fiecare conectare, ChaCha20 pentru conținut, HMAC‑SHA256 pentru verificare. Un mesaj repetat, stricat sau sărit închide legătura.</li>
      <li>Codul de împerechere (20 de caractere) nu trece prin rețea. După 5 coduri greșite, adresa e blocată 15 minute.</li>
      <li>După prima conectare criptată, aplicația refuză varianta necriptată pentru acel calculator. Un „calculator” fals dintr-o rețea străină nu primește nimic.</li>
      <li>Fără cont, fără statistici. Programul de calculator are sub 200 KB și nu instalează nimic altceva.</li>
      <li>Fișierele publicate au amprentă SHA-256 și dovadă de dată OpenTimestamps (blockchain Bitcoin).</li>
    </ul>`, 'app-adauga', 'Ecranul de adăugare a unui calculator, cu cele două adrese') + `
<section class="sec alt"><div class="wrap center">
  <h2>Gratuit, pentru Android și Windows</h2>
  <div class="cta" style="justify-content:center;margin-top:18px"><a class="btn gold" href="../descarcare/index.html">Descarcă</a><a class="btn ghost" href="../instalare/index.html">Cum se instalează</a></div>
</div></section>`;
  pagina(rel, 'Funcții — My PC', 'Ecranul calculatorului pe telefon, touchpad și tastatură, mărire până la 10×, Task Manager, repornire, blocare automată la deconectare, acces de oriunde fără setări în router, criptare cap-la-cap.', body);
}

// ---------------------------------------------------------------- descărcare
function descarcare() {
  const rel = 'mypc/descarcare/index.html', R = '../../';
  const ots = f => `<a href="${R}mypc/fisiere/${f}.ots" download>${f}.ots</a>`;
  const body = cap('Descărcare', 'Descarcă My PC', 'Ai nevoie de amândouă: aplicația pentru telefon și programul mic pentru calculator. Ambele sunt gratuite.') + `
<section class="sec" id="fisiere">
  <div class="wrap">
    <div class="g2" style="max-width:920px;margin:0 auto">
      <article class="dl">
        <h3>Telefon · Android</h3>
        <p class="muted" style="margin:0">Android 7.0 sau mai nou · telefon sau tabletă</p>
        <dl class="meta"><dt>Versiune</dt><dd>${V}</dd><dt>Fișier</dt><dd>${cfg.android.fisier}</dd><dt>Mărime</dt><dd>${mb(cfg.android.marime_octeti)}</dd><dt>SHA-256</dt><dd><code>${cfg.android.sha256}</code></dd><dt>Blockchain</dt><dd>${ots(cfg.android.fisier)}</dd></dl>
        <div class="actions">${btnAndroid()}</div>
        <p class="small muted" style="margin:0">Android te întreabă o singură dată dacă permiți instalarea din browser: „Setări” → „Permiteți din această sursă”. Dacă Play Protect întreabă, alege „Instalați oricum”.</p>
      </article>
      <article class="dl">
        <h3>Calculator · Windows</h3>
        <p class="muted" style="margin:0">Windows 10 sau 11 · program sub 150 KB, fără alte instalări</p>
        <dl class="meta"><dt>Versiune</dt><dd>${(cfg.windows.fisier.match(/(\d+\.\d+\.\d+)/) || [, V])[1]}</dd><dt>Fișier</dt><dd>${cfg.windows.fisier}</dd><dt>Mărime</dt><dd>${kb(cfg.windows.marime_octeti)}</dd><dt>SHA-256</dt><dd><code>${cfg.windows.sha256}</code></dd><dt>Blockchain</dt><dd>${ots(cfg.windows.fisier)}</dd></dl>
        <div class="actions">${btnWindows('Descarcă pentru Windows')}</div>
        <p class="small muted" style="margin:0"><strong>Dacă apare „Windows a protejat computerul” (SmartScreen):</strong> „Mai multe informații”, apoi „Rulați oricum”. Apare la programele noi, încă nesemnate cu un certificat de firmă.</p>
      </article>
    </div>
  </div>
</section>

<section class="sec alt" id="instalare">
  <div class="wrap">
    <div class="g2">
      <div>
        <h2>Instalarea, pe scurt</h2>
        <ol class="vsteps">
          <li><div><strong>Pe calculator:</strong> dezarhivezi ${cfg.windows.fisier} („Extragere totală”), dublu-clic pe <strong>Instaleaza.cmd</strong>, „Da”. Fereastra îți arată adresa, portul și codul.</div></li>
          <li><div><strong>Pe telefon:</strong> deschizi ${cfg.android.fisier} și apeși „Instalați”.</div></li>
          <li><div>În My PC: „Adaugă calculator”, scrii adresa, portul și codul, apoi „Conectează”.</div></li>
        </ol>
        <div class="cta" style="margin-top:18px"><a class="btn" href="../instalare/index.html">Tutorialul de instalare →</a></div>
      </div>
      <div>
        <h2>De ce ai nevoie</h2>
        <ul class="feat">
          <li>Un calculator cu Windows 10 sau 11, pornit.</li>
          <li>Un telefon cu Android 7.0 sau mai nou. iPhone: în pregătire.</li>
          <li>La prima legare: telefonul lângă calculator, ca să scanezi codul QR de pe ecran.</li>
          <li>Calculatorul pornit și conectat la internet. Atât: fără setări în router.</li>
        </ul>
        <p><a href="${R}mypc/ghid/My-PC-Ghid-de-la-zero.pdf">Ghidul complet (PDF)</a> · <a href="${R}mypc/ghid/My-PC-Tutorial-instalare.pdf">Instalarea (PDF)</a> · <a href="${R}mypc/ghid/My-PC-Tutorial-utilizare.pdf">Folosirea (PDF)</a></p>
      </div>
    </div>
  </div>
</section>

<section class="sec" id="verificare">
  <div class="wrap">
    <div class="g2">
      <div>
        <h2>Verifică fișierul (opțional)</h2>
        <p>Pe calculator, în PowerShell, rulează <code>Get-FileHash .\\NUMELE-FISIERULUI</code> și compară rezultatul cu codul SHA-256 de mai sus. Dacă e identic, fișierul e exact cel publicat de noi.</p>
      </div>
      <div>
        <h2>Dovada de dată în blockchain</h2>
        <p>Pentru fiecare fișier publicăm și o dovadă OpenTimestamps (.ots): arată că exact acest fișier exista la data publicării, ancorat în blockchain-ul Bitcoin. O verifici gratuit pe <a href="https://opentimestamps.org" rel="noopener">opentimestamps.org</a>: tragi acolo fișierul și dovada lui. Pe internet ajunge doar amprenta fișierului, nu fișierul.</p>
      </div>
    </div>
    <p class="small muted">Dezinstalarea: pe calculator, <strong>Dezinstaleaza.cmd</strong> din folderul extras (șterge programul, setările și regula din router); pe telefon, ții apăsat pe iconiță → Dezinstalare.</p>
  </div>
</section>`;
  pagina(rel, 'Descarcă My PC pentru Android și Windows', `Descarcă My PC ${V}: aplicația pentru Android și programul pentru Windows 10/11. Gratuit, cu amprentă SHA-256 și dovadă de dată în blockchain.`, body);
}

// ---------------------------------------------------------------- tutoriale (din continut.py)
const slugH2 = t => { const m = /^Partea (\d+)/.exec(t); return m ? 'partea-' + m[1] : t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40); };
function tutorialHtml(items, R) {
  const o = []; let phones = [];
  const flush = () => { if (phones.length) { o.push(`<div class="phones" style="margin:18px 0">${phones.join('')}</div>`); phones = []; } };
  for (const [kind, ...a] of items.slice(1)) {
    if (kind !== 'img') flush();
    if (kind === 'h2') o.push(`<h2 id="${slugH2(a[0])}">${esc(a[0])}</h2>`);
    else if (kind === 'p') o.push(`<p>${esc(a[0])}</p>`);
    else if (kind === 'nota') o.push(`<div class="notice"><p><strong>Important:</strong> ${esc(a[0])}</p></div>`);
    else if (kind === 'pasi') o.push('<ol class="vsteps">' + a[0].map(t => `<li><div>${esc(t)}</div></li>`).join('') + '</ol>');
    else if (kind === 'tabel') o.push(`<div class="table-wrap"><table class="cmp"><thead><tr>${a[0].map(x => `<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>${a[1].map(r => '<tr>' + r.map(x => `<td>${esc(x)}</td>`).join('') + '</tr>').join('')}</tbody></table></div>`);
    else if (kind === 'img') {
      const n = a[0].replace(/\.(png|jpg)$/, '');
      if (n.startsWith('app-') || n.startsWith('tel-')) phones.push(tel(R, n, a[1], esc(a[1])));
      else { flush(); o.push(`<figure class="figure"><img src="${R}mypc/img/tut/${n}.jpg" alt="${esc(a[1])}" loading="lazy"><figcaption class="small muted">${esc(a[1])}</figcaption></figure>`); }
    }
  }
  flush();
  return o.join('\n');
}
function tutorial(items, rel, reel, pdf, descriere, alt) {
  const R = '../../';
  const titlu = items[0][1];
  const body = `
<section class="sec"><div class="wrap">
  <div class="g2 tut" style="align-items:start">
    <article class="prose" style="max-width:none"><h1>${esc(titlu)}</h1>${tutorialHtml(items, R)}</article>
    <aside class="center" style="position:sticky;top:90px">
      ${video(R, reel, 300)}
      <p class="small muted">Tutorialul pe scurt, în filmuleț.</p>
      <p><a class="btn" href="${R}mypc/ghid/${pdf}">Tutorialul în PDF</a></p>
      <p><a href="${alt[0]}">${alt[1]} →</a></p>
      <p><a class="btn gold" href="${R}mypc/descarcare/index.html">Descarcă My PC</a></p>
    </aside>
  </div>
</div></section>`;
  write(rel, pageShell({ rel, title: `${titlu} — My PC`, description: descriere, body }));
}

// ---------------------------------------------------------------- ghiduri
function ghiduri() {
  pagina('mypc/ghiduri/index.html', 'Ghiduri — My PC', 'Ghiduri My PC: calculatorul la televizor, prezentări la proiector, lucrări lungi verificate de la distanță, siguranța datelor.',
    cap('Ghiduri', 'Ghiduri My PC', 'Pentru fiecare fel de folosire, pașii potriviți.') + `
<section class="sec"><div class="wrap"><div class="g2">
${GHIDURI.map(([slug, cine, titlu, rez]) => `  <div class="box"><div class="eyebrow">${esc(cine)}</div><h3><a href="${slug}/index.html">${esc(titlu)}</a></h3><p>${esc(rez)}</p></div>`).join('\n')}
</div></div></section>`);
  const R3 = '../../../';
  const continut = {
    'calculator-la-televizor': `
      <p>Ai calculatorul legat la televizor (cu un cablu HDMI) ca să vezi filme, YouTube sau poze mari. Doar că tastatura și mouse-ul rămân pe masă, iar tu stai pe canapea. Cu My PC, telefonul devine mouse și tastatură.</p>
      <h2>Ce faci de pe canapea</h2>
      <ul class="feat">
        <li>Pornești filmul sau clipul: o atingere scurtă e un clic, două atingeri rapide un dublu clic.</li>
        <li>Scrii în căutarea YouTube cu tastatura telefonului.</li>
        <li>Pui pe tot ecranul: din „Taste”, tasta F (în YouTube) sau F11 (în browser). Pauză: tasta Spațiu de pe tastatura telefonului.</li>
        <li>Închizi o fereastră: ☰ Comenzi → Scurtături → Alt+F4.</li>
        <li>La final, „Deconectare”. Dacă ai pornit blocarea automată, calculatorul se încuie singur.</li>
      </ul>
      <h2>Sfaturi</h2>
      <ul class="feat">
        <li>Modul „Touchpad” e cel mai comod la televizor: nu trebuie să nimerești exact punctul, miști cursorul ca pe un laptop.</li>
        <li>Pe Wi‑Fi-ul de acasă alege calitatea „mare”; imaginea de pe telefon e doar pentru orientare, filmul îl vezi pe televizor.</li>
        <li>Sunetul rămâne la calculator și la televizor; My PC nu trimite sunet pe telefon.</li>
      </ul>`,
    'prezentari-la-proiector': `
      <p>Laptopul e legat la proiector, iar tu vrei să vorbești din mijlocul sălii, nu de lângă masă. Cu My PC, telefonul devine telecomanda prezentării și, la nevoie, mouse-ul și tastatura laptopului.</p>
      <h2>Înainte de prezentare</h2>
      <ol class="vsteps">
        <li><div>Instalează My PC pe laptop și pe telefon (o singură dată, <a href="${R3}mypc/instalare/index.html">tutorialul de instalare</a>).</div></li>
        <li><div>În sală, telefonul și laptopul trebuie să fie în aceeași rețea Wi‑Fi. Adresa laptopului din rețeaua sălii o vezi pe laptop: clic dreapta pe iconița My PC de lângă ceas → „Date de conectare”. În aplicație, la „Modifică”, o pui la „Adresă acasă”.</div></li>
        <li><div>Fă o probă cu 10 minute înainte: „Conectează”, dai un slide înainte și înapoi.</div></li>
      </ol>
      <h2>În timpul prezentării</h2>
      <ul class="feat">
        <li>Slide-ul următor: o atingere scurtă pe ecran (un clic) sau săgeata dreapta din „Taste”. Înapoi: săgeata stânga.</li>
        <li>Pornești un clip din prezentare: atingi butonul lui. Îl mărești cu două degete ca să-l nimerești ușor.</li>
        <li>Deschizi alt fișier: ☰ Comenzi → Scurtături → Explorer, sau Alt+Tab între ferestre.</li>
        <li>La final: „Deconectare”. Cu blocarea automată pornită, laptopul se încuie singur, chiar dacă rămâne în sală.</li>
      </ul>
      <p class="small muted">Potrivit pentru profesori la ore și conferințe, preoți la cateheze și conferințe în parohie, vorbitori și formatori. Legătura e criptată, deci nimeni din rețeaua sălii nu vede ce faci.</p>`,
    'calculatorul-care-lucreaza-singur': `
      <p>Calculatorul are de lucru ore întregi: descarcă un fișier mare, face o copie de siguranță, randează un video, transcrie înregistrări cu BOBO Transcriere sau mărește poze cu BOBO Foto. Nu trebuie să mergi la el ca să vezi cum merge.</p>
      <h2>Din altă cameră</h2>
      <ul class="feat">
        <li>„Conectează” și vezi direct fereastra programului: progresul, timpul rămas, mesajele.</li>
        <li>Un program s-a blocat? ☰ Comenzi → „Procese (închide aplicații)”: îl găsești în listă și apeși „Închide”.</li>
        <li>Calculatorul s-a „îngreunat”? „Repornește PC-ul”, cu 20 de secunde în care poți anula.</li>
        <li>Ai terminat? „Oprește PC-ul”. Atenție: după oprire, doar cineva de la buton îl mai poate porni.</li>
      </ul>
      <h2>Din oraș</h2>
      <p>Merge și pe date mobile sau pe alt Wi‑Fi, criptat cap‑la‑cap, fără setări în router: trebuie doar să fi legat telefonul o dată cu codul QR. <a href="${R3}mypc/instalare/index.html#partea-6">De oriunde</a>.</p>
      <h2>Ca să nu adoarmă calculatorul</h2>
      <p>Setări Windows → Sistem → Alimentare → Repaus: „Niciodată”. Monitorul poate fi stins; calculatorul trebuie doar să rămână pornit.</p>`,
    'siguranta-datelor': `
      <p>Cele mai multe programe de control de la distanță îți cer un cont și trec prin serverele firmei care le face. My PC nu are cont. Acasă, telefonul vorbește direct cu calculatorul. Plecat, cele două se întâlnesc la punctul de întâlnire BOBO, care doar leagă capetele și trece mai departe date criptate: nu le poate citi și nu le salvează.</p>
      <figure class="figure"><img src="${R3}mypc/img/tut/schema-punct.jpg" alt="Acasă, telefonul vorbește direct cu calculatorul; plecat, se întâlnesc la punctul de întâlnire BOBO, criptat cap-la-cap" loading="lazy"></figure>
      <h2>Ce înseamnă „criptat cap‑la‑cap”</h2>
      <p>La fiecare conectare, telefonul și calculatorul își fac împreună chei noi, pe care le au doar ele. Imaginea, mouse-ul și tastele circulă criptate cu aceste chei. Furnizorul de internet, rețeaua Wi‑Fi din cafenea sau oricine ar asculta pe drum vede doar zgomot. Codul de împerechere nu trece niciodată prin rețea: calculatorul verifică doar că telefonul îl cunoaște.</p>
      <h2>Ce date strângem</h2>
      <p>Niciuna. Nu avem cont, statistici sau reclame. Punctul de întâlnire ține doar un număr aleatoriu al calculatorului, ca să-l găsească telefonul, și două amprente (ale cheii PC-ului și ale codului), din care nu se poate afla nimic. Lista calculatoarelor și codul stau pe telefonul tău (codul, în spațiul protejat al sistemului). Jurnalul conectărilor stă pe calculatorul tău. Detalii: <a href="${R3}mypc/confidentialitate/index.html">politica de confidențialitate</a>.</p>
      <h2>Ce mai te apără</h2>
      <ul class="feat">
        <li>5 coduri greșite blochează adresa respectivă 15 minute.</li>
        <li>Prin punctul de întâlnire se acceptă doar legături criptate, numai cu codul tău. Accesul de oriunde se oprește dintr-un clic pe calculator.</li>
        <li>După prima conectare criptată, aplicația nu mai acceptă acel calculator necriptat: un „calculator” fals dintr-o rețea străină nu primește nimic.</li>
        <li>Blocarea automată încuie calculatorul când pleci.</li>
        <li>Cod nou oricând: clic dreapta pe iconița de lângă ceas → „Cod nou de împerechere”. Telefoanele vechi nu mai pot intra.</li>
        <li>Fișierele publicate au amprentă SHA-256 și dovadă de dată în blockchain: știi sigur că ai exact ce am publicat noi.</li>
      </ul>`,
  };
  for (const [slug, cine, titlu, rez] of GHIDURI) {
    pagina(`mypc/ghiduri/${slug}/index.html`, `${titlu} — My PC`, rez, `
<div class="page-head"><div class="wrap">
  <div class="eyebrow"><a href="../../index.html">My PC</a> › <a href="../index.html">Ghiduri</a> › ${esc(cine)}</div>
  <h1>${esc(titlu)}</h1>
</div></div>
<section class="sec"><div class="wrap"><article class="prose" style="max-width:none">
${continut[slug]}
  <div class="cta" style="margin-top:28px"><a class="btn gold" href="../../descarcare/index.html">Descarcă gratuit</a><a class="btn ghost" href="../../folosire/index.html">Cum se folosește</a></div>
</article></div></section>`);
  }
}

// ---------------------------------------------------------------- întrebări
function intrebari() {
  const rel = 'mypc/intrebari-frecvente/index.html';
  const q = (id, i, r) => `\n    <details id="${id}"><summary>${i}</summary><div class="answer">${r}</div></details>`;
  const body = cap('Întrebări frecvente', 'Întrebări și răspunsuri', `Nu găsești răspunsul? Scrie-ne la <a href="mailto:${EMAIL}?subject=My%20PC">${EMAIL}</a> sau pe <a href="https://wa.me/${WA}" rel="noopener">WhatsApp</a>.`) + `
<section class="sec"><div class="wrap faq">
    <h2>Despre My PC</h2>
    ${q('cost', 'Cât costă?', '<p>Nimic. Aplicația pentru Android și programul pentru Windows sunt gratuite, fără reclame și fără cont.</p>')}
    ${q('iphone', 'Merge pe iPhone?', '<p>Încă nu. Versiunea pentru iPhone e în pregătire. Deocamdată: Android 7.0 sau mai nou.</p>')}
    ${q('mac-linux', 'Merge cu Mac sau Linux?', '<p>Nu. Programul de calculator e pentru Windows 10 și 11.</p>')}
    ${q('telefoane', 'Câte telefoane se pot conecta?', '<p>Unul odată. Un telefon nou îl deconectează pe cel vechi. Poți avea oricâte calculatoare în listă.</p>')}
    ${q('sunet', 'Aud sunetul calculatorului pe telefon?', '<p>Nu. My PC trimite imaginea, nu sunetul. Sunetul rămâne la calculator.</p>')}
    <h2>Siguranța</h2>
    ${q('date', 'Unde ajung datele mele?', '<p>Nicăieri. Nu există cont. Acasă, telefonul vorbește direct cu calculatorul; plecat, trece prin punctul de întâlnire BOBO, care vede doar date criptate, pe care nu le poate citi și nu le salvează. <a href="../confidentialitate/index.html">Politica de confidențialitate</a>.</p>')}
    ${q('criptare', 'Este criptată legătura?', '<p>Da, cap‑la‑cap: chei noi la fiecare conectare (ECDH P‑256), conținut criptat cu ChaCha20 și verificat cu HMAC‑SHA256. Codul de împerechere nu circulă niciodată prin rețea. În colțul ecranului, lacătul arată că legătura e criptată; „⚠ necriptat” înseamnă că programul de pe calculator e vechi și trebuie actualizat.</p>')}
    ${q('cod-dat', 'Am dat codul cuiva din greșeală. Ce fac?', '<p>Pe calculator: clic dreapta pe iconița My PC de lângă ceas → „Cod nou de împerechere”. Telefoanele care știau codul vechi nu mai pot intra.</p>')}
    ${q('vede-cineva', 'Vede cineva din cameră ce fac?', '<p>Da. Lucrezi pe ecranul real: cursorul și ferestrele se mișcă pe monitor. De aceea My PC e pentru calculatoarele tale, nu pentru ale altora fără acordul lor.</p>')}
    ${q('blockchain', 'Ce e dovada din blockchain de la descărcare?', '<p>Un fișier .ots (OpenTimestamps) care arată că exact acel fișier exista la data publicării, ancorat în blockchain-ul Bitcoin. Îl verifici gratuit pe opentimestamps.org. Pe internet a ajuns doar amprenta fișierului.</p>')}
    <h2>Conectarea</h2>
    ${q('nu-raspunde', 'Scrie „Calculatorul nu răspunde”. Ce fac?', '<p>Verifică: calculatorul e pornit, nu doarme și are internet. Dacă ești plecat de acasă, telefonul trebuie să fi fost legat o dată cu codul QR (sub numele calculatorului apare „🌍 de oriunde”). Dacă l-ai adăugat de mână, scanează codul QR din „Date de conectare”.</p>')}
    ${q('afara', 'Merge din afara casei?', '<p>Da, de oriunde: pe date mobile (orice cartelă, și eSIM) sau pe alt Wi‑Fi, fără setări în router. Legi telefonul o dată cu codul QR de pe calculator și gata. <a href="../instalare/index.html#partea-6">Cum merge</a>.</p>')}
    ${q('cgnat', 'Furnizorul meu folosește CGNAT. Merge din afară?', '<p>Da. Calculatorul ține el legătura spre punctul de întâlnire BOBO, deci nu contează dacă internetul de acasă are o adresă publică sau nu.</p>')}
    ${q('monitor', 'Pot stinge monitorul?', '<p>Da. Calculatorul trebuie doar să rămână pornit și să nu intre în repaus (Setări Windows → Sistem → Alimentare → Repaus: Niciodată).</p>')}
    ${q('blocat', 'Calculatorul s-a blocat singur și nu-l mai văd. De ce?', '<p>Ai pornit blocarea automată: la deconectare, Windows trece la ecranul de blocare, iar ecranul de parolă nu se transmite. Cineva trebuie să-l deblocheze de la tastatură. Blocarea automată o oprești din „Modifică”.</p>')}
    ${q('parola', 'Calculatorul blocat îmi cere o parolă pe care n-o știu. Ce fac?', '<p>Repornește calculatorul: dacă Windows intră singur în cont la pornire, intră din nou fără parolă. Apoi instalează programul de PC 1.1.1: pe un asemenea calculator nu mai blochează niciodată. Uneori parola contului e goală și ajunge să apeși Enter.</p>')}
    <h2>Instalarea</h2>
    ${q('smartscreen', 'Windows spune „Windows a protejat computerul”. E periculos?', '<p>Nu. Apare la programele noi, încă nesemnate cu un certificat de firmă. „Mai multe informații” → „Rulați oricum”. Dacă vrei să fii sigur, verifică întâi codul SHA-256 de pe pagina de descărcare.</p>')}
    ${q('actualizare', 'Cum actualizez?', '<p>Instalezi versiunea nouă peste cea veche, pe calculator și pe telefon. Codul de împerechere și lista calculatoarelor rămân.</p>')}
    ${q('dezinstalare', 'Cum dezinstalez?', '<p>Pe calculator: Dezinstaleaza.cmd din folderul extras (șterge programul, setările, jurnalul și, dacă ai folosit accesul direct prin router, regula din router). Pe telefon: ții apăsat pe iconiță → Dezinstalare.</p>')}
</div></section>`;
  pagina(rel, 'Întrebări frecvente — My PC', 'Răspunsuri despre My PC: cost, iPhone, siguranță și criptare, date personale, conectare de oriunde, CGNAT, instalare și actualizare.', body);
}

// ---------------------------------------------------------------- confidențialitate
function confidentialitate() {
  const rel = 'mypc/confidentialitate/index.html';
  let md = fs.readFileSync(path.join(SRC, 'docs/my-pc/POLITICA-CONFIDENTIALITATE-MY-PC.md'), 'utf8');
  const m = /^#\s+(.+)$/m.exec(md); md = md.replace(m[0], '');
  const body = `<section class="sec"><div class="wrap"><article class="prose"><h1>${esc(m[1])}</h1>${markdown(md)}</article></div></section>`;
  write(rel, pageShell({ rel, title: 'Politica de confidențialitate — My PC', description: 'My PC nu colectează date: fără cont, legătură criptată cap-la-cap între telefonul și calculatorul tău, acasă și de oriunde.', body }));
}

// Pagina din codul QR al PC-ului: datele de legare stau dupa „#” (nu ajung la server). Daca Android n-a deschis direct
// aplicatia, pagina o deschide cu un buton (mypc://leaga?d=...), iar fara aplicatie arata unde se descarca.
function leaga() {
  const rel = 'mypc/leaga/index.html', R = '../../';
  const body = `<section class="sec"><div class="wrap" style="max-width:640px;text-align:center">
  <h1>Leagă telefonul de calculator</h1>
  <p id="lg-stare" class="muted">Se deschide aplicația My PC…</p>
  <div class="actions" style="justify-content:center"><a class="btn green" id="lg-deschide" href="#">Deschide în My PC</a></div>
  <p class="small muted">Nu ai încă aplicația? <a href="${R}mypc/descarcare/index.html">Descarc-o de aici</a> (gratuit), instaleaz-o, apoi scanează din nou codul QR de pe calculator.</p>
  <p class="small muted">Datele de legare rămân pe telefonul tău: partea de după „#” din adresă nu este trimisă niciodată site-ului.</p>
</div></section>
<script>
(function () {
  var d = location.hash.replace(/^#/, '');
  var a = document.getElementById('lg-deschide'), st = document.getElementById('lg-stare');
  if (!/^v1\\.[a-z2-7-]+\\.[A-Za-z0-9-]+\\.[0-9.-]+\\.\\d+\\./.test(d)) { st.textContent = 'Legătura nu e completă. Pe calculator: iconița My PC de lângă ceas → „Date de conectare”, apoi scanează codul QR.'; a.style.display = 'none'; return; }
  var url = 'mypc://leaga?d=' + encodeURIComponent(d);
  a.href = url;
  setTimeout(function () { location.href = url; }, 300);
  setTimeout(function () { st.textContent = 'Dacă aplicația nu s-a deschis singură, apasă butonul de mai jos.'; }, 2500);
})();
</script>`;
  write(rel, pageShell({ rel, title: 'Leagă telefonul de calculator — My PC', description: 'Deschide aplicația My PC cu datele din codul QR al calculatorului.', body }));
}

acasa();
functii();
descarcare();
tutorial(tut.instalare, 'mypc/instalare/index.html', '1-instalare', 'My-PC-Tutorial-instalare.pdf',
  'Cum instalezi My PC pas cu pas: programul pe calculator, aplicația pe telefon, prima conectare cu codul QR, accesul de oriunde.',
  ['../folosire/index.html', 'Mai departe: cum se folosește']);
tutorial(tut.utilizare, 'mypc/folosire/index.html', '2-utilizare', 'My-PC-Tutorial-utilizare.pdf',
  'Cum folosești My PC: gesturi, tastatură, meniul de comenzi, procese, repornire și blocarea automată.',
  ['../instalare/index.html', 'Înapoi la instalare']);
ghiduri();
intrebari();
confidentialitate();
leaga();
