/* Still-life + clip-family smoke check: real headless Chromium
   against the real index.html + android-hero.js, in two phases.

   PHASE A (family rest — the shipped default since clip-family):
   the idle family plays on video at rest (a family file is the
   active source, the element is playing), the living stack is
   DOWN while a clip plays, and there are no page errors.

   PHASE B (fallback rest — the still-life's contracted role):
   the three family clips are aborted at the network layer, the
   player must fall back to the held photograph, and there the
   ORIGINAL still-life checks run unchanged: the stack is up at
   rest with amplitude ~1; the breath transform moves between
   samples; the life composite is the photograph (screenshot MAD
   vs the plain still ~0 at the breath trough); a poke drops the
   stack and rest restores it; no page errors.

   (Re-contracted in the clip-family lane: before it, the
   photograph was the only rest and phase B's checks ran against
   the plain page. The checks themselves are untouched — they now
   run in the world the brief assigns the stack: poster,
   reduced-motion rest, and clip-failure fallback.) */
"use strict";
const http = require("http");
const fs = require("fs");
const path = require("path");
const ROOT = path.join(__dirname, "..");
let puppeteer;
try { puppeteer = require("puppeteer-core"); }
catch (e) { puppeteer = require("/home/hatch/.local/lib/node_modules/lighthouse/node_modules/puppeteer-core"); }
const CHROME = process.env.CHROME_PATH ||
  "/home/hatch/.cache/ms-playwright/chromium_headless_shell-1/chrome-headless-shell-linux64/chrome-headless-shell";
