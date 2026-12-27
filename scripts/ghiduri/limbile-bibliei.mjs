// Ghidurile Limbile Bibliei cu BOBO: neutre confesional, fără dispute teologice. Se publică prin scripts/genereaza-ghiduri.mjs.
// Literele, numele, citirea și transliterarea sunt cele din lecțiile g1-g3 și h1-h4 (limbile-bibliei/date/gratuit.json).
const tabel = (cap, randuri) => `<div class="table-wrap"><table><thead><tr>${cap.map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>${randuri.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const G = (s) => `<span class="gr" lang="el">${s}</span>`;
const E = (s) => `<span class="eb" lang="he" dir="rtl">${s}</span>`;
const GM = (s) => `<span class="gr mare" lang="el">${s}</span>`;
const EM = (s) => `<span class="eb mare" lang="he" dir="rtl">${s}</span>`;
const FONT = '<link rel="stylesheet" href="../../limbile-bibliei.css">'; // fonturile pentru greacă și ebraică
const NESTLE = ['Nestle 1904: textul grecesc al Noului Testament, cu analiza fiecărui cuvânt', 'https://github.com/biblicalhumanities/Nestle1904'];
const OSHB = ['Open Scriptures Hebrew Bible: textul Codicelui din Leningrad, cu limba și analiza fiecărui cuvânt', 'https://github.com/openscriptures/morphhb'];

export default [
  {
    id: 'alfabetul-grecesc-litere-pronuntie', data: '2026-12-27', img: 'limbile-bibliei/img/lectie.jpg',
    titlu: 'Alfabetul grecesc: cele 24 de litere, cu nume, pronunție și exemple', scurt: 'Alfabetul grecesc cu pronunție',
    desc: 'Alfabetul grecesc într-un tabel complet: litere mari și mici, nume, pronunția erasmiană și câte un cuvânt din Noul Testament pentru fiecare literă.',
    lead: 'Tabelul complet, literele care păcălesc și semnele de deasupra vocalelor. La final poți citi singur primele cuvinte.',
    corp: `${FONT}
