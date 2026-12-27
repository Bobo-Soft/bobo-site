// BOBO SSM: generează paginile ssm/ (prezentare, ghid, termeni, retragere).
// Datele descărcării vin din config/ssm.json, termenii din ssm/TERMENI.md (copia lui bobo-ssm/legal/TERMENI.md).
// Rulare: node scripts/genereaza-ssm.mjs && node scripts/actualizeaza-pagini.mjs
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, pageShell } from './lib/sablon.mjs';
import { markdown } from './lib/md.mjs';
import { srcset } from './imagini-mici.mjs';

const C = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/ssm.json'), 'utf8'));
if (!process.argv.includes('--proba') && (!(C.marime_octeti > 1e6) || !/^[0-9a-f]{64}$/i.test(C.sha256) || /^0+$/.test(C.sha256))) throw new Error('config/ssm.json: completează mărimea și codul SHA-256 ale instalatorului real');
const MB = (C.marime_octeti / 1048576).toFixed(1).replace('.', ',') + ' MB';
const COS = 'https://bobobrowser.eu/api/licente/checkout/start?produs=ssm&amp;pachet=';
const out = (rel, o) => { const f = path.join(ROOT, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, pageShell({ rel, ...o })); };
const poza = (n, alt, R = '', eager = false) => `<a class="shot" href="${R}img/${n}.jpg"><img src="${R}img/${n}.jpg"${srcset(`ssm/img/${n}.jpg`, `${R}img/${n}.jpg`, 1366, eager ? 'mare' : R ? 'ghid' : 'jumatate')} width="1366" height="820" alt="${alt}"${eager ? '' : ' loading="lazy"'}></a>`;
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
:not(.faq)>details>summary{padding:9px 0;min-height:44px;box-sizing:border-box}.cab-sha{word-break:break-all;font-family:Consolas,monospace;font-size:.85rem}
.cab-form{display:grid;gap:6px;max-width:560px}.cab-form label{font-weight:600;margin-top:8px}
.cab-form input,.cab-form textarea{font:inherit;padding:10px 12px;border-radius:10px;border:1px solid var(--line);background:rgba(0,0,0,.2);color:var(--fg)}
:root[data-style="vintage"] .cab-form input,:root[data-style="vintage"] .cab-form textarea{background:rgba(255,255,255,.6)}
.cab-form .btn{justify-self:start;margin-top:10px}.cab-err,#rMsg.cab-err{color:#ffb4a8}:root[data-style="vintage"] .cab-err,:root[data-style="vintage"] #rMsg.cab-err{color:#a3261a}
.cab-conf{white-space:pre-wrap;font-size:.92rem;border:1px solid var(--line);border-radius:10px;padding:14px;max-height:420px;overflow:auto}
.cab-form[hidden],#rGata[hidden]{display:none}
.sec[id]{scroll-margin-top:90px}
</style>`;
const video = (src, titlu, poster) => src ? `<figure style="margin:26px 0"><video class="cab-video" controls preload="none" playsinline aria-label="${titlu}" poster="${poster}"><source src="${src}" type="video/mp4"></video><figcaption class="muted small">${titlu}</figcaption></figure>` : '';
const descarca = `<a class="btn gold" href="${C.url}" rel="noopener">Descarcă gratuit pentru Windows</a>`;

/* ------------------------------------------------ prezentarea */
const plan = (id, titlu, lei, eur, cine, linii, ales) => `<div class="plan${ales ? ' featured' : ''}"><h3>${titlu}</h3><p class="price">${lei} lei <span class="muted small">/ ${eur} €</span></p><p class="per">${cine}</p><ul>${linii.map((x) => `<li>${x}</li>`).join('')}</ul><div class="actions"><a class="btn ${ales ? 'gold' : 'ghost'}" href="${COS}${id}" rel="nofollow">Cumpără: ${lei} lei</a></div></div>`;
out('ssm/index.html', {
  title: 'BOBO SSM: program pentru specialiști în securitatea muncii',
  description: 'Evaluarea riscurilor, planul de prevenire, fișe de instruire, EIP, registre și termene pentru firmele tale. 299 lei o singură dată, 30 de zile gratuit.',
  body: `${STIL}
<div class="page-head"><div class="wrap">
  <div class="eyebrow">BOBO SSM · pentru specialiști și servicii externe de prevenire · Windows 10 și 11</div>
  <h1>Toate firmele de care răspunzi, cu riscurile, instruirile și termenele la zi.</h1>
  <p class="lead">Evaluezi posturile, faci planul de prevenire, completezi fișele de instruire și vezi dintr-o privire ce lipsește la fiecare firmă. Dosarele rămân pe calculatorul tău, criptate. Plătești o singură dată, fără abonament.</p>
  <p class="cab-row">${descarca} <a class="btn ghost" href="#pret">299 lei, o singură dată</a></p>
  <p class="price-line">30 de zile gratuit, cu toate funcțiile · fără card, fără cont, fără email · ${MB}</p>
  <p><a href="ghid/index.html">Cum se instalează și cum se folosește, pas cu pas</a></p>
  ${poza('dosar', 'BOBO SSM: dosarul unei firme, cu ce este la zi și ce este de rezolvat', '', true)}
  <p class="muted small">Numele și datele din imagini sunt inventate.</p>
</div></div>

<section class="sec"><div class="wrap">
  <div class="eyebrow">Confidențialitate</div>
  <h2>Datele lucrătorilor nu trec prin serverele noastre</h2>
  <div class="cab-g" style="margin-top:20px">
    <div class="card"><h3>Totul stă la tine</h3><p>CNP-uri, avize medicale, accidente: se păstrează pe calculatorul tău. Nu avem acces la nimic din ce scrii. De acolo iese numai ce tipărești, exporți sau trimiți tu. Dacă folosești testul pe WhatsApp, numele și răspunsurile lucrătorului trec prin WhatsApp. Programul are nevoie de internet la activare și apoi cel puțin o dată la 30 de zile. Când există internet, verifică licența o dată pe zi și trimite numai cheia, versiunea și codurile calculatorului. Mai întreabă GitHub dacă există o versiune nouă (<a href="termeni/index.html">termeni</a>, pct. 15).</p></div>
    <div class="card"><h3>Criptat, cu parola ta</h3><p>Firmele, lucrătorii, evaluările și fișierele atașate sunt criptate (AES-256). Încui programul cu Ctrl+L. Dacă uiți, se încuie singur după 10 minute fără activitate sau după cât alegi tu. Ai și un cod de recuperare, pe hârtie, dacă uiți parola.</p></div>
    <div class="card"><h3>Nu îți blocăm dosarele</h3><p>Dacă nu cumperi după probă, poți în continuare să deschizi, să cauți, să tipărești și să exporți tot ce ai scris. Se oprește doar adăugarea și modificarea.</p></div>
  </div>
