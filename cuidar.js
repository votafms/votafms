/* ===== Cuidar a tu Cabezón (sin castigos: solo sube de nivel) ===== */
(function(){
/* id: [botón, horas de espera, XP, duración ms, objetos, frase] */
const A={comer:['🍔 Comer',2,15,3200,['🍔','🍟','🥤'],'¡Qué rico!'],
rap:['🎤 Entrenar',3,25,4200,['🎵','🎶','🔥'],'¡Barra!'],
jugar:['🏀 Jugar',2,15,3600,['🏀','⭐','🏀'],'¡Canasta!'],
banar:['🛁 Bañar',4,20,3800,['🫧','💧','🫧'],'¡Como nuevo!'],
dormir:['😴 Dormir',6,20,4600,['💤','🌙','💤'],'Zzz…']};
const MOV={comer:[[{transform:'none'},{transform:'scale(1.07,.93)'},{transform:'none'}],400],
rap:[[{transform:'rotate(-7deg)'},{transform:'translateY(-16px) rotate(7deg)'},{transform:'rotate(-7deg)'}],666],
jugar:[[{transform:'none'},{transform:'scale(1.1,.88)',offset:.2},{transform:'translateY(-55px)',offset:.6},{transform:'none'}],720],
banar:[[{transform:'rotate(-5deg)'},{transform:'rotate(5deg)'},{transform:'rotate(-5deg)'}],300],
dormir:[[{transform:'rotate(8deg) scale(1)'},{transform:'rotate(10deg) scale(1.05)'},{transform:'rotate(8deg) scale(1)'}],1800]};
Object.assign(A,{gym:['🏋️ Gimnasio',0,25,4000,['💪','🏋️','💦'],'¡Qué fuerza!'],paseo:['🚶 Pasear',0,12,4200,['🌳','☀️','🦋'],'¡Qué buen paseo!'],
juegos:['🎮 Videojuegos',0,12,3800,['🎮','👾','🏆'],'¡Récord!'],helado:['🍦 Helado',0,5,3000,['🍦','🍨','✨'],'¡Fresquito!']});
Object.assign(MOV,{gym:[[{transform:'none'},{transform:'scale(1.15,.8)'},{transform:'scale(.92,1.1)'},{transform:'none'}],800],paseo:[[{transform:'translateX(-55px) rotate(-5deg)'},{transform:'translateX(0) translateY(-10px)'},{transform:'translateX(55px) rotate(5deg)'},{transform:'translateX(0) translateY(-10px)'},{transform:'translateX(-55px) rotate(-5deg)'}],2100],
juegos:[[{transform:'none'},{transform:'translateX(-9px) rotate(-4deg)'},{transform:'translateX(9px) rotate(4deg)'},{transform:'none'}],380],helado:[[{transform:'none'},{transform:'rotate(9deg) scale(1.05)'},{transform:'none'}],750]});
const COSTE={comer:20,rap:30,jugar:25,banar:15,dormir:0,gym:35,paseo:15,juegos:20,helado:10};
let ac,ocupado=false;
function tono(t,f,f2,d,tipo,v){const o=ac.createOscillator(),g=ac.createGain();t+=ac.currentTime;o.type=tipo;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f2,t+d);
 g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)}
function ruido(t,d,f,v){const n=ac.createBuffer(1,ac.sampleRate*d,ac.sampleRate),x=n.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*(1-i/x.length);
 const s=ac.createBufferSource(),q=ac.createBiquadFilter(),g=ac.createGain();s.buffer=n;q.type='bandpass';q.frequency.value=f;g.gain.value=v;s.connect(q).connect(g).connect(ac.destination);s.start(ac.currentTime+t)}
