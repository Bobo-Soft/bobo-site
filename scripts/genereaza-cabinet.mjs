// BOBO Cabinet: generează paginile cabinet/ (prezentare, ghid, termeni, retragere).
// Datele descărcării vin din config/cabinet.json, termenii din cabinet/TERMENI.md (copia lui bobo-cabinet/legal/TERMENI.md).
// Rulare: node scripts/genereaza-cabinet.mjs && node scripts/actualizeaza-pagini.mjs
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, pageShell } from './lib/sablon.mjs';
import { markdown } from './lib/md.mjs';
import { srcset } from './imagini-mici.mjs';

const C = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/cabinet.json'), 'utf8'));
const MB = (C.marime_octeti / 1048576).toFixed(1).replace('.', ',') + ' MB';
const COS = 'https://bobobrowser.eu/api/licente/checkout/start?produs=cabinet&amp;pachet=';
const out = (rel, o) => { const f = path.join(ROOT, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, pageShell({ rel, ...o })); };
const poza = (n, alt, R = '', eager = false) => `<a class="shot" href="${R}img/${n}.jpg"><img src="${R}img/${n}.jpg"${srcset(`cabinet/img/${n}.jpg`, `${R}img/${n}.jpg`, 1366, eager ? 'mare' : R ? 'ghid' : 'jumatate')} width="1366" height="820" alt="${alt}"${eager ? '' : ' loading="lazy"'}></a>`;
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
out('cabinet/index.html', {
  title: 'BOBO Cabinet: program pentru cabinetul de psihologie',
  description: 'Program pentru psihologi, pe Windows: dosare criptate, programări, contracte, registre și facturi. 299 lei o singură dată, fără abonament. 30 de zile gratuit.',
  body: `${STIL}
<div class="page-head"><div class="wrap">
  <div class="eyebrow">BOBO Cabinet · pentru psihologi · Windows 10 și 11</div>
  <h1>Tot cabinetul tău de psihologie, într-un singur program. Pe calculatorul tău.</h1>
  <p class="lead">Programări, dosare, notițe de ședință, contracte și acorduri, registre, chitanțe și facturi. Datele clienților stau criptate la tine, nu pe serverul altcuiva. Plătești o singură dată, fără abonament.</p>
  <p class="cab-row">${descarca} <a class="btn ghost" href="#pret">299 lei, o singură dată</a></p>
  <p class="price-line">30 de zile gratuit, cu toate funcțiile · fără card, fără cont, fără email · ${MB}</p>
  <p><a href="ghid/index.html">Cum se instalează și cum se folosește, pas cu pas</a></p>
  ${poza('azi', 'BOBO Cabinet, ecranul „Azi”: programările zilei, ce e de făcut, termenele și sumele neîncasate', '', true)}
  <p class="muted small">Toate numele din imagini sunt inventate.</p>
</div></div>

<section class="sec"><div class="wrap">
  <div class="eyebrow">Confidențialitate</div>
  <h2>Secretul profesional rămâne la tine</h2>
  <div class="cab-g" style="margin-top:20px">
    <div class="card"><h3>Dosarele nu pleacă nicăieri</h3><p>Dosarele se păstrează pe calculatorul tău. Nu avem acces la ele, nu le primim și nu le putem citi. Programul merge și fără internet; îi trebuie doar la activare și cel puțin o dată la 30 de zile, ca să verifice licența.</p></div>
    <div class="card"><h3>Criptate, cu parola ta</h3><p>Tot ce scrii despre clienți este criptat (AES-256). Încui programul cu Ctrl+L când pleci de la birou. Dacă uiți, se încuie singur după 10 minute fără activitate sau după cât alegi tu. Ai și un cod de recuperare, pe hârtie, dacă uiți parola.</p></div>
    <div class="card"><h3>Accesul la dosare nu se blochează</h3><p>Dacă nu cumperi după probă, poți în continuare să deschizi, să cauți, să tipărești și să exporți tot ce ai scris. Se oprește doar adăugarea și modificarea.</p></div>
  </div>
</div></section>

<section class="sec" id="functii"><div class="wrap">
  <div class="eyebrow">Ce face</div>
  <h2>De la prima programare până la registrul-jurnal</h2>
  <div class="cab-duo"><div><h3>Calendar și programări</h3><p>Vezi ziua, săptămâna sau luna. Programul te avertizează când două programări se suprapun. Ai ședințe care se repetă, săli, listă de așteptare și mesaj de reamintire pregătit pentru WhatsApp sau email. Calendarul se poate exporta pentru telefon.</p></div>${poza('calendar', 'Calendarul pe săptămână, cu programări colorate după serviciu')}</div>
  <div class="cab-duo">${poza('dosar', 'Dosarul unui client: ședințe, următoarea programare, ce are de plată')}<div><h3>Dosarul clientului</h3><p>Ședințe, anamneză, plan de intervenție, chestionare, documente, fișiere și plăți, la un loc. Adulți, minori cu părinții lor, cupluri, familii, grupuri și firme. Vezi și ce mai e de semnat: contractul, informarea GDPR, consimțământul.</p></div></div>
  <div class="cab-duo"><div><h3>Notițe de ședință</h3><p>Pagină liberă sau notițe pe secțiuni, cu tema de casă și ce vrei să ții minte pentru data viitoare. O notiță încheiată nu se mai schimbă, doar se completează, cu dată. Dacă închizi din greșeală, găsești ciorna.</p></div>${poza('notite', 'O ședință cu notițe pe secțiuni')}</div>
  <div class="cab-duo">${poza('factura', 'Factură tipărită cu antetul și sigla cabinetului')}<div><h3>Hârtii cu antetul tău</h3><p>Pui sigla și datele cabinetului o singură dată și apar pe toate documentele, facturile și rapoartele. Ai 24 de șabloane: contracte, acorduri (și pentru minori, cuplu, grup, online), informare GDPR, raport, aviz, adeverință, fișe pentru client. Le schimbi cum vrei sau îți faci altele. Le tipărești sau le salvezi ca PDF ori Word. Clientul poate semna și pe ecran (semnătură electronică simplă).</p></div></div>
  <div class="cab-duo"><div><h3>Chitanțe, facturi, registre</h3><p>Proforme, facturi, chitanțe, storno, încasări și cheltuieli, pachete de ședințe, sume neîncasate, registrul-jurnal și inventarul. Fișierul e-Factura (XML) se face în program, iar tu îl încarci în SPV. Registrele profesionale (acte, contracte, corespondență) se tipăresc după anexele Hotărârii nr. 3/2013.</p></div>${poza('rapoarte', 'Rapoarte: ședințe, încasări și cheltuieli pe luni')}</div>
  <div class="cab-duo">${poza('culori', 'Culorile programului: teme gata făcute și culori alese de tine')}<div><h3>Arată cum vrei tu</h3><p>Pornește în mov și auriu, culorile BOBO. Alegi din 8 teme sau îți pui singur culoarea fundalului, a scrisului și a butoanelor, mărimea literelor și fontul. Fiecare cabinet sau utilizator de pe calculator are parola, datele și culorile lui.</p></div></div>
  <h3 style="margin-top:44px">Și încă</h3>
  <ul>
    <li>PHQ-9 și GAD-7, completate pe ecran de client, cu punctajul adunat și istoricul lui; îți poți face și chestionarele tale</li>
    <li>import de clienți din Excel (CSV) și export complet al datelor, oricând</li>
    <li>sarcini, termene (cotizație, atestat, asigurare), ore de formare și supervizare</li>
    <li>căutare în tot cabinetul cu Ctrl+K</li>
    <li>copie de siguranță în fiecare zi de lucru și una completă pe stick sau disc extern, la închidere</li>
    <li>jurnal cu data și ora la care a fost deschis fiecare dosar</li>
  </ul>
</div></section>

<section class="sec" id="video"><div class="wrap">
  <div class="eyebrow">Pe scurt</div>
  <h2>Vezi programul la lucru</h2>
  <div class="cab-reel">
    ${[['1', 'O zi de cabinet, în 27 de secunde'], ['2', 'Unde stau dosarele clienților tăi']].map(([n, t]) => `<figure><video class="cab-video" controls preload="none" playsinline poster="video/reel-${n}.jpg" width="1080" height="1920"><source src="video/reel-${n}.mp4" type="video/mp4"></video><figcaption class="muted small">${t}</figcaption></figure>`).join('\n    ')}
  </div>
  <p>Filmele întregi, cu <a href="ghid/index.html#instalare">instalarea</a> și cu <a href="ghid/index.html#lucru">o zi de lucru</a>, sunt în ghid.</p>
</div></section>

<section class="sec" id="pret"><div class="wrap">
  <div class="eyebrow">Preț</div>
  <h2>O singură plată. Fără abonament.</h2>
  <p class="lead">Încerci 30 de zile gratuit, cu toate funcțiile. Dacă îți place, plătești o dată și folosești versiunea cumpărată fără limită de timp.</p>
  <div class="cab-pret">
    ${plan('1', 'Un psiholog', 299, 59, 'licență pe viață, cel mult 3 calculatoare', ['Toate funcțiile', 'De exemplu cabinet, acasă și laptop', 'Toate actualizările versiunii 1'], true)}
    ${plan('3', '3 psihologi', 699, 139, 'licență pe viață, cel mult 9 calculatoare', ['233 lei de psiholog', 'O singură cheie pentru cabinet', 'Toate actualizările versiunii 1'])}
    ${plan('5', '5 psihologi', 999, 199, 'licență pe viață, cel mult 15 calculatoare', ['Sub 200 lei de psiholog', 'O singură cheie pentru cabinet', 'Toate actualizările versiunii 1'])}
    ${plan('duo', 'Cabinet + Transcriere', 399, 79, '1 psiholog, cel mult 3 calculatoare', ['BOBO Cabinet, pe viață', '<a href="../transcriere/index.html">BOBO Transcriere</a>, pe viață: scrie textul din înregistrări, pe calculatorul tău', 'Înregistrează ședințele doar cu acordul clientului'])}
  </div>
  <p class="guarantee" style="margin-top:22px"><strong>Ai 14 zile în care te poți retrage și primești toți banii înapoi, fără să spui motivul.</strong> Prețurile sunt cu TVA inclus: în lei dacă plătești din România, în euro din alte țări. Plata se face prin Stripe; pe pagina de plată vezi prețul final înainte să plătești. Cheia apare imediat după plată. Actualizări gratuite, inclusiv de securitate, cel puțin până la 31 decembrie 2029.</p>
  <p class="muted small">Fiecare calculator își ține propriile date; programul nu le sincronizează între calculatoare. Licența se verifică pe internet cel puțin o dată la 30 de zile; altfel programul trece pe „doar citire” până la următoarea conectare. Consumatorii au și garanția legală de conformitate (OUG 141/2021). Vânzător: Denciuț Grigore Bogdan I.I., str. Miron Costin nr. 2A, Baia Mare, Reg. Com. F24/262/2020, CUI 42531849, telefon +40 758 078 781, email grigore.bobo.d@gmail.com. Prin plată accepți <a href="termeni/index.html">termenii</a>. <a href="retragere/index.html">Retrage-te din contract aici</a>.</p>
</div></section>

<section class="sec"><div class="wrap">
  <div class="eyebrow">Sincer</div>
  <h2>Ce nu face</h2>
  <ul>
    <li>Nu are programări online făcute de client, portal pentru clienți sau SMS automat. Reamintirile le trimiți tu, cu un clic, pe WhatsApp sau email. Mesajul și numărul de telefon trec atunci prin WhatsApp sau prin furnizorul tău de email, nu prin noi.</li>
    <li>Nu merge pe telefon, pe Mac sau în browser.</li>
    <li>Nu trimite singur facturile la ANAF și nu calculează impozite.</li>
    <li>Nu interpretează chestionarele și nu pune diagnostice. Este un program de evidență, nu un dispozitiv medical.</li>
    <li>Nu înlocuiește registrele pe hârtie cerute de Hotărârea nr. 3/2013: le pregătește pentru tipărit.</li>
  </ul>
  <p class="muted small">BOBO Cabinet este un produs independent al Denciuț Grigore Bogdan I.I. Nu este realizat, aprobat sau recomandat de Colegiul Psihologilor din România. Șabloanele sunt modele de plecare: le adaptezi situației tale.</p>
</div></section>

<section class="sec" id="intrebari"><div class="wrap faq">
  <h2>Întrebări frecvente</h2>
  <details><summary>Ce se întâmplă după cele 30 de zile de probă?</summary><p>Programul trece pe „doar citire”. Deschizi, cauți, tipărești și exporți tot ce ai scris, dar nu mai poți adăuga sau modifica. Când introduci cheia de licență, continui de unde ai rămas.</p></details>
  <details><summary>Dacă se strică laptopul, pierd dosarele?</summary><p>Nu, dacă ai o copie pe un stick sau pe un disc extern. În Setări, la Copii de siguranță, alegi folderul, iar programul pune acolo o copie completă și criptată la fiecare închidere. Pe calculatorul nou instalezi programul și deschizi copia cu parola ta.</p></details>
  <details><summary>Pot să țin copia în Google Drive, OneDrive sau Dropbox?</summary><p>Da. Copia este criptată înainte să ajungă acolo. Tu răspunzi însă de date: informarea dată clienților trebuie să spună că folosești stocare online și ai nevoie de contractul de prelucrare a datelor al furnizorului (art. 28 GDPR), pe care un cont gratuit poate să nu îl aibă. Cel mai simplu este un stick sau un disc extern.</p></details>
  <details><summary>Ce fac dacă uit parola?</summary><p>Folosești codul de recuperare pe care îl primești la început. Păstrează-l pe hârtie. Dacă le pierzi pe amândouă, nimeni nu mai poate deschide datele, nici noi.</p></details>
  <details><summary>Pot lucra pe două calculatoare?</summary><p>Licența merge pe cel mult 3 calculatoare, dar fiecare își ține datele lui. Ca să treci pe altul, duci copia de siguranță. Nu lucra în paralel pe două calculatoare la aceiași clienți.</p></details>
  <details><summary>Suntem mai mulți psihologi pe același calculator. Merge?</summary><p>Da. Fiecare are cabinetul lui în program, cu parola, datele și culorile lui, separate de ale celorlalți. Pentru mai mulți psihologi alegi pachetul de 3 sau de 5.</p></details>
  <details><summary>Pot aduce clienții din alt program sau din Excel?</summary><p>Da, din Excel salvat ca CSV: numele, telefonul, emailul și alte date de bază. Notițele din alte programe nu se importă automat; le poți atașa ca fișiere la dosar.</p></details>
  <details><summary>Are registrele cerute de Colegiul Psihologilor?</summary><p>Are registrul actelor profesionale, al contractelor și al corespondenței, cu coloanele din anexele Hotărârii nr. 3/2013. Le tipărești din program. Semnătura beneficiarului și matca timbrului se pun pe hârtie, deci programul pregătește registrul, nu îl înlocuiește.</p></details>
  <details><summary>Clienții pot semna contractul și acordurile pe ecran?</summary><p>Da, dar aceasta este o semnătură electronică simplă, care poate fi contestată. Contractele și acordurile importante semnează-le pe hârtie: le tipărești din dosar, cu numele și datele completate.</p></details>
  <details><summary>Programul trimite facturile în SPV?</summary><p>Nu. Programul face fișierul e-Factura (XML), iar tu îl încarci în SPV. Nu trimite nimic la ANAF. Obligațiile tale confirmă-le cu contabilul.</p></details>
  <details><summary>De ce îmi arată Windows un avertisment la instalare?</summary><p>Programul este nou și nu are încă un certificat Windows plătit, așa că SmartScreen avertizează. Apeși „Mai multe informații”, apoi „Executare în orice caz”. Poți verifica fișierul descărcat după codul SHA-256 din <a href="ghid/index.html#instalare">ghid</a>.</p></details>
  <details><summary>Primesc factură?</summary><p>Plata o încasează Stripe, care îți trimite pe email documentul de plată. Noi nu emitem separat o factură și nu îți putem garanta că pe document apare CUI-ul cabinetului. Dacă ai nevoie de el pentru contabilitate, scrie-ne înainte să cumperi.</p></details>
  <details><summary>Pot primi banii înapoi?</summary><p>Da, în 14 zile de la plată, fără motiv, și dacă ai cumpărat pe cabinet. Cel mai simplu este pe pagina <a href="retragere/index.html">Retrage-te din contract aici</a>. Primești toți banii în cel mult 14 zile.</p></details>
</div></section>

<section class="sec" id="ghiduri"><div class="wrap">
  <h2>Ghiduri utile pentru cabinet</h2>
  <p><a href="ghiduri/registre-profesionale-psiholog/index.html">Registrele profesionale ale psihologului</a> · <a href="ghiduri/pastrarea-dosarelor-psiholog/index.html">Cât timp se păstrează dosarele</a> · <a href="ghiduri/consimtamant-informat-psiholog/index.html">Consimțământul informat, inclusiv la minori</a> · <a href="ghiduri/contract-prestari-servicii-psihologice/index.html">Contractul de prestări servicii psihologice</a> · <a href="ghiduri/timbru-profesional-psiholog/index.html">Timbrul profesional</a> · <a href="ghiduri/raport-evaluare-psihologica/index.html">Raportul de evaluare psihologică</a> · <a href="ghiduri/programari-neprezentari-cabinet-psihologie/index.html">Programări și neprezentări</a> · <a href="ghiduri/notite-de-sedinta-psiholog/index.html">Notițele de ședință</a></p>
</div></section>

<section class="sec" id="descarca"><div class="wrap">
  <h2>Încearcă-l pe un cabinet inventat</h2>
  <p class="lead">Instalezi, faci doi clienți de probă și vezi într-o jumătate de oră dacă ți se potrivește.</p>
  <p class="cab-row">${descarca} <a class="btn ghost" href="ghid/index.html">Ghidul pas cu pas</a></p>
  <p class="muted small">Versiunea ${C.versiune} · ${MB} · Windows 10 sau 11, pe 64 de biți · SHA-256: <span class="cab-sha">${C.sha256}</span></p>
</div></section>` });

