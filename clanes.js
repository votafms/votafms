/* ===== CLANES: crear/unirse, rangos, nivel por votos, guerra 7 vs 7 y tutorial ===== */
(function(){
const F=()=>FB.fm,DB=()=>FB.db,me=()=>S.me&&S.me.uid,nm=()=>(S.me&&S.me.u)||'Usuario',e=s=>esc(String(s==null?'':s));
const CL=window.CL={my:undefined,list:null,war:null,tab:'info',ft:'exp',f:{n:'',d:'',t:'',lg:0,c:0,pub:1},msg:'',busy:0,wl:null,q:'',lim:30};
let TH=[0,300,1000,2500,5000,9000,15000],MAXM=20,CAP=30,BONUS=300,PTS=5;
/* --- ajustes editables desde Admin > Clan (se guardan en config/clanes) --- */
const CCD={on:1,pts:5,cap:30,need:360,maxm:20,bonus:300,chat:1,chatLen:200,th:[0,300,1000,2500,5000,9000,15000]};
CL.cfg={...CCD};CL.chat={id:'',msgs:[],txt:'',ok:0,err:0,busy:0,last:0,un:null};
function cfgApply(c){c={...CCD,...(c||{})};const n=(v,d,lo,hi)=>{v=Math.floor(+v);return isFinite(v)?Math.min(hi,Math.max(lo,v)):d};
 const th=Array.isArray(c.th)&&c.th.length===7&&+c.th[0]===0&&c.th.every((x,i)=>Number.isFinite(+x)&&(!i||+x>+c.th[i-1]))?c.th.map(Number):CCD.th.slice();
 CL.cfg={on:(c.on===0||c.on==='0')?0:1,pts:n(c.pts,5,0,1000),cap:n(c.cap,30,1,1000),need:n(c.need,360,0,3600),maxm:n(c.maxm,20,2,100),bonus:n(c.bonus,300,0,100000),chat:(c.chat===0||c.chat==='0')?0:1,chatLen:n(c.chatLen,200,20,1000),th};
 PTS=CL.cfg.pts;CAP=CL.cfg.cap;NEED=CL.cfg.need;MAXM=CL.cfg.maxm;BONUS=CL.cfg.bonus;TH=CL.cfg.th;try{chatSync()}catch(x){}}
async function cfgSync(){try{const d=await FB.fm.getDoc(FB.fm.doc(FB.db,'config','clanes'));let c=null;try{c=d.exists()?JSON.parse(d.data().cfg||'{}'):null}catch(x){}cfgApply(c);if(S.v==='clanes'||(S.v==='admin'&&S.admTab==='clan'&&!CL.admDirty))R2()}catch(x){}}
const nmn=()=>Math.round(NEED/6)/10,nmt=()=>{const m=nmn();return m+(m===1?' minuto':' minutos')};
const RK={l:'Líder',c:'Colíder',v:'Veterano',m:'Miembro'},RO={l:0,c:1,v:2,m:3},PM={acc:'lcv',kick:'lc',pro:'lc',desc:'lc',edit:'l',war:'lc',del:'l'};
const COLS=['#EF4444','#F97316','#FACC15','#22C55E','#06B6D4','#3B82F6','#A855F7','#EC4899'];
const LG=[['Escudo','<path d="M32 6 52 14v16c0 14-9 24-20 28C21 54 12 44 12 30V14z"/>'],['Rayo','<path d="M36 4 14 36h14l-4 24 26-34H36z"/>'],['Corona','<path d="M8 44 12 18l14 14 6-18 6 18 14-14 4 26zM10 50h44v6H10z"/>'],['Micrófono','<rect x="24" y="6" width="16" height="30" rx="8"/><path d="M16 30a16 16 0 0 0 32 0" fill="none" stroke="currentColor" stroke-width="4"/><path d="M32 46v10M22 56h20" stroke="currentColor" stroke-width="4"/>'],['Fuego','<path d="M32 4c4 12 18 18 18 34a18 18 0 0 1-36 0c0-8 4-12 8-16 0 6 4 8 6 8-2-10 0-18 4-26z"/>'],['Estrella','<path d="M32 5 39 24h20L43 36l6 20-17-12-17 12 6-20L5 24h20z"/>'],['Calavera','<path d="M32 6C18 6 10 16 10 28c0 8 4 12 8 15v9h8v-6h4v6h8v-6h4v6h8v-9c4-3 8-7 8-15C54 16 46 6 32 6z"/><circle cx="23" cy="29" r="5" fill="#000" opacity=".55"/><circle cx="41" cy="29" r="5" fill="#000" opacity=".55"/>'],['Garra','<path d="M12 8c8 14 14 30 12 50M28 6c6 14 8 30 6 52M44 10c4 14 4 28 2 46" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"/>'],['Diamante','<path d="M20 8h24l14 16-26 34L6 24z"/>'],['Sol','<circle cx="32" cy="32" r="12"/><path d="M32 4v10M32 50v10M4 32h10M50 32h10M12 12l7 7M45 45l7 7M52 12l-7 7M19 45l-7 7" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>']];
const logo=(i,c,z)=>`<svg viewBox="0 0 64 64" width="${z||40}" height="${z||40}" style="color:${COLS[c]||COLS[0]};fill:currentColor;filter:drop-shadow(0 2px 4px #0008)">${(LG[i]||LG[0])[1]}</svg>`;
const lvl=p=>{let l=1;TH.forEach((t,i)=>{if(p>=t)l=i+1});return l};
const myC=()=>CL.my&&CL.my.m&&CL.my.m[me()],role=()=>{const m=myC();return m?m.r:''},can=k=>PM[k].includes(role());
const R2=()=>{try{R()}catch(x){}},say=t=>{CL.msg=t;R2()};
const BR=-4*36e5,fri=()=>{const d=new Date(Date.now()+BR),w=d.getUTCDay(),b=Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate())-BR;let k=(w+2)%7;const cur=b-k*864e5;if(w===5||w===6||w===0||w===1){return Date.now()<=cur+4*864e5-1?cur:cur+7*864e5}return b+((5-w+7)%7)*864e5};
const nextWar=()=>{const n=Date.now(),d=new Date(n+BR),w=d.getUTCDay();const cur=(w===5||w===6||w===0||w===1);const s=fri();return cur&&n>=s?s+7*864e5:s};
const dt=ms=>{const m=Math.max(0,ms)/6e4;return Math.floor(m/1440)+' d '+Math.floor(m%1440/60)+' h '+Math.floor(m%60)+' min'};
async function load(){const m=me();if(!m||typeof FB==='undefined'||!FB||!FB.db)return;CL.uid=m;cfgSync();try{const f=F(),c=f.collection(DB(),'clanes');
 const q=await f.getDocs(f.query(c,f.where('ids','array-contains',m)));{const ds=q.docs.map(d=>({id:d.id,...d.data()}));if(ds.length>1){const pp=x=>(x.m&&x.m[m]&&x.m[m].p)||0;ds.sort((a,b)=>(b.own===m)-(a.own===m)||pp(b)-pp(a));CL.dups=ds}else CL.dups=null;CL.my=ds.length?ds[0]:null}CL.ok=1;CL.err=0;
 const l=await f.getDocs(f.query(c,f.orderBy('pts','desc'),f.limit(CL.lim)));CL.list=l.docs.map(d=>({id:d.id,...d.data()}));CL.war=null;
 if(CL.my){const w=await f.getDocs(f.query(f.collection(DB(),'guerras'),f.where('cl','array-contains',CL.my.id)));const a=w.docs.map(d=>({id:d.id,...d.data()})).filter(x=>x.st!=='x').sort((a,b)=>b.ts-a.ts);CL.war=a[0]||null;if(CL.war&&CL.war.st==='p'&&Date.now()>=CL.war.fs){await f.deleteDoc(f.doc(DB(),'guerras',CL.war.id));CL.war=null}CL.wo=null;if(CL.war){const oid=CL.war.a===CL.my.id?CL.war.b:CL.war.a,oc=clanOf(oid);if(oc)CL.wo=oc;else try{const od=await f.getDoc(ref(oid));if(od.exists())CL.wo={id:od.id,...od.data()}}catch(x){}}}
 }catch(x){CL.my=CL.my||null;CL.err=1;console.error('clanes',x)}try{chatSync()}catch(x){}if(S.v==='clanes')R2()}
const ref=id=>F().doc(DB(),'clanes',id),wref=id=>F().doc(DB(),'guerras',id);
async function run(fn,ok){if(CL.busy)return;CL.busy=1;CL.msg='Guardando…';R2();try{await fn();CL.msg=ok||'Listo.'}catch(x){CL.msg=/permission/i.test(x.code||x.message)?'Falta publicar las reglas de Firebase para clanes.':(x.message||'No se pudo.')}CL.busy=0;await load()}
/* ===== Un solo clan por persona: comprobación en el servidor, limpieza de solicitudes y arreglo de duplicados ===== */
async function inClan(u){const f=F(),q=await f.getDocs(f.query(f.collection(DB(),'clanes'),f.where('ids','array-contains',u)));return q.docs.map(d=>({id:d.id,...d.data()}))}
async function dropReqs(u,except){try{const f=F(),q=await f.getDocs(f.query(f.collection(DB(),'clanes'),f.where('req.'+u+'.ts','>',0)));await Promise.all(q.docs.filter(d=>d.id!==except).map(d=>f.updateDoc(d.ref,{['req.'+u]:f.deleteField()})))}catch(x){console.error('dropReqs',x)}}
async function leaveOne(d){const f=F(),m=me(),o=(d.ids||[]).filter(x=>x!==m);if(!o.length){await f.deleteDoc(ref(d.id));return}const mm=d.m||{},up={ids:f.arrayRemove(m),['m.'+m]:f.deleteField()};
 if(d.own===m||(mm[m]&&mm[m].r==='l')){const b=o.slice().sort((x,y)=>((RO[(mm[x]||{}).r]??9)-(RO[(mm[y]||{}).r]??9))||(((mm[y]||{}).p||0)-((mm[x]||{}).p||0)))[0];up.own=b;up['m.'+b+'.r']='l'}await f.updateDoc(ref(d.id),up)}
window.clTab=t=>{CL.tab=t;CL.msg='';R2()};window.clFt=t=>{CL.ft=t;CL.msg='';R2()};
window.clF=(k,v)=>{CL.f[k]=v};window.clFr=(k,v)=>{CL.f[k]=v;R2()};
window.clCreate=()=>{const f=CL.f,n=f.n.trim().slice(0,20),t=f.t.trim().toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,4);if(n.length<3||t.length<2){say('Pon un nombre (mín. 3 letras) y una sigla de 2 a 4 letras.');return}if(CL.my){say('Ya estás en un clan.');return}
 run(async()=>{if((await inClan(me())).length)throw new Error('Ya estás en un clan.');const r=F().doc(F().collection(DB(),'clanes'));await F().setDoc(r,{n,d:f.d.trim().slice(0,200),t,lg:f.lg,c:f.c,pub:f.pub?1:0,own:me(),ids:[me()],m:{[me()]:{u:nm(),r:'l',p:0}},req:{},pts:0,ts:Date.now()});await dropReqs(me(),r.id);CL.tab='info'},'¡Clan creado!')};
window.clJoin=id=>{const c=(CL.list||[]).find(x=>x.id===id);if(!c||CL.my)return;if(c.ids.length>=MAXM){say('Ese clan está lleno ('+MAXM+'/'+MAXM+').');return}
 run(async()=>{if((await inClan(me())).length)throw new Error('Ya estás en un clan.');if(c.pub){await F().updateDoc(ref(id),{ids:F().arrayUnion(me()),['m.'+me()]:{u:nm(),r:'m',p:0}});await dropReqs(me(),id)}else{await F().updateDoc(ref(id),{['req.'+me()]:{u:nm(),ts:Date.now()}})}},c.pub?'¡Te uniste al clan!':'Solicitud enviada. Espera la aprobación.')};
