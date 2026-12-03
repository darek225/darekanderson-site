#!/usr/bin/env node
/* CD FRAMING HARNESS (2026-12-02) — proves the 3D room frames its
   furniture inside the UNOCCLUDED canvas rect at real desktop
   viewports. CD-PANEL UPDATE (same day): the DOM deck bar and
   side panel are deleted (controls are an in-scene panel now),
   so the unoccluded rect is the full canvas below the kit nav,
   and the fit boxes include the panel itself. The harness also
   exercises the panel: tab switch, album load via a library row,
   texture updates on track change, and the camera focus/unfocus
   flight. Serves this repo + a local three.js mirror to the
   sandboxed Chromium through Fetch interception (the sandbox
   browser has no network), boots cds.html, then projects the
   deck/tower/credenza/lamp/speaker/panel bounding boxes through
   the live camera (window.__cdr3dTest) and asserts every corner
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
const VIEWPORTS = process.argv[2]
  ? process.argv[2].split(",").map((s) => s.split("x").map(Number))
  : [[1366, 768], [1438, 848], [1600, 1000], [1920, 1080], [2560, 1080]];
let pass = 0, fail = 0; const failures = [];
function ok(cond, label) { if (cond) { pass++; console.log("  PASS " + label); } else { fail++; failures.push(label); console.log("  FAIL " + label); } }

fs.mkdirSync("/tmp/chr-cdfh", { recursive: true });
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
      const boxes = { deck: T.fitBoxes.deck, tower: T.fitBoxes.tower, credenza: T.fitBoxes.credenza, lamp: T.fitBoxes.lamp, panel: T.fitBoxes.panel, speakerL: T.fitBoxes.speakers[0], speakerR: T.fitBoxes.speakers[1] };
      const proj = {};
      for (const [k, b] of Object.entries(boxes)) proj[k] = T.projectBox(b);
      return { stage: { x: sr.x, y: sr.y, w: sr.width, h: sr.height }, canvas: { x: cr.x, y: cr.y, w: cr.width, h: cr.height },
        vis, proj, deckC: T.boxCenterPx(T.fitBoxes.deck), plain: T.boxes(),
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
    ok(m.vis.x === 0 && m.vis.w === W && m.vis.h >= H - 130,
      "visible rect is the full canvas below the nav only (got x" + m.vis.x + " y" + m.vis.y + " " + m.vis.w + "x" + m.vis.h + ")");
    /* CD-R3 geometry: the panel (moved right) must clear every
       piece of furniture; the new stack must stand on the floor
       and OUTSIDE the credenza (the old towers were inside it) */
    const ov = (a, b) => a.min.x < b.max.x && a.max.x > b.min.x && a.min.y < b.max.y && a.max.y > b.min.y && a.min.z < b.max.z && a.max.z > b.min.z;
    for (const [nm, b] of [["deck", m.plain.deck], ["lamp", m.plain.lamp], ["tower", m.plain.tower], ["left main", m.plain.speakers[0]], ["right main", m.plain.speakers[1]], ["sub", m.plain.sub]])
      ok(!ov(m.plain.panel, b), "panel box clears the " + nm);
    ok(Math.abs(m.plain.speakers[0].min.y) < 0.05 && Math.abs(m.plain.speakers[1].min.y) < 0.05,
      "both mains stand on the floor (min.y " + m.plain.speakers[0].min.y.toFixed(2) + "/" + m.plain.speakers[1].min.y.toFixed(2) + ")");
    ok(!ov(m.plain.speakers[0], m.plain.credenza) && !ov(m.plain.speakers[1], m.plain.credenza),
      "mains clear the credenza (not inside the table)");
    ok(Math.abs(m.plain.sub.min.y) < 0.05, "sub stands on the floor (min.y " + m.plain.sub.min.y.toFixed(2) + ")");
    ok(!ov(m.plain.library, m.plain.credenza), "library hutch rests on the credenza top (no volume intersection)");

    if (W === 1438) {
      console.log("== panel interactions @1438x848");
      const roomShot = await send("Page.captureScreenshot", { format: "png" });
      fs.writeFileSync("/tmp/cd-r3-room-1438.png", Buffer.from(roomShot.data, "base64"));
      console.log("  screenshot: /tmp/cd-r3-room-1438.png (room with the R3 stack)");
      const P0 = await evalJs("({v: window.__cdr3dTest.panel.textureVersion(), page: window.__cdr3dTest.panel.page(), mode: window.__cdr3dTest.panel.mode()})");
      ok(P0.v >= 1 && P0.page === "tracks" && P0.mode === "room", "panel booted on TRACKS in room mode (v" + P0.v + ")");
      // switch to LIBRARY via its tab button UV
      await evalJs("(() => { const c = window.__cdr3dTest.panel.buttonCenterUV('tab:library'); return window.__cdr3dTest.panel.clickUV(c.u, c.v); })()");
      const pg = await evalJs("window.__cdr3dTest.panel.page()");
      ok(pg === "library", "LIBRARY tab switches the panel page");
      // pager: page 2 of the library lists different albums
      const firstRowP1 = await evalJs("window.__cdr3dTest.panel.hitIds().find(id => id.indexOf('album:') === 0) || ''");
      await evalJs("(() => { const c = window.__cdr3dTest.panel.buttonCenterUV('page:library:1'); return window.__cdr3dTest.panel.clickUV(c.u, c.v); })()");
      await new Promise(r2 => setTimeout(r2, 400));
      const firstRowP2 = await evalJs("window.__cdr3dTest.panel.hitIds().find(id => id.indexOf('album:') === 0) || ''");
      ok(!!firstRowP1 && !!firstRowP2 && firstRowP1 !== firstRowP2, "library pager advances (" + firstRowP1 + " -> " + firstRowP2 + ")");
      await evalJs("(() => { const c = window.__cdr3dTest.panel.buttonCenterUV('page:library:-1'); return window.__cdr3dTest.panel.clickUV(c.u, c.v); })()");
      await new Promise(r2 => setTimeout(r2, 400));
      // the tab click also starts the focus flight; let it finish, then fly back
      for (let i = 0; i < 20; i++) { await new Promise(r2 => setTimeout(r2, 500)); if (await evalJs("window.__cdr3dTest.panel.mode()") === "panel") break; }
      ok(await evalJs("window.__cdr3dTest.panel.mode()") === "panel", "panel click flies the camera to face the panel");
      await new Promise(r2 => setTimeout(r2, 700));
      const panelShot = await send("Page.captureScreenshot", { format: "png" });
      fs.writeFileSync("/tmp/cd-r3-panel-1438.png", Buffer.from(panelShot.data, "base64"));
      console.log("  screenshot: /tmp/cd-r3-panel-1438.png (focused panel, legibility proof)");
      const vBefore = await evalJs("window.__cdr3dTest.panel.textureVersion()");
      // load the first library album by clicking its row
      const rowId = await evalJs("window.__cdr3dTest.panel.hitIds().find(id => id.indexOf('album:') === 0) || ''");
      ok(!!rowId, "library lists album rows (" + rowId + ")");
      await evalJs("(() => { const c = window.__cdr3dTest.panel.buttonCenterUV(" + JSON.stringify(rowId) + "); return window.__cdr3dTest.panel.clickUV(c.u, c.v); })()");
      let loaded = -1;
      for (let i = 0; i < 90 && loaded < 0; i++) { await new Promise(r2 => setTimeout(r2, 500)); loaded = await evalJs("window.__cdr3dTest.panel.loadedIndex()"); }
      ok(loaded >= 0, "library row click loads the album (loadedIndex " + loaded + ")");
      ok(await evalJs("window.__cdr3dTest.panel.page()") === "tracks", "loading an album switches the panel to its TRACKS");
      // transport NEXT from the panel advances the track (wrapping
      // on the 1-track featured disc is correct core behavior)
      const snap0 = await evalJs("window.__cdr3dTest.panel.snapshot()");
      let vAfter = vBefore;
      if (!snap0.album) { ok(false, "NEXT advances the track (no album loaded to advance)"); }
      else {
        await evalJs("(() => { const c = window.__cdr3dTest.panel.buttonCenterUV('t:next'); return window.__cdr3dTest.panel.clickUV(c.u, c.v); })()");
        await new Promise(r2 => setTimeout(r2, 700));
        const ti1 = await evalJs("window.__cdr3dTest.panel.snapshot().trackIndex");
        vAfter = await evalJs("window.__cdr3dTest.panel.textureVersion()");
        const wantTi = (snap0.trackIndex + 1) % snap0.album.tracks.length;
        ok(ti1 === wantTi, "NEXT advances the track (trackIndex " + snap0.trackIndex + " -> " + ti1 + " of " + snap0.album.tracks.length + ")");
      }
      ok(vAfter > vBefore, "panel texture redraws on state change (v" + vBefore + " -> v" + vAfter + ")");
      // ROOM button flies back
      await evalJs("(() => { const c = window.__cdr3dTest.panel.buttonCenterUV('t:room'); return window.__cdr3dTest.panel.clickUV(c.u, c.v); })()");
      for (let i = 0; i < 20; i++) { await new Promise(r2 => setTimeout(r2, 500)); if (await evalJs("window.__cdr3dTest.panel.mode()") === "room") break; }
      ok(await evalJs("window.__cdr3dTest.panel.mode()") === "room", "ROOM button flies the camera back to the room view");
      // background click focuses again
      await evalJs("window.__cdr3dTest.panel.clickUV(0.03, 0.985)");
      for (let i = 0; i < 20; i++) { await new Promise(r2 => setTimeout(r2, 500)); if (await evalJs("window.__cdr3dTest.panel.mode()") === "panel") break; }
      ok(await evalJs("window.__cdr3dTest.panel.mode()") === "panel", "panel background click focuses the camera");
      await evalJs("window.__cdr3dTest.panel.unfocus()");
      for (let i = 0; i < 20; i++) { await new Promise(r2 => setTimeout(r2, 500)); if (await evalJs("window.__cdr3dTest.panel.mode()") === "room") break; }

      console.log("== speaker cones @1438x848 (CD-R3)");
      const coneRest = await evalJs("window.__cdr3dTest.cones.state()");
      ok(coneRest.every(d => Math.abs(d.z) < 0.005), "cones rest on their baffles with no drive (" + coneRest.map(d => d.kind + ":" + d.z.toFixed(3)).join(" ") + ")");
      await evalJs("window.__cdr3dTest.cones.drive(1, 1, 1)");
      await new Promise(r2 => setTimeout(r2, 1100));
      const coneOn = await evalJs("window.__cdr3dTest.cones.state()");
      const coneShot = await send("Page.captureScreenshot", { format: "png" });
      fs.writeFileSync("/tmp/cd-r3-cones-on.png", Buffer.from(coneShot.data, "base64"));
      console.log("  screenshot: /tmp/cd-r3-cones-on.png (cones driven)");
      const dzOf = (kind) => Math.max(...coneOn.filter(d => d.kind === kind).map((d, i) => d.z - coneRest.filter(x => x.kind === kind)[i].z));
      const dzSub = dzOf("sub"), dzWoofer = dzOf("woofer"), dzMid = dzOf("mid");
      ok(dzSub > 0.08, "sub cone travels on drive (" + dzSub.toFixed(3) + " of 0.16 max)");
      ok(dzWoofer > 0.04 && dzWoofer < dzSub, "woofer cone travels, less than the sub (" + dzWoofer.toFixed(3) + " of 0.10 max)");
      ok(dzMid > 0.003 && dzMid < dzWoofer, "mid cone travels, least of all (" + dzMid.toFixed(3) + " of 0.04 max)");
      await evalJs("window.__cdr3dTest.cones.drive(0, 0, 0)");
      /* poll for the settle: the loop clamps dt at 0.05/frame, so
         under SwiftShader's few-fps the release takes longer in
         wall-clock than the 1.2s a real GPU needs — wait for the
         state, not a fixed delay */
      let coneOff = await evalJs("window.__cdr3dTest.cones.state()");
      for (let i = 0; i < 40 && !coneOff.every(d => Math.abs(d.z) < 0.02); i++) { await new Promise(r2 => setTimeout(r2, 500)); coneOff = await evalJs("window.__cdr3dTest.cones.state()"); }
      ok(coneOff.every(d => Math.abs(d.z) < 0.02), "cones settle back to rest when the drive stops");

      console.log("== library @1438x848 (CD-R3)");
      ok(await evalJs("window.__cdr3dTest.library.count()") === 26, "library shelves all 26 albums as covers");
      await evalJs("window.__cdr3dTest.library.open()");
      for (let i = 0; i < 24; i++) { await new Promise(r2 => setTimeout(r2, 500)); if (await evalJs("window.__cdr3dTest.library.mode()") === "library") break; }
      ok(await evalJs("window.__cdr3dTest.library.mode()") === "library", "library camera flight lands on the bookcase");
      await new Promise(r2 => setTimeout(r2, 700));
      const libShot = await send("Page.captureScreenshot", { format: "png" });
      fs.writeFileSync("/tmp/cd-r3-library-1438.png", Buffer.from(libShot.data, "base64"));
      console.log("  screenshot: /tmp/cd-r3-library-1438.png (library open, 26 covers)");
      const covers = await evalJs("window.__cdr3dTest.library.covers()");
      const loadedNow = await evalJs("window.__cdr3dTest.library.loadedIndex()");
      const pickIdx = covers[covers.length - 1] === loadedNow ? covers[0] : covers[covers.length - 1];
      await evalJs("window.__cdr3dTest.library.clickCover(" + pickIdx + ")");
      let libLoaded = -1;
      for (let i = 0; i < 60 && libLoaded !== pickIdx; i++) { await new Promise(r2 => setTimeout(r2, 500)); libLoaded = await evalJs("window.__cdr3dTest.library.loadedIndex()"); }
      ok(libLoaded === pickIdx, "cover click loads its album into the deck (album " + pickIdx + ")");
      for (let i = 0; i < 24; i++) { await new Promise(r2 => setTimeout(r2, 500)); if (await evalJs("window.__cdr3dTest.library.mode()") === "room") break; }
      ok(await evalJs("window.__cdr3dTest.library.mode()") === "room", "cover click flies the camera back to the room");
    }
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
