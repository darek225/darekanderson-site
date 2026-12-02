/* Early-2000s low-poly 3D fishtank (Pass 3). Tiny software 3D renderer on a
   2D canvas: flat-shaded triangle fish, cuboid castle, cone plants, rising
   bubbles. Rendered at half resolution and upscaled (pixelated) for the
   retro screensaver feel. No dependencies.
   Interaction: click/tap the water = drop food; fish converge and eat.
   Pauses off-screen; reduced motion = one static frame. */
(function(){
"use strict";
var cv=document.getElementById("tank-canvas"); if(!cv) return;
var ctx=cv.getContext("2d");
var reduce=window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var log=[], eaten=0, pellets=[], ripples=[];
window.__tankTest={log:function(){return log.slice();},eaten:function(){return eaten;},feed:function(fx){dropFood(fx==null?.5:fx);},fish:function(){return FISH.length;}};
var W=0,H=0;
function size(){ var r=cv.getBoundingClientRect(); W=cv.width=Math.max(320,Math.floor(r.width*.5)); H=cv.height=Math.floor(W*.52); }
size(); window.addEventListener("resize",size);
/* --- tiny 3D --- */
var CAM=17, F=340;
function proj(p){ var s=F/(CAM-p[2]); return [W/2+p[0]*s, H/2-p[1]*s, s]; }
function rotY(p,a){ var c=Math.cos(a),s=Math.sin(a); return [p[0]*c+p[2]*s, p[1], -p[0]*s+p[2]*c]; }
function shade(hex, n, l){
  var f=.55+.45*Math.max(0,(n[0]*l[0]+n[1]*l[1]+n[2]*l[2]));
  var num=parseInt(hex.slice(1),16), r=(num>>16)&255, g=(num>>8)&255, b=num&255;
  return "rgb("+Math.min(255,r*f|0)+","+Math.min(255,g*f|0)+","+Math.min(255,b*f|0)+")";
}
var LIGHT=[-.4,.7,.6], tris=[];
function tri(a,b,c,color){
  var u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]], v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]];
  var n=[u[1]*v[2]-u[2]*v[1], u[2]*v[0]-u[0]*v[2], u[0]*v[1]-u[1]*v[0]];
  var len=Math.hypot(n[0],n[1],n[2])||1; n=[n[0]/len,n[1]/len,n[2]/len];
  if(n[2]<-.05) return; /* backface-ish cull for chunk */
  tris.push({p:[proj(a),proj(b),proj(c)], d:(a[2]+b[2]+c[2])/3, c:shade(color,n,LIGHT)});
}
function quad(a,b,c,d,color){ tri(a,b,c,color); tri(a,c,d,color); }
function box(x,y,z,w,h,d,color){
  var x0=x-w/2,x1=x+w/2,y0=y-h/2,y1=y+h/2,z0=z-d/2,z1=z+d/2;
  quad([x0,y1,z1],[x1,y1,z1],[x1,y0,z1],[x0,y0,z1],color);           /* front */
  quad([x0,y1,z0],[x0,y1,z1],[x0,y0,z1],[x0,y0,z0],color);           /* left */
  quad([x1,y1,z1],[x1,y1,z0],[x1,y0,z0],[x1,y0,z1],color);           /* right */
  quad([x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1],color);           /* top */
}
/* fish geometry (local: +x = head), tail wag rotates tail verts */
function fishGeo(tailA){
  var body=[[.9,0,0],[0,.34,.0],[0,0,.2],[-.7,.1,0],[0,-.3,0],[0,0,-.2]];
  var T=[[0,1,2],[0,2,4],[0,4,5],[0,5,1],[3,2,1],[3,4,2],[3,5,4],[3,1,5]];
  var out=T.map(function(t){return t.map(function(i){return body[i].slice();});});
  var wag=function(p){ var a=tailA, c=Math.cos(a), s=Math.sin(a); return [p[0], p[1]*1, p[2]*c - (p[0]+.7)*s*.0 + Math.sin(a)*0 ]; };
  var tail=[[-.7,.08,0],[-1.25,.5,0],[-1.15,0,0],[-1.25,-.45,0]];
  var tw=tail.map(function(p){ var dx=p[0]+.7; return [p[0], p[1], Math.sin(tailA)*dx*.8]; });
  out.push([tw[0],tw[1],tw[2]],[tw[0],tw[2],tw[3]]);
  out.push([[0,.3,0],[-.25,.62,0],[-.45,.28,0]]); /* dorsal fin */
  return out;
}
var PALETTE=["#ff8c1a","#19b8a6","#ffd23e","#ff5d8f","#3e9bff","#ff8c1a","#7ee081","#b388ff"];
var FISH=[];
for(var i=0;i<8;i++){
  FISH.push({cx:(i%4-1.5)*4.4, cy:-2.6+(i%3)*2.2, cz:-3+(i%4)*1.8, sp:.25+Math.random()*.3,
             ph:Math.random()*6.28, sc:.8+Math.random()*.5, col:PALETTE[i%PALETTE.length],
             x:0,y:0,z:0,yaw:0, tx:null,ty:null});
}
var PLANTS=[[-8.6,-4.6,-3],[-5.5,-4.6,2.5],[6.8,-4.6,-2],[9,-4.6,3],[2.5,-4.6,-4.5]];
var BUB=[]; for(var j=0;j<14;j++) BUB.push({x:-9+Math.random()*18,y:-5+Math.random()*10,z:-4+Math.random()*7,r:1.5+Math.random()*2.5,s:.008+Math.random()*.014});
var t0=performance.now();
function dropFood(fx){
  var wx=(fx-.5)*17;
  for(var k=0;k<5;k++) pellets.push({x:wx+(Math.random()*1.6-.8), y:4.6, z:-2+Math.random()*4, s:.5});
  ripples.push({x:fx*W, r:4, a:.8});
  log.push("feed@"+Math.round(fx*100));
}
cv.addEventListener("pointerdown",function(e){
  var r=cv.getBoundingClientRect(); dropFood((e.clientX-r.left)/r.width);
});
function frame(now){
  var t=(now-t0)/1000;
  tris.length=0;
  /* back wall + gravel */
  quad([-11,-5.4,-6],[11,-5.4,-6],[11,5.6,-6],[-11,5.6,-6],"#0d4d6b");
  quad([-11,-5.4,6],[11,-5.4,6],[11,-5.4,-6],[-11,-5.4,-6],"#c2a878");
  /* castle */
  box(6.4,-3.4,-3.5, 3.4,4,3, "#8d7d6b");
  box(4.9,-1.6,-3.5, .8,1.2,3.2, "#776855"); box(7.9,-1.6,-3.5, .8,1.2,3.2, "#776855");
  box(6.4,-3.9,-2.2, 1.1,2.2,.4, "#3a2f24"); /* door */
  /* plants: stacked triangles */
  PLANTS.forEach(function(pl,ix){
    for(var sgm=0;sgm<3;sgm++){
      var sway=Math.sin(t*1.3+ix*2+sgm)*0.22*(sgm+1)*.4, h=1.1+sgm*.35, yb=pl[1]+sgm*.85;
      tri([pl[0]-.34,yb,pl[2]],[pl[0]+.34,yb,pl[2]],[pl[0]+sway,yb+h,pl[2]], sgm%2?"#1e9e50":"#27b35f");
    }
  });
  /* fish */
  FISH.forEach(function(f){
    var target=null, bd=1e9;
    pellets.forEach(function(p){ var d=Math.hypot(p.x-f.x,p.y-f.y); if(d<bd){bd=d;target=p;} });
    if(target && bd<.7){ target.dead=true; eaten++; log.push("eat"); }
    if(target){ f.x+=(target.x-f.x)*.03; f.y+=(target.y-f.y)*.03; f.yaw=Math.atan2(-(target.x-f.x),1)*.4; }
    else{
      var nx=f.cx+Math.sin(t*f.sp+f.ph)*5.2, ny=f.cy+Math.sin(t*.9+f.ph*2)*.5;
      f.yaw=Math.atan2(nx-f.x, 3.2)*.55; f.x=nx; f.y=ny; f.z=f.cz+Math.sin(t*.5+f.ph)*0.7;
    }
    var geo=fishGeo(Math.sin(t*7+f.ph)*.5);
    geo.forEach(function(tr){
      var w=tr.map(function(p){ var q=[p[0]*f.sc,p[1]*f.sc,p[2]*f.sc]; q=rotY(q,f.yaw); return [q[0]+f.x,q[1]+f.y,q[2]+f.z]; });
      tri(w[0],w[1],w[2],f.col);
    });
  });
  pellets=pellets.filter(function(p){ if(p.dead) return false; p.y-= .012; return p.y>-5; });
  tris.sort(function(a,b){return a.d-b.d;});
  /* water gradient bg */
  var g=ctx.createLinearGradient(0,0,0,H); g.addColorStop(0,"#2e9bc6"); g.addColorStop(.7,"#11739e"); g.addColorStop(1,"#0b5578");
  ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
  tris.forEach(function(tr){
    ctx.beginPath(); ctx.moveTo(tr.p[0][0],tr.p[0][1]); ctx.lineTo(tr.p[1][0],tr.p[1][1]); ctx.lineTo(tr.p[2][0],tr.p[2][1]); ctx.closePath();
    ctx.fillStyle=tr.c; ctx.fill();
  });
  /* pellets + bubbles + ripples (2D overlay) */
  ctx.fillStyle="#d8a03c";
  pellets.forEach(function(p){ var pr=proj([p.x,p.y,p.z]); ctx.beginPath(); ctx.arc(pr[0],pr[1],2.2*pr[2]/10,0,6.29); ctx.fill(); });
  BUB.forEach(function(b){
    b.y+=b.s*16*.06; if(b.y>5.4){b.y=-5.2;b.x=-9+Math.random()*18;}
    var pr=proj([b.x+Math.sin(t*2+b.z)*.2,b.y,b.z]); var r=b.r*pr[2]/12;
    ctx.beginPath();ctx.arc(pr[0],pr[1],r,0,6.29);ctx.strokeStyle="rgba(255,255,255,.75)";ctx.stroke();
    ctx.beginPath();ctx.arc(pr[0]-r*.35,pr[1]-r*.35,r*.3,0,6.29);ctx.fillStyle="rgba(255,255,255,.8)";ctx.fill();
  });
  ripples=ripples.filter(function(r){ r.r+=2.4; r.a-=.03;
    ctx.beginPath();ctx.ellipse(r.x,10,r.r,r.r*.3,0,0,6.29);ctx.strokeStyle="rgba(255,255,255,"+Math.max(0,r.a)+")";ctx.stroke(); return r.a>0; });
  /* light rays */
  ctx.globalAlpha=.06; ctx.fillStyle="#fff";
  ctx.beginPath(); ctx.moveTo(W*.18,0); ctx.lineTo(W*.34,0); ctx.lineTo(W*.22,H); ctx.lineTo(W*.05,H); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(W*.6,0); ctx.lineTo(W*.72,0); ctx.lineTo(W*.66,H); ctx.lineTo(W*.5,H); ctx.closePath(); ctx.fill();
  ctx.globalAlpha=1;
}
var running=false, inView=false;
function loop(now){ if(!running) return; frame(now); requestAnimationFrame(loop); }
function start(){ if(running||reduce) return; running=true; requestAnimationFrame(loop); }
function stop(){ running=false; }
if(reduce){ size(); frame(1200); log.push("static-frame"); }
else{
  if("IntersectionObserver" in window){
    new IntersectionObserver(function(es){ es.forEach(function(e){ inView=e.isIntersecting; if(inView) start(); else stop(); }); },{threshold:.12}).observe(cv);
  } else start();
  document.addEventListener("visibilitychange",function(){ if(document.hidden) stop(); else if(inView) start(); });
  log.push("swim");
}
})();
