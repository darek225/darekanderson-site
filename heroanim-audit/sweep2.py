#!/usr/bin/env python3
"""Sweep 2: native-res + high-pass variants to reproduce refs
control 2.96 / shipped 32.14 / regen1 f0 in 29.9-40.9 (worst at f0)."""
import subprocess, os
import numpy as np
from PIL import Image, ImageFilter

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

BOX = (0.355, 0.0, 0.645, 0.51)
print("native crop, shift +-3:")
print(" ctrl=%.2f ship=%.2f regen=%.2f" % tuple(mad_shift(crop(photo, BOX), crop(x, BOX), 3) for x in (ctrl, ship, reg)))
print("native crop, shift +-1:")
print(" ctrl=%.2f ship=%.2f regen=%.2f" % tuple(mad_shift(crop(photo, BOX), crop(x, BOX), 1) for x in (ctrl, ship, reg)))
print("native crop, no shift:")
print(" ctrl=%.2f ship=%.2f regen=%.2f" % tuple(float(np.abs(crop(photo, BOX) - crop(x, BOX)).mean()) for x in (ctrl, ship, reg)))

def hp(c):
    im = Image.fromarray(np.clip(c, 0, 255).astype(np.uint8)).resize((128, 128), Image.LANCZOS)
    bl = im.filter(ImageFilter.GaussianBlur(2))
    return np.asarray(im, dtype=np.float32) - np.asarray(bl, dtype=np.float32)

print("high-pass 128, shift +-3:")
print(" ctrl=%.2f ship=%.2f regen=%.2f" % tuple(mad_shift(hp(crop(photo, BOX)), hp(crop(x, BOX)), 3) for x in (ctrl, ship, reg)))

# hair patch hunt: photo patch should be (84,58,47); scan candidate boxes
print("-- hair patch scan on photo (target 84,58,47) --")
for box in [(0.40,0.10,0.46,0.18),(0.42,0.08,0.48,0.16),(0.44,0.06,0.50,0.14),
            (0.38,0.12,0.44,0.20),(0.46,0.05,0.52,0.13),(0.41,0.14,0.47,0.22),
            (0.55,0.06,0.61,0.14),(0.36,0.08,0.42,0.16)]:
    m = crop(photo, box).reshape(-1, 3).mean(axis=0)
    print(f" {box} -> ({m[0]:.0f},{m[1]:.0f},{m[2]:.0f})")
