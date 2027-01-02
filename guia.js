/* ===== El Dios del Freestyle explica cada apartado la primera vez que entras ===== */
(function(){
/* cada paso: [texto, botón que hay que tocar (selector), cuesta monedas]. Sin selector es solo explicación.
   Si cambias un apartado y quieres que todos lo vuelvan a ver, cambia su id (es2 -> es3). */
const P=[
{id:'op',t:'Opiniones de batalla',v:'perfil',k:[['Elige cualquiera de las batallas que ya votaste.','.vrow'],['Baja y toca «Ver opiniones de la batalla».','.op-big'],['Escribe tu opinión y publícala.','.op-ov [data-a=pub]']]},
{id:'fu',t:'Fundas y efectos de sobres',v:'album',k:[['Este es tu álbum. Cuando compres un sobre verás que cada uno tiene su propia funda y su efecto al abrirlo.']]},
{id:'sk2',t:'Cajas y skins de Cabezones',v:'vestidor',k:[['Este es el vestidor. Toca la pestaña «Caja».','.vs-tab[onclick*=caja]'],['Las cajas traen skins para tus Cabezones. Lo que consigas te lo pones desde las pestañas de arriba: cabeza, cara, cuello, ropa y espalda.']]},
{id:'tr',t:'Trajes y peinados',v:'vestidor',k:[['Toca «Icónico» para ver el traje propio del MC.','.vs-tab[onclick*=traje]'],['Ahora toca «Pelo» para ver los peinados.','.vs-tab[onclick*=pelo]']]},
{id:'es2',t:'Cartas especiales',v:'especiales',k:[['Este es el mercado, con 10 cartas al día. Toca una carta para abrirla.','.es-m'],['Aquí la compras con «Comprar». Si ahora no quieres gastar, márcala como favorita.','.es-ov [data-a=buy],.es-ov [data-a=fav]'],['En «Mi colección» ves las que tienes, las que te faltan y tus favoritas. Si tienes la ficha abierta, ciérrala.']]},
{id:'cu2',t:'Cuidar a tu Cabezón',v:'cuidar',k:[['Elige el Cabezón que quieres cuidar. Si ya lo tienes, tócalo.','.cu-fila button'],['Tiene tres barras: energía, comida y limpieza. Mira lo que te pide: comer, descansar o bañarse.'],['Cada día tiene un antojo que da el doble de XP. Dormir es gratis y dura 2 horas; las demás acciones cuestan monedas.'],['Cuando hagas acciones con él subirá de nivel. Cada nivel nuevo te paga 200 monedas.']]},
{id:'ro',t:'Ropa mientras cuidas',v:'cuidar',k:[['Puedes cambiarle la ropa mientras lo cuidas. Toca «Cambiar ropa».','.cu-ropa']]},
{id:'rx2',t:'Reacciones para duelos',v:'reacciones',k:[['Con estas puedes reaccionar en los duelos. Toca «Probar» para ver y oír una.','.rx-probar'],['Las que compres se usan dentro del duelo: toca el botón 🎭 junto al chat y elige una. Desde ese menú también puedes silenciar al rival.']]},
{id:'ci',t:'El Circo del Freestyle',v:'comunidad',si:()=>window.ciActivo&&ciActivo(),k:[['Hay un evento. Toca la pestaña «Evento».','[onclick="ciTab()"]'],['Es una ruleta de premios del circo. Cada giro cuesta 300 monedas, los premios van a tu baúl y dura 10 días.']]},
{id:'cl',t:'Clanes',v:'clanes',k:[['Aquí creas un clan o te unes a uno. El clan sube de nivel con vuestros votos y compite en guerras.'],['Ojo: para que un voto cuente para el clan, tienes que pasar 6 minutos en la votación.']]}];
/* lo ya visto se guarda en tu cuenta: solo sale lo que falta */
function vistas(){let v=[...(shopS().guia||[])];try{if(localStorage.getItem('vf_guia_2'))v.push('op','fu','sk','es','cu');else if(localStorage.getItem('vf_guia_1'))v.push('op','fu','sk','es');v.push(...JSON.parse(localStorage.getItem('vf_vistas')||'[]'))}catch(e){}return [...new Set(v)]}
function marca(id){const v=[...new Set([...vistas(),id])];try{localStorage.setItem('vf_vistas',JSON.stringify(v))}catch(e){}shopSave({...shopS(),guia:v},'No se pudo guardar la guía.')}
const css=document.createElement('style');css.textContent=`.gu{position:fixed;inset:0;z-index:100006;display:flex;align-items:flex-end;justify-content:center;background:#0004}
.gu{pointer-events:none}.gu.gu-arriba{align-items:flex-start;background:none}.gu-b{pointer-events:auto;width:min(100%,520px);margin:8px;padding:12px;display:flex;gap:10px;background:#140f2e;color:#fff;border:2px solid #ffc83d;border-radius:20px;box-shadow:0 0 24px #ffc83d66}
.gu-p{width:100px;flex:none;align-self:flex-end;animation:gu-f 2.2s ease-in-out infinite}.gu-t{flex:1;min-width:0}.gu-t p{min-height:88px;margin:6px 0 10px;font-size:14px;line-height:1.45}
.gu-t button{width:100%;padding:11px;border:0;border-radius:12px;background:linear-gradient(120deg,#f59e0b,#db2777);color:#fff;font-weight:800}.gu-t button:disabled{background:#374151}.gu-t .gu-x{background:none;padding:7px 0 0;font-size:12px;font-weight:600;color:#a5b4fc;text-decoration:underline}
.gu-habla .gu-m{animation:gu-h .24s linear infinite;transform-origin:50px 64px}.gu-brazo{transform-origin:70px 90px;animation:gu-s 1s ease-in-out infinite}
.gu-luz{outline:4px solid #ffc83d!important;outline-offset:4px;animation:gu-l 1s ease-in-out infinite}
@keyframes gu-f{50%{transform:translateY(-6px)}}@keyframes gu-h{50%{transform:scaleY(.3)}}@keyframes gu-s{50%{transform:rotate(-12deg)}}@keyframes gu-l{50%{box-shadow:0 0 26px #ffc83d}}`;document.head.appendChild(css);
const S_='stroke="#160f12" stroke-width="2.5" stroke-linejoin="round"';
const yo=`<svg class="gu-p" viewBox="0 0 100 140" aria-label="El Dios del Freestyle"><path d="M18 140Q18 80 50 78Q82 80 82 140Z" fill="#a16207" ${S_}/>
<g class="gu-brazo"><path d="M70 92L90 62L90 46L96 46L96 64L80 100Z" fill="#fde047" ${S_}/></g>
<path d="M22 52Q22 40 30 30L30 22H70Q70 32 72 34Q78 34 80 26Q92 50 76 68Q64 82 45 80Q22 76 22 52Z" fill="#fde047" ${S_}/>
<path d="M31 28L27 4L40 14L50 0L60 14L73 4L69 28Z" fill="#fbbf24" ${S_}/><circle cx="50" cy="20" r="4" fill="#ef4444"/>
<path d="M30 45Q46 46 46 58Q31 58 30 45ZM70 45Q54 46 54 58Q69 58 70 45Z" fill="none" ${S_}/><path class="gu-m" d="M40 64H60Q50 78 40 64Z" fill="#7f1d1d" ${S_}/></svg>`;
let sigueOk=null,ov=null,t=null,sel=null,cola=[],seguir=null,vista=null;
const intentado=new Set();
let ring=null,perdido=0;
const vis=()=>sel?[...document.querySelectorAll(sel)].find(e=>e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden'):null;
function marco(e){if(!e){if(ring)ring.style.display='none';return}
 if(!ring){ring=document.createElement('div');ring.style.cssText='position:fixed;z-index:100007;pointer-events:none;border:4px solid #ffd166;border-radius:12px;box-shadow:0 0 0 3px #000,0 0 18px #ffd166';document.body.appendChild(ring)}
 const r=e.getBoundingClientRect();Object.assign(ring.style,{display:'block',left:r.left-4+'px',top:r.top-4+'px',width:r.width+'px',height:r.height+'px'})}
const luz=()=>{document.querySelectorAll('.gu-luz').forEach(e=>e.classList.remove('gu-luz'));marco(null)};
/* si hay otra ventana abierta (recompensa diaria, avisos…), la guía se aparta hasta que la cierres */
function otra(){for(const y of [.5,.3]){let e=document.elementsFromPoint(innerWidth/2,innerHeight*y).find(n=>!ov.contains(n));
 for(;e&&e!==document.body&&e!==document.documentElement;e=e.parentElement){const s=getComputedStyle(e);if(s.position!=='fixed')continue;const r=e.getBoundingClientRect();
  if(e.id!=='vfaw'&&r.width>=innerWidth*.8&&r.height>=innerHeight*.8&&!(sel&&e.querySelector(sel)))return e}}return null}
/* además, el cuadro de la guía nunca tapa el botón señalado; si aun así no se puede tocar, deja seguir */
let mal=0,fuera=0;
setInterval(()=>{if(!ov)return;const o=otra();ov.style.display=o?'none':'';const e=!o&&vis();marco(e);
 if(!e){mal=fuera=0;if(o||!sel){perdido=0;return}perdido=perdido||Date.now();if(Date.now()-perdido>6000){perdido=0;const s=sigueOk;sel=null;luz();di('Ups','No encuentro el botón. Te lo enseñaré otro día.','Seguir',s)}return}perdido=0;
 e.classList.add('gu-luz');const r=e.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
 if(r.height&&(y<0||y>innerHeight)){if(++fuera%12===1)e.scrollIntoView({block:'center'});return}fuera=0;
 ov.classList.toggle('gu-arriba',y>innerHeight/2);const t=r.height&&document.elementFromPoint(x,y);
 if(t&&e.contains(t))mal=0;else if(++mal>20){mal=0;const s=sigueOk;sel=null;luz();di('Ups','No puedo mostrarte ese botón en tu pantalla. Sigue y lo miras luego.','Seguir',s)}},250);
/* durante un paso solo se puede tocar el botón señalado */
document.addEventListener('click',e=>{if(!ov||e.target.closest('.gu-b,.alov,.fnd-ov,#tutbox,#premov')||otra())return;
 if(sel){if(e.target.closest('.op-ov textarea'))return;const b=e.target.closest(sel);
  if(b){const tx=b.matches('[data-a=pub]')&&document.querySelector('.op-ov textarea');if(tx&&!tx.value.trim()){e.stopPropagation();e.preventDefault();return}sel=null;luz();setTimeout(seguir,1800);return}}
 e.stopPropagation();e.preventDefault();ov.firstChild&&ov.firstChild.animate([{transform:'translateX(-8px)'},{transform:'translateX(8px)'},{transform:'none'}],250)},true);
function di(titulo,texto,boton,sigue){clearInterval(t);ov.innerHTML=`<div class="gu-b gu-habla">${yo}<div class="gu-t"><b>${titulo}</b><p></p><button class="gu-ok" disabled>Lee primero…</button><button class="gu-x">Saltar</button></div></div>`;
 const c=ov.firstChild,p=c.querySelector('p'),b=c.querySelector('.gu-ok');let i=0;
 const x=c.querySelector('.gu-x');if(actual&&actual.obligatorio)x.remove();else x.onclick=saltar;
 t=setInterval(()=>{p.textContent=texto.slice(0,++i);if(i>=texto.length){clearInterval(t);c.classList.remove('gu-habla');setTimeout(()=>{if(!boton)return b.remove();b.disabled=false;b.textContent=boton},boton?1500:0)}},28);b.onclick=sigue}
function cerrar(){clearInterval(t);sel=null;luz();cola=[];if(ov){ov.remove();ov=null}}
function saltar(){[actual,...cola].forEach(a=>a&&marca(a.id));cerrar()}
let actual=null;
function apartado(){actual=cola.shift();if(!actual)return cerrar();sel=null;luz();ov.classList.remove('gu-arriba');paso(actual,0)}
function paso(a,n){if(!ov)return;const k=a.k[n];if(!k){marca(a.id);return apartado()}
 if(!k[1]){sel=null;luz();ov.classList.remove('gu-arriba');return di(a.t,k[0],'Entendido',()=>paso(a,n+1))}
 ov.classList.add('gu-arriba');sel=k[1];sigueOk=apartado; /* lo que no se pudo hacer queda pendiente */seguir=()=>paso(a,n+1);di(a.t,k[0],null);let v=0;
 const busca=setInterval(()=>{if(!ov||sel!==k[1])return clearInterval(busca);const e=vis();
  if(e){clearInterval(busca);e.classList.add('gu-luz');e.scrollIntoView({block:'center'})}
  else if(++v>8){clearInterval(busca);sel=null;di(a.t,'Ahora mismo no puedes hacer esto (puede que te falten monedas, votos o que ya lo tengas). Te lo enseñaré otro día.','Seguir',apartado)}},400)}
/* mira en qué apartado estás: si es la primera vez, sale la explicación de ese apartado */
/* gala: obligatorio una vez por cuenta, te lleva a la Sala de Trofeos */
const GALA={id:'gala26',t:'VotaFMS Awards 2026',obligatorio:1,k:[['¡Llegó la gala de VotaFMS! Te traje a la Sala de Trofeos para que la conozcas.'],['Hay 12 trofeos. Debajo de cada uno están sus nominados, y el ganador aparece ahí cuando se entrega.'],['Si ganas uno, verás la celebración en tu pantalla y quedará en la vitrina de tu baúl. Puedes volver aquí con el botón 🏆 de la barra de abajo.']]};
setInterval(()=>{if(window.hrGuia||typeof S==='undefined'||!S.me||document.getElementById('tutbox')||document.getElementById('waov')||document.getElementById('premov'))return;
 if(ov){if(actual===GALA&&S.v!=='sala')go('sala');return}
 if(S.me.shop&&!S.duelOn&&window.salaAbrir&&!vistas().includes(GALA.id)){ov=document.createElement('div');ov.className='gu';ov.id='galaov';document.body.appendChild(ov);salaAbrir();cola=[GALA];apartado();return}
 if(S.v!==vista){vista=S.v;intentado.clear();return} /* un instante para que cargue la pantalla */
 const l=P.filter(a=>a.v===S.v&&!intentado.has(a.id)&&(!a.si||a.si())&&!vistas().includes(a.id)&&(a.id!=='op'||(S.myVotes||[]).length));
 if(!l.length)return;l.forEach(a=>intentado.add(a.id));cola=l;ov=document.createElement('div');ov.className='gu';document.body.appendChild(ov);apartado()},700);
})();
