/* ===== Logros de estilo que no se pierden + Temporada 2027 (solo administrador) ===== */
(function(){
/* 1. "Sabor Caribeño" y "Figura Completa": se recuerdan y se reintentan hasta guardarse */
const FIJOS=['tema_ca','figura'];
const calc=achCalc;achCalc=function(){const o=calc.apply(this,arguments);if(!S.me)return o;
 try{const k='vfms_logro_'+S.me.uid,m=JSON.parse(localStorage.getItem(k)||'[]');
  FIJOS.forEach(id=>{if(!o[id])return;if(o[id].done&&!m.includes(id)){m.push(id);localStorage.setItem(k,JSON.stringify(m))}else if(m.includes(id))o[id].done=true})}catch(e){}
 return o};
const guarda=shopSave;shopSave=function(){const p=guarda.apply(this,arguments);try{achCalc()}catch(e){}Promise.resolve(p).then(()=>syncAch()).catch(()=>{});return p};

/* 2. Temporada 2027: lo de ahora menos la foto inicial (users.t27) */
const INI=Date.parse('2027-01-01T00:00:00-04:00'),LIM=Date.parse('2027-01-02T00:00:00-04:00'),FIN=Date.parse('2027-12-31T00:00:00-04:00');
const T=[['mvp','El MVP','puntos'],['mic','Micrófono de Oro','batallas','v'],['llama','Llama Eterna','días'],['magnate','El Magnate','monedas ganadas','m'],['album','Maestro del Álbum','cartas','a'],['cabezon','Rey Cabezón','cabezones','z'],['estrella','Superestrella','especiales','es'],['logros','Cazalogros','logros','l'],['percha','Percha de Oro','objetos','o'],['querido','El Más Querido','likes','q'],['cypher','Leyenda del Cypher','estrellas','h'],['clan','Escudo del Clan','puntos']];
let D=null,busy=false,msg='';
const racha=u=>{const st=u.st||{},dia=Math.floor((Date.now()-INI)/864e5)+1,act=st.last&&dgap(st.last,dkey())<=1?+st.n||0:0;return Math.max(+u.r27||0,Math.min(act,Math.max(0,dia)))};
setInterval(()=>{try{if(Date.now()<INI||Date.now()>=FIN+864e5||!S.me)return;const n=racha(S.me);if(n>(+S.me.r27||0)){S.me={...S.me,r27:n};B.updateUser(S.me.uid,{r27:n}).catch(()=>{})}}catch(e){}},30000);
async function leer(){const fm=FB.fm,g=n=>fm.getDocs(fm.collection(FB.db,n));
 const [us,lk,cl]=await Promise.all([g('users'),g('likes'),g('clanes')]),q={},c={};
 lk.docs.forEach(d=>{const t=d.data().to;q[t]=(q[t]||0)+1});
 cl.docs.forEach(d=>{const x=d.data();if(x.st!=='x')(x.ids||[]).forEach(i=>c[i]={cn:x.n||x.t||'Clan',cl:+x.pts||0})});
 return us.docs.map(d=>({uid:d.id,...d.data()})).filter(u=>!u.ban).map(u=>{const r=u.rend||{},sh=u.shop||{};
  return {uid:u.uid,u:u.u||'?',f:u.t27,fin:u.t27f,r:racha(u),x:{v:+r.v||0,m:r.e==null?+r.c||0:(+r.e||0)+(+sh.bonus||0),o:(Array.isArray(sh.own)?sh.own.length:0)+(+r.o||0),a:+r.a||0,l:Math.max(+r.l||0,Object.keys(u.logros||{}).length),z:+r.z||0,es:+r.es||0,h:+(u.hist&&u.hist.e)||0,q:q[u.uid]||0,cn:'',cl:0,...c[u.uid]}}})}
const hay=()=>D.some(r=>r.f);
const valores=r=>{if(r.fin)return r.fin;const o={llama:r.r};T.forEach(([id,,,k])=>{if(k)o[id]=Math.max(0,r.x[k]-((r.f&&r.f[k])||0))});return o};
function listas(){const out={},pts={},rows=D.map(r=>({u:r.u,uid:r.uid,v:valores(r)}));
 T.slice(1,11).forEach(([id])=>{const l=rows.filter(r=>r.v[id]>0).sort((a,b)=>b.v[id]-a.v[id]);out[id]=l.map(r=>[r.u,r.v[id]]);
  let pos=0;l.forEach((r,i)=>{if(!i||r.v[id]<l[i-1].v[id])pos=i;if(pos<10)pts[r.u]=(pts[r.u]||0)+10-pos})});
 out.mvp=Object.entries(pts).sort((a,b)=>b[1]-a[1]);
 const base={},now={};D.forEach(r=>{if(r.f&&r.f.cn)base[r.f.cn]=Math.max(base[r.f.cn]||0,r.f.cl);if(r.x.cn)now[r.x.cn]=r.x.cl});
 out.clan=Object.entries(now).map(([n,p])=>[n,Math.max(0,p-(base[n]||0))]).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]);
 return out}
