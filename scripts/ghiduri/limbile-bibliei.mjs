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
const STRONG = ['Dicționarele Strong, grec și ebraic, în format deschis', 'https://github.com/openscriptures/strongs'];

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
<p>Mai multe exemple și perechi care se confundă: <a href="../accentele-si-spiritele-in-greaca/index.html">accentele și spiritele</a>.</p>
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
<p>Primele trei lecții de ebraică din <a href="../../index.html">Limbile Bibliei cu BOBO</a> sunt despre litere și vocale. Sunt gratuite, cu teste, fără cont. Pentru toate semnele de vocale, cu exemple, vezi <a href="../vocalele-ebraice-nikud/index.html">vocalele ebraice (nikud)</a>. Vrei să compari? Vezi <a href="../alfabetul-grecesc-litere-pronuntie/index.html">alfabetul grecesc</a>. Iar ca să știi ce părți ale Bibliei sunt în ebraică, citește <a href="../in-ce-limbi-a-fost-scrisa-biblia/index.html">în ce limbi a fost scrisă Biblia</a>.</p>`,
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
  {
    id: 'vocalele-ebraice-nikud', data: '2026-12-28', img: 'limbile-bibliei/img/citire.jpg',
    titlu: 'Vocalele ebraice (nikud): toate semnele, cu exemple din Biblie', scurt: 'Vocalele ebraice (nikud), cu exemple',
    desc: 'Nikud pe înțelesul începătorilor: punctele și liniile care arată vocalele ebraice, cum se citesc, excepțiile importante și Geneza 1:1 silabă cu silabă.',
    lead: 'Știi literele, dar punctele de sub ele te încurcă? Sunt puține și le înveți repede. La final citești singur primele trei cuvinte ale Bibliei.',
    corp: `${FONT}
<h2>Pe scurt</h2>
<ul>
<li><strong>Nikud</strong> (sau niqqud) este numele semnelor puse pe lângă consoane ca să arate vocalele.</li>
<li>Citești întâi <strong>consoana, apoi vocala</strong> de sub ea sau de deasupra ei.</li>
<li>În pronunția de aici, apropiată de cea modernă, sunt numai cinci sunete: a, e, i, o, u.</li>
<li>Semnele au fost adăugate între secolele VI și X de cărturarii numiți masoreți. Textul vechi avea doar consoane.</li>
</ul>
<h2>De ce contează</h2>
<p>Aceleași consoane pot fi cuvinte diferite. Vocalele aleg:</p>
<p>În transcriere, <i>sh</i> se citește ș, <i>ts</i> se citește ț, <i>kh</i> și <i>ḥ</i> sunt un h apăsat, <i>ʿ</i> nu se aude, iar <i>ə</i> este un e foarte scurt.</p>
${tabel(['Consoanele', 'Cu vocale', 'Se transcrie', 'Înseamnă'], [
      ['דבר', 'דָּבָר', 'davar', 'cuvânt, lucru'],
      ['דבר', 'דִּבֶּר', 'dibber', 'a vorbit'],
      ['דבר', 'דֶּבֶר', 'dever', 'ciumă, molimă'],
      ['חדש', 'חָדָשׁ', 'ḥadash', 'nou'],
      ['חדש', 'חֹדֶשׁ', 'ḥodesh', 'lună (din calendar), lună nouă'],
    ].map(([c, w, tr, s]) => [E(c), E(w), `<i>${tr}</i>`, s]))}
<h2>Semnele de bază</h2>
<p>În prima coloană stau pe litera bet. Punctul din ${E('בּ')} este altceva: el schimbă litera din v în b.</p>
${tabel(['Semn', 'Nume', 'Cum arată', 'Se citește', 'Exemplu'], [
      ['בַ', 'patah', 'o linie', 'a', 'עַם', 'ʿam', 'popor'],
      ['בָ', 'qameț', 'un T mic', 'a, uneori o', 'דָּבָר', 'davar', 'cuvânt'],
      ['בֶ', 'segol', 'trei puncte', 'e', 'אֶרֶץ', 'erets', 'pământ'],
      ['בֵ', 'țere', 'două puncte alăturate', 'e', 'שֵׁם', 'shem', 'nume'],
      ['בִ', 'hireq', 'un punct dedesubt', 'i', 'אִם', 'im', 'dacă'],
      ['בֹ', 'holem', 'un punct deasupra', 'o', 'לֹא', 'lo', 'nu'],
      ['בֻ', 'qibbuț', 'trei puncte pieziș', 'u', 'שֻׁלְחָן', 'shulḥan', 'masă'],
    ].map(([s, n, a, c, w, tr, m]) => [EM(s), `<strong>${n}</strong>`, a, c, `${E(w)}<br><i>${tr}</i>, „${m}”`]))}
