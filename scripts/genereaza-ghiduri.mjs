// Ghidurile scrise pentru căutări (cabinet/ghiduri, kineto/ghiduri și două ghiduri din transcriere/ghiduri).
// Rulare: node scripts/genereaza-ghiduri.mjs && node scripts/actualizeaza-pagini.mjs
// Reguli: doar funcții care există în programe; textele legale doar din actul citat, cu data la care a fost citit.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { ROOT, pageShell, esc } from './lib/sablon.mjs';

const DOMENIU = 'https://bobobrowser.eu';
const NUTRITIE_V = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/nutritie.json'), 'utf8')).la_vanzare !== false;
const PRODUS = {
  cabinet: { nume: 'BOBO Cabinet', cta: `<section class="sec"><div class="wrap center"><div class="eyebrow">Program pentru psihologi, pe Windows</div><h2>Încearcă BOBO Cabinet 30 de zile, gratuit</h2><p class="lead">Dosare, programări, documente, facturi și registre, criptate pe calculatorul tău. Fără card, fără cont. Apoi 299 lei, o singură dată.</p><p><a class="btn gold" href="../../index.html">Vezi programul</a> <a class="btn ghost" href="../../ghid/index.html">Cum se instalează</a></p></div></section>`, nota: 'BOBO Cabinet este un produs independent al Denciuț Grigore Bogdan I.I. Nu este realizat, aprobat sau recomandat de Colegiul Psihologilor din România.' },
  kineto: { nume: 'BOBO Kineto', cta: `<section class="sec"><div class="wrap center"><div class="eyebrow">Program pentru fizioterapeuți, pe Windows</div><h2>Încearcă BOBO Kineto 30 de zile, gratuit</h2><p class="lead">Registru, evaluări, planuri, exerciții cu desene, programări și facturi, criptate pe calculatorul tău. Fără card, fără cont. Apoi 299 lei, o singură dată.</p><p><a class="btn gold" href="../../index.html">Vezi programul</a> <a class="btn ghost" href="../../ghid/index.html">Cum se instalează</a></p></div></section>`, nota: 'BOBO Kineto este un produs independent al Denciuț Grigore Bogdan I.I. Nu este realizat, aprobat sau recomandat de Colegiul Fizioterapeuților din România.' },
  traducator: { nume: 'BOBO Traducător', cta: `<section class="sec"><div class="wrap center"><div class="eyebrow">Program pentru traducători autorizați, pe Windows</div><h2>Încearcă BOBO Traducător 30 de zile, gratuit</h2><p class="lead">Comenzi, termene, numărarea paginilor, certificări, registre și facturi, criptate pe calculatorul tău. Fără card, fără cont. Apoi 299 lei, o singură dată.</p><p><a class="btn gold" href="../../index.html">Vezi programul</a> <a class="btn ghost" href="../../ghid/index.html">Cum se instalează</a></p></div></section>`, nota: 'BOBO Traducător este un produs independent al Denciuț Grigore Bogdan I.I. Nu este realizat, aprobat sau recomandat de Ministerul Justiției ori de camerele notarilor publici.' },
  nutritie: { nume: 'BOBO Nutriție', cta: NUTRITIE_V ? `<section class="sec"><div class="wrap center"><div class="eyebrow">Program pentru nutriționiști și dieteticieni, pe Windows</div><h2>Încearcă BOBO Nutriție 30 de zile, gratuit</h2><p class="lead">Evaluări, planuri alimentare, programări, acte și facturi, criptate pe calculatorul tău. Fără card, fără cont. Apoi 299 lei, o singură dată.</p><p><a class="btn gold" href="../../index.html">Vezi programul</a> <a class="btn ghost" href="../../ghid/index.html">Cum se instalează</a></p></div></section>` : `<section class="sec"><div class="wrap center"><div class="eyebrow">Program pentru nutriționiști și dieteticieni, pe Windows</div><h2>BOBO Nutriție vine în curând</h2><p class="lead">Evaluări, planuri alimentare, programări, acte și facturi, criptate pe calculatorul tău. Facem ultimele probe înainte de vânzare.</p><p><a class="btn gold" href="../../index.html">Vezi programul</a></p></div></section>`, nota: 'BOBO Nutriție este un produs independent al Denciuț Grigore Bogdan I.I. Nu este realizat, aprobat sau recomandat de vreun colegiu profesional.' },
  ssm: { nume: 'BOBO SSM', cta: `<section class="sec"><div class="wrap center"><div class="eyebrow">Program pentru specialiști în securitatea muncii, pe Windows</div><h2>Încearcă BOBO SSM 30 de zile, gratuit</h2><p class="lead">Evaluări de risc, planuri, instruiri, documente și termene, criptate pe calculatorul tău. Fără card, fără cont. Apoi 299 lei, o singură dată.</p><p><a class="btn gold" href="../../index.html">Vezi programul</a> <a class="btn ghost" href="../../ghid/index.html">Cum se instalează</a></p></div></section>`, nota: 'BOBO SSM este un produs independent al Denciuț Grigore Bogdan I.I. Nu este realizat, aprobat sau recomandat de Inspecția Muncii, de Ministerul Muncii, de Inspectoratul General pentru Situații de Urgență sau de INCDPM.' },
  haccp: { nume: 'BOBO HACCP', cta: `<section class="sec"><div class="wrap center"><div class="eyebrow">Program pentru firme alimentare și consultanți, pe Windows</div><h2>Încearcă BOBO HACCP 30 de zile, gratuit</h2><p class="lead">Planul HACCP, registrele, alergenii și etichetele, criptate pe calculatorul tău. Fără card, fără cont. Apoi 299 lei, o singură dată.</p><p><a class="btn gold" href="../../index.html">Vezi programul</a> <a class="btn ghost" href="../../ghid/index.html">Cum se instalează</a></p></div></section>`, nota: 'BOBO HACCP este un produs independent al Denciuț Grigore Bogdan I.I. Nu este realizat, aprobat sau recomandat de ANSVSA, de direcțiile sanitare veterinare (DSVSA), de direcțiile de sănătate publică (DSP), de ANPC sau de Comisia Europeană.' },
  service: { nume: 'BOBO Service', cta: `<section class="sec"><div class="wrap center"><div class="eyebrow">Program pentru service-uri de reparații, pe Windows</div><h2>Încearcă BOBO Service 30 de zile, gratuit</h2><p class="lead">Fișe de reparație, devize, piese, garanții și facturi, criptate pe calculatorul tău. Fără card, fără cont. Apoi 299 lei, o singură dată.</p><p><a class="btn gold" href="../../index.html">Vezi programul</a> <a class="btn ghost" href="../../ghid/index.html">Cum se instalează</a></p></div></section>`, nota: 'BOBO Service este un produs independent al Denciuț Grigore Bogdan I.I. Nu este realizat, aprobat sau recomandat de ANPC, de ANAF, de Comisia Europeană sau de producătorii aparatelor.' },
  'limbile-bibliei': { nume: 'Limbile Bibliei cu BOBO', cta: `<section class="sec"><div class="wrap center"><div class="eyebrow">Curs în română, direct în browser</div><h2>Începe cu lecțiile gratuite</h2><p class="lead">Primele trei lecții de greacă, primele trei de ebraică și două lecturi sunt gratuite. Cursul întreg costă 149 lei, o singură dată.</p><p><a class="btn gold" href="../../aplicatie/index.html">Deschide lecțiile</a> <a class="btn ghost" href="../../index.html">Vezi cursul</a></p></div></section>`, nota: '' },
  transcriere: { nume: 'BOBO Transcriere', cta: `<section class="sec"><div class="wrap center"><div class="eyebrow">30 de zile complet gratuit</div><h2>Încearcă pe înregistrările tale</h2><p class="lead">Toate funcțiile, fără card și fără email. Apoi, dacă vrei, licență pe viață <span data-pret>49,45 € / 248 lei</span>, o singură plată. Fără licență, transcrii în continuare gratuit înregistrări de până la 5 minute.</p><p><a class="btn gold" href="../../descarcare/index.html">Descarcă BOBO Transcriere</a> <a class="btn ghost" href="../../functii/index.html">Vezi toate funcțiile</a></p></div></section>`, nota: '' },
};
// Ghidurile din scripts/ghiduri/<sectiune>.mjs (export default [ {id,data,img,titlu,scurt,desc,lead,corp,surse,citit} ]) se adaugă celor de mai jos.
const tabel = (cap, randuri) => `<div class="table-wrap"><table><thead><tr>${cap.map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>${randuri.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const HCD3 = 'https://legislatie.just.ro/Public/DetaliiDocument/152041', HG788 = 'https://legislatie.just.ro/Public/DetaliiDocumentAfis/147885';

const GHIDURI = [
  {
    sec: 'cabinet', id: 'registre-profesionale-psiholog', data: '2026-12-23', img: 'cabinet/img/dosar.jpg',
    titlu: 'Registrele profesionale ale psihologului: care sunt și cum se completează', scurt: 'Registre profesionale psiholog: model și reguli',
    desc: 'Cele trei registre ale cabinetului de psihologie după Hotărârea nr. 3/2013: coloanele din anexe, ce se ține pe hârtie, numerotarea și legarea în cărți.',
    lead: 'Hotărârea nr. 3/2013 a Colegiului Psihologilor cere trei registre. Iată ce coloane are fiecare și cum se țin, pe înțelesul tuturor.',
    corp: `<h2>Pe scurt</h2>