const SON={comer(){for(let i=0;i<7;i++){ruido(i*.4,.12,900+i%2*700,.7);ruido(i*.4+.14,.08,2200,.35)}tono(2.9,300,600,.25,'sine',.25)},
rap(){for(let i=0;i<12;i++){const t=i*.333;if(i%4==0||i%4==3)tono(t,140,40,.22,'sine',.7);if(i%4==2)ruido(t,.18,1800,.7);ruido(t,.04,8000,.3);tono(t,[55,55,65,49][i%4],50,.3,'triangle',.3)}},
jugar(){for(let i=0;i<5;i++)tono(i*.72,220,70,.18,'sine',.6);ruido(3,.4,3500,.5);[523,659,784].forEach((f,i)=>tono(3.1+i*.1,f,f,.3,'triangle',.25))},
banar(){ruido(0,3.4,5000,.18);for(let i=0;i<22;i++){const f=350+Math.random()*700;tono(i*.16,f,f*2.2,.09,'sine',.2)}},
gym(){for(let i=0;i<5;i++){tono(i*.8,90,220,.35,'sawtooth',.15);ruido(i*.8+.4,.15,300,.9)}},
paseo(){for(let i=0;i<12;i++)ruido(i*.34,.07,500+i%2*200,.8);[1,2.3,3.2].forEach(t=>{tono(t,2200,3200,.12,'sine',.15);tono(t+.15,2600,3600,.1,'sine',.15)})},
juegos(){[330,392,494,659,494,587,784,988,784,1047].forEach((f,i)=>tono(i*.2,f,f,.14,'square',.09));[1047,1319,1568].forEach((f,i)=>tono(2.4+i*.12,f,f,.25,'square',.1))},
helado(){for(let i=0;i<5;i++)ruido(i*.45,.18,1400,.5);tono(2.4,400,900,.35,'sine',.25)},
dormir(){[523,392,440,330,349,392,262].forEach((f,i)=>tono(i*.6,f,f,.8,'sine',.18))}};
const datos=()=>{const c=(S.me&&shopS().cuid)||{};return {id:c.id,xp:c.xp||{},m:c.m||{},premio:c.premio||1}};
const nivel=x=>Math.floor(Math.sqrt(x/100))+1,tope=v=>Math.max(0,Math.min(100,v)),SIESTA=72e5;
/* estado actual: e=energía, c=comida, l=limpieza, zz=cuándo se durmió */
function estado(d){const s=d.m[d.id]||{e:80,c:60,l:70,ts:Date.now()},h=(Date.now()-s.ts)/36e5,dur=s.zz?Math.min(Date.now()-s.zz,SIESTA):0;
 return {e:tope(s.zz?s.e+40*dur/36e5:s.e-3*h),c:tope(s.c-(s.zz?5:8)*h),l:tope(s.l-(s.zz?1:5)*h),zz:s.zz||0}}
/* por qué no puede hacer algo ahora */
function no(k,s){if(s.zz)return 'Está durmiendo';
 if(S.me&&coinBal()<COSTE[k])return 'Faltan monedas';
 if(k==='gym'&&(s.e<25||s.c<25))return s.e<25?'Muy cansado':'Tiene hambre';
 if((k==='paseo'||k==='juegos')&&s.e<10)return 'Muy cansado';
 if(k==='helado'&&s.c>=90)return 'Está lleno';
 if(k==='comer'&&s.c>=85)return 'Está lleno';
 if(k==='rap'){if(s.e<25)return 'Muy cansado';if(s.c<25)return 'Tiene hambre'}
 if(k==='jugar'&&s.e<20)return 'Muy cansado';
 if(k==='banar'&&s.l>=75)return 'Ya está limpio';
 if(k==='dormir'&&s.e>=60)return 'No tiene sueño';return ''}