<h2>Pe care le vezi cel mai des</h2>
<p>Am numărat semnele din toată cartea Geneza, în textul Codicelui din Leningrad: 50.824. Qameț are 19,6%, șva 17,1%, patah 16,7%, iar hireq 13,3%. Deci două din trei semne sunt unul dintre acestea patru. Învață-le întâi pe ele. Qibbuț este rar: 0,4%.</p>
<h2>Vocale scrise cu ajutorul unei litere</h2>
<p>Literele ${E('ה')}, ${E('ו')} și ${E('י')} însoțesc uneori o vocală. Atunci nu se mai citesc ca niște consoane:</p>
${tabel(['Semn', 'Se citește', 'Exemplu'], [
      ['בִי', 'i', 'כִּי', 'ki', 'că, fiindcă'],
      ['בֵי', 'e', 'בֵּית', 'bet', 'casa (cuiva)'],
      ['בוֹ', 'o', 'יוֹם', 'yom', 'zi'],
      ['בוּ', 'u', 'הוּא', 'hu', 'el'],
      ['בָה', 'a, la sfârșit', 'תּוֹרָה', 'tora', 'lege, învățătură'],
    ].map(([s, c, w, tr, m]) => [EM(s), c, `${E(w)}<br><i>${tr}</i>, „${m}”`]))}
<h2>Șva: două puncte unul sub altul</h2>
<p>Semnul ${E('בְ')} are două vieți:</p>
<ul>
<li><strong>la începutul cuvântului</strong> este un e foarte scurt: ${E('בְּרִית')} (<i>bərit</i>), „legământ”;</li>
<li><strong>la sfârșitul unei silabe</strong> nu se aude: ${E('מִדְבָּר')} (<i>midbar</i>), „pustiu”.</li>
</ul>
<p>Sub literele ${E('א')}, ${E('ה')}, ${E('ח')}, ${E('ע')} șva apare adesea împreună cu o vocală. Rezultatul este o vocală foarte scurtă, care se citește a, e sau o:</p>
${tabel(['Semn', 'Se citește', 'Exemplu'], [
      ['אֲ', 'a scurt', 'אֲשֶׁר', 'asher', 'care'],
      ['אֱ', 'e scurt', 'אֱלֹהִים', 'elohim', 'Dumnezeu, dumnezei'],
      ['חֳ', 'o scurt', 'חֳלִי', 'ḥoli', 'boală'],
    ].map(([s, c, w, tr, m]) => [EM(s), c, `${E(w)}<br><i>${tr}</i>, „${m}”`]))}
<h2>Două excepții pe care le întâlnești repede</h2>
<p><strong>Qameț citit o.</strong> Într-o silabă închisă și neaccentuată, qameț se citește o. Cel mai des apare în ${E('כָּל־')} (<i>kol</i>, „tot, toate”) și în ${E('חָכְמָה')} (<i>ḥokhma</i>, „înțelepciune”).</p>
<p><strong>Patah de la sfârșit.</strong> Când un cuvânt se termină în ${E('ח')}, ${E('ע')} sau ${E('הּ')} (he cu punct) și are înainte altă vocală decât a, patah se citește <em>înaintea</em> literei: ${E('רוּחַ')} este <i>ruaḥ</i> („duh, vânt”), iar ${E('נֹחַ')} este <i>noaḥ</i> („Noe”).</p>
<h2>Citește Geneza 1:1, silabă cu silabă</h2>
<p>${EM('בְּרֵאשִׁית בָּרָא אֱלֹהִים')}</p>
${tabel(['Silaba', 'Ce vezi', 'Citești'], [
      ['בְּ', 'bet cu punct, apoi șva la început de cuvânt', 'bə'],
      ['רֵא', 'reș cu țere; alef nu se aude', 're'],
      ['שִׁית', 'șin, hireq cu iod, apoi tav', 'șit'],
      ['בָּ', 'bet cu punct și qameț', 'ba'],
      ['רָא', 'reș cu qameț; alef nu se aude', 'ra'],
      ['אֱ', 'alef mut, cu e foarte scurt', 'e'],
      ['לֹ', 'lamed cu holem', 'lo'],
      ['הִים', 'he, hireq cu iod, apoi mem final', 'him'],
    ].map(([s, v, c]) => [EM(s), v, c]))}
