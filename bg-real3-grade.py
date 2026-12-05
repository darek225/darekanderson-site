#!/usr/bin/env python3
"""BG REAL3 grading: compare a capture against the reference image.
Usage: bg-real3-grade.py <capture.png> [reference.png]
Metrics: vertical luminance profile, band extent/peak, band-vs-field
ratio, near-white fraction in band (beam crossings), edge energy in
band, field cleanliness (blob/speck counts outside the band)."""
import sys, json
import numpy as np
from PIL import Image, ImageFilter

def load(p, size=None):
    im = Image.open(p).convert("RGB")
    if size: im = im.resize(size, Image.LANCZOS)
    return np.asarray(im).astype(np.float64)

def analyse(a, label):
    h, w, _ = a.shape
    lum = 0.2126*a[...,0] + 0.7152*a[...,1] + 0.0722*a[...,2]
    rowmean = lum.mean(axis=1)
    rowmax = lum.max(axis=1)
    # field reference: mean of top 15% rows
    field_top = rowmean[:int(0.15*h)].mean()
    # band = contiguous rows around the argmax of rowmean where rowmean > field_top*1.6
    thr = field_top*1.6
    above = rowmean > thr
    peak_i = int(np.argmax(rowmean))
    lo = peak_i
    while lo > 0 and above[lo-1]: lo -= 1
    hi = peak_i
    while hi < h-1 and above[hi+1]: hi += 1
    band = a[lo:hi+1]
    bandlum = lum[lo:hi+1]
    # near-white: all channels high, low chroma spread
    mn = band.min(axis=2); mx = band.max(axis=2)
    white = (mn >= 200) & ((mx-mn) <= 30)
    # edge energy: mean absolute vertical gradient inside band
    gy = np.abs(np.diff(bandlum, axis=0))
    # cleanliness in the far field only (top 25% / bottom 20% of the
    # frame, far from any band glow): specks = high-pass outliers
    blur = np.asarray(Image.fromarray(a.astype(np.uint8)).filter(ImageFilter.GaussianBlur(6))).astype(np.float64)
    blurl = 0.2126*blur[...,0] + 0.7152*blur[...,1] + 0.0722*blur[...,2]
    resid = lum - blurl
    mask = np.zeros((h, w), bool)
    mask[:int(0.25*h), :] = True; mask[int(0.80*h):, :] = True
    hot = (resid > 16) & mask
    cells = hot[::8, ::8]
    out = {
        "label": label, "size": [w, h],
        "field_top_mean": round(float(field_top), 1),
        "profile_samples": {f"{f:.2f}": round(float(rowmean[int(f*(h-1))]), 1)
                            for f in [0.02,0.1,0.2,0.3,0.7,0.8,0.9,0.98]},
        "band_lo": round(lo/h, 3), "band_hi": round(hi/h, 3),
        "band_centroid": round(float((np.arange(lo, hi+1)*rowmean[lo:hi+1]).sum()/rowmean[lo:hi+1].sum()/h), 3),
        "band_peak_rowmean": round(float(rowmean[peak_i]), 1),
        "band_peak_row": round(peak_i/h, 3),
        "band_max_pixel": round(float(rowmax[lo:hi+1].max()), 1),
        "band_vs_field": round(float(rowmean[peak_i]/max(field_top, 1e-6)), 2),
        "white_frac_in_band": round(float(white.mean()), 4),
        "edge_grad_mean": round(float(gy.mean()), 2),
        "field_hot_cells": int(cells.sum()),
        "field_hot_px": int(hot.sum()),
    }
    return out

if __name__ == "__main__":
    cap = sys.argv[1]
    ref = sys.argv[2] if len(sys.argv) > 2 else "bg-real3-reference.png"
    rim = Image.open(ref)
    cim = Image.open(cap)
    size = cim.size
    r = analyse(load(ref, size), "reference(resized)")
    c = analyse(load(cap), "capture")
    print(json.dumps({"reference": r, "capture": c}, indent=1))
