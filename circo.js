/* Evento «El Circo del Freestyle». Para lanzarlo, pon INICIO, p. ej. '2027-01-02'. Sin fecha solo se ve en modo prueba (#circo-prueba): no cobra ni guarda. */
(function(){
const INICIO='2026-12-27',DIAS=10,PRECIO=300,GIROS=3,P=[["suit_circo", "Traje Bufón", "<svg width=\"46\" viewBox=\"0 0 200 250\"><g stroke=\"#2a0a3a\" stroke-width=\"4\" stroke-linejoin=\"round\">\n<g fill=\"#ff7a00\"><circle cx=\"42\" cy=\"95\" r=\"28\"/><circle cx=\"158\" cy=\"95\" r=\"28\"/><circle cx=\"30\" cy=\"125\" r=\"20\"/><circle cx=\"170\" cy=\"125\" r=\"20\"/></g>\n<path d=\"M45 250 Q50 180 100 180 Q150 180 155 250Z\" fill=\"#7c3aed\"/><path d=\"M100 185 L100 250\" /><g fill=\"#ffd60a\"><circle cx=\"100\" cy=\"210\" r=\"9\"/><circle cx=\"100\" cy=\"236\" r=\"9\"/></g>\n<circle cx=\"100\" cy=\"112\" r=\"62\" fill=\"#fff6ec\"/><path d=\"M58 182 Q70 160 85 180 Q100 158 115 180 Q130 160 142 182 Q120 202 100 188 Q80 202 58 182Z\" fill=\"#22d3ee\"/>\n<path d=\"M62 62 L100 5 L138 62 Q100 46 62 62Z\" fill=\"#e11d48\"/><circle cx=\"100\" cy=\"9\" r=\"10\" fill=\"#ffd60a\"/><path d=\"M82 34 L118 34\" stroke=\"#ffd60a\" stroke-width=\"7\"/>\n<path d=\"M66 128 Q100 180 134 128 Q100 148 66 128Z\" fill=\"#e11d48\"/><circle cx=\"100\" cy=\"118\" r=\"15\" fill=\"#ff1744\"/></g>\n<g fill=\"#2a0a3a\"><ellipse cx=\"78\" cy=\"94\" rx=\"7\" ry=\"10\"/><ellipse cx=\"122\" cy=\"94\" rx=\"7\" ry=\"10\"/></g><g stroke=\"#2563eb\" stroke-width=\"5\" fill=\"none\"><path d=\"M66 76 Q78 66 90 76M110 76 Q122 66 134 76\"/></g><circle cx=\"95\" cy=\"112\" r=\"4\" fill=\"#fff\"/></svg>", "LEGENDARIO", "#ffd60a"], ["frame_circo", "Marco Carpa", "<svg width=\"58\" height=\"58\" viewBox=\"0 0 60 60\" stroke=\"#2a0a3a\" stroke-width=\"2.5\"><circle cx=\"30\" cy=\"30\" r=\"24\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"8\"/><circle cx=\"30\" cy=\"30\" r=\"24\" fill=\"none\" stroke=\"#fff\" stroke-width=\"8\" stroke-dasharray=\"10 9\"/><circle cx=\"30\" cy=\"32\" r=\"14\" fill=\"#fff6ec\"/><circle cx=\"30\" cy=\"34\" r=\"4\" fill=\"#ff1744\"/></svg>", "ÉPICO", "#c084fc"], ["title_circo", "Título", "<span class=\"tt\">🤡 Rey del Circo</span>", "RARO", "#38bdf8"], ["fx_circo", "Efecto Confeti", "<svg width=\"58\" height=\"58\" viewBox=\"0 0 60 60\" stroke=\"#2a0a3a\" stroke-width=\"2.5\"><rect x=\"10\" y=\"8\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#e11d48\" transform=\"rotate(40 10 8)\"/><rect x=\"32\" y=\"5\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#ffd60a\" transform=\"rotate(128 32 5)\"/><rect x=\"46\" y=\"20\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#22d3ee\" transform=\"rotate(184 46 20)\"/><rect x=\"14\" y=\"34\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#7c3aed\" transform=\"rotate(56 14 34)\"/><rect x=\"36\" y=\"38\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#ff7a00\" transform=\"rotate(144 36 38)\"/><rect x=\"28\" y=\"22\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#22c55e\" transform=\"rotate(112 28 22)\"/></svg>", "ÉPICO", "#c084fc"], ["pl_circo", "Planilla Pista", "<div class=\"pl\"><i></i><p><b>0</b><b>1</b><b class=\"on\">2</b><b>3</b><b>4</b></p></div>", "LEGENDARIO", "#ffd60a"], ["th_circo", "Color Algodón", "<div style=\"width:54px;height:54px;border-radius:50%;background:linear-gradient(135deg,#f9a8d4,#67e8f9);border:4px solid #fff\"></div>", "COMÚN", "#cbd5e1"], ["bg_circo", "Fondo Carpa", "<div style=\"width:80px;height:52px;border-radius:9px;background:repeating-conic-gradient(from 150deg at 50% -20%,#e11d48 0 8deg,#fff1 8deg 16deg),#7f1d1d\"></div>", "RARO", "#38bdf8"], ["snd_circo", "Sonido Bocina", "<span style=\"font-size:42px\">📯</span>", "COMÚN", "#cbd5e1"], ["fx_globos", "Globos al votar", "<svg width=\"58\" height=\"58\" viewBox=\"0 0 60 60\" stroke=\"#2a0a3a\" stroke-width=\"2.5\"><g fill=\"#e11d48\"><ellipse cx=\"20\" cy=\"22\" rx=\"12\" ry=\"15\"/></g><ellipse cx=\"40\" cy=\"18\" rx=\"12\" ry=\"15\" fill=\"#ffd60a\"/><ellipse cx=\"32\" cy=\"30\" rx=\"11\" ry=\"14\" fill=\"#22d3ee\"/><path d=\"M20 37L30 58L32 44M40 33L30 58\" fill=\"none\" stroke=\"#fff\"/></svg>", "RARO", "#38bdf8"]],CLOWN="<svg width=\"210\" viewBox=\"0 0 200 250\"><g stroke=\"#2a0a3a\" stroke-width=\"4\" stroke-linejoin=\"round\">\n<g fill=\"#ff7a00\"><circle cx=\"42\" cy=\"95\" r=\"28\"/><circle cx=\"158\" cy=\"95\" r=\"28\"/><circle cx=\"30\" cy=\"125\" r=\"20\"/><circle cx=\"170\" cy=\"125\" r=\"20\"/></g>\n<path d=\"M45 250 Q50 180 100 180 Q150 180 155 250Z\" fill=\"#7c3aed\"/><path d=\"M100 185 L100 250\" /><g fill=\"#ffd60a\"><circle cx=\"100\" cy=\"210\" r=\"9\"/><circle cx=\"100\" cy=\"236\" r=\"9\"/></g>\n<circle cx=\"100\" cy=\"112\" r=\"62\" fill=\"#fff6ec\"/><path d=\"M58 182 Q70 160 85 180 Q100 158 115 180 Q130 160 142 182 Q120 202 100 188 Q80 202 58 182Z\" fill=\"#22d3ee\"/>\n<path d=\"M62 62 L100 5 L138 62 Q100 46 62 62Z\" fill=\"#e11d48\"/><circle cx=\"100\" cy=\"9\" r=\"10\" fill=\"#ffd60a\"/><path d=\"M82 34 L118 34\" stroke=\"#ffd60a\" stroke-width=\"7\"/>\n<path d=\"M66 128 Q100 180 134 128 Q100 148 66 128Z\" fill=\"#e11d48\"/><circle cx=\"100\" cy=\"118\" r=\"15\" fill=\"#ff1744\"/></g>\n<g fill=\"#2a0a3a\"><ellipse cx=\"78\" cy=\"94\" rx=\"7\" ry=\"10\"/><ellipse cx=\"122\" cy=\"94\" rx=\"7\" ry=\"10\"/></g><g stroke=\"#2563eb\" stroke-width=\"5\" fill=\"none\"><path d=\"M66 76 Q78 66 90 76M110 76 Q122 66 134 76\"/></g><circle cx=\"95\" cy=\"112\" r=\"4\" fill=\"#fff\"/></svg>";
/* antes del lanzamiento, el administrador lo ve en la dirección normal */
const prueba=()=>location.hash==='#circo-prueba',admin=()=>!INICIO&&typeof isAdmin==='function'&&isAdmin(),t0=INICIO?new Date(INICIO+'T00:00:00').getTime():null;
const turno=()=>prueba()||admin()?new Date().toDateString():dia();
const dia=()=>prueba()||admin()?1:t0?Math.floor((Date.now()-t0)/864e5)+1:0,activo=()=>dia()>=1&&dia()<=DIAS;
let ocupado=false,demo={own:[]};
/* modo prueba: se guarda en este navegador; los giros se renuevan cada día, los premios se quedan */
const hoy=()=>new Date().toDateString();
try{demo=JSON.parse(localStorage.getItem('circo-demo'))||demo}catch(e){}
const datos=()=>{if(!prueba())return shopS();if(demo.fecha!==hoy())demo={own:demo.own||[],fecha:hoy()};return demo},tengo=id=>(datos().own||[]).includes(id);
const estado=()=>{const c=datos().circo||{};return{usados:c.dia===turno()?c.usados:0,fallos:c.fallos||0}};
const n=()=>P.filter(p=>tengo(p[0])).length;
/* premios que ya se pueden equipar desde el baúl */
TITLES.circo={t:'Rey del Circo',ic:'🤡'};TT_TIER.circo='rar';
if(!FRAME_IDS.includes('circo'))FRAME_IDS.push('circo');
P.find(p=>p[0]==='frame_circo')[2]='<span class="frw frw-circo"><span class="av">🤡</span></span>';
SHOP_BASE.push({id:'frame_circo',k:'frame',fr:'circo',n:'Marco Carpa',d:'Premio del Circo.',p:0,until:1},{id:'title_circo',k:'title',tt:'circo',n:'Rey del Circo',d:'Premio del Circo.',p:0,until:1});
const css=document.createElement('style');css.textContent=`
.av.fr-circo.fr-circo{box-shadow:0 0 0 2px #fff,0 0 0 4px #e11d48,0 0 10px 4px #ffd60a;animation:frCiMini 1.2s ease-in-out infinite}@keyframes frCiMini{0%,100%{box-shadow:0 0 0 2px #fff,0 0 0 4px #e11d48,0 0 10px 4px #ffd60a}50%{box-shadow:0 0 0 2px #ffd60a,0 0 0 4px #fff,0 0 12px 5px #e11d48}}
.frw.frw-circo{padding:7px;background:repeating-conic-gradient(from var(--fa,0deg),#e11d48 0 20deg,#fff 20deg 40deg);box-shadow:0 0 0 2px #ffd60a,0 0 18px 4px rgba(255,214,10,.65)}
.frw.frw-circo>.av{outline:2px solid #ffd60a}
.frw.frw-circo::before{content:'🎪';font-size:22px;top:-20px;left:50%;right:auto;bottom:auto;transform:translateX(-50%);text-shadow:none;animation:frCiCarpa 1.4s ease-in-out infinite}
.frw.frw-circo::after{content:'🎈';font-size:19px;right:-12px;bottom:-4px;left:auto;top:auto;text-shadow:none;animation:frCiGlobo 2.2s ease-in-out infinite}
@keyframes frCiCarpa{0%,100%{transform:translateX(-50%) rotate(-10deg)}50%{transform:translateX(-50%) translateY(-4px) rotate(10deg)}}
@keyframes frCiGlobo{0%,100%{transform:translateY(2px) rotate(-8deg)}50%{transform:translateY(-8px) rotate(10deg)}}
.ci-pv .frw-circo>.av{width:40px;height:40px;display:flex;align-items:center;justify-content:center;font-size:24px;background:#2a0f45}
.ci-box{border:5px solid #ffd60a;border-radius:22px;background:#2a0f45;color:#fff;padding:0 10px 14px;overflow:hidden;text-align:center;max-width:460px;margin:0 auto 16px}
.ci-awn{height:28px;margin:0 -10px;background:repeating-linear-gradient(90deg,#e11d48 0 28px,#fff 28px 56px)}.ci-box h2{margin:14px 0;color:#ffd60a;text-shadow:2px 2px #e11d48}
.ci-num{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:0 0 18px}.ci-num div{padding:14px 6px;border-radius:16px;background:#ffffff14;border:2px solid #ffd60a;font-size:14px;font-weight:800}.ci-num b{display:block;font-size:38px;color:#ffd60a}
.ci-g{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.ci-c{min-width:0;background:#160826;border:2px solid var(--k);border-radius:12px;padding:6px 2px}.ci-c b{display:block;font-size:11px}.ci-c small{font-size:9px;font-weight:900;color:var(--k)}
.ci-c.got{box-shadow:0 0 12px var(--k)}.ci-c.got small:after{content:' ✓'}.ci-c.sel{background:#ffd60a55;transform:scale(1.08)}
.ci-pv{height:66px;display:flex;align-items:center;justify-content:center}.ci-pv svg{max-height:62px}.ci-pv .tt{font-size:10px;font-weight:800;border:2px solid #38bdf8;border-radius:99px;padding:5px}
.ci-pv .pl{width:80px;border:2px solid #ffd60a;border-radius:8px;overflow:hidden}.ci-pv .pl i{display:block;height:22px;background:repeating-linear-gradient(90deg,#e11d48 0 10px,#fff 10px 20px)}.ci-pv .pl p{display:flex;gap:2px;margin:5px 3px}.ci-pv .pl b{flex:1;font-size:9px}
.ci-btn{display:block;width:100%;margin-top:14px;border:0;border-radius:99px;padding:15px;font-weight:900;font-size:17px;background:#e11d48;color:#fff}
.ci-ov{position:fixed;inset:0;z-index:10000;overflow-y:auto;background:#0d0416f2;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:safe center;padding:20px;text-align:center}
.ci-bub{background:#fff;color:#2a0a3a;border:4px solid #ffd60a;border-radius:24px;padding:18px;max-width:320px;font-size:17px;font-weight:700}`;
document.head.appendChild(css);
const celda=([id,nom,pv,r,c])=>`<div class="ci-c${tengo(id)?' got':''}" data-i="${id}" style="--k:${c}"><div class="ci-pv">${pv}</div><b>${nom}</b><small>${r}</small>${probar(id)}</div>`;
/* sonidos propios, generados en el navegador */
let AC,mudo=false,paso_=0;try{mudo=localStorage.getItem('circo-mudo')==='1'}catch(e){}
function nota(f,d=.15,t=0,tipo='square',v=.08){if(mudo)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();const o=AC.createOscillator(),g=AC.createGain(),a=AC.currentTime+t;o.type=tipo;o.frequency.value=f;g.gain.setValueAtTime(v,a);g.gain.exponentialRampToValueAtTime(.001,a+d);o.connect(g);g.connect(AC.destination);o.start(a);o.stop(a+d)}catch(e){}}
const bocina=()=>[0,.22].forEach(t=>nota(230,.18,t,'sawtooth',.15)),fanfarria=()=>[523,659,784,1047,784,1047].forEach((f,i)=>nota(f,i===5?.6:.16,i*.13,'square',.1)),fallo=()=>[392,370,349,262].forEach((f,i)=>nota(f,i===3?.6:.22,i*.22,'sawtooth',.1));
const MEL=[659,622,587,554,523,554,587,622,659,784,698,659,587,0,494,0,523,659,784,659,880,784,698,587,523,0,392,0,523,0,0,0];
setInterval(()=>{const on=activo()&&typeof S!=='undefined'&&(document.querySelector('.ci-ov')||(S.v==='comunidad'&&S.commTab==='circo'));if(!on||document.hidden){paso_=0;return}const i=paso_++%MEL.length;if(MEL[i])nota(MEL[i],.14,0,'square',.035);if(i%4===0)nota(i%8?98:131,.2,0,'triangle',.12);else if(i%4===2)nota(262,.08,0,'triangle',.06)},170);
window.ciMudo=()=>{mudo=!mudo;try{localStorage.setItem('circo-mudo',mudo?'1':'0')}catch(e){}R()};
window.ciProbar=id=>{if(id==='snd_circo')return bocina();lluvia(id==='fx_globos'?'glob':'conf')};
const probar=id=>/^(fx_circo|fx_globos|snd_circo)$/.test(id)?`<button class="shtry" onclick="event.stopPropagation();ciProbar('${id}')">▶ Probar</button>`:'';
function caja(){const u=GIROS-estado().usados,fin=n()===9;return `<div class="ci-box"><div class="ci-awn"></div><h2>EL CIRCO DEL FREESTYLE</h2>${isAdmin()?'<button class="ci-btn" style="margin:0 0 12px;padding:8px" onclick="ciStats()">📊 Quién ha girado (solo tú)</button>':''}<button class="ci-btn" style="margin:0 0 12px;padding:8px" onclick="ciMudo()">${mudo?'🔇 Sonido apagado':'🔊 Sonido activado'}</button><div class="ci-num"><div>Giros hoy<b>${u}/${GIROS}</b></div><div>Tus premios<b>${n()}/9</b></div></div><p>⏳ Día ${dia()} de ${DIAS}</p><div class="ci-g">${P.map(celda).join('')}</div><button class="ci-btn" onclick="ciGirar()"${!u||fin?' disabled style="opacity:.5"':''}>${fin?'🏆 ¡Completado!':u?`🎁 GIRAR · ${PRECIO} monedas`:'Vuelve mañana'}</button></div>`}
function capa(html){const o=document.createElement('div');o.className='ci-ov';o.innerHTML=html;document.body.appendChild(o);return o}
const salta=e=>e.animate([{transform:'rotate(-9deg)'},{transform:'rotate(9deg) translateY(-12px)'}],{duration:600,iterations:6,direction:'alternate'});
window.ciGirar=async()=>{const st=estado();if(ocupado||!activo()||st.usados>=GIROS||n()===9)return;
 if(!prueba()&&coinBal()<PRECIO)return achFail('Te faltan '+(PRECIO-coinBal())+' monedas.');
 ocupado=true;const libres=P.filter(p=>!tengo(p[0])),gana=st.fallos>=2||Math.random()<.5,premio=libres[Math.random()*libres.length|0],s=datos();
 const antes=P.map(celda).join('');
 const nx={...s,own:gana?[...(s.own||[]),premio[0]]:(s.own||[]),spent:(s.spent||0)+PRECIO,circo:{dia:turno(),tot:(s.circo?s.circo.tot||s.circo.usados||0:0)+1,usados:st.usados+1,fallos:gana?0:st.fallos+1}};
 if(prueba()){demo=nx;try{localStorage.setItem('circo-demo',JSON.stringify(demo))}catch(e){}}else{let ok=false;try{ok=await shopSave(nx,'No se pudo girar.')}catch(e){console.error(e);achFail('No se pudo girar: '+e.message)}if(!ok){ocupado=false;return}}
 const o=capa(`<div class="ci-cl">${CLOWN}</div><div class="ci-box"><div class="ci-g" style="padding-top:14px">${antes}</div></div>`),c=[...o.querySelectorAll('.ci-c')],l=c.filter(x=>libres.some(p=>p[0]===x.dataset.i));
 salta(o.querySelector('.ci-cl'));let i=0;
 (function paso(){c.forEach(x=>x.classList.remove('sel'));if(i<24){l[i++%l.length].classList.add('sel');nota(i%2?880:660,.05,0,'square',.1);return setTimeout(paso,60+i*i*.55)}fin()})();
 function fin(){(gana?fanfarria:fallo)();o.innerHTML=`<h2>${gana?'¡PREMIO!':'¡Honk! Nada esta vez'}</h2><div class="ci-pv" style="transform:scale(2.4);margin:60px">${gana?premio[2]:'<span style="font-size:40px">🤡</span>'}</div><p>${gana?premio[1]+' · enviado a tu baúl':estado().fallos>=2?'El próximo giro tiene premio seguro.':'El payaso se quedó con la suerte.'}</p><button class="ci-btn" style="max-width:240px">Seguir</button>`;
  o.children[1].animate([{transform:'scale(0) rotate(-360deg)'},{transform:'scale(2.4)'}],{duration:900,easing:'ease-out'});
  if(gana)for(let k=0;k<50;k++){const e=document.createElement('i');e.style.cssText=`position:fixed;top:-14px;left:${Math.random()*100}%;width:8px;height:13px;background:${['#e11d48','#ffd60a','#22d3ee','#c084fc'][k%4]}`;o.append(e);e.animate([{transform:'none'},{transform:`translateY(105vh) rotate(${Math.random()*900}deg)`}],{duration:1500+Math.random()*1500,fill:'forwards'})}
  o.querySelector('button').onclick=()=>{o.remove();ocupado=false;R()}}};
window.ciActivo=()=>activo();
window.ciTab=()=>{S.commTab='circo';go('comunidad');R()};
const comu=VIEW.comunidad;
VIEW.comunidad=function(){if(!activo()){if(S.commTab==='circo')S.commTab='tablas';return comu.apply(this,arguments)}
 const mio=S.commTab==='circo';if(mio)S.commTab='tablas';const h=comu.apply(this,arguments);if(mio)S.commTab='circo';
 const t=document.createElement('template');t.innerHTML=h;const seg=t.content.querySelector('.seg');if(!seg)return h;
 if(mio)seg.querySelectorAll('.on').forEach(x=>x.classList.remove('on'));
 const b=document.createElement('button');b.textContent='🎪 Evento';b.className=mio?'on':'';b.setAttribute('onclick','ciTab()');seg.appendChild(b);
 if(!mio)return t.innerHTML;return '<h1 class="pg">Comunidad</h1>'+seg.outerHTML+caja()};
/* Baúl: los premios se listan y se equipan como cualquier objeto  */
const EQ={fx_circo:['cfx','conf','fx',1500],fx_globos:['cfx','glob','fx',700],th_circo:['cth','1','color',700],bg_circo:['cbg','1','bg',1500],snd_circo:['csnd','1','extra',200]};
for(const id in EQ){const p=P.find(x=>x[0]===id);if(!p)continue;const[f,v,k,r]=EQ[id];SHOP_BASE.push({id,k,eq:[f,v],n:p[1],d:'Premio del Circo.',p:0,p0:r,until:1})}
const pv0=window.shopPv;window.shopPv=it=>{const p=it.id!=='pl_circo'&&!['suit','frame','title'].includes(it.k)&&/circo|globos/.test(it.id)&&P.find(x=>x[0]===it.id);return p?`<div class="shpv ci-pv">${p[2]}${probar(it.id)}</div>`:pv0(it)};
/* en modo prueba, el Baúl también ve los premios de prueba */
const own0=window.shopOwns;window.shopOwns=id=>own0(id)||(prueba()&&P.some(p=>p[0]===id)&&tengo(id));
const usa=f=>S.me&&shopS()[f];
const fx=document.createElement('style');fx.textContent=`
html.ci-th body{background:linear-gradient(160deg,#5b1650,#2a1b6b 55%,#0f4c6e) fixed!important}
html.ci-bg body:after{content:'';position:fixed;inset:0;z-index:9000;pointer-events:none;opacity:.55;background:repeating-linear-gradient(90deg,#e11d48 0 18px,#fff 18px 36px) top/100% 16px no-repeat,radial-gradient(circle,#ffd60a 3px,transparent 4px) 0 20px/34px 34px repeat-x}
`;
document.head.appendChild(fx);
function lluvia(t){for(let k=0;k<40;k++){const e=document.createElement('i');e.textContent=t==='glob'?'🎈':'';e.style.cssText=`position:fixed;z-index:10001;pointer-events:none;left:${Math.random()*95}%;${t==='glob'?'bottom:-40px;font-size:30px':'top:-14px;width:8px;height:13px;background:'+['#e11d48','#ffd60a','#22d3ee','#c084fc'][k%4]}`;document.body.append(e);e.animate([{transform:'none'},{transform:`translateY(${t==='glob'?-115:105}vh) rotate(${t==='glob'?20:700}deg)`}],{duration:1800+Math.random()*1500,fill:'forwards'}).onfinish=()=>e.remove()}}
function fiesta(){const t=usa('cfx');if(t)lluvia(t);if(usa('csnd'))bocina()}
let antesV='';setInterval(()=>{const c=document.documentElement.classList;c.toggle('ci-th',!!usa('cth'));c.toggle('ci-bg',!!usa('cbg'));if(S.v==='res'&&antesV==='vote')fiesta();antesV=S.v},400);
/* Traje Bufón para la mascota: cuatro piezas en sus zonas */
const L='stroke="#2a0a3a" stroke-width="2.5" stroke-linejoin="round"',bola=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#ffd60a" ${L}/>`;
const PZ=[['ci_gorro','head','Gorro de Bufón','🤡',`<path d="M40 66C26 56 18 40 24 30C38 34 50 44 58 58Z" fill="#e11d48" ${L}/><path d="M100 66C114 56 122 40 116 30C102 34 90 44 82 58Z" fill="#7c3aed" ${L}/><path d="M52 62C56 40 62 26 70 18C78 26 84 40 88 62Z" fill="#ff7a00" ${L}/><path d="M38 70Q70 48 102 70L98 62Q70 44 42 62Z" fill="#ffd60a" ${L}/>${bola(24,30,6)}${bola(116,30,6)}${bola(70,18,6)}`],
['ci_gola','neck','Gola de Circo','🎀',`<path d="M38 112L48 128L58 116L70 132L82 116L92 128L102 112Q70 126 38 112Z" fill="#fff" ${L}/>${bola(70,122,4)}`],
['ci_capa','back','Capa de Carpa','🎪',`<path d="M42 100L14 162Q42 150 70 166Q98 150 126 162L98 100Z" fill="#e11d48" ${L}/><path d="M55 104L42 155M85 104L98 155" stroke="#fff" stroke-width="8"/>`],
['ci_aura','aura','Aura de Función','🎊',['18,50,#22d3ee','122,62,#ffd60a','12,108,#e11d48','128,116,#c084fc','34,8,#ffd60a','108,6,#22d3ee'].map(v=>{const[x,y,c]=v.split(',');return `<circle class="stk-nt" cx="${x}" cy="${y}" r="5" fill="${c}"/>`}).join('')]];
for(const[id,slot,nom,ic,svg]of PZ){OUTFITS.push({id,slot,n:nom,ic,need:99999,set:'suit_circo'});STK_ART[id]=svg}
SUITS.suit_circo={ids:PZ.map(p=>p[0]),f1:'#E11D48',f2:'#FFD60A'};
SHOP_BASE.push({id:'suit_circo',k:'suit',n:'Traje Bufón',d:'Premio del Circo.',p:0,p0:3000,until:1});
const wear0=window.stkWear;window.stkWear=fit=>{const w=wear0(fit);for(const[id,slot,,,svg]of PZ)if(Array.isArray(fit)&&fit.includes(id))w[slot]=svg;return w};
/* la planilla entra en la lista de diseños de la app, así sale al votar y en el Baúl */
PL_D.push({id:'circo',n:'Planilla Pista',c:['#E11D48','#FFD60A'],r:16,m:18,h:'repeating-linear-gradient(90deg,#be123c 0 22px,#7f1d1d 22px 44px)',p:'radial-gradient(circle,color-mix(in srgb,var(--ac2) 22%,transparent) 2px,transparent 3px) 0 0/22px 22px'});
/* rareza igual que en la ruleta, fuera de la venta, y se rehace la lista de la tienda */
const RZ={'LEGENDARIO':500,'ÉPICO':300,'RARO':150,'COMÚN':1},all0=window.shopAll;
window.shopAll=()=>{const a=all0();a.forEach(it=>{const p=P.find(x=>x[0]===it.id);if(p){it.p0=RZ[p[3]];it.until=1}});return a};
_shopAll=null;
/* Planilla Pista: misma estructura que las demás, con payaso que se ríe y hace malabares */
const show=(cls)=>`<div class="ci-show ${cls}"><div class="ci-luz"></div><div class="ci-payaso">${CLOWN}</div><i style="--d:0s;--c:#22d3ee"></i><i style="--d:-.4s;--c:#ffd60a"></i><i style="--d:-.8s;--c:#c084fc"></i><b>¡JA JA!</b><b>¡JA!</b></div>`;
const pv1=window.shopPv;window.shopPv=it=>it.id==='pl_circo'?pv1(it).replace(/<\/div><\/div>$/,show('mini')+'</div></div>'):pv1(it);
const voto=VIEW.vote;VIEW.vote=function(){const h=voto.apply(this,arguments);return S.me&&S.me.pl==='circo'?show('grande')+h:h};
const an=document.createElement('style');an.textContent=`
.pld-circo{position:relative}.ci-show{pointer-events:none;overflow:hidden}.ci-show.mini{position:absolute;inset:0;border-radius:inherit}
.ci-show.grande{position:relative;height:118px;margin:0 0 10px;border-radius:18px;border:3px solid #ffd60a;background:repeating-linear-gradient(90deg,#be123c 0 26px,#7f1d1d 26px 52px)}
.ci-luz{position:absolute;inset:-50% 0;background:conic-gradient(from 0deg,transparent 0 40deg,#fff5 55deg,transparent 70deg 200deg,#ffd60a55 215deg,transparent 230deg);animation:ciLuz 5s linear infinite}
.ci-payaso{position:absolute;right:8px;top:4px;width:74px;transform-origin:50% 60%;animation:ciRisa 1.8s ease-in-out infinite}.ci-payaso svg{width:100%;height:auto}
.grande .ci-payaso{left:50%;margin-left:-55px;right:auto;width:110px}
.ci-show i{position:absolute;width:11px;height:11px;border-radius:50%;background:var(--c);border:2px solid #2a0a3a;right:40px;top:30px;animation:ciBola 1.2s linear infinite;animation-delay:var(--d)}.grande i{right:50%;top:50px;width:16px;height:16px}
.ci-show b{position:absolute;right:82px;top:12px;font:900 13px Impact,'Arial Black',sans-serif;color:#ffd60a;text-shadow:2px 2px #2a0a3a;animation:ciJa 1.8s ease-out infinite}.ci-show b+b{top:34px;right:96px;animation-delay:.6s}.grande b{font-size:24px;right:14%}.grande b+b{right:auto;left:14%;top:60px}
@keyframes ciRisa{0%,100%{transform:rotate(-7deg)}25%{transform:translateY(-6px) rotate(6deg) scale(1.06,.95)}50%{transform:rotate(-5deg) scale(.96,1.06)}75%{transform:translateY(-5px) rotate(8deg)}}
@keyframes ciBola{0%{transform:translate(-34px,20px)}25%{transform:translate(-18px,-26px)}50%{transform:translate(34px,20px)}75%{transform:translate(0,30px)}100%{transform:translate(-34px,20px)}}
@keyframes ciJa{0%{opacity:0;transform:scale(.4) rotate(-12deg)}30%{opacity:1;transform:scale(1.2) rotate(6deg)}100%{opacity:0;transform:translateY(-14px)}}
@keyframes ciLuz{to{transform:rotate(360deg)}}`;document.head.appendChild(an);
/* estadísticas del evento, solo para el admin */
window.ciStats=async()=>{if(!isAdmin())return;const o=document.createElement('div');o.style.cssText='position:fixed;inset:0;z-index:10002;background:#1a0b2ef7;color:#fff;overflow:auto;padding:max(20px,env(safe-area-inset-top)) 16px 40px';
 const cierra='<button class="ci-btn" style="margin:0 0 14px" onclick="this.parentNode.remove()">Cerrar</button>';o.innerHTML=cierra+'Cargando…';document.body.appendChild(o);
 try{const fm=FB.fm,q=await fm.getDocs(fm.collection(FB.db,'users')),l=[];q.docs.forEach(x=>{const d=x.data(),c=d.shop&&d.shop.circo;if(c)l.push({u:String(d.u||x.id).replace(/[<&]/g,''),n:c.tot||c.usados||0,yo:x.id===S.me.uid,dia:c.dia})});
  l.sort((a,b)=>b.n-a.n);o.innerHTML=cierra+`<h2>🎪 ${l.length} ${l.length===1?'persona ha girado':'personas han girado'}</h2><p>${l.reduce((t,x)=>t+x.n,0)} giros en total</p>`+l.map((x,i)=>`<p style="display:flex;justify-content:space-between;border-bottom:1px solid #fff3;padding-bottom:8px"><span>${i+1}. ${x.u}${x.yo?' (tú)':''}</span><b>${x.n} ${x.n===1?'giro':'giros'}</b></p>`).join('')}
 catch(e){o.innerHTML=cierra+'No se pudo cargar la lista: '+(e.code||e.message)}};
/* bienvenida la primera vez y recordatorio cada día */
function saluda(){if(!activo()||!S.me||estado().usados>=GIROS||n()===9||!((S.me.shop||{}).hr||{}).v||document.querySelector('.ci-ov,.gu'))return;
 const clave=(prueba()?'circo-prueba:':'circo-saludo:')+S.me.uid,marca=new Date().toDateString();let v=null;try{v=JSON.parse(localStorage.getItem(clave))}catch(e){}
 if(v===marca)return;
 const pasos=v===null?['🎪 ¡NUEVO EVENTO!<br>El Circo del Freestyle',`¡La carpa abre ${DIAS} días! Hay 9 premios en mi caja. Cada giro cuesta ${PRECIO} monedas.`]:[`🤡 ¡Hola otra vez! Hoy tienes ${GIROS-estado().usados} giros disponibles.`];
 let i=0;const o=capa('');const pinta=()=>{const ult=i===pasos.length-1;o.innerHTML=`<div class="ci-bub">${pasos[i]}<button class="ci-btn">${ult?'¡Llévame!':'OK'}</button></div><div class="ci-cl">${CLOWN}</div>`;
  salta(o.querySelector('.ci-cl'));o.querySelector('button').onclick=()=>{bocina();if(!ult){i++;return pinta()}o.remove();try{localStorage.setItem(clave,JSON.stringify(marca))}catch(e){}ciTab()}};pinta()}
setInterval(saluda,3000);
})();
