// BOBO Nutriție: generează paginile nutritie/ (prezentare, ghid, termeni, retragere).
// Datele descărcării vin din config/nutritie.json, termenii din nutritie/TERMENI.md (copia lui bobo-nutritie/legal/TERMENI.md).
// Rulare: node scripts/genereaza-nutritie.mjs && node scripts/actualizeaza-pagini.mjs
// Cu la_vanzare: false în config/nutritie.json (sau VANZARE=nu) paginile ies fără prețuri, cumpărare și descărcare: „În curând. Facem ultimele probe înainte de vânzare.”
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, pageShell } from './lib/sablon.mjs';
import { markdown } from './lib/md.mjs';
import { srcset } from './imagini-mici.mjs';

const C = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/nutritie.json'), 'utf8'));
const MB = (C.marime_octeti / 1048576).toFixed(1).replace('.', ',') + ' MB';
const COS = 'https://bobobrowser.eu/api/licente/checkout/start?produs=nutritie&amp;pachet=';
const out = (rel, o) => { const f = path.join(ROOT, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, pageShell({ rel, ...o })); };
const poza = (n, alt, R = '', eager = false) => `<a class="shot" href="${R}img/${n}.jpg"><img src="${R}img/${n}.jpg"${srcset(`nutritie/img/${n}.jpg`, `${R}img/${n}.jpg`, 1366, eager ? 'mare' : R ? 'ghid' : 'jumatate')} width="1366" height="820" alt="${alt}"${eager ? '' : ' loading="lazy"'}></a>`;
const STIL = `<style>
.cab-g{display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:18px}
.cab-duo{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,430px),1fr));gap:26px;align-items:center;margin-top:34px}
.shot{display:block;aspect-ratio:auto;background:none}.faq details>p{padding:0 18px 14px;margin:0}.shot img,.cab-video{width:100%;height:auto;border-radius:12px;border:1px solid var(--line);box-shadow:var(--shadow)}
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
.cab-conf{white-space:pre-wrap;font-size:.92rem;border:1px solid var(--line);border-radius:10px;padding:14px;max-height:420px;overflow:auto}
</style>`;
const video = (src, titlu, poster) => src ? `<figure style="margin:26px 0"><video class="cab-video" controls preload="none" playsinline aria-label="${titlu}" poster="${poster}"><source src="${src}" type="video/mp4"></video><figcaption class="muted small">${titlu}</figcaption></figure>` : '';
const VANZARE = C.la_vanzare !== false && process.env.VANZARE !== 'nu', CURAND = 'În curând. Facem ultimele probe înainte de vânzare.', v = (da, nu = '') => (VANZARE ? da : nu);
const descarca = v(`<a class="btn gold" href="${C.url}" rel="noopener">Descarcă gratuit pentru Windows</a>`, `<strong>${CURAND}</strong>`);

