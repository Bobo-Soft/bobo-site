// Ghidurile BOBO Nutriție, pentru profesioniști: fără sfaturi medicale, fără diete. Se publică prin scripts/genereaza-ghiduri.mjs.
// Sursele formulelor: bobo-nutritie/docs/surse/FORMULE.md.
const tabel = (cap, randuri) => `<div class="table-wrap"><table><thead><tr>${cap.map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>${randuri.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const NOTA = 'Ghidul este pentru nutriționiști și dieteticieni. Este informativ, nu este sfat medical și nu înlocuiește evaluarea făcută de un profesionist.';

export default [
  {
    id: 'calcul-necesar-caloric-formule', data: '2026-12-25', img: 'nutritie/img/necesar.jpg',
    titlu: 'Calculul necesarului caloric: formule, activitate și un exemplu pas cu pas', scurt: 'Calcul necesar caloric: formule și exemplu',
    desc: 'Cum se calculează necesarul de energie: formula Mifflin–St Jeor, factorul de activitate, macronutrienții în grame și un exemplu, pentru nutriționiști.',
    lead: 'Calculul are trei pași: energia de repaus, activitatea, împărțirea pe macronutrienți. Iată-i pe rând, cu un exemplu pe care îl poți reface cu un calculator de buzunar.',
    corp: `<h2>Pe scurt</h2>
<ul>
<li><strong>Energia de repaus</strong> se estimează cu o formulă, din greutate, înălțime, vârstă și sex.</li>
<li><strong>Energia totală</strong> = energia de repaus × factorul de activitate (PAL).</li>
<li><strong>Macronutrienții</strong> se împart în procente din energie și se trec în grame.</li>
<li>Rezultatul este o estimare pentru oameni sănătoși, nu o măsurătoare.</li>
</ul>
<h2>Pasul 1: energia de repaus</h2>
<p>Formula Mifflin–St Jeor, publicată în 1990, cu greutatea în kilograme, înălțimea în centimetri și vârsta în ani:</p>
<ul>
<li><strong>Femei:</strong> 10 × greutatea + 6,25 × înălțimea − 5 × vârsta − 161</li>
<li><strong>Bărbați:</strong> 10 × greutatea + 6,25 × înălțimea − 5 × vârsta + 5</li>
</ul>
<p>Exemplu, cu date inventate: o femeie de 38 de ani, 74,2 kg, 168 cm.</p>
<p>742 + 1.050 − 190 − 161 = <strong>1.441 kcal pe zi</strong>, în repaus.</p>
<h2>Pasul 2: activitatea</h2>
<p>Autoritatea Europeană pentru Siguranța Alimentară (EFSA) folosește, în opinia ei din 2013 despre energie, patru valori PAL:</p>
${tabel(['PAL', 'Stil de viață', 'Exemplul nostru'], [
      ['1,4', 'puțin activ (sedentar)', '2.017 kcal'],
      ['1,6', 'moderat activ', '2.306 kcal'],
      ['1,8', 'activ', '2.594 kcal'],
      ['2,0', 'foarte activ', '2.882 kcal'],
    ])}
<p>Între primul și ultimul rând sunt 865 kcal, la aceeași persoană. Alegerea activității poate schimba rezultatul mai mult decât alegerea formulei. Întreabă concret: ce muncă are, cât merge pe jos, ce sport face și de câte ori pe săptămână. Notează răspunsul lângă valoarea aleasă.</p>
<p class="notice">Vei întâlni și altă scară: 1,2, 1,375, 1,55, 1,725, 1,9. Nu amesteca cele două scări la același client. Scrie în dosar pe care ai folosit-o.</p>
<h2>Pasul 3: macronutrienții în grame</h2>
<p>Pentru calcul se folosesc 4 kcal la gramul de proteine, 4 la gramul de carbohidrați și 9 la gramul de grăsimi. Să zicem că lucrezi cu 2.300 kcal și cu împărțirea 25% proteine, 30% grăsimi, 45% carbohidrați, aleasă aici numai ca să arătăm calculul:</p>
<ul>
<li>proteine: 2.300 × 0,25 : 4 = <strong>144 g</strong></li>
<li>grăsimi: 2.300 × 0,30 : 9 = <strong>77 g</strong></li>
<li>carbohidrați: 2.300 × 0,45 : 4 = <strong>259 g</strong></li>
</ul>
<p>Verifică și invers: gramele înmulțite cu valorile lor trebuie să dea din nou aproximativ 2.300 kcal. Diferențele de câteva kilocalorii vin din rotunjire. Apoi împarte gramele de proteine la greutate, ca să vezi și valoarea pe kilogram.</p>
<h2>Ce alte formule există</h2>
${tabel(['Formula', 'Ce date cere'], [
      ['Mifflin–St Jeor (1990)', 'greutate, înălțime, vârstă, sex'],
      ['Harris–Benedict, revizuită (1984)', 'greutate, înălțime, vârstă, sex'],
      ['Henry, numită și Oxford (2005)', 'greutate, vârstă, sex; are și variante cu înălțimea'],
      ['Schofield (1985)', 'greutate, vârstă, sex; are și variante cu înălțimea'],
      ['Katch–McArdle și Cunningham', 'masa fără grăsime, deci o măsurare a compoziției corporale'],
    ])}
