// Ghidurile BOBO SSM. Se publică prin scripts/genereaza-ghiduri.mjs.
// Sursele legale: bobo-ssm/cod/docs/surse/LEGISLATIE.md (forma consolidată de pe Portalul Legislativ, citită la 24.12.2026)
// și legeaz.net (27.12.2026). ATENȚIE: legeaz.net are normele numai până la HG 955/2010 (acolo instruirea are încă minimum 8 ore;
// HG 767/2016 a coborât minimul la 1 oră, iar HG 259/2022 a permis fișa electronică).
const tabel = (cap, randuri) => `<div class="table-wrap"><table><thead><tr>${cap.map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>${randuri.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

const NORME = 'https://legislatie.just.ro/Public/DetaliiDocumentAfis/252029';
const LEGEA = 'https://legislatie.just.ro/Public/DetaliiDocument/244539';
const LZ = 'https://legeaz.net/hg-1425-2006/', LZL = 'https://legeaz.net/legea-319-2006/';
const S = {
  norme: ['Normele metodologice de aplicare a Legii nr. 319/2006, aprobate prin HG nr. 1425/2006, cu modificările până la HG nr. 259/2022, pe Portalul Legislativ', NORME],
  lege: ['Legea securității și sănătății în muncă nr. 319/2006, cu modificările până la Legea nr. 208/2021, pe Portalul Legislativ', LEGEA],
};
const citit = (extra = '') => `Am comparat regulile cu forma consolidată de pe Portalul Legislativ la 24 decembrie 2026. La 27 decembrie 2026 am recitit acolo articolele principale: art. 9, 12, 13, 20 și 21 din lege; art. 15, 16, 20, 21, 23, 33, 49, 51, 53, 80, 80¹, 81, 89, 91, 94, 96, 98, 103 și 141 din norme. Restul articolelor le-am recitit pe legeaz.net, unde textele nu sunt la zi.${extra} Verifică forma în vigoare înainte să te bazezi pe un termen. Ghidul este informativ, nu consultanță juridică.`;

export default [
  {
    id: 'fisa-de-instruire-individuala-ssm', data: '2026-12-27', img: 'ssm/img/fisa.jpg',
    titlu: 'Fișa de instruire individuală SSM: ce conține și la cât timp se face instruirea', scurt: 'Fișa de instruire SSM: conținut, periodicitate',
    desc: 'Ce scrii în fișa de instruire individuală SSM, cine semnează, cât durează instruirea și la cât timp se repetă: 6 luni, 12 luni sau mai devreme.',
    lead: 'Fișa arată cine a fost instruit, când, cât timp și despre ce. Iată ce completezi, cine semnează și când se face următoarea instruire.',
    corp: `<h2>Pe scurt</h2>
<ul>
<li>Fiecare lucrător are fișa lui. Modelul este în Anexa 11 la normele aprobate prin HG 1425/2006.</li>
<li>Instruirea periodică se face la <strong>cel mult 6 luni</strong>. Pentru personalul tehnico-administrativ, la <strong>cel mult 12 luni</strong>.</li>
<li>Fiecare instruire durează <strong>cel puțin o oră</strong>. Durata exactă o stabilește programul de instruire-testare al firmei.</li>
<li>Semnează trei: lucrătorul, cel care a instruit și cel care a verificat. La instruirea la locul de muncă și la cea periodică verifică șeful celui care a instruit.</li>
</ul>
<h2>Cele trei instruiri</h2>
${tabel(['Instruirea', 'Când', 'Cine o face'], [
      ['Introductiv-generală', 'la angajare; și pentru cei detașați, delegați sau puși la dispoziție de un agent de muncă temporară', 'angajatorul care și-a asumat atribuțiile SSM, lucrătorul desemnat, serviciul intern sau cel extern'],
      ['La locul de muncă', 'după prima și la schimbarea locului de muncă', 'conducătorul direct al locului de muncă'],
      ['Periodică', 'la cel mult 6 luni, respectiv 12 luni', 'conducătorul locului de muncă'],
    ])}
<p>La primele două, grupa are cel mult 20 de persoane. Prima se încheie cu un test. Lucrătorul începe efectiv munca numai după ce i s-au verificat cunoștințele de la instruirea la locul de muncă (art. 94 din norme).</p>
<p class="notice">Mai circulă modele și texte vechi cu „minimum 8 ore”. Pentru instruirea SSM, minimul este de o oră de la modificarea din 2016. Cele 8 ore rămân la instructajele de început pentru situații de urgență, care au altă fișă și alte reguli (OMAI 712/2005).</p>
<h2>Când instruiești mai devreme</h2>
<p>Instruirea suplimentară nu așteaptă termenul de 6 sau 12 luni. Art. 98 din norme o cere când:</p>
<ul>
<li>lucrătorul a lipsit peste 30 de zile <em>lucrătoare</em>;</li>
<li>s-au schimbat regulile de securitate sau instrucțiunile proprii ale postului;</li>
<li>lucrătorul revine după un accident de muncă;</li>
<li>se execută lucrări speciale;</li>
<li>apare un echipament nou sau se modifică unul existent;</li>
<li>se schimbă tehnologia ori procedura de lucru.</li>
</ul>
<h2>Ce scrii în fișă</h2>
<ol>
<li><strong>Datele lucrătorului:</strong> numele, marca, domiciliul, data și locul nașterii, calificarea, funcția, locul de muncă, autorizațiile, traseul spre serviciu.</li>
<li><strong>Data și durata</strong> fiecărei instruiri.</li>
<li><strong>Materialul predat,</strong> pe nume. „Instruire SSM” nu spune nimic. Scrie ce ai folosit, de exemplu „instrucțiunea proprie pentru polizor, cu demonstrație”.</li>
<li><strong>Cine a instruit, cine a verificat</strong> și rezultatul verificării.</li>
<li><strong>Semnăturile,</strong> imediat după verificare.</li>
</ol>
<h2>Un exemplu de rând</h2>
${tabel(['Data', 'Durata', 'Materialul predat', 'Semnături'], [
      ['15.01.2027', '1 oră', 'Instrucțiunea proprie nr. 4, scară mobilă; exercițiu de așezare și verificare a scării', 'lucrătorul, șeful de echipă, cel care a verificat'],
    ])}
