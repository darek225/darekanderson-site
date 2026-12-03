#!/usr/bin/env node
/* HERO-MEMORY test: return-visit memory (hero) + Pip-Boy session log.
   Serves this worktree to sandboxed Chromium via Fetch interception.
   Phase 1: fresh profile = first visit (record written, no shift,
            baseline pick distribution, full-range arm delays).
   Phase 2: same profile reloaded = return visit (record increments,
            first-cycle flag stands, arm delays bounded to the short
            end across repeated loads, look-weighted picks, flag
            consumed by the first real ambient fire, weights restored).
   Phase 3: fresh profile, trail across notes -> story -> home,
            rendered in the DATA tab; reload collapse; empty state.
   Usage: node heromemory-audit/memory-test.js */
"use strict";
const fs = require("fs"), path = require("path");
const { spawn } = require("child_process");
const ROOT = path.join(__dirname, "..");
const MIME = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".svg": "image/svg+xml", ".mp4": "video/mp4", ".xml": "text/xml", ".txt": "text/plain", ".ico": "image/x-icon" };

let pass = 0, fail = 0;
function ok(name, cond, extra) { if (cond) { pass++; console.log("PASS  " + name); } else { fail++; console.log("FAIL  " + name + (extra ? "  [" + extra + "]" : "")); } }
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function launch(profile) {
  fs.mkdirSync(profile, { recursive: true });
  const child = spawn("/opt/hatch/bin/hatch-chromium-sandbox",
    ["/opt/meta-chromium/chrome", "--headless=new", "--disable-gpu", "--no-proxy-server",
     "--remote-debugging-pipe", "--user-data-dir=" + profile],
    { stdio: ["ignore", "pipe", "pipe", "pipe", "pipe"] });
  child.stderr.on("data", () => {});
  const w = child.stdio[3], r = child.stdio[4];
  let buf = Buffer.alloc(0), id = 0, sessionId = null;
  const pending = new Map();
  const exceptions = [];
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
      else if (m.method === "Runtime.exceptionThrown") exceptions.push((m.params.exceptionDetails.exception && m.params.exceptionDetails.exception.description) || m.params.exceptionDetails.text);
    }
  });
  const targets = await send("Target.getTargets", {});
  const page = targets.targetInfos.find(t => t.type === "page");
  sessionId = (await send("Target.attachToTarget", { targetId: page.targetId, flatten: true })).sessionId;
  await send("Page.enable", {}); await send("Runtime.enable", {});
  await send("Fetch.enable", { patterns: [{ urlPattern: "*" }] });
  await send("Emulation.setDeviceMetricsOverride", { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false });
  async function evalJs(expr) {
    const out = await send("Runtime.evaluate", { expression: expr, returnByValue: true, awaitPromise: true });
    if (out.exceptionDetails) throw new Error("page eval failed: " + (out.exceptionDetails.exception && out.exceptionDetails.exception.description));
    return out.result.value;
  }
  async function navigate(url, readyExpr) {
    await send("Page.navigate", { url });
    for (let i = 0; i < 60; i++) { const ready = await evalJs(readyExpr).catch(() => false); if (ready) break; await sleep(400); }
    await sleep(600);
  }
  return { child, send, evalJs, navigate, exceptions };
}

const TIMER_WRAP = `window.__timerLog=[];(function(){var ost=window.setTimeout;window.setTimeout=function(fn,ms){if(typeof ms==="number"&&ms>=1000)window.__timerLog.push(ms);return ost.apply(this,arguments);};})();`;