async function hacer(texto,f){if(busy)return;busy=true;msg=texto;R();try{await f()}catch(e){console.error(e);msg='Falló: '+(e.code||e.message)}busy=false;R()}
async function escribir(campo,dato){let ok=0,bad=0;for(const r of D){try{await B.updateUser(r.uid,{[campo]:dato(r)});ok++}catch(e){console.error(e);bad++}}return ok+' guardados'+(bad?', '+bad+' FALLARON: repite':'')}
window.t27Ver=()=>hacer('Actualizando…',async()=>{await rendAll();D=await leer();msg=''});
window.t27Foto=()=>hacer('Tomando la foto, no cierres la página…',async()=>{D=await leer();
 if(hay()&&Date.now()>=LIM){msg='La foto ya está tomada y no se puede rehacer.';return}
 if(!confirm(hay()?'Ya hay una foto. ¿Reemplazarla por los datos de ahora?':'¿Guardar la foto inicial 2027 de todos?')){msg='';return}
 await rendAll();D=await leer();const ts=Date.now();const res=await escribir('t27',r=>({...r.x,ts}));D=await leer();msg='Foto 2027: '+res+'.'});
window.t27Fin=()=>hacer('Cerrando…',async()=>{if(!confirm('¿Congelar el ranking 2027? No se puede deshacer.')){msg='';return}
 await rendAll();D=await leer();const res=await escribir('t27f',valores);D=await leer();msg='Temporada cerrada: '+res+'.'});
function panel(){const f=D&&D.find(r=>r.f);
 const top=`<div class="card"><b>🏆 Temporada 2027</b><div class="mu">${!D?'Toca «Ver ranking» para cargar.':f?'Foto inicial: '+new Date(f.f.ts).toLocaleString():'⚠️ Falta la foto inicial. Tómala la noche del 31 de diciembre.'}</div>${msg?`<div class="mu">${esc(msg)}</div>`:''}<button class="btn" onclick="t27Foto()">📸 Tomar foto inicial</button><button class="btn s" onclick="t27Ver()">Ver ranking / actualizar</button>${D&&hay()&&Date.now()>=FIN?'<button class="btn s" onclick="t27Fin()">🔒 Cerrar temporada</button>':''}</div>`;
 if(!D||!hay())return top;const l=listas();
 return top+T.map(([id,n,un])=>`<div class="card"><b>${window.trImg?trImg(id,34):'🏆'} ${n}</b><div class="mu">${id==='mvp'?'Puntos por quedar en el top 10 de las categorías individuales':un}</div>${l[id].slice(0,10).map(([u,v],i)=>`<div style="display:flex;justify-content:space-between;gap:8px;padding:3px 0"><span>${i+1}. ${esc(u)}</span><b>${v}</b></div>`).join('')||'<div class="mu">Todavía sin actividad.</div>'}</div>`).join('')}
if(!ADM_TABS.some(x=>x[0]==='t27'))ADM_TABS.push(['t27','🗓️ 2027']);
const adm=VIEW.admin;VIEW.admin=function(){const w=S.admTab;if(!isAdmin()||w!=='t27')return adm.apply(this,arguments);
 S.admTab='cal';let h;try{h=adm.apply(this,arguments)}finally{S.admTab=w}
 const t=document.createElement('template');t.innerHTML=h;const k=[...t.content.children],i=k.findIndex(x=>x.classList.contains('seg'));
 return i<0?h+panel():k.slice(0,i+1).map(x=>x.outerHTML).join('')+panel()};
})();