<p>Dacă lucrătorul nu este tehnico-administrativ, următoarea instruire se face cel mai târziu la 15.07.2027. Exemplul este inventat.</p>
<h2>Pe hârtie sau electronic?</h2>
<p>Din 2022, normele admit și fișa electronică, dar cu condiții: felul semnăturii se stabilește prin regulamentul intern, procedura de semnare electronică se trece în contractul individual de muncă, iar materialele folosite trebuie să poată fi urmărite și păstrate nemodificate. Citește întâi art. 21 din lege și art. 81 din norme. Dacă nu ai pregătit aceste reguli, hârtia semnată de mână este calea simplă.</p>
<h2>Unde se ține</h2>
<p>Fișa stă la conducătorul locului de muncă, împreună cu o copie a ultimei fișe de aptitudini de la medicul de medicina muncii. Pentru lucrătorii altei firme care vin la tine există o fișă colectivă, în două exemplare: unul la tine, unul la angajatorul lor.</p>
<h2>Greșeli ușor de evitat</h2>
<ul>
<li>Semnături strânse pentru tot anul într-o singură zi. Fișa trebuie să arate ce s-a întâmplat.</li>
<li>Același material la șofer și la contabil. Instruirea pornește de la <a href="../evaluarea-riscurilor-plan-de-prevenire/index.html">riscurile fiecărui post</a>.</li>
<li>Post schimbat, fără instruire nouă la locul de muncă.</li>
</ul>
<h2>Cum te ajută BOBO SSM</h2>
<p><a href="../../index.html">BOBO SSM</a> îți arată cine nu este instruit și pentru ce. Treci instruirea o dată pentru o grupă, iar ea ajunge în fișa fiecărui lucrător. Fișele se tipăresc și se semnează de mână. Materialul de instruire îl scrii tu. Programul nu urmărește absențele: după o absență lungă, adaugi tu instruirea suplimentară.</p>
<p>Vezi și <a href="../documente-ssm-firma-mica/index.html">ce documente SSM ține o firmă mică</a>.</p>`,
    surse: [S.norme, S.lege, ['Normele, art. 81-100, pe legeaz.net (forma de până în 2010, cu duratele vechi)', LZ], ['Dispozițiile generale aprobate prin OMAI nr. 712/2005, pentru situații de urgență, pe Portalul Legislativ', 'https://legislatie.just.ro/Public/DetaliiDocument/63057']],
    citit: citit(''),
  },
  {
    id: 'evaluarea-riscurilor-plan-de-prevenire', data: '2026-12-27', img: 'ssm/img/plan-tiparit.jpg',
    titlu: 'Evaluarea riscurilor și planul de prevenire și protecție: cum le faci, pas cu pas', scurt: 'Evaluarea riscurilor SSM și plan de prevenire',
    desc: 'Cum faci evaluarea riscurilor SSM pe fiecare post și cum scoți din ea planul de prevenire și protecție: pași, coloanele din Anexa 7, un exemplu, revizuirea.',
    lead: 'Evaluarea spune ce poate răni sau îmbolnăvi un om la postul lui. Planul spune ce faci, până când și cine răspunde. Al doilea se scrie din prima.',
    corp: `<h2>Pe scurt</h2>
<ul>
<li>Angajatorul trebuie să aibă o evaluare a riscurilor (Legea 319/2006, art. 12) și un plan bazat pe ea (art. 13 lit. b).</li>
<li>Evaluarea se face pe locuri de muncă și posturi, nu o singură dată „pe firmă”.</li>
<li>Legea nu impune o metodă anume. Planul, în schimb, are un conținut minim, în Anexa 7 la norme.</li>
<li>Angajatorul semnează planul.</li>
</ul>
<h2>Evaluarea, în cinci pași</h2>
<ol>
<li><strong>Fă lista posturilor reale.</strong> Dacă vânzătorul descarcă și marfă, scrie asta. Contează munca făcută, nu numai titlul din contract.</li>
<li><strong>Mergi la fața locului</strong> și întreabă omul care lucrează acolo ce îl încurcă și unde a fost cât pe ce să se accidenteze.</li>
<li><strong>Caută pericolele pe patru părți,</strong> cum cere art. 15 din norme (tabelul de mai jos).</li>
<li><strong>Estimează riscul.</strong> O cale folosită des: cât de grav ar fi și cât de probabil este. Ține seama de măsurile care există deja.</li>
<li><strong>Notează ce faci cu el.</strong> Riscurile mari vin primele în plan.</li>
</ol>
${tabel(['Partea', 'Întrebarea', 'Exemplu la un depozit mic'], [
      ['Executantul', 'Este instruit, apt, odihnit?', 'un angajat nou urcă pe scară fără să fi fost instruit'],
      ['Sarcina de muncă', 'Ce i se cere și în ce ritm?', 'ridică manual cutii grele'],
      ['Mijloacele de muncă', 'Ce poate prinde, tăia, electrocuta?', 'scară cu o treaptă slăbită'],
      ['Mediul de muncă', 'Cum sunt lumina, podeaua, zgomotul, aerul?', 'podea udă lângă ușă'],
    ])}
