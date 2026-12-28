// Mini-site-ul ScanDoc (modelul BOBO Transcriere / My PC): prezentare, funcții, prețuri, descărcare, instalare, folosire,
// ghiduri pe tipuri de clienți, întrebări, confidențialitate.
// Sursele (proiectul F:\BOBO-MOBILE):
//   - docs\scandoc\tutorial\continut.py  (INSTALARE, UTILIZARE)  → scandoc/instalare/, scandoc/folosire/
//   - docs\scandoc\tutorial\promovare.py (CLIENTI)               → scandoc/ghiduri/
//   - scripts/ghiduri/scandoc.mjs (ghidurile practice)     → scandoc/ghiduri/
//   - config/scandoc.json (versiune, linkuri, mărimi, SHA-256, starea cumpărării)
// Imaginile, filmele, PDF-urile și paginile de verificare se pregătesc înainte cu:  python scripts/pregateste-scandoc.py
// Rulare:  node scripts/genereaza-scandoc.mjs   apoi   node scripts/actualizeaza-pagini.mjs
// ATENȚIE: nu folosi atributele data-buy / data-pret / data-buy-soon aici: actualizeaza-pagini.mjs le leagă de plata BOBO Transcriere.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { ROOT, pageShell, esc } from './lib/sablon.mjs';
import PRACTICE from './ghiduri/scandoc.mjs';

const SRC = process.env.BOBO_SCANDOC_SRC || 'F:/BOBO-MOBILE';
const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/scandoc.json'), 'utf8'));
const EMAIL = 'grigore.bobo.d@gmail.com';
const WA = '40758078781';
const V = cfg.versiune;
const PRET = cfg.cumparare.pret;
const PRIVACY = 'https://bobo-soft.github.io/scandoc-privacy/';

const src = JSON.parse(execFileSync('python', ['-I', '-c',
  'import json,sys; sys.path.insert(0, sys.argv[1]); from continut import INSTALARE, UTILIZARE; from promovare import CLIENTI, GENERAL; '
  + 'print(json.dumps({"instalare": INSTALARE, "utilizare": UTILIZARE, "clienti": CLIENTI, "general": GENERAL}))',
  path.join(SRC, 'docs/scandoc/tutorial')], { encoding: 'utf8' }));

// Titlul și descrierea fiecărei pagini, pentru Google: întâi ce caută omul, apoi ScanDoc; titlu de cel mult 60 de caractere,
// descriere de 120-158. Titlurile vizibile (h1) rămân cele din continut.py și promovare.py.
const SEO = {
  'scandoc/index.html': ['Scanare documente cu telefonul, fără internet | ScanDoc',
    'Scaner de documente pentru Android: PDF căutabil, Word și Excel din poze, semnătură electronică. Merge fără internet și fără cont. 30 de zile gratuit.'],
  'scandoc/functii/index.html': ['PDF căutabil, Word și Excel din poze: funcții ScanDoc',
    'Ce face ScanDoc pe Android: scanare, PDF căutabil, tabele din poze în Excel, unelte PDF, anonimizare, semnătură electronică și verificarea semnăturilor.'],
  'scandoc/preturi/index.html': ['Preț ScanDoc: ce e gratuit și ce e Pro', cfg.cumparare.deschisa === true
    ? `Compară varianta gratuită cu ScanDoc Pro: scanarea și PDF-ul căutabil rămân gratuite după cele 30 de zile de test. Pro pe viață: ${PRET}, o singură plată.`
    : `Ce rămâne gratuit după cele 30 de zile de test și ce ține de ScanDoc Pro (${PRET}, o singură plată). Plata pe site nu este deschisă încă.`],
  'scandoc/descarcare/index.html': ['Descarcă ScanDoc pentru Android (APK), scaner PDF',
    `ScanDoc ${V} pentru ${cfg.android_min} sau mai nou: APK universal sau arm64, cu amprenta SHA-256 pentru verificare. 30 de zile cu toate funcțiile, fără cont.`],
  'scandoc/instalare/index.html': ['Cum instalezi ScanDoc pe Android, pas cu pas',
    'Instalezi ScanDoc din fișierul APK în câțiva pași: descărcarea, permisiunea pentru sursă, prima pornire, verificarea fișierului și actualizarea.'],
  'scandoc/folosire/index.html': ['Cum folosești ScanDoc: scanare, PDF, Excel, semnare',
    'Ghidul complet ScanDoc, cu capturi: scanezi cu telefonul, exporți în PDF, Word sau Excel, folosești uneltele PDF, semnezi și verifici semnături.'],
  'scandoc/ghiduri/index.html': ['Ghiduri de scanare a actelor, pe meserii | ScanDoc',
    'Cum scanezi, ordonezi și semnezi acte de pe telefon: ghiduri practice și situații concrete pentru avocați, contabili, școli, firme, ONG-uri și acasă.'],
  'scandoc/intrebari-frecvente/index.html': ['Întrebări frecvente despre ScanDoc: scanare, semnătură',
    'Răspunsuri scurte despre ScanDoc: ce rămâne gratuit, dacă merge pe iPhone, ce nivel are semnătura electronică, cât de sigur e textul recunoscut.'],
  'scandoc/confidentialitate/index.html': ['Confidențialitate ScanDoc: fără internet, fără cont',
    'ScanDoc nu are permisiunea de internet și nu are cont, reclame sau statistici. Vezi ce rămâne pe telefon și citește politica în 24 de limbi.'],
  'scandoc/ghiduri/avocati/index.html': ['Scanare acte pentru avocați, pe telefon | ScanDoc',
    'Cum scanează un avocat actele clientului cu telefonul: PDF căutabil, înscrisuri unite și numerotate, date anonimizate, semnătură cu certificat.'],
  'scandoc/ghiduri/notari/index.html': ['Scanare acte și copii pentru notari | ScanDoc',
    'Pentru birouri notariale: acte de identitate la mărimea reală pe A4, copii cu filigran, PDF cu parolă și verificarea semnăturilor electronice primite.'],
  'scandoc/ghiduri/executori-judecatoresti/index.html': ['Scanare acte pe teren, pentru executori | ScanDoc',
    'Pentru executori judecătorești: scanezi acte pe teren, chiar fără semnal, le unești într-un PDF numerotat și anonimizezi datele înainte de comunicare.'],
  'scandoc/ghiduri/firme-prestari-servicii/index.html': ['Proces-verbal semnat pe telefon, la client | ScanDoc',
    'Pentru firme de servicii: completezi procesul-verbal în PDF, clientul semnează cu degetul, iar documentul pleacă pe loc. Plus devize din poze în Excel.'],
  'scandoc/ghiduri/brokeri-asigurari/index.html': ['Dosar de daună scanat cu telefonul, pentru brokeri | ScanDoc',
    'Pentru brokeri de asigurări: scanezi buletinul și talonul, unești constatarea, pozele și actele într-un PDF, îl comprimi și îl protejezi cu parolă.'],
  'scandoc/ghiduri/inmatriculari-auto-dealeri/index.html': ['Acte auto scanate într-un singur PDF | ScanDoc',
    'Pentru dealeri și înmatriculări auto: scanezi actele mașinii și ale cumpărătorului, le unești într-un PDF numerotat și pui filigranul COPIE.'],
  'scandoc/ghiduri/contabili/index.html': ['Facturi din poze în Excel, pentru contabili | ScanDoc',
    'Din poza unei facturi sau a unui extras faci un tabel Excel cu numere reale, pe telefon. Plus arhivă PDF în care cauți după furnizor, număr sau sumă.'],
  'scandoc/ghiduri/agenti-imobiliari/index.html': ['Contract semnat la vizionare, pe telefon | ScanDoc',
    'Pentru agenți imobiliari: completezi contractul de intermediere în PDF, clientul semnează pe ecran, scanezi acte și anonimizezi datele proprietarului.'],
  'scandoc/ghiduri/resurse-umane/index.html': ['Dosarul angajatului scanat cu telefonul | ScanDoc',
    'Pentru resurse umane: scanezi actul de identitate, diplomele și adeverințele într-un singur PDF, anonimizezi CNP-ul și pui parolă înainte de trimitere.'],
  'scandoc/ghiduri/medici-clinici/index.html': ['Scanare acte la recepție, pentru clinici | ScanDoc',
    'Pentru partea administrativă a cabinetelor și clinicilor: scanezi acte și formulare pe telefon, fără cloud, iar tabelele din facturi ajung în Excel.'],
  'scandoc/ghiduri/scoli-secretariate/index.html': ['Scanare dosare și adeverințe, pentru școli | ScanDoc',
    'Pentru secretariate: dosarul fiecărui elev într-un singur PDF, tabelele de pe hârtie în Excel, adeverințe semnate cu certificat și fișiere cu parolă.'],
  'scandoc/ghiduri/ong-uri/index.html': ['Dosare de finanțare și deconturi scanate | ScanDoc',
    'Pentru ONG-uri: unești și numerotezi actele dosarului de finanțare, treci sumele din facturi și bonuri în Excel și anonimizezi listele de beneficiari.'],
  'scandoc/ghiduri/persoane-fizice/index.html': ['Actele familiei scanate acasă, cu telefonul | ScanDoc',
    'Dosarul pentru o instituție într-un singur PDF, facturi și garanții pe care le găsești după magazin sau produs, copii de acte cu filigran, fără cloud.'],
  // paginile copiate neschimbate de pregateste-scandoc.py: aici primesc doar titlu și descriere în <head>
  'scandoc/verificare.html': ['Verifică semnătura electronică dintr-un PDF | ScanDoc',
    'Vezi gratuit, în browser, cine a semnat un PDF și dacă a fost modificat după semnare. Fișierul nu pleacă de pe dispozitivul tău și nu îți trebuie cont.'],
  'scandoc/ancorare.html': ['Ancorează un fișier în blockchain (OTS) | ScanDoc',
    'Obții o dovadă OpenTimestamps (.ots) că fișierul exista la o anumită dată, ancorată în Bitcoin. Se face în browser, iar fișierul nu pleacă de la tine.'],
};

