/* TCA TIMER - SHOP: items are unlocked by completing QUESTS (no payment). Borders, name effects, banners, titles, extras. */
(function(){'use strict';
var TCA=window.TCA;if(!TCA)return;
var h=TCA.h;

/* ====================================================================== CSS (pure CSS animations: transform / opacity only) */
var CSS='\
.shAv{position:relative;width:var(--s,5.4rem);height:var(--s,5.4rem);flex:none;display:inline-block;--t:calc(var(--s,5.4rem)*.075)}\
.shPic{position:absolute;inset:0;border-radius:50%;overflow:hidden;background:#0b1830;display:flex;align-items:center;justify-content:center}\
.shPic img{width:100%;height:100%;object-fit:cover;display:block;pointer-events:none}\
.shPic svg{width:58%;height:58%;color:var(--mu)}\
.shRing,.shExt{position:absolute;pointer-events:none}\
.shRing{inset:calc(var(--t)*-1);contain:layout style}\
.shExt{inset:0}\
.shHalo{position:absolute;inset:calc(var(--t)*.4);border-radius:50%;box-shadow:0 0 calc(var(--s)*.2) calc(var(--s)*.02) var(--hc,transparent)}\
.shBand{position:absolute;inset:0;border-radius:50%;-webkit-mask:radial-gradient(farthest-side,transparent calc(100% - var(--t)),#000 calc(100% - var(--t) + 1px));mask:radial-gradient(farthest-side,transparent calc(100% - var(--t)),#000 calc(100% - var(--t) + 1px));animation:shSpin var(--sp,8s) linear infinite;will-change:transform}\
.shBand.shRev,.shOrb.shRev{animation-direction:reverse}\
.shBand.shSt{animation:none;will-change:auto}\
.shOrb{position:absolute;inset:0;animation:shSpin var(--sp,10s) linear infinite;will-change:transform}\
.shDot{position:absolute;inset:0;transform:rotate(var(--r))}\
.shDot::before{content:"";position:absolute;left:50%;top:calc(var(--t)/2);width:var(--d);height:var(--d);margin:calc(var(--d)/-2) 0 0 calc(var(--d)/-2);background:var(--c,#fff);animation:shTw var(--tw,2.2s) ease-in-out infinite;animation-delay:var(--dl,0s)}\
.shDot.shNT::before{animation:none}\
.shpS::before{clip-path:polygon(50% 0,61% 39%,100% 50%,61% 61%,50% 100%,39% 61%,0 50%,39% 39%)}\
.shpD::before{border-radius:50%}\
.shpQ::before{border-radius:20%}\
.shpP::before{border-radius:70% 0 70% 0}\
.shPulse{animation:shPulse var(--pp,1.8s) ease-in-out infinite alternate}\
.shFlick{animation:shFlick 2.4s steps(1) infinite}\
.shAv:not(.shOn) .shRing *,.shAv:not(.shOn) .shRing *::before,.shAv:not(.shOn) .shExt *,.shAv:not(.shOn) .shExt{animation-play-state:paused!important}\
.shSaver .shRing *,.shSaver .shRing *::before,.shSaver .shExt,.shSaver .shExt *,.shSaver .shBnT::before,.shSaver .shBnT::after,.shSaver .shfxA{animation:none!important}\
@keyframes shSpin{to{transform:rotate(360deg)}}\
@keyframes shTw{0%,100%{opacity:.25;transform:scale(.55)}50%{opacity:1;transform:scale(1.2)}}\
@keyframes shPulse{from{opacity:.3}to{opacity:1}}\
@keyframes shFlick{0%,100%{opacity:1}8%{opacity:.25}12%{opacity:1}40%{opacity:.5}44%{opacity:1}70%{opacity:.35}74%{opacity:1}}\
@keyframes shBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-9%)}}\
@keyframes shShim{to{background-position:-200% 0}}\
@keyframes shGl{0%,100%{transform:translate(0)}20%{transform:translate(.06em,0)}22%{transform:translate(-.08em,.02em)}24%{transform:translate(0)}70%{transform:translate(-.05em,0)}72%{transform:translate(.07em,0)}74%{transform:translate(0)}}\
@keyframes shFall{0%{transform:translate(0,0) rotate(0);opacity:1}100%{transform:translate(var(--x),var(--y)) rotate(var(--rt));opacity:0}}\
@keyframes shBtn{0%,100%{opacity:1}50%{opacity:.7}}\
@keyframes shFade{from{opacity:0}to{opacity:1}}\
.shExt .shCrown{position:absolute;left:50%;top:calc(var(--s)*-.3);width:calc(var(--s)*.52);height:calc(var(--s)*.4);margin-left:calc(var(--s)*-.26);animation:shBob 2.6s ease-in-out infinite}\
.shExt .shAngel{position:absolute;left:50%;top:calc(var(--s)*-.17);width:calc(var(--s)*.56);height:calc(var(--s)*.15);margin-left:calc(var(--s)*-.28);border:calc(var(--s)*.035) solid #ffe9a0;border-radius:50%;box-shadow:0 0 calc(var(--s)*.1) rgba(255,214,90,.9);animation:shBob 3s ease-in-out infinite}\
.shExt .shSp{position:absolute;width:calc(var(--s)*.15);height:calc(var(--s)*.15);background:#fff;clip-path:polygon(50% 0,61% 39%,100% 50%,61% 61%,50% 100%,39% 61%,0 50%,39% 39%);animation:shTw 2s ease-in-out infinite}\
/* name effects */\
.shfx-glow{color:#ffe9a8!important;text-shadow:0 0 .35em rgba(255,194,51,.95),0 0 .9em rgba(255,194,51,.55)}\
.shfx-neon{color:#d6efff!important;text-shadow:0 0 .2em #5fb4ff,0 0 .6em #2f7dff,0 0 1.1em #2f7dff}\
.shfx-shimmer,.shfx-fire,.shfx-rainbow,.shfx-ice{color:transparent!important;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}\
.shfx-shimmer{background-image:linear-gradient(100deg,#ffb41f 20%,#fff8d6 40%,#ffd36b 50%,#fff8d6 60%,#ffb41f 80%);background-size:200% 100%;animation:shShim 2.6s linear infinite}\
.shfx-fire{background-image:linear-gradient(180deg,#fff3a0,#ffb21f 40%,#ff5a1f 75%,#d81f10)}\
.shfx-rainbow{background-image:linear-gradient(90deg,#ff4d6d,#ffb41f,#f4ff4d,#2bff88,#3dd5ff,#8a6bff,#ff4dd2,#ff4d6d);background-size:200% 100%;animation:shShim 4s linear infinite}\
.shfx-ice{background-image:linear-gradient(180deg,#ffffff,#bfe6ff 55%,#6fb7ff)}\
.shfx-glitch{color:#fff!important;text-shadow:.07em 0 #ff2d6f,-.07em 0 #00e5ff;animation:shGl 3s steps(1) infinite;display:inline-block}\
/* banners */\
.shBnT{position:relative}\
.shBnT>*{position:relative;z-index:1}\
.shBnT::before,.shBnT::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:0}\
.shbn-royal{background:linear-gradient(135deg,#0c2a78,#1a46c8 45%,#c8921a)!important}\
.shbn-sunset{background:linear-gradient(135deg,#3a0f6e,#c2336b 55%,#ff9a3c)!important}\
.shbn-cubes{background:#0a1430!important}\
.shbn-cubes::before{background:conic-gradient(from 90deg at 50% 50%,#e8283a 0 25%,#1ed760 0 50%,#1f6fff 0 75%,#ffd500 0);background-size:1.2rem 1.2rem;opacity:.22;-webkit-mask:linear-gradient(135deg,#000,transparent 85%);mask:linear-gradient(135deg,#000,transparent 85%)}\
.shbn-grid{background:linear-gradient(180deg,#14043a,#2a0a66)!important}\
.shbn-grid::before{background:repeating-linear-gradient(90deg,rgba(255,60,220,.38) 0 1px,transparent 1px 1.3rem),repeating-linear-gradient(0deg,rgba(0,229,255,.38) 0 1px,transparent 1px 1.3rem);-webkit-mask:linear-gradient(180deg,transparent,#000);mask:linear-gradient(180deg,transparent,#000)}\
.shbn-stars{background:radial-gradient(ellipse at 30% 0,#14307a,#050a24 70%)!important}\
.shbn-stars::before{background-image:radial-gradient(1.5px 1.5px at 12% 30%,#fff,transparent),radial-gradient(1px 1px at 28% 70%,#cfe0ff,transparent),radial-gradient(1.5px 1.5px at 47% 22%,#ffe39a,transparent),radial-gradient(1px 1px at 63% 62%,#fff,transparent),radial-gradient(1.5px 1.5px at 81% 28%,#fff,transparent),radial-gradient(1px 1px at 92% 74%,#ffe39a,transparent);animation:shPulse 2.2s ease-in-out infinite alternate}\
.shbn-stars::after{background-image:radial-gradient(1px 1px at 6% 66%,#fff,transparent),radial-gradient(1.5px 1.5px at 20% 14%,#cfe0ff,transparent),radial-gradient(1px 1px at 39% 48%,#fff,transparent),radial-gradient(1.5px 1.5px at 57% 84%,#ffe39a,transparent),radial-gradient(1px 1px at 72% 16%,#fff,transparent),radial-gradient(1.5px 1.5px at 88% 52%,#cfe0ff,transparent);animation:shPulse 3.1s ease-in-out infinite alternate-reverse}\
.shbn-aurora{background:#04122e!important}\
.shbn-aurora::before{background:radial-gradient(ellipse at 20% 100%,rgba(0,255,157,.55),transparent 60%),radial-gradient(ellipse at 75% 0,rgba(154,92,255,.55),transparent 60%);animation:shPulse 3.4s ease-in-out infinite alternate}\
.shbn-aurora::after{background:radial-gradient(ellipse at 80% 100%,rgba(25,211,255,.5),transparent 60%),radial-gradient(ellipse at 15% 0,rgba(0,255,157,.45),transparent 60%);animation:shPulse 3.4s ease-in-out infinite alternate-reverse}\
.shbn-matrix{background:#021208!important}\
.shbn-matrix::before{background:repeating-linear-gradient(90deg,rgba(0,255,102,.32) 0 2px,transparent 2px .9rem);-webkit-mask:linear-gradient(180deg,#000,transparent);mask:linear-gradient(180deg,#000,transparent);animation:shPulse 1.6s steps(4) infinite alternate}\
.shTitle{display:inline-block;margin-top:.3rem;margin-left:.35rem;font-size:.6rem;font-weight:900;letter-spacing:.14em;color:var(--a);border:1px solid rgba(var(--ar),.55);border-radius:.4rem;padding:.12rem .45rem;background:rgba(var(--ar),.1);vertical-align:top}\
/* shop UI */\
.shTop{display:flex;gap:.8rem;align-items:center;margin:.5rem;padding:.8rem .8rem .8rem 1rem;border:1px solid var(--ln);border-radius:.9rem;background:linear-gradient(135deg,rgba(var(--ar),.12),rgba(var(--br),.14))}\
.shTop .shTx{flex:1;min-width:0}\
.shTop b{display:block;font-size:.95rem;letter-spacing:.06em}\
.shTop small{display:block;color:var(--mu);font-size:.68rem;line-height:1.4;margin-top:.2rem}\
.shEq{display:flex;gap:.25rem;flex-wrap:wrap;margin-top:.4rem}\
.shEq .chip{font-size:.58rem;padding:.2rem .4rem;max-width:none}\
.shTabs{display:flex;gap:.3rem;overflow-x:auto;padding:.1rem .5rem .4rem;scrollbar-width:none;-webkit-overflow-scrolling:touch}\
.shTabs::-webkit-scrollbar{display:none}\
.shTabs .chip{flex:none;max-width:none}\
.shGrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(9.2rem,1fr));gap:.5rem;padding:.2rem .5rem .8rem}\
.shCard{position:relative;display:flex;flex-direction:column;align-items:center;gap:.28rem;text-align:center;min-width:0;padding:.55rem .45rem .5rem;border:1px solid rgba(var(--rr),.5);border-radius:.8rem;background:var(--pan);cursor:pointer}\
.shCard.eq{border-color:var(--grn);box-shadow:0 0 .8rem rgba(0,255,102,.25)}\
.shCard.rdy{border-color:var(--a);box-shadow:0 0 .9rem rgba(var(--ar),.4)}\
.shPrev{height:5.2rem;width:100%;display:flex;align-items:center;justify-content:center;position:relative}\
.shCard.lock .shPrev{opacity:.55}\
.shLk{position:absolute;top:.3rem;right:.4rem;font-size:.9rem;opacity:.9}\
.shNm{font-size:.78rem;font-weight:900;letter-spacing:.05em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}\
.shRar{font-size:.55rem;font-weight:900;letter-spacing:.16em;color:rgb(var(--rr))}\
.shQt{font-size:.62rem;color:var(--mu);line-height:1.3;min-height:1.6em}\
.shCard .pbar{width:100%;margin-top:.1rem}\
.shCard .chip,.shRow .chip{font-size:.7rem;padding:.3rem .6rem}\
.shBadge{font-size:.55rem;font-weight:900;letter-spacing:.14em;color:#03170a;background:var(--grn);border-radius:.3rem;padding:.08rem .35rem}\
.shGo{animation:shBtn 1.1s ease-in-out infinite}\
.shSamp{font-size:1.15rem;font-weight:900;letter-spacing:.05em;white-space:nowrap}\
.shSw{width:100%;height:3.4rem;border:1px solid var(--ln);border-radius:.6rem;display:flex;align-items:center;justify-content:center;font-size:.7rem;font-weight:900;letter-spacing:.14em;color:#fff}\
.shRow{display:flex;gap:.6rem;align-items:center;margin:.3rem .5rem;padding:.5rem .6rem;border:1px solid rgba(var(--rr),.45);border-radius:.8rem;background:var(--pan)}\
.shRow.rdy{border-color:var(--a)}\
.shRow .shPrev{width:4.2rem;height:4.2rem;flex:none}\
.shRow .shTx{flex:1;min-width:0}\
.shRow b{display:block;font-size:.82rem}\
.shRow small{display:block;color:var(--mu);font-size:.66rem;line-height:1.3}\
.shDet{display:flex;flex-direction:column;align-items:center;gap:.4rem;text-align:center;padding:.3rem 0}\
.shDet .shPrev{height:8rem}\
.shConf{position:absolute;left:50%;top:40%;width:.45rem;height:.7rem;background:var(--c);animation:shFall 1.5s ease-out forwards;pointer-events:none}\
.shCel{position:relative;overflow:hidden}\
';
var stEl=document.createElement('style');stEl.textContent=CSS;document.head.appendChild(stEl);
function motion(){document.documentElement.classList.toggle('shSaver',!!(TCA.ST&&TCA.ST.motion==='saver'))}
motion();

/* ====================================================================== border descriptors
   b: bands (conic gradients, spin seconds, rev), o: orbiting groups (n dots, sz = x ring thickness, shape S/D/Q/P, cols, spin, tw twinkle), hc: halo colour, pulse/flick: halo animation */
var CUBE6=['#f4f4f4','#e8283a','#1ed760','#ffd500','#ff7a1a','#1f6fff'];
var BD={
 bronze:{b:[{g:'conic-gradient(#7a4217,#e0a064,#7a4217 30%,#c9803f 55%,#7a4217 80%,#7a4217)'}],hc:'rgba(205,127,50,.3)'},
 silver:{b:[{g:'conic-gradient(#8591a8,#f6f8fc,#8591a8 30%,#d7deea 55%,#8591a8 80%,#8591a8)'}],hc:'rgba(205,220,245,.3)'},
 tca:{b:[{g:'conic-gradient(from 20deg,#ffc233,#ffe08a 18%,#ffc233 36%,#3d8bff 55%,#8cc0ff 72%,#3d8bff 88%,#ffc233)'}],hc:'rgba(61,139,255,.4)'},
 emerald:{b:[{g:'conic-gradient(#0b6b3a,#35e08f 16%,#0b6b3a 34%,#9bffd0 48%,#0b6b3a 62%,#1fae66 82%,#0b6b3a)'}],hc:'rgba(40,220,140,.45)'},
 starlight:{hc:'rgba(70,110,255,.6)',pulse:2.4,b:[{g:'conic-gradient(#07124a,#2c4fe0 18%,#0a1a66 32%,#ffd36b 50%,#0a1a66 62%,#3a63ff 82%,#07124a)',sp:14}],
   o:[{n:9,sz:1.9,sh:'S',cols:['#ffffff','#ffe39a','#cfe0ff'],sp:11,tw:1},{n:7,sz:.8,sh:'D',cols:['#fff','#9fc0ff'],sp:17,rev:1,tw:1}]},
 aurora:{hc:'rgba(40,255,190,.5)',pulse:2.2,b:[{g:'conic-gradient(#00ff9d,#19d3ff 25%,#9a5cff 50%,#19d3ff 75%,#00ff9d)',sp:6},{g:'conic-gradient(#9a5cff,transparent 30%,#00ff9d 55%,transparent 80%,#9a5cff)',sp:9,rev:1,op:.7}]},
 golden:{hc:'rgba(255,190,40,.55)',pulse:2,b:[{g:'conic-gradient(#7a5200,#ffd36b 15%,#fff6c0 25%,#ffd36b 35%,#7a5200 55%,#b87a08 75%,#7a5200)',sp:4}],
   o:[{n:5,sz:1.5,sh:'S',cols:['#fffbe0','#ffe9a0'],sp:7,tw:1}]},
 fire:{hc:'rgba(255,90,20,.6)',pulse:.9,b:[{g:'conic-gradient(#b81408,#ff6a1a 20%,#ffd23a 35%,#ff6a1a 50%,#b81408 65%,#ff4a12 85%,#b81408)',sp:2.6}],
   o:[{n:7,sz:1,sh:'D',cols:['#ffd23a','#ff8a1f','#fff0a0'],sp:3.4,tw:1,tws:.9}]},
 frost:{hc:'rgba(120,200,255,.55)',b:[{g:'conic-gradient(#e8f6ff,#6fb7ff 20%,#bfe6ff 40%,#ffffff 52%,#6fb7ff 72%,#e8f6ff)',sp:9}],
   o:[{n:8,sz:1.3,sh:'S',cols:['#fff','#cdeaff'],sp:13,tw:1}]},
 neon:{hc:'rgba(0,229,255,.75)',pulse:.8,b:[{g:'conic-gradient(#00e5ff,#7a5cff 35%,#ff2dd2 65%,#00e5ff)',sp:7}]},
 rainbow:{hc:'rgba(255,255,255,.2)',b:[{g:'conic-gradient(#ff4d6d,#ffb41f,#f4ff4d,#2bff88,#3dd5ff,#8a6bff,#ff4dd2,#ff4d6d)',sp:3}]},
 galaxy:{hc:'rgba(150,70,255,.6)',pulse:3,b:[{g:'conic-gradient(#12033a,#6a2cff 22%,#ff4de0 40%,#2a1a8a 60%,#6a2cff 80%,#12033a)',sp:10},{g:'conic-gradient(transparent,#3a8bff 25%,transparent 50%,#ff4de0 75%,transparent)',sp:16,rev:1,op:.6}],
   o:[{n:10,sz:.7,sh:'D',cols:['#fff','#d8c4ff'],sp:12,tw:1},{n:3,sz:1.5,sh:'D',cols:['#ff7ad9','#52e0ff','#ffd36b'],sp:20,rev:1}]},
 lightning:{hc:'rgba(110,190,255,.65)',flick:1,b:[{g:'conic-gradient(#0a1a4a,#16327a)',st:1},{g:'conic-gradient(transparent 0 8%,#bfe9ff 12%,#fff 14%,transparent 19% 48%,#7fd0ff 53%,#fff 55%,transparent 60% 100%)',sp:1.7}]},
 cube:{hc:'rgba(61,139,255,.3)',b:[{g:'conic-gradient(#0b1536,#1b2d66,#0b1536)',st:1}],o:[{n:6,sz:1.55,sh:'Q',cols:CUBE6,sp:8,seq:1}]},
 sakura:{hc:'rgba(255,150,200,.45)',b:[{g:'conic-gradient(#ffd0e4,#ff8fbf 30%,#fff0f6 50%,#ff8fbf 75%,#ffd0e4)',sp:22}],
   o:[{n:7,sz:1.6,sh:'P',cols:['#ffc2dc','#ff9ec8','#fff'],sp:12,tw:1,tws:3},{n:5,sz:1.1,sh:'P',cols:['#ffb3d3','#fff'],sp:19,rev:1,tw:1,tws:3.4}]},
 diamond:{hc:'rgba(160,235,255,.55)',b:[{g:'conic-gradient(#ffffff 0 12%,#7fe3ff 0 25%,#d6f6ff 0 37%,#3fb8ee 0 50%,#ffffff 0 62%,#9ae9ff 0 75%,#4cc6f5 0 87%,#e6fbff 0)',sp:6}],
   o:[{n:6,sz:1.7,sh:'S',cols:['#fff','#bff3ff'],sp:9,rev:1,tw:1}]},
 ocean:{hc:'rgba(40,160,255,.5)',pulse:2.6,b:[{g:'conic-gradient(#043a7a,#18b4ff 25%,#2fe6d0 45%,#18b4ff 65%,#043a7a)',sp:7}],o:[{n:5,sz:.9,sh:'D',cols:['#fff','#bff0ff'],sp:10,rev:1,tw:1}]}
};

/* ====================================================================== items */
var RAR={C:{n:'COMMON',r:'159,176,214'},R:{n:'RARE',r:'77,163,255'},E:{n:'EPIC',r:'180,107,255'},L:{n:'LEGEND',r:'255,194,51'}};
var ITEMS=[];
function I(kind,id,name,rar,desc,q){ITEMS.push({id:id,kind:kind,name:name,rar:rar,desc:desc,q:q})}
var Q={free:{t:'free'}};
function qn(v){return{t:'n',v:v}}
/* borders */
I('border','bronze','BRONZE','C','A simple bronze ring. Your free starter gift.',Q.free);
I('border','silver','SILVER','C','A polished silver ring.',qn(10));
I('border','tca','TCA GOLD & BLUE','C','The academy colours, gold and blue.',qn(20));
I('border','emerald','EMERALD','C','A glossy green gem ring.',qn(50));
I('border','starlight','STARLIGHT','E','Twinkling stars orbit around your avatar in a deep blue and gold glow.',qn(30));
I('border','golden','GOLDEN HALO','R','A shimmering golden halo with drifting sparkles.',{t:'day',v:20});
I('border','frost','FROST','R','Icy blue light with falling snow crystals.',{t:'streak',v:3});
I('border','fire','FIRE RING','R','A burning ring with flying embers.',{t:'sub',v:45000});
I('border','neon','NEON PULSE','R','A pulsing cyan and magenta neon tube.',{t:'pn',p:'222',v:25});
I('border','ocean','OCEAN WAVE','R','Deep blue water flowing around you.',{t:'time',v:1800});
I('border','sakura','SAKURA','R','Pink petals drifting around a soft ring.',{t:'pn',p:'pyra',v:25});
I('border','aurora','AURORA','E','Northern lights flowing in green, blue and purple.',qn(100));
I('border','rainbow','RAINBOW SPIN','E','All the colours of the cube spinning fast.',{t:'puz',v:6});
I('border','cube','CUBE SPIN','E','Six cube-coloured stickers orbit your avatar.',qn(250));
I('border','lightning','LIGHTNING','E','Electric arcs crack around the ring.',{t:'sub',v:20000});
I('border','diamond','DIAMOND','L','A faceted diamond ring with bright sparkles.',qn(500));
I('border','galaxy','GALAXY','L','A violet nebula with planets and stars in orbit.',qn(1000));
/* name effects */
I('effect','glow','GOLD GLOW','C','Your name glows gold.',{t:'name'});
I('effect','ice','ICE TEXT','C','Frosty white and blue name.',{t:'n',v:40});
I('effect','neon','NEON BLUE','R','A bright blue neon sign name.',{t:'ach',v:3});
I('effect','shimmer','SHIMMER','R','A shine sweeps across your name.',{t:'streak',v:7});
I('effect','fire','FIRE TEXT','R','Your name burns from yellow to red.',{t:'ao5',v:30000});
I('effect','rainbow','RAINBOW','E','Your name flows through every colour.',{t:'ach',v:10});
I('effect','glitch','GLITCH','E','A digital glitch on your name.',{t:'clean',v:25});
/* banners */
I('banner','royal','ROYAL','C','Blue and gold profile card.',{t:'logo'});
I('banner','sunset','SUNSET','C','Purple to orange sunset.',qn(15));
I('banner','cubes','CUBE PATTERN','C','Cube stickers across the card.',{t:'puz',v:3});
I('banner','grid','NEON GRID','R','A retro neon grid.',{t:'day',v:30});
I('banner','stars','STARFIELD','R','Twinkling night sky.',qn(75));
I('banner','aurora','AURORA SKY','E','Soft northern lights behind your name.',{t:'streak',v:14});
I('banner','matrix','CODE RAIN','E','Green algorithm lines.',qn(300));
/* titles */
I('title','t1','ROOKIE CUBER','C','A title under your name.',qn(5));
I('title','t2','PYRAMINX FAN','R','For pyramid lovers.',{t:'pn',p:'pyra',v:25});
I('title','t3','PUZZLE HOPPER','R','You try every puzzle.',{t:'puz',v:6});
I('title','t4','ALGORITHM NERD','R','Practice makes algorithms.',qn(150));
I('title','t5','SPEEDSTER','R','Fast hands.',{t:'sub',v:20000});
I('title','t6','UNBREAKABLE','E','No DNF in sight.',{t:'clean',v:50});
I('title','t7','CFOP PRO','E','Consistent and quick.',{t:'ao5',v:20000});
I('title','t8','ROUX MASTER','E','A long streak of dedication.',{t:'streak',v:14});
I('title','t9','ZB WIZARD','L','The last-layer wizard.',qn(750));
I('title','t10','LEGEND OF THE ACADEMY','L','The highest honour.',qn(2000));
/* extras */
I('extra','sparkle','SPARKLE AURA','R','Stars twinkle around your avatar.',qn(40));
I('extra','angel','ANGEL HALO','E','A glowing halo above your head.',{t:'ach',v:15});
I('extra','crown','GOLD CROWN','L','A crown floating over your avatar.',{t:'streak',v:30});
var BYID={};ITEMS.forEach(function(it){BYID[it.id+'|'+it.kind]=it});
function item(id,kind){return BYID[id+'|'+kind]||null}
function find(id){for(var i=0;i<ITEMS.length;i++)if(ITEMS[i].id===id)return ITEMS[i];return null}

/* ====================================================================== state */
function st(){
  var D=TCA.DB;if(!D)return{unlocked:{},eq:{},notified:{}};
  var S=D.shop;if(!S||typeof S!=='object'||Array.isArray(S))S=D.shop={};
  if(!S.unlocked||typeof S.unlocked!=='object')S.unlocked={};
  if(!S.eq||typeof S.eq!=='object')S.eq={};
  if(!S.notified||typeof S.notified!=='object')S.notified={};
  S.v=1;return S}
function ensureBase(){var S=st();if(!S.base)S.base=Date.now();if(!S.unlocked['border:bronze'])S.unlocked['border:bronze']=Date.now();TCA.persist();return S}
function isUnlocked(it){return !!st().unlocked[it.kind+':'+it.id]}
/* unlocked map keys are kind:id ; bronze free key handled above */
function markUnlocked(it){st().unlocked[it.kind+':'+it.id]=Date.now()}
function equippedId(kind){var e=st().eq[kind];var it=e&&item(e,kind);return it&&isUnlocked(it)?e:null}

/* ====================================================================== quest statistics (timer solves since the shop first opened) */
function dayNum(ts){var d=new Date(ts);return Math.floor(new Date(d.getFullYear(),d.getMonth(),d.getDate()).getTime()/864e5+.5)}
function ao5of(v){var s=v.slice().sort(function(a,b){return a-b});if(s[3]===Infinity)return Infinity;return(s[1]+s[2]+s[3])/3}
function calc(){
  var S=st(),base=S.base||Infinity,X={n:0,maxDay:0,streak:0,best:null,ao5:null,puz:0,pc:{},clean:0,ms:0},days={},dc={},pz={};
  (TCA.DB.sessions||[]).forEach(function(ses){
    var L=(ses.solves||[]).filter(function(v){return !v.m&&v.ts&&v.ts>=base}),run=0,vals=[];
    L.forEach(function(v){
      var e=TCA.eff(v);X.n++;pz[ses.puzzle]=1;X.pc[ses.puzzle]=(X.pc[ses.puzzle]||0)+1;
      var dn=dayNum(v.ts);days[dn]=1;dc[dn]=(dc[dn]||0)+1;
      if(e===Infinity)run=0;else{run++;if(run>X.clean)X.clean=run;X.ms+=e;
        if(ses.puzzle==='333'&&(X.best===null||e<X.best))X.best=e}
      if(ses.puzzle==='333'){vals.push(e);if(vals.length>=5){var a=ao5of(vals.slice(-5));if(a!==Infinity&&(X.ao5===null||a<X.ao5))X.ao5=a}}});
  });
  X.puz=Object.keys(pz).length;
  Object.keys(dc).forEach(function(k){if(dc[k]>X.maxDay)X.maxDay=dc[k]});
  var nums=Object.keys(days).map(Number).sort(function(a,b){return a-b}),run2=0,pv=null;
  nums.forEach(function(d){run2=(pv!==null&&d===pv+1)?run2+1:1;pv=d;if(run2>X.streak)X.streak=run2});
  X.ach=Object.keys((TCA.PROF&&TCA.PROF.ach)||{}).length;X.name=!!(TCA.PROF&&TCA.PROF.name);X.logo=!!(TCA.PROF&&TCA.PROF.logo);
  return X}
function PN(cur,tar,txt){var f=tar?Math.min(1,cur/tar):1;return{cur:cur,tar:tar,f:f,done:cur>=tar,txt:txt||(Math.min(cur,tar)+' / '+tar)}}
function PU(done,txt){return{cur:done?1:0,tar:1,f:done?1:0,done:done,txt:txt}}
function secs(ms){return (ms/1000)+'s'}
var PUZN={'222':'2x2','333':'3x3','444':'4x4','555':'5x5','666':'6x6','777':'7x7',pyra:'Pyraminx',mega:'Megaminx',skewb:'Skewb'};
function prog(q,X){
  switch(q.t){
    case'free':return PU(true,'Free gift');
    case'n':return PN(X.n,q.v);
    case'day':return PN(X.maxDay,q.v);
    case'streak':return PN(X.streak,q.v);
    case'sub':{var done=X.best!==null&&X.best<q.v;return{cur:X.best||0,tar:q.v,f:done?1:(X.best?Math.min(.99,q.v/X.best):0),done:done,txt:X.best===null?'Best 3x3: --':'Best '+TCA.fmt(X.best)+' / under '+secs(q.v)}}
    case'ao5':{var d2=X.ao5!==null&&X.ao5<q.v;return{cur:X.ao5||0,tar:q.v,f:d2?1:(X.ao5?Math.min(.99,q.v/X.ao5):0),done:d2,txt:X.ao5===null?'Best ao5: --':'Best ao5 '+TCA.fmt(X.ao5,true)+' / under '+secs(q.v)}}
    case'puz':return PN(X.puz,q.v);
    case'pn':return PN(X.pc[q.p]||0,q.v);
    case'clean':return PN(X.clean,q.v);
    case'time':return PN(Math.floor(X.ms/1000),q.v,Math.floor(Math.min(X.ms/1000,q.v)/60)+' / '+Math.floor(q.v/60)+' min');
    case'ach':return PN(X.ach,q.v);
    case'name':return PU(X.name,X.name?'Name set':'Name not set');
    case'logo':return PU(X.logo,X.logo?'Logo set':'Logo not set');
  }return PU(false,'?')}
function qtext(q){
  switch(q.t){
    case'free':return'Free starter gift';
    case'n':return'Solve '+q.v+' times';
    case'day':return'Solve '+q.v+' times in one day';
    case'streak':return'Solve on '+q.v+' days in a row';
    case'sub':return'Get a 3x3 solve under '+secs(q.v);
    case'ao5':return'Get a 3x3 ao5 under '+secs(q.v);
    case'puz':return'Solve '+q.v+' different puzzles';
    case'pn':return'Solve '+q.v+' times on '+(PUZN[q.p]||q.p);
    case'clean':return'Solve '+q.v+' in a row without a DNF';
    case'time':return'Spend '+Math.round(q.v/60)+' minutes solving';
    case'ach':return'Unlock '+q.v+' achievements';
    case'name':return'Set your profile name';
    case'logo':return'Add your own logo to your profile';
  }return''}

/* ====================================================================== avatar + border rendering */
var PLACE='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.2 3.6-7 8-7s8 2.8 8 7"/></svg>';
function el(cls,css){var d=document.createElement('div');if(cls)d.className=cls;if(css)d.style.cssText=css;return d}
function buildRing(id){
  var d=BD[id];if(!d)return null;
  var ring=el('shRing');
  ring.appendChild(el('shHalo'+(d.pulse?' shPulse':'')+(d.flick?' shFlick':''),'--hc:'+d.hc+(d.pulse?';--pp:'+d.pulse+'s':'')));
  (d.b||[]).forEach(function(b){var e=el('shBand'+(b.rev?' shRev':'')+(b.st?' shSt':''),'background:'+b.g+';--sp:'+(b.sp||8)+'s'+(b.op?';opacity:'+b.op:''));ring.appendChild(e)});
  (d.o||[]).forEach(function(o){
    var g=el('shOrb'+(o.rev?' shRev':''),'--sp:'+o.sp+'s');
    for(var i=0;i<o.n;i++){
      var dot=el('shDot shp'+o.sh+(o.tw?'':' shNT'),'--r:'+Math.round(i*360/o.n)+'deg;--d:calc(var(--t)*'+o.sz+');--c:'+(o.seq?o.cols[i%o.cols.length]:o.cols[(i*7+1)%o.cols.length])+';--dl:'+(-(i*0.37)%2).toFixed(2)+'s;--tw:'+((o.tws||2.2)+(i%3)*0.3).toFixed(1)+'s');
      g.appendChild(dot)}
    ring.appendChild(g)});
  return ring}
var CROWN='<svg viewBox="0 0 40 30" width="100%" height="100%"><defs><linearGradient id="shcg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff2a8"/><stop offset="1" stop-color="#e09a10"/></linearGradient></defs><path d="M3 26L1 8l10 8 9-14 9 14 10-8-2 18z" fill="url(#shcg)" stroke="#8a5a00" stroke-width="1.2" stroke-linejoin="round"/><circle cx="20" cy="4" r="2" fill="#ff4d6d"/><circle cx="2" cy="8" r="1.6" fill="#4da3ff"/><circle cx="38" cy="8" r="1.6" fill="#4da3ff"/></svg>';
function buildExtra(id){
  var e=el('shExt');
  if(id==='crown'){var c=el('shCrown');c.innerHTML=CROWN;e.appendChild(c)}
  else if(id==='angel')e.appendChild(el('shAngel'));
  else if(id==='sparkle'){[[-.08,.1,0],[.9,.02,.5],[1.02,.5,1.1],[.86,.94,.3],[.02,.88,.8],[-.1,.5,1.5]].forEach(function(p,i){e.appendChild(el('shSp','left:calc(var(--s)*'+p[0]+');top:calc(var(--s)*'+p[1]+');animation-delay:'+p[2]+'s;'+(i%2?'background:#ffe39a':'')))})}
  return e}
/* decorate an existing round element (the profile avatar) in place */
function decorate(av,borderId,extraId,sizeRem){
  if(!borderId&&!extraId)return;
  var pic=el('shPic');while(av.firstChild)pic.appendChild(av.firstChild);av.appendChild(pic);
  av.classList.add('shAv','shOn');av.style.setProperty('--s',sizeRem||'5.4rem');
  if(borderId){av.style.overflow='visible';av.style.border='0';av.style.boxShadow='none';av.style.background='none';var r=buildRing(borderId);if(r)av.appendChild(r)}
  else{av.style.overflow='visible'}
  if(extraId)av.appendChild(buildExtra(extraId))}
function makeAvatar(sizeRem,borderId,extraId){
  var a=el('shAv');a.style.setProperty('--s',(sizeRem||5.4)+'rem');
  var pic=el('shPic');
  if(TCA.PROF&&TCA.PROF.logo){var im=document.createElement('img');im.src=TCA.PROF.logo;im.alt='';pic.appendChild(im)}else pic.innerHTML=PLACE;
  a.appendChild(pic);
  if(borderId){var r=buildRing(borderId);if(r)a.appendChild(r)}
  if(extraId)a.appendChild(buildExtra(extraId));
  return a}

/* ====================================================================== profile hooks */
TCA.decorateAvatar=function(av){
  try{motion();decorate(av,equippedId('border'),equippedId('extra'),'5.4rem')}catch(e){}};
TCA.decorateProfile=function(pf){
  try{
    var head=pf.querySelector('.pfHead');if(!head)return;
    var bn=equippedId('banner'),fx=equippedId('effect'),tt=equippedId('title');
    if(bn){head.classList.add('shBnT','shbn-'+bn)}
    var nm=pf.querySelector('.pfName');
    if(fx&&nm){nm.classList.add('shfx-'+fx);if(fx==='rainbow'||fx==='shimmer')nm.classList.add('shfxA')}
    if(tt){var it=item(tt,'title'),club=pf.querySelector('.pfClub');
      if(it&&club&&club.parentNode){var t=el('shTitle');t.textContent=it.name;club.parentNode.insertBefore(t,club.nextSibling)}}
  }catch(e){}};

/* ====================================================================== shop UI */
var tab='border',scroll=0,io=null,rdyShown=false;
var TABS=[['border','BORDERS'],['effect','EFFECTS'],['banner','BANNERS'],['title','TITLES'],['extra','EXTRA'],['quest','QUESTS']];
function rr(it){return RAR[it.rar]||RAR.C}
function preview(it,size){
  var w=el('shPrev');
  if(it.kind==='border')w.appendChild(makeAvatar(size||3.4,it.id,null));
  else if(it.kind==='extra'){var a=makeAvatar(size||3.4,null,it.id);a.style.marginTop='.5rem';w.appendChild(a)}
  else if(it.kind==='effect'){var s=el('shSamp shfx-'+it.id+((it.id==='rainbow'||it.id==='shimmer')?' shfxA':''));s.textContent=(TCA.PROF&&TCA.PROF.name)||'CUBER';w.appendChild(s)}
  else if(it.kind==='banner'){var b=el('shSw shBnT shbn-'+it.id);b.textContent='BANNER';w.appendChild(b)}
  else{var t=el('shTitle');t.style.margin='0';t.textContent=it.name;w.appendChild(t)}
  return w}
function state(it,X){
  var P=prog(it.q,X),un=isUnlocked(it);
  return{p:P,un:un,rdy:!un&&P.done,eq:un&&equippedId(it.kind)===it.id}}
function setEq(it){var S=st(),on=S.eq[it.kind]===it.id;if(on)delete S.eq[it.kind];else S.eq[it.kind]=it.id;TCA.persist();toast2(on?'Removed: ':'Equipped: ',it.name);refresh()}
function toast2(a,b){TCA.toast(a+b)}
function refresh(){var v=TCA.view&&TCA.view();if(v==='shop'||v==='profile'||document.documentElement.classList.contains('wide'))TCA.renderSide()}
function claim(it){
  var X=calc(),s=state(it,X);if(!s.rdy)return;
  markUnlocked(it);st().notified[it.id]=1;TCA.persist();
  TCA.beep(784,90);setTimeout(function(){TCA.beep(1046,90)},110);setTimeout(function(){TCA.beep(1568,160)},230);TCA.buzz(80);try{TCA.bgBurst()}catch(e){}
  celebrate(it);refresh()}
function celebrate(it){
  var box=el('shDet shCel'),cols=['#ffc233','#3d8bff','#ff4d6d','#2bff88','#fff','#b46bff'];
  for(var i=0;i<18;i++){var c=el('shConf','--c:'+cols[i%6]+';--x:'+Math.round((Math.random()-.5)*300)+'px;--y:'+Math.round(-60+Math.random()*220)+'px;--rt:'+Math.round(Math.random()*720)+'deg;animation-delay:'+(i*0.03)+'s');box.appendChild(c)}
  var pv=preview(it,5.4);pv.className='shPrev';if(it.kind==='border')pv.firstChild.classList.add('shOn');
  box.appendChild(pv);
  box.appendChild(h('b',{text:it.name,style:'font-size:1.1rem;letter-spacing:.08em'}));
  box.appendChild(h('div',{cls:'shRar',text:rr(it).n,style:'--rr:'+rr(it).r}));
  box.appendChild(h('div',{cls:'setNote',text:'Unlocked! '+it.desc}));
  TCA.openSheet('🎁 ITEM UNLOCKED',[box],[h('button',{cls:'chip',text:'LATER',onclick:TCA.closeSheet}),h('button',{cls:'chip fill',text:'EQUIP NOW',onclick:function(){var S=st();S.eq[it.kind]=it.id;TCA.persist();TCA.closeSheet();refresh()}})]);
  watch(box)}
function watch(root){var a=root.querySelectorAll('.shAv');for(var i=0;i<a.length;i++)a[i].classList.add('shOn')}
function detail(it){
  var X=calc(),s=state(it,X),box=el('shDet');
  var pv=preview(it,5.4);box.appendChild(pv);
  box.appendChild(h('b',{text:it.name,style:'font-size:1.05rem;letter-spacing:.08em'}));
  box.appendChild(h('div',{cls:'shRar',text:rr(it).n+' · '+({border:'BORDER',effect:'NAME EFFECT',banner:'BANNER',title:'TITLE',extra:'EXTRA'})[it.kind],style:'--rr:'+rr(it).r}));
  box.appendChild(h('div',{cls:'setNote',text:it.desc}));
  if(!s.un){box.appendChild(h('div',{cls:'f',style:'width:100%'},[h('label',{text:'QUEST: '+qtext(it.q).toUpperCase()}),h('div',{cls:'pbar'},[h('b',{style:'width:'+Math.round(s.p.f*100)+'%'})]),h('div',{cls:'setNote',text:s.p.txt+(s.rdy?'  ·  COMPLETE!':'')})]))}
  var btns=[h('button',{cls:'chip',text:'CLOSE',onclick:TCA.closeSheet})];
  if(s.rdy)btns.push(h('button',{cls:'chip fill',text:'CLAIM',onclick:function(){TCA.closeSheet();claim(it)}}));
  else if(s.un)btns.push(h('button',{cls:'chip fill',text:s.eq?'REMOVE':'EQUIP',onclick:function(){TCA.closeSheet();setEq(it)}}));
  TCA.openSheet('SHOP ITEM',[box],btns);watch(box)}
function rarVar(it){return '--rr:'+rr(it).r}
function card(it,X){
  var s=state(it,X),c=el('shCard'+(s.eq?' eq':'')+(s.rdy?' rdy':'')+(!s.un&&!s.rdy?' lock':''),rarVar(it));
  c.appendChild(preview(it,3.4));
  if(!s.un)c.appendChild(h('div',{cls:'shLk',text:s.rdy?'🎁':'🔒'}));
  c.appendChild(h('div',{cls:'shNm',text:it.name}));
  c.appendChild(h('div',{cls:'shRar',text:rr(it).n}));
  var act;
  if(s.un){c.appendChild(h('div',{cls:'shQt',text:s.eq?'':'Unlocked'}));
    act=s.eq?h('span',{cls:'shBadge',text:'EQUIPPED'}):null;
    var b=h('button',{cls:'chip'+(s.eq?'':' fill'),text:s.eq?'REMOVE':'EQUIP',onclick:function(e){e.stopPropagation();setEq(it)}});c.appendChild(b);if(act)c.insertBefore(act,b)}
  else{
    c.appendChild(h('div',{cls:'shQt',text:qtext(it.q)}));
    c.appendChild(h('div',{cls:'pbar'},[h('b',{style:'width:'+Math.round(s.p.f*100)+'%'})]));
    c.appendChild(h('div',{cls:'shQt',text:s.p.txt,style:'min-height:0'}));
    if(s.rdy)c.appendChild(h('button',{cls:'chip fill shGo',text:'CLAIM',onclick:function(e){e.stopPropagation();claim(it)}}))}
  c.addEventListener('click',function(){detail(it)});
  return c}
function qrow(it,X){
  var s=state(it,X),r=el('shRow'+(s.rdy?' rdy':''),rarVar(it)),tx=el('shTx');
  r.appendChild(preview(it,2.6));
  tx.appendChild(h('b',{text:it.name+'  ·  '+rr(it).n}));
  tx.appendChild(h('small',{text:qtext(it.q)}));
  tx.appendChild(h('div',{cls:'pbar'},[h('b',{style:'width:'+Math.round(s.p.f*100)+'%'})]));
  tx.appendChild(h('small',{text:s.un?'UNLOCKED':s.p.txt}));
  r.appendChild(tx);
  if(s.rdy)r.appendChild(h('button',{cls:'chip fill shGo',text:'CLAIM',onclick:function(){claim(it)}}));
  else if(s.un)r.appendChild(h('span',{cls:'shBadge',text:'DONE'}));
  r.addEventListener('click',function(e){if(e.target.tagName!=='BUTTON')detail(it)});
  return r}
function unlockedCount(){var n=0;ITEMS.forEach(function(it){if(isUnlocked(it))n++});return n}
TCA.views.shop=function(body){
  ensureBase();motion();
  var list=h('div',{cls:'list'}),X=calc();
  var eq=st().eq;
  body.appendChild(h('div',{cls:'ph'},[h('span',{text:'SHOP'}),h('span',{cls:'sp'}),h('span',{cls:'chip on',text:'UNLOCKED '+unlockedCount()+'/'+ITEMS.length})]));
  /* top card */
  var av=makeAvatar(5.4,equippedId('border'),equippedId('extra'));av.classList.add('shOn');av.style.margin='.5rem .6rem .5rem .5rem';
  var tx=el('shTx');
  tx.appendChild(h('b',{text:(TCA.PROF&&TCA.PROF.name)||'CUBER'}));
  tx.appendChild(h('small',{text:'Complete quests to unlock items. No payment needed. Quests count your timer solves from the day you first opened the shop.'}));
  var row=el('shEq');
  TABS.slice(0,5).forEach(function(t){var e=equippedId(t[0]);if(!e)return;var it=item(e,t[0]);
    row.appendChild(h('button',{cls:'chip',text:it.name+' ✕',onclick:function(){setEq(it)}}))});
  if(row.childNodes.length)tx.appendChild(row);
  var top=el('shTop');top.appendChild(av);top.appendChild(tx);list.appendChild(top);
  var ready=0;ITEMS.forEach(function(it){if(state(it,X).rdy)ready++});
  var tabs=el('shTabs');
  TABS.forEach(function(t){
    var n=t[0]==='quest'?ready:ITEMS.filter(function(it){return it.kind===t[0]&&state(it,X).rdy}).length;
    tabs.appendChild(h('button',{cls:'chip'+(tab===t[0]?' on':''),text:t[1]+(n?' 🎁'+n:''),onclick:function(){tab=t[0];scroll=0;TCA.renderSide()}}))});
  list.appendChild(tabs);
  if(tab==='quest'){
    var qs=ITEMS.filter(function(it){return it.q.t!=='free'}).map(function(it){var s=state(it,X);return{it:it,s:s,k:s.rdy?0:s.un?2:1}});
    qs.sort(function(a,b){return a.k-b.k||b.s.p.f-a.s.p.f});
    qs.forEach(function(o){list.appendChild(qrow(o.it,X))})}
  else{
    var g=el('shGrid');
    ITEMS.filter(function(it){return it.kind===tab}).forEach(function(it){g.appendChild(card(it,X))});
    list.appendChild(g)}
  body.appendChild(list);
  list.addEventListener('scroll',function(){scroll=list.scrollTop},{passive:true});
  list.scrollTop=scroll;
  /* only animate what is on screen */
  if(io){io.disconnect();io=null}
  var avs=list.querySelectorAll('.shAv');
  if(window.IntersectionObserver){
    io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.target===av)return;e.target.classList.toggle('shOn',e.isIntersecting)})},{root:list,rootMargin:'30px'});
    for(var i=0;i<avs.length;i++)if(avs[i]!==av)io.observe(avs[i])}
  else for(var j=0;j<avs.length;j++)avs[j].classList.add('shOn')};

