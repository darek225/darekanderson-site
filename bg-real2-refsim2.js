// BG REALISM ROUND 2 — reference particle simulation census.
// Runs faquino's decompilation-checked particle task (Nagare repo,
// particles-reverse.js) in Node against a synthetic sheet in the
// documented birth slab, then censuses the steady-state pool with
// the same metrics used on our own build (bg-real2-diagrun.js).
"use strict";
const fs = require("fs");
const path = require("path");
const REFS = path.join(__dirname, "bg-real2-refs");

global.window = global;
eval(fs.readFileSync(path.join(REFS, "nagare-particles-settings.js"), "utf8"));
eval(fs.readFileSync(path.join(REFS, "nagare-particles-reverse.js"), "utf8"));

const RE = global.PS3ParticlesReverse;
const S = global.PARTICLE_SETTINGS;
const aspect = 16 / 9;
const p11 = 1 / Math.tan(RE.CAMERA.fovy * 0.5);
const p00 = p11 / aspect;

// Synthetic sheet in the documented birth slab: the wave surface
// spans world x -9..9, y around -0.5 with a gentle fold, view z
// about -6.4 (world z about -4.4). Mesh encoding per waveToWorld:
// [wx*p00, wy*p11, ?, eye.z - wz, ...normals].
const N = 128, REC = 8;
const mesh = new Float32Array(N * N * REC);
// OUR OWN surface (32x32 world-space mirror dumped from the site
// build), upsampled bilinearly to his 128x128 mesh.
const mir = JSON.parse(fs.readFileSync(path.join(__dirname, "bg-real2-mirror.json"), "utf8"));
const MIR = 32;
function mirAt(gx, gy) {
  const x0 = Math.floor(gx), y0 = Math.floor(gy), tx = gx - x0, ty = gy - y0;
  const x1 = Math.min(x0 + 1, MIR - 1), y1 = Math.min(y0 + 1, MIR - 1);
  const o = (xx, yy) => (yy * MIR + xx) * 3;
  const r = [0, 0, 0];
  for (let a = 0; a < 3; a++) {
    r[a] = (mir[o(x0, y0) + a] * (1 - tx) + mir[o(x1, y0) + a] * tx) * (1 - ty)
         + (mir[o(x0, y1) + a] * (1 - tx) + mir[o(x1, y1) + a] * tx) * ty;
  }
  return r;
}
const base = new Float32Array(N * N * 3);
for (let iy = 0; iy < N; iy++) for (let ix = 0; ix < N; ix++) {
  const w = mirAt(ix * (MIR - 1) / (N - 1), iy * (MIR - 1) / (N - 1));
  const o = (iy * N + ix) * 3;
  base[o] = w[0]; base[o + 1] = w[1]; base[o + 2] = w[2];
}
function fillMesh(t) {
  for (let iy = 0; iy < N; iy++) {
    for (let ix = 0; ix < N; ix++) {
      const fx = ix / (N - 1), fy = iy / (N - 1);
      const bo = (iy * N + ix) * 3;
      const wx = base[bo];
      const wy = base[bo + 1] + 0.25 * Math.sin(t * 0.9 + fx * 4.0 + fy * 2.0);
      const wz = base[bo + 2] + 0.1 * Math.sin(t * 0.7 + fx * 2.0);
      const o = REC * (N * iy + ix);
      mesh[o] = wx * p00;
      mesh[o + 1] = wy * p11;
      mesh[o + 2] = 0;
      mesh[o + 3] = RE.CAMERA.eye[2] - wz;
      mesh[o + 4] = 0; mesh[o + 5] = 0; mesh[o + 6] = 1; mesh[o + 7] = 1;
    }
  }
}
fillMesh(0);
const surface = { mesh, aspect };
const input = { step: -1, held: -1, sensor: null, pointer: null, diagonal: null };

const sys = RE.createSystem({ capacity: 2049, seed: 12345 });
for (let f = 0; f < 120; f++) { fillMesh(f / 60); sys.update(S, surface, null, f / 60, 1 / 60, aspect, 1); }
console.log("after 120f stats:", JSON.stringify(sys.stats));
const FPS = 60, SECONDS = 45;
for (let f = 120; f < FPS * SECONDS; f++) {
  fillMesh(f / FPS); sys.update(S, surface, null, f / FPS, 1 / FPS, aspect, 1);
}

