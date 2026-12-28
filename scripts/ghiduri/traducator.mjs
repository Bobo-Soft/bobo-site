// Ghidurile BOBO Traducător. Se publică prin scripts/genereaza-ghiduri.mjs.
// Sursele legale: bobo-traducator/docs/surse/LEGISLATIE.md (texte citite la 23.12.2026, din surse secundare).
const tabel = (cap, randuri) => `<div class="table-wrap"><table><thead><tr>${cap.map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>${randuri.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

export default [
  {
    id: 'formula-certificare-traducere', data: '2026-12-25', img: 'traducator/img/certificare.jpg',
    titlu: 'Formula de certificare a traducerii: ce scrii și ce verifici înainte să semnezi', scurt: 'Formula de certificare a traducerii: model',
    desc: 'Formula de certificare a traducerii după art. 320 din Regulamentul Legii 36/1995: datele de completat, un exemplu și ce verifici înainte să semnezi.',
    lead: 'Formula are un text fix. Nu o scurtezi, nu o reformulezi și nu lași locuri goale. Iată ce date îți trebuie și de unde le iei.',
    corp: `<h2>Pe scurt</h2>
<ul>
<li>Textul formulei este în art. 320 din Regulamentul de aplicare a Legii notarilor publici nr. 36/1995.</li>
<li>Formula <strong>nu se modifică</strong> și se completează toată.</li>
<li>Când traduci din română într-o limbă străină sau dintr-o limbă străină în alta, formula se scrie și în limba în care traduci (Legea 36/1995, art. 153 alin. 2).</li>
<li>Înainte de formulă ai nevoie de două acte: cererea scrisă a clientului și documentul de plată.</li>
</ul>
<h2>Ce date îți trebuie</h2>
${tabel(['Ce completezi', 'De unde iei'], [
      ['Numele tău, limbile, numărul și data autorizației', 'din autorizația de la Ministerul Justiției, scrise la fel'],
      ['Limba din care și limba în care ai tradus', 'din comandă'],
      ['Titlul actului și cine l-a emis', 'de pe act, nu din ce ți-a spus clientul la telefon'],
      ['Numărul de pagini ale actului', 'le numeri pe actul prezentat'],
      ['Dacă actul ți-a fost prezentat în întregime sau în extras', 'din ce ai văzut tu'],
      ['Numărul de pagini ale traducerii', 'din traducerea finală, după ultima corectură'],
      ['Numărul și data cererii scrise', 'din evidența ta de cereri'],
      ['Onorariul, felul, numărul și data documentului de plată', 'de pe chitanță, bon fiscal sau ordin de plată'],
    ])}