<p>Împreună: „bəreșit bara elohim”, adică „La început a creat Dumnezeu”.</p>
<h2>Greșeli dese</h2>
<ul>
<li><strong>Citești vocala înaintea consoanei.</strong> Numai patahul de la sfârșit face asta.</li>
<li><strong>Încurci punctele.</strong> Punctul din mijlocul literei se numește dagheș și nu este vocală. Excepția este vav: ${E('וּ')} se citește u.</li>
<li><strong>Te sperie celelalte semne.</strong> O Biblie tipărită are și accente de cantilație, care arată melodia și împărțirea frazei. La început le poți sări.</li>
</ul>
<h2>Exersezi gratuit</h2>
<p>A treia lecție de ebraică din <a href="../../index.html">Limbile Bibliei cu BOBO</a> este despre vocale și este gratuită, ca și lectura Numeri 6:24-26, cuvânt cu cuvânt. Nu ai nevoie de cont. Șva și dagheșul sunt în lecția a patra, din cursul complet.</p>
<p>Dacă nu știi încă literele, începe cu <a href="../alfabetul-ebraic-litere-forme-finale/index.html">alfabetul ebraic</a>. Dacă le știi, vezi <a href="../numere-strong-analiza-cuvant-cu-cuvant/index.html">cum cauți un cuvânt după numărul lui Strong</a>.</p>`,
    surse: [OSHB, STRONG],
    citit: 'Numele semnelor, citirea și transcrierea sunt cele din lecțiile cursului; alte manuale pot scrie altfel. Procentele sunt calculate de noi la 28 decembrie 2026, din textul Open Scriptures al cărții Geneza, și sunt rotunjite. Vav cu punct citit „u” nu este în numărătoare, fiindcă punctul lui se scrie la fel ca dagheșul.',
  },
  {
    id: 'accentele-si-spiritele-in-greaca', data: '2026-12-28', img: 'limbile-bibliei/img/lectie.jpg',
    titlu: 'Accentele și spiritele din greaca biblică: ce înseamnă fiecare semn', scurt: 'Accente și spirite în greaca biblică',
    desc: 'Spirit aspru și lin, acut, grav și circumflex: cum le recunoști, cum le citești, ce cuvinte deosebesc și cum arată toate în Ioan 1:1. Cu tabele și exemple.',
    lead: 'Un text grecesc pare plin de virgule zburătoare. Sunt numai câteva semne, iar unele schimbă cuvântul. Iată-le, pe rând.',
    corp: `${FONT}
<h2>Pe scurt</h2>
<ul>
<li><strong>Spiritul</strong> stă pe vocala de la începutul cuvântului și spune dacă se aude un h.</li>
<li><strong>Accentul</strong> arată silaba apăsată.</li>
<li>Sunt două spirite și trei accente. De obicei, un cuvânt are cel mult un spirit și un accent.</li>
<li>Acutul, gravul și circumflexul se citesc la fel în pronunția erasmiană de aici.</li>
</ul>
<h2>Spiritele: se aude h sau nu</h2>
<p>În transcriere, <i>y</i> se citește ü, <i>ph</i> se citește f, <i>ch</i> este un h apăsat, iar <i>ē</i> și <i>ō</i> sunt e și o lungi.</p>
${tabel(['Semn', 'Nume', 'Cum arată', 'Se citește', 'Exemplu'], [
      ['ὁ', 'aspru', 'ca un c mic', 'h înaintea vocalei', 'ἕξ', 'héx', 'șase'],
      ['ὀ', 'lin', 'ca un apostrof', 'nimic', 'ἐξ', 'ex', 'din'],
    ].map(([s, n, a, c, w, tr, m]) => [GM(s), `<strong>${n}</strong>`, a, c, `${G(w)}<br><i>${tr}</i>, „${m}”`]))}