// Census from the output records: [x, y, z, alphaEnv, qx, qy, qz, qw]
function qrot(q, x, y, z) {
  const tx = 2 * (q[1] * z - q[2] * y), ty = 2 * (q[2] * x - q[0] * z), tz = 2 * (q[0] * y - q[1] * x);
  return [x + q[3] * tx + (q[1] * tz - q[2] * ty), y + q[3] * ty + (q[2] * tx - q[0] * tz), z + q[3] * tz + (q[0] * ty - q[1] * tx)];
}
const ramp = (x, a, b) => { const t = (x - a) / (b - a); return t < 0 ? 0 : t > 1 ? 1 : t; };
const spot = [4.16, 2.63, -7.6], cam = [0, 0, 2];
const out = sys.output, OS = RE.OUT_STRIDE;
const res = { alive: sys.count, dHist: {}, pxHist: {}, topBright: { near: 0, mid: 0, far: 0 }, allBright: 0, yHist: {} };
for (let i = 0; i < sys.count; i++) {
  const o = i * OS;
  const x = out[o], y = out[o + 1], z = out[o + 2], env = out[o + 3];
  const q = [out[o + 4], out[o + 5], out[o + 6], out[o + 7]];
  const dx = x - cam[0], dy = y - cam[1], dz = z - cam[2];
  const d = Math.sqrt(dx * dx + dy * dy + dz * dz);
  const dk = Math.floor(d / 2) * 2; res.dHist[dk] = (res.dHist[dk] || 0) + 1;
  const yk = Math.floor(y / 2) * 2; res.yHist[yk] = (res.yHist[yk] || 0) + 1;
  const nearB = 1 - Math.min(Math.max((d - 6.12435) / 1.3193, 0), 1), farB = Math.min(Math.max((d - 12.8327) / 3.54129, 0), 1);
  const nearC = Math.pow(nearB, 2.47206), farC = Math.pow(farB, 1.83324);
  const size = (0.0536 + (0.0772 - 0.0536) * nearC) * (1 - farC) + 0.874062 * farC;
  const app = 2 * Math.atan(size / d) / 0.925025;
  const px = app * 720;
  const pk = px < 2 ? "<2" : px < 5 ? "2-5" : px < 10 ? "5-10" : px < 20 ? "10-20" : "20+";
  res.pxHist[pk] = (res.pxHist[pk] || 0) + 1;
  const dark = (1 - Math.min(nearB * app * 6.24028, 1)) * (1 - Math.min(farB * app * 13.9, 1));
  const band = 1 + ramp(d, 12.6327, 12.8327) - ramp(d, 12.2327, 12.4327);
  const bandAlign = ramp(d, 12.4327, 12.6327);
  const wall = Math.min(x + 10, 10 - x, y + 10, 10 - y, z + 12, 7 - z);
  const ws = Math.min(Math.max(5 * wall, 0), 1), wallF = ws * ws * (3 - 2 * ws);
  const alpha = env * dark * band * wallF;
  if (alpha <= 0.003) continue;
  const n = qrot(q, 0, 0, 1);
  const align = Math.min(Math.max(app * 13.19 + nearC * 0.722 + bandAlign, 0), 1);
  let qa = [q[0] * (1 - align), q[1] * (1 - align), q[2] * (1 - align), q[3] + (1 - q[3]) * align];
  const ql = Math.hypot(qa[0], qa[1], qa[2], qa[3]); qa = qa.map(v => v / ql);
  const na = qrot(qa, 0, 0, 1);
  const Vx = -dx / d, Vy = -dy / d, Vz = -dz / d;
  const facing = 1 - Math.pow(1 - Math.abs(Vx * na[0] + Vy * na[1] + Vz * na[2]), 1.33319);
  let Lx = spot[0] - x, Ly = spot[1] - y, Lz = spot[2] - z; const ll = Math.hypot(Lx, Ly, Lz); Lx /= ll; Ly /= ll; Lz /= ll;
  let Hx = Lx + Vx, Hy = Ly + Vy, Hz = Lz + Vz; const hl = Math.hypot(Hx, Hy, Hz); Hx /= hl; Hy /= hl; Hz /= hl;
  const ndl = Math.abs(n[0] * Lx + n[1] * Ly + n[2] * Lz), ndh = Math.abs(n[0] * Hx + n[1] * Hy + n[2] * Hz);
  const I = ndl * 8 + Math.pow(ndh, 35.2904) * 74.74;
  const expo = 1 - Math.exp(-0.0390458 * I);
  const b = Math.min(nearC + farC, 1);
  const fuzz = 0.85 + (3.79 - 0.85) * nearC;
  const shape = 1 - b * Math.exp(-fuzz);
  const peak = expo * shape * alpha * facing;
  const scrY = (2.00569 * y / (2 - z)) / 2 + 0.5;
  if (peak > 0.045) {
    res.allBright++;
    if (scrY > 0.67 && scrY < 1.0 && px > 7) {
      const cls = d < 6.12435 ? "near" : d < 12.8327 ? "mid" : "far";
      res.topBright[cls]++;
    }
  }
}
console.log("REFSIM (faquino task, synthetic sheet):", JSON.stringify(res, null, 1));