<h2>Pe scurt</h2>
<ul>
<li>Alfabetul grecesc are <strong>24 de litere</strong> și se scrie de la stânga la dreapta.</li>
<li>Sigma are două forme mici: ${G('ς')} la sfârșitul cuvântului și ${G('σ')} în rest.</li>
<li>În tabel este <strong>pronunția erasmiană</strong>, folosită în multe facultăți pentru greaca veche. Grecii de azi citesc altfel.</li>
</ul>
<h2>Tabelul literelor</h2>
<p>„Latin” arată cum se transcrie litera cu alfabetul nostru. Nu este mereu la fel cu citirea: ph se citește f, y se citește ü, iar ch este un h apăsat.</p>
${tabel(['Literă', 'Nume', 'Se citește', 'Latin', 'Exemplu'], [
      ['Α α', 'alfa', 'a', 'a', ['ἀγάπη', 'agápē', 'dragoste']],
      ['Β β', 'beta', 'b', 'b', ['βιβλίον', 'biblíon', 'carte, sul']],
      ['Γ γ', 'gamma', 'g ca în „gară”, și înainte de e, i', 'g', ['γῆ', 'gḗ', 'pământ']],
      ['Δ δ', 'delta', 'd', 'd', ['δόξα', 'dóxa', 'slavă']],
      ['Ε ε', 'epsilon', 'e scurt', 'e', ['ἐγώ', 'egṓ', 'eu']],
      ['Ζ ζ', 'zeta', 'z sau dz', 'z', ['ζωή', 'zōḗ', 'viață']],
      ['Η η', 'eta', 'e lung', 'ē', ['ἡμέρα', 'hēméra', 'zi']],
      ['Θ θ', 'theta', 't; la unii profesori, ca th din engleză („thing”)', 'th', ['θεός', 'theós', 'Dumnezeu, zeu']],
      ['Ι ι', 'iota', 'i', 'i', ['Ἰησοῦς', 'Iēsús', 'Isus (Iisus)']],
      ['Κ κ', 'kappa', 'c ca în „casă”', 'k', ['καρδία', 'kardía', 'inimă']],
      ['Λ λ', 'lambda', 'l', 'l', ['λόγος', 'lógos', 'cuvânt']],
      ['Μ μ', 'mi', 'm', 'm', ['μαθητής', 'mathētḗs', 'ucenic']],
      ['Ν ν', 'ni', 'n', 'n', ['νόμος', 'nómos', 'lege']],
      ['Ξ ξ', 'xi', 'x (cs)', 'x', ['σάρξ', 'sárx', 'carne, trup']],
      ['Ο ο', 'omicron', 'o scurt', 'o', ['ὁδός', 'hodós', 'drum, cale']],
      ['Π π', 'pi', 'p', 'p', ['πνεῦμα', 'pneúma', 'duh, vânt']],
      ['Ρ ρ', 'ro', 'r', 'r', ['ῥῆμα', 'rhḗma', 'cuvânt, lucru spus']],
      ['Σ σ ς', 'sigma', 's', 's', ['σοφία', 'sophía', 'înțelepciune']],
      ['Τ τ', 'tau', 't', 't', ['τέκνον', 'téknon', 'copil']],
      ['Υ υ', 'ipsilon', 'ü, ca în franceză „tu”', 'y', ['κύριος', 'kýrios', 'domn, Domnul']],
      ['Φ φ', 'fi', 'f', 'ph', ['φῶς', 'phṓs', 'lumină']],
      ['Χ χ', 'hi', 'h apăsat, ca în germană „Bach”', 'ch', ['Χριστός', 'Christós', 'Hristos, Unsul']],
      ['Ψ ψ', 'psi', 'ps', 'ps', ['ψυχή', 'psychḗ', 'suflet, viață']],
      ['Ω ω', 'omega', 'o lung', 'ō', ['φωνή', 'phōnḗ', 'glas, voce']],
    ].map(([l, n, c, t, [w, tr, s]]) => [GM(l), `<strong>${n}</strong>`, c, t, `${G(w)}<br><i>${tr}</i>, „${s}”`]))}
<h2>Litere care păcălesc</h2>
<ul>
<li>${G('ν')} este n, nu v.</li>
<li>${G('ρ')} este r, nu p.</li>
<li>${G('η')} este un e lung, nu n.</li>
<li>${G('χ')} este un h apăsat, nu x.</li>
<li>${G('ω')} este un o lung, nu w.</li>
<li>${G('γ')} se citește n înainte de ${G('γ, κ, ξ, χ')}: ${G('ἄγγελος')} se citește „ánghelos”, adică „înger, mesager”.</li>
</ul>
<h2>Două vocale, o singură silabă</h2>
${tabel(['Diftong', 'Se citește', 'Exemplu'], [
      ['αι', 'ai', 'καί', 'și'], ['ει', 'ei', 'εἰς', 'în, spre'], ['οι', 'oi', 'οἶκος', 'casă'], ['αυ', 'au', 'αὐτός', 'el'], ['ευ, ηυ', 'eu', 'εὐθύς', 'îndată'], ['ου', 'u', 'οὐρανός', 'cer'], ['υι', 'üi', 'υἱός', 'fiu'],
    ].map(([d, c, w, s]) => [G(d), c, `${G(w)}, „${s}”`]))}
