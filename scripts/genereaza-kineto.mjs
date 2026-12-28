// BOBO Kineto: generează paginile kineto/ (prezentare, ghid, termeni, retragere).
// Datele descărcării vin din config/kineto.json, termenii din kineto/TERMENI.md (copia lui bobo-kineto/legal/TERMENI.md).
// Rulare: node scripts/genereaza-kineto.mjs && node scripts/actualizeaza-pagini.mjs
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, pageShell } from './lib/sablon.mjs';
import { markdown } from './lib/md.mjs';
import { srcset } from './imagini-mici.mjs';

const C = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/kineto.json'), 'utf8'));
const MB = (C.marime_octeti / 1048576).toFixed(1).replace('.', ',') + ' MB';
const COS = 'https://bobobrowser.eu/api/licente/checkout/start?produs=kineto&amp;pachet=';
const out = (rel, o) => { const f = path.join(ROOT, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, pageShell({ rel, ...o })); };
const poza = (n, alt, R = '', eager = false) => `<a class="shot" href="${R}img/${n}.jpg"><img src="${R}img/${n}.jpg"${srcset(`kineto/img/${n}.jpg`, `${R}img/${n}.jpg`, 1366, eager ? 'mare' : R ? 'ghid' : 'jumatate')} width="1366" height="820" alt="${alt}"${eager ? '' : ' loading="lazy"'}></a>`;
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
out('kineto/index.html', {
  title: 'BOBO Kineto: program pentru cabinetul de kinetoterapie',
  description: 'Program pentru fizioterapeuți, pe Windows: evaluări, planuri, exerciții, registru și facturi. 299 lei o singură dată, fără abonament. 30 de zile gratuit.',
  body: `${STIL}
<div class="page-head"><div class="wrap">
  <div class="eyebrow">BOBO Kineto · pentru fizioterapeuți și kinetoterapeuți · Windows 10 și 11</div>
  <h1>Tot cabinetul tău de kinetoterapie, într-un singur program. Pe calculatorul tău.</h1>
  <p class="lead">Programări, dosare, evaluări, planuri, exerciții pentru acasă, registrul de pacienți, chitanțe și facturi. Datele pacienților stau criptate la tine, nu pe serverul altcuiva. Plătești o singură dată, fără abonament.</p>
  <p class="cab-row">${descarca} <a class="btn ghost" href="#pret">299 lei, o singură dată</a></p>
  <p class="price-line">30 de zile gratuit, cu toate funcțiile · fără card, fără cont, fără email · ${MB}</p>
  <p><a href="ghid/index.html">Cum se instalează și cum se folosește, pas cu pas</a></p>
  ${poza('azi', 'BOBO Kineto, ecranul „Azi”: programările zilei, ce ai de urmărit la pacienți și ce e de făcut', '', true)}
  <p class="muted small">Toate numele din imagini sunt inventate.</p>
</div></div>

<section class="sec"><div class="wrap">
  <div class="eyebrow">Confidențialitate</div>
  <h2>Dosarele pacienților rămân la tine</h2>
  <div class="cab-g" style="margin-top:20px">
    <div class="card"><h3>Dosarele nu pleacă nicăieri</h3><p>Se păstrează pe calculatorul tău. Nu avem acces la ele, nu le primim și nu le putem citi. Programul merge și fără internet; îi trebuie doar la activare și cel puțin o dată la 30 de zile, ca să verifice licența.</p></div>
    <div class="card"><h3>Criptate, cu parola ta</h3><p>Tot ce scrii despre pacienți este criptat (AES-256). Încui programul cu Ctrl+L când mergi în sală. Dacă uiți, se încuie singur după 10 minute fără activitate sau după cât alegi tu. Ai și un cod de recuperare, pe hârtie, dacă uiți parola.</p></div>
    <div class="card"><h3>Accesul la dosare nu se blochează</h3><p>Dacă nu cumperi după probă, poți în continuare să deschizi, să cauți, să tipărești și să exporți tot ce ai scris. Se oprește doar adăugarea și modificarea.</p></div>
  </div>
</div></section>

<section class="sec" id="functii"><div class="wrap">
  <div class="eyebrow">Ce face</div>
  <h2>De la prescripție până la evaluarea finală</h2>
  <div class="cab-duo"><div><h3>Calendar, săli și aparate</h3><p>Vezi ziua, săptămâna sau luna, pentru un fizioterapeut sau pentru toți. Fiecare sală și fiecare aparat are locurile lui, iar programul te avertizează când se depășesc sau când două programări se suprapun. Ai programări care se repetă, grupuri, listă de așteptare și mesaj de reamintire gata scris pentru WhatsApp sau email.</p></div>${poza('calendar', 'Calendarul pe săptămână, cu programările a doi fizioterapeuți')}</div>
  <div class="cab-duo">${poza('dosar', 'Dosarul unui pacient: pașii parcurși, ședințele făcute și următoarea programare')}<div><h3>Dosarul pacientului</h3><p>Prescripții, evaluări, plan, ședințe, exerciții, documente, fișiere și plăți, la un loc. Sus vezi dintr-o privire unde ați ajuns: prescripția, registrul, acordul, evaluarea, planul, ședința a câta din câte. Dacă scrii până când e valabilă prescripția și când e reevaluarea, programul îți amintește din timp.</p></div></div>
  <div class="cab-duo"><div><h3>Evaluare, comparată cu data trecută</h3><p>Durere, cu hartă a corpului. Mobilitate în grade, forță, circumferințe, teste cronometrate. La mobilitate, forță și teste vezi alături valoarea de data trecută, iar durerea și scalele se văd și în grafic. Fișa de examinare se tipărește după modelul Colegiului Fizioterapeuților. Tu tragi concluzia: programul arată cifrele, nu le interpretează.</p></div>${poza('evaluare', 'Reevaluare: mobilitatea și forța, cu valorile de data trecută')}</div>
  <div class="cab-duo">${poza('plan', 'Planul unui pacient: ședințe făcute, proceduri și obiective în cifre')}<div><h3>Plan cu ținte în cifre</h3><p>Scrii procedurile, numărul de ședințe și obiectivele: de la cât pornești, unde vrei să ajungi, până când. Programul pune toate ședințele planului în calendar dintr-un foc. Un plan bun îl salvezi ca protocol și îl refolosești.</p></div></div>
  <div class="cab-duo"><div><h3>Exerciții pentru acasă, cu desene</h3><p>45 de exerciții desenate, pe regiuni. Le alegi cu un clic, scrii seriile și repetările, tipărești foaia sau trimiți textul pe WhatsApp. Îți poți adăuga exercițiile tale, cu pozele tale. Pe foaie poți pune și un calendar de bifat.</p></div>${poza('exercitii', 'Alegerea exercițiilor pentru genunchi')}</div>
  <div class="cab-duo">${poza('registre', 'Registrul de pacienți, cu coloanele din modelul Colegiului')}<div><h3>Registrul de pacienți</h3><p>Are coloanele din modelul Colegiului Fizioterapeuților. Prezentările se trec în registru dintr-un clic, în ordine, cu numerele date automat. O greșeală se îndreaptă cu motiv, iar varianta veche rămâne în istoric.</p></div></div>
  <div class="cab-duo"><div><h3>Hârtii cu antetul tău</h3><p>Pui sigla și datele cabinetului o singură dată și apar pe toate documentele, facturile și rapoartele. Ai 19 șabloane: acord informat, notă GDPR, contract, scrisoare către medic, adeverințe, fișă de primire. Le schimbi cum vrei sau îți faci altele. Le tipărești sau le salvezi ca PDF ori Word. Pacientul poate semna și pe ecran (semnătură electronică simplă).</p></div>${poza('factura', 'Factură tipărită cu antetul și sigla cabinetului')}</div>
  <div class="cab-duo">${poza('rapoarte', 'Rapoarte: ședințe, încasări, fizioterapeuți, săli și aparate')}<div><h3>Pachete, facturi, rapoarte</h3><p>Pachete de ședințe și abonamente, cu ședințele scăzute singure, suspendare și expirare. Proforme, facturi, chitanțe, storno, cheltuieli, registrul-jurnal. Fișierul e-Factura (XML) se face în program, iar tu îl încarci în SPV. Rapoartele arată ședințele, încasările, gradul de ocupare și cât are de primit fiecare coleg.</p></div></div>
  <div class="cab-duo"><div><h3>Arată cum vrei tu</h3><p>Pornește în mov și auriu, culorile BOBO. Alegi din 8 teme sau îți pui singur culoarea fundalului, a scrisului și a butoanelor, mărimea literelor și fontul. Fiecare coleg cu cont își poate alege culorile lui.</p></div>${poza('culori', 'Culorile programului: teme gata făcute și culori alese de tine')}</div>
  <h3 style="margin-top:44px">Și încă</h3>
  <ul>
    <li>conturi pentru colegi și pentru recepție, pe același calculator: recepția nu vede evaluările și planurile</li>
    <li>scala Roland-Morris pentru durerea de spate, completată și pe ecran de pacient, cu istoricul punctajelor; îți poți face și scalele tale</li>
    <li>semnătura pacientului la fiecare ședință, pe ecran</li>
    <li>copii și adolescenți, cu părinții sau reprezentantul lor legal; firme care plătesc pentru angajați</li>
    <li>import de pacienți din Excel (CSV) și export complet al datelor, oricând, pentru un pacient sau pentru tot cabinetul</li>
    <li>termene care se apropie (aviz de liberă practică, asigurare de malpraxis) și listă de făcut</li>
    <li>căutare în tot cabinetul cu Ctrl+K</li>
    <li>copie de siguranță în fiecare zi de lucru și una completă pe stick sau disc extern, la închidere</li>
    <li>jurnal cu data și ora la care a fost deschis fiecare dosar</li>
  </ul>
</div></section>

<section class="sec" id="video"><div class="wrap">
  <div class="eyebrow">Pe scurt</div>
  <h2>Vezi programul la lucru</h2>
  <div class="cab-reel">
    ${[['1', 'O zi de cabinet, în jumătate de minut'], ['2', 'Unde stau dosarele pacienților tăi']].map(([n, t]) => `<figure><video class="cab-video" controls preload="none" playsinline poster="video/reel-${n}.jpg" width="1080" height="1920"><source src="video/reel-${n}.mp4" type="video/mp4"></video><figcaption class="muted small">${t}</figcaption></figure>`).join('\n    ')}
  </div>
  <p>Filmele întregi, cu <a href="ghid/index.html#instalare">instalarea</a> și cu <a href="ghid/index.html#lucru">o zi de lucru</a>, sunt în ghid.</p>
</div></section>

<section class="sec" id="pret"><div class="wrap">
  <div class="eyebrow">Preț</div>
  <h2>O singură plată. Fără abonament.</h2>
  <p class="lead">Încerci 30 de zile gratuit, cu toate funcțiile. Dacă îți place, plătești o dată și folosești versiunea cumpărată fără limită de timp.</p>
  <div class="cab-pret">
    ${plan('1', 'Un fizioterapeut', 299, 59, 'licență pe viață, cel mult 3 calculatoare', ['Toate funcțiile', 'De exemplu cabinet, acasă și laptop', 'Toate actualizările versiunii 1'], true)}
    ${plan('3', '3 fizioterapeuți', 699, 139, 'licență pe viață, cel mult 9 calculatoare', ['233 lei de fizioterapeut', 'O singură cheie pentru cabinet', 'Toate actualizările versiunii 1'])}
    ${plan('5', '5 fizioterapeuți', 999, 199, 'licență pe viață, cel mult 15 calculatoare', ['Sub 200 lei de fizioterapeut', 'O singură cheie pentru cabinet', 'Toate actualizările versiunii 1'])}
    ${plan('duo', 'Kineto + Transcriere', 399, 79, '1 fizioterapeut, cel mult 3 calculatoare, aceleași pentru ambele programe', ['BOBO Kineto, pe viață', '<a href="../transcriere/index.html">BOBO Transcriere</a>, pe viață: scrie textul din înregistrări, pe calculatorul tău', 'Bun pentru notițe dictate, cursuri și filmări'])}
  </div>
  <p class="guarantee" style="margin-top:22px"><strong>Ai 14 zile în care te poți retrage și primești toți banii înapoi, fără să spui motivul.</strong> Prețurile sunt cu TVA inclus: în lei dacă plătești din România, în euro din alte țări. Plata se face prin Stripe; pe pagina de plată vezi prețul final înainte să plătești. Cheia apare imediat după plată. Actualizări gratuite, inclusiv de securitate, cel puțin până la 31 decembrie 2029.</p>
  <p class="muted small">Fiecare calculator își ține propriile date; programul nu le sincronizează între calculatoare. Licența se verifică pe internet cel puțin o dată la 30 de zile; altfel programul trece pe „doar citire” până la următoarea conectare. Consumatorii au și garanția legală de conformitate (OUG 141/2021). Vânzător: Denciuț Grigore Bogdan I.I., str. Miron Costin nr. 2A, Baia Mare, Reg. Com. F24/262/2020, CUI 42531849, telefon +40 758 078 781, email grigore.bobo.d@gmail.com. Prin plată accepți <a href="termeni/index.html">termenii</a>. <a href="retragere/index.html">Retrage-te din contract aici</a>.</p>
</div></section>

<section class="sec"><div class="wrap">
  <div class="eyebrow">Sincer</div>
  <h2>Ce nu face</h2>
  <ul>
    <li>Nu are programări online făcute de pacient, cont pentru pacienți, plată online sau SMS automat. Reamintirile le trimiți tu, cu un clic, pe WhatsApp sau email. Mesajul și numărul de telefon trec atunci prin WhatsApp sau prin furnizorul tău de email, nu prin noi.</li>
    <li>Nu ține la zi aceleași date pe mai multe calculatoare. Dacă recepția și sala lucrează în același timp pe calculatoare diferite, nu este programul potrivit.</li>
    <li>Nu merge pe telefon, pe Mac sau în browser.</li>
    <li>Nu este legat la casa de asigurări (SIUI) sau la casa de marcat. Nu trimite singur facturile la ANAF și nu calculează impozite.</li>
    <li>Nu interpretează valorile, nu propune exerciții, dozaje sau diagnostice. Este un program de evidență, nu un dispozitiv medical.</li>
  </ul>
  <p class="muted small">BOBO Kineto este un produs independent al Denciuț Grigore Bogdan I.I. Nu este realizat, aprobat sau recomandat de Colegiul Fizioterapeuților din România. Șabloanele sunt modele de plecare: le verifici și le adaptezi situației tale.</p>
</div></section>

<section class="sec" id="intrebari"><div class="wrap faq">
  <h2>Întrebări frecvente</h2>
  <details><summary>Ce se întâmplă după cele 30 de zile de probă?</summary><p>Programul trece pe „doar citire”. Deschizi, cauți, tipărești și exporți tot ce ai scris, dar nu mai poți adăuga sau modifica. Când introduci cheia de licență, continui de unde ai rămas.</p></details>
  <details><summary>Dacă se strică laptopul, pierd dosarele?</summary><p>Nu, dacă ai o copie pe un stick sau pe un disc extern. În Setări, la Copii de siguranță, alegi folderul, iar programul pune acolo o copie completă și criptată la fiecare închidere. Pe calculatorul nou instalezi programul și deschizi copia cu parola ta.</p></details>
  <details><summary>Pot să țin copia în Google Drive, OneDrive sau Dropbox?</summary><p>Da. Copia este criptată înainte să ajungă acolo. Tu răspunzi însă de date: informarea dată pacienților trebuie să spună că folosești stocare online și ai nevoie de contractul de prelucrare a datelor al furnizorului (art. 28 GDPR), pe care un cont gratuit poate să nu îl aibă. Cel mai simplu este un stick sau un disc extern.</p></details>
  <details><summary>Ce fac dacă uit parola?</summary><p>Folosești codul de recuperare pe care îl primești la început. Păstrează-l pe hârtie. Dacă le pierzi pe amândouă, nimeni nu mai poate deschide datele, nici noi.</p></details>
  <details><summary>Pot lucra pe două calculatoare?</summary><p>Licența merge pe cel mult 3 calculatoare, dar fiecare își ține datele lui. Ca să treci pe altul, duci copia de siguranță. Nu lucra în paralel pe două calculatoare la aceiași pacienți.</p></details>
  <details><summary>Suntem mai mulți fizioterapeuți. Merge?</summary><p>Da, pe același calculator. Fiecare coleg are contul lui, cu parola și culorile lui. Administratorul alege rolul fiecăruia: administrator, fizioterapeut sau recepție. Fizioterapeuții pot deschide toate dosarele cabinetului. Recepția face programări și încasări, fără să vadă evaluările, planurile și prescripțiile. Pentru mai mulți fizioterapeuți alegi pachetul de 3 sau de 5.</p></details>
  <details><summary>Pot aduce pacienții din alt program sau din Excel?</summary><p>Da, din Excel salvat ca CSV: numele, telefonul, emailul și alte date de bază. Fișele din alte programe nu se importă automat; le poți atașa ca fișiere la dosar.</p></details>
  <details><summary>Registrul din program ține loc de cel pe hârtie?</summary><p>Are coloanele din modelul Colegiului și se tipărește. Dacă poți renunța la cel pe hârtie depinde de cerințele în vigoare ale Colegiului și ale direcției de sănătate publică din județul tău. Întreabă-i înainte.</p></details>
  <details><summary>Pacienții pot semna acordul informat pe ecran?</summary><p>Da, dar aceasta este o semnătură electronică simplă, care poate fi contestată. Acordurile importante semnează-le pe hârtie: le tipărești din dosar, cu numele și datele completate.</p></details>
  <details><summary>Pot vinde pachete de ședințe?</summary><p>Da. Scrii câte ședințe are pachetul și prețul, iar fiecare ședință făcută se scade singură. Dacă pacientul renunță, programul socotește ce s-a folosit și cât ai de dat înapoi.</p></details>
  <details><summary>Chitanța din program ține loc de bon fiscal?</summary><p>Nu. O societate comercială (SRL, SA) trece încasările în numerar și cu cardul prin casa de marcat. Programul nu este legat la casa de marcat și nu trimite facturile la ANAF: face fișierul e-Factura (XML), iar tu îl încarci în SPV. Confirmă obligațiile tale cu contabilul.</p></details>
  <details><summary>De ce îmi arată Windows un avertisment la instalare?</summary><p>Programul este nou și nu are încă un certificat Windows plătit, așa că SmartScreen avertizează. Apeși „Mai multe informații”, apoi „Executare în orice caz”. Poți verifica fișierul descărcat după codul SHA-256 din <a href="ghid/index.html#instalare">ghid</a>.</p></details>
  <details><summary>Primesc factură?</summary><p>Plata o încasează Stripe, care îți trimite pe email documentul de plată. Noi nu emitem separat o factură și nu îți putem garanta că pe document apare CUI-ul cabinetului. Dacă ai nevoie de el pentru contabilitate, scrie-ne înainte să cumperi.</p></details>
  <details><summary>Pot primi banii înapoi?</summary><p>Da, în 14 zile de la plată, fără motiv, și dacă ai cumpărat pe cabinet. Cel mai simplu este pe pagina <a href="retragere/index.html">Retrage-te din contract aici</a>. Primești toți banii în cel mult 14 zile.</p></details>
</div></section>

<section class="sec" id="ghiduri"><div class="wrap">
  <h2>Ghiduri utile pentru cabinet</h2>
  <p><a href="ghiduri/registru-de-pacienti-fizioterapeut/index.html">Registrul de pacienți, coloană cu coloană</a> · <a href="ghiduri/fisa-de-evaluare-kinetoterapie/index.html">Fișa de evaluare în kinetoterapie</a> · <a href="ghiduri/acord-informat-kinetoterapie/index.html">Acordul informat</a> · <a href="ghiduri/plan-de-tratament-kinetoterapie/index.html">Planul de tratament</a> · <a href="ghiduri/goniometrie-durere-forta-cum-notezi/index.html">Goniometrie, durere și forță: cum le notezi</a> · <a href="ghiduri/program-exercitii-acasa-kinetoterapie/index.html">Foaia cu exerciții pentru acasă</a> · <a href="ghiduri/nota-de-sedinta-kinetoterapie/index.html">Nota de ședință</a> · <a href="ghiduri/pachet-sedinte-kinetoterapie/index.html">Pachetul de ședințe</a></p>
</div></section>

<section class="sec" id="descarca"><div class="wrap">
  <h2>Încearcă-l cu doi pacienți inventați</h2>
  <p class="lead">Instalezi, faci un dosar, o evaluare și o foaie cu exerciții și vezi într-o jumătate de oră dacă ți se potrivește.</p>
  <p class="cab-row">${descarca} <a class="btn ghost" href="ghid/index.html">Ghidul pas cu pas</a></p>
  <p class="muted small">Versiunea ${C.versiune} · ${MB} · Windows 10 sau 11, pe 64 de biți · SHA-256: <span class="cab-sha">${C.sha256}</span></p>
</div></section>` });

