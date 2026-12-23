/* Mascota: evolución, estados de ánimo, mensajes y pantalla ordenada */
(function(){
const EV=[{d:0,n:'Novato',ic:'🌱'},{d:7,n:'Promesa',ic:'🎤'},{d:30,n:'MC',ic:'🔊'},{d:100,n:'Estrella',ic:'⭐'},{d:365,n:'Leyenda',ic:'🏆'}];
const evo=d=>EV.reduce((a,e,i)=>d>=e.d?i:a,0);
const LS={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
const uid=()=>(S.me&&S.me.uid)||'';
const votedKey=()=>'vf_pv_'+uid();
const votes=()=>{const [d,c]=String(LS.get(votedKey())||'').split(':');return d===dkey()?+c||0:0};

/* ---------- Dibujo por etapa (se suma al dibujo de siempre) ---------- */
const star=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})"><path class="stk-sp" d="M0-9L2.6-2.8 9-2.8 3.8 1.6 5.8 8 0 4.2-5.8 8-3.8 1.6-9-2.8-2.6-2.8Z" fill="${c}"/></g>`;
const spk=x=>`<g transform="translate(${x} 134)"><rect width="22" height="34" rx="4" fill="#1F2937" stroke="#9CA3AF" stroke-width="1.5"/><circle cx="11" cy="10" r="4" fill="#6B7280"/><circle cx="11" cy="23" r="7" fill="#374151" stroke="var(--f1)" stroke-width="2"/></g>`;
function layers(i){let b='',f='';
 if(i>=4)b+='<path d="M70-20L8 168H44ZM70-20L96 168h36Z" fill="#FDE047" opacity=".13"/>';
 if(i>=1)b+=`<ellipse cx="70" cy="168" rx="${i>=3?66:52}" ry="9" fill="${i>=4?'#FACC15':i>=3?'#A855F7':'var(--f1)'}" opacity=".4"/>`;
 if(i>=2)b+=spk(-6)+spk(124);
 if(i>=3)f+=star(8,44,.9,'#FDE047')+star(134,36,1.1,'#FDE047')+star(130,108,.7,'#fff');
 if(i>=4)f+=['M14 120C0 98 2 70 16 52','M126 120C140 98 138 70 124 52'].map(p=>`<path d="${p}" fill="none" stroke="#FACC15" stroke-width="7" stroke-dasharray="3 6" stroke-linecap="round"/>`).join('');
 if(i>=1)f+=`<g transform="translate(112 150) rotate(20)"><rect x="-3" y="0" width="6" height="18" rx="3" fill="#111827"/><circle r="8" fill="${i>=4?'#FACC15':'#D1D5DB'}" stroke="#374151" stroke-width="2"/></g>`;
 return [b,f]}
const svg0=window.stkSvg;
window.stkSvg=function(n,on,fit){let h=svg0(n,on,fit);
 const mine=S.me&&fit===S.me.fit,[b,f]=layers(evo(mine?Math.max(n,stkDays()):n));
 return h.replace('</defs>','</defs>'+b).replace(/<\/svg>$/,f+'</svg>')};

/* ---------- Estado de ánimo ---------- */
function mood(){const h=new Date().getHours(),v=votes();
 if(S.stkLost)return {e:'😢',n:'Triste',t:'Perdimos la racha… ¡vamos otra vez!'};
 if(v>=3)return {e:'🤩',n:'Emocionada',t:'¡Hoy estamos que ardemos!'};
 if(v>0)return {e:'😄',n:'Feliz',t:'Buen voto. Me gustó esa.'};
 if(h<6)return {e:'😴',n:'Con sueño',t:'¿Batallas a esta hora? Zzz…'};
 return {e:'🥱',n:'Aburrida',t:'Todavía no hemos votado hoy.'}}

/* ---------- Pantalla ---------- */
window.streakH=function(){
 if(!S.me)return `<div class="masc"><div class="masc-stage">${stkSvg(0,false)}</div><p class="mu" style="text-align:center">Crea tu cuenta para encender tu racha.</p></div>`;
 const st=S.me.st||{n:0,best:0},n=st.n||0,d=stkDays(),i=evo(d),e=EV[i],nx=EV[i+1],m=mood(),tab=S.mascTab||'evo',f=stkTier(n).f;
 const pct=nx?Math.round((d-e.d)/(nx.d-e.d)*100):100;
 const tabs=[['evo','Evolución'],['ropa','Ropa'],['llama','Llama']].map(([k,t])=>`<button class="${tab===k?'on':''}" onclick="S.mascTab='${k}';R()">${t}</button>`).join('');
 let body='';
 if(tab==='ropa')body=stkFitH(n);
 else if(tab==='llama')body=`<div class="card">${stkTiersH(n)}</div>`;
 else body=`${isAdmin()?'<button class="btn s" style="margin-bottom:10px" onclick="rachaFix()">🔥 Devolver rachas cortadas</button>':''}<div class="card">${EV.map((x,k)=>`<div class="masc-ev${k===i?' on':''}${k>i?' lk':''}"><i>${k>i?'🔒':x.ic}</i><b>${x.n}</b><span>${k===i?'Actual':k<i?'✓':x.d+' días'}</span></div>`).join('')}</div>
  ${stkShowH()}<div class="card stk-sw"><div style="flex:1"><b>Mensajes de la mascota</b></div><button class="sw${LS.get('vf_masc_off')?'':' on'}" role="switch" aria-label="Mensajes de la mascota" onclick="mascMsgToggle()"><i></i></button></div><div class="card stk-sw"><div style="flex:1"><b>Voz de la mascota</b></div><button class="sw${LS.get('vf_masc_mute')?'':' on'}" role="switch" aria-label="Voz de la mascota" onclick="mascVoiceToggle()"><i></i></button></div>`;
 return `<div class="masc" style="--f1:${f[0]};--f2:${f[1]}">
  <div class="card masc-top"><div class="masc-say">${m.t}</div><div class="masc-stage" onclick="stkHop(this)">${stkSvg(n,n>0,S.me.fit)}</div>
  <div class="masc-row"><span>🔥 <b>${n}</b> ${n===1?'día':'días'}</span><span>${m.e} ${m.n}</span><span>Mejor: ${st.best||n}</span></div>
  <div class="masc-bar"><i style="width:${pct}%"></i></div><small class="mu">${nx?`${e.n} · faltan ${nx.d-d} días para ${nx.n}`:'Evolución máxima'}</small></div>
  <div class="masc-tabs">${tabs}</div>${body}</div>`};
/* Administrador: devuelve rachas cortadas desde el 20 dic (muestra la lista antes de tocar nada) */
window.rachaFix=async function(){if(!isAdmin())return;
 try{const today=dkey();usersCacheClear();const us=await B.listUsersFull();
  const hit=us.filter(u=>{const t=u.st;if(!t||!t.last||t.fx2||dgap(t.last,today)>1)return false;const n=+t.n||0,b=+t.best||0,ini=dgap('2026-12-20',t.last)-(n-1);return b>=3&&b>n&&ini>=0})
   .map(u=>({u,n:(+u.st.best)+(+u.st.n||0)}));
  if(!hit.length){alert('No hay rachas cortadas desde el 20 de diciembre.');return}
  if(!confirm('Se devolverán '+hit.length+' rachas:\n\n'+hit.slice(0,25).map(h=>h.u.u+': '+h.u.st.n+' → '+h.n).join('\n')+(hit.length>25?'\n… y '+(hit.length-25)+' más':'')))return;
  let ok=0,bad=0;
  for(const h of hit){const st={...h.u.st,n:h.n,best:h.n,fx2:1};
   try{await B.updateUser(h.u.uid,{st});ok++;if(S.me&&S.me.uid===h.u.uid){S.me={...S.me,st};S.stkLost=0}}catch(e){bad++;console.error('racha',h.u.u,e)}}
  usersCacheClear();R();alert('Rachas devueltas: '+ok+(bad?' · no se pudieron guardar: '+bad:''))}
 catch(e){console.error(e);alert('No se pudo revisar: '+(e.code||e.message))}};
window.mascMsgToggle=()=>{LS.set('vf_masc_off',LS.get('vf_masc_off')?'':'1');R()};

/* ---------- Mensajes según lo que haces ---------- */
const MSG={
 home:'¡Holaaa! ¿Qué votamos hoy?',lg:'¡Uy, mira esa tabla!',vote:'',perfil:'¡Guau, qué perfil tan pro!',user:'¡Ojito! ¿A quién espiamos?',search:'¡Yo te ayudo a buscar!',comunidad:'¡Cuánta gente! ¡Hola a todos!',album:'¡Cartaaas! ¿Cuál nos falta?',baul:'¡Mi cofre de tesoros!',tienda:'¿Me compras algo? ¡Porfiii!',clanes:'¡Equipo, equipo, equipo!',duos:'¡Tú y yo somos el mejor dúo!',pase:'¡Quiero el siguiente premio!',apuestas:'¡Uy, con cuidadito con las monedas!',luck:'¡Que salga el bueno, que salga!',res:'¡A ver quién ganó!',otro:'¡Aquí estoy contigo!',
 saveVote:'¡Bieeen! ¡Voto guardado!',tres:'¡Tres votos! ¡Eres una máquina!',shopBuy:'¡Síii, cosas nuevas! ¡Gracias!',shopEq:'¡Qué estilazo!',stkToggleFit:'¿Me queda bien? ¡Dime que sí!',setDiseno:'¡Planilla nueva, qué bonita!',setPl:'¡Cambiaste de planilla!',msClaim:'¡Misión cumplida, jefe!',lgClaim:'¡Regalito del día! ¡Yupi!',openChat:'¡Dile que le mando saludos!',openAuth:'¡Entra, que te espero!',
 fit:'¡Hora del desfile!',llama:'¡Mira cómo brilla mi llama!',evo:'¡Un día seré leyenda, ya verás!',largo:'¡Oye, toma agüita!',vuelta:'¡Volviste! ¡Te extrañé!',noche:'Es muy tarde… ¡qué sueño!'};
/* En pantallas de votación (o con un video abierto) no habla ni aparece */
const voting=()=>['vote','libre','duel','mle'].includes(S.v)||!!document.querySelector('iframe[src*="youtu"]');
let last=0,timer,ac;
const synth=window.speechSynthesis;
function chirp(){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume();const t=ac.currentTime;
 [880,1175,1568].forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),at=t+i*.08;o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime(.12,at+.02);g.gain.exponentialRampToValueAtTime(.0001,at+.12);o.connect(g);g.connect(ac.destination);o.start(at);o.stop(at+.13)})}catch(e){}}
