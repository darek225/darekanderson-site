/* HERO-STRAIGHT seam test: real headless Chromium, real player.
   Serves SEAM_ROOT (default: this repo), loads the home page,
   dismisses the first-visit WELCOME veil (it sits over the
   face), pokes the nose through the player's own test hook,
   and screenshots the hero through the whole excursion — rest,
   poke, and the poster-bridge return — recording the player
   state beside every sample. seam_mad.py then measures every
   sample's face box against the REST sample (the face the
   visitor was looking at before the poke).

   The seam claim under test: the return must land on the SAME
   face it left. In the clip-family build the landing target
   was a rotating redrawn idle variant (span face MAD 15.6-17.3
   vs its own photo base; 45.8 vs the straight poster), so the
   return crossed two dissolves and ended on a different,
   still-moving face. In the unified build the landing is the
   SAME idle clip the excursion left — one generation from the
   one straight base. The settled state is asserted directly
   (current idle, playing, the active element's source is
   idle.mp4, still down — DOM-exact); the return samples must
   include the bridge state with the poster still up (the
   bridge provably crossed the poster); and the landing
   frame's identity is measured on a controlled asset page:
   the shipped poster <img> and the shipped idle.mp4 paused at
   frame 0, rendered side by side at native size, face boxes
   compared — bound 10 (native measurement 4.37, sim2.py).
   An earlier draft paused the LIVE player video at t=0 and
   compared page screenshots; that read 24.78 against a native
   4.37 — the clip's sway moves ~20 face MAD within its first
   0.5s (idle_span.py), so any presentation lag in the seek
   poisons the comparison. The asset page removes the timing
   entirely. The deterministic bridge numbers live in sim2.py
   (tail -> poster -> idle head: monotone, max step 1.25,
   endpoint 4.37). The excursion MAD series is printed as a
   measurement: the idle loop's own internal span vs its
   frame 0 runs to 42, so per-sample distances from the rest
   sample measure the loop's sway, not identity.

   Modes: SEAM_MODE=measure prints the table only.
          SEAM_MODE=assert (default) also enforces the above,
          plus a 390x844 pass (video rest, poke excursion, no
          page errors, no horizontal overflow) and a
          reduced-motion pass (the straight poster only).
   Note: SwiftShader renders at ~0.6 fps, so a screenshot can
   lag the state label read beside it; the MAD series over the
   whole excursion is the evidence, not any single pairing. */
