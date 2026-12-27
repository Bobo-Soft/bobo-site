// BOBO Service: generează paginile service/ (prezentare, ghid, tutoriale, termeni, retragere).
// Datele descărcării vin din config/service.json, termenii din service/TERMENI.md (copia lui legal/TERMENI.md din program), ghidul din service/GHID.md (copia lui docs/GHID.md).
// Rulare: node scripts/genereaza-service.mjs && node scripts/actualizeaza-pagini.mjs     (--proba = fără instalatorul real; --rescrie-arhiva = și termenii v1-0, numai înainte de publicare)
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, pageShell } from './lib/sablon.mjs';
import { markdown } from './lib/md.mjs';
import { srcset } from './imagini-mici.mjs';

const C = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/service.json'), 'utf8'));
if (!process.argv.includes('--proba') && (!(C.marime_octeti > 1e6) || !/^[0-9a-f]{64}$/i.test(C.sha256) || /^0+$/.test(C.sha256))) throw new Error('config/service.json: completează mărimea și codul SHA-256 ale instalatorului real');
const MB = C.marime_octeti ? (C.marime_octeti / 1048576).toFixed(1).replace('.', ',') + ' MB' : 'mărimea se completează la lansare';
const COS = 'https://bobobrowser.eu/api/licente/checkout/start?produs=reparatii&amp;pachet=';
const out = (rel, o) => { const f = path.join(ROOT, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, pageShell({ rel, ...o })); };
const poza = (n, alt, R = '', eager = false) => { if (!fs.existsSync(path.join(ROOT, `service/img/${n}.jpg`))) throw new Error(`lipsește service/img/${n}.jpg (node capturi.mjs)`); return `<a class="shot" href="${R}img/${n}.jpg"><img src="${R}img/${n}.jpg"${srcset(`service/img/${n}.jpg`, `${R}img/${n}.jpg`, 1366, eager ? 'mare' : R ? 'ghid' : 'jumatate')} width="1366" height="820" alt="${alt}"${eager ? '' : ' loading="lazy"'}></a>`; };
const STIL = `<style>
.cab-g{display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:18px}
@media(max-width:940px){.cab-duo>div{order:-1}}.cab-duo{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,430px),1fr));gap:26px;align-items:center;margin-top:34px}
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
.cab-form .btn{justify-self:start;margin-top:10px}.cab-err,#rMsg.cab-err{color:#ffb4a8}:root[data-style="vintage"] .cab-err,:root[data-style="vintage"] #rMsg.cab-err{color:#a3261a}
.cab-conf{white-space:pre-wrap;font-size:.92rem;border:1px solid var(--line);border-radius:10px;padding:14px;max-height:420px;overflow:auto}
.cab-form[hidden],#rGata[hidden]{display:none}
#rGata,.sec[id],.ghid-md h2,.ghid-md h1{scroll-margin-top:150px}
.ghid-md h2.parte{margin-top:52px;padding-top:22px;border-top:1px solid var(--line)}.ghid-md .shot{margin:16px 0 26px}.cuprins{columns:2 300px;padding-left:20px}.cuprins li{break-inside:avoid}
</style>`;
const video = (src, titlu, poster) => src ? `<figure style="margin:26px 0"><video class="cab-video" controls preload="none" playsinline aria-label="${titlu}" poster="${poster}"><source src="${src}" type="video/mp4"></video><figcaption class="muted small">${titlu}</figcaption></figure>` : '';
const descarca = `<a class="btn gold" href="${C.url}" rel="noopener">Descarcă gratuit pentru Windows</a>`;

