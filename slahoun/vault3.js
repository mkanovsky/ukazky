/* Trezor jako 3D místnost. Žádné bloudění: svítící dveře, kamera sama projede dovnitř
   a zastaví před schránkami. Tažením se rozhlížíš, klepnutím otvíráš. Bez WebGL zůstane 2D trezor. */
(()=>{
if(!window.THREE||!window.VAULTR)return;
const T3=THREE;let gl;try{gl=new T3.WebGLRenderer({antialias:true,powerPreference:'high-performance'})}catch{return}
if(!gl.getContext())return;
const cv=gl.domElement;cv.className='v3c';
gl.setPixelRatio(Math.min(devicePixelRatio||1,1.6));gl.outputEncoding=T3.sRGBEncoding;gl.toneMapping=T3.ACESFilmicToneMapping;gl.toneMappingExposure=.95;gl.shadowMap.enabled=true;gl.shadowMap.type=T3.PCFSoftShadowMap;
const scene=new T3.Scene();scene.background=new T3.Color('#030203');scene.fog=new T3.FogExp2('#060304',.075);
const cam=new T3.PerspectiveCamera(55,1,.25,26);
const TL=new T3.TextureLoader(),tx=(n,rx,ry)=>{const t=TL.load(n);t.encoding=T3.sRGBEncoding;t.anisotropy=8;if(rx){t.wrapS=t.wrapT=T3.RepeatWrapping;t.repeat.set(rx,ry)}return t};
const cnv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f&&f(c.getContext('2d'),w,h);return c};
const ctex=c=>{const t=new T3.CanvasTexture(c);t.encoding=T3.sRGBEncoding;t.anisotropy=8;return t};
const MS=o=>new T3.MeshStandardMaterial(o);
const add=(g,m,x,y,z,sh=true,rc=true)=>{const o=new T3.Mesh(g,m);o.position.set(x,y,z);o.castShadow=sh;o.receiveShadow=rc;scene.add(o);return o};
{const pm=new T3.PMREMGenerator(gl),es=new T3.Scene();es.background=new T3.Color('#040304');
 const q=(w,h,c,x,y,z,rx=0,ry=0)=>{const m=new T3.Mesh(new T3.PlaneGeometry(w,h),new T3.MeshBasicMaterial({color:c,side:T3.DoubleSide}));m.position.set(x,y,z);m.rotation.set(rx,ry,0);es.add(m)};
 q(3,.25,'#c8b49c',0,3,0,Math.PI/2);q(3,.25,'#c8b49c',0,3,-3,Math.PI/2);q(4,.6,'#a01018',-3,1,-2,0,Math.PI/2);q(4,.6,'#a01018',3,1,-2,0,-Math.PI/2);
 scene.environment=pm.fromScene(es,.04).texture;pm.dispose()}

/* ---- materiály ---- */
/* ocelové panely s nýty, kreslené v prohlížeči (žádné natažené obrázky) */
function panelC(seed,base){return cnv(1024,1024,(c,W,H)=>{const r=rng(seed);c.fillStyle=base;c.fillRect(0,0,W,H);
 for(let y=0;y<H;y+=2){c.fillStyle=`rgba(255,255,255,${r()*.035})`;c.fillRect(0,y,W,1);c.fillStyle=`rgba(0,0,0,${r()*.05})`;c.fillRect(r()*W,y,40+r()*200,1)}
 for(let py=0;py<2;py++)for(let px=0;px<2;px++){const x=px*512,y=py*512,g=c.createLinearGradient(x,y,x+512,y+512);g.addColorStop(0,'#ffffff10');g.addColorStop(1,'#00000030');c.fillStyle=g;c.fillRect(x+6,y+6,500,500);
  c.strokeStyle='#00000099';c.lineWidth=6;c.strokeRect(x+3,y+3,506,506);c.strokeStyle='#ffffff22';c.lineWidth=2;c.strokeRect(x+9,y+9,494,494);
  for(const[a,b]of[[24,24],[488,24],[24,488],[488,488],[256,24],[256,488],[24,256],[488,256]]){const q=c.createRadialGradient(x+a-3,y+b-3,1,x+a,y+b,11);q.addColorStop(0,'#e8eaee');q.addColorStop(.6,'#70747c');q.addColorStop(1,'#1a1b1f');c.fillStyle=q;c.beginPath();c.arc(x+a,y+b,10,0,7);c.fill()}}
 for(let i=0;i<14;i++){const x=r()*W,y=r()*H,g=c.createRadialGradient(x,y,0,x,y,60+r()*120);g.addColorStop(0,'#3a1c1222');g.addColorStop(1,'#0000');c.fillStyle=g;c.fillRect(0,0,W,H)}})}
const pt=(c,rx,ry)=>{const t=ctex(c);t.wrapS=t.wrapT=T3.RepeatWrapping;t.repeat.set(rx,ry);return t};
const pc1=panelC(3,'#3c3e44'),steel=MS({map:pt(pc1,4,1.6),roughness:.42,metalness:.88}),steelS=MS({color:'#4d5058',roughness:.3,metalness:.95}),dark=MS({color:'#0e0e10',roughness:.55,metalness:.6});
const floorC=cnv(1024,1024,(c,W,H)=>{c.fillStyle='#070607';c.fillRect(0,0,W,H);const r=rng(4);for(let y=0;y<8;y++)for(let x=0;x<8;x++){c.fillStyle=(x+y)%2?'#0d0b0c':'#1a1416';c.fillRect(x*128+2,y*128+2,124,124)}for(let i=0;i<4000;i++){c.fillStyle=r()<.5?'#ffffff08':'#0000001a';c.fillRect(r()*W,r()*H,2,2)}});
const ft=ctex(floorC);ft.wrapS=ft.wrapT=T3.RepeatWrapping;ft.repeat.set(4,6);
ft.repeat.set(4,2.4);const FLOOR=add(new T3.PlaneGeometry(8,5),MS({map:ft,roughness:.12,metalness:.7}),0,0,6.49,false);FLOOR.rotation.x=-Math.PI/2;
/* ---- schránky: skutečné krabice s dvířky a madly, i na bočních stěnách ---- */
const BW=.6,BH=.45,GAP=.05,doorG=new T3.BoxGeometry(BW-.03,BH-.03,.06),handG=new T3.CylinderGeometry(.018,.018,.12,10),knobG=new T3.CylinderGeometry(.03,.03,.025,16);
const zam=tx('r_zamceno.jpg'),fillM=MS({map:zam,color:'#5a5a5e',roughness:.38,metalness:.9});
const fillers=[];
function wallGrid(cols,rows,place,skip){const n=cols*rows,dm=new T3.InstancedMesh(doorG,[steelS,steelS,steelS,steelS,fillM,steelS],n),hm=new T3.InstancedMesh(handG,steelS,n),km=new T3.InstancedMesh(knobG,steelS,n);const o=new T3.Object3D();let i=0;
 for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){if(skip&&skip(c,r))continue;place(o,c,r);o.updateMatrix();dm.setMatrixAt(i,o.matrix);
  const h=o.clone();h.translateX(BW*.3);h.translateZ(.05);h.rotateZ(Math.PI/2);h.updateMatrix();hm.setMatrixAt(i,h.matrix);const k=o.clone();k.translateX(-BW*.25);k.translateY(BH*.2);k.translateZ(.04);k.rotateX(Math.PI/2);k.updateMatrix();km.setMatrixAt(i,k.matrix);i++}
 for(const m of[dm,hm,km]){m.count=i;m.castShadow=false;m.receiveShadow=true;m.userData.a='fill';scene.add(m);fillers.push(m)}}
const COL=9,ROW=5,X0=-((COL-1)*(BW+GAP))/2,Y0=.36+BH/2;
const SLOT=[4,5,3,6,2,7];// sloupce: písničky uprostřed, zapečetěné okolo

