// Ghidurile de examen pentru BAC Istorie (bac-istorie/ghiduri/<id>/), scrise în pagini de scripts/genereaza-bac-istorie.mjs.
// Surse admise pentru fapte: fișele din bac-istorie/date/gratuit.json și regulile din modelul oficial 2027 deja descrise pe site
// (bac-istorie/ghid, aplicația). Orice punctaj sau dată nouă se adaugă doar după citirea documentului oficial.
const tabel = (cap, randuri) => `<div class="table-wrap"><table><thead><tr>${cap.map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>${randuri.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const tema = (id, text) => `<a href="../../teme/${id}/index.html">${text}</a>`;
const OFICIAL = 'Structura și regulile de punctare sunt cele din modelul oficial de subiect și barem pentru 2027, după care am construit aplicația. La examen contează doar documentele ministerului: verifică modelul și baremele pe <a href="https://subiecte.edu.ro" target="_blank" rel="noopener">subiecte.edu.ro</a>.';
const NOTA_PLAN = 'Împărțirea pe săptămâni este propunerea noastră, nu una oficială. Datele probelor le anunță ministerul: mai verifică o dată calendarul la școală.';
const NOTA_ANI = 'Anii sunt cei din fișele noastre gratuite, comparați la 28 decembrie 2026 și cu rezultatele unor căutări în surse publice. Pentru examen contează programa oficială și manualul: dacă găsești altă dată acolo, scrie-ne.';

export default [
  {
    id: 'structura-subiectului-punctaj', data: '2026-12-24', card: 'Structura subiectului și punctajul',
    titlu: 'Structura subiectului la BAC istorie 2027 și punctajul',
    title: 'Structura subiectului la BAC istorie 2027, punctaj | BOBO',
    desc: 'Cum arată subiectul la BAC istorie 2027: trei subiecte de câte 30 de puncte, 10 puncte din oficiu, 3 ore de lucru, temele din programă și datele probei.',
    lead: 'Trei subiecte, trei ore, 100 de puncte. Dacă știi dinainte ce îți cere fiecare parte, nu mai pierzi timp la examen ca să te lămurești.',
    corp: `<h2>Pe scurt</h2>
${tabel(['Partea', 'Ce primești', 'Puncte'], [
      ['Subiectul I', 'două texte-sursă și cerințe pe baza lor', '30'],
      ['Subiectul al II-lea', 'un text-sursă, un punct de vedere și un argument', '30'],
      ['Subiectul al III-lea', 'un eseu de aproximativ două pagini', '30'],
      ['Din oficiu', 'le primești oricum', '10'],
    ])}
<p>Toate subiectele sunt obligatorii. Timpul de lucru efectiv este de trei ore. Nota este totalul împărțit la 10: cu 84 de puncte ai nota 8,40.</p>

<h2>Subiectul I: două surse</h2>
<p>Citești două texte scurte, notate de obicei cu A și B. Cerințele sunt precise: numești, precizezi, menționezi, scrii litera sursei potrivite, stabilești o relație cauză-efect. La final prezinți pe scurt fapte istorice (în modelul din 2027 sunt două) și menționezi o asemănare. Aici îți trebuie și ce ai învățat.</p>

<h2>Subiectul al II-lea: o sursă și părerea ta</h2>
<p>Pe lângă răspunsurile luate din text, formulezi un punct de vedere și îl susții cu două informații din sursă. Apoi scrii un argument cu un fapt istoric. Pentru amândouă ai exemple rezolvate în ghidul despre <a href="../intrebari-pe-surse/index.html">cerințele pe surse</a>.</p>

<h2>Subiectul al III-lea: eseul</h2>
<p>Primești o temă și o listă de cerințe. Punctele se împart așa:</p>
<ul>
<li><strong>24 de puncte</strong> pentru conținut, adică pentru răspunsul la fiecare cerință;</li>
<li><strong>6 puncte</strong> pentru ordonarea și exprimarea ideilor: limbaj istoric, introducere, cuprins și concluzie, ordine cronologică sau logică, încadrare în limita de aproximativ două pagini.</li>
</ul>
<p>Cum aduni punctele, cerință cu cerință, vezi în ghidul despre <a href="../cum-scrii-eseul/index.html">eseul pe barem</a>.</p>

<h2>Cum îți împarți cele trei ore</h2>
<p>Nu există o împărțire oficială a timpului. Aceasta este una de la care poți porni și pe care o ajustezi după prima variantă lucrată acasă:</p>
<ul>
<li>40 de minute pentru Subiectul I;</li>
<li>40 de minute pentru Subiectul al II-lea;</li>
<li>75 de minute pentru eseu, cu tot cu planul pe ciornă;</li>
<li>25 de minute ca să recitești și să compari fiecare răspuns cu cerința lui.</li>
</ul>
<p>Dacă te blochezi la o cerință, lasă spațiu liber și mergi mai departe.</p>

<h2>Temele din care se dau subiectele</h2>
<p>Recapitularea se face pe nouă teme. Fiecare are o fișă gratuită:</p>
<ul>
<li><strong>Popoare și spații istorice:</strong> ${tema('romanitatea', 'romanitatea românilor în viziunea istoricilor')}.</li>
<li><strong>Oamenii, societatea și lumea ideilor:</strong> ${tema('democratie-totalitarism', 'democrație și totalitarism în secolul XX')}; ${tema('constitutii', 'constituțiile din România')}.</li>
<li><strong>Statul și politica:</strong> ${tema('autonomii-institutii', 'autonomii locale și instituții centrale')}; ${tema('statul-modern', 'statul român modern')}; ${tema('romania-postbelica', 'România postbelică')}.</li>
<li><strong>Relațiile internaționale:</strong> ${tema('diplomatie-conflict', 'diplomație și conflict în Evul Mediu')}; ${tema('concertul-european', 'România și concertul european')}; ${tema('razboiul-rece', 'România în războiul rece')}.</li>
</ul>

<h2>Date de trecut în calendar</h2>
<ul>
<li><strong>23 martie 2027:</strong> simularea probei de istorie.</li>
<li><strong>15 iunie 2027:</strong> proba scrisă de istorie.</li>
</ul>
<p>Orice schimbare de calendar o anunță ministerul, așa că mai verifică o dată la școală înainte de fiecare probă. Ca să ajungi pregătit până atunci, folosește <a href="../../ghid/index.html">planul de învățare lună cu lună</a>.</p>

<h2>De unde începi azi</h2>
<ol>
<li>Descarcă modelul oficial pentru 2027 și baremul lui.</li>
<li>Citește baremul înainte să rezolvi. Vezi ce se punctează și ce nu.</li>
<li>Rezolvă subiectul cu ceasul pornit, pe hârtie.</li>
<li>Dă-ți punctele după barem și notează temele la care ai pierdut cel mai mult.</li>
</ol>`,
  },
  {
    id: 'cum-scrii-eseul', data: '2026-12-24', card: 'Cum scrii eseul pe barem',
    titlu: 'Cum scrii eseul la BAC istorie (Subiectul al III-lea), pe barem',
    title: 'Eseu BAC istorie 2027: cum îl scrii pe barem | BOBO',
    desc: 'Eseul de la BAC istorie, pas cu pas: cum se împart cele 24 + 6 puncte, planul de pe ciornă, relația cauză-efect, argumentul și un eseu model comentat.',
    lead: 'Eseul nu se notează după cât de frumos sună, ci după o listă de cerințe. Scrie ca și cum ai bifa lista, în ordine, iar punctele vin.',
    corp: `<h2>Unde sunt cele 30 de puncte</h2>