const EF={comer:{c:35,l:-8},rap:{e:-25,c:-20,l:-20},jugar:{e:-20,c:-10,l:-25},banar:{l:100},dormir:{},gym:{e:-25,c:-15,l:-20},paseo:{e:-10,c:-5,l:-10},juegos:{e:-10,c:-5},helado:{c:15,l:-5}};
const antojo=()=>['comer','rap','jugar','banar'][Math.floor(Date.now()/864e5)%4];
/* guarda; cobra la acción y paga 1000 monedas por cada nivel nuevo (una sola vez por nivel) */
function guarda(d,s,x,coste){const t=shopS(),n=nivel(x),sube=Math.max(0,n-d.premio);
 return shopSave({...t,spent:(t.spent||0)+(coste||0),bonus:(t.bonus||0)+sube*1000,cuid:{id:d.id,premio:Math.max(d.premio,n),xp:{...d.xp,[d.id]:x},m:{...d.m,[d.id]:{...s,ts:Date.now()}}}},'No se pudo guardar.').then(ok=>{if(ok&&sube)setTimeout(()=>aviso('🎉 ¡Nivel '+n+'! +'+sube*1000+' monedas'),2600);return ok})}
function aviso(t){const m=document.createElement('div');m.className='cu-ok';m.textContent=t;document.body.appendChild(m);setTimeout(()=>m.remove(),2500)}
window.cuElegir=id=>{if(!ocupado)shopSave({...shopS(),cuid:{...datos(),id}},'No se pudo guardar.')};
/* objetos de cada acción */
const O='stroke="#1c1411" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"';
const sv=(vb,c)=>`<svg viewBox="${vb}" width="100%">${c}</svg>`,r=(x,y,w,h,f,rx=6)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" ${O}/>`,ci=(x,y,q,f)=>`<circle cx="${x}" cy="${y}" r="${q}" fill="${f}" ${O}/>`,pa=(d,f='none')=>`<path d="${d}" fill="${f}" ${O}/>`;
const em=(t,n=80)=>sv('0 0 100 100',`<text x="50" y="80" font-size="${n}" text-anchor="middle">${t}</text>`);
const kf=(...t)=>t.map(transform=>({transform}));
/* [dibujo, izquierda %, abajo %, ancho %, movimiento, ms por vuelta] */
const ESC={
comer:()=>[[sv('0 0 200 70',pa('M10 15H190L175 40H25Z','#e5e7eb')+r(90,40,20,28,'#9ca3af')),15,0,70],
 ...['🍔','🍕','🍟'].map((t,i)=>[em(t),10+i*30,8,18,kf('none',`translate(${(1-i)*150}%,-260%) scale(1)`,`translate(${(1-i)*160}%,-280%) scale(0)`),900+i*150])],
rap:()=>[[sv('0 0 60 160',ci(30,28,22,'#9ca3af')+r(24,48,12,70,'#374151')+pa('M30 118V150M10 152H50')),62,2,17,kf('rotate(-8deg)','rotate(8deg)','rotate(-8deg)'),666],
 ...[2,78].map(x=>[sv('0 0 80 120',r(5,5,70,110,'#111827')+ci(40,35,15,'#6b7280')+ci(40,82,24,'#6b7280')),x,0,20,kf('scale(1)','scale(1.14)','scale(1)'),333])],
jugar:()=>[[sv('0 0 100 190',r(10,5,80,55,'#f8fafc')+r(34,24,32,24,'none',0)+pa('M50 60V188')+pa('M22 56H78L66 92H34Z M36 56L58 92M64 56L42 92')+pa('M22 56H78','#f97316')),70,8,28],
 [sv('0 0 60 60',ci(30,30,27,'#f97316')+pa('M3 30H57M30 3V57M10 10Q28 30 10 50M50 10Q32 30 50 50')),10,8,16,kf('none','translate(60%,60%)','translate(180%,-420%) rotate(240deg)','translate(385%,-330%) rotate(480deg)','translate(385%,40%) rotate(600deg)'),1800]],
banar:()=>[[sv('0 0 200 100',pa('M8 20H192Q185 92 140 92H60Q15 92 8 20Z','#f8fafc')+r(2,10,196,18,'#38bdf8',9)),10,0,80],
 [em('🚿'),8,62,24],...[0,1,2,3,4,5].map(i=>[sv('0 0 40 40',ci(20,20,17,'#e0f2fe')),20+i*11,18,7+i%3*3,kf('none',`translateY(-${250+i*70}%) scale(1.3)`),700+i*170]),
 [em('🦆'),66,16,15,kf('rotate(-12deg)','rotate(12deg)','rotate(-12deg)'),800]],
dormir:()=>[[sv('0 0 200 100',r(5,10,20,88,'#92400e')+r(20,48,175,40,'#60a5fa',14)+pa('M20 62Q100 40 195 62')),5,0,90,kf('scaleY(1)','scaleY(1.08)','scaleY(1)'),1800],
 [em('🌙'),76,68,18],[em('💤',60),62,45,16,kf('translateY(0) scale(.5)','translate(30%,-90%) scale(1.2)'),1500]],
gym:()=>[[sv('0 0 200 60',r(30,26,140,8,'#d1d5db',3)+r(12,4,20,52,'#374151')+r(168,4,20,52,'#374151')),10,6,80,kf('translateY(0)','translateY(-420%)','translateY(-420%)','translateY(0)'),800],[em('💦'),72,55,13,kf('translateY(0)','translateY(120%)'),500]],
paseo:()=>[...[0,1,2].map(i=>[em('🌳'),100,8,24,kf('translateX(0)','translateX(-560%)'),2100+i*500]),[em('☀️'),6,68,18,kf('rotate(0)','rotate(360deg)'),4000],[em('🐕'),66,0,18,kf('translateY(0)','translateY(-25%)','translateY(0)'),350]],
juegos:()=>[[sv('0 0 120 100',r(5,5,110,70,'#111827')+r(14,14,92,52,'#22d3ee',3)+pa('M60 75V95M35 95H85')+r(30,45,14,14,'#f43f5e',0)+r(70,28,14,14,'#a3e635',0)),2,42,30,kf('none','scale(1.05)','none'),300],
 [sv('0 0 100 60',pa('M20 10H80Q100 15 95 50Q85 62 70 42H30Q15 62 5 50Q0 15 20 10Z','#7c3aed')+pa('M22 26H38M30 18V34')+ci(70,24,5,'#f43f5e')),32,6,36,kf('rotate(-9deg)','rotate(9deg)','rotate(-9deg)'),260]],
helado:()=>[[sv('0 0 60 110',pa('M12 50L30 105L48 50Z','#d97706')+ci(30,42,20,'#f9a8d4')+ci(30,20,16,'#a7f3d0')+ci(30,5,5,'#ef4444')),64,14,18,kf('none','translate(-90%,-40%) rotate(-25deg)','none'),750]]};
function escena(k,sala,ms){sala.querySelectorAll('.cu-o').forEach(x=>x.remove());ESC[k]().forEach(([h,x,y,w,m,d])=>{const o=document.createElement('div');o.className='cu-o';o.style.cssText=`left:${x}%;bottom:${y}%;width:${w}%`;o.innerHTML=h;sala.appendChild(o);
 if(m)o.animate(m,{duration:d,iterations:Infinity,easing:k==='jugar'?'linear':'ease-in-out'});setTimeout(()=>o.remove(),ms)})}
