/* ===== Sala de Trofeos: VotaFMS Awards 2026 (la ven todos los usuarios) ===== */
(function(){
/* [id, nombre, por qué se gana, nominados] */
const T=[
['percha','Percha de Oro','Más ropa y objetos','pancu22 copo gonmar manixsk1 fandemecha tiagomc juliana mau jecik eutanestesia linexs17'],
['magnate','El Magnate','Más monedas','eltorment eugenius fandemecha gonmar libaniel17 maz sensus gerardmarxismo eutanestesia tfk03 jm1'],
['cabezon','Rey Cabezón','Más Cabezones','vince copo gonmar linexs17 betaw idantet tiagomc eutanestesia tfk03 mau gerardmarxismo'],
['estrella','Superestrella','Más cartas especiales','eltorment gazir_000 gonmar betaw ceodeincognito matias pollo_mc sergio_free linexs17 lidkylw unazir'],
['album','Maestro del Álbum','Más cartas','fandemecha linexs17 ceodeincognito arz jul gerardmarxismo ibaieltrollerxd7 gonmar betaw copo eutanestesia yuanyifms pancu22 xdanix16'],
['logros','Cazalogros','Más logros','yuanyifms betaw fandemecha juliana xdanix16 gonmar pancu22 jul copo eutanestesia linexs17'],
['querido','El Más Querido','Más likes en su perfil','manixsk1 linexs17 pancu22 jecik fandemecha copo eutanestesia zait juliana gonmar medster'],
['llama','Llama Eterna','Mayor racha','juliana ceodeincognito eutanestesia dagr tiagomc linexs17 zanto_ms copo xdanix16 gonmar pancu22'],
['clan','Escudo del Clan','Mejor clan',['Mundillo Freestyle','Los goats','Español HDP','Fanáticos del Lápiz','ARGENVOTOS','Pichitas Flacidas','TripleG','jm1','pesados','tlf']],
['cypher','Leyenda del Cypher','Modo Historia',''],
['mic','Micrófono de Oro','El más constante','gerardmarxismo tfk03 maz copo libaniel17 gonmar mau linexs17 eutanestesia yuanyifms tiagomc'],
['mvp','El MVP','El GOAT','linexs17 fandemecha gerardmarxismo eutanestesia tiagomc tfk03 mau yuanyifms gonmar pancu22 copo']
].map(([id,n,d,l])=>({id,n,d,l:Array.isArray(l)?l:l.split(' ').filter(Boolean)}));
/* ganadores oficiales de la gala 2026 */
const CLAN='taktill.yg juliana gonmar ceb fandemecha idantet eternal betaw tfk03 linexs17 jecik hectorcris02 tiagomc xdanix16 copo ceodeincognito pancu22 poseidox_jurado goaten77 mau'.split(' ');
const G={percha:['tiagomc'],magnate:['tfk03'],cabezon:['eutanestesia'],estrella:['linexs17'],querido:['linexs17'],album:['gonmar','linexs17','copo','pancu22'],logros:['linexs17'],llama:['linexs17'],clan:['Fanáticos del Lápiz'],cypher:['pollo_mc'],mic:['eutanestesia'],mvp:['gonmar']};
T.find(t=>t.id==='cypher').l=[...G.cypher];
let err='',host=null,raiz=null,vivoH=null,NH=[];
const low=x=>String(x).trim().toLowerCase();
function enVivo(){if(!(typeof FB!=='undefined'&&FB&&FB.db))return;const fm=FB.fm;
 /* nominados del Modo Historia: las 10 mejores partidas subidas */
 if(!vivoH)vivoH=fm.onSnapshot(fm.query(fm.collection(FB.db,'users'),fm.where('hist','!=',null)),q=>{NH=q.docs.map(d=>d.data()).filter(u=>!u.ban&&u.hist.e>0).sort((a,b)=>b.hist.e-a.hist.e).slice(0,10).map(u=>u.u||'?');T.find(t=>t.id==='cypher').l=[...new Set([...G.cypher,...NH])];pinta()},e=>console.error('nominados historia',e))}
window.salaAbrir=()=>{err='';go('sala');sync()};
const art=(id,z)=>window.trImg?trImg(id,z):'🏆';
const CI={'Mundillo Freestyle':['#a855f7','💀'],'Los goats':['#ec4899','🔥'],'Español HDP':['#f97316','💎'],'Fanáticos del Lápiz':['#facc15','👑'],ARGENVOTOS:['#06b6d4','🛡️'],'Pichitas Flacidas':['#06b6d4','⚡'],TripleG:['#a855f7','🎤'],jm1:['#ef4444','🛡️'],pesados:['#ef4444','🛡️'],tlf:['#ec4899','👑']};
const html=()=>`<div class="sl"><button class="sl-v" onclick="go('home')">← Volver</button>
 <div class="sl-h"><h1>VOTAFMS AWARDS 2026</h1><p>Sala de Trofeos</p></div>
 ${err?`<div class="sl-e">${err} <button onclick="salaAbrir()">Reintentar</button></div>`:''}
 <div class="sl-g">${T.map(t=>{const w=(G&&G[t.id])||[],ws=w.map(low);
  return `<section class="sl-c${w.length?' ok':''}">${art(t.id,170)}<h2>${t.n}</h2><i class="sl-r"></i><small>${t.d}</small>
  <div class="sl-w">${w.length?`<em>🏆 Ganador${w.length>1?'es':''}</em>${w.map(x=>`<b>${esc(x)}</b>`).join('')}${t.id==='clan'?`<details open><summary>Miembros ganadores</summary><div>${CLAN.map(x=>`<span>${esc(x)}</span>`).join('')}</div></details>`:''}`:`<em>${G?'Se revela pronto':'Cargando…'}</em>`}</div>
  ${t.l.length?`<h3>Nominados</h3><ul class="${t.id==='clan'?'cl':''}">${t.l.map(x=>`<li${ws.includes(low(x))?' class="g"':''}>${t.id==='clan'?`<span style="border-color:${CI[x][0]}">${CI[x][1]}</span>`:''}${esc(x)}</li>`).join('')}</ul>`:''}</section>`}).join('')}</div></div>`;
/* La sala va en su propia capa aislada: los estilos y temas de la página no la pueden descuadrar */
const CSS=`:host{position:fixed;inset:0;z-index:6;overflow-y:auto;overscroll-behavior:contain;background:#120c2b;color:#fff;font:14px/1.35 system-ui,Roboto,sans-serif;text-align:left;-webkit-text-size-adjust:100%}
.sl{max-width:1100px;margin:0 auto;padding:calc(env(safe-area-inset-top,0px) + 14px) 12px 140px}
.sl-v{border:0;background:#251853;color:#fff;border-radius:10px;padding:8px 14px;font-weight:700}
.sl-h{text-align:center;margin:12px 0 16px}.sl-h h1{margin:0;color:#ffd35a;font-size:24px}.sl-h p{margin:4px 0 0;color:#c4b5fd;font-size:13px}
.sl-e{text-align:center;margin-bottom:12px}
.sl-g{display:flex;flex-wrap:wrap;justify-content:center;gap:14px}
.sl-c{box-sizing:border-box;flex:0 0 100%;background:#251853;border:1px solid #43307f;border-radius:18px;padding:14px;text-align:center;min-width:0}.sl-c.ok{border:2px solid #ffc83d;box-shadow:0 0 18px #ffc83d44}
.sl-c h2{margin:6px 0 2px;font-size:18px;color:#fff}.sl-c>small{color:#c4b5fd}
.sl-w{margin:10px 0;padding:8px;border-radius:12px;background:#140f2e}.sl-w em{display:block;font-style:normal;font-size:12px;color:#c4b5fd}.sl-w b{display:inline-block;margin:2px 6px;color:#ffd35a;font-size:18px;overflow-wrap:anywhere}
.sl-c h3{margin:8px 0 6px;font-size:12px;color:#c4b5fd;text-transform:uppercase;letter-spacing:1px}
.sl-c ul{display:grid;grid-template-columns:1fr 1fr;gap:4px 8px;margin:0;padding:0;list-style:none;font-size:13px}.sl-c li{overflow-wrap:anywhere;color:#fff}.sl-c li.g{color:#ffd35a;font-weight:800}
.sl-c>img{max-width:70%;height:auto!important}.sl-r{display:block;width:90px;height:3px;margin:6px auto;background:#ffc83d}
.sl-c ul.cl{grid-template-columns:repeat(auto-fit,minmax(150px,1fr))}.sl-c ul.cl li{display:flex;align-items:center;gap:6px;text-align:left}.sl-c ul.cl span{flex:none;display:grid;place-items:center;width:30px;height:30px;border:3px solid;border-radius:50%;background:#0d0b16;font-size:13px}
@media(min-width:700px){.sl-c{flex:0 1 320px}}
@media(min-width:900px){.sl{padding-top:90px}}
:host{background:radial-gradient(ellipse at 50% 0,#3b1d7a,#120c2b 45%,#08061a)}
.sl{max-width:1400px}.sl-h h1{font-size:30px;letter-spacing:2px}.sl-h p{font-size:15px}
.sl-c{background:linear-gradient(#2b1d60,#1a1140);border:2px solid #d9a52a;border-radius:24px;padding:20px 16px;box-shadow:0 0 22px #ffc83d26}
.sl-c.ok{border:3px solid #ffd35a;box-shadow:0 0 26px #ffc83d66}
.sl-c>img{width:200px!important;max-width:70%}.sl-c h2{font-size:24px}.sl-c>small{color:#ffd35a;font-size:15px}.sl-r{display:none}
.sl-w{margin:14px 0;border:1px solid #5b449f}.sl-w b{font-size:22px}.sl-c h3{display:none}
.sl-c ul{font-size:16px;gap:7px 8px;border-top:1px solid #5b449f;padding-top:14px}.sl-c ul.cl{grid-template-columns:1fr 1fr}.sl-c ul.cl li{justify-content:center;text-align:center}.sl-c ul.cl span{display:none}
.sl-w details{margin-top:8px}.sl-w summary{cursor:pointer;color:#c4b5fd;font-weight:700;padding:6px}.sl-w details div{display:grid;grid-template-columns:1fr 1fr;gap:6px;padding-top:6px;overflow-wrap:anywhere}
@media(min-width:700px){.sl-g{display:grid;grid-template-columns:repeat(2,1fr);align-items:stretch}}
@media(min-width:1000px){.sl-g{grid-template-columns:repeat(4,1fr)}.sl-w b{font-size:20px}.sl-c ul{font-size:14px}}
/* siempre 4, 4 y 4, igual que en PC; en el celular se desliza a los lados */
:host{overflow:auto}
.sl{box-sizing:border-box;width:100%;min-width:820px;padding-left:10px;padding-right:10px}
.sl-g{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;align-items:stretch}
.sl-c{padding:14px 8px;border-radius:18px}.sl-c>img{width:140px!important;max-width:85%}
.sl-c h2{font-size:18px}.sl-c>small{font-size:13px}.sl-w{padding:8px 4px}.sl-w b{font-size:18px}
.sl-c ul,.sl-c ul.cl{grid-template-columns:repeat(2,minmax(0,1fr));font-size:11.5px;gap:6px 3px}.sl-w details div{grid-template-columns:1fr}
.sl-h h1{font-size:38px}`;
/* en pantallas angostas se encoge toda la sala para que quepan las 4 columnas */
const ajusta=()=>{const e=raiz&&raiz.querySelector('.sl');if(e)e.style.zoom=Math.min(1,innerWidth/820)};addEventListener('resize',ajusta);
function pinta(){if(!raiz)return;const c=raiz.getElementById('c'),a=[...c.querySelectorAll('details')].map(d=>d.open);c.innerHTML=html();c.querySelectorAll('details').forEach((d,i)=>d.open=!!a[i]);ajusta()}
function sync(){const on=typeof S!=='undefined'&&!!S.me&&S.v==='sala';
 if(!on){if(host){host.remove();host=raiz=null}if(vivoH){vivoH();vivoH=null}return}
 if(!host){host=document.createElement('div');host.id='vfaw';raiz=host.attachShadow({mode:'open'});raiz.innerHTML=`<style>${CSS}</style><div id="c"></div>`;document.body.appendChild(host);pinta()}
 enVivo()}
VIEW.sala=()=>{setTimeout(sync,0);return ''};
setInterval(sync,500);
/* pestaña «Awards» en la barra de abajo, al lado de Historia */
const nh=navH;navH=function(){let x=nh.apply(this,arguments);if(!S.me)return x;const on=S.v==='sala';
 if(on)x=x.replace(/ class="on"/g,' class=""').replace(/ aria-current="page"/g,'');
 return x+`<button class="${on?'on':''}" onclick="salaAbrir()" aria-label="Awards"${on?' aria-current="page"':''}><span class="ni" style="font-size:18px;line-height:20px">🏆</span><span class="nl">Awards</span></button>`};

/* ===== Animación cuando te entregan un trofeo ===== */
let datos=null,uid=null,off=null,ov=null;
/* la vitrina usa la lista oficial de la gala, según el nombre de usuario */
const mios=nom=>{const u=low(nom||(S.me&&S.me.u)||'');return T.filter(t=>(t.id==='clan'?CLAN:G[t.id]).some(x=>low(x)===u)).map(t=>({id:t.id,n:t.n,ic:'🏆'}))};
function escucha(){const me=typeof S!=='undefined'&&S.me&&S.me.uid;if(me===uid||(me&&!(typeof FB!=='undefined'&&FB&&FB.db)))return;
 if(off)off();off=datos=null;uid=me||null;if(ov){ov.remove();ov=null}if(!me)return;
 off=FB.fm.onSnapshot(FB.fm.doc(FB.db,'users',me),d=>{datos=d.exists()?d.data():null},e=>{console.error('premio',e);uid=null})}
function revisa(){escucha();if(!datos||!S.me||S.me.uid!==uid||S.duelOn||document.getElementById('tutbox')||document.getElementById('waov'))return;
 if(typeof SHQ!=='undefined'&&SHQ.n>0)return;
 const l=mios(),sh=datos.shop;if(!sh||!(sh.v>=2))return;
 const ids=l.map(x=>x.id),own=Array.isArray(sh.own)?sh.own:[],antes=Array.isArray(sh.trv)?sh.trv:[],vistos=antes.filter(i=>ids.includes(i));
 const sinVitrina=ids.length&&!own.includes('lk_vitrina'),cambio=JSON.stringify(S.me.trofeos||[])!==JSON.stringify(l);
 /* si no tienes la vitrina, se te da sin cobrar */
 if(sinVitrina||vistos.length!==antes.length){const n={...sh,own:sinVitrina?[...own,'lk_vitrina']:own,trv:vistos};datos={...datos,shop:n};S.me={...S.me,trofeos:l,shop:sh};shopSave(n,'No se pudo guardar tu vitrina.');return}
 if(cambio){S.me={...S.me,trofeos:l,shop:sh};R()}
 const x=l.find(t=>!vistos.includes(t.id));if(x&&!ov)premio(x)}
window.salaPrueba=id=>{if(!ov)premio({id},true)};
/* prueba: no guarda nada en Firebase, solo se ve en este celular */
function vitrinaPrueba(x,n){const yo=S.me;let h='';try{const sh=yo.shop||{};S.me={...yo,trofeos:[{id:x.id,n}],shop:{...sh,own:[...(sh.own||[]),'lk_vitrina']}};h=vitrinaH()}finally{S.me=yo}
 ov.innerHTML=`<div class="pm-in"><div class="pm-k">PRUEBA · NADIE MÁS LO VE</div>${h}<button style="animation:none">Cerrar prueba</button></div>`;
 ov.querySelector('button').onclick=()=>{ov.remove();ov=null}}
function premio(x,prueba){const t=T.find(a=>a.id===x.id)||{n:x.n||'Trofeo',d:''};
 ov=document.createElement('div');ov.id='premov';ov.setAttribute('role','dialog');
 ov.innerHTML=`<div class="pm-rayos"></div><div class="pm-flash"></div>${Array.from({length:70},()=>`<i class="pm-c" style="left:${Math.random()*100}%;background:${['#ffd35a','#fff0a8','#f59e0b','#db2777','#8b5cf6','#22d3ee'][Math.random()*6|0]};animation-delay:${(1.4+Math.random()*3).toFixed(2)}s;animation-duration:${(2.4+Math.random()*2.5).toFixed(2)}s"></i>`).join('')}
 <div class="pm-in"><div class="pm-k">¡HAS GANADO EL TROFEO!</div><div class="pm-t"><div class="pm-aro"></div><div class="pm-aro b"></div>${art(x.id,280)}</div><h2>${esc(t.n)}</h2><p>${esc(t.d)} · VotaFMS Awards 2026</p><button>Guardar en mi vitrina</button></div>`;
 document.body.appendChild(ov);
 const son=n=>setTimeout(()=>{try{SFX[n]()}catch(e){}},n==='horn'?100:1300);son('horn');son('clap');try{navigator.vibrate&&navigator.vibrate([80,60,80,60,300])}catch(e){}
 ov.querySelector('button').onclick=()=>{if(prueba)return vitrinaPrueba(x,t.n);const sh=S.me.shop||datos.shop,n={...sh,trv:[...new Set([...(sh.trv||[]),x.id])]};datos={...datos,shop:n};ov.remove();ov=null;shopSave(n,'No se pudo guardar tu trofeo.');
  const quedan=mios().some(a=>!n.trv.includes(a.id));if(!quedan){go('baul');setTimeout(()=>{const v=document.querySelector('.vtr');v&&v.scrollIntoView({block:'center',behavior:'smooth'})},400)}}}
setInterval(()=>{try{revisa()}catch(e){console.error('premio',e)}},3000);
/* el ganador ve su vitrina aunque su cuenta no la tenga guardada o falle el guardado */
if(typeof vitrinaH==='function'){const base=vitrinaH;vitrinaH=function(){const yo=S.me,l=yo?mios():[];if(!l.length)return base();
 const sh=yo.shop||{},own=Array.isArray(sh.own)?sh.own:[];S.me={...yo,trofeos:l,shop:{...sh,own:[...own,'lk_vitrina']}};try{return base()}finally{S.me=yo}}}
/* ===== Trofeos en el perfil: 2 a la vista, se desliza. El dueño elige (shop.trp) ===== */
const TP={};let editar=false,pos={};
function perfilTrofeos(u,isMe,uid){const todos=mios(u&&u.u);if(!todos.length)return '';const k=isMe?'yo':uid;let sel;
 if(isMe)sel=((S.me&&S.me.shop)||{}).trp;
 else{if(!(k in TP)){TP[k]=null;B.getUser(uid).then(p=>{TP[k]=(p&&p.shop&&p.shop.trp)||0;R()}).catch(()=>{delete TP[k]})}
  if(TP[k]===null)return '';sel=TP[k]}
 const l=Array.isArray(sel)?todos.filter(t=>sel.includes(t.id)):todos;if(!l.length&&!isMe)return '';
 setTimeout(()=>{const e=document.getElementById('trfila');if(e)e.scrollLeft=pos[k]||0},0);
 return `<div class="pv-h">🏆 Trofeos · ${l.length}</div>
 <div id="trfila" onscroll="trPos('${k}',this.scrollLeft)" style="display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding:0 4px;padding:2px 4px 10px;scrollbar-width:none">${l.map(t=>`<div class="card" style="flex:0 0 calc(50% - 6px);box-sizing:border-box;min-width:0;margin:0;padding:12px 6px;text-align:center;scroll-snap-align:start;border:2px solid #ffc83d">${art(t.id,110)}<b style="display:block;font-size:14px;margin-top:6px">${t.n}</b></div>`).join('')}</div>
 ${l.length>2?'<div class="mu" style="text-align:center;font-size:12px">‹ Desliza para ver más ›</div>':''}
 ${isMe?`<button class="btn s" onclick="trEditar()">${editar?'Listo':'Elegir trofeos'}</button>${editar?`<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px">${todos.map(t=>{const on=l.some(x=>x.id===t.id);return `<button style="border:2px solid #d9a52a;border-radius:20px;padding:7px 12px;font:700 13px system-ui,sans-serif;background:${on?'#ffd35a':'transparent'};color:${on?'#241653':'inherit'}" aria-pressed="${on}" onclick="trElegir('${t.id}')">${on?'✓ ':''}${t.n}</button>`}).join('')}</div>`:''}`:''}`}
window.trPos=(k,x)=>{pos[k]=x};
window.trEditar=()=>{editar=!editar;R()};
window.trElegir=id=>{const sh=S.me.shop;if(!sh||!(sh.v>=2))return alert('Tu cuenta aún no puede guardar la elección. Recarga la página.');
 const todos=mios().map(t=>t.id),act=Array.isArray(sh.trp)?sh.trp:todos;
 shopSave({...sh,trp:act.includes(id)?act.filter(x=>x!==id):todos.filter(x=>x===id||act.includes(x))},'No se pudo guardar tus trofeos.')};
if(typeof profileHead==='function'){const base=profileHead;profileHead=function(u,isMe,uid){return base.apply(this,arguments)+perfilTrofeos(u,isMe,uid)}}
const s=document.createElement('style');s.textContent=`
/* vitrina con trofeos grandes: 3 por fila */
html .vtgl{display:grid;grid-template-columns:repeat(3,minmax(0,1fr))}html .vtsh{display:contents}
html .vts{min-height:112px;padding:6px 2px;border-bottom:6px solid #d99a16}html .vts i{font-size:52px}html .vts i img{width:100%!important;max-width:92px;height:auto!important}html .vts b{font-size:11px}
#premov{position:fixed;inset:0;z-index:100020;display:flex;overflow:auto;background:radial-gradient(circle at 50% 42%,#4c1d95,#120c2b 55%,#05030d);color:#fff;text-align:center;animation:pm-fade .4s}
.pm-rayos{position:fixed;left:50%;top:42%;width:220vmax;height:220vmax;margin:-110vmax;background:repeating-conic-gradient(#ffd35a33 0 8deg,transparent 8deg 20deg);-webkit-mask:radial-gradient(#000,transparent 65%);mask:radial-gradient(#000,transparent 65%);animation:pm-gira 18s linear infinite}
.pm-flash{position:fixed;inset:0;background:#fff8d6;opacity:0;pointer-events:none;animation:pm-flash .9s 1.1s}
.pm-in{position:relative;margin:auto;padding:24px 18px;width:min(100%,460px)}
.pm-k{font:900 clamp(20px,6.4vw,30px)/1.15 Impact,'Arial Black',sans-serif;letter-spacing:.04em;color:#ffd35a;text-shadow:0 0 18px #f59e0b;animation:pm-baja .7s .1s backwards}
.pm-t{position:relative;display:grid;place-items:center;height:320px}.pm-t>img{position:relative;max-width:82vw;filter:drop-shadow(0 0 28px #ffc83d);animation:pm-sube 1.3s cubic-bezier(.2,1.5,.4,1) backwards,pm-flota 3s 1.3s ease-in-out infinite}
.pm-aro{position:absolute;width:240px;height:240px;border:4px solid #ffd35a;border-radius:50%;opacity:0;animation:pm-aro 2.2s 1.2s ease-out infinite}.pm-aro.b{animation-delay:2.3s}
.pm-in h2{margin:4px 0;font-size:30px;color:#fff;animation:pm-zoom .6s 1.3s cubic-bezier(.2,1.7,.4,1) backwards}.pm-in p{margin:0 0 18px;color:#c4b5fd;animation:pm-fade .6s 1.7s backwards}
.pm-in button{width:100%;padding:15px;border:0;border-radius:16px;background:linear-gradient(100deg,#f59e0b,#fff0a8,#f59e0b);color:#2a1700;font-weight:900;font-size:16px;animation:pm-fade .5s 2.4s backwards}
.pm-c{position:fixed;top:-20px;width:8px;height:14px;pointer-events:none;animation:pm-cae linear infinite backwards}
@keyframes pm-fade{from{opacity:0}}@keyframes pm-gira{to{transform:rotate(360deg)}}@keyframes pm-flash{30%{opacity:.85}}@keyframes pm-baja{from{opacity:0;transform:translateY(-40px)}}
@keyframes pm-sube{from{opacity:0;transform:translateY(60vh) scale(.2) rotateY(720deg)}}@keyframes pm-flota{50%{transform:translateY(-12px)}}@keyframes pm-aro{0%{opacity:1;transform:scale(.4)}100%{opacity:0;transform:scale(1.7)}}
@keyframes pm-zoom{from{opacity:0;transform:scale(2.4)}}@keyframes pm-cae{to{transform:translateY(110vh) rotate(720deg)}}`;
document.head.appendChild(s);
})();
