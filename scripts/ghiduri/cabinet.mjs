// Ghiduri BOBO Cabinet, adăugate de scripts/genereaza-ghiduri.mjs. Fapte: textele consolidate din bobo-cabinet/docs/surse.
const COD = ['Codul deontologic al profesiei de psiholog cu drept de liberă practică, forma consolidată cu Hotărârea nr. 4/2023', 'https://legislatie.just.ro/Public/DetaliiDocumentAfis/267043'];
const LEGE = ['Legea nr. 213/2004 privind exercitarea profesiei de psiholog cu drept de liberă practică', 'https://legislatie.just.ro/Public/DetaliiDocumentAfis/52375'];
const H3 = ['Hotărârea nr. 3/2013 a Colegiului Psihologilor din România, cu modificările din Hotărârea nr. 11/2019', 'https://legislatie.just.ro/Public/DetaliiDocument/152041'];
const EXP = ['Standardele pentru activitatea de expertiză psihologică din 1 august 2021, aprobate prin Hotărârea nr. 36/2021 (Monitorul Oficial nr. 838 din 2 septembrie 2021)', 'https://legislatie.just.ro/Public/DetaliiDocumentAfis/245964'];
const NORME = ['Normele metodologice de aplicare a Legii nr. 213/2004, aprobate prin HG nr. 788/2005, art. 9', 'https://legislatie.just.ro/Public/DetaliiDocumentAfis/147885'];
const INFO = 'Textul este informativ și nu ține loc de consultanță juridică.';

