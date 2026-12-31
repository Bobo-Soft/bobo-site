// BOBO RSVTI: generează paginile rsvti/ (prezentare, ghid, tutoriale, termeni, retragere).
// Datele descărcării vin din config/rsvti.json, termenii din rsvti/TERMENI.md (copia lui legal/TERMENI.md din program), ghidul din rsvti/GHID.md (copia lui docs/GHID.md).
// Rulare: node scripts/genereaza-rsvti.mjs && node scripts/actualizeaza-pagini.mjs     (--proba = fără instalatorul real; --rescrie-arhiva = și termenii v1-0, numai înainte de publicare)
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, pageShell } from './lib/sablon.mjs';
import { markdown, slugify } from './lib/md.mjs';

const C = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/rsvti.json'), 'utf8'));
if (!process.argv.includes('--proba') && (!(C.marime_octeti > 1e6) || !/^[0-9a-f]{64}$/i.test(C.sha256) || /^0+$/.test(C.sha256))) throw new Error('config/rsvti.json: completează mărimea și codul SHA-256 ale instalatorului real');
const MB = C.marime_octeti ? (C.marime_octeti / 1048576).toFixed(1).replace('.', ',') + ' MB' : 'mărimea se completează la lansare';
const COS = 'https://bobobrowser.eu/api/licente/checkout/start?produs=rsvti&amp;pachet=';
const out = (rel, o) => { const f = path.join(ROOT, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, pageShell({ rel, ...o })); };
const poza = (n, alt, R = '', eager = false) => { if (!fs.existsSync(path.join(ROOT, `rsvti/img/${n}.jpg`))) throw new Error(`lipsește rsvti/img/${n}.jpg (node capturi.mjs)`); return `<a class="shot" href="${R}img/${n}.jpg"><img src="${R}img/${n}.jpg" width="1366" height="820" alt="${alt}"${eager ? '' : ' loading="lazy"'}></a>`; };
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
.sec[id],.ghid-md h2,.ghid-md h1{scroll-margin-top:90px}
.ghid-md h2.parte{margin-top:52px;padding-top:22px;border-top:1px solid var(--line)}.ghid-md .shot{margin:16px 0 26px}.cuprins{columns:2 300px;padding-left:20px}.cuprins li{break-inside:avoid}
</style>`;
const video = (src, titlu, poster) => src ? `<figure style="margin:26px 0"><video class="cab-video" controls preload="none" playsinline aria-label="${titlu}" poster="${poster}"><source src="${src}" type="video/mp4"></video><figcaption class="muted small">${titlu}</figcaption></figure>` : '';
const descarca = `<a class="btn gold" href="${C.url}" rel="noopener">Descarcă gratuit pentru Windows</a>`;

/* ------------------------------------------------ prezentarea */
const plan = (id, titlu, lei, eur, cine, linii, ales) => `<div class="plan${ales ? ' featured' : ''}"><h3>${titlu}</h3><p class="price">${lei} lei <span class="muted small">/ ${eur} €</span></p><p class="per">${cine}</p><ul>${linii.map((x) => `<li>${x}</li>`).join('')}</ul><div class="actions"><a class="btn ${ales ? 'gold' : 'ghost'}" href="${COS}${id}" rel="nofollow">Cumpără: ${lei} lei</a></div></div>`;
const SEPARAT = 'Fiecare calculator își ține datele lui';
let par = 0; const duo = (titlu, text, n, alt) => { const t = `<div><h3>${titlu}</h3>${text}</div>`, p = poza(n, alt); return `  <div class="cab-duo">${par++ % 2 ? p + t : t + p}</div>`; };
const lege = (titlu, unde, scrie, face) => `<div class="card"><h3>${titlu}</h3><p>${scrie}</p><p class="muted small">${unde}</p><p><strong>În program:</strong> ${face}</p></div>`;
out('rsvti/index.html', {
  title: 'Program pentru operatori RSVTI | BOBO RSVTI',
  description: 'Program pentru operatori RSVTI: instalații, scadențe, verificări, procese-verbale, registre și situația lunară. 299 lei o dată. 30 de zile gratuit.',
  body: `${STIL}
<div class="page-head"><div class="wrap">
  <div class="eyebrow">BOBO RSVTI · program pentru operatori RSVTI · Windows 10 și 11</div>
  <h1>Programul pentru operatorul RSVTI: scadențele, verificările, procesele-verbale și situația lunară.</h1>
  <p class="lead">Dimineața vezi ce a expirat și ce urmează, la toate firmele. Faci verificarea, tipărești raportul, iar registrul și situația lunară se completează din el. Datele stau criptate pe calculatorul tău. Plătești o singură dată, fără abonament.</p>
  <p class="cab-row">${descarca} <a class="btn ghost" href="#pret">299 lei, o singură dată</a></p>
  <p class="price-line">30 de zile gratuit, cu toate funcțiile · fără card, fără cont, fără email · ${MB}</p>
  <p><a href="ghid/index.html">Cum se instalează și cum se folosește</a> · <a href="#reguli">Regulile de la 12 august 2026</a> · <a href="#sincer">Ce nu face</a></p>
  ${poza('azi', 'BOBO RSVTI: ecranul Azi, cu instalațiile care au scadența depășită și termenele din următoarele 30 de zile', '', true)}
  <p class="muted small">Firmele, oamenii și datele din imagini sunt inventate. Programul este independent: nu este realizat, aprobat sau recomandat de ISCIR ori de CNCIR.</p>
</div></div>