</div></section>

<section class="sec" id="functii"><div class="wrap">
  <div class="eyebrow">Ce face</div>
  <h2>De la firma nouă la dosarul complet</h2>
  <div class="cab-duo"><div><h3>Evaluarea riscurilor pe fiecare post</h3><p>Pornești de la unul dintre cele 32 de modele de posturi sau aduni factorii din biblioteca noastră de 86. Pui gravitatea și probabilitatea, iar programul calculează nivelul fiecărui risc, al postului și al firmei. Poți trece și nivelul dinaintea măsurilor existente, și cel estimat după măsurile propuse. Cotele din modele sunt numai propuneri: pe cele adevărate le pui tu, după ce vezi locul de muncă.</p></div>${poza('evaluare', 'Evaluarea riscurilor pe un post: factori, gravitate, probabilitate și nivel de risc')}</div>
  <div class="cab-duo">${poza('plan', 'Planul de prevenire și protecție, cu măsuri, termene și responsabili')}<div><h3>Planul de prevenire vine din evaluare</h3><p>Riscurile peste limita aleasă de tine intră în plan cu un clic. Pui termenul și cine răspunde. Când treci o măsură ca realizată, termenul se închide. Planul se tipărește cu coloanele din Anexa 7 la normele aprobate prin HG 1425/2006.</p></div></div>
  <div class="cab-duo"><div><h3>Instruiri și fișe individuale</h3><p>Programul îți arată cine nu este instruit și pentru ce. Faci instruirea o dată pentru o grupă, iar ea ajunge în fișa fiecărui lucrător. La instruirea introductivă și la cea de la locul de muncă, grupa are cel mult 20 de persoane. Instructajul la locul de muncă pentru situații de urgență îl treci separat, pentru fiecare lucrător.</p><p>Fișa SSM urmează Anexa 11 la norme. Cea pentru situații de urgență urmează modelul din OMAI 712/2005, la care am adăugat data și semnătura celui care a verificat.</p><p>Ai 13 tematici de pornire: liste cu subiectele de predat, nu cursuri. Materialul de instruire îl scrii tu. Ai și programul anual de instruire și testare.</p></div>${poza('fisa', 'Fișă de instruire individuală, tipărită cu antetul biroului')}</div>
  <div class="cab-duo"><div>${poza('telefon', 'Material de instruire și test, deschise pe telefonul lucrătorului')}<p class="muted small">Materialul din imagine este un exemplu. Programul nu vine cu materiale gata scrise.</p></div><div><h3>Teste pe ecran, pe hârtie sau pe telefon</h3><p>Lucrătorul răspunde pe ecranul tău, iar restul programului rămâne încuiat cu parolă. Sau îi trimiți un fișier pe WhatsApp: materialul scris de tine și testul se deschid în telefon, fără cont și fără internet, iar răspunsurile vin înapoi ca mesaj. Nota o vezi pe loc. Ai 4 teste de pornire și le poți scrie pe ale tale.</p></div></div>
  <div class="cab-duo"><div><h3>Echipament individual de protecție</h3><p>Scrii o dată ce trebuie să primească fiecare post. Programul îți spune cui îi lipsește ceva și ce trebuie înlocuit. „Predă ce lipsește” face predările pentru toți deodată, iar fișele se tipăresc pentru semnat.</p></div>${poza('eip', 'Echipament individual de protecție: ce este de predat și ce trebuie înlocuit')}</div>
  <div class="cab-duo">${poza('termene', 'Termenele de la toate firmele, pe feluri')}<div><h3>Toate termenele într-un singur loc</h3><p>Instruiri, avize medicale, autorizații, verificări de utilaje și stingătoare, echipament de înlocuit, măsuri din plan, exerciții de evacuare, contracte. Le filtrezi pe firmă, pe fel sau pe specialist și le tipărești. Se închid singure când treci în dosar ce s-a făcut.</p></div></div>
  <div class="cab-duo"><div><h3>Accidente și registre</h3><p>După felul evenimentului, programul îți arată pașii și termenele: comunicarea, cercetarea, dosarul, asigurătorul. La termenele în zile lucrătoare, programul sare peste sâmbete și duminici, dar nu și peste sărbătorile legale. Dacă pică o sărbătoare, recalculezi tu termenul. Cele patru registre de evidență urmează rubricile din Anexele 15, 16, 17 și 18 la norme. Se numerotează singure, iar o poziție greșită se îndreaptă ori se anulează cu motiv, nu dispare.</p></div>${poza('registre', 'Registrul unic de evidență a accidentelor ușoare, pe firmă')}</div>
  <div class="cab-duo">${poza('documente', 'Șabloane: contract, decizii, instrucțiuni proprii')}<div><h3>29 de șabloane pe care le adaptezi</h3><p>Contract de servicii, acord GDPR, decizii ale angajatorului, instrucțiuni proprii, permis de lucru cu foc, documente pentru cercetarea unui eveniment. Se completează cu datele firmei și ies pe hârtie sau în Word. Programul îți arată și ce acte de bază lipsesc, după numărul de lucrători și cum este organizată prevenirea. Lista nu cuprinde toate obligațiile firmei.</p></div></div>
  <div class="cab-duo"><div><h3>Tipărit cu antetul tău</h3><p>Planul, fișele, deciziile și facturile ies cu numele, sigla și culoarea biroului. Dintr-un clic tipărești dosarul firmei, cu cuprins. Registrele de accidente se tipăresc separat, fără antet, cu copertă și pagini numerotate.</p><p>Pentru fiecare firmă poți alege ca actele ei, inclusiv deciziile angajatorului, să iasă cu antetul firmei sau fără antet.</p></div>${poza('plan-tiparit', 'Plan de prevenire și protecție tipărit cu antetul biroului')}</div>
  <div class="cab-duo">${poza('calendar', 'Calendarul pe săptămână, cu vizitele la firme')}<div><h3>Vizite, abonamente, facturi</h3><p>Programezi vizitele pe specialiști, cu sărbătorile legale marcate. La vizită bifezi una dintre cele 8 liste de verificare, iar ce nu este în regulă treci în plan cu un clic. Vizitele din abonament se scad singure. Faci chitanțe, proforme și facturi; fișierul e-Factura (XML) îl încarci tu în SPV.</p></div></div>
  <div class="cab-duo"><div><h3>Arată cum vrei tu</h3><p>Pornește în mov și auriu, culorile BOBO. Alegi din 8 teme sau îți pui singur culoarea fundalului, a scrisului și a butoanelor, mărimea literelor și fontul. Fiecare coleg își alege culorile lui.</p></div>${poza('culori', 'Culorile programului: teme gata făcute și culori alese de tine')}</div>
  <h3 style="margin-top:44px">Și încă</h3>
  <ul>
    <li>avizele de la medicina muncii, cu fișa de identificare a factorilor de risc propusă din evaluare</li>
    <li>utilaje și instalații, cu istoricul verificărilor</li>
    <li>zone cu risc ridicat și specific, substanțe periculoase, exerciții de evacuare</li>
    <li>reprezentanții lucrătorilor și ședințele comitetului (CSSM)</li>
    <li>controalele ITM, ISU, DSP sau ISCIR, cu măsurile dispuse și termenele lor</li>
    <li>datele pentru raportul semestrial al serviciului extern către ITM, adunate din vizite, evenimente și controale</li>
    <li>când un lucrător își schimbă postul, îți arată ce instruire, echipament și aviz îi trebuie</li>
    <li>import de firme și de lucrători din Excel (CSV) și export complet al datelor, oricând</li>
    <li>conturi pentru colegi și recepție; recepția nu vede lucrătorii, evaluările și instruirile</li>
    <li>căutare în tot biroul cu Ctrl+K</li>
    <li>copie zilnică pe calculator (ultimele 30 de zile de lucru, fără fișierele atașate) și, după ce alegi folderul, una completă pe stick sau pe disc extern, la închidere</li>
  </ul>
