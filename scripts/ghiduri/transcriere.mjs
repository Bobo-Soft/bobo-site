// Ghiduri BOBO Transcriere (se adaugă celor din scripts/genereaza-ghiduri.mjs). Funcțiile sunt verificate în transcriere/manual și transcriere/functii.
const tabel = (cap, randuri) => `<div class="table-wrap"><table><thead><tr>${cap.map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>${randuri.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

export default [
  {
    id: 'proces-verbal-sedinta-din-inregistrare', data: '2026-12-25', img: 'transcriere/img/editor-podcast.jpg',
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
<li>În dicționarul personal treci numele participanților și prescurtările voastre. Vezi <a href="../nume-proprii-termeni-in-transcriere/index.html">cum corectezi numele scrise greșit</a>.</li>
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
<p>Numele proprii, cifrele și termenii de specialitate sunt locurile unde greșesc cel mai des ambele metode. Verifică-le separat. La numere de telefon, sume și date, ascultă din nou înregistrarea. Pentru nume ai un ghid separat: <a href="../nume-proprii-termeni-in-transcriere/index.html">nume proprii scrise greșit în transcriere</a>.</p>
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
  {
    id: 'text-si-subtitrare-conferinta', data: '2026-12-27', img: 'transcriere/exemple/exemplu-2-interviu-vorbitori-redenumiti.jpg',
    titlu: 'Extragere text și subtitrare pentru o conferință înregistrată', scurt: 'Extragere text și subtitrare conferință',
    desc: 'Cum scoți textul și subtitrarea SRT din înregistrarea unei conferințe: vorbitori cu nume, corectură pe sesiuni, câte un fișier pentru fiecare clip publicat.',
    lead: 'Ai câteva ore de înregistrare, mai mulți vorbitori și două lucruri de livrat: textul prezentărilor și subtitrarea pentru video. Le scoți pe amândouă din aceeași transcriere, dacă lucrezi în ordinea bună.',
    corp: `<h2>Pe scurt</h2>
<ol>
<li>Alegi înregistrarea cu sunetul cel mai curat și montezi întâi clipurile.</li>
<li>Pregătești lista cu numele vorbitorilor și termenii din program.</li>
<li>Transcrii fiecare clip, cu vorbitorii separați.</li>
<li>Pui numele oamenilor și corectezi textul o singură dată.</li>
<li>Exporți de două ori: Word sau PDF pentru text, SRT pentru subtitrare.</li>
</ol>
<h2>1. Întâi montajul, apoi subtitrarea</h2>
<p>O subtitrare ține minte secunda la care apare fiecare replică. Dacă tai începutul clipului după ce ai făcut fișierul SRT, toate replicile rămân decalate. De aceea, ordinea contează:</p>
<ul>
<li>taie pauzele, probele de microfon și discuțiile dinainte de început;</li>
<li>fă câte un clip pentru fiecare prezentare, dacă așa le publici;</li>
<li>abia apoi transcrie clipurile finale.</li>
</ul>
<p>Vrei doar textul, fără video? Atunci poți transcrie direct înregistrarea întreagă.</p>
<h2>2. Alege sunetul bun</h2>
<p>La o conferință există adesea mai multe înregistrări: camera din spatele sălii, mixerul de sunet, telefonul cuiva. Cea de la mixer este de obicei cea mai clară, fiindcă vine direct din microfoane. Camera din spate prinde și ecoul sălii. Întreabă echipa tehnică înainte de eveniment dacă îți poate da fișierul audio.</p>
<p>Un punct slab sunt întrebările din public. Dacă omul nu are microfon, se aude greu. Roagă moderatorul să repete întrebarea la microfon: o aude sala și ajunge și în text.</p>
<h2>3. Fă lista de nume înainte</h2>
<p>Programul conferinței are deja aproape tot ce îți trebuie: numele vorbitorilor, instituțiile, titlurile prezentărilor, prescurtările. Ține lista lângă tine la corectură. Numele proprii și termenii rari sunt locurile unde transcrierea automată greșește cel mai des.</p>
<h2>4. Text sau subtitrare: ce diferă</h2>
${tabel(['', 'Textul conferinței', 'Subtitrarea'], [
      ['<strong>Pentru cine</strong>', 'cine vrea să citească sau să citeze', 'cine se uită la video'],
      ['<strong>Format</strong>', 'DOCX, PDF sau TXT', 'SRT pentru platforme video, VTT pentru playere din pagini web'],
      ['<strong>Vorbitori</strong>', 'numele la fiecare intervenție', 'de obicei nu e nevoie, omul se vede pe ecran'],
      ['<strong>Cât corectezi</strong>', 'poți scoate repetiții și reveniri', 'rămâi aproape de ce se aude'],
      ['<strong>Câte fișiere</strong>', 'unul pentru toată ziua sau pe sesiuni', 'câte unul pentru fiecare clip'],
    ])}