function anima(k){const a=A[k],e=document.getElementById('cu-mz'),sala=document.getElementById('cu-sala');if(!e)return;
 const quieto=window.VCFG&&window.VCFG.noAnim;
 try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume();SON[k]()}catch(x){}
 sala.classList.toggle('noche',k==='dormir');if(quieto)return;escena(k,sala,a[3]);e.animate(MOV[k][0],{duration:MOV[k][1],iterations:a[3]/MOV[k][1],easing:'ease-in-out'});
 for(let i=0;i<14;i++){const p=document.createElement('i');p.textContent=a[4][i%3];p.style.left=8+Math.random()*80+'%';sala.appendChild(p);
  p.animate([{transform:'translateY(0) scale(.4)',opacity:0},{opacity:1,offset:.2},{transform:`translateY(${k==='comer'?120:-190}px) rotate(${Math.random()*80-40}deg) scale(1.3)`,opacity:0}],{duration:1400,delay:i*a[3]/18,fill:'both'}).onfinish=()=>p.remove()}}
window.cuHacer=k=>{const d=datos(),s=estado(d);if(ocupado||no(k,s))return;ocupado=true;anima(k);
 setTimeout(async()=>{ocupado=false;for(const q in EF[k])s[q]=tope(s[q]+EF[k][q]);if(k==='dormir')s.zz=Date.now();
  const x=d.xp[d.id]||0,gana=k==='dormir'?0:A[k][2]*(k===antojo()?2:1);
  if(await guarda(d,s,x+gana,COSTE[k]))aviso(A[k][5]+(gana?' +'+gana+' XP':''))},A[k][3])};
