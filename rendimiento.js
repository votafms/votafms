/* Comunidad > Rendimiento: ranking general de usuarios */
(function(){
const W={v:10,st:5,o:8,a:4,l:15,c:20,z:3,es:10};/* c = monedas por cada punto */
/* racha actual: si ya pasó más de un día sin entrar, está perdida */
const racha=st=>st&&st.last&&dgap(st.last,dkey())<=1?+st.n||0:0;
let list=null,busy=false,err=false;
const stats=u=>{const r=u.rend||{},own=(u.shop&&Array.isArray(u.shop.own))?u.shop.own.length:0,st=u.st||{};
 const sh=u.shop||{},x={v:+r.v||0,c:r.e==null?+r.c||0:Math.max(0,+r.e+Math.max(0,+sh.bonus||0)-(+sh.spent||0)),o:own+(+r.o||0),a:+r.a||0,l:+r.l||0,st:racha(st),z:+r.z||0,es:+r.es||0};
 x.t=x.v*W.v+x.st*W.st+x.o*W.o+x.a*W.a+x.l*W.l+x.z*W.z+x.es*W.es+Math.floor(x.c/W.c);return x};
const F=[['t','🏅 MVP','pts'],['v','🎤 Votos','batallas'],['c','🪙 Monedas','monedas'],['o','👕 Ropa','objetos']];
async function load(){if(busy)return;busy=true;err=false;
 try{list=(await B.listUsers()).map(u=>({u,x:stats(u)}))}catch(e){console.error(e);err=true}busy=false;R()}
const norm=t=>String(t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
window.rendFind=v=>{S.rendQ=v;const el=document.getElementById('rdl');if(el)el.innerHTML=rows()};
function rows(){
 if(err)return '<div class="card mu">No se pudo cargar. <button class="btn s" onclick="rendRetry()">Reintentar</button></div>';
 if(!list){load();return '<div class="card mu">Cargando…</div>'}
 const k='t',un='pts',lim=S.rendN||50;
 const all=list.filter(r=>r.x[k]>0).sort((a,b)=>b.x[k]-a.x[k]);
 if(!all.length)return '<div class="card mu">Aún no hay datos.</div>';
 const max=all[0].x[k],me=r=>S.me&&r.u.uid===S.me.uid,num=r=>r.x[k].toLocaleString('es');
 const av=r=>avU(r.u);
 const go=r=>`role="button" onclick="openU('${r.u.uid}')"`;
 const pod=[1,0,2].map(p=>{const r=all[p];return r?`<div class="rd-pd p${p}${me(r)?' me':''}" ${go(r)}>${p===0?'<span class="rd-cr">👑</span>':''}${av(r)}<span class="rd-nm">${esc(r.u.u||'?')}</span><b>${num(r)}</b><small>${un}</small><div class="rd-st">${p+1}</div></div>`:'<div></div>'}).join('');
 const row=(r,i)=>`<div class="rd-r${me(r)?' me':''}" ${go(r)}><b class="rd-n">${i+1}</b>${av(r)}<div class="rd-u"><span class="rd-nm">${esc(r.u.u||'?')}</span><div class="rd-bar"><i style="width:${Math.max(3,r.x[k]/max*100)}%"></i></div></div><span class="rd-p"><b>${num(r)}</b><small>${un}</small></span></div>`;
 const q=norm(S.rendQ);
 if(q){const hit=all.map((r,i)=>[r,i]).filter(([r])=>norm(r.u.u).includes(q)).slice(0,30);return hit.map(([r,i])=>row(r,i)).join('')||'<div class="card mu">Sin resultados en el ranking.</div>'}
 const mine=all.findIndex(me);
 return `<div class="rd-pod">${pod}</div>${all.slice(3,lim).map((r,i)=>row(r,i+3)).join('')}${all.length>lim?'<button class="btn s" style="display:block;margin:4px auto 10px" onclick="S.rendN=(S.rendN||50)+50;R()">Ver 50 más</button>':''}${mine>=lim?'<div class="mu" style="text-align:center">···</div>'+row(all[mine],mine):''}`}
function view(){
 return `<h1 class="pg">Comunidad</h1>${comSeg('rend')}${isAdmin()?`<button class="btn s" style="margin:0 0 10px" onclick="rendAll()">🔄 Actualizar datos de todos</button>${adm?`<div class="mu" style="margin-bottom:10px">${esc(adm)}</div>`:''}`:''}${isAdmin()&&list?`<div class="mu" style="margin-bottom:10px">Con votos cargados: ${list.filter(r=>r.u.rend).length} de ${list.length}</div>`:''}<input placeholder="Buscar usuario" value="${esc(S.rendQ||'')}" oninput="rendFind(this.value)" style="margin-bottom:10px"><div id="rdl">${rows()}</div>
 <div class="rd-x"><b>¿Cómo se calcula el MVP?</b><div class="rd-g">${[['🎤','Batalla votada',W.v],['🏆','Logro',W.l],['👕','Objeto o atuendo',W.o],['🔥','Día de racha actual',W.st],['🎴','Carta distinta',W.a],['🗿','Cabezón',W.z],['🌟','Carta especial',W.es],['🪙',W.c+' monedas',1]].map(g=>`<div><span>${g[0]}</span><b>+${g[2]}</b><small>${g[1]}</small></div>`).join('')}</div></div>`}
/* Solo administrador: calcula y guarda los datos de todos (una lectura por cada voto guardado) */
let adm='';
window.rendAll=async function(){if(!isAdmin()||S.rendBusy)return;S.rendBusy=true;adm='Leyendo votos…';R();
 try{const fm=FB.fm,q=await fm.getDocs(fm.collection(FB.db,'votes')),by={};
  q.docs.forEach(d=>{const v={id:d.id,...d.data()};if(v.uid)(by[v.uid]=by[v.uid]||[]).push(v)});
  usersCacheClear();const us=await B.listUsersFull();let done=0,bad=0;
  for(let i=0;i<us.length;i+=20){await Promise.all(us.slice(i,i+20).map(async u=>{try{
    const vs=splitDups(by[u.uid]||[]).keep,sh=u.shop||{},st=u.st||{},best=Math.max(+st.n||0,+st.best||0);let t=0;
    S._blo=sh;S._abo=u.ab||{};try{coinPass(vs).forEach(x=>{t+=x.c})}catch(e){vs.forEach(v=>{t+=coinOf(v)})}finally{S._blo=null;S._abo=null}
    const rend={v:vs.length,e:t,c:Math.max(0,t+Math.max(0,+sh.bonus||0)-(+sh.spent||0)),o:OUTFITS.filter(o=>!o.set&&best>=o.need).length,a:Object.keys(sh.alb||{}).length,l:+((u.rend||{}).l)||0,z:Math.max(window.cbzCuenta?cbzCuenta(vs,[]):0,+((u.rend||{}).z)||0),es:Object.values(sh.esp||{}).filter(Boolean).length};
    await B.updateUser(u.uid,{rend});done++}catch(e){bad++;console.error('rend',u.uid,e)}}));
   adm='Guardando '+Math.min(i+20,us.length)+' de '+us.length+'…';R()}
  adm='Listo: '+done+' usuarios'+(bad?' · '+bad+' no se pudieron guardar':'');usersCacheClear();list=null}
 catch(e){console.error(e);adm='No se pudo calcular: '+(e.code||e.message)}
 S.rendBusy=false;R()};
window.rendRetry=()=>{err=false;list=null;R()};
window.comSeg=function(on){return `<div class="seg cm4" style="margin:0 0 14px;overflow-x:auto">${[['tablas','📊 Tablas'],['search','🔍 Buscar'],['rend','📈 Rendimiento']].map(([k,t])=>`<button class="${on===k?'on':''}" onclick="comTab('${k}')">${t}</button>`).join('')}</div>`};
const tab0=window.comTab;window.comTab=k=>{if(k==='rend'){list=null;S.rendN=50;S.rendQ=''}tab0(k)};
const v0=window.comunidadV;window.comunidadV=function(){return S.commTab==='rend'?view():v0()};
if(typeof VIEW==='object'&&VIEW.comunidad)VIEW.comunidad=window.comunidadV;
/* Cada usuario publica sus propios totales (como mucho cada 6 horas) */
let pub0=false;async function publish(){if(pub0)return;pub0=true;try{if(!S.me||!S.myVotes||S.ach===null||document.hidden)return;
 const key='vf_rend2_'+S.me.uid;let p=[0,''];try{p=String(localStorage.getItem(key)||'0|').split('|')}catch(e){}
 const rend={v:S.myVotes.length,e:coinsEarned()-Math.max(0,+shopS().bonus||0),c:coinBal(),o:OUTFITS.filter(o=>!o.set&&fitOk(o)).length,a:Object.keys(albOwn()||{}).length,l:Object.keys(S.ach||{}).length,z:window.cbzCuenta?cbzCuenta(S.myVotes):0,es:Object.values(shopS().esp||{}).filter(Boolean).length};
 /* cada 6 horas, o a los 10 minutos si algo cambió */
 const sig=JSON.stringify(rend),age=Date.now()-(+p[0]||0);if(age<6e5||(age<216e5&&sig===p[1]))return;
 await B.updateUser(S.me.uid,{rend});try{localStorage.setItem(key,Date.now()+'|'+sig)}catch(e){}}catch(e){console.error('rend',e)}finally{pub0=false}}
/* reintenta hasta que carguen tus datos; luego solo publica cada 6 horas */
setTimeout(publish,8000);setInterval(publish,2e4);
const css=document.createElement('style');css.textContent=`
.rd-f{display:grid;grid-template-columns:repeat(4,1fr);gap:7px;margin-bottom:14px}
.rd-f button{display:flex;flex-direction:column;align-items:center;gap:2px;padding:9px 2px;border-radius:16px;border:1px solid rgba(128,128,128,.28);background:rgba(128,128,128,.1);color:inherit;font-weight:800;font-size:12px}.rd-f span{font-size:21px}
.rd-f button.on{background:linear-gradient(160deg,#FDE68A,#F59E0B);border-color:transparent;color:#1F1300;box-shadow:0 5px 16px rgba(245,158,11,.4)}
.rd-pod{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;align-items:end;padding:20px 10px 0;margin-bottom:14px;border-radius:24px;background:radial-gradient(circle at 50% 0,#4C1D95,#111827 75%);color:#fff;overflow:hidden}
.rd-pd{display:flex;flex-direction:column;align-items:center;gap:3px;min-width:0;--m:#CBD5E1}.rd-pd.p0{--m:#FACC15}.rd-pd.p2{--m:#F59E6B}
.rd-r,.rd-pd{cursor:pointer}.rd-r .av{flex:none;width:40px;height:40px}
.rd-pd .av{width:54px;height:54px;box-shadow:0 0 16px var(--m)}.rd-pd.p0 .av{width:68px;height:68px}
.rd-cr{font-size:24px;margin-bottom:-8px;z-index:1}.rd-nm{display:block;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:800;font-size:13px}
.rd-pd b{font-size:18px;color:var(--m)}.rd-pd small{font-size:10px;opacity:.7}.rd-pd.me .rd-nm{color:#38BDF8}
.rd-st{width:100%;margin-top:6px;height:38px;border-radius:12px 12px 0 0;display:grid;place-items:center;font-size:22px;font-weight:900;color:#1F2937;background:linear-gradient(var(--m),rgba(255,255,255,.25))}.rd-pd.p0 .rd-st{height:64px}.rd-pd.p2 .rd-st{height:26px}
.rd-r{display:flex;align-items:center;gap:10px;padding:10px 12px;margin-bottom:7px;border-radius:18px;background:rgba(128,128,128,.12);border:1px solid rgba(128,128,128,.2)}.rd-r.me{border:2px solid #38BDF8;background:rgba(56,189,248,.14)}
.rd-n{width:24px;text-align:center;opacity:.65}.rd-u{flex:1;min-width:0}.rd-bar{height:5px;border-radius:5px;background:rgba(128,128,128,.25);margin-top:6px;overflow:hidden}.rd-bar i{display:block;height:100%;background:linear-gradient(90deg,#A855F7,#F59E0B)}
.rd-p{text-align:right;min-width:52px}.rd-p b{display:block;font-size:15px}.rd-p small{display:block;font-size:10px;opacity:.65}
.rd-x{margin-top:18px}.rd-g{display:grid;grid-template-columns:repeat(4,1fr);gap:7px;margin-top:9px}.rd-g div{display:flex;flex-direction:column;align-items:center;text-align:center;padding:10px 4px;border-radius:16px;background:rgba(128,128,128,.12)}.rd-g span{font-size:20px}.rd-g small{font-size:10.5px;opacity:.7}`;document.head.appendChild(css);
})();
