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
  return `<div class="card seasel"><b class="sl">Grupo</b><span class="selw"><select aria-label="Grupo" onchange="hiGrupo(this.value)">${gs.map(x=>`<option value="${x}" ${x===g?'selected':''}>${GRP20N[x]}</option>`).join('')}</select></span></div>`
   +tablaHTML(standings(id,votos.filter(v=>ks.has(bkey(v))),t,GRP20[g]),l,{title:titulo+' · '+GRP20N[g],noTags:true});
 }
 return tablaHTML(standings(id,votos,t),l,titulo?{title:titulo}:undefined);
}

function bloque(){
 const id=liga(),l=L.find(x=>x.i===id),y=anio(id),[color]=accentOf(l),ops=temporadas(id),r=votosDe(id,y);
 const chips=`<div class="od-chips">${LIGAS.map(i=>{const x=L.find(a=>a.i===i);return x?`<button class="${i===id?'on':''}" aria-pressed="${i===id}" onclick="hiLiga('${i}')">${esc(x.n.replace('FMS ',''))}</button>`:''}).join('')}</div>`;
 const sel=ops.length>1?`<div class="card seasel"><b class="sl">Temporada</b><span class="selw"><select aria-label="Temporada" onchange="hiAnio('${id}',this.value)">${ops.map(([v,t])=>`<option value="${v}" ${v===y?'selected':''}>${esc(t)}</option>`).join('')}</select></span></div>`:'';
 let cuenta='',cuerpo;
 if(r.cargando)cuerpo='<div class="card mu">Cargando tabla…</div>';
 else if(r.error)cuerpo=`<div class="card mu">No se pudo cargar esta tabla. <button class="btn s" onclick="hiReintentar('${id}|${y}')">Reintentar</button></div>`;
 else{cuenta=commCount(r);
  cuerpo=id==='wc'?wcComH(r,l):r.length?tablas(id,y,r,l):'<div class="card mu">Todavía no hay votaciones en esta temporada.</div>'}
 return chips+sel+`<div class="clg" style="--lc:${color}"><div class="clh"><b>${esc(l.n)}</b><span>${cuenta}</span></div>${cuerpo}</div>`;
}

const anterior=VIEW.comunidad;
VIEW.comunidad=window.comunidadV=function(){
 const html=anterior.apply(this,arguments);
 if((S.commTab||'tablas')!=='tablas'||!S.comm5)return html;
 const cortes=['<div class="od-chips','<div class="clg'].map(x=>html.indexOf(x)).filter(i=>i>=0);
 return cortes.length?html.slice(0,Math.min(...cortes))+bloque():html;
};
})();