/* ------------------------------------------------ prezentarea */
const plan = (id, titlu, lei, eur, cine, linii, ales) => `<div class="plan${ales ? ' featured' : ''}"><h3>${titlu}</h3><p class="price">${lei} lei <span class="muted small">/ ${eur} €</span></p><p class="per">${cine}</p><ul>${linii.map((x) => `<li>${x}</li>`).join('')}</ul><div class="actions"><a class="btn ${ales ? 'gold' : 'ghost'}" href="${COS}${id}" rel="nofollow">Cumpără: ${lei} lei</a></div></div>`;
const RAND = 'Lucrați deodată, fiecare de la calculatorul lui, prin rețeaua din service';
let par = 0; const duo = (titlu, text, n, alt) => { const t = `<div><h3>${titlu}</h3>${text}</div>`, p = poza(n, alt); return `  <div class="cab-duo">${par++ % 2 ? p + t : t + p}</div>`; };
out('service/index.html', {
  title: 'Program service reparații și fișe GSM | BOBO Service',
  description: 'Program pentru service de telefoane, laptopuri, electrocasnice, scule, biciclete: fișe de service, devize, piese, garanții. 299 lei o dată. 30 de zile gratuit.',
  body: `${STIL}
<div class="page-head"><div class="wrap">
  <div class="eyebrow">BOBO Service · program pentru service-uri de reparații · Windows 10 și 11</div>
  <h1>Programul pentru service-ul tău de reparații: fișa, devizul, piesele și garanția.</h1>
  <p class="lead">Primești aparatul pe un singur ecran, tipărești bonul și eticheta, ceri acordul pentru preț și vezi seara ce a rămas de făcut. Datele stau criptate pe calculatorul tău. Plătești o singură dată, fără abonament.</p>
  <p class="cab-row">${descarca} <a class="btn ghost" href="#pret">299 lei, o singură dată</a></p>
  <p class="price-line">30 de zile gratuit, cu toate funcțiile · fără card, fără cont, fără email · ${MB}</p>
  <p><a href="ghid/index.html">Cum se instalează și cum se folosește</a> · <a href="#sincer">Ce nu face</a></p>
  ${poza('azi', 'BOBO Service: ecranul Azi, cu aparatele întârziate, devizele fără răspuns și aparatele gata', '', true)}
  <p class="muted small">Numele, telefoanele și datele din imagini sunt inventate.</p>
</div></div>

<section class="sec" id="pentru"><div class="wrap">
  <div class="eyebrow">Pentru cine</div>
  <h2>Pentru service-ul mic, de la un om la cinci</h2>
  <div class="cab-g" style="margin-top:20px">
    <div class="card"><h3>Service GSM și IT</h3><p>Telefoane, tablete, laptopuri, calculatoare, console, imprimante. Scrii sau scanezi IMEI-ul, notezi codul de deblocare și tipărești fișa de service.</p></div>
    <div class="card"><h3>Electrocasnice și centrale</h3><p>Lucrezi și la domiciliu: adresa, programarea și raportul de intervenție sunt pe fișă. Pentru centrale ții data verificării și autorizația. Formularele ISCIR nu sunt în program.</p></div>
    <div class="card"><h3>Scule, biciclete, trotinete</h3><p>Peste 70 de feluri de aparate, fiecare cu mărci, defecte, accesorii și lucrări propuse. Le schimbi și adaugi ce repari tu.</p></div>
  </div>
</div></section>

<section class="sec" id="functii"><div class="wrap">
  <div class="eyebrow">Ce face</div>
  <h2>De la primirea aparatului la garanție</h2>
${[
  duo('Primești aparatul pe un singur ecran', '<p>Scrii telefonul clientului. Dacă a mai fost la tine, îl alegi, cu tot cu aparatele lui. Treci defectul, accesoriile, prețul și termenul. Ce este mai rar stă închis: schița cu zgârieturi, ce merge la primire, contul blocat, contactul cu lichid.</p><p>Repari pe loc? Primirea, lucrarea, plata și predarea se fac pe același ecran.</p>', 'primire', 'Primirea unui telefon: clientul, aparatul, defectul, prețul și codul de deblocare'),
  duo('Bonul iese cu exemplarul clientului și cu al tău', '<p>Alegi A4, A5, două A5 pe o foaie sau rolă de 80 ori 58 mm. Pe bon scriu defectul, starea, accesoriile, prețul acceptat, taxele și condițiile tale. Clientul semnează pe ecran sau pe hârtie.</p><p>Codul de deblocare nu se tipărește pe niciun act și se șterge din fișă la predare.</p>', 'bon', 'Bon de primire în service, două exemplare pe o foaie A4'),
  duo('Eticheta de pe aparat deschide fișa', '<p>Lipești eticheta, iar în atelier o scanezi cu un cititor de coduri obișnuit, cu USB. Merg etichete de 40 × 30 mm, 50 × 30 mm, rolă de 62 mm sau mărimea ta. Pe ea nu apar telefonul clientului și codul de deblocare.</p>', 'eticheta', 'Etichetă pentru aparat, cu numărul fișei, codul de bare și raftul'),
  duo('Știi unde este fiecare aparat', '<p>Cauți după numărul fișei, nume, telefon, model, IMEI sau serie. Vezi dintr-o apăsare ce este întârziat, ce așteaptă acordul, ce așteaptă piese, ce este gata și ce nu a fost ridicat.</p>', 'fise', 'Lista fișelor de service, cu starea, termenul și restul de plată'),
  duo('Sau le muți pe un tablou', '<p>Fiecare stare are coloana ei. Tragi fișa dintr-o coloană în alta. Stările le poți redenumi și poți adăuga altele.</p>', 'tablou', 'Tabloul fișelor: primit, în constatare, așteaptă acordul, așteaptă piese, în lucru'),
  duo('Deviz cu mai multe variante', '<p>Pui, de exemplu, o variantă cu piesă originală și una cu piesă compatibilă. După răspuns, devizul nu se mai schimbă. Pentru alt preț faci alt deviz.</p><p>Dacă totalul trece de prețul acceptat în scris, programul te avertizează să ceri alt acord.</p>', 'deviz', 'Deviz cu două variante de reparație și răspunsul clientului'),
  duo('Mesajul este gata scris. Pe trimite apeși tu', '<p>Programul alege textul după starea fișei: am primit, deviz, așteptăm piesa, gata, neridicat. Îl deschizi în WhatsApp sau în email. Pentru SMS scanezi un cod cu telefonul tău și mesajul apare scris acolo.</p><p>La deviz, clientul primește câte un link pentru fiecare răspuns. Apasă și îți trimite pe WhatsApp „ACCEPT” sau „REFUZ”. Răspunsul îl notezi tu pe deviz.</p>', 'mesaj', 'Mesajul pentru client, cu prețurile și linkurile de răspuns'),
  duo('În atelier: constatare, piese, manoperă', '<p>Scrii ce ai găsit și adaugi piesele și lucrările din listă sau cu cititorul. Piesa rămâne rezervată pentru fișă și iese din stoc când o bifezi ca montată. La verificarea finală vezi, lângă fiecare punct, cum era la primire.</p>', 'lucru', 'Fila de lucru: constatarea, riscurile spuse clientului, piesele și lucrările'),
  duo('Poze făcute cu telefonul, direct în fișă', '<p>Scanezi codul de pe ecran și faci pozele. Ajung în fișă prin Wi-Fi-ul din service, fără să instalezi ceva pe telefon. Drumul prin Wi-Fi nu este criptat, deci folosește o rețea cu parolă, nu pe cea a clienților. În program, pozele stau criptate.</p>', 'telefon', 'Codul pentru poze cu telefonul'),
  duo('Predare fără „parcă mai era ceva”', '<p>Scrii cine ridică aparatul, ce accesorii dai înapoi, ce faci cu piesele vechi și cât mai este de plată. Dacă ceva nu este bifat, programul te întreabă înainte.</p>', 'predare', 'Predarea aparatului: cine îl ridică, plata, garanția și semnătura'),
  duo('Garanție pe fiecare piesă și lucrare', '<p>Durata o alegi tu. Certificatul iese cu data până la care ține fiecare. Când aparatul se întoarce, deschizi o fișă nouă legată de prima, cu termen de cel mult 15 zile și fără plată (OG 21/1992, art. 13 și 17). Dacă nu este caz de garanție, scrii motivul și tipărești răspunsul.</p>', 'garantie', 'Certificat de garanție cu termen pentru lucrare și pentru piesă'),
  duo('Piese, stoc și furnizori', '<p>Vezi ce este liber, ce este rezervat și ce este pe drum. Ții raftul, codul de bare, calitatea piesei și stocul minim. Marfa intră prin recepție. Factura furnizorului, în fișier XML de e-Factura, se poate citi direct.</p>', 'piese', 'Lista pieselor: liber, rezervat, comandat, preț de achiziție și de vânzare'),
  duo('Lista de comandat se face singură', '<p>Adună piesele cerute pe fișe și pe cele scăzute sub minim, pe furnizori. După ce treci marfa primită, vezi pe „Azi” ce fișe așteptau piesa.</p>', 'comandat', 'Piese de comandat, cu fișa care le cere'),
  duo('Vânzări și aparate la mâna a doua', '<p>Vinzi huse, încărcătoare și piese, cu notă de vânzare, garanție, retur și schimb. La un telefon cumpărat de la cineva ții prețul, costurile, borderoul de achiziție și confirmarea că i-ai șters datele. Registrul pentru marjă îl verifici cu contabilul.</p>', 'vanzari', 'Aparate la mâna a doua: prețul de cumpărare, prețul de vânzare și câștigul'),
  duo('Aparate de împrumut și contracte', '<p>Știi la cine este telefonul de împrumut, până când și ce garanție în bani ai luat. La firme ții contracte de întreținere: programul îți arată când urmează vizita și ce este de facturat.</p>', 'imprumut', 'Aparatele de împrumut aflate la clienți, cu termenul de întoarcere'),
  duo('Programări la service și la domiciliu', '<p>Vizitele au ora, adresa și colegul care merge. Din programare faci direct fișa. Tipărești foaia zilei sau scoți un fișier pentru calendarul telefonului, numai cu inițialele clienților.</p>', 'calendar', 'Calendarul săptămânii, cu vizite la domiciliu și clienți programați'),
  duo('Banii, seara', '<p>Treci avansuri, încasări și cheltuieli. Faci chitanțe, proforme și facturi. La casa zilei compari ce ai numărat cu ce trebuia să fie. Fișierul e-Factura (XML) îl încarci tu în SPV sau îl dai contabilului.</p>', 'casa', 'Casa zilei: intrări, ieșiri și cât trebuie să fie în numerar'),
  duo('Ce ai câștigat pe fiecare fișă', '<p>Vezi venitul, costul pieselor și ce rămâne, pe fișe, pe colegi și pe modele. Tot aici sunt comisioanele, durata reparațiilor, revenirile în garanție, stocul și aparatele neridicate. Fiecare tabel iese pe hârtie sau pentru Excel.</p>', 'rapoarte', 'Raport cu banii pe fișe și pe colegi'),
  duo('Fiecare coleg vede ce îi trebuie', '<p>Sunt patru roluri: administrator, responsabil, recepție și tehnician. Tehnicianul nu vede încasările și câștigul. Recepția încasează, dar nu vede costurile. În istoric rămâne scris cine a făcut fiecare lucru.</p>', 'tehnician', 'Ecranul Azi pentru tehnician: aparatele lui și cele nealocate'),
  duo('Ghișeul și atelierul, deodată', '<p>Datele stau pe un calculator principal. Celelalte se leagă de el prin rețeaua din service, criptat, fără server pe internet. Cel principal trebuie să rămână pornit, cu programul deschis. Dacă îl închizi, se opresc și celelalte.</p>', 'calculatoare', 'Setarea pentru lucrul pe mai multe calculatoare'),
  duo('Aduci ce ai deja în Excel', '<p>Clienți, aparate, piese, tarife și fișe vechi, din .xlsx sau CSV. Înainte să se scrie ceva, vezi fiecare rând și alegi ce este în fiecare coloană. Fișele încă deschise le treci de mână.</p>', 'import', 'Importul din Excel: clienți, aparate, piese, tarife, fișe vechi'),
  duo('Arată cum vrei tu', '<p>Pornește în mov și auriu, culorile BOBO. Alegi din 8 teme sau pui culorile tale, mărimea scrisului și fontul. Fiecare cont își alege culorile lui.</p>', 'culori', 'Culorile programului: teme gata făcute și culori alese de tine'),
].join('\n')}
  <h3 style="margin-top:44px">Și încă</h3>
  <ul>
    <li>aparate neridicate: numărul de zile, trei reamintiri și înștiințarea scrisă; aparatul rămâne al clientului, iar programul îți arată pașii din Codul civil, art. 1868</li>
    <li>taxă de constatare și taxă de depozitare, cerute numai dacă erau pe bonul de primire</li>
    <li>avertizare că aparatul a mai fost la tine și că este încă în garanție</li>
    <li>lucrări trimise la alt service, cu termen și cost</li>
    <li>decontul reparațiilor în garanția producătorului, ca listă pe luni și mărci</li>
    <li>piese stricate trimise înapoi la furnizor și inventar</li>
    <li>lucrări tip: piesele și manopera unei reparații dese, puse dintr-o apăsare</li>
    <li>listă de tarife de afișat și schimbarea prețurilor cu un procent</li>
    <li>formularul european de informații privind repararea, voluntar</li>
    <li>șabloane de adaptat: condiții de service, împuternicire, contract cu o firmă, răspuns la reclamație</li>
    <li>actele ies pe hârtie, în PDF din fereastra de tipărire sau în Word</li>
    <li>export complet al datelor, oricând, și ștergerea datelor unui client la cererea lui</li>
  </ul>
</div></section>

<section class="sec" id="sincer"><div class="wrap">
  <div class="eyebrow">Citește înainte să cumperi</div>
  <h2>Ce nu face</h2>
  <ul>
    <li><strong>Nu este casă de marcat</strong> și nu se leagă la una. Dacă ai obligația de bon fiscal, îl dai din casa ta și îi poți scrie numărul în program. Nu face plăți cu cardul.</li>
    <li><strong>Nu trimite facturi în SPV.</strong> Face fișierul XML, iar tu îl încarci.</li>
    <li><strong>Nu trimite singur SMS, WhatsApp sau email.</strong> Pregătește mesajul, tu îl trimiți. Nu știe dacă a ajuns și nu citește răspunsurile.</li>
    <li><strong>Nu are pagină online unde clientul își urmărește reparația.</strong> Pe bon este un cod QR prin care clientul te întreabă pe WhatsApp de stadiul fișei. Îi răspunzi tu.</li>
    <li><strong>Merge numai pe Windows.</strong> Nu are aplicație de telefon și nu se deschide în browser. Cu telefonul faci numai poze.</li>
    <li><strong>Nu are formulare ISCIR.</strong> Pentru centrale ține numai datele aparatului, verificarea și autorizația.</li>
    <li>Nu leagă service-uri din locuri diferite. Calculatoarele trebuie să fie în aceeași rețea locală.</li>
    <li>Nu știe dacă un telefon este furat sau blocat. Verifică numai dacă IMEI-ul este scris corect.</li>
    <li>Nu primește programări online, nu face AWB la curier și nu ia datele firmelor de la ANAF.</li>
    <li>Nu înlocuiește contabilul sau juristul. Condițiile și actele sunt modele de plecare, pe care le citești și le adaptezi.</li>
    <li>Semnătura pe ecran este o imagine, nu o semnătură electronică calificată.</li>
  </ul>
  <p class="muted small">Dacă ai nevoie de unul dintre lucrurile acestea în fiecare zi, probabil ți se potrivește alt program. BOBO Service este un produs independent al Denciuț Grigore Bogdan I.I. Nu este realizat, aprobat sau recomandat de ANPC, de ANAF, de Comisia Europeană sau de producătorii aparatelor.</p>
</div></section>

<section class="sec" id="date"><div class="wrap">
  <div class="eyebrow">Confidențialitate</div>
  <h2>Datele clienților tăi nu trec prin serverele noastre</h2>
  <div class="cab-g" style="margin-top:20px">
    <div class="card"><h3>Totul stă la tine</h3><p>Clienții, fișele, pozele și banii se păstrează pe calculatorul principal. Nu avem acces la ele. De acolo iese numai ce tipărești, exporți sau trimiți tu. Când există internet, programul verifică licența o dată pe zi și trimite numai cheia, versiunea și codurile calculatorului. Mai întreabă GitHub dacă există o versiune nouă (<a href="termeni/index.html">termeni</a>, pct. 15).</p></div>
    <div class="card"><h3>Criptat, cu parola ta</h3><p>Datele și pozele sunt criptate (AES-256). Încui programul cu Ctrl+L. Dacă uiți, se încuie singur după 10 minute sau după cât alegi tu. Primești și un cod de recuperare, de ținut pe hârtie.</p></div>
    <div class="card"><h3>Nu îți blocăm fișele</h3><p>Dacă nu cumperi după probă, poți în continuare să deschizi, să cauți, să tipărești și să exporți tot ce ai scris. Se opresc numai adăugarea și modificarea.</p></div>
  </div>
</div></section>

<section class="sec" id="pret"><div class="wrap">
  <div class="eyebrow">Preț</div>
  <h2>O singură plată. Fără abonament.</h2>
  <p class="lead">Încerci 30 de zile gratuit, cu toate funcțiile. Dacă îți place, plătești o dată și folosești versiunea cumpărată fără limită de timp. Numărul de fișe și de clienți nu este limitat de licență.</p>
  <div class="cab-pret">
    ${plan('1', 'Un utilizator', 299, 59, 'licență pe viață, cel mult 3 calculatoare', ['Toate funcțiile', 'Conturile de recepție nu se numără', 'Toate actualizările versiunii 1'], true)}
    ${plan('3', '3 utilizatori', 699, 139, 'licență pe viață, cel mult 9 calculatoare', [RAND, '233 lei de utilizator', 'Conturile de recepție nu se numără', 'Toate actualizările versiunii 1'])}
    ${plan('5', '5 utilizatori', 999, 199, 'licență pe viață, cel mult 15 calculatoare', [RAND, 'Sub 200 lei de utilizator', 'Conturile de recepție nu se numără', 'Toate actualizările versiunii 1'])}
    ${plan('duo', 'Service + Transcriere', 399, 79, '1 utilizator, cel mult 3 calculatoare, aceleași pentru ambele programe', ['BOBO Service, pe viață', '<a href="../transcriere/index.html">BOBO Transcriere</a>, pe viață: scrie textul din înregistrări, pe calculatorul tău', 'Retragerea în 14 zile privește pachetul întreg'])}
  </div>
  <p style="margin-top:22px"><strong>Cine este „utilizator”?</strong> Cel care lucrează cu fișele de service, devizele și documentele: tu și tehnicienii tăi. Colegul de la ghișeu, cu cont de recepție, nu se numără. <strong>Calculatoarele</strong> se numără toate, cu tot cu cel principal.</p>
  <p><strong>„Pe viață”</strong> înseamnă că folosești versiunea 1 și actualizările ei fără limită de timp. O versiune 2, dacă apare, poate avea alt preț. Versiunea 1 merge mai departe.</p>
  <p class="guarantee" style="margin-top:22px"><strong>Ai 14 zile în care te poți retrage și primești toți banii înapoi, fără să spui motivul.</strong> Prețurile sunt cu TVA inclus: în lei dacă plătești din România, în euro din alte țări. Plata se face prin Stripe; pe pagina de plată vezi prețul final înainte să plătești. Cheia apare imediat după plată și o trimitem și pe email. Actualizări gratuite, inclusiv de securitate, cel puțin până la 31 decembrie 2029.</p>
  <p class="muted small">Licența se verifică pe internet cel puțin o dată la 30 de zile; altfel programul trece pe „doar citire” până la următoarea conectare. Consumatorii au și garanția legală de conformitate (OUG 141/2021). Vânzător: Denciuț Grigore Bogdan I.I., str. Miron Costin nr. 2A, Baia Mare, Reg. Com. F24/262/2020, CUI 42531849, telefon +40 758 078 781, email grigore.bobo.d@gmail.com. Documentul de plată îl primești pe email de la Stripe (Link). Noi nu emitem factură, iar CUI-ul firmei tale poate să nu apară pe document. Prin plată accepți <a href="termeni/index.html">termenii</a>. <a href="retragere/index.html">Retrage-te din contract aici</a>.</p>
</div></section>

<section class="sec" id="surse"><div class="wrap">
  <h2>Pe ce ne-am bazat</h2>
  <ul>
    <li>OG 21/1992: prețul scris dinainte, taxele anunțate, acordul scris la creșterea prețului, 15 zile la garanție.</li>
    <li>Codul civil, art. 1868, pentru aparatele neridicate, și OUG 140/2021, pentru aparatele vândute.</li>
    <li>OUG 34/2014, pentru lucrările la domiciliu, și Legea 70/2015, pentru plățile în numerar.</li>
    <li>Directiva (UE) 2024/1799, pentru formularul european de reparare. Este voluntar.</li>
  </ul>
  <p class="muted small">Am citit articolele folosite la 25 decembrie 2026, pe <a href="https://eur-lex.europa.eu" rel="noopener">eur-lex.europa.eu</a> și <a href="https://legislatie.just.ro" rel="noopener">legislatie.just.ro</a>. La Codul civil am citit forma afișată acolo, din 2016. Nu am găsit o durată minimă în lege pentru garanția unei reparații plătite, așa că durata o alegi tu. Programul nu a fost verificat de un jurist. Legea se schimbă: verifici textul în vigoare înainte să te bazezi pe el.</p>
</div></section>

<section class="sec" id="intrebari"><div class="wrap faq">
  <h2>Întrebări frecvente</h2>
  <details><summary>Este bun ca program de fișe pentru un service GSM?</summary><p>Da. Pe fișa de service treci IMEI-ul, codul de deblocare ca PIN sau desen, contul activ, contactul cu lichid, ce merge la primire, schița cu zgârieturi și pozele. Tipărești bonul de primire, eticheta, devizul, procesul-verbal și certificatul de garanție.</p></details>
  <details><summary>Merge și pentru laptopuri, electrocasnice, scule sau biciclete?</summary><p>Da. La început alegi ce repari, iar tipurile acelea apar primele. Pentru fiecare ai mărci, defecte și liste de verificare propuse, pe care le schimbi.</p></details>
  <details><summary>Clientul poate vedea pe internet stadiul reparației?</summary><p>Nu. Programul nu are server și nici pagină de urmărire. Clientul scanează codul de pe bon și îți scrie pe WhatsApp, iar tu îi răspunzi cu mesajul pregătit de program.</p></details>
  <details><summary>Trimite SMS când aparatul este gata?</summary><p>Nu singur. Scrie mesajul, iar tu îl trimiți din WhatsApp, din email sau ca SMS de pe telefonul tău. De aceea nu plătești SMS-uri prin noi.</p></details>
  <details><summary>Pot emite facturi și e-Factura?</summary><p>Faci facturi, proforme și chitanțe. Pentru e-Factura, programul scrie fișierul XML, iar tu îl încarci în SPV sau îl dai contabilului. Dacă facturezi în alt program, poți folosi BOBO Service numai pentru fișe, stoc și garanții.</p></details>
  <details><summary>Îmi trebuie casă de marcat?</summary><p>Programul nu ține loc de ea. Întreabă-ți contabilul ce obligații ai. Dacă ai casă de marcat, dai bonul din ea și îi scrii numărul lângă încasare.</p></details>
  <details><summary>Pot lucra pe două calculatoare deodată?</summary><p>Da. Unul este principal și ține datele, iar celelalte se leagă de el prin rețeaua din service. Licența de un utilizator cuprinde cel mult 3 calculatoare, cu tot cu cel principal. Dacă cel principal se oprește, celelalte așteaptă până pornește.</p></details>
  <details><summary>Merge fără internet?</summary><p>Da, cel mult 30 de zile la rând. Ai nevoie de internet la activare și apoi măcar o dată la 30 de zile, pentru licență.</p></details>
  <details><summary>Codul de deblocare al clientului este în siguranță?</summary><p>Stă criptat, ascuns pe ecran, nu se tipărește și se șterge din fișă la predare. Fiecare deschidere a lui rămâne în jurnal. Poate rămâne în copiile de siguranță făcute înainte de predare.</p></details>
  <details><summary>Ce fac cu un aparat pe care nu îl ridică nimeni?</summary><p>Aparatul rămâne al clientului. Programul numără zilele, pregătește reamintirile și înștiințarea scrisă și îți arată pașii din Codul civil, art. 1868. Înainte să vinzi un aparat neridicat, întreabă un avocat.</p></details>
  <details><summary>Ce garanție trebuie să dau la reparație?</summary><p>Certificatul de garanție se dă, dar o durată minimă pentru reparații nu am găsit în textele citite. Durata o alegi tu, pe fiecare piesă și lucrare.</p></details>
  <details><summary>Ce se întâmplă după cele 30 de zile de probă?</summary><p>Programul trece pe „doar citire”. Deschizi, cauți, tipărești și exporți tot ce ai scris, dar nu mai poți adăuga sau modifica. Când introduci cheia de licență, continui de unde ai rămas.</p></details>
  <details><summary>Dacă se strică laptopul, pierd fișele?</summary><p>Nu, dacă ai o copie în altă parte. Alegi un stick sau un disc extern, iar programul pune acolo o copie completă și criptată la fiecare închidere. Ce ai lucrat după ultima copie se pierde.</p></details>
  <details><summary>Ce fac dacă uit parola?</summary><p>Folosești codul de recuperare primit la început. Dacă le pierzi pe amândouă, nimeni nu mai poate deschide datele, nici noi. Colegilor le pune administratorul altă parolă.</p></details>
  <details><summary>Ce se întâmplă dacă opriți serverul de licențe?</summary><p>Publicăm înainte o versiune care merge fără el. Scrie și în <a href="termeni/index.html">termeni</a>, la pct. 4.</p></details>
  <details><summary>De ce îmi arată Windows un avertisment la instalare?</summary><p>Programul este nou și nu are încă un certificat Windows plătit, așa că SmartScreen avertizează. Apeși „Mai multe informații”, apoi „Executare în orice caz”. Poți verifica fișierul descărcat după codul SHA-256 din <a href="ghid/index.html#instalare">ghid</a>.</p></details>
  <details><summary>Primesc factură pentru program?</summary><p>Nu de la noi. Plata o încasează Stripe, prin Link, și tot de acolo primești pe email documentul de plată. CUI-ul firmei tale poate să nu apară pe el. Dacă îți trebuie neapărat factură cu CUI, întreabă-ți contabilul înainte să cumperi dacă îi ajunge un astfel de document.</p></details>
  <details><summary>Pot primi banii înapoi?</summary><p>Da, în 14 zile de la plată, fără motiv, și dacă ai cumpărat pe firmă. Cel mai simplu este pe pagina <a href="retragere/index.html">Retrage-te din contract aici</a>. Primești toți banii în cel mult 14 zile.</p></details>
  <p class="muted small">Ghiduri gratuite, cu modele de text: <a href="ghiduri/fisa-de-service-model/index.html">fișa de service</a>, <a href="ghiduri/deviz-reparatie-acord-client/index.html">devizul</a>, <a href="ghiduri/garantie-reparatie-service/index.html">garanția la reparații</a>, <a href="ghiduri/aparate-neridicate-service/index.html">aparatele neridicate</a>. <a href="ghiduri/index.html">Toate ghidurile</a>.</p>
</div></section>

<section class="sec" id="descarca"><div class="wrap">
  <h2>Încearcă-l cu următorii zece clienți</h2>
  <p class="lead">Instalezi, alegi ce repari și primești primul aparat. Tipărește bonul și eticheta pe imprimantele tale. Așa vezi dacă ți se potrivește.</p>
  <p class="cab-row">${descarca} <a class="btn ghost" href="ghid/index.html">Ghidul pas cu pas</a> <a class="btn ghost" href="tutoriale/index.html">Tutoriale scurte</a></p>
  <p class="muted small">Versiunea ${C.versiune} · ${MB} · Windows 10 sau 11, pe 64 de biți · SHA-256: <span class="cab-sha">${C.sha256}</span></p>
</div></section>` });

