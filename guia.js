/* ===== Guía de novedades con el Dios del Freestyle ===== */
(function(){
const KEY='vf_guia_2';
/* [título, ir a, qué señalar (texto de un botón), explicación...] */
const P=[
['Opiniones de batalla','perfil',null,'Ahora puedes comentar las batallas. Al guardar un voto se abren las opiniones de esa batalla.','En una batalla que ya votaste, baja hasta el final y toca «Ver opiniones». Escribe la tuya, dale 👍 o 👎 a las demás y reporta las que no respeten.'],
['Fundas y efectos de sobres','album',/sobre|abrir/i,'Los sobres del álbum ahora vienen con funda y efectos nuevos.','Abre un sobre como siempre y mira cómo se rompe la funda antes de enseñarte tu carta.'],
['Cajas y skins de Cabezones','vestidor',/caja/i,'Este es el vestidor. Aquí cambias la cabeza, la cara, el cuello, la ropa y la espalda de tu Cabezón.','Elige una pestaña, mira cómo te queda cada cosa y consíguela con tus monedas. En «Caja» tienes las cajas.'],
['Cartas especiales','especiales',/mercado/i,'Aquí están los 50 personajes de VotaFMS. En «Mercado» salen 10 cada día.','Toca «Comprar» en la que quieras. La verás en «Mi colección». Vuelve mañana: salen otras.'],
['Cuidar a tu Cabezón','cuidar',/comer/i,'Elige uno de tus Cabezones para cuidarlo. Puedes cambiarlo cuando quieras y cada uno guarda su nivel.','Dale de comer, entrénalo, juega, báñalo o ponlo a dormir. Cada acción le da experiencia y luego descansa un rato. Si no entras, no pierde nada.']];
const css=document.createElement('style');css.textContent=`.gu{position:fixed;inset:0;z-index:12000;display:flex;align-items:flex-end;justify-content:center;background:#0004}
.gu-b{width:min(100%,520px);margin:8px;padding:12px;display:flex;gap:10px;background:#140f2e;color:#fff;border:2px solid #ffc83d;border-radius:20px;box-shadow:0 0 24px #ffc83d66}
.gu-p{width:100px;flex:none;align-self:flex-end;animation:gu-f 2.2s ease-in-out infinite}.gu-t{flex:1;min-width:0}.gu-t p{min-height:88px;margin:6px 0 10px;font-size:14px;line-height:1.45}
.gu-t button{width:100%;padding:11px;border:0;border-radius:12px;background:linear-gradient(120deg,#f59e0b,#db2777);color:#fff;font-weight:800}.gu-t button:disabled{background:#374151}
.gu-habla .gu-m{animation:gu-h .24s linear infinite;transform-origin:50px 64px}.gu-brazo{transform-origin:70px 90px;animation:gu-s 1s ease-in-out infinite}
.gu-luz{outline:4px solid #ffc83d!important;outline-offset:4px;animation:gu-l 1s ease-in-out infinite}
@keyframes gu-f{50%{transform:translateY(-6px)}}@keyframes gu-h{50%{transform:scaleY(.3)}}@keyframes gu-s{50%{transform:rotate(-12deg)}}@keyframes gu-l{50%{box-shadow:0 0 26px #ffc83d}}`;document.head.appendChild(css);
const S_='stroke="#160f12" stroke-width="2.5" stroke-linejoin="round"';
const yo=`<svg class="gu-p" viewBox="0 0 100 140" aria-label="El Dios del Freestyle"><path d="M18 140Q18 80 50 78Q82 80 82 140Z" fill="#a16207" ${S_}/>
<g class="gu-brazo"><path d="M70 92L90 62L90 46L96 46L96 64L80 100Z" fill="#fde047" ${S_}/></g>
<path d="M22 52Q22 40 30 30L30 22H70Q70 32 72 34Q78 34 80 26Q92 50 76 68Q64 82 45 80Q22 76 22 52Z" fill="#fde047" ${S_}/>
<path d="M31 28L27 4L40 14L50 0L60 14L73 4L69 28Z" fill="#fbbf24" ${S_}/><circle cx="50" cy="20" r="4" fill="#ef4444"/>
<path d="M30 45Q46 46 46 58Q31 58 30 45ZM70 45Q54 46 54 58Q69 58 70 45Z" fill="none" ${S_}/><path class="gu-m" d="M40 64H60Q50 78 40 64Z" fill="#7f1d1d" ${S_}/></svg>`;
let ov=null,t=null;
const luz=()=>document.querySelectorAll('.gu-luz').forEach(e=>e.classList.remove('gu-luz'));
function senala(re){luz();if(!re)return;const e=[...document.querySelectorAll('button')].find(b=>!b.closest('.gu,nav')&&b.offsetParent&&re.test(b.textContent));if(e){e.classList.add('gu-luz');e.scrollIntoView({block:'start',behavior:'smooth'})}}
function di(titulo,texto,boton,sigue){clearInterval(t);ov.innerHTML=`<div class="gu-b gu-habla">${yo}<div class="gu-t"><b>${titulo}</b><p></p><button disabled>Lee primero…</button></div></div>`;
 const c=ov.firstChild,p=c.querySelector('p'),b=c.querySelector('button');let i=0;
 t=setInterval(()=>{p.textContent=texto.slice(0,++i);if(i>=texto.length){clearInterval(t);c.classList.remove('gu-habla');setTimeout(()=>{b.disabled=false;b.textContent=boton},1500)}},28);b.onclick=sigue}
function apartado(n){const a=P[n];if(!a)return fin();luz();
 di(`Novedad ${n+1} de ${P.length}: ${a[0]}`,'Tenemos un apartado nuevo: '+a[0]+'. Toca el botón y te llevo.','Llévame',()=>{go(a[1]);setTimeout(()=>paso(n,3),600)})}
function paso(n,k){const a=P[n];senala(a[2]);di(a[0],a[k],'OK',()=>a[k+1]?paso(n,k+1):apartado(n+1))}
function fin(){luz();di('¡Listo!','Ya conoces las 5 novedades. ¡A votar!','Terminar',()=>{ov.remove();ov=null;try{localStorage.setItem(KEY,'1')}catch(e){}go('home')})}
window.guiaAbrir=()=>{if(ov)return;ov=document.createElement('div');ov.className='gu';document.body.appendChild(ov);apartado(0)};
const h=VIEW.home;if(h)VIEW.home=function(){const x=h.apply(this,arguments);return S.me?x+'<button class="es-big" onclick="guiaAbrir()">👑 ¿Qué hay de nuevo?</button>':x};
const w=setInterval(()=>{let visto;try{visto=localStorage.getItem(KEY)}catch(e){visto=1}if(visto)return clearInterval(w);if(typeof S!=='undefined'&&S.me&&S.v==='home'){clearInterval(w);guiaAbrir()}},2000);
})();