<p>Gândește-te separat la grupurile sensibile la riscuri specifice, de exemplu gravidele și tinerii. Legea cere ca evaluarea să le cuprindă.</p>
<h2>Ordinea măsurilor</h2>
<p>Art. 7 din lege pune întâi evitarea riscului și combaterea lui la sursă. Protecția colectivă trece înaintea celei individuale. Așadar, repari scara înainte să dai o cască. Tot art. 7 spune că măsurile nu se fac pe banii lucrătorilor.</p>
<h2>Ce coloane are planul</h2>
<p>Anexa 7 cere: locul de muncă sau postul, riscurile evaluate, măsurile tehnice, organizatorice, igienico-sanitare și de altă natură, acțiunile pentru realizarea măsurii, termenul, persoana care răspunde și observațiile.</p>
<p>Un exemplu scurt, inventat și fără toate coloanele:</p>
${tabel(['Post', 'Risc', 'Măsura', 'Termen', 'Răspunde'], [
      ['Lucrător depozit', 'cădere de pe scară', 'tehnică: înlocuirea scării', '15.01.2027', 'șeful de depozit'],
      ['Lucrător depozit', 'cădere de pe scară', 'organizatorică: verificarea scărilor la început de lună', '01.02.2027, apoi lunar', 'șeful de depozit'],
      ['Vânzător', 'alunecare pe podea udă', 'tehnică: covor absorbant la intrare', '10.01.2027', 'administratorul'],
    ])}
<p>O măsură bună se poate bifa. „Se va acorda atenție” nu are nici termen, nici sfârșit.</p>
<h2>Când le refaci</h2>
<p>Art. 15 alin. (3) din norme cere revizuirea evaluării cel puțin când:</p>
<ul>
<li>se schimbă tehnologia, echipamentele, substanțele sau amenajarea locului;</li>
<li>s-a produs un eveniment, de exemplu un accident;</li>
<li>ai omis un risc sau a apărut unul nou;</li>
<li>pe post lucrează cineva dintr-un grup sensibil;</li>
<li>se execută lucrări speciale.</li>
</ul>
<p>Planul se revizuiește și el când se schimbă condițiile de muncă, când apar riscuri noi și după un eveniment (art. 46). Lista nu cuprinde un termen fix în ani. O verificare anuală este un obicei bun, dar aceste articole nu o cer.</p>
<h2>Cine le face</h2>
<p>Le face cel care se ocupă de prevenire în firmă: angajatorul care îndeplinește condițiile, lucrătorul desemnat, serviciul intern sau cel extern. Vezi <a href="../cine-se-ocupa-de-ssm-in-firma/index.html">cine se poate ocupa de SSM</a>. Planul se discută cu lucrătorii, cu reprezentanții lor sau cu comitetul de securitate, după caz.</p>
<h2>După ce ai planul</h2>
<p>Actualizezi instrucțiunile proprii și <a href="../fisa-de-instruire-individuala-ssm/index.html">instruiești oamenii</a> pe riscurile găsite. Când o măsură este gata, notezi data. Un plan cu termene trecute și nimic bifat arată că a rămas pe hârtie.</p>
<h2>Cum te ajută BOBO SSM</h2>
<p>În <a href="../../index.html">BOBO SSM</a> pornești de la un model de post sau de la o listă de factori și pui gravitatea și probabilitatea. Programul calculează nivelul. Riscurile peste limita aleasă de tine le treci în plan cu un clic, iar planul se tipărește cu coloanele din Anexa 7. Cotele din modele sunt propuneri. Pe cele adevărate le pui tu, după ce vezi locul de muncă.</p>`,
    surse: [S.norme, S.lege, ['Normele, art. 15 și 46, pe legeaz.net', LZ], ['Legea nr. 319/2006, art. 7, 12 și 13, pe legeaz.net', LZL]],
    citit: citit(),
  },
  {
    id: 'documente-ssm-firma-mica', data: '2026-12-27', img: 'ssm/img/documente.jpg',
    titlu: 'Ce documente SSM trebuie să aibă o firmă mică: lista de verificat', scurt: 'Documente SSM pentru o firmă mică: lista',
    desc: 'Lista documentelor SSM pentru o firmă mică: evaluare, plan, decizii, instrucțiuni, fișe de instruire, avize medicale, registre, cu articolul care le cere.',
    lead: 'Nu există un dosar unic, la fel pentru toate firmele. Există însă acte de bază pe care le ai de pregătit și altele care depind de ce lucrezi.',
    corp: `<h2>Actele de bază</h2>
<p>„Legea” este Legea 319/2006, iar „normele” sunt cele aprobate prin HG 1425/2006.</p>
${tabel(['Documentul', 'La ce folosește', 'Unde scrie'], [
      ['Actul despre autorizarea funcționării din punct de vedere SSM', 'se obține înainte de începerea activității; dacă nu știi ce act ai, întreabă la inspectoratul teritorial de muncă', 'legea, art. 13 lit. c)'],
      ['Dovada că cineva se ocupă de prevenire', 'certificatul angajatorului, decizia de desemnare sau contractul cu un serviciu extern', 'normele, art. 14-20'],
      ['Evaluarea riscurilor', 'pe fiecare post', 'legea, art. 12 alin. (1) lit. a)'],
      ['Planul de prevenire și protecție', 'măsuri, termene, cine răspunde', 'legea, art. 13 lit. b); normele, Anexa 7'],
      ['Instrucțiunile proprii', 'regulile de lucru din firma ta', 'legea, art. 13 lit. e)'],
      ['Fișa postului, cu atribuții SSM', 'ce are de făcut fiecare', 'legea, art. 13 lit. d)'],
      ['Programul de instruire-testare și tematicile', 'cine, cât, la ce interval, despre ce', 'normele, art. 15 și 80'],
      ['Fișele de instruire individuală', 'dovada instruirii', 'normele, art. 81 și Anexa 11'],
      ['Fișele de aptitudine de la medicina muncii', 'dovada că omul este apt pentru post', 'legea, art. 13 lit. j)'],
      ['Evidența accidentelor, a incidentelor periculoase și a bolilor profesionale', 'patru registre pentru accidente și incidente (Anexele 15-18); bolile profesionale se țin separat', 'legea, art. 12 alin. (1) lit. c); normele, art. 141'],
      ['Planul de acțiune în caz de pericol grav și iminent, cu planul de evacuare afișat', 'cine oprește echipamentele, cine anunță, pe unde ies oamenii', 'normele, art. 15 alin. (1) pct. 9 și art. 101-107'],
    ])}