function write(rel, html) {
  const f = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, html);
  console.log('scris', rel);
}
function pagina(rel, body) {
  const [title, description] = SEO[rel] || (() => { throw new Error(`${rel}: lipsesc titlul și descrierea în SEO`); })();
  body = body.replace(/<ul class="feat"([^>]*)>([\s\S]*?)<\/ul>/g, (_, attrs, inner) =>
    `<ul class="feat"${attrs}>` + inner.replace(/<li>/g, '<li><span>').replace(/<\/li>/g, '</span></li>') + '</ul>');
  write(rel, pageShell({ rel, title, description, body }));
}
const mb = b => (b / 1048576).toFixed(1).replace('.', ',') + ' MB';

const ICO = {
  scan: '<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3"/><path d="M8 9h8M8 12h8M8 15h5"/>',
  tabel: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M3 15h18M9 4v16M15 4v16"/>',
  semn: '<path d="M3 17c3-4 5-4 6 0s3 3 5-1 4-3 7-1"/><path d="M14 4l6 6-8 8H6v-6z"/>',
  scut: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',
  lacat: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  sigiliu: '<circle cx="12" cy="9" r="6"/><path d="m9 14-1.5 7L12 19l4.5 2L15 14"/><path d="m9.5 9 1.8 1.8L14.8 7.5"/>',
  unelte: '<path d="M14 3h4a2 2 0 0 1 2 2v4M10 21H6a2 2 0 0 1-2-2v-4"/><rect x="4" y="3" width="8" height="10" rx="1"/><rect x="12" y="11" width="8" height="10" rx="1"/>',
  ochi: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  glob: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
};
const ico = k => `<div class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICO[k]}</svg></div>`;
function cap(eyebrow, titlu, lead) {
  return `<div class="page-head"><div class="wrap">
    <div class="eyebrow">${eyebrow}</div>
    <h1>${titlu}</h1>
    ${lead ? `<p class="lead">${lead}</p>` : ''}
  </div></div>`;
}
const video = (R, n, w = 320) => `<video src="${R}scandoc/video/${n}.mp4?v=${V}" poster="${R}scandoc/img/reel-${n}.jpg" controls playsinline preload="none" style="width:min(${w}px,80vw);aspect-ratio:9/16;border-radius:16px;border:1px solid var(--line);background:#120820"></video>`;
const tel = (R, img, alt, capt) => `<figure><img src="${R}scandoc/img/tut/${img}.jpg" width="270" height="600" loading="lazy" alt="${esc(alt)}"><figcaption>${capt}</figcaption></figure>`;
const btnDl = (R, txt = 'Descarcă pentru Android') => `<a class="btn green" href="${R}scandoc/descarcare/index.html">${txt}</a>`;

const carduriPractice = p => PRACTICE.map(g => `    <div class="box"><h3><a href="${p}${g.id}/index.html">${esc(g.titlu)}</a></h3><p>${esc(g.lead)}</p></div>`).join('\n');