<section class="sec" id="pentru"><div class="wrap">
  <div class="eyebrow">Pentru cine</div>
  <h2>Pentru operatorul care lucrează singur și pentru biroul mic</h2>
  <div class="cab-g" style="margin-top:20px">
    <div class="card"><h3>Persoană fizică autorizată</h3><p>Ții toate firmele într-un loc: instalațiile, scadențele, actele, contractele și plata lunară.</p></div>
    <div class="card"><h3>Firmă autorizată</h3><p>Fiecare operator are autorizația, registrul și situația lui lunară. Numărul de firme și de instalații nu este limitat de licență.</p></div>
    <div class="card"><h3>Angajat al firmei cu instalații</h3><p>Alegi asta la început, iar programul păstrează numai partea tehnică. Nu mai vezi facturi, prețuri și contracte de prestări.</p></div>
  </div>
</div></section>

<section class="sec" id="functii"><div class="wrap">
  <div class="eyebrow">Ce face</div>
  <h2>De la prima instalație la situația lunară</h2>
${[
  duo('Vezi toate termenele, de la toate firmele', '<p>Sunt într-o singură listă: verificări, revizii, talonul personalului, neconformități, anunțuri. Fiecare rând are un buton care te duce la treabă. După ce ai terminat, termenul dispare singur.</p><p>Programul propune termenul maxim din prescripție. Contează cel scris în ultimul proces-verbal sau raport. Pe acela îl treci tu, chiar dacă este mai scurt.</p>', 'termene', 'Lista termenelor de la toate firmele, cu cele depășite sus'),
  duo('63 de feluri de instalații, gata pregătite', '<p>Stivuitoare, macarale, lifturi, platforme, compresoare, cazane, centrale murale, instalații GPL și altele. Scrii „stivuitor” sau „lift”, iar programul propune verificările, cu actul din care vin. La aproape toate propune și termenele. Unde nu am găsit un termen în prescripție, îl scrii tu.</p>', 'instalatie-noua', 'Alegerea tipului de instalație: stivuitor, lift, compresor, cazan'),
  duo('Fișa instalației are tot istoricul', '<p>Termenele, datele tehnice, verificările, procesele-verbale și neconformitățile stau la un loc. De aici o oprești, o muți la altă firmă, o casezi sau îi tipărești eticheta.</p>', 'instalatie', 'Fișa unui pod rulant: termenele de verificare și datele tehnice'),
  duo('Verificarea merge după o listă', '<p>La fiecare punct scrie articolul din care vine. Unde punctul este propunerea noastră, scrie „propunere”. Răspunzi, adaugi observații și închei. Raportul primește număr, scadența se mută, iar Adf și VTU intră singure în registru.</p>', 'verificare', 'Verificarea unui stivuitor: lista de puncte și data următoarei verificări'),
  duo('Raportul este gata de semnat', '<p>Ai rubricile completate din ce ai scris deja. Îl tipărești sau îl deschizi în Word. După încheiere textul nu se mai schimbă. Dacă ai greșit, actul vechi rămâne anulat, cu motiv, iar programul pornește altul cu aceleași date.</p>', 'raport', 'Raport de verificare tehnică tipărit'),
  duo('Proces-verbal pe modelul din Anexa 14', '<p>Pentru supraveghere, oprire, reparare, conservare, casare și altele. Rubricile sunt cele din Anexa 14 la PT CR 3-2025. Poți tipări și modelul gol, dacă scrii de mână.</p>', 'pv', 'Proces-verbal cu rubricile din Anexa 14 la PT CR 3-2025'),
  duo('Oprirea, în câteva rânduri', '<p>Alegi instalația și motivul, scrii ce ai constatat, iar programul pregătește procesul-verbal de oprire. Decizia și semnătura sunt ale tale.</p>', 'oprire', 'Proces-verbal scurt pentru oprirea unui stivuitor'),
  duo('Neconformitățile nu se pierd', '<p>Ce ai scris într-un raport sau proces-verbal rămâne pe listă, cu termen și cu omul care răspunde, până notezi cum s-a rezolvat.</p>', 'neconformitati', 'Neconformitățile deschise ale unei firme'),
  duo('Situația lunară vine din registru', '<p>Alegi luna și operatorul. O salvezi pentru Excel sau o tipărești, apoi o trimiți tu și notezi data și calea. Dacă se schimbă ceva după trimitere, programul îți spune.</p><p>Este lista ta, cu coloanele din Anexa 15. Nu este un formular dat de ISCIR.</p>', 'situatie', 'Situația lunară a unui operator, cu verificările din luna trecută'),
  duo('Registrele se numerotează singure', '<p>Ai registrul proceselor-verbale, registrul Adf/VTU și intrările și ieșirile. O poziție nu se șterge: se îndreaptă sau se anulează, cu motiv. Dacă ai deja un registru pe hârtie, continui de la numărul lui.</p>', 'registre', 'Registrul Adf/VTU, cu numere în ordine'),
  duo('Cine are voie să lucreze pe ce', '<p>Treci stivuitoriștii, macaragiii, fochiștii și legătorii de sarcină, cu autorizația, talonul și fișa de aptitudini. Programul îți arată cui îi expiră ceva și ce instalații rămân fără om în regulă.</p>', 'personal', 'Personalul de deservire, cu vize și fișe de aptitudini'),
  duo('Instruiri și teste pe ocupații', '<p>Ai tematici, materiale de instruire și teste scrise de noi. La fiecare răspuns bun este citat textul din prescripție. Dai testul pe ecran, pe hârtie sau pe telefon. Le poți copia și schimba.</p>', 'teste', 'Teste pentru stivuitorist, macaragiu, legător de sarcină, fochist, liftier'),
  duo('Anunțurile către ISCIR, pregătite', '<p>Luare în evidență, casare, schimbarea deținătorului, închiriere peste 90 de zile, modificări, încetarea contractului. Programul pregătește adresa și urmărește cele 15 zile. O verifici și o trimiți tu.</p>', 'anunturi', 'Anunț către ISCIR pentru o închiriere, cu termenul lui'),
  duo('Fișa pentru telefon, la fața locului', '<p>Salvezi pentru o firmă un fișier care se deschide pe telefon fără internet. Bifezi lista acolo, iar răspunsul îl aduci înapoi ca text. Fișierul nu este criptat, deci ai grijă cui îl dai.</p>', 'telefon', 'Fișa unei firme deschisă pe telefon'),
  duo('Aduci lista pe care o ai în Excel', '<p>Din .xlsx, .csv sau lipită direct. Programul recunoaște coloanele și tipul instalației, iar tu verifici înainte de import. Dacă nu a ieșit bine, anulezi tot importul.</p>', 'import', 'Import din Excel: coloanele și tipurile recunoscute'),
  duo('Calendarul vizitelor', '<p>Vezi vizitele și termenele la un loc. Poți scoate un fișier pentru calendarul telefonului.</p>', 'calendar', 'Calendarul cu vizite la firme'),
  duo('Abonamentele de facturat', '<p>Scrii o dată suma lunară a firmei. În fiecare lună vezi ce este de facturat și emiți toate facturile odată. O lună facturată nu se facturează a doua oară.</p><p>Pentru e-Factura salvezi fișierul și îl încarci tu.</p>', 'abonamente', 'Abonamentele lunare de facturat, pe firme'),
  duo('Legea, cu articolul alături', '<p>Pentru fiecare termen vezi prescripția, articolul și pagina. Scriem și ce nu am găsit. Textul în vigoare are ultimul cuvânt.</p>', 'lege-termene', 'Ecranul Legea: termenele pe instalații, cu prescripția din care vin'),
  duo('Arată cum vrei tu', '<p>Pornește în mov și auriu, culorile BOBO. Alegi din 8 teme sau pui culorile tale, mărimea scrisului și fontul.</p>', 'culori', 'Culorile programului: teme gata făcute și culori alese de tine'),
].join('\n')}
  <h3 style="margin-top:44px">Și încă</h3>
  <ul>
    <li>evidența centralizată a instalațiilor, cu coloanele din Anexa 12</li>
    <li>planul de verificări pentru anul următor</li>
    <li>etichete cu cod QR pentru instalații, pe coli cu 24, 12 sau 40 de etichete</li>
    <li>avarii și accidente, controale și vizite, în dosarul firmei</li>
    <li>cererea de prelungire a autorizației tale și perioada în care se depune</li>
    <li>aparatele de măsură, cu data etalonării</li>
    <li>contract de prestări, ofertă, acord de prelucrare a datelor și alte modele de adaptat</li>
    <li>facturi, proforme, chitanțe, încasări și cheltuieli</li>
    <li>trei roluri: administrator, operator și secretariat; operatorul nu are meniurile „Bani” și „Rapoarte”</li>
    <li>căutare în tot biroul cu Ctrl+K și „Coș” pentru ce ai șters din greșeală</li>
    <li>export complet al datelor, oricând</li>
  </ul>
