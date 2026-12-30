'use strict';

/* Canvas coordinates are fixed so the pocket geometry and ball path agree at every size. */
const Roulette = (() => {
 const TAU = Math.PI * 2;
 const SLICE = TAU / 37;
 const POCKET = 120;
 const DURATION = 8.4;
 const phase = (n, lo, hi) => Math.min(1, Math.max(0, (n - lo) / (hi - lo)));
 const smooth = n => n * n * (3 - 2 * n);
 const mix = (a, b, n) => a + (b - a) * n;
 const wrap = a => ((a % TAU) + TAU) % TAU;

 function trajectory(t, pocket) {
  const rotor = -TAU * 2.0 * (1 - (1 - phase(t, 0, DURATION)) ** 2.35);
  const outside = s => -1 + 42 * s - 3.1 * s * s;
  if (t < 4.25) {
   const onRim = phase(t, 0, 4.25);
   return {rotor, angle: outside(t), radius: 224 - 13 * onRim ** 2, lift: 0, settled: false};
  }
  const progress = phase(t, 4.25, DURATION);
  const startRotor = -TAU * 2.0 * (1 - (1 - 4.25 / DURATION) ** 2.35);
  const start = outside(4.25) - startRotor;
  const target = start + wrap(pocket * SLICE - Math.PI / 2 - start) + TAU;
  const travel = 1 - (1 - progress) ** 2.4;
  const hop = phase(t, 4.6, 7.92);
  const bounce = Math.abs(Math.sin(hop * Math.PI * 5.5)) * (1 - hop) ** 1.2;
  const r = mix(211, POCKET, smooth(phase(t, 4.25, 6.48))) + (t >= 4.6 && t < 7.92 ? 26 * bounce : 0);
  const scatter = (t >= 4.6 && t < 7.92 ? .15 * Math.sin(hop * Math.PI * 11) * (1-hop) : 0);
  return {rotor, angle: mix(start, target, travel) + rotor + scatter, radius:r, lift: t >= 4.6 && t < 7.92 ? 9 * bounce : 0, settled:progress===1};
 }

 function create(canvas, order, numberColour) {
  const main = canvas.getContext('2d');
  const cabinet = document.createElement('canvas'), rotorLayer = document.createElement('canvas');
  let ctx = main, layersAt = 0;
  let width = 0, height = 0;
  const rest = {rotor:0, angle:1.92, radius:223, lift:0, settled:false};
  function radial(x, y, inner, outer, stops) {
   const g = ctx.createRadialGradient(x, y, inner, 0, 0, outer);
   stops.forEach(([pos, colour]) => g.addColorStop(pos, colour));
   return g;
  }
  function disk(r, fill) {
   ctx.beginPath();ctx.arc(0,0,r,0,TAU);ctx.fillStyle=fill;ctx.fill();
  }
  function ring(r, stroke, line=1) {
   ctx.beginPath();ctx.arc(0,0,r,0,TAU);ctx.lineWidth=line;ctx.strokeStyle=stroke;ctx.stroke();
  }
  function annulus(inner, outer, from, to, fill) {
   ctx.beginPath();
   ctx.arc(0,0,outer,from,to);
   ctx.arc(0,0,inner,to,from,true);
   ctx.closePath();ctx.fillStyle=fill;ctx.fill();
  }
  function bez(p, x, y, r, colour) {
   const g = ctx.createRadialGradient(x-r*.30,y-r*.38,0,x,y,r);
   p.forEach(([n,c])=>g.addColorStop(n,c));
   ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fillStyle=g;ctx.fill();
   if(colour){ctx.lineWidth=.45;ctx.strokeStyle=colour;ctx.stroke();}
  }
  function size() {
   const target=Math.max(320, Math.min(1350, Math.round(canvas.getBoundingClientRect().width * Math.min(window.devicePixelRatio||1, 2.5))));
   if(width===target)return;
   width=height=target;
   canvas.width=width;canvas.height=height;
  }
  function brassFinish() {
   return radial(-82,-141,12,271,[[0,'#fae0a4'],[.60,'#ad783d'],[.85,'#634420'],[.96,'#efbb6b'],[1,'#694019']]);
  }
  function paintCabinet() {
   ctx.save();ctx.translate(0,23);
   disk(270,radial(-62,-100,36,270,[[0,'#73401f'],[.78,'#2a120b'],[1,'#100805']]));
   disk(259,radial(-65,-120,31,259,[[0,'#92502d'],[1,'#2b160c']]));
   ctx.restore();
   disk(272,radial(-109,-131,57,275,[[0,'#e2a161'],[.45,'#9d572e'],[.76,'#542718'],[.91,'#a55932'],[.98,'#4d2316'],[1,'#21110c']]));
   ctx.save();
   ctx.beginPath();ctx.arc(0,0,270,0,TAU);ctx.arc(0,0,232,0,TAU,true);ctx.clip();
   for(let j=0;j<62;j++){
    const r=232+j*.65;
    ctx.beginPath();
    for(let k=0;k<=140;k++){
     const a=k*TAU/140;
     const ripple=Math.sin(a*(5+j%5)+j*.32)*1.3+Math.sin(a*13+j*.23)*.48;
     ctx.lineTo(Math.cos(a)*(r+ripple), Math.sin(a)*(r+ripple));
    }
    ctx.strokeStyle=j%4===0?'#ffe0a42a':'#2b100c20';ctx.lineWidth=.8;ctx.stroke();
   }
   ctx.restore();
   const brass=brassFinish();
   ring(254,'#38180e',2);ring(246,brass,4);ring(240,'#3a1b10',3);
   disk(236,radial(-75,-130,9,237,[[0,'#a86d42'],[.56,'#683b22'],[.78,'#2a1c13'],[.9,'#5e351d'],[.96,'#2c190e'],[1,'#8a542b']]));
   ring(232,'#d89a5e',1.4);ring(221,'#cf9b6b56',1);
   disk(200,radial(-47,-105,12,200,[[0,'#804b2d'],[.58,'#332019'],[.87,'#46291a'],[1,'#1d1511']]));
   ring(199,'#d4a877a3',1);
   for(let i=0;i<8;i++){
    const a=i*TAU/8+TAU/32;
    ctx.save();ctx.rotate(a);ctx.translate(198,0);
    const diamond=ctx.createLinearGradient(-8,-8,8,8);
    diamond.addColorStop(0,'#ffe0a0');diamond.addColorStop(.42,'#ae783a');diamond.addColorStop(1,'#55361d');
    ctx.beginPath();ctx.moveTo(-9,0);ctx.lineTo(0,-5);ctx.lineTo(9,0);ctx.lineTo(0,5);ctx.closePath();
    ctx.shadowColor='#120c08';ctx.shadowBlur=3;ctx.shadowOffsetY=2;ctx.fillStyle=diamond;ctx.fill();
    ctx.restore();
   }
  }
  function paintRotor() {
   const brass=brassFinish();
   disk(177,'#261810');ring(175,brass,5);
   for(let i=0;i<order.length;i++){
    const middle=i*SLICE-Math.PI/2, a=middle-SLICE/2, b=middle+SLICE/2, n=order[i];
    const colour=numberColour(n);
    const palette=colour==='Green'?['#244c36','#46875d']:colour==='Red'?['#5c1c20','#aa393c']:['#141719','#353333'];
    const paint=radial(0,0,97,174,[[0,palette[0]],[.4,palette[1]],[.75,palette[1]],[1,palette[0]]]);
    annulus(103,173,a,b,paint);
    annulus(104,136,a+.012,b-.012,'#0b08076f');
    ctx.save();ctx.rotate(a);
    ctx.beginPath();ctx.moveTo(104,0);ctx.lineTo(137,0);ctx.strokeStyle='#1c120c';ctx.lineWidth=4;ctx.stroke();
    ctx.beginPath();ctx.moveTo(105,-.8);ctx.lineTo(137,-.8);ctx.strokeStyle='#d2ad75';ctx.lineWidth=1.25;ctx.stroke();
    ctx.restore();
    ctx.save();ctx.rotate(middle);ctx.translate(154,0);ctx.rotate(Math.PI/2);
    ctx.font='700 15px Georgia';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#f1d297';ctx.fillText(n,0,0);
    ctx.restore();
   }
   ring(172.5,'#d09a56',1.2);ring(137,'#cbb286b0',1);ring(102,brass,3);
   disk(100,radial(-26,-48,6,100,[[0,'#93562e'],[.46,'#784428'],[.72,'#4e2b18'],[.9,'#241810'],[1,'#7f4e2b']]));
   ring(94,'#c583474d');ring(84,'#1c0d09',1.2);ring(70,'#c5834739',1);
   disk(45,radial(-15,-22,3,45,[[0,'#eed09a'],[.4,'#ad7840'],[.8,'#694320'],[1,'#291a0f']]));
   ring(42,'#eebc646b',1.3);
   for(let i=0;i<4;i++){
    ctx.save();ctx.rotate(i*Math.PI/2+Math.PI/4);
    const arm=ctx.createLinearGradient(0,-5,0,5);
    arm.addColorStop(0,'#ffe2a0');arm.addColorStop(.35,'#c19354');arm.addColorStop(1,'#5e3f20');
    ctx.fillStyle=arm;ctx.fillRect(8,-5,43,10);
    bez([[0,'#ffe0a0'],[.45,'#a97941'],[1,'#593818']],51,0,7);
    ctx.restore();
   }
   bez([[0,'#ffecb8'],[.29,'#dcaf62'],[.6,'#a6773c'],[.84,'#573719'],[1,'#24170d']],0,0,19,'#805124');
  }
  function prepareLayers() {
   if(layersAt===width)return;
   layersAt=width;
   cabinet.width=rotorLayer.width=width;
   cabinet.height=rotorLayer.height=height;
   ctx=cabinet.getContext('2d');
   ctx.setTransform(width/600,0,0,height/600,0,0);
   ctx.translate(300,289);ctx.scale(1,.895);
   paintCabinet();
   ctx=rotorLayer.getContext('2d');
   ctx.setTransform(width/600,0,0,height/600,width/2,height/2);
   paintRotor();
   ctx=main;
  }
  function draw(frame = rest, hit = -1) {
   size();
   prepareLayers();
   ctx.setTransform(width/600,0,0,height/600,0,0);ctx.clearRect(0,0,600,600);
   ctx.drawImage(cabinet,0,0,600,600);
   ctx.translate(300,289);ctx.scale(1,.895);
   ctx.save();ctx.rotate(frame.rotor);
   ctx.drawImage(rotorLayer,-300,-300,600,600);
   if(hit>=0){
    const centre=order.indexOf(hit)*SLICE-Math.PI/2;
    annulus(105,135,centre-SLICE*.44,centre+SLICE*.44,'#e7b25065');
   }
   ctx.restore();
   const x=Math.cos(frame.angle)*frame.radius, y=Math.sin(frame.angle)*frame.radius;
   ctx.beginPath();ctx.ellipse(x+3,y+4,9+frame.lift*.25,5.6,0,0,TAU);
   ctx.fillStyle='rgba(14,8,4,'+(.75-frame.lift*.04)+')';ctx.fill();
   bez([[0,'#fff3ca'],[.23,'#eadcbf'],[.52,'#c3ac88'],[.85,'#826a4f'],[1,'#413124']],x,y-frame.lift,7.8,'#574025');
  }

  function animate(n, onPhase, done, reduced) {
   const pocket=order.indexOf(n);
   if(reduced){draw(trajectory(DURATION,pocket),n);onPhase(3);done();return;}
   let started, last=-1;
   const tick=now=>{
    started??=now;
    const t=Math.min(DURATION,(now-started)/1000);
    const stage=t===DURATION?3:t>=6.6?2:t>=4.25?1:0;
    if(stage!==last){onPhase(stage);last=stage;}
    draw(trajectory(t,pocket),stage===3?n:-1);
    if(t<DURATION)window.requestAnimationFrame(tick);
    else done();
   };
   window.requestAnimationFrame(tick);
  }
  return {draw,animate};
 }
 return {create,trajectory,duration:DURATION};
})();
