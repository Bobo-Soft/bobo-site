"""Face variantele mici (720 px, WebP) ale capturilor mari, pentru telefoane și pentru cardurile de pe prima pagină.
Originalele rămân neatinse. Scrie <secțiune>/img/m/<nume>-720.webp și config/imagini-mici.json (amprenta fiecărui original).
Dacă schimbi o captură și uiți să rulezi scriptul, pagina folosește doar originalul (vezi scripts/imagini-mici.mjs).
Rulare:  python scripts/pregateste-imagini-mici.py   apoi generatoarele   apoi   node scripts/actualizeaza-pagini.mjs
"""
import hashlib, json, os
from PIL import Image
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LAT = 720
# toate capturile din aceste secțiuni
SECTIUNI = ['cabinet', 'haccp', 'kineto', 'limbile-bibliei', 'nutritie', 'service', 'ssm', 'traducator']
# imagini folosite pe prima pagină sau în pagini fără generator
ALTELE = ['bac-istorie/img/aplicatie.jpg', 'browser/img/bobo-browser-logo.png', 'browser/img/desktop-start.jpg',
          'foto/img/inainte-dupa-comparatie.jpg', 'mypc/img/prezentare.jpg', 'scandoc/img/prezentare.jpg', 'transcriere/img/acasa.jpg',
          'img/atlasistoric_desktop.jpg', 'img/atlasistoric_cronologie.jpg', 'img/atlasistoric_detaliu.jpg',
          'img/atlasbiblic_desktop.jpg', 'img/atlasbiblic_antic.jpg', 'img/atlasbiblic_detaliu.jpg']
MINIATURI = 240  # atlasele au și miniaturi, sub captura mare
lista = list(ALTELE)
for s in SECTIUNI:
    d = os.path.join(ROOT, s, 'img')
    lista += [f'{s}/img/{f}' for f in os.listdir(d) if f.lower().endswith('.jpg')]
F = os.path.join(ROOT, 'config/imagini-mici.json')
vechi = json.load(open(F, encoding='utf-8')) if os.path.exists(F) else {}
nou = {}
for rel in sorted(lista):
    src = os.path.join(ROOT, rel)
    amprenta = hashlib.sha256(open(src, 'rb').read()).hexdigest()[:16]
    im = Image.open(src)
    if im.width <= LAT * 1.2:
        continue
    d, n = os.path.split(rel)
    for lat in ([LAT, MINIATURI] if n.startswith('atlas') else [LAT]):
        out = os.path.join(ROOT, d, 'm', f'{os.path.splitext(n)[0]}-{lat}.webp')
        if vechi.get(rel) != amprenta or not os.path.exists(out):
            os.makedirs(os.path.dirname(out), exist_ok=True)
            im.convert('RGB').resize((lat, round(im.height * lat / im.width)), Image.LANCZOS).save(out, quality=84, method=6)
            print('img', os.path.relpath(out, ROOT), os.path.getsize(src) // 1024, '→', os.path.getsize(out) // 1024, 'KB')
    nou[rel] = amprenta
# sigla din antet (106 px pe ecran) și din subsol (92 px): câte o variantă pentru ecranele de 2x și 3x
sigla = Image.open(os.path.join(ROOT, 'img/bobo-wordmark-360.png'))
for lat in (212, 320):
    out = os.path.join(ROOT, 'img/m', f'bobo-wordmark-{lat}.webp')
    if not os.path.exists(out):
        sigla.resize((lat, round(sigla.height * lat / sigla.width)), Image.LANCZOS).save(out, quality=84, method=6)
with open(F, 'w', encoding='utf-8', newline='\n') as f:
    json.dump(nou, f, indent=1); f.write('\n')
