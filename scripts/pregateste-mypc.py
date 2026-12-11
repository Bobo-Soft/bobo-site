"""Pregătește imaginile și filmulețele My PC pentru site, din proiectul F:\\BOBO-MOBILE.
Rulare:  python scripts/pregateste-mypc.py   apoi   node scripts/genereaza-mypc.mjs
"""
import os, shutil, subprocess
from PIL import Image
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.environ.get('BOBO_MYPC_SRC', 'F:/BOBO-MOBILE')
FF = 'F:/DESKTOP/bobo-transcriere/vendor/ffmpeg/x/ffmpeg-n9.0-latest-win64-lgpl-shared-9.0/bin/ffmpeg.exe'
img_in = os.path.join(SRC, 'docs/my-pc/tutorial/img'); img_out = os.path.join(ROOT, 'mypc/img/tut')
os.makedirs(img_out, exist_ok=True)
for f in sorted(os.listdir(img_in)):
    im = Image.open(os.path.join(img_in, f)).convert('RGB'); w, h = im.size
    lim = 540 if h > w else 1400
    if max(w, h) > lim and (w if w > h else w) > lim: im = im.resize((lim, round(h * lim / w)), Image.LANCZOS)
    elif h > w and w > lim: im = im.resize((lim, round(h * lim / w)), Image.LANCZOS)
    im.save(os.path.join(img_out, os.path.splitext(f)[0] + '.jpg'), quality=84, optimize=True, progressive=True)
    print('img', f, im.size)
vid_out = os.path.join(ROOT, 'mypc/video'); os.makedirs(vid_out, exist_ok=True)
for n in ('1-instalare', '2-utilizare', '3-promo'):
    s = os.path.join(SRC, 'livrabile/my-pc/reels', n + '.mp4'); d = os.path.join(vid_out, n + '.mp4')
    shutil.copyfile(s, d)  # filmuletele sunt deja H.264, 1080x1920, cu pornire rapida
    subprocess.run([FF, '-y', '-v', 'error', '-ss', '2', '-i', d, '-frames:v', '1', '-q:v', '4', os.path.join(ROOT, 'mypc/img', 'reel-' + n + '.jpg')], check=True)
    print('video', n, os.path.getsize(d) // 1024, 'KB')
