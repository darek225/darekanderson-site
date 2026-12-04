/* THE CD RACK IN 3D (cd-3d pass, 2026-12-02; round 2 same day).
   Round 2: the scene is full-viewport (the room IS the page), the
   crate became a tower rack, the window disc became a spectrum
   visualizer fed by a Web Audio analyser, the volume knob turns
   the way a real knob does, and the page UI wears the deck's own
   hardware skin. See CD_3D_R2_REPORT.md.
   The whole page is one Three.js scene: a dim listening-room corner,
   a tower rack of shiny discs on a credenza, and a big 80s/90s component
   CD player in the Kenwood/Fisher idiom (fictional badge: SOUNDWAVE
   KV-9000 — homage, no real trademarks). Discs are true 3D meshes
   you drag into the motorized tray. Playback reuses the exact same
   transport state machine as the 2D player (window.CDRackCore from
   assets/cd-rack.js, covered by scripts/test-cd-player.js).

   Boot contract (see cds.html): start() resolves true when the
   scene is running; any failure resolves false and the caller
   falls back to the 2D player. Reduced-motion / no-WebGL visitors
   never reach this module.
   CD-PANEL pass (2026-12-02, later): the DOM deck bar and album
   side panel are gone. All controls live on a floating panel
   INSIDE the room (canvas-texture screen on a furniture-scale
   stand right of the deck, raycast buttons, camera flies to face
   it). Boot is also instrumented: init() reports milestones on
   window.__cdrBoot.stage so the cds.html watchdog can name the
   step a stalled boot died on, and the data fetch is abort-timed
   so it can never hang the boot again (see CD_PANEL_REPORT.md).
   CD-R3 pass (2026-12-02, later still): the panel texture is
   2048-class and the stand moved right, clear of the deck; the
   tower speakers became an 80s veneer stack (15" sub + mains
   with 10" woofers) whose exposed cones pump from the same
   analyser as the window visualizer; and the rack's frame now
   opens a full-collection library bookcase in the room (see
   CD_ROOM_R3_REPORT.md). */
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

/*PURE-BEGIN*/
const CD3D_PURE = {
  // tower-rack slot layout: discs fill a grid bottom-row-first,
  // columns centered on cx. Returns world-space slot position.
  rackSlot: function (i, cols, cx, spacingX, baseY, rowH, z) {
    const col = i % cols, row = Math.floor(i / cols);
    return { x: cx + (col - (cols - 1) / 2) * spacingX, y: baseY + row * rowH, z: z };
  },
  easeInOutCubic: function (t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; },
  easeOutCubic: function (t) { return 1 - Math.pow(1 - t, 3); },
  inDropZone: function (ax, ay, bx, by, r) { const dx = ax - bx, dy = ay - by; return dx * dx + dy * dy < r * r; },
  /* Volume knob, real-deck direction (round-2 fix: round 1 was
     backwards). Knob angle is three.js rotation.z (CCW positive,
     marker painted at local +Y). A real knob sits at MIN around
     7 o'clock (marker lower-LEFT, +2.35 rad CCW) and MAX around
     5 o'clock (marker lower-RIGHT, -2.35 rad); turning it
     CLOCKWISE (angle decreasing) makes it louder. */
  KNOB_MIN: -2.35, KNOB_MAX: 2.35,
  angleFromVolume: function (v) { return 2.35 - Math.min(1, Math.max(0, v)) * 4.7; },
  volumeFromAngle: function (a) { return Math.min(1, Math.max(0, (2.35 - a) / 4.7)); },
  clampKnob: function (a) { return Math.min(2.35, Math.max(-2.35, a)); },
  // vertical drag: pointer moving UP (y decreasing) turns the knob
  // clockwise = louder, so the angle decreases
  knobDragAngle: function (startAngle, startY, y) { return CD3D_PURE.clampKnob(startAngle + (y - startY) * 0.012); },
  // wheel up (deltaY < 0) = louder = clockwise = angle decreases
  knobWheelAngle: function (angle, deltaY) { return CD3D_PURE.clampKnob(angle + (deltaY < 0 ? -0.18 : 0.18)); },
  fmtTime: function (s) { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2); }
};
/*PURE-END*/

let startPromise = null;
export function start() {
  if (!startPromise) {
    startPromise = init().catch(function (err) {
      if (window.console) console.error("CD 3D failed, falling back:", err);
      if (window.__cdrBoot) window.__cdrBoot.error = String((err && err.message) || err).slice(0, 220);
      const s = document.getElementById("cdr3d-stage");
      if (s) s.hidden = true;
      return false;
    });
  }
  return startPromise;
}
/* boot milestones for the cds.html watchdog */
function bootMark(stage) { if (window.__cdrBoot) window.__cdrBoot.stage = stage; }

