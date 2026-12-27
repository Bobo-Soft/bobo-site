// Ghidurile BOBO Service. Se publică prin scripts/genereaza-ghiduri.mjs.
// Legea: surse/service-cercetare/lege-citita.md, numai secțiunea CITIT (25.12.2026). Codul civil recitit la 27.12.2026 pe legeaz.net.
// De ținut minte: nu există durată minimă legală găsită pentru garanția unei reparații; un aparat neridicat nu devine al service-ului (art. 1868).
const tabel = (cap, randuri) => `<div class="table-wrap"><table><thead><tr>${cap.map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>${randuri.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const ANTREPRIZA = '-reguli-comune-privind-contractul-de-antrepriza-contractul-de-antrepriza';
const CC = (nr, titlu, slug) => [`Codul civil, art. ${nr} (${titlu})`, `https://legeaz.net/noul-cod-civil/art-${nr}-${slug}`];
const OG = (art) => [`OG nr. 21/1992 privind protecția consumatorilor, ${art}, pe Portalul Legislativ`, 'https://legislatie.just.ro/Public/DetaliiDocument/269119'];
const CITIT_OG = 'Ordonanța a fost citită la 25 decembrie 2026, pe Portalul Legislativ.';
const CITIT_CC = 'Articolele din Codul civil au fost citite la 27 decembrie 2026, pe legeaz.net, care nu este sursa oficială.';
const INFORMATIV = 'Legea se schimbă: verifică textul în vigoare. Ghidul este informativ, nu consultanță juridică.';

