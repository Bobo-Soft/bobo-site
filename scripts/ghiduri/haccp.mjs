// Ghidurile BOBO HACCP. Se publică prin scripts/genereaza-ghiduri.mjs.
// Sursele legale: haccp-cercetare/lege-citita.md și bobo-haccp/docs/surse/LEGISLATIE.md (texte deschise la 24 și 25.12.2026).
// Fără cifră legală: gătire 70/75 °C, 63 °C, frigider 4 °C în general, câte citiri pe zi, durata de păstrare a registrelor. Nu le trece ca lege.
const tabel = (cap, randuri) => `<div class="table-wrap"><table><thead><tr>${cap.map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>${randuri.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const RO = 'https://legislatie.just.ro/Public/DetaliiDocument/', UE = 'https://eur-lex.europa.eu/legal-content/RO/TXT/?uri=';
const S = {
  r852: (t) => [`Regulamentul (CE) nr. 852/2004, ${t}`, UE + 'CELEX:02004R0852-20210324'],
  com: ['Comunicarea Comisiei 2022/C 355/01 despre sistemele de siguranță a alimentelor (ghid, nu lege)', UE + 'CELEX:52022XC0916(01)'],
  o976: (t) => [`Normele de igienă aprobate prin Ordinul MS nr. 976/1998, ${t}`, RO + '116283'],
  h857: (t) => [`HG nr. 857/2011, ${t}`, RO + '269024'],
};
const CITIT = 'Actele au fost citite de noi la 24 și 25 decembrie 2026, pe EUR-Lex și pe Portalul Legislativ, la articolele numite aici.';
const INFO = 'Legea se schimbă: verifică textul în vigoare. Ghidul este informativ, nu consultanță juridică.';

export default [
  {
    id: 'plan-haccp-restaurant-mic', data: '2026-12-27', img: 'haccp/img/plan-pericole.jpg',
    titlu: 'Planul HACCP pentru un restaurant mic, pas cu pas', scurt: 'Plan HACCP pentru restaurant mic, pe pași',
    desc: 'Cum faci planul HACCP al unui restaurant mic: etapele, pericolele, punctele critice, limitele și un exemplu completat. Ce cere legea și ce alegi tu.',
    lead: 'Un plan bun descrie bucătăria ta, nu una din internet. Îl începi cu un drum prin bucătărie, cu o foaie și un pix.',
    corp: `<h2>Pe scurt</h2>
<ul>
<li>Legea cere proceduri permanente bazate pe principiile HACCP (Regulamentul 852/2004, art. 5).</li>
<li>Nu cere un număr de pagini și nici un număr minim de puncte critice.</li>
<li>Același regulament nu dă <strong>nicio temperatură în cifre</strong>. Limitele le alegi tu și scrii de unde vin.</li>
<li>Când schimbi un produs, un proces sau o etapă, revizuiești planul.</li>
</ul>
<h2>Pasul 1: cine și ce</h2>
<p>Scrii cine face planul, ce gătești și cine mănâncă la tine. Grupează felurile după cum se lucrează: reci, gătite și servite pe loc, gătite și răcite. Notează separat dacă servești copii mici, bătrâni sau bolnavi.</p>
<h2>Pasul 2: etapele, așa cum se întâmplă</h2>
<p>De exemplu: recepție, depozitare la rece, decongelare, pregătire, gătire, menținere la cald, servire. Dacă răcești ciorba pentru a doua zi, răcirea și reîncălzirea sunt etape. Mergi apoi prin bucătărie cu lista și corecteaz-o.</p>
<h2>Pasul 3: baza de igienă</h2>
<p>Curățenia, dăunătorii, apa, sănătatea personalului, furnizorii, alergenii, frigiderele. Acestea se numesc programe preliminare sau bune practici. Dacă ele nu merg, restul planului rămâne pe hârtie.</p>
<h2>Pasul 4: pericolele</h2>
<p>La fiecare etapă întrebi ce poate îmbolnăvi sau răni un client: bacterii, substanțe chimice, corpuri străine, alergeni. Ghidul Comisiei Europene dă note de la 1 la 4 pentru probabilitate și pentru gravitate. Nivelul de risc se ia dintr-un tabel, de la 1 la 7. <strong>Notele nu se înmulțesc.</strong> Același rezultat îl ai dacă le aduni și scazi 1.</p>
${tabel(['Nivel', 'Ce faci, după ghid'], [
      ['1-2', 'Ajung bunele practici.'],
      ['3-4', 'Te întrebi dacă ajung bunele practici. Dacă nu, faci un program preliminar operațional: o măsură anume, urmărită.'],
      ['5-7', 'Treci etapa prin arborele de decizie. Poate fi punct critic, dar nu este automat.'],
    ])}
<h2>Pasul 5: punctele critice</h2>
<p>Punctul critic de control (PCC) este etapa în care ții pericolul sub control și după care nu mai ai unde să repari. Varianta simplă a arborelui întreabă, pe scurt:</p>
<ol>
<li>Dacă pierzi controlul aici, se poate îmbolnăvi sau răni cineva? Dacă nu, nu este PCC.</li>
<li>Există o etapă ulterioară care rezolvă pericolul? Dacă da, te uiți la aceea.</li>
<li>Este etapa gândită să elimine pericolul sau să îl scadă destul? Dacă da, este PCC sau program preliminar operațional. Dacă nu, schimbi etapa, procesul sau produsul.</li>
</ol>
<p><strong>Zero puncte critice poate fi un rezultat corect</strong>, dacă ai făcut analiza și ai scris de ce ajung celelalte măsuri. La fel, cinci PCC puse „ca să fie” nu fac planul mai bun.</p>
<h2>Pasul 6: limita, măsurarea și ce faci la abatere</h2>
<p>Un exemplu inventat, pentru piept de pui la grătar:</p>
${tabel(['Ce scrii', 'Exemplu'], [
      ['Etapa și pericolul', 'gătire; Salmonella rămasă în mijlocul bucății'],
      ['Riscul', 'probabilitate 2, gravitate 4, deci nivel 5: treci prin arbore'],
      ['Decizia', 'PCC în acest exemplu; la tine poate ieși altceva'],
      ['Limita', '75 °C în centrul bucății celei mai groase, <strong>ca regulă a casei</strong>'],
      ['Cum și cine', 'bucătarul de serviciu, cu termometru cu sondă curățat, la fiecare tranșă'],
      ['La abatere', 'gătești mai departe și măsori din nou; ce nu ajunge la limită nu se servește'],
      ['Unde scrii', 'registrul de gătire: ora, valoarea, ce ai făcut, semnătura'],
    ])}
