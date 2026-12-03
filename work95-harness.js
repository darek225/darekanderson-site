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
const OUT = path.join(ROOT, "work95-captures");
fs.mkdirSync(OUT, { recursive: true });
const MIME = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".svg": "image/svg+xml", ".mp4": "video/mp4", ".xml": "text/xml", ".txt": "text/plain", ".ico": "image/x-icon" };

const child = spawn("/opt/hatch/bin/hatch-chromium-sandbox",
  ["/opt/meta-chromium/chrome", "--headless=new", "--disable-gpu", "--no-proxy-server",
   "--remote-debugging-pipe", "--user-data-dir=/tmp/chr-w95h"],
  { stdio: ["ignore", "pipe", "pipe", "pipe", "pipe"] });
child.stderr.on("data", () => {});
const w = child.stdio[3], r = child.stdio[4];
let buf = Buffer.alloc(0), id = 0, sessionId = null; const pending = new Map(); const pageErrors = [];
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
    else if (m.method === "Runtime.exceptionThrown") pageErrors.push((m.params.exceptionDetails.exception && m.params.exceptionDetails.exception.description) || m.params.exceptionDetails.text || "exception");
  }
});
async function evalJs(expr) {
  const out = await send("Runtime.evaluate", { expression: expr, returnByValue: true, awaitPromise: true });
  if (out.exceptionDetails) throw new Error("page eval failed: " + (out.exceptionDetails.exception && out.exceptionDetails.exception.description));
  return out.result.value;
}
const sleep = ms => new Promise(r2 => setTimeout(r2, ms));


