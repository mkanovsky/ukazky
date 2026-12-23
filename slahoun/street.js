/* Ulička ve 3D (three.js). Když WebGL nejde, zůstane bankomat z HTML. */
(()=>{
if(!window.THREE)return;
const T3=THREE;let gl;
if(!window.ALLEY)return;
try{gl=new T3.WebGLRenderer({antialias:true,powerPreference:'high-performance'})}catch{return}
if(!gl.getContext())return;
const atm=$('atm'),cv=gl.domElement;cv.id='gl3';atm.insertBefore(cv,$('wall').nextSibling);
gl.setPixelRatio(Math.min(devicePixelRatio||1,1.75));gl.outputEncoding=T3.sRGBEncoding;gl.toneMapping=T3.ACESFilmicToneMapping;gl.toneMappingExposure=.86;gl.shadowMap.enabled=true;gl.shadowMap.type=T3.PCFSoftShadowMap;
const scene=new T3.Scene();scene.background=new T3.Color('#07040a');scene.fog=new T3.FogExp2('#0b0608',.085);
const cam=new T3.PerspectiveCamera(38,1,.12,40);
const cnv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c};
const tex=(c,srgb=true)=>{const t=new T3.CanvasTexture(c);if(srgb)t.encoding=T3.sRGBEncoding;t.anisotropy=16;return t};let plN=0;

/* ---- míry bankomatu: 1 em = 9 mm, jako v HTML verzi ---- */
const EM=.009,BW=.9,BH=129.5*EM,BASE=.45,TOP=BASE+BH,FZ=.25;
const ex=e=>(e-50)*EM,ey=e=>TOP-(e-16.5)*EM;

/* ---- světlo pro odlesky: červený neon, teplá lampa, modrá ulice ---- */
{const pm=new T3.PMREMGenerator(gl),es=new T3.Scene();es.background=new T3.Color('#050304');
 const q=(w,h,c,x,y,z,ry=0)=>{const m=new T3.Mesh(new T3.PlaneGeometry(w,h),new T3.MeshBasicMaterial({color:c,side:T3.DoubleSide}));m.position.set(x,y,z);m.rotation.y=ry;es.add(m)};
 q(4,.8,'#ff1c2a',0,3,2);q(1.4,1.4,'#c89060',-2,4,1);q(1.5,4,'#2850c0',5,1,0,-Math.PI/2);q(6,6,'#0c0809',0,-3,0);q(4,1,'#3a3236',0,2,6,Math.PI);
 scene.environment=pm.fromScene(es,.04).texture;pm.dispose()}

const v3=(x,y,z)=>new T3.Vector3(x,y,z);

/* ---- ulička a bankomat z Blenderu: každé světlo má vlastní upečenou vrstvu, takže jde zapínat, blikat a zhasnout ---- */
const un=(s,K)=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<u.length;i++)u[i]=b.charCodeAt(i);return new K(u.buffer)};
function geo(o){const g=new T3.BufferGeometry(),f=(a,k,n)=>{const r=new Float32Array(a.length);for(let i=0;i<r.length;i++)r[i]=k(a[i]);return new T3.BufferAttribute(r,n)};g.setAttribute('position',f(un(o.p,Int16Array),v=>v*o.s,3));g.setAttribute('normal',f(un(o.n,Int8Array),v=>v/127,3));g.setAttribute('color',f(un(o.c,Uint8Array),v=>(v/255)**2,3));g.setAttribute('uv',f(un(o.u,Uint16Array),v=>v/65535,2));const k=un(o.k,Uint8Array),q=new Float32Array(k.length);for(let i=0;i<k.length;i++)q[i]=i%2?k[i]/100:k[i];g.setAttribute('kg',new T3.BufferAttribute(q,2));g.setIndex(new T3.BufferAttribute(un(o.i,Uint16Array),1));return g}
const TLd=new T3.TextureLoader(),ld=(f,rep)=>{const t=TLd.load(f);t.anisotropy=8;if(rep)t.wrapS=t.wrapT=T3.RepeatWrapping;return t},V4=(x=0,y=0,z=0)=>new T3.Vector3(x,y,z);
/* potisk bankomatu: popisky kláves, samolepky, svítící hlava */
const dcC=cnv(1024,1456,(c,W,H)=>{const X=x=>(x+.5)*W,Y=y=>(TOP+.18-y)/1.456*H,PX=W;c.textAlign='center';c.textBaseline='middle';
 const KP=['1','2','3','X','4','5','6','<','7','8','9','$','*','0','#','OK'];KP.forEach((t,i)=>{const cc=i%4,r=i/4|0,x=X(ex(11+cc*8.325+3.55)),y=Y(ey(90.5+r*7.3+3));c.font=`800 ${t.length>1?26:34}px Tahoma,Verdana,sans-serif`;c.fillStyle=i==3||i==7||i==11||i==15?'#fff':'#0c0c0e';c.fillText(t,x,y+1)});
 const stk=(t,x,y,a,bg,fg,sz)=>{c.save();c.translate(X(x),Y(y));c.rotate(a);c.font=`900 ${sz}px "Saira Extra Condensed",Impact`;const w=c.measureText(t).width+22;c.fillStyle=bg;c.fillRect(-w/2,-sz*.68,w,sz*1.25);c.fillStyle=fg;c.fillText(t,0,sz*.03);c.restore()};
 stk('SOON',.30,ey(139),.14,'#ffd24a','#111',46);stk('$ EP',-.33,ey(140),-.1,'#d11a26','#fff',38);['$CARD','EP','24/7'].forEach((t,i)=>stk(t,ex(58+i*13.5),ey(91.2),0,['#0d0d10','#ffd24a','#e9e6df'][i],['#fff','#111','#b0141e'][i],20));
 stk('NEEDU',-.30,.26,-.09,'#ece7df','#111',38);stk('POPOUT',.02,.22,.06,'#3d6bff','#fff',38);stk('PKMELO',.30,.27,-.05,'#111','#ece7df',38);
 c.save();c.translate(X(-.06),Y(ey(131.5)));c.rotate(-.05);c.font='78px "Permanent Marker",Impact,sans-serif';c.fillStyle='#c4141f';c.fillText('$LAHOUN',0,0);c.restore();
 const r=rng(7);c.strokeStyle='#ffffff30';c.lineWidth=1.4;for(let i=0;i<46;i++){const x=r()*W,y=Y(BASE+r()*.72);c.beginPath();c.moveTo(x,y);c.lineTo(x+(r()-.5)*90,y+(r()-.5)*26);c.stroke()}
 c.fillStyle='#fff';c.font='italic 900 128px "Saira Extra Condensed",Impact,sans-serif';c.fillText('$LAHOUN',W/2,Y(TOP+.072));c.shadowBlur=0});