/* ------------------------------------------------ ghidul: instalarea + ghidul din program, cu imagini */
const SUB = { 'a1-primesti-un-aparat': ['primire', 'Primirea unui aparat'], 'a2-gasesti-o-fisa': ['fise', 'Lista fișelor'], 'a3-devizul-si-acordul-clientului': ['deviz', 'Un deviz cu două variante'], 'a4-anunti-clientul': ['mesaj', 'Mesajul pregătit'], 'a5-predai-aparatul': ['predare', 'Predarea'], 'a8-dai-un-aparat-de-imprumut': ['imprumut', 'Aparatele de împrumut'], 'a9-programari': ['calendar', 'Programările'], 'b1-lucrezi-la-o-fisa': ['lucru', 'Fila de lucru'], 'c1-piese-si-stoc': ['piese', 'Piesele și stocul'], 'c5-aduci-datele-vechi-din-excel': ['import', 'Importul'], 'd1-seara': ['casa', 'Casa zilei'], 'd6-mai-multe-calculatoare': ['calculatoare', 'Lucrul în rețea'], 'd7-pozele-cu-telefonul': ['telefon', 'Codul pentru telefon'], 'd7-poze-cu-telefonul': ['telefon', 'Codul pentru telefon'] };
const cuprins = [];
const ghid = markdown(fs.readFileSync(path.join(ROOT, 'service/GHID.md'), 'utf8').replace(/^# .*\n/, '')).split(/(?=<h[12] )/).map((b) => {
  const m = b.match(/^<h([12]) id="([^"]+)">(.*?)<\/h\1>/); if (!m) return b;
  cuprins.push([m[1], m[2], m[3]]); if (m[1] === '1') b = b.replace(/^<h1 (.*?)<\/h1>/, '<h2 class="parte" $1</h2>'); else b = b.replace(/^<h2 (.*?)<\/h2>/, '<h3 $1</h3>');
  return SUB[m[2]] ? b + poza(...SUB[m[2]], '../') : b;
}).join('');
out('service/ghid/index.html', {
  title: 'Ghid BOBO Service: instalare și folosire pas cu pas',
  description: 'Cum instalezi BOBO Service și cum lucrezi cu el: primirea aparatului, fișa de service, devizul, piesele, predarea, garanția, rețeaua și copia de siguranță.',
  body: `${STIL}
<div class="page-head"><div class="wrap">
  <p class="crumbs"><a href="../index.html">BOBO Service</a> › Ghid</p>
  <h1>De la instalare la prima fișă de service</h1>
  <p class="lead">Începi cu instalarea și prima pornire. Restul îl citești când ai nevoie. Același ghid este și în program.</p>
  <ul class="cuprins"><li><a href="#instalare">Instalarea</a></li>${cuprins.map(([n, id, t]) => `<li><a href="#${id}">${n === '1' ? `<b>${t}</b>` : t}</a></li>`).join('')}<li><a href="#ajutor">Ne scrii</a></li></ul>
</div></div>
<section class="sec" id="instalare"><div class="wrap prose">
  <h2>Instalarea</h2>
  ${video(C.filme?.instalare && '../' + C.filme.instalare, 'Instalarea și prima pornire', '../img/azi.jpg')}
  <ol class="cab-pasi">
    <li><b>Descarcă programul.</b> <p>${descarca}</p><p class="muted small">${C.fisier}, ${MB}. Windows 10 sau 11, pe 64 de biți.</p></li>
    <li><b>Deschide fișierul descărcat.</b> Windows poate arăta o fereastră albastră: „Windows v-a protejat PC-ul”. Apare la programele noi, fără certificat plătit. Apasă <b>Mai multe informații</b>, apoi <b>Executare în orice caz</b>.</li>
    <li><b>Mergi înainte până la capăt.</b> Nu îți trebuie parolă de administrator. Dacă Windows nu are componenta WebView2, instalatorul o ia de la Microsoft, deci ai nevoie de internet.</li>
    <li><b>Pornește programul</b> din meniul Start: BOBO Service. Pe primul ecran citești termenii și bifezi „Am citit și accept Termenii.” și „Sunt de acord cu citirea și trimiterea acestor coduri.” Codurile sunt ale calculatorului și țin evidența probei și a licenței. Apoi apeși „Pornește proba”.</li>
    <li><b>Nu ești de acord cu citirea codurilor?</b> Apeși „Nu sunt de acord: mergi mai departe doar cu citire”. Atunci programul nu trimite nimic, dar proba nu pornește și nu poți adăuga nimic. Poți deschide o copie de siguranță, o poți citi, tipări și exporta. Dacă pe calculator există deja date, butonul se numește „Nu sunt de acord: deschide datele doar pentru citire”. Te poți răzgândi oricând: apeși „Vezi termenii și dă acordul”.</li>
  </ol>
  <details><summary>Vrei să verifici fișierul?</summary><p>Din meniul Start deschizi „PowerShell”, lipești rândul de mai jos și apeși Enter.</p><p><code style="overflow-wrap:anywhere">Get-FileHash "$env:USERPROFILE\\Downloads\\${C.fisier}"</code></p><p>Codul trebuie să fie acesta (literele mari sau mici nu contează):</p><p class="cab-sha">${C.sha256}</p><p>Dacă este altul, nu instala fișierul și scrie-ne.</p></details>
</div></section>
<section class="sec" id="folosire"><div class="wrap prose ghid-md">${ghid}</div></section>
<section class="sec" id="ajutor"><div class="wrap prose">
  <h2>Ne scrii</h2>
  <p>La <a href="mailto:grigore.bobo.d@gmail.com">grigore.bobo.d@gmail.com</a> sau pe <a href="https://wa.me/40758078781" rel="noopener">WhatsApp</a>. Te rugăm să nu trimiți date despre clienți sau colegi și nici capturi în care se văd nume.</p>
  <p><a class="btn gold" href="../index.html#pret">Vezi prețurile</a></p>
</div></section>` });