<p>Ca exemplu luăm eseul gratuit din aplicație, despre statul român modern, cu baremul lui de antrenament, construit după modelul oficial. Tema și cerințele se schimbă de la o variantă la alta.</p>
${tabel(['Cerința', 'Puncte'], [
      ['Precizezi un proiect politic din prima jumătate a secolului al XIX-lea', '2'],
      ['Menționezi două prevederi ale lui', '3 + 3'],
      ['Menționezi un fapt istoric din anii 1859-1866', '2'],
      ['Prezinți faptul: două informații legate prin cauză-efect', '3'],
      ['Menționezi două acțiuni din anii 1877-1881', '3 + 3'],
      ['Formulezi un punct de vedere despre realizarea României Mari', '1'],
      ['Îl susții cu un argument istoric', '4'],
      ['Limbaj istoric adecvat', '2'],
      ['Introducere, cuprins, concluzie', '1'],
      ['Ordine cronologică sau logică', '2'],
      ['Încadrare în aproximativ două pagini', '1'],
    ])}
<p>Primele șapte rânduri sunt cele 24 de puncte de conținut. Ultimele patru sunt cele 6 pentru ordonarea ideilor: le poți lua la orice temă, dacă eseul tratează subiectul cerut și respectă forma.</p>

<h2>Pasul 1: planul pe ciornă</h2>
<ol>
<li>Copiază cerințele una sub alta și lasă loc între ele.</li>
<li>La „două prevederi” scrie 1 și 2. La „un fapt istoric” scrie faptul, anul, cauza și efectul.</li>
<li>Subliniază perioada cerută. Un fapt corect din afara perioadei nu răspunde la cerință.</li>
<li>Așază faptele în ordine cronologică.</li>
</ol>

<h2>Pasul 2: „prezentarea” cere cauză și efect</h2>
<p>Când cerința spune „prezentarea”, o singură informație nu ajunge. Scrii două informații și le legi: „Pentru că..., ...”. În baremul de mai sus, cu o singură informație iei 1 punct din 3.</p>

<h2>Pasul 3: argumentul are o formulă</h2>
<p>Punctul de vedere este o propoziție care arată ce crezi. Argumentul îl dovedește: un fapt istoric relevant, cu două informații, un conector de cauză (deoarece, pentru că) și unul de concluzie (așadar, astfel).</p>

<h2>Un eseu model, comentat</h2>
<p><strong>Introducere.</strong> „În secolul al XIX-lea și la începutul secolului al XX-lea, românii au trecut de la proiecte politice la un stat modern, unitar.”</p>
<p><strong>Proiectul politic și două prevederi.</strong> „Un proiect politic din prima jumătate a secolului al XIX-lea este Proclamația de la Islaz, din iunie 1848, programul revoluției din Țara Românească. Ea prevedea împroprietărirea țăranilor. De asemenea, prevedea egalitatea în drepturi.”</p>
<p><strong>Faptul din 1859-1866.</strong> „Un fapt istoric este dubla alegere a lui Alexandru Ioan Cuza. Pentru că, prin Convenția de la Paris din 1858, marile puteri acceptaseră doar o unire formală, cu doi domni, cele două adunări l-au ales pe Cuza la 5 ianuarie 1859 în Moldova și la 24 ianuarie 1859 în Țara Românească. Astfel, cele două Principate au ajuns sub același domn.”</p>
<p><strong>Două acțiuni din 1877-1881.</strong> „În 1877, România și-a proclamat independența. În 1881, țara a devenit regat, iar Carol I a fost încoronat la 10 mai.”</p>
<p><strong>Punctul de vedere și argumentul.</strong> „Consider că realizarea României Mari a exprimat voința românilor din provincii. Deoarece la 1 decembrie 1918 Marea Adunare Națională de la Alba Iulia, cu peste 1200 de delegați, a votat unirea Transilvaniei cu România, hotărârea a fost luată de reprezentanții românilor de acolo. Așadar, unirea a exprimat voința lor.”</p>
<p><strong>Concluzie.</strong> „Așadar, prin programele de la 1848, unirea din 1859, independență și Marea Unire, statul român modern s-a format în câteva generații.”</p>
<p>Textul este mai scurt decât cele două pagini de la examen, ca să vezi scheletul. Îl poți dezvolta cu fapte din ${tema('statul-modern', 'fișa despre statul român modern')}. Nu îl învăța pe de rost: la examen cerințele vor fi altele.</p>

<h2>Verificarea din ultimele minute</h2>
<ul>
<li>Fiecare cerință are un răspuns pe care îl poți arăta cu degetul?</li>
<li>Unde se cer două, ai scris două?</li>
<li>Ai un „deoarece” și un „așadar” în argument?</li>
<li>Faptele merg în ordine, iar finalul are o concluzie?</li>
</ul>
<p>Eseul acesta, cu tot cu barem, este gratuit în <a href="../../aplicatie/index.html">aplicație</a>: îl scrii și îți dai singur punctele. Vezi și <a href="../greseli-frecvente/index.html">greșelile frecvente</a>.</p>`,
  },
  {
    id: 'intrebari-pe-surse', data: '2026-12-24', card: 'Cum răspunzi la întrebările pe surse',
    titlu: 'BAC istorie: cum răspunzi la cerințele pe surse (Subiectele I și II)',
    title: 'Subiectele I și II la BAC istorie: cerințe pe surse | BOBO',
    desc: 'Cum rezolvi cerințele pe surse la BAC istorie: numiți, precizați, litera sursei, relația cauză-efect, punctul de vedere și argumentul, cu exemple rezolvate.',
    lead: 'La Subiectele I și II, o bună parte din răspunsuri se află chiar în text. Contează să le găsești, să le scrii scurt și să răspunzi exact la ce ți se cere.',
    corp: `<h2>Metoda, în patru pași</h2>
<ol>
<li><strong>Citește întâi cerințele</strong>, apoi sursa. Știi ce cauți.</li>
<li><strong>Subliniază în text</strong> anii, numele, locurile și cuvintele de legătură.</li>
<li><strong>Scrie răspunsul</strong> în una sau două propoziții, cu numărul cerinței în față.</li>
<li><strong>Compară</strong> răspunsul cu verbul din cerință: „numiți”, „precizați”, „menționați”, „prezentați”.</li>
</ol>