const dcT=tex(dcC);
const LWS={lamp:1,neon:1,head:1,scr:1,side:1,amb:1},SL=o=>[V4(ALLEY.s[o+'lamp'],ALLEY.s[o+'neon'],ALLEY.s[o+'head']),V4(ALLEY.s[o+'scr'],ALLEY.s[o+'side'],ALLEY.s[o+'amb'])];
const UW={w0:{value:V4(1,1,1)},w1:{value:V4(1,1,1)},bo:{value:0},pa:{value:V4(0,1,2)},ca:{value:V4()},pb:{value:V4(0,1,2)},cb:{value:V4()},tb:{value:ld('tb.webp',1)},tn:{value:ld('tbn.webp',1)},ta:{value:ld('ta.webp',1)},dc:{value:dcT},win:{value:1}};
const amat=(o,f)=>{const s=SL(o);return new T3.ShaderMaterial({uniforms:{...UW,t0:{value:ld(f+'0.webp')},t1:{value:ld(f+'1.webp')},s0:{value:s[0]},s1:{value:s[1]}},vertexColors:true,vertexShader:'attribute vec2 kg;varying vec3 P,N,C;varying vec2 u,k;void main(){P=position;N=normal;C=color;u=uv;k=kg;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`uniform sampler2D t0,t1,tb,tn,ta,dc;uniform vec3 s0,s1,w0,w1,pa,ca,pb,cb;uniform float bo,win;varying vec3 P,N,C;varying vec2 u,k;
 vec3 lin(vec3 c){return pow(c,vec3(2.2));}
 float sp(vec3 n,vec3 v,vec3 l,float e){return pow(max(0.,dot(n,normalize(v+l))),e);}
 void main(){vec3 n=normalize(N),g=n,a=C;float K=k.x,gl=k.y,em=0.;vec3 E=vec3(0.);
  if(K>.5&&K<1.5||K>4.5&&K<5.5){vec2 q=K<2.?vec2(P.x,P.y)/1.28:vec2(P.z*sign(-N.x),P.y)/1.28;a=lin(texture2D(tb,q).rgb)/2.2;vec3 m=texture2D(tn,q).rgb*2.-1.;vec3 T=K<2.?vec3(1.,0.,0.):vec3(0.,0.,sign(-N.x));n=normalize(T*m.x+vec3(0.,1.,0.)*m.y+g*max(m.z,.3));gl=.30+.35*smoothstep(.5,.9,m.z)*(1.-smoothstep(.6,3.4,P.y));a*=1.-.35*smoothstep(1.4,.0,P.y);}
  else if(K>1.5&&K<2.5){a=lin(texture2D(ta,P.xz/2.1).rgb)/2.2;gl=.35;}
  else if(K>5.5&&K<6.5){vec2 q=vec2(P.x+2.75,P.y-1.58);float bl=smoothstep(.25,.45,abs(fract(q.y*17.)-.5));float sh=smoothstep(.17,.13,length((q-vec2(.66,.38))*vec2(1.,.62)))+smoothstep(.085,.065,length(q-vec2(.66,.66)));E=vec3(1.,.55,.20)*(.10+.62*bl)*(1.-.72*min(sh,1.))*win*(.75+.5*q.y);a=vec3(.02);}
  if(P.z>.0&&N.z>.6&&abs(P.x)<.5&&P.y<1.79&&K!=2.){vec4 d=texture2D(dc,vec2(P.x+.5,(P.y-.3395)/1.456));if(K>6.5){E=mix(vec3(.95,.045,.07),vec3(1.,.90,.86),d.a)*w0.z*.95;a=vec3(.03);}else if(P.z>.20||P.y<.45)a=mix(a,lin(d.rgb),d.a);}
  vec3 x=texture2D(t0,u).rgb,y=texture2D(t1,u).rgb;x=x*x*s0*w0;y=y*y*s1*w1;vec3 v=normalize(cameraPosition-P);
  vec3 lp=normalize(vec3(-.35,2.97,.62)-P),ln=normalize(vec3(clamp(P.x,-.6,.6),2.43,-.24)-P),lh=normalize(vec3(clamp(P.x,-.4,.4),1.70,.34)-P),ls=normalize(vec3(3.,2.6,5.9)-P);
  float bl=clamp((dot(n,lp)+.25)/(max(dot(g,lp),0.)+.25),.2,2.2),bn=clamp((dot(n,ln)+.35)/(max(dot(g,ln),0.)+.35),.2,2.2),bs=clamp((dot(n,ls)+.2)/(max(dot(g,ls),0.)+.2),.2,2.);
  const vec3 cl=vec3(1.,.70,.40),cn=vec3(1.,.075,.12),ch=vec3(1.,.50,.44),cs=vec3(.55,.78,1.),cd=vec3(.30,.42,1.),cm=vec3(.34,.38,.66);
  vec3 I=cl*x.r*bl*5.6+cn*x.g*bn*3.4+ch*x.b*2.5+cs*y.r*3.+cd*y.g*bs*1.05+cm*y.b*(.25+bo*(.6+.8*max(0.,dot(n,normalize(vec3(-.4,.7,.6))))));
  vec3 da=pa-P,db=pb-P;I+=ca*max(0.,dot(n,normalize(da)))/(.6+dot(da,da))+cb*max(0.,dot(n,normalize(db)))/(.6+dot(db,db));
  vec3 c=a*I;gl=min(gl,.62);float e=mix(12.,90.,gl),G=gl*gl*(1.+gl*2.);
  c+=G*(cl*x.r*sp(n,v,lp,e)*2.6+cn*x.g*sp(n,v,ln,e)*2.2+ch*x.b*sp(n,v,lh,e)*.9+cd*y.g*sp(n,v,ls,e*.6)*1.3+ca*sp(n,v,normalize(da),e)*.10+cb*sp(n,v,normalize(db),e)*.10);
  vec3 r=reflect(-v,n);float fr=.04+.55*pow(1.-max(dot(n,v),0.),4.);c+=gl*fr*(cm*y.b*.5*smoothstep(-.1,.8,r.y)+cn*w0.y*.35*smoothstep(.5,1.,dot(r,ln))+cd*y.g*.5*smoothstep(.2,1.,dot(r,ls)));
  c+=E;c*=smoothstep(6.4,4.6,P.z);gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <encodings_fragment>
 }`})};
const roomM=new T3.Mesh(geo(ALLEY.E),amat('E','al_e')),atmM=new T3.Mesh(geo(ALLEY.A),amat('A','al_a'));for(const m of[roomM,atmM]){m.frustumCulled=false;m.raycast=()=>{};scene.add(m)}
const M=o=>new T3.MeshStandardMaterial(o),dark=M({color:'#1a1b1f',roughness:.45,metalness:.6});
/* neviditelné tělo jen pro klikání (stejné rozměry jako dřív) */
const body=new T3.Mesh(new T3.BoxGeometry(BW,BH,.5),new T3.MeshBasicMaterial());body.position.set(0,BASE+BH/2,FZ-.25);body.visible=false;scene.add(body);const sign=new T3.Mesh(new T3.BoxGeometry(BW+.04,.19,.3),body.material);sign.position.set(0,TOP+.085,FZ-.1);sign.visible=false;scene.add(sign);body.updateMatrixWorld();sign.updateMatrixWorld();
{const dm=new T3.Mesh(new T3.SphereGeometry(.055,24,14,0,Math.PI*2,0,Math.PI/2),M({color:'#0a0a0c',roughness:.05,metalness:.9}));dm.rotation.x=Math.PI;dm.position.set(.36,TOP-.022,FZ+.06);scene.add(dm);const led2=new T3.Mesh(new T3.SphereGeometry(.007,8,6),new T3.MeshBasicMaterial({color:'#ff1010',toneMapped:false}));led2.position.set(.36,TOP-.052,FZ+.105);scene.add(led2);window.__led2=led2}
/* displej je zapuštěný v rámu */
const scrC=cnv(690,540,()=>{});const st=tex(scrC);const scr=new T3.Mesh(new T3.PlaneGeometry(69*EM,54*EM),new T3.MeshBasicMaterial({map:st,toneMapped:false,color:'#e6e6e6'}));scr.position.set(0,ey(51.5),FZ-.012);scr.userData.a='scr';scene.add(scr);
/* světla pro živé věci (kočka, parta, bankovky) – kopírují upečené vrstvy */
const lamp=new T3.SpotLight('#ffc98f',16,9,.80,.6,1.6);lamp.position.set(-.35,2.97,.62);lamp.target.position.set(0,.4,.75);lamp.castShadow=true;lamp.shadow.mapSize.set(1024,1024);lamp.shadow.bias=-.0006;scene.add(lamp,lamp.target);
const neon=new T3.PointLight('#ff5a50',2.2,4,2);neon.position.set(0,TOP+.1,FZ+.35);scene.add(neon);const glow=new T3.PointLight('#bcd8ff',.7,2.2,2);glow.position.set(0,ey(51.5),FZ+.45);scene.add(glow);
const bolt=new T3.DirectionalLight('#c9d6ff',0);bolt.position.set(-3,6,4);scene.add(bolt);let boltT=performance.now()+6000,boltQ=[];const rim=new T3.DirectionalLight('#5d84ff',.8);rim.position.set(4,2,2);scene.add(rim);const hemi=new T3.HemisphereLight('#5a4a72','#1a0c10',.34);scene.add(hemi);
const shG=new T3.Mesh(new T3.PlaneGeometry(6,5),new T3.ShadowMaterial({opacity:.5}));shG.rotation.x=-Math.PI/2;shG.position.set(0,.010,2.2);shG.receiveShadow=true;shG.raycast=()=>{};scene.add(shG);
{const b=new T3.Mesh(new T3.SphereGeometry(.055,20,12),new T3.MeshBasicMaterial({color:'#ffe0b0',toneMapped:false}));b.position.set(-.35,2.975,.62);scene.add(b);window.__lb=b}
let msg=null,bgI=null;function screen(){const im=$('os').style.backgroundImage.match(/url\("?(.*?)"?\)$/);if(im){const i=new Image();i.onload=()=>{bgI=i;drawScr(performance.now())};i.src=im[1]}else drawScr(performance.now())}
function hand(c,x,y,s){c.save();c.translate(x,y);c.scale(s,s);c.fillStyle='#fff';c.strokeStyle='#111';c.lineWidth=3;c.beginPath();c.moveTo(-8,0);c.lineTo(-8,-46);c.arc(0,-46,8,Math.PI,0);c.lineTo(8,-10);c.lineTo(8,-18);c.arc(15,-18,7,Math.PI,0);c.lineTo(22,-10);c.arc(28,-12,6,Math.PI,0);c.lineTo(34,-4);c.arc(39,-4,5,Math.PI,0);c.lineTo(44,24);c.quadraticCurveTo(42,46,18,48);c.lineTo(0,48);c.quadraticCurveTo(-18,46,-26,22);c.lineTo(-30,6);c.quadraticCurveTo(-30,-4,-20,0);c.closePath();c.fill();c.stroke();c.restore()}
let glitch=0,powerUp=0,boot=1;/* boot: 0 = zhasnutý displej, 0–1 = naskakuje, 1 = běží */
function drawBoot(c,W,H){c.fillStyle='#020304';c.fillRect(0,0,W,H);if(boot<=0){st.needsUpdate=true;return}const u=boot;if(u<.14){const k=u/.14;c.fillStyle='#dfeaff';c.fillRect(W/2*(1-k),H/2-2,W*k,4);st.needsUpdate=true;return}
 c.fillStyle='#04060c';c.fillRect(0,0,W,H);c.save();c.translate(W/2,H*.40);c.scale(1.9,1.9);c.translate(-50,-60);c.lineCap='square';c.strokeStyle='#d11a26';c.lineWidth=15;c.stroke(path$());c.lineWidth=8;c.stroke(new Path2D('M50 2V118'));c.restore();c.strokeStyle='#8f97a8';c.lineWidth=3;c.strokeRect(W*.3,H*.78,W*.4,26);const n=Math.floor((u-.14)/.86*11);for(let i=0;i<n;i++){c.fillStyle='#d11a26';c.fillRect(W*.3+6+i*(W*.4-10)/11,H*.78+5,(W*.4-10)/11-5,16)}c.fillStyle='#0004';for(let y=0;y<H;y+=6)c.fillRect(0,y,W,2);st.needsUpdate=true}
function drawScr(t){const c=scrC.getContext('2d'),W=690,H=540;if(boot<1){drawBoot(c,W,H);return}if(bgI)c.drawImage(bgI,0,0,W,H);else{c.fillStyle='#432';c.fillRect(0,0,W,H)}
 if(msg){c.fillStyle='#0b0c12e8';c.fillRect(0,0,W,H);c.fillStyle='#f1ece6';c.font='700 34px "Lucida Console",Consolas,monospace';c.textAlign='center';msg.split('\n').forEach((l,i,a)=>c.fillText(l,W/2,H/2+(i-(a.length-1)/2)*46))}
 else{c.fillStyle='#0006';c.fillRect(0,0,W,H);const k=(t%1600)/1600,cx=W/2,cy=H*.44;
  for(let i=0;i<3;i++){const u=(k+i/3)%1;c.strokeStyle=`rgba(255,80,70,${(1-u)*.9})`;c.lineWidth=6;c.beginPath();c.arc(cx,cy,30+u*130,0,7);c.stroke()}
  const tap=k<.15?1-k/.15*.25:k<.3?.75+(k-.15)/.15*.25:1;c.fillStyle='#ff3b30';c.beginPath();c.arc(cx,cy,22*(1.2-tap*.3),0,7);c.fill();hand(c,cx+26,cy+70*tap-6,1.5);
  const g=c.createLinearGradient(0,H*.72,0,H);g.addColorStop(0,'#c8151f');g.addColorStop(1,'#7a0810');c.fillStyle=g;c.fillRect(0,H*.74,W,H*.26);
  if((t%1000)<720){c.fillStyle='#fff';c.font='900 76px "Saira Extra Condensed",Impact,sans-serif';c.textAlign='center';c.textBaseline='middle';c.shadowColor='#fff';c.shadowBlur=14;{const tx='DOTKNI SE DISPLEJE',m=c.measureText(tx).width,k=Math.min(1,600/m);c.save();c.translate(W/2,H*.87);c.scale(k,1);c.fillText(tx,0,0);c.restore()};c.shadowBlur=0}}
 if(glitch>0){for(let i=0;i<14;i++){const y=Math.random()*H,h=4+Math.random()*40;c.drawImage(scrC,0,y,W,h,(Math.random()-.5)*80*glitch,y,W,h)}c.fillStyle=`rgba(255,40,40,${.3*glitch})`;c.fillRect(0,0,W,H);glitch=Math.max(0,glitch-.08)}
 if(powerUp){const k=Math.min(1,(performance.now()-powerUp)/700);c.globalAlpha=k;if(bgI)c.drawImage(bgI,0,0,W,H);c.globalAlpha=1;const g=c.createRadialGradient(W/2,H/2,0,W/2,H/2,W*.7);g.addColorStop(0,`rgba(255,235,220,${.35*k})`);g.addColorStop(1,'rgba(255,235,220,0)');c.fillStyle=g;c.fillRect(0,0,W,H)}
 c.fillStyle='#0003';for(let y=0;y<H;y+=6)c.fillRect(0,y,W,2);const g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,'#ffffff30');g.addColorStop(.35,'#fff0');c.fillStyle=g;c.fillRect(0,0,W,H);st.needsUpdate=true}
window.scrMsg=(t,ms)=>{msg=t;drawScr(performance.now());clearTimeout(scrMsg.t);if(ms)scrMsg.t=setTimeout(()=>{msg=null},ms)};
/* bankovky ve výdejníku */
const billC=cnv(256,128,(c,W,H)=>{const g=c.createLinearGradient(0,0,W,0);g.addColorStop(0,'#d6d3ee');g.addColorStop(1,'#eed9cf');c.fillStyle=g;c.fillRect(0,0,W,H);c.strokeStyle='#2a1f78';c.lineWidth=5;c.strokeRect(8,8,W-16,H-16);c.font='900 44px Impact,sans-serif';c.fillStyle='#2a1f78';c.fillText('$LAHOUN',22,58);c.beginPath();c.arc(200,74,32,0,7);c.stroke();c.font='900 40px Impact';c.fillText('$',189,88)});
const billM=new T3.MeshStandardMaterial({map:tex(billC),roughness:.8,color:'#6f7080',side:T3.DoubleSide});const bills=[];
[[-.09,.06,-.12],[.02,.09,.05],[.12,.05,.15]].forEach(([x,l,a])=>{const b=new T3.Mesh(new T3.PlaneGeometry(.15,.075),billM);b.position.set(ex(71.5)+x,ey(108.5)-.01,FZ+.04+l*.4);b.rotation.set(-1.25,a,0);b.castShadow=true;b.userData.a='ch';scene.add(b);bills.push(b)});


const glowT=tex(cnv(256,256,(c,W,H)=>{const g=c.createRadialGradient(W/2,H/2,0,W/2,H/2,W/2);g.addColorStop(0,'#fff');g.addColorStop(.35,'#fff6');g.addColorStop(1,'#fff0');c.fillStyle=g;c.fillRect(0,0,W,H)}));
const gm=(col,o)=>new T3.MeshBasicMaterial({map:glowT,color:col,transparent:true,opacity:o,blending:T3.AdditiveBlending,depthWrite:false,toneMapped:false});

const sGlow=new T3.Mesh(new T3.PlaneGeometry(1.9,.7),gm('#ff2a30',.4));sGlow.position.set(0,TOP+.08,FZ+.02);scene.add(sGlow);
const cone=new T3.Mesh(new T3.ConeGeometry(1.25,2.9,40,1,true),new T3.MeshBasicMaterial({color:'#ffd2a0',transparent:true,opacity:.02,blending:T3.AdditiveBlending,depthWrite:false,side:T3.DoubleSide}));cone.position.set(-.35,1.50,.62);scene.add(cone);
const steamT=tex(cnv(128,128,(c,W,H)=>{const g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'#ffffff55');g.addColorStop(1,'#fff0');c.fillStyle=g;c.fillRect(0,0,W,H)}));
const puffs=Array.from({length:14},(_,i)=>{const sp=new T3.Sprite(new T3.SpriteMaterial({map:steamT,color:'#c8b8c0',transparent:true,opacity:0,depthWrite:false}));sp.userData.t=i/14;scene.add(sp);return sp});
const posM=[];const plane=(c,w,h,x,y,z,r=0,em=0)=>{const t=tex(c);const m=new T3.Mesh(new T3.PlaneGeometry(w,h),M({map:t,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4,roughness:.85,emissive:em?'#fff':'#000',emissiveMap:em?t:null,emissiveIntensity:em}));m.position.set(x,y,z+.004+plN*.003);m.renderOrder=1+plN++;posM.push(m.material);m.rotation.z=r;m.receiveShadow=false;scene.add(m);return m};
plane(cnv(512,720,(c,W,H)=>{c.fillStyle='#d9cfae';c.fillRect(0,0,W,H);c.fillStyle='#1c1512';c.textAlign='center';c.font='900 78px "Arial Black",Impact,sans-serif';c.fillText('NEVYBÍREJ',W/2,104);c.fillRect(60,140,W-120,380);c.save();c.translate(W/2-115,180);c.scale(2.3,2.6);c.strokeStyle='#e2202c';c.lineWidth=13;c.lineCap='square';c.stroke(path$());c.lineWidth=8;c.stroke(new Path2D('M50 2V118'));c.restore();c.font='700 44px Tahoma,Verdana,sans-serif';c.fillText('Tady ne. Teď ne.',W/2,620)}),.46,.65,.86,1.72,-.31,.04);
const poster=plane(cnv(512,720,()=>{}),.62,.87,-.98,1.62,-.305,0);
{const t=new Image();t.onload=()=>{const m=poster.material.map,c=m.image.getContext('2d'),W=512,H=720;c.fillStyle='#3a060b';c.fillRect(0,0,W,H);c.fillStyle='#e2202c';c.fillRect(0,0,W,120);c.fillStyle='#fff';c.textAlign='center';c.font='900 96px "Saira Extra Condensed",Impact,sans-serif';c.fillText('$LAHOUN',W/2,96);
  const g=c.createRadialGradient(W/2,380,20,W/2,380,320);g.addColorStop(0,'#c8402e');g.addColorStop(1,'#3a060b');c.fillStyle=g;c.fillRect(0,120,W,480);c.drawImage(t,10,200,W-20,(W-20)*t.naturalHeight/t.naturalWidth);
  c.fillStyle='#f1ece6';c.font='900 60px "Saira Extra Condensed",Impact,sans-serif';c.fillText('SOON',W/2,660);c.fillStyle='#0004';for(let i=0;i<90;i++)c.fillRect(Math.random()*W,Math.random()*H,2,Math.random()*30);m.needsUpdate=true};t.src='trio.webp'}
plane(cnv(512,512,(c,W,H)=>{const r=rng(12);for(const d of spray(c,W*.5,H*.42,2.6,-.12,'#d9d4cc',r))while(drip(c,d,40));}),1.5,1.5,2.35,1.25,-.235);


const neonTube=(txt,W,H,col,font)=>cnv(W,H,(c)=>{c.textAlign='center';c.textBaseline='middle';c.font=font;c.lineJoin='round';c.lineCap='round';
 c.shadowColor=col;c.shadowBlur=40;c.strokeStyle=col;c.lineWidth=16;c.strokeText(txt,W/2,H/2);c.shadowBlur=18;c.lineWidth=8;c.strokeText(txt,W/2,H/2);c.shadowBlur=0;c.strokeStyle='#fff8f6';c.lineWidth=3.5;c.strokeText(txt,W/2,H/2)});

/* neon na zdi: skutečné trubice, každé písmeno se rozsvěcí zvlášť */
const nBig=new T3.Mesh(new T3.PlaneGeometry(1.5,.46),new T3.MeshBasicMaterial());nBig.position.set(.02,2.43,-.2);nBig.visible=false;scene.add(nBig);nBig.updateMatrixWorld();
const NL=ALLEY.neon.map(l=>{const core=new T3.MeshBasicMaterial({color:'#fff',toneMapped:false}),hal=new T3.MeshBasicMaterial({color:'#ff1a2a',transparent:true,opacity:.4,depthWrite:false,blending:T3.AdditiveBlending,toneMapped:false}),g=new T3.Group();let x0=9,x1=-9;
 for(const s of l){const p=[];s.forEach((q,i)=>{const v=v3(q[0],q[1],-.26);x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);if(i&&i<s.length-1){const a=v3(s[i-1][0],s[i-1][1],-.26).sub(v).setLength(.012).add(v),b=v3(s[i+1][0],s[i+1][1],-.26).sub(v).setLength(.012).add(v);p.push(a,b)}else p.push(v)});
  const pa=new T3.CurvePath();for(let i=1;i<p.length;i++)pa.add(new T3.LineCurve3(p[i-1],p[i]));for(const[r,m]of[[.0075,core],[.017,hal]])g.add(new T3.Mesh(new T3.TubeGeometry(pa,s.length*12,r,8),m));
  for(const q of[s[0],s[s.length-1]]){const c=new T3.Mesh(new T3.CylinderGeometry(.006,.006,.055,8),dark);c.rotation.x=Math.PI/2;c.position.set(q[0],q[1],-.29);g.add(c)}}
 scene.add(g);const h=new T3.Mesh(new T3.PlaneGeometry(.62,.66),gm('#ff1a2a',.3));h.position.set((x0+x1)/2,2.43,-.300);scene.add(h);return{core,hal,h,on:1}});
const setN=()=>{let s=0;for(const l of NL){const v=l.on;s+=v;l.core.color.setRGB(.16+.84*v,.035+.42*v*v,.04+.44*v*v);l.hal.opacity=.42*v;l.h.material.opacity=.20*v}return s/NL.length};
const nS=tex(neonTube('SOON',512,200,'#ffc21a','900 130px "Saira Extra Condensed",Impact,sans-serif'));
const nSoon=new T3.Mesh(new T3.PlaneGeometry(.40,.156),new T3.MeshBasicMaterial({map:nS,transparent:true,depthWrite:false,blending:T3.AdditiveBlending,toneMapped:false}));nSoon.position.set(.40,2.13,-.285);nSoon.rotation.z=-.05;scene.add(nSoon);
/* kočka strážnice sedí na stříšce bankomatu */
const cat$=Cat3D.sit(.10,.26);cat$.scale.setScalar(.19);cat$.position.set(-.26,TOP+.207,FZ+.08);cat$.rotation.y=.12;scene.add(cat$);let catJ=0;
/* policejní auto projede kolem: modročervené světlo přejede po zdi */
const pR=new T3.PointLight('#ff1030',0,5.5,1.6),pB=new T3.PointLight('#2050ff',0,5.5,1.6);scene.add(pR,pB);let polT=performance.now()+4500,polOn=0;
/* světelný řetěz žárovek nad uličkou */
{const pts=[];for(let i=0;i<=24;i++){const u=i/24;pts.push(new T3.Vector3(-2.8+5.6*u,3.35-.55*Math.sin(u*Math.PI),.9+.3*Math.sin(u*Math.PI)))}
 const cv=new T3.CatmullRomCurve3(pts);scene.add(new T3.Mesh(new T3.TubeGeometry(cv,48,.008,6),dark));
 const bm=new T3.MeshBasicMaterial({color:'#ffcf80',toneMapped:false});window.__bulbs=[];
 for(let i=1;i<24;i+=2){const p=cv.getPoint(i/24);const b=new T3.Mesh(new T3.SphereGeometry(.028,10,8),bm.clone());b.position.copy(p).add(new T3.Vector3(0,-.05,0));scene.add(b);
  const g=new T3.Mesh(new T3.PlaneGeometry(.35,.35),gm('#ffb060',.5));g.position.copy(b.position);scene.add(g);window.__bulbs.push([b,g])}}
/* ---- déšť ---- */
const N=900,rp=new Float32Array(N*6),rv=new Float32Array(N);for(let i=0;i<N;i++){rv[i]=7+Math.random()*5;const x=(Math.random()-.5)*7,y=Math.random()*5,z=Math.random()*4.5-.2;rp.set([x,y,z,x-.01,y-.16,z+.02],i*6)}
const rg$=new T3.BufferGeometry();rg$.setAttribute('position',new T3.BufferAttribute(rp,3));const rain3=new T3.LineSegments(rg$,new T3.LineBasicMaterial({color:'#c9d4e6',transparent:true,opacity:.32}));scene.add(rain3);

/* ---- kamera ---- */
let goal={p:new T3.Vector3(),t:new T3.Vector3()},now={p:new T3.Vector3(0,1.6,6),t:new T3.Vector3(0,1.2,0)},mx=0,my=0,fly=null;
const fit=(w,h)=>{const t=Math.tan(cam.fov*Math.PI/360);return Math.max(h/2/t,w/2/(t*cam.aspect))};
function home(){const d=fit(1.42,2.95);goal.t.set(0,1.47,.1);goal.p.set(0,1.16,.1+d)}
function size(){const W=innerWidth,H=innerHeight;gl.setSize(W,H,false);cv.style.cssText='position:absolute;inset:0;width:100%;height:100%;transition:opacity .8s';cam.aspect=W/H;cam.updateProjectionMatrix();if(!fly&&!pad)home()}
let pad=false;window.pad3=on=>{pad=on;if(on){const d=fit(.44,.42);goal.t.set(ex(27)+.035,ey(100),FZ);goal.p.set(ex(27)+.06,ey(100)+.18,FZ+d)}else if(!fly)home()};
addEventListener('resize',size);size();now.p.copy(goal.p);now.t.copy(goal.t);
addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5},{passive:true});

/* ---- klikání do scény ---- */
const ray=new T3.Raycaster(),v2=new T3.Vector2();
function pick(e){const b=cv.getBoundingClientRect();v2.set((e.clientX-b.left)/b.width*2-1,-(e.clientY-b.top)/b.height*2+1);ray.setFromCamera(v2,cam);const h=ray.intersectObjects([scr,body,sign,...bills],false)[0];if(!h)return null;
 if(h.object==sign)return{a:'scr'};if(h.object.userData.a)return{a:h.object.userData.a};if(h.object!=body||h.face.materialIndex!=4)return{a:'scr'};
 const x=h.uv.x*100,y=146-h.uv.y*129.5,inr=(a,b,c,d)=>x>=a&&x<=b&&y>=c&&y<=d;
 if(inr(15.5,84.5,24.5,78.5))return{a:'scr'};
 for(let s=0;s<2;s++)for(let k=0;k<3;k++)if(inr(s?90.2:2.8,s?97.2:9.8,30.5+k*14,37.5+k*14))return{a:'side',i:s*3+k};
 for(let r=0;r<4;r++)for(let c=0;c<4;c++)if(inr(11+c*8.325,18.1+c*8.325,90.5+r*7.3,96.5+r*7.3))return{a:'key',k:['1','2','3','X','4','5','6','<','7','8','9','$','*','0','#','OK'][r*4+c]};
 if(inr(51,92,88.5,98.5))return{a:'cs'};if(inr(51,92,103.5,113.5))return{a:'ch'};return y<88?{a:'scr'}:null}

cv.addEventListener('pointermove',e=>{if(stage=='bankomat')cv.style.cursor=pick(e)||eg&&crewHit(e)>=0?'pointer':'default'});
function crewHit(e){if(!crew||!eg)return-1;const b=cv.getBoundingClientRect();v2.set((e.clientX-b.left)/b.width*2-1,-(e.clientY-b.top)/b.height*2+1);ray.setFromCamera(v2,cam);const h=ray.intersectObjects(crew.map(m=>m.userData.bx),false)[0];return h&&crew[0].visible?crew.findIndex(m=>m.userData.bx==h.object):-1}
cv.addEventListener('click',e=>{if(stage!='bankomat'||fly||entering)return;if(film>=0){filmEnd();wake();return}
 if(eg){wake();const i=crewHit(e);if(i>=0){solo=i;crew[i].userData.hop=1;[392,494,587].forEach((f,k)=>tone(f*[1,1.12,1.26][i],k*.05,.2,'triangle',.14));if(i==1)burst(14,v3(crew[1].position.x-.2,1.0,.6),'drop');return}if(pick(e)||ray.intersectObjects([scr,body,sign],false)[0])enter();return}
 {const b=cv.getBoundingClientRect();v2.set((e.clientX-b.left)/b.width*2-1,-(e.clientY-b.top)/b.height*2+1);ray.setFromCamera(v2,cam);if(!pad&&ray.intersectObjects([nBig,nSoon],false)[0]){wake();zap();return}if(!pad&&ray.intersectObject(cat$,true)[0]){wake();catJ=1;window.petMeow?.();window.petHearts?.(e.clientX,e.clientY-20,4);return}}
 const p=pick(e);if(!p){if(pad)zoomPad(false);return}wake();
 if(p.a=='scr')enter();else if(p.a=='side'){tone(760,0,.08,'square',.1);ATMB[p.i]()}else if(p.a=='key')key(p.k);else if(p.a=='cs')$('cs').onclick();else if(p.a=='ch')$('ch').onclick()});
const noteT=TR.map(t=>{const c=cnv(512,256,()=>{});const tt=tex(c);tt.userData={c,t};return tt});
const drawNotes=()=>noteT.forEach(tt=>{note(tt.userData.c.getContext('2d'),512,256,tt.userData.t,null);tt.needsUpdate=true});drawNotes();document.fonts?.ready.then(drawNotes);
const bg=new T3.PlaneGeometry(.17,.085,10,2);{const p=bg.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i);p.setZ(i,-x*x*1.6)}bg.computeVertexNormals()}
const bgB=bg.clone();{const uv=bgB.attributes.uv;for(let i=0;i<uv.count;i++)uv.setX(i,1-uv.getX(i));const ix=bgB.index.array;for(let i=0;i<ix.length;i+=3){const t=ix[i];ix[i]=ix[i+2];ix[i+2]=t}bgB.computeVertexNormals()}
const noteM=noteT.map(t=>new T3.MeshStandardMaterial({map:t,roughness:.6,metalness:0,emissive:'#fff',emissiveMap:t,emissiveIntensity:.18}));
const POOL=Array.from({length:140},(_,i)=>{const m=new T3.Mesh(bg,noteM[i%noteM.length]);m.visible=false;m.castShadow=true;m.add(new T3.Mesh(bgB,noteM[(i+1)%noteM.length]));m.userData={v:new T3.Vector3(),w:new T3.Vector3(),life:0,ph:Math.random()*6,ground:0};scene.add(m);return m});
let pi$=0;
function burst(n,from,mode){for(let k=0;k<n;k++){const m=POOL[pi$++%POOL.length],u=m.userData;m.visible=true;m.position.copy(from).add(new T3.Vector3((Math.random()-.5)*.25,(Math.random()-.5)*.05,0));
 if(mode=='cam'){const d=cam.position.clone().sub(from).normalize();u.v.copy(d.multiplyScalar(2.5+Math.random()*3.5)).add(new T3.Vector3((Math.random()-.5)*2.4,Math.random()*1.6,(Math.random()-.5)*.6))}
 else if(mode=='drop')u.v.set((Math.random()-.5)*1.4,.2+Math.random()*.9,.5+Math.random()*.9);
 else u.v.set((Math.random()-.5)*1.8,1.2+Math.random()*2.2,1.2+Math.random()*2.4);
 u.w.set((Math.random()-.5)*14,(Math.random()-.5)*14,(Math.random()-.5)*14);m.rotation.set(Math.random()*6,Math.random()*6,Math.random()*6);u.life=0;u.ground=0;m.scale.setScalar(1);m.material.opacity=1}}
function kaching(){[1318,1760,2637].forEach((f,i)=>tone(f,i*.05,.35,'triangle',.18));tone(2093,.12,.6,'sine',.12);noise(.6,.4,2600);noise(.25,.5,600)}
let shake=0,flash=0;
const fl$=document.createElement('div');fl$.style.cssText='position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none;mix-blend-mode:screen;z-index:5';atm.append(fl$);
function moneyStep(dt,t){for(const m of POOL){if(!m.visible)continue;const u=m.userData;u.life+=dt;
 if(!u.ground){u.v.y-=4.2*dt;u.v.multiplyScalar(1-dt*(1.1+.6*Math.abs(Math.sin(t/180+u.ph))));const fx=Math.sin(t/130+u.ph)*.9,fz=Math.cos(t/170+u.ph)*.5;m.position.x+=(u.v.x+fx*.4)*dt;m.position.y+=u.v.y*dt;m.position.z+=(u.v.z+fz*.3)*dt;
  m.rotation.x+=u.w.x*dt;m.rotation.y+=u.w.y*dt;m.rotation.z+=u.w.z*dt;u.w.multiplyScalar(1-dt*.4);
  if(m.position.y<.012){m.position.y=.008+Math.random()*.004;u.ground=1;m.rotation.set(-Math.PI/2+(Math.random()-.5)*.15,0,Math.random()*6)}}
 else if(u.life>9){m.scale.multiplyScalar(1-dt*1.5);if(m.scale.x<.05)m.visible=false}}}
window.dispense3=n=>{kaching();navigator.vibrate?.([15,25,15,25,15]);burst(Math.max(10,n*3),new T3.Vector3(ex(71.5),ey(108.5),FZ+.05),'slot');shake=.25};
/* ---- vlet do displeje: kamera dojede tak, že displej zakryje celou obrazovku ---- */
/* průlet displejem: okna, ikony a dolary letí kolem, pak se prostor otevře na plochu */
function warp(){const c=document.createElement('canvas');c.style.cssText='position:fixed;inset:0;width:100%;height:100%;z-index:9500;pointer-events:none';document.body.append(c);const k=Math.min(1.5,devicePixelRatio||1),W=innerWidth,H=innerHeight,x=c.getContext('2d');c.width=W*k;c.height=H*k;x.scale(k,k);
 const R=Math.random,O=Array.from({length:54},(_,i)=>{const a=R()*6.283,r=.25+R()*1.1;return{x:Math.cos(a)*r,y:Math.sin(a)*r,z:.5+R()*5.5,k:i%6,s:.6+R()*.8,a:(R()-.5)*.7}}).sort((a,b)=>b.z-a.z),ST=Array.from({length:90},()=>({a:R()*6.283,z:R()*6,r:.2+R()*1.4})),t0=performance.now(),D=950,m=Math.max(W,H);
 const win=(s,i)=>{x.fillStyle='#ece9d8';x.fillRect(-s,-s*.7,s*2,s*1.4);x.fillStyle=['#1f5be0','#1f5be0','#d11a26'][i%3];x.fillRect(-s,-s*.7,s*2,s*.3);x.fillStyle='#e0513a';x.fillRect(s*.72,-s*.64,s*.2,s*.18);x.strokeStyle='#1f5be0';x.lineWidth=s*.05;x.strokeRect(-s,-s*.7,s*2,s*1.4);x.fillStyle='#fff';x.fillRect(-s*.9,-s*.3,s*1.8,s*.9);x.fillStyle='#1c4fc7';x.font=`900 ${s*.8}px Arial`;x.textAlign='center';x.textBaseline='middle';x.fillText('$',0,s*.16)};
 [262,392,523,784].forEach((f,i)=>tone(f,.05+i*.07,.35,'triangle',.12,f*1.5));
 (function f(){const u=(performance.now()-t0)/D;if(u>=1){c.remove();return}const v=u*u*6.4+u*1.4;x.globalCompositeOperation='source-over';x.globalAlpha=Math.min(1,u*7);
  const g=x.createRadialGradient(W/2,H/2,0,W/2,H/2,m*.75);g.addColorStop(0,'#dff0ff');g.addColorStop(.22,'#4b97f0');g.addColorStop(.65,'#1546b8');g.addColorStop(1,'#061a5c');x.fillStyle=g;x.fillRect(0,0,W,H);
  x.lineCap='round';for(const s of ST){const z=((s.z-v*1.5)%6+6)%6+.12,z2=z+.35+u*1.1,p=m*.36*s.r;x.strokeStyle=`rgba(255,255,255,${Math.min(.8,1.1-z/6)})`;x.lineWidth=Math.min(7,1.6/z);x.beginPath();x.moveTo(W/2+Math.cos(s.a)*p/z,H/2+Math.sin(s.a)*p/z);x.lineTo(W/2+Math.cos(s.a)*p/z2,H/2+Math.sin(s.a)*p/z2);x.stroke()}
  for(const o of O){const z=o.z-v;if(z<.09)continue;const q=m*.34/z;x.save();x.globalAlpha=Math.min(1,u*7)*Math.min(1,(z-.06)*5);x.translate(W/2+o.x*q,H/2+o.y*q);x.rotate(o.a*(1+u*2));const s=m*.045*o.s/z;if(o.k<4)win(s,o.k);else{x.font=`900 ${s*2}px Arial`;x.textAlign='center';x.textBaseline='middle';x.fillStyle='#ffd24a';x.strokeStyle='#7a4a00';x.lineWidth=s*.12;x.strokeText('$',0,0);x.fillText('$',0,0)}x.restore()}
  x.globalAlpha=1;if(u>.58){const w=(u-.58)/.42,r=m*.78*w*w*(3-2*w);x.globalCompositeOperation='destination-out';x.beginPath();x.arc(W/2,H/2,r,0,7);x.fill();x.globalCompositeOperation='source-over';x.strokeStyle=`rgba(255,255,255,${1-w})`;x.lineWidth=26*(1-w)+2;x.beginPath();x.arc(W/2,H/2,r,0,7);x.stroke()}
  requestAnimationFrame(f)})()}
const spG=new T3.BufferGeometry(),spA=new Float32Array(60*3);spG.setAttribute('position',new T3.BufferAttribute(spA,3));const spP=new T3.Points(spG,new T3.PointsMaterial({color:'#ffd9a0',size:.035,transparent:true,depthWrite:false,blending:T3.AdditiveBlending,toneMapped:false}));spP.frustumCulled=false;scene.add(spP);const sparks=[];
async function enter3(){if(entering)return;entering=true;armed||arm();filmEnd();wake();Score.stop();navigator.vibrate?.([20,30,40,30,120]);click();if(pad)zoomPad(false);msg=null;screen();kaching();flash=.18;burst(26,new T3.Vector3(ex(71.5),ey(108.5),FZ+.05),'drop');setTimeout(()=>burst(18,new T3.Vector3(ex(71.5),ey(108.5),FZ+.05),'drop'),300);glitch=.35;powerUp=performance.now();
 const d=Math.min(54*EM/2/Math.tan(cam.fov*Math.PI/360),69*EM/2/(Math.tan(cam.fov*Math.PI/360)*cam.aspect));fly={f0:cam.fov,t0:performance.now(),p0:now.p.clone(),t$:now.t.clone(),p1:new T3.Vector3(0,ey(51.5),FZ+d*.985),t1:new T3.Vector3(0,ey(51.5),FZ)};
 tone(70,.22,.6,'sine',.4,420);noise(.55,.3,900);tone(180,.25,.55,'sawtooth',.05,1400);const me=run;if(!calm)setTimeout(()=>{if(run==me)warp()},700);await wait(calm?0:1180);entering=false;if(run!=me)return;eggEnd();
 const o=$('os');o.style.transition='none';o.style.transform='';show('plocha');void o.offsetWidth;o.style.transition='';o.classList.add('arr');
 const me2=run;[[330,0],[440,.16],[554,.32],[659,.55]].forEach(([f,t])=>tone(f,t+.3,1.1,'triangle',.16));await wait(1300);if(run==me2)o.classList.remove('arr')}

/* filmový úvod: jeden záběr. Začne přesně na tom $, písmena naskočí, blesk ukáže uličku, rozsvítí se lampa a bankomat naběhne */
const EXP=1.0;let film=calm?-1:0,armed=false,cueN=0;const bars=document.createElement('div');bars.id='bars';bars.innerHTML='<i></i><i></i>';atm.append(bars);if(calm){now.p.copy(goal.p)}
{const c=document.createElement('style');c.textContent='#bars{position:absolute;inset:0;pointer-events:none;z-index:6;overflow:hidden}#bars::after{content:"";position:absolute;inset:0;background:radial-gradient(ellipse at 50% 48%,#0000 48%,#000b 100%)}#bars i{position:absolute;left:0;right:0;height:9%;background:#000;transition:transform 1.3s cubic-bezier(.6,0,.2,1);z-index:1}#bars i:first-child{top:0;transform:translateY(-101%)}#bars i:last-child{bottom:0;transform:translateY(101%)}#bars.on i{transform:none}';document.head.append(c)}
if(film==0){bars.classList.add('on');boot=0}
/* černá obrazovka se zhasínajícím $: první dotek rozsvítí ulici a hlavně pustí zvuk (bez doteku ho telefon nedovolí) */
const go=document.createElement('button');go.id='go';go.setAttribute('aria-label','Vstoupit');go.innerHTML='<svg viewBox="0 0 100 124" aria-hidden="true"><path class="a"/><path class="b"/></svg><i></i>';go.querySelectorAll('path').forEach(p=>p.setAttribute('d','M'+SP.map(q=>q.join(' ')).join('L')+'M50 2V118'));
{const c=document.createElement('style');c.textContent='#go{position:absolute;inset:0;z-index:7;background:#030203;border:0;display:grid;place-items:center;cursor:pointer;transition:opacity .7s;-webkit-tap-highlight-color:transparent;outline:0}#go.x{opacity:0;pointer-events:none}#go svg{width:min(26vw,120px);overflow:visible;animation:gof 4.6s infinite;grid-area:1/1}#go path{fill:none;stroke-linecap:round;stroke-linejoin:round}#go .a{stroke:#ff1a2a;stroke-width:9;filter:drop-shadow(0 0 9px #ff1a2a) drop-shadow(0 0 26px #ff1a2a)}#go .b{stroke:#fff1ee;stroke-width:3}#go i{grid-area:1/1;width:min(26vw,120px);aspect-ratio:1;border-radius:50%;border:2px solid #ff3a45;animation:gor 2.3s ease-out infinite}#go:focus-visible svg{outline:2px solid #ff3a45;outline-offset:24px}@keyframes gof{0%,6%,9%,52%,56%,100%{opacity:1}7.5%,54%{opacity:.18}}@keyframes gor{0%{transform:scale(1.3);opacity:.7}100%{transform:scale(3.1);opacity:0}}@media(prefers-reduced-motion:reduce){#go svg,#go i{animation:none}}';document.head.append(c)}
atm.append(go);function arm(){if(armed)return;armed=true;wake();go.classList.add('x');setTimeout(()=>go.remove(),800);filmT=0;last=performance.now();boltT=last+13000;polT=last+15000;if(film>=0){Score.swell();boot=0}else Score.play(1);Score.spark(0)}
go.onclick=arm;

const FD_=6.2,blink=(u,a)=>{const d=u-a;return d<0?0:d<.05?1:d<.10?.1:d<.16?.8:d<.22?.25:1},NT=[0,1.0,1.18,1.36,1.54,1.72,1.95];
const CUE=[[1.0,()=>Score.neon(1)],[1.36,()=>Score.neon(1)],[1.72,()=>Score.neon(1)],[1.95,()=>Score.neon(1)],[2.42,()=>Score.thunder()],[3.05,()=>{Score.hush();noise(.05,.7,2600);tone(118,.02,.5,'sawtooth',.05)}],[3.55,()=>{noise(.06,.6,1500);tone(82,0,.6,'square',.05)}],[3.9,()=>{tone(1046,0,.09,'square',.05);tone(60,0,.8,'sine',.2)}],[4.7,()=>{window.petMeow?.();catJ=.8}],[5.15,()=>{Score.hit();Score.play(1);[523,784,1046].forEach((f,i)=>tone(f,i*.09,.4,'triangle',.10));drawScr.l=0}]];
function filmStart(p,t){const z=-.26,px=Math.min(innerWidth*.26,120),ww=.142/(.58*px/innerWidth),d=ww/2/(Math.tan(cam.fov*Math.PI/360)*cam.aspect);t.set(-.548,2.43,z);p.set(-.548,2.43,z+d)}
const fP=v3(0,0,0),fT=v3(0,0,0);
function filmEnd(){if(film<0)return;film=-1;boot=1;drawScr.l=0;NL.forEach(l=>l.on=1);Score.hush();if(ac&&!Score.mode)Score.play(1);bars.classList.remove('on')}
let filmT=0;function filmStep(){filmStart(fP,fT);if(!armed){now.p.copy(fP);now.t.copy(fT);NL.forEach((l,i)=>l.on=i?0:1);LWS.lamp=LWS.head=LWS.scr=0;LWS.side=LWS.amb=.0;return}
 const T=performance.now();film+=Math.min(.12,filmT?(T-filmT)/1000:0);filmT=T;const u=film;while(cueN<CUE.length&&u>=CUE[cueN][0])CUE[cueN++][1]();
 NL.forEach((l,i)=>l.on=blink(u,NT[i]));const f=u-2.42,fl=f>0&&f<.5?Math.max(f<.09?1:0,f>.16&&f<.24?.7:0,Math.exp(-f*7)*.8):0;UW.bo.value=fl*1.6;bolt.intensity=fl*4;
 const a=cl((u-1.2)/2,0,1);LWS.amb=.05+.95*a;LWS.side=.04+.96*a;LWS.lamp=blink(u,3.05);LWS.head=blink(u,3.55);boot=cl((u-3.9)/1.25,0,1);LWS.scr=boot<=0?0:boot<1?.35:1;
 const k=cl((u-.75)/(FD_-.75),0,1),e=k*k*k*(k*(k*6-15)+10),e2=1-Math.pow(1-e,1.35),m=Math.sin(Math.PI*k);now.p.lerpVectors(fP,goal.p,e);now.t.lerpVectors(fT,goal.t,e2);now.p.x+=m*.42;now.p.y-=m*.30;fly||(cam.rotR=m*.035);if(k>.82)bars.classList.remove('on');if(u>=FD_)filmEnd()}
window.S3={arm,_zap:zap_,_eg:()=>eg,_crew:()=>crew,on:true,film:()=>film,_film(x){film=x;filmT=0},enter:enter3,home(){if(ac)Score.play(1);powerUp=0;fly=null;pad=false;boot=1;eggEnd();home();now.p.copy(goal.p).add(v3(0,.1,.8));screen()}};
function zap_(){zap()}
/* tajemství: třikrát ťuknout na neon -> zkrat, tma, blesk… a u bankomatu stojí celá parta. Na koho ťukneš, ten rapuje; displej pořád funguje */
let eg=0,zN=0,zT=0,crew=null,egB=-1,solo=-1;
function zap(){const t=performance.now();if(t-zT>6000)zN=0;zT=t;zN++;Score.spark(zN);navigator.vibrate?.(zN*18);for(let k=0;k<10;k++)sparks.push({p:v3((Math.random()-.5)*1.1,2.3+(Math.random()-.5)*.2,-.2),v:v3((Math.random()-.5)*2.6,Math.random()*2,Math.random()*2.2),l:0});if(window.Char3D&&!crew)setTimeout(mkCrew,60);if(zN>2&&window.Char3D){zN=0;Score.stop();setTimeout(()=>{if(stage!='bankomat'||entering||eg)return;mkCrew();Score.off();eg=performance.now();egB=-1;solo=-1;polT=eg+60000;boltT=eg+60000;polOn=0},420)}}
function mkCrew(){if(crew)return;crew=[[0,-.95,.42,.12],[2,.88,.50,-.14],[1,1.5,.16,-.3]].map(([i,x,z,r])=>{const m=Char3D.make(i,.02);m.scale.setScalar(.40);m.position.set(x,0,z);m.rotation.y=r;m.visible=false;m.userData.i=i;m.userData.r=r;const bx=new T3.Mesh(new T3.BoxGeometry(1.15,4.3,1.0),new T3.MeshBasicMaterial());bx.position.y=2.1;bx.visible=false;m.add(bx);m.userData.bx=bx;scene.add(m);return m})}
function eggEnd(){if(!eg)return;eg=0;crew&&crew.forEach(m=>m.visible=false);solo=-1;pR.intensity=pB.intensity=0;home();polT=performance.now()+9000;boltT=performance.now()+7000}

function eggStep(dt,t){while(sparks.length>60)sparks.shift();for(let i=0;i<60;i++){const s=sparks[i];if(!s||s.l>1.1){spA[i*3+1]=-9;continue}s.l+=dt;s.v.y-=6*dt;s.p.addScaledVector(s.v,dt);if(s.p.y<.02){s.p.y=.02;s.v.y*=-.4}spA.set([s.p.x,s.p.y,s.p.z],i*3)}spG.attributes.position.needsUpdate=true;
 const z=(t-zT)/420;if(!eg){if(z<1)NL.forEach(l=>l.on=Math.random()<.5?.08:1);return}
 const u=(t-eg)/1000,FL=[[1.5,1],[1.72,.7],[2.5,1.2]],E0=2.9,E1=E0+60/Score.BPM*32,all=v=>NL.forEach(l=>l.on=v),dkn=()=>{LWS.lamp=LWS.head=LWS.scr=0;LWS.side=.12;LWS.amb=.22;nSoon.material.opacity=0};
 if(u<E0){all(0);dkn();boot=0;const vis=u>1.45;crew.forEach(m=>{m.visible=vis;m.micOn=0;m.pose('n'+m.userData.i,0,dt,20)});let f=0;for(const[a,v]of FL){const d=u-a;if(d>=0&&d<.26)f=Math.max(f,v*(1-d/.26))}UW.bo.value=f*2.2;bolt.intensity=9*f;const c=u>2.45?2:u>1.45?1:0;if(c>egB){egB=c;if(c)Score.thunder()}{const y=cam.aspect<1?1.85:1.3;goal.t.set(.26,y,.1);goal.p.set(.3,y-.75,.1+fit(3.2,2.9))}}
 else if(u<E1){const bt=entering?(t/1000*Score.BPM/60):Score.beat(),k=Math.exp(-(((bt%1)+1)%1)*3.2),n=Math.floor(bt);if(egB<3){egB=3;boot=1;solo=0;if(!entering){Score.hit();Score.play(2)}flash=.25;burst(30,v3(ex(71.5),ey(108.5),FZ+.05),'slot');catJ=1}const bar=Math.floor(Math.max(0,bt)/8);if(egB<10+bar&&bar&&!entering){egB=10+bar;burst(16,v3(ex(71.5),ey(108.5),FZ+.05),'slot');catJ=.7}
  NL.forEach((l,i)=>l.on=(i+n)%7<4?1:.35+.65*k);LWS.lamp=.85;LWS.head=.55+.6*k;LWS.scr=1;LWS.side=1;LWS.amb=1.25;pR.position.set(-1.9,1.9,2.1);pB.position.set(1.9,1.9,2.1);pR.intensity=n%2?1:1.5+4*k;pB.intensity=n%2?1.5+4.5*k:1;
  crew.forEach((m,i)=>{const d=m.userData,s=i==solo;m.visible=true;d.hop=(d.hop||0)*Math.exp(-dt*4);d.f=(d.f||0)+((s?1:0)-(d.f||0))*(1-Math.exp(-dt*5));m.position.y=Math.abs(Math.sin(d.hop*7))*d.hop*.25;m.position.z=[.42,.50,.16][i]+d.f*.22;m.rotation.y=d.r*(1-d.f*.6);m.micOn=s?1:0;m.pose(s?'mc':'n'+d.i,bt+i*.3,dt,10)});
  const a=(u-E0)/(E1-E0);const y=cam.aspect<1?1.85:1.3;goal.t.set(.26,y,.1);goal.p.set(-.6+1.5*a,y-.55+.35*a,.1+fit(3.15,2.8)*(1-.04*k))}
 else if(entering)return;
 else if(u<E1+1.1){if(egB<99){egB=99;Score.stop();Score.off()}all(0);dkn();boot=0;pR.intensity=pB.intensity=0;if(u>E1+.5)crew.forEach(m=>m.visible=false)}
 else{boot=1;eggEnd();NL.forEach(l=>l.on=1);Score.neon(1);setTimeout(()=>Score.hush(),260);Score.play(1)}}

/* ---- smyčka ---- */
const cl=(x,a,b)=>Math.max(a,Math.min(b,x));let last=performance.now(),fl=1;
const PF=window.GFX&&GFX.post(gl,{bloom:.30,thr:.76,vig:.45,ca:.0009,con:.10,lift:[.006,.003,.012],warm:[1.03,1,.98]}),MIR=PF&&GFX.mirror(gl,{w:7.2,h:6.7,y:.012,res:.45,amt:.95,f0:.22,pow:2.4,puddle:.6,scale:1.5,streak:.035,wob:.03,fade:14,hide:()=>[shG,rain3]});if(MIR){MIR.position.z=3.03;scene.add(MIR)}
(function loop(t){requestAnimationFrame(loop);if(stage!='bankomat'&&!fly)return;const dt=Math.max(0,Math.min(.05,(t-last)/1000));last=t;catJ*=.9;cat$.position.y=TOP+.207+Math.abs(Math.sin(catJ*6))*catJ*.12;cat$.tick(t,dt,cam.position);cam.rotR=0;
 if(!fly&&t>polT&&film<0&&!eg){polOn=t;polT=t+15000+Math.random()*9000;if(typeof ac!='undefined'&&ac)for(let i=0;i<5;i++){tone(620,i*.62,.31,'sine',.05,930);tone(930,i*.62+.31,.31,'sine',.05,620)}}
 {const u=polOn?(t-polOn)/3400:2,on=u<1&&!calm;if(on){const e=Math.sin(Math.PI*u),k=Math.floor(t/140)%2,x=-4.5+9*u;pR.position.set(x-.4,1.5,2.2);pB.position.set(x+.4,1.5,2.2);pR.intensity=k?7*e:.6*e;pB.intensity=k?.8*e:9*e}else pR.intensity=pB.intensity=0}
 if(window.__led2)window.__led2.visible=Math.floor(t/600)%2==0;
 // běžný stav světel; úvod a tajemství si ho přepíšou
 fl=Math.random()<.008?.3:Math.min(1,fl+dt*6);NL.forEach((l,i)=>l.on=i==5&&(t%6100)<220&&!calm?(Math.sin(t/14)>0?.15:1):1);LWS.lamp=.95+.05*Math.sin(t/90);LWS.head=fl;LWS.scr=1;LWS.side=LWS.amb=1;nSoon.material.opacity=(t%2900)>2500?(Math.floor(t/70)%2?.12:1):1;UW.bo.value=0;bolt.intensity=0;
 if(!calm&&t>boltT&&film<0&&!eg){boltT=t+9000+Math.random()*12000;boltQ=[0,90,170,260].map(d=>({t:t+d,v:.6+Math.random()*2.2}));if(typeof ac!='undefined'&&ac)setTimeout(()=>{noise(2.4,.55,120);tone(42,0,2,'sine',.35,28)},600+Math.random()*900)}
 {let b=0;for(const q of boltQ){const d=t-q.t;if(d>=0&&d<80)b=Math.max(b,q.v*(1-d/80))}bolt.intensity=b*3;UW.bo.value=b*.7;if(b>.5&&flash<.12)flash=.12*b}
 if(fly){const u=Math.max(0,Math.min(1,(t-fly.t0)/900)),b=Math.min(1,u/.3),w=Math.max(0,(u-.26)/.74),e=-.10*Math.sin(b*Math.PI*.5)*(1-w)+w*w*w*(1+.10*(1-w)),a=Math.sin(Math.PI*w);now.p.lerpVectors(fly.p0,fly.p1,e);now.p.x+=a*.22*(1-w);now.p.y+=a*.10*(1-w);now.t.lerpVectors(fly.t$,fly.t1,Math.min(1,u*2.2));fly.r=-.16*a;cam.fov=fly.f0+(b<1&&w==0?-3*b:34*Math.sin(Math.PI*Math.pow(w,1.6)));cam.updateProjectionMatrix();if(u>=1){cam.fov=fly.f0;cam.updateProjectionMatrix()}if(stage!='bankomat'&&u>=1)fly=null}
 else if(film>=0)filmStep();
 else{const k=1-Math.exp(-dt*(pad?6:2.6));const sway=calm?0:Math.sin(t/2600)*.05;const g=goal.p.clone().add(new T3.Vector3(-mx*(pad?.06:.55)+sway,my*(pad?.04:.3),0));now.p.lerp(g,k);now.t.lerp(goal.t,k)}
 eggStep(dt,t);
 if(window.__bulbs)window.__bulbs.forEach(([b,g],i)=>{const f=i==5?(Math.sin(t/60)>.3?1:.15):1;g.material.opacity=.5*f*LWS.amb;b.material.color.setScalar(f*LWS.amb).multiply(new T3.Color('#ffcf80'))});
 for(const m of posM)m.color.setScalar(.10+.90*LWS.amb);
 LWS.neon=setN();nSoon.material.opacity*=film>=0?LWS.lamp:1;UW.w0.value.set(LWS.lamp,LWS.neon,LWS.head);UW.w1.value.set(LWS.scr,LWS.side,LWS.amb);UW.win.value=LWS.amb*(.92+.08*Math.sin(t/130)*Math.sin(t/47));
 lamp.intensity=15*LWS.lamp;window.__lb.material.color.setRGB(1,.86,.66).multiplyScalar(.05+LWS.lamp);neon.intensity=1.0*LWS.head+1.2*LWS.neon;glow.intensity=.7*LWS.scr;rim.intensity=.8*LWS.side;hemi.intensity=.06+.28*LWS.amb;sGlow.material.opacity=.32*LWS.head;cone.material.opacity=.020*LWS.lamp;
 UW.pa.value.copy(pR.position);UW.ca.value.set(1,.06,.15).multiplyScalar(pR.intensity*1.7);UW.pb.value.copy(pB.position);UW.cb.value.set(.12,.30,1).multiplyScalar(pB.intensity*1.7);
 cam.position.copy(now.p);cam.lookAt(now.t);if(fly&&fly.r)cam.rotateZ(fly.r);else if(cam.rotR)cam.rotateZ(cam.rotR);
 if(!calm){const a=rp;for(let i=0;i<N;i++){const j=i*6,s=rv[i]*dt;a[j+1]-=s;a[j+4]-=s;a[j]-=s*.06;a[j+3]-=s*.06;if(a[j+4]<0){const x=(Math.random()-.5)*7,y=4.5+Math.random(),z=Math.random()*4.5-.2;a.set([x,y,z,x-.01,y-.16,z+.02],j)}}rg$.attributes.position.needsUpdate=true}rain3.material.opacity=.05+.27*LWS.amb;
 bills.forEach((b,i)=>b.rotation.z=Math.sin(t/700+i)*.04);
 if((!fly||glitch>0||powerUp)&&(!drawScr.l||t-drawScr.l>60)){drawScr.l=t;drawScr(t)}
 moneyStep(dt,t);if(shake>0){cam.position.x+=(Math.random()-.5)*shake*.05;cam.position.y+=(Math.random()-.5)*shake*.05;shake=Math.max(0,shake-dt*1.6)}if(flash>0){fl$.style.opacity=flash*.6;flash=Math.max(0,flash-dt*3)}else fl$.style.opacity=0;
 for(const sp of puffs){const u=(sp.userData.t+t/7000)%1;sp.position.set(1.25+Math.sin(u*9+sp.userData.t*20)*.18,.05+u*2.2,1.5+Math.cos(u*7)*.1);sp.scale.setScalar(.3+u*1.4);sp.material.opacity=calm?0:Math.sin(u*Math.PI)*.30*(.15+.85*LWS.lamp)}
 if(MIR){MIR.update(scene,cam);PF.render(scene,cam)}else gl.render(scene,cam)})(last);
addEventListener('keydown',e=>{if(stage=='bankomat'&&!zoomed&&(e.key=='Enter'||e.key==' ')&&e.target==document.body){e.preventDefault();armed?enter():arm()}});
document.fonts?.ready.then(()=>{screen()});setTimeout(()=>{screen();atm.classList.add('gl')},60);
})();
