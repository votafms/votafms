/* Orden de Tienda, Comunidad y Logros. Se carga al final; para deshacerlo, quita su <script> en index.html. */
(function(){
const css=document.createElement('style');css.textContent=`
.od-t{margin:18px 2px 10px;font-size:17px;font-weight:900}
.od-car{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none}
.od-car>.suitb{flex:0 0 86%;margin:0;scroll-snap-align:start}
.od-car>.suitb:only-child{flex-basis:100%}
.od-g{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-bottom:14px}
.od-c{display:flex;flex-direction:column;align-items:flex-start;gap:3px;padding:14px;border-radius:18px;border:1px solid var(--bd);background:var(--bg2);color:inherit;text-align:left}
.od-c i{font-style:normal;font-size:28px}.od-c b{font-size:14.5px}.od-c small{opacity:.7}
.od-chips{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 14px}
.od-chips button{padding:9px 13px;border-radius:99px;border:1px solid var(--bd);background:var(--bg2);color:inherit;font-weight:800}
.od-chips button.on{background:#F59E0B;border-color:#F59E0B;color:#1F1300}
.axs .axsh[role=button]{cursor:pointer;padding:12px 4px;margin:0}
.axs .axsh[role=button] em:after{content:' ▾'}
.axs.od-x .axsh em:after{content:' ▴'}
.axs:not(.od-x)>.axg{display:none}
.axs:not(.od-x){margin-top:6px}
@media (min-width:760px){
.od-car{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));overflow:visible}
.od-g{grid-template-columns:repeat(3,minmax(0,1fr))}}`;
document.head.appendChild(css);

const edit=(html,fn)=>{try{const t=document.createElement('template');t.innerHTML=html;fn(t.content);return t.innerHTML}catch(e){console.error('orden',e);return html}};
const $=(r,s)=>[...r.querySelectorAll(s)];
const mk=(tag,cls,html)=>{const e=document.createElement(tag);e.className=cls;e.innerHTML=html||'';return e};

/* Tienda: portada por categorías y limitados en un carrusel */
window.odShop=k=>{S.shopTab=k;R();window.scrollTo(0,0)};
const tienda=VIEW.tienda;
VIEW.tienda=function(){const h=tienda.apply(this,arguments);if(!S.me)return h;
 return edit(h,r=>{const tabs=r.querySelector('.shtabs');if(!tabs)return;
  /* lo comprado vive en el baúl (boosts y escudos se pueden recomprar) */
  const mine=id=>{const it=SHOP.filter(x=>x.id===id)[0];return !!it&&it.k!=='boost'&&shopOwns(id)};
  $(r,'.shi.own').forEach(x=>{if(!x.classList.contains('wide'))x.remove()});
  $(r,'.suitb').forEach(x=>{const m=/shopOpen\('([^']+)'\)/.exec(x.getAttribute('onclick')||'');if(m&&mine(m[1]))x.remove()});
  if((S.shopTab||'all')!=='all'){
   $(r,'.shhd').forEach(hd=>{const list=hd.nextElementSibling;if(S.shopTab!=='boost'){const e=hd.querySelector('em');if(e)e.remove()}
    if(list&&list.classList.contains('shg')&&!list.children.length){const m=mk('button','od-c','<b>Ya tienes todo lo de aquí</b><small>Toca para ir a tu baúl</small>');m.setAttribute('onclick',"go('baul')");list.replaceWith(m)}});
  const b=mk('button','back','‹ Todas las categorías');b.setAttribute('onclick',"odShop('all')");tabs.before(b);return}
  const ban=$(r,'.suitb');
  if(ban.length){const car=mk('div','od-car');car.setAttribute('onscroll','S._odx=this.scrollLeft');ban.forEach(x=>car.appendChild(x));
   tabs.before(mk('div','od-t','Por tiempo limitado'),car);
   setTimeout(()=>{const c=document.querySelector('.od-car');if(c)c.scrollLeft=S._odx||0})}
  const g=mk('div','od-g');
  $(r,'.shhd').forEach(hd=>{const name=hd.querySelector('b').textContent,k=SHOP_ORD.find(x=>SHOP_NM[x]===name);if(!k)return;
   const list=hd.nextElementSibling,grid=list&&list.classList.contains('shg')?list:null;
   if(!grid||grid.children.length){const sp=name.indexOf(' '),c=mk('button','od-c',`<i>${name.slice(0,sp)}</i><b>${esc(name.slice(sp+1))}</b>`);
    c.setAttribute('onclick',`odShop('${k}')`);g.appendChild(c)}
   if(grid)grid.remove();hd.remove()});
  if(g.children.length){tabs.before(mk('div','od-t','Categorías'),g);tabs.remove()}})};

/* Comunidad: una sola liga a la vez */
window.odLg=i=>{S.odLg=i;R()};
const comu=VIEW.comunidad;
VIEW.comunidad=function(){return edit(comu.apply(this,arguments),r=>{const l=$(r,'.clg');if(l.length<2)return;
 const sel=Math.min(S.odLg||0,l.length-1),chips=mk('div','od-chips');
 l.forEach((x,i)=>{const b=mk('button',i===sel?'on':'',esc(x.querySelector('.clh b').textContent.replace('FMS ','')));b.setAttribute('onclick',`odLg(${i})`);b.setAttribute('aria-pressed',i===sel);chips.appendChild(b)});
 l[0].before(chips);l.forEach((x,i)=>{if(i!==sel)x.remove()})})};

/* Logros: categorías que se abren y cierran (sin redibujar, para no perder la posición) */
window.odAx=el=>{const s=el.parentNode,o=s.classList.toggle('od-x');(S.odAx=S.odAx||{})[el.firstElementChild.textContent]=o;el.setAttribute('aria-expanded',o)};
const logros=achSheet;
achSheet=function(){return edit(logros.apply(this,arguments),r=>$(r,'.axs').forEach(s=>{if(!s.querySelector('.axg'))return;
 const h=s.querySelector('.axsh'),o=!!(S.odAx||{})[h.firstElementChild.textContent];
 h.setAttribute('role','button');h.setAttribute('tabindex','0');h.setAttribute('aria-expanded',o);
 h.setAttribute('onclick','odAx(this)');h.setAttribute('onkeydown',"if(event.key==='Enter')odAx(this)");if(o)s.classList.add('od-x')}))};
/* Vistas previas: mismo tamaño y misma estructura en tienda, baúl y compra */
const pvCss=document.createElement('style');pvCss.textContent=`
.shpv.od-pv{position:relative;box-sizing:border-box;height:156px!important;min-height:0!important;margin:0!important;padding:36px 12px 12px!important;display:flex!important;flex-direction:column;align-items:center;justify-content:center;gap:6px;overflow:hidden}
.od-pv>.pf-pl,.od-pv>[class*="pl"],.od-pv>.dzv,.od-pv>.bnv,.od-pv>.pfbgv{position:relative;width:100%!important;height:100%!important;min-height:0!important;margin:0!important;border-radius:14px!important;overflow:hidden}
.od-pv .plv{width:100%!important;height:100%!important;box-sizing:border-box;display:flex!important;flex-direction:column;border-radius:14px!important}
.od-pv .plvh{flex:1 1 0!important;min-height:0!important;padding:5px 8px!important;font-size:12px!important;overflow:hidden}
.od-pv .plvb{display:flex!important;gap:4px!important;padding:6px 8px 3px!important}
.od-pv .plvb i{flex:1 1 0!important;width:auto!important;min-width:0;height:22px!important;font-size:12px!important;border-radius:7px!important}
.od-pv .plvt{display:flex!important;gap:6px!important;padding:3px 8px 6px!important}
.od-pv .plvt b{flex:1;height:13px!important;border-radius:99px!important}
.od-pv .tsw{display:grid!important;place-items:center;width:76px!important;height:76px!important;border-radius:50%!important;font-style:normal;font-size:30px}
.od-pv .fxv{display:grid;place-items:center;flex:none;width:68px;height:68px;border-radius:50%;background:rgba(255,255,255,.1);font-size:32px!important;line-height:1.1;overflow:hidden}
.od-pv:has(.shtry){padding-top:32px!important;padding-bottom:6px!important;gap:4px}
.od-pv .shtry{flex:none;margin:0;padding:4px 14px}
.od-pv img.av{animation:none!important}
.od-pv .ngr::before,.od-pv .ngr::after{content:none!important}
.od-u{position:absolute;left:10px;bottom:10px;z-index:5;padding:4px 10px;border-radius:99px;background:rgba(0,0,0,.6);color:#fff;font-size:12px;font-weight:800;max-width:80%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}`;
document.head.appendChild(pvCss);
const circle=(c1,c2,ic)=>`<i class="tsw" style="background:linear-gradient(135deg,${c1},${c2})">${ic}</i>`;
const pv=h=>edit(h,r=>$(r,'.shpv').forEach(p=>{if(p.classList.contains('pfal'))return;p.classList.add('od-pv');
 if(p.querySelector('.mwv'))p.innerHTML=circle('#2563EB','#DC2626','🧱');
 if(p.querySelector('.luzv'))p.innerHTML=circle('#DC2626','#16A34A','🎄');
 const card=p.querySelector(':scope>.dzv,:scope>.bnv,:scope>.pfbgv');
 if(card){const u=mk('span','od-u');u.textContent=(S.me&&S.me.u)||'Tu nombre';card.appendChild(u)}}));
if(typeof shopPv==='function'){const a=shopPv;shopPv=it=>pv(a(it))}
if(typeof pfPv==='function'){const b=pfPv;pfPv=it=>pv(b(it))}
/* Maestría: premios en el baúl y vistas previas parejas */
const mzCss=document.createElement('style');mzCss.textContent=`
.od-mzg{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:10px;margin-bottom:18px}
.od-mz{display:flex;flex-direction:column;gap:5px;min-width:0;padding:8px;border-radius:18px;border:1px solid var(--bd);background:var(--bg2)}
.od-mz .mz-prev{margin:0;background:#07060f;border-radius:14px}
.od-mz .btn{margin:auto 0 0}`;
document.head.appendChild(mzCss);
const baul=VIEW.baul;let mzVisto=false;
if(baul)VIEW.baul=function(){const h=baul.apply(this,arguments),m=window.mzMain?mzMain():'';if(!m)return h;mzVisto=true;
 return h+`<div class="od-t">🏅 Premios de maestría</div><div class="od-mzg">${m}</div>`};
const mzT=setInterval(()=>{if(mzVisto)return clearInterval(mzT);if(S.v==='baul'&&window.mzMain&&mzMain())R()},1500);

/* Creador de cartas: característica y media */
const AT=['Flow','Punchline','Respuesta','Ingenio','Doble tempo','Puesta en escena','Coherencia','Métricas'],MIN_R={com:60,rar:70,epi:80,leg:90};
let ARN=null,pidiendo=false;
const leerArena=async()=>{const d=await FB.fm.getDoc(FB.fm.doc(FB.db,'config','economia'));return d.exists()&&d.data().arena?JSON.parse(d.data().arena):{}};
const actual=()=>{const d=S.cd||{},c=((window.CARTAS||{})[d.lg+'_'+d.y]||[]).find(x=>x.id===d.id)||{},g=(ARN||{})[d.id]||{m:c.md,a:c.at};return{at:d.at??g.a??'',md:d.md??g.m??''}};
window.odActual=actual;
const adm=VIEW.admin;
if(adm)VIEW.admin=function(){const h=adm.apply(this,arguments);if(!h.includes('cdFile'))return h;
 if(!ARN&&!pidiendo&&window.FB&&FB.db){pidiendo=true;leerArena().then(a=>{ARN=a.c||{};R()}).catch(e=>{console.error(e);pidiendo=false})}
 return edit(h,r=>{const f=r.querySelector('input[onchange^="cdFile"]');if(!f)return;const v=actual(),min=MIN_R[S.cd.r]||60;
  const l1=mk('label','mu','Característica<select class="alq" onchange="S.cd.at=this.value;cdPrev()">'+['',...AT].map(x=>`<option value="${x}"${x===v.at?' selected':''}>${x||'Sin característica'}</option>`).join('')+'</select>');
  const l2=mk('label','mu',`Media (${min} a ${min+9}, vacío = automática)<input class="alq" type="number" min="${min}" max="${min+9}" value="${+v.md||''}" oninput="S.cd.md=this.value;cdPrev()">`);
  f.before(l1,l2)})};
const guardar=window.cdSave;
if(guardar)window.cdSave=async function(){const d={...S.cd},v=actual(),antes=S.cdMsg;
 const slug=(d.n||'').trim().slice(0,30).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,''),id=d.id||'c_'+d.lg+'_'+d.y+'_'+slug;
 await guardar.apply(this,arguments);
 if(!String(S.cdMsg).startsWith('Guardada')||S.cdMsg===antes&&S.cd.n)return;
 if(d.at===undefined&&d.md===undefined)return;
 const min=MIN_R[d.r]||60,m=+v.md?Math.min(min+9,Math.max(min,Math.round(+v.md))):undefined;
 try{const a=await leerArena();a.c={...a.c,[id]:{m,a:v.at}};await FB.fm.setDoc(FB.fm.doc(FB.db,'config','economia'),{arena:JSON.stringify(a),by:S.me.uid},{merge:true});ARN=a.c;if(window.arPoner)arPoner(id,a.c[id])}
 catch(e){console.error(e);S.cdMsg='La carta se guardó, pero no la característica ni la media.'}R()};
if(['tienda','comunidad','baul','admin'].includes(S.v))R();
})();

