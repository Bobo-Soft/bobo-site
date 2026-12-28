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
    citit: 'Lista de întrebări și modelul de jurnal sunt propunerile noastre de lucru, nu un formular oficial. Articolul 9 din GDPR l-am citit la 27 decembrie 2026 în textul oficial, pe EUR-Lex. ' + NOTA,
  },
  {
    id: 'calcul-valori-nutritive-reteta', data: '2026-12-28', img: 'nutritie/img/reteta.jpg',
    titlu: 'Cum calculezi caloriile și macronutrienții unei rețete: pe porție și la 100 g gătit', scurt: 'Calculul caloriilor dintr-o rețetă',
    desc: 'Calculul valorilor nutritive ale unei rețete, pas cu pas: ingredientele crude, greutatea după gătire, valorile pe porție și la 100 g, cu exemplu complet.',
    lead: 'Aduni ingredientele, cântărești oala la sfârșit și împarți. Pare simplu, dar o singură greutate luată greșit schimbă tot rezultatul. Iată calculul, pe o supă cremă de linte.',
    corp: `<h2>Pe scurt</h2>
<ul>
<li><strong>Totalul oalei</strong> = suma ingredientelor, cântărite în aceeași stare ca în tabel (de obicei crude).</li>
<li><strong>Pe porție</strong> = totalul : numărul de porții egale.</li>
<li><strong>La 100 g gătit</strong> = totalul : greutatea după gătire × 100.</li>
<li>Apa care se evaporă schimbă greutatea, nu și energia oalei.</li>
</ul>
<h2>Pasul 1: ingredientele</h2>
<p>Pentru fiecare: cantitatea în grame × valoarea la 100 g : 100. Exemplul este pentru toată oala, din care ies 4 porții.</p>
${tabel(['Ingredient', 'Cantitate', 'kcal', 'Proteine', 'Grăsimi', 'Carbohidrați'], [
      ['Linte, uscată', '250 g', '880', '61,6 g', '2,6 g', '131,6 g'],
      ['Morcovi, cruzi', '200 g', '82', '1,9 g', '0,5 g', '13,6 g'],
      ['Ceapă', '120 g', '48', '1,3 g', '0,1 g', '9,2 g'],
      ['Ulei de măsline', '25 g', '221', '0 g', '25,0 g', '0 g'],
      ['Apă', '1.200 g', '0', '0 g', '0 g', '0 g'],
      ['Total', '1.795 g', '1.231', '64,8 g', '28,2 g', '154,4 g'],
    ])}
<p>Aici carbohidrații sunt fără fibre. Uită-te cum îi dă tabelul tău, altfel compari lucruri diferite.</p>
<h2>Pasul 2: greutatea după gătire</h2>
<p>Cântărește oala goală înainte să începi și oala plină la sfârșit. Diferența este greutatea preparatului. În exemplu: 1.400 g. Din cele 1.795 g s-au pierdut 395 g de apă.</p>
<h2>Pasul 3: împărțirea</h2>
${tabel(['', 'kcal', 'Proteine', 'Grăsimi', 'Carbohidrați'], [
      ['O porție (totalul : 4), adică 350 g', '308', '16,2 g', '7,1 g', '38,6 g'],
      ['100 g de supă gătită (totalul : 14)', '88', '4,6 g', '2,0 g', '11,0 g'],
    ])}
<p>Dacă ai împărți la greutatea crudă, ți-ar ieși 69 kcal la 100 g. Clientul care mănâncă 350 g ar nota 240 kcal în loc de 308.</p>
<p>Valoarea la 100 g te ajută când porția nu este fixă. Un bol de 300 g are 1.231 × 300 : 1.400 = 264 kcal.</p>
<h2>Crud sau gătit: greșeala cea mai scumpă</h2>
<p>În tabel, linte uscată și linte fiartă sunt două rânduri diferite, fiindcă a doua conține și apa absorbită. Dacă pui 250 g de linte uscată în oală, dar alegi rândul pentru linte fiartă, scazi mult din rezultat fără să se vadă vreo eroare. Verifică la fiecare ingredient: uscat, crud, fiert, scurs din conservă.</p>
<h2>Alte patru lucruri care strică socoteala</h2>
<ol>
<li><strong>Uleiul turnat „din ochi”.</strong> Dacă în oală ajung 50 g în loc de 25 g, sunt 221 kcal în plus, adică 55 la fiecare porție.</li>
<li><strong>Partea care nu se mănâncă.</strong> Cântărește după curățare: fără coji, oase, sâmburi. Dacă rețeta dă greutatea cu os, scrie separat cât ai scos.</li>
<li><strong>Ce nu ajunge în farfurie.</strong> Marinada, zeama aruncată, uleiul rămas în tigaie. Le poți doar estima. Notează cum ai făcut-o.</li>
<li><strong>Porții inegale.</strong> „4 porții” este corect numai dacă se împarte în 4 părți egale. Dacă acasă nu se întâmplă așa, dă clientului valoarea la 100 g sau un polonic măsurat.</li>
</ol>
<h2>De ce nu iese la fix cu 4, 4 și 9</h2>
<p>Dacă înmulțești gramele din total cu 4, 4 și 9, obții circa 1.131 kcal, nu 1.231. Nu este neapărat o greșeală. Fibrele sunt trecute separat (aici circa 34 g), iar unele tabele folosesc alți factori de energie pentru fiecare aliment. Folosește aceeași sursă în toată rețeta și scrie care este. O diferență mare, de exemplu dublu, arată însă o cantitate sau un rând greșit.</p>
<h2>Ce scrii pe fișa rețetei</h2>
<ul>
<li>ingredientele, cu starea lor și cantitatea</li>
<li>greutatea după gătire și data cântăririi</li>
<li>numărul de porții și gramajul unei porții</li>
<li>valorile pe porție și la 100 g</li>
<li>alergenii, luați de pe etichete</li>
<li>sursa valorilor</li>
</ul>
<p class="notice">Rezultatul este o estimare. Valorile din tabele sunt medii, iar legumele tale nu sunt cele din laborator. Calculul de aici nu arată nici pierderile de vitamine la gătit. Nu îl folosi ca etichetă pentru un produs pe care îl vinzi: acolo se aplică reguli proprii.</p>
<h2>Cum te ajută BOBO Nutriție</h2>
<p>În <a href="../../index.html">BOBO Nutriție</a> pui ingredientele pentru toată oala, numărul de porții și, dacă ai cântărit, greutatea după gătire. Programul calculează valorile pe porție și la 100 g, iar rețeta intră apoi în plan. Dacă un ingredient nu are o valoare în tabel, îți spune, nu pune zero.</p>
<p>Vezi și <a href="../ce-contine-un-plan-alimentar/index.html">ce conține un plan alimentar</a>.</p>`,
    citit: 'Cantitățile și valorile ingredientelor sunt din rețeta-exemplu din BOBO Nutriție, care folosește tabelul USDA SR28, prelucrat. Restul calculelor le-am făcut noi, la 28 decembrie 2026. Rezultatele sunt rotunjite. ' + NOTA,
  },
  {
    id: 'jurnal-alimentar-media-zilelor', data: '2026-12-28', img: 'nutritie/img/jurnal.jpg',
    titlu: 'Jurnalul alimentar: ce îi ceri clientului și cum calculezi corect media zilelor', scurt: 'Jurnal alimentar: model și calculul mediei',
    desc: 'Jurnal alimentar pentru cabinetul de nutriție: instrucțiuni gata de trimis, cum treci porțiile în grame, media zilelor, weekendul și ce discuți cu clientul.',
    lead: 'Un jurnal primit cu „pâine, ceva salată, un suc” nu se poate calcula. Unul bun începe cu instrucțiuni bune. Iată un text de trimis și felul în care lucrezi cu răspunsul.',
    corp: `<h2>Pe scurt</h2>
<ul>
<li>Trimite instrucțiuni scurte, cu un exemplu completat.</li>
<li>Întreabă despre ce lipsește înainte să calculezi, nu după.</li>
<li>În medie intră numai <strong>zilele scrise complet</strong>.</li>
<li>Zilele de lucru și weekendul se privesc și separat.</li>
<li>Jurnalul arată câteva zile, nu „cum mănâncă omul”.</li>
</ul>
<h2>Instrucțiuni gata de trimis</h2>
<blockquote>
<p>Scrie timp de trei zile tot ce mănânci și bei: două zile de lucru și una de weekend. Mănâncă la fel ca de obicei. Nu este un test.</p>
<p>Notează imediat după masă: ora, ce ai mâncat, cât, cum a fost gătit. Pentru cantitate folosește ce ai la îndemână: linguri, felii, căni, grame de pe ambalaj.</p>
<p>Nu uita uleiul, sosurile, zahărul din cafea, sucurile, alcoolul și gustările din picioare.</p>
<p>Exemplu: „13:30, piure, 4 linguri mari, cu unt; piept de pui la grătar, o bucată cât palma; salată de varză cu o lingură de ulei; apă”.</p>
<p>Dacă ai uitat o masă, scrie „nu mai știu”. Este mai util decât o ghicire.</p>
</blockquote>
<p>Pentru coloanele foii, vezi modelul din <a href="../anamneza-nutritionala-intrebari/index.html">anamneza nutrițională</a>.</p>
<h2>Întâi completezi golurile</h2>
<p>Parcurge jurnalul împreună cu clientul, zece minute. Întrebările care aduc cele mai multe răspunsuri:</p>
<ol>
<li>Cu ce ai gătit și cam cât ai pus?</li>
<li>Ai băut ceva pe lângă masă?</li>
<li>Între prânz și cină nu apare nimic. A fost ceva?</li>
<li>Ai mâncat tot din farfurie?</li>
<li>A fost o zi obișnuită?</li>
</ol>
<p>Pune întrebările pe un ton neutru. Dacă omul se simte certat, data viitoare va scrie ce crede că vrei să citești.</p>
<h2>Din „două felii” în grame</h2>
<p>Aici apare cea mai mare nesiguranță. Un exemplu inventat: o pâine are 250 kcal la 100 g. O felie poate avea 30 g sau 50 g, adică 75 sau 125 kcal. La patru felii pe zi, diferența este de 200 kcal.</p>
<p>Ce poți face:</p>
<ul>
<li>Roagă clientul să cântărească o singură dată felia, lingura și bolul lui. Folosești apoi aceleași greutăți.</li>
<li>Cere o poză a farfuriei, cu o furculiță lângă ea, pentru mărime.</li>
<li>Când nu știi, scrie greutatea presupusă și cuvântul „estimat”.</li>
</ul>
<h2>Media zilelor, cu exemplu</h2>
<p>Un client a scris patru zile. Cifrele sunt inventate:</p>
${tabel(['Ziua', 'Ce a scris', 'Energie'], [
      ['Joi', 'complet', '1.850 kcal'],
      ['Vineri', 'complet', '2.100 kcal'],
      ['Sâmbătă', 'complet', '2.600 kcal'],
      ['Duminică', 'doar micul dejun și prânzul', '900 kcal'],
    ])}
<ul>
<li><strong>Greșit:</strong> toate cele patru zile. 7.450 : 4 = 1.863 kcal.</li>
<li><strong>Corect:</strong> numai zilele complete. 6.550 : 3 = 2.183 kcal.</li>
</ul>
<p>Diferența este de 320 kcal pe zi și vine doar dintr-o zi neterminată.</p>
<p>Mai este o capcană. În cele trei zile, weekendul are o treime din greutate, dar într-o săptămână are două zile din șapte. Poți calcula și o medie potrivită cu săptămâna:</p>
<p>media zilelor de lucru = (1.850 + 2.100) : 2 = 1.975 kcal<br>media săptămânii = (5 × 1.975 + 2 × 2.600) : 7 = <strong>2.154 kcal</strong></p>
<p>Am folosit sâmbăta pentru ambele zile de weekend, fiindcă duminica nu este completă. Este o aproximare.</p>
<p>Aici cele două medii sunt apropiate. Dacă weekendul diferă mult, distanța crește. Scrie în dosar ce medie ai folosit, ca să compari la fel și data viitoare.</p>
<h2>Ce nu poți afla dintr-un jurnal</h2>
<ul>
<li>Dacă clientul are o carență. Pentru asta există medicul și analizele.</li>
<li>Cum mănâncă în concediu, la sărbători sau în ture, dacă zilele acelea nu sunt scrise.</li>
<li>Cantitatea exactă. Oamenii uită, rotunjesc și mănâncă altfel când știu că scriu.</li>
</ul>
<p>Folosește jurnalul mai ales ca să vezi tipare: ore, mese sărite, cine gătește, ce se mănâncă pe fugă. Alege împreună cu clientul un singur lucru de schimbat și notează-l.</p>
<p class="notice">Nu oricui îi face bine să își noteze mâncarea. Dacă jurnalul aduce neliniște sau rușine, oprește-l. Dacă te gândești la o tulburare de alimentație, îndrumă clientul către medic sau psiholog.</p>
<h2>Cum te ajută BOBO Nutriție</h2>
<p>În <a href="../../index.html">BOBO Nutriție</a> tipărești foaia de completat sau clientul scrie jurnalul în fișierul primit pe telefon și ți-l trimite ca mesaj. Tu alegi alimentele și cantitățile, iar programul face media zilelor scrise și o compară cu ținta din plan. Pe unele telefoane jurnalul din fișier nu merge. Atunci clientul folosește foaia sau un mesaj obișnuit. Media potrivită cu săptămâna o calculezi tu.</p>
<p>Pentru mâncarea gătită acasă, vezi <a href="../calcul-valori-nutritive-reteta/index.html">cum calculezi valorile unei rețete</a>.</p>`,
    citit: 'Instrucțiunile și metoda de lucru sunt propunerile noastre, nu un formular oficial. Exemplele cu cifre sunt inventate, iar calculele sunt făcute de noi. ' + NOTA,
  },
];
