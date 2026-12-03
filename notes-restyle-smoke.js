#!/usr/bin/env node
/* NOTES RESTYLE smoke (Dec 3): per-note template re-roll on notes.html.
   Asserts: (1) every article.note carries exactly one restyle bar whose
   readout names the applied template; (2) a roll changes ONLY that
   card, updates readout + pt-tag + localStorage; (3) a second roll
   changes it again; (4) the choice persists across reload; (5) RESET
   TEMPLATES clears storage and restores the default assignment;
   (6) with JS blocked, no bar exists and the notes render complete. */
"use strict";
const fs = require("fs"), path = require("path");
const { spawn } = require("child_process");
const ROOT = __dirname;
const MIME = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".jpg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".svg": "image/svg+xml", ".mp4": "video/mp4", ".xml": "text/xml", ".ico": "image/x-icon" };
let blockJs = false;
fs.mkdirSync("/tmp/chr-nr-smoke", { recursive: true });
const child = spawn("/opt/hatch/bin/hatch-chromium-sandbox",
  ["/opt/meta-chromium/chrome", "--headless=new", "--disable-gpu", "--no-proxy-server",
   "--remote-debugging-pipe", "--user-data-dir=/tmp/chr-nr-smoke"],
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
    if (blockJs && rel.endsWith(".js")) { body = Buffer.from("").toString("base64"); ct = "text/javascript"; }
    else {
      try { const data = fs.readFileSync(path.join(ROOT, rel)); body = data.toString("base64"); ct = MIME[path.extname(rel).toLowerCase()] || "application/octet-stream"; }
      catch (e) { code = 404; body = Buffer.from("nf").toString("base64"); }
    }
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
async function waitFor(expr, timeoutMs) {
  const t0 = Date.now();
  while (Date.now() - t0 < (timeoutMs || 12000)) {
    try { if (await evalJs(expr)) return true; } catch (e) {}
    await sleep(250);
  }
  return false;
}
let fails = 0;
function check(name, cond, extra) {
  console.log((cond ? "PASS " : "FAIL ") + name + (extra !== undefined ? "  [" + extra + "]" : ""));
  if (!cond) fails++;
}
(async () => {
  await sleep(800);
  const targets = await send("Target.getTargets", {});
  sessionId = (await send("Target.attachToTarget", { targetId: targets.targetInfos.find(t => t.type === "page").targetId, flatten: true })).sessionId;
  await send("Page.enable", {}); await send("Runtime.enable", {});
  await send("Fetch.enable", { patterns: [{ urlPattern: "*" }] });
  await send("Page.navigate", { url: "http://site.local/notes.html" });
  await waitFor(`!!(window.__nrTest && window.__ptTest)`);

  const initial = await evalJs(`(() => {
    const T = {}; (window.POST_TEMPLATES || []).forEach(t => T[t.id] = t.name);
    const notes = [].slice.call(document.querySelectorAll("article.note"));
    return {
      count: notes.length,
      bars: document.querySelectorAll("article.note .nr-bar").length,
      applied: notes.map(e => e.id + "=" + e.getAttribute("data-applied-template")),
      readoutOk: notes.every(e => {
        const n = e.querySelector(".nr-name"), b = e.querySelector(".nr-btn");
        return n && b && b.textContent === "RESTYLE" && n.textContent === T[e.getAttribute("data-applied-template")];
      }),
      resetInGroup: !!document.querySelector(".n95-group .nr-reset"),
      firstTwo: notes.slice(0, 2).map(e => e.id)
    };
  })()`);
  check("notes present", initial.count > 30, initial.count + " notes");
  check("one restyle bar per note", initial.bars === initial.count, initial.bars + "/" + initial.count);
  check("readouts name the applied template, button says RESTYLE", initial.readoutOk);
  check("RESET TEMPLATES sits in the FILTER BY TAG group box", initial.resetInGroup);

  const A = initial.firstTwo[0], B = initial.firstTwo[1];
  const defA = initial.applied.find(s => s.startsWith(A + "=")).split("=")[1];
  const defB = initial.applied.find(s => s.startsWith(B + "=")).split("=")[1];

  const roll1 = await evalJs(`(() => {
    const a = document.getElementById(${JSON.stringify(A)}), b = document.getElementById(${JSON.stringify(B)});
    a.querySelector(".nr-btn").click();
    return {
      a: a.getAttribute("data-applied-template"),
      b: b.getAttribute("data-applied-template"),
      readout: a.querySelector(".nr-name").textContent,
      ptTag: a.querySelector(".pt-tag").textContent,
      saved: JSON.parse(localStorage.getItem("notes-restyle-v1") || "{}")
    };
  })()`);
  check("roll changes the rolled card", roll1.a !== defA, defA + " -> " + roll1.a);
  check("roll leaves the neighbour untouched", roll1.b === defB, roll1.b);
  check("roll persisted to localStorage", roll1.saved[A] === roll1.a, JSON.stringify(roll1.saved));
  check("readout follows the roll", roll1.readout.length > 0 && roll1.ptTag.indexOf(roll1.readout.toUpperCase()) === 10, roll1.ptTag);

  const roll2 = await evalJs(`(() => {
    const a = document.getElementById(${JSON.stringify(A)});
    a.querySelector(".nr-btn").click();
    return a.getAttribute("data-applied-template");
  })()`);
  check("second roll changes it again", roll2 !== roll1.a, roll1.a + " -> " + roll2);

  await send("Page.reload", {});
  await waitFor(`!!(window.__nrTest && window.__ptTest)`);
  const afterReload = await evalJs(`(() => {
    const a = document.getElementById(${JSON.stringify(A)});
    return { a: a.getAttribute("data-applied-template"), readout: a.querySelector(".nr-name").textContent,
             saved: JSON.parse(localStorage.getItem("notes-restyle-v1") || "{}") };
  })()`);
  check("choice persists across reload", afterReload.a === roll2 && afterReload.saved[A] === roll2, afterReload.a);
  check("readout persists across reload", afterReload.readout.length > 0, afterReload.readout);

  await evalJs(`document.querySelector(".n95-group .nr-reset").click()`);
  await waitFor(`!!(window.__nrTest && window.__ptTest)`);
  const afterReset = await evalJs(`(() => {
    const a = document.getElementById(${JSON.stringify(A)});
    return { a: a.getAttribute("data-applied-template"),
             stored: localStorage.getItem("notes-restyle-v1"),
             all: [].map.call(document.querySelectorAll("article.note"), e => e.id + "=" + e.getAttribute("data-applied-template")) };
  })()`);
  check("reset clears the saved choices", afterReset.stored === null);
  check("reset restores the rolled note's default", afterReset.a === defA, afterReset.a + " vs " + defA);
  check("reset restores every note's default", JSON.stringify(afterReset.all) === JSON.stringify(initial.applied));

  blockJs = true;
  await send("Page.navigate", { url: "http://site.local/notes.html" });
  await waitFor(`document.querySelectorAll("article.note").length > 30 && !!document.querySelector("article.note .note-title")`);
  const nojs = await evalJs(`(() => ({
    bars: document.querySelectorAll(".nr-bar").length,
    resets: document.querySelectorAll(".nr-reset").length,
    notes: document.querySelectorAll("article.note").length,
    firstText: (document.querySelector("article.note .note-title") || {}).textContent || ""
  }))()`);
  check("no-JS: control absent", nojs.bars === 0 && nojs.resets === 0);
  check("no-JS: notes render complete", nojs.notes === initial.count && nojs.firstText.length > 0, nojs.firstText.trim());

  console.log(fails === 0 ? "ALL PASS" : fails + " FAILURES");
  child.kill(); process.exit(fails === 0 ? 0 : 1);
})().catch(e => { console.error("SMOKE FAIL", e.message); child.kill(); process.exit(1); });
