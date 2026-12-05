#!/usr/bin/env python3
"""Side-by-side composites: reference (top) vs a build capture
(bottom), same width, for BG_REAL3_REPORT.md."""
import sys
from PIL import Image, ImageDraw

def sbs(cap, out, label):
    ref = Image.open("bg-real3-reference.png").convert("RGB")
    img = Image.open(cap).convert("RGB")
    W = 1100
    rh = int(ref.height * W / ref.width)
    ih = int(img.height * W / img.width)
    ref = ref.resize((W, rh), Image.LANCZOS)
    img = img.resize((W, ih), Image.LANCZOS)
    canvas = Image.new("RGB", (W, rh + ih + 28), (10, 10, 10))
    canvas.paste(ref, (0, 0))
    canvas.paste(img, (0, rh + 28))
    d = ImageDraw.Draw(canvas)
    d.text((8, rh + 6), label, fill=(255, 255, 0))
    canvas.save(out, quality=88)
    print("wrote", out)

if __name__ == "__main__":
    sbs(sys.argv[1], sys.argv[2], sys.argv[3] if len(sys.argv) > 3 else "")
