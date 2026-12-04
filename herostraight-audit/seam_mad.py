#!/usr/bin/env python3
"""Seam MADs for seam-test.js samples: every sample's face box is
measured against the FIRST sample (the rest state the excursion
left) and against its predecessor. The face box is grade.py's
FACE_BOX mapped through the hero's display transform (cover fit
+ #ah-screen scale(1.05)) — the same box for every sample, so
the numbers are a pure difference series:
  mad_vs_rest  — how far this frame's face is from the face the
                 visitor was looking at before the poke;
  jump         — frame-to-frame face change (the visible shift).
Usage: seam_mad.py <shot1.png> [shot2.png ...]  (shot1 = rest)
       seam_mad.py --ref <ref.png> <shot1.png> [...]  (MAD vs ref)"""
import sys
import numpy as np
from PIL import Image

VW, VH = 1600, 900
S = max(VW / 1248, VH / 704)
OX, OY = (VW - round(1248 * S)) / 2.0, (VH - round(704 * S)) * 0.30
FACE = (0.44, 0.28, 0.575, 0.52)

def to_screen(x, y):
    px, py = x * S + OX, y * S + OY
    return (VW / 2 + (px - VW / 2) * 1.05, VH / 2 + (py - VH / 2) * 1.05)

def crop(img):
    x0, y0 = to_screen(FACE[0] * 1248, FACE[1] * 704)
    x1, y1 = to_screen(FACE[2] * 1248, FACE[3] * 704)
    return img[int(y0):int(y1), int(x0):int(x1)]

if __name__ == "__main__":
    args = sys.argv[1:]
    if args and args[0] == "--ref":
        ref = crop(np.asarray(Image.open(args[1]).convert("RGB"), dtype=np.float32))
        for p in args[2:]:
            c = crop(np.asarray(Image.open(p).convert("RGB"), dtype=np.float32))
            print(f"{p.split('/')[-1]:22s} mad_vs_ref={float(np.abs(c - ref).mean()):6.2f}")
        sys.exit(0)
    first = None; prev = None
    for p in args:
        c = crop(np.asarray(Image.open(p).convert("RGB"), dtype=np.float32))
        if first is None:
            first = c; prev = c
            print(f"{p.split('/')[-1]:22s} mad_vs_rest=  0.00 jump_from_prev=  0.00")
            continue
        print(f"{p.split('/')[-1]:22s} mad_vs_rest={float(np.abs(c - first).mean()):6.2f} jump_from_prev={float(np.abs(c - prev).mean()):6.2f}")
        prev = c