<ul>
<li>Orice cuvânt care începe cu o vocală are unul dintre ele.</li>
<li>La diftongi, semnul stă pe a doua vocală: ${G('υἱός')} (<i>hyiós</i>, „fiu”).</li>
<li>La o vocală mare care nu face parte dintr-un diftong, stă în stânga ei: ${G('Ἰησοῦς')} (<i>Iēsús</i>, „Isus, Iisus”).</li>
<li>${G('ῥ')} de la începutul cuvântului are mereu spirit aspru, dar îl citim r: ${G('ῥῆμα')} (<i>rhḗma</i>, „cuvânt”).</li>
</ul>
<p>Spiritul lin este mai des. Am numărat cuvintele din Noul Testament, ediția Nestle 1904, care încep cu o vocală sau cu ${G('ρ')}: cam șapte din zece îl au pe cel lin.</p>
<h2>Accentele: ce silabă apeși</h2>
${tabel(['Semn', 'Nume', 'Unde poate sta', 'Exemplu'], [
      ['ά', 'acut', 'pe una dintre ultimele trei silabe', 'ἄνθρωπος', 'ánthrōpos', 'om'],
      ['ὰ', 'grav', 'numai pe ultima silabă', 'τὸν', 'tón', 'articolul, la acuzativ'],
      ['ᾶ', 'circumflex', 'pe una dintre ultimele două silabe, numai pe vocale lungi și diftongi', 'δῶρον', 'dṓron', 'dar, cadou'],
    ].map(([s, n, u, w, tr, m]) => [GM(s), `<strong>${n}</strong>`, u, `${G(w)}<br><i>${tr}</i>, „${m}”`]))}
<p>În vechime, accentele arătau înălțimea tonului. Azi, la citire, apeși silaba și mergi mai departe.</p>
<h2>De ce același cuvânt are când acut, când grav</h2>
<p>Un acut de pe ultima silabă devine grav dacă urmează imediat alt cuvânt. Rămâne acut înaintea unui semn de punctuație și înaintea cuvintelor scurte care se sprijină pe cel dinainte, ca în ${G('ἐγώ εἰμι')} („eu sunt”, Ioan 6:48). În Ioan 1:1 le vezi pe amândouă la același cuvânt: ${G('πρὸς τὸν Θεόν, καὶ Θεὸς ἦν')}. Primul are virgulă după el, al doilea nu. Terminația diferă din alt motiv: arată cazul.</p>
<p>De aceea în dicționar cauți ${G('καί')}, deși în text apare ${G('καὶ')}. O altă excepție este ${G('τίς')} („cine?”), care păstrează mereu acutul.</p>
<h2>Cuvinte fără accent și cuvinte cu două</h2>
<p>Din cele 137.779 de cuvinte ale ediției Nestle 1904, aproximativ 86% au un accent, 13% nu au niciunul, iar sub 1% au două.</p>
<ul>
<li><strong>Fără accent, legate de cuvântul următor:</strong> ${G('ὁ, ἡ, οἱ, αἱ, ἐν, εἰς, ἐκ, εἰ, ὡς, οὐ')}.</li>
<li><strong>Fără accent, legate de cel dinainte:</strong> ${G('μου')} („meu”), ${G('σου')} („tău”), ${G('τις')} („cineva”) și cele mai multe forme de prezent ale verbului „a fi”.</li>
<li><strong>Cu două accente:</strong> când un cuvânt ca ${G('σου')} se sprijină pe cel dinainte, acela poate primi încă un accent. În Matei 6:9 apare ${G('τὸ ὄνομά σου')}, „numele tău”.</li>
</ul>
<h2>Perechi care se deosebesc numai prin semne</h2>
${tabel(['Un cuvânt', 'Alt cuvânt'], [
      ['εἰς', 'eis', 'în, spre', 'εἷς', 'heís', 'unul'],
      ['ἐν', 'en', 'în', 'ἕν', 'hén', 'unul (neutru)'],
      ['ἐξ', 'ex', 'din', 'ἕξ', 'héx', 'șase'],
      ['οὐ', 'u', 'nu', 'οὗ', 'hú', 'al cărui; unde'],
      ['αὐτή', 'autḗ', 'ea', 'αὕτη', 'haútē', 'aceasta'],
      ['εἰ', 'ei', 'dacă', 'εἶ', 'eí', 'ești'],
      ['ἡ', 'hē', 'articolul feminin', 'ἤ', 'ḗ', 'sau'],
      ['τις', 'tis', 'cineva', 'τίς', 'tís', 'cine?'],
      ['ἀλλά', 'allá', 'ci, dar', 'ἄλλα', 'álla', 'altele'],
    ].map(([a, at, am, b, bt, bm]) => [`${G(a)}<br><i>${at}</i>, „${am}”`, `${G(b)}<br><i>${bt}</i>, „${bm}”`]))}
