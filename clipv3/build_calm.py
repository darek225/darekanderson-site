#!/usr/bin/env python3
"""Build the HERO-CALM resting idle: the longest single clean
continuous span of the real-base idle raw, ping-ponged, slowed to
0.85x. See HERO_CALM_REPORT.md for the frame analysis.

Raw: assets/video/clips-real/media-generation-idle-real2-*.mp4
(1248x704, 24fps, 240 frames). Frame verdicts from stills + MAD:
  f0-f23    gentle sway, eyes open (the old poster's family)
  f24-f100  eyes-closed chin-dip and recovery (the drowsy failure)
  f100-f116 near-neutral plateau, eyes open
  f117-f136 a ~0.8s slow blink, eyes closed (drowsy read)
  f137-f196 eyes open, head level, gentle settle (pose distance
            f140<->f196 = 2.60 MAD full-frame; frame steps <=0.37)
  f197-f239 gaze drifts off and settles away from neutral
Span f140-f196 (57 frames) is the longest span that is eyes-open,
head-level and near-neutral throughout. Ping-pong makes both loop
joins frame-identical; the turn sits at f196, in the raw's stillest
stretch (frame-step MAD ~0.17-0.29). 0.85x stretches the loop to
~5.6s and slows the residual sway to breathing pace."""
import subprocess

RAW = ("/home/hatch/workspace/darekanderson-site/assets/video/"
       "clips-real/media-generation-idle-real2-0-de549771-2ca6-4c88-8999-eb65b534c309.mp4")
OUT = "assets/video/hero-clips/idle.mp4"
S, E = 140, 197  # end exclusive
RATE = 0.85

fc = (f"[0:v]trim=start_frame={S}:end_frame={E},setpts=PTS-STARTPTS[fwd];"
      "[fwd]split[a][b];[b]reverse[rb];[a][rb]concat=n=2:v=1:a=0[pp];"
      f"[pp]setpts=PTS/{RATE},fps=24[vout]")
subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", RAW, "-filter_complex", fc,
                "-map", "[vout]", "-c:v", "libx264", "-crf", "20",
                "-preset", "medium", "-pix_fmt", "yuv420p",
                "-movflags", "+faststart", "-an", OUT], check=True)
dur = subprocess.run(["ffprobe", "-v", "error", "-show_entries",
                      "format=duration", "-of", "csv=p=0", OUT],
                     capture_output=True, text=True).stdout.strip()
print(f"built {OUT} dur={float(dur):.2f}s span=f{S}-f{E-1} rate={RATE}x")