<h2>5. Pașii în BOBO Transcriere</h2>
<p><a href="../../index.html">BOBO Transcriere</a> este un program pentru Windows. Fișierele se transcriu pe calculatorul tău, nu pe un server.</p>
<ol>
<li>Treci numele și termenii din program în dicționarul personal. Ajută și la recunoaștere, nu doar la corectură.</li>
<li>Adaugi clipurile sau folderul întreg în coadă și alegi șablonul <strong>Conferință</strong>. Are deja vorbitorii separați.</li>
<li>Scrii câți vorbitori sunt în fiecare clip, dacă știi. Este mai precis decât numărarea automată.</li>
<li>Lași coada să lucreze, la nevoie peste noapte. O înregistrare de câteva ore este împărțită singură în bucăți.</li>
<li>Redenumești „Vorbitor 1” în „Moderator” sau cu numele omului. Se schimbă în tot documentul.</li>
<li>Corectezi în editor: dai clic pe un cuvânt și îl auzi. Sincronizarea cu sunetul se păstrează.</li>
<li>Exporți DOCX sau PDF pentru text și SRT sau VTT pentru subtitrare.</li>
</ol>
<p>Programul scrie în limba vorbită și nu traduce. Dacă un invitat vorbește în engleză, transcrie prezentarea lui separat și alege limba engleză.</p>
<h2>Și textul de pe diapozitive?</h2>
<p>Dacă înregistrarea este deja online, poți lipi linkul. La linkuri, programul poate citi și textul afișat pe ecran. La clipurile mai lungi de 10 minute bifezi tu opțiunea „Citește și textul de pe ecran”. Rezultatul apare în Word, PDF și TXT, nu în subtitrare. Pentru un fișier de pe calculator, mai simplu este să ceri vorbitorului prezentarea.</p>
<h2>Verifică înainte să publici</h2>
<ul>
<li>Pornește clipul cu subtitrarea și uită-te la început, la mijloc și la sfârșit. Dacă e decalată de la început sau de la un punct încolo, probabil clipul a fost tăiat după transcriere.</li>
<li>Verifică fiecare nume, cifră și citat. La o conferință, ele ajung ușor în presă.</li>
<li>Ascultă locurile unde s-a vorbit simultan, mai ales la mesele rotunde.</li>
<li>Întreabă vorbitorii dacă sunt de acord cu publicarea textului și a înregistrării.</li>
</ul>
<h2>Cât costă</h2>
<p>În primele 30 de zile ai toate funcțiile gratuit, pentru înregistrări de orice lungime. Poți transcrie și o conferință întreagă. După aceea, fără licență transcrii înregistrări de cel mult 5 minute. Vezi <a href="../../preturi/index.html">prețul licenței</a>.</p>
<p>Unde încarci fișierul SRT găsești în ghidul <a href="../subtitrari-srt-automate/index.html">subtitrări SRT automate</a>. Conferința a fost online? Vezi <a href="../transcriere-inregistrare-zoom-teams-meet/index.html">cum transcrii o înregistrare Zoom, Teams sau Meet</a>.</p>`,
  },
  {
    id: 'transcriere-inregistrare-zoom-teams-meet', data: '2026-12-27', img: 'transcriere/img/coada.jpg',
    titlu: 'Transcriere Zoom, Teams sau Google Meet: din înregistrare în text', scurt: 'Transcriere Zoom, Teams, Meet în text',
    desc: 'Unde găsești înregistrarea unei întâlniri Zoom, Teams sau Google Meet, ce fișier alegi și cum o transformi în text în română, cu vorbitorii separați.',
    lead: 'Întâlnirea online s-a terminat și ai înregistrarea, sau cel puțin știi că există. Iată unde o cauți, ce fișier iei și cum ajungi la un text pe care îl poți folosi.',
    corp: `<h2>Pe scurt</h2>