</div></section>

<section class="sec" id="reguli"><div class="wrap">
  <div class="eyebrow">12 august 2026</div>
  <h2>Ce s-a schimbat la 12 august 2026</h2>
  <p class="lead">Atunci a fost publicată în Monitorul Oficial nr. 667 bis Prescripția tehnică PT CR 3-2025, despre operatorii RSVTI (Ordinul nr. 1.168/2026). Mai jos este ce scrie în ea și în două prescripții publicate odată cu ea, cu articolul alături.</p>
  <div class="cab-g" style="margin-top:20px">
    ${[
    lege('Situația lunară, până pe 10', 'PT CR 3-2025, art. 38 lit. oo)', 'Operatorul transmite la ISCIR, în format electronic, situația instalațiilor verificate în luna anterioară. Modalitatea se stabilește prin ordin al inspectorului de stat șef. Am căutat ordinul pe iscir.ro la 31 decembrie 2026 și nu l-am găsit.', 'ai lista cu coloanele din Anexa 15. Întreabă inspecția teritorială cum o primește.'),
    lege('Oprirea la scadența depășită', 'PT CR 3-2025, art. 38 lit. z)', 'La expirarea scadenței, operatorul cere în scris oprirea instalației, printr-un proces-verbal după modelul din Anexa 14.', 'butonul „PV de oprire” deschide procesul-verbal completat în mare parte.'),
    lege('Planul pentru anul următor', 'PT CR 3-2025, art. 38 lit. ll)', 'Operatorul propune în scris conducerii planul de verificări tehnice în utilizare pentru anul următor.', 'planul se face din scadențele scrise la instalații.'),
    lege('Prelungirea autorizației', 'PT CR 3-2025, art. 17, 21 și 22', 'Autorizația este valabilă 4 ani. Cererea de prelungire se depune cu cel mult 60 și cel puțin 30 de zile înainte de expirare. Cine nu o depune la timp dă un nou examen.', '„Azi” îți arată perioada, iar cererea este pregătită, cu lista documentelor.'),
    lege('Autorizațiile mai vechi', 'PT CR 3-2025, art. 47', 'Autorizațiile de operator RSVTI date după Ordinul nr. 130/2011, valabile și nesuspendate la 12 august 2026, rămân bune până expiră.', 'scrii data de pe autorizația ta, iar programul o urmărește pe aceea.'),
    lege('Procedurile firmei, până la 12 februarie 2027', 'PT CR 3-2025, art. 50', 'Deținătorii și utilizatorii întocmesc proceduri proprii de supraveghere, pentru fiecare tip de instalație, în 6 luni de la intrarea în vigoare.', 'găsești termenul la „Legea”. Procedurile le scrieți voi: programul nu le face.'),
    lege('Verificările făcute de CNCIR', 'PT CR 2-2025, art. 10 și 26', 'La instalațiile din anexele 1 și 2, verificările pentru autorizare și verificările în utilizare le face CNCIR.', 'la fiecare tip scrie cine verifică. Verificarea făcută de altcineva o treci cu data și numărul ei.'),
    lege('Personalul de deservire, până la 12 august 2027', 'PT CR 8-2025, art. 82 și 84', 'Platformele ridicătoare mobile și transpaletele electrice cu catarg mai pot fi deservite de manevranți acceptați de firmă numai 12 luni. Autorizațiile de stivuitorist mai vechi rămân valabile pentru ambele grupe.', 'găsești regulile de trecere la „Legea”.'),
    ].join('\n    ')}
  </div>
  <div style="margin:26px 0 14px">${poza('lege', 'Ecranul Legea: trecerea la regulile noi, cu articolul și pagina')}</div>
  <p class="muted small">Nu este lista tuturor obligațiilor și nu este o comparație punct cu punct cu regulile dinainte. Este ce am citit noi la 28 decembrie 2026 în Monitorul Oficial și pe <a href="https://www.iscir.ro" rel="noopener">iscir.ro</a>. Prescripțiile se pot schimba: citește textul în vigoare înainte să te bazezi pe el.</p>
