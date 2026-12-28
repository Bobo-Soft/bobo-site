// Mini-site-ul BOBO Foto (modelul BOBO Transcriere): acasă, funcții, prețuri, descărcare, întrebări,
// ghiduri pe tipuri de clienți și cele două tutoriale; documentele legale după verificarea juristului.
// Sursele (le scrie proiectul BOBO Foto, F:\BOBO-OS\Bobo-foto):
//   - marketing\tutorial-instalare.md, marketing\tutorial-folosire.md   → foto/instalare/, foto/folosire/
//   - docs\EULA_ro.md, docs\POLITICA_CONFIDENTIALITATE.md                → foto/legal/eula/, foto/legal/confidentialitate/
//   - config/foto.json (descărcarea: versiune, url, mărime, SHA-256; plata deschisă sau nu)
// Imaginile și filmele se pregătesc înainte cu:  python scripts/pregateste-foto.py
// Rulare:  node scripts/genereaza-foto.mjs   apoi   node scripts/actualizeaza-pagini.mjs
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, pageShell, esc } from './lib/sablon.mjs';
import { markdown } from './lib/md.mjs';

const SRC = process.env.BOBO_FOTO_SRC || 'F:/BOBO-OS/Bobo-foto';
const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/foto.json'), 'utf8'));
const API = 'https://bobobrowser.eu/api/foto';
const SLOGAN = 'Pozele tale nu pleacă niciodată din calculator. Fără cloud, fără abonament. Internet doar pentru licență.';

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

function fmtSize(b) {
  return (b / 1073741824).toFixed(2).replace('.', ',') + ' GB';
}

// imaginile din tutoriale: ![alt](capturi/x.png) → <figure> cu img/x.jpg (pregătite de pregateste-foto.py)
function imagini(md, R) {
  return md.replace(/^[ \t]*!\[([^\]]*)\]\(capturi\/([^)]+)\.(png|jpg)\)[ \t]*$/gm, (_, alt, nume) =>
    `\n<figure class="figure"><img src="${R}foto/img/${nume}.jpg" alt="${esc(alt)}" loading="lazy"><figcaption>${esc(alt)}</figcaption></figure>\n`);
}

function fara_titlu(md) {
  // primul „# Titlu” devine titlul paginii
  const m = /^#\s+(.+)$/m.exec(md);
  return { titlu: m ? m[1].trim() : '', corp: m ? md.replace(m[0], '') : md };
}

function descarcareHtml(R) {
  const d = cfg.descarcare;
  const url = `${API}/descarca/${d.fisier}`;
  return `<article class="dl" style="max-width:720px;margin:0 auto">
        <h3>BOBO Foto pentru Windows</h3>
        <p class="muted" style="margin:0">Windows 10 sau 11, pe 64 de biți · aproximativ 4 GB liberi pe disc</p>
        <dl class="meta"><dt>Versiune</dt><dd>${esc(d.versiune)}</dd><dt>Fișier</dt><dd>${esc(d.fisier)}</dd><dt>Mărime</dt><dd>${fmtSize(d.marime_octeti)}</dd><dt>SHA-256</dt><dd><code>${esc(d.sha256)}</code></dd></dl>
        <div class="actions"><a class="btn gold" href="${url}" download>Descarcă BOBO Foto</a><span class="small muted">30 de zile gratuit, cu toate funcțiile</span></div>
        <p class="small muted" style="margin:10px 0 0"><strong>Dacă apare „Windows a protejat computerul” (SmartScreen):</strong> apasă „Mai multe informații”, apoi „Rulează oricum”. Apare pentru că installerul nu e încă semnat digital; fișierul e sigur. <a href="${R}foto/instalare/index.html">Instalarea, pas cu pas →</a></p>
      </article>`;
}

function cumparaHtml() {
  if (cfg.plata_deschisa) {
    return `<a class="btn" href="${API}/cumpara">Cumpără pe viață — 49,45 €</a>`;
  }
  return `<span class="btn" aria-disabled="true" style="opacity:.7;cursor:default">Cumpărarea se deschide în curând</span>`;
}

// ---------------------------------------------------------------- pagini (modelul BOBO Transcriere)
const EMAIL = 'grigore.bobo.d@gmail.com';
const WA = '40758078781';
const PRET = '49,45 €';
const PRET_LEI = 'aprox. 265 lei';
const LINIE_PRET = `30 de zile complet gratuit · apoi licență pe viață ${PRET} (${PRET_LEI}), o singură plată, fără abonament`;
const ICO = {
  lacat: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  portofel: '<path d="M20 12V8H6a2 2 0 0 1 0-4h12v4"/><path d="M4 6v12a2 2 0 0 0 2 2h14v-4"/><path d="M18 12a2 2 0 0 0 0 4h4v-4z"/>',
  rama: '<rect x="3" y="4" width="18" height="16" rx="1.5"/><rect x="6.5" y="7.5" width="11" height="9" rx="1"/><path d="m8 15 3-3 2 2 2-2 2 3"/>',
  plasture: '<rect x="2.5" y="8.5" width="19" height="7" rx="3.5" transform="rotate(-35 12 12)"/><path d="M10.5 10.5h.01M13.5 13.5h.01M13.5 10.5h.01M10.5 13.5h.01"/>',
  sigiliu: '<circle cx="12" cy="9" r="6"/><path d="m9 14-1.5 7L12 19l4.5 2L15 14"/><path d="m9.5 9 1.8 1.8L14.8 7.5"/>',
  vorbire: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>',
};
const ico = k => `<div class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICO[k]}</svg></div>`;

function pagina(rel, title, description, body) {
  // .feat e o grilă (bulină + text): conținutul fiecărui <li> trebuie să fie un singur element
  body = body.replace(/<ul class="feat"([^>]*)>([\s\S]*?)<\/ul>/g, (_, attrs, inner) =>
    `<ul class="feat"${attrs}>` + inner.replace(/<li>/g, '<li><span>').replace(/<\/li>/g, '</span></li>') + '</ul>');
  write(rel, pageShell({ rel, title, description, body }));
}

function precomanda() {
  const sub = encodeURIComponent('Precomandă BOBO Foto - licență pe viață');
  const corp = encodeURIComponent(`Bună! Aș vrea să precomand licența pe viață BOBO Foto (${PRET}).`);
  return `<div class="buy-soon">
            <p><strong>Plata online se deschide în curând.</strong> Poți face deja o precomandă: îți trimitem cheia de licență imediat ce pornim plățile. Până atunci ai 30 de zile gratuit, cu toate funcțiile.</p>
            <div class="row">
              <a class="btn ghost" href="mailto:${EMAIL}?subject=${sub}&amp;body=${corp}">Precomandă pe email</a>
              <a class="btn ghost" href="https://wa.me/${WA}?text=${corp}" rel="noopener">Precomandă pe WhatsApp</a>
            </div>
          </div>`;
}

function butonCumpara() {
  return cfg.plata_deschisa
    ? `<a class="btn gold" href="${API}/cumpara" rel="noopener">Cumpără licența pe viață — ${PRET}</a>
       <p class="mic" style="margin-top:8px">Plată sigură prin Stripe. Prin cumpărare accepți <a href="/foto/legal/termeni/">Termenii</a> și <a href="/foto/legal/eula/">Contractul de licență</a>. Banii înapoi în 14 zile, fără întrebări: <a href="/foto/retragere/">Retrage-te din contract aici</a>. Consumatorii au și garanția legală de conformitate pentru conținut digital (OUG 141/2021).</p>`
    : precomanda();
}

const NOTA_DEMO = 'Fotografie din domeniul public (portret din 1863, autor Alexander Gardner). Zgârieturile, praful, îndoitura și colțul rupt le-am adăugat noi, ca să arătăm reparația. Rezultatul e scos direct din BOBO Foto, fără retușuri în alte programe.';

function demoPozaVeche(R) {
  return `<figure class="figure" style="max-width:1080px;margin:0 auto"><img src="${R}foto/img/poza-veche-inainte-dupa.jpg" alt="În stânga: poză veche, mică, zgâriată și îngălbenită. În dreapta: aceeași poză reparată de BOBO Foto, cu fața refăcută, colorată și mărită pentru tablou de 40×50 cm." loading="lazy">
      <figcaption><strong>Stânga:</strong> poza veche, 330×425 pixeli, zgâriată, cu praf și îndoită. <strong>Dreapta:</strong> BOBO Foto: zgârieturi și praf reparate, față refăcută, colorată, mărită la 2362×2953 pixeli (tablou 40×50 cm la 150 dpi).</figcaption></figure>
    <div class="shotgrid three" style="max-width:1080px;margin:22px auto 0">
      <figure><img src="${R}foto/img/poza-veche-zgarieturi-gasite.jpg" alt="Zgârieturile găsite automat, marcate cu roșu" loading="lazy"><figcaption><strong>1. Găsește zgârieturile și praful.</strong> Aplicația le marchează cu roșu; tu corectezi cu pensula ce a scăpat.</figcaption></figure>
      <figure><img src="${R}foto/img/poza-veche-restaurata-alb-negru.jpg" alt="Poza reparată, fără colorare" loading="lazy"><figcaption><strong>2. Reparată, fără colorare.</strong> Zgârieturi, praf, îndoitură și colț rupt refăcute, față refăcută.</figcaption></figure>
      <figure><img src="${R}foto/img/poza-veche-detaliu.jpg" alt="Detaliu al feței: înainte, reparată și colorată" loading="lazy"><figcaption><strong>3. De aproape.</strong> Fața înainte, reparată, apoi colorată, la aceeași scară.</figcaption></figure>
    </div>
    <p class="small muted center" style="max-width:860px;margin:14px auto 0">${NOTA_DEMO}</p>`;
}