<ol>
<li>Verifici dacă platforma a făcut deja o transcriere în română.</li>
<li>Dacă nu, găsești înregistrarea și o descarci pe calculator.</li>
<li>O transcrii ca pe orice fișier audio sau video.</li>
<li>Pui numele oamenilor și verifici ce contează.</li>
</ol>
<h2>Ai poate deja o transcriere</h2>
<p>Unele conturi au transcriere inclusă. Depinde de abonament, de setările alese de administrator și de limbă. De obicei trebuie pornită înainte sau în timpul întâlnirii, nu după. Uită-te întâi în pagina sau în chatul întâlnirii. Dacă textul există și este bun, nu mai ai nevoie de altceva.</p>
<h2>Unde găsești înregistrarea</h2>
${tabel(['Platforma', 'Unde o cauți'], [
      ['<strong>Zoom</strong>, salvată pe calculator', 'folderul Zoom din Documente, pe calculatorul celui care a înregistrat'],
      ['<strong>Zoom</strong>, salvată în cloud', 'contul gazdei, pe site-ul Zoom, la „Recordings &amp; Transcripts”'],
      ['<strong>Teams</strong>, întâlnire obișnuită', 'de obicei OneDrive-ul organizatorului, uneori al celui care a pornit înregistrarea; o găsești și din chatul întâlnirii'],
      ['<strong>Teams</strong>, întâlnire într-un canal', 'site-ul SharePoint al echipei, în folderul Recordings'],
      ['<strong>Google Meet</strong>', 'Google Drive-ul organizatorului, în folderul „Google Meet”; cele dinainte de vara lui 2026 pot fi în subfolderul „Legacy Meet Recordings” (fostul „Meet Recordings”)'],
    ])}