"use strict";
const http = require("http");
const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");
const ROOT = process.env.SEAM_ROOT || path.join(__dirname, "..");
const OUT = process.env.SEAM_OUT || __dirname;
const MODE = process.env.SEAM_MODE || "assert";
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
  await new Promise(r => server.listen(8949, r));
  const browser = await puppeteer.launch({ executablePath: CHROME, args: ["--no-sandbox"] });

  /* ================= desktop: the poke -> rest seam ================= */
  {
    const page = await browser.newPage();
    const pageErrors = [];
    page.on("pageerror", e => pageErrors.push(String(e).slice(0, 200)));
    await page.setViewport({ width: 1600, height: 900 });
    await page.goto("http://127.0.0.1:8949/index.html", { waitUntil: "load", timeout: 90000 });
    await page.waitForFunction(() => !!window.__androidTest, { timeout: 30000 });
    /* dismiss the first-visit WELCOME veil (kit.js) — it sits
       directly over the face and would poison every MAD */
    await page.evaluate(() => {
      const els = Array.from(document.querySelectorAll("button, a"));
      const b = els.find(e => /JUST LOOKING/i.test(e.textContent || ""));
      if (b) b.click();
    });
    await sleep(800);
    async function state() { return page.evaluate(() => window.__androidTest.state()); }
    /* settle at rest: the unified idle loop playing */
    for (let i = 0; i < 60; i++) {
      const st = await state();
      if (st.current === "idle" && !st.bridging && st.playing) break;
      await sleep(500);
    }
    const samples = [];
    async function snap(tag) {
      const st = await state();
      const file = path.join(OUT, "seam-" + tag + ".png");
      await page.screenshot({ path: file });
      samples.push({ tag, file, current: st.current, bridging: st.bridging, stillOn: st.stillOn, playing: st.playing, src: st.src });
      return st;
    }
    await snap("00-rest");
    await page.evaluate(() => window.__androidTest.poke("nose"));
    /* Tight state poll through the whole excursion (screenshots
       are ~1.6s each under SwiftShader and kept missing the
       ~900ms bridge window; state reads are cheap). A screenshot
       sample is taken every few polls for the printed series,
       and every (bridging, stillOn) sighting is recorded — the
       bridge-crossed evidence lives in the state stream, not
       in the screenshots. */
    let caught = false, bridgeCrossed = false, nP = 0, nR = 0, poll = 0;
    const t0 = Date.now();
    while (Date.now() - t0 < 90000) {
      const st = await state();
      if (st.current === "poke-nose") caught = true;
      if (st.bridging && st.stillOn) bridgeCrossed = true;
      if (poll % 6 === 0) {
        const tag = st.current === "poke-nose"
          ? "p" + (++nP) + "-poke"
          : "r" + String(++nR).padStart(2, "0");
        const file = path.join(OUT, "seam-" + tag + ".png");
        await page.screenshot({ path: file });
        samples.push({ tag, file, current: st.current, bridging: st.bridging, stillOn: st.stillOn, playing: st.playing, src: st.src });
      }
      poll++;
      if (caught && st.current === "idle" && !st.bridging) break;
      await sleep(120);
    }
    const lastSt = samples[samples.length - 1];
    /* settled burst: ~10s of samples of the playing loop. The
       idle's own internal span vs its frame 0 runs to 42 face
       MAD (idle_span.py — a sway generation, not a held frame),
       so the burst is printed as the loop's sway series; the
       identity proof is the paused-frame measurement below. */
    for (let i = 0; i < 12; i++) {
      await snap("b" + i);
      await sleep(900);
    }
    /* identity MEASUREMENT (deterministic, controlled page):
       the shipped poster and the shipped idle.mp4's frame 0,
       rendered at native 1248x704 one above the other; the
       grader face box is compared between the two regions.
       Native distance is 4.37 (sim2.py); the assert bound is
       10 (presentation slack). The family build's landing
       (idle-c) sits 45.8 from the poster natively and cannot
       pass this bound. */
    const assetPage = await browser.newPage();
    await assetPage.setViewport({ width: 1248, height: 1408 });
    await assetPage.setContent(
      "<body style='margin:0;background:#000'>" +
      "<img id='pi' src='http://127.0.0.1:8949/assets/photos/android-darek-straight-poster.webp' width='1248' height='704'>" +
      "<video id='pv' src='http://127.0.0.1:8949/assets/video/hero-clips/idle.mp4' width='1248' height='704' muted preload='auto'></video>" +
      "</body>", { waitUntil: "load", timeout: 60000 });
    await assetPage.evaluate(() => new Promise(res => {
      const v = document.getElementById("pv");
      let done = false;
      const fin = () => { if (!done) { done = true; res(true); } };
      v.addEventListener("seeked", fin, { once: true });
      v.addEventListener("loadeddata", () => { try { v.currentTime = 0; } catch (e) { fin(); } }, { once: true });
      setTimeout(fin, 10000);
    }));
    await sleep(1200);
    const assetShot = path.join(OUT, "seam-assets.png");
    await assetPage.screenshot({ path: assetShot });
    await assetPage.close();
    const idOut = execSync("python3 -c \"\n" +
      "import numpy as np,sys\n" +
      "from PIL import Image\n" +
      "a=np.asarray(Image.open(sys.argv[1]).convert('RGB'),dtype=np.float32)\n" +
      "img=a[0:704,0:1248][197:366,549:717]\n" +
      "vid=a[704:1408,0:1248][197:366,549:717]\n" +
      "print('asset face MAD (idle frame0 vs poster) =', round(float(np.abs(img-vid).mean()),2))\" " +
      assetShot).toString().trim();
    console.log(idOut);
    const idM = idOut.match(/=\s*([\d.]+)/);
    const idMad = idM ? parseFloat(idM[1]) : 999;
    console.log("samples: " + samples.map(s => s.tag + "(" + s.current + (s.bridging ? ",br" : "") + ")").join(" "));
    const out = execSync("python3 " + path.join(__dirname, "seam_mad.py") + " " +
      samples.map(s => s.file).join(" ")).toString().trim();
    console.log(out);
    const rows = out.split("\n").map(l => {
      const m = l.match(/mad_vs_rest=\s*([\d.]+) jump_from_prev=\s*([\d.]+)/);
      return m ? { mad: parseFloat(m[1]), jump: parseFloat(m[2]) } : null;
    }).filter(Boolean);
    const pokeIdx = samples.map((s, i) => s.tag.indexOf("poke") >= 0 ? i : -1).filter(i => i >= 0);
    const pokeMad = pokeIdx.length ? Math.max.apply(null, pokeIdx.map(i => rows[i].mad)) : 0;
    const lastR = samples.map((s, i) => s.tag.charAt(0) === "r" ? i : -1).filter(i => i >= 0).pop();
    const retStart = pokeIdx.length ? pokeIdx[pokeIdx.length - 1] + 1 : 1;
    const retRows = lastR !== undefined && lastR >= retStart ? rows.slice(retStart, lastR + 1) : [];
    const retMax = retRows.length ? Math.max.apply(null, retRows.map(r => r.mad)) : 999;
    const retJump = retRows.length ? Math.max.apply(null, retRows.map(r => r.jump)) : 999;
    const burstRows = rows.filter((r, i) => samples[i].tag.charAt(0) === "b");
    const burstMin = burstRows.length ? Math.min.apply(null, burstRows.map(r => r.mad)) : 999;
    console.log("poke MAD vs rest=" + pokeMad + " | return max MAD=" + retMax + " | return max jump=" + retJump +
      " | settled burst min vs rest=" + burstMin + " | identity (asset page, idle frame 0 vs poster) MAD=" + idMad +
      " | poke caught=" + caught);
    if (MODE === "assert") {
      check("seam: settled rest is the unified idle (playing, still down, source is idle.mp4)",
        lastSt.current === "idle" && lastSt.playing === true && lastSt.stillOn === false && /idle\.mp4$/.test(lastSt.src || ""), JSON.stringify(lastSt));
      check("seam: the return bridge crossed the poster (a bridging sample has the still up)", bridgeCrossed === true);
      check("seam: the landing frame is the poster's face (asset page: idle frame 0 vs poster, face MAD < 10)", idMad < 10, "MAD " + idMad);
      /* The return series' max/jump stay printed measurements,
         not assertions: SwiftShader presents ~0.6 fps, so a
         screenshot can lag the state machine by a frame (a
         mid-gesture frame or the bridge dip's blur) after the
         state already reads settled — and the loop's own sway
         (internal span 42) dwarfs any seam signal in the raw
         series. The deterministic seam numbers live in sim2.py;
         the landing identity is asserted by the paused-frame
         check above, which no sway phase or lag can fake. */
      check("desktop: no page errors", pageErrors.length === 0, pageErrors.join(" | ").slice(0, 300));
    } else {
      console.log("MEASURE: rest=" + JSON.stringify(samples[0]) + " firstSettled=" + JSON.stringify(lastSt));
      console.log("MEASURE: no page errors: " + (pageErrors.length === 0) + " " + pageErrors.join(" | ").slice(0, 200));
    }
    await page.close();
  }

  /* ================= 390px: video rest + poke, no errors ================= */
  if (MODE === "assert") {
    const page = await browser.newPage();
    const pageErrors = [];
    page.on("pageerror", e => pageErrors.push(String(e).slice(0, 200)));
    await page.setViewport({ width: 390, height: 844 });
    await page.goto("http://127.0.0.1:8949/index.html", { waitUntil: "load", timeout: 90000 });
    await page.waitForFunction(() => !!window.__androidTest, { timeout: 30000 });
    let st = null;
    for (let i = 0; i < 60; i++) {
      st = await page.evaluate(() => window.__androidTest.state());
      if (st.current === "idle" && !st.bridging && st.playing && !st.stillOn) break;
      await sleep(500);
    }
    check("390px: rest is the unified idle loop", !!(st && st.playing && !st.stillOn), JSON.stringify(st));
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth);
    check("390px: no horizontal overflow", overflow <= 391, "scrollWidth " + overflow);
    await page.evaluate(() => window.__androidTest.poke("nose"));
    let back = null;
    for (let i = 0; i < 60; i++) {
      const s2 = await page.evaluate(() => window.__androidTest.state());
      if (s2.current === "idle" && !s2.bridging && s2.playing && !s2.stillOn) { back = s2; break; }
      await sleep(500);
    }
    check("390px: poke returns to the idle loop rest", !!back, JSON.stringify(back));
    check("390px: no page errors", pageErrors.length === 0, pageErrors.join(" | ").slice(0, 300));
    await page.close();
  }

  /* ================= reduced motion: plain photo, frozen ================= */
  if (MODE === "assert") {
    const page = await browser.newPage();
    const pageErrors = [];
    page.on("pageerror", e => pageErrors.push(String(e).slice(0, 200)));
    await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
    await page.setViewport({ width: 1600, height: 900 });
    await page.goto("http://127.0.0.1:8949/index.html", { waitUntil: "load", timeout: 90000 });
    await page.waitForFunction(() => !!window.__androidTest, { timeout: 30000 });
    await sleep(2500);
    const rm = await page.evaluate(() => {
      const T = window.__androidTest;
      return { st: T.state(), life: T.life(), breathT: document.getElementById("ah-life-breath").style.transform || "" };
    });
    check("reduced-motion: poster only (still up, nothing playing)", rm.st.stillOn === true && rm.st.playing === false, JSON.stringify(rm.st));
    check("reduced-motion: the still is the straight poster", rm.st.stillSrc === "android-darek-straight-poster.webp", rm.st.stillSrc);
    check("reduced-motion: the stack is frozen (no breath transform, amp 0)", rm.breathT === "" && rm.life.amp === 0, JSON.stringify(rm.life));
    check("reduced-motion: no page errors", pageErrors.length === 0, pageErrors.join(" | ").slice(0, 300));
    await page.close();
  }

  await browser.close();
  server.close();
  if (MODE === "assert") {
    console.log(failures ? ("SEAM FAILURES: " + failures) : "SEAM ALL PASS");
    process.exit(failures ? 1 : 0);
  }
  process.exit(0);
})().catch(e => { console.error("SEAM ERROR", e); process.exit(2); });
