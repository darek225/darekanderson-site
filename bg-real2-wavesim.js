// BG REALISM ROUND 2 — reference wave census.
// Runs faquino's wave port (wave-reverse.js) with the day LINE1 set
// and measures the world-space extent of the mesh his emitter
// samples, for comparison with our build's CPU mirror.
"use strict";
const fs = require("fs");
const path = require("path");
const REFS = "/home/hatch/workspace/nagare-ref/ps3xmbwave";

global.window = global;
eval(fs.readFileSync(path.join(REFS, "spline-settings.js"), "utf8"));
eval(fs.readFileSync(path.join(REFS, "scene-themes.js"), "utf8"));
eval(fs.readFileSync(path.join(REFS, "wave-reverse.js"), "utf8"));

const WR = global.PS3WaveReverse;
const settings = Object.assign({}, global.SPLINE_SETTINGS, global.WAVE_THEMES.day);
const aspect = 16 / 9;
const wave = WR.createWave();
let mesh = null;
for (let f = 0; f < 60 * 30; f++) mesh = wave.update(settings, 1 / 60, aspect);

const p11 = 1 / Math.tan(WR.CAMERA.fovy * 0.5);
const p00 = p11 / aspect;
const REC = WR.RECORD, MN = WR.MESH;
let mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9];
let topFrac = 0, n = 0, yHist = {}, zHist = {};
for (let i = 0; i < MN * MN; i++) {
  const o = i * REC;
  const wx = mesh[o] / p00, wy = mesh[o + 1] / p11, wz = WR.CAMERA.eye[2] - mesh[o + 3];
  if (wz < -30 || wz > 5) continue; // behind camera / degenerate
  n++;
  const w = [wx, wy, wz];
  for (let a = 0; a < 3; a++) { if (w[a] < mn[a]) mn[a] = w[a]; if (w[a] > mx[a]) mx[a] = w[a]; }
  const yk = Math.floor(wy / 2) * 2; yHist[yk] = (yHist[yk] || 0) + 1;
  const zk = Math.floor(wz / 2) * 2; zHist[zk] = (zHist[zk] || 0) + 1;
  const scrY = (2.00569 * wy / (2 - wz)) / 2 + 0.5;
  if (scrY > 0.67 && scrY < 1.05) topFrac++;
}
console.log("HIS mesh world extent: min", mn.map(v => +v.toFixed(2)), "max", mx.map(v => +v.toFixed(2)));
console.log("vertices:", n, " fraction landing in screen top third:", +(topFrac / n).toFixed(3));
console.log("yHist:", JSON.stringify(yHist));
console.log("zHist:", JSON.stringify(zHist));

// Ours, same measures, from the dumped mirror.
const mir = JSON.parse(fs.readFileSync(path.join(__dirname, "bg-real2-mirror.json"), "utf8"));
let mn2 = [1e9, 1e9, 1e9], mx2 = [-1e9, -1e9, -1e9], top2 = 0, n2 = 0, yH2 = {}, zH2 = {};
for (let i = 0; i < mir.length; i += 3) {
  const wx = mir[i], wy = mir[i + 1], wz = mir[i + 2];
  n2++;
  const w = [wx, wy, wz];
  for (let a = 0; a < 3; a++) { if (w[a] < mn2[a]) mn2[a] = w[a]; if (w[a] > mx2[a]) mx2[a] = w[a]; }
  const yk = Math.floor(wy / 2) * 2; yH2[yk] = (yH2[yk] || 0) + 1;
  const zk = Math.floor(wz / 2) * 2; zH2[zk] = (zH2[zk] || 0) + 1;
  const scrY = (2.00569 * wy / (2 - wz)) / 2 + 0.5;
  if (scrY > 0.67 && scrY < 1.05) top2++;
}
console.log("OUR mirror world extent: min", mn2.map(v => +v.toFixed(2)), "max", mx2.map(v => +v.toFixed(2)));
console.log("vertices:", n2, " fraction landing in screen top third:", +(top2 / n2).toFixed(3));
console.log("yHist:", JSON.stringify(yH2));
console.log("zHist:", JSON.stringify(zH2));