</div></section>

<section class="sec" id="video"><div class="wrap">
  <div class="eyebrow">Pe scurt</div>
  <h2>Vezi programul la lucru</h2>
  <div class="cab-reel">
    ${[['1', 'O firmă, de la evaluare la fișa de instruire'], ['2', 'Ce lipsește la fiecare firmă, dintr-o privire']].map(([n, t]) => `<figure><video class="cab-video" controls preload="none" playsinline aria-label="${t}" poster="video/reel-${n}.jpg" width="1080" height="1920"><source src="video/reel-${n}.mp4" type="video/mp4"></video><figcaption class="muted small">${t}</figcaption></figure>`).join('\n    ')}
  </div>
  <p>Filmele întregi, cu <a href="ghid/index.html#instalare">instalarea</a> și cu <a href="ghid/index.html#lucru">o firmă de la început la sfârșit</a>, sunt în ghid.</p>
</div></section>
<section class="sec" id="pret"><div class="wrap">
  <div class="eyebrow">Preț</div>
  <h2>O singură plată. Fără abonament.</h2>
  <p class="lead">Încerci 30 de zile gratuit, cu toate funcțiile. Dacă îți place, plătești o dată și folosești versiunea cumpărată fără limită de timp. Numărul de firme și de lucrători nu este limitat de licență.</p>
  <p class="note"><strong>BOBO SSM merge numai pe calculator, cu Windows 10 sau 11.</strong> Nu se instalează pe telefon, pe tabletă sau pe Mac. Poți plăti și de pe telefon: primești cheia pe email și o folosești la calculator.</p>
  <div class="cab-pret">
    ${plan('1', 'Un specialist', 299, 59, 'licență pe viață, cel mult 3 calculatoare', ['Toate funcțiile', 'De exemplu birou, acasă și laptop, fiecare cu datele lui', 'Toate actualizările versiunii 1'], true)}
    ${plan('3', '3 specialiști', 699, 139, 'licență pe viață, cel mult 9 calculatoare', ['Colegii lucrează pe rând, pe același calculator. Pe calculatoare diferite, fiecare are datele lui: programul nu le unește.', '233 lei de specialist', 'O singură cheie pentru birou', 'Toate actualizările versiunii 1'])}
    ${plan('5', '5 specialiști', 999, 199, 'licență pe viață, cel mult 15 calculatoare', ['Colegii lucrează pe rând, pe același calculator. Pe calculatoare diferite, fiecare are datele lui: programul nu le unește.', 'Sub 200 lei de specialist', 'O singură cheie pentru birou', 'Toate actualizările versiunii 1'])}
    ${plan('duo', 'SSM + Transcriere', 399, 79, '1 specialist, cel mult 3 calculatoare, aceleași pentru ambele programe', ['BOBO SSM, pe viață', '<a href="../transcriere/index.html">BOBO Transcriere</a>, pe viață: scrie textul din înregistrări, pe calculatorul tău', 'Bun pentru ședințe și instruiri înregistrate cu acordul participanților', 'Retragerea în 14 zile privește pachetul întreg'])}
  </div>
  <p style="margin-top:22px"><strong>„Pe viață”</strong> înseamnă că folosești versiunea 1 și actualizările ei fără limită de timp. O versiune 2, dacă apare, poate avea alt preț. Versiunea 1 merge mai departe.</p>
  <p class="guarantee" style="margin-top:22px"><strong>Ai 14 zile în care te poți retrage și primești toți banii înapoi, fără să spui motivul.</strong> Prețurile sunt cu TVA inclus: în lei dacă plătești din România, în euro din alte țări. Plata se face prin Stripe; pe pagina de plată vezi prețul final înainte să plătești. Cheia apare imediat după plată și o trimitem și pe email. Actualizări gratuite, inclusiv de securitate, cel puțin până la 31 decembrie 2029.</p>
  <p class="muted small">Fiecare calculator își ține propriile date; programul nu le sincronizează între calculatoare. Licența se verifică pe internet cel puțin o dată la 30 de zile; altfel programul trece pe „doar citire” până la următoarea conectare. Consumatorii au și garanția legală de conformitate (OUG 141/2021). Vânzător: Denciuț Grigore Bogdan I.I., str. Miron Costin nr. 2A, Baia Mare, Reg. Com. F24/262/2020, CUI 42531849, telefon +40 758 078 781, email grigore.bobo.d@gmail.com. Documentul de plată îl primești pe email de la Stripe (Link). Noi nu emitem factură, iar CUI-ul firmei tale poate să nu apară pe document. În pachete se numără numai specialiștii, nu și conturile de recepție. Prin plată accepți <a href="termeni/index.html">termenii</a>. <a href="retragere/index.html">Retrage-te din contract aici</a>.</p>
</div></section>