/* ------------------------------------------------ tutoriale: text acum; filmul apare singur când este trecut în config/service.json → filme */
const TUT = [
  ['primire', 'Primești un telefon la ghișeu', 'primire', ['Apeși „Primește un aparat” sau F2.', 'Scrii telefonul clientului și apeși Enter. Dacă este nou, îi scrii numele.', 'Alegi felul aparatului, marca și modelul. IMEI-ul îl scrii sau îl scanezi.', 'Scrii defectul cu vorbele clientului și ce lasă lângă aparat.', 'Treci suma până la care repari fără să mai întrebi și termenul.', 'Clientul semnează, apoi salvezi și tipărești bonul și eticheta.']],
  ['deviz', 'Faci un deviz și ceri acordul', 'deviz', ['În fișă, la „Deviz”, apeși „Deviz nou”.', 'Pui piesele și manopera. Pentru altă variantă, apeși „Încă o variantă”.', 'Salvezi și apeși „Trimite devizul”. Citești mesajul și îl deschizi în WhatsApp.', 'Clientul apasă pe un link și îți trimite răspunsul.', 'Apeși „Notează răspunsul” și alegi varianta. Piesele și lucrările trec pe fișă.']],
  ['atelier', 'Repari și închizi fișa', 'lucru', ['Scanezi eticheta de pe aparat. Se deschide fișa.', 'La „Lucru” scrii ce ai găsit și ce ai lucrat.', 'Bifezi piesele montate. Atunci ies din stoc.', 'Apeși „Fă verificarea finală” și răspunzi la fiecare punct.', 'Alegi rezultatul. Fișa trece la „Gata de ridicat”.']],
  ['predare', 'Predai aparatul și dai garanția', 'predare', ['Deschizi fișa la „Predare”.', 'Alegi cine ridică aparatul și ce faci cu piesele vechi.', 'Verifici garanția la fiecare rând. Unde nu dai garanție, scrii 0.', 'Alegi cum a plătit. Bonul fiscal îl dai din casa ta de marcat.', 'Clientul semnează, iar tu tipărești procesul-verbal și garanția.']],
  ['garantie', 'Aparatul se întoarce în garanție', 'garantie', ['Deschizi fișa veche și apeși „Revine în garanție”.', 'Se face o fișă nouă, legată de prima, fără plată și cu termen de cel mult 15 zile.', 'Repari și predai ca de obicei.', 'Dacă nu este caz de garanție, apeși „Nu se acordă garanția”, scrii motivul și tipărești răspunsul.']],
  ['piese', 'Comanzi piesele care lipsesc', 'comandat', ['Pe fișă, la piesa care lipsește, apeși „Comandă”.', 'La „Piese și stoc”, fila „De comandat”, vezi tot ce trebuie luat, pe furnizori.', 'Apeși „Fă comanda” și o trimiți furnizorului.', 'Când vine marfa, treci intrarea și apeși „Încheie intrarea”. Programul îți arată fișele care așteptau.']],
  ['retea', 'Legi calculatorul din atelier', 'calculatoare', ['Pe calculatorul principal, la Setări → „Mai multe calculatoare”, apeși „Pornește”.', 'La întrebarea din Windows bifezi „Rețele private” și permiți accesul.', 'Apeși „Leagă un calculator”. Codul este bun 10 minute.', 'Pe celălalt calculator instalezi programul, apeși „Leagă de alt calculator” și scrii codul.', 'Calculatorul principal rămâne pornit, cu programul deschis.']],
];
out('service/tutoriale/index.html', {
  title: 'Tutoriale BOBO Service: fișa, devizul, predarea, stocul',
  description: 'Tutoriale scurte pentru BOBO Service: primirea unui telefon, devizul și acordul, lucrul în atelier, predarea, garanția, comanda de piese și rețeaua.',
  body: `${STIL}
<div class="page-head"><div class="wrap">
  <p class="crumbs"><a href="../index.html">BOBO Service</a> › Tutoriale</p>
  <h1>Șapte lucruri pe care le faci des</h1>
  <p class="lead">Fiecare încape în câțiva pași. Pentru restul, vezi <a href="../ghid/index.html">ghidul întreg</a>.</p>
  <p>${TUT.map(([id, t]) => `<a href="#${id}">${t}</a>`).join(' · ')}</p>
</div></div>
${C.filme?.zi ? `<section class="sec" id="zi"><div class="wrap prose"><h2>O zi întreagă, în două minute</h2>${video('../' + C.filme.zi, 'De la primire la predare. Fără voce, cu text pe ecran.', '../img/azi.jpg')}</div></section>` : ''}
${TUT.map(([id, t, img, pasi], i) => `<section class="sec" id="${id}"><div class="wrap prose">
  <h2>${i + 1}. ${t}</h2>
  ${C.filme?.[id] ? video('../' + C.filme[id], t, `../img/${img}.jpg`) : poza(img, t, '../')}
  <ol class="cab-pasi">${pasi.map((x) => `<li>${x}</li>`).join('')}</ol>
</div></section>`).join('\n')}
<section class="sec"><div class="wrap prose"><p class="cab-row">${descarca} <a class="btn ghost" href="../index.html">Înapoi la prezentare</a></p><p class="muted small">Numele și datele din imagini sunt inventate.</p></div></section>` });

