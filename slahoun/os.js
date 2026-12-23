/* $lahoun OS: okna, programy a tajná hra. Scény (bankomat, virus, bludiště, vypnutí) jsou v index.html. */

/* ========== PÍSNIČKY ==========
   lock: kolo = číselník, radar = mapa se signálem.
   Nová písnička = nový řádek + soubor vedle index.html. SEALED = kolik schránek zůstává zamčených. */
const TR=[
 {n:'EEPY2',f:'track1.mp3',code:[27,8,33],ink:'#2a1f78',paper:'#d6d3ee',hot:'#e2202c',art:'oko',lock:'kolo',hook:30,bpm:160},
 {n:'Kde si teď',f:'track2.mp3',code:[14,31,4],ink:'#8d0f1b',paper:'#eed9cf',hot:'#17181b',art:'pin',lock:'radar',fig:'venku',hook:14,bpm:140}];
const SEALED=4,CODE='4716'; // číslice kódu: koš, zprávy, razie, rub bankovky

/* ========== IKONY ========== */
const IC={
 run:'<path d="M6 40h36" stroke="#555" stroke-width="3"/><path d="M9 44h30" stroke="#8a6a4a" stroke-width="3"/><path d="M10 30q2-10 10-12l10-4q6-1 8 4l4 10q1 4-3 5l-6 1-2-5-6 2v5H12q-3 0-2-6z" fill="#ece7df" stroke="#222" stroke-width="2"/><path d="M10 31h24v4H10z" fill="#d11a26"/><path d="M24 19l3 6M29 17l3 6" stroke="#222" stroke-width="2"/><path d="M2 18h7M0 24h8M3 12h6" stroke="#ffd24a" stroke-width="3" stroke-linecap="round"/>',
 ball:'<circle cx="24" cy="24" r="19" fill="#aeb6c2" stroke="#2b2d32" stroke-width="2"/><path d="M6 27q18 8 36 0" stroke="#3d434e" stroke-width="5" fill="none"/><circle cx="27" cy="20" r="6" fill="#d11a26"/><ellipse cx="17" cy="13" rx="6" ry="4" fill="#fff"/>',
 pc:'<path d="M5 7h38v27H5z" fill="#d8d2bd" stroke="#4d4838" stroke-width="2"/><path d="M9 11h30v19H9z" fill="#2563d8"/><path d="M9 11h30L9 24z" fill="#7fb0ff"/><path d="M18 34h12v5H18z" fill="#a9a289"/><path d="M11 39h26v4H11z" fill="#d8d2bd" stroke="#4d4838" stroke-width="2"/>',
 bin:'<path d="M11 14h26l-3 30H14z" fill="#b9c6d6" stroke="#3d4d63" stroke-width="2"/><path d="M8 9h32v6H8z" fill="#dfe8f2" stroke="#3d4d63" stroke-width="2"/><path d="M18 20l1.500 18M24 20v18M30 20l-1.500 18" stroke="#3d4d63" stroke-width="2.500"/><path d="M19 9V5h10v4" fill="none" stroke="#3d4d63" stroke-width="2"/>',
 can:'<path d="M15 16h18v28H15z" fill="#e2202c" stroke="#33070b" stroke-width="2"/><path d="M15 23h18v12H15z" fill="#f1ece6"/><path d="M17 16q7-8 14 0z" fill="#c9ced6" stroke="#33070b" stroke-width="2"/><path d="M21 5h6v6h-6z" fill="#222"/><path d="M18 17v26" stroke="#fff" stroke-width="2" opacity=".6"/><g fill="#e2202c"><circle cx="13" cy="7" r="2"/><circle cx="8" cy="4" r="1.600"/><circle cx="8" cy="10" r="1.600"/></g>',
 cop:'<path d="M12 32a12 13 0 0 1 24 0z" fill="#2563d8" stroke="#0c1f4a" stroke-width="2"/><path d="M16 30a8 9 0 0 1 6-7" stroke="#bcd4ff" stroke-width="3" fill="none"/><path d="M7 32h34v9H7z" fill="#3a3f49" stroke="#0c1f4a" stroke-width="2"/><path d="M24 4v7M7 10l5 5M41 10l-5 5" stroke="#e2202c" stroke-width="4" stroke-linecap="round"/>',
 pads:'<rect x="5" y="5" width="38" height="38" rx="4" fill="#26282e" stroke="#000" stroke-width="2"/><g fill="#e8e3da"><path d="M10 10h8v8h-8zM20 20h8v8h-8zM30 10h8v8h-8zM10 30h8v8h-8z"/></g><g fill="#e2202c"><path d="M20 10h8v8h-8zM10 20h8v8h-8zM30 30h8v8h-8z"/></g><g fill="#7d838d"><path d="M30 20h8v8h-8zM20 30h8v8h-8z"/></g>',
 chat:'<path d="M5 7h30v21H18l-8 8v-8H5z" fill="#fff" stroke="#333" stroke-width="2"/><path d="M20 19h23v17h-5v7l-7-7H20z" fill="#e2202c" stroke="#33070b" stroke-width="2"/><g fill="#fff"><circle cx="26" cy="27.500" r="2"/><circle cx="32" cy="27.500" r="2"/><circle cx="38" cy="27.500" r="2"/></g>',
 txt:'<path d="M10 4h20l9 9v31H10z" fill="#fff" stroke="#46536b" stroke-width="2"/><path d="M30 4v9h9z" fill="#c5d3ea" stroke="#46536b" stroke-width="2"/><path d="M15 19h19M15 25h19M15 31h19M15 37h11" stroke="#5a7bb5" stroke-width="2"/>',
 clue:'<circle cx="20" cy="20" r="13" fill="#dbe9ff" stroke="#3a3f49" stroke-width="4"/><path d="M30 30l13 13" stroke="#7a4a22" stroke-width="7" stroke-linecap="round"/><path d="M13 17q3-6 9-6" stroke="#fff" stroke-width="3" fill="none"/>',
 cmd:'<rect x="4" y="7" width="40" height="34" rx="2" fill="#0b0b0d" stroke="#8b919b" stroke-width="2"/><path d="M4 7h40v6H4z" fill="#2563d8"/><path d="M10 20l6 5-6 5M20 31h10" stroke="#fff" stroke-width="3" fill="none"/>',
 gear:'<path d="M20 4h8l1 6 5 2 5-3 5 6-4 5 1 4 5 3-3 8-6-1-4 4v6h-9l-2-6-5-2-5 3-5-6 4-5-2-5-5-2 3-8 6 1 4-4z" fill="#b4bac3" stroke="#33363d" stroke-width="2"/><circle cx="24" cy="24" r="7" fill="#33363d"/>',
 dir:'<path d="M4 11h15l4 5h21v25H4z" fill="#e0a92e" stroke="#7a5510" stroke-width="2"/><path d="M4 20h40v21H4z" fill="#ffdc7a" stroke="#7a5510" stroke-width="2"/>',
 disk:'<path d="M5 25l5-13h28l5 13v13H5z" fill="#d0d5dc" stroke="#3a3f49" stroke-width="2"/><path d="M5 25h38v13H5z" fill="#a4abb6" stroke="#3a3f49" stroke-width="2"/><circle cx="36" cy="32" r="2.500" fill="#4be04b"/>',
 img:'<path d="M5 8h38v32H5z" fill="#fff" stroke="#46536b" stroke-width="2"/><path d="M9 12h30v24H9z" fill="#0b0b0d"/><path d="M9 36l10-12 7 7 5-5 8 10z" fill="#e2202c"/><circle cx="31" cy="18" r="3" fill="#ffd9a0"/>',
 snd:'<path d="M10 4h20l9 9v31H10z" fill="#fff" stroke="#46536b" stroke-width="2"/><path d="M20 35V19l11-3v16" stroke="#e2202c" stroke-width="3" fill="none"/><circle cx="17.500" cy="35" r="3.500" fill="#e2202c"/><circle cx="28.500" cy="32" r="3.500" fill="#e2202c"/>',
 atm:'<path d="M8 4h32v40H8z" fill="#b9b29f" stroke="#2a2420" stroke-width="2"/><path d="M8 4h32v6H8z" fill="#e2202c"/><path d="M13 14h22v12H13z" fill="#2563d8"/><path d="M13 31h9v8h-9z" fill="#4d4838"/><path d="M26 32h10" stroke="#111" stroke-width="3"/>',
 off:'<circle cx="24" cy="24" r="20" fill="#d2401b"/><path d="M24 11v13M16 16a11 11 0 1 0 16 0" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>'};
const ico=k=>k=='$'?S():`<svg viewBox="0 0 48 48">${IC[k]}</svg>`;
const esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');

/* ========== OKNA ========== */
const WM={};let zt=20,act=null;const small=()=>innerWidth<700||innerHeight<480;
function win(id,o){ // o: t název, i ikona, w,h, html, menu(), init(el), close()
 let w=WM[id];if(w){w.min=false;front(id);return w}
 const el=document.createElement('div');el.className='win app';el.setAttribute('role','dialog');el.setAttribute('aria-label',o.t);
 const n=Object.keys(WM).length,aw=innerWidth,ah=innerHeight-40;const W=Math.min(o.w||640,aw-24),H=Math.min(o.h||460,ah-16);
 el.style.cssText=`width:${W}px;height:${H}px;left:${Math.max(4,Math.min(aw-W-4,(aw-W)/2+(o.dx||0)+n%5*22))}px;top:${Math.max(4,Math.min(ah-H-4,(ah-H)/2+(o.dy||0)+n%5*18))}px`;
 el.innerHTML=`<header>${ico(o.i)}<span>${esc(o.t)}</span><button class="hb mi" aria-label="Minimalizovat"></button>${o.fix?'':'<button class="hb mx" aria-label="Maximalizovat"></button>'}<button class="x0" aria-label="Zavřít"></button></header>${o.menu?'<div class="mn" role="menubar"></div>':''}<div class="bd">${o.html||''}</div>${o.fix?'':'<div class="rz"></div>'}`;
 w=WM[id]={id,el,o,min:false,max:!o.fix&&(!!o.max||(small()&&['app','chat','paint','raid','gold'].includes(id))),bd:el.querySelector('.bd')};$('wins').append(el);
 const hd=el.querySelector('header'),B=q=>el.querySelector(q);
 B('.x0').onclick=()=>{click();shut(id)};B('.mi').onclick=()=>{click();winMin(w);if(act==id)act=null;const k=Object.values(WM).filter(q=>!q.min).sort((a,b)=>b.el.style.zIndex-a.el.style.zIndex)[0];k?front(k.id):task()};
 const mx=()=>{if(o.fix)return;el.classList.add('an');setTimeout(()=>el.classList.remove('an'),260);w.max=!w.max;task();setTimeout(()=>dispatchEvent(new Event('resize')),270)};if(B('.mx'))B('.mx').onclick=()=>{click();mx()};hd.ondblclick=e=>{if(!e.target.closest('button'))mx()};
 el.addEventListener('pointerdown',()=>{if(act!=id)front(id)},true);
 const drag=(h,f)=>h.onpointerdown=e=>{if(e.target.closest('button')||e.button)return;e.preventDefault();h.setPointerCapture(e.pointerId);let b=el.getBoundingClientRect();const x=e.clientX,y=e.clientY;
  h.onpointermove=m=>{const dx=m.clientX-x,dy=m.clientY-y;if(w.max){if(h!=hd||Math.hypot(dx,dy)<14)return;w.max=false;el.style.width=Math.min(parseFloat(el.style.width),innerWidth*.86)+'px';el.style.height=Math.min(parseFloat(el.style.height),(innerHeight-40)*.74)+'px';task();const r=el.offsetWidth;b={left:x-r*(x/innerWidth),top:b.top,width:r,height:el.offsetHeight};dispatchEvent(new Event('resize'))}el.classList.add('mv');f(b,dx,dy)};
  h.onpointerup=h.onpointercancel=()=>{h.onpointermove=null;el.classList.remove('mv');if(h!=hd)dispatchEvent(new Event('resize'))}};
 drag(hd,(b,x,y)=>{el.style.left=Math.max(60-b.width,Math.min(innerWidth-60,b.left+x))+'px';el.style.top=Math.max(0,Math.min(innerHeight-80,b.top+y))+'px'});
 if(B('.rz'))drag(B('.rz'),(b,x,y)=>{el.style.width=Math.max(280,b.width+x)+'px';el.style.height=Math.max(220,b.height+y)+'px'});
 if(o.menu){const m=B('.mn');m.innerHTML=o.menu().map((g,i)=>`<button data-i="${i}" aria-haspopup="menu">${g[0]}</button>`).join('');
  m.querySelectorAll('button').forEach(b=>{const op=()=>{const r=b.getBoundingClientRect();popup(o.menu()[b.dataset.i][1],r.left,r.bottom,b)};b.onclick=()=>{const was=$('ctx').by==b&&!$('ctx').hidden;hideMenus();if(!was){click();op()}};b.onpointerenter=e=>{if(e.pointerType=='mouse'&&!$('ctx').hidden&&$('ctx').by&&$('ctx').by!=b&&m.contains($('ctx').by))op()}})}
 front(id);o.init?.(w.bd,w);if(!calm)el.animate([{opacity:0,transform:'scale(.86) translateY(14px)'},{opacity:1,transform:'none'}],{duration:170,easing:'cubic-bezier(.2,.9,.3,1)'});return w}
