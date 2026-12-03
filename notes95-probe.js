#!/usr/bin/env node
"use strict";
const fs = require("fs"), path = require("path");
const { spawn } = require("child_process");
const ROOT = __dirname;
const MIME = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".jpg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".svg": "image/svg+xml", ".mp4": "video/mp4", ".xml": "text/xml", ".ico": "image/x-icon" };
fs.mkdirSync("/tmp/chr-n95-probe", { recursive: true });
const child = spawn("/opt/hatch/bin/hatch-chromium-sandbox",
  ["/opt/meta-chromium/chrome", "--headless=new", "--disable-gpu", "--no-proxy-server",
   "--remote-debugging-pipe", "--user-data-dir=/tmp/chr-n95-probe"],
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
  if (out.exceptionDetails) throw new Error("eval: " + (out.exceptionDetails.exception && out.exceptionDetails.exception.description));
  return out.result.value;
}
const sleep = ms => new Promise(r2 => setTimeout(r2, ms));
(async () => {
  await sleep(800);
  const targets = await send("Target.getTargets", {});
  sessionId = (await send("Target.attachToTarget", { targetId: targets.targetInfos.find(t => t.type === "page").targetId, flatten: true })).sessionId;
  await send("Page.enable", {}); await send("Runtime.enable", {});
  await send("Fetch.enable", { patterns: [{ urlPattern: "*" }] });
  await send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await send("Page.navigate", { url: "http://site.local/notes.html" });
  await sleep(2200);
  const out = await evalJs(`(() => {
    document.getElementById("n95-start-btn").click();
    const menu = document.getElementById("n95-start-menu");
    const badge = document.querySelector(".p3-orbit");
    const mr = menu.getBoundingClientRect(), br = badge ? badge.getBoundingClientRect() : null;
    const cs = el => { const c = getComputedStyle(el); return { z: c.zIndex, pos: c.position, parent: el.parentElement.className || el.parentElement.tagName }; };
    const cx = Math.max(mr.left, br ? br.left : 0) + 20, cy = Math.min(mr.bottom, br ? br.bottom : 0) - 10;
    const hit = document.elementFromPoint(cx, cy);
    return { menu: cs(menu), menuRect: { l: mr.left, b: mr.bottom, w: mr.width, h: mr.height },
             badge: badge ? cs(badge) : null, badgeRect: br ? { l: br.left, b: br.bottom, w: br.width } : null,
             hitAtOverlap: hit ? (hit.className.baseVal !== undefined ? hit.tagName : hit.className || hit.tagName) : null,
             hitChain: (() => { let e = hit, s = []; while (e && s.length < 5) { s.push(e.tagName + "." + (typeof e.className === "string" ? e.className : "")); e = e.parentElement; } return s; })() };
  })()`);
  console.log(JSON.stringify(out, null, 2));
  child.kill(); process.exit(0);
})().catch(e => { console.error("PROBE FAIL", e.message); child.kill(); process.exit(1); });