window.cuDespertar=async()=>{const d=datos(),s=estado(d);if(!s.zz||ocupado)return;ocupado=true;const gana=Math.round(20*Math.min(1,(Date.now()-s.zz)/SIESTA)),x=d.xp[d.id]||0;s.zz=0;
 const ok=await guarda(d,s,x+gana);ocupado=false;if(ok)aviso('☀️ ¡Buenos días!'+(gana?' +'+gana+' XP':''))};
const barra=(n,v,c)=>`<div class="cu-st"><span>${n}</span><div class="cu-barra"><span style="width:${v}%;background:${c}"></span></div></div>`;
VIEW.cuidar=()=>{const l=(S.me&&window.skMios&&skMios())||[],d=datos(),m=l.find(x=>x.k===d.id),volver=`<button class="btn s" onclick="go('cabezones')">← Volver</button>`;
 const lista=`<div class="cu-fila">${l.map(x=>`<button class="${x.k===d.id?'on':''}" onclick="cuElegir('${x.k}')">${skVestir(x.k,skCara(x.k),false)}<small>${x.n}</small></button>`).join('')}</div>`;
 if(!m)return volver+`<div class="hero"><h1>Elige tu Cabezón</h1><p>${l.length?'Será el que cuides. Puedes cambiarlo cuando quieras.':'Vota batallas para desbloquear tu primer Cabezón.'}</p></div>`+lista;
 const x=d.xp[d.id]||0,n=nivel(x),a=100*(n-1)**2,b=100*n*n,s=estado(d),fin=s.zz&&Date.now()-s.zz>=SIESTA,min=Math.ceil((s.zz+SIESTA-Date.now())/6e4);
 const dice=s.zz?(fin?'Ya descansé. ¡Despiértame!':'Zzz… me quedan '+min+' min'):s.c<25?'Me muero de hambre 🍔':s.e<20?'No puedo más, quiero dormir 😴':s.l<30?'Huelo un poco raro… 🛁':'Hoy tengo antojo de: '+A[antojo()][0]+' (XP x2)';
 return volver+`<div id="cu-sala" class="${s.zz?'noche':''}"><b>${m.n} · Nivel ${n}</b><div class="cu-barra"><span style="width:${(x-a)/(b-a)*100}%"></span></div><p>💬 ${dice}</p><div id="cu-mz" class="${s.zz?'zz':''}">${skVestir(d.id,skDibujo(d.id))}</div><button class="cu-ropa btn s" onclick="skMC('${d.id}');go('vestidor')">👕 Cambiar ropa</button></div>
${barra('⚡ Energía',s.e,'#facc15')}${barra('🍔 Comida',s.c,'#fb923c')}${barra('🫧 Limpieza',s.l,'#38bdf8')}
<div class="cu-acc">${s.zz?`<button onclick="cuDespertar()">☀️ Despertar<small>${fin?'Descanso completo':'Antes de tiempo: menos energía'}</small></button>`:Object.entries(A).map(([k,v])=>{const r=no(k,s);return `<button ${r?'disabled':''} onclick="cuHacer('${k}')">${v[0]}<small>${r||(k==='dormir'?'Siesta de 2 h · gratis':'+'+v[2]*(k===antojo()?2:1)+' XP · '+COSTE[k]+' 🪙')}</small></button>`}).join('')}</div><p class="mu">Cambiar de Cabezón (cada uno tiene su nivel y sus barras):</p>`+lista};
/* aviso en la página cuando necesita algo (como mucho uno cada 30 min) */
let ultimo=0;setInterval(()=>{if(typeof S==='undefined'||!S.me||S.v==='cuidar'||Date.now()-ultimo<18e5||document.querySelector('.gu,.cu-push'))return;const d=datos();if(!d.id)return;const s=estado(d);
 const t=s.zz?(Date.now()-s.zz>=SIESTA?'¡Ya desperté! Ven a verme':''):s.c<30?'¡Tengo hambre! 🍔':s.e<20?'Estoy muy cansado 😴':s.l<30?'Necesito un baño 🛁':'';if(!t)return;ultimo=Date.now();
 const e=document.createElement('button');e.className='cu-push';e.textContent='💛 Tu Cabezón: '+t;e.onclick=()=>{e.remove();go('cuidar')};document.body.appendChild(e);setTimeout(()=>e.remove(),9000)},60000);
