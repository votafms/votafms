/* ===== Cartas especiales (mercado diario, colección y panel) ===== */
(function(){
const R4={com:['Común','#aab4c4',0],rar:['Raro','#2f8cff',200],epi:['Épico','#c45bff',50],leg:['Legendario','#ffc83d',10]};
const esc=s=>String(s??'').replace(/[&<>"']/g,x=>'&#'+x.charCodeAt(0)+';');
const ref=k=>FB.fm.doc(FB.db,'cartas',k),nueva=()=>({id:'',n:'',f:'',r:'com',p:100,a:'brillo',img:'',z:1,x:50,y:50,pub:1});
const NOMBRES=["Don Punchline", "La Métrica", "DJ Plumas", "Flowcito", "Robo Rima", "Gata Deluxe", "El Jurado", "Acapello", "Toro Beat", "Sapo Skill", "Abuela Barras", "Kid Réplica", "Capitán Freestyle", "Pulpo Tempo", "Cactus MC", "La Hechicera", "Panda Bass", "Zorro Doble", "El Minutero", "Lluvia Verbal", "Ninja Ritmo", "Tigre Temático", "Profe Léxico", "Zombi Random", "Astro Verso", "La Sirena Flow", "Oso Base", "Chispa", "Glaciar", "El Presentador", "Mono Mic", "Calavera Kick", "Alien Rima", "Grafitera", "Lobo Nocturno", "Lord Vinilo", "Dragón Deluxe", "Conejo Veloz", "El Sabio", "Medusa Beat", "Cíber Cabra", "Pingüino Frío", "La Reina del Remate", "Golem Grave", "Fénix Final", "El Campeón", "Titán 4x4", "Sombra MC", "Gran Maestro Rima", "Dios del Freestyle"];
const PRECIO={com:150,rar:300,epi:600,leg:1200};
const BASE=NOMBRES.map((n,i)=>{const r=i<20?'com':i<35?'rar':i<45?'epi':'leg';return {id:'b'+(i+1),n,f:'',r,p:PRECIO[r],a:i<35?(i<20?'no':'pulso'):'brillo',img:(window.ESP_IMG||[])[i]||'',pub:1}});
let tab='mercado',hoy=null,abierto=false,lista=null,d=nueva(),im=null,msg='',busy=false;
const css=document.createElement('style');css.textContent=`.es-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px}
.es-c{position:relative;border:4px solid var(--c);border-radius:16px;overflow:hidden;background:#110d22;color:#fff;text-align:center;box-shadow:0 0 16px var(--c)}
.es-c img,.es-c .es-v{display:block;width:100%;aspect-ratio:5/7;object-fit:cover}.es-c b,.es-c small{display:block;padding:2px 6px}
.es-brillo:after{content:'';position:absolute;inset:0;background:linear-gradient(115deg,#0000 35%,#fff6 50%,#0000 65%);background-size:250% 100%;animation:esb 2.6s linear infinite;pointer-events:none}
.es-pulso{animation:esp 1.8s ease-in-out infinite}@keyframes esb{from{background-position:150% 0}to{background-position:-100% 0}}@keyframes esp{50%{box-shadow:0 0 32px var(--c)}}`;document.head.appendChild(css);
const carta=c=>{const r=R4[c.r]||R4.com;return `<div class="es-c es-${esc(c.a)}" style="--c:${r[1]}">${c.img?`<img src="${esc(c.img)}" alt="">`:'<div class="es-v"></div>'}<b>${esc(c.n||'Nombre')}</b>${c.f?`<small>«${esc(c.f)}»</small>`:""}<small>${r[0]} · ${+c.p||0} monedas</small></div>`};
const dia=()=>new Date().toLocaleDateString('sv');
async function cargar(){let extra=[];try{const i=await FB.fm.getDoc(ref('especiales')),ids=(i.exists()&&i.data().ids)||[];
 extra=(await Promise.all(ids.map(k=>FB.fm.getDoc(ref('esp_'+k))))).filter(x=>x.exists()).map(x=>x.data());const m=await FB.fm.getDoc(ref('mercado'));hoy=m.exists()?m.data():null}catch(e){console.error(e)}
 const t=new Map(BASE.map(c=>[c.id,c]));extra.forEach(c=>t.set(c.id,c));lista=[...t.values()];R()}
/* 10 del día: las que elija el administrador; si no elige, rotan solas */
function delDia(){const v=lista.filter(c=>c.pub);if(hoy&&hoy.dia===dia())return v.filter(c=>hoy.ids.includes(c.id));
 const n=Math.floor(Date.parse(dia())/864e5);const mcd=(a,b)=>b?mcd(b,a%b):a;let paso=7;while(v.length&&mcd(paso,v.length)>1)paso++;return Array.from({length:Math.min(10,v.length)},(_,k)=>v[((n*10+k)*paso)%v.length])}
const prev=()=>{const e=document.getElementById('esprev');if(e)e.innerHTML=carta(d)};
function dibuja(){if(!im)return;const c=document.createElement('canvas');c.width=300;c.height=420;const k=Math.max(300/im.width,420/im.height)*d.z,w=im.width*k,h=im.height*k;
 c.getContext('2d').drawImage(im,(300-w)*d.x/100,(420-h)*d.y/100,w,h);d.img=c.toDataURL('image/jpeg',.82);prev()}
window.esSet=(k,v)=>{d[k]=v;'zxy'.includes(k)?dibuja():prev()};
window.esFile=f=>{if(!f)return;const i=new Image(),u=URL.createObjectURL(f);i.onload=()=>{im=i;Object.assign(d,{z:1,x:50,y:50});dibuja();URL.revokeObjectURL(u)};i.src=u};
window.esEdit=id=>{d={...nueva(),...(lista.find(c=>c.id===id)||{})};im=null;msg='';R();scrollTo(0,0)};
window.esSave=async()=>{if(!isAdmin()||busy)return;if(!d.n.trim()||!d.img){msg='Falta el nombre o la imagen.';return R()}busy=true;
 try{const id=d.id||'e'+Date.now();await FB.fm.setDoc(ref('esp_'+id),{...d,id,p:Math.max(0,Math.floor(+d.p||0))});
 const i=await FB.fm.getDoc(ref('especiales')),ids=(i.exists()&&i.data().ids)||[];if(!ids.includes(id))await FB.fm.setDoc(ref('especiales'),{ids:[...ids,id]});
 d=nueva();im=null;msg='Guardada.';await cargar()}catch(e){console.error(e);msg='No se pudo guardar. Revisa las reglas de Firebase.'}busy=false;R()};
const op=(o,v)=>Object.entries(o).map(([k,t])=>`<option value="${k}"${k===v?' selected':''}>${t}</option>`).join('');
const rango=(k,t,a,b,s)=>`<label class="mu">${t}<input type="range" min="${a}" max="${b}" step="${s}" value="${d[k]}" style="width:100%" oninput="esSet('${k}',+this.value)"></label>`;
function editor(){return `<div class="card" style="display:flex;flex-direction:column;gap:10px"><b>${d.id?'Editar':'Nueva'} carta especial</b>
<div id="esprev" style="max-width:220px;width:100%;align-self:center">${carta(d)}</div>
<input type="file" accept="image/*" onchange="esFile(this.files[0])">${rango('z','Zoom',1,3,.05)}${rango('x','Mover a los lados',0,100,1)}${rango('y','Mover arriba y abajo',0,100,1)}
<input class="alq" maxlength="30" placeholder="Nombre" value="${esc(d.n)}" oninput="esSet('n',this.value)"><input class="alq" maxlength="40" placeholder="Frase" value="${esc(d.f)}" oninput="esSet('f',this.value)">
<select class="alq" onchange="esSet('r',this.value)">${op(Object.fromEntries(Object.entries(R4).map(([k,v])=>[k,v[0]])),d.r)}</select>
<select class="alq" onchange="esSet('a',this.value)">${op({brillo:'Brillo que pasa',pulso:'Resplandor que late',no:'Sin animación'},d.a)}</select>
<label class="mu">Precio<input class="alq" type="number" min="0" value="${+d.p}" oninput="esSet('p',+this.value)"></label>
<label class="mu"><input type="checkbox" ${d.pub?'checked':''} onchange="esSet('pub',this.checked?1:0)"> Visible para todos</label>
<button class="btn" onclick="esSave()">Guardar carta</button></div>`}
const mias=()=>(S.me&&shopS().esp)||{};
window.esBuy=async id=>{const c=delDia().find(x=>x.id===id);if(!S.me||!c||busy||mias()[id])return;const p=+c.p||0;
 if(coinBal()<p){msg='Te faltan '+(p-coinBal())+' monedas.';return R()}if(!confirm('¿Comprar «'+c.n+'» por '+p+' monedas?'))return;busy=true;const s=shopS();
 const ok=await shopSave({...s,spent:(s.spent||0)+p,esp:{...s.esp,[id]:Date.now()}},'No se pudo completar la compra.');busy=false;msg=ok?'¡Carta añadida a tu colección!':'';R()};
const pedir=()=>{if(lista===null){lista=[];setTimeout(cargar,0)}};
/* vista del usuario: 5 por fila, filtros, orden, favoritas y ficha al tocar */
let fr='',orden='dia',ver='todas',q='';
const ORD={com:1,rar:2,epi:3,leg:4};
const kFav=()=>'es_fav_'+((S.me&&S.me.uid)||'x');
const favs=()=>{try{return JSON.parse(localStorage.getItem(kFav()))||[]}catch(e){return[]}};
const falta=()=>{const h=new Date(),f=new Date(h);f.setHours(24,0,0,0);const m=Math.ceil((f-h)/6e4);return Math.floor(m/60)+' h '+m%60+' min'};
function visibles(){const m=mias(),mk=tab==='mercado',fv=favs(),t=q.trim().toLowerCase();
 let l=mk?delDia():lista.filter(c=>c.pub||m[c.id]);
 l=l.filter(c=>(!fr||c.r===fr)&&(!t||c.n.toLowerCase().includes(t))&&(ver==='todas'||(ver==='si'&&m[c.id])||(ver==='no'&&!m[c.id])||(ver==='fav'&&fv.includes(c.id))));
 if(orden==='caro')l=[...l].sort((x,y)=>y.p-x.p);else if(orden==='barato')l=[...l].sort((x,y)=>x.p-y.p);else if(orden==='nombre')l=[...l].sort((x,y)=>x.n.localeCompare(y.n,'es'));else if(orden==='rareza')l=[...l].sort((x,y)=>ORD[y.r]-ORD[x.r]);
 return l}
function mini(c){const m=mias(),mk=tab==='mercado',r=R4[c.r]||R4.com,tiene=!!m[c.id];
 return `<button class="es-m${!mk&&!tiene?' falta':''}" style="--c:${r[1]}" onclick="esVer('${esc(c.id)}')">${c.img?`<img src="${esc(c.img)}" alt="" loading="lazy">`:'<i></i>'}${favs().includes(c.id)?'<em>★</em>':''}<b>${esc(c.n)}</b><span class="${tiene?'ok':''}">${tiene?'✓ Tuya':mk?'<i class="coin"></i>'+(+c.p||0):'Falta'}</span></button>`}
const rejilla=()=>visibles().map(mini).join('')||`<p class="mu es-nada">${lista.length?'No hay cartas con ese filtro.':'Cargando…'}</p>`;
window.esF=(k,v)=>{if(k==='r')fr=v;if(k==='o')orden=v;if(k==='v')ver=v;R()};
window.esQ=t=>{q=t;const g=document.getElementById('es5');if(g)g.innerHTML=rejilla()};
window.esTab=t=>{tab=t;ver='todas';fr='';q='';orden=t==='mercado'?'dia':'rareza';R()};
const cerrar=()=>document.querySelector('.es-ov')?.remove();
window.esVer=id=>{cerrar();const c=lista.find(x=>x.id===id);if(!c)return;const m=mias(),hoyEsta=delDia().some(x=>x.id===id),fav=favs().includes(id),o=document.createElement('div');o.className='es-ov';
 o.innerHTML=`<div class="es-f">${carta(c)}${m[id]?`<p>✓ Es tuya desde el ${new Date(+m[id]).toLocaleDateString('es')}</p>`:hoyEsta?`<button class="es-buy" data-a="buy">Comprar · ${+c.p||0}</button>`:'<p>No está hoy en el mercado.</p>'}<button class="es-buy gris" data-a="fav">${fav?'★ Quitar de favoritas':'☆ Marcar favorita'}</button><button class="es-buy gris" data-a="x">Cerrar</button></div>`;
 o.onclick=async e=>{const a=e.target===o?'x':e.target.dataset.a;if(!a)return;if(a==='x')return cerrar();
  if(a==='fav'){const l=favs();try{localStorage.setItem(kFav(),JSON.stringify(l.includes(id)?l.filter(x=>x!==id):[...l,id]))}catch(x){}R();return esVer(id)}
  cerrar();await esBuy(id);if(mias()[id])esVer(id);else if(msg)achFail(msg)};
 document.body.appendChild(o)};
const chip=(k,v,t,on)=>`<button class="${on?'on':''}" onclick="esF('${k}','${v}')">${t}</button>`;
VIEW.especiales=()=>{pedir();cerrar();const m=mias(),mk=tab==='mercado',tot=lista.filter(c=>c.pub||m[c.id]),mio=tot.filter(c=>m[c.id]),pc=tot.length?Math.round(mio.length*100/tot.length):0;
 const resumen=mk?`<div class="es-r"><div><b><i class="coin"></i> ${coinBal()}</b><small>Tus monedas</small></div><div><b>${falta()}</b><small>Cambian en</small></div></div>`
  :`<div class="es-r"><div><b>${mio.length}/${tot.length}</b><small>${pc}% completado</small></div><div><b>${mio.reduce((a,c)=>a+(+c.p||0),0)}</b><small>Valor en monedas</small></div></div><div class="es-bar"><i style="width:${pc}%"></i></div>
 <div class="es-rz">${Object.entries(R4).map(([k,v])=>{const t=tot.filter(c=>c.r===k);return `<span style="--c:${v[1]}">${v[0]}<b>${t.filter(c=>m[c.id]).length}/${t.length}</b></span>`}).join('')}</div>`;
 return `<div class="hero"><span class="kicker">Álbum</span><h1>Cartas especiales</h1><p>${mk?'10 cartas nuevas cada día. Toca una para verla.':'Toca una carta para verla en grande.'}</p></div>
<button class="btn s" onclick="go('album')">← Volver al álbum</button>
<div class="es-t"><button class="${mk?'on':''}" onclick="esTab('mercado')">🛒 Mercado</button><button class="${mk?'':'on'}" onclick="esTab('col')">🎴 Mi colección</button></div>${resumen}
<div class="es-ch">${chip('v','todas','Todas',ver==='todas')}${chip('v','si','Tengo',ver==='si')}${chip('v','no','Me faltan',ver==='no')}${chip('v','fav','★ Favoritas',ver==='fav')}</div>
${mk?'':`<div class="es-ch">${chip('r','','Cualquiera',!fr)}${Object.entries(R4).map(([k,v])=>chip('r',k,v[0],fr===k)).join('')}</div>`}
<div class="es-bus">${mk?'':`<input class="alq" placeholder="Buscar carta…" value="${esc(q)}" oninput="esQ(this.value)">`}<select class="alq" onchange="esF('o',this.value)">${op({dia:'Orden normal',rareza:'Rareza',caro:'Más caras',barato:'Más baratas',nombre:'Nombre'},orden)}</select></div>
<div class="es-5" id="es5">${rejilla()}</div>`};
css.textContent+=`.es-5{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;margin-top:10px}.es-nada{grid-column:1/-1}
.es-m{position:relative;display:flex;flex-direction:column;min-width:0;padding:0;border:2px solid var(--c);border-radius:10px;overflow:hidden;background:#110d22;color:#fff;box-shadow:0 0 7px var(--c);cursor:pointer}
.es-m img,.es-m>i{display:block;width:100%;aspect-ratio:5/7;object-fit:cover}.es-m.falta img{filter:grayscale(1) brightness(.45)}
.es-m b{font-size:9.5px;line-height:1.15;height:2.3em;margin:3px 2px 0;overflow:hidden}.es-m span{display:block;margin:3px;padding:4px 0;border-radius:7px;font-size:10px;font-weight:800;background:linear-gradient(120deg,#7c3aed,#db2777)}.es-m span.ok{background:#15803d}.es-m.falta span{background:#374151}.es-m .coin{width:10px;height:10px;margin-right:2px}
.es-m em{position:absolute;top:2px;right:3px;font-style:normal;color:#ffd60a;text-shadow:0 0 3px #000}
.es-r{display:grid;grid-template-columns:1fr 1fr;gap:8px}.es-r div{padding:9px;border-radius:14px;background:#0006;color:#fff;text-align:center}.es-r b{display:block;font-size:18px}.es-r small{opacity:.75}
.es-bar{height:10px;margin:8px 0;border-radius:9px;background:#0006;overflow:hidden}.es-bar i{display:block;height:100%;background:linear-gradient(90deg,#7c3aed,#ffd60a)}
.es-rz{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}.es-rz span{padding:6px 2px;border:2px solid var(--c);border-radius:10px;background:#0006;color:#fff;font-size:10px;text-align:center}.es-rz b{display:block;font-size:13px}
.es-ch{display:flex;gap:6px;margin-top:8px;overflow-x:auto}.es-ch button{flex:1 0 auto;padding:8px 11px;border:0;border-radius:99px;background:#0006;color:#fff;font-weight:700;font-size:12px;cursor:pointer}.es-ch button.on{background:#ffd60a;color:#1c1411}
.es-bus{display:flex;gap:6px;margin-top:8px}.es-bus .alq{margin:0;min-width:0}.es-bus select{flex:1 0 42%}.es-t button:not(.on){background:#0007}.es-f .es-buy.gris{background:#374151}
.es-ov{position:fixed;inset:0;z-index:100005;display:flex;flex-direction:column;align-items:center;justify-content:safe center;overflow-y:auto;padding:20px;background:#0b0720ee;color:#fff;text-align:center}.es-f{width:min(250px,100%)}`;
/* ---- Panel del administrador ---- */
window.esPanel=()=>{abierto=!abierto;msg='';R()};
window.esDia=async id=>{if(!isAdmin()||busy)return;let ids=delDia().map(c=>c.id);
 if(ids.includes(id))ids=ids.filter(x=>x!==id);else if(ids.length<10)ids.push(id);else{msg='Ya hay 10. Quita una primero.';return R()}
 busy=true;try{await FB.fm.setDoc(ref('mercado'),{dia:dia(),ids});hoy={dia:dia(),ids};msg='Mercado de hoy actualizado: '+ids.length+'/10.'}catch(e){msg='No se pudo guardar.'}busy=false;R()};
function panel(){pedir();const on=delDia().map(c=>c.id);
 return `<p class="mu">${esc(msg)}</p>${editor()}<div class="card"><b>Mercado de hoy (${on.length}/10)</b><p class="mu">Toca para poner o quitar. Con «Editar» cambias la carta.</p>
<div class="es-g">${lista.map(c=>`<div>${carta(c)}<button class="es-buy" onclick="esDia('${esc(c.id)}')" ${c.pub?'':'disabled'}>${on.includes(c.id)?'✕ Quitar de hoy':'+ Poner hoy'}</button><button class="btn s" onclick="esEdit('${esc(c.id)}')">Editar</button></div>`).join('')}</div></div>`}
const pa=VIEW.admin;if(pa)VIEW.admin=function(){const h=pa.apply(this,arguments);return isAdmin()?`<button class="es-big" onclick="esPanel()">✨ ${abierto?'Cerrar':'Gestionar'} cartas especiales</button>${abierto?panel():''}`+h:h};
css.textContent+=`.es-big{display:flex;justify-content:center;gap:8px;width:100%;margin:16px 0;padding:16px;border:2px solid #ffd45e;border-radius:18px;background:linear-gradient(120deg,#4c1d95,#c026d3,#f59e0b);color:#fff;font-weight:800;font-size:17px;box-shadow:0 6px 22px #c026d366;cursor:pointer}
.es-t{display:flex;gap:8px;margin:12px 0}.es-t button,.es-buy{flex:1;width:100%;padding:11px;border:0;border-radius:14px;background:#ffffff1f;color:#fff;font-weight:800;cursor:pointer}.es-buy{margin-top:8px}
.es-t button.on,.es-buy{background:linear-gradient(120deg,#7c3aed,#db2777)}.es-buy:disabled{background:#374151;cursor:default}`;
const al=VIEW.album;VIEW.album=function(){return `<button class="es-big" onclick="go('especiales')">✨ Cartas especiales · Mercado</button>`+al.apply(this,arguments)};
})();