<p>Formulele au fost făcute pe grupuri diferite de oameni, așa că dau rezultate diferite. Alege una potrivită clientului și păstreaz-o la reevaluări. Altfel nu mai știi dacă s-a schimbat clientul sau doar formula.</p>
<h2>Ce scrii în dosar</h2>
<ol>
<li>data și măsurătorile folosite</li>
<li>formula și greutatea introdusă în ea: măsurată sau ajustată</li>
<li>valoarea PAL și motivul</li>
<li>ținta de energie și, dacă ai schimbat-o de mână, de ce</li>
<li>împărțirea pe macronutrienți</li>
</ol>
<p>Copiii, sarcina, alăptarea, vârsta înaintată și bolile cer alte repere. Exemplul de aici nu se aplică acolo.</p>
<h2>Cum te ajută BOBO Nutriție</h2>
<p><a href="../../index.html">BOBO Nutriție</a> are formulele din tabel, cu sursa scrisă lângă fiecare. Tu alegi formula, activitatea și împărțirea, iar programul calculează. Ținta o poți schimba cu mâna, iar planul nou o preia. Programul nu alege în locul tău și nu interpretează rezultatul.</p>
<p>Urmează planul: <a href="../ce-contine-un-plan-alimentar/index.html">ce conține un plan alimentar</a>.</p>`,
    surse: [['Mifflin MD și colab., Am J Clin Nutr 1990; 51: 241–247', 'https://pubmed.ncbi.nlm.nih.gov/2305711/'], ['EFSA: Scientific Opinion on Dietary Reference Values for energy, 2013', 'https://efsa.europa.eu/en/efsajournal/pub/3005']],
    citit: 'Coeficienții și valorile PAL au fost verificați la 24 decembrie 2026 în extrase din rezultatele căutării, iar exemplul a fost comparat cu rezultatul programului. Nu am putut deschide articolele originale. ' + NOTA,
  },
  {
    id: 'ce-contine-un-plan-alimentar', data: '2026-12-25', img: 'nutritie/img/plan.jpg',
    titlu: 'Ce conține un plan alimentar: structura și verificările înainte să îl dai clientului', scurt: 'Plan alimentar personalizat: ce conține',
    desc: 'Structura unui plan alimentar pentru nutriționiști: ținta, mesele, cantitățile, variantele, lista de cumpărături și ce verifici înainte să îl dai clientului.',
    lead: 'Un plan bun se poate urma într-o marți aglomerată, fără să te sune clientul la fiecare masă. Iată ce pui în el și ce verifici la final.',
    corp: `<h2>Pe scurt</h2>
<ul>
<li>Planul are două fețe: <strong>calculul</strong>, pentru tine, și <strong>foaia clientului</strong>, fără cifre inutile.</li>
<li>Pornește de la evaluare: ținta, alergiile, programul, ce îi place.</li>
<li>Fiecare aliment are o cantitate pe care clientul o poate măsura.</li>
<li>Alergiile și sumele zilei se verifică la sfârșit, după ultima schimbare.</li>
</ul>
<h2>Ce îți trebuie înainte să începi</h2>
<ol>
<li><strong>Ținta de energie și de macronutrienți</strong>, din evaluare. Vezi <a href="../calcul-necesar-caloric-formule/index.html">cum se calculează necesarul caloric</a>.</li>
<li><strong>Alergiile, intoleranțele și alimentele evitate</strong>, scrise separat.</li>
<li><strong>Programul zilei:</strong> la ce oră se trezește, unde mănâncă la prânz, când ajunge acasă.</li>
<li><strong>Bucătăria:</strong> cine gătește, cât timp are, pentru câți oameni, cu ce buget.</li>
</ol>
<p>Toate acestea le afli din <a href="../anamneza-nutritionala-intrebari/index.html">anamneza nutrițională</a>.</p>
<h2>Părțile planului</h2>
${tabel(['Partea', 'Ce scrii'], [
      ['Antetul', 'numele tău, contactul, numele clientului, perioada pentru care este făcut planul'],
      ['Mesele', 'câte sunt, cum se numesc și la ce ore, după programul clientului'],
      ['Alimentele', 'denumirea clară: crud sau gătit, cu sau fără os, procentul de grăsime la lactate'],
      ['Cantitatea', 'în grame și, unde se poate, în linguri, felii, bucăți'],
      ['Variantele', 'ce poate pune în loc, cu cantitatea fiecăruia'],
      ['Rețetele', 'ingrediente, număr de porții, pași scurți'],
      ['Lista de cumpărături', 'pe grupe de alimente, pentru câte persoane gătește'],
      ['Observațiile', 'apa, mesele în oraș, când vă revedeți'],
    ])}