/* ------------------------------------------------ ghidul */
out('cabinet/ghid/index.html', {
  title: 'Ghid BOBO Cabinet: instalare și folosire pas cu pas',
  description: 'Cum instalezi BOBO Cabinet, cum îți pui antetul și sigla, cum lucrezi cu clienți, ședințe, facturi și registre și cum faci copia de siguranță.',
  body: `${STIL}
<div class="page-head"><div class="wrap">
  <p class="crumbs"><a href="../index.html">BOBO Cabinet</a> › Ghid</p>
  <h1>De la instalare la prima factură</h1>
  <p class="lead">Prima parte îți ia vreo zece minute. Restul îl citești când ai nevoie.</p>
  <p><a href="#instalare">Instalare</a> · <a href="#pornire">Prima pornire</a> · <a href="#pregatire">Antet, sigla, prețuri</a> · <a href="#lucru">Lucrul de zi cu zi</a> · <a href="#bani">Chitanțe și facturi</a> · <a href="#registre">Registre</a> · <a href="#copii">Copii de siguranță</a> · <a href="#licenta">Licența</a> · <a href="#probleme">Dacă nu merge</a></p>
</div></div>
<section class="sec" id="instalare"><div class="wrap prose">
  <h2>1. Instalarea</h2>
  ${video(C.video_instalare, 'Instalarea și prima pornire', '../img/azi.jpg')}
  <ol class="cab-pasi">
    <li><b>Descarcă programul.</b> <p>${descarca}</p><p class="muted small">${C.fisier}, ${MB}. Windows 10 sau 11, pe 64 de biți.</p></li>
    <li><b>Deschide fișierul descărcat.</b> Windows poate arăta o fereastră albastră: „Windows v-a protejat PC-ul”. Apare la programele noi, fără certificat plătit. Apasă <b>Mai multe informații</b>, apoi <b>Executare în orice caz</b>.</li>
    <li><b>Mergi înainte până la capăt.</b> Nu îți trebuie parolă de administrator. Dacă Windows nu are componenta WebView2, instalatorul o ia de la Microsoft, deci ai nevoie de internet.</li>
    <li><b>Pornește programul</b> din meniul Start: BOBO Cabinet.</li>
  </ol>
  <details><summary>Vrei să verifici fișierul?</summary><p>Din meniul Start deschizi „PowerShell”, lipești rândul de mai jos și apeși Enter.</p><p><code>Get-FileHash "$env:USERPROFILE\\Downloads\\${C.fisier}"</code></p><p>Codul trebuie să fie acesta (literele mari sau mici nu contează):</p><p class="cab-sha">${C.sha256}</p><p>Dacă este altul, nu instala fișierul și scrie-ne.</p></details>
</div></section>
<section class="sec" id="pornire"><div class="wrap prose">
  <h2>2. Prima pornire</h2>
  <ol class="cab-pasi">
    <li><b>Pornește proba.</b> Citești termenii și bifezi „Am citit și accept Termenii.” și „Sunt de acord cu citirea și trimiterea acestor coduri.” Codurile sunt ale calculatorului și țin evidența probei și a licenței. Apoi apeși „Pornește proba”. În timpul probei ai nevoie de internet doar acum. Cu licență, programul se conectează cel puțin o dată la 30 de zile. Nimic despre clienți nu se trimite.</li>
    <li><b>Nu ești de acord cu citirea codurilor?</b> Apeși „Nu sunt de acord: mergi mai departe doar cu citire”. Atunci programul nu trimite nimic, dar proba nu pornește și nu poți face un cabinet nou. Poți deschide o copie de siguranță, o poți citi, tipări și exporta. Dacă pe calculator există deja date, butonul se numește „Nu sunt de acord: deschide dosarele doar pentru citire”. Te poți răzgândi oricând: apeși „Vezi termenii și dă acordul”.</li>
    <li><b>Creează cabinetul.</b> Scrii numele, alegi o parolă de cel puțin 10 caractere (o propoziție scurtă e foarte bună) și culorile.</li>
    <li><b>Tipărește codul de recuperare</b> și pune-l sub cheie, nu lângă calculator. Este singura cale de a intra dacă uiți parola.</li>
  </ol>
  <p class="notice">Fă-ți mâna pe doi clienți inventați. Îi poți șterge după aceea; ajung în Coș.</p>
</div></section>
<section class="sec" id="pregatire"><div class="wrap prose">
  <h2>3. Antetul, sigla și prețurile</h2>
  <ol class="cab-pasi">
    <li><b>Setări → Cabinet și antet.</b> Completează denumirea, CIF-ul, adresa, atestatul. Apasă „Pune sigla” și alege imaginea. La „Așa arată pe hârtie” vezi rezultatul. La sfârșit apasă „Salvează”.</li>
    <li><b>Setări → Servicii.</b> Scrie serviciile, durata și prețul. Se completează singure la programare și la factură.</li>
    <li><b>Setări → Facturare și registre.</b> Dacă ai deja facturi și registre pe hârtie, scrie numărul de la care continui, apoi „Salvează”.</li>
    <li><b>Setări → Culori.</b> Alege o temă sau culorile tale pentru fundal, scris și butoane, apoi „Păstrează culorile”.</li>
  </ol>
  ${poza('culori', 'Setări, fila Culori', '../')}
</div></section>
<section class="sec" id="lucru"><div class="wrap prose">
  <h2>4. Lucrul de zi cu zi</h2>
  ${video(C.video_folosire, 'O zi de lucru în BOBO Cabinet', '../img/dosar.jpg')}
  <ol class="cab-pasi">
    <li><b>Client nou.</b> Din „Azi” sau din „Clienți”. La minori alegi întâi tipul „Copil / adolescent”, apoi treci și părinții. Ai lista în Excel? O salvezi ca CSV și o aduci cu „Import din Excel (CSV)”.</li>
    <li><b>Contractul și acordurile.</b> În dosar, „Document nou”, alegi șablonul: numele și datele se completează singure. Citești, completezi golurile și tipărești. Contractele și acordurile importante semnează-le pe hârtie. Clientul poate semna și pe ecran, dar aceasta este o semnătură electronică simplă, care poate fi contestată. După semnare, trece datele la „Modifică datele”, ca să dispară din „De semnat”.</li>
    <li><b>Programare.</b> Butonul „Programare nouă” sau clic pe ora liberă din calendar. Bifezi „Se repetă” pentru ședințele săptămânale. După ce ai salvat programarea, o deschizi din nou și la „Reamintire” apeși WhatsApp sau Email: se deschide cu mesajul scris, iar tu îl trimiți. Pentru ziua următoare le găsești pe toate în „Azi”.</li>
    <li><b>Ședința.</b> Deschizi programarea din „Azi” sau din „Calendar” și apeși „Ședința a avut loc”: ședința apare în dosar, cu data și prețul ei, și poți scrie notițele. „Ședință nouă” din dosar este doar pentru ședințele fără programare; altfel, aceeași ședință apare de două ori la plată. La „Felul notițelor” alegi text liber sau notițe pe secțiuni. După ce apeși „Încheie notița”, textul nu se mai schimbă, doar se completează.</li>
    <li><b>Chestionare.</b> În dosar, fila „Chestionare”, alegi PHQ-9 sau GAD-7. Completezi tu sau apeși „Dă-i clientului să completeze pe ecran”: rămâne vizibil doar chestionarul, iar ca să revii scrii parola.</li>
    <li><b>Pleci de la birou?</b> Ctrl+L încuie programul. Ce ai început rămâne ca ciornă. Cu Ctrl+K cauți în tot cabinetul.</li>
  </ol>
  ${poza('dosar', 'Dosarul unui client', '../')}
</div></section>
<section class="sec" id="bani"><div class="wrap prose">
  <h2>5. Chitanțe și facturi</h2>
  <ol class="cab-pasi">
    <li><b>Factură din dosar.</b> Fila „Plăți” → „Factură”. Programul ia ședințele nefacturate, cu data și prețul lor. Dacă scrii o sumă mai mică, te întreabă dacă restul este reducere sau rămâne de plată.</li>
    <li><b>Încasarea.</b> La „Plata” alegi cum s-a plătit. La numerar se face și chitanța. Dacă plata vine mai târziu, apeși „Încasează” în dreptul facturii.</li>
    <li><b>e-Factura.</b> Apeși „e-Factura” și salvezi fișierul XML, pe care îl încarci tu în SPV. Programul nu trimite nimic la ANAF.</li>
    <li><b>Ai greșit?</b> O factură emisă nu se modifică. Apeși „Stornează” și faci alta. Dacă ai deja banii de pe factura greșită, la „Plata” lași „Neplătită încă sau deja trecută la încasări”, apoi apeși „Încasează” în dreptul facturii noi: programul te întreabă dacă muți banii. Așa nu apar de două ori în registrul-jurnal.</li>
    <li><b>Registrul-jurnal.</b> Se face singur din încasări și cheltuieli. Îl tipărești pe an sau îl exporți pentru contabil.</li>
  </ol>
  <p class="notice">Obligațiile și termenele (e-Factura, TVA, casa de marcat) depind de forma cabinetului și se schimbă. Confirmă-le cu contabilul tău.</p>
</div></section>
<section class="sec" id="registre"><div class="wrap prose">
  <h2>6. Registrele profesionale</h2>
  <p>În „Registre” ai registrul actelor profesionale, al contractelor și al corespondenței, cu coloanele din anexele Hotărârii nr. 3/2013. Adaugi un act cu „Poziție nouă” sau, din lista de documente, cu „În registru”. Numerele se dau în ordine. O greșeală se îndreaptă cu motiv, iar varianta veche rămâne în istoric.</p>
  <p>Registrul actelor se ține zilnic, și pe hârtie. Tipărești paginile pe măsură ce se umplu sau tipărești de la început un registru gol, pe care îl completezi de mână. Pe hârtie se pun semnătura beneficiarului și matca timbrului. Paginile se numerotează și se leagă în cărți de 100 sau 200 de file. Programul pregătește registrul pe hârtie, nu îl înlocuiește.</p>
</div></section>
<section class="sec" id="copii"><div class="wrap prose">
  <h2>7. Copiile de siguranță</h2>
  <ol class="cab-pasi">
    <li><b>Alege un loc în afara calculatorului.</b> Setări → Copii de siguranță → „Alege folderul”: un stick sau un disc extern. Un folder sincronizat online merge și el, dar citește întâi ce scrie acolo despre informarea clienților și contractul cu furnizorul. La fiecare închidere, programul pune acolo o copie completă și criptată.</li>
    <li><b>Ai șters ceva din greșeală?</b> Uită-te întâi în „Coș” și apasă „Refă”. Numai dacă nu este acolo: încui programul (Ctrl+L), apoi „Alte opțiuni” → „Revino la o stare anterioară” și alegi una dintre ultimele 30 de zile de lucru. Atenție: tot cabinetul revine la începutul acelei zile, iar ce ai scris după aceea nu mai apare. Starea de acum se păstrează în aceeași listă 30 de zile, ca să te poți întoarce.</li>
    <li><b>Calculator nou.</b> Instalezi programul. Pe primul ecran apeși „Am deja o cheie”, bifezi cele două acorduri, scrii cheia și apeși „Activează”. Pe ecranul „Bine ai venit!” nu crea alt cabinet: apeși „Am deja o copie de siguranță”, apoi „Deschide o copie de siguranță (.bobocopie)”, alegi fișierul de pe stick, scrii parola din ziua copiei și apeși „Restaurează”. La sfârșit compari ultimele numere de facturi și de registre cu hârtiile. Dacă nu ai cheia la îndemână, apeși pe primul ecran „Nu sunt de acord: mergi mai departe doar cu citire”, apoi „Deschide o copie de siguranță (.bobocopie)”: vezi dosarele imediat, doar pentru citire.</li>
  </ol>
  <p class="notice"><b>O copie de pe același calculator nu te ajută dacă se strică discul sau se fură laptopul.</b> Pune una pe un stick chiar din prima zi.</p>
</div></section>
<section class="sec" id="licenta"><div class="wrap prose">
  <h2>8. Licența</h2>
  <p>După plată, cheia apare pe loc pe pagina de confirmare. O copiezi și o pui în Setări → Licență → „Activează”. Descarcă și fișierul cu confirmarea; le trimitem și pe email, la adresa folosită la plată.</p>
  <p>Schimbi calculatorul? Pe cel vechi apeși „Mută pe alt calculator” și locul se eliberează. Dacă s-a stricat, ne scrii și îl eliberăm noi.</p>
  <p><a class="btn gold" href="../index.html#pret">Vezi prețurile</a></p>
</div></section>
<section class="sec" id="probleme"><div class="wrap prose">
  <h2>9. Dacă nu merge</h2>
  <ul>
    <li><b>Antivirusul oprește instalarea.</b> Verifică întâi codul SHA-256 de la <a href="#instalare">Instalare</a>, apoi scrie-ne ce mesaj ai primit.</li>
    <li><b>„Doar citire”.</b> Proba s-a terminat, licența nu s-a mai putut verifica de 30 de zile sau ai retras acordul. În Setări → Licență scrie care dintre ele este.</li>
    <li><b>Vrei PDF, nu hârtie.</b> La imprimantă alegi „Salvare ca PDF”.</li>
    <li><b>Dezinstalare.</b> Se face din Windows. Datele cabinetului rămân pe calculator. Un client se șterge definitiv din „Coș”, înainte de dezinstalare. Dacă dai sau vinzi calculatorul, scrie-ne: îți spunem ce folder se șterge.</li>
  </ul>
  <p>Scrie-ne la <a href="mailto:grigore.bobo.d@gmail.com">grigore.bobo.d@gmail.com</a> sau pe <a href="https://wa.me/40758078781" rel="noopener">WhatsApp</a>. Te rugăm să nu trimiți date despre clienți și nici capturi în care se văd nume.</p>
</div></section>` });

