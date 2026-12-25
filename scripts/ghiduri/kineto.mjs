// Ghiduri BOBO Kineto, adăugate de scripts/genereaza-ghiduri.mjs. Fapte: bobo-kineto/docs/surse (MODELE-CFZRO.md, SCALE.md).
const COLEGIU = ['Colegiul Fizioterapeuților din România: Hotărârea Consiliului Național nr. 77/2025, modificată prin hotărârile nr. 137/2025 și 31/2026', 'https://colegiulfizioterapeutilor.ro/'];
const COD = ['Codul deontologic al fizioterapeuților (HAGN nr. 6/2025, Monitorul Oficial nr. 1067 din 20 noiembrie 2025, modificat prin HAGN nr. 4/2026)', 'https://colegiulfizioterapeutilor.ro/'];
const LEGE = ['Legea nr. 229/2016 privind organizarea și exercitarea profesiei de fizioterapeut și normele ei, HG nr. 934/2019', 'https://legislatie.just.ro/'];

export default [
  {
    id: 'acord-informat-kinetoterapie', data: '2026-12-25', img: 'kineto/img/dosar.jpg',
    titlu: 'Acordul informat în kinetoterapie: cele două momente și ce îi explici pacientului', scurt: 'Acord informat kinetoterapie: ce conține',
    desc: 'Acordul informat după modelul Colegiului Fizioterapeuților: partea dinainte de evaluare și cea de după, refuzul. Plus costurile și ce faci la minori.',
    lead: 'Modelul Colegiului Fizioterapeuților nu este o singură semnătură la recepție. Are o parte înainte de evaluare și una după, când pacientul știe deja ce îi propui.',
    corp: `<h2>Pe scurt</h2>
<ul>
<li>Întâi vorbești cu pacientul, apoi el semnează. Normele Legii nr. 229/2016 (HG nr. 934/2019) cer consimțământ scris după informarea verbală.</li>
<li>Modelul Colegiului este aprobat prin Hotărârea nr. 77/2025, modificată prin hotărârile nr. 137/2025 și 31/2026.</li>
<li>Modelul este un cadru minimal. Folosirea lui nu te scutește de celelalte obligații.</li>
<li>Pentru un minor, acordul îl dă reprezentantul legal.</li>
</ul>
<h2>Prima parte: înainte de evaluare</h2>
<p>Pacientul acceptă să fie evaluat. Atât. Încă nu știe ce plan îi vei propune, deci nu îi cere să fie de acord cu el. Explică-i:</p>
<ul>
<li>ce o să măsori și cât durează</li>
<li>că va trebui, poate, să descopere zona examinată</li>
<li>că unele mișcări pot fi neplăcute și că te poate opri oricând</li>
<li>de ce îi ceri prescripția medicală și ce scrii în dosar</li>
</ul>
<h2>A doua parte: după evaluare</h2>
<p>Acum ai ce să îi explici. Modelul are aici tabele cu răspunsuri Da și Nu. Nu le bifa tu dinainte: discută fiecare rând și lasă pacientul să răspundă. În discuție ar trebui să ajungeți la:</p>
<ol>
<li>ce ai găsit la evaluare, fără termeni grei</li>
<li>ce proceduri propui și de ce</li>
<li>la ce să se aștepte după primele ședințe și când să te sune</li>
<li>câte ședințe estimezi și când reevaluezi</li>
<li>ce poate face în loc, inclusiv dacă nu face nimic</li>
</ol>
<p>Modelul nu are un rând separat pentru alternative. Dacă le-ați discutat, scrie-le într-o completare, ca să rămână în dosar.</p>
<h2>Refuzul se scrie și el</h2>
<p>Modelul prevede și refuzul. Dacă pacientul nu vrea o procedură, notează care, data și ce i-ai explicat. Un refuz nu înseamnă neapărat sfârșitul colaborării: poate vrea exercițiile, dar nu și o altă procedură. Refaci planul și îi spui ce se schimbă.</p>
<h2>Studenți în sală, cercetare, fotografii</h2>
<p>Participarea la învățământ și la cercetare este o parte separată în model. Cineva poate accepta tratamentul și refuza studenții. Fă la fel și cu fotografiile sau filmările: cere un acord separat, în care scrii la ce le folosești.</p>
<h2>Costurile se spun înainte</h2>
<p>Codul deontologic al fizioterapeuților cere informarea prealabilă despre costuri (art. 47). Spune prețul unei ședințe, numărul estimat și ce se întâmplă cu ședințele anulate sau cu un pachet nefolosit. Pune-le în contract sau pe o foaie separată, ca să le aibă și acasă.</p>
<h2>Greșeli frecvente</h2>
<ul>
<li><strong>Totul semnat la recepție</strong>, înainte ca fizioterapeutul să fi vorbit cu omul.</li>
<li><strong>Doar prima parte semnată.</strong> A doua se uită ușor, pentru că ședința a început deja.</li>
<li><strong>Un acord pe viață.</strong> Dacă schimbi planul sau apare altă problemă, reia discuția și notează.</li>
<li><strong>Acordul amestecat cu GDPR.</strong> Informarea despre date este alt document, cu alt scop.</li>
<li><strong>Copilul adus de un bunic.</strong> Verifică cine este reprezentantul legal înainte de prima ședință.</li>
</ul>
<h2>Unde se păstrează</h2>
<p>Ține acordul lângă <a href="../fisa-de-evaluare-kinetoterapie/index.html">fișa de examinare</a> și copia prescripției. Conține date despre sănătate, deci stă sub cheie sau criptat. Noi nu am găsit un termen de păstrare scris explicit pentru fizioterapeuți; întreabă Colegiul.</p>
<h2>Cum te ajută BOBO Kineto</h2>
<p><a href="../../index.html">BOBO Kineto</a> are șablon de acord informat și notă GDPR. Alegi „Document nou”, numele și datele se completează singure, iar tu citești, completezi golurile și tipărești. Pacientul poate semna și pe ecran, dar aceea este o semnătură electronică simplă, care poate fi contestată. Acordurile importante semnează-le pe hârtie. În dosar vezi dintr-o privire dacă acordul există.</p>`,
    surse: [COLEGIU, COD, LEGE],
    citit: 'Am citit modelele Colegiului la 22 decembrie 2026. Pentru Codul deontologic, lege și norme am folosit notițele noastre din aceeași zi, nu textul integral: verifică articolele în forma în vigoare. Sfaturile despre discuția cu pacientul sunt practice, nu citate din model. Textul este informativ și nu ține loc de consultanță juridică.',
  },
  {
    id: 'plan-de-tratament-kinetoterapie', data: '2026-12-25', img: 'kineto/img/plan.jpg',
    titlu: 'Planul de tratament în kinetoterapie: ce scrii în el și cum formulezi obiectivele', scurt: 'Plan de tratament kinetoterapie: ce conține',
    desc: 'Cum scrii un plan de tratament kinetoterapeutic: prescripția, obiective cu valoare de pornire și termen, proceduri, ședințe, reevaluare și evaluare finală.',
    lead: 'Un plan bun se poate citi de un coleg care nu a văzut pacientul. Iată părțile lui și cum scrii obiective pe care le poți verifica.',
    corp: `<h2>Ce trebuie să ai înainte</h2>
<ul>
<li><strong>Prescripția medicală și diagnosticul clinic.</strong> Fizioterapeutul lucrează pe baza lor (Legea nr. 229/2016, art. 4 și 13).</li>
<li><strong>Evaluarea ta</strong>, cu cifre. Fără valoarea de pornire nu ai cu ce compara.</li>
<li><strong>Ce vrea pacientul.</strong> „Să urc scările fără să mă țin” spune mai mult decât „recuperare”.</li>
</ul>
<h2>Părțile planului</h2>
<div class="table-wrap"><table><thead><tr><th>Partea</th><th>Ce scrii</th></tr></thead><tbody>
<tr><td>Punctul de plecare</td><td>diagnosticul din prescripție și principalele constatări din evaluare</td></tr>
<tr><td>Obiective generale</td><td>direcția: mobilitate, forță, echilibru, mers, respirație</td></tr>
<tr><td>Obiective specifice</td><td>valoarea de azi, ținta și termenul</td></tr>
<tr><td>Procedurile</td><td>ce faci în ședință, pe înțelesul unui coleg</td></tr>
<tr><td>Ritmul</td><td>câte ședințe, de câte ori pe săptămână, cât ține una</td></tr>
<tr><td>Acasă</td><td>exercițiile, seriile și repetările date pacientului</td></tr>
<tr><td>Reevaluarea</td><td>data și ce vei măsura din nou</td></tr>
</tbody></table></div>
<p>Fișa de examinare din modelul Colegiului Fizioterapeuților are loc pentru obiective, plan și evaluare finală, deci nu trebuie să inventezi un formular separat. Vezi <a href="../fisa-de-evaluare-kinetoterapie/index.html">ce conține fișa</a>.</p>
<h2>Cum formulezi un obiectiv</h2>
<p>Un obiectiv util răspunde la patru întrebări: ce se schimbă, de unde pleci, unde vrei să ajungi și până când. Compară:</p>
<ul>
<li><strong>Vag:</strong> „creșterea mobilității umărului”.</li>
<li><strong>Verificabil:</strong> „abducția activă a umărului drept, de la 70 la 100 de grade, până la reevaluarea din 15 februarie”.</li>
<li><strong>Vag:</strong> „îmbunătățirea mersului”.</li>
<li><strong>Verificabil:</strong> „merge până la magazin, 400 de metri, fără pauză, în șase săptămâni”.</li>
</ul>
<p>Cifrele de mai sus sunt doar exemple de scriere, nu ținte recomandate. Valorile le alegi tu, pentru pacientul din fața ta.</p>
<p>Două sau trei obiective specifice ajung. Dacă ai zece, nu vei verifica niciunul. Citește-le împreună cu pacientul: dacă nu le înțelege sau nu îi pasă de ele, schimbă-le.</p>
<h2>Numărul de ședințe</h2>
<p>Scrie o estimare și spune-i pacientului că este o estimare. Costurile i le comunici înainte: o cere și Codul deontologic (art. 47). Dacă prescripția are o dată până la care este valabilă, trece-o lângă plan, ca să nu o descoperi după ce a expirat.</p>
<h2>Când schimbi planul</h2>
<p>Planul se schimbă, iar asta e normal. Important este să se vadă:</p>
<ol>
<li>notezi data și motivul</li>
<li>păstrezi varianta veche, nu scrii peste ea</li>
<li>îi explici pacientului ce se schimbă și reiei <a href="../acord-informat-kinetoterapie/index.html">acordul</a>, dacă apar proceduri noi</li>
<li>dacă apare ceva ce nu se potrivește cu diagnosticul, îl trimiți înapoi la medic</li>
</ol>
<h2>La final</h2>
<p>Pentru fiecare obiectiv notezi dacă a fost atins, dacă starea s-a ameliorat sau dacă a rămas staționară. Măsori la fel ca la început, altfel comparația nu spune nimic. Vezi <a href="../goniometrie-durere-forta-cum-notezi/index.html">cum notezi durerea, mobilitatea și forța</a>. Un rezumat scurt îi folosește și medicului care a făcut trimiterea.</p>
<h2>Protocoale: ajutor, nu copiere</h2>
<p>Dacă tratezi des aceeași problemă, salvează un plan de pornire. Apoi schimbă obligatoriu trei lucruri la fiecare pacient: valorile de plecare, țintele și ce nu are voie să facă, după prescripție.</p>
<h2>Cum te ajută BOBO Kineto</h2>
<p>În <a href="../../index.html">BOBO Kineto</a> scrii procedurile, numărul de ședințe și obiectivele cu valoarea de pornire și ținta. „Programează ședințele” le pune pe toate în calendar. Un plan bun îl salvezi ca protocol și îl refolosești. Dacă scrii până când e valabilă prescripția, programul îți amintește cu 10 zile înainte. Programul nu propune exerciții, dozaje sau diagnostice: planul este al tău.</p>`,
    surse: [COLEGIU, COD, LEGE],
    citit: 'Am citit modelele Colegiului la 22 decembrie 2026. Pentru Codul deontologic, lege și norme am folosit notițele noastre din aceeași zi, nu textul integral: verifică articolele în forma în vigoare. Sfaturile despre formularea obiectivelor sunt practice, nu citate din model, și nu sunt recomandări de tratament. Textul este informativ și nu ține loc de consultanță juridică.',
  },
  {
    id: 'goniometrie-durere-forta-cum-notezi', data: '2026-12-25', img: 'kineto/img/evaluare.jpg',
    titlu: 'Goniometrie, scala durerii și forța musculară: cum le notezi ca să le poți compara', scurt: 'Goniometrie și scala durerii: cum le notezi',
    desc: 'Cum notezi în fișa de kinetoterapie amplitudinea de mișcare în grade, durerea de la 0 la 10 și forța de la 0 la 5, ca reevaluarea să se poată compara corect.',
    lead: 'O cifră fără context nu ajută la reevaluare. Iată ce scrii lângă ea, ca peste o lună tu sau un coleg să puteți măsura la fel.',
    corp: `<h2>Regula de bază</h2>
<p>Compari doar ce ai măsurat la fel. Lângă valoare notează data, partea (stânga sau dreapta), poziția pacientului și cu ce ai măsurat. Prescurtările să fie aceleași în tot cabinetul.</p>
<h2>Mobilitatea, în grade</h2>
<p>La goniometrie scrii:</p>
<ul>
<li>articulația și mișcarea: „genunchi drept, flexie”</li>
<li>dacă mișcarea a fost <strong>activă</strong>, făcută de pacient, sau <strong>pasivă</strong>, făcută de tine</li>
<li>valoarea în grade, pe ambele părți</li>
<li>poziția: culcat, așezat sau în picioare</li>
<li>ce a oprit mișcarea: durere, rigiditate, teamă</li>
</ul>
<p>Exemplu de notare: „Genunchi drept, flexie activă, culcat pe spate: 95°, oprit de durere. Stânga: 130°.”</p>
<h3>Cu ce compari</h3>
<p>Sursele nu dau aceleași valori „normale”. Pentru flexia genunchiului, de exemplu, am găsit în surse secundare și 135°, și 150°. De aceea, compară întâi cu partea opusă, dacă este sănătoasă, și cu evaluarea anterioară. Dacă folosești un tabel cu valori de referință, scrie care.</p>
<h2>Durerea, de la 0 la 10</h2>
<p>Zero înseamnă fără durere, iar zece, cea mai mare durere pe care și-o poate imagina pacientul. Cifra o spune el, nu tu. O singură cifră ascunde însă multe, așa că întreabă separat:</p>
<ul>
<li>cât este acum, în repaus</li>
<li>cât este la mișcare și la care mișcare</li>
<li>cât a fost la cel mai rău în ultima săptămână</li>
<li>unde este; o hartă a corpului ajută mai mult decât o descriere</li>
</ul>
<p>Pune întrebarea cu aceleași cuvinte de fiecare dată. „Cât te doare acum?” și „cât te-a durut azi?” primesc răspunsuri diferite.</p>
<h2>Forța, de la 0 la 5</h2>
<p>Scala folosită des este cea a Medical Research Council din Marea Britanie (MRC), cu șase trepte, de la 0 la 5. Notează mușchiul sau mișcarea testată, partea și poziția. Ține la îndemână definiția fiecărei trepte și lucrează mereu după aceeași. Dacă în cabinet folosiți și „4 minus” sau „4 plus”, stabiliți împreună ce înseamnă.</p>
<p>Notează și dacă durerea l-a împiedicat să împingă. O forță mai mică din cauza durerii nu spune același lucru ca una mai mică fără durere.</p>
<h2>Circumferințe și teste cronometrate</h2>
<ul>
<li><strong>Circumferința:</strong> în centimetri, cu locul măsurat de la un reper fix, de exemplu „10 cm deasupra marginii de sus a rotulei”.</li>
<li><strong>Testele cronometrate</strong>, ca ridicat și mers sau mersul pe 6 minute: scrie rezultatul, încălțămintea, dacă a folosit baston și câte pauze a făcut.</li>
</ul>
<h2>Un rând bun și unul slab</h2>
<div class="table-wrap"><table><thead><tr><th>Slab</th><th>Bun</th></tr></thead><tbody>
<tr><td>mobilitate redusă</td><td>umăr stâng, abducție activă, așezat: 80°; dreapta: 165°</td></tr>
<tr><td>durere mare</td><td>durere 2 în repaus, 7 la urcat scări</td></tr>
<tr><td>mai bine</td><td>flexie genunchi drept, activ: 95° la 10 ianuarie, 110° la 7 februarie</td></tr>
</tbody></table></div>
<p>Cifrele sunt inventate, ca exemplu de scriere.</p>
<h2>Greșeli care strică o comparație</h2>
<ul>
<li>prima măsurătoare activă, a doua pasivă</li>
<li>una înainte de ședință, alta după încălzire</li>
<li>altă poziție, fără să fie notată</li>
<li>valori estimate din ochi, trecute ca măsurate</li>
</ul>
<h2>Scalele au și ele autori</h2>
<p>Un chestionar nu devine liber pentru că îl găsești pe internet. Verifică drepturile înainte să îl pui în formulare. Roland-Morris, pentru durerea de spate, este în domeniul public, spune site-ul lui oficial. Nota de subsol a modelului Colegiului cere ca scalele folosite să fie atașate la <a href="../fisa-de-evaluare-kinetoterapie/index.html">fișa de examinare</a>.</p>
<h2>Cum te ajută BOBO Kineto</h2>
<p>La „Reevaluare”, <a href="../../index.html">BOBO Kineto</a> îți arată valoarea de data trecută lângă mobilitate, forță și teste. Durerea și scalele se văd și în grafic. Programul nu propune valori „normale” și nu interpretează cifrele. Apoi pui țintele în <a href="../plan-de-tratament-kinetoterapie/index.html">planul de tratament</a>.</p>`,
    surse: [COLEGIU, ['Medical Research Council (UK Research and Innovation): MRC Muscle Scale', 'https://www.ukri.org/'], ['Roland-Morris Disability Questionnaire, site-ul oficial', 'https://www.rmdq.org/']],
    citit: 'Am citit modelul Colegiului și am verificat drepturile pentru scala MRC și pentru Roland-Morris la 22 decembrie 2026. Sfaturile de notare sunt practice; nu sunt recomandări de diagnostic sau de tratament.',
  },
];