<h2>Ce temperaturi sunt din lege și care nu</h2>
${tabel(['Valoarea', 'De unde vine'], [
      ['Mâncare caldă până la servire: minimum 60 °C', 'lege: Ordinul MS 976/1998, art. 37 lit. c)'],
      ['Preparate reci până la servire: maximum 8 °C', 'lege: același articol'],
      ['Ulei la prăjit cartofi: sub 175 °C', 'lege: Regulamentul (UE) 2017/2158, pentru acrilamidă'],
      ['Gătire la 70 sau 75 °C în centru', 'practică și ghiduri; nu am găsit cifra în lege'],
      ['Menținere la cald la 63 °C', 'practică și ghiduri; pragul din ordin este 60 °C'],
      ['Răcire în atâtea ore', 'legea spune „cât este posibil, imediat”, fără ore'],
    ])}
<h2>Pasul 7: verifici și păstrezi</h2>
<p>Din când în când verifici dacă planul chiar se aplică: te uiți la un bucătar cum măsoară, compari termometrele, citești registrele. Documentele le ții la zi. Vezi <a href="../registre-haccp-unitate-mica/index.html">ce registre îți trebuie</a> și <a href="../grafic-temperatura-frigider/index.html">cum ții graficul de temperatură</a>.</p>
<h2>Trebuie aprobat planul?</h2>
<p>În lista de acte pentru înregistrarea la DSVSA din Ordinul ANSVSA 111/2008, art. 19, planul HACCP nu apare. El trebuie însă să existe și să fie aplicat, iar inspectorul îl poate cere. Ferește-te de cine îți vinde un „plan aprobat”.</p>
<h2>Cum te ajută BOBO HACCP</h2>
<p><a href="../../index.html">BOBO HACCP</a> pornește de la un model după felul unității și te duce prin zece pași. Lângă fiecare limită propusă scrie dacă vine din lege, dintr-un ghid sau este o valoare prudentă propusă de noi. Dacă nu iese niciun punct critic, îți cere să scrii de ce. Modelul îl verifici și îl potrivești tu, iar răspunderea rămâne a unității.</p>`,
    surse: [S.r852('art. 5 și Anexa II'), S.com, S.o976('art. 37'), ['Regulamentul (UE) 2017/2158 privind acrilamida, Anexa II partea A', UE + 'CELEX:32017R2158'], ['Norma aprobată prin Ordinul ANSVSA nr. 111/2008, art. 19', RO + '269911']],
    citit: `${CITIT} La Regulamentul 2017/2158 am citit textul de bază, fără modificările ulterioare. Exemplul este inventat. ${INFO}`,
  },
  {
    id: 'grafic-temperatura-frigider', data: '2026-12-27', img: 'haccp/img/fisa-luna.jpg',
    titlu: 'Graficul de temperatură la frigider: ce cere legea și cum îl completezi', scurt: 'Grafic de temperatură la frigider: ce scrii',
    desc: 'Graficul de temperatură la frigider: ce cere legea, câte citiri faci pe zi, ce limită pui, un model de fișă și ce scrii când frigiderul s-a încălzit.',
    lead: 'Legea cere să înregistrezi temperatura din frigider. Ora citirii, numărul de citiri și forma fișei le hotărăști tu.',
    corp: `<h2>Pe scurt</h2>
<ul>
<li>Temperatura din spațiile frigorifice <strong>se înregistrează</strong>: Ordinul MS 976/1998, art. 11 alin. (3).</li>
<li>Ordinul <strong>nu spune de câte ori pe zi</strong>. „De două ori pe zi” este un obicei bun, nu un articol de lege.</li>
<li>Lipsa controlului și a înregistrării se amendează: 3.000-6.000 lei la firme, după HG 857/2011, art. 42 lit. i).</li>
<li>Nu am găsit în textele citite un formular oficial. Îți faci fișa ta.</li>
</ul>
<h2>Ce limită pui</h2>
<p>Mulți scriu 4 °C pe toate frigiderele „că așa e legea”. Nu este așa. Limita depinde de ce ții înăuntru:</p>
${tabel(['Ce ții la rece', 'Limita', 'De unde vine'], [
      ['Produse perisabile cumpărate', 'temperatura dată de furnizor', 'lege: Ordinul 976, art. 33 alin. (3)'],
      ['Preparate reci, până la servire', 'maximum 8 °C', 'lege: Ordinul 976, art. 37 lit. c)'],
      ['Carne crudă, când ai o singură încăpere pentru materii prime', 'maximum 4 °C, în compartiment separat', 'lege: Ordinul 976, art. 38 lit. b)'],
      ['Probe de mâncare de la grupuri organizate', '4 °C, 48 de ore, în spațiu frigorific numai pentru probe', 'lege: Ordinul 976, art. 37 lit. e)'],
      ['Pește proaspăt', 'aproape de gheața care se topește', 'lege: Regulamentul 853/2004, Anexa III'],
      ['Produse congelate', 'cea de pe etichetă, de obicei -18 °C', 'eticheta producătorului'],
      ['Orice alt frigider: 0-4 °C', 'țintă aleasă de tine', 'bună practică'],
    ])}
<p>Dacă într-un frigider stau mai multe produse, limita o dă cel mai pretențios. Uită-te pe etichete: „a se păstra la 0-4 °C” bate limita ta de 8 °C.</p>
<h2>Model de fișă</h2>
<p>O foaie pe lună pentru fiecare aparat. Sus scrii unitatea, aparatul, luna și limita. Dedesubt, câte un rând la fiecare citire. Valorile sunt inventate:</p>
${tabel(['Data', 'Ora', 'Temperatura', 'Ce ai făcut dacă e peste limită', 'Cine'], [
      ['3', '08:10', '3,4 °C', '', 'M.P.'],
      ['3', '21:40', '3,9 °C', '', 'A.D.'],
      ['4', '08:05', '9,2 °C', 'Ușă rămasă întredeschisă. Produsele măsurate: 8-9 °C, durată necunoscută, aruncate. Remăsurat la 09:15: 4,1 °C', 'M.P.'],
    ])}
