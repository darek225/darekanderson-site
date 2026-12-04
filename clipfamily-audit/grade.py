#!/usr/bin/env python3
"""HERO-ANIMATED grader v2 — the likeness bar, operationalised.

The idle-likeness lane's exact face-MAD script was not preserved; its
published refs (control 2.96 / shipped f0 32.14 / regen1 29.9-40.9)
do not reproduce under any single crop/resample variant tried
(heroanim-audit/sweep*.py). This grader therefore uses its own
strict, fixed metrics and is CALIBRATED against the same three
knowns; the pass thresholds are set so both known failures fail and
the re-encode control passes with room. All measurements in
1248x704 space (photo downscaled once, LANCZOS).

Gates (ALL must pass):
  G1 first frame ~ photo: full-frame MAD (156x88 gray) of frame 0
     <= 3.3 after build alignment (shipped spoke class 2.84-3.28;
     raw generations read 8.1-8.9 pre-alignment). On a RAW candidate
     this gate is reported, not applied (alignment is a build step).
  G2 face MAD: interior-face crop (0.44,0.28,0.575,0.52), native
     res, NO shift (framing error counts), sampled every 10 frames:
     mean <= 10 and max <= 13 on the built clip. Raw-candidate refs
     (this metric): control 3.78, shipped idle f0 15.34 (span below),
     regen1 f0 30.10.
  G3 eyes dark brown: VISUAL gate (the numeric samplers do not
     separate iris colour at this resolution — pupil, lash and
     sclera swamp the patch means; the idle-likeness lane caught
     regen1's blue eyes by eye, and so does this lane). For every
     candidate, eye strips (x .42-.60, y .30-.40, 4x NEAREST) at
     f0 + two sampled frames are read against the photo's strip:
     irises must read dark brown like the photo's. A pale/blue/
     grey iris on any read frame fails the candidate outright.
  G4 warm grade / hair: hair patch (0.41,0.14,0.47,0.22) mean RGB:
     R-B >= 18 (photo reads (99,77,66), R-B=33; regen1 achromatic
     ~-4; shipped idle ~+32).
  G5 lid aperture flat except genuine blinks: iris-dark fraction
     series (eye band x .435-.565 y .325-.385, gray<80). Blink frames
     = series < 0.60 x median; a blink run must be <= 8 frames and
     total blink frames <= 12 per 240. Every non-blink frame must
     sit within [0.82, 1.18] x median. (Shipped idle: slow lid swing
     0.196->0.279, min/median ~0.75 -> fails flatness.)

Usage:
  grade.py calibrate          # print refs for the knowns
  grade.py <clip.mp4> [step]  # grade a clip (raw or built)
"""
import subprocess, sys, os
import numpy as np
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PHOTO = os.path.join(ROOT, "assets/photos/android-base-real.webp")
NEUTRAL = os.path.join(ROOT, "assets/photos/android-neutral.jpg")
SHIPPED_IDLE = os.path.join(ROOT, "assets/video/hero-clips/idle.mp4")
SPOKE = os.path.join(ROOT, "assets/video/hero-clips/poke-nose.mp4")
REGEN1 = os.path.join(ROOT, "assets/video/clips-real/media-generation-idle-regen1-0-f5ce835f-bea2-46cd-8ffe-5ce85ca75c7f.mp4")

FACE_BOX = (0.44, 0.28, 0.575, 0.52)
HAIR_BOX = (0.41, 0.14, 0.47, 0.22)
EYE_BAND = (0.435, 0.325, 0.565, 0.385)
EYE_BOXES = [(0.445, 0.325, 0.485, 0.365), (0.520, 0.325, 0.560, 0.365)]
DARK_T = 80

def load_photo():
    return np.asarray(Image.open(PHOTO).convert("RGB").resize((1248, 704), Image.LANCZOS), dtype=np.float32)

def frames_of(path, is_img=False):
    if is_img:
        return np.asarray(Image.open(path).convert("RGB").resize((1248, 704), Image.LANCZOS), dtype=np.float32)[None]
    p = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-f", "rawvideo",
                        "-pix_fmt", "rgb24", "-s", "1248x704", "-"], capture_output=True)
    buf = np.frombuffer(p.stdout, dtype=np.uint8)
    n = buf.size // (704 * 1248 * 3)
    return buf[:n * 704 * 1248 * 3].reshape(n, 704, 1248, 3).astype(np.float32)

def crop(img, box):
    h, w = img.shape[:2]
    return img[int(box[1] * h):int(box[3] * h), int(box[0] * w):int(box[2] * w)]

def gray(f):
    return f @ np.array([0.299, 0.587, 0.114], dtype=np.float32)

PH = load_photo()
PH_FACE = crop(PH, FACE_BOX)
PH_SMALL = np.asarray(Image.fromarray(np.clip(gray(PH), 0, 255).astype(np.uint8)).resize((156, 88), Image.LANCZOS), dtype=np.float32)
PH_HAIR = crop(PH, HAIR_BOX).reshape(-1, 3).mean(axis=0)