<p>Legea cere și ca omul să fie informat despre riscurile postului <strong>înainte de angajare</strong> (art. 13 lit. h). Păstrează o dovadă semnată, ca să poți arăta că ai făcut-o.</p>
<h2>Actele care depind de firmă</h2>
<ul>
<li><strong>Echipament individual de protecție:</strong> lista pe posturi și fișele de predare, dacă evaluarea arată că trebuie.</li>
<li><strong>Autorizații:</strong> pentru meseriile și utilajele care le cer.</li>
<li><strong>Verificări periodice</strong> ale echipamentelor de muncă.</li>
<li><strong>Zone cu risc ridicat și specific:</strong> evidența lor, dacă există.</li>
<li><strong>Substanțe periculoase:</strong> riscurile lor intră în evaluare, iar regulile de folosire în instrucțiuni.</li>
<li><strong>Fișa de instruire colectivă,</strong> când la tine lucrează oamenii altei firme.</li>
<li><strong>De la 10 lucrători:</strong> cel puțin un reprezentant al lucrătorilor cu răspunderi SSM, iar de la 50, cel puțin doi (normele, art. 53).</li>
<li><strong>De la 50 de lucrători:</strong> comitetul de securitate și sănătate în muncă (normele, art. 57). Inspectorul îl poate cere și sub acest număr.</li>
</ul>
<p>Instruirea pentru situații de urgență (incendii) are reguli și fișe separate. Nu le amesteca în fișa SSM.</p>
<h2>În ce ordine le faci</h2>
<ol>
<li>Verifici că ai actul despre autorizarea SSM, înainte să începi activitatea.</li>
<li>Hotărăști <a href="../cine-se-ocupa-de-ssm-in-firma/index.html">cine se ocupă de SSM</a> și faci actul care o dovedește.</li>
<li>Scrii posturile reale și <a href="../evaluarea-riscurilor-plan-de-prevenire/index.html">evaluezi riscurile</a>.</li>
<li>Scoți din evaluare planul și îi dai termene pe care le poți respecta.</li>
<li>Scrii instrucțiunile proprii și tematicile.</li>
<li>Înainte de angajare, informezi omul despre riscurile postului și îl trimiți la medicina muncii.</li>
<li>Faci instruirile și completezi <a href="../fisa-de-instruire-individuala-ssm/index.html">fișele individuale</a>.</li>
<li>Treci într-un calendar următoarele instruiri, controale medicale și verificări.</li>
</ol>
<h2>Ce verifici înainte de un control</h2>
<ul>
<li>Fiecare om care lucrează azi are fișă de instruire în termen și fișă de aptitudine valabilă.</li>
<li>Posturile din evaluare sunt cele de acum, nu cele de la înființare.</li>
<li>Planul este semnat de angajator, iar măsurile făcute au dată.</li>
<li>Instrucțiunile sunt despre utilajele tale, nu despre ale altcuiva.</li>
<li>Actele se găsesc repede. Legea cere să prezinți inspectorului documentele pe care le solicită (art. 13 lit. m).</li>
</ul>
<p>Un model descărcat este un punct de plecare. Dacă vorbește despre un strung pe care nu îl ai, îl corectezi înainte să îl semnezi.</p>
<p class="notice">Lista nu cuprinde toate obligațiile. Construcțiile, lucrul la înălțime, substanțele chimice și alte activități au reguli proprii. Nu trecem aici sumele amenzilor, fiindcă nu am putut confirma dacă s-au schimbat în 2026.</p>
<h2>Cum te ajută BOBO SSM</h2>
<p><a href="../../index.html">BOBO SSM</a> îți arată ce acte de bază lipsesc, după numărul de lucrători și după cum este organizată prevenirea. Are 29 de șabloane pe care le adaptezi, ține termenele într-un singur loc și tipărește dosarul firmei cu cuprins. Registrele se tipăresc separat. Programul nu garantează rezultatul unui control.</p>`,
    surse: [S.lege, S.norme, ['Legea nr. 319/2006, art. 12 și 13, pe legeaz.net', LZL], ['Normele, art. 14-20, 53, 57 și 80-82, pe legeaz.net', LZ]],
    citit: citit(' Lista este făcută de noi din aceste texte. Nu este o listă oficială a Inspecției Muncii.'),
  },
  {
    id: 'cine-se-ocupa-de-ssm-in-firma', data: '2026-12-27', img: 'ssm/img/dosar.jpg',
    titlu: 'Cine se poate ocupa de SSM în firmă: angajatorul, un lucrător desemnat sau o firmă externă', scurt: 'Cine se ocupă de SSM: tu, angajatul sau extern',
    desc: 'Poți face singur SSM în firma ta? Condițiile pentru angajator până la 9 și 49 de lucrători, lucrătorul desemnat, serviciul extern și ce verifici la contract.',
    lead: 'Depinde de câți lucrători ai, de ce faceți și de ce pregătire ai. Iată regulile din norme și cum alegi, fără să plătești degeaba și fără să rămâi descoperit.',
    corp: `<h2>Pe scurt, după numărul de lucrători</h2>
