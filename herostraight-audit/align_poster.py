#!/usr/bin/env python3
"""Align android-darek-straight.jpg into the clips' 1248x704 framing.

The poster still and the wide2 clips descend from the same generated
still, but the shipped poster's export sits offset from the clip
framing (measured: face +10/+5 px, full-frame +7/+1 px at 1248x704,
plus a sub-% scale delta). Bridging to the unaligned still would
re-introduce a ~10px face jump at every spoke return. This script
grid-searches (scale, dx, dy) mapping the straight still onto
android-neutral-wide2.jpg's geometry (the clip-space neutral frame),
applies the winner at native resolution with edge-replicated
bilinear sampling, and exports the aligned poster. The pixel source
is android-darek-straight.jpg throughout; only its framing moves.
"""
import os
import numpy as np
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "assets/photos/android-darek-straight.jpg")
REF = os.path.join(ROOT, "assets/photos/android-neutral-wide2.jpg")
OUT = os.path.join(ROOT, "assets/photos/android-darek-straight-poster.webp")
W, H = 1248, 704

def load(p, size=(W, H)):
    return np.asarray(Image.open(p).convert("RGB").resize(size, Image.LANCZOS), dtype=np.float32)

def gray(a):
    return a @ np.array([0.299, 0.587, 0.114], dtype=np.float32)

def warp(img, s, dx, dy):
    """Sample img at coords mapped by scale s about center + shift
    (dx,dy), edge-replicated. img is HxWx3 float32; output same shape.
    Output pixel (x,y) shows source content from ((x-cx)/s+cx-dx,
    (y-cy)/s+cy-dy): content moves by (+dx,+dy) and scales by s."""
    h, w = img.shape[:2]
    cx, cy = (w - 1) / 2.0, (h - 1) / 2.0
    xs, ys = np.meshgrid(np.arange(w, dtype=np.float32), np.arange(h, dtype=np.float32))
    sx = np.clip((xs - cx) / s + cx - dx, 0, w - 1.001)
    sy = np.clip((ys - cy) / s + cy - dy, 0, h - 1.001)
    x0 = np.floor(sx).astype(np.int32); y0 = np.floor(sy).astype(np.int32)
    fx = (sx - x0); fy = (sy - y0)
    if img.ndim == 3:
        fx = fx[..., None]; fy = fy[..., None]
    Ia = img[y0, x0]; Ib = img[y0, x0 + 1]; Ic = img[y0 + 1, x0]; Id = img[y0 + 1, x0 + 1]
    return (Ia * (1 - fx) * (1 - fy) + Ib * fx * (1 - fy) + Ic * (1 - fx) * fy + Id * fx * fy)

def mad(a, b):
    return float(np.abs(a - b).mean())

S = load(SRC)
R = load(REF)
Rs = gray(np.asarray(Image.fromarray(R.astype(np.uint8)).resize((312, 176), Image.LANCZOS), dtype=np.float32))
Ss = gray(np.asarray(Image.fromarray(S.astype(np.uint8)).resize((312, 176), Image.LANCZOS), dtype=np.float32))

# coarse search at quarter res (params in 1248-space, quartered there)
best = None
for s in np.arange(0.988, 1.0325, 0.002):
    Wq = warp(Ss, s, 0, 0)
    for dx in range(-16, 17, 2):
        for dy in range(-12, 13, 2):
            m = mad(warp(Wq, 1.0, dx / 4.0, dy / 4.0), Rs)
            if best is None or m < best[0]:
                best = (m, s, dx, dy)
print(f"coarse: mad={best[0]:.3f} scale={best[1]:.3f} dx={best[2]} dy={best[3]}")
# refine at full res around the winner
_, s0, dx0, dy0 = best
best = None
for s in np.arange(s0 - 0.002, s0 + 0.0025, 0.001):
    for dx in range(dx0 - 2, dx0 + 3):
        for dy in range(dy0 - 2, dy0 + 3):
            m = mad(gray(warp(S, s, dx, dy)), gray(R))
            if best is None or m < best[0]:
                best = (m, s, dx, dy)
m, s, dx, dy = best
print(f"refined (1248x704 gray): mad={m:.3f} scale={s:.3f} dx={dx} dy={dy}")
print(f"unaligned gray mad: {mad(gray(S), gray(R)):.3f}")

# apply at native resolution
src_img = Image.open(SRC).convert("RGB")
NW, NH = src_img.size
arr = np.asarray(src_img, dtype=np.float32)
out = warp(arr, s, dx * NW / W, dy * NH / H)
poster = Image.fromarray(np.clip(out, 0, 255).astype(np.uint8))
poster.save(OUT, "WEBP", quality=92)
print("saved", OUT, os.path.getsize(OUT), "bytes, native", poster.size)
