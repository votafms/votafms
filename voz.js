/* Votar con tu voz */
(()=>{
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
const W={cero:0,uno:1,una:1,un:1,dos:2,tres:3,cuatro:4,cinco:5,seis:6,siete:7,ocho:8,nueve:9,diez:10};
const CMD={atras:'atras',siguiente:'sig',borrar:'borrar',borra:'borrar',pausa:'pausa',pausar:'pausa',sigue:'play',continua:'play',play:'play',retrocede:'retro',adelanta:'adel',replica:'rep',repite:'repite',total:'total',guardar:'guardar',si:'si',no:'no',salir:'salir',medio:'medio'};
/* Solo vale si TODA la frase son órdenes o números (así se ignora casi todo el rap) */
function leer(t){
 t=t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/(\d),(\d)/g,'$1.$2').replace(/[¿?¡!,;]|\.(?!\d)/g,' ');
 t=t.replace(/[a-z]+/g,w=>w in W?W[w]:w).replace(/(\d+) (y medio|y media|(punto|coma) (5|cinco))/g,'$1.5').replace(/\by medio\b/g,'medio');
 const out=[];
 for(const w of t.split(/\s+/).filter(Boolean)){
  if(/^\d+(\.5)?$/.test(w)){if(+w>10&&!w.includes('.'))for(const d of w)out.push(+d);else out.push(+w)}
  else if(CMD.hasOwnProperty(w))out.push(CMD[w]);
  else return [];
 }
 return out;
}
window.vzLeer=leer;
let on=false,rec=null,cur=null,pend=null,timer=0,last=null,confirmar=false,voz=true,T=0,lock=null,mudo=0;
const $=id=>document.getElementById(id),key=c=>c.ri+'_'+c.m+'_'+c.idx;
function cells(){
 if(S.fmt==='actual')return aOrder().map(c=>({...c,max:c.ri===1?repMaxA():ACT[c.idx].max,half:!!S.hf,q:`[onclick="pickA(${c.ri},${c.m},${c.idx})"]`}));
 return [...document.querySelectorAll('[onclick^="pick("]')].map(e=>{const [m,idx]=e.getAttribute('onclick').match(/\d+/g).map(Number);return {ri:S.ri,m,idx,max:maxAt(idx),half:true,q:`[onclick="pick(${m},${idx})"]`}});
}
const pos=l=>{const i=l.findIndex(c=>key(c)===cur);return i<0?0:i};
const val=c=>S.sc[c.ri][c.m][c.idx];
const mc=c=>c.m?S.bt.b:S.bt.a;
function info(t){const e=$('vz-t');if(e)e.textContent=t}
function di(t){
 info(t);if(!voz||!window.speechSynthesis)return;
 const u=new SpeechSynthesisUtterance(t);u.lang='es-US';u.rate=1.2;mudo=Date.now()+4000;u.onend=u.onerror=()=>mudo=Date.now()+300;speechSynthesis.speak(u);
}
function pitido(){try{const a=pitido.a=pitido.a||new AudioContext(),o=a.createOscillator(),g=a.createGain();o.connect(g);g.connect(a.destination);g.gain.value=.08;o.frequency.value=880;o.start();o.stop(a.currentTime+.09)}catch(e){}}
function marcar(){
 document.querySelectorAll('.vz-on').forEach(e=>e.classList.remove('vz-on'));
 const l=on?cells():[];if(!l.length)return;
 const c=l[pos(l)];cur=key(c);const e=document.querySelector(c.q);if(e)e.classList.add('vz-on');
}
function poner(c,v){S.sc[c.ri][c.m][c.idx]=v;R()}
function mover(d){
 let l=cells(),i=pos(l)+d;
 if(S.fmt!=='actual'){
  const n=stepsList().length,s=S.ri>=S.rounds.length?n:curStep();
  if(!l.length||i<0||i>=l.length){
   if(d<0&&s>0){goStep(s-1);l=cells();i=l.length-1}
   else if(d>0&&s<n){goStep(s+1);l=cells();i=0}
  }
  if(!l.length){cur=null;return di('Planilla completa. Di guardar.')}
 }
 i=Math.max(0,Math.min(l.length-1,i));cur=key(l[i]);R();marcar();
 const e=document.querySelector(l[i].q);if(e)e.scrollIntoView({block:'center',behavior:'smooth'});
}
/* Espera 2 s antes de anotar, por si añades «y medio» */
function esperar(v){
 confirma();const l=cells();if(!l.length)return;
 const c=l[pos(l)];
 if(v>c.max||(v%1&&!c.half))return di(v>c.max?'Máximo '+c.max:'Aquí no hay medios');
 pend={c,v,t0:Date.now()};info(mc(c)+': '+String(v).replace('.',',')+' …');reloj(2000);
}
function reloj(ms){clearTimeout(timer);timer=setTimeout(confirma,ms)}
function confirma(){
 clearTimeout(timer);if(!pend)return;const {c,v}=pend;pend=null;
 poner(c,v);last=c;pitido();di(String(v).replace('.',','));mover(1);
}
function medio(c,v){
 if(v==null||v%1||v+.5>c.max||!c.half)return di('No se puede añadir medio');
 return v+.5;
}
function video(func,args){const f=document.querySelector('iframe[src*="youtube"]');if(f)f.contentWindow.postMessage(JSON.stringify({event:'command',func,args:args||[]}),'*')}
window.addEventListener('message',e=>{try{const t=JSON.parse(e.data).info.currentTime;if(typeof t==='number')T=t}catch(x){}});
function orden(x){
 if(confirmar){confirmar=false;if(x==='si'){saveVote();return parar()}if(x==='no')return di('Sin guardar')}
 if(typeof x==='number')return esperar(x);
 if(x==='medio'){
  if(pend){const n=medio(pend.c,pend.v);if(n!=null){pend.v=n;confirma()}}
  else if(last){const n=medio(last,val(last));if(n!=null){poner(last,n);di(String(n).replace('.',','))}}
  return;
 }
 if(x==='atras'){if(pend){pend=null;clearTimeout(timer);return di('Cancelado')}mover(-1);return di('Atrás')}
 if(x==='borrar'){if(pend){pend=null;clearTimeout(timer);return di('Cancelado')}const l=cells();if(l.length){poner(l[pos(l)],null);di('Borrado')}return}
 confirma();
 if(x==='sig')mover(1);
 else if(x==='pausa')video('pauseVideo');
 else if(x==='play')video('playVideo');
 else if(x==='retro'||x==='adel')video('seekTo',[Math.max(0,T+(x==='adel'?10:-10)),true]);
 else if(x==='rep'){if(S.rep!=='voted'){S.fmt==='actual'?votarReplicaA():votarReplica();cur=null;const l=cells(),c=l.find(c=>val(c)==null);if(c){cur=key(c);R()}di('Réplica')}}
 else if(x==='repite')di(last&&val(last)!=null?mc(last)+', '+String(val(last)).replace('.',','):'Nada todavía');
 else if(x==='total'){const s=m=>String(S.sc.filter((r,i)=>S.fmt==='actual'?i===0:!(S.rounds[i]&&S.rounds[i].rep)).reduce((a,r)=>a+r[m].reduce((b,v)=>b+(v||0),0),0)).replace('.',',');di(S.bt.a+' '+s(0)+', '+S.bt.b+' '+s(1))}
 else if(x==='guardar'){
  const falta=S.fmt==='actual'?cells().some(c=>val(c)==null):S.ri<S.rounds.length;
  if(falta)return di('Todavía faltan puntos');
  confirmar=true;di('¿Guardar? Di sí o no');
 }
 else if(x==='salir')parar();
}
function empezar(){
 on=true;pend=null;last=null;confirmar=false;
 rec=new SR();rec.lang='es-US';rec.continuous=true;rec.interimResults=true;
 rec.onresult=e=>{
  if(Date.now()<mudo)return;
  for(let i=e.resultIndex;i<e.results.length;i++){
   const r=e.results[i];
   if(!r.isFinal){if(pend&&Date.now()-pend.t0<4000)reloj(2000);continue}
   for(const x of leer(r[0].transcript))if(on)orden(x);
  }
 };
 rec.onerror=e=>{if(/not-allowed|service|network|audio-capture/.test(e.error)){parar();alert(e.error==='not-allowed'?'Activa el permiso del micrófono.':'Este navegador no puede usar la voz. Prueba con Chrome.')}};
 rec.onend=()=>{if(on)setTimeout(()=>{try{on&&rec.start()}catch(e){}},250)};
 rec.start();
 navigator.wakeLock&&navigator.wakeLock.request('screen').then(l=>lock=l).catch(()=>{});
 const l=cells(),c=l.find(c=>val(c)==null);cur=c?key(c):null;
 $('vz-b').textContent='⏹ Apagar voz';info('Te escucho');marcar();
}
function parar(){
 on=false;pend=null;clearTimeout(timer);if(rec){rec.onend=null;try{rec.abort()}catch(e){}}
 if(lock){lock.release().catch(()=>{});lock=null}
 if($('vz-b'))$('vz-b').textContent='🎙️ Votar con tu voz';info('');marcar();
}
function ayuda(){
 if(!SR)return alert('Este navegador no puede usar la voz. Prueba con Chrome.');
 const d=document.createElement('div');d.id='vz-d';
 d.innerHTML=`<div><h3>🎙️ Votar con tu voz</h3><p>Di el número y se anota en la casilla marcada. Hay 2 segundos para decir <b>«y medio»</b>.</p><p><b>atrás</b> · <b>siguiente</b> · <b>borrar</b><br><b>pausa</b> · <b>sigue</b> · <b>retrocede</b> · <b>adelanta</b><br><b>réplica</b> · <b>repite</b> · <b>total</b><br><b>guardar</b> (luego «sí») · <b>salir</b></p><p>Habla suelto, con una pequeña pausa.</p><p style="border:2px solid #ffd34d;border-radius:12px;padding:10px">🎧 <b>Para una mejor experiencia, usa audífonos</b> (de cable o inalámbricos). Sin audífonos, puede que no se escuche tu voz mientras suena el video.</p><label><input type="checkbox" id="vz-v" ${voz?'checked':''}> Leer en voz alta</label><button class="btn" id="vz-go">Empezar</button><button class="btn s" id="vz-no">Cancelar</button></div>`;
 document.body.appendChild(d);
 $('vz-go').onclick=()=>{voz=$('vz-v').checked;d.remove();empezar()};
 $('vz-no').onclick=()=>d.remove();
}
/* el botón va dentro de la pantalla de voto, arriba de la planilla: no tapa nada */
let vz=null;
function pon(){const a=$('app');if(vz&&a&&vz.parentNode!==a)a.prepend(vz)}
if($('app'))new MutationObserver(()=>{if(S.v==='vote'&&S.bt)pon()}).observe($('app'),{childList:true});
const css=document.createElement('style');
css.textContent=`body.votando .cbz-nav{display:none!important}
#vz{margin:0 0 10px;display:flex;flex-direction:column;align-items:flex-start;gap:6px}
#vz button,#vz span{border:0;border-radius:20px;padding:10px 14px;font-weight:800;background:#6d28d9;color:#fff}#vz span{background:#000c}#vz span:empty{display:none}
.vz-on{outline:3px solid #ffd34d!important;outline-offset:2px;box-shadow:0 0 14px #ffd34d!important}
#vz-d{position:fixed;inset:0;z-index:9999;background:#000b;display:flex;align-items:center;justify-content:center;padding:20px}
#vz-d>div{background:#1d1540;color:#fff;border-radius:18px;padding:18px;max-width:360px;max-height:85vh;overflow:auto}#vz-d .btn{width:100%;margin-top:10px}`;
document.head.appendChild(css);
setInterval(()=>{
 const ver=typeof S!=='undefined'&&S.v==='vote'&&!!S.bt;
 document.body.classList.toggle('votando',ver);
 if(!ver){if(on)parar();if(vz)vz.remove();return}
 if(!vz){const b=vz=document.createElement('div');b.id='vz';b.innerHTML='<span id="vz-t"></span><button id="vz-b">🎙️ Votar con tu voz</button>';pon();$('vz-b').onclick=()=>on?parar():ayuda()}
 pon();if(on)marcar();
},500);
})();