/* minimalizace: titulek okna odletí do lišty */
function ghost(a,b,t){if(calm||!a.width||!b.width)return;const g=document.createElement('div');g.className='gh';g.textContent=t;document.body.append(g);const k=r=>({left:r.left+'px',top:r.top+'px',width:r.width+'px',height:'28px'});g.animate([k(a),k(b)],{duration:230,easing:'ease-in-out'}).onfinish=()=>g.remove()}
const tkBtn=id=>[...$('tk').children].find(b=>b.dataset.w==id);
function winMin(w){const a=w.el.getBoundingClientRect(),b=tkBtn(w.id)?.getBoundingClientRect();w.min=true;if(b)ghost(a,b,w.o.t)}
function front(id){const w=WM[id];if(!w)return;const was=w.min;w.min=false;if(was){const b=tkBtn(id)?.getBoundingClientRect();w.el.hidden=false;if(b)ghost(b,w.el.getBoundingClientRect(),w.o.t)}w.el.style.zIndex=++zt;act=id;task()}
function shut(id){const w=WM[id];if(!w)return;delete WM[id];w.el.remove();w.o.close?.();if(act==id){act=null;const k=Object.values(WM).filter(q=>!q.min).sort((a,b)=>b.el.style.zIndex-a.el.style.zIndex)[0];if(k)act=k.id}task()}
const shutAll=()=>Object.keys(WM).forEach(shut);
const seen=id=>stage=='plocha'&&WM[id]&&!WM[id].min;
function task(){for(const w of Object.values(WM)){w.el.hidden=w.min;w.el.classList.toggle('max',w.max);w.el.classList.toggle('on',act==w.id)}
 $('tk').innerHTML=Object.values(WM).map(w=>`<button data-w="${esc(w.id)}" class="${act==w.id?'on':''}">${ico(w.o.i)}<span>${esc(w.o.t)}</span></button>`).join('');
 $('tk').querySelectorAll('button').forEach(b=>b.onclick=()=>{click();const w=WM[b.dataset.w];if(act==w.id&&!w.min){winMin(w);act=null;task()}else front(w.id)})}
function popup(items,x,y,by){const c=$('ctx');c.by=by||null;c.innerHTML=items.map((q,i)=>q?`<button data-i="${i}" ${q[2]?'disabled':''}>${esc(q[0])}</button>`:'<hr>').join('');c.hidden=false;const r=c.getBoundingClientRect();c.style.left=Math.max(2,Math.min(x,innerWidth-r.width-4))+'px';c.style.top=Math.max(2,Math.min(y,innerHeight-r.height-44))+'px';
 c.querySelectorAll('button').forEach(b=>b.onclick=()=>{click();const f=items[b.dataset.i][1];hideMenus();f()})}
function hideMenus(){for(const i of['menu','ctx','fly'])$(i).hidden=true;$('ctx').by=null;$('st').setAttribute('aria-expanded','false')}
function msg(t,html,btns=[['OK']]){err();shut('msg');win('msg',{t,i:'$',w:380,h:0,fix:1,html:`<div class="c">${S()}<div>${html}</div></div><div class="bt">${btns.map((b,i)=>`<button class="b" data-i="${i}">${b[0]}</button>`).join('')}</div>`,init(b){b.closest('.win').style.height='auto';b.closest('.win').style.top='24%';b.querySelectorAll('.b').forEach(q=>q.onclick=()=>{click();shut('msg');btns[q.dataset.i][1]?.()});b.querySelector('.b').focus({preventScroll:true})}})}
let bt;function balloon(t,x){const b=$('bal');b.innerHTML=`<b>${t}</b>${x?'<br>'+x:''}`;b.classList.toggle('big',!x);b.hidden=false;tone(880,0,.12,'triangle',.18);tone(1175,.1,.25,'triangle',.18);clearTimeout(bt);bt=setTimeout(()=>b.hidden=true,small()?5000:7500);b.onclick=()=>{b.hidden=true}}

/* ========== PLOCHA, START, LIŠTA ========== */
const APPS=[['$','$lahoun',()=>open$(),'ico'],['can','Sprej',()=>paint()],['run','Útěk',()=>late.then(()=>window.RUN?(P.owned?RUN.open():open$()):kulicka())],['cop','Razie',()=>raid()],['chat','Zprávy',()=>chat()],['bin','Koš',()=>explorer('Koš')],
 ['clue','? ? ? ?',()=>clues()],['pc','Tento počítač',()=>explorer('Tento počítač')],['txt','Poznámky',()=>notes()],['cmd','Příkazový řádek',()=>cmd()]],ONDESK=6; // zbytek je jen v nabídce Start
const IM={$:'dolar',can:'can',run:'run',cop:'cop',chat:'chat',bin:'bin'};/* ikony vyrenderované v Blenderu */
const locked=i=>P.owned&&!P.ran&&!!window.THREE&&i!=0&&APPS[i][0]!='run';
function nope$(b){noise(.05,.6,1900);tone(150,.03,.12,'square',.14);tone(110,.14,.18,'square',.14);b?.animate([{transform:'none'},{transform:'translateX(-5px)'},{transform:'translateX(5px)'},{transform:'translateX(-3px)'},{transform:'none'}],{duration:260});const r=document.querySelector('.di[data-n="Útěk"]');r?.animate([{filter:'none',transform:'none'},{filter:'drop-shadow(0 0 12px #ffd24a)',transform:'scale(1.18)'},{filter:'none',transform:'none'}],{duration:520,delay:200,iterations:2})}
function desk(){const L=APPS.slice(0,P.owned?ONDESK:1);$('icons').innerHTML=L.map((a,i)=>`<button class="di${locked(i)?' lk':''}" ${a[3]?`id="${a[3]}"`:''} data-i="${i}">${IM[a[0]]?`<img alt="" src="ic_${IM[a[0]]}.webp">`:ico(a[0])}<span>${a[1]}</span></button>`).join('');$('icons').querySelectorAll('.di').forEach(b=>{b.dataset.n=APPS[b.dataset.i][1];b.onclick=e=>{if(e.detail&&b.dataset.mv){return}wake();if(locked(+b.dataset.i)){nope$(b);return}if(b.dataset.i>0)click();APPS[b.dataset.i][2]()}});window.iconsPlace?.();task();tray()}
function startMenu(){const L=P.owned?APPS:APPS.slice(0,1),m=$('menu');
 const it=(a,i)=>locked(i)?'':`<button data-i="${i}">${ico(a[0])}${a[1]}</button>`,who=P.who;m.innerHTML=`<h2>${who?`<img alt="" src="pf_${who[1]}.webp">${who[0]}`:S()+(P.gold?'Držitel zlaté bankovky':'Neznámý uživatel')}</h2><div class="mc"><div>${L.map((a,i)=>i<ONDESK?it(a,i):'').join('')}</div><div class="mr">${L.map((a,i)=>i>=ONDESK?it(a,i):'').join('')}<hr><button data-f="set">${ico('gear')}Nastavení</button>${document.fullscreenEnabled?`<button data-f="full">${ico('pc')}Celá obrazovka</button>`:''}</div></div><div class="mf"><button data-f="atm">${ico('atm')}Zpět k bankomatu</button><button data-f="off">${ico('off')}Vypnout</button></div>`;
 const F={set:()=>settings(),full:()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>msg('Celá obrazovka','<p>Tady to prohlížeč nedovolil.</p>'))},atm:()=>show('bankomat'),off:power};
 m.querySelectorAll('button').forEach(b=>b.onclick=()=>{click();hideMenus();b.dataset.f?F[b.dataset.f]():APPS[b.dataset.i][2]()});m.hidden=false;$('st').setAttribute('aria-expanded','true')}
