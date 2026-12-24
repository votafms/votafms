/* ===== Cartas a la venta en la tienda (precio + límite de tiempo) y tutorial de Dúos ===== */
function cdSaleF(){const d=S.cd||{},p=new Date(d.su||0),z=n=>String(n).padStart(2,'0'),v=d.su?`${p.getFullYear()}-${z(p.getMonth()+1)}-${z(p.getDate())}T${z(p.getHours())}:${z(p.getMinutes())}`:'';
 return `<div class="mu" style="font-weight:800">🛒 Venta en la tienda (opcional)</div><input class="alq" type="number" min="0" placeholder="Precio en monedas (0 = no se vende)" value="${d.sp||''}" oninput="S.cd.sp=Math.max(0,Math.floor(+this.value||0))"><label class="mu">Disponible hasta (vacío = sin límite)<input class="alq" type="datetime-local" value="${v}" onchange="S.cd.su=this.value?Date.parse(this.value):0"></label>`}
function saleLeft(u){if(!u)return 'Sin límite de tiempo';const m=Math.max(0,u-Date.now())/6e4,d=Math.floor(m/1440),h=Math.floor(m%1440/60);return 'Quedan '+(d?d+' d ':'')+h+' h '+Math.floor(m%60)+' min'}
function saleList(){const own=S.me?albOwn():{};return (window.ALB||ALB).filter(c=>c.dyn&&c.sp>0&&(!c.su||c.su>Date.now())&&!((+own[c.id]||0)>0))}
/* ---- Carta en venta: vista previa completa (marco, fondo y brillo de la carta) ---- */
function saleBuyBtn(c,cls){const ok=coinBal()>=c.sp;return `<button class="shbuy alby${ok?'':' no'}${cls||''}" ${ok?`onclick="event.stopPropagation();${cls?"cdSalePvX();":''}cdSaleBuy('${c.id}')"`:'disabled'}>${ok?`Comprar · <i class="coin"></i>${c.sp}`:`Te faltan ${c.sp-coinBal()}`}</button>`}
function saleTile(c){return `<div class="sl k-${c.r}" onclick="cdSalePv('${c.id}')"><i class="sl-bg"></i><i class="sl-sp"></i><div class="sl-card">${albCard(c,1,{})}</div><div class="sl-in"><span class="sl-tag">✨ CARTA EXCLUSIVA</span><b class="sl-n">${esc(c.n)}</b><span class="sl-r">${ALB_RAR[c.r][0]} · ${esc(albFms(c))}</span><span class="sl-t">⏳ ${saleLeft(c.su)}</span><span class="sl-o">Solo se consigue aquí: no sale en sobres.</span>${saleBuyBtn(c)}<button class="sl-v" onclick="event.stopPropagation();cdSalePv('${c.id}')">🔍 Ver carta completa</button></div></div>`}
function cdSalePvX(){const e=document.getElementById('slpv');if(e)e.remove()}
function cdSalePv(id){const c=saleList().find(x=>x.id===id);if(!c)return;cdSalePvX();const el=document.createElement('div');el.id='slpv';el.className='slpv k-'+c.r;el.onclick=e=>{if(e.target===el)cdSalePvX()};
 el.innerHTML=`<button class="slpx" onclick="cdSalePvX()" aria-label="Cerrar">✕</button><div class="slps"><i class="slpr"></i><div class="slpc">${albCard(c,1,{big:1})}</div><b class="slpn">${esc(c.n)}</b><span class="slpm">${ALB_RAR[c.r][0]} · ${esc(albFms(c))} · ${saleLeft(c.su)}</span><span class="slpm" style="opacity:.65">Solo se consigue en la tienda: no sale en sobres.</span>${saleBuyBtn(c,' slpb')}</div>`;document.body.appendChild(el)}
{const _t=albTile;albTile=function(){const L2=S.me?saleList():[];return _t()+L2.map(saleTile).join('')}}
{const st=document.createElement('style');st.textContent=`.sl{--sc:#f5b301;position:relative;display:flex;gap:16px;align-items:center;margin:12px 0;padding:16px;border-radius:24px;overflow:hidden;cursor:pointer;isolation:isolate;color:#fff;border:1.5px solid color-mix(in srgb,var(--sc) 75%,transparent);background:linear-gradient(135deg,color-mix(in srgb,var(--sc) 28%,#0b0b14),#0b0b14 72%);box-shadow:0 16px 36px -16px var(--sc),inset 0 0 0 1px rgba(255,255,255,.06)}
.sl.k-epi,.slpv.k-epi{--sc:#a855f7}.sl.k-rar,.slpv.k-rar{--sc:#3b82f6}.sl.k-com,.slpv.k-com{--sc:#9aa4b2}.slpv{--sc:#f5b301}
.sl-bg{position:absolute;inset:-60%;z-index:-2;background:conic-gradient(from 0deg,transparent 0 20%,color-mix(in srgb,var(--sc) 38%,transparent) 30%,transparent 45% 70%,color-mix(in srgb,var(--sc) 28%,transparent) 82%,transparent);animation:slsp 10s linear infinite}
.sl-sp{position:absolute;inset:0;z-index:-1;pointer-events:none;background:radial-gradient(circle at 12% 20%,#fff 0 1.5px,transparent 2px),radial-gradient(circle at 30% 80%,#fff 0 1.2px,transparent 2px),radial-gradient(circle at 70% 15%,#fff 0 1.4px,transparent 2px),radial-gradient(circle at 90% 70%,#fff 0 1.2px,transparent 2px),radial-gradient(circle at 55% 50%,#fde68a 0 1px,transparent 2px);animation:sltw 2.4s ease-in-out infinite}
@keyframes slsp{to{transform:rotate(360deg)}}@keyframes sltw{50%{opacity:.25}}
.sl-card{flex:none;width:116px;transform:rotate(-3deg);filter:drop-shadow(0 14px 18px rgba(0,0,0,.6));animation:slfl 3.4s ease-in-out infinite}.sl-card .alk{width:100%}
@keyframes slfl{50%{transform:rotate(-3deg) translateY(-7px)}}
.sl-in{flex:1;min-width:0;display:flex;flex-direction:column;gap:5px}
.sl-tag{align-self:flex-start;font:900 9.5px/1 inherit;font-family:inherit;letter-spacing:.12em;padding:5px 9px;border-radius:99px;color:#1a1200;background:linear-gradient(90deg,#fde047,var(--sc))}
.sl-n{font:400 26px/1.02 Anton,Impact,'Arial Black',sans-serif;letter-spacing:.02em;text-shadow:0 2px 12px color-mix(in srgb,var(--sc) 60%,transparent)}
.sl-r{font-size:12.5px;opacity:.88}.sl-t{font-size:12.5px;font-weight:800;color:#fde68a}.sl-o{font-size:11px;opacity:.62}
.sl .alby{width:100%;margin:4px 0 0}.sl-v{align-self:flex-start;background:none;border:0;color:inherit;opacity:.78;font:700 12px inherit;font-family:inherit;text-decoration:underline;padding:4px 0;cursor:pointer}
.slpv{position:fixed;inset:0;z-index:99998;display:grid;place-items:center;padding:16px;background:rgba(4,4,10,.86);backdrop-filter:blur(6px);overflow:auto}
.slpx{position:absolute;top:calc(env(safe-area-inset-top,0px) + 12px);right:14px;width:40px;height:40px;border-radius:50%;border:0;background:rgba(255,255,255,.14);color:#fff;font-size:18px;cursor:pointer}
.slps{position:relative;display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center;color:#fff;max-width:340px;width:100%;animation:slin .35s ease-out}
@keyframes slin{from{opacity:0;transform:scale(.88)}}
.slpr{position:absolute;left:50%;top:150px;width:520px;height:520px;margin:-260px 0 0 -260px;z-index:-1;border-radius:50%;background:conic-gradient(from 0deg,transparent,color-mix(in srgb,var(--sc) 55%,transparent),transparent 30%,color-mix(in srgb,var(--sc) 40%,transparent),transparent 65%,color-mix(in srgb,var(--sc) 50%,transparent),transparent);filter:blur(22px);animation:slsp 8s linear infinite}
.slpc{animation:slfl2 3.6s ease-in-out infinite;filter:drop-shadow(0 20px 30px rgba(0,0,0,.65))}.slpc .alk.big{width:min(66vw,270px)}@keyframes slfl2{50%{transform:translateY(-8px)}}
.slpn{font:400 34px/1.05 Anton,Impact,'Arial Black',sans-serif;letter-spacing:.03em;margin-top:6px}.slpm{font-size:13px;opacity:.9}.slpb{width:100%;margin-top:8px}`;document.head.appendChild(st)}
async function cdSaleBuy(id){const c=saleList().find(x=>x.id===id);if(!c||!S.me||S.albBusy)return;if((+albOwn()[id]||0)>0){try{achFail('Ya tienes esta carta.')}catch(e){}return}const bal=coinBal();if(bal<c.sp){try{achFail('Te faltan '+(c.sp-bal)+' monedas.')}catch(e){}return}
 const s=shopS(),al={...albOwn()};al[id]=(al[id]||0)+1;S.albBusy=true;const ok=await shopSave({...s,alb:al,spent:(s.spent||0)+c.sp},'No se pudo comprar la carta.');S.albBusy=false;if(ok){try{coinCount(bal,coinBal())}catch(e){}albReveal(c,al[id]);try{const b=document.querySelector('#alov .alact .btn.s');if(b)b.remove()}catch(e){}}}

