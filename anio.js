/* Celebración de Año Nuevo 2027: a las 00:00 de cada dispositivo y hasta que acabe el 2 de enero */
(()=>{
const INI=new Date(2027,0,1).getTime(),FIN=new Date(2027,0,3).getTime(),CARGA=Date.now();
const visto=()=>{try{return localStorage.getItem('ny27')}catch(e){return window._ny27}},marcar=()=>{window._ny27=1;try{localStorage.setItem('ny27','1')}catch(e){}};
const COL=['#fde047','#f472b6','#22d3ee','#a3e635','#fff'],azar=(a,b)=>a+Math.random()*(b-a),uno=()=>COL[Math.floor(Math.random()*COL.length)];
let ac=null,vol=null,relojes=[],mudo=false;
/* --- sonido hecho en el propio navegador --- */
const N={C4:262,D4:294,E4:330,F4:349,G4:392,A4:440,C5:523,D5:587};
const CANCION='C4 1,F4 1.5,E4 .5,F4 1,A4 1,G4 1.5,F4 .5,G4 1,A4 1,F4 1.5,F4 .5,A4 1,C5 1,D5 3,D5 1,C5 1.5,A4 .5,A4 1,F4 1,G4 1.5,F4 .5,G4 1,A4 1,F4 1.5,D4 .5,D4 1,C4 1,F4 3'.split(',').map(x=>x.split(' '));/* melodía tradicional «Auld Lang Syne» */
function nota(f,t,d,v){const o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.value=f;o.connect(g).connect(vol);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.04);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.start(t);o.stop(t+d)}
function ruido(t,d,v,hz){const b=ac.createBuffer(1,ac.sampleRate*d,ac.sampleRate),a=b.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*Math.pow(1-i/a.length,3);const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=b;f.type='lowpass';f.frequency.value=hz;g.gain.value=v;s.connect(f).connect(g).connect(vol);s.start(t)}
function cancion(){if(!ac)return;let t=ac.currentTime+.1;for(const [n,d] of CANCION){nota(N[n],t,d*.55,.09);nota(N[n]/2,t,d*.55,.04);t+=d*.5}relojes.push(setTimeout(cancion,(t-ac.currentTime+1.5)*1000))}
function cohete(){if(!ac)return;const t=ac.currentTime;ruido(t,.9,.25,900);for(let i=0;i<12;i++)ruido(t+.25+Math.random()*.6,.05,.09,6000)}
function sonar(){
 const A=window.AudioContext||window.webkitAudioContext;if(!A)return;
 if(ac){ac.resume();return}
 ac=new A();vol=ac.createGain();vol.gain.value=mudo?0:1;vol.connect(ac.destination);ac.resume();cancion();cohete();relojes.push(setInterval(cohete,2200));
}
function callar(){relojes.forEach(x=>{clearTimeout(x);clearInterval(x)});relojes=[];if(ac){ac.close();ac=null}}
/* --- dibujo --- */
function chispas(caja){const x=azar(10,90),y=azar(8,70),c=uno();for(let i=0;i<22;i++){const p=document.createElement('i'),a=i/22*6.283,r=azar(50,110);p.style.cssText=`position:absolute;left:${x}%;top:${y}%;width:6px;height:6px;border-radius:50%;background:${c};pointer-events:none`;caja.appendChild(p);p.animate([{transform:'none',opacity:1},{transform:`translate(${Math.cos(a)*r}px,${Math.sin(a)*r+30}px)`,opacity:0}],{duration:1300,easing:'ease-out',fill:'forwards'});setTimeout(()=>p.remove(),1350)}}
function confeti(){const c=document.createElement('div');c.className='ny-conf';document.body.appendChild(c);for(let i=0;i<160;i++){const p=document.createElement('i');p.style.cssText=`left:${azar(0,100)}%;background:${uno()}`;c.appendChild(p);p.animate([{transform:'translateY(-20px)'},{transform:`translate(${azar(-90,90)}px,110vh) rotate(${azar(360,1440)}deg)`}],{duration:azar(2500,5000),delay:azar(0,1200),fill:'both'})}setTimeout(()=>c.remove(),6500)}
window.ny27=function(enVivo){
 if(document.getElementById('ny27'))return;
 const d=document.createElement('div');d.id='ny27';d.setAttribute('role','dialog');
 d.innerHTML=`<button class="ny-mu">🔊</button><div class="ny-c"><small>${enVivo?'🎤 VOTAFMS':'👋 ¡BIENVENIDO A 2027!'}</small><h2>¡FELIZ AÑO NUEVO!</h2><div class="ny-n">2027</div><p>${enVivo?'Que este año venga lleno de barras, batallas y buenos votos.':'No estabas cuando sonaron las campanadas, pero te guardamos la fiesta.'}</p><button class="ny-b">🎆 Celebrar</button></div>`;
 document.body.appendChild(d);
 const luces=setInterval(()=>chispas(d),700);chispas(d);
 /* el navegador solo deja sonar después de un toque */
 sonar();d.addEventListener('pointerdown',sonar);
 d.querySelector('.ny-mu').onclick=e=>{mudo=!mudo;if(vol)vol.gain.value=mudo?0:1;e.target.textContent=mudo?'🔇':'🔊'};
 d.querySelector('.ny-b').onclick=()=>{marcar();clearInterval(luces);d.remove();sonar();confeti();
  if(ac){const t=ac.currentTime;ruido(t,.25,.6,5000);ruido(t+.2,.3,.5,7000);[523,659,784,1047].forEach((f,i)=>nota(f,t+.1+i*.1,.5,.12))}
  setTimeout(callar,6500)};
};
const revisar=()=>{const n=Date.now();
 if(n>=FIN){const d=document.getElementById('ny27');if(d){d.remove();callar()}return}
 if(n>=INI&&!visto()&&!document.hidden)ny27(CARGA<INI)};
setInterval(revisar,1000);
if(location.hash==='#fiesta')setTimeout(()=>ny27(true),800);
/* --- país de cada usuario (por su zona horaria) y tabla del panel --- */
const zona=()=>Intl.DateTimeFormat().resolvedOptions().timeZone||'';
const guardar=setInterval(()=>{if(!S.me||!S.me.shop)return;clearInterval(guardar);const t=shopS();if(t&&zona()&&t.tz!==zona())shopSave({...t,tz:zona()},'No se pudo guardar la zona horaria.')},5000);
const PAIS={'Europe/Madrid':'🇪🇸 España','Atlantic/Canary':'🇮🇨 Canarias','America/Santo_Domingo':'🇩🇴 Rep. Dominicana','America/Mexico_City':'🇲🇽 México','America/Monterrey':'🇲🇽 México','America/Tijuana':'🇲🇽 México (Tijuana)','America/Bogota':'🇨🇴 Colombia','America/Lima':'🇵🇪 Perú','America/Santiago':'🇨🇱 Chile','America/Caracas':'🇻🇪 Venezuela','America/Guayaquil':'🇪🇨 Ecuador','America/La_Paz':'🇧🇴 Bolivia','America/Asuncion':'🇵🇾 Paraguay','America/Montevideo':'🇺🇾 Uruguay','America/Guatemala':'🇬🇹 Guatemala','America/El_Salvador':'🇸🇻 El Salvador','America/Tegucigalpa':'🇭🇳 Honduras','America/Managua':'🇳🇮 Nicaragua','America/Costa_Rica':'🇨🇷 Costa Rica','America/Panama':'🇵🇦 Panamá','America/Havana':'🇨🇺 Cuba','America/Puerto_Rico':'🇵🇷 Puerto Rico','America/New_York':'🇺🇸 EE. UU. (este)','America/Chicago':'🇺🇸 EE. UU. (centro)','America/Los_Angeles':'🇺🇸 EE. UU. (oeste)','Africa/Malabo':'🇬🇶 Guinea Ecuatorial'};
const pais=z=>PAIS[z]||(/Argentina|Buenos_Aires/.test(z)?'🇦🇷 Argentina':'🌍 '+z.split('/').pop().replace(/_/g,' '));
/* milisegundos que faltan para las 00:00 del 1 de enero en esa zona */
function falta(z){const p={};new Intl.DateTimeFormat('en-US',{timeZone:z,hourCycle:'h23',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric'}).formatToParts(new Date()).forEach(x=>p[x.type]=+x.value);return Date.UTC(2027,0,1)-Date.UTC(p.year,p.month-1,p.day,p.hour,p.minute)}
window.nyTabla=async()=>{const c=document.getElementById('ny-tabla');c.textContent='Cargando…';
 try{const us=await B.listUsersFull(),m={};let sin=0;
  for(const u of us){const z=u.shop&&u.shop.tz;if(!z){sin++;continue}try{const k=pais(z),f=falta(z);(m[k]=m[k]||{n:0,f}).n++}catch(e){sin++}}
  c.innerHTML=Object.entries(m).sort((a,b)=>a[1].f-b[1].f||b[1].n-a[1].n).map(([k,v])=>`<div class="ny-r"><span>${esc(k)}</span><span>${v.n}</span><b>${v.f<=0?'✅ Ya es 2027':'En '+Math.floor(v.f/36e5)+' h '+Math.floor(v.f/6e4%60)+' min'}</b></div>`).join('')+`<p class="mu">Sin país todavía: ${sin} (no han entrado desde la actualización).</p>`;
 }catch(e){c.textContent='No se pudo cargar la lista.'}};
const panel=()=>{const prev=VIEW.admin||adminV;VIEW.admin=function(){const h=prev.apply(this,arguments);if(typeof isAdmin==='function'&&!isAdmin())return h;
 return `<div class="card"><b>🎆 Año Nuevo 2027 · automático</b><p class="mu">Salta solo a las 00:00 de cada país, hasta el 2 de enero.</p><button class="btn s sm" onclick="nyTabla()">Ver países</button> <button class="btn s sm" onclick="ny27(true)">Probar celebración</button><div id="ny-tabla"></div></div>`+h}};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',panel);else panel();
const css=document.createElement('style');css.textContent=`#ny27{position:fixed;inset:0;z-index:99999;overflow:auto;display:flex;background:radial-gradient(circle at 50% 30%,#4c1d95,#0b0620 75%);color:#fff;text-align:center}.ny-c{margin:auto;padding:24px;max-width:460px;position:relative;z-index:1}.ny-c small{letter-spacing:3px}.ny-c h2{font-size:30px;margin:10px 0;color:#fff}.ny-n{font-size:clamp(96px,28vw,160px);font-weight:900;line-height:1.1;color:#fde047;text-shadow:0 0 30px #f59e0b}.ny-b{background:#c62828;color:#fff;border:0;border-radius:30px;padding:16px 48px;font-weight:900;font-size:18px;margin-top:14px}.ny-mu{position:absolute;right:14px;top:calc(14px + env(safe-area-inset-top,0px));z-index:2;width:46px;height:46px;border-radius:50%;border:0;background:#fff2;font-size:20px}
.ny-conf{position:fixed;inset:0;z-index:99998;pointer-events:none;overflow:hidden}.ny-conf i{position:absolute;top:0;width:8px;height:13px}.ny-r{display:grid;grid-template-columns:1.6fr .4fr 1.2fr;gap:6px;padding:8px 0;border-bottom:1px solid #8884}`;document.head.appendChild(css);
})();
