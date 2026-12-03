#!/usr/bin/env python3
"""Best-span scan for round-2 candidates: per-frame face MAD for every
frame, then the best contiguous window means (48 / 96 / 120 frames).
A passing idle needs SOME span with mean <= 10 and max <= 13."""
import sys, os
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import grade as G

for path in sys.argv[1:]:
    frames = G.frames_of(path)
    mads = np.array([G.face_mad(f) for f in frames])
    print(f"== {os.path.basename(path)}: {len(frames)} frames, per-frame faceMAD "
          f"min={mads.min():.2f} (f{int(mads.argmin())}) median={np.median(mads):.2f}")
    for w in (48, 96, 120):
        if len(mads) >= w:
            means = np.convolve(mads, np.ones(w) / w, mode="valid")
            i = int(means.argmin())
            print(f"   best {w}-frame span: f{i}-f{i + w - 1} mean={means[i]:.2f} max={mads[i:i + w].max():.2f}")
    # eye strips for the G3 visual gate: f0 + two sampled frames
    from PIL import Image
    for fi in (0, len(frames) // 2, len(frames) - 10):
        f = frames[fi]
        strip = G.crop(f, (0.42, 0.30, 0.60, 0.40))
        img = Image.fromarray(np.clip(strip, 0, 255).astype(np.uint8))
        img = img.resize((img.width * 4, img.height * 4), Image.NEAREST)
        out = os.path.join(os.path.dirname(os.path.abspath(__file__)),
                           f"eyes-{os.path.splitext(os.path.basename(path))[0]}-f{fi}.png")
        img.save(out)
        print(f"   eye strip -> {out}")
# photo reference strip
strip = G.crop(G.PH, (0.42, 0.30, 0.60, 0.40))
img = Image.fromarray(np.clip(strip, 0, 255).astype(np.uint8))
img = img.resize((img.width * 4, img.height * 4), Image.NEAREST)
img.save(os.path.join(os.path.dirname(os.path.abspath(__file__)), "eyes-photo.png"))
print("   eye strip -> eyes-photo.png")