function speak(t){try{if(!synth||LS.get('vf_masc_mute'))return;chirp();synth.cancel();
 const u=new SpeechSynthesisUtterance(t),es=synth.getVoices().filter(v=>/^es/i.test(v.lang));
 u.voice=es.find(v=>/es[-_](US|419|MX|DO)/i.test(v.lang))||es[0]||null;u.lang=u.voice?u.voice.lang:'es-US';u.pitch=1.8;u.rate=1.08;
 setTimeout(()=>{if(!voting())synth.speak(u)},260)}catch(e){}}
function hush(){const el=document.getElementById('mascPop');if(el)el.classList.remove('on');try{synth&&synth.cancel()}catch(e){}}
function say(k){try{if(voting()){hush();return}if(!S.me||!MSG[k]||LS.get('vf_masc_off')||Date.now()-last<12000)return;last=Date.now();
 let el=document.getElementById('mascPop');if(!el){el=document.createElement('button');el.id='mascPop';el.onclick=hush;document.body.appendChild(el)}
 el.innerHTML=`<span class="mp-pet">${stkSvg((S.me.st&&S.me.st.n)||0,true,S.me.fit)}</span><span class="mp-say">${esc(MSG[k])}</span>`;
 el.classList.add('on');clearTimeout(timer);timer=setTimeout(()=>el.classList.remove('on'),4000);speak(MSG[k])}catch(e){}}
