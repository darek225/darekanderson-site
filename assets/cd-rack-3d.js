/* THE CD RACK IN 3D (cd-3d pass, 2026-12-02).
   The whole page is one Three.js scene: a dim listening-room corner,
   a crate of shiny discs on a credenza, and a big 80s/90s component
   CD player in the Kenwood/Fisher idiom (fictional badge: SOUNDWAVE
   KV-9000 — homage, no real trademarks). Discs are true 3D meshes
   you drag into the motorized tray. Playback reuses the exact same
   transport state machine as the 2D player (window.CDRackCore from
   assets/cd-rack.js, covered by scripts/test-cd-player.js).

   Boot contract (see cds.html): start() resolves true when the
   scene is running; any failure resolves false and the caller
   falls back to the 2D player. Reduced-motion / no-WebGL visitors
   never reach this module. */
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

/*PURE-BEGIN*/
const CD3D_PURE = {
  slotX: function (i, count, spacing, cx) { return cx + (i - (count - 1) / 2) * spacing; },
  easeInOutCubic: function (t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; },
  easeOutCubic: function (t) { return 1 - Math.pow(1 - t, 3); },
  inDropZone: function (ax, ay, bx, by, r) { const dx = ax - bx, dy = ay - by; return dx * dx + dy * dy < r * r; },
  angleFromVolume: function (v) { return -2.35 + Math.min(1, Math.max(0, v)) * 4.7; },
  volumeFromAngle: function (a) { return Math.min(1, Math.max(0, (a + 2.35) / 4.7)); },
  fmtTime: function (s) { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2); }
};
/*PURE-END*/

let startPromise = null;
export function start() {
  if (!startPromise) {
    startPromise = init().catch(function (err) {
      if (window.console) console.error("CD 3D failed, falling back:", err);
      const s = document.getElementById("cdr3d-stage");
      if (s) s.hidden = true;
      return false;
    });
  }
  return startPromise;
}