<h2>Crud sau gătit? Scrie de fiecare dată</h2>
<p>Orezul absoarbe apă la fiert, iar carnea pierde apă la gătit. 100 g de orez crud și 100 g de orez fiert nu sunt același lucru. Dacă planul spune doar „orez, 100 g”, clientul va ghici. Scrie „orez, cântărit crud” și alege în tabel valorile pentru același fel.</p>
<h2>Variante care chiar înlocuiesc</h2>
<p>O variantă bună păstrează ce contează la masa aceea. Uneori energia, alteori proteinele. Cantitatea se schimbă aproape mereu: 100 g dintr-un aliment nu se înlocuiesc automat cu 100 g din altul.</p>
<p>Calculul: împarți energia porției din plan la energia unui gram din alimentul nou. Un exemplu inventat: porția are 180 kcal, iar alimentul nou are 120 kcal la 100 g, adică 1,2 kcal la gram. 180 : 1,2 = 150 g.</p>
<h2>Ce verifici la final</h2>
<ol>
<li><strong>Alergiile</strong>, aliment cu aliment, inclusiv în rețete și în variante.</li>
<li><strong>Suma zilei</strong> față de țintă și <strong>media zilelor</strong>. O zi poate fi puțin peste, alta puțin sub.</li>
<li><strong>Valorile lipsă.</strong> În tabelele de alimente, o căsuță goală nu înseamnă zero. Suma vitaminelor poate fi mai mică decât în realitate.</li>
<li><strong>Cantitățile.</strong> „37 g de ou” nu se poate găti. Rotunjește la ce se poate măsura.</li>
<li><strong>Cumpărăturile.</strong> Dacă se cumpără zece ingrediente folosite o singură dată, simplifică.</li>
</ol>
<p class="notice">Valorile din tabele sunt medii. La un client cu alergie, eticheta fiecărui produs se citește de fiecare dată.</p>
<h2>După ce îl dai clientului</h2>
<p>Parcurgeți împreună o zi din plan. Roagă clientul să îți spună ce ar găti mâine: afli imediat ce nu este clar. La întâlnirea următoare întreabă ce a mers, ce a fost greu și ce schimbați, apoi notează data și versiunea planului.</p>
<h2>Cum te ajută BOBO Nutriție</h2>
<p>În <a href="../../index.html">BOBO Nutriție</a> cauți alimentul, scrii cantitatea și vezi totalul zilei față de țintă. Are 759 de alimente cu nume românești, variante „sau”, rețete și listă de cumpărături. Îți arată alergiile și alimentele evitate notate în dosar. Planul îl tipărești sau îl trimiți ca fișier care se deschide pe telefon, fără cont. Fișierul nu este criptat, așa că îl trimiți numai clientului. Programul nu recomandă o dietă în locul tău.</p>`,
    citit: 'Structura este o propunere de lucru, nu un model oficial. Exemplele cu cifre sunt ilustrative. ' + NOTA,
  },
  {
    id: 'anamneza-nutritionala-intrebari', data: '2026-12-25', img: 'nutritie/img/client.jpg',
    titlu: 'Anamneza nutrițională: ce întrebi la prima consultație și cum notezi', scurt: 'Anamneză nutrițională: întrebări și fișă',
    desc: 'Anamneza nutrițională la prima consultație: întrebări despre obiective, sănătate, mese și program, jurnalul alimentar de trei zile și ce notezi în fișă.',
    lead: 'La prima întâlnire afli de ce a venit omul și cum arată o zi din viața lui. Iată o listă de întrebări pe care o poți transforma în fișa ta.',
    corp: `<h2>Pe scurt</h2>