<h2>Exemplu pentru Subiectul I</h2>
<p>Cele două texte sunt scrise de noi, pentru exersare. Nu sunt documente istorice și nici citate din istorici.</p>
<div class="bac-source"><strong>A.</strong> Constituția promulgată de Carol I la 1 iulie 1866 a urmat modelul belgian. Ea prevedea separația puterilor, un Parlament format din Adunarea Deputaților și Senat și votul cenzitar, condiționat de avere. Numele oficial al statului a devenit România.<small>Text creat de noi pentru exercițiu. Nu este un document istoric.</small></div>
<div class="bac-source"><strong>B.</strong> Pentru că România Mare avea nevoie de o nouă lege fundamentală, Parlamentul a votat o Constituție, promulgată de regele Ferdinand la 28 martie 1923. Statul era definit ca național, unitar și indivizibil. Votul era universal, pentru bărbați, iar cetățenii aveau drepturi egale, fără deosebire de origine etnică, limbă sau religie.<small>Text creat de noi pentru exercițiu. Nu este un document istoric.</small></div>
<ul>
<li><strong>„Numiți legea fundamentală la care se referă sursa A.”</strong> Constituția din 1866. Atât. Nu e nevoie de o poveste.</li>
<li><strong>„Precizați, din sursa B, o informație referitoare la vot.”</strong> Votul era universal, pentru bărbați.</li>
<li><strong>„Scrieți litera sursei care susține că statul este unitar și indivizibil.”</strong> B. Verifică în text că ideea chiar apare: în A nu este.</li>
<li><strong>„Scrieți o relație cauză-efect din sursa B.”</strong> Cauza: România Mare avea nevoie de o nouă lege fundamentală. Efectul: Parlamentul a votat o Constituție, promulgată în 1923. Etichetează-le, ca să fie clar care e cauza și care efectul.</li>
<li><strong>„Menționați o asemănare între cele două constituții.”</strong> Ambele garantau proprietatea. Asemănarea se referă la amândouă, deci nu descrie doar una. Aici te ajută ${tema('constitutii', 'fișa despre constituții')}.</li>
</ul>

<h2>Prezentarea scurtă</h2>
<p>Când ți se cere să prezinți un fapt istoric, numele lui nu ajunge. Numește faptul, apoi dă două informații despre el, legate între ele. Dacă se cer două fapte, faci asta pentru fiecare.</p>
<p>De exemplu, pentru o practică politică a regimului comunist din România: „O practică politică este colectivizarea agriculturii. Ea a început în 1949 și s-a încheiat în 1962, iar pentru că mulți țărani s-au opus, regimul a folosit violența.” Alte practici găsești în ${tema('democratie-totalitarism', 'fișa despre democrație și totalitarism')}.</p>

<h2>Exemplu pentru Subiectul al II-lea</h2>
<p>Și acest text este scris de noi, pentru exersare.</p>
<div class="bac-source">La 21 august 1968, Nicolae Ceaușescu a condamnat public invadarea Cehoslovaciei de către trupele Tratatului de la Varșovia. România nu a participat la intervenție. Gestul i-a adus popularitate în țară și simpatie în Occident. În 1969, Richard Nixon a venit în România, primul președinte american care a vizitat oficial un stat din Tratatul de la Varșovia.<small>Text creat de noi pentru exercițiu. Nu este un document istoric.</small></div>
<p><strong>Punctul de vedere, susținut cu două informații din sursă:</strong></p>
<p>„Consider că, la sfârșitul anilor 1960, România a dus o politică externă diferită de cea a URSS. O primă informație din sursă este că România nu a participat la invadarea Cehoslovaciei. A doua este că, în 1969, a fost vizitată de președintele american Richard Nixon.”</p>
<p>Întâi vine părerea, apoi dovezile. Amândouă dovezile sunt din text. În baremul modelului 2027, părerea cu două informații din sursă primește 10 puncte, iar cu o singură informație 7. Doar părerea sau doar informațiile nu primesc niciun punct.</p>
<p><strong>Argumentul cu un fapt istoric.</strong> Pentru afirmația „România s-a distanțat de URSS și în plan economic”:</p>
<p>„Deoarece planul Valev, publicat la Moscova în 1964, era văzut la București ca o încercare de a-i da României un rol mai ales agricol în CAER, conducerea de la București l-a respins. Așadar, România s-a distanțat de URSS și în plan economic.”</p>
<p>Observă cele patru părți: un fapt relevant, două informații, „deoarece” și „așadar”. Faptul este luat din ${tema('razboiul-rece', 'fișa despre războiul rece')}, nu din sursă.</p>

<h2>Din sursă sau din ce știi?</h2>
<p>Este întrebarea care te scapă de cele mai multe pierderi. Dacă cerința spune „din sursă” sau „pe baza sursei”, răspunsul trebuie să se găsească în text, chiar dacă tu știi mai mult. Dacă cere un alt fapt istoric, îl aduci tu.</p>
<p>Atenție și la cuvinte scurte ca „două”, „alt” sau „din secolul al XIX-lea”: ele fac parte din cerință.</p>

<h2>Cum exersezi</h2>
<p>Ia o variantă din anii trecuți și rezolvă doar Subiectele I și II. Apoi citește baremul și întreabă-te la fiecare răspuns: am scris exact ce se punctează? După trei sau patru variante, tipurile de cerințe îți devin familiare. Vezi și <a href="../structura-subiectului-punctaj/index.html">cum e împărțit punctajul</a>.</p>`,
  },
  {
    id: 'greseli-frecvente', data: '2026-12-24', card: 'Greșeli frecvente și cum le eviți',
    titlu: 'Greșeli frecvente la BAC istorie: ce se încurcă și cum le eviți',
    title: 'Greșeli frecvente la BAC istorie 2027, de evitat | BOBO',
    desc: 'Greșeli care costă puncte la BAC istorie: cerințe citite pe jumătate, argument fără concluzie, ani și tratate încurcate. Tabele cu perechile de reținut.',
    lead: 'Multe puncte se pierd deși ai învățat: la o cerință citită în grabă sau la doi ani încurcați. Iată ce să verifici și perechile pe care merită să le ții minte.',
    corp: `<h2>Greșeli de lucru</h2>
<ul>
<li><strong>Răspunzi la jumătate de cerință.</strong> Se cer două prevederi și scrii una. Încercuiește numerele din cerințe.</li>
<li><strong>Numești în loc să prezinți.</strong> „Colectivizarea” este un nume. Prezentarea are nevoie de două informații, legate între ele.</li>
<li><strong>Ieși din perioadă.</strong> Pentru anii 1859-1866 nu poți folosi independența din 1877.</li>
<li><strong>Scrii argumentul fără concluzie.</strong> Ai nevoie și de „deoarece”, și de „așadar” sau „astfel”.</li>
<li><strong>Răspunzi din memorie când se cere din sursă.</strong> Găsește întâi fraza din text.</li>
<li><strong>Amesteci ordinea faptelor în eseu.</strong> Succesiunea cronologică sau logică are punctele ei.</li>
<li><strong>Uiți concluzia eseului.</strong> Păstrează timp pentru două propoziții la final.</li>
</ul>
<p>Pentru fiecare ai exemple rezolvate în ghidurile despre <a href="../intrebari-pe-surse/index.html">cerințele pe surse</a> și despre <a href="../cum-scrii-eseul/index.html">eseu</a>.</p>