<section class="sec"><div class="wrap">
  <div class="eyebrow">Sincer</div>
  <h2>Ce nu face</h2>
  <ul>
    <li>Nu evaluează riscurile în locul tău și nu garantează rezultatul unui control. Îți dă liste, calcule și formulare; la fața locului mergi tu.</li>
    <li>Nu îți dă o abilitare și nu verifică dacă ai pregătirea cerută de lege.</li>
    <li>Nu urmărește absențele lucrătorilor. După o absență lungă, instruirea suplimentară o adaugi tu.</li>
    <li>Semnătura pe ecran este o imagine, nu o semnătură electronică calificată. Fișele se tipăresc și se semnează de mână.</li>
    <li>Nu este o platformă online. Lucrătorii nu au cont, iar răspunsurile la teste vin ca mesaj.</li>
    <li>Nu ține la zi aceleași date pe mai multe calculatoare. Dacă mai mulți colegi lucrează în același timp pe calculatoare diferite, nu este programul potrivit.</li>
    <li>Nu merge pe Mac sau în browser.</li>
    <li>Nu trimite singur facturile la ANAF, nu se leagă la casa de marcat și nu calculează impozite.</li>
  </ul>
  <p class="muted small">BOBO SSM este un produs independent al Denciuț Grigore Bogdan I.I. Nu este realizat, aprobat sau recomandat de Inspecția Muncii, de Ministerul Muncii, de Inspectoratul General pentru Situații de Urgență sau de INCDPM.</p>
</div></section>

<section class="sec" id="surse"><div class="wrap">
  <h2>Pe ce ne-am bazat</h2>
  <ul>
    <li>Pentru instruire, planul de prevenire, evenimente, registre și anexe: Legea 319/2006, cu modificările până la Legea 208/2021, și normele aprobate prin HG 1425/2006, cu modificările până la HG 259/2022. Așa apăreau pe Portalul Legislativ la 24 decembrie 2026. Actele mai noi le verifici tu.</li>
    <li>OMAI 712/2005 pentru instruirea în situații de urgență și HG 355/2007 pentru fișa de identificare a factorilor de risc.</li>
    <li>Legea nu impune o metodă de evaluare. Programul propune o grilă gravitate și probabilitate, după metoda INCDPM. Nu este aprobat de INCDPM. Limita de la care un risc intră în plan pornește de la 3,5; este o alegere, nu o cerință legală, și o poți schimba.</li>
    <li>Listele de factori de risc, măsurile, tematicile, testele și șabloanele sunt scrise de noi, ca punct de plecare. Nu sunt complete și nu cunosc locul de muncă real.</li>
  </ul>
  <p class="muted small">Am comparat textele la 24 decembrie 2026 cu forma consolidată de pe Portalul Legislativ al Ministerului Justiției, <a href="https://legislatie.just.ro" rel="noopener">legislatie.just.ro</a>. Nu am deschis paginile scanate din Monitorul Oficial. Legea se schimbă: verifici textul în vigoare înainte să te bazezi pe un termen.</p>
</div></section>

<section class="sec" id="intrebari"><div class="wrap faq">
  <h2>Întrebări frecvente</h2>
  <details><summary>Sunt angajator, nu firmă de SSM. Îmi folosește?</summary><p>Da, dacă ții singur evidența sau ai un lucrător desemnat: treci o singură firmă, a ta. Dacă legea îți cere un serviciu extern sau o persoană cu o anumită pregătire, programul nu le înlocuiește.</p></details>
  <details><summary>Câte firme și câți lucrători pot trece?</summary><p>Licența nu pune o limită. Noi am încercat cu date inventate, nu cu un birou real; dacă ai sute de firme, folosește cele 30 de zile de probă cu volumul tău.</p></details>
  <details><summary>Ce se întâmplă după cele 30 de zile de probă?</summary><p>Programul trece pe „doar citire”. Deschizi, cauți, tipărești și exporți tot ce ai scris, dar nu mai poți adăuga sau modifica. Când introduci cheia de licență, continui de unde ai rămas.</p></details>
  <details><summary>Pot aduce lucrătorii din Excel?</summary><p>Da. Salvezi lista ca CSV și, înainte de import, alegi ce coloană merge unde. La lucrători: numele, postul, marca, CNP-ul, data nașterii, data angajării și a plecării, domiciliul și telefonul. La firme: denumirea, CUI-ul, numărul de la registrul comerțului, CAEN, adresa, contactul, reprezentantul, telefonul, emailul, numărul de lucrători și data contractului. Evaluările din alte programe nu se importă, dar le poți atașa ca fișiere.</p></details>
  <details><summary>Pot folosi altă metodă de evaluare?</summary><p>Grila din program este după metoda INCDPM: gravitate de la 1 la 7 și probabilitate de la 1 la 6. Programul nu este aprobat de INCDPM. Limita o schimbi, factorii îi scrii cum vrei. Dacă folosești o metodă cu alt calcul, atașezi evaluarea ta ca fișier și treci în plan măsurile din ea.</p></details>
  <details><summary>Fișierul pentru telefon este criptat?</summary><p>Nu. Cuprinde materialul, testul, numele firmei și al biroului tău și, dacă îl lași completat, telefonul la care vin răspunsurile. Nu cuprinde lista de lucrători și nici răspunsurile corecte. Lucrătorul își scrie singur numele.</p></details>
  <details><summary>Dacă se strică laptopul, pierd datele?</summary><p>Nu, dacă ai o copie pe un stick sau pe un disc extern. În Setări, la Copii de siguranță, alegi folderul, iar programul pune acolo o copie completă și criptată la fiecare închidere. Pe calculatorul nou instalezi programul și deschizi copia cu parola ta.</p></details>
  <details><summary>Ce fac dacă uit parola?</summary><p>Folosești codul de recuperare pe care îl primești la început. Păstrează-l pe hârtie. Dacă le pierzi pe amândouă, nimeni nu mai poate deschide datele, nici noi.</p></details>
  <details><summary>Pot lucra pe două calculatoare?</summary><p>Licența merge pe cel mult 3 calculatoare, dar fiecare își ține datele lui. Ca să treci pe altul, duci copia de siguranță. Nu lucra în paralel pe două calculatoare la aceleași firme.</p></details>
  <details><summary>Suntem mai mulți specialiști. Merge?</summary><p>Da, pe același calculator. Fiecare coleg are contul lui: administrator, specialist sau recepție. Drepturile împart munca în program, dar nu sunt o criptare separată pentru fiecare. Pentru mai mulți specialiști alegi pachetul de 3 sau de 5.</p></details>
  <details><summary>Ce se întâmplă dacă opriți serverul de licențe?</summary><p>Publicăm înainte o versiune care merge fără el. Scrie și în <a href="termeni/index.html">termeni</a>, la pct. 4.</p></details>
  <details><summary>De ce îmi arată Windows un avertisment la instalare?</summary><p>Programul este nou și nu are încă un certificat Windows plătit, așa că SmartScreen avertizează. Apeși „Mai multe informații”, apoi „Executare în orice caz”. Poți verifica fișierul descărcat după codul SHA-256 din <a href="ghid/index.html#instalare">ghid.</a></p></details>
  <details><summary>Primesc factură?</summary><p>Nu de la noi. Plata o încasează Stripe, prin Link, și tot de acolo primești pe email documentul de plată. CUI-ul firmei tale poate să nu apară pe el. Dacă îți trebuie neapărat factură cu CUI, întreabă-ți contabilul înainte să cumperi dacă îi ajunge un astfel de document.</p></details>
  <details><summary>Pot primi banii înapoi?</summary><p>Da, în 14 zile de la plată, fără motiv, și dacă ai cumpărat pe firmă. Cel mai simplu este pe pagina <a href="retragere/index.html">Retrage-te din contract aici.</a> Primești toți banii în cel mult 14 zile.</p></details>