/* Sustitutos de una jornada: cambia solo el nombre que se VE. Votos, puntos y PTB siguen a nombre del titular. */
(function(){
let SUBS=[{lg:'Chile',jor:2,de:'Stuart',por:'Zample'}],leido=false;
const esc2=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),re=s=>new RegExp('(^|[^\\p{L}\\p{N}])'+esc2(s.de)+'(?![\\p{L}\\p{N}])','giu');
const cambia=(t,s)=>t.replace(re(s),(m,p)=>p+(m.slice(p.length)===s.de.toUpperCase()?s.por.toUpperCase():s.por));
const votando=s=>(S.v==='vote'||S.v==='res')&&S.bt&&new RegExp(s.lg+'.*Jornada\\s*'+s.jor+'(?!\\d)','i').test(S.bt.j||'');
/* textContent pega título y fecha ("Jornada 2" + "26 de…"), así que se lee cada trozo por separado */
const texto=e=>{const w=document.createTreeWalker(e,NodeFilter.SHOW_TEXT),o=[];let n;while(n=w.nextNode())o.push(n.nodeValue);return o.join(' ')};
/* busca el título de jornada más cercano al nombre */
function enJornada(el,s){if(el.closest('table,.tbl,.clg,[data-sust]'))return false;
 for(let e=el;e&&e!==document.body;e=e.parentElement)for(let x=e;x;x=x.previousElementSibling){
  const n=(texto(x).match(/Jornada\s*\d+/gi)||[]).map(j=>+j.match(/\d+/)[0]);
  if(n.length){if(n.some(v=>v!==s.jor))return false;const lg=e.parentElement?e.parentElement.textContent:'';return S.lg==='cl'&&s.lg==='Chile'||x.textContent.includes(s.lg)||lg.includes(s.lg)}}
 return false}
function pasar(){SUBS.forEach(s=>{const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),l=[];let n;
 while(n=w.nextNode())if(re(s).test(n.nodeValue)&&!/^(SCRIPT|STYLE|TEXTAREA|OPTION)$/.test(n.parentElement.tagName))l.push(n);
 l.forEach(t=>{const p=t.parentElement;if(p.closest('[data-sust],[class*="cbz"],[class*="mz-"]')||!(votando(s)||enJornada(p,s)))return;t.nodeValue=cambia(t.nodeValue,s);
  if(p.classList.contains('side')){const m=document.createElement('small');m.dataset.sust=1;m.textContent='Sustituye a '+s.de;m.style.cssText='display:block;font-size:10px;opacity:.7';p.appendChild(m)}})})}