<h2>Un exemplu completat</h2>
<p>Numele și numerele sunt inventate. Așa arată formula scoasă din programul nostru pentru o diplomă de două pagini, tradusă în engleză:</p>
<blockquote>
<p>Subsemnatul, Andrei Popescu, interpret și traducător autorizat pentru limbile străine engleză, franceză, în temeiul Autorizației nr. 10001 din data de 20.03.2015, eliberată de Ministerul Justiției din România, certific exactitatea traducerii efectuate din limba română în limba engleză, că textul prezentat a fost tradus complet, fără omisiuni, și că, prin traducere, înscrisului nu i-au fost denaturate conținutul și sensul.</p>
<p>Înscrisul a cărui traducere se solicită în întregime are, în integralitatea sa, un număr de 2 pagini, poartă titlul/denumirea de Diplomă de licență, a fost emis de Universitatea din Exemplu și mi-a fost prezentat mie în întregime.</p>
<p>Traducerea înscrisului prezentat are un număr de 2 pagini și a fost efectuată potrivit cererii scrise înregistrate cu nr. 1/22.12.2026, păstrate în arhiva subsemnatului.</p>
<p>S-a încasat onorariul de 76 lei, cu chitanță nr. CH-0002/23.12.2026.</p>
</blockquote>
<p>La sfârșit vin semnătura și ștampila ta. Pentru că actul se traduce în engleză, sub textul românesc urmează și varianta engleză. Traducerea formulei în altă limbă nu este dată de lege: o citești și o corectezi, fiindcă tu o semnezi.</p>
<p class="notice">Înainte să folosești exemplul, compară-l cu textul în vigoare al art. 320. Regulamentul se poate schimba.</p>
<h2>Cinci verificări înainte de semnătură</h2>
<ol>
<li><strong>Ordinea actelor.</strong> Întâi înregistrezi cererea și încasarea, apoi scrii formula. Altfel nu ai ce numere să treci.</li>
<li><strong>Numele și titlul actului.</strong> Compară-le literă cu literă cu actul, inclusiv diacriticele.</li>
<li><strong>Paginile.</strong> Numără din nou după ultima corectură. O frază adăugată poate muta traducerea pe încă o pagină.</li>
<li><strong>Ce ți s-a arătat.</strong> Regulamentul (art. 319) face deosebirea între original, copie legalizată și copie certificată. Notează care a fost.</li>
<li><strong>Legarea actelor.</strong> Același articol cere copia actului anexată la traducere și ștampila pusă peste îmbinări. Verifică foile după ce le-ai prins.</li>
</ol>
<h2>Certificată sau legalizată?</h2>
<p>Certificarea o faci tu, traducătorul: răspunzi pentru exactitatea traducerii. La legalizare, notarul public confirmă semnătura ta. O poate face după specimenul de semnătură pe care l-ai depus la biroul lui. Dacă nu ai specimen acolo, întreabă notarul: de regulă mergi și semnezi în fața lui (art. 322 din Regulament).</p>
<p>Întreabă clientul unde depune actul. Instituția care îl primește îi spune dacă ajunge traducerea certificată sau îi trebuie și legalizare ori apostilă. Dacă notarul are cerințe de formă, întreabă-l înainte să tipărești.</p>
<h2>Cum te ajută BOBO Traducător</h2>
<p><a href="../../index.html">BOBO Traducător</a> ia datele din lucrare, din cerere și din încasare și le pune în formulă. Dacă lipsește ceva, îți spune ce și nu te lasă să tipărești formula cu goluri. La sfârșit trece traducerea în registru. Are texte de lucru pentru formulă în engleză, franceză, germană, italiană și spaniolă, pe care le verifici tu.</p>
<p>Vezi și <a href="../numarare-pagini-traducere/index.html">cum se numără paginile unei traduceri</a>.</p>`,
    surse: [['Regulamentul de aplicare a Legii nr. 36/1995 (Ordinul ministrului justiției nr. 2333/C/2013), art. 320, pe Portalul Legislativ', 'https://legislatie.just.ro/Public/DetaliiDocument/150367'], ['Același Regulament, art. 319', 'https://legislatie.just.ro/Public/DetaliiDocument/150367'], ['Legea notarilor publici nr. 36/1995, art. 153, pe Portalul Legislativ', 'https://legislatie.just.ro/Public/DetaliiDocument/5944']],
    citit: 'Textele au fost citite la 27 decembrie 2026 pe Portalul Legislativ, sursa oficială. Ghidul este informativ, nu consultanță juridică.',
  },
  {
    id: 'numarare-pagini-traducere', data: '2026-12-25', img: 'traducator/img/numara.jpg',
    titlu: 'Cum se numără paginile unei traduceri: caractere, spații și rotunjire', scurt: 'Câte caractere are o pagină de traducere',
    desc: 'Cum calculezi paginile unei traduceri: 2.000 sau 1.800 de caractere, cu sau fără spații, text sursă sau tradus, rotunjire, minimum, exemple de calcul.',
    lead: 'Același act poate avea 5 pagini într-un birou și 7 în altul. Nu greșește nimeni: folosesc altă regulă. Important este să o spui înainte.',
    corp: `<h2>Pe scurt</h2>
<ul>
<li>Pagina de traducere este o unitate de calcul, nu foaia de hârtie.</li>
<li>O regulă folosită des este <strong>2.000 de caractere cu spații</strong>. Se folosește și pagina de 1.800 de caractere.</li>
<li>Este obiceiul pieței, nu o cifră pe care am găsit-o într-o lege. Contează ce ai convenit cu clientul.</li>
<li>Formula: <strong>numărul de caractere împărțit la caracterele unei pagini</strong>.</li>
</ul>
<h2>Un exemplu, patru rezultate</h2>
<p>Un act are 11.620 de caractere cu spații și 9.940 fără spații.</p>
${tabel(['Regula', 'Calculul', 'Pagini'], [
      ['2.000 de caractere cu spații', '11.620 : 2.000', '5,81'],
      ['2.000 de caractere fără spații', '9.940 : 2.000', '4,97'],
      ['1.800 de caractere cu spații', '11.620 : 1.800', '6,46'],
      ['1.800 de caractere fără spații', '9.940 : 1.800', '5,52'],
    ])}
