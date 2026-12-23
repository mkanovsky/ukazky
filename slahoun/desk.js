/* plocha jako na opravdovém počítači: ikony se dají chytit, označit, přesunout i zahodit do koše */
(function(){
const I=$('icons'),O=$('os');let sel=new Set();
const items=()=>[...I.querySelectorAll('.di')],cell=()=>small()?[Math.floor((I.clientWidth||innerWidth)/4),88]:[104,96];
const room=()=>[I.clientWidth||innerWidth-16,I.clientHeight||innerHeight-52];
const mark=()=>items().forEach(b=>b.classList.toggle('sel',sel.has(b.dataset.n)));
function put(b,x,y){const[w,h]=room();x=Math.max(0,Math.min(w-b.offsetWidth,x));y=Math.max(0,Math.min(h-b.offsetHeight,y));b.style.left=x+'px';b.style.top=y+'px';return[x/w,y/h]}
window.iconsPlace=()=>{I.classList.add('free');const[w,h]=room(),[cw,ch]=cell(),per=small()?Math.max(3,Math.floor(h*.5/ch)):Math.max(3,Math.floor(h/ch));let k=0;
 for(const b of items()){const n=b.dataset.n;b.hidden=!!P.bin$?.includes(n);const p=P.ic?.[n];if(p)put(b,p[0]*w,p[1]*h);else if(!b.hidden){put(b,Math.floor(k/per)*cw,k%per*ch)}k++}mark()};
window.iconsReset=()=>{const b0=items().map(b=>[b,b.offsetLeft,b.offsetTop]);P.ic=null;save();iconsPlace();if(!calm)for(const[b,x,y]of b0)b.animate([{transform:`translate(${x-b.offsetLeft}px,${y-b.offsetTop}px)`},{transform:'none'}],{duration:320,easing:'cubic-bezier(.2,.9,.3,1)'})};
window.iconsBack=()=>{P.bin$=[];save();iconsPlace();tone(523,0,.12,'triangle',.15);tone(784,.09,.2,'triangle',.15)};
let D=null;
I.addEventListener('pointerdown',e=>{if(e.button)return;const b=e.target.closest('.di');
 if(b){const n=b.dataset.n;delete b.dataset.mv;if(!sel.has(n))sel=new Set([n]);mark();const g=items().filter(q=>sel.has(q.dataset.n)&&!q.hidden);D={id:e.pointerId,b,x:e.clientX,y:e.clientY,g:g.map(q=>[q,q.offsetLeft,q.offsetTop]),on:false}}
 else{sel.clear();mark();const r=I.getBoundingClientRect(),band=document.createElement('div');band.id='band';I.append(band);D={id:e.pointerId,band,r,x:e.clientX,y:e.clientY};
  if(e.pointerType!='mouse'&&P.owned)D.hold=setTimeout(()=>{if(D&&!D.on){end();navigator.vibrate?.(15);hideMenus();deskMenu(e.clientX,e.clientY)}},520)}});
addEventListener('pointermove',e=>{if(!D||e.pointerId!=D.id)return;const dx=e.clientX-D.x,dy=e.clientY-D.y;if(!D.on&&Math.hypot(dx,dy)<7)return;if(!D.on){D.on=true;clearTimeout(D.hold);if(D.b){D.b.dataset.mv=1;D.g.forEach(([q])=>q.classList.add('drg'))}}
 if(D.b){for(const[q,x,y]of D.g)put(q,x+dx,y+dy);D.hot=bin(e);items().forEach(q=>q.classList.toggle('hot',q==D.hot))}
 else{const l=Math.min(e.clientX,D.x),t=Math.min(e.clientY,D.y),w=Math.abs(dx),h=Math.abs(dy);D.band.style.cssText=`left:${l-D.r.left}px;top:${t-D.r.top}px;width:${w}px;height:${h}px`;
  sel=new Set(items().filter(q=>{const r=q.getBoundingClientRect();return!q.hidden&&r.left<l+w&&r.right>l&&r.top<t+h&&r.bottom>t}).map(q=>q.dataset.n));mark()}});
function bin(e){const k=items().find(q=>q.dataset.n=='Koš');if(!k||D.g.some(([q])=>q==k))return null;const r=k.getBoundingClientRect();return e.clientX>r.left&&e.clientX<r.right&&e.clientY>r.top&&e.clientY<r.bottom?k:null}
function end(){if(!D)return;clearTimeout(D.hold);D.band?.remove();const d=D;D=null;if(!d.b||!d.on)return;const[w,h]=room();
 d.g.forEach(([q])=>q.classList.remove('drg'));d.hot?.classList.remove('hot');
 if(d.hot){const go=d.g.filter(([q])=>q.dataset.n!='$lahoun');noise(.18,.3,2400);noise(.25,.25,900);if(go.length<d.g.length)balloon('$lahoun se zahodit nedá.');
  P.bin$=[...(P.bin$||[]),...go.map(([q])=>q.dataset.n)];for(const[q,x,y]of d.g){if(!calm&&q.dataset.n!='$lahoun'){const c=q.cloneNode(true);c.removeAttribute('id');I.append(c);c.dataset.n='';c.animate([{},{transform:'scale(.1) rotate(60deg)',opacity:0}],{duration:260}).onfinish=()=>c.remove()}put(q,x,y)}save();sel.clear();iconsPlace()}
 else{P.ic=P.ic||{};for(const q of items())if(!q.hidden)P.ic[q.dataset.n]=[q.offsetLeft/w,q.offsetTop/h];save();tone(420,0,.04,'square',.05)}
 setTimeout(()=>delete d.b.dataset.mv,60)}
addEventListener('pointerup',e=>{if(D&&e.pointerId==D.id)end()});addEventListener('pointercancel',e=>{if(D&&e.pointerId==D.id)end()});
addEventListener('resize',()=>iconsPlace());
new MutationObserver(()=>{if(O.classList.contains('on'))iconsPlace()}).observe(O,{attributes:true,attributeFilter:['class']});
iconsPlace();
})();
