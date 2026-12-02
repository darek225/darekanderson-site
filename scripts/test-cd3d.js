#!/usr/bin/env node
/* CD 3D PURE-HELPER HARNESS (cd-3d pass).
   Extracts the /*PURE-BEGIN*\/ ... /*PURE-END*\/ block from
   assets/cd-rack-3d.js (layout/drop-zone/volume math that uses no
   THREE or DOM) and exercises it directly.
   Run: node scripts/test-cd3d.js */
"use strict";
const fs = require("fs");
const src = fs.readFileSync(require("path").join(__dirname, "..", "assets", "cd-rack-3d.js"), "utf8");
const m = src.match(/\/\*PURE-BEGIN\*\/([\s\S]*?)\/\*PURE-END\*\//);
if (!m) { console.log("FAIL: pure block not found"); process.exit(1); }
const CD3D_PURE = new Function(m[1] + "; return CD3D_PURE;")();

let pass = 0, fail = 0;
function eq(name, got, want) {
  const ok = JSON.stringify(got) === JSON.stringify(want);
  if (ok) { pass++; console.log("  PASS " + name); }
  else { fail++; console.log("  FAIL " + name + ": got " + JSON.stringify(got) + ", want " + JSON.stringify(want)); }
}
function near(name, got, want, eps) {
  const ok = Math.abs(got - want) <= (eps || 1e-9);
  if (ok) { pass++; console.log("  PASS " + name); }
  else { fail++; console.log("  FAIL " + name + ": got " + got + ", want ~" + want); }
}

const P = CD3D_PURE;

// crate slot layout: 6 discs, spacing 0.315, centered on -3.55
eq("slot 0 x", P.slotX(0, 6, 0.315, -3.55), -3.55 + (0 - 2.5) * 0.315);
eq("slot 5 x", P.slotX(5, 6, 0.315, -3.55), -3.55 + (5 - 2.5) * 0.315);
near("slots symmetric around crate center", (P.slotX(0, 6, 0.315, -3.55) + P.slotX(5, 6, 0.315, -3.55)) / 2, -3.55);
near("adjacent slot spacing", P.slotX(3, 6, 0.315, 0) - P.slotX(2, 6, 0.315, 0), 0.315);
eq("single disc centered", P.slotX(0, 1, 0.315, 2), 2);

// easing endpoints + midpoint shape
eq("easeInOutCubic(0)", P.easeInOutCubic(0), 0);
eq("easeInOutCubic(1)", P.easeInOutCubic(1), 1);
near("easeInOutCubic(0.5)", P.easeInOutCubic(0.5), 0.5);
eq("easeOutCubic(0)", P.easeOutCubic(0), 0);
eq("easeOutCubic(1)", P.easeOutCubic(1), 1);

// drop-zone: NDC-space radius test used while dragging
eq("zone: same point inside", P.inDropZone(0.1, 0.2, 0.1, 0.2, 0.34), true);
eq("zone: inside near edge", P.inDropZone(0.1, 0.2, 0.4, 0.2, 0.34), true);
eq("zone: outside", P.inDropZone(-0.8, 0.2, 0.4, 0.2, 0.34), false);
eq("zone: diagonal outside", P.inDropZone(0, 0, 0.25, 0.25, 0.34), false);

// volume knob mapping: -2.35..+2.35 rad <-> 0..1, clamped
near("angle at vol 0", P.angleFromVolume(0), -2.35);
near("angle at vol 1", P.angleFromVolume(1), 2.35);
near("angle at vol 0.8 (default)", P.angleFromVolume(0.8), 1.41);
near("volume roundtrip", P.volumeFromAngle(P.angleFromVolume(0.37)), 0.37);
eq("volume clamps low", P.volumeFromAngle(-9), 0);
eq("volume clamps high", P.volumeFromAngle(9), 1);

// time formatting for the display panel
eq("fmt 0", P.fmtTime(0), "0:00");
eq("fmt 7", P.fmtTime(7), "0:07");
eq("fmt 30", P.fmtTime(30), "0:30");
eq("fmt 65", P.fmtTime(65), "1:05");
eq("fmt NaN-safe", P.fmtTime(undefined), "0:00");

console.log(`\n${pass} pass, ${fail} fail`);
process.exit(fail ? 1 : 0);
