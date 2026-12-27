// Generează paginile de text lung ale BOBO Transcriere din sursele Markdown ale aplicației:
//   - documentele legale  ← F:\DESKTOP\bobo-transcriere\legal\*.md (+ legal\store\ pentru ediția Microsoft Store)
//   - manualul             ← F:\DESKTOP\bobo-transcriere\site\src\pages\ro\manual.md
// Sursele NU se modifică. Pe textul citit se aplică doar câteva corecturi pentru site (tabelul CORECTURI),
// apoi se verifică: fără „30 de minute pe zi”, fără „0.9.6”, fără {{…}} nerezolvate.
// Rulare:  node scripts/genereaza-legal.mjs      (altă sursă: BOBO_TRANSCRIERE_DIR=D:\cale\bobo-transcriere)
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, pageShell, esc } from './lib/sablon.mjs';
import { markdown } from './lib/md.mjs';

const SRC = process.env.BOBO_TRANSCRIERE_DIR || 'F:/DESKTOP/bobo-transcriere';
const LEGAL = path.join(SRC, 'legal');
const MANUAL = path.join(SRC, 'site/src/pages/ro/manual.md');
const EMAIL = 'grigore.bobo.d@gmail.com';

// Documentele: id, fișier sursă, pagina de pe site, titlu, descriere scurtă (pentru pagina-index)
const DOCS = [
  { lang: 'ro', file: 'EULA.ro.md', out: 'transcriere/legal/eula/index.html', en: 'transcriere/en/legal/eula/index.html', title: 'Contract de licență (EULA)', desc: 'Ce ai voie să faci cu aplicația, licența pe viață, încercarea gratuită și utilizarea fără licență.' },
  { lang: 'ro', file: 'CONFIDENTIALITATE.ro.md', out: 'transcriere/legal/confidentialitate/index.html', en: 'transcriere/en/legal/privacy/index.html', title: 'Politica de confidențialitate', desc: 'Ce date se prelucrează (amprenta dispozitivului, plata), de ce, cât timp și ce drepturi ai conform GDPR.' },
  { lang: 'ro', file: 'TERMENI.ro.md', out: 'transcriere/legal/termeni/index.html', en: 'transcriere/en/legal/terms/index.html', title: 'Termeni și condiții', desc: 'Cumpărarea, plata, dreptul de retragere, actualizările, răspunderea.' },
  { lang: 'ro', file: 'store/CONFIDENTIALITATE.ro.md', out: 'transcriere/legal/confidentialitate-store/index.html', en: 'transcriere/en/legal/privacy-store/index.html', title: 'Politica de confidențialitate — ediția Microsoft Store', desc: 'Aceeași politică, pentru varianta din Microsoft Store: aplicația trimite doar amprenta pseudonimizată, cheia și numele calculatorului, iar fișierele nu pleacă de pe calculator.' },
  { lang: 'ro', file: 'PRIMA_PORNIRE.ro.md', out: 'transcriere/legal/prima-pornire/index.html', en: 'transcriere/en/legal/first-run/index.html', title: 'Mesajul de la prima pornire', desc: 'Textul pe care îl accepți la prima pornire a aplicației.' },
  { lang: 'en', file: 'EULA.en.md', out: 'transcriere/en/legal/eula/index.html', title: 'End-User License Agreement (EULA)' },
  { lang: 'en', file: 'PRIVACY.en.md', out: 'transcriere/en/legal/privacy/index.html', title: 'Privacy Policy' },
  { lang: 'en', file: 'TERMS.en.md', out: 'transcriere/en/legal/terms/index.html', title: 'Terms and Conditions' },
  { lang: 'en', file: 'store/PRIVACY.en.md', out: 'transcriere/en/legal/privacy-store/index.html', title: 'Privacy Policy — Microsoft Store edition' },
  { lang: 'en', file: 'FIRST_RUN.en.md', out: 'transcriere/en/legal/first-run/index.html', title: 'First-run notice' },
];