<p>Între prima și a treia regulă este o diferență de peste o jumătate de pagină, la același text. De aceea, două oferte se compară numai după ce știi ce înseamnă „pagina” la fiecare.</p>
<h2>Ce trebuie să stabilești înainte</h2>
<ol>
<li><strong>Câte caractere are pagina</strong> și dacă numeri și spațiile.</li>
<li><strong>Ce text numeri:</strong> originalul sau traducerea. După original, clientul știe prețul de la început. După traducere, prețul final se află la sfârșit, fiindcă lungimea textului se schimbă de la o limbă la alta.</li>
<li><strong>Cum rotunjești:</strong> la sutimi, la jumătate de pagină sau la pagină întreagă. 5,81 poate deveni 6.</li>
<li><strong>Care este minimul.</strong> Un certificat scurt cere și el verificare, tipărire și ștampilă. Multe oferte pornesc de la o pagină.</li>
<li><strong>Ce se plătește separat:</strong> urgență, legalizare, apostilă, curier.</li>
</ol>
<p>Un rând clar în ofertă: „O pagină înseamnă 2.000 de caractere cu spații, numărate în textul tradus. Se rotunjește la sutimi, minimum o pagină.”</p>
<h2>Cum afli numărul de caractere</h2>
<ul>
<li><strong>Word:</strong> dai clic pe numărul de cuvinte din bara de jos. Se deschide o fereastră cu numărul de caractere, cu și fără spații. Uită-te acolo și dacă sunt incluse casetele de text și notele de subsol.</li>
<li><strong>PDF cu text:</strong> poți selecta textul și îl poți copia într-un document. Antetele și subsolurile de pagină vin și ele la numărat.</li>
<li><strong>Act scanat sau poză:</strong> nu are text de numărat. Estimezi după numărul de rânduri, spui clientului că este o estimare, apoi numeri traducerea gata făcută.</li>
</ul>
<p>Două programe pot da numere puțin diferite, după cum socotesc notele, casetele și antetele. Alege unul și folosește-l la toate ofertele.</p>
<h2>Estimare rapidă pentru un act scanat</h2>
<p>Numeri caracterele de pe trei rânduri obișnuite, faci media și înmulțești cu numărul de rânduri. De exemplu, 80 de caractere pe rând și 45 de rânduri înseamnă 3.600 de caractere. La 2.000 pe pagină, ies 1,8 pagini. Textul din ștampile, tabele și mențiuni se adaugă separat.</p>
<h2>La instanțe pagina este alta</h2>
<p>Când lucrezi pentru o instanță, un parchet sau poliție, pagina din ordinul de tarife este o pagină A4 formatată într-un anumit fel, nu 2.000 de caractere. Vezi <a href="../tarif-traducator-autorizat-instante/index.html">cum se calculează tariful pentru instanțe</a>.</p>
<h2>Cum te ajută BOBO Traducător</h2>
<p>În <a href="../../index.html">BOBO Traducător</a> tragi fișierele peste program și vezi caracterele cu și fără spații, cuvintele, cuvintele repetate și paginile, după regula biroului tău. Citește .docx, PDF cu text, .xlsx, .pptx, .odt, .rtf, .txt, .srt și pagini web. Notele de subsol și casetele de text intră la numărat. Numărarea se face pe calculatorul tău, fără să încarci actul pe un site. Actele scanate nu le poate număra și îți spune asta.</p>`,
    citit: 'Regulile de 2.000 și de 1.800 de caractere sunt convenții comerciale. Nu am găsit un act normativ care să le impună pentru lucrările cu clienți privați. Exemplele sunt calcule făcute de noi.',
  },
  {
    id: 'tarif-traducator-autorizat-instante', data: '2026-12-25', img: 'traducator/img/instante.jpg',
    titlu: 'Tarif traducător autorizat la instanțe, parchete și poliție: cum se calculează', scurt: 'Tarif traducător autorizat pentru instanțe',
    desc: 'Plata traducătorului autorizat la instanțe: tarifele din Ordinul 2907/C/2340/2020, de ce trebuie confirmate înainte, majorări și exemple de calcul.',
    lead: 'Când te cheamă o instanță, un parchet sau poliția, nu se aplică tariful biroului tău. Se aplică un ordin comun al ministrului justiției și al ministrului finanțelor.',
    corp: `<p class="notice"><b>Cifrele de mai jos sunt din 2020 și nu am putut confirma că mai sunt în vigoare.</b> Legea 178/1997 prevede indexare anuală. Ministerul Justiției a pus în dezbatere un proiect cu 32,88 lei pe oră și 47,68 lei pe pagină, de la 1 ianuarie 2022. Nu am găsit nici dovada că a fost adoptat, niciun ordin mai nou, iar pe Portalul Legislativ textul din 2020 apare cu aceleași cifre. Înainte să ceri plata, întreabă grefa sau autoritatea care te-a chemat ce tarif aplică.</p>
<h2>Pe scurt: tarifele din ordinul din 2020</h2>
${tabel(['Ce faci', 'Tariful din 2020, fără TVA', 'Cum se socotește'], [
      ['Interpretare', '30,91 lei pe oră', 'cel puțin o oră, apoi din jumătate în jumătate de oră'],
      ['Traducere scrisă', '44,82 lei pe pagină', 'pagină A4, cu Arial 12, la un rând, margini de 2,5 cm'],
    ])}
<p>Ordinul nr. 2907/C/2340/2020 a intrat în vigoare la 1 ianuarie 2021.</p>
<h2>Majorările</h2>
${tabel(['Situația', 'Interpretare', 'Traducere'], [
      ['Limbă orientală sau rar folosită', '+50%', '+50%'],
      ['Interpretare simultană, cu căști', '+100%', 'nu se aplică'],
      ['Traducere în regim de urgență, în 24-48 de ore', 'nu se aplică', '+50%'],
      ['Repaus săptămânal, sărbătoare legală, altă zi nelucrătoare sau între orele 22 și 6', '+100%', '+100%'],
    ])}
