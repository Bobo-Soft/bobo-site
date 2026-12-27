// srcset pentru capturile mari: varianta de 720 px (făcută de scripts/pregateste-imagini-mici.py) pe ecrane mici, originalul în rest.
// Varianta se folosește doar dacă originalul e același cu cel din care a fost făcută; altfel rămâne numai originalul, cu un avertisment.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { ROOT } from './lib/sablon.mjs';

const F = path.join(ROOT, 'config/imagini-mici.json');
const AMPRENTE = fs.existsSync(F) ? JSON.parse(fs.readFileSync(F, 'utf8')) : {};
const SIZES = {
  jumatate: '(max-width:940px) 94vw, 552px', // pe pagina produsului, lângă text
  mare: '(max-width:1160px) 97vw, 1128px', // sus pe pagina produsului
  ghid: '(max-width:840px) 94vw, 790px', // în ghid, pe toată coloana de text
};

/** rel: calea de la rădăcină (kineto/img/azi.jpg); src: aceeași imagine, cum se scrie în pagină; lat: lățimea originalului */
export function srcset(rel, src, lat, fel) {
  const mic = (p) => p.replace(/([^/]+)\.\w+$/, 'm/$1-720.webp');
  const f = path.join(ROOT, rel);
  if (!AMPRENTE[rel] || !fs.existsSync(f) || !fs.existsSync(path.join(ROOT, mic(rel)))
    || crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex').slice(0, 16) !== AMPRENTE[rel]) {
    console.warn(`imagini-mici: ${rel} nu are varianta mică la zi (python scripts/pregateste-imagini-mici.py)`);
    return '';
  }
  return ` srcset="${mic(src)} 720w, ${src} ${lat}w" sizes="${SIZES[fel]}"`;
}
