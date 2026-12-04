#!/usr/bin/env node
/* XMB UI capture tool: serves this worktree to sandboxed Chromium via Fetch
   interception, screenshots index.html at desktop + 390px portrait, and
   dumps computed-style facts for the XMB-skinned elements.
   Usage: node xmb-ui-capture.js <label>   (label = before | after) */
"use strict";
const fs = require("fs"), path = require("path");
const { spawn } = require("child_process");
const ROOT = __dirname;
const LABEL = process.argv[2] || "after";
const OUT = path.join(ROOT, "xmb-ui-captures");
fs.mkdirSync(OUT, { recursive: true });
const MIME = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".svg": "image/svg+xml", ".mp4": "video/mp4", ".xml": "text/xml", ".txt": "text/plain", ".ico": "image/x-icon" };

const child = spawn("/opt/hatch/bin/hatch-chromium-sandbox",
  ["/opt/meta-chromium/chrome", "--headless=new", "--disable-gpu", "--no-proxy-server",
   "--remote-debugging-pipe", "--user-data-dir=/tmp/chr-xmb"],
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

const FACTS = `(() => {
  const g = (sel, props) => { const el = document.querySelector(sel); if (!el) return null;
    const cs = getComputedStyle(el); const o = { rect: el.getBoundingClientRect().toJSON() };
    props.forEach(p => o[p] = cs.getPropertyValue(p)); return o; };
  const clock = document.querySelector("#xmb-clock");
  return {
    scrollW: document.documentElement.scrollWidth, innerW: window.innerWidth,
    docOverflow: document.documentElement.scrollWidth - window.innerWidth,
    kitTop: g(".kit-top", ["background-color", "border-radius", "box-shadow", "backdrop-filter"]),
    navA: g(".kit-top nav a", ["font-family", "font-weight", "font-size", "color", "background-color", "border-top-width", "letter-spacing"]),
    navText: Array.from(document.querySelectorAll(".kit-top nav a")).map(a => a.textContent.trim()),
    p3clock: g(".kit-top .p3-clock", ["display"]),
    xmbClock: clock ? { text: clock.textContent, style: g("#xmb-clock", ["font-family", "font-size", "color"]) } : null,
    ahMenu: g(".ah-menu", ["background-color", "clip-path", "box-shadow", "backdrop-filter"]),
    ahMenuA: g(".ah-menu a", ["font-family", "font-weight", "font-size", "color", "letter-spacing"]),
    ahMenuText: Array.from(document.querySelectorAll(".ah-menu a")).map(a => a.textContent.trim()),
    ahHead: document.querySelector(".ah-menu-head") ? document.querySelector(".ah-menu-head").textContent.trim() : null,
    ahMi: g(".ah-menu a .ah-mi", ["display"]),
    ahScroll: g(".ah-scroll", ["font-family", "display", "clip-path"]),
    kicker: g(".era-gloss .kicker", ["font-family", "color", "letter-spacing"]),
    h1: g(".era-gloss h1", ["font-family", "font-weight", "color"]),
    heroSub: g(".era-gloss .hero-sub", ["font-family", "color"]),
    burst: g(".era-gloss .burst", ["display"])
  };
})()`;

(async () => {
  fs.mkdirSync("/tmp/chr-xmb", { recursive: true });
  await sleep(800);
  const targets = await send("Target.getTargets", {});
  const page = targets.targetInfos.find(t => t.type === "page");
  sessionId = (await send("Target.attachToTarget", { targetId: page.targetId, flatten: true })).sessionId;
  await send("Page.enable", {}); await send("Runtime.enable", {});
  await send("Fetch.enable", { patterns: [{ urlPattern: "*" }] });

  for (const vp of [{ name: "desktop", width: 1280, height: 800, mobile: false },
                    { name: "portrait", width: 390, height: 844, mobile: true }]) {
    await send("Emulation.setDeviceMetricsOverride", { width: vp.width, height: vp.height, deviceScaleFactor: 1, mobile: vp.mobile });
    await send("Page.navigate", { url: "http://site.local/index.html" });
    /* poll for readiness: the heavy hero page can starve fixed sleeps */
    for (let i = 0; i < 40; i++) {
      const ready = await evalJs(`(() => !!(document.querySelector(".kit-top nav a") && document.querySelector(".ah-menu a")))()`);
      if (ready) break;
      await sleep(500);
    }
    await sleep(1200);
    await evalJs(`(() => { const x = document.querySelector(".pop-x"); if (x) x.click(); const v = document.querySelector(".pop-veil"); if (v) v.remove(); return true; })()`);
    await sleep(400);
    const facts = await evalJs(FACTS);
    fs.writeFileSync(path.join(OUT, LABEL + "-" + vp.name + "-facts.json"), JSON.stringify(facts, null, 2));
    const shot = await send("Page.captureScreenshot", { format: "png" });
    fs.writeFileSync(path.join(OUT, LABEL + "-" + vp.name + ".png"), Buffer.from(shot.data, "base64"));
    console.log(vp.name + ": overflow=" + facts.docOverflow + " clock=" + (facts.xmbClock ? facts.xmbClock.text : "none") +
      " navFirst=" + (facts.navText[0] || "") + " ahMenuFirst=" + (facts.ahMenuText[0] || ""));
    /* hero band view on desktop */
    if (vp.name === "desktop") {
      await evalJs(`(() => { document.querySelector(".era-gloss .hero-sub").scrollIntoView({ block: "center" }); return true; })()`);
      await sleep(600);
      const shot2 = await send("Page.captureScreenshot", { format: "png" });
      fs.writeFileSync(path.join(OUT, LABEL + "-band.png"), Buffer.from(shot2.data, "base64"));
    }
  }
  console.log("captures written to " + OUT);
  child.kill();
  process.exit(0);
})().catch(e => { console.error("ERR", e.message); child.kill(); process.exit(1); });
