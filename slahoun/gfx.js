/* ================= FILMOVÝ OBRAZ: záře světel, barvy, zrno, rozmazání rychlostí a skutečné odrazy na mokré zemi ================= */
window.GFX=(()=>{if(!window.THREE)return null;const T3=THREE,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const tri=new T3.BufferGeometry();tri.setAttribute('position',new T3.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));
const VS='varying vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}',oc=new T3.OrthographicCamera(-1,1,1,-1,0,1);
const mat=(u,f)=>new T3.ShaderMaterial({uniforms:u,vertexShader:VS,fragmentShader:'precision highp float;varying vec2 v;\n'+f,depthTest:false,depthWrite:false,toneMapped:false});
const opt={minFilter:T3.LinearFilter,magFilter:T3.LinearFilter,format:T3.RGBAFormat,stencilBuffer:false};
function post(gl,o={}){const P={bloom:.55,thr:.62,vig:.42,grain:.045,ca:.0016,sat:1.08,con:.10,lift:[.012,.006,.028],warm:[1.02,1.0,.985],zoom:0,on:true,...o};
 const ok=gl.capabilities.isWebGL2&&T3.WebGLMultisampleRenderTarget;let W=0,H=0,rt=null;const L=[],q=new T3.Mesh(tri,null),sc=new T3.Scene(),sz=new T3.Vector2();q.frustumCulled=false;sc.add(q);
 const br=mat({t:{value:null},p:{value:new T3.Vector2()},h:{value:.6}},`uniform sampler2D t;uniform vec2 p;uniform float h;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,(i==0||i==2)?-1.:1.);vec3 q=texture2D(t,v+o*p).rgb;float m=max(q.r,max(q.g,q.b));c+=q*smoothstep(h,1.05,m)/(1.+m*.4);}gl_FragColor=vec4(c*.35,1.);}`);
 const bl=mat({t:{value:null},p:{value:new T3.Vector2()}},`uniform sampler2D t;uniform vec2 p;void main(){vec3 c=texture2D(t,v).rgb*.227;c+=(texture2D(t,v+p*1.385).rgb+texture2D(t,v-p*1.385).rgb)*.316;c+=(texture2D(t,v+p*3.231).rgb+texture2D(t,v-p*3.231).rgb)*.0703;gl_FragColor=vec4(c,1.);}`);
 const U={t:{value:null},a:{value:null},b:{value:null},c:{value:null},T:{value:0},B:{value:0},G:{value:0},V:{value:0},C:{value:0},Z:{value:0},S:{value:1},K:{value:0},L:{value:new T3.Vector3()},W:{value:new T3.Vector3()},R:{value:1}};
 const co=mat(U,`uniform sampler2D t,a,b,c;uniform float T,B,G,V,C,Z,S,K,R;uniform vec3 L,W;
 float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
 void main(){vec2 d=v-.5;float e=dot(d,d)*4.;vec2 o=d*C*e*4.;vec3 s=vec3(texture2D(t,v+o).r,texture2D(t,v).g,texture2D(t,v-o).b);
 if(Z>.001){float w=smoothstep(.16,1.1,e);vec3 m=s;for(int i=1;i<6;i++)m+=texture2D(t,v-d*Z*w*float(i)/5.).rgb;s=mix(s,m/6.,w);}
 vec3 g=(texture2D(a,v).rgb*.9+texture2D(b,v).rgb+texture2D(c,v).rgb*1.1)*B;s=1.-(1.-min(s,1.))*(1.-min(g,1.));
 float l=dot(s,vec3(.299,.587,.114));s=mix(vec3(l),s,S);s=mix(s,s*s*(3.-2.*s),K*2.);s=s*W+L*(1.-l);s*=1.-V*smoothstep(.35,2.1,e);
 s+=(h(gl_FragCoord.xy+fract(T)*731.)-.5)*G*(1.-l*.6);gl_FragColor=vec4(s,1.);}`);
 const mk=()=>{rt&&rt.dispose();L.splice(0).forEach(x=>x.dispose());rt=new T3.WebGLMultisampleRenderTarget(W,H,opt);rt.samples=4;rt.texture.encoding=T3.sRGBEncoding;for(const k of[4,8,16])for(let i=0;i<2;i++)L.push(new T3.WebGLRenderTarget(Math.max(2,W/k|0),Math.max(2,H/k|0),{...opt,depthBuffer:false}))};
 const pass=(m,to)=>{q.material=m;gl.setRenderTarget(to);gl.render(sc,oc)};
 P.render=(scene,cam)=>{if(!ok||!P.on){gl.setRenderTarget(null);gl.render(scene,cam);return}gl.getDrawingBufferSize(sz);if(sz.x!=W||sz.y!=H){W=sz.x;H=sz.y;mk()}
  gl.setRenderTarget(rt);gl.render(scene,cam);const sh=gl.shadowMap.autoUpdate;gl.shadowMap.autoUpdate=false;
  br.uniforms.t.value=rt.texture;br.uniforms.p.value.set(1/W,1/H);br.uniforms.h.value=P.thr;pass(br,L[0]);
  for(let k=0;k<3;k++){const A=L[k*2],B=L[k*2+1],w=A.width,h=A.height;if(k){bl.uniforms.t.value=L[k*2-2].texture;bl.uniforms.p.value.set(1/w,0);pass(bl,B)}else{bl.uniforms.t.value=A.texture;bl.uniforms.p.value.set(1/w,0);pass(bl,B)}bl.uniforms.t.value=B.texture;bl.uniforms.p.value.set(0,1/h);pass(bl,A)}
  U.t.value=rt.texture;U.a.value=L[0].texture;U.b.value=L[2].texture;U.c.value=L[4].texture;U.T.value=calm?0:performance.now()/1000%97;U.B.value=P.bloom;U.G.value=P.grain;U.V.value=P.vig;U.C.value=P.ca;U.Z.value=P.zoom;U.S.value=P.sat;U.K.value=P.con;U.L.value.fromArray(P.lift);U.W.value.fromArray(P.warm);pass(co,null);gl.shadowMap.autoUpdate=sh};
 return P}
/* zrcadlo: scéna se nakreslí ještě jednou zespodu a promítne na zem; kaluže, rozmazání do hloubky, vlnky */
function mirror(gl,o={}){const c={w:10,h:10,seg:1,y:.01,res:.4,amt:.8,f0:.12,pow:3,puddle:.7,scale:.35,streak:.02,wob:.012,tint:'#ffffff',uB:null,hide:()=>[],...o};
 let W=0,H=0,rt=null;const sz=new T3.Vector2(),vc=new T3.PerspectiveCamera(),X=new T3.Vector3(),Y=new T3.Vector3(),Z=new T3.Vector3(),uB=c.uB||{value:new T3.Vector2()};
 const U={t:{value:null},R:{value:new T3.Vector2(1,1)},T:{value:0},A:{value:c.amt},F0:{value:c.f0},PW:{value:c.pow},PD:{value:c.puddle},SC:{value:c.scale},ST:{value:c.streak},WB:{value:c.wob},TN:{value:new T3.Color(c.tint)},uB,BO:{value:c.uB?1:0},FD:{value:c.fade||60}};
 const m=new T3.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,blending:T3.AdditiveBlending,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,
 vertexShader:'uniform vec2 uB;uniform float BO;varying vec3 w;varying float dp;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;vec4 mv=viewMatrix*p;float bd=min(max(0.,-mv.z-9.),220.)*BO;mv.xy+=uB*bd*bd;dp=-mv.z;gl_Position=projectionMatrix*mv;}',
 fragmentShader:`precision highp float;uniform sampler2D t;uniform vec2 R;uniform float T,A,F0,PW,PD,SC,ST,WB,FD;uniform vec3 TN;varying vec3 w;varying float dp;
 float h(vec2 p){p=mod(p,289.);vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
 void main(){vec2 u=gl_FragCoord.xy/R;u.x=1.-u.x;vec2 g=w.xz;float k=n(g*SC)*.62+n(g*SC*2.7+7.)*.38;float pd=smoothstep(.40,.60,k);float ds=1./(1.+dp*.12);
 vec2 wv=vec2(n(g*5.+T*.7)-.5,n(g*5.+9.-T*.6)-.5)*WB*ds;float bl=ST*mix(1.,.25,pd)*ds*1.6;vec3 c=vec3(0.);float s=0.;for(int i=-3;i<=3;i++){float f=float(i),q=1.-abs(f)*.22;vec2 j=vec2((n(g*40.+f)-.5)*bl*.35,f*bl*.6);c+=texture2D(t,clamp(u+wv+j,.001,.999)).rgb*q;s+=q;}c/=s;
 float nv=clamp(normalize(cameraPosition-w).y,0.,1.),F=F0+(1.-F0)*pow(1.-nv,PW),mk=mix(1.,.16+.84*pd,PD);gl_FragColor=vec4(c*TN*F*mk*A*smoothstep(FD,FD*.4,dp),1.);}`});
 const g=new T3.PlaneGeometry(c.w,c.h,1,c.seg);g.rotateX(-Math.PI/2);const me=new T3.Mesh(g,m);me.position.y=c.y;me.frustumCulled=false;me.renderOrder=1;me.userData.bd=1;me.raycast=()=>{};me.cfg=c;me.uni=U;me.on=true;
 me.update=(scene,cam)=>{if(!me.on||!me.visible)return;gl.getDrawingBufferSize(sz);const a=Math.max(2,sz.x*c.res|0),b=Math.max(2,sz.y*c.res|0);if(a!=W||b!=H){W=a;H=b;rt&&rt.dispose();rt=new T3.WebGLRenderTarget(a,b,opt);rt.texture.encoding=T3.sRGBEncoding;U.t.value=rt.texture}U.R.value.copy(sz);U.T.value=performance.now()/1000%600;
  cam.updateMatrixWorld();cam.matrixWorld.extractBasis(X,Y,Z);X.set(-X.x,X.y,-X.z);Y.y*=-1;Z.y*=-1;const p=cam.matrixWorld.elements,py=2*c.y-p[13];vc.matrixAutoUpdate=false;vc.matrix.makeBasis(X,Y,Z).setPosition(p[12],py,p[14]);vc.matrixWorld.copy(vc.matrix);vc.projectionMatrix.copy(cam.projectionMatrix);vc.projectionMatrixInverse.copy(cam.projectionMatrixInverse);vc.near=cam.near;vc.far=cam.far;
  const hd=[me,...c.hide()].filter(x=>x&&x.visible);hd.forEach(x=>x.visible=false);uB.value.x*=-1;const sh=gl.shadowMap.autoUpdate;gl.shadowMap.autoUpdate=false;gl.setRenderTarget(rt);gl.render(scene,vc);gl.setRenderTarget(null);gl.shadowMap.autoUpdate=sh;uB.value.x*=-1;hd.forEach(x=>x.visible=true)};
 return me}
return{post,mirror}})();