/* ------------------------------------------------ prezentarea */
const plan = (id, titlu, lei, eur, cine, linii, ales) => `<div class="plan${ales ? ' featured' : ''}"><h3>${titlu}</h3><p class="price">${lei} lei <span class="muted small">/ ${eur} €</span></p><p class="per">${cine}</p><ul>${linii.map((x) => `<li>${x}</li>`).join('')}</ul><div class="actions"><a class="btn ${ales ? 'gold' : 'ghost'}" href="${COS}${id}" rel="nofollow">Cumpără: ${lei} lei</a></div></div>`;
out('nutritie/index.html', {
  title: 'BOBO Nutriție: program pentru nutriționiști și dieteticieni',
  description: 'Program pentru nutriționiști și dieteticieni: necesar caloric, planuri alimentare, evoluție, programări, facturi. ' + v('299 lei o singură dată, 30 de zile gratuit.', 'În curând la vânzare.'),
  body: `${STIL}
<div class="page-head"><div class="wrap">
  <div class="eyebrow">BOBO Nutriție · pentru nutriționiști și dieteticieni · Windows 10 și 11</div>
  <h1>De la prima evaluare la planul din telefonul clientului, într-un singur program.</h1>
  <p class="lead">Calculezi necesarul, faci planul cu alimente din tabele oficiale, urmărești evoluția și tipărești cu antetul tău. Dosarele rămân pe calculatorul tău, criptate. Plătești o singură dată, fără abonament.</p>
  <p class="cab-row">${descarca}${v(' <a class="btn ghost" href="#pret">299 lei, o singură dată</a>')}</p>
  ${v(`<p class="price-line">30 de zile gratuit, cu toate funcțiile · fără card, fără cont, fără email · ${MB}</p>`)}
  <p><a href="ghid/index.html">Cum se instalează și cum se folosește, pas cu pas</a></p>
  ${poza('plan', 'BOBO Nutriție: un plan alimentar, cu totalurile zilei față de ținta clientului', '', true)}
  <p class="muted small">Numele și datele din imagini sunt inventate.</p>
</div></div>

<section class="sec"><div class="wrap">
  <div class="eyebrow">Confidențialitate</div>
  <h2>Dosarele clienților nu trec prin niciun server</h2>
  <div class="cab-g" style="margin-top:20px">
    <div class="card"><h3>Totul stă la tine</h3><p>Datele se păstrează pe calculatorul tău, iar baza de alimente vine odată cu programul. Nu avem acces la nimic din ce scrii. Internetul îi trebuie la activare și cel puțin o dată la 30 de zile. Când ai internet, licența se verifică o dată pe zi: atunci pleacă numai cheia, versiunea și un cod al calculatorului. Programul mai întreabă GitHub dacă există o versiune nouă (<a href="termeni/index.html">termeni</a>, pct. 15).</p></div>
    <div class="card"><h3>Criptat, cu parola ta</h3><p>Clienții, planurile, măsurătorile și fișierele atașate sunt criptate (AES-256). Încui programul cu Ctrl+L. Dacă uiți, se încuie singur după 10 minute fără activitate sau după cât alegi tu. Ai și un cod de recuperare, pe hârtie, dacă uiți parola.</p></div>
    <div class="card"><h3>Nu îți blocăm dosarele</h3><p>Dacă nu cumperi după probă, poți în continuare să deschizi, să cauți, să tipărești și să exporți tot ce ai scris. Se oprește doar adăugarea și modificarea.</p></div>
  </div>
</div></section>

<section class="sec" id="functii"><div class="wrap">
  <div class="eyebrow">Ce face</div>
  <h2>Tot drumul unui client</h2>
  <div class="cab-duo"><div><h3>Alimente cu valori din surse oficiale</h3><p>Ai 759 de alimente cu nume românești, cu până la 36 de valori fiecare, și o bază extinsă cu 8.789 de alimente, în engleză. Valorile vin din tabelul american USDA (Release 28, din 2015) și din tabelul german BLS 4.0. Pentru vreo 110 alimente avem numai caloriile, proteinele, grăsimile, carbohidrații, sodiul și alcoolul, fără vitamine. Unde lipsește o valoare, programul îți spune, nu pune zero. Alimentele și rețetele tale le adaugi lângă ele.</p></div>${poza('alimente', 'Lista de alimente, cu energie, macronutrienți și alergeni')}</div>
  <div class="cab-duo">${poza('necesar', 'Reevaluare: formula energiei de repaus, activitatea, ținta și macronutrienții')}<div><h3>Evaluarea și necesarul de energie</h3><p>Măsurători, circumferințe, pliuri, bioimpedanță, analize. Alegi formula (Mifflin–St Jeor, Henry, Schofield, Harris–Benedict, Katch–McArdle sau Cunningham), activitatea și împărțirea pe proteine, grăsimi și carbohidrați. Fiecare formulă are sursa scrisă lângă ea, iar ținta o poți schimba cu mâna.</p></div></div>
  <div class="cab-duo"><div><h3>Planul alimentar, cu totalurile la vedere</h3><p>Cauți alimentul, scrii grame, linguri sau felii și vezi pe loc energia și macronutrienții față de ținta clientului. Copiezi o masă sau o zi, pui variante „sau”, potrivești repede toată ziua la calorii. „Înlocuiește” îți arată alimente apropiate și cantitatea care păstrează aceeași energie sau aceleași proteine.</p></div>${poza('plan', 'Plan alimentar: mesele zilei, cu energie, proteine, grăsimi, carbohidrați și fibre față de țintă')}</div>
  <div class="cab-duo">${poza('client', 'Dosarul clientului: pași, alergii, greutate, ședințe')}<div><h3>Alergii și ce nu mănâncă</h3><p>Notezi alergiile și alimentele evitate în dosar. Programul ți le arată în plan, inclusiv la planurile făcute înainte, și te întreabă înainte să salvezi, să tipărești sau să trimiți planul și lista de cumpărături. Dacă alegi să continui, nu mai întreabă până nu se schimbă ceva. Este un ajutor, nu o garanție: eticheta produsului se citește de fiecare dată.</p></div></div>
  <div class="cab-duo"><div><h3>Vitamine și minerale lângă valorile EFSA</h3><p>Pentru fiecare zi sau pentru media planului vezi vitaminele și mineralele lângă valorile de referință EFSA pentru vârsta și sexul clientului, sarcină sau alăptare. Programul pune numerele alături și îți arată ce depășește limitele. Ce înseamnă hotărăști tu.</p></div>${poza('vitamine', 'Vitamine și minerale din plan, lângă valorile de referință EFSA')}</div>
  <div class="cab-duo">${poza('telefon', 'Fișierul pentru telefon: planul și jurnalul zilei')}<div><h3>Planul ajunge pe telefonul clientului, fără cont și fără server</h3><p>Trimiți un fișier pe WhatsApp sau pe email. Se deschide în telefon, fără internet și fără aplicație: mesele, rețetele, lista de cumpărături cu bife și jurnalul zilei. Clientul îți trimite jurnalul înapoi ca mesaj, iar tu îl lipești în program. Pe unele telefoane bifele și jurnalul nu merg; planul se vede oricum, iar clientul îți scrie ce a mâncat într-un mesaj obișnuit.</p></div></div>
  <div class="cab-duo"><div><h3>Foi tipărite cu antetul tău</h3><p>Planul, lista de cumpărături, rețetele, fișa de evaluare, raportul de evoluție și documentele ies cu numele, sigla și culoarea cabinetului.</p></div>${poza('plan-tiparit', 'Plan alimentar tipărit cu antetul cabinetului')}</div>
  <div class="cab-duo">${poza('evolutie', 'Evoluția clientului: grafice și tabel cu prima și ultima măsurare')}<div><h3>Evoluția, de la o măsurare la alta</h3><p>Greutatea din evaluări, ședințe și jurnal intră singură în grafic. Vezi prima și ultima valoare, diferența și obiectivele stabilite împreună, apoi tipărești raportul pentru client.</p></div></div>
  <div class="cab-duo"><div><h3>Jurnal alimentar</h3><p>Scrii ce a mâncat clientul sau lipești mesajul lui și alegi alimentele și cantitățile. Programul face media zilelor și o compară cu ținta din plan.</p></div>${poza('jurnal', 'Jurnal alimentar: media zilelor scrise, comparată cu planul')}</div>
  <div class="cab-duo">${poza('calendar', 'Calendarul pe săptămână, cu programările echipei')}<div><h3>Programări, ședințe, pachete</h3><p>Ziua, săptămâna sau luna, pe nutriționiști. Sărbătorile legale sunt marcate, iar programul te avertizează când se suprapun oameni, săli sau aparate. Pachetele de ședințe se scad singure. Mesajul de reamintire este gata scris: îl trimiți pe WhatsApp sau pe email ori îl copiezi într-un SMS.</p></div></div>
  <div class="cab-duo"><div><h3>Acte, chitanțe, facturi</h3><p>19 șabloane pe care le adaptezi: contract, notă GDPR, consimțământ, acord informat, scrisoare către medic. Faci proforme, facturi, chitanțe și facturi de anulare (storno). Fișierul e-Factura (XML) se face în program, iar tu îl încarci în SPV.</p></div>${poza('factura', 'Factură tipărită cu antetul cabinetului')}</div>
  <div class="cab-duo">${poza('culori', 'Culorile programului: teme gata făcute și culori alese de tine')}<div><h3>Arată cum vrei tu</h3><p>Pornește în mov și auriu, culorile BOBO. Alegi din 8 teme sau îți pui singur culoarea fundalului, a scrisului și a butoanelor, mărimea literelor și fontul. Fiecare coleg își alege culorile lui.</p></div></div>
  <h3 style="margin-top:44px">Și încă</h3>
  <ul>
    <li>rețete cu greutatea după gătire, valori pe porție și la 100 g</li>
    <li>modele de plan pe care le folosești la mai mulți clienți și planuri copiate dintr-o săptămână în alta</li>
    <li>lista de cumpărături pe grupe, pentru câte persoane vrei</li>
    <li>două chestionare proprii, fără punctaj: obiceiuri alimentare și cum a mers de data trecută</li>
    <li>registrul de consultații, opțional, completat din ședințe</li>
    <li>termene, listă de așteptare, grupuri, sarcini și cursuri de formare</li>
    <li>conturi pentru colegi și recepție; recepția nu vede partea de sănătate a dosarului</li>
    <li>rapoarte: ședințe, încasări, neprezentări, partea fiecărui coleg</li>
    <li>import de clienți din Excel (CSV) și export complet al datelor, oricând</li>
    <li>căutare în tot cabinetul cu Ctrl+K</li>
    <li>copie zilnică pe calculator (ultimele 30 de zile de lucru, fără fișierele atașate) și, după ce alegi folderul, una completă pe stick sau pe disc extern, la închidere</li>
  </ul>
</div></section>

<section class="sec" id="video"><div class="wrap">
  <div class="eyebrow">Pe scurt</div>
  <h2>Vezi programul la lucru</h2>
  <div class="cab-reel">
    ${[['1', 'Un plan alimentar, de la evaluare la telefon'], ['2', 'Unde stau dosarele clienților tăi']].map(([n, t]) => `<figure><video class="cab-video" controls preload="none" playsinline aria-label="${t}" poster="video/reel-${n}.jpg" width="1080" height="1920"><source src="video/reel-${n}.mp4" type="video/mp4"></video><figcaption class="muted small">${t}</figcaption></figure>`).join('\n    ')}
  </div>
  <p>Filmele întregi, cu <a href="ghid/index.html#instalare">instalarea</a> și cu <a href="ghid/index.html#lucru">un client de la început la sfârșit</a>, sunt în ghid.</p>
</div></section>
${v(`<section class="sec" id="pret"><div class="wrap">
  <div class="eyebrow">Preț</div>
  <h2>O singură plată. Fără abonament.</h2>
  <p class="lead">Încerci 30 de zile gratuit, cu toate funcțiile. Dacă îți place, plătești o dată și folosești versiunea cumpărată fără limită de timp.</p>
  <div class="cab-pret">
    ${plan('1', 'Un nutriționist', 299, 59, 'licență pe viață, cel mult 3 calculatoare', ['Toate funcțiile', 'De exemplu cabinet, acasă și laptop', 'Toate actualizările versiunii 1'], true)}
    ${plan('3', '3 nutriționiști', 699, 139, 'licență pe viață, cel mult 9 calculatoare', ['233 lei de nutriționist', 'O singură cheie pentru cabinet', 'Datele nu se văd de pe un calculator pe altul', 'Toate actualizările versiunii 1'])}
    ${plan('5', '5 nutriționiști', 999, 199, 'licență pe viață, cel mult 15 calculatoare', ['Sub 200 lei de nutriționist', 'O singură cheie pentru cabinet', 'Datele nu se văd de pe un calculator pe altul', 'Toate actualizările versiunii 1'])}
    ${plan('duo', 'Nutriție + Transcriere', 399, 79, '1 nutriționist, cel mult 3 calculatoare, aceleași pentru ambele programe', ['BOBO Nutriție, pe viață', '<a href="../transcriere/index.html">BOBO Transcriere</a>, pe viață: scrie textul din înregistrări, pe calculatorul tău', 'Bun pentru cursuri, webinarii și interviuri înregistrate'])}
  </div>
  <p class="guarantee" style="margin-top:22px"><strong>Ai 14 zile în care te poți retrage și primești toți banii înapoi, fără să spui motivul.</strong> Prețurile sunt cu TVA inclus: în lei dacă plătești din România, în euro din alte țări. Plata se face prin Stripe; pe pagina de plată vezi prețul final înainte să plătești. Cheia apare imediat după plată și o trimitem și pe email. Actualizări gratuite, inclusiv de securitate, cel puțin până la 31 decembrie 2029.</p>
  <p class="muted small">Fiecare calculator își ține propriile date; programul nu le sincronizează între calculatoare. Când ai internet, programul verifică licența o dată pe zi. Fără internet merge până la 30 de zile, apoi trece pe „doar citire” până la următoarea conectare. Consumatorii au și garanția legală de conformitate (OUG 141/2021). Vânzător: Denciuț Grigore Bogdan I.I., str. Miron Costin nr. 2A, Baia Mare, Reg. Com. F24/262/2020, CUI 42531849, telefon +40 758 078 781, email grigore.bobo.d@gmail.com. Prin plată accepți <a href="termeni/index.html">termenii</a>. <a href="retragere/index.html">Retrage-te din contract aici</a>.</p>
</div></section>`, `<section class="sec" id="pret"><div class="wrap">
  <div class="eyebrow">Preț</div>
  <h2>O singură plată. Fără abonament.</h2>
  <p class="notice"><strong>${CURAND}</strong></p>
  <p class="muted small">Vânzător: Denciuț Grigore Bogdan I.I., str. Miron Costin nr. 2A, Baia Mare, Reg. Com. F24/262/2020, CUI 42531849, telefon +40 758 078 781, email grigore.bobo.d@gmail.com. <a href="termeni/index.html">Termenii</a>. <a href="retragere/index.html">Retrage-te din contract aici</a>.</p>
</div></section>`)}

<section class="sec"><div class="wrap">
  <div class="eyebrow">Sincer</div>
  <h2>Ce nu face</h2>
  <ul>
    <li>Nu pune diagnostice, nu interpretează analize și nu recomandă o dietă în locul tău. Face calcule și pune valorile alături; hotărârea este a ta.</li>
    <li>Nu este o aplicație de telefon cu cont pentru client. Clientul primește un fișier, iar jurnalul ți-l trimite ca mesaj. Programul nu primește nimic singur.</li>
    <li>Nu are valori pentru iod și nu are toate produsele din magazin. Produsele lipsă le adaugi după etichetă. Valorile din tabele sunt medii.</li>
    <li>Nu are programări online, SMS-uri trimise singure sau plată online.</li>
    <li>Nu ține la zi aceleași date pe mai multe calculatoare. Dacă mai mulți colegi lucrează în același timp pe calculatoare diferite, nu este programul potrivit.</li>
    <li>Nu merge pe Mac sau în browser.</li>
    <li>Nu trimite singur facturile la ANAF, nu se leagă la casa de marcat și nu calculează impozite.</li>
  </ul>
  <p class="muted small">BOBO Nutriție este un produs independent al Denciuț Grigore Bogdan I.I. Nu este realizat, aprobat sau recomandat de Colegiul Dieteticienilor din România, de EFSA, de USDA sau de Max Rubner-Institut. Nu este destinat diagnosticării, tratării sau urmăririi unei boli. Șabloanele sunt modele de plecare: le verifici și le adaptezi situației tale. Unele activități din nutriție și dietetică cer autorizare (Legea 256/2015); programul nu îți dă un drept de practică.</p>
</div></section>

<section class="sec" id="surse"><div class="wrap">
  <h2>De unde vin valorile</h2>
  <ul>
    <li>USDA National Nutrient Database for Standard Reference, Release 28 (2015, domeniu public). Am modificat datele: am ales o parte din alimente, le-am dat nume românești, am scos fibrele din carbohidrați și adaosurile de vitamine și fier din produsele americane, am recalculat vitamina A și alcoolul și am luat din BLS unele fibre.</li>
    <li>Max Rubner-Institut (2025): Bundeslebensmittelschlüssel (BLS), versiunea 4.0, Karlsruhe, <a href="https://doi.org/10.25826/Data20251217-134202-0" rel="noopener">DOI 10.25826/Data20251217-134202-0</a>, licența <a href="https://creativecommons.org/licenses/by/4.0/deed.ro" rel="noopener">Creative Commons Atribuire 4.0</a>. Am modificat datele: am ales o parte din alimente, le-am dat nume românești și am luat numai energia, macronutrienții, sodiul și alcoolul.</li>
    <li>Valorile de referință: opiniile EFSA din 2010–2019 și limitele superioare publicate de EFSA.</li>
    <li>Formulele: publicațiile lor, scrise în program lângă fiecare.</li>
  </ul>
</div></section>

<section class="sec" id="intrebari"><div class="wrap faq">
  <h2>Întrebări frecvente</h2>
  <details><summary>Ce se întâmplă după cele 30 de zile de probă?</summary><p>Programul trece pe „doar citire”. Deschizi, cauți, tipărești și exporți tot ce ai scris, dar nu mai poți adăuga sau modifica. Când introduci cheia de licență, continui de unde ai rămas.</p></details>
  <details><summary>Clientul trebuie să instaleze ceva?</summary><p>Nu. Primește un fișier pe care îl deschide în telefon. Pe unele telefoane trebuie întâi salvat din WhatsApp și deschis din fișiere. Planul se vede pe orice telefon care deschide fișierul. Bifele și jurnalul nu merg pe unele telefoane; atunci clientul îți scrie ce a mâncat într-un mesaj obișnuit sau folosește foaia tipărită.</p></details>
  <details><summary>Fișierul pentru telefon este criptat?</summary><p>Nu. Cuprinde prenumele, planul și datele cabinetului, dar nu dosarul. Îl trimiți numai clientului, pe calea pe care o alegeți împreună.</p></details>
  <details><summary>Are mâncăruri românești?</summary><p>Are alimente obișnuite la noi și câteva mâncăruri gătite, cu valori medii: sarmale, ardei umpluți, musaca, mămăligă. Pentru zacuscă, ciorbă sau felul în care gătești tu faci o rețetă: pui ingredientele, iar programul calculează porția.</p></details>
  <details><summary>Dacă se strică laptopul, pierd datele?</summary><p>Nu, dacă ai o copie pe un stick sau pe un disc extern. În Setări, la Copii de siguranță, alegi folderul, iar programul pune acolo o copie completă și criptată la fiecare închidere. Pe calculatorul nou instalezi programul și deschizi copia cu parola ta.</p></details>
  <details><summary>Ce fac dacă uit parola?</summary><p>Folosești codul de recuperare pe care îl primești la început. Păstrează-l pe hârtie. Dacă le pierzi pe amândouă, nimeni nu mai poate deschide datele, nici noi.</p></details>
  <details><summary>Pot lucra pe două calculatoare?</summary><p>Licența pentru un nutriționist merge pe cel mult 3 calculatoare (9 și 15 la pachetele mai mari), dar fiecare își ține datele lui. Ca să treci pe altul, duci copia de siguranță. Nu lucra în paralel pe două calculatoare la aceiași clienți.</p></details>
  <details><summary>Suntem mai mulți în cabinet. Merge?</summary><p>Da, pe același calculator. Fiecare coleg are contul lui: administrator, nutriționist sau recepție. Drepturile împart munca în program, dar un coleg priceput la calculatoare ar putea ajunge la toate datele. Pentru mai mulți nutriționiști alegi pachetul de 3 sau de 5.</p></details>
  <details><summary>Pot aduce clienții din alt program?</summary><p>Da, din Excel salvat ca CSV: nume, contact, date de bază. Butonul este în „Clienți” → „Import din Excel (CSV)”. Planurile și măsurătorile din alte programe nu se importă.</p></details>
  <details><summary>De ce îmi arată Windows un avertisment la instalare?</summary><p>Programul este nou și nu are încă un certificat Windows plătit, așa că SmartScreen avertizează. Apeși „Mai multe informații”, apoi „Executare în orice caz”. Poți verifica fișierul descărcat după codul SHA-256 din <a href="ghid/index.html#instalare">ghid</a>.</p></details>
  <details><summary>Primesc factură?</summary><p>Plata o încasează Stripe, care îți trimite pe email documentul de plată. Pe extrasul de cont apare Stripe sau Link, nu BOBO. Noi nu emitem separat o factură și nu îți putem garanta că pe document apare CUI-ul cabinetului. Dacă ai nevoie de el pentru contabilitate, scrie-ne înainte să cumperi.</p></details>
  <details><summary>Pot primi banii înapoi?</summary><p>Da, în 14 zile de la plată, fără motiv, și dacă ai cumpărat pe cabinet. Cel mai simplu este pe pagina <a href="retragere/index.html">Retrage-te din contract aici</a>. Primești toți banii în cel mult 14 zile.</p></details>
</div></section>

<section class="sec" id="ghiduri"><div class="wrap">
  <h2>Ghiduri utile pentru nutriționiști</h2>
  <p><a href="ghiduri/anamneza-nutritionala-intrebari/index.html">Anamneza nutrițională: ce întrebi</a> · <a href="ghiduri/calcul-necesar-caloric-formule/index.html">Calculul necesarului caloric</a> · <a href="ghiduri/ce-contine-un-plan-alimentar/index.html">Ce conține un plan alimentar</a> · <a href="ghiduri/calcul-valori-nutritive-reteta/index.html">Caloriile unei rețete</a> · <a href="ghiduri/jurnal-alimentar-media-zilelor/index.html">Jurnalul alimentar</a></p>
</div></section>

${v(`<section class="sec" id="descarca"><div class="wrap">
  <h2>Încearcă-l cu un client inventat</h2>
  <p class="lead">Instalezi, scrii un client de probă, îi faci evaluarea și un plan pe o zi. Într-o jumătate de oră vezi dacă ți se potrivește.</p>
  <p class="cab-row">${descarca} <a class="btn ghost" href="ghid/index.html">Ghidul pas cu pas</a></p>
  <p class="muted small">Versiunea ${C.versiune} · ${MB} · Windows 10 sau 11, pe 64 de biți · SHA-256: <span class="cab-sha">${C.sha256}</span></p>
</div></section>`)}` });

