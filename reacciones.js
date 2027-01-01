/* ===== Reacciones animadas en los duelos =====
   AÑADIR UNA NUEVA: 1) una línea en L  2) si quieres sonido propio, una función en SON  3) si quieres movimiento propio, un bloque CSS .rx-TUID */
(function(){
const PR={com:['Común','#aab4c4',300],rar:['Rara','#2f8cff',600],epi:['Épica','#c45bff',1200],leg:['Legendaria','#ffc83d',2500]};
/* id, nombre, rareza, piel, ropa, ojos, boca, sonido, partículas */
const L=[
['fz_copa','Brindis','com','#fcd9b6','#b45309','fino','risa','fiesta','🥂'],
['fz_fuego','¡Boom!','com','#fcd9b6','#7e22ce','fino','risa','fiesta','🎆'],
['fz_27','Feliz 27','com','#fcd9b6','#0369a1','fino','risa','fiesta','🎉'],
['dios','El Dios del Freestyle','leg','#fde047','#a16207','fino','risa','fiesta','👑✨🎉'],
['don','Don Punchline','rar','#e0a979','#7f1d1d','gafas','risa','risa','😂💥'],
['flow','Flowcito','com','#22d3ee','#7c3aed','normal','risa','hola','👋🎵'],
['gata','Gata Deluxe','rar','#f9a8d4','#111827','guino','lengua','burla','💅✨'],
['abue','Abuela Barras','rar','#f3c9a0','#9d174d','cerrado','o','suspiro','💨'],
['ninja','Ninja Ritmo','epi','#e0a979','#18181b','serio','mascara','ninja','💨⭐'],
['zombi','Zombi Random','com','#86efac','#3f3f46','loco','onda','confuso','❓💫'],
['dragon','Dragón Deluxe','epi','#ef4444','#450a0a','enojo','grito','fuego','🔥💢'],
['panda','Panda Bass','rar','#f8fafc','#111827','llora','triste','llanto','💧😭'],
['sapo','Sapo Skill','com','#4ade80','#a16207','feliz','risa','aplauso','👏⭐']];
const K='stroke="#160f12" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"';
const P=(d,f='none',x='')=>`<path d="${d}" fill="${f}" ${K} ${x}/>`,C=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${K}/>`;
const par=f=>f(74)+f(126);
const OJOS={normal:()=>par(x=>C(x,96,13,'#fff')+C(x,98,7,'#160f12')+`<circle cx="${x+3}" cy="94" r="3" fill="#fff"/>`),
fino:()=>P('M58 82Q94 82 92 108Q60 108 58 82ZM142 82Q106 82 108 108Q140 108 142 82Z','#fff')+par(x=>C(x+(x<100?4:-4),97,4,'#f59e0b')),
gafas:()=>P('M54 84H95L89 110H62ZM105 84H146L138 110H111Z','#111827')+P('M95 89H105')+P('M66 90L76 90M117 90L127 90','none','style="stroke:#7dd3fc"'),
guino:()=>C(74,96,13,'#fff')+C(74,98,7,'#160f12')+P('M114 98Q126 86 140 96')+P('M60 86L52 78M140 90L150 84'),
cerrado:()=>par(x=>P(`M${x-13} 96Q${x} 106 ${x+13} 96`))+P('M54 84H95M105 84H146'),
serio:()=>par(x=>C(x,97,11,'#fff')+C(x,99,6,'#160f12'))+P('M56 80L90 88M144 80L110 88'),
loco:()=>C(74,94,19,'#fff')+C(78,97,6,'#160f12')+C(128,100,10,'#fff')+C(124,98,4,'#160f12')+P('M56 68Q74 56 92 70M112 86L144 82'),
enojo:()=>P('M58 86L92 100Q78 116 62 104ZM142 86L108 100Q122 116 138 104Z','#fde047')+par(x=>C(x,101,3,'#160f12'))+P('M54 74L94 92M146 74L106 92'),
llora:()=>par(x=>`<ellipse cx="${x}" cy="96" rx="20" ry="23" fill="#111827"/>`+P(`M${x-11} 92Q${x} 104 ${x+11} 92`,'none','style="stroke:#fff"')),
feliz:()=>par(x=>C(x,94,14,'#fff')+P(`M${x-9} 98Q${x} 84 ${x+9} 98`))};
const BOCAS={risa:P('M68 122Q100 118 132 122Q126 160 100 160Q74 160 68 122Z','#7f1d1d')+P('M74 124H126L122 133H78Z','#fff')+P('M82 153Q100 138 118 153Q100 162 82 153Z','#fb7185'),
lengua:P('M76 124Q100 142 128 118')+P('M94 133Q94 160 108 154Q116 148 112 129Z','#fb7185'),
o:'<ellipse cx="100" cy="134" rx="11" ry="14" fill="#7f1d1d" stroke="#160f12" stroke-width="4"/>',
mascara:P('M48 112H152Q146 156 100 160Q54 156 48 112Z','#18181b')+P('M84 134Q100 142 118 130','none','style="stroke:#71717a"'),
onda:P('M70 134L82 124L94 138L106 124L118 138L130 126')+P('M92 138V150H106V136','#fff'),
grito:P('M66 126Q100 112 134 126L124 158Q100 168 76 158Z','#450a0a')+P('M72 126L80 142L88 122M112 122L120 142L128 126','#fff'),
triste:P('M74 148Q100 108 126 148Q100 136 74 148Z','#7f1d1d')};
const gorra=c=>P('M46 66C48 14 152 14 154 66Z',c)+P('M128 54H184Q184 72 156 68H128Z',c);
const DETRAS={dios:P('M50 70Q30 40 52 16Q52 44 70 34M150 70Q186 56 170 20Q166 48 140 40','#fde047'),
gata:P('M46 86L44 18L96 48ZM154 86L156 18L104 48Z','#f9a8d4')+P('M54 58L53 34L74 47ZM146 58L147 34L126 47Z','#ec4899'),
abue:C(100,30,24,'#57534e')+P('M76 20L124 40','none','style="stroke:#fde047"'),
dragon:P('M54 70L32 10L80 46L100 8L120 46L168 10L146 70Z','#b91c1c'),
panda:C(52,48,23,'#111827')+C(148,48,23,'#111827'),sapo:C(56,52,22,'#4ade80')+C(144,52,22,'#4ade80')};
const ENCIMA={dios:P('M58 56L52 8L78 28L100 0L122 28L148 8L142 56Z','#fbbf24')+C(100,38,8,'#ef4444')+C(74,44,4,'#38bdf8')+C(126,44,4,'#38bdf8'),
don:P('M48 56H152V68H48Z','#111827')+P('M66 56V4H134V56Z','#111827')+P('M66 40H134V52H66Z','#7f1d1d'),
flow:gorra('#7c3aed'),sapo:gorra('#a16207'),panda:gorra('#111827'),
ninja:P('M46 62H154V78H46Z','#18181b')+P('M152 68L188 56L180 74L192 86Z','#dc2626'),
zombi:P('M50 66L42 12L74 36L88 0L110 32L140 6L138 40L168 24L150 66Q100 44 50 66Z','#facc15'),
gata:P('M62 166Q100 204 138 166','none','style="stroke:#fbbf24;stroke-width:9"'),
abue:P('M62 52H95L89 70H68ZM105 52H138L132 70H111Z','#111827')+P('M95 56H105'),dragon:''};
const mano=(x,f,c)=>`<g class="${c}">`+P(`M${x-13} 220L${x-10} 180H${x+10}L${x+13} 220Z`,f)+C(x,172,17,'#FFF0')+'</g>';
const dibujo=c=>{const[id,,,piel,ropa,oj,bo]=c,m=mano(34,piel,'mi')+mano(166,piel,'md');
return `<svg viewBox="0 -10 200 232" class="rx-${id}" width="100%"><g class="cu">${P('M42 222Q42 150 100 150Q158 150 158 222Z',ropa)+P('M84 166L80 200M116 166L120 200','none','style="stroke:#fff8"')}
<g class="ca">${DETRAS[id]||''}${C(100,100,62,piel)}<g class="oj">${OJOS[oj]()}</g>${['gata','dragon','dios'].includes(id)?'':P('M96 110Q100 118 106 112')}<g class="bo">${BOCAS[bo]}</g>${ENCIMA[id]||''}${id==='panda'?'<g class="lag">'+par(x=>P(`M${x} 112q-14 24 0 28q14-4 0-28`,'#38bdf8'))+'</g>':''}${id==='dragon'?'<g class="fu">'+P('M80 156Q50 196 82 214Q78 196 96 204Q92 224 108 226Q104 208 122 214Q152 196 120 156Q100 178 80 156Z','#fb923c')+'</g>':''}</g>${m.replace(/#FFF0/g,piel)}</g></svg>`};
/* ---- sonidos (voces sintetizadas) ---- */
let ac,sal;
const audio=()=>{try{if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();sal=ac.createDynamicsCompressor();sal.connect(ac.destination)}ac.resume()}catch(e){}return ac};
addEventListener('pointerdown',audio,{passive:true});
function env(g,t,d,v){g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(v,t+Math.min(.05,d/3));g.gain.setValueAtTime(v,t+d*.6);g.gain.exponentialRampToValueAtTime(.001,t+d)}
/* voz: tono inicial y final, vocal [formante1, formante2], vibrato */
function voz(t,f,f2,d,vo,v=.5,vib=0){t+=ac.currentTime;const o=ac.createOscillator(),g=ac.createGain();o.type='sawtooth';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f2,t+d);
 if(vib){const l=ac.createOscillator(),a=ac.createGain();l.frequency.value=6.5;a.gain.value=vib;l.connect(a).connect(o.frequency);l.start(t);l.stop(t+d)}
 vo.forEach(h=>{const q=ac.createBiquadFilter();q.type='bandpass';q.frequency.value=h;q.Q.value=7;o.connect(q).connect(g)});env(g,t,d,v*2);g.connect(sal);o.start(t);o.stop(t+d)}
function aire(t,d,f,f2,v,q=1){t+=ac.currentTime;const b=ac.createBuffer(1,ac.sampleRate*d,ac.sampleRate),x=b.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=Math.random()*2-1;
 const s=ac.createBufferSource(),h=ac.createBiquadFilter(),g=ac.createGain();s.buffer=b;h.type='bandpass';h.Q.value=q;h.frequency.setValueAtTime(f,t);h.frequency.exponentialRampToValueAtTime(f2,t+d);env(g,t,d,v);s.connect(h).connect(g).connect(sal);s.start(t)}
const A=[800,1200],E=[500,1900],I=[300,2300],O=[450,800],U=[350,700];
const SON={
risa(){for(let i=0;i<10;i++){const t=i*.21+(i>4?.25:0);aire(t,.07,1500,1200,.25);voz(t+.04,230-i*9,180-i*8,.14,A,.7)}aire(2.45,.35,900,1800,.2)},
fiesta(){[0,.18,.36,.6].forEach((t,i)=>[1,1.26,1.5].forEach(m=>voz(t,[392,392,392,523][i]*m,[392,392,392,523][i]*m,i<3?.15:.9,[900,2400],.18)));aire(.6,2.3,1200,1800,.35,.6);for(let i=0;i<5;i++)voz(1+i*.25,260+i*30,420,.4,E,.25)},
hola(){voz(0,220,330,.25,E,.6);voz(.32,392,300,.55,O,.6,8);[1.1,1.3].forEach((t,i)=>voz(t,1200+i*400,1700+i*400,.16,[1400,2000],.3))},
burla(){[[0,420,.25],[.3,350,.2],[.55,470,.25],[.85,420,.2],[1.1,350,.5]].forEach(([t,f,d])=>voz(t,f,f*.96,d,I,.7,6));for(let i=0;i<4;i++)voz(1.8+i*.14,400-i*15,330,.09,I,.5)},
suspiro(){aire(0,.7,500,2000,.3);voz(.85,260,150,1.3,O,.25);aire(.8,1.8,1600,350,.55)},
ninja(){aire(0,.35,300,5000,.7,3);aire(.3,.3,5000,500,.5,3);[2400,3600].forEach(f=>voz(.65,f,f,.8,[f,f*1.5],.08));voz(1.5,130,115,.18,U,.8);voz(1.75,150,105,.3,U,.8)},
confuso(){voz(0,150,160,.5,U,.6,12);voz(.65,170,380,.6,E,.7);voz(1.55,240,110,.9,A,.5,25)},
fuego(){voz(0,90,170,.5,O,.8,20);voz(.45,190,80,1.6,A,1,35);aire(.4,2.2,350,900,.8,.7);for(let i=0;i<30;i++)aire(.5+Math.random()*2,.03,3000,2000,.4)},
llanto(){[0,.85,1.7].forEach((t,i)=>{voz(t,480-i*30,300,.65,U,.5,22);voz(t,480-i*30,300,.65,A,.3,22);aire(t+.68,.13,1800,3000,.25)})},
aplauso(){for(let i=0;i<45;i++)aire(i*.055+Math.random()*.03,.045,900+Math.random()*1300,900,.8,1.5);voz(.3,300,480,.35,U,.3);voz(.75,350,520,.45,U,.3)}};
/* ---- mostrar ---- */
const cfg=()=>window.VCFG||{},quieto=()=>!!cfg().noAnim;
const esc=s=>String(s??'').replace(/[&<>"']/g,x=>'&#'+x.charCodeAt(0)+';');
function mostrar(id,quien){const c=L.find(x=>x[0]===id);if(!c)return;const lado=quien==='Tú'?'rx-yo':'rx-el';document.querySelector('.'+lado)?.remove();
 const e=document.createElement('div');e.className='rx-pop '+lado+(quieto()?' rx-quieto':'');e.style.setProperty('--c',PR[c[2]][1]);
 e.innerHTML=`<div class="rx-glo">${dibujo(c)}<b>${esc(quien)}</b></div>`;document.body.appendChild(e);
 if(!quieto()){const g=[...c[8]];for(let i=0;i<14;i++){const p=document.createElement('i');p.textContent=g[i%g.length];p.style.cssText=`left:${5+Math.random()*85}%;animation-delay:${Math.random()*1.6}s`;e.firstChild.appendChild(p)}}
 if(cfg().sound!==false&&audio())try{SON[c[7]]&&SON[c[7]]()}catch(x){console.error(x)}
 setTimeout(()=>e.remove(),3000)}
/* ---- datos ---- */
let off=[],espera=0,aviso='';
const ref=()=>FB.fm.doc(FB.db,'cartas','reacciones');
async function cargar(){try{const s=await FB.fm.getDoc(ref()),n=(s.exists()&&s.data().off)||[];if(String(n)!==String(off)){off=n;R()}}catch(e){}}
const mias=()=>(S.me&&shopS().rx)||{},activas=()=>L.filter(c=>!off.includes(c[0])&&(c[0].slice(0,3)!=='fz_'||mias()[c[0]]));
let mudo=false;try{mudo=localStorage.getItem('rx_mudo')==='1'}catch(e){}
/* ---- duelo: cada cambio de la sala pasa por duLog ---- */
let sala='',vistas={};
const oLog=duLog;
duLog=function(d){oLog.apply(this,arguments);const D=S.dul;if(!D||!S.me)return;const primera=sala!==D.code+D.role;if(primera){sala=D.code+D.role;vistas={};cargar()}
 Object.entries(d.rx||{}).forEach(([u,x])=>{if(!x||vistas[u]===x.n)return;vistas[u]=x.n;if(primera||u===S.me.uid||mudo||off.includes(x.r))return;
  const j=duPlayers(d).find(p=>p.uid===u);if(j)mostrar(x.r,j.n||'Rival')})};
function menu(){const m=document.querySelector('.rx-menu');if(m)return m.remove();const l=activas().filter(c=>mias()[c[0]]),e=document.createElement('div');e.className='rx-menu';
 e.innerHTML=`<div>${l.map(c=>`<button data-id="${c[0]}">${dibujo(c)}</button>`).join('')||'<p>No tienes reacciones. Cómpralas en la Tienda.</p>'}</div><button class="rx-mudo">${mudo?'🔇 Rival silenciado':'🔊 Silenciar al rival'}</button><p class="rx-av"></p>`;
 e.onclick=async ev=>{const b=ev.target.closest('button');if(!b)return;
  if(b.className==='rx-mudo'){mudo=!mudo;try{localStorage.setItem('rx_mudo',mudo?'1':'0')}catch(x){}b.textContent=mudo?'🔇 Rival silenciado':'🔊 Silenciar al rival';return}
  const D=S.dul,falta=Math.ceil((espera-Date.now())/1000);if(!D)return e.remove();if(falta>0){e.querySelector('.rx-av').textContent='Espera '+falta+' s';return}
  espera=Date.now()+5000;e.remove();mostrar(b.dataset.id,'Tú');
  try{await FB.fm.updateDoc(duRef(D.code),{['rx.'+S.me.uid]:{r:b.dataset.id,n:Date.now()}})}catch(x){console.error(x);achFail('El rival no recibió la reacción. Revisa las reglas de Firestore.')}};
 document.body.appendChild(e)}
/* el botón va en la misma fila que el chat; en un duelo se vota con S.v='vote', no solo en 'duel' */
setInterval(()=>{if(typeof S==='undefined')return;const d=S.me&&S.dul&&S.dul.d,el=document.getElementById('duch'),fila=d&&el&&!el.hidden&&el.querySelector('.duch-r');
 const destino=fila||(d&&S.v==='duel'&&document.body);let b=document.querySelector('.rx-btn');
 if(!destino){b&&b.remove();document.querySelector('.rx-menu')?.remove();return}
 if(!b){b=document.createElement('button');b.textContent='🎭';b.setAttribute('aria-label','Reacciones animadas');b.onclick=menu}
 b.className='rx-btn'+(fila?' duch-b':' rx-suelto');if(b.parentNode!==destino){fila?fila.insertBefore(b,fila.querySelector('#duchb')):destino.appendChild(b)}},500);
/* ---- tienda ---- */
let ocupado=false;
window.rxProbar=id=>mostrar(id,'Vista previa');
window.rxComprar=async id=>{const c=activas().find(x=>x[0]===id);if(!c||!S.me||ocupado||mias()[id])return;const p=PR[c[2]][2];
 if(coinBal()<p){aviso='Te faltan '+(p-coinBal())+' monedas.';return R()}if(!confirm('¿Comprar la reacción de '+c[1]+' por '+p+' monedas?'))return;ocupado=true;const s=shopS();
 const ok=await shopSave({...s,spent:(s.spent||0)+p,rx:{...s.rx,[id]:Date.now()}},'No se pudo completar la compra.');ocupado=false;aviso=ok?'¡Ya es tuya! Úsala en un duelo.':'';R()};
let visto=0;
VIEW.reacciones=()=>{if(Date.now()-visto>30000){visto=Date.now();setTimeout(cargar,0)}const m=mias();
 return `<button class="btn s" onclick="go('tienda')">← Tienda</button><div class="hero"><h1>Reacciones</h1><p>Para usar en duelos.</p></div><p class="mu">${esc(aviso)}</p><div class="rx-tienda${quieto()?' rx-quieto-t':''}">${activas().map(c=>`<div style="--c:${PR[c[2]][1]}"><span class="rx-globo">${dibujo(c)}</span><b>${c[1]}</b><small>${PR[c[2]][0]}</small><button class="rx-probar" style="background:#ffffff1a" onclick="rxProbar('${c[0]}')">▶ Probar</button><button ${m[c[0]]?'disabled':''} onclick="rxComprar('${c[0]}')">${m[c[0]]?'✓ Tuya':PR[c[2]][2]+' 🪙'}</button></div>`).join('')}</div>`};
/* portada de la tienda: cada categoría con un dibujo de lo que hay dentro */
const rep=(n,h)=>Array.from({length:n},(_,i)=>h(i)).join('');
const ic=e=>()=>`<span class="m-big">${e}</span>`;
const MINI=[['Boost',ic('⚡')],['Marcos',()=>'<span class="m-marco"><u></u></span>'],['Títulos',()=>'<span class="m-tag">LEYENDA</span>'],['Efectos',ic('🎉')],
['Colores',()=>rep(3,i=>`<span class="m-dot" style="background:${['#ef4444','#22c55e','#3b82f6'][i]}"></span>`)],
['Diseños',ic('📋')],['Controles',()=>rep(3,i=>`<span class="m-tecla${i===1?' on':''}">${i+1}</span>`)],['Estilos',ic('📊')],
['Burbujas',()=>'<span class="m-chat">¡Barra!</span>'],['Packs',ic('😎')],['Extras',ic('✨')]];
const vt=VIEW.tienda;VIEW.tienda=function(){const t=document.createElement('template');t.innerHTML=vt.apply(this,arguments);
 const caras=['dios'].map(id=>`<span class="m-globo">${dibujo(L.find(c=>c[0]===id))}</span>`).join('');
 const card=`<button class="od-c rx-entrar tc" onclick="go('reacciones')"><span class="m-v">${caras}</span><b>Reacciones para duelos</b></button>`;
 t.content.querySelectorAll('.od-g .od-c').forEach(c=>{const n=c.querySelector('b'),i=c.querySelector('i'),m=n&&MINI.find(x=>n.textContent.startsWith(x[0]));if(!m||!i)return;
  c.classList.add('tc');i.outerHTML=`<span class="m-v">${m[1]()}</span>`;});
 const g=t.content.querySelector('.od-g');if(g)g.insertAdjacentHTML('afterbegin',card);return g?t.innerHTML:card+t.innerHTML};
/* ---- baúl: apartado propio ---- */
const vb=VIEW.baul;if(vb)VIEW.baul=function(){const h=vb.apply(this,arguments),l=L.filter(c=>mias()[c[0]]);if(!l.length)return h;
 return h+`<h3>😄 Reacciones · ${l.length}</h3><div class="rx-tienda">${l.map(c=>`<div style="--c:${PR[c[2]][1]}"><span class="rx-globo">${dibujo(c)}</span><b>${c[1]}</b><small>${PR[c[2]][0]}</small><button class="rx-probar" onclick="rxProbar('${c[0]}')">▶ Probar</button></div>`).join('')}</div>`};
/* ---- administrador ---- */
window.rxAdmin=async id=>{if(!(typeof isAdmin==='function'&&isAdmin()))return;const n=off.includes(id)?off.filter(x=>x!==id):[...off,id];
 try{await FB.fm.setDoc(ref(),{off:n});off=n;R()}catch(e){achFail('No se pudo guardar.')}};
window.ADM_RX=()=>{if(Date.now()-visto>30000){visto=Date.now();setTimeout(cargar,0)}
 return `<div class="card"><b>😄 Reacciones (activar o desactivar)</b>${L.map(c=>`<button class="btn s" onclick="rxAdmin('${c[0]}')">${off.includes(c[0])?'❌ Apagada':'✅ Activa'} · ${c[1]}</button>`).join('')}</div>`};
const st=document.createElement('style');st.textContent=`
.rx-pop{position:fixed;top:calc(8px + env(safe-area-inset-top,0px));z-index:12500;pointer-events:none}.rx-el{left:12px}.rx-yo{right:12px}
.rx-glo{position:relative;width:112px;padding:5px 6px 3px;background:#fff;border:3px solid #160f12;border-radius:22px;box-shadow:0 0 0 2px var(--c),0 6px 16px #0008;text-align:center;color:#160f12;animation:rx-in .4s cubic-bezier(.2,1.8,.4,1)}
.rx-glo:after{content:'';position:absolute;left:16px;bottom:-18px;border:8px solid transparent;border-top-color:#160f12}.rx-yo .rx-glo:after{left:auto;right:16px}.rx-glo b{display:block;font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rx-glo i{position:absolute;bottom:20%;font-style:normal;font-size:15px;opacity:0;animation:rx-p 1.3s ease-out forwards}
:is(.rx-pop,.rx-tienda) svg g,.rx-tienda svg g{transform-box:fill-box;transform-origin:50% 80%}
:is(.rx-pop,.rx-tienda) .cu{animation:rx-bote .5s ease-in-out infinite}:is(.rx-pop,.rx-tienda) .bo{animation:rx-boca .22s ease-in-out infinite alternate}:is(.rx-pop,.rx-tienda) .oj{animation:rx-ojo 1.4s infinite}
:is(.rx-pop,.rx-tienda) .mi,:is(.rx-pop,.rx-tienda) .md{animation:rx-mano .7s ease-in-out infinite alternate}
:is(.rx-pop,.rx-tienda) .rx-dios .cu{animation:rx-salto .75s ease-out infinite}:is(.rx-pop,.rx-tienda) .rx-dios .mi,:is(.rx-pop,.rx-tienda) .rx-dios .md{animation:rx-arriba .35s infinite alternate}
:is(.rx-pop,.rx-tienda) .rx-don .ca{animation:rx-carca .2s infinite alternate}
:is(.rx-pop,.rx-tienda) .rx-flow .md{animation:rx-saluda .3s infinite alternate}:is(.rx-pop,.rx-tienda) .rx-flow .mi{animation:none}
:is(.rx-pop,.rx-tienda) .rx-gata .ca{animation:rx-ladeo 1s ease-in-out infinite}:is(.rx-pop,.rx-tienda) .rx-gata .bo{animation-duration:.5s}
:is(.rx-pop,.rx-tienda) .rx-abue .cu{animation:rx-suspira 2.8s ease-in-out}:is(.rx-pop,.rx-tienda) .rx-abue .bo{animation:rx-exhala 2.8s}
:is(.rx-pop,.rx-tienda) .rx-ninja .cu{animation:rx-aparece 1s cubic-bezier(.2,1.6,.4,1)}:is(.rx-pop,.rx-tienda) .rx-ninja .bo{animation:none}
:is(.rx-pop,.rx-tienda) .rx-zombi .ca{animation:rx-duda 1.5s ease-in-out infinite}
:is(.rx-pop,.rx-tienda) .rx-dragon .cu{animation:rx-tiembla .1s infinite}:is(.rx-pop,.rx-tienda) .rx-dragon .fu{animation:rx-llama .15s infinite alternate;transform-origin:50% 0}
:is(.rx-pop,.rx-tienda) .rx-panda .cu{animation:rx-tiembla .25s infinite}:is(.rx-pop,.rx-tienda) .lag{animation:rx-lagrima .6s linear infinite}
:is(.rx-pop,.rx-tienda) .rx-sapo .mi{animation:rx-palmaI .22s infinite alternate}:is(.rx-pop,.rx-tienda) .rx-sapo .md{animation:rx-palmaD .22s infinite alternate}
.rx-pop.rx-quieto *{animation:none!important}
@keyframes rx-in{from{transform:scale(0)}}@keyframes rx-p{20%{opacity:1}to{opacity:0;transform:translateY(-70px) rotate(30deg)}}
@keyframes rx-bote{50%{transform:translateY(-4px)}}@keyframes rx-boca{to{transform:scaleY(.6)}}@keyframes rx-ojo{46%,54%{transform:none}50%{transform:scaleY(.1)}}
@keyframes rx-mano{to{transform:translateY(-14px)}}@keyframes rx-salto{40%{transform:translateY(-22px) scale(.95,1.07)}80%{transform:scale(1.07,.93)}}
@keyframes rx-arriba{from{transform:translateY(-45px)}to{transform:translateY(-62px)}}@keyframes rx-carca{from{transform:rotate(-6deg)}to{transform:rotate(6deg) translateY(-7px)}}
@keyframes rx-saluda{from{transform:translateY(-50px) rotate(-22deg)}to{transform:translateY(-50px) rotate(28deg)}}@keyframes rx-ladeo{50%{transform:rotate(14deg)}}
@keyframes rx-suspira{30%{transform:translateY(-12px) scale(1.04,1.08)}70%,100%{transform:translateY(9px) scale(1.04,.93)}}@keyframes rx-exhala{30%{transform:scale(.5)}60%{transform:scale(1.4)}}
@keyframes rx-aparece{from{transform:translateX(-170px) rotate(-40deg);opacity:0}}@keyframes rx-duda{30%{transform:rotate(-17deg)}70%{transform:rotate(17deg)}}
@keyframes rx-tiembla{50%{transform:translateX(3px)}}@keyframes rx-llama{to{transform:scale(1.12,1.25)}}@keyframes rx-lagrima{to{transform:translateY(34px);opacity:0}}
@keyframes rx-palmaI{from{transform:translate(10px,-10px)}to{transform:translate(52px,-10px)}}@keyframes rx-palmaD{from{transform:translate(-10px,-10px)}to{transform:translate(-52px,-10px)}}
.rx-btn.duch-b{width:48px;padding:0!important;border:2px solid #ffc83d}
.rx-btn.rx-suelto{position:fixed;left:10px;bottom:calc(96px + env(safe-area-inset-bottom,0px));z-index:16;width:48px;height:48px;border-radius:50%;border:2px solid #ffc83d;background:#1e1147;font-size:22px}
.rx-menu{position:fixed;right:8px;left:8px;bottom:calc(156px + env(safe-area-inset-bottom,0px));max-width:420px;margin-left:auto;z-index:11001;padding:10px;border-radius:20px;border:2px solid #ffc83d;background:#140f2e;color:#fff}
.rx-menu>div{display:grid;grid-template-columns:repeat(5,1fr);gap:6px}.rx-menu>div p{grid-column:1/-1}.rx-menu>div button{padding:2px;border:0;border-radius:12px;background:#fff}.rx-menu .rx-mudo{width:100%;margin-top:8px;padding:9px;border:0;border-radius:12px;background:#ffffff1f;color:#fff}.rx-av{margin:4px 0 0;text-align:center}
.rx-entrar{width:100%;margin:0 0 12px;padding:15px;border:2px solid #fde047;border-radius:18px;background:linear-gradient(100deg,#2563eb,#7c3aed,#db2777);color:#fff;font-weight:900;font-size:16px}
.rx-tienda{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}.rx-tienda>div{border:1px solid var(--c);border-radius:18px;padding:8px;text-align:center;background:#140f2e;color:#fff}
.rx-globo{display:block;position:relative;margin:2px 2px 16px;padding:8px 6px 2px;background:#fff;border:4px solid #160f12;border-radius:24px;}
.rx-globo:after{content:'';position:absolute;left:18px;bottom:-19px;border:8px solid transparent;border-top:11px solid #160f12}.rx-globo svg{display:block}
.rx-tienda .rx-abue .cu,.rx-tienda .rx-ninja .cu{animation-iteration-count:infinite;animation-duration:2.8s}.rx-tienda .rx-abue .bo{animation-iteration-count:infinite}
.rx-quieto-t *{animation:none!important}.rx-tienda b,.rx-tienda small{display:block}.rx-tienda button{width:100%;margin-top:6px;padding:9px;border:0;border-radius:11px;background:#7c3aed;color:#fff;font-weight:800}.rx-tienda button:disabled{background:#374151}`;
st.textContent+=`
.od-c.tc{margin:0;gap:8px;padding:10px 8px 12px;align-items:center;justify-content:flex-start;text-align:center;border:1px solid #ffffff1f;border-radius:16px;color:#fff;background:#0f1030cc;box-shadow:none}
.od-c.tc b{font-size:13.5px;font-weight:700;line-height:1.25}
.m-v{display:flex;align-items:center;justify-content:center;gap:6px;width:100%;height:58px;border-radius:12px;background:#ffffff0d;overflow:hidden}
.m-v>*,.m-v u{font-style:normal;text-decoration:none}.m-big{font-size:28px}
.m-marco{display:grid;place-items:center;width:38px;height:38px;border-radius:50%;background:linear-gradient(135deg,#fde047,#db2777)}.m-marco u{width:30px;height:30px;border-radius:50%;background:#1b1a3d}
.m-tag{padding:4px 10px;border-radius:99px;border:1px solid #fde047;color:#fde047;font-size:11px;font-weight:800}
.m-dot{width:22px;height:22px;border-radius:50%}
.m-tecla{display:grid;place-items:center;width:24px;height:28px;border-radius:7px;background:#ffffff1f;font-weight:800;font-size:13px}.m-tecla.on{background:#7c3aed}
.m-chat{padding:5px 12px;border-radius:12px 12px 12px 2px;background:#fff;color:#160f12;font-size:12px;font-weight:800}
.m-globo{width:46px;padding:2px;background:#fff;border-radius:11px}.m-globo svg{display:block}`;
document.head.appendChild(st);
})();

/* fila del duelo ordenada: el selector de emojis de la sala se abre encima */
{const e=document.createElement('style');e.textContent='.duch-r{display:flex;align-items:center;gap:8px;position:relative}.duch-r #durxb{width:48px;padding:0!important}.duch-r .durx-t{position:absolute;left:0;bottom:56px;margin:0;width:max-content;max-width:calc(100vw - 20px);flex-wrap:wrap}';document.head.appendChild(e)}