// ---------------------------------------------------------------- prezentare
function acasa() {
  const rel = 'scandoc/index.html', R = '../';
  const body = `
<div class="phero logo">
  <div class="wrap">
    <div>
      <div class="eyebrow">ScanDoc · Android · 24 de limbi</div>
      <h1>Scanerul de documente care <span class="gold">nu trimite nimic nicăieri.</span></h1>
      <p class="lead">Fotografiezi actul și primești PDF, PDF căutabil, Word sau Excel, direct pe telefon. Plus unelte PDF, semnătură electronică cu certificatul tău, verificarea semnăturilor și proveniența fișierelor. Fără cont, fără reclame, fără internet.</p>
      <div class="cta">
        <a class="btn gold" href="descarcare/index.html">Descarcă: 30 de zile gratuit</a>
        <a class="btn ghost" href="preturi/index.html">Prețuri</a>
      </div>
      <p class="note">Versiunea ${V} · ${cfg.android_min} sau mai nou · Pro pe viață: ${PRET}, o singură plată · iPhone: în pregătire</p>
    </div>
    <div class="logo-tile"><img src="img/scandoc-logo.png" alt="Sigla ScanDoc: simbolul BOBO auriu pe o pagină cu colțul îndoit, pe fundal mov" width="512" height="512"></div>
  </div>
</div>

<section class="sec">
  <div class="wrap center">
    <div class="eyebrow">Pentru cine</div>
    <h2>Pentru oricine lucrează cu acte pe telefon</h2>
    <p class="lead">Facturi, contracte, formulare, acte de identitate, dosare pentru instituții. Actele clienților tăi rămân pe telefonul tău, nu în cloudul altcuiva.</p>
    <ul class="uses">${src.clienti.map(c => `<li><a href="ghiduri/${c[0]}/index.html">${esc(c[1].replace(/ \(.*\)$/, ''))}</a></li>`).join('')}</ul>
  </div>
</section>

<section class="sec alt">
  <div class="wrap">
    <div class="center" style="margin-bottom:30px"><div class="eyebrow">De ce ScanDoc</div><h2>Biroul tău, în buzunar</h2></div>
    <div class="g3">
      <div class="box">${ico('scan')}<h3>Scanare care arată bine</h3><p>Găsește marginile foii, o îndreaptă și o curăță. PDF-ul căutabil păstrează originalul exact, cu ștampile și semnături, și adaugă textul pentru căutare.</p></div>
      <div class="box">${ico('tabel')}<h3>Poză → Excel și Word</h3><p>Tabelele din facturi devin foi de calcul cu numere reale. Textul devine DOCX editabil. Recunoașterea se face pe telefon, în 24 de limbi.</p></div>
      <div class="box">${ico('semn')}<h3>Semnătură electronică</h3><p>Semnezi PDF-ul cu certificatul tău (.pfx / .p12), după standardul european PAdES. Pentru semnătura calificată, trimiți PDF-ul aplicației furnizorului.</p></div>
      <div class="box">${ico('ochi')}<h3>Verifici ce ai primit</h3><p>Vezi cine a semnat un PDF și dacă a fost modificat după semnare. Gratuit, mereu, și direct în browser.</p></div>
      <div class="box">${ico('unelte')}<h3>Toate uneltele PDF</h3><p>Unire, pagini, compresie sub o mărime aleasă, filigran, numerotare, formulare, act de identitate la mărime reală, parolă AES-256.</p></div>
      <div class="box">${ico('scut')}<h3>Fără internet, fără cont</h3><p>Aplicația nu are permisiunea de internet. Nu există cont, reclame sau statistici. Anonimizarea scoate datele din fișier, nu doar le acoperă.</p></div>
    </div>
    <p class="center" style="margin-top:26px"><a class="btn ghost" href="functii/index.html">Toate funcțiile</a></p>
  </div>
</section>

<section class="sec" id="video">
  <div class="wrap">
    <div class="center" style="margin-bottom:24px"><div class="eyebrow">Video</div><h2>ScanDoc în 30 de secunde</h2></div>
    <div class="g3" style="align-items:start">
      <div class="center">${video(R, '1-instalare', 280)}<p class="small muted">Instalarea, pas cu pas</p></div>
      <div class="center">${video(R, '2-scanare-pdf-excel', 280)}<p class="small muted">Scanare → PDF și Excel</p></div>
      <div class="center">${video(R, '3-semnatura', 280)}<p class="small muted">Semnătură, verificare, proveniență</p></div>
    </div>
  </div>
</section>

<section class="sec alt" id="capturi">
  <div class="wrap">
    <div class="center" style="margin-bottom:30px"><div class="eyebrow">Capturi</div><h2>Cum arată pe telefon</h2></div>
    <div class="phones">
      ${tel(R, 'tel-acasa', 'Ecranul principal ScanDoc, cu lista documentelor', 'Documentele tale')}
      ${tel(R, 'tel-ajustare', 'Ajustarea colțurilor unei facturi scanate', 'Scanare')}
      ${tel(R, 'tel-excel-optiuni', 'Exportul în Excel, cu opțiunile pentru tabele', 'Poză → Excel')}
      ${tel(R, 'tel-semnatura', 'Ecranul de semnătură electronică cu certificat', 'Semnătură electronică')}
    </div>
  </div>
</section>

<section class="sec" id="ghiduri">
  <div class="wrap">
    <div class="center" style="margin-bottom:24px"><div class="eyebrow">Cu dedicație</div><h2>ScanDoc pentru meseria ta</h2><p class="lead">Situații concrete, pas cu pas, pentru fiecare fel de birou.</p></div>
    <div class="g3">
${src.clienti.map(([slug, cine, titlu, rez]) => `      <div class="box"><div class="eyebrow">${esc(cine)}</div><h3><a href="ghiduri/${slug}/index.html">${esc(titlu.replace(/^[^:]+: /, ''))}</a></h3><p>${esc(rez)}</p></div>`).join('\n')}
    </div>
    <h3 class="center" style="margin:34px 0 18px">Ghiduri practice</h3>
    <div class="g2">
${carduriPractice('ghiduri/')}
    </div>
  </div>
</section>

<section class="sec alt" id="confidentialitate">
  <div class="wrap center">
    <div class="eyebrow">Confidențialitate</div>
    <h2>Ce pleacă de pe telefon</h2>
    <p class="lead">Nimic, decât dacă îl trimiți tu.</p>
    <div class="table-wrap" style="max-width:780px;margin:24px auto 0">
      <table class="cmp">
        <thead><tr><th>Ce</th><th>Cum</th></tr></thead>
        <tbody>
          <tr><td>Internet</td><td class="yes">Aplicația nu are permisiunea de internet pe Android. Recunoașterea textului și conversiile se fac pe telefon.</td></tr>
          <tr><td>Cont, reclame, statistici</td><td class="yes">Nu există.</td></tr>
          <tr><td>Documentele</td><td>În spațiul privat al aplicației, excluse din backup-ul în cloud. Pleacă doar când le partajezi sau le salvezi tu.</td></tr>
          <tr><td>Galeria</td><td>ScanDoc vede doar pozele pe care le alegi tu.</td></tr>
          <tr><td>Parolele PDF și ale certificatelor</td><td>Nu se salvează niciodată.</td></tr>
          <tr><td>Date colectate de BOBO</td><td class="yes">Niciuna. <a href="confidentialitate/index.html">Politica de confidențialitate</a></td></tr>
        </tbody>
      </table>
    </div>
  </div>
</section>

<section class="sec">
  <div class="wrap center">
    <div class="eyebrow">30 de zile gratuit</div>
    <h2>Încearcă acum, fără cont și fără card</h2>
    <p class="lead">Primele 30 de zile ai toate funcțiile. Apoi scanarea, PDF-ul căutabil, vizualizarea și verificarea semnăturilor rămân gratuite pe viață. Pro: ${PRET}, o singură plată.</p>
    <div class="cta" style="justify-content:center;margin-top:22px">${btnDl(R)}<a class="btn ghost" href="instalare/index.html">Cum se instalează</a></div>
    <p style="margin-top:14px"><a href="intrebari-frecvente/index.html">Întrebări frecvente →</a> · <a href="verificare.html">Verifică un fișier semnat →</a></p>
  </div>
</section>`;
  pagina(rel, body);
}

