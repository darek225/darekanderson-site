#!/usr/bin/env node
/* Search Aqua contrast probe: renders search.html?q=dowser at desktop,
   saves a screenshot + the rects/computed colors of every text-bearing
   element, for search-aqua-contrast.py to score (p99 backdrop method). */
"use strict";
const fs = require("fs"), path = require("path");
const { spawn } = require("child_process");
const ROOT = __dirname;
const OUT = path.join(ROOT, "search-aqua-captures");
fs.mkdirSync(OUT, { recursive: true });
const MIME = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".svg": "image/svg+xml", ".mp4": "video/mp4", ".xml": "text/xml", ".txt": "text/plain", ".ico": "image/x-icon" };
const child = spawn("/opt/hatch/bin/hatch-chromium-sandbox",
  ["/opt/meta-chromium/chrome", "--headless=new", "--disable-gpu", "--no-proxy-server",
   "--remote-debugging-pipe", "--user-data-dir=/tmp/chr-saqc"],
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

const PROBE = `(() => {
  const one = sel => document.querySelector(sel);
  const info = sel => { const el = one(sel); if (!el) return null;
    const b = el.getBoundingClientRect(); const cs = getComputedStyle(el);
    return { rect: { x: b.x, y: b.y, width: b.width, height: b.height }, color: cs.color, fontSize: cs.fontSize, fontWeight: cs.fontWeight }; };
  const mq = one(".kit-marquee");
  const trect = sel => { const el = one(sel); if (!el) return null;
    const node = Array.prototype.find.call(el.childNodes, n => n.nodeType === 3 && n.textContent.trim());
    if (!node) return null;
    const rg = document.createRange(); rg.selectNodeContents(node);
    const b = rg.getBoundingClientRect();
    return { x: b.x, y: b.y, width: b.width, height: b.height }; };
  const out = {
    h1: info(".chapter-title"), gloss: info(".chapter-gloss"), entryNo: info(".entry-no"),
    label: info(".search-label"), input: info(".search-input"), btn: info(".search-btn"),
    status: info("#search-status"), hint: info(".search-hint"),
    kind: info(".sr-item .sr-kind"), crumb: info(".sr-item .sr-crumb"),
    title: info(".sr-item .sr-title a"), excerpt: info(".sr-item .sr-excerpt"),
    proj: info(".sr-item .sr-proj"), navBrand: info(".nav-brand"), navLink: info(".nav-link"),
    marquee: mq ? { rect: (() => { const b = mq.getBoundingClientRect(); return { x: b.x, y: b.y, width: b.width, height: b.height }; })(),
      color: getComputedStyle(mq).color,
      bColor: mq.querySelector("b") ? getComputedStyle(mq.querySelector("b")).color : null } : null
  };
  const bt = trect(".search-btn"); if (out.btn && bt) out.btn.textRect = bt;
  const kt = trect(".sr-item .sr-kind"); if (out.kind && kt) out.kind.textRect = kt;
  if (out.marquee) { const mt = trect(".kit-marquee"); if (mt) out.marquee.textRect = mt; }
  return out;
})()`;

(async () => {
  fs.mkdirSync("/tmp/chr-saqc", { recursive: true });
  await sleep(800);
  const targets = await send("Target.getTargets", {});
  const page = targets.targetInfos.find(t => t.type === "page");
  sessionId = (await send("Target.attachToTarget", { targetId: page.targetId, flatten: true })).sessionId;
  await send("Page.enable", {}); await send("Runtime.enable", {});
  await send("Fetch.enable", { patterns: [{ urlPattern: "*" }] });
  await send("Emulation.setDeviceMetricsOverride", { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false });
  await send("Page.navigate", { url: "http://site.local/search.html?q=dowser" });
  for (let i = 0; i < 40; i++) {
    if (await evalJs(`(() => document.querySelectorAll(".sr-item").length > 0)()`)) break;
    await sleep(400);
  }
  /* Contrast pass scores the static design: hide the transient front-glass
     bubbles (50%-opacity decoration that drifts over text for a second at
     a time and never rests there). Report captures keep them. */
  await evalJs(`(() => { const s = document.createElement("style"); s.textContent = ".aqua-front{display:none!important}"; document.head.appendChild(s); })()`);
  await sleep(900);
  const data = await evalJs(PROBE);
  fs.writeFileSync(path.join(OUT, "contrast-rects.json"), JSON.stringify(data, null, 2));
  const shot = await send("Page.captureScreenshot", { format: "png" });
  fs.writeFileSync(path.join(OUT, "contrast-shot.png"), Buffer.from(shot.data, "base64"));
  /* proj state: a field-note query whose results carry .sr-proj lines */
  await evalJs(`(() => { const i = document.querySelector(".search-input"); i.value = "blender"; i.dispatchEvent(new Event("input", { bubbles: true })); })()`);
  for (let i = 0; i < 40; i++) {
    if (await evalJs(`(() => !!document.querySelector(".sr-proj"))()`)) break;
    await sleep(400);
  }
  await sleep(600);
  const pdata = await evalJs(PROBE);
  fs.writeFileSync(path.join(OUT, "contrast-rects-proj.json"), JSON.stringify({ proj: pdata.proj }, null, 2));
  const pshot = await send("Page.captureScreenshot", { format: "png" });
  fs.writeFileSync(path.join(OUT, "contrast-shot-proj.png"), Buffer.from(pshot.data, "base64"));
  /* empty state: the hint lives here, in-viewport */
  await send("Page.navigate", { url: "http://site.local/search.html" });
  for (let i = 0; i < 40; i++) {
    if (await evalJs(`(() => !!document.querySelector(".kit-marquee"))()`)) break;
    await sleep(400);
  }
  await evalJs(`(() => { const s = document.createElement("style"); s.textContent = ".aqua-front{display:none!important}"; document.head.appendChild(s); })()`);
  await sleep(900);
  const edata = await evalJs(PROBE);
  fs.writeFileSync(path.join(OUT, "contrast-rects-empty.json"), JSON.stringify(edata, null, 2));
  const eshot = await send("Page.captureScreenshot", { format: "png" });
  fs.writeFileSync(path.join(OUT, "contrast-shot-empty.png"), Buffer.from(eshot.data, "base64"));
  console.log("probe saved");
  child.kill(); process.exit(0);
})().catch(e => { console.error("ERR", e.message); child.kill(); process.exit(1); });