/* ------------------------------------------------ termenii: versiunea curentă și arhiva ei */
const md = fs.readFileSync(path.join(ROOT, 'service/TERMENI.md'), 'utf8');
if (md.includes('{{')) throw new Error('TERMENI.md: a rămas un loc necompletat');
const ver = md.match(/^Versiunea (\d+)\.(\d+)/m), arh = `v${ver[1]}-${ver[2]}`;
const corp = (nota) => `<div class="page-head"><div class="wrap"><p class="crumbs"><a href="/service/">BOBO Service</a> › Termeni</p></div></div><section class="sec" style="padding-top:20px"><div class="wrap prose">${nota}${markdown(md).replace(/<h1([^>]*)>(Partea[^<]*)<\/h1>/g, "<h2$1>$2</h2>")}</div></section>`;
const T = { title: 'Termeni și confidențialitate: BOBO Service', description: 'Contractul de licență, termenii de vânzare, retragerea în 14 zile și confidențialitatea pentru BOBO Service.' };
out('service/termeni/index.html', { ...T, body: corp(`<p class="muted small"><a href="${arh}/index.html">Versiunea ${ver[1]}.${ver[2]}, pagină care nu se mai schimbă</a></p>`) });
if (!fs.existsSync(path.join(ROOT, `service/termeni/${arh}/index.html`)) || process.argv.includes('--rescrie-arhiva')) out(`service/termeni/${arh}/index.html`, { ...T, title: `Termeni BOBO Service, versiunea ${ver[1]}.${ver[2]}`, body: corp('') });

