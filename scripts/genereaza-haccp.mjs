// BOBO HACCP: generează paginile haccp/ (prezentare, ghid, termeni, retragere).
// Datele descărcării vin din config/haccp.json, termenii din haccp/TERMENI.md (copia lui bobo-haccp/legal/TERMENI.md).
// Rulare: node scripts/genereaza-haccp.mjs && node scripts/actualizeaza-pagini.mjs
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, pageShell } from './lib/sablon.mjs';
import { markdown } from './lib/md.mjs';
import { srcset } from './imagini-mici.mjs';

const C = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/haccp.json'), 'utf8'));
if (!process.argv.includes('--proba') && (!(C.marime_octeti > 1e6) || !/^[0-9a-f]{64}$/i.test(C.sha256) || /^0+$/.test(C.sha256))) throw new Error('config/haccp.json: completează mărimea și codul SHA-256 ale instalatorului real');
const MB = (C.marime_octeti / 1048576).toFixed(1).replace('.', ',') + ' MB';
const COS = 'https://bobobrowser.eu/api/licente/checkout/start?produs=haccp&amp;pachet=';
const out = (rel, o) => { const f = path.join(ROOT, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, pageShell({ rel, ...o })); };
const poza = (n, alt, R = '', eager = false) => `<a class="shot" href="${R}img/${n}.jpg"><img src="${R}img/${n}.jpg"${srcset(`haccp/img/${n}.jpg`, `${R}img/${n}.jpg`, 1366, eager ? 'mare' : R ? 'ghid' : 'jumatate')} width="1366" height="820" alt="${alt}"${eager ? '' : ' loading="lazy"'}></a>`;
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
.cab-form .btn{justify-self:start;margin-top:10px}.cab-err,#rMsg.cab-err{color:#ffb4a8}:root[data-style="vintage"] .cab-err,:root[data-style="vintage"] #rMsg.cab-err{color:#a3261a}
.cab-conf{white-space:pre-wrap;font-size:.92rem;border:1px solid var(--line);border-radius:10px;padding:14px;max-height:420px;overflow:auto}
.cab-form[hidden],#rGata[hidden]{display:none}
.sec[id]{scroll-margin-top:90px}
</style>`;
const video = (src, titlu, poster) => src ? `<figure style="margin:26px 0"><video class="cab-video" controls preload="none" playsinline aria-label="${titlu}" poster="${poster}"><source src="${src}" type="video/mp4"></video><figcaption class="muted small">${titlu}</figcaption></figure>` : '';
const descarca = `<a class="btn gold" href="${C.url}" rel="noopener">Descarcă gratuit pentru Windows</a>`;

/* ------------------------------------------------ prezentarea */
const plan = (id, titlu, lei, eur, cine, linii, ales) => `<div class="plan${ales ? ' featured' : ''}"><h3>${titlu}</h3><p class="price">${lei} lei <span class="muted small">/ ${eur} €</span></p><p class="per">${cine}</p><ul>${linii.map((x) => `<li>${x}</li>`).join('')}</ul><div class="actions"><a class="btn ${ales ? 'gold' : 'ghost'}" href="${COS}${id}" rel="nofollow">Cumpără: ${lei} lei</a></div></div>`;
const RAND = 'Colegii lucrează pe rând, pe același calculator. Pe calculatoare diferite, fiecare are datele lui: programul nu le unește.';
out('haccp/index.html', {
  title: 'BOBO HACCP: planul, registrele și alergenii unității tale',
  description: 'Program HACCP pentru restaurante, cofetării, magazine și consultanți: plan, registre zilnice, alergeni și loturi. 299 lei o singură dată, 30 de zile gratuit.',
  body: `${STIL}
<div class="page-head"><div class="wrap">
  <div class="eyebrow">BOBO HACCP · pentru unități alimentare și consultanți · Windows 10 și 11</div>
  <h1>Planul HACCP și registrele zilnice, la zi, pe calculatorul tău.</h1>
  <p class="lead">Scrii temperaturile, bifezi curățenia, treci marfa primită și vezi pe loc ce a rămas de făcut. Planul HACCP pornește dintr-un model pentru felul unității tale, iar tu îl verifici și îl potrivești. Plătești o singură dată, fără abonament.</p>
  <p class="cab-row">${descarca} <a class="btn ghost" href="#pret">299 lei, o singură dată</a></p>
  <p class="price-line">30 de zile gratuit, cu toate funcțiile · fără card, fără cont, fără email · ${MB}</p>
  <p><a href="ghid/index.html">Cum se instalează și cum se folosește, pas cu pas</a></p>
  ${poza('azi', 'BOBO HACCP: ecranul Azi, cu registrele zilei și temperaturile aparatelor', '', true)}
  <p class="muted small">Numele și datele din imagini sunt inventate.</p>
</div></div>

<section class="sec" id="pentru"><div class="wrap">
  <div class="eyebrow">Pentru cine</div>
  <h2>Lucrezi cu alimente sau îi ajuți pe cei care lucrează</h2>
  <div class="cab-g" style="margin-top:20px">
    <div class="card"><h3>Restaurant, pizzerie, bar, catering</h3><p>Ai modele de pornire pentru restaurant, pizzerie, fast-food sau shaormerie, cafenea ori bar, catering, cantină, pensiune, rulotă.</p></div>
    <div class="card"><h3>Cofetărie, brutărie, măcelărie, magazin</h3><p>Ai modele pentru cofetărie ori patiserie, brutărie, măcelărie, magazin alimentar, laborator mic și depozit. Faci și etichete pentru produsele preambalate.</p></div>
    <div class="card"><h3>Consultant HACCP</h3><p>Ții toate unitățile într-un singur loc, cu termene, vizite, rapoarte și facturi. Numărul de unități nu este limitat de licență.</p></div>
  </div>
</div></section>

