// BG REALISM ROUND 2 — perf A/B, deterministic render-loop timing.
// Loads each build standalone (no page content), renders 40 frames
// back-to-back at 960x600 with a fixed time step after 15 warm
// frames, times the loop. Alternates before/after three times.
"use strict";
const http = require("http"), fs = require("fs"), path = require("path");
const { execSync } = require("child_process");
const puppeteer = require("/home/hatch/.local/lib/node_modules/lighthouse/node_modules/puppeteer-core");
const ROOT = __dirname;
const afterJs = fs.readFileSync(path.join(ROOT, "assets/bg-faithful.js"));
const beforeJs = execSync("git show origin/main:assets/bg-faithful.js", { cwd: ROOT });

function page(mod) {
  return "<!doctype html><meta charset=\"utf-8\"><canvas id=\"c\" width=\"960\" height=\"600\"></canvas>\n"
    + "<script src=\"/" + mod + "\"></" + "script>\n"
    + "<script>\n"
    + "var cv=document.getElementById('c');\n"
    + "var pal={hW:233,hG:258,s:70,l:60};\n"
    + "window.addEventListener('load', function(){\n"
    + "  setTimeout(function(){\n"
    + "    for(var i=0;i<15;i++) window.__bgFaithful.render(cv, i/60, pal);\n"
    + "    var t0=performance.now(); var N=40;\n"
    + "    for(var j=0;j<N;j++) window.__bgFaithful.render(cv, (15+j)/60, pal);\n"
    + "    window.__msPerFrame=(performance.now()-t0)/N;\n"
    + "    window.__done=true;\n"
    + "  }, 50);\n"
    + "});\n"
    + "</" + "script>";
}

const server = http.createServer((req, res) => {
  const u = new URL(req.url, "http://x");
  if (u.pathname === "/after.js") { res.writeHead(200, { "Content-Type": "text/javascript" }); res.end(afterJs); return; }
  if (u.pathname === "/before.js") { res.writeHead(200, { "Content-Type": "text/javascript" }); res.end(beforeJs); return; }
  if (u.pathname.startsWith("/page-")) {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(page(u.pathname === "/page-before" ? "before.js" : "after.js"));
    return;
  }
  res.writeHead(404); res.end();
});
(async () => {
  await new Promise(r => server.listen(0, r));
  const port = server.address().port;
  const browser = await puppeteer.launch({
    executablePath: "/home/hatch/.cache/ms-playwright/chromium_headless_shell-1/chrome-headless-shell-linux64/chrome-headless-shell",
    args: ["--no-sandbox", "--use-gl=swiftshader", "--enable-unsafe-swiftshader"],
  });
  const results = { before: [], after: [] };
  for (let round = 0; round < 3; round++) {
    for (const m of ["before", "after"]) {
      const pg = await browser.newPage();
      await pg.setViewport({ width: 960, height: 600 });
      pg.on("pageerror", e => console.log("PAGEERROR", String(e).slice(0, 160)));
      await pg.goto(`http://127.0.0.1:${port}/page-${m}?bgpreset=day&bgtime=1200`, { waitUntil: "load", timeout: 60000 });
      await pg.waitForFunction("window.__done===true", { timeout: 240000 });
      results[m].push(+(await pg.evaluate("window.__msPerFrame")).toFixed(2));
      await pg.close();
    }
  }
  const med = a => a.slice().sort((x, y) => x - y)[1];
  console.log("before ms/frame:", results.before.join(", "), "median:", med(results.before));
  console.log("after  ms/frame:", results.after.join(", "), "median:", med(results.after));
  await browser.close(); server.close();
})().catch(e => { console.error("FATAL", e); process.exit(1); });