(async () => {
  /* ================= Phase 1: first visit ================= */
  let b = await launch("/tmp/chr-mem-a");
  await b.send("Page.addScriptToEvaluateOnNewDocument", { source: TIMER_WRAP });
  await b.navigate("http://site.local/index.html", `!!window.__androidTest`);
  let mem = await b.evalJs(`window.__androidTest.memory()`);
  ok("P1 first visit: visits=1", mem && mem.visits === 1, JSON.stringify(mem));
  ok("P1 first visit: returning=false", mem && mem.returning === false);
  ok("P1 first visit: firstCycle=false", mem && mem.firstCycle === false);
  const rec1 = await b.evalJs(`JSON.parse(localStorage.getItem("ah-visits")||"null")`);
  ok("P1 record written {n:1,last:date}", rec1 && rec1.n === 1 && /^\d{4}-\d{2}-\d{2}$/.test(rec1.last || ""), JSON.stringify(rec1));
  const delays1 = await b.evalJs(`window.__timerLog.filter(ms=>ms>=70000)`);
  ok("P1 arm delay in full calm range [75s,150s]", delays1.length >= 1 && delays1.every(ms => ms >= 75000 && ms <= 150000), JSON.stringify(delays1));
  const dist1 = await b.evalJs(`(() => { const c={}; const LOOK={"look-down":1,"look-up":1,"look-left":1,"look-right":1}; let look=0; const N=3000; for(let i=0;i<N;i++){ const p=window.__androidTest.pickAmbient(); c[p]=(c[p]||0)+1; if(LOOK[p]) look++; } return { share: look/N, counts: c }; })()`);
  ok("P1 baseline look share ~0.55 (<0.70)", dist1.share < 0.70 && dist1.share > 0.40, "share=" + dist1.share.toFixed(3));
  ok("P1 no page exceptions", b.exceptions.length === 0, b.exceptions.join(" | ").slice(0, 300));

  /* ================= Phase 2: return visits ================= */
  const retDelays = [];
  for (let v = 2; v <= 7; v++) {
    await b.evalJs(`window.__timerLog=[]`).catch(() => {});
    await b.navigate("http://site.local/index.html", `!!window.__androidTest`);
    mem = await b.evalJs(`window.__androidTest.memory()`);
    ok("P2 visit " + v + ": returning, firstCycle stands", mem && mem.visits === v && mem.returning === true && mem.firstCycle === true, JSON.stringify(mem));
    const ds = await b.evalJs(`window.__timerLog.filter(ms=>ms>=70000)`);
    ds.forEach(d => retDelays.push(d));
  }
  ok("P2 all return-visit arm delays at short end [75s,93.75s]", retDelays.length >= 6 && retDelays.every(ms => ms >= 75000 && ms <= 93750), JSON.stringify(retDelays));
  const rec2 = await b.evalJs(`JSON.parse(localStorage.getItem("ah-visits")||"null")`);
  ok("P2 record incremented to n=7", rec2 && rec2.n === 7, JSON.stringify(rec2));
  const dist2 = await b.evalJs(`(() => { const LOOK={"look-down":1,"look-up":1,"look-left":1,"look-right":1}; let look=0; const N=3000; for(let i=0;i<N;i++){ if(LOOK[window.__androidTest.pickAmbient()]) look++; } return look/N; })()`);
  ok("P2 first-cycle look share boosted (>0.72)", dist2 > 0.72, "share=" + dist2.toFixed(3));
  /* settle the bridge, then fire the first ambient for real */
  for (let i = 0; i < 20; i++) { const s = await b.evalJs(`window.__androidTest.state()`); if (s && !s.bridging && s.pstate === 0 && s.current === "idle") break; await sleep(500); }
  const fired = await b.evalJs(`window.__androidTest.ambientNow()`);
  ok("P2 first ambient fires", typeof fired === "string" && fired.length > 0, String(fired));
  mem = await b.evalJs(`window.__androidTest.memory()`);
  ok("P2 firstCycle consumed by the fire", mem && mem.firstCycle === false, JSON.stringify(mem));
  const dist3 = await b.evalJs(`(() => { const LOOK={"look-down":1,"look-up":1,"look-left":1,"look-right":1}; let look=0; const N=3000; for(let i=0;i<N;i++){ if(LOOK[window.__androidTest.pickAmbient()]) look++; } return look/N; })()`);
  /* after a fire, lastAmbient excludes one clip (and the look class if it
     was a look), so compare against the plausible post-fire band */
  ok("P2 post-cycle look share back to shipped band (<0.70)", dist3 < 0.70, "share=" + dist3.toFixed(3));
  ok("P2 no page exceptions", b.exceptions.length === 0, b.exceptions.join(" | ").slice(0, 300));
  b.child.kill();

  /* ================= Phase 3: session trail ================= */
  b = await launch("/tmp/chr-mem-b");
  await b.navigate("http://site.local/notes.html", `!!document.querySelector(".kit-top, .site-nav, .hire-pill")`);
  /* notes.html carries static chrome matching the ready selector, so
     poll the trail itself: the entry lands when kit.js executes */
  for (let i = 0; i < 30; i++) { const t0 = await b.evalJs(`JSON.parse(sessionStorage.getItem("pip-trail")||"[]")`); if (t0.length === 1) break; await sleep(400); }
  let trail = await b.evalJs(`JSON.parse(sessionStorage.getItem("pip-trail")||"[]")`);
  ok("P3 trail after notes: 1 entry", trail.length === 1 && trail[0].p === "notes.html", JSON.stringify(trail));
  await b.navigate("http://site.local/story.html", `!!document.querySelector(".kit-top, .site-nav, .hire-pill")`);
  trail = await b.evalJs(`JSON.parse(sessionStorage.getItem("pip-trail")||"[]")`);
  ok("P3 trail after story: 2 entries", trail.length === 2 && trail[1].p === "story.html", JSON.stringify(trail));
  await b.navigate("http://site.local/index.html", `!!window.__pipTest`);
  trail = await b.evalJs(`JSON.parse(sessionStorage.getItem("pip-trail")||"[]")`);
  ok("P3 trail across 3 pages in order", trail.length === 3 && trail.map(e => e.p).join(",") === "notes.html,story.html,index.html", JSON.stringify(trail));
  ok("P3 trail timestamps non-decreasing numbers", trail.every(e => typeof e.t === "number") && trail[0].t <= trail[1].t && trail[1].t <= trail[2].t);
  ok("P3 trail records path+timestamp only", trail.every(e => Object.keys(e).sort().join(",") === "p,t"));
  await b.evalJs(`window.__pipTest.tab(2)`);
  const rows = await b.evalJs(`window.__pipTest.session()`);
  ok("P3 DATA renders 3 session rows", rows.length === 3, JSON.stringify(rows));
  ok("P3 rows are 'HH:MM — <title>'", rows.every(rx => /^\d{2}:\d{2} — /.test(rx)), JSON.stringify(rows));
  ok("P3 row titles are the pages' own", rows[0].endsWith("Field Notes") && rows[1].endsWith("The Researcher") && rows[2].endsWith("Home"), JSON.stringify(rows));
  const emptyHidden = await b.evalJs(`document.getElementById("pip-session-empty").hidden`);
  ok("P3 empty state hidden while entries exist", emptyHidden === true);
  await b.navigate("http://site.local/index.html", `!!window.__pipTest`);
  trail = await b.evalJs(`JSON.parse(sessionStorage.getItem("pip-trail")||"[]")`);
  const rows2 = await b.evalJs(`window.__pipTest.session()`);
  ok("P3 reload home: consecutive duplicate collapsed", trail.length === 3 && rows2.length === 3, "trail=" + trail.length + " rows=" + rows2.length);
  await b.evalJs(`sessionStorage.removeItem("pip-trail"); window.__pipTest.tab(0); window.__pipTest.tab(2);`);
  const rows3 = await b.evalJs(`window.__pipTest.session()`);
  const emptyShown = await b.evalJs(`!document.getElementById("pip-session-empty").hidden`);
  ok("P3 no trail: honest empty state", rows3.length === 0 && emptyShown === true, "rows=" + rows3.length + " emptyShown=" + emptyShown);
  ok("P3 no page exceptions", b.exceptions.length === 0, b.exceptions.join(" | ").slice(0, 300));
  b.child.kill();

  console.log("\nMEMORY TEST: " + pass + " passed, " + fail + " failed");
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error("ERROR", e); process.exit(2); });
