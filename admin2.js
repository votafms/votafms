/* Herramientas del administrador: modo PC lenta, quién usa cada apartado y devolver rachas */
(function(){
const adm=()=>typeof isAdmin==='function'&&isAdmin();
const esc2=t=>String(t==null?'':t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const doc2=(c,id)=>FB.fm.doc(FB.db,c,id);
const usuarios=async()=>(await FB.fm.getDocs(FB.fm.collection(FB.db,'users'))).docs.map(d=>({uid:d.id,...d.data()}));
const viva=st=>st&&st.last&&dgap(st.last,dkey())<=1?+st.n||0:0;
const css=document.createElement('style');
css.textContent=`html.ultra *,html.ultra *::before,html.ultra *::after{animation-duration:.001s!important;animation-delay:0s!important;animation-iteration-count:1!important;transition:none!important;box-shadow:none!important;text-shadow:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;scroll-behavior:auto!important}
html.ultra body::before,html.ultra body::after,html.ultra::before,html.ultra::after,html.ultra .sn,html.ultra #decL{display:none!important}
html.ultra body{background:#0d0d12!important}
html.ultra .card,html.ultra .vrow,html.ultra .es-m{content-visibility:auto;contain-intrinsic-size:auto 120px}
.a2b{display:block;width:100%;margin:8px 0;padding:12px;border-radius:12px;border:1px solid #ffd166;background:#1c1c28;color:#fff;font-weight:700;cursor:pointer}
#a2f{position:fixed;right:10px;bottom:90px;z-index:9000;width:auto;padding:8px 12px}
#a2m{position:fixed;inset:0;z-index:100008;background:rgba(0,0,0,.8);display:flex;align-items:center;justify-content:center;color:#fff}
#a2m>div{width:min(94vw,440px);max-height:85vh;overflow:auto;background:#14141e;border-radius:16px;padding:14px}
#a2m p{margin:8px 0;border-bottom:1px solid #333;padding-bottom:6px}`;
document.head.appendChild(css);

/* ===== Modo PC lenta: se guarda solo en este aparato, no hace falta detectar cuál es ===== */
const UK='vfms_ultra',leer=()=>{try{return localStorage.getItem(UK)==='1'}catch(e){return false}};
function aplicar(){document.documentElement.classList.toggle('ultra',leer());
 if(leer()&&window.vcfgSet){window.vcfgSet('noAnim',true);window.vcfgSet('perf','lo')}}
window.a2Ultra=()=>{const on=!leer();try{localStorage.setItem(UK,on?'1':'0');
 if(on)localStorage.setItem(UK+'_antes',JSON.stringify([!!(window.VCFG||{}).noAnim,(window.VCFG||{}).perf]));
 else{const a=JSON.parse(localStorage.getItem(UK+'_antes')||'[false,null]');window.vcfgSet('noAnim',a[0]);window.vcfgSet('perf',a[1])}}catch(e){}aplicar();R()};
aplicar();

/* ===== Quién usa cada apartado (cuenta desde que se publique esto) ===== */
const N={op:'Opiniones',fu:'Fundas',sk:'Cabezones y skins',es:'Cartas especiales',cu:'Cuidar',rx:'Reacciones',ci:'Circo',cl:'Clanes'};
function donde(t){
 if(t&&t.closest('[class*="op-"]'))return 'op';
 if(t&&t.closest('.alby'))return 'fu';
 if(t&&t.closest('[class*="rx-"]'))return 'rx';
 if(S.v==='vestidor')return 'sk';if(S.v==='especiales')return 'es';if(S.v==='cuidar')return 'cu';if(S.v==='clanes')return 'cl';
 if(S.v==='comunidad'&&S.commTab==='circo')return 'ci';return null}
const hecho={};
document.addEventListener('click',e=>{try{
 if(!S.me||adm()||document.querySelector('.gu')||e.target.closest('nav'))return; /* lo que obliga la guía no cuenta */
 const k=donde(e.target),id=S.me.uid+k;if(!k||hecho[id])return;hecho[id]=1;
 B.updateUser(S.me.uid,{['uso.'+k]:Date.now()}).catch(()=>{delete hecho[id]})}catch(_){}},true);

function ventana(titulo,html){let m=document.getElementById('a2m');if(!m){m=document.createElement('div');m.id='a2m';document.body.appendChild(m)}
 m.innerHTML=`<div><h3>${titulo}</h3>${html}<button class="a2b" onclick="document.getElementById('a2m').remove()">Cerrar</button></div>`}
const fallo=(t,e)=>ventana(t,`<p>No se pudo leer o guardar: ${esc2(e.message||e)}</p>`);
window.a2Uso=async k=>{if(!adm())return;const t='👁 '+N[k];ventana(t,'<p>Cargando…</p>');
 try{const l=(await usuarios()).filter(u=>u.uso&&u.uso[k]).sort((a,b)=>b.uso[k]-a.uso[k]);
 ventana(t,`<p><b>${l.length}</b> usuarios</p>`+l.map(u=>`<p>${esc2(u.u)} · ${new Date(u.uso[k]).toLocaleDateString('es')}</p>`).join(''))}catch(e){fallo(t,e)}};

/* ===== Rachas ===== */
let perdieron=[];
window.a2Rachas=async()=>{if(!adm())return;ventana('🔥 Rachas','<p>Cargando…</p>');
 try{const l=(await usuarios()).filter(u=>u.uid===S.me.uid||(u.st&&u.st.best>viva(u.st)&&u.st.best>=3)).sort((a,b)=>(b.uid===S.me.uid)-(a.uid===S.me.uid)||(b.st||{}).best-(a.st||{}).best);
 perdieron=l.filter(u=>u.st&&u.st.best>viva(u.st)&&u.st.best>=3);
 ventana('🔥 Rachas',`<button class="a2b" onclick="a2Todos(this)">Devolver a todos (${perdieron.length})</button>`+'<p>Revisa el número antes de devolver: «mejor» es su récord, no siempre la racha que acaba de perder.</p>'+l.map(u=>`<p><b>${esc2(u.u)}</b> · ahora ${viva(u.st)} · mejor ${(u.st||{}).best||0}<br><input type="number" min="1" id="a2n_${u.uid}" value="${u.uid===S.me.uid?Math.max(58,(u.st||{}).best||0):(u.st||{}).best}" style="width:90px"> <button onclick="a2Dar('${u.uid}',this)">Devolver</button></p>`).join(''))}catch(e){fallo('🔥 Rachas',e)}};
const nueva=(st,n,id)=>({...(st||{}),n:Math.max(n,viva(st)),last:dkey(),best:Math.max((st||{}).best||0,n),fxr:id});
window.a2Dar=async(uid,b)=>{if(!adm())return;const n=Math.floor(+document.getElementById('a2n_'+uid).value);if(!(n>0))return;b.disabled=true;
 try{const id=Date.now();
  if(uid===S.me.uid){const st=nueva(S.me.st,n,id);await B.updateUser(uid,{st});S.me={...S.me,st};R()}
  else await FB.fm.setDoc(doc2('config','economia'),{rachas:{[uid]:{n,id}}},{merge:true});
  b.textContent=uid===S.me.uid?'✓ Devuelta':'✓ La recibirá al entrar'}catch(e){b.disabled=false;fallo('🔥 Rachas',e)}};
window.a2Todos=async b=>{if(!adm()||!perdieron.length)return;
 if(!confirm('Se devolverá su récord a '+perdieron.length+' usuarios, también a quienes la perdieron por no entrar. ¿Seguir?'))return;b.disabled=true;
 try{const id=Date.now(),yo=perdieron.find(u=>u.uid===S.me.uid),otros={};
  perdieron.forEach(u=>{if(u.uid!==S.me.uid)otros[u.uid]={n:u.st.best,id}});
  await FB.fm.setDoc(doc2('config','economia'),{rachas:otros},{merge:true});
  if(yo){const st=nueva(S.me.st,yo.st.best,id);await B.updateUser(S.me.uid,{st});S.me={...S.me,st};R()}
  b.textContent='✓ Listo: la reciben al entrar'}catch(e){b.disabled=false;fallo('🔥 Rachas',e)}};
/* cada usuario recoge su racha devuelta al entrar */
let visto=null;
async function recoger(){const uid=S.me&&S.me.uid;if(!uid||visto===uid||!window.FB||!FB.fm)return;visto=uid;
 try{const d=await FB.fm.getDoc(doc2('config','economia')),x=d.exists()&&(d.data().rachas||{})[uid];
  if(!x||S.me.uid!==uid||(S.me.st||{}).fxr===x.id)return;
  const st=nueva(S.me.st,x.n,x.id);await B.updateUser(uid,{st});S.me={...S.me,st};S.stkLost=0;R();(window.drToast||window.toast)('🔥 ¡Te devolvimos tu racha de '+x.n+' días!')}catch(e){visto=null;console.warn('rachas',e)}}
setInterval(recoger,5000);

/* botones que solo ve el administrador */
const va=VIEW.admin;VIEW.admin=function(){const h=va.apply(this,arguments);if(!adm())return h;
 return `<div class="card"><b>Herramientas nuevas</b><button class="a2b" onclick="a2Ultra()">🐢 Modo PC lenta en este aparato: ${leer()?'ACTIVADO':'apagado'}</button><button class="a2b" onclick="a2Rachas()">🔥 Devolver rachas</button>${Object.keys(N).map(k=>`<button class="a2b" onclick="a2Uso('${k}')">👁 Quién usa: ${N[k]}</button>`).join('')}</div>`+h};
setInterval(()=>{let b=document.getElementById('a2f');const k=adm()?donde(null):null;
 if(!k){if(b)b.remove();return}
 if(!b){b=document.createElement('button');b.id='a2f';b.className='a2b';document.body.appendChild(b)}
 b.textContent='👁 Quién lo usa';b.onclick=()=>a2Uso(k)},700);
})();