/* ------------------------------------------------ ghidul */
out('nutritie/ghid/index.html', {
  title: 'Ghid BOBO Nutriție: instalare și folosire pas cu pas',
  description: 'Cum instalezi BOBO Nutriție, cum îți pui antetul, cum faci evaluarea, planul alimentar, fișierul pentru telefon și factura și cum faci copia de siguranță.',
  body: `${STIL}
<div class="page-head"><div class="wrap">
  <p class="crumbs"><a href="../index.html">BOBO Nutriție</a> › Ghid</p>
  <h1>De la instalare la primul plan alimentar</h1>
  <p class="lead">Prima parte îți ia vreo zece minute. Restul îl citești când ai nevoie.</p>
  <p><a href="#instalare">Instalare</a> · <a href="#pornire">Prima pornire</a> · <a href="#pregatire">Antet și servicii</a> · <a href="#lucru">Un client, pas cu pas</a> · <a href="#alimente">Alimente și rețete</a> · <a href="#telefon">Planul pe telefon</a> · <a href="#calendar">Programări</a> · <a href="#bani">Bani</a> · <a href="#colegi">Colegii</a> · <a href="#copii">Copii de siguranță</a> · <a href="#licenta">Licența</a> · <a href="#probleme">Dacă nu merge</a></p>
</div></div>
<section class="sec" id="instalare"><div class="wrap prose">
  <h2>1. Instalarea</h2>
  ${video(C.video_instalare, 'Instalarea și prima pornire', '../img/azi.jpg')}
  <ol class="cab-pasi">
    <li><b>Descarcă programul.</b> <p>${descarca}</p><p class="muted small">${v(`${C.fisier}, ${MB}. `)}Windows 10 sau 11, pe 64 de biți.</p></li>
    <li><b>Deschide fișierul descărcat.</b> Windows poate arăta o fereastră albastră: „Windows v-a protejat PC-ul”. Apare la programele noi, fără certificat plătit. Apasă <b>Mai multe informații</b>, apoi <b>Executare în orice caz</b>.</li>
    <li><b>Mergi înainte până la capăt.</b> Nu îți trebuie parolă de administrator. Dacă Windows nu are componenta WebView2, instalatorul o ia de la Microsoft, deci ai nevoie de internet.</li>
    <li><b>Pornește programul</b> din meniul Start: BOBO Nutriție.</li>
  </ol>
  ${v(`<details><summary>Vrei să verifici fișierul?</summary><p>Din meniul Start deschizi „PowerShell”, lipești rândul de mai jos și apeși Enter.</p><p><code style="overflow-wrap:anywhere">Get-FileHash "$env:USERPROFILE\\Downloads\\${C.fisier}"</code></p><p>Codul trebuie să fie acesta (literele mari sau mici nu contează):</p><p class="cab-sha">${C.sha256}</p><p>Dacă este altul, nu instala fișierul și scrie-ne.</p></details>`)}
</div></section>
<section class="sec" id="pornire"><div class="wrap prose">
  <h2>2. Prima pornire</h2>
  <ol class="cab-pasi">
    <li><b>Pornește proba.</b> Citești termenii și bifezi „Am citit și accept Termenii.” și „Sunt de acord cu citirea și trimiterea acestor coduri.” Codurile sunt ale calculatorului și țin evidența probei și a licenței. Apoi apeși „Pornește proba”. În timpul probei ai nevoie de internet doar acum. Cu licență, programul se verifică o dată pe zi când ai internet și merge până la 30 de zile fără. Nimic despre clienți nu se trimite.</li>
    <li><b>Nu ești de acord cu citirea codurilor?</b> Apeși „Nu sunt de acord: mergi mai departe doar cu citire”. Atunci programul nu trimite nimic, dar proba nu pornește și nu poți face un cabinet nou. Poți deschide o copie de siguranță, o poți citi, tipări și exporta. Dacă pe calculator există deja date, butonul se numește „Nu sunt de acord: deschide dosarele doar pentru citire”. Te poți răzgândi oricând: apeși „Vezi termenii și dă acordul”.</li>
    <li><b>Creează cabinetul.</b> Scrii numele, alegi o parolă de cel puțin 10 caractere (o propoziție scurtă e foarte bună) și culorile.</li>
    <li><b>Tipărește codul de recuperare</b> și pune-l sub cheie, nu lângă calculator. Este singura cale de a intra dacă uiți parola.</li>
  </ol>
  <p class="notice">Fă-ți mâna pe un client inventat, dar nu emite facturi de probă: o factură emisă se poate doar storna, iar o poziție din registru nu se șterge, doar se anulează. Dacă vrei să încerci tot, fă un cabinet separat: Ctrl+L, apoi „Alte opțiuni” → „Adaugă alt cabinet”.</p>
</div></section>
<section class="sec" id="pregatire"><div class="wrap prose">
  <h2>3. Antetul și serviciile</h2>
  <ol class="cab-pasi">
    <li><b>Setări → Cabinet și antet.</b> Scrie denumirea, numele tău, profesia și, dacă ai, autorizația. Pentru facturi și proforme completează și codul fiscal, adresa, localitatea și județul. Apasă „Pune sigla” și alege imaginea. La sfârșit apasă „Salvează”.</li>
    <li><b>Setări → Servicii.</b> Adaugă ce oferi, cu preț și durată: consultație, evaluare, bioimpedanță.</li>
    <li><b>Setări → Facturare și registre.</b> Dacă ai deja facturi și chitanțe, scrie numărul de la care continui. Alege și dacă ești plătitor de TVA.</li>
    <li><b>Documente → Șabloane.</b> Citește nota GDPR, consimțământul și contractul și adaptează-le. Pentru efectele lor juridice întreabă un jurist.</li>
  </ol>
  ${poza('culori', 'Setări, fila Culori', '../')}
</div></section>
<section class="sec" id="lucru"><div class="wrap prose">
  <h2>4. Un client, de la început la sfârșit</h2>
  ${video(C.video_folosire, 'Un client în BOBO Nutriție', '../img/plan.jpg')}
  <ol class="cab-pasi">
    <li><b>Client nou.</b> Dacă ai deja o listă în Excel, o aduci din „Clienți” → „Import din Excel (CSV)”. Altfel scrii numele, data nașterii și sexul (formulele au nevoie de ele), apoi bifezi alergiile și scrii ce nu mănâncă.</li>
    <li><b>Actele.</b> Din dosar, „Document nou”: nota GDPR, consimțământul și contractul se completează cu datele cabinetului și ale clientului; restul rubricilor le completezi tu. Le tipărești, clientul le semnează, tu treci data semnării.</li>
    <li><b>Evaluarea.</b> Fila „Evaluări” → „Evaluare inițială”: măsurători, analize, apoi „Necesar de energie”. Alegi formula, activitatea și cât scazi sau adaugi. Ținta se socotește singură, dar o poți scrie și tu.</li>
    <li><b>Planul.</b> Fila „Plan alimentar” → „Plan nou”. Ținta vine din evaluare. La „Mese” cauți alimentele și scrii cantitățile. „Potrivește la calorii” schimbă cantitățile zilei în aceeași proporție. „Copiază ziua” te scutește de rescris.</li>
    <li><b>Verifici.</b> Sus apar alergiile, alimentele evitate și ce depășește limitele. Dacă apeși „Continuă oricum”, programul nu mai întreabă până nu se schimbă ceva, așa că uită-te atent prima dată. „Vitamine, minerale și valori de referință” îți arată restul.</li>
    <li><b>Îl dai clientului.</b> „Tipărește” sau „Fișier pentru telefon”. „Listă de cumpărături” o poți trimite și separat.</li>
    <li><b>Ședințele.</b> „Ședință nouă”: greutatea, cum a respectat planul, ce schimbați. Greutatea ajunge singură în graficul din „Evaluări”.</li>
    <li><b>Raportul.</b> „Raport de evoluție” adună măsurătorile și obiectivele într-un document pe care îl completezi și îl tipărești.</li>
    <li><b>Pleci din cabinet?</b> Ctrl+L încuie programul. Ce ai început rămâne ca ciornă. Cu Ctrl+K cauți în tot cabinetul.</li>
  </ol>
  ${poza('necesar', 'Necesarul de energie, în evaluare', '../')}
</div></section>
<section class="sec" id="alimente"><div class="wrap prose">
  <h2>5. Alimente, rețete și modele</h2>
  <ol class="cab-pasi">
    <li><b>Aliment nou.</b> În „Alimente și rețete” apeși „Aliment nou” și scrii valorile de pe etichetă, la 100 g. Bifezi alergenii și spui dacă i-ai verificat.</li>
    <li><b>Rețetă nouă.</b> Pui ingredientele pentru toată oala și câte porții ies. Dacă ai cântarul la îndemână, scrii și greutatea după gătire: apa pierdută schimbă valorile la 100 g.</li>
    <li><b>Modele de plan.</b> Un plan bun îl păstrezi ca model și pornești de la el la alt client. Programul verifică din nou alergiile, pentru clientul nou.</li>
  </ol>
  <p class="notice">Valorile din tabele sunt medii. Alergenii sunt trecuți după felul alimentului, numai ca ajutor: la un client cu alergie citești eticheta fiecărui produs.</p>
  ${poza('reteta', 'O rețetă, cu valorile pe porție', '../')}
</div></section>
<section class="sec" id="telefon"><div class="wrap prose">
  <h2>6. Planul pe telefonul clientului</h2>
  <ol class="cab-pasi">
    <li><b>Faci fișierul.</b> Lângă plan apeși „Fișier pentru telefon” și îl salvezi.</li>
    <li><b>Îl trimiți</b> pe WhatsApp sau pe email, ca document. Pe iPhone și pe unele telefoane Android se deschide mai bine după ce este salvat în fișiere.</li>
    <li><b>Clientul</b> vede mesele, bifează cumpărăturile și scrie jurnalul. Ce scrie rămâne pe telefonul lui până apasă „Trimite nutriționistului”.</li>
    <li><b>Primești jurnalul</b> ca mesaj. În dosar, fila „Jurnal alimentar” → „Primit de pe telefon”, lipești textul și apeși „Deschide ziua”. Alimentele și cantitățile le alegi tu, ca să fie corecte.</li>
  </ol>
  <p>Planul se vede pe orice telefon care deschide fișierul. Bifele și jurnalul nu merg pe unele telefoane; atunci clientul îți scrie ce a mâncat într-un mesaj obișnuit sau folosește foaia tipărită.</p>
  <p class="notice">Fișierul nu este criptat. Trimite-l numai clientului, apoi șterge copia de pe calculator. Dacă schimbi planul, trimite fișierul nou.</p>
  ${poza('telefon', 'Planul și jurnalul pe telefon', '../')}
</div></section>
<section class="sec" id="calendar"><div class="wrap prose">
  <h2>7. Programări și registru</h2>
  <p>În „Calendar” apeși „Programare nouă” sau pe ora dorită. „Programează controalele”, lângă plan, le pune pe toate deodată. După ședință apeși „A avut loc” (în „Azi”) sau „Ședința a avut loc” (în Calendar), iar ședința ia ora, serviciul și prețul din programare. „Export pentru telefon” scoate un fișier pentru calendarul telefonului tău, numai cu inițialele clienților.</p>
  <p>Registrul de consultații este opțional. Nu am găsit un model oficial pentru nutriționiști, așa că are coloanele alese de noi. „Trece-le în registru” adună ședințele încă nescrise.</p>
</div></section>
<section class="sec" id="bani"><div class="wrap prose">
  <h2>8. Pachete, chitanțe și facturi</h2>
  <ol class="cab-pasi">
    <li><b>Pachet.</b> În dosar, fila „Plăți” → „Vinde pachet sau abonament”. Ședințele se scad singure.</li>
    <li><b>Factura.</b> În fila „Plăți” apeși „Factură”: programul propune ce nu ai facturat încă. La „Plata” alegi dacă s-a plătit acum și cum. La numerar iese și chitanța. Dacă ești plătitor de TVA, alege cota la fiecare serviciu, în Setări → Servicii; unde lipsește, programul o cere înainte să emită factura.</li>
    <li><b>Numai încasare.</b> Apeși „Încasare nouă”. La numerar poți bifa „Emite și chitanță”. Dacă faci factura mai târziu, programul te întreabă dacă banii sunt deja trecuți: apeși „Da, leag-o”.</li>
    <li><b>În rate sau cu reducere.</b> Pe factură scrii suma mai mică. Programul te întreabă ce este diferența: „Rămâne de plată” (factura următoare propune restul) sau „Este o reducere”.</li>
    <li><b>Proforma.</b> O faci cu butonul „Proformă”. Când clientul acceptă, apeși „Fă factură” în dreptul ei.</li>
    <li><b>e-Factura.</b> În „Financiar”, în dreptul facturii, apeși „e-Factura” și salvezi fișierul XML, pe care îl încarci tu în SPV. Programul nu trimite nimic la ANAF.</li>
    <li><b>Ai greșit?</b> O factură emisă nu se modifică. Administratorul apasă „Stornează”, apoi faci alta. Dacă factura greșită era plătită, apeși „Încasează” pe cea nouă și alegi „Da, mută-i”. Dacă ai dat banii înapoi, apeși „Am dat banii înapoi” lângă cea stornată. Chitanțele și proformele greșite se anulează cu „Anulează”.</li>
  </ol>
  <p class="notice">Obligațiile și termenele (e-Factura, TVA, casa de marcat) depind de forma în care lucrezi și se schimbă. Confirmă totul cu contabilul tău.</p>
</div></section>
<section class="sec" id="colegi"><div class="wrap prose">
  <h2>9. Colegii</h2>
  <p>În Setări → Echipa scrii nutriționiștii, cu programul lor și cu partea care li se cuvine. În Setări → Conturi le faci câte un cont, pe același calculator: administrator, nutriționist sau recepție. Recepția vede programările și plățile, nu evaluările și planurile. Fiecare intră cu parola lui și își alege culorile.</p>
  <p class="notice">Drepturile împart munca în program, dar un coleg priceput la calculatoare ar putea ajunge la toate datele. Dă conturi numai celor obligați la confidențialitate.</p>
</div></section>
<section class="sec" id="copii"><div class="wrap prose">
  <h2>10. Copiile de siguranță</h2>
  <ol class="cab-pasi">
    <li><b>Alege un loc în afara calculatorului.</b> Setări → Copii de siguranță → „Alege folderul”: un stick sau un disc extern. Un folder sincronizat online merge și el, dar citește întâi ce scrie acolo despre informarea clienților și contractul cu furnizorul. La fiecare închidere, programul pune acolo o copie completă și criptată.</li>
    <li><b>Ai șters ceva din greșeală?</b> Uită-te întâi în „Coș” și apasă „Refă”. Numai dacă nu este acolo: încui programul (Ctrl+L), apoi „Alte opțiuni” → „Revino la o stare anterioară”, scrii parola din ziua acelei copii și apeși „Revino aici” în dreptul uneia dintre ultimele 30 de zile de lucru. Atenție: tot cabinetul revine la acea stare, iar ce ai scris după aceea nu mai apare. Starea de acum se păstrează în aceeași listă, ca să te poți întoarce.</li>
    <li><b>Calculator nou.</b> Instalezi programul. Pe primul ecran apeși „Am deja o cheie”, bifezi cele două acorduri, scrii cheia și apeși „Activează”. Pe ecranul „Bine ai venit!” nu crea alt cabinet: apeși „Am deja o copie de siguranță”, apoi „Deschide o copie de siguranță (.bobonutritie)”, alegi fișierul de pe stick, scrii parola din ziua copiei și apeși „Restaurează”. La sfârșit compari ultimele numere de facturi și de chitanțe cu hârtiile. Dacă ești încă în probă și nu ai cheie, apeși „Pornește proba” în loc de „Am deja o cheie”.</li>
  </ol>
  <p class="notice"><b>O copie de pe același calculator nu te ajută dacă se strică discul sau se fură laptopul.</b> Pune una pe un stick chiar din prima zi.</p>
</div></section>
<section class="sec" id="licenta"><div class="wrap prose">
  <h2>11. Licența</h2>
  <p>După plată, cheia apare pe loc pe pagina de confirmare. O copiezi, o lipești în Setări → Licență și apeși „Activează”. O trimitem și pe email; poți lipi tot rândul din mesaj, programul găsește cheia în el. Descarcă și fișierul cu confirmarea comenzii.</p>
  <p>Schimbi calculatorul? Pe cel vechi apeși „Mută pe alt calculator” și locul se eliberează. Înainte de eliberare programul îți arată cheia, iar după aceea o poți copia de pe ecran. Dacă vechiul calculator s-a stricat, ne scrii și îl eliberăm noi.</p>
  ${v('<p><a class="btn gold" href="../index.html#pret">Vezi prețurile</a></p>')}
</div></section>
<section class="sec" id="probleme"><div class="wrap prose">
  <h2>12. Dacă nu merge</h2>
  <ul>
    <li><b>Antivirusul oprește instalarea.</b> Verifică întâi codul SHA-256 de la <a href="#instalare">Instalare</a>, apoi scrie-ne ce mesaj ai primit.</li>
    <li><b>„Doar citire”.</b> Proba s-a terminat, licența nu s-a mai putut verifica de 30 de zile, licența a fost anulată, ceasul calculatorului este greșit sau ai retras acordul. În Setări → Licență scrie care este cauza.</li>
    <li><b>Programul s-a închis și a cerut parola în timpul tipăririi.</b> Fereastra de tipărire a rămas deschisă mai mult decât timpul ales la „Încuiere automată”. Ce începuseși este păstrat; deschizi cabinetul și tipărești din nou.</li>
    <li><b>O eroare care se repetă.</b> Ne poți trimite fișierul <code>jurnal-erori.txt</code>. Îl găsești dacă scrii <code>%LocalAppData%\\BoboSoft\\Nutritie</code> în bara de adrese din Explorer. Cuprinde ora, comanda și felul erorii, fără date despre clienți.</li>
    <li><b>Vrei PDF, nu hârtie.</b> La imprimantă alegi „Salvare ca PDF”.</li>
    <li><b>Dezinstalare.</b> Se face din Windows. Datele cabinetului rămân pe calculator. Un client se șterge definitiv din „Coș”, înainte de dezinstalare. Dacă dai sau vinzi calculatorul, scrie-ne: îți spunem ce folder se șterge.</li>
  </ul>
  <p>Scrie-ne la <a href="mailto:grigore.bobo.d@gmail.com">grigore.bobo.d@gmail.com</a> sau pe <a href="https://wa.me/40758078781" rel="noopener">WhatsApp</a>. Te rugăm să nu trimiți date despre clienți și nici capturi în care se văd nume.</p>
</div></section>` });