</div></section>

<section class="sec" id="sincer"><div class="wrap">
  <div class="eyebrow">Citește înainte să cumperi</div>
  <h2>Ce nu face</h2>
  <p class="lead">Programul te ajută să ții evidența. Răspunderea rămâne la tine: verificarea la fața locului, constatarea, decizia de oprire și semnătura sunt ale operatorului RSVTI.</p>
  <ul>
    <li><strong>Nu transmite nimic la ISCIR.</strong> Pregătește situația, anunțurile și adresele, iar tu le trimiți. Nu știe dacă au ajuns.</li>
    <li><strong>Nu garantează rezultatul unui control</strong> și nu îți dă o autorizație. Nici nu verifică la ISCIR dacă ai una.</li>
    <li><strong>Știe numai ce ai scris în el.</strong> O instalație netrecută nu apare la termene, iar o dată greșită dă un termen greșit.</li>
    <li><strong>Nu unește datele de pe mai multe calculatoare.</strong> Fiecare calculator își ține datele lui. Conturile colegilor sunt pe același calculator.</li>
    <li><strong>Nu are aplicație de telefon.</strong> Merge pe Windows. Pe telefon deschizi numai fișa firmei sau un test, ca fișier.</li>
    <li><strong>Nu este casă de marcat</strong> și nu trimite facturi la ANAF.</li>
    <li>Nu scrie procedurile proprii ale firmei și nici cartea instalației.</li>
    <li>Modelele de documente, tematicile, testele și o parte din listele de verificare sunt scrise de noi. Le citești și le adaptezi. Pentru efectele lor juridice întrebi un jurist.</li>
    <li>Semnătura și ștampila puse ca imagine nu sunt semnătură electronică calificată.</li>
    <li>Etichetele, foile tipărite, exporturile și fișierele pentru telefon nu sunt criptate.</li>
  </ul>
  <p class="muted small">BOBO RSVTI este un produs independent al Denciuț Grigore Bogdan I.I. Nu este realizat, aprobat sau recomandat de ISCIR, de CNCIR sau de vreun producător de instalații.</p>
</div></section>

<section class="sec" id="date"><div class="wrap">
  <div class="eyebrow">Confidențialitate</div>
  <h2>Dosarele firmelor nu trec prin serverele noastre</h2>
  <div class="cab-g" style="margin-top:20px">
    <div class="card"><h3>Totul stă la tine</h3><p>Firmele, instalațiile, oamenii și actele se păstrează pe calculatorul tău. Nu avem acces la ele. De acolo iese numai ce tipărești, exporți sau trimiți tu. Când există internet, programul verifică licența o dată pe zi și trimite numai cheia, versiunea și codurile calculatorului. Mai întreabă GitHub dacă există o versiune nouă (<a href="termeni/index.html">termeni</a>, pct. 15).</p></div>
    <div class="card"><h3>Criptat, cu parola ta</h3><p>Datele sunt criptate (AES-256). Încui programul cu Ctrl+L. Dacă uiți, se încuie singur după 10 minute sau după cât alegi tu. Primești și un cod de recuperare, de ținut pe hârtie.</p></div>
    <div class="card"><h3>Nu îți blocăm dosarele</h3><p>Dacă nu cumperi după probă, poți în continuare să deschizi, să cauți, să tipărești și să exporți tot ce ai scris. Se opresc numai adăugarea și modificarea.</p></div>
  </div>
</div></section>

