#!/usr/bin/env node
/* Search Aqua capture tool: serves this worktree to sandboxed Chromium via
   Fetch interception, screenshots search.html (empty query, results for
   ?q=dowser, no-results) at desktop + 390px portrait, and dumps layout
   facts + text-element rects for the contrast probe.
   Usage: node search-aqua-capture.js <label>   (label = before | after) */
"use strict";
const fs = require("fs"), path = require("path");
const { spawn } = require("child_process");
const ROOT = __dirname;
const LABEL = process.argv[2] || "after";
const OUT = path.join(ROOT, "search-aqua-captures");
fs.mkdirSync(OUT, { recursive: true });
const MIME = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".svg": "image/svg+xml", ".mp4": "video/mp4", ".xml": "text/xml", ".txt": "text/plain", ".ico": "image/x-icon" };

const child = spawn("/opt/hatch/bin/hatch-chromium-sandbox",
  ["/opt/meta-chromium/chrome", "--headless=new", "--disable-gpu", "--no-proxy-server",
   "--remote-debugging-pipe", "--user-data-dir=/tmp/chr-saq"],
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
  const rect = sel => { const el = document.querySelector(sel); if (!el) return null;
    const b = el.getBoundingClientRect(); return { x: b.x, y: b.y, width: b.width, height: b.height }; };
  const cs = (sel, props) => { const el = document.querySelector(sel); if (!el) return null;
    const s = getComputedStyle(el); const o = {}; props.forEach(p => o[p] = s.getPropertyValue(p)); return o; };
  return {
    scrollW: document.documentElement.scrollWidth, innerW: window.innerWidth,
    docOverflow: document.documentElement.scrollWidth - window.innerWidth,
    resultCount: document.querySelectorAll(".sr-item").length,
    statusText: (document.querySelector("#search-status") || {}).textContent || "",
    rects: {
      h1: rect(".chapter-title"), gloss: rect(".chapter-gloss"), label: rect(".search-label"),
      input: rect(".search-input"), btn: rect(".search-btn"), status: rect("#search-status"),
      hint: rect(".search-hint"), firstTitle: rect(".sr-item .sr-title"),
      firstExcerpt: rect(".sr-item .sr-excerpt"), firstKind: rect(".sr-item .sr-kind"),
      firstCard: rect(".sr-item"), navBrand: rect(".nav-brand"), navLink: rect(".nav-link")
    },
    styles: {
      body: cs("body", ["background-color", "font-family"]),
      input: cs(".search-input", ["color", "background-color"]),
      title: cs(".sr-item .sr-title a", ["color"]),
      excerpt: cs(".sr-item .sr-excerpt", ["color"]),
      kind: cs(".sr-item .sr-kind", ["color"]),
      status: cs("#search-status", ["color"]),
      hint: cs(".search-hint", ["color"]),
      h1: cs(".chapter-title", ["color", "font-size"])
    }
  };
})()`;

async function shoot(name, url, vp, waitFor) {
  await send("Emulation.setDeviceMetricsOverride", { width: vp.width, height: vp.height, deviceScaleFactor: 1, mobile: vp.mobile });
  await send("Page.navigate", { url });
  for (let i = 0; i < 40; i++) {
    const ready = await evalJs(waitFor);
    if (ready) break;
    await sleep(400);
  }
  await sleep(900);
  const facts = await evalJs(FACTS);
  fs.writeFileSync(path.join(OUT, LABEL + "-" + name + "-facts.json"), JSON.stringify(facts, null, 2));
  const shot = await send("Page.captureScreenshot", { format: "png" });
  fs.writeFileSync(path.join(OUT, LABEL + "-" + name + ".png"), Buffer.from(shot.data, "base64"));
  console.log(name + ": overflow=" + facts.docOverflow + " results=" + facts.resultCount + " status=" + JSON.stringify(facts.statusText.slice(0, 60)));
}

(async () => {
  fs.mkdirSync("/tmp/chr-saq", { recursive: true });
  await sleep(800);
  const targets = await send("Target.getTargets", {});
  const page = targets.targetInfos.find(t => t.type === "page");
  sessionId = (await send("Target.attachToTarget", { targetId: page.targetId, flatten: true })).sessionId;
  await send("Page.enable", {}); await send("Runtime.enable", {});
  await send("Fetch.enable", { patterns: [{ urlPattern: "*" }] });

  const desk = { width: 1280, height: 800, mobile: false };
  const port = { width: 390, height: 844, mobile: true };
  const readyForm = `(() => !!document.querySelector(".search-input"))()`;
  const readyResults = `(() => document.querySelectorAll(".sr-item").length > 0 || /No results/.test((document.querySelector("#search-status")||{}).textContent||""))()`;

  await shoot("desktop-empty", "http://site.local/search.html", desk, readyForm);
  await shoot("desktop-results", "http://site.local/search.html?q=dowser", desk, readyResults);
  await shoot("desktop-noresults", "http://site.local/search.html?q=zzzzqqq", desk, readyResults);
  await shoot("portrait-empty", "http://site.local/search.html", port, readyForm);
  await shoot("portrait-results", "http://site.local/search.html?q=dowser", port, readyResults);
  console.log("captures written to " + OUT);
  child.kill();
  process.exit(0);
})().catch(e => { console.error("ERR", e.message); child.kill(); process.exit(1); });