window.clAcc=(u,ok)=>{const c=CL.my;if(!c||!can('acc'))return;const r=c.req&&c.req[u];if(!r)return;run(async()=>{const up={['req.'+u]:F().deleteField()};if(ok){const o=await inClan(u);if(o.length){await F().updateDoc(ref(c.id),up);throw new Error(o.some(x=>x.id===c.id)?'Esa persona ya es miembro de este clan.':'«'+r.u+'» ya se unió a otro clan, así que se quitó su solicitud.')}if(c.ids.length>=MAXM)throw new Error('El clan está lleno.');up.ids=F().arrayUnion(u);up['m.'+u]={u:r.u,r:'m',p:0}}await F().updateDoc(ref(c.id),up);if(ok)await dropReqs(u,c.id)},ok?'Miembro aceptado.':'Solicitud rechazada.')};
const sub=(u)=>{const a=role(),t=CL.my.m[u].r;return u!==me()&&RO[a]<RO[t]&&(a==='l'||RO[t]>=2)};
window.clKick=u=>{if(!CL.my||!sub(u)||!can('kick')||!confirm('¿Expulsar a este miembro?'))return;run(()=>F().updateDoc(ref(CL.my.id),{ids:F().arrayRemove(u),['m.'+u]:F().deleteField()}),'Miembro expulsado.')};
window.clRole=(u,up)=>{if(!CL.my||!sub(u)||!can('pro'))return;const t=CL.my.m[u].r,a=role();let n=t;if(up){if(t==='m')n='v';else if(t==='v'&&a==='l')n='c'}else{if(t==='c'&&a==='l')n='v';else if(t==='v')n='m'}if(n===t)return;run(()=>F().updateDoc(ref(CL.my.id),{['m.'+u+'.r']:n}),'Rango cambiado.')};
window.clLead=u=>{if(role()!=='l'||!confirm('¿Ceder el liderazgo? Pasarás a Colíder.'))return;run(()=>F().updateDoc(ref(CL.my.id),{own:u,['m.'+u+'.r']:'l',['m.'+me()+'.r']:'c'}),'Liderazgo cedido.')};
window.clLeave=()=>{const c=CL.my;if(!c||!confirm('¿Salir del clan?'))return;const o=c.ids.filter(x=>x!==me());run(async()=>{if(!o.length){await F().deleteDoc(ref(c.id));return}const up={ids:F().arrayRemove(me()),['m.'+me()]:F().deleteField()};if(role()==='l'){const b=o.sort((x,y)=>RO[c.m[x].r]-RO[c.m[y].r]||(c.m[y].p||0)-(c.m[x].p||0))[0];up.own=b;up['m.'+b+'.r']='l'}await F().updateDoc(ref(c.id),up)},'Saliste del clan.')};
window.clDel=()=>{if(role()!=='l'||!confirm('¿Borrar el clan para siempre?'))return;run(()=>F().deleteDoc(ref(CL.my.id)),'Clan borrado.')};
window.clSave=()=>{const c=CL.my,f=CL.f;if(!c||!can('desc'))return;const up={d:f.d.trim().slice(0,200)};if(can('edit')){const n=f.n.trim().slice(0,20),t=f.t.trim().toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,4);if(n.length<3||t.length<2){say('Nombre o sigla muy cortos.');return}Object.assign(up,{n,t,lg:f.lg,c:f.c,pub:f.pub?1:0})}run(()=>F().updateDoc(ref(c.id),up),'Ajustes guardados.')};
const loadForm=()=>{const c=CL.my;if(c)CL.f={n:c.n,d:c.d||'',t:c.t,lg:c.lg,c:c.c,pub:c.pub}};
window.clTabSet=t=>{CL.tab=t;CL.msg='';if(t==='set')loadForm();if(t==='chat')try{chatSeen()}catch(x){}R2()};
/* --- guerra --- */
window.clChallenge=id=>{const c=CL.my,o=(CL.list||[]).find(x=>x.id===id);if(!c||!o||!can('war')||CL.war)return;const fs=nextWar(),fe=fs+4*864e5-1;run(async()=>{const r=F().doc(F().collection(DB(),'guerras'));await F().setDoc(r,{cl:[c.id,o.id],a:c.id,b:o.id,an:c.n,bn:o.n,at:c.t,bt:o.t,st:'p',fs,fe,ra:[],rb:[],sa:0,sb:0,w:{},ts:Date.now()})},'Reto enviado. El otro clan debe aceptar antes del viernes.')};
window.clWarAns=ok=>{const w=CL.war;if(!w||!can('war'))return;run(()=>ok?F().updateDoc(wref(w.id),{st:'a'}):F().deleteDoc(wref(w.id)),ok?'¡Guerra aceptada! Elijan 7 participantes.':'Reto rechazado.')};
window.clRo=u=>{const w=CL.war,c=CL.my;if(!w||!c||!can('war')||Date.now()>=w.fs)return;const k=w.a===c.id?'ra':'rb';let a=(w[k]||[]).slice();if(a.includes(u))a=a.filter(x=>x!==u);else{if(a.length>=7){say('Máximo 7 participantes.');return}a.push(u)}run(()=>F().updateDoc(wref(w.id),{[k]:a}),'Participantes actualizados.')};
async function warEnd(){const w=CL.war,c=CL.my;if(!w||!c||w.st!=='a'||Date.now()<=w.fe||!can('war')||w.bn)return;const win=w.sa>w.sb?w.a:w.sb>w.sa?w.b:'';if(win===c.id){try{await F().updateDoc(wref(w.id),{bn:1,win});await F().updateDoc(ref(c.id),{pts:F().increment(BONUS)})}catch(x){}}}
/* --- puntos por voto --- */
async function point(){const c=CL.my,m=me();if(!CL.cfg.on||!c||!m||!c.m||!c.m[m])return;const day=Math.floor(Date.now()/864e5),mm=c.m[m],n=mm.dy===day?(mm.dn||0):0,w=CL.war;const up={};
 if(n<CAP){up.pts=F().increment(PTS);up['m.'+m+'.p']=F().increment(PTS);up['m.'+m+'.dy']=day;up['m.'+m+'.dn']=n+1;mm.dy=day;mm.dn=n+1;mm.p=(mm.p||0)+PTS;c.pts=(c.pts||0)+PTS;await F().updateDoc(ref(c.id),up)}
 if(w&&w.st==='a'&&Date.now()>=w.fs&&Date.now()<=w.fe){const side=w.a===c.id?'a':'b',ro=w['r'+side]||[];if(ro.includes(m)){const u2={['w.'+m]:F().increment(1)};u2['s'+side]=F().increment(1);w['s'+side]=(w['s'+side]||0)+1;w.w=w.w||{};w.w[m]=(w.w[m]||0)+1;await F().updateDoc(wref(w.id),u2)}}}
/* --- 6 minutos en la votación para que el voto cuente para el clan --- */
const toast=t=>{try{if(typeof drToast==='function'){drToast(t);return}}catch(x){}const d=document.createElement('div');d.textContent=t;d.style.cssText='position:fixed;left:12px;right:12px;bottom:calc(env(safe-area-inset-bottom,0px) + 90px);z-index:100001;max-width:460px;margin:0 auto;padding:12px 16px;border-radius:14px;background:#1B170B;color:#fff;border:1.5px solid #F97316;font:700 13.5px/1.4 inherit;text-align:center';document.body.appendChild(d);setTimeout(()=>d.remove(),4500)};
let NEED=360;const VK=()=>'vfms_vt_'+(me()||'x');
const vmap=()=>{try{return JSON.parse(localStorage.getItem(VK())||'{}')||{}}catch(x){return{}}};
const vsave=m=>{try{localStorage.setItem(VK(),JSON.stringify(m))}catch(x){}};
const nn=s=>{try{return nrm(s)}catch(x){return String(s||'').toLowerCase()}};
const tkey=(l,free,temp,a,b)=>(free?'libre':l)+'|'+(temp||'2026')+'|'+[nn(a),nn(b)].sort().join('|');
const curKey=()=>S.v==='vote'&&S.bt?tkey(S.lg,S.libre,S.temp,S.bt.a,S.bt.b):null;
const secs=k=>{const m=vmap()[k];return m?m.s:0};
const mmss=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
setInterval(()=>{try{const k=curKey(),c=document.getElementById('cntm');
 if(!k||!CL.my||!me()){if(c)c.remove();return}
 if(!document.hidden){const m=vmap(),n=Date.now();Object.keys(m).forEach(x=>{if(n-m[x].ts>864e5)delete m[x]});m[k]={s:(m[k]?m[k].s:0)+1,ts:n};vsave(m)}
 const s=secs(k),ok=s>=NEED;let el=c;if(!el){el=document.createElement('div');el.id='cntm';document.body.appendChild(el)}
 el.className=ok?'ok':'';el.textContent=ok?'👥 ✅':'👥 '+mmss(NEED-s)}catch(x){}},1000);
{const _a=B.addVote;B.addVote=async function(v){let k=null,ok=false,s=0;try{if(v){k=tkey(v.l,v.free,v.temp,v.a,v.b);s=secs(k);ok=s>=NEED}}catch(x){}
 const r=await _a.apply(this,arguments);
 try{if(ok)point();else if(CL.my&&CL.cfg.on)toast('Voto guardado, pero no sumó al clan: faltaron '+mmss(Math.max(0,NEED-s))+' de los '+nmn()+' min en la votación.')}catch(x){}
 try{if(k){const m=vmap();delete m[k];vsave(m)}}catch(x){}return r}}
/* --- vistas --- */
const css=document.createElement('style');css.textContent=`
.cn{--cc:#F97316;max-width:1100px;margin:0 auto;padding-bottom:24px}.cn *{box-sizing:border-box}
.cn-wrap{display:grid;gap:14px}.cn-side{display:grid;gap:12px;align-content:start;min-width:0}.cn-main{display:grid;gap:12px;align-content:start;min-width:0}
@media (min-width:900px){body[data-v="clanes"] #app{max-width:1180px}.cn-wrap{grid-template-columns:340px minmax(0,1fr);gap:22px;align-items:start}.cn-side{position:sticky;top:76px}.cn-tabs{flex-direction:column;overflow:visible}.cn-tabs button{justify-content:flex-start;width:100%}.cn-list{grid-template-columns:1fr 1fr}.cn-wide{grid-column:1/-1}}
.cn-hero{position:relative;overflow:hidden;border-radius:26px;padding:20px;color:#fff;display:grid;gap:14px;background:radial-gradient(120% 90% at 0 0,color-mix(in srgb,var(--cc) 70%,#000),transparent 70%),linear-gradient(160deg,color-mix(in srgb,var(--cc) 38%,#0d0d18),#0d0d18);border:1px solid color-mix(in srgb,var(--cc) 55%,transparent);box-shadow:0 18px 44px -20px var(--cc)}
.cn-hh{display:flex;gap:16px;align-items:center}
.cn-em{--p:0;flex:none;position:relative;width:96px;height:96px;border-radius:50%;display:grid;place-items:center;background:conic-gradient(var(--cc) calc(var(--p)*1%),rgba(255,255,255,.16) 0)}
.cn-em>i{width:80px;height:80px;border-radius:50%;background:#0d0d18;display:grid;place-items:center}
.cn-em b{position:absolute;right:-2px;bottom:-2px;min-width:30px;height:30px;padding:0 6px;border-radius:99px;display:grid;place-items:center;font-size:13px;font-weight:900;background:var(--cc);color:#111;border:3px solid #0d0d18}
.cn-em.s{width:58px;height:58px}.cn-em.s>i{width:48px;height:48px}.cn-em.s b{min-width:22px;height:22px;font-size:11px;border-width:2px}
.cn-nm{margin:0;font-size:22px;line-height:1.15;font-weight:900;overflow-wrap:anywhere}
.cn-tg{display:inline-block;margin-top:4px;padding:3px 10px;border-radius:99px;font-size:12px;font-weight:900;background:color-mix(in srgb,var(--cc) 35%,transparent);border:1px solid color-mix(in srgb,var(--cc) 70%,transparent)}
.cn-sub{font-size:13px;opacity:.85;line-height:1.45;overflow-wrap:anywhere}
.cn-bar{height:8px;border-radius:9px;background:rgba(255,255,255,.14);overflow:hidden}.cn-bar i{display:block;height:100%;border-radius:9px;background:var(--cc)}
.cn-st{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.cn-st div{padding:10px 6px;border-radius:14px;background:rgba(255,255,255,.08);text-align:center}.cn-st b{display:block;font-size:18px;font-weight:900}.cn-st span{font-size:11px;opacity:.8}
.cn-tabs{display:flex;gap:6px;overflow-x:auto;padding:5px;border-radius:18px;background:var(--cd);border:1px solid var(--bd);scrollbar-width:none}.cn-tabs::-webkit-scrollbar{display:none}
.cn-tabs button{flex:1 0 auto;display:flex;align-items:center;justify-content:center;gap:8px;padding:11px 14px;border:0;border-radius:14px;background:none;color:var(--mu);font:800 14px inherit;font-family:inherit;cursor:pointer;white-space:nowrap}
.cn-tabs button.on{background:color-mix(in srgb,var(--cc) 24%,var(--cd));color:var(--tx);box-shadow:inset 0 0 0 1.5px var(--cc)}.cn-tabs i{font-style:normal;font-size:17px}.cn-tabs em{width:8px;height:8px;border-radius:50%;background:#EF4444}
.cn-card{background:var(--cd);border:1px solid var(--bd);border-radius:20px;padding:16px;display:grid;gap:12px;min-width:0}.cn-card h3{margin:0;font-size:16px;font-weight:900}.cn-card .mu{margin:0}
.cn-list{display:grid;gap:10px}
.cn-cr{--cc:#F97316;display:grid;grid-template-columns:auto auto 1fr auto;gap:12px;align-items:center;padding:12px 14px 12px 10px;border-radius:18px;background:var(--cd);border:1px solid var(--bd);border-left:5px solid var(--cc);min-width:0}.cn-cr.me{box-shadow:0 0 0 2px var(--cc)}
.cn-pos{width:26px;text-align:center;font-weight:900;color:var(--mu);font-size:15px}.cn-ci{min-width:0}.cn-ci b{display:block;font-size:16px;overflow-wrap:anywhere}.cn-ci b span{margin-left:6px;font-size:11px;padding:2px 8px;border-radius:99px;background:color-mix(in srgb,var(--cc) 28%,transparent)}.cn-ci small{display:block;color:var(--mu);font-size:12.5px;margin-top:2px}.cn-ci p{margin:5px 0 0;font-size:12.5px;color:var(--mu);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.cn-mr{--rc:#94A3B8;display:grid;grid-template-columns:auto 1fr;gap:10px 12px;align-items:center;padding:12px;border-radius:16px;background:color-mix(in srgb,var(--tx) 4%,transparent);border:1px solid var(--bd)}
.cn-av{width:42px;height:42px;border-radius:50%;display:grid;place-items:center;font-weight:900;color:#111;background:var(--rc)}.cn-mr b{font-size:15px}.cn-rk{margin-left:8px;font-size:11px;font-weight:900;padding:2px 9px;border-radius:99px;color:#111;background:var(--rc)}
.cn-mb{height:6px;border-radius:6px;background:color-mix(in srgb,var(--tx) 12%,transparent);overflow:hidden;margin-top:6px}.cn-mb i{display:block;height:100%;background:var(--cc)}
.cn-act{grid-column:1/-1;display:flex;gap:6px;flex-wrap:wrap}.cn-ib{padding:8px 12px;border-radius:11px;border:1px solid var(--bd);background:var(--cd);color:var(--tx);font:800 12.5px inherit;font-family:inherit;cursor:pointer}.cn-ib.d{color:#FF6B7A}
.cn-lg{display:grid;grid-template-columns:repeat(5,1fr);gap:8px}.cn-lg button{aspect-ratio:1;display:grid;place-items:center;border:2px solid var(--bd);background:color-mix(in srgb,var(--tx) 5%,transparent);border-radius:14px;cursor:pointer}.cn-lg button.on{border-color:var(--cc);background:color-mix(in srgb,var(--cc) 22%,transparent)}
.cn-sw{display:flex;gap:10px;flex-wrap:wrap}.cn-sw button{width:38px;height:38px;border-radius:50%;border:3px solid transparent;cursor:pointer}.cn-sw button.on{border-color:var(--tx);transform:scale(1.1)}
.cn-pv{display:flex;gap:14px;align-items:center;padding:14px;border-radius:18px;background:linear-gradient(135deg,color-mix(in srgb,var(--cc) 30%,var(--cd)),var(--cd))}.cn-two{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.cn-vs{display:grid;grid-template-columns:1fr auto 1fr;gap:8px;align-items:start;text-align:center}.cn-vs .sc{font-size:40px;font-weight:900;line-height:1.1;margin-top:4px}.cn-x{align-self:center;color:var(--mu);font-size:15px}
.cn-pk{display:flex;align-items:center;gap:10px;width:100%;padding:11px 12px;border-radius:14px;border:1.5px solid var(--bd);background:var(--cd);color:var(--tx);font:inherit;text-align:left;cursor:pointer}.cn-pk.on{border-color:var(--cc);background:color-mix(in srgb,var(--cc) 18%,var(--cd))}.cn-pk b{flex:1}.cn-pk i{font-style:normal;font-size:18px}
.cn-tip{display:flex;gap:10px;align-items:flex-start;padding:12px 14px;border-radius:16px;font-size:13px;line-height:1.5;background:color-mix(in srgb,#F59E0B 14%,var(--cd));border:1px solid color-mix(in srgb,#F59E0B 45%,transparent)}.cn-tip i{font-style:normal;font-size:20px}
.cn-search{width:100%}
.clcard{--cc:#F97316;position:relative;overflow:hidden;display:flex;gap:14px;align-items:center;width:100%;margin:10px 0;padding:14px 16px;border-radius:20px;text-align:left;font:inherit;color:#fff;cursor:pointer;border:1px solid color-mix(in srgb,var(--cc) 60%,transparent);background:linear-gradient(120deg,color-mix(in srgb,var(--cc) 55%,#0d0d18),#0d0d18 85%);box-shadow:0 10px 28px -14px var(--cc)}.clcard b{font-size:18px;display:block}.clcard small{opacity:.85;display:block;margin-top:2px}
#cntm{position:fixed;z-index:45;right:10px;top:calc(env(safe-area-inset-top,0px) + 62px);padding:7px 12px;border-radius:99px;font:800 12px inherit;font-family:inherit;color:#fff;background:rgba(13,13,24,.88);border:1.5px solid #F97316;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);pointer-events:none}#cntm.ok{border-color:#22C55E}body.vfs-on #cntm{display:none}
#cntm{top:calc(env(safe-area-inset-top,0px) + 66px)!important;right:8px!important;left:auto!important;bottom:auto!important;padding:4px 10px!important;font-size:11px!important;pointer-events:none;box-shadow:none!important}#cntm::after{content:' Clan';opacity:.7}
`;document.head.appendChild(css);
const cc=c=>COLS[c]||COLS[0];
const ring=c=>{const l=lvl(c.pts||0),n=TH[l]||null,p=c.pts||0;return {l,n,p,pr:n?Math.max(0,Math.min(100,(p-TH[l-1])/(n-TH[l-1])*100)):100}};
const emb=(c,z,s)=>{const r=ring(c);return `<div class="cn-em${s?' s':''}" style="--p:${r.pr};--cc:${cc(c.c)}"><i>${logo(c.lg,c.c,z)}</i><b>${r.l}</b></div>`};
const pos=c=>{const i=(CL.list||[]).findIndex(x=>x.id===c.id);return i<0?'—':i+1};
const clanOf=id=>(CL.list||[]).find(x=>x.id===id)||(CL.my&&CL.my.id===id?CL.my:null);
const sw=(k,v)=>`<div class="cn-sw">${COLS.map((c,i)=>`<button class="${v===i?'on':''}" style="background:${c}" aria-label="Color ${i+1}" onclick="clFr('${k}',${i})"></button>`).join('')}</div>`;
const lgp=v=>`<div class="cn-lg">${LG.map((l,i)=>`<button class="${v===i?'on':''}" title="${l[0]}" onclick="clFr('lg',${i})">${logo(i,CL.f.c,34)}</button>`).join('')}</div>`;
const form=ed=>{const f=CL.f,all=!ed||can('edit'),pv={lg:f.lg,c:f.c,pts:ed&&CL.my?CL.my.pts:0};
 return `<div class="cn-card" style="--cc:${cc(f.c)}"><h3>${ed?'⚙️ Ajustes del clan':'🛡️ Crea tu clan'}</h3>
 ${all?`<div class="cn-pv">${emb(pv,34)}<div style="min-width:0"><b style="font-size:18px;overflow-wrap:anywhere">${e(f.n)||'Nombre del clan'}</b><div class="mu" style="font-size:12.5px">${e((f.t||'SIGLA').toUpperCase())} · así se verá</div></div></div><div class="cn-two"><input class="alq" maxlength="20" placeholder="Nombre del clan" value="${e(f.n)}" oninput="clF('n',this.value)"><input class="alq" maxlength="4" placeholder="Sigla (2 a 4)" value="${e(f.t)}" oninput="clF('t',this.value)"></div>`:''}
 <textarea class="alq" maxlength="200" rows="3" placeholder="Descripción del clan" oninput="clF('d',this.value)">${e(f.d)}</textarea>
 ${all?`<div class="mu">Logo</div>${lgp(f.lg)}<div class="mu">Color</div>${sw('c',f.c)}<div class="mu">Privacidad</div><div class="cn-two"><button class="btn ${f.pub?'':'s'}" style="margin:0" onclick="clFr('pub',1)">🌍 Público</button><button class="btn ${f.pub?'s':''}" style="margin:0" onclick="clFr('pub',0)">🔒 Privado</button></div><div class="mu" style="font-size:12px">Público: cualquiera entra. Privado: líder, colíder o veterano aprueban.</div>`:'<div class="mu">Como Colíder solo puedes editar la descripción.</div>'}
 <button class="btn" style="margin:0" ${CL.busy?'disabled':''} onclick="${ed?'clSave()':'clCreate()'}">${ed?'Guardar ajustes':'Crear clan'}</button>${ed&&can('del')?'<button class="btn s" style="margin:0;color:#FF6B7A" onclick="clDel()">Borrar clan</button>':''}</div>`};
