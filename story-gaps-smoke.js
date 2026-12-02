/* Story gaps 1/3/8 smoke check: story.html band + swim drawers, study.html
   excerpt. Pages' drawer pattern: drawers ship open in the DOM (visible
   with no JS); the page script closes them on init and the DETAILS /
   CONSULT button toggles them. Checks: content present + exact, toggle
   opens/closes, no-JS render shows the content, no overflow at desktop
   and 390px, no page errors. */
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
(async () => {
  await new Promise(r => server.listen(8941, r));
  const browser = await puppeteer.launch({ executablePath: CHROME, args: ["--no-sandbox"] });
  const page = await browser.newPage();
  let pageErrors = [];
  page.on("pageerror", e => pageErrors.push(String(e).slice(0, 200)));

  for (const w of [1280, 390]) {
    await page.setViewport({ width: w, height: 900 });
    await page.goto("http://127.0.0.1:8941/story.html", { waitUntil: "networkidle0", timeout: 60000 });
    const s = await page.evaluate(() => {
      const band = document.getElementById("keep-band");
      const swim = document.getElementById("keep-swim");
      return {
        overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        bandExists: !!band,
        bandText: band ? band.textContent.replace(/\s+/g, " ") : "",
        bandBtn: !!document.querySelector('[aria-controls="keep-band"]'),
        swimText: swim ? swim.textContent.replace(/\s+/g, " ") : ""
      };
    });
    check("story @" + w + ": no horizontal overflow", s.overflow <= 0, s.overflow);
    check("story @" + w + ": band drawer exists + button", s.bandExists && s.bandBtn);
    check("story @" + w + ": band has his words", s.bandText.includes("Demon Monkey guitar. 2020-2024."));
    check("story @" + w + ": band has Observer line", s.bandText.includes("charlotte observer article about us"));
    check("story @" + w + ": band has lineup", s.bandText.includes("@john.gaz (lead guitar)") && s.bandText.includes("@darek_225 (rhythm guitar)") && s.bandText.includes("@adam_rintamaa (drums)"));
    check("story @" + w + ": band has covers", s.bandText.includes("Metallica, Ozzy Osbourne, and Van Halen"));
    check("story @" + w + ": band has IG links", s.bandText.includes("Demon Monkey on Instagram") && s.bandText.includes("One of our first gigs"));
    check("story @" + w + ": swim has his words", s.swimText.includes("swam competitively since I was 5 stopped in college.") && s.swimText.includes("was year round swam for SwimMAC"));
    check("story @" + w + ": swim keeps resume lines", s.swimText.includes("captain 2023-24") && s.swimText.includes("Life Time"));

    await page.goto("http://127.0.0.1:8941/study.html", { waitUntil: "networkidle0", timeout: 60000 });
    const st = await page.evaluate(() => {
      const ex = document.querySelector(".drawer-quote.excerpt");
      return {
        overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        excerpt: ex ? ex.textContent.replace(/\s+/g, " ") : ""
      };
    });
    check("study @" + w + ": no horizontal overflow", st.overflow <= 0, st.overflow);
    check("study @" + w + ": excerpt present", !!st.excerpt);
    check("study @" + w + ": excerpt exact opening", st.excerpt.includes("Since the beginning of recorded history, human beings have expressed an innate desire for purpose and meaning."));
    check("study @" + w + ": excerpt exact close", st.excerpt.includes("A taste some people develop is one thing. Equipment every human arrives with is another."));
    check("study @" + w + ": excerpt attributed", st.excerpt.includes("UNIVERSAL SCHEMATIC") && st.excerpt.includes("THE BOOT SEQUENCE"));
  }

  /* toggle: JS init closes drawers; button opens, then closes */
  await page.setViewport({ width: 1280, height: 900 });
  await page.goto("http://127.0.0.1:8941/story.html", { waitUntil: "networkidle0", timeout: 60000 });
  const init = await page.evaluate(() => document.getElementById("keep-band").hidden);
  check("band drawer closed by JS init (page pattern)", init === true);
  await page.click('[aria-controls="keep-band"]');
  const opened = await page.evaluate(() => {
    const b = document.getElementById("keep-band");
    return !b.hidden && b.getClientRects().length > 0 &&
      document.querySelector('[aria-controls="keep-band"]').getAttribute("aria-expanded") === "true";
  });
  check("band drawer opens on click + visible", opened);
  await page.click('[aria-controls="keep-band"]');
  const closed = await page.evaluate(() => document.getElementById("keep-band").hidden);
  check("band drawer closes on second click", closed === true);

  await page.goto("http://127.0.0.1:8941/study.html", { waitUntil: "networkidle0", timeout: 60000 });
  await page.click('[aria-controls="drawer-book"]');
  const exVis = await page.evaluate(() => {
    const ex = document.querySelector(".drawer-quote.excerpt");
    return ex && ex.getClientRects().length > 0;
  });
  check("study excerpt visible when drawer open", !!exVis);

  /* no-JS: content visible in the static render */
  const page2 = await browser.newPage();
  await page2.setJavaScriptEnabled(false);
  await page2.setViewport({ width: 390, height: 900 });
  await page2.goto("http://127.0.0.1:8941/story.html", { waitUntil: "load", timeout: 60000 });
  const nj = await page2.evaluate(() => {
    const band = document.getElementById("keep-band");
    return band && !band.hidden && band.getClientRects().length > 0;
  });
  check("no-JS: band drawer content visible", !!nj);
  await page2.goto("http://127.0.0.1:8941/study.html", { waitUntil: "load", timeout: 60000 });
  const nj2 = await page2.evaluate(() => {
    const ex = document.querySelector(".drawer-quote.excerpt");
    return ex && ex.getClientRects().length > 0;
  });
  check("no-JS: excerpt visible", !!nj2);

  check("no page errors", pageErrors.length === 0, pageErrors.join(" | "));
  await browser.close();
  server.close();
  console.log(failures === 0 ? "\nALL CHECKS PASS" : "\n" + failures + " FAILURES");
  process.exit(failures === 0 ? 0 : 1);
})().catch(e => { console.error(e); process.exit(2); });
