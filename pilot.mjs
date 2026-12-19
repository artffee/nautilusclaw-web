// Orthographic projection of jointed arms, head, eyes and fittings. Positive z faces the viewer.
export function pilot(host,state){
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
 if(!ctx)return;
 canvas.width=canvas.height=600;canvas.setAttribute('aria-hidden','true');host.append(canvas);
 let yaw=0,target=0,start=0,last=0,frame,smile=0,tilt=0;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const tau=Math.PI*2;
 function draw(ms){
  if(!host.classList.contains('model')||!host.isConnected||document.hidden)return;
  if(ms-last<50&&!reduced.matches){frame=requestAnimationFrame(draw);return}
  last=ms;const t=reduced.matches?0:ms*.001;
  yaw+=(target-yaw)*(reduced.matches?1:.22);
  const a=yaw+.115*Math.sin(t*1.35),c=Math.cos(a),s=Math.sin(a);
  const col=['#e77836','#1aacab','#ab77ed'][state.color];
  ctx.setTransform(2,0,0,2,300,292);ctx.clearRect(-150,-150,300,300);
  ctx.translate(0,Math.sin(t*2)*4);ctx.rotate(tilt);
  const shapes=[];
  function ball(x,y,z,r,color,h=1){let u=x*c+z*s,d=z*c-x*s;shapes.push({u,y,d,r,color,h})}
  for(let k=0;k<8;k++){
   let p=tau*k/8+.38;
   for(let j=0;j<=16;j++){
    const f=j/16,rad=36+f*72,angle=p+f*.23*Math.sin(t*2+k);
    ball(rad*Math.cos(angle),39+f*93-65*f**4+f*7*Math.sin(t*2+k)+rad*.12*Math.sin(angle),rad*Math.sin(angle),14-6*f,j%4===0?'#fac978':col)
   }
  }
  ball(0,-15,0,83,col,.92);ball(0,-101,0,5,'#eec882',4);ball(0,-118,0,10,'#7effe2');
  for(let k of [-1,1])ball(k*79,-13,0,13,'#edb75d',1.45);
  ball(0,-15,60,72,'#e5af5d',.72);ball(0,-15,65,68,'#092635',.69);
  const blink=t%4.2<.14&&t!==0;
  for(let k of [-1,1]){ball(k*31,-19,88,10,'#52fce5',blink?.15:1.55);if(!blink)ball(k*31-2,-26,92,3,'#ffffff');ball(k*45,2,85,6,'#ff977c',.4)}
  for(let j=-9;j<=9;j++)ball(j*1.5,12-(j/9)**2*(smile?11:6),92,2.1,'#93ffed',host.classList.contains('talk')?2+Math.sin(t*17):1);
  if(state.hat===1){ball(0,-89,28,58,'#fff2cb',.38);ball(0,-77,52,54,'#103b53',.18);ball(0,-89,79,8,'#eab059')}
  if(state.hat===2)for(let k=0;k<5;k++)ball(12*Math.cos(k*tau/5),-118+12*Math.sin(k*tau/5),4,7,'#ffd85d');
  for(const {u,y,d,r,color,h} of shapes.sort((a,b)=>a.d-b.d)){
   if(d<0&&y<40&&Math.hypot(u,y+15)<74&&r<75)continue;
   ctx.save();ctx.translate(u,y);ctx.scale(1,h);
   const g=ctx.createRadialGradient(-r*.36,-r*.45,0,0,0,r);
   g.addColorStop(0,color==='#092635'?'#235667':'#fff8db');g.addColorStop(.38,color);g.addColorStop(.76,color);g.addColorStop(1,color==='#092635'?'#031d27':'#533729');
   ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,r,0,tau);ctx.fill();ctx.restore()
  }
  if(!reduced.matches)frame=requestAnimationFrame(draw)
 }
 function refresh(){cancelAnimationFrame(frame);last=-100;draw(performance.now())}
 host.addEventListener('pointermove',e=>{let b=host.getBoundingClientRect();target=((e.clientX-b.left)/b.width-.5)*1.25;if(reduced.matches)refresh()});
 host.addEventListener('pointerleave',()=>{target=0;if(reduced.matches)refresh()});
 host.addEventListener('click',()=>{target=target>0?-.38:.38;refresh()});
 document.addEventListener('visibilitychange',refresh);window.addEventListener('pageshow',refresh);reduced.addEventListener('change',refresh);
 new MutationObserver(()=>{smile=host.classList.contains('happy');tilt=host.classList.contains('think')?-.13:0;refresh()}).observe(host,{attributes:true,attributeFilter:['class']});
 host.classList.add('model');refresh();return refresh
}