/* ---- místnost z Blenderu: šest světel zapečených zvlášť, postupně se rozsvítí; kov a mramor odrážejí skutečnou místnost ---- */
const un=(t,K)=>{const b=atob(t),u=new Uint8Array(b.length);for(let i=0;i<u.length;i++)u[i]=b.charCodeAt(i);return new K(u.buffer)};
function geoV(o){const g=new T3.BufferGeometry(),f=(a,k,n)=>{const r=new Float32Array(a.length);for(let i=0;i<r.length;i++)r[i]=k(a[i]);return new T3.BufferAttribute(r,n)};g.setAttribute('position',f(un(o.p,Int16Array),v=>v*o.s,3));g.setAttribute('normal',f(un(o.n,Int8Array),v=>v/127,3));g.setAttribute('color',f(un(o.c,Uint8Array),v=>(v/255)**2,3));g.setAttribute('uv',f(un(o.u,Uint16Array),v=>v/65535,2));const k=un(o.k,Uint8Array),q=new Float32Array(k.length);for(let i=0;i<k.length;i++)q[i]=i%2?k[i]/100:k[i];g.setAttribute('kg',new T3.BufferAttribute(q,2));g.setIndex(new T3.BufferAttribute(un(o.i,o.w?Uint32Array:Uint16Array),1));return g}
let nTx=0;const ldV=(f,rep)=>{nTx++;const t=TL.load(f,()=>{if(!--nTx)envDue=1});t.anisotropy=8;if(rep)t.wrapS=t.wrapT=T3.RepeatWrapping;return t};let envDue=0;
const V3_=(x,y,z)=>new T3.Vector3(x,y,z),LV={ceil:1,song:1,lampr:1,door:1,cove:1,amb:1};
const cubeR=new T3.WebGLCubeRenderTarget(256,{format:T3.RGBAFormat,generateMipmaps:true,minFilter:T3.LinearMipmapLinearFilter}),UV_={w0:{value:V3_(1,1,1)},w1:{value:V3_(1,1,1)},tm:{value:ldV('tm.webp',1)},tv:{value:ldV('tv.webp',1)},ev:{value:null},eo:{value:0}};
const vmat=(o,f)=>{const S=VAULTR.s;return new T3.ShaderMaterial({uniforms:{...UV_,t0:{value:ldV(f+'0.webp')},t1:{value:ldV(f+'1.webp')},s0:{value:V3_(S[o+'ceil'],S[o+'song'],S[o+'lampr'])},s1:{value:V3_(S[o+'door'],S[o+'cove'],S[o+'amb'])}},vertexColors:true,vertexShader:'attribute vec2 kg;varying vec3 P,N,C;varying vec2 u,k;void main(){P=position;N=normal;C=color;u=uv;k=kg;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`uniform sampler2D t0,t1,tm,tv;uniform samplerCube ev;uniform vec3 s0,s1,w0,w1;uniform float eo;varying vec3 P,N,C;varying vec2 u,k;
 vec3 lin(vec3 c){return pow(c,vec3(2.2));}float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
 void main(){vec3 n=normalize(N),a=C,E=vec3(0.);float K=k.x,g=k.y,met=smoothstep(.55,.65,g);
  if(K>1.5&&K<2.5){a=lin(texture2D(tm,P.xz/1.6).rgb);met=0.;g=.92;}
  else if(K>2.5&&K<3.5){a*=(.30+.22*h(floor(P.xz*120.)));met=0.;}
  else if(K>4.5&&K<5.5){a=lin(texture2D(tv,abs(n.x)>.5?P.zy*.45:abs(n.y)>.5?P.xz*.45:P.xy*.45).rgb);met=0.;}
  else if(K>5.5&&K<6.5){E=vec3(1.,.90,.74)*1.25*w0.x+.02;a=vec3(0.);}
  else if(K>6.5&&K<7.5){E=vec3(1.,.62,.28)*(.35+.9*smoothstep(1.42,1.74,P.y))*w0.z*.8;a*=.2;}
  vec3 x=texture2D(t0,u).rgb,y=texture2D(t1,u).rgb;x=x*x*s0*w0;y=y*y*s1*w1;
  vec3 I=vec3(1.,.84,.62)*x.r*.98+vec3(1.,.40,.20)*x.g*5.+vec3(1.,.60,.28)*x.b*2.4+vec3(.55,.68,1.)*y.r*1.5+vec3(1.,.50,.18)*y.g*2.6+vec3(.55,.50,.70)*y.b*.13;
  vec3 v=normalize(cameraPosition-P),c=a*I*(1.-.45*met);
  if(eo>.0){vec3 r=reflect(-v,n);vec3 q=r;vec3 bx=(sign(r)*vec3(4.,1.65,4.)-(P-vec3(0.,1.55,0.)))/(r+sign(r)*1e-4);q=(P-vec3(0.,1.55,0.))+r*min(bx.x,min(bx.y,bx.z));float ro=(1.-g)*6.5;vec3 e=textureCube(ev,q,ro).rgb;e*=e*1.9+.15;float f=pow(1.-max(dot(n,v),0.),5.),oc=clamp(dot(I,vec3(.5))*1.1+.12,0.,1.);
   vec3 F=mix(vec3(.05),min(a*2.4+.03,vec3(1.)),met);F+=(1.-F)*f*.8*g;c+=e*F*g*oc*eo;}
  c+=E;gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <encodings_fragment>
 }`})};
const ROOM=new T3.Group();for(const[o,f]of[['E','va_e'],['A','va_a']]){const m=new T3.Mesh(geoV(VAULTR[o]),vmat(o,f));m.frustumCulled=false;m.raycast=()=>{};ROOM.add(m)}scene.add(ROOM);
function bakeEnv(){envDue=0;const cc=new T3.CubeCamera(.05,30,cubeR);cc.position.set(0,1.55,-.4);const vis=scene.children.map(c=>c.visible),tm=gl.toneMapping,ks={...LV};scene.children.forEach(c=>c.visible=c==ROOM);UV_.w0.value.set(1,1,1);UV_.w1.value.set(1,1,1);UV_.eo.value=0;gl.toneMapping=T3.NoToneMapping;ROOM.children.forEach(m=>m.material.needsUpdate=true);cc.update(gl,scene);gl.toneMapping=tm;ROOM.children.forEach(m=>m.material.needsUpdate=true);scene.children.forEach((c,i)=>c.visible=vis[i]);UV_.ev.value=cubeR.texture;UV_.eo.value=1;try{const pm=new T3.PMREMGenerator(gl);scene.environment=pm.fromCubemap(cubeR.texture).texture;pm.dispose()}catch{}}
let litT=-1e9;/* kdy se otevřely dveře: světla naskakují jedno po druhém */
const blk=(u,a)=>{const d=u-a;return d<0?0:d<.06?1:d<.12?.15:d<.2?.8:d<.26?.3:1};
function lightsV(t){const u=gateOpen?(t-litT)/1000:-1;LV.door=gateOpen?1:.0;LV.amb=gateOpen?Math.min(1,.25+Math.max(0,u-.5)):.25;LV.cove=blk(u,.35);LV.ceil=blk(u,.95);LV.lampr=blk(u,1.7);LV.song=blk(u,2.3)*(.88+.12*Math.sin(t/420));UV_.w0.value.set(LV.ceil,LV.song,LV.lampr);UV_.w1.value.set(LV.door,LV.cove,LV.amb);
 for(const[k,a]of[['cove',.35],['ceil',.95],['lampr',1.7],['song',2.3]])if(u>a&&u<a+.4&&!clk[k]){clk[k]=1;noise(.06,.6,1500);tone(k=='ceil'?62:110,0,.5,'square',.07)}if(u<0)clk={}}
let clk={};
/* stěna s otvorem a chodba */
const steelW=MS({map:pt(pc1,.5,.5),roughness:.42,metalness:.88,side:T3.DoubleSide}),steelC=MS({map:pt(panelC(8,'#34363b'),2,1.4),roughness:.42,metalness:.88}),red=MS({color:'#7a0a10',roughness:.35,metalness:.5}),brushed=MS({color:'#7d8088',roughness:.28,metalness:1});
{const sh=new T3.Shape();sh.moveTo(-4,0);sh.lineTo(4,0);sh.lineTo(4,3.2);sh.lineTo(-4,3.2);sh.lineTo(-4,0);const h=new T3.Path();h.absarc(0,1.3,1.18,0,Math.PI*2,true);sh.holes.push(h);
 add(new T3.ShapeGeometry(sh,64),steelW,0,0,4,false);
 const fr=new T3.Mesh(new T3.CylinderGeometry(1.42,1.42,.22,72,1,true),brushed);fr.rotation.x=Math.PI/2;fr.position.set(0,1.3,4.1);scene.add(fr);
 add(new T3.TorusGeometry(1.3,.12,20,72),brushed,0,1.3,4.12,true);add(new T3.TorusGeometry(1.19,.04,12,72),steelS,0,1.3,4.16,false);
 {const g=new T3.CylinderGeometry(.035,.035,.05,12),bm=new T3.InstancedMesh(g,steelS,32),o=new T3.Object3D();for(let i=0;i<32;i++){const a=i/32*Math.PI*2;o.position.set(Math.cos(a)*1.3,1.3+Math.sin(a)*1.3,4.25);o.rotation.set(Math.PI/2,0,0);o.updateMatrix();bm.setMatrixAt(i,o.matrix)}scene.add(bm)}
 for(const s of[-1,1]){add(new T3.PlaneGeometry(4.5,3.2),steelC,s*1.6,1.6,6.25,false).rotation.y=-s*Math.PI/2;for(let z=4.6;z<8.4;z+=.9)add(new T3.BoxGeometry(.08,3.2,.12),brushed,s*1.56,1.6,z,false);
  const pipe=add(new T3.CylinderGeometry(.05,.05,4.2,12),red,s*1.5,2.85,6.3,false);pipe.rotation.x=Math.PI/2}
 add(new T3.PlaneGeometry(3.2,3.2),steelC,0,1.6,8.5,false).rotation.y=Math.PI;add(new T3.PlaneGeometry(3.2,4.6),dark,0,3.19,6.3,false).rotation.x=Math.PI/2;
 const hz=cnv(512,128,(c,W,H)=>{for(let x=-H;x<W+H;x+=64){c.fillStyle='#e8b21a';c.beginPath();c.moveTo(x,H);c.lineTo(x+32,H);c.lineTo(x+32+H,0);c.lineTo(x+H,0);c.fill()}c.fillStyle='#0008';for(let i=0;i<300;i++)c.fillRect(Math.random()*W,Math.random()*H,3,3)});
 const hzM=MS({map:ctex(hz),roughness:.6,color:'#c8c0b0'});const st1=add(new T3.PlaneGeometry(2.6,.32),hzM,0,.004,4.55,false);st1.rotation.x=-Math.PI/2;const st2=add(new T3.PlaneGeometry(5.8,.25),hzM,0,.004,-3.45,false);st2.rotation.x=-Math.PI/2;
 const sg=cnv(1024,200,(c,W,H)=>{c.fillStyle='#0b0b0d';c.fillRect(0,0,W,H);c.strokeStyle='#2a2a30';c.lineWidth=10;c.strokeRect(5,5,W-10,H-10);c.font='900 130px "Saira Extra Condensed",Impact,sans-serif';c.textAlign='center';c.textBaseline='middle';c.shadowColor='#ff2a2a';c.shadowBlur=30;c.fillStyle='#ff5050';c.fillText('$ TREZOR $',W/2,H/2+8)});
 const sgM=MS({map:ctex(sg),emissive:'#fff',emissiveMap:ctex(sg),emissiveIntensity:1.3,roughness:.4});add(new T3.BoxGeometry(1.9,.37,.06),[dark,dark,dark,dark,sgM,dark],0,2.98,4.05,false);
 const sgL=new T3.PointLight("#ff2a2a",.6,2.2,2);sgL.position.set(0,2.75,4.45);scene.add(sgL);
 const kp=cnv(256,384,(c,W,H)=>{c.fillStyle='#111214';c.fillRect(0,0,W,H);c.fillStyle='#200304';c.fillRect(30,30,196,70);c.fillStyle='#ff3b3f';c.font='700 46px "Lucida Console",monospace';c.fillText('- - - -',42,82);for(let r=0;r<4;r++)for(let k=0;k<3;k++){c.fillStyle='#2e3036';c.fillRect(34+k*66,130+r*60,54,46);c.fillStyle='#c9ced6';c.font='700 28px Tahoma';c.fillText('123456789*0#'[r*3+k],52+k*66,162+r*60)}});
 const kpM=MS({map:ctex(kp),emissive:'#fff',emissiveMap:ctex(kp),emissiveIntensity:.25,roughness:.4,metalness:.4});add(new T3.BoxGeometry(.26,.39,.05),[steelS,steelS,steelS,steelS,kpM,steelS],1.95,1.35,4.04,true);
 const led=new T3.Mesh(new T3.SphereGeometry(.018,10,8),new T3.MeshBasicMaterial({color:'#ff2020'}));led.position.set(1.95,1.6,4.07);scene.add(led);window.__led=led;
 const cc=new T3.Group();cc.position.set(1.3,2.95,4.2);scene.add(cc);add(new T3.BoxGeometry(.06,.06,.25),brushed,1.3,2.98,4.3,false);const cb=new T3.Mesh(new T3.BoxGeometry(.18,.13,.32),MS({color:'#d6d6d0',roughness:.5}));cb.position.set(0,-.05,.3);cb.rotation.x=.35;cc.add(cb);const lens=new T3.Mesh(new T3.CylinderGeometry(.05,.05,.03,16),MS({color:'#050505',roughness:.1,metalness:.5}));lens.rotation.x=Math.PI/2+.35;lens.position.set(0,-.1,.47);cc.add(lens);window.__cc=cc;
 for(const s of[-1,1]){const sc=new T3.Group();sc.position.set(s*1.5,2.25,5.6);scene.add(sc);const sb=new T3.Mesh(new T3.CylinderGeometry(.09,.13,.18,16,1,true),MS({color:'#1a1a1d',roughness:.4,metalness:.8,side:T3.DoubleSide}));sb.rotation.z=s*Math.PI/2;sc.add(sb);const bu=new T3.Mesh(new T3.SphereGeometry(.06,12,8),new T3.MeshBasicMaterial({color:'#ffd9a8'}));bu.position.x=-s*.04;sc.add(bu);
  const l=new T3.SpotLight('#ffcfa0',3.2,5,.7,.6,1.6);l.position.set(s*1.42,2.25,5.6);l.target.position.set(-s*.2,.2,5.2);scene.add(l,l.target)}}
/* dveře na pantu: celé z geometrie */
const pivot=new T3.Group();pivot.position.set(-1.12,1.3,4.0);scene.add(pivot);
const faceC=cnv(1024,1024,(c,W,H)=>{const r=rng(5);c.fillStyle='#6c6f76';c.fillRect(0,0,W,H);for(let k=0;k<700;k++){const R=r()*512;c.strokeStyle=`rgba(${r()<.5?255:0},${r()<.5?255:0},${r()<.5?255:0},${.03+r()*.04})`;c.lineWidth=1+r();c.beginPath();c.arc(512,512,R,0,7);c.stroke()}
 for(const[R,w]of[[470,10],[360,6],[250,10],[150,6]]){c.strokeStyle='#1a1b1f';c.lineWidth=w;c.beginPath();c.arc(512,512,R,0,7);c.stroke();c.strokeStyle='#ffffff30';c.lineWidth=2;c.beginPath();c.arc(512,512,R+w,0,7);c.stroke()}
 c.save();c.translate(512,512);c.globalAlpha=.25;c.scale(2.6,2.6);c.translate(-50,-60);c.strokeStyle='#111';c.lineWidth=14;c.lineCap='square';c.stroke(path$());c.lineWidth=8;c.stroke(new Path2D('M50 2V118'));c.restore()});
const faceM=MS({map:ctex(faceC),roughness:.3,metalness:.95});
const dG=new T3.Group();dG.position.set(1.12,0,.2);pivot.add(dG);
const door=new T3.Mesh(new T3.CylinderGeometry(1.13,1.13,.36,72),[brushed,faceM,faceM]);door.rotation.x=Math.PI/2;door.castShadow=true;door.userData.a='door';dG.add(door);
{const t1=new T3.Mesh(new T3.TorusGeometry(.98,.05,16,72),steelS);t1.position.z=.19;t1.userData.a='door';dG.add(t1);const t2=new T3.Mesh(new T3.TorusGeometry(.72,.035,16,72),brushed);t2.position.z=.19;dG.add(t2);
 const bg=new T3.CylinderGeometry(.045,.045,.06,14),bi=new T3.InstancedMesh(bg,brushed,24),o=new T3.Object3D();for(let i=0;i<24;i++){const a=i/24*Math.PI*2;o.position.set(Math.cos(a)*.86,Math.sin(a)*.86,.2);o.rotation.set(Math.PI/2,0,0);o.updateMatrix();bi.setMatrixAt(i,o.matrix)}dG.add(bi);
 const pg=new T3.CylinderGeometry(.06,.06,.3,14),pi=new T3.InstancedMesh(pg,brushed,8);for(let i=0;i<8;i++){const a=i/8*Math.PI*2+.2;o.position.set(Math.cos(a)*1.2,Math.sin(a)*1.2,0);o.rotation.set(0,0,a+Math.PI/2);o.updateMatrix();pi.setMatrixAt(i,o.matrix)}dG.add(pi);
 for(const y of[-.6,.6]){const h=new T3.Mesh(new T3.CylinderGeometry(.1,.1,.42,20),brushed);h.position.set(-1.34,1.3+y,4.2);scene.add(h);const a=new T3.Mesh(new T3.BoxGeometry(.32,.14,.08),steelS);a.position.set(-1.0,y,.2);dG.add(a)}}
const wheelM=MS({color:'#9aa0aa',roughness:.22,metalness:1,emissive:'#ff3020',emissiveIntensity:0});
const wheel=new T3.Group();wheel.position.set(0,0,.3);dG.add(wheel);
{const rim=new T3.Mesh(new T3.TorusGeometry(.55,.045,18,64),wheelM);rim.userData.a='door';wheel.add(rim);const hub=new T3.Mesh(new T3.CylinderGeometry(.16,.18,.16,32),wheelM);hub.rotation.x=Math.PI/2;hub.userData.a='door';wheel.add(hub);
 const cap=new T3.Mesh(new T3.CylinderGeometry(.08,.08,.05,24),MS({color:'#c49a3a',roughness:.25,metalness:1}));cap.rotation.x=Math.PI/2;cap.position.z=.09;wheel.add(cap);
 for(let i=0;i<5;i++){const a=i/5*Math.PI*2+Math.PI/2,sp=new T3.Mesh(new T3.CylinderGeometry(.03,.04,.42,12),wheelM);sp.position.set(Math.cos(a)*.34,Math.sin(a)*.34,0);sp.rotation.z=a-Math.PI/2;sp.userData.a='door';wheel.add(sp);
  const k=new T3.Mesh(new T3.CylinderGeometry(.04,.04,.2,14),MS({color:'#111',roughness:.6}));k.position.set(Math.cos(a)*.62,Math.sin(a)*.62,.08);k.rotation.x=Math.PI/2;k.userData.a='door';wheel.add(k)}}
const halo=new T3.Mesh(new T3.RingGeometry(1.44,1.6,72),new T3.MeshBasicMaterial({color:'#ff3a2a',transparent:true,opacity:.5,blending:T3.AdditiveBlending,depthWrite:false}));halo.position.set(0,1.3,4.24);
const doorL=new T3.PointLight('#ff4030',1.2,4,2);doorL.position.set(0,1.3,5);scene.add(doorL);
/* šipky: ukážou, kam klepnout */
const arrowM=new T3.MeshBasicMaterial({color:'#ff1e14',toneMapped:false});
function arrow(){const g=new T3.Group(),c=new T3.Mesh(new T3.ConeGeometry(.11,.2,24),arrowM),s=new T3.Mesh(new T3.CylinderGeometry(.04,.04,.2,16),arrowM);c.rotation.x=Math.PI;c.position.y=-.1;s.position.y=.1;g.add(c,s);const h=new T3.Mesh(new T3.SphereGeometry(.26,16,12),new T3.MeshBasicMaterial({color:'#ff2a20',transparent:true,opacity:.12,blending:T3.AdditiveBlending,depthWrite:false}));g.add(h);scene.add(g);return g}
const doorArrow=arrow();doorArrow.position.set(0,2.15,4.75);

/* ---- schránky s písničkami ---- */
const kolo=tx('r_kolo_box.jpg'),radar=tx('r_radar_box.jpg'),seal=MS({map:zam,roughness:.38,metalness:.9});
const plate=n=>{const c=cnv(128,96,(c,W,H)=>{const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#f0cf8a');g.addColorStop(1,'#a87c34');c.fillStyle=g;c.fillRect(0,0,W,H);c.strokeStyle='#4a3310';c.lineWidth=6;c.strokeRect(3,3,W-6,H-6);c.fillStyle='#17181b';c.font='900 70px "Saira Extra Condensed",Impact,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(n,W/2,H/2+4)});return new T3.Mesh(new T3.PlaneGeometry(.11,.083),MS({map:ctex(c),roughness:.3,metalness:.6}))};
const boxes=[],SONG=[];
for(let k=0;k<TR.length+SEALED;k++){const x=X0+SLOT[k]*(BW+GAP),y=Y0+2*(BH+GAP),g=new T3.Group();g.position.set(x,y,-4.02);scene.add(g);
 const cav=new T3.Mesh(new T3.BoxGeometry(BW-.02,BH-.02,.02),MS({color:'#140707',roughness:.8,emissive:'#3a0a08',emissiveIntensity:0}));cav.position.z=-.02;g.add(cav);
 const hinge=new T3.Group();hinge.position.set(-(BW-.03)/2,0,0);g.add(hinge);const t=TR[k];
 const fm=t?MS({map:t.lock=='radar'?radar:kolo,roughness:.35,metalness:.85,emissive:'#ff2a20',emissiveIntensity:0}):seal;
 const d=new T3.Mesh(new T3.BoxGeometry(BW-.03,BH-.03,.08),[steelS,steelS,steelS,steelS,fm,steelS]);d.position.set((BW-.03)/2,0,.02);d.castShadow=true;hinge.add(d);
 const p=plate(String(k+1));p.position.set(-.17,.13,.042);d.add(p);
 const o={g,hinge,d,k,t,open:0,want:0,cav};d.userData.box=o;cav.userData.box=o;p.userData.box=o;
 if(t){const nc=cnv(560,280),nm=new T3.Mesh(new T3.PlaneGeometry(.46,.23),new T3.MeshBasicMaterial({map:ctex(nc),toneMapped:false,side:T3.DoubleSide}));nm.position.z=.05;nm.visible=false;nm.userData.box=o;g.add(nm);o.note=nm;o.nc=nc;
  const glow=new T3.PointLight('#ff3b2a',0,1.4,2);glow.position.set(0,0,.45);g.add(glow);o.glow=glow;
  const fr=new T3.Mesh(new T3.PlaneGeometry(BW+.1,BH+.1),new T3.MeshBasicMaterial({color:'#ff3020',transparent:true,opacity:0,blending:T3.AdditiveBlending,depthWrite:false}));fr.position.z=-.035;g.add(fr);o.fr=fr;const ar=arrow();ar.position.set(x,y+.42,-3.45);ar.scale.setScalar(1.35);o.ar=ar;SONG.push(o)}
 boxes.push(o)}
const drawNote=o=>{note(o.nc.getContext('2d'),560,280,o.t,null);o.note.material.map.needsUpdate=true};

/* ---- stůl s penězi, zlato, kapela ---- */
const billC=cnv(256,128,(c,W,H)=>{const g=c.createLinearGradient(0,0,W,0);g.addColorStop(0,'#d6d3ee');g.addColorStop(1,'#eed9cf');c.fillStyle=g;c.fillRect(0,0,W,H);c.strokeStyle='#2a1f78';c.lineWidth=6;c.strokeRect(8,8,W-16,H-16);c.font='900 44px Impact,sans-serif';c.fillStyle='#2a1f78';c.fillText('$LAHOUN',22,58);c.beginPath();c.arc(200,74,30,0,7);c.stroke()});
const edgeC=cnv(64,64,c=>{for(let y=0;y<64;y+=3){c.fillStyle=y%6?'#e6e0d4':'#b8b0c8';c.fillRect(0,y,64,3)}});
const bm=MS({map:ctex(billC),roughness:.7}),em=MS({map:ctex(edgeC),roughness:.8}),goldM=MS({color:'#ffae1e',roughness:.28,metalness:.85,emissive:'#7a3f00',emissiveIntensity:.55});
const rr=rng(7);
/* kapela ve 3D: hlídá prachy a pohupuje se, na klepnutí tancuje */
const SF={x:1.92,z:-2.05,r:-.86};/* gauč stojí bokem u pravé stěny, schránky zůstávají volné */
const trio=new T3.Group();trio.userData={a:'trio',j:0};scene.add(trio);let SOFA=null;if(window.Sofa3D){const G=SOFA=Sofa3D.make('#d8ced4');G.scale.setScalar(.37);G.position.set(SF.x,0,SF.z);G.rotation.y=SF.r;trio.add(G);G.traverse(o=>{o.userData.a='trio';o.raycast=()=>{}});const h=new T3.Mesh(new T3.BoxGeometry(5.8,3.9,2.4),new T3.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));h.position.y=1.95;h.userData.a='trio';G.add(h)}

/* hromada zlata s kočkou a mince po podlaze */
const cat=Cat3D.sit(.12,.8);cat.scale.setScalar(.31);cat.position.set(-.86,.33,-2.3);scene.add(cat);cat.traverse(o=>o.userData.a='cat');cat.userData.a='cat';cat.userData.j=0;
let cnI=null;const cnG=new T3.CylinderGeometry(.045,.045,.011,18),cnM=MS({color:'#ffb01e',roughness:.3,metalness:.85,emissive:'#7a3f00',emissiveIntensity:.6});
{const N=230,im=new T3.InstancedMesh(cnG,cnM,N),d=new T3.Object3D();for(let i=0;i<N;i++){const near=i<150,a=rr()*6.28,r=Math.sqrt(rr())*(near?.85:1);d.position.set(near?-.86+Math.cos(a)*r:-2.4+Math.cos(a)*r*1.2,.008+(near?Math.max(0,.10*(1-r*1.3))*rr():0),near?-2.2+Math.sin(a)*r*.75:-.75+Math.sin(a)*r*.5);d.rotation.set((rr()-.5)*.5,rr()*6,(rr()-.5)*.5);d.updateMatrix();im.setMatrixAt(i,d.matrix)}im.raycast=()=>{};im.receiveShadow=true;scene.add(im);cnI=im}
/* mince, které vystříknou ze schránky při otevření */
const JN=70,jet=new T3.InstancedMesh(cnG,cnM,JN),jd=new T3.Object3D(),J=Array.from({length:JN},()=>({l:9,p:new T3.Vector3(),v:new T3.Vector3(),r:0}));jet.frustumCulled=false;for(let i=0;i<JN;i++){jd.scale.setScalar(0);jd.updateMatrix();jet.setMatrixAt(i,jd.matrix)}jet.raycast=()=>{};scene.add(jet);
const jetL=new T3.PointLight('#ffc860',0,4,1.6);scene.add(jetL);
function spurt(o){const g=o.g.position;jetL.position.set(g.x,g.y,-3.5);jetL.intensity=9;for(const c of J){c.l=0;c.p.set(g.x+(Math.random()-.5)*.3,g.y+(Math.random()-.5)*.12,-3.85);c.v.set((Math.random()-.5)*1.7,.6+Math.random()*2.2,.9+Math.random()*2.1);c.r=Math.random()*6}
 for(let i=0;i<9;i++)tone(1600+Math.random()*1900,i*.055,.09,'triangle',.07);[523,659,784,1047].forEach((f,i)=>tone(f,i*.07,.5,'triangle',.13))}
/* ---- světla, kužely světla, prach ---- */
const hemV=new T3.HemisphereLight('#8a7480','#3a2620',.42);scene.add(hemV);
const LD=[];for(const[x,z,c,i,k]of[[0,-1.0,'#ffe0b4',9,'ceil'],[2.4,-.2,'#ffd9a8',7,'ceil'],[-1.6,-.6,'#ffd9a8',5,'ceil']]){const l=new T3.SpotLight(c,i,7,.95,.8,1.3);l.position.set(x,3.05,z);l.target.position.set(x*.8,0,z-1.1);if(!x){l.castShadow=true;l.shadow.mapSize.set(1024,1024);l.shadow.bias=-.0005}scene.add(l,l.target);l.userData={i,k};LD.push(l)}
{const l=new T3.PointLight('#ffa050',2.2,4,1.8);l.position.set(3.0,1.55,-3.1);scene.add(l);l.userData={i:2.2,k:'lampr'};LD.push(l)}
const wallL=new T3.SpotLight('#ff3a2a',9,7,.32,.6,1.3);wallL.position.set(0,2.9,-.6);wallL.target.position.set(X0+4.5*(BW+GAP),Y0+2*(BH+GAP),-4);scene.add(wallL,wallL.target);
const bea=new T3.Group();bea.position.set(-3.6,2.9,3.6);scene.add(bea);{const c=new T3.Mesh(new T3.SphereGeometry(.09,16,10),new T3.MeshBasicMaterial({color:'#ff2a2a'}));bea.add(c);const l=new T3.SpotLight('#ff2020',7,9,.3,.5,1.2);l.target.position.set(3,-1,0);bea.add(l,l.target)}
const corr=new T3.PointLight('#8fa4ff',.7,6,1.6);corr.position.set(0,2.8,6.6);scene.add(corr);
const DN=260,dp=new Float32Array(DN*3);for(let i=0;i<DN;i++)dp.set([(Math.random()-.5)*7,Math.random()*3.1,-3.8+Math.random()*5.5],i*3);
const dg=new T3.BufferGeometry();dg.setAttribute('position',new T3.BufferAttribute(dp,3));if(0)scene.add(new T3.Points(dg,new T3.PointsMaterial({color:'#ffe6c8',size:.012,transparent:true,opacity:.6,depthWrite:false})));

/* ---- kamera: pevná místa a plynulé jízdy mezi nimi ---- */
const V=(x,y,z)=>new T3.Vector3(x,y,z);
const SPOT={out:{p:V(0,1.5,7.3),t:V(0,1.32,4)},inn:{p:V(0,1.6,1.35),t:V(0,1.45,-4)}};
const boxView=o=>({p:V(o.g.position.x,o.g.position.y+.05,-4.02+1.05),t:V(o.g.position.x,o.g.position.y,-4.02)});
let toured=false,cur$=SPOT.out,path=null,lx=0,ly=0,down=null,drag=false,busy=false;
const now={p:SPOT.out.p.clone(),t:SPOT.out.t.clone()};
function fly(pts,dur,cb){path={pts,t0:performance.now(),dur,cb,s:{p:now.p.clone(),t:now.t.clone()}};cur$=pts[pts.length-1]}
const ease=u=>u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2;
function at(u){const L=[path.s,...path.pts],n=L.length-1,f=Math.min(n-1e-6,u*n),i=f|0,k=f-i,a=L[i],b=L[i+1],e=k*k*(3-2*k);return{p:a.p.clone().lerp(b.p,e),t:a.t.clone().lerp(b.t,e)}}

/* ---- ovládání ---- */
const ray=new T3.Raycaster(),v2=new T3.Vector2();
function pick(e){const b=cv.getBoundingClientRect();v2.set((e.clientX-b.left)/b.width*2-1,-(e.clientY-b.top)/b.height*2+1);ray.setFromCamera(v2,cam);return ray.intersectObjects(scene.children,true).find(h=>h.object.visible&&(h.object.userData.a||h.object.userData.box))}
/* kočka: zmáčknout = zvednout, táhnout = nést, pustit = skočí, kam ji dáš (zlato, klín, podlaha) */
let kit=null;const kP=new T3.Plane(new T3.Vector3(0,0,1),2.05),kH=new T3.Vector3(),kitY=(x,z)=>Math.hypot((x+.86)/1,(z+2.3)/.8)<.42?.33:x>.95?.60:.0;
function kitRay(e){pick(e);return ray.ray.intersectPlane(kP,kH)}
cv.addEventListener('pointerdown',e=>{if(e.button)return;if(gateOpen&&!path&&!busy&&pick(e)?.object.userData.a=='cat'){wake();kit={m:0,x:e.clientX,y:e.clientY,vx:0,vy:0,t0:performance.now(),on:true};try{cv.setPointerCapture(e.pointerId)}catch{}e.stopImmediatePropagation();return}wake();down={x:e.clientX,y:e.clientY,lx,ly};drag=false;try{cv.setPointerCapture(e.pointerId)}catch{}});
cv.addEventListener('pointermove',e=>{if(kit&&kit.on){if(!kit.m&&Math.hypot(e.clientX-kit.x,e.clientY-kit.y)>7){kit.m=1;window.petMeow?.()}if(kit.m&&kitRay(e)){kit.tx=Math.max(-2.6,Math.min(2.6,kH.x));kit.ty=Math.max(.05,Math.min(2.3,kH.y-.42))}return}if(down){const dx=e.clientX-down.x,dy=e.clientY-down.y;if(Math.hypot(dx,dy)>7)drag=true;if(drag){lx=Math.max(-1,Math.min(1,down.lx-dx/cv.clientWidth*1.6));ly=Math.max(-1,Math.min(1,down.ly-dy/cv.clientHeight*1.4))}}
 else if(e.pointerType=='mouse'){const h=pick(e);cv.style.cursor=!gateOpen||h&&(h.object.userData.box?.t||['trio','cat'].includes(h.object.userData.a))?'pointer':'grab'}});
const kitUp=e=>{if(!kit||!kit.on)return false;kit.on=false;window.petHearts?.(e.clientX,e.clientY-30,kit.m?3:5);if(!kit.m){window.petMeow?.();cat.userData.j=1;kit=null}else kit.vy=1.2;return true};cv.addEventListener('pointercancel',kitUp);
cv.addEventListener('pointerup',e=>{if(kitUp(e))return;const was=down;down=null;if(!was||drag||busy)return;if(path){if(path.sw)fly([SPOT.inn],500,muffle);return}tap(e)});
function tap(e){if(!gateOpen){openDoor();return}const h=pick(e);if(!h){if(cur$!=SPOT.inn)back();return}const o=h.object.userData.box,a=h.object.userData.a;
 if(o){if(!o.t){noise(.12,.7,260);tone(95,0,.18,'square',.2);o.sh=1;return}click();if(ac&&gs)gs.gain.setTargetAtTime(0,ac.currentTime,.25);fly([boxView(o)],900,()=>has(o.t)?player(o.t):crack(o.t));return}
 if(a=='cat'){cat.userData.j=1;window.petMeow?.();return}
 if(a=='trio'){[392,494,587].forEach((f,i)=>tone(f,i*.08,.3,'triangle',.18));trio.userData.t=performance.now()+6000;return}
 if(a=='fill'){noise(.08,.5,300);return}if(cur$!=SPOT.inn)back()}
const back=()=>fly([SPOT.inn],800);
async function openDoor(){if(busy)return;busy=true;const me=vw;
 for(let i=0;i<9;i++)setTimeout(()=>{noise(.05,.5,900-i*60);tone(140-i*6,0,.05,'square',.12)},i*130);
 fly([{p:V(0,1.45,5.9),t:V(0,1.3,4)}],1200);
 const t0=performance.now();await new Promise(r=>{(function f(){const u=Math.min(1,(performance.now()-t0)/950);wheel.rotation.z=-u*u*(3-2*u)*Math.PI*3.2;u<1?requestAnimationFrame(f):r()})()});
 tone(60,0,.7,'sine',.7,32);noise(.5,.5,200);tone(95,.2,1.3,'sawtooth',.06,70);const t1=performance.now();
 if(!window.__gold){const gl=new T3.PointLight('#ffc060',0,9,1.6);gl.position.set(0,1.6,2.6);scene.add(gl);window.__gold=gl}
 let flown=false;await new Promise(r=>{(function f(){const u=Math.min(1,(performance.now()-t1)/1400);const e=1-Math.pow(1-u,3);pivot.rotation.y=-e*1.95;window.__gold.intensity=Math.sin(Math.min(1,u*1.4)*Math.PI/2)*5*(1-Math.max(0,u-.7)/.3*.6);
  if(!flown&&u>.45){flown=true;gateOpen=true;litT=performance.now();if(vw==me){if(toured||calm)fly([{p:V(0,1.55,4.0),t:V(0,1.5,0)},SPOT.inn],2300,muffle);else{toured=true;fly([{p:V(0,1.5,3.9),t:V(0,1.35,0)},{p:V(-.35,1.05,.2),t:V(-1.5,.7,-2.2)},{p:V(.75,1.15,.1),t:V(2.2,.85,-2.4)},SPOT.inn],5600,muffle);path.sw=true}}}u<1?requestAnimationFrame(f):r()})()});
 window.__gold.intensity=2;gateOpen=true;busy=false}
addEventListener('keydown',e=>{if(!live()||e.target.closest?.('input,textarea'))return;if(e.key=='Enter'&&!gateOpen){openDoor();return}const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();lx=Math.max(-1,Math.min(1,lx+d*.25))}});


/* ---- vedení ke schránkám: poloprůhledné šipky na podlaze a holografická šipka ve vzduchu ---- */
const SX=(SONG[0].g.position.x+SONG[SONG.length-1].g.position.x)/2,SY=SONG[0].g.position.y;
const chevC=cnv(256,256,(c,W,H)=>{c.strokeStyle='#fff';c.lineWidth=26;c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(50,170);c.lineTo(128,92);c.lineTo(206,170);c.stroke()});
const chevT=ctex(chevC);chevT.wrapS=chevT.wrapT=T3.RepeatWrapping;chevT.repeat.set(1,8);
const guideM=new T3.MeshBasicMaterial({map:chevT,color:'#ff2a1e',transparent:true,opacity:.5,blending:T3.AdditiveBlending,depthWrite:false,toneMapped:false});
const guide=new T3.Mesh(new T3.PlaneGeometry(.6,4.3),guideM);guide.rotation.x=-Math.PI/2;guide.position.set(SX,.012,-1.2);guide.raycast=()=>{};scene.add(guide);
const holoC=cnv(256,512,(c,W,H)=>{c.fillStyle='#fff';c.beginPath();c.moveTo(W/2,H);c.lineTo(10,H-170);c.lineTo(80,H-170);c.lineTo(80,0);c.lineTo(W-80,0);c.lineTo(W-80,H-170);c.lineTo(W-10,H-170);c.closePath();c.fill();
 c.globalCompositeOperation='destination-out';for(let y=0;y<H;y+=8){c.fillStyle='rgba(0,0,0,.45)';c.fillRect(0,y,W,3)}c.globalCompositeOperation='source-over';c.strokeStyle='#fff';c.lineWidth=10;c.beginPath();c.moveTo(W/2,H-4);c.lineTo(14,H-172);c.lineTo(84,H-172);c.lineTo(84,4);c.lineTo(W-84,4);c.lineTo(W-84,H-172);c.lineTo(W-14,H-172);c.closePath();c.stroke()});
const holoM=new T3.MeshBasicMaterial({map:ctex(holoC),color:'#ff3a2a',transparent:true,opacity:.5,blending:T3.AdditiveBlending,depthWrite:false,side:T3.DoubleSide,toneMapped:false});
const holo=new T3.Mesh(new T3.PlaneGeometry(.8,1.25),holoM);holo.position.set(SX,SY+1.0,-3.0);holo.raycast=()=>{};holo.visible=false;
/* hologramy s názvy nad schránkami */
for(const o of SONG){const c=cnv(512,128),m=new T3.Mesh(new T3.PlaneGeometry(.62,.155),new T3.MeshBasicMaterial({map:ctex(c),transparent:true,opacity:.85,blending:T3.AdditiveBlending,depthWrite:false,toneMapped:false}));m.position.set(o.g.position.x,o.g.position.y+.3,-3.82);m.raycast=()=>{};scene.add(m);o.lab=m;o.labC=c}
function labels(){for(const o of SONG){const c=o.labC.getContext('2d'),W=512,H=128,op=has(o.t);c.clearRect(0,0,W,H);c.fillStyle=op?'#ffffff':'#ff4a3a';c.font='900 78px "Saira Extra Condensed",Impact,sans-serif';c.textAlign='center';c.textBaseline='middle';c.shadowColor=c.fillStyle;c.shadowBlur=18;c.fillText(op?o.t.n:'? ? ?',W/2,H/2+6);
 c.globalCompositeOperation='destination-out';for(let y=0;y<H;y+=6){c.fillStyle='rgba(0,0,0,.4)';c.fillRect(0,y,W,2)}c.globalCompositeOperation='source-over';o.lab.material.map.needsUpdate=true}}
/* laserová mříž: při vstupu svítí, pak se s cvaknutím vypne */
const lasM=new T3.MeshBasicMaterial({color:'#ff1010',transparent:true,opacity:.9,blending:T3.AdditiveBlending,depthWrite:false,toneMapped:false}),lasG=new T3.Group();scene.add(lasG);
for(let i=0;i<7;i++){const y=.35+i*.36,b=new T3.Mesh(new T3.BoxGeometry(7.9,.008,.008),lasM);b.position.set(0,y,-2.9+(i%2)*.06);b.raycast=()=>{};lasG.add(b);const gl2=new T3.Mesh(new T3.BoxGeometry(7.9,.05,.05),new T3.MeshBasicMaterial({color:'#ff1010',transparent:true,opacity:.12,blending:T3.AdditiveBlending,depthWrite:false}));gl2.position.copy(b.position);gl2.raycast=()=>{};lasG.add(gl2);
 for(const sx of[-1,1]){const e=new T3.Mesh(new T3.BoxGeometry(.08,.06,.08),dark);e.position.set(sx*3.95,y,b.position.z);lasG.add(e)}}
let lasOn=0;
async function lasersOff(){lasOn=1;lasG.visible=true;await wait(1200);for(let k=0;k<5;k++){lasG.visible=k%2==1;noise(.04,.4,3000);await wait(90)}lasG.visible=false;tone(1400,0,.25,'square',.12,200);lasOn=0}
/* tlumená hudba přes dvířka */
let hum$=0;function muffle(){if(!ac||!live()||cur)return;chain();const t=TR.find(t=>!has(t))||TR[0],me=vw;load(t).then(b=>{if(vw!=me||!live()||cur)return;for(const p of[gs.gain,fl.frequency,ng.gain])p.cancelScheduledValues(0);ng.gain.value=0;wet.gain.value=.3;fl.frequency.value=280;gs.gain.value=0;playFrom(b,t.hook,true);gs.gain.setTargetAtTime(.45,ac.currentTime,.8);hum$=1}).catch(()=>{})}
/* ---- napojení na aplikaci ---- */
let host=null;const live=()=>host&&host.isConnected&&seen('app');
function size(){if(!host)return;const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;gl.setSize(w,h,false);cam.aspect=w/h;cam.fov=w<h?70:52;cam.updateProjectionMatrix();const po=w<h;SPOT.out.p.set(0,po?1.62:1.6,po?8.25:8.1);SPOT.out.t.set(0,po?1.62:1.55,4);if(po){SPOT.inn.p.set(.10,1.66,3.8);SPOT.inn.t.set(.50,1.30,-4)}else{SPOT.inn.p.set(-.1,1.6,1.7);SPOT.inn.t.set(.12,1.4,-4)}}
function show(fresh){vw++;if(ns){try{ns.stop()}catch{}ns=null}if(!cur)stopSong();sb(`Otevřeno ${TR.filter(has).length} z ${TR.length+SEALED}`);
 M().innerHTML='<div class="v3"></div>';host=M().firstChild;host.append(cv);new ResizeObserver(size).observe(host);size();
 pivot.rotation.y=gateOpen?-1.95:0;wheel.rotation.z=0;for(const o of SONG){const op=has(o.t);o.fresh=op&&!o.want;o.want=op?1:0;o.note.visible=op;if(op)drawNote(o)}
 path=null;lx=ly=0;const was=cur$;labels();lasG.visible=false;
 if(!gateOpen){cur$=SPOT.out;now.p.copy(SPOT.out.p).add(V(.5,.9,.2));now.t.copy(SPOT.out.t).add(V(0,1.6,0));fly([SPOT.out],2200)}
 else if(fresh||was==SPOT.out){cur$=SPOT.inn;now.p.copy(SPOT.inn.p).add(V(0,.05,-1.0));now.t.copy(SPOT.inn.t);fly([SPOT.inn],1600);setTimeout(muffle,400)}
 else{now.p.copy(was.p);now.t.copy(was.t);back();setTimeout(muffle,900)}}
window.V3={show,_c:()=>[now.p.toArray().map(v=>+v.toFixed(2)),!!path,toured],_open(i){P.open=[TR[i].n];}};document.fonts?.ready.then(()=>{for(const o of SONG)if(o.note.visible)drawNote(o)});

const PF=window.GFX&&GFX.post(gl,{bloom:.22,thr:.78,vig:.55,ca:.0004,con:.14,lift:[.006,.003,.010],warm:[1.03,1.0,.96]}),MIR=PF&&GFX.mirror(gl,{w:8,h:13,y:.003,res:.4,amt:.7,f0:.16,pow:2.6,puddle:0,streak:.03,wob:.004,fade:16,hide:()=>[FLOOR,guide,cnI]});if(MIR){MIR.position.z=2.5;scene.add(MIR)}
/* ---- smyčka ---- */
let last=performance.now();
(function loop(t){requestAnimationFrame(loop);const dt=Math.max(0,Math.min(.05,(t-last)/1000));last=t;if(!live())return;if(envDue)bakeEnv();lightsV(t);for(const l of LD)l.intensity=l.userData.i*LV[l.userData.k];hemV.intensity=.42*LV.amb;ROOM.visible=gateOpen||busy;
 if(path){const u=Math.min(1,(t-path.t0)/path.dur),q=at(ease(u));now.p.copy(q.p);now.t.copy(q.t);if(u>=1){const c=path.cb;path=null;c&&setTimeout(()=>live()&&c(),150)}}
 if(!down){lx*=1-Math.min(1,dt*1.5);ly*=1-Math.min(1,dt*1.5)}
 const sw=calm?0:1,p=now.p.clone().add(V(Math.sin(t/2300)*.03*sw,Math.sin(t/1700)*.02*sw,0));cam.position.copy(p);
 const tg=now.t.clone(),dir=tg.clone().sub(p),len=dir.length();const yaw=lx*.75,pit=ly*.45;dir.applyAxisAngle(V(0,1,0),yaw);const side=V(dir.z,0,-dir.x).normalize();dir.applyAxisAngle(side,pit);cam.lookAt(p.clone().add(dir.setLength(len)));
 const pu=.5+.5*Math.sin(t/380);halo.material.opacity=gateOpen?0:.25+.45*pu;doorL.intensity=gateOpen?0:.6+.9*pu;wheelM.emissiveIntensity=gateOpen?0:.06+.16*pu;doorArrow.visible=!gateOpen&&!busy;doorArrow.position.y=2.15+Math.sin(t/260)*.07;doorArrow.rotation.y=t/700;
 for(const o of SONG){o.ar.visible=gateOpen&&!o.want&&!path;o.ar.position.y=o.g.position.y+.5+Math.sin(t/260+o.k)*.05;o.ar.rotation.y=t/700}
 if(window.__led)__led.material.color.set((t/500|0)%2?'#ff2020':'#300404');if(window.__cc)__cc.rotation.y=Math.sin(t/2200)*.6;
 for(const o of SONG){o.open+=(o.want-o.open)*Math.min(1,dt*3);o.hinge.rotation.y=-o.open*1.9;o.d.material[4].emissiveIntensity=o.want?0:.10+.22*pu;o.glow.intensity=o.want?1.3:.7+1.1*pu;o.fr.material.opacity=o.want?.12:.15+.35*pu;o.cav.material.emissiveIntensity=o.want?1:0;
  if(o.want&&!o.jt&&o.open>.25){o.jt=1;if(o.fresh)spurt(o)}if(!o.want)o.jt=0;
  if(o.note.visible){o.note.position.z=.06+.03*Math.sin(t/700+o.k);o.note.rotation.y=Math.sin(t/900+o.k)*.25}}
 for(const o of boxes)if(o.sh){o.sh*=.86;o.g.position.x+=Math.sin(t/18)*o.sh*.004;if(o.sh<.01)o.sh=0}
 if(!calm){const a=dp;for(let i=0;i<DN;i++){a[i*3+1]+=Math.sin(t/1500+i)*.0006;a[i*3]+=Math.cos(t/2100+i*1.7)*.0005}dg.attributes.position.needsUpdate=true}
 chevT.offset.y=-(t/900)%1;const showG=gateOpen&&!path&&SONG.some(o=>!o.want);guideM.opacity+=((showG?.55:0)-guideM.opacity)*Math.min(1,dt*3);
 holoM.opacity+=((showG?.42+.12*Math.sin(t/90)*(Math.random()<.1?1:0)+.08*pu:0)-holoM.opacity)*Math.min(1,dt*4);holo.position.y=SY+1.0+Math.sin(t/300)*.06;holo.lookAt(cam.position.x,holo.position.y,cam.position.z);
 for(const o of SONG)o.lab.material.opacity=(gateOpen?.75:0)*(Math.random()<.03?.4:1);
 if(lasG.visible)lasM.opacity=.7+.3*Math.random();
 cat.userData.j*=.92;{const h=cat.userData;if(h.y==null)h.y=.33;if(kit&&kit.m){if(kit.on){if(kit.tx!=null){const k=1-Math.exp(-dt*16),ox=cat.position.x;cat.position.x+=(kit.tx-cat.position.x)*k;h.y+=(kit.ty-h.y)*k;cat.position.z+=(-2.05-cat.position.z)*k;kit.vx=kit.vx*.8+(cat.position.x-ox)/Math.max(dt,.004)*.2}cat.rotation.z+=(Math.max(-.6,Math.min(.6,-kit.vx*.16))+Math.sin(t/160)*.05-cat.rotation.z)*Math.min(1,dt*9);cat.scale.set(.29,.345,.29);if(performance.now()-kit.t0>700){kit.t0=performance.now()-100;window.petPurr?.()}}
   else{kit.vy-=9*dt;h.y+=kit.vy*dt;cat.position.x=Math.max(-2.6,Math.min(2.6,cat.position.x+kit.vx*dt));const lap=cat.position.x>.95;if(lap){const lx_=Math.max(-.7,Math.min(.7,(cat.position.x-SF.x)*1.2)),c=Math.cos(SF.r),s=Math.sin(SF.r),gx=SF.x+lx_*c+.45*s,gz=SF.z-lx_*s+.45*c;cat.position.x+=(gx-cat.position.x)*Math.min(1,dt*8);cat.position.z+=(gz-cat.position.z)*Math.min(1,dt*8)}else cat.position.z+=(-2.2-cat.position.z)*Math.min(1,dt*8);cat.rotation.z*=.88;const g=kitY(cat.position.x,cat.position.z);if(h.y<=g&&kit.vy<0){h.y=g;cat.rotation.z=0;noise(.06,.25,500);cat.userData.sq=1;kit=null}}}
  h.sq=(h.sq||0)*Math.exp(-dt*8);if(!kit||!kit.on)cat.scale.set(.31*(1+.18*h.sq),.31*(1-.24*h.sq),.31*(1+.18*h.sq));cat.position.y=h.y+Math.abs(Math.sin(h.j*7))*h.j*.2}cat.rotation.y=.25;cat.tick(t,dt,cam.position);
 jetL.intensity*=Math.exp(-dt*2.2);if(J[0].l<4){for(let i=0;i<JN;i++){const c=J[i];c.l+=dt;c.v.y-=7*dt;c.p.addScaledVector(c.v,dt);if(c.p.y<.02){c.p.y=.02;c.v.y*=-.35;c.v.x*=.6;c.v.z*=.6}jd.position.copy(c.p);jd.rotation.set(c.r+c.l*9*(c.p.y>.03?1:0),c.r,0);jd.scale.setScalar(c.l>3.4?Math.max(0,(4-c.l)/.6):1);jd.updateMatrix();jet.setMatrixAt(i,jd.matrix)}jet.instanceMatrix.needsUpdate=true}
 bea.rotation.y=t/500;if(SOFA){const hot=t<(trio.userData.t||0);SOFA.userData.h=(SOFA.userData.h||0)+((hot?1.5:.62)-(SOFA.userData.h||0))*Math.min(1,dt*4);SOFA.tick(t/1000*(hot?2.4:1.25),SOFA.userData.h)}
 if(MIR){MIR.update(scene,cam);PF.render(scene,cam)}else gl.render(scene,cam)})(last);
})();
