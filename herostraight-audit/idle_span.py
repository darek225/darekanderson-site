#!/usr/bin/env python3
"""The unified idle's INTERNAL span: face MAD of sampled frames
vs the clip's own frame 0 (grader face box). This is the motion
envelope the settled state can legitimately show after a poke
return — the seam test's burst bound comes from here, not from
a guess."""
import os, subprocess, sys
import numpy as np
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HC = os.path.join(ROOT, "assets/video/hero-clips")
FB = (549, 197, 717, 366)

def frames(name, step):
    d = f"/tmp/idlespan-{name}"
    os.makedirs(d, exist_ok=True)
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", os.path.join(HC, name),
                    "-vf", f"select='not(mod(n\\,{step}))'", "-vsync", "0",
                    os.path.join(d, "f%03d.png")], check=True)
    return sorted(os.path.join(d, f) for f in os.listdir(d))

def face(p):
    a = np.asarray(Image.open(p).convert("RGB"), dtype=np.float32)
    return a[FB[1]:FB[3], FB[0]:FB[2]]

if __name__ == "__main__":
    fs = frames("idle.mp4", 12)
    ref = face(fs[0])
    vals = [float(np.abs(face(p) - ref).mean()) for p in fs]
    print(f"idle.mp4 internal span vs frame0 ({len(fs)} samples): "
          f"min={min(vals):.2f} max={max(vals):.2f} mean={float(np.mean(vals)):.2f}")
    print("series:", " ".join(f"{v:.1f}" for v in vals))
