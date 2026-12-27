// Ghidurile BOBO Traducător. Se publică prin scripts/genereaza-ghiduri.mjs.
// Sursele legale: bobo-traducator/docs/surse/LEGISLATIE.md (texte citite la 23.12.2026, din surse secundare).
const tabel = (cap, randuri) => `<div class="table-wrap"><table><thead><tr>${cap.map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>${randuri.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const REG = 'https://notari.pro/regulament-aplicare-legea-36-1995/';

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
<li>Când traduci din română într-o limbă străină sau dintr-o limbă străină în alta, formula se scrie și în limba în care traduci (Legea 36/1995, art. 152 alin. 2).</li>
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
<p>Subsemnatul Andrei Popescu, interpret și traducător autorizat pentru limbile străine engleză, franceză, în temeiul Autorizației nr. 10001 din data de 20.03.2015, eliberată de Ministerul Justiției din România, certific exactitatea traducerii efectuate din limba română în limba engleză, că textul prezentat a fost tradus complet, fără omisiuni, și că, prin traducere, înscrisului nu i-au fost denaturate conținutul și sensul.</p>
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
    surse: [['Regulamentul de aplicare a Legii nr. 36/1995 (Ordinul ministrului justiției nr. 2333/C/2013), art. 320', REG + 'art-320'], ['Același Regulament, art. 319', REG + 'art-319'], ['Legea notarilor publici nr. 36/1995, art. 152', 'https://notari.pro/legea-36-1995/art-152']],
    citit: 'Textele au fost citite la 23 decembrie 2026 pe notari.pro, o sursă neoficială, fiindcă portalul legislativ oficial nu răspundea. La 24 decembrie 2026 am putut reciti numai extrase din rezultatele căutării. În unele ediții ale Legii 36/1995, articolul despre traduceri are numărul 153. Ghidul este informativ, nu consultanță juridică.',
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
];