<h2>Ani care se încurcă</h2>
${tabel(['Nu încurca', 'Cu'], [
      ['5 ianuarie 1859: Cuza este ales în Moldova', '24 ianuarie 1859: Cuza este ales în Țara Românească'],
      ['1877: independența este proclamată', '1878: independența este recunoscută, la Congresul de la Berlin'],
      ['1914: România hotărăște neutralitatea', '1916: România intră în Primul Război Mondial'],
      ['27 martie/9 aprilie 1918: unirea Basarabiei, prima', '1 decembrie 1918: unirea Transilvaniei, ultima'],
      ['1949: începe colectivizarea', '1962: se încheie colectivizarea'],
      ['1968: vizita lui Charles de Gaulle', '1969: vizita lui Richard Nixon'],
      ['2004: aderarea la NATO', '2007: aderarea la Uniunea Europeană'],
    ])}

<h2>Tratate și alianțe care se încurcă</h2>
${tabel(['Nu încurca', 'Cu'], [
      ['Overchelăuți (1459): Ștefan cel Mare recunoaște suzeranitatea Poloniei', 'Hârlău (1499): Moldova și Polonia devin egale în drepturi'],
      ['Alba Iulia (1595): Mihai Viteazul acceptă suzeranitatea lui Sigismund Báthory', 'Mănăstirea Dealu (1598): Mihai devine vasal al împăratului Rudolf al II-lea'],
      ['Mica Înțelegere (1920-1921): cu Cehoslovacia și viitoarea Iugoslavie', 'Înțelegerea Balcanică (1934): cu Iugoslavia, Grecia și Turcia'],
    ])}
<p>Detaliile sunt în fișele despre ${tema('diplomatie-conflict', 'diplomație și conflict')} și despre ${tema('concertul-european', 'concertul european')}.</p>

<h2>Noțiuni care se încurcă</h2>
<ul>
<li><strong>Autoritar și totalitar.</strong> Regimul lui Carol al II-lea și cel al lui Ion Antonescu sunt tratate în fișe ca autoritare. Regimul comunist este totalitar. Vezi ${tema('democratie-totalitarism', 'democrație și totalitarism')}.</li>
<li><strong>Constituție și act cu caracter constituțional.</strong> Regulamentele Organice și Convenția de la Paris nu sunt constituții. Prima constituție a României este cea din 1866. Vezi ${tema('constitutii', 'constituțiile')}.</li>
<li><strong>Vot cenzitar și vot universal.</strong> În 1866 votul depinde de avere. În 1923 este universal, pentru bărbați.</li>
<li><strong>Rezistență armată și disidență.</strong> Prima înseamnă mai ales grupurile din munți, în anii ’40-’50. A doua înseamnă critica regimului în anii ’70-’80, de exemplu Paul Goma sau Doina Cornea. Vezi ${tema('romania-postbelica', 'România postbelică')}.</li>
<li><strong>Cnezate și voievodate.</strong> În Diploma cavalerilor ioaniți (1247), Ioan și Farcaș conduc cnezate, iar Litovoi și Seneslau, voievodate. Vezi ${tema('autonomii-institutii', 'autonomii și instituții')}.</li>
</ul>

<h2>Afirmații false care par adevărate</h2>
<ul>
<li>„România a ieșit din Tratatul de la Varșovia.” Fals. A rămas membră până la desființarea lui, în 1991.</li>
<li>„Tratatul de pace din 1947 a adus înapoi Basarabia.” Fals. A anulat Dictatul de la Viena, deci a revenit doar nord-vestul Transilvaniei.</li>
<li>„Școala Ardeleană susținea amestecul dintre daci și romani.” Fals. Susținea originea romană pură. Vezi ${tema('romanitatea', 'romanitatea românilor')}.</li>
<li>„Constituția din 1938 era democratică.” Fals. A instituit un regim autoritar, cu puterea concentrată la rege.</li>
</ul>

<h2>Cum scapi de ele</h2>
<ol>
<li>Acoperă coloana din dreapta a tabelelor și spune-o cu voce tare.</li>
<li>Fă-ți o pagină cu greșelile tale, nu cu toate greșelile posibile.</li>
<li>Reia pagina după trei zile, apoi după o săptămână.</li>
<li>La fiecare variantă rezolvată, notează de ce ai pierdut punctul: nu știai sau nu ai citit atent? Pentru primul caz înveți, pentru al doilea exersezi.</li>
</ol>
<p>Tot la finalul fiecărei <a href="../../teme/index.html">fișe gratuite</a> găsești greșelile specifice temei.</p>`,
  },
  {
    id: 'plan-recapitulare-12-8-4-saptamani', data: '2026-12-28', card: 'Plan de recapitulare pe 12, 8 și 4 săptămâni',
    titlu: 'Plan de recapitulare la istorie pentru BAC: 12, 8 sau 4 săptămâni',
    title: 'Plan recapitulare BAC istorie: 12, 8, 4 săptămâni | BOBO',
    desc: 'Plan de recapitulare pentru BAC la istorie, săptămână cu săptămână: trei variante, de 12, 8 și 4 săptămâni, cu teme, date din calendar și zile de exersat.',
    lead: 'Alege planul după timpul pe care îl ai, nu după cel pe care l-ai fi vrut. Fiecare săptămână are teme clare și ceva de scris, nu doar de citit.',
    nota: NOTA_PLAN,
    corp: `<h2>Cât timp mai ai?</h2>
<p>Am numărat înapoi de la proba scrisă, 15 iunie 2027. Fiecare săptămână începe marți.</p>
${tabel(['Planul', 'Începi', 'Pentru cine'], [
      ['12 săptămâni', '23 martie 2027, ziua simulării', 'vrei să treci prin toate temele fără grabă'],
      ['8 săptămâni', '20 aprilie 2027', 'ai mai învățat, dar ai goluri'],
      ['4 săptămâni', '18 mai 2027', 'ai rămas în urmă și vrei să aduni ce se poate'],
    ])}
<p>Ține cont și de restul calendarului: probele de competențe, vacanța de primăvară, cu Paștele pe 2 mai, și proba scrisă la română, care se dă înaintea celei de istorie. Trece-le în plan după calendarul oficial.</p>
<p>Mai ai câteva luni până la 23 martie? Începe cu <a href="../../ghid/index.html">planul lună cu lună</a>, apoi revino aici.</p>

<h2>Cum arată o săptămână</h2>
<p>Propunerea noastră este de patru ședințe, de câte 45-60 de minute, pentru o temă. O muți după orarul tău. Dacă în săptămâna aceea ai două sau trei teme, adaugi câte două ședințe pentru fiecare temă în plus. O variantă completă durează trei ore, deci are ziua ei, separat de ședințe.</p>
<ul>
<li><strong>Ședința 1:</strong> citești fișa temei, apoi o închizi și scrii pe o foaie tot ce îți amintești. Abia la final compari.</li>
<li><strong>Ședința 2:</strong> înveți anii și numele care au lipsit de pe foaie.</li>
<li><strong>Ședința 3:</strong> scrii. O săptămână un eseu, următoarea cerințe pe surse.</li>
<li><strong>Ședința 4:</strong> repeți tema de săptămâna trecută, din memorie, și corectezi ce ai scris.</li>
</ul>

