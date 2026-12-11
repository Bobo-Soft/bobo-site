// Paginile BOBO Foto: prezentarea, cele două tutoriale și documentele legale.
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
const SLOGAN = 'Pozele tale nu pleacă niciodată din calculator. Fără cloud, fără abonament. Internet doar o dată, la activare.';

function write(rel, html) {
  const f = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, html);
  console.log('scris', rel);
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

// ---------------------------------------------------------------- prezentarea
function prezentare() {
  const rel = 'foto/index.html';
  const R = '../';
  const body = `
<div class="phero">
  <div class="wrap">
    <div>
      <div class="eyebrow">Windows · tablouri și postere până la 300×200 cm</div>
      <h1>BOBO Foto <span class="gold">Din poza de pe telefon, tablou mare. Fără să se vadă pixelii.</span></h1>
      <p class="lead">Inteligența artificială nu întinde poza: desenează pixeli noi. Repară fețele din pozele vechi, șterge obiecte, colorează pozele alb-negru și pregătește fișierul pentru Canva sau tipografie.</p>
      <p class="lead"><strong>${esc(SLOGAN)}</strong></p>
      <div class="cta">
        <a class="btn gold" href="#descarcare">Descarcă — 30 de zile gratuit</a>
        ${cumparaHtml()}
      </div>
      <p class="note">Versiunea ${esc(cfg.descarcare.versiune)} · Windows 10/11, 64 de biți · licență pe viață 49,45 € (aprox. 265 lei), o singură plată, fără abonament</p>
    </div>
  </div>
</div>

<section class="sec">
  <div class="wrap">
    <div class="center" style="margin-bottom:24px">
      <div class="eyebrow">Înainte și după</div>
      <h2>Aceeași poză mică. Diferența se vede de aproape.</h2>
      <p class="lead">O poză de 450×300 pixeli mărită de 4 ori: în stânga mărită simplu, în dreapta de BOBO Foto. Imagine reală, nu montaj.</p>
    </div>
    <figure class="figure" style="max-width:980px;margin:0 auto"><img src="img/inainte-dupa-comparatie.jpg" alt="Înainte: poza mărită simplu, cu pixeli. După: poza mărită de BOBO Foto, clară." loading="lazy"></figure>
  </div>
</section>

<section class="sec alt">
  <div class="wrap">
    <div class="center" style="margin-bottom:30px">
      <div class="eyebrow">Funcții</div>
      <h2>Ce face BOBO Foto</h2>
    </div>
    <div class="g3">
      <div class="box"><h3>🖼️ Tablouri până la 300×200 cm</h3><p>Alegi mărimea, pânză sau hârtie, margine pentru ramă, triptic. Butoanele îți arată pe loc dacă poza ajunge: verde, galben sau roșu.</p></div>
      <div class="box"><h3>🙂 Fețe refăcute</h3><p>Pozele vechi sau neclare capătă din nou ochi, gură și contur clare. Tu alegi cât de mult, și vezi înainte și după.</p></div>
      <div class="box"><h3>🧽 Șterge ce nu-ți place</h3><p>Texte, etichete, date, stâlpi, cabluri: pictezi peste ele și dispar. Textele și etichetele le poate găsi și singur.</p></div>
      <div class="box"><h3>🎨 Colorează și schimbă fundalul</h3><p>Colorează pozele alb-negru. Fundalul poate deveni alb sau estompat.</p></div>
      <div class="box"><h3>💬 Îi spui în română</h3><p>„fă-o tablou 60x90 pentru Canva”, „triptic 150x100 pe pânză”, „taie benzile de story și refă fețele”. Îți arată planul și îl faci cu un clic.</p></div>
      <div class="box"><h3>🔏 Certifică lucrarea</h3><p>Dovadă gratuită în blockchain (OpenTimestamps) că poza ta exista la acea dată, cu certificat PDF. Poza nu se trimite: pe internet ajunge doar amprenta ei.</p></div>
    </div>
  </div>
</section>

<section class="sec">
  <div class="wrap">
    <div class="g2" style="align-items:center">
      <div>
        <div class="eyebrow">Pe scurt</div>
        <h2>Un tablou în 4 pași</h2>
        <ol class="vsteps">
          <li><div><strong>Alegi poza.</strong> Aplicația îți spune cât de mare e, dacă e clară și câte fețe are.</div></li>
          <li><div><strong>„Fă un tablou”</strong> și alegi mărimea: verde = iese foarte bine, galben = iese bine, roșu = poza e prea mică.</div></li>
          <li><div><strong>Verifici</strong> înainte și după, de aproape, chiar la mărimea de pe tablou.</div></li>
          <li><div><strong>Salvezi:</strong> JPG pentru Canva (sub 48 MB) sau TIFF pentru tipografie.</div></li>
        </ol>
        <p style="margin-top:18px"><a class="btn" href="folosire/index.html">Tutorialul complet, cu capturi →</a></p>
      </div>
      <div class="center">
        <video src="video/reel-3-promovare.mp4" poster="img/reel-3-promovare-poster.jpg" controls playsinline preload="none" style="width:min(340px,80vw);aspect-ratio:9/16;border-radius:16px;border:1px solid var(--line);background:#120820"></video>
      </div>
    </div>
  </div>
</section>

<section class="sec alt">
  <div class="wrap">
    <div class="center" style="margin-bottom:24px">
      <div class="eyebrow">Capturi</div>
      <h2>Cum arată</h2>
    </div>
    <div class="shotgrid">
      <figure><img src="img/07-pas2-fa-un-tablou.jpg" alt="Pasul 2: alegerea mărimii tabloului" loading="lazy"><figcaption>Alegi mărimea tabloului</figcaption></figure>
      <figure><img src="img/12-pas3-verifica-inainte-dupa.jpg" alt="Pasul 3: comparația înainte și după" loading="lazy"><figcaption>Verifici înainte și după</figcaption></figure>
      <figure><img src="img/17-planul-comenzii.jpg" alt="Comanda scrisă în română și planul ei" loading="lazy"><figcaption>Îi spui în română ce vrei</figcaption></figure>
      <figure><img src="img/15-pas4-rezultat-certifica.jpg" alt="Fișierul salvat și butonul Certifică lucrarea" loading="lazy"><figcaption>Salvat, gata de tipar</figcaption></figure>
    </div>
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
          <tr><td>Ce trimite aplicația pe internet</td><td>Doar la activare și la verificarea licenței: cheia și 3 semne anonime ale calculatorului. Niciodată poze.</td></tr>
          <tr><td>Certificarea</td><td>Opțională. Pe internet ajunge doar amprenta pozei (SHA-256), din care poza nu poate fi refăcută.</td></tr>
          <tr><td>Cont, reclame, abonament</td><td class="yes">Niciunul.</td></tr>
        </tbody>
      </table>
    </div>
    <p class="small muted" style="max-width:780px;margin:16px auto 0">Întrebări despre datele tale: <a href="mailto:grigore.bobo.d@gmail.com?subject=BOBO%20Foto%20-%20date%20personale">grigore.bobo.d@gmail.com</a>.</p>
  </div>
</section>

<section class="sec alt" id="pret">
  <div class="wrap center">
    <div class="eyebrow">Preț</div>
    <h2>49,45 € o singură dată. Fără abonament.</h2>
    <p class="lead">Aprox. 265 lei. Licență pe viață, pe 2 calculatoare, cu actualizările versiunii 1.x. Înainte, ai 30 de zile gratuit, cu toate funcțiile și fără semne pe poze.</p>
    <div class="cta" style="justify-content:center">${cumparaHtml()}</div>
  </div>
</section>

<section class="sec" id="descarcare">
  <div class="wrap">
    <div class="center" style="margin-bottom:24px">
      <div class="eyebrow">Descarcă</div>
      <h2>BOBO Foto pentru Windows</h2>
      <p class="lead">Fișierul are 2,2 GB, pentru că are în el modelele AI care lucrează direct pe calculatorul tău.</p>
    </div>
    ${descarcareHtml(R)}
    <div class="g2" style="max-width:880px;margin:26px auto 0">
      <div class="box"><h3>Instalare, pas cu pas</h3><p>Cu toate ecranele installerului și ce faci la avertismentul Windows.</p><p><a class="btn" href="instalare/index.html">Tutorial instalare →</a></p></div>
      <div class="box"><h3>Cum se folosește</h3><p>De la poza de pe telefon la fișierul pentru tipografie, cu capturi.</p><p><a class="btn" href="folosire/index.html">Tutorial folosire →</a></p></div>
    </div>
  </div>
</section>

<section class="sec alt">
  <div class="wrap center">
    <h2>Întrebări?</h2>
    <p class="lead">Scrie-ne la <a href="mailto:grigore.bobo.d@gmail.com?subject=BOBO%20Foto">grigore.bobo.d@gmail.com</a> sau pe <a href="https://wa.me/40758078781" rel="noopener">WhatsApp, +40 758 078 781</a>.</p>
  </div>
</section>`;
  write(rel, pageShell({
    rel,
    title: 'BOBO Foto — tablouri mari din poze mici, cu AI local, fără abonament',
    description: 'Mărește pozele pentru tablouri și postere până la 300×200 cm, fără să se vadă pixelii. Fețe refăcute, ștergere obiecte, colorare. Pozele nu pleacă din calculator. 49,45 € o singură dată, 30 de zile gratuit.',
    body,
  }));
}

