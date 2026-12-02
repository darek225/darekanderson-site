/* Interactive backgrounds (Pass 2). One fixed canvas, pointer-events:none;
   interaction is read from window pointer events so content clicks are never blocked.
   Modes by body class / template bg field: bubbles | ash | embers | dust | teletext.
   Caps: desktop <=46 particles, mobile <=22. Reduced motion: nothing runs.
   Bubbles mode upgraded (Bubble Realism pass): offscreen scene + spherical
   lens magnification per bubble, depth planes, photoreal soap-film finish. */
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
  if(mode==="bubbles"){
    p.z=Math.pow(Math.random(),1.25);              /* depth plane: 0 far .. 1 near */
    p.r=5+p.z*44+R(0,7);                           /* far ~5-16px, near ~40-56px */
    p.v=R(.22,.5)+p.z*R(.15,.45);                  /* near bubbles rise a touch faster */
    p.w=R(0,6.28);p.hue=195+R(0,25);p.ph=R(0,6.28);
    p.magC=1.10+0.38*p.z; p.magE=1.02+0.05*p.z;    /* lens strength grows with depth */
  }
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
/* Photoreal soap bubbles with a real LENS (Bubble Realism pass, Darek
   22:12 ET: "photorealistic and volumetric — there should be magnification
   that happens in the bubbles, think PS3 moving background with realistic
   bubbles"). Visual target stays the ambient-loop bubbles (thin soap
   films, near-transparent interiors, soft iridescent rims over a luminous
   cyan field) — but the interior is no longer a flat tint: the background
   scene (azure gradient + ribbons) is rendered to an OFFSCREEN canvas and
   each bubble re-draws the scene region behind it through a spherical
   lens profile, so ribbons visibly bend and enlarge through the bubble.
   Finish: thin iridescent rim (hue travels around the circumference,
   brightest toward the light), soft specular upper-left + glint point,
   faint secondary reflection lower-right, limb shading, and a soft
   contact shadow so the bubble sits IN the space. Depth planes vary
   size, lens strength, sharpness (far bubbles sample a downscaled =
   pre-blurred scene copy), speed and pointer parallax. */
/* LENS-MATH-BEGIN — pure + Node-testable. Magnification of a spherical
   lens is highest at the centre and falls smoothly to the rim:
   m(rho) = magE + (magC-magE)*(1-rho^2)^1.35, rho = normalised radius.
   lensRings() turns the profile into concentric discs (outer -> inner);
   the renderer samples one drawImage per disc using the profile value at
   the disc's mid-radius, so adjacent discs differ by a small bounded
   step and the bend reads continuous. */
