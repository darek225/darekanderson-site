#!/usr/bin/env python3
"""Split assets/photos/android-base-real.webp into a background plate +
subject cutout, and measure still<->clip boundary MAD for the variants
the still-life lane cares about.

Method (the backdrop is a smooth studio gradient, so no ML matting is
needed or wanted near the face):
  1. Fit a per-channel 2D quadratic surface to the backdrop, robustly
     (fit -> drop high-residual pixels -> refit, 3 rounds, seeded from
     the image border frame).
  2. Subject mask = pixels whose max-channel residual vs the model is
     large; cleaned (fill holes, largest component, small opening),
     eroded 2px, feathered with a 1.2px gaussian.
  3. Background plate = the fitted model inside the subject region,
     the photograph outside it.
  4. Subject cutout = photograph RGB x mask alpha (RGBA webp).

Measurements (lanes' metric: 156x88 grayscale MAD, cf. clipv3/mad.py):
  recomposite vs the photograph itself (must be ~0), and head-frame
  MAD of the new-base clips vs four still variants: original,
  recomposited, recomposited at max life offset, recomposited
  rotated -1.6deg (the roll-leveling candidate).
"""
import subprocess, sys, os
import numpy as np
from PIL import Image
from scipy import ndimage

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
SRC = os.path.join(ROOT, "assets/photos/android-base-real.webp")
OUT_SUBJ = os.path.join(ROOT, "assets/photos/android-subject.webp")
OUT_BG = os.path.join(ROOT, "assets/photos/android-backdrop.webp")
W, H = 156, 88

im = Image.open(SRC).convert("RGB")
IW, IH = im.size
I = np.asarray(im, dtype=np.float32)