<p>Majorările sunt din Legea 178/1997, art. 7. La limbile orientale sau rar folosite, legea vorbește despre „traduceri”. Noi am socotit majorarea și la interpretare, dar confirm-o cu autoritatea.</p>
<p>Legea nu spune limpede nici cum se combină două majorări. În exemplele de mai jos, fiecare se socotește la tariful de bază și apoi se adună. Este alegerea noastră, iar autoritatea poate socoti altfel.</p>
<h2>Exemple de calcul</h2>
<p>Exemplele arată metoda, cu tarifele din 2020. Dacă tariful s-a schimbat, pui cifra nouă în locul lor.</p>
<ul>
<li><strong>O oră și jumătate de interpretare:</strong> 1,5 × 30,91 = 46,37 lei.</li>
<li><strong>Aceeași interpretare, limbă rar folosită:</strong> 1,5 × 30,91 × 1,5 = 69,55 lei.</li>
<li><strong>Patru pagini traduse:</strong> 4 × 44,82 = 179,28 lei.</li>
<li><strong>Patru pagini, în regim de urgență:</strong> 179,28 + 50% = 268,92 lei.</li>
<li><strong>Patru pagini, urgență și zi nelucrătoare:</strong> 179,28 + 89,64 + 179,28 = 448,20 lei.</li>
</ul>
<p>Sumele sunt fără TVA și fără cheltuieli de transport, cazare sau masă.</p>
<h2>Pagina din ordin nu este pagina ta obișnuită</h2>
<p>La clienții privați mulți numără 2.000 de caractere cu spații. Aici contează pagina A4 formatată ca în tabelul de sus. Pune documentul în formatul acesta înainte să numeri paginile, altfel ceri prea mult sau prea puțin. Pentru clienții privați, vezi <a href="../numarare-pagini-traducere/index.html">cum se numără paginile unei traduceri</a>.</p>
<h2>Ce notezi în ziua în care ești chemat</h2>
<ol>
<li>Autoritatea, numărul dosarului, numărul și data solicitării.</li>
<li>Ora la care ai fost chemat, ora la care ai început și ora la care ai terminat.</li>
<li>Limba și ce ai făcut: interpretare, traducere sau amândouă.</li>
<li>Ce majorare crezi că se aplică și de ce.</li>
<li>Cheltuielile de transport, cazare și masă, cu documentele lor.</li>
</ol>
<p>Apoi faci nota de onorariu, cu tariful de bază, majorările și totalul pe rânduri separate. Dacă rândurile se văd, cine verifică poate urmări calculul. Suma finală o stabilește autoritatea, prin ordonanță sau încheiere.</p>
<h2>Nu lăsa solicitarea fără răspuns</h2>
<p>Legea 178/1997 prevede că autorizația încetează pentru refuzuri repetate și nejustificate. Procedura publicată de Ministerul Justiției vorbește despre două refuzuri nejustificate în termen de un an. Dacă nu poți merge, răspunde în scris, spune motivul și păstrează dovada.</p>
<h2>Cum te ajută BOBO Traducător</h2>
<p>În <a href="../../index.html">BOBO Traducător</a> scrii orele sau paginile, bifezi majorările și tipărești nota de onorariu. Programul pornește cu tarifele din ordinul din 2020. Dacă autoritatea aplică altele, le modifici în Setări. Solicitările le treci într-un registru, iar cele fără răspuns apar pe prima pagină a programului.</p>`,
    surse: [['Ordinul ministrului justiției și al ministrului finanțelor publice nr. 2907/C/2340/2020', 'https://legislatie.just.ro/Public/DetaliiDocument/229263'], ['Legea nr. 178/1997 pentru autorizarea și plata interpreților și traducătorilor, art. 7', 'https://notari.pro/legea-178-1997/art-7'], ['Ministerul Justiției: procedura autorizării interpreților și traducătorilor (refuzurile nejustificate)', 'https://just.ro/procedura-autorizarii-interpretilor-si-traducatorilor'], ['Universul Juridic: proiectul de ordin cu 32,88 lei pe oră și 47,68 lei pe pagină', 'https://www.universuljuridic.ro/ministerul-justitiei-proiect-ordin-pentru-modificarea-ordinului-comun-nr-2907-c-2340-2020-privind-stabilirea-tarifelor-pentru-plata-interpretilor-si-traducatorilor-autorizati/']],
    citit: 'Ordinul l-am citit la 25 decembrie 2026 pe Portalul Legislativ al Ministerului Justiției. Legea 178/1997 am citit-o la 23 decembrie 2026, dintr-o sursă secundară. Despre indexarea anuală, proiectul de majorare și regula celor două refuzuri am citit numai extrase din rezultatele căutării, la 24 decembrie 2026. Ghidul este informativ, nu consultanță juridică sau fiscală.',
  },
  {
    id: 'traducere-autorizata-legalizata-apostila', data: '2026-12-28', img: 'traducator/img/lucrare.jpg',
    titlu: 'Traducere autorizată, legalizată sau cu apostilă: care este diferența și cine o face', scurt: 'Traducere autorizată, legalizată, apostilă',
    desc: 'Ce confirmă traducătorul, ce confirmă notarul și ce confirmă apostila, cine aplică apostila în România și ce întrebi clientul înainte să începi traducerea.',
    lead: 'Clientul cere „o traducere legalizată cu apostilă”, dar nu știe mereu ce i-a cerut instituția. Sunt trei confirmări diferite, date de oameni diferiți. Iată ce spune fiecare.',
    corp: `<h2>Pe scurt</h2>