/* ------------------------------------------------ ghidul */
out('kineto/ghid/index.html', {
  title: 'Ghid BOBO Kineto: instalare și folosire pas cu pas',
  description: 'Cum instalezi BOBO Kineto, cum îți pui antetul, cum lucrezi cu pacienți, evaluări, planuri, exerciții, registru și facturi și cum faci copia de siguranță.',
  body: `${STIL}
<div class="page-head"><div class="wrap">
  <p class="crumbs"><a href="../index.html">BOBO Kineto</a> › Ghid</p>
  <h1>De la instalare la prima foaie cu exerciții</h1>
  <p class="lead">Prima parte îți ia vreo zece minute. Restul îl citești când ai nevoie.</p>
  <p><a href="#instalare">Instalare</a> · <a href="#pornire">Prima pornire</a> · <a href="#pregatire">Antet, siglă, prețuri</a> · <a href="#lucru">Lucrul de zi cu zi</a> · <a href="#registru">Registrul de pacienți</a> · <a href="#bani">Pachete și facturi</a> · <a href="#colegi">Colegii</a> · <a href="#copii">Copii de siguranță</a> · <a href="#licenta">Licența</a> · <a href="#probleme">Dacă nu merge</a></p>
</div></div>
<section class="sec" id="instalare"><div class="wrap prose">
  <h2>1. Instalarea</h2>
  ${video(C.video_instalare, 'Instalarea și prima pornire', '../img/azi.jpg')}
  <ol class="cab-pasi">
    <li><b>Descarcă programul.</b> <p>${descarca}</p><p class="muted small">${C.fisier}, ${MB}. Windows 10 sau 11, pe 64 de biți.</p></li>
    <li><b>Deschide fișierul descărcat.</b> Windows poate arăta o fereastră albastră: „Windows v-a protejat PC-ul”. Apare la programele noi, fără certificat plătit. Apasă <b>Mai multe informații</b>, apoi <b>Executare în orice caz</b>.</li>
    <li><b>Mergi înainte până la capăt.</b> Nu îți trebuie parolă de administrator. Dacă Windows nu are componenta WebView2, instalatorul o ia de la Microsoft, deci ai nevoie de internet.</li>
    <li><b>Pornește programul</b> din meniul Start: BOBO Kineto.</li>
  </ol>
  <details><summary>Vrei să verifici fișierul?</summary><p>Din meniul Start deschizi „PowerShell”, lipești rândul de mai jos și apeși Enter.</p><p><code>Get-FileHash "$env:USERPROFILE\\Downloads\\${C.fisier}"</code></p><p>Codul trebuie să fie acesta (literele mari sau mici nu contează):</p><p class="cab-sha">${C.sha256}</p><p>Dacă este altul, nu instala fișierul și scrie-ne.</p></details>
</div></section>
<section class="sec" id="pornire"><div class="wrap prose">
  <h2>2. Prima pornire</h2>
  <ol class="cab-pasi">
    <li><b>Pornește proba.</b> Citești termenii și bifezi „Am citit și accept Termenii.” și „Sunt de acord cu citirea și trimiterea acestor coduri.” Codurile sunt ale calculatorului și țin evidența probei și a licenței. Apoi apeși „Pornește proba”. În timpul probei ai nevoie de internet doar acum. Cu licență, programul se conectează cel puțin o dată la 30 de zile. Nimic despre pacienți nu se trimite.</li>
    <li><b>Nu ești de acord cu citirea codurilor?</b> Apeși „Nu sunt de acord: mergi mai departe doar cu citire”. Atunci programul nu trimite nimic, dar proba nu pornește și nu poți face un cabinet nou. Poți deschide o copie de siguranță, o poți citi, tipări și exporta. Dacă pe calculator există deja date, butonul se numește „Nu sunt de acord: deschide dosarele doar pentru citire”. Te poți răzgândi oricând: apeși „Vezi termenii și dă acordul”.</li>
    <li><b>Creează cabinetul.</b> Scrii numele, alegi o parolă de cel puțin 10 caractere (o propoziție scurtă e foarte bună) și culorile.</li>
    <li><b>Tipărește codul de recuperare</b> și pune-l sub cheie, nu lângă calculator. Este singura cale de a intra dacă uiți parola.</li>
  </ol>
  <p class="notice">Fă-ți mâna pe doi pacienți inventați. Îi poți șterge după aceea; ajung în Coș. Nu trece vizitele lor în registru: o poziție din registru nu se șterge, doar se anulează.</p>
</div></section>
<section class="sec" id="pregatire"><div class="wrap prose">
  <h2>3. Antetul, sigla și prețurile</h2>
  <ol class="cab-pasi">
    <li><b>Setări → Cabinet și antet.</b> Completează denumirea, numărul din registrul Colegiului, avizul, CIF-ul și adresa. Apasă „Pune sigla” și alege imaginea. La „Așa arată pe hârtie” vezi rezultatul. La sfârșit apasă „Salvează”.</li>
    <li><b>Setări → Servicii.</b> Scrie serviciile, durata și prețul. Se completează singure la programare și la factură.</li>
    <li><b>Setări → Săli și aparate.</b> Dacă ai mai multe, scrie câte locuri are fiecare. Calendarul te avertizează când se umplu.</li>
    <li><b>Setări → Facturare și registre.</b> Dacă ai deja facturi și registru, scrie numărul de la care continui, apoi „Salvează”.</li>
    <li><b>Setări → Culori.</b> Alege o temă sau culorile tale pentru fundal, scris și butoane, apoi „Păstrează culorile”.</li>
  </ol>
  ${poza('culori', 'Setări, fila Culori', '../')}
</div></section>
<section class="sec" id="lucru"><div class="wrap prose">
  <h2>4. Lucrul de zi cu zi</h2>
  ${video(C.video_folosire, 'O zi de lucru în BOBO Kineto', '../img/dosar.jpg')}
  <ol class="cab-pasi">
    <li><b>Pacient nou.</b> Din „Azi” sau din „Pacienți”. La minori alegi tipul „Copil / adolescent”, apoi treci și părinții. Ai lista în Excel? O salvezi ca CSV și o aduci cu „Import din Excel (CSV)”.</li>
    <li><b>Prescripția.</b> În dosar, fila „Prescripții”: medicul, diagnosticul, numărul, data. Poți atașa și copia scanată. Completează „Valabilă până la” și programul te avertizează cu 10 zile înainte.</li>
    <li><b>Acordul și nota de informare.</b> „Document nou”, alegi șablonul: numele și datele se completează singure. Citești, completezi golurile și tipărești. Pacientul poate semna și pe ecran, dar aceasta este o semnătură electronică simplă, care poate fi contestată; acordurile importante semnează-le pe hârtie.</li>
    <li><b>Evaluarea.</b> Fila „Evaluări” → „Evaluare inițială”. Completezi doar ce ai măsurat. La „Reevaluare” vezi, la mobilitate, forță și teste, valoarea de data trecută.</li>
    <li><b>Planul.</b> Fila „Plan” → „Plan nou”: procedurile, câte ședințe, obiectivele cu valoarea de pornire și ținta. Cu „Programează ședințele” le pui pe toate în calendar.</li>
    <li><b>Ședința.</b> În „Azi”, apeși „A avut loc” în dreptul pacientului: ședința apare în dosar, cu data și prețul ei, și scrii ce ai lucrat. „Ședință nouă” din dosar este doar pentru ședințele fără programare; altfel, aceeași ședință apare de două ori la plată.</li>
    <li><b>Exerciții pentru acasă.</b> Fila „Exerciții” → „Program nou”. Alegi exercițiile, apoi „Mai departe: dozarea”, unde scrii seriile și repetările. Tipărești foaia. După „Salvează”, îi poți trimite textul și pe WhatsApp, din lista programelor, dacă pacientul are telefonul scris în dosar.</li>
    <li><b>Reamintiri.</b> În „Azi”, la „De reamintit pentru mâine”, mesajul e gata scris; îl trimiți tu, cu un clic.</li>
    <li><b>Pleci de la birou?</b> Ctrl+L încuie programul. Ce ai început rămâne ca ciornă. Cu Ctrl+K cauți în tot cabinetul.</li>
  </ol>
  ${poza('dosar', 'Dosarul unui pacient', '../')}
</div></section>
<section class="sec" id="registru"><div class="wrap prose">
  <h2>5. Registrul de pacienți</h2>
  <p>Când ai prezentări netrecute, „Azi” îți arată câte sunt. Apeși „Trece-le în registru”: se scriu în ordinea zilelor, cu numere date automat. În „Registre” le vezi, le tipărești sau le scoți în Excel. O greșeală se îndreaptă cu motiv, iar varianta veche rămâne în istoric. O poziție nu se șterge, doar se anulează.</p>
  <p class="notice">Coloanele urmează modelul Colegiului Fizioterapeuților, în forma cunoscută la data versiunii. Verifică forma în vigoare și cerințele direcției de sănătate publică înainte să renunți la registrul pe hârtie.</p>
</div></section>
<section class="sec" id="bani"><div class="wrap prose">
  <h2>6. Pachete, chitanțe și facturi</h2>
  <ol class="cab-pasi">
    <li><b>Pachet de ședințe.</b> În dosar, fila „Plăți”, apeși „Vinde pachet sau abonament” și scrii câte ședințe are și prețul. Fiecare ședință făcută se scade singură. Dacă pacientul renunță, apeși în aceeași filă pe rândul cu ședințele folosite, apoi „Renunță la ce a rămas”: programul socotește ce s-a folosit și cât ai de dat înapoi. Dacă pachetul este deja pe o factură, stornează întâi factura, din Financiar.</li>
    <li><b>Factură din dosar.</b> Fila „Plăți” → „Factură”. Programul ia ședințele și pachetele nefacturate, cu data și prețul lor.</li>
    <li><b>Încasarea.</b> La „Plata” alegi cum s-a plătit. Dacă plata vine mai târziu, apeși „Încasează” în dreptul facturii.</li>
    <li><b>e-Factura.</b> Apeși „e-Factura” și salvezi fișierul XML, pe care îl încarci tu în SPV. Programul nu trimite nimic la ANAF.</li>
    <li><b>Ai greșit?</b> O factură emisă nu se modifică. Apeși „Stornează” și faci alta. Dacă factura greșită era deja plătită, apasă „Încasează” în dreptul celei noi: programul te întreabă dacă muți banii. Nu îi scrie a doua oară.</li>
    <li><b>Registrul-jurnal.</b> Se face singur din încasări și cheltuieli. Îl tipărești pe an sau îl exporți pentru contabil.</li>
  </ol>
  <p class="notice">Obligațiile și termenele (e-Factura, TVA, casa de marcat) depind de forma cabinetului și se schimbă. O societate comercială (SRL, SA) trece încasările în numerar și cu cardul prin casa de marcat; chitanța din program nu înlocuiește bonul fiscal. Confirmă totul cu contabilul tău.</p>
</div></section>
<section class="sec" id="colegi"><div class="wrap prose">
  <h2>7. Colegii</h2>
  <p>În Setări → Echipa scrii fizioterapeuții, cu datele lor profesionale și cu partea care li se cuvine din ședință, dacă e cazul. În Setări → Conturi le faci câte un cont, pe același calculator: administrator, fizioterapeut sau recepție. Fiecare intră cu parola lui și își alege culorile.</p>
  <p class="notice">Drepturile împart munca în program, dar nu sunt o criptare separată pentru fiecare. Dă conturi numai celor obligați la confidențialitate.</p>
</div></section>
<section class="sec" id="copii"><div class="wrap prose">
  <h2>8. Copiile de siguranță</h2>
  <ol class="cab-pasi">
    <li><b>Alege un loc în afara calculatorului.</b> Setări → Copii de siguranță → „Alege folderul”: un stick sau un disc extern. Un folder sincronizat online merge și el, dar citește întâi ce scrie acolo despre informarea pacienților și contractul cu furnizorul. La fiecare închidere, programul pune acolo o copie completă și criptată.</li>
    <li><b>Ai șters ceva din greșeală?</b> Uită-te întâi în „Coș” și apasă „Refă”. Numai dacă nu este acolo: încui programul (Ctrl+L), apoi „Alte opțiuni” → „Revino la o stare anterioară” și alegi una dintre ultimele 30 de zile de lucru. Atenție: tot cabinetul revine la acea stare, iar ce ai scris după aceea nu mai apare. Starea de acum se păstrează în aceeași listă, ca să te poți întoarce.</li>
    <li><b>Calculator nou.</b> Instalezi programul. Pe primul ecran apeși „Am deja o cheie”, bifezi cele două acorduri, scrii cheia și apeși „Activează”. Pe ecranul „Bine ai venit!” nu crea alt cabinet: apeși „Am deja o copie de siguranță”, apoi „Deschide o copie de siguranță (.bobokineto)”, alegi fișierul de pe stick, scrii parola din ziua copiei și apeși „Restaurează”. La sfârșit compari ultimele numere de facturi și de registru cu hârtiile.</li>
  </ol>
  <p class="notice"><b>O copie de pe același calculator nu te ajută dacă se strică discul sau se fură laptopul.</b> Pune una pe un stick chiar din prima zi.</p>
</div></section>
<section class="sec" id="licenta"><div class="wrap prose">
  <h2>9. Licența</h2>
  <p>După plată, cheia apare pe loc pe pagina de confirmare. O copiezi și o pui în Setări → Licență → „Activează”. Descarcă și fișierul cu confirmarea; le trimitem și pe email, la adresa folosită la plată.</p>
  <p>Schimbi calculatorul? Pe cel vechi apeși „Mută pe alt calculator” și locul se eliberează. Dacă s-a stricat, ne scrii și îl eliberăm noi.</p>
  <p><a class="btn gold" href="../index.html#pret">Vezi prețurile</a></p>
</div></section>
<section class="sec" id="probleme"><div class="wrap prose">
  <h2>10. Dacă nu merge</h2>
  <ul>
    <li><b>Antivirusul oprește instalarea.</b> Verifică întâi codul SHA-256 de la <a href="#instalare">Instalare</a>, apoi scrie-ne ce mesaj ai primit.</li>
    <li><b>„Doar citire”.</b> Proba s-a terminat, licența nu s-a mai putut verifica de 30 de zile sau ai retras acordul. În Setări → Licență scrie care dintre ele este.</li>
    <li><b>Programul s-a închis și a cerut parola în timpul tipăririi.</b> Fereastra de tipărire a rămas deschisă mai mult decât timpul ales la „Încuiere automată”. Ce începuseși este păstrat; deschizi cabinetul și tipărești din nou.</li>
    <li><b>O eroare care se repetă.</b> Ne poți trimite fișierul <code>jurnal-erori.txt</code>. Îl găsești dacă scrii <code>%LocalAppData%\\BoboSoft\\Kineto</code> în bara de adrese din Explorer. Cuprinde ora, comanda și felul erorii, fără date despre pacienți.</li>
    <li><b>Vrei PDF, nu hârtie.</b> La imprimantă alegi „Salvare ca PDF”.</li>
    <li><b>Dezinstalare.</b> Se face din Windows. Datele cabinetului rămân pe calculator. Un pacient se șterge definitiv din „Coș”, înainte de dezinstalare. Dacă dai sau vinzi calculatorul, scrie-ne: îți spunem ce folder se șterge.</li>
  </ul>
  <p>Scrie-ne la <a href="mailto:grigore.bobo.d@gmail.com">grigore.bobo.d@gmail.com</a> sau pe <a href="https://wa.me/40758078781" rel="noopener">WhatsApp</a>. Te rugăm să nu trimiți date despre pacienți și nici capturi în care se văd nume.</p>
</div></section>` });

