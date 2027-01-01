/* ===== Opiniones de batalla: se abren al guardar un voto ===== */
(function(){
const esc=s=>String(s??'').replace(/[&<>"']/g,x=>'&#'+x.charCodeAt(0)+';');
const col=id=>FB.fm.collection(FB.db,'opiniones',id,'c'),ref=(id,u)=>FB.fm.doc(FB.db,'opiniones',id,'c',u);
let id='',lista=[],mia=null,n=10,mas=false,ocupado=false,box=null,titulo='',votos={};
/* resultado que dio cada persona en esta batalla, sacado de su voto */
function res(u){const v=votos[u];if(!v)return '';const r=outcomeOf(v);return `<span class="op-res">(${r.w?esc(r.w==='a'?v.a:v.b)+(r.k==='d'?' directa':' réplica'):'Empate'})</span>`}
async function cargarVotos(v){votos={};try{(await B.votesKey(ck(v.l,v.a,v.b))).filter(x=>!x.free&&bkey(x)===bkey(v)).sort((a,b)=>(a.ts||0)-(b.ts||0)).forEach(x=>votos[x.uid]=x)}catch(e){console.error(e)}
 if(v.ta!=null)votos[S.me.uid]=v}
const admin=()=>typeof isAdmin==='function'&&isAdmin();
async function cargar(){const f=FB.fm,q=await f.getDocs(f.query(col(id),f.orderBy('ts','desc'),f.limit(n)));
 lista=q.docs.map(d=>({uid:d.id,...d.data()}));mas=q.size===n}
function item(o){const u=S.me.uid,l=o.l||[],d=o.d||[],mio=o.uid===u,rep=(o.r||[]).length;
 return `<div class="op-i">${typeof avX==='function'?avX(o.uid,o.n):''}<div><b>${esc(o.n)}</b> ${res(o.uid)}<p>${esc(o.t)}</p><div class="op-b">
 <button class="${l.includes(u)?'on':''}" data-a="l" data-u="${o.uid}">👍 ${l.length}</button><button class="${d.includes(u)?'on':''}" data-a="d" data-u="${o.uid}">👎 ${d.length}</button>
 ${mio||admin()?`<button data-a="x" data-u="${o.uid}">Borrar</button>`:''}${!mio?`<button data-a="r" data-u="${o.uid}">${(o.r||[]).includes(u)?'Reportado':'Reportar'}</button>`:''}${admin()&&rep?`<span>⚠️ ${rep}</span>`:''}</div></div></div>`}
function pinta(){if(!box)return;const t=box.querySelector('textarea'),borrador=t?t.value:(mia?mia.t:'');
 box.innerHTML=`<div class="op-h"><div><b>Opiniones</b><small>${esc(titulo)}</small></div><button data-a="cerrar" aria-label="Cerrar">✕</button></div>
 <div class="op-w"><textarea maxlength="200" rows="2" placeholder="Escribe tu opinión…">${esc(borrador)}</textarea><button class="btn" data-a="pub">${mia?'Guardar':'Publicar'}</button></div>
 <div class="op-l">${lista.map(item).join('')||'<p class="mu">Sé el primero en opinar.</p>'}${mas?'<button class="btn s" data-a="mas">Ver más</button>':''}</div>`}
async function accion(e){const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,u=b.dataset.u,f=FB.fm,yo=S.me.uid;
 if(a==='cerrar'){box.parentNode.remove();box=null;return}if(ocupado)return;ocupado=true;
 try{if(a==='pub'){const t=box.querySelector('textarea').value.trim();if(!t)return;
   if(mia)await f.updateDoc(ref(id,yo),{t});else await f.setDoc(ref(id,yo),{n:S.me.u||'Usuario',t,ts:Date.now(),l:[],d:[],r:[]});
   mia={...mia,t};await cargar()}
  else if(a==='mas'){n+=10;await cargar()}
  else if(a==='x'){if(!confirm('¿Borrar esta opinión?'))return;await f.deleteDoc(ref(id,u));lista=lista.filter(o=>o.uid!==u);if(u===yo){mia=null;box.querySelector('textarea').value=''}}
  else{const o=lista.find(x=>x.uid===u),ya=(o[a]||[]).includes(yo);if(a==='r'&&ya)return;
   const cambio={[a]:ya?f.arrayRemove(yo):f.arrayUnion(yo)},otro=a==='l'?'d':a==='d'?'l':'';if(otro&&!ya)cambio[otro]=f.arrayRemove(yo);
   await f.updateDoc(ref(id,u),cambio);o[a]=ya?o[a].filter(x=>x!==yo):[...(o[a]||[]),yo];if(otro&&!ya)o[otro]=(o[otro]||[]).filter(x=>x!==yo)}
 }catch(err){console.error(err);alert('No se pudo completar. Revisa tu conexión.')}finally{ocupado=false;pinta()}}
window.opAbrir=async v=>{if(!S.me||!FB||!v||v.free||v.mz===0)return;id=encodeURIComponent(bkey(v));titulo=v.a+' vs '+v.b;n=10;mia=null;
 try{await cargarVotos(v);await cargar();const d=await FB.fm.getDoc(ref(id,S.me.uid));if(d.exists())mia=d.data()}catch(e){console.error(e);if(!admin())return}
 document.querySelectorAll('.op-ov').forEach(x=>x.remove());const ov=document.createElement('div');ov.className='op-ov';box=document.createElement('div');box.className='op-c';box.onclick=accion;ov.appendChild(box);document.body.appendChild(ov);pinta()};
const add=B.addVote,up=B.updateVote;
B.addVote=async function(v){const r=await add.apply(this,arguments);opAbrir(v);return r};
if(up)B.updateVote=async function(i,v){const r=await up.apply(this,arguments);opAbrir(v);return r};
/* botón para las batallas ya votadas (también las de antes de esta actualización) */
let actual=null;window.opVer=()=>opAbrir(actual);
const mio=x=>x&&!x.free&&(S.myVotes||[]).find(m=>!m.free&&bkey(m)===bkey(x));
[['vote',()=>S.editId&&!S.duelOn&&(S.myVotes||[]).find(m=>m.id===S.editId)],['vd',()=>mio((S.viewList||[])[S.vi])],['res',()=>mio(S.last)]].forEach(([k,cual])=>{const o=VIEW[k];if(!o)return;
 VIEW[k]=function(){const h=o.apply(this,arguments),v=cual();if(!v||v.free||v.mz===0)return h;actual=v;return h+`<button class="op-big" onclick="opVer()">💬 Ver opiniones de la batalla</button>`}});
const st=document.createElement('style');st.textContent=`
.op-big{display:block;width:100%;margin:16px 0;padding:16px;border:2px solid #67e8f9;border-radius:18px;background:linear-gradient(120deg,#0e7490,#6d28d9);color:#fff;font-weight:800;font-size:16px;box-shadow:0 6px 22px #22d3ee55;cursor:pointer}
.op-ov{position:fixed;inset:0;z-index:9000;background:#000a;display:flex;align-items:flex-end;justify-content:center}
.op-c{width:min(100%,520px);max-height:80%;display:flex;flex-direction:column;background:#140f2e;color:#fff;border-radius:22px 22px 0 0;padding:14px 14px calc(14px + env(safe-area-inset-bottom))}
.op-h{display:flex;justify-content:space-between;align-items:center}.op-h b{font-size:18px}.op-h small{display:block;opacity:.7}.op-h button,.op-b button{background:none;border:0;color:inherit;cursor:pointer}.op-h button{font-size:20px}
.op-w{display:flex;gap:8px;margin:10px 0;align-items:flex-end}.op-w textarea{flex:1;min-width:0;resize:none;border-radius:14px;border:1px solid #6d28d9;background:#0b0720;color:#fff;padding:10px;font:14px system-ui}.op-w .btn{width:auto;margin:0}
.op-res{font-size:12px;font-weight:700;color:#fde047}
.op-l{overflow:auto}.op-i{display:flex;gap:10px;padding:10px 0;border-top:1px solid #ffffff1a}.op-i>div{flex:1;min-width:0}.op-i p{margin:3px 0 6px;overflow-wrap:anywhere}
.op-b{display:flex;gap:6px;flex-wrap:wrap;font-size:12px;opacity:.9}.op-b button{font-size:12px;padding:5px 9px;border-radius:99px;background:#ffffff14}.op-b button.on{background:#7c3aed}`;document.head.appendChild(st);
})();