/* ------------------------------------------------ termenii: versiunea curentă și arhiva ei */
const md = fs.readFileSync(path.join(ROOT, 'cabinet/TERMENI.md'), 'utf8');
const ver = md.match(/^Versiunea (\d+)\.(\d+)/m), arh = `v${ver[1]}-${ver[2]}`;
const corp = (nota) => `<div class="page-head"><div class="wrap"><p class="crumbs"><a href="/cabinet/">BOBO Cabinet</a> › Termeni</p></div></div><section class="sec" style="padding-top:20px"><div class="wrap prose">${nota}${markdown(md).replace(/<h1([^>]*)>(Partea[^<]*)<\/h1>/g, "<h2$1>$2</h2>")}</div></section>`;
const T = { title: 'Termeni și confidențialitate: BOBO Cabinet', description: 'Contractul de licență, termenii de vânzare, retragerea în 14 zile și confidențialitatea pentru BOBO Cabinet.' };
out('cabinet/termeni/index.html', { ...T, body: corp(`<p class="muted small"><a href="${arh}/index.html">Versiunea ${ver[1]}.${ver[2]}, pagină care nu se mai schimbă</a></p>`) });
if (!fs.existsSync(path.join(ROOT, `cabinet/termeni/${arh}/index.html`)) || process.argv.includes('--rescrie-arhiva')) out(`cabinet/termeni/${arh}/index.html`, { ...T, title: `Termeni BOBO Cabinet, versiunea ${ver[1]}.${ver[2]}`, body: corp('') });