/* ------------------------------------------------ retragerea din contract */
out('service/retragere/index.html', {
  title: 'Retrage-te din contract | BOBO Service',
  description: 'Retragerea din contract pentru licența BOBO Service: în 14 zile de la plată, fără motiv, cu toți banii înapoi.',
  body: `${STIL}
<div class="page-head"><div class="wrap"><p class="crumbs"><a href="../index.html">BOBO Service</a> › Retragere</p><h1>Retrage-te din contract aici</h1>
<p class="lead">Dacă ai cumpărat licența în ultimele 14 zile, te poți retrage fără să ne spui motivul. Primești toți banii înapoi în cel mult 14 zile. Datele tale rămân pe calculatorul tău (<a href="../termeni/index.html">termeni</a>, pct. 8).</p></div></div>
<section class="sec"><div class="wrap prose">
<form id="retragere" class="cab-form" novalidate>
  <label for="rNume">Numele tău</label><input id="rNume" type="text" autocomplete="name" required maxlength="120">
  <label for="rEmail">Adresa de email (ideal, cea folosită la plată)</label><input id="rEmail" type="email" autocomplete="email" required maxlength="254">
  <label for="rCheie">Cheia de licență (opțional)</label><input id="rCheie" type="text" autocomplete="off" spellcheck="false" maxlength="40" placeholder="BOBO-XXXX-XXXX-XXXX-XXXX">
  <label for="rData">Data plății (opțional)</label><input id="rData" type="date">
  <label for="rMesaj">Mesaj (opțional)</label><textarea id="rMesaj" maxlength="500" rows="3"></textarea>
  <p class="muted small">Prin „Confirmă retragerea” ne declari că te retragi din contractul privind licența BOBO Service. Nu scrie nimic despre clienții sau colegii tăi. Datele le folosim ca să îți rezolvăm cererea și le păstrăm 3 ani, ca dovadă (<a href="../termeni/index.html">termeni</a>, pct. 16).</p>
  <button type="submit" class="btn gold" id="rTrimite">Confirmă retragerea</button><p id="rMsg" role="status" aria-live="polite"></p>
</form>
<noscript><p>Formularul are nevoie de JavaScript. Scrie-ne la grigore.bobo.d@gmail.com că te retragi din contractul BOBO Service, cu numele și emailul folosit la plată.</p></noscript>
<div id="rGata" class="card" hidden tabindex="-1"></div>
<p class="muted">Poți trimite cererea și pe email la <a href="mailto:grigore.bobo.d@gmail.com">grigore.bobo.d@gmail.com</a> sau pe WhatsApp la +40 758 078 781, cu orice formulare clară.</p>
</div></section><script src="retragere.js" defer></script>` });
console.log('genereaza-service: 6 pagini, termenii', arh);