function lensProfile(rho,magC,magE){
  if(rho<=0) return magC;
  if(rho>=1) return magE;
  var u=1-rho*rho;
  return magE+(magC-magE)*Math.pow(u,1.35);
}
function lensRings(magC,magE,count){
  var edges = (count && count<4) ? [1,0.6,0] : [1,0.74,0.5,0.27,0];
  var rings=[], i, mid;
  for(i=0;i<edges.length-1;i++){
    mid=(edges[i]+edges[i+1])/2;
    rings.push({rho:edges[i], mag:lensProfile(mid,magC,magE)});
  }
  return rings;
}
/* LENS-MATH-END */
/* --- offscreen scene: azure base (cached per resize) + ribbons/frame --- */
var sceneCv=document.createElement("canvas"), sceneCtx=sceneCv.getContext("2d");
var baseCv=document.createElement("canvas"), baseCtx=baseCv.getContext("2d");
var blurCv=document.createElement("canvas"), blurCtx=blurCv.getContext("2d");
var BLUR_SCALE=0.25, parX=0, parY=0;
function paintBase(){
  baseCv.width=W; baseCv.height=H;
  var g, cx=W/2;
  g=baseCtx.createRadialGradient(cx,H*.28,0,cx,H*.28,Math.max(W,H)*.78); /* main azure */
  g.addColorStop(0,"#55d6f5"); g.addColorStop(.55,"#18a9e9"); g.addColorStop(1,"#0a6cc4");
  baseCtx.fillStyle=g; baseCtx.fillRect(0,0,W,H);
  g=baseCtx.createRadialGradient(cx,H*1.15,0,cx,H*1.15,H*.62);          /* green settle */
  g.addColorStop(0,"rgba(140,230,120,.35)"); g.addColorStop(1,"rgba(140,230,120,0)");
  baseCtx.fillStyle=g; baseCtx.fillRect(0,0,W,H);
  g=baseCtx.createRadialGradient(cx,250,0,cx,250,Math.min(980,Math.max(W,H)*.66)); /* luminous core */
  g.addColorStop(0,"rgba(232,255,255,.96)"); g.addColorStop(.44,"rgba(150,236,255,.55)"); g.addColorStop(.76,"rgba(150,236,255,0)");
  baseCtx.fillStyle=g; baseCtx.fillRect(0,0,W,H);
  g=baseCtx.createRadialGradient(W*.10,-30,0,W*.10,-30,460);            /* pink bloom */
  g.addColorStop(0,"rgba(255,165,225,.50)"); g.addColorStop(.7,"rgba(255,165,225,0)");
  baseCtx.fillStyle=g; baseCtx.fillRect(0,0,W,H);
}
function sizeScene(){
  sceneCv.width=W; sceneCv.height=H;
  blurCv.width=Math.max(2,Math.round(W*BLUR_SCALE));
  blurCv.height=Math.max(2,Math.round(H*BLUR_SCALE));
  paintBase();
}
function renderScene(t){
  if(sceneCv.width!==W||sceneCv.height!==H) sizeScene();
  sceneCtx.drawImage(baseCv,0,0);
  drawRibbons(sceneCtx,t);
  blurCtx.drawImage(sceneCv,0,0,blurCv.width,blurCv.height); /* downscale = cheap blur for far plane */
}
function drawLensBubble(p){
  var r=p.r*(1+0.012*Math.sin(p.w*1.3));                 /* gentle wobble pulse */
  var cx=p.x+parX*p.z+Math.sin(p.w)*r*0.03;              /* parallax + drift wobble */
  var cy=p.y+parY*p.z+Math.cos(p.w*0.9)*r*0.03;
  /* soft contact shadow, offset low — grounds the bubble in the space */
  ctx.save();ctx.translate(cx+r*.10,cy+r*.96);ctx.scale(1,.30);
  var sg=ctx.createRadialGradient(0,0,0,0,0,r*1.05);
  sg.addColorStop(0,"rgba(6,55,115,.20)");sg.addColorStop(1,"rgba(6,55,115,0)");
  ctx.fillStyle=sg;ctx.beginPath();ctx.arc(0,0,r*1.05,0,6.29);ctx.fill();ctx.restore();
  /* THE LENS: concentric discs sampling the scene behind the bubble,
     magnification rising toward the centre — ribbons bend + enlarge */
  var far=p.z<0.45, src=far?blurCv:sceneCv, sScale=src.width/W;
  var rings=lensRings(p.magC,p.magE, r>26?4 : (r>13?3 : 2)), i, dr, mag, hs;
  ctx.save();
  for(i=0;i<rings.length;i++){
    dr=r*rings[i].rho; mag=rings[i].mag; hs=dr/mag;
    ctx.beginPath();ctx.arc(cx,cy,dr,0,6.29);ctx.clip();
    ctx.drawImage(src,(cx-hs)*sScale,(cy-hs)*sScale,2*hs*sScale,2*hs*sScale,cx-dr,cy-dr,2*dr,2*dr);
  }
  ctx.restore();
  /* limb shading: clear centre, whisper of shade at the very edge */
  var lg=ctx.createRadialGradient(cx,cy,r*.72,cx,cy,r);
  lg.addColorStop(0,"rgba(255,255,255,0)");lg.addColorStop(.88,"rgba(180,230,255,.03)");
  lg.addColorStop(.97,"rgba(10,70,140,.12)");lg.addColorStop(1,"rgba(255,255,255,.06)");
  ctx.beginPath();ctx.arc(cx,cy,r,0,6.29);ctx.fillStyle=lg;ctx.fill();
  /* thin-film iridescent rim: hue travels around the circumference and
     with time; brightest toward the upper-left light. Subtle, not clown. */
  var N=26, lw=Math.max(1,r*.035);
  ctx.lineWidth=lw;
  for(i=0;i<N;i++){
    var a0=i/N*Math.PI*2, a1=(i+.92)/N*Math.PI*2;
    var hue=205+120*Math.sin(a0*2+p.ph);
    var lit=.5+.5*Math.cos(a0+2.35);                     /* 1 at upper-left */
    ctx.strokeStyle="hsla("+hue+",95%,76%,"+(0.13+0.30*lit)+")";
    ctx.beginPath();ctx.arc(cx,cy,r-lw*.5,a0,a1);ctx.stroke();
  }
  /* soft specular: one elongated highlight, upper-left */
  ctx.save();ctx.translate(cx-r*.36,cy-r*.44);ctx.rotate(-.55);
  var hg=ctx.createRadialGradient(0,0,0,0,0,r*.34);
  var sa=.45+.45*p.z;
  hg.addColorStop(0,"rgba(255,255,255,"+(.9*sa)+")");hg.addColorStop(.45,"rgba(255,255,255,"+(.30*sa)+")");hg.addColorStop(1,"rgba(255,255,255,0)");
  ctx.fillStyle=hg;ctx.beginPath();ctx.ellipse(0,0,r*.34,r*.155,0,0,6.29);ctx.fill();ctx.restore();
  /* glint point on the rim, near bubbles only */
  if(r>20&&p.z>.55){
    ctx.beginPath();ctx.arc(cx-r*.55,cy-r*.60,Math.max(1,r*.05),0,6.29);
    ctx.fillStyle="rgba(255,255,255,.92)";ctx.fill();
  }
  /* faint secondary reflection, lower-right */
  ctx.lineWidth=Math.max(1,r*.05);
  ctx.strokeStyle="hsla(190,100%,96%,.16)";
  ctx.beginPath();ctx.arc(cx,cy,r*.965,Math.PI*.18,Math.PI*.52);ctx.stroke();
  ctx.save();ctx.translate(cx+r*.40,cy+r*.48);ctx.rotate(.6);
  var rg2=ctx.createRadialGradient(0,0,0,0,0,r*.30);
  rg2.addColorStop(0,"rgba(255,255,255,.10)");rg2.addColorStop(1,"rgba(255,255,255,0)");
  ctx.fillStyle=rg2;ctx.beginPath();ctx.ellipse(0,0,r*.30,r*.13,0,0,6.29);ctx.fill();ctx.restore();
  p.ph+=.0016; /* iridescence slowly travels */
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
function drawRibbons(g,t){
  var bands=[
    {base:.24, amp:30, len:.0038, sp:.50, w:92, ph:0.0, alpha:.34},
    {base:.46, amp:38, len:.0031, sp:-.38, w:66, ph:2.2, alpha:.30},
    {base:.66, amp:26, len:.0046, sp:.28, w:48, ph:4.4, alpha:.25}
  ];
  var stops=[[0,"255,120,200"],[.18,"255,170,90"],[.36,"250,230,120"],[.52,"130,235,150"],[.68,"80,200,235"],[.84,"90,140,250"],[1,"190,110,240"]];
  bands.forEach(function(bd){
    var grad=g.createLinearGradient(0,0,W,0);
    stops.forEach(function(s){ grad.addColorStop(s[0],"rgba("+s[1]+","+bd.alpha+")"); });
    var step=18, pts=[], x, y, w;
    for(x=-20;x<=W+20;x+=step){
      y=bd.base*H + Math.sin(x*bd.len + t*bd.sp + bd.ph)*bd.amp
                  + Math.sin(x*bd.len*2.7 + bd.ph*2 - t*bd.sp*.6)*bd.amp*.3;
      w=bd.w*(0.78+0.22*Math.sin(x*.002+bd.ph+t*bd.sp*.4));
      pts.push([x,y,w]);
    }
    g.beginPath();
    pts.forEach(function(p,i){ if(i===0) g.moveTo(p[0],p[1]-p[2]/2); else g.lineTo(p[0],p[1]-p[2]/2); });
    for(var i=pts.length-1;i>=0;i--){ g.lineTo(pts[i][0],pts[i][1]+pts[i][2]/2); }
    g.closePath(); g.fillStyle=grad; g.fill();
    /* glassy highlight along the top edge, shade along the bottom edge */
    g.beginPath();
    pts.forEach(function(p,i){ if(i===0) g.moveTo(p[0],p[1]-p[2]/2+3); else g.lineTo(p[0],p[1]-p[2]/2+3); });
    g.strokeStyle="rgba(255,255,255,.35)"; g.lineWidth=5; g.stroke();
    g.beginPath();
    pts.forEach(function(p,i){ if(i===0) g.moveTo(p[0],p[1]+p[2]/2-3); else g.lineTo(p[0],p[1]+p[2]/2-3); });
    g.strokeStyle="rgba(20,60,140,.16)"; g.lineWidth=6; g.stroke();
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
  ps.forEach(function(p,i){
    var dx=p.x-mouse.x, dy=p.y-mouse.y, d=Math.hypot(dx,dy)||1;
    if(mode==="bubbles"){
      if(mouse.down && d<90){ p.x+= (mouse.x-p.x)*.18; p.y+=(mouse.y-p.y)*.18; }
      else { if(d<110){p.x+=dx/d*1.6; p.y+=dy/d*.6;} p.y-=p.v; p.x+=Math.sin(p.w+=.02)*.4; }
      if(p.y<-60){ps[i]=spawn(false);}
      /* drawing happens after the loop: scene first, bubbles far -> near */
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
  if(mode==="bubbles"){
    /* scene (azure + ribbons) to the offscreen canvas, blit it, then draw
       the lens bubbles far -> near so near bubbles overlap far ones */
    renderScene((ts||0)/1000);
    ctx.drawImage(sceneCv,0,0);
    parX = mouse.x>=0 ? (mouse.x-W/2)*0.03 : 0;
    parY = mouse.y>=0 ? (mouse.y-H/2)*0.02 : 0;
    ps.slice().sort(function(a,b){return a.z-b.z;}).forEach(drawLensBubble);
  }
}
if(REDUCE){
  /* Reduced motion: no animation anywhere. On the gloss home page, paint ONE
     static frame — scene + lens bubbles with the magnification baked in —
     so the Vista composition is still present without movement. Other
     modes stay canvas-free as before. */
  if(mode==="bubbles"){
    renderScene(4.2);
    ctx.drawImage(sceneCv,0,0);
    ps.slice().sort(function(a,b){return a.z-b.z;}).forEach(drawLensBubble);
  }
  window.__bgTest={mode:mode,static:true,renderer:"lens-v1",lensProfile:lensProfile,lensRings:lensRings,count:function(){return ps.length;},positions:function(){return ps.slice(0,3).map(function(p){return [Math.round(p.x),Math.round(p.y)];});}};
  return;
}
tick();
/* test hook */ window.__bgTest={mode:mode,renderer:"lens-v1",lensProfile:lensProfile,lensRings:lensRings,count:function(){return ps.length;},positions:function(){return ps.slice(0,3).map(function(p){return [Math.round(p.x),Math.round(p.y)];});}};
})();