${tabel(['Lucrători', 'Cine se poate ocupa', 'Normele'], [
      ['până la 9', 'angajatorul, dacă îndeplinește condițiile de mai jos; altfel lucrător desemnat, serviciu intern sau extern', 'art. 16'],
      ['10-49', 'la fel, cu încă o condiție: riscurile găsite să nu poată duce la deces ori invaliditate', 'art. 17'],
      ['50-249', 'lucrător desemnat sau serviciu intern; serviciu intern dacă activitatea este în Anexa 5', 'art. 18'],
      ['peste 250', 'serviciu intern', 'art. 19'],
    ])}
<p>În toate cazurile, ce nu se poate face cu oamenii proprii se dă unui serviciu extern. Serviciul intern este format din angajați ai firmei, cu normă întreagă și cu pregătire SSM.</p>
<h2>Varianta 1: angajatorul, singur</h2>
<p>Până la 9 lucrători inclusiv, trebuie îndeplinite <strong>toate</strong> cele trei condiții:</p>
<ol>
<li>Activitatea firmei nu este în Anexa 5 la norme. Lista cuprinde, de exemplu, lucrări de construcții cu risc de surpare sau de cădere de la înălțime, activități de pază și protecție, explozivi, risc electric la înaltă tensiune.</li>
<li>Angajatorul lucrează efectiv și cu regularitate în firmă.</li>
<li>Angajatorul a urmat un program de pregătire SSM de <strong>cel puțin 40 de ore</strong> și are documentul de absolvire.</li>
</ol>
<p>Se potrivește unui birou, unui atelier mic sau unui magazin unde patronul este prezent zilnic. Câștigi controlul, dar munca rămâne la tine: evaluare, plan, tematici, instruiri, termene.</p>
<h2>Varianta 2: un lucrător desemnat</h2>
<ul>
<li>Îl numești prin <strong>decizie scrisă</strong>.</li>
<li>Trebuie să fie angajatul tău, cu contract individual de muncă <strong>cu normă întreagă</strong> (art. 20). Contabilul extern sau un angajat cu două ore pe zi nu se potrivesc.</li>
<li>Are nevoie de pregătirea cerută de art. 49: liceu cu profil real sau tehnic și un curs SSM de cel puțin 80 de ore.</li>
<li>Activitățile de prevenire se trec în fișa postului.</li>
<li>Are timp și mijloace pentru ele. Legea spune că atribuțiile lui sunt în principal cele SSM, iar altele pot fi cel mult complementare (art. 8 alin. 6).</li>
</ul>
<p>Ultimul punct este uitat des. Un vânzător cu programul plin, numit doar pe hârtie, nu acoperă cerința.</p>
<h2>Varianta 3: serviciul extern</h2>
<p>Este o firmă sau un specialist din afară, care lucrează pe bază de contract și trebuie să aibă <strong>certificat de abilitare</strong>. Înainte să semnezi:</p>
<ol>
<li>Cere copia certificatului de abilitare. Întreabă inspectoratul teritorial de muncă dacă este valabil.</li>
<li>Cere lista scrisă a activităților. Art. 33 din norme cere ca ele să fie trecute în contract, împreună cu modul de colaborare și cu felul în care se rezolvă neînțelegerile.</li>
<li>Întreabă de câte ori vine cineva la fața locului. O evaluare făcută fără să vadă nimeni postul nu descrie firma ta.</li>
<li>Stabilește cine ține termenele și cine te anunță.</li>
<li>Scrie că primești toate actele, inclusiv dacă încheiați colaborarea.</li>
</ol>
<h2>Ce rămâne la tine, orice ai alege</h2>
<p>Contractul cu un serviciu extern nu îl scutește pe angajator de răspundere (legea, art. 6). Tu semnezi planul, dai banii și timpul pentru măsuri și îl anunți pe specialist când angajezi pe cineva, cumperi un utilaj sau are loc un accident.</p>
<p>Instruirea la locul de muncă și cea periodică le face conducătorul locului de muncă, nu firma externă. Vezi <a href="../fisa-de-instruire-individuala-ssm/index.html">cum se completează fișa de instruire</a>.</p>
<h2>Cum alegi</h2>
<ul>
<li><strong>Risc mic, puțini oameni, ești mereu acolo:</strong> cursul de 40 de ore poate fi de ajuns.</li>
<li><strong>Ai un angajat potrivit, cu timp:</strong> îl desemnezi și îl trimiți la curs.</li>
<li><strong>Risc mare, puncte de lucru multe sau lipsă de timp:</strong> serviciu extern, dar ținut aproape.</li>
</ul>
<p>Poți și combina. De exemplu, ai un lucrător desemnat, iar evaluarea riscurilor o dai unui serviciu extern. Orice ai alege, vezi <a href="../documente-ssm-firma-mica/index.html">ce documente trebuie să ai</a> și <a href="../evaluarea-riscurilor-plan-de-prevenire/index.html">cum se face evaluarea</a>.</p>
<h2>Cum te ajută BOBO SSM</h2>
<p>Dacă ții singur evidența sau ai un lucrător desemnat, în <a href="../../index.html">BOBO SSM</a> treci o singură firmă, a ta. Un serviciu extern își poate ține acolo toate firmele. Programul nu dă o abilitare, nu verifică dacă ai pregătirea cerută și nu înlocuiește un serviciu extern, dacă legea îl cere.</p>`,
    surse: [S.norme, S.lege, ['Normele, art. 14-23, 28-36, 49-51 și Anexa 5, pe legeaz.net', LZ], ['Legea nr. 319/2006, art. 6, 8 și 9, pe legeaz.net', LZL]],
    citit: citit(' Condițiile pentru serviciul extern, ca și art. 6 și 8 din lege, le-am citit întregi numai pe legeaz.net.'),
  },
  {
    id: 'accident-de-munca-ce-face-angajatorul', data: '2026-12-28', img: 'ssm/img/registre.jpg',
    titlu: 'Accident de muncă: ce face angajatorul, pas cu pas, și în ce termene', scurt: 'Accident de muncă: pași și termene',
    desc: 'Ce faci în prima oră după un accident de muncă, când anunți inspectoratul, cine cercetează, ce intră în dosar și cum numeri termenele, cu un exemplu pe zile.',
    lead: 'Întâi omul, apoi hârtiile. Dar anunțul la inspectorat nu așteaptă concediul medical și nici până te lămurești cine a greșit.',
    corp: `<h2>În prima oră</h2>