<ul>
<li>Sunt trei: registrul actelor profesionale, registrul contractelor și registrul general al corespondenței.</li>
<li>Registrul actelor se ține obligatoriu <strong>și pe hârtie, și electronic</strong>, și se completează zilnic.</li>
<li>Pe hârtie: A4 pe lat, pagini numerotate, legate în cărți de 100 sau 200 de file.</li>
<li>Registrele se organizează anual.</li>
</ul>
<h2>Registrul de evidență a actelor profesionale (anexa nr. 1)</h2>
<p>Este obligatoriu pentru toate formele de exercitare a profesiei și se întocmește în cel mult 30 de zile de la înființarea formei. Coloanele din model:</p>
${tabel(['Coloana', 'Ce scrii'], [
      ['Numărul și data înregistrării', 'ora, ziua, luna, anul'],
      ['Denumirea beneficiarului / CNP', 'numele și prenumele'],
      ['Specialitatea', 'de exemplu psihologie clinică, psihologia muncii și organizațională, psihologia transporturilor'],
      ['Denumirea și concluziile sumare ale actului', 'aviz psihologic, raport de evaluare, raport de expertiză; de exemplu apt / inapt'],
      ['Seria și numărul timbrului sau matca lui', 'matca se lipește în registru'],
      ['Semnătura beneficiarului', 'pe hârtie'],
    ])}
