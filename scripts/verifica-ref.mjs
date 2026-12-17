// Verifică: ?ref=COD pe o pagină → păstrat în localStorage → butonul Cumpără de pe Prețuri duce la checkout cu ref=COD.
// Rulare: node scripts/verifica-ref.mjs
import fs from 'node:fs'; import path from 'node:path'; import http from 'node:http'; import { pathToFileURL } from 'node:url';
const ROOT='F:/DESKTOP/bobo-site'; process.env.PLAYWRIGHT_BROWSERS_PATH='F:/DESKTOP/bobo-transcriere/vendor/ms-playwright';
const { chromium } = await import(pathToFileURL('F:/DESKTOP/bobo-transcriere/app/node_modules/playwright-core/index.mjs').href);
const T={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.json':'application/json'};
const s=http.createServer((q,r)=>{let f=path.join(ROOT,decodeURIComponent(q.url.split('?')[0]));if(fs.existsSync(f)&&fs.statSync(f).isDirectory())f=path.join(f,'index.html');if(!fs.existsSync(f)){r.writeHead(404);return r.end();}r.writeHead(200,{'content-type':T[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r);});
await new Promise(r=>s.listen(0,'127.0.0.1',r)); const B=`http://127.0.0.1:${s.address().port}`;
const b=await chromium.launch(); const p=await (await b.newContext({locale:'ro-RO'})).newPage();
await p.goto(B+'/transcriere/?ref=WHATSAPP',{waitUntil:'networkidle'});
await p.goto(B+'/transcriere/functii/',{waitUntil:'networkidle'});
await p.goto(B+'/transcriere/preturi/',{waitUntil:'networkidle'});
console.log('buy href:', await p.getAttribute('[data-buy]','href'));
console.log('ref note visible:', await p.isVisible('[data-ref-note]'));
await b.close(); s.close();