$('st').onclick=()=>{wake();click();const w=$('menu').hidden;hideMenus();if(w)startMenu()};
async function power(){shutAll();quiet();[[659,0],[554,.18],[440,.36],[330,.55]].forEach(([f,t])=>tone(f,t,.9,'triangle',.16));$('boot').hidden=false;$('boot').className='off';const me=run;await wait(1500);$('boot').className='';if(run==me)show('bankomat')}
$('os').addEventListener('pointerdown',e=>{if(!e.target.closest('.mnu,#menu,#fly,#st,.mn,#snd,#ck'))hideMenus()});
const deskMenu=(x,y)=>popup([['Nové poznámky',notes],['Změnit tapetu',()=>settings(0)],['Srovnat ikony',()=>window.iconsReset?.()],...(P.bin$?.length?[['Vrátit ikony z koše',()=>window.iconsBack?.()]]:[]),null,['Zavřít všechna okna',shutAll,!Object.keys(WM).length],['Vlastnosti',()=>settings()]],x,y);
$('os').addEventListener('contextmenu',e=>{if(e.target.closest('textarea,input'))return;e.preventDefault();if(P.owned&&!e.target.closest('.win,#bar,#menu,#ctx')){hideMenus();deskMenu(e.clientX,e.clientY)}});
const setVol=v=>{P.vol=v;P.mute=v==0;save();if(out)out.gain.value=vol();tray()};
function fly(html,b){const f=$('fly'),was=!f.hidden&&f.by==b;hideMenus();if(was)return false;f.by=b;f.innerHTML=html;f.hidden=false;return true}
$('snd').onclick=()=>{wake();if(fly(`<label for="vo">Hlasitost</label><input type="range" id="vo" min="0" max="100" value="${P.mute?0:P.vol*100}"><button class="b" id="mu">${P.mute?'Zapnout zvuk':'Ztlumit'}</button>`,$('snd'))){$('vo').oninput=e=>setVol(e.target.value/100);$('mu').onclick=()=>{P.mute=!P.mute;if(!P.mute&&!P.vol)P.vol=.8;save();if(out)out.gain.value=vol();tray();hideMenus();click()}}};
let cm=0;$('ck').onclick=()=>{cm=0;if(fly('',$('ck')))cal()};
function cal(){const n=new Date(),d=new Date(n.getFullYear(),n.getMonth()+cm,1),M=['leden','únor','březen','duben','květen','červen','červenec','srpen','září','říjen','listopad','prosinec'],o=(d.getDay()+6)%7,N=new Date(d.getFullYear(),d.getMonth()+1,0).getDate();
 $('fly').innerHTML=`<div class="ch"><button class="b" aria-label="Předchozí měsíc">&lt;</button><b>${M[d.getMonth()]} ${d.getFullYear()}</b><button class="b" aria-label="Další měsíc">&gt;</button></div><div class="cg">${['po','út','st','čt','pá','so','ne'].map(x=>`<i>${x}</i>`).join('')}${'<span></span>'.repeat(o)}${Array.from({length:N},(_,i)=>`<span class="${!cm&&i+1==n.getDate()?'td':''}">${i+1}</span>`).join('')}</div>`;
 const b=$('fly').querySelectorAll('.b');b[0].onclick=()=>{cm--;click();cal()};b[1].onclick=()=>{cm++;click();cal()}}
function tray(){$('snd').setAttribute('aria-pressed',String(!P.mute&&P.vol>0));const b=$('np');b.hidden=!cur;b.querySelector('path').setAttribute('d',playing?'M5 3h4v16H5zM13 3h4v16h-4z':'M6 3l13 8-13 8z')}
$('np').onclick=()=>{wake();songToggle()};

/* ========== STOPY ========== */
function found(i){if(P.clues.includes(i))return;P.clues.push(i);save();balloon([0,1,2,3].map(j=>P.clues.includes(j)?CODE[j]:'_').join(' '),'');if(WM.clue)drawClues()}
function clues(){win('clue',{t:'? ? ? ?',i:'clue',w:360,h:210,fix:1,html:'<div class="lt cl"></div>',init:drawClues})}
function drawClues(){const b=WM.clue.bd.querySelector('.cl');b.innerHTML=`<div class="cs">${[0,1,2,3].map(i=>`<b class="${P.clues.includes(i)?'ok':''}">${P.clues.includes(i)?CODE[i]:'?'}</b>`).join('')}</div>`;b.querySelector('.cs').onclick=()=>{if(P.gold)gold();else if(P.clues.length>3){show('bankomat');zoomPad(true)}}}

/* ========== HUDBA: běží dál, i když je okno zmenšené ========== */
let src,gs,fl,ng,ns,an,wet,vw=0,sv=0,t0=0,a0=0,pos=0,playing=false,cur=null,rate=1,loop=false;const fq=new Uint8Array(256);
const load=t=>t.b||(t.b=fetch(t.f).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(a=>new Promise((y,n)=>ac.decodeAudioData(a,y,n))).then(b=>t.buf=b).catch(e=>{t.b=null;throw e}));
function stopSong(){sv++;if(src){src.onended=null;try{src.stop()}catch{}src=null}playing=false}
function quiet(){vw++;stopSong();cur=null;pos=0;if(ns){try{ns.stop()}catch{}ns=null}if(hum&&ac)hum.gain.value=.05;tray()}
function chain(){if(an)return;gs=ac.createGain();fl=ac.createBiquadFilter();fl.type='lowpass';an=ac.createAnalyser();an.fftSize=512;an.smoothingTimeConstant=.78;fl.connect(gs).connect(an).connect(out);ng=ac.createGain();ng.connect(out);
 const cv=ac.createConvolver(),n=ac.sampleRate*2.4|0,b=ac.createBuffer(2,n,ac.sampleRate);for(let c=0;c<2;c++){const a=b.getChannelData(c);for(let i=0;i<n;i++)a[i]=(R()*2-1)*Math.pow(1-i/n,3)}cv.buffer=b;wet=ac.createGain();wet.gain.value=0;gs.connect(cv).connect(wet).connect(out)}
