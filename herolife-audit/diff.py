import sys
import numpy as np
from PIL import Image

# regions in a 1600x900 frame (photo maps 1:1, 16:9 cover):
# full hero, face box, chest box (from the posture audit geometry)
REGIONS = {
    "full": (0, 0, 1600, 900),
    "face": (608, 90, 992, 450),
    "chest": (560, 540, 1040, 765),
    "backdrop-left": (0, 100, 260, 800),
}

def load(p):
    return np.asarray(Image.open(p).convert("RGB"), dtype=np.float32)

def mad(a, b, box):
    x0, y0, x1, y1 = box
    return float(np.mean(np.abs(a[y0:y1, x0:x1] - b[y0:y1, x0:x1])))

a = load(sys.argv[1])
b = load(sys.argv[2])
for name, box in REGIONS.items():
    print(f"{name}: MAD {mad(a, b, box):.3f}")
