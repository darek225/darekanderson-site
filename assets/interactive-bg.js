/* Interactive backgrounds (Pass 2). One fixed canvas, pointer-events:none;
   interaction is read from window pointer events so content clicks are never blocked.
   Modes by body class / template bg field: bubbles | ash | embers | dust | teletext.
   Caps: desktop <=46 particles, mobile <=22. Reduced motion: nothing runs. */
(function(){
"use strict";
if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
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
  if(mode==="bubbles"){p.r=R(8,44);p.v=R(.25,.9);p.w=R(0,6.28);p.hue=195+R(0,25);}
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
/* Realistic Windows Vista / Frutiger Aero glass sphere (Pass 3, criterion B3):
   layered rendering — body gradient lit from top-left, refraction crescent at
   the bottom (darker, saturated), rim light arc, a soft specular ellipse plus
   a hard specular dot, and a faint rainbow sheen arc. Not a flat circle. */
function drawVistaBubble(p){
  var x=p.x,y=p.y,r=p.r,h=p.hue;
  ctx.save();
  /* body: light gathers top-left, depth at the rim */
  var g=ctx.createRadialGradient(x-r*.38,y-r*.42,r*.08,x,y,r);
  g.addColorStop(0,"hsla("+h+",95%,97%,.62)");
  g.addColorStop(.28,"hsla("+h+",92%,84%,.30)");
  g.addColorStop(.62,"hsla("+h+",88%,66%,.20)");
  g.addColorStop(.88,"hsla("+h+",90%,52%,.34)");
  g.addColorStop(1,"hsla("+h+",92%,44%,.52)");
  ctx.beginPath();ctx.arc(x,y,r,0,6.29);ctx.fillStyle=g;ctx.fill();
  ctx.clip();
  /* refraction: bright caustic crescent low in the sphere */
  var rg=ctx.createRadialGradient(x,y+r*.95,r*.1,x,y+r*.55,r*1.05);
  rg.addColorStop(0,"hsla("+((h+40)%360)+",95%,72%,.38)");
  rg.addColorStop(.55,"hsla("+h+",90%,58%,.16)");
  rg.addColorStop(1,"hsla("+h+",90%,50%,0)");
  ctx.fillStyle=rg;ctx.fillRect(x-r,y-r,r*2,r*2);
  /* inner shadow: top edge falls off (sphere curvature) */
  var sg=ctx.createRadialGradient(x,y-r*1.25,r*.4,x,y,r*1.45);
  sg.addColorStop(0,"hsla("+h+",80%,38%,.30)");sg.addColorStop(.5,"hsla("+h+",80%,40%,0)");
  ctx.fillStyle=sg;ctx.fillRect(x-r,y-r,r*2,r*2);
  /* rainbow sheen: two thin arcs */
  ctx.lineWidth=Math.max(1,r*.045);
  ctx.strokeStyle="hsla(320,90%,78%,.28)";
  ctx.beginPath();ctx.arc(x,y,r*.86,Math.PI*1.05,Math.PI*1.45);ctx.stroke();
  ctx.strokeStyle="hsla(160,90%,70%,.25)";
  ctx.beginPath();ctx.arc(x,y,r*.86,Math.PI*.15,Math.PI*.45);ctx.stroke();
  ctx.restore();
  /* rim light: crisp bright lower-right, softer upper-left */
  ctx.lineWidth=Math.max(1,r*.05);
  ctx.strokeStyle="hsla("+h+",95%,96%,.75)";
  ctx.beginPath();ctx.arc(x,y,r-.8,Math.PI*.95,Math.PI*1.6);ctx.stroke();
  ctx.strokeStyle="hsla("+h+",95%,88%,.5)";
  ctx.beginPath();ctx.arc(x,y,r-.8,Math.PI*.05,Math.PI*.6);ctx.stroke();
  /* specular: soft ellipse + hard dot, upper-left */
  ctx.save();ctx.translate(x-r*.36,y-r*.42);ctx.rotate(-.5);
  var hg=ctx.createRadialGradient(0,0,0,0,0,r*.34);
  hg.addColorStop(0,"rgba(255,255,255,.95)");hg.addColorStop(.4,"rgba(255,255,255,.45)");hg.addColorStop(1,"rgba(255,255,255,0)");
  ctx.fillStyle=hg;ctx.beginPath();ctx.ellipse(0,0,r*.34,r*.19,0,0,6.29);ctx.fill();ctx.restore();
  ctx.beginPath();ctx.arc(x-r*.44,y-r*.5,Math.max(1.2,r*.06),0,6.29);ctx.fillStyle="rgba(255,255,255,.95)";ctx.fill();
  /* secondary bounce highlight, lower-right */
  ctx.beginPath();ctx.arc(x+r*.42,y+r*.4,Math.max(1,r*.09),0,6.29);ctx.fillStyle="rgba(255,255,255,.28)";ctx.fill();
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
function tick(){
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
      drawVistaBubble(p);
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
tick();
/* test hook */ window.__bgTest={mode:mode,count:function(){return ps.length;},positions:function(){return ps.slice(0,3).map(function(p){return [Math.round(p.x),Math.round(p.y)];});}};
})();
