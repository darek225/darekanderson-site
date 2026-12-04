#!/usr/bin/env python3
"""HERO-BEST boundary + seam instrument.

For every candidate clip: extract frame 0 and the last frame, and
measure against the real photo (assets/photos/android-base-real.webp,
1248x704 space, same crops as clipfamily-audit/grade.py):
  - faceMAD / fullMAD of head and tail (the frames that meet the
    poster bridge still, which for new-base clips IS the photo)
  - geometric shift of the face crop vs the photo's face crop
    (FFT phase correlation, px at 1248x704) — the "shifting" Darek
    sees: two faces at different offsets dissolving into each other
  - ghost MAD: MAD of the 50/50 blend of the tail frame with the
    photo, measured against the photo — how visible the mid-fade
    double image is during the 450ms poster-bridge crossfade.
Also prints the photo self-control (photo vs photo = 0) and the
re-encode control (neutral.jpg vs photo) for the noise floor.
"""
import subprocess, sys, os
import numpy as np
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PHOTO = os.path.join(ROOT, "assets/photos/android-base-real.webp")
NEUTRAL = os.path.join(ROOT, "assets/photos/android-neutral.jpg")
FACE_BOX = (0.44, 0.28, 0.575, 0.52)

def load_img(path):
    return np.asarray(Image.open(path).convert("RGB").resize((1248, 704), Image.LANCZOS), dtype=np.float32)

def frames_of(path):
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

PH = load_img(PHOTO)
PH_FACE = crop(PH, FACE_BOX)
PH_SMALL = np.asarray(Image.fromarray(np.clip(gray(PH), 0, 255).astype(np.uint8)).resize((156, 88), Image.LANCZOS), dtype=np.float32)
PH_FACE_G = gray(PH_FACE)
PH_FACE_G = PH_FACE_G - PH_FACE_G.mean()

def full_mad(f):
    g = np.asarray(Image.fromarray(np.clip(gray(f), 0, 255).astype(np.uint8)).resize((156, 88), Image.LANCZOS), dtype=np.float32)
    return float(np.abs(g - PH_SMALL).mean())

def face_mad(f):
    return float(np.abs(crop(f, FACE_BOX) - PH_FACE).mean())

def face_shift(f):
    g = gray(crop(f, FACE_BOX)); g = g - g.mean()
    F = np.fft.rfft2(PH_FACE_G); G = np.fft.rfft2(g)
    R = F * np.conj(G); R /= (np.abs(R) + 1e-9)
    cc = np.fft.irfft2(R, s=PH_FACE_G.shape)
    y, x = np.unravel_index(np.argmax(cc), cc.shape)
    h, w = cc.shape
    if y > h // 2: y -= h
    if x > w // 2: x -= w
    return x, y  # px the clip's face sits offset from the photo's (in face-crop px, crop is 168x169 of 1248x704 -> ~x1.0 scale)

def ghost_mad(f):
    blend = 0.5 * f + 0.5 * PH
    return face_mad(blend)

def report(path):
    fr = frames_of(path)
    n = len(fr)
    f0, fl = fr[0], fr[-1]
    sx0, sy0 = face_shift(f0); sxl, syl = face_shift(fl)
    print(f"{os.path.basename(path):58s} n={n:4d} | HEAD face={face_mad(f0):6.2f} full={full_mad(f0):5.2f} shift=({sx0:+d},{sy0:+d}) "
          f"| TAIL face={face_mad(fl):6.2f} full={full_mad(fl):5.2f} shift=({sxl:+d},{syl:+d}) ghost50={ghost_mad(fl):6.2f}")

if __name__ == "__main__":
    neu = load_img(NEUTRAL)
    print(f"CONTROL re-encode (neutral.jpg vs photo): face={face_mad(neu):.2f} full={full_mad(neu):.2f} ghost50={ghost_mad(neu):.2f}")
    for p in sys.argv[1:]:
        report(p)