function playFrom(b,at,lp,r=1){stopSong();src=ac.createBufferSource();src.buffer=b;src.loop=!!lp;src.playbackRate.value=r;src.connect(fl);src.start(0,at);t0=ac.currentTime;a0=at;playing=true}
const songPos=()=>playing&&cur?.buf?Math.min(cur.buf.duration,a0+(ac.currentTime-t0)*rate):pos;
const mm=t=>(t/60|0)+':'+String(t%60|0).padStart(2,'0');
function open1(){for(const p of[gs.gain,fl.frequency,ng.gain])p.cancelScheduledValues(0);gs.gain.value=1;fl.frequency.value=20000;ng.gain.value=0;wet.gain.value=rate<1?.42:0;if(hum)hum.gain.value=0}
function songGo(t,at=0){wake();if(!ac)return;chain();stopSong();const k=sv;cur=t;pos=at;tray();load(t).then(b=>{if(sv!=k)return;open1();playFrom(b,at,false,rate);src.onended=()=>{playing=false;pos=0;loop?songGo(t,0):ui()};ui()}).catch(()=>{if(sv==k){cur=null;ui();msg('$lahoun','<p>Písnička se nenačetla. Zkontroluj připojení a zkus to znovu.</p>')}})}
function songToggle(){if(!cur)return;if(playing){pos=songPos();stopSong();ui()}else songGo(cur,cur.buf&&pos>=cur.buf.duration-.1?0:pos)}
function songRate(r){const p=songPos();rate=r;if(playing)songGo(cur,p);ui()}
function ui(){tray();$('pi')?.setAttribute('d',playing?'M5 3h4v16H5zM13 3h4v16h-4z':'M6 3l13 8-13 8z');document.querySelectorAll('[data-r]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.r==rate)))}

/* ========== $LAHOUN: TREZOR ========== */
const M=()=>$('mid'),has=t=>P.open.includes(t.n),sb=t=>{if($('sb1'))$('sb1').textContent=t};
function app(){if(!window.lateReady){late.then(app);return}if(window.RUN&&!P.ran){RUN.open();return}win('app',{t:'$lahoun',i:'$',w:1000,h:720,html:'<div class="mid" id="mid"></div><div class="sb"><span id="sb1"></span><span>Místní disk $</span></div>',close(){quiet()},init(b){b.closest('.win').addEventListener('keydown',e=>{if(e.code=='Space'&&e.target.tagName!='BUTTON'){e.preventDefault();songToggle()}});vault()},
 menu:()=>[['Soubor',[...TR.map((t,i)=>[has(t)?`Přehrát ${t.n}`:`Otevřít schránku ${i+1}`,()=>has(t)?player(t):crack(t)]),null,['Zavřít',()=>shut('app')]]],
  ['Trezor',[['Přehled schránek',vault],...(P.gold?[['Zlatá bankovka',gold]]:[]),null,['Zamknout všechno znovu',()=>msg('Trezor','<p>Zamknout všechny schránky? Budeš je muset otevřít znovu.</p>',[['Zamknout',()=>{P.open=[];save();gateOpen=false;if(WM.app){quiet();vault()}}],['Nechat']])]]],
  ['Zvuk',[[playing?'Pozastavit':'Přehrát',songToggle,!cur],[loop?'Vypnout opakování':'Opakovat',()=>{loop=!loop;ui();$('lo')?.setAttribute('aria-pressed',String(loop))}],null,['Hlasitěji',()=>setVol(Math.min(1,P.vol+.2))],['Tišeji',()=>setVol(Math.max(0,P.vol-.2))],[P.mute?'Zapnout zvuk':'Ztlumit',()=>{P.mute=!P.mute;save();if(out)out.gain.value=vol();tray()}]]]]})}/* bankovka: gilošové rozety kreslené z frekvencí písničky */
function note(c,W,H,t,lv){const B=lv?(lv[2]+lv[3]+lv[4])/765:.25,mid=lv?(lv[14]+lv[20]+lv[28])/765:.2,T=lv?performance.now()/1000:3,s=H/100;
 c.save();c.fillStyle=t.paper;c.fillRect(0,0,W,H);const g=c.createLinearGradient(0,0,W,0);g.addColorStop(0,t.ink+'33');g.addColorStop(.45,t.ink+'00');g.addColorStop(1,t.hot+'2e');c.fillStyle=g;c.fillRect(0,0,W,H);
 c.strokeStyle=t.ink;c.lineWidth=Math.max(.6,.22*s);c.globalAlpha=.42;
 for(let j=0;j<13;j++){c.beginPath();for(let x=0;x<=W;x+=W/110){const u=x/W,a=lv?lv[4+(Math.abs(u-.5)*90|0)]/255:.25;const y=H*.5+Math.sin(u*9+j*.33+T*.5)*H*(.13+.24*a)*Math.sin(j*.24+.3)+(j-6)*H*.035;x?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()}
 const ros=(x,y,r,n,m,ph)=>{for(let q=0;q<5;q++){c.beginPath();for(let i=0;i<=240;i++){const a=i/240*Math.PI*2,rr=r*(.62+.075*q+(.13+.20*B)*Math.sin(n*a+ph+q*.5)*Math.cos(m*a));c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}c.stroke()}};
 c.globalAlpha=.8;const cx=W*.735,cy=H*.5,rr=H*.37;ros(cx,cy,rr,12,3,T*.4);c.globalAlpha=.55;ros(W*.09,H*.80,H*.13,8,2,-T*.5);
 c.globalAlpha=1;c.fillStyle=t.paper;c.beginPath();c.arc(cx,cy,rr*.56,0,7);c.fill();c.lineWidth=.8*s;c.stroke();c.save();c.beginPath();c.arc(cx,cy,rr*.54,0,7);c.clip();c.translate(cx,cy);const u=rr*.54;c.lineCap='round';
 if(t.art=='oko'){ // ospalé oko, basy ho otevírají
  const o=.12+.62*Math.min(1,B*1.25);c.lineWidth=.35*s;c.globalAlpha=.6;for(let i=0;i<11;i++){c.beginPath();c.moveTo(-u,-u*.15-i*u*.09);c.quadraticCurveTo(0,-u*(.2+o)-i*u*.1,u,-u*.15-i*u*.09);c.stroke();c.beginPath();c.moveTo(-u,u*.2+i*u*.09);c.quadraticCurveTo(0,u*(.3+o*.5)+i*u*.1,u,u*.2+i*u*.09);c.stroke()}
  c.globalAlpha=1;const lid=()=>{c.beginPath();c.moveTo(-u*.78,u*.05);c.quadraticCurveTo(0,-u*o*1.1,u*.78,u*.05);c.quadraticCurveTo(0,u*(.18+o*.75),-u*.78,u*.05)};c.save();lid();c.fillStyle='#fff';c.fill();c.clip();c.fillStyle=t.ink;c.beginPath();c.arc(0,u*.05,u*.33,0,7);c.fill();c.fillStyle=t.hot;c.beginPath();c.arc(0,u*.05,u*(.1+.1*mid),0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(-u*.12,-u*.07,u*.05,0,7);c.fill();c.restore();lid();c.lineWidth=1.1*s;c.stroke();
  for(let i=-3;i<=3;i++){const x=i*u*.2,y=u*.05-(1-(i/4)**2)*u*o*.56;c.beginPath();c.moveTo(x,y);c.lineTo(x*1.18,y-u*.17);c.stroke()}}
 else if(t.art=='dolar'){c.globalAlpha=1;const z=u*.0125;c.scale(z,z);c.translate(-50,-60);c.lineCap='square';c.strokeStyle=t.ink;c.lineWidth=17;c.stroke(path$());c.lineWidth=9;c.stroke(new Path2D('M50 2V118'))}
 else{ // špendlík na mapě, basy posílají vlny
  c.lineWidth=.35*s;c.globalAlpha=.45;for(let i=-6;i<7;i++){c.beginPath();c.moveTo(-u,i*u*.18+u*.25);c.lineTo(u,i*u*.18-u*.25);c.moveTo(i*u*.24-u*.2,-u);c.lineTo(i*u*.24+u*.2,u);c.stroke()}
  c.strokeStyle=t.ink;c.lineWidth=.9*s;for(let i=0;i<3;i++){const f=(T*.7+i/3)%1;c.globalAlpha=(1-f)*(.3+.7*B);c.beginPath();c.ellipse(0,u*.55,u*f*1.1,u*f*.42,0,0,7);c.stroke()}
  c.globalAlpha=1;c.translate(0,-u*.22*B);c.fillStyle=t.ink;c.beginPath();c.moveTo(0,u*.55);c.bezierCurveTo(-u*.12,u*.2,-u*.42,u*.05,-u*.42,-u*.25);c.arc(0,-u*.25,u*.42,Math.PI,0);c.bezierCurveTo(u*.42,u*.05,u*.12,u*.2,0,u*.55);c.fill();c.fillStyle=t.paper;c.beginPath();c.arc(0,-u*.25,u*.19,0,7);c.fill()}
 c.restore();c.strokeStyle=t.ink;c.lineWidth=.9*s;c.strokeRect(3*s,3*s,W-6*s,H-6*s);c.lineWidth=.35*s;c.strokeRect(4.6*s,4.6*s,W-9.2*s,H-9.2*s);
 c.fillStyle=t.ink;c.textBaseline='alphabetic';c.font=`900 ${15*s}px "Saira Extra Condensed",Impact,sans-serif`;c.fillText('$LAHOUN',9*s,20*s);
 let z=38*s;c.font=`900 ${z}px "Saira Extra Condensed",Impact,sans-serif`;const mw=W*.735-rr-12*s,w=c.measureText(t.n).width;if(w>mw){z*=mw/w;c.font=`900 ${z}px "Saira Extra Condensed",Impact,sans-serif`}
 c.lineWidth=2.6*s;c.lineJoin='round';c.strokeStyle=t.paper;c.strokeText(t.n,9*s,62*s);c.fillText(t.n,9*s,62*s);
 const i=TR.indexOf(t)+1;c.fillStyle=t.hot;c.font=`700 ${8*s}px "Saira Extra Condensed",Impact,sans-serif`;c.textAlign='right';c.fillText('$ '+(t.sn||'00000'+i),W-9*s,15*s);c.textAlign='left';c.fillText(i?'Schránka '+i:'Zlatá bankovka',34*s,88*s);
 c.restore()}

function noteBack(c,W,H,t){const s=H/100,T=performance.now()/1000,i=TR.indexOf(t);c.save();c.fillStyle=t.paper;c.fillRect(0,0,W,H);c.strokeStyle=t.ink;c.lineWidth=.3*s;c.globalAlpha=.4;
 for(const[x,n]of[[.2,9],[.8,9],[.5,14]])for(let q=0;q<9;q++){c.beginPath();for(let a=0;a<=6.3;a+=.03){const r=H*(.14+.035*q)*(1+.22*Math.sin(n*a+q*.4+T*.3));c.lineTo(W*x+Math.cos(a)*r,H*.5+Math.sin(a)*r)}c.stroke()}
 c.globalAlpha=1;c.lineWidth=.9*s;c.strokeRect(3*s,3*s,W-6*s,H-6*s);c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';
 const L=i==1?[['4. číslo je',13,34],[CODE[3],46,62]]:i==0?[['Tady nic není.',16,50]]:[['Nevybírej nikdy všechno.',15,50]];
 for(const[x,z,y]of L){c.font=`900 ${z*s}px "Saira Extra Condensed",Impact,sans-serif`;c.strokeStyle=t.paper;c.lineWidth=5*s;c.strokeText(x,W/2,y*s);c.fillStyle=t.ink;c.fillText(x,W/2,y*s)}c.restore()}

const Z={pr:'M4 3h3v16H4zM19 3v16L8 11z',nx:'M15 3h3v16h-3zM3 3v16l11-8z',lo:'M4 10V6h11V3l5 4.500-5 4.500V9H7v1zM18 12v4H7v3l-5-4.500L7 10v3h8v-1z',fl:'M3 6h7v10H3zM12 3h7v16h-7z'};
function player(t,cash){if(!M())app();vw++;const me=vw;if(ns){try{ns.stop()}catch{}ns=null}sb(t.n);
 M().innerHTML=`<canvas id="bg"></canvas><div class="v pv"><button id="nb" aria-label="Otočit bankovku ${t.n}"><canvas id="nt"></canvas></button><div class="pl"><button id="pp" aria-label="Přehrát nebo pozastavit"><svg viewBox="0 0 22 22"><path id="pi" d=""/></svg></button><input type="range" id="sk" min="0" max="1000" value="0" aria-label="Pozice v písničce"><span id="tm">0:00</span></div>
 <div class="rw"><button class="sk ic" id="bk" aria-label="Zpět do trezoru"><svg viewBox="0 0 22 22"><path d="M12 4L4 11l8 7v-5h6V9h-6z"/></svg></button><button class="sk ic" id="pr" aria-label="Předchozí písnička"><svg viewBox="0 0 22 22"><path d="${Z.pr}"/></svg></button><button class="sk ic" id="nx" aria-label="Další písnička"><svg viewBox="0 0 22 22"><path d="${Z.nx}"/></svg></button><button class="sk ic" id="lo" aria-label="Opakovat" aria-pressed="${loop}"><svg viewBox="0 0 22 22"><path d="${Z.lo}"/></svg></button></div>
 ${P.gold?'<div class="rw"><button class="sk" data-r="0.82">Slowed</button><button class="sk" data-r="1">Normálně</button><button class="sk" data-r="1.22">Sped up</button></div>':''}</div><canvas id="fx"></canvas>`;
 const S3=window.Stage3&&Stage3.el;const bc=$('bg'),bw=Math.min(900,M().clientWidth),bh=Math.round(bw*M().clientHeight/M().clientWidth);bc.width=bw;bc.height=bh;const bx=bc.getContext('2d');if(S3)bc.replaceWith(S3);let bs={},bn=0;
 const cv=$('nt'),c=cv.getContext('2d'),W=700,H=350;cv.width=1400;cv.height=700;c.scale(2,2);const[x,FW,FH]=fit($('fx'));let drag=false,side=0,turn=0;
 const flip=()=>{side^=1;noise(.12,.3,2200);if(side&&t==TR[1])setTimeout(()=>found(3),900)};$('nb').onclick=flip;
 $('bk').onclick=()=>{click();vault()};$('pp').onclick=()=>{wake();cur?songToggle():songGo(t)};
 const hop=d=>{click();const L=TR.filter(has);player(L[(L.indexOf(t)+d+L.length)%L.length])};$('pr').onclick=()=>songPos()>3?songGo(t,0):hop(-1);$('nx').onclick=()=>hop(1);
 $('lo').onclick=()=>{loop=!loop;click();$('lo').setAttribute('aria-pressed',String(loop))};M().querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{click();songRate(+b.dataset.r)});
 $('sk').oninput=e=>{drag=true;if(t.buf)$('tm').textContent=mm(e.target.value/1000*t.buf.duration)};$('sk').onchange=e=>{drag=false;if(!t.buf)return;const at=e.target.value/1000*t.buf.duration;playing?songGo(t,at):(pos=at)};
 if(cur!=t)songGo(t);ui();
 let ps=cash&&!calm?rainBills(t,FW,FH,46):[];const nul=new Uint8Array(256);
 (function f(){if(vw!=me||!$('nt'))return;requestAnimationFrame(f);if(!seen('app'))return;if(an)an.getByteFrequencyData(fq);const lv=an?fq:nul,T=performance.now(),B=beat(lv,T);if(S3)Stage3.frame(t,lv,T,playing,songPos());else if(!calm||bn++%30==0)stage$(bx,bw,bh,t,lv,calm?3e3:T,B,bs);turn+=(side-turn)*(calm?1:.16);const k=Math.cos(turn*Math.PI);
  k<0?noteBack(c,W,H,t):note(c,W,H,t,lv);cv.style.transform=`scaleX(${Math.max(.02,Math.abs(k))}) scale(${calm?1:1+pul*.035})`;
  prg();function prg(){if(ps.length)ps=drawBills(x,FW,FH,ps);if(t.buf&&!drag){const n=songPos();$('sk').value=n/t.buf.duration*1000;$('tm').textContent=mm(n)}}})()}
const rainBills=(t,W,H,n)=>Array.from({length:n},()=>({t,x:W/2,y:H*.45,u:(R()-.5)*W*.028,v:-R()*H*.03-3,a:R()*6,w:(R()-.5)*.25,f:R()*6}));
function drawBills(x,W,H,ps){x.clearRect(0,0,W,H);const q=Math.max(26,W*.045);ps=ps.filter(p=>p.y<H+60);for(const p of ps){p.v+=H*.0007;p.x+=p.u;p.y+=p.v;p.u*=.985;p.a+=p.w;p.f+=.16;bill(x,p,q)}return ps}
function bill(x,p,q){x.save();x.translate(p.x,p.y);x.rotate(p.a);x.scale(1,Math.cos(p.f)*.9+.05);x.fillStyle=p.t.paper;x.fillRect(-q,-q/2,q*2,q);x.strokeStyle=p.t.ink;x.lineWidth=1.5;x.strokeRect(-q+3,-q/2+3,q*2-6,q-6);x.beginPath();x.arc(0,0,q*.26,0,7);x.stroke();x.restore()}

/* ========== ZLATÁ BANKOVKA ========== */
const GOLD={n:'Vybráno',paper:'#f0cf74',ink:'#5a3606',hot:'#a00f1a',art:'dolar'};
function gold(){hideMenus();if(!P.owned)return;if(stage!='plocha')show('plocha');GOLD.sn=String(P.gold).padStart(6,'0');win('gold',{t:'Zlatá bankovka',i:'$',w:760,h:560,html:`<div class="mid"><div class="v"><canvas id="gd" width="1120" height="560" role="img" aria-label="Zlatá bankovka číslo ${GOLD.sn}"></canvas><div class="rw"><button class="sk" id="gop">Pustit písničku</button><button class="sk" id="gow">Dát zlatou tapetu</button></div></div></div>`,init(){
  const c=$('gd').getContext('2d');(function f(){if(!WM.gold||!$('gd'))return;requestAnimationFrame(f);if(!seen('gold'))return;const l=new Uint8Array(256).fill(90+40*Math.sin(performance.now()/600));note(c,1120,560,GOLD,l);const x=(performance.now()/3%2600)-700,g=c.createLinearGradient(x,0,x+320,120);g.addColorStop(0,'#fff0');g.addColorStop(.5,'#fffb');g.addColorStop(1,'#fff0');c.fillStyle=g;c.fillRect(0,0,1120,560)})();
  $('gop').onclick=()=>{click();const t=TR.find(has);app();t?player(t):vault()};$('gow').onclick=()=>{click();wp('zlato')}}})}

/* ========== PRŮZKUMNÍK ========== */
const TXT={'cti_me.txt':'Ahoj.\n\nVětšina to zavře dřív.\n\n$',
 'pravidla.txt':'1. Neptej se, kdo nechal ten bankomat zapnutý.\n2. Nevěř nikomu, kdo píše malými písmeny.\n3. Nevybírej všechno najednou.',
 'smazano.txt':()=>{found(0);return`tohle měl někdo smazat pořádně\n\n1. číslo je ${CODE[0]}\n\nzbytek nevím, ptej se jinde`},
 'seznam.txt':'mlíko\nbaterky do mikrofonu\nspreje (červená došla)\nzavolat do studia\nvypnout bankomat !!!'};
const FS={'Tento počítač':()=>[['disk','Místní disk (C:)','C:'],['atm','Bankomat (D:)',()=>show('bankomat')],['bin','Koš','Koš'],['gear','Nastavení',()=>settings()]],
 'C:':()=>[['dir','Dokumenty','Dokumenty'],['dir','Hudba','Hudba'],['dir','Obrázky','Obrázky'],['$','$lahoun.exe',app]],
 'Dokumenty':()=>[['txt','cti_me.txt'],['txt','pravidla.txt'],['txt','seznam.txt'],['txt','moje poznámky',notes]],
 'Hudba':()=>[...TR.map((t,i)=>['snd',has(t)?t.n:`schránka ${i+1}`,()=>{app();has(t)?player(t):crack(t)}]),['snd','zbytek EP',()=>msg('Hudba','<p>Tenhle soubor je zamčený.</p><p>Otevře se s EP.</p>')]],
 'Obrázky':()=>[['img','tapeta.jpg',()=>settings(0)],...(P.art?[['img','muj_sprej.jpg',()=>wp('vlastni')]]:[])],
 'Koš':()=>[...(P.binned?[]:[['txt','seznam.txt'],['snd','pozpatku.wav',backwards]]),['txt','smazano.txt']]};
const UP={'C:':'Tento počítač','Koš':'Tento počítač','Dokumenty':'C:','Hudba':'C:','Obrázky':'C:'};
function explorer(at){const w=win('exp',{t:'Průzkumník',i:'pc',w:660,h:470,html:`<div class="tb"><button class="go" aria-label="Zpět"><svg viewBox="0 0 16 16"><path d="M10 3L5 8l5 5"/></svg></button><button class="go" aria-label="Vpřed"><svg viewBox="0 0 16 16"><path d="M6 3l5 5-5 5"/></svg></button><button class="go" aria-label="O složku výš"><svg viewBox="0 0 16 16"><path d="M3 9l5-5 5 5M8 4v10"/></svg></button><div class="ad"></div></div><div class="ex"><aside class="sd"></aside><div class="fs"></div></div><div class="sb"><span></span><span>$lahoun OS</span></div>`,
  init(b,w){w.h=[];w.k=-1;const g=b.querySelectorAll('.go');g[0].onclick=()=>{if(w.k>0){click();w.k--;w.draw()}};g[1].onclick=()=>{if(w.k<w.h.length-1){click();w.k++;w.draw()}};g[2].onclick=()=>{const u=UP[w.h[w.k]];if(u){click();w.go(u)}};
   w.go=p=>{w.h=w.h.slice(0,w.k+1);w.h.push(p);w.k++;w.draw()};
   w.draw=()=>{const p=w.h[w.k],F=FS[p]();g[0].disabled=w.k<1;g[1].disabled=w.k>=w.h.length-1;g[2].disabled=!UP[p];b.querySelector('.ad').innerHTML=ico(p=='Koš'?'bin':p=='C:'?'disk':p=='Tento počítač'?'pc':'dir')+`<span>${p=='C:'||UP[p]!='C:'?p:'C:\\'+p}</span>`;
    b.querySelector('.fs').innerHTML=F.map((f,i)=>`<button data-i="${i}">${ico(f[0])}<span>${esc(f[1])}</span></button>`).join('');b.querySelectorAll('.fs button').forEach(q=>q.onclick=()=>{click();const f=F[q.dataset.i],a=f[2];typeof a=='string'?w.go(a):a?a():viewer(f[1])});
    b.querySelector('.sd').innerHTML=`<div><h3>Úlohy</h3>${p=='Koš'?'<button data-a="e">Vysypat koš</button>':''}<button data-a="n">Nové poznámky</button></div><div><h3>Místa</h3>${['Tento počítač','C:','Koš'].filter(x=>x!=p).map(x=>`<button data-p="${x}">${x}</button>`).join('')}</div>`;
    b.querySelectorAll('.sd [data-p]').forEach(q=>q.onclick=()=>{click();w.go(q.dataset.p)});b.querySelectorAll('.sd [data-a]').forEach(q=>q.onclick=()=>q.dataset.a=='n'?notes():P.binned?msg('Koš','<p>Jeden soubor vysypat nejde. Něco ho drží.</p>'):msg('Koš','<p>Opravdu vysypat koš?</p>',[['Vysypat',()=>{P.binned=true;save();noise(.7,.5,1500);if(WM.exp)WM.exp.draw();balloon('Koš je skoro prázdný','Jeden soubor zůstal na dně.')}],['Nechat']]));
    b.querySelector('.sb span').textContent=`Počet objektů: ${F.length}`}}});w.go(at)}
function viewer(n){const t=TXT[n];shut('txt');win('txt',{t:n,i:'txt',w:420,h:340,dx:40,html:`<pre class="tx">${esc(typeof t=='function'?t():t)}</pre>`})}
function parta(){shut('parta');win('parta',{t:'parta.jpg',i:'img',w:286,h:248,html:'<div class="ph"><img src="parta.jpg" alt="Parta ve fialovém světle klubu"></div>',init(){[392,494,587].forEach((f,i)=>tone(f,i*.08,.3,'triangle',.16))}})}
function backwards(){wake();if(!ac)return;load(TR[0]).then(b=>{const n=b.sampleRate*6,o=ac.createBuffer(1,n,b.sampleRate),a=b.getChannelData(0),d=o.getChannelData(0),z=b.sampleRate*36;for(let i=0;i<n;i++)d[i]=a[z-i]*Math.min(1,i/9e3,(n-i)/9e3)*.7;const s=ac.createBufferSource();s.buffer=o;s.connect(out);s.start()}).catch(()=>{})}
function notes(){win('notes',{t:'Poznámky',i:'txt',w:520,h:400,html:'<textarea id="nota" aria-label="Poznámky" spellcheck="false"></textarea>',init(b){const a=b.querySelector('textarea');a.value=P.txt;a.oninput=()=>{P.txt=a.value.slice(0,20000);save()}},
 menu:()=>{const a=$('nota'),ins=t=>{a.setRangeText(t,a.selectionStart,a.selectionEnd,'end');a.oninput();a.focus()};return[['Soubor',[['Vymazat vše',()=>msg('Poznámky','<p>Smazat všechny poznámky?</p>',[['Smazat',()=>{a.value='';a.oninput()}],['Nechat']])],['Zavřít',()=>shut('notes')]]],['Úpravy',[['Vybrat vše',()=>{a.focus();a.select()}],['Kopírovat vše',()=>navigator.clipboard?.writeText(a.value).then(()=>balloon('Zkopírováno','Text je ve schránce.')).catch(()=>{a.focus();a.select()})],['Vložit datum a čas',()=>ins(new Date().toLocaleString('cs-CZ'))],['Vložit stopy',()=>ins([0,1,2,3].map(i=>P.clues.includes(i)?CODE[i]:'?').join(' '))]]],['Písmo',[['Větší',()=>a.style.fontSize='22px'],['Normální',()=>a.style.fontSize='']]]]}})}

/* ========== ZPRÁVY ========== */
const CH={a:{m:['konečně jsi tady','myslel jsem že tě chytěj'],o:[['Kdo jsi?','kdo'],['Co je tohle za počítač?','pc']]},
 kdo:{m:['někdo kdo tu byl před tebou','jméno ti nepomůže'],o:[['Co po mně chceš?','chce'],['Co je tohle za počítač?','pc']]},
 pc:{m:['$lahoun ho nechal zapnutej','v trezoru jsou písničky, to už asi víš'],o:[['A co je v tom zbytku?','chce'],['Kdo jsi?','kdo']]},
 chce:{m:['v bankomatu je ještě něco','ale musíš mít kód. čtyři čísla. já znám jedno'],o:[['Dej mi ho.','dej'],['Proč bys mi pomáhal?','proc']]},
 proc:{m:['protože sám ho zadat nemůžu','jsem tady uvnitř'],o:[['Dej mi to číslo.','dej']]},
 dej:{m:['jen jedna otázka','věříš mi?'],o:[['Jo, věřím.','ano'],['Ne.','ne']]},
 ano:{m:['chyba','tady nesmíš věřit nikomu. znova'],o:[['Tak ne. Nevěřím ti.','ne'],['Ale já ti fakt věřím.','ano2']]},
 ano2:{m:['tak to jsi tu dlouho nepřežil','zkus to ještě jednou'],o:[['Nevěřím ti.','ne']]},
 ne:{m:['správně',()=>{setTimeout(()=>found(1),600);return`2. číslo je ${CODE[1]}`},'teď zmiz než si toho všimne'],o:[['Kde je zbytek čísel?','kde']]},
 kde:{m:['jedno někdo vyhodil','jedno hlídají fízlové','a poslední držíš celou dobu v ruce, jen z druhý strany'],o:[]}};
const KW=[[/ep|kdy|datum|vyjde/i,'to ti řekne $lahoun. já ne'],[/kód|kod|čísl|cisl|heslo/i,'koš, já, razie, bankovka. víc neřeknu'],[/kdo/i,'na to ses už ptal'],[/ahoj|čau|cau|zdar|nazdar/i,'čau'],[/p[ií]sni|track|hudb/i,'poslouchej je do konce'],[/strach|boj/i,'to je dobře'],[/\?/,'nevím. fakt']];
let clog=[],cnode=null,cbusy=false;
function chat(){win('chat',{t:'Zprávy',i:'chat',w:Math.round(Math.min(720,innerHeight-90)*.5)+4,h:Math.min(720,innerHeight-90)+30,close(){},html:`<div class="tel"><div class="ts"><img class="tp" src="tel.webp" alt=""><div class="tdx"><div class="th"><img src="ava.webp" alt=""><div><b>neznámý</b><small id="tst">online</small></div><i class="tbat"></i></div><div class="lg" aria-live="polite"></div><div class="op"></div><form><input id="ci" maxlength="120" autocomplete="off" aria-label="Zpráva" placeholder="Napiš zprávu"><button aria-label="Poslat"><svg viewBox="0 0 24 24"><path d="M3 20l19-8L3 4v6l11 2-11 2z" fill="currentColor"/></svg></button></form></div><button class="tk k1" id="sz" aria-label="Drc"></button><button class="tk k2" aria-label="Konec"></button>${[...'123456789*0#'].map((t,i)=>`<button class="tk kn" tabindex="-1" aria-label="${t}" style="left:${13.3+(i%3)*25.4}%;top:${79.4+(i/3|0)*3.42}%" data-n="${t}"></button>`).join('')}</div></div>`,init(b){
  b.querySelector('form').onsubmit=e=>{e.preventDefault();const i=$('ci'),t=i.value.trim();if(!t||cbusy)return;i.value='';put(1,t);const n=CH[cnode]?.o.find(o=>o[0].toLowerCase()==t.toLowerCase());if(n)return say(n[1]);const k=KW.find(k=>k[0].test(t));reply([k?k[1]:['hm','jasně','mluv dál','slyším tě','tohle radši smaž'][R()*5|0]])};
  const st=b.querySelector('.ts');$('sz').onclick=()=>{wake();st.classList.remove('dz');void st.offsetWidth;st.classList.add('dz');navigator.vibrate?.([60,40,60,40,120]);for(let i=0;i<3;i++)tone(92,i*.13,.10,'square',.22);if(!cbusy)reply(['nedrcej do mě'])};b.querySelector('.k2').onclick=()=>{tone(480,0,.12,'sine',.2);tone(360,.13,.2,'sine',.2);shut('chat')};
  const F=[697,770,852,941],C=[1209,1336,1477];b.querySelectorAll('.kn').forEach((q,i)=>q.onclick=()=>{wake();tone(F[i/3|0],0,.14,'sine',.14);tone(C[i%3],0,.14,'sine',.14);const n=$('ci');n.value=(n.value+q.dataset.n).slice(0,120)});
  clog.length?drawChat():say('a')}})}
const put=(m,t)=>{const d=new Date();clog.push([m,t,d.getHours()+':'+String(d.getMinutes()).padStart(2,'0')])};
function drawChat(){const b=WM.chat?.bd;if(!b)return;const g=b.querySelector('.lg');g.innerHTML=clog.map(([m,t,h],i)=>`<p class="${m?'me':''}${i==clog.length-1?' nw':''}">${esc(t)}<time>${h||''}${m?' ✓✓':''}</time></p>`).join('')+(cbusy?'<p class="ty" aria-label="neznámý píše"><i></i><i></i><i></i></p>':'');g.scrollTop=1e6;$('tst').textContent=cbusy?'píše…':'online';
 const o=!cbusy&&CH[cnode]?.o||[];b.querySelector('.op').innerHTML=o.map((q,i)=>`<button data-i="${i}">${q[0]}</button>`).join('');b.querySelectorAll('.op button').forEach(q=>q.onclick=()=>{wake();click();put(1,o[q.dataset.i][0]);say(o[q.dataset.i][1])})}
const say=n=>{cnode=n;return reply(CH[n].m)};
async function reply(L){cbusy=true;drawChat();for(const m of L){await wait(700+R()*700);put(0,typeof m=='function'?m():m);tone(1320,0,.07,'sine',.15);tone(990,.07,.1,'sine',.15);drawChat()}cbusy=false;drawChat()}

let seq=[],lrun=false;const chain$=()=>ac&&chain();
addEventListener('keydown',e=>{if(stage=='plocha'&&e.key=='Escape')hideMenus()});

/* ========== SPREJ ========== */
const COL=['#d11a26','#0a0809','#ece7df','#c9ced6','#f2c230','#2563d8','#7b2cbf','#ff6a1f'];
const loadI=u=>new Promise((y,n)=>{const i=new Image();i.onload=()=>y(i);i.onerror=n;i.src=u});
/* opravdová zeď z Blenderu ve dvou verzích: cihly a tytéž cihly nabílo. Barva se násobí tou druhou, takže sedí ve spárách i ve světle lampy */
function paint(){const MD=[['sprej','Sprej','<path d="M9 9h8v13H9zM11 9V6h4v3M5 4h.1M3 7h.1M6 7h.1" />'],['fixa','Fixa','<path d="M5 20l2-6L17 4l4 4L11 18z"/>'],['znak','Dolar','<path d="M17 7H9a3 3 0 0 0 0 5.500h6a3 3 0 0 1 0 5.500H7M12 3v18"/>'],['kocka','Kočka','<path d="M5 20V5l4 4h6l4-4v15zM9.500 14h.1M14.500 14h.1"/>'],['tag','Tag','<path d="M3 16c4-12 6-10 5-3s3 3 5-2 3-3 2 1 2 3 6 1"/>']],ic=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
 win('paint',{t:'Sprej',i:'can',w:Math.min(620,innerWidth-40),h:Math.min(760,innerHeight-60),html:`<div class="gw"><canvas></canvas><div class="gt"><button id="pu">${ic('<path d="M9 7L4 12l5 5M4 12h11a5 5 0 0 1 0 10"/>')}<span>Zpět</span></button><button id="pc">${ic('<path d="M4 20h16M7 16l9-12 4 3-9 12z"/>')}<span>Umýt</span></button><div class="gz">${[10,22,42].map((z,i)=>`<button data-z="${z}" aria-label="Tryska ${i+1}"><i style="width:${7+i*7}px;height:${7+i*7}px"></i></button>`).join('')}</div><button id="pw">${ic('<path d="M4 5h16v12H4zM9 21h6"/>')}<span>Tapeta</span></button><button id="ps">${ic('<path d="M12 15V3M8 7l4-4 4 4M5 13v7h14v-7"/>')}<span>Poslat</span></button></div><div class="gm">${MD.map(m=>`<button data-m="${m[0]}">${ic(m[2])}<span>${m[1]}</span></button>`).join('')}</div><div class="gc">${COL.map((c,i)=>`<button data-c="${i}" aria-label="Barva ${i+1}"><img src="can${i}.webp" alt="" draggable="false"></button>`).join('')}</div><img class="hnd" alt="" hidden></div>`,
 init(b){const cv=b.querySelector('canvas'),W=Math.max(280,b.clientWidth),H=Math.max(240,b.clientHeight),K=Math.min(1.6,Math.max(1.2,devicePixelRatio||1)),c=cv.getContext('2d'),mk=()=>{const q=document.createElement('canvas');q.width=W*K;q.height=H*K;return q},L=mk(),p=L.getContext('2d'),T=mk(),tc=T.getContext('2d'),B0=mk(),B1=mk(),hd=b.querySelector('.hnd');cv.width=W*K;cv.height=H*K;p.scale(K,K);let ci=0,col=COL[0],m='sprej',sz=22,dn=null,un=[],ds=[],raf=0,ok=false;
  const show=()=>{if(!ok)return;const w=cv.width,h=cv.height;tc.globalCompositeOperation='source-over';tc.clearRect(0,0,w,h);tc.drawImage(L,0,0);tc.globalCompositeOperation='multiply';tc.drawImage(B1,0,0);tc.globalCompositeOperation='destination-in';tc.drawImage(L,0,0);c.drawImage(B0,0,0);c.drawImage(T,0,0)};
  Promise.all([loadI('wall0.webp'),loadI('wall1.webp')]).then(I=>{I.forEach((im,k)=>{const q=[B0,B1][k],s=Math.max(q.width/im.width,q.height/im.height);q.getContext('2d').drawImage(im,(q.width-im.width*s)/2,(q.height-im.height*s)*.4,im.width*s,im.height*s)});ok=true;show()}).catch(()=>{const q=B0.getContext('2d');q.fillStyle='#4a2a24';q.fillRect(0,0,B0.width,B0.height);const r=B1.getContext('2d');r.fillStyle='#fff';r.fillRect(0,0,B1.width,B1.height);ok=true;show()});
  const keep=()=>{const q=mk();q.getContext('2d').drawImage(L,0,0);un.push(q);if(un.length>8)un.shift()},wipe=q=>{p.save();p.setTransform(1,0,0,1,0,0);p.clearRect(0,0,L.width,L.height);if(q)p.drawImage(q,0,0);p.restore()},at=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H]};
  const sel=()=>{for(const[k,v]of[['m',m],['c',ci],['z',sz]])b.querySelectorAll(`[data-${k}]`).forEach(q=>q.setAttribute('aria-pressed',String(q.dataset[k]==v)));hd.src=`can${ci}.webp`},rattle=()=>{for(let i=0;i<4;i++){setTimeout(()=>noise(.025,.35,4200+R()*1500),i*70)}};sel();
  b.querySelectorAll('[data-m]').forEach(q=>q.onclick=()=>{click();m=q.dataset.m;sel()});b.querySelectorAll('[data-z]').forEach(q=>q.onclick=()=>{click();sz=+q.dataset.z;sel()});b.querySelectorAll('[data-c]').forEach(q=>q.onclick=()=>{wake();rattle();ci=+q.dataset.c;col=COL[ci];sel()});
  const puff=(x,y)=>{const s=sz,g=p.createRadialGradient(x,y,0,x,y,s*.62);g.addColorStop(0,col+'b0');g.addColorStop(.55,col+'55');g.addColorStop(1,col+'00');p.fillStyle=g;p.fillRect(x-s,y-s,s*2,s*2);p.fillStyle=col;for(let i=0;i<8;i++){const a=R()*6.3,d=s*(.3+R()*R()*1.3);p.globalAlpha=.6*R();p.beginPath();p.arc(x+Math.cos(a)*d,y+Math.sin(a)*d,.3+R()*.9,0,7);p.fill()}p.globalAlpha=1};
  const flow=()=>{raf=0;if(!WM.paint)return;ds=ds.filter(d=>drip(p,d));if(dn&&m=='sprej'){puff(dn[0],dn[1]);dn[2]++;if(dn[2]%26==0)ds.push({x:dn[0]+(R()-.5)*sz*.5,y:dn[1],w:1.3+sz*.06,n:20+R()*90,v:1+R(),col});if(dn[2]%6==0)noise(.12,.10,5200)}show();if(dn||ds.length)raf=requestAnimationFrame(flow)},go=()=>{if(!raf)raf=requestAnimationFrame(flow)};
  const haze=(x,y,r,n)=>{p.fillStyle=col;for(let i=0;i<n;i++){const a=R()*6.3,d=r*(.5+R()*.8);p.globalAlpha=.5*R();p.beginPath();p.arc(x+Math.cos(a)*d,y+Math.sin(a)*d,.3+R(),0,7);p.fill()}p.globalAlpha=1};
  const hand=e=>{const r=b.querySelector('.gw').getBoundingClientRect();hd.hidden=m=='fixa';hd.style.transform=`translate(${e.clientX-r.left-31}px,${e.clientY-r.top-11}px) rotate(-7deg)`};
  cv.onpointerdown=e=>{e.preventDefault();wake();cv.setPointerCapture(e.pointerId);keep();hand(e);const[x,y]=at(e);
   if(m=='znak'){ds.push(...spray(p,x,y,sz/24,(R()-.5)*.3,col,R));noise(.3,.4,5200);go()}
   else if(m=='kocka'){const k=sz/22*1.1;p.save();p.translate(x,y);p.rotate((R()-.5)*.2);p.scale(k,k);p.fillStyle=col;p.shadowColor=col;p.shadowBlur=7*k;p.fill(new Path2D('M-44 44C-54 10-52-22-46-62L-20-38Q0-45 20-38L46-62C52-22 54 10 44 44Q0 66-44 44ZM-26-8Q-17-20-8-8Q-17 4-26-8ZM8-8Q17-20 26-8Q17 4 8-8ZM-7 14H7L0 23ZM-40 20L-15 22L-15 25L-40 25ZM40 20L15 22L15 25L40 25Z'),'evenodd');p.restore();haze(x,y,60*k,90);for(let i=0;i<4;i++)ds.push({x:x+(R()-.5)*70*k,y:y+44*k,w:1.4+sz*.05,n:20+R()*90,v:1+R(),col});noise(.3,.4,5000);window.petMeow?.();go()}
   else if(m=='tag'){p.save();p.translate(x,y);p.rotate(-.1);p.fillStyle=col;p.textAlign='center';p.font=`${Math.min(sz*2.6,W*.23)}px "Permanent Marker",Impact,sans-serif`;p.fillText('$LAHOUN',0,0);p.restore();haze(x,y,sz*4,60);noise(.25,.3,3600);for(let i=0;i<4;i++)ds.push({x:x+(R()-.5)*sz*6,y,w:1.5+sz*.05,n:20+R()*70,v:1+R(),col});go()}
   else{dn=[x,y,0];if(m=='fixa'){p.fillStyle=col;p.beginPath();p.arc(x,y,sz/4,0,7);p.fill()}go()}};
  cv.onpointermove=e=>{if(e.pointerType=='mouse'||dn)hand(e);if(!dn)return;for(const q of e.getCoalescedEvents?.()||[e]){const[x,y]=at(q),n=Math.max(1,Math.hypot(x-dn[0],y-dn[1])/(sz*.22)|0);if(m=='fixa'){p.strokeStyle=col;p.lineCap='round';p.lineWidth=sz/2;p.beginPath();p.moveTo(dn[0],dn[1]);p.lineTo(x,y);p.stroke()}else for(let i=1;i<=n;i++)puff(dn[0]+(x-dn[0])*i/n,dn[1]+(y-dn[1])*i/n);dn[0]=x;dn[1]=y}go()};
  cv.onpointerup=cv.onpointercancel=e=>{dn=null;if(e.pointerType!='mouse')hd.hidden=true};cv.onpointerleave=()=>{if(!dn)hd.hidden=true};
  const out$=()=>{const q=mk(),x=q.getContext('2d');x.drawImage(cv,0,0);return q};
  $('pu').onclick=()=>{click();ds=[];const u=un.pop();if(u){wipe(u);show()}};$('pc').onclick=()=>{noise(.5,.3,900);keep();ds=[];wipe();show()};$('pw').onclick=()=>{click();P.art=out$().toDataURL('image/jpeg',.8);wp('vlastni');balloon('Hotovo. Visí na ploše.','')};
  $('ps').onclick=()=>{click();const q=out$(),x=q.getContext('2d');x.scale(K,K);x.font='900 24px "Saira Extra Condensed",Impact';x.textAlign='right';x.fillStyle='#fff';x.shadowColor='#000';x.shadowBlur=6;x.fillText('$LAHOUN',W-14,H-16);q.toBlob(async f=>{const F=new File([f],'slahoun_zed.jpg',{type:'image/jpeg'});try{if(navigator.canShare?.({files:[F]})){await navigator.share({files:[F]});return}}catch(e){if(e.name=='AbortError')return}const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=F.name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),9e3)},'image/jpeg',.9)}}})}