<p>Rândul din data de 4 este cel mai util din toată foaia. Arată că cineva s-a uitat și a făcut ceva.</p>
<h2>Când și cum măsori</h2>
<ul>
<li><strong>Dimineața, înainte să umbli în frigider.</strong> Afli ce s-a întâmplat peste noapte.</li>
<li><strong>Seara, la închidere.</strong> Afli dacă aparatul a făcut față zilei. Două citiri sunt o alegere sănătoasă pentru o bucătărie mică.</li>
<li><strong>Cu un termometru ținut înăuntru</strong>, nu numai după afișajul de pe ușă. Compară-le din când în când.</li>
<li><strong>Scrii pe loc.</strong> O foaie cu 3 °C în fiecare zi, cu același pix, nu convinge pe nimeni și nu te ajută.</li>
</ul>
<p>Unele ghiduri europene admit ca firmele mici să noteze numai abaterile. În România nu te baza pe asta la frigidere: ordinul cere înregistrarea temperaturii.</p>
<h2>Frigiderul este prea cald. Ce faci?</h2>
<ol>
<li>Măsori din nou și verifici ușa, garnitura, gheața de pe evaporator și priza.</li>
<li>Măsori <strong>produsul</strong>, nu doar aerul.</li>
<li>Te uiți la ultima citire bună. Atât de mult poate să fi durat.</li>
<li>Muți marfa în alt aparat. Ce nu poți judeca sigur nu servești.</li>
<li>Scrii valoarea reală, ce ai făcut cu produsele și citirea de după.</li>
</ol>
<p>Pașii aceștia sunt bună practică. Pune-i pe scurt și în <a href="../plan-haccp-restaurant-mic/index.html">planul HACCP</a>, ca toți să facă la fel.</p>
<h2>Ai uitat o zi?</h2>
<p>Lasă golul sau notează că nu s-a măsurat. Nu inventa o valoare. Un gol explicat se poate discuta, o cifră inventată îți strică toată foaia.</p>
<h2>Cât păstrezi foile</h2>
<p>Regulamentul 852/2004 spune „o perioadă de timp rezonabilă”, fără luni sau ani. Alegi un termen, îl scrii în plan și îl respecți. Pentru celelalte foi vezi <a href="../registre-haccp-unitate-mica/index.html">registrele unei unități mici</a>.</p>
<h2>Cum te ajută BOBO HACCP</h2>
<p>În <a href="../../index.html">BOBO HACCP</a> scrii temperaturile pe ecranul „Azi” sau pe telefon, în foaia zilei. Dacă valoarea trece de limită, programul nu o salvează până nu scrii ce ai făcut. Numărul de citiri și limitele le pui la fiecare aparat. Fișa lunii iese pe hârtie, iar pentru zilele fără calculator tipărești foi goale. Programul nu măsoară el temperatura și nu te sună când se strică frigiderul.</p>`,
    surse: [S.o976('art. 11, 33, 37 și 38'), S.h857('art. 42 lit. i)'), S.r852('art. 5 și Anexa II'), ['Regulamentul (CE) nr. 853/2004, Anexa III, secțiunea VIII', UE + 'CELEX:02004R0853-20260507'], S.com],
    citit: `${CITIT} La Ordinul 976/1998 nu apare pe portal nicio abrogare, dar asta este un indiciu, nu un certificat. HG 857/2011 am citit-o în forma din 7 noiembrie 2023; există o formă din 21 martie 2025, pe care nu am citit-o. ${INFO}`,
  },
  {
    id: 'lista-14-alergeni-meniu', data: '2026-12-27', img: 'haccp/img/alergeni.jpg',
    titlu: 'Lista celor 14 alergeni și cum îi scrii în meniu', scurt: 'Cei 14 alergeni: lista și afișarea în meniu',
    desc: 'Lista celor 14 alergeni din Regulamentul 1169/2011, unde se ascund în bucătărie și cum se scriu în meniu, la raft și online, după Ordinul ANPC 163/2021.',
    lead: 'Pentru un client alergic, rândul cu alergeni este partea cea mai importantă din meniu. Iată lista și felul în care o cere legea scrisă.',
    corp: `<h2>Pe scurt</h2>
<ul>
<li>Alergenii se anunță și la mâncarea neambalată, deci și la restaurant (Regulamentul 1169/2011, art. 44).</li>
<li>În România, felul în care îi scrii este în Ordinul ANPC 163/2021.</li>
<li>În meniu apar <strong>după ingredient, între paranteze: „conține: …”</strong>.</li>
<li>O listă generală la sfârșitul meniului, fără legătură cu fiecare fel, nu face același lucru.</li>
</ul>
<h2>Cei 14 alergeni</h2>
<p>Numele sunt din Anexa II. Exemplele din dreapta sunt ale noastre și nu sunt complete.</p>
${tabel(['', 'Alergenul', 'Unde îl poți găsi'], [
      ['1', 'Cereale care conțin gluten: grâu (și spelt, khorasan), secară, orz, ovăz sau hibrizi ai lor', 'pâine, paste, pesmet, sosuri îngroșate, bere'],
      ['2', 'Crustacee', 'creveți, crab, supă concentrată de fructe de mare'],
      ['3', 'Ouă', 'maioneză, aluaturi, paste cu ou, creme'],
      ['4', 'Pește', 'icre, pastă de anșoa, unele sosuri pentru salată'],
      ['5', 'Arahide', 'unt de arahide, gustări, deserturi'],
      ['6', 'Soia', 'sos de soia, tofu, unele mezeluri și margarine'],
      ['7', 'Lapte, inclusiv lactoză', 'unt, smântână, brânză, piureu, ciocolată'],
      ['8', 'Fructe cu coajă lemnoasă: migdale, alune de pădure, nuci, caju, pecan, nuci de Brazilia, fistic, macadamia și nuci de Queensland', 'prăjituri, pesto, înghețată'],
      ['9', 'Țelină', 'ciorbe, supă concentrată, amestecuri de condimente'],
      ['10', 'Muștar', 'marinade, maioneză, dressinguri'],
      ['11', 'Semințe de susan', 'chifle, covrigi, tahini, humus'],
      ['12', 'Dioxid de sulf și sulfiți, peste 10 mg/kg sau 10 mg/litru', 'vin, fructe uscate, unele murături'],
      ['13', 'Lupin', 'unele făinuri și produse fără gluten'],
      ['14', 'Moluște', 'midii, calamar, caracatiță, melci'],
    ])}
<p>Intră și produsele derivate din ele, cu câteva excepții scrise în anexă.</p>
<h2>Cum scrii în meniu</h2>
<p>Un exemplu făcut de noi:</p>
<blockquote><p>Papanași: brânză de vaci (<strong>conține: lapte</strong>), făină (<strong>conține: gluten din grâu</strong>), ouă (<strong>conține: ouă</strong>), smântână (<strong>conține: lapte</strong>), dulceață de afine.</p></blockquote>
${tabel(['Unde vinzi', 'Cum apar alergenii'], [
      ['Meniu', 'după ingredient, între paranteze, „conține: …” și numele alergenului'],
      ['Raft, vitrină, etichetă de preț', 'după denumirea produsului, „conține: …” și numele alergenului'],
      ['Comandă online sau la telefon', 'clientul află înainte să cumpere'],
    ])}
