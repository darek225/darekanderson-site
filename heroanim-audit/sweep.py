#!/usr/bin/env python3
"""Sweep crop/resample variants to find the one reproducing the
IDLE_LIKENESS refs: control 2.96, shipped idle f0 32.14, regen1 f0 ~40.9 (max of 29.9-40.9 range, 'f0 worst')."""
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
ctrl = frame0(NEUTRAL, is_img=True)
ship = frame0(SHIPPED)
reg = frame0(REGEN1)

def crop(img, box):
    h, w = img.shape[:2]
    return img[int(box[1]*h):int(box[3]*h), int(box[0]*w):int(box[2]*w)]

def mad_shift(P, F, maxs=8):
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

def rz(c, size, filt):
    return np.asarray(Image.fromarray(np.clip(c, 0, 255).astype(np.uint8)).resize((size, size), filt), dtype=np.float32)

BOXES = {
    "wide .36,.06,.65,.56": (0.36, 0.06, 0.65, 0.56),
    "face .42,.18,.60,.55": (0.42, 0.18, 0.60, 0.55),
    "face2 .43,.22,.59,.54": (0.43, 0.22, 0.59, 0.54),
    "tight .44,.26,.58,.52": (0.44, 0.26, 0.58, 0.52),
}
for name, box in BOXES.items():
    for filt_name, filt in [("LANCZOS", Image.LANCZOS), ("BILINEAR", Image.BILINEAR), ("NEAREST", Image.NEAREST)]:
        P = rz(crop(photo, box), 128, filt)
        vals = [mad_shift(P, rz(crop(x, box), 128, filt)) for x in (ctrl, ship, reg)]
        print(f"{name:26s} {filt_name:9s} ctrl={vals[0]:6.2f} ship={vals[1]:6.2f} regen1={vals[2]:6.2f}")

# native 128x128 patch, no resize: centre on face (0.50, 0.36)
print("-- native 128 patch --")
for cx, cy in [(0.50, 0.36), (0.50, 0.34), (0.505, 0.38)]:
    def patch(img):
        x = int(cx*1248) - 64; y = int(cy*704) - 64
        return img[y:y+128, x:x+128]
    vals = [mad_shift(patch(photo), patch(x)) for x in (ctrl, ship, reg)]
    print(f"centre ({cx},{cy}) ctrl={vals[0]:6.2f} ship={vals[1]:6.2f} regen1={vals[2]:6.2f}")
