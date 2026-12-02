#!/usr/bin/env node
/* CD 3D PURE-HELPER HARNESS (cd-3d pass; round 2 extended).
   Extracts the /*PURE-BEGIN*\/ ... /*PURE-END*\/ block from
   assets/cd-rack-3d.js (rack layout/drop-zone/knob math that uses
   no THREE or DOM) and exercises it directly.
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

// tower-rack slot layout: 2 columns, bottom row first, centered on cx
eq("rack slot 0 (bottom-left)", P.rackSlot(0, 2, -3.35, 1.34, 2.94, 1.30, 0.14), { x: -3.35 - 0.67, y: 2.94, z: 0.14 });
eq("rack slot 1 (bottom-right)", P.rackSlot(1, 2, -3.35, 1.34, 2.94, 1.30, 0.14), { x: -3.35 + 0.67, y: 2.94, z: 0.14 });
eq("rack slot 2 (row 2 left)", P.rackSlot(2, 2, -3.35, 1.34, 2.94, 1.30, 0.14), { x: -3.35 - 0.67, y: 2.94 + 1.30, z: 0.14 });
eq("rack slot 5 (top-right)", P.rackSlot(5, 2, -3.35, 1.34, 2.94, 1.30, 0.14), { x: -3.35 + 0.67, y: 2.94 + 2.60, z: 0.14 });
eq("rack single column centered", P.rackSlot(0, 1, -3.35, 1.34, 2.94, 1.30, 0.14).x, -3.35);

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

// volume knob, REAL direction (round-2 fix): min at +2.35 rad
// (marker lower-left, ~7 o'clock), max at -2.35 (lower-right,
// ~5 o'clock); clockwise (angle down) = louder
near("angle at vol 0 (min, marker lower-left)", P.angleFromVolume(0), 2.35);
near("angle at vol 1 (max, marker lower-right)", P.angleFromVolume(1), -2.35);
near("angle at vol 0.8 (default)", P.angleFromVolume(0.8), -1.41);
near("volume roundtrip", P.volumeFromAngle(P.angleFromVolume(0.37)), 0.37);
eq("volume clamps: past min angle is 0", P.volumeFromAngle(9), 0);
eq("volume clamps: past max angle is 1", P.volumeFromAngle(-9), 1);

// knob drag direction pinned: drag UP must get louder
near("drag up 100px from center", P.knobDragAngle(0, 200, 100), -1.2);
eq("drag up increases volume", P.volumeFromAngle(P.knobDragAngle(0.5, 300, 180)) > P.volumeFromAngle(0.5), true);
eq("drag down decreases volume", P.volumeFromAngle(P.knobDragAngle(0.5, 300, 420)) < P.volumeFromAngle(0.5), true);
eq("drag clamps at max", P.knobDragAngle(-2.3, 300, 0), -2.35);
eq("drag clamps at min", P.knobDragAngle(2.3, 0, 300), 2.35);

// knob wheel direction pinned: wheel UP must get louder
near("wheel up step", P.knobWheelAngle(0, -120), -0.18);
near("wheel down step", P.knobWheelAngle(0, 120), 0.18);
eq("wheel up increases volume", P.volumeFromAngle(P.knobWheelAngle(0.4, -120)) > P.volumeFromAngle(0.4), true);
eq("wheel clamps at max", P.knobWheelAngle(-2.3, -120), -2.35);

// time formatting for the display panel
eq("fmt 0", P.fmtTime(0), "0:00");
eq("fmt 7", P.fmtTime(7), "0:07");
eq("fmt 30", P.fmtTime(30), "0:30");
eq("fmt 65", P.fmtTime(65), "1:05");
eq("fmt NaN-safe", P.fmtTime(undefined), "0:00");

console.log(`\n${pass} pass, ${fail} fail`);
process.exit(fail ? 1 : 0);
