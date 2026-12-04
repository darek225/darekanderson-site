#!/usr/bin/env python3
"""Pick idle construction spans: contiguous ~57-frame windows that are
eyes-open (lid series inside the flat band, no blink-flagged frames),
head-near-neutral (low full-frame MAD drift within the window), ranked
by face MAD mean. Reuses the calibrated grader's metrics."""
import sys, os
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import grade as G

W = 57
for path in sys.argv[1:]:
    frames = G.frames_of(path)
    n = len(frames)
    face = np.array([G.face_mad(f) for f in frames])
    full = np.array([G.full_mad(f) for f in frames])
    lid = G.lid_series(frames)
    med = float(np.median(lid))
    blink = lid < 0.60 * med
    open_ok = (lid >= 0.82 * med) & (lid <= 1.18 * med)
    print(f"== {os.path.basename(path)}: {n} frames, lid median={med:.3f}, "
          f"blink-flagged frames={int(blink.sum())} "
          f"indices={np.where(blink)[0].tolist()[:20]}")
    cands = []
    for i in range(0, n - W + 1):
        if not open_ok[i:i + W].all():
            continue
        drift = full[i:i + W].max() - full[i:i + W].min()
        cands.append((float(face[i:i + W].mean()), float(face[i:i + W].max()), i, float(drift)))
    cands.sort()
    for mean, mx, i, drift in cands[:5]:
        print(f"   span f{i}-f{i + W - 1}: faceMAD mean={mean:.2f} max={mx:.2f} fullMADdrift={drift:.2f}")
    if not cands:
        print("   NO fully-open 57f window; relaxing to >=90% open frames")
        cands = []
        for i in range(0, n - W + 1):
            frac = open_ok[i:i + W].mean()
            if frac < 0.9:
                continue
            drift = full[i:i + W].max() - full[i:i + W].min()
            cands.append((float(face[i:i + W].mean()), float(face[i:i + W].max()), i, float(drift)))
        cands.sort()
        for mean, mx, i, drift in cands[:5]:
            print(f"   span f{i}-f{i + W - 1}: faceMAD mean={mean:.2f} max={mx:.2f} fullMADdrift={drift:.2f}")
