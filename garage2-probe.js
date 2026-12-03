#!/usr/bin/env node
/* quick probe: bounding boxes + computed facts for the tools strip */
"use strict";
const fs = require("fs"), path = require("path");
const { spawn } = require("child_process");
const ROOT = __dirname;
const MIME = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".jpg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".svg": "image/svg+xml", ".xml": "application/xml", ".woff2": "font/woff2" };
let FONTCSS = "";
try { FONTCSS = fs.readFileSync("/tmp/fonts/fonts.css", "utf8").replace(/https:\/\/fonts\.gstatic\.com\/[^)]+/g, m => "http://site.local/__fonts/" + path.basename(m)); } catch (e) {}
const child = spawn("/opt/hatch/bin/hatch-chromium-sandbox",
  ["/opt/meta-chromium/chrome", "--headless=new", "--disable-gpu", "--no-proxy-server",
   "--remote-debugging-pipe", "--user-data-dir=/tmp/chr-garage2p"],
  { stdio: ["ignore", "pipe", "pipe", "pipe", "pipe"] });
child.stderr.on("data", d => process.stderr.write("[chrome] " + d));
const w = child.stdio[3], r = child.stdio[4];
let buf = Buffer.alloc(0), id = 0, sessionId = null; const pending = new Map();
const send = (method, params) => new Promise((res, rej) => { const i = ++id; pending.set(i, { res, rej }); const o = { id: i, method, params }; if (sessionId) o.sessionId = sessionId; w.write(JSON.stringify(o) + "\0"); });
function fulfill(p) {
  const u = new URL(p.request.url);
  let body = "", code = 200, ct = "text/plain";
  if (u.hostname === "fonts.googleapis.com") { body = Buffer.from(FONTCSS).toString("base64"); ct = "text/css"; }
  else if (u.hostname === "site.local" && u.pathname.startsWith("/__fonts/")) {
    try { const d = fs.readFileSync(path.join("/tmp/fonts", path.basename(u.pathname))); body = d.toString("base64"); ct = "font/woff2"; } catch (e) { code = 404; body = Buffer.from("nf").toString("base64"); }
  } else if (u.hostname === "site.local") {
    let rel = decodeURIComponent(u.pathname); if (rel.endsWith("/")) rel += "index.html";
    try { const d = fs.readFileSync(path.join(ROOT, rel)); body = d.toString("base64"); ct = MIME[path.extname(rel).toLowerCase()] || "application/octet-stream"; } catch (e) { code = 404; body = Buffer.from("nf").toString("base64"); }
  } else { body = Buffer.from("").toString("base64"); ct = "text/css"; }
  send("Fetch.fulfillRequest", { requestId: p.requestId, responseCode: code, responseHeaders: [{ name: "Content-Type", value: ct }], body }).catch(() => {});
}
r.on("data", chunk => { buf = Buffer.concat([buf, chunk]); let idx;
  while ((idx = buf.indexOf(0)) >= 0) { const msg = buf.slice(0, idx).toString("utf8"); buf = buf.slice(idx + 1);
    if (!msg.trim()) continue; const m = JSON.parse(msg);
    if (m.id && pending.has(m.id)) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p.rej(new Error(JSON.stringify(m.error))) : p.res(m.result); }
    else if (m.method === "Fetch.requestPaused") fulfill(m.params); } });
async function evalJs(expr) { const out = await send("Runtime.evaluate", { expression: expr, returnByValue: true, awaitPromise: true });
  if (out.exceptionDetails) throw new Error(out.exceptionDetails.exception && out.exceptionDetails.exception.description); return out.result.value; }
const sleep = ms => new Promise(r2 => setTimeout(r2, ms));
(async () => {
  fs.mkdirSync("/tmp/chr-garage2p", { recursive: true });
  await sleep(800);
  const targets = await send("Target.getTargets", {});
  const page = targets.targetInfos.find(t => t.type === "page");
  sessionId = (await send("Target.attachToTarget", { targetId: page.targetId, flatten: true })).sessionId;
  await send("Page.enable", {}); await send("Runtime.enable", {}); await send("Fetch.enable", { patterns: [{ urlPattern: "*" }] });
  await send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 950, deviceScaleFactor: 1, mobile: false });
  await send("Page.navigate", { url: "http://site.local/story.html" });
  await sleep(2500);
  const facts = await evalJs(`(() => {
    const strip = document.querySelector(".gr-tools");
    const sr = strip.getBoundingClientRect();
    const kids = [];
    strip.querySelectorAll(":scope > *").forEach(el => {
      const b = el.getBoundingClientRect(); const cs = getComputedStyle(el);
      kids.push({ cls: el.getAttribute("class"), tag: el.tagName, x: Math.round(b.x - sr.x), y: Math.round(b.y - sr.y), w: Math.round(b.width), h: Math.round(b.height), bg: cs.backgroundColor, ml: cs.marginLeft, mr: cs.marginRight });
    });
    return { strip: { w: Math.round(sr.width), h: Math.round(sr.height) }, kids };
  })()`);
  console.log(JSON.stringify(facts, null, 1));
  const b2 = await evalJs(`(() => { const b = document.querySelector(".gr-tools").getBoundingClientRect();
    return { x: b.x, y: b.y, w: b.width, h: b.height }; })()`);
  const shot = await send("Page.captureScreenshot", { format: "png",
    clip: { x: Math.floor(b2.x), y: Math.floor(b2.y), width: Math.ceil(b2.w), height: Math.ceil(b2.h), scale: 1 } });
  fs.writeFileSync(path.join(ROOT, "garage2-audit-after", "probe-strip.png"), Buffer.from(shot.data, "base64"));
  console.log("strip shot saved");
  child.kill(); process.exit(0);
})().catch(e => { console.error("ERR", e.message); child.kill(); process.exit(1); });