<p>Literele trebuie să se deosebească de restul textului, de exemplu îngroșate. Numai cifre, precum „1, 3, 7”, cu legenda pe altă pagină, îl pun pe client să caute. După cum citim noi ordinul, nu ajung: textul cere „conține” și numele alergenului.</p>
<h2>Cum afli ce conține fiecare fel</h2>
<ol>
<li>Scrii rețeta așa cum se gătește, cu ulei, sos, pesmet și decor.</li>
<li>Citești <strong>eticheta fiecărui ingredient</strong>. Supa concentrată, mezelurile și sosurile cumpărate ascund cel mai mult.</li>
<li>Faci un tabel: felurile pe rânduri, cei 14 alergeni pe coloane.</li>
<li>Treci rezultatul în meniu, pe site și în aplicațiile de livrare.</li>
<li>Când se schimbă furnizorul sau rețeta, refaci rândul <strong>înainte</strong> să servești.</li>
</ol>
<p>Tabelul nu l-am găsit cerut ca atare. Este însă cel mai simplu fel de a ține la un loc informația cerută.</p>
<h2>Atenție la bucătărie</h2>
<p>Meniul poate fi corect, iar farfuria nu. Regulamentul 852/2004 nu te lasă să folosești ustensila atinsă de un alergen la un produs fără acel alergen, decât după ce ai curățat-o și ai verificat că nu au rămas resturi vizibile.</p>
<ul>
<li>Uleiul în care ai prăjit șnițele poate duce gluten și ou în cartofi.</li>
<li>Lingura mutată dintr-un vas în altul strică tot vasul.</li>
<li>„Fără gluten” este o promisiune pentru client. Nu o scrie doar pentru că rețeta nu are făină.</li>
<li>La o alergie anunțată, ospătarul întreabă bucătarul. Nu răspunde din memorie. Dacă nu știți sigur, spuneți asta clientului.</li>
</ul>
<h2>Alergenii nu sunt tot</h2>
<p>Ordinul ANPC 201/2022 cere și alte informații la mâncarea servită: ingredientele compuse de peste 20 g, declarația nutrițională și aditivii. Le pui în meniu sau pe un panou.</p>
<p>Trece alergenii și în <a href="../plan-haccp-restaurant-mic/index.html">planul HACCP</a>, la pericole. Vezi și <a href="../registre-haccp-unitate-mica/index.html">registrele unei unități mici</a>.</p>
<h2>Cum te ajută BOBO HACCP</h2>
<p>În <a href="../../index.html">BOBO HACCP</a> treci ingredientele cu alergenii de pe etichetă, apoi faci rețetele din ele. Alergenii se adună singuri. Tipărești tabelul cu cei 14 alergeni, meniul sau foaia pentru raft. Programul arată ce ai declarat tu: nu știe ce a schimbat furnizorul și nu promite că un fel nu conține un alergen.</p>`,
    surse: [['Regulamentul (UE) nr. 1169/2011, art. 44 și Anexa II', UE + 'CELEX:02011R1169-20250401'], ['Ordinul ANPC nr. 163/2021, art. 3', RO + '243233'], ['Ordinul ANPC nr. 201/2022, art. 3', RO + '259513'], S.r852('Anexa II, cap. IX pct. 9')],
    citit: `${CITIT} ${INFO} Nu este sfat medical.`,
  },
  {
    id: 'registre-haccp-unitate-mica', data: '2026-12-27', img: 'haccp/img/luna.jpg',
    titlu: 'Registrele și fișele HACCP ale unei unități mici: ce îți trebuie cu adevărat', scurt: 'Registre și fișe HACCP pentru o unitate mică',
    desc: 'Ce registre și fișe HACCP ține un restaurant sau o cofetărie mică: ce cere legea să fie scris, ce este doar bună practică și cât timp le păstrezi.',
    lead: 'Un dosar cu treizeci de formulare goale nu ajută pe nimeni. Mai bine câteva foi pe care le completează cineva în fiecare zi.',
    corp: `<h2>Pe scurt</h2>
<ul>
<li>Nu am găsit în actele citite o listă unică de „registre HACCP obligatorii”. Obligațiile sunt împrăștiate în mai multe acte.</li>
<li>În orice bucătărie se scriu <strong>temperatura frigiderelor</strong> și <strong>verificarea zilnică a personalului</strong>.</li>
<li>Dacă ai puncte critice, scrii și măsurătorile de la ele.</li>
<li>Restul depinde de ce faci: grupuri, livrări, prăjeală, răcire.</li>
</ul>
<h2>Ce cere legea</h2>
${tabel(['Ce ții', 'Ce scrie în lege', 'Actul'], [
      ['Temperatura frigiderelor și congelatoarelor', 'se înregistrează; nu spune de câte ori pe zi', 'Ordinul MS 976/1998, art. 11; HG 857/2011, art. 42 lit. i)'],
      ['Igiena și starea de sănătate a angajaților', 'se verifică zilnic, iar verificarea se consemnează', 'Ordinul 976, art. 86; HG 857, art. 42 lit. b)'],
      ['Controlul medical', 'există o evidență pentru tot personalul', 'Ordinul 976, art. 89'],
      ['Certificatul de igienă', 'este valabil 3 ani', 'Ordinul 2209/4469/2022, art. 20'],
      ['Procedurile HACCP și documentele lor', 'se țin la zi', 'Regulamentul 852/2004, art. 5'],
      ['De unde vine marfa', 'știi de la cine ai cumpărat și ce firme au primit de la tine', 'Regulamentul 178/2002, art. 18'],
      ['Dezinsecția și deratizarea', 'la cel mult 3 luni, respectiv 6 luni', 'Ordinul MS 119/2014, art. 50 lit. b)'],
      ['Probele de mâncare, 48 de ore la 4 °C', 'la grupuri organizate și alimentație colectivă', 'Ordinul 976, art. 37 lit. e)'],
    ])}
<p>Dacă un angajat are febră, diaree sau o infecție acută a nasului, gâtului ori pielii, nu este primit în unitate fără aviz medical. În registru scrii „nu a fost primit la lucru, trimis la medic”. <strong>Nu scrii boala.</strong></p>
<h2>Ce este bună practică</h2>
<p>Legea cere rezultatul: curat, trasabil, fără risc. Foile de mai jos sunt un mod simplu de a dovedi că ai făcut treaba. Atenție: instruirea personalului și verificarea periodică a aparatelor de măsură nu sunt la alegere. La alegere este numai forma fișei.</p>
${tabel(['Fișa', 'Ce scrii', 'Când'], [
      ['Recepția mărfii', 'furnizor, produs, lot, termen, temperatură, acceptat sau respins', 'la fiecare livrare'],
      ['Curățenia', 'ce s-a spălat, cu ce produs, cine', 'după planul tău de curățenie'],
      ['Gătire și menținere la cald', 'felul, ora, temperatura', 'la tranșele stabilite în plan'],
      ['Răcire', 'ora și temperatura la început și la sfârșit', 'numai dacă răcești mâncare gătită'],
      ['Uleiul de prăjit', 'când l-ai filtrat și când l-ai schimbat', 'numai dacă prăjești în baie de ulei'],
      ['Verificarea termometrelor', 'ce termometru, cu ce l-ai comparat, diferența', 'la intervalul ales de tine'],
      ['Instruiri', 'tema, data, cine a participat', 'la angajare și când se schimbă ceva'],
      ['Abateri', 'ce s-a întâmplat, ce ai făcut, cine a verificat', 'când apar'],
    ])}
