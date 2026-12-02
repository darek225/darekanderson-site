/* Headless behavior harness for fishtank v2.
   Loads the pure sim core out of assets/fishtank.js (Node require) and
   asserts behavior over the simulation STATE (not pixels):
     - zero obstacle-collision / out-of-bounds violations, checked every step
     - schooling: shiner pairwise distance stays in a band while schooling
     - hide: shiners dart to HIDE when the bass is teleported next to them
     - feed: mean distance to food drops, pellet mass is consumed, eats happen
     - startle: mean speed spikes >=1.8x baseline, then decays back
     - catfish: mostly at rest (speed < 0.15) across a 60 s window
   Run: node tank-harness.js   (exit 0 = all pass) */
"use strict";
var M=require("./assets/fishtank.js");
var DT=1/60, results=[];
function check(name, ok, detail){ results.push({name:name, ok:!!ok, detail:detail}); }
function mean(a){ return a.reduce(function(s,v){return s+v;},0)/Math.max(1,a.length); }

var sim=M.createSim(20261201);
var shiners=sim.fish.filter(function(f){return f.sp==="shiner";});
var bass=sim.fish[0], cat=sim.fish[sim.fish.length-1];
var violations=0, minClear=1e9, steps=0;

function checkedStep(){
  sim.step(DT); steps++;
  sim.fish.forEach(function(f){
    var c=sim.clearance(f); if(c<minClear)minClear=c;
    if(c< -0.03) violations++;
    var r=f.def.r;
    if(Math.abs(f.x)>M.BX-r+0.06 || f.z<M.ZMIN+r-0.06 || f.z>M.ZMAX-r+0.06 ||
       f.y<M.FLOOR_Y+r*0.72-0.06 || f.y>M.CEIL_Y-r*0.5+0.06) violations++;
  });
}
function run(sec){ var n=Math.round(sec/DT); for(var i=0;i<n;i++) checkedStep(); }
function centroid(fs){ var c=[0,0,0]; fs.forEach(function(f){c[0]+=f.x;c[1]+=f.y;c[2]+=f.z;}); return [c[0]/fs.length,c[1]/fs.length,c[2]/fs.length]; }
function pairMean(fs){
  var ds=[];
  for(var i=0;i<fs.length;i++) for(var j=i+1;j<fs.length;j++)
    ds.push(Math.hypot(fs[i].x-fs[j].x, fs[i].y-fs[j].y, fs[i].z-fs[j].z));
  return mean(ds);
}

/* ---- phase 1: settle + school band (60 s), catfish rest sampled alongside ---- */
run(10);
var schoolSamples=[], catSlow=0, catSamples=0;
for(var s=0;s<60;s++){
  run(1);
  var schooling=shiners.filter(function(f){return f.state==="SCHOOL";});
  if(schooling.length>=4) schoolSamples.push(pairMean(schooling));
  if(cat.speed<0.15) catSlow++;
  catSamples++;
}
var inBand=schoolSamples.filter(function(d){return d>0.7 && d<5.0;}).length;
check("school: >=25 schooling samples in 60 s", schoolSamples.length>=25, schoolSamples.length+" samples");
check("school: pairwise distance in band (0.7..5.0) >=90% of samples",
      schoolSamples.length && inBand/schoolSamples.length>=0.9,
      "mean pairwise "+mean(schoolSamples).toFixed(2)+", in-band "+inBand+"/"+schoolSamples.length);
check("catfish: at rest (speed<0.15) >=60% of 60 s window",
      catSamples && catSlow/catSamples>=0.6, "resting "+catSlow+"/"+catSamples+" s, state "+cat.state);