<section class="sec" id="pret"><div class="wrap">
  <div class="eyebrow">Preț</div>
  <h2>O singură plată. Fără abonament.</h2>
  <p class="lead">Încerci 30 de zile gratuit, cu toate funcțiile. Dacă îți place, plătești o dată și folosești versiunea cumpărată fără limită de timp. Numărul de firme și de instalații nu este limitat.</p>
  <div class="cab-pret">
    ${plan('1', 'Un operator', 299, 59, 'licență pe viață, cel mult 3 calculatoare', ['Toate funcțiile', 'Conturile de secretariat nu se numără', 'Toate actualizările versiunii 1'], true)}
    ${plan('3', '3 operatori', 699, 139, 'licență pe viață, cel mult 9 calculatoare', ['233 lei de operator', SEPARAT, 'Conturile de secretariat nu se numără', 'Toate actualizările versiunii 1'])}
    ${plan('5', '5 operatori', 999, 199, 'licență pe viață, cel mult 15 calculatoare', ['Sub 200 lei de operator', SEPARAT, 'Conturile de secretariat nu se numără', 'Toate actualizările versiunii 1'])}
    ${plan('duo', 'RSVTI + Transcriere', 399, 79, '1 operator, cel mult 3 calculatoare, aceleași pentru ambele programe', ['BOBO RSVTI, pe viață', '<a href="../transcriere/index.html">BOBO Transcriere</a>, pe viață: scrie textul din înregistrări, pe calculatorul tău', 'Retragerea în 14 zile privește pachetul întreg'])}
  </div>
  <p style="margin-top:22px"><strong>Cine este „operator”?</strong> Cel care lucrează în program ca operator RSVTI. Colegul de la secretariat nu se numără.</p>
  <p><strong>„Pe viață”</strong> înseamnă că folosești versiunea 1 și actualizările ei fără limită de timp. O versiune 2, dacă apare, poate avea alt preț. Versiunea 1 merge mai departe.</p>
  <p class="guarantee" style="margin-top:22px"><strong>Ai 14 zile în care te poți retrage și primești toți banii înapoi, fără să spui motivul.</strong> Prețurile sunt cu TVA inclus: în lei dacă plătești din România, în euro din alte țări. Plata se face prin Stripe; pe pagina de plată vezi prețul final înainte să plătești. Cheia apare imediat după plată și o trimitem și pe email. Actualizări gratuite, inclusiv de securitate, cel puțin până la 31 decembrie 2029.</p>
  <p class="muted small">Licența se verifică pe internet cel puțin o dată la 30 de zile; altfel programul trece pe „doar citire” până la următoarea conectare. Consumatorii au și garanția legală de conformitate (OUG 141/2021). Vânzător: Denciuț Grigore Bogdan I.I., str. Miron Costin nr. 2A, Baia Mare, Reg. Com. F24/262/2020, CUI 42531849, telefon +40 758 078 781, email grigore.bobo.d@gmail.com. Documentul de plată îl primești pe email de la Stripe (Link). Noi nu emitem factură, iar CUI-ul firmei tale poate să nu apară pe document. Prin plată accepți <a href="termeni/index.html">termenii</a>. <a href="retragere/index.html">Retrage-te din contract aici</a>.</p>
</div></section>

<section class="sec" id="surse"><div class="wrap">
  <h2>Pe ce ne-am bazat</h2>
  <ul>
    <li>PT CR 3-2025, pentru operatorii RSVTI: Ordinul nr. 1.168/2026, Monitorul Oficial nr. 667 bis din 12 august 2026.</li>
    <li>PT CR 2-2025, pentru autorizare, admitere și verificare: Ordinul nr. 1.167/2026, Monitorul Oficial nr. 666 din 12 august 2026.</li>
    <li>PT CR 8-2025, pentru personalul de deservire: Ordinul nr. 1.170/2026.</li>
    <li>Prescripțiile pe feluri de instalații, de exemplu PT R1-2010 pentru mașini de ridicat și PT C4-2010 pentru recipiente sub presiune.</li>
  </ul>
  <p class="muted small">Am citit textele la 28 decembrie 2026. Programul nu a fost verificat de un jurist. În ecranul „Legea” scriem și ce nu am găsit.</p>
</div></section>

