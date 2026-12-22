/* Comunidad > Rendimiento: ranking general de usuarios */
(function(){
const W={v:10,st:5,o:8,a:4,l:15,c:100};/* c = monedas por cada punto */
let list=null,busy=false,err=false;
const stats=u=>{const r=u.rend||{},own=(u.shop&&Array.isArray(u.shop.own))?u.shop.own.length:0,st=u.st||{};
 const x={v:+r.v||0,c:+r.c||0,o:own+(+r.o||0),a:+r.a||0,l:+r.l||0,st:Math.max(+st.n||0,+st.best||0)};
 x.t=x.v*W.v+x.st*W.st+x.o*W.o+x.a*W.a+x.l*W.l+Math.floor(x.c/W.c);return x};
const F=[['t','🏅 MVP','pts'],['v','🎤 Votos','batallas'],['c','🪙 Monedas','monedas'],['o','👕 Ropa','objetos']];
async function load(){if(busy)return;busy=true;err=false;
 try{list=(await B.listUsers()).map(u=>({u,x:stats(u)}))}catch(e){console.error(e);err=true}busy=false;R()}
function rows(){
 if(err)return '<div class="card mu">No se pudo cargar. <button class="btn s" onclick="rendRetry()">Reintentar</button></div>';
 if(!list){load();return '<div class="card mu">Cargando…</div>'}
 const k=S.rendF||'t',un=F.find(f=>f[0]===k)[2];
 const all=list.filter(r=>r.x[k]>0).sort((a,b)=>b.x[k]-a.x[k]);
 const row=(r,i)=>`<div class="rd-r${i<3?' p'+i:''}${S.me&&r.u.uid===S.me.uid?' me':''}"><b class="rd-n">${['🥇','🥈','🥉'][i]||i+1}</b><span class="rd-u">${esc(r.u.u||'?')}${i<3&&k==='t'?' <em>MVP</em>':''}</span><span class="rd-p"><b>${r.x[k].toLocaleString('es')}</b> ${un}</span></div>`;
 const mine=S.me?all.findIndex(r=>r.u.uid===S.me.uid):-1;
 return `<div class="card">${all.slice(0,50).map(row).join('')||'<div class="mu">Aún no hay datos.</div>'}${mine>=50?'<div class="mu" style="text-align:center">···</div>'+row(all[mine],mine):''}</div>`}
function view(){const k=S.rendF||'t';
 return `<h1 class="pg">Comunidad</h1>${comSeg('rend')}<div class="rd-f">${F.map(f=>`<button class="${k===f[0]?'on':''}" onclick="S.rendF='${f[0]}';R()">${f[1]}</button>`).join('')}</div>${isAdmin()?`<button class="btn s" style="margin:0 0 10px" onclick="rendAll()">🔄 Actualizar datos de todos</button>${adm?`<div class="mu" style="margin-bottom:10px">${esc(adm)}</div>`:''}`:''}${rows()}
 <div class="card rd-x"><b>¿Cómo se calcula el MVP?</b><p>Suma lo que haces en la página:</p>
 <p>🎤 Batalla votada: ${W.v}<br>🔥 Día de tu mejor racha: ${W.st}<br>🏆 Logro: ${W.l}<br>👕 Objeto o atuendo: ${W.o}<br>🎴 Carta distinta: ${W.a}<br>🪙 Cada ${W.c} monedas: 1</p>
 <p class="mu">Los datos de cada usuario se actualizan cuando entra a la página.</p></div>`}
/* Solo administrador: calcula y guarda los datos de todos (una lectura por cada voto guardado) */
let adm='';
window.rendAll=async function(){if(!isAdmin()||S.rendBusy)return;S.rendBusy=true;adm='Leyendo votos…';R();
 try{const fm=FB.fm,q=await fm.getDocs(fm.collection(FB.db,'votes')),by={};
  q.docs.forEach(d=>{const v={id:d.id,...d.data()};if(v.uid)(by[v.uid]=by[v.uid]||[]).push(v)});
  usersCacheClear();const us=await B.listUsersFull();let done=0,bad=0;
  for(let i=0;i<us.length;i+=20){await Promise.all(us.slice(i,i+20).map(async u=>{try{
    const vs=splitDups(by[u.uid]||[]).keep,sh=u.shop||{},st=u.st||{},best=Math.max(+st.n||0,+st.best||0);let t=0;
    S._blo=sh;S._abo=u.ab||{};try{coinPass(vs).forEach(x=>{t+=x.c})}catch(e){vs.forEach(v=>{t+=coinOf(v)})}finally{S._blo=null;S._abo=null}
    const rend={v:vs.length,c:Math.max(0,t+Math.max(0,+sh.bonus||0)-(+sh.spent||0)),o:OUTFITS.filter(o=>!o.set&&best>=o.need).length,a:Object.keys(sh.alb||{}).length,l:+((u.rend||{}).l)||0};
    await B.updateUser(u.uid,{rend});done++}catch(e){bad++;console.error('rend',u.uid,e)}}));
   adm='Guardando '+Math.min(i+20,us.length)+' de '+us.length+'…';R()}
  adm='Listo: '+done+' usuarios'+(bad?' · '+bad+' no se pudieron guardar':'');usersCacheClear();list=null}
 catch(e){console.error(e);adm='No se pudo calcular: '+(e.code||e.message)}
 S.rendBusy=false;R()};
window.rendRetry=()=>{err=false;list=null;R()};
window.comSeg=function(on){return `<div class="seg cm4" style="margin:0 0 14px;overflow-x:auto">${[['tablas','📊 Tablas'],['search','🔍 Buscar'],['rend','📈 Rendimiento']].map(([k,t])=>`<button class="${on===k?'on':''}" onclick="comTab('${k}')">${t}</button>`).join('')}</div>`};
const tab0=window.comTab;window.comTab=k=>{if(k==='rend')list=null;tab0(k)};
const v0=window.comunidadV;window.comunidadV=function(){return S.commTab==='rend'?view():v0()};
if(typeof VIEW==='object'&&VIEW.comunidad)VIEW.comunidad=window.comunidadV;
/* Cada usuario publica sus propios totales (como mucho cada 6 horas) */
async function publish(){try{if(!S.me||!S.myVotes||S.ach===null||document.hidden)return;
 const key='vf_rend_'+S.me.uid;let last=0;try{last=+localStorage.getItem(key)||0}catch(e){}if(Date.now()-last<216e5)return;
 const rend={v:S.myVotes.length,c:coinBal(),o:OUTFITS.filter(o=>!o.set&&fitOk(o)).length,a:Object.keys(albOwn()||{}).length,l:Object.keys(S.ach||{}).length};
 await B.updateUser(S.me.uid,{rend});try{localStorage.setItem(key,Date.now())}catch(e){}}catch(e){console.error('rend',e)}}
setTimeout(publish,15000);setInterval(publish,6e5);
const css=document.createElement('style');css.textContent=`
.rd-f{display:flex;gap:6px;overflow-x:auto;margin-bottom:10px}.rd-f button{flex:1;white-space:nowrap;padding:8px 10px;border-radius:12px;border:1px solid rgba(128,128,128,.35);background:none;color:inherit;font-weight:800;font-size:13px}
.rd-f button.on{background:#FACC15;border-color:#FACC15;color:#111}
.rd-r{display:flex;align-items:center;gap:10px;padding:9px 6px;border-bottom:1px solid rgba(128,128,128,.2)}.rd-r.p0{background:rgba(250,204,21,.18);border-radius:12px}.rd-r.p1,.rd-r.p2{background:rgba(148,163,184,.14);border-radius:12px}.rd-r.me{outline:2px solid #38BDF8;border-radius:12px}
.rd-n{width:28px;text-align:center}.rd-u{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:700}.rd-u em{font-style:normal;font-size:10px;font-weight:900;background:#FACC15;color:#111;border-radius:6px;padding:1px 5px}.rd-p{font-size:12px}
.rd-x{margin-top:12px;font-size:13px}.rd-x p{margin:8px 0 0;line-height:1.7}`;document.head.appendChild(css);
})();