/* ------------------------------------------------ termenii: versiunea curentă și arhiva ei */
const md = fs.readFileSync(path.join(ROOT, 'kineto/TERMENI.md'), 'utf8');
const ver = md.match(/^Versiunea (\d+)\.(\d+)/m), arh = `v${ver[1]}-${ver[2]}`;
const corp = (nota) => `<div class="page-head"><div class="wrap"><p class="crumbs"><a href="/kineto/">BOBO Kineto</a> › Termeni</p></div></div><section class="sec" style="padding-top:20px"><div class="wrap prose">${nota}${markdown(md).replace(/<h1([^>]*)>(Partea[^<]*)<\/h1>/g, "<h2$1>$2</h2>")}</div></section>`;
const T = { title: 'Termeni și confidențialitate: BOBO Kineto', description: 'Contractul de licență, termenii de vânzare, retragerea în 14 zile și confidențialitatea pentru BOBO Kineto.' };
out('kineto/termeni/index.html', { ...T, body: corp(`<p class="muted small"><a href="${arh}/index.html">Versiunea ${ver[1]}.${ver[2]}, pagină care nu se mai schimbă</a></p>`) });
if (!fs.existsSync(path.join(ROOT, `kineto/termeni/${arh}/index.html`)) || process.argv.includes('--rescrie-arhiva')) out(`kineto/termeni/${arh}/index.html`, { ...T, title: `Termeni BOBO Kineto, versiunea ${ver[1]}.${ver[2]}`, body: corp('') });