<h2>Semnele de deasupra literelor</h2>
<ul>
<li><strong>Spiritul aspru</strong> se citește h: ${G('ὁ')} se citește „ho”. Pe ${G('ῥ')} de la începutul cuvântului nu se aude: citești simplu r.</li>
<li><strong>Spiritul lin</strong> nu se aude: ${G('ἐν')} se citește „en”.</li>
<li><strong>Accentele</strong> (${G('ά, ὰ, ᾶ')}) arată silaba pe care o apeși. În citirea de aici, toate trei sună la fel.</li>
<li><strong>Iota subscris</strong>, un ${G('ι')} mic sub vocală (${G('ᾳ, ῃ, ῳ')}), nu se pronunță.</li>
</ul>
<p>Atenție și la punctuație: în greacă, semnul „;” este semnul întrebării.</p>
<h2>Erasmiană sau modernă?</h2>
<p>În pronunția erasmiană, aproape fiecare literă are sunetul ei, deci ții minte mai ușor cum se scrie un cuvânt. În greaca de azi, ${G('η, ι, υ, ει, οι')} se citesc toate „i”. Alege una și rămâi la ea cât înveți. Înțelesul textului nu se schimbă.</p>
<h2>Cum înveți literele</h2>
<ol>
<li>Începe cu literele mici. Pe ele le întâlnești cel mai des în text.</li>
<li>Scrie fiecare literă de zece ori și spune-i sunetul cu voce tare.</li>
<li>Acoperă coloanele „Nume”, „Se citește” și „Latin” și spune din memorie numele și sunetul fiecărei litere. Apoi citește exemplele.</li>
<li>Încearcă apoi începutul din Ioan 1:1: ${G('Ἐν ἀρχῇ ἦν ὁ Λόγος')} (<i>En archḗ ḗn ho Lógos</i>), „La început era Cuvântul”.</li>
</ol>
<h2>Exersezi gratuit</h2>
<p>Primele trei lecții de greacă din <a href="../../index.html">Limbile Bibliei cu BOBO</a> sunt despre litere, spirite și accente. Sunt gratuite, cu teste, fără cont. Pasul următor: <a href="../cum-inveti-singur-greaca-biblica/index.html">cum înveți singur greaca biblică</a>. Dacă te atrage cealaltă limbă, vezi <a href="../alfabetul-ebraic-litere-forme-finale/index.html">alfabetul ebraic</a>.</p>`,
    surse: [NESTLE],
    citit: 'Numele, citirea și transcrierea literelor sunt cele din lecțiile cursului. Unele manuale scriu numele puțin altfel. Cuvintele-exemplu au fost căutate în textul Nestle 1904 la 27 decembrie 2026.',
  },
  {
    id: 'alfabetul-ebraic-litere-forme-finale', data: '2026-12-27', img: 'limbile-bibliei/img/citire.jpg',
    titlu: 'Alfabetul ebraic: cele 22 de litere, formele finale și vocalele', scurt: 'Alfabetul ebraic și formele finale',
    desc: 'Alfabetul ebraic într-un tabel complet: 22 de litere cu nume, pronunție și exemple, cele cinci forme finale, vocalele și literele ușor de confundat.',
    lead: 'Toate literele, de la alef la tav, cu citirea lor în română. Apoi formele finale, vocalele și un cuvânt citit pas cu pas.',
    corp: `${FONT}
