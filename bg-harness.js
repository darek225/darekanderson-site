/* BG harness — extracts the pure blocks from assets/interactive-bg.js
   (micro-cycle palette, XMB ambient layer, BG V3 GL
   geometry) and asserts:
   - BG V2 contract: palette continuity (no jumps,
     cycle closes, all four families visited, amber desaturated).
     RETIRED Dec 2 (NO_BUBBLES): the lens-profile/lens-rings contract —
     the lens math existed only to refract the scene through the soap
     bubbles; the bubbles are gone, so the math and its tests went with
     them.
   - BG XMB: month-wheel interpolation continuity (never jumps on the
     1st, bounded daily drift, seasonal shape, warm-hue damping),
     time-of-day exposure bounds (floor/ceiling, deep-night minimum,
     dawn lift), evening warmth bounds, combined palette bounds
   - BG V3: WebGL scene structure in code (webgl2 context, spline
     ribbon builder, POINTS emitter, 2D fallback intact); extracted
     geometry — line sim bounded + moving, sheet hangs + curls from
     the line, normals unit, particle field counts/kinds; ribbon
     build cost per frame
   - BG REVERT: the DEFAULT renderer is the shipped V2 2D wave; the
     V3 WebGL scene runs only behind the opt-in flag (?bg=webgl or
     window.__bgWebGL). Default-path assertions check renderer
     "wave-v2" and that GL is never attempted; the V3 geometry/code
     checks above still run (the code stays in the file), and a
     flagged stub run proves the flag parses and GL failure under a
     stub still falls back to the 2D path gracefully
   - stub-DOM execution of the shipped file (normal + reduced motion);
     under the stub there is no real WebGL, so GL init must fail
     gracefully and the 2D fallback carries the frames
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
function runStub(reduce, webglFlag) {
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
  if (webglFlag) sandbox.window.__bgWebGL = true;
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
  sliceBetween("var PALETTE=", "/* XMB-AMBIENT-BEGIN") +
  sliceBetween("var XMB_MONTH_BIAS=", "/* XMB-AMBIENT-END */");
const P = new Function(pureSrc +
  "; return {paletteAt, ambientAt, paletteXmbAt," +
  " xmbMonthBiasAt, xmbDayExposureAt, xmbDayWarmthAt, xmbBiasForHue};")();

/* ---------- lens contract (BG V2) — RETIRED Dec 2 with the bubbles.
   lensProfile/lensRings refracted the scene through the soap bubbles;
   both the functions and these assertions were removed together. ---- */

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
ok("code: BG V3 code still present (opt-in): attempts a webgl2 context", SRC.includes('getContext("webgl2"'));
ok("code: BG REVERT gate: renderScene only calls initGL behind BG_WEBGL", SRC.includes("if(BG_WEBGL&&W>2&&H>2&&initGL())"));
ok("code: BG REVERT flag: ?bg=webgl query + window.__bgWebGL, default off",
   SRC.includes("bg=webgl") && SRC.includes("window.__bgWebGL===true") && SRC.includes("var BG_WEBGL=false"));
ok("code: BG REVERT: __bgTest renderer is live (getter over activeRenderer), not hardcoded",
   SRC.includes("get renderer(){return activeRenderer;}") && !SRC.includes('renderer:"wave-v3"'));
ok("code: BG V3 spline ribbon + POINTS emitter present",
   SRC.includes("buildRibbon") && SRC.includes("gl.POINTS") && SRC.includes("createParticleField"));
ok("code: BG V3 composites GL into sceneCv (scene blit kept)", SRC.includes("sceneCtx.drawImage(glCv,0,0)"));
ok("code: bubbles fully removed (no drawBubble/lens/film code)",
   !SRC.includes("drawBubble") && !SRC.includes("lensProfile") && !SRC.includes("lensRings") && !SRC.includes("filmHue"));
ok("code: 2D fallback renderer intact (drawWaveBand/drawSparks)",
   SRC.includes("function drawWaveBand") && SRC.includes("function drawSparks"));