const GHIDURI = [
  ['poze-vechi-de-familie', 'Familii și arhive', 'Cum repari o poză veche, zgâriată, și o faci tablou',
    'Poza bunicilor, scanată sau fotografiată: zgârieturile și praful dispar, fața se reface, poza se poate colora și mări pentru tablou.',
    'Cum repari o poză veche zgâriată',
    'Cum scanezi o poză veche, cum scoți zgârieturile și praful, cum refaci fețele și cum faci din ea un tablou. Pașii, cu un exemplu înainte și după.'],
  ['fotografi-de-nunta', 'Fotografi', 'Tablouri mari și tripticuri din pozele de nuntă sau de botez',
    'Din fișierele tale, tablouri pe pânză până la 300×200 cm, cu fețe clare și fișierul gata de tipar. Pozele clienților nu ies din calculatorul tău.',
    'Tablou canvas și triptic din poze de nuntă',
    'Pentru fotografi: cum pregătești tablouri și tripticuri din pozele de nuntă sau de botez, cu fețe clare și margine pentru ramă, fără să urci pozele online.'],
  ['biserici-si-parohii', 'Biserici și parohii', 'Portrete vechi și fotografii de arhivă pentru biserică, expoziții și monografii',
    'Portretele preoților și ale ctitorilor, pozele de la sfințiri și hramuri: reparate, mărite, cu dovadă de dată în blockchain pentru arhivă.',
    'Restaurare fotografii vechi pentru parohii',
    'Cum refaci portrete de preoți și ctitori, poze de la sfințiri și hramuri, pentru expoziții și monografii. Fotografiile rămân în calculatorul parohiei.'],
  ['tipografii-si-centre-foto', 'Tipografii și centre foto', 'Fișierul corect pentru tipar: DPI, margine pentru ramă, TIFF',
    'Spui mărimea, iar aplicația face fișierul: DPI ales după mărime, margine pentru ramă din poză sau oglindită, panouri pentru triptic, JPG sau TIFF.',
    'Fișier pentru tipar: DPI, margine, TIFF',
    'Cum pregătești o poză pentru tipar: ce DPI se potrivește fiecărei mărimi, marginea pentru ramă, fișier TIFF sau JPG și panouri separate pentru triptic.'],
  ['poster-canva-din-poza-de-telefon', 'Canva și creatori', 'Poster pentru Canva dintr-o poză de pe telefon',
    'Poza de pe telefon sau din story, mărită pentru poster, sub limita de 48 MB a Canva, cu benzile de story tăiate automat.',
    'Poster în Canva din poză de telefon',
    'Cum faci un poster în Canva dintr-o poză de telefon sau dintr-un story: tai benzile, mărești poza și o salvezi ca JPG sub limita de 48 MB.'],
  ['rezolutie-poza-tablou-canvas', 'Înainte de comandă', 'Ce rezoluție trebuie să aibă poza pentru un tablou canvas',
    'Câți pixeli îți trebuie pentru 40×60, 60×90 sau 100×150 cm, cum verifici poza în Windows și ce faci dacă e prea mică.',
    'Rezoluție poză pentru tablou canvas, tabel',
    'Câți pixeli trebuie pentru un tablou de 30×40, 60×90 sau 100×150 cm: tabel la 150, 200 și 300 DPI, formula de calcul și ce faci când poza e prea mică.'],
  ['cum-colorezi-o-poza-alb-negru', 'Poze vechi', 'Cum colorezi o poză alb-negru veche',
    'Ordinea bună a pașilor, de la scanare la varianta color, și de ce culorile nu sunt neapărat cele adevărate.',
    'Cum colorezi o poză alb-negru veche',
    'Cum faci color o poză alb-negru: o scanezi corect, repari zgârieturile, refaci fața, apoi colorezi. Ce culori ghicește AI și ce trebuie să verifici tu.'],
  ['scanare-poze-vechi-cu-telefonul', 'Poze vechi', 'Cum scanezi poze vechi cu telefonul, fără reflexii',
    'Lumina, poziția telefonului, pozele din album și câți pixeli îți rămân pentru fiecare poză. Când ajunge telefonul și când merită scannerul.',
    'Cum scanezi poze vechi cu telefonul',
    'Cum fotografiezi pozele vechi de pe hârtie fără luciu și fără margini strâmbe, câți pixeli îți rămân pentru fiecare și când merită totuși un scanner.'],
  ['poza-de-pe-whatsapp-pentru-tipar', 'Înainte de comandă', 'Poza primită pe WhatsApp e prea mică pentru tipar: ce faci',
    'Cum ceri originalul, cât de mare poți tipări ce ai primit și când are rost să mărești poza.',
    'Poză de pe WhatsApp, prea mică la tipar',
    'Poza primită pe WhatsApp are pixeli puțini pentru un tablou? Cum ceri originalul, cât de mare o poți tipări așa cum e și când ajută mărirea cu un program.'],
];

function cap(eyebrow, titlu, lead) {
  return `<div class="page-head">
  <div class="wrap">
    <div class="eyebrow">${eyebrow}</div>
    <h1>${titlu}</h1>
    ${lead ? `<p class="lead">${lead}</p>` : ''}
  </div>
</div>`;
}

// ---------------------------------------------------------------- acasă
function acasa() {
  const rel = 'foto/index.html';
  const R = '../';
  const body = `
<div class="phero">
  <div class="wrap">
    <div>
      <div class="eyebrow">BOBO Foto · pentru Windows 10 și 11</div>
      <h1>Poza veche sau mică devine tablou mare. <span class="gold">Pozele tale nu pleacă niciodată din calculator.</span></h1>
      <p class="lead">Repară zgârieturile și fețele din pozele vechi, șterge ce nu-ți place, colorează pozele alb-negru și le mărește pentru tablouri și postere până la 300×200 cm, fără să se vadă pixelii. Totul rulează local, pe calculatorul tău.</p>
      <div class="cta">
        <a class="btn gold" href="descarcare/index.html">Descarcă și încearcă gratuit</a>
        <a class="btn ghost" href="preturi/index.html">Prețuri</a>
      </div>
      <p class="price-line">${LINIE_PRET}</p>
      <p class="note">Fără cloud, fără abonament. Internet doar pentru licență. Fără card și fără email pentru încercare.</p>
    </div>
    <div class="hero-shot">
      <img src="img/poza-veche-inainte-dupa.jpg" alt="Poză veche zgâriată și aceeași poză reparată și colorată de BOBO Foto">
    </div>
  </div>
</div>

<section class="sec">
  <div class="wrap center">
    <div class="eyebrow">Pentru cine are poze care contează</div>
    <h2>Ai poze dragi. Vrei să le vezi mari, pe perete.</h2>
    <p class="lead">Poza bunicilor scoasă din album, portretul vechi al preotului din parohie, poza de nuntă pe care mirii o vor pe pânză, poza de pe telefon care trebuie să devină poster. Le dai aplicației, iar ea le repară și face fișierul gata de tipar.</p>
    <ul class="uses">
      <li>Poze de familie</li><li>Nunți și botezuri</li><li>Biserici și parohii</li><li>Tipografii</li><li>Centre foto</li><li>Canva</li><li>Arhive</li>
    </ul>
  </div>
</section>

<section class="sec alt">
  <div class="wrap">
    <div class="center" style="margin-bottom:30px">
      <div class="eyebrow">Înainte și după</div>
      <h2>O poză veche, zgâriată, devine tablou de 40×50 cm</h2>
    </div>
    ${demoPozaVeche(R)}
  </div>
</section>

<section class="sec">
  <div class="wrap">
    <div class="center" style="margin-bottom:30px">
      <div class="eyebrow">De ce BOBO Foto</div>
      <h2>Fără abonament, fără încărcări pe internet</h2>
    </div>
    <div class="g3">
      <div class="box">${ico('lacat')}<h3>Pozele rămân la tine</h3><p>Prelucrarea și toate modelele AI rulează pe calculatorul tău. Pozele nu se urcă nicăieri: nici pentru mărire, nici pentru fețe, nici pentru colorare.</p></div>
      <div class="box">${ico('portofel')}<h3>O singură plată, pe viață</h3><p>${PRET} o singură dată, pe 2 calculatoare. Fără credite, fără poze numărate, fără abonament lunar sau anual.</p></div>
      <div class="box">${ico('rama')}<h3>Tablouri până la 300×200 cm</h3><p>Alegi mărimea, pânză sau hârtie, margine pentru ramă, triptic. Butoanele îți arată pe loc dacă poza ajunge: verde, galben sau roșu.</p></div>
      <div class="box">${ico('plasture')}<h3>Poze vechi reparate</h3><p>Găsește zgârieturile și praful, reface fețele, colorează pozele alb-negru, desparte pozele de pe o pagină de album scanată.</p></div>
      <div class="box">${ico('vorbire')}<h3>Îi spui în română</h3><p>„fă-o tablou 60x90 pentru Canva”, „triptic 150x100 pe pânză”, „taie benzile de story și refă fețele”. Îți arată planul și îl faci cu un clic.</p></div>
      <div class="box">${ico('sigiliu')}<h3>Certificat cu dată, în blockchain</h3><p>Opțional: un certificat PDF și o dovadă OpenTimestamps (Bitcoin), gratuit, că lucrarea ta exista la acea dată. Pe internet ajunge doar amprenta pozei.</p></div>
    </div>
    <p class="center" style="margin-top:26px"><a class="btn ghost" href="functii/index.html">Toate funcțiile</a></p>
  </div>
</section>

<section class="sec alt">
  <div class="wrap">
    <div class="g2" style="align-items:center">
      <div>
        <div class="eyebrow">Cum funcționează</div>
        <h2>Patru pași până la tablou</h2>
        <ol class="steps">
          <li><h3>Alegi poza</h3><p>JPG, PNG, HEIC de pe iPhone, RAW și altele. Aplicația îți spune cât de mare e, dacă e clară și câte fețe are.</p></li>
          <li><h3>Spui ce vrei</h3><p>„Fă un tablou”, „Refă fețele”, „Șterge ceva”, sau scrii în română. Alegi mărimea; culoarea butonului îți spune dacă iese bine.</p></li>
          <li><h3>Verifici de aproape</h3><p>Înainte și după, chiar la mărimea de pe tablou, ca să știi exact ce primești.</p></li>
          <li><h3>Salvezi</h3><p>JPG pentru Canva (sub 48 MB) sau TIFF pentru tipografie, cu DPI-ul potrivit.</p></li>
        </ol>
        <p style="margin-top:18px"><a class="btn" href="folosire/index.html">Tutorialul complet, cu capturi →</a></p>
      </div>
      <div class="center">
        <video src="video/reel-3-promovare.mp4" poster="img/reel-3-promovare-poster.jpg" controls playsinline preload="none" style="width:min(340px,80vw);aspect-ratio:9/16;border-radius:16px;border:1px solid var(--line);background:#120820"></video>
      </div>
    </div>
  </div>
</section>

<section class="sec" id="capturi">
  <div class="wrap">
    <div class="center" style="margin-bottom:30px">
      <div class="eyebrow">Capturi din aplicație</div>
      <h2>Simplu pentru oricine, cu Mod Avansat pentru profesioniști</h2>
    </div>
    <div class="shotgrid">
      <figure class="wide"><img src="img/07-pas2-fa-un-tablou.jpg" alt="Alegerea mărimii tabloului, cu butoane verzi, galbene și roșii" loading="lazy"><figcaption><strong>Fă un tablou.</strong> Alegi mărimea; culoarea îți spune pe loc dacă poza ajunge.</figcaption></figure>
      <figure><img src="img/12-pas3-verifica-inainte-dupa.jpg" alt="Comparația înainte și după" loading="lazy"><figcaption><strong>Verifici.</strong> Înainte și după, de aproape.</figcaption></figure>
      <figure><img src="img/17-planul-comenzii.jpg" alt="Comanda scrisă în română și planul ei" loading="lazy"><figcaption><strong>Comenzi în română.</strong> Scrii ce vrei, primești planul.</figcaption></figure>
      <figure class="wide"><img src="img/18-mod-avansat.jpg" alt="Modul Avansat, cu toate reglajele" loading="lazy"><figcaption><strong>Modul Avansat.</strong> Încadrare, DPI fix, margine pentru ramă, model AI, istoric.</figcaption></figure>
    </div>
  </div>
</section>

<section class="sec alt" id="ghiduri">
  <div class="wrap">
    <div class="center" style="margin-bottom:24px">
      <div class="eyebrow">Ghiduri</div>
      <h2>Pentru ce poți folosi BOBO Foto</h2>
    </div>
    <ul class="feat" style="max-width:820px;margin:0 auto">
${GHIDURI.map(([slug, , titlu]) => `      <li><a href="ghiduri/${slug}/index.html">${esc(titlu)}</a></li>`).join('\n')}
    </ul>
  </div>
</section>

<section class="sec" id="confidentialitate">
  <div class="wrap center">
    <div class="eyebrow">Siguranța datelor</div>
    <h2>Pozele tale rămân la tine</h2>
    <div class="table-wrap" style="max-width:780px;margin:24px auto 0">
      <table class="cmp">
        <thead><tr><th>Ce</th><th>Cum</th></tr></thead>
        <tbody>
          <tr><td>Prelucrarea pozelor</td><td class="yes">100% pe calculatorul tău. Toate modelele AI rulează local; nu există cloud.</td></tr>
          <tr><td>Ce trimite aplicația pe internet</td><td>Doar la activare și la verificarea licenței, după ce ești de acord: cheia, amprentele a 3 coduri ale calculatorului și versiunea programului. Niciodată poze.</td></tr>
          <tr><td>Certificarea</td><td>Opțională. Pe internet ajunge doar amprenta pozei (SHA-256), din care poza nu poate fi refăcută.</td></tr>
          <tr><td>Cont, reclame, abonament</td><td class="yes">Niciunul.</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</section>

<section class="sec alt">
  <div class="wrap center">
    <div class="eyebrow">30 de zile complet gratuit</div>
    <h2>Încearcă pe pozele tale</h2>
    <p class="lead">Toate funcțiile, fără card, fără email și fără semne pe poze. Dacă îți place, cumperi licența o singură dată și rămâne a ta.</p>
    <div class="cta" style="justify-content:center;margin-top:22px">
      <a class="btn gold" href="descarcare/index.html">Descarcă</a>
      <a class="btn ghost" href="intrebari-frecvente/index.html">Întrebări frecvente</a>
    </div>
  </div>
</section>`;
  pagina(rel, 'Repară poze vechi și fă tablouri mari | BOBO Foto', 'Repară zgârieturi și fețe, colorează și mărește poze pentru tablouri până la 300×200 cm, pe calculatorul tău. 30 de zile gratuit, apoi 49,45 € o singură dată.',
    body);
}