<ol>
<li><strong>Ajuți omul și suni la 112</strong> dacă este nevoie. Oprești ce mai poate răni pe cineva.</li>
<li><strong>Lași locul așa cum este.</strong> Îl schimbi numai dacă altfel s-ar răni cineva sau s-ar agrava starea victimei. Atunci faci poze și schițe, păstrezi obiectele și scrii un proces-verbal cu ce ai mutat (normele, art. 111).</li>
<li><strong>Anunți inspectoratul teritorial de muncă de îndată,</strong> nu mai târziu de 24 de ore de la producere.</li>
<li><strong>Notezi martorii</strong> și ora exactă. Peste două zile fiecare își amintește altceva.</li>
</ol>
<p>Conducătorul locului de muncă, sau oricine știe de accident, îl anunță pe angajator de îndată (legea, art. 26). Spune-le oamenilor dinainte pe cine sună.</p>
<h2>Trebuie anunțat și un accident mic?</h2>
<p>Legea folosește trei cuvinte care se încurcă ușor:</p>
${tabel(['Cuvântul', 'Ce înseamnă (legea, art. 5)'], [
      ['Eveniment', 'cuvântul cel mai larg: accidentul cu vătămări sau deces produs la muncă, accidentul de traseu sau de circulație cu angajați, incidentul periculos, persoana dispărută, cazul în care se bănuiește o boală profesională'],
      ['Accident de muncă', 'cel care duce la incapacitate de cel puțin 3 zile calendaristice, la invaliditate sau la deces'],
      ['Accident ușor', 'răni superficiale, îngrijiri medicale de bază și incapacitate sub 3 zile'],
    ])}
<p>La inspectorat se anunță <strong>evenimentele</strong>, nu numai accidentele de muncă confirmate (art. 27). În ziua aceea nici nu știi câte zile de concediu vor fi. Dacă ai o îndoială, sună la inspectorat.</p>
<p>Asigurătorul pentru accidente de muncă se anunță și el, când se confirmă incapacitatea, invaliditatea sau decesul. Organele de urmărire penală se anunță după caz.</p>
<h2>Ce scrii în comunicare</h2>
<p>Modelul este în Anexa 13 la norme. Pregătește: datele firmei și un telefon, locul, data și ora, datele victimei, ocupația și vechimea, ce s-a întâmplat, cauza presupusă, urmările, spitalul, cine face anunțul. Scrie numai ce știi. „Cauza se cercetează” este un răspuns mai bun decât o presupunere scrisă ca fapt.</p>
<h2>Cine cercetează</h2>
${tabel(['Urmarea', 'Cine cercetează'], [
      ['Incapacitate temporară de muncă', 'angajatorul, printr-o comisie'],
      ['Deces, invaliditate, accident colectiv (cel puțin 3 oameni deodată), incident periculos, persoană dispărută', 'inspectoratul teritorial de muncă'],
      ['Incapacitate temporară, când angajatorul este persoană fizică', 'inspectoratul teritorial de muncă'],
      ['Bănuială de boală profesională', 'autoritatea de sănătate publică'],
    ])}
<p>Dacă printre victime este un cetățean străin, cercetează inspectoratul teritorial de muncă, nu comisia ta (normele, art. 116 și 148).</p>
<p>Comisia se numește de îndată, prin decizie scrisă, și are <strong>cel puțin 3 persoane</strong>. Una este din prevenire: lucrătorul desemnat, serviciul intern sau cel extern. Membrii au pregătire tehnică potrivită și nu pot fi cei care au organizat munca acolo sau care au vreo răspundere în accident. Angajatorul care ține singur SSM-ul firmei nu poate face parte din comisie. El cheamă un serviciu extern (art. 116).</p>
<h2>Termenele, pe un exemplu</h2>
<p>Termenele de mai jos privesc cercetarea făcută de comisia angajatorului. Exemplu inventat: un magazioner cade de pe scară luni, 11 ianuarie 2027, și primește concediu medical. Am numărat zilele lucrătoare începând cu ziua următoare, fără sărbători.</p>
${tabel(['Ce faci', 'Termenul din norme', 'În exemplu'], [
      ['Comunicarea la inspectorat', 'de îndată, cel mult 24 de ore', '11 ianuarie; cel târziu a doua zi, la ora accidentului'],
      ['Închei cercetarea', 'cel mult 10 zile lucrătoare de la producere', '25 ianuarie'],
      ['Trimiți dosarul la avizat', '5 zile lucrătoare de la încheierea cercetării', '1 februarie'],
      ['Inspectoratul îl avizează și îl restituie', 'cel mult 7 zile lucrătoare', '10 februarie'],
      ['Trimiți formularul de înregistrare (FIAM), în 4 exemplare', '3 zile lucrătoare de la primirea avizului', '15 februarie'],
      ['Anunți sfârșitul concediului medical', '5 zile lucrătoare de la încheierea lui', 'după caz'],
    ])}
