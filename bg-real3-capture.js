/* BG REAL3 capture — grabs the background canvas for the default (v2)
   and the ?bg=webgl (faithful) builds at pinned combos.
   Run: node bg-real3-capture.js <tag>
   Writes bg-real3-captures/<tag>-<name>-<WxH>.png + stats JSON. */
"use strict";
const http = require("http");
const fs = require("fs");
const path = require("path");
const ROOT = __dirname;
const TAG = process.argv[2] || "before";
const OUT = path.join(ROOT, "bg-real3-captures");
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

const SHOTS = [
  { name: "v2", q: "" },
  { name: "webgl-day", q: "bg=webgl&bgpreset=day&bgtime=12:00" },
  { name: "webgl-night", q: "bg=webgl&bgpreset=night&bgtime=00:00" },
  { name: "webgl-higure", q: "bg=webgl&bgpreset=higure&bgtime=18:30" }
];
const SIZES = [[1280, 720], [1920, 1080]];
const ONLY = process.argv[3] ? process.argv[3].split(",") : null;

(async () => {
  await new Promise(r => server.listen(0, r));
  const port = server.address().port;
  const browser = await puppeteer.launch({ executablePath: CHROME, args: ["--no-sandbox", "--use-gl=swiftshader", "--enable-unsafe-swiftshader"] });
  const stats = {};
  for (const [w, h] of SIZES) {
    for (const shot of SHOTS) {
      if (ONLY && !ONLY.includes(shot.name)) continue;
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
      const url = `http://127.0.0.1:${port}/index.html${shot.q ? "?" + shot.q : ""}`;
      await page.goto(url, { waitUntil: "domcontentloaded", timeout: 90000 });
      if (shot.name.startsWith("webgl")) {
        await page.waitForFunction(() => window.__bgTest && window.__bgTest.renderer === "wave-faithful", { timeout: 30000 }).catch(() => {});
      }
      await sleep(9000); /* warmup + settle (particle pool fills) */
      const info = await page.evaluate(() => {
        const cv = document.getElementById("bg-canvas");
        const t = window.__bgFaithfulTest || {};
        return {
          data: cv ? cv.toDataURL("image/png") : null,
          renderer: window.__bgTest && window.__bgTest.renderer,
          alive: t.alive ? t.alive() : null,
          frameMs: t.frameMs ? +t.frameMs().toFixed(2) : null,
          version: window.__bgFaithful && window.__bgFaithful.version
        };
      });
      const key = `${shot.name}-${w}x${h}`;
      stats[key] = { renderer: info.renderer, alive: info.alive, frameMs: info.frameMs, version: info.version, errors };
      if (info.data) fs.writeFileSync(path.join(OUT, `${TAG}-${key}.png`), Buffer.from(info.data.split(",")[1], "base64"));
      console.log(key, JSON.stringify(stats[key]));
      /* extra poses for the day pin: the wave is a living sim, so
         grade a small pose set, not one frozen frame */
      if (shot.name === "webgl-day") {
        for (let pi = 2; pi <= 3; pi++) {
          await sleep(6000);
          const d2 = await page.evaluate(() => {
            const cv = document.getElementById("bg-canvas");
            return cv ? cv.toDataURL("image/png") : null;
          });
          if (d2) fs.writeFileSync(path.join(OUT, `${TAG}-${key}-p${pi}.png`), Buffer.from(d2.split(",")[1], "base64"));
          console.log(key + "-p" + pi, "saved");
        }
      }
      await page.close();
    }
  }
  fs.writeFileSync(path.join(OUT, `${TAG}-stats.json`), JSON.stringify(stats, null, 2));
  await browser.close();
  server.close();
})().catch(e => { console.error(e); process.exit(1); });
