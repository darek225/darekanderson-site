#!/usr/bin/env python3
"""Search Aqua contrast scoring: for each text element rect in
contrast-rects.json, take the worst-case (brightest) backdrop luminance
from the rendered screenshot — p99 over the full rect, p95 over the
vertical centre strip for gel buttons/orbs whose specular band sits at
the top — and compute the WCAG ratio against the element's computed
text colour."""
import json, sys
from PIL import Image

def lum(r, g, b):
    def f(c):
        c /= 255.0
        return c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b)

def parse_rgb(s):
    nums = s.replace("rgba(", "").replace("rgb(", "").rstrip(")").split(",")
    return tuple(int(float(x)) for x in nums[:3])

def pct_lum(img, rect, pct, strip=False, text_rgb=None):
    x, y, w, h = rect["x"], rect["y"], rect["width"], rect["height"]
    if strip:
        y += h * 0.36; h *= 0.28
    box = (max(0, int(x)), max(0, int(y)), min(img.width, int(x + w)), min(img.height, int(y + h)))
    if box[2] <= box[0] or box[3] <= box[1]:
        return None
    crop = img.crop(box).convert("RGB")
    px = list(crop.getdata())
    if text_rgb is not None:
        # Exclude glyph pixels (within colour distance of the text colour):
        # for light text the brightest pixels in the rect ARE the glyphs,
        # and scoring against them yields a meaningless 1.00.
        px = [p for p in px if sum(abs(a - b) for a, b in zip(p, text_rgb)) > 72]
        if not px:
            return None
    lums = sorted(lum(*p) for p in px[::3])
    return lums[min(len(lums) - 1, int(pct * len(lums)))]

def cr(l1, l2):
    hi, lo = max(l1, l2), min(l1, l2)
    return (hi + 0.05) / (lo + 0.05)

def lum_adjacent(img, rect, text_rgbs):
    """Worst-case (brightest) backdrop luminance in the text's own band.
    Text-influenced pixels (colour distance <= 200 of a text colour —
    glyphs plus their anti-aliased edges) are dilated by 2px and
    excluded; the remaining pixels inside the glyph rows' vertical
    band are the background the text actually sits on. p95 of those
    is the worst case."""
    x, y, w, h = (int(rect["x"]), int(rect["y"]), int(rect["width"]), int(rect["height"]))
    box = (max(0, x), max(0, y), min(img.width, x + w), min(img.height, y + h))
    if box[2] <= box[0] or box[3] <= box[1]:
        return None
    crop = img.crop(box).convert("RGB")
    W, H = crop.size
    px = crop.load()
    def near(p, lim):
        return any(sum(abs(a - b) for a, b in zip(p, t)) <= lim for t in text_rgbs)
    # Band rows: the real glyph box (Range rect from the probe) when
    # present — colour detection alone can't tell glyphs from the
    # gel's own specular sheen. Fallback: glyph-core rows.
    tr = rect.get("textRect")
    if tr:
        band_top = max(0, int(tr["y"] - rect["y"]))
        band_bot = min(H - 1, int(tr["y"] - rect["y"] + tr["height"]) - 1)
    else:
        rows = [j for j in range(H) for i in range(W) if near(px[i, j], 90)]
        if not rows:
            return None
        band_top, band_bot = min(rows), max(rows)
    cand = []
    for j in range(band_top, band_bot + 1):
        for i in range(W):
            near_text = any(
                0 <= i + di < W and 0 <= j + dj < H and near(px[i + di, j + dj], 200)
                for di in (-2, -1, 0, 1, 2) for dj in (-2, -1, 0, 1, 2))
            if not near_text:
                cand.append(lum(*px[i, j]))
    if not cand:
        return None
    cand.sort()
    return cand[min(len(cand) - 1, int(0.95 * len(cand)))]

def score(data, img, label):
    rows = []
    adjacent_keys = {"btn", "kind"}
    for key, info in data.items():
        if not info or not info.get("rect") or not info["rect"]["width"] or not info["rect"]["height"]:
            continue  # element belongs to another state; scored there
        if key == "marquee":
            mrect = dict(info["rect"]); mrect["textRect"] = info.get("textRect")
            bg = lum_adjacent(img, mrect, [parse_rgb(info["color"]), parse_rgb(info["bColor"])])
            for lab, col in (("marquee text", info["color"]), ("marquee <b>", info["bColor"])):
                if col:
                    rows.append((lab, col, cr(lum(*parse_rgb(col)), bg)))
            continue
        if key in adjacent_keys:
            arect = dict(info["rect"]); arect["textRect"] = info.get("textRect")
            bg = lum_adjacent(img, arect, [parse_rgb(info["color"])])
        else:
            bg = pct_lum(img, info["rect"], 0.99, text_rgb=parse_rgb(info["color"]))
        if bg is None:
            continue  # outside this state's screenshot; scored in its own state
        rows.append((key + f" ({info['fontSize']}/{info['fontWeight']})", info["color"], cr(lum(*parse_rgb(info["color"])), bg)))
    worst = 99.0
    for name, col, ratio in rows:
        flag = "OK " if ratio >= 4.5 else ("LARGE-OK" if ratio >= 3.0 else "FAIL")
        if ratio < worst and ratio > 0: worst = ratio
        print(f"[{label}] {flag:8s} {name:28s} text={col:22s} CR={ratio:.2f}")
    return worst

def main():
    base = sys.path[0]
    data = json.load(open(f"{base}/search-aqua-captures/contrast-rects.json"))
    img = Image.open(f"{base}/search-aqua-captures/contrast-shot.png")
    worst = score(data, img, "results")
    for tag in ("proj", "empty"):
        try:
            dx = json.load(open(f"{base}/search-aqua-captures/contrast-rects-{tag}.json"))
            ix = Image.open(f"{base}/search-aqua-captures/contrast-shot-{tag}.png")
            worst = min(worst, score(dx, ix, tag))
        except FileNotFoundError:
            print(f"[{tag}] probe files not found, skipped")
    print(f"\nworst CR: {worst:.2f}")

if __name__ == "__main__":
    main()
