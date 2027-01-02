/* Horas y días en tu perfil. shop.hr = { b: minutos aproximados de antes, m: minutos reales, v: tutorial visto } */
(function(){
/* Antes del contador: votos con 45 min o menos entre sí son la misma visita; cada visita suma 15 min más */
window.minutosVotos=ts=>{const l=ts.filter(t=>t>0).sort((a,b)=>a-b);if(!l.length)return 0;let m=15;for(let i=1;i<l.length;i++){const d=(l[i]-l[i-1])/6e4;m+=d<=45?d:15}return Math.round(m)};
const hr=()=>S.me&&S.me.shop&&S.me.shop.hr;
const guardar=async(k,val,local)=>{const f=FB.fm,u=S.me.uid;await f.updateDoc(f.doc(FB.db,'users',u),'shop.hr.'+k,val);
 if(S.me&&S.me.uid===u&&S.me.shop){if(!S.me.shop.hr)S.me.shop.hr={};S.me.shop.hr[k]=local}};
const dias=j=>{const p=String(j||'').split('/').map(Number);if(p.length!==3)return '—';return Math.max(1,Math.floor((Date.now()-new Date(p[2],p[1]-1,p[0]))/864e5)+1)};
const cab=window.profileHead;window.profileHead=function(u,isMe,uid){let h=cab.apply(this,arguments);if(!isMe||!S.me)return h;
 const x=hr(),min=x&&x.b!=null?x.b+(x.m||0):null,t=min===null?'…':min<60?min+' min':Math.floor(min/60)+' h';
 const ic=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
 const col=(n,l,d)=>`<div>${ic(d)}<b>${n}</b><span>${l}</span></div>`;
 return h.replace(/<span class="pchip">📅[^<]*<\/span>/,'').replace('<div class="pchips">',`<div class="hrbox">${col(esc(u.joined||'—'),'Desde','M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM8 3v4M16 3v4M3 10h18')}${col(t,'Jugadas','M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2')}${col(dias(u.joined),'Días','M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-3 2-4 3-6 1 2 2 2 2 2s0-4 1-7z')}</div><div class="pchips">`)};
/* los minutos sin enviar quedan guardados en el dispositivo, para no perderlos al cerrar */
const clave=()=>'hr-pend-'+S.me.uid,leer=()=>{try{return +localStorage.getItem(clave())||0}catch(e){return 0}},poner=n=>{try{localStorage.setItem(clave(),n)}catch(e){}};
let calculando=false,mem=0,toque=Date.now(),tut=false;
['pointerdown','keydown','scroll','touchstart'].forEach(e=>addEventListener(e,()=>toque=Date.now(),{passive:true,capture:true}));
async function base(){if(calculando||!S.me||!S.me.shop||(hr()&&hr().b!=null))return;calculando=true;
 try{const b=minutosVotos((await B.votesOfUser(S.me.uid)).map(v=>+v.ts));await guardar('b',b,b);R()}catch(e){console.error(e);await new Promise(r=>setTimeout(r,6e4))}calculando=false}
async function enviar(){if(!S.me||!S.me.shop)return;const p=leer()+mem,antes=(hr()||{}).m||0;if(!p)return;mem=0;poner(0);
 try{await guardar('m',FB.fm.increment(p),antes+p)}catch(e){poner(leer()+p);console.error(e)}}
/* un minuto cuenta si la página está a la vista y se ha usado hace poco; dos pestañas no suman doble */
setInterval(()=>{if(!S.me||document.hidden||Date.now()-toque>9e5)return;
 try{if(Date.now()-(+localStorage.getItem('hr-tick')||0)<55e3)return;localStorage.setItem('hr-tick',Date.now())}catch(e){}
 const n=leer()+1;poner(n);if(leer()!==n)mem++;if(leer()+mem>=5)enviar()},6e4);
document.addEventListener('visibilitychange',()=>{if(document.hidden)enviar()});
/* El guía lleva una sola vez a cada cuenta a su perfil */
setInterval(()=>{base();
 if(tut||!S.me||!S.me.shop||(hr()&&hr().v)||!window.guHabla||S.v==='vote'||document.querySelector('.gu,.gfov,.ci-ov,.enc,#tutbox,#waov,#premov,#lgov,#ny27'))return;
 tut=true;window.hrGuia=true;go('perfil');setTimeout(()=>{document.body.classList.add('hr-tut');const c=document.querySelector('.hrbox');if(c)c.scrollIntoView({block:'start'});
  const fin=()=>{window.hrGuia=false;document.body.classList.remove('hr-tut');guardar('v',1,1).catch(e=>console.error(e))};
  guHabla('¡Mira tu perfil! Aquí ves desde cuándo tienes cuenta, las horas que llevas jugadas y tus días. Solo tú ves tus horas.','Entendido','Saltar tutorial',fin)},900)},1000);
const st=document.createElement('style');st.textContent=`.hrbox{display:flex;align-self:stretch;text-align:center;margin:4px 0 14px;padding:14px 4px;scroll-margin-top:90px;border:3px solid #ffd45a;border-radius:18px;background:linear-gradient(160deg,#241a4d,#0a0718);box-shadow:0 0 0 3px #0008,0 0 24px #ffc83d88}.hrbox div{flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;gap:4px}.hrbox div+div{border-left:1px solid #ffd45a55}.hrbox div:first-child{flex:1.35}.hrbox svg{width:24px;height:24px;fill:none;stroke:#ffd45a;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.hrbox b{font-size:24px;line-height:30px;color:#ffd45a;text-shadow:0 0 12px #ffb30099}.hrbox div:first-child b{font-size:16px}.hrbox span{font-size:12px;font-weight:700;color:#fff}body.hr-tut #tutbox{display:none!important}body.hr-tut .hrbox{outline:4px solid #fde047;outline-offset:4px;border-radius:12px}`;document.head.appendChild(st);
})();
