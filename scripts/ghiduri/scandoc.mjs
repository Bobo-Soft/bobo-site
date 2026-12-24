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
<li>Fotografiezi și celelalte pagini, apoi apeși „Gata”.</li>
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
<p>Actul e încă pe hârtie? Începe cu <a href="../scanare-pdf-cautabil-telefon/index.html">scanarea în PDF căutabil</a>. Alte răspunsuri găsești la <a href="../../intrebari-frecvente/index.html">întrebări frecvente</a>.</p>`,
    citit: 'Ghid informativ, nu consultanță juridică. Explică ce face aplicația, nu ce semnătură cere legea pentru actul tău.',
  },
];
