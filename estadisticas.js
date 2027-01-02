/* Panel de administrador: quién usa las opiniones, las cartas especiales y los grafitis */
(function(){
let D=null,cargando='',error='';
const h=s=>String(s??'').replace(/[&<>"']/g,x=>'&#'+x.charCodeAt(0)+';');
/* lee una colección entera por páginas */
async function todos(nombre){const f=FB.fm,out=[];let ult=null;
 for(;;){const q=[f.orderBy(f.documentId()),f.limit(2000)];if(ult)q.push(f.startAfter(ult));
  const s=await f.getDocs(f.query(f.collection(FB.db,nombre),...q));out.push(...s.docs);if(s.docs.length<2000)return out;ult=s.docs[s.docs.length-1]}}
/* Aproximado: dos votos con menos de 45 min entre sí son la misma visita; cada visita suma además 15 min */
function horasDe(votos,nombres,reales){const T={};votos.forEach(v=>{if(v.uid&&nombres[v.uid])(T[v.uid]=T[v.uid]||[]).push(+v.ts)});
 Object.keys(reales).forEach(u=>T[u]=T[u]||[]);
 return Object.entries(T).map(([u,l])=>[nombres[u],u in reales?reales[u]:minutosVotos(l)]).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1])}
const hm=m=>Math.floor(m/60)+' h '+Math.round(m%60)%60+' min';
const paso=t=>{cargando=t;R()};
window.estCargar=async()=>{if(!isAdmin()||cargando)return;error='';
 try{const f=FB.fm;paso('Leyendo usuarios…');
  const nombres={},cartas=[],grafitis=[],reales={};
  (await todos('users')).forEach(d=>{const x=d.data(),n=x.u||'Usuario',c=Object.keys((x.shop&&x.shop.esp)||{}).length;nombres[d.id]=n;const t=x.shop&&x.shop.hr;if(t&&t.b!=null)reales[d.id]=t.b+(t.m||0);if(c)cartas.push([n,c]);
   /* cada grafiti se guarda como [repetidos, vendidos] */
   const g=Object.values((x.shop&&x.shop.gf&&x.shop.gf.o)||{});if(g.length)grafitis.push([n,g.length,g.reduce((s,y)=>s+(y[0]||0),0)])});
  paso('Leyendo votos…');
  const votos=(await todos('votes')).map(d=>d.data());
  const ids=[...new Set(votos.filter(v=>!v.free&&v.a&&v.b).map(v=>encodeURIComponent(bkey(v))))];
  const ops={},horas=horasDe(votos,nombres,reales);
  for(let i=0;i<ids.length;i+=25){paso('Leyendo opiniones… '+i+'/'+ids.length);
   (await Promise.all(ids.slice(i,i+25).map(id=>f.getDocs(f.collection(FB.db,'opiniones',id,'c'))))).forEach(s=>s.docs.forEach(d=>{const o=ops[d.id]||(ops[d.id]=[nombres[d.id]||d.data().n||'Usuario',0]);o[1]++}))}
  const orden=(a,b)=>b[1]-a[1]||a[0].localeCompare(b[0],'es');
  D={ops:Object.values(ops).sort(orden),cartas:cartas.sort(orden),grafitis:grafitis.sort(orden),horas,hora:new Date().toLocaleTimeString('es')}}
 catch(e){console.error(e);error='No se pudo leer: '+(e.code||e.message)}
 cargando='';R()};
const lista=(titulo,filas,uno,varios)=>{const total=filas.reduce((s,x)=>s+x[1],0);
 return `<div class="card"><b>${titulo}</b><div class="mu">${total} en total · ${filas.length} usuarios</div>${filas.map(([n,c,rep],i)=>`<div style="display:flex;justify-content:space-between;gap:10px;padding:8px 0;border-top:1px solid #ffffff1a"><span style="min-width:0;overflow-wrap:anywhere">${i+1}. ${h(n)}</span><b style="white-space:nowrap">${c} ${c===1?uno:varios}${rep?` · ${rep} rep.`:''}</b></div>`).join('')||'<p class="mu">Nadie todavía.</p>'}</div>`};
window.ADM_ACT=()=>`<button class="btn" ${cargando?'disabled':''} onclick="estCargar()">${cargando||(D?'Actualizar':'Ver quién las usa')}</button>
 ${error?`<div class="card">${h(error)}</div>`:''}${D?`<div class="mu">Datos de las ${D.hora}</div><div class="card"><b>⏱️ Horas aproximadas</b><div class="mu">Calculadas según cuándo votó cada uno</div>${D.horas.map(([n,m],i)=>`<div style="display:flex;justify-content:space-between;gap:10px;padding:8px 0;border-top:1px solid #ffffff1a"><span style="min-width:0;overflow-wrap:anywhere">${i+1}. ${h(n)}</span><b style="white-space:nowrap">≈ ${hm(m)}</b></div>`).join('')}</div>${lista('💬 Opiniones escritas',D.ops,'opinión','opiniones')}${lista('✨ Cartas especiales',D.cartas,'carta','cartas')}${lista('🎨 Grafitis distintos',D.grafitis,'grafiti','grafitis')}`:''}`;
})();
