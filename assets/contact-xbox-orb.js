/* CONTACT // XBOX DASHBOARD reactor orb (xbox-fidelity lane, 2026-12-03;
   reactor fix, xbox-reactor lane, 2026-12-03). The dash's translucent
   green sphere, rebuilt as a fragment-shader orb, re-tuned against
   pixel samples of genuine dash captures (XBOX_REACTOR_REPORT.md):
   a broad yellow-green core plateau (half-max at ~0.66 of the disc)
   burning inside DARK translucent glass — the shell falls to near-void
   at the edge, there is no bright rim ring — with small cellular
   bubbles clustered near the shell, a soft halo hugging the disc, and
   one specular kiss. The disc renders at 0.86 of the canvas so the
   halo has room; the X and rings are sized to the disc, not the box.
   Ambient background only (aria-hidden, pointer-events none) — the
   page never depends on it. Fallbacks, in order: reduced motion gets
   one still frame; no WebGL leaves the CSS orb underneath untouched. */
(function () {
  "use strict";
  var canvas = document.getElementById("xb-orb-gl");
  var wrap = document.getElementById("xb-orb-wrap");
  var state = { mode: "css" };
  window.__xbOrb = state;
  if (!canvas || !wrap) return;

  var reduce = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  var gl = null;
  // premultipliedAlpha:false is load-bearing: with the default the
  // compositor treats the shader's straight RGB as premultiplied and
  // the translucent shell/halo render ~1/alpha too bright (the v1
  // orb's uniform lime wash and the first halo's hard ring were this).
  try {
    gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: false, antialias: true, powerPreference: "low-power" }) ||
         canvas.getContext("experimental-webgl", { alpha: true, premultipliedAlpha: false });
  } catch (e) { gl = null; }
  if (!gl) return; // CSS orb stays: mode "css"

  var VSH = "attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }";
  var FSH = [
    "precision highp float;",
    "uniform vec2 u_res;",
    "uniform float u_time;",
    "float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }",
    "vec2 hash2(vec2 p){ return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 43758.5453); }",
    "float voronoi(vec2 x, out float id){",
    "  vec2 n = floor(x); vec2 f = fract(x);",
    "  float f1 = 8.0; float f2 = 8.0; id = 0.0;",
    "  for(int j = -1; j <= 1; j++) for(int i = -1; i <= 1; i++){",
    "    vec2 g = vec2(float(i), float(j));",
    "    vec2 o = hash2(n + g);",
    "    vec2 r = g + o - f;",
    "    float d = dot(r, r);",
    "    if(d < f1){ f2 = f1; f1 = d; id = hash(n + g); } else if(d < f2){ f2 = d; }",
    "  }",
    "  return sqrt(f2) - sqrt(f1);",
    "}",
    "float noise(vec2 p){",
    "  vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);",
    "  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);",
    "}",
    "float fbm(vec2 p){ float v = 0.0; float a = 0.5; for(int k = 0; k < 4; k++){ v += a * noise(p); p *= 2.03; a *= 0.5; } return v; }",
    "void main(){",
    "  vec2 uv = (gl_FragCoord.xy * 2.0 - u_res) / min(u_res.x, u_res.y);",
    "  vec2 p = uv / 0.86;", // disc space: the sphere's edge is |p| = 1
    "  float r = length(p);",
    "  float pulse = 0.94 + 0.06 * sin(u_time * 0.45);",
    "  if(r > 1.24){ gl_FragColor = vec4(0.0); return; }",
    "  vec3 coreDir = normalize(vec3(-0.30, 0.32, 0.90));",
    "  if(r >= 1.0){", // halo: a soft lift hugging the disc, gone by ~1.15
    "    float h = exp(-(r - 1.0) * 10.0);",
    "    float facing = 0.72 + 0.5 * max(dot(p / r, coreDir.xy), 0.0);",
    "    float fade = smoothstep(1.0, 0.93, length(uv));", // never clip at the canvas edge
    "    vec3 haloCol = mix(vec3(0.13, 0.38, 0.04), vec3(0.45, 0.68, 0.14), h);",
    "    gl_FragColor = vec4(haloCol, h * 0.27 * facing * pulse * fade);",
    "    return;",
    "  }",
    "  float z = sqrt(max(0.0, 1.0 - r * r));",
    "  vec3 n = normalize(vec3(p, z));",
    "  vec3 v = vec3(0.0, 0.0, 1.0);",
    "  float t = u_time * 0.05;",
    "  float ca = cos(t * 0.7); float sa = sin(t * 0.7);",
    "  vec3 np = n; np.xy = mat2(ca, -sa, sa, ca) * np.xy;",
    "  float cid;",
    "  float edge = voronoi(np.xy * 6.0 + np.z * 2.2 + vec2(t * 0.45, -t * 0.3), cid);",
    "  float cells = smoothstep(0.0, 0.85, edge);",
    "  float cellMask = smoothstep(0.35, 0.9, r);", // bubbles live near the shell
    "  float cellglow = pow(1.0 - cells, 1.5) * (0.2 + 0.5 * cid) * cellMask;",
    "  float cloud = fbm(np.xy * 3.0 + vec2(u_time * 0.03, u_time * 0.017) + np.z * 1.5);",
    "  float facing = max(dot(n, coreDir), 0.0);",
    "  float core = pow(facing, 1.5);",
    "  float bound = smoothstep(0.68, 0.88, r + 0.12 * (1.0 - facing));",
    "  float coreAmt = clamp(core * 1.25 * pulse, 0.0, 1.0) * (1.0 - bound * 0.88);",
    "  vec3 deep = vec3(0.030, 0.145, 0.012);",
    "  vec3 shell = vec3(0.10, 0.32, 0.035);",
    "  vec3 rimc = vec3(0.631, 0.765, 0.059);",
    "  vec3 corec = vec3(0.976, 1.0, 0.427);",
    "  vec3 col = mix(deep, shell, cloud * 0.45 + cells * 0.15);",
    "  col *= 1.0 - 0.22 * (1.0 - cells) * cellMask;", // cell hearts a touch darker at the rim
    "  col += cellglow * vec3(0.18, 0.31, 0.05);",
    "  col = mix(col, corec * (0.90 + 0.18 * cloud), coreAmt);",
    "  float rim = smoothstep(0.78, 1.0, r);",
    "  col = mix(col, vec3(0.020, 0.10, 0.008), rim * 0.65);", // the edge goes dark, not bright
    "  float fres = pow(1.0 - max(dot(n, v), 0.0), 2.0);",
    "  col += rimc * fres * 0.10;", // a whisper of sheen, never a ring
    "  vec3 L = normalize(vec3(-0.4, 0.6, 0.8));",
    "  float spec = pow(max(dot(reflect(-L, n), v), 0.0), 60.0);",
    "  col += vec3(0.75, 1.0, 0.6) * spec * 0.35;",
    "  float alpha = clamp(0.42 + coreAmt * 0.58 + rim * 0.08, 0.0, 1.0);",
    "  float mask = smoothstep(1.0, 0.995, r);",
    "  gl_FragColor = vec4(col, alpha * mask);",
    "}"
  ].join("\n");

  function shader(type, src) {
    var s = gl.createShader(type);
    gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { gl.deleteShader(s); return null; }
    return s;
  }
  var vs = shader(gl.VERTEX_SHADER, VSH);
  var fs = shader(gl.FRAGMENT_SHADER, FSH);
  if (!vs || !fs) return;
  var prog = gl.createProgram();
  gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
  gl.useProgram(prog);
  var buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  var loc = gl.getAttribLocation(prog, "p");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  var uRes = gl.getUniformLocation(prog, "u_res");
  var uTime = gl.getUniformLocation(prog, "u_time");
  gl.uniform2f(uRes, canvas.width, canvas.height);
  gl.viewport(0, 0, canvas.width, canvas.height);

  function draw(seconds) {
    gl.uniform1f(uTime, seconds);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  wrap.classList.add("xb-gl-live");
  if (reduce) {
    draw(6.0); // one still frame; the churn never starts
    state.mode = "still";
    return;
  }
  state.mode = "gl";
  var start = performance.now();
  (function loop(now) {
    draw((now - start) / 1000);
    requestAnimationFrame(loop);
  })(start);
})();
