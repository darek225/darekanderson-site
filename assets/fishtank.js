/* Low-poly 3D fishtank, INTEGRATED into the page (Pass 3 defect pass).
   Real WebGL scene: perspective projection, depth-tested occlusion, depth
   fog (farther = bluer/fainter), camera parallax (pointer + gentle sway).
   Flat-shaded chunky geometry — the papier-mache craft look is deliberate:
   octahedron fish, cone plants, cuboid castle. No dependencies.
   The tank is a full-width band of the page (no window chrome); CSS
   feathers its edges into the surrounding band.
   Interaction: click/tap the water = drop food; fish converge and eat.
   Pauses off-screen; reduced motion = one static frame.
   Test hooks: window.__tankTest (behavior) + window.__tankCore (last
   frame's view-space vertex/color arrays + projection, for pixel checks). */
(function(){
"use strict";
var cv=document.getElementById("tank-canvas"); if(!cv) return;
var reduce=window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var log=[], eaten=0, pellets=[], FISH=[];
window.__tankTest={log:function(){return log.slice();},eaten:function(){return eaten;},
  feed:function(fx){dropFood(fx==null?.5:fx);},fish:function(){return FISH.length;},
  stats:function(){return fishStats;},
  sample:function(){return samplePixels();},
  state:function(){return {fish:FISH.map(function(f){return [f.x,f.y,f.z];}),
    pellets:pellets.map(function(p){return [p.x,p.y,p.z];})};}};

var gl=cv.getContext("webgl",{preserveDrawingBuffer:true})||cv.getContext("experimental-webgl",{preserveDrawingBuffer:true});
if(!gl){
  var c2=cv.getContext("2d");
  if(c2){ var W0=cv.width=960,H0=cv.height=430; var g0=c2.createLinearGradient(0,0,0,H0);
    g0.addColorStop(0,"#2e9bc6"); g0.addColorStop(1,"#0b5578"); c2.fillStyle=g0; c2.fillRect(0,0,W0,H0); }
  log.push("no-webgl");
  return;
}

/* ---------- GL boilerplate ---------- */
function sh(type,src){ var s=gl.createShader(type); gl.shaderSource(s,src); gl.compileShader(s); return s; }
var prog=gl.createProgram();
gl.attachShader(prog,sh(gl.VERTEX_SHADER,
  "attribute vec3 aPos; attribute vec4 aCol; varying vec4 vCol; uniform mat4 uProj;"+
  "void main(){ vCol=aCol; gl_Position=uProj*vec4(aPos,1.0); }"));
gl.attachShader(prog,sh(gl.FRAGMENT_SHADER,
  "precision mediump float; varying vec4 vCol; void main(){ gl_FragColor=vCol; }"));
gl.linkProgram(prog); gl.useProgram(prog);
var aPos=gl.getAttribLocation(prog,"aPos"), aCol=gl.getAttribLocation(prog,"aCol"),
    uProj=gl.getUniformLocation(prog,"uProj");
var bufPos=gl.createBuffer(), bufCol=gl.createBuffer();
gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL);

var W=0,H=0;
function size(){
  var r=cv.getBoundingClientRect();
  W=cv.width=Math.max(320,Math.floor((r.width||960)*.6));
  H=cv.height=Math.floor(W*430/960);
}
size(); window.addEventListener("resize",size);

/* ---------- math / color ---------- */
var FOG=[0.42,0.72,0.90], CAMZ=17;
function hexRgb(hex){ var n=parseInt(hex.slice(1),16); return [((n>>16)&255)/255,((n>>8)&255)/255,(n&255)/255]; }
function shade(rgb,n){
  var L=[-.4,.7,.6], f=.55+.45*Math.max(0,n[0]*L[0]+n[1]*L[1]+n[2]*L[2]);
  return [Math.min(1,rgb[0]*f+.06),Math.min(1,rgb[1]*f+.06),Math.min(1,rgb[2]*f+.06)];
}
function fogMix(rgb,depth){
  var f=Math.max(0,Math.min(1,(depth-15)/13)); f=f*f*(3-2*f);
  return [rgb[0]+(FOG[0]-rgb[0])*f, rgb[1]+(FOG[1]-rgb[1])*f, rgb[2]+(FOG[2]-rgb[2])*f, f];
}
function rotY(p,a){ var c=Math.cos(a),s=Math.sin(a); return [p[0]*c+p[2]*s,p[1],-p[0]*s+p[2]*c]; }
function rotX(p,a){ var c=Math.cos(a),s=Math.sin(a); return [p[0],p[1]*c-p[2]*s,p[1]*s+p[2]*c]; }

/* camera (parallax: pointer target, lerped; plus a slow autonomous sway) */
var camTX=0, camTY=0, camX=0, camY=0;
cv.addEventListener("pointermove",function(e){
  var r=cv.getBoundingClientRect();
  camTX=((e.clientX-r.left)/r.width-.5)*2; camTY=((e.clientY-r.top)/r.height-.5)*2;
});
cv.addEventListener("pointerleave",function(){ camTX=0; camTY=0; });

/* ---------- frame builder: world -> view space, per-vertex colors ---------- */
var POS=[], COL=[], BPOS=[], BCOL=[]; /* B* = blended pass (bubbles, rays) */
function xform(p){ /* world -> view: translate by camera, slight counter-rotation */
  var v=[p[0]-camX, p[1]-camY, p[2]-CAMZ];
  v=rotY(v,-camX*.012); v=rotX(v,camY*.010);
  return v;
}
function pushTri(arrP,arrC,vv,cc){ for(var i=0;i<3;i++){ arrP.push(vv[i][0],vv[i][1],vv[i][2]); arrC.push(cc[i][0],cc[i][1],cc[i][2],cc[i][3]); } }
function tri(a,b,c,hex,opts){
  opts=opts||{};
  var u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]], v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]];
  var n=[u[1]*v[2]-u[2]*v[1], u[2]*v[0]-u[0]*v[2], u[0]*v[1]-u[1]*v[0]];
  var len=Math.hypot(n[0],n[1],n[2])||1; n=[n[0]/len,n[1]/len,n[2]/len];
  var rgb=shade(hexRgb(hex),n);
  var vv=[xform(a),xform(b),xform(c)], cc=[];
  for(var i=0;i<3;i++){
    var col=opts.noFog?[rgb[0],rgb[1],rgb[2],0]:fogMix(rgb,-vv[i][2]);
    cc.push([col[0],col[1],col[2],1]);
  }
  pushTri(POS,COL,vv,cc);
}
function triV(a,b,c,cols,opts){ /* per-vertex colors (backdrop gradient) */
  opts=opts||{};
  var vv=[xform(a),xform(b),xform(c)], cc=[];
  for(var i=0;i<3;i++){
    var rgb=hexRgb(cols[i]);
    var col=opts.noFog?[rgb[0],rgb[1],rgb[2],0]:fogMix(rgb,-vv[i][2]);
    cc.push([col[0],col[1],col[2],1]);
  }
  pushTri(POS,COL,vv,cc);
}
function quad(a,b,c,d,hex,opts){ tri(a,b,c,hex,opts); tri(a,c,d,hex,opts); }
function box(x,y,z,w,h,d,hex){
  var x0=x-w/2,x1=x+w/2,y0=y-h/2,y1=y+h/2,z0=z-d/2,z1=z+d/2;
  quad([x0,y1,z1],[x1,y1,z1],[x1,y0,z1],[x0,y0,z1],hex);
  quad([x0,y1,z0],[x0,y1,z1],[x0,y0,z1],[x0,y0,z0],hex);
  quad([x1,y1,z1],[x1,y1,z0],[x1,y0,z0],[x1,y0,z1],hex);
  quad([x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1],hex);
  quad([x0,y0,z1],[x1,y0,z1],[x1,y0,z0],[x0,y0,z0],hex);
  quad([x0,y1,z0],[x0,y0,z0],[x1,y0,z0],[x1,y1,z0],hex);
}
function cone(x,y,z,r,h,hex,sway){
  var seg=6, apex=[x+sway,y+h,z], i, a0, a1;
  for(i=0;i<seg;i++){
    a0=i/seg*Math.PI*2; a1=(i+1)/seg*Math.PI*2;
    tri([x+Math.cos(a0)*r,y,z+Math.sin(a0)*r],[x+Math.cos(a1)*r,y,z+Math.sin(a1)*r],apex,hex);
  }
}
/* fish geometry (local: +x = head). Tail tris flagged for the wag. */
var FBODY=[[.9,0,0],[0,.34,0],[0,0,.2],[-.7,.1,0],[0,-.3,0],[0,0,-.2]];
var FTRIS=[[0,1,2],[0,2,4],[0,4,5],[0,5,1],[3,2,1],[3,4,2],[3,5,4],[3,1,5]];
var FTAIL=[[[-.7,.08,0],[-1.25,.5,0],[-1.15,0,0]],[[-.7,.08,0],[-1.15,0,0],[-1.25,-.45,0]]];
var FDORSAL=[[0,.3,0],[-.25,.62,0],[-.45,.28,0]];
var PALETTE=["#ff8c1a","#19b8a6","#ffd23e","#ff5d8f","#3e9bff","#e4572e","#7ee081","#b388ff"];
for(var i=0;i<8;i++){
  FISH.push({cx:(i%4-1.5)*4.2, cy:-2.4+(i%3)*2.1, cz:-4.5+(i%4)*2.3, sp:.25+((i*37)%10)*.03,
             ph:(i*1.7)%6.28, sc:.75+((i*53)%10)*.06, col:PALETTE[i%PALETTE.length],
             x:0,y:0,z:0,yaw:0});
}
var PLANTS=[[-8.6,-5.4,-3,1],[-5.5,-5.4,2.5,.8],[6.8,-5.4,-2,.9],[9,-5.4,3,.85],[2.5,-5.4,-4.5,.75],
            [-10.2,-5.4,3.4,1.7],[10.4,-5.4,3.6,1.9]]; /* last two: foreground framing */
