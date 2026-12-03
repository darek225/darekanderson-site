#!/usr/bin/env node
/* Tank window capture + interaction proof: serves this worktree to sandboxed
   Chromium via Fetch interception, screenshots the tank band at desktop +
   390px portrait, and proves click-feed / dblclick-startle land on the canvas
   through the frame via real CDP mouse events + window.__tankTest state.
   Usage: node tank-window-capture.js <label>   (label = before | after) */
"use strict";
const fs = require("fs"), path = require("path");
const { spawn } = require("child_process");
const ROOT = __dirname;
const LABEL = process.argv[2] || "after";
const OUT = path.join(ROOT, "tank-window-captures");
fs.mkdirSync(OUT, { recursive: true });
const MIME = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".svg": "image/svg+xml", ".mp4": "video/mp4", ".xml": "text/xml", ".txt": "text/plain", ".ico": "image/x-icon" };

const child = spawn("/opt/hatch/bin/hatch-chromium-sandbox",
  ["/opt/meta-chromium/chrome", "--headless=new", "--disable-gpu", "--no-proxy-server",
   "--enable-unsafe-swiftshader", "--remote-debugging-pipe", "--user-data-dir=/tmp/chr-tankwin"],
  { stdio: ["ignore", "pipe", "pipe", "pipe", "pipe"] });
