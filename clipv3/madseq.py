#!/usr/bin/env python3
"""Per-frame MAD vs poster in ONE ffmpeg pass (fast).
Usage: madseq.py <poster> <clip> [step] — prints frame,MAD every `step` frames."""
import subprocess, sys
import numpy as np
from PIL import Image

W, H = 156, 88
poster = np.asarray(Image.open(sys.argv[1]).convert("L").resize((W, H)), dtype=np.float32)
clip = sys.argv[2]
step = int(sys.argv[3]) if len(sys.argv) > 3 else 4
p = subprocess.run(
    ["ffmpeg", "-v", "error", "-i", clip, "-vf", f"scale={W}:{H},format=gray",
     "-f", "rawvideo", "-"], capture_output=True)
buf = np.frombuffer(p.stdout, dtype=np.uint8)
n = buf.size // (W * H)
frames = buf[:n * W * H].reshape(n, H, W).astype(np.float32)
mad = np.abs(frames - poster).mean(axis=(1, 2))
for i in range(0, n, step):
    print(f"f{i:3d} t={i/24:5.2f}s MAD={mad[i]:6.2f}")
print(f"# frames={n} min={mad.min():.2f} at f{int(mad.argmin())}")