<h2>Pe scurt</h2>
<ul>
<li>Alfabetul ebraic are <strong>22 de litere</strong>, toate consoane.</li>
<li>Se scrie și se citește <strong>de la dreapta la stânga</strong>.</li>
<li><strong>Cinci litere</strong> au altă formă la sfârșitul cuvântului.</li>
<li>Vocalele se notează cu puncte și linii puse sub, peste sau în litere.</li>
</ul>
<h2>Tabelul literelor</h2>
<p>Pronunția este una simplificată, apropiată de ebraica modernă. O folosesc multe școli și pentru textul biblic. „Latin” este transcrierea folosită în studiu.</p>
${tabel(['Literă', 'Nume', 'Se citește', 'Latin', 'Exemplu'], [
      ['א', '', 'alef', 'nu se aude', 'ʾ', ['אָב', 'av', 'tată']],
      ['ב', '', 'bet', `v; cu punct (${E('בּ')}): b`, 'v / b', ['בַּיִת', 'bayit', 'casă']],
      ['ג', '', 'ghimel', 'g ca în „gară”', 'g', ['גָּדוֹל', 'gadol', 'mare']],
      ['ד', '', 'dalet', 'd', 'd', ['דָּבָר', 'davar', 'cuvânt, lucru']],
      ['ה', '', 'he', 'h', 'h', ['הַר', 'har', 'munte']],
      ['ו', '', 'vav', 'v', 'v', ['וְאֵת', 'vəʾet', 'și (cu semnul obiectului)']],
      ['ז', '', 'zain', 'z', 'z', ['זֶבַח', 'zevaḥ', 'jertfă']],
      ['ח', '', 'het', 'h apăsat, din gât', 'ḥ', ['חַי', 'ḥay', 'viu']],
      ['ט', '', 'tet', 't', 'ṭ', ['טוֹב', 'ṭov', 'bun']],
      ['י', '', 'iod', 'i scurt, ca în „iarbă”', 'y', ['יוֹם', 'yom', 'zi']],
      ['כ', 'ך', 'kaf', `h apăsat; cu punct (${E('כּ')}): c ca în „casă”`, 'kh / k', ['כֶּסֶף', 'kesef', 'argint, bani']],
      ['ל', '', 'lamed', 'l', 'l', ['לֹא', 'lo', 'nu']],
      ['מ', 'ם', 'mem', 'm', 'm', ['מֶלֶךְ', 'melekh', 'rege']],
      ['נ', 'ן', 'nun', 'n', 'n', ['נֶפֶשׁ', 'nefesh', 'suflet, ființă']],
      ['ס', '', 'sameh', 's', 's', ['סוּס', 'sus', 'cal']],
      ['ע', '', 'ain', 'nu se aude; la origine, un sunet din gât', 'ʿ', ['עַם', 'ʿam', 'popor']],
      ['פ', 'ף', 'pe', `f; cu punct (${E('פּ')}): p`, 'f / p', ['פָּנִים', 'panim', 'față']],
      ['צ', 'ץ', 'țade', 'ț', 'ts', ['צַדִּיק', 'tsaddiq', 'drept']],
      ['ק', '', 'qof', 'c ca în „casă”', 'q', ['קוֹל', 'qol', 'voce, sunet']],
      ['ר', '', 'reș', 'r', 'r', ['רֹאשׁ', 'rosh', 'cap, început']],
      ['שׁ', '', 'șin', 'ș, cu punctul în dreapta', 'sh', ['שָׁלוֹם', 'shalom', 'pace']],
      ['שׂ', '', 'sin', 's, cu punctul în stânga', 'ś', ['שַׂר', 'śar', 'căpetenie']],
      ['ת', '', 'tav', 't', 't', ['תּוֹרָה', 'tora', 'lege, învățătură']],
    ].map(([l, f, n, c, t, [w, tr, s]]) => [EM(l), `<strong>${n}</strong>${f ? `<br>final: ${E(f)}` : ''}`, c, t, `${E(w)}<br><i>${tr}</i>, „${s}”`]))}
<p>Tabelul are 23 de rânduri, dar șin și sin sunt socotite o singură literă, deosebită prin punct.</p>
<h2>Cele cinci forme finale</h2>
<p>Se folosesc numai când litera este ultima din cuvânt. În exemple, forma finală este semnul cel mai din stânga.</p>
${tabel(['Litera', 'Obișnuită', 'Finală', 'Exemplu'], [
      ['kaf', 'כ', 'ך', 'מֶלֶךְ', 'rege'], ['mem', 'מ', 'ם', 'יוֹם', 'zi'], ['nun', 'נ', 'ן', 'בֵּן', 'fiu'], ['pe', 'פ', 'ף', 'כֶּסֶף', 'argint, bani'], ['țade', 'צ', 'ץ', 'אֶרֶץ', 'pământ, țară'],
    ].map(([n, o, f, w, s]) => [n, EM(o), EM(f), `${E(w)}, „${s}”`]))}
