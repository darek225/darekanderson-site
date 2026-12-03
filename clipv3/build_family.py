#!/usr/bin/env python3
"""Build the CLIP-FAMILY idle variants (see CLIP_FAMILY_REPORT.md).

idle-b: round-2 gen2 (cinemagraph register) span f128-f184 — the only
fully eyes-open 57f window in gen2 (its sustained closure sits at
f36-f53), face MAD span mean 19.38, full-frame drift 0.51.
idle-c: round-2 gen1 (identity-lock register) span f168-f224 — no
blink-flagged frames, face MAD span mean 16.89 / max 17.64, drift 0.10
(lid tops at 1.23x median: mildly wide, flagged in the report).

Construction mirrors build_calm.py (trim -> ping-pong -> 0.85x slow).
Alignment (build_all.py's scale K + overlay on a blur-padded
self-frame) was fitted per raw by grid search on the span head vs
the real-photo poster (clipfamily-audit, this lane), then A/B-graded
on the built clips — it helps gen2 and hurts gen1, so it is applied
per-clip on the evidence:
  idle-b ALIGNED   K=0.98 OX=8 OY=0: built face MAD 17.28 (vs 19.24
                   unaligned) — alignment kept.
  idle-c UNALIGNED: built face MAD 16.87 / max 17.59 and the only
                   family build whose lid series is flat (G5 PASS);
                   the fitted composite degraded its face box to
                   22.44 — alignment rejected for this clip.
(For scale: the shipped idle.mp4's own head reads fullMAD 5.12;
idle-b aligned head 6.00, idle-c unaligned head 6.97.)
"""
import subprocess

JOBS = [
    # (raw, start, end_excl, K or None, OX, OY, out)
    ("clipfamily-audit/gens/gen2.mp4", 128, 185, 0.98, 8, 0,
     "assets/video/hero-clips/idle-b.mp4"),
    ("clipfamily-audit/gens/gen1.mp4", 168, 225, None, 0, 0,
     "assets/video/hero-clips/idle-c.mp4"),
]
RATE = 0.85
for raw, s, e, k, ox, oy, out in JOBS:
    fc = (f"[0:v]trim=start_frame={s}:end_frame={e},setpts=PTS-STARTPTS[fwd];"
          "[fwd]split[a][b];[b]reverse[rb];[a][rb]concat=n=2:v=1:a=0[pp];"
          f"[pp]setpts=PTS/{RATE},fps=24[slow];")
    if k is None:
        fc += "[slow]null[vout]"
        desc = "unaligned"
    else:
        sw = round(1248 * k / 2) * 2
        sh = round(704 * k / 2) * 2
        fc += ("[slow]split[p1][p2];"
               "[p1]scale=1248:704,gblur=sigma=45[bg];"
               f"[p2]scale={sw}:{sh}[fg];"
               f"[bg][fg]overlay={ox}:{oy}[vout]")
        desc = f"K={k} OX={ox} OY={oy}"
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", raw, "-filter_complex", fc,
                    "-map", "[vout]", "-c:v", "libx264", "-crf", "20",
                    "-preset", "medium", "-pix_fmt", "yuv420p",
                    "-movflags", "+faststart", "-an", out], check=True)
    dur = subprocess.run(["ffprobe", "-v", "error", "-show_entries",
                          "format=duration", "-of", "csv=p=0", out],
                         capture_output=True, text=True).stdout.strip()
    print(f"built {out} dur={float(dur):.2f}s span=f{s}-f{e - 1} {desc} rate={RATE}x")