def full_mad(f):
    g = np.asarray(Image.fromarray(np.clip(gray(f), 0, 255).astype(np.uint8)).resize((156, 88), Image.LANCZOS), dtype=np.float32)
    return float(np.abs(g - PH_SMALL).mean())

def face_mad(f):
    return float(np.abs(crop(f, FACE_BOX) - PH_FACE).mean())

def hair_rgb(f):
    return crop(f, HAIR_BOX).reshape(-1, 3).mean(axis=0)

def iris_rgb(f):
    g = gray(f)
    out = []
    for box in EYE_BOXES:
        c = crop(f, box); cg = crop(g, box)
        sel = c[(cg >= 35) & (cg <= 130)]
        out.append(sel.reshape(-1, 3).mean(axis=0) if sel.size else np.array([np.nan] * 3))
    return out

def lid_series(frames):
    return np.array([float((crop(gray(f), EYE_BAND) < DARK_T).mean()) for f in frames])

def lid_verdict(s):
    med = float(np.median(s))
    blink = s < 0.60 * med
    runs, cur = [], 0
    for b in blink:
        cur = cur + 1 if b else 0
        if not b and cur: runs.append(cur); cur = 0
    if cur: runs.append(cur)
    nonblink = s[~blink]
    lo, hi = (nonblink.min() / med, nonblink.max() / med) if len(nonblink) else (0, 9)
    flat = lo >= 0.82 and hi <= 1.18
    blink_ok = all(r <= 8 for r in runs) and int(blink.sum()) <= max(12, len(s) // 20)
    return dict(median=med, lo=float(lo), hi=float(hi), blink_frames=int(blink.sum()),
                blink_runs=runs, flat=flat, blink_ok=blink_ok, ok=flat and blink_ok)

def grade(path, step=10, is_img=False):
    frames = frames_of(path, is_img)
    n = len(frames)
    print(f"== {os.path.basename(path)}: {n} frames ==")
    print(f" photo refs: hair=({PH_HAIR[0]:.0f},{PH_HAIR[1]:.0f},{PH_HAIR[2]:.0f}) R-B={PH_HAIR[0]-PH_HAIR[2]:.0f}")
    fms, fulls = [], []
    g3 = g4 = True
    for i in range(0, n, step):
        f = frames[i]
        fm, fu = face_mad(f), full_mad(f)
        fms.append(fm); fulls.append(fu)
        hr = hair_rgb(f); ir = iris_rgb(f)
        warm = all((x[0] - x[2] >= 15 and x[0] <= 130) for x in ir)
        hair_ok = (hr[0] - hr[2]) >= 18
        g3 = g3 and warm; g4 = g4 and hair_ok
        print(f" f{i:3d} faceMAD={fm:6.2f} fullMAD={fu:5.2f} hair=({hr[0]:.0f},{hr[1]:.0f},{hr[2]:.0f}) R-B={hr[0]-hr[2]:+.0f} "
              f"irisL=({ir[0][0]:.0f},{ir[0][1]:.0f},{ir[0][2]:.0f}) irisR=({ir[1][0]:.0f},{ir[1][1]:.0f},{ir[1][2]:.0f}) warm={warm}")
    fms = np.array(fms)
    s = lid_series(frames)
    lv = lid_verdict(s)
    print(f" faceMAD mean={fms.mean():.2f} max={fms.max():.2f} | fullMAD f0={fulls[0]:.2f}")
    print(f" lid: median={lv['median']:.3f} nonblink range=[{lv['lo']:.2f},{lv['hi']:.2f}]x median, "
          f"blink frames={lv['blink_frames']} runs={lv['blink_runs']} flat={lv['flat']} blink_ok={lv['blink_ok']}")
    print(f" GATES: G2(mean<=10,max<=13)={fms.mean() <= 10 and fms.max() <= 13} G3(eyes warm)={g3} G4(hair warm)={g4} G5(lid)={lv['ok']}")
    return fms, lv

def calibrate():
    print("### control (neutral.jpg, the photo re-encoded)")
    grade(NEUTRAL, step=1, is_img=True)
    print("### shipped idle.mp4 (KNOWN FAILURE: lid swing + face travel)")
    grade(SHIPPED_IDLE, step=11)
    print("### shipped spoke poke-nose.mp4 f0 (boundary class ref)")
    fr = frames_of(SPOKE)
    print(f" poke-nose f0: faceMAD={face_mad(fr[0]):.2f} fullMAD={full_mad(fr[0]):.2f}")
    print("### regen1 (KNOWN FAILURE: blue eyes, achromatic hair, face 29.9-40.9)")
    grade(REGEN1, step=40)

if __name__ == "__main__":
    if len(sys.argv) > 1 and sys.argv[1] == "calibrate":
        calibrate()
    elif len(sys.argv) > 1:
        grade(sys.argv[1], step=int(sys.argv[2]) if len(sys.argv) > 2 else 10)
    else:
        print(__doc__)
