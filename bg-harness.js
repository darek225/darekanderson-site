/* BG harness — extracts the pure blocks from assets/interactive-bg.js
   (lens math, micro-cycle palette, XMB ambient layer) and asserts:
   - BG V2 contract: lens profile/rings, palette continuity (no jumps,
     cycle closes, all four families visited, amber desaturated)
   - BG XMB: month-wheel interpolation continuity (never jumps on the
     1st, bounded daily drift, seasonal shape, warm-hue damping),
     time-of-day exposure bounds (floor/ceiling, deep-night minimum,
     dawn lift), evening warmth bounds, combined palette bounds
   - stub-DOM execution of the shipped file (normal + reduced motion)
   Run: node bg-harness.js */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { execFileSync } = require("child_process");

const SRC = fs.readFileSync(path.join(__dirname, "assets", "interactive-bg.js"), "utf8");

let pass = 0, fail = 0;
function ok(name, cond, extra) {
  if (cond) { pass++; console.log("PASS  " + name); }
  else { fail++; console.log("FAIL  " + name + (extra ? "  [" + extra + "]" : "")); }
}
function circDist(a, b) { let d = Math.abs(a - b) % 360; return d > 180 ? 360 - d : d; }

/* ---------- stub-DOM child mode (reduced motion) ---------- */
if (process.argv.includes("--stub-reduce")) {
  runStub(true);
  console.log("stub-reduce done");
  process.exit(0);
}

function makeCtx() {
  const grad = { addColorStop() {} };
  return new Proxy({}, {
    get(t, prop) {
      if (typeof prop === "symbol") return undefined;
      if (prop === "createLinearGradient" || prop === "createRadialGradient") return () => grad;
      return () => {};
    },
    set() { return true; }
  });
}
function runStub(reduce) {
  let rafCb = null;
  const ctx = makeCtx();
  const canvas = () => ({ style: {}, width: 0, height: 0, setAttribute() {}, getContext: () => ctx });
  const body = { classList: { contains: (c) => c === "t-gloss" }, insertBefore() {}, firstChild: null };
  const sandbox = {
    console, Math, JSON,
    document: { body, createElement: canvas, addEventListener() {}, hidden: false },
    requestAnimationFrame: (cb) => { rafCb = cb; }
  };
  sandbox.window = {
    innerWidth: 1280, innerHeight: 800,
    addEventListener() {},
    matchMedia: () => ({ matches: reduce }),
    document: sandbox.document
  };
  sandbox.window.window = sandbox.window;
  vm.createContext(sandbox);
  vm.runInContext(SRC, sandbox);
  return { sandbox, drive: (frames) => {
    let ts = 0;
    for (let i = 0; i < frames && rafCb; i++) { const cb = rafCb; rafCb = null; ts += 16.7; cb(ts); }
  } };
}

/* ---------- extract pure blocks ---------- */
function sliceBetween(a, b) {
  const i = SRC.indexOf(a), j = SRC.indexOf(b);
  if (i < 0 || j < 0 || j <= i) throw new Error("markers not found: " + a + " .. " + b);
  return SRC.slice(i, j);
}
const pureSrc =
  sliceBetween("function lensProfile", "/* LENS-MATH-END */") +
  sliceBetween("var PALETTE=", "/* XMB-AMBIENT-BEGIN") +
  sliceBetween("var XMB_MONTH_BIAS=", "/* XMB-AMBIENT-END */");
const P = new Function(pureSrc +
  "; return {lensProfile, lensRings, paletteAt, ambientAt, paletteXmbAt," +
  " xmbMonthBiasAt, xmbDayExposureAt, xmbDayWarmthAt, xmbBiasForHue};")();

/* ---------- lens contract (BG V2) ---------- */
ok("lens: profile endpoints", P.lensProfile(0, 1.075, 1.0) === 1.075 && P.lensProfile(1, 1.075, 1.0) === 1.0);
{
  let mono = true, prev = Infinity;
  for (let r = 0; r <= 1.0001; r += 0.05) { const v = P.lensProfile(Math.min(r, 1), 1.075, 1.0); if (v > prev + 1e-12) mono = false; prev = v; }
  ok("lens: profile monotonic", mono);
}
ok("lens: weak band = 2 rings, default = 4", P.lensRings(1.075, 1.0, 2).length === 2 && P.lensRings(1.48, 1.0).length === 4);