async function init() {
  const $ = (id) => document.getElementById(id);
  const stage = $("cdr3d-stage"), mount = $("cdr3d-mount"), veil = $("cdr3d-veil");
  const veilText = $("cdr3d-veil-text");
  const core = window.CDRackCore && window.CDRackCore.createPlayerCore;
  if (!stage || !mount || !core) return false;
  stage.hidden = false;
  bootMark("module");

  /* ---------------- data ----------------
     Fetched AFTER the renderer exists (below, just before the
     discs are built) and abort-timed: the original boot fetched
     first, so a never-settling fetch left an open, canvas-less
     stage behind the veil forever. Albums default to empty and
     the rack simply reads empty if the data never lands. */
  let albums = [];

  /* ---------------- constants ---------------- */
  const CONSOLE_TOP = 2.2;
  const PLAYER_POS = new THREE.Vector3(0.55, CONSOLE_TOP, -0.3);
  // the tower rack: 2-column grid standing on the credenza, left of
  // the player. Slots fill bottom-row-first (see PURE rackSlot).
  // The collection outgrew the furniture (26 albums after the
  // Spotify merge), so the tower is a fixed 8-slot shelf: the
  // genre filter + sort (assets/cd-filter.js, "cdr:filter" events)
  // decide which discs are shelved; the rest load straight from
  // the album bar with no mesh flight (see loadAlbumDirect).
  const RACK = { cols: 2, rows: 4, slots: 8, cx: -3.35, spacingX: 1.34, baseY: CONSOLE_TOP + 0.74, rowH: 1.30, z: 0.14 };
  let filterState = (window.__cdrFilter && window.__cdrFilter.genre)
    ? { genre: window.__cdrFilter.genre, sort: window.__cdrFilter.sort }
    : { genre: "All", sort: "rack" };
  const DISC_R = 0.6;
  const TRAY_OPEN_Z = 1.55;
  const SEAT_LOCAL = new THREE.Vector3(0.30, 0.115, 0.30); // in tray-group space
  const P = CD3D_PURE;

  /* ---------------- renderer / scene / camera ---------------- */
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.domElement.setAttribute("aria-hidden", "true");
  mount.appendChild(renderer.domElement);
  bootMark("renderer");

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0d0a07);
  scene.fog = new THREE.Fog(0x0d0a07, 16, 30);

  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 60);
  const camTarget = new THREE.Vector3(-0.2, 3.8, 0);
  const lookTarget = camTarget.clone(); // frameCamera shifts this on narrow portrait
  const camBase = new THREE.Vector3(-0.2, 4.9, 9.6);

  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  bootMark("scene");

  /* ---------------- lights ---------------- */
  scene.add(new THREE.HemisphereLight(0x2e3c5c, 0x180f06, 0.5));
  const fill = new THREE.DirectionalLight(0xbdd0ff, 0.5);
  fill.position.set(-6, 9, 8);
  scene.add(fill);
  // cool rim from back-left: separates the black gear from the dark wall
  const rim = new THREE.DirectionalLight(0x5a76b8, 0.85);
  rim.position.set(-7, 6, -4);
  scene.add(rim);

  const lampPos = new THREE.Vector3(4.55, CONSOLE_TOP, -1.15);
  const lampLight = new THREE.PointLight(0xffc37a, 26, 12, 2);
  lampLight.position.copy(lampPos).add(new THREE.Vector3(0, 2.32, 0));
  scene.add(lampLight);
  const key = new THREE.SpotLight(0xffd9a0, 160, 26, 0.78, 0.65, 1.7);
  key.position.copy(lampLight.position);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.bias = -0.0004;
  key.target.position.copy(PLAYER_POS).add(new THREE.Vector3(-0.6, 0.4, 0));
  scene.add(key, key.target);

  /* ---------------- canvas texture helpers ---------------- */
  function canvasTex(w, h, draw, srgb) {
    const c = document.createElement("canvas");
    c.width = w; c.height = h;
    draw(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c);
    if (srgb !== false) t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  }
  const brushedTex = canvasTex(1024, 512, (ctx, w, h) => {
    ctx.fillStyle = "#c7cbd1"; ctx.fillRect(0, 0, w, h);
    // fine horizontal brush lines, the grain of a real faceplate
    for (let i = 0; i < 9000; i++) {
      const y = Math.random() * h;
      ctx.fillStyle = Math.random() < 0.5 ? "rgba(255,255,255,0.055)" : "rgba(20,24,30,0.055)";
      ctx.fillRect(0, y, w, 1);
    }
    // a few longer polished streaks where hands have wiped it for 30 years
    for (let i = 0; i < 260; i++) {
      const y = Math.random() * h, x = Math.random() * w, len = 60 + Math.random() * 300;
      ctx.fillStyle = "rgba(255,255,255," + (0.02 + Math.random() * 0.04) + ")";
      ctx.fillRect(x, y, len, 1);
    }
  });
  brushedTex.wrapS = brushedTex.wrapT = THREE.RepeatWrapping;
  // matching roughness variation: brushed metal never reflects evenly
  const brushedRoughTex = canvasTex(512, 256, (ctx, w, h) => {
    ctx.fillStyle = "#6e6e6e"; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 5200; i++) {
      const y = Math.random() * h, v = 84 + Math.floor(Math.random() * 70);
      ctx.fillStyle = "rgb(" + v + "," + v + "," + v + ")";
      ctx.fillRect(0, y, w, 1);
    }
  }, false);
  brushedRoughTex.wrapS = brushedRoughTex.wrapT = THREE.RepeatWrapping;
  // matte black chassis with lived-in edge wear and faint scratches
  const chassisTex = canvasTex(512, 512, (ctx, w, h) => {
    ctx.fillStyle = "#26282c"; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 2600; i++) {
      ctx.fillStyle = "rgba(255,255,255," + Math.random() * 0.02 + ")";
      ctx.fillRect(Math.random() * w, Math.random() * h, 1.6, 1.6);
    }
    ctx.strokeStyle = "rgba(210,215,222,0.10)"; ctx.lineWidth = 1;
    for (let i = 0; i < 26; i++) {
      ctx.beginPath();
      const x = Math.random() * w, y = Math.random() * h;
      ctx.moveTo(x, y); ctx.lineTo(x + 14 - Math.random() * 28, y + 3 - Math.random() * 6); ctx.stroke();
    }
    const eg = ctx.createLinearGradient(0, 0, 0, h);
    eg.addColorStop(0, "rgba(225,230,238,0.10)"); eg.addColorStop(0.06, "rgba(225,230,238,0)");
    eg.addColorStop(0.94, "rgba(0,0,0,0)"); eg.addColorStop(1, "rgba(0,0,0,0.22)");
    ctx.fillStyle = eg; ctx.fillRect(0, 0, w, h);
  });
  chassisTex.wrapS = chassisTex.wrapT = THREE.RepeatWrapping;
  // knurling for the volume knob rim: diamond crosshatch, used as bump
  const knurlTex = canvasTex(128, 128, (ctx, w, h) => {
    ctx.fillStyle = "#808080"; ctx.fillRect(0, 0, w, h);
    ctx.lineWidth = 5;
    for (let d = -h; d < w + h; d += 16) {
      ctx.strokeStyle = "#b5b5b5";
      ctx.beginPath(); ctx.moveTo(d, 0); ctx.lineTo(d + h, h); ctx.stroke();
      ctx.strokeStyle = "#4a4a4a";
      ctx.beginPath(); ctx.moveTo(d + 8, 0); ctx.lineTo(d + h + 8, h); ctx.stroke();
      ctx.strokeStyle = "#b5b5b5";
      ctx.beginPath(); ctx.moveTo(d + h, 0); ctx.lineTo(d, h); ctx.stroke();
      ctx.strokeStyle = "#4a4a4a";
      ctx.beginPath(); ctx.moveTo(d + h + 8, 0); ctx.lineTo(d + 8, h); ctx.stroke();
    }
  }, false);
  knurlTex.wrapS = knurlTex.wrapT = THREE.RepeatWrapping;
  knurlTex.repeat.set(18, 1);
  const woodTex = canvasTex(512, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#5d4126"); g.addColorStop(0.5, "#4c331d"); g.addColorStop(1, "#3c2812");
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 130; i++) {
      ctx.strokeStyle = "rgba(20,10,2," + (0.04 + Math.random() * 0.1) + ")";
      ctx.lineWidth = 0.6 + Math.random() * 1.6;
      ctx.beginPath();
      const y = Math.random() * h;
      ctx.moveTo(0, y);
      ctx.bezierCurveTo(w * 0.3, y + 4 - Math.random() * 8, w * 0.7, y + 4 - Math.random() * 8, w, y);
      ctx.stroke();
    }
    ctx.fillStyle = "rgba(0,0,0,0.25)"; ctx.fillRect(0, h * 0.52, w, 2);
  });
  woodTex.wrapS = THREE.RepeatWrapping;
  const wallTex = canvasTex(256, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#2c2115"); g.addColorStop(0.7, "#20180e"); g.addColorStop(1, "#150e06");
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 900; i++) {
      ctx.fillStyle = "rgba(255,230,180," + Math.random() * 0.02 + ")";
      ctx.fillRect(Math.random() * w, Math.random() * h, 1.5, 1.5);
    }
  });

  /* ---------------- materials ---------------- */
  const faceMat = new THREE.MeshPhysicalMaterial({
    map: brushedTex, bumpMap: brushedTex, bumpScale: 0.35, color: 0xc9ccd1,
    roughnessMap: brushedRoughTex, roughness: 1.0,
    metalness: 0.9, envMapIntensity: 0.9, anisotropy: 0.7, anisotropyRotation: Math.PI / 2
  });
  const chassisMat = new THREE.MeshStandardMaterial({ map: chassisTex, metalness: 0.55, roughness: 0.58, envMapIntensity: 0.5 });
  const darkMetal = new THREE.MeshStandardMaterial({ color: 0x35373c, metalness: 0.8, roughness: 0.42, envMapIntensity: 0.6 });
  const blackPlastic = new THREE.MeshStandardMaterial({ color: 0x141518, metalness: 0.25, roughness: 0.62, envMapIntensity: 0.3 });
  // transport buttons are rubber, not metal: the contrast against the
  // brushed faceplate is what makes the deck read as hardware
  const buttonMat = new THREE.MeshStandardMaterial({ color: 0x1d1e21, metalness: 0.15, roughness: 0.82, envMapIntensity: 0.35 });
  const knobSideMat = new THREE.MeshStandardMaterial({ color: 0x3a3c41, metalness: 0.85, roughness: 0.38, bumpMap: knurlTex, bumpScale: 1.4, envMapIntensity: 0.7 });
  const woodMat = new THREE.MeshStandardMaterial({ map: woodTex, color: 0xcbb59a, roughness: 0.72, metalness: 0.05, envMapIntensity: 0.25 });

  function box(w, h, d, mat, x, y, z, parent, shadow) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    if (shadow !== false) { m.castShadow = true; m.receiveShadow = true; }
    (parent || scene).add(m);
    return m;
  }
  function rbox(w, h, d, r, mat, x, y, z, parent) {
    const m = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, r), mat);
    m.position.set(x, y, z);
    m.castShadow = true; m.receiveShadow = true;
    (parent || scene).add(m);
    return m;
  }

  /* ---------------- the room ---------------- */
  const floor = new THREE.Mesh(new THREE.CircleGeometry(34, 40), new THREE.MeshStandardMaterial({ color: 0x181008, roughness: 0.95, metalness: 0 }));
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(46, 18), new THREE.MeshStandardMaterial({ map: wallTex, roughness: 0.96, metalness: 0 }));
  wall.position.set(0, 9, -3.6);
  wall.receiveShadow = true;
  scene.add(wall);
  const wallL = wall.clone();
  wallL.rotation.y = Math.PI / 2;
  wallL.position.set(-9.5, 9, 3);
  scene.add(wallL);

  // credenza
  const console_ = rbox(11, 2.2, 4.2, 0.05, woodMat, 0, 1.1, 0, scene);
  box(10.4, 0.035, 0.02, blackPlastic, 0, 1.32, 2.11, scene, false); // drawer groove
  const knobGeo = new THREE.SphereGeometry(0.055, 12, 10);
  [-2.6, 2.6].forEach((x) => {
    const k = new THREE.Mesh(knobGeo, darkMetal);
    k.position.set(x, 1.62, 2.12);
    scene.add(k);
  });

  // lamp (base, pole, shade, bulb)
  const lamp = new THREE.Group();
  lamp.position.copy(lampPos);
  scene.add(lamp);
  const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.30, 0.34, 0.06, 24), darkMetal);
  lampBase.position.y = 0.03; lampBase.castShadow = true; lamp.add(lampBase);
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 2.3, 10), darkMetal);
  pole.position.y = 1.18; pole.castShadow = true; lamp.add(pole);
  const shade = new THREE.Mesh(
    new THREE.CylinderGeometry(0.34, 0.52, 0.58, 24, 1, true),
    new THREE.MeshStandardMaterial({ color: 0xd9a45b, roughness: 0.8, metalness: 0.05, side: THREE.DoubleSide, emissive: 0xcf8f3a, emissiveIntensity: 0.35 })
  );
  shade.position.y = 2.36; lamp.add(shade);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 10), new THREE.MeshStandardMaterial({ color: 0xffe6bb, emissive: 0xffc37a, emissiveIntensity: 3.2 }));
  bulb.position.y = 2.28; lamp.add(bulb);

  // dust motes drifting through the whole room's light
  const DUST = 170;
  const dustPos = new Float32Array(DUST * 3);
  const dustBase = [];
  for (let i = 0; i < DUST; i++) {
    const bx = -4.6 + Math.random() * 9.6, by = CONSOLE_TOP + 0.2 + Math.random() * 3.4, bz = -1.6 + Math.random() * 4.2;
    dustBase.push([bx, by, bz, Math.random() * Math.PI * 2]);
    dustPos.set([bx, by, bz], i * 3);
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
  const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({ color: 0xffdf9e, size: 0.022, transparent: true, opacity: 0.5, depthWrite: false }));
  scene.add(dust);

  /* ---- room dressing: rug, tower speakers, abstract art panels ----
     Period listening-room furniture. The art is abstract on purpose:
     no band art, no logos, just the shapes that era put on walls. */
  const rugTex = canvasTex(512, 256, (ctx, w, h) => {
    ctx.fillStyle = "#3d1f16"; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "rgba(216,164,91,0.5)"; ctx.lineWidth = 5; ctx.strokeRect(14, 14, w - 28, h - 28);
    ctx.strokeStyle = "rgba(140,52,32,0.8)"; ctx.lineWidth = 12; ctx.strokeRect(30, 30, w - 60, h - 60);
    ctx.strokeStyle = "rgba(216,164,91,0.3)"; ctx.lineWidth = 2; ctx.strokeRect(48, 48, w - 96, h - 96);
    for (let i = 0; i < 5200; i++) {
      ctx.fillStyle = "rgba(0,0,0," + Math.random() * 0.12 + ")";
      ctx.fillRect(Math.random() * w, Math.random() * h, 1.6, 1.6);
    }
  });
  rugTex.wrapS = rugTex.wrapT = THREE.RepeatWrapping;
  const rug = new THREE.Mesh(new THREE.PlaneGeometry(13.5, 6.4), new THREE.MeshStandardMaterial({ map: rugTex, roughness: 0.96, metalness: 0 }));
  rug.rotation.x = -Math.PI / 2;
  rug.rotation.z = Math.PI / 2;
  rug.position.set(0, 0.012, 0.6);
  rug.receiveShadow = true;
  scene.add(rug);

  /* ---- the speaker stack (CD-R3) ----
     Darek's lived notes: the old towers were sunk into the
     credenza sides (their inner edges overlapped its volume),
     and he asked for a real 80s stack — Pioneer/Kenwood-era
     wood-veneer cabinets, exposed drivers, a 15" sub and 10"
     woofers, cones that pump with the music. The mains stand
     on the FLOOR flanking the credenza with clear air between
     (asserted in the harness); the sub is one big floor
     cabinet centred in front of the credenza. Driver cones
     are separate moving groups driven from the SAME analyser
     that feeds the window visualizer (see drawViz + the loop):
     low-band energy moves the sub most, the 10" woofers less,
     the mids least; silence or the state-driven fallback
     leaves every cone at rest — they never fake-pump. */
  const veneerTex = canvasTex(512, 512, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#77522e"); g.addColorStop(0.5, "#654324"); g.addColorStop(1, "#54371d");
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 210; i++) {
      ctx.strokeStyle = "rgba(30,16,4," + (0.05 + Math.random() * 0.13) + ")";
      ctx.lineWidth = 0.6 + Math.random() * 2.2;
      ctx.beginPath();
      const y = Math.random() * h;
      ctx.moveTo(0, y);
      ctx.bezierCurveTo(w * 0.3, y + 5 - Math.random() * 10, w * 0.7, y + 5 - Math.random() * 10, w, y);
      ctx.stroke();
    }
    for (let i = 0; i < 46; i++) {
      ctx.strokeStyle = "rgba(255,214,150," + (0.03 + Math.random() * 0.05) + ")";
      ctx.lineWidth = 0.8 + Math.random() * 1.4;
      ctx.beginPath();
      const y = Math.random() * h;
      ctx.moveTo(0, y); ctx.lineTo(w, y + 3 - Math.random() * 6); ctx.stroke();
    }
    for (let i = 0; i < 5; i++) { // a few darker knots, sparingly
      const x = Math.random() * w, y = Math.random() * h;
      const rg = ctx.createRadialGradient(x, y, 1, x, y, 9 + Math.random() * 10);
      rg.addColorStop(0, "rgba(24,12,2,0.5)"); rg.addColorStop(1, "rgba(24,12,2,0)");
      ctx.fillStyle = rg; ctx.fillRect(x - 20, y - 20, 40, 40);
    }
  });
  veneerTex.wrapS = veneerTex.wrapT = THREE.RepeatWrapping;
  const veneerMat = new THREE.MeshStandardMaterial({ map: veneerTex, roughness: 0.48, metalness: 0.05, envMapIntensity: 0.4 });
  const baffleMat = new THREE.MeshStandardMaterial({ color: 0x17130e, roughness: 0.85, metalness: 0.05 });
  const silverMat = new THREE.MeshStandardMaterial({ color: 0xd6d9de, metalness: 1, roughness: 0.3, envMapIntensity: 0.9 });
  const surroundMat = new THREE.MeshStandardMaterial({ color: 0x0b0b0d, roughness: 0.92, metalness: 0 });
  const coneMat = new THREE.MeshStandardMaterial({ color: 0x232327, roughness: 0.85, metalness: 0.05, side: THREE.DoubleSide });
  const capMat = new THREE.MeshStandardMaterial({ color: 0x2e2e33, roughness: 0.6, metalness: 0.2 });

  const drivers = []; // { cone, baseZ, kind, exc } — cone groups the loop pumps
  const bandDrive = { sub: 0, woofer: 0, mid: 0, tSub: 0, tWoofer: 0, tMid: 0 };
  let coneTestHold = 0; // harness hook window: hold driven targets against drawViz
  function makeDriver(r, kind, exc) {
    const g = new THREE.Group();
    const ring = new THREE.Mesh(new THREE.TorusGeometry(r, Math.max(0.03, r * 0.07), 10, 44), silverMat);
    ring.castShadow = true;
    g.add(ring);
    const surround = new THREE.Mesh(new THREE.TorusGeometry(r * 0.9, r * 0.13, 10, 44), surroundMat);
    surround.position.z = 0.01;
    g.add(surround);
    const cone = new THREE.Group();
    const depth = r * 0.55;
    const coneMesh = new THREE.Mesh(new THREE.ConeGeometry(r * 0.9, depth, 44, 1, true), coneMat);
    coneMesh.rotation.x = -Math.PI / 2; // apex into the cabinet, rim toward the room
    coneMesh.position.z = -depth / 2 + 0.02;
    coneMesh.castShadow = true;
    cone.add(coneMesh);
    const cap = new THREE.Mesh(new THREE.SphereGeometry(r * 0.34, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), capMat);
    cap.rotation.x = Math.PI / 2;
    cap.position.z = -depth + 0.03;
    cone.add(cap);
    g.add(cone);
    drivers.push({ cone, baseZ: 0, kind, exc });
    return g;
  }
  function badgePlate(lines, w) {
    const t = canvasTex(256, 64, (ctx, cw, ch) => {
      ctx.fillStyle = "#c9ccd2"; ctx.fillRect(0, 0, cw, ch);
      ctx.fillStyle = "#26221a"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.font = "900 25px Arial, sans-serif";
      ctx.fillText(lines[0], cw / 2, lines[1] ? 21 : ch / 2 + 1);
      if (lines[1]) { ctx.font = "700 17px Arial, sans-serif"; ctx.fillText(lines[1], cw / 2, 45); }
    });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w / 4),
      new THREE.MeshStandardMaterial({ map: t, metalness: 0.7, roughness: 0.35, envMapIntensity: 0.7 }));
    return m;
  }
  function speakerMain(x) {
    const g = new THREE.Group();
    g.position.set(x, 0, 0.7);
    scene.add(g);
    rbox(1.7, 3.5, 1.25, 0.04, veneerMat, 0, 1.75, 0, g);
    box(1.56, 3.36, 0.05, baffleMat, 0, 1.75, 0.63, g, false); // front baffle
    const woofer = makeDriver(0.56, "woofer", 0.10);
    woofer.position.set(0, 1.02, 0.66); g.add(woofer);
    const mid = makeDriver(0.20, "mid", 0.04);
    mid.position.set(0, 2.12, 0.66); g.add(mid);
    // tweeter: silver ring + dome, static (tweeters don't pump)
    const twRing = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.024, 8, 28), silverMat);
    twRing.position.set(0, 2.78, 0.66); g.add(twRing);
    const twDome = new THREE.Mesh(new THREE.SphereGeometry(0.062, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), capMat);
    twDome.rotation.x = Math.PI / 2; twDome.position.set(0, 2.78, 0.65); g.add(twDome);
    const badge = badgePlate(["SOUNDWAVE", "SW-10 · 3-WAY"], 0.62);
    badge.position.set(0, 0.30, 0.66); g.add(badge);
    return g;
  }
  const speakers = [speakerMain(-6.7), speakerMain(6.7)];

  /* the 15" sub: one wide floor cabinet in front of the
     credenza, driver facing the room. Foreground dressing —
     deliberately OUT of the camera fit union (documented in
     CD_ROOM_R3_REPORT.md); the fit boxes still expose it so
     the harness can assert it stands on the floor. */
  const subGroup = new THREE.Group();
  subGroup.position.set(0, 0, 2.9);
  scene.add(subGroup);
  rbox(2.7, 1.75, 1.55, 0.04, veneerMat, 0, 0.875, 0, subGroup);
  box(2.56, 1.61, 0.05, baffleMat, 0, 0.875, 0.78, subGroup, false);
  const subDriver = makeDriver(0.78, "sub", 0.16);
  subDriver.position.set(0, 0.92, 0.81);
  subGroup.add(subDriver);
  const subBadge = badgePlate(["SOUNDWAVE", "SW-15 · SUBWOOFER"], 0.7);
  subBadge.position.set(0, 0.22, 0.81);
  subGroup.add(subBadge);

  function artPanel(w, h, x, y, draw) {
    const t = canvasTex(512, Math.round(512 * h / w), draw);
    const g = new THREE.Group();
    g.position.set(x, y, -3.52);
    scene.add(g);
    box(w + 0.14, h + 0.14, 0.07, darkMetal, 0, 0, 0, g);
    const art = new THREE.Mesh(new THREE.PlaneGeometry(w, h),
      new THREE.MeshStandardMaterial({ map: t, roughness: 0.85, metalness: 0.05, envMapIntensity: 0.2 }));
    art.position.z = 0.045;
    g.add(art);
    return g;
  }
  // scope-trace panel: an oscilloscope wave over a dot grid, amber on black
  artPanel(2.1, 1.4, 1.95, 6.35, (ctx, w, h) => {
    ctx.fillStyle = "#0b0d0c"; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "rgba(150,255,200,0.13)";
    for (let x = 16; x < w; x += 24) for (let y = 16; y < h; y += 24) ctx.fillRect(x, y, 2, 2);
    ctx.strokeStyle = "#ffb300"; ctx.lineWidth = 5;
    ctx.shadowColor = "#ff9d00"; ctx.shadowBlur = 14;
    ctx.beginPath();
    for (let x = 0; x <= w; x += 4) {
      const y = h / 2 + Math.sin(x * 0.021) * h * 0.16 * Math.sin(x * 0.0035 + 1.2) + Math.sin(x * 0.11) * 4;
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
  });
  // horizon-arcs panel: concentric period arcs sinking into dark red-brown
  artPanel(1.9, 2.5, 4.6, 5.6, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#160f0a"); g.addColorStop(1, "#241109");
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    const cols = ["#ffb300", "#e2701d", "#a83a1e", "#6e2418"];
    cols.forEach((c, i) => {
      ctx.strokeStyle = c; ctx.lineWidth = 13 - i * 2;
      ctx.beginPath();
      ctx.arc(w / 2, h * 0.94, 60 + i * 52, Math.PI, Math.PI * 2);
      ctx.stroke();
    });
    ctx.fillStyle = "rgba(0,0,0,0.35)";
    for (let y = h * 0.52; y < h; y += 9) ctx.fillRect(0, y, w, 3);
  });

  /* ================= THE PLAYER (SOUNDWAVE KV-9000) ================= */
  bootMark("room");
  const playerGroup = new THREE.Group();
  playerGroup.position.copy(PLAYER_POS);
  scene.add(playerGroup);

  // chassis (front at z=1.25; faceplate + cavity in front of it)
  rbox(4.3, 1.3, 2.9, 0.05, chassisMat, 0, 0.65, -0.20, playerGroup);
  // feet
  [[-1.95, -1.2], [1.95, -1.2], [-1.95, 1.0], [1.95, 1.0]].forEach(([x, z]) => {
    const f = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 0.07, 14), blackPlastic);
    f.position.set(x, -0.035, z);
    playerGroup.add(f);
  });
  // faceplate pieces (z center 1.60, depth 0.12, front 1.66)
  box(4.3, 0.36, 0.12, faceMat, 0, 1.12, 1.60, playerGroup);            // top bar
  box(1.85, 0.48, 0.12, faceMat, -1.225, 0.70, 1.60, playerGroup);     // display segment
  box(0.35, 0.48, 0.12, faceMat, 1.975, 0.70, 1.60, playerGroup);      // right segment
  box(2.10, 0.06, 0.12, faceMat, 0.75, 0.49, 1.60, playerGroup);       // under-window sliver
  box(1.30, 0.46, 0.12, faceMat, -1.50, 0.23, 1.60, playerGroup);      // bottom-left (buttons)
  box(0.70, 0.46, 0.12, faceMat, 1.80, 0.23, 1.60, playerGroup);       // bottom-right (knob)
  box(2.30, 0.06, 0.12, faceMat, 0.30, 0.43, 1.60, playerGroup);       // above-tray sliver
  // faceplate screws
  const screwGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.02, 10);
  [[-2.08, 1.24], [2.08, 1.24], [-2.08, 0.06], [2.08, 0.06]].forEach(([x, y]) => {
    const s = new THREE.Mesh(screwGeo, darkMetal);
    s.rotation.x = Math.PI / 2;
    s.position.set(x, y, 1.665);
    playerGroup.add(s);
  });
  // interior backdrop behind the window disc
  box(2.5, 0.8, 0.02, blackPlastic, 0.75, 0.70, 1.28, playerGroup, false);

  // badge + face text (canvas planes, fictional brand)
  function textPlane(w, h, draw) {
    const t = canvasTex(512, Math.round(512 * h / w), draw);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h),
      new THREE.MeshStandardMaterial({ map: t, transparent: true, metalness: 0.55, roughness: 0.4, envMapIntensity: 0.6 }));
    return m;
  }
  const badge = textPlane(1.8, 0.19, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#22242a";
    ctx.font = "italic 900 54px Arial, sans-serif";
    ctx.textBaseline = "middle";
    const swW = ctx.measureText("SOUNDWAVE").width;
    ctx.fillText("SOUNDWAVE", 6, h / 2 + 2);
    ctx.font = "700 36px Arial, sans-serif";
    ctx.fillStyle = "#4a3b12";
    ctx.fillText("KV-9000", 6 + swW + 14, h / 2 + 4);
  });
  badge.position.set(-1.18, 1.13, 1.665);
  playerGroup.add(badge);
  const cdText = textPlane(1.5, 0.11, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#33363c";
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    const label = "C O M P A C T  D I S C  D I G I T A L  A U D I O";
    let px = 24;
    ctx.font = "700 " + px + "px Arial, sans-serif";
    while (ctx.measureText(label).width > w - 12 && px > 9) {
      px -= 1;
      ctx.font = "700 " + px + "px Arial, sans-serif";
    }
    ctx.fillText(label, w / 2, h / 2);
  });
  cdText.position.set(1.32, 1.13, 1.665);
  playerGroup.add(cdText);

  /* ---- fluorescent display ---- */
  const dispCanvas = document.createElement("canvas");
  dispCanvas.width = 512; dispCanvas.height = 148;
  const dctx = dispCanvas.getContext("2d");
  const dispTex = new THREE.CanvasTexture(dispCanvas);
  dispTex.colorSpace = THREE.SRGBColorSpace;
  const dispState = { album: null, track: null, trackIndex: 0, status: "EMPTY", elapsed: 0, duration: 30, standby: false };
  function drawDisplay() {
    const w = 512, h = 148;
    const g = dctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#071410"); g.addColorStop(1, "#04100a");
    dctx.fillStyle = g; dctx.fillRect(0, 0, w, h);
    dctx.fillStyle = "rgba(140,255,200,0.05)";
    for (let x = 2; x < w; x += 4) for (let y = 2; y < h; y += 4) dctx.fillRect(x, y, 1, 1);
    const ink = dispState.standby ? "rgba(120,200,170,0.35)" : "#8dffce";
    dctx.fillStyle = ink;
    dctx.shadowColor = dispState.standby ? "transparent" : "#2bff9d";
    dctx.shadowBlur = dispState.standby ? 0 : 7;
    dctx.textBaseline = "alphabetic";
    if (dispState.standby) {
      dctx.font = "700 30px 'Courier New', monospace";
      dctx.fillText("STANDBY", 16, 62);
      dctx.font = "700 19px 'Courier New', monospace";
      dctx.fillText("PRESS POWER OR PLAY", 16, 96);
    } else if (!dispState.album) {
      dctx.font = "700 32px 'Courier New', monospace";
      dctx.fillText("READY", 16, 58);
      dctx.font = "700 20px 'Courier New', monospace";
      dctx.fillText("NO DISC — DROP ONE IN", 16, 94);
      dctx.font = "700 17px 'Courier New', monospace";
      dctx.fillText("TRK --/--", 16, 126);
      dctx.fillText("SOUNDWAVE KV-9000", 268, 126);
    } else {
      dctx.font = "700 27px 'Courier New', monospace";
      dctx.fillText((dispState.album.artist || "").toUpperCase().slice(0, 24), 16, 40);
      dctx.font = "700 21px 'Courier New', monospace";
      dctx.fillText((dispState.track ? dispState.track.title : dispState.album.album).toUpperCase().slice(0, 30), 16, 72);
      dctx.font = "700 20px 'Courier New', monospace";
      const st = dispState.status === "PLAYING" ? "PLAY" : dispState.status === "PAUSED" ? "PAUSE" : "STOP";
      dctx.fillText("TRK " + (dispState.trackIndex + 1) + "/" + dispState.album.tracks.length, 16, 106);
      dctx.fillText(P.fmtTime(dispState.elapsed) + "/" + P.fmtTime(dispState.duration || 30), 168, 106);
      dctx.fillText(st, 330, 106);
      // segmented progress
      const segs = 22, filled = Math.round(segs * Math.min(1, (dispState.elapsed || 0) / (dispState.duration || 30)));
      for (let i = 0; i < segs; i++) {
        dctx.fillStyle = i < filled ? ink : "rgba(140,255,200,0.18)";
        dctx.fillRect(16 + i * 22, 122, 15, 10);
      }
      dctx.fillStyle = ink;
    }
    dctx.shadowBlur = 0;
    dctx.fillStyle = "rgba(0,0,0,0.10)";
    for (let y = 0; y < h; y += 3) dctx.fillRect(0, y, w, 1);
    dispTex.needsUpdate = true;
  }
  const dispBezel = box(1.74, 0.45, 0.05, blackPlastic, -1.225, 0.70, 1.665, playerGroup);
  const dispScreen = new THREE.Mesh(new THREE.PlaneGeometry(1.62, 0.375),
    new THREE.MeshBasicMaterial({ map: dispTex }));
  dispScreen.position.set(-1.225, 0.70, 1.695);
  playerGroup.add(dispScreen);
  drawDisplay();

  /* ---- smoked window + the disc inside ---- */
  // window bezel frame (a solid gasket would hide the disc behind it)
  box(2.18, 0.045, 0.03, blackPlastic, 0.75, 0.962, 1.665, playerGroup, false);
  box(2.18, 0.045, 0.03, blackPlastic, 0.75, 0.498, 1.665, playerGroup, false);
  box(0.045, 0.50, 0.03, blackPlastic, -0.318, 0.73, 1.665, playerGroup, false);
  box(0.045, 0.50, 0.03, blackPlastic, 1.818, 0.73, 1.665, playerGroup, false);
  const windowGlass = new THREE.Mesh(new THREE.PlaneGeometry(2.10, 0.42),
    new THREE.MeshPhysicalMaterial({ color: 0x11151a, transparent: true, opacity: 0.34, roughness: 0.04, metalness: 0, clearcoat: 1, envMapIntensity: 1.7 }));
  windowGlass.position.set(0.75, 0.73, 1.668);
  playerGroup.add(windowGlass);

  /* ---- motorized tray ---- */
  const trayGroup = new THREE.Group();
  playerGroup.add(trayGroup);
  box(2.24, 0.05, 2.60, blackPlastic, 0.30, 0.055, 0.15, trayGroup);                 // slab
  const well = new THREE.Mesh(new THREE.CylinderGeometry(0.67, 0.67, 0.025, 48),
    new THREE.MeshStandardMaterial({ color: 0x0c0d0f, roughness: 0.7, metalness: 0.3 }));
  well.position.set(SEAT_LOCAL.x, 0.085, SEAT_LOCAL.z);
  well.receiveShadow = true;
  trayGroup.add(well);
  const wellRingMat = new THREE.MeshStandardMaterial({ color: 0x8a8f96, metalness: 0.9, roughness: 0.3, emissive: 0x000000 });
  const wellRing = new THREE.Mesh(new THREE.TorusGeometry(0.67, 0.014, 10, 56), wellRingMat);
  wellRing.rotation.x = Math.PI / 2;
  wellRing.position.set(SEAT_LOCAL.x, 0.10, SEAT_LOCAL.z);
  trayGroup.add(wellRing);
  box(2.30, 0.34, 0.07, faceMat, 0.30, 0.20, 1.585, trayGroup);                      // tray face
  box(2.02, 0.035, 0.02, darkMetal, 0.30, 0.295, 1.625, trayGroup, false);          // tray face groove
  let trayOpen = false, trayAnim = false;

  /* ---- transport buttons, knob, power, jack ---- */
  const clickables = [];
  function glyphPlane(symbol, label) {
    const t = canvasTex(128, 64, (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#d7dae0"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.font = "900 27px Arial, sans-serif";
      ctx.fillText(label, w / 2, h / 2 + 1);
    });
    return new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.095),
      new THREE.MeshStandardMaterial({ map: t, transparent: true, metalness: 0.4, roughness: 0.5 }));
  }
  function makeButton(symbol, label, action, x, y) {
    const b = rbox(0.52, 0.105, 0.055, 0.012, buttonMat, x, y, 1.685, playerGroup);
    b.userData.action = action;
    const g = glyphPlane(symbol, label);
    g.position.set(x, y - 0.004, 1.716);
    playerGroup.add(g);
    clickables.push(b);
    return b;
  }
  makeButton("⏏", "OPEN", "open", -1.79, 0.345);
  makeButton("▶", "PLAY", "play", -1.21, 0.345);
  makeButton("⏸", "PAUSE", "pause", -1.79, 0.225);
  makeButton("⏹", "STOP", "stop", -1.21, 0.225);
  makeButton("⏮", "PREV", "prev", -1.79, 0.105);
  makeButton("⏭", "NEXT", "next", -1.21, 0.105);

  const knobGroup = new THREE.Group();
  knobGroup.position.set(1.80, 0.23, 1.66);
  playerGroup.add(knobGroup);
  const knobMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.155, 0.155, 0.10, 36), [knobSideMat, darkMetal, darkMetal]);
  knobMesh.rotation.x = Math.PI / 2;
  knobMesh.castShadow = true;
  knobMesh.userData.action = "knob";
  knobGroup.add(knobMesh);
  const knobMark = box(0.022, 0.085, 0.012, new THREE.MeshStandardMaterial({ color: 0xffb300, roughness: 0.5 }), 0, 0.095, 0.055, knobGroup, false);
  clickables.push(knobMesh);
  let volume = 0.8;
  knobGroup.rotation.z = P.angleFromVolume(volume);

  const powerBtn = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.05, 20), buttonMat);
  powerBtn.rotation.x = Math.PI / 2;
  powerBtn.position.set(1.975, 0.82, 1.68);
  powerBtn.userData.action = "power";
  playerGroup.add(powerBtn);
  clickables.push(powerBtn);
  const ledMat = new THREE.MeshStandardMaterial({ color: 0x220a06, emissive: 0x39ff88, emissiveIntensity: 1.6 });
  const led = new THREE.Mesh(new THREE.SphereGeometry(0.02, 10, 8), ledMat);
  led.position.set(1.975, 0.575, 1.665);
  playerGroup.add(led);
  const jack = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.03, 18), blackPlastic);
  jack.rotation.x = Math.PI / 2;
  jack.position.set(1.80, 0.44, 1.665);
  playerGroup.add(jack);
  const jackLabel = textPlane(0.34, 0.05, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#33363c"; ctx.font = "700 30px Arial"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText("PHONES", w / 2, h / 2);
  });
  jackLabel.position.set(1.80, 0.525, 1.665);
  playerGroup.add(jackLabel);

  function pressAnim(mesh) {
    const z0 = mesh.position.z;
    tween({ dur: 0.09, ease: P.easeOutCubic, onUpdate: (k) => { mesh.position.z = z0 - 0.028 * k; } })
      .then(() => tween({ dur: 0.14, ease: P.easeOutCubic, onUpdate: (k) => { mesh.position.z = z0 - 0.028 * (1 - k); } }));
  }

  /* ================= DISCS ================= */
  const discGeo = new THREE.CylinderGeometry(DISC_R, DISC_R, 0.04, 72);
  const edgeMat = new THREE.MeshStandardMaterial({ color: 0xd8dce2, roughness: 0.22, metalness: 0.9, envMapIntensity: 1.1 });
  const hubGeo = new THREE.TorusGeometry(0.095, 0.017, 10, 32);
  const hubMat = new THREE.MeshStandardMaterial({ color: 0xb9bec7, roughness: 0.35, metalness: 0.85 });

  function drawRingText(ctx, text, cx, cy, radius, font, fill, stroke) {
    ctx.save();
    ctx.font = font; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    const n = text.length;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 - Math.PI / 2;
      ctx.save();
      ctx.translate(cx + Math.cos(a) * radius, cy + Math.sin(a) * radius);
      ctx.rotate(a + Math.PI / 2);
      if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 3; ctx.strokeText(text[i], 0, 0); }
      ctx.fillStyle = fill;
      ctx.fillText(text[i], 0, 0);
      ctx.restore();
    }
    ctx.restore();
  }
  function paintLabel(ctx, album, img) {
    const S = 512, C = S / 2;
    /* CylinderGeometry cap UVs map the texture rotated 90° on the
       cap (u follows local Z, v follows local X — verified against
       the r160 source), so the label is painted pre-rotated -90° on
       the canvas and lands upright on the disc. */
    ctx.save();
    ctx.translate(C, C);
    ctx.rotate(-Math.PI / 2);
    ctx.translate(-C, -C);
    const g = ctx.createRadialGradient(C, C, 30, C, C, C);
    g.addColorStop(0, "#eceef2"); g.addColorStop(0.3, "#ccd0d8"); g.addColorStop(1, "#a7adb8");
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(C, C, C, 0, 7); ctx.fill();
    if (img) {
      ctx.save();
      ctx.beginPath(); ctx.arc(C, C, C - 3, 0, 7); ctx.clip();
      ctx.drawImage(img, 0, 0, S, S);
      ctx.restore();
      ctx.fillStyle = "rgba(232,236,242,0.16)";
      ctx.beginPath(); ctx.arc(C, C, C - 3, 0, 7); ctx.fill();
    } else {
      // procedural fallback label: period two-tone with the title set big
      ctx.save();
      ctx.beginPath(); ctx.arc(C, C, C - 3, 0, 7); ctx.clip();
      ctx.fillStyle = "#20242c"; ctx.fillRect(0, 0, S, S);
      ctx.fillStyle = "#c8402a"; ctx.beginPath();
      ctx.moveTo(0, S * 0.66); ctx.lineTo(S, S * 0.4); ctx.lineTo(S, S); ctx.lineTo(0, S); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#f2e9d4";
      ctx.font = "900 44px Arial, sans-serif"; ctx.textAlign = "center";
      const words = String(album.album || "").toUpperCase().split(" ");
      let line = "", lines = [];
      words.forEach((wd) => { if ((line + " " + wd).trim().length > 13) { lines.push(line.trim()); line = wd; } else line += " " + wd; });
      if (line.trim()) lines.push(line.trim());
      lines.slice(0, 3).forEach((ln, i) => ctx.fillText(ln, C, 168 + i * 50));
      ctx.font = "700 25px Arial, sans-serif";
      ctx.fillText(String(album.artist || "").toUpperCase().slice(0, 24), C, 380);
      ctx.restore();
    }
    drawRingText(ctx, (album.artist + " • " + album.album + " • " + album.year + " • ").toUpperCase(),
      C, C, 219, "700 16.5px Arial, sans-serif", "#14181f", "rgba(255,255,255,0.55)");
    ctx.strokeStyle = "rgba(20,26,36,0.25)"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(C, C, 66, 0, 7); ctx.stroke();
    ctx.fillStyle = "#0e1013";
    ctx.beginPath(); ctx.arc(C, C, 38, 0, 7); ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.75)"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(C, C, 38, 0, 7); ctx.stroke();
    ctx.restore();
  }
  function makeLabelTexture(album) {
    const c = document.createElement("canvas");
    c.width = c.height = 512;
    const ctx = c.getContext("2d");
    paintLabel(ctx, album, null);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    if (album.artwork) {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => { paintLabel(ctx, album, img); tex.needsUpdate = true; };
      img.onerror = () => { /* procedural label stays */ };
      img.src = album.artwork;
    }
    return tex;
  }
  function makeDataMaterial() {
    return new THREE.ShaderMaterial({
      vertexShader: [
        "varying vec2 vUv; varying vec3 vN; varying vec3 vW;",
        "void main(){ vUv = uv; vN = normalize(mat3(modelMatrix) * normal);",
        " vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz;",
        " gl_Position = projectionMatrix * viewMatrix * w; }"
      ].join("\n"),
      fragmentShader: [
        "varying vec2 vUv; varying vec3 vN; varying vec3 vW;",
        "vec3 hsv(vec3 c){ vec3 rgb = clamp(abs(mod(c.x*6.0+vec3(0.0,4.0,2.0),6.0)-3.0)-1.0,0.0,1.0); return c.z*mix(vec3(1.0),rgb,c.y); }",
        "void main(){",
        " vec2 p = vUv - 0.5; float r = length(p)*2.0; float ang = atan(p.y, p.x);",
        " vec3 V = normalize(cameraPosition - vW);",
        " float facing = abs(dot(V, normalize(vN)));",
        " float hue = fract(r*1.35 - ang*0.22 + facing*0.9);",
        " vec3 rainbow = hsv(vec3(hue, 0.5, 1.0));",
        " float grooves = 0.92 + 0.08*sin(r*620.0);",
        " float sheen = pow(facing, 1.6);",
        " vec3 col = mix(vec3(0.60,0.62,0.66), rainbow, 0.25 + 0.75*sheen);",
        " col *= grooves;",
        " col += vec3(1.0)*pow(max(0.0, 1.0-abs(r-0.55)), 8.0)*0.12;",
        " if (r < 0.13) col = vec3(0.07,0.07,0.08);",
        " else if (r < 0.30) col = vec3(0.78,0.80,0.84)*grooves;",
        " gl_FragColor = vec4(col, 1.0); }"
      ].join("\n")
    });
  }
  function makeDisc(album, idx, geo) {
    const root = new THREE.Group();
    const spinner = new THREE.Group();
    root.add(spinner);
    const labelTex = makeLabelTexture(album);
    const labelMat = new THREE.MeshStandardMaterial({ map: labelTex, roughness: 0.42, metalness: 0.3, envMapIntensity: 0.7 });
    const mesh = new THREE.Mesh(geo || discGeo, [edgeMat, labelMat, makeDataMaterial()]);
    mesh.castShadow = true;
    mesh.userData.discIndex = idx;
    spinner.add(mesh);
    const hub = new THREE.Mesh(hubGeo, hubMat);
    hub.rotation.x = Math.PI / 2;
    hub.position.y = 0.021;
    spinner.add(hub);
    return { root, spinner, mesh, labelMat, labelTex, album, index: idx, state: "rack", spinSpeed: 0, slotPos: null, slotQuat: null };
  }

  /* ---------------- album data (abort-timed; see boot note) ---------------- */
  bootMark("build");
  try {
    const ctl = ("AbortController" in window) ? new AbortController() : null;
    const killer = ctl ? setTimeout(() => ctl.abort(), 6000) : null;
    const r = await fetch("assets/cds-data.json", { cache: "no-cache", signal: ctl ? ctl.signal : undefined });
    if (killer) clearTimeout(killer);
    const data = r.ok ? await r.json() : { albums: [] };
    albums = (data && data.albums) || [];
  } catch (e) { albums = []; }
  bootMark("data");

  const discs = albums.map((album, i) => makeDisc(album, i));

  /* ---- the window is a spectrum analyzer now (round 2) ----
     A fluorescent segmented-bar display behind the smoked glass,
     driven by a Web Audio AnalyserNode on the actual preview
     audio (see the audio-graph block below). Segmented rows in
     the classic receiver palette: green, amber, red, with peak
     caps that hang and fall. */
  const VIZ_BARS = 28, VIZ_SEGS = 14;
  const vizCanvas = document.createElement("canvas");
  vizCanvas.width = 512; vizCanvas.height = 112;
  const vctx = vizCanvas.getContext("2d");
  const vizTex = new THREE.CanvasTexture(vizCanvas);
  vizTex.colorSpace = THREE.SRGBColorSpace;
  const vizPlane = new THREE.Mesh(new THREE.PlaneGeometry(1.98, 0.40),
    new THREE.MeshBasicMaterial({ map: vizTex }));
  vizPlane.position.set(0.75, 0.73, 1.46);
  playerGroup.add(vizPlane);
  const vizPeaks = new Float32Array(VIZ_BARS);
  const vizSim = new Float32Array(VIZ_BARS);
  let vizMode = "idle"; // "live" (analyser) | "sim" (state-driven) | "idle"

  /* ---- the tower rack (round 2: a real rack, not a crate) ----
     A 90s CD tower standing on the credenza: black-metal frame,
     wood side panels, a back panel, a shelf ledge and front stop
     per slot. Discs stand upright in individual slots, labels
     out, each with its own slight lean, like a rack that gets
     used. Slots fill bottom-row-first across two columns. */
  const rack = new THREE.Group();
  rack.position.set(RACK.cx, CONSOLE_TOP, RACK.z - 0.12);
  scene.add(rack);
  const rackRows = RACK.rows;
  const rackH = 0.30 + rackRows * RACK.rowH + 0.42;
  const rackW = RACK.spacingX + DISC_R * 2 + 0.34;
  /* CD-R3: the rack's frame is the library door — clicking a
     cheek, the divider, the top cap or the plinth (or the
     LIBRARY plaque) flies the camera to the full-collection
     bookcase. The discs themselves keep their own clicks. */
  const rackFrameParts = [];
  rackFrameParts.push(box(0.08, rackH, 1.30, woodMat, -(rackW / 2 - 0.04), rackH / 2, 0, rack));          // left cheek
  rackFrameParts.push(box(0.08, rackH, 1.30, woodMat, rackW / 2 - 0.04, rackH / 2, 0, rack));            // right cheek
  rackFrameParts.push(box(0.05, rackH - 0.2, 1.24, darkMetal, 0, rackH / 2, 0, rack));                   // center divider
  box(rackW, rackH, 0.06, blackPlastic, 0, rackH / 2, -0.62, rack);                 // back panel
  rackFrameParts.push(box(rackW + 0.10, 0.10, 1.40, darkMetal, 0, rackH + 0.03, 0, rack));               // top cap
  rackFrameParts.push(box(rackW + 0.10, 0.14, 1.40, darkMetal, 0, 0.07, 0, rack));                       // plinth
  rackFrameParts.forEach((m) => { m.userData.library = true; clickables.push(m); });
  const libPlaque = textPlane(1.5, 0.115, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#ffb300"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.font = "900 40px Arial, sans-serif";
    ctx.fillText("LIBRARY — ALL " + albums.length + " ALBUMS", w / 2, h / 2 + 1);
  });
  libPlaque.position.set(0, 0.07, 0.705);
  libPlaque.userData.library = true;
  rack.add(libPlaque);
  clickables.push(libPlaque);
  for (let r = 0; r < rackRows; r++) {
    const shelfY = 0.14 + r * RACK.rowH;
    box(rackW - 0.10, 0.055, 1.26, darkMetal, 0, shelfY, 0, rack);                  // shelf ledge
    for (let c = 0; c < RACK.cols; c++) {
      const sx = (c - (RACK.cols - 1) / 2) * RACK.spacingX;
      box(0.60, 0.05, 0.05, darkMetal, sx, shelfY + 0.05, 0.60, rack);              // front stop per slot
    }
  }

  const leanBase = THREE.MathUtils.degToRad(80);
  function slotQuatFor(pos) {
    return new THREE.Quaternion().setFromEuler(new THREE.Euler(
      leanBase + (pos % 3 - 1) * 0.016, (pos % 2 ? 1 : -1) * 0.028, (pos % 3 - 1) * 0.024));
  }
  // every album gets a disc; all start parked off-stage and
  // applyShelf() deals them into the tower (or not)
  discs.forEach((d) => {
    d.state = "shelved";
    d.root.position.set(0, -60, 0);
    d.root.visible = false;
    scene.add(d.root);
    clickables.push(d.mesh);
  });

  /* ---- shelf management: filter + sort decide the tower ----
     Mirrors the 2D stage's visibleList() semantics exactly:
     __cdrOrderAlbums ordering (featured pinned first), then the
     genre filter, then the first RACK.slots fill the tower. */
  let uiReady = false;
  function orderedEntries() {
    let list = window.__cdrOrderAlbums
      ? window.__cdrOrderAlbums(albums, filterState.sort)
      : albums.map((album, index) => ({ album, index }));
    if (filterState.genre !== "All") {
      list = list.filter((e) => (e.album.genre || "Other") === filterState.genre);
    }
    return list;
  }
  function applyShelf(animate) {
    const list = orderedEntries();
    const shelved = new Set();
    list.slice(0, RACK.slots).forEach((e, pos) => {
      shelved.add(e.index);
      const d = discs[e.index];
      if (!d || d.state === "loaded" || d.state === "flying" || d.state === "seated") return;
      const s = P.rackSlot(pos, RACK.cols, RACK.cx, RACK.spacingX, RACK.baseY, RACK.rowH, RACK.z);
      const posV = new THREE.Vector3(s.x, s.y, s.z);
      const q = slotQuatFor(pos);
      const wasShelved = d.state === "shelved";
      d.slotPos = posV;
      d.slotQuat = q;
      d.state = "rack";
      d.root.visible = true;
      if (animate && !wasShelved) flyTo(d, posV, q, 0.55, 0.25);
      else { d.root.position.copy(posV); d.root.quaternion.copy(q); }
    });
    discs.forEach((d) => {
      if (!shelved.has(d.index) && d.state === "rack") {
        d.state = "shelved";
        d.root.visible = false;
        d.root.position.set(0, -60, 0);
      }
    });
    if (uiReady) refreshBar();
  }
  window.addEventListener("cdr:filter", (e) => {
    filterState = (e && e.detail) || filterState;
    applyShelf(true);
  });

  /* ---- jewel cases stacked flat on the credenza, right of the deck ---- */
  const jewelCols = ["#28418c", "#7a1f1f", "#1f5c46"];
  jewelCols.forEach((col, i) => {
    const t = canvasTex(128, 128, (ctx, w, h) => {
      ctx.fillStyle = col; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "rgba(255,255,255,0.85)";
      ctx.fillRect(12, 14, w - 24, 10);
      ctx.fillStyle = "rgba(255,255,255,0.5)";
      for (let r = 0; r < 6; r++) ctx.fillRect(12, 44 + r * 11, w - 24 - Math.random() * 30, 4);
    });
    const m = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.11, 1.24),
      new THREE.MeshStandardMaterial({ map: t, roughness: 0.35, metalness: 0.1, envMapIntensity: 0.5 }));
    m.position.set(3.30 + i * 0.03, CONSOLE_TOP + 0.06 + i * 0.115, 1.15 - i * 0.02);
    m.rotation.y = (i - 1) * 0.09;
    m.castShadow = true; m.receiveShadow = true;
    scene.add(m);
  });

  /* ================= THE PANEL (cd-panel pass) =================
     A floating control panel inside the room: a furniture-scale
     screen on a stand at the credenza's right end, angled toward
     the deck. Everything the deleted DOM deck bar + album side
     panel did — transport, now-playing, track list, album
     library, genre filter, sort — is drawn on its canvas texture
     and hit-tested by raycast UV. Clicking a button works from
     the room view; clicking the panel's background flies the
     camera in to face it, and the ROOM button (or a click on
     empty room, or Esc) flies back. State mirrors CDRackCore
     snapshots, same as the DOM UI did. */
  /* CD-R3: the canvas texture is now rendered at PANEL_SCALE x
     the logical layout size — at 1024x672 the panel's text was
     mush at the focused camera distance ("can't read anything").
     All layout, fonts and hit-testing stay in logical 1024x672
     coordinates; drawPanel() applies the scale transform, and
     the texture carries the renderer's max anisotropy so the
     face stays crisp at glancing angles too. */
  const PANEL_W = 1024, PANEL_H = 672, PANEL_SCALE = 2;
  const panelGroup = new THREE.Group();
  /* CD-R3: the stand moved right (3.42 -> 4.28): the screen's
     lower-left corner used to clip into the deck's top-right.
     At 4.28 the panel's bounding box clears the deck, the lamp,
     the tower and both speaker stacks (asserted in the harness). */
  panelGroup.position.set(4.28, CONSOLE_TOP, 0.55);
  scene.add(panelGroup);
  const panelPole = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.66, 12), darkMetal);
  panelPole.position.y = 0.83; panelPole.castShadow = true; panelGroup.add(panelPole);
  const panelFoot = new THREE.Mesh(new THREE.CylinderGeometry(0.30, 0.34, 0.05, 20), darkMetal);
  panelFoot.position.y = 0.025; panelGroup.add(panelFoot);
  const panelTilt = new THREE.Group();
  panelTilt.position.y = 1.98;
  panelTilt.rotation.y = -0.38;
  panelTilt.rotation.x = -0.05;
  panelGroup.add(panelTilt);
  rbox(3.06, 2.04, 0.07, 0.03, chassisMat, 0, 0, 0, panelTilt);
  const panelCanvas = document.createElement("canvas");
  panelCanvas.width = PANEL_W * PANEL_SCALE;
  panelCanvas.height = PANEL_H * PANEL_SCALE;
  const pctx = panelCanvas.getContext("2d");
  const panelTex = new THREE.CanvasTexture(panelCanvas);
  panelTex.colorSpace = THREE.SRGBColorSpace;
  panelTex.anisotropy = Math.min(16, renderer.capabilities.getMaxAnisotropy());
  const panelMesh = new THREE.Mesh(new THREE.PlaneGeometry(2.94, 1.93),
    new THREE.MeshBasicMaterial({ map: panelTex }));
  panelMesh.position.z = 0.045;
  panelMesh.userData.panel = true;
  panelTilt.add(panelMesh);
  clickables.push(panelMesh);

  let panelPage = "tracks";           // "tracks" | "library"
  let panelAlbum = -1;                // album whose tracks are listed
  let panelTrackPage = 0, panelLibPage = 0;
  let panelHoverId = null, panelPressedId = null;
  let panelVersion = 0;
  let panelHits = [];                 // rebuilt by every drawPanel()
  const PANEL_PAGE_SIZES = { tracks: 6, library: 5 };

  function panelGenres() {
    const counts = new Map();
    albums.forEach((a) => { const g = a.genre || "Other"; counts.set(g, (counts.get(g) || 0) + 1); });
    const rest = Array.from(counts.entries()).sort((x, y) => y[1] - x[1] || x[0].localeCompare(y[0]));
    return [["All", albums.length]].concat(rest);
  }
  function broadcastFilter() {
    if (window.__cdrFilter) { window.__cdrFilter.genre = filterState.genre; window.__cdrFilter.sort = filterState.sort; }
    window.dispatchEvent(new CustomEvent("cdr:filter", { detail: { genre: filterState.genre, sort: filterState.sort } }));
  }
  function pRR(x, y, w, h, r) {
    pctx.beginPath();
    pctx.moveTo(x + r, y);
    pctx.arcTo(x + w, y, x + w, y + h, r); pctx.arcTo(x + w, y + h, x, y + h, r);
    pctx.arcTo(x, y + h, x, y, r); pctx.arcTo(x, y, x + w, y, r);
    pctx.closePath();
  }
  function pText(text, x, y, maxW) {
    let t = String(text == null ? "" : text);
    if (pctx.measureText(t).width <= maxW) { pctx.fillText(t, x, y); return; }
    while (t.length && pctx.measureText(t + "…").width > maxW) t = t.slice(0, -1);
    pctx.fillText(t + "…", x, y);
  }
  function pButton(b, label, opts) {
    opts = opts || {};
    const hot = panelHoverId === b.id, pressed = panelPressedId === b.id;
    const g = pctx.createLinearGradient(0, b.y, 0, b.y + b.h);
    if (opts.amber) { g.addColorStop(0, pressed ? "#c77f00" : "#eda812"); g.addColorStop(1, pressed ? "#a86e00" : "#c77f00"); }
    else if (opts.active) { g.addColorStop(0, "#57451a"); g.addColorStop(1, "#3a2d0e"); }
    else { g.addColorStop(0, hot ? "#4a4d52" : "#3a3c40"); g.addColorStop(1, hot ? "#333539" : "#26272a"); }
    pctx.fillStyle = g; pRR(b.x, b.y + (pressed ? 2 : 0), b.w, b.h, 8); pctx.fill();
    pctx.strokeStyle = opts.amber ? "#4a3200" : "#101114"; pctx.lineWidth = 2; pctx.stroke();
    pctx.fillStyle = opts.amber ? "#2a1c00" : (opts.active ? "#ffe1a0" : "#ece7da");
    pctx.font = "700 " + (opts.font || 19) + "px Arial, sans-serif";
    pctx.textAlign = "center"; pctx.textBaseline = "middle";
    pctx.fillText(label, b.x + b.w / 2, b.y + b.h / 2 + (pressed ? 2 : 0) + 1);
    pctx.textAlign = "left";
    panelHits.push(b);
  }
  function pGlyph(kind, cx, cy, s, color) {
    pctx.fillStyle = color; pctx.strokeStyle = color;
    if (kind === "play") { pctx.beginPath(); pctx.moveTo(cx - s * 0.5, cy - s * 0.62); pctx.lineTo(cx - s * 0.5, cy + s * 0.62); pctx.lineTo(cx + s * 0.66, cy); pctx.closePath(); pctx.fill(); }
    else if (kind === "pause") { pctx.fillRect(cx - s * 0.55, cy - s * 0.6, s * 0.38, s * 1.2); pctx.fillRect(cx + s * 0.17, cy - s * 0.6, s * 0.38, s * 1.2); }
    else if (kind === "stop") { pctx.fillRect(cx - s * 0.55, cy - s * 0.55, s * 1.1, s * 1.1); }
    else if (kind === "prev" || kind === "next") {
      const d = kind === "prev" ? -1 : 1;
      pctx.fillRect(cx + d * s * 0.42 - 2, cy - s * 0.6, 4, s * 1.2);
      pctx.beginPath(); pctx.moveTo(cx - d * s * 0.55, cy); pctx.lineTo(cx + d * s * 0.38, cy - s * 0.6); pctx.lineTo(cx + d * s * 0.38, cy + s * 0.6); pctx.closePath(); pctx.fill();
    }
    else if (kind === "eject") {
      pctx.beginPath(); pctx.moveTo(cx, cy - s * 0.55); pctx.lineTo(cx + s * 0.6, cy + s * 0.18); pctx.lineTo(cx - s * 0.6, cy + s * 0.18); pctx.closePath(); pctx.fill();
      pctx.fillRect(cx - s * 0.6, cy + s * 0.42, s * 1.2, 4);
    }
  }

  function drawPanel() {
    panelHits = [];
    pctx.setTransform(PANEL_SCALE, 0, 0, PANEL_SCALE, 0, 0); // CD-R3: logical -> texture pixels
    const snap = player.snapshot();
    const W = PANEL_W, M = 28, IW = W - M * 2;
    // smoked metal-glass body, echoing the deleted DOM side panel
    const bg = pctx.createLinearGradient(0, 0, 0, PANEL_H);
    bg.addColorStop(0, "#2b2d31"); bg.addColorStop(1, "#141518");
    pctx.fillStyle = bg; pctx.fillRect(0, 0, W, PANEL_H);
    pctx.fillStyle = "rgba(255,255,255,0.016)";
    for (let x = 0; x < W; x += 3) pctx.fillRect(x, 0, 1, PANEL_H);
    pctx.strokeStyle = "#55585e"; pctx.lineWidth = 3; pctx.strokeRect(1.5, 1.5, W - 3, PANEL_H - 3);
    // header
    pctx.fillStyle = "#d8c491"; pctx.font = "900 24px Arial, sans-serif"; pctx.textBaseline = "middle";
    pctx.fillText("SOUNDWAVE KV-9000", M, 40);
    pctx.fillStyle = "#8d8271"; pctx.font = "700 15px Arial, sans-serif";
    pctx.fillText("CONTROL PANEL", M + 302, 41);
    pButton({ id: "tab:tracks", kind: "tab", data: "tracks", x: 648, y: 18, w: 158, h: 46 }, "TRACKS", { active: panelPage === "tracks", font: 18 });
    pButton({ id: "tab:library", kind: "tab", data: "library", x: 818, y: 18, w: 178, h: 46 }, "LIBRARY", { active: panelPage === "library", font: 18 });
    pctx.fillStyle = "rgba(255,225,170,0.18)"; pctx.fillRect(M, 72, IW, 1);
    // now playing
    const npY = 104;
    if (snap.album && snap.status !== "EMPTY") {
      pctx.fillStyle = "#f6ecd2"; pctx.font = "700 27px Arial, sans-serif";
      pText((snap.album.artist || "") + " — " + (snap.album.album || ""), M, npY, IW - 190);
      pctx.fillStyle = "#bfae8b"; pctx.font = "400 21px Arial, sans-serif";
      pText(snap.track ? snap.track.title : "", M, npY + 34, IW - 190);
      const st = dispState.standby ? "STANDBY" : snap.status === "PLAYING" ? "PLAY" : snap.status === "PAUSED" ? "PAUSE" : "STOP";
      pctx.fillStyle = snap.status === "PLAYING" && !dispState.standby ? "#8dffce" : "#bfae8b";
      pctx.font = "700 20px 'Courier New', monospace"; pctx.textAlign = "right";
      pctx.fillText(st + "  TRK " + (snap.trackIndex + 1) + "/" + snap.album.tracks.length, W - M, npY);
      pctx.fillText(P.fmtTime(dispState.elapsed) + " / " + P.fmtTime(dispState.duration || 30), W - M, npY + 34);
      pctx.textAlign = "left";
      const pw = IW, filled = Math.round(22 * Math.min(1, (dispState.elapsed || 0) / (dispState.duration || 30)));
      for (let i = 0; i < 22; i++) {
        pctx.fillStyle = i < filled ? "#8dffce" : "rgba(140,255,200,0.16)";
        pctx.fillRect(M + i * (pw / 22), 152, pw / 22 - 4, 9);
      }
    } else {
      pctx.fillStyle = "#f6ecd2"; pctx.font = "700 27px Arial, sans-serif";
      pctx.fillText(dispState.standby ? "STANDBY" : "READY", M, npY);
      pctx.fillStyle = "#bfae8b"; pctx.font = "400 21px Arial, sans-serif";
      pctx.fillText(albums.length ? "Pick a disc from the tower, or open the LIBRARY." : "THE RACK IS EMPTY — ALBUMS GO HERE", M, npY + 34);
    }
    // content
    if (panelPage === "tracks") drawPanelTracks(snap);
    else drawPanelLibrary(snap);
    // transport row (always present)
    const ty = 578, th = 76, gap = 8;
    const defs = [
      { id: "t:open", action: "open", label: "OPEN", glyph: "eject" },
      { id: "t:prev", action: "prev", label: "PREV", glyph: "prev" },
      { id: "t:play", action: "play", label: snap.status === "PLAYING" ? "PAUSE" : "PLAY", glyph: snap.status === "PLAYING" ? "pause" : "play", amber: true },
      { id: "t:next", action: "next", label: "NEXT", glyph: "next" },
      { id: "t:stop", action: "stop", label: "STOP", glyph: "stop" },
      { id: "t:eject", action: "eject", label: "EJECT", glyph: "eject" }
    ];
    const bw = (IW - 150 - gap * 6) / 6;
    defs.forEach((d, i) => {
      const b = { id: d.id, kind: "transport", data: d.action, x: M + i * (bw + gap), y: ty, w: bw, h: th };
      pButton(b, "", { amber: !!d.amber });
      pGlyph(d.glyph, b.x + b.w / 2, ty + 27, 17, d.amber ? "#2a1c00" : "#ece7da");
      pctx.fillStyle = d.amber ? "#2a1c00" : "#b9bdc4"; pctx.font = "700 15px Arial, sans-serif";
      pctx.textAlign = "center"; pctx.fillText(d.label, b.x + b.w / 2, ty + 58); pctx.textAlign = "left";
    });
    pButton({ id: "t:room", kind: "room", x: M + 6 * (bw + gap), y: ty, w: 150, h: th },
      camMode === "panel" ? "ROOM VIEW" : "FACE IT", { font: 17 });
    panelVersion++;
    panelTex.needsUpdate = true;
  }
  function drawPanelTracks(snap) {
    const M = 28, IW = PANEL_W - M * 2;
    const album = albums[panelAlbumIndex()];
    pctx.fillStyle = "#8d8271"; pctx.font = "700 15px Arial, sans-serif"; pctx.textBaseline = "middle";
    if (!album) { pctx.fillStyle = "#bfae8b"; pctx.font = "400 21px Arial, sans-serif"; pctx.fillText("No album selected.", M, 210); return; }
    pctx.fillText("TRACKS — " + String(album.album || "").toUpperCase().slice(0, 44) + " · " + album.tracks.length + (album.tracks.length === 1 ? " TRACK" : " TRACKS"), M, 186);
    const size = PANEL_PAGE_SIZES.tracks;
    const pages = Math.max(1, Math.ceil(album.tracks.length / size));
    panelTrackPage = Math.min(panelTrackPage, pages - 1);
    const y0 = 206, rh = 50;
    album.tracks.slice(panelTrackPage * size, panelTrackPage * size + size).forEach((t, k) => {
      const ti = panelTrackPage * size + k, y = y0 + k * (rh + 4);
      const isLoadedAlbum = !!(loadedDisc && loadedDisc.index === panelAlbumIndex());
      const playing = isLoadedAlbum && ti === snap.trackIndex && (snap.status === "PLAYING" || snap.status === "PAUSED");
      const b = { id: "track:" + ti, kind: "track", data: ti, x: M, y, w: IW, h: rh };
      pctx.fillStyle = playing ? "#0a1f13" : (panelHoverId === b.id ? "rgba(255,220,150,0.10)" : "rgba(255,255,255,0.025)");
      pRR(b.x, b.y, b.w, b.h, 6); pctx.fill();
      if (playing) { pctx.fillStyle = "#2bff9d"; pctx.fillRect(b.x, b.y + 6, 3, rh - 12); }
      pctx.fillStyle = "#8d8271"; pctx.font = "700 18px 'Courier New', monospace";
      pctx.fillText(String(ti + 1).padStart(2, "0"), b.x + 14, y + rh / 2);
      pctx.fillStyle = playing ? "#8dffce" : "#e6d9ba"; pctx.font = "400 20px Arial, sans-serif";
      pText(t.title, b.x + 58, y + rh / 2, IW - 150);
      pctx.fillStyle = "#8d8271"; pctx.font = "400 17px 'Courier New', monospace"; pctx.textAlign = "right";
      pctx.fillText(P.fmtTime(t.ms / 1000), b.x + b.w - 14, y + rh / 2);
      pctx.textAlign = "left";
      panelHits.push(b);
    });
    drawPanelPager("tracks", pages, panelTrackPage);
  }
  function drawPanelLibrary(snap) {
    const M = 28, IW = PANEL_W - M * 2;
    // genre chips + sort, same state the DOM filter owned
    let cx = M;
    pctx.font = "700 16px Arial, sans-serif"; pctx.textBaseline = "middle";
    panelGenres().forEach(([g, n]) => {
      const label = (g === "All" ? "ALL" : g.toUpperCase()) + " (" + n + ")";
      const w = pctx.measureText(label).width + 26;
      if (cx + w > PANEL_W - M - 190) return;
      const b = { id: "genre:" + g, kind: "genre", data: g, x: cx, y: 180, w, h: 40 };
      const active = filterState.genre === g;
      pctx.fillStyle = active ? "#ffb300" : (panelHoverId === b.id ? "#4a3b12" : "#241a0c");
      pRR(b.x, b.y, b.w, b.h, 20); pctx.fill();
      pctx.strokeStyle = "#6b5a38"; pctx.lineWidth = 1.5; pctx.stroke();
      pctx.fillStyle = active ? "#241a02" : "#f3e5c3"; pctx.font = "700 16px Arial, sans-serif";
      pctx.textAlign = "center"; pctx.fillText(label, b.x + b.w / 2, b.y + b.h / 2 + 1); pctx.textAlign = "left";
      panelHits.push(b);
      cx += w + 8;
    });
    const sortLabel = "SORT: " + (filterState.sort === "artist" ? "ARTIST A-Z" : filterState.sort === "year" ? "YEAR" : "RACK");
    pButton({ id: "sort", kind: "sort", x: PANEL_W - M - 178, y: 180, w: 178, h: 40 }, sortLabel, { font: 15 });
    // album rows (ordered + filtered, same semantics as the tower)
    const list = orderedEntries();
    const size = PANEL_PAGE_SIZES.library;
    const pages = Math.max(1, Math.ceil(list.length / size));
    panelLibPage = Math.min(panelLibPage, pages - 1);
    const y0 = 238, rh = 52;
    if (!list.length) {
      pctx.fillStyle = "#bfae8b"; pctx.font = "400 21px Arial, sans-serif";
      pctx.fillText("No albums in this genre.", M, y0 + 26);
    }
    list.slice(panelLibPage * size, panelLibPage * size + size).forEach((e, k) => {
      const y = y0 + k * (rh + 4), album = e.album, idx = e.index;
      const isLoaded = !!(loadedDisc && loadedDisc.index === idx);
      const onRack = !!(discs[idx] && discs[idx].state === "rack");
      const b = { id: "album:" + idx, kind: "album", data: idx, x: M, y, w: IW, h: rh };
      pctx.fillStyle = isLoaded ? "#0a1f13" : (panelHoverId === b.id ? "rgba(255,220,150,0.10)" : "rgba(255,255,255,0.025)");
      pRR(b.x, b.y, b.w, b.h, 6); pctx.fill();
      if (album.featured) { pctx.fillStyle = "#ffb300"; pctx.fillRect(b.x, b.y + 6, 3, rh - 12); }
      pctx.fillStyle = "#f6ecd2"; pctx.font = "700 20px Arial, sans-serif";
      pText(album.album, b.x + 14, y + 19, IW - 190);
      pctx.fillStyle = "#bfae8b"; pctx.font = "400 16px Arial, sans-serif";
      pText((album.artist || "") + " · " + (album.year || "") + (album.genre ? " · " + album.genre : ""), b.x + 14, y + 41, IW - 190);
      pctx.font = "700 14px Arial, sans-serif"; pctx.textAlign = "right";
      pctx.fillStyle = isLoaded ? "#8dffce" : album.featured ? "#ffb300" : "#8d8271";
      pctx.fillText(isLoaded ? "LOADED — TAP TO EJECT" : album.featured ? "TOP SONG THIS WEEK" : onRack ? "ON THE TOWER" : "IN THE LIBRARY", b.x + b.w - 14, y + 28);
      pctx.textAlign = "left";
      panelHits.push(b);
    });
    drawPanelPager("library", pages, panelLibPage);
  }
  function drawPanelPager(which, pages, page) {
    const M = 28;
    pctx.fillStyle = "#8d8271"; pctx.font = "700 16px 'Courier New', monospace"; pctx.textBaseline = "middle";
    pctx.textAlign = "center";
    pctx.fillText("PAGE " + (page + 1) + " / " + pages, PANEL_W / 2, 552);
    pctx.textAlign = "left";
    if (pages > 1) {
      pButton({ id: "page:" + which + ":-1", kind: "page", data: { which, dir: -1 }, x: PANEL_W / 2 - 130, y: 534, w: 62, h: 36 }, "◀", { font: 16 });
      pButton({ id: "page:" + which + ":1", kind: "page", data: { which, dir: 1 }, x: PANEL_W / 2 + 68, y: 534, w: 62, h: 36 }, "▶", { font: 16 });
    }
  }
  function panelAlbumIndex() { return panelAlbum >= 0 ? panelAlbum : (loadedDisc ? loadedDisc.index : 0); }
  function panelHitAt(uv) {
    const px = uv.x * PANEL_W, py = (1 - uv.y) * PANEL_H;
    for (const b of panelHits) if (px >= b.x && px <= b.x + b.w && py >= b.y && py <= b.y + b.h) return b;
    return null;
  }
  function runPanelAction(b) {
    if (b.kind === "tab") { panelPage = b.data; drawPanel(); }
    else if (b.kind === "transport") doAction(b.data, null);
    else if (b.kind === "room") unfocusPanel();
    else if (b.kind === "track") {
      const ai = panelAlbumIndex();
      const album = albums[ai], ti = b.data;
      if (!album) return;
      if (loadedDisc && loadedDisc.index === ai) { player.insert(album, ti); player.play(); }
      else if (discs[ai] && discs[ai].state === "rack") insertFlow(discs[ai], ti, true);
      else loadAlbumDirect(ai, ti, true);
    }
    else if (b.kind === "album") {
      const idx = b.data, d = discs[idx];
      selectAlbum(idx);
      panelPage = "tracks";
      if (loadedDisc && loadedDisc.index === idx) ejectFlow();
      else if (d && d.state === "rack") insertFlow(d, 0, false);
      else loadAlbumDirect(idx, 0, false);
      drawPanel();
    }
    else if (b.kind === "genre") {
      filterState = { genre: b.data, sort: filterState.sort };
      panelLibPage = 0;
      broadcastFilter();
      drawPanel();
    }
    else if (b.kind === "sort") {
      const order = ["rack", "artist", "year"];
      filterState = { genre: filterState.genre, sort: order[(order.indexOf(filterState.sort) + 1) % order.length] };
      panelLibPage = 0;
      broadcastFilter();
      drawPanel();
    }
    else if (b.kind === "page") {
      if (b.data.which === "tracks") panelTrackPage = Math.max(0, panelTrackPage + b.data.dir);
      else panelLibPage = Math.max(0, panelLibPage + b.data.dir);
      drawPanel();
    }
  }
  function handlePanelHit(uv) {
    const b = panelHitAt(uv);
    if (!b) { focusPanel(); return "focus"; }
    panelPressedId = b.id; drawPanel();
    setTimeout(() => { if (panelPressedId === b.id) { panelPressedId = null; drawPanel(); } }, 160);
    runPanelAction(b);
    if (b.kind !== "room" && camMode !== "panel") focusPanel();
    return b.id;
  }

  /* ---- camera focus: fly to face the panel, fly back ---- */
  let camMode = "room";               // "room" | "panel"
  let camAnim = null;                 // {t, dur, fromPos, toPos, fromTg, toTg, toMode}
  const panelCamPos = new THREE.Vector3(), panelCamTg = new THREE.Vector3();
  const curTg = camTarget.clone();
  const _ap = new THREE.Vector3(), _at = new THREE.Vector3();
  function focusPanel() {
    if (camMode === "panel" || (camAnim && camAnim.toMode === "panel")) return;
    const wp = new THREE.Vector3(); panelMesh.getWorldPosition(wp);
    const n = new THREE.Vector3(0, 0, 1).applyQuaternion(panelMesh.getWorldQuaternion(new THREE.Quaternion()));
    panelCamTg.copy(wp);
    panelCamPos.copy(wp).addScaledVector(n, 3.05).add(new THREE.Vector3(0, 0.10, 0));
    camAnim = { t: 0, dur: 0.9, fromPos: camera.position.clone(), toPos: panelCamPos.clone(), fromTg: curTg.clone(), toTg: panelCamTg.clone(), toMode: "panel", voFrom: lastVO, voTo: null };
  }
  function unfocusPanel() {
    if (camMode === "room" && !camAnim) return;
    frameCamera(); // refresh camBase/lastVO for the current size (applies nothing while panel-focused)
    camAnim = { t: 0, dur: 0.9, fromPos: camera.position.clone(), toPos: camBase.clone(), fromTg: curTg.clone(), toTg: lookTarget.clone(), toMode: "room", voFrom: null, voTo: lastVO };
  }

  /* ================= tween system ================= */
  const tweens = new Set();
  function tween(o) {
    return new Promise((res) => {
      tweens.add({ t: 0, dur: Math.max(0.01, o.dur || 0.5), ease: o.ease || P.easeInOutCubic, onUpdate: o.onUpdate, res });
    });
  }
  function wait(s) { return tween({ dur: s, onUpdate: function () {} }); }
  function stepTweens(dt) {
    if (!tweens.size) return;
    for (const tw of Array.from(tweens)) {
      tw.t += dt;
      const k = Math.min(1, tw.t / tw.dur);
      if (tw.onUpdate) tw.onUpdate(tw.ease(k));
      if (k >= 1) { tweens.delete(tw); tw.res(); }
    }
  }
  function flyTo(disc, pos, quat, dur, arc) {
    const p0 = disc.root.position.clone(), q0 = disc.root.quaternion.clone();
    return tween({
      dur: dur || 0.6, ease: P.easeInOutCubic,
      onUpdate: (k) => {
        disc.root.position.lerpVectors(p0, pos, k);
        disc.root.position.y += Math.sin(k * Math.PI) * (arc == null ? 0.45 : arc);
        disc.root.quaternion.slerpQuaternions(q0, quat, k);
      }
    });
  }

  /* ================= player core + audio ================= */
  const audio = $("cdr-audio");
  /* CORS mode from the start: Apple preview audio serves
     Access-Control-Allow-Origin: * (verified by header probe),
     so the element can feed a Web Audio analyser without going
     silent. Must be set before the first src load. */
  audio.crossOrigin = "anonymous";
  audio.volume = volume;
  const adapter = {
    load: function (url) { audio.src = url; audio.load(); },
    play: function () { const p = audio.play(); if (p && p.catch) p.catch(function () {}); },
    pause: function () { audio.pause(); },
    seek: function (t) { try { audio.currentTime = t; } catch (e) {} },
    unload: function () { audio.removeAttribute("src"); audio.load(); }
  };
  let loadedDisc = null, opBusy = false, selected = -1;
  const player = core(adapter, renderUI);

  const srStatus = $("cdr3d-sr-status");
  function renderUI(snap) {
    dispState.album = snap.album;
    dispState.track = snap.track;
    dispState.trackIndex = snap.trackIndex;
    dispState.status = snap.status;
    dispState.elapsed = audio.currentTime || 0;
    dispState.duration = (audio.duration && isFinite(audio.duration)) ? audio.duration : 30;
    drawDisplay();
    /* the visible readout is the in-scene panel now; this hidden
       DOM node is the minimal accessibility mirror of it */
    if (srStatus) {
      srStatus.textContent = (snap.album && snap.status !== "EMPTY")
        ? (snap.status === "PLAYING" ? "Playing: " : "Loaded: ") + snap.album.artist + " — " + (snap.track ? snap.track.title : snap.album.album)
        : "";
    }
    markPlayingTrack();
    refreshBar();
  }
  let lastPanelSec = -1;
  audio.addEventListener("timeupdate", () => {
    dispState.elapsed = audio.currentTime || 0;
    dispState.duration = (audio.duration && isFinite(audio.duration)) ? audio.duration : 30;
    if (dispState.album) drawDisplay();
    /* the panel's clock/progress moves at 1Hz, not per frame */
    const sec = Math.floor(dispState.elapsed);
    if (sec !== lastPanelSec) { lastPanelSec = sec; if (uiReady) drawPanel(); }
  });
  audio.addEventListener("ended", () => player.trackEnded());

  /* ================= spectrum visualizer: audio graph =================
     The element is routed through an AnalyserNode lazily, on the
     first user gesture (an AudioContext created inside a gesture
     starts running; one created cold would sit suspended and mute
     the element, whose only output path is then the graph).
     Honesty guard: if the analyser reads digital silence while
     audio is verifiably playing (e.g. a future CORS change taints
     the source), the display switches to a state-driven pattern
     instead of pretending to be a spectrum. That mode is named
     "sim" here and disclosed in CD_3D_R2_REPORT.md. */
  let actx = null, analyser = null, freqData = null, vizSilentSince = 0;
  function ensureAudioGraph() {
    if (actx) { if (actx.state === "suspended") actx.resume(); return; }
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      actx = new AC();
      const srcNode = actx.createMediaElementSource(audio);
      analyser = actx.createAnalyser();
      analyser.fftSize = 256;
      analyser.smoothingTimeConstant = 0.72;
      srcNode.connect(analyser);
      analyser.connect(actx.destination);
      freqData = new Uint8Array(analyser.frequencyBinCount);
      vizMode = "live";
    } catch (e) { actx = null; analyser = null; vizMode = "sim"; }
  }
  ["pointerdown", "keydown"].forEach((ev) =>
    document.addEventListener(ev, ensureAudioGraph, { capture: true }));
  audio.addEventListener("play", ensureAudioGraph);

  const VIZ_ROW_COLORS = [];
  for (let s = 0; s < VIZ_SEGS; s++) VIZ_ROW_COLORS.push(s < 9 ? "#2eff8f" : s < 12 ? "#ffc93c" : "#ff5340");
  function drawViz(dt, now) {
    const playing = !dispState.standby && dispState.status === "PLAYING" && !audio.paused;
    const paused = !dispState.standby && dispState.album && dispState.status === "PAUSED";
    const levels = new Float32Array(VIZ_BARS);
    let ltSub = 0, ltWoofer = 0, ltMid = 0; // CD-R3 cone-drive targets (live spectrum only)
    if (playing && vizMode === "live" && analyser) {
      analyser.getByteFrequencyData(freqData);
      let sum = 0;
      for (let i = 0; i < VIZ_BARS; i++) {
        const f = i / (VIZ_BARS - 1);
        const b0 = 2 + Math.floor(Math.pow(f, 1.55) * freqData.length * 0.72);
        const b1 = Math.max(b0 + 1, 2 + Math.floor(Math.pow((i + 1) / (VIZ_BARS - 1), 1.55) * freqData.length * 0.72));
        let mx = 0;
        for (let b = b0; b < b1 && b < freqData.length; b++) if (freqData[b] > mx) mx = freqData[b];
        levels[i] = mx / 255;
        sum += levels[i];
      }
      // CD-R3: band energies for the speaker cones, taken from
      // the same levels the bars draw — one analyser, one truth.
      const bandAvg = (a, b) => { let s = 0; for (let i = a; i < b; i++) s += levels[i]; return s / (b - a); };
      ltSub = bandAvg(0, 3); ltWoofer = bandAvg(2, 7); ltMid = bandAvg(6, 12);
      if (sum < 0.004) {
        if (!vizSilentSince) vizSilentSince = now;
        else if (now - vizSilentSince > 2) vizMode = "sim"; // tainted source: stop faking it
      } else vizSilentSince = 0;
    }
    if (!playing || vizMode !== "live") {
      // idle + sim: calm state-driven field. Paused decays to a low
      // hold; stopped/standby breathes at one or two segments; sim
      // (playing but no trustworthy spectrum) walks smoothly with
      // the track's progress so it still answers the music's shape.
      const seed = (dispState.trackIndex + 1) * 7.13;
      const amp = vizMode === "sim" && playing ? 0.75 : paused ? 0.16 : 0.07;
      for (let i = 0; i < VIZ_BARS; i++) {
        const target = amp * Math.max(0.04,
          0.55 + 0.45 * Math.sin(now * 0.9 + i * 0.62 + seed) * Math.sin(now * 0.37 + i * 0.21 - seed));
        vizSim[i] += (target - vizSim[i]) * Math.min(1, dt * (vizMode === "sim" && playing ? 7 : 2.2));
        levels[i] = vizSim[i];
      }
    }
    // CD-R3: publish cone targets — zero unless the spectrum is
    // live and playing, so the cones rest on silence, on pause,
    // and under the state-driven fallback (never fake-pumped).
    // coneTestHold lets the harness hold a driven state steady.
    if (coneTestHold <= 0) { bandDrive.tSub = ltSub; bandDrive.tWoofer = ltWoofer; bandDrive.tMid = ltMid; }
    // paint segmented bars + peak caps
    const w = vizCanvas.width, h = vizCanvas.height;
    vctx.fillStyle = dispState.standby ? "#04070a" : "#050a07";
    vctx.fillRect(0, 0, w, h);
    const bw = w / VIZ_BARS, segH = (h - 8) / VIZ_SEGS;
    for (let i = 0; i < VIZ_BARS; i++) {
      const v = Math.min(1, levels[i]);
      vizPeaks[i] = Math.max(v, vizPeaks[i] - dt * 0.28);
      const lit = Math.round(v * VIZ_SEGS);
      const peakSeg = Math.round(vizPeaks[i] * VIZ_SEGS);
      for (let s = 0; s < VIZ_SEGS; s++) {
        const y = h - 4 - (s + 1) * segH + 1;
        if (s < lit) {
          vctx.fillStyle = VIZ_ROW_COLORS[s];
          vctx.globalAlpha = dispState.standby ? 0.25 : 0.95;
          vctx.fillRect(i * bw + 2, y, bw - 4, segH - 2);
        } else if (s === peakSeg - 1 && peakSeg > lit && !dispState.standby) {
          vctx.fillStyle = "#ffe9b0";
          vctx.globalAlpha = 0.9;
          vctx.fillRect(i * bw + 2, y, bw - 4, segH - 2);
        } else {
          vctx.fillStyle = "rgba(120,255,190,0.07)";
          vctx.globalAlpha = 1;
          vctx.fillRect(i * bw + 2, y, bw - 4, segH - 2);
        }
      }
    }
    vctx.globalAlpha = 1;
    vizTex.needsUpdate = true;
  }

  /* ================= tray + load/eject flows ================= */
  function setTray(open) {
    if (trayAnim || trayOpen === open) return Promise.resolve();
    trayAnim = true;
    const from = trayGroup.position.z, to = open ? TRAY_OPEN_Z : 0;
    return tween({
      dur: open ? 0.9 : 0.8, ease: P.easeInOutCubic,
      onUpdate: (k) => { trayGroup.position.z = from + (to - from) * k; }
    }).then(() => { trayOpen = open; trayAnim = false; });
  }
  function wellWorld() { return trayGroup.localToWorld(SEAT_LOCAL.clone()); }
  const FLAT_Q = new THREE.Quaternion();

  function finalizeLoad(disc, startTrack, autoplay) {
    loadedDisc = disc;
    disc.state = "loaded";
    disc.root.visible = false;
    player.insert(disc.album, startTrack || 0);
    if (autoplay) player.play();
    selectAlbum(disc.index, true);
    refreshBar();
  }
  async function doEject() {
    const disc = loadedDisc;
    if (!disc) return;
    loadedDisc = null;
    player.eject();
    if (disc.virtual) return; // bar-loaded album: no mesh to fly home
    disc.root.visible = true;
    if (!trayOpen) await setTray(true);
    scene.attach(disc.root);
    disc.state = "flying";
    await flyTo(disc, disc.slotPos, disc.slotQuat, 0.7, 0.5);
    disc.state = "rack";
    refreshBar();
  }
  function ejectFlow() {
    if (opBusy || !loadedDisc) return;
    opBusy = true;
    doEject()
      .then(() => wait(0.25))
      .then(() => { if (trayOpen) return setTray(false); })
      .catch(() => {})
      .then(() => { applyShelf(false); opBusy = false; });
  }
  async function insertFlow(disc, startTrack, autoplay) {
    if (opBusy || !disc || disc.state !== "rack") return;
    opBusy = true;
    selectAlbum(disc.index, true);
    try {
      if (loadedDisc && loadedDisc !== disc) await doEject();
      if (!trayOpen) await setTray(true);
      disc.state = "flying";
      await flyTo(disc, wellWorld(), FLAT_Q, 0.65, 0.55);
      trayGroup.attach(disc.root);
      disc.state = "seated";
      await wait(0.22);
      await setTray(false);
      finalizeLoad(disc, startTrack, autoplay);
    } catch (e) { /* flow aborted mid-flight: disc state reconciles on next action */ }
    opBusy = false;
  }
  async function seatFromDrag(disc) {
    opBusy = true;
    try {
      if (loadedDisc && loadedDisc !== disc) await doEject();
      if (!trayOpen) await setTray(true);
      disc.state = "seated";
      await flyTo(disc, wellWorld(), FLAT_Q, 0.3, 0.05);
      trayGroup.attach(disc.root);
      await wait(0.2);
      await setTray(false);
      finalizeLoad(disc, 0, false);
    } catch (e) {}
    opBusy = false;
  }
  function returnDisc(disc) {
    disc.state = "flying";
    flyTo(disc, disc.slotPos, disc.slotQuat, 0.55, 0.4).then(() => { disc.state = "rack"; });
  }
  /* Load an album that is not on the tower (filtered out or past
     the eighth slot): no mesh exists in the room for it, so the
     tray theatrics are skipped and the core loads it directly.
     loadedDisc becomes a stub the eject path knows how to clear. */
  async function loadAlbumDirect(idx, startTrack, autoplay) {
    if (opBusy || !albums[idx]) return;
    opBusy = true;
    try {
      if (loadedDisc && loadedDisc.index !== idx) await doEject();
      loadedDisc = { virtual: true, album: albums[idx], index: idx };
      player.insert(albums[idx], startTrack || 0);
      if (autoplay) player.play();
      selectAlbum(idx, true);
      refreshBar();
    } catch (e) {}
    opBusy = false;
  }

  /* ================= transport actions ================= */
  function setStandby(on) {
    dispState.standby = on;
    ledMat.emissive.setHex(on ? 0xff2a1a : 0x39ff88);
    if (on) player.stopPlayback();
    drawDisplay();
  }
  function doAction(action, mesh) {
    if (mesh) pressAnim(mesh);
    if (action === "power") { setStandby(!dispState.standby); return; }
    if (dispState.standby) {
      if (action === "play") setStandby(false);
      else return;
    }
    switch (action) {
      case "play": player.toggle(); break;
      case "pause": player.pause(); break;
      case "stop": player.stopPlayback(); break;
      case "next": player.next(); break;
      case "prev": player.prev(audio.currentTime || 0); break;
      case "open":
        if (opBusy) break;
        if (loadedDisc) ejectFlow();
        else if (!trayAnim) setTray(!trayOpen);
        break;
      case "eject": ejectFlow(); break;
    }
  }
  /* ================= panel-backed selection state =================
     The DOM side panel + album bar that used to implement these
     three functions were deleted in the cd-panel pass; the
     in-scene panel (above) renders everything they showed, so
     selection state is just panel state now. */
  function refreshBar() { drawPanel(); }
  function markPlayingTrack() { /* the panel redraw in renderUI carries the highlight */ }
  function selectAlbum(i) {
    if (!albums[i]) return;
    panelAlbum = i;
    panelTrackPage = 0;
    drawPanel();
  }

  /* ================= THE LIBRARY (CD-R3) =================
     The tower shows 8 discs; the whole collection lives in a
     hutch on the credenza behind the deck — every album from
     cds-data.json as a cover on a shelf. Clicking the rack's
     frame or its LIBRARY plaque flies the camera over; a cover
     click loads that album through the exact paths the panel's
     library rows use (tower flight if shelved, direct load if
     not, eject if loaded) and flies back to the room. The
     panel's LIBRARY page is unchanged — Darek praised it as
     the simple UI; this is the visual one. The hutch is
     fitted by the room solver's corner list (not the fit
     union — see the framing section) and also has its own
     camera. See CD_ROOM_R3_REPORT.md. */
  const libraryGroup = new THREE.Group();
  /* a hutch on the credenza's back edge, centred behind the
     deck. Placement took three tries (documented in the R3
     report): a left-wall bookcase — straight or corner-angled —
     always loses some bottom covers behind the 3.5-tall left
     main from any camera in the room. The hutch's shelves all
     sit above the credenza, and every sight line from its
     camera passes over the deck, so all 26 covers are visible
     and clickable. It is fitted by the room solver's corner
     list below: unlike the sub it must always be in frame,
     but union membership would raise the fit centre and push
     the sub out of the bottom of the frame. The 5mm lift keeps its base clear of the credenza
     box by a hair the intersection assertion can measure. */
  libraryGroup.position.set(0, CONSOLE_TOP + 0.005, -1.55);
  scene.add(libraryGroup);
  const LIB = { w: 3.6, h: 6.4, d: 1.1, cols: 5, rows: 6 };
  const libPitch = (LIB.h - 0.55) / LIB.rows;
  box(0.09, LIB.h, LIB.d, veneerMat, -(LIB.w / 2 - 0.045), LIB.h / 2, 0, libraryGroup);
  box(0.09, LIB.h, LIB.d, veneerMat, LIB.w / 2 - 0.045, LIB.h / 2, 0, libraryGroup);
  box(LIB.w, 0.09, LIB.d, veneerMat, 0, LIB.h - 0.045, 0, libraryGroup);
  box(LIB.w, 0.16, LIB.d, veneerMat, 0, 0.08, 0, libraryGroup);
  box(LIB.w, LIB.h, 0.05, blackPlastic, 0, LIB.h / 2, -LIB.d / 2 + 0.025, libraryGroup);
  for (let r = 0; r < LIB.rows; r++)
    box(LIB.w - 0.18, 0.05, LIB.d - 0.12, veneerMat, 0, 0.32 + r * libPitch, 0.02, libraryGroup);
  const libBadge = badgePlate(["THE LIBRARY", "ALL " + albums.length + " ALBUMS"], 0.9);
  libBadge.position.set(0, LIB.h - 0.32, LIB.d / 2 + 0.01);
  libraryGroup.add(libBadge);

  function paintCover(ctx, album, img) {
    const S = 256;
    if (img) {
      const sc = Math.max(S / img.width, S / img.height);
      ctx.drawImage(img, (S - img.width * sc) / 2, (S - img.height * sc) / 2, img.width * sc, img.height * sc);
      return;
    }
    let hh = 0; const gs = String(album.genre || "Other");
    for (let i = 0; i < gs.length; i++) hh = (hh * 31 + gs.charCodeAt(i)) % 360;
    const g = ctx.createLinearGradient(0, 0, S, S);
    g.addColorStop(0, "hsl(" + hh + ",42%,30%)"); g.addColorStop(1, "hsl(" + ((hh + 40) % 360) + ",48%,16%)");
    ctx.fillStyle = g; ctx.fillRect(0, 0, S, S);
    ctx.fillStyle = "rgba(255,255,255,0.85)";
    ctx.fillRect(18, 20, S - 36, 7);
    ctx.fillStyle = "#f2e9d4"; ctx.textAlign = "center";
    const words = String(album.album || "").toUpperCase().split(" ");
    let line = "", lines = [];
    words.forEach((wd) => { if ((line + " " + wd).trim().length > 12) { lines.push(line.trim()); line = wd; } else line += " " + wd; });
    if (line.trim()) lines.push(line.trim());
    ctx.font = "900 30px Arial, sans-serif";
    lines.slice(0, 4).forEach((ln, i) => ctx.fillText(ln, S / 2, 92 + i * 36));
    ctx.font = "700 19px Arial, sans-serif"; ctx.fillStyle = "rgba(242,233,212,0.8)";
    ctx.fillText(String(album.artist || "").toUpperCase().slice(0, 22), S / 2, 216);
    ctx.font = "400 16px Arial, sans-serif";
    ctx.fillText(String(album.year || ""), S / 2, 240);
  }
  function makeCoverTexture(album) {
    const c = document.createElement("canvas");
    c.width = c.height = 256;
    const ctx = c.getContext("2d");
    paintCover(ctx, album, null);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    if (album.artwork) {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => { paintCover(ctx, album, img); tex.needsUpdate = true; };
      img.onerror = () => { /* procedural cover stays */ };
      img.src = album.artwork;
    }
    return tex;
  }
  const coverMeshes = [];
  const coverSpineMat = new THREE.MeshStandardMaterial({ color: 0x1a1a1e, roughness: 0.6, metalness: 0.1 });
  albums.forEach((album, i) => {
    const col = i % LIB.cols, row = Math.floor(i / LIB.cols); // bottom shelf first, like the tower
    const coverMat = new THREE.MeshStandardMaterial({ map: makeCoverTexture(album), roughness: 0.45, metalness: 0.08, envMapIntensity: 0.4 });
    const m = new THREE.Mesh(new THREE.BoxGeometry(0.60, 0.60, 0.05),
      [coverSpineMat, coverSpineMat, coverSpineMat, coverSpineMat, coverMat, coverSpineMat]);
    m.position.set((col - (LIB.cols - 1) / 2) * 0.665, 0.345 + row * libPitch + 0.30, LIB.d / 2 - 0.30);
    m.castShadow = true;
    m.userData.albumIndex = i;
    libraryGroup.add(m);
    clickables.push(m);
    coverMeshes.push(m);
  });
  // a ROOM plaque on the bookcase: the way back, in the scene
  const libRoomPlaque = textPlane(1.1, 0.13, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#ffb300"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.font = "900 42px Arial, sans-serif";
    ctx.fillText("◂ ROOM VIEW", w / 2, h / 2 + 1);
  });
  libRoomPlaque.position.set(0, 0.24, LIB.d / 2 + 0.01);
  libRoomPlaque.userData.room = true;
  libraryGroup.add(libRoomPlaque);
  clickables.push(libRoomPlaque);

  const libCamPos = new THREE.Vector3(), libCamTg = new THREE.Vector3();
  function focusLibrary() {
    if (camMode === "library" || (camAnim && camAnim.toMode === "library")) return;
    libCamTg.copy(libraryGroup.localToWorld(new THREE.Vector3(0, LIB.h / 2 + 0.1, LIB.d / 2)));
    const tanH = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const dist = Math.max((LIB.h / 2 + 0.5) / tanH, (LIB.w / 2 + 0.5) / (tanH * camera.aspect)) + 0.6;
    const n = new THREE.Vector3(0, 0, 1).applyQuaternion(libraryGroup.quaternion);
    libCamPos.copy(libCamTg).addScaledVector(n, dist);
    libCamPos.y += 0.25;
    camAnim = { t: 0, dur: 1.0, fromPos: camera.position.clone(), toPos: libCamPos.clone(), fromTg: curTg.clone(), toTg: libCamTg.clone(), toMode: "library", voFrom: camMode === "room" ? lastVO : null, voTo: null };
  }
  function runCoverAction(idx) {
    const d = discs[idx];
    selectAlbum(idx);
    if (loadedDisc && loadedDisc.index === idx) ejectFlow();
    else if (d && d.state === "rack") insertFlow(d, 0, false);
    else loadAlbumDirect(idx, 0, false);
    unfocusPanel(); // back to the room to watch it load
  }

  /* ================= pointer interaction: drag, click, knob ================= */
  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const parTarget = { x: 0, y: 0 }, par = { x: 0, y: 0 };
  let drag = null, knobDrag = null, downInfo = null, hoverXY = null, kbIndex = 0;

  function setNDC(clientX, clientY) {
    const r = mount.getBoundingClientRect();
    ndc.set(((clientX - r.left) / r.width) * 2 - 1, -((clientY - r.top) / r.height) * 2 + 1);
  }
  function pick(clientX, clientY) {
    setNDC(clientX, clientY);
    raycaster.setFromCamera(ndc, camera);
    const hits = raycaster.intersectObjects(clickables, false);
    return hits.length ? hits[0] : null;
  }
  mount.addEventListener("pointerdown", (e) => {
    if (e.button !== undefined && e.button > 0) return;
    const hit = pick(e.clientX, e.clientY);
    downInfo = { x: e.clientX, y: e.clientY, t: performance.now(), hit };
    if (!hit) return;
    const obj = hit.object;
    if (obj.userData.action === "knob") {
      knobDrag = { y: e.clientY, angle: knobGroup.rotation.z };
      try { mount.setPointerCapture(e.pointerId); } catch (err) {}
      e.preventDefault();
      return;
    }
    if (obj.userData.discIndex !== undefined) {
      const disc = discs[obj.userData.discIndex];
      if (disc && disc.state === "rack") {
        drag = {
          disc, moved: false, inZone: false,
          target: disc.root.position.clone(),
          plane: new THREE.Plane(new THREE.Vector3(0, 0, 1), -(disc.root.position.z + 1.15))
        };
        try { mount.setPointerCapture(e.pointerId); } catch (err) {}
        e.preventDefault();
      }
    }
  });
  mount.addEventListener("pointermove", (e) => {
    const r = mount.getBoundingClientRect();
    parTarget.x = ((e.clientX - r.left) / r.width) * 2 - 1;
    parTarget.y = ((e.clientY - r.top) / r.height) * 2 - 1;
    if (knobDrag) {
      const ang = P.knobDragAngle(knobDrag.angle, knobDrag.y, e.clientY);
      knobGroup.rotation.z = ang;
      volume = P.volumeFromAngle(ang);
      audio.volume = volume;
      return;
    }
    if (!drag) { hoverXY = { x: e.clientX, y: e.clientY }; return; }
    if (!drag.moved && downInfo && Math.hypot(e.clientX - downInfo.x, e.clientY - downInfo.y) > 7) drag.moved = true;
    if (!drag.moved) return;
    setNDC(e.clientX, e.clientY);
    raycaster.setFromCamera(ndc, camera);
    // hovering the player with a disc in hand: open the tray (ejecting first if loaded)
    const pProj = PLAYER_POS.clone().add(new THREE.Vector3(0.3, 0.7, 1.6)).project(camera);
    const overPlayer = P.inDropZone(ndc.x, ndc.y, pProj.x, pProj.y, 0.52);
    if (overPlayer && !trayOpen && !trayAnim && !opBusy) {
      if (loadedDisc) ejectFlow();
      else setTray(true);
    }
    const wellPos = wellWorld();
    const wProj = wellPos.clone().project(camera);
    const inZone = trayOpen && !loadedDisc && !opBusy && P.inDropZone(ndc.x, ndc.y, wProj.x, wProj.y, 0.34);
    drag.inZone = inZone;
    wellRingMat.emissive.setHex(inZone ? 0x1d7a4a : 0x000000);
    if (inZone) {
      drag.target.copy(wellPos).add(new THREE.Vector3(0, 0.55, 0));
    } else {
      const pt = new THREE.Vector3();
      if (raycaster.ray.intersectPlane(drag.plane, pt)) drag.target.copy(pt);
    }
  });
  function endPointer() {
    if (knobDrag) { knobDrag = null; downInfo = null; return; }
    if (drag) {
      const d = drag.disc, wasMoved = drag.moved, inZone = drag.inZone;
      drag = null;
      wellRingMat.emissive.setHex(0x000000);
      if (!wasMoved) { if (d.state === "rack") insertFlow(d, 0, false); }
      else if (inZone && trayOpen && !loadedDisc && !opBusy) seatFromDrag(d);
      else returnDisc(d);
      downInfo = null;
      return;
    }
    if (downInfo && downInfo.hit && performance.now() - downInfo.t < 500) {
      const obj = downInfo.hit.object;
      if (obj === panelMesh && downInfo.hit.uv) handlePanelHit(downInfo.hit.uv);
      else if (obj.userData.library) focusLibrary();
      else if (obj.userData.room) unfocusPanel();
      else if (obj.userData.albumIndex !== undefined) runCoverAction(obj.userData.albumIndex);
      else if (obj.userData.action && obj.userData.action !== "knob") doAction(obj.userData.action, obj);
    } else if (downInfo && !downInfo.hit && (camMode === "panel" || camMode === "library") && performance.now() - downInfo.t < 500) {
      unfocusPanel(); // a tap on empty room flies the camera back
    }
    downInfo = null;
  }
  mount.addEventListener("pointerup", endPointer);
  mount.addEventListener("pointercancel", endPointer);
  mount.addEventListener("wheel", (e) => {
    const hit = pick(e.clientX, e.clientY);
    if (hit && hit.object.userData.action === "knob") {
      e.preventDefault();
      const ang = P.knobWheelAngle(knobGroup.rotation.z, e.deltaY);
      knobGroup.rotation.z = ang;
      volume = P.volumeFromAngle(ang);
      audio.volume = volume;
    }
  }, { passive: false });
  mount.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { unfocusPanel(); return; }
    // keyboard walks the discs actually on the tower
    const rackDiscs = discs.filter((d) => d.state === "rack");
    if (!rackDiscs.length) return;
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      kbIndex = (kbIndex + (e.key === "ArrowRight" ? 1 : rackDiscs.length - 1)) % rackDiscs.length;
      const sel = rackDiscs[kbIndex];
      discs.forEach((d) => d.labelMat.emissive.setHex(d === sel ? 0x2a1e05 : 0x000000));
      selectAlbum(sel.index);
      e.preventDefault();
    } else if ((e.key === "Enter" || e.key === " ")) {
      const d = rackDiscs[kbIndex % rackDiscs.length];
      if (loadedDisc && loadedDisc.index === d.index) ejectFlow();
      else insertFlow(d, 0, false);
      e.preventDefault();
    }
  });

  /* ================= camera framing + main loop =================
     FRAMING FIX (2026-12-02): the old fit framed the RAW canvas —
     a fixed half-width/half-height at one aspect, tuned at
     1600x1000. On real windows the room's furniture fell out of
     the visible area: the deck bar (~310px of album bank), the
     floating kit nav and the side panel occlude large parts of
     the full-viewport canvas, and the fit never knew.
     CD-PANEL UPDATE (same day): the deck bar and side panel are
     deleted — the controls are a panel inside the room now — so
     the only DOM chrome left over the canvas is the floating kit
     nav. The unoccluded rectangle is the full canvas below the
     nav; the fit boxes gained the panel itself. The solver is
     unchanged: fit the furniture's real bounding boxes into the
     visible rectangle by solving camera distance (and, when the
     window is short, a wider fov so the camera stays out of the
     fog) against projected box corners, and shift the frustum
     with setViewOffset so the composition lands in the visible
     rect while the scene still renders edge to edge behind the
     translucent chrome. Portrait keeps the old cinematic deal:
     height fits everything, width fits the deck and crops the
     room sides. */
  const fitGroups = { deck: playerGroup, tower: rack, credenza: console_, lamp, speakers, panel: panelGroup };
  const fitBoxes = {};
  {
    scene.updateMatrixWorld(true);
    fitBoxes.deck = new THREE.Box3().setFromObject(playerGroup);
    fitBoxes.tower = new THREE.Box3().setFromObject(rack);
    fitBoxes.credenza = new THREE.Box3().setFromObject(console_);
    fitBoxes.lamp = new THREE.Box3().setFromObject(lamp);
    fitBoxes.panel = new THREE.Box3().setFromObject(panelGroup);
    fitBoxes.speakers = speakers.map((s) => new THREE.Box3().setFromObject(s));
    /* CD-R3: the sub stays OUT of fitUnion (foreground
       dressing) and is exposed only for the harness's
       placement assertions. The library hutch is fitted via
       the corner list in frameCamera but kept OUT of the
       union: union membership would raise the fit centre and
       push the foreground sub out of the bottom of the frame
       (see CD_ROOM_R3_REPORT.md). */
    fitBoxes.sub = new THREE.Box3().setFromObject(subGroup);
    fitBoxes.library = new THREE.Box3().setFromObject(libraryGroup);
  }
  const fitUnion = new THREE.Box3();
  [fitBoxes.deck, fitBoxes.tower, fitBoxes.credenza, fitBoxes.lamp, fitBoxes.panel, ...fitBoxes.speakers]
    .forEach((b) => fitUnion.union(b));
  let lastVO = null; // last view offset frameCamera computed (applied only in room mode)
  const fitCx = (fitUnion.min.x + fitUnion.max.x) / 2;
  const fitCy = (fitUnion.min.y + fitUnion.max.y) / 2;
  let lastVis = { x: 0, y: 0, w: 0, h: 0 };
  const _fv = new THREE.Vector3();
  function boxCorners(box, axes, out) {
    const { min, max } = box;
    for (const x of [min.x, max.x]) for (const y of [min.y, max.y]) for (const z of [min.z, max.z])
      out.push({ x, y, z, axes });
    return out;
  }
  function frameCamera() {
    const w = mount.clientWidth, h = mount.clientHeight;
    if (!w || !h) return;
    /* MOBILE PASS narrow portrait (canvas aspect < 0.75) keeps its
       own composition, composed with the visible-rect fit below:
       fit the console span (rack edge to player edge) on the raw
       canvas, no view offset, gentler pixel ratio for phone GPUs.
       (Their pass measured the old frame cropping the tower's left
       disc column off-frame on phones.) Wider canvases fall
       through to the visible-rect solver. */
    if (w / h < 0.75) {
      lastVO = null;
      if ((camMode !== "room") && !camAnim) camera.clearViewOffset();
      camera.fov = 38;
      camera.aspect = w / h;
      const ntV = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      const ntH = ntV * camera.aspect;
      const ndist = Math.min(23, Math.max(3.35 / ntH, 4.55 / ntV));
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(w, h, false);
      camTarget.set(-0.2, 3.8, 0);
      camBase.set(-0.85, camTarget.y + 1.1, ndist);
      lookTarget.set(-0.85, camTarget.y, 0);
      if (camMode === "room" && !camAnim) {
        camera.position.copy(camBase);
        camera.lookAt(lookTarget);
      }
      camera.updateProjectionMatrix();
      camera.updateMatrixWorld();
      lastVis = { x: 0, y: 0, w, h };
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    /* CD-R3: the landscape path never called setSize — the
       renderer kept its constructor's 300x150 default buffer
       and CSS stretched it across the whole stage, so the room
       (and the panel texture, however large) rendered soft at
       any viewport. That, more than the old 1024 panel canvas,
       is why the panel could not be read. Size the buffer to
       the mount like the portrait path already does. */
    renderer.setSize(w, h, false);
    /* ---- the unoccluded rectangle, in canvas pixels ---- */
    const mR = mount.getBoundingClientRect();
    let vL = 0, vT = 0, vR = w, vB = h;
    // top chrome: kit.js augments .site-nav on this page (a
    // .kit-top header on pages without one); pass3 floats it at
    // z-190, above the stage. Confirm with a hit test so an
    // in-flow header hidden under the stage never counts.
    const nav = document.querySelector(".kit-top, .site-nav");
    if (nav) {
      const r = nav.getBoundingClientRect();
      if (r.width && r.height && r.bottom > mR.top && r.top < mR.top + h * 0.45) {
        const hx = Math.min(Math.max(r.left + r.width / 2, mR.left + 4), mR.right - 4);
        const hy = Math.min(Math.max(r.top + r.height / 2, mR.top + 4), mR.bottom - 4);
        const hit = document.elementFromPoint(hx, hy);
        if (hit && (hit === nav || nav.contains(hit)))
          vT = Math.max(vT, Math.min(h * 0.4, r.bottom - mR.top + 8));
      }
    }
    const vis = { x: vL, y: vT, w: Math.max(160, vR - vL), h: Math.max(140, vB - vT) };
    lastVis = vis;
    /* ---- virtual image for setViewOffset: the canvas is a
       window into a larger virtual frame whose centre is the
       visible rect's centre, so an on-axis camera composes the
       room into the visible rect while the frustum still covers
       the whole canvas (the room continues behind the chrome).
       (A naive setViewOffset of the visible rect itself would
       stretch that rect across the full canvas instead.) ---- */
    const visCx = vis.x + vis.w / 2, visCy = vis.y + vis.h / 2;
    const VW = 2 * Math.max(visCx, w - visCx), VH = 2 * Math.max(visCy, h - visCy);
    const VOX = VW / 2 - visCx, VOY = VH / 2 - visCy;
    /* ---- fit corners: landscape checks both axes on every box;
       portrait checks height on all, width on the deck only ---- */
    const portrait = vis.w / vis.h < 1.15;
    const corners = [];
    boxCorners(fitBoxes.deck, "xy", corners);
    boxCorners(fitBoxes.tower, portrait ? "y" : "xy", corners);
    boxCorners(fitBoxes.credenza, portrait ? "y" : "xy", corners);
    boxCorners(fitBoxes.lamp, portrait ? "y" : "xy", corners);
    boxCorners(fitBoxes.panel, portrait ? "y" : "xy", corners);
    boxCorners(fitBoxes.library, portrait ? "y" : "xy", corners);
    fitBoxes.speakers.forEach((b) => boxCorners(b, portrait ? "y" : "xy", corners));
    // crop bounds in NDC, shrunk 4% as parallax/rounding guard
    const nx0 = (vis.x / w) * 2 - 1, nx1 = ((vis.x + vis.w) / w) * 2 - 1;
    const nyT = 1 - (vis.y / h) * 2, nyB = 1 - ((vis.y + vis.h) / h) * 2;
    const gx = (nx1 - nx0) * 0.04, gy = (nyT - nyB) * 0.04;
    function fitsAt(d, fov) {
      camera.fov = fov;
      camera.position.set(fitCx, fitCy + 1.1, d);
      camera.lookAt(fitCx, fitCy, 0);
      camera.setViewOffset(VW, VH, VOX, VOY, w, h);
      camera.updateProjectionMatrix();
      camera.updateMatrixWorld();
      for (const c of corners) {
        _fv.set(c.x, c.y, c.z).project(camera);
        if (_fv.z > 1 || _fv.y < nyB + gy || _fv.y > nyT - gy) return false;
        if (c.axes === "xy" && (_fv.x < nx0 + gx || _fv.x > nx1 - gx)) return false;
      }
      return true;
    }
    function minDist(fov) {
      if (!fitsAt(42, fov)) return Infinity;
      let lo = 3.5, hi = 42;
      for (let i = 0; i < 22; i++) { const mid = (lo + hi) / 2; if (fitsAt(mid, fov)) hi = mid; else lo = mid; }
      return hi;
    }
    // prefer the stock 38° lens; widen only as far as needed to
    // keep the camera at or inside the fog line (fog starts at 16)
    let chosen = null;
    for (const fov of [38, 44, 50, 56]) {
      const d = minDist(fov);
      chosen = { fov, d };
      if (d <= 15.5) break;
    }
    camera.fov = chosen.fov;
    lastVO = { VW, VH, VOX, VOY, w, h };
    if (camMode === "room" && !camAnim) {
      camera.position.set(fitCx, fitCy + 1.1, chosen.d);
      camera.lookAt(fitCx, fitCy, 0);
      camera.setViewOffset(VW, VH, VOX, VOY, w, h);
    } else if (camMode !== "room" && !camAnim) {
      camera.clearViewOffset(); // undo the solver's scratch offset; panel/library frame unshifted
    }
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    camTarget.set(fitCx, fitCy, 0);
    lookTarget.set(fitCx, fitCy, 0);
    camBase.set(fitCx, fitCy + 1.1, chosen.d);
  }

  new ResizeObserver(frameCamera).observe(mount);
  window.addEventListener("resize", frameCamera);
  window.addEventListener("load", frameCamera);
  frameCamera();
  // the kit nav is injected by a deferred script and webfonts can
  // re-wrap the bar: re-measure once everything has settled
  setTimeout(frameCamera, 1500);

  let inView = true;
  new IntersectionObserver((es) => { inView = es[0].isIntersecting; }, { threshold: 0.02 }).observe(stage);

  const clock = new THREE.Clock();
  const _e = new THREE.Euler(), _q = new THREE.Quaternion();
  let elapsed = 0, vizTimer = 1;
  function loop() {
    requestAnimationFrame(loop);
    const dt = Math.min(0.05, clock.getDelta());
    elapsed += dt;
    stepTweens(dt);
    if (!inView) return;
    par.x += (parTarget.x - par.x) * (1 - Math.exp(-dt * 3));
    par.y += (parTarget.y - par.y) * (1 - Math.exp(-dt * 3));
    /* camera anchor: the room frame (frameCamera), the panel
       face-on view, or a tween between them */
    let anchorPos = camBase, anchorTg = lookTarget, parAmt = 1;
    if (camAnim) {
      camAnim.t += dt;
      const k = P.easeInOutCubic(Math.min(1, camAnim.t / camAnim.dur));
      anchorPos = _ap.lerpVectors(camAnim.fromPos, camAnim.toPos, k);
      anchorTg = _at.lerpVectors(camAnim.fromTg, camAnim.toTg, k);
      parAmt = camAnim.toMode === "panel" ? 1 - k : k;
      /* the room composition rides on a setViewOffset; the panel
         must be framed WITHOUT it, so the offset interpolates to
         identity on the way in and back to the room's on return */
      {
        const cw = mount.clientWidth, ch = mount.clientHeight;
        const A = camAnim.voFrom || { VW: cw, VH: ch, VOX: 0, VOY: 0, w: cw, h: ch };
        const B = camAnim.voTo || { VW: cw, VH: ch, VOX: 0, VOY: 0, w: cw, h: ch };
        camera.setViewOffset(
          A.VW + (B.VW - A.VW) * k, A.VH + (B.VH - A.VH) * k,
          A.VOX + (B.VOX - A.VOX) * k, A.VOY + (B.VOY - A.VOY) * k, cw, ch);
      }
      if (camAnim.t >= camAnim.dur) {
        camMode = camAnim.toMode; camAnim = null;
        if (camMode === "room") frameCamera();
        else camera.clearViewOffset(); // panel + library frame unshifted
      }
    } else if (camMode === "panel") { anchorPos = panelCamPos; anchorTg = panelCamTg; parAmt = 0.12; }
    else if (camMode === "library") { anchorPos = libCamPos; anchorTg = libCamTg; parAmt = 0.12; }
    camera.position.set(anchorPos.x + par.x * 0.55 * parAmt, anchorPos.y - par.y * 0.32 * parAmt, anchorPos.z);
    curTg.copy(anchorTg);
    camera.lookAt(anchorTg);
    if (hoverXY && !drag && !knobDrag) {
      const hit = pick(hoverXY.x, hoverXY.y);
      mount.style.cursor = hit ? (hit.object.userData.discIndex !== undefined ? "grab" : "pointer") : "default";
      if (hit && hit.object === panelMesh && hit.uv) {
        const b = panelHitAt(hit.uv);
        const id = b ? b.id : null;
        if (id !== panelHoverId) { panelHoverId = id; drawPanel(); }
      } else if (panelHoverId !== null) { panelHoverId = null; drawPanel(); }
      hoverXY = null;
    }
    if (drag && drag.moved) {
      const d = drag.disc;
      d.root.position.lerp(drag.target, 1 - Math.exp(-dt * 11));
      const tiltZ = THREE.MathUtils.clamp((drag.target.x - d.root.position.x) * -0.35, -0.4, 0.4);
      _e.set(1.12, 0, tiltZ);
      _q.setFromEuler(_e);
      d.root.quaternion.slerp(_q, 1 - Math.exp(-dt * 7));
      mount.style.cursor = "grabbing";
    }
    vizTimer += dt;
    if (vizTimer >= 1 / 30) { drawViz(vizTimer, elapsed); vizTimer = 0; }
    /* CD-R3: speaker cones pump with the music — fast attack,
       slower release, like a real driver's suspension. The
       drive values come only from the live analyser path in
       drawViz; at rest every target is 0 and the cones settle
       exactly on their baffles. */
    if (coneTestHold > 0) coneTestHold -= dt;
    for (const [cur, tgt] of [["sub", "tSub"], ["woofer", "tWoofer"], ["mid", "tMid"]]) {
      const c = bandDrive[cur], t = bandDrive[tgt];
      bandDrive[cur] = c + (t - c) * (1 - Math.exp(-dt * (t > c ? 20 : 6.5)));
    }
    for (const d of drivers) {
      const e = d.kind === "sub" ? bandDrive.sub : d.kind === "woofer" ? bandDrive.woofer : bandDrive.mid;
      d.cone.position.z = d.baseZ + e * d.exc;
    }
    const pos = dustGeo.attributes.position;
    for (let i = 0; i < DUST; i++) {
      const b = dustBase[i];
      pos.array[i * 3] = b[0] + Math.sin(elapsed * 0.12 + b[3]) * 0.15;
      pos.array[i * 3 + 1] = b[1] + Math.sin(elapsed * 0.07 + b[3] * 1.7) * 0.12;
      pos.array[i * 3 + 2] = b[2] + Math.cos(elapsed * 0.09 + b[3]) * 0.1;
    }
    pos.needsUpdate = true;
    renderer.render(scene, camera);
  }
  loop();

  /* framing + panel test hook (cd-framing-harness.js): live
     camera, the furniture fit boxes, the current unoccluded
     rect, a projector that maps box corners to canvas pixels,
     and the in-scene panel's state + a UV click that runs the
     exact handler a raycast hit runs. */
  window.__cdr3dTest = {
    camera, scene, fitBoxes,
    visibleRect: () => ({ ...lastVis }),
    frameCamera,
    /* CD-R3: plain copies of every fit box for geometry
       assertions (panel clearance, speaker/sub placement) */
    boxes: () => {
      const plain = (b) => ({ min: { x: b.min.x, y: b.min.y, z: b.min.z }, max: { x: b.max.x, y: b.max.y, z: b.max.z } });
      const o = {};
      for (const [k, b] of Object.entries(fitBoxes)) o[k] = Array.isArray(b) ? b.map(plain) : plain(b);
      return o;
    },
    /* CD-R3: cone-drive proof — drive() holds band targets
       against drawViz for a couple of seconds so the harness
       can watch the cones travel; state() reads real positions */
    cones: {
      drive: (s, w2, m) => { bandDrive.tSub = s; bandDrive.tWoofer = w2; bandDrive.tMid = m; coneTestHold = 2.5; },
      state: () => drivers.map((d) => ({ kind: d.kind, z: d.cone.position.z })),
      band: () => ({ sub: bandDrive.sub, woofer: bandDrive.woofer, mid: bandDrive.mid })
    },
    library: {
      mode: () => camMode,
      open: () => focusLibrary(),
      close: () => unfocusPanel(),
      count: () => coverMeshes.length,
      covers: () => coverMeshes.map((m) => m.userData.albumIndex),
      clickCover: (idx) => runCoverAction(idx),
      loadedIndex: () => (loadedDisc ? loadedDisc.index : -1)
    },
    panel: {
      page: () => panelPage,
      mode: () => camMode,
      animating: () => !!camAnim,
      textureVersion: () => panelVersion,
      albumIndex: () => panelAlbumIndex(),
      snapshot: () => player.snapshot(),
      loadedIndex: () => (loadedDisc ? loadedDisc.index : -1),
      clickUV: (u, v) => handlePanelHit(new THREE.Vector2(u, v)),
      focus: () => focusPanel(),
      unfocus: () => unfocusPanel(),
      buttonCenterUV: (id) => {
        const b = panelHits.find((h) => h.id === id);
        if (!b) return null;
        return { u: (b.x + b.w / 2) / PANEL_W, v: 1 - (b.y + b.h / 2) / PANEL_H };
      },
      hitIds: () => panelHits.map((h) => h.id)
    },
    projectBox: (box) => {
      const w = mount.clientWidth, h = mount.clientHeight, pts = [];
      const { min, max } = box;
      for (const x of [min.x, max.x]) for (const y of [min.y, max.y]) for (const z of [min.z, max.z]) {
        _fv.set(x, y, z).project(camera);
        pts.push({ px: ((_fv.x + 1) / 2) * w, py: ((1 - _fv.y) / 2) * h, nz: _fv.z });
      }
      return pts;
    },
    boxCenterPx: (box) => {
      const w = mount.clientWidth, h = mount.clientHeight;
      _fv.copy(box.min).add(box.max).multiplyScalar(0.5).project(camera);
      return { px: ((_fv.x + 1) / 2) * w, py: ((1 - _fv.y) / 2) * h };
    }
  };

  /* cd-follows integration surface (2026-12-03): when a visitor
     returns to the room with a live mini-deck session saved, the
     room takes the session over through here — the room's own
     load paths (tray flight for a tower disc, the direct load
     otherwise), the shared element for the seek, the knob for
     the inherited volume. Nothing in the room calls this; it is
     purely the door assets/cd-follows.js knocks on. The core
     and the panel are untouched. */
  window.__cdrFollow = {
    snapshot: () => {
      const s = player.snapshot();
      return {
        status: s.status,
        albumIndex: s.album ? albums.indexOf(s.album) : -1,
        trackIndex: s.trackIndex,
        position: audio.currentTime || 0,
        volume
      };
    },
    takeover: async (st) => {
      if (!st || !albums[st.albumIndex]) return false;
      const idx = st.albumIndex;
      const ti = Math.min(Math.max(st.trackIndex | 0, 0), albums[idx].tracks.length - 1);
      if (typeof st.volume === "number") {
        volume = Math.min(1, Math.max(0, st.volume));
        audio.volume = volume;
        knobGroup.rotation.z = P.angleFromVolume(volume);
      }
      const cur = player.snapshot();
      if (cur.album !== albums[idx]) {
        const disc = discs[idx];
        if (disc && disc.state === "rack") insertFlow(disc, ti, false);
        else await loadAlbumDirect(idx, ti, false);
        /* the load can be slow (a tray flight is seconds of
           tween time, longer under load): wait generously for
           the core to land on the requested album + track. */
        for (let i = 0; i < 200; i++) {
          const s2 = player.snapshot();
          if (s2.album === albums[idx] && s2.trackIndex === ti) break;
          await wait(0.15);
        }
      } else if (cur.trackIndex !== ti) {
        player.insert(albums[idx], ti);
      }
      if (player.snapshot().album !== albums[idx]) return false;
      const pos = Math.max(0, st.position || 0);
      if (pos > 0) {
        const seekNow = () => { try { audio.currentTime = pos; } catch (e) {} };
        if (audio.readyState >= 1) seekNow();
        else {
          /* Wait for metadata before seeking — but never give
             the seek up: the listener stays armed past the wait,
             so a slow metadata load still lands the track at the
             saved position instead of starting it over from 0.
             It is NOT a once listener: a load can fire metadata
             for an intermediate src before the target track's
             own load lands (the seek would be consumed by the
             wrong load and the real one would start at 0), so
             it re-seeks on every metadata event until a seeked
             event confirms the position actually stuck. */
          const onMetaSeek = () => seekNow();
          const onSeeked = () => {
            if (Math.abs((audio.currentTime || 0) - pos) < 0.5) {
              audio.removeEventListener("loadedmetadata", onMetaSeek);
              audio.removeEventListener("seeked", onSeeked);
            }
          };
          audio.addEventListener("loadedmetadata", onMetaSeek);
          audio.addEventListener("seeked", onSeeked);
          for (let i = 0; i < 40 && audio.readyState < 1; i++) await wait(0.2);
          if (audio.readyState >= 1 && audio.currentTime < pos - 0.5) seekNow();
        }
      }
      if (st.playing) {
        player.play();
        /* Seek insurance: if the metadata wait timed out under
           load, the element can start from 0 — the moment it is
           actually playing, jump to the saved position if we are
           still behind it. A no-op when the seek already landed. */
        if (pos > 0) {
          audio.addEventListener("playing", () => {
            if (audio.currentTime < pos - 0.5) { try { audio.currentTime = pos; } catch (e) {} }
          }, { once: true });
        }
        /* Honesty sync: a play() with no gesture in this
           document yet can be refused, leaving the core saying
           PLAYING over a paused element. Land on PAUSED at the
           position instead — one panel press then resumes, and
           the panel never claims sound that is not playing. */
        await wait(0.4);
        if (audio.paused && player.snapshot().status === "PLAYING") player.pause();
      }
      return true;
    }
  };

  bootMark("ready");
  uiReady = true;
  applyShelf(false);
  renderUI(player.snapshot());
  if (veil) veil.classList.add("is-off");
  bootMark("running");
  if (veilText && !albums.length) veilText.textContent = "THE RACK IS EMPTY — ALBUMS GO HERE";
  return true;
}