// ---------------------------------------------------------------- funcții
function functii() {
  const rel = 'scandoc/functii/index.html', R = '../../';
  const sec = (id, titlu, html, img, alt, alterna = false) => `
<section class="sec${alterna ? ' alt' : ''}" id="${id}">
  <div class="wrap"><div class="g2" style="align-items:center">
    <div><h2>${titlu}</h2>${html}</div>
    <div class="center"><div class="phones">${tel(R, img, alt, '')}</div></div>
  </div></div>
</section>`;
  const body = cap('Funcții', 'Tot ce face ScanDoc', 'Totul rulează pe telefon. ★ = funcție Pro: deblocată în primele 30 de zile, apoi cu licența.') +
  sec('scanare', 'Scanare și import', `
    <ul class="feat">
      <li>Forma paginii se recunoaște din orice unghi: fotografiezi foaia din lateral, înclinat sau cu susul în jos, iar ScanDoc corectează perspectiva, o întoarce după rândurile de text și o aduce dreaptă. Pentru text mic și tabele, ține telefonul cât mai drept deasupra foii și aproape: așa textul recunoscut iese cu cele mai puține greșeli.</li>
      <li>Textul de pe margini nu se taie: dacă un colț ar tăia un rând, conturul se lărgește singur, iar dacă tragi tu colțul peste text, aplicația te întreabă înainte.</li>
      <li>Textul de verificat e marcat: cuvintele citite nesigur apar cu galben în editor și în Word, iar un CNP, CUI, IBAN sau ISBN a cărui cifră de control nu se potrivește apare cu roșu („număr probabil citit greșit”). Verificarea se face pe telefon.</li>
      <li>Detectarea foii în timp real și declanșare automată, sau buton manual; colțurile se ajustează cu degetul.</li>
      <li>Filtre: Original, Document, Gri, Alb-negru; rotire, decupare, ordine.</li>
      <li>Import din galerie sau din fișiere: JPG, PNG, HEIC, WEBP, mai multe deodată.</li>
      <li>„Deschide cu” și „Partajează” din alte aplicații: PDF, DOCX, imagini, XLSX, ODS, ODT, CSV, TXT.</li>
    </ul>`, 'tel-ajustare', 'Ajustarea colțurilor unei pagini scanate') +
  sec('export', 'PDF, Word și Excel', `
    <ul class="feat">
      <li>PDF imagine și PDF căutabil: originalul exact, plus text pentru căutare și copiere. Gratuite mereu.</li>
      <li>PDF editabil ★ și DOCX ★: text și tabele reale. Pe paginile complexe pot fi nevoie de corecturi.</li>
      <li>Excel ★: tabelele recunoscute devin foi de calcul, cu numere, sume și date ca valori reale. CNP-ul, IBAN-ul și codurile cu 0 la început rămân text.</li>
      <li>Recunoașterea textului pe telefon, în cele 24 de limbi ale UE, inclusiv greacă și bulgară.</li>
      <li>Căutare după nume sau după conținut în toate documentele.</li>
    </ul>
    <p><a href="../ghiduri/scanare-pdf-cautabil-telefon/index.html">Cum scanezi în PDF căutabil, pas cu pas →</a></p>`, 'tel-excel-optiuni', 'Opțiunile exportului în Excel', true) +
  sec('editor', 'Editor și conversii', `
    <ul class="feat">
      <li>Editorul ★ modifică textul și tabelele documentelor scanate sau deschise.</li>
      <li>Conversii în lot ★: PDF ↔ DOCX; XLSX, ODS, ODT, CSV și TXT în PDF.</li>
      <li>Deschide PDF, DOCX, ODT, XLSX, ODS, CSV și TXT; PDF-urile cu parolă cer parola, care nu se salvează.</li>
    </ul>`, 'tel-editor', 'Editorul de documente') +
  sec('unelte', 'Instrumente PDF', `
    <ul class="feat">
      <li>Unește PDF-uri și imagini ★; organizează, rotește, împarte, extrage pagini ★.</li>
      <li>Comprimă PDF ★, și sub o mărime aleasă (pentru e-mail sau portaluri).</li>
      <li>Filigran ★ (COPIE, CONFIDENȚIAL, „Pentru dosarul …”) și numerotare ★.</li>
      <li>Completează și semnează ★: formulare PDF, text, bife, data, semnătura desenată.</li>
      <li>Act de identitate ★: față și verso pe A4, la mărimea reală.</li>
      <li>Anonimizare ★ reală: CNP, IBAN, telefon, e-mail, zone; textul șters nu mai există în fișier.</li>
      <li>Parolă AES-256 ★; export ca imagini sau text ★.</li>
      <li>Fiecare unealtă scrie un fișier nou; originalul rămâne neschimbat.</li>
    </ul>`, 'tel-unelte-1', 'Lista instrumentelor PDF', true) +
  sec('semnatura', 'Semnătură electronică', `
    <p>Semnezi PDF-ul ★ cu certificatul tău digital (.pfx / .p12), după standardul european PAdES, pe telefon, fără internet. Semnătura poate fi invizibilă sau vizibilă pe pagina aleasă. Certificatul se poate păstra pe telefon, protejat cu amprenta sau fața; parola lui nu se salvează.</p>
    <div class="notice"><p><strong>Ce nivel are semnătura:</strong> ScanDoc creează o semnătură electronică avansată cu certificatul tău. Ea e calificată doar dacă certificatul e calificat și cheia stă pe un dispozitiv calificat (token, card sau semnarea la distanță a furnizorului). Un fișier .pfx nu e un astfel de dispozitiv.</p></div>
    <p><strong>Semnează cu altă aplicație</strong> (gratuit, și după cele 30 de zile): pentru token, cartea de identitate electronică sau semnarea la distanță, ScanDoc dă PDF-ul aplicației furnizorului tău și îl verifică la întoarcere.</p>
    <p><a href="../ghiduri/semnatura-electronica-pdf-telefon/index.html">Cum semnezi un PDF de pe telefon, pas cu pas →</a></p>`, 'tel-semnatura', 'Ecranul de semnătură electronică') +
  sec('verificare', 'Verifică semnăturile (gratuit)', `
    <p>Pentru fiecare semnătură dintr-un PDF: dacă e validă, dacă documentul a fost modificat după semnare, cine a semnat, cine a emis certificatul, data declarată, marca temporală și dacă certificatul se declară calificat. „Salvează versiunea semnată” scoate exact ce s-a semnat.</p>
    <p class="small muted">Fără internet nu se poate verifica Lista de încredere a UE și revocarea certificatului; pentru o validare completă folosește validatorul Comisiei Europene. Același lucru îl poți face și în browser, pe <a href="${R}scandoc/verificare.html">pagina de verificare</a>.</p>`, 'tel-verificare', 'Rezultatul verificării unui PDF cu două semnături', true) +
  sec('provenienta', 'Proveniență ★', `
    <p>Semnezi poze și PDF-uri cu o cheie creată pe telefon. Oricine poate verifica dacă au fost modificate după semnare și cu ce cheie au fost semnate; numele emitentului îl declari tu, nu e verificat de vreo autoritate. În semnătură nu intră nimic din conținut. Opțional, ancorezi data în blockchain-ul Bitcoin (OpenTimestamps), din browser: fișierul și datele din el nu pleacă de pe telefon, iar serverele OpenTimestamps primesc doar o amprentă derivată din amprenta fișierului și dintr-un număr aleator.</p>
    <p class="small muted">Proveniența dovedește cheia și integritatea; numele emitentului e declarat de tine; blockchain-ul dovedește doar momentul. <a href="${R}scandoc/verificare.html">Verificare</a> · <a href="${R}scandoc/ancorare.html">Ancorare</a></p>`, 'tel-provenienta', 'Ecranul Proveniență') + `
<section class="sec alt"><div class="wrap center">
  <h2>30 de zile gratuit, apoi ${PRET} pe viață</h2>
  <div class="cta" style="justify-content:center;margin-top:18px"><a class="btn gold" href="../descarcare/index.html">Descarcă</a><a class="btn ghost" href="../preturi/index.html">Prețuri</a></div>
</div></section>`;
  pagina(rel, body);
}

