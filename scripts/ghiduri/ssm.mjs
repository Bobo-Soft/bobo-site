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
];