/* ---------- BG V3 geometry (extracted pure block) ---------- */
const glSrc = sliceBetween("/* GL-GEOM-BEGIN", "/* GL-GEOM-END */");
const G = new Function(glSrc +
  "; return {glSimLine, glSplinePoint, glSurfPoint, glBaseY, createRibbonState, buildRibbon, createParticleField};")();
{
  const line0 = G.glSimLine(0, new Float32Array(26 * 3));
  const line9 = G.glSimLine(9, new Float32Array(26 * 3));
  let bounded = true, moved = 0;
  for (let i = 0; i < 26; i++) {
    if (Math.abs(line0[i * 3 + 1]) > 0.28 || Math.abs(line0[i * 3 + 2]) > 0.45) bounded = false;
    moved = Math.max(moved, Math.abs(line9[i * 3 + 1] - line0[i * 3 + 1]));
  }
  ok("gl line: 26 control points, y/z bounded", bounded);
  ok("gl line: simulation moves with t", moved > 0.05, "max dy=" + moved.toFixed(3));
  const mid = G.glSplinePoint(line0, 0.5, [0, 0, 0]);
  ok("gl spline: midpoint on the line (x~0, finite)", Math.abs(mid[0]) < 0.6 && mid.every(Number.isFinite),
     "mid=" + mid.map((v) => v.toFixed(2)).join(","));
}
{
  const st = G.createRibbonState(168, 26);
  ok("gl ribbon: state sizes (verts, uv, idx)",
     st.pos.length === 168 * 26 * 3 && st.uv.length === 168 * 26 * 2 && st.idx.length === 167 * 25 * 6);
  G.buildRibbon(st, 3.7, 2.35);
  let finite = true, unit = true;
  for (let i = 0; i < st.pos.length; i++) if (!Number.isFinite(st.pos[i])) finite = false;
  for (let v = 0; v < 168 * 26; v += 97) {
    const l = Math.hypot(st.nor[v * 3], st.nor[v * 3 + 1], st.nor[v * 3 + 2]);
    if (Math.abs(l - 1) > 0.02) unit = false;
  }
  ok("gl ribbon: positions finite after build", finite);
  ok("gl ribbon: normals unit length (sampled)", unit);
  const c = 84; /* middle column */
  const crestY = st.pos[c * 3 + 1], botY = st.pos[(25 * 168 + c) * 3 + 1];
  const crestZ = st.pos[c * 3 + 2], botZ = st.pos[(25 * 168 + c) * 3 + 2];
  ok("gl ribbon: sheet hangs from the line (bottom y < crest y)", botY < crestY - 1.5,
     "crest=" + crestY.toFixed(2) + " bottom=" + botY.toFixed(2));
  ok("gl ribbon: sheet curls away from camera (bottom z < crest z)", botZ < crestZ - 0.5,
     "crest=" + crestZ.toFixed(2) + " bottom=" + botZ.toFixed(2));
  let xMono = true;
  for (let cc = 1; cc < 168; cc++) if (!(st.pos[cc * 3] > st.pos[(cc - 1) * 3])) xMono = false;
  ok("gl ribbon: x increases along the crest row", xMono);
  {
    /* fast path (buildRibbon) must agree with the reference glSurfPoint */
    const cp = G.glSimLine(3.7, new Float32Array(26 * 3));
    const ref = G.glSurfPoint(cp, 84 / 167, 13 / 25, 3.7, G.glBaseY(2.35), 1.04 * 2.35, [0, 0, 0]);
    const got = [st.pos[(13 * 168 + 84) * 3], st.pos[(13 * 168 + 84) * 3 + 1], st.pos[(13 * 168 + 84) * 3 + 2]];
    const err = Math.max(Math.abs(ref[0] - got[0]), Math.abs(ref[1] - got[1]), Math.abs(ref[2] - got[2]));
    ok("gl ribbon: fast path == glSurfPoint reference (sampled vertex)", err < 1e-6, "err=" + err.toExponential(2));
  }
  const t0 = process.hrtime.bigint();
  const N = 120;
  for (let i = 0; i < N; i++) G.buildRibbon(st, 3.7 + i * 0.016, 2.35);
  const msPer = Number(process.hrtime.bigint() - t0) / 1e6 / N;
  ok("gl ribbon: stress build (168x26, above ship tessellation) < 5 ms/frame", msPer < 5, "avg=" + msPer.toFixed(3) + " ms");
  console.log("      [perf] buildRibbon 168x26 stress avg " + msPer.toFixed(3) + " ms over " + N + " builds (page ships 144x22 desktop / 104x16 mobile)");
}
{
  const desk = G.createParticleField(false), mob = G.createParticleField(true);
  ok("gl particles: desktop field = 230 fine + 34 dust", desk.count === 264 && desk.fine === 230 && desk.dust === 34,
     "count=" + desk.count);
  ok("gl particles: mobile field reduced", mob.count === 136 && mob.count < desk.count, "count=" + mob.count);
  let kinds = [0, 0, 0], dustBig = false, sparkSmall = true, inBox = true;
  for (let i = 0; i < desk.count; i++) {
    kinds[desk.kind[i]]++;
    const sz = desk.data[i * 4];
    if (desk.kind[i] === 1 && sz >= 0.2) dustBig = true;
    if (desk.kind[i] === 0 && sz > 0.03) sparkSmall = false;
    if (Math.abs(desk.pos[i * 3]) > 6.5 || Math.abs(desk.pos[i * 3 + 1]) > 3.4) inBox = false;
  }
  ok("gl particles: all three kinds present (sparkle/dust/big)", kinds[0] > 200 && kinds[1] === 34 && kinds[2] >= 10,
     kinds.join("/"));
  ok("gl particles: dust is large + defocused class, sparkles tiny", dustBig && sparkSmall);
  ok("gl particles: positions inside the emitter box", inBox);
}

