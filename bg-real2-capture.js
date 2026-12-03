/* BG REAL2 capture — grabs the faithful background canvas at pinned
   preset/time combos from the real index.html. Run: node bg-real2-capture.js <tag>
   Writes bg-real2-captures/<tag>-<pin>-<WxH>.png + a stats JSON. */
"use strict";
const http = require("http");
const fs = require("fs");
const path = require("path");
const ROOT = __dirname;
const TAG = process.argv[2] || "before";
const OUT = path.join(ROOT, "bg-real2-captures");
fs.mkdirSync(OUT, { recursive: true });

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
const sleep = ms => new Promise(r => setTimeout(r, ms));

const PINS = [
  { name: "day", q: "bgpreset=day&bgtime=12:00" },
  { name: "night", q: "bgpreset=night&bgtime=00:00" },
  { name: "higure", q: "bgpreset=higure&bgtime=18:30" }
];
const SIZES = [[1280, 720], [1920, 1080]];

(async () => {
  await new Promise(r => server.listen(0, r));
  const port = server.address().port;
  const browser = await puppeteer.launch({ executablePath: CHROME, args: ["--no-sandbox", "--use-gl=swiftshader", "--enable-unsafe-swiftshader"] });
  const stats = {};
  for (const [w, h] of SIZES) {
    for (const pin of PINS) {
      const page = await browser.newPage();
      await page.setViewport({ width: w, height: h });
      const errors = [];
      page.on("pageerror", e => errors.push(String(e)));
      await page.setRequestInterception(true);
      page.on("request", r => {
        const u = r.url();
        if (/\.(mp4|webm|mov|jpg|jpeg|webp|gif|woff2?|ttf)(\?|$)/i.test(u)) r.abort().catch(() => {});
        else r.continue().catch(() => {});
      });
      await page.goto(`http://127.0.0.1:${port}/index.html?bg=webgl&${pin.q}`, { waitUntil: "domcontentloaded", timeout: 90000 });
      await page.waitForFunction(() => window.__bgTest && window.__bgTest.renderer === "wave-faithful", { timeout: 30000 }).catch(() => {});
      await sleep(7000); /* warmup + settle */
      const info = await page.evaluate(() => {
        const cv = document.getElementById("bg-canvas");
        const t = window.__bgFaithfulTest || {};
        return {
          data: cv ? cv.toDataURL("image/png") : null,
          renderer: window.__bgTest && window.__bgTest.renderer,
          alive: t.alive ? t.alive() : null,
          draws: t.draws ? t.draws() : null,
          frameMs: t.frameMs ? +t.frameMs().toFixed(2) : null,
          version: window.__bgFaithful && window.__bgFaithful.version
        };
      });
      const key = `${pin.name}-${w}x${h}`;
      stats[key] = { renderer: info.renderer, alive: info.alive, draws: info.draws, frameMs: info.frameMs, version: info.version, errors };
      if (info.data) fs.writeFileSync(path.join(OUT, `${TAG}-${key}.png`), Buffer.from(info.data.split(",")[1], "base64"));
      console.log(key, JSON.stringify(stats[key]));
      await page.close();
    }
  }
  fs.writeFileSync(path.join(OUT, `${TAG}-stats.json`), JSON.stringify(stats, null, 2));
  await browser.close();
  server.close();
})().catch(e => { console.error(e); process.exit(1); });