${tabel(['Ce este', 'Cine o face', 'Ce confirmă'], [
      ['Traducerea autorizată (certificată)', 'traducătorul autorizat', 'că traducerea este exactă și completă'],
      ['Legalizarea', 'notarul public', 'semnătura traducătorului, nu calitatea traducerii'],
      ['Apostila', 'tribunalul, camera notarilor publici sau prefectura', 'semnătura de pe un act oficial, calitatea celui care a semnat și, după caz, sigiliul sau ștampila'],
    ])}
<p>Nu sunt trei trepte prin care trece orice act. Sunt situații în care ajunge prima. Hotărăște instituția care primește actul.</p>
<h2>1. Traducerea autorizată</h2>
<p>Traducătorul autorizat de Ministerul Justiției traduce actul, apoi semnează formula de certificare. Formula are un text fix. Vezi <a href="../formula-certificare-traducere/index.html">formula de certificare a traducerii</a>, cu exemplu și verificări.</p>
<h2>2. Legalizarea</h2>
<p>Legea notarilor publici spune că notarul legalizează semnătura traducătorului care a semnat formula. O poate face și după specimenul de semnătură depus la biroul lui.</p>
<p>Două lucruri de spus clientului:</p>
<ul>
<li>Notarul nu recitește traducerea ca să o corecteze. Pentru conținut răspunde traducătorul.</li>
<li>La o traducere din română într-o limbă străină, sau dintr-o limbă străină în alta, certificarea și legalizarea se fac și în limba în care se traduce.</li>
</ul>
<h2>3. Apostila</h2>
<p>Apostila vine din Convenția de la Haga din 5 octombrie 1961. Se folosește între statele care fac parte din convenție. Înlocuiește supralegalizarea, adică drumul pe la consulat sau ambasadă.</p>
<p>Se pune pe act sau pe o prelungire a lui. Potrivit convenției, o eliberează autoritatea din statul din care vine actul. Un act emis în altă țară nu primește deci apostila în România.</p>
<p>Pentru actele românești, art. 2 din OG 66/1999 împarte competența așa:</p>
${tabel(['Felul actului', 'Cine aplică apostila'], [
      ['acte care vin de la o instanță, un parchet, un grefier sau un executor judecătoresc', 'tribunalul'],
      ['declarații oficiale puse pe un act sub semnătură privată (art. 1 lit. d din convenție), altele decât cele făcute de notar', 'tribunalul'],
      ['acte administrative', 'prefectura'],
      ['acte notariale, inclusiv legalizarea de către notar a semnăturii traducătorului', 'camera notarilor publici în raza căreia lucrează notarul'],
    ])}
<p><strong>Pentru traducerea legalizată mergi deci la camera notarilor, nu la tribunal:</strong> apostila confirmă semnătura și sigiliul notarului, nu pe ale tale. Un act străin nu primește apostila în România, dar legalizarea făcută de un notar român pe traducerea lui este un act notarial românesc.</p>
<p>Convenția nu se aplică actelor întocmite de diplomați sau consuli și nici actelor administrative legate direct de o operațiune comercială sau vamală.</p>
<p class="notice">Încadrarea unui act nu este mereu evidentă din titlul lui. Înainte să trimiți clientul la drum, sună la autoritatea care crezi că aplică apostila și întreabă ce acte primește și în ce formă. Întreabă anume la diplome, care pot avea nevoie de o viză înainte, și la traducerea unui înscris sub semnătură privată, cum este un contract.</p>
<h2>Când nu este nevoie de apostilă</h2>
<p>Chiar convenția spune că apostila nu poate fi cerută dacă legea statului care primește actul sau o înțelegere între state o înlătură ori o simplifică. De aceea răspunsul „pentru străinătate trebuie mereu apostilă” este greșit. Între statele Uniunii Europene există reguli speciale pentru actele de stare civilă și pentru cazier (Regulamentul (UE) 2016/1191), pe care nu le explicăm aici. Întreabă instituția înainte să plătești o apostilă.</p>
<p>Invers, pentru o țară din afara convenției, apostila nu ajută. La actele notariale, legea descrie alt drum: camera notarilor, apoi Ministerul Afacerilor Externe, apoi misiunea diplomatică sau consulatul țării respective.</p>
<h2>Actul sau traducerea?</h2>
<p>Este întrebarea care strică cele mai multe termene. Apostila poate fi cerută pe actul original, pe traducerea legalizată sau pe amândouă. Contează și ordinea: dacă apostila se pune pe original înainte de traducere, instituția poate cere să fie tradusă și ea. Dacă ai tradus deja, refaci formula și numărul de pagini.</p>
<h2>Cinci întrebări înainte să începi</h2>
<ol>
<li>În ce țară și la ce instituție depui actul?</li>
<li>Ai cerința în scris? Trimite-mi mesajul sau pagina lor.</li>
<li>Cer apostilă? Pe original, pe traducere sau pe amândouă?</li>
<li>Acceptă o traducere făcută în România sau vor un traducător de la ei?</li>
<li>Ai originalul? În cât timp trebuie să ajungă dosarul acolo?</li>
</ol>
<p>Un mesaj pe care îl poți trimite clientului: „Înainte să încep, întrebați instituția dacă ajunge traducerea certificată sau cere legalizare la notar și apostilă. Dacă cere apostilă, întrebați pe ce act. Trimiteți-mi, vă rog, răspunsul lor în scris.”</p>
<h2>Cum te ajută BOBO Traducător</h2>
<p>În <a href="../../index.html">BOBO Traducător</a> adaugi legalizarea, apostila și curierul drept costuri separate în comandă, iar la fiecare act vezi pașii: tradus, verificat, certificat, legalizat. Ții și lista notarilor la care ai depus specimenul. Programul nu depune acte la notar și nu obține apostila în locul tău.</p>
<p>Următorul pas: <a href="../oferta-traducere-pret-termen/index.html">cum faci oferta și cum calculezi termenul</a>.</p>`,
    surse: [['OG nr. 66/1999 și Convenția de la Haga din 5 octombrie 1961, art. 1-5', 'https://legeaz.net/text-integral/og-66-1999-conventie-haga-suprimare-supralegalizare'], ['Legea notarilor publici nr. 36/1995, republicată în 2013, art. 12, 138 și 152', 'https://legeaz.net/monitorul-oficial-72-2013/legea-36-1995-notarilor-publici-republicata']],
    citit: 'Am citit ambele texte la 28 decembrie 2026, pe legeaz.net, nu pe portalul oficial, care nu răspundea. OG 66/1999 apare acolo cu modificările până la Legea 202/2010, iar Legea 36/1995 în forma republicată în 2013. În forma actuală, articolul despre traduceri poartă numărul 153. Verifică textul în vigoare și confirmă competența la autoritatea care aplică apostila. Întrebările și sfaturile despre ordinea pașilor sunt ale noastre. Ghidul este informativ, nu consultanță juridică.',
  },
  {
    id: 'registru-traducator-autorizat', data: '2026-12-28', img: 'traducator/img/registre.jpg',
    titlu: 'Registrul traducătorului autorizat: ce coloane pui și cum îl ții fără goluri', scurt: 'Registrul traducătorului autorizat: model',
    desc: 'Model de registru pentru traducători autorizați: evidența cererilor și a traducerilor certificate, coloanele, un exemplu completat și cum îndrepți o greșeală.',
    lead: 'Formula de certificare îți cere numărul și data unei cereri scrise. Dacă nu ai o evidență, nu ai de unde să le iei. Iată un model simplu, pe hârtie sau în Excel.',
    corp: `<h2>Pe scurt</h2>