<h2>Planul de 12 săptămâni</h2>
<p>Temele merg aproximativ în ordine cronologică. Așa, faptele de la o temă te ajută la următoarea.</p>
${tabel(['Săptămâna din', 'Temă', 'Ce scrii'], [
      ['23 martie', tema('romanitatea', 'Romanitatea românilor'), 'lista greșelilor de la simulare'],
      ['30 martie', tema('autonomii-institutii', 'Autonomii și instituții'), 'cerințe pe surse'],
      ['6 aprilie', tema('diplomatie-conflict', 'Diplomație și conflict'), 'o variantă completă, cu ceasul pornit'],
      ['13 aprilie', tema('statul-modern', 'Statul român modern'), 'un eseu'],
      ['20 aprilie', tema('constitutii', 'Constituțiile'), 'cerințe pe surse'],
      ['27 aprilie', tema('concertul-european', 'Concertul european'), 'un eseu'],
      ['4 mai', tema('democratie-totalitarism', 'Democrație și totalitarism'), 'cerințe pe surse'],
      ['11 mai', `${tema('romania-postbelica', 'România postbelică')} și ${tema('razboiul-rece', 'războiul rece')}`, 'o variantă completă'],
      ['18 mai', 'cele două teme la care ai pierdut cel mai mult', 'un eseu din fiecare'],
      ['25 mai', 'următoarele două teme slabe', 'o variantă completă'],
      ['1 iunie', 'cronologiile tuturor temelor', 'ultima variantă completă'],
      ['8 iunie', 'greșelile tale și termenii', 'doar planuri de eseu, pe ciornă'],
    ])}

<h2>Planul de 8 săptămâni</h2>
${tabel(['Săptămâna din', 'Teme', 'Ce scrii'], [
      ['20 aprilie', 'romanitatea; autonomii și instituții', 'cerințe pe surse'],
      ['27 aprilie', 'diplomație și conflict; statul modern', 'un eseu'],
      ['4 mai', 'constituțiile; concertul european', 'cerințe pe surse'],
      ['11 mai', 'democrație și totalitarism; România postbelică', 'un eseu'],
      ['18 mai', 'războiul rece', 'prima variantă completă'],
      ['25 mai', 'cele mai slabe două teme', 'un eseu din fiecare'],
      ['1 iunie', 'cronologiile tuturor temelor', 'a doua variantă completă'],
      ['8 iunie', 'greșelile tale și termenii', 'planuri de eseu, pe ciornă'],
    ])}

<h2>Planul de 4 săptămâni</h2>
<p>Aici nu mai ai timp să citești tot de două ori. Începi cu o variantă completă, ca să afli unde pierzi.</p>
${tabel(['Săptămâna din', 'Teme', 'Ce scrii'], [
      ['18 mai', 'trei teme, începând cu cele mai slabe', 'o variantă completă în prima zi'],
      ['25 mai', 'alte trei teme', 'două rânduri de cerințe pe surse și un eseu'],
      ['1 iunie', 'ultimele trei teme', 'a doua variantă completă'],
      ['8 iunie', 'cronologii, termeni, greșelile tale', 'planuri de eseu, pe ciornă'],
    ])}
<p>Din fiecare fișă ia întâi cronologia, termenii și greșelile frecvente. Abia apoi citește restul. Nu sări peste o temă pentru că „nu pică”: nimeni nu știe dinainte ce subiect se dă.</p>

<h2>Exemplu: o săptămână cu statul român modern</h2>
<ol>
<li><strong>Marți:</strong> citești fișa, o închizi și scrii lanțul de la 1848 la 1918. Ți-au lipsit adunările ad-hoc din 1857 și Convenția de la Paris din 1858.</li>
<li><strong>Joi:</strong> faci cartonașe numai pentru cele două lipsuri.</li>
<li><strong>Sâmbătă:</strong> scrii un eseu și îl verifici cu <a href="../cum-scrii-eseul/index.html">modelul comentat</a>.</li>
<li><strong>Luni:</strong> repeți din memorie tema de săptămâna trecută.</li>
</ol>

<h2>Ai pierdut o săptămână?</h2>
<p>Nu o recupera noaptea. Mută tema pierdută în săptămâna pentru teme slabe și mergi mai departe cu planul. În planul de 4 săptămâni, împarte tema pierdută pe zilele următoare și începe cu cronologia ei.</p>

<h2>Ultima săptămână</h2>
<p>Nu începe nimic nou. Proba la română este înaintea istoriei, deci termină recapitularea la istorie din timp. Repetă din <a href="../cronologie-pe-teme/index.html">cronologia pe teme</a>, citește o dată <a href="../greseli-frecvente/index.html">greșelile frecvente</a> și culcă-te la ora ta obișnuită.</p>`,
  },
  {
    id: 'cronologie-pe-teme', data: '2026-12-28', card: 'Cronologia esențială, pe teme',
    titlu: 'Cronologie BAC istorie: anii esențiali, pe cele nouă teme',
    title: 'Cronologie BAC istorie: anii esențiali pe teme | BOBO',
    desc: 'Anii esențiali pentru BAC la istorie, grupați pe cele nouă teme, cu anii care apar la mai multe teme și cu secolele traduse în ani. Tabele de repetat.',
    lead: 'Nu ai nevoie de sute de ani. Ai nevoie de câteva repere la fiecare temă, de care să legi restul faptelor.',
    nota: NOTA_ANI,
    corp: `<h2>Întâi, secolele în ani</h2>
<p>Cerințele vorbesc des despre secole și jumătăți de secol. Dacă le traduci greșit, dai un fapt corect din altă perioadă.</p>
${tabel(['În cerință', 'În ani', 'Un fapt care se potrivește'], [
      ['a doua jumătate a secolului al XV-lea', '1451-1500', 'victoria de la Vaslui (1475)'],
      ['secolul al XVI-lea', '1501-1600', 'Tratatul de la Mănăstirea Dealu (1598)'],
      ['prima jumătate a secolului al XIX-lea', '1801-1850', 'Proclamația de la Islaz (1848)'],
      ['a doua jumătate a secolului al XIX-lea', '1851-1900', 'dubla alegere a lui Cuza (1859)'],
      ['prima jumătate a secolului al XX-lea', '1901-1950', 'Constituția din 1923'],
    ])}
<p>Regula: secolul are cu unu mai mult decât sutele din an. Anul 1859 are 18 sute, deci este în secolul al XIX-lea. Excepție fac anii rotunzi: 1600 este încă în secolul al XVI-lea.</p>

<h2>Popoare și spații istorice</h2>
<p>Fișa completă: ${tema('romanitatea', 'romanitatea românilor')}.</p>
${tabel(['An', 'Reper'], [
      ['106', 'Traian cucerește Dacia'],
      ['271-275', 'retragerea aureliană'],
      ['1791', 'Supplex Libellus Valachorum'],
      ['1871', 'Robert Roesler publică lucrarea în care susține teoria imigraționistă'],
      ['1884', 'A. D. Xenopol îi răspunde cu „Teoria lui Roesler”'],
      ['1926', 'Vasile Pârvan publică „Getica”'],
    ])}