<p>Dacă ai nevoie de o expertiză, ceri inspectoratului prelungirea, în scris, cu motiv, înainte să treacă cele 10 zile.</p>
<h2>Ce strângi pentru dosar</h2>
<p>Lista întreagă este la art. 122 din norme. Începe cu acestea, fiindcă se găsesc cel mai greu mai târziu:</p>
<ul>
<li>nota de constatare la fața locului, făcută imediat, cu poze și schițe explicate;</li>
<li>declarația accidentatului și declarațiile martorilor;</li>
<li>copia <a href="../fisa-de-instruire-individuala-ssm/index.html">fișei de instruire</a>, a fișei de aptitudine și a contractului de muncă;</li>
<li>certificatele de concediu medical și actele de la spital.</li>
</ul>
<p class="notice">Nu completa acum o instruire care lipsește din fișă. Nota de constatare cuprinde și închiderea fișei, prin barare și semnătură. O semnătură pusă după accident nu te apără, te încurcă.</p>
<h2>După cercetare</h2>
<ul>
<li>Treci accidentul în registrele de evidență (normele, art. 141). Accidentele ușoare și incidentele periculoase au registrele lor.</li>
<li>Refaci <a href="../evaluarea-riscurilor-plan-de-prevenire/index.html">evaluarea riscurilor și planul</a> pentru postul acela.</li>
<li>Când omul se întoarce, îi faci instruirea suplimentară.</li>
</ul>
<h2>Accident pe drum sau un certificat primit târziu</h2>
<p>Accidentul de traseu este accident de muncă dacă omul mergea pe traseul normal, în timpul normal, între casă și muncă. Dacă aduce un certificat medical cu cod de accident de muncă despre care nu știai, îi ceri o declarație scrisă: data, locul, împrejurările. După ea comunici și cercetezi sau, dacă nu are legătură cu munca, o arhivezi cu o copie a certificatului (art. 134).</p>
<h2>Cum te ajută BOBO SSM</h2>
<p>În <a href="../../index.html">BOBO SSM</a> treci felul evenimentului, iar programul îți arată pașii și termenele. Sare peste sâmbete și duminici, dar nu și peste sărbătorile legale. Datele trec din eveniment în registre, care se tipăresc. Programul nu trimite nimic: comunicarea la inspectorat o faci tu.</p>`,
    surse: [S.norme, S.lege, ['Legea nr. 319/2006, art. 5, 13 și 26-32, pe legeaz.net', LZL], ['Normele, art. 108-141, pe legeaz.net (forma de până în 2010)', LZ]],
    citit: 'La 28 decembrie 2026 am citit pe legeaz.net articolele din lege și din norme numite aici. Acolo normele sunt la zi numai până în 2010, iar Portalul Legislativ nu s-a deschis în ziua aceea. Termenul de 24 de ore vine din HG nr. 259/2022, comparată de noi cu Monitorul Oficial la 25 decembrie 2026. Întreabă inspectoratul teritorial de muncă dacă celelalte termene sunt neschimbate. Ghidul este informativ, nu consultanță juridică.',
  },
  {
    id: 'echipament-individual-de-protectie-lista-evidenta', data: '2026-12-28', img: 'ssm/img/eip.jpg',
    titlu: 'Echipamentul individual de protecție: lista pe posturi și fișa de predare', scurt: 'Echipament de protecție: listă și evidență',
    desc: 'Cum faci lista internă de echipament individual de protecție pe posturi, ce scrii în fișa de predare, când înlocuiești și ce faci dacă omul nu îl poartă.',
    lead: 'O cască dată fără listă și fără semnătură se uită repede. Ai nevoie de două foi: ce primește fiecare post și ce a primit fiecare om.',
    corp: `<h2>Pe scurt</h2>
<ul>
<li>Angajatorul asigură echipamentul individual de protecție (EIP) și dă obligatoriu altul nou când cel vechi s-a degradat sau nu mai protejează (Legea 319/2006, art. 13 lit. r și s).</li>
<li>Costul nu se trece la lucrător. Măsurile de securitate nu se fac pe banii lui (art. 7).</li>
<li>Normele cer să identifici ce EIP trebuie la fiecare post, să întocmești necesarul și să urmărești întreținerea și înlocuirea (art. 15 alin. 1 pct. 20 și 21).</li>
<li>În articolele citite nu am găsit un model obligatoriu de fișă de predare. Cel de mai jos este al nostru.</li>
</ul>
<h2>EIP vine ultimul</h2>
<p>Legea pune protecția colectivă înaintea celei individuale. O apărătoare la mașină îi apără pe toți, tot timpul. Ochelarii îl apără numai pe cel care îi poartă, dacă îi poartă. De aceea pornești de la <a href="../evaluarea-riscurilor-plan-de-prevenire/index.html">evaluarea riscurilor</a>, nu de la catalogul magazinului.</p>
<h2>Ce este și ce nu este EIP</h2>
<p>Legea îl definește prin scop: este purtat sau ținut de lucrător ca să îl apere de un risc. Un tricou cu sigla firmei arată bine, dar nu apără de nimic. O vestă reflectorizantă purtată printre stivuitoare are un risc în spate.</p>
<h2>Foaia 1: lista pe posturi</h2>
<p>Pentru fiecare post scrii riscul, partea corpului, echipamentul și caracteristica lui. Un exemplu inventat:</p>
${tabel(['Post', 'Riscul din evaluare', 'Echipamentul', 'Ce verifici când cumperi', 'Se schimbă'], [
      ['Lucrător depozit', 'colete căzute pe picior', 'încălțăminte cu bombeu', 'mărimea fiecărui om, talpă potrivită podelei', 'la uzură; control la 6 luni'],
      ['Lucrător depozit', 'lovire de stivuitor', 'vestă reflectorizantă', 'se vede și după spălări', 'când se decolorează'],
      ['Lăcătuș', 'așchii la polizor', 'ochelari sau vizieră', 'potriviți pentru așchii, compatibili cu ochelarii de vedere', 'la zgâriere'],
      ['Îngrijitor', 'contact cu detergenți concentrați', 'mănuși', 'materialul cerut în fișa cu date de securitate a produsului', 'la rupere sau întărire'],
    ])}
