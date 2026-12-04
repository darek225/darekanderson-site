#!/usr/bin/env python3
"""HERO-STRAIGHT lineage instrument.

For every candidate clip: extract frame 0 and the last frame and
measure face MAD + full-frame MAD against TWO references in
1248x704 space:
  STRAIGHT = assets/photos/android-darek-straight.jpg (the wide2
             poster still, Darek's chosen base)
  PHOTO    = assets/photos/android-base-real.webp (the real photo)
Descent shows as an order-of-magnitude gap between the two.
Face boxes are per-reference (the two bases frame the face
differently): photo (0.44,0.28,0.575,0.52) per the calibrated
grader; straight fitted to the wide frame and validated below by
the straight-vs-wide2neutral self-check.
"""
import subprocess, sys, os
import numpy as np
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W, H = 1248, 704

def load_img(path):
    return np.asarray(Image.open(path).convert("RGB").resize((W, H), Image.LANCZOS), dtype=np.float32)

def frames_of(path):
    """Head + tail frames only (full-clip loads OOM this VM)."""
    import tempfile
    cnt = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0",
                          "-count_frames", "-show_entries", "stream=nb_read_frames",
                          "-of", "csv=p=0", path], capture_output=True, text=True)
    try:
        n = int(cnt.stdout.strip())
    except ValueError:
        n = 0
    with tempfile.TemporaryDirectory() as td:
        subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-vf",
                        f"select='eq(n\\,0)+eq(n\\,{max(n - 1, 0)})',scale={W}:{H}",
                        "-vsync", "0", os.path.join(td, "f%02d.png")],
                       capture_output=True)
        frames = []
        for fn in sorted(os.listdir(td)):
            frames.append(np.asarray(Image.open(os.path.join(td, fn)).convert("RGB"), dtype=np.float32))
    class FR(list):
        pass
    out = FR(frames)
    out.n = n
    return out

def crop(img, box):
    h, w = img.shape[:2]
    return img[int(box[1] * h):int(box[3] * h), int(box[0] * w):int(box[2] * w)]

def gray(f):
    return f @ np.array([0.299, 0.587, 0.114], dtype=np.float32)

def small(f):
    return np.asarray(Image.fromarray(np.clip(gray(f), 0, 255).astype(np.uint8)).resize((156, 88), Image.LANCZOS), dtype=np.float32)

REFS = {
    "STRAIGHT": (load_img(os.path.join(ROOT, "assets/photos/android-darek-straight.jpg")), (0.425, 0.09, 0.565, 0.45)),
    "WIDE2N":   (load_img(os.path.join(ROOT, "assets/photos/android-neutral-wide2.jpg")), (0.425, 0.09, 0.565, 0.45)),
    "POSTER":   (load_img(os.path.join(ROOT, "assets/photos/android-darek-straight-poster.webp")), (0.425, 0.09, 0.565, 0.45)),
    "PHOTO":    (load_img(os.path.join(ROOT, "assets/photos/android-base-real.webp")), (0.44, 0.28, 0.575, 0.52)),
}
for name, (img, box) in REFS.items():
    REFS[name] = (img, box, crop(img, box), small(img))

def face_mad(f, ref):
    img, box, face, _ = REFS[ref]
    return float(np.abs(crop(f, box) - face).mean())

def full_mad(f, ref):
    return float(np.abs(small(f) - REFS[ref][3]).mean())

def report(path):
    fr = frames_of(path)
    if len(fr) == 0:
        print(f"{path}: NO FRAMES"); return
    f0, fl = fr[0], fr[-1]
    rel = os.path.relpath(path, ROOT)
    print(f"{rel:70s} n={fr.n:4d} | vsPOSTER head={face_mad(f0,'POSTER'):6.2f}/{full_mad(f0,'POSTER'):5.2f} "
          f"tail={face_mad(fl,'POSTER'):6.2f}/{full_mad(fl,'POSTER'):5.2f} | vsWIDE2N head={face_mad(f0,'WIDE2N'):6.2f} tail={face_mad(fl,'WIDE2N'):6.2f} | vsPHOTO head={face_mad(f0,'PHOTO'):6.2f} tail={face_mad(fl,'PHOTO'):6.2f}")

if __name__ == "__main__":
    # self-checks: still vs still
    s = REFS["STRAIGHT"][0]
    print(f"SELF straight-vs-wide2neutral face={face_mad(s,'WIDE2N'):.2f} full={full_mad(s,'WIDE2N'):.2f}")
    print(f"SELF straight-vs-photo        face={face_mad(s,'PHOTO'):.2f} full={full_mad(s,'PHOTO'):.2f}")
    print(f"SELF photo-vs-straight        face={face_mad(REFS['PHOTO'][0],'STRAIGHT'):.2f} full={full_mad(REFS['PHOTO'][0],'STRAIGHT'):.2f}")
    for p in sys.argv[1:]:
        report(p if os.path.isabs(p) else os.path.join(ROOT, p))