<p>Dacă în planul tău gătirea sau răcirea este punct critic, fișa ei nu mai este opțională: măsurătorile dovedesc că planul se aplică.</p>
<h2>Trei lucruri spuse greșit des</h2>
<ul>
<li><strong>„Uleiul se schimbă la 25% compuși polari, conform legii.”</strong> Nu am găsit această cifră în actele românești citite. Este sancționată însă „folosirea îndelungată a uleiurilor” (HG 984/2005, art. 7). Pune-ți o regulă și notează schimbarea.</li>
<li><strong>„Conform Ordinului 975/1998.”</strong> Pe Portalul Legislativ, ordinul apare abrogat de Ordinul 176/2009. Dacă îl vezi citat într-un model, modelul este vechi. Nu îl confunda cu Ordinul 976/1998.</li>
<li><strong>„Orice restaurant ține probe 48 de ore.”</strong> Textul vorbește despre grupuri organizate și alimentație colectivă. Pentru clienții obișnuiți nu am găsit această obligație. Dacă livrezi mâncare la școli sau grădinițe, probele de 48 de ore sunt cerute și acolo (Ordinul MS 1456/2020, art. 34).</li>
</ul>
<h2>Cât timp le păstrezi</h2>
<p>Regulamentul 852/2004 spune „o perioadă de timp rezonabilă”. <strong>Nu dă un număr de luni sau de ani.</strong> Ghidul Comisiei Europene leagă termenul de data până la care se consumă produsul. Alege un termen, scrie-l în plan și ține-te de el.</p>
<p>Alte evidențe au termene ale lor. La alimentele congelate rapid, înregistrările temperaturii din depozitare și transport se păstrează cel puțin un an (Regulamentul 37/2005, art. 2). Evidența deșeurilor se păstrează 3 ani (OUG 92/2021, art. 48). Actele contabile urmează regulile contabile.</p>
<h2>O rutină de zece minute</h2>
<ol>
<li><strong>Dimineața:</strong> temperaturile și verificarea personalului.</li>
<li><strong>La livrare:</strong> recepția, pe loc, cu marfa în față.</li>
<li><strong>În serviciu:</strong> măsurătorile din plan.</li>
<li><strong>Seara:</strong> curățenia și a doua citire la frigidere, dacă ai ales două.</li>
<li><strong>O dată pe săptămână:</strong> cine răspunde de plan citește foile și semnează.</li>
</ol>
<p>Ce ai uitat rămâne uitat. Scrie „completat târziu” sau lasă gol, dar nu inventa cifre. Vezi și <a href="../grafic-temperatura-frigider/index.html">modelul de grafic pentru frigider</a>, <a href="../plan-haccp-restaurant-mic/index.html">planul HACCP pe pași</a> și <a href="../lista-14-alergeni-meniu/index.html">alergenii în meniu</a>.</p>
<h2>Cum te ajută BOBO HACCP</h2>
<p><a href="../../index.html">BOBO HACCP</a> are 17 registre și le folosești numai pe cele de care ai nevoie. „Azi” îți arată ce a rămas de completat, iar „Luna” zilele cu lipsuri. Ce scrii târziu apare ca scris târziu. Înainte de un control aduni planul și registrele într-un singur dosar. Niciun program nu poate garanta rezultatul controlului.</p>`,
    surse: [S.r852('art. 5 și Anexa II'), S.o976('art. 11, 37, 86 și 89'), S.h857('art. 42'), ['Regulamentul (CE) nr. 178/2002, art. 18', UE + 'CELEX:02002R0178-20260101'], ['Normele aprobate prin Ordinul MS nr. 1456/2020, art. 34', RO + '303225'], ['Norma aprobată prin Ordinul MS nr. 119/2014, art. 46 și 50', RO + '309310'], ['Ordinul nr. 2209/4469/2022 privind cursul de igienă, art. 20', RO + '258871'], ['HG nr. 984/2005, art. 4 și 7', RO + '64844'], ['Regulamentul (CE) nr. 37/2005, art. 2', UE + 'CELEX:32005R0037'], ['OUG nr. 92/2021, art. 48', RO + '245846'], ['Ordinul MS nr. 975/1998, fișa actului (abrogat)', RO + '84191'], S.com],
    citit: `${CITIT} HG 857/2011 am citit-o în forma din 7 noiembrie 2023; există o formă din 21 martie 2025, pe care nu am citit-o. Lista nu cuprinde toate obligațiile unei unități. ${INFO}`,
  },
  {
    id: 'plan-de-curatenie-si-dezinfectie-bucatarie', data: '2026-12-28', img: 'haccp/img/curatenie.jpg',
    titlu: 'Planul de curățenie și dezinfecție al unei bucătării: model și pași', scurt: 'Plan de curățenie și dezinfecție: model',
    desc: 'Cum faci planul de curățenie și dezinfecție al bucătăriei: ce speli, cât de des, cu ce, în ce ordine, un model de completat și cum verifici că s-a făcut.',
    lead: '„Se face curat zilnic” nu este un plan. Un plan spune ce se spală, cu ce, cât stă soluția, cine o face și cine se uită după.',
    corp: `<h2>Ce cere legea</h2>
${tabel(['Regula', 'Unde scrie'], [
      ['Ce atinge alimentele se curăță și se dezinfectează destul de des ca să nu existe risc de contaminare. Nu dă un număr de ori pe zi.', 'Regulamentul 852/2004, Anexa II, cap. V'],
      ['Produsele de curățenie nu se țin unde se lucrează cu alimente. Substanțele periculoase stau separat și etichetate.', 'același regulament, cap. I pct. 10 și cap. IX pct. 8'],
      ['Ustensila atinsă de un alergen se curăță înainte de un produs fără acel alergen și se verifică să nu aibă resturi vizibile.', 'același regulament, cap. IX pct. 9'],
      ['Toaletele se spală și se dezinfectează zilnic și ori de câte ori este nevoie.', 'Ordinul MS 119/2014, art. 49'],
      ['Pardoseala nu se mătură uscat.', 'Ordinul MS 119/2014, art. 50'],
    ])}