var BUB=[]; for(var j=0;j<16;j++) BUB.push({x:-10+((j*29)%20),y:-5+((j*37)%10),z:-4+((j*13)%8),r:.14+((j*7)%10)*.02,s:.008+((j*11)%10)*.0012});
var t0=performance.now();
function dropFood(fx){
  var wx=(fx-.5)*17;
  for(var k=0;k<5;k++) pellets.push({x:wx+(((k*31)%16)-8)*.1, y:4.6, z:-2+((k*17)%40)/10, s:.5});
  log.push("feed@"+Math.round(fx*100));
}
cv.addEventListener("pointerdown",function(e){
  var r=cv.getBoundingClientRect(); dropFood((e.clientX-r.left)/r.width);
});

var fishStats=[];
function frame(now){
  var t=(now-t0)/1000;
  POS=[]; COL=[]; BPOS=[]; BCOL=[];
  camX+=(camTX*1.7+Math.sin(t*.13)*.5-camX)*.04;
  camY+=(camTY*-1.0+Math.cos(t*.11)*.3-camY)*.04;
  /* backdrop: vertical water gradient (per-vertex colors, no fog) */
  triV([-13,-6,-6.5],[13,-6,-6.5],[13,6.5,-6.5],["#0d4d6b","#0d4d6b","#3aa7cf"],{noFog:true});
  triV([-13,-6,-6.5],[13,6.5,-6.5],[-13,6.5,-6.5],["#0d4d6b","#3aa7cf","#3aa7cf"],{noFog:true});
  /* gravel floor */
  quad([-12,-5.4,5],[12,-5.4,5],[12,-5.4,-6.5],[-12,-5.4,-6.5],"#c2a878");
  /* castle (mid-depth) */
  box(6.4,-3.4,-3.5, 3.4,4,3, "#8d7d6b");
  box(4.9,-1.5,-3.5, .8,1.4,3.2, "#776855"); box(7.9,-1.5,-3.5, .8,1.4,3.2, "#776855");
  box(6.4,-4,-2.2, 1.1,2,.4, "#3a2f24");
  box(-6.8,-4.6,-4.5, 2.2,1.6,2, "#7d7268"); /* background rock, far = fogged */
  /* plants: stacked cones, foreground pair larger + nearer */
  PLANTS.forEach(function(pl,ix){
    for(var sgm=0;sgm<3;sgm++){
      var sway=Math.sin(t*1.3+ix*2+sgm)*0.22*(sgm+1)*.35;
      cone(pl[0], pl[1]+sgm*.8*pl[3], pl[2], (.5-sgm*.11)*pl[3], 1.15*pl[3], sgm%2?"#1e9e50":"#27b35f", sway);
    }
  });
  /* fish */
  fishStats=[];
  var fishRanges=[];
  FISH.forEach(function(f){
    var vStart=POS.length/3;
    var target=null, bd=1e9;
    pellets.forEach(function(p){ var d=Math.hypot(p.x-f.x,p.y-f.y); if(d<bd){bd=d;target=p;} });
    if(target && bd<.7){ target.dead=true; eaten++; log.push("eat"); }
    if(target){ f.x+=(target.x-f.x)*.03; f.y+=(target.y-f.y)*.03; f.yaw=Math.atan2(-(target.x-f.x),1)*.4; }
    else{
      var nx=f.cx+Math.sin(t*f.sp+f.ph)*5.2, ny=f.cy+Math.sin(t*.9+f.ph*2)*.5;
      f.yaw=Math.atan2(nx-f.x,3.2)*.55; f.x=nx; f.y=ny; f.z=f.cz+Math.sin(t*.5+f.ph)*0.7;
    }
    var wag=Math.sin(t*7+f.ph)*.5;
    function xf(p,tail){
      var q=[p[0]*f.sc,p[1]*f.sc,p[2]*f.sc];
      if(tail) q[2]+=Math.sin(wag)*(q[0]+.7)*.8;
      q=rotY(q,f.yaw);
      return [q[0]+f.x,q[1]+f.y,q[2]+f.z];
    }
    FTRIS.forEach(function(tr){ tri(xf(FBODY[tr[0]]),xf(FBODY[tr[1]]),xf(FBODY[tr[2]]),f.col); });
    FTAIL.forEach(function(tr){ tri(xf(tr[0],true),xf(tr[1],true),xf(tr[2],true),f.col); });
    tri(xf(FDORSAL[0]),xf(FDORSAL[1]),xf(FDORSAL[2]),f.col);
    /* per-fish depth stats (acceptance data: scale + fog at this depth) */
    var cen=xform([f.x,f.y,f.z]), dep=-cen[2];
    var top=xform([f.x,f.y+.62*f.sc,f.z]), bot=xform([f.x,f.y-.62*f.sc,f.z]);
    function py(v){ return (v[1]*(1/Math.tan(.37))/dep)*.5*H; }
    fishStats.push({depth:Math.round(dep*10)/10, screenH:Math.round(Math.abs(py(top)-py(bot))),
                    fog:Math.round(fogMix([0,0,0],dep)[3]*100)/100, col:f.col});
    fishRanges.push({start:vStart, end:POS.length/3, col:f.col});
  });
  /* pellets */
  pellets=pellets.filter(function(p){ if(p.dead) return false; p.y-=.012; return p.y>-5; });
  pellets.forEach(function(p){ box(p.x,p.y,p.z,.2,.2,.2,"#d8a03c"); });
  /* blended pass: light rays + bubbles (drawn after opaque, depth-write off) */
  function bquad(cx,cy,cz,hw,hh,rgb,a){
    var c=xform([cx,cy,cz]);
    var vv=[[c[0]-hw,c[1]-hh,c[2]],[c[0]+hw,c[1]-hh,c[2]],[c[0]+hw,c[1]+hh,c[2]],[c[0]-hw,c[1]+hh,c[2]]];
    var cc=[0,1,2,3].map(function(){ return [rgb[0],rgb[1],rgb[2],a]; });
    pushTri(BPOS,BCOL,[vv[0],vv[1],vv[2]], [cc[0],cc[1],cc[2]]);
    pushTri(BPOS,BCOL,[vv[0],vv[2],vv[3]], [cc[0],cc[2],cc[3]]);
  }
  bquad(-4,0,-6.2, 1.6,6.5, [1,1,1], .05); bquad(3.4,0,-6.2, 1.1,6.5, [1,1,1], .04);
  BUB.forEach(function(b){
    b.y+=b.s*16*.06; if(b.y>5.4){ b.y=-5.2; b.x=-10+Math.random()*20; }
    var bx=b.x+Math.sin(t*2+b.z)*.2;
    bquad(bx,b.y,b.z, b.r,b.r, [1,1,1], .16);
    bquad(bx-b.r*.35,b.y+b.r*.35,b.z, b.r*.3,b.r*.3, [1,1,1], .55);
  });
  /* upload + draw */
  var proj=new Float32Array(16), f=1/Math.tan(.37), asp=W/H, near=.5, far=60;
  proj[0]=f/asp; proj[5]=f; proj[10]=(far+near)/(near-far); proj[11]=-1; proj[14]=2*far*near/(near-far);
  gl.viewport(0,0,W,H);
  gl.clearColor(FOG[0],FOG[1],FOG[2],1); gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  gl.uniformMatrix4fv(uProj,false,proj);
  function draw(P,C){
    if(!P.length) return;
    gl.bindBuffer(gl.ARRAY_BUFFER,bufPos); gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(P),gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(aPos); gl.vertexAttribPointer(aPos,3,gl.FLOAT,false,0,0);
    gl.bindBuffer(gl.ARRAY_BUFFER,bufCol); gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(C),gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(aCol); gl.vertexAttribPointer(aCol,4,gl.FLOAT,false,0,0);
    gl.drawArrays(gl.TRIANGLES,0,P.length/3);
  }
  gl.depthMask(true); gl.disable(gl.BLEND); draw(POS,COL);
  gl.depthMask(false); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA); draw(BPOS,BCOL);
  gl.depthMask(true); gl.disable(gl.BLEND);
  window.__tankCore={lastFrame:{pos:POS.slice(),col:COL.slice(),bpos:BPOS.slice(),bcol:BCOL.slice(),fishRanges:fishRanges},
    palette:PALETTE.slice(), fog:FOG.slice(),
    project:function(v){ var d=-v[2]; return [(v[0]*f/asp/d)*.5+.5, (v[1]*f/d)*.5+.5, d]; }};
}
function samplePixels(){
  frame(performance.now());
  var px=new Uint8Array(W*H*4); gl.readPixels(0,0,W,H,gl.RGBA,gl.UNSIGNED_BYTE,px);
  var nonBg=0, orange=0, i, r,g,b;
  for(i=0;i<px.length;i+=16){ /* every 4th pixel */
    r=px[i]; g=px[i+1]; b=px[i+2];
    if(!(b>150&&g>90&&r<120)) nonBg++;
    if(r>165&&g>65&&g<195&&b<115) orange++;
  }
  return {w:W,h:H,nonBg:nonBg,orangeFish:orange};
}
var running=false, inView=false;
function loop(now){ if(!running) return; frame(now); requestAnimationFrame(loop); }
function start(){ if(running||reduce) return; running=true; requestAnimationFrame(loop); }
function stop(){ running=false; }
if(reduce){ size(); frame(1400); log.push("static-frame"); }
else{
  if("IntersectionObserver" in window){
    new IntersectionObserver(function(es){ es.forEach(function(e){ inView=e.isIntersecting; if(inView){ size(); start(); } else stop(); }); },{threshold:.12}).observe(cv);
  } else start();
  document.addEventListener("visibilitychange",function(){ if(document.hidden) stop(); else if(inView) start(); });
  log.push("swim");
}
})();
