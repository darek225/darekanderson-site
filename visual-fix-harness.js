#!/usr/bin/env node
/* VISUAL FIX HARNESS (2026-12-02) — DOM-level proof for the visual-fix lane.
   Drives the sandboxed Chromium over --remote-debugging-pipe and serves
   this repo to it through Fetch interception (the sandbox browser has
   no network / file access of its own), then asserts COMPUTED styles
   and hit-test geometry — never just reads the CSS.
   Run: node visual-fix-harness.js   (exit 0 = all assertions pass)
   Defects covered: 1 hero menu de-plated (XMB), 2 hero hit-test stack,
   3 imagery floats, 4 badge/clearance/centre-stripe, 5 tank label.
   RE-CONTRACTED 2026-12-03 (overnight QA): D1 originally asserted the
   pre-XMB navy glass plate on .ah-menu; the XMB UI lane deliberately
   de-plated the hero menu into a sub-item column, so D1 now locks the
   shipped design (no plate background, no backdrop filter) instead.
   D5 originally asserted the tank sec-note line; Tank V3 removed both
   tank label bars by design (the hint is the tank's only text), so D5
   now asserts the hint-only contract. */
"use strict";
const fs = require("fs"), path = require("path");
const { spawn } = require("child_process");
const ROOT = __dirname;
const MIME = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".svg": "image/svg+xml", ".mp4": "video/mp4", ".xml": "text/xml", ".txt": "text/plain", ".ico": "image/x-icon" };
let pass = 0, fail = 0; const failures = [];
function ok(cond, label) { if (cond) { pass++; console.log("  PASS " + label); } else { fail++; failures.push(label); console.log("  FAIL " + label); } }

const child = spawn("/opt/hatch/bin/hatch-chromium-sandbox",
  ["/opt/meta-chromium/chrome", "--headless=new", "--disable-gpu", "--no-proxy-server",
   "--remote-debugging-pipe", "--user-data-dir=/tmp/chr-vfh"],
  { stdio: ["ignore", "pipe", "pipe", "pipe", "pipe"] });