# ---------- 1. robust quadratic backdrop fit (at half res) ----------
small = np.asarray(im.resize((IW // 2, IH // 2), Image.BILINEAR), dtype=np.float32)
sh, sw = small.shape[:2]
yy, xx = np.mgrid[0:sh, 0:sw].astype(np.float32)
xn, yn = xx / sw * 2 - 1, yy / sh * 2 - 1
feats = np.stack([np.ones_like(xn), xn, yn, xn * xn, xn * yn, yn * yn], -1).reshape(-1, 6)
pix = small.reshape(-1, 3)
border = np.zeros((sh, sw), bool)
border[: int(sh * .10), :] = border[-int(sh * .10):, :] = True
border[:, : int(sw * .07)] = border[:, -int(sw * .07):] = True
keep = border.reshape(-1).copy()
coef = None
for _ in range(4):
    coef, *_ = np.linalg.lstsq(feats[keep], pix[keep], rcond=None)
    model = feats @ coef
    resid = np.abs(pix - model).max(1)
    keep = resid < 9.0
model_s = (feats @ coef).reshape(sh, sw, 3)
resid_s = np.abs(small - model_s).max(2)

# ---------- 2. subject mask ----------
mask = resid_s > 16.0
mask = ndimage.binary_closing(mask, iterations=2)
mask = ndimage.binary_fill_holes(mask)
lab, n = ndimage.label(mask)
if n > 1:
    sizes = ndimage.sum(mask, lab, range(1, n + 1))
    mask = lab == (1 + int(np.argmax(sizes)))
mask = ndimage.binary_opening(mask, iterations=1)
mask_full = np.asarray(Image.fromarray((mask * 255).astype(np.uint8)).resize((IW, IH), Image.BILINEAR), dtype=np.float32) / 255.0
mask_full = (mask_full > 0.5).astype(np.float32)
mask_er = ndimage.binary_erosion(mask_full > 0.5, iterations=2)
alpha = ndimage.gaussian_filter(mask_er.astype(np.float32), 1.2)
alpha = np.clip(alpha / max(alpha.max(), 1e-6), 0, 1)
# restore solid interior: alpha must be 1 well inside the subject
core = ndimage.binary_erosion(mask_full > 0.5, iterations=5)
alpha[core] = 1.0

# ---------- 3. background plate ----------
yyF, xxF = np.mgrid[0:IH, 0:IW].astype(np.float32)
xnF, ynF = xxF / IW * 2 - 1, yyF / IH * 2 - 1
featsF = np.stack([np.ones_like(xnF), xnF, ynF, xnF * xnF, xnF * ynF, ynF * ynF], -1).reshape(-1, 6)
B = (featsF @ coef).reshape(IH, IW, 3)
mfill = ndimage.gaussian_filter((mask_full > 0.5).astype(np.float32), 3.0)
corefill = ndimage.binary_erosion(mask_full > 0.5, iterations=8)
mfill[corefill] = 1.0
mfill = np.clip(mfill, 0, 1)[..., None]
plate = I * (1 - mfill) + B * mfill

# ---------- save assets ----------
Image.fromarray(np.clip(plate, 0, 255).astype(np.uint8)).save(OUT_BG, "WEBP", quality=92)
rgba = np.dstack([np.clip(I, 0, 255).astype(np.uint8), (alpha * 255).astype(np.uint8)])
Image.fromarray(rgba, "RGBA").save(OUT_SUBJ, "WEBP", quality=92)
print("saved", OUT_BG, os.path.getsize(OUT_BG), "bytes")
print("saved", OUT_SUBJ, os.path.getsize(OUT_SUBJ), "bytes")

# ---------- 4. measurements ----------
def gray156(arr_img):
    return np.asarray(arr_img.convert("L").resize((W, H)), dtype=np.float32)

orig156 = gray156(im)
comp = plate * (1 - alpha[..., None]) + I * alpha[..., None]
comp_img = Image.fromarray(np.clip(comp, 0, 255).astype(np.uint8))
print("recomposite vs photo, 156x88 MAD:", round(float(np.mean(np.abs(gray156(comp_img) - orig156))), 3))
face = (slice(int(.08 * IH), int(.62 * IH)), slice(int(.34 * IW), int(.66 * IW)))
fc = np.asarray(comp_img.convert("L"))[face].astype(np.float32)
fo = np.asarray(im.convert("L"))[face].astype(np.float32)
print("recomposite vs photo, face-crop MAD:", round(float(np.mean(np.abs(fc - fo))), 3))
ring = ndimage.binary_dilation(mask_full > 0.5, iterations=6) & ~(mask_full > 0.5)
print("plate ring (6px outside mask) MAD vs photo:", round(float(np.mean(np.abs(plate[ring] - I[ring]))), 3))

def shifted(img, dx, dy, scale=1.0, ox=0.5, oy=0.82):
    """subject layer moved by (dx,dy) display px at 1600px-wide hero +
    breathing scale about (ox,oy); background counter-moved -0.4x."""
    bg = Image.fromarray(np.clip(plate, 0, 255).astype(np.uint8)).transform(
        (IW, IH), Image.AFFINE, (1, 0, dx * 0.4 * IW / 1600, 0, 1, dy * 0.4 * IH / 900), resample=Image.BILINEAR)
    subj = Image.fromarray(rgba, "RGBA")
    nw, nh = int(IW * scale), int(IH * scale)
    subj_r = subj.resize((nw, nh), Image.BILINEAR)
    canvas = bg.convert("RGBA")
    px = int(ox * IW - ox * nw + dx * IW / 1600)
    py = int(oy * IH - oy * nh + dy * IH / 900)
    canvas.alpha_composite(subj_r, (px, py))
    return canvas.convert("RGB")

maxlife = shifted(comp_img, 3, 2)
rot = comp_img.rotate(1.6, resample=Image.BICUBIC, center=(IW / 2, IH / 2))
# PIL rotate(+angle) is counter-clockwise; the still's lines slope DOWN
# toward image-right by ~1.6deg, so leveling = counter-clockwise 1.6deg.
variants = {"original": im, "recomp": comp_img, "maxlife": maxlife, "rot-1.6": rot}
posts = {k: gray156(v) for k, v in variants.items()}

def frame0(clip):
    p = subprocess.run(["ffmpeg", "-v", "error", "-i", clip, "-frames:v", "1",
                        "-f", "rawvideo", "-pix_fmt", "gray", "-s", f"{W}x{H}", "-"], capture_output=True)
    a = np.frombuffer(p.stdout, dtype=np.uint8)
    return a.reshape(H, W).astype(np.float32) if a.size == W * H else None

clips = ["poke-left", "poke-right", "poke-nose", "poke-top", "look-down", "look-right-pp", "look-left-pp", "reach-poke"]
print("\nhead-frame MAD vs still variants (156x88 gray):")
print(f"{'clip':16s} " + " ".join(f"{k:>9s}" for k in variants))
for c in clips:
    f = frame0(os.path.join(ROOT, "assets/video/hero-clips", c + ".mp4"))
    if f is None:
        print(c, "NO FRAME"); continue
    print(f"{c:16s} " + " ".join(f"{float(np.mean(np.abs(f - posts[k]))):9.2f}" for k in variants))
