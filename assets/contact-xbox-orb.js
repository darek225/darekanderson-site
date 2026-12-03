/* CONTACT // XBOX DASHBOARD reactor orb (xbox-fidelity lane, 2026-12-03).
   The dash's translucent green sphere, rebuilt as a fragment-shader
   orb: a yellow-green core burning inside green glass, voronoi cells
   churning slowly in the volume, a fresnel rim and one specular kiss.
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
  try {
    gl = canvas.getContext("webgl", { alpha: true, antialias: true, powerPreference: "low-power" }) ||
         canvas.getContext("experimental-webgl", { alpha: true });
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
    "  float r2 = dot(uv, uv);",
    "  if(r2 > 1.06){ gl_FragColor = vec4(0.0); return; }",
    "  float z = sqrt(max(0.0, 1.0 - r2));",
    "  vec3 n = normalize(vec3(uv, z));",
    "  vec3 v = vec3(0.0, 0.0, 1.0);",
    "  float t = u_time * 0.05;",
    "  float ca = cos(t * 0.7); float sa = sin(t * 0.7);",
    "  vec3 np = n; np.xy = mat2(ca, -sa, sa, ca) * np.xy;",
    "  float cid;",
    "  float edge = voronoi(np.xy * 2.7 + np.z * 1.1 + vec2(t * 0.6, -t * 0.4), cid);",
    "  float cells = smoothstep(0.0, 0.85, edge);",
    "  float cellglow = pow(1.0 - cells, 1.5) * (0.2 + 0.5 * cid);",
    "  float cloud = fbm(np.xy * 3.0 + vec2(u_time * 0.03, u_time * 0.017) + np.z * 1.5);",
    "  vec3 coreDir = normalize(vec3(-0.28, 0.18, 0.75));",
    "  float core = pow(max(dot(n, coreDir), 0.0), 2.4);",
    "  float center = smoothstep(1.0, 0.0, r2);",
    "  vec3 deep = vec3(0.043, 0.20, 0.016);",
    "  vec3 shell = vec3(0.36, 0.647, 0.204);",
    "  vec3 rimc = vec3(0.631, 0.765, 0.059);",
    "  vec3 corec = vec3(0.976, 1.0, 0.427);",
    "  vec3 col = mix(deep, shell, cloud * 0.85 + cells * 0.2);",
    "  col += cellglow * vec3(0.25, 0.45, 0.08);",
    "  col = mix(col, corec, core * 0.85 * center + core * 0.25);",
    "  float fres = pow(1.0 - max(dot(n, v), 0.0), 2.0);",
    "  col += rimc * fres * 0.55;",
    "  vec3 L = normalize(vec3(-0.4, 0.6, 0.8));",
    "  float spec = pow(max(dot(reflect(-L, n), v), 0.0), 48.0);",
    "  col += vec3(0.75, 1.0, 0.6) * spec * 0.5;",
    "  float alpha = clamp(0.62 + fres * 0.38 + core * 0.3, 0.0, 1.0);",
    "  float mask = smoothstep(1.0, 0.985, sqrt(r2));",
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
