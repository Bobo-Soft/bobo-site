// Ghiduri BOBO Transcriere (se adaugă celor din scripts/genereaza-ghiduri.mjs). Funcțiile sunt verificate în transcriere/manual și transcriere/functii.
const tabel = (cap, randuri) => `<div class="table-wrap"><table><thead><tr>${cap.map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>${randuri.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

export default [
  {
    id: 'proces-verbal-sedinta-din-inregistrare', data: '2026-12-25', img: 'transcriere/img/editor.jpg',
    titlu: 'Cum faci procesul-verbal al unei ședințe din înregistrarea audio', scurt: 'Proces-verbal de ședință din înregistrare',
    desc: 'Cum ajungi de la înregistrarea unei ședințe la procesul-verbal: ce notezi din timp, ce iei din transcriere, ce lași pe dinafară și un model simplu de urmat.',
    lead: 'O transcriere arată tot ce s-a spus. Un proces-verbal arată ce s-a discutat și ce s-a hotărât. Iată cum treci de la una la alta fără să asculți ședința de trei ori.',
    corp: `<h2>Pe scurt</h2>
<ol>
<li>Anunți participanții că înregistrezi și notezi cine este prezent.</li>
<li>Transformi înregistrarea în text, cu vorbitori separați.</li>
<li>Cauți în text hotărârile, voturile și termenele.</li>
<li>Scrii procesul-verbal pe punctele de pe ordinea de zi.</li>
<li>Îl verifici cu înregistrarea și îl dai la semnat.</li>
</ol>
<h2>Înainte de ședință</h2>
<ul>
<li><strong>Spune că înregistrezi</strong> și de ce, înainte să pornești. Verifică și regulile interne ale firmei, asociației sau instituției.</li>
<li><strong>Pune telefonul sau reportofonul în mijlocul mesei</strong>, departe de proiector, de ferestre și de ceștile de cafea.</li>
<li><strong>Cere fiecăruia să-și spună numele</strong> la început. Așa afli ușor, la transcriere, care voce este a cui.</li>
<li><strong>Anunță cu voce tare</strong> trecerea la punctul următor și rezultatul fiecărui vot. Le vei găsi imediat în text.</li>
</ul>
<h2>Transcrierea nu este proces-verbal</h2>
${tabel(['Transcrierea', 'Procesul-verbal'], [
      ['tot ce s-a spus, în ordinea vorbirii', 'discuția pe scurt, pe punctele de pe ordinea de zi'],
      ['are și glume, reveniri și paranteze', 'are propuneri, hotărâri, voturi și termene'],
      ['o folosești tu, ca sursă', 'îl citesc și îl semnează ceilalți'],
    ])}
