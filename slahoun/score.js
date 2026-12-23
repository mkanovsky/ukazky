/* hudba a zvuky uličky: všechno skládané přímo v prohlížeči, žádná nahrávka */
(()=>{
let bus=null,lp=null,pad=null,rv=null,buzz=null,owner=null,next=0,step=0,want=0,on=false;
const BPM=74,S16=60/BPM/4,hz=m=>440*Math.pow(2,(m-69)/12);
function make(){if(!ac||owner==ac)return!!ac;owner=ac;on=false;const G=v=>{const g=ac.createGain();g.gain.value=v;return g};
 bus=G(0);lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=900;lp.connect(bus).connect(out);
 rv=ac.createConvolver();{const n=ac.sampleRate*2.6|0,b=ac.createBuffer(2,n,ac.sampleRate);for(let c=0;c<2;c++){const a=b.getChannelData(c);for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*Math.pow(1-i/n,2.6)}rv.buffer=b}
 const w=G(.5);rv.connect(w).connect(bus);
 // bzučení neonu
 buzz=G(0);buzz.connect(out);for(const[f,t,v]of[[100,'sawtooth',.5],[200.7,'square',.22],[3100,'sawtooth',.02]]){const o=ac.createOscillator(),g=G(v);o.type=t;o.frequency.value=f;o.connect(g).connect(buzz);o.start()}return true}
function v(f,t,d,type,vol,o={}){const q=ac.createOscillator(),g=ac.createGain(),F=ac.createBiquadFilter();q.type=type;q.frequency.setValueAtTime(f,t);if(o.to)q.frequency.exponentialRampToValueAtTime(o.to,t+(o.td||d));if(o.det)q.detune.value=o.det;F.type='lowpass';F.frequency.setValueAtTime(o.cut||6000,t);if(o.cut2)F.frequency.exponentialRampToValueAtTime(o.cut2,t+d);
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+(o.a||.006));g.gain.exponentialRampToValueAtTime(.0001,t+d);q.connect(F).connect(g);g.connect(o.dry||lp);if(o.wet){const w=ac.createGain();w.gain.value=o.wet;g.connect(w).connect(rv)}q.start(t);q.stop(t+d+.05)}
let nb=null,nbo=null;function n(t,d,vol,type,f,o={}){if(nbo!=ac){nbo=ac;nb=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const a=nb.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}
 const s=ac.createBufferSource(),q=ac.createBiquadFilter(),g=ac.createGain();s.buffer=nb;s.loop=true;q.type=type;q.frequency.setValueAtTime(f,t);if(o.to)q.frequency.exponentialRampToValueAtTime(o.to,t+d);q.Q.value=o.q||.7;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+(o.a||.003));g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(q).connect(g).connect(o.dry||lp);if(o.wet){const w=ac.createGain();w.gain.value=o.wet;g.connect(w).connect(rv)}s.start(t,Math.random());s.stop(t+d+.05)}
/* temná smyčka: čtyři akordy, zvonek, basa; mód 2 přidá pořádné bicí */
const CH=[[50,53,57,62],[50,53,57,60],[46,50,53,58],[45,49,52,57]],BL=[74,-1,-1,69,-1,-1,77,-1,76,-1,-1,69,-1,-1,72,-1, 74,-1,-1,69,-1,-1,65,-1,67,-1,69,-1,-1,-1,-1,-1, 70,-1,-1,65,-1,-1,74,-1,72,-1,-1,65,-1,-1,70,-1, 69,-1,-1,73,-1,-1,76,-1,79,-1,-1,76,-1,-1,73,-1];
function tick(s,t,mode){const bar=(s>>4)%4,q=s%16,C=CH[bar],bs=C[0]-12;
 if(q==0)for(const m of C)for(const d of[-7,7])v(hz(m),t,S16*17,'sawtooth',.042,{det:d,cut:520,cut2:1100,a:.5,wet:.5});
 const b=BL[s%64];if(b>0){v(hz(b),t,1.5,'triangle',.17,{wet:.9,cut:5000});v(hz(b)*2.01,t,.5,'sine',.055,{wet:.8});v(hz(b),t+S16*3,1,'triangle',.055,{wet:.9})}
 const k=mode>1?[0,6,10]:[0,10];if(k.includes(q)){const l=q==0?S16*5.5:S16*3;v(hz(bs)*2.6,t,l,'sine',mode>1?.62:.42,{to:hz(bs),td:.06,cut:1400});v(hz(bs),t,l,'triangle',mode>1?.26:.16,{cut:900});v(hz(bs+12),t,l*.8,'sawtooth',.12,{cut:900})}
 if(q==8){n(t,.24,mode>1?.42:.12,'bandpass',1700,{wet:.5,q:.5});if(mode>1){n(t,.12,.25,'highpass',4200);v(190,t,.12,'triangle',.3,{to:120})}}
 if(mode>1){if(q%2==0)n(t,.045,q%4?.075:.12,'highpass',8200);if(bar%2&&q>=12)n(t+S16/2,.04,.07,'highpass',8800);if(q==14)n(t,.22,.09,'highpass',7000)}
 else if(q%4==2)n(t,.04,.035,'highpass',8000)}