<section class="sec" id="intrebari"><div class="wrap faq">
  <h2>Întrebări frecvente</h2>
  <details><summary>Programul este aprobat de ISCIR?</summary><p>Nu. Este un produs independent, un instrument de evidență. ISCIR nu l-a realizat, nu l-a aprobat și nu îl recomandă.</p></details>
  <details><summary>Trimite singur situația lunară la ISCIR?</summary><p>Nu. O pregătește cu coloanele din Anexa 15, iar tu o trimiți. Prescripția spune că modalitatea electronică se stabilește prin ordin. La 31 decembrie 2026 nu am găsit ordinul pe iscir.ro, așa că întreabă inspecția teritorială cum o primește.</p></details>
  <details><summary>Cine răspunde dacă un termen este greșit?</summary><p>Operatorul RSVTI verifică și semnează, deci răspunderea față de firmă și de ISCIR rămâne la el. Programul calculează din ce scrii. Compară data cu ultimul proces-verbal. Greșelile programului le reparăm fără cost, cum scrie în <a href="termeni/index.html">termeni</a>, la pct. 11.</p></details>
  <details><summary>Sunt angajat la o singură firmă. Mi se potrivește?</summary><p>Da. Alegi „Angajat al firmei care are instalațiile”, iar programul păstrează numai partea tehnică. La datele firmei scrii decizia de numire.</p></details>
  <details><summary>Ce fel de instalații cuprinde?</summary><p>63 de feluri: instalații de ridicat, lifturi, recipiente și instalații sub presiune, cazane și aparate consumatoare de combustibil. La aproape toate propune și termenele de verificare. Unde nu am găsit un termen în prescripție, îl scrii tu.</p></details>
  <details><summary>Pot aduce lista mea din Excel?</summary><p>Da, din .xlsx, .csv sau prin lipire. Fișierele vechi .xls le salvezi întâi ca .xlsx. Înainte de import vezi ce a recunoscut programul, iar după import îl poți anula.</p></details>
  <details><summary>Merge pe telefon?</summary><p>Programul merge numai pe Windows. Pentru teren salvezi fișa firmei ca fișier, o deschizi pe telefon fără internet și aduci răspunsul înapoi ca text.</p></details>
  <details><summary>Putem lucra pe mai multe calculatoare?</summary><p>Da, dar fiecare calculator își ține datele lui. Programul nu le unește. Dacă lucrați pe rând la același calculator, faceți câte un cont pentru fiecare.</p></details>
  <details><summary>Merge fără internet?</summary><p>Da, cel mult 30 de zile la rând. Ai nevoie de internet la activare și apoi măcar o dată la 30 de zile, pentru licență.</p></details>
  <details><summary>Pot emite facturi și e-Factura?</summary><p>Faci facturi, proforme și chitanțe. Pentru e-Factura, programul scrie fișierul, iar tu îl încarci sau îl dai contabilului. Dacă ai obligația de casă de marcat, chitanța din program nu ține loc de bon fiscal.</p></details>
  <details><summary>Ce se întâmplă după cele 30 de zile de probă?</summary><p>Programul trece pe „doar citire”. Deschizi, cauți, tipărești și exporți tot ce ai scris, dar nu mai poți adăuga sau modifica. Când introduci cheia de licență, continui de unde ai rămas.</p></details>
  <details><summary>Dacă se strică laptopul, pierd dosarele?</summary><p>Nu, dacă ai o copie în altă parte. Alegi un stick sau un disc extern, iar programul pune acolo o copie completă și criptată la închidere. Ce ai lucrat după ultima copie se pierde.</p></details>
  <details><summary>Ce fac dacă uit parola?</summary><p>Folosești codul de recuperare primit la început. Dacă le pierzi pe amândouă, nimeni nu mai poate deschide datele, nici noi.</p></details>
  <details><summary>Ce se întâmplă dacă opriți serverul de licențe?</summary><p>Publicăm înainte o versiune care merge fără el. Scrie și în <a href="termeni/index.html">termeni</a>, la pct. 4.</p></details>
  <details><summary>De ce îmi arată Windows un avertisment la instalare?</summary><p>Programul este nou și nu are încă un certificat Windows plătit, așa că SmartScreen avertizează. Apeși „Mai multe informații”, apoi „Executare în orice caz”. Poți verifica fișierul descărcat după codul SHA-256 din <a href="ghid/index.html#instalare">ghid</a>.</p></details>
  <details><summary>Primesc factură pentru program?</summary><p>Nu de la noi. Plata o încasează Stripe, prin Link, și tot de acolo primești pe email documentul de plată. CUI-ul firmei tale poate să nu apară pe el. Dacă îți trebuie neapărat factură cu CUI, întreabă-ți contabilul înainte să cumperi dacă îi ajunge un astfel de document.</p></details>
  <details><summary>Pot primi banii înapoi?</summary><p>Da, în 14 zile de la plată, fără motiv, și dacă ai cumpărat pe firmă. Cel mai simplu este pe pagina <a href="retragere/index.html">Retrage-te din contract aici</a>. Primești toți banii în cel mult 14 zile.</p></details>
</div></section>

<section class="sec" id="descarca"><div class="wrap">
  <h2>Încearcă-l cu o singură firmă</h2>
  <p class="lead">Instalezi, treci firma și instalațiile ei și scrii datele din ultimele procese-verbale. Mâine dimineață vezi pe „Azi” ce urmează.</p>
  <p class="cab-row">${descarca} <a class="btn ghost" href="ghid/index.html">Ghidul pas cu pas</a> <a class="btn ghost" href="tutoriale/index.html">Tutoriale scurte</a></p>
  <p class="muted small">Versiunea ${C.versiune} · ${MB} · Windows 10 sau 11, pe 64 de biți · SHA-256: <span class="cab-sha">${C.sha256}</span></p>
</div></section>` });

/* ------------------------------------------------ ghidul: instalarea + ghidul din program, cu imagini */
const SUB = { 'in-fiecare-dimineata-azi': ['azi', 'Ecranul Azi'], 'firma-si-instalatiile-ei': ['firma-instalatii', 'Instalațiile unei firme'], 'verificarea': ['verificare', 'O verificare, cu lista ei'], 'procesul-verbal': ['pv', 'Proces-verbal pe modelul din Anexa 14'], 'oamenii-care-lucreaza-pe-instalatii': ['personal', 'Personalul de deservire'], 'anunturi-la-iscir': ['anunturi', 'Anunțurile către ISCIR'], 'situatia-lunara': ['situatie', 'Situația lunară'], 'registre': ['registre', 'Registrul Adf/VTU'], 'bani': ['abonamente', 'Abonamentele de facturat'], 'mai-multi-colegi': ['conturi', 'Conturile colegilor'] };
for (const k of Object.keys(SUB)) if (!fs.readFileSync(path.join(ROOT, 'rsvti/GHID.md'), 'utf8').split('\n').some((r) => r.startsWith('## ') && slugify(r.slice(3)) === k)) throw new Error('GHID.md nu mai are titlul ' + k);
const cuprins = [];
const ghid = markdown(fs.readFileSync(path.join(ROOT, 'rsvti/GHID.md'), 'utf8').replace(/^# .*\n/, '')).split(/(?=<h[12] )/).map((b) => {
  const m = b.match(/^<h([12]) id="([^"]+)">(.*?)<\/h\1>/); if (!m) return b;
  cuprins.push([m[1], m[2], m[3]]); if (m[1] === '1') b = b.replace(/^<h1 (.*?)<\/h1>/, '<h2 class="parte" $1</h2>'); else b = b.replace(/^<h2 (.*?)<\/h2>/, '<h3 $1</h3>');
  return SUB[m[2]] ? b + poza(...SUB[m[2]], '../') : b;
}).join('');
out('rsvti/ghid/index.html', {
  title: 'Ghid BOBO RSVTI: instalare și folosire pas cu pas',
  description: 'Cum instalezi BOBO RSVTI și cum lucrezi cu el: firme, instalații, termene, verificări, procese-verbale, personal, situația lunară și copia de siguranță.',
  body: `${STIL}