// ---------------------------------------------------------------- prețuri
function preturi() {
  const rel = 'scandoc/preturi/index.html';
  const da = '<td class="yes">da</td>', nu = '<td>—</td>';
  const rand = (f, g, p) => `<tr><td>${f}</td>${g ? da : nu}${p ? da : nu}</tr>`;
  const deschis = cfg.cumparare.deschisa === true;
  const buton = deschis
    ? `<a class="btn gold" id="sd-cumpara" href="${cfg.cumparare.url}" rel="noopener">Cumpără ScanDoc Pro — ${PRET}</a>`
    : `<a class="btn gold disabled" id="sd-cumpara" aria-disabled="true">Plata pe site: în curând</a>`;
  const body = cap('Prețuri', 'Simplu: 30 de zile gratuit, apoi alegi tu', 'Fără abonament obligatoriu, fără reclame, fără filigran pe documentele tale.') + `
<section class="sec">
  <div class="wrap">
    <div class="g3" style="align-items:stretch">
      <article class="plan">
        <h3>Gratuit</h3>
        <div class="price">0 €</div><div class="per">pentru totdeauna</div>
        <ul class="feat">
          <li>Scanare cu detectare live și declanșare automată</li>
          <li>Import de poze și fișiere</li>
          <li>PDF imagine și PDF căutabil</li>
          <li>Vizualizare, căutare, partajare</li>
          <li>Verifică semnăturile; Semnează cu altă aplicație</li>
          <li>Orice fișier creat se deschide mereu</li>
        </ul>
      </article>
      <article class="plan">
        <h3>Perioada de test</h3>
        <div class="price">30 de zile</div><div class="per">totul deblocat, de la prima pornire</div>
        <ul class="feat">
          <li>Toate funcțiile Pro, fără cont și fără card</li>
          <li>Fără notificări insistente: un singur anunț în ziua 25 și unul în ziua 29</li>
          <li>După 30 de zile rămâne varianta gratuită, cu tot ce ai creat</li>
        </ul>
        <div class="actions"><a class="btn green" href="../descarcare/index.html">Descarcă</a></div>
      </article>
      <article class="plan featured">
        <h3>ScanDoc Pro, pe viață</h3>
        <div class="price">${PRET}</div><div class="per">o singură plată, TVA inclus · pentru versiunea de pe site</div>
        <ul class="feat">
          <li>PDF editabil, Word și Excel</li>
          <li>Editor, conversii în lot, toate uneltele PDF</li>
          <li>Anonimizare, parolă AES-256, act de identitate</li>
          <li>Semnătură electronică cu certificat; proveniență</li>
          <li>Cheie de licență (text și cod QR), activată fără internet</li>
        </ul>
        <div class="actions">${buton}</div>
        <p class="small muted" id="sd-precomanda" style="margin:8px 0 0">${deschis ? 'Plata se face prin Stripe. Cheia apare pe pagina de după plată, cu codul QR.' : `Plata pe site se deschide în curând. Vrei licența acum? Scrie-ne la <a href="mailto:${EMAIL}?subject=ScanDoc%20Pro">${EMAIL}</a> sau pe <a href="https://wa.me/${WA}" rel="noopener">WhatsApp</a>.`}</p>
        <p class="small" id="sd-test" hidden style="margin:8px 0 0"><a href="${cfg.cumparare.url}" rel="noopener">Mod de test (doar pentru BOBO, cu cod de test) →</a></p>
      </article>
    </div>
  </div>
</section>

<section class="sec alt">
  <div class="wrap">
    <h2 class="center">Ce e gratuit și ce e Pro</h2>
    <div class="table-wrap" style="max-width:820px;margin:20px auto 0">
      <table class="cmp">
        <thead><tr><th>Funcție</th><th>Gratuit (după 30 de zile)</th><th>Pro</th></tr></thead>
        <tbody>
          ${rand('Scanare, import, PDF imagine, PDF căutabil', 1, 1)}
          ${rand('Vizualizare, căutare, partajare, deschiderea fișierelor create', 1, 1)}
          ${rand('Verifică semnăturile, Semnează cu altă aplicație', 1, 1)}
          ${rand('PDF editabil, DOCX, editor', 0, 1)}
          ${rand('Poză → Excel', 0, 1)}
          ${rand('Conversii în lot', 0, 1)}
          ${rand('Unire, pagini, compresie, filigran, numerotare, export', 0, 1)}
          ${rand('Completează și semnează, act de identitate', 0, 1)}
          ${rand('Anonimizare, parolă AES-256', 0, 1)}
          ${rand('Semnătură electronică cu certificat, proveniență', 0, 1)}
        </tbody>
      </table>
    </div>
  </div>
</section>

<section class="sec">
  <div class="wrap">
    <div class="g2">
      <div>
        <h2>Cum primești licența</h2>
        <ol class="vsteps">
          <li><div>Plătești pe site, cu cardul, prin Stripe. Prețul include TVA.</div></li>
          <li><div>Pe pagina de după plată primești cheia (începe cu <code>SD1-</code>) și codul ei QR. O poți copia, salva ca imagine sau trimite pe e-mailul tău.</div></li>
          <li><div>În ScanDoc: ⚙ Setări → ScanDoc Pro → „Ai deja o cheie de licență?” → QR sau cheia lipită → „Activează”. Merge fără internet.</div></li>
        </ol>
        <p class="small muted">Păstrează cheia: cu ea activezi din nou ScanDoc pe un telefon nou. Din versiunea 1.3.1, butonul „Cumpără pe site” din aplicație deschide pagina de cumpărare de pe site; în 1.3.0 nu duce încă acolo, deci actualizează aplicația sau folosește această pagină.</p>
      </div>
      <div>
        <h2>Magazin Play și App Store</h2>
        <p>Când ScanDoc va apărea în Google Play și în App Store, acolo vor fi două variante: <strong>4,95 € pe lună</strong> sau <strong>49,50 € pe viață</strong>, plătite prin magazin. Licența din magazin și cea de pe site sunt separate: cheia de pe site merge doar în aplicația descărcată de pe acest site.</p>
        <p class="small muted">Deocamdată ScanDoc nu este publicat în magazine.</p>
      </div>
    </div>
  </div>
</section>
<script>
  // Mod de test: ?plata=test arată legătura către pagina de cumpărare în mod de test (cere codul de test al BOBO).
  if (/[?&]plata=test\\b/.test(location.search)) document.getElementById('sd-test').hidden = false;
</script>`;
  pagina(rel, body);
}