<p>Consilierea psihologică și psihoterapia se evidențiază numai prin înscrierea în registre (art. 3 alin. 2). Avizele, rapoartele și celelalte acte cu concluziile unei evaluări psihologice cer și timbru profesional (art. 5).</p>
<h2>Registrul contractelor de prestări servicii (anexa nr. 2)</h2>
<ul>
<li>numărul și data înregistrării</li>
<li>denumirea beneficiarului, persoană fizică sau juridică</li>
<li>numărul și data din evidența beneficiarului, dacă este persoană juridică</li>
<li>pe scurt, obiectul contractului și data încheierii (numărul de examinări)</li>
<li>observații</li>
</ul>
<h2>Registrul general al corespondenței (anexa nr. 3)</h2>
<ul>
<li>numărul și data înregistrării</li>
<li>cine a expediat actul, cu numărul și data lui</li>
<li>cui i se expediază actul și data actului</li>
<li>conținutul, pe scurt</li>
<li>observații</li>
</ul>
<h2>Cum se țin pe hârtie</h2>
<ol>
<li>Tipărești registrul după modelul oficial, pe A4 așezat pe lat.</li>
<li>Numerotezi paginile în ordine crescătoare și le legi în cărți de 100 sau 200 de file.</li>
<li>Pe verso-ul ultimei file scrii numărul de pagini și data numerotării. Ultima filă poartă și semnătura ta, cu parafa sau ștampila.</li>
<li>Păstrezi registrele la sediul cabinetului și le prezinți la controlul profesional.</li>
</ol>
<h2>Greșeli care pot costa</h2>
<ul>
<li>Un act emis fără timbru, fără parafă sau fără ștampila cabinetului este abatere disciplinară (art. 9 alin. 2).</li>
<li>La fel este actul neînregistrat ori seria și numărul timbrului netrecute în registru (art. 9 alin. 3).</li>
<li>Timbrele cumpărate și nefolosite într-un an nu se mai folosesc în anul următor: se arhivează, nu se aruncă (art. 8).</li>
</ul>
<h2>Când se închide activitatea</h2>
<p>Registrul actelor se închide și se arhivează în cadrul formei de exercitare unde ai lucrat, iar tu obții o dovadă a închiderii, cu numărul de înregistrări (art. 2 alin. 4).</p>
<h2>Cum te ajută BOBO Cabinet</h2>
<p><a href="../../index.html">BOBO Cabinet</a> are cele trei registre cu coloanele din anexe. Adaugi un act cu „Poziție nouă” sau direct din lista de documente, cu „În registru”; numerele se dau în ordine, iar o greșeală se îndreaptă cu motiv. Apoi tipărești paginile. Programul pregătește registrul pe hârtie, nu îl înlocuiește. Pașii sunt în <a href="../../ghid/index.html#registre">ghidul de folosire</a>. Vezi și <a href="../pastrarea-dosarelor-psiholog/index.html">cât se păstrează dosarele</a>.</p>`,
    surse: [['Hotărârea nr. 3/2013 a Colegiului Psihologilor din România, cu modificările din Hotărârea nr. 11/2019', HCD3]],
    citit: 'Am citit forma consolidată a hotărârii la 22 decembrie 2026, într-o copie arhivată în octombrie 2025. Verifică pe legislatie.just.ro sau pe copsi.ro dacă s-a schimbat ceva.',
  },
  {
    sec: 'cabinet', id: 'pastrarea-dosarelor-psiholog', data: '2026-12-23', img: 'cabinet/img/notite.jpg',
    titlu: 'Cât timp păstrează psihologul dosarele clienților și cum le ține în siguranță', scurt: 'Cât se păstrează dosarele la psiholog: 10 ani',
    desc: 'Probele, rezultatele, însemnările și înregistrările psihologului se păstrează cel puțin 10 ani. De când se numără, ce urmează după și cum le ții în siguranță.',
    lead: 'Regula de bază: cel puțin 10 ani de la încheierea relației profesionale. Iată ce acoperă, de unde vine și ce înseamnă în practică.',
    corp: `<h2>Regula de 10 ani</h2>