<div class="page-head"><div class="wrap">
  <p class="crumbs"><a href="../index.html">BOBO RSVTI</a> › Ghid</p>
  <h1>De la instalare la primul proces-verbal</h1>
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
    <li><b>Pornește programul</b> din meniul Start: BOBO RSVTI.</li>
  </ol>
  <details><summary>Vrei să verifici fișierul?</summary><p>Din meniul Start deschizi „PowerShell”, lipești rândul de mai jos și apeși Enter.</p><p><code style="overflow-wrap:anywhere">Get-FileHash "$env:USERPROFILE\\Downloads\\${C.fisier}"</code></p><p>Codul trebuie să fie acesta (literele mari sau mici nu contează):</p><p class="cab-sha">${C.sha256}</p><p>Dacă este altul, nu instala fișierul și scrie-ne.</p></details>
</div></section>
<section class="sec" id="folosire"><div class="wrap prose ghid-md">${ghid}</div></section>
<section class="sec" id="ajutor"><div class="wrap prose">
  <h2>Ne scrii</h2>
  <p>La <a href="mailto:grigore.bobo.d@gmail.com">grigore.bobo.d@gmail.com</a> sau pe <a href="https://wa.me/40758078781" rel="noopener">WhatsApp</a>. Te rugăm să nu trimiți date despre firme, instalații sau oameni și nici capturi în care se văd nume.</p>
  <p><a class="btn gold" href="../index.html#pret">Vezi prețurile</a></p>
</div></section>` });

/* ------------------------------------------------ tutoriale: text acum; filmul apare singur când este trecut în config/rsvti.json → filme */
const TUT = [
  ['firma', 'Treci prima firmă și prima instalație', 'instalatie-noua', ['La „Firme” apeși „Firmă nouă”. Denumirea și CUI-ul ajung ca să începi.', 'În fișa firmei, la „Instalații”, apeși „Instalație nouă”.', 'Scrii „stivuitor”, „lift” sau „centrală” și alegi tipul. Programul propune verificările și termenele maxime.', 'Scrii seria și data următoarei verificări, din ultimul proces-verbal sau raport.', 'Dacă data scrisă acolo este mai apropiată decât maximul, o treci pe aceea.']],
  ['verificare', 'Faci o verificare și închei raportul', 'verificare', ['Din „Azi” sau din fișa firmei, la „Verificări”, apeși „Verificare nouă”.', 'Alegi ce faci: admiterea funcționării (Adf) sau verificarea în utilizare (VTU).', 'Treci punctele din listă și scrii constatările și dispozițiile.', 'Verifici data următoare. O poți scurta.', 'Apeși „Încheie verificarea”. Raportul primește număr, scadența se mută, iar rândul intră în registru.', 'Tipărești raportul și îl semnați.']],
  ['oprire', 'Ceri oprirea unei instalații', 'oprire', ['La „Procese-verbale” apeși „Oprește o instalație” și alegi instalația.', 'Alegi motivul: scadență depășită sau defecțiune.', 'Scrii ce ai constatat.', 'Apeși „Încheie și tipărește”. Foaia urmează modelul din Anexa 14.', 'O semnați. Oprirea o hotărâți tu și deținătorul. Programul face numai actul.']],
  ['situatia', 'Pregătești situația lunară', 'situatie', ['Deschizi „Situația lunară”. Rândurile vin din registrul Adf/VTU.', 'Dacă sunteți mai mulți operatori, îl alegi pe cel care trimite.', 'Apeși „Excel” sau „Tipărește”.', 'O trimiți tu, pe calea cerută de inspecția teritorială.', 'Apeși „Am trimis-o” și notezi data și calea.']],
  ['personal', 'Ții la zi personalul de deservire', 'personal', ['La „Personal” treci omul, ocupația, autorizația, talonul și fișa de aptitudini.', 'La „Instruiri” alegi felul instruirii și bifezi participanții.', 'La „Teste” dai testul pe ecran, îl tipărești sau îl trimiți pe telefon.', 'Treci notele. Programul îți arată cine are viza expirată și pe ce instalații lucrează.']],
  ['anunt', 'Trimiți un anunț la ISCIR', 'anunturi', ['În fișa firmei, la „Anunțuri ISCIR”, alegi ce s-a schimbat.', 'Citești textul pregătit și îl completezi.', 'Îl tipărești sau îl salvezi în Word și îl trimiți tu.', 'Apeși „Am trimis” și scrii data și calea.']],
  ['excel', 'Aduci instalațiile din Excel', 'import', ['În fișa firmei apeși „Import din Excel” și alegi fișierul .xlsx sau .csv. Poți și să lipești rândurile direct din Excel.', 'Verifici ce coloană a recunoscut programul și ce tip a pus la fiecare rând.', 'Schimbi ce nu este bine și imporți.', 'Dacă nu a ieșit cum voiai, apeși „Anulează importul”.']],
];
out('rsvti/tutoriale/index.html', {
  title: 'Tutoriale BOBO RSVTI: verificări, situația lunară, teste',
  description: 'Tutoriale scurte pentru BOBO RSVTI: prima firmă, verificarea, oprirea, situația lunară, instruirea, anunțul către ISCIR și importul din Excel.',
  body: `${STIL}