/* ---------- palette continuity (BG V2) ---------- */
{
  let maxStep = 0;
  for (let t = 0; t < 720; t += 0.5) maxStep = Math.max(maxStep, circDist(P.paletteAt(t).hW, P.paletteAt(t + 0.5).hW));
  ok("palette: max hue step < 3 deg per 0.5s", maxStep < 3, "max=" + maxStep.toFixed(3));
}
{
  const a = P.paletteAt(0), b = P.paletteAt(360);
  ok("palette: cycle closes at 360s", Math.abs(a.hW - b.hW) < 1e-9 && Math.abs(a.s - b.s) < 1e-9 && Math.abs(a.l - b.l) < 1e-9);
}
{
  const anchors = [233, 190, 268, 36]; let visited = anchors.map(() => false);
  for (let t = 0; t < 360; t += 1) { const h = P.paletteAt(t).hW; anchors.forEach((an, i) => { if (circDist(h, an) <= 12) visited[i] = true; }); }
  ok("palette: all four families visited", visited.every(Boolean), visited.join(","));
}
ok("palette: amber keyframe desaturated (s=58)", P.paletteAt(270).s === 58, "s=" + P.paletteAt(270).s);

/* ---------- XMB month wheel ---------- */
{
  let worst = 0;
  for (let m = 0; m < 12; m++) {
    const b = new Date(2026, m + 1, 1, 0, 0, 0); /* Jan 2027 when m=11 */
    const before = P.xmbMonthBiasAt(new Date(b.getTime() - 60000));
    const after = P.xmbMonthBiasAt(new Date(b.getTime() + 60000));
    worst = Math.max(worst, Math.abs(after - before));
  }
  ok("xmb month: no jump at any month boundary (+/-1min)", worst < 0.1, "worst=" + worst.toFixed(4));
}
{
  let worst = 0, prev = null;
  for (let d = 0; d < 365; d++) {
    const v = P.xmbMonthBiasAt(new Date(2026, 0, 1 + d, 12, 0));
    if (prev !== null) worst = Math.max(worst, Math.abs(v - prev));
    prev = v;
  }
  ok("xmb month: daily drift < 1.5 deg", worst < 1.5, "worst=" + worst.toFixed(3));
}
ok("xmb month: spring teal-green peak (mid-May < -25)", P.xmbMonthBiasAt(new Date(2026, 4, 15, 12)) < -25,
   "bias=" + P.xmbMonthBiasAt(new Date(2026, 4, 15, 12)).toFixed(1));
ok("xmb month: autumn plum deepening (mid-Oct > +15)", P.xmbMonthBiasAt(new Date(2026, 9, 15, 12)) > 15,
   "bias=" + P.xmbMonthBiasAt(new Date(2026, 9, 15, 12)).toFixed(1));
ok("xmb month: deep winter near base (mid-Jan |bias| <= 8)", Math.abs(P.xmbMonthBiasAt(new Date(2026, 0, 15, 12))) <= 8);
{
  let maxAbs = 0;
  for (let d = 0; d < 365; d += 7) maxAbs = Math.max(maxAbs, Math.abs(P.xmbMonthBiasAt(new Date(2026, 0, 1 + d, 12))));
  ok("xmb month: |bias| never exceeds 34 deg", maxAbs <= 34.01, "max=" + maxAbs.toFixed(2));
}
ok("xmb bias: full strength on cool hues", P.xmbBiasForHue(233, 24) === 24 && P.xmbBiasForHue(190, -30) === -30);
ok("xmb bias: damped on warm hues", P.xmbBiasForHue(36, 24) > 0 && P.xmbBiasForHue(36, 24) <= 13.2 && P.xmbBiasForHue(18, 22) <= 12.1,
   "amber=" + P.xmbBiasForHue(36, 24).toFixed(1));
{
  const h = P.paletteXmbAt(270, new Date(2026, 9, 15, 12)).hW; /* amber phase, October */
  ok("xmb: amber phase stays amber in October", h >= 28 && h <= 52, "hW=" + h.toFixed(1));
}

/* ---------- XMB time-of-day exposure ---------- */
{
  let inBounds = true, argminH = -1, dayMin = Infinity;
  for (let day = 0; day < 3; day++) {
    dayMin = Infinity;
    for (let min = 0; min < 1440; min += 10) {
      const d = new Date(2026, 5, 15 + day, 0, min);
      const e = P.xmbDayExposureAt(d);
      if (e < 0.62 - 1e-9 || e > 1.12 + 1e-9) inBounds = false;
      if (day === 0 && e < dayMin) { dayMin = e; argminH = d.getHours(); }
    }
  }
  ok("xmb exposure: bounded [0.62, 1.12] over 3 days", inBounds);
  ok("xmb exposure: daily minimum lands 02:00-05:00", argminH >= 2 && argminH <= 5, "argmin hour=" + argminH);
}
{
  const at = (h, m) => P.xmbDayExposureAt(new Date(2026, 5, 15, h, m || 0));
  ok("xmb exposure: deep-night floor (03:30 < 00:00 and < 07:00)", at(3, 30) < at(0) && at(3, 30) < at(7));
  ok("xmb exposure: midday fullest (13:00 > 1.05)", at(13) > 1.05, "e=" + at(13).toFixed(3));
  let dawn = true, prev = -Infinity;
  for (const h of [5, 6, 7, 8, 9]) { const e = at(h); if (e <= prev) dawn = false; prev = e; }
  ok("xmb exposure: dawn lift monotonic 05:00-09:00", dawn);
}