<p>Nu lipi transcrierea întreagă în procesul-verbal. Dacă cineva cere ca o declarație să apară cuvânt cu cuvânt, copiază acel fragment și verifică-l cu sunetul.</p>
<h2>Model simplu de proces-verbal</h2>
<ol>
<li><strong>Antet:</strong> denumirea organizației, numărul și data documentului.</li>
<li><strong>Ședința:</strong> data, locul, ora de început și de sfârșit, cine a condus-o și cine a scris procesul-verbal.</li>
<li><strong>Prezența:</strong> cine a participat, cine a lipsit și, dacă se cere, cvorumul.</li>
<li><strong>Ordinea de zi:</strong> punctele, numerotate.</li>
<li><strong>Pentru fiecare punct:</strong> ce s-a propus, observațiile importante, hotărârea și votul (pentru, împotrivă, abțineri).</li>
<li><strong>Sarcini:</strong> ce este de făcut, cine răspunde și până când.</li>
<li><strong>Semnături</strong> și lista anexelor.</li>
</ol>
<p>Este o structură generală. Adunările unei firme, ale unei asociații sau ale unei instituții pot avea cerințe proprii, în lege, în statut sau în regulament. Verifică-le înainte. Textul de aici este informativ, nu consultanță juridică.</p>
<h2>Cum găsești repede hotărârile în text</h2>
<p>Caută cuvintele care apar când se decide ceva: „propun”, „aprobat”, „pentru”, „împotrivă”, „abținere”, „termen”, „rămâne”. Caută și numele celor care au primit sarcini. Treci apoi fiecare rezultat la punctul lui de pe ordinea de zi.</p>
<h2>Cum te ajută BOBO Transcriere</h2>
<p><a href="../../index.html">BOBO Transcriere</a> face partea de ascultat și scris. Rezumatul și hotărârile le scrii tu.</p>
<ol>
<li>Alegi șablonul <strong>General</strong> sau <strong>Conferință</strong> și pornești separarea vorbitorilor. Dacă știi câți au fost, alegi numărul. Apoi tragi fișierul în program.</li>
<li>În dicționarul personal treci numele participanților și prescurtările voastre.</li>
<li>Redenumești „Vorbitor 1” în „Președinte” sau cu numele omului. Se schimbă în tot documentul.</li>
<li>Cu Ctrl + F cauți cuvintele de mai sus. Dai clic pe un cuvânt și auzi exact acel moment.</li>
<li>Exporți în Word (DOCX), cu marcaje de timp dacă vrei să revii ușor la înregistrare.</li>
</ol>
<p>Separarea vorbitorilor poate greși când oamenii vorbesc unul peste altul. Verifică mai ales cine a votat și cine a primit o sarcină. Vorbitorul unui paragraf se poate schimba din editor.</p>
<h2>Discuțiile rămân în organizație</h2>
<p>La ședințe se vorbește despre bani, salarii și clienți. Înregistrarea se transcrie pe calculatorul tău și nu este trimisă pe un server. Hotărăște din timp cine are acces la înregistrare și când o ștergeți.</p>
<p>Lucrați mai mulți cu programul? Vezi <a href="../../organizatii/index.html">licențele pentru organizații</a>. Pentru interviuri și cursuri, citește despre <a href="../transcriere-interviu-predica-curs/index.html">transcrierea cu vorbitori separați</a>.</p>`,
  },
  {
    id: 'dictare-word-sau-transcriere-fisier', data: '2026-12-25', img: 'transcriere/img/acasa.jpg',
    titlu: 'Dictare în Word sau transcrierea unui fișier audio: ce alegi', scurt: 'Dictare în Word sau transcriere din fișier',
    desc: 'Dictarea scrie ce spui acum, transcrierea scrie ce s-a înregistrat deja. Când o folosești pe fiecare, ce verifici în Word și cum eviți greșelile frecvente.',
    lead: 'Amândouă transformă vorba în text, dar rezolvă probleme diferite. Dacă alegi greșit, pierzi timp. Iată cum îți dai seama de care ai nevoie.',
    corp: `<h2>Diferența, pe scurt</h2>
${tabel(['', 'Dictare', 'Transcrierea unui fișier'], [
      ['<strong>De unde vine vocea</strong>', 'din microfon, acum', 'dintr-o înregistrare făcută deja'],
      ['<strong>Cine vorbește</strong>', 'de obicei doar tu', 'unul sau mai mulți oameni'],
      ['<strong>Cum vorbești</strong>', 'rar, clar, cu gândul la text', 'natural, ca într-o discuție'],
      ['<strong>Potrivită pentru</strong>', 'scrisori, notițe, ciorne', 'interviuri, cursuri, ședințe, podcasturi'],
      ['<strong>Corectura</strong>', 'pe loc, cât îți amintești', 'la final, ascultând înregistrarea'],
    ])}