<h2>Litere ușor de confundat</h2>
<ul>
<li>${E('ב')} (bet) are un colț jos, în dreapta. ${E('כ')} (kaf) este rotunjit.</li>
<li>${E('ד')} (dalet) are colțul ascuțit. ${E('ר')} (reș) este rotunjit.</li>
<li>${E('ה')} (he) are o deschidere sus, în stânga. ${E('ח')} (het) este închis.</li>
<li>${E('ם')} (mem final) este pătrat. ${E('ס')} (sameh) este rotund.</li>
<li>${E('ו')} (vav) stă pe rând. ${E('ן')} (nun final) coboară sub rând.</li>
</ul>
<h2>Vocalele</h2>
<p>Textul vechi avea doar consoane. Semnele pentru vocale au fost adăugate între secolele VI și X de cărturarii numiți masoreți. Aici stau pe litera bet:</p>
${tabel(['Semn', 'Nume', 'Se citește'], [
      ['בַ', 'patah', 'a'], ['בָ', 'qameț', 'a, uneori o'], ['בֶ', 'segol', 'e'], ['בֵ', 'țere', 'e'], ['בִ', 'hireq', 'i'], ['בֹ', 'holem', 'o'], ['בֻ', 'qibbuț', 'u'], ['בְ', 'șva', 'un e foarte scurt sau nimic'],
    ].map(([s, n, c]) => [EM(s), n, c]))}
<p>Vav poate nota și el o vocală: ${E('וֹ')} se citește o, iar ${E('וּ')} se citește u.</p>
<h2>Citește un cuvânt, pas cu pas</h2>
<p>Ia cuvântul ${E('שָׁלוֹם')} și pornește din dreapta:</p>
<ol>
<li>${E('שָׁ')}: șin cu qameț, „șa”</li>
<li>${E('לוֹ')}: lamed, apoi vav cu punct deasupra, „lo”</li>
<li>${E('ם')}: mem final, „m”</li>
</ol>
<p>Rezultatul este „șalom”: pace, bunăstare.</p>
<h2>Exersezi gratuit</h2>
<p>Primele trei lecții de ebraică din <a href="../../index.html">Limbile Bibliei cu BOBO</a> sunt despre litere și vocale. Sunt gratuite, cu teste, fără cont. Vrei să compari? Vezi <a href="../alfabetul-grecesc-litere-pronuntie/index.html">alfabetul grecesc</a>. Iar ca să știi ce părți ale Bibliei sunt în ebraică, citește <a href="../in-ce-limbi-a-fost-scrisa-biblia/index.html">în ce limbi a fost scrisă Biblia</a>.</p>`,
    surse: [OSHB],
    citit: 'Numele, citirea și transcrierea literelor sunt cele din lecțiile cursului. Alte manuale pot folosi altă transcriere. Cuvintele-exemplu sunt din lecțiile cursului și au fost căutate în textul Open Scriptures la 27 decembrie 2026.',
  },
  {
    id: 'cum-inveti-singur-greaca-biblica', data: '2026-12-27', img: 'limbile-bibliei/img/lectie.jpg',
    titlu: 'Cum înveți singur greaca biblică: pași realiști pentru începători', scurt: 'Cum înveți singur greaca biblică',
    desc: 'Greaca biblică pe cont propriu: ce înveți întâi, câte cuvinte îți trebuie, un plan pe 11 săptămâni, un verset explicat și greșelile de evitat.',
    lead: 'Nu ai nevoie de facultate ca să începi. Ai nevoie de puțin timp, aproape zilnic, și de o ordine bună. Iat-o.',
    corp: `${FONT}