/* ====================================================================== quest completion notice after each solve */
function checkNew(){
  var S=st();if(!S.base)return;
  var X=calc(),found=null;
  ITEMS.forEach(function(it){if(S.notified[it.id]||isUnlocked(it))return;if(prog(it.q,X).done){S.notified[it.id]=1;if(!found)found=it}});
  if(!found)return;
  TCA.persist();
  TCA.toast('🎁 QUEST COMPLETE: '+found.name+' — claim it in the SHOP');
  TCA.beep(880,80);setTimeout(function(){TCA.beep(1175,120)},100);
  if(TCA.view&&TCA.view()==='shop')TCA.renderSide()}
TCA.on('solve',function(){checkNew()});

/* ====================================================================== testing API */
window.TCA_SHOP={items:ITEMS,borders:BD,calc:calc,questProgress:function(it){if(typeof it==='string')it=find(it);return prog(it.q,calc())},
  unlock:function(id){var it=find(id);if(!it)return false;markUnlocked(it);TCA.persist();return true},
  equip:function(id){var it=find(id);if(!it||!isUnlocked(it))return false;st().eq[it.kind]=it.id;TCA.persist();return true},
  state:st,makeAvatar:makeAvatar,checkNew:checkNew,ensureBase:ensureBase,isUnlocked:function(id){return isUnlocked(find(id))}};
})();
