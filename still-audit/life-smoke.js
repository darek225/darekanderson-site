/* Still-life smoke check: real headless Chromium against the
   real index.html + android-hero.js.

   HERO-STRAIGHT re-contract. The unified design has THREE
   states the living stack touches, and each world below tests
   the state it actually lives in:

   A. Default page: the rest is the playing idle loop (the
      straight base's own generation). The stack is DOWN at
      rest (it belongs to still states); a poke excursion
      returns to the playing loop, not to a still. This world
      asserts that shape.

   B. Reduced motion: the rest is the straight POSTER still
      with the stack up but frozen (no loop runs). The
      composite check (stack on vs stack forced off, screenshot
      MAD < 0.6) proves the stack composites the poster itself
      — no trough gating needed, the breath never moves.

   C. Fallback (the idle clip's request is aborted, so the
      player parks to the still rest via hubClipFailed): the
      original still-life world, unchanged in intent — stack up
      at rest with amplitude ~1, the breath transform moves,
      the composite is the poster at the breath trough, a poke
      drops the stack and the still rest restores it.

   Retired with the photo rest (hero-best's world, gone by
   Darek's Dec 3 direction): asserting the DEFAULT page rests
   on a still. The stack's contract did not shrink; it moved
   to the states where a still is actually on screen. */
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
  async function newTrackedPage() {
    const page = await browser.newPage();
    const pageErrors = [];
    page.on("pageerror", e => pageErrors.push(String(e).slice(0, 200)));
    await page.setViewport({ width: 1600, height: 900 });
    return { page, pageErrors };
  }

  /* ================= A. default: the video rest ================= */
  {
    const { page, pageErrors } = await newTrackedPage();
    await page.goto("http://127.0.0.1:8947/index.html", { waitUntil: "load", timeout: 90000 });
    await page.waitForFunction(() => !!window.__androidTest, { timeout: 30000 });
    const rest = await waitFor(page, () => {
      const T = window.__androidTest;
      const st = T.state();
      return st.current === "idle" && st.playing && !st.stillOn && !T.life().on
        ? { src: st.src, stillSrc: st.stillSrc } : null;
    }, 60000, "the unified idle rest");
    check("A rest: the idle loop is the rest (playing, still down, stack down)", !!rest, JSON.stringify(rest));
    check("A rest: the playing clip is idle.mp4", !!rest && /idle\.mp4$/.test(rest.src || ""), rest && rest.src);
    check("A rest: the bridge still is the straight poster", !!rest && rest.stillSrc === "android-darek-straight-poster.webp", rest && rest.stillSrc);
    await page.evaluate(() => window.__androidTest.poke("nose"));
    const back = await waitFor(page, () => {
      const T = window.__androidTest;
      const st = T.state();
      return st.spokesStarted > 0 && st.current === "idle" && st.playing && !st.stillOn
        ? { current: st.current } : null;
    }, 90000, "return to the idle loop after the poke");
    check("A poke: the excursion returns to the playing loop", !!back, JSON.stringify(back));
    check("A: no page errors", pageErrors.length === 0, pageErrors.join(" | ").slice(0, 300));
    await page.close();
  }

  /* ============ B. reduced motion: the poster rest ============ */
  {
    const { page, pageErrors } = await newTrackedPage();
    await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
    await page.goto("http://127.0.0.1:8947/index.html", { waitUntil: "load", timeout: 90000 });
    await page.waitForFunction(() => !!window.__androidTest, { timeout: 30000 });
    await sleep(2000);
    const rm = await page.evaluate(() => {
      const T = window.__androidTest;
      const st = T.state();
      return { stillOn: st.stillOn, playing: st.playing, stillSrc: st.stillSrc,
               lifeOn: T.life().on, amp: T.life().amp,
               breathT: document.getElementById("ah-life-breath").style.transform || "" };
    });
    check("B rest: the poster is the rest (still up, nothing playing)", rm.stillOn === true && rm.playing === false, JSON.stringify(rm));
    check("B rest: the still is the straight poster", rm.stillSrc === "android-darek-straight-poster.webp", rm.stillSrc);
    check("B rest: the stack is up but frozen (amp 0, no breath transform)", rm.lifeOn === true && rm.amp === 0 && rm.breathT === "", JSON.stringify(rm));
    /* the frozen stack composites the poster: on vs forced off
       must be the same picture */
    const shotOn = await page.screenshot({ type: "png" });
    fs.writeFileSync(path.join(__dirname, "rm-life-on.png"), shotOn);
    await page.evaluate(() => { document.getElementById("ah-life").style.transition = "none"; document.getElementById("ah-life").classList.remove("ah-on"); });
    await sleep(300);
    const shotOff = await page.screenshot({ type: "png" });
    fs.writeFileSync(path.join(__dirname, "rm-life-off.png"), shotOff);
    const { execSync } = require("child_process");
    const mad = execSync("python3 -c \"\n" +
      "import numpy as np,sys\n" +
      "from PIL import Image\n" +
      "a=np.asarray(Image.open(sys.argv[1]).convert('L').resize((156,88)),dtype=np.float32)\n" +
      "b=np.asarray(Image.open(sys.argv[2]).convert('L').resize((156,88)),dtype=np.float32)\n" +
      "print(round(float(np.mean(np.abs(a-b))),3))\" " +
      path.join(__dirname, "rm-life-on.png") + " " + path.join(__dirname, "rm-life-off.png")).toString().trim();
    check("B composite == poster (screenshot MAD < 0.6)", parseFloat(mad) < 0.6, "MAD " + mad);
    check("B: no page errors", pageErrors.length === 0, pageErrors.join(" | ").slice(0, 300));
    await page.close();
  }

  /* ===== C. fallback: the still rest with the living stack ===== */
  {
    const { page, pageErrors } = await newTrackedPage();
    await page.setRequestInterception(true);
    page.on("request", req => {
      if (req.url().includes("hero-clips/idle.mp4")) req.abort();
      else req.continue();
    });
    await page.goto("http://127.0.0.1:8947/index.html", { waitUntil: "load", timeout: 90000 });
    await page.waitForFunction(() => !!window.__androidTest, { timeout: 30000 });
    const fb = await waitFor(page, () => {
      const T = window.__androidTest;
      const st = T.state();
      return st.current === "idle" && !st.playing && st.stillOn && T.life().on
        ? { stillSrc: st.stillSrc } : null;
    }, 60000, "the fallback still rest");
    check("C rest: the still is the rest when the idle clip cannot load", !!fb, JSON.stringify(fb));
    check("C rest: the still is the straight poster", !!fb && fb.stillSrc === "android-darek-straight-poster.webp", fb && fb.stillSrc);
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
    check("C rest: current is idle", s1.current === "idle", s1.current);
    check("C rest: life hook reports on", s1.life.on === true);
    check("C rest: life amplitude ~1", s1.life.amp > 0.9, String(s1.life.amp));
    /* the sampled opacity above can land mid-fade (the fallback
       engaged ~1s before the sample; the CSS fade runs on wall
       clock while this renderer presents at 0.6 fps — the first
       run read 0.4815 mid-transition). Poll until the fade
       completes, then assert the same endpoint. */
    const opFinal = await waitFor(page, () => {
      const o = getComputedStyle(document.getElementById("ah-life")).opacity;
      return o === "1" ? o : null;
    }, 20000, "the life stack's fade-in completing");
    check("C rest: computed opacity reaches 1", opFinal === "1", String(opFinal));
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
    check("C breath: transform moves between samples", s1.breathT !== s2.breathT, s1.breathT + " -> " + s2.breathT);
    /* the fidelity shot is gated to the breath TROUGH (phase ~0,
       b ~ 0), where the composite must again be the poster itself:
       at zero breath the stack distorts nothing. */
    for (let i = 0; i < 40; i++) {
      const ph = await page.evaluate(() => Date.now() % 8000);
      if (ph < 600) break;
      await sleep(300);
    }
    await page.evaluate(() => window.__androidTest.step(2));
    const shotB = await page.screenshot({ type: "png" });
    fs.writeFileSync(path.join(__dirname, "rest-life-on.png"), shotB);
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
    check("C composite == poster at breath trough (screenshot MAD < 0.6)", parseFloat(mad) < 0.6, "MAD " + mad);
    /* poke: the stack must leave, then return with the still rest */
    await page.evaluate(() => { document.getElementById("ah-life").style.transition = ""; });
    const poke = await page.evaluate(() => {
      const T = window.__androidTest;
      const before = T.life().on;
      T.poke("nose");
      return { before, during: T.life().on };
    });
    check("C poke: life was on, drops at bridge start", poke.before === true && poke.during === false, JSON.stringify(poke));
    const s3 = await waitFor(page, () => {
      const st = window.__androidTest.state();
      return st.current === "idle" && !st.playing && st.stillOn && window.__androidTest.life().on
        ? { life: window.__androidTest.life(), current: st.current } : null;
    }, 60000, "return to the still rest with life on");
    check("C poke: back at the still rest with life on", s3.current === "idle" && s3.life.on === true, JSON.stringify(s3));
    check("C: no page errors", pageErrors.length === 0, pageErrors.join(" | ").slice(0, 300));
    await page.close();
  }

  await browser.close();
  server.close();
  console.log(failures ? ("SMOKE FAILURES: " + failures) : "SMOKE ALL PASS");
  process.exit(failures ? 1 : 0);
})().catch(e => { console.error("SMOKE ERROR", e); process.exit(2); });