<h2>Pe scurt</h2>
<ul>
<li>Greaca Noului Testament se numește <strong>koiné</strong>, „comună”. Nu este greaca vorbită azi, deci un curs de greacă modernă nu îi ține locul.</li>
<li>Ordinea bună: literele, cuvintele dese, articolul și substantivele, verbele, apoi text.</li>
<li>După bazele gramaticii poți urmări un text cu dicționarul alături. Cititul liber cere mult mai mult timp.</li>
</ul>
<h2>Pasul 1: literele, cu voce tare</h2>
<p>Alege o pronunție și păstreaz-o. Multe facultăți folosesc pronunția erasmiană, în care aproape fiecare literă are sunetul ei. Ai toate literele în <a href="../alfabetul-grecesc-litere-pronuntie/index.html">tabelul alfabetului grecesc</a>. Nu trece mai departe până nu citești un rând fără să te uiți în tabel.</p>
<h2>Pasul 2: cuvintele cele mai dese</h2>
<p>Am numărat cuvintele din Noul Testament în ediția Nestle 1904: aproape 138.000. Am socotit toate formele unui cuvânt la un loc, ca în dicționar. Iată cât acoperă cele mai folosite:</p>
${tabel(['Știi primele', 'Recunoști, din tot textul, circa'], [['10 cuvinte', '38%'], ['50 de cuvinte', '58%'], ['100 de cuvinte', '66%'], ['300 de cuvinte', '80%'], ['500 de cuvinte', '85%']])}
<p>Procentele nu înseamnă înțelegere. Multe dintre aceste cuvinte sunt mici: ${G('ὁ')} (articolul), ${G('καί')} („și”), ${G('δέ')} („iar, dar”). Arată însă de unde merită să începi.</p>
<p>Unele cuvinte le știi deja pe jumătate, din română: ${G('βιβλίον')} (carte, ca în „bibliotecă”), ${G('καρδία')} (inimă, ca în „cardiolog”), ${G('φωνή')} (voce, ca în „telefon”), ${G('ἄνθρωπος')} (om, ca în „antropologie”).</p>
<h2>Pasul 3: gramatica, în ordinea folosirii</h2>
<p>În greacă, terminația arată rolul cuvântului: ${G('ὁ λόγος')} este subiect, ${G('τὸν λόγον')} este obiect direct. De aceea articolul se învață devreme. Un plan cu două lecții pe săptămână, după ordinea din cursul nostru:</p>
${tabel(['Săptămâna', 'Ce înveți'], [
      ['1–2', 'literele, spiritele, accentele; articolul și primele substantive'],
      ['3–4', 'alte substantive, adjectivele, verbul „a fi”, prezentul, pronumele'],
      ['5–6', 'prepozițiile, imperfectul, viitorul, aoristul'],
      ['7–9', 'declinarea a treia, alte pronume, diatezele, perfectul, participiul'],
      ['10–11', 'conjunctivul, imperativul, infinitivul, verbele contrase și cele în ' + G('-μι') + ', dicționarele'],
    ])}
<p>Este o estimare. O lecție cere cam o jumătate de oră, dar aoristul și participiul merită reluate. Dacă ai nevoie de patru luni sau de șase, nu e nicio problemă.</p>
<h2>Pasul 4: text adevărat, de la început</h2>
<p>Ia o propoziție scurtă și explică fiecare cuvânt. Din 1 Ioan 4:8: ${G('ὁ Θεὸς ἀγάπη ἐστίν')}.</p>
${tabel(['Cuvânt', 'Se transcrie', 'Ce este'], [
      ['ὁ', 'ho', 'articolul, nominativ masculin singular: „-ul”'],
      ['Θεὸς', 'Theós', 'nominativ singular: „Dumnezeu”, subiectul'],
      ['ἀγάπη', 'agápē', 'nominativ singular: „dragoste”'],
      ['ἐστίν', 'estín', 'prezent, persoana a III-a singular: „este”'],
    ].map(([w, t, c]) => [G(w), `<i>${t}</i>`, c]))}