/* ---------- stub-DOM execution (normal mode, DEFAULT path = V2) ---------- */
{
  const { sandbox, drive } = runStub(false);
  const T = sandbox.window.__bgTest;
  ok("stub: __bgTest present, gloss mode ('bubbles' id), default renderer wave-v2", !!T && T.mode === "bubbles" && T.renderer === "wave-v2");
  ok("stub: opt-in flag off by default (bgWebGL false, GL never attempted -> webgl false)", !!T && T.bgWebGL === false && T.webgl === false);
  ok("stub: gloss mode carries no particle layer (bubbles removed)", T && T.count() === 0, T ? "count=" + T.count() : "no hook");
  drive(240);
  ok("stub: 240 frames on the V2 path, zero errors", true);
  const amb = T.ambientAt(new Date());
  ok("stub: ambientAt live, exposure in bounds", amb.exposure >= 0.62 && amb.exposure <= 1.12 && Math.abs(amb.bias) <= 34.01);
}
/* ---------- stub-DOM execution (opt-in flag ON; stub has no real GL) ---------- */
{
  const { sandbox, drive } = runStub(false, true);
  const T = sandbox.window.__bgTest;
  ok("stub-flag: flag parsed (bgWebGL true)", !!T && T.bgWebGL === true);
  ok("stub-flag: GL init fails gracefully under stub -> V2 fallback carries, renderer wave-v2", !!T && T.webgl === false && T.renderer === "wave-v2");
  drive(120);
  ok("stub-flag: 120 frames, zero errors", true);
}
/* ---------- stub-DOM execution (reduced motion, child process) ---------- */
{
  let out = "";
  try { out = execFileSync(process.execPath, [__filename, "--stub-reduce"], { encoding: "utf8" }); } catch (e) { out = String(e.stdout || ""); }
  ok("stub-reduce: static frame path executes (child)", out.includes("stub-reduce done"), out.trim().split("\n").pop());
  const { sandbox } = (() => { const s = runStub(true); return s; })();
  const T = sandbox.window.__bgTest;
  ok("stub-reduce: static hook set, paletteXmbAt exposed", !!T && T.static === true && typeof T.paletteXmbAt === "function");
  ok("stub-reduce: static frame rendered by the default V2 path", !!T && T.renderer === "wave-v2" && T.bgWebGL === false);
}

console.log("\n" + pass + " passed, " + fail + " failed");
process.exit(fail ? 1 : 0);