const hero=c=>{const r=ring(c);return `<div class="cn-hero" style="--cc:${cc(c.c)}"><div class="cn-hh">${emb(c,54)}<div style="min-width:0"><h2 class="cn-nm">${e(c.n)}</h2><span class="cn-tg">${e(c.t)}</span><div class="cn-sub" style="margin-top:6px">${c.pub?'🌍 Público':'🔒 Privado'}</div></div></div>${c.d?`<div class="cn-sub">${e(c.d)}</div>`:''}<div><div class="cn-bar"><i style="width:${r.pr}%"></i></div><div class="cn-sub" style="margin-top:6px">${r.n?`Nivel ${r.l} · faltan ${r.n-r.p} pts para el ${r.l+1}`:'Nivel máximo alcanzado'}</div></div><div class="cn-st"><div><b>${r.p}</b><span>Puntos</span></div><div><b>${c.ids.length}/${MAXM}</b><span>Miembros</span></div><div><b>#${pos(c)}</b><span>Ranking</span></div></div></div>`};
const RCOL={l:'#FACC15',c:'#F97316',v:'#60A5FA',m:'#94A3B8'};
const members=c=>{const ids=c.ids.slice().sort((a,b)=>RO[c.m[a].r]-RO[c.m[b].r]||(c.m[b].p||0)-(c.m[a].p||0)),mx=Math.max(1,...ids.map(u=>c.m[u].p||0));
 return ids.map(u=>{const x=c.m[u],s=sub(u),a=(s&&can('pro')?`<button class="cn-ib" onclick="clRole('${u}',1)">⬆ Subir</button><button class="cn-ib" onclick="clRole('${u}',0)">⬇ Bajar</button>`:'')+(role()==='l'&&x.r==='c'?`<button class="cn-ib" onclick="clLead('${u}')">👑 Ceder liderazgo</button>`:'')+(s&&can('kick')?`<button class="cn-ib d" onclick="clKick('${u}')">Expulsar</button>`:'');
  return `<div class="cn-mr" style="--rc:${RCOL[x.r]}"><div class="cn-av">${e((x.u||'?').charAt(0).toUpperCase())}</div><div style="min-width:0"><b>${e(x.u)}${u===me()?' (tú)':''}</b><span class="cn-rk">${RK[x.r]}</span><div class="cn-mb"><i style="width:${Math.round((x.p||0)/mx*100)}%"></i></div><div class="mu" style="font-size:12px;margin-top:4px">Aporte: ${x.p||0} pts</div></div>${a?`<div class="cn-act">${a}</div>`:''}</div>`}).join('')};
const reqs=c=>{const r=Object.entries(c.req||{});if(!r.length||!can('acc'))return '';return `<div class="cn-card"><h3>📨 Solicitudes (${r.length})</h3>${r.map(([u,x])=>`<div class="cn-mr" style="--rc:#94A3B8"><div class="cn-av">${e((x.u||'?').charAt(0).toUpperCase())}</div><div><b>${e(x.u)}</b></div><div class="cn-act"><button class="btn sm" style="margin:0" onclick="clAcc('${u}',1)">Aceptar</button><button class="btn s sm" style="margin:0" onclick="clAcc('${u}',0)">Rechazar</button></div></div>`).join('')}</div>`};
const clanRow=(x,i)=>{const mine=CL.my&&CL.my.id===x.id,r=ring(x),med=['🥇','🥈','🥉'][i]||(i+1);
 return `<div class="cn-cr${mine?' me':''}" style="--cc:${cc(x.c)}"><span class="cn-pos">${med}</span>${emb(x,30,1)}<div class="cn-ci"><b>${e(x.n)}<span>${e(x.t)}</span></b><small>${x.pub?'🌍 Público':'🔒 Privado'} · 👥 ${x.ids.length}/${MAXM} · ${r.p} pts</small>${x.d?`<p>${e(x.d)}</p>`:''}</div>${CL.my?(mine?'<span class="cn-sub">Tu clan</span>':''):`<button class="btn sm" style="margin:0" ${x.ids.length>=MAXM?'disabled':''} onclick="clJoin('${x.id}')">${x.ids.length>=MAXM?'Lleno':x.pub?'Unirme':'Solicitar'}</button>`}</div>`};
const listH=()=>{const q=(CL.q||'').toLowerCase().trim(),all=CL.list||[],l=all.map((x,i)=>[x,i]).filter(([x])=>!q||x.n.toLowerCase().includes(q)||x.t.toLowerCase().includes(q));
 return (l.map(([x,i])=>clanRow(x,i)).join('')||'<div class="cn-card mu">No hay clanes con ese nombre.</div>')+(all.length>=CL.lim&&!q?'<button class="btn s cn-wide" style="margin:0" onclick="clMore()">Ver más clanes</button>':'')};
const listCard=()=>`<div class="cn-card"><h3>🏆 Clanes</h3><input id="cnq" class="alq cn-search" type="search" placeholder="Buscar por nombre o sigla" value="${e(CL.q||'')}" oninput="clQ(this.value)"><div class="cn-list" id="cnlist">${listH()}</div></div>`;
window.clQ=v=>{CL.q=v;const h=document.getElementById('cnlist');if(h)h.innerHTML=listH()};
window.clMore=()=>{CL.lim+=30;load()};
const warV=c=>{const w=CL.war,n=Date.now(),info='<div class="mu" style="font-size:12.5px">Las guerras van de viernes a lunes. Líder o colíder retan a otro clan y cada clan elige 7 participantes. Solo cuentan los votos que cumplen los '+nmt()+'.</div>';
 if(!w)return `<div class="cn-card"><h3>⚔️ Guerra de clanes</h3><div class="mu">Sin guerra por ahora.</div>${info}</div>`+(can('war')?`<div class="cn-card"><h3>Retar a un clan</h3><div class="cn-list">${(CL.list||[]).filter(x=>x.id!==c.id).map(x=>`<div class="cn-cr" style="--cc:${cc(x.c)};grid-template-columns:auto 1fr auto">${emb(x,30,1)}<div class="cn-ci"><b>${e(x.n)}<span>${e(x.t)}</span></b><small>👥 ${x.ids.length}/${MAXM} · Nivel ${lvl(x.pts||0)}</small></div><button class="btn sm" style="margin:0" onclick="clChallenge('${x.id}')">Retar</button></div>`).join('')||'<div class="mu">No hay otros clanes aún.</div>'}</div></div>`:'');
 const A=w.a===c.id,k=A?'ra':'rb',ro=w[k]||[],opp=A?w.bn:w.an,show=n>=w.fs,
 sd=(id,nm,t,s)=>{const x=clanOf(id);return `<div><div style="display:grid;place-items:center">${x?emb(x,30,1):'<span style="font-size:34px">🛡️</span>'}</div><b style="display:block;margin-top:6px;overflow-wrap:anywhere">${e(nm)}</b><span class="cn-sub">${e(t)}</span>${s==null?'':`<div class="sc">${s}</div>`}</div>`},
 hd=`<div class="cn-card"><h3>⚔️ Guerra de clanes</h3><div class="cn-vs">${sd(w.a,w.an,w.at,show?w.sa||0:null)}<b class="cn-x">VS</b>${sd(w.b,w.bn,w.bt,show?w.sb||0:null)}</div>`;
 if(w.st==='p')return hd+`<div class="mu" style="text-align:center">${A?'Reto enviado. Esperando respuesta de '+e(opp)+'.':e(opp)+' te retó a una guerra.'}</div>${!A&&can('war')?`<div class="cn-two"><button class="btn" style="margin:0" onclick="clWarAns(1)">Aceptar</button><button class="btn s" style="margin:0" onclick="clWarAns(0)">Rechazar</button></div>`:''}${A&&can('war')?`<button class="btn s" style="margin:0" onclick="clWarAns(0)">Cancelar reto</button>`:''}</div>`;
 const top=Object.entries(w.w||{}).filter(([u])=>c.m[u]).sort((a,b)=>b[1]-a[1]),mx=Math.max(1,...top.map(x=>x[1])),tp=top.map(([u,v])=>`<div class="cn-mr" style="--rc:${cc(c.c)}"><div class="cn-av" style="background:${cc(c.c)}">${e((c.m[u].u||'?').charAt(0).toUpperCase())}</div><div><b>${e(c.m[u].u)}</b><div class="cn-mb" style="--cc:${cc(c.c)}"><i style="width:${Math.round(v/mx*100)}%"></i></div><div class="mu" style="font-size:12px;margin-top:4px">${v} votos</div></div></div>`).join('');
 if(n<w.fs)return hd+`<div class="mu" style="text-align:center">Empieza en ${dt(w.fs-n)} (viernes 00:00).</div></div><div class="cn-card" style="--cc:${cc(c.c)}"><h3>Participantes ${ro.length}/7</h3>${can('war')?'<div class="mu" style="font-size:12.5px">Toca para elegir a quién va a la guerra.</div>':''}${c.ids.map(u=>can('war')?`<button class="cn-pk ${ro.includes(u)?'on':''}" onclick="clRo('${u}')"><i>${ro.includes(u)?'✅':'⬜'}</i><b>${e(c.m[u].u)}</b></button>`:(ro.includes(u)?`<div class="cn-pk on"><i>✅</i><b>${e(c.m[u].u)}</b></div>`:'')).join('')}</div>`;
 if(n<=w.fe)return hd+`<div class="mu" style="text-align:center">Termina en ${dt(w.fe-n)}. Solo votan para la guerra los 7 elegidos.</div></div>${warTop(w,c)}<div class="cn-card"><h3>Aportes de tu clan</h3>${tp||'<div class="mu">Aún sin votos.</div>'}</div>`;
 warEnd();const win=w.sa>w.sb?w.an:w.sb>w.sa?w.bn:'';
 return hd+`<div style="text-align:center;font-weight:800">${win?'🏆 Ganó '+e(win)+(((w.sa>w.sb?w.a:w.b)===c.id)?' · +'+BONUS+' pts para tu clan':''):'🤝 Empate'}</div>${can('war')?`<button class="btn s" style="margin:0" onclick="clDone()">Cerrar guerra</button>`:''}</div>${warTop(w,c)}${tp?`<div class="cn-card"><h3>Aportes de tu clan</h3>${tp}</div>`:''}`};