<div class="page-head"><div class="wrap">
  <p class="crumbs"><a href="../index.html">BOBO RSVTI</a> › Tutoriale</p>
  <h1>Șapte lucruri pe care le faci des</h1>
  <p class="lead">Fiecare încape în câțiva pași. Pentru restul, vezi <a href="../ghid/index.html">ghidul întreg</a>.</p>
  <p>${TUT.map(([id, t]) => `<a href="#${id}">${t}</a>`).join(' · ')}</p>
</div></div>
${C.filme?.zi ? `<section class="sec" id="zi"><div class="wrap prose"><h2>O zi întreagă, pe scurt</h2>${video('../' + C.filme.zi, 'O zi de lucru în BOBO RSVTI', '../img/azi.jpg')}</div></section>` : ''}
${TUT.map(([id, t, img, pasi], i) => `<section class="sec" id="${id}"><div class="wrap prose">
  <h2>${i + 1}. ${t}</h2>
  ${C.filme?.[id] ? video('../' + C.filme[id], t, `../img/${img}.jpg`) : poza(img, t, '../')}
  <ol class="cab-pasi">${pasi.map((x) => `<li>${x}</li>`).join('')}</ol>
</div></section>`).join('\n')}
<section class="sec"><div class="wrap prose"><p class="cab-row">${descarca} <a class="btn ghost" href="../index.html">Înapoi la prezentare</a></p><p class="muted small">Numele și datele din imagini sunt inventate.</p></div></section>` });

/* ------------------------------------------------ termenii: versiunea curentă și arhiva ei */
const md = fs.readFileSync(path.join(ROOT, 'rsvti/TERMENI.md'), 'utf8');
if (md.includes('{{')) throw new Error('TERMENI.md: a rămas un loc necompletat');
const ver = md.match(/^Versiunea (\d+)\.(\d+)/m), arh = `v${ver[1]}-${ver[2]}`;
const corp = (nota) => `<div class="page-head"><div class="wrap"><p class="crumbs"><a href="/rsvti/">BOBO RSVTI</a> › Termeni</p></div></div><section class="sec" style="padding-top:20px"><div class="wrap prose">${nota}${markdown(md).replace(/<h1([^>]*)>(Partea[^<]*)<\/h1>/g, "<h2$1>$2</h2>")}</div></section>`;
const T = { title: 'Termeni și confidențialitate: BOBO RSVTI', description: 'Contractul de licență, termenii de vânzare, retragerea în 14 zile și confidențialitatea pentru BOBO RSVTI.' };
out('rsvti/termeni/index.html', { ...T, body: corp(`<p class="muted small"><a href="${arh}/index.html">Versiunea ${ver[1]}.${ver[2]}, pagină care nu se mai schimbă</a></p>`) });
if (!fs.existsSync(path.join(ROOT, `rsvti/termeni/${arh}/index.html`)) || process.argv.includes('--rescrie-arhiva')) out(`rsvti/termeni/${arh}/index.html`, { ...T, title: `Termeni BOBO RSVTI, versiunea ${ver[1]}.${ver[2]}`, body: corp('') });

/* ------------------------------------------------ retragerea din contract */
out('rsvti/retragere/index.html', {
  title: 'Retrage-te din contract | BOBO RSVTI',
  description: 'Retragerea din contract pentru licența BOBO RSVTI: în 14 zile de la plată, fără motiv, cu toți banii înapoi.',
  body: `${STIL}
<div class="page-head"><div class="wrap"><p class="crumbs"><a href="../index.html">BOBO RSVTI</a> › Retragere</p><h1>Retrage-te din contract aici</h1>
<p class="lead">Dacă ai cumpărat licența în ultimele 14 zile, te poți retrage fără să ne spui motivul. Primești toți banii înapoi în cel mult 14 zile. Datele tale rămân pe calculatorul tău (<a href="../termeni/index.html">termeni</a>, pct. 8).</p></div></div>
<section class="sec"><div class="wrap prose">
<form id="retragere" class="cab-form" novalidate>
  <label for="rNume">Numele tău</label><input id="rNume" type="text" autocomplete="name" required maxlength="120">
  <label for="rEmail">Adresa de email (ideal, cea folosită la plată)</label><input id="rEmail" type="email" autocomplete="email" required maxlength="254">
  <label for="rCheie">Cheia de licență (opțional)</label><input id="rCheie" type="text" autocomplete="off" spellcheck="false" maxlength="40" placeholder="BOBO-XXXX-XXXX-XXXX-XXXX">
  <label for="rData">Data plății (opțional)</label><input id="rData" type="date">
  <label for="rMesaj">Mesaj (opțional)</label><textarea id="rMesaj" maxlength="500" rows="3"></textarea>
  <p class="muted small">Prin „Confirmă retragerea” ne declari că te retragi din contractul privind licența BOBO RSVTI. Nu scrie nimic despre firmele de care te ocupi sau despre oamenii lor. Datele le folosim ca să îți rezolvăm cererea și le păstrăm 3 ani, ca dovadă (<a href="../termeni/index.html">termeni</a>, pct. 16).</p>
  <button type="submit" class="btn gold" id="rTrimite">Confirmă retragerea</button><p id="rMsg" role="status" aria-live="polite"></p>
</form>
<noscript><p>Formularul are nevoie de JavaScript. Scrie-ne la grigore.bobo.d@gmail.com că te retragi din contractul BOBO RSVTI, cu numele și emailul folosit la plată.</p></noscript>
<div id="rGata" class="card" hidden tabindex="-1"></div>
<p class="muted">Poți trimite cererea și pe email la <a href="mailto:grigore.bobo.d@gmail.com">grigore.bobo.d@gmail.com</a> sau pe WhatsApp la +40 758 078 781, cu orice formulare clară.</p>
</div></section><script src="retragere.js" defer></script>` });
console.log('genereaza-rsvti: 6 pagini, termenii', arh);
