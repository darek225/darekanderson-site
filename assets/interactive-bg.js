/* Interactive backgrounds (Pass 2). One fixed canvas, pointer-events:none;
   interaction is read from window pointer events so content clicks are never blocked.
   Modes by body class / template bg field: bubbles | ash | embers | dust | teletext.
   Caps: desktop <=46 particles, mobile <=22. Reduced motion: nothing runs. */
(function(){
"use strict";
var REDUCE = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
var mode=null, b=document.body;
if (b.classList.contains("t-gloss")) mode="bubbles";
else if (b.classList.contains("t-imperial")) mode="ash";
else if (b.classList.contains("t-medieval")) mode="embers";
else if (b.classList.contains("t-aero")) mode="dust";
else if (b.classList.contains("t-forum")) mode="starfield";
if(!mode) return;
var cv=document.createElement("canvas"); cv.id="bg-canvas"; cv.setAttribute("aria-hidden","true");
document.body.insertBefore(cv, document.body.firstChild);
var ctx=cv.getContext("2d"), W=0,H=0, mobile=window.innerWidth<640;
var CAP = mobile?22:46, ps=[], mouse={x:-999,y:-999,down:false};
if(mode==="starfield") CAP = mobile?80:150; /* Win98 starfield: own cap */
var warpBoost=0;
function resize(){W=cv.width=window.innerWidth;H=cv.height=window.innerHeight;}
resize(); window.addEventListener("resize",resize);
function R(a,c){return a+Math.random()*(c-a);}
function spawn(any){
  var p={x:R(0,W), y:any?R(0,H):H+R(10,60)};
  if(mode==="bubbles"){p.r=Math.random()<.14?R(30,56):R(5,28);p.v=R(.25,.9);p.w=R(0,6.28);p.hue=195+R(0,25);p.ph=R(0,6.28);}
  if(mode==="ash"){p.r=R(1,3.4);p.v=R(.2,.7);p.dx=R(-.3,.3);p.a=R(.25,.8);}
  if(mode==="embers"){p.r=R(1,2.6);p.v=R(.3,1);p.dx=R(-.2,.2);p.a=R(.3,.9);}
  if(mode==="dust"){p.r=R(.8,2.2);p.v=R(.05,.25);p.dx=R(-.15,.15);p.a=R(.15,.5);}
  if(mode==="teletext"){p.r=18;p.v=0;p.a=R(.05,.22);p.c=["#00f","#f0f","#0ff","#ff0"][Math.floor(R(0,4))];p.x=Math.floor(p.x/18)*18;p.y=Math.floor((any?R(0,H):p.y)/18)*18;}
  if(mode==="starfield"){ /* Win98 warp starfield: x,y in [-1,1], z depth */
    p.x=R(-1,1); p.y=R(-1,1); p.z=R(.08,1); p.tw=R(0,6.28);
    p.c=["#ffffff","#ffffff","#ffffff","#cfe8ff","#ffe9a8","#ffc7ec"][Math.floor(R(0,6))];
  }
  return p;
}
/* Soap-film bubble matched to assets/video/ambient-loop.mp4 (Pass 3 fix,
   Darek 2026-12-01: "the bubbles should be like the one in that ambient
   loop thing with that background"). Studying extracted frames of the loop:
   the bubbles are NOT thick glass spheres — they are thin soap films:
   interior almost fully transparent (background shows through, slightly
   brightened), a THIN iridescent rim of thin-film rainbow segments (pink,
   gold, green, cyan, violet) running around the circumference, one soft
   white highlight arc upper-left, and a small 4-point star glint on the rim.
   Background behind them: luminous cyan core radiating to saturated azure
   edges (see body.t-gloss override in pass3.css). */
function drawSoapBubble(p){
  var x=p.x,y=p.y,r=p.r,h=p.hue,ph=p.ph||0;
  /* interior: barely there — a whisper of brightened backdrop + faint tint,
     stronger only in a thin band just inside the rim (film edge) */
  var g=ctx.createRadialGradient(x,y,r*.55,x,y,r);
  g.addColorStop(0,"hsla("+h+",100%,98%,.05)");
  g.addColorStop(.78,"hsla("+h+",95%,90%,.04)");
  g.addColorStop(.93,"hsla("+h+",95%,80%,.16)");
  g.addColorStop(1,"hsla("+h+",95%,75%,.05)");
  ctx.beginPath();ctx.arc(x,y,r,0,6.29);ctx.fillStyle=g;ctx.fill();
  /* faint refraction wash low in the film (loop bubbles carry a soft
     green/gold patch near the bottom) */
  var rg=ctx.createRadialGradient(x,y+r*.8,r*.05,x,y+r*.45,r*.95);
  rg.addColorStop(0,"hsla(95,85%,68%,.13)");
  rg.addColorStop(.6,"hsla(45,90%,70%,.06)");
  rg.addColorStop(1,"hsla(45,90%,70%,0)");
  ctx.save();ctx.beginPath();ctx.arc(x,y,r,0,6.29);ctx.clip();ctx.fillStyle=rg;ctx.fillRect(x-r,y-r,r*2,r*2);ctx.restore();
  /* thin-film iridescent rim: rainbow segments around the circumference,
     hues slowly travelling (phase per bubble) */
  var cols=[320,275,205,160,95,45];
  ctx.lineWidth=Math.max(1,r*.04);
  for(var i=0;i<cols.length;i++){
    var a0=ph+i*(Math.PI*2/cols.length), a1=a0+Math.PI*2/cols.length*.92;
    ctx.strokeStyle="hsla("+cols[i]+",95%,72%,.55)";
    ctx.beginPath();ctx.arc(x,y,r-.7,a0,a1);ctx.stroke();
  }
  /* white rim light over the top-left of the rainbow rim */
  ctx.lineWidth=Math.max(1,r*.045);
  ctx.strokeStyle="hsla(200,100%,98%,.8)";
  ctx.beginPath();ctx.arc(x,y,r-.7,Math.PI*1.02,Math.PI*1.52);ctx.stroke();
  /* soft specular: one elongated highlight, upper-left, kept delicate */
  ctx.save();ctx.translate(x-r*.34,y-r*.44);ctx.rotate(-.55);
  var hg=ctx.createRadialGradient(0,0,0,0,0,r*.36);
  hg.addColorStop(0,"rgba(255,255,255,.85)");hg.addColorStop(.45,"rgba(255,255,255,.28)");hg.addColorStop(1,"rgba(255,255,255,0)");
  ctx.fillStyle=hg;ctx.beginPath();ctx.ellipse(0,0,r*.36,r*.17,0,0,6.29);ctx.fill();ctx.restore();
  /* 4-point star glint on the rim (the loop's signature sparkle), only on
     bubbles big enough to carry it */
  if(r>15){
    var gx=x-r*.52, gy=y-r*.62, s=r*.30;
    ctx.save();ctx.translate(gx,gy);ctx.fillStyle="rgba(255,255,255,.9)";
    ctx.beginPath();
    ctx.moveTo(0,-s);ctx.quadraticCurveTo(0,0,s,0);ctx.quadraticCurveTo(0,0,0,s);
    ctx.quadraticCurveTo(0,0,-s,0);ctx.quadraticCurveTo(0,0,0,-s);ctx.fill();ctx.restore();
    ctx.beginPath();ctx.arc(gx,gy,Math.max(1,r*.045),0,6.29);ctx.fillStyle="rgba(255,255,255,.95)";ctx.fill();
  }
  p.ph=ph+.0025; /* iridescence slowly travels */
}
/* Vista aurora / PS3 XMB ribbons (Pass 3 defect pass addition, Darek
   21:53-21:54 ET, reference frame: redesign-previews/pass3/ambient-loop-
   reference.png). Wide GLASSY ribbons arcing in smooth S-curves across the
   cyan field, rainbow gradient ALONG their length (pink->orange->gold->
   green->cyan->blue->purple), translucent, bright glassy top edge, darker
   lower edge. Drawn on this canvas BEFORE the soap bubbles each tick, so
   the layer order is: CSS azure gradient (body) -> ribbons (canvas) ->
   bubbles (canvas) -> page content (z-index above the fixed canvas).
   Cost: 3 bands x ~90 sine points, no gradients rebuilt per point (one
   linear gradient per band per frame). Pauses with the tab (vis flag). */
function drawRibbons(t){
  var bands=[
    {base:.24, amp:30, len:.0038, sp:.50, w:92, ph:0.0, alpha:.34},
    {base:.46, amp:38, len:.0031, sp:-.38, w:66, ph:2.2, alpha:.30},
    {base:.66, amp:26, len:.0046, sp:.28, w:48, ph:4.4, alpha:.25}
  ];
  var stops=[[0,"255,120,200"],[.18,"255,170,90"],[.36,"250,230,120"],[.52,"130,235,150"],[.68,"80,200,235"],[.84,"90,140,250"],[1,"190,110,240"]];
  bands.forEach(function(bd){
    var grad=ctx.createLinearGradient(0,0,W,0);
    stops.forEach(function(s){ grad.addColorStop(s[0],"rgba("+s[1]+","+bd.alpha+")"); });
    var step=18, pts=[], x, y, w;
    for(x=-20;x<=W+20;x+=step){
      y=bd.base*H + Math.sin(x*bd.len + t*bd.sp + bd.ph)*bd.amp
                  + Math.sin(x*bd.len*2.7 + bd.ph*2 - t*bd.sp*.6)*bd.amp*.3;
      w=bd.w*(0.78+0.22*Math.sin(x*.002+bd.ph+t*bd.sp*.4));
      pts.push([x,y,w]);
    }
    ctx.beginPath();
    pts.forEach(function(p,i){ if(i===0) ctx.moveTo(p[0],p[1]-p[2]/2); else ctx.lineTo(p[0],p[1]-p[2]/2); });
    for(var i=pts.length-1;i>=0;i--){ ctx.lineTo(pts[i][0],pts[i][1]+pts[i][2]/2); }
    ctx.closePath(); ctx.fillStyle=grad; ctx.fill();
    /* glassy highlight along the top edge, shade along the bottom edge */
    ctx.beginPath();
    pts.forEach(function(p,i){ if(i===0) ctx.moveTo(p[0],p[1]-p[2]/2+3); else ctx.lineTo(p[0],p[1]-p[2]/2+3); });
    ctx.strokeStyle="rgba(255,255,255,.35)"; ctx.lineWidth=5; ctx.stroke();
    ctx.beginPath();
    pts.forEach(function(p,i){ if(i===0) ctx.moveTo(p[0],p[1]+p[2]/2-3); else ctx.lineTo(p[0],p[1]+p[2]/2-3); });
    ctx.strokeStyle="rgba(20,60,140,.16)"; ctx.lineWidth=6; ctx.stroke();
  });
}
for(var i=0;i<CAP;i++) ps.push(spawn(true));
window.addEventListener("pointermove",function(e){mouse.x=e.clientX;mouse.y=e.clientY;});
window.addEventListener("pointerdown",function(e){
  mouse.down=true;
  if(mode==="bubbles"){ /* pop nearest bubble, respawn two small */
    var best=null,bd=1e9;
    ps.forEach(function(p){var d=Math.hypot(p.x-e.clientX,p.y-e.clientY); if(d<bd){bd=d;best=p;}});
    if(best&&bd<best.r+26){ best.y=H+50; for(var k=0;k<2&&ps.length<CAP+8;k++){var n=spawn(true);n.x=e.clientX+R(-30,30);n.y=e.clientY+R(-20,20);n.r=R(5,14);ps.push(n);} }
  } else if(mode==="starfield"){ warpBoost=1; /* click = warp burst */
  } else { /* burst: push particles away from click */
    ps.forEach(function(p){var dx=p.x-e.clientX,dy=p.y-e.clientY,d=Math.hypot(dx,dy)||1; if(d<140){p.x+=dx/d*18; p.y+=dy/d*18;}});
  }
});
window.addEventListener("pointerup",function(){mouse.down=false;});
/* drag bubbles: while pointer down near a bubble, it follows */
var vis=true; document.addEventListener("visibilitychange",function(){vis=!document.hidden;});
function tick(ts){
  requestAnimationFrame(tick);
  if(!vis) return;
  warpBoost*=.96;
  ctx.clearRect(0,0,W,H);
  if(mode==="bubbles") drawRibbons((ts||0)/1000); /* ribbons BEHIND the bubbles */
  ps.forEach(function(p,i){
    var dx=p.x-mouse.x, dy=p.y-mouse.y, d=Math.hypot(dx,dy)||1;
    if(mode==="bubbles"){
      if(mouse.down && d<90){ p.x+= (mouse.x-p.x)*.18; p.y+=(mouse.y-p.y)*.18; }
      else { if(d<110){p.x+=dx/d*1.6; p.y+=dy/d*.6;} p.y-=p.v; p.x+=Math.sin(p.w+=.02)*.4; }
      if(p.y<-60){ps[i]=spawn(false);}
      drawSoapBubble(p);
    } else if(mode==="starfield"){
      /* warp: z decreases, project from a center that parallaxes to the pointer */
      p.z-=(0.0016+warpBoost*0.012)*(0.4+p.z);
      if(p.z<.06||Math.abs(p.x/p.z)>1.3||Math.abs(p.y/p.z)>1.3){ ps[i]=spawn(true); ps[i].z=1; return; }
      var cxp=W/2+(mouse.x-W/2)*.04, cyp=H/2+(mouse.y-H/2)*.04;
      var sx=cxp+(p.x/p.z)*W*.5, sy=cyp+(p.y/p.z)*H*.5;
      var sz=(1-p.z)*2.6+.4, tw=.55+.45*Math.sin(p.tw+=.09);
      if(warpBoost>0.01){ /* streaks while warping */
        ctx.strokeStyle=p.c; ctx.globalAlpha=.5*tw;
        ctx.beginPath();ctx.moveTo(sx,sy);ctx.lineTo(sx-(p.x)*sz*7,sy-(p.y)*sz*7);ctx.stroke();ctx.globalAlpha=1;
      }
      ctx.fillStyle=p.c; ctx.globalAlpha=Math.min(1,tw*(1.15-p.z));
      ctx.fillRect(sx-sz/2,sy-sz/2,sz,sz); ctx.globalAlpha=1;
    } else if(mode==="teletext"){
      if(d<70) p.a=Math.min(.6,p.a+.05); else if(p.a>.22) p.a-=.002;
      ctx.fillStyle=p.c; ctx.globalAlpha=p.a; ctx.fillRect(p.x,p.y,16,16); ctx.globalAlpha=1;
    } else {
      p.y-=p.v; p.x+=(p.dx||0)+ (d<100? dx/d*.8:0);
      if(p.y<-10){ps[i]=spawn(false);}
      if(mode==="ash"){ctx.fillStyle="rgba(190,190,180,"+p.a+")";}
      if(mode==="embers"){ctx.fillStyle="rgba(255,"+Math.floor(R(120,170))+",40,"+p.a+")";}
      if(mode==="dust"){ctx.fillStyle="rgba(255,150,60,"+p.a+")";}
      ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,6.29);ctx.fill();
    }
  });
}
if(REDUCE){
  /* Reduced motion: no animation anywhere. On the gloss home page, paint ONE
     static frame — ribbons + soap bubbles — so the Vista composition is
     still present without movement. Other modes stay canvas-free as before. */
  if(mode==="bubbles"){
    ctx.clearRect(0,0,W,H);
    drawRibbons(4.2);
    ps.forEach(function(p){ drawSoapBubble(p); });
  }
  window.__bgTest={mode:mode,static:true,count:function(){return ps.length;},positions:function(){return ps.slice(0,3).map(function(p){return [Math.round(p.x),Math.round(p.y)];});}};
  return;
}
tick();
/* test hook */ window.__bgTest={mode:mode,count:function(){return ps.length;},positions:function(){return ps.slice(0,3).map(function(p){return [Math.round(p.x),Math.round(p.y)];});}};
})();
