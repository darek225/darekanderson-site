/* Arcade Bubble Tank removal smoke (2026-12-03): Darek ordered the Bubble
   Tank toy off the Arcade page. Drives the real arcade.html in headless
   Chromium via puppeteer-core and proves: no bubble-toy slot/copy/errors,
   the remaining three toys mount and respond, the fish tank instance runs,
   390px has no horizontal overflow, and the shared toys.js bubble builder
   (deliberately left in place, with its t-gloss auto-mount) still builds a
   working toy when invoked on index.html, the other t-gloss page that
   loads toys.js.
   Run: node arcade-bubble-remove-smoke.js   (exit 0 = all pass) */
"use strict";
const http = require("http");
const fs = require("fs");
const path = require("path");
const ROOT = __dirname;

let puppeteer;
try { puppeteer = require("puppeteer-core"); }
catch (e) { puppeteer = require("/home/hatch/.local/lib/node_modules/lighthouse/node_modules/puppeteer-core"); }
const CHROME = process.env.CHROME_PATH ||
  "/home/hatch/.cache/ms-playwright/chromium_headless_shell-1/chrome-headless-shell-linux64/chrome-headless-shell";

const MIME = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webp": "image/webp", ".jpg": "image/jpeg", ".png": "image/png", ".svg": "image/svg+xml" };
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
  await new Promise(r => server.listen(8941, r));
  const browser = await puppeteer.launch({ executablePath: CHROME, args: ["--no-sandbox"] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 900 });
  page.on("pageerror", e => check("arcade: no page errors", false, String(e).slice(0, 200)));
  /* External hosts (fonts, Apple CDN art) cannot traverse this sandbox's
     egress proxy from headless Chrome (ERR_TUNNEL_CONNECTION_FAILED) — a
     known environment artifact, present on the unmodified page too. Only
     same-origin request failures count as page errors here. */
  page.on("requestfailed", r => {
    if (r.url().startsWith("http://127.0.0.1:8941/")) check("arcade: no local request failures", false, r.url());
    else console.log("INFO  external request blocked by sandbox egress (ignored): " + r.url().slice(0, 90));
  });

  /* ---- A. arcade page, desktop ---- */
  await page.goto("http://127.0.0.1:8941/arcade.html", { waitUntil: "networkidle0", timeout: 60000 });
  await page.waitForSelector('[data-toy="minesweeper"] .ms-grid', { timeout: 15000 });
  await sleep(600);

  const a = await page.evaluate(() => ({
    bubbleSlot: !!document.querySelector('[data-toy="bubble-tank"]'),
    bubbleTitle: document.body.textContent.includes("BUBBLE TANK"),
    bubbleCopy: document.body.textContent.includes("MAKE A BUBBLE"),
    slots: document.querySelectorAll(".arcade-toy-slot").length,
    toysMounted: window.__arcadeTest ? window.__arcadeTest.toysMounted() : -1,
    builderIntact: !!(window.__toys && typeof window.__toys.bubbleTank === "function"),
    note: (document.querySelector(".arcade-sec .arcade-note") || {}).textContent || ""
  }));
  check("arcade: no bubble-tank mount slot", !a.bubbleSlot);
  check("arcade: no BUBBLE TANK title anywhere", !a.bubbleTitle);
  check("arcade: no bubble-toy caption copy", !a.bubbleCopy);
  check("arcade: exactly 3 toy slots (no empty gap)", a.slots === 3, a.slots);
  check("arcade: 3 toys mounted", a.toysMounted === 3, a.toysMounted);
  check("arcade: shared toys.js bubble builder untouched", a.builderIntact);

  /* minesweeper responds */
  const ms = await page.evaluate(() => {
    const sec = document.querySelector('[data-toy="minesweeper"] section.toy');
    const before = sec.__ms.state();
    sec.querySelector(".ms-cell").click();
    const after = sec.__ms.state();
    return { cells: sec.querySelectorAll(".ms-cell").length, started: JSON.stringify(before) !== JSON.stringify(after) };
  });
  check("minesweeper: 81 cells", ms.cells === 81, ms.cells);
  check("minesweeper: first click changes state", ms.started);

  /* dev console responds */
  await page.evaluate(() => {
    const inp = document.querySelector('[data-toy="dev-console"] input');
    inp.focus(); inp.value = "help";
    inp.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
    inp.dispatchEvent(new KeyboardEvent("keyup", { key: "Enter", bubbles: true }));
  });
  await sleep(500);
  const con = await page.evaluate(() => {
    const sec = document.querySelector('[data-toy="dev-console"] section.toy');
    return { len: sec.textContent.length, log: window.__toyTest.log() };
  });
  check("dev console: help answered (log)", con.log.some(l => String(l).includes("console")), con.log.join(","));
  check("dev console: output present", con.len > 40, con.len);

  /* pip-boy responds */
  const pb = await page.evaluate(() => {
    const sec = document.querySelector('[data-toy="pipboy"] section.toy');
    const btn = sec.querySelector("button");
    const before = sec.querySelector(".pb-out").textContent;
    btn.click();
    return { before, after: sec.querySelector(".pb-out").textContent, log: window.__toyTest.log() };
  });
  check("pip-boy: panel press updates readout", pb.after !== pb.before && pb.after.length > 0, pb.after.slice(0, 40));
  check("pip-boy: press logged", pb.log.some(l => String(l).startsWith("pipboy:")), pb.log.join(","));

  /* fish tank instance runs (scroll into view so its IO starts it) */
  await page.evaluate(() => document.getElementById("tank-canvas").scrollIntoView());
  await sleep(2500);
  const tk = await page.evaluate(() => ({
    fish: window.__arcadeTest.tankFish(),
    running: window.__arcadeTest.tankRunning()
  }));
  check("tank: 13 fish", tk.fish === 13, tk.fish);
  check("tank: sim running", tk.running);

  /* ---- B. arcade page, 390px ---- */
  await page.setViewport({ width: 390, height: 844 });
  await page.goto("http://127.0.0.1:8941/arcade.html", { waitUntil: "networkidle0", timeout: 60000 });
  await page.waitForSelector('[data-toy="minesweeper"] .ms-grid', { timeout: 15000 });
  const m = await page.evaluate(() => ({
    sw: document.documentElement.scrollWidth,
    iw: window.innerWidth,
    toysMounted: window.__arcadeTest.toysMounted(),
    bubbleSlot: !!document.querySelector('[data-toy="bubble-tank"]')
  }));
  check("390px: no horizontal overflow", m.sw <= m.iw, m.sw + " vs " + m.iw);
  check("390px: 3 toys mounted, no bubble slot", m.toysMounted === 3 && !m.bubbleSlot, m.toysMounted);

  /* ---- C. retained code still works: index.html is the only other page
     that loads toys.js with a t-gloss body. Its auto-mount is a documented
     pre-existing no-op (index.html has no main/.page mount point), so prove
     the retained builder by invoking it directly on that page instead. ---- */
  const page2 = await browser.newPage();
  await page2.setViewport({ width: 1280, height: 900 });
  await page2.goto("http://127.0.0.1:8941/index.html", { waitUntil: "networkidle0", timeout: 60000 });
  await sleep(600);
  const c = await page2.evaluate(() => {
    if (!window.__toys || typeof window.__toys.bubbleTank !== "function") return { ok: false };
    const node = window.__toys.bubbleTank();
    return {
      ok: node.tagName === "SECTION" && node.querySelector("h2").textContent === "BUBBLE TANK",
      bubbles: node.querySelectorAll(".dom-bubble").length
    };
  });
  check("index.html: retained bubble builder still builds", c.ok);
  check("index.html: builder seeds 3 starter bubbles", c.bubbles === 3, c.bubbles);

  await browser.close();
  server.close();
  console.log(failures === 0 ? "\nALL PASS" : "\n" + failures + " FAILURE(S)");
  process.exit(failures === 0 ? 0 : 1);
})().catch(e => { console.error("SMOKE ERROR", e); process.exit(2); });
