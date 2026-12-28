// BOBO Traducător: generează paginile traducator/ (prezentare, ghid, termeni, retragere).
// Datele descărcării vin din config/traducator.json, termenii din traducator/TERMENI.md (copia lui bobo-traducator/legal/TERMENI.md).
// Rulare: node scripts/genereaza-traducator.mjs && node scripts/actualizeaza-pagini.mjs
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, pageShell } from './lib/sablon.mjs';
import { markdown } from './lib/md.mjs';
import { srcset } from './imagini-mici.mjs';

const C = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/traducator.json'), 'utf8'));
const MB = (C.marime_octeti / 1048576).toFixed(1).replace('.', ',') + ' MB';
const COS = 'https://bobobrowser.eu/api/licente/checkout/start?produs=traducator&amp;pachet=';
const out = (rel, o) => { const f = path.join(ROOT, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, pageShell({ rel, ...o })); };
const poza = (n, alt, R = '', eager = false) => `<a class="shot" href="${R}img/${n}.jpg"><img src="${R}img/${n}.jpg"${srcset(`traducator/img/${n}.jpg`, `${R}img/${n}.jpg`, 1366, eager ? 'mare' : R ? 'ghid' : 'jumatate')} width="1366" height="820" alt="${alt}"${eager ? '' : ' loading="lazy"'}></a>`;
const STIL = `<style>
.cab-g{display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:18px}
.cab-duo{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,430px),1fr));gap:26px;align-items:center;margin-top:34px}
.shot{display:block}.shot img,.cab-video{width:100%;height:auto;border-radius:12px;border:1px solid var(--line);box-shadow:var(--shadow)}
.cab-reel{display:flex;flex-wrap:wrap;gap:26px;margin:22px 0}.cab-reel figure{margin:0;width:min(100%,300px)}
.cab-row{display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin:20px 0 10px}
.cab-pret{display:grid;grid-template-columns:repeat(auto-fit,minmax(235px,1fr));gap:18px;margin-top:22px}
.cab-pret .plan{display:flex;flex-direction:column}.cab-pret .actions{margin-top:auto}
.cab-pasi{counter-reset:p;list-style:none;padding:0;display:grid;gap:20px}.cab-pasi>li{counter-increment:p;padding-left:52px;position:relative}
.cab-pasi>li::before{content:counter(p);position:absolute;left:0;top:0;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(180deg,#ecc874,#c08f3c);color:#24103a;font-weight:700}
.cab-sha{word-break:break-all;font-family:Consolas,monospace;font-size:.85rem}
.cab-form{display:grid;gap:6px;max-width:560px}.cab-form label{font-weight:600;margin-top:8px}
.cab-form input,.cab-form textarea{font:inherit;padding:10px 12px;border-radius:10px;border:1px solid var(--line);background:rgba(0,0,0,.2);color:var(--fg)}
:root[data-style="vintage"] .cab-form input,:root[data-style="vintage"] .cab-form textarea{background:rgba(255,255,255,.6)}
.cab-form .btn{justify-self:start;margin-top:10px}.cab-err{color:#ffb4a8}:root[data-style="vintage"] .cab-err{color:#a3261a}
.cab-form[hidden],.card[hidden]{display:none}
.cab-conf{white-space:pre-wrap;font-size:.92rem;border:1px solid var(--line);border-radius:10px;padding:14px;max-height:420px;overflow:auto}
</style>`;
const video = (src, titlu, poster) => src ? `<figure style="margin:26px 0"><video class="cab-video" controls preload="none" playsinline poster="${poster}"><source src="${src}" type="video/mp4"></video><figcaption class="muted small">${titlu}</figcaption></figure>` : '';
const descarca = `<a class="btn gold" href="${C.url}" rel="noopener">Descarcă gratuit pentru Windows</a>`;