<h2>Când e mai bună dictarea</h2>
<p>Dacă textul nu există încă și îl compui tu, dictează. Word are butonul <strong>Dictare</strong> în versiunile care includ această funcție. Pornești microfonul, vorbești și cuvintele apar în document.</p>
<ul>
<li>Verifică întâi ca limba aleasă pentru dictare să fie româna.</li>
<li>Folosește un microfon aproape de gură, nu pe cel din capătul biroului.</li>
<li>Spune propoziția întreagă, apoi oprește-te. Este mai ușor de corectat decât o frază ruptă.</li>
<li>Recitește după fiecare paragraf, cât mai știi ce ai vrut să spui.</li>
</ul>
<h2>Când ai nevoie de transcriere</h2>
<p>Dacă înregistrarea există deja, ai nevoie de un program care citește fișierul. Unii pornesc dictarea și pun boxa lângă microfon. De obicei iese prost: sunetul trece încă o dată prin cameră, prinde zgomot, iar tu aștepți cât ține toată înregistrarea.</p>
<p>Unele versiuni de Word au și o funcție separată, <strong>Transcriere</strong>, care primește un fișier audio. Înainte să te bazezi pe ea, verifică pe pagina de ajutor Microsoft patru lucruri:</p>
<ol>
<li>dacă abonamentul și versiunea ta o includ;</li>
<li>câte minute poți încărca într-o lună;</li>
<li>dacă româna este printre limbile acceptate;</li>
<li>unde este păstrată înregistrarea după încărcare.</li>
</ol>
<p>Condițiile se pot schimba, așa că nu le lua dintr-un articol vechi.</p>
<h2>Trei situații obișnuite</h2>
<ul>
<li><strong>Scrii un raport și tastezi greu:</strong> dictare.</li>
<li><strong>Ai o oră de interviu pe telefon:</strong> transcrierea fișierului, cu vorbitori separați.</li>
<li><strong>Îți vin idei pe drum:</strong> le înregistrezi pe telefon, iar acasă transcrii fișierul. Nu depinzi de semnal și nu te uiți în ecran.</li>
</ul>
<h2>Cum obții un document Word dintr-o înregistrare</h2>
<p><a href="../../index.html">BOBO Transcriere</a> este un program pentru Windows care transcrie fișiere audio și video și linkuri. Pornește de la o înregistrare existentă, deci nu înlocuiește dictarea.</p>
<ol>
<li>Lași limba română, care este implicită, și alegi un șablon.</li>
<li>Tragi fișierul în fereastră: MP3, WAV, M4A, MP4 și alte formate uzuale.</li>
<li>Transcrierea pornește singură. În <strong>Coadă</strong> vezi cât a mai rămas.</li>
<li>Corectezi în editor: dai clic pe un cuvânt și îl auzi.</li>
<li>Exporți în DOCX și deschizi documentul în Word, ca pe oricare altul.</li>
</ol>
<p>Textul iese cu punctuație, paragrafe și diacritice, iar ezitările de tip „ăă” pot fi scoase. Transcrierea fișierelor se face pe calculatorul tău și, după prima pornire, merge și fără internet.</p>
<h2>Se pot combina?</h2>
<p>Da, și de multe ori așa merge cel mai repede. Transcrii întâi interviul sau cursul, apoi deschizi documentul în Word și dictezi introducerea, concluziile și observațiile tale. Păstrează o copie a transcrierii neatinse, ca să poți verifica mai târziu ce s-a spus de fapt.</p>
<h2>Oricare ai alege, recitește</h2>
<p>Numele proprii, cifrele și termenii de specialitate sunt locurile unde greșesc cel mai des ambele metode. Verifică-le separat. La numere de telefon, sume și date, ascultă din nou înregistrarea.</p>
<p>Pașii în detaliu sunt în ghidul <a href="../transformare-audio-in-text/index.html">transformare audio în text</a>. Dacă înregistrarea este pe telefon, vezi <a href="../inregistrare-telefon-reportofon-in-text/index.html">cum o aduci pe calculator</a>.</p>`,
  },
  {
    id: 'transcriere-podcast-in-text', data: '2026-12-25', img: 'transcriere/exemple/exemplu-1-podcast-3-vorbitori.jpg',
    titlu: 'Cum transcrii un podcast în text, în română, și ce faci cu textul', scurt: 'Transcriere podcast în text, în română',
    desc: 'Cum transcrii un episod de podcast în română, cu gazda și invitații separați, apoi îl transformi în articol, descriere cu capitole, citate și subtitrări.',
    lead: 'Un episod de o oră conține un articol, câteva citate bune și răspunsuri pe care oamenii le caută. Dar numai dacă există și în scris.',
    corp: `<h2>De ce merită să ai textul episodului</h2>