<p>Lipsa curățeniei și a dezinfecției se amendează: 10.000-25.000 lei la firme (HG 857/2011, art. 43). În textele citite nu am găsit un formular obligatoriu și nici o listă de frecvențe pentru bucătărie. Pe acestea le stabilești tu.</p>
<h2>Curat nu înseamnă dezinfectat</h2>
<p>Detergentul scoate grăsimea și resturile. Dezinfectantul scade numărul de microbi. Pus peste murdărie, dezinfectantul nu își face treaba. Ordinea contează:</p>
<ol>
<li>strângi resturile;</li>
<li>speli cu detergent;</li>
<li>clătești;</li>
<li>pui dezinfectantul și îl lași <strong>atât cât scrie pe etichetă</strong>;</li>
<li>clătești din nou, dacă cere eticheta;</li>
<li>lași să se usuce sau ștergi cu hârtie de unică folosință.</li>
</ol>
<p>Pasul 4 se sare cel mai des. Dacă eticheta cere cinci minute, iar tu ștergi după zece secunde, ai făcut doar un gest.</p>
<p class="notice">Nu amesteca produse. Clorul cu un acid (de exemplu un detartrant) sau cu amoniac dă gaze toxice. Nu turna soluții în sticle de apă ori de suc.</p>
<h2>Model de plan</h2>
<p>Frecvențele de mai jos sunt propunerea noastră pentru o bucătărie mică, nu cifre din lege. Doza și timpul le copiezi de pe eticheta produsului tău.</p>
${tabel(['Ce', 'Cât de des', 'Dezinfecție', 'Cine'], [
      ['Blaturi și tocătoare pentru carne crudă', 'după fiecare folosire', 'da', 'cine a lucrat'],
      ['Blaturi și ustensile pentru mâncare gata', 'înainte și după', 'da', 'cine a lucrat'],
      ['Feliator', 'când treci la un produs fără alergenul de dinainte și cel puțin zilnic; scos din priză și demontat, după manualul lui', 'da', 'bucătarul de tură'],
      ['Mânere, robinete, întrerupătoare', 'zilnic', 'da', 'ajutorul de bucătar'],
      ['Frigidere: interior și garnituri', 'săptămânal; imediat când curge ceva', 'da', 'ajutorul de bucătar'],
      ['Plite și cuptor', 'zilnic', 'nu, degresare', 'bucătarul de tură'],
      ['Filtrele hotei', 'săptămânal', 'nu, degresare', 'cine este trecut în grafic'],
      ['Pardoseală și sifoane', 'zilnic, umed', 'după risc', 'ajutorul de bucătar'],
      ['Recipiente pentru gunoi', 'zilnic', 'da', 'ajutorul de bucătar'],
      ['Toaletă', 'cel puțin zilnic', 'da, cu ustensile numai pentru ea', 'cine este trecut în grafic'],
    ])}
<p>Adaugă două coloane, „produsul și doza” și „timpul de contact”. Pe perete pui numai partea care îl privește pe omul din locul acela.</p>
<h2>Fă-l în patru pași</h2>
<ol>
<li><strong>Mergi prin bucătărie cu foaia.</strong> De la ușa de marfă până la gunoi, scrii tot ce se atinge. Uită-te și la ce se uită: butonul mașinii de gheață, sertarul cu tacâmuri, spatele frigiderului.</li>
<li><strong>Împarte după risc.</strong> Crud, gata de consum, restul. La primele două nu faci economie de timp.</li>
<li><strong>Alege puține produse.</strong> Trei bune, cu eticheta în română și fișa cu date de securitate, sunt mai sigure decât zece începute. Pe eticheta dezinfectantului trebuie să scrie că merge pe suprafețe care ating alimentele.</li>
<li><strong>Scrie cine.</strong> „Toți” înseamnă nimeni. Trece funcția și cine îi ține locul.</li>
</ol>
<h2>Cum verifici</h2>
<ul>
<li>Te uiți cu lumina pe suprafață și treci un șervețel alb peste garnituri și lama feliatorului.</li>
<li>Verifici dacă soluția chiar se măsoară. „Din ochi” iese ba slabă, ba prea tare.</li>
<li>O dată pe săptămână alegi trei rânduri bifate și le controlezi pe loc.</li>
<li>Dacă găsești murdar ce era bifat, notezi, se spală din nou și afli de ce: nu a fost timp, nu a fost produs sau nu a știut.</li>
</ul>
<h2>Ce scrii în fiecare zi</h2>
<p>Data, ce s-a făcut, cine și ce nu a mers. Bifa se pune <strong>după</strong> spălat. O pagină bifată dimineața pentru toată ziua se vede imediat. Vezi și <a href="../registre-haccp-unitate-mica/index.html">celelalte registre ale unei unități mici</a>.</p>
<p>Curățenia este baza pe care stă <a href="../plan-haccp-restaurant-mic/index.html">planul HACCP</a>. De obicei nu este punct critic, ci bună practică. Nu înlocuiește dezinsecția și deratizarea, care au termenele lor.</p>
<h2>Cum te ajută BOBO HACCP</h2>
<p>În <a href="../../index.html">BOBO HACCP</a> planul de curățenie pornește dintr-un model după felul unității. Doza și timpul le scrii tu, de pe etichetă. Lucrările zilei apar în „Azi” și se bifează acolo sau pe telefon. Programul arată ce s-a bifat, nu dacă blatul este curat. Asta o vezi tu.</p>`,
    surse: [S.r852('Anexa II, cap. I, V și IX'), ['Normele aprobate prin Ordinul MS nr. 119/2014, art. 46, 49 și 50', RO + '309310'], S.h857('art. 43'), S.com],
    citit: `${CITIT} HG 857/2011 am citit-o în forma din 7 noiembrie 2023; există o formă din 21 martie 2025, pe care nu am citit-o. Modelul de plan este făcut de noi. ${INFO}`,
  },
  {
    id: 'trasabilitate-loturi-unitate-mica', data: '2026-12-28', img: 'haccp/img/lot.jpg',
    titlu: 'Trasabilitatea într-o unitate mică: ce scrii despre loturi și cum retragi un produs', scurt: 'Trasabilitate și loturi în unități mici',
    desc: 'Ce cere legea despre trasabilitate la restaurant, cofetărie sau laborator mic, ce notezi despre loturi, un exemplu de retragere și un exercițiu simplu.',
    lead: 'Furnizorul te sună: „lotul de smântână de marți are o problemă”. Poți spune în zece minute în ce a intrat și cine a primit?',
    corp: `<h2>Ce cere legea</h2>
<p>Regulamentul (CE) 178/2002, art. 18, cere să știi două lucruri și să le poți arăta autorității când le cere:</p>
<ul>
<li><strong>un pas înapoi:</strong> de la cine ai cumpărat;</li>
<li><strong>un pas înainte:</strong> ce firme au primit de la tine.</li>
</ul>
<p>Clientul care mănâncă la masă sau cumpără o prăjitură nu se trece nicăieri. Cafeneaua căreia îi livrezi torturi, da.</p>
${tabel(['Ce ții', 'Este cerut?'], [
      ['Furnizorii și ce ai luat de la ei', 'da, Regulamentul 178/2002, art. 18'],
      ['Firmele cărora le livrezi', 'da, același articol'],
      ['Date despre lot la alimentele de origine animală', 'da, Regulamentul 931/2011; informația se actualizează zilnic și se păstrează cel puțin până când produsul se presupune consumat. Nu privește produsele compuse'],
      ['Marca de pe sacul de midii sau stridii vii desfăcut', 'da, cel puțin 60 de zile (Regulamentul 853/2004, Anexa III)'],
      ['Din ce lot ai gătit fiecare tavă', 'nu am găsit o obligație generală; este însă partea care te scapă de aruncat tot'],
    ])}
