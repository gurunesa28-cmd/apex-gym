let sceneFrame=0,sceneObserver;
function initScene(id='scene'){
 cancelAnimationFrame(sceneFrame);
 if(sceneObserver)sceneObserver.disconnect();
 const canvas=document.getElementById(id);if(!canvas)return;
 const ctx=canvas.getContext('2d');let w=0,h=0;
 const resize=()=>{let r=canvas.getBoundingClientRect(),d=Math.min(window.devicePixelRatio||1,3);w=r.width;h=r.height;canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);ctx.setTransform(d,0,0,d,0,0)};
 sceneObserver=new ResizeObserver(resize);sceneObserver.observe(canvas);resize();
 const faces=[];
 function cylinder(x1,x2,r1,r2,n,base,phase=0){
  for(let j=0;j<n;j++){let a=j*2*Math.PI/n+phase,b=(j+1)*2*Math.PI/n+phase;
   faces.push({v:[[x1,r1*Math.cos(a),r1*Math.sin(a)],[x2,r2*Math.cos(a),r2*Math.sin(a)],[x2,r2*Math.cos(b),r2*Math.sin(b)],[x1,r1*Math.cos(b),r1*Math.sin(b)]],base})}
 }
 function cap(x,r,n,base,phase=0){let v=[];for(let j=0;j<n;j++){let a=j*2*Math.PI/n+phase;v.push([x,r*Math.cos(a),r*Math.sin(a)])}faces.push({v,base})}
 const steel=[153,162,186],dark=[53,54,69],edge=[91,91,117],accent=[170,151,255];
 cylinder(-1.18,1.18,.105,.105,32,steel);
 cylinder(-.65,.65,.12,.12,32,dark);
 for(let x=-.6;x<.63;x+=.048)cylinder(x,x+.012,.125,.125,24,steel);
 for(let sign of [-1,1]){
  function ring(a,b,r,s,n,c){cylinder(sign*a,sign*b,r,s,n,c,Math.PI/6)}
  ring(.68,.78,.18,.18,24,steel);
  for(let k=0;k<3;k++){
   let x=.78+k*.205,r=.61+(k===1?.045:0);
   ring(x,x+.035,r-.055,r,6,edge);
   ring(x+.035,x+.165,r,r,6,dark);
   ring(x+.165,x+.195,r,r-.055,6,edge);
   cap(sign*x,r-.055,6,dark,Math.PI/6);
   cap(sign*(x+.195),r-.055,6,edge,Math.PI/6);
   ring(x+.055,x+.069,r+.003,r+.003,6,accent);
  }
  ring(1.39,1.46,.22,.19,24,steel);
  cap(sign*1.46,.19,24,steel);
  cap(sign*1.465,.105,12,dark);
 }
 let pointerX=0,pointerY=0,followX=0,followY=0;
 const hero=canvas.closest('.hero');
 hero.addEventListener('pointermove',e=>{let r=hero.getBoundingClientRect();pointerX=(e.clientX-r.left-r.width*.72)/r.width;pointerY=(e.clientY-r.top-r.height*.5)/r.height});
 hero.addEventListener('pointerleave',()=>{pointerX=0;pointerY=0});
 function rotate(v,t){let [x,y,z]=v;let a=t*.52+.28*Math.sin(t*1.5)+followX*.9,b=.32*Math.cos(t*.9)+followY*.6,c=-.38+.20*Math.sin(t*1.15);
  let X=x*Math.cos(a)+z*Math.sin(a),Z=-x*Math.sin(a)+z*Math.cos(a);x=X;z=Z;
  let Y=y*Math.cos(b)-z*Math.sin(b);z=y*Math.sin(b)+z*Math.cos(b);y=Y;
  return [x*Math.cos(c)-y*Math.sin(c),x*Math.sin(c)+y*Math.cos(c),z]
 }
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let last=0;
 function draw(ms){if(!canvas.isConnected)return;if(ms-last<24&&!reduced){sceneFrame=requestAnimationFrame(draw);return}last=ms;let t=reduced?0:ms*.001;followX+=(pointerX-followX)*.09;followY+=(pointerY-followY)*.09;if(w&&h){
  ctx.clearRect(0,0,w,h);let scale=Math.min(w/3.35,h/2.05),cx=w*.5,cy=h*.47+Math.sin(t*2)*h*.025;
  // Rotating light halo and drifting particles behind the mesh.
  ctx.save();ctx.translate(cx,h*.47);
  let halo=ctx.createRadialGradient(0,0,0,0,0,w*.48);halo.addColorStop(0,'rgba(154,120,255,.24)');halo.addColorStop(1,'rgba(125,80,255,0)');ctx.fillStyle=halo;ctx.fillRect(-w*.48,-w*.48,w*.96,w*.96);
  for(let j=0;j<3;j++){ctx.save();ctx.rotate(-.5+j*.55+Math.sin(t*.5)*.2);ctx.scale(1,.40);ctx.strokeStyle='rgba(186,162,255,'+(.30-j*.055)+')';ctx.lineWidth=1.2;ctx.setLineDash([22,10,3,10]);ctx.lineDashOffset=t*(j%2?32:-32);ctx.beginPath();ctx.arc(0,0,w*(.28+j*.075),0,Math.PI*2);ctx.stroke();ctx.restore()}
  ctx.restore();
  for(let j=0;j<36;j++){let a=j*2.399+t*(.09+(j%3)*.025),r=.20+((j*37)%29)/100,x=cx+Math.cos(a)*w*r,y=h*.48+Math.sin(a)*h*r*.85;ctx.fillStyle='rgba(210,197,255,'+(.25+.4*(.5+.5*Math.sin(t*2+j)))+')';ctx.beginPath();ctx.arc(x,y,j%4===0?1.6:.8,0,Math.PI*2);ctx.fill()}
  ctx.save();ctx.translate(cx,h*.79);ctx.scale(1,.24);
  let g=ctx.createRadialGradient(0,0,0,0,0,w*.43);g.addColorStop(0,'rgba(5,4,18,.65)');g.addColorStop(1,'rgba(5,4,18,0)');ctx.fillStyle=g;ctx.fillRect(-w*.45,-w*.45,w*.9,w*.9);ctx.restore();
  ctx.save();ctx.strokeStyle='rgba(177,157,255,.22)';ctx.lineWidth=1;
  for(let r of [.29,.39,.48]){ctx.beginPath();ctx.ellipse(cx,h*.78,w*r,h*r*.23,0,0,Math.PI*2);ctx.stroke()}ctx.restore();
  let list=faces.map(f=>{let v=f.v.map(p=>rotate(p,t));return {...f,v,z:v.reduce((s,p)=>s+p[2],0)/v.length}}).sort((a,b)=>a.z-b.z);
  for(let f of list){let v=f.v,A=v[0],B=v[1],C=v[2],u=B.map((n,i)=>n-A[i]),q=C.map((n,i)=>n-A[i]);
   let n=[u[1]*q[2]-u[2]*q[1],u[2]*q[0]-u[0]*q[2],u[0]*q[1]-u[1]*q[0]];let len=Math.hypot(...n)||1;n=n.map(x=>x/len);
   let light=Math.abs(n[0]*(-.32)+n[1]*(-.62)+n[2]*.68);
   let spec=Math.pow(Math.abs(n[0]*(-.15)+n[1]*(-.38)+n[2]*.91),20);
   let col=f.base.map((c,i)=>Math.min(255,Math.round(c*(.42+light*.75)+spec*(i===2?65:47))));
   ctx.beginPath();v.forEach((p,i)=>{let k=5/(5-p[2]),x=cx+p[0]*scale*k,y=cy+p[1]*scale*k;i?ctx.lineTo(x,y):ctx.moveTo(x,y)});ctx.closePath();ctx.fillStyle='rgb('+col.join(',')+')';ctx.fill();ctx.strokeStyle=ctx.fillStyle;ctx.lineWidth=.65;ctx.stroke()
  }
 }sceneFrame=requestAnimationFrame(draw)}
 sceneFrame=requestAnimationFrame(draw)
}

