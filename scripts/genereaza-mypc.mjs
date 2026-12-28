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

const ARE_SURSE = fs.existsSync(path.join(SRC, 'docs/my-pc/tutorial/continut.py'));
const tut = !ARE_SURSE ? {} : JSON.parse(execFileSync('python', ['-I', '-c',
  'import json,sys; sys.path.insert(0, sys.argv[1]); from continut import INSTALARE, UTILIZARE; print(json.dumps({"instalare": INSTALARE, "utilizare": UTILIZARE}))',
  path.join(SRC, 'docs/my-pc/tutorial')], { encoding: 'utf8' }));

function write(rel, html) {
  const f = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, html);
  console.log('scris', rel);
}
// Fără sursele proiectului (altă mașină), pagina publicată rămâne cum e; se schimbă doar titlul și descrierea din <head>.
function pastreaza(rel, title, description) {
  const f = path.join(ROOT, rel);
  const pune = (h, re, v) => h.replace(re, (_, a, b) => a + esc(v) + b);
  let h = fs.readFileSync(f, 'utf8');
  h = pune(h, /(<title>)[^<]*(<\/title>)/, title);
  h = pune(h, /(<meta property="og:title" content=")[^"]*(")/, title);
  h = pune(h, /(<meta name="description" content=")[^"]*(")/, description);
  h = pune(h, /(<meta property="og:description" content=")[^"]*(")/, description);
  fs.writeFileSync(f, h);
  console.log('păstrat (sursa lipsește)', rel);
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
    'Calculatorul e legat la televizor, tu stai pe canapea. Pornești filmul, dai pe tot ecranul, scrii în căutare, totul de pe telefon.',
    'PC la televizor, comandat de pe telefon',
    'Ai calculatorul legat prin HDMI la televizor? Cum pornești un film, cauți pe YouTube și pui pe tot ecranul din canapea, cu telefonul ca telecomandă.'],
  ['prezentari-la-proiector', 'Profesori, preoți, vorbitori', 'Prezentări la proiector: dai slide-urile de pe telefon',
    'Laptopul e la proiector, tu ești în mijlocul sălii. Dai slide-urile, pornești un clip, deschizi alt fișier, fără să te întorci la masă.',
    'Schimbă slide-urile de pe telefon',
    'Cum folosești telefonul ca telecomandă pentru prezentare: pregătirea în sală, slide înainte și înapoi, clipuri, alte fișiere. Pentru laptop cu Windows.'],
  ['calculatorul-care-lucreaza-singur', 'Lucrări lungi', 'Calculatorul care lucrează singur: verifici din altă cameră sau din oraș',
    'Descărcări mari, randări, transcrieri peste noapte: vezi cum merg, închizi ce s-a blocat, repornești, fără să mergi până la calculator.',
    'Verifică PC-ul de la distanță, de pe telefon',
    'Descărcări, randări sau copii de siguranță care durează ore: cum vezi progresul de pe telefon, închizi un program blocat și ții calculatorul treaz.'],
  ['siguranta-datelor', 'Cine ține la datele lui', 'De ce nimeni nu-ți poate vedea ecranul: datele tale rămân la tine',
    'Fără cont, criptat cap‑la‑cap între telefon și calculator, acasă și de oriunde. Ce înseamnă asta, pe înțelesul tuturor.',
    'Control PC de la distanță, în siguranță',
    'Ce înseamnă criptat cap-la-cap, cine poate intra pe calculatorul tău și ce date se strâng. Cum funcționează My PC fără cont și fără server la mijloc.'],
  ['telefonul-ca-mouse-si-tastatura', 'Fără mouse la îndemână', 'Cum folosești telefonul ca mouse și tastatură pentru calculator',
    'Ce instalezi, ce gest face clic dreapta sau derulare, cum scrii și cum apeși Ctrl, Alt sau F5 de pe telefon.',
    'Telefonul ca mouse și tastatură pentru PC',
    'Cum folosești telefonul Android ca mouse și tastatură pentru un calculator cu Windows: legarea cu cod QR, gesturile, tastele speciale și scurtăturile.'],
  ['cum-opresti-calculatorul-de-pe-telefon', 'De la distanță', 'Cum oprești sau repornești calculatorul de pe telefon',
    'Oprirea și repornirea de pe telefon, oprirea programată din Windows și ce verifici înainte, ca să nu pierzi ce ai lucrat.',
    'Cum oprești calculatorul de pe telefon',
    'Ai lăsat calculatorul pornit? Cum îl oprești sau îl repornești de pe telefon, cum anulezi și cum programezi oprirea din Windows cu comanda shutdown.'],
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
      <div class="box">${ico('scut')}<h3>De oriunde, fără router</h3><p>Acasă, telefonul vorbește direct cu calculatorul. Plecat, tot direct, prin internet, criptat: fără server la mijloc. Nu există cont.</p></div>
      <div class="box">${ico('lacat')}<h3>Criptat cap‑la‑cap</h3><p>Imaginea, mouse-ul și tastele circulă criptat, cu chei noi la fiecare conectare. Codul de împerechere nu trece niciodată prin rețea.</p></div>
      <div class="box">${ico('putere')}<h3>Se blochează când pleci</h3><p>Cu un comutator, calculatorul trece singur la ecranul de blocare Windows în clipa în care te deconectezi de pe telefon.</p></div>
      <div class="box">${ico('cursor')}<h3>Touchpad și tastatură</h3><p>Clic, dublu clic, clic dreapta, tragere, derulare, tastatura telefonului și tastele speciale: Ctrl, Alt, Win, F1–F12.</p></div>
      <div class="box">${ico('lista')}<h3>Task Manager și procese</h3><p>Vezi programele pornite și îl închizi pe cel blocat. Repornești sau oprești calculatorul, cu 20 de secunde în care te poți răzgândi. Salvează întâi ce ai deschis.</p></div>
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
          <li><div><strong>Pe calculator</strong> instalezi programul mic My PC Host (sub 200 KB). Lângă ceas apare iconița mov.</div></li>
          <li><div><strong>Pe telefon</strong> instalezi aplicația, apoi scanezi codul QR de pe calculator (clic dreapta pe iconița mov → „Date de conectare”). Totul se completează singur.</div></li>
          <li><div>Apeși <strong>„Salvează”</strong>, apoi <strong>„Conectează”</strong>. Ecranul calculatorului e pe telefon.</div></li>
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
          <tr><td>De unde se acceptă legături</td><td>Din rețeaua casei și, direct prin internet, de oriunde, numai criptat și numai cu codul tău. Accesul de oriunde se oprește dintr-un clic pe calculator.</td></tr>
          <tr><td>Blocare automată</td><td>Când te deconectezi, calculatorul trece la ecranul de blocare Windows. Dacă legătura cade singură, după un minut.</td></tr>
          <tr><td>Date colectate de BOBO</td><td class="yes">Niciuna. Fără cont, fără statistici, fără server BOBO prin care să treacă legătura. <a href="confidentialitate/index.html">Politica de confidențialitate</a></td></tr>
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
  pagina(rel, 'Controlează calculatorul de pe telefon, gratuit | My PC', 'Vezi și controlezi calculatorul cu Windows de pe telefonul Android: mouse, tastatură, programe, repornire. De acasă sau de oriunde, criptat, fără cont.', body);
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
    <p class="small muted">Telefonul și calculatorul se găsesc singure și se leagă direct: nu umbli în router, nu ai nevoie de adresa casei și nu activezi nimic când ești plecat. Unele rețele foarte închise (firmă, hotel, școală) opresc legăturile directe; aplicația îți spune și treci pe date mobile. <a href="${R}mypc/instalare/index.html#partea-6">Cum merge</a>.</p>`, 'schema-punct', 'Acasă, telefonul vorbește direct cu calculatorul; plecat, tot direct, prin internet, criptat cap-la-cap', true, true) +
  sec('siguranta', 'Siguranța, fără compromisuri', `
    <ul class="feat">
      <li>Criptare cap‑la‑cap: ECDH P‑256 pentru chei noi la fiecare conectare, ChaCha20 pentru conținut, HMAC‑SHA256 pentru verificare. Un mesaj repetat, stricat sau sărit închide legătura.</li>
      <li>Codul de împerechere (20 de caractere) nu trece prin rețea. După 5 coduri greșite, adresa e blocată 15 minute.</li>
      <li>Legăturile necriptate sunt refuzate de amândouă, și în rețeaua casei. Un „calculator” fals dintr-o rețea străină nu primește nimic.</li>
      <li>Fără cont, fără statistici. Programul de calculator are sub 200 KB și nu instalează nimic altceva.</li>
      <li>Fișierele publicate au amprentă SHA-256 și dovadă de dată OpenTimestamps (blockchain Bitcoin).</li>
    </ul>`, 'app-adauga', 'Ecranul de adăugare a unui calculator, cu cele două adrese') + `
<section class="sec alt"><div class="wrap center">
  <h2>Gratuit, pentru Android și Windows</h2>
  <div class="cta" style="justify-content:center;margin-top:18px"><a class="btn gold" href="../descarcare/index.html">Descarcă</a><a class="btn ghost" href="../instalare/index.html">Cum se instalează</a></div>
</div></section>`;
  pagina(rel, 'Ecranul PC-ului pe telefon, mouse, taste: funcții | My PC', 'Ce poți face de pe telefon: vezi ecranul calculatorului, miști mouse-ul, scrii, mărești până la 10×, închizi programe blocate, repornești și blochezi PC-ul.', body);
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
        <p class="muted" style="margin:0">Windows 10 sau 11 · program sub 200 KB, fără alte instalări</p>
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
          <li><div><strong>Pe calculator:</strong> dezarhivezi ${cfg.windows.fisier} („Extragere totală”), dublu-clic pe <strong>Instaleaza.cmd</strong>, „Da”. Lângă ceas apare o iconiță mov: clic dreapta pe ea → „Date de conectare” și vezi un cod QR.</div></li>
          <li><div><strong>Pe telefon:</strong> deschizi ${cfg.android.fisier} și apeși „Instalați”.</div></li>
          <li><div>Scanezi codul QR cu camera telefonului și atingi legătura care apare. În My PC apeși „Salvează”, apoi „Conectează”.</div></li>
        </ol>
        <div class="cta" style="margin-top:18px"><a class="btn" href="../instalare/index.html">Tutorialul de instalare →</a></div>
      </div>
      <div>
        <h2>De ce ai nevoie</h2>
        <ul class="feat">
          <li>Un calculator cu Windows 10 sau 11, pornit.</li>
          <li>Un telefon cu Android 7.0 sau mai nou. iPhone: în pregătire.</li>
          <li>La prima legare: telefonul lângă calculator, ca să scanezi codul QR de pe ecran.</li>
          <li>Calculatorul pornit și conectat la internet, fără setări în router. Cât „Ține calculatorul treaz” este bifat în meniul iconiței mov, nu intră singur în repaus.</li>
          <li>Contul Windows pe care îl folosești zi de zi să fie de administrator. Dacă la instalare tastezi parola altui cont, programul se leagă de acel cont.</li>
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
  pagina(rel, 'Descarcă aplicația de control PC de pe Android | My PC', 'Descarcă gratuit My PC: aplicația pentru telefon cu Android 7 sau mai nou și programul pentru Windows 10 sau 11. Fără cont și fără reclame, cu SHA-256.', body);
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
function tutorial(items, rel, reel, pdf, title, descriere, alt) {
  if (!items) return pastreaza(rel, title, descriere);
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
  write(rel, pageShell({ rel, title, description: descriere, body }));
}

// ---------------------------------------------------------------- ghiduri
function ghiduri() {
  pagina('mypc/ghiduri/index.html', 'Ghiduri: PC controlat de pe telefon, pas cu pas | My PC', 'Ghiduri gratuite: telefonul ca mouse și tastatură, cum oprești calculatorul de pe telefon, PC la televizor, prezentări la proiector, siguranța datelor.',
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
        <li>Pui pe tot ecranul: tasta F de pe tastatura telefonului (în YouTube) sau F11 din „Taste” (în browser). Pauză: tasta Spațiu de pe tastatura telefonului.</li>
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
        <li><div>În sală, laptopul și telefonul au nevoie de internet, dar nu neapărat de aceeași rețea: laptopul poate fi pe Wi‑Fi-ul sălii, iar telefonul pe date mobile. Dacă în sală nu există internet, le pui pe amândouă în aceeași rețea Wi‑Fi (de exemplu hotspotul altui telefon) și scanezi din nou codul QR de pe laptop, ca să afle adresa nouă.</div></li>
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
        <li>Calculatorul s-a „îngreunat”? „Repornește PC-ul”, cu 20 de secunde în care poți anula. Programele se închid cu forța: salvează întâi ce ai deschis.</li>
        <li>Ai terminat? „Oprește PC-ul”. Atenție: după oprire, doar cineva de la buton îl mai poate porni.</li>
      </ul>
      <h2>Din oraș</h2>
      <p>Merge și pe date mobile sau pe alt Wi‑Fi, criptat cap‑la‑cap, fără setări în router. <a href="${R3}mypc/instalare/index.html#partea-6">De oriunde</a>.</p>
      <h2>Ca să nu adoarmă calculatorul</h2>
      <p>Cât „Ține calculatorul treaz” este bifat în meniul iconiței mov, nu intră singur în repaus. Un laptop poate adormi totuși când închizi capacul sau când merge pe baterie: ține-l la priză, cu capacul deschis. Monitorul poate fi stins.</p>`,
    'siguranta-datelor': `
      <p>Cele mai multe programe de control de la distanță îți cer un cont și trec prin serverele firmei care le face. My PC nu are cont. Acasă, telefonul vorbește direct cu calculatorul. Plecat, cele două se leagă tot direct, prin internet, criptat. Ca să se găsească, își lasă adresa, criptată, în agenda publică a programelor BitTorrent (DHT); doar telefonul tău, care are codul, o poate citi. My PC nu descarcă și nu distribuie fișiere.</p>
      <figure class="figure"><img src="${R3}mypc/img/tut/schema-punct.jpg" alt="Acasă, telefonul vorbește direct cu calculatorul; plecat, tot direct, prin internet, criptat cap-la-cap" loading="lazy"></figure>
      <h2>Ce înseamnă „criptat cap‑la‑cap”</h2>
      <p>La fiecare conectare, telefonul și calculatorul își fac împreună chei noi, pe care le au doar ele. Imaginea, mouse-ul și tastele circulă criptate cu aceste chei. Furnizorul de internet, rețeaua Wi‑Fi din cafenea sau oricine ar asculta pe drum vede doar zgomot. Codul de împerechere nu trece niciodată prin rețea: calculatorul verifică doar că telefonul îl cunoaște.</p>
      <h2>Ce date strângem</h2>
      <p>Prin aplicație, niciuna. Nu avem cont, statistici sau reclame. Nu avem nici server prin care să treacă legătura. Lista calculatoarelor și codul stau pe telefonul tău (codul, în spațiul protejat al sistemului). Jurnalul conectărilor stă pe calculatorul tău. Detalii: <a href="${R3}mypc/confidentialitate/index.html">politica de confidențialitate</a>.</p>
      <h2>Ce mai te apără</h2>
      <ul class="feat">
        <li>5 coduri greșite blochează adresa respectivă 15 minute.</li>
        <li>Se acceptă doar legături criptate, de oriunde ar veni, numai cu codul tău. Accesul de oriunde se oprește dintr-un clic pe calculator.</li>
        <li>Nici aplicația nu acceptă o legătură necriptată: un „calculator” fals dintr-o rețea străină nu primește nimic.</li>
        <li>Blocarea automată încuie calculatorul când pleci.</li>
        <li>Cod nou oricând: clic dreapta pe iconița de lângă ceas → „Cod nou de împerechere”. Telefoanele vechi nu mai pot intra.</li>
        <li>Fișierele publicate au amprentă SHA-256 și dovadă de dată în blockchain: știi sigur că ai exact ce am publicat noi.</li>
      </ul>`,
    'telefonul-ca-mouse-si-tastatura': `
      <p>Stai departe de calculator, mouse-ul a rămas fără baterie sau vrei să scrii de pe canapea. Un telefon cu Android poate ține locul mouse-ului și al tastaturii pentru un calculator cu Windows. Ai nevoie de o aplicație pe telefon și de un program pe calculator, care primește comenzile.</p>
      <h2>Ce pregătești</h2>
      <ul class="feat">
        <li>Un calculator cu Windows 10 sau 11, pornit, cu cineva intrat în contul Windows.</li>
        <li>Un telefon cu Android 7.0 sau mai nou. My PC nu merge deocamdată pe iPhone.</li>
        <li>Un mouse sau o tastatură care încă merge, pentru instalare. Fă legătura din timp, nu în ziua în care mouse-ul s-a stricat.</li>
      </ul>
      <h2>Cum legi telefonul de calculator</h2>
      <ol class="vsteps">
        <li><div>Pe calculator instalezi programul My PC Host, pe telefon aplicația My PC. Ambele sunt gratuite, iar pașii sunt în <a href="${R3}mypc/instalare/index.html">tutorialul de instalare</a>.</div></li>
        <li><div>Pe calculator: clic dreapta pe iconița mov de lângă ceas → „Date de conectare”. Apare un cod QR.</div></li>
        <li><div>Pe telefon: scanezi codul cu camera, atingi legătura, apoi „Salvează” și „Conectează”.</div></li>
      </ol>
      <p>Scanarea se face o singură dată. Data viitoare apeși doar „Conectează”. Vezi și ecranul calculatorului pe telefon, deci nu trebuie să ghicești unde e cursorul.</p>
      <h2>Telefonul ca mouse: ce face fiecare gest</h2>
      <div class="table-wrap"><table class="cmp">
        <thead><tr><th>Pe telefon</th><th>Pe calculator</th></tr></thead>
        <tbody>
          <tr><td>Plimbi un deget</td><td>Miști cursorul, ca pe touchpad-ul unui laptop</td></tr>
          <tr><td>Atingere scurtă</td><td>Clic</td></tr>
          <tr><td>Două atingeri rapide</td><td>Dublu clic</td></tr>
          <tr><td>Apăsare lungă sau atingere cu două degete</td><td>Clic dreapta</td></tr>
          <tr><td>Atingere, apoi imediat atingi și tragi</td><td>Muți o fereastră, un fișier sau selectezi text</td></tr>
          <tr><td>Trei degete sus sau jos</td><td>Derulezi pagina</td></tr>
          <tr><td>Depărtezi două degete</td><td>Mărești imaginea pe telefon, până la 10×</td></tr>
        </tbody>
      </table></div>
      <p>Din bara de jos schimbi între „Touchpad” și „Atingere”. În modul touchpad miști cursorul. În modul atingere, clicul cade exact unde pui degetul. Pentru butoane mici, mărește întâi imaginea.</p>
      <h2>Telefonul ca tastatură</h2>
      <ul class="feat">
        <li><strong>Text:</strong> dai clic în câmpul în care vrei să scrii, apoi apeși butonul cu tastatura. Ce scrii pe telefon apare pe calculator.</li>
        <li><strong>Taste speciale:</strong> butonul „Taste” are Esc, Tab, Ctrl, Alt, Shift, Win, săgeți și F1–F12.</li>
        <li><strong>Combinații:</strong> Ctrl, Alt, Shift și Win rămân apăsate până la tasta următoare. Pentru Alt+Tab apeși Alt, apoi Tab.</li>
        <li><strong>Scurtături gata făcute:</strong> în ☰ Comenzi găsești Copiază, Lipește, Anulează, Salvează, Desktop, Explorer și altele.</li>
      </ul>
      <div class="phones" style="margin:18px 0">${tel(R3, 'app-control', 'Ecranul calculatorului pe telefon, cu tastatura, tastele speciale și modul Touchpad în bara de jos', 'Tastatură, Taste, Touchpad, lupă și Comenzi')}${tel(R3, 'app-meniu', 'Meniul Comenzi cu scurtături de tastatură', 'Scurtăturile din Comenzi')}</div>
      <h2>Ce nu poate face</h2>
      <ul class="feat">
        <li>Ecranul de parolă Windows nu se transmite pe telefon. Un calculator blocat se deschide de la tastatura lui.</li>
        <li>Sunetul rămâne la calculator.</li>
        <li>Se conectează un singur telefon odată. Al doilea îl deconectează pe primul.</li>
      </ul>
      <h2>Dacă se mișcă greu sau nu se leagă</h2>
      <p>La semnal slab, alege calitatea „mică” sau „medie” din ☰ Comenzi. Dacă scrie „Calculatorul nu răspunde”, verifică să fie pornit, să aibă internet și să nu fie în repaus. Unele rețele de firmă, hotel sau școală opresc legătura directă de la distanță; atunci treci telefonul pe date mobile.</p>
      <h2>Ține codul pentru tine</h2>
      <p>Codul QR e cheia calculatorului: cine îl scanează poate intra. Nu-l fotografia și nu-l trimite. Dacă l-a văzut cineva, alege „Cod nou de împerechere” din meniul iconiței mov. Folosește telefonul așa doar pe calculatoarele tale sau pe cele pentru care ai acordul proprietarului.</p>
      <p>Mai departe: <a href="../calculator-la-televizor/index.html">calculatorul la televizor</a>, <a href="../prezentari-la-proiector/index.html">prezentări la proiector</a>.</p>`,
    'cum-opresti-calculatorul-de-pe-telefon': `
      <p>Ai plecat și calculatorul a rămas pornit. Sau ești deja în pat și o descărcare tocmai s-a terminat. Îl poți opri de pe telefon, cu o aplicație instalată dinainte. Dacă știi de la început la ce oră trebuie să se oprească, ajunge o comandă din Windows.</p>
      <h2>Oprești calculatorul de pe telefon, cu My PC</h2>
      <p>My PC e gratuit și merge cu Windows 10 sau 11 și cu un telefon Android. Trebuie <a href="${R3}mypc/instalare/index.html">instalat și legat o dată</a>, cât ești lângă calculator. Apoi:</p>
      <ol class="vsteps">
        <li><div>Deschizi My PC și apeși „Conectează”. Vezi ecranul calculatorului.</div></li>
        <li><div>Salvezi documentele deschise (la oprire, programele se închid cu forța și ce nu e salvat se pierde) și te uiți dacă mai lucrează ceva: o copiere, o actualizare, o descărcare.</div></li>
        <li><div>Apeși ☰ Comenzi → „Oprește PC-ul” sau „Repornește PC-ul”.</div></li>
        <li><div>Ai 20 de secunde să te răzgândești: „Anulează repornirea/oprirea”.</div></li>
      </ol>
      <div class="phones" style="margin:18px 0">${tel(R3, 'app-meniu', 'Meniul Comenzi din My PC, cu Repornește PC-ul, Oprește PC-ul și Anulează repornirea/oprirea', 'Oprirea, repornirea și anularea')}</div>
      <p>Merge din altă cameră, pe Wi‑Fi, dar și din oraș, pe date mobile, fără setări în router. Calculatorul trebuie să fie pornit, cu internet, și cineva să fie intrat în contul Windows.</p>
      <h2>Oprire, repornire sau blocare?</h2>
      <div class="table-wrap"><table class="cmp">
        <thead><tr><th>Alegi</th><th>Când</th><th>Mai intri de pe telefon după?</th></tr></thead>
        <tbody>
          <tr><td>Oprește PC-ul</td><td>Nu mai ai nevoie de el</td><td>Nu, până îl pornește cineva de la buton</td></tr>
          <tr><td>Repornește PC-ul</td><td>S-a îngreunat sau un program cere repornire</td><td>Doar dacă Windows intră singur în cont, fără parolă</td></tr>
          <tr><td>Blochează PC-ul</td><td>Vrei să meargă mai departe, dar să nu umble nimeni</td><td>Nu, până îl deblochează cineva de la tastatură. Dacă Windows intră singur în cont, fără parolă, My PC nu îl blochează</td></tr>
        </tbody>
      </table></div>
      <p>Dacă s-a blocat un singur program, nu e nevoie să oprești tot. Din ☰ Comenzi → „Procese (închide aplicații)” îl găsești și apeși „Închide”. Ce nu era salvat în el se poate pierde.</p>
      <h2>Fără telefon: programezi oprirea din Windows</h2>
      <p>Pe calculator, deschizi Start, scrii <code>cmd</code> și apeși Enter. În fereastra apărută scrii una dintre comenzi:</p>
      <div class="table-wrap"><table class="cmp">
        <thead><tr><th>Comanda</th><th>Ce face</th></tr></thead>
        <tbody>
          <tr><td><code>shutdown /s /t 3600</code></td><td>Oprește calculatorul peste o oră (3600 de secunde)</td></tr>
          <tr><td><code>shutdown /r /t 600</code></td><td>Îl repornește peste 10 minute</td></tr>
          <tr><td><code>shutdown /a</code></td><td>Anulează oprirea programată, cât timp nu s-a scurs timpul</td></tr>
        </tbody>
      </table></div>
      <p><strong>Atenție:</strong> când pui un timp mai mare decât 0, Windows închide forțat programele deschise la final, fără să te întrebe. Salvează tot înainte. Pentru orice alt interval, înmulțești minutele cu 60: două ore înseamnă 7200.</p>
      <p class="small muted">Sursa comenzilor: <a href="https://github.com/MicrosoftDocs/windowsserverdocs/blob/main/WindowsServerDocs/administration/windows-commands/shutdown.md" rel="noopener">documentația Microsoft pentru shutdown</a>, versiunea din 1 mai 2025, citită la 25 decembrie 2026.</p>
      <h2>Îl poți și porni de pe telefon?</h2>
      <p>Cu My PC, nu. După oprire, programul de pe calculator nu mai rulează și nu are cine să primească comanda. Nici din repaus nu răspunde. Dacă știi că mai ai nevoie de calculator în ziua aceea, lasă-l pornit și stinge doar monitorul. Cât „Ține calculatorul treaz” este bifat în meniul iconiței mov, nu intră singur în repaus.</p>
      <h2>Înainte să apeși „Oprește”</h2>
      <ul class="feat">
        <li>Mai folosește cineva calculatorul? Oprirea îl prinde în mijlocul lucrului.</li>
        <li>Instalează Windows actualizări? Lasă-l să termine.</li>
        <li>Ai o copie de siguranță sau o randare în curs? Vezi <a href="../calculatorul-care-lucreaza-singur/index.html">cum urmărești o lucrare lungă de la distanță</a>.</li>
      </ul>
      <p>Oprește de la distanță doar calculatoarele tale sau pe cele pentru care ai acordul proprietarului.</p>`,
  };
  for (const [slug, cine, titlu, , scurt, descriere] of GHIDURI) {
    pagina(`mypc/ghiduri/${slug}/index.html`, `${scurt} | My PC`, descriere, `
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
    ${q('date', 'Unde ajung datele mele?', '<p>La noi, nicăieri. Nu există cont. Acasă, telefonul vorbește direct cu calculatorul; plecat, vorbește tot direct cu el, prin internet, criptat. <a href="../confidentialitate/index.html">Politica de confidențialitate</a>.</p>')}
    ${q('criptare', 'Este criptată legătura?', '<p>Da, cap‑la‑cap: chei noi la fiecare conectare (ECDH P‑256), conținut criptat cu ChaCha20 și verificat cu HMAC‑SHA256. Codul de împerechere nu circulă niciodată prin rețea. O legătură necriptată este refuzată, și în rețeaua casei. Dacă aplicația de pe telefon este mai veche de 1.1.0, actualizeaz-o.</p>')}
    ${q('cod-dat', 'Am dat codul cuiva din greșeală. Ce fac?', '<p>Pe calculator: clic dreapta pe iconița My PC de lângă ceas → „Cod nou de împerechere”. Telefoanele care știau codul vechi nu mai pot intra.</p>')}
    ${q('vede-cineva', 'Vede cineva din cameră ce fac?', '<p>Da. Lucrezi pe ecranul real: cursorul și ferestrele se mișcă pe monitor. De aceea My PC e pentru calculatoarele tale, nu pentru ale altora fără acordul lor.</p>')}
    ${q('blockchain', 'Ce e dovada din blockchain de la descărcare?', '<p>Un fișier .ots (OpenTimestamps) care arată că exact acel fișier exista la data publicării, ancorat în blockchain-ul Bitcoin. Îl verifici gratuit pe opentimestamps.org. Pe internet a ajuns doar amprenta fișierului.</p>')}
    <h2>Conectarea</h2>
    ${q('nu-raspunde', 'Scrie „Calculatorul nu răspunde”. Ce fac?', '<p>Verifică: calculatorul e pornit, nu doarme și are internet. Cineva trebuie să fie intrat în contul Windows, iar în meniul iconiței mov „Acces de oriunde” trebuie să fie bifat. Pentru legătura de oriunde, și telefonul, și calculatorul au nevoie de versiunea 1.3.0 sau mai nouă.</p>')}
    ${q('afara', 'Merge din afara casei?', '<p>Da, de oriunde: pe date mobile (orice cartelă, și eSIM) sau pe alt Wi‑Fi, fără setări în router. Legi telefonul o dată cu codul QR de pe calculator și gata. <a href="../instalare/index.html#partea-6">Cum merge</a>.</p>')}
    ${q('cgnat', 'Furnizorul meu folosește CGNAT. Merge din afară?', '<p>De obicei, da. Telefonul și calculatorul își trimit pachete unul altuia în același timp, iar routerele lasă legătura să treacă. Dacă ambele rețele sunt foarte închise, legătura directă poate să nu reușească; aplicația îți spune și încerci din altă rețea.</p>')}
    ${q('monitor', 'Pot stinge monitorul?', '<p>Da. Calculatorul trebuie doar să rămână pornit. Cât „Ține calculatorul treaz” este bifat în meniul iconiței mov, nu intră singur în repaus; un laptop cu capacul închis sau pe baterie poate intra totuși.</p>')}
    ${q('treaz', 'De ce nu mai intră calculatorul în repaus?', '<p>My PC Host îl ține treaz, altfel nu l-ai mai găsi de pe telefon. Consumă deci curent și când nu lucrezi la el. Dacă nu vrei asta: clic dreapta pe iconița mov și debifezi „Ține calculatorul treaz”. Cât doarme, calculatorul nu răspunde. Dacă ai închis programul cu „Ieșire”, îl pornești la loc din meniul Start: „My PC Host”.</p>')}
    ${q('blocat', 'Calculatorul s-a blocat singur și nu-l mai văd. De ce?', '<p>Ai pornit blocarea automată: la deconectare, Windows trece la ecranul de blocare, iar ecranul de parolă nu se transmite. Cineva trebuie să-l deblocheze de la tastatură. Blocarea automată o oprești din „Modifică”.</p>')}
    ${q('parola', 'Calculatorul blocat îmi cere o parolă pe care n-o știu. Ce fac?', '<p>Repornește calculatorul: dacă Windows intră singur în cont la pornire, intră din nou fără parolă. Apoi instalează ultima versiune a programului de PC (1.1.1 sau mai nouă): pe un asemenea calculator nu mai blochează niciodată. Uneori parola contului e goală și ajunge să apeși Enter.</p>')}
    <h2>Instalarea</h2>
    ${q('smartscreen', 'Windows spune „Windows a protejat computerul”. E periculos?', '<p>Nu. Apare la programele noi, încă nesemnate cu un certificat de firmă. „Mai multe informații” → „Rulați oricum”. Dacă vrei să fii sigur, verifică întâi codul SHA-256 de pe pagina de descărcare.</p>')}
    ${q('actualizare', 'Cum actualizez?', '<p>Instalezi versiunea nouă peste cea veche, pe calculator și pe telefon. Codul de împerechere și lista calculatoarelor rămân.</p>')}
    ${q('dezinstalare', 'Cum dezinstalez?', '<p>Pe calculator: Dezinstaleaza.cmd din folderul extras (șterge programul, setările, jurnalul și, dacă ai folosit accesul direct prin router, regula din router). Pe telefon: ții apăsat pe iconiță → Dezinstalare.</p>')}
</div></section>`;
  pagina(rel, 'Control PC de pe telefon: întrebări frecvente | My PC', 'Merge pe iPhone? Se aude sunetul? Este criptat? Ce fac dacă nu răspunde calculatorul? Răspunsuri despre My PC, conectarea de oriunde și instalare.', body);
}

// ---------------------------------------------------------------- confidențialitate
function confidentialitate() {
  const rel = 'mypc/confidentialitate/index.html';
  const title = 'Politica de confidențialitate — My PC';
  const description = 'My PC nu colectează date: fără cont, legătură criptată cap-la-cap între telefonul și calculatorul tău, acasă și de oriunde.';
  if (!fs.existsSync(path.join(SRC, 'docs/my-pc/POLITICA-CONFIDENTIALITATE-MY-PC.md'))) return pastreaza(rel, title, description);
  let md = fs.readFileSync(path.join(SRC, 'docs/my-pc/POLITICA-CONFIDENTIALITATE-MY-PC.md'), 'utf8');
  const m = /^#\s+(.+)$/m.exec(md); md = md.replace(m[0], '');
  const body = `<section class="sec"><div class="wrap"><article class="prose"><h1>${esc(m[1])}</h1>${markdown(md)}</article></div></section>`;
  write(rel, pageShell({ rel, title, description, body }));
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
  <p class="small muted">Datele de legare rămân pe telefonul tău: partea de după „#” din adresă nu este trimisă niciodată site-ului, iar pagina o scoate imediat din bara de adrese.</p>
</div></section>
<script>
(function () {
  var d = location.hash.replace(/^#/, '');
  // codul nu ramane in adresa si nici in istoricul browserului
  try { if (d) history.replaceState(null, '', location.pathname); } catch (e) {}
  var a = document.getElementById('lg-deschide'), st = document.getElementById('lg-stare');
  if (!/^v1\\.[a-z2-7-]+\\.[A-Za-z0-9-]+\\.[0-9.-]+\\.\\d+\\./.test(d)) { st.textContent = 'Legătura nu e completă. Pe calculator: iconița My PC de lângă ceas → „Date de conectare”, apoi scanează codul QR.'; a.style.display = 'none'; return; }
  var url = 'mypc://leaga?d=' + encodeURIComponent(d);
  a.href = url;
  setTimeout(function () { location.href = url; }, 300);
  setTimeout(function () { st.textContent = 'Dacă aplicația nu s-a deschis singură, apasă butonul de mai jos.'; }, 2500);
})();
</script>`;
  write(rel, pageShell({ rel, title: 'Leagă telefonul de calculator cu cod QR | My PC', description: 'Ai scanat codul QR de pe calculator? Deschide aplicația My PC cu datele completate. Dacă nu ai aplicația, o descarci gratuit și scanezi codul din nou.', body }));
}

acasa();
functii();
descarcare();
tutorial(tut.instalare, 'mypc/instalare/index.html', '1-instalare', 'My-PC-Tutorial-instalare.pdf',
  'Leagă telefonul de calculator: instalare pas cu pas | My PC',
  'Cum instalezi My PC în cam 10 minute: programul pe Windows, aplicația pe Android, prima conectare cu codul QR și accesul de oriunde, fără setări în router.',
  ['../folosire/index.html', 'Mai departe: cum se folosește']);
tutorial(tut.utilizare, 'mypc/folosire/index.html', '2-utilizare', 'My-PC-Tutorial-utilizare.pdf',
  'Gesturi și comenzi pentru PC de pe telefon | My PC',
  'Cum folosești My PC: gesturile pentru clic, dublu clic și derulare, tastele speciale, închiderea programelor blocate, repornirea și blocarea automată.',
  ['../instalare/index.html', 'Înapoi la instalare']);
ghiduri();
intrebari();
confidentialitate();
leaga();