setInterval(()=>{if(voting())hush()},1000);
window.mascVoiceToggle=()=>{const m=LS.get('vf_masc_mute');LS.set('vf_masc_mute',m?'':'1');if(!m)hush();else{last=0;speak('¡Ya puedo hablar!')}R()};
function after(name,fn){const o=window[name];if(typeof o!=='function')return;window[name]=function(...a){const r=o.apply(this,a);try{fn(a)}catch(e){}return r}}
after('go',a=>say(MSG[a[0]]?a[0]:'otro'));
['shopBuy','shopEq','stkToggleFit','setDiseno','setPl','msClaim','lgClaim','openChat','openAuth'].forEach(k=>after(k,()=>{last=0;say(k)}));
after('saveVote',()=>{if(!S.me)return;const c=votes()+1;LS.set(votedKey(),dkey()+':'+c);last=0;say(c===3?'tres':'saveVote')});
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.masc-tabs button');if(b){const t=b.textContent;last=0;say(t==='Ropa'?'fit':t==='Llama'?'llama':'evo')}},true);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)say(new Date().getHours()<6?'noche':'vuelta')});
setTimeout(()=>say('largo'),20*60000);

const css=document.createElement('style');css.textContent=`
.masc-top{text-align:center}.masc-stage{width:190px;margin:18px auto 6px}.masc-stage svg{width:100%;height:auto}
.masc-say{font-weight:800;font-size:14px}.masc-row{display:flex;justify-content:space-around;font-size:13px;margin:6px 0 10px}
.masc-bar{height:9px;border-radius:9px;background:rgba(128,128,128,.25);overflow:hidden}.masc-bar i{display:block;height:100%;background:linear-gradient(90deg,var(--f1),var(--f2))}
.masc-tabs{display:flex;gap:6px;margin:12px 0}.masc-tabs button{flex:1;padding:10px 0;border-radius:12px;border:1px solid rgba(128,128,128,.35);background:none;color:inherit;font-weight:800}
.masc-tabs button.on{background:var(--f1);border-color:var(--f1);color:#111}
.masc-ev{display:flex;align-items:center;gap:10px;padding:9px 6px;border-radius:12px}.masc-ev i{font-style:normal;font-size:22px}.masc-ev b{flex:1}.masc-ev span{font-size:12px}
.masc-ev.on{outline:2px solid var(--f1)}.masc-ev.lk{opacity:.5}
#mascPop{position:fixed;left:10px;bottom:calc(82px + env(safe-area-inset-bottom,0px));z-index:9999;display:flex;align-items:flex-end;gap:6px;max-width:calc(100% - 20px);background:none;border:0;padding:0;opacity:0;pointer-events:none;transform:translateX(-30px) scale(.7);transform-origin:left bottom;transition:.3s cubic-bezier(.3,1.6,.5,1)}
#mascPop.on{opacity:1;pointer-events:auto;transform:none}.mp-pet{width:78px;flex:none}.mp-pet svg{width:100%;height:auto;display:block}#mascPop.on .mp-pet{animation:mpHop .5s 3}
.mp-say{position:relative;margin-bottom:34px;background:#fff;color:#111827;border:3px solid #FB923C;border-radius:20px;padding:10px 14px;font-weight:900;font-size:14px;text-align:left;box-shadow:0 8px 22px rgba(0,0,0,.35)}
.mp-say::before{content:'';position:absolute;left:-10px;bottom:10px;border:7px solid transparent;border-right-color:#FB923C;border-left:0}
@keyframes mpHop{50%{transform:translateY(-10px)}}`;document.head.appendChild(css);
try{R()}catch(e){}
})();