<section class="sec" id="functii"><div class="wrap">
  <div class="eyebrow">Ce face</div>
  <h2>De la prima temperatură a zilei la dosarul pentru control</h2>
  <div class="cab-duo"><div><h3>În fiecare zi știi ce ai de completat</h3><p>„Azi” arată ce a rămas: temperaturi, curățenie, recepție, gătire, menținere la cald, igiena personalului. Scrii direct acolo. Dacă o valoare trece de limită, programul nu o salvează până nu scrii ce ai făcut, apoi îți amintește să măsori din nou.</p><p>Ai 17 registre: și răcire, decongelare, ulei de prăjit, dăunători, termometre, producție, livrări, probe, deșeuri, donații, liste de verificare. Le folosești numai pe cele de care ai nevoie.</p></div>${poza('luna', 'Fila Luna: pe fiecare zi se vede ce s-a scris, ce lipsește și ce a fost în afara limitei')}</div>
  <div class="cab-duo">${poza('fisa-luna', 'Fișa temperaturilor pe o lună, tipărită cu antetul unității')}<div><h3>Registre care se citesc ușor</h3><p>Fila „Luna” arată zilele completate și zilele cu lipsuri. Fișa lunară a temperaturilor iese cu antetul tău și cu ce ai făcut la fiecare depășire. Ce scrii târziu apare ca scris târziu. O greșeală se îndreaptă cu motiv, nu dispare.</p><p>Pentru zilele fără calculator tipărești foi goale și le completezi cu pixul.</p></div></div>
  <div class="cab-duo"><div><h3>Foaia zilei, pe telefonul din bucătărie</h3><p>Salvezi un fișier și îl trimiți pe telefon. Acolo se scriu temperaturile și se bifează curățenia, fără internet și fără cont. La sfârșit telefonul face un cod, pe care îl lipești în program. Îl verifici și abia apoi îl scrii în registre.</p></div>${poza('telefon', 'Foaia zilei deschisă pe telefon: temperaturi și trimiterea codului')}</div>
  <div class="cab-duo">${poza('plan-pericole', 'Planul HACCP, pasul Pericolele: probabilitate, gravitate și măsuri')}<div><h3>Planul HACCP, în zece pași</h3><p>Alegi felul unității și primești etapele de lucru, pericolele, propuneri pentru punctele critice și programele preliminare. Biblioteca are 18 etape și 84 de pericole. Tu mergi prin bucătărie, scoți ce nu se potrivește, pui probabilitatea și gravitatea și adaugi ce lipsește.</p><p>„Ce mai lipsește” îți arată ce ai de verificat înainte să închei. Un plan încheiat nu se mai schimbă; pentru o modificare faci o versiune nouă.</p></div></div>
  <div class="cab-duo"><div><h3>Arborele de decizie, întrebare cu întrebare</h3><p>Răspunzi pe rând, iar programul îți arată ce rezultă: bună practică, program preliminar operațional sau punct critic de control. Dacă alegi altceva, scrii de ce. Poate ieși și că nu ai niciun punct critic. Metoda este cea din Comunicarea Comisiei Europene 2022/C 355/01, care este un ghid, nu o lege.</p></div>${poza('plan-arbore', 'Arborele de decizie pentru un pericol, cu răspunsurile și rezultatul')}</div>
  <div class="cab-duo">${poza('fisa-pcc', 'Fișa unui punct critic de control, pentru perete')}<div><h3>Tipărit cu antetul tău</h3><p>Planul, programele preliminare și registrele ies pe hârtie, cu sigla ta. Pentru fiecare punct critic ai o fișă de pus pe perete: limita, cum măsori, cine și ce faci când limita este depășită. Planul îl poți lua și în Word.</p></div></div>
  <div class="cab-duo"><div><h3>Limita și sursa ei, una lângă alta</h3><p>La fiecare limită propusă scrie dacă vine din lege, dintr-un ghid sau este o valoare prudentă propusă de noi. O poți schimba, iar tu răspunzi de valoarea aleasă.</p></div>${poza('limite', 'Limite și surse: de unde vine fiecare valoare')}</div>
  <div class="cab-duo">${poza('alergeni', 'Tabelul cu cei 14 alergeni din preparate')}<div><h3>Rețete, alergeni și meniu</h3><p>Scrii ingredientele cu alergenii de pe etichetă și faci rețetele din ele. Alergenii se adună singuri, la fel valorile nutriționale și costul pe porție. Tipărești tabelul cu cei 14 alergeni, meniul pentru clienți sau foaia pentru raft.</p><p>Programul arată ce ai declarat tu. Nu promite că un fel nu conține un alergen.</p></div></div>
  <div class="cab-duo"><div><h3>Etichete pentru bucătărie și pentru vânzare</h3><p>Eticheta din bucătărie are data, ora, termenul și cine a preparat. Cea pentru produsul preambalat are lista de ingrediente, cu alergenii scoși în evidență. Se tipăresc pe coli A4 autocolante, de la 1 la 24 de etichete pe coală, iar programul știe de unde începi o coală folosită.</p></div>${poza('eticheta', 'Etichetă pentru bucătărie, cu termen și alergeni')}</div>
  <div class="cab-duo">${poza('lot', 'Un lot de smântână: de la cine a venit, în ce s-a folosit și cui s-a livrat')}<div><h3>De unde a venit lotul și unde a ajuns</h3><p>Lotul se scrie la recepție și la producție. Când apare o problemă, îl cauți și vezi furnizorul, preparatele în care a intrat și firmele care le-au primit. Poți porni retragerea, cu anunțurile de completat, sau poți face un exercițiu cronometrat.</p></div></div>
  <div class="cab-duo"><div><h3>Curățenie, dăunători, aparate</h3><p>Planul de curățenie pornește din model: ce se spală, cât de des, cu ce produs și în ce doză. Doza și timpul le scrii tu, de pe eticheta produsului. Tot aici ții dezinsecția, deratizarea, capcanele, verificarea termometrelor și aparatele.</p></div>${poza('curatenie', 'Planul de curățenie pe zone, cu frecvență și produse')}</div>
  <div class="cab-duo">${poza('instruiri', 'Instruirile angajaților: cine este instruit și ce este de făcut')}<div><h3>Angajați, instruiri și teste</h3><p>Vezi cine nu a fost instruit și cui îi expiră certificatul de igienă sau avizul medical. Se scriu numai avizul și data, niciodată boala. Ai 12 tematici de pornire, care sunt liste cu subiecte, nu cursuri, și 10 teste. Testul se dă pe ecran, pe hârtie sau pe telefon.</p></div></div>
  <div class="cab-duo"><div><h3>Ce lipsește, pe un singur ecran</h3><p>„Starea unității” adună lipsurile și termenele. Ce cere legea stă separat de bunele practici, cu actul scris dedesubt. Lista nu cuprinde toate obligațiile unei unități.</p></div>${poza('stare', 'Starea unității: obligații din lege de rezolvat, bune practici și registrele de azi')}</div>
  <div class="cab-duo">${poza('control', 'Dosar pentru control: alegi perioada și capitolele')}<div><h3>Dosar pentru control</h3><p>Alegi perioada și capitolele: planul, registrele, curățenia, aparatele, angajații, instruirile, actele. Programul le pune într-un singur dosar, pe care îl tipărești sau îl iei în Word. Inspectorul poate cere și altceva.</p></div></div>
  <div class="cab-duo"><div><h3>Cont separat pentru angajat</h3><p>Fiecare angajat poate avea contul și parola lui, pe același calculator. Vede numai ce este de completat, registrele și alergenii. În registru rămâne scris cine a completat. Conturile angajaților care completează numai registrele nu se numără la licență.</p></div>${poza('angajat', 'Contul de angajat: numai registrele zilei, registrele și alergenii')}</div>
  <div class="cab-duo">${poza('termene', 'Termenele de la toate unitățile, pentru consultant')}<div><h3>Pentru consultanți: toate unitățile</h3><p>Vezi într-o listă ce lipsește și ce expiră la fiecare unitate. Programezi vizitele, bifezi o listă de verificare, treci neregulile la abateri și faci raportul. Ai contract, ofertă și acord GDPR de adaptat, proforme, facturi și chitanțe. Fișierul e-Factura (XML) îl încarci tu în SPV.</p></div></div>
  <div class="cab-duo"><div><h3>Arată cum vrei tu</h3><p>Pornește în mov și auriu, culorile BOBO. Alegi din 8 teme sau îți pui singur culorile, mărimea literelor și fontul. Fiecare cont își alege culorile lui.</p></div>${poza('culori', 'Culorile programului: teme gata făcute și culori alese de tine')}</div>
  <h3 style="margin-top:44px">Și încă</h3>
  <ul>
    <li>20 de proceduri de adaptat, de la recepția mărfii la retragerea unui produs; ies pe hârtie sau în Word</li>
    <li>12 liste de verificare, plus liste separate pentru rulotă, mese pentru copii și vânzare în școli</li>
    <li>abateri și măsuri, cu cauză, termen și cine a verificat</li>
    <li>actele și analizele unității, cu data la care expiră; fișierele se atașează la dosar</li>
    <li>furnizori, cu actele lor</li>
    <li>zilele în care unitatea este închisă, ca să nu apară ca lipsuri</li>
    <li>temperaturi aduse din fișierul CSV al unui înregistrator; programul nu se leagă la aparat</li>
    <li>import din Excel (CSV) pentru ingrediente, angajați și unități, și export complet al datelor, oricând</li>
    <li>căutare în tot programul cu Ctrl+K</li>
    <li>copie zilnică pe calculator, fără fișierele atașate, și, după ce alegi folderul, una completă pe stick sau pe disc extern, la închidere</li>
  </ul>
