#!/usr/bin/env node
/* STUDY WARP probe: forces a fine-pointer media environment, then checks
   (1) the gloss tab's computed border-radius, (2) the parallax hook,
   (3) --px/--py actually move on pointermove, (4) book tilt responds. */
"use strict";
const fs = require("fs"), path = require("path");
const { spawn } = require("child_process");
const ROOT = __dirname;
const MIME = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".svg": "image/svg+xml", ".mp4": "video/mp4", ".xml": "application/xml", ".txt": "text/plain", ".ico": "image/x-icon", ".woff2": "font/woff2" };
let FONTCSS = "";
try {
  FONTCSS = fs.readFileSync("/tmp/fonts/fonts.css", "utf8")
    .replace(/https:\/\/fonts\.gstatic\.com\/[^)]+/g, m => "http://site.local/__fonts/" + path.basename(m));
} catch (e) { console.log("no local font css:", e.message); }
const child = spawn("/opt/hatch/bin/hatch-chromium-sandbox",
  ["/opt/meta-chromium/chrome", "--headless=new", "--disable-gpu", "--no-proxy-server",
   "--remote-debugging-pipe", "--user-data-dir=/tmp/chr-warpprobe"],
  { stdio: ["ignore", "pipe", "pipe", "pipe", "pipe"] });
child.stderr.on("data", () => {});
const w = child.stdio[3], r = child.stdio[4];
let buf = Buffer.alloc(0), id = 0, sessionId = null; const pending = new Map();
const send = (method, params) => new Promise((res, rej) => { const i = ++id; pending.set(i, { res, rej }); const o = { id: i, method, params }; if (sessionId) o.sessionId = sessionId; w.write(JSON.stringify(o) + "\0"); });
function fulfill(p) {
  const u = new URL(p.request.url);
  let body = "", code = 200, ct = "text/plain";
  if (u.hostname === "fonts.googleapis.com") { body = Buffer.from(FONTCSS).toString("base64"); ct = "text/css"; }
  else if (u.hostname === "site.local" && u.pathname.startsWith("/__fonts/")) {
    try { const data = fs.readFileSync(path.join("/tmp/fonts", path.basename(u.pathname))); body = data.toString("base64"); ct = "font/woff2"; }
    catch (e) { code = 404; body = Buffer.from("nf").toString("base64"); }
  } else if (u.hostname === "site.local") {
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
(async () => {
  fs.mkdirSync("/tmp/chr-warpprobe", { recursive: true });
  await sleep(800);
  const targets = await send("Target.getTargets", {});
  const page = targets.targetInfos.find(t => t.type === "page");
  sessionId = (await send("Target.attachToTarget", { targetId: page.targetId, flatten: true })).sessionId;
  await send("Page.enable", {}); await send("Runtime.enable", {});
  await send("Fetch.enable", { patterns: [{ urlPattern: "*" }] });
  await send("Page.addScriptToEvaluateOnNewDocument", { source: `
    const origMM = window.matchMedia.bind(window);
    window.matchMedia = q => {
      if (q.includes("hover: hover")) return { matches: true, media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} };
      if (q.includes("prefers-reduced-motion")) return { matches: false, media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} };
      return origMM(q);
    };` });
  await send("Emulation.setDeviceMetricsOverride", { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false });
  await send("Page.navigate", { url: "http://site.local/study.html" });
  for (let i = 0; i < 40; i++) {
    const ready = await evalJs(`!!(document.querySelector(".chapter-title") && document.fonts && document.fonts.status === "loaded")`);
    if (ready) break; await sleep(400);
  }
  await sleep(1000);
  const base = await evalJs(`(() => {
    const gloss = document.querySelector(".chapter-gloss");
    const cs = getComputedStyle(gloss);
    return {
      radiusShorthand: cs.getPropertyValue("border-radius"),
      radiusTL: cs.getPropertyValue("border-top-left-radius"),
      warpHook: !!(window.__studyWarpTest && window.__studyWarpTest.parallax),
      openerPx: document.querySelector(".opener").style.getPropertyValue("--px")
    };
  })()`);
  console.log("BASE:", JSON.stringify(base, null, 2));
  /* pointer to the opener's top-left quadrant */
  const rect = await evalJs(`(() => { const r = document.querySelector(".opener").getBoundingClientRect(); return { x: r.left + r.width * 0.2, y: Math.max(10, r.top + r.height * 0.25) }; })()`);
  await send("Input.dispatchMouseEvent", { type: "mouseMoved", x: rect.x, y: rect.y });
  await sleep(600);
  const after = await evalJs(`(() => {
    const op = document.querySelector(".opener");
    return {
      px: op.style.getPropertyValue("--px"), py: op.style.getPropertyValue("--py"),
      sparkleTransform: getComputedStyle(op, "::after").getPropertyValue("transform"),
      glossTransform: getComputedStyle(document.querySelector(".chapter-gloss")).getPropertyValue("transform")
    };
  })()`);
  console.log("AFTER POINTERMOVE:", JSON.stringify(after, null, 2));
  /* book tilt: scroll stage into view, park pointer at its right edge */
  await evalJs(`(() => { document.querySelector(".book-stage").scrollIntoView({ block: "center" }); return true; })()`);
  await sleep(600);
  const tilt0 = await evalJs(`getComputedStyle(document.querySelector(".book-tilt")).getPropertyValue("transform")`);
  const br = await evalJs(`(() => { const r = document.querySelector(".book-stage").getBoundingClientRect(); return { x: r.left + r.width * 0.95, y: r.top + r.height * 0.5 }; })()`);
  await send("Input.dispatchMouseEvent", { type: "mouseMoved", x: br.x, y: br.y });
  await sleep(700);
  const tilt = await evalJs(`(() => { const st = document.querySelector(".book-stage");
    return { bx: st.style.getPropertyValue("--bx"), transform: getComputedStyle(document.querySelector(".book-tilt")).getPropertyValue("transform") }; })()`);
  console.log("BOOK TILT before:", tilt0);
  console.log("BOOK TILT after right-edge pointer:", JSON.stringify(tilt, null, 2));
  child.kill(); process.exit(0);
})().catch(e => { console.error("ERR", e.message); child.kill(); process.exit(1); });
