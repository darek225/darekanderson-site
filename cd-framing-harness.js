#!/usr/bin/env node
/* CD FRAMING HARNESS (2026-12-02) — proves the 3D room frames its
   furniture inside the UNOCCLUDED canvas rect (below the kit nav,
   above the deck bar, left of the side panel) at real desktop
   viewports. Serves this repo + a local three.js mirror to the
   sandboxed Chromium through Fetch interception (the sandbox
   browser has no network), boots cds.html, then projects the
   deck/tower/credenza/lamp/speaker bounding boxes through the
   live camera (window.__cdr3dTest) and asserts every corner
   lands inside the visible rect.
   The mirror: three@0.160.0 files under CD3D_MIRROR (default
   ~/workspace/cdfix-verify/three) — the same bytes jsDelivr serves.
   Run: node cd-framing-harness.js   (exit 0 = all assertions pass) */
"use strict";
const fs = require("fs"), path = require("path"), os = require("os");
const { spawn } = require("child_process");
const ROOT = __dirname;
const MIRROR = process.env.CD3D_MIRROR || path.join(os.homedir(), "workspace/cdfix-verify/three");
const MIME = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".svg": "image/svg+xml", ".mp4": "video/mp4", ".ico": "image/x-icon" };
const PNG1 = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==", "base64");
const VIEWPORTS = [[1366, 768], [1438, 848], [1600, 1000], [1920, 1080], [2560, 1080]];
let pass = 0, fail = 0; const failures = [];
function ok(cond, label) { if (cond) { pass++; console.log("  PASS " + label); } else { fail++; failures.push(label); console.log("  FAIL " + label); } }

const child = spawn("/opt/hatch/bin/hatch-chromium-sandbox",
  ["/opt/meta-chromium/chrome", "--headless=new", "--disable-gpu", "--no-proxy-server",
   "--enable-unsafe-swiftshader", "--use-angle=swiftshader",
   "--remote-debugging-pipe", "--user-data-dir=/tmp/chr-cdfh"],
  { stdio: ["ignore", "pipe", "pipe", "pipe", "pipe"] });
child.stderr.on("data", () => {});
const w = child.stdio[3], r = child.stdio[4];
let buf = Buffer.alloc(0), id = 0, sessionId = null; const pending = new Map();
const send = (method, params) => new Promise((res, rej) => { const i = ++id; pending.set(i, { res, rej }); const o = { id: i, method, params }; if (sessionId) o.sessionId = sessionId; w.write(JSON.stringify(o) + "\0"); });
function fulfill(p) {
  const u = new URL(p.request.url);
  let body = "", code = 200, ct = "text/plain";
  try {
    if (u.hostname === "site.local") {
      let rel = decodeURIComponent(u.pathname); if (rel.endsWith("/")) rel += "index.html";
      const data = fs.readFileSync(path.join(ROOT, rel));
      body = data.toString("base64"); ct = MIME[path.extname(rel).toLowerCase()] || "application/octet-stream";
    } else if (u.hostname === "cdn.jsdelivr.net" && u.pathname.includes("/npm/three@0.160.0/")) {
      const data = fs.readFileSync(path.join(MIRROR, u.pathname.split("/npm/three@0.160.0/")[1]));
      body = data.toString("base64"); ct = "text/javascript";
    } else if (/\.(png|jpe?g|webp|gif)$/i.test(u.pathname)) {
      body = PNG1.toString("base64"); ct = "image/png";
    } else { body = Buffer.from("").toString("base64"); ct = "application/octet-stream"; }
  } catch (e) { code = 404; body = Buffer.from("nf").toString("base64"); }
  send("Fetch.fulfillRequest", { requestId: p.requestId, responseCode: code, responseHeaders: [{ name: "Content-Type", value: ct }, { name: "Access-Control-Allow-Origin", value: "*" }], body }).catch(() => {});
}
r.on("data", chunk => {
  buf = Buffer.concat([buf, chunk]); let idx;
  while ((idx = buf.indexOf(0)) >= 0) {
    const msg = buf.slice(0, idx).toString("utf8"); buf = buf.slice(idx + 1);
    if (!msg.trim()) continue; const m = JSON.parse(msg);
    if (m.id && pending.has(m.id)) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p.rej(new Error(JSON.stringify(m.error))) : p.res(m.result); }
    else if (m.method === "Fetch.requestPaused") fulfill(m.params);
  }
});
async function evalJs(expr) {
  const out = await send("Runtime.evaluate", { expression: expr, returnByValue: true, awaitPromise: true });
  if (out.exceptionDetails) throw new Error("page eval failed: " + (out.exceptionDetails.exception && out.exceptionDetails.exception.description));
  return out.result.value;
}