// Corecturi aplicate textului citit (sursa rămâne neatinsă). Fiecare se aplică doar dacă găsește textul.
const CORECTURI = [
  [/\[EMAIL DE CONTACT — de completat\]/g, EMAIL],
  [/\[CONTACT EMAIL — to be completed\]/g, EMAIL],
  // modelul nou: fără licență, înregistrări de până la 5 minute; nu mai există un contor zilnic de minute
  [/ și, opțional, numărul de minute transcrise în ziua curentă în modul limitat \(doar un număr, fără conținut\)/g, ''],
  [/ and, optionally, the number of minutes transcribed on the current day in limited mode \(a number only, no content\)/g, ''],
  [/30 de minute de transcriere pe zi/g, 'înregistrări de până la 5 minute'],
  [/30 de minute pe zi/g, 'înregistrări de până la 5 minute'],
  [/30 minutes of transcription per day/g, 'recordings of up to 5 minutes'],
  [/30 minutes per day/g, 'recordings of up to 5 minutes'],
];
// Manualul adus la zi cu ecranele din Transcriere 1.0.2 (app/src/i18n/ro.ts, views/FirstRun, Library, Editor, Settings).
// Text exact, găsit o singură dată. Dacă sursa se schimbă, generatorul se oprește cu o problemă și perechea se scoate de aici.
const CORECTURI_MANUAL = [
  ["„Folosește aplicația doar pentru conținut pe care ai dreptul să-l procesezi.” Acceptarea se salvează",
    "„Folosesc aplicația doar pentru conținut pe care am dreptul să-l procesez.” Acceptarea se salvează"],
  ["3. **Licența.** Alegi **Pornește încercarea gratuită** (are nevoie de internet o singură dată) sau **Am deja o cheie de licență**.",
    "3. **Acordul pentru codurile calculatorului.** Aplicația te întreabă separat: „Ești de acord să citim codurile calculatorului?”. Codurile țin evidența probei de 30 de zile și a calculatoarelor pe care merge cheia. Pe server ajung numai amprentele lor. Alegi **Da, sunt de acord** sau **Nu sunt de acord**. Dacă refuzi, nu se citește și nu se trimite nimic, iar aplicația merge mai departe cu înregistrări de cel mult 5 minute (vezi [ce se întâmplă dacă refuzi](#acordul)).\n4. **Activarea.** Dacă ai fost de acord, perioada de probă de 30 de zile pornește singură. Are nevoie de internet o singură dată. Dacă nu pornește, apeși **Pornește perioada de probă**. Dacă ai cheie, apeși **Am deja o cheie de licență** sau o scrii mai târziu în **Setări → Licență**."],
  ["4. **Verificarea calculatorului.** Aplicația detectează placa video și procesorul, alege accelerarea (CUDA, Vulkan sau procesor) și face un test de viteză de câteva secunde. Dacă varianta aleasă nu merge bine, trece automat pe alta.",
    "5. **Verificarea calculatorului.** Aplicația detectează placa video și procesorul și îți arată accelerarea recomandată (CUDA, Vulkan sau procesor) și modelul potrivit."],
  ["5. **Descărcarea modelului.** Se descarcă",
    "6. **Descărcarea modelului.** Apeși **Descarcă tot**. Se descarcă"],
  ["se reia de unde a rămas; la final, fișierul e verificat.",
    "se reia de unde a rămas; la final, fișierul e verificat. Apoi aplicația face un test de viteză de câteva secunde. Dacă varianta aleasă nu merge bine, trece automat pe alta."],
  ["6. **Turul aplicației.**",
    "7. **Turul aplicației.**"],
  ["## Cum funcționează licența {#licenta-pe-scurt}",
    "## Dacă nu ești de acord cu citirea codurilor {#acordul}\n\nPoți folosi aplicația și fără acord:\n\n- merg biblioteca, editorul, exportul și transcrierile înregistrărilor de cel mult 5 minute;\n- proba de 30 de zile nu pornește, iar cheia de licență nu se poate activa;\n- te poți răzgândi oricând, din **Setări → Licență**. Tot acolo îți poți retrage acordul, cu **Retrag acordul**.\n\nAi deja o cheie activă și vrei să retragi acordul? Aplicația te întreabă întâi dacă eliberezi locul licenței. Alege **Eliberează locul și retrage** și notează cheia, altfel locul rămâne ocupat pe server.\n\n## Cum funcționează licența {#licenta-pe-scurt}"],
  ["> Limita de 5 minute există **doar** fără licență, după încercare.",
    "> Limita de 5 minute există **doar** fără licență: după încercare sau dacă nu ai dat acordul pentru codurile calculatorului."],
  ["- Încercarea durează **30 de zile** de la activare",
    "- Încercarea pornește după ce ești de acord cu citirea codurilor calculatorului. Durează **30 de zile** de la activare"],
  ["- **Adaugă fișiere:** butonul deschide",
    "- **Alege fișiere:** butonul deschide"],
  ["- **Adaugă folder:** adaugă toate",
    "- **Alege un folder întreg:** adaugă toate"],
  ["Pentru fiecare fișier alegi **șablonul** (vezi mai jos), **limba** (română implicit, automată sau alta) și dacă vrei **vorbitori separați**. Apoi apeși **Transcrie** sau **Adaugă în coadă**.",
    "Înainte să adaugi fișierele, la **Opțiuni pentru sarcinile noi**, alegi **șablonul** (vezi mai jos), **limba** (română implicit, automată sau alta) și dacă vrei **Separă vorbitorii**. Fișierele adăugate intră direct în **Coadă** și se transcriu pe rând."],
  ["Poți modifica un șablon sau poți crea unul nou din **Setări → Șabloane → Șablon nou**, pornind de la unul existent.",
    "Poți modifica un șablon sau poți crea unul nou: deschizi **Șabloane** din meniul aplicației și apeși **Șablon nou**. Cu **Duplică** pornești de la unul existent."],
  ["Opțiunile sunt în **Setări → Curățare** și pot fi schimbate și pentru o singură transcriere:",
    "Opțiunile sunt în **Setări → Curățare**:"],
  ["**Textul brut se păstrează mereu.** Poți reaplica curățarea cu alte opțiuni sau o poți anula din editor (**Text → Arată textul brut**).",
    "**Textul brut se păstrează mereu.** Butoanele sunt în editor, în panoul din dreapta. Dacă fereastra este îngustă, deschizi panoul cu **Unelte**.\n\n- **Arată textul brut** îți arată textul așa cum l-a dat motorul. Aici doar citești: nu se modifică și nu se salvează nimic. Revii cu **Înapoi la textul tău**.\n- **Refă curățarea din textul brut** face textul din nou, cu dicționarul și setările de acum. Corecturile făcute de mână se înlocuiesc, de aceea aplicația te întreabă întâi și păstrează o copie.\n- **Textul de dinainte** pune la loc copia aceea."],
  ["Dicționarul (**Setări → Dicționar**) are două roluri:",
    "Dicționarul (**Dicționar**, în meniul aplicației) are două roluri:"],
  ["Din editor, selectezi un cuvânt și alegi **Adaugă în dicționar**.",
    "Din editor, la **Caută și înlocuiește**, scrii cuvântul greșit și pe cel corect, apoi apeși **Adaugă în dicționar**."],
  ["click pe numele vorbitorului → **Redenumește** („Pastor”",
    "click pe numele vorbitorului, apoi scrii numele nou („Pastor”"],
  ["click dreapta pe paragraf → **Schimbă vorbitorul**.",
    "alegi vorbitorul din lista de lângă paragraf."],
  ["- **reordonezi** prin tragere, schimbi **prioritatea**",
    "- **reordonezi** cu săgețile **Mută mai sus** și **Mută mai jos**, schimbi **prioritatea**"],
  ["titlu, sursă, durată, dată, șablon și stare. Poți **căuta în textul tuturor transcrierilor**, le poți redenumi, deschide în editor sau șterge (cu opțiunea de a păstra sau șterge și fișierul audio).",
    "titlu, sursă, durată, dată și șablon. Poți **căuta în textul tuturor transcrierilor**, le poți redenumi, exporta, deschide în editor sau șterge.\n\n**Cum ștergi o transcriere:** apeși coșul din dreptul ei, apoi confirmi cu **Șterge**. Se șterg textul și copia de sunet păstrată de aplicație. La linkuri se șterge și fișierul descărcat. Înregistrarea ta originală rămâne unde este."],
  ["Din editor sau din bibliotecă alegi **Export**:",
    "Din editor sau din bibliotecă apeși **Exportă**:"],
  ["selectezi mai multe transcrieri în bibliotecă → **Export** → alegi",
    "selectezi mai multe transcrieri în bibliotecă → **Exportă selecția** → alegi"],
  ["(**Setări → Licență → Cumpără**)",
    "(**Setări → Licență → Cumpără licența pe viață**)"],
  ["3. În aplicație: **Setări → Licență → Introdu cheia**, lipește cheia și apasă **Activează** (ai nevoie de internet).",
    "3. În aplicație: **Setări → Licență → Introdu cheia**, lipește cheia și apasă **Activează** (ai nevoie de internet). Butonul merge numai după ce ești de acord cu citirea codurilor calculatorului; întrebarea este pe aceeași pagină."],
  ["în același timp . Aplicația",
    "în același timp. Aplicația"],
  ["**Setări → Licență → Dezactivează pe acest calculator**",
    "**Setări → Licență → Mută licența pe alt calculator**"],
  ["- **Licență:** starea, zilele rămase, cheia, cumpărarea, dezactivarea pe acest calculator.",
    "- **Licență:** starea, zilele rămase, cheia, cumpărarea, mutarea pe alt calculator și acordul pentru codurile calculatorului."],
  ["- **Încercarea nu pornește.** Prima pornire are nevoie de internet.",
    "- **Încercarea nu pornește.** Uită-te întâi în **Setări → Licență** dacă ai dat acordul pentru codurile calculatorului: fără el, proba nu pornește. Apoi, prima pornire are nevoie de internet."],
];
const INTERZIS = [/30 de minute (de transcriere )?pe zi/i, /30 minutes (of transcription )?(per|a) day/i, /0\.9\.6/, /\{\{[^}]*\}\}/];