/* ---------- XMB evening warmth ---------- */
ok("xmb warmth: peaks at 19:30 (> 0.9)", P.xmbDayWarmthAt(new Date(2026, 5, 15, 19, 30)) > 0.9);
ok("xmb warmth: absent midday + deep night", P.xmbDayWarmthAt(new Date(2026, 5, 15, 12)) < 0.05 && P.xmbDayWarmthAt(new Date(2026, 5, 15, 3, 30)) < 0.01);
{
  const noon = P.paletteXmbAt(0, new Date(2026, 5, 15, 12, 0)).hG;
  const eve = P.paletteXmbAt(0, new Date(2026, 5, 15, 19, 30)).hG;
  ok("xmb warmth: evening glow shift <= 10 deg, toward amber",
     circDist(eve, noon) <= 10.5 && circDist(eve, 32) < circDist(noon, 32),
     "noon=" + noon.toFixed(1) + " eve=" + eve.toFixed(1));
}

/* ---------- combined palette bounds over a year grid ---------- */
{
  let good = true, bad = "";
  for (let m = 0; m < 12 && good; m++) for (const h of [0, 4, 8, 12, 16, 20]) for (const t of [0, 90, 180, 270]) {
    const p = P.paletteXmbAt(t, new Date(2026, m, 15, h, 0));
    if (!(p.hW >= 0 && p.hW < 360 && p.hG >= 0 && p.hG < 360)) { good = false; bad = "hue range"; }
    if (!(p.l >= 45 && p.l <= 65)) { good = false; bad = "l=" + p.l.toFixed(1) + " m=" + m + " h=" + h + " t=" + t; }
    if (!(p.exposure >= 0.62 && p.exposure <= 1.12)) { good = false; bad = "exposure"; }
  }
  ok("xmb combined: hues normalised, lightness [45,65], exposure bounded (year grid)", good, bad);
}

/* ---------- code checks ---------- */
ok("code: renderScene resolves paletteXmbAt", /function renderScene\(t,date\)[\s\S]*?paletteXmbAt\(t,date\|\|new Date\(\)\)/.test(SRC));
ok("code: wave alphas scaled by xmbExposure", (SRC.match(/xmbExposure/g) || []).length >= 5);
ok("code: reduced-motion static frame uses renderScene(26)", SRC.includes("renderScene(26)"));
ok("code: __bgTest exposes ambientAt + paletteXmbAt", SRC.includes("ambientAt:ambientAt") && SRC.includes("paletteXmbAt:paletteXmbAt"));

/* ---------- stub-DOM execution (normal mode) ---------- */
{
  const { sandbox, drive } = runStub(false);
  const T = sandbox.window.__bgTest;
  ok("stub: __bgTest present, bubbles mode, wave-v2", !!T && T.mode === "bubbles" && T.renderer === "wave-v2");
  ok("stub: 13 bubbles live (desktop cap)", T && T.count() === 13, T ? "count=" + T.count() : "no hook");
  drive(240);
  ok("stub: 240 frames, zero errors", true);
  const amb = T.ambientAt(new Date());
  ok("stub: ambientAt live, exposure in bounds", amb.exposure >= 0.62 && amb.exposure <= 1.12 && Math.abs(amb.bias) <= 34.01);
}
/* ---------- stub-DOM execution (reduced motion, child process) ---------- */
{
  let out = "";
  try { out = execFileSync(process.execPath, [__filename, "--stub-reduce"], { encoding: "utf8" }); } catch (e) { out = String(e.stdout || ""); }
  ok("stub-reduce: static frame path executes (child)", out.includes("stub-reduce done"), out.trim().split("\n").pop());
  const { sandbox } = (() => { const s = runStub(true); return s; })();
  const T = sandbox.window.__bgTest;
  ok("stub-reduce: static hook set, paletteXmbAt exposed", !!T && T.static === true && typeof T.paletteXmbAt === "function");
}

console.log("\n" + pass + " passed, " + fail + " failed");
process.exit(fail ? 1 : 0);