<p>Probele psihologice aplicate, rezultatele lor, însemnările și înregistrările se păstrează în condiții de siguranță <strong>cel puțin 10 ani de la încheierea relațiilor profesionale</strong>, dacă altă lege nu cere mai mult. O spun și normele de aplicare a Legii nr. 213/2004 (art. 47), și Codul deontologic (pct. 42).</p>
<ul>
<li><strong>De când se numără:</strong> de la încheierea relației cu acel client, nu de la prima ședință.</li>
<li><strong>Ce intră aici:</strong> testele, rezultatele, notițele de ședință, înregistrările audio sau video.</li>
<li><strong>Cine răspunde:</strong> psihologul și, după caz, angajatorul (art. 48).</li>
<li><strong>Ce urmează după termen:</strong> materialele se distrug în totalitate, potrivit legii.</li>
</ul>
<p>Pentru facturi și registrele contabile se aplică termene separate, din legislația fiscală. Întreabă contabilul.</p>
<h2>Ce înseamnă „în condiții de siguranță”</h2>
<p>Codul deontologic cere eforturi rezonabile ca datele să fie stocate și arhivate în siguranță, indiferent de suport (pct. 41). În practică:</p>
<ol>
<li><strong>Hârtia</strong> stă sub cheie, separat de ce e la vederea clienților.</li>
<li><strong>Calculatorul</strong> are parolă, iar dosarele sunt criptate. Dacă se fură laptopul, nimeni nu le citește.</li>
<li><strong>Ai o copie în altă parte</strong>, criptată: un stick sau un disc extern. O copie de pe același calculator nu ajută dacă se strică discul.</li>
<li><strong>Încui ecranul</strong> când ieși din cameră.</li>
<li><strong>Încerci copia</strong> din când în când: o copie pe care nu ai deschis-o niciodată este doar o speranță.</li>
</ol>
<h2>Dacă folosești un serviciu online</h2>
<p>Dosarele conțin date despre sănătate, protejate special de GDPR (art. 9). Dacă le ții la un furnizor online, ai nevoie de un contract de prelucrare a datelor cu el (art. 28), iar clienții trebuie informați. Verifică dacă tipul tău de cont include acest contract.</p>
<h2>Înregistrările ședințelor</h2>
<p>Înregistrarea audio sau video cere permisiunea clientului ori a reprezentantului legal, <strong>înainte</strong> de a începe (Codul deontologic, pct. 39).</p>
<h2>Cum te ajută BOBO Cabinet</h2>
<p><a href="../../index.html">BOBO Cabinet</a> ține dosarele criptate pe calculatorul tău și se încuie singur când nu lucrezi. Face o copie în fiecare zi de lucru, iar la închidere pune una completă, criptată, pe stick sau pe discul extern ales de tine. Dacă nu cumperi licența după probă, poți deschide, tipări și exporta în continuare tot ce ai scris. Vezi și <a href="../registre-profesionale-psiholog/index.html">registrele profesionale obligatorii</a>.</p>`,
    surse: [['Normele metodologice de aplicare a Legii nr. 213/2004, aprobate prin HG nr. 788/2005, art. 47–48', HG788], ['Codul deontologic al profesiei de psiholog cu drept de liberă practică, pct. 39–42 (Colegiul Psihologilor din România)', 'https://www.copsi.ro/'], ['Regulamentul (UE) 2016/679 (GDPR), art. 9 și 28', 'https://eur-lex.europa.eu/eli/reg/2016/679/oj?locale=ro']],
    citit: 'Am citit normele și Codul la 22 decembrie 2026, în forme consolidate. Textul de aici este informativ și nu ține loc de consultanță juridică.',
  },
  {
    sec: 'kineto', id: 'registru-de-pacienti-fizioterapeut', data: '2026-12-23', img: 'kineto/img/registre.jpg',
    titlu: 'Registrul de pacienți al fizioterapeutului: coloanele din modelul Colegiului', scurt: 'Registru de pacienți fizioterapeut: model, coloane',
    desc: 'Ce coloane are registrul de pacienți din modelul Colegiului Fizioterapeuților (Hotărârea nr. 77/2025), cum se leagă de fișa de examinare și ce greșeli să eviți.',
    lead: 'Colegiul Fizioterapeuților a publicat un model de registru de pacienți, cu zece coloane. Iată ce scrii în fiecare și cum îl ții fără bătăi de cap.',
    corp: `<h2>Cele zece coloane</h2>
${tabel(['Nr.', 'Coloana', 'Ce scrii'], [
      ['1', 'Nr. crt.', 'în ordine; același număr îl poartă și fișa de examinare'],
      ['2', 'Data', 'ziua, luna, anul prezentării'],
      ['3', 'Numele și prenumele', 'ale pacientului'],
      ['4', 'CNP', ''],
      ['5', 'Adresa', ''],
      ['6', 'Telefon', ''],
      ['7', 'Prescripția medicală', 'scrisoare medicală, bilet de trimitere, bilet de externare sau plan de reabilitare'],
      ['8', 'Medicul curant sau prescriptor', 'nume, prenume, specialitate'],
      ['9', 'Diagnosticul clinic', 'cel stabilit de medic'],
      ['10', 'Tipul prezentării', 'evaluare, tratament sau reevaluare'],
    ])}
