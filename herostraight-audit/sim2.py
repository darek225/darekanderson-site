#!/usr/bin/env python3
"""HERO-STRAIGHT bridge simulation — the deterministic seam numbers.

The poster bridge is a 450ms opacity fade of the still over a
frozen frame, a swap underneath, then a 450ms fade back out.
Simulating that construction at native res with the grader's
face metric (clipfamily-audit/grade.py box), measured against
the STRAIGHT POSTER (the still every bridge crosses):

  NEW return (hero-straight): poke-nose tail -> fade -> POSTER
  -> fade -> idle head frame, and the idle loop is the landing.
  The endpoint is the idle's own neutral vs the poster.
  OLD return (clip-family, for contrast): poke tail -> PHOTO ->
  family idle-c head — measured vs the photo (its own landing
  base) and vs the poster (the cross-base distance a visitor
  bridging from the straight face would cross).

Face MAD here is vs a chosen reference image (poster or photo),
computed with the same face box as grade.py."""
import os, subprocess, sys
import numpy as np
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HC = os.path.join(ROOT, "assets/video/hero-clips")
FB = (549, 197, 717, 366)
TMP = "/tmp/sim2frames"
os.makedirs(TMP, exist_ok=True)

def frame(name, which):
    out = os.path.join(TMP, f"{name}-{which}.png")
    if not os.path.exists(out):
        if which == "head":
            subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", os.path.join(HC, name),
                            "-vf", "select='eq(n\\,0)'", "-vsync", "0", "-frames:v", "1", out], check=True)
        else:
            subprocess.run(["ffmpeg", "-y", "-v", "error", "-sseof", "-0.05", "-i", os.path.join(HC, name),
                            "-frames:v", "1", out], check=True)
    return np.asarray(Image.open(out).convert("RGB"), dtype=np.float32)

def load_img(rel):
    im = Image.open(os.path.join(ROOT, rel)).convert("RGB")
    if im.size != (1248, 704):
        im = im.resize((1248, 704))
    return np.asarray(im, dtype=np.float32)

def mad(a, ref):
    return float(np.abs(a[FB[1]:FB[3], FB[0]:FB[2]] - ref[FB[1]:FB[3], FB[0]:FB[2]]).mean())

def fade_path(a, b, ref, label):
    steps = []
    for i in range(11):
        t = i / 10.0
        steps.append(mad((1 - t) * a + t * b, ref))
    jumps = [abs(steps[i + 1] - steps[i]) for i in range(10)]
    print(f"{label}: path faceMAD {['%.2f' % s for s in steps]}")
    print(f"   max step change={max(jumps):.2f}  endpoint faceMAD={steps[-1]:.2f}")
    return steps[-1], max(jumps)

if __name__ == "__main__":
    poster = load_img("assets/photos/android-darek-straight-poster.webp")
    photo = load_img("assets/photos/android-base-real.webp")
    tail = frame("poke-nose.mp4", "tail")
    idle_head = frame("idle.mp4", "head")
    idle_c_head = frame("idle-c.mp4", "head")
    print(f"poke-nose tail frame: faceMAD vs poster={mad(tail, poster):.2f}")
    print(f"idle head frame:      faceMAD vs poster={mad(idle_head, poster):.2f}")
    print("--- NEW return: tail -> poster -> idle head (the landing) ---")
    fade_path(tail, poster, poster, "tail->poster")
    fade_path(poster, idle_head, poster, "poster->idle")
    print("--- OLD return (clip-family): tail -> photo -> idle-c head ---")
    print(f" idle-c head vs photo (its own base)={mad(idle_c_head, photo):.2f}")
    print(f" idle-c head vs poster (cross-base) ={mad(idle_c_head, poster):.2f}")
    fade_path(photo, idle_c_head, photo, "photo->idle-c (vs photo)")