window.clDone=()=>{const w=CL.war;if(!w||!can('war'))return;run(()=>F().deleteDoc(wref(w.id)),'Guerra cerrada.')};
const NT=[['info','🏠','Resumen'],['shop','🎨','Tienda'],['mem','👥','Miembros'],['chat','💬','Chat'],['war','⚔️','Guerra'],['rk','🏆','Clanes']];
const tabs=(T,cur,fn,mark)=>`<div class="cn-tabs">${T.map(t=>`<button class="${cur===t[0]?'on':''}" onclick="${fn}('${t[0]}')"><i>${t[1]}</i>${t[2]}${t[0]==='chat'?bdH():''}${mark&&mark===t[0]?'<em></em>':''}</button>`).join('')}</div>`;
function clanesV(){if(!S.me)return '<div class="card">Entra para usar Clanes.</div>';const bk=lockOn()?'':`<button class="back" onclick="go('home')">${ico('back',18)} Ligas</button>`;
 if(CL.my===undefined)return bk+'<div class="card mu">Cargando clanes…</div>';const ms=CL.msg?`<div class="cn-card mu">${e(CL.msg)}</div>`:'',c=CL.my;
 if(!c){const intro=`<div class="cn-hero" style="--cc:#F97316"><h2 class="cn-nm">⚔️ Clanes</h2><div class="cn-sub">Únete a un equipo, sube de nivel votando y compite en guerras de viernes a lunes.</div><div class="cn-st"><div><b>${MAXM}</b><span>Máx. miembros</span></div><div><b>7</b><span>Niveles</span></div><div><b>7v7</b><span>Guerras</span></div></div></div><div class="cn-tip"><i>⏱️</i><div>Para que tu voto sume al clan debes pasar al menos <b>${nmt()}</b> en la votación de esa batalla.</div></div>`;
  return bk+`<div class="cn cn-wrap"><div class="cn-side">${intro}${lockOn()?lockNote():''}${tabs([['exp','🔎','Explorar'],['new','🛡️','Crear clan']],CL.ft,'clFt')}</div><div class="cn-main">${ms}${CL.ft==='new'?form(0):listCard()}</div></div>`}
 const T=NT.filter(x=>x[0]!=='chat'||CL.cfg.chat);if(can('desc'))T.push(['set','⚙️','Ajustes']);let b='';
 if(CL.tab==='info'){const top=c.ids.slice().sort((a,b)=>(c.m[b].p||0)-(c.m[a].p||0)).slice(0,5),mx=Math.max(1,...top.map(u=>c.m[u].p||0)),mm=c.m[me()]||{},hoy=mm.dy===Math.floor(Date.now()/864e5)?(mm.dn||0):0;
  b=`<div class="cn-card"><h3>📈 Tu aporte de hoy</h3><div class="cn-bar" style="background:color-mix(in srgb,var(--tx) 12%,transparent)"><i style="width:${Math.min(100,hoy/CAP*100)}%"></i></div><div class="mu" style="font-size:12.5px">${hoy} de ${CAP} votos que suman hoy · total aportado: ${mm.p||0} pts</div></div><div class="cn-tip"><i>⏱️</i><div>Cada voto suma ${PTS} puntos al clan <b>solo si pasaste ${nmt()}</b> en la votación de esa batalla. Si votas más rápido, el voto se guarda pero no cuenta para el clan.</div></div><div class="cn-card"><h3>🏅 Los que más aportan</h3>${top.map((u,i)=>`<div class="cn-mr" style="--rc:${cc(c.c)}"><div class="cn-av" style="background:${cc(c.c)}">${i+1}</div><div><b>${e(c.m[u].u)}</b><div class="cn-mb"><i style="width:${Math.round((c.m[u].p||0)/mx*100)}%"></i></div><div class="mu" style="font-size:12px;margin-top:4px">${c.m[u].p||0} pts</div></div></div>`).join('')}</div><button class="btn s" style="margin:0" onclick="clLeave()">Salir del clan</button>`}
 else if(CL.tab==='mem')b=reqs(c)+`<div class="cn-card"><h3>👥 Miembros ${c.ids.length}/${MAXM}</h3><div class="cn-list">${members(c)}</div></div>`;
 else if(CL.tab==='shop')b=shopV(c);else if(CL.tab==='chat'&&CL.cfg.chat)b=chatV(c);else if(CL.tab==='war')b=warV(c);else if(CL.tab==='rk')b=listCard();else b=form(1);
 return bk+`<div class="cn cn-wrap${skCls(c)}" style="--cc:${cc(c.c)}"><div class="cn-side">${hero(c)}${tabs(T,CL.tab,'clTabSet',can('acc')&&Object.keys(c.req||{}).length?'mem':'')}</div><div class="cn-main">${ms}${b}</div></div>`}
VIEW.clanes=clanesV;
const clCard=()=>{if(!S.me)return '';const c=CL.my;return `<button class="clcard" ${c?`style="--cc:${cc(c.c)}"`:''} onclick="go('clanes')">${c?emb(c,30,1):'<span style="font-size:40px">⚔️</span>'}<span style="flex:1;min-width:0"><b>${c?e(c.n):'Clanes'}</b><small>${c?'Nivel '+lvl(c.pts||0)+' · '+c.ids.length+'/'+MAXM+' miembros · '+(c.pts||0)+' pts':'Crea tu clan o únete a uno · guerras y niveles'}</small></span>${c?bdH():''}<span style="font-size:22px">›</span></button>`};
{const _h=VIEW.home;VIEW.home=function(){const h=_h.apply(this,arguments);try{const mk='<div class="sec"><span>Ligas</span>';if(!h.includes(mk))return h;return h.replace(mk,'<div class="sec"><span>⚔️ Clanes</span></div>'+clCard()+mk)}catch(x){return h}}}
/* --- tarjeta en Ligas (por DOM, funciona aunque la portada cambie) --- */
function inject(){try{if(!S.me||S.v!=='home'||CL.my===undefined||document.querySelector('.clcard'))return;const hs=[...document.querySelectorAll('.sec')].filter(x=>/^\s*ligas\b/i.test(x.textContent||''));const h=hs[0];if(!h)return;h.insertAdjacentHTML('beforebegin','<div class="sec"><span>⚔️ Clanes</span></div>'+clCard())}catch(x){}}
setInterval(inject,500);
/* --- tutorial de Clanes --- */
const K=()=>'clanTut1_'+(me()||''),dn=()=>{try{return localStorage.getItem(K())}catch(x){return 1}},dd=()=>{try{return localStorage.getItem('duoTut1_'+me())}catch(x){return 1}};let st=-2,box=null;
const T=[['⚔️ Nueva actualización: Clanes','Ya puedes crear o unirte a un clan, subir de nivel votando y competir en guerras. Te lo explico en pocos pasos.','Empezar'],['👆 Paso 1 · Clanes','Toca la tarjeta brillante «Clanes» en Ligas para continuar.',''],['🛡️ Crear o unirte','Crea tu clan con logo, nombre y si es público o privado, o únete a uno. Máximo {M} miembros y solo un clan a la vez.','Siguiente'],['👑 Rangos','Líder, Colíder, Veterano y Miembro. Los rangos altos aceptan solicitudes, expulsan y ajustan el clan. Los miembros solo participan.','Siguiente'],['📈 Nivel del clan','Cada voto tuyo da puntos al clan y a tu aporte, siempre que pases {N} en esa votación. El clan sube hasta el nivel {L} y cada nivel cuesta más.','Siguiente'],['⚔️ Guerra de clanes','De viernes a lunes. Líder o colíder retan a otro clan y cada uno elige 7 participantes. Gana el que más vote.','Entendido']];
function show(){if(!box){box=document.createElement('div');box.id='clbox';box.style.cssText='position:fixed;left:12px;right:12px;bottom:calc(env(safe-area-inset-bottom,0px) + 84px);z-index:100000;max-width:520px;margin:0 auto;background:#1B170B;color:#F5F7FC;border:2px solid #F97316;border-radius:18px;padding:16px;box-shadow:0 10px 40px #000';document.body.appendChild(box)}const t=T[st];box.innerHTML=`<b style="font-size:17px">${t[0]}</b><p style="margin:8px 0 12px;font-size:14px;line-height:1.4">${t[1].replace('{M}',MAXM).replace('{N}',nmt()).replace('{L}',TH.length)}</p>${t[2]?`<button data-cn="1" style="width:100%;padding:12px;border:0;border-radius:12px;background:#F97316;color:#fff;font:800 15px inherit;cursor:pointer">${t[2]}</button>`:''}<button data-cs="1" style="width:100%;margin-top:8px;padding:10px;border:1px solid #ffffff55;border-radius:12px;background:transparent;color:#fff;font:700 13px inherit;cursor:pointer">Saltar tutorial</button>`;document.querySelectorAll('.tutp').forEach(x=>x.classList.remove('tutp'));if(st===1){const b=document.querySelector('.clcard');if(b)b.classList.add('tutp')}}
function end(){st=-1;if(box)box.remove();box=null;document.querySelectorAll('.tutp').forEach(x=>x.classList.remove('tutp'));try{localStorage.setItem(K(),1)}catch(x){}}
document.addEventListener('click',ev=>{if(st<0||!box)return;if(ev.target.closest('#clbox [data-cs]')){ev.stopPropagation();end();return}const n=ev.target.closest('#clbox [data-cn]');if(n){ev.stopPropagation();st++;if(st>=T.length)return end();show()}},true);
{const _g=go;go=function(v){if(lockOn()&&v!=='clanes'){lockHint();return go('clanes')}_g.apply(this,arguments);if(v==='clanes')load();if(st===1&&v==='clanes'){st=2;setTimeout(show,350)}}}
let seenAt=0;setInterval(()=>{try{chatSync();chatTick()}catch(x){}const m=me(),busy=document.getElementById('msgov')||document.getElementById('lgov')||document.getElementById('alov');if(box)box.style.display=busy?'none':'';if(m&&S._lgSeen&&!seenAt)seenAt=Date.now();if(m&&CL.uid!==m&&typeof FB!=='undefined'&&FB&&FB.db){CL.my=undefined;CL.ok=0;load()}if(m&&st===-2&&!dn()&&dd()&&S.v==='home'&&!document.getElementById('tutbox')&&!busy&&seenAt&&Date.now()-seenAt>1500&&CL.my!==undefined&&CL.my!==null){st=0;show()}},1500);

/* ===== Chat del clan: todos los miembros escriben; contador de mensajes nuevos junto a «Chat» ===== */
const seenK=()=>'clchat_'+(me()||'x')+'_'+(CL.chat.id||'');
const getSeen=()=>{try{const v=localStorage.getItem(seenK());return v===null?null:+v}catch(x){return 0}};
const setSeen=v=>{try{localStorage.setItem(seenK(),String(v))}catch(x){}};
const chatOpen=()=>S.v==='clanes'&&CL.tab==='chat'&&!document.hidden;
function unread(){const ch=CL.chat,s=getSeen();if(s===null||!ch.id)return 0;return ch.msgs.filter(m=>m.u!==me()&&(+m.ts||0)>s).length}
function bdH(){const n=unread();return `<b class="cn-bd" data-clbd style="${n?'':'display:none'}">${n>99?'99+':n}</b>`}
function badge(){const n=unread();document.querySelectorAll('[data-clbd]').forEach(b=>{b.textContent=n>99?'99+':n;b.style.display=n?'':'none'})}
function chatSeen(){const ch=CL.chat;if(!ch.id)return;const l=ch.msgs.length?Math.max(...ch.msgs.map(m=>+m.ts||0)):0;setSeen(Math.max(l,getSeen()||0));badge()}
function chatTick(){const el=document.getElementById('clmsgs');if(el&&!el.dataset.s&&CL.chat.ok){el.scrollTop=el.scrollHeight;el.dataset.s='1'}if(chatOpen()&&CL.chat.ok)chatSeen()}
const fmtT=ts=>{const d=new Date(+ts||0),z=n=>String(n).padStart(2,'0'),h=z(d.getHours())+':'+z(d.getMinutes());return new Date().toDateString()===d.toDateString()?h:z(d.getDate())+'/'+z(d.getMonth()+1)+' '+h};
function msgsH(){const ch=CL.chat,c=CL.my;if(!c)return '';if(!ch.ok)return '<div class="mu" style="text-align:center;padding:30px 0">Cargando chat…</div>';
 if(!ch.msgs.length)return '<div class="mu" style="text-align:center;padding:30px 0">Aún no hay mensajes. ¡Escribe el primero! 👋</div>';
 const mod=role()==='l'||role()==='c';
 return ch.msgs.map(m=>{const mine=m.u===me(),r=(c.m&&c.m[m.u]&&c.m[m.u].r)||m.r,del=mine||mod;
  return `<div class="cn-m${mine?' me':''}" style="--rc:${RCOL[r]||'#94A3B8'}">${mine?'':`<b>${e(m.n||'?')}<span class="cn-rl">${RK[r]||''}</span></b>`}${e(m.t)}<small>${fmtT(m.ts)}${del?` · <a onclick="clChatDel('${m.id}')">borrar</a>`:''}</small></div>`}).join('')}