// ---------------------------------------------------------------- funcții
function functii() {
  const rel = 'foto/functii/index.html';
  const R = '../../';
  const sectiune = (id, titlu, html, img, alt, alterna = false) => `
<section class="sec${alterna ? ' alt' : ''}" id="${id}">
  <div class="wrap">
    <div class="g2" style="align-items:center">
      <div><h2>${titlu}</h2>${html}</div>
      <div><figure class="figure"><img src="${R}foto/img/${img}" alt="${esc(alt)}" loading="lazy"></figure></div>
    </div>
  </div>
</section>`;
  const body = cap('Funcții', 'Tot ce face BOBO Foto', 'Toate funcțiile sunt incluse și în cele 30 de zile gratuite. Totul rulează pe calculatorul tău.') +
  sectiune('tablouri', 'Mărire pentru tablouri și postere, până la 300×200 cm', `
      <p>Inteligența artificială nu întinde poza: desenează pixeli noi, iar textura și culorile rămân ale pozei tale.</p>
      <ul class="feat">
        <li>Pânză sau hârtie, mărimi standard sau orice mărime între 5 și 1000 (cm sau inch).</li>
        <li>Butoanele îți arată pe loc dacă poza ajunge: <strong>verde</strong> iese foarte bine, <strong>galben</strong> iese bine, <strong>roșu</strong> poza e prea mică.</li>
        <li>Margine pentru ramă (implicit 3 cm), luată din poză sau oglindită, ca poza să rămână întreagă pe față.</li>
        <li>Triptic sau tablou din până la 5 panouri, fiecare în fișierul lui.</li>
        <li>DPI ales după mărime (300 până la 45 cm, 240 până la 90 cm, 200 până la 150 cm, 150 peste), sau fix, ales de tine.</li>
        <li>„Arată-mi de aproape cum va arăta tipărit”: o bucată la mărimea reală, înainte să salvezi.</li>
      </ul>`, 'inainte-dupa-comparatie.jpg', 'O poză mică mărită simplu, comparată cu aceeași poză mărită de BOBO Foto') +
  sectiune('poze-vechi', 'Poze vechi: zgârieturi, praf, fețe, culori', `
      <ul class="feat">
        <li><strong>Găsește zgârieturile și praful:</strong> aplicația le caută singură și le marchează cu roșu. Tu verifici, corectezi cu pensula ce a scăpat, apoi le șterge.</li>
        <li><strong>Refă fețele:</strong> ochii, gura și conturul devin din nou clare, păstrând aceiași oameni. Tu alegi cât de mult.</li>
        <li><strong>Colorează</strong> pozele alb-negru. Culorile sunt ghicite de AI, așa că hainele pot ieși în altă culoare decât erau.</li>
        <li><strong>Pagini de album scanate:</strong> aplicația taie singură pozele de pe o pagină, fiecare în fișierul ei.</li>
        <li>Îndreaptă pozele strâmbe, le rotește, corectează automat lumina și culorile.</li>
      </ul>
      <p class="small muted">${NOTA_DEMO}</p>`, 'poza-veche-detaliu.jpg', 'Detaliu al unei fețe dintr-o poză veche: înainte, reparată și colorată', true) +
  sectiune('stergere', 'Șterge ce nu-ți place', `
      <p>Texte, date, etichete, stâlpi, cabluri, oameni din fundal: pictezi peste ele cu pensula și dispar. Textele albe și etichetele de pe story-uri le poate găsi și singur.</p>
      <p>Fundalul poate deveni alb (pentru produse sau documente) sau estompat, ca la un portret.</p>`, '10-pas2-sterge-ceva.jpg', 'Pensula de ștergere, cu zona pictată cu roșu') +
  sectiune('comenzi', 'Comenzi scrise în română', `
      <p>Scrii ce vrei, ca unui om: „fă-o tablou 60x90 pentru Canva”, „triptic 150x100 pe pânză”, „taie benzile de story și refă fețele”, „mărește poza de 4 ori”. Aplicația îți arată planul, cu bife, și îl faci cu un clic sau îl modifici.</p>
      <p>Comenzile neclare le înțelege un mic model AI care rulează tot pe calculatorul tău.</p>`, '17-planul-comenzii.jpg', 'Comanda scrisă în română și planul ei', true) +
  sectiune('salvare', 'Fișierul gata de tipar', `
      <ul class="feat">
        <li><strong>JPG pentru Canva:</strong> cel mult 48 MB; aplicația scade singură DPI-ul ca să încapă.</li>
        <li><strong>TIFF</strong> pentru tipografie, sau JPG cu limita de MB aleasă de tine.</li>
        <li>Mai multe poze deodată, cu aceeași rețetă; încadrarea și ștergerile rămân separate pentru fiecare.</li>
        <li>Formate de intrare: JPG, PNG, HEIC, WebP, TIFF, BMP, GIF, AVIF și RAW (CR2, CR3, NEF, ARW, DNG, ORF, RW2, RAF și altele).</li>
      </ul>`, '13-pas4-salveaza.jpg', 'Salvarea: JPG pentru Canva sau TIFF') +
  sectiune('certificare', 'Certificat cu dată, în blockchain', `
      <p>După salvare apeși <strong>🔏 Certifică lucrarea</strong> și primești, gratuit:</p>
      <ul class="feat">
        <li>un <strong>certificat PDF</strong>, pe care îl poți tipări sau trimite, cu amprenta pozei și data;</li>
        <li>fișierul-dovadă <strong>.ots</strong> (OpenTimestamps, ancorat în Bitcoin), pe care oricine îl poate verifica.</li>
      </ul>
      <p>Dovedește că exact acest fișier exista la acea dată. Pe poză nu se pune nimic, fiindcă orice semn i-ar schimba amprenta, iar tabloul ar avea un semn pe el. Pe internet ajunge doar amprenta (SHA-256), nu poza. Certificatul nu înlocuiește înregistrarea legală a drepturilor de autor.</p>
      <p>Exemplu real, cu poza restaurată de mai sus: <a href="${R}foto/exemple/04-restaurata-color.jpg.certificat.pdf" target="_blank" rel="noopener">certificatul PDF</a>, <a href="${R}foto/exemple/04-restaurata-color.jpg.ots" download>dovada .ots</a> și <a href="${R}foto/exemple/04-restaurata-color.jpg" download>poza certificată</a>. Le poți verifica singur pe opentimestamps.org.</p>
      <p class="small muted">Opțional: Polygon sau Base, cu link public și cod QR pe certificat, pentru câțiva cenți plătiți din portofelul tău. Aplicația nu plătește nimic și nu ține chei.</p>`, 'certificat-blockchain.jpg', 'Certificatul PDF de anterioritate: titlul, autorul, amprenta SHA-256, data, metoda OpenTimestamps (Bitcoin), cod QR', true) + `
<section class="sec">
  <div class="wrap center">
    <h2>Încearcă toate funcțiile 30 de zile, gratuit</h2>
    <div class="cta" style="justify-content:center;margin-top:18px"><a class="btn gold" href="../descarcare/index.html">Descarcă</a><a class="btn ghost" href="../preturi/index.html">Prețuri</a></div>
  </div>
</section>`;
  pagina(rel, 'Mărire poze, fețe refăcute, colorare: funcții | BOBO Foto', 'Ce face BOBO Foto pe Windows: mărește poze pentru tablou, repară zgârieturi și fețe, colorează, șterge obiecte și salvează JPG pentru Canva sau TIFF.', body);
}

// ---------------------------------------------------------------- prețuri
function preturi() {
  const rel = 'foto/preturi/index.html';
  const body = cap('Prețuri', 'O singură plată. Fără abonament.', 'Încearcă toate funcțiile 30 de zile, gratuit. Dacă îți folosește, cumperi licența pe viață și rămâne a ta.') + `
<section class="sec" id="planuri">
  <div class="wrap">
    <p class="price-line center">${LINIE_PRET}</p>
    <div class="g2">
      <div class="plan" id="incercare">
        <h2>Încercare</h2>
        <p class="price">0 €</p>
        <p class="per">30 de zile, toate funcțiile</p>
        <ul>
          <li>Toate funcțiile, fără semne pe poze</li>
          <li>Fără card, fără email, fără cont</li>
          <li>O probă pe calculator</li>
        </ul>
        <div class="actions"><a class="btn ghost" href="../descarcare/index.html">Descarcă și încearcă</a></div>
      </div>
      <div class="plan featured" id="pe-viata">
        <span class="pill sale" style="align-self:flex-start">Recomandat</span>
        <h2>Licența pe viață</h2>
        <p class="price">${PRET}</p>
        <p class="per">${PRET_LEI}, o singură plată, fără abonament</p>
        <ul>
          <li>Poze nelimitate, pentru totdeauna</li>
          <li>2 calculatoare deodată; o poți muta pe alt calculator</li>
          <li>Actualizările versiunii 1.x incluse</li>
          <li>Internet la activare și cel puțin o dată la 12 luni, pentru verificarea licenței; există și activare fără internet, cu coduri</li>
          <li>Cheia apare imediat după plată, fără reinstalare</li>
        </ul>
        <div class="actions" id="cumpara">${butonCumpara()}</div>
      </div>
    </div>
  </div>
</section>

<section class="sec alt">
  <div class="wrap">
    <div class="g2">
      <div>
        <h2>Ce se întâmplă după cele 30 de zile?</h2>
        <p>Pozele pe care le-ai salvat sunt ale tale și rămân pe calculator, fără niciun semn pe ele. Pentru lucrări noi îți trebuie licența: o cumperi, lipești cheia în aplicație și lucrezi mai departe, fără reinstalare.</p>
        <p>Proba nu se reia dacă reinstalezi aplicația sau Windows.</p>
      </div>
      <div>
        <h2>Cum se face plata?</h2>
        <p>Prin Stripe, pagina securizată de plată, care se ocupă și de TVA și de chitanță. Plătești ${PRET} o singură dată, cu TVA inclus.</p>
        <p>Cheia de licență apare pe pagina de confirmare, imediat după plată, cu buton de copiere. Noteaz-o. Dacă o pierzi, scrie-ne și o recuperăm din plată.</p>
        <p><strong>Banii înapoi în 14 zile, fără întrebări:</strong> apeși <a href="../retragere/">Retrage-te din contract aici</a> sau ne scrii cu emailul folosit la plată și îți returnăm toată suma. Detalii în <a href="../legal/termeni/">Termeni și condiții</a>.</p>
      </div>
    </div>
  </div>
</section>

<section class="sec" id="comparatie">
  <div class="wrap">
    <h2>BOBO Foto sau un program cu abonament?</h2>
    <div class="table-wrap">
      <table class="cmp">
        <thead><tr><th></th><th>BOBO Foto</th><th>Programe și servicii obișnuite</th></tr></thead>
        <tbody>
          <tr><td>Abonament lunar sau anual</td><td class="yes">Nu, o singură plată</td><td>De obicei, da</td></tr>
          <tr><td>Pozele urcă pe serverele altcuiva</td><td class="yes">Nu, niciodată</td><td>La multe servicii online, da</td></tr>
          <tr><td>Credite sau poze numărate</td><td class="yes">Nu</td><td>Des, da</td></tr>
          <tr><td>Interfață și comenzi în română</td><td class="yes">Da</td><td>Rar</td></tr>
          <tr><td>Merge pe Mac, Android, iPhone</td><td>Nu, doar Windows 10/11</td><td>Depinde</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</section>`;
  pagina(rel, 'Preț program de reparat și mărit poze | BOBO Foto', 'Cât costă BOBO Foto: 30 de zile gratuit, cu toate funcțiile, apoi 49,45 € o singură dată. Fără abonament, fără poze numărate, pe 2 calculatoare.', body);
}