/* ========== RAZIE: hledání min, místo min fízlové ========== */
/* noční barák z Blenderu ve čtyřech verzích: zatažená okna, rozsvícená, s fízlem a zalepená. Každé políčko si z nich bere svůj výřez */
function raid(){const hh=Math.min(780,innerHeight-70);win('raid',{t:'Razie',i:'cop',w:Math.round((hh-56)*.565)+4,h:hh,html:`<div class="rzb"><div class="rs3"><img src="raz0.webp" alt="" class="rbg"><div class="rb"></div><i class="sl3"></i><i class="maj"></i><div class="rh3"><output id="rn">8</output><button id="rs" aria-label="Nová hra"><img src="ic_cop.webp" alt=""></button><output id="rt">0</output></div><button id="rf" aria-label="Zalepit okno" aria-pressed="false"><i></i></button><button class="ag3" id="rag" hidden>ZNOVU</button><p id="rp" role="status"></p><button id="egg1" hidden aria-label="Malá fotka" style="position:absolute;right:4%;bottom:1.5%;width:30px;height:23px;padding:0;border:2px solid #fff;background:url(parta_s.jpg) center/cover;box-shadow:0 1px 3px #0009;rotate:-7deg;cursor:pointer;z-index:5"></button></div></div>`,
 menu:()=>[['Hra',[['Nová hra',()=>$('rs').click()],['Zavřít',()=>shut('raid')]]]],
 init(b){const N=8,K=8;let g,on,fl,st,tm,flag=false,hold=0,held=false;const nb=i=>{const x=i%N,y=i/N|0,r=[];for(let a=-1;a<2;a++)for(let d=-1;d<2;d++)if((a||d)&&x+a>=0&&x+a<N&&y+d>=0&&y+d<N)r.push(i+a+d*N);return r};
  const box=b.querySelector('.rb'),sg=b.querySelector('.rs3'),C=['','#7db8ff','#6ff09a','#ff5a5f','#d59bff','#ff9a3d','#4be3e3','#fff','#ffd24a'];for(let k=1;k<4;k++)loadI(`raz${k}.webp`).catch(()=>{});
  const pos=i=>`${(.35+i%N)/7.7*100}% ${(3.8+(i/N|0))/14.4*100}%`;
  const draw=()=>{[...box.children].forEach((q,i)=>{const o=on.has(i),m=g?.has(i),end=st>1,k=(o&&m)||(end&&m&&st==2)?2:o?1:fl.has(i)?3:0,n=o&&!m?nb(i).filter(k=>g.has(k)).length:0,key=k+'_'+n;if(q.k==key)return;q.k=key;q.className='w'+k;q.innerHTML=k?`<i style="background-image:url(raz${k}.webp);background-position:${pos(i)}"></i>${n?`<b style="color:${C[n]}">${n}</b>`:''}`:''});$('rn').textContent=K-fl.size};
  const neu=()=>{g=null;on=new Set();fl=new Set();st=0;clearInterval(tm);$('rt').textContent=0;sg.className='rs3';$('rag').hidden=true;box.innerHTML=Array.from({length:N*N},(_,i)=>`<button aria-label="Okno ${i+1}"></button>`).join('');[...box.children].forEach((q,i)=>{q.onpointerdown=()=>{held=false;clearTimeout(hold);hold=setTimeout(()=>{held=true;navigator.vibrate?.(20);mark(i)},380)};q.onpointerup=q.onpointerleave=q.onpointercancel=()=>clearTimeout(hold);q.onclick=()=>{if(held){held=false;return}flag?mark(i):tap(i)};q.oncontextmenu=e=>{e.preventDefault();if(!held){clearTimeout(hold);mark(i)}}});draw()};
  const mark=i=>{if(st>1||on.has(i))return;noise(.09,.4,2600);fl.has(i)?fl.delete(i):fl.add(i);draw()};
  const tap=i=>{if(st>1||fl.has(i)||on.has(i))return;wake();if(!g){g=new Set();const no=new Set([i,...nb(i)]);while(g.size<K){const k=R()*N*N|0;if(!no.has(k))g.add(k)}st=1;const t=Date.now();tm=setInterval(()=>{if(!WM.raid)return clearInterval(tm);$('rt').textContent=Math.min(999,(Date.now()-t)/1000|0)},500)}
   if(g.has(i)){on.add(i);st=2;clearInterval(tm);draw();[...box.children].forEach((q,k)=>{if(g.has(k)&&k!=i)q.style.setProperty('--d',(Math.hypot(k%N-i%N,(k/N|0)-(i/N|0))*.09)+'s')});sg.classList.add('ko');navigator.vibrate?.([80,50,160]);for(let k=0;k<4;k++){tone(620,k*.4,.2,'square',.13,900);tone(900,k*.4+.2,.2,'square',.13,620)}setTimeout(()=>{if(st==2&&WM.raid)$('rag').hidden=false},900);return}
   let c=0;const Q=[i];while(Q.length){const k=Q.pop();if(on.has(k)||fl.has(k))continue;on.add(k);c++;box.children[k].style.setProperty('--d',(Math.hypot(k%N-i%N,(k/N|0)-(i/N|0))*.05)+'s');if(!nb(k).some(j=>g.has(j)))Q.push(...nb(k))}for(let k=0;k<Math.min(6,c);k++)setTimeout(()=>noise(.03,.45,2300+R()*900),k*55);
   if(on.size==N*N-K){st=3;clearInterval(tm);sg.classList.add('ok');[523,659,784,1047].forEach((f,k)=>tone(f,k*.11,.3,'triangle',.25));found(2);$('egg1').hidden=false;$('rag').hidden=false}draw()};let egg=0;$('egg1').onclick=()=>parta();
  $('rag').onclick=$('rs').onclick=()=>{click();neu();if(++egg>4)$('egg1').hidden=false};$('rf').onclick=()=>{click();flag=!flag;$('rf').setAttribute('aria-pressed',String(flag))};neu();b.closest('.win').peek=()=>[g,tap]}})}