<p>Modelul este aprobat prin Hotărârea Consiliului Național al Colegiului Fizioterapeuților din România nr. 77/2025, modificată prin hotărârile nr. 137/2025 și nr. 31/2026. Este un cadru minimal: folosirea lui nu te scutește de celelalte obligații.</p>
<h2>De ce apar prescripția și medicul</h2>
<p>Fizioterapeutul lucrează pe baza prescripției medicale și a diagnosticului clinic (Legea nr. 229/2016, art. 4 și 13). De aceea, la prima vizită cere documentul medical înainte de orice altceva. O copie a lui se atașează la <a href="../fisa-de-evaluare-kinetoterapie/index.html">fișa de examinare</a>.</p>
<h2>Cum îl ții ușor la zi</h2>
<ol>
<li>Completezi rândul în ziua prezentării, nu la sfârșitul săptămânii.</li>
<li>Verifici dacă ai prescripția, medicul și diagnosticul. Acestea lipsesc cel mai ușor.</li>
<li>Alegi corect tipul prezentării: evaluare, tratament sau reevaluare.</li>
<li>O greșeală se îndreaptă la vedere, cu motivul ei, nu se șterge.</li>
<li>Ții registrul într-un loc sigur: are CNP-uri și diagnostice, adică date despre sănătate, protejate de GDPR.</li>
</ol>
<h2>Pe hârtie sau pe calculator?</h2>
<p>Un program te scapă de scris de două ori aceleași date. Dacă poți renunța la registrul pe hârtie depinde de cerințele în vigoare ale Colegiului și ale direcției de sănătate publică din județul tău. Întreabă-i înainte. Tot pe ei întreabă-i și cât timp îl păstrezi: noi nu am găsit un termen scris explicit pentru fizioterapeuți.</p>
<h2>Cum te ajută BOBO Kineto</h2>
<p>În <a href="../../index.html">BOBO Kineto</a>, registrul are coloanele din model. Prezentările se trec cu un clic, în ordine, cu numerele date automat, iar programul te avertizează când lipsesc prescripția, medicul sau diagnosticul. O corectură cere motiv, iar varianta veche rămâne în istoric. Registrul se poate tipări.</p>`,
    surse: [['Colegiul Fizioterapeuților din România: hotărârile Consiliului Național nr. 77/2025, 137/2025 și 31/2026', 'https://colegiulfizioterapeutilor.ro/'], ['Legea nr. 229/2016 privind organizarea și exercitarea profesiei de fizioterapeut', 'https://legislatie.just.ro/']],
    citit: 'Am citit modelele pe site-ul Colegiului la 22 decembrie 2026. Verifică acolo dacă au apărut versiuni noi.',
  },
  {
    sec: 'kineto', id: 'fisa-de-evaluare-kinetoterapie', data: '2026-12-23', img: 'kineto/img/evaluare.jpg',
    titlu: 'Fișa de evaluare în kinetoterapie: ce conține și cum o completezi', scurt: 'Fișă de evaluare kinetoterapie: ce conține',
    desc: 'Ce cuprinde fișa de examinare din modelul Colegiului Fizioterapeuților: evaluarea somato-funcțională, obiectivele, planul, evaluarea finală și acordul.',
    lead: 'O fișă bună arată de unde a pornit pacientul, unde vrei să ajungeți și ce s-a schimbat. Iată părțile ei, după modelul Colegiului Fizioterapeuților.',
    corp: `<h2>Înainte de evaluare</h2>
