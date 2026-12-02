#!/usr/bin/env python3
"""Posture audit v2 for assets/photos/android-base-real.webp (2048x1152).

Method note: v1 tried to find the head from the subject cutout's alpha
(mask-width minima + shoulder-top edges). It failed — the cutout's
feathered alpha makes the "head box" meaningless (it reported the head
378px off-centre on a visibly centred portrait). v2 therefore uses
visually-grounded landmarks on the photograph itself (located with
the visual grounding tool, normalised 0-1000, converted to px with
the 2048x1152 aspect), cross-checked against mask/structure-tensor
quantities that ARE reliable (subject bbox, shoulder-band edge angle).
Landmark precision is ~±10 normalised units; angles are reported with
that in mind.
"""
import numpy as np
from PIL import Image
from scipy import ndimage

ROOT = "/home/hatch/workspace/darekanderson-site-wt/stilllife"
IW, IH = 2048, 1152

# visually grounded landmarks (normalised 0-1000)
LM = {
    "eye_right": (470, 354), "eye_left": (534, 364),
    "chin": (498, 549), "head_top": (504, 107),
    "nose": (501, 427),
    "shoulder_right": (307, 660), "shoulder_left": (678, 678),
}
def px(p):
    return (p[0] / 1000 * IW, p[1] / 1000 * IH)

er, el = px(LM["eye_right"]), px(LM["eye_left"])
sr, sl = px(LM["shoulder_right"]), px(LM["shoulder_left"])
top, chin, nose = px(LM["head_top"]), px(LM["chin"]), px(LM["nose"])

eye_roll = np.degrees(np.arctan2(el[1] - er[1], el[0] - er[0]))
sh_roll = np.degrees(np.arctan2(sl[1] - sr[1], sl[0] - sr[0]))
print(f"eye line: ({er[0]:.0f},{er[1]:.0f}) -> ({el[0]:.0f},{el[1]:.0f}), slope {eye_roll:+.2f} deg (noisy, ±few deg)")
print(f"shoulder-tip line: ({sr[0]:.0f},{sr[1]:.0f}) -> ({sl[0]:.0f},{sl[1]:.0f}), slope {sh_roll:+.2f} deg (down toward image-right)")

eye_mid = ((er[0] + el[0]) / 2, (er[1] + el[1]) / 2)
sh_mid = ((sr[0] + sl[0]) / 2, (sr[1] + sl[1]) / 2)
print(f"head centre x={eye_mid[0]:.0f} vs shoulder centre x={sh_mid[0]:.0f} (offset {eye_mid[0]-sh_mid[0]:+.0f}px — centred)")

above = eye_mid[1] - top[1]
below = chin[1] - eye_mid[1]
print(f"pitch: top->eyes {above:.0f}px, eyes->chin {below:.0f}px; eyes sit {above/(above+below)*100:.0f}% down the head "
      f"(level portrait ~50%); eyes->nose {nose[1]-eye_mid[1]:.0f}px, nose->chin {chin[1]-nose[1]:.0f}px")

# reliable mask quantities: subject bbox + shoulder-band structure tensor
subj = Image.open(f"{ROOT}/assets/photos/android-subject.webp")
alpha = np.asarray(subj.split()[-1], dtype=np.float32) / 255.0
mask = alpha > 0.5
ys, xs = np.nonzero(mask)
print(f"subject bbox: x {xs.min()/IW:.3f}..{xs.max()/IW:.3f}, y {ys.min()/IH:.3f}..{ys.max()/IH:.3f} of frame; "
      f"head-top margin {ys.min()/IH*100:.1f}%")
photo = Image.open(f"{ROOT}/assets/photos/android-base-real.webp").convert("L")
gray = np.asarray(photo, dtype=np.float32)
band = gray[int(0.55 * IH):, :]
gx = ndimage.sobel(band, axis=1); gy = ndimage.sobel(band, axis=0)
mag = np.hypot(gx, gy)
theta = np.degrees(np.arctan2(gy, gx))
edge = (theta - 90 + 90) % 180 - 90
w = mag * (np.abs(np.sin(np.radians(theta))) > 0.94)
a = np.radians(2 * edge)
m = np.degrees(0.5 * np.arctan2((w * np.sin(a)).sum(), (w * np.cos(a)).sum()))
print(f"structure-tensor near-horizontal edge angle (lower frame): {m:+.2f} deg (collar/neckline dominated, ~level)")
print("VERDICT INPUTS: shoulders slope ~+1.6 deg at the tips, collar ~level; "
      "the downward read is head pitch + downward gaze in the source photo, not the framing.")
