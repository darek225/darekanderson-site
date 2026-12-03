// BG REALISM ROUND 2 — perf A/B at 960x600, identical conditions.
// Serves the worktree; for the "before" run it intercepts
// /assets/bg-faithful.js with the origin/main (bg-faithful-2) bytes.
// Metric: the module's own frameMs EMA via window.__bgTest, sampled
// 5x at 1s intervals after a 15s settle; reports the median.
"use strict";
const http = require("http"), fs = require("fs"), path = require("path");
const { execSync } = require("child_process");
const puppeteer = require("/home/hatch/.local/lib/node_modules/lighthouse/node_modules/puppeteer-core");
const ROOT = __dirname;
const MIME = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webp": "image/webp", ".jpg": "image/jpeg", ".png": "image/png", ".svg": "image/svg+xml" };
const beforeJs = execSync("git show origin/main:assets/bg-faithful.js", { cwd: ROOT });
let mode = "after";
const server = http.createServer((req, res) => {
  const u = new URL(req.url, "http://x");
  let p = u.pathname === "/" ? "/index.html" : u.pathname;
  if (mode === "before" && p === "/assets/bg-faithful.js") {
    res.writeHead(200, { "Content-Type": "text/javascript" }); res.end(beforeJs); return;
  }
  const file = path.join(ROOT, p);
  fs.readFile(file, (e, buf) => {
    if (e) { res.writeHead(404); res.end(); return; }
    if (/\.(mp4|webm|mov)$/.test(p)) { res.writeHead(204); res.end(); return; }
    res.writeHead(200, { "Content-Type": MIME[path.extname(p)] || "application/octet-stream" });
    res.end(buf);
  });
});
(async () => {
  await new Promise(r => server.listen(0, r));
  const port = server.address().port;
  const browser = await puppeteer.launch({
    executablePath: "/home/hatch/.cache/ms-playwright/chromium_headless_shell-1/chrome-headless-shell-linux64/chrome-headless-shell",
    args: ["--no-sandbox", "--use-gl=swiftshader", "--enable-unsafe-swiftshader"],
  });
  for (const m of ["before", "after"]) {
    mode = m;
    const page = await browser.newPage();
    await page.setViewport({ width: 960, height: 600 });
    await page.goto(`http://127.0.0.1:${port}/index.html?bg=webgl&bgpreset=day&bgtime=1200`, { waitUntil: "load", timeout: 60000 });
    await page.waitForFunction("window.__bgTest && window.__bgTest.renderer==='wave-faithful'", { timeout: 60000 });
    await new Promise(r => setTimeout(r, 15000));
    const samples = [];
    for (let i = 0; i < 5; i++) {
      samples.push(await page.evaluate("window.__bgFaithfulTest.frameMs()"));
      await new Promise(r => setTimeout(r, 1000));
    }
    samples.sort((a, b) => a - b);
    console.log(m, "frameMs samples:", samples.map(v => +v.toFixed(2)).join(", "), "median:", +samples[2].toFixed(2));
    await page.close();
  }
  await browser.close(); server.close();
})().catch(e => { console.error("FATAL", e); process.exit(1); });