<ul>
<li><strong>Prescripția medicală</strong>, cu diagnosticul clinic. O copie se atașează la fișă.</li>
<li><strong>Acordul informat</strong> al pacientului sau al reprezentantului legal. Modelul Colegiului are o parte semnată înainte de evaluare și una după, când îi explici planul.</li>
<li><strong>Numărul fișei</strong>: este cel din <a href="../registru-de-pacienti-fizioterapeut/index.html">registrul de pacienți</a>.</li>
</ul>
<h2>Evaluarea somato-funcțională</h2>
<p>Modelul are o listă de semne. La fiecare bifezi dacă există, scrii segmentul sau regiunea și observațiile:</p>
<ul>
<li>durere; inflamație sau tumefacție; edem sau limfedem</li>
<li>limitarea amplitudinii de mișcare (ROM); instabilitate articulară</li>
<li>modificări ale tonusului muscular; deviații în ax, deposturare</li>
<li>tulburări de sensibilitate, de prehensiune, de mers, de coordonare</li>
<li>altele</li>
</ul>
<p>Scalele folosite se atașează la fișă.</p>
<h2>Pune cifre, nu doar cuvinte</h2>
<p>„Mai bine” nu se poate compara. Notează la prima evaluare, apoi la fel, în aceleași condiții, la reevaluare:</p>
<ul>
<li>durerea de la 0 la 10</li>
<li>mobilitatea în grade, pe fiecare parte</li>
<li>forța musculară de la 0 la 5</li>
<li>circumferințele în centimetri, măsurate în același loc</li>
<li>un test de funcție potrivit pacientului, de exemplu ridicat și mers sau mersul pe 6 minute</li>
</ul>
<h2>Obiectivele și planul</h2>
<p>Modelul listează obiective generale, printre care ameliorarea durerii, creșterea amplitudinii de mișcare, a forței sau a stabilității, reeducarea echilibrului și a coordonării, reeducarea respiratorie și prevenirea complicațiilor. Pe lângă ele, scrie obiective specifice, cu cifră și termen. De exemplu: „flexia genunchiului de la 80 la 110 grade în patru săptămâni”.</p>
<p>În plan treci procedurile, frecvența și numărul de ședințe.</p>
<h2>Evaluarea finală</h2>
<p>La sfârșit compari cu prima evaluare și notezi, la fiecare obiectiv, dacă a fost atins, dacă starea s-a ameliorat sau dacă a rămas staționară.</p>
<h2>Cum te ajută BOBO Kineto</h2>
<p><a href="../../index.html">BOBO Kineto</a> are fișa după acest model și o tipărește cu antetul tău. Are hartă a durerii, mobilitate, forță, circumferințe și teste cronometrate, iar lângă valoarea de azi vezi valoarea de data trecută. Programul arată cifrele, nu le interpretează: concluzia este a ta.</p>`,
    surse: [['Colegiul Fizioterapeuților din România: Hotărârea Consiliului Național nr. 77/2025, cu modificările ulterioare (fișa de examinare și acordul informat)', 'https://colegiulfizioterapeutilor.ro/'], ['Legea nr. 229/2016 privind organizarea și exercitarea profesiei de fizioterapeut', 'https://legislatie.just.ro/']],
    citit: 'Am citit modelele pe site-ul Colegiului la 22 decembrie 2026. Exemplele cu cifre sunt ilustrative, nu recomandări de tratament.',
  },
  {
    sec: 'transcriere', id: 'mesaj-vocal-whatsapp-in-text', data: '2026-12-23', img: 'transcriere/img/editor-podcast.jpg',
    titlu: 'Cum transformi un mesaj vocal WhatsApp în text, în română', scurt: 'Mesaj vocal WhatsApp în text, în română: cum faci',
    desc: 'Salvezi mesajul vocal din WhatsApp pe calculator (fișier OPUS sau OGG) și îl transformi în text în română, cu diacritice, fără să îl trimiți pe un site.',
    lead: 'Ai primit un mesaj vocal de zece minute și îți trebuie doar adresa din el? Îl salvezi pe calculator și îl citești.',
    corp: `<h2>Pe scurt</h2>
<ol>
<li>Salvezi mesajul vocal pe calculator.</li>
<li>Îl tragi în <a href="../../index.html">BOBO Transcriere</a>.</li>
<li>Citești, copiezi sau exporți textul.</li>
</ol>
<h2>1. Salvează mesajul vocal</h2>
<p>Deschide WhatsApp pe calculator, găsește mesajul vocal, deschide meniul lui și alege descărcarea. Fișierul are de obicei terminația <code>.ogg</code> sau <code>.opus</code>. Dacă îl ai pe telefon, îl poți trimite din aplicație pe adresa ta de email și îl salvezi de acolo. Numele butoanelor diferă de la o versiune WhatsApp la alta.</p>
<h2>2. Transcrie-l</h2>
<p>Tragi fișierul în fereastra programului. Nu trebuie convertit: OGG și OPUS merg direct, la fel ca MP3, WAV sau M4A. Româna este limba implicită. Poți pune mai multe mesaje deodată; se transcriu pe rând.</p>
<h2>3. Folosește textul</h2>
<p>Textul iese cu diacritice și punctuație, fără „ăă” și „îî”. Dacă un cuvânt nu e clar, dai clic pe el și auzi exact acel moment. Exporți în TXT, Word sau PDF.</p>
<h2>Cât costă</h2>
<p>Primele 30 de zile ai totul gratuit. După aceea, <strong>înregistrările de până la 5 minute rămân gratuite</strong>, oricâte, deci cele mai multe mesaje vocale intră aici. Pentru cele mai lungi ai nevoie de <a href="../../preturi/index.html">licență</a>.</p>
<h2>Mesajele rămân la tine</h2>
<p>Transcrierea se face pe calculatorul tău. Mesajul nu este încărcat pe niciun site. Respectă totuși omul care ți l-a trimis: nu publica și nu da mai departe textul fără acordul lui.</p>
<p>Ai o înregistrare mai lungă? Vezi <a href="../transformare-audio-in-text/index.html">cum transformi audio în text</a>.</p>`,
    surse: [], citit: '',
  },
  {
    sec: 'transcriere', id: 'transcriere-interviuri-licenta-cercetare', data: '2026-12-23', img: 'transcriere/img/editor-podcast.jpg',
    titlu: 'Cum transcrii interviurile pentru licență, disertație sau cercetare', scurt: 'Transcriere interviuri pentru licență și cercetare',
    desc: 'Transcrierea interviurilor pentru lucrarea de licență, disertație sau doctorat: acordul participanților, vorbitori separați, anonimizare și export în Word.',
    lead: 'Transcrisul de mână al interviurilor poate mânca săptămâni din lucrare. Iată cum lași calculatorul să facă prima variantă, iar tu rămâi cu verificarea.',
    corp: `<h2>Înainte de interviu</h2>