const alive=()=>typeof stage!='undefined'&&stage=='bankomat'&&!document.hidden;
function pump(){if(!ac||ac.state!='running'&&!(ac instanceof OfflineAudioContext))return;if(want&&alive()&&make()){if(!on){on=true;step=0;next=ac.currentTime+.06;bus.gain.cancelScheduledValues(0);bus.gain.setTargetAtTime(.85,ac.currentTime,.25)}if(next<ac.currentTime-.3)next=ac.currentTime+.05;while(next<ac.currentTime+.28){tick(step++,next,want);next+=S16}lp.frequency.setTargetAtTime(want>1?14000:2600,ac.currentTime,.12)}
 else if(on){on=false;bus.gain.cancelScheduledValues(0);bus.gain.setTargetAtTime(.0001,ac.currentTime,.22);buzz.gain.setTargetAtTime(0,ac.currentTime,.05)}}
setInterval(pump,90);
const N=()=>ac.currentTime+.02;
window.Score={BPM,beat:()=>on&&ac?(step-(next-ac.currentTime)/S16)/4:performance.now()/1000*BPM/60,
 play(m=1){if(!make())return;if(m==2&&want!=2)on=false;want=m;pump()},stop(){want=0;pump()},get mode(){return want},
 swell(){if(!make())return;const t=N();for(const[m,d]of[[26,0],[38,-8],[38,8],[45,4]])v(hz(m),t,5.6,'sawtooth',.13,{det:d,cut:120,cut2:900,a:3.4,dry:out});n(t,5.4,.10,'bandpass',300,{to:2600,a:4.4,q:.8,dry:out});v(73,t+.05,1.4,'sine',.5,{to:36,dry:out})},
 thunder(d=0){if(!make())return;const t=N()+d;n(t,.18,.8,'highpass',1800,{dry:out});n(t+.02,2.8,1.1,'lowpass',420,{to:60,dry:out});v(58,t,2.4,'sine',.6,{to:26,dry:out})},
 neon(o){if(!make())return;const t=N();buzz.gain.setTargetAtTime(o?.055:0,t,.008);if(o){n(t,.05,.35,'bandpass',3600,{dry:out});v(1900,t,.05,'square',.05,{to:300,dry:out})}},
 hush(){if(ac&&buzz)buzz.gain.setTargetAtTime(0,ac.currentTime,.4)},
 hit(){if(!make())return;const t=N();v(130,t,2.2,'sine',.9,{to:34,td:.25,dry:out});v(73,t,2,'triangle',.4,{cut:500,dry:out});n(t,1.6,.22,'lowpass',1800,{to:200,dry:out})},
 spark(k=1){if(!make())return;const t=N();for(let i=0;i<5+k*3;i++)n(t+i*.028+Math.random()*.02,.03,.5,'bandpass',2500+Math.random()*4000,{q:2,dry:out});buzz.gain.setValueAtTime(.12,t);buzz.gain.setTargetAtTime(0,t+.18,.05)},
 off(){if(!make())return;const t=N();v(420,t,1.5,'sawtooth',.22,{to:28,cut:1600,cut2:90,dry:out});n(t,.12,.7,'lowpass',900,{dry:out})},
 _tick:(s,t,m)=>{make();bus.gain.value=.62;lp.frequency.value=m>1?14000:2600;tick(s,t,m)}};
})();