function chatV(c){const ch=CL.chat;
 if(ch.err)return '<div class="cn-card"><h3>💬 Chat del clan</h3><div class="mu">No se pudo abrir el chat. Falta publicar las reglas de Firebase para el chat de clanes.</div></div>';
 return `<div class="cn-card cn-chat"><h3>💬 Chat del clan <span class="mu" style="font-size:12px;font-weight:600">· ${c.ids.length} miembros pueden escribir</span></h3><div class="cn-msgs" id="clmsgs">${msgsH()}</div><div class="cn-cin"><input id="clin" class="alq" maxlength="${CL.cfg.chatLen}" placeholder="Escribe al clan…" autocomplete="off" value="${e(ch.txt)}" oninput="CL.chat.txt=this.value" onkeydown="if(event.key==='Enter'){event.preventDefault();clChatSend()}"><button class="btn" onclick="clChatSend()" aria-label="Enviar">➤</button></div></div>`}
window.clChatSend=async()=>{const ch=CL.chat,c=CL.my,m=me();if(!c||!m||ch.busy||!CL.cfg.chat)return;const x=String(ch.txt||'').trim().slice(0,CL.cfg.chatLen);if(!x)return;
 if(Date.now()-ch.last<1500){toast('Espera un momento antes de enviar otro mensaje.');return}
 ch.busy=1;ch.last=Date.now();const keep=ch.txt;
 try{await F().setDoc(F().doc(F().collection(DB(),'clanes',c.id,'chat')),{u:m,n:nm(),t:x,r:role(),ts:Date.now()});ch.txt='';const i=document.getElementById('clin');if(i){i.value='';i.focus()}}
 catch(er){toast(/permission/i.test(er.code||er.message)?'Falta publicar las reglas de Firebase para el chat del clan.':'No se pudo enviar el mensaje.');ch.txt=keep}
 ch.busy=0};
window.clChatDel=async id=>{const c=CL.my;if(!c||!confirm('¿Borrar este mensaje?'))return;try{await F().deleteDoc(F().doc(DB(),'clanes',c.id,'chat',id))}catch(er){toast('No se pudo borrar el mensaje.')}};
function chatStop(){const ch=CL.chat;if(ch.un){try{ch.un()}catch(x){}}ch.un=null;ch.id='';ch.msgs=[];ch.ok=0;ch.err=0;badge()}
function chatSync(){const ch=CL.chat,id=CL.my&&CL.my.id;
 if(!id||!me()||!CL.cfg.chat||typeof FB==='undefined'||!FB||!FB.db){if(ch.id||ch.un)chatStop();return}
 if(ch.id===id&&ch.un)return;if(ch.un||ch.id)chatStop();
 ch.id=id;if(getSeen()===null)setSeen(Date.now());
 try{ch.un=F().onSnapshot(F().query(F().collection(DB(),'clanes',id,'chat'),F().orderBy('ts','desc'),F().limit(50)),sn=>{const first=!ch.ok;ch.msgs=sn.docs.map(d=>({id:d.id,...d.data()})).reverse();ch.ok=1;ch.err=0;
   if(chatOpen()){chatSeen();const el=document.getElementById('clmsgs');if(el){const nb=el.scrollHeight-el.scrollTop-el.clientHeight<90;el.innerHTML=msgsH();if(nb||first)el.scrollTop=el.scrollHeight}else if(S.v==='clanes')R2()}else badge()},
  er=>{ch.err=1;ch.ok=0;if(S.v==='clanes'&&CL.tab==='chat')R2()})}catch(x){ch.err=1}}
{const st=document.createElement('style');st.textContent=`.cn-bd{min-width:20px;height:20px;padding:0 6px;border-radius:99px;background:#EF4444;color:#fff;font:900 11px/20px inherit;font-family:inherit;text-align:center;box-shadow:0 0 0 2px var(--cd),0 0 12px #EF4444aa;animation:cnbd 1.6s ease-in-out infinite}.clcard .cn-bd{margin-left:auto}
@keyframes cnbd{50%{transform:scale(1.18)}}
.cn-chat h3{margin:0 0 10px}.cn-msgs{display:flex;flex-direction:column;gap:8px;height:min(56vh,480px);overflow-y:auto;padding:4px 2px;scrollbar-width:thin}
.cn-m{max-width:82%;align-self:flex-start;padding:8px 12px;border-radius:16px 16px 16px 4px;background:color-mix(in srgb,var(--tx) 9%,var(--cd));font-size:14px;line-height:1.35;word-break:break-word}
.cn-m.me{align-self:flex-end;border-radius:16px 16px 4px 16px;background:color-mix(in srgb,var(--cc) 40%,var(--cd))}
.cn-m b{display:block;font-size:12px;margin-bottom:2px;color:var(--rc)}.cn-rl{font-weight:600;opacity:.7;margin-left:6px;font-size:10.5px}
.cn-m small{display:block;font-size:10.5px;opacity:.6;margin-top:3px;text-align:right}.cn-m small a{text-decoration:underline;cursor:pointer}
.cn-cin{display:flex;gap:8px;margin-top:10px;align-items:center}.cn-cin input{flex:1;min-width:0;margin:0}.cn-cin .btn{margin:0;width:auto;padding:12px 18px}`;document.head.appendChild(st)}

/* ===== Admin > Clan: ajustes del sistema + lista de clanes ===== */
const isAd=()=>{try{return !!isAdmin()}catch(x){return false}};
const MINS=()=>String(Math.round(CL.cfg.need/6)/10);
window.clAdmDirty=()=>{CL.admDirty=1};
window.clCfgSave=async(reset)=>{if(!isAd())return;const g=i=>{const x=document.getElementById(i);return x?x.value:''};
 let c;if(reset){c={...CCD,th:CCD.th.slice()}}else{const th=[0].concat(g('cla_th').split(',').map(z=>Math.floor(+z.trim()||0)));
  if(th.length!==7||th.some((z,i)=>i&&z<=th[i-1])){CL.admMsg='Pon 6 números crecientes separados por coma (niveles 2 al 7).';R2();return}
  c={on:+g('cla_on')?1:0,pts:Math.max(0,Math.floor(+g('cla_pts')||0)),cap:Math.max(1,Math.floor(+g('cla_cap')||1)),need:Math.max(0,Math.round((parseFloat(g('cla_need'))||0)*60)),maxm:Math.max(2,Math.floor(+g('cla_max')||2)),bonus:Math.max(0,Math.floor(+g('cla_bon')||0)),chat:+g('cla_chat')?1:0,chatLen:Math.max(20,Math.floor(+g('cla_clen')||200)),th}}
 CL.admMsg='Guardando…';R2();
 try{await F().setDoc(F().doc(DB(),'config','clanes'),{cfg:JSON.stringify(c),ts:Date.now(),by:me()},{merge:true});cfgApply(c);CL.admDirty=0;CL.admMsg=reset?'✓ Valores originales restaurados.':'✓ Guardado. Ya lo ven todos los usuarios.'}
 catch(x){CL.admMsg='Error: '+(/permission/i.test(x.code||x.message)?'sin permiso. Publica las reglas de Firestore para config/clanes.':(x.message||'no se pudo guardar'))}
 R2()};
window.clAdmLoad=async()=>{if(!isAd()||CL.admBusy)return;CL.admBusy=1;R2();
 try{const q=await F().getDocs(F().query(F().collection(DB(),'clanes'),F().orderBy('pts','desc'),F().limit(100)));CL.admList=q.docs.map(d=>({id:d.id,...d.data()}));CL.admErr=''}catch(x){CL.admErr=x.message||'No se pudo cargar la lista.';CL.admList=CL.admList||[]}
 CL.admBusy=0;R2()};
window.clAdmPts=async id=>{const c=(CL.admList||[]).find(x=>x.id===id);if(!c||!isAd())return;const v=prompt('Puntos nuevos para «'+c.n+'» (ahora tiene '+(c.pts||0)+'):',c.pts||0);if(v===null)return;const n=Math.max(0,Math.floor(+v));if(!isFinite(n)){return}
 try{await F().updateDoc(ref(id),{pts:n});c.pts=n;CL.admMsg2='✓ Puntos de «'+c.n+'» cambiados a '+n+'.'}catch(x){CL.admMsg2='Error: '+(/permission/i.test(x.code||x.message)?'las reglas de Firestore no permiten al admin editar clanes.':(x.message||'no se pudo'))}R2()};
window.clAdmDel=async id=>{const c=(CL.admList||[]).find(x=>x.id===id);if(!c||!isAd()||!confirm('¿Borrar el clan «'+c.n+'» para siempre? Sus miembros quedarán sin clan.'))return;
 try{await F().deleteDoc(ref(id));CL.admList=CL.admList.filter(x=>x.id!==id);CL.admMsg2='✓ Clan «'+c.n+'» borrado.'}catch(x){CL.admMsg2='Error: '+(/permission/i.test(x.code||x.message)?'las reglas de Firestore no permiten al admin borrar clanes.':(x.message||'no se pudo'))}R2()};
function clAdmV(){const c=CL.cfg,sl=CL.admList;
 const lbl=(a,b)=>`<label class="mu" style="margin-top:8px;display:block"><b>${a}</b>${b?`<br><span style="font-size:11.5px">${b}</span>`:''}</label>`;
 const rows=sl===undefined?'<div class="mu">Cargando clanes…</div>':sl.length?sl.map((x,i)=>`<div class="cn-cr" style="--cc:${cc(x.c)};grid-template-columns:auto auto 1fr"><span class="cn-pos">${i+1}</span>${emb(x,30,1)}<div class="cn-ci"><b>${e(x.n)}<span>${e(x.t)}</span></b><small>Nivel ${lvl(x.pts||0)} · ${(x.ids||[]).length} miembros · ${x.pts||0} pts · ${x.pub?'Público':'Privado'}</small><div style="display:flex;gap:6px;margin-top:6px"><button class="btn sm" style="margin:0" onclick="clAdmPts('${x.id}')">✏️ Puntos</button><button class="btn s sm" style="margin:0" onclick="clAdmDel('${x.id}')">🗑️ Borrar</button></div></div></div>`).join(''):'<div class="mu">Todavía no hay clanes.</div>';
 return `<div class="sec"><span>⚔️ Ajustes de clanes</span></div><div class="card"><div class="mu" style="margin:0 0 6px">Todo lo que cambies aquí se aplica a todos los usuarios al guardar.</div>
 ${lbl('Puntos de clan activados','Si lo pausas, los votos no suman puntos al clan.')}<select id="cla_on" class="alq" oninput="clAdmDirty()"><option value="1" ${c.on?'selected':''}>Sí</option><option value="0" ${c.on?'':'selected'}>No (pausar)</option></select>
 ${lbl('Puntos por votar una batalla','Lo que suma cada voto válido al clan y al aporte del miembro.')}<input id="cla_pts" class="alq" type="number" min="0" value="${c.pts}" oninput="clAdmDirty()">
 ${lbl('Votos por día que suman','Máximo de votos al día de cada miembro que cuentan para el clan.')}<input id="cla_cap" class="alq" type="number" min="1" value="${c.cap}" oninput="clAdmDirty()">
 ${lbl('Minutos en la votación para que cuente','0 = cuenta enseguida. Se aceptan decimales (ej. 1.5).')}<input id="cla_need" class="alq" type="number" min="0" step="0.5" value="${MINS()}" oninput="clAdmDirty()">
 ${lbl('Máximo de miembros por clan','')}<input id="cla_max" class="alq" type="number" min="2" value="${c.maxm}" oninput="clAdmDirty()">
 ${lbl('Puntos de bono por ganar una guerra','')}<input id="cla_bon" class="alq" type="number" min="0" value="${c.bonus}" oninput="clAdmDirty()">
${lbl('Chat del clan activado','Si lo pausas, la pestaña Chat desaparece para todos.')}<select id="cla_chat" class="alq" oninput="clAdmDirty()"><option value="1" ${c.chat?'selected':''}>Sí</option><option value="0" ${c.chat?'':'selected'}>No (pausar)</option></select>
 ${lbl('Máximo de letras por mensaje del chat','')}<input id="cla_clen" class="alq" type="number" min="20" value="${c.chatLen}" oninput="clAdmDirty()">
 ${lbl('Puntos necesarios para los niveles 2 al 7','6 números crecientes separados por coma.')}<input id="cla_th" class="alq" value="${c.th.slice(1).join(',')}" oninput="clAdmDirty()">
 <button class="btn" onclick="clCfgSave()">Guardar clanes</button><button class="btn s" onclick="if(confirm('¿Volver a los valores originales?'))clCfgSave(1)">Restaurar valores originales</button><div class="mu">${e(CL.admMsg||'')}</div>
 <div class="mu" style="font-size:11.5px;margin-top:6px">Nota: las reglas de Firestore también limitan cuántos puntos puede sumar un voto. Si subes mucho los puntos y falla, hay que ampliar ese límite en las reglas.</div></div>
 <div class="sec"><span>🛡️ Clanes creados${sl?' ('+sl.length+')':''}</span></div><div class="card"><button class="btn s" style="margin:0 0 8px" onclick="clAdmLoad()" ${CL.admBusy?'disabled':''}>${CL.admBusy?'Cargando…':'🔄 Actualizar lista'}</button>${CL.admErr?`<div class="mu">${e(CL.admErr)}</div>`:''}${CL.admMsg2?`<div class="mu" style="font-weight:800">${e(CL.admMsg2)}</div>`:''}<div class="cn-list">${rows}</div></div>`}
if(typeof ADM_TABS!=='undefined'&&!ADM_TABS.some(x=>x[0]==='clan'))ADM_TABS.splice(Math.max(0,ADM_TABS.length-1),0,['clan','⚔️ Clan']);
{const _av=adminV;adminV=function(){if(!isAd()||S.admTab!=='clan')return _av.apply(this,arguments);
 if(CL.admList===undefined&&!CL.admBusy)setTimeout(()=>window.clAdmLoad(),0);
 const w=S.admTab;S.admTab='cal';let h;try{h=_av.apply(this,arguments)}finally{S.admTab=w}
 const tp=document.createElement('template');tp.innerHTML=h;const kids=[...tp.content.children],i=kids.findIndex(k=>k.classList&&k.classList.contains('seg'));
 let head=kids.slice(0,i+1).map(k=>k.outerHTML).join('');const key='onclick="admTab(\'clan\')"';head=head.replace('class="on"','class=""').replace('class="" '+key,'class="on" '+key);
 return head+clAdmV()};try{VIEW.admin=adminV}catch(x){}}