let q=0;new MutationObserver(()=>{if(!q)q=requestAnimationFrame(()=>{q=0;pasar();leer()})}).observe(document.body,{childList:true,subtree:true,characterData:true});
/* imágenes para compartir */
const ft=CanvasRenderingContext2D.prototype.fillText;
CanvasRenderingContext2D.prototype.fillText=function(t,...a){SUBS.forEach(s=>{if(votando(s))t=cambia(String(t),s)});return ft.call(this,t,...a)};
/* nombres que sí cuentan para la maestría: el titular sustituido no peleó */
window.odNombres=v=>[v.a,v.b].filter(n=>!SUBS.some(s=>String(n).toLowerCase()===s.de.toLowerCase()&&new RegExp(s.lg+'.*Jornada\\s*'+s.jor+'(?!\\d)','i').test(v.j||'')));
/* guardado y panel */
const ref=()=>FB.fm.doc(FB.db,'config','economia');
function leer(){if(leido||!window.FB||!FB.db||!S.me)return;leido=true;FB.fm.getDoc(ref()).then(d=>{const v=d.exists()&&d.data().sustitutos;if(v){SUBS=v;R()}}).catch(e=>{console.error(e);leido=false})}
async function guardar(l){try{await FB.fm.setDoc(ref(),{sustitutos:l,by:S.me.uid},{merge:true});SUBS=l;S.sustMsg='Guardado.'}catch(e){console.error(e);S.sustMsg='No se pudo guardar.'}R()}
window.sustQuitar=i=>guardar(SUBS.filter((x,j)=>j!==i));
window.sustAdd=()=>{const v=id=>document.getElementById(id).value.trim(),s={lg:v('su-lg'),jor:+v('su-j'),de:v('su-de'),por:v('su-por')};if(!s.jor||!s.de||!s.por){S.sustMsg='Completa todos los campos.';return R()}guardar([...SUBS,s])};
const adm=VIEW.admin;
if(adm)VIEW.admin=function(){return adm.apply(this,arguments)+`<div class="card" data-sust="1"><b>🔁 Sustitutos por jornada</b>${SUBS.map((s,i)=>`<div style="display:flex;gap:8px;align-items:center;margin:8px 0"><span style="flex:1">FMS ${s.lg} J${s.jor}: ${s.por} por ${s.de}</span><button class="btn s" onclick="sustQuitar(${i})">Quitar</button></div>`).join('')}
<select id="su-lg" class="alq">${['Chile','España','Argentina','México','Perú','Colombia','Caribe'].map(x=>`<option>${x}</option>`).join('')}</select><input id="su-j" class="alq" type="number" min="1" placeholder="Jornada"><input id="su-de" class="alq" placeholder="Falta (ej. Stuart)"><input id="su-por" class="alq" placeholder="Entra"><button class="btn" onclick="sustAdd()">Agregar sustituto</button><div class="mu">${S.sustMsg||''}</div></div>`};
pasar();
})();