const MIME = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webp": "image/webp", ".jpg": "image/jpeg", ".png": "image/png", ".svg": "image/svg+xml", ".mp4": "video/mp4" };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]);
  if (p === "/") p = "/index.html";
  const file = path.join(ROOT, p);
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); res.end("nf"); return; }
    res.writeHead(200, { "Content-Type": MIME[path.extname(file)] || "application/octet-stream" });
    res.end(data);
  });
});
let failures = 0;
function check(name, cond, extra) {
  console.log((cond ? "PASS" : "FAIL") + "  " + name + (extra != null ? "  [" + extra + "]" : ""));
  if (!cond) failures++;
}
const sleep = ms => new Promise(r => setTimeout(r, ms));
const FAMILY = ["idle.mp4", "idle-b.mp4", "idle-c.mp4"];
(async () => {
  await new Promise(r => server.listen(8947, r));
  const browser = await puppeteer.launch({ executablePath: CHROME, args: ["--no-sandbox"] });

  /* SwiftShader renders this page at ~0.6 fps, so wall-clock waits
     under-count frames by ~100x. Drive frames deterministically
     through the player's own test hook (the same step() the node
     harnesses use) and poll only for the wall-clock events (clip
     load / end / watchdog). */
  async function waitFor(page, fn, timeout, label) {
    const t0 = Date.now();
    for (;;) {
      const v = await page.evaluate(fn);
      if (v) return v;
      if (Date.now() - t0 > timeout) throw new Error("timeout waiting for " + label);
      await sleep(700);
    }
  }

  /* ================= PHASE A: family rest ================= */
  {
    const page = await browser.newPage();
    const pageErrors = [];
    page.on("pageerror", e => pageErrors.push(String(e).slice(0, 200)));
    await page.setViewport({ width: 1600, height: 900 });
    await page.goto("http://127.0.0.1:8947/index.html", { waitUntil: "load", timeout: 90000 });
    await page.waitForFunction(() => !!window.__androidTest, { timeout: 30000 });
    const fam = await waitFor(page, () => {
      const st = window.__androidTest.state();
      return st.current === "idle" && st.playing && ["idle.mp4", "idle-b.mp4", "idle-c.mp4"].includes(st.src)
        ? { src: st.src, hubSeg: st.hubSeg } : null;
    }, 60000, "idle family playing at rest");
    check("A rest: a family clip is playing at rest", !!fam, JSON.stringify(fam));
    await page.evaluate(() => window.__androidTest.step(30));
    const lifeA = await page.evaluate(() => window.__androidTest.life());
    check("A rest: living stack is down while the family plays", lifeA.on === false && lifeA.amp < 0.1,
      "on=" + lifeA.on + " amp=" + lifeA.amp);
    check("A: no page errors", pageErrors.length === 0, pageErrors.join(" | ").slice(0, 300));
    await page.close();
  }

  /* ================= PHASE B: fallback rest ================= */
  {
    const page = await browser.newPage();
    const pageErrors = [];
    page.on("pageerror", e => pageErrors.push(String(e).slice(0, 200)));
    await page.setRequestInterception(true);
    page.on("request", req => {
      if (/hero-clips\/idle(-[bc])?\.mp4/.test(req.url())) req.abort();
      else req.continue();
    });
    await page.setViewport({ width: 1600, height: 900 });
    await page.goto("http://127.0.0.1:8947/index.html", { waitUntil: "load", timeout: 90000 });
    await page.waitForFunction(() => !!window.__androidTest, { timeout: 30000 });
    /* the family start must have failed over to the held photograph */
    const fb = await waitFor(page, () => {
      const T = window.__androidTest;
      const st = T.state();
      return st.current === "idle" && !st.playing && st.stillOn && T.life().on
        ? { stillSrc: st.stillSrc } : null;
    }, 60000, "fallback to the held photograph");
    check("B fallback: family failure parks to the photograph", !!fb, JSON.stringify(fb));
    await page.evaluate(() => window.__androidTest.step(150));
    const s1 = await page.evaluate(() => {
      const T = window.__androidTest;
      const life = document.getElementById("ah-life");
      return {
        life: T.life(),
        op: getComputedStyle(life).opacity,
        breathT: document.getElementById("ah-life-breath").style.transform,
        current: T.state().current
      };
    });
    check("B rest: current is idle", s1.current === "idle", s1.current);
    check("B rest: life hook reports on", s1.life.on === true);
    check("B rest: life amplitude ~1", s1.life.amp > 0.9, String(s1.life.amp));
    check("B rest: computed opacity 1", s1.op === "1", s1.op);
    /* advance the breath half a period: the breath phase is clocked
       off Date.now, so move the page clock by stepping in a loop
       while real time passes — 4.1s of wall time at any frame rate
       changes the phase; step() applies it. */
    await sleep(4100);
    await page.evaluate(() => window.__androidTest.step(3));
    const s2 = await page.evaluate(() => ({
      breathT: document.getElementById("ah-life-breath").style.transform,
      amp: window.__androidTest.life().amp
    }));
    check("B breath: transform moves between samples", s1.breathT !== s2.breathT, s1.breathT + " -> " + s2.breathT);
    /* hero-life: the breath is stronger now (1.020 ceiling), so the
       fidelity shot below is gated to the breath TROUGH (phase ~0,
       b ~ 0), where the composite must again be the photograph
       itself. The check's intent is unchanged: at zero breath the
       stack distorts nothing. */
    for (let i = 0; i < 40; i++) {
      const ph = await page.evaluate(() => Date.now() % 8000);
      if (ph < 600) break;
      await sleep(300);
    }
    await page.evaluate(() => window.__androidTest.step(2));
    const shotB = await page.screenshot({ type: "png" });
    fs.writeFileSync(path.join(__dirname, "rest-life-on.png"), shotB);
    /* force the stack off: the photograph underneath must be the same image */
    await page.evaluate(() => { document.getElementById("ah-life").style.transition = "none"; document.getElementById("ah-life").classList.remove("ah-on"); });
    await sleep(300);
    const shotC = await page.screenshot({ type: "png" });
    fs.writeFileSync(path.join(__dirname, "rest-life-off.png"), shotC);
    const { execSync } = require("child_process");
    const mad = execSync("python3 -c \"\n" +
      "import numpy as np,sys\n" +
      "from PIL import Image\n" +
      "a=np.asarray(Image.open(sys.argv[1]).convert('L').resize((156,88)),dtype=np.float32)\n" +
      "b=np.asarray(Image.open(sys.argv[2]).convert('L').resize((156,88)),dtype=np.float32)\n" +
      "print(round(float(np.mean(np.abs(a-b))),3))\" " +
      path.join(__dirname, "rest-life-on.png") + " " + path.join(__dirname, "rest-life-off.png")).toString().trim();
    check("B composite == photograph at breath trough (screenshot MAD < 0.6)", parseFloat(mad) < 0.6, "MAD " + mad);
    /* poke: the stack must leave, then return at rest */
    await page.evaluate(() => { document.getElementById("ah-life").style.transition = ""; });
    const poke = await page.evaluate(() => {
      const T = window.__androidTest;
      const before = T.life().on;
      T.poke("nose");
      return { before, during: T.life().on };
    });
    check("B poke: life was on, drops at bridge start", poke.before === true && poke.during === false, JSON.stringify(poke));
    const s3 = await waitFor(page, () => {
      const st = window.__androidTest.state();
      return st.current === "idle" && window.__androidTest.life().on
        ? { life: window.__androidTest.life(), current: st.current } : null;
    }, 60000, "return to rest with life on");
    check("B poke: back at rest with life on", s3.current === "idle" && s3.life.on === true, JSON.stringify(s3));
    check("B: no page errors", pageErrors.length === 0, pageErrors.join(" | ").slice(0, 300));
    await page.close();
  }

  await browser.close();
  server.close();
  console.log(failures ? ("SMOKE FAILURES: " + failures) : "SMOKE ALL PASS");
  process.exit(failures ? 1 : 0);
})().catch(e => { console.error("SMOKE ERROR", e); process.exit(2); });
