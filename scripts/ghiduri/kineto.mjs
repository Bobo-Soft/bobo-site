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
  {
    id: 'program-exercitii-acasa-kinetoterapie', data: '2026-12-28', img: 'kineto/img/exercitii.jpg',
    titlu: 'Programul de exerciții pentru acasă: cum faci o foaie pe care pacientul chiar o folosește', scurt: 'Exerciții acasă kinetoterapie: foaia bună',
    desc: 'Ce scrii pe foaia cu exerciții de acasă: dozare, repere, când se oprește pacientul, calendar de bifat, un model de rând și ce întrebi la ședința următoare.',
    lead: 'În sală exercițiul iese bine pentru că ești lângă pacient. Acasă rămâne doar foaia. Ghidul este pentru fizioterapeuți și arată cum scrii foaia, nu ce exerciții să alegi.',
    corp: `<h2>Înainte de foaie</h2>
<ul>
<li>Exercițiile vin din <a href="../plan-de-tratament-kinetoterapie/index.html">planul tău de tratament</a>, făcut pe baza prescripției și a evaluării.</li>
<li>Pacientul a făcut fiecare exercițiu în fața ta. Ce nu a încercat în sală nu trece pe foaie.</li>
<li>Știi ce are acasă: un scaun stabil, un perete liber, loc pe jos. O bandă elastică pe care nu o are înseamnă un exercițiu nefăcut.</li>
<li>L-ai întrebat când le va face. „Dimineața, după cafea” este un răspuns bun. „Când am timp” nu este.</li>
</ul>
<h2>Câte exerciții</h2>
<p>Nu îți dăm un număr, îți dăm o întrebare: „Pe care le vei face sigur și într-o zi proastă?” Dacă pacientul alege două din șase, începe cu acelea. Pe celelalte le adaugi după ce primele au intrat în obicei.</p>
<h2>Ce scrii la fiecare exercițiu</h2>
<div class="table-wrap"><table><thead><tr><th>Rubrica</th><th>Întrebarea la care răspunde</th></tr></thead><tbody>
<tr><td>Numele</td><td>Cum îi spunem amândoi?</td></tr>
<tr><td>Desenul sau poza</td><td>Cum arată poziția de pornire și sfârșitul mișcării?</td></tr>
<tr><td>Partea</td><td>Stânga, dreapta sau amândouă?</td></tr>
<tr><td>Dozarea</td><td>Câte repetări, câte serii, cât ține, câtă pauză?</td></tr>
<tr><td>Când</td><td>De câte ori pe zi, în ce zile?</td></tr>
<tr><td>Reperul</td><td>După ce își dă seama că îl face corect?</td></tr>
<tr><td>Greșeala lui</td><td>Ce a greșit în sală și trebuie să urmărească?</td></tr>
</tbody></table></div>
<h2>Același rând, scris slab și scris bine</h2>
<p><strong>Slab:</strong> „Ridicări de pe scaun, 3x10.”</p>
<p><strong>Bine:</strong> „Ridicarea de pe scaun. Scaunul stă lipit de perete. Te ridici fără să te împingi în mâini, numeri până la doi, te așezi încet. 10 ridicări, pauză un minut, de 3 ori. O dată pe zi, luni, miercuri și vineri. Atenție la genunchiul drept: să nu fugă spre interior.”</p>
<p class="notice">Cifrele sunt doar un exemplu de scriere, nu o recomandare. Dozarea o stabilești tu, pentru pacientul din fața ta. Dacă ai ajuns aici ca pacient, nu lua exercițiul ca indicație: întreabă fizioterapeutul tău.</p>
<p>„3x10” este limpede pentru tine. Un pacient îl poate citi drept trei repetări de zece ori. Scrie cu cuvinte.</p>
<h2>Când se oprește și pe cine sună</h2>
<p>Pune pe foaie un chenar separat, completat pentru pacientul acela, nu un text general:</p>
<ul>
<li>ce senzație este de așteptat și cât poate ține, după judecata ta</li>
<li>la ce semne oprește exercițiul</li>
<li>la ce semne nu mai așteaptă ședința și cere ajutor medical</li>
<li>numărul tău și intervalul în care răspunzi</li>
</ul>
<p>Citește chenarul împreună cu el. Pentru semnele legate de operație sau de boală, folosește ce a scris medicul.</p>
<h2>Verifică foaia în trei minute</h2>
<ol>
<li>Îi dai foaia și îl rogi să facă primul exercițiu <strong>numai după ea</strong>. Tu taci.</li>
<li>Unde se oprește, foaia nu este clară. Corectezi pe loc.</li>
<li>Îl întrebi ce face dacă uită o zi. Spune-i răspunsul tău dinainte, ca să nu recupereze de capul lui două zile într-una.</li>
</ol>
<p>Dacă îl ajută cineva acasă, explică-i și acelei persoane, cu acordul pacientului. Pentru cine vede greu, tipărește cu litere mari și pune cel mult două exerciții pe pagină.</p>
<h2>Calendarul de bifat</h2>
<p>Adaugă un tabel cu zilele până la următoarea ședință. Pacientul bifează ce a făcut și notează, dacă îi ceri, durerea de la 0 la 10. Spune-i că și căsuțele goale te ajută: îți arată că programul trebuie schimbat.</p>
<h2>La ședința următoare</h2>
<p>„Le-ai făcut?” se termină cu „da”. Întreabă altfel:</p>
<ul>
<li>„Arată-mi cum le-ai făcut.”</li>
<li>„Pe care l-ai sărit cel mai des? De ce?”</li>
<li>„La care te-ai gândit că nu îl faci bine?”</li>
</ul>
<p>Apoi notezi în dosar ce a făcut, ce schimbi și data noii foi. Pe foaia veche scrie „înlocuită”, ca să nu rămână două programe pe frigider.</p>
<h2>Exercițiile trimise la distanță</h2>
<p>Codul deontologic al fizioterapeuților (art. 42) limitează activitatea la distanță la monitorizare, educație și recomandări de exerciții, în completarea celei față în față. Verifică textul în vigoare înainte să lucrezi mai mult online.</p>
<h2>Cum te ajută BOBO Kineto</h2>
<p><a href="../../index.html">BOBO Kineto</a> are 45 de exerciții desenate, pe regiuni. Le alegi, scrii tu seriile și repetările, apoi tipărești foaia, cu calendar de bifat dacă vrei. Textul îl poți trimite și pe WhatsApp. Îți poți adăuga exercițiile tale, cu pozele tale. Programul nu propune exerciții și nici dozaje.</p>`,
    surse: [COD, LEGE],
    citit: 'Pentru Codul deontologic și lege am folosit notițele noastre din 22 decembrie 2026, nu textul integral: verifică articolele în forma în vigoare. Rubricile foii, întrebările și exemplele sunt propuneri practice, nu un model oficial și nu recomandări de tratament. Textul este informativ și nu ține loc de consultanță juridică.',
  },
  {
    id: 'nota-de-sedinta-kinetoterapie', data: '2026-12-28', img: 'kineto/img/evaluare.jpg',
    titlu: 'Nota de ședință în kinetoterapie: modelul SOAP, cu un exemplu completat', scurt: 'Notă de ședință kinetoterapie: model SOAP',
    desc: 'Cum scrii în câteva rânduri nota fiecărei ședințe de kinetoterapie: durerea înainte și după, ce ai lucrat, reacția pacientului, analiza și pasul următor.',
    lead: 'Între evaluarea inițială și cea finală sunt poate zece ședințe. Dacă la toate scrie „am continuat programul”, nu știi ce a ajutat. Iată o notă scurtă, care spune ceva.',
    corp: `<h2>Ce nu este nota de ședință</h2>
<p>Nu este <a href="../fisa-de-evaluare-kinetoterapie/index.html">fișa de examinare</a> și nici <a href="../plan-de-tratament-kinetoterapie/index.html">planul</a>. Fișa arată de unde pornești, planul arată unde vrei să ajungi, iar nota arată ce s-a întâmplat azi. Nu copia în ea diagnosticul și obiectivele: sunt deja în dosar.</p>
<h2>Cele patru litere</h2>
<div class="table-wrap"><table><thead><tr><th>Partea</th><th>Ce scrii</th><th>Ce nu scrii aici</th></tr></thead><tbody>
<tr><td><strong>S</strong>, subiectiv</td><td>ce spune pacientul: durere, somn, ce a reușit acasă</td><td>părerea ta despre el</td></tr>
<tr><td><strong>O</strong>, obiectiv</td><td>ce ai măsurat, ce ai văzut și ce ai lucrat, cu dozare</td><td>„mai bine”, fără cifră</td></tr>
<tr><td><strong>A</strong>, analiză</td><td>ce înțelegi tu: față de ce și de ce</td><td>repetarea cifrelor de la O</td></tr>
<tr><td><strong>P</strong>, plan</td><td>ce păstrezi, ce schimbi, ce face acasă</td><td>„continuăm”, fără altceva</td></tr>
</tbody></table></div>
<h2>Exemplu completat</h2>
<p class="notice"><strong>Ședința 4 din 10, 14 ianuarie, 50 de minute.</strong><br>
<strong>S:</strong> Coboară scările cu mai puțină teamă. Durere 4 la venire. A făcut exercițiile în 5 din 7 zile; a sărit peste cele de seară.<br>
<strong>O:</strong> Genunchi drept, flexie activă, culcat pe spate: 100° (95° la 7 ianuarie). Ridicări de pe scaun, 3 serii a câte 8; la seria a treia s-a sprijinit în mâini. Durere 3 la plecare.<br>
<strong>A:</strong> Mobilitatea crește. Forța pare să limiteze ridicarea, nu durerea.<br>
<strong>P:</strong> Păstrăm 3 serii până le face fără sprijin. Exercițiile de seară se mută dimineața. Întreb data viitoare de coborâtul scărilor.</p>
<p>Pacientul și cifrele sunt inventate, ca exemplu de scriere, nu de tratament.</p>
<h2>Durerea înainte și după</h2>
<p>Două cifre, cerute cu aceleași cuvinte, la venire și la plecare. Una singură nu spune dacă ședința a fost prea grea. Întreabă și data viitoare cum a fost seara și ziua următoare: reacția poate veni mai târziu. Vezi <a href="../goniometrie-durere-forta-cum-notezi/index.html">cum notezi durerea, mobilitatea și forța</a>.</p>
<h2>Când nimic nu s-a schimbat</h2>
<p>Se întâmplă, și nota poate fi scurtă. Dar scrie că ai verificat: „Fără schimbări față de 14 ianuarie: durere 4, flexie 100°. Același program, bine suportat.” Este altceva decât o rubrică goală.</p>
<p>Dacă trei note la rând arată la fel, este un semn să devansezi reevaluarea, nu să mai scrii una.</p>
<h2>Ce trebuie scris neapărat</h2>
<ul>
<li><strong>Un incident:</strong> amețeală, cădere, durere neobișnuită. Ora, ce s-a întâmplat, ce ai făcut, pe cine ai anunțat.</li>
<li><strong>Un refuz:</strong> ce procedură, ce i-ai explicat.</li>
<li><strong>O oprire mai devreme</strong> și motivul.</li>
<li><strong>Ceva nou</strong>, care nu se potrivește cu diagnosticul din prescripție: ce ai observat și că l-ai trimis la medic.</li>
<li><strong>Un înlocuitor:</strong> dacă ședința a făcut-o un coleg, numele lui.</li>
</ul>
<h2>Cum o scrii fără să rămâi peste program</h2>
<ol>
<li>S îl notezi la început, cât se pregătește pacientul.</li>
<li>O îl completezi pe loc, după fiecare măsurătoare. Din memorie, cifrele se rotunjesc.</li>
<li>A și P le scrii la sfârșit, în câte o propoziție.</li>
<li>Pornești de la nota trecută doar pentru lista de exerciții. Durerea, măsurătorile și analiza le scrii din nou de fiecare dată.</li>
</ol>
<p>Prescurtările să fie aceleași pentru toți colegii, pe o listă lipită lângă birou.</p>
<h2>Corecturile</h2>
<p>Nu șterge o notă veche ca să o „repari”. Adaugă o completare cu dată și nume: „16 ianuarie: partea corectă este genunchiul drept.” Dacă întreabă cineva mai târziu, se vede ce ai știut în ziua ședinței.</p>
<h2>Testul colegului</h2>
<p>Dă ultimele trei note unui coleg care nu a văzut pacientul, din același cabinet și obligat la confidențialitate. Dacă poate spune ce ar face la ședința următoare, notele sunt bune. Dacă te întreabă „ce înseamnă aici?”, ai găsit ce trebuie schimbat.</p>
<h2>Cum te ajută BOBO Kineto</h2>
<p>În <a href="../../index.html">BOBO Kineto</a> apeși „A avut loc”, iar ședința apare în dosar cu data ei. Poți scrie durerea înainte și după, procedurile cu dozare, cum a suportat ședința și cele patru părți: subiectiv, obiectiv, analiză, plan. Sus vezi a câta ședință este din câte ai planificat. Pacientul poate semna pe ecran la fiecare ședință. Analiza o scrii tu: programul nu interpretează cifrele.</p>`,
    surse: [COLEGIU],
    citit: 'Modelele Colegiului le-am citit la 22 decembrie 2026: ele descriu registrul, fișa de examinare și acordul, nu o notă SOAP. Modelul de aici este o propunere practică. Întreabă Colegiul dacă există cerințe despre evidența fiecărei ședințe. Exemplele nu sunt recomandări de diagnostic sau de tratament.',
  },
  {
    id: 'pachet-sedinte-kinetoterapie', data: '2026-12-28', img: 'kineto/img/plan.jpg',
    titlu: 'Pachetul de ședințe la kinetoterapie: ce reguli scrii și cât dai înapoi la renunțare', scurt: 'Pachet ședințe kinetoterapie: reguli, calcul',
    desc: 'Cum vinzi corect un pachet de ședințe de kinetoterapie: valabilitate, anulare, pauză medicală, renunțare. Cu un calcul de restituire făcut în două feluri.',
    lead: 'Un pachet de zece ședințe e simplu până când pacientul se oprește la a patra. Iată ce scrii dinainte și cum socotești banii, cu cifre.',
    corp: `<h2>Întâi planul, apoi pachetul</h2>
<p>Numărul de ședințe vine din evaluare, nu din oferta de pe perete. Dacă estimezi șase, nu îi vinde zece pentru că sunt mai ieftine la bucată. Spune-i și că este o estimare, care se poate schimba la reevaluare. Costurile i le comunici înainte: o cere Codul deontologic al fizioterapeuților (art. 47).</p>
<h2>Șapte lucruri de scris</h2>
<ol>
<li><strong>Ce cuprinde:</strong> câte ședințe, ce fel, cât ține una. Evaluarea intră sau se plătește separat?</li>
<li><strong>Prețul pachetului și prețul unei ședințe separate.</strong> Fără al doilea nu poți explica restituirea.</li>
<li><strong>Valabilitatea:</strong> până la ce dată, nu „trei luni”. Trei luni de la plată sau de la prima ședință?</li>
<li><strong>Anularea:</strong> cu câte ore înainte se mută o ședință fără să se piardă.</li>
<li><strong>Pauza:</strong> ce se întâmplă dacă pacientul se îmbolnăvește, se operează sau medicul oprește tratamentul.</li>
<li><strong>Renunțarea:</strong> cum se calculează banii înapoi și în cât timp îi dai.</li>
<li><strong>Cine îl folosește:</strong> doar pacientul sau și altcineva din familie. Pentru altcineva faci oricum alt dosar, altă evaluare și alt acord.</li>
</ol>
<h2>Calculul la renunțare, în două feluri</h2>
<p>Exemplu inventat: pachet de 10 ședințe cu 1.000 de lei. O ședință separată costă 120 de lei. Pacientul a făcut 4 și renunță.</p>
<div class="table-wrap"><table><thead><tr><th></th><th>La prețul din pachet</th><th>La prețul ședinței separate</th></tr></thead><tbody>
<tr><td>O ședință folosită</td><td>1.000 : 10 = 100 lei</td><td>120 lei</td></tr>
<tr><td>Cele 4 folosite</td><td>400 lei</td><td>480 lei</td></tr>
<tr><td>De dat înapoi</td><td><strong>600 lei</strong></td><td><strong>520 lei</strong></td></tr>
</tbody></table></div>
<p>Diferența este de 80 de lei. Prima variantă este mai ușor de înțeles și mai blândă cu pacientul. A doua îi ia înapoi reducerea. Ai grijă la un capăt: dacă a făcut 9 ședințe, a doua variantă dă 9 × 120 = 1.080 de lei, mai mult decât a plătit. Restituirea este zero, dar nu îi ceri 80 de lei în plus fără să fi scris asta clar.</p>
<p class="notice">Noi îți arătăm calculul, nu îți spunem care variantă rezistă juridic. Arată textul unui avocat înainte să îl folosești și întreabă-l și despre regulile de protecție a consumatorilor.</p>
<h2>Un model de text</h2>
<p class="notice">„Pachetul cuprinde 10 ședințe individuale de câte 50 de minute și costă 1.000 de lei. O ședință separată costă 120 de lei. Ședințele se pot folosi până la 30 aprilie 2027. O ședință mutată cu cel puțin 24 de ore înainte nu se pierde. Dacă tratamentul se întrerupe din motive medicale, termenul se prelungește cu durata întreruperii. Poți renunța oricând: primești înapoi 100 de lei pentru fiecare ședință nefolosită, în cel mult 14 zile.”</p>
<p>Termenele și sumele sunt exemple. Pune-le pe ale tale și scrie numai ce poți respecta.</p>
<h2>Ține socoteala la vedere</h2>
<ul>
<li>La fiecare ședință scrie „4 din 10” și lasă pacientul să vadă.</li>
<li>Cere-i semnătura la ședință. La o neînțelegere, o listă semnată ajută mai mult decât memoria.</li>
<li>La a șaptea din zece spune-i câte au rămas și când expiră. Atunci faceți și reevaluarea, ca să hotărâți dacă mai sunt necesare altele.</li>
<li>Notează separat ședințele pierdute prin neprezentare. Nu le amesteca cu cele făcute: în dosar ar apărea un tratament care nu a avut loc.</li>
</ul>
<h2>Greșeli frecvente</h2>
<ul>
<li>pachetul vândut înainte de evaluare</li>
<li>data de expirare spusă doar la telefon</li>
<li>prescripția care expiră înaintea pachetului: compară cele două date la vânzare</li>
<li>banii dați înapoi fără să îndrepți și factura; întreabă contabilul ce document întocmești</li>
</ul>
<h2>Cum te ajută BOBO Kineto</h2>
<p>În <a href="../../index.html">BOBO Kineto</a> apeși „Vinde pachet sau abonament”, scrii câte ședințe are și prețul, iar fiecare ședință făcută se scade singură. Poți suspenda un pachet și îi poți pune dată de expirare. La „Renunță la ce a rămas”, programul socotește ce s-a folosit și cât ai de dat înapoi. Compară suma cu regula din contractul tău. Dacă pachetul este deja pe o factură, întâi stornezi factura. Vezi și <a href="../acord-informat-kinetoterapie/index.html">ce îi explici pacientului înainte de tratament</a>.</p>`,
    surse: [COD],
    citit: 'Pentru art. 47 din Codul deontologic am folosit notițele noastre din 22 decembrie 2026, nu textul integral: verifică-l în forma în vigoare. Nu am analizat legislația consumatorilor pentru acest ghid. Regulile, modelul de text și calculele sunt exemple practice. Textul este informativ și nu ține loc de consultanță juridică.',
  },
];