const LINKS = {
  privacy: 'transcriere/legal/confidentialitate/index.html',
  pricing: 'transcriere/preturi/index.html',
  faq: 'transcriere/intrebari-frecvente/index.html',
  download: 'transcriere/descarcare/index.html',
  terms: 'transcriere/legal/termeni/index.html',
  eula: 'transcriere/legal/eula/index.html',
};

const problems = [];
const applied = new Map();

function corect(text, label) {
  for (const [re, to] of CORECTURI) {
    const n = (text.match(re) || []).length;
    if (n) { text = text.replace(re, to); applied.set(label, (applied.get(label) || 0) + n); }
  }
  return text;
}

function relLink(fromRel, toRel) {
  const up = '../'.repeat(fromRel.split('/').length - 1);
  return up + toRel;
}

function resolveTemplates(text, outRel) {
  return text
    .replace(/\{\{link:(\w+)(#[\w-]+)?\}\}/g, (m, id, hash) => LINKS[id] ? relLink(outRel, LINKS[id]) + (hash || '') : m)
    .replace(/\{\{cfg:seller\.email\}\}/g, EMAIL);
}

function check(html, label) {
  for (const re of INTERZIS) if (re.test(html)) problems.push(`${label}: conține ${re}`);
}

function write(rel, html) {
  const f = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, html);
}

function frontMatter(src) {
  const m = src.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!m) return { meta: {}, body: src };
  const meta = {};
  for (const line of m[1].split('\n')) { const i = line.indexOf(':'); if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim(); }
  return { meta, body: src.slice(m[0].length) };
}

// ---------- documentele legale ----------
for (const d of DOCS) {
  const f = path.join(LEGAL, d.file);
  if (!fs.existsSync(f)) { problems.push(`lipsește ${f}`); continue; }
  let text = fs.readFileSync(f, 'utf8').replace(/\r\n?/g, '\n');
  text = corect(text, d.file);
  text = resolveTemplates(text, d.out);
  const back = d.lang === 'ro'
    ? `<p class="crumbs"><a href="../index.html">← Toate documentele legale BOBO Transcriere</a> · <a href="${relLink(d.out, d.en)}" hreflang="en" lang="en">English</a></p>`
    : `<p class="crumbs"><a href="${relLink(d.out, 'transcriere/legal/index.html')}">← BOBO Transcriere — legal documents (Romanian index)</a></p>`;
  const body = `<section class="sec"><div class="wrap">${back}<article class="prose legal">${markdown(text)}</article></div></section>`;
  const html = pageShell({
    rel: d.out, lang: d.lang,
    title: `${d.title} — BOBO Transcriere`,
    description: d.lang === 'ro' ? `${d.title} — BOBO Transcriere, Denciuț Grigore Bogdan I.I., Baia Mare.` : `${d.title} — BOBO Transcriere, Denciuț Grigore Bogdan I.I., Baia Mare, Romania.`,
    body,
  });
  check(html, d.out);
  write(d.out, html);
}

// ---------- pagina-index a documentelor legale ----------
{
  const out = 'transcriere/legal/index.html';
  const cards = DOCS.filter((d) => d.lang === 'ro').map((d) =>
    `<a class="box" href="${relLink(out, d.out)}" style="text-decoration:none;color:inherit"><h3 class="gold">${esc(d.title)}</h3><p>${esc(d.desc)}</p></a>`).join('\n      ');
  const en = DOCS.filter((d) => d.lang === 'en').map((d) => `<li><a href="${relLink(out, d.out)}" hreflang="en">${esc(d.title)}</a></li>`).join('');
  const body = `<div class="page-head"><div class="wrap"><div class="eyebrow">Legal</div><h1>Documente legale — BOBO Transcriere</h1><p class="lead">Furnizor: Denciuț Grigore Bogdan I.I., Baia Mare, str. Miron Costin nr. 2A, jud. Maramureș, România · CUI 42531849 · Reg. Com. F24/262/2020. Plata licenței: Stripe (comerciant înregistrat, Stripe Managed Payments). Contact: <a href="mailto:${EMAIL}">${EMAIL}</a> · <a href="https://wa.me/40758078781" rel="noopener">WhatsApp +40 758 078 781</a>.</p></div></div>
<section class="sec"><div class="wrap">
    <div class="g2">
      ${cards}
    </div>
    <h2 style="margin-top:40px">English</h2>
    <ul lang="en">${en}</ul>
</div></section>`;
  write(out, pageShell({ rel: out, title: 'Documente legale — BOBO Transcriere', description: 'Contractul de licență (EULA), politica de confidențialitate (inclusiv ediția Microsoft Store), termenii și condițiile BOBO Transcriere.', body }));
}

// ---------- manualul ----------
{
  const out = 'transcriere/manual/index.html';
  if (!fs.existsSync(MANUAL)) problems.push(`lipsește ${MANUAL}`);
  else {
    const { meta, body: md0 } = frontMatter(fs.readFileSync(MANUAL, 'utf8').replace(/\r\n?/g, '\n'));
    let md1 = corect(md0, 'manual.md');
    for (const [din, inn] of CORECTURI_MANUAL) {
      if (md1.split(din).length !== 2) problems.push(`manual.md: textul de corectat nu apare o singură dată: ${din.slice(0, 70)}`);
      else md1 = md1.replace(din, () => inn);
    }
    const md = resolveTemplates(md1, out);
    const toc = [];
    const html = markdown(md, { toc });
    const tocHtml = `<nav class="toc" aria-label="Cuprins"><p>Cuprins</p><ol>${toc.map((t) => `<li><a href="#${t.id}">${t.text}</a></li>`).join('')}</ol></nav>`;
    const body = `<div class="page-head"><div class="wrap"><div class="eyebrow">Manual</div><h1>${esc(meta.heading || 'Manual de utilizare')}</h1>${meta.lead ? `<p class="lead">${esc(meta.lead)}</p>` : ''}</div></div>
<section class="sec"><div class="wrap doc-layout">${tocHtml}<article class="prose">${html}</article></div></section>`;
    const page = pageShell({ rel: out, title: 'Manual de utilizare — BOBO Transcriere', description: meta.description || 'Manualul BOBO Transcriere.', body });
    check(page, out);
    write(out, page);
  }
}

for (const [k, n] of applied) console.log(`  corecturi aplicate în ${k}: ${n}`);
if (problems.length) {
  console.error('PROBLEME:\n  ' + problems.join('\n  '));
  process.exitCode = 1;
} else {
  console.log(`genereaza-legal: ${DOCS.length} documente + index + manual generate din ${SRC}`);
}