/* ========== PŘÍKAZOVÝ ŘÁDEK ========== */
function cmd(){win('cmd',{t:'Příkazový řádek',i:'cmd',w:640,h:420,html:'<div class="cm"><pre></pre><form><label for="cx">C:\\&gt;</label><input id="cx" autocomplete="off" autocapitalize="off" spellcheck="false"></form></div>',init(b){const o=b.querySelector('pre'),i=$('cx'),p=t=>{o.textContent+=t+'\n';b.querySelector('.cm').scrollTop=1e6};let H=[],k=0;p('$lahoun OS\n');b.querySelector('.cm').onclick=()=>i.focus();i.focus({preventScroll:true});
  const K={pomoc:()=>'pomoc      tenhle seznam\ndir        co je na disku\ntype X     vypíše textový soubor\nhraj N     pustí písničku N\nstop       zastaví hudbu\nstopy      co už víš\nbarva      změní barvu\ncas        datum a čas\nvir        nedělej to\nbankomat   zpět na ulici\ncls        smaže obrazovku\nkonec      zavře okno',
   dir:()=>['Dokumenty','Koš'].map(d=>d+'\n'+FS[d]().map(f=>'   '+f[1]).join('\n')).join('\n'),type:a=>TXT[a]?(t=>typeof t=='function'?t():t)(TXT[a]):'Soubor nenalezen. Zkus: type cti_me.txt',
   hraj:a=>{const t=TR[a-1];if(!t)return'Zkus hraj 1 nebo hraj 2.';if(!has(t))return`Schránka ${a} je zamčená.`;songGo(t);return'Hraje '+t.n},stop:()=>{quiet();return'Ticho.'},stopy:()=>[0,1,2,3].map(j=>P.clues.includes(j)?CODE[j]:'?').join(' '),
   barva:()=>{const c=['#f1ece6','#ff5055','#6fe06f','#ffd35c','#7db4ff'],q=b.querySelector('.cm');q.c=((q.c||0)+1)%c.length;q.style.color=c[q.c];return'Hotovo.'},cas:()=>new Date().toLocaleString('cs-CZ'),vir:()=>{again();return'Říkal jsem, ať to neděláš.'},bankomat:()=>{show('bankomat');return''},cls:()=>{o.textContent='';return''},konec:()=>{shut('cmd');return''},$lahoun:()=>{app();return''}};
  b.querySelector('form').onsubmit=e=>{e.preventDefault();const v=i.value.trim();i.value='';p('C:\\>'+v);if(!v)return;H.push(v);k=H.length;const[c,...a]=v.split(/\s+/),f=K[c.toLowerCase().replace('help','pomoc').replace('exit','konec').replace('ls','dir').replace('čas','cas')];const r=f?f(a.join(' ')):/^\d{4}$/.test(v)?'Tohle patří na klávesnici bankomatu.':`Příkaz ${c} neznám.`;if(r&&WM.cmd)p(r+'\n')};
  i.onkeydown=e=>{if(e.key=='ArrowUp'||e.key=='ArrowDown'){e.preventDefault();k=Math.max(0,Math.min(H.length,k+(e.key=='ArrowUp'?-1:1)));i.value=H[k]||''}}}})}