</div></section>

<section class="sec" id="descarca"><div class="wrap">
  <h2>Încearcă-l cu o firmă inventată</h2>
  <p class="lead">Instalezi, treci o firmă de probă cu doi lucrători, alegi un model de post, îi faci evaluarea și planul. Așa vezi dacă ți se potrivește.</p>
  <p class="cab-row">${descarca} <a class="btn ghost" href="ghid/index.html">Ghidul pas cu pas</a></p>
  <p class="muted small">Versiunea ${C.versiune} · ${MB} · Windows 10 sau 11, pe 64 de biți · SHA-256: <span class="cab-sha">${C.sha256}</span></p>
  <p class="muted small">Ghiduri gratuite: <a href="ghiduri/fisa-de-instruire-individuala-ssm/index.html">fișa de instruire</a> · <a href="ghiduri/evaluarea-riscurilor-plan-de-prevenire/index.html">evaluarea riscurilor și planul</a> · <a href="ghiduri/documente-ssm-firma-mica/index.html">documentele unei firme mici</a> · <a href="ghiduri/cine-se-ocupa-de-ssm-in-firma/index.html">cine se ocupă de SSM</a></p>
</div></section>` });

/* ------------------------------------------------ ghidul */
out('ssm/ghid/index.html', {
  title: 'Ghid BOBO SSM: instalare și folosire pas cu pas',
  description: 'Cum instalezi BOBO SSM, cum adaugi firma și lucrătorii, cum faci evaluarea riscurilor, planul de prevenire, instruirile și copia de siguranță.',
  body: `${STIL}
<div class="page-head"><div class="wrap">
  <p class="crumbs"><a href="../index.html">BOBO SSM</a> › Ghid</p>
  <h1>De la instalare la prima firmă cu dosarul la zi</h1>
  <p class="lead">Începi cu primele trei capitole. Restul îl citești când ai nevoie.</p>
  <p><a href="#instalare">Instalare</a> · <a href="#pornire">Prima pornire</a> · <a href="#pregatire">Antet și servicii</a> · <a href="#lucru">O firmă, pas cu pas</a> · <a href="#instruiri">Instruiri și teste</a> · <a href="#eip">EIP, medicina muncii, utilaje</a> · <a href="#evenimente">Accidente și registre</a> · <a href="#vizite">Vizite</a> · <a href="#bani">Bani</a> · <a href="#colegi">Colegii</a> · <a href="#copii">Copii de siguranță</a> · <a href="#licenta">Licența</a> · <a href="#probleme">Dacă nu merge</a></p>
</div></div>
<section class="sec" id="instalare"><div class="wrap prose">
  <h2>1. Instalarea</h2>
  ${video(C.video_instalare, 'Instalarea și prima pornire', '../img/azi.jpg')}
  <ol class="cab-pasi">
    <li><b>Descarcă programul.</b> <p>${descarca}</p><p class="muted small">${C.fisier}, ${MB}. Windows 10 sau 11, pe 64 de biți.</p></li>
    <li><b>Deschide fișierul descărcat.</b> Windows poate arăta o fereastră albastră: „Windows v-a protejat PC-ul”. Apare la programele noi, fără certificat plătit. Apasă <b>Mai multe informații</b>, apoi <b>Executare în orice caz</b>.</li>
    <li><b>Mergi înainte până la capăt.</b> Nu îți trebuie parolă de administrator. Dacă Windows nu are componenta WebView2, instalatorul o ia de la Microsoft, deci ai nevoie de internet.</li>
    <li><b>Pornește programul</b> din meniul Start: BOBO SSM.</li>
  </ol>
  <details><summary>Vrei să verifici fișierul?</summary><p>Din meniul Start deschizi „PowerShell”, lipești rândul de mai jos și apeși Enter.</p><p><code style="overflow-wrap:anywhere">Get-FileHash "$env:USERPROFILE\\Downloads\\${C.fisier}"</code></p><p>Codul trebuie să fie acesta (literele mari sau mici nu contează):</p><p class="cab-sha">${C.sha256}</p><p>Dacă este altul, nu instala fișierul și scrie-ne.</p></details>
</div></section>
<section class="sec" id="pornire"><div class="wrap prose">
  <h2>2. Prima pornire</h2>
  <ol class="cab-pasi">
    <li><b>Pornește proba.</b> Citești termenii și bifezi „Am citit și accept Termenii.” și „Sunt de acord cu citirea și trimiterea acestor coduri.” Codurile sunt ale calculatorului și țin evidența probei și a licenței. Apoi apeși „Pornește proba”. Proba are nevoie de internet doar acum. Cu licență, programul poate lucra fără internet cel mult 30 de zile la rând. Când există internet, licența se verifică singură, o dată pe zi. Nimic despre firme sau lucrători nu se trimite.</li>
    <li><b>Nu ești de acord cu citirea codurilor?</b> Apeși „Nu sunt de acord: mergi mai departe doar cu citire”. Atunci programul nu trimite nimic, dar proba nu pornește și nu poți face un birou nou. Poți deschide o copie de siguranță, o poți citi, tipări și exporta. Dacă pe calculator există deja date, butonul se numește „Nu sunt de acord: deschide dosarele doar pentru citire”. Te poți răzgândi oricând: apeși „Vezi termenii și dă acordul”.</li>
    <li><b>Creează biroul.</b> Scrii numele, alegi o parolă de cel puțin 10 caractere (o propoziție scurtă e foarte bună) și culorile.</li>
    <li><b>Tipărește codul de recuperare</b> și pune-l sub cheie, nu lângă calculator. Este singura cale de a intra dacă uiți parola.</li>
  </ol>
  <p class="notice">Fă-ți mâna pe o firmă inventată, dar nu emite facturi de probă: o factură emisă se poate doar storna, iar o poziție din registru nu se șterge, doar se anulează. Dacă vrei să încerci tot, fă un birou separat: Ctrl+L, apoi „Alte opțiuni” → „Adaugă alt birou”.</p>