setInterval(()=>{if(me()&&typeof FB!=='undefined'&&FB&&FB.db)cfgSync()},300000);

/* ===== TIENDA DEL CLAN: 8 diseños que se desbloquean con los puntos TOTALES del clan (no se gastan) ===== */
const SK=[
 {id:'sq',n:'Esquinas Cuadradas',r:'c',need:500,d:'Bordes rectos y sombras duras, estilo callejero.'},
 {id:'wall',n:'Pared de Grafiti',r:'c',need:1200,d:'Muro de ladrillo con manchas de aerosol y tarjetas pegadas.'},
 {id:'bub',n:'Tarjetas Burbuja',r:'r',need:2500,d:'Formas muy redondeadas y burbujas flotando de fondo.'},
 {id:'glass',n:'Cristal Esmerilado',r:'r',need:4000,d:'Tarjetas de vidrio sobre una aurora de colores en movimiento.'},
 {id:'bev',n:'Placas Biseladas',r:'e',need:6500,d:'Esquinas cortadas tipo armadura sobre un fondo metálico.'},
 {id:'neon',n:'Neón de Escenario',r:'e',need:9000,d:'Bordes que brillan, rejilla en movimiento y focos de escenario.'},
 {id:'fire',n:'Fuego de Guerra',r:'l',need:15000,d:'Brasas animadas y tarjetas con borde de llamas.'},
 {id:'throne',n:'Trono del Clan',r:'l',need:25000,d:'Oro y negro con marco real, corona y destellos.'}];
const RAR={c:['Común','#9CA3AF'],r:['Rara','#3B82F6'],e:['Épica','#A855F7'],l:['Legendaria','#F59E0B']};
const skOn=c=>{const s=c&&SK.find(x=>x.id===c.sk);return s&&(c.pts||0)>=s.need?s:null};
const skCls=c=>{const s=skOn(c);return s?' sk-'+s.id:''};
window.clSkin=id=>{const c=CL.my;if(!c||!can('desc'))return;const s=id?SK.find(x=>x.id===id):null;if(id&&(!s||(c.pts||0)<s.need))return;run(()=>F().updateDoc(ref(c.id),{sk:id||''}),id?'🎨 «'+s.n+'» equipado para todo el clan.':'Diseño quitado.')};
const fmt=n=>String(Math.max(0,Math.floor(+n||0))).replace(/\B(?=(\d{3})+(?!\d))/g,',');
const SKW={sq:['Tarjetas, botones y pestañas con esquinas rectas','Sombras duras del color de tu clan','Fondo de rayas diagonales'],
 wall:['Fondo de muro de ladrillo con manchas de aerosol','Tarjetas con borde punteado, como pegadas','Títulos estilo grafiti'],
 bub:['Todo con formas muy redondeadas, estilo burbuja','Fondo pastel con burbujas que flotan','Pestañas en forma de pastilla'],
 glass:['Tarjetas de vidrio con efecto desenfocado','Fondo de aurora que se mueve despacio','Bordes finos y brillantes'],
 bev:['Esquinas cortadas en diagonal en tarjetas y botones','Fondo metálico oscuro con textura','Franja del color del clan en cada tarjeta'],
 neon:['Bordes y títulos que brillan con el color del clan','Rejilla de fondo en movimiento y focos de escenario','Título con parpadeo de neón'],
 fire:['Tarjetas con el borde de arriba en llamas','Brasas que suben sin parar de fondo','Título con degradado de fuego'],
 throne:['Marco dorado doble en la página y en cada tarjeta','Corona y destello dorado en la cabecera','Títulos con letra elegante y degradado de oro']};
/* Maqueta fiel (usa el mismo CSS real del diseño) que se reduce con transform; sirve para la miniatura y para la vista grande */
const mock=(s,c)=>{const col=cc(c.c);return `<div class="cn cn-mock sk-${s.id}" style="--cc:${col}"><div class="cn-hero"><div class="cn-hh">${emb({lg:c.lg,c:c.c,pts:c.pts},40,1)}<div style="min-width:0"><h2 class="cn-nm">${e(c.n)}</h2><span class="cn-tg">${e(c.t)}</span></div></div><div class="cn-bar"><i style="width:64%"></i></div><div class="cn-st"><div><b>${fmt(c.pts)}</b><span>Puntos</span></div><div><b>${(c.ids||[]).length}</b><span>Miembros</span></div><div><b>#${pos(c)}</b><span>Ranking</span></div></div></div><div class="cn-tabs"><button class="on"><i>🏠</i>Resumen</button><button><i>🎨</i>Tienda</button><button><i>👥</i>Miembros</button></div><div class="cn-card"><h3>🏅 Los que más aportan</h3><div class="cn-mr" style="--rc:${col}"><div class="cn-av" style="background:${col}">1</div><div><b>Tú</b><div class="cn-mb"><i style="width:80%"></i></div></div></div><div class="cn-mr" style="--rc:${col}"><div class="cn-av" style="background:${col}">2</div><div><b>Compañero</b><div class="cn-mb"><i style="width:55%"></i></div></div></div></div></div>`};
let skSh=null;
window.clSkClose=()=>{if(skSh){skSh.remove();skSh=null}};
window.clSkOpen=id=>{const c=CL.my,s=SK.find(x=>x.id===id);if(!c||!s)return;clSkClose();skSh=document.createElement('div');skSh.id='clsk';skSh.className='clsk';skSh.onclick=ev=>{if(ev.target===skSh)clSkClose()};skSh.innerHTML=sheetH(s,c);document.body.appendChild(skSh)};
function sheetH(s,c){const p=c.pts||0,ok=p>=s.need,q=skOn(c),on=!!q&&q.id===s.id,mine=can('desc'),R=RAR[s.r],pct=Math.min(100,p/s.need*100);
 const pt=ok?`<div class="clsk-pt"><div class="big">🔓 Desbloqueado</div><div class="sm">Tu clan lo abrió al llegar a <b>${fmt(s.need)}</b> pts.</div></div>`
  :`<div class="clsk-pt"><div class="sm">Puntos que necesita el clan</div><div class="big">🔒 ${fmt(s.need)} pts</div><div class="cn-bar"><i style="width:${pct}%;background:${R[1]}"></i></div><div class="sm">Tu clan tiene <b>${fmt(p)}</b> · faltan <b>${fmt(s.need-p)}</b>. Cada voto válido de cualquier miembro suma ${PTS} pts.</div></div>`;
 const bt=ok?(mine?(on?`<button class="clsk-b s" onclick="clSkClose();clSkin('')">Quitar diseño</button>`:`<button class="clsk-b" onclick="clSkClose();clSkin('${s.id}')">Equipar para todo el clan</button>`):`<div class="sm" style="text-align:center">Pídele al líder o a un colíder que lo equipe.</div>`):'';
 return `<div class="clsk-c" style="--rc:${R[1]}"><button class="clsk-x" onclick="clSkClose()" aria-label="Cerrar">✕</button><div class="cn-mb2 big">${mock(s,c)}</div><div class="tp"><h3>${s.n}</h3><span class="cn-rr">${R[0]}</span>${on?'<span class="cn-ok">✅ Equipado</span>':''}</div><div class="sm">${s.d}</div><div class="clsk-w"><b>Qué cambia en la página</b><ul>${SKW[s.id].map(x=>`<li>${x}</li>`).join('')}</ul></div>${pt}${bt}<button class="clsk-b s" onclick="clSkClose()">Cerrar</button></div>`}
const RG={c:'Comunes',r:'Raras',e:'Épicas',l:'Legendarias'};
function shopV(c){const p=c.pts||0,eq=skOn(c),nx=SK.find(x=>x.need>p),pv=SK.filter(x=>x.need<=p).pop(),base=pv?pv.need:0,un=SK.filter(x=>p>=x.need).length;
 const head=`<div class="cn-card"><h3>🎨 Tienda del clan</h3><div class="cn-st"><div><b>${fmt(p)}</b><span>Puntos del clan</span></div><div><b>${un}/${SK.length}</b><span>Desbloqueados</span></div><div><b>${nx?fmt(nx.need-p):'✓'}</b><span>${nx?'Para el siguiente':'Todos listos'}</span></div></div>${nx?`<div style="display:grid;gap:6px"><div style="font-size:13px"><b>Siguiente:</b> ${nx.n} <span class="cn-rr" style="--rc:${RAR[nx.r][1]};margin-left:4px">${RAR[nx.r][0]}</span></div><div class="cn-bar" style="background:color-mix(in srgb,var(--tx) 12%,transparent)"><i style="width:${Math.min(100,(p-base)/(nx.need-base)*100)}%;background:${RAR[nx.r][1]}"></i></div></div>`:'<div class="mu">🏆 ¡Tu clan desbloqueó todos los diseños!</div>'}${eq?`<div class="mu" style="font-size:12.5px">Diseño equipado ahora: <b>${eq.n}</b></div>`:''}<div class="cn-how"><span><i>1</i>Los miembros votan y suman puntos al clan</span><span><i>2</i>Con los puntos de todos se desbloquean los diseños</span><span><i>3</i>${can('desc')?'Tú (líder o colíder) eliges cuál equipar para todos':'El líder o un colíder elige cuál equipar para todos'}</span></div><div class="mu" style="font-size:12px">Los puntos no se gastan. Toca un diseño para verlo en grande.</div></div>`;
 const row=s=>{const ok=p>=s.need,on=!!eq&&eq.id===s.id,R=RAR[s.r],pct=Math.min(100,p/s.need*100);
  return `<div class="cn-sr${s.r==='l'?' l':''}" role="button" tabindex="0" style="--rc:${R[1]}" onclick="clSkOpen('${s.id}')"><div class="cn-mb2">${mock(s,c)}${ok?'':'<span class="cn-lkb">🔒</span>'}</div><div class="nf"><b>${s.n}</b><div class="ch"><span class="cn-rr">${R[0]}</span>${on?'<span class="cn-ok">✅ Equipado</span>':ok?'<span class="cn-ok">🔓 Desbloqueado</span>':''}</div>${ok?`<div class="sm">Se abrió con ${fmt(s.need)} pts</div>`:`<div class="cn-pt">🔒 ${fmt(s.need)} pts</div><div class="cn-bar" style="background:color-mix(in srgb,var(--tx) 12%,transparent)"><i style="width:${pct}%;background:${R[1]}"></i></div><div class="sm">Faltan ${fmt(s.need-p)}</div>`}</div></div>`};
 const grp=k=>{const L=SK.filter(x=>x.r===k);return `<div class="cn-sg"><b style="color:${RAR[k][1]}">${RG[k]}</b><span>${fmt(L[0].need)} – ${fmt(L[L.length-1].need)} pts</span></div><div class="cn-sl">${L.map(row).join('')}</div>`};
 return head+['c','r','e','l'].map(grp).join('')}