</div></section>

<section class="sec" id="date"><div class="wrap">
  <div class="eyebrow">Confidențialitate</div>
  <h2>Datele unității nu trec prin serverele noastre</h2>
  <div class="cab-g" style="margin-top:20px">
    <div class="card"><h3>Totul stă la tine</h3><p>Rețetele, furnizorii, registrele și datele angajaților se păstrează pe calculatorul tău. Nu avem acces la ele. De acolo iese numai ce tipărești, exporți sau trimiți tu. Dacă trimiți codul de pe telefon prin WhatsApp, el trece prin WhatsApp. Programul are nevoie de internet la activare și apoi cel puțin o dată la 30 de zile. Când există internet, verifică licența o dată pe zi și trimite numai cheia, versiunea și codurile calculatorului. Mai întreabă GitHub dacă există o versiune nouă (<a href="termeni/index.html">termeni</a>, pct. 15).</p></div>
    <div class="card"><h3>Criptat, cu parola ta</h3><p>Datele și fișierele atașate sunt criptate (AES-256). Încui programul cu Ctrl+L. Dacă uiți, se încuie singur după 10 minute fără activitate sau după cât alegi tu. Ai și un cod de recuperare, pe hârtie, dacă uiți parola.</p></div>
    <div class="card"><h3>Nu îți blocăm dosarul</h3><p>Dacă nu cumperi după probă, poți în continuare să deschizi, să cauți, să tipărești și să exporți tot ce ai scris. Se oprește doar adăugarea și modificarea.</p></div>
  </div>
</div></section>

<section class="sec" id="video"><div class="wrap">
  <div class="eyebrow">Pe scurt</div>
  <h2>Vezi programul la lucru</h2>
  <div class="cab-reel">
    ${[['1', 'De la temperatura de azi la planul HACCP'], ['2', 'Ce lipsește din dosar și unde stau datele']].map(([n, t]) => `<figure><video class="cab-video" controls preload="none" playsinline aria-label="${t}" poster="video/reel-${n}.jpg" width="1080" height="1920"><source src="video/reel-${n}.mp4" type="video/mp4"></video><figcaption class="muted small">${t}</figcaption></figure>`).join('\n    ')}
  </div>
  <p>Filmele întregi, cu <a href="ghid/index.html#instalare">instalarea</a> și cu <a href="ghid/index.html#zi">planul și registrele unui restaurant</a>, sunt în ghid.</p>
</div></section>

<section class="sec" id="pret"><div class="wrap">
  <div class="eyebrow">Preț</div>
  <h2>O singură plată. Fără abonament.</h2>
  <p class="lead">Încerci 30 de zile gratuit, cu toate funcțiile. Dacă îți place, plătești o dată și folosești versiunea cumpărată fără limită de timp. Numărul de unități nu este limitat de licență.</p>
  <div class="cab-pret">
    ${plan('1', 'Un utilizator', 299, 59, 'licență pe viață, cel mult 3 calculatoare', ['Toate funcțiile', 'Angajații care completează numai registrele au conturi care nu se numără', 'Toate actualizările versiunii 1'], true)}
    ${plan('3', '3 utilizatori', 699, 139, 'licență pe viață, cel mult 9 calculatoare', [RAND, '233 lei de utilizator', 'O singură cheie', 'Toate actualizările versiunii 1'])}
    ${plan('5', '5 utilizatori', 999, 199, 'licență pe viață, cel mult 15 calculatoare', [RAND, 'Sub 200 lei de utilizator', 'O singură cheie', 'Toate actualizările versiunii 1'])}
    ${plan('duo', 'HACCP + Transcriere', 399, 79, '1 utilizator, cel mult 3 calculatoare, aceleași pentru ambele programe', ['BOBO HACCP, pe viață', '<a href="../transcriere/index.html">BOBO Transcriere</a>, pe viață: scrie textul din înregistrări, pe calculatorul tău', 'Bun pentru instruiri și ședințe înregistrate cu acordul participanților', 'Retragerea în 14 zile privește pachetul întreg'])}
  </div>
  <p style="margin-top:22px"><strong>Cine este „utilizator”?</strong> Cel care face și schimbă planurile, documentele și dosarele. Conturile de recepție și conturile angajaților care completează numai registrele nu se numără.</p>
  <p><strong>„Pe viață”</strong> înseamnă că folosești versiunea 1 și actualizările ei fără limită de timp. O versiune 2, dacă apare, poate avea alt preț. Versiunea 1 merge mai departe.</p>
  <p class="guarantee" style="margin-top:22px"><strong>Ai 14 zile în care te poți retrage și primești toți banii înapoi, fără să spui motivul.</strong> Prețurile sunt cu TVA inclus: în lei dacă plătești din România, în euro din alte țări. Plata se face prin Stripe; pe pagina de plată vezi prețul final înainte să plătești. Cheia apare imediat după plată și o trimitem și pe email. Actualizări gratuite, inclusiv de securitate, cel puțin până la 31 decembrie 2029.</p>
  <p class="muted small">Fiecare calculator își ține propriile date; programul nu le sincronizează între calculatoare. Licența se verifică pe internet cel puțin o dată la 30 de zile; altfel programul trece pe „doar citire” până la următoarea conectare. Consumatorii au și garanția legală de conformitate (OUG 141/2021). Vânzător: Denciuț Grigore Bogdan I.I., str. Miron Costin nr. 2A, Baia Mare, Reg. Com. F24/262/2020, CUI 42531849, telefon +40 758 078 781, email grigore.bobo.d@gmail.com. Documentul de plată îl primești pe email de la Stripe (Link). Noi nu emitem factură, iar CUI-ul firmei tale poate să nu apară pe document. Prin plată accepți <a href="termeni/index.html">termenii</a>. <a href="retragere/index.html">Retrage-te din contract aici</a>.</p>
