/* ---- FX: celoobrazovkové efekty – rázová vlna, jiskry, zlaté mince, záblesk, otřes, basový drop ---- */
(function(){
const cv=document.createElement('canvas');cv.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:99999';document.body.append(cv);
const c=cv.getContext('2d');let W=0,H=0,dpr=1,parts=[],rings=[],flash=0,run=false,last=0;
function size(){dpr=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;c.setTransform(dpr,0,0,dpr,0,0)}addEventListener('resize',size);size();
const R=Math.random;
// mince předkreslené do sprite
const coin=(()=>{const s=document.createElement('canvas');s.width=s.height=96;const g=s.getContext('2d'),gr=g.createRadialGradient(36,32,6,48,48,46);gr.addColorStop(0,'#fff6c8');gr.addColorStop(.35,'#ffd24a');gr.addColorStop(.8,'#c8860c');gr.addColorStop(1,'#6b3f00');
 g.fillStyle=gr;g.beginPath();g.arc(48,48,44,0,7);g.fill();g.strokeStyle='#7a4a00';g.lineWidth=4;g.beginPath();g.arc(48,48,34,0,7);g.stroke();g.fillStyle='#7a4a00';g.font='900 46px Arial';g.textAlign='center';g.textBaseline='middle';g.fillText('$',48,51);return s})();
function snd(big){const a=typeof ac!='undefined'?ac:null;if(!a)return;const dst=(typeof out!='undefined'&&out)||a.destination;try{const t=a.currentTime,o=a.createOscillator(),g=a.createGain();o.type='sine';o.frequency.setValueAtTime(big?160:220,t);o.frequency.exponentialRampToValueAtTime(28,t+(big?1.1:.6));g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(big?.9:.5,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+(big?1.6:.8));o.connect(g).connect(dst);o.start(t);o.stop(t+1.7)}catch{}
 window.noise?.(big?.9:.4,big?.5:.35,big?180:700);if(big)[1046,1318,1568,2093].forEach((f,i)=>window.tone?.(f,.08+i*.07,.5,'triangle',.08))}
function shake(k){const el=document.body;el.animate([{transform:'translate(0,0)'},...Array.from({length:8},(_,i)=>({transform:`translate(${(R()-.5)*k*(1-i/8)}px,${(R()-.5)*k*(1-i/8)}px)`})),{transform:'translate(0,0)'}],{duration:520,easing:'ease-out'})}
function boom(x=W/2,y=H/2,o={}){const big=o.big!==false,n=big?1:.5;
 rings.push({x,y,r:0,v:Math.max(W,H)*1.6,a:1,col:o.col||'255,210,90'});if(big)rings.push({x,y,r:0,v:Math.max(W,H)*.9,a:.8,col:'255,60,40'});
 for(let i=0;i<220*n;i++){const a=R()*7,s=(200+R()*900)*(big?1:.6);parts.push({k:'s',x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-200,l:0,L:.5+R()*.9,w:1+R()*2.5,h:30+R()*25})}
 for(let i=0;i<(big?70:24);i++){const a=-Math.PI/2+(R()-.5)*2.4,s=300+R()*800;parts.push({k:'c',x:x+(R()-.5)*40,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:0,L:3+R()*1.5,r:R()*6,vr:(R()-.5)*14,z:10+R()*16,f:R()*6})}
 if(big)for(let i=0;i<60;i++)parts.push({k:'c',x:R()*W,y:-40-R()*H*.8,vx:(R()-.5)*80,vy:100+R()*200,l:0,L:4,r:R()*6,vr:(R()-.5)*10,z:8+R()*14,f:R()*6});
 flash=big?1:.5;snd(big);shake(big?22:10);navigator.vibrate?.(big?[30,30,90,40,200]:[25,20,60]);if(!run){run=true;last=performance.now();requestAnimationFrame(step)}}
function step(t){const dt=Math.max(0,Math.min(.05,(t-last)/1000));last=t;c.clearRect(0,0,W,H);
 if(flash>0){c.fillStyle=`rgba(255,240,200,${flash*.55})`;c.fillRect(0,0,W,H);flash=Math.max(0,flash-dt*2.5)}
 c.globalCompositeOperation='lighter';
 for(const g of rings){g.r+=g.v*dt;g.v*=1-dt*1.8;g.a-=dt*1.1;if(g.a<=0)continue;c.strokeStyle=`rgba(${g.col},${g.a})`;c.lineWidth=18*g.a+2;c.beginPath();c.arc(g.x,g.y,g.r,0,7);c.stroke();c.lineWidth=60*g.a;c.strokeStyle=`rgba(${g.col},${g.a*.15})`;c.stroke()}
 rings=rings.filter(g=>g.a>0);
 for(const p of parts){p.l+=dt;if(p.k!='s')continue;p.vy+=900*dt;p.vx*=1-dt*2;p.vy*=1-dt*1.2;p.x+=p.vx*dt;p.y+=p.vy*dt;const a=Math.max(0,1-p.l/p.L),sp=Math.hypot(p.vx,p.vy)||1;
  c.strokeStyle=`rgba(255,${180+60*a|0},${80*a|0},${a})`;c.lineWidth=p.w;c.beginPath();c.moveTo(p.x,p.y);c.lineTo(p.x-p.vx/sp*p.h*a,p.y-p.vy/sp*p.h*a);c.stroke()}
 c.globalCompositeOperation='source-over';
 for(const p of parts){if(p.k!='c')continue;p.vy+=1100*dt;p.vx*=1-dt*.6;p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=p.vr*dt;const a=Math.min(1,(p.L-p.l)*2);if(a<=0)continue;
  const sx=Math.abs(Math.cos(p.r+p.f));c.globalAlpha=a;c.save();c.translate(p.x,p.y);c.scale(Math.max(.12,sx),1);c.drawImage(coin,-p.z,-p.z,p.z*2,p.z*2);if(sx>.85){c.globalCompositeOperation='lighter';c.fillStyle='rgba(255,255,220,.5)';c.beginPath();c.arc(-p.z*.3,-p.z*.3,p.z*.25,0,7);c.fill()}c.restore()}
 c.globalAlpha=1;parts=parts.filter(p=>p.l<p.L&&p.y<H+80);
 if(parts.length||rings.length||flash>0)requestAnimationFrame(step);else{run=false;c.clearRect(0,0,W,H)}}
window.FX={boom};
})();