/* ---- phase 2: feed convergence + consumption ---- */
var c0=centroid(shiners);
sim.feed(c0[0], c0[2]);
function meanDistToFood(){
  if(!sim.pellets.length) return 0; /* all eaten = fully converged */
  var mobile=sim.fish.filter(function(f){return f.sp!=="catfish";});
  return mean(mobile.map(function(f){
    var best=1e9;
    sim.pellets.forEach(function(p){ best=Math.min(best, Math.hypot(f.x-p.x,f.y-p.y,f.z-p.z)); });
    return best;
  }));
}
var mass0=sim.pellets.reduce(function(s,p){return s+p.mass;},0);
run(0.25); var dStart=meanDistToFood();
run(2.25); var dLater=meanDistToFood();
check("feed: fish converge (mean dist to food drops by >0.8 in 2.5 s)", dLater<dStart-0.8,
      dStart.toFixed(2)+" -> "+dLater.toFixed(2));
run(17.5);
var massLeft=sim.pellets.reduce(function(s,p){return s+p.mass;},0);
check("feed: >=50% of pellet mass consumed within 20 s", massLeft<=mass0*0.5,
      "mass "+mass0.toFixed(1)+" -> "+massLeft.toFixed(2)+", bites "+sim.bites);
check("feed: at least one pellet fully eaten", sim.eaten>=1, "eaten "+sim.eaten);

/* ---- phase 3: hide — teleport the bass next to the school ---- */
var c1=centroid(shiners);
bass.x=c1[0]+1.4; bass.y=c1[1]; bass.z=c1[2]; bass.vx=0; bass.vy=0; bass.vz=0;
var hid=false;
for(var h=0;h<3 && !hid;h++){ run(0.5); if(shiners.filter(function(f){return f.state==="HIDE";}).length>=2) hid=true; }
check("hide: >=2 shiners enter HIDE within 1.5 s of bass arriving", hid,
      "states "+shiners.map(function(f){return f.state;}).join(","));

/* ---- phase 4: startle spike + decay ---- */
var waited=0;
while(waited<40 && shiners.filter(function(f){return f.state==="SCHOOL";}).length<5){ run(1); waited++; }
var baseSpeeds=[];
for(var b=0;b<2;b++){ run(0.5); baseSpeeds.push(mean(shiners.map(function(f){return f.speed;}))); }
var baseline=mean(baseSpeeds);
var c2=centroid(shiners);
sim.startle(c2[0], c2[1], c2[2]);
var peak=0;
for(var p=0;p<0.6;p+=DT){ checkedStep(); peak=Math.max(peak, mean(shiners.map(function(f){return f.speed;}))); }
check("startle: mean speed peaks >=1.8x baseline within 0.6 s", peak>=baseline*1.8,
      "baseline "+baseline.toFixed(2)+", peak "+peak.toFixed(2));
run(4);
var after=mean(shiners.map(function(f){return f.speed;}));
check("startle: speed decays to <1.35x baseline after ~4.6 s", after<baseline*1.35,
      "after "+after.toFixed(2)+" vs baseline "+baseline.toFixed(2));

/* ---- phase 5: long free run with random feeds/startles (fills 300 s+ total) ---- */
var rng=M.createSim? null : null;
var lcg=987654321; function rnd(){ lcg=(lcg*1103515245+12345)&0x7fffffff; return lcg/0x7fffffff; }
var elapsed=steps*DT;
while(elapsed<320){
  var burstSec=8+rnd()*10;
  run(burstSec); elapsed+=burstSec;
  if(rnd()<0.6) sim.feed((rnd()-.5)*14, -3+rnd()*4);
  else { var cc=centroid(shiners); sim.startle(cc[0],cc[1],cc[2]); }
}
check("collisions: zero obstacle/bounds violations over "+(steps*DT).toFixed(0)+" s ("+steps+" steps)",
      violations===0, "violations "+violations+", min obstacle clearance "+minClear.toFixed(3));
check("sanity: all 13 fish alive and finite",
      sim.fish.length===13 && sim.fish.every(function(f){return isFinite(f.x+f.y+f.z);}),
      sim.fish.length+" fish");

var fails=0;
results.forEach(function(r){ if(!r.ok)fails++; console.log((r.ok?"PASS":"FAIL")+"  "+r.name+"  ["+r.detail+"]"); });
console.log(fails? "\n"+fails+" FAILURE(S)" : "\nALL "+results.length+" CHECKS PASS");
process.exit(fails?1:0);
