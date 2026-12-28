// Ghidurile practice ScanDoc, scrise pentru căutări. Citite de scripts/genereaza-scandoc.mjs → scandoc/ghiduri/<id>/.
// Doar funcții din scandoc/functii, scandoc/folosire și scandoc/intrebari-frecvente. ★ = funcție Pro.
// corp primește `poza(img, alt, legendă)` pentru capturile din scandoc/img/tut.
export default [
  {
    id: 'scanare-pdf-cautabil-telefon', data: '2026-12-25', img: 'scandoc/img/prezentare.jpg',
    titlu: 'Cum scanezi documente cu telefonul în PDF căutabil',
    scurt: 'Scanare cu telefonul în PDF căutabil: pașii',
    desc: 'Cum faci dintr-o foaie un PDF în care poți căuta și copia text: poza bună, pașii pe Android, verificarea textului și greșelile care strică recunoașterea.',
    lead: 'O poză pusă într-un PDF arată bine, dar nu poți căuta în ea. Iată cum obții un PDF cu text și cum verifici că a ieșit corect.',
    corp: (poza) => `<h2>PDF imagine sau PDF căutabil</h2>
<p>Un <strong>PDF imagine</strong> e doar fotografia foii. Îl citești și îl tipărești, dar calculatorul nu știe ce scrie în el.</p>
<p>Un <strong>PDF căutabil</strong> păstrează aceeași imagine, cu ștampile și semnături, și adaugă peste ea un text invizibil. Textul vine din recunoașterea caracterelor, numită și OCR. Poți căuta un nume, o sumă sau un număr de factură și poți copia un paragraf.</p>
<p>Cum afli ce ai deja: deschizi PDF-ul și cauți un cuvânt pe care îl vezi pe pagină. Dacă nu îl găsește și nici nu poți selecta rândul, cel mai probabil e doar imagine.</p>
<h2>Poza contează cel mai mult</h2>
<ul>
<li>Pune foaia pe o suprafață mai închisă la culoare decât ea. O foaie albă pe o masă albă se decupează greu.</li>
<li>Ține telefonul drept deasupra foii și cât mai aproape, cât să încapă toată pagina. Contează mai ales la text mic și la tabele.</li>
<li>Caută o lumină uniformă și ai grijă ca umbra mâinii să nu cadă pe text.</li>
<li>Stai nemișcat o clipă. Literele mișcate se citesc greșit.</li>
<li>Întinde foaia. O îndoitură peste un rând strică exact rândul acela.</li>
</ul>
<h2>Pașii în ScanDoc, pe Android</h2>
<p><a href="../../index.html">ScanDoc</a> face scanarea și recunoașterea textului pe telefon, fără internet. Pașii sunt aceștia:</p>
<ol>
<li>Apeși „Scanează”. Alegi „Automat”, iar poza se face singură când foaia stă nemișcată, sau „Manual”.</li>
<li>Foaia găsită sigur se îndreaptă singură. Dacă apare „Ajustează pagina”, tragi colțurile și apeși „Îndreaptă”.</li>
<li>Fotografiezi și celelalte pagini, apoi apeși „Gata”. Pentru un contract lung, vezi <a href="../mai-multe-pagini-un-singur-pdf/index.html">cum scanezi mai multe pagini într-un singur PDF</a>.</li>
<li>Pe ecranul „Pagini” schimbi ordinea, rotești, decupezi sau alegi filtrul: „Original”, „Document”, „Gri” ori „Alb-negru”.</li>
<li>Apeși „Continuă” și alegi „PDF căutabil”. La „Limba documentului”, „Automat” merge aproape mereu.</li>
<li>Apeși „Creează fișierul”, apoi îl salvezi pe telefon sau îl trimiți.</li>
</ol>
<p>Ai deja poze în galerie? „Importă” le aduce în același ecran, mai multe deodată: JPG, PNG, HEIC sau WEBP.</p>
${poza('tel-export', 'Ecranul Export din ScanDoc, cu formatele PDF imagine și PDF căutabil', 'Alegerea formatului')}
<h2>Verifică textul înainte să te bazezi pe el</h2>
<p>Nicio recunoaștere automată nu e perfectă. Imaginea din PDF rămâne exactă, dar textul de dedesubt poate avea greșeli. Dacă o cifră e citită greșit, căutarea după ea nu mai găsește documentul.</p>
<p>Fă o probă scurtă:</p>
<ol>
<li>Caută două sau trei cuvinte din locuri diferite ale paginii.</li>
<li>Caută numărul documentului și o sumă.</li>
<li>Copiază un rând și compară-l cu imaginea.</li>
</ol>
<p>Dacă proba nu iese, refă poza mai de aproape și mai drept. La pagini cu prea multe cuvinte nesigure, ScanDoc îți spune singur să refaci poza. Când copiezi un CNP, un IBAN sau o sumă într-un act, compară mereu cu imaginea.</p>
<h2>Cum găsești apoi documentul</h2>
<p>Dă fișierului un nume care spune ceva: data, de la cine e și ce este. De exemplu, „2026-12-20 factura curent”. Data scrisă cu anul în față ține fișierele în ordine.</p>
<p>În ScanDoc, căutarea merge după nume și după conținut, în toate documentele. Pe calculator, cauți cuvântul în PDF-ul deschis.</p>
${poza('tel-cautare', 'Căutarea unui cuvânt în conținutul documentelor scanate din ScanDoc', 'Căutare în conținut')}
<h2>Când alegi alt format</h2>
<ul>
<li><strong>Pentru arhivă sau de trimis:</strong> PDF căutabil. Se vede foaia așa cum e.</li>
<li><strong>Pentru un text de modificat:</strong> Word (DOCX) ★. Pe paginile complexe sunt de făcut corecturi.</li>
<li><strong>Pentru un tabel cu cifre:</strong> Excel ★, cu numerele ca valori reale. Verifică-le una câte una.</li>
</ul>
<p>★ înseamnă funcție Pro: e deblocată în primele 30 de zile, apoi cere licența. Scanarea și PDF-ul căutabil rămân gratuite și după aceea.</p>
<h2>Două greșeli ușor de evitat</h2>
<p><strong>Trimiți scanarea fără să te uiți la ea.</strong> Mărește pagina și verifică marginile, ștampila și ultimul rând. Dacă actul are ceva pe verso, scanează și versoul.</p>
<p><strong>Arunci originalul.</strong> Un PDF căutabil e o copie. Dacă un act trebuie păstrat pe hârtie, scanarea nu îl înlocuiește. Când ai îndoieli, întreabă instituția care l-a emis sau care ți-l cere.</p>
<h2>Unde ajung documentele</h2>
<p>Unele aplicații și site-uri trimit poza pe un server ca să citească textul. La un buletin sau la un contract, merită să afli asta înainte. ScanDoc nu are permisiunea de internet: fișierul pleacă de pe telefon doar când îl trimiți tu. Documentele nu intră nici în backup-ul din cloud, așa că le exporți înainte să schimbi telefonul.</p>
<p>Urmează să semnezi actul? Vezi <a href="../semnatura-electronica-pdf-telefon/index.html">cum semnezi un PDF de pe telefon</a>. Pentru toate ecranele, pe rând, ai <a href="../../folosire/index.html">ghidul de folosire</a>.</p>`,
  },
  {
    id: 'semnatura-electronica-pdf-telefon', data: '2026-12-25', img: 'scandoc/img/prezentare.jpg',
    titlu: 'Cum semnezi electronic un PDF de pe telefon',
    scurt: 'Semnătură electronică pe PDF, de pe telefon',
    desc: 'Semnătura desenată, cea cu certificat și cea calificată nu sunt același lucru. Cum semnezi un PDF de pe telefonul Android și cum verifici ce ai semnat.',
    lead: 'Întâi afli ce semnătură ți se cere, apoi semnezi. Altfel riști să trimiți un PDF care arată semnat, dar e refuzat.',
    corp: (poza) => `<h2>Trei lucruri numite „semnătură”</h2>
<div class="table-wrap"><table><thead><tr><th>Ce faci</th><th>Ce este</th><th>Ce îți trebuie</th></tr></thead><tbody>
<tr><td>Desenezi cu degetul pe ecran</td><td>O imagine a scrisului tău. Nu este o semnătură electronică calificată.</td><td>Doar telefonul</td></tr>
<tr><td>Semnezi cu un certificat din fișier</td><td>În ScanDoc, o semnătură electronică avansată.</td><td>Un fișier .pfx sau .p12 și parola lui</td></tr>
<tr><td>Semnezi prin furnizorul tău</td><td>Calificată, dacă certificatul e calificat și cheia stă pe un dispozitiv calificat.</td><td>Token, card sau semnarea la distanță a furnizorului</td></tr>
</tbody></table></div>
<p>Diferența nu se vede pe pagină. O semnătură desenată poate arăta mai „adevărat” decât una cu certificat, care poate fi chiar invizibilă.</p>
<h2>Întreabă înainte să semnezi</h2>
<p>Scrie-i celui care primește documentul și întreabă:</p>
<ul>
<li>Ce fel de semnătură acceptați: desenată, avansată sau calificată?</li>
<li>O vreți vizibilă pe pagină?</li>
<li>Trebuie să semneze și altcineva? În ce ordine?</li>
<li>Aveți o limită de mărime pentru fișier?</li>
</ul>
<p>Nicio aplicație nu poate garanta că un document va fi acceptat. Decide cine îl primește, după regulile lui.</p>
<h2>Varianta 1: semnătura desenată</h2>
<p>E potrivită când celălalt spune clar că îi ajunge. În <a href="../../index.html">ScanDoc</a>, pe Android, deschizi „Instrumente PDF” și alegi „Completează și semnează” ★. Completezi câmpurile, pui data și bifele, apoi desenezi semnătura. Merge și pe un formular scanat.</p>
<h2>Varianta 2: semnătura cu certificatul tău</h2>
<p>Ai nevoie de certificatul digital salvat ca fișier .pfx sau .p12. ScanDoc nu emite certificate.</p>
<ol>
<li>„Instrumente PDF”, apoi „Semnătură electronică”. Alegi PDF-ul.</li>
<li>„Alege certificatul (.pfx sau .p12)”. Scrii parola și apeși „Deschide certificatul”.</li>
<li>Verifici numele, emitentul și valabilitatea. Un certificat expirat se vede aici, nu după ce ai trimis actul.</li>
<li>La „Aspectul semnăturii” alegi „Invizibilă” sau „Vizibilă pe pagină”. Dacă vrei, scrii și motivul.</li>
<li>Apeși „Semnează”. Primești un fișier nou, cu „(semnat)” în nume. Originalul rămâne neschimbat.</li>
</ol>
${poza('tel-semnatura', 'Ecranul Semnătură electronică din ScanDoc, cu certificatul și aspectul semnăturii', 'Semnarea cu certificat')}
<p>Semnătura respectă standardul european PAdES și se face pe telefon, fără internet. Parola certificatului nu se salvează. Un certificat ținut într-un fișier .pfx nu stă pe un dispozitiv calificat, deci semnătura făcută așa nu este calificată.</p>
<h2>Varianta 3: semnătura calificată</h2>
<p>Dacă ți se cere semnătură calificată, folosești tokenul, cardul sau serviciul la distanță al furnizorului tău. Pentru cartea de identitate electronică folosești aplicația oficială. ScanDoc nu semnează direct cu ele, dar te ajută la trimitere și la verificare:</p>
<ol>
<li>În „Semnătură electronică” alegi „Semnează cu altă aplicație”.</li>
<li>„Trimite PDF-ul la aplicația de semnare” îl dă aplicației furnizorului.</li>
<li>Semnezi acolo.</li>
<li>Deschizi PDF-ul semnat cu „Deschide cu”, apoi ScanDoc, și verifici semnătura.</li>
</ol>
<h2>Verifică înainte să trimiți</h2>
<p>„Verifică semnăturile” îți arată dacă semnătura e validă, cine a semnat, cine a emis certificatul și dacă documentul a fost modificat după semnare. Folosește-o și pentru PDF-urile semnate de alții.</p>
<p>Nu ai aplicația? <a href="../../verificare.html">Pagina de verificare</a> face același lucru în browser, gratuit, iar fișierul nu pleacă de pe dispozitivul tău.</p>
<p>Verificarea are o limită: nu poate spune dacă emitentul e pe Lista de încredere a UE sau dacă certificatul a fost revocat. Pentru un răspuns complet, folosește validatorul Comisiei Europene.</p>
${poza('tel-verificare', 'Rezultatul verificării unui PDF cu două semnături în ScanDoc', 'Rezultatul verificării')}
<h2>Greșeli care strică semnătura</h2>
<ul>
<li><strong>Tipărești PDF-ul semnat și îl scanezi.</strong> Copia scanată păstrează doar imaginea. Semnătura electronică rămâne în fișierul inițial, pe acela îl trimiți.</li>
<li><strong>Modifici fișierul după semnare.</strong> Unește, numerotează și comprimă paginile înainte. Semnarea e ultimul pas.</li>
<li><strong>Trimiți parola certificatului cuiva.</strong> Cine are fișierul .pfx și parola poate semna cu certificatul tău.</li>
<li><strong>Trimiți originalul în locul celui semnat.</strong> Uită-te după „(semnat)” în numele fișierului.</li>
</ul>
<h2>Ce rămâne gratuit</h2>
<p>★ înseamnă funcție Pro. Semnarea cu certificat și „Completează și semnează” sunt deblocate în primele 30 de zile, apoi cer licența. „Semnează cu altă aplicație” și „Verifică semnăturile” rămân gratuite.</p>
<p>Actul e încă pe hârtie? Începe cu <a href="../scanare-pdf-cautabil-telefon/index.html">scanarea în PDF căutabil</a>. Dacă are multe foi, vezi <a href="../mai-multe-pagini-un-singur-pdf/index.html">cum le pui într-un singur PDF</a>. Alte răspunsuri găsești la <a href="../../intrebari-frecvente/index.html">întrebări frecvente</a>.</p>`,
    citit: 'Ghid informativ, nu consultanță juridică. Explică ce face aplicația, nu ce semnătură cere legea pentru actul tău.',
  },
  {
    id: 'mai-multe-pagini-un-singur-pdf', data: '2026-12-28', img: 'scandoc/img/prezentare.jpg',
    titlu: 'Cum scanezi mai multe pagini într-un singur PDF, cu telefonul',
    scurt: 'Mai multe pagini într-un singur PDF, pe telefon',
    desc: 'Cum scanezi cu telefonul un contract lung, față-verso, într-un singur PDF: ordinea foilor, numărătoarea paginilor, mărimea fișierului și verificarea.',
    lead: 'Un contract de 14 pagini trimis ca 14 poze se încurcă sigur. Iată cum îl scanezi dintr-o dată și cum te asiguri că nu lipsește nicio pagină.',
    corp: (poza) => `<h2>Pe scurt</h2>
<ol>
<li>Scoți capsele și pui foile în ordine, cu fața în sus.</li>
<li>Numeri paginile scrise, nu foile.</li>
<li>Le fotografiezi pe toate în aceeași scanare, fără să salvezi după fiecare.</li>
<li>Compari numărul de pagini, verifici ordinea și faci un singur PDF.</li>
</ol>
<h2>Pregătește teancul</h2>
<ul>
<li><strong>Scoate capsele și agrafele,</strong> dacă ai voie. Un act cusut, sigilat sau legat de notar nu se desface. Pe acela îl scanezi deschis, pagină cu pagină.</li>
<li><strong>Întoarce fiecare foaie.</strong> Pe verso poate fi o semnătură, o ștampilă sau ultimul paragraf.</li>
<li><strong>Notează numărul de pagini scrise.</strong> De exemplu, 8 foi tipărite față-verso, ultima numai pe față, înseamnă 15 pagini.</li>
<li><strong>Pune alături o foaie mai închisă la culoare,</strong> pe care așezi fiecare pagină. Marginile se văd mai bine.</li>
</ul>
<h2>Față-verso: ordinea care nu te încurcă</h2>
<p>Cu telefonul, cel mai sigur e foaie cu foaie: fața, o întorci, versoul, apoi foaia următoare. Paginile ies direct în ordinea bună.</p>
<p>Dacă fotografiezi întâi toate fețele și apoi toate spatele, trebuie să le amesteci la final. La 8 foi înseamnă șapte mutări și tot atâtea ocazii de greșeală.</p>
<h2>Pașii în ScanDoc, pe Android</h2>
<ol>
<li>În <a href="../../index.html">ScanDoc</a> apeși „Scanează”. Pentru un teanc, modul „Automat” e comod: poza se face singură când foaia stă nemișcată.</li>
<li>Schimbi foaia și continui. Toate intră în același document.</li>
<li>Pe butonul „Gata” vezi câte pagini ai. Compari cu numărul notat la început.</li>
<li>Pe ecranul „Pagini” verifici ordinea. Săgețile mută o pagină mai sus sau mai jos. O poți roti, decupa sau șterge.</li>
<li>Lipsește una? „Cameră” sau „Galerie” o adaugă, apoi o muți la locul ei.</li>
<li>Apeși „Continuă”, alegi „PDF căutabil”, scrii numele și apeși „Creează fișierul”.</li>
</ol>
${poza('tel-pagini', 'Ecranul Pagini din ScanDoc, unde schimbi ordinea paginilor scanate', 'Ordinea paginilor')}
<p>Scanarea pe mai multe pagini și PDF-ul căutabil sunt gratuite și după primele 30 de zile.</p>
<h2>Ai deja pozele sau mai multe PDF-uri?</h2>
<ul>
<li><strong>Poze în galerie:</strong> apeși „Importă”, le alegi pe toate deodată și ajung pe același ecran „Pagini”. Verifică ordinea.</li>
<li><strong>PDF-uri separate:</strong> „Instrumente PDF”, apoi „Unește PDF-uri” ★. Alegi fișierele și le tragi în ordinea dorită.</li>
<li><strong>Un PDF cu pagini puse greșit:</strong> „Organizează paginile” ★ le mută, le rotește sau le șterge.</li>
</ul>
<p>★ înseamnă funcție Pro, deblocată în primele 30 de zile. Fără ea, scanezi din nou actul întreg într-o singură sesiune.</p>
<h2>Un PDF sau mai multe?</h2>
<div class="table-wrap"><table><thead><tr><th>Ce ai</th><th>Cum le grupezi</th></tr></thead><tbody>
<tr><td>Un contract cu anexe</td><td>un singur PDF, anexele la sfârșit, în ordinea din contract</td></tr>
<tr><td>Un dosar cu acte diferite</td><td>cum scrie în cerere; dacă nu scrie, câte un PDF pentru fiecare act</td></tr>
<tr><td>Facturile dintr-o lună</td><td>un PDF pe lună sau unul pe furnizor, dar mereu la fel</td></tr>
<tr><td>Acte despre persoane diferite</td><td>separat, ca să nu trimiți datele unuia celuilalt</td></tr>
</tbody></table></div>
<h2>Fișierul iese prea mare</h2>
<p>Citește întâi limita din formular sau din mesajul de eroare. Apoi:</p>
<ul>
<li>scoate paginile goale și cadrele duble;</li>
<li>pentru text simplu, încearcă filtrul „Gri” sau „Alb-negru” și compară mărimea; păstrează culoarea unde contează ștampila;</li>
<li>„Comprimă PDF” ★ micșorează fișierul sub o mărime aleasă de tine, de exemplu 2 MB;</li>
<li>dacă portalul primește mai multe fișiere, împarte actul la un capitol, nu la mijlocul unei fraze.</li>
</ul>
<p>După comprimare, mărește pagina și citește cel mai mic text. Un fișier acceptat, dar ilizibil, nu te ajută.</p>
<h2>Verificarea de un minut</h2>
<ol>
<li>Numărul de pagini din PDF e cel notat la început.</li>
<li>Numerele tipărite pe pagini cresc fără salturi.</li>
<li>Ultima pagină are semnăturile și ștampila întregi.</li>
<li>Nicio pagină nu stă cu capul în jos și niciun rând nu e tăiat la margine.</li>
<li>Numele fișierului spune ce e: „2026-12-28 contract inchiriere semnat”.</li>
</ol>
<p>Păstrează foile originale. Un PDF e o copie, iar unele instituții pot cere să vadă actul pe hârtie.</p>
<p>Vrei să poți căuta în document? Citește <a href="../scanare-pdf-cautabil-telefon/index.html">cum obții un PDF căutabil</a>. Urmează semnarea? Vezi <a href="../semnatura-electronica-pdf-telefon/index.html">cum semnezi un PDF de pe telefon</a>. Pentru cartea de identitate ai <a href="../copie-buletin-fata-verso-a4/index.html">copia față-verso pe o pagină A4</a>.</p>`,
  },
  {
    id: 'copie-buletin-fata-verso-a4', data: '2026-12-28', img: 'scandoc/img/prezentare.jpg',
    titlu: 'Cum faci copia buletinului față-verso pe o pagină A4, cu telefonul',
    scurt: 'Copie buletin față-verso pe A4, cu telefonul',
    desc: 'Cum scanezi cu telefonul fața și versoul buletinului pe o singură pagină A4, fără luciu, și cum arăți pe copie cui i-ai dat-o.',
    lead: 'Ți se cere „o copie după buletin” și nu ai copiator. Telefonul ajunge, dacă eviți luciul și nu trimiți poza la întâmplare.',
    corp: (poza) => `<h2>Întreabă întâi ce îți trebuie</h2>
<ul>
<li>Vor o copie sau e de ajuns să le arăți actul?</li>
<li>Vor numai fața sau și versoul?</li>
<li>O vor tipărită sau ca PDF? Pe ce adresă ori portal?</li>
<li>Ce date pot fi acoperite?</li>
</ul>
<p>Pare mult pentru o copie, dar aici sunt numele, CNP-ul, poza și seria actului. Trimite numai ce ți s-a cerut și numai cui trebuie.</p>
<h2>O poză bună, fără luciu</h2>
<ul>
<li>Pune actul pe o suprafață închisă la culoare, mată. Marginile se văd clar.</li>
<li>Stai lângă fereastră, cu lumina din lateral. Oprește blițul și becul de deasupra.</li>
<li>Vezi o pată albă pe plastic? Mută actul sau întoarce-te cu el, până dispare de pe text și de pe fotografie.</li>
<li>Ține telefonul drept, deasupra. Nu ține actul în mână: degetele acoperă colțurile.</li>
<li>Scoate-l din husă. Plasticul husei adaugă luciu și zgârieturi.</li>
</ul>
<h2>Varianta 1: „Act de identitate” în ScanDoc ★</h2>
<p><a href="../../index.html">ScanDoc</a>, pe Android, are o unealtă făcută pentru asta. Pune cele două fețe pe o pagină A4.</p>
<ol>
<li>Deschizi „Instrumente PDF” și alegi „Act de identitate”.</li>
<li>Alegi „Card (buletin, permis, card bancar)”. Pentru pașaport există o opțiune separată.</li>
<li>La „Față” apeși „Scanează” sau „Importă imagine”, dacă ai deja poza.</li>
<li>Potrivești cele 4 colțuri pe marginile actului. Dacă stă culcat greșit, apeși „Rotește”.</li>
<li>Faci la fel la „Verso”.</li>
<li>Creezi PDF-ul și îl deschizi, ca să verifici că se citește fiecare rând.</li>
</ol>
${poza('tel-act', 'Unealta Act de identitate din ScanDoc, cu fața și versoul unui specimen', 'Specimen, nu un act real')}
<p><strong>La tipărire, alege scara 100%.</strong> Dacă imprimanta are bifat „Potrivire la pagină”, copia iese mai mică sau mai mare decât actul.</p>
<h2>Varianta 2: fără unealtă specială</h2>
<p>★ înseamnă funcție Pro, deblocată în primele 30 de zile. Dacă nu o ai, merge și așa:</p>
<ol>
<li>Scanezi fața și versoul ca două pagini ale aceluiași document și faci un PDF. În ScanDoc, asta rămâne gratuit.</li>
<li>Dacă primitorul acceptă un PDF cu două pagini, ai terminat.</li>
<li>Dacă vrea o singură pagină, pui cele două imagini una sub alta într-un document A4, în Word sau în alt editor. Măsori actul cu rigla și scrii aceeași lățime la fiecare imagine.</li>
<li>Salvezi documentul ca PDF. La tipărire alegi tot 100%.</li>
</ol>
<h2>Scrie pe copie pentru cine este</h2>
<p>O copie curată poate fi folosită din nou de oricine o primește. Un text peste ea, de exemplu „Copie pentru închirierea apartamentului, 28.12.2026”, arată la ce a fost dată. Nu oprește pe cineva hotărât, dar face refolosirea mai grea și mai ușor de observat.</p>
<ul>
<li><strong>Pe PDF:</strong> în ScanDoc, „Filigran” ★ are „COPIE”, „Pentru dosarul …” sau textul tău.</li>
<li><strong>Pe hârtie:</strong> scrii cu pixul peste copie, fără să acoperi datele cerute.</li>
</ul>
<p>Întreabă înainte dacă textul e acceptat. Unele instituții cer copia fără nimic peste ea.</p>
<p>Dacă ți s-a spus că un număr poate lipsi, nu îl acoperi cu o formă neagră desenată peste PDF: textul poate rămâne dedesubt. „Anonimizează” ★ îl șterge din fișier.</p>
<h2>Cum o trimiți</h2>
<ul>
<li>Verifică adresa de două ori. Un email greșit nu se mai întoarce.</li>
<li>Folosește portalul instituției, dacă are unul.</li>
<li>Pentru email, poți pune parolă pe PDF. În ScanDoc e „Protecție cu parolă” ★. Parola o spui la telefon, nu în același mesaj.</li>
<li>Șterge poza din galerie și din conversație după ce nu mai ai nevoie de ea. Uită-te și în coșul galeriei și în copia din cloud.</li>
</ul>
<p>ScanDoc nu are permisiunea de internet, deci copia nu pleacă de pe telefon decât când o trimiți tu.</p>
<h2>De ce e refuzată o copie</h2>
<ul>
<li>Luciul acoperă un cuvânt sau fața din fotografie.</li>
<li>Un colț este tăiat.</li>
<li>Lipsește versoul.</li>
<li>Actul e expirat. Uită-te la dată înainte să scanezi.</li>
<li>Se cerea o copie legalizată. Aceea nu se face cu telefonul.</li>
</ul>
<p>Mai ai și alte acte în dosar? Vezi <a href="../mai-multe-pagini-un-singur-pdf/index.html">cum le scanezi într-un singur PDF</a>. Dacă ți se cere și o semnătură, citește <a href="../semnatura-electronica-pdf-telefon/index.html">cum semnezi electronic de pe telefon</a>.</p>`,
    citit: 'Ghid practic, nu consultanță juridică. Ce copie poate cere și păstra o instituție sau o firmă depinde de situație.',
  },
];