</div></section>
<section class="sec" id="pregatire"><div class="wrap prose">
  <h2>3. Antetul și serviciile</h2>
  <ol class="cab-pasi">
    <li><b>Setări → Birou și antet.</b> Scrie denumirea, numele tău, calitatea și certificatele. Apasă „Pune sigla” și alege imaginea. La sfârșit apasă „Salvează”.</li>
    <li><b>Alt antet pentru o firmă?</b> Actele ies cu antetul biroului tău, și deciziile angajatorului. Ca să schimbi, deschizi dosarul firmei, apeși „Modifică datele” și, la „Antetul actelor tipărite pentru firmă”, alegi „Al firmei, cu sigla ei” sau „Fără antet”.</li>
    <li><b>Setări → Servicii.</b> Adaugă ce oferi, cu preț și durată: vizită lunară, evaluare, instruire.</li>
    <li><b>Setări → Facturare și registre.</b> Dacă ai deja facturi și chitanțe, scrie numărul de la care continui.</li>
    <li><b>Documente → Șabloane.</b> Citește contractul, acordul GDPR și deciziile și adaptează-le. Pentru efectele lor juridice întreabă un jurist.</li>
  </ol>
  ${poza('documente', 'Documente, fila Șabloane', '../')}
</div></section>
<section class="sec" id="lucru"><div class="wrap prose">
  <h2>4. O firmă, de la început la sfârșit</h2>
  ${video(C.video_folosire, 'O firmă în BOBO SSM', '../img/dosar.jpg')}
  <ol class="cab-pasi">
    <li><b>Firmă nouă.</b> Denumirea, CUI, reprezentantul, codul CAEN și cum este organizată prevenirea. Mai multe firme deodată aduci cu „Import din Excel (CSV)”.</li>
    <li><b>Posturile.</b> Fila „Posturi” → „Post nou”. Dacă pornești de la un model, vin și sarcina, echipamentul de protecție și riscurile propuse.</li>
    <li><b>Lucrătorii.</b> Fila „Lucrători” → „Lucrător nou” sau import din Excel. Fiecare are un post și o dată de angajare; de la ele pornesc termenele.</li>
    <li><b>Evaluarea.</b> În dreptul postului apeși „Evaluează”. Mergi la locul de muncă, treci gravitatea și probabilitatea fiecărui factor, scoți ce nu se potrivește, adaugi ce lipsește. „Încheie evaluarea” o îngheață cu data ei. Când se schimbă ceva, apeși „Reia evaluarea”.</li>
    <li><b>Planul.</b> Fila „Plan de prevenire” → „Adu-le din evaluări”. Verifici măsurile, termenele și cine răspunde. „Tipărește” scoate planul în format lat.</li>
    <li><b>Actele.</b> În „Sumar”, la „Acte de făcut”, vezi ce acte de bază lipsesc, după numărul de lucrători și cum este organizată prevenirea. Lista nu cuprinde toate obligațiile firmei. „Fă-l” deschide șablonul completat cu datele ei.</li>
    <li><b>Ce urmează.</b> „De rezolvat” adună lipsurile și termenele până peste 30 de zile. Aceeași listă, pentru toate firmele, este în „Termene”.</li>
    <li><b>Dosarul întreg.</b> Fila „Date și acces” → „Tipărește dosarul complet”. Registrele le tipărești din „Registre”, iar fișierele atașate le iei cu „Exportă toate datele”.</li>
    <li><b>Pleci de la birou?</b> Ctrl+L încuie programul. Ce ai început rămâne ca ciornă. Cu Ctrl+K cauți o firmă sau un lucrător.</li>
  </ol>
  <p class="notice">Când cineva își schimbă postul, modifici postul în fișa lui. Programul te întreabă dacă s-a mutat azi sau dacă postul era trecut greșit, ca istoricul instruirilor să rămână corect.</p>
  ${poza('evaluare', 'Evaluarea riscurilor pe un post', '../')}
</div></section>
<section class="sec" id="instruiri"><div class="wrap prose">
  <h2>5. Instruiri și teste</h2>
  <ol class="cab-pasi">
    <li><b>Vezi cine are nevoie.</b> Fila „Instruiri” → „De făcut”. „Fă instruirea” deschide o instruire cu oamenii deja bifați: cel mult 20 la instruirea introductivă și la cea de la locul de muncă.</li>
    <li><b>Completezi.</b> Alegi tematica, treci cine a instruit și cine a verificat. La locul de muncă și periodic instruiește conducătorul direct al locului de muncă. Pentru situații de urgență, instructajul la locul de muncă îl treci separat, pentru fiecare lucrător. Tematicile din program sunt liste cu subiecte, nu cursuri: materialul îl scrii tu.</li>
    <li><b>Tipărești fișele.</b> „Fișe individuale” → bifezi lucrătorii → „Tipărește fișele SSM” sau „Tipărește situații de urgență”. Se completează singure din instruiri și se semnează de mână.</li>
    <li><b>Testul pe ecran.</b> Fila „Teste” → alegi testul și lucrătorul → „Dă-i lucrătorului să completeze pe ecran”. Ca să te întorci în program scrii parola.</li>
    <li><b>Testul pe telefon.</b> „Fișier pentru telefon” salvează un fișier pe care îl trimiți pe WhatsApp sau pe email. Pe unele telefoane trebuie întâi salvat în fișiere, apoi deschis. Mesajul primit îl lipești la „Răspunsuri primite de pe telefon”.</li>
  </ol>
  <p class="notice">Fișa electronică este admisă numai în condițiile din lege (Legea 319/2006, art. 21, și norme, art. 81). Semnătura desenată în program nu este semnătură calificată. Cel mai sigur tipărești și semnați de mână. Materialul trimis pe telefon completează instruirea, nu o înlocuiește.</p>
  ${poza('instruire', 'O instruire cu tematică, participanți și semnătură pe ecran', '../')}