/* ---- Tutorial Dúos (una vez por usuario; se avanza tocando lo que se indica) ---- */
(function(){const K=()=>'duoTut1_'+(S.me?S.me.uid:''),done=()=>{try{return localStorage.getItem(K())}catch(e){return 1}};let st=0,box=null;
 const css=document.createElement('style');css.textContent='#tutbox{position:fixed;left:12px;right:12px;bottom:calc(env(safe-area-inset-bottom,0px) + 84px);z-index:100000;max-width:520px;margin:0 auto;background:#1B170B;color:#F5F7FC;border:2px solid #FFD23F;border-radius:18px;padding:16px;box-shadow:0 10px 40px #000}#tutbox b{font-size:17px}#tutbox p{margin:8px 0 12px;font-size:14px;line-height:1.4}#tutbox button{width:100%;padding:12px;border:0;border-radius:12px;background:#FFD23F;color:#1a1200;font:800 15px inherit;cursor:pointer}#tutbox .tsk{background:none;color:#9CA8C6;margin-top:6px;font-size:12px;text-decoration:underline}.tutp{outline:4px solid #FFD23F!important;outline-offset:3px;animation:tutpl 1s ease-in-out infinite}@keyframes tutpl{50%{outline-color:#fff}}';document.head.appendChild(css);
 const T=[['🎉 Nueva actualización: Dúos','Ahora puedes hacerte Dúo con un amigo: suben de nivel juntos y desbloquean recompensas. Te lo explico en 3 pasos rápidos.','Empezar'],
 ['🛒 Paso 1 · Tienda','Toca el botón brillante «Tienda» de abajo para continuar.',''],
 ['💌 Invitación de Dúo','En la Tienda se compra la Invitación de Dúo con monedas. Se gasta al enviarla. No hace falta que compres nada ahora.','Siguiente'],
 ['🏆 Recompensas','Cuando tu amigo acepta, votan y suben de nivel juntos: cada nivel da una recompensa (insignia, burbujas, rayo, monedas, carta partida y más). Hay ranking de Dúos.','Siguiente'],
 ['👤 Paso 2 · Perfil de un amigo','Entra al perfil de cualquier amigo (desde Perfil o Buscar). Ahí aparece el botón para enviarle la invitación. No es obligatorio enviarla ahora.','']];
 function show(){if(!box){box=document.createElement('div');box.id='tutbox';document.body.appendChild(box)}const t=T[st];box.innerHTML=`<b>${t[0]}</b><p>${t[1]}</p>${t[2]?`<button data-n="1">${t[2]}</button>`:''}<button class="tsk" data-s="1">${st===4?'No tengo amigos todavía':'Saltar tutorial'}</button>`;document.querySelectorAll('.tutp').forEach(x=>x.classList.remove('tutp'));if(st===1){const b=[...document.querySelectorAll('[onclick]')].find(x=>/go\('tienda'\)/.test(x.getAttribute('onclick')));if(b)b.classList.add('tutp')}}
 function end(){st=-1;if(box)box.remove();box=null;document.querySelectorAll('.tutp').forEach(x=>x.classList.remove('tutp'));try{localStorage.setItem(K(),1)}catch(e){}}
 document.addEventListener('click',e=>{if(st<0||!box)return;const n=e.target.closest('#tutbox [data-n]'),s=e.target.closest('#tutbox [data-s]');if(s){e.stopPropagation();end();return}if(n){e.stopPropagation();st++;if(st>4)return end();show()}},true);
 {const _g=go;go=function(v){_g.apply(this,arguments);if(st===1&&v==='tienda'){st=2;setTimeout(show,300)}else if(st===4&&v==='user'){setTimeout(()=>{if(box){box.innerHTML='<b>🤝 Aquí se invita</b><p>En el perfil de tu amigo verás el botón para invitarlo a ser Dúo. Cuando acepte, entran a la Sala de Dúo desde el apartado Dúos. ¡Listo!</p><button data-s="1">Entendido</button>'}},500)}}}
 let seen=0;setInterval(()=>{const busy=document.getElementById('msgov')||document.getElementById('lgov')||document.getElementById('alov');if(box)box.style.display=busy?'none':'';if(!S.me||!S._lgSeen){seen=0;return}if(!seen){seen=Date.now();return}if(st===0&&!done()&&S.v!=='vote'&&!box&&!busy&&Date.now()-seen>1000){st=0;show()}},1500);
 const _show=show;st=0;
})();

/* Flechas: al hacer clic en el video, el foco vuelve a la página para que las teclas sigan en la planilla (solo PC, en la votación) */
(function(){
 function volver(){setTimeout(function(){try{
  var f=document.activeElement;
  if(!f||f.id!=='vpf'||document.fullscreenElement||S.v!=='vote'||!isPC())return;
  f.blur();window.focus();
 }catch(e){}},150)}
 window.addEventListener('blur',volver);
})();
