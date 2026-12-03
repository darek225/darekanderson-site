/* BG REAL2 reference capture — runs faquino's ps3xmbwave (the RE port the
   Nagare project is built from, constant-for-constant) locally with the
   Date pinned, and grabs its canvas. Run: node bg-real2-refcapture.js */
"use strict";
const http = require("http");
const fs = require("fs");
const path = require("path");
const ROOT = "/home/hatch/workspace/nagare-ref/ps3xmbwave";
const OUT = path.join(__dirname, "bg-real2-captures");
fs.mkdirSync(OUT, { recursive: true });

let puppeteer;
try { puppeteer = require("puppeteer-core"); }
catch (e) { puppeteer = require("/home/hatch/.local/lib/node_modules/lighthouse/node_modules/puppeteer-core"); }
const CHROME = process.env.CHROME_PATH ||
  "/home/hatch/.cache/ms-playwright/chromium_headless_shell-1/chrome-headless-shell-linux64/chrome-headless-shell";

const MIME = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".png": "image/png", ".svg": "image/svg+xml", ".ico": "image/x-icon" };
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
const sleep = ms => new Promise(r => setTimeout(r, ms));

const PINS = [
  { name: "ref-day", iso: "2026-10-15T12:00:00" },
  { name: "ref-night", iso: "2026-10-15T00:00:00" },
  { name: "ref-evening", iso: "2026-10-15T19:00:00" }
];

(async () => {
  await new Promise(r => server.listen(0, r));
  const port = server.address().port;
  const browser = await puppeteer.launch({ executablePath: CHROME, args: ["--no-sandbox", "--use-gl=swiftshader", "--enable-unsafe-swiftshader"] });
  for (const pin of PINS) {
    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 720 });
    const errors = [];
    page.on("pageerror", e => errors.push(String(e)));
    page.on("console", m => { if (m.type() === "error" || m.type() === "warning") errors.push(m.type() + ": " + m.text()); });
    await page.evaluateOnNewDocument(iso => {
      /* Pin the clock to the target moment but let it ADVANCE in real
         time: a fully frozen Date also freezes the coldboot sequence
         (its steps blend on Date-based seconds), which parks the scene
         in the dark boot state forever. */
      const RealDate = Date;
      const OFFSET = new RealDate(iso).getTime() - RealDate.now();
      class FakeDate extends RealDate {
        constructor(...a) { super(...(a.length ? a : [RealDate.now() + OFFSET])); }
        static now() { return RealDate.now() + OFFSET; }
      }
      window.Date = FakeDate;
    }, pin.iso);
    await page.goto(`http://127.0.0.1:${port}/index.html?ui=off`, { waitUntil: "domcontentloaded", timeout: 90000 });
    await sleep(45000); /* coldboot sequence hands over; particle pool fills */
    const shot = await page.screenshot({ type: "png" });
    fs.writeFileSync(path.join(OUT, `${pin.name}-1280x720.png`), shot);
    console.log(pin.name, "captured", shot.length, "bytes; errors:", errors.slice(0, 3).join(" | "));
    await page.close();
  }
  await browser.close();
  server.close();
})().catch(e => { console.error(e); process.exit(1); });
