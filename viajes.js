/* Cabezón: viajes, sueños, momentos sorpresa, personalidad y 10 niveles */
(()=>{
const NIV=[['🌱','Novato','#65a30d'],['🎧','Oyente','#0891b2'],['🎤','Rapero de plaza','#2563eb'],['🔥','Promesa','#ea580c'],['⚡','Competidor','#ca8a04'],['🥉','Profesional','#92400e'],['🥈','Estrella','#64748b'],['🥇','Campeón','#b45309'],['💎','Maestro','#0e7490'],['👑','Leyenda','#7e22ce']];
const SUE=[['🎤🏆','Gana la final'],['🍕🍕🍕','Lluvia de pizzas'],['🚀🪐','Rapea en el espacio'],['🦖🎧','Batalla contra un dinosaurio'],['🏖️🍹','Vacaciones en la playa'],['🐑🐑🐑','Cuenta ovejas'],['🦸‍♂️✨','Es un superhéroe'],['🏀🔥','Clava la última canasta'],['👻😱','Pesadilla con fantasmas'],['💰🤑','Nada en monedas'],['🐶🛹','Patina con un perrito'],['🏰🐉','Rescata un castillo']];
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
const HORAS=2,COSTO=30,XP=30;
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
  sala.querySelector('#cu-mz').outerHTML=`<div class="vj-fuera"><i>${listo?'🧳':'✈️'}</i>${listo?'':'Vuelve en '+(min>60?Math.floor(min/60)+' h ':'')+(min%60)+' min'}</div>`;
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
 let b=sala.querySelector('.vj-sue'),i;if(b&&Date.now()-b.dataset.t<5000)return;if(b)b.remove();
 do i=Math.floor(Math.random()*SUE.length);while(i===ult);ult=i;
 b=document.createElement('div');b.className='vj-sue';b.dataset.t=Date.now();b.innerHTML=`<b>${SUE[i][0]}</b><small>${SUE[i][1]}</small>`;sala.appendChild(b)},1000);
const css=document.createElement('style');css.textContent=`.vj-niv{display:inline-block;padding:4px 10px;margin:4px 0;border-radius:20px;background:#0007;color:#fff;font-weight:800;font-size:12px}
.vj-sue{position:absolute;right:8px;top:105px;z-index:4;width:130px;padding:10px;border-radius:50%/45%;background:#fff;color:#1c1411;pointer-events:none;animation:vj-in .6s}.vj-sue b{display:block;font-size:30px;animation:vj-fl 1.2s ease-in-out infinite}.vj-sue::after{content:'';position:absolute;left:4px;bottom:-14px;width:18px;height:18px;border-radius:50%;background:#fff}
.vj-sor{position:absolute;inset:25% 0 auto;z-index:6;pointer-events:none}.vj-sor b{display:block;font-size:56px}.vj-sor span{background:#fde047;color:#1c1411;border-radius:20px;padding:6px 14px;font-weight:900}
.vj-fuera{min-height:200px;display:flex;flex-direction:column;justify-content:center;font-weight:900}.vj-fuera i{position:static!important;font-size:80px!important;animation:vj-fl 2s ease-in-out infinite}
.vj-caja{margin:12px 0}.vj-fila{display:flex;gap:6px;overflow-x:auto;padding:8px 0}.vj-fila span{flex:none;width:76px;border-radius:14px;padding:8px 2px;text-align:center;font-size:26px;color:#fff}.vj-fila small{display:block;font-size:10px}.vj-fila .no{filter:grayscale(1);opacity:.45}
@keyframes vj-in{from{transform:scale(0)}}@keyframes vj-fl{50%{transform:translateY(-8px)}}`;document.head.appendChild(css);
})();
