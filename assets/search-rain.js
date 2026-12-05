/* Search — rain on the window glass.
   A canvas layer over the aqua world (under the chrome) that simulates
   rain beading on a pane, modelled on how it actually behaves:
   condensation nucleates as micro-droplets; sitting droplets grow by
   condensation and by swallowing neighbours until they pass a release
   size, then gravity wins — they run down the glass on a slightly
   wobbling path, accelerating, eating droplets in their path, shedding
   water into a wet trail and the odd satellite droplet, until they have
   shed enough to stop and sit again. Trails dry over ~13 seconds.
   Droplets are drawn from a pre-rendered sprite (soft shadow, bright
   rim, top specular, bottom caustic) so they read as water, not
   particles. Presentation only — never touches search behaviour.
   Pauses when the tab is hidden or the layer leaves the viewport.
   prefers-reduced-motion: one static droplet field, no simulation.
   Dec 5 visibility retune: the first tuning rendered correctly but
   below the visibility floor on the bright gradient (beads 3-9px at
   low alpha, ink under 1% of the pane, measured) — bead scale,
   sprite contrast, trail wetness and run cadence raised until the
   rain reads at arm's length; physics model unchanged. */
(function () {
  "use strict";
  var world = document.querySelector(".aqua-world");
  if (!world) return;
  var canvas = document.createElement("canvas");
  canvas.className = "aqua-rain";
  canvas.setAttribute("aria-hidden", "true");
  world.appendChild(canvas);
  var ctx = canvas.getContext("2d");
  if (!ctx) return;

  var REDUCED = !!(window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* ---------- droplet sprites (drawn once) ---------- */
  var SPR = 96, SRAD = 38, SK = SPR / (2 * SRAD); /* sprite px per body radius */
  var sprite = document.createElement("canvas");
  sprite.width = SPR; sprite.height = SPR;
  (function buildSprite() {
    var c = sprite.getContext("2d"), cx = SPR / 2, cy = SPR / 2;
    var g = c.createRadialGradient(cx + 2, cy + 5, 4, cx + 2, cy + 5, 46);
    g.addColorStop(0, "rgba(3,48,78,0.62)");
    g.addColorStop(0.7, "rgba(3,48,78,0.30)");
    g.addColorStop(1, "rgba(3,48,78,0)");
    c.fillStyle = g; c.fillRect(0, 0, SPR, SPR);
    c.beginPath(); c.arc(cx, cy, SRAD, 0, 6.2832);
    g = c.createRadialGradient(cx - 8, cy - 10, 3, cx, cy, SRAD);
    g.addColorStop(0, "rgba(255,255,255,0.26)");
    g.addColorStop(0.45, "rgba(205,238,252,0.12)");
    g.addColorStop(0.78, "rgba(110,190,228,0.30)");
    g.addColorStop(0.93, "rgba(235,250,255,0.46)");
    g.addColorStop(1, "rgba(245,253,255,0.62)");
    c.fillStyle = g; c.fill();
    /* dark refraction rim low on the bead — the edge that bends light
       away is what makes a droplet read against a bright background */
    c.beginPath();
    c.arc(cx, cy, SRAD - 1.6, Math.PI * 0.12, Math.PI * 0.88);
    c.strokeStyle = "rgba(3,50,80,0.52)";
    c.lineWidth = 3.2; c.stroke();
    c.save();
    c.beginPath(); c.arc(cx, cy, SRAD, 0, 6.2832); c.clip();
    g = c.createRadialGradient(cx, cy + SRAD * 0.72, 1, cx, cy + SRAD * 0.72, SRAD * 0.55);
    g.addColorStop(0, "rgba(255,255,255,0.80)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    c.fillStyle = g;
    c.fillRect(cx - SRAD, cy + SRAD * 0.2, SRAD * 2, SRAD * 0.8);
    c.restore();
    c.save();
    c.translate(cx - SRAD * 0.34, cy - SRAD * 0.38);
    c.rotate(-0.5); c.scale(1, 0.55);
    g = c.createRadialGradient(0, 0, 0.5, 0, 0, SRAD * 0.30);
    g.addColorStop(0, "rgba(255,255,255,0.85)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    c.fillStyle = g;
    c.beginPath(); c.arc(0, 0, SRAD * 0.30, 0, 6.2832); c.fill();
    c.restore();
    c.beginPath();
    c.arc(cx, cy, SRAD - 1.2, Math.PI * 1.08, Math.PI * 1.62);
    c.strokeStyle = "rgba(255,255,255,0.38)";
    c.lineWidth = 2.4; c.stroke();
  })();

  var MSPR = 24;
  var microSprite = document.createElement("canvas");
  microSprite.width = MSPR; microSprite.height = MSPR;
  (function buildMicro() {
    var c = microSprite.getContext("2d");
    var g = c.createRadialGradient(MSPR / 2 - 1, MSPR / 2 - 1, 0.5, MSPR / 2, MSPR / 2, MSPR / 2);
    g.addColorStop(0, "rgba(255,255,255,0.85)");
    g.addColorStop(0.55, "rgba(220,245,255,0.38)");
    g.addColorStop(0.85, "rgba(240,252,255,0.42)");
    g.addColorStop(1, "rgba(240,252,255,0)");
    c.fillStyle = g; c.fillRect(0, 0, MSPR, MSPR);
  })();

  /* ---------- state ---------- */
  var trailC = document.createElement("canvas");
  var tctx = trailC.getContext("2d");
  var TSCALE = 0.5; /* trails are soft: half-res costs nothing visually */
  var W = 0, H = 0, DPR = 1;
  var micros = [];  /* {x, y, r} — condensation specks */
  var drops = [];   /* {x, y, r, run, vy, phase, releaseR, seed} */
  var microTarget = 0, dropTarget = 0;
  var clock = 0, lastRunAt = -10;
  var perfFrames = 0, perfMs = 0, perfFps = 0, perfFrameMs = 0, perfStamp = 0;

  function rnd(a, b) { return a + Math.random() * (b - a); }
  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }

  function newDrop(x, y, r) {
    return { x: x, y: y, r: r, run: false, vy: 0,
             phase: rnd(0, 6.2832), releaseR: rnd(4.2, 6.8), seed: Math.random() };
  }
  function newMicro(x, y) { return { x: x, y: y, r: rnd(0.7, 2.0) }; }

  function stampTrail(x0, y0, x1, y1, wdt, alpha) {
    tctx.strokeStyle = "rgba(233,248,255," + (alpha * 0.7) + ")";
    tctx.lineWidth = wdt * 1.7; tctx.lineCap = "round";
    tctx.beginPath(); tctx.moveTo(x0, y0); tctx.lineTo(x1, y1); tctx.stroke();
    tctx.strokeStyle = "rgba(240,252,255," + alpha + ")";
    tctx.lineWidth = wdt;
    tctx.beginPath(); tctx.moveTo(x0, y0); tctx.lineTo(x1, y1); tctx.stroke();
  }
  function fakeTrail(x, yTop, len, wdt) {
    var y = yTop, px = x, py = yTop, ph = rnd(0, 6.2832);
    var steps = Math.floor(len / 14);
    for (var i = 0; i < steps; i++) {
      y += 14;
      var nx = x + Math.sin(y * 0.045 + ph) * 3.2;
      stampTrail(px, py, nx, y, wdt, 0.05 * rnd(0.5, 1.1)); /* unevenly dried */
      px = nx; py = y;
    }
  }

  function seedField() {
    micros.length = 0; drops.length = 0;
    var i;
    for (i = 0; i < microTarget; i++) micros.push(newMicro(rnd(0, W), rnd(0, H)));
    for (i = 0; i < dropTarget; i++) {
      var d = newDrop(rnd(10, W - 10), rnd(10, H - 10), rnd(2.0, 5.4));
      if (i % 5 === 0) d.releaseR = d.r + rnd(0.05, 0.5); /* a few nearly ready */
      drops.push(d);
    }
    /* the pane is already rained-on when you arrive */
    for (i = 0; i < 2; i++) fakeTrail(rnd(W * 0.1, W * 0.9), rnd(0, H * 0.3), rnd(120, 320), rnd(1.1, 1.7));
    var run = newDrop(rnd(W * 0.25, W * 0.75), rnd(H * 0.3, H * 0.55), 5.2);
    run.run = true; run.vy = 90;
    fakeTrail(run.x, Math.max(0, run.y - rnd(90, 180)), rnd(90, 180), run.r * 0.85);
    drops.push(run);
    var run2 = newDrop(rnd(W * 0.1, W * 0.9), rnd(H * 0.05, H * 0.3), 4.6);
    run2.run = true; run2.vy = 55;
    fakeTrail(run2.x, Math.max(0, run2.y - rnd(60, 140)), rnd(60, 140), run2.r * 0.85);
    drops.push(run2);
    lastRunAt = 0;
  }

  function resize(first) {
    var w = world.clientWidth || window.innerWidth;
    var h = world.clientHeight || window.innerHeight;
    var sx = W ? w / W : 1, sy = H ? h / H : 1;
    W = w; H = h;
    DPR = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(W * DPR);
    canvas.height = Math.round(H * DPR);
    trailC.width = Math.round(canvas.width * TSCALE);
    trailC.height = Math.round(canvas.height * TSCALE);
    tctx.setTransform(DPR * TSCALE, 0, 0, DPR * TSCALE, 0, 0);
    var area = W * H;
    microTarget = clamp(Math.round(area / 9500), 60, 260);
    dropTarget = clamp(Math.round(area / 40000), 10, 40);
    if (first) { seedField(); return; }
    var i;
    for (i = 0; i < micros.length; i++) { micros[i].x *= sx; micros[i].y *= sy; }
    for (i = 0; i < drops.length; i++) { drops[i].x *= sx; drops[i].y *= sy; }
    /* resizing clears the trail canvas; re-wet a couple of streaks */
    fakeTrail(rnd(W * 0.15, W * 0.85), rnd(0, H * 0.25), rnd(120, 260), rnd(1.1, 1.7));
  }

  /* ---------- simulation ---------- */
  function release(d) {
    d.run = true;
    d.vy = rnd(10, 20);
    d.phase = rnd(0, 6.2832);
    lastRunAt = clock;
  }

  function step(dt) {
    clock += dt;
    var i, j, d, m;

    /* condensation: new specks appear, new beads nucleate */
    var addM = Math.min(microTarget - micros.length, Math.ceil(50 * dt) + 1);
    for (i = 0; i < addM; i++) micros.push(newMicro(rnd(0, W), rnd(0, H)));
    if (drops.length < dropTarget && Math.random() < dt * 0.8) {
      drops.push(newDrop(rnd(8, W - 8), rnd(8, H - 8), rnd(1.8, 3.2)));
    }

    /* trail drying */
    tctx.save();
    tctx.setTransform(1, 0, 0, 1, 0, 0);
    tctx.globalCompositeOperation = "destination-out";
    tctx.fillStyle = "rgba(0,0,0," + (1 - Math.exp(-dt / 13)).toFixed(4) + ")";
    tctx.fillRect(0, 0, trailC.width, trailC.height);
    tctx.restore();
    tctx.globalCompositeOperation = "source-over";

    var anyRun = false;
    for (i = drops.length - 1; i >= 0; i--) {
      d = drops[i];
      if (d.run) {
        anyRun = true;
        var px = d.x, py = d.y;
        d.vy = Math.min(d.vy + (120 + d.r * 70) * dt, 80 + d.r * 60);
        d.y += d.vy * dt;
        d.phase += dt * 0.35;
        d.x += Math.sin(d.y * 0.045 + d.phase) * (8 + d.r * 3.5) * dt;
        stampTrail(px, py, d.x, d.y, d.r * 0.85, 0.10);
        d.r -= dt * (0.10 + d.vy * 0.00045);        /* sheds water into the trail */
        if (Math.random() < d.vy * dt * 0.045 && micros.length < microTarget * 1.3) {
          micros.push({ x: d.x + rnd(-d.r, d.r), y: d.y - d.r, r: rnd(0.8, 1.6) });
        }
        /* eats whatever it runs over */
        for (j = micros.length - 1; j >= 0; j--) {
          m = micros[j];
          var mdx = m.x - d.x, mdy = m.y - d.y;
          if (mdx * mdx + mdy * mdy < (d.r + m.r) * (d.r + m.r)) {
            d.r = Math.min(7.6, Math.sqrt(d.r * d.r + m.r * m.r * 0.85));
            micros.splice(j, 1);
          }
        }
        for (j = drops.length - 1; j >= 0; j--) {
          if (j === i) continue;
          var o = drops[j];
          var odx = o.x - d.x, ody = o.y - d.y, orad = d.r + o.r * 0.7;
          if (odx * odx + ody * ody < orad * orad) {
            d.r = Math.min(7.6, Math.sqrt(d.r * d.r + o.r * o.r * 0.85));
            drops.splice(j, 1);
            if (j < i) i--;
          }
        }
        if (d.r <= 2.4) { d.run = false; d.vy = 0; d.releaseR = rnd(4.2, 6.8); }
        if (d.y - d.r > H) { drops.splice(i, 1); }
      } else {
        /* sitting: grows by condensation and by swallowing specks */
        d.r += dt * 0.016 * (0.6 + d.seed);
        for (j = micros.length - 1; j >= 0; j--) {
          m = micros[j];
          var sdx = m.x - d.x, sdy = m.y - d.y, srad = d.r + m.r + 0.6;
          if (sdx * sdx + sdy * sdy < srad * srad) {
            d.r = Math.sqrt(d.r * d.r + m.r * m.r * 0.8);
            micros.splice(j, 1);
          }
        }
        if (d.r >= d.releaseR) release(d);
      }
    }

    /* sitting neighbours that touch merge into one heavier bead */
    for (i = drops.length - 1; i >= 0; i--) {
      if (drops[i].run) continue;
      for (j = i - 1; j >= 0; j--) {
        if (drops[j].run) continue;
        var a = drops[i], b = drops[j];
        var dx = a.x - b.x, dy = a.y - b.y, rr = (a.r + b.r) * 0.82;
        if (dx * dx + dy * dy < rr * rr) {
          var wa = a.r * a.r, wb = b.r * b.r, wt = wa + wb;
          a.x = (a.x * wa + b.x * wb) / wt;
          a.y = (a.y * wa + b.y * wb) / wt;
          a.r = Math.sqrt(wt) * 0.99;
          a.releaseR = Math.min(a.releaseR, b.releaseR);
          drops.splice(j, 1);
          break;
        }
      }
    }

    /* keep the rain alive: if nothing has run for a while, the heaviest
       sitting bead lets go */
    if (!anyRun && clock - lastRunAt > 4.5 && drops.length) {
      var big = null;
      for (i = 0; i < drops.length; i++) {
        if (!drops[i].run && (!big || drops[i].r > big.r)) big = drops[i];
      }
      if (big && big.r > 3.0) release(big);
    }
  }

  /* ---------- render ---------- */
  function render() {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(trailC, 0, 0, canvas.width, canvas.height);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    var i, d;
    for (i = 0; i < micros.length; i++) {
      var m = micros[i], s = m.r * 3.6;
      ctx.drawImage(microSprite, m.x - s / 2, m.y - s / 2, s, s);
    }
    for (i = 0; i < drops.length; i++) {
      d = drops[i];
      var size = d.r * 2 * SK;
      if (d.run) {
        var stretch = 1 + Math.min(0.32, d.vy / 900);
        ctx.drawImage(sprite, d.x - size / 2, d.y - (size * stretch) / 2 + size * 0.06,
                      size, size * stretch);
      } else {
        ctx.drawImage(sprite, d.x - size / 2, d.y - size / 2, size, size);
      }
    }
  }

  /* ---------- run control ---------- */
  var raf = 0, running = false, last = 0, tabVisible = true, inView = true;
  var FRAME_MS = 1000 / 30; /* rain is slow water: 30 updates/s is plenty,
    and it halves the repaint work the layer asks of the compositor */
  function frame(now) {
    if (!running) return;
    raf = requestAnimationFrame(frame);
    if (now - last < FRAME_MS) return;
    var t0 = performance.now();
    var dt = Math.min(0.08, (now - last) / 1000 || 0.016);
    last = now;
    step(dt);
    render();
    perfFrames++;
    perfMs += performance.now() - t0;
    if (now - perfStamp >= 2000) {
      perfFps = Math.round(perfFrames / ((now - perfStamp) / 1000));
      perfFrameMs = perfFrames ? (perfMs / perfFrames) : 0;
      perfFrames = 0; perfMs = 0; perfStamp = now;
    }
  }
  function start() {
    if (running || REDUCED || !tabVisible || !inView) return;
    running = true;
    last = performance.now(); perfStamp = last;
    raf = requestAnimationFrame(frame);
  }
  function stop() {
    running = false;
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  }

  resize(true);
  render(); /* first paint: the seeded field, simulation or not */

  if (REDUCED) {
    window.addEventListener("resize", function () { resize(false); render(); });
  } else {
    document.addEventListener("visibilitychange", function () {
      tabVisible = !document.hidden;
      if (tabVisible) start(); else stop();
    });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        inView = entries[0].isIntersecting;
        if (inView) start(); else stop();
      }, { threshold: 0 }).observe(canvas);
    }
    var rzTimer = 0;
    window.addEventListener("resize", function () {
      clearTimeout(rzTimer);
      rzTimer = setTimeout(function () { resize(false); }, 180);
    });
    start();
  }

  /* test/debug surface (used by search-rain-smoke.js) */
  window.__searchRain = {
    canvas: canvas,
    stats: function () {
      var runners = 0, i;
      for (i = 0; i < drops.length; i++) if (drops[i].run) runners++;
      return { fps: perfFps, frameMs: perfFrameMs, micros: micros.length,
               drops: drops.length, runners: runners, running: running,
               reduced: REDUCED, w: W, h: H };
    },
    forceRun: function () {
      var big = null, i;
      for (i = 0; i < drops.length; i++) {
        if (!drops[i].run && (!big || drops[i].r > big.r)) big = drops[i];
      }
      if (!big) return null;
      release(big);
      return { x: big.x, y: big.y, r: big.r };
    },
    spawnRun: function (x, y, r) {
      var d = newDrop(x, y, r || 3.6);
      drops.push(d);
      release(d);
      return { x: d.x, y: d.y, r: d.r };
    },
    runnerPos: function () {
      for (var i = 0; i < drops.length; i++) {
        if (drops[i].run) return { x: drops[i].x, y: drops[i].y, r: drops[i].r };
      }
      return null;
    },
    allRunners: function () {
      var out = [];
      for (var i = 0; i < drops.length; i++) {
        if (drops[i].run) out.push({ x: drops[i].x, y: drops[i].y, r: drops[i].r });
      }
      return out;
    }
  };
})();