<p>Lipsa trasabilității se amendează la firme cu 6.000-12.000 lei (HG 984/2005, art. 6). Aceeași sumă este prevăzută și când nu începi retragerea sau nu anunți autoritatea.</p>
<h2>Ce notezi, în trei momente</h2>
${tabel(['Momentul', 'Ce scrii', 'Unde'], [
      ['Vine marfa', 'data, furnizorul, documentul, produsul, lotul, termenul, cantitatea', 'registrul de recepție sau direct pe factură'],
      ['Produci', 'data, produsul, cantitatea, loturile ingredientelor cu risc', 'fișa de producție'],
      ['Livrezi unei firme', 'data, clientul, produsul, lotul tău, cantitatea', 'avizul sau factura'],
    ])}
<p>Factura singură spune de obicei de la cine și ce, dar nu totdeauna și lotul. Dacă lipsește, îl scrii cu pixul la recepție, cât marfa este în față. Dacă pe ambalaj nu găsești un lot, notezi termenul și întrebi furnizorul.</p>
<p>Nu trebuie să urmărești sarea și piperul la fel ca smântâna. Începe cu lactate, ouă, carne, pește, creme și produse cumpărate gata făcute.</p>
<h2>Cum dai un lot producției tale</h2>
<p>Cel mai simplu este data plus un cod scurt. De exemplu <strong>ECL-0301-A</strong>: eclere, 3 ianuarie, prima tranșă. Regulile bune:</p>
<ul>
<li>un lot este ce ai făcut în aceleași condiții, din aceleași ingrediente;</li>
<li>când deschizi altă cutie de smântână, din alt lot, începi tranșa B;</li>
<li>codul apare pe tavă, pe fișă și pe actul de livrare, scris la fel.</li>
</ul>
<p>Când muți un ingredient în altă cutie, muți și eticheta sau copiezi lotul și termenul. O cutie fără nume rupe tot lanțul.</p>
<h2>Un exemplu, de la telefon la raft</h2>
<p>Datele sunt inventate. Pe 4 ianuarie, furnizorul anunță o problemă la smântâna din lotul S-218.</p>
${tabel(['Întrebarea', 'Ce găsești', 'Ce faci'], [
      ['Mai am din ea?', 'recepție 2 ianuarie: 6 cutii; în frigider sunt 2', 'le pui deoparte, cu eticheta „NU FOLOSI”'],
      ['În ce a intrat?', 'fișa de producție: 4 cutii în ECL-0301-A, 60 de eclere', 'oprești vânzarea lotului'],
      ['Unde sunt eclerele?', '20 la o cafenea, 28 vândute în magazin, 12 în vitrină', 'suni cafeneaua, scoți cele 12 din vitrină, anunți DSVSA și pui anunț pentru clienții care au cumpărat cele 28'],
      ['Se închide socoteala?', '20 + 28 + 12 = 60', 'da; dacă nu ieșea, căutai mai departe'],
    ])}
<p>Fără fișa de producție nu ai fi știut care eclere sunt. Le-ai fi aruncat pe toate, plus torturile.</p>
<h2>Când începi retragerea</h2>
<p>Dacă ai motive să crezi că un produs plecat de la tine nu este sigur, art. 19 din același regulament cere să începi <strong>de îndată</strong> retragerea și să anunți autoritatea. În practică, suni la DSVSA din județ. Dacă produsul a ajuns la consumatori, îi informezi. Regulamentul nu dă un număr de ore.</p>
<ol>
<li>Oprești folosirea și vânzarea. Separi ce mai ai.</li>
<li>Faci lista: lot, cantități, clienți, telefoane.</li>
<li>Anunți firmele care l-au primit și autoritatea. Notezi ora și cu cine ai vorbit.</li>
<li>Pregătești anunțul pentru clienți: produsul, zilele în care s-a vândut, de ce și ce să facă cu el.</li>
<li>Scrii la final ce s-a întors, ce s-a distrus și ce schimbi.</li>
</ol>
<h2>Exercițiul de 30 de minute</h2>
<p>Alege un ingredient primit acum două săptămâni și pornește cronometrul. Găsește furnizorul, preparatele în care a intrat și firmele care le-au primit. Apoi fă drumul invers, de la o prăjitură din vitrină la ouăle din ea. Notează unde te-ai blocat și repară numai locul acela. Exercițiul este bună practică, nu o cerință găsită în lege.</p>
<h2>Cât timp păstrezi datele</h2>
<p>Art. 18 nu dă un termen. Alege unul mai lung decât viața produsului, scrie-l în <a href="../plan-haccp-restaurant-mic/index.html">planul HACCP</a> și ține-te de el. Facturile urmează regulile contabile. Vezi și <a href="../registre-haccp-unitate-mica/index.html">registrele unei unități mici</a>.</p>
<h2>Cum te ajută BOBO HACCP</h2>
<p>În <a href="../../index.html">BOBO HACCP</a> scrii lotul la recepție și la producție. Cauți un lot și vezi furnizorul, preparatele în care a intrat și firmele care le-au primit. „Fă un exercițiu” îți arată cât durează. La o retragere primești anunțurile de completat, dar programul nu le trimite. Găsește numai ce ai scris în el.</p>`,
    surse: [['Regulamentul (CE) nr. 178/2002, art. 18 și 19', UE + 'CELEX:02002R0178-20260101'], ['Regulamentul (UE) nr. 931/2011, art. 3', UE + 'CELEX:32011R0931'], ['Regulamentul (CE) nr. 853/2004, Anexa III, secțiunea VII', UE + 'CELEX:02004R0853-20260507'], ['HG nr. 984/2005, art. 6', RO + '64844']],
    citit: `${CITIT} La Regulamentul 931/2011 am citit textul de bază, iar la HG 984/2005 forma din 28 iulie 2019. ${INFO}`,
  },
  {
    id: 'limite-critice-haccp-cum-le-alegi', data: '2026-12-28', img: 'haccp/img/limite.jpg',
    titlu: 'Limitele critice HACCP: ce sunt, cum le alegi și ce faci când sunt depășite', scurt: 'Limite critice HACCP: cum le alegi',
    desc: 'Ce este o limită critică HACCP, de unde iei valoarea, de ce îți trebuie și o țintă mai strictă, cinci exemple și ce faci cu mâncarea când limita e depășită.',
    lead: 'Limita critică desparte „se poate servi” de „nu se poate servi”. Dacă nu poți spune de unde ai luat cifra, încă nu ai o limită.',
    corp: `<h2>Pe scurt</h2>
