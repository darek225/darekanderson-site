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
else if (b.classList.contains("t-forum")) mode="teletext";
if(!mode) return;
var cv=document.createElement("canvas"); cv.id="bg-canvas"; cv.setAttribute("aria-hidden","true");
document.body.insertBefore(cv, document.body.firstChild);
var ctx=cv.getContext("2d"), W=0,H=0, mobile=window.innerWidth<640;
var CAP = mobile?22:46, ps=[], mouse={x:-999,y:-999,down:false};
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
  return p;
}
for(var i=0;i<CAP;i++) ps.push(spawn(true));
window.addEventListener("pointermove",function(e){mouse.x=e.clientX;mouse.y=e.clientY;});
window.addEventListener("pointerdown",function(e){
  mouse.down=true;
  if(mode==="bubbles"){ /* pop nearest bubble, respawn two small */
    var best=null,bd=1e9;
    ps.forEach(function(p){var d=Math.hypot(p.x-e.clientX,p.y-e.clientY); if(d<bd){bd=d;best=p;}});
    if(best&&bd<best.r+26){ best.y=H+50; for(var k=0;k<2&&ps.length<CAP+8;k++){var n=spawn(true);n.x=e.clientX+R(-30,30);n.y=e.clientY+R(-20,20);n.r=R(5,14);ps.push(n);} }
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
  ctx.clearRect(0,0,W,H);
  ps.forEach(function(p,i){
    var dx=p.x-mouse.x, dy=p.y-mouse.y, d=Math.hypot(dx,dy)||1;
    if(mode==="bubbles"){
      if(mouse.down && d<90){ p.x+= (mouse.x-p.x)*.18; p.y+=(mouse.y-p.y)*.18; }
      else { if(d<110){p.x+=dx/d*1.6; p.y+=dy/d*.6;} p.y-=p.v; p.x+=Math.sin(p.w+=.02)*.4; }
      if(p.y<-60){ps[i]=spawn(false);}
      var g=ctx.createRadialGradient(p.x-p.r*.35,p.y-p.r*.35,2,p.x,p.y,p.r);
      g.addColorStop(0,"hsla("+p.hue+",90%,88%,.05)"); g.addColorStop(.7,"hsla("+p.hue+",85%,65%,.16)"); g.addColorStop(1,"hsla("+p.hue+",90%,55%,.35)");
      ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,6.29);ctx.fillStyle=g;ctx.fill();
      ctx.strokeStyle="hsla("+p.hue+",90%,95%,.55)";ctx.stroke();
      ctx.beginPath();ctx.arc(p.x-p.r*.35,p.y-p.r*.4,p.r*.22,0,6.29);ctx.fillStyle="rgba(255,255,255,.5)";ctx.fill();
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
