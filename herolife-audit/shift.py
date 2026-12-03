import sys
import numpy as np
from PIL import Image

# Face box as before, plus an inner-face box (features only, no
# hair/backdrop edge) for a second read.
BOXES = {"face": (608, 90, 992, 450), "inner-face": (680, 300, 920, 560)}

def gray(p, box):
    x0, y0, x1, y1 = box
    im = Image.open(p).convert("L").crop((x0, y0, x1, y1))
    return np.asarray(im, dtype=np.float64)

def phase_shift(a, b):
    """Subpixel (dy, dx) of b relative to a via phase correlation."""
    A = np.fft.rfft2(a - a.mean())
    B = np.fft.rfft2(b - b.mean())
    R = A * np.conj(B)
    R /= (np.abs(R) + 1e-9)
    c = np.fft.irfft2(R, s=a.shape)
    y, x = np.unravel_index(np.argmax(c), c.shape)
    # wrap to signed
    if y > a.shape[0] // 2: y -= a.shape[0]
    if x > a.shape[1] // 2: x -= a.shape[1]
    # parabolic subpixel refinement on the correlation peak
    def sub(c, y, x, axis):
        ym, y0, yp = c[y - 1, x], c[y, x], c[(y + 1) % c.shape[0], x]
        if axis == 1:
            ym, y0, yp = c[y, x - 1], c[y, x], c[y, (x + 1) % c.shape[1]]
        d = ym - 2 * y0 + yp
        return 0.5 * (ym - yp) / d if d != 0 else 0.0
    dy = y + sub(c, y % a.shape[0], x % a.shape[1], 0)
    dx = x + sub(c, y % a.shape[0], x % a.shape[1], 1)
    return dy, dx

def mad(a, b):
    return float(np.mean(np.abs(a - b)))

pairs = [
    ("BEFORE trough->peak", sys.argv[1], sys.argv[2]),
    ("BEFORE trough->trough2 (control)", sys.argv[1], sys.argv[3]),
    ("AFTER trough->peak", sys.argv[4], sys.argv[5]),
    ("AFTER trough->trough2 (control)", sys.argv[4], sys.argv[6]),
]
for label, pa, pb in pairs:
    out = [label]
    for name, box in BOXES.items():
        a, b = gray(pa, box), gray(pb, box)
        dy, dx = phase_shift(a, b)
        out.append(f"{name}: shift dy={dy:+.2f}px dx={dx:+.2f}px, MAD {mad(a, b):.2f}")
    print(" | ".join(out))