// ---------------------------------------------------------------- descărcare
function descarcare() {
  const rel = 'foto/descarcare/index.html';
  const R = '../../';
  const body = cap('Descărcare', 'Descarcă BOBO Foto pentru Windows', `Fișierul are ${fmtSize(cfg.descarcare.marime_octeti)}, pentru că are în el modelele AI care lucrează direct pe calculatorul tău. După instalare ai 30 de zile gratuit, cu toate funcțiile.`) + `
<section class="sec" id="descarcare">
  <div class="wrap">
    ${descarcareHtml(R)}
  </div>
</section>

<section class="sec alt" id="cerinte">
  <div class="wrap">
    <div class="g2">
      <div>
        <h2>De ce ai nevoie</h2>
        <ul class="feat">
          <li><strong>Windows 10 sau 11</strong>, pe 64 de biți.</li>
          <li><strong>Aproximativ 4 GB</strong> liberi pe disc pentru aplicație; la tablourile mari, spațiu cât de două ori fișierul final (aplicația îți spune dinainte).</li>
          <li><strong>Orice placă video</strong> pe Windows (NVIDIA, AMD, Intel). Fără placă video lucrează pe procesor, doar mai încet.</li>
          <li><strong>Merge și pe calculatoare modeste:</strong> lucrează pe bucăți. Un tablou de 300×200 cm a folosit sub 1 GB de memorie în teste.</li>
          <li><strong>Internet</strong> la pornirea probei sau la activare, apoi rar, pentru verificarea licenței: proba merge fără internet până la 7 zile, iar licența până la 12 luni.</li>
        </ul>
      </div>
      <div>
        <h2>Instalarea, pe scurt</h2>
        <ol class="vsteps">
          <li><div>Deschizi fișierul descărcat. Dacă apare <strong>„Windows a protejat computerul”</strong>, apeși „Mai multe informații”, apoi „Rulează oricum”.</div></li>
          <li><div>Alegi „Instalează doar pentru mine”, accepți licența și apeși Continuă până la Finalizează.</div></li>
          <li><div>La prima pornire apeși „Începe 30 de zile gratuit” sau „Am o cheie”. Aplicația te întreabă dacă ești de acord să citească codurile calculatorului, pentru probă și licență. Dacă alegi „Nu sunt de acord”, nu se trimite nimic, dar aplicația nu prelucrează poze.</div></li>
        </ol>
        <div class="cta" style="margin-top:18px"><a class="btn" href="../instalare/index.html">Tutorialul de instalare →</a><a class="btn ghost" href="../folosire/index.html">Cum se folosește →</a></div>
      </div>
    </div>
  </div>
</section>

<section class="sec">
  <div class="wrap">
    <h2>De ce apare avertismentul Windows?</h2>
    <p>Installerul nu e încă semnat digital cu un certificat de firmă, iar Windows arată acest ecran pentru orice program nou, nesemnat, pe care nu-l recunoaște încă. Nu înseamnă că fișierul are ceva rău. Poți verifica fișierul descărcat cu amprenta SHA-256 de mai sus.</p>
    <p>Aplicația e doar pentru Windows. Pentru Mac, Android sau iPhone nu există o versiune.</p>
  </div>
</section>`;
  pagina(rel, 'Descarcă programul de reparat poze vechi | BOBO Foto', `Descarcă BOBO Foto pentru Windows 10 și 11 (${fmtSize(cfg.descarcare.marime_octeti)}) și încearcă toate funcțiile 30 de zile, gratuit, fără card. Vezi cerințele și instalarea pe scurt.`, body);
}

// ---------------------------------------------------------------- întrebări frecvente
function intrebari() {
  const rel = 'foto/intrebari-frecvente/index.html';
  const q = (id, intrebare, raspuns) => `
    <details id="${id}">
      <summary>${intrebare}</summary>
      <div class="answer">${raspuns}</div>
    </details>`;
  const body = cap('Întrebări frecvente', 'Întrebări și răspunsuri', `Nu găsești răspunsul? Scrie-ne la <a href="mailto:${EMAIL}?subject=BOBO%20Foto">${EMAIL}</a> sau pe <a href="https://wa.me/${WA}" rel="noopener">WhatsApp</a>.`) + `
<section class="sec">
  <div class="wrap faq">
    <h2>Pozele și siguranța lor</h2>
    ${q('pozele-pleaca', 'Pozele mele ajung pe internet?', '<p>Nu. Prelucrarea și toate modelele AI rulează pe calculatorul tău. Aplicația folosește internetul doar pentru licență, după ce ești de acord (cheia, amprentele a 3 coduri ale calculatorului și versiunea programului), niciodată pentru poze. La certificarea opțională pleacă doar amprenta pozei, din care poza nu poate fi refăcută.</p>')}
    ${q('internet', 'Îmi trebuie internet ca să lucrez?', '<p>La pornirea probei sau la activare, apoi rar, pentru verificarea licenței: proba merge fără internet până la 7 zile, iar licența până la 12 luni de la ultima verificare. Pozele se lucrează oricum pe calculatorul tău. Există și activare complet fără internet, cu un cod de pe telefon.</p>')}
    ${q('blockchain', 'Pozele primesc semnătură în blockchain? Se vede pe poză?', '<p>Doar dacă vrei: după salvare apeși „Certifică lucrarea” și primești gratuit un certificat PDF și fișierul-dovadă .ots (OpenTimestamps, în Bitcoin). Certificatul îl vezi, îl tipărești și îl poți arăta oricui: <a href="../exemple/04-restaurata-color.jpg.certificat.pdf" target="_blank" rel="noopener">vezi un certificat real</a>.</p><p>Pe poză nu se pune niciun semn: orice semn i-ar schimba amprenta, iar dovada nu s-ar mai potrivi; în plus, un tablou nu trebuie să aibă semne pe el. Păstrează împreună poza, PDF-ul și fișierul .ots.</p>')}
    <h2>Poze vechi</h2>
    ${q('rambursare', 'Pot cere banii înapoi?', '<p>Da. În 14 zile de la cumpărare îți returnăm toată suma, fără să ne spui motivul: apeși <a href="../retragere/">Retrage-te din contract aici</a> sau ne scrii pe email ori pe WhatsApp, cu emailul folosit la plată. Cheia se oprește, iar pozele salvate rămân ale tale. Vezi <a href="../legal/termeni/">Termeni și condiții</a>.</p>')}
    ${q('zgarieturi', 'Repară singur zgârieturile?', '<p>Le găsește singur și le marchează cu roșu, iar tu verifici înainte să le șteargă: ce nu e zgârietură ștergi cu radiera, ce a scăpat pictezi cu o pensulă mică. Așa nu „repară” din greșeală un detaliu adevărat, cum ar fi marginea unui guler. Petele mari și colțurile rupte le pictezi tu cu pensula.</p>')}
    ${q('scanare', 'Cum scanez o poză veche?', '<p>La 300–600 dpi, color (chiar dacă poza e alb-negru), fără „îmbunătățiri” automate ale scannerului. Dacă nu ai scanner, o fotografiezi cu telefonul, drept, la lumină naturală, fără bliț. Mai multe poze pe o pagină de album? Aplicația le taie singură.</p>')}
    ${q('colorare', 'Culorile din colorare sunt cele reale?', '<p>Nu neapărat. Culorile sunt ghicite de AI după ce e în poză: cerul, pielea și iarba ies de obicei firesc, dar hainele pot ieși în altă culoare decât erau. Poți salva și varianta necolorată.</p>')}
    <h2>Tablouri și tipar</h2>
    ${q('ce-marime', 'Cât de mare pot face tabloul?', '<p>Până la 300×200 cm. Cât de mare iese bine depinde de poză: butoanele de mărime sunt verzi (iese foarte bine), galbene (iese bine) sau roșii (poza e prea mică pentru mărimea aceea).</p>')}
    ${q('canva', 'Merge fișierul în Canva?', '<p>Da. Alegi „pentru Canva”: JPG de cel mult 48 MB, iar aplicația scade singură DPI-ul ca să încapă.</p>')}
    ${q('cat-dureaza', 'Cât durează?', '<p>Depinde de mărime și de calculator. Pe un calculator din 2017, cu o placă video veche, un tablou de 40×50 cm dintr-o poză mică, cu zgârieturi reparate, fața refăcută și colorare, a durat în jur de 4 minute. Tablourile foarte mari durează mai mult; aplicația îți arată estimarea înainte să începi.</p>')}
    <h2>Licență și calculator</h2>
    ${q('dupa-proba', 'Ce se întâmplă după cele 30 de zile?', `<p>Pozele salvate rămân ale tale, fără semne. Pentru lucrări noi îți trebuie licența pe viață (${PRET}, o singură plată). Lipești cheia și lucrezi mai departe, fără reinstalare.</p>`)}
    ${q('calculatoare', 'Pe câte calculatoare merge licența?', '<p>Pe 2 deodată. O poți muta pe alt calculator din Setări → „Mută licența pe alt calculator” (de cel mult 4 ori pe an).</p>')}
    ${q('cheie-pierduta', 'Am pierdut cheia. Ce fac?', `<p>Scrie-ne la <a href="mailto:${EMAIL}?subject=BOBO%20Foto%20-%20cheie%20pierdut%C4%83">${EMAIL}</a> și o recuperăm din plată.</p>`)}
    ${q('mac-telefon', 'Merge pe Mac, Android sau iPhone?', '<p>Nu. BOBO Foto e doar pentru Windows 10 și 11, pe 64 de biți.</p>')}
    ${q('smartscreen', 'Windows spune „Windows a protejat computerul”. E periculos?', '<p>Nu. Apare pentru orice program nou, încă nesemnat digital. Apeși „Mai multe informații”, apoi „Rulează oricum”. Pașii, cu imagini, sunt în <a href="../instalare/index.html">tutorialul de instalare</a>.</p>')}
  </div>
</section>`;
  pagina(rel, 'Poze vechi, tablouri și tipar: întrebări | BOBO Foto', 'Ajung pozele pe internet? Cum scanez o poză veche? Cât de mare iese tabloul? Culorile sunt cele reale? Răspunsuri scurte despre BOBO Foto și licență.', body);
}