/* ------------------------------------------------ prezentarea */
const plan = (id, titlu, lei, eur, cine, linii, ales) => `<div class="plan${ales ? ' featured' : ''}"><h3>${titlu}</h3><p class="price">${lei} lei <span class="muted small">/ ${eur} €</span></p><p class="per">${cine}</p><ul>${linii.map((x) => `<li>${x}</li>`).join('')}</ul><div class="actions"><a class="btn ${ales ? 'gold' : 'ghost'}" href="${COS}${id}" rel="nofollow">Cumpără: ${lei} lei</a></div></div>`;
out('traducator/index.html', {
  title: 'BOBO Traducător: program pentru traducători autorizați',
  description: 'Program pentru traducători și interpreți autorizați: numără paginile, scrie formula de certificare, ține registrele. 299 lei o dată, 30 de zile gratuit.',
  body: `${STIL}
<div class="page-head"><div class="wrap">
  <div class="eyebrow">BOBO Traducător · pentru traducători și interpreți autorizați · Windows 10 și 11</div>
  <h1>De la „cât costă?” până la traducerea certificată, într-un singur program.</h1>
  <p class="lead">Numără paginile, face oferta, ține termenele, scrie formula de certificare, completează registrul și face factura. Actele clienților rămân pe calculatorul tău, criptate. Plătești o singură dată, fără abonament.</p>
  <p class="cab-row">${descarca} <a class="btn ghost" href="#pret">299 lei, o singură dată</a></p>
  <p class="price-line">30 de zile gratuit, cu toate funcțiile · fără card, fără cont, fără email · ${MB}</p>
  <p><a href="ghid/index.html">Cum se instalează și cum se folosește, pas cu pas</a></p>
  ${poza('azi', 'BOBO Traducător, ecranul „Azi”: lucrări cu termen apropiat, programări, solicitări și oferte fără răspuns', '', true)}
  <p class="muted small">Toate numele din imagini sunt inventate.</p>
</div></div>

<section class="sec"><div class="wrap">
  <div class="eyebrow">Confidențialitate</div>
  <h2>Actele clienților nu trec prin niciun server</h2>
  <div class="cab-g" style="margin-top:20px">
    <div class="card"><h3>Totul stă la tine</h3><p>Datele se păstrează pe calculatorul tău. Și numărarea paginilor se face tot acolo: fișierul nu se încarcă nicăieri. Nu avem acces la nimic din ce scrii. Internetul îi trebuie programului la activare și cel puțin o dată la 30 de zile, ca să verifice licența.</p></div>
    <div class="card"><h3>Criptat, cu parola ta</h3><p>Clienții, lucrările, documentele și fișierele atașate sunt criptate (AES-256). Încui programul cu Ctrl+L. Dacă uiți, se încuie singur după 10 minute fără activitate sau după cât alegi tu. Ai și un cod de recuperare, pe hârtie, dacă uiți parola.</p></div>
    <div class="card"><h3>Nu îți blocăm arhiva</h3><p>Dacă nu cumperi după probă, poți în continuare să deschizi, să cauți, să tipărești și să exporți tot ce ai scris. Se oprește doar adăugarea și modificarea.</p></div>
  </div>
</div></section>

<section class="sec" id="functii"><div class="wrap">
  <div class="eyebrow">Ce face</div>
  <h2>Drumul unui act, de la ofertă la registru</h2>
  <div class="cab-duo"><div><h3>Numără paginile în locul tău</h3><p>Tragi fișierele peste program și vezi caracterele cu și fără spații, cuvintele, cuvintele repetate și paginile convenționale. Citește .docx, PDF cu text, .xlsx, .pptx, .odt, .rtf, .txt, subtitrări .srt și pagini web. Regula o alegi tu: 2.000 sau 1.800 de caractere, cu sau fără spații, cum rotunjești, cât este minimul.</p></div>${poza('numara', 'Numărarea paginilor dintr-un fișier, după regula biroului')}</div>
  <div class="cab-duo">${poza('lucrare', 'O lucrare: limbile, paginile, tariful, termenul și pașii parcurși')}<div><h3>Oferte, comenzi, termene</h3><p>Prețul se socotește singur din tarif, pagini, spor de urgență și reducerea clientului. Tipărești oferta, iar când clientul acceptă, devine comandă dintr-un clic. La fiecare act vezi pașii (tradus, verificat, certificat, legalizat) și ce urmează. Legalizarea, apostila și curierul se adaugă ca și costuri.</p></div></div>
  <div class="cab-duo"><div><h3>Formula de certificare, fără locuri goale</h3><p>Textul românesc urmează art. 320 din Regulamentul Legii 36/1995, așa cum îl cunoaștem la data versiunii. Programul pune singur datele din lucrare, îți spune ce lipsește și nu te lasă să tipărești formula cu goluri. Când traduci într-o limbă străină, o scrie și în limba aceea. Ai texte de lucru în engleză, franceză, germană, italiană și spaniolă, pe care le verifici și le corectezi; pentru celelalte limbi scrii o dată textul tău.</p></div>${poza('certificare', 'Certificarea unei traduceri: formula completată în română și în engleză')}</div>
  <div class="cab-duo">${poza('registre', 'Registrul de traduceri certificate')}<div><h3>Registrele, la un loc</h3><p>Traducerile certificate și cererile scrise intră singure în registru, din lucrare și din comandă. Solicitările autorităților și intrările și ieșirile le scrii tu. Numerele vin automat, în ordine. O greșeală se îndreaptă cu motiv, iar varianta veche rămâne. Cererea scrisă a clientului, pe care o cere formula, se înregistrează și se tipărește din comandă.</p></div></div>
  <div class="cab-duo"><div><h3>Instanțe, parchete, poliție</h3><p>Scrii orele sau paginile și bifezi ce se aplică: limbă rară, urgență, weekend, interpretare simultană. Nota de onorariu iese gata de tipărit, după tarifele din Ordinul 2907/C/2340/2020, pe care le poți schimba dacă tariful în vigoare este altul. Solicitările fără răspuns îți apar pe prima pagină.</p></div>${poza('instante', 'Calculul onorariului pentru instanțe, parchete și poliție')}</div>
  <div class="cab-duo">${poza('calendar', 'Calendarul pe săptămână, cu interpretările echipei')}<div><h3>Interpretări și calendar</h3><p>Ziua, săptămâna sau luna, pentru tine sau pentru toată echipa. Sărbătorile legale sunt marcate, iar programul te avertizează când același traducător are două programări suprapuse sau una în afara orelor lui. Orele de interpretare trec în lucrări, apoi pe factură. Pentru telefon scoți calendarul într-un fișier.</p></div></div>
  <div class="cab-duo"><div><h3>Chitanțe, facturi, e-Factura</h3><p>Oferte, proforme, facturi, chitanțe și storno cu antetul și sigla ta. Pentru clienții din străinătate, factura este bilingvă, cu suma arătată și în valută. Pentru clienții din România, fișierul e-Factura (XML) se face în program, iar tu îl încarci în SPV. Registrul-jurnal se completează singur din încasări și cheltuieli.</p></div>${poza('factura', 'Factură tipărită cu antetul biroului')}</div>
  <div class="cab-duo">${poza('rapoarte', 'Rapoarte: lucrări, pagini, încasări, partea colaboratorilor')}<div><h3>Echipă și rapoarte</h3><p>Fiecare coleg are contul, parola și culorile lui. Secretariatul face comenzi și încasări, dar nu certifică. Vezi câte pagini s-au livrat, ce s-a întârziat, cine nu a plătit și cât are de primit fiecare colaborator.</p></div></div>
  <div class="cab-duo"><div><h3>Arată cum vrei tu</h3><p>Pornește în mov și auriu, culorile BOBO. Alegi din 8 teme sau îți pui singur culoarea fundalului, a scrisului și a butoanelor, mărimea literelor și fontul.</p></div>${poza('culori', 'Culorile programului: teme gata făcute și culori alese de tine')}</div>
  <h3 style="margin-top:44px">Și încă</h3>
  <ul>
    <li>glosarul tău, cu import și export, și modele de traduceri pentru actele care se repetă</li>
    <li>15 șabloane de documente: contracte, proces-verbal de predare, acord de prelucrare a datelor, răspuns la o autoritate, înregistrarea la tribunal, depunerea specimenului la notar</li>
    <li>lista notarilor, cu specimenul depus și tariful de legalizare</li>
    <li>amintirea termenelor: anunțul la tribunal și la minister, asigurarea, declarația unică</li>
    <li>mesaj de reamintire a programării, gata scris pentru WhatsApp sau email, pe care îl trimiți tu</li>
    <li>import de clienți din Excel (CSV) și export complet al datelor, oricând</li>
    <li>căutare în tot biroul cu Ctrl+K</li>
    <li>copie zilnică pe calculator (ultimele 30 de zile de lucru, fără fișierele atașate) și, după ce alegi folderul, una completă pe stick sau pe disc extern, la închidere</li>
  </ul>
</div></section>

<section class="sec" id="video"><div class="wrap">
  <div class="eyebrow">Pe scurt</div>
  <h2>Vezi programul la lucru</h2>
  <div class="cab-reel">
    ${[['1', 'Un act, de la numărat la certificat'], ['2', 'Unde stau actele clienților tăi']].map(([n, t]) => `<figure><video class="cab-video" controls preload="none" playsinline poster="video/reel-${n}.jpg" width="1080" height="1920"><source src="video/reel-${n}.mp4" type="video/mp4"></video><figcaption class="muted small">${t}</figcaption></figure>`).join('\n    ')}
  </div>
  <p>Filmele întregi, cu <a href="ghid/index.html#instalare">instalarea</a> și cu <a href="ghid/index.html#lucru">o comandă de la început la sfârșit</a>, sunt în ghid.</p>
</div></section>

<section class="sec" id="pret"><div class="wrap">
  <div class="eyebrow">Preț</div>
  <h2>O singură plată. Fără abonament.</h2>
  <p class="lead">Încerci 30 de zile gratuit, cu toate funcțiile. Dacă îți place, plătești o dată și folosești versiunea cumpărată fără limită de timp.</p>
  <div class="cab-pret">
    ${plan('1', 'Un traducător', 299, 59, 'licență pe viață, cel mult 3 calculatoare', ['Toate funcțiile', 'De exemplu birou, acasă și laptop', 'Toate actualizările versiunii 1'], true)}
    ${plan('3', '3 traducători', 699, 139, 'licență pe viață, cel mult 9 calculatoare', ['233 lei de traducător', 'O singură cheie pentru birou', 'Toate actualizările versiunii 1'])}
    ${plan('5', '5 traducători', 999, 199, 'licență pe viață, cel mult 15 calculatoare', ['Sub 200 lei de traducător', 'O singură cheie pentru birou', 'Toate actualizările versiunii 1'])}
    ${plan('duo', 'Traducător + Transcriere', 399, 79, '1 traducător, cel mult 3 calculatoare, aceleași pentru ambele programe', ['BOBO Traducător, pe viață', '<a href="../transcriere/index.html">BOBO Transcriere</a>, pe viață: scrie textul din înregistrări, pe calculatorul tău', 'Bun pentru înregistrări audio, interviuri și subtitrări'])}
  </div>
  <p class="guarantee" style="margin-top:22px"><strong>Ai 14 zile în care te poți retrage și primești toți banii înapoi, fără să spui motivul.</strong> Prețurile sunt cu TVA inclus: în lei dacă plătești din România, în euro din alte țări. Plata se face prin Stripe; pe pagina de plată vezi prețul final înainte să plătești. Cheia apare imediat după plată și o trimitem și pe email. Actualizări gratuite, inclusiv de securitate, cel puțin până la 31 decembrie 2029.</p>
  <p class="muted small">Fiecare calculator își ține propriile date; programul nu le sincronizează între calculatoare. Licența se verifică pe internet cel puțin o dată la 30 de zile; altfel programul trece pe „doar citire” până la următoarea conectare. Consumatorii au și garanția legală de conformitate (OUG 141/2021). Vânzător: Denciuț Grigore Bogdan I.I., str. Miron Costin nr. 2A, Baia Mare, Reg. Com. F24/262/2020, CUI 42531849, telefon +40 758 078 781, email grigore.bobo.d@gmail.com. Prin plată accepți <a href="termeni/index.html">termenii</a>. <a href="retragere/index.html">Retrage-te din contract aici</a>.</p>
</div></section>

<section class="sec"><div class="wrap">
  <div class="eyebrow">Sincer</div>
  <h2>Ce nu face</h2>
  <ul>
    <li>Nu traduce și nu verifică traduceri. Nu este un program de traducere asistată, cu memorii de traducere.</li>
    <li>Nu numără actele scanate sau pozele, fiindcă nu au text pe care să îl citească, și nici formatele vechi .doc, .xls și .ppt: pe acelea le salvezi întâi ca .docx, .xlsx sau .pptx.</li>
    <li>Nu ține la zi aceleași date pe mai multe calculatoare. Dacă mai mulți colegi lucrează în același timp pe calculatoare diferite, nu este programul potrivit.</li>
    <li>Nu merge pe telefon, pe Mac sau în browser.</li>
    <li>Nu trimite singur facturile la ANAF, nu se leagă la casa de marcat și nu calculează impozite.</li>
    <li>Nu depune acte la notar sau la minister în locul tău și nu semnează electronic traducerile.</li>
  </ul>
  <p class="muted small">BOBO Traducător este un produs independent al Denciuț Grigore Bogdan I.I. Nu este realizat, aprobat sau recomandat de Ministerul Justiției, de Uniunea Națională a Notarilor Publici sau de o asociație a traducătorilor. Șabloanele sunt modele de plecare: le verifici și le adaptezi situației tale.</p>
</div></section>

<section class="sec" id="intrebari"><div class="wrap faq">
  <h2>Întrebări frecvente</h2>
  <details><summary>Ce se întâmplă după cele 30 de zile de probă?</summary><p>Programul trece pe „doar citire”. Deschizi, cauți, tipărești și exporți tot ce ai scris, dar nu mai poți adăuga sau modifica. Când introduci cheia de licență, continui de unde ai rămas.</p></details>
  <details><summary>Dacă se strică laptopul, pierd datele?</summary><p>Nu, dacă ai o copie pe un stick sau pe un disc extern. În Setări, la Copii de siguranță, alegi folderul, iar programul pune acolo o copie completă și criptată la fiecare închidere. Pe calculatorul nou instalezi programul și deschizi copia cu parola ta.</p></details>
  <details><summary>Ce fac dacă uit parola?</summary><p>Folosești codul de recuperare pe care îl primești la început. Păstrează-l pe hârtie. Dacă le pierzi pe amândouă, nimeni nu mai poate deschide datele, nici noi.</p></details>
  <details><summary>Notarul acceptă formula din program?</summary><p>Textul românesc urmează art. 320 din Regulamentul Legii 36/1995, așa cum îl cunoaștem la data versiunii. Traducerea lui în alte limbi nu este dată de lege: textele noastre sunt de lucru, iar tu le verifici și le semnezi. Textul românesc nu se poate schimba: art. 320 alin. (2) interzice modificarea lui. Textele în alte limbi le poți corecta în Setări, la Formule.</p></details>
  <details><summary>Registrul din program ține loc de cel pe hârtie?</summary><p>Nu am găsit un model oficial obligatoriu, așa că am ales coloanele după datele pe care le cere formula de certificare. Îl poți tipări oricând. Dacă instanța sau notarul îți cere o anumită formă, urmează-o pe aceea.</p></details>
  <details><summary>Pot lucra pe două calculatoare?</summary><p>Licența merge pe cel mult 3 calculatoare, dar fiecare își ține datele lui. Ca să treci pe altul, duci copia de siguranță. Nu lucra în paralel pe două calculatoare la aceleași comenzi: registrele și facturile ar avea numere duble.</p></details>
  <details><summary>Suntem mai mulți în birou. Merge?</summary><p>Da, pe același calculator. Fiecare coleg are contul lui: administrator, traducător sau secretariat. Drepturile împart munca în program, dar nu sunt o criptare separată pentru fiecare. Pentru mai mulți traducători alegi pachetul de 3 sau de 5.</p></details>
  <details><summary>Pot aduce clienții și glosarul din Excel?</summary><p>Da, din Excel salvat ca CSV. Lucrările și facturile din alte programe nu se importă; pentru numerotare scrii numărul de la care continui.</p></details>
  <details><summary>De ce îmi arată Windows un avertisment la instalare?</summary><p>Programul este nou și nu are încă un certificat Windows plătit, așa că SmartScreen avertizează. Apeși „Mai multe informații”, apoi „Executare în orice caz”. Poți verifica fișierul descărcat după codul SHA-256 din <a href="ghid/index.html#instalare">ghid</a>.</p></details>
  <details><summary>Primesc factură?</summary><p>Plata o încasează Stripe, care îți trimite pe email documentul de plată. Noi nu emitem separat o factură și nu îți putem garanta că pe document apare CUI-ul biroului. Dacă ai nevoie de el pentru contabilitate, scrie-ne înainte să cumperi.</p></details>
  <details><summary>Pot primi banii înapoi?</summary><p>Da, în 14 zile de la plată, fără motiv, și dacă ai cumpărat pe birou. Cel mai simplu este pe pagina <a href="retragere/index.html">Retrage-te din contract aici</a>. Primești toți banii în cel mult 14 zile.</p></details>
</div></section>

<section class="sec" id="ghiduri"><div class="wrap">
  <h2>Ghiduri utile pentru traducători</h2>
  <p><a href="ghiduri/formula-certificare-traducere/index.html">Formula de certificare a traducerii</a> · <a href="ghiduri/numarare-pagini-traducere/index.html">Cum se numără paginile unei traduceri</a> · <a href="ghiduri/tarif-traducator-autorizat-instante/index.html">Tariful pentru instanțe, parchete și poliție</a> · <a href="ghiduri/traducere-autorizata-legalizata-apostila/index.html">Autorizată, legalizată sau cu apostilă</a> · <a href="ghiduri/registru-traducator-autorizat/index.html">Registrul traducătorului</a> · <a href="ghiduri/oferta-traducere-pret-termen/index.html">Oferta: preț și termen</a></p>
</div></section>

<section class="sec" id="descarca"><div class="wrap">
  <h2>Încearcă-l cu un birou de probă</h2>
  <p class="lead">Instalezi, faci un birou separat, de probă, și treci un act inventat prin tot programul. Într-o jumătate de oră vezi dacă ți se potrivește.</p>
  <p class="cab-row">${descarca} <a class="btn ghost" href="ghid/index.html">Ghidul pas cu pas</a></p>
  <p class="muted small">Versiunea ${C.versiune} · ${MB} · Windows 10 sau 11, pe 64 de biți · SHA-256: <span class="cab-sha">${C.sha256}</span></p>
</div></section>` });