<ul>
<li><strong>Cere acordul</strong> pentru înregistrare și spune la ce folosești textul. Multe facultăți au un formular; întreabă coordonatorul.</li>
<li><strong>Înregistrează curat:</strong> telefonul pe masă, aproape de cel care vorbește, într-o cameră fără muzică.</li>
<li><strong>Hotărăște stilul transcrierii</strong> împreună cu coordonatorul: cuvânt cu cuvânt, cu ezitări, sau text curățat.</li>
</ul>
<h2>Transcrierea, pas cu pas</h2>
<ol>
<li>În <a href="../../index.html">BOBO Transcriere</a> treci în dicționarul personal numele și termenii din tema ta.</li>
<li>Alegi șablonul <strong>Interviu</strong> și lași separarea vorbitorilor pornită. Dacă știi câți sunt, alegi numărul.</li>
<li>Adaugi toate înregistrările. Intră în coadă și se transcriu pe rând. La multe ore de interviu, o lași peste noapte.</li>
<li>Redenumești „Vorbitor 1” și „Vorbitor 2” în „Intervievator” și „Participant 1”. Numele se schimbă peste tot.</li>
</ol>
<h2>Verifică ascultând</h2>
<p>Nicio transcriere automată nu este perfectă. În editor dai clic pe un cuvânt și sunetul pornește de acolo, așa că verifici repede pasajele pe care le citezi. Dacă îți trebuie ezitările și repetițiile, folosește textul brut: programul îl păstrează mereu, pe lângă cel curățat. În editor îl vezi cu „Arată textul brut”, iar la export alegi „brut”.</p>
<h2>Anonimizează</h2>
<p>Cu „Caută și înlocuiește” schimbi numele de persoane, firme și localități cu etichete, de exemplu „[localitate]”. Fă asta înainte să pui transcrierea în anexe și recitește o dată: un detaliu rar poate trăda omul și fără nume.</p>
<h2>Export pentru lucrare</h2>
<p>Exporți în Word (DOCX) cu numele vorbitorilor și, dacă vrei, cu marcaje de timp, utile la citate. Toate interviurile rămân în bibliotecă, unde cauți un cuvânt în toate deodată.</p>
<h2>De ce contează unde se face transcrierea</h2>
<p>Participanții ți-au dat acordul ție, nu unui site. BOBO Transcriere lucrează pe calculatorul tău, iar înregistrările nu pleacă de acolo. Vezi și <a href="../transcriere-interviu-predica-curs/index.html">cum funcționează vorbitorii separați</a>.</p>`,
    surse: [], citit: '',
  },
];

for (const sec of Object.keys(PRODUS)) {
  const f = path.join(ROOT, 'scripts/ghiduri', `${sec}.mjs`);
  if (fs.existsSync(f)) GHIDURI.push(...(await import(pathToFileURL(f).href)).default.map((g) => ({ sec, surse: [], citit: '', ...g })));
}

// „Citește și”: până la 3 ghiduri din aceeași secțiune, cele care urmează în listă (după ultimul vine primul), fără cele cu link deja în text.
// Așa, fiecare ghid primește legături de la vecinii lui, iar alegerea e aceeași la fiecare rulare.
const CITESTE_MAX = 3;
const citesteSi = (g) => {
  const lista = GHIDURI.filter((x) => x.sec === g.sec), i = lista.indexOf(g);
  const puse = new Set([...g.corp.matchAll(/href="\.\.\/([\w-]+)\/(?:index\.html)?(?:#[^"]*)?"/g)].map((m) => m[1]));
  const alese = [...lista.slice(i + 1), ...lista.slice(0, i)].filter((x) => !puse.has(x.id)).slice(0, CITESTE_MAX);
  // marcajele spun scriptului actualizeaza-pagini.mjs că blocul nu e conținut nou (nu schimbă data din sitemap)
  return alese.length ? `\n<!-- citeste-si --><h2>Citește și</h2><ul class="feat">${alese.map((x) => `<li><a href="../${x.id}/index.html">${x.titlu}</a></li>`).join('')}</ul><!-- /citeste-si -->` : '';
};

const org = { '@type': 'Organization', name: 'BOBO Soft', url: DOMENIU + '/', logo: { '@type': 'ImageObject', url: DOMENIU + '/icon-512.png' } };
for (const g of GHIDURI) {
  const P = PRODUS[g.sec], rel = `${g.sec}/ghiduri/${g.id}/index.html`, url = `${DOMENIU}/${g.sec}/ghiduri/${g.id}/`;
  const surse = g.surse.length ? `<h2>Surse</h2><ul>${g.surse.map(([t, u]) => `<li><a href="${u}" rel="noopener">${t}</a></li>`).join('')}</ul>` : '';
  const note = [g.citit, P.nota].filter(Boolean).map((t) => `<p class="muted small">${t}</p>`).join('');
  const body = `<div class="page-head"><div class="wrap"><p class="crumbs"><a href="../../index.html">${P.nume}</a> › <a href="../index.html">Ghiduri</a></p><div class="eyebrow">Ghid</div><h1>${g.titlu}</h1><p class="lead">${g.lead}</p></div></div>