<p>Un exemplu este în Efeseni 4:5: ${G('εἷς Κύριος, μία πίστις, ἓν βάπτισμα')}, „un Domn, o credință, un botez”. Fără semnele lor, ${G('εἷς')} și ${G('ἓν')} s-ar confunda cu două prepoziții.</p>
<h2>Citește Ioan 1:1 cu semnele la vedere</h2>
${tabel(['Cuvântul', 'Ce vezi', 'Citești'], [
      ['Ἐν', 'spirit lin, fără accent', 'en'],
      ['ἀρχῇ', 'spirit lin; circumflex pe ultima; iota mic dedesubt, care nu se aude', 'arhé'],
      ['ἦν', 'spirit lin și circumflex pe aceeași literă', 'én'],
      ['ὁ', 'spirit aspru, fără accent', 'ho'],
      ['Λόγος', 'acut pe prima silabă', 'lógos'],
    ].map(([w, v, c]) => [GM(w), v, c]))}
<p>„La început era Cuvântul.” Când două semne stau pe aceeași vocală, spiritul este la stânga acutului sau a gravului și sub circumflex.</p>
<h2>Ce înveți întâi</h2>
<ol>
<li>Spiritele: schimbă citirea.</li>
<li>Locul accentului: apeși silaba, indiferent de semn.</li>
<li>Perechile din tabel, câte două pe zi.</li>
<li>Regulile de așezare rămân la urmă. Ca să citești, nu trebuie să pui tu accentele.</li>
</ol>
<h2>Exersezi gratuit</h2>
<p>Spiritele sunt în lecția a doua, iar accentele și punctuația în a treia, în <a href="../../index.html">Limbile Bibliei cu BOBO</a>. Amândouă sunt gratuite, cu test, fără cont. Pentru litere ai <a href="../alfabetul-grecesc-litere-pronuntie/index.html">tabelul alfabetului grecesc</a>, iar pentru pasul următor, <a href="../cum-inveti-singur-greaca-biblica/index.html">planul de învățat singur</a>.</p>`,
    surse: [NESTLE],
    citit: 'Regulile și citirea sunt cele din lecțiile cursului. Numărătorile, locul accentelor și exemplele au fost verificate de noi la 28 decembrie 2026, în toate cuvintele ediției Nestle 1904. Altă ediție poate da cifre puțin diferite.',
  },
  {
    id: 'numere-strong-analiza-cuvant-cu-cuvant', data: '2026-12-28', img: 'limbile-bibliei/img/citire.jpg',
    titlu: 'Numerele Strong: ce înseamnă și cum citești cu ele un verset', scurt: 'Numerele Strong: ce înseamnă',
    desc: 'Ce înseamnă G3056 sau H7965, cum citești analiza cuvânt cu cuvânt a unui verset și ce nu îți spune un număr Strong. Exemplu pas cu pas pe Ioan 3:16.',
    lead: 'Ai deschis o Biblie cu analiză și sub cuvinte scrie G25, V-AAI-3S? Primul cod îți spune ce cuvânt este. Al doilea, ce formă are.',
    corp: `${FONT}