<p>Locurile acestea se pot schimba, iar administratorul contului poate avea alte reguli. Nu găsești fișierul? Întreabă organizatorul: de cele mai multe ori înregistrarea stă în contul lui, nu în al tău.</p>
<p><strong>Nu amâna descărcarea.</strong> La Teams, înregistrările au implicit un termen de expirare de 120 de zile, pe care administratorul îl poate schimba (la unele conturi de școală este mai scurt). Salvează o copie cât încă există.</p>
<h2>Ce fișier alegi</h2>
<p>Înregistrarea făcută de Zoom pe calculator are de obicei un fișier video MP4 și unul audio M4A. Pentru text ajunge cel audio: este mai mic și se copiază mai repede. Dacă vrei să pui subtitrare pe video, transcrie chiar clipul pe care îl publici, ca timpii să se potrivească.</p>
<p>La înregistrarea pe calculator, Zoom are și o opțiune care salvează un fișier audio separat pentru fiecare participant. Trebuie pornită din setări înainte de întâlnire. Este utilă când oamenii vorbesc des unul peste altul, dar ai mai multe texte de pus cap la cap.</p>
<h2>Transcrierea, pas cu pas</h2>
<p>Pentru înregistrări pe care nu vrei să le urci pe încă un site, <a href="../../index.html">BOBO Transcriere</a> lucrează pe calculatorul tău, cu Windows. Nu intră în întâlnire și nu o înregistrează: pornește de la fișierul descărcat.</p>
<ol>
<li>Tragi fișierul MP4 sau M4A în fereastră. Nu trebuie convertit.</li>
<li>Alegi șablonul <strong>General</strong> pentru o ședință, <strong>Interviu</strong> pentru o discuție în doi sau <strong>Curs</strong> pentru un webinar.</li>
<li>Pornești separarea vorbitorilor și scrii câți au vorbit. Cine a stat cu microfonul închis nu se numără.</li>
<li>Pui numele în locul etichetelor „Vorbitor 1”, „Vorbitor 2”. Programul nu preia numele din platformă, așa că asculți câte o replică a fiecăruia.</li>
<li>Exporți în Word, PDF sau TXT, cu marcaje de timp dacă vrei să te întorci la înregistrare.</li>
</ol>
<h2>De ce se aude prost o întâlnire online</h2>
<ul>
<li><strong>Conexiunea slabă</strong> taie silabe. Ce nu a ajuns în înregistrare nu poate fi recuperat de niciun program.</li>
<li><strong>Mai mulți oameni la un singur laptop</strong> se aud diferit, după cât de departe stau.</li>
<li><strong>Difuzorul pornit</strong> aduce ecou. Căștile rezolvă problema.</li>
</ul>
<p>Data viitoare, roagă participanții să folosească căști și să închidă microfonul când ascultă. La început, cere fiecăruia să-și spună numele. Vei recunoaște vocile mult mai ușor.</p>
<h2>Spune că înregistrezi</h2>
<p>Anunță participanții înainte și explică la ce folosești înregistrarea și textul. Verifică și regulile organizației tale. Mesajul automat al platformei nu le spune oamenilor cine va citi transcrierea sau cât o păstrezi. Textul de aici este informativ, nu consultanță juridică.</p>
<h2>Ce faci cu textul</h2>
<ul>
<li>Ai nevoie de un document oficial? Vezi <a href="../proces-verbal-sedinta-din-inregistrare/index.html">cum faci procesul-verbal din înregistrare</a>.</li>
<li>A fost un interviu de cercetare? Citește <a href="../transcriere-interviuri-licenta-cercetare/index.html">pașii pentru licență și cercetare</a>.</li>
<li>Publici înregistrarea unei conferințe? Vezi <a href="../text-si-subtitrare-conferinta/index.html">cum scoți textul și subtitrarea</a>.</li>
</ul>
<h2>Cât costă</h2>
<p>Primele 30 de zile sunt gratuite, cu toate funcțiile. Apoi, fără licență, transcrii înregistrări de cel mult 5 minute. Pentru o ședință întreagă ai nevoie de <a href="../../preturi/index.html">licență</a>, o singură plată, fără abonament.</p>`,
    surse: [
      ['Zoom: înregistrările de pe calculator și folderul lor', 'https://support.zoom.com/hc/en/article?id=zm_kb&amp;sysparm_article=KB0063423'],
      ['Zoom: înregistrările din cloud', 'https://support.zoom.com/hc/en/article?id=zm_kb&amp;sysparm_article=KB0067567'],
      ['Zoom: formatele fișierelor de înregistrare', 'https://support.zoom.com/hc/en/article?id=zm_kb&amp;sysparm_article=KB0064394'],
      ['Microsoft: expirarea înregistrărilor din Teams', 'https://learn.microsoft.com/en-us/microsoftteams/manage-teams-recording-expiration-policy'],
      ['Microsoft: găsirea înregistrărilor din Teams', 'https://support.microsoft.com/en-us/teams/meetings/start-stop-and-find-meeting-recordings-in-microsoft-teams'],
      ['Google Meet: înregistrarea unei întâlniri', 'https://support.google.com/meet/answer/9308681?hl=en'],
    ],
    citit: 'Locul și formatul înregistrărilor sunt luate din fragmentele paginilor de ajutor afișate în rezultatele căutării, la 27 decembrie 2026. Platformele le pot schimba: deschide pagina de ajutor înainte să te bazezi pe ele.',
  },
  {
    id: 'transcriere-interviu-pentru-presa', data: '2026-12-28', img: 'transcriere/exemple/exemplu-2-interviu-vorbitori-redenumiti.jpg',
    titlu: 'Cum transcrii un interviu pentru presă și alegi citatele', scurt: 'Transcriere interviu pentru presă',
    desc: 'De la înregistrare la articol: ce transcrii, cum alegi citatele, cum cureți o frază fără să-i schimbi sensul și ce verifici înainte de publicare.',
    lead: 'Din 40 de minute de discuție publici poate zece fraze. Transcrierea te ajută să le găsești repede și să fii sigur că omul chiar așa a spus.',
    corp: `<h2>Pe scurt</h2>