const v0=VIEW.cabezones;VIEW.cabezones=function(){const h=v0.apply(this,arguments);return S.me?`<button class="es-big" onclick="go('cuidar')">💛 Cuidar a tu Cabezón</button>`+h:h};
const st=document.createElement('style');st.textContent=`#cu-sala{position:relative;overflow:hidden;text-align:center;color:#fff;padding:14px;margin:10px 0;border-radius:26px;background:radial-gradient(circle at 50% 45%,#f472b6,#6d28d9 45%,#140b33);transition:filter .6s}#cu-sala.noche{filter:brightness(.55) saturate(.7)}
#cu-mz{width:min(220px,62%);margin:30px auto 0;transform-origin:50% 100%}#cu-sala i{position:absolute;bottom:35%;font-size:30px;font-style:normal;pointer-events:none}
.cu-barra{height:10px;margin:8px 20px;border-radius:9px;background:#0006}.cu-barra span{display:block;height:100%;border-radius:9px;background:#fde047}
.cu-acc{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}.cu-acc button{padding:13px;border:0;border-radius:16px;background:linear-gradient(120deg,#7c3aed,#db2777);color:#fff;font-weight:800}.cu-acc button:disabled{background:#374151}.cu-acc small{display:block;opacity:.8}
.cu-fila{display:flex;gap:8px;overflow-x:auto;padding:6px 0}.cu-fila button{flex:none;width:80px;border:2px solid #6d28d9;border-radius:16px;background:#0f0a26;color:#fff}.cu-fila button.on{border-color:#fde047}
.cu-st{display:flex;align-items:center;gap:8px;font-size:13px}.cu-st>span{width:100px}.cu-st .cu-barra{flex:1;margin:5px 0}#cu-mz.zz{transform:rotate(8deg);animation:cu-z 3s ease-in-out infinite}@keyframes cu-z{50%{transform:rotate(10deg) scale(1.04)}}
.cu-push{position:fixed;top:12px;left:12px;right:12px;margin:auto;max-width:460px;z-index:11000;padding:15px;border:2px solid #fde047;border-radius:18px;background:#1e1147;color:#fff;font-weight:800}
.cu-o{position:absolute;z-index:2;pointer-events:none;line-height:0}
.cu-ok{position:fixed;left:50%;top:35%;transform:translateX(-50%);z-index:13000;padding:16px 24px;border-radius:18px;background:#fde047;color:#1c1411;font-weight:900;white-space:nowrap}`;document.head.appendChild(st);
})();