</div></section>

<section class="sec" id="sincer"><div class="wrap">
  <div class="eyebrow">Sincer</div>
  <h2>Ce nu face</h2>
  <ul>
    <li><strong>Nu răspunde în locul tău.</strong> De siguranța alimentelor și de planul HACCP răspunde unitatea. Planul trebuie să descrie ce se face de fapt la tine în bucătărie.</li>
    <li>Nu garantează rezultatul unui control. Niciun program nu poate.</li>
    <li>Nu măsoară temperatura și nu te sună când se oprește un frigider. Arată ce ai scris tu.</li>
    <li>Nu știe ce a schimbat un furnizor în rețeta lui. Eticheta fiecărui ingredient o verifici tu.</li>
    <li>Nu ține la zi aceleași date pe mai multe calculatoare. Dacă mai mulți colegi lucrează în același timp pe calculatoare diferite, nu este programul potrivit.</li>
    <li>Nu este o aplicație de telefon sau o platformă online. Pe telefon merge numai foaia zilei, ca fișier, și testele.</li>
    <li>Semnătura pe ecran este o imagine, nu o semnătură electronică calificată.</li>
    <li>Nu merge pe Mac sau în browser. Nu trimite singur facturile la ANAF și nu se leagă la casa de marcat.</li>
  </ul>
  <p class="muted small">BOBO HACCP este un produs independent al Denciuț Grigore Bogdan I.I. Nu este realizat, aprobat sau recomandat de ANSVSA, de direcțiile sanitare veterinare (DSVSA), de direcțiile de sănătate publică (DSP), de ANPC sau de Comisia Europeană.</p>
</div></section>

<section class="sec" id="surse"><div class="wrap">
  <h2>Pe ce ne-am bazat</h2>
  <ul>
    <li>Regulamentul (CE) 852/2004 pentru igienă și procedurile bazate pe principiile HACCP, Regulamentul (CE) 178/2002 pentru trasabilitate și retragere, Regulamentul (UE) 1169/2011 pentru alergeni și etichete.</li>
    <li>Comunicarea Comisiei 2022/C 355/01 pentru analiza pericolelor și arborele de decizie. Este un ghid, nu o lege.</li>
    <li>Pentru România, între altele, Ordinul MS 976/1998 și Ordinul MS 119/2014. Lista întreagă a actelor, cu articolele folosite și cu forma citită, este în program, la Bibliotecă → „Legislație”.</li>
    <li>Pericolele, procedurile, tematicile, testele și listele sunt scrise de noi, ca punct de plecare. Nu sunt complete și nu cunosc unitatea ta.</li>
  </ul>
  <p class="muted small">Am citit textele la 24 și 25 decembrie 2026 pe <a href="https://eur-lex.europa.eu" rel="noopener">eur-lex.europa.eu</a> și pe <a href="https://legislatie.just.ro" rel="noopener">legislatie.just.ro</a>. La unele acte am citit numai articolele folosite, iar la unele există o formă mai nouă, pe care nu am citit-o; programul scrie care sunt. Nu am deschis paginile scanate din Monitorul Oficial. Programul nu a fost verificat de un jurist. Legea se schimbă: verifici textul în vigoare înainte să te bazezi pe el.</p>
</div></section>

<section class="sec" id="intrebari"><div class="wrap faq">
  <h2>Întrebări frecvente</h2>
  <details><summary>Dacă am programul, trec de control?</summary><p>Nu îți putem promite asta. Programul te ajută să ai planul scris, registrele la zi și actele la un loc. La control contează și ce se vede în bucătărie, iar inspectorul poate cere și altceva.</p></details>
  <details><summary>Îmi face planul HACCP singur?</summary><p>Nu. Îți dă un plan de pornire, după felul unității. Tu verifici fiecare etapă, pericol și limită la fața locului, schimbi ce nu se potrivește și îl închei. De plan răspunde unitatea. Dacă nu te descurci, lucrează cu un consultant.</p></details>
  <details><summary>De câte ori pe zi trebuie scrisă temperatura din frigider?</summary><p>Ordinul MS 976/1998 cere înregistrarea ei, dar nu spune de câte ori pe zi. Programul propune două citiri. Tu hotărăști, prin planul tău, și schimbi numărul la fiecare aparat.</p></details>
  <details><summary>Am mai multe puncte de lucru. Merge?</summary><p>Da. Alegi „Mai multe unități” și fiecare punct de lucru are dosarul lui. Licența nu limitează numărul lor. Datele stau însă pe un singur calculator; punctele de lucru nu se leagă între ele prin internet.</p></details>
  <details><summary>Pot scrie angajații direct?</summary><p>Da. Pe același calculator le faci câte un cont care vede numai registrele și alergenii. Dacă bucătăria nu are calculator, folosesc foaia zilei pe telefon sau foile tipărite.</p></details>
  <details><summary>Fișierul pentru telefon este criptat?</summary><p>Nu. Cuprinde numele unității, aparatele cu limitele lor, planul de curățenie și numele angajaților. Trimite-l numai celor care completează foaia.</p></details>
  <details><summary>Se leagă la termometre sau la senzori?</summary><p>Nu. Dacă ai un înregistrator care își salvează măsurătorile într-un fișier CSV, îl poți aduce în registru.</p></details>
  <details><summary>Valorile nutriționale sunt sigure?</summary><p>Sunt calculate din valorile ingredientelor: cele din program, luate din baze de date publice, sau cele scrise de tine de pe etichetă. Gătitul și furnizorul le pot schimba. Pentru o declarație pe etichetă verifică-le tu.</p></details>
  <details><summary>Ce se întâmplă după cele 30 de zile de probă?</summary><p>Programul trece pe „doar citire”. Deschizi, cauți, tipărești și exporți tot ce ai scris, dar nu mai poți adăuga sau modifica. Când introduci cheia de licență, continui de unde ai rămas.</p></details>
  <details><summary>Dacă se strică laptopul, pierd datele?</summary><p>Nu, dacă ai o copie pe un stick sau pe un disc extern. În Setări, la Copii de siguranță, alegi folderul, iar programul pune acolo o copie completă și criptată la fiecare închidere. Pe calculatorul nou instalezi programul și deschizi copia cu parola ta.</p></details>
  <details><summary>Ce fac dacă uit parola?</summary><p>Folosești codul de recuperare pe care îl primești la început. Păstrează-l pe hârtie. Dacă le pierzi pe amândouă, nimeni nu mai poate deschide datele, nici noi.</p></details>
  <details><summary>Pot lucra pe două calculatoare?</summary><p>Licența merge pe cel mult 3 calculatoare, dar fiecare își ține datele lui. Ca să treci pe altul, duci copia de siguranță. Nu lucra în paralel pe două calculatoare la aceeași unitate.</p></details>
  <details><summary>Ce se întâmplă dacă opriți serverul de licențe?</summary><p>Publicăm înainte o versiune care merge fără el. Scrie și în <a href="termeni/index.html">termeni</a>, la pct. 4.</p></details>
  <details><summary>De ce îmi arată Windows un avertisment la instalare?</summary><p>Programul este nou și nu are încă un certificat Windows plătit, așa că SmartScreen avertizează. Apeși „Mai multe informații”, apoi „Executare în orice caz”. Poți verifica fișierul descărcat după codul SHA-256 din <a href="ghid/index.html#instalare">ghid</a>.</p></details>
  <details><summary>Primesc factură?</summary><p>Nu de la noi. Plata o încasează Stripe, prin Link, și tot de acolo primești pe email documentul de plată. CUI-ul firmei tale poate să nu apară pe el. Dacă îți trebuie neapărat factură cu CUI, întreabă-ți contabilul înainte să cumperi dacă îi ajunge un astfel de document.</p></details>
  <details><summary>Pot primi banii înapoi?</summary><p>Da, în 14 zile de la plată, fără motiv, și dacă ai cumpărat pe firmă. Cel mai simplu este pe pagina <a href="retragere/index.html">Retrage-te din contract aici</a>. Primești toți banii în cel mult 14 zile.</p></details>