<ol>
<li>Notezi, în timpul interviului, minutul la care s-a spus ceva important.</li>
<li>Transcrii înregistrarea întreagă, cu vorbitorii separați.</li>
<li>Marchezi pasajele bune și le asculți din nou.</li>
<li>Cureți citatul, fără să-i schimbi sensul.</li>
<li>Verifici numele, cifrele și contextul, apoi scrii.</li>
</ol>
<h2>Înainte să pornești înregistrarea</h2>
<ul>
<li><strong>Spune că înregistrezi</strong> și unde va apărea textul. Pornește înregistrarea și cere-i omului să repete că este de acord.</li>
<li><strong>Cere-i să-și spună numele și funcția,</strong> literă cu literă dacă e nevoie. Rămâne pe înregistrare, exact cum vrea să fie scris.</li>
<li><strong>Stabilește ce nu se publică.</strong> Dacă ceva se spune „în afara înregistrării”, notează clar unde începe și unde se termină.</li>
<li><strong>Lasă pauze.</strong> Nu vorbi peste răspuns, nici măcar cu „da, da”. Două voci suprapuse se transcriu cel mai prost.</li>
</ul>
<h2>Ce fel de transcriere îți trebuie</h2>
${tabel(['Ce scrii', 'Ce transcriere folosești'], [
      ['Interviu întrebare și răspuns', 'toată discuția, curățată de ezitări, apoi scurtată'],
      ['Articol cu câteva citate', 'toată discuția ca sursă, dar corectezi numai pasajele pe care le folosești'],
      ['Declarație disputată sau sensibilă', 'cuvânt cu cuvânt, cu ezitări și reveniri, verificată de două ori cu sunetul'],
      ['Portret sau reportaj', 'pasajele în care omul povestește, plus notițele tale despre loc și gesturi'],
    ])}
<h2>Exemplu: aceeași frază, în trei variante</h2>
<p>Fraza este inventată de noi, ca să se vadă diferența.</p>
${tabel(['Varianta', 'Textul'], [
      ['Cum s-a auzit', '„Păi, ăă, noi am, am cerut banii în martie, nu, în aprilie, și nici până azi, vă spun sincer, n-am primit un răspuns.”'],
      ['Curățată corect', '„Noi am cerut banii în aprilie și nici până azi, vă spun sincer, n-am primit un răspuns.”'],
      ['Greșit', '„Autoritățile refuză să ne dea banii ceruți în aprilie.”'],
    ])}