<h2>Pe scurt</h2>
<ul>
<li>Un <strong>număr Strong</strong> este adresa unui cuvânt din dicționar. G înseamnă greacă, H înseamnă ebraică (și aramaică).</li>
<li>Vine din concordanța lui James Strong, publicată în 1890 pentru o traducere engleză a Bibliei.</li>
<li>Numerele merg până la G5624 și H8674.</li>
<li>Numărul te duce la cuvânt. Nu îți spune ce înseamnă el <em>în versetul acela</em>.</li>
</ul>
<h2>La ce folosește</h2>
<p>În text, cuvintele își schimbă forma. ${G('Θεὸς')}, ${G('Θεοῦ')} și ${G('Θεόν')} arată diferit, dar toate au numărul G2316. Dacă îl știi, găsești cuvântul în dicționar fără să știi gramatică și poți căuta toate versetele în care apare.</p>
${tabel(['Număr', 'Cuvânt', 'Sens de bază'], [
      ['G3056', G('λόγος') + ' <i>lógos</i>', 'cuvânt, vorbire, socoteală'],
      ['G26', G('ἀγάπη') + ' <i>agápē</i>', 'dragoste'],
      ['G4151', G('πνεῦμα') + ' <i>pneúma</i>', 'duh, vânt, suflare'],
      ['H7965', E('שָׁלוֹם') + ' <i>shalom</i>', 'pace, bunăstare'],
      ['H1697', E('דָּבָר') + ' <i>davar</i>', 'cuvânt, lucru'],
      ['H7307', E('רוּחַ') + ' <i>ruaḥ</i>', 'duh, vânt, suflare'],
    ])}
<h2>Exemplu: începutul din Ioan 3:16</h2>
<p>${G('Οὕτως γὰρ ἠγάπησεν ὁ Θεὸς τὸν κόσμον')}</p>
${tabel(['Cuvânt', 'Strong', 'Cod', 'Ce înseamnă codul', 'Sens'], [
      ['Οὕτως', 'G3779', 'ADV', 'adverb', 'astfel'],
      ['γὰρ', 'G1063', 'CONJ', 'conjuncție', 'căci'],
      ['ἠγάπησεν', 'G25', 'V-AAI-3S', 'verb, aorist, activ, indicativ, persoana a III-a singular', 'a iubit'],
      ['ὁ', 'G3588', 'T-NSM', 'articol, nominativ, singular, masculin', '(articol)'],
      ['Θεὸς', 'G2316', 'N-NSM', 'substantiv, nominativ, singular, masculin', 'Dumnezeu'],
      ['τὸν', 'G3588', 'T-ASM', 'articol, acuzativ, singular, masculin', '(articol)'],
      ['κόσμον', 'G2889', 'N-ASM', 'substantiv, acuzativ, singular, masculin', 'lumea'],
    ].map(([w, n, c, x, s]) => [G(w), n, `<code>${c}</code>`, x, s]))}
<h2>Cum citești tabelul</h2>
<ol>
<li><strong>Caută verbul.</strong> Codul lui începe cu V. Aici: ${G('ἠγάπησεν')}, „a iubit”.</li>
<li><strong>Caută nominativul.</strong> El arată cine face acțiunea: ${G('ὁ Θεὸς')}, „Dumnezeu”.</li>
<li><strong>Caută acuzativul.</strong> El arată asupra cui trece acțiunea: ${G('τὸν κόσμον')}, „lumea”.</li>
<li><strong>Pune cuvintele de legătură.</strong> „Căci astfel a iubit Dumnezeu lumea”.</li>
<li><strong>Compară cu traducerile tale.</strong> Unde diferă, uită-te la cuvântul de acolo și citește tot articolul din dicționar.</li>
</ol>
<p>Ordinea cuvintelor grecești nu îți spune cine este subiectul. În propoziția aceasta, verbul stă înaintea lui. Terminațiile fac diferența.</p>
<h2>Codurile pe care le vezi des</h2>
${tabel(['Loc', 'Litere'], [
      ['Felul cuvântului', 'N substantiv, V verb, T articol, A adjectiv, P pronume personal'],
      ['Cazul', 'N nominativ, G genitiv, D dativ, A acuzativ'],
      ['Numărul și genul', 'S singular, P plural; M masculin, F feminin, N neutru'],
      ['Verbul: timpul', 'P prezent, I imperfect, F viitor, A aorist, R perfect'],
      ['Verbul: diateza', 'A activă, M medie, P pasivă'],
      ['Verbul: modul', 'I indicativ, S conjunctiv, M imperativ, N infinitiv, P participiu'],
    ])}