// ---------------------------------------------------------------- ghiduri dedicate fiecărui fel de client
function ghiduri() {
  const lista = GHIDURI.map(([slug, cine, titlu, rezumat]) => `
      <div class="box"><div class="eyebrow">${esc(cine)}</div><h3><a href="${slug}/index.html">${esc(titlu)}</a></h3><p>${esc(rezumat)}</p></div>`).join('');
  pagina('foto/ghiduri/index.html', 'Ghiduri: poze vechi, tablouri canvas, tipar | BOBO Foto', 'Ghiduri gratuite: cum repari și colorezi o poză veche, ce rezoluție trebuie pentru un tablou canvas, cum pregătești fișierul pentru tipografie sau Canva.',
    cap('Ghiduri', 'Ghiduri BOBO Foto', 'Repari poze vechi, alegi mărimea unui tablou sau pregătești fișierul pentru tipografie. Pașii, cu numere și exemple.') + `
<section class="sec"><div class="wrap"><div class="g3">${lista}
</div></div></section>`);

  const R3 = '../../../';
  const continut = {
    'poze-vechi-de-familie': `
      <p>Ai o poză veche, din album sau dintr-o ramă: zgâriată, cu praf, poate îndoită sau îngălbenită. Iată cum o repari și o faci tablou, fără să plece de pe calculatorul tău.</p>
      ${demoPozaVeche(R3)}
      <h2>1. Scanează sau fotografiază poza</h2>
      <p>Cel mai bine: scanner, 300–600 dpi, color (chiar dacă poza e alb-negru). Fără scanner: telefonul, drept deasupra pozei, la lumină naturală, fără bliț (vezi <a href="../scanare-poze-vechi-cu-telefonul/index.html">cum scanezi poze vechi cu telefonul, fără reflexii</a>). Mai multe poze pe o pagină de album? Alege „✂️ Am scanat mai multe poze pe o pagină — taie-le”.</p>
      <h2>2. Zgârieturile și praful</h2>
      <p>Alege „Șterge ceva”, apoi <strong>🩹 Găsește zgârieturile și praful</strong>. Aplicația le marchează cu roșu. Verifică: ce nu e zgârietură ștergi cu Radiera, ce a scăpat sau e mai lat (un colț rupt, o pată) pictezi cu pensula. Apoi apasă „Șterge acum”.</p>
      <h2>3. Fețele</h2>
      <p>Alege „Refă fețele” și mută glisorul până arată firesc. Vezi înainte și după. Pozele foarte vechi arată bine cu o putere medie.</p>
      <h2>4. Culori (dacă vrei)</h2>
      <p>Bifează „🎨 Colorează poza alb-negru”. Culorile sunt ghicite de AI: pielea și cerul ies de obicei firesc, hainele pot ieși în altă culoare decât erau. Poți salva ambele variante. Detalii: <a href="../cum-colorezi-o-poza-alb-negru/index.html">cum colorezi o poză alb-negru</a>.</p>
      <h2>5. Tabloul</h2>
      <p>„Fă un tablou”, alegi mărimea (verde = iese foarte bine), pânză sau hârtie, apoi Salvează: JPG pentru Canva sau TIFF pentru tipografie. Câți pixeli îți trebuie pentru fiecare mărime vezi în <a href="../rezolutie-poza-tablou-canvas/index.html">tabelul cu rezoluții</a>.</p>
      <h2>6. Certificatul (opțional)</h2>
      <p>Pentru arhiva familiei: „🔏 Certifică lucrarea” îți dă un certificat PDF și o dovadă în blockchain că lucrarea exista la acea dată. Pe poză nu se pune nimic. Așa arată certificatul pentru poza de mai sus:</p>
      <figure class="figure"><a href="${R3}foto/exemple/04-restaurata-color.jpg.certificat.pdf" target="_blank" rel="noopener"><img src="${R3}foto/img/certificat-blockchain.jpg" alt="Certificatul PDF de anterioritate al pozei restaurate" loading="lazy"></a><figcaption>Certificatul real al pozei restaurate (OpenTimestamps, Bitcoin). <a href="${R3}foto/exemple/04-restaurata-color.jpg.certificat.pdf" target="_blank" rel="noopener">Deschide PDF-ul</a></figcaption></figure>`,
    'fotografi-de-nunta': `
      <p>Mirii vor poza preferată pe pânză, mare, deasupra canapelei. Sau un triptic. Fișierul de pe aparat e bun, dar decupajul dorit e mic. BOBO Foto îl mărește fără să se vadă pixelii, iar pozele clienților rămân în calculatorul tău: nu le urci pe niciun server, ceea ce contează pentru protecția datelor (GDPR).</p>
      <h2>Tablou sau triptic</h2>
      <ul class="feat">
        <li>„Fă un tablou”, alegi mărimea; pentru triptic scrii pur și simplu „triptic 150x100 pe pânză”.</li>
        <li>Margine pentru ramă: din poză sau <strong>oglindită</strong>, ca mirii să rămână întregi pe față.</li>
        <li>Fișierele RAW (CR2, CR3, NEF, ARW, DNG, RAF și altele) se deschid direct.</li>
      </ul>
      <h2>Fețe clare la mărimi mari</h2>
      <p>La grupuri mari, fețele din spate sunt mici. „Refă fețele” le face clare, păstrând aceiași oameni; vezi înainte și după, de aproape, la mărimea de pe tablou.</p>
      <h2>Fundal și curățenie</h2>
      <p>Un stâlp, un cablu, o persoană care a intrat în cadru: pictezi peste ele și dispar. Fundalul poate deveni estompat, ca la un portret.</p>
      <h2>Mai multe poze deodată</h2>
      <p>Alegi toate pozele pentru album; se fac cu aceeași rețetă, una după alta, iar încadrarea rămâne separată pentru fiecare.</p>
      <h2>Exemplu: triptic de 150×100 cm</h2>
      <p>Trei panouri egale înseamnă 50×100 cm fiecare. La 150 DPI, imaginea întreagă are nevoie de 8858×5906 pixeli, fără margini. O poză de 6000×4000 pixeli trebuie deci mărită de aproape 1,5 ori. Dacă din ea păstrezi doar jumătate din lățime, trebuie mărită de aproape 3 ori.</p>
      <p>Spune-i clientului și cât loc ocupă pe perete. Cu 3 cm între panouri, tripticul are 156 cm lățime, nu 150.</p>
      <h2>Ce verifici înainte să trimiți la tipar</h2>
      <ul class="feat">
        <li><strong>Tăietura dintre panouri</strong> să nu treacă printr-o față sau prin mâinile cu verighete.</li>
        <li><strong>Capetele și buchetul</strong> să nu cadă pe banda care se îndoaie pe ramă. Dacă sunt aproape, alegi margine oglindită.</li>
        <li><strong>Fețele refăcute</strong> să semene cu oamenii. Mirii observă imediat. Dacă o față s-a schimbat, lași o putere mai mică.</li>
        <li><strong>Mărimea finală și materialul</strong> le confirmi în scris cu clientul, înainte de comandă.</li>
      </ul>
      <p>Mai departe: <a href="../rezolutie-poza-tablou-canvas/index.html">câți pixeli trebuie pentru fiecare mărime de tablou</a> și <a href="../tipografii-si-centre-foto/index.html">cum arată fișierul corect pentru tipar</a>.</p>`,
    'biserici-si-parohii': `
      <p>Portretul preotului de acum 80 de ani, poza de la sfințirea bisericii, ctitorii din tabloul votiv fotografiat: pentru sala parohială, pentru o expoziție la hram sau pentru monografia parohiei. BOBO Foto le repară și le mărește, fără ca fotografiile arhivei să plece din calculatorul parohiei.</p>
      <h2>Fotografii de arhivă</h2>
      <ul class="feat">
        <li>Zgârieturile, praful și îndoiturile: <strong>🩹 Găsește zgârieturile și praful</strong>, verificați marcajul, apoi „Șterge acum”.</li>
        <li>Fețele șterse de vreme: „Refă fețele”.</li>
        <li>Pagini întregi de album scanate: aplicația taie singură fiecare poză.</li>
        <li>Colorare, dacă vreți o variantă color pentru expoziție (culorile sunt ghicite de AI; păstrați și originalul).</li>
      </ul>
      <h2>Tablouri și panouri pentru expoziții</h2>
      <p>Spuneți mărimea, de exemplu „tablou 60x90 pe pânză” sau „poster 70x100”, iar aplicația face fișierul pentru tipografie, cu DPI-ul potrivit.</p>
      <h2>Dovadă de dată pentru arhivă</h2>
      <p>„🔏 Certifică lucrarea” dă gratuit un certificat PDF și o dovadă OpenTimestamps (Bitcoin) că fișierul exista la acea dată. Pentru arhivă: păstrați împreună fotografia, PDF-ul și fișierul .ots.</p>
      <h2>Ordinea bună pentru o expoziție sau o monografie</h2>
      <ol class="vsteps">
        <li><div><strong>Notați ce se știe despre fiecare fotografie</strong> înainte să o scanați: cine apare, unde, anul, cine a dat-o. Ce nu e sigur scrieți cu semnul întrebării.</div></li>
        <li><div><strong>Scanați</strong> la 600 DPI, color, fără corecturi automate. Dacă fotografia are ceva scris pe spate, scanați și spatele.</div></li>
        <li><div><strong>Dați fișierelor nume clare,</strong> de exemplu „1938-sfintire-biserica-01.tif”. Anul pus primul le ține în ordine.</div></li>
        <li><div><strong>Lucrați pe o copie.</strong> Scanarea neatinsă rămâne în arhivă.</div></li>
        <li><div><strong>Reparați, apoi arătați rezultatul</strong> cuiva care i-a cunoscut pe oameni. O față refăcută trebuie să semene, nu doar să fie clară.</div></li>
        <li><div><strong>Scrieți sub imagine ce s-a schimbat:</strong> „restaurată digital” sau „colorată digital”.</div></li>
      </ol>
      <p>Înainte de tipărire întrebați cine a făcut fotografia și cine a dat-o, dacă se știe. Pentru portretele oamenilor în viață cereți-le acordul.</p>
      <p>Vedeți și <a href="../scanare-poze-vechi-cu-telefonul/index.html">cum fotografiați pozele care nu pot fi scoase din album</a> și <a href="../cum-colorezi-o-poza-alb-negru/index.html">cât de adevărate sunt culorile adăugate</a>.</p>
      <p class="small muted">Pentru parohii: o licență (${PRET}, o singură dată) merge pe 2 calculatoare, de exemplu cel al parohiei și cel al celui care face monografia.</p>`,
    'tipografii-si-centre-foto': `
      <p>Clientul vine cu o poză de pe telefon și vrea tablou 100×70. Cu BOBO Foto vezi pe loc dacă poza ajunge și faci fișierul corect, fără să-l urci pe vreun server și fără să plătești pe fiecare poză.</p>
      <h2>Răspunsul pe loc: ajunge poza?</h2>
      <p>Butoanele de mărime sunt <strong>verzi</strong> (iese foarte bine), <strong>galbene</strong> (iese bine) sau <strong>roșii</strong> (poza e prea mică). Aplicația te avertizează când o poză ar trebui mărită de prea multe ori pentru o calitate cinstită.</p>
      <h2>Fișierul corect pentru tipar</h2>
      <ul class="feat">
        <li>DPI automat după mărime (300 până la 45 cm, 240 până la 90 cm, 200 până la 150 cm, 150 peste) sau fix: 100–300.</li>
        <li>Margine pentru ramă (implicit 3 cm), din poză sau oglindită.</li>
        <li>Panouri: de la 1 la 5 (triptic = 3), fiecare panou în fișierul lui.</li>
        <li>TIFF sau JPG sRGB, cu limita de MB aleasă; DPI scris în fișier.</li>
        <li>„Arată-mi de aproape cum va arăta tipărit”: o bucată la mărimea reală, ca să-i arăți clientului.</li>
      </ul>
      <h2>Comenzi scurte</h2>
      <p>„60x90 cu 4 cm pentru ramă, margine oglindită”, „200 dpi”, „tiff”: scrii, vezi planul, apeși „Fă asta”.</p>
      <h2>Exemplu: clientul vrea 100×70 dintr-o poză de telefon</h2>
      <p>Poza are 4000×3000 pixeli. Tabloul de 100×70 cm e mai lat decât poza, deci se taie puțin sus și jos: rămân 4000×2800 pixeli. Pe 100 cm asta înseamnă 102 DPI reali. Ca să ajungi la 150 DPI, îți trebuie 5906×4134 pixeli, adică o mărire de aproape 1,5 ori. E o lucrare obișnuită, dacă poza e clară. Lăsată pe automat, aplicația alege 200 DPI la mărimea asta, adică 7874×5512 pixeli și o mărire de aproape 2 ori.</p>
      <p>Aceeași poză primită la 1600×1200 pixeli are doar 41 DPI pe 100 cm și ar trebui mărită de 3,7 ori. Aici întrebi întâi de <a href="../poza-de-pe-whatsapp-pentru-tipar/index.html">fișierul original</a>.</p>
      <h2>Cinci întrebări la preluarea comenzii</h2>
      <ol class="vsteps">
        <li><div>Este fișierul original, din telefon sau din aparat, ori o poză primită pe mesagerie?</div></li>
        <li><div>Ce mărime are fața tabloului, fără marginea care se îndoaie?</div></li>
        <li><div>Marginea se ia din poză sau se face oglindită?</div></li>
        <li><div>Ce are voie să se taie, dacă proporțiile nu se potrivesc?</div></li>
        <li><div>La mai multe panouri: câte sunt și cât spațiu rămâne între ele pe perete?</div></li>
      </ol>
      <p>Tabelul cu pixelii pentru fiecare mărime e în ghidul <a href="../rezolutie-poza-tablou-canvas/index.html">ce rezoluție trebuie să aibă poza pentru un tablou</a>. Îl poți trimite și clientului.</p>`,
    'poster-canva-din-poza-de-telefon': `
      <p>Ai o poză de pe telefon sau un story salvat și vrei un poster în Canva. Dacă o pui direct, la mărime mare se văd pixelii. BOBO Foto o mărește întâi și îți dă un fișier care încape în Canva.</p>
      <h2>Pașii</h2>
      <ol class="vsteps">
        <li><div>Deschizi poza. Dacă e un story cu benzi negre sau albe sus și jos, scrie „taie benzile de story”.</div></li>
        <li><div>Scrii, de exemplu, „fă-o poster 50x70 pentru Canva”. Vezi planul și apeși „Fă asta”.</div></li>
        <li><div>Verifici de aproape și salvezi. Fișierul e JPG de cel mult 48 MB, limita Canva; aplicația scade singură DPI-ul ca să încapă.</div></li>
        <li><div>În Canva, încarci fișierul și îl pui pe toată pagina posterului.</div></li>
      </ol>
      <h2>Texte și emoji de pe story</h2>
      <p>Textele albe și etichetele le poate găsi singur: „Șterge ceva” → „🔎 Găsește automat texte și etichete”, verifici, apoi „Șterge acum”.</p>
      <h2>Câți pixeli are nevoie posterul</h2>
      <div class="table-wrap"><table class="cmp">
        <thead><tr><th>Posterul</th><th>150 DPI</th><th>300 DPI</th></tr></thead>
        <tbody>
          <tr><td>A4 (21×29,7 cm)</td><td>1240×1754</td><td>2480×3508</td></tr>
          <tr><td>A3 (29,7×42 cm)</td><td>1754×2480</td><td>3508×4961</td></tr>
          <tr><td>50×70 cm</td><td>2953×4134</td><td>5906×8268</td></tr>
          <tr><td>70×100 cm</td><td>4134×5906</td><td>8268×11811</td></tr>
        </tbody>
      </table></div>
      <p>Un exemplu: un story de 1080×1920 pixeli ajunge pentru un A4 la 130 DPI. Pentru 50×70 cm la 150 DPI trebuie mărit de aproape 3 ori. În plus, story-ul e mai înalt și mai îngust decât posterul, așa că o parte din sus sau din jos se taie. Alege tu ce rămâne.</p>
      <h2>Greșeli care strică posterul</h2>
      <ul class="feat">
        <li><strong>Faci documentul Canva la altă mărime.</strong> Alege întâi mărimea reală a posterului, apoi încarcă poza.</li>
        <li><strong>Mărești poza în Canva după ce ai încărcat-o.</strong> Dacă o tragi mult peste margini, rămân mai puțini pixeli pentru fiecare centimetru.</li>
        <li><strong>Pui textul lipit de margine.</strong> La tăierea hârtiei se poate pierde o fâșie subțire. Lasă loc liber și întreabă tipografia cât îi trebuie.</li>
        <li><strong>Folosești o captură de ecran.</strong> Caută poza originală în galerie sau cere-o de la cine a făcut-o.</li>
      </ul>
      <p>Poza ți-a fost trimisă prin mesagerie? Vezi <a href="../poza-de-pe-whatsapp-pentru-tipar/index.html">ce faci cu o poză de pe WhatsApp prea mică pentru tipar</a>. Pentru pânză, citește <a href="../rezolutie-poza-tablou-canvas/index.html">ce rezoluție trebuie la un tablou canvas</a>.</p>`,
    'rezolutie-poza-tablou-canvas': `
      <p>Răspunsul scurt: pentru un tablou de 60×90 cm la 150 DPI îți trebuie 3543×5315 pixeli, iar la 200 DPI, 4724×7087. Contează numărul de pixeli, nu câți MB are fișierul. Mai jos ai tabelul pe mărimi, formula și ce poți face când poza e prea mică.</p>
      <h2>Câți pixeli îți trebuie, pe mărimi</h2>
      <div class="table-wrap"><table class="cmp">
        <thead><tr><th>Tabloul</th><th>150 DPI</th><th>200 DPI</th><th>300 DPI</th></tr></thead>
        <tbody>
          <tr><td>30×40 cm</td><td>1772×2362</td><td>2362×3150</td><td>3543×4724</td></tr>
          <tr><td>40×60 cm</td><td>2362×3543</td><td>3150×4724</td><td>4724×7087</td></tr>
          <tr><td>50×70 cm</td><td>2953×4134</td><td>3937×5512</td><td>5906×8268</td></tr>
          <tr><td>60×90 cm</td><td>3543×5315</td><td>4724×7087</td><td>7087×10630</td></tr>
          <tr><td>70×100 cm</td><td>4134×5906</td><td>5512×7874</td><td>8268×11811</td></tr>
          <tr><td>80×120 cm</td><td>4724×7087</td><td>6299×9449</td><td>9449×14173</td></tr>
          <tr><td>100×150 cm</td><td>5906×8858</td><td>7874×11811</td><td>11811×17717</td></tr>
        </tbody>
      </table></div>
      <p class="small muted">Valorile sunt calculate cu formula de mai jos și rotunjite, fără marginea care se îndoaie pe ramă.</p>
      <h2>Formula, pentru orice mărime</h2>
      <p><strong>Pixeli = centimetri ÷ 2,54 × DPI.</strong> DPI înseamnă câte puncte se tipăresc pe un inch, adică pe 2,54 cm. Pentru o latură de 90 cm la 150 DPI: 90 ÷ 2,54 × 150 = 5315 pixeli.</p>
      <p>Merge și invers, ca să afli cât de mare poți tipări: pixeli ÷ DPI × 2,54. O poză de 4000×3000 pixeli dă cam 68×51 cm la 150 DPI sau 34×25 cm la 300 DPI.</p>
      <h2>Ce DPI alegi</h2>
      <p>Întâi întreabă tipografia: ea știe ce cere imprimanta și pânza ei. Ca reper, un tablou mare se privește de la distanță, deci are nevoie de mai puține puncte decât o poză ținută în mână. BOBO Foto alege singur așa: 300 DPI până la 45 cm, 240 până la 90 cm, 200 până la 150 cm și 150 peste. Poți pune și tu un DPI fix.</p>
      <h2>Nu uita marginea pentru ramă</h2>
      <p>La pânza întinsă pe ramă, o parte din imagine se îndoaie pe lateral. Cu 3 cm de fiecare parte, un tablou de 60×90 cm are nevoie de un fișier de 66×96 cm. La 150 DPI asta înseamnă 3898×5669 pixeli. Dacă ai un cap sau un text aproape de margine, cere marginea oglindită: lateralul se face din imaginea reflectată, iar poza rămâne întreagă pe față.</p>
      <p>În BOBO Foto alegi la „Marginea ramei”. Cu <strong>„oglindită”</strong>, fișierul iese de 66×96 cm și toată poza rămâne în față. Cu <strong>„din poză”</strong>, fișierul rămâne de 60×90 cm și cei 3 cm care se îndoaie se iau din poză, deci în față se văd 54×84 cm. Întreabă tipografia ce fel de fișier vrea.</p>
      <h2>Cum afli câți pixeli are poza</h2>
      <ol class="vsteps">
        <li><div>În Windows, clic dreapta pe fișier → Proprietăți → Detalii. Cauți „Dimensiuni”, „Lățime” și „Înălțime”.</div></li>
        <li><div>Compari cu tabelul. Dacă tabloul are alte proporții decât poza, o parte se taie, așa că numeri doar pixelii care rămân.</div></li>
        <li><div>Verifici și claritatea: mărești poza pe ecran și te uiți la ochi. O poză mișcată rămâne mișcată, oricâți pixeli ar avea.</div></li>
      </ol>
      <h2>Poza e prea mică. Ce faci?</h2>
      <ul class="feat">
        <li><strong>Caută originalul.</strong> Poza primită prin mesagerie sau salvată de pe o rețea socială poate fi mai mică decât cea făcută de telefon. Cere fișierul original de la cine a făcut-o. Pașii sunt în ghidul despre <a href="../poza-de-pe-whatsapp-pentru-tipar/index.html">poza de pe WhatsApp prea mică pentru tipar</a>.</li>
        <li><strong>Scanează din nou,</strong> dacă e pe hârtie. O poză de 9×13 cm dă 1063×1535 pixeli la 300 DPI și 2126×3071 la 600 DPI.</li>
        <li><strong>Alege un tablou mai mic</strong> sau tipărește cu DPI mai mic, dacă tipografia e de acord.</li>
        <li><strong>Mărește poza cu un program care adaugă pixeli noi.</strong> Nu schimba doar numărul DPI din fișier: numărul de pixeli rămâne același.</li>
      </ul>
      <h2>Cum te ajută BOBO Foto</h2>
      <p>Deschizi poza și vezi pe loc câți pixeli are și dacă e clară. La „Fă un tablou din poză”, fiecare mărime are o culoare: verde iese foarte bine, galben iese bine, roșu înseamnă că poza e prea mică. Aplicația desenează pixeli noi, adaugă marginea pentru ramă și salvează JPG sau TIFF.</p>
      <figure class="figure"><img src="${R3}foto/img/07-pas2-fa-un-tablou.jpg" alt="Mărimile de tablou din BOBO Foto, cu butoane verzi și galbene după cât de bine iese poza" loading="lazy"><figcaption>Culoarea butonului îți spune dacă poza ajunge pentru mărimea aleasă.</figcaption></figure>
      <p>Pixelii noi sunt desenați de AI. Pentru o poză foarte mică rezultatul poate fi doar aproximativ, de aceea apeși „Arată-mi de aproape cum va arăta tipărit” înainte să comanzi. Totul se face pe calculatorul tău, fără să urci poza undeva.</p>
      <p>Mai departe: <a href="../tipografii-si-centre-foto/index.html">cum arată fișierul corect pentru tipar</a> și <a href="../poze-vechi-de-familie/index.html">cum repari o poză veche înainte de tablou</a>.</p>`,
    'cum-colorezi-o-poza-alb-negru': `
      <p>O poză alb-negru se poate colora automat, cu un program care ghicește culorile, sau manual, zonă cu zonă, într-un editor foto. Automat durează puțin și nu cere pricepere. Manual durează mult, dar alegi tu fiecare culoare. În ambele cazuri, rezultatul depinde de cât de curată e poza de la care pornești.</p>
      <h2>1. Începe cu o copie bună</h2>
      <ul class="feat">
        <li>Scanează la 300–600 DPI, <strong>color</strong>, chiar dacă poza e alb-negru. Oprește „îmbunătățirile” automate ale scannerului.</li>
        <li>Fără scanner, fotografiaz-o cu telefonul, drept de deasupra, la lumină naturală, fără bliț. Vezi <a href="../scanare-poze-vechi-cu-telefonul/index.html">cum scapi de reflexii</a>.</li>
        <li>Păstrează fișierul scanat așa cum e. Lucrezi pe o copie, iar originalul rămâne în arhivă.</li>
      </ul>
      <h2>2. Repară înainte să colorezi</h2>
      <p>O zgârietură albă sau o pată poate fi luată drept parte din haină ori din față. De aceea ordinea bună este: zgârieturi și praf, apoi fețe, apoi culoare.</p>
      <p>În BOBO Foto alegi „Șterge ceva din poză”, apoi „Găsește zgârieturile și praful”. Aplicația le marchează cu roșu. Tu ștergi cu radiera marcajul de pe ce nu e zgârietură, pictezi ce a scăpat și apeși „Șterge acum”. Pentru chipuri alegi „Refă fețele” și cauți o putere la care omul arată ca el. La o poză de familie, asemănarea contează mai mult decât claritatea.</p>
      <h2>3. Colorează</h2>
      <ol class="vsteps">
        <li><div>La pasul „Ce vrei să faci?” alegi „Colorează o poză alb-negru sau schimbă fundalul”.</div></li>
        <li><div>Bifezi „Colorează poza alb-negru”. Fundalul îl lași pe „păstrează-l”.</div></li>
        <li><div>Apeși „Mai departe” și compari înainte și după.</div></li>
        <li><div>Salvezi varianta color. Salvează separat și varianta reparată, necolorată.</div></li>
      </ol>
      <p>Poți și să scrii direct ce vrei: „colorează poza veche și fă-o tablou 40x60”. Vezi planul, apoi apeși „Fă asta”.</p>
      <figure class="figure"><img src="${R3}foto/img/poza-veche-detaliu.jpg" alt="Fața dintr-o poză veche: înainte, reparată alb-negru și colorată" loading="lazy"><figcaption>Aceeași față înainte, reparată și colorată. ${NOTA_DEMO}</figcaption></figure>
      <h2>Sunt culorile adevărate?</h2>
      <p>Nu neapărat. O poză alb-negru păstrează cât de luminos era un lucru, nu ce culoare avea. O rochie roșie și una verde pot ieși în același gri. Programul ghicește după ce vede în imagine: pielea, cerul și iarba ies de obicei firesc, dar hainele pot ieși în altă culoare decât erau.</p>
      <h2>Ce verifici la final</h2>
      <ul class="feat">
        <li><strong>Pielea:</strong> fața, gâtul și mâinile aceluiași om ar trebui să aibă nuanțe apropiate.</li>
        <li><strong>Marginile:</strong> culoarea hainei să nu treacă pe piele sau pe fundal.</li>
        <li><strong>Obiectele cunoscute:</strong> uniforme, steaguri, costume populare. Dacă știi culoarea reală și a ieșit alta, nu prezenta poza ca document fidel.</li>
        <li><strong>Amintirile familiei:</strong> întreabă-i pe cei mai în vârstă ce culoare avea rochia sau casa și notează răspunsul lângă poză.</li>
      </ul>
      <p>Dacă vrei neapărat o anumită culoare la o haină, o pictezi manual într-un editor foto cu straturi. Pentru o expoziție sau o monografie, scrie sub imagine „colorată digital” și arată, dacă poți, și originalul.</p>
      <h2>Unde ajunge poza ta</h2>
      <p>La un serviciu online, poza se trimite pe serverul lui, așa că citește întâi ce face cu fișierele. BOBO Foto colorează pe calculatorul tău, cu Windows 10 sau 11, iar poza nu pleacă nicăieri.</p>
      <p>Vrei să o pui pe perete? Vezi <a href="../rezolutie-poza-tablou-canvas/index.html">ce rezoluție îți trebuie pentru tablou</a> și <a href="../poze-vechi-de-familie/index.html">toți pașii pentru o poză veche de familie</a>.</p>`,
    'scanare-poze-vechi-cu-telefonul': `
      <p>Pune poza pe masă, lângă o fereastră fără soare direct, stinge becul din tavan și fotografiaz-o de deasupra, fără bliț. Așa scapi de cele mai multe reflexii. Restul ține de cât de aproape stai și de cât de drept ții telefonul.</p>
      <h2>De ce apare luciul</h2>
      <p>Hârtia foto lucioasă se poartă ca o oglindă. Dacă vezi în poză o pată albă, telefonul prinde imaginea unui bec, a ferestrei sau chiar a ecranului lui. Nu muta poza la întâmplare. Mută lumina: trebuie să vină din lateral, nu din spatele telefonului.</p>
      <ul class="feat">
        <li><strong>Fereastra</strong> să fie într-o parte, iar soarele să nu bată direct pe poză.</li>
        <li><strong>Blițul și becul din tavan</strong> stau stinse.</li>
        <li><strong>Un carton negru</strong> cu o gaură pentru cameră, ținut sub telefon, ascunde reflexia telefonului și a mâinilor.</li>
        <li><strong>Poza din ramă</strong> are sticlă, deci reflexii în plus. Scoate-o din ramă doar dacă iese ușor. Dacă e lipită de sticlă, nu trage de ea.</li>
      </ul>
      <h2>Pașii</h2>
      <ol class="vsteps">
        <li><div>Șterge lentila telefonului. Praful de pe poză îl iei cu o pensulă moale și uscată. Nu folosi apă sau soluții.</div></li>
        <li><div>Așază poza pe o suprafață simplă, de altă culoare decât marginea ei. Dacă e curbată, nu o forța.</div></li>
        <li><div>Pornește grila camerei și ține telefonul paralel cu masa. Dacă marginile pozei ies în formă de trapez, telefonul e înclinat.</div></li>
        <li><div>Umple cadrul cu poza, dar lasă puțin loc pe margini. Nu folosi zoomul digital. Dacă telefonul nu mai focalizează, ridică-l puțin.</div></li>
        <li><div>Atinge ecranul pe o față, ca să focalizeze acolo. Declanșează cu temporizatorul, ca să nu miști telefonul.</div></li>
        <li><div>Fă trei cadre, apoi mărește-le pe ecran și păstrează-l pe cel mai clar.</div></li>
      </ol>
      <h2>Câți pixeli îți rămân</h2>
      <p>Să zicem că telefonul face poze de 4000×3000 pixeli. Dacă o poză de 10×15 cm ocupă 80% din lungimea cadrului, latura ei de 15 cm primește 3200 de pixeli. Asta înseamnă cam 540 DPI, aproape cât un scanner pus la 600.</p>
      <p>Dacă fotografiezi patru poze de 10×15 deodată, aceeași latură primește doar 1600 de pixeli, adică în jur de 270 DPI. Ajunge pentru ecran și pentru o copie la aceeași mărime, dar nu pentru un tablou mare.</p>
      <div class="table-wrap"><table class="cmp">
        <thead><tr><th>Poza de pe hârtie</th><th>300 DPI</th><th>600 DPI</th></tr></thead>
        <tbody>
          <tr><td>6×9 cm</td><td>709×1063</td><td>1417×2126</td></tr>
          <tr><td>9×13 cm</td><td>1063×1535</td><td>2126×3071</td></tr>
          <tr><td>10×15 cm</td><td>1181×1772</td><td>2362×3543</td></tr>
          <tr><td>13×18 cm</td><td>1535×2126</td><td>3071×4252</td></tr>
        </tbody>
      </table></div>
      <p class="small muted">Pixelii pe care îi are poza singură, după ce tai marginile. Calcul: centimetri ÷ 2,54 × DPI.</p>
      <h2>Telefon sau scanner?</h2>
      <ul class="feat">
        <li><strong>Telefonul</strong> e bun pentru albume cu poze lipite, poze înrămate și când ești în vizită la rude, cu albumul în față.</li>
        <li><strong>Scannerul</strong> e mai bun pentru pozele mici, pentru cele din care vrei un tablou și când ai multe de făcut. Lumina e aceeași la fiecare. Alege 600 DPI, color, chiar dacă poza e alb-negru.</li>
      </ul>
      <p>Dacă ai doar câteva poze importante, un centru foto ți le poate scana. Întreabă înainte la ce DPI le face.</p>
      <h2>Nu pierde povestea</h2>
      <p>Întoarce poza. Pe spate scrie uneori anul, locul sau numele. Fotografiază și spatele, imediat după față, apoi redenumește fișierele: „1962-nunta-bunici-fata” și „1962-nunta-bunici-spate”. Păstrează fișierul original neatins și o copie pe alt disc.</p>
      <h2>Ce faci mai departe pe calculator</h2>
      <p>Trimite fișierele prin cablu sau într-un fel care nu le micșorează. În BOBO Foto, pe Windows, tragi pozele în fereastră. Merg și cele HEIC, de pe iPhone; dacă nu se deschid, instalezi gratuit „HEIF Image Extensions” din Microsoft Store. Dacă ai prins mai multe poze într-un cadru, apeși „Am scanat mai multe poze pe o pagină” și fiecare ajunge în fișierul ei. Programul poate îndrepta pozele strâmbe și corecta lumina.</p>
      <p>Luciul puternic nu se repară la fel de bine. Unde e pată albă, detaliul lipsește din fotografie. E mai simplu să refaci poza decât să inventezi ce era sub reflexie.</p>
      <p>Urmează reparația: <a href="../poze-vechi-de-familie/index.html">cum scoți zgârieturile și refaci fețele</a>, apoi, dacă vrei, <a href="../cum-colorezi-o-poza-alb-negru/index.html">cum colorezi poza</a>.</p>`,
    'poza-de-pe-whatsapp-pentru-tipar': `
      <p>Cere întâi fișierul original. Aplicațiile de mesagerie micșorează de obicei pozele, ca să se trimită repede, iar detaliile pierdute nu se mai întorc. Abia dacă originalul nu mai există are rost să mărești poza primită.</p>
      <h2>1. Vezi câți pixeli ai primit</h2>
      <p>Salvează poza pe calculator. În Windows, clic dreapta pe fișier → Proprietăți → Detalii. Te interesează lățimea și înălțimea, nu câți MB are fișierul.</p>
      <p>Nu lucra după o captură de ecran a conversației. Are doar pixelii ecranului și prinde și marginile aplicației.</p>
      <h2>2. Cere originalul</h2>
      <p>Omul care a făcut poza are probabil fișierul mare în galerie. Îi poți trimite mesajul acesta:</p>
      <blockquote><p>Vreau să tipăresc poza asta mare. Mi-o poți trimite, te rog, ca document, nu ca poză? În WhatsApp apeși pe agrafă (pe iPhone, pe „+”), apoi „Document”, și alegi fișierul. Merge și pe email. Nu face captură de ecran.</p></blockquote>
      <p>Denumirile din aplicație se pot schimba. De aceea, când primești fișierul, compară din nou numărul de pixeli. Dacă a crescut, ai primit o variantă mai bună. Dacă poza a trecut prin mai multe conversații, mergi înapoi până la cine a făcut-o.</p>
      <h2>3. Cât de mare o poți tipări așa cum e</h2>
      <p>Formula este: pixeli ÷ DPI × 2,54 = centimetri. Să luăm o poză de 1600×1200 pixeli:</p>
      <ul class="feat">
        <li>la 300 DPI, potrivit pentru o poză ținută în mână: aproximativ 13,5×10 cm;</li>
        <li>la 150 DPI, folosit la tablouri privite de la distanță: aproximativ 27×20 cm.</li>
      </ul>
      <p>Pentru o poză de album ajunge și fără mărire. Pentru un tablou deasupra canapelei, nu.</p>
      <h2>4. De câte ori ar trebui mărită</h2>
      <div class="table-wrap"><table class="cmp">
        <thead><tr><th>Tabloul</th><th>Pixeli la 150 DPI</th><th>Mărire de la 1600×1200</th></tr></thead>
        <tbody>
          <tr><td>40×30 cm</td><td>2362×1772</td><td>de 1,5 ori</td></tr>
          <tr><td>60×45 cm</td><td>3543×2657</td><td>de 2,2 ori</td></tr>
          <tr><td>80×60 cm</td><td>4724×3543</td><td>de 3 ori</td></tr>
          <tr><td>100×75 cm</td><td>5906×4429</td><td>de 3,7 ori</td></tr>
        </tbody>
      </table></div>
      <p>Cu cât mărești mai mult, cu atât programul inventează mai mult. Un peisaj suportă asta mai ușor decât un grup în care fiecare față are câțiva zeci de pixeli.</p>
      <h2>5. Mică sau neclară? Nu e același lucru</h2>
      <ul class="feat">
        <li><strong>Mică, dar clară:</strong> la mărime normală arată bine. O poți mări.</li>
        <li><strong>Cu pătrățele în jurul contururilor:</strong> a fost comprimată mult. Caută altă variantă înainte să o mărești.</li>
        <li><strong>Mișcată sau focalizată greșit:</strong> mărirea nu o repară. Alege alt cadru din aceeași zi.</li>
      </ul>
      <h2>6. Cum o mărești în BOBO Foto</h2>
      <ol class="vsteps">
        <li><div>Tragi poza în fereastră. Sub ea vezi mărimea în pixeli, claritatea și câte fețe a găsit.</div></li>
        <li><div>Alegi „Fă un tablou din poză” și mărimea. Verde înseamnă că iese foarte bine, galben că iese bine, roșu că poza e prea mică.</div></li>
        <li><div>Compari înainte și după, apoi apeși „Arată-mi de aproape cum va arăta tipărit”. Te uiți la ochi, la păr și la text.</div></li>
        <li><div>Dacă fețele sunt neclare, încerci „Refă fețele”, cu o putere la care oamenii seamănă cu ei.</div></li>
      </ol>
      <p>Vrei doar o poză mai mare, fără tablou? „Mărește poza” o face de 2, 4, 8 sau 16 ori. Totul se lucrează pe calculatorul tău, cu Windows 10 sau 11, fără să urci poza undeva.</p>
      <figure class="figure"><img src="${R3}foto/img/inainte-dupa-comparatie.jpg" alt="Aceeași zonă dintr-o poză mică: mărită simplu și mărită cu BOBO Foto" loading="lazy"><figcaption>O poză de 450×300 pixeli, mărită simplu și mărită cu BOBO Foto la 1800×1200.</figcaption></figure>
      <h2>7. Dacă tot iese prost</h2>
      <p>Alege un tablou mai mic. Sau pune poza mică în mijlocul unui poster cu margine lată, albă: o imagine de 27×20 cm pe o foaie de 50×40 cm arată voit așa. Pentru un cadou, un colaj din mai multe poze mici e mai sigur decât una singură mărită mult.</p>
      <p>Alte mărimi găsești în <a href="../rezolutie-poza-tablou-canvas/index.html">tabelul cu rezoluții pentru tablou canvas</a>. Pentru un afiș, vezi <a href="../poster-canva-din-poza-de-telefon/index.html">posterul în Canva dintr-o poză de telefon</a>.</p>`,
  };
  for (const [slug, cine, titlu, , scurt, descriere] of GHIDURI) {
    const rel = `foto/ghiduri/${slug}/index.html`;
    pagina(rel, `${scurt} | BOBO Foto`, descriere, `
<div class="page-head"><div class="wrap">
  <div class="eyebrow"><a href="../../index.html">BOBO Foto</a> › <a href="../index.html">Ghiduri</a> › ${esc(cine)}</div>
  <h1>${esc(titlu)}</h1>
</div></div>
<section class="sec"><div class="wrap"><article class="prose" style="max-width:none">
${continut[slug]}
  <div class="cta" style="margin-top:28px"><a class="btn gold" href="../../descarcare/index.html">Descarcă și încearcă 30 de zile gratuit</a><a class="btn ghost" href="../../folosire/index.html">Tutorialul de folosire</a></div>
</article></div></section>`);
  }
}