async function again(){const[c,W,H]=fit($('grow')),me=run;let ds=[],n=0;const co=['#0a0809','#d11a26','#ece7df'];(function f(){if(run!=me||n>90&&!ds.length)return;n++;if(n<70&&n%7==0){ds.push(...spray(c,R()*W,R()*H*.8,Math.min(W,H)/100*(.25+R()*.3),(R()-.5)*.6,co[n%3],R));noise(.2,.35,5200)}ds=ds.filter(d=>drip(c,d,3));requestAnimationFrame(f)})();await wait(4200);if(run==me){const g=$('grow');g.style.transition='opacity .8s';g.style.opacity=0;await wait(850);g.width=g.width;g.style.transition='';g.style.opacity=1}}

/* ========== OD ZAČÁTKU (nastavení je v set.js) ========== */
function reset(){const v=P.vol;P={...DEF,open:[],clues:[],vol:v};save();gateOpen=false;setTheme();shutAll();clog=[];cnode=null;seq=[];papers();show('bankomat')}

/* ========== BANKOMAT ========== */
$('ks').innerHTML=[['left',14,'Zůstatek'],['left',28,'Výběr'],['left',42,'Kód'],['right',14,'Vstoupit'],['right',28,'Stvrzenka'],['right',42,'Kdo tam?']].map(([s,t,n],i)=>`<button class="k" data-i="${i}" aria-label="${n}" title="${n}" style="${s}:2.8em;top:${t}em"></button>`).join('');
const KP=['1','2','3','X','4','5','6','<','7','8','9','$','*','0','#','OK'];$('pad').innerHTML=KP.map(t=>`<button data-k="${esc(t)}" aria-label="${t=='X'?'Zrušit':t=='<'?'Smazat číslici':esc(t)}"><span>${esc(t)}</span></button>`).join('');
let amt,pin='',zoomed=false,fall=[];
function tell(t,ms=2400){window.scrMsg?.(t,ms);const a=$('am');a.innerHTML=`<span>${esc(t)}</span>`;a.hidden=false;clearTimeout(amt);if(ms)amt=setTimeout(()=>a.hidden=true,ms)}
function atmMenu(){window.S3?.home();$('am').hidden=true;$('rcp').hidden=true;pin='';if(zoomed)zoomPad(false)}
function zoomPad(on){window.pad3?.(on);zoomed=on;$('ro').hidden=!on;const b=document.querySelector('.box');pin='';show4();if(!on){b.style.transform='';return}const w=b.offsetWidth,h=b.offsetHeight,k=Math.max(1,Math.min(innerWidth*.9/(w*.40),innerHeight*.52/(w*.36),3)),cx=w*.27-w/2,cy=w*(.165+.72+.18)-h/2;b.style.transform=`translate(-50%,-50%) translate(${-cx*k}px,${-cy*k+innerHeight*.1}px) scale(${k})`}
const show4=()=>$('cd').textContent=[0,1,2,3].map(i=>pin[i]||'–').join(' ');
function dispense(n=5){if(window.dispense3&&stage=='bankomat'){dispense3(n);return}const b=window.chRect?.()||$('ch').getBoundingClientRect(),q=b.width*.16;noise(.5,.35,900);for(let i=0;i<n;i++)fall.push({t:TR[i%2],x:b.left+b.width/2+(R()-.5)*b.width*.4,y:b.top+b.height*.4,u:(R()-.5)*2,v:R(),a:(R()-.5)*.5,w:(R()-.5)*.08,f:0,q,d:i*7})}
function bills(){if(!fall.length)return;for(const p of fall){if(p.d-->0)continue;p.v+=.16;p.x+=p.u;p.y+=p.v;p.a+=p.w;p.f+=.12;bill(rc,p,p.q)}fall=fall.filter(p=>p.y<rH+80)}
function key(t){wake();if(t=='X'){if(zoomed)zoomPad(false);tone(300,0,.15,'square',.12);return}if(t=='$'){dispense(3);return}if(!zoomed)zoomPad(true);tone(1050,0,.07,'square',.1);
 if(/\d/.test(t)&&pin.length<4)pin+=t;if(t=='<')pin=pin.slice(0,-1);show4();if(t=='OK'){if(pin.length<4){$('cd').textContent='4 čísla';return}pin==CODE&&P.owned?jackpot():(err(),$('cd').textContent='Špatně',setTimeout(()=>{pin='';show4()},900))}}
