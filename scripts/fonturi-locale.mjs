// Înlocuiește în toate paginile .html fonturile de la Google cu /fonts/fonturi.css (găzduite pe site, fără cereri către Google).
// Rulare: node scripts/fonturi-locale.mjs   (idempotent)
import fs from 'node:fs'; import path from 'node:path';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const SKIP = new Set(['.git', 'node_modules', '-secrete', 'fonts']);
let n = 0;
function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    if (SKIP.has(e.name)) continue;
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith('.html')) {
      const s = fs.readFileSync(p, 'utf8');
      const t = s
        .replace(/[ \t]*<link rel="preconnect" href="https:\/\/fonts\.g(oogleapis|static)\.com"[^>]*>\r?\n?/g, '')
        .replace(/<link rel="stylesheet" href="https:\/\/fonts\.googleapis\.com\/css2\?[^"]*">/g, '<link rel="stylesheet" href="/fonts/fonturi.css">');
      if (t !== s) { fs.writeFileSync(p, t); n++; }
    }
  }
}
walk(ROOT);
console.log(`fonturi locale: ${n} pagini modificate`);
