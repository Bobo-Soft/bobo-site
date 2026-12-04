"""Sigla pentru pagina BOBO Browser: BOBO auriu pe gradientul mov al site-ului, cu strălucire difuză
și „BROWSER” dedesubt (ca pagina de start a aplicației 1.9).
Ieșire: browser/img/bobo-browser-logo.png (1024×1024). Utilizare: python scripts/genereaza-logo-browser.py"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parents[1]
S = 1024
STOPS = [(0.0, (0x6B, 0x3F, 0xA0)), (0.55, (0x3E, 0x21, 0x63)), (1.0, (0x2E, 0x12, 0x48))]


def grad(n):
    img = Image.new("RGB", (n, n))
    px = img.load()
    for x in range(n):
        for y in range(n):
            t = (x + y) / (2 * n - 2)
            for (t0, c0), (t1, c1) in zip(STOPS, STOPS[1:]):
                if t0 <= t <= t1:
                    k = (t - t0) / (t1 - t0)
                    px[x, y] = tuple(round(a + (b - a) * k) for a, b in zip(c0, c1))
                    break
    return img


img = grad(128).resize((S, S), Image.BICUBIC).convert("RGBA")
wm = Image.open(ROOT / "img" / "bobo-wordmark.png").convert("RGBA")
lw = 760
wm = wm.resize((lw, round(wm.height * lw / wm.width)), Image.LANCZOS)
x, y = (S - lw) // 2, 330
font = ImageFont.truetype("C:/Windows/Fonts/georgia.ttf", 64)
word = "  ".join("BROWSER")
txt = Image.new("RGBA", img.size, (0, 0, 0, 0))
d = ImageDraw.Draw(txt)
tw = d.textlength(word, font=font)
ty = y + wm.height + 70
d.text(((S - tw) / 2, ty), word, font=font, fill=(0xE2, 0xBE, 0x62, 255))
# strălucirea aurie difuză
glow = Image.new("RGBA", img.size, (0, 0, 0, 0))
g = Image.new("RGBA", wm.size, (226, 180, 80, 0))
g.putalpha(wm.getchannel("A").point(lambda a: min(255, a * 1.0)))
glow.alpha_composite(g, (x, y))
glow.alpha_composite(txt.filter(ImageFilter.GaussianBlur(2)))
glow = glow.filter(ImageFilter.GaussianBlur(48))
img.alpha_composite(glow)
img.alpha_composite(glow)
img.alpha_composite(wm, (x, y))
img.alpha_composite(txt)
out = ROOT / "browser" / "img" / "bobo-browser-logo.png"
img.convert("RGB").save(out, optimize=True)
print(out, out.stat().st_size)