/* ------------------------------------------------ retragerea din contract */
out('cabinet/retragere/index.html', {
  title: 'Retrage-te din contract | BOBO Cabinet',
  description: 'Retragerea din contract pentru licența BOBO Cabinet: în 14 zile de la plată, fără motiv, cu toți banii înapoi.',
  body: `${STIL}
<div class="page-head"><div class="wrap"><p class="crumbs"><a href="../index.html">BOBO Cabinet</a> › Retragere</p><h1>Retrage-te din contract aici</h1>
<p class="lead">Dacă ai cumpărat licența în ultimele 14 zile, te poți retrage fără să ne spui motivul. Primești toți banii înapoi în cel mult 14 zile. Datele cabinetului rămân la tine (<a href="../termeni/index.html">termeni</a>, pct. 8).</p></div></div>
<section class="sec"><div class="wrap prose">
<form id="retragere" class="cab-form" novalidate>
  <label for="rNume">Numele tău</label><input id="rNume" type="text" autocomplete="name" required maxlength="120">
  <label for="rEmail">Adresa de email (ideal, cea folosită la plată)</label><input id="rEmail" type="email" autocomplete="email" required maxlength="254">
  <label for="rCheie">Cheia de licență (opțional)</label><input id="rCheie" type="text" autocomplete="off" spellcheck="false" maxlength="40" placeholder="BOBO-XXXX-XXXX-XXXX-XXXX">
  <label for="rData">Data plății (opțional)</label><input id="rData" type="date">
  <label for="rMesaj">Mesaj (opțional)</label><textarea id="rMesaj" maxlength="500" rows="3"></textarea>
  <p class="muted small">Prin „Confirmă retragerea” ne declari că te retragi din contractul privind licența BOBO Cabinet. Nu scrie nimic despre clienții tăi. Datele le folosim ca să îți rezolvăm cererea și le păstrăm 3 ani, ca dovadă (<a href="../termeni/index.html">termeni</a>, pct. 16).</p>
  <button type="submit" class="btn gold" id="rTrimite">Confirmă retragerea</button><p id="rMsg" role="status" aria-live="polite"></p>
</form>
<noscript><p>Formularul are nevoie de JavaScript. Scrie-ne la grigore.bobo.d@gmail.com că te retragi din contractul BOBO Cabinet, cu numele și emailul folosit la plată.</p></noscript>
<div id="rGata" class="card" hidden tabindex="-1"></div>
<p class="muted">Poți trimite cererea și pe email la <a href="mailto:grigore.bobo.d@gmail.com">grigore.bobo.d@gmail.com</a> sau pe WhatsApp la +40 758 078 781, cu orice formulare clară.</p>
</div></section><script src="retragere.js" defer></script>` });
console.log('genereaza-cabinet: 5 pagini, termenii', arh);