/* ------------------------------------------------ ghidul */
out('traducator/ghid/index.html', {
  title: 'Ghid BOBO Traducător: instalare și folosire pas cu pas',
  description: 'Cum instalezi BOBO Traducător, cum îți pui antetul și tarifele, cum faci o ofertă, o comandă, o certificare și o factură și cum faci copia de siguranță.',
  body: `${STIL}
<div class="page-head"><div class="wrap">
  <p class="crumbs"><a href="../index.html">BOBO Traducător</a> › Ghid</p>
  <h1>De la instalare la prima traducere certificată</h1>
  <p class="lead">Prima parte îți ia vreo zece minute. Restul îl citești când ai nevoie.</p>
  <p><a href="#instalare">Instalare</a> · <a href="#pornire">Prima pornire</a> · <a href="#pregatire">Antet, tarife, reguli</a> · <a href="#lucru">O comandă, pas cu pas</a> · <a href="#registre">Registre</a> · <a href="#instante">Instanțe și interpretări</a> · <a href="#bani">Facturi</a> · <a href="#colegi">Colegii</a> · <a href="#copii">Copii de siguranță</a> · <a href="#licenta">Licența</a> · <a href="#probleme">Dacă nu merge</a></p>
</div></div>
<section class="sec" id="instalare"><div class="wrap prose">
  <h2>1. Instalarea</h2>
  ${video(C.video_instalare, 'Instalarea și prima pornire', '../img/azi.jpg')}
  <ol class="cab-pasi">
    <li><b>Descarcă programul.</b> <p>${descarca}</p><p class="muted small">${C.fisier}, ${MB}. Windows 10 sau 11, pe 64 de biți.</p></li>
    <li><b>Deschide fișierul descărcat.</b> Windows poate arăta o fereastră albastră: „Windows v-a protejat PC-ul”. Apare la programele noi, fără certificat plătit. Apasă <b>Mai multe informații</b>, apoi <b>Executare în orice caz</b>.</li>
    <li><b>Mergi înainte până la capăt.</b> Nu îți trebuie parolă de administrator. Dacă Windows nu are componenta WebView2, instalatorul o ia de la Microsoft, deci ai nevoie de internet.</li>
    <li><b>Pornește programul</b> din meniul Start: BOBO Traducător.</li>
  </ol>
  <details><summary>Vrei să verifici fișierul?</summary><p>Din meniul Start deschizi „PowerShell”, lipești rândul de mai jos și apeși Enter.</p><p><code>Get-FileHash "$env:USERPROFILE\\Downloads\\${C.fisier}"</code></p><p>Codul trebuie să fie acesta (literele mari sau mici nu contează):</p><p class="cab-sha">${C.sha256}</p><p>Dacă este altul, nu instala fișierul și scrie-ne.</p></details>
</div></section>
<section class="sec" id="pornire"><div class="wrap prose">
  <h2>2. Prima pornire</h2>
  <ol class="cab-pasi">
    <li><b>Pornește proba.</b> Citești termenii și bifezi „Am citit și accept Termenii.” și „Sunt de acord cu citirea și trimiterea acestor coduri.” Codurile sunt ale calculatorului și țin evidența probei și a licenței. Apoi apeși „Pornește proba”. În timpul probei ai nevoie de internet doar acum. Cu licență, programul se conectează cel puțin o dată la 30 de zile. Nimic despre clienți nu se trimite.</li>
    <li><b>Nu ești de acord cu citirea codurilor?</b> Apeși „Nu sunt de acord: mergi mai departe doar cu citire”. Atunci programul nu trimite nimic, dar proba nu pornește și nu poți face un birou nou. Poți deschide o copie de siguranță, o poți citi, tipări și exporta. Dacă pe calculator există deja date, butonul se numește „Nu sunt de acord: deschide dosarele doar pentru citire”. Te poți răzgândi oricând: apeși „Vezi termenii și dă acordul”.</li>
    <li><b>Creează biroul.</b> Scrii numele, alegi o parolă de cel puțin 10 caractere (o propoziție scurtă e foarte bună) și culorile.</li>
    <li><b>Tipărește codul de recuperare</b> și pune-l sub cheie, nu lângă calculator. Este singura cale de a intra dacă uiți parola.</li>
  </ol>
  <p class="notice">Fă-ți mâna pe un client inventat, dar nu trece în registru acte de probă: o poziție din registru nu se șterge, doar se anulează. La fel, o factură emisă se poate doar storna. Dacă vrei să încerci tot, fă un birou separat: Ctrl+L, apoi „Alte opțiuni” → „Adaugă alt birou”.</p>
</div></section>
<section class="sec" id="pregatire"><div class="wrap prose">
  <h2>3. Antetul, tarifele și regulile</h2>
  <ol class="cab-pasi">
    <li><b>Setări → Birou și antet.</b> Scrie numele ca în autorizație, numărul și data autorizației și limbile: ele intră în formula de certificare. Apasă „Pune sigla” și alege imaginea. La sfârșit apasă „Salvează”.</li>
    <li><b>Setări → Tarife.</b> Scrie tarifele pe limbi. Un tarif poate fi pe pagină, pe cuvânt, pe document, pe oră sau fix. Prețul se completează apoi singur.</li>
    <li><b>Setări → Pagini și costuri.</b> Alege câte caractere are pagina ta, cum rotunjești și costurile obișnuite: legalizare, apostilă, curier.</li>
    <li><b>Setări → Formule.</b> Dacă traduci într-o limbă străină, citește și corectează formula în limba aceea.</li>
    <li><b>Setări → Facturare și registre.</b> Dacă ai deja facturi și registre, scrie numărul de la care continui.</li>
  </ol>
  ${poza('culori', 'Setări, fila Culori', '../')}
</div></section>
<section class="sec" id="lucru"><div class="wrap prose">
  <h2>4. O comandă, de la început la sfârșit</h2>
  ${video(C.video_folosire, 'O comandă în BOBO Traducător', '../img/lucrare.jpg')}
  <ol class="cab-pasi">
    <li><b>Numără paginile.</b> „Unelte” → „Numără pagini”: tragi fișierele acolo. Poți număra și direct din lucrare, cu „Numără dintr-un fișier”.</li>
    <li><b>Comandă nouă.</b> Alegi clientul sau îi scrii numele și îl adaugi pe loc. Pentru fiecare act scrii titlul așa cum apare pe el, limbile, livrarea și termenul. „Încă un act, cu aceleași limbi” te scutește de rescris. Dacă e doar o cerere de preț, alegi că este ofertă, o salvezi, apoi din comandă apeși „Tipărește oferta”.</li>
    <li><b>Oferta acceptată.</b> Deschizi comanda și apeși „Oferta a fost acceptată”.</li>
    <li><b>Cererea scrisă.</b> În comandă apeși „Înregistrează și tipărește cererea”. Clientul o semnează, iar tu o păstrezi: formula de certificare îi cere numărul și data.</li>
    <li><b>Lucrezi.</b> Bifezi pașii în lucrare (tradus, verificat) și apeși „Salvează”. Fișierele le poți atașa la client, criptate.</li>
    <li><b>Certifică.</b> Din lucrare apeși „Certifică”. Verifici datele și alegi ce ți s-a prezentat. Formula spune că onorariul s-a încasat și cere documentul de plată: apeși „Trece încasarea acum”, apoi „Emite și tipărește”, iar numărul chitanței intră singur în formulă. La sfârșit apeși „Trece în registru și tipărește”. Dacă lipsește ceva, programul îți spune ce.</li>
    <li><b>Livrează.</b> Apeși „Livrează”. Poți tipări și un proces-verbal de predare, din șabloane.</li>
    <li><b>Pleci de la birou?</b> Ctrl+L încuie programul. Ce ai început rămâne ca ciornă. Cu Ctrl+K cauți în tot biroul.</li>
  </ol>
  ${poza('certificare', 'Certificarea unei traduceri', '../')}
</div></section>
<section class="sec" id="registre"><div class="wrap prose">
  <h2>5. Registrele</h2>
  <p>În „Registre” ai patru registre: traduceri certificate, cereri, solicitări ale autorităților, intrări și ieșiri. Primele două se completează din lucrări și comenzi. Le tipărești sau le scoți în Excel. O greșeală se îndreaptă cu „Îndreaptă” și cu motiv, iar varianta veche rămâne în istoric. O poziție nu se șterge, doar se anulează.</p>
  <p class="notice">Coloanele sunt alese de noi, după datele din formula de certificare: nu am găsit un model oficial obligatoriu.</p>
</div></section>
<section class="sec" id="instante"><div class="wrap prose">
  <h2>6. Instanțe și interpretări</h2>
  <ol class="cab-pasi">
    <li><b>Solicitarea.</b> O treci în „Registre” → „Solicitări ale autorităților”. Dacă accepți, programul te întreabă dacă pune termenul în calendar. Două refuzuri nejustificate într-un an pot duce la pierderea autorizației, așa că solicitările fără răspuns apar pe „Azi”.</li>
    <li><b>Interpretarea.</b> În calendar, după întâlnire, apeși „A avut loc”: orele devin o lucrare cu preț.</li>
    <li><b>Nota de onorariu.</b> „Unelte” → „Tariful instanțelor”: scrii orele sau paginile, bifezi majorările și tipărești nota. Suma finală o stabilește autoritatea.</li>
  </ol>
  ${poza('instante', 'Tariful instanțelor', '../')}
</div></section>
<section class="sec" id="bani"><div class="wrap prose">
  <h2>7. Chitanțe și facturi</h2>
  <ol class="cab-pasi">
    <li><b>Factură.</b> Din comandă sau din dosarul clientului, fila „Plăți”. Programul ia tot ce este acceptat și nefacturat.</li>
    <li><b>Încasarea.</b> Apeși „Încasează” în dreptul facturii și alegi cum s-a plătit.</li>
    <li><b>e-Factura.</b> Apeși „e-Factura” și salvezi fișierul XML, pe care îl încarci tu în SPV. Programul nu trimite nimic la ANAF.</li>
    <li><b>Ai greșit?</b> O factură emisă nu se modifică. Apeși „Stornează” și faci alta. Dacă factura greșită era deja plătită, programul te întreabă dacă muți banii pe cea nouă.</li>
    <li><b>Registrul-jurnal.</b> Se face singur din încasări și cheltuieli. Îl tipărești pe an sau îl exporți pentru contabil.</li>
  </ol>
  <p class="notice">Obligațiile și termenele (e-Factura, TVA, casa de marcat) depind de forma în care lucrezi și se schimbă. Confirmă totul cu contabilul tău.</p>
</div></section>
<section class="sec" id="colegi"><div class="wrap prose">
  <h2>8. Colegii</h2>
  <p>În Setări → Echipa scrii traducătorii, cu autorizația lor și cu partea care li se cuvine. În Setări → Conturi le faci câte un cont, pe același calculator: administrator, traducător sau secretariat. Fiecare intră cu parola lui și își alege culorile.</p>
  <p class="notice">Drepturile împart munca în program, dar nu sunt o criptare separată pentru fiecare. Dă conturi numai celor obligați la confidențialitate.</p>
</div></section>
<section class="sec" id="copii"><div class="wrap prose">
  <h2>9. Copiile de siguranță</h2>
  <ol class="cab-pasi">
    <li><b>Alege un loc în afara calculatorului.</b> Setări → Copii de siguranță → „Alege folderul”: un stick sau un disc extern. Un folder sincronizat online merge și el, dar citește întâi ce scrie acolo despre informarea clienților și contractul cu furnizorul. La fiecare închidere, programul pune acolo o copie completă și criptată.</li>
    <li><b>Ai șters ceva din greșeală?</b> Uită-te întâi în „Coș” și apasă „Refă”. Numai dacă nu este acolo: încui programul (Ctrl+L), apoi „Alte opțiuni” → „Revino la o stare anterioară”, scrii parola din ziua acelei copii și apeși „Revino aici” în dreptul uneia dintre ultimele 30 de zile de lucru. Atenție: tot biroul revine la acea stare, iar ce ai scris după aceea nu mai apare. Starea de acum se păstrează în aceeași listă, ca să te poți întoarce.</li>
    <li><b>Calculator nou.</b> Instalezi programul. Pe primul ecran apeși „Am deja o cheie”, bifezi cele două acorduri, scrii cheia și apeși „Activează”. Pe ecranul „Bine ai venit!” nu crea alt birou: apeși „Am deja o copie de siguranță”, apoi „Deschide o copie de siguranță (.bobotraducator)”, alegi fișierul de pe stick, scrii parola din ziua copiei și apeși „Restaurează”. La sfârșit compari ultimele numere de facturi și de registru cu hârtiile.</li>
  </ol>
  <p class="notice"><b>O copie de pe același calculator nu te ajută dacă se strică discul sau se fură laptopul.</b> Pune una pe un stick chiar din prima zi.</p>
</div></section>
<section class="sec" id="licenta"><div class="wrap prose">
  <h2>10. Licența</h2>
  <p>După plată, cheia apare pe loc pe pagina de confirmare. O copiezi și o pui în Setări → Licență → „Activează”. O trimitem și pe email. Descarcă și fișierul cu confirmarea comenzii.</p>
  <p>Schimbi calculatorul? Pe cel vechi apeși „Mută pe alt calculator” și locul se eliberează. Dacă s-a stricat, ne scrii și îl eliberăm noi.</p>
  <p><a class="btn gold" href="../index.html#pret">Vezi prețurile</a></p>
</div></section>
<section class="sec" id="probleme"><div class="wrap prose">
  <h2>11. Dacă nu merge</h2>
  <ul>
    <li><b>Antivirusul oprește instalarea.</b> Verifică întâi codul SHA-256 de la <a href="#instalare">Instalare</a>, apoi scrie-ne ce mesaj ai primit.</li>
    <li><b>„Doar citire”.</b> Proba s-a terminat, licența nu s-a mai putut verifica de 30 de zile sau ai retras acordul. În Setări → Licență scrie care dintre ele este.</li>
    <li><b>Programul s-a închis și a cerut parola în timpul tipăririi.</b> Fereastra de tipărire a rămas deschisă mai mult decât timpul ales la „Încuiere automată”. Ce începuseși este păstrat; deschizi biroul și tipărești din nou.</li>
    <li><b>O eroare care se repetă.</b> Ne poți trimite fișierul <code>jurnal-erori.txt</code>. Îl găsești dacă scrii <code>%LocalAppData%\\BoboSoft\\Traducator</code> în bara de adrese din Explorer. Cuprinde ora, comanda și felul erorii, fără date despre clienți.</li>
    <li><b>Vrei PDF, nu hârtie.</b> La imprimantă alegi „Salvare ca PDF”.</li>
    <li><b>Dezinstalare.</b> Se face din Windows. Datele biroului rămân pe calculator. Un client se șterge definitiv din „Coș”, înainte de dezinstalare. Dacă dai sau vinzi calculatorul, scrie-ne: îți spunem ce folder se șterge.</li>
  </ul>
  <p>Scrie-ne la <a href="mailto:grigore.bobo.d@gmail.com">grigore.bobo.d@gmail.com</a> sau pe <a href="https://wa.me/40758078781" rel="noopener">WhatsApp</a>. Te rugăm să nu trimiți date despre clienți și nici capturi în care se văd nume.</p>
</div></section>` });

