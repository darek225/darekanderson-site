#!/usr/bin/env node
/* XMB UI contrast probe: samples the live #bg-canvas behind the header
   and the hero menu at several palette moments and computes the WCAG
   contrast of the skin's dimmest text colours against the p99 backdrop
   luminance (same method as home-polish-harness D3). */
"use strict";
const fs = require("fs"), path = require("path");
const { spawn } = require("child_process");
const ROOT = __dirname;
const MIME = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".svg": "image/svg+xml", ".mp4": "video/mp4", ".xml": "text/xml", ".txt": "text/plain", ".ico": "image/x-icon" };
const child = spawn("/opt/hatch/bin/hatch-chromium-sandbox",
  ["/opt/meta-chromium/chrome", "--headless=new", "--disable-gpu", "--no-proxy-server",
   "--remote-debugging-pipe", "--user-data-dir=/tmp/chr-xmbc"],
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
  if (out.exceptionDetails) throw new Error("eval failed: " + (out.exceptionDetails.exception && out.exceptionDetails.exception.description));
  return out.result.value;
}
const sleep = ms => new Promise(r2 => setTimeout(r2, ms));

const PROBE = `(() => {
  function lum(r, g, b) { const f = c => { c /= 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); }
  const cv = document.querySelector("#bg-canvas");
  function p99Behind(sel) {
    const el = document.querySelector(sel); if (!el || !cv) return null;
    const r = el.getBoundingClientRect();
    const sx = cv.width / window.innerWidth, sy = cv.height / window.innerHeight;
    const x = Math.max(0, Math.round(r.left * sx)), y = Math.max(0, Math.round(r.top * sy));
    const wp = Math.min(cv.width - x, Math.round(r.width * sx)), hp = Math.min(cv.height - y, Math.round(r.height * sy));
    if (wp <= 0 || hp <= 0) return null;
    const off = document.createElement("canvas"); off.width = wp; off.height = hp;
    const octx = off.getContext("2d"); octx.drawImage(cv, x, y, wp, hp, 0, 0, wp, hp);
    const d = octx.getImageData(0, 0, wp, hp).data; const lums = [];
    for (let i = 0; i < d.length; i += 16) lums.push(lum(d[i], d[i + 1], d[i + 2]));
    lums.sort((a, b) => a - b);
    return lums[Math.min(lums.length - 1, Math.floor(0.99 * lums.length))];
  }
  /* effective luminance of white text at alpha a over backdrop lum L:
     composite in sRGB, then linearise (approximation, conservative) */
  function effLum(a, L) { const c = a + (1 - a) * Math.pow(L, 1 / 2.2); const f = c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); return f; }
  function cr(a, L) { const t = effLum(a, L); return +(((Math.max(t, L) + 0.05) / (Math.min(t, L) + 0.05))).toFixed(2); }
  const head = p99Behind(".kit-top"), menu = p99Behind(".ah-menu");
  return {
    headP99: head, menuP99: menu,
    navCR: head != null ? cr(0.84, head) : null,       /* nav links .84 white */
    marqueeCR: head != null ? cr(0.66, head) : null,   /* marquee .66 white */
    menuCR: menu != null ? cr(0.80, menu) : null       /* menu items .80 white */
  };
})()`;

(async () => {
  fs.mkdirSync("/tmp/chr-xmbc", { recursive: true });
  await sleep(800);
  const targets = await send("Target.getTargets", {});
  const page = targets.targetInfos.find(t => t.type === "page");
  sessionId = (await send("Target.attachToTarget", { targetId: page.targetId, flatten: true })).sessionId;
  await send("Page.enable", {}); await send("Runtime.enable", {});
  await send("Fetch.enable", { patterns: [{ urlPattern: "*" }] });
  await send("Emulation.setDeviceMetricsOverride", { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false });
  await send("Page.navigate", { url: "http://site.local/index.html" });
  for (let i = 0; i < 40; i++) {
    if (await evalJs(`(() => !!document.querySelector(".kit-top nav a"))()`)) break;
    await sleep(500);
  }
  await evalJs(`(() => { const x = document.querySelector(".pop-x"); if (x) x.click(); const v = document.querySelector(".pop-veil"); if (v) v.remove(); return true; })()`);
  let worst = { navCR: 99, marqueeCR: 99, menuCR: 99 };
  for (let i = 0; i < 4; i++) {
    const s = await evalJs(PROBE);
    console.log("sample" + i + ": " + JSON.stringify(s));
    for (const k of Object.keys(worst)) if (s[k] != null) worst[k] = Math.min(worst[k], s[k]);
    await sleep(1500);
  }
  console.log("WORST over samples: " + JSON.stringify(worst));
  child.kill(); process.exit(0);
})().catch(e => { console.error("ERR", e.message); child.kill(); process.exit(1); });