<p>Aceeași literă are alt sens în alt loc. În <code>V-AAI-3S</code>, primul A este aoristul, al doilea este diateza activă. Codurile sunt cele din ediția Nestle 1904 pe care am folosit-o. Alte programe scriu altfel, deci caută legenda lor.</p>
<h2>Un număr, mai multe sensuri</h2>
<p>În Ioan 3:8, ${G('πνεῦμα')} (G4151) apare de două ori. La început este vorba de vântul care suflă, la sfârșit de Duh. Numărul este același. La fel, ${E('רוּחַ')} (H7307) este în Geneza 1:2 lângă „Dumnezeu”, iar în 1 Regi 19:11 (3 Regi în Bibliile ortodoxe) este un vânt puternic. Contextul alege sensul, nu numărul.</p>
<h2>Ce nu face un număr Strong</h2>
<ul>
<li><strong>Nu adună toate sensurile într-un verset.</strong> Lista din dicționar arată ce <em>poate</em> însemna cuvântul, în locuri diferite.</li>
<li><strong>Nu este un dicționar la zi.</strong> Explicațiile lui Strong sunt scurte și au peste un secol. Pentru un studiu serios, folosește un dicționar mai nou.</li>
<li><strong>Nu arată forma.</strong> G25 nu spune dacă verbul este la trecut sau la viitor. Pentru asta este al doilea cod.</li>
<li><strong>Nu arată prefixele ebraice.</strong> ${E('בְּרֵאשִׁית')}, primul cuvânt din Geneza, are H7225, numărul lui ${E('רֵאשִׁית')}, „început”. Prefixul ${E('בְּ')}, „în, la”, nu are număr.</li>
<li><strong>Nu este mereu la fel.</strong> Strong are un număr separat pentru ${G('ἡμεῖς')}, „noi” (G2249). Analiza Nestle 1904 îl pune la ${G('ἐγώ')}, „eu” (G1473).</li>
</ul>
<h2>Un exercițiu de zece minute</h2>
<ol>
<li>Alege un verset scurt și un cuvânt din el care te interesează.</li>
<li>Notează numărul Strong și cuvântul din dicționar.</li>
<li>Găsește alte cinci versete cu același număr.</li>
<li>Scrie cum este tradus în fiecare.</li>
<li>Întoarce-te la primul verset: care sens se potrivește și de ce?</li>
</ol>
<h2>Cum te ajută cursul nostru</h2>
<p>În textele din <a href="../../index.html">Limbile Bibliei cu BOBO</a> apeși pe un cuvânt și vezi, în română, cum se citește, ce înseamnă și ce formă are, fără coduri de descifrat. Aplicația nu afișează numere Strong. Ioan 3:16-17 și Numeri 6:24-26 sunt gratuite: alegi de acolo cuvântul și îi vezi forma din dicționar. Numărul și celelalte versete le cauți într-o Biblie cu numere Strong.</p>
<p>Ca să poți citi și cuvântul, nu doar numărul, începe cu <a href="../alfabetul-grecesc-litere-pronuntie/index.html">alfabetul grecesc</a> sau cu <a href="../alfabetul-ebraic-litere-forme-finale/index.html">cel ebraic</a>.</p>`,
    surse: [NESTLE, OSHB, STRONG],
    citit: 'Numerele, codurile și versetele au fost căutate de noi la 28 decembrie 2026 în fișierele de mai sus. Sensurile în română sunt cele din curs. Ghidul este informativ și nu ține de o anumită confesiune.',
  },
];