// ---------------------------------------------------------------- tutoriale
// Tutorialele din proiect (marketing/*.md) aduse la zi cu ecranele din 1.2.7 (bobo_foto/i18n/ro.json). Text exact, găsit o singură dată;
// dacă sursa se schimbă, generatorul se oprește și perechea se scoate de aici. @GB@ = mărimea din config/foto.json.
const CORECTURI_TUTORIALE = {
  'tutorial-instalare.md': [
    ["(installerul are 2,08 GB)",
      "(installerul are @GB@)"],
    ["`** (2,08 GB).",
      "`** (@GB@)."],
    ["  Ai nevoie de internet doar în acel moment.",
      "  Ai nevoie de internet în acel moment."],
    ["După ce pornești perioada de probă, aplicația îți confirmă:",
      "**Acordul pentru codurile calculatorului.** Când apeși **Începe 30 de zile gratuit** sau activezi o cheie, aplicația te întreabă: „Ești de acord să citim codurile calculatorului?”. Codurile țin evidența probei și a calculatoarelor pe care merge cheia. Pe server ajung numai amprentele lor, versiunea programului și, dacă ai, cheia. Pozele nu se trimit.\n\n- **Da, sunt de acord:** proba pornește sau cheia se activează.\n- **Nu sunt de acord:** nu se citește și nu se trimite nimic. Aplicația se deschide, dar nu prelucrează poze.\n\nTe poți răzgândi oricând, din **Licență → Acordul pentru codurile calculatorului**.\n\nDupă ce pornești perioada de probă, aplicația îți confirmă:"],
    ["aplicația se deschide, dar nu salvează poze până nu pornești",
      "aplicația se deschide, dar nu prelucrează poze până nu pornești"],
    ["„Perioada de probă a fost folosită pe acest calculator”",
      "„Perioada de probă gratuită a fost deja folosită pe acest calculator”"],
    ["| „Nu e destul spațiu pe disc” |",
      "| Nu este destul loc pe disc |"],
  ],
  'tutorial-folosire.md': [
    ["**Îmi scrie „Fișierul nu încape în Canva”.**",
      "**Îmi scrie „Canva nu acceptă fișiere peste 50 MB”.**"],
    ["**Îmi scrie „Nu am destulă memorie”.**",
      "**Îmi scrie „Poza e prea mare pentru memoria calculatorului”.**"],
    ["**Îmi scrie „Nu e destul spațiu pe disc”.**",
      "**Îmi scrie „Nu e destul loc pe disc”.**"],
    ["Eliberează spațiu sau salvează pe alt disc.",
      "Eliberează spațiu, alege alt folder sau un tablou mai mic."],
  ],
};
function tutorial(fisier, rel, video, title, descriere) {
  const R = '../../';
  if (!fs.existsSync(path.join(SRC, 'marketing', fisier))) return pastreaza(rel, title, descriere);
  let md = fs.readFileSync(path.join(SRC, 'marketing', fisier), 'utf8').replace(/\r\n?/g, '\n');
  for (const [din, inn] of CORECTURI_TUTORIALE[fisier] || []) {
    if (md.split(din).length !== 2) throw new Error(`${fisier}: textul de corectat nu apare o singură dată: ${din.slice(0, 70)}`);
    md = md.replace(din, () => inn.replace('@GB@', fmtSize(cfg.descarcare.marime_octeti)));
  }
  const { titlu, corp } = fara_titlu(md);
  let html = markdown(imagini(corp, R), { headingOffset: 0 });
  // descărcarea: link direct către fișierul de pe server
  html = html.replace(/<code>BOBO-Foto-Setup-[\d.]+\.exe<\/code>/g,
    `<a href="${API}/descarca/${cfg.descarcare.fisier}"><code>${esc(cfg.descarcare.fisier)}</code></a>`);
  const body = `
<section class="sec"><div class="wrap">
  <div class="g2" style="align-items:start">
    <article class="prose"><h1>${esc(titlu)}</h1>${html}</article>
    <aside class="center" style="position:sticky;top:90px">
      <video src="${R}foto/video/${video}.mp4" poster="${R}foto/img/${video}-poster.jpg" controls playsinline preload="none" style="width:min(300px,80vw);aspect-ratio:9/16;border-radius:16px;border:1px solid var(--line);background:#120820"></video>
      <p class="small muted">Tutorialul pe scurt, în 40 de secunde.</p>
      <p><a class="btn gold" href="${API}/descarca/${cfg.descarcare.fisier}">Descarcă BOBO Foto</a></p>
    </aside>
  </div>
</div></section>`;
  write(rel, pageShell({ rel, title, description: descriere, body }));
}