/* ------------------------------------------------ termenii: versiunea curentă și arhiva ei */
const md = fs.readFileSync(path.join(ROOT, 'traducator/TERMENI.md'), 'utf8');
const ver = md.match(/^Versiunea (\d+)\.(\d+)/m), arh = `v${ver[1]}-${ver[2]}`;
const corp = (nota) => `<div class="page-head"><div class="wrap"><p class="crumbs"><a href="/traducator/">BOBO Traducător</a> › Termeni</p></div></div><section class="sec" style="padding-top:20px"><div class="wrap prose">${nota}${markdown(md).replace(/<h1([^>]*)>(Partea[^<]*)<\/h1>/g, "<h2$1>$2</h2>")}</div></section>`;
const T = { title: 'Termeni și confidențialitate: BOBO Traducător', description: 'Contractul de licență, termenii de vânzare, retragerea în 14 zile și confidențialitatea pentru BOBO Traducător.' };
out('traducator/termeni/index.html', { ...T, body: corp(`<p class="muted small"><a href="${arh}/index.html">Versiunea ${ver[1]}.${ver[2]}, pagină care nu se mai schimbă</a></p>`) });
if (!fs.existsSync(path.join(ROOT, `traducator/termeni/${arh}/index.html`)) || process.argv.includes('--rescrie-arhiva')) out(`traducator/termeni/${arh}/index.html`, { ...T, title: `Termeni BOBO Traducător, versiunea ${ver[1]}.${ver[2]}`, body: corp('') });