/* ------------------------------------------------ termenii: versiunea curentă și arhiva ei */
const md = fs.readFileSync(path.join(ROOT, 'nutritie/TERMENI.md'), 'utf8');
if (md.includes('{{')) throw new Error('TERMENI.md: a rămas un loc necompletat');
const ver = md.match(/^Versiunea (\d+)\.(\d+)/m), arh = `v${ver[1]}-${ver[2]}`;
const corp = (nota) => `<div class="page-head"><div class="wrap"><p class="crumbs"><a href="/nutritie/">BOBO Nutriție</a> › Termeni</p></div></div><section class="sec" style="padding-top:20px"><div class="wrap prose">${nota}${markdown(md).replace(/<h1([^>]*)>(Partea[^<]*)<\/h1>/g, "<h2$1>$2</h2>")}</div></section>`;
const T = { title: 'Termeni și confidențialitate: BOBO Nutriție', description: 'Contractul de licență, termenii de vânzare, retragerea în 14 zile și confidențialitatea pentru BOBO Nutriție.' };
out('nutritie/termeni/index.html', { ...T, body: corp(`<p class="muted small"><a href="${arh}/index.html">Versiunea ${ver[1]}.${ver[2]}, pagină care nu se mai schimbă</a></p>`) });
if (!fs.existsSync(path.join(ROOT, `nutritie/termeni/${arh}/index.html`)) || process.argv.includes('--rescrie-arhiva')) out(`nutritie/termeni/${arh}/index.html`, { ...T, title: `Termeni BOBO Nutriție, versiunea ${ver[1]}.${ver[2]}`, body: corp('') });