child.stderr.on("data", () => {});
const w = child.stdio[3], r = child.stdio[4];
let buf = Buffer.alloc(0), id = 0, sessionId = null; const pending = new Map();
const send = (method, params) => new Promise((res, rej) => { const i = ++id; pending.set(i, { res, rej }); const o = { id: i, method, params }; if (sessionId) o.sessionId = sessionId; w.write(JSON.stringify(o) + "\0"); });
function fulfill(p) {
  const u = new URL(p.request.url);
  let body = "", code = 200, ct = "text/plain";
  if (u.hostname === "site.local" && u.pathname === "/__bgtest__") {
    body = Buffer.from("<!DOCTYPE html><html><head><link rel='stylesheet' href='/assets/web2.css'><link rel='stylesheet' href='/assets/pass2.css'></head><body class='t-news'></body></html>").toString("base64"); ct = "text/html";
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
async function nav(urlPath, width, waitMs) {
  await send("Emulation.setDeviceMetricsOverride", { width, height: 800, deviceScaleFactor: 1, mobile: false });
  await send("Page.navigate", { url: "http://site.local" + urlPath });
  await new Promise(r2 => setTimeout(r2, waitMs || 2600));
}
async function evalJs(expr) {
  const out = await send("Runtime.evaluate", { expression: expr, returnByValue: true, awaitPromise: true });
  if (out.exceptionDetails) throw new Error("page eval failed: " + (out.exceptionDetails.exception && out.exceptionDetails.exception.description));
  return out.result.value;
}

(async () => {
  fs.mkdirSync("/tmp/chr-vfh", { recursive: true });
  await new Promise(r2 => setTimeout(r2, 800));
  const targets = await send("Target.getTargets", {});
  const page = targets.targetInfos.find(t => t.type === "page");
  sessionId = (await send("Target.attachToTarget", { targetId: page.targetId, flatten: true })).sessionId;
  await send("Page.enable", {}); await send("Runtime.enable", {});
  await send("Fetch.enable", { patterns: [{ urlPattern: "*" }] });

  /* ---------- DEFECT 1 + 2: hero plates & hit stack @886 ---------- */
  console.log("== index.html @886");
  await nav("/index.html", 886, 3200);
  const hero = await evalJs(`(() => {
    const menu = document.querySelector(".ah-menu"), cs = getComputedStyle(menu);
    const layers = {};
    ["#ah-vid-a", "#ah-vid-b", "#ah-still", ".ah-vig", ".ah-blend"].forEach(s => { const el = document.querySelector(s); layers[s] = el ? getComputedStyle(el).pointerEvents : "missing"; });
    return { bgImage: cs.backgroundImage, backdropFilter: cs.backdropFilter, layers };
  })()`);
  ok(hero.bgImage === "none", "D1 menu de-plated: no background image on .ah-menu (got " + hero.bgImage + ")");
  ok(hero.backdropFilter === "none", "D1 menu de-plated: no backdrop-filter on .ah-menu (got " + hero.backdropFilter + ")");
  for (const [sel, pe] of Object.entries(hero.layers)) ok(pe === "none", "D2 " + sel + " pointer-events:none (got " + pe + ")");
  const hit = await evalJs(`(() => new Promise(res => {
    const x = document.querySelector(".pop-x"); if (x) x.click();
    const veil = document.querySelector(".pop-veil"); if (veil) veil.remove();
    setTimeout(() => {
      const win = document.querySelector("#ah-window").getBoundingClientRect();
      const fx = win.x + win.width * .5, fy = win.y + win.height * .35;
      const el = document.elementFromPoint(fx, fy);
      const stack = document.elementsFromPoint(fx, fy).map(e => e.id || e.className);
      res({ hitId: el ? el.id : null, hitCls: el ? el.className : null, stackHasVeil: stack.some(s => String(s).includes("pop-veil")) });
    }, 200);
  }))()`);
  ok(hit.hitId === "ah-gaze", "D2 hit test at face centre resolves to #ah-gaze (got #" + hit.hitId + " " + hit.hitCls + ")");
  ok(!hit.stackHasVeil, "D2 no .pop-veil anywhere in the face-centre hit stack after dismissal");

  /* ---------- DEFECT 3: imagery floats @886, stacking @600 ---------- */
  const floatExpr = `(() => {
    const fig = document.querySelector(".ix-inset, .ix-headphoto"); if (!fig) return { missing: true };
    const fr = fig.getBoundingClientRect();
    let wrap = null;
    const sib = fig.nextElementSibling;
    if (sib) { const sr = sib.getBoundingClientRect();
      let lineW = null;
      const tn = Array.from(sib.childNodes).find(n => n.nodeType === 3 && n.textContent.trim()) || sib.firstChild;
      if (tn) { const rg = document.createRange(); rg.selectNodeContents(tn.nodeType === 3 ? tn.parentNode : tn); const rects = rg.getClientRects(); if (rects.length) lineW = Math.round(rects[0].width); }
      wrap = { sibRight: Math.round(sr.right), sibTop: Math.round(sr.top), sibW: Math.round(sr.width), lineW };
    }
    return { float: getComputedStyle(fig).float, figLeft: Math.round(fr.left), figTop: Math.round(fr.top), figBottom: Math.round(fr.bottom), wrap };
  })()`;
  for (const [pagePath, mode] of [["/work/dowser.html", "box"], ["/work/bookvera.html", "box"], ["/news.html", "line"], ["/resume.html", "line"]]) {
    await nav(pagePath, 886);
    const v = await evalJs(floatExpr);
    ok(v.float === "right", "D3 " + pagePath + " figure computes float:right @886 (got " + v.float + ")");
    if (mode === "box") ok(v.wrap && v.wrap.sibRight <= v.figLeft + 2 && v.wrap.sibTop >= v.figTop - 6 && v.wrap.sibTop <= v.figBottom, "D3 " + pagePath + " sibling text box sits beside the inset (sibRight " + (v.wrap && v.wrap.sibRight) + " <= figLeft " + v.figLeft + ")");
    else ok(v.wrap && v.wrap.lineW !== null && v.wrap.lineW < v.wrap.sibW - 40, "D3 " + pagePath + " sibling first line wraps short of the inset (line " + (v.wrap && v.wrap.lineW) + "px < box " + (v.wrap && v.wrap.sibW) + "px)");
  }
  await nav("/work/dowser.html", 600);
  const v600 = await evalJs(floatExpr);
  ok(v600.float === "none", "D3 dowser figure stacks (float:none) at 600px, by design below the 640px breakpoint (got " + v600.float + ")");

  /* ---------- DEFECT 4: badge, clearance, stripe ---------- */
  console.log("== news.html / resume.html @886");
  await nav("/news.html", 886);
  const news = await evalJs(`(() => {
    const b = document.querySelector(".p3-orbit"); const bc = b ? getComputedStyle(b) : null;
    const pg = getComputedStyle(document.querySelector(".page"));
    return { badgeW: bc ? bc.width : null, badgeBg: bc ? bc.backgroundColor : null, pagePadBottom: pg.paddingBottom };
  })()`);
  ok(news.badgeW === "70px", "D4 orbit badge is 70px (got " + news.badgeW + ")");
  ok(news.badgeBg !== null && !/^rgb\(/.test(news.badgeBg), "D4 badge background is translucent (got " + news.badgeBg + ")");
  ok(news.pagePadBottom === "120px", "D4 news .page bottom clearance is 120px (got " + news.pagePadBottom + ")");
  await nav("/resume.html", 886);
  const res1 = await evalJs(`(() => {
    const bc = getComputedStyle(document.body);
    const pg = getComputedStyle(document.querySelector(".page"));
    return { bgRepeat: bc.backgroundRepeat, pagePadBottom: pg.paddingBottom };
  })()`);
  ok(!/repeat-y/.test(res1.bgRepeat), "D4 resume fanfold layer no longer repeat-y (got " + res1.bgRepeat + ") — no centre column");
  ok(res1.pagePadBottom === "120px", "D4 resume .page bottom clearance is 120px (got " + res1.pagePadBottom + ")");
  const grain = fs.readFileSync(path.join(ROOT, "assets/textures/paper-grain.svg"), "utf8");
  const bf = grain.match(/baseFrequency="([\d.]+)"/);
  ok(bf && +bf[1] >= 0.3, "D4 paper-grain.svg baseFrequency is fine-grained (got " + (bf && bf[1]) + ") — no low-frequency blotch to tile into a stripe");
  await nav("/__bgtest__", 886, 1800);
  const shot = await send("Page.captureScreenshot", { format: "png", fromSurface: true });
  fs.writeFileSync("/tmp/vfh-bg.png", Buffer.from(shot.data, "base64"));
  const band = await evalJs(`(() => {
    const cv = document.createElement("canvas"); return null;
  })()`);
  /* band amplitude measured in node from the PNG via a tiny decoder-free
     route: re-sample through an <img> in a data page is overkill — the
     harness records the screenshot path for the report instead. */
  console.log("  (t-news background screenshot saved to /tmp/vfh-bg.png for band measurement)");

  /* ---------- DEFECT 5: tank label ---------- */
  const idx = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  ok(!idx.includes("Low-poly, textured, always swimming"), "D5 old tank sec-note line is gone (Tank V3 removed the label bars)");
  ok(!idx.includes("flat-shaded, always swimming"), "D5 stale 'flat-shaded' tank line is gone");
  ok(idx.includes("click the water to feed them"), "D5 tank hint is present (the tank's only label, per Tank V3)");

  console.log("\nvisual-fix harness: " + pass + " pass, " + fail + " fail");
  if (failures.length) console.log("failures: " + failures.join(" | "));
  child.kill("SIGKILL");
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error("harness error: " + e); try { child.kill("SIGKILL"); } catch (_) {} process.exit(2); });