<p>Adică: „Dumnezeu este dragoste”. Pentru primele lecturi mai lungi, alege 1 Ioan și Evanghelia după Ioan: vocabular mic, fraze scurte. Apoi Marcu. Lasă la urmă Luca, Faptele, Pavel și Evrei.</p>
<h2>Cum arată o zi de studiu</h2>
<ol>
<li>5 minute: repeți cuvintele, mai des pe cele greșite.</li>
<li>10 minute: citești cu voce tare un verset știut și unul nou.</li>
<li>De două ori pe săptămână, o jumătate de oră: o lecție nouă, cu exerciții.</li>
</ol>
<h2>Greșeli de evitat</h2>
<ul>
<li><strong>Înveți tabele fără text.</strong> Caută fiecare formă nouă într-un verset.</li>
<li><strong>Rămâi la transcrierea cu litere latine.</strong> Ajută în prima săptămână, apoi te încetinește.</li>
<li><strong>Ghicești sensul din originea cuvântului.</strong> Contează cum este folosit.</li>
<li><strong>Tragi concluzii dintr-un singur detaliu de gramatică.</strong> Compară cu traduceri bune și cu un dicționar.</li>
</ul>
<h2>Cum te ajută cursul nostru</h2>
<p><a href="../../index.html">Limbile Bibliei cu BOBO</a> are 22 de lecții de greacă și 22 de ebraică, în română, cu teste și cuvinte care revin la timp. În textele de citit apeși pe un cuvânt și vezi cum se citește, ce înseamnă și ce formă are. Primele trei lecții de greacă și lectura Ioan 3:16-17 sunt gratuite, deci poți încerca pașii 1 și 4 fără să plătești nimic.</p>
<p>Nu știi încă dacă începi cu greaca sau cu ebraica? Vezi <a href="../in-ce-limbi-a-fost-scrisa-biblia/index.html">în ce limbi a fost scrisă Biblia</a> și <a href="../alfabetul-ebraic-litere-forme-finale/index.html">alfabetul ebraic</a>.</p>`,
    surse: [NESTLE],
    citit: 'Procentele sunt calculate de noi la 27 decembrie 2026, din fișierul cu analiza cuvintelor al ediției Nestle 1904, și sunt rotunjite. Altă ediție poate da cifre puțin diferite.',
  },
  {
    id: 'in-ce-limbi-a-fost-scrisa-biblia', data: '2026-12-27', img: 'limbile-bibliei/img/citire.jpg',
    titlu: 'În ce limbi a fost scrisă Biblia: ebraică, aramaică și greacă', scurt: 'În ce limbi a fost scrisă Biblia',
    desc: 'Biblia a fost scrisă în ebraică, aramaică și greacă. Vezi ce părți sunt în fiecare limbă, unde sunt pasajele aramaice și cum arată textul original.',
    lead: 'Trei limbi, două alfabete. Iată ce s-a scris în fiecare, cu locurile exacte și cu câte un exemplu pe care îl poți citi.',
    corp: `${FONT}
<h2>Pe scurt</h2>
${tabel(['Limba', 'Unde', 'Cum se scrie'], [
      ['<strong>Ebraica</strong>', 'cea mai mare parte a Vechiului Testament', 'de la dreapta la stânga, 22 de litere'],
      ['<strong>Aramaica</strong>', 'câteva pasaje, mai ales din Daniel și Ezra', 'cu aceleași litere ca ebraica'],
      ['<strong>Greaca</strong>', 'Noul Testament; în Bibliile ortodoxe și catolice, și unele cărți din Vechiul Testament', 'de la stânga la dreapta, 24 de litere'],
    ])}
