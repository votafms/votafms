/* ===== Cartas especiales (paso 1: editor y vitrina) ===== */
(function(){
const R4={com:['Común','#aab4c4',0],rar:['Raro','#2f8cff',200],epi:['Épico','#c45bff',50],leg:['Legendario','#ffc83d',10]};
const esc=s=>String(s??'').replace(/[&<>"']/g,x=>'&#'+x.charCodeAt(0)+';');
const ref=k=>FB.fm.doc(FB.db,'cartas',k),nueva=()=>({id:'',n:'',f:'',r:'com',p:100,a:'brillo',img:'',z:1,x:50,y:50,pub:1});
let lista=null,d=nueva(),im=null,msg='',busy=false;
const css=document.createElement('style');css.textContent=`.es-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px}
.es-c{position:relative;border:4px solid var(--c);border-radius:16px;overflow:hidden;background:#110d22;color:#fff;text-align:center;box-shadow:0 0 16px var(--c)}
.es-c img,.es-c .es-v{display:block;width:100%;aspect-ratio:5/7;object-fit:cover}.es-c b,.es-c small{display:block;padding:2px 6px}
.es-brillo:after{content:'';position:absolute;inset:0;background:linear-gradient(115deg,#0000 35%,#fff6 50%,#0000 65%);background-size:250% 100%;animation:esb 2.6s linear infinite;pointer-events:none}
.es-pulso{animation:esp 1.8s ease-in-out infinite}@keyframes esb{from{background-position:150% 0}to{background-position:-100% 0}}@keyframes esp{50%{box-shadow:0 0 32px var(--c)}}`;document.head.appendChild(css);
const carta=c=>{const r=R4[c.r]||R4.com;return `<div class="es-c es-${esc(c.a)}" style="--c:${r[1]}">${c.img?`<img src="${esc(c.img)}" alt="">`:'<div class="es-v"></div>'}<b>${esc(c.n||'Nombre')}</b><small>«${esc(c.f)}»</small><small>${r[0]} · ${r[2]?r[2]+' copias':'sin límite'} · ${+c.p||0} monedas</small></div>`};
async function cargar(){try{const i=await FB.fm.getDoc(ref('especiales')),ids=(i.exists()&&i.data().ids)||[];
 lista=(await Promise.all(ids.map(k=>FB.fm.getDoc(ref('esp_'+k))))).filter(s=>s.exists()).map(s=>s.data())}catch(e){console.error(e);lista=[];msg='No se pudieron cargar las cartas.'}R()}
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
VIEW.especiales=()=>{if(lista===null){lista=[];setTimeout(cargar,0)}const adm=typeof isAdmin==='function'&&isAdmin(),l=lista.filter(c=>adm||c.pub);
 return `<div class="hero"><span class="kicker">Álbum</span><h1>Cartas especiales</h1><p>Personajes de VotaFMS. La compra y el mercado llegan pronto.</p></div>
<button class="btn s" onclick="go('album')">← Volver al álbum</button><p class="mu">${esc(msg)}</p>${adm?editor():''}
<div class="es-g">${l.map(c=>`<div ${adm?`onclick="esEdit('${esc(c.id)}')"`:''}>${carta(c)}</div>`).join('')||'<p class="mu">Todavía no hay cartas.</p>'}</div>`};
const al=VIEW.album;VIEW.album=function(){return `<button class="btn" style="width:100%;margin-bottom:12px" onclick="go('especiales')">✨ Cartas especiales</button>`+al.apply(this,arguments)};
const pa=VIEW.admin;if(pa)VIEW.admin=function(){const h=pa.apply(this,arguments);return isAdmin()?`<button class="btn" style="width:100%;margin-bottom:12px" onclick="go('especiales')">✨ Crear cartas especiales</button>`+h:h};
})();