/* ------------------------------------------------ retragerea din contract */
out('nutritie/retragere/index.html', {
  title: 'Retrage-te din contract | BOBO Nutriție',
  description: 'Retragerea din contract pentru licența BOBO Nutriție: în 14 zile de la plată, fără motiv, cu toți banii înapoi.',
  body: `${STIL}
<div class="page-head"><div class="wrap"><p class="crumbs"><a href="../index.html">BOBO Nutriție</a> › Retragere</p><h1>Retrage-te din contract aici</h1>
<p class="lead">Dacă ai cumpărat licența în ultimele 14 zile, te poți retrage fără să ne spui motivul. Primești toți banii înapoi în cel mult 14 zile. Datele cabinetului rămân la tine (<a href="../termeni/index.html">termeni</a>, pct. 8).</p></div></div>
<section class="sec"><div class="wrap prose">
<form id="retragere" class="cab-form" novalidate>
  <label for="rNume">Numele tău</label><input id="rNume" type="text" autocomplete="name" required maxlength="120">
  <label for="rEmail">Adresa de email (ideal, cea folosită la plată)</label><input id="rEmail" type="email" autocomplete="email" required maxlength="254">
  <label for="rCheie">Cheia de licență (opțional)</label><input id="rCheie" type="text" autocomplete="off" spellcheck="false" maxlength="40" placeholder="BOBO-XXXX-XXXX-XXXX-XXXX">
  <label for="rData">Data plății (opțional)</label><input id="rData" type="date">
  <label for="rMesaj">Mesaj (opțional)</label><textarea id="rMesaj" maxlength="500" rows="3"></textarea>
  <p class="muted small">Prin „Confirmă retragerea” ne declari că te retragi din contractul privind licența BOBO Nutriție. Nu scrie nimic despre clienții tăi. Datele le folosim ca să îți rezolvăm cererea și le păstrăm 3 ani, ca dovadă (<a href="../termeni/index.html">termeni</a>, pct. 16).</p>
  <button type="submit" class="btn gold" id="rTrimite">Confirmă retragerea</button><p id="rMsg" role="status" aria-live="polite"></p>
</form>
<noscript><p>Formularul are nevoie de JavaScript. Scrie-ne la grigore.bobo.d@gmail.com că te retragi din contractul BOBO Nutriție, cu numele și emailul folosit la plată.</p></noscript>
<div id="rGata" class="card" hidden tabindex="-1"></div>
<p class="muted">Poți trimite cererea și pe email la <a href="mailto:grigore.bobo.d@gmail.com">grigore.bobo.d@gmail.com</a> sau pe WhatsApp la +40 758 078 781, cu orice formulare clară.</p>
</div></section><script src="retragere.js" defer></script>` });
console.log('genereaza-nutritie: 5 pagini, termenii', arh);