/* Limitados que ya debían haber salido de la tienda (quien los compró los conserva en el baúl) */
(function(){
const FUERA=['suit_furia','frame_olimpo'],fin=Date.parse('2026-11-30T23:59:59-04:00');
FUERA.forEach(id=>{const it=SHOP.find(x=>x.id===id);if(it)it.until=fin});
const tienda=VIEW.tienda;
VIEW.tienda=function(){const t=document.createElement('template');t.innerHTML=tienda.apply(this,arguments);
 t.content.querySelectorAll('.shi,.suitb').forEach(x=>{if(FUERA.some(id=>x.outerHTML.includes("'"+id+"'")))x.remove()});return t.innerHTML};

/* Teorema 2019 fue solo del pase de noviembre: fuera de los sobres */
const teo=ALB.find(c=>c.id==='cl19_teorema');if(teo)teo.x=1;
for(let i=ALBP.length-1;i>=0;i--)if(ALBP[i].id==='cl19_teorema')ALBP.splice(i,1);
/* Álbum: cartas que faltan y dónde salen, sin nombres */
const css=document.createElement('style');css.textContent=`
.fl-ov{position:fixed;inset:0;z-index:9999;overflow-y:auto;background:#080b1cf2;color:#fff;padding:calc(16px + env(safe-area-inset-top)) 14px 40px}
.fl-in{max-width:760px;margin:auto}.fl-top{display:flex;justify-content:space-between;align-items:center;gap:10px}
.fl-top button{border:0;border-radius:99px;padding:10px 16px;font-weight:900;background:#ffffff22;color:#fff}
.fl-sum{margin:12px 0;padding:16px;border-radius:18px;background:linear-gradient(135deg,#1d4ed8,#7c3aed);font-weight:800}.fl-sum b{display:block;font-size:34px}
.fl-ov details{margin:10px 0;border-radius:16px;background:#151b36;border:1px solid #ffffff1c}
.fl-ov summary{display:flex;justify-content:space-between;gap:8px;padding:15px;font-weight:900;cursor:pointer}
.fl-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:8px;padding:0 10px 10px}
.fl-c{display:flex;gap:12px;align-items:center;padding:10px;border-radius:14px;background:#ffffff0f}
.fl-s{flex:none;width:52px;height:72px;display:grid;place-content:center;text-align:center;border-radius:10px;border:2px solid;font-size:22px;font-weight:900;line-height:1.1}
.fl-s small{font-size:10px}.fl-c p{margin:3px 0 0;font-size:12.5px;opacity:.85}.fl-r{display:inline-block;margin:0 6px 0 0;font-size:11px;font-weight:900}`;
document.head.appendChild(css);
const fecha=t=>new Date(t).toLocaleDateString('es',{day:'numeric',month:'long',year:'numeric'});
function origen(c){const g=window.PASS_CARDS_CFG,o=[],now=Date.now();
 const i=g&&g.m===window.pfMonth&&Array.isArray(g.c)?g.c.indexOf(c.id):-1;
 if(!c.x)o.push('🎴 Sale en los sobres del álbum');
 if(i>=0)o.push(`🎟️ Pase de batalla de ${new Date(g.m+'-15').toLocaleDateString('es',{month:'long'})} (disponible)`);
 if(c.id==='cl19_teorema')o.push('🎟️ Salió en el pase de noviembre (ya terminó)');
 if(+c.sp>0)o.push(!+c.su||+c.su>now?`🛒 Se compra en el álbum por ${+c.sp} monedas${+c.su?' hasta el '+fecha(+c.su):''}`:`⛔ Edición limitada: se vendió hasta el ${fecha(+c.su)}`);
 return o.length?o.join('<br>'):'🔒 Exclusiva: se entrega en eventos o regalos'}
window.odFaltan=()=>{const own=albOwn(),col=new Map();let total=0;
 ALB.filter(c=>!own[c.id]).forEach(c=>{const n=albFms(c).replace(' '+c.y,'')+' '+c.y,d=origen(c);total++;
  if(!col.has(n))col.set(n,new Map());const m=col.get(n),k=d;if(!m.has(k))m.set(k,[]);m.get(k).push(c)});
 const cuerpo=[...col].sort((a,b)=>b[0].slice(-4).localeCompare(a[0].slice(-4))||a[0].localeCompare(b[0])).map(([n,m],ix)=>{const cant=[...m.values()].reduce((s,l)=>s+l.length,0);
  return `<details${col.size<4||!ix?' open':''}><summary><span>${esc(n)}</span><span>faltan ${cant}</span></summary><div class="fl-g">${[...m].map(([d,l])=>{
   const r=Object.keys(ALB_RAR).reverse().map(k=>[k,l.filter(c=>c.r===k).length]).filter(x=>x[1]),top=ALB_RAR[r[0][0]][1];
   return `<div class="fl-c"><div class="fl-s" style="border-color:${top};color:${top}">?<small>×${l.length}</small></div><div>${r.map(([k,q])=>`<span class="fl-r" style="color:${ALB_RAR[k][1]}">${q} ${ALB_RAR[k][0]}</span>`).join('')}<p>${d}</p></div></div>`}).join('')}</div></details>`}).join('');
 const o=document.createElement('div');o.className='fl-ov';o.innerHTML=`<div class="fl-in"><div class="fl-top"><h2>Cartas que te faltan</h2><button>✕ Cerrar</button></div><div class="fl-sum"><b>${total}</b>${total?`cartas en ${col.size} ${col.size===1?'colección':'colecciones'}. Sin nombres: ¡descúbrelas!`:'¡Tienes el álbum completo!'}</div>${cuerpo}</div>`;
 o.querySelector('button').onclick=()=>o.remove();document.body.appendChild(o)};
const album=VIEW.album;
if(album)VIEW.album=function(){const h=album.apply(this,arguments);return S.me?h.replace('<div class="algr" id="algrid">','<button class="btn" style="width:100%;margin:6px 0 12px" onclick="odFaltan()">🔍 ¿Qué cartas me faltan?</button><div class="algr" id="algrid">'):h};
if(S.v==='album'||S.v==='tienda')R();
})();