/* ------------------------------------------------ retragerea din contract */
out('kineto/retragere/index.html', {
  title: 'Retrage-te din contract | BOBO Kineto',
  description: 'Retragerea din contract pentru licența BOBO Kineto: în 14 zile de la plată, fără motiv, cu toți banii înapoi.',
  body: `${STIL}
<div class="page-head"><div class="wrap"><p class="crumbs"><a href="../index.html">BOBO Kineto</a> › Retragere</p><h1>Retrage-te din contract aici</h1>
<p class="lead">Dacă ai cumpărat licența în ultimele 14 zile, te poți retrage fără să ne spui motivul. Primești toți banii înapoi în cel mult 14 zile. Datele cabinetului rămân la tine (<a href="../termeni/index.html">termeni</a>, pct. 8).</p></div></div>
<section class="sec"><div class="wrap prose">
<form id="retragere" class="cab-form" novalidate>
  <label for="rNume">Numele tău</label><input id="rNume" type="text" autocomplete="name" required maxlength="120">
  <label for="rEmail">Adresa de email (ideal, cea folosită la plată)</label><input id="rEmail" type="email" autocomplete="email" required maxlength="254">
  <label for="rCheie">Cheia de licență (opțional)</label><input id="rCheie" type="text" autocomplete="off" spellcheck="false" maxlength="40" placeholder="BOBO-XXXX-XXXX-XXXX-XXXX">
  <label for="rData">Data plății (opțional)</label><input id="rData" type="date">
  <label for="rMesaj">Mesaj (opțional)</label><textarea id="rMesaj" maxlength="500" rows="3"></textarea>
  <p class="muted small">Prin „Confirmă retragerea” ne declari că te retragi din contractul privind licența BOBO Kineto. Nu scrie nimic despre pacienții tăi. Datele le folosim ca să îți rezolvăm cererea și le păstrăm 3 ani, ca dovadă (<a href="../termeni/index.html">termeni</a>, pct. 16).</p>
  <button type="submit" class="btn gold" id="rTrimite">Confirmă retragerea</button><p id="rMsg" role="status" aria-live="polite"></p>
</form>
<noscript><p>Formularul are nevoie de JavaScript. Scrie-ne la grigore.bobo.d@gmail.com că te retragi din contractul BOBO Kineto, cu numele și emailul folosit la plată.</p></noscript>
<div id="rGata" class="card" hidden tabindex="-1"></div>
<p class="muted">Poți trimite cererea și pe email la <a href="mailto:grigore.bobo.d@gmail.com">grigore.bobo.d@gmail.com</a> sau pe WhatsApp la +40 758 078 781, cu orice formulare clară.</p>
</div></section><script src="retragere.js" defer></script>` });
console.log('genereaza-kineto: 5 pagini, termenii', arh);