<ul>
<li>Limita critică se pune la un punct critic de control (PCC). Dacă nu știi încă unde sunt ale tale, începe cu <a href="../plan-haccp-restaurant-mic/index.html">planul pe pași</a>.</li>
<li>Regulamentul 852/2004 nu conține nicio temperatură în cifre. Câteva valori sunt în alte acte. Restul le alegi și le justifici tu.</li>
<li>Nu trebuie să fie neapărat un număr. Ghidul Comisiei Europene admite și limite care se văd cu ochiul.</li>
<li>Când limita este depășită, te ocupi și de aparat, și de <strong>mâncare</strong>.</li>
</ul>
<h2>Trei valori, nu una</h2>
<p>Mulți pun o singură cifră și află de problemă când este târziu. Gândește-te la trei:</p>
${tabel(['Valoarea', 'Ce înseamnă', 'Exemplu: vitrina caldă'], [
      ['Limita critică', 'sub ea nu mai servești fără să judeci produsul', '60 °C, din Ordinul MS 976/1998, art. 37'],
      ['Ținta', 'unde vrei să fii de obicei', '65 °C, aleasă de unitate'],
      ['Pragul de atenție', 'încă ești în regulă, dar intervii', '63 °C, ales de unitate'],
    ])}
<p>La 62 °C mai ai timp să dai vitrina mai tare. Dacă ai scris 65 °C drept limită critică, orice 64 °C devine abatere și ajungi să ascunzi citirile.</p>
<h2>De unde iei valoarea</h2>
<p>Caută în ordinea aceasta:</p>
<ol>
<li><strong>Legea,</strong> dacă dă o cifră pentru produsul și unitatea ta. Regula ta poate fi mai strictă, nu mai slabă.</li>
<li><strong>Eticheta sau fișa producătorului.</strong> Dacă este mai strictă, urmezi eticheta.</li>
<li><strong>Un ghid oficial,</strong> pe care îl ai în față, cu titlul și anul.</li>
<li><strong>Un specialist sau un laborator,</strong> pentru produse mai grele: conserve, mezeluri, produse în vid, marinate.</li>
</ol>
<p>Lângă cifră scrii sursa. „Așa se face” nu este o sursă. Dacă valoarea vine dintr-un ghid, nu scrii „conform legii”.</p>
<h2>Patru întrebări pentru orice limită</h2>
<ol>
<li><strong>Ține de pericol?</strong> „Culoare frumoasă” este calitate. „Temperatura din plan, în centrul bucății” ține de siguranță.</li>
<li><strong>Afli pe loc?</strong> Analiza de laborator vine după ce mâncarea s-a servit. Ea verifică planul, dar nu conduce bucătăria.</li>
<li><strong>Ai cu ce măsura?</strong> Termometrul cu infraroșu vede suprafața. Pentru mijlocul bucății îți trebuie sondă.</li>
<li><strong>O înțelege și omul nou?</strong> „Suficient de fierbinte” înseamnă altceva pentru fiecare.</li>
</ol>
<h2>Cinci exemple</h2>
${tabel(['Etapa', 'Limita', 'De unde vine'], [
      ['Pește servit crud', 'congelat înainte la -20 °C cel puțin 24 de ore sau la -35 °C cel puțin 15 ore, în toate părțile produsului', 'lege: Regulamentul 853/2004, Anexa III, cu excepțiile de acolo'],
      ['Mâncare caldă până la servire', 'minimum 60 °C', 'lege: Ordinul MS 976/1998, art. 37'],
      ['Preparate reci până la servire', 'maximum 8 °C', 'lege: același articol'],
      ['Răcirea ciorbei pentru a doua zi', 'o temperatură și un număr de ore', 'legea spune numai „cât este posibil, imediat”; cifrele le iei dintr-un ghid și notezi care'],
      ['Gătirea cărnii', 'de exemplu 75 °C în centrul bucății celei mai groase', 'practică și ghiduri; nu am găsit cifra în lege'],
    ])}
<p>Faptul că există o cifră în lege nu face automat etapa punct critic. Limita legală o respecți oricum, chiar dacă analiza ta a dus la bună practică.</p>
<p>La peștele crud, limita se poate acoperi și cu documentul furnizorului care a făcut congelarea. Îl ceri și îl păstrezi.</p>
<h2>Cât de des măsori</h2>
<p>Destul de des ca să prinzi abaterea cât mai poți face ceva. La gătire, la fiecare tranșă. La vitrina caldă, întreabă-te câtă mâncare ești dispus să arunci dacă ultima citire bună a fost acum patru ore.</p>
<p>Compară din când în când termometrul cu altul verificat, în apă cu gheață și în apă fierbinte, și notează diferența. O limită corectă citită pe un termometru greșit nu apără pe nimeni.</p>
<h2>Limita este depășită</h2>
<p>Ghidul Comisiei spune să te uiți la <strong>toată producția de la ultima măsurătoare bună</strong>, nu numai la porția din mână. Un exemplu inventat: la 12:00 vitrina avea 66 °C, la 14:00 are 54 °C.</p>
<ol>
<li>Oprești servirea din vitrina aceea.</li>
<li>Măsori mâncarea, nu numai aerul sau afișajul.</li>
<li>Cauți de când: ultima citire bună este la 12:00, deci pot fi două ore.</li>
<li>Hotărăști după ce scrie în planul tău. Dacă nu poți spune cât a stat sub limită, nu servești. Aici nu poți, deci mâncarea nu se mai servește.</li>
<li>Repari cauza și măsori din nou înainte să pui altceva acolo.</li>
<li>Scrii ora, valorile, ce ai făcut cu mâncarea și cine a decis.</li>
</ol>
<p>Hotărârea de la pasul 4 se ia acum, când scrii planul, nu la ora 14:00 cu sala plină.</p>
<h2>Când schimbi limita</h2>
<p>Când schimbi rețeta, mărimea bucății, aparatul sau furnizorul ori când apare o regulă nouă. Notezi data, valoarea veche, cea nouă și motivul. Dacă o depășești în fiecare săptămână, nu urca limita ca să scapi de abateri. Caută ce nu merge la aparat sau la felul de lucru.</p>
<h2>Cum te ajută BOBO HACCP</h2>
<p>În <a href="../../index.html">BOBO HACCP</a>, lângă fiecare limită propusă scrie dacă vine din lege, dintr-un ghid sau este o valoare prudentă propusă de noi. O poți schimba și răspunzi tu de valoarea aleasă. Pentru fiecare punct critic tipărești o fișă de perete: limita, cum măsori, cine și ce faci la depășire. În registrele zilnice, o valoare peste limită nu se salvează până nu scrii ce ai făcut.</p>`,
    surse: [S.com, S.r852('art. 5 și Anexa II'), S.o976('art. 37'), ['Regulamentul (CE) nr. 853/2004, Anexa III, secțiunea VIII, cap. III partea D', UE + 'CELEX:02004R0853-20260507']],
    citit: `${CITIT} La Ordinul 976/1998 nu apare pe portal nicio abrogare, dar asta este un indiciu, nu un certificat. Ținta, pragul de atenție și întâmplarea cu vitrina sunt exemple făcute de noi. ${INFO}`,
  },
];
