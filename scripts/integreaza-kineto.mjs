// O singură rulare: pune BOBO Kineto în meniu, subsol, submeniu și pe prima pagină, imediat după BOBO Cabinet. Idempotent.
// Rulare din bobo-site: node scripts/integreaza-kineto.mjs && node scripts/genereaza-kineto.mjs && node scripts/actualizeaza-pagini.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const K = (t) => t.replaceAll('cabinet/', 'kineto/').replaceAll('"cabinet"', '"kineto"').replaceAll('BOBO Cabinet', 'BOBO Kineto');
/** Dublează, cu numele Kineto, fiecare bucată găsită de `re`. */
function dubleaza(rel, re, minim, schimba = K) {
  const f = path.join(ROOT, rel), t = fs.readFileSync(f, 'utf8');
  if (t.includes('kineto/index.html')) return console.log(rel, 'avea deja Kineto');
  let n = 0; const nou = t.replace(re, (x) => (n++, x + schimba(x)));
  if (n < minim) throw new Error(`${rel}: am găsit ${n} locuri, trebuiau ${minim}`);
  fs.writeFileSync(f, nou); console.log(rel, n, 'locuri');
}
const LINK = /^[ \t]*(?:<li>)?<a href="(?:\{\{R\}\})?cabinet\/[^"]*"[^>]*>[^<]*<\/a>(?:<\/li>)?\r?\n/gm;
dubleaza('partials/antet.html', LINK, 1);
dubleaza('partials/subsol.html', LINK, 3);
dubleaza('scripts/lib/sablon.mjs', /^  cabinet: \{\r?\n[\s\S]*?^  \},\r?\n/m, 1, (x) => K(x).replace(/^  cabinet:/, '  kineto:'));
// prima pagină: întâi articolul, apoi legăturile din meniu și subsol
const ART = /[ \t]*<article class="prod">(?:(?!<\/article>)[\s\S])*?cabinet\/index\.html(?:(?!<\/article>)[\s\S])*?<\/article>\r?\n/;
const f = path.join(ROOT, 'index.html'); let t = fs.readFileSync(f, 'utf8');
if (!t.includes('kineto/index.html')) {
  if (!ART.test(t)) throw new Error('index.html: lipsește articolul BOBO Cabinet');
  t = t.replace(LINK, (x) => x + K(x)).replace(ART, (x) => x + K(x).replace(/alt="[^"]*"/, 'alt="BOBO Kineto: programările zilei și ce ai de urmărit la pacienți"').replace('Pentru psihologi', 'Pentru fizioterapeuți').replace(/<h3>BOBO Kineto<\/h3>(\s*)<p>[^<]*<\/p>/, '<h3>BOBO Kineto</h3>$1<p>Pacienți, programări, evaluări, planuri, exerciții cu desene, registru și facturi. Datele stau criptate pe calculatorul tău.</p>'));
  if (!t.includes('Pacienți, programări, evaluări')) throw new Error('index.html: textul articolului nu s-a schimbat');
  fs.writeFileSync(f, t); console.log('index.html gata');
}
