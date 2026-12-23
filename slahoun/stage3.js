/* ================= KONCERT – 3D pódium k přehrávači: kapela, světla do beatu, dav a kamera jako v klipu ================= */
(function(){
if(!window.THREE||!window.Char3D)return;
const T3=THREE,R=Math.random,cl=(x,a,b)=>Math.max(a,Math.min(b,x)),lerp=(a,b,k)=>a+(b-a)*k,sin=Math.sin,cos=Math.cos,V=(x,y,z)=>new T3.Vector3(x,y,z);
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const MS=o=>new T3.MeshStandardMaterial(o),MB=o=>new T3.MeshBasicMaterial(o);
const cnv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f&&f(c.getContext('2d'),w,h);return c};
const tex=c=>{const t=new T3.CanvasTexture(c);t.encoding=T3.sRGBEncoding;t.anisotropy=4;return t};
const FONT='"Saira Extra Condensed",Impact,sans-serif';
const PAL=[['#7a2cff','#2f6bff','#ff2fd0','#38d6ff'],['#ff7a1e','#ffb648','#ff2a3a','#ffe2a0']];
let PF,MIR,stg,gl,cv,scene,cam,A,B,C_,sofa,M=[],led,ledC,ledT,beams=[],crowd,arms,phones,bills,cat,cones=[],tubes=[],floorM,edgeM,hemi,key,rim1,rim2,spot,ok=null,W=0,H=0,mode=-1,lastT=0,kick=0,avg=.4,hot=0,shot=0,shotAt=-1,lead=0,leadAt=-1,bT=9,burst=0,E=new Float32Array(24),slow=0,frames=0;
const LN=78,PN=26,BN=150,BL=Array.from({length:BN},()=>({l:9,p:V(0,-9,0),v:V(0,0,0),r:R()*6,w:R()*6})),CR=[],o=new T3.Object3D(),tc=new T3.Color();
function build(){if(ok!==null)return ok;ok=false;try{gl=new T3.WebGLRenderer({antialias:true,powerPreference:'high-performance'})}catch{return false}
 cv=gl.domElement;cv.id='bg';cv.style.touchAction='none';cv.setAttribute('role','img');cv.setAttribute('aria-label','Kapela na pódiu');
 gl.setPixelRatio(Math.min(devicePixelRatio||1,1.5));gl.outputEncoding=T3.sRGBEncoding;gl.toneMapping=T3.ACESFilmicToneMapping;gl.toneMappingExposure=1.05;
 scene=new T3.Scene();scene.fog=new T3.Fog('#0a0418',14,46);cam=new T3.PerspectiveCamera(42,1,.2,140);A=new T3.Group();B=new T3.Group();C_=new T3.Group();scene.add(A,B,C_);
 hemi=new T3.HemisphereLight('#a890ff','#160820',.45);key=new T3.DirectionalLight('#ffe9d8',.75);key.position.set(1.5,5,8);rim1=new T3.DirectionalLight('#8a3cff',2.2);rim1.position.set(-6,5,-6);rim2=new T3.DirectionalLight('#2f8bff',2.0);rim2.position.set(6,4,-6);scene.add(hemi,key,rim1,rim2);
 spot=new T3.PointLight('#fff',1.2,9,1.6);spot.position.set(0,5,3);scene.add(spot);
 // pódium
 const fl=cnv(512,512,(c,w,h)=>{c.fillStyle='#14101c';c.fillRect(0,0,w,h);for(let i=0;i<5000;i++){c.fillStyle=R()<.5?'#ffffff08':'#0005';c.fillRect(R()*w,R()*h,R()*22,1.5)}c.strokeStyle='#0009';c.lineWidth=4;for(let x=0;x<=w;x+=128)for(let y=0;y<=h;y+=128)c.strokeRect(x,y,128,128)}),ft=tex(fl);ft.wrapS=ft.wrapT=T3.RepeatWrapping;ft.repeat.set(3,2);
 floorM=MS({map:ft,roughness:.28,metalness:.55});const st=new T3.Mesh(new T3.BoxGeometry(13,1.1,7.4),floorM);stg=st;st.receiveShadow=true;st.position.set(0,-.55,-1.2);scene.add(st);
 edgeM=MB({color:'#7a2cff',toneMapped:false});for(const y of[-.08,-1.0]){const e=new T3.Mesh(new T3.BoxGeometry(13.05,.07,.06),edgeM);e.position.set(0,y,2.53);scene.add(e)}
 const gr=new T3.Mesh(new T3.PlaneGeometry(90,60),MB({color:'#050308'}));gr.rotation.x=-Math.PI/2;gr.position.set(0,-1.12,10);scene.add(gr);
 const glow=tex(cnv(128,128,c=>{const g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'#fff');g.addColorStop(.3,'#fff7');g.addColorStop(1,'#fff0');c.fillStyle=g;c.fillRect(0,0,128,128)}));
 // A: plátno, rampa, bedny, trubice
 ledC=cnv(640,300);ledT=tex(ledC);led=new T3.Mesh(new T3.PlaneGeometry(12.4,5.8),MB({map:ledT,toneMapped:false,fog:false}));led.position.set(0,3.5,-4.7);A.add(led);
 const fr=MS({color:'#1a1822',metalness:.8,roughness:.4});for(const[w,h,x,y]of[[12.9,.25,0,.5],[12.9,.25,0,6.5],[.25,6.2,-6.35,3.5],[.25,6.2,6.35,3.5]]){const m=new T3.Mesh(new T3.BoxGeometry(w,h,.3),fr);m.position.set(x,y,-4.7);A.add(m)}
 for(const y of[7.0,7.5]){const m=new T3.Mesh(new T3.BoxGeometry(15,.08,.08),fr);m.position.set(0,y,-1.6);C_.add(m)}for(let i=0;i<24;i++){const m=new T3.Mesh(new T3.BoxGeometry(.05,.74,.05),fr);m.position.set(-7.2+i*.626,7.25,-1.6);m.rotation.z=i%2?.7:-.7;C_.add(m)}
 const cg=new T3.ConeGeometry(1.25,13,28,1,true);cg.translate(0,-6.5,0);const ct=tex(cnv(4,256,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#fff');g.addColorStop(.25,'#777');g.addColorStop(1,'#000');c.fillStyle=g;c.fillRect(0,0,w,h)}));
 for(let i=0;i<8;i++){const g=new T3.Group();g.position.set(-5.95+i*1.7,6.9,-1.6);const hd=new T3.Mesh(new T3.CylinderGeometry(.16,.22,.42,14),fr);hd.position.y=-.1;g.add(hd);const m=MB({map:ct,transparent:true,opacity:.2,depthWrite:false,blending:T3.AdditiveBlending,side:T3.DoubleSide,fog:false,toneMapped:false}),c=new T3.Mesh(cg,m);c.position.y=-.25;g.add(c);const s=new T3.Sprite(new T3.SpriteMaterial({map:glow,transparent:true,depthWrite:false,blending:T3.AdditiveBlending,fog:false,toneMapped:false}));s.scale.set(1.3,1.3,1);s.position.y=-.35;g.add(s);C_.add(g);beams.push({g,m,s,k:i})}
 const bx=MS({color:'#121016',roughness:.75}),cm=MS({color:'#2a2734',roughness:.5,metalness:.3});for(const s of[-1,1])for(let j=0;j<2;j++){const b=new T3.Mesh(new T3.BoxGeometry(1.35,1.7,1.1),bx);b.position.set(s*5.4,.85+j*1.72,.9);b.rotation.y=-s*.22;C_.add(b);for(const[y,r]of[[-.32,.45],[.45,.25]]){const c=new T3.Mesh(new T3.CylinderGeometry(r,r*.55,.14,28),cm);c.rotation.x=Math.PI/2;c.position.set(0,y,.56);b.add(c);cones.push(c)}}
 if(window.Cat3D){cat=Cat3D.sit(.14,.75);cat.scale.setScalar(.62);cat.position.set(5.35,3.42,.95);cat.rotation.y=-.35;scene.add(cat)}
 for(const s of[-1,1])for(let j=0;j<3;j++){const m=MB({color:'#38d6ff',toneMapped:false,fog:false}),t=new T3.Mesh(new T3.CylinderGeometry(.05,.05,3.4,10),m);t.position.set(s*(7.2+j*.9),2.4,-2-j*1.2);A.add(t);const q=new T3.Sprite(new T3.SpriteMaterial({map:glow,color:'#38d6ff',transparent:true,opacity:.55,depthWrite:false,blending:T3.AdditiveBlending}));q.scale.set(1.8,5,1);q.position.copy(t.position);A.add(q);tubes.push([m,q])}
 // B: střecha nad městem, dolar místo měsíce
 {const mc=cnv(512,512,c=>{const g=c.createLinearGradient(0,20,0,492);g.addColorStop(0,'#fff0cf');g.addColorStop(1,'#ff8a4a');c.fillStyle=g;c.beginPath();c.arc(256,256,240,0,7);c.fill();c.fillStyle='#7a1420';c.font='900 380px '+FONT;c.textAlign='center';c.textBaseline='middle';c.fillText('$',256,276)});
  const m=new T3.Mesh(new T3.PlaneGeometry(13,13),MB({map:tex(mc),transparent:true,fog:false,toneMapped:false}));m.position.set(0,8.4,-34);B.add(m);const h=new T3.Sprite(new T3.SpriteMaterial({map:glow,color:'#ff7a30',transparent:true,opacity:.55,depthWrite:false,fog:false,blending:T3.AdditiveBlending}));h.scale.set(34,34,1);h.position.set(0,8.4,-35);B.add(h);
  const sk=cnv(2048,512,(c,w,hh)=>{let x=0;while(x<w){const a=40+R()*90,b=120+R()*330;c.fillStyle='#120a1a';c.fillRect(x,hh-b,a,b);for(let y=hh-b+10;y<hh-6;y+=15)for(let q=x+7;q<x+a-8;q+=13)if(R()<.26){c.fillStyle=R()<.8?'#ffc070':'#ff6a4a';c.fillRect(q,y,6,8)}x+=a+R()*5}});
  for(const[r,y,o_]of[[30,3.2,1],[24,.2,1]]){const t=tex(sk);t.wrapS=T3.RepeatWrapping;t.repeat.set(1,1);t.offset.x=r/50;const s=new T3.Mesh(new T3.CylinderGeometry(r,r,11,48,1,true,Math.PI-1.25,2.5),MB({map:t,transparent:true,side:T3.BackSide,fog:false,alphaTest:.5}));s.position.y=y;s.position.z=0;B.add(s)}
  const dm=new T3.Mesh(new T3.SphereGeometry(70,24,14),MB({map:tex(cnv(8,256,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#0a0620');g.addColorStop(.36,'#2a1048');g.addColorStop(.5,'#8a2a4a');g.addColorStop(.56,'#e0643a');g.addColorStop(.6,'#1a0a14');c.fillStyle=g;c.fillRect(0,0,w,h)})),side:T3.BackSide,fog:false,depthWrite:false}));B.add(dm);
  const bm=MB({color:'#ffd690',toneMapped:false});for(const s of[-1,1]){for(let i=0;i<13;i++){const u=i/12,x=lerp(-6.4,6.4,u),y=5.6-Math.sin(u*Math.PI)*(s>0?1.0:1.5),z=s>0?1.2:-4;const b=new T3.Mesh(new T3.SphereGeometry(.075,10,8),bm);b.position.set(x,y,z);B.add(b);const q=new T3.Sprite(new T3.SpriteMaterial({map:glow,color:'#ffae50',transparent:true,opacity:.6,depthWrite:false,blending:T3.AdditiveBlending}));q.scale.set(.8,.8,1);q.position.copy(b.position);B.add(q)}}
  const wl=new T3.Mesh(new T3.BoxGeometry(13,.8,.35),MS({color:'#3a2a2c',roughness:.9}));wl.position.set(0,.4,-4.7);B.add(wl)}
 // kapela
 M=[0,2,1].map((i,j)=>{const m=Char3D.make(i,.07);m.scale.setScalar(.86);m.userData={x:(j-1)*2,z:0,i};scene.add(m);const sh=new T3.Mesh(new T3.PlaneGeometry(2.3,1.5),MB({map:glow,color:'#000',transparent:true,opacity:.6,depthWrite:false}));sh.rotation.x=-Math.PI/2;sh.position.y=.02;scene.add(sh);m.userData.sh=sh;return m});
 sofa=Sofa3D.make('#ffffff');sofa.position.set(0,.01,-.75);B.add(sofa);
 {const rc=cnv(512,320,(c,w,h)=>{c.fillStyle='#5a1220';c.fillRect(0,0,w,h);c.strokeStyle='#d9a441';for(const[k,l]of[[14,7],[34,3],[70,4]]){c.lineWidth=l;c.strokeRect(k,k*.8,w-2*k,h-1.6*k)}c.fillStyle='#d9a441';c.font='900 150px '+FONT;c.textAlign='center';c.textBaseline='middle';c.fillText('$',w/2,h/2+8);for(let i=0;i<9000;i++){c.fillStyle=R()<.5?'#0002':'#fff1';c.fillRect(R()*w,R()*h,2,2)}});const m=new T3.Mesh(new T3.PlaneGeometry(6.8,3.6),MS({map:tex(rc),roughness:.95}));m.rotation.x=-Math.PI/2;m.position.set(0,.012,.9);B.add(m);
  // bednička s penězi před gaučem a stojací lampa
  const wd=MS({color:'#2c1a0d',roughness:.8});for(let k=0;k<4;k++){const p=new T3.Mesh(new T3.BoxGeometry(1.7,.13,.95),wd);p.position.set(3.95,.09+k*.15,.5);p.rotation.y=-.18;B.add(p)}const mb=MS({color:'#4f7a4a',roughness:.85});for(let k=0;k<7;k++){const p=new T3.Mesh(new T3.BoxGeometry(.42,.075,.2),mb);p.position.set(3.7+(k%2)*.5,.66+(k>>1)*.078,.45+(k%3)*.05);p.rotation.y=-.2+R()*.3;B.add(p)}
  const lp=MS({color:'#15110f',metalness:.6,roughness:.4}),po=new T3.Mesh(new T3.CylinderGeometry(.035,.035,3.6,10),lp);po.position.set(-3.9,1.8,-1.2);B.add(po);const sh=new T3.Mesh(new T3.CylinderGeometry(.34,.56,.62,28,1,true),MB({color:'#ffcf8a',side:T3.DoubleSide,toneMapped:false}));sh.position.set(-3.9,3.7,-1.2);B.add(sh);const q=new T3.Sprite(new T3.SpriteMaterial({map:glow,color:'#ffb050',transparent:true,opacity:.6,depthWrite:false,blending:T3.AdditiveBlending}));q.scale.set(4,4,1);q.position.copy(sh.position);B.add(q);const pl=new T3.PointLight('#ffb060',1.3,8,1.5);pl.position.set(-2.9,3.4,.1);B.add(pl)}
 // dav: hlavy a ramena, ruce nahoře, mobily
 // dvě bedny, na kterých sedí ti, co zrovna nerapují
 {const cs=MS({color:'#17151d',roughness:.6,metalness:.2}),al=MS({color:'#8b8f9a',roughness:.35,metalness:.9}),st=tex(cnv(256,128,(c,w,h)=>{c.fillStyle='#17151d';c.fillRect(0,0,w,h);c.fillStyle='#d11a26';c.font='900 84px '+FONT;c.textAlign='center';c.textBaseline='middle';c.fillText('$LAHOUN',w/2,h/2+4)}));for(const s of[-1,1]){const g=new T3.Group();g.position.set(s*2.15,0,-.85);g.rotation.y=-s*.16;C_.add(g);const b=new T3.Mesh(new T3.BoxGeometry(1.5,.60,.95),[cs,cs,cs,cs,MS({map:st,roughness:.6}),cs]);b.position.y=.33;b.castShadow=b.receiveShadow=true;g.add(b);for(const y of[.045,.62])for(const z of[-.47,.47]){const e=new T3.Mesh(new T3.BoxGeometry(1.53,.05,.05),al);e.position.set(0,y,z);g.add(e)}for(const x of[-.75,.75])for(const z of[-.47,.47]){const e=new T3.Mesh(new T3.BoxGeometry(.05,.6,.05),al);e.position.set(x,.33,z);g.add(e)}}}
 {const bg=new T3.SphereGeometry(.25,14,12),sg=new T3.LatheGeometry([[0,.62],[.085,.60],[.095,.44],[.20,.36],[.40,.27],[.50,.12],[.53,-.1],[.47,-.6],[.45,-1.6]].map(q=>new T3.Vector2(...q)),18),dkm=MB({color:'#08060d'});const mk=(g,n)=>{const m=new T3.InstancedMesh(g,dkm,n);m.frustumCulled=false;C_.add(m);return m};crowd=[mk(bg,LN),mk(sg,LN)];const ag=new T3.LatheGeometry([[.13,0],[.10,.55],[.075,1.0],[.07,1.06],[.105,1.14],[.10,1.26],[.05,1.36],[0,1.38]].map(q=>new T3.Vector2(...q)),10);arms=mk(ag,LN);
  phones=new T3.InstancedMesh(new T3.PlaneGeometry(.15,.26),MB({color:'#dfe9ff',side:T3.DoubleSide,toneMapped:false}),PN);phones.frustumCulled=false;C_.add(phones);for(let i=0;i<LN;i++){const r=i/LN*6|0;CR.push({x:(R()-.5)*(12+r*2.4),z:4.0+r*1.15+R()*.6,h:-.55+R()*.35,p:R()*6,a:R()<.55,s:R()<.5?-1:1})}}
 const bc=cnv(256,128,(c,w,h)=>{c.fillStyle='#d9e8c8';c.fillRect(0,0,w,h);c.strokeStyle='#1f5a2a';c.lineWidth=9;c.strokeRect(9,9,w-18,h-18);c.fillStyle='#1f5a2a';c.font='900 92px '+FONT;c.textAlign='center';c.textBaseline='middle';c.fillText('$',w/2,h/2+6)});bills=new T3.InstancedMesh(new T3.PlaneGeometry(.42,.21),MB({map:tex(bc),side:T3.DoubleSide,color:'#cfcfcf'}),BN);bills.frustumCulled=false;scene.add(bills);
 if(window.GFX){PF=GFX.post(gl,{thr:.80,vig:.45,ca:.0010,con:.10,grain:.035,lift:[.006,.003,.014]});MIR=GFX.mirror(gl,{w:13,h:7.4,y:.006,res:.42,amt:.85,f0:.22,pow:2.2,puddle:.3,scale:.8,streak:.03,wob:.008,fade:40,hide:()=>[stg,bills,...crowd,arms,phones,...M.map(m=>m.userData.sh)]});MIR.position.z=-1.2;scene.add(MIR)}
 gl.shadowMap.enabled=true;gl.shadowMap.type=T3.PCFSoftShadowMap;key.castShadow=true;key.shadow.mapSize.set(1024,1024);const kc=key.shadow.camera;kc.left=-6;kc.right=6;kc.top=6;kc.bottom=-4;kc.far=24;key.shadow.bias=-.0012;key.shadow.radius=5;
 {const ry=new T3.Raycaster(),v=new T3.Vector2();cv.addEventListener('pointerup',e=>{const b=cv.getBoundingClientRect();v.set((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2);ry.setFromCamera(v,cam);if(cat&&ry.intersectObject(cat,true).length){window.petMeow?.();window.petHearts?.(e.clientX,e.clientY-20,6);catJ=1;return}fire();shotAt=-99})}
 return ok=true}
function fire(){burst=1;for(const b of BL){const s=R()<.5?-1:1;b.l=0;b.p.set(s*(4.6+R()*.6),.4,1.6+R()*.8);b.v.set(-s*(1.2+R()*4.2),6.5+R()*5,(R()-.35)*3.6)}window.noise?.(.35,.22,1500)}
function screen(t,T,beats,pal){const c=ledC.getContext('2d'),w=640,h=300,fl=kick;const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#0a0220');g.addColorStop(.5,pal[0]);g.addColorStop(1,'#04041a');c.globalAlpha=1;c.fillStyle='#05020e';c.fillRect(0,0,w,h);c.globalAlpha=.35+.4*fl;c.fillStyle=g;c.fillRect(0,0,w,h);c.globalAlpha=1;
 const bar=Math.floor(beats/16)%4;c.textAlign='center';c.textBaseline='middle';
 if(bar==0||bar==2){for(let i=0;i<24;i++)for(const s of[-1,1]){const v=E[i]*h*.44+4,x=w/2+s*(i+.5)*(w/48);c.fillStyle=pal[(i>>3)%4];c.fillRect(x-5,h/2-v,10,v*2)}c.save();c.translate(w/2,h/2);c.scale(1+.16*fl,1+.16*fl);c.font='900 250px '+FONT;c.lineWidth=16;c.strokeStyle='#05020e';c.strokeText('$',0,14);c.fillStyle='#fff';c.fillText('$',0,14);c.restore()}
 else if(bar==1){const s=(T/9)%420;c.font='900 118px '+FONT;for(let r=-1;r<4;r++){c.fillStyle=r%2?pal[2]:'#ffffff';c.globalAlpha=r==1?1:.35;for(let k=-1;k<4;k++)c.fillText(r%2?t.n.toUpperCase():'$LAHOUN',k*420+(r%2?s:-s)+200,52+r*98)}c.globalAlpha=1}
 else{c.save();c.translate(w/2,h/2);for(let i=9;i>0;i--){const q=((i/9+beats/8)%1);c.strokeStyle=pal[i%4];c.globalAlpha=1-q;c.lineWidth=3+12*q;c.beginPath();for(let a=0;a<4;a++){const an=a*Math.PI/2+beats*.12+q;c.lineTo(cos(an)*q*430,sin(an)*q*430)}c.closePath();c.stroke()}c.restore();c.globalAlpha=1;const nm=['NEEDU','POPOUT','PKMELO'][lead];c.font='900 170px '+FONT;c.fillStyle='#fff';c.fillText(nm,w/2,h/2+10)}
 for(let y=0;y<h;y+=4){c.fillStyle='#0004';c.fillRect(0,y,w,1.4)}ledT.needsUpdate=true}
const sm=u=>u*u*(3-2*u);
function shots(k,u,po,T){const L=M[lead].position,d=po?1.0:1,W_=(w,h=0)=>Math.max(h/2/Math.tan(cam.fov*Math.PI/360),w/2/Math.tan(cam.fov*Math.PI/360)/Math.min(1.35,cam.aspect));
 switch(k){case 0:return[V(lerp(-2.4,2.0,u),lerp(1.4,3.6,sm(u)),W_(6.3)+1),V(0,2.05,0)];
 case 1:return[V(L.x+lerp(1.5,.5,u),2.5,L.z+W_(2.5,3.5)),V(L.x,2.35,L.z)];
 case 2:return[V(lerp(-3.6,-2.2,u),po?.95:.5,W_(po?6:7)+.5),V(.2,2.5,-1)];
 case 3:return[V(lerp(1.9,.4,u),lerp(3.5,2.9,u),-4.1),V(lerp(-.6,.2,u),1.2,6)];
 case 4:{const a=lerp(-.85,.7,u),r=W_(5.2,5);return[V(sin(a)*r,1.7+u,cos(a)*r),V(0,2,0)]}
 case 5:{const S=M[(lead+1)%3].position;return[V(S.x-1.1,1.2,S.z+W_(3.1,4.6)),V(S.x,2.05,S.z)]}
 case 6:return[V(4.3,3.7,W_(2.5,2.9)+.6),V(5.2,3.85,.9)];
 default:return[V(lerp(0,.3,u),lerp(6.8,5.2,u),W_(7.5)),V(0,1.6,-.5)]}}
function couch(k,u,po){const hd=i=>{const c=sofa.c[i];return V(c[0],c[1],c[2]-.75)},L=hd(lead),W_=(w,h=0)=>Math.max(h/2/Math.tan(cam.fov*Math.PI/360),w/2/Math.tan(cam.fov*Math.PI/360)/Math.min(1.35,cam.aspect));
 switch(k){case 0:return[V(lerp(-1.1,.7,u),lerp(2.9,2.3,sm(u)),W_(lerp(7.6,6.6,u))),V(0,1.95,-.6)];
 case 1:return[V(L.x+lerp(-.7,.1,u),L.y+.05,L.z+W_(lerp(2.5,2.1,u),2.7)+.3),V(L.x,L.y-.35,L.z)];
 case 2:return[V(lerp(-4.0,-3.1,u),1.5,W_(5.8)*.86),V(.1,1.95,-.6)];
 case 3:{const S=hd((lead+1)%3);return[V(S.x+lerp(.8,.2,u),S.y+.15,S.z+W_(2.5,2.8)+.3),V(S.x,S.y-.4,S.z)]}
 case 4:{const a=lerp(.62,-.5,u),r=W_(6.4);return[V(sin(a)*r,2.4,cos(a)*r),V(0,1.95,-.6)]}
 case 5:return[V(-2.6,1.2,W_(2.4,2.5)+1.0),V(-2.85,.95,.7)];
 default:return[V(0,lerp(5.8,4.0,sm(u)),W_(8.4)),V(0,2.5,-1)]}}
const ORD=[[0,1,4,2,5,3,7,1,2,6],[6,1,0,3,4,1,2,5]];
function frame(t,lv,T,isOn,pos){if(!build())return;const ti=TR.indexOf(t)==1?1:0,dt=cl((T-lastT)/1000,0,.05);if(T-lastT>40&&T-lastT<200)slow++;else slow=Math.max(0,slow-.3);lastT=T;if(slow>50&&gl.getPixelRatio()>.9){if(MIR&&MIR.cfg.res>.25){MIR.cfg.res*=.6}else gl.setPixelRatio(gl.getPixelRatio()*.8);W=0;slow=0}
 const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;const po=w<h;if(w!=W||h!=H){W=w;H=h;gl.setSize(w,h,false);cam.aspect=w/h;cam.fov=po?52:40;cam.setViewOffset(w,h,0,h*(po?.10:.07),w,h);cam.updateProjectionMatrix()}
 if(mode!=ti){mode=ti;A.visible=C_.visible=!ti;B.visible=!!ti;if(cat){if(ti){cat.position.set(-3.05,.02,.95);cat.scale.setScalar(.62)}else{cat.position.set(5.35,3.42,.95);cat.scale.setScalar(.62)}}M.forEach((m,j)=>{m.userData.seat=-1});scene.fog.color.set(ti?'#2a0f1c':'#0a0418');scene.background=new T3.Color(ti?'#120614':'#05020c');hemi.color.set(ti?'#ffb890':'#a890ff');rim1.color.set(ti?'#ff7a30':'#8a3cff');rim2.color.set(ti?'#ff3a4a':'#2f8bff');shotAt=-1;leadAt=-1;shot=0}
 const pal=PAL[ti],bpm=(t.bpm||140)*(rate||1),beats=pos*bpm/60;
 const lo=(lv[1]+lv[2]+lv[3])/765;avg+=(lo-avg)*(1-Math.exp(-dt*1.2));const kk=isOn?cl((lo-avg)*5,0,1):0;kick=Math.max(kk,kick*Math.exp(-dt*7));hot+=((isOn?cl(lo*1.4,0,1):0)-hot)*(1-Math.exp(-dt*2));for(let i=0;i<24;i++){const v=Math.pow(lv[2+i*4]/255,1.5);E[i]=v>E[i]?v:E[i]*Math.exp(-dt*6)}
 // kdo je u mikrofonu a střih kamery po taktech
 const lb=Math.floor(beats/64);if(lb!=leadAt){if(leadAt>=0&&isOn)fire();leadAt=lb;lead=((lb%3)+3)%3}
 const len=ti?16:8,sb=Math.floor(beats/len);if(shotAt==-99){shot++;shotAt=sb;shT=beats}else if(sb!=shotAt){shotAt=sb;shot=sb;shT=sb*len}
 const dp=beats/32|0;
 if(ti)sofa.tick(isOn?beats/2:T/2600,isOn?1.0:.35,isOn?lead:-1);
 // místa: 0 u mikrofonu, 1 a 2 na bednách; kdo jde rapovat, prohodí se s tím, kdo dorapoval
 if(M[0].userData.seat<0)M.forEach((m,j)=>{const s=(j-lead+3)%3;m.userData.seat=s;m.userData.x=s?(s==1?2.15:-2.15):0;m.userData.z=s?-.50:1.15});else if(M[lead].userData.seat){const o=M.find(m=>!m.userData.seat);o.userData.seat=M[lead].userData.seat;M[lead].userData.seat=0}
 M.forEach((m,j)=>{const u=m.userData,s=u.seat,a=s==0;m.micOn=a?1:0;m.beat=isOn?beats:0;
  m.visible=!ti;if(ti){u.sh.visible=false;return}
  {const tx=a?0:s==1?2.15:-2.15,dx=Math.abs(tx-u.x),tz=a?(dx>.4?2.05:1.15):(dx>.5?.1:-.50),v=2.1*dt,ex=tx-u.x,ez=tz-u.z,d=Math.hypot(ex,ez);if(d>.001){const k=Math.min(1,v*Math.min(1,.25+d)/d);u.x+=ex*k;u.z+=ez*k}const mv=dx>.12;m.position.set(u.x,0,u.z);
   const ry=mv?(ex>0?1.15:-1.15):a?0:-u.x*.10;u.r=(u.r||0)+(ry-(u.r||0))*(1-Math.exp(-dt*7));m.rotation.y=u.r;m.micOn=a&&!mv?1:0;
   if(mv)m.pose('walk',T/1050,dt,12);else if(a)m.pose(isOn?'mc':'n0',isOn?beats:T/900,dt,9);else m.pose(s==1?'b0':'b1',isOn?beats:T/1400,dt,9);u.sh.visible=a||mv;u.sh.position.set(u.x,.02,u.z)}
  m.mesh.material.color.setScalar(a?1.08:.9)});
 spot.position.set(M[lead].position.x,4.6,3.2);spot.intensity=1.1+1.2*kick;
 const cc=Math.floor(beats/4);beams.forEach((b,i)=>{const s=T/1000,md=Math.floor(beats/32)%3;let rx,rz;if(!isOn){rx=.5;rz=0}else if(md==0){rx=.35+.45*sin(s*1.1+i*.5);rz=.5*sin(s*.8+i*.8)}else if(md==1){rx=.25;rz=(i%2?1:-1)*(.2+.55*Math.abs(sin(beats*Math.PI/8)))}else{rx=-.2+.5*sin(beats*Math.PI/8+i*.4);rz=(i-3.5)*.13}b.g.rotation.x+=(-rx-b.g.rotation.x)*.12;b.g.rotation.z+=(rz-b.g.rotation.z)*.12;tc.set(pal[(i+cc)%4]);b.m.color.lerp(tc,.25);b.s.material.color.copy(b.m.color);const on=isOn?(.10+.28*kick+.10*hot):.05;b.m.opacity=ti?on*.6:on;b.s.material.opacity=.35+.65*kick});
 tc.set(pal[cc%4]);edgeM.color.lerp(tc,.2);cones.forEach(c=>c.position.z=.56+.09*kick);tubes.forEach(([m,q],i)=>{const v=isOn?.35+.65*((Math.floor(beats)+i)%3==0?1:kick):.4;m.color.set(i%2?'#38d6ff':'#7a5cff').multiplyScalar(.3+v);q.material.opacity=.2+.5*v});
 for(let i=0;i<LN;i++){const c=CR[i],j=isOn?Math.abs(sin(beats*Math.PI/2+c.p*.25))*(.10+.16*hot):0,nr=Math.hypot(c.x-cam.position.x,c.z-cam.position.z)<2.6,y=nr?-12:c.h+j;o.rotation.set(0,0,0);o.scale.set(1,1.2,1.05);o.position.set(c.x,y+.44,c.z);o.updateMatrix();crowd[0].setMatrixAt(i,o.matrix);o.scale.set(1,1,.62);o.position.y=y-.36;o.updateMatrix();crowd[1].setMatrixAt(i,o.matrix);o.scale.set(1,1,1);o.position.set(c.x+c.s*.42,c.a?y-.18:-9,c.z);o.rotation.set(-.2,0,-c.s*(.12+.16*sin(beats*Math.PI/2+c.p)));o.updateMatrix();arms.setMatrixAt(i,o.matrix);
  if(i%3==0&&i/3<PN){const k=i/3;o.position.set(c.x+c.s*(.4+.16),c.a?y+1.12:-9,c.z-.08);o.rotation.set(.1,0,c.s*.1);o.updateMatrix();phones.setMatrixAt(k,o.matrix)}}
 crowd[0].instanceMatrix.needsUpdate=crowd[1].instanceMatrix.needsUpdate=arms.instanceMatrix.needsUpdate=phones.instanceMatrix.needsUpdate=true;
 if(burst){let live=0;BL.forEach((b,i)=>{b.l+=dt;if(b.l<7&&b.p.y>-1.1&&b.p.distanceTo(cam.position)>2.4){live++;b.v.y-=(b.v.y>-1.1?9:0)*dt;if(b.v.y<-1.1)b.v.y=-1.1-.3*sin(T/200+i);b.v.x*=.985;b.v.z*=.985;b.p.addScaledVector(b.v,dt);b.p.x+=sin(T/300+i)*.012;o.scale.setScalar(1)}else{o.scale.setScalar(0);if(b.l<7&&b.p.y>-1.1){live++;b.p.addScaledVector(b.v,dt);b.v.y-=2*dt}}o.position.copy(b.p);o.rotation.set(b.r+b.l*3.1,b.w+b.l*1.3,b.r);o.updateMatrix();bills.setMatrixAt(i,o.matrix)});bills.instanceMatrix.needsUpdate=true;if(!live)burst=0}
 cat&&cat.tick(T,dt,cam.position);if(cat){cat.position.y=(ti?.02:3.42)+.05*kick+Math.abs(sin(catJ*9))*catJ*.35;catJ*=Math.exp(-dt*2.5);cat.rotation.z=isOn?.05*sin(beats*Math.PI/2):0}
 if(!ti&&(frames++%2==0))screen(t,T,beats,pal);
 const u=cl((beats-shT)/len,0,1),[p,l]=(ti?couch:shots)(calm?0:ORD[ti][((shot%ORD[ti].length)+ORD[ti].length)%ORD[ti].length],calm?.5:u,po,T);cam.position.copy(p);cam.position.x+=sin(T/900)*.05;cam.position.y+=sin(T/700)*.04;cam.lookAt(l);{const bk=p.z<-2;rim1.intensity=bk?.5:2.2;rim2.intensity=bk?.5:2;key.intensity=bk?.35:ti?.42:.75;hemi.intensity=ti?.28:.45}if(!calm){cam.rotateZ(sin(T/1900)*.02);cam.zoom=1+.03*kick}cam.updateProjectionMatrix();
 if(PF){PF.zoom=0;MIR.uni.PD.value=ti?.75:.25;MIR.uni.A.value=ti?.55:.85;PF.bloom=(ti?.16:.24)+.16*kick;MIR.update(scene,cam);PF.render(scene,cam)}else gl.render(scene,cam)}
let shT=0,catJ=0;
window.Stage3={frame,get el(){return build()?cv:null},fire,_shot(k){ORD[0]=ORD[1]=[k]},_i:()=>[lead,shot,kick,slow]};
})();