<ul>
<li><strong>Nu am găsit un model oficial</strong> de registru pentru traducerile certificate și nici un termen oficial de păstrare. Modelul de aici este propunerea noastră.</li>
<li>Formula de certificare trimite însă la o <strong>cerere scrisă, cu număr și dată, păstrată în arhiva ta</strong>. Deci evidența cererilor îți trebuie oricum.</li>
<li>Coloanele cele mai folositoare sunt datele pe care le scrii deja în formulă.</li>
</ul>
<h2>Evidența cererilor</h2>
<p>Cererea este foaia prin care clientul îți cere traducerea. O semnează el, tu îi dai număr. Pune în ea:</p>
<ul>
<li>numele clientului și un contact</li>
<li>actele de tradus, cu titlul lor și numărul de pagini</li>
<li>limba din care și limba în care traduci</li>
<li>dacă actul se traduce în întregime sau în extras</li>
<li>data și semnătura clientului</li>
</ul>
<p>În evidență scrii un rând pentru fiecare cerere:</p>
${tabel(['Nr.', 'Data', 'Clientul', 'Ce cere', 'Limbile', 'Observații'], [
      ['14', '11.01.2027', 'Ana Exemplu', 'diplomă și supliment', 'română – engleză', 'legalizare la notar'],
      ['15', '12.01.2027', 'Dan Model', 'certificat de naștere', 'germană – română', ''],
    ])}
<h2>Registrul traducerilor certificate</h2>
<p>Aici intră fiecare traducere pe care ai semnat-o. O cerere poate avea mai multe rânduri. În exemplul de mai jos, cu date inventate, cererea 14 are două acte:</p>
${tabel(['Nr.', 'Data', 'Actul și emitentul', 'Limbile', 'Pagini act / traducere', 'Cererea', 'Onorariul și plata'], [
      ['21', '13.01.2027', 'Diplomă, Universitatea Exemplu', 'română – engleză', '1 / 2', '14 / 11.01.2027', '80 lei, chitanța 31 / 13.01.2027'],
      ['22', '13.01.2027', 'Supliment la diplomă, Universitatea Exemplu', 'română – engleză', '6 / 7', '14 / 11.01.2027', '310 lei, chitanța 31 / 13.01.2027'],
      ['23', '14.01.2027', 'Certificat de naștere, Primăria Model', 'germană – română', '1 / 1', '15 / 12.01.2027', '60 lei, chitanța 32 / 14.01.2027'],
    ])}
