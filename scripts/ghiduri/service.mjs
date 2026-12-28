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
<li><strong>Codul de deblocare scris pe bon.</strong> Bonul circulă. Cere codul numai dacă ai nevoie de el la probe și ține-l separat. Vezi <a href="../date-personale-telefon-dus-la-service/index.html">ce faci cu datele din telefon</a>.</li>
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
<p>Nu știi ce sumă să pui? Vezi <a href="../cum-calculezi-pretul-unei-reparatii/index.html">cum calculezi prețul unei reparații</a>. După reparație urmează <a href="../garantie-reparatie-service/index.html">garanția pentru lucrare și piese</a>.</p>`,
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
<li>Anunță în aceeași zi, cu suma și programul tău. Ai <a href="../mesaje-pentru-clienti-service/index.html">modele de mesaje</a>.</li>
</ul>
<h2>Cum te ajută BOBO Service</h2>
<p><a href="../../index.html">BOBO Service</a> numără zilele de când aparatul este gata, îți pregătește trei reamintiri și înștiințarea scrisă și îți arată pașii din art. 1868. Mesajele le trimiți tu. După vânzare tipărești decontul: prețul, ce ai oprit și ce ai de consemnat.</p>
<p>Vezi și <a href="../deviz-reparatie-acord-client/index.html">devizul și acordul clientului</a>: un preț acceptat în scris înseamnă mai puține aparate lăsate la tine.</p>`,
    surse: [CC(1868, 'vânzarea bunurilor neridicate în termen', 'vanzarea-bunurilor-neridicate-in-termen' + ANTREPRIZA), CC(2495, 'dreptul de retenție', 'notiune-dreptul-de-retentie'), CC(2496, 'excepții', 'exceptii-dreptul-de-retentie'), CC(2497, 'îndatoririle celui care reține bunul', 'indatoririle-celui-care-exercita-dreptul-de-retentie-dreptul-de-retentie'), CC(2499, 'stingerea dreptului de retenție', 'stingerea-dreptului-de-retentie-dreptul-de-retentie'), OG('art. 10')],
    citit: `${CITIT_CC} ${CITIT_OG} ${INFORMATIV}`,
  },
  {
    id: 'cum-calculezi-pretul-unei-reparatii', data: '2026-12-28', img: 'service/img/rapoarte.jpg',
    titlu: 'Cum calculezi prețul unei reparații: ora de lucru, piesa și un exemplu', scurt: 'Calculul prețului unei reparații, cu exemplu',
    desc: 'Cum afli cât te costă o oră de lucru în service, ce adaugi la piesă și cum iese prețul final al unei reparații. Exemplu lucrat, pas cu pas, cu tabele.',
    lead: 'Dacă iei prețul de la vecin, iei și socotelile lui, pe care nu le știi. Cu patru calcule simple afli sub ce sumă lucrezi în pierdere.',
    corp: `<p class="notice">Toate sumele din ghid sunt inventate, ca să se vadă calculul. Nu sunt prețuri de piață. Pune cifrele tale.</p>
<h2>Pe scurt</h2>
<ul>
<li><strong>Costul orei</strong> = cheltuielile unei luni împărțite la orele pentru care chiar plătește cineva.</li>
<li><strong>Tariful orei</strong> = costul orei, plus o rezervă pentru reveniri și câștigul firmei.</li>
<li><strong>Prețul reparației</strong> = piesa adusă la tine + adaosul + tariful orei × timpul lucrat.</li>
<li>La final adaugi TVA, dacă firma ta îl aplică.</li>
</ul>
<h2>Pasul 1: cât costă o lună</h2>
<p>Pune și banii pe care vrei să îi iei tu acasă. Dacă îi lași deoparte, ora pare ieftină, dar lucrezi gratis.</p>
${tabel(['Cheltuiala pe lună', 'Exemplu'], [
      ['Chirie și utilități', '1.900 lei'],
      ['Contabil, telefon, internet, programe', '600 lei'],
      ['Scule și consumabile', '500 lei'],
      ['Omul care lucrează: ce ia acasă, cu tot cu taxe', '6.000 lei'],
      ['<strong>Total</strong>', '<strong>9.000 lei</strong>'],
    ])}
<h2>Pasul 2: câte ore se plătesc</h2>
<p>Un om stă la service 21 de zile a câte 8 ore, deci 168 de ore. Dar răspunde și la telefon, primește aparate, comandă piese și face curat. Să zicem că 100 de ore ajung în reparații plătite. Atunci costul orei este 9.000 : 100 = <strong>90 de lei</strong>.</p>
<p>Numărul acesta schimbă tot:</p>
${tabel(['Ore plătite pe lună', 'Costul unei ore'], [['120', '75 lei'], ['100', '90 lei'], ['70', 'aproape 129 lei']])}
<p>Nu știi câte ore ai? Notează două săptămâni, pe fiecare fișă, ora la care ai început și ora la care ai terminat. Este mai bine decât o presupunere.</p>
<h2>Pasul 3: tariful orei</h2>
<p>Unele aparate se întorc în garanție și le lucrezi fără bani. Altele iau dublul timpului. Mai trebuie să rămână ceva și pentru o sculă nouă. În exemplu adăugăm 10 lei la cei 90. Tariful devine <strong>100 de lei pe oră</strong>.</p>
<h2>Pasul 4: piesa</h2>
<p>Piesa nu te costă numai cât scrie pe factura furnizorului. Adaugă transportul. Dacă firma ta nu este plătitoare de TVA, pui piesa cu TVA cu tot, fiindcă atât ai plătit. Apoi pune un adaos, pentru că tu o comanzi, ții bani blocați în ea și răspunzi de ea. Dacă lucrezi cu piesele tale, răspunzi pentru calitatea lor ca la o vânzare (Codul civil, art. 1857 alin. 2).</p>
<h2>Exemplul întreg: un ecran de telefon</h2>
${tabel(['Rândul', 'Calculul', 'Suma'], [
      ['Ecranul, de la furnizor', '', '200 lei'],
      ['Transportul', '', '15 lei'],
      ['Adaosul la piesă', '20% din 215 lei', '43 lei'],
      ['Manopera', '45 de minute × 100 lei pe oră', '75 lei'],
      ['<strong>Prețul, fără TVA</strong>', '', '<strong>333 lei</strong>'],
    ])}
<p>Din ei, 215 lei merg pe piesă și transport. Rămân 118 lei pentru munca ta, cheltuieli și câștig.</p>
<h2>De ce „piesa ori doi” te păcălește</h2>
<p>Regula pare comodă, dar nu ține cont de timp. Uite aceeași oră de 100 de lei la două lucrări, fără transport:</p>
${tabel(['Lucrarea', 'Piesa', 'Timpul', '„Ori doi”', 'Calculat'], [
      ['Mufă de încărcare lipită', '10 lei', '60 de minute', '20 lei', '112 lei'],
      ['Ecran scump, montat repede', '600 lei', '30 de minute', '1.200 lei', '770 lei'],
    ])}
<p>La mufă ai lucra în pierdere. La ecran ai putea pierde clientul. În ambele cazuri, coloana din dreapta are piesa, 20% adaos și manopera.</p>
<h2>Constatarea se plătește și ea</h2>
<p>Dacă verifici o jumătate de oră și clientul renunță, ai consumat 50 de lei. Poți cere o taxă de constatare, dar o scrii pe <a href="../fisa-de-service-model/index.html">fișa de service</a> de la început. O taxă care nu a fost stabilită inițial nu o poți cere mai târziu unui consumator (OG 21/1992, art. 10 lit. c).</p>
<h2>Cum arăți prețul clientului</h2>
<ul>
<li>Consumatorului îi spui suma finală, cu toate costurile și cu TVA inclus (art. 20 alin. 4).</li>
<li>Tarifele trebuie să fie la vedere, clare și ușor de citit (art. 25). O listă pe perete, cu lucrările dese, te scapă și de întrebări.</li>
<li>Prețul stabilit crește numai cu acordul scris al consumatorului (art. 10 lit. f). Dacă găsești încă un defect, faci <a href="../deviz-reparatie-acord-client/index.html">alt deviz</a> înainte să lucrezi.</li>
</ul>
<h2>Verifică o dată la trei luni</h2>
<ol>
<li>Ia zece fișe încheiate.</li>
<li>La fiecare, scade din preț piesa și transportul, fără TVA.</li>
<li>Adună ce a rămas și împarte la orele lucrate pe toate zece.</li>
<li>Dacă iese sub costul orei tale, schimbi tariful sau renunți la lucrările care te trag în jos.</li>
</ol>
<h2>Cum te ajută BOBO Service</h2>
<p>În <a href="../../index.html">BOBO Service</a> ții tarifele cu preț, garanție și durată, le schimbi pe toate cu un procent și tipărești lista de afișat. O reparație deasă o pui pe fișă dintr-o apăsare, cu tot cu piese și manoperă. În rapoarte vezi venitul, costul pieselor și ce rămâne pe fiecare fișă. Costul orei îl calculezi tu, ca mai sus.</p>
<p>După ce ai prețul, stabilește și <a href="../garantie-reparatie-service/index.html">garanția pentru piesă și pentru lucrare</a>.</p>`,
    surse: [OG('art. 10, 20 și 25'), ['Codul civil, art. 1857, pe Portalul Legislativ', 'https://legislatie.just.ro/Public/DetaliiDocument/175630']],
    citit: `${CITIT_OG} Art. 1857 din Codul civil a fost citit în aceeași zi, tot acolo, în forma afișată, din 2016. ${INFORMATIV} Pentru TVA și taxe, întreabă contabilul.`,
  },
  {
    id: 'mesaje-pentru-clienti-service', data: '2026-12-28', img: 'service/img/mesaj.jpg',
    titlu: 'Mesaje pentru clienții unui service: 8 modele gata de copiat', scurt: 'Mesaje pentru clienți în service: 8 modele',
    desc: 'Modele de mesaje pentru service: aparat primit, piesă întârziată, gata de ridicat, nereparat, reamintire, garanție. Plus ce nu scrii niciodată într-un mesaj.',
    lead: '„Mai durează?” este întrebarea care îți oprește lucrul de zece ori pe zi. Un mesaj trimis la timp o oprește pe ea.',
    corp: `<h2>Ce are un mesaj bun</h2>
<ul>
<li>numele service-ului, în primul rând: clientul nu îți are numărul salvat;</li>
<li>numărul fișei și aparatul;</li>
<li>ce s-a întâmplat și ce are el de făcut;</li>
<li>suma, dacă are ceva de plătit;</li>
<li>o zi sau o oră, nu „în curând”.</li>
</ul>
<h2>Când trimiți</h2>
${tabel(['Momentul', 'De ce contează'], [
      ['La primire', 'clientul are numărul fișei în telefon'],
      ['La un preț nou', 'ai nevoie de acordul lui scris înainte să lucrezi'],
      ['Când se schimbă termenul', 'află de la tine, nu când vine degeaba'],
      ['Când este gata', 'de la anunț, clientul trebuie să vină într-un termen rezonabil să verifice și să ridice lucrarea (Codul civil, art. 1862)'],
      ['Dacă nu vine', 'ai dovada că l-ai anunțat'],
    ])}
<h2>Modelele</h2>
<p>Completezi spațiile și tai ce nu ți se potrivește.</p>
<h3>1. Am primit aparatul</h3>
<blockquote><p>Bună ziua! Sunt ____ de la [service]. Am primit laptopul dumneavoastră, fișa nr. ____. Îl verificăm și vă scriem până ____, cu ce am găsit și cât costă. Până atunci nu aveți nimic de făcut.</p></blockquote>
<h3>2. Am găsit defectul</h3>
<blockquote><p>Bună ziua! [Service], fișa nr. ____. Am găsit: ____. Reparația costă ____ lei în total și este gata până ____. Garanția: ____ luni. Dacă sunteți de acord, răspundeți „Accept ____ lei, fișa ____”. Până la răspuns nu lucrăm.</p></blockquote>
<p>La un consumator, prețul stabilit crește numai cu acordul lui scris (OG 21/1992, art. 10 lit. f). De aceea ceri un răspuns cu suma în el, nu un „ok”. Mai multe în ghidul despre <a href="../deviz-reparatie-acord-client/index.html">deviz și acord</a>.</p>
<h3>3. Piesa întârzie</h3>
<blockquote><p>Bună ziua! [Service], fișa nr. ____. Piesa pentru aparatul dumneavoastră nu a ajuns la timp. Termenul nou este ____. Prețul rămâne ____ lei. Dacă nu mai puteți aștepta, scrieți-ne și găsim împreună o soluție. Ne cerem scuze.</p></blockquote>
<h3>4. Este gata</h3>
<blockquote><p>Bună ziua! [Service], fișa nr. ____. Telefonul este reparat și verificat. Aveți de plată ____ lei. Îl puteți ridica de luni până vineri, între ____ și ____, din str. ____. Vă rugăm să aveți la dumneavoastră bonul de primire.</p></blockquote>
<h3>5. Nu s-a putut repara</h3>
<blockquote><p>Bună ziua! [Service], fișa nr. ____. Din păcate, aparatul nu se poate repara: ____ (motivul, pe scurt). De plată: ____ lei, taxa de constatare scrisă pe fișa semnată la primire. Îl puteți ridica între ____ și ____.</p></blockquote>
<p>Dacă taxa nu era pe fișă, scoți propoziția despre plată.</p>
<h3>6. Prima reamintire</h3>
<blockquote><p>Bună ziua! [Service], fișa nr. ____. V-am scris pe ____ că aparatul este gata. Îl puteți ridica zilnic între ____ și ____. Dacă nu puteți ajunge, spuneți-ne o zi potrivită sau cine vine în locul dumneavoastră.</p></blockquote>
<p>Pentru aparatele rămase luni întregi ai nevoie de altceva decât un mesaj prietenos: vezi <a href="../aparate-neridicate-service/index.html">pașii și înștiințarea scrisă</a>.</p>
<h3>7. Clientul spune că defectul a revenit</h3>
<blockquote><p>Bună ziua! Am primit mesajul dumneavoastră astăzi, ____, despre fișa nr. ____. Vă rugăm să aduceți aparatul până ____. Dacă lucrarea este în garanție și defectul ține de ea sau de piesa noastră, îl reparăm gratuit, în cel mult 15 zile de astăzi. Vă scriem ce am găsit.</p></blockquote>
<p>La un consumator, în garanție, cele 15 zile curg de când ai aflat de problemă (OG 21/1992, art. 13). Data din mesaj te ajută și pe tine, și pe client.</p>
<h3>8. După predare</h3>
<blockquote><p>Bună ziua! Vă mulțumim că ați ales [service]. Garanția este scrisă pe certificatul primit la fișa nr. ____. Dacă apare ceva, scrieți-ne aici, cu numărul fișei.</p></blockquote>
<h2>Ce nu scrii în mesaj</h2>
<ul>
<li><strong>Codul de deblocare sau parole.</strong> Nici dacă ți le-a trimis clientul tot în mesaj: nu le repeta în răspuns.</li>
<li><strong>Ce ai văzut în aparat.</strong> Mesajul poate fi citit de altcineva din casă.</li>
<li><strong>Diagnosticul în limbaj de atelier.</strong> În loc de „scurt pe linia principală”, scrie „o componentă de pe placă s-a ars”.</li>
<li><strong>O ofertă, lângă „aparatul este gata”.</strong> Noi le ținem separat. Trimite reclamă numai cui a fost de acord să o primească.</li>
<li><strong>Amenințări.</strong> „După 30 de zile îl vindem” nici nu este adevărat.</li>
</ul>
<h2>Trei obiceiuri care te ajută</h2>
<ol>
<li>Trimite mesajul în ziua în care se schimbă ceva, chiar dacă vestea nu e bună.</li>
<li>Notează pe fișă data, calea și răspunsul. Dacă ați vorbit la telefon, scrie și asta.</li>
<li>Folosește un singur număr, al service-ului. Conversațiile de pe telefonul unui coleg pleacă odată cu el.</li>
</ol>
<h2>Cum te ajută BOBO Service</h2>
<p><a href="../../index.html">BOBO Service</a> alege textul după starea fișei și îl completează cu datele ei. Îl deschizi în WhatsApp sau în email, iar pentru SMS scanezi un cod cu telefonul. Pe trimite apeși tu. Textele le schimbă administratorul, din program. Programul nu citește răspunsurile: le notezi tu.</p>`,
    surse: [OG('art. 10 și 13'), CC(1862, 'recepția lucrării', 'receptia-lucrarii' + ANTREPRIZA)],
    citit: `Modelele sunt scrise de noi. ${CITIT_OG} ${CITIT_CC} ${INFORMATIV}`,
  },
  {
    id: 'date-personale-telefon-dus-la-service', data: '2026-12-28', img: 'service/img/primire.jpg',
    titlu: 'Duci telefonul la reparat: ce faci cu pozele, codul și conturile', scurt: 'Datele din telefonul dus la service',
    desc: 'Ce faci cu datele din telefon înainte să îl lași la reparat, când are service-ul nevoie de cod și ce reguli ține un atelier serios. Cu listă și model de text.',
    lead: 'În telefon ai pozele, mesajele și banca. La service ajunge tot, nu doar ecranul spart. Prima parte este pentru client, a doua pentru cine repară.',
    corp: `<h2>Pe scurt</h2>
<ul>
<li>Fă o copie a datelor înainte. Orice reparație poate merge prost.</li>
<li>Scoate cartela SIM și cardul de memorie, dacă nu trebuie la probe.</li>
<li>Întreabă de ce este nevoie de cod. De multe ori poți debloca tu, la ghișeu.</li>
<li>Parola contului Google sau Apple nu o dai nimănui.</li>
</ul>
<h2>Înainte să pleci de acasă</h2>
<ol>
<li><strong>Copia.</strong> Pe un calculator sau în contul tău. Deschide câteva poze din copie, ca să vezi că merg.</li>
<li><strong>Aplicațiile cu coduri.</strong> Dacă primești codurile băncii sau ale altor conturi pe telefonul acesta, află cum intri fără el câteva zile.</li>
<li><strong>Cartela și cardul.</strong> Le ții la tine. Dacă defectul este la semnal, service-ul poate proba cu altă cartelă.</li>
<li><strong>Seria sau IMEI-ul.</strong> Le notezi, ca să le compari cu cele de pe <a href="../fisa-de-service-model/index.html">fișa de service</a>.</li>
<li><strong>Codul.</strong> Dacă trebuie să îl lași, pune înainte unul temporar, pe care nu îl folosești nicăieri.</li>
</ol>
<p>Unele telefoane au un mod special pentru service, care ascunde datele cât timp aparatul este la reparat. Caută în Setări „reparare” sau „întreținere” și citește ce scrie producătorul despre modelul tău. Și cu el pornit, copia rămâne necesară.</p>
<p>Te gândești să resetezi telefonul? Merge numai dacă ai deja copia verificată și știi parola contului, care ți se poate cere la repornire.</p>
<h2>Când are nevoie service-ul de cod</h2>
${tabel(['Lucrarea', 'Variante'], [
      ['Ecran, baterie, mufă', 'deblochezi tu la primire și la ridicare, iar probele se fac cu tine de față'],
      ['Cameră, sunet, senzori', 'la fel; dacă probele durează, lași un cod temporar'],
      ['Defect care apare din când în când', 'aici codul chiar ajută; întreabă cine îl vede și când se șterge'],
      ['Probleme de program', 'de obicei este nevoie de acces; fă copia înainte și întreabă dacă se șterge tot'],
      ['Telefon care nu pornește', 'nu mai poți pregăti nimic; spune dacă ai copie și dacă vrei să fie salvate datele'],
    ])}
<p>Poți refuza să lași codul. Service-ul scrie atunci pe fișă ce nu a putut testa. Este corect pentru amândoi: tu știi ce a rămas neverificat.</p>
<h2>La ridicare</h2>
<ul>
<li>Probează telefonul acolo: ecranul, sunetul, camera, încărcarea.</li>
<li>Schimbă codul temporar.</li>
<li>Uită-te dacă au apărut aplicații sau conturi pe care nu le știi.</li>
<li>Întreabă dacă s-a făcut vreo copie a datelor. Dacă da, cere să fie ștearsă și scrie asta pe act.</li>
</ul>
<h2>Dacă ai un service: șapte reguli</h2>
<ol>
<li>Cere codul numai când îți trebuie la probe și spune de ce.</li>
<li>Nu îl scrie pe bon și nici pe eticheta aparatului.</li>
<li>Deschide numai ce ții de probă. Pentru cameră faci o poză nouă și o ștergi. Nu intri în galerie.</li>
<li>Nu copia date fără cererea clientului. Dacă o faci, scrie scopul, unde stă copia și când o ștergi.</li>
<li>Nu fotografia ecranul cu mesaje sau poze pe el. Pentru starea aparatului ajunge ecranul stins.</li>
<li>Șterge codul la predare.</li>
<li>Spune ce se poate pierde înainte să începi.</li>
</ol>
<p>Ultima regulă are temei în lege. Riscurile previzibile fac parte din informațiile despre un serviciu (OG 21/1992, art. 21). Celelalte sunt scrise de noi, ca reguli de atelier. Asta nu înseamnă că sunt facultative: datele clientului sunt protejate și de lege, iar obligațiile firmei după GDPR nu sunt explicate aici.</p>
<h2>Model de text pentru fișă</h2>
<blockquote>
<p>Clientul are copie a datelor: da / nu / nu știe.<br>Cod de deblocare: nu a fost cerut / clientul a refuzat / lăsat numai pentru probe, se șterge la predare.<br>Nu s-a putut testa din lipsa codului: ____</p>
<p>Service-ul nu copiază și nu consultă datele din aparat. Copie cerută de client: nu / da, pentru: ____, ștearsă la data: ____</p>
<p>Clientul a fost informat că, la lucrarea ____, datele se pot pierde. Semnătura clientului: ____</p>
</blockquote>
<p>Scrie numai ce respecți. Un text frumos pe bon nu ajută dacă în atelier codul stă lipit pe carcasă.</p>
<h2>Și aparatele care rămân sau se vând</h2>
<p>Un telefon de împrumut, unul cumpărat pentru revânzare sau unul <a href="../aparate-neridicate-service/index.html">neridicat</a> are datele altcuiva. Înainte să ajungă la alt om, acele date trebuie șterse. La un aparat neridicat îl anunți întâi pe client, în scris.</p>
<h2>Cum te ajută BOBO Service</h2>
<p>În <a href="../../index.html">BOBO Service</a> codul de deblocare este opțional. Nu se tipărește, fiecare deschidere a lui rămâne în jurnal și se șterge din fișă la predare. Poate rămâne în copiile de siguranță făcute înainte. Ce nu ai putut verifica apare pe bon la „Nu s-a putut testa”. La un aparat cumpărat pentru revânzare confirmi că ai șters datele fostului utilizator.</p>`,
    surse: [OG('art. 21')],
    citit: `${CITIT_OG} Ghidul dă reguli de lucru. Nu descrie obligațiile firmei după Regulamentul (UE) 2016/679 (GDPR): pentru ele întreabă un specialist. ${INFORMATIV}`,
  },
];