export default [
  {
    id: 'consimtamant-informat-psiholog', data: '2026-12-25', img: 'cabinet/img/dosar.jpg',
    titlu: 'Consimțământul informat la psiholog: ce conține și cine semnează pentru minor', scurt: 'Consimțământ informat psiholog: ce conține',
    desc: 'Ce cuprinde consimțământul informat după Codul deontologic al psihologilor, când semnează ambii părinți și ce faci dacă nu îl poți obține în scris.',
    lead: 'Clientul semnează după ce a înțeles, nu înainte. Iată lista din Codul deontologic, regula pentru minori și excepțiile.',
    corp: `<h2>Pe scurt</h2>
<ul>
<li>Îl obții <strong>înainte</strong> de orice serviciu: evaluare, consiliere sau psihoterapie, față în față ori la distanță (pct. 22).</li>
<li>Îl iei în scris ori de câte ori se poate. Dacă nu se poate, notezi în dosar acordul dat oral (pct. 27).</li>
<li>La evaluarea unui minor este nevoie de acordul a cel puțin un părinte sau al reprezentantului legal. La consiliere și psihoterapie, de amândoi, dacă exercită autoritatea părintească în comun.</li>
<li>Clientul se poate retrage oricând.</li>
</ul>
<h2>Ce trebuie să înțeleagă clientul</h2>
<p>Codul (pct. 24) are o listă. O poți folosi ca să îți verifici formularul:</p>
<ul>
<li>scopul și natura activității</li>
<li>responsabilitățile fiecăruia</li>
<li>beneficiile, riscurile și alternativele</li>
<li>când și cum se poate încheia activitatea</li>
<li>dreptul de a refuza sau de a se retrage oricând, fără vreun prejudiciu</li>
<li>dreptul la o a doua opinie de specialitate</li>
<li>limitele confidențialității</li>
<li>frecvența, modul de desfășurare și costurile</li>
<li>cum se colectează, se păstrează, se protejează și se folosesc datele personale</li>
<li>cât timp este valabil consimțământul și cum poate fi retras</li>
</ul>
<p>La psihoterapie și consiliere adaugi forma de psihoterapie, metodele folosite și implicarea unor terți. Dacă ești încă în supervizare, îi spui și asta clientului, cât mai curând (pct. 136).</p>
<h2>Limitele confidențialității, pe înțelesul lui</h2>
<p>Este partea pe care oamenii o semnează cel mai repede și o înțeleg cel mai greu. Codul (pct. 12) cere să vorbești anume despre:</p>
<ul>
<li>obligațiile legale sau etice care te pot face să dezvălui informații</li>
<li>posibilitatea să te consulți cu un coleg</li>
<li>prezența unei alte persoane, de exemplu un interpret sau un membru al familiei, când situația o cere</li>
<li>riscurile, când lucrați prin mijloace electronice</li>
</ul>
<p>Folosește propoziții simple (pct. 25). O încercare bună: roagă clientul să îți spună cu vorbele lui când ai putea fi obligat să dezvălui ceva.</p>
<h2>Cine semnează pentru un minor</h2>
<div class="table-wrap"><table><thead><tr><th>Serviciul</th><th>Al cui consimțământ</th></tr></thead><tbody>
<tr><td>Evaluare psihologică</td><td>cel puțin un părinte sau reprezentantul legal (pct. 27 alin. 3 și pct. 157)</td></tr>
<tr><td>Consiliere și psihoterapie</td><td>ambii părinți, dacă exercită autoritatea părintească în comun (pct. 27 alin. 4)</td></tr>
</tbody></table></div>
<p>Codul prevede și excepții, între care urgențele și serviciile dispuse de instanță (pct. 23, 137 și 154–161). Dacă părinții sunt divorțați, cere documentul în care scrie cine exercită autoritatea părintească. Nu te baza doar pe ce spune unul dintre ei.</p>
<p>Copilul nu semnează în locul părinților, dar cauți să obții și acordul lui, numit în Cod <em>asentiment</em>. Îi explici pe limba lui ce urmează.</p>
<p>Dacă evaluarea s-a făcut doar în prezența unui părinte, scrii în raport că relația copilului cu celălalt părinte nu a putut fi evaluată (pct. 27 alin. 2 și pct. 159). Când lucrezi doar cu acordul unuia dintre părinți, nu îl descrii și nu îl apreciezi pe cel absent (pct. 27 alin. 4).</p>
<p class="notice">Regula cu ambii părinți a intrat în Cod în mai 2023. Dacă formularul tău este mai vechi, verifică-l.</p>
<h2>Când nu se poate înainte</h2>
<p>În urgențe, de exemplu o tentativă de suicid, ajuți întâi, pe cât posibil cu acordul persoanei, și obții consimțământul cât se poate de repede (pct. 23). Când serviciul este impus de lege sau de instanță, consimțământul nu este obligatoriu, dar explici în continuare ce faci și care sunt limitele confidențialității (pct. 31).</p>
<h2>Trei acorduri care se cer separat</h2>
<ul>
<li><strong>Înregistrarea audio sau video</strong>: ai nevoie de permisiune înainte să pornești (pct. 39).</li>
<li><strong>Folosirea înregistrărilor la formare sau supervizare</strong>: alt acord, tot dinainte (pct. 138).</li>
<li><strong>Discuția cu un alt specialist care lucrează cu același client</strong>: numai cu acordul clientului (pct. 16).</li>
</ul>
<p>Informarea despre datele personale (GDPR) este un document cu rolul lui. Ține-o separat de consimțământul pentru serviciul psihologic, ca să fie clar ce a semnat omul.</p>
<h2>Cum te ajută BOBO Cabinet</h2>
<p><a href="../../index.html">BOBO Cabinet</a> are șabloane de acorduri, inclusiv pentru minori, cuplu, grup și ședințe online. Numele și datele se completează singure, iar în dosar vezi ce mai e de semnat. Șabloanele le poți schimba cum vrei. Clientul poate semna și pe ecran, dar aceea este o semnătură electronică simplă, care poate fi contestată: pentru acordurile importante folosește hârtia. Vezi și <a href="../contract-prestari-servicii-psihologice/index.html">ce pui în contract</a>.</p>`,
    surse: [COD],
    citit: `Am citit Codul la 22 decembrie 2026, într-o copie din decembrie 2025 a formei consolidate. Verifică pe copsi.ro dacă s-a schimbat ceva. ${INFO}`,
  },
  {
    id: 'contract-prestari-servicii-psihologice', data: '2026-12-25', img: 'cabinet/img/factura.jpg',
    titlu: 'Contractul de prestări servicii psihologice: ce să cuprindă și unde îl înregistrezi', scurt: 'Contract prestări servicii psihologice: ghid',
    desc: 'Ce pui în contractul de prestări servicii psihologice: părți, obiect, onorariu, confidențialitate și încetare, plus coloanele din registrul contractelor.',
    lead: 'Un contract bun îi spune clientului cât plătește, ce primește și cum se poate opri. Iată clauzele de verificat și registrul în care îl treci.',
    corp: `<h2>De unde pornești</h2>
<p>La cabinetul individual, contractul se încheie între psiholog și beneficiar (Legea nr. 213/2004, art. 14). La o societate civilă profesională, contractul este între beneficiar și societate, oricare dintre psihologi ar lucra efectiv (art. 15).</p>
<p>În actele citate mai jos nu am găsit un model obligatoriu de contract. Am găsit însă reguli care se văd în clauze: onorariul, informarea, confidențialitatea și dreptul de a renunța.</p>
<h2>Client și plătitor nu sunt mereu aceeași persoană</h2>
<p>Codul deontologic face diferența între <strong>beneficiarul direct</strong>, omul cu care lucrezi, și <strong>beneficiarul contractual</strong>, cel care contractează serviciul. Un părinte contractează pentru copil. O firmă contractează pentru angajați.</p>
<p>Când plătește altcineva, scrie clar ce află plătitorul și ce nu. Codul (pct. 32) cere să le explici tuturor rolul tău, relația cu fiecare, cum se folosesc informațiile, limitele confidențialității și, după caz, cine plătește și cum. Le lămurești înainte de consimțământ, nu după prima ședință.</p>
<h2>Clauzele de verificat</h2>
<ol>
<li><strong>Părțile.</strong> Denumirea formei de exercitare, datele ei, numele psihologului și datele atestatului. Apoi datele beneficiarului și, la minori, ale celor care îl reprezintă.</li>
<li><strong>Obiectul.</strong> Ce serviciu oferi: evaluare, consiliere sau psihoterapie. Rămâi la specialitățile din atestatul tău.</li>
<li><strong>Durata și ritmul.</strong> Câte ședințe sau pe ce perioadă, cât ține o ședință, unde are loc ori prin ce mijloc online.</li>
<li><strong>Onorariul.</strong> Suma, când și cum se plătește. Onorariul se negociază liber, dar clientul îl află în avans (pct. 111–113).</li>
<li><strong>Schimbarea prețului.</strong> Codul cere o notificare prealabilă (pct. 114). Scrie cu câte zile înainte o trimiți.</li>
<li><strong>Anularea și absența.</strong> Până când se anulează fără plată și ce se întâmplă după. Spune regula cu voce tare la început, ca să nu fie o surpriză mai târziu.</li>
<li><strong>Confidențialitatea.</strong> Regula și excepțiile prevăzute de lege. Obligația nu este limitată în timp (pct. 10).</li>
<li><strong>Încetarea.</strong> Clientul poate renunța în orice moment (pct. 36). Scrie ce rămâne de plată și ce se întâmplă cu ședințele plătite în avans.</li>
<li><strong>Dacă nu mai poți continua.</strong> În caz de boală sau de lipsă mai lungă, îl ajuți să găsească alt psiholog (pct. 84 și 148).</li>
<li><strong>Semnăturile și data.</strong> Contractul se semnează de psiholog și poartă parafa și ștampila formei de exercitare (Hotărârea nr. 3/2013, art. 1 alin. 4).</li>
</ol>
<h2>Ce nu ai voie să ceri sau să promiți</h2>
<ul>
<li>Nu condiționezi intervenția sau rezultatul ei de favoruri (pct. 111).</li>
<li>Nu accepți cadouri sau recompense peste onorariul convenit (pct. 113).</li>
<li>Nu creezi așteptări nejustificate despre rezultate. Codul o spune despre reclamă (pct. 118), dar e o regulă bună și pentru contract.</li>
</ul>
<h2>Contractul nu înlocuiește consimțământul</h2>
<p>Contractul stabilește înțelegerea dintre părți. <a href="../consimtamant-informat-psiholog/index.html">Consimțământul informat</a> arată că omul a înțeles ce urmează și este de acord. La minori sau când plătește o firmă, pot semna chiar persoane diferite. Le poți înmâna împreună, dar ține-le ca documente separate.</p>
<h2>Unde îl înregistrezi</h2>
<p>Formele independente de exercitare țin un registru al contractelor (Hotărârea nr. 3/2013, anexa nr. 2). În el scrii:</p>
<ul>
<li>numărul și data înregistrării</li>
<li>beneficiarul, persoană fizică sau juridică</li>
<li>numărul și data din evidența beneficiarului, dacă este persoană juridică</li>
<li>obiectul pe scurt, data încheierii și numărul de examinări</li>
<li>observații</li>
</ul>
<p>Toate cele trei registre sunt explicate în <a href="../registre-profesionale-psiholog/index.html">ghidul registrelor profesionale</a>.</p>
<h2>Cum te ajută BOBO Cabinet</h2>
<p>În dosarul clientului din <a href="../../index.html">BOBO Cabinet</a> alegi „Document nou” și șablonul de contract. Numele și datele se completează singure, tu citești, completezi golurile și tipărești cu antetul tău. Registrul contractelor are coloanele din anexă. Șablonul este un punct de plecare: adaptează-l și arată-l unui avocat dacă lucrezi cu firme sau cu sume mari.</p>`,
    surse: [LEGE, COD, H3],
    citit: `Am citit actele la 22 decembrie 2026, în copii arhivate ale formelor consolidate. ${INFO}`,
  },
  {
    id: 'timbru-profesional-psiholog', data: '2026-12-25', img: 'cabinet/img/rapoarte.jpg',
    titlu: 'Timbrul profesional al psihologului: pe ce acte se pune și cum se înregistrează', scurt: 'Timbru profesional psiholog: reguli și acte',
    desc: 'Pe ce acte se pune timbrul profesional al psihologului, unde se lipește, ce scrii în registru, cine îl comandă și ce faci cu timbrele rămase la final de an.',
    lead: 'Avizul emis de un cabinet nu este valabil fără timbru, iar timbrele rămase se arhivează, nu se aruncă. Iată regulile din Hotărârea nr. 3/2013.',
    corp: `<h2>Pe ce acte se pune</h2>
<p>Timbrul este obligatoriu pe actele profesionale, adică pe cele prin care comunici concluziile unei evaluări (art. 5):</p>
<ul>
<li>avizul psihologic</li>
<li>raportul de evaluare psihologică</li>
<li>raportul de expertiză psihologică</li>
<li>alte acte cu concluziile unei evaluări psihologice</li>
</ul>
<p>Consilierea psihologică, inclusiv cea logopedică, și psihoterapia se evidențiază <strong>numai prin înscriere în registre</strong> (art. 3 alin. 2). Pentru o ședință de psihoterapie nu consumi timbru.</p>
<p>Hotărârea are o excepție: psihologii clinicieni angajați în sistemul public de sănătate, pentru actele date beneficiarilor acestuia. Acolo actul poartă antetul și ștampila instituției și parafa psihologului și este însoțit de biletul de externare sau de referatul medical, în original (art. 1 alin. 5 și art. 3 alin. 1).</p>
<h2>Cum îl aplici</h2>
<ol>
<li>Lipești timbrul în <strong>partea dreaptă</strong> a actului.</li>
<li>Pui <strong>peste el</strong> ștampila formei de exercitare.</li>
<li>Semnezi și aplici parafa ta.</li>
<li>Treci actul în registrul actelor profesionale, cu seria și numărul timbrului, în ordinea emiterii.</li>
<li>Dacă timbrul are matcă, o lipești în registru.</li>
</ol>
<p>Un timbru se folosește o singură dată. Folosirea lui la două acte este abatere disciplinară (art. 5 alin. 4).</p>
<h2>Verificarea de zece secunde</h2>
<p>Înainte să dai actul din mână, uită-te după cinci lucruri:</p>
<ul>
<li>timbrul</li>
<li>ștampila peste timbru</li>
<li>parafa și semnătura</li>
<li>numărul din registru</li>
<li>seria și numărul timbrului, trecute în registru</li>
</ul>
<p>Lipsa timbrului, a parafei sau a ștampilei de pe act este abatere disciplinară. La fel este actul neînregistrat, timbrul netrecut în registru sau matca nelipită (art. 9 alin. 2 și 3).</p>
<h2>Cine le comandă și când</h2>
<ul>
<li>Le comandă titularii și psihologii angajați ai formelor independente de exercitare, certificate de Colegiu și active fiscal (art. 8 alin. 1).</li>
<li>Se distribuie doar de Colegiu, prin sistemul lui online de comandă și prin filiale (art. 7 alin. 1 și 2).</li>
<li>Se comandă înainte de începutul lunii în care vrei să le folosești, pentru cel mult o lună calendaristică (art. 7 alin. 3 și art. 8 alin. 5).</li>
<li>Pentru angajați, costul îl suportă forma de exercitare a profesiei (art. 7 alin. 6).</li>
</ul>
<p>Hotărârea nu trece prețul și nici numărul minim sau maxim pe comandă: ele se stabilesc prin dispoziția președintelui Colegiului (art. 8 alin. 4 și art. 9 alin. 5). Verifică-le pe copsi.ro, pentru că se pot schimba.</p>
<h2>Ce faci cu timbrele rămase</h2>
<div class="table-wrap"><table><thead><tr><th>Situația</th><th>Ce spune hotărârea</th></tr></thead><tbody>
<tr><td>Nu le-ai folosit în luna curentă</td><td>le poți folosi până la sfârșitul aceluiași an (art. 9 alin. 1)</td></tr>
<tr><td>A început alt an</td><td>nu se mai folosesc (art. 8 alin. 5)</td></tr>
<tr><td>Vrei să scapi de cele vechi</td><td>nu le distrugi și nu le dai altcuiva; le arhivezi (art. 8 alin. 6)</td></tr>
<tr><td>Un coleg a rămas fără</td><td>nu îi poți da din ale tale; este abatere disciplinară (art. 7 alin. 4)</td></tr>
</tbody></table></div>
<p>De aceea, în decembrie comandă cu grijă. Numără câte acte ai de emis până la final de an, nu câte emiți într-o lună plină. Pune timbrele nefolosite într-un plic cu anul și intervalul de serii pe el.</p>
<h2>Timbrele și contabilitatea</h2>
<p>Cheltuiala cu timbrele și cu registrele este trecută în hotărâre ca materiale consumabile, deductibilă în condițiile legii fiscale (art. 9 alin. 4). Păstrează documentul de plată și întreabă contabilul cum o înregistrezi.</p>
<h2>Cum te ajută BOBO Cabinet</h2>
<p>Din lista de documente a programului <a href="../../index.html">BOBO Cabinet</a> treci un aviz sau un raport în registrul actelor cu „În registru”. Numerele se dau în ordine, iar o greșeală se îndreaptă cu motiv. Timbrul, matca și semnătura beneficiarului rămân pe hârtie, pe registrul tipărit. Programul nu comandă și nu vinde timbre. Vezi și <a href="../registre-profesionale-psiholog/index.html">coloanele registrelor profesionale</a>.</p>`,
    surse: [H3],
    citit: `Am citit forma consolidată a hotărârii la 22 decembrie 2026, într-o copie arhivată în octombrie 2025. Verifică pe legislatie.just.ro sau pe copsi.ro dacă s-a schimbat ceva. ${INFO}`,
  },
  {
    id: 'raport-evaluare-psihologica', data: '2026-12-28', img: 'cabinet/img/dosar.jpg',
    titlu: 'Raportul de evaluare psihologică: structură, exemple de formulări și verificare', scurt: 'Raport de evaluare psihologică: structură',
    desc: 'Cum structurezi un raport de evaluare psihologică: părțile lui, formulări slabe și bune, limitele concluziilor, cui îl dai și ce verifici înainte să semnezi.',
    lead: 'Raportul îl citesc oameni care nu au fost în cameră: un părinte, un medic, o comisie. Iată o structură de lucru și regulile din Codul deontologic care se văd direct în text.',
    corp: `<h2>De unde vine structura</h2>
<p>În actele citate mai jos nu am găsit un formular unic pentru orice raport de evaluare. Pentru <strong>raportul de expertiză</strong>, standardele Colegiului din 2021 recomandă trei părți: introducere, expunere și concluzii (art. 6). Expertiza este alt document, cu reguli mai stricte. Ordinea ei se poate folosi însă și la un raport obișnuit, iar tabelul de mai jos este propunerea noastră, pornită de acolo.</p>
<p>Colegiul Psihologilor are pe <a href="https://www.copsi.ro/" rel="noopener">copsi.ro</a> și un ghid de bune practici despre raportul psihologic. Citește-l înainte să îți fixezi șablonul: noi nu l-am rezumat aici. Dacă instituția care cere raportul are formularul ei, îl folosești pe acela.</p>
<h2>Părțile raportului</h2>
<div class="table-wrap"><table><thead><tr><th>Partea</th><th>Ce scrii</th></tr></thead><tbody>
<tr><td>Cine și când</td><td>datele tale profesionale, datele persoanei evaluate, zilele în care v-ați văzut</td></tr>
<tr><td>Cererea</td><td>cine a cerut evaluarea, în ce scop și la ce întrebare răspunzi</td></tr>
<tr><td>Sursele</td><td>interviu, observație, teste, documente văzute, discuții cu alte persoane</td></tr>
<tr><td>Instrumentele</td><td>denumirea completă a fiecărei probe</td></tr>
<tr><td>Rezultatele</td><td>ce a ieșit la fiecare probă și ce ai observat, legat de întrebare</td></tr>
<tr><td>Concluziile</td><td>răspunsul la întrebare, cu argumente</td></tr>
<tr><td>Limitele</td><td>ce nu ai putut verifica și cât de departe merge concluzia</td></tr>
<tr><td>Recomandările</td><td>pași concreți, adresați cuiva anume</td></tr>
</tbody></table></div>
<h2>Întâi întrebarea, apoi testele</h2>
<p>„Evaluare psihologică la cerere” nu este o întrebare. „Ce îl împiedică pe elev să termine lucrările la timp?” este. Când întrebarea e clară, știi ce probe alegi și ce lași afară. Codul cere să aduni doar date relevante pentru serviciul oferit (pct. 40).</p>
<h2>Cum arată o formulare bună</h2>
<div class="table-wrap"><table><thead><tr><th>Slab</th><th>Mai bun</th></tr></thead><tbody>
<tr><td>Copilul este leneș.</td><td>În cele două ședințe a lucrat singur între 5 și 10 minute, apoi a cerut pauză.</td></tr>
<tr><td>Tatăl este absent.</td><td>Mama relatează că tatăl îl vede de două ori pe lună. Nu am discutat cu tatăl.</td></tr>
<tr><td>Rezultate în limite normale.</td><td>La proba X a obținut scorul Y. După normele din manual, este în zona medie pentru vârsta lui.</td></tr>
<tr><td>Se recomandă sprijin.</td><td>Pentru diriginte: instrucțiuni scurte, date una câte una, timp de o lună, apoi o discuție cu părinții.</td></tr>
</tbody></table></div>
<p>Exemplele sunt inventate. Diferența este mereu aceeași: se vede cine a spus, ce ai măsurat și ce ai dedus tu.</p>
<h2>Limitele se scriu, nu se subînțeleg</h2>
<ul>
<li>Codul cere să precizezi limitele afirmațiilor, concluziilor și recomandărilor (pct. 150).</li>
<li>Dacă nu se cunosc validitatea și fidelitatea probei pentru populația din care face parte clientul, spui ce înseamnă asta pentru rezultat (pct. 152).</li>
<li>Nu îți bazezi recomandările pe teste învechite sau pe date care nu mai folosesc scopului de azi (pct. 166).</li>
<li>Dacă ai evaluat un minor numai în prezența unui părinte, menționezi că relația lui cu celălalt părinte nu a putut fi evaluată (pct. 159).</li>
</ul>
<h2>Cui îl dai</h2>
<p>Persoana evaluată are dreptul la concluziile despre ea (pct. 35) și la explicațiile de care are nevoie ca să le înțeleagă (pct. 168). Codul prevede excepții, de exemplu la evaluările organizaționale. Atunci îi spui asta <strong>înainte</strong> să începi.</p>
<p>Unei terțe persoane îi prezinți rezultatele numai cu acordul celui evaluat, iar documentul cuprinde doar ce este relevant pentru scop. Așa spun normele Legii nr. 213/2004 (art. 9 alin. 2). Același alineat spune că acolo concluziile nu se motivează. Legea poate prevedea și situații în care ești obligat să dezvălui (art. 9 alin. 3). În practică, școala nu are nevoie de același text ca părintele.</p>
<p>De la comunicarea rezultatului, persoana evaluată poate cere în 30 de zile o a doua opinie, cu excepțiile din Cod (pct. 172). Spune-i acest lucru când îi dai raportul.</p>
<h2>Verificarea dinainte de semnătură</h2>
<ol>
<li>Numele, data nașterii și datele ședințelor sunt corecte peste tot. La un raport pornit din altul vechi, caută numele clientului anterior.</li>
<li>Fiecare concluzie are în spate un rezultat sau o observație din text.</li>
<li>Întrebarea de la început a primit răspuns.</li>
<li>Nu a rămas nimic care nu folosește scopului, mai ales despre alte persoane.</li>
<li>Un nespecialist înțelege concluziile.</li>
<li>Actul are timbru, ștampilă, parafă și semnătură și este trecut în registru. Vezi <a href="../timbru-profesional-psiholog/index.html">regulile timbrului profesional</a>.</li>
</ol>
<h2>Cum te ajută BOBO Cabinet</h2>
<p><a href="../../index.html">BOBO Cabinet</a> are un șablon de raport pe care îl schimbi cum vrei. Numele și datele clientului se completează singure, documentul iese cu antetul tău, pe hârtie, în PDF sau în Word, iar cu „În registru” îl treci în registrul actelor. Conținutul îl scrii tu: programul nu interpretează teste și nu formulează concluzii.</p>`,
    surse: [COD, EXP, NORME, H3],
    citit: `Am citit articolele citate la 28 decembrie 2026, în copiile formelor consolidate descărcate la 22 decembrie 2026. Tabelul cu părțile raportului și exemplele sunt propuneri de lucru, nu un model oficial. ${INFO}`,
  },
  {
    id: 'programari-neprezentari-cabinet-psihologie', data: '2026-12-28', img: 'cabinet/img/calendar.jpg',
    titlu: 'Programări și neprezentări la cabinetul de psihologie: o regulă de anulare care se poate aplica', scurt: 'Neprezentări la psiholog: regula de anulare',
    desc: 'Cum scrii regula de anulare la cabinetul de psihologie: termen, sumă, excepții, un model de text, mesaje de reamintire și ce faci când clientul nu vine.',
    lead: 'O oră rămasă goală nu se mai poate vinde. O regulă scrisă din timp te scapă însă de discuția grea de după. Iată cum o formulezi și cum o aplici la fel pentru toți.',
    corp: `<h2>Ce spune Codul deontologic</h2>
<p>În Cod nu am găsit un articol despre neprezentări. Am găsit însă reguli despre bani, care se aplică și aici:</p>
<ul>
<li>clientul află <strong>în avans</strong> condițiile financiare (pct. 113)</li>
<li>suma și felul în care se plătește se stabilesc de comun acord (pct. 112)</li>
<li>onorariul nu este disproporționat față de valoarea serviciului (pct. 115)</li>
<li>o schimbare de onorariu se anunță dinainte (pct. 114)</li>
</ul>
<p>Pe scurt: o regulă pe care clientul o află abia după ce a lipsit pornește greșit. Pune-o în <a href="../contract-prestari-servicii-psihologice/index.html">contract</a> și spune-o cu voce tare la prima întâlnire.</p>
<h2>Cinci decizii de luat înainte să scrii regula</h2>
<ol>
<li><strong>Termenul.</strong> Cu câte ore înainte se anulează fără plată? Alege unul în care chiar mai poți da ora altcuiva.</li>
<li><strong>Weekendul.</strong> La 24 de ore, ședința de luni la 9:00 se poate anula până duminică la 9:00. Dacă nu citești mesaje duminica, scrie „până vineri la ora 14:00”.</li>
<li><strong>Suma.</strong> Toată ședința, o parte sau nimic la prima abatere.</li>
<li><strong>Excepțiile.</strong> Boala, urgențele în familie, drumul blocat. Hotărăște dacă ceri o dovadă. Noi am evita: o adeverință medicală aduce în dosar date de care nu ai nevoie.</li>
<li><strong>Întârzierea.</strong> Ședința se termină la ora stabilită sau se prelungește? După câte minute o socotești neprezentare?</li>
</ol>
<h2>Un model de text</h2>
<p class="notice">„Dacă nu poți ajunge, te rog să mă anunți prin mesaj cu cel puțin 24 de ore înainte. Pentru ședințele de luni, până vineri la ora 14:00. Dacă anunți la timp, nu plătești nimic. Dacă anunți mai târziu sau nu vii, plătești [suma]. Prima dată nu se plătește. Nu se plătește nici în caz de boală sau de urgență. Dacă întârzii, ședința se încheie la ora stabilită. Dacă anulez eu, stabilim altă oră și nu plătești nimic în plus.”</p>
<p>Ultima propoziție contează. O regulă care îl obligă doar pe client pare nedreaptă și se apără mai greu. Pentru textul final din contract, întreabă un avocat.</p>
<h2>Reamintirea: scurtă și discretă</h2>
<p>Unele absențe sunt simple uitări. Un mesaj cu o zi înainte ajută, dar telefonul poate fi citit și de altcineva. Compară:</p>
<ul>
<li><strong>Spune prea mult:</strong> „Vă reamintim ședința de psihoterapie de cuplu de mâine.”</li>
<li><strong>Destul:</strong> „Bună ziua, ne vedem mâine, 14 ianuarie, la 16:00. Dacă nu puteți ajunge, vă rog să îmi scrieți. Ana Popescu”</li>
</ul>
<p>Întreabă clientul, la prima întâlnire, pe ce număr și pe ce cale vrea mesajul. Trimite-l înainte de termenul de anulare, nu după: altfel îi amintești de ședință când nu o mai poate muta gratuit.</p>
<h2>Când clientul nu a venit</h2>
<ol>
<li>Aștepți timpul stabilit în regulă.</li>
<li>Trimiți un mesaj neutru: „V-am așteptat astăzi la 16:00. Sper că sunteți bine. Îmi scrieți când puteți?”</li>
<li>Notezi în dosar data, ora și ce ai trimis. Faptul, nu presupunerea.</li>
<li>Despre bani vorbești separat, după ce ai aflat ce s-a întâmplat.</li>
<li>Dacă ai motive să te temi pentru siguranța lui, regula de anulare nu mai contează. Urmezi ce ați stabilit pentru urgențe și ce prevede legea.</li>
</ol>
<h2>Socotește o dată pe lună</h2>
<p>Fără cifre, pare că „lipsesc mereu”. Un exemplu inventat: 60 de programări într-o lună, 4 anulate la timp, 5 neprezentări.</p>
<ul>
<li>neprezentări: 5 din 60, adică 8,3%</li>
<li>la 200 de lei ședința, 1.000 de lei neîncasați</li>
<li>dacă trei dintre cele cinci sunt luni dimineața, problema poate fi ora, nu regula</li>
</ul>
<p>Ține și o listă scurtă cu cei care pot veni din scurt. O oră eliberată la timp se poate umple.</p>
<h2>Greșeli care strică regula</h2>
<ul>
<li>o aplici unora și altora nu, fără motiv scris</li>
<li>o schimbi fără să anunți</li>
<li>o discuți pe fugă, la ușă, cu următorul client de față</li>
</ul>
<h2>Cum te ajută BOBO Cabinet</h2>
<p><a href="../../index.html">BOBO Cabinet</a> are calendar cu ședințe care se repetă, listă de așteptare și avertisment când două programări se suprapun. Mesajul de reamintire este gata scris, iar tu îl trimiți cu un clic pe WhatsApp sau pe email. Programul nu trimite SMS-uri singur și nu are programări online făcute de client.</p>`,
    surse: [COD],
    citit: `Am citit punctele citate din Cod la 28 decembrie 2026, în copia formei consolidate descărcată la 22 decembrie 2026. Modelul de regulă și mesajele sunt propunerile noastre. ${INFO}`,
  },
  {
    id: 'notite-de-sedinta-psiholog', data: '2026-12-28', img: 'cabinet/img/notite.jpg',
    titlu: 'Notițele de ședință ale psihologului: ce scrii, ce lași afară și un exemplu', scurt: 'Notițe de ședință psiholog: ce scrii',
    desc: 'Cum scrii notițe de ședință utile la consiliere și psihoterapie: ce intră, ce lași afară, un exemplu scurt, corecturi cu dată și unde le ții.',
    lead: 'O notiță bună se citește în două minute înainte de ședința următoare și încă are sens peste cinci ani. Iată ce pui în ea și ce nu.',
    corp: `<h2>Pentru cine scrii</h2>
<p>Întâi pentru tine, săptămâna viitoare. Apoi pentru colegul care ar putea prelua clientul, cu acordul acestuia (Codul deontologic, pct. 43). Însemnările se păstrează cel puțin 10 ani de la încheierea relației profesionale (pct. 42), deci scrie ca să le înțelegi și atunci.</p>
<h2>Șase rânduri care ajung</h2>
<ol>
<li><strong>Datele ședinței:</strong> data, durata, a câta este, în cabinet sau online, cine a fost de față.</li>
<li><strong>Starea de la început:</strong> ce spune clientul că s-a schimbat de data trecută.</li>
<li><strong>Tema de casă:</strong> a făcut-o, în parte sau deloc, și ce a aflat din ea.</li>
<li><strong>Ce ați lucrat:</strong> subiectul și metoda, în una sau două propoziții.</li>
<li><strong>Cum a răspuns:</strong> ce ai observat, nu ce presupui.</li>
<li><strong>Ce urmează:</strong> tema nouă, data următoare, ce vrei să ții minte.</li>
</ol>
<p>Poate cunoști și împărțirea în patru, numită SOAP: ce spune clientul, ce observi tu, cum înțelegi situația, planul. Este același conținut, altfel așezat. Alege o formă și păstreaz-o, ca să poți compara ședințele.</p>
<h2>Exemplu</h2>
<p class="notice">Ședința 5, 14 ianuarie, 50 de minute, în cabinet. Spune că a dormit mai bine, „patru nopți din șapte”. A ținut jurnalul de somn șase zile. Am discutat despre serile în care lucrează până târziu și am stabilit o oră de oprire. A găsit singură două seri în care îi este ușor. A vorbit mai repede când a venit vorba de șef; nu am insistat. Temă: jurnalul și ora de oprire, de două ori. Data viitoare: revin la discuția despre serviciu, dacă vrea.</p>
<p>Clienta este inventată. Observă trei lucruri: cuvintele ei sunt între ghilimele, observația ta este separată, iar planul este concret.</p>
<h2>Fapt, relatare, ipoteză</h2>
<div class="table-wrap"><table><thead><tr><th>Ce este</th><th>Cum scrii</th></tr></thead><tbody>
<tr><td>Observat de tine</td><td>A venit cu 15 minute întârziere. A plâns când a vorbit despre mutare.</td></tr>
<tr><td>Spus de client</td><td>Relatează că soțul nu îi mai vorbește de o săptămână.</td></tr>
<tr><td>Ipoteza ta</td><td>Ipoteză de verificat: evită subiectul ca să nu se certe.</td></tr>
</tbody></table></div>
<p>Dacă le amesteci, peste un an o ipoteză arată ca un fapt.</p>
<h2>Ce lași afară</h2>
<ul>
<li>detalii care nu folosesc serviciului; Codul cere să aduni numai date relevante (pct. 40)</li>
<li>numele complet al altor persoane, când ajunge „sora” sau „un coleg”</li>
<li>etichete și ironii; întreabă-te cum ai citi rândul cu clientul lângă tine</li>
<li>prescurtări pe care le știi doar tu</li>
</ul>
<h2>Ce scrii neapărat</h2>
<ul>
<li><strong>Acordul dat oral</strong>, când nu l-ai putut lua în scris (pct. 27).</li>
<li><strong>O dezvăluire de informații confidențiale</strong>: situația și motivele (pct. 15). Adaugă data, cui ai spus și ce anume.</li>
<li><strong>O discuție despre siguranță</strong>: ce ai întrebat, ce a răspuns, ce ați stabilit, pe cine ai anunțat.</li>
<li><strong>O schimbare de plan</strong> și motivul ei.</li>
</ul>
<h2>Când scrii și cum corectezi</h2>
<p>Scrie în aceeași zi, dacă poți chiar între ședințe: lasă zece minute libere în calendar. Dacă ai scris mai târziu, trece și data la care ai scris.</p>
<p>O greșeală nu o ștergi fără urmă. Adaugi o completare cu dată: „15 ianuarie: ședința a durat 40 de minute, nu 50.” Așa rămâne limpede ce ai știut și când.</p>
<h2>Cuplu, familie, grup</h2>
<p>Hotărăște de la început cine este clientul: persoana, cuplul sau familia. Codul îți cere să o lămurești și cu ei (pct. 140). De asta depinde unde scrii. Ce ți-a spus un partener singur, într-o ședință individuală, notează separat, ca să nu ajungă la celălalt odată cu dosarul comun.</p>
<h2>Unde le ții</h2>
<p>Sub cheie sau criptat, nu în aplicația de notițe a telefonului și nici în conversații. Dacă notezi întâi pe foi volante, ele fac parte din însemnări: le pui în dosar, nu în coș. Vezi <a href="../pastrarea-dosarelor-psiholog/index.html">cât timp se păstrează dosarele</a>.</p>
<h2>Cum te ajută BOBO Cabinet</h2>
<p>În <a href="../../index.html">BOBO Cabinet</a> alegi pagină liberă sau notițe pe secțiuni, cu tema de casă și ce vrei să ții minte pentru data viitoare. După „Încheie notița”, textul nu se mai schimbă, doar se completează, cu dată. Ce ai început și nu ai terminat rămâne ca ciornă. Notițele stau criptate pe calculatorul tău.</p>`,
    surse: [COD],
    citit: `Am citit punctele citate din Cod la 28 decembrie 2026, în copia formei consolidate descărcată la 22 decembrie 2026. Structura notiței și exemplele sunt propuneri de lucru, nu cerințe ale Colegiului. ${INFO}`,
  },
];