</div></section>

<section class="sec" id="descarca"><div class="wrap">
  <h2>Încearcă-l o săptămână, cu registrele tale</h2>
  <p class="lead">Instalezi, alegi felul unității, apeși „Pregătește dosarul” și scrii temperaturile de azi. Așa vezi dacă ți se potrivește.</p>
  <p class="cab-row">${descarca} <a class="btn ghost" href="ghid/index.html">Ghidul pas cu pas</a></p>
  <p class="muted small">Ghiduri gratuite: <a href="ghiduri/plan-haccp-restaurant-mic/index.html">planul HACCP pe pași</a> · <a href="ghiduri/grafic-temperatura-frigider/index.html">graficul de temperatură</a> · <a href="ghiduri/lista-14-alergeni-meniu/index.html">cei 14 alergeni</a> · <a href="ghiduri/registre-haccp-unitate-mica/index.html">registrele</a></p>
  <p class="muted small">Versiunea ${C.versiune} · ${MB} · Windows 10 sau 11, pe 64 de biți · SHA-256: <span class="cab-sha">${C.sha256}</span></p>
</div></section>` });

/* ------------------------------------------------ ghidul */
out('haccp/ghid/index.html', {
  title: 'Ghid BOBO HACCP: instalare și folosire pas cu pas',
  description: 'Cum instalezi BOBO HACCP, cum lucrezi la planul HACCP, cum ții registrele zilnice, alergenii, loturile și instruirile și cum faci copia de siguranță.',
  body: `${STIL}
<div class="page-head"><div class="wrap">
  <p class="crumbs"><a href="../index.html">BOBO HACCP</a> › Ghid</p>
  <h1>De la instalare la registrele de azi</h1>
  <p class="lead">Începi cu primele patru capitole. Restul îl citești când ai nevoie.</p>
  <p><a href="#instalare">Instalare</a> · <a href="#pornire">Prima pornire</a> · <a href="#pregatire">Dosarul unității</a> · <a href="#zi">În fiecare zi</a> · <a href="#plan">Planul HACCP</a> · <a href="#telefon">Foaia pe telefon</a> · <a href="#alergeni">Rețete și alergeni</a> · <a href="#loturi">Loturi</a> · <a href="#oameni">Angajați și instruiri</a> · <a href="#control">Înainte de control</a> · <a href="#consultant">Consultanți</a> · <a href="#conturi">Conturi</a> · <a href="#copii">Copii de siguranță</a> · <a href="#licenta">Licența</a> · <a href="#probleme">Dacă nu merge</a></p>
</div></div>
<section class="sec" id="instalare"><div class="wrap prose">
  <h2>1. Instalarea</h2>
  ${video(C.video_instalare, 'Instalarea și prima pornire', '../img/azi.jpg')}
  <ol class="cab-pasi">
    <li><b>Descarcă programul.</b> <p>${descarca}</p><p class="muted small">${C.fisier}, ${MB}. Windows 10 sau 11, pe 64 de biți.</p></li>
    <li><b>Deschide fișierul descărcat.</b> Windows poate arăta o fereastră albastră: „Windows v-a protejat PC-ul”. Apare la programele noi, fără certificat plătit. Apasă <b>Mai multe informații</b>, apoi <b>Executare în orice caz</b>.</li>
    <li><b>Mergi înainte până la capăt.</b> Nu îți trebuie parolă de administrator. Dacă Windows nu are componenta WebView2, instalatorul o ia de la Microsoft, deci ai nevoie de internet.</li>
    <li><b>Pornește programul</b> din meniul Start: BOBO HACCP.</li>
  </ol>
  <details><summary>Vrei să verifici fișierul?</summary><p>Din meniul Start deschizi „PowerShell”, lipești rândul de mai jos și apeși Enter.</p><p><code style="overflow-wrap:anywhere">Get-FileHash "$env:USERPROFILE\\Downloads\\${C.fisier}"</code></p><p>Codul trebuie să fie acesta (literele mari sau mici nu contează):</p><p class="cab-sha">${C.sha256}</p><p>Dacă este altul, nu instala fișierul și scrie-ne.</p></details>
