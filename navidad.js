/* ===== NAVIDAD VotaFMS: música nueva, decoración y nieve. Activo del 20/11 al 6/1 ===== */
(function(){
var C=window.VCFG||{},D=document,H=D.documentElement,W=window;
var hoy=new Date(),m=hoy.getMonth(),d=hoy.getDate();
var temporada=m===11||(m===10&&d>=20)||(m===0&&d<=6);
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}

/* ---------- MÚSICA (villancicos sintetizados: campanas, cuerdas, bajo y cascabeles) ---------- */
function seq(s){return s.trim().split(/\s+/).map(function(x){var a=x.split(':');return[+a[0],+a[1]]})}
var rep=function(s,n){return new Array(n+1).join(s+' ')};
var deck='79:1.5 77:.5 76:1 74:1 72:1 74:1 76:1 72:1 74:.5 76:.5 77:.5 74:.5 76:1.5 74:.5 72:1 71:1 72:2 ';
var SONGS=[
{id:'campanas',n:'Carol of the Bells',bpm:150,bar:3,p:0,c:'Am Am Am Am Am Am Am Am C C C C Am Am Am Am',
 m:rep('72:1 71:.5 72:.5 69:1',8)+rep('76:1 74:.5 76:.5 72:1',4)+rep('72:1 71:.5 72:.5 69:1',4)},
{id:'paz',n:'Noche de paz',bpm:92,bar:3,p:0,c:'C C C C G G C C F F C C F F C C G G C C G C',
 m:rep('67:1.5 69:.5 67:1 64:3',2)+'74:2 74:1 71:3 72:2 72:1 67:3 '+rep('69:2 69:1 72:1.5 71:.5 69:1 67:1.5 69:.5 67:1 64:3',2)+'74:2 74:1 77:1.5 74:.5 71:1 72:3 76:3 72:1 67:1 64:1 67:1.5 65:.5 62:1 60:3'},
{id:'deck',n:'Deck the Halls',bpm:124,bar:4,p:0,c:'C C G C C C G C G C D G C C G C',
 m:deck+deck+'74:1.5 76:.5 77:1 74:1 76:1.5 77:.5 79:1 74:1 76:.5 78:.5 79:1 81:.5 83:.5 84:1 83:1 81:1 79:2 '+deck},
{id:'mundo',n:'Al mundo paz',bpm:108,bar:4,p:0,c:'C C G C C C G C',
 m:rep('84:1 83:.75 81:.25 79:1.5 77:.5 76:1 74:1 72:1.5 79:.5 81:1.5 81:.5 83:1.5 83:.5 84:3 84:1',1)+'84:1 83:1 81:1 79:1 79:1.5 77:.5 76:1 72:1'},
{id:'arbol',n:'O Tannenbaum',bpm:96,bar:3,p:1,c:'C C G C C C G C',
 m:'67:1 72:.75 72:.25 72:1 74:1 76:.75 76:.25 76:1.5 76:.5 74:.5 76:.5 77:1 71:1 74:1 72:1 67:.5 67:.5 72:.75 72:.25 72:1 74:1 76:.75 76:.25 76:1.5 76:.5 74:.5 76:.5 77:1 71:1 74:1 72:2'}];
var CH={C:[48,52,55],F:[53,57,60],G:[55,59,62],D:[50,54,57],Am:[57,60,64]};
var N=function(n){return 440*Math.pow(2,(n-69)/12)};
var AC,G,eco,ruido,timer=0,si=0,ni=0,t=0,beat=0,notas,duck=0,sonando=false;
var elegida=ls('vfms_villancico')||'todas';
if(elegida!=='todas')SONGS.forEach(function(s,i){if(s.id===elegida)si=i});
/* la actualización enciende la música a todos una sola vez; después manda lo que elija cada uno */
if(temporada&&!ls('vfms_navidad26')){ls('vfms_navidad26','1');if(W.vcfgSet){vcfgSet('xmas',true);if(!C.mvol)vcfgSet('mvol',35)}}
function on(){return C.xmas!==false}
function vol(){return duck?0:Math.pow((C.mvol==null?35:C.mvol)/100,2)*.55}
function ctx(){if(AC)return AC;var A=W.AudioContext||W.webkitAudioContext;if(!A)return null;
 AC=new A();G=AC.createGain();G.gain.value=0;var cp=AC.createDynamicsCompressor();G.connect(cp);cp.connect(AC.destination);
 eco=AC.createDelay();eco.delayTime.value=.23;var fb=AC.createGain();fb.gain.value=.28;eco.connect(fb);fb.connect(eco);eco.connect(G);
 ruido=AC.createBuffer(1,AC.sampleRate*.09,AC.sampleRate);var x=ruido.getChannelData(0);for(var i=0;i<x.length;i++)x[i]=Math.random()*2-1;
 return AC}
function nota(f,at,dur,v,tipo,ataque,conEco){var o=AC.createOscillator(),g=AC.createGain();o.type=tipo;o.frequency.value=f;
 g.gain.setValueAtTime(.0001,at);g.gain.linearRampToValueAtTime(v,at+ataque);g.gain.exponentialRampToValueAtTime(.0001,at+dur);
 o.connect(g);g.connect(G);if(conEco)g.connect(eco);o.start(at);o.stop(at+dur+.05)}
function cascabel(at,v){var s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=ruido;f.type='bandpass';f.frequency.value=8200;f.Q.value=3;
 g.gain.setValueAtTime(v,at);g.gain.exponentialRampToValueAtTime(.001,at+.085);s.connect(f);f.connect(g);g.connect(G);s.start(at)}
function pump(){if(!AC||AC.state!=='running'||!on())return;
 while(t<AC.currentTime+.6){var s=SONGS[si],sp=60/s.bpm;if(!notas){notas=seq(s.m);ni=0;beat=-s.p}
  var n=notas[ni],dur=n[1]*sp;
  nota(N(n[0]),t,Math.max(.7,dur*1.5),.23,'sine',.006,1);nota(N(n[0])*2.76,t,.25,.035,'sine',.004);nota(N(n[0]-12),t,dur,.07,'triangle',.02);
  for(var b=Math.ceil(beat);b<beat+n[1];b++){var at=t+(b-beat)*sp;cascabel(at,.09);cascabel(at+sp/2,.035);
   if(b>=0&&b%s.bar===0){var cs=s.c.split(' '),ac=CH[cs[(b/s.bar)%cs.length]];nota(N(ac[0]-12),at,sp*s.bar*.9,.2,'triangle',.02);
    ac.forEach(function(x){nota(N(x+12),at,sp*s.bar*1.05,.035,'sawtooth',sp)})}}
  t+=dur;beat+=n[1];
  if(++ni>=notas.length){notas=null;t+=1.4;if(elegida==='todas')si=(si+1)%SONGS.length}}}
function fade(v,s){var n=AC.currentTime;G.gain.cancelScheduledValues(n);G.gain.setValueAtTime(G.gain.value,n);G.gain.linearRampToValueAtTime(v,n+s)}
function start(){if(!temporada||!on()||!ctx())return;
 var go=function(){if(!timer){t=AC.currentTime+.15;timer=setInterval(pump,200)}sonando=true;fade(vol(),1.5)};
 if(AC.state==='running')go();else AC.resume().then(go).catch(function(){})}
function sync(){if(on())start();else if(sonando){fade(0,.4);clearInterval(timer);timer=0;sonando=false}}
W.XMAS={start:start,sync:sync};W.xmasDuck=function(b){duck=b?1:0;sync()};
D.addEventListener('vcfg',sync);
['pointerdown','touchend','keydown'].forEach(function(e){D.addEventListener(e,function(){if(!sonando||AC.state!=='running')start()},true)});
D.addEventListener('visibilitychange',function(){if(!AC)return;if(D.hidden)AC.suspend();else if(on())AC.resume()});
setTimeout(start,300);
if(!temporada)return;

/* ---------- DECORACIÓN ---------- */
var deco=ls('vfms_deco')!=='0';
var oscuro='--bg:#06140F!important;--bg2:#0A1F17!important;--cd:#0F2A1F!important;--navbg:#081A13!important;--tx:#FFF8EC!important;--mu:#B8D3C4!important;--bd:rgba(255,214,120,.24)!important;';
var claro='--bg:#F3F8FB!important;--bg2:#E7F1F6!important;--cd:#FFFFFF!important;--navbg:#FFFFFF!important;--tx:#10281E!important;--mu:#4B6A5C!important;--bd:rgba(160,20,40,.2)!important;';
var X='html.navx ';
var css='html.navx{'+oscuro+'--ac:#FFCB47!important;--ac2:#E8333F!important;--acr:255,203,71!important;--acr2:232,51,63!important}'
+'html.navx[data-theme="light"]{'+claro+'}@media(prefers-color-scheme:light){html.navx:not([data-theme="dark"]){'+claro+'}}'
+X+'body{background:radial-gradient(1200px 500px at 50% -10%,rgba(232,51,63,.22),transparent 70%),var(--bg)!important;background-attachment:fixed!important}'
+X+'.btn.btn:not(.s){background:linear-gradient(180deg,#E8333F,#A80F24)!important;color:#fff!important;border-color:#FFCB47!important}'
+X+'.card{border-color:rgba(255,203,71,.4)!important}'
+X+'.top,'+X+'.nav{border-color:#FFCB47!important}'
+X+'.top::after{background:repeating-linear-gradient(135deg,#D7192E 0 10px,#fff 10px 20px)!important}'
+X+'.hero{background:radial-gradient(circle,#fff 1.5px,transparent 2px) 0 0/34px 34px,linear-gradient(135deg,#B5122A,#6E0A1C 55%,#0E5A3A)!important;color:#fff!important;box-shadow:6px 6px 0 #FFCB47!important}'
+X+'.lt2{box-shadow:0 0 0 2px #FFCB47,0 8px 0 #A80F24!important}'
+X+'#app::before{content:attr(data-nx);display:block;margin:0 0 14px;padding:16px 14px;text-align:center;font:400 19px/1.35 "Mountains of Christmas",cursive;font-weight:700;color:#fff;border-radius:18px;border:2px solid #FFCB47;background:radial-gradient(circle,rgba(255,255,255,.5) 1px,transparent 2px) 0 0/22px 22px,linear-gradient(120deg,#9E0F24,#0E5A3A);white-space:pre-line}'
+X+'#app::after{content:"🎄 ⛄ 🎄 🎁 🦌 🎄 🔔";display:block;margin-top:28px;padding:18px 0 90px;text-align:center;font-size:26px;white-space:nowrap;overflow:hidden;background:radial-gradient(70% 45px at 25% 100%,rgba(255,255,255,.35),transparent),radial-gradient(70% 55px at 80% 100%,rgba(255,255,255,.28),transparent)}'
+'#nxL{position:fixed;left:0;right:0;top:0;height:22px;display:flex;justify-content:space-around;padding-top:env(safe-area-inset-top,0px);z-index:60;pointer-events:none;border-top:2px solid #14452f}'
+'#nxL i{width:8px;height:12px;border-radius:50% 50% 50% 50%/40% 40% 60% 60%;background:var(--l);box-shadow:0 0 10px 2px var(--l);animation:nxTw 1.8s ease-in-out infinite}'
+'#nxS{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:5}'
+'html.navx{overflow-x:clip}#nxW{position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:5}#nxT{position:absolute;top:12%;left:0;z-index:5;pointer-events:none;font-size:28px;white-space:nowrap;transform:translateX(110vw);animation:nxFly 45s linear 4s infinite}'
+'@keyframes nxTw{50%{opacity:.35}}@keyframes nxFly{0%{transform:translate(110vw,0)}10%{transform:translate(45vw,-20px)}20%,100%{transform:translate(-200px,0)}}'
+'#decL{display:none!important}html.noanim #nxS,html.noanim #nxT{display:none}html.noanim #nxL i{animation:none}@media(prefers-reduced-motion:reduce){#nxS,#nxT{display:none}#nxL i{animation:none}}';
var st=D.createElement('style');st.textContent=css;D.head.appendChild(st);
var f=D.createElement('link');f.rel='stylesheet';f.href='https://fonts.googleapis.com/css2?family=Mountains+of+Christmas:wght@700&display=swap';D.head.appendChild(f);

/* cartel distinto para cada apartado */
var dias=Math.round((new Date(2026,11,25)-new Date(hoy.getFullYear(),m,d))/864e5);
var cuenta=dias>1?'Faltan '+dias+' días para Navidad':dias===1?'Mañana es Navidad':dias===0?'¡Feliz Navidad!':'¡Felices fiestas!';
var T={home:'🎅 Felices fiestas en VotaFMS\n'+cuenta,lg:'❄️ Jornadas bajo la nieve',vote:'🔔 Tu voto, tu regalo',duel:'🎁 Duelo de Nochebuena',arena:'⛄ Arena nevada',res:'🌟 Resultados con estrella',album:'🎄 Álbum de Navidad',shop:'🛍️ Mercadillo navideño',perfil:'🧝 Tu rincón navideño',user:'🤶 Visitando un hogar',search:'🔎 Buscando bajo el árbol',admin:'🛷 Taller de Santa'};
function cartel(){var a=D.getElementById('app'),v=D.body.getAttribute('data-v')||'home',x=T[v]||'🎄 '+cuenta;if(a&&a.getAttribute('data-nx')!==x)a.setAttribute('data-nx',x)}

var luces=D.createElement('div');luces.id='nxL';var col=['#ff3b47','#35d07f','#ffcb47','#4aa8ff'];
for(var i=0;i<18;i++){var l=D.createElement('i');l.style.cssText='--l:'+col[i%4]+';animation-delay:'+(i%4*.45)+'s';luces.appendChild(l)}
var trineo=D.createElement('div');trineo.id='nxT';trineo.textContent='🦌🦌🦌🛷🎅✨';
var caja=D.createElement('div');caja.id='nxW';caja.appendChild(trineo);
var cv=D.createElement('canvas');cv.id='nxS';var g=cv.getContext('2d'),F=[],raf=0;
function talla(){cv.width=W.innerWidth;cv.height=W.innerHeight}
for(i=0;i<(C.perf==='lo'?25:70);i++)F.push({x:Math.random(),y:Math.random(),r:.8+Math.random()*2.4,v:.0005+Math.random()*.0012,a:Math.random()*6});
function nieve(){if(!deco)return;g.clearRect(0,0,cv.width,cv.height);g.fillStyle=H.getAttribute('data-theme')==='light'?'rgba(120,170,215,.7)':'rgba(255,255,255,.75)';
 F.forEach(function(p){p.y+=p.v*(p.r/2);p.a+=.012;if(p.y>1.02){p.y=-.02;p.x=Math.random()}g.beginPath();g.arc(p.x*cv.width+Math.sin(p.a)*14,p.y*cv.height,p.r,0,7);g.fill()});
 raf=requestAnimationFrame(nieve)}
function aplicar(){H.classList.toggle('navx',deco);var lite=ligero();luces.style.display=deco?'':'none';[trineo,cv].forEach(function(e){e.style.display=deco&&!lite?'':'none'});cancelAnimationFrame(raf);if(deco&&!lite)nieve()}
/* en Ahorro o sin animaciones no hay nieve ni trineo */
function ligero(){return C.perf==='lo'||!!C.noAnim}
var eraLigero=ligero();new MutationObserver(function(){if(ligero()!==eraLigero){eraLigero=ligero();aplicar()}}).observe(H,{attributes:true,attributeFilter:['class']});

/* selector de villancico y decoración dentro de Ajustes */
function ajustes(){var s=D.getElementById('cfgmvol');if(!s||D.getElementById('nxCfg'))return;
 var box=D.createElement('div');box.id='nxCfg';box.style.cssText='display:flex;flex-direction:column;gap:10px;padding:10px 0';
 box.innerHTML='<label>Villancico<select class="alq" id="nxSong"><option value="todas">Todos en orden</option>'+SONGS.map(function(x){return'<option value="'+x.id+'">'+x.n+'</option>'}).join('')+'</select></label><label><input type="checkbox" id="nxDeco"> Decoración navideña y nieve</label>';
 (s.closest('.cfgc')||s.parentNode).appendChild(box);
 var q=box.querySelector('#nxSong'),c=box.querySelector('#nxDeco');q.value=elegida;c.checked=deco;
 q.onchange=function(){elegida=q.value;ls('vfms_villancico',elegida);SONGS.forEach(function(x,i){if(x.id===elegida)si=i});notas=null;if(AC)t=AC.currentTime+.7;start()};
 c.onchange=function(){deco=c.checked;ls('vfms_deco',deco?'1':'0');aplicar()}}

D.body.append(luces,cv,caja);talla();W.addEventListener('resize',talla);aplicar();cartel();
new MutationObserver(function(){cartel();ajustes()}).observe(D.body,{childList:true,subtree:true,attributes:true,attributeFilter:['data-v']});
})();