(async () => {
  fs.mkdirSync("/tmp/chr-cdfh", { recursive: true });
  await new Promise(r2 => setTimeout(r2, 800));
  const targets = await send("Target.getTargets", {});
  const page = targets.targetInfos.find(t => t.type === "page");
  sessionId = (await send("Target.attachToTarget", { targetId: page.targetId, flatten: true })).sessionId;
  await send("Page.enable", {}); await send("Runtime.enable", {});
  await send("Fetch.enable", { patterns: [{ urlPattern: "*" }] });

  for (const [W, H] of VIEWPORTS) {
    console.log("== cds.html @" + W + "x" + H);
    await send("Emulation.setDeviceMetricsOverride", { width: W, height: H, deviceScaleFactor: 1, mobile: false });
    await send("Page.navigate", { url: "http://site.local/cds.html" });
    let booted = false;
    for (let i = 0; i < 60 && !booted; i++) {
      await new Promise(r2 => setTimeout(r2, 1000));
      try { booted = await evalJs("!!(window.__cdr3dTest && document.body.classList.contains('cdr3d-full'))"); } catch (e) { /* page still loading */ }
    }
    ok(booted, W + "x" + H + " 3D scene booted (no fallback)");
    if (!booted) continue;
    await new Promise(r2 => setTimeout(r2, 2600)); // settle: fonts + the 1.5s re-frame
    const m = await evalJs(`(() => {
      const T = window.__cdr3dTest;
      const sr = document.getElementById("cdr3d-stage").getBoundingClientRect();
      const cr = document.querySelector("#cdr3d-mount canvas").getBoundingClientRect();
      const vis = T.visibleRect();
      const boxes = { deck: T.fitBoxes.deck, tower: T.fitBoxes.tower, credenza: T.fitBoxes.credenza, lamp: T.fitBoxes.lamp, speakerL: T.fitBoxes.speakers[0], speakerR: T.fitBoxes.speakers[1] };
      const proj = {};
      for (const [k, b] of Object.entries(boxes)) proj[k] = T.projectBox(b);
      return { stage: { x: sr.x, y: sr.y, w: sr.width, h: sr.height }, canvas: { x: cr.x, y: cr.y, w: cr.width, h: cr.height },
        vis, proj, deckC: T.boxCenterPx(T.fitBoxes.deck),
        cam: { fov: T.camera.fov, z: T.camera.position.z, y: T.camera.position.y } };
    })()`);
    ok(m.stage.x === 0 && m.stage.y === 0 && m.stage.w === W && m.stage.h === H, "stage is full-viewport (got " + [m.stage.x, m.stage.y, m.stage.w, m.stage.h].join(",") + ")");
    ok(m.canvas.w === W && m.canvas.h === H, "canvas fills the viewport (got " + m.canvas.w + "x" + m.canvas.h + ")");
    console.log("  visible rect: x" + m.vis.x + " y" + m.vis.y + " " + m.vis.w + "x" + m.vis.h + " | camera fov " + m.cam.fov + " dist " + (isFinite(m.cam.z) ? m.cam.z.toFixed(2) : String(m.cam.z)));
    for (const [name, pts] of Object.entries(m.proj)) {
      const bad = pts.filter(p => p.nz > 1 || p.px < m.vis.x - 1 || p.px > m.vis.x + m.vis.w + 1 || p.py < m.vis.y - 1 || p.py > m.vis.y + m.vis.h + 1);
      ok(bad.length === 0, name + " bounding box fully inside the visible rect" + (bad.length ? " (worst: " + JSON.stringify(bad[0]) + ")" : ""));
    }
    ok(m.deckC.px >= m.vis.x && m.deckC.px <= m.vis.x + m.vis.w && m.deckC.py >= m.vis.y && m.deckC.py <= m.vis.y + m.vis.h,
      "deck centre inside the visible rect (got " + m.deckC.px.toFixed(0) + "," + m.deckC.py.toFixed(0) + ")");
    if (W === 1438) {
      const shot = await send("Page.captureScreenshot", { format: "png" });
      fs.writeFileSync("/tmp/cdfix-framed-1438x848.png", Buffer.from(shot.data, "base64"));
      console.log("  screenshot: /tmp/cdfix-framed-1438x848.png");
    }
  }
  console.log("\n" + pass + " pass, " + fail + " fail");
  if (failures.length) console.log("failures: " + failures.join(" | "));
  child.kill("SIGKILL");
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error("HARNESS ERROR", e); child.kill("SIGKILL"); process.exit(1); });