<section class="sec"><div class="wrap"><article class="prose">
${g.corp}
${surse}${note}${citesteSi(g)}
</article></div></section>
${P.cta}`;
  const ld = JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: g.titlu, description: g.desc, inLanguage: 'ro', datePublished: g.data, dateModified: g.modificat || g.data, image: `${DOMENIU}/${g.img}`, mainEntityOfPage: url, author: org, publisher: org }).replace(/</g, '\\u003c');
  const html = pageShell({ rel, title: g.scurt + (g.scurt.length <= 46 ? ` | ${P.nume}` : ' | BOBO'), description: g.desc, body })
    .replace('</head>', () => `<meta property="og:type" content="article">\n<meta property="og:title" content="${esc(g.titlu)}">\n<meta property="og:image" content="${DOMENIU}/${g.img}">\n<script type="application/ld+json" data-seo="pagina">${ld}</script>\n</head>`);
  const f = path.join(ROOT, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, html);
}

// paginile de cuprins pentru Cabinet și Kineto
const card = (g) => `<a class="card" style="display:block;text-decoration:none" href="${g.id}/index.html"><h2 style="font-size:1.25rem">${g.titlu}</h2><p>${g.desc}</p></a>`;
for (const [sec, titlu, lead, desc] of [
  ['cabinet', 'Ghiduri pentru cabinetul de psihologie', 'Regulile pe înțeles, cu sursa lângă ele.', 'Ghiduri pe înțeles pentru psihologi: registrele profesionale obligatorii, păstrarea dosarelor timp de 10 ani și siguranța datelor clienților, cu surse.'],
  ['kineto', 'Ghiduri pentru cabinetul de kinetoterapie', 'Modelele Colegiului, explicate pe rând.', 'Ghiduri pe înțeles pentru fizioterapeuți și kinetoterapeuți: registrul de pacienți și fișa de evaluare din modelele Colegiului, explicate pe rând, cu surse.'],
  ['traducator', 'Ghiduri pentru traducătorii autorizați', 'Regulile pe înțeles, cu sursa lângă ele.', 'Ghiduri pe înțeles pentru traducători și interpreți autorizați: formula de certificare, numărarea paginilor, registre și tarife, cu surse.'],
  ['nutritie', 'Ghiduri pentru cabinetul de nutriție', 'Pași practici, cu surse.', 'Ghiduri pentru nutriționiști și dieteticieni: evaluarea, calculul necesarului și planul alimentar, pe pași, cu surse.'],
  ['ssm', 'Ghiduri pentru securitatea și sănătatea în muncă', 'Regulile pe înțeles, cu sursa lângă ele.', 'Ghiduri pe înțeles pentru specialiști SSM și angajatori: instruirea, evaluarea riscurilor și documentele cerute de lege, explicate pe pași, cu surse.'],
  ['haccp', 'Ghiduri pentru siguranța alimentelor', 'Regulile pe înțeles, cu sursa lângă ele.', 'Ghiduri pe înțeles pentru restaurante, cofetării, magazine și consultanți: planul HACCP, registrele, temperaturile și alergenii, cu surse.'],
  ['service', 'Ghiduri pentru service-ul de reparații', 'Pași practici, cu surse.', 'Ghiduri pentru service-uri GSM, IT și electrocasnice: fișa de primire, devizul, garanția și aparatele neridicate, explicate pe pași, cu surse.'],
  ['limbile-bibliei', 'Ghiduri de greacă și ebraică biblică', 'Primii pași, pe înțeles.', 'Ghiduri în română pentru cine vrea să citească Biblia în limbile ei: alfabetul grec, alfabetul ebraic și primii pași, cu exemple și surse.'],
]) {
  const P = PRODUS[sec], lista = GHIDURI.filter((g) => g.sec === sec);
  if (!lista.length) continue;
  fs.mkdirSync(path.join(ROOT, sec, 'ghiduri'), { recursive: true });
  fs.writeFileSync(path.join(ROOT, `${sec}/ghiduri/index.html`), pageShell({ rel: `${sec}/ghiduri/index.html`, title: `${titlu} | ${P.nume}`, description: desc,
    body: `<div class="page-head"><div class="wrap"><p class="crumbs"><a href="../index.html">${P.nume}</a> › Ghiduri</p><h1>${titlu}</h1><p class="lead">${lead}</p></div></div>
<section class="sec"><div class="wrap" style="display:grid;gap:18px">${lista.map(card).join('\n')}</div></section>
${P.cta.replaceAll('../../', '../')}` }));
}
console.log(`genereaza-ghiduri: ${GHIDURI.length} ghiduri`);
