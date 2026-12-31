/* Cabezón: viajes, sueños, momentos sorpresa, personalidad y 10 niveles */
(()=>{
const NIV=[['🌱','Novato','#65a30d'],['🎧','Oyente','#0891b2'],['🎤','Rapero de plaza','#2563eb'],['🔥','Promesa','#ea580c'],['⚡','Competidor','#ca8a04'],['🥉','Profesional','#92400e'],['🥈','Estrella','#64748b'],['🥇','Campeón','#b45309'],['💎','Maestro','#0e7490'],['👑','Leyenda','#7e22ce']];
/* escenas animadas de los sueños (dibujos propios) */
const R_=(x,y,w,h,f,r=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`,C_=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`,P_=(d,f,s='none')=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
const mueve=(c,v,d=1.5,tipo='translate',ini=0)=>`<g>${c}<animateTransform attributeName="transform" type="${tipo}" values="${v}" dur="${d}s" begin="-${ini}s" repeatCount="indefinite"/></g>`;
const muneco=(x,y,f='#7c3aed')=>C_(x,y,7,'#fcd9b6')+R_(x-6,y+7,12,17,f,5)+C_(x-2.5,y-1,1.2,'#111')+C_(x+2.5,y-1,1.2,'#111')+`<path d="M${x-3} ${y+3}q3 3 6 0" fill="none" stroke="#111" stroke-width="1.2"/>`;
const fondo=(a,b)=>R_(0,0,100,70,a,0)+R_(0,54,100,16,b,0);
const varios=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const SUE=[
[fondo('#312e81','#1e1b4b')+muneco(35,30)+mueve(P_('M60 24h24v10q-2 12-12 12t-12-12ZM72 46v8M64 56h16','#facc15','#eab308'),'0 0;0 -7;0 0')+varios(8,i=>mueve(R_(8+i*12,-6,3,6,['#f43f5e','#22d3ee','#a3e635'][i%3]),'0 0;0 76',2,'translate',i*.3)),'Gana la final'],
[fondo('#fde68a','#f59e0b')+muneco(50,32)+varios(5,i=>mueve(P_(`M${6+i*20} -20h14l-7 17Z`,'#fbbf24','#b45309')+C_(13+i*20,-14,2,'#dc2626'),'0 0;0 92',2.2,'translate',i*.45)),'Lluvia de pizzas'],
[R_(0,0,100,70,'#0f172a',0)+varios(9,i=>C_((i*37)%96+2,(i*23)%62+4,1,'#fff'))+C_(82,18,9,'#f97316')+mueve(P_('M30 46q10-30 20 0Z','#e5e7eb')+R_(36,42,8,12,'#94a3b8')+C_(40,36,4,'#38bdf8')+mueve(P_('M36 54l4 12 4-12Z','#f97316'),'0 0;0 3;0 0',.3),'-4 4;6 -8;-4 4',2),'Rapea en el espacio'],
[fondo('#bae6fd','#65a30d')+muneco(24,30)+mueve(P_('M58 54V38q0-18 18-18h12v14H76v6h8v4h-8v10ZM60 40L46 52h14Z','#16a34a')+C_(72,26,2,'#fff'),'0 0;-6 0;0 0',1)+mueve(C_(42,22,3,'#111'),'0 0;10 -6;0 0',.8),'Batalla contra un dinosaurio'],
[fondo('#7dd3fc','#fde68a')+C_(82,16,9,'#facc15')+mueve(P_('M0 50q12-8 25 0t25 0 25 0 25 0v8H0Z','#0ea5e9'),'-6 0;6 0;-6 0',2.5)+P_('M22 62V30','none','#92400e')+P_('M4 34q18-22 36 0Z','#ef4444')+muneco(60,40,'#f97316'),'Vacaciones en la playa'],
[fondo('#1e3a8a','#166534')+R_(46,40,8,22,'#92400e')+varios(3,i=>mueve(C_(0,42,9,'#f8fafc')+C_(8,37,5,'#334155')+R_(-5,49,2,7,'#334155')+R_(3,49,2,7,'#334155'),'-12 4;30 0;50 -22;70 0;115 4',3,'translate',i)),'Cuenta ovejas'],
[fondo('#38bdf8','#64748b')+R_(8,30,16,40,'#334155')+R_(76,22,18,48,'#1e293b')+mueve(mueve(P_('M44 30l-18 22 24-6Z','#dc2626'),'0 0;-3 2;0 0',.4)+muneco(50,22,'#2563eb'),'-8 6;8 -8;-8 6',2),'Es un superhéroe'],
[fondo('#fed7aa','#c2410c')+P_('M72 14h20v16H72Z','none','#fff')+P_('M70 30h16l-4 12h-8Z','none','#dc2626')+muneco(22,30,'#dc2626')+mueve(C_(30,34,6,'#f97316'),'0 0;22 -28;48 -8;48 20;0 0',2),'Clava la última canasta'],
[R_(0,0,100,70,'#1e1b4b',0)+muneco(50,32,'#475569')+varios(2,i=>mueve(P_(`M${10+i*62} 48V26q9-18 18 0v22l-6-5-3 5-3-5Z`,'#f8fafc')+C_(16+i*62,28,2,'#111')+C_(22+i*62,28,2,'#111'),i?'0 0;-10 -6;0 0':'0 0;10 6;0 0',1.4)),'Pesadilla con fantasmas'],
[fondo('#064e3b','#ca8a04')+muneco(50,36,'#16a34a')+varios(12,i=>mueve(C_(5+i*8,-6,4,'#facc15'),'0 0;0 68',1.6,'translate',i*.37))+P_('M0 56q25-10 50 0t50 0v14H0Z','#eab308'),'Nada en monedas'],
[fondo('#c4b5fd','#4b5563')+mueve(muneco(40,20)+R_(24,46,34,4,'#111')+C_(30,53,3,'#f43f5e')+C_(52,53,3,'#f43f5e')+C_(70,40,8,'#d97706')+R_(64,45,16,8,'#d97706')+P_('M65 34l-3-7M76 34l3-7','none','#92400e')+C_(68,39,1.2,'#111')+C_(73,39,1.2,'#111'),'-18 0;18 0;-18 0',2.5),'Patina con un perrito'],
[fondo('#1d4ed8','#15803d')+R_(58,30,30,30,'#cbd5e1',0)+P_('M55 30l8-14 8 14M76 30l8-14 8 14','#7c3aed')+R_(68,44,10,16,'#475569')+muneco(14,34,'#64748b')+mueve(P_('M32 24q16-12 20 6l-6 14q-14 4-14-20Z','#22c55e')+C_(42,28,2,'#111'),'0 0;0 -8;0 0',1)+mueve(P_('M32 34l-12 3 12 4Z','#f97316'),'0 0;-4 1;0 0',.3),'Rescata un castillo']];
/* 5 sorpresas por actividad: dibujo, frase, movimiento */
const SOR={comer:'🌶️ ¡Picaaaa!,t;🪰 Una mosca en el plato,v;🍔 Hamburguesa gigante,g;🐶 Un perro le roba la comida,v;🤧 Estornudo con comida,t',
rap:'🎙️ Se acopló el micro,t;🔥 ¡Está en llamas!,g;🤐 Se quedó en blanco,c;👏 El público enloquece,s;🕶️ Le caen unas gafas,c',
jugar:'🪟 Rompió una ventana,t;🏀 Le rebota en la cabeza,c;🚀 El balón salió al espacio,v;🌪️ Giro imposible,s;🐦 Un pájaro se lleva el balón,v',
banar:'🧼 Resbala con el jabón,s;🦈 ¡Un tiburón de juguete!,v;🥶 Agua helada,t;🫧 Burbuja gigante,g;🐸 Una rana en la bañera,c',
dormir:'🛌 Se cayó de la cama,s;😪 Ronca tan fuerte que tiembla,t;🦟 Un mosquito,v;🧸 Abraza su peluche,g;⏰ Falsa alarma,t',
gym:'🏋️ La pesa se le cae,c;💪 Músculos gigantes,g;💨 Se le escapó uno,v;🥵 Suda un charco,c;🎈 La pesa era un globo,v',
paseo:'💵 Encontró un billete,c;🐝 Lo persigue una abeja,v;🌧️ Lluvia repentina,c;🕊️ Una paloma en la cabeza,c;🍌 Pisó una cáscara,s',
juegos:'💥 Explotó el mando,t;👾 Un marciano sale de la pantalla,v;🔌 Se fue la luz,t;🏆 Récord mundial,g;😵 Mareo de tanto jugar,s',
helado:'🍦 Se le cayó el helado,c;🥶 Cerebro congelado,t;🐦 Una gaviota lo roba,v;🍨 Diez bolas de golpe,g;🌈 Sabor mágico,s'};
const MOV={t:['translateX(-14px)','translateX(14px)','translateX(-14px)','none'],g:['scale(1.3)','scale(1.35)','none'],s:['rotate(180deg)','rotate(360deg)'],c:['translateY(14px) scale(1.15,.8)','none'],v:['rotate(-15deg)','rotate(15deg)','none']};
const PER={comp:['😤 Competitivo','Nadie me gana una batalla.'],payaso:['🤪 Payaso','¿Te cuento un chiste?'],gloton:['😋 Glotón','¿Quién dijo comida?'],limpio:['😎 Presumido','Mírame, qué estilo.'],sonador:['🌙 Soñador','Anoche tuve un sueño rarísimo…'],aventura:['🧭 Aventurero','¿Cuándo nos vamos otra vez?']};
const TIPO={rap:'comp',gym:'comp',jugar:'payaso',juegos:'payaso',comer:'gloton',helado:'gloton',banar:'limpio',dormir:'sonador',paseo:'aventura',viaje:'aventura'};
const DES=['Madrid 🇪🇸','Buenos Aires 🇦🇷','Ciudad de México 🇲🇽','Santiago 🇨🇱','Lima 🇵🇪','Bogotá 🇨🇴','Tokio 🇯🇵'];
const REC=['🎫 Entrada de una final','🎤 Micrófono dorado','🧢 Gorra firmada','🌮 Taco de peluche','🗿 Mini estatua','📸 Foto con su ídolo','🐚 Concha de la playa','💿 Disco raro','🧲 Imán de nevera','🦙 Llama de peluche','👟 Zapatillas exclusivas','💎 Gema misteriosa'];
const HORAS=1,COSTO=30,XP=30;
const T=()=>(S.me&&shopS())||{},cid=()=>(T().cuid||{}).id,nom=id=>((window.skMios&&skMios())||[]).find(x=>x.k===id)?.n||'Tu Cabezón';
const nivel=x=>Math.min(10,Math.floor(Math.sqrt(x/100))+1);
const fuera=()=>{const v=T().viaje;return v&&v.id===cid()?v:null};
const quieto=()=>window.VCFG&&window.VCFG.noAnim;
const azar=l=>l[Math.floor(Math.random()*l.length)];
const insignia=n=>`<span class="vj-niv" style="background:${NIV[n-1][2]}">${NIV[n-1][0]} Nv ${n} · ${NIV[n-1][1]}</span>`;
function personalidad(id){const c=(T().perso||{})[id]||{},s={};for(const k in c)s[TIPO[k]]=(s[TIPO[k]]||0)+c[k];const m=Object.entries(s).sort((a,b)=>b[1]-a[1])[0];return m&&m[1]>=3?PER[m[0]]:null}
function sumar(id,k){const t=T(),p=t.perso||{},c=p[id]||{};return shopSave({...t,perso:{...p,[id]:{...c,[k]:(c[k]||0)+1}}},'No se pudo guardar.')}
function sorpresa(k){
 const sala=document.getElementById('cu-sala'),mz=document.getElementById('cu-mz');if(!sala||!SOR[k])return;
 const [txt,m]=azar(SOR[k].split(';')).split(','),i=txt.indexOf(' '),d=document.createElement('div');d.className='vj-sor';
 d.innerHTML=`<b>${txt.slice(0,i)}</b><span>✨ ${txt.slice(i+1)}</span>`;sala.appendChild(d);
 if(!quieto()){d.firstChild.animate([{transform:'translate(-120px,-60px) scale(.3)'},{transform:'scale(1.6) rotate(15deg)',offset:.4},{transform:m==='c'?'translateY(70px)':'translate(120px,-40px) rotate(360deg)'}],{duration:2600,fill:'forwards'});if(mz)mz.animate(MOV[m].map(transform=>({transform})),{duration:900,iterations:2})}
 setTimeout(()=>d.remove(),2800);
}
const _hacer=cuHacer;
window.cuHacer=k=>{const id=cid();if(fuera())return;_hacer(k);
 if(Math.random()<.35)setTimeout(()=>sorpresa(k),1200);
 setTimeout(()=>sumar(id,k),6000)};
window.vjSalir=()=>{const t=T(),id=cid();if(t.viaje)return alert('Ya hay un Cabezón de viaje. Espera a que vuelva.');if(coinBal()<COSTO)return alert('Te faltan monedas.');
 shopSave({...t,spent:(t.spent||0)+COSTO,viaje:{id,d:azar(DES),fin:Date.now()+HORAS*36e5}},'No se pudo guardar.')};
window.vjVolver=async()=>{const t=T(),v=fuera();if(!v||Date.now()<v.fin)return;const r=azar(REC),c=t.cuid,p=t.perso||{},q=p[v.id]||{};
 if(await shopSave({...t,viaje:null,recu:[...(t.recu||[]),{r,d:v.d}].slice(-40),perso:{...p,[v.id]:{...q,viaje:(q.viaje||0)+1}},cuid:{...c,xp:{...c.xp,[v.id]:((c.xp||{})[v.id]||0)+XP}}},'No se pudo guardar.'))alert('🧳 '+nom(v.id)+' volvió de '+v.d+'\n\nTe trajo: '+r+'\n+'+XP+' XP')};
const _ver=VIEW.cuidar,visto={};
VIEW.cuidar=function(){
 const h=_ver.apply(this,arguments),t=document.createElement('template');t.innerHTML=h;
 const sala=t.content.querySelector('#cu-sala'),acc=t.content.querySelector('.cu-acc');if(!sala||!acc)return h;
 const id=cid(),n=nivel(((T().cuid||{}).xp||{})[id]||0),v=fuera(),per=personalidad(id),titulo=sala.querySelector('b');
 titulo.textContent=nom(id);titulo.insertAdjacentHTML('afterend',`<div>${insignia(n)}${per?` <span class="vj-niv">${per[0]}</span>`:''}</div>`);
 if(per&&!v&&!sala.classList.contains('noche')&&Math.random()<.5)sala.querySelector('p').textContent='💬 '+per[1];
 if(v){const min=Math.ceil((v.fin-Date.now())/6e4),listo=min<=0;
  sala.querySelector('p').textContent=listo?'🧳 ¡'+nom(id)+' ya regresó!':'✈️ '+nom(id)+' está de viaje en '+v.d;
  sala.querySelector('#cu-mz').outerHTML=`<div class="vj-fuera"><i>${listo?'🧳':'✈️'}</i>${listo?'':'Vuelve en '+min+' min'}</div>`;
  sala.querySelector('.cu-ropa')?.remove();
  acc.innerHTML=listo?'<button onclick="vjVolver()">🎁 Recibirlo<small>Trae un recuerdo</small></button>':'<button disabled>✈️ De viaje<small>No puede hacer actividades</small></button>';
 }else if(!sala.classList.contains('noche'))acc.insertAdjacentHTML('beforeend',`<button onclick="vjSalir()"${T().viaje?' disabled':''}>✈️ Viaje<small>${T().viaje?'Otro está viajando':HORAS+' h · +'+XP+' XP · '+COSTO+' 🪙'}</small></button>`);
 const r=T().recu||[];
 acc.insertAdjacentHTML('afterend',`<div class="vj-caja"><b>Niveles</b><div class="vj-fila">${NIV.map((x,i)=>`<span class="${i<n?'':'no'}" style="background:${x[2]}">${x[0]}<small>${i+1} ${x[1]}</small></span>`).join('')}</div><b>Recuerdos de viaje (${r.length})</b><p class="mu">${r.length?r.map(x=>x.r+' · '+x.d).reverse().join('<br>'):'Todavía ninguno. Mándalo de viaje.'}</p></div>`);
 if(visto[id]&&n>visto[id])setTimeout(()=>{const d=document.createElement('div');d.className='cu-ok';d.innerHTML='¡Subiste! '+insignia(n);document.body.appendChild(d);setTimeout(()=>d.remove(),3500)},300);
 visto[id]=n;
 return t.innerHTML;
};
/* burbuja de sueño: solo se mira */
let ult=-1;
setInterval(()=>{const sala=document.querySelector('#cu-sala.noche'),mz=sala&&sala.querySelector('#cu-mz.zz');if(!mz)return;
 let b=sala.querySelector('.vj-sue'),i;if(b&&Date.now()-b.dataset.t<6000)return;if(b)b.remove();
 do i=Math.floor(Math.random()*SUE.length);while(i===ult);ult=i;
 b=document.createElement('div');b.className='vj-sue';b.dataset.t=Date.now();b.innerHTML=`<svg viewBox="0 0 100 70">${SUE[i][0]}</svg><small>${SUE[i][1]}</small>`;sala.appendChild(b)},1000);
const css=document.createElement('style');css.textContent=`.vj-niv{display:inline-block;padding:4px 10px;margin:4px 0;border-radius:20px;background:#0007;color:#fff;font-weight:800;font-size:12px}
.vj-sue{position:absolute;right:8px;top:105px;z-index:4;width:150px;padding:7px 7px 9px;border-radius:24px;background:#fff;color:#1c1411;pointer-events:none;animation:vj-in .6s}.vj-sue svg{display:block;width:100%;border-radius:18px}.vj-sue small{font-weight:800}.vj-sue::after{content:'';position:absolute;left:4px;bottom:-14px;width:18px;height:18px;border-radius:50%;background:#fff}
.vj-sor{position:absolute;inset:25% 0 auto;z-index:6;pointer-events:none}.vj-sor b{display:block;font-size:56px}.vj-sor span{background:#fde047;color:#1c1411;border-radius:20px;padding:6px 14px;font-weight:900}
.vj-fuera{min-height:200px;display:flex;flex-direction:column;justify-content:center;font-weight:900}.vj-fuera i{position:static!important;font-size:80px!important;animation:vj-fl 2s ease-in-out infinite}
.vj-caja{margin:12px 0}.vj-fila{display:flex;gap:6px;overflow-x:auto;padding:8px 0}.vj-fila span{flex:none;width:76px;border-radius:14px;padding:8px 2px;text-align:center;font-size:26px;color:#fff}.vj-fila small{display:block;font-size:10px}.vj-fila .no{filter:grayscale(1);opacity:.45}
@keyframes vj-in{from{transform:scale(0)}}@keyframes vj-fl{50%{transform:translateY(-8px)}}`;document.head.appendChild(css);
})();