const css2=document.createElement('style');css2.textContent=`
.cn-rr{font-size:11px;font-weight:900;padding:3px 10px;border-radius:99px;color:#111;background:var(--rc,#9CA3AF);white-space:nowrap}.cn-ok{font-weight:800;font-size:12.5px}
.cn-how{display:grid;gap:7px}.cn-how span{display:flex;gap:9px;align-items:center;font-size:12.5px;line-height:1.35}.cn-how i{flex:none;width:21px;height:21px;border-radius:50%;display:grid;place-items:center;background:var(--cc);color:#111;font-style:normal;font-weight:900;font-size:11px}
.cn-sg{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin:8px 2px 0}.cn-sg b{font-size:15px;font-weight:900}.cn-sg span{font-size:12px;color:var(--mu)}
.cn-sl{display:grid;gap:10px}@media (min-width:760px){.cn-sl{grid-template-columns:1fr 1fr}}
.cn-sr{--rc:#9CA3AF;display:grid;grid-template-columns:auto 1fr;gap:12px;align-items:center;padding:10px;border-radius:18px;background:var(--cd);border:1.5px solid color-mix(in srgb,var(--rc) 55%,var(--bd));cursor:pointer;min-width:0}
.cn-sr.l{box-shadow:0 0 0 1px color-mix(in srgb,var(--rc) 35%,transparent),0 10px 26px -14px var(--rc)}
.cn-sr .nf{display:grid;gap:6px;min-width:0}.cn-sr .nf b{font-size:15px;line-height:1.2}.cn-sr .ch{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.cn-pt{font-size:17px;font-weight:900}.cn-sr .cn-bar{height:6px}.sm{font-size:12.5px;line-height:1.45;color:var(--mu)}
.cn-mb2{position:relative;flex:none;width:132px;height:100px;overflow:hidden;border-radius:12px;border:1px solid var(--bd);pointer-events:none}
.cn-lkb{position:absolute;right:6px;top:6px;z-index:2;width:24px;height:24px;border-radius:50%;display:grid;place-items:center;background:rgba(0,0,0,.7);font-size:12px}
.cn-mb2 .cn.cn-mock{box-sizing:border-box;width:380px;max-width:none;margin:0;padding:12px;min-height:0;display:grid;gap:10px;align-content:start;border-radius:0;transform-origin:0 0;transform:scale(.347)}
.cn-mb2 .cn-mock .cn-tabs{flex-direction:row;overflow:hidden}.cn-mb2 .cn-mock .cn-tabs button{width:auto;flex:1 0 auto;justify-content:center}
.cn-mb2.big{width:312px;height:372px;justify-self:center;border-radius:16px}.cn-mb2.big .cn.cn-mock{transform:scale(.82)}
.clsk{position:fixed;inset:0;z-index:99990;display:flex;align-items:flex-end;justify-content:center;background:rgba(5,5,12,.68)}@media (min-width:760px){.clsk{align-items:center}}
.clsk-c{--rc:#9CA3AF;position:relative;width:100%;max-width:460px;max-height:92vh;overflow:auto;display:grid;gap:12px;padding:16px 16px calc(16px + env(safe-area-inset-bottom,0px));border-radius:24px 24px 0 0;background:#14151f;color:#F5F7FC;border:1.5px solid color-mix(in srgb,var(--rc) 60%,transparent);box-shadow:0 -10px 50px rgba(0,0,0,.6)}@media (min-width:760px){.clsk-c{border-radius:24px}}
.clsk-c .sm{color:#C9CFE0}.clsk-c .tp{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.clsk-c h3{margin:0;font-size:20px;flex:1;min-width:0}
.clsk-x{position:absolute;right:12px;top:12px;z-index:3;width:34px;height:34px;border-radius:50%;border:0;background:rgba(0,0,0,.65);color:#fff;font-size:16px;cursor:pointer}
.clsk-w{display:grid;gap:6px;padding:12px;border-radius:14px;background:rgba(255,255,255,.06)}.clsk-w b{font-size:13px}.clsk-w ul{margin:0;padding-left:18px;font-size:13px;line-height:1.55;color:#D5DAE8}
.clsk-pt{display:grid;gap:8px;padding:12px;border-radius:14px;background:color-mix(in srgb,var(--rc) 14%,#14151f);border:1px solid color-mix(in srgb,var(--rc) 45%,transparent)}.clsk-pt .big{font-size:22px;font-weight:900}
.clsk-b{width:100%;padding:13px;border:0;border-radius:12px;font:800 15px inherit;font-family:inherit;cursor:pointer;background:var(--rc);color:#111}.clsk-b.s{background:rgba(255,255,255,.1);color:#fff}
/* ---- COMUNES ---- */
.cn.sk-sq{padding:14px;min-height:60vh;background:repeating-linear-gradient(135deg,transparent 0 14px,color-mix(in srgb,var(--cc) 9%,transparent) 14px 16px)}
.sk-sq .cn-hero,.sk-sq .cn-card,.sk-sq .cn-tabs,.sk-sq .cn-tabs button,.sk-sq .cn-cr,.sk-sq .cn-mr,.sk-sq .cn-tip,.sk-sq .cn-st div,.sk-sq .cn-ib,.sk-sq .cn-pk,.sk-sq .cn-pv,.sk-sq .cn-lg button{border-radius:2px}
.sk-sq .cn-hero,.sk-sq .cn-card,.sk-sq .cn-tabs,.sk-sq .cn-cr{border:2px solid var(--tx);box-shadow:5px 5px 0 var(--cc)}
.sk-sq .cn-nm,.sk-sq .cn-card h3{text-transform:uppercase;letter-spacing:.06em}.sk-sq .cn-tabs button.on{background:var(--cc);color:#111;box-shadow:none}
.cn.sk-wall{--cd:rgba(26,18,15,.92);--bd:rgba(255,255,255,.13);--tx:#F4EEE8;--mu:#BDB1A6;color:var(--tx);padding:14px;min-height:60vh;border-radius:18px;background-color:#35231c;
 background-image:radial-gradient(circle at 12% 10%,color-mix(in srgb,var(--cc) 45%,transparent) 0 6%,transparent 22%),radial-gradient(circle at 90% 34%,rgba(34,211,238,.32) 0 5%,transparent 20%),radial-gradient(circle at 20% 84%,rgba(244,114,182,.32) 0 6%,transparent 22%),url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='40'%3E%3Cpath d='M0 1h64M0 21h64M0 41h64M32 1v20M0 21v20M64 21v20' fill='none' stroke='rgba(0,0,0,.42)' stroke-width='2'/%3E%3C/svg%3E");background-size:auto,auto,auto,64px 40px}
.sk-wall .cn-hero,.sk-wall .cn-card,.sk-wall .cn-cr,.sk-wall .cn-mr,.sk-wall .cn-tip{border-radius:6px;border:2px dashed color-mix(in srgb,var(--cc) 60%,transparent);box-shadow:0 9px 18px -8px #000}
.sk-wall .cn-main>.cn-card:nth-child(odd){transform:rotate(-.4deg)}.sk-wall .cn-main>.cn-card:nth-child(even){transform:rotate(.5deg)}
.sk-wall .cn-nm,.sk-wall .cn-card h3{font-family:Impact,"Arial Black",sans-serif;text-transform:uppercase;letter-spacing:.04em}.sk-wall .cn-nm{text-shadow:3px 3px 0 var(--cc)}
.sk-wall .cn-tabs{border-radius:6px;border:2px dashed color-mix(in srgb,var(--cc) 50%,transparent)}.sk-wall .cn-tabs button,.sk-wall .cn-ib,.sk-wall .cn-pk{border-radius:5px}
/* ---- RARAS ---- */
.cn.sk-bub{--cd:rgba(255,255,255,.9);--bd:rgba(120,90,200,.2);--tx:#241a45;--mu:#6d6490;color:var(--tx);padding:14px;min-height:60vh;border-radius:34px;
 background:radial-gradient(circle at 10% 12%,rgba(255,255,255,.9) 0 3.5%,transparent 3.6%),radial-gradient(circle at 86% 20%,rgba(255,255,255,.75) 0 5%,transparent 5.1%),radial-gradient(circle at 70% 78%,rgba(255,255,255,.7) 0 4%,transparent 4.1%),radial-gradient(circle at 22% 66%,rgba(255,255,255,.6) 0 6%,transparent 6.1%),linear-gradient(160deg,color-mix(in srgb,var(--cc) 45%,#fff),#c4b5fd 55%,#a5f3fc);animation:cnBub 14s ease-in-out infinite alternate}
@keyframes cnBub{to{background-position:0 -26px,0 20px,0 -16px,0 24px,0 0}}
.sk-bub .cn-hero{border-radius:38px;border:0;background:linear-gradient(150deg,color-mix(in srgb,var(--cc) 82%,#fff),color-mix(in srgb,var(--cc) 40%,#312e81));box-shadow:0 16px 30px -14px color-mix(in srgb,var(--cc) 70%,#000),inset 0 3px 0 rgba(255,255,255,.55)}
.sk-bub .cn-card,.sk-bub .cn-tip{border-radius:34px;padding:20px;border:0;box-shadow:0 14px 28px -14px color-mix(in srgb,var(--cc) 65%,#000),inset 0 2px 0 #fff}
.sk-bub .cn-tabs{border-radius:99px;border:0;box-shadow:0 10px 22px -12px color-mix(in srgb,var(--cc) 65%,#000)}.sk-bub .cn-tabs button,.sk-bub .cn-ib,.sk-bub .cn-bar,.sk-bub .cn-bar i{border-radius:99px}
.sk-bub .cn-cr,.sk-bub .cn-mr,.sk-bub .cn-pk{border-radius:28px}.sk-bub .cn-st div{border-radius:22px}
.cn.sk-glass{--cd:rgba(255,255,255,.1);--bd:rgba(255,255,255,.24);--tx:#F5F7FC;--mu:#C7CEE3;color:var(--tx);padding:14px;min-height:60vh;border-radius:26px;background:radial-gradient(60% 50% at 15% 10%,color-mix(in srgb,var(--cc) 75%,transparent),transparent 70%),radial-gradient(55% 45% at 90% 30%,rgba(139,92,246,.65),transparent 70%),radial-gradient(60% 50% at 40% 100%,rgba(34,211,238,.55),transparent 70%),#0b1020;background-size:150% 150%;animation:cnAur 18s ease-in-out infinite alternate}
@keyframes cnAur{to{background-position:100% 60%}}
.sk-glass .cn-card,.sk-glass .cn-tabs,.sk-glass .cn-cr,.sk-glass .cn-mr,.sk-glass .cn-tip{border-radius:22px;background:rgba(255,255,255,.1);-webkit-backdrop-filter:blur(16px) saturate(1.5);backdrop-filter:blur(16px) saturate(1.5);border:1px solid rgba(255,255,255,.28);box-shadow:0 10px 30px -12px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.35)}
.sk-glass .cn-hero{border-radius:26px;background:linear-gradient(135deg,rgba(255,255,255,.24),rgba(255,255,255,.06));-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px);border:1px solid rgba(255,255,255,.35);box-shadow:inset 0 1px 0 rgba(255,255,255,.45)}
.sk-glass .cn-tabs button.on{background:rgba(255,255,255,.2)}
/* ---- ÉPICAS ---- */
.cn.sk-bev{--cd:#161a24;--bd:rgba(160,180,210,.24);--tx:#EAF0FA;--mu:#9FB0C8;color:var(--tx);padding:14px;min-height:60vh;background:repeating-linear-gradient(45deg,rgba(255,255,255,.035) 0 2px,transparent 2px 7px),linear-gradient(180deg,#0e1118,#1a1f2b 60%,#0e1118)}
.sk-bev .cn-hero,.sk-bev .cn-card{border:0;border-radius:0;clip-path:polygon(18px 0,100% 0,100% calc(100% - 18px),calc(100% - 18px) 100%,0 100% ,0 18px);box-shadow:inset 4px 0 0 var(--cc),inset 0 0 0 1px color-mix(in srgb,var(--cc) 55%,transparent)}
.sk-bev .cn-card{background:linear-gradient(135deg,#1d2230,#141822)}.sk-bev .cn-hero{background:linear-gradient(135deg,color-mix(in srgb,var(--cc) 42%,#10131b),#10131b)}
.sk-bev .cn-tabs,.sk-bev .cn-cr,.sk-bev .cn-mr,.sk-bev .cn-tip{border:0;border-radius:0;clip-path:polygon(10px 0,100% 0,100% calc(100% - 10px),calc(100% - 10px) 100%,0 100%,0 10px);box-shadow:inset 0 0 0 1px var(--bd)}
.sk-bev .cn-tabs button,.sk-bev .cn-ib,.sk-bev .cn-pk{border-radius:0;clip-path:polygon(7px 0,100% 0,100% calc(100% - 7px),calc(100% - 7px) 100%,0 100%,0 7px)}.sk-bev .cn-st div{border-radius:0}
.cn.sk-neon{--cd:rgba(10,10,22,.88);--bd:color-mix(in srgb,var(--cc) 50%,transparent);--tx:#F5F7FC;--mu:#AEB6CE;color:var(--tx);padding:14px;min-height:60vh;border-radius:20px;
 background:radial-gradient(70% 38% at 12% 0,color-mix(in srgb,var(--cc) 55%,transparent),transparent 70%),radial-gradient(70% 38% at 88% 0,rgba(168,85,247,.5),transparent 70%),linear-gradient(rgba(255,255,255,.05) 1px,transparent 1px) 0 0/38px 38px,linear-gradient(90deg,rgba(255,255,255,.05) 1px,transparent 1px) 0 0/38px 38px,#05050d;animation:cnGrid 6s linear infinite}
@keyframes cnGrid{to{background-position:0 0,0 0,0 38px,38px 0,0 0}}
.sk-neon .cn-hero,.sk-neon .cn-card,.sk-neon .cn-cr,.sk-neon .cn-mr,.sk-neon .cn-tip,.sk-neon .cn-tabs{border:1.5px solid var(--cc);border-radius:16px;box-shadow:0 0 0 1px rgba(0,0,0,.6),0 0 14px -2px var(--cc),inset 0 0 18px -8px var(--cc)}
.sk-neon .cn-hero{background:linear-gradient(160deg,color-mix(in srgb,var(--cc) 22%,#080814),#05050d)}
.sk-neon .cn-nm{text-shadow:0 0 6px #fff,0 0 14px var(--cc),0 0 28px var(--cc);animation:cnFl 5s infinite}.sk-neon .cn-card h3{text-shadow:0 0 10px var(--cc)}
.sk-neon .cn-tabs button.on{box-shadow:inset 0 0 0 1.5px var(--cc),0 0 14px var(--cc)}
@keyframes cnFl{0%,92%,100%{opacity:1}94%{opacity:.55}96%{opacity:1}98%{opacity:.7}}
/* ---- LEGENDARIAS ---- */
.cn.sk-fire{--cd:rgba(26,12,8,.92);--bd:rgba(255,122,26,.32);--tx:#FFF3E8;--mu:#E0B9A0;color:var(--tx);padding:14px;min-height:60vh;border-radius:18px;
 background:radial-gradient(circle,rgba(255,170,60,.9) 0 1.4px,transparent 2px) 0 0/90px 120px,radial-gradient(circle,rgba(255,110,30,.85) 0 1.2px,transparent 2px) 30px 40px/70px 90px,radial-gradient(circle,rgba(255,210,90,.8) 0 1px,transparent 2px) 55px 70px/120px 150px,linear-gradient(0deg,rgba(255,69,0,.5),transparent 38%),linear-gradient(180deg,#0d0504,#220a05 70%,#3a0e04);animation:cnEmb 7s linear infinite}
@keyframes cnEmb{to{background-position:0 -120px,30px -50px,55px -80px,0 0,0 0}}
.sk-fire .cn-hero,.sk-fire .cn-card{border:0;border-radius:0;clip-path:polygon(0 9px,4% 0,8% 9px,12% 0,16% 9px,20% 0,24% 9px,28% 0,32% 9px,36% 0,40% 9px,44% 0,48% 9px,52% 0,56% 9px,60% 0,64% 9px,68% 0,72% 9px,76% 0,80% 9px,84% 0,88% 9px,92% 0,96% 9px,100% 0,100% 100%,0 100%);padding-top:22px;animation:cnBurn 3s ease-in-out infinite alternate}
.sk-fire .cn-card{background:linear-gradient(180deg,rgba(255,140,30,.95),rgba(255,80,0,0) 16px),linear-gradient(0deg,rgba(255,90,0,.24),transparent 38%),var(--cd);box-shadow:inset 0 -2px 0 #ff5a00,inset 2px 0 0 #7a2a0a,inset -2px 0 0 #7a2a0a}
.sk-fire .cn-hero{background:linear-gradient(180deg,rgba(255,140,30,.95),rgba(255,80,0,0) 16px),radial-gradient(120% 90% at 0 0,rgba(220,38,38,.55),transparent 70%),linear-gradient(160deg,#3a0e04,#120504);box-shadow:inset 0 -2px 0 #ff5a00}
.sk-fire .cn-cr,.sk-fire .cn-mr,.sk-fire .cn-tip,.sk-fire .cn-tabs{border-radius:10px;border:1px solid rgba(255,122,26,.5)}
.sk-fire .cn-nm{background:linear-gradient(0deg,#ff3d00,#ffd54a);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 0 6px rgba(255,90,0,.7))}.sk-fire .cn-tabs button.on{background:linear-gradient(0deg,#b91c1c,#f97316);color:#fff}
@keyframes cnBurn{to{filter:brightness(1.14)}}
.cn.sk-throne{--cd:#14110a;--bd:rgba(212,175,55,.38);--tx:#FBF3DC;--mu:#CDBB8A;color:var(--tx);padding:18px;min-height:60vh;border-radius:14px;background:radial-gradient(60% 30% at 50% 0,rgba(255,215,100,.28),transparent 70%),radial-gradient(circle,rgba(255,224,130,.55) 0 1px,transparent 1.5px) 0 0/46px 46px,repeating-linear-gradient(45deg,rgba(212,175,55,.05) 0 1px,transparent 1px 12px),#0a0805;box-shadow:inset 0 0 0 2px #0a0805,inset 0 0 0 3px rgba(212,175,55,.75),inset 0 0 0 7px #0a0805,inset 0 0 0 8px rgba(212,175,55,.35)}
.sk-throne .cn-card,.sk-throne .cn-cr,.sk-throne .cn-mr,.sk-throne .cn-tabs,.sk-throne .cn-tip{border:2px solid transparent;border-radius:6px;background:linear-gradient(#14110a,#1b160b) padding-box,linear-gradient(135deg,#f7e08a,#a67c1a 40%,#fff2b0 55%,#a67c1a) border-box;box-shadow:inset 0 0 0 4px #14110a,inset 0 0 0 5px rgba(212,175,55,.45)}
.sk-throne .cn-hero{border:2px solid transparent;border-radius:8px;background-image:radial-gradient(120% 90% at 0 0,color-mix(in srgb,var(--cc) 40%,#000),transparent 70%),linear-gradient(160deg,#241b08,#0e0a03),linear-gradient(135deg,#f7e08a,#a67c1a 40%,#fff2b0 55%,#a67c1a);background-origin:padding-box,padding-box,border-box;background-clip:padding-box,padding-box,border-box;box-shadow:0 14px 34px -16px rgba(255,200,60,.55)}
.sk-throne .cn-hero::before{content:"👑";position:absolute;right:14px;top:8px;font-size:30px;transform:rotate(12deg);filter:drop-shadow(0 0 8px rgba(255,200,60,.9))}
.sk-throne .cn-hero::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(110deg,transparent 35%,rgba(255,240,170,.28) 50%,transparent 65%);background-size:250% 100%;animation:cnShim 4s linear infinite}
@keyframes cnShim{from{background-position:150% 0}to{background-position:-100% 0}}
.sk-throne .cn-nm,.sk-throne .cn-card h3{font-family:Georgia,"Times New Roman",serif;letter-spacing:.03em}.sk-throne .cn-nm{background:linear-gradient(180deg,#fff2b0,#d4af37);-webkit-background-clip:text;background-clip:text;color:transparent}
.sk-throne .cn-tabs button.on{background:linear-gradient(135deg,#f7e08a,#b8860b);color:#1a1204;box-shadow:none}
@media (prefers-reduced-motion:reduce){.cn.sk-bub,.cn.sk-glass,.cn.sk-neon,.cn.sk-fire,.sk-neon .cn-nm,.sk-fire .cn-hero,.sk-fire .cn-card,.sk-throne .cn-hero::after{animation:none}}
/* ---- tutorial obligatorio ---- */
#clforce,#cldup{position:fixed;inset:0;z-index:100000;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(5,5,12,.6)}
.clf-card{width:100%;max-width:380px;display:grid;gap:10px;padding:18px;border-radius:20px;background:#1B170B;color:#F5F7FC;border:2px solid #F97316;box-shadow:0 16px 60px #000;animation:clfIn .25s ease-out}
@keyframes clfIn{from{opacity:0;transform:translateY(10px) scale(.96)}}
.clf-dots{display:flex;gap:6px}.clf-dots i{width:22px;height:5px;border-radius:5px;background:rgba(255,255,255,.2)}.clf-dots i.on{background:#F97316}
.clf-t{font-size:18px}.clf-card p{margin:0;font-size:14px;line-height:1.5;color:#E6E9F2}
.clf-card button.dp{background:#2A2312;color:#F5F7FC;border:1.5px solid #F97316;text-align:left;font-weight:600;font-size:14px;line-height:1.45}
.clf-card button{width:100%;padding:13px;border:0;border-radius:12px;background:#F97316;color:#fff;font:800 15px inherit;font-family:inherit;cursor:pointer}
.clcard.clf-hl{position:relative;z-index:100001;animation:clfPulse 1.4s ease-in-out infinite}@keyframes clfPulse{50%{box-shadow:0 0 0 4px #F97316,0 0 30px #F97316}}
`;document.head.appendChild(css2);