<p>În a doua variantă au dispărut bâlbele și luna spusă greșit, pe care omul a corectat-o singur. În a treia, „n-am primit un răspuns” a devenit „refuză”. Nu mai este un citat, ci interpretarea ta. O poți scrie, dacă o poți susține, dar fără ghilimele.</p>
<h2>Reguli simple pentru citate</h2>
<ul>
<li>Scoate „ăă”, cuvintele repetate și începuturile de frază abandonate.</li>
<li>Nu schimba cuvintele care arată cât de sigur e omul: „cred”, „poate”, „probabil”, „din câte știu”.</li>
<li>Când tai din mijloc, pune […]. Dacă tăietura schimbă sensul, renunță la ea.</li>
<li>Nu lipi două răspunsuri din momente diferite într-un singur citat.</li>
<li>Când adaugi un cuvânt ca să se înțeleagă, pune-l între paranteze drepte: „A venit [primarul] și ne-a spus.”</li>
<li>Uită-te și la întrebare. Un „da” nu înseamnă nimic fără ea.</li>
</ul>
<p>Redacția ta poate avea reguli mai stricte. Ele au întâietate.</p>
<h2>Pașii în BOBO Transcriere</h2>
<p><a href="../../index.html">BOBO Transcriere</a> este un program pentru Windows. Înregistrarea se transcrie pe calculatorul tău, nu pe un server, ceea ce contează când ai o sursă care nu vrea să fie cunoscută.</p>
<ol>
<li>Pui în dicționar numele omului, al instituției și al localităților. Vezi <a href="../nume-proprii-termeni-in-transcriere/index.html">cum corectezi numele scrise greșit</a>.</li>
<li>Alegi șablonul <strong>Interviu</strong>, care are vorbitorii separați. Dacă ați fost doi, scrii doi.</li>
<li>Tragi fișierul în fereastră. După transcriere, redenumești „Vorbitor 1” și „Vorbitor 2”.</li>
<li>Cauți cu Ctrl + F cuvintele din notițele tale: o sumă, un nume, un loc.</li>
<li>Dai clic pe primul cuvânt al citatului și asculți. Dacă se aude greu, pui viteza la 0,5×.</li>
<li>Pentru pasajele sensibile apeși „Arată textul brut”, ca să vezi și ce a scos curățarea.</li>
<li>Exporți în Word cu marcaje de timp. La orice întrebare a redactorului știi minutul.</li>
</ol>
<h2>Listă de verificare înainte de publicare</h2>
<ul>
<li>Fiecare citat a fost ascultat, nu doar citit în transcriere.</li>
<li>Cifrele, datele și funcțiile sunt verificate și din altă sursă.</li>
<li>Replica este pusă la omul potrivit.</li>
<li>Cuvintele care schimbă sensul, mai ales „nu”, se aud clar în înregistrare.</li>
<li>Ce ați stabilit că nu se publică nu apare în text.</li>
<li>Înregistrarea și transcrierea neatinsă sunt păstrate, cât cere redacția.</li>
</ul>
<p>Un „nu” pierdut de transcriere poate întoarce o declarație pe dos. De aceea, niciun citat nu pleacă la publicare direct din textul automat.</p>
<p>Lucrezi la o lucrare de facultate, nu la un articol? Vezi <a href="../transcriere-interviuri-licenta-cercetare/index.html">transcrierea interviurilor pentru licență</a>. Dacă înregistrarea e pe telefon, începe cu <a href="../inregistrare-telefon-reportofon-in-text/index.html">cum o aduci pe calculator</a>.</p>`,
    citit: 'Ghid practic de lucru, nu consultanță juridică.',
  },
  {
    id: 'nume-proprii-termeni-in-transcriere', data: '2026-12-28', img: 'transcriere/img/editor-podcast.jpg',
    titlu: 'Nume proprii scrise greșit în transcriere: cum le corectezi', scurt: 'Nume scrise greșit în transcriere',
    desc: 'De ce greșește transcrierea automată numele și termenii rari, cum faci o listă înainte, ce înlocuiri sunt sigure și cum verifici totul în câteva minute.',
    lead: 'Un nume apare de treizeci de ori într-o înregistrare și e scris greșit în patru feluri. Îl repari o dată, nu de treizeci de ori.',
    corp: `<h2>De ce apar greșelile</h2>
<p>Programul scrie ce i se pare cel mai probabil. „Mihai” l-a întâlnit des, așa că îl scrie bine. Un nume de sat, un medicament sau o prescurtare din firma ta sună pentru el ca niște cuvinte obișnuite, iar el le scrie pe acelea.</p>
<p>De aici vine și partea ascunsă: greșeala arată bine. Textul are sens gramatical, iar corectorul din Word nu subliniază nimic.</p>
<h2>1. Fă lista înainte de transcriere</h2>
<p>Îți ia câteva minute și scutește cea mai mare parte din corectură. Adună:</p>
<ul>
<li>numele celor care vorbesc și ale celor despre care se vorbește;</li>
<li>localitățile, străzile, instituțiile și firmele;</li>
<li>termenii de specialitate și prescurtările;</li>
<li>titlurile de cărți, de proiecte sau de legi care vor fi pomenite.</li>
</ul>
<p>Le găsești în invitație, în programul evenimentului, în emailuri sau pe foaia de prezență. Copiază-le de acolo, nu le scrie din memorie.</p>
<h2>2. Pune-le în dicționarul personal</h2>
<p>În <a href="../../index.html">BOBO Transcriere</a>, <strong>Dicționar</strong> din meniu face două lucruri. Termenii din listă îi sunt dați motorului ca indiciu, deci apar corect mai des. Apoi, după transcriere, înlocuirile „greșit → corect” repară ce a scăpat.</p>
<p>Un exemplu, pentru o ședință de consiliu local. Situația și numele persoanei sunt inventate:</p>
${tabel(['Ce ai auzit în înregistrare', 'Ce poate apărea în text', 'Ce pui în dicționar'], [
      ['Doamna Zsófia Bíró', 'doamna Jofia Biro', 'termenul „Zsófia Bíró” și înlocuirea „Jofia Biro” → „Zsófia Bíró”'],
      ['satul Groșii Țibleșului', 'satul Groși Țibleșului', 'termenul „Groșii Țibleșului” și înlocuirea „Groși Țibleșului” → „Groșii Țibleșului”'],
      ['PUZ-ul', 'puzul, pusul', 'înlocuirea „puzul” → „PUZ-ul”, dar nu și „pusul”'],
    ])}
