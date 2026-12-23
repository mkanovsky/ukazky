/* ================= $LAHOUN RUN – výběr postavy, běh městem, banka, trezor ================= */
(function(){
if(!window.THREE)return;
const T3=THREE,R=Math.random,cl=(x,a,b)=>Math.max(a,Math.min(b,x)),lerp=(a,b,k)=>a+(b-a)*k;
const CH=[{n:'NEEDU',c:'#d9893c',s:0},{n:'POPOUT',c:'#3d6bff',s:2},{n:'PKMELO',c:'#f2d27a',s:1}];
const BANK=900,LX=[-2.3,0,2.3],FR=14,RF=12;
const $$=i=>document.getElementById(i);
const clk=()=>{try{click()}catch{}};

/* ---------- DOM ---------- */
const css=document.createElement('style');css.textContent=`
#run{position:fixed;inset:0;z-index:90;background:#050304;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:"Saira Extra Condensed",Impact,sans-serif;color:#fff}
#run[hidden]{display:none}
#run canvas.rc{position:absolute;inset:0;width:100%;height:100%;display:block}
#run .tb{position:absolute;left:0;right:0;top:0;height:26px;display:flex;align-items:center;gap:6px;padding:0 4px 0 8px;background:linear-gradient(#0a5fd8,#0848b8 40%,#0a3d9e);font:700 13px Tahoma,Verdana,sans-serif;text-shadow:1px 1px #0006;z-index:6}
#run .tb span{flex:1}#run .tb button{width:21px;height:21px;border:1px solid #fff;border-radius:3px;background:linear-gradient(#e2775c,#c33e1b);color:#fff;font:700 13px Tahoma;padding:0;cursor:pointer}
#run .hud{position:absolute;left:0;right:0;top:26px;padding:10px 12px;display:flex;justify-content:space-between;align-items:flex-start;pointer-events:none;z-index:3;opacity:0;transition:opacity .4s}
#run.live .hud{opacity:1}
#run .lv{display:flex;gap:4px}#run .lv i{width:22px;height:22px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff6c8,#ffd24a 35%,#c8860c 80%);box-shadow:0 0 10px #ffb30088;display:grid;place-items:center;font:900 15px "Saira Extra Condensed";color:#7a4a00;font-style:normal}
#run .pw{display:flex;gap:6px;margin-top:8px}#run .pb{position:relative;width:38px;height:38px;border-radius:8px;background:#000a;border:1px solid #fff4;display:grid;place-items:center;overflow:hidden}#run .pb img{width:30px;height:30px}#run .pb i{position:absolute;left:0;bottom:0;height:4px;background:#7cf0ff}
#run .lv i.x{filter:grayscale(1) brightness(.35);box-shadow:none}
#run .sc{text-align:right;line-height:.9}#run .sc b{display:block;font-size:34px;letter-spacing:1px;text-shadow:0 2px 0 #000,0 0 18px #ff2a2a88}#run .sc small{font-size:18px;color:#ffd24a;text-shadow:0 2px 0 #000}
#run .mul{display:inline-block;margin-left:6px;padding:0 6px;border-radius:4px;background:#d11a26;font-size:16px;vertical-align:middle}#run .mul[hidden]{display:none}
#run .pr{position:absolute;left:50%;top:44px;translate:-50% 0;width:min(32vw,300px);height:6px;border-radius:5px;background:#0009;border:1px solid #fff3;z-index:3;opacity:0;transition:opacity .4s}
#run.live .pr{opacity:1}#run .pr i{position:absolute;left:0;top:0;bottom:0;border-radius:5px;background:linear-gradient(90deg,#d11a26,#ffd24a);width:0}
#run .pr b{position:absolute;right:-24px;top:-9px;width:22px;height:22px;background:#ffd24a;color:#5a2b00;border-radius:3px;display:grid;place-items:center;font-size:15px;box-shadow:0 0 12px #ffd24a}
#run .pr em{position:absolute;top:-6px;width:14px;height:14px;margin-left:-7px;border-radius:50%;border:2px solid #fff;box-sizing:border-box;left:0}
#run .sel{position:absolute;inset:26px 0 0;display:grid;grid-template-rows:auto 1fr auto;align-items:center;justify-items:center;z-index:4;background:radial-gradient(ellipse at 50% 70%,#3a0408cc,#050304f2 70%);padding:14px 10px calc(18px + env(safe-area-inset-bottom));transition:opacity .45s,transform .45s}
#run .sel.out{opacity:0;transform:scale(1.08);pointer-events:none}
#run .sel h1{margin:4px 0 0;font-size:clamp(34px,9vw,70px);letter-spacing:2px;line-height:1;text-shadow:0 0 22px #ff2a2a,0 3px 0 #000;color:#ff4a4a}
#run .cards{display:flex;gap:clamp(6px,2vw,22px);justify-content:center;align-items:flex-end;width:100%;height:100%;max-height:560px;padding-top:8px}
#run .cd{position:relative;flex:1;max-width:220px;height:100%;border:0;padding:0;background:none;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;color:#fff;font:inherit;outline:0}
#run .cd::before{content:"";position:absolute;left:4%;right:4%;bottom:34px;height:62%;border-radius:14px;background:linear-gradient(#ffffff10,#ffffff04);border:2px solid #ffffff22;transition:.25s}
#run .cd.on::before{background:linear-gradient(var(--c),#0000);border-color:var(--c);box-shadow:0 0 30px var(--c),inset 0 0 40px #0006}
#run .cd img{position:relative;height:88%;max-width:115%;object-fit:contain;object-position:bottom;filter:brightness(.55) saturate(.6) drop-shadow(0 8px 10px #000);transition:.25s;transform-origin:50% 100%}
#run .cd.on img{filter:brightness(1.05) drop-shadow(0 0 18px var(--c));transform:scale(1.06);animation:bob .9s ease-in-out infinite alternate}
@keyframes bob{to{transform:scale(1.06) translateY(-6px)}}
#run .cd span{position:relative;margin-top:6px;font-size:clamp(20px,5.6vw,38px);letter-spacing:1px;text-shadow:0 2px 0 #000;transition:.25s;color:#bbb}
#run .cd.on span{color:#fff;text-shadow:0 0 14px var(--c),0 2px 0 #000}
#run .go2{white-space:nowrap;margin-top:10px;min-width:220px;padding:10px 34px 6px;border:0;border-radius:8px;background:linear-gradient(#ff3b3f,#a3060f);color:#fff;font:900 clamp(26px,6vw,40px) "Saira Extra Condensed",Impact;letter-spacing:3px;box-shadow:0 6px 0 #4a0206,0 0 30px #ff1e2a88;cursor:pointer;transition:transform .1s,opacity .3s}
#run .go2:active{transform:translateY(4px);box-shadow:0 2px 0 #4a0206}#run .go2:disabled{opacity:.35}
#run .ovr{position:absolute;inset:0;display:grid;place-items:center;align-content:center;gap:6px;z-index:5;background:#000a;text-align:center;opacity:0;pointer-events:none;transition:opacity .35s}
#run .ovr.on{opacity:1;pointer-events:auto}
#run .ovr h2{margin:0;font-size:clamp(54px,15vw,120px);line-height:.9;color:#ff2a2a;text-shadow:0 0 30px #f00,0 4px 0 #000;letter-spacing:4px}
#run .ovr p{margin:0;font-size:26px}#run .ovr p b{color:#ffd24a}#run .ovr .rem{font-size:20px;color:#ccc;margin-bottom:8px}
#run .fl{position:absolute;inset:0;pointer-events:none;z-index:4;opacity:0}
#run .cop{position:absolute;left:0;right:0;bottom:0;height:40%;pointer-events:none;z-index:2;opacity:0;transition:opacity .5s;background:radial-gradient(ellipse at 25% 110%,#ff1020aa,#0000 55%),radial-gradient(ellipse at 75% 110%,#1040ffaa,#0000 55%)}
#run .cop.on{opacity:1;animation:cop .5s steps(1) infinite}@keyframes cop{50%{filter:hue-rotate(180deg)}}
#run .hint{position:absolute;left:50%;bottom:18%;translate:-50% 0;display:flex;gap:28px;z-index:3;pointer-events:none;opacity:0;transition:opacity .5s}
#run .hint.on{opacity:.85}
#run .hint i{width:46px;height:46px;border-radius:50%;border:2px solid #fff8;display:grid;place-items:center;font:900 26px Arial;color:#fff;font-style:normal;animation:hp 1.2s ease-in-out infinite}
#run .hint i:nth-child(2){animation-delay:.15s}#run .hint i:nth-child(3){animation-delay:.3s}#run .hint i:nth-child(4){animation-delay:.45s}
@media(max-width:500px){#run .hint{bottom:auto;top:46%;gap:18px}#run .hint i{width:38px;height:38px;font-size:22px}}
@keyframes hp{50%{transform:scale(1.15);background:#fff2}}
#run .gm{position:absolute;left:0;top:0;z-index:3;pointer-events:none;display:none;flex-direction:column;align-items:center;transform:translate(-50%,-100%);will-change:transform}
#run .gm b{padding:3px 10px 0;border-radius:5px;background:linear-gradient(#ffe07a,#e0a010);color:#3a1d00;font-size:20px;letter-spacing:2px;box-shadow:0 0 18px #ffc040,0 2px 0 #7a4a00}
#run .gm span{margin-top:2px;font-size:19px;color:#ffe9a8;text-shadow:0 0 10px #ffb000,0 2px 0 #000}
#run .gm i{width:0;height:0;border:9px solid transparent;border-top:12px solid #ffd24a;margin-top:2px;filter:drop-shadow(0 0 6px #ffb000);animation:gmb .8s ease-in-out infinite alternate}@keyframes gmb{to{transform:translateY(6px)}}
#run .ti{position:absolute;left:50%;top:22%;translate:-50% 0;z-index:4;text-align:center;pointer-events:none;opacity:0;display:flex;flex-direction:column;align-items:center;line-height:.95}
#run .ti small{font-size:clamp(22px,5vw,34px);letter-spacing:8px;color:#ffd24a;text-shadow:0 0 14px #ffb000}
#run .ti b{font-size:clamp(34px,9.6vw,92px);max-width:96vw;line-height:.92;letter-spacing:2px;color:#fff;text-shadow:0 0 30px #ffb000,0 4px 0 #000}
#run .ti em{font-style:normal;font-size:clamp(26px,6vw,46px);color:#ffe9a8;text-shadow:0 3px 0 #000}
#run::before,#run::after{content:"";position:absolute;left:0;right:0;height:0;background:#000;z-index:5;transition:height .45s cubic-bezier(.3,.9,.3,1);pointer-events:none}
#run::before{top:26px}#run::after{bottom:0}#run.film::before,#run.film::after{height:11%}#run.film .hud,#run.film .pr,#run.film .gm,#run.film .hint{opacity:0!important}
#run .ti em:empty{display:none}
#run .ti.lo{top:auto;bottom:13.5%;width:100%}#run .ti.lo::before{content:'';position:absolute;inset:-60px 0 -120px;z-index:-1;background:linear-gradient(#0000,#000c 45%,#000e)}#run .ti.lo b{font-size:clamp(28px,7.4vw,50px)}#run .ti.lo em{white-space:nowrap;font-size:clamp(18px,4.4vw,26px);margin-top:6px}#run .ti.lo small{font-size:18px}
#run .pops .slab{position:relative;display:inline-block;padding:4px 20px 0;font:italic 900 clamp(26px,7.4vw,54px)/1.05 "Saira Extra Condensed",Impact,sans-serif;letter-spacing:.5px;color:#0a0506;text-shadow:none;background:var(--k);clip-path:polygon(0 12%,7% 0,38% 7%,71% 0,100% 9%,97% 52%,100% 90%,64% 100%,29% 92%,3% 100%)}
#run .pops .slab.bg{font-size:clamp(40px,11.5vw,92px);animation:jit .09s steps(2) infinite}
#run .pops .slab::before,#run .pops .slab::after{content:attr(data-t);position:absolute;left:20px;top:4px;white-space:nowrap;mix-blend-mode:multiply;opacity:.55;color:#ff0030;transform:translate(-3px,2px)}#run .pops .slab::after{color:#0050ff;transform:translate(3px,-1px)}
@keyframes jit{50%{translate:2px -2px}}
#run .cb{--w:1;position:absolute;left:10px;top:33%;z-index:4;pointer-events:none;opacity:0;transform:rotate(-4deg);transform-origin:0 50%;transition:opacity .15s;font:italic 900 20px/1 "Saira Extra Condensed",Impact,sans-serif}#run.live .cb.on{opacity:1}
#run .cb b{display:block;font-size:clamp(58px,17vw,96px);line-height:.82;color:#fff;-webkit-text-stroke:2px #0a0506;text-shadow:4px 4px 0 #d11a26,-2px 0 0 #1a50ff}#run .cb span{display:inline-block;margin-top:5px;padding:2px 8px 0;background:#d11a26;color:#fff;letter-spacing:1px}
#run .cb i{display:block;width:104px;height:7px;margin-top:4px;background:linear-gradient(90deg,#fff calc(var(--w)*100%),#0008 0)}
#run .cb[data-l="4"] b{text-shadow:4px 4px 0 #ff7a00,-2px 0 0 #d11a26}#run .cb[data-l="5"] b{color:#ffd24a;text-shadow:4px 4px 0 #d11a26,0 0 30px #ffb000}#run .cb[data-l="5"] span{background:#ffd24a;color:#1a0c00}
#run .al{position:absolute;inset:0;z-index:3;pointer-events:none;opacity:0}#run .al.on{opacity:1}
#run .al>i{position:absolute;top:0;bottom:0;background:linear-gradient(#ff102000,#ff102055 45%,#ff1020aa);clip-path:polygon(44% 24%,56% 24%,100% 100%,0 100%);animation:alb .22s steps(2) infinite}@keyframes alb{50%{opacity:.35}}
#run .al>div{position:absolute;top:25%;transform:translateX(-50%) skewX(-8deg);text-align:center;font:italic 900 24px/1 "Saira Extra Condensed",Impact,sans-serif;animation:jit .08s steps(2) infinite}
#run .al b{display:block;padding:4px 12px 0;font-size:clamp(34px,9.6vw,64px);background:#ff1626;color:#fff;clip-path:polygon(0 8%,100% 0,97% 94%,4% 100%)}#run .al span{display:inline-block;padding:2px 9px 0;background:#0a0506;color:#ffd24a}
#run .al.me::after{content:"";position:absolute;inset:0;box-shadow:inset 0 0 90px 24px #ff0a1acc;animation:alb .16s steps(2) infinite}#run .al.me b{font-size:clamp(50px,15vw,100px);background:#fff;color:#e0001a}
#run.mad::after{height:0}#run.mad canvas.rc{filter:saturate(1.45) contrast(1.12)}#run.mad .fire{opacity:1}#run .fire{position:absolute;inset:26px 0 0;z-index:2;pointer-events:none;opacity:0;transition:opacity .3s;background:radial-gradient(ellipse at 50% 45%,#0000 52%,#ff7a0066 78%,#ffd24acc 108%);animation:alb .3s steps(3) infinite}
#run #rp3{position:absolute;inset:0;touch-action:none;cursor:pointer;overflow:hidden}#run #rp3 .r3{width:100%!important;height:100%!important;pointer-events:none}#run .sel.p3{background:#030203}#run #rp3::after{content:'';position:absolute;left:0;right:0;bottom:0;height:24%;background:linear-gradient(#03020300,#030203e6 85%);pointer-events:none}#run .sel.p3 h1,#run .sel.p3 .go2{position:relative;z-index:4}#run .sel.p3 h1{pointer-events:none;font-size:clamp(46px,14vw,92px)}#run .sel.p3 .cards{opacity:0;pointer-events:none}#run .sel.p3 .cards:focus-within{opacity:0}#run .cards{position:relative}#run .r3{position:absolute;left:0;top:0;pointer-events:none;z-index:1}#run .cd span{z-index:2}
#run .pops{position:absolute;left:0;right:0;top:44%;z-index:4;pointer-events:none;display:grid;justify-items:center}
#run .pops b{grid-area:1/1;font-size:clamp(28px,8vw,56px);letter-spacing:1px;white-space:nowrap;text-shadow:0 3px 0 #000,0 0 18px currentColor}
#run .dn{position:absolute;left:50%;bottom:17%;translate:-50% 0;z-index:4;pointer-events:none;opacity:0;transition:opacity .15s}
#run .dn.on{opacity:1}#run .dn i{display:block;width:74px;height:34px;margin-bottom:-8px;background:#ffd24a;clip-path:polygon(0 0,50% 58%,100% 0,100% 42%,50% 100%,0 42%);animation:dnb .45s infinite;filter:drop-shadow(0 0 10px #ffb000)}#run .dn i:nth-child(2){animation-delay:.09s}#run .dn i:nth-child(3){animation-delay:.18s}@keyframes dnb{0%,100%{opacity:.25;translate:0 -4px}45%{opacity:1;translate:0 5px}}
#run .win{position:absolute;inset:26px 0 0;z-index:7;display:grid;align-content:center;justify-items:center;gap:8px;padding:16px;text-align:center;background:repeating-conic-gradient(from 0deg at 50% 40%,#ffc84014 0 7deg,#0000 7deg 15deg),radial-gradient(ellipse at 50% 38%,#8a5c0af7,#1a0d02fc 68%);opacity:0;pointer-events:none;transition:opacity .5s}
#run .win.on{opacity:1;pointer-events:auto}
#run .win small{font-size:22px;letter-spacing:8px;color:#ffe9a8}#run .win h2{margin:0;white-space:nowrap;font-size:clamp(40px,12.5vw,120px);line-height:.9;color:#ffd24a;text-shadow:0 0 34px #ffb000,0 4px 0 #3a1d00}
#run .ws{position:relative;width:min(100%,720px);height:min(36vh,400px);margin:-6px 0}#run .st3{display:flex;gap:10px;margin:-14px 0 2px;z-index:2}#run .st3 i{width:48px;height:48px;border-radius:50%;display:grid;place-items:center;font:900 30px "Saira Extra Condensed",Impact;font-style:normal;color:#0006;background:#0007;border:3px solid #ffffff22}
#run .st3 i.y{color:#7a4a00;background:radial-gradient(circle at 35% 30%,#fff6c8,#ffd24a 40%,#b8780a);border-color:#ffe9a8;box-shadow:0 0 26px #ffb000}
#run .win dl{display:grid;grid-template-columns:auto auto;gap:2px 22px;margin:4px 0 10px;font-size:clamp(20px,5.4vw,28px)}#run .win dt{text-align:right;color:#e8d6a8;margin:0}#run .win dd{margin:0;text-align:left;font-weight:900}
#run .win dd em{font-style:normal;font-size:.7em;margin-left:8px;padding:1px 7px;border-radius:4px;background:#d11a26}
@media(orientation:landscape){#run .win{grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);column-gap:2vw;gap:4px 2vw}#run .win>*{grid-column:2}#run .win .ws{grid-column:1;grid-row:1/8;width:100%;height:min(76vh,680px);align-self:center}#run .win h2{font-size:min(6.4vw,16vh)}#run .win .st3{margin:6px 0}#run .win small{font-size:min(22px,5vh)}#run .win dl{font-size:min(28px,5vh);margin:2px 0 6px}#run .win .go2{margin-top:2px;font-size:min(36px,8vh)}#run .win .ag{padding:4px 20px}}
@media(orientation:landscape) and (max-height:430px){#run .st3 i{width:32px;height:32px;font-size:20px}}
#run .wb{display:grid;gap:10px;justify-items:center}#run .ag{border:0;background:none;color:#ffe9a8;font:700 22px "Saira Extra Condensed",Impact;letter-spacing:1px;padding:10px 20px;text-decoration:underline;cursor:pointer}
#run .zn{position:absolute;left:0;right:0;top:24%;z-index:4;text-align:center;pointer-events:none;opacity:0;display:flex;flex-direction:column;align-items:center}
#run .zn small{font-size:clamp(16px,4vw,24px);letter-spacing:6px;color:#fff;opacity:.8;text-shadow:0 2px 0 #000}
#run .zn b{font-size:clamp(36px,10vw,104px);max-width:96vw;line-height:.95;letter-spacing:2px;color:var(--zc,#fff);text-shadow:0 0 28px var(--zc,#fff),0 4px 0 #000}
#run .cf{position:absolute;left:0;top:0;width:22px;height:22px;margin:-11px 0 0 -11px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff6c8,#ffd24a 40%,#b8780a);box-shadow:0 0 10px #ffc040;z-index:4;pointer-events:none}
#run.glx canvas.rc{animation:glx .42s steps(5)}@keyframes glx{0%{filter:hue-rotate(160deg) contrast(2.2) saturate(3);transform:translateX(-4%) skewX(9deg) scale(1.1)}30%{filter:invert(1);transform:translateX(5%) scale(1.14,.96)}60%{filter:hue-rotate(-90deg) saturate(4);transform:skewX(-7deg) scale(1.08)}100%{filter:none;transform:none}}
#rcur{position:absolute;left:0;top:0;width:clamp(44px,12vw,70px);aspect-ratio:26/38;margin:-2px 0 0 -4px;pointer-events:none;z-index:2;transform-origin:8% 4%}#rcur[hidden]{display:none}#rcur svg{display:block;transition:transform .09s;transform-origin:8% 4%}#rcur.dn svg{transform:scale(.84) rotate(-7deg)}#run .big{position:absolute;left:50%;top:40%;translate:-50% -50%;font-size:clamp(60px,18vw,150px);z-index:4;pointer-events:none;text-shadow:0 0 30px #ff2a2a,0 5px 0 #000;opacity:0}
`;document.head.append(css);
const sec=document.createElement('section');sec.id='run';sec.hidden=true;sec.setAttribute('aria-label','Útěk do banky');
sec.innerHTML=`<div class="tb"><span>$lahoun_run.exe</span><button aria-label="Zavřít" id="rnx">✕</button></div>
<div class="hud"><div><div class="lv" id="rlv"></div><div class="pw" id="rpw"></div></div><div class="sc"><b id="rsc">0</b><small>$ <span id="rco">0</span><span class="mul" id="rmu" hidden>×2</span></small></div></div>
<div class="pr" aria-hidden="true"><i id="rpi"></i><em id="rpe"></em><b>$</b></div>
<div class="cop" id="rcop"></div><div class="hint" id="rhi"><i>‹</i><i>⌃</i><i>⌄</i><i>›</i></div><div class="big" id="rbig"></div>
<div class="sel" id="rsel"><h1>VYBER SI</h1><div class="cards" id="rcards"></div><button class="go2" id="rgo" disabled>JEDEM</button></div>
<div class="ovr" id="rov"><h2>ZATČEN</h2><p><span id="rod">0</span> m · <b>$ <span id="roc">0</span></b></p><p class="rem">do banky chybělo <b id="rrm">0</b> m</p><button class="go2" id="rre">ZNOVU</button></div>
<div class="gm" id="rgm"><b>BANKA</b><span id="rgd"></span><i></i></div><div id="rcur" hidden><svg viewBox="0 0 26 38" width="100%" height="100%" style="overflow:visible"><path d="M5 7v29l6.800-6.200 4.700 11.200 5.200-2.200-4.600-10.900 9.400-.5z" fill="#0004"/><path d="M2 1.5v29l6.800-6.200 4.700 11.200 5.200-2.200-4.600-10.900 9.400-.5z" fill="#fff" stroke="#000" stroke-width="2" stroke-linejoin="round"/></svg></div><div class="ti" id="rti"><small>MISE</small><b>DOBĚHNI DO TREZORU</b><em>$LAHOUN BANKA · ${BANK} m</em></div><div class="al" id="ral"><i></i></div><div class="dn" id="rdn"><i></i><i></i><i></i></div>
<div class="win" id="rwin"><small>VLOUPAČKA</small><h2>JSTE UVNITŘ</h2><div class="ws" id="rws"></div><div class="st3" id="rst"><i>$</i><i>$</i><i>$</i></div><dl id="rdl"></dl><div class="wb"><button class="go2" id="rwg">DO TREZORU</button><button class="ag" id="rwa">Ještě jednou</button></div></div><div class="fl" id="rfl"></div>`;
document.body.append(sec);
CH.forEach((c,i)=>{const b=document.createElement('button');b.className='cd';b.style.setProperty('--c',c.c);b.innerHTML=`<span>${c.n}</span>`;b.onclick=()=>{if(who!=i)pick(i)};$$('rcards').append(b)});

/* ---------- 3D ---------- */
let gl;try{gl=new T3.WebGLRenderer({antialias:true,powerPreference:'high-performance'})}catch{return}
if(!gl.getContext())return;
const cv=gl.domElement;cv.className='rc';sec.prepend(cv);
gl.setPixelRatio(Math.min(devicePixelRatio||1,1.5));gl.outputEncoding=T3.sRGBEncoding;gl.toneMapping=T3.ACESFilmicToneMapping;gl.toneMappingExposure=.92;
const scene=new T3.Scene();scene.background=new T3.Color('#07040a');scene.fog=new T3.Fog('#0b0610',30,150);
const cam=new T3.PerspectiveCamera(60,1,.4,520);
const cnv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c};
const ctex=(c,rx,ry)=>{const t=new T3.CanvasTexture(c);t.encoding=T3.sRGBEncoding;t.anisotropy=16;if(rx){t.wrapS=t.wrapT=T3.RepeatWrapping;t.repeat.set(rx,ry)}return t};
const rnd=s=>()=>(s=Math.imul(s^s>>>15,1|s)+0x6D2B79F5|0,((s^s>>>14)>>>0)/4294967296);
const MS=o=>new T3.MeshStandardMaterial(o),MB=o=>new T3.MeshBasicMaterial(o);
{const pm=new T3.PMREMGenerator(gl),es=new T3.Scene();es.background=new T3.Color('#06030a');
 const q=(w,h,c,x,y,z,ry=0)=>{const m=new T3.Mesh(new T3.PlaneGeometry(w,h),MB({color:c,side:T3.DoubleSide}));m.position.set(x,y,z);m.rotation.y=ry;es.add(m)};
 q(6,1,'#ff1c2a',0,4,-4);q(2,2,'#c89060',-4,5,0,Math.PI/2);q(2,5,'#3050d0',5,2,0,-Math.PI/2);q(10,10,'#0c0809',0,-4,0);q(6,1.4,'#ffb050',0,3,5,Math.PI);
 scene.environment=pm.fromScene(es,.04).texture;pm.dispose()}
const hemi=new T3.HemisphereLight('#5a4a6a','#140a0c',.42);scene.add(hemi);
const moon=new T3.DirectionalLight('#b8c4ff',.55);moon.position.set(-4,10,6);scene.add(moon);
const pl=new T3.PointLight('#ff3048',1.4,10,2);scene.add(pl);
const plW=new T3.PointLight('#ffd9a0',1.4,18,2);scene.add(plW);

/* zem: štěrk, pražce, chodníky – textura se posouvá s během */
const TL=4;
const GW=20,OX=[-5.5,5.5];
const gC=cnv(1024,512,(c,W,H)=>{const r=rnd(3);c.fillStyle='#16121a';c.fillRect(0,0,W,H);
 for(let i=0;i<16000;i++){const g=20+r()*40|0;c.fillStyle=`rgb(${g},${g-4},${g+2})`;c.fillRect(r()*W,r()*H,2+r()*3,2+r()*3)}
 const sx=W/GW;
 for(const L of[...LX,...OX]){const x0=(L+GW/2-1.15)*sx,x1=(L+GW/2+1.15)*sx;for(let k=0;k<4;k++){const y=k*H/4+20;c.fillStyle='#2e2219';c.fillRect(x0,y,x1-x0,26);c.fillStyle='#ffffff10';c.fillRect(x0,y,x1-x0,4);c.fillStyle='#0006';c.fillRect(x0,y+26,x1-x0,3)}}
 for(const s of[0,1]){const w=1.4*sx,x=s?W-w:0;c.fillStyle='#2a2630';c.fillRect(x,0,w,H);c.fillStyle='#38343e';for(let y=0;y<H;y+=64)c.fillRect(x,y,w,3);c.fillStyle='#d11a26';c.fillRect(s?x:x+w-6,0,6,H);
  const fx=(s?W-2.6*sx:1.6*sx);c.fillStyle='#3a3540';c.fillRect(fx,0,8,H);for(let y=0;y<H;y+=32){c.fillStyle='#4a4550';c.fillRect(fx-3,y,14,5)}}
 c.globalAlpha=.5;c.font='900 60px "Saira Extra Condensed",Impact';c.fillStyle='#d11a26';c.save();c.translate(1.4*sx+20,300);c.rotate(-Math.PI/2);c.fillText('$LAHOUN',0,0);c.restore();c.globalAlpha=1});
const gT=ctex(gC,1,30);{const i=new Image();i.onload=()=>{gT.image=i;gT.needsUpdate=true};i.src='track.webp'}/* kolejiště z Blenderu */
const ground=new T3.Mesh(new T3.PlaneGeometry(GW,TL*30,1,60),MS({map:gT,color:'#a49aa8',roughness:.6,metalness:.2,envMapIntensity:.45}));ground.rotation.x=-Math.PI/2;scene.add(ground);
const wet=new T3.Mesh(new T3.PlaneGeometry(60,TL*30,1,60),MS({color:'#0a0709',roughness:.22,metalness:.6}));wet.rotation.x=-Math.PI/2;wet.position.y=-.02;scene.add(wet);
const railM=MS({color:'#55585f',roughness:.5,metalness:.9,envMapIntensity:.3});
const rails=new T3.Group();scene.add(rails);
for(const L of[...LX,...OX])for(const s of[-.72,.72]){const r=new T3.Mesh(new T3.BoxGeometry(.09,.12,TL*30,1,1,60),railM);r.position.set(L+s,.06,0);rails.add(r)}

/* domy po stranách */
const winC=(seed,lit,base)=>cnv(256,512,(c,W,H)=>{const r=rnd(seed);c.fillStyle=base;c.fillRect(0,0,W,H);
 for(let i=0;i<1400;i++){c.fillStyle=`rgba(0,0,0,${r()*.18})`;c.fillRect(r()*W,r()*H,8+r()*20,3)}
 for(let y=24;y<H-30;y+=46)for(let x=18;x<W-30;x+=52){const on=r()<lit;c.fillStyle=on?(r()<.5?'#ffd28a':'#ff6a5a'):'#0d0a10';c.fillRect(x,y,30,28);if(on){c.fillStyle='#fff3';c.fillRect(x,y,30,6)}c.fillStyle='#0008';c.fillRect(x-2,y+28,34,4)}});
const graf=(c,W,H,r)=>{const t=['$LAHOUN','NEEDU','POPOUT','PKMELO','$$$','EP'];c.save();c.globalAlpha=.85;for(let i=0;i<3;i++){c.font=`900 ${30+r()*40}px "Permanent Marker","Saira Extra Condensed",Impact`;c.fillStyle=['#d11a26','#ffd24a','#ece7df','#3d6bff'][r()*4|0];c.translate(0,0);c.fillText(t[r()*t.length|0],10+r()*(W-150),H-20-r()*90)}c.restore()};
const shopC=seed=>cnv(256,512,(c,W,H)=>{const r=rnd(seed);c.fillStyle=['#2b1c22','#1f1d26','#2a2420'][seed%3];c.fillRect(0,0,W,H);
 for(let y=20;y<H-170;y+=46)for(let x=18;x<W-30;x+=52){c.fillStyle=r()<.35?'#ffcf8a':'#0d0a10';c.fillRect(x,y,30,28)}
 c.fillStyle='#3a3a40';c.fillRect(0,H-150,W,150);for(let x=0;x<W;x+=8){c.fillStyle=x%16?'#4a4a52':'#2e2e34';c.fillRect(x,H-140,8,140)}graf(c,W,H,r);
 c.fillStyle=['#d11a26','#ffb000','#3d6bff'][seed%3];c.fillRect(10,H-185,W-20,30);c.fillStyle='#fff';c.font='900 24px "Saira Extra Condensed",Impact';c.textAlign='center';c.fillText(['ZLATNICTVÍ','SÁZKOVKA','ZASTAVÁRNA','NON-STOP','SMĚNÁRNA'][seed%5],W/2,H-162)});
const winMs=[0,1,2,3].map(i=>{const t=ctex(winC(10+i,.16+i*.05,['#2a1e24','#221f2a','#2d2520','#1c1a22'][i]),1,1);return MS({map:t,emissive:'#fff',emissiveMap:t,emissiveIntensity:.42,roughness:.85})});
const shopMs=[0,1,2,3,4].map(i=>{const c=shopC(i),k=cnv(256,180,(g)=>g.drawImage(c,0,512-180,256,180,0,0,256,180)),t=ctex(k,1,1);{const q=new Image();q.onload=()=>{t.image=q;t.needsUpdate=true};q.src='shop'+i+'.webp'}return MS({map:t,color:'#6a6a70',emissive:'#fff',emissiveMap:t,emissiveIntensity:1.9,roughness:.6})});/* výlohy z Blenderu */
const bladeMs=[['BAR','#ff2a4a'],['24/7','#38c8ff'],['$','#ffc21a'],['HOTEL','#ff5ad0'],['KASINO','#ffb020'],['EP','#ff2a35'],['PIVO','#48e07a']].map(([t,c$])=>MB({map:ctex(cnv(160,448,(c,W,H)=>{c.fillStyle='#0b080e';c.fillRect(0,0,W,H);c.strokeStyle=c$;c.lineWidth=7;c.shadowColor=c$;c.shadowBlur=16;c.strokeRect(14,14,W-28,H-28);c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';const n=t.length,s=Math.min(120,390/n);c.font=`900 ${s}px "Saira Extra Condensed",Impact`;for(let k=0;k<3;k++)[...t].forEach((q,i)=>{c.fillStyle=k<2?c$:'#fff';c.fillText(q,W/2,H/2+(i-(n-1)/2)*s*.98)})})),side:T3.DoubleSide,toneMapped:false}));
const roofM=MS({color:'#141018',roughness:.9});
const bGeo=[[6,9],[8,14],[10,20],[7,11],[12,26],[9,16],[14,12]].map(([d,h])=>{const g=new T3.BoxGeometry(5,h,d),uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*d/5,uv.getY(i)*h/10);const sf=new T3.PlaneGeometry(d,3.6),su=sf.attributes.uv,n=Math.max(1,Math.round(d/7));for(let i=0;i<su.count;i++)su.setX(i,su.getX(i)*n);return{g,h,d,sf}});
const blds=[],bladeG=new T3.PlaneGeometry(1.05,2.94);
function addB(side,z){const b=bGeo[R()*bGeo.length|0],m=winMs[R()*winMs.length|0];const mesh=new T3.Mesh(b.g,side<0?[m,roofM,roofM,roofM,m,m]:[roofM,m,roofM,roofM,m,m]);
 mesh.position.set(side*(12.8+R()*1.2),b.h/2,z-b.d/2);scene.add(mesh);blds.push(mesh);
 if(R()<.45){const q=new T3.Mesh(bladeG,bladeMs[R()*bladeMs.length|0]);q.position.set(mesh.position.x-side*3.2,5.4+R()*1.6,mesh.position.z+(R()-.5)*b.d*.6);scene.add(q);blds.push(q)}
 if(R()<.88){const sf=new T3.Mesh(b.sf,shopMs[R()*shopMs.length|0]);sf.rotation.y=-side*Math.PI/2;sf.position.set(mesh.position.x-side*2.52,1.8,mesh.position.z);scene.add(sf);blds.push(sf)}
 return b.d+.4+R()*1.5}
let bz=[12,12];

/* lampy a neony */
const lampG=new T3.Group();scene.add(lampG);
const glowT=ctex(cnv(128,128,(c)=>{const g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'#fff');g.addColorStop(.25,'#ffffff80');g.addColorStop(1,'#fff0');c.fillStyle=g;c.fillRect(0,0,128,128)}));
const lamps=[];
for(let i=0;i<14;i++){const g=new T3.Group();const s=i%2?1:-1;const p=new T3.Mesh(new T3.CylinderGeometry(.07,.09,6,8),MS({color:'#1a1a20',metalness:.8,roughness:.4}));p.position.set(s*9.6,3,0);g.add(p);
 const a=new T3.Mesh(new T3.BoxGeometry(1.4,.08,.08),p.material);a.position.set(s*9.0,6,0);g.add(a);const h=new T3.Mesh(new T3.BoxGeometry(.5,.12,.25),MB({color:'#ffe2b0'}));h.position.set(s*8.4,5.92,0);g.add(h);
 const sp=new T3.Sprite(new T3.SpriteMaterial({map:glowT,color:'#ffb060',transparent:true,opacity:.55,depthWrite:false,blending:T3.AdditiveBlending}));sp.scale.set(4,4,1);sp.position.set(s*8.4,5.8,0);g.add(sp);
 const pool=new T3.Mesh(new T3.PlaneGeometry(4.5,4.5),MB({map:glowT,color:'#ff9a40',transparent:true,opacity:.22,depthWrite:false,blending:T3.AdditiveBlending}));pool.rotation.x=-Math.PI/2;pool.position.set(s*7.8,.02,0);g.add(pool);
 g.position.z=-i*13;lampG.add(g);lamps.push(g)}
/* brány nad tratí s neonem a plakátem */
const posterT=new T3.TextureLoader().load('trio.webp');posterT.encoding=T3.sRGBEncoding;
const neonC=t=>cnv(1024,160,(c,W,H)=>{c.fillStyle='#0b0709';c.fillRect(0,0,W,H);c.font='900 120px "Saira Extra Condensed",Impact';c.textAlign='center';c.textBaseline='middle';c.shadowColor='#ff1e2a';c.shadowBlur=28;c.fillStyle='#ff5050';c.fillText(t,W/2,H/2+6);c.shadowBlur=0;c.fillStyle='#ffe0e0';c.globalAlpha=.6;c.fillText(t,W/2,H/2+6)});
const gates=[];
for(const t of['$LAHOUN','EP · SOON','NEVYBÍREJ']){const g=new T3.Group();const fm=MS({color:'#24232a',metalness:.9,roughness:.35});
 for(const s of[-1,1]){const p=new T3.Mesh(new T3.BoxGeometry(.35,7.4,.35),fm);p.position.set(s*9.1,3.7,0);g.add(p)}
 const beam=new T3.Mesh(new T3.BoxGeometry(18.6,.45,.45),fm);beam.position.y=7.2;g.add(beam);
 const nt=ctex(neonC(t));const sign=new T3.Mesh(new T3.PlaneGeometry(6.4,1),MS({map:nt,emissive:'#fff',emissiveMap:nt,emissiveIntensity:1.6}));sign.position.set(-2.2,7.95,.26);g.add(sign);
 const po=new T3.Mesh(new T3.PlaneGeometry(2.9,1.8),MS({map:posterT,transparent:true,emissive:'#fff',emissiveMap:posterT,emissiveIntensity:.45,alphaTest:.3}));po.position.set(3.3,8.15,.26);g.add(po);
 const sp=new T3.Sprite(new T3.SpriteMaterial({map:glowT,color:'#ff2030',transparent:true,opacity:.5,depthWrite:false,blending:T3.AdditiveBlending}));sp.scale.set(10,3.4,1);sp.position.set(-2.2,7.95,.6);g.add(sp);
 g.visible=false;scene.add(g);gates.push(g)}

/* nebe: přechod, hvězdy, měsíc, mraky a silueta města v dálce */
const sky=new T3.Group();sky.scale.setScalar(2.2);scene.add(sky);
{const sc=cnv(64,512,(c,W,H)=>{const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#020106');g.addColorStop(.42,'#0b0516');g.addColorStop(.5,'#2a0c22');g.addColorStop(.53,'#4a1226');g.addColorStop(1,'#120408');c.fillStyle=g;c.fillRect(0,0,W,H)});
 const dome=new T3.Mesh(new T3.SphereGeometry(205,32,16),MB({map:ctex(sc),side:T3.BackSide,fog:false,depthWrite:false}));sky.add(dome);sky.userData.dome=dome;
 const N=500,sp=new Float32Array(N*3);for(let i=0;i<N;i++){const a=R()*Math.PI*2,e=.12+R()*1.2;sp.set([Math.cos(a)*Math.cos(e)*198,Math.sin(e)*198,Math.sin(a)*Math.cos(e)*198],i*3)}
 const sg=new T3.BufferGeometry();sg.setAttribute('position',new T3.BufferAttribute(sp,3));sky.add(new T3.Points(sg,new T3.PointsMaterial({color:'#fff',size:1.3,sizeAttenuation:false,fog:false,transparent:true,opacity:.75,depthWrite:false})));
 const moonT=ctex(cnv(256,256,(c)=>{const g=c.createRadialGradient(128,128,0,128,128,128);g.addColorStop(0,'#fff8e8');g.addColorStop(.28,'#ffe8c0');g.addColorStop(.31,'#ffd9a080');g.addColorStop(1,'#ff906000');c.fillStyle=g;c.fillRect(0,0,256,256);c.fillStyle='#e0c8a030';for(let i=0;i<9;i++){c.beginPath();c.arc(100+Math.random()*60,100+Math.random()*60,4+Math.random()*9,0,7);c.fill()}}));
 const moon=new T3.Sprite(new T3.SpriteMaterial({map:moonT,fog:false,depthWrite:false,transparent:true}));moon.scale.set(60,60,1);moon.position.set(-70,95,-160);sky.add(moon);
 const cloudT=ctex(cnv(256,128,(c)=>{for(let i=0;i<26;i++){const x=40+Math.random()*176,y=50+Math.random()*40,r=18+Math.random()*30;const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'#5a3050aa');g.addColorStop(1,'#5a305000');c.fillStyle=g;c.fillRect(0,0,256,128)}}));
 sky.userData.cl=[];for(let i=0;i<7;i++){const cl=new T3.Sprite(new T3.SpriteMaterial({map:cloudT,fog:false,depthWrite:false,transparent:true,opacity:.7}));cl.scale.set(90,40,1);cl.position.set((R()-.5)*300,70+R()*50,-120-R()*60);sky.add(cl);sky.userData.cl.push(cl)}
 const skC=cnv(2048,256,(c,W,H)=>{const r=rnd(55);let x=0;while(x<W){const w=30+r()*90,h=60+r()*180;c.fillStyle=`rgb(${10+r()*8|0},${6+r()*6|0},${14+r()*8|0})`;c.fillRect(x,H-h,w,h);
  for(let y=H-h+8;y<H-6;y+=9)for(let xx=x+5;xx<x+w-5;xx+=8)if(r()<.12){c.fillStyle=r()<.7?'#ffcf8a':'#ff6a5a';c.fillRect(xx,y,3,4)}
  if(r()<.15){c.fillStyle='#ff2030';c.fillRect(x+w/2-1,H-h-14,2,14)}x+=w+r()*6}});
 const skT=ctex(skC);skT.wrapS=T3.RepeatWrapping;skT.repeat.set(3,1);
 const sl=new T3.Mesh(new T3.CylinderGeometry(185,185,70,48,1,true),MB({map:skT,transparent:true,side:T3.BackSide,fog:false,depthWrite:false}));sl.position.y=22;sky.add(sl);sky.userData.sl=sl}
scene.background=new T3.Color('#020106');

/* tunel: oblouk s ubíhajícími světly a portálem */
const tunC=cnv(512,256,(c,W,H)=>{const r=rnd(31);c.fillStyle='#3a3438';c.fillRect(0,0,W,H);for(let i=0;i<4000;i++){const g=40+r()*40|0;c.fillStyle=`rgba(${g},${g-6},${g},.5)`;c.fillRect(r()*W,r()*H,2,2)}
 for(let x=0;x<W;x+=128){c.fillStyle='#1e1a1e';c.fillRect(x,0,10,H)}c.fillStyle='#fff3d8';c.fillRect(0,H*.48,W,10);c.fillStyle='#ffb04080';c.fillRect(0,H*.48-6,W,22);
 c.fillStyle='#d11a26';c.fillRect(0,H*.9,W,8);c.font='900 40px "Permanent Marker","Saira Extra Condensed",Impact';for(let i=0;i<2;i++){c.fillStyle=['#d11a26','#ffd24a','#3d6bff'][r()*3|0];c.fillText(['$LAHOUN','NEEDU','POPOUT','PKMELO','SOON'][r()*5|0],40+r()*300,H*.8)}});
const tunT=ctex(tunC,10,1);const tunE=ctex(cnv(512,256,(c,W,H)=>{c.fillStyle='#000';c.fillRect(0,0,W,H);c.fillStyle='#fff0d0';c.fillRect(0,H*.48,W,10)}),10,1);
const tunM=MS({map:tunT,emissive:'#fff',emissiveMap:tunE,emissiveIntensity:1.4,roughness:.8,side:T3.DoubleSide});
const TUN=80;let tunnel=null,tunNext=180;
function mkTunnel(z){const g=new T3.Group();const arc=new T3.Mesh(new T3.CylinderGeometry(10.4,10.4,TUN,40,32,true,-Math.PI/2,Math.PI),tunM);arc.rotation.x=-Math.PI/2;arc.scale.set(1,1,.72);arc.position.set(0,0,-TUN/2);g.add(arc);
 const sh=new T3.Shape();sh.moveTo(-16,0);sh.lineTo(16,0);sh.lineTo(16,14);sh.lineTo(-16,14);sh.lineTo(-16,0);const hole=new T3.Path();hole.moveTo(-10.4,0);hole.absellipse(0,0,10.4,7.5,Math.PI,0,true);hole.lineTo(-10.4,0);sh.holes.push(hole);
 const pc=ctex(cnv(512,256,(c,W,H)=>{c.fillStyle='#2a2428';c.fillRect(0,0,W,H);for(let y=0;y<H;y+=32)for(let x=(y/32%2)*24;x<W;x+=48){c.fillStyle='#3a3236';c.fillRect(x+2,y+2,44,28)}}),2,1);
 const portal=new T3.Mesh(new T3.ShapeGeometry(sh,40),MS({map:pc,roughness:.9}));g.add(portal);
 const nt=ctex(neonC('$LAHOUN · SOON'));const sg=new T3.Mesh(new T3.PlaneGeometry(12,1.9),MS({map:nt,emissive:'#fff',emissiveMap:nt,emissiveIntensity:1.8}));sg.position.set(0,10.2,.05);g.add(sg);
 const po=new T3.Mesh(new T3.PlaneGeometry(5.6,3.5),MS({map:posterT,transparent:true,alphaTest:.3,emissive:'#fff',emissiveMap:posterT,emissiveIntensity:.5}));po.position.set(-11.5,5,.05);g.add(po);const po2=po.clone();po2.position.x=11.5;g.add(po2);
 for(const s of[-1,1]){const l=new T3.Sprite(new T3.SpriteMaterial({map:glowT,color:'#ff2030',transparent:true,opacity:.8,depthWrite:false,blending:T3.AdditiveBlending}));l.scale.set(3,3,1);l.position.set(s*10.8,8.2,.4);g.add(l)}
 g.position.z=z;scene.add(g);return g}

/* déšť */
let rainSpd=22;const RN=900,rp=new Float32Array(RN*6);
const rainG=new T3.BufferGeometry();rainG.setAttribute('position',new T3.BufferAttribute(rp,3));
const rain=new T3.LineSegments(rainG,new T3.LineBasicMaterial({color:'#9aa6c8',transparent:true,opacity:.35}));scene.add(rain);
for(let i=0;i<RN;i++){const x=(R()-.5)*30,y=R()*16,z=-R()*60;rp.set([x,y,z,x+.05,y-.55,z+.25],i*6)}

/* ---------- překážky ---------- */
const stripe=ctex(cnv(256,64,(c,W,H)=>{c.fillStyle='#ece7df';c.fillRect(0,0,W,H);for(let x=-H;x<W+H;x+=48){c.beginPath();c.moveTo(x,0);c.lineTo(x+24,0);c.lineTo(x+24-H,H);c.lineTo(x-H,H);c.fillStyle='#d11a26';c.fill()}
 c.fillStyle='#0003';for(let i=0;i<300;i++)c.fillRect(Math.random()*W,Math.random()*H,2,2);c.strokeStyle='#0006';c.lineWidth=4;c.strokeRect(2,2,W-4,H-4)}));
const stM=MS({map:stripe,roughness:.45,emissive:'#fff',emissiveMap:stripe,emissiveIntensity:.22});
const postM=MS({color:'#2a2a30',metalness:.8,roughness:.4});
const ambOn=MB({color:'#ffb020',toneMapped:false}),ambOff=MS({color:'#5a3a10',roughness:.3});
const stopC=cnv(512,128,(c,W,H)=>{c.fillStyle='#d11a26';c.fillRect(0,0,W,H);c.strokeStyle='#ece7df';c.lineWidth=10;c.strokeRect(10,10,W-20,H-20);c.fillStyle='#ece7df';c.font='900 78px "Saira Extra Condensed",Impact';c.textAlign='center';c.textBaseline='middle';c.fillText('STŮJ · $',W/2,H/2+4)});
const stopM=MS({map:ctex(stopC),roughness:.4,emissive:'#fff',emissiveMap:ctex(stopC),emissiveIntensity:.35});
/* vlaky: soupravy z vagonů s osvětlenými okny, kulatou střechou, podvozky a čelem */
const CL=8.6,CG=.55;
const SCH=[{b:['#c9ccd2','#8e939b'],s:'#d11a26',d:'#3a3e46'},{b:['#2a2e38','#15181e'],s:'#ffd24a',d:'#0d0f14'},{b:['#e6e2d8','#a9a397'],s:'#1d3a8a',d:'#2a2a30'}];
function carTex(k,seed){const S=SCH[k],r=rnd(seed);const W=1024,H=288;
 const col=cnv(W,H,(c)=>{const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,S.b[0]);g.addColorStop(1,S.b[1]);c.fillStyle=g;c.fillRect(0,0,W,H);
  for(let y=0;y<H;y+=3){c.fillStyle=`rgba(255,255,255,${.02+.02*Math.sin(y*.7)})`;c.fillRect(0,y,W,1)}// kartáčovaný plech
  c.fillStyle=S.s;c.fillRect(0,206,W,16);c.fillStyle='#0004';c.fillRect(0,222,W,3);
  const doors=[150,W-150-110];
  for(let x=40;x<W-40;x+=104){if(doors.some(d=>x+80>d&&x<d+110))continue;c.fillStyle='#0b0d12';c.beginPath();c.roundRect?c.roundRect(x,46,82,92,10):c.rect(x,46,82,92);c.fill();c.strokeStyle='#0008';c.lineWidth=4;c.stroke()}
  for(const d of doors){c.fillStyle=S.d;c.fillRect(d,36,110,180);c.fillStyle='#0006';c.fillRect(d+54,36,2,180);for(const o of[10,64]){c.fillStyle='#0b0d12';c.fillRect(d+o,56,36,80)}c.fillStyle='#ffd24a';c.fillRect(d+6,40,98,6)}
  c.fillStyle='#0005';c.fillRect(0,0,W,12);c.fillRect(0,H-26,W,26);
  c.fillStyle='#fff';c.globalAlpha=.85;c.font='900 26px "Saira Extra Condensed",Impact';c.fillText('$LAHOUN METRO',W/2-90,32);c.globalAlpha=1;
  // graffiti dole
  const t=['$LAHOUN','NEEDU','POPOUT','PKMELO','$$$','EP','SOON'];for(let i=0;i<3;i++){c.save();c.translate(60+r()*(W-360),255-r()*40);c.rotate((r()-.5)*.25);c.font=`${46+r()*40}px "Permanent Marker","Saira Extra Condensed",Impact`;c.lineWidth=8;c.strokeStyle='#000a';const s=t[r()*t.length|0];c.strokeText(s,0,0);c.fillStyle=['#d11a26','#ffd24a','#3d6bff','#ece7df','#2bd96b'][r()*5|0];c.fillText(s,0,0);c.restore()}
  const g2=c.createLinearGradient(0,H-90,0,H);g2.addColorStop(0,'#0000');g2.addColorStop(1,'#000a');c.fillStyle=g2;c.fillRect(0,H-90,W,90)});
 const em=cnv(W,H,(c)=>{c.fillStyle='#000';c.fillRect(0,0,W,H);const doors=[150,W-150-110];
  for(let x=40;x<W-40;x+=104){if(doors.some(d=>x+80>d&&x<d+110))continue;if(r()<.8){const g=c.createLinearGradient(0,46,0,138);g.addColorStop(0,'#fff2d0');g.addColorStop(1,'#c88a40');c.fillStyle=g;c.fillRect(x+4,50,74,84);
   if(r()<.6){c.fillStyle='#1a1410';const px=x+14+r()*40;c.beginPath();c.arc(px,96,11,0,7);c.fill();c.fillRect(px-15,106,30,30)}}}
  for(const d of doors)for(const o of[10,64]){c.fillStyle='#e8c890';c.fillRect(d+o+3,59,30,74)}
  c.fillStyle=SCH[k].s;c.globalAlpha=.25;c.fillRect(0,206,W,16)});
 const m=ctex(col),e=ctex(em);return MS({map:m,emissive:'#fff',emissiveMap:e,emissiveIntensity:1.15,roughness:.42,metalness:.45,envMapIntensity:.8})}
const carMs=[0,1,2].map(k=>[carTex(k,k*7+1),carTex(k,k*7+3)]);
const roofT=ctex(cnv(256,512,(c,W,H)=>{const r=rnd(9);c.fillStyle='#4a4d55';c.fillRect(0,0,W,H);for(let x=0;x<W;x+=16){c.fillStyle='#0003';c.fillRect(x,0,3,H);c.fillStyle='#ffffff14';c.fillRect(x+3,0,2,H)}
 for(let y=0;y<H;y+=128){c.fillStyle='#0005';c.fillRect(0,y,W,4);for(let x=8;x<W;x+=24){c.fillStyle='#777b84';c.fillRect(x,y+8,3,3)}}
 for(let i=0;i<60;i++){c.fillStyle=`rgba(20,14,10,${r()*.25})`;c.beginPath();c.ellipse(r()*W,r()*H,10+r()*30,20+r()*60,0,0,7);c.fill()}}),2,3);
const roofMs=SCH.map(S=>MS({map:roofT,color:new T3.Color(S.b[1]).lerp(new T3.Color('#3a3c42'),.55),roughness:.62,metalness:.45,envMapIntensity:.5}));
const darkM=MS({color:'#121318',roughness:.7,metalness:.4}),wheelM=MS({color:'#3a3c42',roughness:.3,metalness:1});
const frontC=k=>cnv(512,512,(c,W,H)=>{const S=SCH[k];const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,S.b[0]);g.addColorStop(1,S.b[1]);c.fillStyle=g;c.fillRect(0,0,W,H);
 c.fillStyle='#07080c';c.beginPath();c.moveTo(40,40);c.lineTo(W-40,40);c.lineTo(W-60,250);c.lineTo(60,250);c.fill();
 const gl=c.createLinearGradient(0,40,W,250);gl.addColorStop(0,'#ffffff30');gl.addColorStop(.4,'#ffffff05');gl.addColorStop(1,'#ffffff18');c.fillStyle=gl;c.fill();
 c.fillStyle='#120400';c.fillRect(120,56,W-240,44);c.fillStyle='#ff9a20';c.font='900 34px "Saira Extra Condensed",Impact';c.textAlign='center';c.textBaseline='middle';c.fillText('$ EXPRESS → BANKA',W/2,79);
 c.fillStyle=S.s;c.fillRect(0,330,W,40);c.fillStyle='#000a';c.fillRect(200,400,112,60);c.fillStyle='#ffd24a';c.font='900 44px "Saira Extra Condensed",Impact';c.fillText('$',W/2,432);
 for(const x of[90,W-90]){c.fillStyle='#222';c.beginPath();c.arc(x,300,34,0,7);c.fill()}});
const frontMs=[0,1,2].map(k=>{const t=ctex(frontC(k));const e=ctex(cnv(512,512,(c,W,H)=>{c.fillStyle='#000';c.fillRect(0,0,W,H);c.fillStyle='#ff9a20';c.fillRect(120,56,W-240,44);for(const x of[90,W-90]){c.fillStyle='#fff6d8';c.beginPath();c.arc(x,300,26,0,7);c.fill()}}));return MS({map:t,emissive:'#fff',emissiveMap:e,emissiveIntensity:1.3,roughness:.3,metalness:.5})});
const tailM=MB({color:'#ff1a1a',toneMapped:false});
const G={body:new T3.BoxGeometry(2.3,2.35,CL),roof:new T3.CylinderGeometry(1.15,1.15,CL-.15,28,1),ac:new T3.BoxGeometry(1.1,.28,1.8),under:new T3.BoxGeometry(1.8,.5,CL-1.2),bog:new T3.BoxGeometry(2.0,.32,2.3),wheel:new T3.CylinderGeometry(.36,.36,.12,18),axle:new T3.CylinderGeometry(.36,.36,2.16,16),bell:new T3.BoxGeometry(1.9,2.1,CG+.1),nose:new T3.BoxGeometry(2.3,2.35,.34),glass:new T3.PlaneGeometry(2.1,1.0)};
{const uv=G.body.attributes.uv;for(let i=4;i<8;i++)uv.setX(i,1-uv.getX(i))}// druhý bok nezrcadlit
const glassM=MS({color:'#05060a',roughness:.04,metalness:1,envMapIntensity:1.4});
function train(n,k,moving){const g=new T3.Group();let z=0;
 for(let i=0;i<n;i++){const cz=z-CL/2;const m=carMs[k][(i+k)%2];
  const b=new T3.Mesh(G.body,[m,m,roofMs[k],darkM,darkM,darkM]);b.position.set(0,1.6,cz);g.add(b);
  const rf=new T3.Mesh(G.roof,roofMs[k]);rf.rotation.x=Math.PI/2;rf.scale.set(1,1,.28);rf.position.set(0,2.77,cz);g.add(rf);
  const ac=new T3.Mesh(G.ac,roofMs[k]);ac.position.set(0,3.05,cz+(i%2?1.6:-1.6));g.add(ac);
  const u=new T3.Mesh(G.under,darkM);u.position.set(0,.45,cz);g.add(u);
  for(const s of[-1,1]){const bo=new T3.Mesh(G.bog,darkM);bo.position.set(0,.32,cz+s*(CL/2-1.5));g.add(bo);for(const w of[-.7,.7]){const wh=new T3.Mesh(G.axle,wheelM);wh.rotation.z=Math.PI/2;wh.position.set(0,.36,cz+s*(CL/2-1.5)+w);g.add(wh)}}
  if(i<n-1){const be=new T3.Mesh(G.bell,darkM);be.position.set(0,1.55,z-CL-CG/2);g.add(be)}
  z-=CL+CG}
 const no=new T3.Mesh(G.nose,[darkM,darkM,roofMs[k],darkM,frontMs[k],darkM]);no.position.set(0,1.6,.17);g.add(no);
 const gs=new T3.Mesh(G.glass,glassM);gs.position.set(0,2.2,.36);gs.rotation.x=-.18;g.add(gs);
 if(moving){for(const s of[-.82,.82]){const sp=new T3.Sprite(new T3.SpriteMaterial({map:glowT,color:'#fff0c0',transparent:true,opacity:.95,depthWrite:false,blending:T3.AdditiveBlending}));sp.scale.set(3,3,1);sp.position.set(s,1.15,.6);g.add(sp)}
  const beam=new T3.Mesh(new T3.PlaneGeometry(2.6,14),MB({map:glowT,color:'#ffe8b0',transparent:true,opacity:.18,depthWrite:false,blending:T3.AdditiveBlending}));beam.rotation.x=-Math.PI/2;beam.position.set(0,.05,7.2);g.add(beam)}
 const tl=new T3.Mesh(new T3.BoxGeometry(1.9,.1,.05),tailM);tl.position.set(0,.95,z+CG-.02);g.add(tl);
 return{g,len:-z-CG}}
/* bezpečnostní lasery */
G.lzPost=new T3.BoxGeometry(.16,2.5,.22);G.lzEye=new T3.SphereGeometry(.045,10,8);G.lzCore=new T3.CylinderGeometry(.035,.035,2.1,8);G.lzGlow=new T3.PlaneGeometry(2.1,.6);
const lzPostM=MS({color:'#1c1c22',metalness:.85,roughness:.35}),lzEyeM=MB({color:'#ff2030',toneMapped:false});
const lzCoreM=MB({color:'#ffd0d0',toneMapped:false});
const lzGlowT=ctex(cnv(64,64,(c)=>{const g=c.createLinearGradient(0,0,0,64);g.addColorStop(0,'#ff102000');g.addColorStop(.5,'#ff2030ff');g.addColorStop(1,'#ff102000');c.fillStyle=g;c.fillRect(0,0,64,64)}));
const lzGlowM=MB({map:lzGlowT,transparent:true,opacity:.85,depthWrite:false,blending:T3.AdditiveBlending,side:T3.DoubleSide,toneMapped:false});
const lzFlareM=new T3.SpriteMaterial({map:glowT,color:'#ff3040',transparent:true,depthWrite:false,blending:T3.AdditiveBlending});
/* nájezdová rampa na střechu vlaku */
const ROOF=3.1,RL=7.5;
const rampC=cnv(256,512,(c,W,H)=>{c.fillStyle='#1b1b1f';c.fillRect(0,0,W,H);for(let y=0;y<H;y+=64){c.fillStyle='#ffc21a';c.beginPath();c.moveTo(W*.15,y+56);c.lineTo(W/2,y+18);c.lineTo(W*.85,y+56);c.lineTo(W*.85,y+40);c.lineTo(W/2,y+2);c.lineTo(W*.15,y+40);c.fill()}
 c.fillStyle='#ffc21a';c.fillRect(0,0,18,H);c.fillRect(W-18,0,18,H);for(let y=0;y<H;y+=32){c.fillStyle='#111';c.fillRect(0,y,18,16);c.fillRect(W-18,y+16,18,16)}
 c.fillStyle='#0004';for(let i=0;i<500;i++)c.fillRect(Math.random()*W,Math.random()*H,3,3)});
const rampT=ctex(rampC,1,2);const rampM=MS({map:rampT,roughness:.6,metalness:.3,emissive:'#fff',emissiveMap:rampT,emissiveIntensity:.18});
const RH=Math.hypot(ROOF,RL),RA=Math.atan2(ROOF,RL);
function ramp(){const g=new T3.Group();const top=new T3.Mesh(new T3.BoxGeometry(2.1,.16,RH),[postM,postM,rampM,postM,postM,postM]);top.rotation.x=RA;top.position.set(0,ROOF/2-.08,RL/2);g.add(top);
 for(const s of[-1,1]){const rl=new T3.Mesh(new T3.BoxGeometry(.08,.3,RH),stM);rl.rotation.x=RA;rl.position.set(s*1.05,ROOF/2+.1,RL/2);g.add(rl);
  for(const k of[.25,.55,.85]){const h=ROOF*(1-k);const po=new T3.Mesh(new T3.BoxGeometry(.12,h,.12),postM);po.position.set(s*.9,h/2,RL*k);g.add(po)}}
 const lp=new T3.Mesh(new T3.CylinderGeometry(.08,.1,.16,10),ambOn);lp.position.set(-1.05,.3,RL);g.add(lp);const lp2=lp.clone();lp2.position.x=1.05;g.add(lp2);g.userData.rb=[lp,lp2];return g}
const copC=cnv(512,256,(c,W,H)=>{c.fillStyle='#e8eef5';c.fillRect(0,0,W,H);c.fillStyle='#1d3fae';c.fillRect(0,H*.45,W,40);c.fillStyle='#d9ff3a';c.fillRect(0,H*.45+40,W,10);c.fillStyle='#fff';c.font='900 34px Arial';c.textAlign='center';c.fillText('POLICIE',W/2,H*.45+31);c.fillStyle='#111621';c.fillRect(60,30,160,80);c.fillRect(290,30,160,80)});
const copM=MS({map:ctex(copC),roughness:.3,metalness:.45});
const obs=[];// {type,lane,z,len,off,mesh,hit,v}
function mk(type,lane,z,extra){let g=new T3.Group(),len=1.2,off=0;const x=LX[lane];const blink=[];
 if(type=='low'){// stavební zátaras: nohy do A, pruhovaná deska, oranžové majáky
  const b=new T3.Mesh(new T3.BoxGeometry(2.15,.42,.1),stM);b.position.y=.66;g.add(b);const b2=new T3.Mesh(new T3.BoxGeometry(2.15,.16,.1),stM);b2.position.y=.28;g.add(b2);
  for(const s of[-.92,.92])for(const d of[-1,1]){const p=new T3.Mesh(new T3.BoxGeometry(.07,1.0,.07),postM);p.position.set(s,.48,d*.17);p.rotation.x=d*.35;g.add(p)}
  for(const s of[-.8,.8]){const l=new T3.Mesh(new T3.CylinderGeometry(.08,.1,.16,12),ambOn);l.position.set(s,.96,0);g.add(l);blink.push(l)}
  len=.4;off=0}
 else if(type=='high'){// závora nad hlavou: sloupy, řetězy, cedule STŮJ
  for(const s of[-1.12,1.12]){const p=new T3.Mesh(new T3.BoxGeometry(.16,3.1,.16),postM);p.position.set(s,1.55,0);g.add(p)}
  const top=new T3.Mesh(new T3.BoxGeometry(2.4,.14,.14),postM);top.position.y=3.05;g.add(top);
  for(const s of[-.7,.7]){const ch=new T3.Mesh(new T3.CylinderGeometry(.015,.015,.6,6),postM);ch.position.set(s,2.72,0);g.add(ch)}
  const sg=new T3.Mesh(new T3.BoxGeometry(2.2,.62,.08),[postM,postM,postM,postM,stopM,stopM]);sg.position.y=2.12;g.add(sg);g.userData.sw=sg;
  const st=new T3.Mesh(new T3.BoxGeometry(2.2,.24,.08),stM);st.position.y=1.68;g.add(st);
  for(const s of[-1.12,1.12]){const l=new T3.Mesh(new T3.SphereGeometry(.09,10,8),ambOn);l.position.set(s,3.18,0);g.add(l);blink.push(l)}
  len=.35}
 else if(type=='train'){const t=train(extra.n,extra.c,extra.v);len=t.len;off=0;if(extra.ramp){const w=new T3.Group();t.g.position.z=-RL;w.add(t.g);const rp=ramp();rp.position.z=-RL-.25;w.add(rp);blink.push(...rp.userData.rb);g=w;len+=RL;off=0}else g=t.g;}
 else if(type=='lzLow'||type=='lzHigh'||type=='lzMove'){const y=type=='lzLow'?.55:type=='lzHigh'?1.62:1;
  for(const sx of[-1.12,1.12]){const po=new T3.Mesh(G.lzPost,lzPostM);po.position.set(sx,1.25,0);g.add(po);for(const yy of[.55,1.0,1.62]){const ld=new T3.Mesh(G.lzEye,lzEyeM);ld.position.set(sx-Math.sign(sx)*.09,yy,0);g.add(ld)}}
  const bm=new T3.Group();const core=new T3.Mesh(G.lzCore,lzCoreM);core.rotation.z=Math.PI/2;bm.add(core);const gl1=new T3.Mesh(G.lzGlow,lzGlowM);bm.add(gl1);const gl2=gl1.clone();gl2.rotation.x=Math.PI/2;bm.add(gl2);
  for(const sx of[-1.04,1.04]){const f=new T3.Sprite(lzFlareM);f.scale.set(1.1,1.1,1);f.position.x=sx;bm.add(f)}
  const fp=new T3.Mesh(new T3.PlaneGeometry(2.6,1.4),MB({map:glowT,color:'#ff2030',transparent:true,opacity:.35,depthWrite:false,blending:T3.AdditiveBlending,toneMapped:false}));fp.rotation.x=-Math.PI/2;fp.position.y=.03;g.add(fp);bm.position.y=y;g.add(bm);g.userData.lz=bm;g.userData.lzY=y;len=.25}
 else if(type=='cop'){len=4.2;off=len/2;const bd=new T3.Mesh(new T3.BoxGeometry(1.9,.85,4.2),[copM,copM,MS({color:'#e8eef5'}),postM,MS({color:'#e8eef5'}),MS({color:'#e8eef5'})]);bd.position.y=.7;g.add(bd);const cab=new T3.Mesh(new T3.BoxGeometry(1.7,.6,2.1),MS({color:'#141821',roughness:.08,metalness:.9}));cab.position.set(0,1.4,.2);g.add(cab);
  for(const s of[-1,1])for(const w of[-1.3,1.3]){const wh=new T3.Mesh(G.wheel,darkM);wh.scale.set(.9,1.6,.9);wh.rotation.z=Math.PI/2;wh.position.set(s*.92,.32,w);g.add(wh)}
  const lb=new T3.Mesh(new T3.BoxGeometry(.55,.14,.3),MB({color:'#ff1020',toneMapped:false}));lb.position.set(-.28,1.78,.2);g.add(lb);const lb2=new T3.Mesh(new T3.BoxGeometry(.55,.14,.3),MB({color:'#1040ff',toneMapped:false}));lb2.position.set(.28,1.78,.2);g.add(lb2);g.userData.siren=[lb,lb2];
  const sp=new T3.Sprite(new T3.SpriteMaterial({map:glowT,color:'#ff2040',transparent:true,opacity:.8,depthWrite:false,blending:T3.AdditiveBlending}));sp.scale.set(4,2.4,1);sp.position.set(0,1.9,.2);g.add(sp);g.userData.glow=sp}
 g.userData.blink=blink;g.position.set(x,0,z-off);scene.add(g);const o={type,lane,z,len,off,mesh:g,hit:false,v:extra&&extra.v||0,ramp:extra&&extra.ramp?RL:0};obs.push(o);return o}

function groundAt(o,z){if(o.type!='train'||z>o.z||z<o.z-o.len)return 0;if(o.ramp&&z>o.z-o.ramp)return ROOF*(o.z-z)/o.ramp;return ROOF}
function gyAt(x,z){let h=0;for(const o of obs){if(o.type!='train'||Math.abs(x-LX[o.lane])>1.0)continue;h=Math.max(h,groundAt(o,z))}return h}
/* mince a bonusy */
const coinT=ctex(cnv(128,128,(c)=>{const g=c.createRadialGradient(50,44,6,64,64,62);g.addColorStop(0,'#fff6c8');g.addColorStop(.4,'#ffd24a');g.addColorStop(1,'#a86c08');c.fillStyle=g;c.fillRect(0,0,128,128);c.strokeStyle='#7a4a00';c.lineWidth=6;c.beginPath();c.arc(64,64,48,0,7);c.stroke();c.fillStyle='#7a4a00';c.font='900 70px Arial';c.textAlign='center';c.textBaseline='middle';c.fillText('$',64,68)}));
const coinM=[MS({color:'#c8860c',metalness:1,roughness:.3,emissive:'#5a3000',emissiveIntensity:.6}),MS({map:coinT,metalness:.6,roughness:.3,emissive:'#fff',emissiveMap:coinT,emissiveIntensity:.35})];
const NC=260,coinI=new T3.InstancedMesh(new T3.CylinderGeometry(.34,.34,.08,24),[coinM[0],coinM[1],coinM[1]],NC);coinI.instanceMatrix.setUsage(T3.DynamicDrawUsage);scene.add(coinI);
const coins=[];// {x,y,z,on}
const dmy=new T3.Object3D();
const bagT=ctex(cnv(128,128,(c)=>{c.fillStyle='#6b4a2a';c.beginPath();c.ellipse(64,80,46,40,0,0,7);c.fill();c.fillRect(48,26,32,24);c.fillStyle='#4a2f18';c.fillRect(44,44,40,8);c.fillStyle='#ffd24a';c.font='900 54px Arial';c.textAlign='center';c.fillText('$',64,98)}));
const bootT=ctex(cnv(128,128,(c)=>{c.translate(64,70);c.fillStyle='#ece7df';c.beginPath();c.moveTo(-44,10);c.quadraticCurveTo(-46,-20,-20,-24);c.lineTo(10,-34);c.quadraticCurveTo(24,-36,28,-22);c.lineTo(46,6);c.quadraticCurveTo(50,18,36,20);c.lineTo(-40,22);c.closePath();c.fill();c.fillStyle='#d11a26';c.fillRect(-46,10,94,12);c.strokeStyle='#111';c.lineWidth=4;c.stroke();c.fillStyle='#ffd24a';c.font='900 40px Arial';c.textAlign='center';c.fillText('$',4,6);
 c.strokeStyle='#ffd24a';c.lineWidth=6;c.beginPath();c.moveTo(-56,-30);c.lineTo(-40,-14);c.moveTo(-60,-6);c.lineTo(-48,-2);c.stroke()}));
const magT=ctex(cnv(128,128,(c)=>{c.lineWidth=26;c.strokeStyle='#d11a26';c.beginPath();c.arc(64,58,34,Math.PI,0);c.stroke();c.fillStyle='#d11a26';c.fillRect(17,56,26,26);c.fillRect(85,56,26,26);c.fillStyle='#ece7df';c.fillRect(17,82,26,18);c.fillRect(85,82,26,18)}));
const shT$=ctex(cnv(128,128,(c)=>{c.beginPath();c.moveTo(64,8);c.lineTo(112,26);c.quadraticCurveTo(114,92,64,122);c.quadraticCurveTo(14,92,16,26);c.closePath();const g=c.createLinearGradient(0,0,128,128);g.addColorStop(0,'#bff4ff');g.addColorStop(1,'#1f7ad0');c.fillStyle=g;c.fill();c.lineWidth=7;c.strokeStyle='#fff';c.stroke();c.fillStyle='#fff';c.font='900 70px Arial';c.textAlign='center';c.textBaseline='middle';c.fillText('$',64,66)}));
const BT={sh:[shT$,'#5ac8ff'],bag:[bagT,'#ffd24a'],life:[coinT,'#ff4a4a'],boots:[bootT,'#7cf0ff'],mag:[magT,'#ff4a8a']};
const pick$=[];// bonusy {type,z,lane,mesh,on}
function bonus(type,lane,z,y=0){const sp=new T3.Sprite(new T3.SpriteMaterial({map:BT[type][0],transparent:true,depthWrite:false}));sp.scale.set(1.2,1.2,1);sp.position.set(LX[lane],1+y,z);scene.add(sp);
 const gl$=new T3.Sprite(new T3.SpriteMaterial({map:glowT,color:BT[type][1],transparent:true,opacity:.7,depthWrite:false,blending:T3.AdditiveBlending}));gl$.scale.set(2.6,2.6,1);sp.add(gl$);gl$.scale.set(2.4,2.4,1);
 pick$.push({type,lane,z,y,mesh:sp,on:true})}

/* banka na konci */
const bank=new T3.Group();bank.visible=false;scene.add(bank);
{const mb=(seed,base,vein)=>ctex(cnv(512,512,(c,W,H)=>{const r=rnd(seed);c.fillStyle=base;c.fillRect(0,0,W,H);for(let i=0;i<260;i++){const x=r()*W,y=r()*H,q=20+r()*70,e=c.createRadialGradient(x,y,0,x,y,q);e.addColorStop(0,r()<.5?'#ffffff0c':'#00000022');e.addColorStop(1,'#0000');c.fillStyle=e;c.fillRect(x-q,y-q,q*2,q*2)}
   for(let i=0;i<13;i++){let x=r()*W,y=r()*H,a=r()*6.3;c.strokeStyle=vein;c.globalAlpha=.25+r()*.5;c.lineWidth=.6+r()*2;c.beginPath();c.moveTo(x,y);for(let k=0;k<26;k++){a+=(r()-.5)*.9;x+=Math.cos(a)*14;y+=Math.sin(a)*14;c.lineTo(x,y)}c.stroke()}c.globalAlpha=1;c.fillStyle='#0009';for(let y=0;y<H;y+=128)c.fillRect(0,y,W,3);for(let y=0,k=0;y<H;y+=128,k++)for(let x=(k%2)*128;x<W;x+=256)c.fillRect(x,y,3,128)}),3,2);
 const upT=ctex(cnv(8,256,(c,W,H)=>{const g=c.createLinearGradient(0,H,0,0);g.addColorStop(0,'#ffb860');g.addColorStop(.35,'#8a4d18');g.addColorStop(1,'#1c0e06');c.fillStyle=g;c.fillRect(0,0,W,H)}));
 const st=MS({map:mb(5,'#3a3128','#e0b050'),roughness:.45,metalness:.1,emissiveMap:upT,emissive:'#fff',emissiveIntensity:.30});
 const cm=MS({color:'#c9b083',roughness:.5,metalness:.05,emissiveMap:upT,emissive:'#fff',emissiveIntensity:.55});
 const au=MS({color:'#e2a93a',metalness:.55,roughness:.28,emissive:'#7a4800',emissiveIntensity:.7});
 for(const[w,h,x,y]of[[9.7,16,-7.15,8],[9.7,16,7.15,8],[4.6,10,0,11]]){const fa=new T3.Mesh(new T3.BoxGeometry(w,h,3),st);fa.position.set(x,y,-1.5);bank.add(fa)}
 // hala za roletou: opravdový prostor, do kterého se vjede skluzem
 {const lb=new T3.Group();bank.add(lb);const wl=ctex(cnv(512,512,(c,W,H)=>{const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#5a3408');g.addColorStop(.5,'#b9792a');g.addColorStop(1,'#6a3d0c');c.fillStyle=g;c.fillRect(0,0,W,H);for(let x=0;x<W;x+=128){const q=c.createLinearGradient(x,0,x+34,0);q.addColorStop(0,'#6a3e0a');q.addColorStop(.4,'#ffdf94');q.addColorStop(1,'#7a4a10');c.fillStyle=q;c.fillRect(x,0,34,H);c.strokeStyle='#3a2006';c.lineWidth=5;c.strokeRect(x+50,60,62,H-130);c.strokeStyle='#ffd98a';c.lineWidth=2;c.strokeRect(x+54,64,54,H-138)}c.fillStyle='#3a2006';c.fillRect(0,0,W,20);c.fillStyle='#ffd070';c.fillRect(0,20,W,8);c.fillStyle='#241204';c.fillRect(0,H-34,W,34)}),2,1);
  const flr=ctex(cnv(512,512,(c,W,H)=>{const r=rnd(6);for(let y=0;y<4;y++)for(let x=0;x<4;x++){c.fillStyle=(x+y)%2?'#1c120a':'#c99a4c';c.fillRect(x*128,y*128,128,128);for(let k=0;k<8;k++){c.strokeStyle=(x+y)%2?'#ffd98a18':'#fff3d233';c.beginPath();c.moveTo(x*128+r()*128,y*128+r()*128);c.lineTo(x*128+r()*128,y*128+r()*128);c.stroke()}}}),3,3);
  const wm=MS({map:wl,emissive:'#fff',emissiveMap:wl,emissiveIntensity:.62,roughness:.5}),B=(w,h,x,y,z,ry,rx,m)=>{const q=new T3.Mesh(new T3.PlaneGeometry(w,h),m);q.position.set(x,y,z);q.rotation.set(rx||0,ry||0,0);lb.add(q)};
  B(9.6,6.4,-5,3.2,-5.1,Math.PI/2,0,wm);B(9.6,6.4,5,3.2,-5.1,-Math.PI/2,0,wm);B(10,6.4,0,3.2,-9.85,0,0,wm);B(4.6,3.2,0,.162,1.0,0,-Math.PI/2,MS({color:'#3a2a18',roughness:.4,emissive:'#1a0f06'}));B(10,9.6,0,.165,-5.1,0,-Math.PI/2,MS({map:flr,emissive:'#fff',emissiveMap:flr,emissiveIntensity:.55,color:'#6a5a48',roughness:.2}));B(10,9.6,0,6.38,-5.1,0,Math.PI/2,MB({color:'#7a4a12'}));B(3.4,12.6,0,.18,-3.6,0,-Math.PI/2,MS({color:'#a00d1a',roughness:.9,emissive:'#3a0408'}));
  for(let k=0;k<3;k++)B(1.1,1.1,0,6.36,-2.2-k*2.8,0,Math.PI/2,MB({color:'#fff3cf',toneMapped:false}));
  const sl=MS({color:'#b9bdc6',metalness:.55,roughness:.3,emissive:'#3a3430',emissiveIntensity:.7}),vd=new T3.Group();vd.position.set(0,2.75,-9.4);lb.add(vd);const cy=(r,d,z,m,n=48)=>{const q=new T3.Mesh(new T3.CylinderGeometry(r,r,d,n),m);q.rotation.x=Math.PI/2;q.position.z=z;vd.add(q);return q};cy(2.5,.3,0,au);cy(2.2,.5,.1,sl);cy(1.55,.2,.42,au);cy(1.4,.24,.46,sl);for(let k=0;k<12;k++){const a=k/12*6.283,q=cy(.12,.2,.42,au,14);q.position.x=Math.cos(a)*1.87;q.position.y=Math.sin(a)*1.87}
  for(let k=0;k<5;k++){const a=k/5*6.283,q=new T3.Mesh(new T3.CylinderGeometry(.06,.06,1.0,10),au);q.position.set(Math.cos(a)*.5,Math.sin(a)*.5,.72);q.rotation.z=a-Math.PI/2;vd.add(q)}cy(.2,.3,.74,au,20);const tr=new T3.Mesh(new T3.TorusGeometry(.98,.07,10,40),au);tr.position.z=.72;vd.add(tr);
  const gb=new T3.InstancedMesh(new T3.BoxGeometry(.62,.2,.3),au,90),o=new T3.Object3D();let n=0;for(const s of[-1,1])for(let y=0;y<5;y++)for(let a=0;a<5-y;a++)for(let b=0;b<3;b++){o.position.set(s*(3.9-b*.02)+(a-(4-y)/2)*.66*.42*s,.13+y*.21,-3.1-b*.36-a*.3);o.rotation.y=.08*((a+b)%2);o.updateMatrix();if(n<90)gb.setMatrixAt(n++,o.matrix)}gb.count=n;gb.frustumCulled=false;lb.add(gb)}
 const glo=new T3.Sprite(new T3.SpriteMaterial({map:glowT,color:'#ffc040',transparent:true,opacity:.9,depthWrite:false,blending:T3.AdditiveBlending}));glo.scale.set(14,12,1);glo.position.set(0,3,.5);bank.add(glo);bank.userData.glo=glo;
 for(let i=-4;i<=4;i++){if(Math.abs(i)<1)continue;const c=new T3.Mesh(new T3.CylinderGeometry(.5,.58,9,20),cm);c.position.set(i*2.4,4.5,.9);bank.add(c);for(const[y,h,r]of[[.35,.7,.8],[8.95,.35,.82],[8.6,.35,.66]]){const k=new T3.Mesh(new T3.CylinderGeometry(r,r,h,20),au);k.position.set(i*2.4,y,.9);bank.add(k)}}
 for(const[w,h,y,z]of[[24.4,.28,9.45,2.1],[24.4,.28,11.0,2.1],[24.3,.4,15.9,.1]]){const k=new T3.Mesh(new T3.BoxGeometry(w,h,.5),au);k.position.set(0,y,z);bank.add(k)}for(const[x,y,w,h]of[[-2.45,3,.3,6.2],[2.45,3,.3,6.2],[0,6.2,5.2,.34]]){const k=new T3.Mesh(new T3.BoxGeometry(w,h,.7),au);k.position.set(x,y,.3);bank.add(k)}
 const ped=new T3.Mesh(new T3.BoxGeometry(24,1.6,2.2),st);ped.position.set(0,10.2,.9);bank.add(ped);
 {const q=new T3.Shape();q.moveTo(-12.4,0);q.lineTo(12.4,0);q.lineTo(0,3.6);q.lineTo(-12.4,0);const tri=new T3.Mesh(new T3.ExtrudeGeometry(q,{depth:1.6,bevelEnabled:false}),st);tri.position.set(0,11.1,.3);bank.add(tri)}
 const drT=ctex(cnv(256,640,(c,W,H)=>{c.fillStyle='#2a1604';c.fillRect(0,0,W,H);c.strokeStyle='#f0bc4a';c.lineWidth=14;c.strokeRect(7,7,W-14,H-14);c.lineWidth=7;for(let x=52;x<W-20;x+=38){c.beginPath();c.moveTo(x,20);c.lineTo(x,H-20);c.stroke()}for(const y of[170,470]){c.beginPath();c.moveTo(10,y);c.lineTo(W-10,y);c.stroke()}c.fillStyle='#f0bc4a';c.beginPath();c.arc(W/2,H/2,64,0,7);c.fill();c.fillStyle='#2a1604';c.font='900 100px Arial';c.textAlign='center';c.textBaseline='middle';c.fillText('$',W/2,H/2+6)})),drM=MS({map:drT,emissive:'#fff',emissiveMap:drT,emissiveIntensity:.55,roughness:.35,metalness:.3});
 for(const s of[-1,1]){const d=new T3.Mesh(new T3.BoxGeometry(2.3,6,.2),drM);d.position.set(s*3.4,3,.6);d.rotation.y=s*.9;bank.add(d)}
 const nt=ctex(neonC('BANKA $LAHOUN'));const sg=new T3.Mesh(new T3.PlaneGeometry(13,2),MS({map:nt,emissive:'#fff',emissiveMap:nt,emissiveIntensity:2}));sg.position.set(0,10.2,2.35);bank.add(sg);
 // červený koberec přes celou šířku a zlaté zábrany: posledních pár metrů patří tobě
 {const cp$=ctex(cnv(256,64,(c,W,H)=>{const r=rnd(3);c.fillStyle='#9c0c18';c.fillRect(0,0,W,H);for(let i=0;i<2600;i++){c.fillStyle=r()<.5?'#c2182655':'#5e040c55';c.fillRect(r()*W,r()*H,2,2)}c.fillStyle='#e9b23e';c.fillRect(8,0,6,H);c.fillRect(W-14,0,6,H)}),1,10);
  const k=new T3.Mesh(new T3.PlaneGeometry(9.2,44,1,30),MS({map:cp$,roughness:.85,emissive:'#fff',emissiveMap:cp$,emissiveIntensity:.12,color:'#c8b4b4',polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));k.rotation.x=-Math.PI/2;k.position.set(0,.155,24.4);bank.add(k);
  const n=10,o=new T3.Object3D(),po=new T3.InstancedMesh(new T3.CylinderGeometry(.06,.06,1.1,10),au,n*2),ba=new T3.InstancedMesh(new T3.SphereGeometry(.13,12,8),au,n*2),ro=new T3.InstancedMesh(new T3.TorusGeometry(2.6,.055,6,16,1.72),MS({color:'#c01222',emissive:'#5a0008',roughness:.7}),(n-1)*2);
  for(const s of[0,1])for(let i=0;i<n;i++){const x=s?4.95:-4.95,z=5+i*3.9;o.rotation.set(0,0,0);o.position.set(x,.6,z);o.updateMatrix();po.setMatrixAt(s*n+i,o.matrix);o.position.y=1.2;o.updateMatrix();ba.setMatrixAt(s*n+i,o.matrix);if(i<n-1){o.rotation.order='YXZ';o.rotation.set(0,Math.PI/2,-Math.PI/2-.86);o.position.set(x,2.75,z+1.95);o.updateMatrix();ro.setMatrixAt(s*(n-1)+i,o.matrix)}}
  for(const m of[po,ba,ro]){m.frustumCulled=false;bank.add(m)}}
 const bl=new T3.PointLight('#ffb040',2.2,22,2);bl.position.set(0,3,5);bank.add(bl);bank.userData.bl=bl;
 const bm=MB({map:glowT,color:'#ffcf60',transparent:true,opacity:.22,depthWrite:false,blending:T3.AdditiveBlending,side:T3.DoubleSide});bank.userData.beams=[];
 for(const s of[-1,1]){const b=new T3.Mesh(new T3.PlaneGeometry(4,90),bm);b.position.set(s*8,12,-2);b.geometry.translate(0,45,0);bank.add(b);bank.userData.beams.push(b)}
 const dol=new T3.Mesh(new T3.CylinderGeometry(1.6,1.6,.3,40),MS({color:'#ffd24a',metalness:1,roughness:.2,emissive:'#ffb000',emissiveIntensity:.6}));dol.rotation.x=Math.PI/2;dol.position.set(0,15.6,2.3);bank.add(dol);
 const dl=ctex(cnv(128,128,(c)=>{c.fillStyle='#7a4a00';c.font='900 110px Arial';c.textAlign='center';c.textBaseline='middle';c.fillText('$',64,70)}));const dlf=new T3.Mesh(new T3.CircleGeometry(1.4,40),MB({map:dl,transparent:true}));dlf.position.set(0,15.6,2.62);bank.add(dlf);bank.userData.dol=dol;
 const twC=cnv(512,2048,(c,W,H)=>{const r=rnd(77);const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#3a2608');g.addColorStop(1,'#1a1006');c.fillStyle=g;c.fillRect(0,0,W,H);
  for(let y=20;y<H-20;y+=64)for(let x=22;x<W-40;x+=60){const o=r();c.fillStyle=o<.72?`rgb(255,${188+r()*34|0},${84+r()*40|0})`:'#4a300c';c.fillRect(x,y,40,40);if(o<.72){c.fillStyle='#fff4';c.fillRect(x,y,40,12)}}
  c.fillStyle='#ffcf5a';c.fillRect(0,0,8,H);c.fillRect(W-8,0,8,H);for(let y=0;y<H;y+=512){c.fillStyle='#ffd97a';c.fillRect(0,y,W,9)}});
 const twT=ctex(twC);const twM=MS({map:twT,emissive:'#fff',emissiveMap:twT,emissiveIntensity:1.1,roughness:.3,metalness:.6});
 const tw=new T3.Mesh(new T3.BoxGeometry(12,62,12),[twM,twM,MS({color:'#2a1c0a'}),twM,twM,twM]);tw.position.set(0,31,-16);bank.add(tw);
 const tw2=new T3.Mesh(new T3.BoxGeometry(8,10,8),twM);tw2.position.set(0,67,-16);bank.add(tw2);
 const spire=new T3.Mesh(new T3.ConeGeometry(.6,14,8),MS({color:'#ffd24a',metalness:1,roughness:.2,emissive:'#ffb000',emissiveIntensity:.8}));spire.position.set(0,79,-16);bank.add(spire);
 const bigD=ctex(cnv(256,256,(c)=>{c.font='900 230px Arial';c.textAlign='center';c.textBaseline='middle';c.shadowColor='#ffb000';c.shadowBlur=30;c.fillStyle='#ffe07a';c.fillText('$',128,140)}));
 const bd=new T3.Mesh(new T3.PlaneGeometry(14,14),MB({map:bigD,transparent:true,depthWrite:false,toneMapped:false}));bd.position.set(0,52,-9.2);bank.add(bd);bank.userData.bd=bd;
 const tg=new T3.Sprite(new T3.SpriteMaterial({map:glowT,color:'#ffb030',transparent:true,opacity:.55,depthWrite:false,blending:T3.AdditiveBlending}));tg.scale.set(40,40,1);tg.position.set(0,52,-9);bank.add(tg);
 bank.traverse(o=>{if(o.material)[].concat(o.material).forEach(m=>m.fog=false)});
 // náměstí před bankou: třída se světly, lampy a město po stranách
 const pzC=cnv(512,2048,(c,W,H)=>{const r=rnd(12);c.fillStyle='#0b070c';c.fillRect(0,0,W,H);for(let i=0;i<9000;i++){const g=14+r()*18|0;c.fillStyle=`rgb(${g+3},${g-2},${g+4})`;c.fillRect(r()*W,r()*H,3,3)}
  const g=c.createLinearGradient(0,0,0,H*.4);g.addColorStop(0,'#ffb040aa');g.addColorStop(1,'#ffb04000');c.fillStyle=g;c.beginPath();c.moveTo(W*.40,0);c.lineTo(W*.60,0);c.lineTo(W*.72,H*.4);c.lineTo(W*.28,H*.4);c.fill();
  for(const x of[-5.5,-2.3,0,2.3,5.5])for(const q of[-.72,.72]){c.fillStyle='#6d5f70';c.fillRect(W/2+(x+q)*W/120-.8,0,1.8,H)}c.fillStyle='#d11a26';c.fillRect(W/2-W/120*8.6,0,2,H);c.fillRect(W/2+W/120*8.6,0,2,H)});
 const plaza=new T3.Mesh(new T3.PlaneGeometry(120,330,1,60),MB({map:ctex(pzC),fog:false}));plaza.rotation.x=-Math.PI/2;plaza.position.set(0,-.35,165);bank.add(plaza);bank.userData.nt=[plaza];
 const LN=22,lm=new T3.InstancedMesh(new T3.PlaneGeometry(5,5),MB({map:glowT,color:'#ffb050',transparent:true,opacity:.75,depthWrite:false,blending:T3.AdditiveBlending,fog:false,toneMapped:false}),LN*2),q=new T3.Object3D();for(let i=0;i<LN;i++)for(const k of[0,1]){q.position.set((k?1:-1)*10.5,6,12+i*13);q.updateMatrix();lm.setMatrixAt(i*2+k,q.matrix)}bank.add(lm);bank.userData.lm=lm;
 const cg=new T3.BoxGeometry(1,1,1);for(let k=0;k<4;k++){const m=winMs[k].clone();m.map=m.emissiveMap=ctex(winC(40+k,.3,'#17121c'),2,3);m.fog=false;m.emissiveIntensity=.7;const N=12,im=new T3.InstancedMesh(cg,m,N),r=rnd(90+k);for(let i=0;i<N;i++){const h=16+r()*34,sd=i%2?1:-1;q.position.set(sd*(23+r()*26),h/2-.4,-14+((i+k/4)/N)*300);q.scale.set(9+r()*7,h,11+r()*8);q.updateMatrix();im.setMatrixAt(i,q.matrix)}im.frustumCulled=false;bank.add(im);bank.userData.nt.push(im)}}

const shutC=cnv(256,384,(c,W,H)=>{for(let y=0;y<H;y+=24){const g=c.createLinearGradient(0,y,0,y+24);g.addColorStop(0,'#c4c8d0');g.addColorStop(.5,'#7d828c');g.addColorStop(1,'#3a3d45');c.fillStyle=g;c.fillRect(0,y,W,24)}c.fillStyle='#d11a26';c.font='900 120px "Saira Extra Condensed",Impact';c.textAlign='center';c.fillText('$',W/2,H*.6)});
const shutT=ctex(shutC,1,1);const shutM=MS({map:shutT,roughness:.4,metalness:.6,emissive:'#fff',emissiveMap:shutT,emissiveIntensity:.3,fog:false});
const shut=new T3.Mesh(new T3.PlaneGeometry(4.7,1),shutM);shut.position.set(0,5,.4);bank.add(shut);
const shutB=new T3.Mesh(new T3.BoxGeometry(4.8,.24,.2),MS({map:stripe,emissive:'#fff',emissiveMap:stripe,emissiveIntensity:.6,fog:false}));bank.add(shutB);
function setShut(h){shH=h;const H=6.1-h;shut.scale.y=Math.max(.05,H);shut.position.y=h+H/2;shutT.repeat.y=H/6;shutT.offset.y=0;shutB.position.set(0,h+.1,.46)}
const auraM=new T3.SpriteMaterial({map:glowT,color:'#4ac0ff',transparent:true,opacity:0,depthWrite:false,blending:T3.AdditiveBlending});const aura=new T3.Sprite(auraM);aura.scale.set(3,4,1);scene.add(aura);
/* hráč: sprite z vyrenderovaných figurek */
const PW=1.62,PH=PW*461/256;

const CS=PH/4.5,HERO=CH.map(c=>{const m=Char3D.make(c.s,.40,1);m.mesh.castShadow=false;m.scale.setScalar(CS);m.rotation.y=Math.PI;m.visible=false;scene.add(m);return m});let pMesh=HERO[0],pose='run';
const shT=ctex(cnv(128,64,(c)=>{const g=c.createRadialGradient(64,32,0,64,32,60);g.addColorStop(0,'#000c');g.addColorStop(1,'#0000');c.fillStyle=g;c.scale(1,.5);c.fillRect(0,0,128,128)}));
const shadow=new T3.Mesh(new T3.PlaneGeometry(1.4,.7),MB({map:shT,transparent:true,depthWrite:false}));shadow.rotation.x=-Math.PI/2;scene.add(shadow);

/* policajt v patách */
const copMesh=Char3D.make(3,.34,1);copMesh.mesh.castShadow=false;copMesh.scale.setScalar(CS*.9);copMesh.rotation.y=Math.PI;copMesh.visible=false;scene.add(copMesh);
const copSh=new T3.Mesh(shadow.geometry,shadow.material);copSh.rotation.x=-Math.PI/2;copSh.visible=false;scene.add(copSh);
const CW=PW*.88*2.0/2.5,CH2=PH*.88*2.5/4.5;
const catMesh=Cat3D.run(.42);catMesh.scale.setScalar(.6);catMesh.rotation.y=Math.PI;catMesh.traverse(o=>o.castShadow=false);catMesh.visible=false;scene.add(catMesh);
const catSh=new T3.Mesh(shadow.geometry,shadow.material);catSh.rotation.x=-Math.PI/2;catSh.scale.setScalar(.6);catSh.visible=false;scene.add(catSh);
let copD=20,copHold=0,copX=0,copF=0,catX=0,catF=0;
function meow(){window.tone?.(620,0,.12,'triangle',.12,980);window.tone?.(980,.12,.3,'triangle',.12,560)}
function whistle(){for(let i=0;i<7;i++)window.tone?.(2850+(i%2)*260,i*.055,.05,'square',.06)}
function copNear(h){copD=Math.min(copD,4);copHold=h;whistle();setTimeout(meow,350)}
/* úseky trati: každý má jiné světlo, počasí a překážky */
const ZONES=[{at:0,n:'ULICE',gr:'#a49aa8',sk:'#ffffff',lp:'#ffb060',c:'#ff4a5a',fog:'#0b0610',hs:'#5a4a6a',hg:'#140a0c',tint:'#ffffff',pl:'#ff3048',rain:'#9aa6c8',rs:22,ro:.35},
 {at:220,n:'NEON ČTVRŤ',gr:'#d86ae8',sk:'#ff5ae8',lp:'#ff3ae0',c:'#ff5ad8',fog:'#150622',hs:'#8a3aa8',hg:'#12051a',tint:'#ff8ae0',pl:'#ff3ad0',rain:'#ff8ae8',rs:9,ro:.22},
 {at:450,n:'DEPO',gr:'#d09050',sk:'#ff9a40',lp:'#ff7a10',c:'#ffa040',fog:'#180c04',hs:'#9a6a34',hg:'#160904',tint:'#ffb468',pl:'#ff8a28',rain:'#ffb060',rs:3,ro:.0},
 {at:680,n:'ZLATÁ MÍLE',gr:'#e0c070',sk:'#ffe080',lp:'#ffd24a',c:'#ffd24a',fog:'#161004',hs:'#a8904a',hg:'#160e04',tint:'#ffe08a',pl:'#ffd24a',rain:'#ffd870',rs:5,ro:.55}];
let zone=0;const zc={gr:new T3.Color(),sk:new T3.Color(),lp:new T3.Color(),fog:new T3.Color(),hs:new T3.Color(),hg:new T3.Color(),tint:new T3.Color(),pl:new T3.Color(),rain:new T3.Color()};
const tmpC=new T3.Color();
function zoneSet(i,now){zone=i;const z=ZONES[i];if(now)for(const k in zc)zc[k].set(z[k]||'#000')}
/* ---------- zakřivený svět: trať zatáčí a jde do kopců (posun vrcholů podle vzdálenosti) ---------- */
const uB={value:new T3.Vector2()},BND='float bd=min(max(0.,-mvPosition.z-9.),220.);mvPosition.xy+=uB*bd*bd;gl_Position=projectionMatrix*mvPosition;';
function bendC(sh){sh.uniforms.uB=uB;let v='uniform vec2 uB;\n'+sh.vertexShader;v=v.includes('#include <project_vertex>')?v.replace('#include <project_vertex>','#include <project_vertex>\n'+BND):v.replace('gl_Position = projectionMatrix * mvPosition;',BND);sh.vertexShader=v;const m=this;if(m&&m.userData&&m.userData.fx)m.userData.fx(sh)}
function bendAll(o){if(o==sky||o==xsky)return;if(o.material&&!o.userData.bd){o.userData.bd=1;if(!o.isSprite||1)o.frustumCulled=false;for(const m of[].concat(o.material))if(m.onBeforeCompile!==bendC){m.onBeforeCompile=bendC;m.needsUpdate=true}}for(const c of o.children)bendAll(c)}
/* ---------- okna: za každým je pokoj s hloubkou, který se natáčí podle kamery (interior mapping) ---------- */
const brT=new T3.TextureLoader().load('tb.webp');brT.wrapS=brT.wrapT=T3.RepeatWrapping;brT.anisotropy=8;const uRoom={value:1},uKick={value:0},uTm={value:0};
winMs.forEach((m,i)=>{m.customProgramCacheKey=()=>'room';m.userData.fx=sh=>{Object.assign(sh.uniforms,{uRoom,uKick,uTm,uSd:{value:i*17.3},uBr:{value:brT},uTi:{value:new T3.Color(['#c9b2a8','#8f97b4','#b89a78','#7f9a9a'][i])}});sh.vertexShader='varying vec3 rW,rN;varying float rY;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nrW=(modelMatrix*vec4(position,1.)).xyz;rY=position.y;rN=normal;');
 sh.fragmentShader='uniform float uRoom,uKick,uTm,uSd;uniform sampler2D uBr;uniform vec3 uTi;varying vec3 rW,rN;varying float rY;\nfloat rh(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}\n'+sh.fragmentShader.replace('#include <emissivemap_fragment>',`
 if(uRoom<.5){
 #include <emissivemap_fragment>
 }else if(abs(rN.y)<.5){bool sx=abs(rN.x)>.5;float a=sx?rW.z:rW.x;const vec3 D=vec3(3.7,3.6,3.8);vec2 g=vec2(a/D.x,(rY+87.)/D.y),id=floor(g),f=fract(g);id=mod(id+vec2(uSd,sx?3.:41.),211.);
  vec2 fw=fwidth(g);float far=smoothstep(.35,.9,max(fw.x,fw.y));{vec3 br=pow(texture2D(uBr,vec2(a,rY)/3.2).rgb,vec3(2.2))*.62;br*=uTi*uTi;float bd=smoothstep(.055,.045,abs(f.y-.03));br=mix(br,vec3(.16,.15,.155),bd);float pi=smoothstep(.055,.045,abs(f.x-.5+.5*sign(.5-f.x)));br*=1.+.35*pi;br*=1.-.55*smoothstep(.0,.10,f.y-.86)*(1.-bd);diffuseColor.rgb=br;}vec2 e0=vec2(.20,.20),e1=vec2(.80,.80);vec2 aa=fw*.7+.002;vec2 in2=smoothstep(e0-aa,e0+aa,f)*(1.-smoothstep(e1-aa,e1+aa,f));float win=in2.x*in2.y;float mul=1.-smoothstep(.012+aa.x,.0,abs(f.x-.5))*.0-(1.-smoothstep(.010,.010+aa.x,abs(f.x-.5)))*.85;
  vec3 V=normalize(rW-cameraPosition);vec3 N=sx?vec3(sign(rN.x),0.,0.):vec3(0.,0.,sign(rN.z));vec3 r=vec3(sx?V.z:V.x,V.y,max(.02,-dot(V,N)));vec3 p=vec3(f*D.xy,0.);
  vec3 t1=(step(0.,r)*D-p)/(r+sign(r)*1e-4+step(abs(r),vec3(0.))*1e-4);float t=min(t1.x,min(t1.y,t1.z));vec3 h=p+r*t;
  float k1=rh(id),k2=rh(id+7.7),k3=rh(id+19.1);float lit=step(.60,k1);vec3 warm=mix(vec3(1.,.72,.40),vec3(1.,.88,.66),k2);if(k3>.86)warm=mix(vec3(.75,.25,1.),vec3(.2,.6,1.),step(.93,k3))*(.55+1.1*uKick);else if(k3>.79)warm=vec3(.35,.55,1.)*(.5+.5*rh(vec2(floor(uTm*7.),id.x)));
  vec3 wall=mix(vec3(.50,.36,.27),vec3(.30,.34,.42),k3);vec3 c;if(t==t1.z){c=wall;vec2 q=h.xy/D.xy;float pic=step(abs(q.x-.3-k2*.4),.13)*step(abs(q.y-.62),.12);c=mix(c,vec3(k1,k2*.6,k3)*.9,pic);float sh2=step(q.y,.34)*step(abs(q.x-.35-k1*.3),.27);c=mix(c,vec3(.13,.09,.08)+.12*k2,sh2);}else if(t==t1.y)c=r.y>0.?vec3(.9):vec3(.20,.13,.10);else c=wall*.72;
  float l=1.15/(.55+.35*dot(h-vec3(D.x*.5,D.y*.95,D.z*.45),h-vec3(D.x*.5,D.y*.95,D.z*.45)));c*=l;if(t==t1.y&&r.y>0.)c+=1.6*(1.-smoothstep(.28,.42,length(h.xz-D.xz*vec2(.5,.45))));
  float tq=(1.1+k2)/r.z;vec2 q=(p+r*tq).xy;if(tq<t&&k2>.60){vec2 b=q-vec2(D.x*(.3+.4*k1),0.);float man=min(length(b-vec2(0.,1.62))-.17,max(abs(b.x)-.24,abs(b.y-.75)-.72));c*=smoothstep(-.02,.03,man)*.93+.07;}
  float cur=step(.86,k1)*smoothstep(.36,.34,min(f.x-e0.x,e1.x-f.x)+.1*sin(f.y*9.)*.05);c=mix(c,vec3(.42,.20,.16)*(.6+.4*sin(f.x*90.)),cur*.8);
  c*=warm*lit;c+=(1.-lit)*vec3(.018,.022,.04);float fr=pow(1.-clamp(r.z,0.,1.),4.);c+=vec3(.35,.12,.55)*fr*.30;
  c=mix(c,warm*lit*.55,far);totalEmissiveRadiance=c*mul*win*(emissive.r*2.7);diffuseColor.rgb*=mix(1.,.05,win);float sill=smoothstep(e0.y-.05,e0.y-.045,f.y)*(1.-smoothstep(e0.y-.005,e0.y,f.y))*step(e0.x-.04,f.x)*step(f.x,e1.x+.04);diffuseColor.rgb*=1.+sill*1.6;vec3 sg=mix(vec3(1.,.50,.22),mix(vec3(1.,.12,.28),vec3(.20,.40,1.),step(.5,rh(vec2(floor(a/11.),uSd)))),.55);float yy=rW.y;totalEmissiveRadiance+=diffuseColor.rgb*(sg*(3.0*exp(-yy*.24)+.16)+vec3(.10,.10,.20)*smoothstep(4.,26.,yy))*emissive*(1.+.5*uKick);}
 else totalEmissiveRadiance*=0.;`)}});
/* ---------- beat: město jako ekvalizér ---------- */
let an=null,kick=0,kAv=.4;const fq=new Uint8Array(256),EQ=new Float32Array(8);
function beat(dt){if(!an||!music){kick*=.9;for(let i=0;i<8;i++)EQ[i]*=.9;return}an.getByteFrequencyData(fq);const lo=(fq[1]+fq[2]+fq[3])/765;kAv+=(lo-kAv)*(1-Math.exp(-dt*1.6));const k=cl((lo-kAv)*5,0,1);kick=k>kick?k:kick*Math.exp(-dt*7);
 for(let i=0;i<8;i++){const a=Math.floor(Math.pow(1.85,i)),b=Math.max(a+1,Math.floor(Math.pow(1.85,i+1)));let q=0;for(let j=a;j<b&&j<256;j++)q+=fq[j];const v=Math.pow(q/(b-a)/255,1.6);EQ[i]=v>EQ[i]?lerp(EQ[i],v,.6):EQ[i]*Math.exp(-dt*4)}}
/* ---------- glitch: běh skrz Windows ---------- */
const XI=440,XO=650,XPZ={gr:'#ffffff',sk:'#ffffff',lp:'#ffffff',c:'#4aa0ff',fog:'#b4dcfb',hs:'#ffffff',hg:'#7fae5a',tint:'#ffffff',pl:'#ffffff',rain:'#ffffff',rs:5,ro:0};
let xp=false,xpG=null;const xsky=new T3.Group();xsky.visible=false;scene.add(xsky);
const bliss=(W,H,hz,hill)=>cnv(W,H,(c)=>{const r=rnd(8);let g=c.createLinearGradient(0,0,0,H*hz);g.addColorStop(0,'#1450c8');g.addColorStop(.6,'#4a97ee');g.addColorStop(1,'#c4e4fd');c.fillStyle=g;c.fillRect(0,0,W,H);
 for(let b=0;b<11;b++){const X=((b*.618)%1)*W,Y=H*hz*(.30+r()*.52),q=H*(.018+r()*.024);for(let i=0;i<80;i++){const u=r()*2-1,h=Math.pow(1-u*u,.6),x=X+u*q*4.4,y=Y-r()*h*q*1.7,s=q*(.25+h*.6),e=c.createRadialGradient(x,y,0,x,y,s);e.addColorStop(0,'rgba(255,255,255,.4)');e.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=e;c.fillRect(x-s,y-s,s*2,s*2)}}
 if(hill)for(const[a,o,c0,c1]of[[.05,1.5,'#5aa632','#2f7a18'],[.09,4.2,'#86cf45','#3c8c1c']]){c.beginPath();c.moveTo(0,H);for(let x=0;x<=W;x+=4)c.lineTo(x,H*(hz-.02+a*.2)-Math.sin(x/W*6.283*(hill>1?1:.5)+o)*H*a);c.lineTo(W,H);g=c.createLinearGradient(0,H*(hz-a),0,H);g.addColorStop(0,c0);g.addColorStop(1,c1);c.fillStyle=g;c.fill()}});
{const d=new T3.Mesh(new T3.SphereGeometry(440,48,24),MB({map:ctex(bliss(2048,1024,.52,2)),side:T3.BackSide,fog:false,depthWrite:false,toneMapped:false}));xsky.add(d)}
const xpWin=(seed)=>cnv(512,1024,(c,W,H)=>{const r=rnd(seed);c.fillStyle='#ece9d8';c.fillRect(0,0,W,H);const T=['Chyba','$lahoun.exe','Neodpovídá','Tento počítač','Trezor','Útěk.exe'],B=['Dolary nenalezeny.','Fakt chceš utíkat?','Policie připojena.','Disk $ je plný.','EP se nahrává…','Paměť došla.'];
 for(let y=6,k=0;y<H-20;y+=170,k++){const g=c.createLinearGradient(0,y,0,y+40);g.addColorStop(0,'#5a9cff');g.addColorStop(.2,'#1f5be0');g.addColorStop(1,'#1645b5');c.fillStyle='#0c3fb0';c.fillRect(6,y,W-12,160);c.fillStyle=g;c.fillRect(6,y,W-12,40);c.fillStyle='#ece9d8';c.fillRect(12,y+40,W-24,114);c.fillStyle='#fff';c.font='700 25px Tahoma,Verdana,sans-serif';c.textAlign='left';c.fillText(T[(seed+k)%6],20,y+29);
  c.fillStyle='#d2401b';c.fillRect(W-46,y+6,30,28);c.strokeStyle='#fff';c.lineWidth=4;c.strokeRect(W-46,y+6,30,28);c.beginPath();c.moveTo(W-38,y+13);c.lineTo(W-24,y+27);c.moveTo(W-24,y+13);c.lineTo(W-38,y+27);c.stroke();
  c.fillStyle=(k+seed)%3?'#d2240f':'#f2b80c';c.beginPath();c.arc(56,y+86,26,0,7);c.fill();c.fillStyle='#fff';c.font='900 38px Arial';c.textAlign='center';c.fillText((k+seed)%3?'×':'!',56,y+100);c.textAlign='left';c.fillStyle='#111';c.font='26px Tahoma,Verdana,sans-serif';c.fillText(B[(seed*2+k)%6],98,y+84);
  c.fillStyle='#fff';c.fillRect(W-150,y+106,120,38);c.strokeStyle='#1c3f7a';c.lineWidth=3;c.strokeRect(W-150,y+106,120,38);c.fillStyle='#111';c.textAlign='center';c.fillText('OK',W-90,y+134)}});
const barC=cnv(256,180,(c,W,H)=>{c.fillStyle='#245edc';c.fillRect(0,0,W,H);c.fillStyle='#5f98f7';c.fillRect(0,0,W,12);c.fillStyle='#3c9a35';c.fillRect(0,14,140,H-14);c.fillStyle='#fff';c.font='italic 900 54px "Trebuchet MS",Tahoma,sans-serif';c.fillText('start',10,112)});
const grC=cnv(512,512,(c,W,H)=>{const r=rnd(4);c.fillStyle='#4fa526';c.fillRect(0,0,W,H);for(let i=0;i<14000;i++){c.fillStyle=['#7cc84066','#2f7f1666','#9be05544'][r()*3|0];c.fillRect(r()*W,r()*H,1.5,4+r()*7)}const sx=W/GW;for(const L of[...LX,...OX]){const x0=(L+GW/2-1.15)*sx,w=2.3*sx;for(let k=0;k<4;k++){c.fillStyle='#ece9d8';c.fillRect(x0,k*H/4+18,w,24);c.fillStyle='#8f8a78';c.fillRect(x0,k*H/4+42,w,4)}}});
let XT=null;function xTex(){if(XT)return;XT={w:winMs.map((m,i)=>[m.map,ctex(xpWin(i+1),.62,.5)]),s:[shopMs.map(m=>m.map),ctex(barC)],g:[gT,ctex(grC,1,30)],p:[MB({map:ctex(bliss(1024,560,.72,1)),fog:false,toneMapped:false}),MB({map:ctex(cnv(1024,560,(c,W,H)=>{const r=rnd(9),g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#04020a');g.addColorStop(.7,'#4a2a08');g.addColorStop(1,'#120a04');c.fillStyle=g;c.fillRect(0,0,W,H);for(let i=0;i<26;i++){const w=40+r()*50,h=120+r()*260,x=i*41-20;if(Math.abs(x+w/2-W/2)<90)continue;c.fillStyle='#0d0812';c.fillRect(x,H-h,w,h);for(let y=H-h+10;y<H;y+=16)for(let q=x+6;q<x+w-6;q+=12)if(r()<.35){c.fillStyle='#ffcf7a';c.fillRect(q,y,6,8)}}c.fillStyle='#ffcf5a';c.fillRect(W/2-34,H-440,68,440);c.fillStyle='#5a3206';c.font='900 70px Arial';c.textAlign='center';c.fillText('$',W/2,H-340)})),fog:false,toneMapped:false})]}}
function xWarm(){if(XT)return;xTex();skins();(faceI.decode?faceI.decode().catch(()=>{}):Promise.resolve()).then(faceTex);for(const t of[...XT.w.map(w=>w[1]),XT.s[1],XT.g[1],...XT.p.map(m=>m.map),...SKIN.map(q=>q[2][0]),xsky.children[0].material.map])gl.initTexture(t)}
/* překážky a vlaky v převleku za Windows */
const ttl=(c,x,y,w,h,t)=>{const g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'#78a9fb');g.addColorStop(.2,'#1f5be0');g.addColorStop(1,'#1645b5');c.fillStyle=g;c.fillRect(x,y,w,h);c.fillStyle='#fff';c.font=`700 ${h*.6|0}px Tahoma,Verdana,sans-serif`;c.textAlign='left';c.textBaseline='middle';c.fillText(t,x+h*.35,y+h*.54);const q=h*.72,X=x+w-q-h*.14,Y=y+h*.14;c.fillStyle='#d2401b';c.fillRect(X,Y,q,q);c.strokeStyle='#fff';c.lineWidth=Math.max(2,h*.07);c.strokeRect(X,Y,q,q);c.beginPath();c.moveTo(X+q*.27,Y+q*.27);c.lineTo(X+q*.73,Y+q*.73);c.moveTo(X+q*.73,Y+q*.27);c.lineTo(X+q*.27,Y+q*.73);c.stroke()};
const SKIN=[];function skins(){const add=(m,cv,rx,ry)=>{const t=ctex(cv,rx||1,ry||1);SKIN.push([m,[m.map,m.emissiveMap],[t,t],[m.color.clone(),new T3.Color('#fff')],[m.emissiveIntensity,.38]])};
 add(stM,cnv(512,100,(c,W,H)=>ttl(c,0,0,W,H,'Chyba')));add(stopM,cnv(512,144,(c,W,H)=>{c.fillStyle='#ece9d8';c.fillRect(0,0,W,H);ttl(c,0,0,W,46,'$lahoun.exe');c.fillStyle='#d2240f';c.beginPath();c.arc(50,94,28,0,7);c.fill();c.fillStyle='#fff';c.font='900 40px Arial';c.textAlign='center';c.fillText('×',50,97);c.fillStyle='#111';c.font='32px Tahoma,Verdana,sans-serif';c.textAlign='left';c.fillText('Skrč se. Nebo ne.',96,96)}));
 const JB=['Kopíruji dolary…','Odesílám policii…','Stahuji EP…'];carMs.forEach((a,k)=>a.forEach((m,j)=>add(m,cnv(1024,288,(c,W,H)=>{c.fillStyle='#ece9d8';c.fillRect(0,0,W,H);ttl(c,0,0,W,62,JB[(k+j)%3]);c.fillStyle='#111';c.font='34px Tahoma,Verdana,sans-serif';c.textAlign='left';c.fillText('Zbývá: '+['3 roky','moc','900 m'][(k+j)%3],40,108);c.fillStyle='#fff';c.fillRect(40,146,W-80,70);c.strokeStyle='#777';c.lineWidth=4;c.strokeRect(40,146,W-80,70);const n=[17,9,23][(k+j)%3];for(let i=0;i<n;i++){const g=c.createLinearGradient(0,152,0,210);g.addColorStop(0,'#a8f09a');g.addColorStop(.5,'#35c22a');g.addColorStop(1,'#7be06c');c.fillStyle=g;c.fillRect(50+i*36,154,28,54)}c.strokeStyle='#1645b5';c.lineWidth=12;c.strokeRect(0,0,W,H)}))));
 frontMs.forEach((m,k)=>add(m,cnv(512,512,(c,W,H)=>{c.fillStyle='#ece9d8';c.fillRect(0,0,W,H);ttl(c,0,0,W,84,'Vlak.exe');c.fillStyle='#d2240f';c.beginPath();c.arc(W/2,220,86,0,7);c.fill();c.strokeStyle='#fff';c.lineWidth=24;c.beginPath();c.moveTo(W/2-36,184);c.lineTo(W/2+36,256);c.moveTo(W/2+36,184);c.lineTo(W/2-36,256);c.stroke();c.fillStyle='#111';c.font='700 46px Tahoma,Verdana,sans-serif';c.textAlign='center';c.fillText('Neodpovídá',W/2,366);c.fillStyle='#fff';c.fillRect(W/2-90,410,180,66);c.strokeStyle='#1c3f7a';c.lineWidth=5;c.strokeRect(W/2-90,410,180,66);c.fillStyle='#111';c.fillText('OK',W/2,446);c.strokeStyle='#1645b5';c.lineWidth=14;c.strokeRect(0,0,W,H)})));
 roofMs.forEach(m=>add(m,cnv(64,64,(c)=>{c.fillStyle='#2a62e2';c.fillRect(0,0,64,64);c.fillStyle='#5f98f7';c.fillRect(0,0,64,8)}),2,3))}
/* nákaza: poslední úsek počítače zčerná, zčervená a začne se dívat */
const XS=572,XPS={...XPZ,gr:'#6a1016',fog:'#3a0408',hs:'#ff5a50',hg:'#3a0204',pl:'#ff1020'};let sick=0,sickK=0,faceT=null,faceP=null;const faceI={};
function faceTex(){if(faceT)return;faceT=[0,1,2,3].map(i=>ctex(cnv(512,768,(c,W,H)=>{const r=rnd(60+i);c.fillStyle='#080203';c.fillRect(0,0,W,H);if(0){c.drawImage(faceI,0,0,900,1125,0,64,W,H-64);c.globalCompositeOperation='multiply';c.fillStyle='#ff3a2a';c.fillRect(0,64,W,H);c.globalCompositeOperation='source-over'}else{c.fillStyle='#ff1a22';c.font='900 64px "Permanent Marker",Impact';for(let y=140;y<H;y+=74)c.fillText(['$$$$$$$$$$','UTÍKEJ UTÍKEJ','VIDÍM TĚ','0x000$LAHOUN','NEZAVÍREJ MĚ'][r()*5|0],10-r()*60,y)}
  for(let k=0;k<26;k++){const y=64+r()*(H-90),h=3+r()*22;c.drawImage(c.canvas,0,y,W,h,(r()-.5)*110,y,W,h)}ttl(c,0,0,W,64,'virus.exe')}),.4,.5));
 faceP=MB({map:ctex(cnv(1024,672,(c,W,H)=>{if(faceI.naturalWidth)c.drawImage(faceI,60,190,780,512,0,0,W,H)})),fog:false,toneMapped:false});for(const t of[...faceT,faceP.map])gl.initTexture(t)}
/* obří kurzor, který překážky vykliká */
const curS=new T3.Sprite(new T3.SpriteMaterial({map:ctex(cnv(256,384,(c)=>{c.beginPath();c.moveTo(14,10);c.lineTo(14,290);c.lineTo(80,228);c.lineTo(126,342);c.lineTo(178,320);c.lineTo(132,210);c.lineTo(222,206);c.closePath();c.fillStyle='#fff';c.shadowColor='#0008';c.shadowBlur=16;c.shadowOffsetX=8;c.fill();c.shadowColor='#0000';c.lineWidth=16;c.lineJoin='round';c.strokeStyle='#0a0a0a';c.stroke()})),transparent:true,depthWrite:false,fog:false,toneMapped:false}));curS.center.set(.06,.97);curS.visible=false;scene.add(curS);let curO=null,curT=9,cuX=null,cuY=null,glK=1;const DRP=.72;
const ringM=MB({color:'#fff',transparent:true,opacity:0,depthWrite:false,fog:false,side:T3.DoubleSide}),ring=new T3.Mesh(new T3.RingGeometry(.82,1,40),ringM);ring.rotation.x=-Math.PI/2;ring.visible=false;scene.add(ring);
function mkPort(z,into){xTex();const g=new T3.Group(),bl=MB({color:'#1f5be0',fog:false}),f=(w,h,x,y,m,d=.6)=>{const q=new T3.Mesh(new T3.BoxGeometry(w,h,d),m);q.position.set(x,y,0);g.add(q);return q};f(.5,13,-10.1,6.5,bl);f(.5,13,10.1,6.5,bl);
 const tc=ctex(cnv(1024,96,(c,W,H)=>{const q=c.createLinearGradient(0,0,0,H);q.addColorStop(0,'#78a9fb');q.addColorStop(.2,'#1f5be0');q.addColorStop(1,'#1645b5');c.fillStyle=q;c.fillRect(0,0,W,H);c.fillStyle='#fff';c.font='700 54px Tahoma,Verdana,sans-serif';c.fillText(into?'$lahoun.exe':'město.exe',30,68);c.fillStyle='#d2401b';c.fillRect(W-90,12,72,72);c.strokeStyle='#fff';c.lineWidth=7;c.strokeRect(W-90,12,72,72);c.beginPath();c.moveTo(W-70,32);c.lineTo(W-38,64);c.moveTo(W-38,32);c.lineTo(W-70,64);c.stroke()}));
 f(20.7,1.95,0,13.9,MB({map:tc,fog:false,toneMapped:false}),.7);const pn=new T3.Mesh(new T3.PlaneGeometry(19.8,13),XT.p[into?0:1]);pn.position.set(0,6.5,0);g.add(pn);g.position.z=z;g.userData={into};scene.add(g);return g}
function world(x){if(x==xp)return;xp=x;xTex();const k=x?1:0;winMs.forEach((m,i)=>{m.map=m.emissiveMap=XT.w[i][k]});for(const[m,a,b,c,e]of SKIN){m.map=k?b[0]:a[0];m.emissiveMap=k?b[1]:a[1];m.color.copy(c[k]);m.emissiveIntensity=e[k];m.needsUpdate=true}sick=0;sickK=0;xsky.children[0].material.color.set('#fff');curS.visible=ring.visible=false;curO=null;{const C=$$('rcur');if(C)C.hidden=true}shopMs.forEach((m,i)=>{m.map=m.emissiveMap=k?XT.s[1]:XT.s[0][i]});ground.material.map=XT.g[k];ground.material.metalness=x?0:.2;ground.material.roughness=x?1:.6;wet.material.color.set(x?'#3f8f1e':'#0a0709');wet.material.metalness=x?0:.6;wet.material.roughness=x?1:.22;roofM.color.set(x?'#245edc':'#141018');bladeMs.forEach(m=>m.visible=!x);
 sky.visible=!x;xsky.visible=x;glassM.visible=!x;if(x)gates.forEach(g=>g.visible=false);lamps.forEach(l=>l.visible=!x);bank.userData.nt.forEach(m=>m.visible=!x);scene.fog.near=x?55:30;scene.fog.far=x?175:150;const z=x?XPZ:ZONES[zone];for(const q in zc)zc[q].set(z[q]);hemi.intensity=x?.55:.42;moon.intensity=x?.95:.55;moon.color.set(x?'#fff6de':'#b8c4ff')}
function crossP(into){world(into);const f=$$('rfl');f.style.background=into?'#dff0ff':'#1a0a20';f.animate([{opacity:1},{opacity:0}],{duration:420,easing:'ease-out'});if(!calm$){sec.classList.add('glx');setTimeout(()=>sec.classList.remove('glx'),420);shake=.5}
 window.noise?.(.35,.4,2600);[0,.05,.1,.15].forEach((d,i)=>window.tone?.([1400,300,1900,180][i],d,.05,'square',.12));if(into)[659,988,784,1319].forEach((q,i)=>window.tone?.(q,.25+i*.13,.7,'triangle',.12));navigator.vibrate?.([20,20,60])}
/* ---------- stav ---------- */
let who=-1,st='off',pz=0,px=0,lane=1,py=0,vy=0,duck=0,dist=0,spd=0,lives=3,inv=0,coinsN=0,mult=0,stun=0,nextRow=0,ending=0,t0=0,fr=0,trainN=0,lastT=0,music=null,mGain=null,mF=null,raf=0,hintT=0,gateZ=-120,shake=0,cineT=0,sq=1,wasAir=false,bankZ=-1e9,baseF=60,heliOn=false,slowT=0,calm$=matchMedia('(prefers-reduced-motion:reduce)').matches,slT=0,camS=0,hero=0,tries=0,shield=false,combo=0,comboT=0,stat={hits:0,near:0,combo:0,t:0},fromL=1,laneT=0,slid=false,shH=5.6,slowK=1,perfN=0,perfT=0,gY=0,camY=0,boots=0,mag=0;
function hud(){$$('rlv').innerHTML=[0,1,2].map(i=>`<i class="${i<lives?'':'x'}">$</i>`).join('');}
function setHero(){HERO.forEach(h=>h.visible=false);pMesh=HERO[who]}
function clear(){if(xp)world(false);if(xpG){scene.remove(xpG);xpG=null}uB.value.set(0,0);if(tunnel){scene.remove(tunnel);tunnel=null}tunNext=150;for(const o of obs)scene.remove(o.mesh);obs.length=0;for(const b of bgT)scene.remove(b.g);bgT=[];for(const p of pick$)scene.remove(p.mesh);pick$.length=0;coins.length=0;for(const b of blds)scene.remove(b);blds.length=0;bz=[12,12];lamps.forEach((l,i)=>l.position.z=-i*13);
 for(let i=0;i<NC;i++){dmy.position.set(0,-50,0);dmy.scale.setScalar(0);dmy.updateMatrix();coinI.setMatrixAt(i,dmy.matrix)}coinI.instanceMatrix.needsUpdate=true}
function addCoins(lane,z,n,arc,y0=0,gap=2.2){for(let i=0;i<n;i++){const zz=z-i*gap;let y=.9+y0;if(arc){const u=i/(n-1);y=.9+y0+2.0*Math.sin(u*Math.PI)}coins.push({x:LX[lane],y,z:zz,on:true})}}
function rampCoins(l,z,len){const n=Math.floor(RL/1.6);for(let i=1;i<=n;i++){const zz=z-i*1.6;coins.push({x:LX[l],y:ROOF*(i*1.6)/RL+.9,z:zz,on:true})}addCoins(l,z-RL-1,Math.floor((len-RL-2)/2.2),false,ROOF)}

/* generátor řad: vždy zůstane cesta */
const busy=[1e9,1e9,1e9];// z, za kterým je kolej volná (směrem k hráči větší z)
function obsT(d){const r=R();if(r<(zone==1?.65:.3+.15*d))return['lzLow','lzHigh','lzMove'][R()*(d>.25?3:2)|0];return R()<.5?'low':'high'}
let mv=null,mvCd=0;
function oncoming(z,free,d){const L=free[R()*free.length|0],z0=z-78,n=1+(R()<.55?1:0)+(R()<.35*d?1:0),v=11+R()*4+5*d;
 if(z0-n*9.2-12<-BANK+dist0()+60)return false;const o=mk('train',L,z0,{n,c:R()*3|0,v});o.on$=true;o.wait=true;busy[L]=z0-o.len-5;mv={l:L,end:z0-o.len};return true}
const dist0=()=>pz+dist;// posun mezi vzdáleností a souřadnicí
function row(z){const d=cl(dist/BANK,0,1);let r=R();
 {const f=[0,1,2].filter(l=>busy[l]>z+2);if(f.length>=2&&--mvCd<0&&R()<.5+.3*d&&oncoming(z,f,d))mvCd=R()<.35+.3*d?1:3}if(zone==2&&R()<.45)r=R()*.34;if(zone==3&&R()<.25){const l=[0,1,2].filter(l=>busy[l]>z+2);for(const q of l)addCoins(q,z,7);return 14}
 const free=[0,1,2].filter(l=>busy[l]>z+2);
 if(free.length<3){if(!free.length)return 10;
  if(free.length==2&&R()<.5){const far=mv&&z>mv.end&&mv.l!=1?2-mv.l:-1,a=free.includes(far)?far:free[R()*2|0],b=free.find(x=>x!=a);const rp=R()<.4;const o=mk('train',a,z,{n:1+(R()*3|0),c:R()*3|0,ramp:rp});if(rp)rampCoins(a,z,o.len);busy[a]=z-o.len-4;if(R()<.5){const t=R()<.5?'low':'high';mk(t,b,z-4);if(t=='low')addCoins(b,z,5,true)}else addCoins(b,z,6);return 12}
  if(free.length==2){const a=free[R()*2|0],b=free.find(x=>x!=a);const t=obsT(d);mk(t,a,z);if(t=='low'||t=='lzLow')addCoins(a,z+4,5,true);addCoins(b,z+3,5);if(R()<.35){const t2=R()<.5?'low':'high';mk(t2,b,z-9)}return 12}
  const l=free[0];if(R()<.6){mk(obsT(d),l,z);addCoins(l,z-3,4)}else addCoins(l,z,6);return 11}
 const C=()=>R()*3|0,rl=()=>free[R()*3|0];
 const pk=()=>{const q=R();return q<.36?'bag':q<.64?'boots':q<.9?'mag':'life'};
 // 1) vlak s rampou: vyběhni na střechu
 if(r<.24){const l=rl(),n=2+(R()<.5?1:0)+(R()<.3*d?1:0);const o=mk('train',l,z,{n,c:C(),ramp:1});rampCoins(l,z,o.len);if(R()<.35)bonus(pk(),l,z-o.len+6,ROOF);busy[l]=z-o.len-4;
  const ot=[0,1,2].filter(x=>x!=l);if(R()<.55+.3*d){const l2=ot[R()*2|0];const o2=mk('train',l2,z-RL-R()*6,{n:Math.max(1,n-1+(R()<.5?1:0)),c:C()});busy[l2]=o2.z-o2.len-6}
  return 14}
 // 2) depo: všechny tři koleje, jedna s rampou
 if(r<.34&&d>.25){const lr=rl();let L=0;for(const l of[0,1,2]){const n=2+(R()<.5?1:0);const o=mk('train',l,z-(l==lr?0:RL+R()*4),{n,c:C(),ramp:l==lr});if(l==lr)rampCoins(l,z,o.len);busy[l]=o.z-o.len-4;L=Math.max(L,z-o.z+o.len)}return 16}
 // 2b) laserová stěna: dvě koleje lasery, třetí volná s mincemi
 if(r<.42&&d>.15){const ls=[0,1,2].sort(()=>R()-.5);const ty=['lzLow','lzHigh','lzMove'][R()*3|0];for(const l of ls.slice(0,2))mk(ty,l,z);if(R()<.5)mk(obsT(d),ls[2],z-7);addCoins(ls[2],z+3,6);snd.alarm&&0;return 14}
 // 3) dva vlaky vedle sebe, třetí kolej se zátarasem
 if(r<.5){const ls=[0,1,2].sort(()=>R()-.5);let L=0;for(const l of ls.slice(0,2)){const o=mk('train',l,z-R()*8,{n:1+(R()<.5?1:0),c:C()});busy[l]=o.z-o.len-6;L=Math.max(L,o.len)}
  const l3=ls[2];if(R()<.6){const t=R()<.5?'low':'high';mk(t,l3,z-4);if(t=='low')addCoins(l3,z,5,true);else addCoins(l3,z+2,6)}else addCoins(l3,z,7);return 12}
 // 5) zátarasy
 if(r<.8){const k=R()<.25+.35*d?2:1;const ls=[0,1,2].sort(()=>R()-.5).slice(0,k);for(const l of ls){const t=obsT(d);mk(t,l,z);if((t=='low'||t=='lzLow')&&R()<.6)addCoins(l,z+4,5,true)}
  const o=[0,1,2].filter(x=>!ls.includes(x));addCoins(o[0],z+2,5);if(R()<.2)bonus(pk(),o[o.length-1],z-8);return 18}
 if(r<.88&&d>.3){const l=rl();mk('cop',l,z);busy[l]=z-6;const o=[0,1,2].filter(x=>x!=l);addCoins(o[R()*2|0],z,5);return 16}
 if(r<.94){bonus(pk(),rl(),z);return 12}
 addCoins(rl(),z,9);return 20}

/* ---------- zvuky ---------- */
const snd={
 coin(){window.tone?.(1318+R()*40,0,.08,'square',.06);window.tone?.(1976,.05,.12,'square',.05)},
 jump(){window.tone?.(320,0,.18,'triangle',.18,640)},
 duck(){window.noise?.(.15,.3,700)},
 swipe(){window.noise?.(.09,.25,2200)},
 zap(){window.tone?.(1800,0,.25,'sawtooth',.18,200);window.noise?.(.2,.4,3000)},
 hit(){window.tone?.(90,0,.35,'sawtooth',.35,40);window.noise?.(.35,.6,500)},
 bump(){window.tone?.(160,0,.12,'square',.2,90)},
 bag(){[784,988,1175,1568].forEach((f,i)=>window.tone?.(f,i*.06,.2,'triangle',.18))},
 siren(){for(let i=0;i<4;i++){window.tone?.(700,i*.5,.25,'sawtooth',.06,1000);window.tone?.(1000,i*.5+.25,.25,'sawtooth',.06,700)}}};
async function musicOn(){try{window.wake?.();if(typeof ac=='undefined'||!ac)return;const b=await(window.__beat||(window.__beat=fetch('beat_run.mp3').then(r=>r.arrayBuffer()).then(a=>new Promise((y,n)=>ac.decodeAudioData(a,y,n)))));if(st!='run'&&st!='intro'&&st!='cine'&&st!='sel'&&st!='end')return;musicOff();const s=ac.createBufferSource();s.buffer=b;s.loop=true;
 mF=ac.createBiquadFilter();mF.type='lowpass';mF.frequency.value=18000;mGain=ac.createGain();mGain.gain.value=0;s.connect(mF).connect(mGain).connect(out);an=ac.createAnalyser();an.fftSize=512;an.smoothingTimeConstant=.55;mF.connect(an);s.start();mGain.gain.linearRampToValueAtTime(.8,ac.currentTime+1.2);music=s}catch{}}
function musicOff(){try{if(music){const m=music,g=mGain;g.gain.cancelScheduledValues(ac.currentTime);g.gain.setValueAtTime(g.gain.value,ac.currentTime);g.gain.linearRampToValueAtTime(0,ac.currentTime+.4);setTimeout(()=>{try{m.stop()}catch{}},450)}}catch{}music=null}
function muffle(on){try{mF&&mF.frequency.setTargetAtTime(on?600:18000,ac.currentTime,.08)}catch{}}

/* ---------- ovládání ---------- */
function act(a){if(st=='cine'){cineT=99;return}if(st=='run'&&ending){if(a=='d'&&!slid&&BANK-dist<14){slid=true;slT=0;copHold=0;copD=12;spd=15;duck=9;$$('rdn').classList.remove('on');snd.duck();window.noise?.(1.1,.4,500);window.tone?.(300,0,1.1,'sawtooth',.08,60);navigator.vibrate?.([20,20,120])}return}if(st!='run')return;hintT=0;$$('rhi').classList.remove('on');
 if(a=='l'||a=='r'){const nl=cl(lane+(a=='l'?-1:1),0,2);if(nl==lane){snd.bump();shake=.25;return}
  // náraz z boku do vlaku
  const tg=gyAt(LX[nl],pz),blocked=tg>py+.55||obs.some(o=>o.lane==nl&&o.type=='train'&&py<ROOF-.4&&pz<o.z+.6&&pz>o.z-o.len-.4&&!(o.ramp&&pz>o.z-o.ramp));if(blocked){snd.bump();shake=.35;navigator.vibrate?.(30);return}
  fromL=lane;laneT=performance.now();lane=nl;snd.swipe()}
 else if(a=='u'){if(py<=gY+.08){vy=boots>0?14.2:9.6;duck=0;sq=1.25;puff(3,px,gY,pz,.8);snd.jump();if(boots>0)window.tone?.(520,0,.3,'triangle',.15,1400)}}
 else if(a=='d'){if(py>gY+.05)vy=-24;duck=.75;snd.duck()}}
addEventListener('keydown',e=>{if(sec.hidden)return;const k={ArrowLeft:'l',KeyA:'l',ArrowRight:'r',KeyD:'r',ArrowUp:'u',KeyW:'u',Space:'u',ArrowDown:'d',KeyS:'d'}[e.code];
 if(st=='sel'){if(e.code=='ArrowLeft')pick((who+2)%3);if(e.code=='ArrowRight')pick((who+1)%3);if(e.code=='Enter'&&who>=0)start();return}if(k){e.preventDefault();act(k)}});
let tx=0,ty=0,tt=0,tid=null,used=false;
cv.addEventListener('pointerdown',e=>{tid=e.pointerId;tx=e.clientX;ty=e.clientY;tt=performance.now();used=false});
cv.addEventListener('pointermove',e=>{if(e.pointerId!==tid||used)return;const dx=e.clientX-tx,dy=e.clientY-ty,m=Math.max(18,Math.min(innerWidth,innerHeight)*.045);
 if(Math.abs(dx)>m||Math.abs(dy)>m){used=true;act(Math.abs(dx)>Math.abs(dy)?(dx<0?'l':'r'):(dy<0?'u':'d'))}});
cv.addEventListener('pointerup',e=>{if(e.pointerId!==tid)return;tid=null;if(!used&&performance.now()-tt<250){/* klepnutí = skok */act('u')}});

/* ---------- výběr postavy ---------- */
function pick(i){if(who!=i)clk();if(!music&&!pickM){pickM=true;musicOn()}who=i;document.querySelectorAll('#rcards .cd').forEach((b,k)=>b.classList.toggle('on',k==i));$$('rgo').disabled=false;
 [523,659,784].forEach((f,k)=>window.tone?.(f*(1+i*.12),k*.05,.15,'triangle',.12));setHero();SEL&&SEL.pick(i);const h=document.querySelector('#rsel h1');h.textContent=CH[i].n;h.style.color='#fff';h.animate([{transform:'scale(1.5)',opacity:0},{transform:'none',opacity:1}],{duration:260,easing:'cubic-bezier(.2,1.3,.4,1)'})}
$$('rgo').onclick=()=>{if(who>=0)start()};
$$('rre').onclick=()=>{clk();$$('rov').classList.remove('on');start()};
$$("rnx").onclick=()=>{clk();close();window.show?.('plocha')};

/* výběr postavy: tři živé modely, tažením se točí */
let pickM=false;let SEL=null;function selInit(){if(SEL)return;const box=$$('rcards'),g=new T3.WebGLRenderer({antialias:true,alpha:true});g.setPixelRatio(Math.min(2,devicePixelRatio||1));g.outputEncoding=T3.sRGBEncoding;g.toneMapping=T3.ACESFilmicToneMapping;g.toneMappingExposure=1.1;
 const cv2=g.domElement;cv2.className='r3';box.append(cv2);const s=new T3.Scene(),c=new T3.PerspectiveCamera(20,1,1,60);s.add(new T3.HemisphereLight('#ffe8e0','#40101a',.75));const k=new T3.DirectionalLight('#fff0dc',1.5);k.position.set(2,5,6);s.add(k);const rm=new T3.DirectionalLight('#ff2a3a',2.2);rm.position.set(-4,3,-5);s.add(rm);const rb=new T3.DirectionalLight('#3a6aff',1.4);rb.position.set(5,2,-4);s.add(rb);
 const M=CH.map(q=>{const m=Char3D.make(q.s,.05);m.userData={r:0,v:0,k:0};s.add(m);const d=new T3.Mesh(new T3.CylinderGeometry(.95,1.05,.12,40),new T3.MeshStandardMaterial({color:'#1a1014',roughness:.4,metalness:.6}));m.userData.d=d;s.add(d);const h=new T3.Mesh(new T3.TorusGeometry(1,.025,8,48),new T3.MeshBasicMaterial({color:q.c,toneMapped:false}));h.rotation.x=Math.PI/2;m.userData.h=h;s.add(h);return m});
 const gf=new T3.Group();gf.visible=false;s.add(gf);{const fl=new T3.Mesh(new T3.CylinderGeometry(3.1,3.3,.16,72),new T3.MeshStandardMaterial({color:'#e0a52c',roughness:.3,metalness:.55,emissive:'#4a2a00'}));fl.position.y=-.1;gf.add(fl);const rg=new T3.Mesh(new T3.TorusGeometry(3.12,.05,8,90),new T3.MeshBasicMaterial({color:'#ffe7a0',toneMapped:false}));rg.rotation.x=Math.PI/2;gf.add(rg)}
 const RN=54,rc=new T3.InstancedMesh(new T3.CylinderGeometry(.13,.13,.03,20),new T3.MeshStandardMaterial({color:'#ffc93c',roughness:.25,metalness:.5,emissive:'#7a4800',emissiveIntensity:.6}),RN),dm=new T3.Object3D(),rs=[...Array(RN)].map(()=>[(R()-.5)*9,R()*6,-2.4+R()*3.6,1.6+R()*1.6,R()*9]);gf.add(rc);
 /* nový výběr: místnost z Blenderu; stejné plátno pak slouží i výhře */
 const PK=window.Pick3&&Pick3.make(g,CH),pb=document.createElement('div');if(PK){pb.id='rp3';$$('rsel').prepend(pb);pb.append(cv2,PK.el);$$('rsel').classList.add('p3');g.shadowMap.enabled=true;g.shadowMap.type=T3.PCFSoftShadowMap;s.traverse(o=>o.castShadow=false);let d=null;pb.onpointerdown=e=>{pb.setPointerCapture(e.pointerId);d={x:e.clientX,x0:e.clientX,t:e.timeStamp,m:0,v:0}};pb.onpointermove=e=>{if(!d)return;if(!d.m&&Math.abs(e.clientX-d.x0)<8)return;d.m=1;PK.drag(1);const dx=(e.clientX-d.x)*.012;d.v=d.v*.5+dx/Math.max(1,e.timeStamp-d.t)*500;PK.turn(dx,0);d.x=e.clientX;d.t=e.timeStamp};pb.onpointerup=pb.onpointercancel=e=>{const q=d;d=null;PK.drag(0);if(!q)return;if(q.m){PK.turn(0,q.v);return}if(e.type!='pointerup')return;const i=PK.hit(e.clientX-pb.getBoundingClientRect().left);if(i!=who)pick(i)}}
 let W=0,H=0,last=0,on=false,dr=null,wn=false;const fitS=()=>{const bx=wn?$$('rws'):PK?pb:box,w=bx.clientWidth,h=bx.clientHeight-(wn||PK?0:34);if(!w||w==W&&h==H)return;W=w;H=h;g.setSize(w,h);c.aspect=w/h;c.updateProjectionMatrix()};
 function f(t){if(!on)return;requestAnimationFrame(f);const dt=Math.max(0,Math.min(.05,(t-last)/1000));last=t;fitS();if(!W)return;
  if(wn){const T=Math.tan(Math.PI/18),need=Math.max(5.1/2/T,6.3/2/T/(W/H));c.position.set(Math.sin(t/2600)*2.2,2.9,need);c.lookAt(0,2.02,0);M.forEach((m,i)=>{const j=(i-who+3)%3,x=j==0?0:j==1?2:-2,b=Math.abs(Math.sin(t/1500*Math.PI*2));m.userData.d.visible=m.userData.h.visible=false;m.position.set(x,0,j?-.75:.7);m.scale.setScalar(j?.92:1.08);m.rotation.y=j?-x*.14:Math.sin(t/900)*.25;m.micOn=j?0:1;m.pose(...(j?Char3D.dance(CH[i].s,t):['mc',t/1000*1.5]),dt,10);m.mesh.material.color.setScalar(j?.86:1.05)});
   rs.forEach((q,i)=>{q[1]-=q[3]*dt;if(q[1]<-.1)q[1]=5.6+R();dm.position.set(q[0],q[1],q[2]);dm.rotation.set(t/300+q[4],q[4],t/420);dm.updateMatrix();rc.setMatrixAt(i,dm.matrix)});rc.instanceMatrix.needsUpdate=true;g.render(s,c);return}
  if(PK){const h1=$$('rsel').querySelector('h1').getBoundingClientRect(),bt=$$('rgo').getBoundingClientRect(),r=pb.getBoundingClientRect();PK.frame(t,dt,W,H,Math.max(0,h1.bottom-r.top)+8,Math.max(0,r.bottom-bt.top)+12);return}
  const cs=[...box.querySelectorAll('.cd')],T=Math.tan(Math.PI/18),need=Math.max(4.9/2/T,1.72/2/T/(cs[0].offsetWidth/H)),cy=T*need-.42;c.position.set(0,cy+.55,need);c.lookAt(0,cy,0);const pw=2*T*need/H;
  M.forEach((m,i)=>{const u=m.userData,x=(cs[i].offsetLeft+cs[i].offsetWidth/2-W/2)*pw,a=i==who;u.k+=((a?1:0)-u.k)*(1-Math.exp(-dt*9));if(dr&&dr.i==i)u.r=dr.r;else{u.r+=u.v*dt;u.v*=Math.exp(-dt*2.2);if(Math.abs(u.v)<.4)u.r+=-Math.atan2(Math.sin(u.r),Math.cos(u.r))*(1-Math.exp(-dt*2.5))}
   m.position.set(x,.12*u.k,u.k*.6-.2);m.scale.setScalar(.9+.17*u.k);m.rotation.y=u.r-x*.05;m.micOn=0;m.pose(...(a?Char3D.dance(CH[i].s,t):[i==0?'cross':'idle',t/1000+i*1.7]),dt,a?20:9);m.mesh.material.color.setScalar(who<0?.9:.42+.58*u.k);u.d.position.set(x,-.07+.12*u.k,m.position.z);u.h.position.set(x,.12*u.k,m.position.z);u.h.material.color.set(CH[i].c).multiplyScalar(.15+.85*u.k)});g.render(s,c)}
 box.querySelectorAll('.cd').forEach((b,i)=>{b.style.touchAction='none';b.addEventListener('pointerdown',e=>{b.setPointerCapture(e.pointerId);if(who!=i)pick(i);const u=M[i].userData;u.v=0;dr={i,x:e.clientX,r0:u.r,r:u.r,lx:e.clientX,lt:e.timeStamp}});b.addEventListener('pointermove',e=>{if(!dr||dr.i!=i)return;dr.r=dr.r0+(e.clientX-dr.x)*.013;const d=Math.max(1,e.timeStamp-dr.lt);M[i].userData.v=M[i].userData.v*.5+(e.clientX-dr.lx)*.013/d*500;dr.lx=e.clientX;dr.lt=e.timeStamp});const up=()=>dr=null;b.addEventListener('pointerup',up);b.addEventListener('pointercancel',up)});
 SEL={win(){wn=true;gf.visible=true;$$('rws').append(cv2);W=0;SEL.start()},home(){if(!wn)return;wn=false;gf.visible=false;PK?pb.prepend(cv2):box.append(cv2);W=0;M.forEach(m=>m.userData.d.visible=m.userData.h.visible=true)},reset(){PK&&PK.reset()},pk:PK,pick(i){if(PK){PK.pick(i);return}if(!dr)M[i].userData.v=13},start(){if(on)return;on=true;last=performance.now();requestAnimationFrame(f)},stop(){setTimeout(()=>{if(st!='sel')on=false},500)}}}
function open(){tries=0;pickM=false;sec.hidden=false;st='sel';sec.classList.remove('live');$$('rsel').classList.remove('out');$$('rov').classList.remove('on');who=-1;document.querySelectorAll('#rcards .cd').forEach(b=>b.classList.remove('on'));$$('rgo').disabled=true;
 clear();pz=0;px=0;py=0;lane=1;dist=0;pMesh.visible=false;shadow.visible=false;size();selInit();SEL.home();SEL.reset();{const h=document.querySelector('#rsel h1');h.textContent='VYBER SI';h.style.color=''}SEL.start();if(!raf)raf=requestAnimationFrame(loop);window.wake?.()}
function close(){st='off';SEL&&SEL.stop();$$('ral').classList.remove('on');sec.classList.remove('film');$$('rwin').classList.remove('on');musicOff();sec.hidden=true;cancelAnimationFrame(raf);raf=0}
function start(){window.wake?.();try{P.who=[CH[who].n,CH[who].s];save()}catch{}clear();$$('rsel').classList.add('out');pz=0;px=0;py=0;vy=0;lane=1;duck=0;dist=0;spd=0;lives=3;inv=0;coinsN=0;mult=0;stun=0;ending=0;trainN=0;boots=0;mag=0;gY=0;camY=0;bgNext=3;shield=false;stat={hits:0,near:0,combo:0,t:0};slid=false;slowK=1;fromL=1;laneT=0;setShut(5.7);$$('rwin').classList.remove('on');$$('rdn').classList.remove('on');nextRow=-60;busy.fill(1e9);gateZ=-150;sq=1;
 xWarm();gates.forEach(g=>g.visible=false);bank.visible=true;pMesh.visible=true;shadow.visible=true;setHero();pMesh.visible=true;SEL&&SEL.stop();hud();$$('rco').textContent=0;$$('rmu').hidden=true;
 nextRow=-45;while(nextRow>-170){const L=row(nextRow);nextRow-=Math.max(9,L)+9+R()*4}
 zoneSet(0,true);cineT=0;copD=3;copHold=6;copX=0;catX=0;mv=null;mvCd=1;warn.userData.o=null;slowT=0;camS=0;t0=performance.now();musicOn();

 if(tries++||calm$){st='intro';whistle();countdown();return}
 st='cine';cineS=0;sec.classList.add('film');title('HLEDANÝ',CH[who].n,'',1500);$$('rcop').classList.add('on');snd.siren();window.tone?.(55,0,1.6,'sine',.5,40);window.noise?.(.5,.4,200)}
function title(a,b,c,ms){const e=$$('rti');e.children[0].textContent=a;e.children[1].textContent=b;e.children[2].textContent=c;e.animate([{opacity:0,transform:'scale(1.25)',filter:'blur(8px)'},{opacity:1,transform:'scale(1)',filter:'blur(0)',offset:.12},{opacity:1,transform:'scale(1.04)',offset:.86},{opacity:0,transform:'scale(1.06)'}],{duration:ms,easing:'ease-out'})}
let cineS=0,slam=false;
async function countdown(){const b=$$('rbig');for(const t of['3','2','1','JEĎ!']){if(st!='intro'&&st!='run')return;b.textContent=t;b.animate([{opacity:0,transform:'scale(2)'},{opacity:1,transform:'scale(1)',offset:.3},{opacity:0,transform:'scale(.8)'}],{duration:t.length>1?700:620,easing:'ease-out'});window.tone?.(t.length>1?1046:523,0,.18,'square',.12);await new Promise(r=>setTimeout(r,t.length>1?250:620))}
 if(st=='intro'){st='run';sec.classList.add('live');hintT=3.5;$$('rhi').classList.add('on')}}

/* houkačka a výstraha na koleji, po které jede vlak proti tobě */
let beepT=0;function horn(){for(const f of[311,370,466])window.tone?.(f,0,.75,'sawtooth',.05,f*.97)}
const warnT=ctex(cnv(128,128,(c)=>{c.beginPath();c.moveTo(64,8);c.lineTo(122,112);c.lineTo(6,112);c.closePath();c.fillStyle='#ffc21a';c.strokeStyle='#1a0c00';c.lineWidth=8;c.lineJoin='round';c.fill();c.stroke();c.fillStyle='#1a0c00';c.font='900 78px Arial';c.textAlign='center';c.fillText('!',64,102)}));
const warn=new T3.Sprite(new T3.SpriteMaterial({map:warnT,transparent:true,depthTest:false,depthWrite:false,fog:false}));warn.visible=false;scene.add(warn);
/* vyskakovací hlášky, kombo a těsné minutí */
function addC(n){coinsN+=n;$$('rco').textContent=coinsN}
function near(big){stat.near++;addC(big?10:3);if(big&&!calm$){slowT=.42;shake=.5}window.tone?.(900,0,.14,'triangle',.16,1700);window.noise?.(.18,.3,2600)}
function lose(o){
 stat.hits++;o.hit=true;lives--;copNear(3.2);puff(8,px,.6,pz,2);hud();snd.hit();navigator.vibrate?.([60,40,120]);shake=.9;inv=1.6;stun=.9;spd*=.45;muffle(true);setTimeout(()=>muffle(false),700);
 const f=$$('rfl');f.style.background='#ff0000';f.animate([{opacity:.55},{opacity:0}],{duration:450});$$('rcop').classList.add('on');snd.siren();setTimeout(()=>$$('rcop').classList.remove('on'),3500);
 if(lives<=0)busted()}
function busted(){st='dead';$$('ral').classList.remove('on');copHold=99;hintT=0;$$('rhi').classList.remove('on');musicOff();window.tone?.(196,0,.6,'sawtooth',.25,98);$$('rod').textContent=Math.floor(dist);$$('rrm').textContent=Math.max(0,Math.ceil(BANK-dist));$$('roc').textContent=coinsN;setTimeout(()=>{$$('rov').classList.add('on')},500);sec.classList.remove('live');}
async function finish(){st='end';$$('ral').classList.remove('on');spd=8;slowK=.6;sec.classList.remove('live');$$('rdn').classList.remove('on');const f=$$('rfl');f.style.background='#fff4d0';f.style.opacity=0;musicOff();
 slam=false;
 const secs=Math.round(stat.t),stars=1+(stat.hits==0)+(coinsN>=80);let rec=false;try{rec=!P.best||coinsN>P.best;if(rec)P.best=coinsN;P.ran=true;save()}catch{}try{desk()}catch{}
 $$('rdl').innerHTML=[['Kořist',coinsN+' $'+(rec?'<em>REKORD</em>':'')],['Čas',Math.floor(secs/60)+':'+String(secs%60).padStart(2,'0')],['Nárazy',stat.hits],['Těsně',stat.near+'×']].map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('');
 const S=[...$$('rst').children];S.forEach(x=>x.classList.remove('y'));setTimeout(()=>{if(st=='end'){$$('rwin').classList.add('on');SEL&&SEL.win();musicOn()}},1300);
 for(let i=0;i<stars;i++)setTimeout(()=>{if(st!='end')return;S[i].classList.add('y');S[i].animate([{transform:'scale(2.4) rotate(-40deg)'},{transform:'none'}],{duration:320,easing:'cubic-bezier(.2,1.6,.4,1)'});window.tone?.([523,659,1047][i],0,.5,'triangle',.25);window.tone?.([784,988,1568][i],.05,.4,'square',.06);navigator.vibrate?.(35)},1900+i*420)}
$$('rwg').onclick=()=>{if(st!='end')return;clk();close();window.show?.('plocha');window.app?.()};
$$('rwa').onclick=()=>{if(st!='end')return;clk();$$('rwin').classList.remove('on');start()};

/* ---------- efekty: prach, jiskry, mince do počítadla, helikoptéra ---------- */
const dustT=ctex(cnv(64,64,(c)=>{const g=c.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'#cfc6d8aa');g.addColorStop(1,'#cfc6d800');c.fillStyle=g;c.fillRect(0,0,64,64)}));
const dust=Array.from({length:14},()=>{const s=new T3.Sprite(new T3.SpriteMaterial({map:dustT,transparent:true,depthWrite:false,opacity:0}));s.userData={l:9,v:new T3.Vector3()};scene.add(s);return s});
const spark=Array.from({length:18},()=>{const s=new T3.Sprite(new T3.SpriteMaterial({map:glowT,color:'#ffd24a',transparent:true,depthWrite:false,blending:T3.AdditiveBlending,opacity:0}));s.userData={l:9};scene.add(s);return s});
let di=0,si=0;
function puff(n,x,y,z,k=1){for(let i=0;i<n;i++){const s=dust[di++%dust.length];s.position.set(x+(R()-.5)*.6,y+.1,z+(R()-.5)*.4);s.userData.l=0;s.userData.v.set((R()-.5)*2.4*k,.4+R()*.8,(R()-.2)*1.2);s.scale.setScalar(.4)}}
function sparkle(x,y,z){const s=spark[si++%spark.length];s.position.set(x,y,z);s.userData.l=0}
const proj=new T3.Vector3();
function toScr(x,y,z){proj.set(x,y,z).applyMatrix4(cam.matrixWorldInverse);{const d=Math.min(Math.max(0,-proj.z-9),220),q=d*d;proj.x+=uB.value.x*q;proj.y+=uB.value.y*q}proj.applyMatrix4(cam.projectionMatrix);return[(proj.x*.5+.5)*sec.clientWidth,(-proj.y*.5+.5)*sec.clientHeight,proj.z<1]}
let lastFly=0;
function flyCoin(x,y,z,t){if(t-lastFly<45)return;lastFly=t;const[a,b,ok]=toScr(x,y,z);if(!ok)return;const d=document.createElement('div');d.className='cf';sec.append(d);
 const r=$$('rco').getBoundingClientRect(),q=sec.getBoundingClientRect(),ex=r.left-q.left+6,ey=r.top-q.top+10;
 d.animate([{transform:`translate(${a}px,${b}px) scale(1)`},{transform:`translate(${(a+ex)/2}px,${Math.min(b,ey)-40}px) scale(1.3)`,offset:.45},{transform:`translate(${ex}px,${ey}px) scale(.6)`}],{duration:520,easing:'cubic-bezier(.3,.1,.4,1)'}).onfinish=()=>{d.remove();const c=$$('rco');c.animate([{transform:'scale(1.4)'},{transform:'scale(1)'}],{duration:180})}}
/* helikoptéra policie: reflektor přejíždí po trati */
const heli=new T3.SpotLight('#e8f0ff',0,60,.17,.55,1.2);scene.add(heli,heli.target);
const coneM=MB({color:'#cfe0ff',transparent:true,opacity:.07,depthWrite:false,blending:T3.AdditiveBlending,side:T3.DoubleSide});
const cone=new T3.Mesh(new T3.CylinderGeometry(.15,3.6,1,24,1,true),coneM);cone.visible=false;scene.add(cone);
const heliDot=new T3.Sprite(new T3.SpriteMaterial({map:glowT,color:'#ff2020',transparent:true,depthWrite:false,blending:T3.AdditiveBlending}));heliDot.scale.set(1.6,1.6,1);scene.add(heliDot);heliDot.visible=false;
const up=new T3.Vector3(0,1,0),dir=new T3.Vector3();
/* vlaky na vnějších kolejích: jen projíždějí kolem */
let bgT=[],bgNext=4;
function bgTrain(){const side=R()<.5?0:1,on=R()<.6;const t=train(2+(R()*3|0),R()*3|0,on);if(!on)t.g.rotation.y=Math.PI;
 t.g.position.set(OX[side],0,on?pz-175:pz-60);scene.add(t.g);bgT.push({g:t.g,len:t.len,v:on?24+R()*10:-(spd*.55),on,w:false})}
/* čáry rychlosti */
const SLN=60,slp=new Float32Array(SLN*6);for(let i=0;i<SLN;i++){let x=(R()-.5)*14;if(Math.abs(x)<2)x+=Math.sign(x||1)*2;slp.set([x,.4+R()*7,-R()*34,x,0,0],i*6)}
const slG=new T3.BufferGeometry();slG.setAttribute('position',new T3.BufferAttribute(slp,3));
const slM=new T3.LineBasicMaterial({color:'#ffffff',transparent:true,opacity:0,depthWrite:false,blending:T3.AdditiveBlending});const sl=new T3.LineSegments(slG,slM);sl.frustumCulled=false;scene.add(sl);

/* ---------- smyčka ---------- */
const PF=window.GFX&&GFX.post(gl,{thr:.74,ca:.0010,con:.10,grain:.03,lift:[.006,.003,.014]}),MIR=PF&&GFX.mirror(gl,{w:44,h:140,seg:60,y:.012,res:.38,amt:.80,f0:.10,pow:3.2,puddle:.85,scale:.42,streak:.03,wob:.012,fade:95,uB,hide:()=>[ground,wet,rain,sl,ring,curS,bank.userData.nt&&bank.userData.nt[0]]});if(MIR)scene.add(MIR);
function size(){const w=sec.clientWidth||innerWidth,h=sec.clientHeight||innerHeight;gl.setSize(w,h,false);cam.aspect=w/h;baseF=w<h?72:56;cam.fov=baseF;cam.updateProjectionMatrix()}
addEventListener('resize',()=>{if(!sec.hidden)size()});
const ease=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;
function loop(t){raf=requestAnimationFrame(loop);const rdt=Math.max(0,Math.min(.05,(t-(lastT||t))/1000));
 // slabší telefon: ubrat rozlišení, ať hra zůstane plynulá
 if(st=='run'&&lastT){perfT+=t-lastT;if(++perfN>=50){if(perfT/perfN>22&&MIR&&MIR.on){if(MIR.cfg.res>.25)MIR.cfg.res=.24;else MIR.on=false}else if(perfT/perfN>25&&gl.getPixelRatio()>.8){gl.setPixelRatio(Math.max(.8,gl.getPixelRatio()*.8));size()}perfN=perfT=0}}lastT=t;
 {slowT=Math.max(0,slowT-rdt);const w=slowT>0?.3:ending&&st=='run'&&(slid||BANK-dist<9)?(slid?.34:.3):1;slowK=lerp(slowK,w,1-Math.exp(-rdt*7))}const dt=rdt*slowK;if(st=='run')stat.t+=rdt;
 const running=st=='run',alive=running||st=='intro'||st=='end'||st=='cine';
 if(st=='sel')pz-=dt*2.5;
 if(running&&!ending){const target=18+9*cl(dist/BANK,0,1);spd=lerp(spd,target,1-Math.exp(-dt*(stun>0?.6:1.5)))}
 if(st=='intro')spd=lerp(spd,12,dt*2);
 if(st=='cine')spd=0;
 if(ending){spd=lerp(spd,10,dt*2);lane=1}
 if(running||st=='intro'||st=='end'){pz-=spd*dt;if(running)dist+=spd*dt}
 if(st=='dead')spd=lerp(spd,0,dt*4);
 stun=Math.max(0,stun-dt);inv=Math.max(0,inv-dt);
 // banka: dokud je daleko, stojí na obzoru; pak se blíží doopravdy
 if(st!='end'&&st!='dead'){const rem=BANK-dist;bankZ=pz-Math.min(rem+6,330);bank.position.set(0,0,bankZ)}
 if(bank.visible){glK=lerp(glK,slid&&(st=='run'||st=='end')?.10:1,rdt*5);bank.userData.glo.material.opacity=(.7+.3*Math.sin(t/200))*glK;bank.userData.beams.forEach((b,i)=>b.rotation.z=(i?-1:1)*(.25+.18*Math.sin(t/900+i*2)));bank.userData.dol.rotation.y=t/700;bank.userData.lm.visible=st=='cine'}
 // hráč
 px=lerp(px,LX[lane],1-Math.exp(-dt*15));
 gY=gyAt(px,pz);
 if(alive){vy-=26*dt;py+=vy*dt;if(py<gY&&(gY-py<.9||(vy<0&&py>gY-1.4))){py=gY;if(vy<0)vy=0}if(py<0){py=0;if(vy<0)vy=0}duck=Math.max(0,duck-dt)}
 const air=py>gY+.05;
 if(wasAir&&!air){sq=.8;puff(6,px,gY,pz,1);window.noise?.(.08,.18,500);if(gY>1)window.tone?.(110,0,.12,'sine',.25,60)} wasAir=air;
 sq=lerp(sq,1,1-Math.exp(-dt*9));
 const moving=running||st=='intro'||st=='end';
 if(moving)fr=(fr+dt*spd*.62*RF/8)%RF;
 let f=Math.floor(fr);if(air)f=RF;else if(duck>0)f=RF+1;if(st=='dead'||st=='sel'||st=='cine')f=0;
 pose=st=='dead'?'up':st=='sel'||st=='cine'?'n'+(who<0?0:CH[who].s):slid&&(st=='run'||st=='end')?'slide':air?'jump':duck>0?'duck':'run';if(who>=0)pMesh.pose(pose,pose=='run'?fr/RF:t/1000,dt,pose=='run'?22:15);
 const dk=duck>0&&!air;
 const Q=CS/Math.sqrt(sq);pMesh.scale.set(Q,CS*sq,Q);
 pMesh.position.set(px,py,pz);pMesh.rotation.set(0,Math.PI+cl((px-LX[lane])*.28,-.6,.6),(LX[lane]-px)*.09);auraM.opacity=lerp(auraM.opacity,shield&&who>=0&&st=='run'?.42+.12*Math.sin(t/140):0,.2);aura.position.set(px,py+1.1,pz+.1);
 pMesh.visible=who>=0&&st!='sel'&&!(inv>0&&Math.floor(inv*12)%2);
 shadow.position.set(px,gY+.04,pz+.05);shadow.scale.setScalar(Math.max(.3,1-(py-gY)*.15));shadow.visible=pMesh.visible||inv>0;
 if(moving&&!air&&spd>9&&R()<dt*6)puff(1,px,gY,pz+.2,.5);if(boots>0&&moving&&R()<dt*30)sparkle(px+(R()-.5)*.5,py+.15,pz+.3);
 // policajt
 {const go=running||st=='intro'||st=='end'||st=='cine';if(go||st=='dead'){copHold-=dt;const tg=st=='dead'?1.2:copHold>0?(st=='cine'||st=='intro'?2.6:2.3):18;copD=lerp(copD,tg,1-Math.exp(-dt*(tg>copD?.45:3.5)));if(go&&st!='cine')copF=(copF+dt*Math.max(spd,6)*.62*12/8)%12;copX=lerp(copX,px+(st=='dead'?.45:(px>1?-1.05:1.05)),1-Math.exp(-dt*4));
  copMesh.position.set(copX,0,pz+copD);copMesh.pose(st=='dead'?'vibe':st=='cine'?'idle':'run',st=='dead'||st=='cine'?t/1000:copF/12,dt);copSh.position.set(copX,.04,pz+copD+.05);
  const side=copX>px?1:-1;catX=lerp(catX,st=='dead'?px-.55:px-side*1.0,1-Math.exp(-dt*5));if(go&&st!='cine')catF=(catF+dt*Math.max(spd,6)*.95)%12;
  const cz=pz+copD-.7+(st=='dead'?-.3:0);catMesh.position.set(catX,0,cz);catMesh.rotation.y=Math.PI+(catMesh.position.x-(px-side))*.25;catMesh.tick(st=='dead'||st=='cine'?.02*Math.sin(t/300):catF/12);catSh.position.set(catX,.04,cz+.05)}
  catMesh.visible=catSh.visible=(go||st=='dead')&&who>=0&&copD<9.5;
  copMesh.visible=copSh.visible=(go||st=='dead')&&who>=0&&copD<9.5}
 // kamera
 const portrait=cam.aspect<1;const cy=portrait?4.1:3.5,cz=portrait?7.4:6.6;
 camY=lerp(camY,gY*.9+(py-gY)*.3,1-Math.exp(-dt*4));
 const cp=new T3.Vector3(px*.55,cy+camY,pz+cz),lk=new T3.Vector3(px*.45,1.3+camY*.95,pz-9);
 let roll=0;
 if(st=='cine'){cineT+=dt;
  if(cineT<1.5){const u=cineT/1.5;pMesh.visible=true;copMesh.visible=catMesh.visible=copSh.visible=catSh.visible=false;cp.set(.9-u*.5,.45+u*.25,pz-3.1+u*.55);lk.set(-.05,1.55,pz);roll=.07-u*.05}
  else{if(cineT>4.1)$$('rti').classList.remove('lo');if(cineS<1){cineS=1;$$('rcop').classList.remove('on');$$('rti').classList.add('lo');title('MISE','DOBĚHNI DO TREZORU','$LAHOUN BANKA · '+BANK+' m',2700);window.noise?.(.35,.35,900);[196,294,392].forEach((f,i)=>window.tone?.(f,i*.05,1.3,'triangle',.13))}
   const u=cl((cineT-1.5)/1.35,0,1),k=ease(cl((cineT-2.35)/1.9,0,1)),o=ease(u);const a=new T3.Vector3(-15+13*o,7+17*o,bankZ+62+30*o+(cam.aspect>1?22:9)),l=new T3.Vector3(0,20+9*o+(cam.aspect>1?8:0),bankZ);cp.lerpVectors(a,cp,k);cp.y+=Math.sin(Math.PI*k)*9;lk.lerpVectors(l,lk,k);roll=.05*(1-o);if(cineS<2&&cineT>3.5){cineS=2;whistle();setTimeout(meow,350)}}
  if(cineT>4.25){st='intro';sec.classList.remove('film');$$('rcop').classList.remove('on');$$('rti').getAnimations().forEach(a=>a.cancel());countdown()}}
 // skluz: kamera sjede k zemi vedle postavy
 {const on=slid&&(st=='run'||st=='end');camS=on?lerp(camS,1,1-Math.exp(-rdt*4.5)):0;if(on){slT+=rdt;const z=Math.max(pz+(portrait?6.4:5.0),bankZ+(portrait?5.6:4.6)),q=cl((bankZ+3-pz)/6,0,1);cp.lerp(new T3.Vector3(px*.4+lerp(1.7,.55,q),lerp(1.25,.95,q),z),camS);lk.lerp(new T3.Vector3(px*.6,1.15,Math.min(pz-2.2,bankZ-1)),camS);roll=-.045*camS*(1-q)}
  if(on)pMesh.visible=true;if(on&&spd>1&&R()<rdt*(pz>bankZ?11:5)){sparkle(px+(R()-.5)*.7,.10+R()*.1,pz+.5+R()*.8)}
  sec.classList.toggle('film',st=='cine'||(!!ending&&st=='run'&&BANK-dist<16)||(st=='end'&&!$$('rwin').classList.contains('on')))}
 if(shake){cp.x+=(R()-.5)*shake*.4;cp.y+=(R()-.5)*shake*.3}
 cam.position.copy(cp);cam.lookAt(lk);cam.rotateZ((px-LX[lane])*.055+roll-uB.value.x*45);shake=Math.max(0,shake-dt*2);
 const fov=baseF+(running?(spd-17)*.7:0);if(Math.abs(cam.fov-fov)>.05){cam.fov=lerp(cam.fov,fov,dt*3);cam.updateProjectionMatrix()}
 plW.intensity=lerp(plW.intensity,ending?.25:1.4,.06);bank.userData.bl.intensity=(ending?1.1:2.2)*(.3+.7*glK);
 pl.position.set(px,2.5,pz+1.5);pl.intensity=1.4*(.12+.88*glK);plW.position.set(px*.3,5,pz-10);
 // svět
 ground.position.set(0,0,pz-TL*30/2+12);gT.offset.y=((-ground.position.z/TL)%1+1)%1;
 wet.position.z=ground.position.z;rails.position.z=ground.position.z;
 for(const l of lamps){if(l.position.z>pz+14)l.position.z-=13*14}
 if(running&&!ending)for(const g of gates)if(g.visible&&g.position.z>pz+12)g.visible=false;
 if(running&&!ending&&pz<gateZ+150&&pz-150>bankZ+40&&!tunnel&&!(dist>XI-175&&dist<XO-140)&&!(xpG&&Math.abs(pz-150-xpG.position.z)<45)){const g=gates.find(g=>!g.visible);if(g){g.visible=true;g.position.set(0,0,pz-150)}gateZ=pz-150-110-R()*80}
 for(let s=0;s<2;s++)while(bz[s]>pz-180){bz[s]-=addB(s?1:-1,bz[s])}
 for(let i=blds.length-1;i>=0;i--)if(blds[i].position.z>pz+30){scene.remove(blds[i]);blds.splice(i,1)}
 rain.position.set(px,0,pz);
 sky.position.set(cam.position.x,0,cam.position.z);sky.userData.cl.forEach((c,i)=>{c.position.x+=dt*(1.2+i*.3);if(c.position.x>170)c.position.x=-170});
 if(running&&!ending&&!tunnel&&dist>tunNext&&BANK-dist>400&&!(dist>XI-258&&dist<XO)){tunnel=mkTunnel(pz-170);tunNext=dist+230+R()*80}
 if(tunnel&&tunnel.position.z-TUN>pz+14){scene.remove(tunnel);tunnel=null}
 {const inT=tunnel&&pz<tunnel.position.z&&pz>tunnel.position.z-TUN;rain.visible=!inT&&!xp;}
 // generátor: před bankou nic
 if(running&&!ending)while(nextRow>pz-170&&nextRow>bankZ+115){const at=dist+pz-nextRow,pp=[XI,XO].find(q=>at>q-8&&at<q+36);if(pp){nextRow=pz-(pp+36-dist);continue}const L=row(nextRow);nextRow-=Math.max(9,L)+Math.max(7,spd*(.52-.12*cl(dist/BANK,0,1)))+R()*3}
 if(running&&ending&&BANK-dist<20)lane=1;
 if(running&&!ending&&BANK-dist<42){ending=1;for(let i=0;i<6;i++)window.tone?.(i%2?660:880,i*.22,.18,'square',.07)}
 if(st=='run'){const rem=BANK-dist;setShut(ending?lerp(5.7,1.75,cl((34-rem)/36,0,1)):5.7);$$('rdn').classList.toggle('on',!!ending&&!slid&&rem<13);
  if(ending&&!slid&&pz<bankZ+1.9){// nestihl: odraz od rolety a nový pokus
   dist-=30;pz+=30;spd=5;snd.hit();shake=.8;copNear(2.5);navigator.vibrate?.([60,40,60])}
  else if(ending&&pz<bankZ-.4)finish()}
 if(st=='end'){spd=Math.max(0,spd-rdt*5.2);setShut(Math.max(0,shH-rdt*(1+(1.9-shH)*8)));
  if(shH<=0&&!slam){slam=true;shake=1.3;window.noise?.(.7,.8,140);window.tone?.(64,0,.9,'sine',.6,28);navigator.vibrate?.([120,40,60]);for(let i=0;i<14;i++)puff(1,(i-7)*.34,0,bankZ+.8,1.6);for(let i=0;i<18;i++)sparkle((R()-.5)*4.6,R()*.3,bankZ+.6);
   const fl=$$('rfl');fl.style.background='#fff4d0';fl.animate([{opacity:.7},{opacity:0}],{duration:500});setTimeout(()=>{if(st=='end')window.FX?.boom(innerWidth/2,innerHeight*.35)},650)}}
 // helikoptéra
 const uT=tunnel&&pz<tunnel.position.z+26&&pz>tunnel.position.z-TUN-3,ho=running&&dist>120&&!ending&&!xp&&!uT&&!(dist>XI-32&&dist<XO+6);if(ho!=heliOn){heliOn=ho;cone.visible=heliDot.visible=ho;if(xp){heli.intensity=0}}
 heli.intensity=lerp(heli.intensity,ho?3.2:0,Math.min(1,dt*(ho?2:9)));
 if(heli.intensity>.01){const hx=Math.sin(t/2300)*5,hp=new T3.Vector3(hx,24,pz-16),tg=new T3.Vector3(px+Math.sin(t/1100)*3.2,0,pz-3+Math.cos(t/1500)*5);heli.position.copy(hp);heli.target.position.copy(tg);heliDot.position.copy(hp);heliDot.material.opacity=Math.floor(t/400)%2?1:.2;
  dir.subVectors(tg,hp);const L=dir.length();cone.position.copy(hp).addScaledVector(dir,.5);cone.scale.set(1,L,1);cone.quaternion.setFromUnitVectors(up,dir.normalize().negate());coneM.opacity=.07*heli.intensity/3.2}
 // úsek trati
 if(running&&!ending){const zi=ZONES.reduce((a,z,i)=>dist>=z.at?i:a,0);if(zi!=zone)zoneSet(zi)}
 if(running){for(const[q,i]of[[XI,true],[XO,false]])if(!xpG&&xp!=i&&dist>q-175&&dist<q){xpG=mkPort(pz-(q-dist),i);for(const g of gates)if(Math.abs(g.position.z-xpG.position.z)<45)g.visible=false}if(xpG){const u=xpG.userData;if(!u.x&&pz<xpG.position.z){u.x=1;xpG.visible=false;crossP(u.into)}if(u.x){scene.remove(xpG);xpG=null}}}
 {const z=xp?(sick?XPS:XPZ):ZONES[zone],k=1-Math.exp(-dt*.9);for(const key of['fog','hs','hg','tint','pl','rain','gr','sk','lp']){tmpC.set(z[key]);zc[key].lerp(tmpC,k)}
  scene.fog.color.copy(zc.fog);hemi.color.copy(zc.hs);hemi.groundColor.copy(zc.hg);pl.color.copy(zc.pl);
  for(const m of winMs)m.emissive.copy(zc.tint);for(const m of shopMs)m.emissive.copy(zc.tint);
  rain.material.color.copy(zc.rain);ground.material.color.copy(zc.gr);sky.userData.dome.material.color.copy(zc.sk);sky.userData.sl.material.color.copy(zc.sk);for(const l of lamps){l.children[3].material.color.copy(zc.lp);l.children[4].material.color.copy(zc.lp)}plW.color.copy(zc.lp);rain.material.opacity=lerp(rain.material.opacity,z.ro,k);rainSpd=lerp(rainSpd,z.rs,k)}
 // projíždějící vlaky
 if(running&&!ending){bgNext-=dt;if(bgNext<=0){if(BANK-dist>300)bgTrain();bgNext=2.4+R()*3}}
 for(let i=bgT.length-1;i>=0;i--){const b=bgT[i];b.g.position.z+=b.v*dt*(running||st=='end'?1:.0)+(b.on?0:0);
  if(BANK-dist<330&&b.g.position.z-b.len<bankZ+14)b.g.visible=false;
  if(!b.w&&b.on&&b.g.position.z>pz-6){b.w=true;window.noise?.(1.1,.32,300);window.tone?.(180,0,.9,'sawtooth',.05,90)}
  const zf=b.on?b.g.position.z:b.g.position.z+b.len;if((b.on&&b.g.position.z-b.len>pz+15)||(!b.on&&b.g.position.z>pz+15+b.len)||(!b.on&&b.g.position.z<pz-220)){scene.remove(b.g);bgT.splice(i,1)}}
 // čáry rychlosti
 {const k=running?cl((spd-13)/7,0,1)*.32+.06+(boots>0?.15:0):0;slM.opacity=lerp(slM.opacity,k,dt*3);if(slM.opacity>.01){sl.visible=true;sl.position.copy(cam.position);const L=.25+spd*.06;
  for(let i=0;i<SLN;i++){let z=slp[i*6+2]+spd*2.4*dt;if(z>2)z-=36;slp[i*6+2]=z;slp[i*6+3]=slp[i*6];slp[i*6+4]=slp[i*6+1];slp[i*6+5]=z-L}slG.attributes.position.needsUpdate=true}else sl.visible=false}
 {const o=warn.userData.o,g=o?pz-o.z:-1,on=false,A=$$('ral');A.classList.toggle('on',on);if(on){const me=o.lane==lane&&py<2,[x0]=toScr(LX[o.lane]-1.15,0,pz-5),[x1]=toScr(LX[o.lane]+1.15,0,pz-5);A.classList.toggle('me',me);const B=A.children[0];B.style.left=x0+'px';B.style.width=x1-x0+'px';
   beepT-=rdt;if(beepT<=0){beepT=Math.max(.09,g/260);window.tone?.(me?1240:760,0,.05,'square',me?.09:.04)}}else if(o&&g<=5)warn.userData.o=null}
 // překážky
 const blinkOn=Math.floor(t/380)%2==0;
 for(let i=obs.length-1;i>=0;i--){const o=obs[i];if(o.v&&running&&!(o.wait&&pz-o.z>150)){o.wait=false;o.z+=o.v*dt;o.mesh.position.z=o.z-o.off;const gap=pz-o.z;
   if(!o.horn&&gap<95&&gap>0){o.horn=true;horn();warn.userData.o=o}
   if(!o.pass&&gap<4){o.pass=true;window.noise?.(.9,.45,260);window.tone?.(150,0,.7,'sawtooth',.08,70);if(Math.abs(LX[o.lane]-px)<3)shake=Math.max(shake,.45)}}
  if(o.type!='train'&&!o.v&&!o.pp){if(!xp){o.mesh.visible=true;if(o.pt!=null)o.pp=1}else if(o.pt==null){if(pz-o.z>50)o.mesh.visible=false;else{o.pt=0;o.mesh.visible=true;if(pz-o.z>16||!curO){curO=o;curT=0}o.fx=(o.lane==0?-1:o.lane==2?1:R()<.5?-1:1)*(4+R()*3);o.y0=o.mesh.position.y;o.x0=o.mesh.position.x;window.tone?.(1500,0,.025,'square',.07)}}
   if(o.pt!=null&&!o.pp){o.pt+=dt;const k=cl(o.pt/DRP,0,1),e=k*k*(3-2*k),b=o.pt-DRP;o.mesh.position.set(o.x0+o.fx*(1-e),o.y0+5.2*Math.pow(1-k,1.5),o.mesh.position.z);o.mesh.rotation.z=-o.fx*.03*Math.sin(k*Math.PI);if(b>=0){if(!o.ld){o.ld=1;window.tone?.(523,0,.16,'triangle',.13);window.tone?.(415,.08,.2,'triangle',.1);window.noise?.(.06,.22,700);for(let q=0;q<5;q++)puff(1,o.x0+(q-2)*.45,.1,o.z+.3,.8)}const w=cl(b/.24,0,1);o.mesh.scale.set(1+.16*Math.sin(w*Math.PI)*(1-w),1-.22*Math.sin(w*Math.PI)*(1-w)*1.6,1);if(w>=1){o.pp=1;o.mesh.scale.setScalar(1);o.mesh.rotation.z=0}}}}
  const u=o.mesh.userData;if(u.siren){const k=Math.floor(t/180)%2;u.siren[0].visible=!!k;u.siren[1].visible=!k;u.glow.material.color.set(k?'#ff2040':'#2050ff')}
  if(u.blink&&u.blink.length)u.blink.forEach((l,j)=>l.material=(blinkOn^(j%2==1))?ambOn:ambOff);
  if(u.sw)u.sw.rotation.x=Math.sin(t/320+o.z)*.07;
  if(u.lz){if(o.type=='lzMove'){u.lzY=1.15+.85*Math.sin(t/430+o.z*.7);u.lz.position.y=u.lzY}const fl=.75+.25*Math.sin(t/37+o.z);lzGlowM.opacity=.85*fl}
  if(o.z-o.len>pz+12){scene.remove(o.mesh);obs.splice(i,1);continue}
  if(o.v&&o.z-o.len>pz+1&&Math.abs(LX[o.lane]-cam.position.x)<1.35)o.mesh.visible=false;
  if(running&&!o.nm&&pz<o.z-.2){o.nm=true;if(!o.hit&&!ending&&o.lane==fromL&&o.lane!=lane&&!o.ramp&&py<1.5&&t-laneT<(o.on$?620:430))near(o.on$)}
  if(!running||o.hit||inv>0||ending)continue;
  if(Math.abs(px-LX[o.lane])<1.0&&pz<o.z+.3&&pz>o.z-o.len-.3){
   if(o.type=='train'&&py>=groundAt(o,pz)-.55)continue;
   if(o.mesh.userData.lz){const by=o.mesh.userData.lzY,top=py+(dk?1.0:2.1);if(by<py+.12||by>top)continue;lose(o);snd.zap();continue}
   if(o.type=='low'&&py>.7)continue;if(o.type=='high'&&(dk||py>2.6))continue;if(o.type=='cop'&&py>1.9)continue;
   if(o.type=='train'&&Math.abs(px-LX[o.lane])>.6&&pz<o.z-.6){o.hit=true;snd.bump();shake=.5;lane=px<LX[o.lane]?Math.max(0,o.lane-1):Math.min(2,o.lane+1);continue}
   lose(o);if(o.type=='train'||o.type=='cop'){const fr$=[0,1,2].filter(l=>l!=o.lane&&!obs.some(q=>q.lane==l&&(q.type=='train'||q.type=='cop')&&pz<q.z+2&&pz>q.z-q.len-2));if(fr$.length)lane=fr$.sort((a,b)=>Math.abs(a-o.lane)-Math.abs(b-o.lane))[0]}}}
 // mince
 let ci=0;const spin=t/260;
 for(let i=coins.length-1;i>=0;i--){if(coins[i].z>pz+10)coins.splice(i,1)}
 for(const c of coins){if(!c.on)continue;if(mag>0&&running&&c.z<pz+1&&c.z>pz-18){const k=1-Math.exp(-dt*9);c.x=lerp(c.x,px,k);c.y=lerp(c.y,py+.9,k);if(c.z<pz-1)c.z=lerp(c.z,pz,k*.6)}if(running&&Math.abs(c.x-px)<.95&&Math.abs(c.z-pz)<.85&&Math.abs(c.y-(py+.9))<1.15){c.on=false;const g=mult>0?2:1;coinsN+=g;$$('rco').textContent=coinsN;snd.coin();sparkle(c.x,c.y,c.z);flyCoin(c.x,c.y,c.z,t);continue}
  if(ci>=NC)break;dmy.position.set(c.x,c.y+Math.sin(spin+c.z)*.08,c.z);dmy.rotation.set(Math.PI/2,0,spin*2+c.z*.3);dmy.scale.setScalar(1);dmy.updateMatrix();coinI.setMatrixAt(ci++,dmy.matrix)}
 for(let i=ci;i<coinI.count;i++){dmy.position.set(0,-50,0);dmy.scale.setScalar(0);dmy.updateMatrix();coinI.setMatrixAt(i,dmy.matrix)}coinI.instanceMatrix.needsUpdate=true;
 for(let i=pick$.length-1;i>=0;i--){const p=pick$[i];p.mesh.position.y=1.1+p.y+Math.sin(t/250)*.15;if(p.z>pz+10){scene.remove(p.mesh);pick$.splice(i,1);continue}
  if(running&&p.on&&Math.abs(LX[p.lane]-px)<.95&&Math.abs(p.z-pz)<.95&&Math.abs(p.y-py)<1.6){p.on=false;scene.remove(p.mesh);pick$.splice(i,1);for(let k=0;k<6;k++)sparkle(LX[p.lane]+(R()-.5),1+R(),p.z);
   if(p.type=='bag'){mult=10;$$('rmu').hidden=false;snd.bag();coinsN+=10;$$('rco').textContent=coinsN;window.FX?.boom(...toScr(LX[p.lane],1.2,p.z).slice(0,2),{big:false,col:'255,210,90'})}else if(p.type=='boots'){boots=12;snd.bag();window.tone?.(392,0,.5,'triangle',.15,1568)}else if(p.type=='mag'){mag=10;snd.bag()}else if(p.type=='sh'){shield=true;snd.bag();0}else{lives=Math.min(3,lives+1);hud();snd.bag()}
   const fl=$$('rfl');fl.style.background='#ffd24a';fl.animate([{opacity:.3},{opacity:0}],{duration:300})}}
 if(mult>0){mult-=dt;if(mult<=0)$$('rmu').hidden=true}
 boots=Math.max(0,boots-dt);mag=Math.max(0,mag-dt);
 {const pw=$$('rpw');const want=(boots>0?'b':'')+(mag>0?'m':'')+(shield?'s':'');if(pw.dataset.k!==want){pw.dataset.k=want;pw.innerHTML=(boots>0?'<span class="pb"><img src="'+bootT.image.toDataURL()+'"><i id="rpb"></i></span>':'')+(mag>0?'<span class="pb"><img src="'+magT.image.toDataURL()+'"><i id="rpm"></i></span>':'')+(shield?'<span class="pb"><img src="'+shT$.image.toDataURL()+'"></span>':'')}
  if(boots>0)$$('rpb').style.width=boots/12*100+'%';if(mag>0)$$('rpm').style.width=mag/10*100+'%'}
 // částice
 for(const s of dust){const u=s.userData;if(u.l>.6){s.material.opacity=0;continue}u.l+=dt;s.position.addScaledVector(u.v,dt);s.scale.setScalar(.4+u.l*2.2);s.material.opacity=.55*(1-u.l/.6)}
 for(const s of spark){const u=s.userData;if(u.l>.35){s.material.opacity=0;continue}u.l+=dt;s.scale.setScalar(.5+u.l*5);s.material.opacity=1-u.l/.35}
 // HUD a značka cíle
 if(running){$$('rsc').textContent=Math.floor(dist)+' m';const k=cl(dist/BANK,0,1);$$('rpi').style.width=k*100+'%';$$('rpe').style.left=k*100+'%';$$('rpe').style.background=CH[who].c}
 const gm=$$('rgm');if((running||st=='intro'||st=='cine')&&!ending){const[a,b,ok]=toScr(0,62,bankZ-10);if(ok){gm.style.display='flex';gm.style.transform=`translate(${a}px,${Math.max(b,118)}px) translate(-50%,-100%)`;$$('rgd').textContent=Math.max(0,Math.ceil(BANK-dist))+' m'}else gm.style.display='none'}else gm.style.display='none';
 if(hintT>0){hintT-=dt;if(hintT<=0)$$('rhi').classList.remove('on')}
 for(let i=0;i<RN;i++){let y=rp[i*6+1]-dt*rainSpd;if(y<0)y+=16;rp[i*6+1]=y;rp[i*6+4]=y-(rainSpd>12?.55:.12)}rainG.attributes.position.needsUpdate=true;
 if(xp){ // nákaza a kurzor
  if(running&&dist>XS&&faceT){const w=Math.min(4,1+Math.floor((dist-XS)/7));while(sick<w){const m=winMs[sick];m.map=m.emissiveMap=faceT[sick];sick++;shake=.35;window.noise?.(.25,.3,900);window.tone?.(90-sick*9,0,.9,'sawtooth',.16,34);if(sick==1){sec.classList.add('glx');setTimeout(()=>sec.classList.remove('glx'),420);shopMs.forEach(q=>q.map=q.emissiveMap=faceT[1])}}}
  sickK=lerp(sickK,sick?1:0,1-Math.exp(-dt*1.6));xsky.children[0].material.color.setRGB(1-.25*sickK,1-.93*sickK,1-.93*sickK);
  if(0){xpG.userData.fc=1;xpG.children[3].material=faceP;window.tone?.(1900,0,.12,'square',.12);window.tone?.(60,0,1.2,'sawtooth',.25,30)}
  curT+=dt;{const C=$$('rcur'),W=sec.clientWidth,H=sec.clientHeight,held=curO&&curO.pt<DRP;C.hidden=!running;let tx=W*(.5+.26*Math.sin(t/900)),ty=H*(.20+.03*Math.sin(t/520));if(curO&&curT<DRP+.22&&curO.mesh.parent){const h=curO.type=='low'?1.25:3.0,[a,b]=toScr(curO.mesh.position.x,curO.mesh.position.y+h,curO.z);tx=Math.max(W*.06,Math.min(W*.9,a));ty=Math.max(H*.1,Math.min(H*.58,b))}
   const q=held?1-Math.exp(-dt*30):1-Math.exp(-dt*9);cuX=cuX==null?tx:lerp(cuX,tx,q);cuY=cuY==null?ty:lerp(cuY,ty,q);C.style.transform=`translate(${cuX.toFixed(1)}px,${cuY.toFixed(1)}px)`;C.classList.toggle('dn',!!held)}
  if(curO){const u=cl((curT-DRP)/.5,0,1);ring.visible=u>0&&u<1;ring.position.set(LX[curO.lane],.12,curO.z);ring.scale.setScalar(.6+u*3.4);ringM.opacity=.9*(1-u)}}
 beat(rdt);uRoom.value=xp?0:1;uKick.value=kick;uTm.value=t/1000%500;{const e=(st=='run'||st=='intro')&&!calm$?1:0,am=xp?.34:.2;for(const b of blds){if(!b.userData.h){b.userData.h=b.geometry.parameters.height;b.userData.b=R()*7|0;b.userData.f=b.geometry.type=='BoxGeometry'}if(!b.userData.f)continue;const k=1+am*e*EQ[b.userData.b];b.scale.y=k;b.position.y=b.userData.h*k/2}
  for(const m of winMs)m.emissiveIntensity=(xp?.34:.42)*(1+(xp?.35:1.3)*kick*e);for(const l of lamps)l.children[3].scale.setScalar(4*(1+.55*kick*e));if(e&&kick>.02)cam.zoom=1+.018*kick;else cam.zoom=1;cam.updateProjectionMatrix();
  xsky.position.set(cam.position.x,-14,cam.position.z);xsky.rotation.y=dist/900}
 {const r=BANK-dist,q=(st=='run'?1:0)*cl((dist-15)/60,0,1)*cl((r-70)/110,0,1),tx=.0016*Math.sin((dist-20)/47)*q,ty=(-.00022+.00042*Math.sin(dist/36))*q,k=1-Math.exp(-dt*2.5);uB.value.x+=(tx-uB.value.x)*k;uB.value.y+=(ty-uB.value.y)*k}
 bendAll(scene);if(PF){PF.zoom=calm$?0:(st=='run'?cl((spd-12)/9,0,1)*.05:0)+cl(shake,0,1)*.03;PF.bloom=xp?.10:.24+.16*kick;PF.sat=xp?1.12:1.1;PF.vig=xp?.25:.42;MIR.visible=!xp&&MIR.on;MIR.position.set(0,.012,cam.position.z-60);MIR.update(scene,cam);PF.render(scene,cam)}else gl.render(scene,cam)}

window.RUN={_heli:()=>[Math.round(dist),!!(tunnel&&pz<tunnel.position.z&&pz>tunnel.position.z-TUN),+heli.intensity.toFixed(2),cone.visible],open,close,get on(){return !sec.hidden},_ff(d){dist=d},_die(){busted()},_train(n=3,v=0){const o=mk('train',1,pz-14,{n,c:R()*3|0,ramp:1});rampCoins(1,pz-14,o.len);mk('train',2,pz-24,{n,c:R()*3|0});bgTrain()},_go(x){dist=x;zoneSet(3)},_w(){return{st,ending,slid,dist,shH,shield,coinsN,stat}},_act(a){act(a)},_sim(who$=0){who=who$;tries=9;start();st='run';const raf0=window.requestAnimationFrame,rn=gl.render;window.requestAnimationFrame=()=>0;gl.render=()=>{};lastT=0;let t=1e6,cd=0,log=[],h0=0;
 const tm=(l)=>{let m=9;for(const o of obs){if(o.lane!=l||o.hit)continue;const g=pz-o.z,back=pz-(o.z-o.len);if(back<-.4)continue;if(o.type=='train'&&(o.ramp&&g>-.3||py>=groundAt(o,pz)-.55&&g<0))continue;if(o.type=='train'||o.type=='cop')m=Math.min(m,Math.max(0,g)/(spd+(o.v||0)))}return m};
 for(let i=0;i<9000&&st=='run';i++){t+=16.7;loop(t);if(stat.hits>h0){h0=stat.hits;log.push(Math.round(dist))}cd-=.0167;if(ending){if(BANK-dist<11)act('d');continue}
  const T=[0,1,2].map(tm);if(cd<=0&&T[lane]<1.25){const c=[lane-1,lane+1].filter(l=>l>=0&&l<3).sort((a,b)=>T[b]-T[a]);let g=c[0];if(T[g]<T[lane]+.15&&c[1]!=null)g=c[1];if(T[g]>T[lane]+.1||(lane!=1&&T[1]>.5&&T[2-lane]>T[lane])){act(g<lane?'l':'r');cd=.22}}
  for(const o of obs){if(o.lane!=lane||o.hit)continue;const g=pz-o.z;if(g<0||g>spd*.27)continue;if(o.type=='low'||o.type=='lzLow')act('u');else if(o.type=='high'||o.type=='lzHigh'){if(g<spd*.16)act('d')}else if(o.type=='lzMove'){const y=1.15+.85*Math.sin((t+g/spd*1000)/430+o.z*.7);if(y<1.25)act('u');else if(g<spd*.16)act('d')}}}
 window.requestAnimationFrame=raf0;gl.render=rn;lastT=0;const r=[st,Math.round(dist),'nárazy '+log.join(','),+stat.t.toFixed(1)+' s',coinsN+' $',stat.near+'x'];musicOff();raf=requestAnimationFrame(loop);return r},_cine(x){cineT=x},_mk(a,l,d,e){mk(a,l,pz-d,e)},_god(){inv=0;lives=99},_eq(){for(let i=0;i<8;i++)EQ[i]=.7;return[kick,an&&fq[2]]},_life(){lives=3;inv=9;obs.forEach(o=>scene.remove(o.mesh));obs.length=0},_mv(){return obs.filter(o=>o.on$).map(o=>pz-o.z)},_lz(){mk('lzLow',0,pz-18);mk('lzMove',1,pz-24);mk('lzHigh',2,pz-30)},_tun(){if(!tunnel)tunnel=mkTunnel(pz-45)},_st(){return{py,gY,lives,st,pz,bankZ,dist,ending,spd,obs:obs.length}}};
})();
