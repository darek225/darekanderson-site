/* Browser-path smoke test for fishtank v2: stubs DOM + WebGL + 2D canvas
   just enough to execute the real renderer (texture painters, geometry
   builders, frame assembly, draw calls, test hooks) headlessly.
   Run: node tank-smoke.js  (exit 0 = renderer executed clean) */
"use strict";
var gradient={addColorStop:function(){}};
var ctx2d=new Proxy({}, {
  get:function(t,k){
    if(k==="canvas") return null;
    return function(){
      if(k==="createLinearGradient"||k==="createRadialGradient") return gradient;
      return undefined;
    };
  },
  set:function(){ return true; }
});
var loc=0;
var glStub=new Proxy({}, {
  get:function(t,k){
    if(typeof k==="string" && /^[A-Z_]+$/.test(k)) return 1;
    return function(){
      if(k==="getAttribLocation") return loc++;
      if(k==="getUniformLocation") return {};
      if(k==="createTexture"||k==="createBuffer"||k==="createShader"||k==="createProgram") return {};
      return undefined;
    };
  },
  set:function(){ return true; }
});
var canvas={ width:960, height:430, style:{},
  getContext:function(type){ return type==="2d"? ctx2d : glStub; },
  getBoundingClientRect:function(){ return {width:960, height:430, left:0, top:0}; },
  addEventListener:function(){}
};
global.document={
  getElementById:function(){ return canvas; },
  createElement:function(){ return {width:0, height:0, getContext:function(){ return ctx2d; }}; },
  addEventListener:function(){}
};
var frames=0;
global.window={
  matchMedia:function(){ return {matches:false}; },
  addEventListener:function(){}
};
global.requestAnimationFrame=function(cb){
  if(frames++<8) setImmediate(function(){ cb(performance.now()); });
};
global.IntersectionObserver=function(cb){
  this.observe=function(){ cb([{isIntersecting:true}]); };
};

require("./assets/fishtank.js");

var T=global.window.__tankTest || global.__tankTest;
if(!T && typeof __tankTest!=="undefined") T=__tankTest;
/* fishtank assigns window.__tankTest on our window stub object */
T=global.window.__tankTest;
if(!T){ console.log("FAIL  __tankTest hook missing"); process.exit(1); }
setTimeout(function(){
  var st=T.state();
  console.log("fish:", T.fish(), "| states:", T.states().join(","));
  console.log("stats[0]:", JSON.stringify(T.stats()[0]));
  T.feed(0.5);
  var core=global.window.__tankCore;
  console.log("core fishRanges:", core && core.lastFrame.fishRanges.length,
              "| opaque verts:", core && core.lastFrame.pos.length/3,
              "| blend verts:", core && core.lastFrame.bpos.length/3);
  var s=T.sample();
  console.log("sample():", JSON.stringify(s));
  console.log("frames scheduled:", frames);
  if(T.fish()!==13) { console.log("FAIL fish count"); process.exit(1); }
  if(!core || core.lastFrame.pos.length<3000){ console.log("FAIL frame too small"); process.exit(1); }
  console.log("SMOKE PASS: renderer executed, frame assembled, hooks live");
}, 300);
