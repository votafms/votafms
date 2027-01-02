/* Comunidad: tablas de todas las temporadas, con el promedio de los usuarios */
(()=>{
const LIGAS=['es','ar','mx','cl','co','ca','pe','ws','in','rl','wc'];
const cache={},TTL=6e5;
/* temporadas con tabla de cada liga: [año, texto] */
function temporadas(id){
 if(id==='rl'||id==='wc')return [['2026','Temporada 2026']];
 return (SEASON_OPTS[id]||[]).filter(([y])=>!((id==='ca'||id==='pe')&&y==='2025')&&!(id==='ws'&&y==='2026')&&!(id==='in'&&y!=='2020'));
}
const liga=()=>S.hiLg||'es';
const anio=id=>{const o=temporadas(id),s=(S.hiY||{})[id];return o.some(x=>x[0]===s)?s:(o[0]||['2026'])[0]};
window.hiLiga=id=>{S.hiLg=id;R()};
window.hiAnio=(id,y)=>{S.hiY=S.hiY||{};S.hiY[id]=y;R()};
window.hiGrupo=g=>{S.hiG=g;R()};
window.hiReintentar=k=>{delete cache[k];R()};

/* las temporadas antiguas se descargan solo cuando alguien las abre */
function votosDe(id,y){
 if(y==='2026')return (S.comm5[id]||[]).filter(v=>!v.free&&(v.temp||'2026')==='2026');
 const k=id+'|'+y,c=cache[k];
 if(c&&(c.cargando||c.error||Date.now()-c.t<TTL))return c.votos||c;
 const n=cache[k]={cargando:true};
 (async()=>{try{const fm=FB.fm,s=await fm.getDocs(fm.query(fm.collection(FB.db,'votes'),fm.where('l','==',id),fm.where('temp','==',y),fm.limit(10000)));
   n.votos=s.docs.map(d=>vFix(d.data())).filter(v=>!v.free);n.t=Date.now();n.cargando=false}
  catch(e){console.error(e);n.cargando=false;n.error=true}
  if(S.v==='comunidad')R()})();
 return n;
}

function tablas(id,y,votos,l){
 const t=y==='2026'?undefined:y,titulo=y==='2026'?'':'Temporada '+y;
 if(GRP23[id]&&y==='2023')return ['A','B'].map(g=>tablaHTML(standings(id,votos,t,GRP23[id][g]),l,{title:titulo+' · Grupo '+g,noTags:true})).join('');
 if(id==='in'&&y==='2020'){
  const gs=Object.keys(GRP20),g=gs.includes(S.hiG)?S.hiG:gs[0];
  const ks=new Set(grp20b(GRP20[g]).map(b=>bkey({l:'in',temp:'2020',a:b[0],b:b[1],lx:g==='R'?'res':''})));
  return `<div class="card seasel"><span class="selw"><select aria-label="Grupo" onchange="hiGrupo(this.value)">${gs.map(x=>`<option value="${x}" ${x===g?'selected':''}>${GRP20N[x]}</option>`).join('')}</select></span></div>`
   +tablaHTML(standings(id,votos.filter(v=>ks.has(bkey(v))),t,GRP20[g]),l,{title:titulo+' · '+GRP20N[g],noTags:true});
 }
 return tablaHTML(standings(id,votos,t),l,titulo?{title:titulo}:undefined);
}

function bloque(){
 const id=liga(),l=L.find(x=>x.i===id),y=anio(id),[color]=accentOf(l),ops=temporadas(id),r=votosDe(id,y);
 const chips=`<div class="od-chips">${LIGAS.map(i=>{const x=L.find(a=>a.i===i);return x?`<button class="${i===id?'on':''}" aria-pressed="${i===id}" onclick="hiLiga('${i}')">${esc(x.n.replace('FMS ',''))}</button>`:''}).join('')}</div>`;
 const sel=ops.length>1?`<div class="card seasel"><span class="selw"><select aria-label="Temporada" onchange="hiAnio('${id}',this.value)">${ops.map(([v,t])=>`<option value="${v}" ${v===y?'selected':''}>${esc(t)}</option>`).join('')}</select></span></div>`:'';
 let cuenta='',cuerpo;
 if(r.cargando)cuerpo='<div class="card mu">Cargando tabla…</div>';
 else if(r.error)cuerpo=`<div class="card mu">No se pudo cargar esta tabla. <button class="btn s" onclick="hiReintentar('${id}|${y}')">Reintentar</button></div>`;
 else{cuenta=commCount(r);
  cuerpo=id==='wc'?wcComH(r,l):r.length?tablas(id,y,r,l):'<div class="card mu">Todavía no hay votaciones en esta temporada.</div>'}
 return chips+sel+`<div class="clg" id="hitabla" style="--lc:${color};--hc:${color}"><div class="clh"><b>${esc(l.n)}</b><span>${cuenta}</span></div>${cuerpo}</div>`;
}

/* cada tabla de comunidad usa el color de su liga, no la piel de tabla del baúl.
   El id repetido hace que estas reglas ganen a las del baúl, que también usan !important */
const T='#hitabla#hitabla ',css=document.createElement('style');
css.textContent=`
${T}.card:has(.stbl){background:linear-gradient(160deg,color-mix(in srgb,var(--hc) 30%,#0e0f16),#0e0f16 70%)!important;border:2px solid var(--hc)!important;box-shadow:0 0 22px color-mix(in srgb,var(--hc) 55%,transparent)!important}
${T}.stbl{outline:0!important;box-shadow:none!important;background:none!important}
${T}.sth{background:color-mix(in srgb,var(--hc) 60%,#0e0f16)!important;color:#fff!important;border-bottom:2px solid var(--hc)!important}
${T}.std{background:color-mix(in srgb,var(--hc) 17%,#11121a)!important;color:#fff!important;border-bottom:1px solid color-mix(in srgb,var(--hc) 55%,transparent)!important;box-shadow:none!important;text-shadow:none!important}
${T}.std.tp3:not(.n){color:color-mix(in srgb,var(--hc) 45%,#fff)!important}`;
/* y las tablas personales igual, salvo que haya puesta una piel de la tienda */
const P='html:not(.tbl_hielo):not(.tbl_neon):not(.tbl_oro) body .card[style*="--ac:"] ';
css.textContent+=`
${P}.stbl{outline:2px solid var(--ac)!important;outline-offset:2px;border-radius:10px;box-shadow:0 0 22px color-mix(in srgb,var(--ac) 55%,transparent)!important}
${P}.sth{background:color-mix(in srgb,var(--ac) 60%,#0e0f16)!important;color:#fff!important;border-bottom:2px solid var(--ac)!important}
${P}.std{background:color-mix(in srgb,var(--ac) 17%,#11121a)!important;color:#fff!important;border-bottom:1px solid color-mix(in srgb,var(--ac) 55%,transparent)!important;text-shadow:none!important}
${P}.std.tp3:not(.n){color:color-mix(in srgb,var(--ac) 45%,#fff)!important}`;
document.head.appendChild(css);
/* El guía presenta las tablas una sola vez a cada cuenta, después del aviso de las horas */
let visto=false;
const paso=setInterval(()=>{
 const sh=S.me&&S.me.shop;
 if(visto||!sh||sh.hiv||!(sh.hr&&sh.hr.v)||window.hrGuia||!window.guHabla||S.v==='vote'||document.querySelector('.gu,.gfov,.ci-ov,.enc,#tutbox,#waov,#premov,#lgov,#ny27'))return;
 visto=true;clearInterval(paso);window.hrGuia=true;const uid=S.me.uid;
 const fin=()=>{window.hrGuia=false;if(!S.me||S.me.uid!==uid)return;S.me.shop.hiv=1;FB.fm.updateDoc(FB.fm.doc(FB.db,'users',uid),'shop.hiv',1).catch(e=>console.error(e))};
 guHabla('¡Hay novedades! En Comunidad ya están las tablas de todas las temporadas, con el promedio de todos los usuarios. ¿Te las enseño?','Llévame','Saltar tutorial',si=>{
  if(!si)return fin();
  S.commTab='tablas';S.hiLg='es';go('comunidad');
  setTimeout(()=>{const c=document.querySelector('.od-chips');if(c)c.scrollIntoView({block:'start'});
   guHabla('Toca una liga y elige la temporada en el desplegable. Verás la tabla promedio, cuántos votos tiene y cuántos usuarios han votado.','Entendido','Saltar tutorial',fin)},900);
 });
},1500);
const anterior=VIEW.comunidad;
VIEW.comunidad=window.comunidadV=function(){
 const html=anterior.apply(this,arguments);
 if((S.commTab||'tablas')!=='tablas'||!S.comm5)return html;
 const cortes=['<div class="od-chips','<div class="clg'].map(x=>html.indexOf(x)).filter(i=>i>=0);
 return cortes.length?html.slice(0,Math.min(...cortes))+bloque():html;
};
})();