<h2>Ebraica</h2>
<p>Biblia ebraică începe așa (Geneza 1:1):</p>
<p>${E('בְּרֵאשִׁית בָּרָא אֱלֹהִים')}<br><i>bəreshit bara elohim</i>, „La început a creat Dumnezeu”</p>
<p>La început se scriau doar consoanele. Punctele și liniile pentru vocale au fost adăugate mai târziu, între secolele VI și X, de cărturarii numiți masoreți. Cel mai vechi manuscris complet al Bibliei ebraice este Codicele din Leningrad, din anul 1008 sau 1009. Manuscrisele de la Marea Moartă sunt cu aproximativ o mie de ani mai vechi, dar nu formează o Biblie completă.</p>
<h2>Aramaica: locurile exacte</h2>
<p>Aramaica este o limbă înrudită cu ebraica. Ediția Open Scriptures notează limba fiecărui cuvânt, așa că am putut căuta pasajele în toată Biblia ebraică (39 de cărți, după împărțirea din Bibliile creștine). Acestea sunt:</p>
<ul>
<li><strong>Daniel 2:4 – 7:28</strong>, începând din a doua parte a versetului 2:4</li>
<li><strong>Ezra 4:8 – 6:18</strong> și <strong>Ezra 7:12-26</strong></li>
<li><strong>Ieremia 10:11</strong>, un singur verset</li>
<li><strong>Geneza 31:47</strong>, două cuvinte: numele dat de Laban unui loc</li>
</ul>
<p>Împreună au circa 1,6% din cuvintele Bibliei ebraice.</p>
<h2>Greaca</h2>
<p>Noul Testament ni s-a păstrat în greaca numită <strong>koiné</strong>, „comună”: limba vorbită în estul Mediteranei cam între 300 î.Hr. și 300 d.Hr. Evanghelia după Ioan începe așa:</p>
<p>${G('Ἐν ἀρχῇ ἦν ὁ Λόγος')}<br><i>En archḗ ḗn ho Lógos</i>, „La început era Cuvântul”</p>
<p>În textul grecesc apar și cuvinte aramaice, scrise cu litere grecești. În Marcu 5:41 citești ${G('Ταλιθὰ κούμ')} (<i>Talithá kúm</i>), iar versetul dă imediat și traducerea în greacă: „Fetițo, îți spun, ridică-te”.</p>
<h2>Același sens, două limbi</h2>
${tabel(['În română', 'Ebraică', 'Greacă'], [
      ['cuvânt', 'דָּבָר', 'davar', 'λόγος', 'lógos'],
      ['pace', 'שָׁלוֹם', 'shalom', 'εἰρήνη', 'eirḗnē'],
      ['duh, vânt', 'רוּחַ', 'ruaḥ', 'πνεῦμα', 'pneúma'],
      ['zi', 'יוֹם', 'yom', 'ἡμέρα', 'hēméra'],
      ['pământ', 'אֶרֶץ', 'erets', 'γῆ', 'gḗ'],
    ].map(([r, h, ht, g, gt]) => [r, `${E(h)}<br><i>${ht}</i>`, `${G(g)}<br><i>${gt}</i>`]))}
<p>Potrivirea nu este perfectă. Fiecare cuvânt are și alte sensuri, iar contextul alege.</p>
<h2>Ce este Septuaginta</h2>
<p>Este traducerea greacă veche a Bibliei ebraice, începută în secolul al III-lea î.Hr. Bibliile ortodoxe și cele catolice au în Vechiul Testament și cărți care nu sunt în Biblia ebraică. Cele mai multe ne-au ajuns prin Septuaginta, în greacă. De aceea lista cărților diferă de la o Biblie la alta.</p>
<h2>Întrebări dese</h2>
<h3>A fost scrisă Biblia în latină?</h3>
<p>Nu. Versiunile latine, dintre care cea mai cunoscută este Vulgata, sunt traduceri.</p>
<h3>De ce diferă numerele versetelor?</h3>
<p>Biblia ebraică numerotează uneori altfel decât traducerile. La Psalmi, diferența poate fi de un verset sau două. Și numărul psalmului se poate schimba: Psalmul 23 este Psalmul 22 în numerotarea Septuagintei.</p>
<h3>Trebuie să știu limbile ca să înțeleg Biblia?</h3>
<p>Nu, traducerile bune rămân utile. Limbile te ajută să vezi de ce diferă traducerile între ele și ce opțiuni au avut traducătorii.</p>
<h2>Dacă vrei să citești originalul</h2>
<p>Începe cu literele: <a href="../alfabetul-ebraic-litere-forme-finale/index.html">alfabetul ebraic</a> sau <a href="../alfabetul-grecesc-litere-pronuntie/index.html">alfabetul grecesc</a>. Pentru greacă ai și <a href="../cum-inveti-singur-greaca-biblica/index.html">un plan de învățat singur</a>.</p>
<p><a href="../../index.html">Limbile Bibliei cu BOBO</a> este un curs în română pentru greacă și ebraică. Primele trei lecții din fiecare limbă sunt gratuite, la fel și două lecturi cuvânt cu cuvânt: Ioan 3:16-17 și Numeri 6:24-26. Aramaica nu este predată în curs.</p>`,
    surse: [OSHB, NESTLE],
    citit: 'Pasajele aramaice și procentul lor au fost căutate de noi la 27 decembrie 2026, în fișierele Open Scriptures. Versetele sunt numerotate ca în Biblia ebraică. Ghidul este informativ și nu ține de o anumită confesiune.',
  },
];