<h2>Oamenii, societatea și lumea ideilor</h2>
<p>Fișele complete: ${tema('democratie-totalitarism', 'democrație și totalitarism')} și ${tema('constitutii', 'constituțiile')}.</p>
${tabel(['An', 'Democrație și totalitarism'], [
      ['1922', 'marșul asupra Romei; Mussolini ajunge la putere'],
      ['1933', 'Hitler devine cancelar'],
      ['1938', 'începe regimul autoritar al lui Carol al II-lea'],
      ['1940-1941', 'statul național-legionar'],
      ['1948', 'naționalizarea (11 iunie)'],
      ['1949-1962', 'colectivizarea agriculturii'],
      ['1971', '„Tezele din iulie”'],
    ])}
${tabel(['An', 'Constituții'], [
      ['1866', 'prima constituție a României, sub Carol I'],
      ['1923', 'constituția de după Marea Unire'],
      ['1938', 'constituția autoritară a lui Carol al II-lea'],
      ['1948, 1952, 1965', 'cele trei constituții comuniste'],
      ['1991', 'constituția democratică, aprobată prin referendum la 8 decembrie'],
      ['2003', 'revizuirea, prin referendumul din 18-19 octombrie'],
    ])}

<h2>Statul și politica</h2>
<p>Fișele complete: ${tema('autonomii-institutii', 'autonomii și instituții')}, ${tema('statul-modern', 'statul român modern')} și ${tema('romania-postbelica', 'România postbelică')}.</p>
${tabel(['An', 'Autonomii și instituții'], [
      ['1247', 'Diploma cavalerilor ioaniți'],
      ['1330', 'victoria lui Basarab I la Posada'],
      ['în jurul anului 1359', 'Bogdan I obține independența Moldovei'],
      ['1437-1438', 'Unio Trium Nationum, înțelegerea stărilor privilegiate din Transilvania'],
      ['1541', 'Transilvania devine principat autonom sub suzeranitate otomană'],
      ['1691', 'Diploma Leopoldină'],
      ['1711 și 1716', 'încep domniile fanariote în Moldova, apoi în Țara Românească'],
      ['1746 și 1749', 'Constantin Mavrocordat desființează șerbia în Țara Românească, apoi în Moldova'],
    ])}
${tabel(['An', 'Statul român modern'], [
      ['1821', 'mișcarea lui Tudor Vladimirescu'],
      ['1848', 'programele revoluționare'],
      ['1857 și 1858', 'adunările ad-hoc; Convenția de la Paris'],
      ['1859', 'dubla alegere a lui Alexandru Ioan Cuza'],
      ['1864', 'legea rurală și legea instrucțiunii publice, sub Cuza'],
      ['1866', 'abdicarea lui Cuza; venirea lui Carol I'],
      ['1877 și 1878', 'independența: proclamată, apoi recunoscută la Berlin'],
      ['1881', 'România devine regat'],
      ['1918', 'unirea Basarabiei, a Bucovinei și a Transilvaniei'],
    ])}
${tabel(['An', 'România postbelică'], [
      ['1945', 'guvernul Petru Groza (6 martie)'],
      ['1946', 'alegerile falsificate (19 noiembrie)'],
      ['1947', 'abdicarea regelui Mihai I (30 decembrie)'],
      ['1965', 'Nicolae Ceaușescu ajunge la conducerea partidului'],
      ['1977', 'mișcarea inițiată de Paul Goma; greva minerilor din Valea Jiului'],
      ['1987', 'revolta muncitorilor de la Brașov'],
      ['1989 și 1990', 'revoluția din decembrie; alegerile din 20 mai'],
      ['2004 și 2007', 'aderarea la NATO; aderarea la Uniunea Europeană'],
    ])}

<h2>Relațiile internaționale</h2>
<p>Fișele complete: ${tema('diplomatie-conflict', 'diplomație și conflict')}, ${tema('concertul-european', 'concertul european')} și ${tema('razboiul-rece', 'războiul rece')}.</p>
${tabel(['An', 'Diplomație și conflict'], [
      ['1395', 'Tratatul de la Brașov: Mircea cel Bătrân și Sigismund de Luxemburg'],
      ['1459', 'Tratatul de la Overchelăuți'],
      ['1475', 'victoria lui Ștefan cel Mare la Vaslui'],
      ['1499', 'Tratatul de la Hârlău'],
      ['1595 și 1598', 'tratatele lui Mihai Viteazul: Alba Iulia, apoi Mănăstirea Dealu'],
      ['1600', 'Mihai Viteazul stăpânește cele trei țări'],
      ['1711', 'Tratatul de la Luțk'],
    ])}
${tabel(['An', 'Concertul european'], [
      ['1856', 'Congresul de pace de la Paris'],
      ['1883', 'alianța secretă cu Austro-Ungaria și Germania'],
      ['1913', 'Pacea de la București; Cadrilaterul'],
      ['1916', 'tratatul cu Antanta; intrarea în război'],
      ['1920-1921', 'Mica Înțelegere'],
      ['1934', 'Înțelegerea Balcanică'],
      ['1940', 'pierderile teritoriale'],
      ['1941', 'intrarea în război alături de Germania (22 iunie)'],
      ['1944', '23 august: arestarea lui Ion Antonescu'],
      ['1947', 'Tratatul de pace de la Paris'],
    ])}
${tabel(['An', 'Războiul rece'], [
      ['1949', 'se înființează CAER'],
      ['1955', 'Tratatul de la Varșovia'],
      ['1958', 'trupele sovietice se retrag din România'],
      ['1964', 'Declarația din aprilie'],
      ['1968', 'România nu participă la invadarea Cehoslovaciei'],
      ['1988', 'renunțarea la clauza națiunii celei mai favorizate'],
      ['1991', 'se desființează Tratatul de la Varșovia'],
    ])}

<h2>Un an, două teme</h2>
<p>Aceștia sunt câțiva dintre anii cei mai folositori: îi înveți o dată și îi folosești de două ori.</p>
<ul>
<li><strong>1711:</strong> alianța lui Dimitrie Cantemir cu Rusia și începutul domniilor fanariote în Moldova.</li>
<li><strong>1791:</strong> Supplex Libellus Valachorum, la romanitatea românilor și la statul român modern.</li>
<li><strong>1866:</strong> venirea lui Carol I și prima constituție.</li>
<li><strong>1938:</strong> o constituție și un regim autoritar.</li>
<li><strong>1948:</strong> prima constituție comunistă și naționalizarea.</li>
<li><strong>1964:</strong> distanțarea de Moscova, la România postbelică și la războiul rece.</li>
</ul>
<p>Acum acoperă coloana din dreapta și spune reperul cu voce tare. Cum faci ca anii să rămână, vezi în ghidul despre <a href="../cum-inveti-anii-personalitatile/index.html">ani și personalități</a>.</p>`,
  },
  {
    id: 'cum-inveti-anii-personalitatile', data: '2026-12-28', card: 'Cum înveți anii și personalitățile',
    titlu: 'Cum înveți anii și personalitățile pentru BAC la istorie',
    title: 'Cum înveți anii la istorie pentru BAC, cu exemple | BOBO',
    desc: 'Cum ții minte anii și personalitățile la istorie pentru BAC: lanțuri de ani, cartonașe în ambele sensuri, nume care se încurcă și un program de repetare.',
    lead: 'Un an învățat izolat îl uiți repede. Un an legat de cel dinainte, de un om și de o urmare are de ce să se agațe.',
    nota: NOTA_ANI,
    corp: `<h2>1. Leagă anii în lanțuri</h2>