/* PC: las filas que se deslizan también se mueven con la rueda y arrastrando con el ratón */
(function(){
const fila=el=>{for(;el&&el!==document.body;el=el.parentElement){if(el.scrollWidth>el.clientWidth+2&&/auto|scroll/.test(getComputedStyle(el).overflowX))return el}return null};
addEventListener('wheel',e=>{if(e.ctrlKey||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;const f=fila(e.target);if(!f||f.scrollHeight>f.clientHeight+2)return;
 const antes=f.scrollLeft;f.scrollLeft+=e.deltaY*(e.deltaMode?30:1);if(f.scrollLeft!==antes)e.preventDefault()},{passive:false});
let d=null,arrastro=false;
addEventListener('pointerdown',e=>{arrastro=false;if(e.pointerType!=='mouse'||e.button||/INPUT|TEXTAREA|SELECT|CANVAS/.test(e.target.tagName))return;const f=fila(e.target);d=f?{f,x:e.clientX,s:f.scrollLeft}:null});
addEventListener('pointermove',e=>{if(!d)return;if(!e.buttons){d=null;return}const m=e.clientX-d.x;if(Math.abs(m)>6)arrastro=true;if(arrastro)d.f.scrollLeft=d.s-m});
addEventListener('pointerup',()=>d=null);
addEventListener('click',e=>{if(arrastro){e.stopPropagation();e.preventDefault();arrastro=false}},true);
addEventListener('dragstart',e=>{if(d)e.preventDefault()});
const s=document.createElement('style');s.textContent='@media (hover:hover) and (pointer:fine){.shtabs{flex-wrap:wrap;overflow:visible}}';document.head.appendChild(s);
})();