// ---------------------------------------------------------------- descărcare
function descarcare() {
  const rel = 'scandoc/descarcare/index.html', R = '../../';
  const ots = f => `<a href="${R}scandoc/fisiere/${f}.ots" download>${f}.ots</a>`;
  const card = (v, titlu, sub, featured, txt) => `
      <article class="dl${featured ? ' featured' : ''}">
        <h3>${titlu}</h3>
        <p class="muted" style="margin:0">${sub}</p>
        <dl class="meta"><dt>Versiune</dt><dd>${V}</dd><dt>Fișier</dt><dd>${v.fisier}</dd><dt>Mărime</dt><dd>${mb(v.marime_octeti)}</dd><dt>SHA-256</dt><dd><code>${v.sha256}</code></dd><dt>Blockchain</dt><dd>${ots(v.fisier)}</dd></dl>
        <div class="actions"><a class="btn ${featured ? 'green' : 'ghost'}" href="${v.url}" download>${txt}</a></div>
      </article>`;
  const body = cap('Descărcare', 'Descarcă ScanDoc pentru Android', `${cfg.android_min} sau mai nou · 30 de zile cu toate funcțiile, fără cont și fără card.`) + `
<section class="sec" id="fisiere">
  <div class="wrap">
    <div class="g2" style="max-width:920px;margin:0 auto">
${card(cfg.universal, 'ScanDoc · universal', 'Merge pe orice telefon sau tabletă. Dacă nu știi ce să alegi, ia-l pe acesta.', true, 'Descarcă ScanDoc')}
${card(cfg.arm64, 'ScanDoc · arm64', 'Mai mic, pentru telefoanele din ultimii ani (procesor pe 64 de biți).', false, 'Descarcă varianta arm64')}
    </div>
    <p class="small muted center" style="margin-top:16px">Fișierele sunt găzduite pe GitHub, în <a href="${cfg.release_url}" rel="noopener">pagina versiunii ${V}</a>, împreună cu <a href="${R}scandoc/fisiere/SHA256SUMS.txt">SHA256SUMS</a> și instrucțiunile CITESTE.txt.</p>
  </div>
</section>

<section class="sec alt" id="instalare">
  <div class="wrap">
    <div class="g2">
      <div>
        <h2>Instalarea, pe scurt</h2>
        <ol class="vsteps">
          <li><div>Deschizi fișierul descărcat (din notificare sau din Fișiere → Descărcări).</div></li>
          <li><div>Android întreabă o singură dată: „Setări” → pornești „Permiți din această sursă” → înapoi.</div></li>
          <li><div>„Instalează”. Dacă Play Protect întreabă: „Mai multe detalii” → „Instalează oricum”.</div></li>
          <li><div>„Deschide”. Gata: 30 de zile cu toate funcțiile.</div></li>
        </ol>
        <div class="cta" style="margin-top:18px"><a class="btn" href="../instalare/index.html">Tutorialul de instalare →</a></div>
      </div>
      <div>
        <h2>Bine de știut</h2>
        <ul class="feat">
          <li>Permisiuni: camera și, doar dacă păstrezi un certificat de semnătură, biometria. Fără internet.</li>
          <li>Actualizarea: instalezi versiunea nouă peste cea veche. Documentele, perioada de test și licența rămân.</li>
          <li>Nu dezinstala înainte de actualizare: dezinstalarea șterge documentele din aplicație.</li>
          <li>iPhone: în pregătire, va apărea în App Store.</li>
        </ul>
        <p><a href="${R}scandoc/ghid/ScanDoc-Ghid-instalare.pdf">Instalarea (PDF)</a> · <a href="${R}scandoc/ghid/ScanDoc-Ghid-utilizare.pdf">Cum se folosește (PDF)</a></p>
      </div>
    </div>
  </div>
</section>

<section class="sec" id="verificare">
  <div class="wrap">
    <div class="g2">
      <div>
        <h2>Verifică fișierul (opțional)</h2>
        <p>Pe calculator, în PowerShell: <code>Get-FileHash .\\${cfg.universal.fisier}</code>, și compară rezultatul cu codul SHA-256 de mai sus. Dacă e identic, fișierul e exact cel publicat de noi.</p>
        <p class="small muted">Certificatul de semnare al aplicației (același la toate versiunile ScanDoc), SHA-256:<br><code style="word-break:break-all">${cfg.certificat_sha256}</code></p>
      </div>
      <div>
        <h2>Dovada de dată în blockchain</h2>
        <p>Pentru fiecare fișier publicăm o dovadă OpenTimestamps (.ots): arată că exact acest fișier exista la data publicării, ancorat în blockchain-ul Bitcoin. O verifici gratuit pe <a href="https://opentimestamps.org" rel="noopener">opentimestamps.org</a>, trăgând acolo fișierul și dovada lui.</p>
      </div>
    </div>
  </div>
</section>`;
  pagina(rel, body);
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
    else if (kind === 'img') phones.push(tel(R, a[0].replace(/\.(png|jpg)$/, ''), a[1], esc(a[1])));
  }
  flush();
  return o.join('\n');
}
function tutorial(items, rel, reel, pdf, alt) {
  const R = '../../';
  const titlu = items[0][1];
  const body = `
<section class="sec"><div class="wrap">
  <div class="g2 tut" style="align-items:start">
    <article class="prose" style="max-width:none"><h1>${esc(titlu)}</h1>${tutorialHtml(items, R)}</article>
    <aside class="center" style="position:sticky;top:90px">
      ${video(R, reel, 300)}
      <p class="small muted">Pe scurt, în filmuleț.</p>
      <p><a class="btn" href="${R}scandoc/ghid/${pdf}">Ghidul în PDF</a></p>
      <p><a href="${alt[0]}">${alt[1]} →</a></p>
      <p><a class="btn gold" href="${R}scandoc/descarcare/index.html">Descarcă ScanDoc</a></p>
    </aside>
  </div>
</div></section>`;
  pagina(rel, body);
}

// ---------------------------------------------------------------- ghiduri pe clienți (din promovare.py)
function ghiduri() {
  pagina('scandoc/ghiduri/index.html',
    cap('Ghiduri', 'Ghiduri de scanare a actelor cu telefonul', 'Pași pentru situațiile dese (acte cu multe pagini, buletin, semnătură) și idei pentru fiecare fel de birou. ScanDoc lucrează pe telefon, fără internet.') + `
<section class="sec"><div class="wrap"><div class="g3">
${src.clienti.map(([slug, cine, titlu, rez]) => `  <div class="box"><div class="eyebrow">${esc(cine)}</div><h3><a href="${slug}/index.html">${esc(titlu.replace(/^[^:]+: /, ''))}</a></h3><p>${esc(rez)}</p></div>`).join('\n')}
</div></div></section>
<section class="sec alt" id="practice"><div class="wrap">
  <div class="center" style="margin-bottom:24px"><div class="eyebrow">Pas cu pas</div><h2>Ghiduri practice</h2></div>
  <div class="g2">
${carduriPractice('')}
  </div>
</div></section>`);
  for (const [slug, cine, titlu, rez, scen, nota] of src.clienti) {
    pagina(`scandoc/ghiduri/${slug}/index.html`, `
<div class="page-head"><div class="wrap">
  <div class="eyebrow"><a href="../../index.html">ScanDoc</a> › <a href="../index.html">Pentru cine</a> › ${esc(cine)}</div>
  <h1>${esc(titlu)}</h1>
  <p class="lead">${esc(rez)}</p>
</div></div>
<section class="sec"><div class="wrap"><article class="prose" style="max-width:none">
  <h2>Ce faci cu ScanDoc</h2>
  <div class="g2">
${scen.map(([t, x]) => `    <div class="box"><h3>${esc(t)}</h3><p>${esc(x)}</p></div>`).join('\n')}
  </div>
  ${nota ? `<div class="notice" style="margin-top:22px"><p><strong>De știut:</strong> ${esc(nota)}</p></div>` : ''}
  <h2>De ce contează că totul rămâne pe telefon</h2>
  <p>ScanDoc nu are permisiunea de internet: actele scanate nu ajung pe serverele nimănui, nici pe ale noastre. Pleacă de pe telefon doar când le trimiți tu. Documentele nu intră în backup-ul în cloud.</p>
  <h2>Pas cu pas</h2>
  <ul>
${PRACTICE.map(g => `    <li><a href="../${g.id}/index.html">${esc(g.titlu)}</a></li>`).join('\n')}
  </ul>
  <div class="cta" style="margin-top:28px"><a class="btn gold" href="../../descarcare/index.html">Descarcă: 30 de zile gratuit</a><a class="btn ghost" href="../../folosire/index.html">Cum se folosește</a><a class="btn ghost" href="../../preturi/index.html">Prețuri</a></div>
</article></div></section>`);
  }
}

