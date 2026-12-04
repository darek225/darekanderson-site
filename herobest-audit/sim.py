#!/usr/bin/env python3
"""HERO-BEST bridge simulation — the deterministic seam numbers.

The poster bridge is a 450ms linear opacity fade of the still
over a frozen frame, a swap underneath, then a 450ms fade back
out. Simulating that exact construction at native res with the
grader's face metric (clipfamily-audit/grade.py):

  NEW return (hero-best): poke-nose tail -> fade -> PHOTOGRAPH,
  and the photograph is the landing (nothing plays after it).
  OLD return (clip-family): poke-nose tail -> fade -> photograph
  (held only for the swap) -> fade -> a family idle frame, which
  is the landing — and keeps moving (ping-pong loop).

For each path: the face MAD vs the photograph along the fade
(10 steps), the largest single-step change, and the ENDPOINT's
face MAD vs the photograph (the face the visitor ends up
looking at). The old path is simulated for idle.mp4's head
frame and for idle-c.mp4's head frame (the variant whose face
sits -11px off the photo's)."""
import os, sys
import numpy as np

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "clipfamily-audit"))
import grade as G  # noqa: E402  (loads the photo refs at import)

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HC = os.path.join(ROOT, "assets/video/hero-clips")

def last_frame(name):
    return G.frames_of(os.path.join(HC, name))[-1]

def first_frame(name):
    return G.frames_of(os.path.join(HC, name))[0]

def fade_path(a, b, label):
    steps = []
    prev = None
    for i in range(11):
        t = i / 10.0
        f = (1 - t) * a + t * b
        m = G.face_mad(f)
        steps.append(m)
    jumps = [abs(steps[i + 1] - steps[i]) for i in range(10)]
    print(f"{label}: path faceMAD vs photo {['%.2f' % s for s in steps]}")
    print(f"   max step change={max(jumps):.2f}  endpoint faceMAD={steps[-1]:.2f}")
    return steps, max(jumps)

tail = last_frame("poke-nose.mp4")
photo = G.PH
print(f"poke-nose tail frame: faceMAD vs photo={G.face_mad(tail):.2f} (the frame every return starts from)")
print("--- NEW return: tail -> photograph, and it stays there ---")
new_steps, new_jump = fade_path(tail, photo, "tail->photo")
print("--- OLD return: tail -> photograph -> family frame (the landing) ---")
fade_path(tail, photo, "tail->photo (shared first half)")
for variant in ("idle.mp4", "idle-c.mp4"):
    fv = first_frame(variant)
    print(f" family {variant} head frame: faceMAD vs photo={G.face_mad(fv):.2f}")
    fade_path(photo, fv, f"photo->{variant}")

ok = new_steps[-1] == 0.0 and max(new_steps) <= G.face_mad(tail) + 0.01
print("SIM:", "PASS — the new return's path never exceeds the poke tail's own distance and lands exactly on the photograph"
      if ok else "FAIL")
sys.exit(0 if ok else 1)
