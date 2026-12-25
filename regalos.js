/* ===== VotaFMS · Regalos (panel Admin → Regalos) =====
   Datos: cartas/regalos {c:[cartas de regalo], g:{regalo activo}}. Para otra temática, añade una entrada en TEMAS. */
(function(){
const TEMAS={navidad:{n:'🎄 Navidad',t:'¡FELIZ NAVIDAD!',c:['#c01f37','#FFD24A','#1f7a4a','#fff'],
 msg:'A toda la familia de VotaFMS:\ngracias por cada voto, cada batalla y cada racha.\nUstedes hacen grande esta casa.\nEste regalo es para ti. ¡Que tu Navidad venga con las mejores rimas! 🎤✨'}};
let D={c:[],g:null},F=null,shown='',last=0;
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const ref=()=>FB.fm.doc(FB.db,'cartas','regalos');
const css=document.createElement('style');css.textContent=`
.alk.rg-th{position:relative}
.rg-deco{position:absolute;inset:0;pointer-events:none;z-index:5;border-radius:inherit}
.rg-th-navidad .rg-deco::before,.rg-th-navidad .rg-deco::after{content:"";position:absolute;top:6%;bottom:6%;width:5px;border-radius:5px;background:repeating-linear-gradient(45deg,#e0203a 0 5px,#fff 5px 10px)}
.rg-th-navidad .rg-deco::before{left:1px}.rg-th-navidad .rg-deco::after{right:1px}
.rg-th-navidad .rg-deco{box-shadow:0 0 0 2px #FFD24A,0 0 14px #ffd24a99;background:radial-gradient(circle at 12% 7%,#fff 0 2px,transparent 3px),radial-gradient(circle at 88% 14%,#fff 0 3px,transparent 4px),radial-gradient(circle at 8% 62%,#fff 0 2px,transparent 3px),radial-gradient(circle at 92% 74%,#fff 0 2px,transparent 3px)}
#rgo{position:fixed;inset:0;z-index:100000;background:radial-gradient(circle at 50% 45%,#1d3d2c,#06100b 75%);overflow:hidden auto;color:#fff;text-align:center}
#rgo .in{position:relative;min-height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:24px 18px;box-sizing:border-box}
.rgx{}
#rgo .msg{max-width:340px;white-space:pre-line;line-height:1.5;font-size:15px;font-weight:600;padding:12px 16px;border:1px solid #ffd24a88;border-radius:16px;background:#ffffff12;box-shadow:0 0 24px #ffd24a33}
#rgo h2{text-shadow:0 0 18px #ffd24a88;margin:0;font:400 42px/1.1 Anton,Impact,sans-serif;color:#FFD24A}
#rgo .stage{position:relative;width:100%;max-width:340px;min-height:340px;display:flex;align-items:center;justify-content:center}
#rgo .cd{display:flex;justify-content:center;width:100%;opacity:0}
#rgo .bx{position:absolute;left:50%;margin-left:-70px;bottom:0;width:140px;height:100px;border-radius:8px;background:linear-gradient(90deg,#c01f37 42%,#FFD24A 42% 58%,#c01f37 58%)}
#rgo .lid{position:absolute;left:50%;margin-left:-80px;bottom:96px;width:160px;height:28px;border-radius:6px;background:linear-gradient(90deg,#e0334a 43%,#FFD24A 43% 57%,#e0334a 57%)}
#rgo button{width:min(320px,100%);height:54px;border:0;border-radius:28px;background:#FFD24A;color:#241800;font-weight:800;font-size:17px}
#rgo a{color:#b9cfc3;font-size:13px;text-decoration:underline}`;
document.head.appendChild(css);

const _card=albCard;
window.albCard=function(c){const h=_card.apply(this,arguments);return c&&c.th?h.replace(/class="alk ([^>]*)>/,'class="alk rg-th rg-th-'+c.th+' $1><i class="rg-deco"></i>'):h};
function apply(){for(let i=ALB.length-1;i>=0;i--)if(ALB[i].rg)ALB.splice(i,1);ALB.push(...D.c.map(c=>({...c,x:1,dyn:1,rg:1})))}
const _ap=window.cartasApply;if(_ap)window.cartasApply=function(){const r=_ap.apply(this,arguments);apply();return r};
async function load(){last=Date.now();try{const s=await FB.fm.getDoc(ref()),d=s.exists()?s.data():{};D={c:d.c||[],g:d.g||null};apply();if(D.c.length)R()}catch(e){console.error('regalos',e)}}

/* ---------- música: «Jingle Bells» (dominio público), generada en el navegador ---------- */
async function musica(o){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;const live=new A();live.resume();
 const A1='4,1 4,1 4,2 4,1 4,1 4,2 4,1 7,1 0,1.5 2,.5 4,4 5,1 5,1 5,1.5 5,.5 5,1 4,1 4,1 4,.5 4,.5 ';
 const notas=(A1+'4,1 2,1 2,1 4,1 2,2 7,2 '+A1+'7,1 7,1 5,1 2,1 0,4').split(' ').map(x=>x.split(',').map(Number));
 const B=.27,SR=22050,O=window.OfflineAudioContext||window.webkitOfflineAudioContext;
 const ac=new O(1,Math.ceil(notas.reduce((s,n)=>s+n[1],0)*B*SR),SR),out=ac.destination;
 const ruido=ac.createBuffer(1,SR*.08,SR),d=ruido.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length);
 const tono=(f,t,dur,v)=>{const x=ac.createOscillator(),g=ac.createGain();x.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);x.connect(g).connect(out);x.start(t);x.stop(t+dur)};
 const cascabel=t=>{const x=ac.createBufferSource(),h=ac.createBiquadFilter(),g=ac.createGain();x.buffer=ruido;h.type='highpass';h.frequency.value=7000;g.gain.value=.25;x.connect(h).connect(g).connect(out);x.start(t)};
 let t=0;
 notas.forEach(([n,l])=>{const f=523.25*2**(n/12);tono(f,t,l*B+.35,.3);tono(f*2,t,l*B,.08);tono(f/4,t,l*B,.12);for(let k=0;k<l;k++)cascabel(t+k*B);t+=l*B});
 // se graba una sola vez y suena en bucle: el teléfono no trabaja mientras suena
 const src=live.createBufferSource(),vol=live.createGain();src.buffer=await ac.startRendering();src.loop=true;vol.gain.value=.5;src.connect(vol).connect(live.destination);src.start();
 const id=setInterval(()=>{if(!o.isConnected){clearInterval(id);return void live.close()}document.hidden?live.suspend():live.resume()},400);
}

/* ---------- animación (Web Animations: se ve aunque las animaciones estén apagadas) ---------- */
function show(g,prueba){
 if(document.getElementById('rgo'))return;
 const T=TEMAS[g.th]||TEMAS.navidad,c=D.c.find(x=>x.id===g.card)||g.prev,o=document.createElement('div');o.id='rgo';
 o.innerHTML=`<div class="in"><h2>${T.t}</h2><div class="msg">${E(g.msg)}</div><div class="stage"><div class="cd">${c?albCard(c,1,{big:1}):''}</div><div class="bx"></div><div class="lid"></div></div>${g.coins?'<h2 class="n">+0 MONEDAS</h2>':''}<button>🎁 Toca para abrir</button><a href="#">Ahora no</a></div>`;
 document.body.appendChild(o);
 const q=s=>o.querySelector(s),an=(e,k,t)=>e&&e.animate(k,{fill:'both',easing:'cubic-bezier(.2,.8,.3,1.2)',...t});
 const bit=(css2,k,t)=>{const p=document.createElement('i');p.style.cssText='position:absolute;pointer-events:none;'+css2;o.appendChild(p);return an(p,k,t)};
 for(let i=0;i<45;i++){const s=2+Math.random()*5;bit(`top:-12px;left:${Math.random()*100}%;width:${s}px;height:${s}px;border-radius:50%;background:#fff`,[{transform:'none'},{transform:`translate(${Math.random()*60-30}px,105vh)`}],{duration:3500+Math.random()*4000,delay:-Math.random()*7000,iterations:Infinity,easing:'linear'})}
 an(o,[{opacity:0},{opacity:1}],{duration:400});
 const b=q('.bx'),l=q('.lid'),sh=[0,-7,7,-9,9,-5,0].map(r=>({transform:`rotate(${r}deg)`}));
 [b,l].forEach(e=>{e.animate([{transform:'translateY(-80vh)'},{transform:'none'}],{duration:700,easing:'cubic-bezier(.3,1.5,.6,1)'});});
 const abrir=()=>{[b,l].forEach(e=>e.animate(sh,{duration:600,iterations:2}));
 an(l,[{transform:'none',opacity:1},{transform:'translate(-150px,-330px) rotate(-200deg)',opacity:0}],{duration:800,delay:1250,fill:'forwards'});
 an(b,[{transform:'none',opacity:1},{transform:'translateY(160px) scale(.6)',opacity:0}],{duration:600,delay:1650,fill:'forwards'});
 an(q('.cd'),[{opacity:0,transform:'translateY(220px) scale(.2) rotateY(0)'},{opacity:1,transform:'translateY(0) scale(1) rotateY(720deg)'}],{duration:1400,delay:1400});
 setTimeout(()=>{if(!o.isConnected)return;
  for(let i=0;i<70;i++){const a=Math.random()*6.28,r=90+Math.random()*220;bit(`left:50%;top:48%;width:8px;height:12px;background:${T.c[i%4]}`,[{transform:'none',opacity:1},{transform:`translate(${Math.cos(a)*r}px,${Math.sin(a)*r+120}px) rotate(${Math.random()*900}deg)`,opacity:0}],{duration:1200+Math.random()*900,easing:'ease-out'})}
  const n=q('.n'),t0=performance.now();if(n)(function f(t){const k=Math.min(1,Math.max(0,t-t0)/1600);n.textContent='+'+Math.round(g.coins*k).toLocaleString('es')+' MONEDAS';if(k<1)requestAnimationFrame(f)})(t0)},1350);
  setTimeout(()=>{btn.disabled=false;btn.textContent=prueba?'Cerrar prueba':S.me?'Recibir mi regalo':'Entra para recibirlo';an(btn,[{opacity:0,transform:'scale(.5)'},{opacity:1,transform:'scale(1)'}],{duration:400})},2900)};
 q('a').onclick=e=>{e.preventDefault();o.remove()};
 const btn=q('button');let abierto=false;btn.animate([{transform:'scale(1)'},{transform:'scale(1.06)'},{transform:'scale(1)'}],{duration:1000,iterations:3});
 btn.onclick=async()=>{if(!abierto){abierto=true;btn.disabled=true;btn.textContent='Abriendo…';musica(o).catch(e=>console.error(e));return abrir()}
  if(prueba)return o.remove();if(!S.me){o.remove();shown='';return openAuth('create')}
  btn.disabled=true;btn.textContent='Entregando…';
  try{await claim(g);btn.textContent='¡Regalo recibido!';setTimeout(()=>{o.remove();R()},1400)}
  catch(e){console.error('regalo',e);btn.disabled=false;btn.textContent='No se pudo, toca para reintentar'}};
}
const mark=g=>'gift_'+g.id;
async function claim(g){const fm=FB.fm,uid=S.me.uid,u=await B.getUser(uid),m=mark(g);
 if(u&&u.shop&&(u.shop.own||[]).includes(m))return;
 const a=[];if(g.coins)a.push('shop.bonus',fm.increment(g.coins));if(g.card)a.push(new fm.FieldPath('shop','alb',g.card),fm.increment(1));
 a.push('shop.own',fm.arrayUnion(m));await fm.updateDoc(fm.doc(FB.db,'users',uid),...a);
 const s=S.me.shop||{},alb={...s.alb};if(g.card)alb[g.card]=(+alb[g.card]||0)+1;
 S.me={...S.me,shop:{...s,bonus:(+s.bonus||0)+(g.coins||0),alb,own:[...(s.own||[]),m]}}}

/* ---------- panel ---------- */
const nuevo=()=>{const t=new Date();t.setHours(23,59,0,0);const p=n=>String(n).padStart(2,'0');
 return {th:'navidad',n:'',lg:'es',y:'',r:'leg',md:'',at:'',img:'',z:1,px:50,py:30,coins:10000,msg:TEMAS.navidad.msg,until:`${t.getFullYear()}-${p(t.getMonth()+1)}-${p(t.getDate())}T23:59`,note:''}};
const ATR=['Flow','Punchline','Respuesta','Ingenio','Doble tempo','Puesta en escena','Coherencia','Métricas'];
const base=()=>({com:60,rar:70,epi:80,leg:90})[F.r]??60;
const media=()=>Math.min(base()+9,Math.max(base(),Math.round(+F.md)||base()));
const carta=()=>({id:'g_prev',n:F.n||'Nombre',r:F.r,y:F.y,lg:F.lg,img:F.img,th:F.th,md:media(),at:F.at,col:'',col2:''});
const prev=()=>{const e=document.getElementById('rgprev');if(e)e.innerHTML=albCard(carta(),1,{big:1})};
let IM=null;
function draw(){if(IM){const v=document.createElement('canvas');v.width=300;v.height=420;const k=Math.max(300/IM.width,420/IM.height)*F.z,w=IM.width*k,h=IM.height*k;v.getContext('2d').drawImage(IM,(300-w)*F.px/100,(420-h)*F.py/100,w,h);F.img=v.toDataURL('image/jpeg',.72)}prev()}
window.rgSet=(k,v)=>{F[k]=['z','px','py'].includes(k)?+v:v;if(k==='lg'){F.y='';R()}else if(k==='r'){F.md='';R()}else if(['z','px','py'].includes(k))draw();else prev()};
window.rgFile=f=>{if(!f)return;const u=URL.createObjectURL(f),im=new Image();im.onload=()=>{IM=im;URL.revokeObjectURL(u);draw()};im.src=u};
window.rgTest=()=>show({th:F.th,msg:F.msg,coins:Math.round(+F.coins)||0,prev:F.img?carta():null},true);
// Arena lee media y característica de config/economia
async function arena(c){try{const fm=FB.fm,r=fm.doc(FB.db,'config','economia'),d=await fm.getDoc(r),a=d.exists()&&d.data().arena?JSON.parse(d.data().arena):{};a.c={...a.c,[c.id]:{m:c.md,a:c.at}};await fm.setDoc(r,{arena:JSON.stringify(a),by:S.me.uid},{merge:true})}catch(e){console.error('regalo arena',e)}}
// cambia la temporada de una carta ya enviada: mismo id, así que nadie la pierde
window.rgYear=async(id,y)=>{if(!isAdmin()||!confirm('¿Cambiar esta carta a la temporada '+y+'?'))return R();
 try{const s=await FB.fm.getDoc(ref()),d=s.data(),c=d.c.map(x=>x.id===id?{...x,y}:x);await FB.fm.setDoc(ref(),{c,g:d.g||null,by:S.me.uid});D={c,g:d.g||null};apply();F.note='✓ Carta cambiada a '+y+'.'}catch(e){console.error(e);F.note='No se pudo cambiar ('+(e.code||e.message)+').'}R()};
const enviadas=()=>D.c.length?`<b>Cartas ya enviadas</b>${D.c.map(c=>`<label class="mu">${E(c.n)} · temporada<select class="alq" onchange="rgYear('${c.id}',this.value)">${cdYears(c.lg).map(y=>`<option value="${y}"${String(y)===String(c.y)?' selected':''}>${y}</option>`).join('')}</select></label>`).join('')}`:'';
window.rgSend=async()=>{if(!isAdmin())return;const coins=Math.round(+F.coins)||0,name=F.n.trim().slice(0,30),until=Date.parse(F.until),has=name&&F.img;
 const say=t=>{F.note=t;R()};
 if((name||F.img)&&!has)return say('La carta necesita nombre y foto.');
 if(!has&&!(coins>0))return say('Pon una carta o monedas.');
 if(coins<0||coins>1e6||!(until>Date.now()))return say('Revisa las monedas y la fecha límite.');
 if(!confirm('¿Enviar este regalo a TODOS? Cada envío se puede cobrar una vez por cuenta.'))return;
 const id=String(Date.now()),card=has?{...carta(),id:'g_'+id,n:name}:null;
 const nx={c:card?[...D.c,card]:D.c,g:{id,th:F.th,msg:F.msg.trim().slice(0,400),coins,until,card:card?card.id:''}};
 try{await FB.fm.setDoc(ref(),{...nx,by:S.me.uid});D=nx;apply();if(card)await arena(card);F.n='';F.img='';IM=null;say('✓ Regalo activado.')}catch(e){console.error(e);say('No se pudo guardar ('+(e.code||e.message)+').')}};
window.rgMsg=async()=>{if(!isAdmin()||!D.g)return;const g={...D.g,msg:F.msg.trim().slice(0,400)};try{await FB.fm.setDoc(ref(),{c:D.c,g,by:S.me.uid});D.g=g;F.note='✓ Mensaje actualizado.'}catch(e){F.note='No se pudo guardar.'}R()};
window.rgOff=async()=>{if(!isAdmin()||!D.g||!confirm('¿Desactivar el regalo actual?'))return;try{await FB.fm.setDoc(ref(),{c:D.c,g:null,by:S.me.uid});D.g=null;F.note='Regalo desactivado.'}catch(e){F.note='No se pudo desactivar.'}R()};
function panel(){F=F||nuevo();const ys=cdYears(F.lg).map(String);if(!ys.includes(F.y))F.y=ys[ys.length-1];
 const op=(a,v)=>a.map(([k,t])=>`<option value="${k}"${k===v?' selected':''}>${E(t)}</option>`).join('');
 const sel=(k,a)=>`<select class="alq" onchange="rgSet('${k}',this.value)">${op(a,F[k])}</select>`;
 const inp=(k,l,t)=>`<label class="mu">${l}<input class="alq" type="${t}" value="${E(F[k])}" oninput="rgSet('${k}',this.value)"></label>`;
 const g=D.g&&D.g.until>Date.now()?D.g:null;
 return `<div class="card" style="display:flex;flex-direction:column;gap:10px"><b>🎁 Crear regalo para todos</b>
 <div class="mu">${g?`Activo hasta ${new Date(g.until).toLocaleString('es')} · ${g.coins} monedas${g.card?' + carta':''}`:'No hay ningún regalo activo.'}</div>${g?'<button class="btn s" onclick="rgMsg()">Cambiar solo el mensaje</button><button class="btn s" onclick="rgOff()">Desactivar</button>':''}
 ${sel('th',Object.entries(TEMAS).map(([k,v])=>[k,v.n]))}${sel('lg',LGA().map(x=>[x.i,x.n]))}${sel('y',ys.map(y=>[y,'Temporada '+y]))}${inp('n','Nombre del MC (vacío = solo monedas)','text')}${sel('r',Object.entries(ALB_RAR).map(([k,v])=>[k,v[0]]))}
 <label class="mu">Media (${base()} a ${base()+9})<input class="alq" type="number" min="${base()}" max="${base()+9}" value="${media()}" oninput="rgSet('md',this.value)"></label>
 <label class="mu">Característica${sel('at',[['','Sin característica'],...ATR.map(a=>[a,a])])}</label>
 <input type="file" accept="image/*" onchange="rgFile(this.files[0])">
 ${[['z','Zoom',1,3,.01],['px','A los lados',0,100,1],['py','Arriba o abajo',0,100,1]].map(a=>`<label class="mu">${a[1]}<input type="range" style="width:100%" min="${a[2]}" max="${a[3]}" step="${a[4]}" value="${F[a[0]]}" oninput="rgSet('${a[0]}',this.value)"></label>`).join('')}
 <div id="rgprev" style="display:flex;justify-content:center">${albCard(carta(),1,{big:1})}</div>
 ${inp('coins','Monedas para cada usuario','number')}<label class="mu">Mensaje<textarea class="alq" rows="5" maxlength="400" oninput="rgSet('msg',this.value)">${E(F.msg)}</textarea></label>${inp('until','Disponible hasta','datetime-local')}
 <button class="btn s" onclick="rgTest()">▶ Probar animación</button><button class="btn" onclick="rgSend()">Enviar a todos</button><div class="mu">${E(F.note)}</div>${enviadas()}</div>`}
if(!ADM_TABS.some(x=>x[0]==='regalos'))ADM_TABS.push(['regalos','🎁 Regalos']);
{const _a=VIEW.admin;VIEW.admin=function(){const w=S.admTab;if(!isAdmin()||w!=='regalos')return _a.apply(this,arguments);
 S.admTab='cal';let h;try{h=_a.apply(this,arguments)}finally{S.admTab=w}
 const t=document.createElement('template');t.innerHTML=h;const k=[...t.content.children],i=k.findIndex(x=>x.classList.contains('seg'));
 return i<0?h:k.slice(0,i+1).map(x=>x.outerHTML).join('')+panel()}}

/* ---------- Atuendo de la Furia: fuera de la tienda (quien lo compró lo conserva) ---------- */
const hide=document.createElement('style');document.head.appendChild(hide);
const _so=window.shopOpen;if(_so)window.shopOpen=function(id){if(id==='suit_furia'&&!shopOwns(id))return;return _so.apply(this,arguments)};

let up=false,ticks=0;
setInterval(()=>{try{
 hide.textContent=shopOwns('suit_furia')?'':'[onclick*="\'suit_furia\'"]{display:none!important}';
 if(typeof FB==='undefined'||!FB||!FB.db||document.hidden)return;
 if(!up){up=true;return void load()}
 if(Date.now()-last>3e5)load();
 const g=D.g,key=g&&g.id+(S.me?S.me.uid:'');
 if(++ticks>6||S.me)if(g&&g.until>Date.now()&&shown!==key&&!(S.me&&shopOwns(mark(g)))){shown=key;show(g)}
}catch(e){console.error('regalos',e)}},1500);
})();