/* ------------------------------------------------ retragerea din contract */
out('traducator/retragere/index.html', {
  title: 'Retrage-te din contract | BOBO Traducător',
  description: 'Retragerea din contract pentru licența BOBO Traducător: în 14 zile de la plată, fără motiv, cu toți banii înapoi.',
  body: `${STIL}
<div class="page-head"><div class="wrap"><p class="crumbs"><a href="../index.html">BOBO Traducător</a> › Retragere</p><h1>Retrage-te din contract aici</h1>
<p class="lead">Dacă ai cumpărat licența în ultimele 14 zile, te poți retrage fără să ne spui motivul. Primești toți banii înapoi în cel mult 14 zile. Datele biroului rămân la tine (<a href="../termeni/index.html">termeni</a>, pct. 8).</p></div></div>
<section class="sec"><div class="wrap prose">
<form id="retragere" class="cab-form" novalidate>
  <label for="rNume">Numele tău</label><input id="rNume" type="text" autocomplete="name" required maxlength="120">
  <label for="rEmail">Adresa de email (ideal, cea folosită la plată)</label><input id="rEmail" type="email" autocomplete="email" required maxlength="254">
  <label for="rCheie">Cheia de licență (opțional)</label><input id="rCheie" type="text" autocomplete="off" spellcheck="false" maxlength="40" placeholder="BOBO-XXXX-XXXX-XXXX-XXXX">
  <label for="rData">Data plății (opțional)</label><input id="rData" type="date">
  <label for="rMesaj">Mesaj (opțional)</label><textarea id="rMesaj" maxlength="500" rows="3"></textarea>
  <p class="muted small">Prin „Confirmă retragerea” ne declari că te retragi din contractul privind licența BOBO Traducător. Nu scrie nimic despre clienții tăi. Datele le folosim ca să îți rezolvăm cererea și le păstrăm 3 ani, ca dovadă (<a href="../termeni/index.html">termeni</a>, pct. 16).</p>
  <button type="submit" class="btn gold" id="rTrimite">Confirmă retragerea</button><p id="rMsg" role="status" aria-live="polite"></p>
</form>
<noscript><p>Formularul are nevoie de JavaScript. Scrie-ne la grigore.bobo.d@gmail.com că te retragi din contractul BOBO Traducător, cu numele și emailul folosit la plată.</p></noscript>
<div id="rGata" class="card" hidden tabindex="-1"></div>
<p class="muted">Poți trimite cererea și pe email la <a href="mailto:grigore.bobo.d@gmail.com">grigore.bobo.d@gmail.com</a> sau pe WhatsApp la +40 758 078 781, cu orice formulare clară.</p>
</div></section><script src="retragere.js" defer></script>` });
console.log('genereaza-traducator: 5 pagini, termenii', arh);
