"""Pregătește imaginile și filmele BOBO Foto pentru site (foto/img, foto/video).

Sursa: F:\\BOBO-OS\\Bobo-foto\\marketing (capturi\\*.png, reels\\*.mp4). Capturile devin JPEG (calitate 85,
cel mult 1400 px lățime); din fiecare reel se ia un cadru ca imagine de previzualizare (poster).
Rulare:  python scripts/pregateste-foto.py   (cere Pillow; posterele cer imageio-ffmpeg, opțional)
"""
from __future__ import annotations

import os
import shutil
import subprocess
import sys
from pathlib import Path

from PIL import Image

RAD = Path(__file__).resolve().parents[1]
SRC = Path(os.environ.get("BOBO_FOTO_SRC", "F:/BOBO-OS/Bobo-foto")) / "marketing"
IMG = RAD / "foto" / "img"
VID = RAD / "foto" / "video"


def main() -> None:
    IMG.mkdir(parents=True, exist_ok=True)
    VID.mkdir(parents=True, exist_ok=True)
    for p in sorted((SRC / "capturi").glob("*")):
        if p.suffix.lower() not in (".png", ".jpg"):
            continue
        im = Image.open(p).convert("RGB")
        if im.width > 1400:
            im = im.resize((1400, round(im.height * 1400 / im.width)), Image.LANCZOS)
        im.save(IMG / (p.stem + ".jpg"), quality=85, optimize=True, progressive=True)
    for v in sorted((SRC / "reels").glob("reel-*.mp4")):
        shutil.copy2(v, VID / v.name)
        try:
            import imageio_ffmpeg
            ff = imageio_ffmpeg.get_ffmpeg_exe()
            subprocess.run([ff, "-y", "-loglevel", "error", "-ss", "2.5", "-i", str(v), "-frames:v", "1",
                            "-vf", "scale=540:-2", str(IMG / f"{v.stem}-poster.jpg")], check=True)
        except Exception as e:  # fără ffmpeg: fără poster (video-ul merge oricum)
            print("poster omis:", v.name, e, file=sys.stderr)
    total = sum(f.stat().st_size for f in list(IMG.glob("*")) + list(VID.glob("*")))
    print(f"gata: {len(list(IMG.glob('*')))} imagini, {len(list(VID.glob('*')))} filme, {total / 1e6:.1f} MB")


if __name__ == "__main__":
    main()