$('pad').querySelectorAll('button').forEach(b=>b.onclick=()=>key(b.dataset.k));
addEventListener('keydown',e=>{if(stage!='bankomat'||!zoomed)return;const k=/^\d$/.test(e.key)?e.key:{Backspace:'<',Escape:'X'}[e.key]||(e.key=='Enter'&&e.target.tagName!='BUTTON'?'OK':'');if(k){e.preventDefault();key(k)}});
async function jackpot(){$('cd').textContent='$ $ $ $';if(!P.gold)P.gold=1+(R()*999998|0);save();[523,659,784,1047,1319].forEach((f,i)=>tone(f,i*.12,.5,'triangle',.25));zoomPad(false);const me=run;for(let i=0;i<5;i++){dispense(9);await wait(330);if(run!=me)return}await wait(900);if(run==me)gold()}
const ATMB=[()=>tell('Zůstatek\n$ $ $'),()=>{tell('Vydávám hotovost.\nNebo to tak vypadá.');dispense(8)},()=>zoomPad(true),()=>enter(),()=>{noise(.6,.3,1800);const d=new Date();$('rcp').textContent=`$LAHOUN\n${d.toLocaleDateString('cs-CZ')} ${d.getHours()}:${String(d.getMinutes()).padStart(2,'0')}\n------------------\nZůstatek   $ $ $\nSchránky   ${TR.filter(has).length} z ${TR.length+SEALED}\nStopy      ${P.clues.length} ze 4\nKód        ${P.gold?'přijat':'chybí'}\n------------------\n${P.gold?'Držitel č. '+String(P.gold).padStart(6,'0'):'Někdo se dívá.'}`;$('rcp').hidden=false},()=>tell('Kamera vypnutá.\nA přesto tě vidím.')];
$('ks').querySelectorAll('button').forEach(b=>b.onclick=()=>{wake();tone(760,0,.08,'square',.1);ATMB[b.dataset.i]()});
$('rcp').onclick=()=>{click();$('rcp').hidden=true};$('rx').onclick=()=>{click();zoomPad(false)};$('cs').onclick=()=>{wake();noise(.12,.5,700);tell('Kartu si nech.\nTady platí něco jiného.')};$('ch').onclick=()=>{wake();dispense(4)};
$('en').onclick=()=>enter();
addEventListener('pointermove',e=>{if(stage!='bankomat'||calm||e.pointerType!='mouse'||zoomed)return;const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;document.querySelector('.box').style.translate=`${-x*12}px ${-y*8}px`;$('wall').style.translate=`${x*10}px ${y*7}px`});

/* ========== START ========== */
function size(){wall();[rc,rW,rH]=fit($('rain'));papers();if(stage=='hra'&&!$('play').hidden){const p=layout();if(p)reset$();else draw()}if(zoomed)zoomPad(true);for(const w of Object.values(WM)){if(small()&&!w.o.fix)w.max=true;else{const b=w.el;b.style.left=Math.max(0,Math.min(innerWidth-120,parseFloat(b.style.left)))+'px';b.style.top=Math.max(0,Math.min(innerHeight-90,parseFloat(b.style.top)))+'px'}}task()}
let tm,lw=innerWidth,lh=innerHeight;addEventListener('resize',()=>{if(innerWidth==lw&&Math.abs(innerHeight-lh)<120)return;lw=innerWidth;lh=innerHeight;clearTimeout(tm);tm=setTimeout(size,150)});
const own=()=>{P.owned=true;if(stage!='plocha')show('plocha')};
const jump={bankomat:()=>show('bankomat'),plocha:()=>show('plocha'),hra:()=>crash(),hra2:()=>{show('hra');begin(1)},hra3:()=>{show('hra');begin(2)},lekacka:boo,aplikace:()=>{own();app()}};
setTheme();deco();size();rain();document.fonts?.load?.('20px "Permanent Marker"');atmMenu();
const route=()=>{const h=location.hash.slice(1);if(jump[h])jump[h]()};addEventListener('hashchange',route);
window.claude?.hot?.snapshot?.(()=>({s:stage=='lekacka'?'plocha':stage}));
const boot=d=>{const h=location.hash.slice(1);if(jump[h])jump[h]();else if(d?.s&&jump[d.s])jump[d.s]()};
window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data);