</div></section>
<section class="sec" id="eip"><div class="wrap prose">
  <h2>6. Echipament de protecție, medicina muncii, utilaje</h2>
  <ol class="cab-pasi">
    <li><b>Normativul.</b> În post, fila „Echipament de protecție”, scrii ce primește lucrătorul și la câte luni se schimbă.</li>
    <li><b>Predarea.</b> Fila „Echipament EIP” → „Predă ce lipsește”, apoi „Tipărește fișele” pentru semnat.</li>
    <li><b>Avizele.</b> Fila „Medicina muncii” → „Aviz nou”: data, avizul și următorul control. Aici stau numai avizul și termenele; diagnosticele rămân la medic.</li>
    <li><b>Utilajele.</b> Fila „Utilaje și verificări”: fiecare are intervalul lui, iar rezultatele verificărilor se păstrează.</li>
  </ol>
  ${poza('eip', 'Ce echipament este de predat și ce trebuie înlocuit', '../')}
</div></section>
<section class="sec" id="evenimente"><div class="wrap prose">
  <h2>7. Accidente și registre</h2>
  <ol class="cab-pasi">
    <li><b>Eveniment nou.</b> Fila „Accidente”: felul, victima, împrejurările și zilele de incapacitate. Programul îți arată pașii și termenele pentru felul ales.</li>
    <li><b>Registrul.</b> „Trece în registru” completează poziția din datele evenimentului. În „Registre” alegi firma și tipărești.</li>
    <li><b>Ai deja un registru pe hârtie?</b> „Continui un registru de pe hârtie?” pornește numerotarea de unde ai rămas.</li>
  </ol>
  <p class="notice">Comunicarea la inspectoratul teritorial de muncă o faci tu, de îndată. Programul nu trimite nimic. La termenele în zile lucrătoare, programul sare peste sâmbete și duminici, dar nu și peste sărbătorile legale. Dacă pică o sărbătoare, recalculezi tu termenul.</p>
</div></section>
<section class="sec" id="vizite"><div class="wrap prose">
  <h2>8. Vizite și programări</h2>
  <p>În „Calendar” apeși „Programare nouă” sau pe ora dorită. După vizită apeși „A avut loc” pe ecranul „Azi” sau deschizi programarea din calendar și apeși „Vizita a avut loc”. În vizită alegi o listă de verificare și bifezi; ce nu este în regulă îl poți trece direct în planul firmei. „Export pentru telefon” scoate un fișier pentru calendarul telefonului tău.</p>
  <p>Pentru serviciile externe, „Rapoarte” adună din vizite, evenimente și controale datele pentru raportul semestrial. Îl verifici, îl completezi și îl depui tu.</p>
</div></section>
<section class="sec" id="bani"><div class="wrap prose">
  <h2>9. Abonamente, chitanțe și facturi</h2>
  <ol class="cab-pasi">
    <li><b>Abonament.</b> În dosar, fila „Plăți” → „Vinde pachet sau abonament”. Vizitele se scad singure.</li>
    <li><b>Încasarea.</b> „Încasare nouă”, apoi chitanță sau factură, cu antetul tău.</li>
    <li><b>e-Factura.</b> În „Financiar”, în dreptul facturii, apeși „e-Factura” și salvezi fișierul XML, pe care îl încarci tu în SPV. Programul nu trimite nimic la ANAF.</li>
    <li><b>Ai greșit?</b> O factură emisă nu se modifică. Apeși „Stornează” și faci alta.</li>
  </ol>
  <p class="notice">Obligațiile și termenele (e-Factura, TVA, casa de marcat) depind de forma în care lucrezi și se schimbă. Confirmă totul cu contabilul tău.</p>
</div></section>
<section class="sec" id="colegi"><div class="wrap prose">
  <h2>10. Colegii</h2>
  <p>În Setări → Echipa scrii specialiștii, cu programul lor și cu partea care li se cuvine. În Setări → Conturi le faci câte un cont, pe același calculator: administrator, specialist sau recepție. Recepția vede programările, datele de contact și plățile, nu lucrătorii, evaluările și instruirile. Specialistul nu vede „Financiar” și „Rapoarte” și nu schimbă setările biroului, așa că raportul semestrial îl scoate administratorul. Fiecare intră cu parola lui și își alege culorile.</p>
  <p class="notice">Drepturile împart munca în program, dar nu sunt o criptare separată pentru fiecare. Dă conturi numai celor obligați la confidențialitate.</p>
</div></section>
<section class="sec" id="copii"><div class="wrap prose">
  <h2>11. Copiile de siguranță</h2>
  <ol class="cab-pasi">
    <li><b>Alege un loc în afara calculatorului.</b> Setări → Copii de siguranță → „Alege folderul”: un stick sau un disc extern. Un folder sincronizat online merge și el, dar citește întâi ce scrie acolo despre informarea firmelor și contractul cu furnizorul. La fiecare închidere, programul pune acolo o copie completă și criptată. Rămân ultimele 10 și câte una pe lună, timp de un an.</li>
    <li><b>Ai șters ceva din greșeală?</b> Uită-te întâi în „Coș” și apasă „Refă”. Numai dacă nu este acolo: încui programul (Ctrl+L), apoi „Alte opțiuni” → „Revino la o stare anterioară”, scrii parola din ziua acelei copii și apeși „Revino aici” în dreptul uneia dintre ultimele 30 de zile de lucru. Atenție: tot biroul revine la acea stare, iar ce ai scris după aceea nu mai apare. Starea de acum se păstrează în aceeași listă, ca să te poți întoarce.</li>
    <li><b>Calculator nou.</b> Instalezi programul. Pe primul ecran apeși „Am deja o cheie”, bifezi cele două acorduri, scrii cheia și apeși „Activează”. Dacă ești încă în probă, apeși „Pornește proba”. Pe ecranul „Bine ai venit!” nu crea alt birou: apeși „Am deja o copie de siguranță”, apoi „Deschide o copie de siguranță (.bobossm)”, alegi fișierul de pe stick, scrii parola din ziua copiei și apeși „Restaurează”. La sfârșit compari ultimele numere de facturi, de chitanțe și din registre cu hârtiile.</li>
  </ol>
  <p class="notice"><b>O copie de pe același calculator nu te ajută dacă se strică discul sau se fură laptopul.</b> Pune una pe un stick chiar din prima zi.</p>
</div></section>
<section class="sec" id="licenta"><div class="wrap prose">
  <h2>12. Licența</h2>
  <p>După plată, cheia apare pe loc pe pagina de confirmare. O copiezi și o pui în Setări → Licență → „Activează”. O trimitem și pe email. Descarcă și fișierul cu confirmarea comenzii.</p>
  <p>Schimbi calculatorul? Pe cel vechi apeși „Mută pe alt calculator” și locul se eliberează. Dacă s-a stricat, ne scrii și îl eliberăm noi.</p>
  <p><a class="btn gold" href="../index.html#pret">Vezi prețurile</a></p>
