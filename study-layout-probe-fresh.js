#!/usr/bin/env node
/* STUDY LAYOUT probe, fresh-load supplement: forces a REAL document load
   for each deep link (via about:blank first, so the navigation is not a
   same-document hash jump), then captures the landing viewport. This is
   the path a shared/linked deep link actually takes. */
"use strict";
const fs = require("fs"), path = require("path");
const { spawn } = require("child_process");
const ROOT = __dirname;
const OUT = path.join(ROOT, "study-layout-captures");
const MIME = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".svg": "image/svg+xml", ".mp4": "video/mp4", ".xml": "application/xml", ".txt": "text/plain", ".ico": "image/x-icon", ".woff2": "font/woff2" };
let FONTCSS = "";
try {
  FONTCSS = fs.readFileSync("/tmp/fonts/fonts.css", "utf8")
    .replace(/https:\/\/fonts\.gstatic\.com\/[^)]+/g, m => "http://site.local/__fonts/" + path.basename(m));
} catch (e) { console.log("no local font css:", e.message); }
const child = spawn("/opt/hatch/bin/hatch-chromium-sandbox",
  ["/opt/meta-chromium/chrome", "--headless=new", "--disable-gpu", "--no-proxy-server",
   "--remote-debugging-pipe", "--user-data-dir=/tmp/chr-studylayout"],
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
async function shot(name) {
  const s = await send("Page.captureScreenshot", { format: "png" });
  fs.writeFileSync(path.join(OUT, name), Buffer.from(s.data, "base64"));
}
async function navClear() {
  for (let i = 0; i < 30; i++) {
    const v = await evalJs(`!!document.querySelector(".pop-veil")`).catch(() => false);
    if (v) {
      // NOTE: no Escape here — the study terminal's own keydown handler
      // treats Escape as "return to index", so an Escape dismissal would
      // bounce a deep-linked entry back to CONTENTS (probe artifact).
      // Button click only.
      await evalJs(`(() => { const v = document.querySelector(".pop-veil"); if (!v) return; const b = v.querySelector("button"); if (b) b.click(); })()`).catch(() => {});
      await sleep(300);
      await evalJs(`(() => { const v = document.querySelector(".pop-veil"); if (v) v.remove(); })()`).catch(() => {});
      break;
    }
    await sleep(200);
  }
  await sleep(500);
}
(async () => {
  const targets = await send("Target.getTargets");
  const page = targets.targetInfos.find(t => t.type === "page");
  const att = await send("Target.attachToTarget", { targetId: page.targetId, flatten: true });
  sessionId = att.sessionId;
  await send("Page.enable"); await send("Fetch.enable", { patterns: [{ urlPattern: "*" }] });
  const out = {};
  for (const [wd, ht, hash, name] of [
    [390, 844, "#entry-book", "after-390-book-fresh-view.png"],
    [390, 844, "#entry-offtheclock", "after-390-offtheclock-fresh-view.png"],
    [1440, 900, "#entry-book", "after-1440-book-fresh-view.png"]
  ]) {
    await send("Emulation.setDeviceMetricsOverride", { width: wd, height: ht, deviceScaleFactor: 1, mobile: wd < 500 });
    await send("Page.navigate", { url: "about:blank" });
    await sleep(400);
    await send("Page.navigate", { url: "http://site.local/study.html" + hash });
    await sleep(2600);
    await navClear();
    out[name] = await evalJs(`(() => { const tb = document.querySelector(".screen-view:not([hidden]) .term-back"); const h = document.querySelector(".screen-view:not([hidden]) h3"); return { scrollY: Math.round(window.scrollY), backTop: tb ? Math.round(tb.getBoundingClientRect().top) : null, h3Top: h ? Math.round(h.getBoundingClientRect().top) : null, navPos: getComputedStyle(document.querySelector(".site-nav")).position }; })()`);
    await shot(name);
  }
  fs.writeFileSync(path.join(OUT, "facts-fresh.json"), JSON.stringify(out, null, 1));
  console.log(JSON.stringify(out));
  child.kill();
  process.exit(0);
})().catch(e => { console.error(e); child.kill(); process.exit(1); });