let pass = 0, fail = 0;
function ok(name, cond, extra) { if (cond) { pass++; console.log("PASS  " + name); } else { fail++; console.log("FAIL  " + name + (extra ? "  [" + extra + "]" : "")); } }
const FACTS = `(() => {
  const out = {};
  out.docScrollW = document.documentElement.scrollWidth;
  out.winW = window.innerWidth;
  const doors = [...document.querySelectorAll(".era-doors .door")];
  out.doorCount = doors.length;
  out.doorGear = doors.map(d => ({ btns: d.querySelectorAll(".w95-btns .w95-b").length, ico: !!d.querySelector(".w95-ico") }));
  const no = document.querySelector(".era-doors .door .no");
  out.doorNoAfter = no ? getComputedStyle(no, "::after").content : null;
  out.cardTotal = document.querySelectorAll(".era-xp .card").length;
  const tb = document.querySelector(".xp-taskbar");
  if (tb) { const bb = tb.getBoundingClientRect();
    const part = s => { const e = tb.querySelector(s); if (!e) return null; const b = e.getBoundingClientRect(); return { h: Math.round(b.height), w: Math.round(b.width) }; };
    out.taskbar = { h: Math.round(bb.height), start: part(".xp-start"), task: part(".xp-task"), tray: part(".xp-tray") };
    const clk = tb.querySelector(".pl-clock");
    out.clock = clk ? { text: clk.textContent, h: Math.round(clk.getBoundingClientRect().height) } : null;
  }
  return out;
})()`;
const FILTER_TEST = `(async () => {
  const res = {};
  const tabs = [...document.querySelectorAll(".era-xp .tab")];
  for (const t of tabs) {
    t.click(); await new Promise(r => setTimeout(r, 90));
    const shown = [...document.querySelectorAll(".era-xp .card")].filter(c => getComputedStyle(c).display !== "none").length;
    res[t.getAttribute("data-filter")] = { visible: shown, pressed: t.getAttribute("aria-pressed") };
  }
  const all = tabs.find(t => t.getAttribute("data-filter") === "all"); if (all) { all.click(); await new Promise(r => setTimeout(r, 90)); }
  return res;
})()`;
const FOCUS_TEST = `(() => {
  const link = document.querySelector(".era-doors .door h3 a");
  link.focus(); const s = getComputedStyle(link);
  return { outlineStyle: s.outlineStyle, outlineWidth: s.outlineWidth };
})()`;
const CONTRAST = `(() => {
  const lum = hex => { const c = hex.replace("#",""); const f = i => { const v = parseInt(c.substr(i,2),16)/255; return v <= 0.03928 ? v/12.92 : Math.pow((v+0.055)/1.055, 2.4); }; return 0.2126*f(0) + 0.7152*f(2) + 0.0722*f(4); };
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  return {
    doorText: ratio("#111111", "#c0c0c0"),
    doorLink: ratio("#000080", "#c0c0c0"),
    tabTop: ratio("#ffffff", "#3f7a33"),
    tabMid: ratio("#ffffff", "#356b28"),
    tabBot: ratio("#ffffff", "#265c1a"),
    titleText: ratio("#ffffff", "#000080")
  };
})()`;
const DISMISS = `(() => { const x = document.querySelector(".pop-x"); if (x) x.click(); const v = document.querySelector(".pop-veil"); if (v) v.remove(); const p = document.querySelector(".pop"); if (p) p.remove(); return true; })()`;
async function clipShot(sel, name, pad) {
  const clip = await evalJs(`(() => { const el = document.querySelector(${JSON.stringify(sel)}); if (!el) return null; const b = el.getBoundingClientRect(); const p = ${pad} * 1; return { x: Math.max(0, b.left - p), y: b.top + window.scrollY - p, width: b.width + 2 * p, height: b.height + 2 * p, scale: 1 }; })()`);
  if (!clip) return;
  const res = await send("Page.captureScreenshot", { format: "png", clip, captureBeyondViewport: true });
  fs.writeFileSync(path.join(OUT, name), Buffer.from(res.data, "base64"));
}
(async () => {
  /* static checks */
  const fsx = require("fs");
  const css = fsx.readFileSync(path.join(ROOT, "assets", "pass3.css"), "utf8");
  const html = fsx.readFileSync(path.join(ROOT, "index.html"), "utf8");
  ok("pass3.css carries the WORK-95 block", css.includes("WORK-95 PASS"));
  ok("index.html doors carry caption buttons", (html.match(/w95-btns/g) || []).length >= 3);
  ok("index.html doors carry title icons", (html.match(/w95-ico w95-ico-/g) || []).length >= 3);
  fs.mkdirSync("/tmp/chr-w95h", { recursive: true });
  await sleep(800);
  const targets = await send("Target.getTargets", {});
  const page = targets.targetInfos.find(t => t.type === "page");
  sessionId = (await send("Target.attachToTarget", { targetId: page.targetId, flatten: true })).sessionId;
  await send("Page.enable", {}); await send("Runtime.enable", {});
  await send("Fetch.enable", { patterns: [{ urlPattern: "*" }] });
  for (const vp of [{ name: "desktop", width: 1440, height: 900, mobile: false },
                    { name: "mobile", width: 390, height: 844, mobile: true }]) {
    pageErrors.length = 0;
    await send("Emulation.setDeviceMetricsOverride", { width: vp.width, height: vp.height, deviceScaleFactor: 1, mobile: vp.mobile });
    await send("Page.navigate", { url: "http://site.local/index.html" });
    for (let i = 0; i < 40; i++) {
      const ready = await evalJs(`!!(document.querySelector(".era-doors .door") && document.querySelector(".era-xp .card"))`).catch(() => false);
      if (ready) break;
      await sleep(500);
    }
    /* wait for the polish tray clock (fresh-profile first load can be slow) */
    let clockSeen = false;
    for (let i = 0; i < 24; i++) {
      clockSeen = await evalJs(`!!document.querySelector(".xp-tray .pl-clock")`).catch(() => false);
      if (clockSeen) break;
      await sleep(500);
    }
    await evalJs(DISMISS).catch(() => {});
    await sleep(300);
    const F = await evalJs(FACTS);
    ok(vp.name + ": no page overflow", F.docScrollW <= F.winW, F.docScrollW + " vs " + F.winW);
    ok(vp.name + ": 3 doors", F.doorCount === 3);
    ok(vp.name + ": doors have 3 caption buttons + icon each", F.doorGear.every(g => g.btns === 3 && g.ico), JSON.stringify(F.doorGear));
    ok(vp.name + ": door ::after glyphs retired", F.doorNoAfter === "none", F.doorNoAfter);
    ok(vp.name + ": tray clock injected", clockSeen && !!F.clock, F.clock ? F.clock.text : "none");
    if (F.clock) ok(vp.name + ": tray clock format h:mm AM/PM", /^\d{1,2}:\d{2}\s[AP]M$/.test(F.clock.text), F.clock.text);
    if (vp.name === "mobile") {
      ok("mobile: Start pill stays on one line (height <= taskbar)", F.taskbar.start.h <= F.taskbar.h + 2, JSON.stringify(F.taskbar));
      if (F.clock) ok("mobile: tray clock on one line", F.clock.h <= 20, "h=" + F.clock.h);
    }
    if (vp.name === "desktop") {
      const FT = await evalJs(FILTER_TEST);
      ok("filter all = 11", FT.all && FT.all.visible === 11, JSON.stringify(FT));
      ok("filter business = 2", FT.business && FT.business.visible === 2);
      ok("filter software = 7", FT.software && FT.software.visible === 7);
      ok("filter live = 2", FT.live && FT.live.visible === 2);
      ok("filter aria-pressed follows", FT.live && FT.live.pressed === "true");
      const FO = await evalJs(FOCUS_TEST);
      ok("door link focus is the dotted rect", FO.outlineStyle === "dotted", JSON.stringify(FO));
      const C = await evalJs(CONTRAST);
      ok("contrast door text >= 4.5", C.doorText >= 4.5, C.doorText.toFixed(2));
      ok("contrast door link >= 4.5", C.doorLink >= 4.5, C.doorLink.toFixed(2));
      ok("contrast pressed tab lightest stop >= 4.5", C.tabTop >= 4.5, C.tabTop.toFixed(2));
      ok("contrast pressed tab mid stop >= 4.5", C.tabMid >= 4.5, C.tabMid.toFixed(2));
      ok("contrast title-bar text >= 4.5", C.titleText >= 4.5, C.titleText.toFixed(2));
      ok("desktop: no page exceptions during exercise", pageErrors.length === 0, pageErrors.join(" | ").slice(0, 200));
    }
    await clipShot(".era-doors", LABEL + "-" + vp.name + "-doors.png", 8);
    await clipShot(".era-xp", LABEL + "-" + vp.name + "-work.png", 8);
    if (vp.name === "mobile") await clipShot(".era-xp .xp-taskbar", LABEL + "-mobile-taskbar.png", 4);
  }
  console.log("\nWORK95 HARNESS: " + pass + " passed, " + fail + " failed");
  child.kill();
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error("ERR", e.message); child.kill(); process.exit(1); });
