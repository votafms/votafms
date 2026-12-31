/* Votar con tu voz */
(()=>{
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
const W={cero:0,uno:1,una:1,un:1,dos:2,tres:3,cuatro:4,cinco:5,seis:6,siete:7,ocho:8,nueve:9,diez:10};
const CMD={atras:'atras',siguiente:'sig',borrar:'borrar',borra:'borrar',pausa:'pausa',pausar:'pausa',sigue:'play',continua:'play',play:'play',retrocede:'retro',adelanta:'adel',replica:'rep',repite:'repite',total:'total',guardar:'guardar',si:'si',no:'no',salir:'salir',medio:'medio'};
/* Solo vale si TODA la frase son órdenes o números (así se ignora casi todo el rap) */
function leer(t){
 t=t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/(\d),(\d)/g,'$1.$2').replace(/[¿?¡!,;]|\.(?!\d)/g,' ');
 t=t.replace(/\ba ?tras\b|\bdetras\b|\btras\b/g,'atras').replace(/\b(humo|juno|one)\b/g,'uno');
 t=t.replace(/[a-z]+/g,w=>w in W?W[w]:w).replace(/(\d+) (y medio|y media|(punto|coma) (5|cinco))/g,'$1.5').replace(/\by medio\b/g,'medio');
 const out=[];
 for(const w of t.split(/\s+/).filter(Boolean)){
  if(/^\d+(\.5)?$/.test(w)){if(+w>10&&!w.includes('.'))for(const d of w)out.push(+d);else out.push(+w)}
  else if(CMD.hasOwnProperty(w))out.push(CMD[w]);
  else if(!/^(eh|ah|em|ok|y|el|la|va|pon|ponle|a)$/.test(w))return [];
 }
 return out;
}
window.vzLeer=leer;
let on=false,rec=null,cur=null,oidos=[],last=null,confirmar=false,T=0,lock=null,mudo=0;
const $=id=>document.getElementById(id),key=c=>c.ri+'_'+c.m+'_'+c.idx;
function cells(){
 if(S.fmt==='actual')return aOrder().map(c=>({...c,max:c.ri===1?repMaxA():ACT[c.idx].max,half:!!S.hf,q:`[onclick="pickA(${c.ri},${c.m},${c.idx})"]`}));
 return [...document.querySelectorAll('[onclick^="pick("]')].map(e=>{const [m,idx]=e.getAttribute('onclick').match(/\d+/g).map(Number);return {ri:S.ri,m,idx,max:maxAt(idx),half:true,q:`[onclick="pick(${m},${idx})"]`}});
}
const pos=l=>{const i=l.findIndex(c=>key(c)===cur);return i<0?0:i};
const val=c=>S.sc[c.ri][c.m][c.idx];
const mc=c=>c.m?S.bt.b:S.bt.a;
function info(t){const e=$('vz-t');if(e)e.textContent=t}
const di=info;
function decir(t){
 info(t);if(!window.speechSynthesis)return;
 const u=new SpeechSynthesisUtterance(t);u.lang='es-US';u.rate=1.2;mudo=Date.now()+4000;u.onend=u.onerror=()=>mudo=Date.now()+300;speechSynthesis.speak(u);
}
function pitido(hz){try{const a=pitido.a=pitido.a||new AudioContext(),o=a.createOscillator(),g=a.createGain();o.connect(g);g.connect(a.destination);g.gain.value=.08;o.frequency.value=hz||880;o.start();o.stop(a.currentTime+.09)}catch(e){}}
let vista=null;
const elegida=()=>{const h=S.sheet||(S.fmt==='actual'?S.selA:S.selB);return h&&h.idx!=null?(h.ri!=null?h.ri:S.ri)+'_'+h.m+'_'+h.idx:null};
/* si la persona movió la selección, la voz va a esa casilla */
function seguir(){const k=on&&elegida();if(k&&k!==vista){cur=k;vista=k;last=null}}
/* y si se mueve la voz, la selección va con ella */
function llevar(c){
 const h={ri:c.ri,m:c.m,idx:c.idx};
 if(S.sheet)S.sheet={...S.sheet,...h,max:c.max,str:''};else if(isPC()||elegida()){if(S.fmt==='actual')S.selA=h;else S.selB=h}
 vista=elegida();
}
function marcar(){
 seguir();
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
 i=Math.max(0,Math.min(l.length-1,i));cur=key(l[i]);llevar(l[i]);R();marcar();
 const e=document.querySelector(l[i].q);if(e)e.scrollIntoView({block:'center',behavior:'auto'});
}
/* Anota al instante y pasa a la siguiente; «y medio» corrige la anterior */
const txt=v=>String(v).replace('.',',');
function vale(c,v){
 if(v>c.max){pitido(220);di('Máximo '+c.max);return false}
 if(v%1&&!c.half){pitido(220);di('Aquí no hay medios');return false}
 return true;
}
function anotar(v){
 seguir();
 const l=cells();if(!l.length)return null;
 const c=l[pos(l)];if(!vale(c,v))return null;
 poner(c,v);last=c;pitido();info(mc(c)+': '+txt(v));mover(1);return c;
}
/* Cambia una casilla ya anotada (el teléfono afinó lo que oyó) */
function corregir(c,v){if(!vale(c,v))return;poner(c,v);last=c;pitido();info(mc(c)+': '+txt(v));marcar()}
function medio(c,v){
 if(v==null||v%1||v+.5>c.max||!c.half)return di('No se puede añadir medio');
 return v+.5;
}
function video(func,args){const f=document.querySelector('iframe[src*="youtube"]');if(f)f.contentWindow.postMessage(JSON.stringify({event:'command',func,args:args||[]}),'*')}
window.addEventListener('message',e=>{try{const t=JSON.parse(e.data).info.currentTime;if(typeof t==='number')T=t}catch(x){}});
function orden(x){
 seguir();
 if(confirmar){confirmar=false;if(x==='si'){saveVote();return parar()}if(x==='no')return di('Sin guardar')}
 if(typeof x==='number')return anotar(x);
 if(x==='medio'){
  if(last){const n=medio(last,val(last));if(n!=null)corregir(last,n)}
  return;
 }
 if(x==='atras'){mover(-1);return di('Atrás')}
 if(x==='borrar'){
  const l=cells();if(!l.length&&!last)return;
  let c=l[pos(l)];
  if((!c||val(c)==null)&&last){if(c)mover(-1);c=last}
  poner(c,null);last=null;marcar();return di('Borrado');
 }
 if(x==='sig')mover(1);
 else if(x==='pausa')video('pauseVideo');
 else if(x==='play')video('playVideo');
 else if(x==='retro'||x==='adel')video('seekTo',[Math.max(0,T+(x==='adel'?10:-10)),true]);
 else if(x==='rep'){if(S.rep!=='voted'){S.fmt==='actual'?votarReplicaA():votarReplica();cur=null;const l=cells(),c=l.find(c=>val(c)==null);if(c){cur=key(c);R()}di('Réplica')}}
 else if(x==='repite')decir(last&&val(last)!=null?mc(last)+', '+String(val(last)).replace('.',','):'Nada todavía');
 else if(x==='total'){const s=m=>String(S.sc.filter((r,i)=>S.fmt==='actual'?i===0:!(S.rounds[i]&&S.rounds[i].rep)).reduce((a,r)=>a+r[m].reduce((b,v)=>b+(v||0),0),0)).replace('.',',');decir(S.bt.a+' '+s(0)+', '+S.bt.b+' '+s(1))}
 else if(x==='guardar'){
  const falta=S.fmt==='actual'?cells().some(c=>val(c)==null):S.ri<S.rounds.length;
  if(falta)return di('Todavía faltan puntos');
  confirmar=true;di('¿Guardar? Di sí o no');
 }
 else if(x==='salir')parar();
}
/* Los números se anotan sin esperar a que el teléfono cierre la frase; las órdenes sí esperan */
function usar(o,final){
 clearTimeout(o.t);
 const l=leer(o.texto);
 for(let k=0;k<l.length&&on;k++){
  const x=l[k],h=o.hecho[k];
  if(h){
   if(typeof x==='number'&&typeof h.x==='number'&&x!==h.x){h.x=x;if(h.c)corregir(h.c,x);else h.c=anotar(x)}
   else if(x==='medio'&&typeof h.x==='number'){h.x=x;orden(x)}
   continue;
  }
  if(!final&&typeof x!=='number'&&!/^(medio|atras|sig|borrar|pausa|play)$/.test(x))break;
  o.hecho[k]={x,c:orden(x)};
 }
}
function oir(e){
 for(let i=e.resultIndex;i<e.results.length;i++){
  const r=e.results[i],ant=oidos[i-1];
  /* si la primera interpretación no es un número ni una orden, probar las otras */
  const texto=(Array.from(r).find(a=>leer(a.transcript).length)||r[0]).transcript;
  if(r.isFinal&&!leer(texto).length&&texto.trim())info('Oí «'+texto.trim().slice(-30)+'», repite');
  let o=oidos[i];
  if(!o){
   o=oidos[i]={hecho:[],texto:'',t:0};
   /* algunos Android repiten la frase anterior dentro de la nueva: no anotarla dos veces */
   if(/android/i.test(navigator.userAgent)&&ant&&ant.texto&&Date.now()-ant.cuando<1500&&texto.trim().startsWith(ant.texto.trim())){clearTimeout(ant.t);o.hecho=ant.hecho.slice()}
  }
  o.texto=texto;o.cuando=Date.now();
  clearTimeout(o.t);
  if(Date.now()<mudo){leer(texto).forEach((x,k)=>{o.hecho[k]=o.hecho[k]||{x,c:null}});continue}
  /* Android marca como «final» con confianza 0 lo que aún está oyendo */
  if(r.isFinal&&r[0].confidence!==0)usar(o,true);
  else o.t=setTimeout(()=>usar(o,r.isFinal),r.isFinal?120:250);
 }
}
function empezar(){
 vista=null;on=true;oidos=[];last=null;confirmar=false;
 rec=new SR();rec.lang='es-US';rec.continuous=true;rec.interimResults=true;rec.maxAlternatives=5;
 rec.onstart=()=>{oidos=[]};
 rec.onresult=oir;
 rec.onerror=e=>{if(/not-allowed|service|network|audio-capture/.test(e.error)){parar();alert(e.error==='not-allowed'?'Activa el permiso del micrófono.':'Este navegador no puede usar la voz. Prueba con Chrome.')}};
 rec.onend=()=>{if(on)setTimeout(()=>{try{on&&rec.start()}catch(e){}},60)};
 rec.start();
 navigator.wakeLock&&navigator.wakeLock.request('screen').then(l=>lock=l).catch(()=>{});
 const l=cells(),c=l.find(c=>val(c)==null);cur=c?key(c):null;
 $('vz-b').textContent='⏹ Apagar voz';info('Te escucho');marcar();
}
function parar(){
 on=false;oidos.forEach(o=>o&&clearTimeout(o.t));if(rec){rec.onend=null;try{rec.abort()}catch(e){}}
 if(lock){lock.release().catch(()=>{});lock=null}
 if($('vz-b'))$('vz-b').textContent='🎙️ Votar con tu voz';info('');marcar();
}
function ayuda(){
 if(!SR)return alert('Este navegador no puede usar la voz. Prueba con Chrome.');
 const d=document.createElement('div');d.id='vz-d';
 d.innerHTML=`<div><h3>🎙️ Votar con tu voz</h3><p>Di el número: suena un pitido y pasa a la siguiente casilla. Si dices <b>«y medio»</b>, se suma a la que acabas de poner.</p><p><b>atrás</b> · <b>siguiente</b> · <b>borrar</b><br><b>pausa</b> · <b>sigue</b> · <b>retrocede</b> · <b>adelanta</b><br><b>réplica</b> · <b>repite</b> · <b>total</b><br><b>guardar</b> (luego «sí») · <b>salir</b></p><p>Puedes decir los números seguidos.</p><p style="border:2px solid #ffd34d;border-radius:12px;padding:10px">🎧 <b>Para una mejor experiencia, usa audífonos</b> (de cable o inalámbricos). Sin audífonos, puede que no se escuche tu voz mientras suena el video.</p><p>La app no habla mientras votas: solo pita. Te lee en voz alta únicamente si dices <b>total</b> o <b>repite</b>.</p><button class="btn" id="vz-go">Empezar</button><button class="btn s" id="vz-no">Cancelar</button></div>`;
 document.body.appendChild(d);
 $('vz-go').onclick=()=>{d.remove();empezar()};
 $('vz-no').onclick=()=>d.remove();
}
/* el botón va dentro de la pantalla de voto, arriba de la planilla: no tapa nada */
let vz=null;
function pon(){const d=$('dsp-voz'),a=d&&d.offsetParent?d:$('app');if(vz&&a&&vz.parentNode!==a)a.prepend(vz)}
['keyup','click'].forEach(n=>document.addEventListener(n,()=>{if(on)setTimeout(marcar,40)}));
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
