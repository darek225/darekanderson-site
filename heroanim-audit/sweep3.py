#!/usr/bin/env python3
"""Sweep 3: interior-face boxes (brow->chin, no hair) — refs ctrl 2.96 / ship 32.14 / regen1 29.9-40.9."""
import subprocess, os
import numpy as np
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PHOTO = os.path.join(ROOT, "assets/photos/android-base-real.webp")
NEUTRAL = os.path.join(ROOT, "assets/photos/android-neutral.jpg")
SHIPPED = os.path.join(ROOT, "assets/video/hero-clips/idle.mp4")
REGEN1 = os.path.join(ROOT, "assets/video/clips-real/media-generation-idle-regen1-0-f5ce835f-bea2-46cd-8ffe-5ce85ca75c7f.mp4")

def frame0(path, is_img=False):
    if is_img:
        return np.asarray(Image.open(path).convert("RGB").resize((1248, 704)), dtype=np.float32)
    p = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-frames:v", "1",
                        "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", "1248x704", "-"],
                       capture_output=True)
    return np.frombuffer(p.stdout, dtype=np.uint8).reshape(704, 1248, 3).astype(np.float32)

photo = np.asarray(Image.open(PHOTO).convert("RGB").resize((1248, 704)), dtype=np.float32)
ctrl, ship, reg = frame0(NEUTRAL, True), frame0(SHIPPED), frame0(REGEN1)

def crop(img, box):
    h, w = img.shape[:2]
    return img[int(box[1]*h):int(box[3]*h), int(box[0]*w):int(box[2]*w)]

def mad_shift(P, F, maxs):
    best = 1e9
    for dy in range(-maxs, maxs+1):
        for dx in range(-maxs, maxs+1):
            Fs = np.roll(np.roll(F, dy, axis=0), dx, axis=1)
            m = np.ones(P.shape[:2], bool)
            if dy > 0: m[:dy] = False
            if dy < 0: m[dy:] = False
            if dx > 0: m[:, :dx] = False
            if dx < 0: m[:, dx:] = False
            d = np.abs(Fs - P)[m].mean()
            if d < best: best = d
    return float(best)

def rz(c, filt=Image.LANCZOS):
    return np.asarray(Image.fromarray(np.clip(c, 0, 255).astype(np.uint8)).resize((128, 128), filt), dtype=np.float32)

for name, box in {
    "interior .44,.28,.575,.52": (0.44, 0.28, 0.575, 0.52),
    "interior2 .435,.25,.58,.54": (0.435, 0.25, 0.58, 0.54),
    "eyes-mouth .44,.30,.575,.50": (0.44, 0.30, 0.575, 0.50),
}.items():
    n0 = [float(np.abs(crop(photo, box) - crop(x, box)).mean()) for x in (ctrl, ship, reg)]
    n3 = [mad_shift(crop(photo, box), crop(x, box), 3) for x in (ctrl, ship, reg)]
    r3 = [mad_shift(rz(crop(photo, box)), rz(crop(x, box)), 3) for x in (ctrl, ship, reg)]
    print(f"{name:28s} native-noshift ctrl={n0[0]:5.2f} ship={n0[1]:5.2f} regen={n0[2]:5.2f} | native+-3 {n3[0]:5.2f}/{n3[1]:5.2f}/{n3[2]:5.2f} | 128+-3 {r3[0]:5.2f}/{r3[1]:5.2f}/{r3[2]:5.2f}")