<p>Dacă în birou certifică mai mulți traducători, adaugă o coloană cu numele celui care a semnat. Mai pot fi utile numele solicitantului, ce ți s-a prezentat (original, copie legalizată sau copie certificată) și notarul care a legalizat semnătura.</p>
<h2>Ordinea în care completezi</h2>
<ol>
<li>Clientul semnează cererea, iar tu îi dai număr.</li>
<li>Traduci, verifici și numeri paginile finale.</li>
<li>Încasezi și notezi documentul de plată.</li>
<li>Completezi formula cu numerele de mai sus și o semnezi.</li>
<li>Treci traducerea în registru, în aceeași zi.</li>
</ol>
<p>Dacă lași registrul pentru vineri, vei căuta chitanțe vineri. Durează mai puțin cu actul în față.</p>
<h2>Cum îndrepți o greșeală</h2>
<ul>
<li><strong>Pe hârtie:</strong> tai cu o linie, ca să se vadă ce era scris, scrii corect alături, pui data și semnătura.</li>
<li><strong>În Excel:</strong> nu șterge rândul. Scrii „anulat” și motivul, apoi faci un rând nou. Un număr lipsă ridică întrebări.</li>
<li><strong>Dacă schimbi formula</strong> după ce ai tipărit-o, verifică și rândul din registru. Cele două trebuie să spună același lucru.</li>
</ul>
<h2>Registrul pe hârtie, în Excel sau în program?</h2>
<p>Fiindcă nu am găsit o formă impusă, alege ce poți ține la zi. Dacă un notar sau o instanță îți cere o anumită formă, urmeaz-o pe aceea. La Excel ai grijă la două lucruri: o copie pe alt suport și parola fișierului, pentru că în el sunt numele clienților și actele lor.</p>
<h2>Și trei termene de trecut în calendar</h2>
<p>Legea 178/1997, art. 6<sup>1</sup>, în forma citită de noi, cere trei anunțuri:</p>
<ul>
<li>în 60 de zile de la autorizare, ceri luarea în evidență la tribunalul de la domiciliu</li>
<li>în 60 de zile de la schimbarea numelui, a domiciliului, a reședinței sau a telefonului, anunți ministerul și tribunalul</li>
<li>în 30 de zile de când afli, anunți ministerul dacă nu mai îndeplinești o condiție de autorizare</li>
</ul>
<p>Același articol spune că, până îndeplinești aceste obligații, nu poți desfășura activitatea reglementată de lege. Păstrează dovada trimiterii lângă autorizație.</p>
<h2>Cum te ajută BOBO Traducător</h2>
<p><a href="../../index.html">BOBO Traducător</a> are patru registre: traduceri certificate, cereri, solicitări ale autorităților, intrări și ieșiri. Primele două se completează din comenzi și lucrări, cu numere date în ordine. O greșeală se îndreaptă cu motiv, iar varianta veche rămâne în istoric. Le tipărești sau le scoți în Excel. Și aici coloanele sunt alese de noi, nu de o lege.</p>
<p>Vezi și <a href="../formula-certificare-traducere/index.html">formula de certificare a traducerii</a>.</p>`,
    surse: [['Regulamentul de aplicare a Legii nr. 36/1995 (Ordinul ministrului justiției nr. 2333/C/2013), art. 319 și 320', 'https://legislatie.just.ro/Public/DetaliiDocument/150367'], ['Legea nr. 178/1997, art. 6¹, pe legeaz.net', 'https://legeaz.net/text-integral/legea-178-1997-traducatori-autorizati']],
    citit: 'Regulamentul a fost citit la 27 decembrie 2026 pe Portalul Legislativ. Legea 178/1997 am citit-o la 28 decembrie 2026 pe legeaz.net, într-o formă cu modificările până în 2010, pentru că portalul oficial nu răspundea. Verifică textul în vigoare. Modelele de registru sunt propunerile noastre, iar datele din tabele sunt inventate. Ghidul este informativ, nu consultanță juridică.',
  },
  {
    id: 'oferta-traducere-pret-termen', data: '2026-12-28', img: 'traducator/img/lucrari.jpg',
    titlu: 'Oferta de traducere: cum calculezi prețul și termenul, cu model de text', scurt: 'Ofertă de traducere: preț, termen, model',
    desc: 'Cum faci o ofertă de traducere: calculul pe acte, costurile separate, termenul în zile lucrătoare, un exemplu lucrat și un text gata de trimis clientului.',
    lead: '„Cât costă și când e gata?” Răspunsul bun încape într-un mesaj, dar are în spate două calcule. Le facem pe amândouă, pe același exemplu.',
    corp: `<h2>Pe scurt</h2>
<ul>
<li>Nu da preț înainte să vezi actele. O poză trimisă pe telefon ajunge pentru o estimare, nu pentru un preț final.</li>
<li>Prețul se calculează <strong>pe fiecare act</strong>, iar costurile altora (notar, apostilă, curier) stau separat.</li>
<li>Termenul se calculează din <strong>paginile pe care le poți lucra într-o zi liberă</strong>, nu din ziua ta cea mai bună.</li>
<li>Scrie de când curge termenul și până când este valabilă oferta.</li>
</ul>
<h2>Prețul: un exemplu</h2>
<p>Clientul are trei acte. Regula biroului este 2.000 de caractere cu spații pe pagină, rotunjire la sutimi, minimum o pagină. Tariful de 50 de lei este inventat, numai pentru calcul.</p>
${tabel(['Actul', 'Caractere', 'Pagini', 'Preț'], [
      ['Diplomă', '3.100', '1,55', '77,50 lei'],
      ['Foaie matricolă', '9.640', '4,82', '241,00 lei'],
      ['Contract de muncă', '10.500', '5,25', '262,50 lei'],
      ['Total', '23.240', '11,62', '581,00 lei'],
    ])}