<p>Termenele din ultima coloană sunt alese de noi, ca exemplu. Le stabilești tu, după instrucțiunile producătorului și după cum se uzează la tine. „Mănuși” singur nu ajunge: cele pentru tăiere nu opresc substanțele, iar cele pentru substanțe nu opresc cuțitul.</p>
<h2>Înainte să cumperi mult</h2>
<ol>
<li>Citești în instrucțiunile producătorului pentru ce risc este făcut echipamentul.</li>
<li>Ceri instrucțiunile în română și le păstrezi.</li>
<li>Îi lași pe doi sau trei oameni să îl poarte o zi de lucru.</li>
<li>Verifici dacă merg împreună: casca, viziera și antifoanele se pot încurca una pe alta.</li>
</ol>
<h2>Foaia 2: fișa de predare</h2>
<p>O fișă pentru fiecare lucrător, cu numele, postul și mărimile. Sub ele, câte un rând la fiecare predare:</p>
${tabel(['Data', 'Echipamentul', 'Buc.', 'Motivul', 'Verificare', 'Semnătura'], [
      ['11.01.2027', 'bocanci cu bombeu, mărimea 43', '1 pereche', 'angajare', '11.07.2027', 'a primit'],
      ['02.03.2027', 'mănuși contra tăierii, mărimea 9', '1 pereche', 'înlocuire: tăiate în palmă', 'la uzură', 'a primit'],
    ])}
<p>Motivul este coloana utilă. Dacă mănușile se taie în fiecare lună, poate că nu sunt cele potrivite sau trebuie schimbat felul în care se lucrează.</p>
<p>La <a href="../fisa-de-instruire-individuala-ssm/index.html">instruirea la locul de muncă</a> arăți cum se îmbracă, cum se verifică și unde se ține echipamentul. Semnătura arată că omul l-a primit, nu că știe să îl folosească.</p>
<h2>Când îl înlocuiești mai devreme</h2>
<ul>
<li>este rupt, crăpat, deformat sau nu se mai închide bine;</li>
<li>a trecut termenul dat de producător;</li>
<li>a fost într-un accident sau a primit o lovitură puternică;</li>
<li>omul și-a schimbat postul și are alte riscuri.</li>
</ul>
<p>Termenul din listă este cel mai târziu moment, nu o scuză. O cască lovită se schimbă azi, chiar dacă „mai are” patru luni.</p>
<h2>Ce faci dacă omul nu îl poartă</h2>
<p>Lucrătorul are obligația să folosească echipamentul corect și să îl pună la loc după folosire (legea, art. 23). Întâi întreabă de ce nu îl poartă. De multe ori este mic, se aburește sau îl încurcă. Schimbi ce se poate schimba și refaci instruirea. Dacă refuză în continuare, urmezi regulamentul intern. Șeful care intră fără cască anulează orice instruire.</p>
<h2>Verificarea de luni dimineață</h2>
<ol>
<li>Fiecare post din firmă are rând în listă?</li>
<li>Fiecare om are fișă semnată pentru ce scrie la postul lui?</li>
<li>Alege trei oameni și uită-te la echipament, nu la hârtie.</li>
<li>Ai rezerve pentru mărimile folosite?</li>
</ol>
<h2>Cum te ajută BOBO SSM</h2>
<p>În <a href="../../index.html">BOBO SSM</a> scrii o dată ce primește fiecare post și la câte luni se schimbă. Programul îți arată cui îi lipsește ceva și ce trebuie înlocuit. „Predă ce lipsește” face predările pentru toți deodată, iar fișele se tipăresc pentru semnat. Alegerea echipamentului rămâne a ta.</p>
<p>Vezi și <a href="../documente-ssm-firma-mica/index.html">ce documente SSM ține o firmă mică</a>.</p>`,
    surse: [S.lege, S.norme, ['Legea nr. 319/2006, art. 5, 7, 12, 13 și 23, pe legeaz.net', LZL], ['Normele, art. 15, pe legeaz.net (forma de până în 2010)', LZ], ['HG nr. 1048/2006, republicată în 2022, cerințele minime pentru folosirea echipamentelor individuale de protecție, pe Portalul Legislativ (de citit în completare)', 'https://legislatie.just.ro/Public/DetaliiDocumentAfis/253674']],
    citit: 'La 28 decembrie 2026 am citit pe legeaz.net articolele din lege și din norme numite aici; acolo textele nu sunt la zi. Portalul Legislativ nu s-a deschis în ziua aceea, așa că ghidul nu redă cerințele din HG nr. 1048/2006. Citește-o înainte să închei lista. Listele, termenele și fișa sunt exemple făcute de noi. Ghidul este informativ, nu consultanță juridică.',
  },
];