</div></section>
<section class="sec" id="probleme"><div class="wrap prose">
  <h2>13. Dacă nu merge</h2>
  <ul>
    <li><b>Antivirusul oprește instalarea.</b> Verifică întâi codul SHA-256 de la <a href="#instalare">Instalare</a>, apoi scrie-ne ce mesaj ai primit.</li>
    <li><b>„Doar citire”.</b> Proba s-a terminat, licența nu s-a mai putut verifica de 30 de zile, licența a fost anulată, ceasul calculatorului a fost dat înapoi sau ai retras acordul. În Setări → Licență scrie care este cauza.</li>
    <li><b>Programul s-a închis și a cerut parola în timpul tipăririi.</b> Fereastra de tipărire a rămas deschisă mai mult decât timpul ales la „Încuiere automată”. Ce începuseși este păstrat; deschizi biroul și tipărești din nou.</li>
    <li><b>O eroare care se repetă.</b> Ne poți trimite fișierul <code>jurnal-erori.txt</code>. Îl găsești dacă scrii <code>%LocalAppData%\\BoboSoft\\SSM</code> în bara de adrese din Explorer. Cuprinde ora, comanda și felul erorii, fără date despre firme sau lucrători.</li>
    <li><b>Vrei PDF, nu hârtie.</b> La imprimantă alegi „Salvare ca PDF”.</li>
    <li><b>Dezinstalare.</b> Se face din Windows. Datele biroului rămân pe calculator. O firmă se șterge definitiv din „Coș”, înainte de dezinstalare. Dacă dai sau vinzi calculatorul, scrie-ne: îți spunem ce folder se șterge.</li>
  </ul>
  <p>Scrie-ne la <a href="mailto:grigore.bobo.d@gmail.com">grigore.bobo.d@gmail.com</a> sau pe <a href="https://wa.me/40758078781" rel="noopener">WhatsApp</a>. Te rugăm să nu trimiți date despre firme sau lucrători și nici capturi în care se văd nume.</p>
</div></section>` });

/* ------------------------------------------------ termenii: versiunea curentă și arhiva ei */
const md = fs.readFileSync(path.join(ROOT, 'ssm/TERMENI.md'), 'utf8');
if (md.includes('{{')) throw new Error('TERMENI.md: a rămas un loc necompletat');
const ver = md.match(/^Versiunea (\d+)\.(\d+)/m), arh = `v${ver[1]}-${ver[2]}`;
const corp = (nota) => `<div class="page-head"><div class="wrap"><p class="crumbs"><a href="/ssm/">BOBO SSM</a> › Termeni</p></div></div><section class="sec" style="padding-top:20px"><div class="wrap prose">${nota}${markdown(md).replace(/<h1([^>]*)>(Partea[^<]*)<\/h1>/g, "<h2$1>$2</h2>")}</div></section>`;
const T = { title: 'Termeni și confidențialitate: BOBO SSM', description: 'Contractul de licență, termenii de vânzare, retragerea în 14 zile și confidențialitatea pentru BOBO SSM.' };
out('ssm/termeni/index.html', { ...T, body: corp(`<p class="muted small"><a href="${arh}/index.html">Versiunea ${ver[1]}.${ver[2]}, pagină care nu se mai schimbă</a></p>`) });
if (!fs.existsSync(path.join(ROOT, `ssm/termeni/${arh}/index.html`)) || process.argv.includes('--rescrie-arhiva')) out(`ssm/termeni/${arh}/index.html`, { ...T, title: `Termeni BOBO SSM, versiunea ${ver[1]}.${ver[2]}`, body: corp('') });

/* ------------------------------------------------ retragerea din contract */
out('ssm/retragere/index.html', {
  title: 'Retrage-te din contract | BOBO SSM',
  description: 'Retragerea din contract pentru licența BOBO SSM: în 14 zile de la plată, fără motiv, cu toți banii înapoi.',
  body: `${STIL}
<div class="page-head"><div class="wrap"><p class="crumbs"><a href="../index.html">BOBO SSM</a> › Retragere</p><h1>Retrage-te din contract aici</h1>
<p class="lead">Dacă ai cumpărat licența în ultimele 14 zile, te poți retrage fără să ne spui motivul. Primești toți banii înapoi în cel mult 14 zile. Datele biroului rămân la tine (<a href="../termeni/index.html">termeni</a>, pct. 8).</p></div></div>
<section class="sec"><div class="wrap prose">
<form id="retragere" class="cab-form" novalidate>
  <label for="rNume">Numele tău</label><input id="rNume" type="text" autocomplete="name" required maxlength="120">
  <label for="rEmail">Adresa de email (ideal, cea folosită la plată)</label><input id="rEmail" type="email" autocomplete="email" required maxlength="254">
  <label for="rCheie">Cheia de licență (opțional)</label><input id="rCheie" type="text" autocomplete="off" spellcheck="false" maxlength="40" placeholder="BOBO-XXXX-XXXX-XXXX-XXXX">
  <label for="rData">Data plății (opțional)</label><input id="rData" type="date">
  <label for="rMesaj">Mesaj (opțional)</label><textarea id="rMesaj" maxlength="500" rows="3"></textarea>
  <p class="muted small">Prin „Confirmă retragerea” ne declari că te retragi din contractul privind licența BOBO SSM. Nu scrie nimic despre firmele sau lucrătorii tăi. Datele le folosim ca să îți rezolvăm cererea și le păstrăm 3 ani, ca dovadă (<a href="../termeni/index.html">termeni</a>, pct. 16).</p>
  <button type="submit" class="btn gold" id="rTrimite">Confirmă retragerea</button><p id="rMsg" role="status" aria-live="polite"></p>
</form>
<noscript><p>Formularul are nevoie de JavaScript. Scrie-ne la grigore.bobo.d@gmail.com că te retragi din contractul BOBO SSM, cu numele și emailul folosit la plată.</p></noscript>
<div id="rGata" class="card" hidden tabindex="-1"></div>
<p class="muted">Poți trimite cererea și pe email la <a href="mailto:grigore.bobo.d@gmail.com">grigore.bobo.d@gmail.com</a> sau pe WhatsApp la +40 758 078 781, cu orice formulare clară.</p>
</div></section><script src="retragere.js" defer></script>` });
console.log('genereaza-ssm: 5 pagini, termenii', arh);