async function init() {
  const $ = (id) => document.getElementById(id);
  const stage = $("cdr3d-stage"), mount = $("cdr3d-mount"), veil = $("cdr3d-veil");
  const veilText = $("cdr3d-veil-text");
  const core = window.CDRackCore && window.CDRackCore.createPlayerCore;
  if (!stage || !mount || !core) return false;
  stage.hidden = false;

  /* ---------------- data ---------------- */
  let albums = [];
  try {
    const r = await fetch("assets/cds-data.json", { cache: "no-cache" });
    const data = r.ok ? await r.json() : { albums: [] };
    albums = (data && data.albums) || [];
  } catch (e) { albums = []; }

  /* ---------------- constants ---------------- */
  const CONSOLE_TOP = 2.2;
  const PLAYER_POS = new THREE.Vector3(0.55, CONSOLE_TOP, -0.3);
  const CRATE_POS = new THREE.Vector3(-3.55, CONSOLE_TOP, 0.05);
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

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0d0a07);
  scene.fog = new THREE.Fog(0x0d0a07, 16, 30);

  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 60);
  const camTarget = new THREE.Vector3(0, 3.2, 0);
  const camBase = new THREE.Vector3(0, 4.3, 9.6);

  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  /* ---------------- lights ---------------- */
  scene.add(new THREE.HemisphereLight(0x39496b, 0x1c130a, 0.68));
  const fill = new THREE.DirectionalLight(0xbdd0ff, 0.85);
  fill.position.set(-6, 9, 8);
  scene.add(fill);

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
  const brushedTex = canvasTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = "#c7cbd1"; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 2600; i++) {
      const y = Math.random() * h;
      ctx.fillStyle = Math.random() < 0.5 ? "rgba(255,255,255,0.05)" : "rgba(20,24,30,0.05)";
      ctx.fillRect(0, y, w, 1);
    }
  });
  brushedTex.wrapS = brushedTex.wrapT = THREE.RepeatWrapping;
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
  const faceMat = new THREE.MeshStandardMaterial({ map: brushedTex, bumpMap: brushedTex, bumpScale: 0.6, metalness: 0.85, roughness: 0.38, envMapIntensity: 0.8 });
  const chassisMat = new THREE.MeshStandardMaterial({ color: 0x24262a, metalness: 0.65, roughness: 0.52, envMapIntensity: 0.5 });
  const darkMetal = new THREE.MeshStandardMaterial({ color: 0x35373c, metalness: 0.8, roughness: 0.42, envMapIntensity: 0.6 });
  const blackPlastic = new THREE.MeshStandardMaterial({ color: 0x141518, metalness: 0.25, roughness: 0.62, envMapIntensity: 0.3 });
  const buttonMat = new THREE.MeshStandardMaterial({ map: brushedTex, metalness: 0.9, roughness: 0.3, envMapIntensity: 0.8 });
  const woodMat = new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.72, metalness: 0.05, envMapIntensity: 0.25 });
  const crateWoodMat = new THREE.MeshStandardMaterial({ color: 0x8a6a42, roughness: 0.85, metalness: 0.02, envMapIntensity: 0.2 });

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

  // dust motes drifting in the lamplight
  const DUST = 130;
  const dustPos = new Float32Array(DUST * 3);
  const dustBase = [];
  for (let i = 0; i < DUST; i++) {
    const bx = 1.2 + Math.random() * 3.6, by = CONSOLE_TOP + 0.3 + Math.random() * 2.4, bz = -1.4 + Math.random() * 2.6;
    dustBase.push([bx, by, bz, Math.random() * Math.PI * 2]);
    dustPos.set([bx, by, bz], i * 3);
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
  const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({ color: 0xffdf9e, size: 0.022, transparent: true, opacity: 0.5, depthWrite: false }));
  scene.add(dust);

  /* ================= THE PLAYER (SOUNDWAVE KV-9000) ================= */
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
    new THREE.MeshPhysicalMaterial({ color: 0x11151a, transparent: true, opacity: 0.42, roughness: 0.06, metalness: 0, clearcoat: 1, envMapIntensity: 1.4 }));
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
      ctx.fillStyle = "#1d1f24"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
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
  const knobMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.155, 0.155, 0.10, 36), darkMetal);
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
  const winDiscGeo = new THREE.CylinderGeometry(0.57, 0.57, 0.04, 72);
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

  const discs = albums.map((album, i) => makeDisc(album, i));

  // the disc you see spinning behind the smoked window
  const windowDisc = makeDisc({ artist: "", album: "", year: "", artwork: null }, -1, winDiscGeo);
  windowDisc.root.position.set(0.75, 0.68, 1.40);
  windowDisc.root.rotation.x = Math.PI / 2;
  windowDisc.root.visible = false;
  playerGroup.add(windowDisc.root);

  /* ---- crate of discs ---- */
  const crate = new THREE.Group();
  crate.position.copy(CRATE_POS);
  scene.add(crate);
  box(2.35, 0.07, 1.35, crateWoodMat, 0, 0.035, 0, crate);
  box(2.35, 0.85, 0.06, crateWoodMat, 0, 0.46, -0.645, crate);
  box(0.06, 0.5, 1.35, crateWoodMat, -1.145, 0.28, 0, crate);
  box(0.06, 0.5, 1.35, crateWoodMat, 1.145, 0.28, 0, crate);
  box(2.35, 0.22, 0.05, crateWoodMat, 0, 0.14, 0.65, crate);
  box(2.35, 0.05, 0.05, crateWoodMat, 0, 0.86, -0.645, crate);

  const leanBase = THREE.MathUtils.degToRad(76);
  discs.forEach((d, i) => {
    const x = P.slotX(i, discs.length, 0.315, CRATE_POS.x);
    d.slotPos = new THREE.Vector3(x, CONSOLE_TOP + 0.60, -0.03);
    const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(
      leanBase + (i % 3 - 1) * 0.012, (i % 2 ? 1 : -1) * 0.03, (i % 3 - 1) * 0.028));
    d.slotQuat = q;
    d.root.position.copy(d.slotPos);
    d.root.quaternion.copy(q);
    scene.add(d.root);
    clickables.push(d.mesh);
  });

  /* ---- jewel cases leaning by the lamp ---- */
  const jewelCols = ["#28418c", "#7a1f1f", "#1f5c46"];
  jewelCols.forEach((col, i) => {
    const t = canvasTex(128, 128, (ctx, w, h) => {
      ctx.fillStyle = col; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "rgba(255,255,255,0.85)";
      ctx.fillRect(12, 14, w - 24, 10);
      ctx.fillStyle = "rgba(255,255,255,0.5)";
      for (let r = 0; r < 6; r++) ctx.fillRect(12, 44 + r * 11, w - 24 - Math.random() * 30, 4);
    });
    const m = new THREE.Mesh(new THREE.BoxGeometry(1.24, 1.24, 0.11),
      new THREE.MeshStandardMaterial({ map: t, roughness: 0.35, metalness: 0.1, envMapIntensity: 0.5 }));
    m.position.set(3.45 + i * 0.16, CONSOLE_TOP + 0.60, 0.95 - i * 0.05);
    m.rotation.set(-0.13, -0.35 + i * 0.05, 0);
    m.castShadow = true; m.receiveShadow = true;
    scene.add(m);
  });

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

  function renderUI(snap) {
    dispState.album = snap.album;
    dispState.track = snap.track;
    dispState.trackIndex = snap.trackIndex;
    dispState.status = snap.status;
    dispState.elapsed = audio.currentTime || 0;
    dispState.duration = (audio.duration && isFinite(audio.duration)) ? audio.duration : 30;
    drawDisplay();
    const np = $("cdr3d-nowplaying"), npText = $("cdr3d-np-text");
    if (snap.album && snap.status !== "EMPTY") {
      np.hidden = false;
      npText.textContent = (snap.status === "PLAYING" ? "▶ " : "❚❚ ") + snap.album.artist + " — " + (snap.track ? snap.track.title : snap.album.album);
    } else np.hidden = true;
    markPlayingTrack();
    refreshBar();
  }
  audio.addEventListener("timeupdate", () => {
    dispState.elapsed = audio.currentTime || 0;
    dispState.duration = (audio.duration && isFinite(audio.duration)) ? audio.duration : 30;
    if (dispState.album) drawDisplay();
  });
  audio.addEventListener("ended", () => player.trackEnded());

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
    windowDisc.labelMat.map = disc.labelTex;
    windowDisc.labelMat.needsUpdate = true;
    windowDisc.root.visible = true;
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
    windowDisc.root.visible = false;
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
      .then(() => { opBusy = false; });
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
  ["play", "prev", "next", "stop", "open", "eject"].forEach((a) => {
    const b = $("cdr3-btn-" + a);
    if (b) b.addEventListener("click", () => doAction(a));
  });

  /* ================= side panel + album bar ================= */
  const sideImg = $("cdr3d-side-img"), sideAlbum = $("cdr3d-side-album"),
        sideMeta = $("cdr3d-side-meta"), sideNote = $("cdr3d-side-note"), sideTracks = $("cdr3d-tracks");
  const barBtns = $("cdr3d-album-btns");
  albums.forEach((album, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "cdr3d-album-btn" + (album.featured ? " is-featured" : "");
    b.dataset.idx = i;
    b.setAttribute("aria-pressed", "false");
    b.setAttribute("aria-label", "Load " + album.album + " by " + album.artist + " (" + album.year + ") into the CD player");
    const nm = document.createElement("span");
    nm.textContent = album.album;
    const ar = document.createElement("span");
    ar.className = "cdr3d-album-btn-artist";
    ar.textContent = album.artist;
    b.append(nm, ar);
    if (album.featured) {
      const tag = document.createElement("span");
      tag.className = "cdr3d-album-btn-tag";
      tag.textContent = album.badge || "FEATURED";
      b.appendChild(tag);
    }
    b.addEventListener("click", () => {
      const d = discs[i];
      if (d === loadedDisc) ejectFlow();
      else insertFlow(d, 0, false);
    });
    barBtns.appendChild(b);
  });
  function refreshBar() {
    Array.prototype.forEach.call(barBtns.children, (el) => {
      const i = Number(el.dataset.idx);
      el.setAttribute("aria-pressed", discs[i] === loadedDisc || i === selected ? "true" : "false");
    });
  }

  /* Genre filter + sort (assets/cd-filter.js broadcasts cdr:filter).
     Genre shelves the room: non-matching discs leave the crate and their
     bar buttons hide; the loaded disc and any disc mid-flight stay put.
     Sort reorders the bar buttons (featured stays pinned first). */
  window.addEventListener("cdr:filter", (e) => {
    const { genre, sort } = e.detail || { genre: "All", sort: "rack" };
    discs.forEach((d) => {
      const match = genre === "All" || (d.album.genre || "Other") === genre;
      if (d.state === "rack") d.root.visible = match;
    });
    const ordered = window.__cdrOrderAlbums ? window.__cdrOrderAlbums(albums, sort) : null;
    Array.prototype.forEach.call(barBtns.children, (el) => {
      const album = albums[Number(el.dataset.idx)];
      const match = genre === "All" || (album.genre || "Other") === genre;
      el.style.display = match ? "" : "none";
    });
    if (ordered) {
      const byIdx = {};
      Array.prototype.forEach.call(barBtns.children, (el) => { byIdx[el.dataset.idx] = el; });
      ordered.forEach((entry) => { const el = byIdx[entry.index]; if (el) barBtns.appendChild(el); });
    }
  });
  function markPlayingTrack() {
    const snap = player.snapshot();
    Array.prototype.forEach.call(sideTracks.children, (li, ti) => {
      const isLoadedAlbum = !!(snap.album && selected >= 0 && albums[selected] === snap.album);
      li.classList.toggle("is-playing", !!(isLoadedAlbum && ti === snap.trackIndex && (snap.status === "PLAYING" || snap.status === "PAUSED")));
      li.classList.toggle("is-loaded", !!(isLoadedAlbum && ti === snap.trackIndex));
    });
  }
  function selectAlbum(i) {
    selected = i;
    const album = albums[i];
    if (!album) return;
    sideImg.src = album.artwork || "";
    sideImg.alt = "Album art for " + album.album + " by " + album.artist;
    sideAlbum.textContent = album.album;
    sideMeta.textContent = album.artist + " · " + album.year + (album.genre ? " · " + album.genre : "") +
      " · " + album.tracks.length + (album.tracks.length === 1 ? " track" : " tracks");
    if (album.note) { sideNote.textContent = album.note; sideNote.hidden = false; }
    else sideNote.hidden = true;
    const sideSpotify = $("cdr3d-side-spotify");
    if (sideSpotify) {
      if (album.spotifyUrl) { sideSpotify.href = album.spotifyUrl; sideSpotify.hidden = false; }
      else sideSpotify.hidden = true;
    }
    sideTracks.innerHTML = "";
    album.tracks.forEach((t, ti) => {
      const li = document.createElement("li");
      li.textContent = t.title;
      const d = document.createElement("span");
      d.className = "cdr-track-dur";
      d.textContent = P.fmtTime(t.ms / 1000);
      li.appendChild(d);
      li.addEventListener("click", () => {
        if (loadedDisc && loadedDisc.index === i) { player.insert(album, ti); player.play(); }
        else insertFlow(discs[i], ti, true);
      });
      sideTracks.appendChild(li);
    });
    markPlayingTrack();
    refreshBar();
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
      const ang = THREE.MathUtils.clamp(knobDrag.angle + (knobDrag.y - e.clientY) * 0.012, -2.35, 2.35);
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
      if (obj.userData.action && obj.userData.action !== "knob") doAction(obj.userData.action, obj);
    }
    downInfo = null;
  }
  mount.addEventListener("pointerup", endPointer);
  mount.addEventListener("pointercancel", endPointer);
  mount.addEventListener("wheel", (e) => {
    const hit = pick(e.clientX, e.clientY);
    if (hit && hit.object.userData.action === "knob") {
      e.preventDefault();
      const ang = THREE.MathUtils.clamp(knobGroup.rotation.z + (e.deltaY < 0 ? 0.18 : -0.18), -2.35, 2.35);
      knobGroup.rotation.z = ang;
      volume = P.volumeFromAngle(ang);
      audio.volume = volume;
    }
  }, { passive: false });
  mount.addEventListener("keydown", (e) => {
    if (!discs.length) return;
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      kbIndex = (kbIndex + (e.key === "ArrowRight" ? 1 : discs.length - 1)) % discs.length;
      discs.forEach((d, i) => d.labelMat.emissive.setHex(i === kbIndex ? 0x2a1e05 : 0x000000));
      selectAlbum(kbIndex);
      e.preventDefault();
    } else if ((e.key === "Enter" || e.key === " ") && discs[kbIndex]) {
      const d = discs[kbIndex];
      if (d === loadedDisc) ejectFlow();
      else insertFlow(d, 0, false);
      e.preventDefault();
    }
  });

  /* ================= camera framing + main loop ================= */
  function frameCamera() {
    const w = mount.clientWidth, h = mount.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const tV = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const tH = tV * camera.aspect;
    // portrait canvases crop the room sides cinematically (player stays
    // whole) instead of shrinking the whole scene to fit the width;
    // desktop fits the full room width, crate edge to lamp
    const hw = camera.aspect < 1.15 ? Math.max(2.6, 4.95 * camera.aspect / 1.15) : 4.95;
    const dist = Math.min(15.5, Math.max(hw / tH, 2.5 / tV));
    camBase.set(0, camTarget.y + 1.1, dist);
    camera.updateProjectionMatrix();
  }
  new ResizeObserver(frameCamera).observe(mount);
  frameCamera();

  let inView = true;
  new IntersectionObserver((es) => { inView = es[0].isIntersecting; }, { threshold: 0.02 }).observe(stage);

  const clock = new THREE.Clock();
  const _e = new THREE.Euler(), _q = new THREE.Quaternion();
  let elapsed = 0;
  function loop() {
    requestAnimationFrame(loop);
    const dt = Math.min(0.05, clock.getDelta());
    elapsed += dt;
    stepTweens(dt);
    if (!inView) return;
    par.x += (parTarget.x - par.x) * (1 - Math.exp(-dt * 3));
    par.y += (parTarget.y - par.y) * (1 - Math.exp(-dt * 3));
    camera.position.set(camBase.x + par.x * 0.55, camBase.y - par.y * 0.32, camBase.z);
    camera.lookAt(camTarget);
    if (hoverXY && !drag && !knobDrag) {
      const hit = pick(hoverXY.x, hoverXY.y);
      mount.style.cursor = hit ? (hit.object.userData.discIndex !== undefined ? "grab" : "pointer") : "default";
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
    const targetSpin = (!dispState.standby && dispState.status === "PLAYING") ? 6.5 : 0;
    windowDisc.spinSpeed += (targetSpin - windowDisc.spinSpeed) * (1 - Math.exp(-dt * 1.8));
    if (windowDisc.root.visible && windowDisc.spinSpeed > 0.01) {
      windowDisc.spinner.rotation.y -= windowDisc.spinSpeed * dt;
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

  renderUI(player.snapshot());
  if (veil) veil.classList.add("is-off");
  if (veilText && !albums.length) veilText.textContent = "THE CRATE IS EMPTY — ALBUMS GO HERE";
  return true;
}