<p>Caută anii care vin unul după altul și spun împreună o poveste. În loc de patru date, înveți un început și o direcție.</p>
${tabel(['Lanțul', 'Povestea'], [
      ['1856, 1857, 1858, 1859', 'Congresul de la Paris cere consultarea populației; adunările ad-hoc cer unirea; Convenția de la Paris păstrează doi domni; Cuza este ales de două ori.'],
      ['1877, 1878, 1879, 1881', 'Independența este proclamată; este recunoscută la Berlin, cu condiții; se modifică articolul 7 din Constituție; România devine regat.'],
      ['1945, 1946, 1947, 1948', 'Guvernul Groza; alegerile falsificate; abdicarea regelui; prima constituție comunistă și naționalizarea.'],
      ['1595, 1598, 1600', 'Mihai Viteazul se leagă întâi de Sigismund Báthory, apoi de împăratul Rudolf al II-lea, apoi stăpânește cele trei țări.'],
    ])}
<p>Contextul îl găsești în fișele despre ${tema('statul-modern', 'statul român modern')}, ${tema('romania-postbelica', 'România postbelică')} și ${tema('diplomatie-conflict', 'diplomație și conflict')}.</p>

<h2>2. Folosește distanța dintre ani</h2>
<ul>
<li>Overchelăuți (1459) și Hârlău (1499): exact 40 de ani, amândouă cu Polonia, amândouă sub Ștefan cel Mare.</li>
<li>Constituția lui Carol al II-lea (1938) și prima constituție comunistă (1948): exact 10 ani.</li>
<li>Roesler (1871) și răspunsul lui Xenopol (1884): 13 ani.</li>
</ul>
<p>Dacă uiți un an, îl refaci din celălalt.</p>

<h2>3. Fă cartonașe în ambele sensuri</h2>
<p>Pe o față scrii anul, pe cealaltă faptul și o urmare. De exemplu: „1711” și „Tratatul de la Luțk; după înfrângerea lui Cantemir încep domniile fanariote în Moldova”. Apoi le întorci. La examen pornești uneori de la an, alteori de la nume, deci trebuie să meargă în ambele direcții.</p>
<p>Nu face cartonașe pentru tot. Fă-le doar pentru ce ai greșit când ai scris din memorie.</p>

<h2>4. La personalități, învață trei lucruri</h2>
<p>Pentru fiecare nume reține: cine este, ce a făcut și la ce temă îl folosești.</p>
${tabel(['Cine', 'Ce a făcut', 'Unde îl folosești'], [
      ['Basarab I', 'a învins la Posada, în 1330', tema('autonomii-institutii', 'autonomii și instituții')],
      ['Constantin Mavrocordat', 'a desființat șerbia, în 1746 și 1749', tema('autonomii-institutii', 'autonomii și instituții')],
      ['Mihail Kogălniceanu', 'a scris „Dorințele partidei naționale” (1848); a vorbit în Parlament la proclamarea independenței (1877)', tema('statul-modern', 'statul român modern')],
      ['Nicolae Titulescu', 'a fost președinte al Adunării Generale a Societății Națiunilor, în 1930 și 1931', tema('concertul-european', 'concertul european')],
      ['Petru Groza', 'a condus guvernul format la 6 martie 1945', tema('romania-postbelica', 'România postbelică')],
      ['Doina Cornea', 'a criticat regimul comunist prin scrisori deschise', tema('romania-postbelica', 'România postbelică')],
    ])}
<p>Dimitrie Cantemir merită un cartonaș separat, pentru că apare la două teme: ca autor al „Hronicului vechimei a romano-moldo-vlahilor” (${tema('romanitatea', 'romanitatea')}) și ca domn care s-a aliat cu Petru cel Mare (${tema('diplomatie-conflict', 'diplomație și conflict')}).</p>

<h2>5. Pune față în față numele care seamănă</h2>
${tabel(['Numele', 'Cum le deosebești'], [
      ['Carol I și Carol al II-lea', 'Primul vine în 1866 și este rege din 1881. Al doilea dă Constituția din 1938 și abdică în 1940.'],
      ['Constantin, Șerban și Ștefan Cantacuzino', 'Constantin este stolnicul care a scris „Istoria Țării Rumânești”. Șerban este domnul din timpul asediului Vienei (1683). Ștefan este ultimul domn dinaintea fanarioților în Țara Românească.'],
      ['Ion I. C. Brătianu și Gheorghe I. Brătianu', 'Primul este politicianul liberal, legat de Constituția din 1923. Al doilea este istoricul care a scris „O enigmă și un miracol istoric: poporul român”.'],
      ['Constantin Brâncoveanu și Constantin Mavrocordat', 'Primul domnește în Țara Românească până în 1714, când este executat. Al doilea este domn fanariot, cu mai multe domnii în ambele țări, începând din 1730.'],
    ])}

<h2>6. Repetă la distanță, din memorie</h2>
<p>Recititul dă impresia că știi. Testul adevărat este foaia goală. Un program simplu, pentru o temă învățată luni:</p>
<ol>
<li><strong>Marți:</strong> scrii cronologia din memorie și corectezi.</li>
<li><strong>Joi:</strong> repeți doar ce ai greșit marți.</li>
<li><strong>Lunea următoare:</strong> scrii iar toată cronologia.</li>
<li><strong>Peste încă două săptămâni:</strong> o mai scrii o dată.</li>
</ol>
<p>Ce ai știut de fiecare dată iese din teanc. Ce ai greșit de două ori rămâne pentru ziua următoare.</p>

<h2>Dacă uiți un an la examen</h2>
<p>Nu inventa unul. Dacă cerința nu cere anul exact, scrie perioada de care ești sigur, de exemplu „în a doua jumătate a secolului al XV-lea”, sau așază faptul față de altul: „după Congresul de la Paris”. Apoi mergi mai departe.</p>
<p>Lista de repere, temă cu temă, este în <a href="../cronologie-pe-teme/index.html">cronologia pentru BAC</a>.</p>`,
  },
  {
    id: 'relatia-cauza-efect', data: '2026-12-28', card: 'Cum formulezi relația cauză-efect',
    titlu: 'Relația cauză-efect la BAC istorie: cum o găsești și cum o scrii',
    title: 'Relația cauză-efect la BAC istorie, cu exemple | BOBO',
    desc: 'Cum găsești și cum scrii relația cauză-efect la BAC istorie: test în trei întrebări, model rezolvat pe sursă, greșeli tipice și câte un exemplu pe temă.',
    lead: 'O cauză nu este doar ceva ce s-a întâmplat înainte. Este motivul pentru care s-a întâmplat ce a urmat. De aici vin cele mai multe greșeli.',
    corp: `<h2>Testul în trei întrebări</h2>