<p>Dacă ai rotunji fiecare act la pagină întreagă, ar ieși 2 + 5 + 6 = 13 pagini, adică 650 de lei. Sunt 69 de lei în plus, la aceleași acte. De aceea regula de rotunjire se scrie în ofertă. Vezi și <a href="../numarare-pagini-traducere/index.html">cum se numără paginile unei traduceri</a>.</p>
<h2>Ce pui separat</h2>
<ul>
<li><strong>Legalizarea și apostila:</strong> sunt banii altcuiva. Scrie suma, dacă o știi, sau „la tariful notarului”, plus cât ceri pentru drum.</li>
<li><strong>Urgența:</strong> scrie procentul și ce înseamnă. „Urgență” fără oră nu spune nimic.</li>
<li><strong>Exemplarele în plus și curierul.</strong></li>
<li><strong>TVA:</strong> spune clar dacă prețul îl include sau dacă nu ești plătitor.</li>
</ul>
<h2>Termenul: același exemplu</h2>
<p>Să zicem că traduci, pe lângă restul muncii, 6 pagini pe zi. Pune ritmul tău, măsurat pe ultimele lucrări, nu pe cel din exemplu.</p>
${tabel(['Pasul', 'Zile lucrătoare'], [
      ['Traducerea: 11,62 pagini : 6 pe zi = 1,94', '2'],
      ['Recitirea, de preferat a doua zi', '0,5'],
      ['Așezarea în pagină, tipărirea, certificarea', '0,5'],
      ['Drumul la notar', '1'],
      ['Rezerva', '1'],
      ['Total', '5'],
    ])}
<p>Dacă primești acceptul luni și începi marți, a cincea zi lucrătoare este lunea următoare. Dacă ai deja o lucrare mare și îți rămâne loc doar pentru 3 pagini pe zi, traducerea ia 4 zile, iar totalul ajunge la 7.</p>
<p>Ce nu depinde de tine nu se promite. La apostilă scrie „plus timpul autorității”, nu o dată fixă.</p>
<h2>Întrebări înainte de ofertă</h2>
<ol>
<li>Unde depui actele și ce formă îți cer? Vezi <a href="../traducere-autorizata-legalizata-apostila/index.html">diferența dintre certificată, legalizată și cu apostilă</a>.</li>
<li>Când îți trebuie, de fapt? Ai o programare sau un termen de depunere?</li>
<li>Se traduce tot, inclusiv ștampilele și verso-ul?</li>
<li>Cum se scriu numele în pașaport?</li>
<li>Câte exemplare vrei?</li>
</ol>
<h2>Text gata de trimis</h2>
<blockquote>
<p>Bună ziua. Pentru cele 3 acte (diplomă, foaie matricolă, contract de muncă), traduse din română în engleză și certificate:</p>
<p>Preț: 581 de lei pentru 11,62 pagini. O pagină înseamnă 2.000 de caractere cu spații, numărate în actele primite. Nu sunt plătitor de TVA.</p>
<p>Separat: legalizarea la notar, la tariful biroului notarial, și curierul, dacă îl doriți.</p>
<p>Termen: 5 zile lucrătoare de la accept și de la primirea actelor complete, lizibile.</p>
<p>Oferta este valabilă 15 zile. Dacă textul se schimbă sau apar pagini noi, refac prețul și vă anunț înainte să continui.</p>
</blockquote>
<p>Potrivește textul la situația ta: TVA, avansul, felul plății. Cere un accept scris, chiar și printr-un mesaj scurt.</p>
<h2>Când actele sunt scanate</h2>
<p>Nu ai caractere de numărat, deci dai un interval și spui ce îl poate schimba: „între 10 și 13 pagini; prețul final se calculează după traducere, dar nu trece de 650 de lei fără acordul dumneavoastră”. Limita de sus îl liniștește pe client și te obligă să anunți la timp. Scrie în ofertă că, la actele scanate, paginile se numără în textul tradus.</p>
<h2>Cum te ajută BOBO Traducător</h2>
<p><a href="../../index.html">BOBO Traducător</a> numără paginile fișierelor cu text și socotește prețul din tarif, pagini, sporul de urgență și reducerea clientului. Tipărești oferta, iar după accept ea devine comandă. Termenele le vezi în program, împreună cu pasul la care a ajuns fiecare act. Ritmul de lucru și termenul le hotărăști tu.</p>`,
    citit: 'Tariful, ritmul de lucru, rezerva și valabilitatea ofertei sunt exemple alese de noi, nu tarife recomandate și nici medii ale pieței. Regula de 2.000 de caractere este o convenție comercială. Ghidul este informativ, nu consultanță juridică sau fiscală.',
  },
];
