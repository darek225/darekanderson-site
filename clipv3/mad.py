#!/usr/bin/env python3
"""Boundary MAD at 156x88 gray vs a poster still — the HERO_FEEL/HERO_CUTS method.
Usage: mad.py <poster.jpg> <clip.mp4> [clip2.mp4 ...]
Prints head MAD (frame 0), tail MAD (last frame), peak MAD (max over frames
sampled every 6) per clip."""
import subprocess, sys, os
import numpy as np
from PIL import Image

W, H = 156, 88

def gray_arr(source, is_img=False):
    if is_img:
        im = Image.open(source).convert("L").resize((W, H))
        return np.asarray(im, dtype=np.float32)
    raise ValueError

def frame_at(clip, t):
    p = subprocess.run(
        ["ffmpeg", "-v", "error", "-ss", str(t), "-i", clip, "-frames:v", "1",
         "-f", "rawvideo", "-pix_fmt", "gray", "-s", f"{W}x{H}", "-"],
        capture_output=True)
    a = np.frombuffer(p.stdout, dtype=np.uint8)
    if a.size != W * H:
        return None
    return a.reshape(H, W).astype(np.float32)

def nframes_dur(clip):
    out = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration",
         "-of", "csv=p=0", clip], capture_output=True, text=True).stdout.strip()
    return float(out)

def main():
    poster = gray_arr(sys.argv[1], is_img=True)
    for clip in sys.argv[2:]:
        dur = nframes_dur(clip)
        head = frame_at(clip, 0)
        tail = frame_at(clip, max(0.0, dur - 0.05))
        def mad(a): return float(np.mean(np.abs(a - poster))) if a is not None else -1
        peak = 0.0
        t = 0.0
        while t < dur:
            f = frame_at(clip, t)
            if f is not None: peak = max(peak, mad(f))
            t += 0.25
        print(f"{os.path.basename(clip):22s} dur={dur:5.2f} head={mad(head):6.2f} tail={mad(tail):6.2f} peak={peak:6.2f}")

if __name__ == "__main__":
    main()
