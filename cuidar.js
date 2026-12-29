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
let ac,ocupado=false;
function tono(t,f,f2,d,tipo,v){const o=ac.createOscillator(),g=ac.createGain();t+=ac.currentTime;o.type=tipo;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f2,t+d);
 g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)}
function ruido(t,d,f,v){const n=ac.createBuffer(1,ac.sampleRate*d,ac.sampleRate),x=n.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*(1-i/x.length);
 const s=ac.createBufferSource(),q=ac.createBiquadFilter(),g=ac.createGain();s.buffer=n;q.type='bandpass';q.frequency.value=f;g.gain.value=v;s.connect(q).connect(g).connect(ac.destination);s.start(ac.currentTime+t)}
const SON={comer(){for(let i=0;i<7;i++){ruido(i*.4,.12,900+i%2*700,.7);ruido(i*.4+.14,.08,2200,.35)}tono(2.9,300,600,.25,'sine',.25)},
rap(){for(let i=0;i<12;i++){const t=i*.333;if(i%4==0||i%4==3)tono(t,140,40,.22,'sine',.7);if(i%4==2)ruido(t,.18,1800,.7);ruido(t,.04,8000,.3);tono(t,[55,55,65,49][i%4],50,.3,'triangle',.3)}},
jugar(){for(let i=0;i<5;i++)tono(i*.72,220,70,.18,'sine',.6);ruido(3,.4,3500,.5);[523,659,784].forEach((f,i)=>tono(3.1+i*.1,f,f,.3,'triangle',.25))},
banar(){ruido(0,3.4,5000,.18);for(let i=0;i<22;i++){const f=350+Math.random()*700;tono(i*.16,f,f*2.2,.09,'sine',.2)}},
dormir(){[523,392,440,330,349,392,262].forEach((f,i)=>tono(i*.6,f,f,.8,'sine',.18))}};
const datos=()=>{const c=(S.me&&shopS().cuid)||{};return {id:c.id,xp:c.xp||{},t:c.t||{}}};
const nivel=x=>Math.floor(Math.sqrt(x/50))+1;
const falta=(d,k)=>Math.max(0,(d.t[d.id+'_'+k]||0)+A[k][1]*36e5-Date.now());
window.cuElegir=id=>shopSave({...shopS(),cuid:{...datos(),id}},'No se pudo guardar.');
window.cuHacer=k=>{const d=datos(),a=A[k],e=document.getElementById('cu-mz'),sala=document.getElementById('cu-sala');if(ocupado||!e||falta(d,k))return;ocupado=true;
 try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume();SON[k]()}catch(x){}
 sala.classList.toggle('noche',k==='dormir');e.animate(MOV[k][0],{duration:MOV[k][1],iterations:a[3]/MOV[k][1],easing:'ease-in-out'});
 for(let i=0;i<14;i++){const p=document.createElement('i');p.textContent=a[4][i%3];p.style.left=8+Math.random()*80+'%';sala.appendChild(p);
  p.animate([{transform:'translateY(0) scale(.4)',opacity:0},{opacity:1,offset:.2},{transform:`translateY(${k==='comer'?120:-190}px) rotate(${Math.random()*80-40}deg) scale(1.3)`,opacity:0}],{duration:1400,delay:i*a[3]/18,fill:'both'}).onfinish=()=>p.remove()}
 setTimeout(async()=>{ocupado=false;const antes=nivel(d.xp[d.id]||0),xp=(d.xp[d.id]||0)+a[2];
  const ok=await shopSave({...shopS(),cuid:{id:d.id,xp:{...d.xp,[d.id]:xp},t:{...d.t,[d.id+'_'+k]:Date.now()}}},'No se pudo guardar.');
  if(ok){const m=document.createElement('div');m.className='cu-ok';m.textContent=nivel(xp)>antes?'🎉 ¡Nivel '+nivel(xp)+'!':a[5]+' +'+a[2]+' XP';document.body.appendChild(m);setTimeout(()=>m.remove(),2500)}},a[3])};
VIEW.cuidar=()=>{const l=(S.me&&window.skMios&&skMios())||[],d=datos(),m=l.find(x=>x.k===d.id),volver=`<button class="btn s" onclick="go('cabezones')">← Volver</button>`;
 const lista=`<div class="cu-fila">${l.map(x=>`<button class="${x.k===d.id?'on':''}" onclick="cuElegir('${x.k}')">${skVestir(x.k,skCara(x.k),false)}<small>${x.n}</small></button>`).join('')}</div>`;
 if(!m)return volver+`<div class="hero"><h1>Elige tu Cabezón</h1><p>${l.length?'Será el que cuides. Puedes cambiarlo cuando quieras.':'Vota batallas para desbloquear tu primer Cabezón.'}</p></div>`+lista;
 const x=d.xp[d.id]||0,n=nivel(x),a=50*(n-1)**2,b=50*n*n;
 return volver+`<div id="cu-sala"><b>${m.n} · Nivel ${n}</b><div class="cu-barra"><span style="width:${(x-a)/(b-a)*100}%"></span></div><div id="cu-mz">${skVestir(d.id,skDibujo(d.id))}</div></div>
<div class="cu-acc">${Object.entries(A).map(([k,v])=>{const f=falta(d,k),min=Math.ceil(f/6e4);return `<button ${f?'disabled':''} onclick="cuHacer('${k}')">${v[0]}<small>${f?'en '+(min>59?Math.floor(min/60)+' h ':'')+min%60+' min':'+'+v[2]+' XP'}</small></button>`}).join('')}</div><p class="mu">Cambiar de Cabezón (cada uno guarda su nivel):</p>`+lista};
const v0=VIEW.cabezones;VIEW.cabezones=function(){const h=v0.apply(this,arguments);return S.me?`<button class="es-big" onclick="go('cuidar')">💛 Cuidar a tu Cabezón</button>`+h:h};
const st=document.createElement('style');st.textContent=`#cu-sala{position:relative;overflow:hidden;text-align:center;color:#fff;padding:14px;margin:10px 0;border-radius:26px;background:radial-gradient(circle at 50% 45%,#f472b6,#6d28d9 45%,#140b33);transition:filter .6s}#cu-sala.noche{filter:brightness(.55) saturate(.7)}
#cu-mz{width:min(220px,62%);margin:30px auto 0;transform-origin:50% 100%}#cu-sala i{position:absolute;bottom:35%;font-size:30px;font-style:normal;pointer-events:none}
.cu-barra{height:10px;margin:8px 20px;border-radius:9px;background:#0006}.cu-barra span{display:block;height:100%;border-radius:9px;background:#fde047}
.cu-acc{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}.cu-acc button{padding:13px;border:0;border-radius:16px;background:linear-gradient(120deg,#7c3aed,#db2777);color:#fff;font-weight:800}.cu-acc button:disabled{background:#374151}.cu-acc small{display:block;opacity:.8}
.cu-fila{display:flex;gap:8px;overflow-x:auto;padding:6px 0}.cu-fila button{flex:none;width:80px;border:2px solid #6d28d9;border-radius:16px;background:#0f0a26;color:#fff}.cu-fila button.on{border-color:#fde047}
.cu-ok{position:fixed;left:50%;top:35%;transform:translateX(-50%);z-index:13000;padding:16px 24px;border-radius:18px;background:#fde047;color:#1c1411;font-weight:900;white-space:nowrap}`;document.head.appendChild(st);
})();