child.stderr.on("data", () => {});
const w = child.stdio[3], r = child.stdio[4];
let buf = Buffer.alloc(0), id = 0, sessionId = null; const pending = new Map();
const send = (method, params) => new Promise((res, rej) => { const i = ++id; pending.set(i, { res, rej }); const o = { id: i, method, params }; if (sessionId) o.sessionId = sessionId; w.write(JSON.stringify(o) + "\0"); });
function fulfill(p) {
  const u = new URL(p.request.url);
  let body = "", code = 200, ct = "text/plain";
  if (u.hostname === "site.local") {
    let rel = decodeURIComponent(u.pathname); if (rel.endsWith("/")) rel += "index.html";
    try { const data = fs.readFileSync(path.join(ROOT, rel)); body = data.toString("base64"); ct = MIME[path.extname(rel).toLowerCase()] || "application/octet-stream"; }
    catch (e) { code = 404; body = Buffer.from("nf").toString("base64"); }
  } else { body = Buffer.from("").toString("base64"); ct = "text/css"; }
  send("Fetch.fulfillRequest", { requestId: p.requestId, responseCode: code, responseHeaders: [{ name: "Content-Type", value: ct }], body }).catch(() => {});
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
const sleep = ms => new Promise(r2 => setTimeout(r2, ms));
async function shot(name, clip) {
  const params = { format: "png" };
  if (clip) { params.clip = clip; params.captureBeyondViewport = true; }
  const s = await send("Page.captureScreenshot", params);
  fs.writeFileSync(path.join(OUT, name), Buffer.from(s.data, "base64"));
}
async function mouse(x, y, type, opts) {
  await send("Input.dispatchMouseEvent", Object.assign({ type, x, y, button: "left", buttons: 1, clickCount: 1 }, opts || {}));
}

const FACTS = `(() => {
  const g = (sel, props) => { const el = document.querySelector(sel); if (!el) return null;
    const cs = getComputedStyle(el); const o = { rect: el.getBoundingClientRect().toJSON() };
    props.forEach(p => o[p] = cs.getPropertyValue(p)); return o; };
  const cv = document.querySelector("#tank-canvas");
  const r = cv.getBoundingClientRect();
  const elAt = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
  const after = getComputedStyle(document.querySelector(".tank-wrap"), "::after");
  return {
    scrollW: document.documentElement.scrollWidth, innerW: window.innerWidth,
    docOverflow: document.documentElement.scrollWidth - window.innerWidth,
    frame: g(".tank-frame", ["background-image", "box-shadow", "padding-top", "border-top-width"]),
    wrap: g(".tank-wrap", ["box-shadow", "max-width"]),
    wrapAfter: { content: after.content, display: after.display, backgroundImage: (after.backgroundImage || "").slice(0, 80) },
    glass: g(".tank-glass", ["box-shadow", "background-image"]),
    rivets: g(".tank-rivets", ["background-image"]),
    hint: g(".tank-hint", ["color"]),
    hintText: document.querySelector(".tank-hint").textContent,
    centerEl: elAt ? (elAt.id || elAt.className || elAt.tagName) : null,
    tankState: window.__tankTest ? { fish: window.__tankTest.fish(), pellets: window.__tankTest.state().pellets.length } : null
  };
})()`;

(async () => {
  fs.mkdirSync("/tmp/chr-tankwin", { recursive: true });
  await sleep(800);
  const targets = await send("Target.getTargets", {});
  const page = targets.targetInfos.find(t => t.type === "page");
  sessionId = (await send("Target.attachToTarget", { targetId: page.targetId, flatten: true })).sessionId;
  await send("Page.enable", {}); await send("Runtime.enable", {});
  await send("Fetch.enable", { patterns: [{ urlPattern: "*" }] });
  /* suppress the first-visit welcome popup deterministically (kit.js gates it
     on sessionStorage "w2-welcome", opened 1.1 s after load) */
  await send("Page.addScriptToEvaluateOnNewDocument",
    { source: "try{sessionStorage.setItem('w2-welcome','1');}catch(e){}" });

  const report = {};
  for (const vp of [{ name: "desktop", width: 1280, height: 800, mobile: false },
                    { name: "portrait", width: 390, height: 844, mobile: true }]) {
    await send("Emulation.setDeviceMetricsOverride", { width: vp.width, height: vp.height, deviceScaleFactor: 1, mobile: vp.mobile });
    await send("Page.navigate", { url: "http://site.local/index.html" });
    for (let i = 0; i < 40; i++) {
      const ready = await evalJs(`(() => !!(window.__tankTest && document.querySelector("#tank-canvas")))()`);
      if (ready) break;
      await sleep(500);
    }
    await sleep(800);
    await evalJs(`(() => { const x = document.querySelector(".pop-x"); if (x) x.click(); const v = document.querySelector(".pop-veil"); if (v) v.remove(); return true; })()`);
    /* scroll until the canvas centre is actually hit-testable in the viewport */
    for (let i = 0; i < 6; i++) {
      await evalJs(`(() => { document.querySelector("#tank").scrollIntoView({ block: "center" }); return true; })()`);
      await sleep(600);
      const hit = await evalJs(`(() => { const r = document.querySelector("#tank-canvas").getBoundingClientRect();
        const el = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
        return el ? (el.id || el.className) : null; })()`);
      if (hit === "tank-canvas") break;
    }
    await sleep(1200); /* let the sim swim + render frames */

    const facts = await evalJs(FACTS);
    report[vp.name] = { facts };
    await shot(LABEL + "-" + vp.name + ".png");
    /* tight clip of the tank region at 2x for frame detail */
    const rect = facts.wrap.rect;
    await shot(LABEL + "-" + vp.name + "-clip.png",
      { x: Math.max(0, rect.x - 60), y: Math.max(0, rect.y - 60), width: Math.min(vp.width, rect.width + 120), height: rect.height + 120, scale: 1 });

    if (vp.name === "desktop") {
      /* --- interaction proof: real mouse events through the frame --- */
      const liveRect = await evalJs(`(() => document.querySelector("#tank-canvas").getBoundingClientRect().toJSON())()`);
      const cx = liveRect.x + liveRect.width / 2, cy = liveRect.y + liveRect.height / 2;
      const before = await evalJs(`(() => window.__tankTest.state().pellets.length)()`);
      await mouse(cx, cy, "mousePressed"); await mouse(cx, cy, "mouseReleased", { buttons: 0 });
      await sleep(900);
      const afterFeed = await evalJs(`(() => window.__tankTest.state().pellets.length)()`);
      await shot(LABEL + "-desktop-fed.png");
      /* startle proof: fishtank treats a 2nd pointerdown within 230 ms as a
         startle and CANCELS the pending feed. CDP dispatch latency under
         SwiftShader exceeds that window, so the pair is dispatched as
         synthetic PointerEvents on the canvas (same listener, exact timing);
         the real-event path is already proven by the CDP feed click above
         and elementFromPoint === canvas. Pellets must not increase; the
         fastest fish's speed must spike. */
      const speeds = async () => {
        const a = await evalJs(`(() => window.__tankTest.state().fish.map(f => [f[0], f[1], f[2]]))()`);
        await sleep(250);
        const b = await evalJs(`(() => window.__tankTest.state().fish.map(f => [f[0], f[1], f[2]]))()`);
        const ds = b.map((p, i) => Math.hypot(p[0] - a[i][0], p[1] - a[i][1], p[2] - a[i][2]) / 0.25);
        return { mean: ds.reduce((s, v) => s + v, 0) / ds.length, max: Math.max.apply(null, ds) };
      };
      const base = await speeds();
      const pelletsPreDbl = await evalJs(`(() => window.__tankTest.state().pellets.length)()`);
      const logCount = async () => await evalJs(`(() => { const L = window.__tankTest.log();
        return { feed: L.filter(x => x === "feed").length, startle: L.filter(x => x === "startle").length }; })()`);
      const logPre = await logCount();
      await evalJs(`(() => { const cv = document.querySelector("#tank-canvas"); const r = cv.getBoundingClientRect();
        const mk = () => new PointerEvent("pointerdown", { clientX: r.left + r.width / 2, clientY: r.top + r.height / 2, bubbles: true, pointerId: 1 });
        cv.dispatchEvent(mk()); return new Promise(res => setTimeout(() => { cv.dispatchEvent(mk()); res(true); }, 80)); })()`);
      const burst = await speeds();
      await sleep(400);
      const pelletsPostDbl = await evalJs(`(() => window.__tankTest.state().pellets.length)()`);
      const logPost = await logCount();
      await shot(LABEL + "-desktop-startled.png");
      report.desktop.interaction = { pelletsBefore: before, pelletsAfterFeed: afterFeed,
        baseMean: +base.mean.toFixed(2), baseMax: +base.max.toFixed(2),
        burstMean: +burst.mean.toFixed(2), burstMax: +burst.max.toFixed(2),
        pelletsPreDbl, pelletsPostDbl, logPre, logPost };
      /* --- arrival state: :target glow check (pass 250 interaction) --- */
      await evalJs(`(() => { location.hash = "tank"; return true; })()`);
      await sleep(700);
      const targetShadow = await evalJs(`(() => getComputedStyle(document.querySelector(".tank-wrap")).boxShadow)()`);
      report.desktop.targetWrapShadow = targetShadow;
      await shot(LABEL + "-desktop-target.png");
      await evalJs(`(() => { history.pushState(null, "", location.pathname); return true; })()`);
    }
    console.log(vp.name + ": overflow=" + facts.docOverflow + " centerEl=" + facts.centerEl +
      " fish=" + (facts.tankState && facts.tankState.fish) + " wrapShadow=" + JSON.stringify(facts.wrap.boxShadow));
  }
  fs.writeFileSync(path.join(OUT, LABEL + "-facts.json"), JSON.stringify(report, null, 2));
  console.log("interaction:", JSON.stringify(report.desktop.interaction));
  console.log("target wrap shadow:", report.desktop.targetWrapShadow);
  console.log("captures written to " + OUT);
  child.kill();
  process.exit(0);
})().catch(e => { console.error("ERR", e.message); child.kill(); process.exit(1); });