<ul>
<li>Fișa are șase părți: motivul, sănătatea, istoricul greutății, mesele, stilul de viață, măsurătorile.</li>
<li>Începe cu <strong>o zi obișnuită</strong>, nu cu lista de greșeli.</li>
<li>Întreabă numai ce folosești. Datele despre sănătate sunt date sensibile.</li>
<li>Jurnalul alimentar completează discuția, nu o înlocuiește.</li>
</ul>
<h2>Înainte de întrebări</h2>
<p>Explică pe scurt ce notezi, de ce, cât păstrezi și cine vede. Datele despre sănătate au protecție specială în GDPR (art. 9), așa că ai nevoie de un temei potrivit și de o informare scrisă. Pentru textul lor întreabă un jurist.</p>
<h2>Întrebările, pe rând</h2>
<h3>1. De ce a venit</h3>
<ul>
<li>Ce ai vrea să fie altfel peste trei luni?</li>
<li>De ce acum? Ce ai mai încercat și cum a mers?</li>
<li>Te-a trimis un medic? Ai o recomandare scrisă?</li>
</ul>
<h3>2. Sănătatea</h3>
<ul>
<li>Ce diagnostice ai, puse de un medic?</li>
<li>Ce medicamente și suplimente iei?</li>
<li>Ce alergii și intoleranțe ai? Cum au fost stabilite?</li>
<li>Ești însărcinată sau alăptezi, dacă este cazul?</li>
<li>Ai analize recente? De când sunt?</li>
</ul>
<p class="notice">Notezi ce spune clientul și ce scrie în documente. Diagnosticul și tratamentul țin de medic. Dacă ceva te îngrijorează sau depășește competența ta, îndrumă clientul către medic și notează că ai făcut-o.</p>
<h3>3. Istoricul greutății</h3>
<ul>
<li>Cum s-a schimbat greutatea în ultimii ani? Dar în ultimele luni?</li>
<li>Schimbarea a fost dorită?</li>
</ul>
<p>Unii oameni nu vor să vorbească despre greutate din prima. Cere voie și lasă-i să răspundă altă dată.</p>
<h3>4. Mesele</h3>
<ul>
<li>Povestește-mi ziua de ieri, de când te-ai trezit. Ce ai mâncat și ce ai băut?</li>
<li>A fost o zi obișnuită? Cum arată un weekend?</li>
<li>Ce nu mănânci și de ce: gust, alergie, credință, convingere?</li>
<li>Ce îți place atât de mult încât nu vrei să scoți?</li>
</ul>
<h3>5. Stilul de viață</h3>
<ul>
<li>Ce program ai? Lucrezi în ture?</li>
<li>Cine gătește și cine face cumpărăturile?</li>
<li>Cât te miști într-o săptămână, cu tot cu mersul pe jos?</li>
<li>Cum dormi?</li>
</ul>
<h3>6. Măsurătorile</h3>
<p>Greutate, înălțime, circumferințe și, dacă ai aparatul, compoziția corporală. Scrie data, ora și aparatul. La reevaluare măsori în aceleași condiții, altfel compari două lucruri diferite.</p>
<h2>Jurnalul alimentar: un model simplu</h2>
<p>Pentru început poți cere trei zile, dintre care una de weekend. Coloanele:</p>
${tabel(['Ora', 'Ce am mâncat și am băut', 'Cât', 'Unde și cu cine', 'Observații'], [
      ['08:10', 'pâine integrală, brânză telemea, roșii', '2 felii, o bucată cât palma, o roșie', 'acasă, singur', 'pe fugă'],
      ['13:30', 'ciorbă de legume', 'un bol', 'la serviciu, cu colegii', 'mi-a fost foame după o oră'],
    ])}
<p>Roagă clientul să scrie imediat după masă și să nu schimbe nimic de dragul jurnalului. Nu este o temă cu notă. Poate și fotografia farfuria. Când calculezi media, împarte la numărul de zile scrise complet, nu la toate zilele începute.</p>
<h2>Cum notezi ca să îți folosească</h2>
<ol>
<li>Separă ce a spus clientul de ce ai măsurat tu și de concluzia ta.</li>
<li>Pune alergiile la vedere, la începutul fișei.</li>
<li>Scrie unul sau două obiective stabilite împreună, cu termen.</li>
<li>Notează ce rămâne de aflat: analizele, jurnalul, scrisoarea medicului.</li>
</ol>
<h2>Cum te ajută BOBO Nutriție</h2>
<p><a href="../../index.html">BOBO Nutriție</a> ține în dosar alergiile, măsurătorile, analizele, ședințele și jurnalul alimentar. Are un chestionar propriu despre obiceiurile alimentare, fără punctaj. Dosarele stau criptate pe calculatorul tău. Clientul poate scrie jurnalul în fișierul primit pe telefon și ți-l trimite ca mesaj. Tu lipești mesajul în program și alegi alimentele și cantitățile, iar programul face media zilelor. Programul nu pune diagnostice și nu interpretează analize.</p>
<p>Pasul următor: <a href="../calcul-necesar-caloric-formule/index.html">calculul necesarului caloric</a>.</p>`,
    surse: [['Regulamentul (UE) 2016/679 (GDPR), art. 9', 'https://eur-lex.europa.eu/legal-content/RO/TXT/?uri=CELEX:32016R0679']],
    citit: 'Lista de întrebări și modelul de jurnal sunt propunerile noastre de lucru, nu un formular oficial. Referința la GDPR vine din notele noastre de documentare din 24 decembrie 2026, făcute din rezumate, nu din citirea textului oficial. ' + NOTA,
  },
];