// ---------------------------------------------------------------- tutoriale
function tutorial(fisier, rel, video, descriere) {
  const R = '../../';
  const md = fs.readFileSync(path.join(SRC, 'marketing', fisier), 'utf8');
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
  write(rel, pageShell({ rel, title: `${titlu} — BOBO Foto`, description: descriere, body }));
}

// ---------------------------------------------------------------- legal
function legal(fisier, rel, titlu, descriere) {
  let md = fs.readFileSync(path.join(SRC, 'docs', fisier), 'utf8');
  md = md.replace(/^#\s+.+$/m, '');
  const body = `<section class="sec"><div class="wrap"><article class="prose"><h1>${esc(titlu)}</h1>${markdown(md)}</article></div></section>`;
  write(rel, pageShell({ rel, title: `${titlu} — BOBO Foto`, description: descriere, body }));
}

prezentare();
tutorial('tutorial-instalare.md', 'foto/instalare/index.html', 'reel-1-instalare',
  'Cum instalezi BOBO Foto pe Windows, pas cu pas: descărcarea, avertismentul Windows, installerul, prima pornire, activarea.');
tutorial('tutorial-folosire.md', 'foto/folosire/index.html', 'reel-2-folosire',
  'Cum faci un tablou pe pânză cu BOBO Foto: alegi poza, mărimea, verifici și salvezi pentru Canva sau tipografie.');
// Documentele legale (EULA, confidențialitate) se publică după verificarea juristului (în sursă sunt marcate CIORNĂ):
// atunci se adaugă aici legal('POLITICA_CONFIDENTIALITATE.md', 'foto/legal/confidentialitate/index.html', …) și legal('EULA_ro.md', …).