<h2>3. Atenție la înlocuirile periculoase</h2>
<p>O înlocuire se aplică peste tot. De aceea, „pusul” rămâne în afara dicționarului: poate fi și cuvântul obișnuit. Ține cont de trei reguli:</p>
<ul>
<li><strong>Forma greșită să nu fie un cuvânt real.</strong> „Baciu” poate fi un nume sau un cioban. Aici corectezi de mână.</li>
<li><strong>Folosește expresia întreagă,</strong> nu doar un cuvânt scurt. „domnul baciu” → „domnul Baciu” e mai sigur decât „baciu” → „Baciu”.</li>
<li><strong>Gândește-te la forme.</strong> „Popescu”, „lui Popescu” și „Popeștilor” sunt lucruri diferite. Adaugă numai formele pe care chiar le-ai văzut greșite.</li>
</ul>
<h2>4. Corectează după transcriere</h2>
<ol>
<li>Caută cu Ctrl + F o bucată sigură din nume, de exemplu „Țibleș”. Vezi toate variantele.</li>
<li>Dă clic pe un loc îndoielnic și ascultă-l.</li>
<li>Deschide „Caută și înlocuiește” cu Ctrl + H. Scrii forma greșită și pe cea corectă.</li>
<li>Apasă „Adaugă în dicționar”, dacă numele va mai apărea și în alte înregistrări.</li>
</ol>
<p>Ai completat dicționarul abia după transcriere? „Refă curățarea din textul brut” face textul din nou, cu dicționarul de acum. Corecturile făcute de mână se înlocuiesc. Programul te întreabă întâi și păstrează o copie, dar e mai bine să folosești butonul înainte să te apuci de corectat.</p>
<h2>5. Verifică numele separat</h2>
<p>Nu încerca să prinzi numele în timp ce citești tot textul. Fă o trecere numai pentru ele:</p>
<ul>
<li>ia lista de la pasul 1 și caută fiecare nume; dacă unul lipsește cu totul, probabil e scris altfel;</li>
<li>uită-te la cuvintele cu majusculă în mijlocul frazei;</li>
<li>ascultă locurile marcate cu [neclar], dacă ai pornit marcarea;</li>
<li>verifică cifrele, sumele și datele, care greșesc la fel de discret.</li>
</ul>
<p>Când nu ești sigur cum se scrie un nume, întreabă omul. O transcriere bună poate avea un semn de întrebare. Un nume ghicit, nu.</p>
<h2>Același dicționar, pentru toți</h2>
<p>Dicționarul se exportă și se importă ca fișier text. Dacă mai mulți colegi transcriu, folosiți aceeași listă și numele ies la fel în toate documentele. Pentru predici există deja o listă de termeni biblici, activă la șablonul Predică. O poți edita.</p>
<h2>Fără dicționar, în Word</h2>
<p>Ai primit textul gata făcut din altă parte? Înlocuiește cu Ctrl + H, bifează potrivirea literelor mari și mici și verifică fiecare înlocuire pe rând la cuvintele scurte. Merge, dar fără sunet alături nu poți afla ce s-a spus de fapt. Cere și înregistrarea.</p>
<p>Exemple pe situații găsești la <a href="../transcriere-interviu-pentru-presa/index.html">interviul pentru presă</a>, <a href="../proces-verbal-sedinta-din-inregistrare/index.html">procesul-verbal de ședință</a> și <a href="../text-si-subtitrare-conferinta/index.html">conferința înregistrată</a>.</p>`,
  },
];