// ---------------------------------------------------------------- legal
function legal(fisier, rel, titlu, descriere) {
  if (!fs.existsSync(path.join(SRC, 'docs', fisier))) return pastreaza(rel, `${titlu} — BOBO Foto`, descriere);
  let md = fs.readFileSync(path.join(SRC, 'docs', fisier), 'utf8');
  md = md.replace(/^#\s+.+$/m, '');
  const body = `<section class="sec"><div class="wrap"><article class="prose"><h1>${esc(titlu)}</h1>${markdown(md)}</article></div></section>`;
  write(rel, pageShell({ rel, title: `${titlu} — BOBO Foto`, description: descriere, body }));
}

acasa();
functii();
preturi();
descarcare();
intrebari();
ghiduri();
tutorial('tutorial-instalare.md', 'foto/instalare/index.html', 'reel-1-instalare',
  'Instalare pe Windows, pas cu pas, cu imagini | BOBO Foto',
  'Cum instalezi BOBO Foto pe Windows 10 sau 11: descărcarea, avertismentul SmartScreen, prima pornire, activarea cu cheie și activarea fără internet.');
tutorial('tutorial-folosire.md', 'foto/folosire/index.html', 'reel-2-folosire',
  'Cum faci un tablou pe pânză din poza ta | BOBO Foto',
  'Tutorial cu capturi: alegi poza, vezi ce mărime de tablou iese bine, compari înainte și după, apoi salvezi fișierul pentru Canva sau pentru tipografie.');
const DOC_LEGALE = [
  ['TERMENI.md', 'termeni', 'Termeni și condiții', 'Cumpărarea licenței BOBO Foto: prețul, plata prin Stripe, banii înapoi în 14 zile, garanția.'],
  ['EULA_ro.md', 'eula', 'Contractul de licență (EULA)', 'Contractul de licență pentru utilizatorul final BOBO Foto.'],
  ['POLITICA_CONFIDENTIALITATE.md', 'confidentialitate', 'Politica de confidențialitate', 'Ce date prelucrează BOBO Foto: pozele rămân pe calculatorul tău; serverul de licențe primește doar o amprentă pseudonimizată a calculatorului.'],
  ['TERMS_en.md', 'terms-en', 'Terms and Conditions (English)', 'BOBO Foto terms and conditions.'],
  ['EULA_en.md', 'eula-en', 'End User Licence Agreement (English)', 'BOBO Foto end user licence agreement.'],
  ['PRIVACY_en.md', 'privacy-en', 'Privacy Policy (English)', 'BOBO Foto privacy policy.'],
];
for (const [f, slug, titlu, d] of DOC_LEGALE) legal(f, `foto/legal/${slug}/index.html`, titlu, d);
{
  const lista = DOC_LEGALE.map(([, slug, titlu, d]) =>
    `<li><span><a href="${slug}/"><strong>${esc(titlu)}</strong></a> — ${esc(d)}</span></li>`).join('');
  const body = `<section class="sec"><div class="wrap"><article class="prose"><h1>Documente legale — BOBO Foto</h1>
<p>Oferite de Denciuț Grigore Bogdan I.I., Baia Mare, CUI 42531849. Întrebări: <a href="mailto:${EMAIL}">${EMAIL}</a>.</p>
<ul class="feat">${lista}</ul></article></div></section>`;
  write('foto/legal/index.html', pageShell({ rel: 'foto/legal/index.html', title: 'Documente legale — BOBO Foto',
    description: 'Termenii, contractul de licență și politica de confidențialitate BOBO Foto.', body }));
}