</div></section>
<section class="sec" id="pornire"><div class="wrap prose">
  <h2>2. Prima pornire</h2>
  <ol class="cab-pasi">
    <li><b>Pornește proba.</b> Citești termenii și bifezi „Am citit și accept Termenii.” și „Sunt de acord cu citirea și trimiterea acestor coduri.” Codurile sunt ale calculatorului și țin evidența probei și a licenței. Apoi apeși „Pornește proba”. Proba are nevoie de internet la pornire. Nimic despre unitate sau angajați nu se trimite.</li>
    <li><b>Nu ești de acord cu citirea codurilor?</b> Apeși „Nu sunt de acord: mergi mai departe doar cu citire”. Atunci programul nu trimite nimic, dar proba nu pornește și nu poți adăuga nimic. Poți deschide o copie de siguranță, o poți citi, tipări și exporta. Dacă pe calculator există deja date, butonul se numește „Nu sunt de acord: deschide dosarele doar pentru citire”. Te poți răzgândi oricând: apeși „Vezi termenii și dă acordul”.</li>
    <li><b>Alege „O singură unitate” sau „Mai multe unități”.</b> A doua variantă este pentru consultanți și pentru firme cu mai multe puncte de lucru. O schimbi mai târziu din Setări, la „Câte unități ții”.</li>
    <li><b>Scrie numele, felul unității și parola.</b> Parola are cel puțin 10 caractere; o propoziție scurtă e foarte bună.</li>
    <li><b>Tipărește codul de recuperare</b> și pune-l sub cheie, nu lângă calculator. Este singura cale de a intra dacă uiți parola.</li>
  </ol>
</div></section>
<section class="sec" id="pregatire"><div class="wrap prose">
  <h2>3. Pregătești dosarul unității</h2>
  <p>Pe ecranul „Azi” stă lista „Primii pași”. Te duce pe rând la fiecare loc și se bifează singură.</p>
  <ol class="cab-pasi">
    <li><b>Datele unității.</b> Denumirea, CUI-ul, adresa, cine răspunde de planul HACCP și sigla. Apar pe actele tipărite.</li>
    <li><b>„Pregătește dosarul”.</b> Alegi felul unității și primești zonele, aparatele, planul de curățenie și un plan HACCP în lucru. Este un punct de plecare.</li>
    <li><b>Aparatele.</b> La „Aparate și zone” ștergi ce nu ai și potrivești numele, limitele și numărul de citiri pe zi. Două citiri sunt propunerea programului; legea cere înregistrarea temperaturii, dar nu spune de câte ori.</li>
    <li><b>Curățenia.</b> La „Curățenie și dăunători” scrii produsele folosite, cu doza și timpul de pe etichetă. Tot aici treci dezinsecția și deratizarea.</li>
    <li><b>Furnizorii, angajații, actele.</b> La „Acte și analize”, butonul „Ce acte trebuie” îți arată o listă de pornire. Nu cuprinde toate obligațiile.</li>
  </ol>
  ${poza('curatenie', 'Planul de curățenie, pe zone', '../')}
</div></section>
<section class="sec" id="zi"><div class="wrap prose">
  <h2>4. În fiecare zi</h2>
  ${video(C.video_folosire, 'Planul HACCP și registrele unui restaurant', '../img/luna.jpg')}
  <ol class="cab-pasi">
    <li><b>Deschide „Azi”.</b> Alegi cine completează și scrii ce ai măsurat, când ai măsurat.</li>
    <li><b>Peste limită?</b> Alegi sau scrii ce ai făcut. Fără asta valoarea nu se salvează. Apoi programul îți amintește să măsori din nou.</li>
    <li><b>Curățenia și recepția.</b> Bifezi lucrările terminate. La marfă treci furnizorul, produsul, lotul, termenul și temperatura, apoi apeși „Acceptat”, „Respins” sau „Pus deoparte, de lămurit”.</li>
    <li><b>Ai uitat o zi?</b> Apeși „Completează târziu”. În registru se vede că ai scris mai târziu. Nu inventa valori: o zi lipsă, spusă cinstit, este mai bună decât una inventată.</li>
    <li><b>Unitatea este închisă?</b> Apeși „Azi unitatea este închisă” și ziua nu mai apare ca lipsă.</li>
    <li><b>La sfârșitul lunii.</b> În „Registre zilnice”, fila „Luna”, vezi zilele cu lipsuri și tipărești fișa temperaturilor și registrele.</li>
  </ol>
  ${poza('luna', 'Fila Luna, cu zilele completate și cele cu lipsuri', '../')}
</div></section>
<section class="sec" id="plan"><div class="wrap prose">
  <h2>5. Planul HACCP</h2>
  <p>Apeși „Continuă planul” și mergi pe cei zece pași: echipa și domeniul, produsele, etapele de lucru, verificarea pe teren, pericolele, arborele de decizie, PCC și PRPO, programele preliminare, verificarea și revizuirea, încheierea.</p>
  <ol class="cab-pasi">
    <li><b>Mergi prin unitate cu lista în mână.</b> Etapele trebuie să fie cele de la tine, în ordinea în care se întâmplă.</li>
    <li><b>Pericolele.</b> La fiecare dai probabilitatea și gravitatea. Cifrele din model sunt propuneri.</li>
    <li><b>Arborele de decizie.</b> Răspunzi la întrebări. Dacă iese că nu ai niciun punct critic, scrii de ce.</li>
    <li><b>Limitele.</b> La fiecare punct critic verifici limita, cine măsoară, cât de des și ce faci când este depășită.</li>
    <li><b>Încheierea.</b> „Ce mai lipsește” arată ce ai de verificat. După încheiere, pentru orice schimbare apeși „Revizuiește” și faci o versiune nouă.</li>
    <li><b>Tipărești</b> planul complet, fișele punctelor critice pentru perete și programele preliminare.</li>
  </ol>
  <p class="notice">Planul din program este un punct de plecare. Devine al tău după ce verifici la fața locului fiecare etapă, pericol și limită. Răspunderea pentru el este a unității.</p>
  ${poza('plan-pcc', 'Un punct critic: limita, cum se măsoară și sursa valorii', '../')}
</div></section>
<section class="sec" id="telefon"><div class="wrap prose">
  <h2>6. Foaia zilei pe telefon</h2>
  <ol class="cab-pasi">
    <li><b>Salvezi fișierul.</b> „Registre zilnice” → „Telefon și înregistratoare” → „Salvează fișierul”. Îl trimiți pe telefonul din bucătărie și îl deschizi acolo cu browserul.</li>
    <li><b>Se completează pe telefon.</b> Temperaturile se scriu, curățenia se bifează, fără internet. La sfârșit se apasă „Trimite codul”.</li>
    <li><b>Lipești codul</b> la „Codul primit de pe telefon”, te uiți pe listă și apeși butonul de scris în registre. Până atunci, ce este pe telefon nu este în registru.</li>
  </ol>
  <p class="notice">Unele telefoane nu păstrează ce ai scris dacă închizi pagina; dacă este așa, pagina îți spune. Când schimbi aparatele sau angajații, faci fișierul din nou. Fișierul nu este criptat.</p>
  ${poza('telefon', 'Foaia zilei pe telefon', '../')}