<ul>
<li>Cine nu poate asculta, din cauza auzului sau a locului, poate citi.</li>
<li>Tu găsești repede unde s-a spus un lucru, fără să derulezi înainte și înapoi.</li>
<li>Motoarele de căutare au un text de citit pe pagina episodului, nu doar un titlu.</li>
<li>Invitatul își poate verifica citatele înainte să le publici.</li>
</ul>
<h2>Pregătește înregistrarea</h2>
<p>Folosește varianta cu vocile cele mai curate. Dacă ai montajul fără muzică, transcrie-l pe acela: muzica de sub voci scade precizia. La înregistrare, un microfon pentru fiecare om și mai puține vorbe suprapuse ajută mai mult decât orice corectură de după.</p>
<h2>Transcrierea, pas cu pas</h2>
<ol>
<li>În <a href="../../index.html">BOBO Transcriere</a> treci în dicționarul personal numele invitatului, al emisiunii și termenii din subiect.</li>
<li>Alegi șablonul <strong>Podcast</strong>. Are vorbitorii separați și paragrafe scurte, pe replici.</li>
<li>Alegi câți vorbitori sunt, dacă știi. Este mai precis decât numărarea automată.</li>
<li>Tragi fișierul episodului în fereastră. Merg MP3, WAV, M4A, dar și fișierele video. Transcrierea pornește singură.</li>
<li>După transcriere, schimbi „Vorbitor 1” și „Vorbitor 2” cu numele oamenilor. Se modifică peste tot.</li>
<li>Asculți pasajele nesigure: dai clic pe un cuvânt și redarea pornește de acolo.</li>
</ol>
<p>Ai un sezon întreg? Adaugi folderul cu episoade în coadă și îl lași peste noapte. Programul exportă singur rezultatele și, dacă vrei, oprește calculatorul la final.</p>
<p>Vezi un <a href="../../exemple/exemplu-1-podcast-3-vorbitori.pdf">exemplu PDF cu trei vorbitori</a>. Textul lui este scris de noi, pentru demonstrație.</p>
<h2>Ce publici: transcrierea sau un articol?</h2>
${tabel(['Ce vrei', 'Ce faci cu textul'], [
      ['Transcriere completă', 'o corectezi, pui numele vorbitorilor și subtitluri la fiecare temă nouă'],
      ['Articol', 'alegi trei-cinci idei, le rescrii pe scurt și păstrezi câteva citate exacte'],
      ['Descriere cu capitole', 'exporți cu marcaje de timp și iei minutul la care începe fiecare temă'],
      ['Clipuri scurte', 'cauți în text fraza bună și îi afli momentul din înregistrare'],
      ['Subtitrări', 'exporți SRT sau VTT și le încarci lângă varianta video'],
    ])}
<p>Vorba scrisă cuvânt cu cuvânt obosește cititorul. Scoate repetițiile și începuturile de frază abandonate, dar nu schimba sensul. Ce pui între ghilimele trebuie să fie ce a spus omul.</p>
<h2>Dacă episodul este doar online</h2>
<p>Poți lipi linkul unui clip sau al unui playlist YouTube și primești textul. Respectă însă <strong>dreptul de autor</strong>: un episod public nu este liber de folosit oricum. Transcrie propriile emisiuni, materiale cu licență liberă sau episoade pentru care ai acordul autorului. Pentru citate scurte, spune mereu sursa. Pașii sunt în ghidul <a href="../text-din-video-youtube-facebook/index.html">text din video</a>.</p>
<h2>Listă de verificare înainte de publicare</h2>
<ul>
<li>Numele invitatului și ale firmelor sunt scrise corect.</li>
<li>Cifrele, anii și titlurile de cărți sunt verificate.</li>
<li>Replicile sunt puse la omul potrivit, mai ales unde s-a vorbit simultan.</li>
<li>Ce s-a tăiat la montaj nu apare în text.</li>
<li>Invitatul știe că publici și varianta scrisă.</li>
</ul>
<h2>Cât costă</h2>
<p>Primele 30 de zile ai toate funcțiile gratuit. După aceea, fără licență poți transcrie doar înregistrări de până la 5 minute, deci pentru un episod întreg ai nevoie de <a href="../../preturi/index.html">licență</a>: o singură plată, fără abonament. Pentru varianta video, vezi și <a href="../subtitrari-srt-automate/index.html">cum faci subtitrări SRT</a>.</p>`,
  },
  {
    id: 'inregistrare-telefon-reportofon-in-text', data: '2026-12-25', img: 'transcriere/img/coada.jpg',
    titlu: 'Cum scoți textul dintr-o înregistrare de pe telefon sau reportofon', scurt: 'Text din înregistrare telefon, reportofon',
    desc: 'Cum aduci pe calculator o înregistrare de pe telefon sau reportofon și o transformi în text în română, plus sfaturi pentru sunet clar și fișiere foarte lungi.',
    lead: 'Înregistrarea e gata, dar stă în telefon. Iată cum o aduci pe calculator, cum o transformi în text și cum înregistrezi mai bine data viitoare.',
    corp: `<h2>Pe scurt</h2>