// ---------------------------------------------------------------- ghiduri practice (din scripts/ghiduri/scandoc.mjs)
function practice() {
  const D = 'https://bobobrowser.eu', org = { '@type': 'Organization', name: 'BOBO Soft', url: D + '/', logo: { '@type': 'ImageObject', url: D + '/icon-512.png' } };
  const poza = (img, alt, capt) => `<div class="phones" style="margin:18px 0">${tel('../../../', img, alt, capt)}</div>`;
  for (const g of PRACTICE) {
    const rel = `scandoc/ghiduri/${g.id}/index.html`, url = `${D}/scandoc/ghiduri/${g.id}/`;
    const body = `<div class="page-head"><div class="wrap">
  <div class="eyebrow"><a href="../../index.html">ScanDoc</a> › <a href="../index.html">Ghiduri</a></div>
  <h1>${esc(g.titlu)}</h1>
  <p class="lead">${esc(g.lead)}</p>
</div></div>
<section class="sec"><div class="wrap"><article class="prose">
${g.corp(poza)}
${g.citit ? `<p class="muted small">${g.citit}</p>` : ''}
</article></div></section>
<section class="sec alt"><div class="wrap center"><h2>Încearcă ScanDoc 30 de zile, gratuit</h2><p class="lead">Pe ${cfg.android_min} sau mai nou, fără cont și fără card.</p><div class="cta" style="justify-content:center;margin-top:18px">${btnDl('../../../')}<a class="btn ghost" href="../../functii/index.html">Toate funcțiile</a></div></div></section>`;
    const ld = JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: g.titlu, description: g.desc, inLanguage: 'ro', datePublished: g.data, dateModified: g.modificat || g.data, image: `${D}/${g.img}`, mainEntityOfPage: url, author: org, publisher: org }).replace(/</g, '\\u003c');
    write(rel, pageShell({ rel, title: `${g.scurt} | ScanDoc`, description: g.desc, body })
      .replace('</head>', () => `<meta property="og:type" content="article">\n<meta property="og:title" content="${esc(g.titlu)}">\n<meta property="og:image" content="${D}/${g.img}">\n<script type="application/ld+json" data-seo="pagina">${ld}</script>\n</head>`));
  }
}

// ---------------------------------------------------------------- verificare.html și ancorare.html: doar titlul și descrierea
function capVerificare() {
  for (const rel of ['scandoc/verificare.html', 'scandoc/ancorare.html']) {
    const f = path.join(ROOT, rel), [t, d] = SEO[rel].map(esc);
    let h = fs.readFileSync(f, 'utf8').replace(/\n<meta (?:name="description"|property="og:(?:title|description)")[^>]*>/g, '');
    h = h.replace(/<title>[^<]*<\/title>/, () => `<title>${t}</title>\n<meta name="description" content="${d}">`);
    fs.writeFileSync(f, h); // og:title și og:description le pune la loc actualizeaza-pagini.mjs, din titlu și descriere
    console.log('scris', rel);
  }
}

// ---------------------------------------------------------------- întrebări
function intrebari() {
  const rel = 'scandoc/intrebari-frecvente/index.html';
  const q = (id, i, r) => `\n    <details id="${id}"><summary>${i}</summary><div class="answer">${r}</div></details>`;
  const body = cap('Întrebări frecvente', 'Întrebări și răspunsuri', `Nu găsești răspunsul? Scrie-ne la <a href="mailto:${EMAIL}?subject=ScanDoc">${EMAIL}</a> sau pe <a href="https://wa.me/${WA}" rel="noopener">WhatsApp</a>.`) + `
<section class="sec"><div class="wrap faq">
    <h2>Despre ScanDoc</h2>
    ${q('cost', 'Cât costă?', `<p>Primele 30 de zile ai totul, gratuit. Apoi scanarea, PDF-ul imagine și cel căutabil, vizualizarea, partajarea și verificarea semnăturilor rămân gratuite pe viață, la fel și „Semnează cu altă aplicație” (trimiterea PDF-ului la aplicația de semnare a furnizorului). ScanDoc Pro de pe site costă ${PRET}, o singură plată, pe viață. <a href="../preturi/index.html">Prețuri</a></p>`)}
    ${q('dupa-test', 'Ce se întâmplă după cele 30 de zile?', '<p>Funcțiile Pro primesc ★ și cer licența. Tot ce ai creat se deschide și se poate trimite în continuare. Nu apare filigran și nu apar reclame.</p>')}
    ${q('iphone', 'Merge pe iPhone?', '<p>Încă nu. Versiunea pentru iPhone e în pregătire și va apărea în App Store. De pe site se instalează doar pe Android 9 sau mai nou.</p>')}
    ${q('magazin', 'De ce nu e în Magazin Play?', '<p>Va fi. Până atunci îl instalezi de pe acest site. Licența de pe site merge doar în aplicația de pe site; în magazine plata se va face prin magazin.</p>')}
    ${q('limbi', 'În ce limbi merge?', '<p>Interfața și recunoașterea textului sunt în cele 24 de limbi oficiale ale UE. Traducerile interfeței sunt făcute automat; dacă vezi o greșeală, scrie-ne.</p>')}
    <h2>Confidențialitate</h2>
    ${q('internet', 'Trimite ScanDoc documentele undeva?', '<p>Nu. Aplicația nu are permisiunea de internet pe Android, deci nu poate trimite nimic. Recunoașterea textului, conversiile și semnarea se fac pe telefon. Un fișier pleacă doar când îl partajezi sau îl salvezi tu. <a href="../confidentialitate/index.html">Confidențialitate</a></p>')}
    ${q('backup', 'Documentele intră în backup-ul Google?', '<p>Nu: sunt excluse și din backup-ul în cloud, și din transferul pe un telefon nou. Le muți exportându-le.</p>')}
    ${q('anonimizare', 'Anonimizarea doar acoperă textul cu negru?', '<p>Nu. Paginile cu zone anonimizate se refac, iar textul șters nu mai există în fișier. Se elimină și metadatele.</p>')}
    <h2>Semnătura electronică</h2>
    ${q('calificata', 'Semnătura din ScanDoc este calificată?', '<p>ScanDoc creează o semnătură electronică avansată cu certificatul tău. Ea e calificată doar dacă certificatul e calificat și cheia stă pe un dispozitiv calificat: token, card sau semnarea la distanță a furnizorului. Un fișier .pfx nu e un astfel de dispozitiv. Pentru semnătura calificată folosești „Semnează cu altă aplicație”: PDF-ul merge la aplicația furnizorului și înapoi în ScanDoc pentru verificare.</p>')}
    ${q('valabila', 'E valabilă semnătura în fața unei instituții?', '<p>Depinde de ce cere instituția și de nivelul semnăturii. ScanDoc nu poate garanta acceptarea unui document; verifică cerința instituției. Semnătura desenată cu degetul este o imagine, nu o semnătură electronică calificată.</p>')}
    ${q('token', 'Pot semna cu tokenul USB sau cu buletinul electronic direct din ScanDoc?', '<p>Nu direct. Trimiți PDF-ul aplicației furnizorului sau celei oficiale pentru cartea de identitate electronică, apoi îl deschizi înapoi în ScanDoc ca să verifici semnătura.</p>')}
    ${q('verificare', 'Pot verifica o semnătură fără aplicație?', '<p>Da: <a href="../verificare.html">pagina de verificare</a> merge direct în browser, iar fișierul nu pleacă de pe dispozitiv. Pentru Lista de încredere a UE și revocare, folosește validatorul Comisiei Europene.</p>')}
    <h2>Licența</h2>
    ${q('cheie', 'Cum activez licența?', '<p>Setări → ScanDoc Pro → „Ai deja o cheie de licență?”: scanezi codul QR, îl citești dintr-o imagine sau lipești cheia (SD1-…), apoi „Activează”. Merge fără internet.</p>')}
    ${q('telefon-nou', 'Am schimbat telefonul. Pierd licența?', '<p>Nu. Cheia nu e legată de un anumit telefon: o activezi din nou pe telefonul nou. Documentele le muți exportându-le înainte.</p>')}
    ${q('cheie-pierduta', 'Am pierdut cheia. Ce fac?', `<p>Scrie-ne la <a href="mailto:${EMAIL}?subject=ScanDoc%20cheie">${EMAIL}</a> de pe adresa folosită la plată.</p>`)}
    ${q('buton-aplicatie', 'Ce face „Cumpără pe site” din aplicație?', '<p>Din versiunea 1.3.1 deschide în browser pagina de plată de pe site. Cât timp plata pe site nu e deschisă, pagina spune „în curând” și îți arată cum ne scrii. În versiunea 1.3.0 butonul nu duce încă acolo: actualizează aplicația sau cumpără de pe <a href="../preturi/index.html">pagina de prețuri</a>.</p>')}
    <h2>Instalarea</h2>
    ${q('sursa', 'Android spune că aplicația e dintr-o sursă necunoscută. E periculos?', '<p>Mesajul apare la orice aplicație instalată din afara Magazinului Play. Ca să fii sigur că ai fișierul nostru, compară codul SHA-256 de pe <a href="../descarcare/index.html">pagina de descărcare</a>.</p>')}
    ${q('greseli-ocr', 'Pot folosi direct textul recunoscut într-un document oficial?', '<p>Verifică-l întâi. Recunoașterea textului poate greși, mai ales pe poze neclare sau făcute foarte oblic. Din versiunea 1.3.4, ScanDoc marchează cu galben cuvintele citite nesigur (în editor și în Word, cu numărul lor sus în editor) și cu roșu numerele care au forma unui CNP, CUI, IBAN sau ISBN, dar a căror cifră de control nu se potrivește. Ce nu e marcat poate fi totuși greșit, iar un număr cu cifra de control corectă poate fi totuși alt număr decât cel de pe hârtie; marcajele te ajută să știi unde să te uiți întâi. Din versiunea 1.3.5, pentru română și engleză, cuvintele din dicționar se marchează doar când recunoașterea e foarte nesigură, deci pe o poză bună vezi puține marcaje. PDF-ul căutabil păstrează imaginea originală, deci acolo vezi mereu documentul exact.</p>')}
    ${q('unghi', 'Trebuie să țin telefonul exact deasupra foii?', '<p>Pentru forma paginii, nu: ea se recunoaște din orice unghi. Din versiunea 1.3.3 poți fotografia foaia din lateral, cu telefonul înclinat (din 1.3.4 și foarte razant, aproape culcat), cu foaia rotită sau cu susul în jos: ScanDoc corectează perspectiva, întoarce pagina după direcția rândurilor și o aduce dreaptă, fără să taie textul de pe margini. La fel și pozele importate din galerie.</p><p>Pentru text mic și pentru tabele (extrase de cont, facturi), da, cât se poate: ține telefonul cât mai drept deasupra foii și cât mai aproape, cât să încapă toată pagina. Dintr-un unghi mare, literele din partea îndepărtată au prea puțini pixeli, iar textul recunoscut din ele are mai multe greșeli. Din versiunea 1.3.5, ScanDoc îți spune când o pagină e prea neclară pentru text sigur și păstrează din câteva cadre la rând pe cel mai clar. Documentul oficial rămâne PDF-ul (sau PDF-ul căutabil), care păstrează imaginea paginii exact cum e.</p><p>Unde poate greși: o foaie albă pe o masă albă, fără umbră între ele (atunci păstrează toată poza și tragi colțurile cu degetul), și o pagină fără text, care se îndreaptă din margini, dar nu se întoarce singură.</p>')}
    ${q('actualizare', 'Cum actualizez?', '<p>Instalezi versiunea nouă peste cea veche. Documentele, perioada de test și licența rămân. Nu dezinstala înainte.</p>')}
    ${q('arm64', 'Ce aleg: universal sau arm64?', '<p>Dacă nu știi, universal: merge pe orice telefon. Varianta arm64 e mai mică și merge pe aproape toate telefoanele din ultimii ani.</p>')}
</div></section>`;
  pagina(rel, body);
}

