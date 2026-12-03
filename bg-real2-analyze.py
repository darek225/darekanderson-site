#!/usr/bin/env python3
"""BG REAL2 measurements on final composite captures.

Usage: python3 bg-real2-analyze.py <label=image.png> [...]
All sizes normalised to a 720p-equivalent scale (factor 720/H).

DUST: local background = wide Gaussian blur; specks = connected
components of (lum - background) above a threshold; per-speck
equivalent diameter + peak excess.
GLOW: horizontal luminance deviation per height band on a heavily
blurred copy (the additive-glow signature is a localised bump the
vertical ramp cannot explain).
WISP: in the wave band (rows whose blurred luminance exceeds the
frame's backdrop trend), vertical-slice bright peaks: FWHM and
peak/shoulder contrast.
"""
import sys, json
import numpy as np
from PIL import Image
from scipy import ndimage

def lum(img):
    a = np.asarray(img.convert("RGB"), dtype=np.float64) / 255.0
    return 0.2126 * a[..., 0] + 0.7152 * a[..., 1] + 0.0722 * a[..., 2]

def dust(L, scale):
    bg = ndimage.gaussian_filter(L, sigma=9 * scale)
    excess = L - bg
    mask = excess > 0.045
    mask = ndimage.binary_opening(mask, structure=np.ones((2, 2)))
    lab, n = ndimage.label(mask)
    if n == 0:
        return {"count": 0}
    objs = ndimage.find_objects(lab)
    dias, peaks = [], []
    for i, sl in enumerate(objs, start=1):
        area = float((lab[sl] == i).sum())
        if area < 1.5:
            continue
        dias.append(2 * np.sqrt(area / np.pi) / scale)
        peaks.append(float(excess[sl][lab[sl] == i].max()))
    dias = np.array(dias); peaks = np.array(peaks)
    classes = {}
    for lo, hi in [(0, 2), (2, 4), (4, 7), (7, 12), (12, 20), (20, 1e9)]:
        classes[f"{lo}-{hi if hi < 1e8 else '+'}px"] = int(((dias >= lo) & (dias < hi)).sum())
    return {
        "count": int(len(dias)),
        "by_diameter_720p": classes,
        "diameter_p50": round(float(np.percentile(dias, 50)), 2) if len(dias) else None,
        "diameter_p90": round(float(np.percentile(dias, 90)), 2) if len(dias) else None,
        "peak_excess_p50": round(float(np.percentile(peaks, 50)), 3) if len(peaks) else None,
        "peak_excess_p90": round(float(np.percentile(peaks, 90)), 3) if len(peaks) else None,
    }

def glow(L, scale):
    B = ndimage.gaussian_filter(L, sigma=25 * scale)
    H, W = B.shape
    bands = {}
    for name, (y0, y1) in {"top (8-30%)": (0.08, 0.30), "mid (38-58%)": (0.38, 0.58), "low (70-92%)": (0.70, 0.92)}.items():
        strip = B[int(y0 * H):int(y1 * H), :]
        prof = strip.mean(axis=0)
        med = np.median(prof)
        if med < 0.02:
            bands[name] = {"row_median": round(float(med), 3), "max_dev_pct": None}
            continue
        dev = (prof - med) / med * 100
        bands[name] = {
            "row_median": round(float(med), 3),
            "max_dev_pct": round(float(np.abs(dev).max()), 1),
            "argmax_x_pct": round(float(np.argmax(np.abs(dev))) / W * 100, 1),
        }
    return bands

def wisp(L, scale):
    """Stringiness = the bright lines are a HIGH-FREQUENCY signal riding
    on the sheet body. Work on HP = L - blur(L): per column in the wave
    band, FWHM of HP peaks + HP peak amplitude relative to local body."""
    H, W = L.shape
    B = ndimage.gaussian_filter(L, sigma=3 * scale)
    HP = L - ndimage.gaussian_filter(L, sigma=5 * scale)
    rowmed = np.median(B, axis=1)
    band_rows = np.where(rowmed > np.percentile(rowmed, 55))[0]
    if len(band_rows) < 10:
        return {"note": "no band"}
    y0, y1 = int(band_rows.min()), int(band_rows.max())
    fwhms, amps = [], []
    rng = np.random.default_rng(7)
    cols = rng.choice(W, size=min(300, W), replace=False)
    for x in cols:
        col = HP[y0:y1 + 1, x]
        body = B[y0:y1 + 1, x]
        pk = col.max()
        if pk < 0.03:
            continue
        yi = int(col.argmax())
        half = pk / 2
        lo = yi
        while lo > 0 and col[lo] > half: lo -= 1
        hi = yi
        while hi < len(col) - 1 and col[hi] > half: hi += 1
        fwhms.append((hi - lo) / scale)
        amps.append(pk / max(1e-3, body[yi]))
    if not fwhms:
        return {"note": "no peaks"}
    bandHP = np.abs(HP[y0:y1 + 1, :])
    bandL = B[y0:y1 + 1, :]
    return {
        "band_y_pct": [round(y0 / H * 100, 1), round(y1 / H * 100, 1)],
        "peaks_measured": len(fwhms),
        "line_fwhm_p50_px720": round(float(np.percentile(fwhms, 50)), 2),
        "line_fwhm_p90_px720": round(float(np.percentile(fwhms, 90)), 2),
        "line_amp_over_body_p50": round(float(np.percentile(amps, 50)), 2),
        "hp_energy_frac": round(float(bandHP.mean() / max(1e-6, bandL.mean())), 3),
    }

out = {}
for arg in sys.argv[1:]:
    label, path = arg.split("=", 1)
    img = Image.open(path)
    L = lum(img)
    scale = img.height / 720.0
    out[label] = {
        "size": f"{img.width}x{img.height}",
        "dust": dust(L, scale),
        "glow": glow(L, scale),
        "wisp": wisp(L, scale),
    }
print(json.dumps(out, indent=1))