<ol>
<li>Muți fișierul de pe telefon sau reportofon pe calculator.</li>
<li>Îl transcrii, de obicei fără să îl convertești.</li>
<li>Verifici pasajele neclare și exporți textul.</li>
</ol>
<p>Merită să te uiți întâi în aplicația de înregistrare a telefonului. Unele au o transcriere proprie. Dacă a ta o are și știe româna, pentru o notă scurtă s-ar putea să-ți fie de ajuns.</p>
<h2>1. Adu înregistrarea pe calculator</h2>
${tabel(['Metoda', 'Când e potrivită'], [
      ['<strong>Cablu USB</strong>', 'fișiere mari sau multe; reportofoanele cu USB apar de obicei ca un stick'],
      ['<strong>Cardul de memorie</strong>', 'reportofoane cu card, dacă ai cititor de carduri'],
      ['<strong>Email către tine</strong>', 'înregistrări scurte; fișierele mari pot fi refuzate'],
      ['<strong>Spațiu online</strong>', 'comod, dar fișierul trece pe serverul altcuiva'],
    ])}
<p>În aplicația de înregistrare, caută opțiunea de partajare, trimitere sau salvare în fișiere. Numele butonului diferă de la un telefon la altul. <strong>Copiază, nu muta:</strong> păstrează originalul până ai verificat textul.</p>
<p>Redenumește fișierul imediat, de exemplu „2026-12-25 interviu primar”. Peste o lună, „Înregistrare 47” nu îți mai spune nimic.</p>
<h2>2. Transcrie fișierul</h2>
<p>Tragi înregistrarea în <a href="../../index.html">BOBO Transcriere</a>. Sunt acceptate formatele uzuale, printre care M4A, MP3, WAV, WMA și AAC, așa că, de obicei, nu trebuie convertit nimic. Româna este limba implicită.</p>
<ul>
<li><strong>Vorbești doar tu?</strong> Oprește separarea vorbitorilor. Merge mai repede.</li>
<li><strong>Sunt mai mulți?</strong> Pornește separarea și spune câți sunt.</li>
<li><strong>Ai multe fișiere?</strong> Adaugă folderul întreg. Se transcriu pe rând, chiar și peste noapte.</li>
<li><strong>Durează ore?</strong> Înregistrarea este împărțită singură în bucăți, tăiate în pauze. Dacă se oprește curentul, continuă de unde a rămas.</li>
</ul>
<h2>3. Verifică și salvează</h2>
<p>Pasajele neclare pot fi marcate cu <strong>[neclar]</strong>, ca să știi unde să asculți din nou. În editor, dai clic pe un cuvânt și sunetul pornește de acolo. Poți reda mai rar, până la jumătate din viteză. La final exporți în Word, PDF sau TXT.</p>
<h2>Când înregistrarea se aude slab</h2>
<p>Dacă nici tu nu înțelegi un cuvânt când asculți cu căști, probabil nu îl va înțelege nici programul. Încearcă totuși:</p>
<ul>
<li>scrie în dicționarul personal numele și termenii la care te aștepți;</li>
<li>folosește modelul mare, large-v3-turbo, dacă ai destulă memorie;</li>
<li>fă o probă cu un fragment scurt înainte de o înregistrare de câteva ore.</li>
</ul>
<h2>Cum înregistrezi mai bine data viitoare</h2>
<ul>
<li>Pune telefonul aproape de cel care vorbește, cu microfonul liber, nu în buzunar.</li>
<li>Așază-l pe ceva moale. Masa transmite fiecare bătaie de deget.</li>
<li>Oprește muzica, ventilatorul și notificările.</li>
<li>Fă o probă de zece secunde și ascult-o.</li>
<li>Verifică bateria și spațiul liber înainte de o înregistrare lungă.</li>
<li>Spune la început data, locul și cine este de față.</li>
</ul>
<h2>Cere acordul</h2>
<p>Dacă înregistrezi alți oameni, spune-le înainte și explică la ce folosești înregistrarea. Nu publica și nu da mai departe textul fără acordul lor. BOBO Transcriere lucrează pe calculatorul tău și nu trimite înregistrarea pe internet.</p>
<h2>Cât costă</h2>
<p>Primele 30 de zile sunt gratuite, cu toate funcțiile. Apoi, notele de până la 5 minute rămân gratuite, oricâte. Pentru înregistrări mai lungi există <a href="../../preturi/index.html">licența pe viață</a>.</p>
<p>Ai primit un mesaj vocal, nu o înregistrare? Vezi <a href="../mesaj-vocal-whatsapp-in-text/index.html">mesaj vocal WhatsApp în text</a>. Pentru o întâlnire de lucru, citește <a href="../proces-verbal-sedinta-din-inregistrare/index.html">cum faci procesul-verbal din înregistrare</a>.</p>`,
  },
];
