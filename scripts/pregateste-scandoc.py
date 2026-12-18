"""Pregătește imaginile, filmulețele, ghidurile PDF, dovezile .ots și paginile de verificare ScanDoc pentru site,
din proiectul F:\\BOBO-MOBILE.
Rulare:  python scripts/pregateste-scandoc.py   apoi   node scripts/genereaza-scandoc.mjs
"""
import os, shutil, subprocess
from PIL import Image, ImageDraw
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.environ.get('BOBO_SCANDOC_SRC', 'F:/BOBO-MOBILE')
FF = 'F:/DESKTOP/bobo-transcriere/vendor/ffmpeg/x/ffmpeg-n9.0-latest-win64-lgpl-shared-9.0/bin/ffmpeg.exe'
D = lambda *p: os.path.join(ROOT, 'scandoc', *p)
for sub in ('img/tut', 'video', 'fisiere', 'ghid'): os.makedirs(D(sub), exist_ok=True)

# capturile tutorialului (portret, 540 px)
img_in = os.path.join(SRC, 'docs/scandoc/tutorial/img')
for f in sorted(os.listdir(img_in)):
    im = Image.open(os.path.join(img_in, f)).convert('RGB'); w, h = im.size
    if w > 540: im = im.resize((540, round(h * 540 / w)), Image.LANCZOS)
    im.save(D('img/tut', os.path.splitext(f)[0] + '.jpg'), quality=84, optimize=True, progressive=True)
    print('img', f, im.size)

# sigla (iconița aplicației) și imaginea de prezentare (cardul din pagina principală)
logo = Image.open(os.path.join(SRC, 'apps/bobo-scandoc/assets/images/icon.png')).convert('RGBA').resize((512, 512), Image.LANCZOS)
logo.save(D('img/scandoc-logo.png'), optimize=True)
W, H = 1352, 761
bg = Image.new('RGB', (W, H)); dr = ImageDraw.Draw(bg)
for y in range(H):  # degrade mov
    t = y / H; dr.line([(0, y), (W, y)], fill=(int(0x6B + (0x2E - 0x6B) * t), int(0x3F + (0x12 - 0x3F) * t), int(0xA0 + (0x48 - 0xA0) * t)))
for i, n in enumerate(('tel-ajustare', 'tel-excel-optiuni', 'tel-semnatura')):
    p = Image.open(os.path.join(img_in, n + '.jpg')).convert('RGB'); ph = 660; pw = round(p.width * ph / p.height)
    p = p.resize((pw, ph), Image.LANCZOS)
    x = 140 + i * 380; y = 50 + (0 if i == 1 else 30)
    frame = Image.new('RGB', (pw + 16, ph + 16), (18, 8, 32)); frame.paste(p, (8, 8))
    mask = Image.new('L', frame.size, 0); ImageDraw.Draw(mask).rounded_rectangle([0, 0, frame.width - 1, frame.height - 1], 28, fill=255)
    bg.paste(frame, (x, y), mask)
bg.save(D('img/prezentare.jpg'), quality=86, optimize=True, progressive=True)
print('prezentare + sigla')

# filmulețele (deja H.264, 1080x1920, pornire rapidă) și cadrele de afiș
for n in ('1-instalare', '2-scanare-pdf-excel', '3-semnatura'):
    s = os.path.join(SRC, 'livrabile/scandoc/reels', n + '.mp4'); d = D('video', n + '.mp4')
    shutil.copyfile(s, d)
    subprocess.run([FF, '-y', '-v', 'error', '-ss', '4', '-i', d, '-frames:v', '1', '-q:v', '4', D('img', 'reel-' + n + '.jpg')], check=True)
    print('video', n, os.path.getsize(d) // 1024, 'KB')

# ghidurile PDF
for n in ('ScanDoc-Ghid-instalare.pdf', 'ScanDoc-Ghid-utilizare.pdf'):
    shutil.copyfile(os.path.join(SRC, 'docs/scandoc/tutorial', n), D('ghid', n))

# dovezile OpenTimestamps ale APK-urilor
kit = os.path.join(SRC, 'livrabile/scandoc/kit-1.3.11')
for f in os.listdir(kit):
    if f.endswith('.ots'): shutil.copyfile(os.path.join(kit, f), D('fisiere', f))
shutil.copyfile(os.path.join(kit, 'SHA256SUMS'), D('fisiere', 'SHA256SUMS.txt'))

# paginile de verificare și ancorare, la adresele pe care le deschide aplicația (src/core/links.ts), neschimbate
ver = os.path.join(SRC, 'docs/scandoc/site-verificare')
for f in os.listdir(ver): shutil.copyfile(os.path.join(ver, f), D(f))
print('gata')