// ---------------------------------------------------------------- confidențialitate
function confidentialitate() {
  const rel = 'scandoc/confidentialitate/index.html';
  const LIMBI = [['ro', 'Română'], ['en', 'English'], ['bg', 'Български'], ['cs', 'Čeština'], ['da', 'Dansk'], ['de', 'Deutsch'], ['el', 'Ελληνικά'], ['es', 'Español'], ['et', 'Eesti'], ['fi', 'Suomi'], ['fr', 'Français'], ['ga', 'Gaeilge'], ['hr', 'Hrvatski'], ['hu', 'Magyar'], ['it', 'Italiano'], ['lt', 'Lietuvių'], ['lv', 'Latviešu'], ['mt', 'Malti'], ['nl', 'Nederlands'], ['pl', 'Polski'], ['pt', 'Português'], ['sk', 'Slovenčina'], ['sl', 'Slovenščina'], ['sv', 'Svenska']];
  const body = cap('Confidențialitate', 'ScanDoc nu colectează date', 'Rezumatul de mai jos nu înlocuiește politica; textul complet e publicat în 24 de limbi.') + `
<section class="sec"><div class="wrap"><article class="prose">
  <h2>Pe scurt</h2>
  <ul class="feat">
    <li>Aplicația nu are permisiunea de internet pe Android: nu poate trimite nimic. Nu există cont, reclame, statistici sau rapoarte de utilizare.</li>
    <li>Documentele, semnăturile salvate, certificatul păstrat (opțional) și licența stau doar pe telefon, în spațiul privat al aplicației, excluse din backup.</li>
    <li>Camera se folosește doar pentru scanare și pentru codul QR al licenței. Biometria, doar pentru deblocarea certificatului de semnătură păstrat; datele biometrice rămân la sistemul telefonului.</li>
    <li>Ancorarea în blockchain (opțională) se face în browser, pe pagina noastră. Fișierul și datele din el nu pleacă de pe telefon: amprenta fișierului ajunge la pagină în partea adresei de după #, pe care browserul nu o trimite serverului, iar serverele publice OpenTimestamps primesc doar o amprentă derivată din ea și dintr-un număr aleator.</li>
    <li>La cumpărarea pe site, plata o procesează Stripe; noi primim adresa de e-mail pentru licență.</li>
    <li>Operatorul: Denciuț Grigore Bogdan I.I. (BOBO), Baia Mare. Contact: <a href="mailto:${EMAIL}">${EMAIL}</a>.</li>
  </ul>
  <h2>Politica completă</h2>
  <p>${LIMBI.map(([c, n]) => `<a href="${PRIVACY}${c}.html" rel="noopener" hreflang="${c}">${n}</a>`).join(' · ')}</p>
  <p class="small muted">Varianta în limba română prevalează. Același link e în aplicație: Setări → Despre → „Politica de confidențialitate”.</p>
</article></div></section>`;
  pagina(rel, body);
}

acasa();
functii();
preturi();
descarcare();
tutorial(src.instalare, 'scandoc/instalare/index.html', '1-instalare', 'ScanDoc-Ghid-instalare.pdf',
  ['../folosire/index.html', 'Mai departe: cum se folosește']);
tutorial(src.utilizare, 'scandoc/folosire/index.html', '2-scanare-pdf-excel', 'ScanDoc-Ghid-utilizare.pdf',
  ['../instalare/index.html', 'Înapoi la instalare']);
ghiduri();
practice();
capVerificare();
intrebari();
confidentialitate();