<ol>
<li><strong>Ce a fost întâi?</strong> Cauza vine înaintea efectului.</li>
<li><strong>Merge cu „pentru că”?</strong> Citește: „[efectul], pentru că [cauza]”. Dacă sună fals, ai doar două fapte apropiate în timp.</li>
<li><strong>Sunt două informații diferite?</strong> Dacă spui același lucru de două ori, nu ai o relație.</li>
</ol>

<h2>Când o iei din sursă</h2>
<p>Caută întâi cuvintele de legătură. Unele anunță cauza: „pentru că”, „deoarece”, „fiindcă”, „din cauza”. Altele anunță efectul: „de aceea”, „astfel”, „prin urmare”, „în consecință”. Dacă lipsesc, folosește testul de mai sus.</p>
<p>Un exercițiu, cu un text scris de noi:</p>
<div class="bac-source">La 30 august 1940, prin Dictatul de la Viena, România a cedat Ungariei nord-vestul Transilvaniei. Pierderile teritoriale din acea vară au slăbit poziția regelui. De aceea, la 6 septembrie 1940, Carol al II-lea a abdicat. O zi mai târziu, prin Tratatul de la Craiova, Cadrilaterul a revenit Bulgariei.<small>Text creat de noi pentru exercițiu. Nu este un document istoric.</small></div>
<p><strong>Răspuns bun:</strong></p>
<ul>
<li><strong>Cauza:</strong> „Pierderile teritoriale din acea vară au slăbit poziția regelui.”</li>
<li><strong>Efectul:</strong> „la 6 septembrie 1940, Carol al II-lea a abdicat”.</li>
</ul>
<p><strong>Răspuns greșit:</strong> „Cauza: Carol al II-lea a abdicat. Efectul: Cadrilaterul a revenit Bulgariei.” Faptele sunt în ordine, dar textul nu spune că al doilea vine din primul.</p>
<p>Scrie cuvintele „cauza” și „efectul” în răspuns. Cine corectează nu trebuie să ghicească. Ia amândouă informațiile din sursa indicată, chiar dacă știi tu altele.</p>

<h2>Când o scrii din ce ai învățat</h2>
<p>La prezentarea unui fapt istoric și la eseu, relația o construiești tu. Formula de pornire:</p>
<p><strong>„Pentru că</strong> [cauza, cu un detaliu], [efectul, cu an sau nume]<strong>.”</strong></p>
<p>Slab: „Cuza a fost ales domn. Era 1859.” Sunt două informații, dar nu sunt legate.</p>
<p>Bun: „Pentru că prin Convenția de la Paris din 1858 Principatele păstrau doi domni, dar nu era interzis expres ca același om să fie ales în amândouă, adunările l-au ales pe Alexandru Ioan Cuza și în Moldova, și în Țara Românească.”</p>

<h2>Câte un exemplu pe temă</h2>
${tabel(['Tema', 'Cauza', 'Efectul'], [
      [tema('romanitatea', 'Romanitatea'), 'Robert Roesler susține, în 1871, că românii s-au format la sud de Dunăre.', 'A. D. Xenopol îl combate în „Teoria lui Roesler” (1884).'],
      [tema('autonomii-institutii', 'Autonomii și instituții'), 'Basarab I îl învinge la Posada, în 1330, pe regele Ungariei.', 'Țara Românească își consfințește independența.'],
      [tema('diplomatie-conflict', 'Diplomație și conflict'), 'Dimitrie Cantemir se aliază cu Rusia, iar otomanii câștigă războiul din 1711.', 'Poarta trece la domni fanarioți în Moldova.'],
      [tema('statul-modern', 'Statul modern'), 'Convenția de la Paris nu interzice expres alegerea aceluiași domn.', 'Cuza este ales în ambele Principate, în ianuarie 1859.'],
      [tema('constitutii', 'Constituțiile'), 'După Marea Unire, statul are nevoie de o nouă lege fundamentală.', 'Este adoptată Constituția din 1923.'],
      [tema('concertul-european', 'Concertul european'), 'Carol I se teme de Rusia.', 'România se aliază în secret cu Austro-Ungaria și Germania, în 1883.'],
      [tema('democratie-totalitarism', 'Democrație și totalitarism'), 'Legionarii se ridică împotriva lui Ion Antonescu, în ianuarie 1941.', 'Statul național-legionar ia sfârșit.'],
      [tema('romania-postbelica', 'România postbelică'), 'URSS face presiuni asupra regelui Mihai I.', 'La 6 martie 1945 se formează guvernul Petru Groza.'],
      [tema('razboiul-rece', 'Războiul rece'), 'SUA critică încălcarea drepturilor omului.', 'În 1988, regimul Ceaușescu renunță la clauza națiunii celei mai favorizate.'],
    ])}
<p>Acoperă coloana cu efectele și încearcă să le spui. Apoi fă invers: pornește de la efect și caută cauza.</p>

<h2>Trei greșeli tipice</h2>
<ul>
<li><strong>„După” luat drept „din cauză că”.</strong> „De Gaulle a venit în România în 1968, deci Nixon a venit în 1969.” Prima vizită nu a produs-o pe a doua.</li>
<li><strong>Relația întoarsă.</strong> „Pentru că s-a încheiat pacea de la Hârlău (1499), Ștefan cel Mare a luptat în Codrii Cosminului (1497).” Întâi a fost lupta, apoi pacea.</li>
<li><strong>Aceeași idee de două ori.</strong> „Pentru că regele Mihai a abdicat, nu a mai fost rege.” Nu spune nimic nou. Mai bine: „Pentru că regele Mihai I a fost silit să abdice, la 30 decembrie 1947 a fost proclamată Republica Populară Română.”</li>
</ul>

<h2>Nu o confunda cu argumentul</h2>
<p>Argumentul folosește și el „deoarece”, dar apără o părere și se încheie cu „așadar”. Relația cauză-efect doar leagă două fapte. Pentru argument, vezi <a href="../cum-scrii-eseul/index.html">ghidul despre eseu</a>, iar pentru celelalte cerințe, <a href="../intrebari-pe-surse/index.html">cerințele pe surse</a>.</p>

<h2>Exersează în zece minute</h2>
<ol>
<li>Deschide o <a href="../../teme/index.html">fișă gratuită</a> și alege patru repere din cronologie.</li>
<li>Pentru fiecare, scrie o propoziție care începe cu „Pentru că”.</li>
<li>Trece-le prin cele trei întrebări de la început.</li>
<li>Rescrie-le pe cele care nu trec.</li>
</ol>`,
  },
].map((g) => ({ nota: OFICIAL, ...g }));