</div></section>
<section class="sec" id="alergeni"><div class="wrap prose">
  <h2>7. Rețete, alergeni, etichete</h2>
  <ol class="cab-pasi">
    <li><b>Ingredientele.</b> Le treci cu alergenii de pe etichetă sau le aduci cu „Import CSV”. Cele fără alergeni verificați rămân „de confirmat”.</li>
    <li><b>Rețetele.</b> Pui ingredientele cu cantitatea lor. Alergenii, valorile nutriționale și costul se calculează singure.</li>
    <li><b>Tipărești.</b> „Alergeni” → tabelul pentru afișat. „Meniu” → meniul pentru clienți sau „Tipărește pentru raft”. „Etichete” → bucătărie sau produs preambalat.</li>
    <li><b>S-a schimbat un ingredient?</b> Îi schimbi alergenii înainte de servire și tipărești din nou.</li>
  </ol>
  <p class="notice">Programul arată ce este declarat. Când un client are o alergie gravă, întrebi bucătarul înainte să servești.</p>
  ${poza('retete', 'O rețetă, cu ingrediente, alergeni și valori nutriționale', '../')}
</div></section>
<section class="sec" id="loturi"><div class="wrap prose">
  <h2>8. Loturi și retrageri</h2>
  <p>Lotul se scrie la recepție și la producție. La „Loturi și retrageri” cauți lotul sau produsul și vezi de la cine a venit, în ce s-a folosit și cui s-a livrat. „Retrage lotul” pornește retragerea și anunțurile de completat; programul nu le trimite singur. „Fă un exercițiu” îți arată cât durează, înainte să ai nevoie de el.</p>
  ${poza('lot', 'Drumul unui lot', '../')}
</div></section>
<section class="sec" id="oameni"><div class="wrap prose">
  <h2>9. Angajați, instruiri și teste</h2>
  <ol class="cab-pasi">
    <li><b>Angajații.</b> „Angajat nou” sau „Import din Excel (CSV)”. La fiecare treci certificatul de igienă și, cu „Aviz nou”, ce a dat medicina muncii. Scrii numai avizul și data, niciodată boala.</li>
    <li><b>Instruirile.</b> Fila „De făcut” arată cine nu a fost instruit și pe ce. Apeși „Fă instruirea”, scrii cine a instruit și cât a durat. Tematicile sunt liste cu subiecte, nu cursuri.</li>
    <li><b>Semnăturile.</b> Pe ecran sau pe tabelul de prezență tipărit. Semnătura de pe ecran este un desen, nu o semnătură electronică calificată.</li>
    <li><b>Testul.</b> Pe ecran, pe hârtie sau pe telefon, ca fișier. Răspunsurile de pe telefon vin ca mesaj și le lipești în program.</li>
  </ol>
  ${poza('instruiri', 'Instruirile: ce este făcut și ce lipsește', '../')}
</div></section>
<section class="sec" id="control"><div class="wrap prose">
  <h2>10. Înainte de un control</h2>
  <ol class="cab-pasi">
    <li><b>„Starea unității”.</b> Rezolvi întâi ce stă la obligațiile din lege, apoi abaterile deschise și actele care expiră.</li>
    <li><b>„Dosar pentru control”.</b> Alegi perioada și capitolele, apoi „Tipărește dosarul”.</li>
    <li><b>După control.</b> Ce a constatat inspectorul treci la controale, cu „Control nou”, iar măsurile primesc termen.</li>
  </ol>
  <p class="notice">Nimeni nu poate garanta rezultatul unui control. Contează ce se face în bucătărie, iar registrele arată asta.</p>
  ${poza('control', 'Alegi ce intră în dosarul pentru control', '../')}
</div></section>
<section class="sec" id="consultant"><div class="wrap prose">
  <h2>11. Dacă ești consultant</h2>
  <ol class="cab-pasi">
    <li><b>Unitățile.</b> „Unitate nouă” sau „Import din Excel (CSV)”. Fiecare are dosarul ei, cu aceleași file ca mai sus.</li>
    <li><b>Vizitele.</b> În „Calendar” apeși „Programare nouă”. În dosar apeși „Vizită nouă”, alegi o listă de verificare și treci neregulile la abateri și măsuri. Raportul îl tipărești sau îl iei în Word.</li>
    <li><b>Termenele.</b> „Termene” arată, din toate unitățile active, ce lipsește și ce expiră.</li>
    <li><b>Actele dintre tine și client.</b> Contractul, oferta și acordul GDPR sunt la „Documente”. Le citești și le adaptezi; pentru efectele lor juridice întreabă un jurist.</li>
    <li><b>Banii.</b> La „Financiar” faci proforme, facturi și chitanțe. Fișierul e-Factura (XML) îl încarci tu în SPV. O factură emisă nu se modifică, se stornează. Confirmă obligațiile fiscale cu contabilul tău.</li>
  </ol>
  ${poza('calendar', 'Calendarul cu vizitele la unități', '../')}
</div></section>
<section class="sec" id="conturi"><div class="wrap prose">
  <h2>12. Conturile</h2>
  <p>În Setări → Conturi apeși „Cont nou” pentru fiecare om care lucrează pe acest calculator. Un cont de angajat vede numai ce este de completat, registrele și alergenii. Un responsabil HACCP lucrează la plan, registre, rețete și documente, fără setări. Conturile angajaților care completează numai registrele nu se numără la licență.</p>
  <p class="notice">Drepturile împart munca în program, dar nu sunt o criptare separată pentru fiecare cont. Dă conturi numai celor în care ai încredere.</p>
  ${poza('angajat', 'Ce vede un angajat', '../')}
</div></section>
<section class="sec" id="copii"><div class="wrap prose">
  <h2>13. Copiile de siguranță</h2>
  <ol class="cab-pasi">
    <li><b>Alege un loc în afara calculatorului.</b> Setări → Copii de siguranță → „Alege folderul”: un stick sau un disc extern. La fiecare închidere, programul pune acolo o copie completă și criptată. Rămân ultimele 10 și câte una pe lună, timp de un an.</li>
    <li><b>Ai șters ceva din greșeală?</b> Uită-te întâi în „Coș” și apasă „Refă”. Numai dacă nu este acolo: încui programul (Ctrl+L), apoi „Alte opțiuni” → „Revino la o stare anterioară”. Atenție: toate datele revin la ziua aleasă, iar ce ai scris după aceea nu mai apare.</li>
    <li><b>Calculator nou.</b> Instalezi programul. Pe primul ecran apeși „Am deja o cheie”, bifezi acordurile, scrii cheia și o activezi; dacă ești încă în probă, apeși „Pornește proba”. Pe ecranul „Bine ai venit!” apeși „Am deja o copie de siguranță”, alegi fișierul .bobohaccp de pe stick și scrii parola din ziua copiei.</li>
  </ol>
  <p class="notice"><b>O copie de pe același calculator nu te ajută dacă se strică discul sau se fură laptopul.</b> Pune una pe un stick chiar din prima zi.</p>