export default [
  {
    id: 'fisa-de-service-model', data: '2026-12-27', img: 'service/img/bon.jpg',
    titlu: 'Fișa de service: ce scrii la primirea aparatului, cu model de text', scurt: 'Fișă de service: model și ce conține',
    desc: 'Fișa de service sau procesul-verbal de primire în service: ce date treci, ce taxe anunți, cine semnează și un model de text pe care îl poți copia.',
    lead: 'Multe certuri la ghișeu încep cu „nu era zgâriat când l-am adus”. O fișă completată în câteva minute, cu clientul de față, le oprește.',
    corp: `<h2>Pe scurt</h2>
<ul>
<li>Fișa de service, bonul de primire și procesul-verbal de primire sunt, în practică, același act. Contează ce scrie în el.</li>
<li>Nu am găsit în lege un formular obligatoriu pentru fișă. Legea spune însă ce trebuie să afle clientul.</li>
<li>O taxă pe care nu ai anunțat-o de la început nu o poți cere mai târziu unui consumator (OG 21/1992, art. 10 lit. c).</li>
<li>Faci două exemplare: unul la client, unul la tine.</li>
</ul>
<h2>Ce treci pe fișă</h2>
${tabel(['Rubrica', 'Ce scrii'], [
      ['Numărul și data', 'același număr îl pui pe eticheta aparatului'],
      ['Clientul', 'numele și un telefon la care răspunde'],
      ['Aparatul', 'felul, marca, modelul, seria sau IMEI-ul'],
      ['Defectul reclamat', 'vorbele clientului, nu diagnosticul tău'],
      ['Starea la primire', 'zgârieturi, fisuri, urme de lichid, șuruburi lipsă'],
      ['Ce nu ai putut testa', 'de exemplu: camera, fiindcă ecranul este negru'],
      ['Accesoriile', 'husa, încărcătorul, cartela, cardul de memorie'],
      ['Prețul și termenul', 'estimarea, avansul și ziua la care ai promis aparatul'],
      ['Taxele', 'constatarea și depozitarea, dacă le ceri: suma și când se plătesc'],
      ['Riscurile', 'ce se poate strica la desfacere sau ce date se pot pierde'],
    ])}
<p>Ultimele rubrici au temei în lege. Informațiile despre un serviciu trebuie să cuprindă categoria lui, timpul de realizare, termenul de garanție, tariful și riscurile previzibile (OG 21/1992, art. 21). Dacă piesa adusă de client sau ceva cerut de el poate strica lucrarea, îl anunți fără întârziere (Codul civil, art. 1858).</p>
<h2>Model de fișă de service</h2>
<p>Copiază textul, completează-l și scoate ce nu ți se potrivește:</p>
<blockquote>
<p><strong>FIȘĂ DE SERVICE nr. ____ din data ____, ora ____</strong></p>
<p>Service: denumirea, CUI, adresa, telefonul.<br>Client: numele, telefonul.</p>
<p>Aparat: felul, marca, modelul. Serie / IMEI: ____<br>Defect reclamat de client: ____<br>Starea la primire: ____<br>Nu s-a putut testa: ____<br>Accesorii lăsate: ____</p>
<p>Preț estimat: ____ lei. Avans primit: ____ lei.<br>Lucrăm fără alt acord până la: ____ lei. Peste această sumă cerem acordul scris al clientului.<br>Termen de realizare: ____<br>Garanția lucrării: ____ luni. Garanția piesei: ____ luni.</p>
<p>Taxă de constatare: ____ lei, datorată dacă: ____<br>Taxă de depozitare: ____ lei pe zi, după ____ zile de la anunțul că aparatul este gata, dar cel mult ____ lei în total.<br>Pentru un defect acoperit de garanția lucrării nu se cere nicio taxă.</p>
<p>Riscuri comunicate clientului: ____<br>Datele din aparat: clientul are copie / nu are copie. Service-ul nu copiază datele fără cererea clientului.</p>
<p>Am predat aparatul în starea de mai sus. Am citit și sunt de acord.<br>Client (nume, semnătură): ____<br>Am primit aparatul (nume, semnătură): ____</p>
</blockquote>
<p class="notice">Este un model de plecare, scris de noi. Nu este un formular oficial. Dacă îl folosești zilnic, arată-l o dată unui avocat.</p>
<h2>Greșeli care costă</h2>
<ol>
<li><strong>„Nu funcționează”, fără detalii.</strong> Scrie ce face și ce nu face: pornește, se aude, nu are imagine.</li>
<li><strong>Zgârieturile trecute după ce pleacă omul.</strong> Le scrii cu el de față. O poză ajută.</li>
<li><strong>Codul de deblocare scris pe bon.</strong> Bonul circulă. Cere codul numai dacă ai nevoie de el la probe și ține-l separat.</li>
<li><strong>„Nu răspundem pentru nimic”.</strong> O clauză care îți înlătură sau îți limitează răspunderea pentru defecte pe care le știai sau trebuia să le știi este nulă (Codul civil, art. 1708 alin. 2, aplicat lucrărilor prin art. 1863).</li>
</ol>
<h2>La ridicare, încă o semnătură</h2>
<p>Când predai aparatul, îl probați împreună. Notezi ce ai lucrat, ce accesorii ai dat înapoi și ce s-a întâmplat cu piesele vechi. Clientul semnează că l-a primit sau scrie ce nu este în regulă. Cine primește lucrarea fără rezerve nu mai poate invoca apoi defectele care se vedeau (Codul civil, art. 1862). Defectele ascunse și garanția lucrării rămân.</p>
<h2>Cum te ajută BOBO Service</h2>
<p><a href="../../index.html">BOBO Service</a> are rubricile acestea pe un singur ecran și tipărește bonul cu două exemplare, pe A4, A5 sau rolă. Clientul semnează pe ecran sau pe hârtie. Codul de deblocare nu se tipărește și se șterge din fișă la predare.</p>
<p>Pasul următor: <a href="../deviz-reparatie-acord-client/index.html">devizul și acordul clientului</a>. Dacă aparatul rămâne la tine, vezi <a href="../aparate-neridicate-service/index.html">ce faci cu aparatele neridicate</a>.</p>`,
    surse: [OG('art. 10 și 21'), CC(1858, 'informarea beneficiarului', 'informarea-beneficiarului' + ANTREPRIZA), CC(1862, 'recepția lucrării', 'receptia-lucrarii' + ANTREPRIZA), CC(1863, 'garanția contra viciilor', 'garantia-contra-viciilor-si-pentru-calitatile-convenite' + ANTREPRIZA), CC(1708, 'limitarea garanției', 'modificarea-sau-inlaturarea-conventionala-a-garantiei-dispozitii-generale-contractul-de-vanzare')],
    citit: `${CITIT_OG} ${CITIT_CC} ${INFORMATIV}`,
  },
  {
    id: 'deviz-reparatie-acord-client', data: '2026-12-27', img: 'service/img/deviz.jpg',
    titlu: 'Devizul de reparație și acordul clientului: ce scrii și când ceri alt acord', scurt: 'Deviz de reparație: model și acordul scris',
    desc: 'Ce pui într-un deviz de reparație, ce faci când costă mai mult decât ai estimat și de ce un acord la telefon nu ajunge. Cu model de deviz și de mesaj.',
    lead: 'Ai spus 300 de lei, ai desfăcut aparatul și mai trebuie o piesă. Dacă repari și ceri 420 fără să întrebi, riști să nu încasezi diferența.',
    corp: `<h2>Pe scurt</h2>
<ul>
<li>Consumatorul are dreptul să știe prețul exact dinainte. Prețul crește numai cu <strong>acordul lui scris</strong> (OG 21/1992, art. 10 lit. f).</li>
<li>Un „da” la telefon îl notezi, dar nu este acord scris.</li>
<li>Prețul estimat și prețul fix au reguli diferite. Scrie pe deviz care dintre ele este.</li>
</ul>
<h2>Preț estimat sau preț fix</h2>
${tabel(['', 'Preț estimat', 'Preț fix (forfetar)'], [
      ['Ce înseamnă', 'o socoteală făcută înainte să vezi tot', 'o sumă pentru toată lucrarea'],
      ['Poate crește?', 'numai dacă justifici creșterea și ea vine din lucrări pe care nu le puteai prevedea', 'nu, chiar dacă ai muncit mai mult, dacă nu ați convenit altfel'],
      ['Codul civil', 'art. 1865', 'art. 1867'],
    ])}
<p>La persoanele fizice se adaugă acordul scris din OG 21/1992. Deci chiar și o creștere justificată o ceri înainte să lucrezi, nu la ridicare.</p>
<h2>Ce pui în deviz</h2>
<ul>
<li>numărul și data devizului, numărul fișei, clientul și aparatul;</li>
<li>ce ai constatat, pe înțelesul clientului;</li>
<li>fiecare piesă, cu prețul și felul ei: originală, compatibilă sau recondiționată;</li>
<li>manopera, separat;</li>
<li>totalul, cu TVA inclus dacă firma ta îl aplică;</li>
<li>termenul de realizare și până când este valabilă oferta;</li>
<li>garanția pe piesă și pe lucrare;</li>
<li>riscurile previzibile;</li>
<li>ce plătește clientul dacă refuză.</li>
</ul>
<h2>Model de deviz</h2>
<blockquote>
<p><strong>DEVIZ nr. ____ din ____, la fișa de service nr. ____</strong></p>
<p>Client: ____ Aparat: ____ Serie / IMEI: ____</p>
<p>Constatare: ecranul este spart, iar mufa de încărcare este oxidată.</p>
<p>1. Ecran compatibil, 1 buc.: 260 lei, garanție ____ luni<br>2. Mufă de încărcare, 1 buc.: 40 lei, garanție ____ luni<br>3. Manoperă: 120 lei, garanție ____ luni</p>
<p><strong>Total: 420 lei.</strong> Preț fix / preț estimat (se taie ce nu se potrivește).</p>
<p>Termen: ____ zile de la acord. Oferta este valabilă până la: ____<br>Riscuri: ____<br>Dacă refuz devizul, plătesc numai taxa de constatare de ____ lei, scrisă pe fișa de primire.</p>
<p>☐ Accept ☐ Refuz. Data, numele și semnătura clientului: ____</p>
</blockquote>
<p>Prețurile sunt inventate, ca exemplu.</p>
<h2>Când clientul nu este la ghișeu</h2>
<p>Cel mai sigur este să semneze. Dacă nu poate veni, trimite-i devizul pe email sau în mesaj și cere un răspuns din care se vede ce a acceptat. De exemplu:</p>
<blockquote><p>Bună ziua! La telefonul de pe fișa nr. ____ trebuie schimbată și mufa de încărcare. Totalul devine 420 lei în loc de 300 lei, cu termen ____. Dacă sunteți de acord, răspundeți „Accept 420 lei, fișa ____”. Până la răspuns nu continuăm lucrarea.</p></blockquote>
<p>Păstrează răspunsul la fișă, cu data lui. Dacă ați vorbit la telefon, trimite apoi mesajul acesta și așteaptă confirmarea.</p>
<h2>Un truc simplu: suma până la care nu mai întrebi</h2>
<p>La primire, scrie pe fișă o limită: „Lucrăm fără alt acord până la 350 lei”. Clientul semnează suma. Sub ea lucrezi liniștit, peste ea ceri alt acord. Vezi rubrica în <a href="../fisa-de-service-model/index.html">modelul de fișă de service</a>.</p>
<h2>Dacă refuză devizul</h2>
<ul>
<li>Notezi refuzul și data lui.</li>
<li>Taxa de constatare o ceri numai dacă era anunțată de la început (OG 21/1992, art. 10 lit. c).</li>
<li>Dai aparatul înapoi și scrii în ce stare este. Dacă nu se mai poate asambla ca înainte, trebuia să îi spui acest risc înainte să îl desfaci.</li>
</ul>
<h2>Formularul european de reparare</h2>
<p>Directiva (UE) 2024/1799 are și un formular european de informații privind repararea. Pentru reparatori este <strong>voluntar</strong>. La 25 decembrie 2026 nu am găsit legea română care să o transpună. Dacă îl dai, condițiile din el nu se schimbă 30 de zile calendaristice. Un deviz obișnuit nu trebuie să arate ca el.</p>
<h2>Cum te ajută BOBO Service</h2>
<p>În <a href="../../index.html">BOBO Service</a> faci devizul din fișă, cu mai multe variante, de exemplu cu piesă originală și cu piesă compatibilă. Programul pregătește mesajul pentru WhatsApp, SMS sau email, iar tu îl trimiți și notezi răspunsul. Dacă totalul trece de prețul acceptat în scris, te avertizează să ceri alt acord.</p>
<p>După reparație urmează <a href="../garantie-reparatie-service/index.html">garanția pentru lucrare și piese</a>.</p>`,
    surse: [OG('art. 10, 20 și 21'), CC(1865, 'prețul estimat', 'pretul-estimat' + ANTREPRIZA), CC(1867, 'prețul forfetar', 'pretul-forfetar' + ANTREPRIZA), ['Directiva (UE) 2024/1799 privind repararea bunurilor, art. 4 și anexa I, pe EUR-Lex', 'https://eur-lex.europa.eu/eli/dir/2024/1799/oj?locale=ro']],
    citit: `Ordonanța și directiva au fost citite la 25 decembrie 2026, pe Portalul Legislativ și pe EUR-Lex. ${CITIT_CC} ${INFORMATIV}`,
  },
  {
    id: 'garantie-reparatie-service', data: '2026-12-27', img: 'service/img/garantie.jpg',
    titlu: 'Garanția pentru reparații: ce spune legea și ce hotărăște service-ul', scurt: 'Garanție la reparații: ce spune legea',
    desc: 'Cât este garanția la o reparație de telefon, laptop sau electrocasnice? Ce spune OG 21/1992, ce durată alegi, termenul de 15 zile și un model de certificat.',
    lead: '„Trei luni, că așa e legea.” Poate ai auzit-o și tu. Noi nu am găsit cifra aceasta în lege. Iată ce scrie de fapt și ce rămâne de stabilit între service și client.',
    corp: `<h2>Pe scurt</h2>
<ul>
<li><strong>Nu am găsit în textele citite o durată minimă</strong> pentru garanția unei reparații plătite: nici 30 de zile, nici 3 luni, nici 2 ani. Durata o alege service-ul și o scrie.</li>
<li>Asta nu înseamnă că reparația poate fi fără garanție. Neacordarea certificatului de garanție pentru lucrări este printre faptele pentru care legea prevede o sancțiune complementară (OG 21/1992, art. 56 alin. 3 lit. d).</li>
<li>În garanție, defectul lucrării se repară gratuit, în <strong>cel mult 15 zile</strong> de când service-ul a aflat de el (art. 13).</li>
<li>Ordonanța îi apără pe consumatori, adică persoanele fizice. Cu o firmă contează ce ați scris în contract și Codul civil.</li>
</ul>
<h2>Trei garanții care se încurcă des</h2>
${tabel(['Garanția', 'Cine o dă', 'Cât ține'], [
      ['Pentru un produs nou cumpărat de un consumator', 'vânzătorul', 'răspunde 2 ani (OUG 140/2021, art. 9)'],
      ['Pentru un produs la mâna a doua', 'firma care îl vinde', '2 ani; prin acord poate fi mai scurtă, dar cel puțin 1 an'],
      ['Pentru o reparație plătită', 'service-ul care a lucrat', 'cât scrie pe certificat; pentru vicii ascunse poate răspunde și după'],
    ])}
<p>Dacă aparatul este încă în garanția vânzătorului, spune-i clientului că poate cere întâi repararea gratuită la magazin. Cei 2 ani sunt pentru vânzare și nu se mută automat pe manoperă. Pentru piesa montată la o reparație plătită nu am găsit un răspuns clar, așa că scrie termenul ei separat.</p>
<h2>Cum alegi durata</h2>
<ul>
<li><strong>Pornește de la furnizor.</strong> Uită-te ce garanție ai tu la piesă. Dacă dai mai mult, diferența o acoperi tu.</li>
<li><strong>Separă piesa de lucrare.</strong> Un ecran și lipirea unei mufe nu au același risc.</li>
<li><strong>Scrie o dată, nu numai „3 luni”.</strong> „Până la 27 martie 2027” nu lasă loc de discuții.</li>
<li><strong>Spune-o înainte.</strong> Termenul de garanție face parte din informațiile despre serviciu (art. 21), deci intră și în <a href="../deviz-reparatie-acord-client/index.html">deviz</a>.</li>
</ul>
<h2>Când clientul se întoarce</h2>
<ol>
<li>Notezi ziua în care ai aflat de problemă. De atunci curg cele 15 zile, chiar dacă te-a sunat înainte să aducă aparatul.</li>
<li>Verifici dacă defectul ține de lucrarea ta sau de piesa ta.</li>
<li>Dacă da, repari fără nicio plată. Transportul, diagnosticarea, demontarea și montarea sunt tot în sarcina ta (art. 17).</li>
<li>Dacă nu, explici în scris ce ai găsit. „S-a stricat altceva” trebuie arătat: o poză sau o măsurătoare ajută.</li>
</ol>
<h2>Ce nu te scapă de răspundere</h2>
<p>O clauză care înlătură sau limitează răspunderea pentru defecte pe care le știai sau trebuia să le știi este nulă (Codul civil, art. 1708 alin. 2, aplicat lucrărilor prin art. 1863). Poți scrie însă limpede ce nu ține de lucrare: o lovitură nouă, contactul cu lichid după predare, o piesă pe care nu ai atins-o.</p>
<p>Nici sfârșitul garanției nu închide mereu discuția: după termen, consumatorul poate cere remedierea pentru vicii ascunse apărute pe durata medie de utilizare (OG 21/1992, art. 12).</p>
<h2>Model de certificat</h2>
<blockquote>
<p><strong>CERTIFICAT DE GARANȚIE nr. ____ din ____, la fișa de service nr. ____</strong></p>
<p>Service: denumirea, CUI, adresa, telefonul. Client: ____<br>Aparat: ____ Serie / IMEI: ____</p>
<p>Lucrarea: ____, garanție până la ____<br>Piesa: ____ (originală / compatibilă / recondiționată), garanție până la ____</p>
<p>În acest termen, defectele lucrării și ale piesei montate se remediază gratuit, în cel mult 15 zile de la anunțul clientului. Transportul, diagnosticarea, demontarea și montarea pentru aceste defecte sunt gratuite. Garanția nu acoperă defecte fără legătură cu lucrarea, de exemplu: ____. Certificatul nu limitează drepturile pe care consumatorul le are prin lege.</p>
<p>Data predării, semnătura service-ului: ____</p>
</blockquote>
<p>Este un model scris de noi, nu un formular oficial.</p>
<h2>Dacă ești clientul</h2>
<p>Cere certificatul la ridicare și citește termenul înainte să pleci. Dacă defectul revine, anunță service-ul în scris și păstrează mesajul: arată ziua de la care se numără cele 15 zile. Ține la un loc fișa, devizul, dovada plății și certificatul. Dacă nu vă înțelegeți, te poți adresa ANPC.</p>
<h2>Cum te ajută BOBO Service</h2>
<p>În <a href="../../index.html">BOBO Service</a> alegi durata pe fiecare piesă și lucrare, iar certificatul iese cu data până la care ține fiecare. Când aparatul se întoarce, deschizi o fișă nouă legată de prima, fără plată și cu termen de cel mult 15 zile. Dacă nu este caz de garanție, scrii motivul și tipărești răspunsul.</p>
<p>Un caz de garanție se lămurește mai ușor dacă starea aparatului era scrisă la intrare. Vezi <a href="../fisa-de-service-model/index.html">modelul de fișă de service</a>.</p>`,
    surse: [OG('art. 12, 13, 17, 21 și 56'), ['OUG nr. 140/2021 privind vânzarea de bunuri, art. 9, pe Portalul Legislativ', 'https://legislatie.just.ro/Public/DetaliiDocument/268151'], CC(1863, 'garanția contra viciilor', 'garantia-contra-viciilor-si-pentru-calitatile-convenite' + ANTREPRIZA), CC(1708, 'limitarea garanției', 'modificarea-sau-inlaturarea-conventionala-a-garantiei-dispozitii-generale-contractul-de-vanzare')],
    citit: `Ordonanțele au fost citite la 25 decembrie 2026, pe Portalul Legislativ. ${CITIT_CC} ${INFORMATIV}`,
  },
  {
    id: 'aparate-neridicate-service', data: '2026-12-27', img: 'service/img/fise.jpg',
    titlu: 'Aparate neridicate din service: ce ai voie să faci și ce nu', scurt: 'Aparate neridicate din service: ce poți face',
    desc: 'Clientul nu își mai ridică aparatul din service? Ce spune art. 1868 din Codul civil: 6 luni, înștiințare scrisă, vânzare și banii rămași ai clientului.',
    lead: 'Raftul cu telefoane uitate crește, iar cineva îți spune că după 30 de zile aparatul este al tău. Codul civil spune altceva.',
    corp: `<h2>Pe scurt</h2>
<ul>
<li>Un aparat neridicat <strong>rămâne al clientului</strong>. Nu devine al tău după 30, 60 sau 90 de zile și nici după 6 luni.</li>
<li>După 6 luni și după o înștiințare scrisă, Codul civil îți dă dreptul să îl <strong>vinzi</strong> (art. 1868).</li>
<li>Din preț oprești reparația și cheltuielile de vânzare. Diferența este a clientului.</li>
<li>Nu îl arunci, nu îl dezmembrezi pentru piese, nu îl dai mai departe.</li>
</ul>
<h2>De când se numără cele 6 luni</h2>
<p>Din ziua stabilită pentru ridicare. Dacă ai terminat mai târziu, de la data terminării.</p>
<p>Un exemplu: ați stabilit ridicarea pe 15 martie și ai terminat la timp. Cele 6 luni se împlinesc pe 15 septembrie. Dacă ai terminat abia pe 2 aprilie, se împlinesc pe 2 octombrie. De aceea, pe <a href="../fisa-de-service-model/index.html">fișa de service</a> trebuie să fie o zi de ridicare, iar data la care ai terminat trebuie notată.</p>
<h2>Pașii, pe rând</h2>
${tabel(['Când', 'Ce faci'], [
      ['În ziua în care este gata', 'anunți clientul în scris și spui cât are de plată'],
      ['În primele luni', 'mai trimiți câteva reamintiri și încerci alt număr sau emailul'],
      ['După 6 luni', 'trimiți înștiințarea scrisă că urmează vânzarea și păstrezi dovada'],
      ['După termenul dat în înștiințare', 'întrebi un avocat, apoi vinzi aparatul la un preț corect, cu acte'],
      ['După vânzare', 'scazi reparația și cheltuielile de vânzare și consemnezi restul, adică depui banii pe numele clientului; întreabă avocatul cum se face'],
    ])}
<p>Legea cere înștiințarea scrisă, dar nu spune câte zile mai aștepți după ea. Noi propunem 30 de zile. Este o alegere prudentă, nu o regulă din lege.</p>
<p>Trebuie să vinzi cu grija cuiva care vinde în numele clientului, nu ca pentru tine. Păstrează anunțul, prețul obținut și actul de vânzare.</p>
<h2>Model de înștiințare</h2>
<blockquote>
<p>Către: ____ (numele și adresa sau emailul clientului)</p>
<p>La data de ____ ați lăsat la service-ul nostru aparatul ____, serie / IMEI ____, cu fișa nr. ____. Lucrarea a fost terminată la ____, iar ridicarea era stabilită pentru ____. V-am anunțat la: ____.</p>
<p>Au trecut 6 luni, iar aparatul nu a fost ridicat. Vă rugăm să îl ridicați până la ____. Aveți de plată ____ lei.</p>
<p>Dacă nu îl ridicați până atunci, îl vom vinde, potrivit art. 1868 din Codul civil. Din preț vom reține prețul lucrării și cheltuielile de vânzare, iar diferența o vom consemna la dispoziția dumneavoastră. Înainte de vânzare, datele din aparat vor fi șterse definitiv. Dacă aveți nevoie de ele, luați legătura cu noi până la data de mai sus.</p>
<p>Data, numele și semnătura: ____</p>
</blockquote>
<p>Trimite-o pe o cale care lasă dovadă, de exemplu scrisoare recomandată cu confirmare de primire. Dacă ai numai un număr de telefon, întreabă avocatul dacă ajunge un mesaj.</p>
<h2>Când nu poți vinde</h2>
<p>Art. 1868 nu se aplică dacă clientul te-a dat în judecată pentru că lucrarea nu a fost făcută sau a fost făcută prost. Dacă a refuzat devizul și aparatul a rămas nereparat, nu este limpede că articolul acoperă cazul. Întreabă un avocat înainte.</p>
<h2>Poți să îl ții până plătește?</h2>
<p>Da, pentru banii datorați <strong>pentru aparatul acela</strong> (Codul civil, art. 2495). Nu îl ții pentru o datorie de pe altă fișă și nici pentru o sumă pe care clientul nu o datorează, de exemplu o creștere de preț neacceptată în scris. Dreptul nu există dacă deținerea este abuzivă sau nelegală (art. 2496). Cât este la tine, ai grijă de el ca un administrator al bunului altuia (art. 2497), deci nu îl folosești și nu îl împrumuți. Dreptul încetează dacă se consemnează suma sau primești o garanție suficientă (art. 2499).</p>
<h2>Taxa de depozitare</h2>
<p>O ceri unui consumator numai dacă era scrisă de la început, cu suma pe zi și ziua de la care curge. Taxele nestipulate inițial nu se datorează (OG 21/1992, art. 10 lit. c). Ține-o rezonabilă față de valoarea aparatului. Art. 1868 vorbește numai despre prețul lucrării și cheltuielile de vânzare: nu opri și depozitarea din prețul obținut fără să întrebi un avocat.</p>
<h2>Datele din aparat</h2>
<p>Telefonul poate avea poze, conturi și mesaje. Nu te uita prin ele. Înainte de vânzare le ștergi. Spune în înștiințare că se vor pierde și întreabă avocatul cum procedezi. Un aparat blocat cu contul clientului nu îl poți vinde ca funcțional.</p>
<h2>Cum strângi mai puține</h2>
<ul>
<li>Cere un avans la reparațiile cu piese scumpe.</li>
<li>Ia și un al doilea contact: alt telefon sau un email.</li>
<li>Anunță în aceeași zi, cu suma și programul tău.</li>
</ul>
<h2>Cum te ajută BOBO Service</h2>
<p><a href="../../index.html">BOBO Service</a> numără zilele de când aparatul este gata, îți pregătește trei reamintiri și înștiințarea scrisă și îți arată pașii din art. 1868. Mesajele le trimiți tu. După vânzare tipărești decontul: prețul, ce ai oprit și ce ai de consemnat.</p>
<p>Vezi și <a href="../deviz-reparatie-acord-client/index.html">devizul și acordul clientului</a>: un preț acceptat în scris înseamnă mai puține aparate lăsate la tine.</p>`,
    surse: [CC(1868, 'vânzarea bunurilor neridicate în termen', 'vanzarea-bunurilor-neridicate-in-termen' + ANTREPRIZA), CC(2495, 'dreptul de retenție', 'notiune-dreptul-de-retentie'), CC(2496, 'excepții', 'exceptii-dreptul-de-retentie'), CC(2497, 'îndatoririle celui care reține bunul', 'indatoririle-celui-care-exercita-dreptul-de-retentie-dreptul-de-retentie'), CC(2499, 'stingerea dreptului de retenție', 'stingerea-dreptului-de-retentie-dreptul-de-retentie'), OG('art. 10')],
    citit: `${CITIT_CC} ${CITIT_OG} ${INFORMATIV}`,
  },
];