/* ===== Tutorial obligatorio + bloqueo hasta estar en un clan (solo si la carga de clanes salió bien y no eres admin) ===== */
const FK=()=>'clForce1_'+(me()||'');let fMem=0,okAt=0,fb=null,fs=0,hintAt=0;
const forced=()=>{if(fMem)return true;try{return localStorage.getItem(FK())==='1'}catch(x){return false}};
function lockOn(){return !document.getElementById('galaov')&&!!(S.me&&CL.ok&&CL.my===null&&forced()&&!isAd())}
const lockHint=()=>{if(Date.now()-hintAt<2500)return;hintAt=Date.now();toast('Primero crea un clan o únete a uno ⚔️')};
const lockNote=()=>`<div class="cn-tip" style="border-color:#F97316"><i>🔒</i><div><b>Crea un clan o únete a uno para seguir.</b> Hasta entonces no puedes salir de esta pantalla. Los clanes públicos te aceptan al instante; si pides entrar a uno privado, sigues aquí hasta que te acepten.</div></div>`;
const busyOv=()=>{const o=document.getElementById('ov');if(o&&o.children.length)return true;return ['msgov','lgov','alov','lkov','donov','sorov','abov','impov','banov','mntov','tutbox','clbox','galaov','premov'].some(i=>document.getElementById(i))};
const FT=[['⚔️ ¡Llegaron los Clanes!','Te bajé hasta aquí: la tarjeta brillante de arriba es la de Clanes. Un clan es un equipo de hasta {M} personas que sube de nivel votando, compite en guerras de viernes a lunes y desbloquea diseños exclusivos en su Tienda.','Siguiente'],['📈 Cómo funciona','Cada voto tuyo le da puntos al clan, siempre que pases {N} en esa votación. Con los puntos de todos el clan sube de nivel y desbloquea recompensas.','Siguiente'],['🛡️ Crea uno o únete','Para seguir usando la página tienes que estar en un clan. Crea el tuyo con nombre, logo y color, o únete a uno público al instante.','Ir a Clanes']];
function fClose(){if(fb)fb.remove();fb=null;document.querySelectorAll('.clf-hl').forEach(x=>x.classList.remove('clf-hl'))}
function fShow(){if(!fb){fb=document.createElement('div');fb.id='clforce';document.body.appendChild(fb)}const t=FT[fs];fb.innerHTML=`<div class="clf-card"><div class="clf-dots">${FT.map((_,i)=>`<i class="${i===fs?'on':''}"></i>`).join('')}</div><b class="clf-t">${t[0]}</b><p>${t[1].replace('{M}',MAXM).replace('{N}',nmt())}</p><button data-clf="1">${t[2]}</button></div>`;
 if(fs===0){const cd=document.querySelector('.clcard');if(cd){cd.classList.add('clf-hl');window.scrollTo({top:Math.max(0,cd.getBoundingClientRect().top+window.scrollY-90),behavior:'smooth'})}}}
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('#clforce [data-clf]');if(!b)return;ev.stopPropagation();if(fs<FT.length-1){fs++;fShow();return}
 fMem=1;try{localStorage.setItem(FK(),'1');localStorage.setItem('clanTut1_'+me(),'1')}catch(x){}fClose();go('clanes')},true);
/* ===== Aviso de diseños nuevos desbloqueados ===== */
function skNote(){const c=CL.my;if(!c)return;const k='clSk_'+c.id+'_'+me(),n=SK.filter(s=>(c.pts||0)>=s.need).length;let o;try{o=localStorage.getItem(k)}catch(x){return}
 if(o===null){try{localStorage.setItem(k,n)}catch(x){}if(n)toast('🎨 ¡La Tienda del clan ya tiene '+n+' diseño'+(n>1?'s':'')+' desbloqueado'+(n>1?'s':'')+'!');return}
 if(n>+o){toast('🎉 ¡Tu clan desbloqueó un diseño nuevo en la Tienda!');try{localStorage.setItem(k,n)}catch(x){}}}
/* ===== Si ya estás en 2 o más clanes: eliges cuál conservar y sales de los demás (no se puede cerrar) ===== */
let dp=null;
function dupShow(){const ds=CL.dups;if(!ds){if(dp){dp.remove();dp=null}return}if(!dp){dp=document.createElement('div');dp.id='cldup';document.body.appendChild(dp)}const m=me();
 dp.innerHTML=`<div class="clf-card"><b class="clf-t">⚠️ Estás en ${ds.length} clanes a la vez</b><p>Solo se puede estar en un clan. Elige el que quieres conservar y saldrás automáticamente de los demás.</p>${ds.map(d=>{const mm=(d.m&&d.m[m])||{};return `<button class="dp" data-dup="${d.id}"><b>${e(d.n)}</b> [${e(d.t)}]<br>${RK[mm.r||'m']} · ${(d.ids||[]).length} miembros · ${fmt(d.pts)} pts del clan · tus aportes: ${fmt(mm.p)}</button>`}).join('')}</div>`}
document.addEventListener('click',async ev=>{const b=ev.target.closest&&ev.target.closest('#cldup [data-dup]');if(!b)return;ev.stopPropagation();const ds=CL.dups;if(!ds||CL.dupBusy)return;const keep=ds.find(d=>d.id===b.getAttribute('data-dup')),out=ds.filter(d=>d!==keep);if(!keep)return;
 if(!confirm('¿Quedarte en «'+keep.n+'»? Saldrás de: '+out.map(d=>'«'+d.n+'»').join(', ')+'.'))return;
 CL.dupBusy=1;try{for(const d of out)await leaveOne(d);toast('Listo: ahora solo estás en «'+keep.n+'».')}catch(x){toast('No se pudo salir de uno de los clanes. Inténtalo otra vez.')}
 CL.dupBusy=0;CL.dups=null;try{await load()}catch(x){}dupShow()},true);
setInterval(()=>{try{if(!S.me){fClose();return}if(CL.ok&&!okAt)okAt=Date.now();if(!CL.ok)okAt=0;const busy=busyOv(),lk=lockOn();if(CL.dups&&!CL.dupBusy&&!busy)dupShow();if(dp){if(!CL.dups)dupShow();else dp.style.display=busy?'none':''}
 if(fb){fb.style.display=busy?'none':'';const cd=document.querySelector('.clcard');if(cd&&!cd.classList.contains('clf-hl'))cd.classList.add('clf-hl')}
 if(lk&&S.v!=='clanes'&&!busy)go('clanes');
 if(!fb&&!lk&&!forced()&&CL.ok&&CL.my===null&&!isAd()&&okAt&&Date.now()-okAt>2500&&S.v==='home'&&!busy&&document.querySelector('.clcard')){fs=0;fShow()}
 if(fb&&(CL.my||S.v!=='home'||isAd()))fClose();
 if(CL.my&&!busy)skNote()}catch(x){}},700);

/* ===== Mejores aportadores de la guerra (los 2 clanes juntos) + clan en la tarjeta de perfil ===== */
function warTop(w,c){const o=CL.wo,rows=[];
 Object.entries(w.w||{}).forEach(([u,v])=>{if(!(v>0))return;const cl=c.m&&c.m[u]?c:(o&&o.m&&o.m[u]?o:null);if(cl)rows.push({u,v,n:cl.m[u].u||'?',t:cl.t||'',col:cc(cl.c),mine:cl===c})});
 rows.sort((a,b)=>b.v-a.v);const t=rows.slice(0,5);if(!t.length)return '';const mx=Math.max(1,t[0].v),me0=me(),md=['🥇','🥈','🥉','4','5'];
 return `<div class="cn-card"><h3>🔥 Los que más aportan en la guerra</h3><div class="mu" style="font-size:12.5px">Votos de la guerra de los dos clanes juntos.</div>${t.map((r,i)=>`<div class="cn-mr" style="--rc:${r.col}"><div class="cn-av" style="background:${r.col};${i<3?'font-size:18px':''}">${md[i]}</div><div><b>${e(r.n)}${r.u===me0?' <span class="mu" style="font-weight:700">(tú)</span>':''} <span class="cn-tg" style="--cc:${r.col}">${e(r.t)}</span>${i===0?' <span class="cn-ok">👑 MVP</span>':''}</b><div class="cn-mb" style="--cc:${r.col}"><i style="width:${Math.round(r.v/mx*100)}%"></i></div><div class="mu" style="font-size:12px;margin-top:4px">${r.v} voto${r.v===1?'':'s'}${r.mine?'':' · clan rival'}</div></div></div>`).join('')}</div>`}
const UC={};
function clanFor(uid,isMe){if(isMe)return CL.my||null;if(!uid)return null;const x=UC[uid];if(x&&Date.now()-x.t<300000)return x.c;
 const hit=(CL.list||[]).find(c=>(c.ids||[]).includes(uid));if(hit){UC[uid]={t:Date.now(),c:hit};return hit}
 if(!x||!x.l){UC[uid]={t:x?x.t:0,c:x?x.c:null,l:1};inClan(uid).then(a=>{UC[uid]={t:Date.now(),c:a[0]||null};try{if(S.v==='user')R()}catch(e){}}).catch(()=>{UC[uid]={t:Date.now(),c:null}})}
 return x?x.c:null}
if(typeof profileHead==='function'){const _ph=profileHead;profileHead=function(u,isMe,uid){let h=_ph(u,isMe,uid);try{const id=uid||(u&&u.uid)||(isMe?me():''),c=clanFor(id,!!isMe);if(c){const col=cc(c.c),pill=`<div class="pclan" style="--cc:${col}"${isMe?` onclick="go('clanes')" role="button"`:''}><span class="pcl-i">${logo(c.lg,c.c,18)}</span><span class="pcl-n">${e(c.n)}</span><b>${e(c.t)}</b></div>`;h=h.replace('</h1>','</h1>'+pill)}}catch(x){}return h}}
const css3=document.createElement('style');css3.textContent=`.pclan{display:inline-flex;align-items:center;gap:7px;max-width:100%;margin:6px 0 2px;padding:4px 11px 4px 5px;border-radius:999px;background:color-mix(in srgb,var(--cc) 22%,rgba(0,0,0,.35));border:1.5px solid var(--cc);color:#fff;font-size:12.5px;font-weight:800;line-height:1}.pclan[role=button]{cursor:pointer}.pclan .pcl-i{display:grid;place-items:center;width:22px;height:22px;flex:none}.pclan .pcl-n{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pclan b{flex:none;padding:3px 6px;border-radius:99px;background:var(--cc);color:#111;font-size:10.5px;letter-spacing:.04em}`;document.head.appendChild(css3);
})();