</div></section>
<section class="sec" id="licenta"><div class="wrap prose">
  <h2>14. Licența</h2>
  <p>După plată, cheia apare pe loc pe pagina de confirmare. O copiezi și o pui în Setări → Licență. O trimitem și pe email. Descarcă și fișierul cu confirmarea comenzii.</p>
  <p>Cu licență, programul poate lucra fără internet cel mult 30 de zile la rând. Schimbi calculatorul? Pe cel vechi apeși „Mută pe alt calculator” și locul se eliberează. Dacă s-a stricat, ne scrii și îl eliberăm noi.</p>
  <p><a class="btn gold" href="../index.html#pret">Vezi prețurile</a></p>
</div></section>
<section class="sec" id="probleme"><div class="wrap prose">
  <h2>15. Dacă nu merge</h2>
  <ul>
    <li><b>Antivirusul oprește instalarea.</b> Verifică întâi codul SHA-256 de la <a href="#instalare">Instalare</a>, apoi scrie-ne ce mesaj ai primit.</li>
    <li><b>„Doar citire”.</b> Proba s-a terminat, licența nu s-a mai putut verifica de 30 de zile, licența a fost anulată, ceasul calculatorului este greșit sau ai retras acordul. În Setări → Licență scrie care este cauza.</li>
    <li><b>O eroare care se repetă.</b> Ne poți trimite fișierul <code>jurnal-erori.txt</code>. Îl găsești dacă scrii <code>%LocalAppData%\\BoboSoft\\HACCP</code> în bara de adrese din Explorer. Cuprinde ora, comanda și felul erorii, fără date despre unități sau angajați.</li>
    <li><b>Vrei PDF, nu hârtie.</b> La imprimantă alegi „Salvare ca PDF”.</li>
    <li><b>Dezinstalare.</b> Se face din Windows. Datele rămân pe calculator. Dacă dai sau vinzi calculatorul, scrie-ne: îți spunem ce folder se șterge.</li>
  </ul>
  <p>Scrie-ne la <a href="mailto:grigore.bobo.d@gmail.com">grigore.bobo.d@gmail.com</a> sau pe <a href="https://wa.me/40758078781" rel="noopener">WhatsApp</a>. Te rugăm să nu trimiți date despre unități sau angajați și nici capturi în care se văd nume.</p>
</div></section>` });

/* ------------------------------------------------ termenii: versiunea curentă și arhiva ei */
const md = fs.readFileSync(path.join(ROOT, 'haccp/TERMENI.md'), 'utf8');
if (md.includes('{{')) throw new Error('TERMENI.md: a rămas un loc necompletat');
const ver = md.match(/^Versiunea (\d+)\.(\d+)/m), arh = `v${ver[1]}-${ver[2]}`;
const corp = (nota) => `<div class="page-head"><div class="wrap"><p class="crumbs"><a href="/haccp/">BOBO HACCP</a> › Termeni</p></div></div><section class="sec" style="padding-top:20px"><div class="wrap prose">${nota}${markdown(md).replace(/<h1([^>]*)>(Partea[^<]*)<\/h1>/g, "<h2$1>$2</h2>")}</div></section>`;
const T = { title: 'Termeni și confidențialitate: BOBO HACCP', description: 'Contractul de licență, termenii de vânzare, retragerea în 14 zile și confidențialitatea pentru BOBO HACCP.' };
out('haccp/termeni/index.html', { ...T, body: corp(`<p class="muted small"><a href="${arh}/index.html">Versiunea ${ver[1]}.${ver[2]}, pagină care nu se mai schimbă</a></p>`) });
if (!fs.existsSync(path.join(ROOT, `haccp/termeni/${arh}/index.html`)) || process.argv.includes('--rescrie-arhiva')) out(`haccp/termeni/${arh}/index.html`, { ...T, title: `Termeni BOBO HACCP, versiunea ${ver[1]}.${ver[2]}`, body: corp('') });

/* ------------------------------------------------ retragerea din contract */
out('haccp/retragere/index.html', {
  title: 'Retrage-te din contract | BOBO HACCP',
  description: 'Retragerea din contract pentru licența BOBO HACCP: în 14 zile de la plată, fără motiv, cu toți banii înapoi.',
  body: `${STIL}
<div class="page-head"><div class="wrap"><p class="crumbs"><a href="../index.html">BOBO HACCP</a> › Retragere</p><h1>Retrage-te din contract aici</h1>
<p class="lead">Dacă ai cumpărat licența în ultimele 14 zile, te poți retrage fără să ne spui motivul. Primești toți banii înapoi în cel mult 14 zile. Datele tale rămân pe calculatorul tău (<a href="../termeni/index.html">termeni</a>, pct. 8).</p></div></div>
<section class="sec"><div class="wrap prose">
<form id="retragere" class="cab-form" novalidate>
  <label for="rNume">Numele tău</label><input id="rNume" type="text" autocomplete="name" required maxlength="120">
  <label for="rEmail">Adresa de email (ideal, cea folosită la plată)</label><input id="rEmail" type="email" autocomplete="email" required maxlength="254">
  <label for="rCheie">Cheia de licență (opțional)</label><input id="rCheie" type="text" autocomplete="off" spellcheck="false" maxlength="40" placeholder="BOBO-XXXX-XXXX-XXXX-XXXX">
  <label for="rData">Data plății (opțional)</label><input id="rData" type="date">
  <label for="rMesaj">Mesaj (opțional)</label><textarea id="rMesaj" maxlength="500" rows="3"></textarea>
  <p class="muted small">Prin „Confirmă retragerea” ne declari că te retragi din contractul privind licența BOBO HACCP. Nu scrie nimic despre angajații sau clienții tăi. Datele le folosim ca să îți rezolvăm cererea și le păstrăm 3 ani, ca dovadă (<a href="../termeni/index.html">termeni</a>, pct. 16).</p>
  <button type="submit" class="btn gold" id="rTrimite">Confirmă retragerea</button><p id="rMsg" role="status" aria-live="polite"></p>
</form>
<noscript><p>Formularul are nevoie de JavaScript. Scrie-ne la grigore.bobo.d@gmail.com că te retragi din contractul BOBO HACCP, cu numele și emailul folosit la plată.</p></noscript>
<div id="rGata" class="card" hidden tabindex="-1"></div>
<p class="muted">Poți trimite cererea și pe email la <a href="mailto:grigore.bobo.d@gmail.com">grigore.bobo.d@gmail.com</a> sau pe WhatsApp la +40 758 078 781, cu orice formulare clară.</p>
</div></section><script src="retragere.js" defer></script>` });
console.log('genereaza-haccp: 5 pagini, termenii', arh);
