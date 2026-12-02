#!/usr/bin/env python3
"""Build the six hero-regen clips: segment splice -> ping-pong ->
framing alignment (scale K, overlay OX,OY on blur-padded self-frame).
Specs were chosen from frame strips (see HERO_REGEN_REPORT.md)."""
import subprocess, os

RAW = {
    "look-right": "gen-raw/media-generation-look-right-real-0-ce229aff-a72f-4700-a999-f647474c8803.mp4",
    "poke-left": "gen-raw/media-generation-poke-left-real-0-fdd1d40e-b52c-46ae-8cb5-6062ac5d5c53.mp4",
    "poke-right": "gen-raw/media-generation-poke-right-real-0-3521f63b-01fe-45ed-8aea-8b62ce3b74e9.mp4",
    "poke-nose": "gen-raw/media-generation-poke-nose-real-0-18514646-9005-4138-90ea-90dbf2f746cd.mp4",
    "poke-top": "gen-raw/media-generation-poke-top-real-0-9b3341e2-7708-4a57-aa58-76249a7fbe20.mp4",
    "look-down": "gen-raw/media-generation-look-down-real-0-a4432144-0b5e-4f19-af41-224319896692.mp4",
}
# name -> (segments [(start,end_exclusive)], K, OX, OY, out file)
SPECS = {
    "look-right": ([(0, 21)], 0.96, 8, 0, "look-right-pp.mp4"),
    "poke-left": ([(0, 13), (18, 29)], 0.96, 8, 0, "poke-left.mp4"),
    "poke-right": ([(0, 4), (11, 29)], 0.96, 8, 0, "poke-right.mp4"),
    "poke-nose": ([(0, 21)], 0.96, 8, 0, "poke-nose.mp4"),
    "poke-top": ([(0, 37)], 0.96, 8, 0, "poke-top.mp4"),
    "look-down": ([(0, 37)], 0.95, 16, 0, "look-down.mp4"),
}
os.makedirs("gen-built", exist_ok=True)
for name, (segs, k, ox, oy, out) in SPECS.items():
    sw = round(1248 * k / 2) * 2
    sh = round(704 * k / 2) * 2
    parts = []
    labels = []
    for i, (s, e) in enumerate(segs):
        parts.append(f"[0:v]trim=start_frame={s}:end_frame={e},setpts=PTS-STARTPTS[seg{i}]")
        labels.append(f"[seg{i}]")
    fc = ";".join(parts) + ";"
    if len(segs) > 1:
        fc += "".join(labels) + f"concat=n={len(segs)}:v=1:a=0[fwd];"
    else:
        fc += "[seg0]null[fwd];"
    fc += ("[fwd]split[a][b];[b]reverse[rb];[a][rb]concat=n=2:v=1:a=0[pp];"
           "[pp]split[p1][p2];"
           "[p1]scale=1248:704,gblur=sigma=45[bg];"
           f"[p2]scale={sw}:{sh}[fg];"
           f"[bg][fg]overlay={ox}:{oy}[vout]")
    outpath = f"gen-built/{out}"
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", RAW[name], "-filter_complex", fc,
                    "-map", "[vout]", "-r", "24", "-c:v", "libx264", "-crf", "20",
                    "-preset", "medium", "-pix_fmt", "yuv420p", "-movflags", "+faststart",
                    "-an", outpath], check=True)
    dur = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                          "-of", "csv=p=0", outpath], capture_output=True, text=True).stdout.strip()
    print(f"built {out} dur={float(dur):.2f}s scale={sw}x{sh} at {ox},{oy}")
