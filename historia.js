/* ===== VotaFMS · Modo Historia "El Último Cypher" (abierto para todos · funciona sin internet) =====
   Usa: S, R, go, navH, VIEW, isAdmin, albCard, shopS, shopSave.
   Prefijo hq (antes hx): hx ya lo usa el apartado de salas en grupo de index.html (hxOpen) y varios estilos.
   El progreso se guarda en el teléfono (localStorage). Solo se escribe en la nube al reclamar monedas. */
(function(){
const isA=()=>true; /* Modo Historia abierto para todos los usuarios */
const BASE_={com:60,rar:70,epi:80,leg:90};
const fbk=()=>{const al=()=>{try{return window.ALB||ALB||[]}catch(e){return[]}};
 return {own:()=>{let o={};try{o=albOwn()||{}}catch(e){}return al().filter(c=>o[c.id]>0)},byId:id=>al().find(c=>c.id===id),st:c=>window.medSt?window.medSt(c):{m:+c.md||BASE_[c.r]||90,a:c.at||''},nm:c=>String(c.n||''),BG:{sfx:{round(){}},say(){}}}};
const AX=fbk;
const COIN='<svg class="hqcoin" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="15" fill="#7c2d12"/><circle cx="16" cy="16" r="13" fill="#ea580c"/><circle cx="16" cy="16" r="10.6" fill="none" stroke="#fdba74" stroke-width="1.2" stroke-dasharray="2 1.6"/><path d="M16 7.3l2.6 5.4 5.9.8-4.3 4.1 1.1 5.8L16 20.6l-5.3 2.8 1.1-5.8-4.3-4.1 5.9-.8z" fill="#fed7aa" stroke="#9a3412" stroke-width="1" stroke-linejoin="round"/><path d="M7 11a10 10 0 0 1 8-6" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="1.6" stroke-linecap="round"/></svg>';
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>(S.me&&S.me.uid)||'anon';
const blank=()=>({card:'',done:{},pend:0,pgp:0,flags:{},items:[],pow:0,pro:0,ch:{},sm:0,gold:0,fr:0,day:{d:'',n:0},g0:0,sq:{},sqp:{},ends:{},st:{rw:0,rl:0,bc:0},diff:'n',dl:0,run:null,mem:{},rec:{},soc:{},gf:'',fav:{},sday:{d:'',n:0},col:{},colr:{}});
let H=null,Hk='',SL=0,busy=0;
const skey=n=>'vfms_hist_'+uid()+(n>1?'_s'+n:'');
const lo=()=>{const k=skey(SL)+'#'+SL;if(H&&Hk===k)return H;Hk=k;if(!SL){H=blank();return H}try{H={...blank(),...JSON.parse(localStorage.getItem(skey(SL))||'{}')}}catch(e){H=blank()}if(H.diff==='l')H.diff='d';if(H.pgp===undefined)H.pgp=Math.round((+H.pend||0)*((DF[H.diff]||DF.n).pr));if(!H.eco2){H.eco2=1;H.pgp=Math.round((+H.pgp||0)*.25);H.pend=Math.round((+H.pend||0)*.6);try{localStorage.setItem(skey(SL),JSON.stringify(H))}catch(e){}}if(!H.g0){H.g0=1;try{localStorage.setItem(skey(SL),JSON.stringify(H))}catch(e){}}return H};
const sv=()=>{if(!SL)return;try{colScan()}catch(e){}try{localStorage.setItem(skey(SL),JSON.stringify(H))}catch(e){}};
const peek=n=>{try{const d=JSON.parse(localStorage.getItem(skey(n))||'null');return d&&d.card?d:null}catch(e){return null}};
const HS=()=>S.hs||(S.hs={scr:'home'});
const up=()=>{R();try{window.scrollTo(0,0)}catch(e){}setTimeout(()=>{try{post()}catch(e){}},20)};
const shuf=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(p=>p[1]);

/* ---------- personajes y rivales ---------- */
const SP={narr:['🎙️','Narradora','#94a3b8'],kora:['👵','Mamá Kora','#f59e0b'],chispa:['⚡','Chispa','#22d3ee'],pelusa:['🧢','Pelusa','#f97316'],mudo:['🤐','El Mudo','#a78bfa'],cuchillo:['🔪','Tito Cuchillo','#ef4444'],valk:['🦅','Valkiria','#c084fc'],luna:['🌙','Luna','#60a5fa'],pixel:['🎧','DJ Pixel','#2dd4bf'],reina:['👑','La Reina del Neón','#ec4899'],cobra:['💼','El Cobrador','#a3a3a3'],hierro:['⚙️','Hierro','#94a3b8'],maestro:['🎤','Maestro Lírico','#fbbf24'],vacio:['🕳️','Don Vacío','#e2e8f0'],yo:['','','#38bdf8'],ambar:['🌸','Ámbar','#fb7185'],nora:['📸','Nora','#34d399'],yara:['💃','Yara','#f472b6'],toro:['🐂','Toro','#f43f5e'],gelido:['🧊','Gélido','#38bdf8']};
const RV={
 pelusa:{n:'Pelusa',e:'🧢',p:56,w:'Flow',s:'Punchline',c:'#f97316',a:'El de la esquina',t:'Ese micro es de mi hermano, {n}.'},
 mudo:{n:'El Mudo',e:'🤐',p:62,w:'Ingenio',s:'Doble tempo',c:'#a78bfa',a:'El que no habla',t:'(levanta un cartel) «Te reto, {n}.»'},
 cuchillo:{n:'Tito Cuchillo',e:'🔪',p:70,w:'Flow',s:'Punchline',c:'#ef4444',a:'Rey del Callejón',boss:1,t:'Aquí se paga por hablar, {n}.'},
 sombra:{n:'La Sombra de Eco',e:'🌫️',p:77,w:'Coherencia',s:'Puesta en escena',c:'#64748b',a:'Pasos en la oscuridad',t:'...'},
 valk:{n:'Valkiria',e:'🦅',p:84,w:'Doble tempo',s:'Respuesta',c:'#c084fc',a:'La rapera brillante',boss:1,t:'{n}, esta vez no te vas a esconder.'},
 toro:{n:'Toro',e:'🐂',p:84,w:'Ingenio',s:'Flow',c:'#f43f5e',a:'Portero del Eclipse',t:'Sin lista no pasas, {n}.'},
 reina:{n:'La Reina del Neón',e:'👑',p:94,w:'Ingenio',s:'Puesta en escena',c:'#ec4899',a:'Dueña de la noche',boss:1,t:'La noche es mía, {n}. Pídeme permiso.'},
 mudo2:{n:'El Mudo',e:'🤐',p:96,w:'Doble tempo',s:'Coherencia',c:'#8b5cf6',a:'Más fuerte que nunca',t:'(cartel) «Esta vez no me vas a ganar, {n}.»'},
 cobra:{n:'El Cobrador',e:'💼',p:101,w:'Respuesta',s:'Métricas',c:'#a3a3a3',a:'La mano de Don Vacío',t:'Todo tiene precio, {n}. Hasta tu nombre.'},
 pixel:{n:'DJ Pixel',e:'🎧',p:103,w:'Métricas',s:'Puesta en escena',c:'#14b8a6',a:'El Traidor',boss:1,t:'Lo siento, {n}. De verdad.'},
 hierro:{n:'Hierro',e:'⚙️',p:103,w:'Métricas',s:'Flow',c:'#94a3b8',a:'Primera arena',t:'El Maestro me enseñó todo, {n}. Y me lo quitaron.'},
 gelido:{n:'Gélido',e:'🧊',p:107,w:'Ingenio',s:'Coherencia',c:'#38bdf8',a:'Sangre fría',t:'No siento nada, {n}. Ni tus barras.'},
 sombra2:{n:'La Sombra del Maestro',e:'🌑',p:111,w:'Respuesta',s:'Puesta en escena',c:'#475569',a:'Guardiana de la séptima arena',boss:1,t:'Aprendí del Maestro lo que tú nunca sabrás, {n}.'},
 cuchillo2:{n:'Tito Cuchillo',e:'🔪',p:109,w:'Doble tempo',s:'Punchline',c:'#dc2626',a:'La revancha',t:'Me debes una, {n}.'},
 guardia:{n:'Guardia de la Arena',e:'🛡️',p:113,w:'Punchline',s:'Métricas',c:'#64748b',a:'Muro de la Arena Central',t:'Por aquí no pasa nadie, {n}.'},
 vacio:{n:'Don Vacío',e:'🕳️',p:118,w:'Coherencia',s:'Respuesta',c:'#e2e8f0',a:'Dueño de la Arena Central',boss:1,t:'Todo el mundo se vende, {n}. Tú también.'}};

/* ---------- personalización de cada rival ---------- */
const RX={
 pelusa:{fx:'bob',x:'🧢',vox:360,sig:'Gorrazo veloz',sk:['#f97316','#7c2d12'],hit:'¡Ja! ¡Esa te dolió!',hurt:'Ey… eso estuvo bueno.'},
 mudo:{fx:'fade',x:'🪧',vox:150,sig:'Cartel mortal',sk:['#a78bfa','#2e1065'],hit:'(levanta un cartel: «Mal»)',hurt:'(se quita la capucha, sorprendido)'},
 cuchillo:{fx:'shake',x:'🔪',vox:120,sig:'Filo del Callejón',sk:['#ef4444','#450a0a'],hit:'Te lo dije: aquí se paga.',hurt:'Nadie me había hecho sangrar así.'},
 sombra:{fx:'glitch',x:'🌫️',vox:90,sig:'Eco oscuro',sk:['#64748b','#020617'],hit:'…tu voz se apaga…',hurt:'…el eco se rompe…'},
 valk:{fx:'glow',x:'🦅',vox:480,sig:'Vuelo rasante',sk:['#c084fc','#3b0764'],hit:'Más rápido, {n}. ¡Más rápido!',hurt:'No… no puede ser.'},
 toro:{fx:'shake',x:'🐂',vox:100,sig:'Embestida',sk:['#f43f5e','#4c0519'],hit:'¡Sin lista no hay barras!',hurt:'Hmpf… pasas, por ahora.'},
 reina:{fx:'glow',x:'💎',vox:420,sig:'Corona de neón',sk:['#ec4899','#500724'],hit:'La noche manda, cariño.',hurt:'Eso… me ha tocado.'},
 mudo2:{fx:'glitch',x:'🪧',vox:140,sig:'Silencio total',sk:['#8b5cf6','#1e1b4b'],hit:'(cartel: «Otra vez»)',hurt:'(cartel: «Mejoraste»)'},
 cobra:{fx:'pulse',x:'💰',vox:110,sig:'Deuda eterna',sk:['#a3a3a3','#171717'],hit:'Todo se cobra, {n}.',hurt:'Eso no estaba en el contrato.'},
 pixel:{fx:'glitch',x:'🎧',vox:520,sig:'Remix traidor',sk:['#14b8a6','#042f2e'],hit:'Es el negocio, {n}.',hurt:'Lo merecía…'},
 hierro:{fx:'shake',x:'⚙️',vox:130,sig:'Martillo del Maestro',sk:['#94a3b8','#0f172a'],hit:'¡Golpe de yunque!',hurt:'El Maestro me lo advirtió…'},
 gelido:{fx:'ice',x:'❄️',vox:200,sig:'Barra congelada',sk:['#38bdf8','#082f49'],hit:'Frío. Como tus rimas.',hurt:'Mi hielo… se agrieta.'},
 sombra2:{fx:'fade',x:'🌑',vox:95,sig:'Eclipse del Maestro',sk:['#475569','#020617'],hit:'La oscuridad no pierde.',hurt:'La luz… duele.'},
 cuchillo2:{fx:'shake',x:'🔪',vox:115,sig:'Revancha afilada',sk:['#dc2626','#450a0a'],hit:'Esto va por la última vez.',hurt:'Otra vez no…'},
 guardia:{fx:'pulse',x:'🛡️',vox:140,sig:'Muro de acero',sk:['#64748b','#0f172a'],hit:'No se pasa.',hurt:'Retrocedan… ¡no puede ser!'},
 vacio:{fx:'flame',x:'🕳️',vox:80,sig:'Vacío total',sk:['#e2e8f0','#1e1b4b'],hit:'Todo es vacío, {n}.',hurt:'Imposible… ¡yo lo compré todo!'}};
/* la media de historia del jugador empieza en 60: se reescala la de los rivales para mantener la dificultad */
Object.keys(RV).forEach(k=>{const r=RV[k];r.p=Math.round(40+(r.p-56)*.694);Object.assign(r,RX[k]||{})});
const NA=['Métricas','Respuesta','Ingenio','Punchline','Flow','Coherencia','Puesta en escena','Doble tempo'];

/* ---------- constructores de escenas ---------- */
const sy=(w,t,o)=>({k:'say',w,t,...o});
const q=(t,o,x)=>({k:'q',t,o:o.map(a=>({t:a[0],ok:!!a[1],why:a[2]||'',fl:a[3],c:a[4]})),...x});
const rm=(t,ok,b1,b2,x)=>q(t,[[ok,1],[b1,0,'No rima. Una barra que no cierra pierde la ronda.'],[b2,0,'Suena bien, pero no rima con la barra.']],{tipo:'Freestyle',...x});
const fi=(r,x)=>({k:'f',r:RV[r],...x});
const be=(t,rd,need,sp)=>({k:'b',t,rd,need,sp});
const fd=(t,item,coins,col)=>({k:'find',t,item,coins,col});
const gv=(item,t)=>({k:'give',item,t});
const ls=(item,t)=>({k:'lose',item,t});
const IF=(f,v,s)=>({...s,if:[f,v]});
const NOT=(f,v,s)=>({...s,ifnot:[f,v]});

/* ---------- la historia ---------- */
const CH=[
{n:'Barrio Bajo',ic:'🏚️',lugar:'Calle',ti:'Voz del Barrio',b:'Sin crew, sin nombre y con un micrófono prestado.',c:['#475569','#1e293b'],ms:[
 {t:'Micrófono prestado',pay:40,steps:[
  sy('narr','Barrio Bajo. Aquí las luces de la ciudad no llegan, pero las rimas sí. {n}, una carta legendaria que nadie quiere mirar de frente, lleva tres noches durmiendo bajo un puente con un micrófono que no es suyo.'),
  sy('pelusa','Ey, {n}. Te vi dormir bajo el puente con ese micro. Es de mi hermano. ¿Lo devuelves o lo hablamos en rima?'),
  q('Pelusa y su gente te rodean. ¿Qué haces?',[['Devuelvo el micro y salgo corriendo',0,'En el barrio, quien corre el primer día corre toda la vida. Perdiste el respeto antes de empezar.'],['Acepto el reto: si gano, el micro es mío',1],['Les digo que me confundieron con otra persona',0,'Nadie te creyó. Una carta legendaria no pasa desapercibida.']]),
  sy('pelusa','Tú lo pediste. ¡Que suene el beat!'),
  fi('pelusa',{hint:1}),
  sy('pelusa','Está bien, está bien... quédate el micro. Pero Cuchillo se va a enterar de ti, {n}.'),
  gv('Micrófono del Barrio','Pelusa te deja el micrófono de su hermano. Desde hoy es tuyo.'),
  sy('narr','Primera noche, primera victoria. El barrio ya sabe tu nombre.')]},
 {t:'La esquina de Mamá Kora',pay:45,steps:[
  sy('narr','Con el estómago vacío, sigues el olor a sopa hasta una esquina donde una señora grita más fuerte que cualquier parlante.'),
  sy('kora','¿Tú eres {n}? Vi lo que hiciste con Pelusa. Siéntate, que nadie rapea con la barriga vacía.'),
  sy('kora','Dos reglas del barrio: no hables mal de quien te da de comer, y nunca le des la espalda a quien te reta.'),
  q('Un vecino se burla de la sopa de Mamá Kora delante de todos. ¿Qué haces?',[['Me río con él para caerle bien',0,'Reírte de quien te dio de comer rompe la primera regla.'],['Defiendo a Mamá Kora con una rima, sin faltarle el respeto a él',1,'','kora|fiel'],['Hago como que no oigo nada',0,'Quedarte callado también es una forma de traicionar.']]),
  q('Pelusa aparece y te reta otra vez, pero esta vez de espaldas, para humillarte. ¿Cómo respondes?',[['Me doy la vuelta y sigo comiendo',0,'Segunda regla: nunca le des la espalda a quien te reta.'],['Lo miro de frente y acepto el reto',1],['Le tiro la sopa encima',0,'Eso no es rap, es un desastre. Y Mamá Kora no te lo perdona.']]),
  fd('👀 Bajo la mesa hay un papel doblado con letras desordenadas.','Nota de Mamá Kora',15,'b1'),
  sy('kora','Esa letra es del Maestro Lírico, {n}. Le escribía versos a mi marido, que en paz descanse... guárdala. Duerme en el cuarto de atrás. En este barrio, la familia se elige.')]},
 {t:'Chispa y el teléfono roto',pay:50,steps:[
  sy('narr','Del otro lado de la pared, alguien graba rimas con un teléfono que tiene la pantalla rota.'),
  sy('chispa','¡Eh! ¿Tú eres {n}? ¡Soy Chispa! Grabo todo lo que pasa en el barrio. Necesito una barra tuya para mi canal.'),
  be('Chispa te pone un beat de prueba. Toca ¡Ahora! cuando la barra esté en lo verde.',3,2,1.1),
  rm('Chispa te da el principio: «Tengo la rima, tengo el control, levanto el micro y brilla el ___»','sol','luna','pared'),
  q('Chispa te pide tu mejor barra para su video, pero así tus rivales podrían aprendérsela. ¿Qué haces?',[['Se la presto: un amigo vale más que una barra',1,'','chispa|amigo'],['No se la presto: mis barras son mías',1,'','chispa|frio']],{tipo:'Decisión'}),
  IF('chispa','amigo',sy('chispa','¡Te debo una, {n}! Mi canal llega a toda la ciudad. Si necesitas algo, solo dime.')),
  IF('chispa','frio',sy('chispa','Está bien... pero no se me olvida que dijiste que no, {n}.')),
  fd('👀 Junto al teléfono roto, pegado con cinta adhesiva en la pared, hay un verso escrito a mano. No tiene firma.',null,10,'b2'),
  sy('narr','Alguien acaba de ver tu cara en una pantalla rota. Pronto la verá toda la ciudad.')]},
 {t:'El Mudo no perdona',pay:55,steps:[
  sy('narr','Al caer la noche, un tipo con capucha sale de la oscuridad. No dice una palabra. Solo te entrega una nota.'),
  sy('mudo','«Soy El Mudo. Ya no hablo, pero mis rimas gritan. Te reto, {n}.»'),
  q('El Mudo no habla; solo escribe y levanta carteles. Para ganarle, ¿qué haces primero?',[['Gritarle más fuerte que él',0,'Contra quien no habla, el ruido no impresiona.'],['Mantener la calma y responderle con barras precisas',1],['Taparle el micrófono',0,'Hacer trampa no es ganar, es perder con otro nombre.']]),
  fi('mudo',{hint:1}),
  sy('mudo','(levanta un cartel) «No fue suerte. Lo reconozco.»'),
  q('El Mudo perdió. ¿Cómo cierras la pelea?',[['Le aplaudo: fue un gran rival',1,'','mudo|respeto'],['Me burlo de él delante de todos',1,'','mudo|rencor']],{tipo:'Decisión'}),
  IF('mudo','respeto',sy('yo','El Mudo asiente despacio. En esta ciudad hay alguien que me respeta, aunque no hable.')),
  IF('mudo','rencor',sy('yo','El Mudo me mira sin parpadear. Voy a volver a verlo, y no será una charla amistosa.'))]},
 {t:'Rey del Callejón',boss:1,pay:120,steps:[
  sy('narr','Todo el Barrio Bajo se reúne en el Callejón Rojo. Tito Cuchillo, el rey de las esquinas, quiere conocer a la carta legendaria que sacudió su territorio.'),
  sy('cuchillo','{n}... mucho ruido para llevar tan poco aquí. Esto no es un juego, {n}: aquí se paga por hablar.'),
  IF('chispa','amigo',sy('chispa','¡Estoy grabando todo, {n}! ¡Toda la ciudad lo va a ver!')),
  sy('kora','Respira, {n}. Ya eres de este barrio.'),
  q('Cuchillo domina el Punchline, pero se desespera cuando le aceleran el ritmo. ¿Qué estrategia usas?',[['Responderle punchline contra punchline',0,'Es jugar en su terreno. Cuchillo lleva años ganando así.'],['Atacarlo con Flow y Doble tempo',1],['Quedarme callado esperando que se canse',0,'Contra un rey de esquina, el silencio es rendirse.']],{tipo:'Estrategia'}),
  fi('cuchillo',{hint:1,bo:5}),
  sy('cuchillo','No... no puede ser. Nadie me había... {n}.'),
  gv('Dirección: Estudio Fantasma, Calle Eco 12','Del bolsillo de Cuchillo cae un papel arrugado. Algo mucho más grande que el barrio te está esperando.')]}],
 sum:()=>'El barrio ya sabe tu nombre. Ganaste tu micrófono, tu cuarto en casa de Mamá Kora y a un rey de esquina. '+(lo().flags.chispa==='amigo'?'Chispa grabó todo y ahora es tu amigo. ':'Chispa quedó con la espina de tu «no». ')+(lo().flags.mudo==='respeto'?'El Mudo te respeta.':'El Mudo te guarda rencor.')},

{n:'El Estudio Fantasma',ic:'🎚️',lugar:'Estudio',ti:'Sombra del Estudio',b:'Una cinta rota, pasos en la oscuridad y una rival que no perdona.',c:['#7c3aed','#2e1065'],ms:[
 {t:'Puertas cerradas',pay:60,steps:[
  sy('narr','Calle Eco 12. Un cartel descolorido dice «Estudio Fantasma». Tres puertas, ninguna cede, y alguien acaba de apagar la luz de la calle.'),
  IF('chispa','amigo',sy('chispa','¡Te seguí, {n}! Dije que te debía una. Si te atoras, te soplo la respuesta.')),
  IF('chispa','frio',sy('chispa','No vine a ayudarte, {n}. Vine a grabar. Ni se te ocurra pedirme nada.')),
  q('Una puerta tiene la chapa oxidada, otra un candado nuevo y la tercera está entreabierta con luz. El polvo cubre las dos de los lados. ¿Cuál abres?',[['La entreabierta: la luz invita',0,'Es una trampa: tiene polvo en el marco. Nadie la usa hace años.'],['La del candado nuevo: alguien entra por ahí',1],['La oxidada: nadie la vigila',0,'Está soldada por el óxido. Perdiste el tiempo y alguien te vio.']],{tipo:'Observación',tm:20}),
  fd('👀 Detrás del candado hay una caja con una llave.','Llave del Estudio Fantasma',20,'b3'),
  be('El panel de seguridad suena a compás. Sigue el ritmo para desactivarlo.',3,2,1.0),
  sy('narr','Dentro huele a cinta vieja y a polvo. En la pared, un afiche: «Cypher Eterno». Alguien arrancó la esquina donde aparecía el micrófono dorado del Maestro Lírico.')]},
 {t:'La cinta rota',pay:65,steps:[
  sy('narr','En la cabina de grabación hay un reproductor con una cinta partida a la mitad. La voz que sale es grave, cansada, y es la del Maestro Lírico.'),
  sy('maestro','«...si alguien escucha esto, el micrófono no está perdido. Lo escondí donde solo suena lo que no se vende. Busca... el último cypher...» (se corta)'),
  fd('👀 En el suelo hay un trozo de cinta con un número escrito a mano: 7.','Fragmento de cinta «7»',20,'b4'),
  rm('Para reparar la cinta debes completar la barra que dejó el Maestro: «La palabra no se compra, la palabra se gana, no la vende el dinero ni la guardan en una ___»','ventana','caja','moneda',{tm:16}),
  q('Para pegar la cinta tienes un solo intento. ¿Qué haces?',[['La pego a toda prisa para no perder tiempo',0,'Se arrugó y la voz se perdió. La cinta no se arregla con prisa.'],['Alineo los dos bordes con cuidado y la pego despacio',1],['La tiro: seguro que no sirve',0,'Era la única pista del Maestro. No podías tirarla.']],{tipo:'Decisión'}),
  be('La cinta suena con un compás cada vez más rápido. ¡Mantén el ritmo!',4,3,0.95),
  sy('narr','La grabación se oye completa por un segundo. Después, en el pasillo, se oye algo que no es la cinta: pasos. Alguien más está en el estudio.')]},
 {t:'Pasos en la oscuridad',pay:70,steps:[
  sy('narr','Apagas las luces. Los pasos se detienen cuando tú te detienes. Alguien te sigue desde que entraste.'),
  q('No ves nada. Los pasos vienen de la izquierda, pero el eco los hace sonar de la derecha. ¿Hacia dónde te giras?',[['A la derecha, porque ahí suena',0,'Era el eco. Te golpeaste con un amplificador.'],['A la izquierda, donde el aire se mueve',1],['No me giro: espero a que se acerque',0,'Esperó a que bajaras la guardia. Te tiró al suelo.']],{tipo:'Observación',tm:14}),
  sy('narr','Una figura sin rostro salta desde la oscuridad con un micrófono en la mano. No dice quién es. Solo rima.'),
  fi('sombra',{hint:1}),
  sy('narr','La figura retrocede y se deshace entre las sombras. En el suelo queda un guante negro con un símbolo: un ave con las alas abiertas.'),
  gv('Guante negro con un ave','Quien te seguía trabajaba para alguien que usa un ave como firma. Y sabe exactamente quién eres.')]},
 {t:'Valkiria',pay:75,steps:[
  sy('narr','Al día siguiente, en la Plaza de las Rimas, todos hablan de ti. Y en el escenario central te espera alguien con alas pintadas en la chaqueta.'),
  sy('valk','Soy Valkiria. Mi gente te estuvo siguiendo. Dicen que eres la carta legendaria que nadie vio venir, {n}. Demuéstralo aquí, delante de todos.'),
  q('Si dices que no, el público te abuchea. Si aceptas, ella tiene la ventaja del escenario. ¿Qué haces?',[['Acepto, aunque sea su casa',1],['Acepto, pero pido que cambien el beat',1]],{tipo:'Decisión'}),
  sy('narr','Valkiria no improvisa: ya conocía cada una de tus barras. Gana ronda tras ronda, y la plaza entera ríe cuando tu micrófono se apaga a mitad de verso.'),
  sy('valk','Eso fue todo, {n}. Un nombre grande para tan poco micrófono.'),
  IF('chispa','amigo',sy('chispa','(en voz baja) Tranquila, {n}, no grabé nada. Yo no hago eso con los míos.')),
  IF('chispa','frio',sy('chispa','Lo tengo todo grabado, {n}. Y creo que va a gustarle a mucha gente.')),
  q('Humillada delante de todos, Valkiria se acerca y te dice algo en voz baja: «Don Vacío me ofreció un contrato. Lo rompí.» ¿Qué le respondes?',[['«Entonces tú y yo no somos tan distintas»',1,'','valk|respeto'],['«Mentirosa: todos se venden»',1,'','valk|desprecio']],{tipo:'Decisión'}),
  sy('valk','Veremos si en verdad eres una leyenda. Ven a buscarme cuando quieras la revancha.')]},
 {t:'Reto en vivo: Valkiria',boss:1,pay:150,steps:[
  sy('narr','Una semana después, la plaza se llena otra vez. Esta vez es transmisión en vivo: Chispa, Pelusa y media ciudad miran.'),
  sy('valk','Mismo escenario, {n}. Esta vez trae algo mejor que tu orgullo.'),
  IF('valk','desprecio',sy('valk','Me llamaste mentirosa, {n}. Esta ronda es por eso.')),
  IF('valk','respeto',sy('valk','Dijiste que tú y yo éramos parecidas. Vamos a comprobarlo, {n}.')),
  q('Valkiria domina la Respuesta, pero pierde el hilo cuando la obligan a improvisar con doble tempo. ¿Qué haces?',[['Contestarle barra por barra',0,'Es su especialidad. Te devolvió cada una mejorada.'],['Cambiar el compás y obligarla a seguirte',1],['Insultarla para desconcentrarla',0,'El público te abucheó. Perdiste el respeto de la plaza.']],{tipo:'Estrategia',tm:18}),
  fi('valk',{hint:1,bo:5}),
  sy('valk','(aplaude lento) Bien. Ahora sí eres una rival. Pero el Maestro no es el único que desapareció, {n}.'),
  gv('Cinta «Estudio Fantasma, sala B»','Valkiria deja caer una cinta. Alguien en la ciudad no quiere que encuentres el micrófono dorado.')]}],
 sum:()=>'El Estudio Fantasma te dio las primeras pistas del micrófono dorado y una rival de verdad. '+(lo().flags.valk==='respeto'?'Valkiria te respeta, aunque te lo haga difícil.':'Valkiria te guarda rencor desde la plaza.')},

{n:'Noche de Neón',ic:'🪩',lugar:'Club',ti:'Reina de la Noche',b:'Clubes, favores, deudas y un crew que armar.',c:['#db2777','#500724'],ms:[
 {t:'Lista de invitados',pay:75,steps:[
  sy('narr','La pista te lleva al Club Eclipse, el centro de la noche. Hay fila hasta la esquina y un portero del tamaño de una puerta.'),
  sy('toro','Soy Toro, el portero del Eclipse. Sin nombre en la lista no entras, {n}.'),
  q('Tu nombre no está en la lista. Detrás de ti, Valkiria y su gente miran. ¿Cómo entras?',[['Me cuelo por la parte de atrás',0,'Toro lo vio venir. Te sacó del club delante de todos.'],['Le pido que me deje demostrar con una ronda quién soy',1],['Le ofrezco monedas para que me deje pasar',0,'En el Eclipse, quien compra la entrada compra la deuda. Perdiste respeto.']],{tipo:'Decisión'}),
  fi('toro',{hint:1}),
  sy('toro','No hay lista que valga contra eso. Pasa, {n}. Pero cuida tu espalda: la noche cobra caro.'),
  sy('luna','(desde la barra) Ey, tú. Acabas de tumbar a Toro. Si quieres sobrevivir esta noche, ven aquí.')]},
 {t:'El club Eclipse',pay:80,steps:[
  sy('narr','Dentro, el Eclipse es luces, humo y un escenario donde se baten los mejores. En un rincón, una chica de pelo azul discute con un hombre de traje.'),
  sy('luna','Soy Luna. Canto, rimo y toco lo que haga falta. Ese del traje quiere que firme con Don Vacío. Si no firmo, me cierran los clubes.'),
  q('Luna te mira esperando una respuesta. El del traje te observa. ¿Qué haces?',[['La ayudo: le pido al DJ que corte la música y expongo al del traje',1,'','luna|leal'],['Me alejo: no es mi problema',1,'','luna|fria']],{tipo:'Decisión'}),
  IF('luna','leal',sy('luna','¡Nadie había dado la cara por mí, {n}! Cuando me necesites, mi voz es tuya.')),
  IF('luna','fria',sy('luna','Lo entiendo. Todos tienen sus problemas. Pero yo no olvido quién se queda y quién se va, {n}.')),
  rm('El DJ te lanza la barra: «Entró la leyenda a la pista, aquí nadie la para, el ritmo la sigue y la noche se ___»','prepara','termina','oscurece',{tm:15}),
  be('El escenario te espera. Sigue el compás del DJ sin fallar.',4,3,0.9),
  fd('👀 Entre los cables de la cabina del DJ asoma un casete viejo con un verso rayado en la etiqueta.',null,10,'b5'),
  sy('narr','El público se pone de pie. Un tipo de gafas oscuras, detrás de la cabina, te mira. Es DJ Pixel, y sonríe como si ya te conociera.')]},
 {t:'Favores y deudas',pay:85,steps:[
  sy('narr','En el Eclipse nada es gratis. Todo lo que ganaste esta noche tiene un precio.'),
  sy('pixel','Soy Pixel, el DJ de la casa. Me gusta ver a quien sube rápido. Pero la noche tiene reglas: aquí se pagan los favores.'),
  q('Alguien del club te ofrece pagar una deuda con un favor: llevar un sobre cerrado a Don Vacío. No sabes qué hay dentro. ¿Qué haces?',[['Lo llevo: una deuda menos',1,'','sobre|acepto'],['No lo llevo: no sé qué es',1,'','sobre|rechazo']],{tipo:'Decisión'}),
  IF('sobre','acepto',sy('yo','Llevo el sobre. Cuando lo entrego, nadie me da las gracias. Pero alguien anota mi nombre en una libreta.')),
  IF('sobre','rechazo',sy('yo','Dejo el sobre en la barra. Quien lo ofreció se aleja molesto. Tengo un enemigo menos amable... pero las manos limpias.')),
  q('Pelusa aparece borracho en la puerta: te debe un favor, pero tú ahora le debes uno a Mamá Kora. ¿A quién ayudas primero?',[['A Mamá Kora: quien da de comer va primero',1,'','kora|fiel'],['A Pelusa: así nos quitamos de enemigos',1,'','pelusa|aliado']],{tipo:'Decisión',tm:15}),
  q('Valkiria te desafía a una ronda relámpago. Para mantener tu fama, tienes que contestar rápido: la mejor respuesta a «¿quién eres?»',[['«Soy quien no vende su voz»',1],['«Soy la carta que nadie pidió»',0,'Es una respuesta a medias. No cierra la barra.'],['«Soy lo que tú quieras»',0,'Eso es venderte. El público lo notó.']],{tipo:'Relámpago',tm:8}),
  fd('👀 En la barra del Eclipse, bajo un posavasos, alguien dejó un verso con la misma letra que el casete.',null,10,'b6'),
  sy('narr','Al salir, el aire de la noche te pesa. Todos quieren algo de ti, y tú aún no sabes quién eres en esta ciudad.')]},
 {t:'Armando el crew',pay:90,steps:[
  sy('narr','Amaneció. Ya no puedes seguir sin respaldo: necesitas un crew de verdad. En una mesa del fondo del Eclipse, las opciones te miran.'),
  sy('pixel','Ya amaneció, {n}, y un crew no se arma solo. Yo me apunto: pongo los beats, tú pones la leyenda. Con eso no hay quien nos pare.'),
  q('Tu segundo integrante pondrá el estilo del crew. ¿A quién reclutas?',[['A Pelusa: ya no es enemigo y conoce el barrio',1,'','crew|pelusa'],['A Chispa: grabará todo lo que hagamos',1,'','crew|chispa',['chispa','amigo']],['A Chispa: sigue molesto contigo, pero nadie graba como él',1,'','crew|chispaf',['chispa','frio']],['A Luna: su voz abre cualquier puerta',1,'','crew|luna',['luna','leal']],['A Luna: guarda distancia contigo, pero su voz abre cualquier puerta',1,'','crew|lunaf',['luna','fria']]],{tipo:'Decisión'}),
  IF('crew','pelusa',sy('pelusa','¡Nadie me había ofrecido un lugar en un crew! Hasta se me quitaron las ganas de pelear por ese micro.')),
  IF('crew','chispa',sy('chispa','¡Voy a grabar la historia del crew que cambió la ciudad!')),
  IF('crew','luna',sy('luna','Tu voz y la mía, {n}. Con eso hacemos temblar el Eclipse.')),
  IF('crew','chispaf',sy('chispa','Voy, {n}. Pero esto es trabajo, no perdón. Todavía me acuerdo de tu «no».')),
  IF('crew','lunaf',sy('luna','Acepto. Pero que quede claro: una mesa compartida no borra la distancia.')),
  rm('Ensayo del crew: «Somos tres voces y suenan como una sola, ni el miedo nos frena ni el dinero nos ___»','controla','mueve','vence',{tm:14}),
  be('El crew ensaya la primera canción. ¡Que todos entren a tiempo!',5,4,0.85),
  sy('narr','El crew tiene nombre. Esa misma noche, la ciudad empieza a cantarlo. Y alguien, desde una mesa en penumbra, anota cada nombre en una lista.')]},
 {t:'La Reina del Neón',boss:1,pay:170,steps:[
  sy('narr','La noche termina con un reto que no puedes rechazar. La dueña de las pistas, La Reina del Neón, baja de su palco para enfrentarte.'),
  sy('reina','Todos dicen que eres leyenda, {n}. Aquí solo hay una reina. Pídeme permiso para seguir en mi ciudad.'),
  IF('luna','leal',sy('luna','¡Puedes con ella, {n}! ¡Todo el club está contigo!')),
  q('La Reina del Neón domina la Puesta en escena, pero se desconcentra cuando le contestan con Ingenio. ¿Qué haces?',[['Superarla en espectáculo: luces más fuertes',0,'En su club, su espectáculo siempre gana.'],['Dejarla hablar y contestarle con Ingenio',1],['Pedirle al DJ que baje el sonido',0,'Hacer trampa en su casa es perder dos veces.']],{tipo:'Estrategia',tm:16}),
  fi('reina',{hint:1,bo:5}),
  sy('reina','(se quita la corona un segundo) Tienes nivel, {n}. Mucho nivel. Por eso te lo digo: en tu crew hay alguien que le canta a Don Vacío.'),
  gv('Advertencia de La Reina','No sabes quién es. Pero a partir de ahora, cada sonrisa del crew parece tener doble sentido.')]}],
 sum:()=>'Entraste al Eclipse, hiciste crew y tumbaste a la Reina. '+(lo().flags.luna==='leal'?'Luna es tu amiga de verdad. ':'Luna quedó con distancia. ')+'Pero la Reina te avisó: alguien de tu círculo trabaja para Don Vacío.'},

{n:'La Traición',ic:'🗡️',lugar:'Calle oscura',ti:'Sin Miedo a la Traición',b:'Alguien de tu círculo trabaja para Don Vacío.',c:['#b91c1c','#450a0a'],ms:[
 {t:'Un micro menos',pay:95,steps:[
  sy('narr','El crew celebra hasta el amanecer en casa de Mamá Kora. Cuando despiertas, el micrófono que ganaste en el Barrio Bajo, el primero que fue tuyo, ya no está.'),
  ls('Micrófono del Barrio','Alguien entró en casa de Mamá Kora mientras dormían. Se llevó el micrófono, y con él, la primera prueba de que empezaste desde abajo.'),
  sy('kora','Lo siento, {n}. Anoche escuché pasos en la escalera y pensé que eran del crew.'),
  IF('kora','fiel',sy('kora','Me defendiste cuando nadie lo hizo. Ahora yo te defiendo a ti: voy a hablar con todo el barrio. Alguien vio algo.')),
  q('Ves tres posibles caminos. ¿Qué haces primero?',[['Gritarle al crew que alguien me traicionó',0,'Rompiste la confianza del grupo sin pruebas. Ahora todos se miran con sospecha.'],['Hablar con el crew uno por uno, en calma',1],['Callarme y vigilar por mi cuenta',0,'Sin el crew, no tienes ojos suficientes. El traidor aprovechó para escapar.']],{tipo:'Decisión',tm:18}),
  be('Persigues un rastro de pisadas por el callejón. ¡Sigue el ritmo de la carrera!',4,3,0.85),
  sy('narr','Al final del callejón, un papel clavado en la pared: «Uno menos, {n}. Quedan tus amigos.» Sin firma.')]},
 {t:'Sospechosos',pay:100,steps:[
  sy('narr','Reúnes a los cuatro que sabían dónde dormías esa noche. Todos juran inocencia. Pero alguien miente.'),
  sy('pelusa','Yo estaba con Mamá Kora, {n}. Pregúntale, pregúntale a quien quieras.'),
  sy('luna','Yo estaba en el escenario del Eclipse. Hay doscientas personas que me vieron.'),
  sy('chispa','Yo estaba grabando una transmisión. El video tiene la hora.'),
  sy('pixel','Yo... estaba solo en la cabina, {n}. Dormí ahí. Nadie me vio, es verdad. Pero nunca te haría eso.'),
  q('La puerta no fue forzada y el micrófono estaba sobre el amplificador, no dentro de una caja. ¿Qué te dice eso?',[['Que fue un desconocido muy hábil',0,'Un desconocido no habría sabido dónde estaba el micrófono.'],['Que alguien de dentro lo tomó con llave',1],['Que fue Pelusa por venganza',0,'Pelusa estaba con Mamá Kora. Acusaste a quien tenía coartada.']],{tipo:'Deducción',tm:20}),
  fd('👀 En el amplificador hay una huella de aceite de consola de mezclas.','Huella de aceite de consola',20,'b7'),
  q('Esa huella solo puede venir de alguien que trabaja con equipos de mezcla. ¿A quién miras?',[['A Pixel, pero sin acusarlo todavía',1],['A Luna, porque tiene los mismos equipos',0,'Luna no toca la consola. Falló tu deducción.']],{tipo:'Deducción'}),
  sy('narr','No tienes pruebas, solo una huella y una sospecha. Pero necesitas más antes de acusar a alguien de tu propio crew.')]},
 {t:'El regreso del Mudo',pay:105,steps:[
  sy('narr','Esa noche, en la entrada del Eclipse, una figura con capucha te espera. No habla. Pero levanta un cartel.'),
  IF('mudo','rencor',sy('mudo','(cartel) «Te burlaste de mí, {n}. Entrené cada noche desde entonces.»')),
  IF('mudo','respeto',sy('mudo','(cartel) «Me trataste con respeto, {n}. Por eso te quiero ver con tu mejor nivel.»')),
  IF('mudo','rencor',sy('mudo','(cartel) «Esta vez no me vas a ganar, {n}.»')),
  q('El Mudo ahora domina la Coherencia, pero pierde el ritmo cuando le meten Doble tempo. ¿Qué haces?',[['Atacarlo con Coherencia: mejor que él',0,'Entrenó meses en eso. Te superó en cada barra.'],['Acelerar con Doble tempo y mantener tu línea',1],['Quedarte en silencio como él',0,'El silencio ya no te sirve contra alguien que entrenó tanto para este duelo.']],{tipo:'Estrategia',tm:16}),
  fi('mudo2',{hint:1}),
  IF('mudo','respeto',sy('mudo','(cartel) «Buen combate. Si necesitas ayuda, avísame. Sé quién se llevó tu micrófono.»')),
  IF('mudo','rencor',sy('mudo','(cartel) «Ganaste otra vez. Pero no te debo nada. Lo que sé, me lo guardo.»')),
  sy('narr','Algo en el aire cambió. El Mudo no es el único que te vigilaba esta noche.')]},
 {t:'Cara a cara',pay:110,steps:[
  sy('narr','En un estacionamiento vacío, un hombre de traje gris te espera apoyado en un auto negro. No lleva micrófono. Lleva un maletín.'),
  sy('cobra','Me llaman El Cobrador. Vengo de parte de Don Vacío. Tu fama le interesa, {n}.'),
  IF('sobre','acepto',sy('cobra','Tú me llevaste el sobre desde el Eclipse. Quien cumple favores encaja en mi lista.')),
  IF('sobre','rechazo',sy('cobra','Dejaste mi sobre en la barra del Eclipse. Nadie me hace eso dos veces.')),
  q('El Cobrador abre el maletín: contratos, monedas y un micrófono dorado falso. «Todo es tuyo si firmas». ¿Qué haces?',[['Firmo: nadie me va a ofrecer algo así otra vez',0,'La palabra no se compra. Firmaste y perdiste tu voz. La historia termina aquí.'],['Rompo el contrato delante de él',1],['Pido tiempo para pensarlo',0,'En el mundo de Don Vacío, pensar es aceptar.']],{tipo:'Decisión',tm:15}),
  sy('cobra','Entonces lo haremos a la manera difícil. Todo tiene precio, {n}.'),
  fi('cobra',{hint:1}),
  sy('cobra','(guarda el maletín) Un consejo gratis: alguien de tu crew ya firmó. Mírale el bolsillo.'),
  fd('👀 Del maletín abierto se cayó un papel arrugado. Es un verso tachado, como si alguien hubiera querido borrarlo.',null,10,'b8'),
  gv('Recorte de contrato con tinta fresca','En el suelo queda una hoja rota. Reconoces la firma: alguien de tu crew vendió su voz.')]},
 {t:'El Traidor',boss:1,pay:190,steps:[
  sy('narr','En la cabina del Eclipse, a oscuras, solo brilla la consola de mezclas. Frente a ella, DJ Pixel, de espaldas.'),
  q('En la cabina del Eclipse, DJ Pixel te da la espalda. Tienes la huella de aceite, el contrato y la advertencia de La Reina. ¿Cómo lo confrontas?',[['Le grito delante de todos',0,'Se defendió con el público a su favor. Perdiste la ventaja.'],['Le muestro el contrato y espero a ver cómo reacciona',1],['Me voy y finjo que no sé nada',0,'Pixel supo que lo habías descubierto. Cerró la cabina con llave.']],{tipo:'Confrontación',tm:18}),
  sy('pixel','Lo siento, {n}. De verdad. Me dijeron que si no te entregaba, cerraban el club donde crecí.'),
  IF('luna','leal',sy('luna','(desde la puerta) No, Pixel... ¿cómo pudiste?')),
  sy('pixel','Pero ya firmé, y hay una deuda que pagar. Si quieres que te perdone, gáname.'),
  fi('pixel',{hint:1,bo:5}),
  sy('pixel','Gané lo que quería: saber que sí eres de verdad. Lo hice por miedo. No por maldad.'),
  sy('pixel','El micrófono lo robé yo, {n}. Lo iba a entregar al Cobrador, pero no pude. La nota de la pared la escribió Don Vacío, no yo.'),
  gv('Micrófono del Barrio','Pixel te devuelve el micrófono con el que empezaste.'),
  q('Pixel está de rodillas, sin micrófono. ¿Qué haces?',[['Lo perdono, pero que deje de trabajar para Don Vacío',1,'','pixel|perdon'],['Lo expulso del crew para siempre',1,'','pixel|expulsado']],{tipo:'Decisión'}),
  IF('pixel','perdon',sy('pixel','Juro que voy a compensarlo. Voy a hacerles ver a todos qué hay detrás de Don Vacío.')),
  IF('pixel','expulsado',sy('yo','Pixel se marcha sin mirar atrás. El crew se queda en silencio. Algunas heridas tardan en curarse.')),
  sy('narr','El traidor ya no es un secreto. Y tu historia apenas empieza.')]}],
 sum:()=>'El traidor era Pixel, y tu crew casi se rompe. '+(lo().flags.pixel==='perdon'?'Lo perdonaste y ahora te debe una. ':'Lo expulsaste y el crew quedó marcado. ')+'Don Vacío ya sabe quién eres, y sigue tras el micrófono dorado.'},

{n:'Las Siete Arenas',ic:'🏟️',lugar:'Arena',ti:'Campeón de las Arenas',b:'El torneo clandestino donde se esconde la verdad del Maestro.',c:['#d97706','#431407'],ms:[
 {t:'La invitación negra',pay:110,steps:[
  sy('narr','Una mañana, un sobre negro aparece bajo la puerta de Mamá Kora. Dentro, una sola tarjeta: «Las Siete Arenas. Invitación única. Los vencedores conocerán la verdad.»'),
  sy('kora','No me gusta esto, {n}. Ese sobre negro que apareció bajo la puerta trae una invitación: «Las Siete Arenas. Invitación única. Los vencedores conocerán la verdad.» Los sobres negros nunca traen cosas buenas. Pero tampoco puedes quedarte de brazos cruzados.'),
  q('Las reglas del torneo: siete arenas, siete jefes, y quien pierde queda eliminado. Debes elegir cómo prepararte.',[['Entrenar por mi cuenta, para que nadie conozca mis barras',1,'','prep|sola'],['Entrenar con el crew, para que me ayuden a corregir',1,'','prep|crew']],{tipo:'Decisión'}),
  IF('chispa','amigo',sy('chispa','Te grabé las rondas del Estudio. Ya vi cómo respiras antes de cada barra. Lo uso para entrenarte.')),
  IF('mudo','respeto',sy('mudo','(cartel) «Voy contigo. Sé de qué lado estás.»')),
  rm('Práctica: «Siete arenas, siete jefes, siete historias que contar, y yo sin miedo vengo a ___»','ganar','rendirme','huir'),
  be('El primer ensayo es contra reloj. Mantén el ritmo del metrónomo.',5,4,0.8),
  sy('narr','La ciudad despierta con rumores: el torneo clandestino existe, y está a punto de empezar.')]},
 {t:'Primera arena',pay:115,steps:[
  sy('narr','Una nave industrial abandonada. En el centro, un ring de acero, y sobre él, un hombre enorme con un micrófono en forma de martillo.'),
  IF('prep','crew',sy('yo','Mi crew me corrigió la guardia durante el entrenamiento. (🛡️ +1 escudo)',{fx:{sh:1}})),
  IF('prep','sola',sy('yo','Entrené por mi cuenta, y en este ring nadie conoce mis barras. (rival −2)',{fx:{rb:-2}})),
  sy('hierro','Soy Hierro, el del micrófono martillo. Fui alumno del Maestro Lírico. Me enseñó que la palabra no se compra... y luego Don Vacío me quitó hasta el nombre.'),
  q('Hierro domina el Flow, pero sus Métricas son lentas. ¿Cómo lo enfrentas?',[['Ganar en Flow: es su mejor arma',0,'Ahí no tienes ventaja. Hierro lleva años perfeccionándolo.'],['Cortarlo con Métricas rápidas y precisas',1],['Quedarte en un solo ritmo',0,'Un ritmo repetido es un blanco fácil para su martillo.']],{tipo:'Estrategia',tm:16}),
  fi('hierro',{hint:1}),
  sy('hierro','Perdí... pero no me siento derrotado. Te voy a contar algo: el Maestro no desapareció. Alguien lo escondió.'),
  fd('👀 En el micrófono de Hierro hay una inscripción: «Para el que no se vende».','Micrófono de Hierro (grabado)',25,'b9'),
  sy('narr','Una arena menos. Seis para llegar a la verdad.')]},
 {t:'Sangre fría',pay:120,steps:[
  sy('narr','Las arenas 2, 3, 4 y 5 son un solo corredor. No hay tiempo de pensar: cada decisión se paga con segundos.'),
  rm('Arenas 2 a 5: un solo corredor y cero tiempo para pensar. Arena 2: el rival lanza «Hablas de fama, pero tu fama es de cuento, no pasas de ser un simple ___»','intento','dinero','camino',{tm:10}),
  q('Arena 3: tres puertas, tres rivales. Solo una está desprotegida. «La que más ruido hace es la más débil.» ¿Cuál eliges?',[['La que suena más fuerte',1],['La que está en silencio',0,'El silencio era una trampa. Te encerraron.'],['La del medio, por equilibrio',0,'No existía el equilibrio. Cayó una reja.']],{tipo:'Relámpago',tm:8}),
  rm('Arena 4: el rival lanza «Soy hielo en tu cuello, soy frío en tu pared, no hay quien me derrite ni quien me haga ___»','ceder','volar','dormir',{tm:9}),
  be('Arena 5: el compás se acelera. ¡Un fallo y quedas fuera!',5,4,0.62),
  sy('gelido','Soy Gélido. Lo que sientes aquí no es miedo, es frío. Ni una barra tuya me llega, {n}.'),
  fi('gelido',{hint:1}),
  sy('gelido','Tu rima... me recordó a alguien. Al Maestro.'),
  sy('narr','Cuatro arenas en una sola noche. Tus manos siguen firmes. Lo que viene será peor.')]},
 {t:'El pasado del Maestro',pay:125,steps:[
  sy('narr','En la arena 6 no hay rival. Solo una sala oscura con un proyector antiguo y una cinta con un solo nombre: «Maestro Lírico».'),
  sy('maestro','(en la cinta del proyector) «Fundé el Cypher Eterno para que nadie vendiera su palabra. Don Vacío fue mi mejor alumno. Cuando le dije que no a su contrato, me encerró en el sótano de la Arena Central.»'),
  q('El video se detiene. Una voz te susurra: «Ahora sabes demasiado. Puedes irte o seguir.» ¿Qué haces?',[['Me voy: es demasiado peligroso',0,'Te rendiste a mitad de camino. La ciudad sigue sin voz.'],['Sigo: el Maestro necesita ayuda',1],['Rompo el proyector para que nadie lo vea',0,'Destruiste la única prueba que tenías.']],{tipo:'Decisión',tm:15}),
  fd('👀 Debajo del proyector hay una llave oxidada con un número: 7.','Llave oxidada «7»',30,'b10'),
  IF('pixel','perdon',sy('pixel','(por radio) {n}, esa llave abre el sótano de la Arena Central. Don Vacío cree que la perdió... y yo conozco el camino.')),
  q('El video termina: «La palabra no se compra. Si alguien lo escucha, que busque el último cypher.» ¿Qué haces con la cinta?',[['La guardo: puede salvar al Maestro',1,'','cinta|guardada'],['La difundo por toda la ciudad',1,'','cinta|difundida']],{tipo:'Decisión'}),
  be('El proyector se acelera. ¡Sigue el ritmo antes de que se apague!',5,4,0.7),
  sy('narr','El Maestro Lírico no desapareció. Lo encerraron. Y la séptima arena guarda el resto.')]},
 {t:'La sombra del Maestro',boss:1,pay:220,steps:[
  sy('narr','La séptima arena es un teatro vacío, con una sola luz en el escenario. De la penumbra sale una figura encapuchada con un micrófono idéntico al dorado.'),
  sy('maestro','(en grabación) «Mi alumna más fiel cuida esta arena. Se llama La Sombra. Fue la única que no se vendió... pero Don Vacío la convenció de que yo la había abandonado.»'),
  sy('narr','La Sombra no es un monstruo: es una alumna herida, y quiere pelear con la última persona que cree en el Maestro.'),
  q('La Sombra domina la Puesta en escena, pero se desarma cuando le contestan con Respuesta directa. ¿Qué haces?',[['Superarla en show: luces y gestos',0,'En su arena, su espectáculo siempre gana.'],['Contestarle cada barra de frente, sin adornos',1],['Pedirle piedad antes de empezar',0,'No hay piedad en la séptima arena. Perdiste.']],{tipo:'Estrategia',tm:16}),
  fi('sombra2',{hint:1,bo:5}),
  sy('narr','La Sombra baja el micrófono. Detrás de la capucha, una voz entrecortada.'),
  sy('maestro','(La Sombra) «Yo pensaba que el Maestro me había dejado. Si tú crees en él, yo también.»'),
  gv('Plano del subsuelo','La Sombra te entrega un plano del subsuelo de la Arena Central. Con tu llave oxidada ya sabes dónde está el sótano. Solo queda subir al trono y enfrentarte a Don Vacío.')]}],
 sum:()=>'Pasaste las siete arenas y descubriste la verdad: el Maestro Lírico está encerrado en el sótano de la Arena Central. '+(lo().flags.cinta==='difundida'?'La ciudad ya escuchó su voz.':'Guardas su cinta como un secreto.')},

{n:'El Último Cypher',ic:'🌆',lugar:'Arena Central',ti:'Leyenda del Último Cypher',b:'Todos los hilos se juntan en la Arena Central.',c:['#0ea5e9','#082f49'],ms:[
 {t:'Aliados',pay:130,steps:[
  sy('narr','La víspera de la batalla final. En la casa de Mamá Kora, la mesa está llena. Los que quedaron de tu lado se juntan.'),
  IF('chispa','amigo',sy('chispa','¡Estoy listo, {n}! Voy a transmitir la batalla a toda la ciudad. Nadie lo va a poder apagar.')),
  IF('mudo','respeto',sy('mudo','(cartel) «Aquí estoy. Esta vez, a tu lado.»')),
  IF('luna','leal',sy('luna','Mi voz es tuya, {n}. Aunque me cueste los clubes.')),
  IF('luna','fria',sy('luna','No voy a estar mañana, {n}. Don Vacío me cerró el club, y tú nunca diste la cara por mí.')),
  IF('kora','fiel',sy('kora','Yo preparo la sopa. Y si alguien se mete contigo, lo saco a escobazos, {n}.')),
  IF('pixel','perdon',sy('pixel','Yo pongo los beats. Esta vez sin traiciones, {n}.')),
  IF('crew','pelusa',sy('pelusa','Sigo en el crew, {n}. Hasta el final.')),
  q('Es la víspera de la batalla final y la mesa de Mamá Kora está llena. Ella te pregunta cómo quieres dividir las tareas. ¿Qué haces?',[['Cada quien hace lo suyo, y yo me enfoco en Don Vacío',1],['Doy órdenes a todos, para controlar cada detalle',0,'Un crew no se maneja con órdenes. Se dividió y perdiste confianza.']],{tipo:'Decisión'}),
  be('Último ensayo del crew. ¡Que no falle nadie!',5,4,0.7),
  fd('👀 Bajo el mantel de Mamá Kora hay un papel doblado en cuatro. Otro verso, con la misma letra de siempre.',null,10,'b11'),
  sy('narr','Mañana, el último cypher. Esta noche, la ciudad entera contiene el aliento.')]},
 {t:'Rivales que cambian de bando',pay:135,steps:[
  sy('narr','En el camino a la Arena Central, tus viejos rivales salen a tu paso. Algunos quieren detenerte. Otros quieren acompañarte.'),
  IF('pelusa','aliado',NOT('crew','pelusa',sy('pelusa','Aunque no lo creas, {n}, yo te debo una. Voy contigo.'))),
  sy('cuchillo','Hace tiempo que no nos vemos, {n}. Don Vacío me prometió lo que tú me quitaste: mi corona.'),
  q('Tito Cuchillo te bloquea el paso. Puedes retarlo o intentar convencerlo. ¿Qué haces?',[['Lo reto: no hay otra manera',1],['Intento convencerlo con palabras',0,'No quiso escuchar. Te empujó fuera del camino.']],{tipo:'Decisión',tm:14}),
  IF('pixel','expulsado',sy('pixel','(desde los altavoces de Don Vacío) Me dieron una cabina nueva, {n}. Hoy el beat es mío… y suena contra ti. (rival +5)',{fx:{rb:5}})),
  fi('cuchillo2',{hint:1}),
  sy('cuchillo','Don Vacío me mintió. Me prometió todo y no me dio nada. No voy a estorbarte más, {n}.'),
  IF('mudo','rencor',sy('mudo','(cartel) «Aún te guardo rencor. Pero no soy de Don Vacío. Pasa.»')),
  sy('narr','Algunos rivales se quedaron en el camino. Otros ya no son enemigos. En esta ciudad, todos eligen de qué lado están.')]},
 {t:'Valkiria decide',pay:140,steps:[
  sy('narr','Frente a la Arena Central, Valkiria te espera con las alas pintadas y una mirada que no sabes leer.'),
  IF('valk','respeto',sy('valk','Me dijiste que éramos parecidas. Todavía no sé si me gustó.')),
  IF('valk','desprecio',sy('valk','Me llamaste mentirosa. Todavía lo recuerdo, {n}.')),
  sy('valk','Don Vacío me ofreció la corona si te detenía. O puedo ayudarte y perder todo lo que tengo.'),
  q('Valkiria duda entre su orgullo y la ciudad. ¿Qué le dices?',[['«No te pido que me ayudes. Te pido que elijas lo que te haga sentir limpia»',1,'','valk|perdon'],['«Si te quedas con él, te vas a arrepentir toda la vida»',1,'','valk|orgullo']],{tipo:'Decisión'}),
  IF('valk','perdon',sy('valk','(baja el micrófono) Nadie me había hablado así. Voy contigo, {n}. Pero que quede claro: esta vez, no pierdas.')),
  IF('valk','orgullo',sy('valk','No necesito tu sermón. Voy a pensarlo. Si entras sin mí, no me esperes.')),
  rm('Antes de entrar, Valkiria te reta a una barra final: «Dos voces suben al trono sin pedir perdón, y lo que no se compra se llama ___»','corazón','dinero','ciudad',{tm:12}),
  be('Último duelo de práctica con Valkiria.',5,4,0.65),
  sy('narr','Valkiria eligió. Ahora solo falta Don Vacío.')]},
 {t:'Subida al trono',pay:150,steps:[
  sy('narr','La Arena Central. Miles de personas esperan. La escalera hacia el trono está llena de guardias, cada uno con su propio micrófono.'),
  q('Los guardias están en tres filas. La fila de la izquierda es la más fuerte, la del centro, la más ruidosa, y la de la derecha, la más lenta. ¿Por dónde subes?',[['Por la izquierda, para impresionar',0,'Eran los más fuertes. Te arrasaron.'],['Por el centro, a pesar del ruido',0,'El ruido te desorientó. Perdiste el ritmo.'],['Por la derecha, aprovechando que son lentos',1]],{tipo:'Relámpago',tm:9}),
  be('Los guardias aceleran el compás. ¡Mantén el ritmo!',6,5,0.58),
  IF('chispa','frio',sy('chispa','(por el altavoz de Don Vacío) Perdón, {n}. Una vez me dijiste que no… y él pagó mejor. Los guardias ya vieron tu video. (rival +5)',{fx:{rb:5}})),
  fi('guardia',{hint:1}),
  q('El último guardia te ofrece una salida: «Si te rindes, te dejo ir con todos tus amigos». ¿Qué haces?',[['Me rindo: así salvo a mis amigos',0,'La ciudad no necesita a alguien que huye.'],['Rechazo: mis amigos y yo ganamos juntos',1]],{tipo:'Decisión',tm:10}),
  fd('👀 En uno de los escalones, entre las botas de los guardias, brilla un último trozo de cinta con un verso.',null,10,'b12'),
  sy('narr','El público ruge. Las luces se encienden. Allá arriba, en el trono más alto, alguien sonríe con una corona vacía.')]},
 {t:'El Último Cypher',boss:1,pay:400,steps:[
  sy('narr','La Arena Central. Miles de voces. En el centro, un trono, y en él, Don Vacío, con el micrófono dorado en las manos.'),
  sy('vacio','Llegaste, {n}, y ya tengo el micrófono dorado en las manos. Una carta legendaria con tanta fama y tan poca suerte. Todo el mundo se vende. Tú también.'),
  IF('chispa','amigo',sy('chispa','(por altavoz) ¡La ciudad entera te está viendo, {n}! Don Vacío pierde seguridad. (rival −2)',{fx:{rb:-2}})),
  IF('luna','leal',sy('luna','(desde el coro) ¡Yo te sostengo la voz, {n}! (🛡️ +1 escudo)',{fx:{sh:1}})),
  IF('kora','fiel',sy('kora','(sube al escenario con un plato de sopa) Respira hondo, mi vida. Nadie te toca mientras yo esté aquí. (🛡️ +1 escudo)',{fx:{sh:1}})),
  IF('mudo','respeto',sy('mudo','(cartel) «Yo le corto el sonido cuando haga trampa.» (rival −2)',{fx:{rb:-2}})),
  IF('pixel','perdon',sy('pixel','(en la cabina) Le descuadro el beat a Don Vacío. Esta vez, a tu favor. (rival −2)',{fx:{rb:-2}})),
  IF('valk','perdon',sy('valk','(a tu lado, con las alas pintadas) Aquí tienes quien te cubra. Dale con todo. (rival −2)',{fx:{rb:-2}})),
  IF('valk','orgullo',sy('valk','(desde el palco de Don Vacío) Te avisé que no me esperaras, {n}. (rival +4)',{fx:{rb:4}})),
  IF('cinta','guardada',sy('yo','Saco la cinta del Maestro y la pongo en los altavoces de la arena. Don Vacío escucha la voz de su antiguo maestro. (rival −2)',{fx:{rb:-2}})),
  IF('cinta','difundida',sy('yo','La ciudad ya escuchó la cinta del Maestro, y el público corea: «La palabra no se compra». (🛡️ +1 escudo)',{fx:{sh:1}})),
  q('Don Vacío domina la Respuesta, pero pierde el hilo cuando le contestan con Coherencia. ¿Qué haces?',[['Contestarle a su ritmo',0,'Tiene demasiada experiencia en eso.'],['Ordenar mis barras y mantener una sola línea',1],['Insultarlo para desconcentrarlo',0,'Don Vacío lo esperaba. Te devolvió el golpe.']],{tipo:'Estrategia',tm:16}),
  fi('vacio',{hint:1,bo:5}),
  sy('vacio','(lanza el micrófono dorado a tus pies) Con esto la ciudad rima a tu orden. Tómalo. Seremos socios.'),
  q('El micrófono dorado está a tus pies. Todos esperan. ¿Qué haces?',[['Lo tomo: con él puedo cambiar la ciudad',0,'La palabra no se compra, ni siquiera cuando es de oro. Don Vacío ganó.'],['Lo rompo: la palabra no se compra',1]],{tipo:'Decisión final',tm:20}),
  sy('yo','El micrófono dorado se hace pedazos. En el sótano de la Arena Central, la cerradura de mi llave oxidada cede y una puerta se abre.'),
  sy('maestro','{n}... tú me liberaste. La palabra no se compra. Y tu voz, desde el primer día, fue la única que no cobró.'),
  sy('yo','Ahora el Cypher Eterno vuelve a encenderse. Y esa noche, la ciudad entera canta mi nombre.')]}],
 sum:()=>'Venciste a Don Vacío y el Cypher Eterno volvió a encenderse.'}];

const ALL=[];CH.forEach((c,ci)=>c.ms.forEach((m,i)=>{m.id=ALL.length+1;m.ch=ci;m.i=i;m.ready=1;ALL.push(m)}));
['calle','estudio','club','oscura','arena','central'].forEach((a,i)=>{if(CH[i])CH[i].amb=a});
const M_=id=>id>=1001?SEC[id-1001]:id===999?FM:ALL[id-1];
/* ---------- 15 FAVORES (misiones secundarias del modo libre): se desbloquean al terminar misiones de la historia ---------- */
const sec=(n,need,npc,t,b,pay,steps)=>({id:1000+n,sec:1,need,npc,t,b,pay,steps,ready:1,ch:Math.floor((need-1)/5),i:0});
const SEC=[
 sec(1,2,'ambar','Flores para el barrio','Ámbar necesita manos para repartir ramos antes del amanecer.',250,[
  sy('narr','Antes de que salga el sol, una chica con las manos manchadas de pintura te hace señas desde una esquina llena de flores.'),
  sy('ambar','Soy Ámbar. Vendo flores de día y pinto muros de noche. Hoy tengo doce ramos que entregar y nadie que me ayude, {n}.'),
  q('Tienes tres entregas: una panadería que abre temprano, una señora enferma y un club que no abre hasta la noche. ¿En qué orden las haces?',[['Panadería, señora y club al final',1],['Club primero: paga mejor',0,'El club estaba cerrado y los ramos se marchitaron al sol.'],['La señora al final, que no tiene prisa',0,'La señora esperaba su ramo desde temprano. Llegaste tarde.']],{tipo:'Decisión',tm:20}),
  rm('Un vecino te pide que acompañes el ramo con una barra: «Flor que nace en la acera sin pedirle permiso al sol, florece igual y se atreve a ___»','brillar','callar','dormir',{tm:15}),
  be('Cargas los ramos corriendo. ¡Sigue el paso sin que se caigan!',3,2,1.0),
  sy('ambar','Nadie me había ayudado así. Quédate este ramo, {n}: es tuyo.'),
  gv('Ramo de Ámbar','Un ramo pequeño y colorido. Huele a barrio, a pintura y a amanecer.')]),
 sec(2,4,'kora','La sopa de los vecinos','Mamá Kora tiene una olla enorme y veinte vecinos esperando.',250,[
  sy('narr','Mamá Kora tiene una olla del tamaño de un tambor y una fila de vecinos que da la vuelta a la manzana.'),
  sy('kora','{n}, hoy no me alcanzan las manos. Ayúdame a repartir, que quien da de comer manda en este barrio.'),
  q('Un vecino no tiene plato y otro se quiere colar por segunda vez. ¿Qué haces?',[['Le doy un plato al primero y le explico al otro que alcanza para todos',1],['Le quito el plato al que se coló sin decir nada',0,'Armaste una discusión en plena fila. Mamá Kora tuvo que intervenir.'],['Dejo que cada quien se arregle',0,'La fila se volvió un caos y se derramó la olla.']],{tipo:'Decisión',tm:20}),
  be('Sirves plato tras plato. ¡No pierdas el ritmo!',4,3,0.95),
  fd('👀 En el fondo de la olla brilla una moneda vieja.','Moneda de Mamá Kora',40),
  sy('kora','Eso es dar de comer con respeto. Siéntate, que ahora te toca a ti.')]),
 sec(3,5,'pelusa','El hermano de Pelusa','Pelusa quiere que enseñes a su hermano pequeño a rimar.',250,[
  sy('narr','Pelusa te espera en la puerta con un niño de unos diez años agarrado a su gorra.'),
  sy('pelusa','Este es mi hermano. Dice que quiere rimar como tú. Yo no sé enseñar, {n}. ¿Le echas una mano?'),
  q('El niño te pide que le enseñes lo primero del rap. ¿Qué le dices?',[['Que escuche mucho, escriba sus barras y no tenga miedo a fallar',1],['Que copie las rimas de otros raperos',0,'El niño repitió frases ajenas y todos lo notaron. Copiar no es rimar.'],['Que espere a ser grande',0,'Se fue triste. Nadie nace sabiendo, y eso lo sabías.']],{tipo:'Decisión',tm:18}),
  rm('El niño intenta su primera barra: «Mi hermano tiene gorra y yo tengo la voz, y cuando rimo vuelo, me siento ___»','veloz','lento','callado',{tm:15}),
  sy('pelusa','Ahora te reto yo, {n}, solo por nostalgia. ¡Una ronda para que mi hermano aprenda mirando!'),
  fi('pelusa',{hint:1}),
  sy('pelusa','Gracias. Mi hermano no para de rimar en la cocina. Ya me tiene loco.')]),
 sec(4,8,'chispa','Video sin audio','Chispa grabó la mejor toma de su vida... sin sonido.',275,[
  sy('narr','Chispa corre por la calle sosteniendo su teléfono roto como si fuera un trofeo.'),
  sy('chispa','¡{n}! Grabé la mejor toma de mi vida y me quedé sin audio. ¡Hay que repetirla!'),
  IF('chispa','amigo',sy('chispa','Para eso están los amigos, ¿no?')),
  IF('chispa','frio',sy('chispa','Aún me acuerdo de tu «no», {n}. Pero necesito ayuda y no tengo a nadie más.')),
  q('Para repetir la toma necesitas silencio, buena luz y un buen fondo. ¿Dónde grabas?',[['En la azotea, de noche, con las luces de la ciudad',1],['En medio de la plaza, con todo el ruido',0,'El ruido arruinó la toma. Sin audio limpio no hay video.'],['En un sótano oscuro',0,'No se veía nada. La toma salió negra.']],{tipo:'Decisión',tm:18}),
  be('Chispa cuenta: tres, dos, uno... ¡Sigue el compás del beat!',4,3,0.9),
  rm('Chispa te da el cierre del video: «Gracias por ver, por seguir, por cantar, la ciudad tiene voz y no piensa ___»','callar','dormir','huir',{tm:14}),
  sy('chispa','¡Récord de reproducciones! Te debo una grande, {n}.')]),
 sec(5,9,'nora','Entrevista a medianoche','Nora tiene diez minutos de cinta y una pregunta para la leyenda.',275,[
  sy('narr','Nora, la reportera del barrio, te intercepta a la salida de la Plaza con una grabadora en la mano.'),
  sy('nora','Soy Nora. Tengo diez minutos de cinta y una pregunta que nadie le hace a la leyenda del momento, {n}.'),
  q('Nora te pregunta por qué sigues rapeando si ya tienes fama. ¿Qué respondes?',[['Porque la palabra no se compra y quiero que la ciudad lo recuerde',1],['Por la fama y las monedas',0,'Tu entrevista dio la vuelta a la ciudad... como ejemplo de lo que no hay que ser.'],['No sé, mejor pregunta otra cosa',0,'Se perdió el hilo y Nora cortó la grabación.']],{tipo:'Entrevista',tm:18}),
  q('Un enviado de Don Vacío te aborda: quiere que Nora borre la cinta. ¿Qué haces?',[['Lo dejo hablar y le digo que la cinta se queda',1],['Le doy la cinta para evitar problemas',0,'Entregaste la cinta. Nora no te lo perdonó.'],['Salgo corriendo con Nora',0,'Los siguieron y perdiste la cinta en el escape.']],{tipo:'Decisión'}),
  be('El enviado huye por los pasillos. ¡Sigue el ritmo de la persecución!',4,3,0.9),
  sy('nora','La entrevista sale mañana, y esta vez nadie me la borra. Gracias, {n}.'),
  gv('Cinta de la entrevista','Nora te regala una copia. Nadie podrá decir que no dijiste lo que dijiste.')]),
 sec(6,10,'mudo','Cartel en blanco','El Mudo quiere escribir su primera barra completa.',275,[
  sy('narr','El Mudo te espera bajo una farola. Esta vez, además de su cartel, te entrega una hoja en blanco.'),
  IF('mudo','respeto',sy('mudo','(cartel) «Quiero escribir mi primera barra completa. No me sale. ¿Me ayudas?»')),
  IF('mudo','rencor',sy('mudo','(cartel) «No olvido tu burla. Pero nadie más me ayuda con esto. ¿Me ayudas?»')),
  q('El Mudo se bloquea en la primera línea. ¿Qué le sugieres?',[['Que escriba lo que siente, sin pensar en la rima',1],['Que copie la primera línea de una canción',0,'Copió una línea ajena y no le salió nada propio.'],['Que lo deje por hoy',0,'Guardó la hoja y no volvió a mencionarlo.']],{tipo:'Decisión',tm:18}),
  rm('El Mudo escribe y tú terminas: «Callé tanto tiempo y ahora quiero hablar, y cada palabra la voy a ___»','gritar','dormir','esconder',{tm:14}),
  be('El Mudo golpea la mesa a compás. ¡Respóndele con el mismo ritmo!',4,3,0.9),
  sy('mudo','(cartel) «Mi primera barra. Gracias por no dejarme solo.»')]),
 sec(7,12,'luna','Ensayo de madrugada','Luna no puede dormir y mañana se juega su futuro en los clubes.',300,[
  sy('narr','Son las tres de la madrugada. Desde el escenario vacío del Eclipse se oye una voz ensayando.'),
  sy('luna','No puedo dormir, {n}. Mañana canto frente a gente que decide mi futuro en los clubes. Ayúdame a ensayar.'),
  IF('luna','leal',sy('luna','Sabía que vendrías. Tú siempre das la cara, {n}.')),
  IF('luna','fria',sy('luna','No pensé que vendrías. Aún me pesa que aquel día no dieras la cara, pero te necesito.')),
  q('Luna desafina en el estribillo. ¿Qué haces?',[['Le propongo bajar un tono y repetirlo hasta que se sienta cómoda',1],['Le digo que así está bien, aunque desafine',0,'No le ayudó. Al día siguiente el fallo se notó.'],['Le digo que cante otra canción',0,'Perdieron la noche cambiando de tema.']],{tipo:'Decisión',tm:18}),
  rm('Luna improvisa: «Soy voz de madrugada, sombra que no se calla, y aunque me cierren puertas, yo gano esta ___»','batalla','canción','noche',{tm:15}),
  be('Luna marca el compás con los pies. ¡Acompáñala!',5,4,0.85),
  sy('luna','Con esto me siento lista. Gracias por quedarte, {n}.')]),
 sec(8,14,'valk','Tregua en la azotea','Valkiria quiere saber si su derrota fue casualidad.',300,[
  sy('narr','Una nota con un ave dibujada te cita en la azotea del Eclipse. Valkiria te espera con los brazos cruzados.'),
  sy('valk','Sin público, sin cámaras, sin apuestas. Solo tú y yo, {n}. Quiero saber si la plaza fue casualidad.'),
  IF('valk','respeto',sy('valk','Dijiste que tú y yo éramos parecidas. Hoy lo compruebo.')),
  IF('valk','desprecio',sy('valk','Me llamaste mentirosa. Hoy cobro esa deuda, {n}.')),
  q('Valkiria propone las reglas: sin trucos ni ventaja de escenario. ¿Aceptas?',[['Acepto: sin trucos y sin ventajas',1],['Pido ventaja por mi racha de victorias',0,'Valkiria se rió y bajó de la azotea. Perdiste la oportunidad.'],['Rechazo y me voy',0,'Perdiste la ocasión de ganarte su respeto.']],{tipo:'Decisión',tm:15}),
  fi('valk',{hint:1}),
  sy('valk','(sonríe de lado) No fue casualidad. Me gusta eso de ti, {n}.'),
  gv('Pluma de Valkiria','Valkiria te deja una pluma pintada de su chaqueta. «Para que me recuerdes».')]),
 sec(9,15,'ambar','Mural contra el vacío','Ámbar quiere pintar una pared entera con un mensaje.',325,[
  sy('narr','Ámbar te lleva a una pared enorme del Barrio Bajo, tan gris que parece tragarse la luz.'),
  sy('ambar','Quiero pintar aquí un mural que diga que la palabra no se compra. ¿Me ayudas, {n}?'),
  q('La pared es enorme y solo tienen tres latas de pintura. ¿Qué haces?',[['Dibujar el boceto con carbón primero y dejar los detalles para el final',1],['Pintar a lo loco hasta que se acaben las latas',0,'Las latas se acabaron a la mitad y el mural quedó incompleto.'],['Pedirle a Pelusa que consiga más latas, sin preguntar cómo',0,'Eso no es arte ni es rap. Ámbar se enfadó.']],{tipo:'Decisión',tm:20}),
  rm('Ámbar quiere una frase para el mural: «Pintamos de noche lo que el día no quiso ver, y la palabra no se compra: se pinta, se canta y se hace ___»','crecer','dormir','callar',{tm:15}),
  be('Pintas al compás de un beat que suena en un altavoz. ¡Sigue el ritmo!',5,4,0.85),
  fd('👀 Detrás del mural hay una lata de pintura dorada que nadie usó.','Lata de pintura dorada',50),
  sy('ambar','Ahora toda la calle sabe lo que pensamos. Gracias, {n}.')]),
 sec(10,17,'kora','Sopa para el crew roto','Mamá Kora quiere sentar a todo el crew a la misma mesa.',325,[
  sy('narr','Tras las sospechas, el crew ya no se habla. Mamá Kora tiene una idea: una cena obligatoria.'),
  sy('kora','Nadie se pelea con la barriga llena, {n}. Hoy cenamos todos juntos y vas a ayudarme a que nadie se levante de la mesa.'),
  IF('kora','fiel',sy('kora','Tú me defendiste una vez, {n}. Hoy yo defiendo al crew entero.')),
  q('En plena cena, Luna y Pelusa empiezan a discutir. ¿Qué haces?',[['Les pido que hablen de uno en uno y escuchen al otro',1],['Dejo que se peleen para que se desahoguen',0,'Se levantaron enojados y la cena terminó mal.'],['Tomo partido por uno',0,'Al otro lo perdiste esa noche.']],{tipo:'Decisión',tm:15}),
  q('Mamá Kora te pide que cuentes algo que te dé fuerza. ¿Qué cuentas?',[['El día que empezaste sin nada y alguien te dio un plato de sopa',1],['Cuánto dinero has ganado',0,'La mesa se enfrió. No era el momento de presumir.'],['Nada, me da pena',0,'El silencio no ayudó a calentar la mesa.']],{tipo:'Decisión'}),
  be('Sirves los platos a compás. ¡Que nadie se quede sin sopa!',4,3,0.9),
  sy('kora','La familia se elige y se cuida, {n}. Hoy cenamos juntos, mañana peleamos juntos.')]),
 sec(11,19,'nora','El expediente del contrato','Nora encontró una cláusula escondida en el contrato de Don Vacío.',350,[
  sy('nora','Conseguí una copia del contrato que Don Vacío le ofrece a todos. Hay una cláusula escondida, pero necesito un segundo par de ojos, {n}.'),
  q('La cláusula dice: «El artista cede su voz, su nombre y sus futuras rimas». ¿Qué significa en la práctica?',[['Que Don Vacío sería dueño de todo lo que digas, incluso lo que aún no escribiste',1],['Que solo cede lo que ya grabó',0,'Leíste mal: la cláusula incluía las rimas futuras.'],['Que no pasa nada, es una formalidad',0,'No era formalidad. Casi firmas a ciegas.']],{tipo:'Deducción',tm:20}),
  fd('👀 En la última página hay una firma borrosa de un nombre conocido.','Página del contrato',40),
  q('Nora quiere publicar el contrato. Si lo hace, Don Vacío se enterará. ¿Qué haces?',[['Publicarlo: la ciudad merece saber',1],['Guardarlo por miedo',0,'Nadie se enteró del engaño. Todo siguió igual.'],['Venderlo al mejor postor',0,'Eso es lo que hace Don Vacío. Perdiste tu esencia.']],{tipo:'Decisión'}),
  rm('Nora te pide el titular en rima: «Se acabó la mentira, ya se supo la verdad, y no se compra la voz de toda una ___»','ciudad','mañana','moneda',{tm:14}),
  sy('nora','Mañana sale en todos los canales. Lo hicimos juntos, {n}.')]),
 sec(12,22,'yara','Coreografía clandestina','Yara actúa mañana frente a Don Vacío y necesita a alguien que marque el compás.',350,[
  sy('narr','En un almacén cerca de la Arena, una chica ensaya pasos sin música. Cuando te ve, se detiene en seco.'),
  sy('yara','Soy Yara. Bailo en las Siete Arenas, y mañana me toca actuar frente a Don Vacío. Necesito a alguien que marque el compás, {n}.'),
  be('Marca el compás con las manos mientras Yara baila. ¡No te pierdas!',5,4,0.8),
  q('Yara dice que se bloquea cuando la miran. ¿Qué le aconsejas?',[['Que baile mirando un punto fijo, como si estuviera sola',1],['Que baile con los ojos cerrados',0,'Se tropezó con una caja.'],['Que no mire a nadie y salga corriendo',0,'Se asustó aún más. Esa no era la solución.']],{tipo:'Decisión',tm:15}),
  rm('Yara te reta a una barra para su coreografía: «Se mueven mis pies como el viento en la ciudad, y mi cuerpo es un himno de pura ___»','libertad','pared','ceniza',{tm:14}),
  sy('yara','Mañana bailo sin miedo. Y cuando termine, quiero invitarte a algo, {n}.')]),
 sec(13,25,'mudo','El primer verso del Mudo','El Mudo decide hablar, una sola vez, y quiere que lo escuches tú primero.',375,[
  sy('narr','El Mudo te cita en el teatro vacío de la séptima arena. Hoy trae un micrófono en una mano y su cartel en la otra.'),
  sy('mudo','(cartel) «Hoy voy a hablar. Una sola vez. Quiero que lo escuches tú primero.»'),
  IF('mudo','respeto',sy('mudo','(cartel) «Desde que me aplaudiste, no he dejado de escribir.»')),
  IF('mudo','rencor',sy('mudo','(cartel) «No te perdoné del todo. Pero no quiero que nadie más me oiga primero.»')),
  q('El Mudo se prepara para hablar por primera vez en años. ¿Qué haces?',[['Me siento en silencio y lo dejo tomarse su tiempo',1],['Le apuro para que empiece',0,'Se asustó y bajó el micrófono. No lo soltó en toda la noche.'],['Lo grabo con el teléfono',0,'Se sintió observado y guardó el micrófono.']],{tipo:'Decisión',tm:15}),
  rm('El Mudo susurra: «Callé por miedo, callé por dolor, hoy rompo el silencio con rimas de ___»','honor','mañana','piedra',{tm:14}),
  be('Su voz marca el compás. ¡Acompáñalo con el ritmo!',5,4,0.75),
  sy('mudo','«Gracias.» (Es la primera palabra que le oyes decir en voz alta.)'),
  gv('Cartel del Mudo','Te regala su primer cartel: «Gracias». Lo guardarás siempre.')]),
 sec(14,26,'luna','Canción antes de la batalla','Luna escribió una canción para el Maestro y necesita terminar el último verso.',375,[
  sy('luna','Mañana todo se decide. Escribí una canción para el Maestro, {n}. Pero necesito terminar el último verso contigo.'),
  IF('luna','leal',sy('luna','Tú me sostuviste cuando nadie lo hizo. Quiero que esta canción también sea tuya.')),
  IF('luna','fria',sy('luna','Te dije que mañana no estaría, {n}. Me equivoqué. Quiero cantar contigo, y que lo de la distancia cambie.')),
  rm('«Cuando el cypher se encienda y se oiga su canción, la ciudad entera cantará con ___»','emoción','dinero','silencio',{tm:14}),
  q('Luna duda si cantarla delante de todos. ¿Qué le dices?',[['Que la cante: su voz es lo que le dio sentido a todo esto',1],['Que se la guarde para ella',0,'Luna guardó la canción y no volvió a hablar de ella.'],['Que la cante solo si hay aplausos',0,'Luna se desanimó y no cantó.']],{tipo:'Decisión',tm:15}),
  be('Luna y tú ensayan el estribillo. ¡Que no falle ni una entrada!',5,4,0.7),
  q('Antes de dormir, Luna te pregunta si crees en ella. ¿Qué respondes?',[['«Siempre. Desde el Eclipse»',1],['«Eso depende de mañana»',0,'Luna no pegó ojo esa noche. Tú tampoco.'],['«No pienses en eso»',0,'Se calló y apagó la luz.']],{tipo:'Decisión'}),
  sy('luna','Entonces mañana cantamos. Tú y yo, {n}.')]),
 sec(15,30,'ambar','Epílogo: la ciudad canta','La última pared de la ciudad espera a que la pinten juntos.',500,[
  sy('narr','Una semana después del último cypher, la ciudad despierta pintada de colores. Ámbar te espera en lo alto de la Arena Central con una lata dorada.'),
  sy('ambar','Falta una pared, {n}. La más grande, la que mira a toda la ciudad. ¿La pintamos juntos?'),
  q('Ámbar te deja decidir qué dice la pared. ¿Qué escribes?',[['«La palabra no se compra»',1],['«Don Vacío cayó»',0,'No es mala frase, pero Ámbar quería algo que durara más que un nombre.'],['Nada: dejo la pared en blanco',0,'Ámbar se quedó mirando la pared vacía. Qué desperdicio.']],{tipo:'Decisión',tm:18}),
  rm('Ámbar remata el mural con una barra: «Pintamos cada esquina con rimas de verdad, y el Cypher Eterno ya vive en la ___»','ciudad','fortuna','pared',{tm:14}),
  IF('chispa','amigo',sy('chispa','(por altavoz) ¡Estoy transmitiendo en vivo, {n}! ¡Toda la ciudad lo ve!')),
  IF('kora','fiel',sy('kora','(desde abajo) Ese mural merece una sopa doble, {n}.')),
  IF('mudo','respeto',sy('mudo','(cartel) «Yo sostengo la lata, {n}.»')),
  IF('pixel','perdon',sy('pixel','(por radio) Yo pongo el beat del mural, {n}. Es lo mínimo.')),
  IF('pixel','expulsado',sy('yo','En la cabina del Eclipse sigue vacío el sitio de Pixel. Esa herida del crew aún no ha cerrado del todo.')),
  be('La ciudad entera marca el compás desde abajo. ¡Cierra el mural a ritmo!',6,5,0.65),
  sy('ambar','Ya no estamos solos, {n}. La ciudad tiene voz otra vez.'),
  sy('yo','Esa noche, desde cada ventana, alguien rima. Mi historia ya no es solo mía.')])];
const PRO=['Hace años, la ciudad tenía un círculo de rap llamado el Cypher Eterno. Su regla era una sola: la palabra no se compra. Su fundador, el Maestro Lírico, lo cuidaba como a un templo.','Una noche, el Cypher se apagó. El Maestro desapareció y su micrófono dorado se perdió. Dicen que quien lo tenga puede hacer que todas las voces de la ciudad rimen a su orden.','Desde entonces manda Don Vacío, dueño de la Arena Central. Compra artistas, silencia a los que no se venden y convirtió las batallas en negocio.','Y ahora llegas tú: {n}, una carta legendaria que nadie vio venir. Sin crew, sin nombre y con un solo don: tu voz.'];
const MS=[[15,100],[30,150],[45,200],[60,250],[75,300],[90,500]];
const HINT=300,FRCAP=12,DAYCAP=12,BASEM=60;
const mny=n=>Math.round(n||0).toLocaleString('es');
const today=()=>{try{return new Date().toISOString().slice(0,10)}catch(e){return ''}};
const FCH={n:'Modo libre',ic:'🏋️',lugar:'Gimnasio de rimas',b:'Entrena a tu ritmo y sube tu media.',c:['#0f766e','#042f2e'],amb:'estudio',ti:'Entrenamiento'};
const chOf=m=>m&&m.free?FCH:CH[m.ch];

/* ---------- SONIDO (sintetizado, sin archivos · sin música) ---------- */
const SND=(()=>{let C=null,M=null,NB=null,BN=null,on=1,cur='',A=null,T=[];
 try{on=localStorage.getItem('vfms_hq_snd')==='0'?0:1}catch(e){}
 const X=()=>{if(!on)return null;try{if(!C){const K=window.AudioContext||window.webkitAudioContext;if(!K)return null;C=new K();M=C.createGain();M.gain.value=.85;M.connect(C.destination);
   const n=C.sampleRate*2;NB=C.createBuffer(1,n,C.sampleRate);const d=NB.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;
   BN=C.createBuffer(1,n,C.sampleRate);const e=BN.getChannelData(0);let l=0;for(let i=0;i<n;i++){l=(l+.02*d[i])/1.02;e[i]=l*3.5}}
  if(C.state==='suspended')C.resume();return C}catch(x){return null}};
 const tone=(f,t,d,ty,v,f2)=>{const c=X();if(!c)return;try{const o=c.createOscillator(),g=c.createGain(),n=c.currentTime+(t||0);o.type=ty||'sine';o.frequency.setValueAtTime(f,n);if(f2)o.frequency.exponentialRampToValueAtTime(Math.max(20,f2),n+d);g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(v||.1,n+.01);g.gain.exponentialRampToValueAtTime(.0001,n+d);o.connect(g);g.connect(M);o.start(n);o.stop(n+d+.05)}catch(e){}};
 const nz=(t,d,fc,q,v,ty,fc2)=>{const c=X();if(!c)return;try{const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain(),n=c.currentTime+(t||0);s.buffer=NB;f.type=ty||'bandpass';f.frequency.setValueAtTime(fc,n);if(fc2)f.frequency.exponentialRampToValueAtTime(fc2,n+d);f.Q.value=q||1;g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(v||.1,n+Math.min(.02,d/3));g.gain.exponentialRampToValueAtTime(.0001,n+d);s.connect(f);f.connect(g);g.connect(M);s.start(n);s.stop(n+d+.05)}catch(e){}};
 const loop=(buf,ty,fc,q,v)=>{const s=C.createBufferSource(),f=C.createBiquadFilter(),g=C.createGain();s.buffer=buf;s.loop=true;f.type=ty;f.frequency.value=fc;f.Q.value=q||1;g.gain.value=v;s.connect(f);f.connect(g);g.connect(A.g);s.start();A.n.push(s);return g};
 const osc=(ty,fr,v)=>{const o=C.createOscillator(),g=C.createGain();o.type=ty;o.frequency.value=fr;g.gain.value=v;o.connect(g);g.connect(A.g);o.start();A.n.push(o);return g};
 const lfo=(param,rate,depth)=>{const o=C.createOscillator(),g=C.createGain();o.frequency.value=rate;g.gain.value=depth;o.connect(g);g.connect(param);o.start();A.n.push(o)};
 const every=(fn,a,b)=>{const go=()=>{const id=setTimeout(()=>{try{if(A)fn()}catch(e){}go()},(a+Math.random()*(b-a))*1000);T.push(id)};go()};
 const stopA=()=>{T.forEach(clearTimeout);T=[];if(A&&C){const o=A;A=null;try{o.g.gain.cancelScheduledValues(C.currentTime);o.g.gain.setTargetAtTime(0,C.currentTime,.25)}catch(e){}setTimeout(()=>o.n.forEach(s=>{try{s.stop()}catch(e){}}),1400)}A=null};
 const amb=k=>{if(!on||!k){cur='';stopA();return}if(k===cur)return;const c=X();if(!c)return;stopA();cur=k;
  const g=c.createGain();g.gain.value=0;g.connect(M);g.gain.setTargetAtTime(1,c.currentTime,.7);A={g,n:[]};
  if(k==='calle'){const a=loop(BN,'lowpass',420,.7,.6);lfo(a.gain,.07,.3);loop(NB,'bandpass',2600,.6,.01);
   every(()=>tone(760,0,2.6,'sine',.02,990),9,18);every(()=>nz(0,1,320,1,.06,'lowpass',150),6,12);every(()=>tone(1500,0,.12,'square',.012,1100),14,30)}
  else if(k==='estudio'){osc('sine',60,.03);osc('sine',120,.012);loop(NB,'highpass',7000,.5,.006);
   every(()=>nz(0,.04,2200,3,.08),4,9);every(()=>tone(190,0,.6,'sawtooth',.015,120),8,15)}
  else if(k==='club'){const a=loop(BN,'lowpass',210,1,.55);lfo(a.gain,2,.35);loop(NB,'bandpass',900,.8,.022);
   every(()=>nz(0,.6,1600,2,.035),3,8);every(()=>tone(3000,0,.05,'square',.012),5,12)}
  else if(k==='oscura'){osc('triangle',45,.06);const w=loop(NB,'bandpass',350,1.5,.035);lfo(w.gain,.12,.02);
   every(()=>{tone(62,0,.16,'sine',.14,40);tone(58,.22,.18,'sine',.1,38)},1.05,1.05);every(()=>tone(1800,0,.08,'sine',.025,900),5,11)}
  else if(k==='arena'||k==='central'){const big=k==='central',cr=loop(NB,'bandpass',1100,.5,big?.085:.055);lfo(cr.gain,.1,.03);loop(BN,'lowpass',300,.7,big?.35:.2);
   every(()=>nz(0,big?2.2:1.8,1500,.8,big?.13:.09,'bandpass',2700),big?4:5,big?8:11);every(()=>tone(2600,0,.35,'sine',.03,2950),12,25)}
 };
 return{amb,isOn:()=>on,
  toggle(){on=on?0:1;try{localStorage.setItem('vfms_hq_snd',on?'1':'0')}catch(e){}if(!on){cur='';stopA()}else X();return on},
  tap:()=>tone(520,0,.05,'triangle',.07),
  ok:()=>{tone(660,0,.1,'triangle',.11);tone(990,.09,.16,'triangle',.11)},
  bad:()=>tone(220,0,.28,'sawtooth',.09,85),
  coin:()=>{tone(1318,0,.07,'square',.055);tone(1760,.07,.28,'square',.055)},
  hit:g=>{nz(0,.2,g?1900:520,.8,.16,'bandpass');tone(g?240:110,0,.16,'square',.08,60)},
  whoosh:()=>nz(0,.35,300,1,.11,'bandpass',3200),
  win:()=>[523,659,784,1047].forEach((f,i)=>tone(f,i*.12,.38,'triangle',.12)),
  lose:()=>[392,330,262,196].forEach((f,i)=>tone(f,i*.18,.42,'sawtooth',.065)),
  star:i=>tone(880*(1+i*.25),0,.45,'sine',.13),
  blip:f=>tone(f||300,0,.03,'square',.02),
  voice:f=>{tone(f,0,.2,'sawtooth',.05,f*.8);tone(f*1.5,.12,.16,'sawtooth',.03,f)},
  tick:()=>tone(900,0,.04,'square',.05),
  pad:i=>tone([196,262,330,440][i]||262,0,.22,'square',.09),
  combo:()=>{[660,880,1175,1568].forEach((f,i)=>tone(f,i*.06,.2,'square',.07));nz(0,.3,2500,1,.1,'bandpass',6000)}}})();

/* ---------- ayudas ---------- */
const card=()=>{try{return AX().byId(lo().card)}catch(e){return null}};
const cname=()=>{const c=card();return c?c.n:'Leyenda'};
const plain=t=>String(t).split('{n}').join(cname());
const T=t=>esc(plain(t));
const legs=()=>{try{return (AX().own()||[]).filter(c=>c.r==='leg')}catch(e){return[]}};
const AL=[['chispa','amigo','Chispa','⚡','Pista gratis en cada misión'],['mudo','respeto','El Mudo','🤐','+2 de poder'],['luna','leal','Luna','🌙','+2 de poder'],['kora','fiel','Mamá Kora','👵','+2 de poder'],['valk','perdon','Valkiria','🦅','+2 de poder'],['pixel','perdon','DJ Pixel','🎧','+2 de poder']];
const allies=()=>AL.filter(a=>lo().flags[a[0]]===a[1]);
const fmt1=n=>(Math.round(n*10)/10);
const pow=()=>{const c=card();if(!c)return 0;const D=lo();return fmt1(BASEM+(+D.pow||0)+(colAll()?1:0)+(+D.fr||0)+allies().filter(a=>a[0]!=='chispa').length*2+(D.gf?2:0)+(HS().boost?10:0))};
const done=id=>lo().done[id]||0;
const open_=id=>{const m=M_(id);return !!m&&m.ready&&(id===1||!!done(id-1))};
const nDone=()=>Object.keys(lo().done).length;
const nextId=()=>{for(let i=1;i<=ALL.length;i++)if(!done(i))return i;return 0};
const star=n=>'★'.repeat(n)+'☆'.repeat(3-n);
const stars=()=>Object.values(lo().done).reduce((a,b)=>a+b,0);
const speak=(t,nar)=>{};
const clr=()=>{const h=HS();if(h.tmr){clearTimeout(h.tmr);h.tmr=0}};
const hs=s=>{let h=0;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return h};
const vx=w=>w==='yo'?300:220+hs(String((SP[w]||SP.narr)[1]))%200;

/* ---------- entrenamiento (modo libre) ---------- */
const FREE=[
 {k:'rimas',g:'l',ic:'🎤',n:'Rimas',d:'Completa 5 barras. Necesitas 3 aciertos.',pw:.1,mx:2},
 {k:'intruso',g:'l',ic:'🕵️',n:'Rima intrusa',d:'En cada trío, dos palabras riman y una no. Encuentra la intrusa (3 de 5).',pw:.1,mx:2},
 {k:'ingenio',g:'l',ic:'🧠',n:'Ingenio',d:'5 preguntas de rap. Necesitas 3 aciertos.',pw:.1,mx:2},
 {k:'cultura',g:'l',ic:'📚',n:'Cultura rap',d:'Cypher, sample, ad-lib… 5 preguntas, necesitas 3.',pw:.1,mx:2},
 {k:'ritmo',g:'r',ic:'🎧',n:'Ritmo',d:'Toca al compás 6 veces. Necesitas 4.',pw:.1},
 {k:'ritmo2',g:'r',ic:'🥁',n:'Maratón de ritmo',d:'8 toques a un compás más rápido. Necesitas 6.',pw:.15,gp:150},
 {k:'rapido',g:'r',ic:'⚡',n:'Relámpago',d:'8 preguntas, solo 7 segundos cada una. Necesitas 5.',pw:.15,mx:3,gp:150},
 {k:'spar',g:'c',ic:'⚔️',n:'Sparring',d:'Pelea de práctica contra un rival de tu nivel.',pw:.2},
 {k:'torneo',g:'c',ic:'🏆',n:'Mini torneo',d:'3 rivales seguidos, del más flojo al más fuerte. Si caes, se acaba.',pw:.3,gp:250},
 {k:'orden',g:'x',nx:1,ic:'🧩',n:'Ordena la barra',d:'Te dan las palabras desordenadas: toca en orden y arma el verso. 5 barras.'},
 {k:'silabas',g:'x',nx:1,ic:'🔢',n:'Cuenta sílabas',d:'Entrena la métrica: ¿cuántas sílabas tiene cada palabra? 8 preguntas.'},
 {k:'memoria',g:'x',nx:1,ic:'🥁',n:'Memoria de beat',d:'Repite una secuencia de ritmo que crece en cada ronda. ¿Hasta dónde llegas?'},
 {k:'oculta',g:'x',nx:1,ic:'🔤',n:'Palabra oculta',d:'Adivina un término del rap con pistas. Menos pistas, más puntos.'},
 {k:'detective',g:'x',nx:1,ic:'🕵️‍♂️',n:'Detective',d:'Resuelve casos cortos usando las pistas. 5 casos.'},
 {k:'quien',g:'x',nx:1,ic:'🗣️',n:'Quién lo dijo',d:'Adivina qué personaje de la historia dijo cada frase (con los que ya conociste).'},
 {k:'tema',g:'x',nx:1,ic:'⏱️',n:'Tema libre con reloj',d:'Te dan un tema y 3 palabras: rimas tú mismo contra el tiempo, sin nota.'}];
const FGR=[['l','✍️ Letras'],['r','⚡ Reflejos'],['c','⚔️ Combate'],['x','🎲 Retos extra · solo diversión y récord']];
const RIMAS=[
 ['«Yo llevo el flow en la sangre y el ritmo en el corazón, no hay quien me frene cuando suelto mi ___»','canción','camino','dinero'],
 ['«Subo al escenario con fuego en la mirada, no hay micrófono que aguante mi ___»','llamarada','motor','estrella'],
 ['«Escribo en las paredes lo que el mundo no quiere ver, con tinta y con rabia empiezo a ___»','crecer','callar','bailar'],
 ['«Mi flow es como el trueno que se escucha en la ciudad, rimo con la fuerza de la ___»','tempestad','lluvia','bandera'],
 ['«No necesito cadenas para brillar en la noche, mi talento va en un solo ___»','derroche','rayo','camino'],
 ['«Cuando el beat se detiene y todos se quedan callados, yo sigo rimando con los versos más ___»','afilados','lejanos','ligeros'],
 ['«De la esquina hasta el cielo, sin miedo a caer, cada barra que escribo es una forma de ___»','vencer','pensar','dormir'],
 ['«Con ritmo y con pasión me abro camino, no hay quien me detenga, ese es mi ___»','destino','miedo','silencio'],
 ['«Llegó la leyenda, nadie la detiene, el público grita porque ya se ___»','viene','quedó','marcha'],
 ['«Sin dinero y sin fama, pero con el alma en la mano, rimo cada día como un buen ___»','hermano','cantante','sueño'],
 ['«Soy el eco que retumba cuando el micro se prende, y todo el que me escucha por fin me ___»','entiende','olvida','imagina'],
 ['«No hay barra que me frene ni rival que me asuste, el que quiera retarme que se ___»','ajuste','prepare','vaya'],
 ['«Mi voz es un incendio que no se puede apagar, cada rima que lanzo hace al público ___»','temblar','dormir','correr'],
 ['«Brillan las luces del club y el bajo hace temblar el piso, yo llegué sin dar ___»','aviso','respuesta','tiempo'],
 ['«La luna es mi testigo cuando escribo sin parar, mil barras en la mente listas para ___»','disparar','ventana','nunca'],
 ['«Tengo el micrófono en la mano y el ritmo en la piel, y mis rimas saben a miel y a ___»','hiel','fuego','oro'],
 ['«Al que me habló de rendirme, le dije con calma, que lo que no me mata me fortalece el ___»','alma','nombre','cuerpo'],
 ['«Quince años pisando la calle, hoy me toca ser el rey, rimando con la fuerza de mi propia ___»','ley','sombra','historia'],
 ['«Si el mundo se cae, yo sigo en el escenario, mi flow es un himno, mi voz un ___»','santuario','espejo','relámpago'],
 ['«Compás tras compás, barra por barra, mi lírica es fuego y mi rima es una ___»','garra','tormenta','camino']];
const INGENIO=[
 ['¿Qué es una punchline?','La frase de remate que sorprende al final de una barra','El nombre del micrófono','La pausa antes de empezar'],
 ['«Mis rimas queman como el sol» es una…','Comparación (símil)','Pregunta retórica','Rima asonante'],
 ['«Soy un volcán en el escenario» es una…','Metáfora','Comparación','Rima consonante'],
 ['¿Cuántas barras tiene una estrofa clásica de rap?','16','3','40'],
 ['¿Qué significa rapear «a cappella»?','Sin base instrumental','Muy rápido','En grupo de tres'],
 ['Un doble sentido consiste en…','Una frase con dos significados a la vez','Repetir la misma rima dos veces','Rapear con dos micrófonos'],
 ['¿Cuál de estas palabras rima en consonante con «razón»?','canción','camino','carta'],
 ['¿Qué es el flow?','La forma y el ritmo con que encajas tus palabras en el beat','El volumen del micrófono','La longitud del verso'],
 ['En una batalla, responder directo a lo que dijo el rival se llama…','Réplica','Intro','Outro'],
 ['La rima asonante coincide en…','Solo las vocales desde la última sílaba tónica','Todas las letras','Ninguna letra'],
 ['¿Qué es el «beat»?','La base rítmica instrumental','Un tipo de rima','Un micrófono'],
 ['Una hipérbole en un verso es…','Una exageración','Un silencio','Un coro']];
const INTR=[['corazón','canción','camino'],['fuego','juego','mundo'],['sueño','dueño','barrio'],['calle','valle','noche'],['palabra','cabra','rima'],['estrella','huella','ciudad'],['razón','pasión','flow'],['ciudad','verdad','micro'],['gloria','historia','barra'],['cantar','rimar','ritmo'],['dolor','amor','canción'],['mente','gente','pared']];
const CULT=[
 ['¿Qué es un cypher?','Un círculo donde los raperos improvisan por turnos','Un tipo de micrófono','Una canción sin letra'],
 ['¿Qué significa MC?','Maestro de ceremonias: quien rapea','Micrófono central','Música continua'],
 ['¿Qué es un sample?','Un fragmento de sonido reutilizado en otra canción','Una rima improvisada','Un tipo de baile'],
 ['¿Qué mide el BPM?','Los pulsos por minuto del beat','El volumen del micrófono','Las rimas de un verso'],
 ['¿Qué es un feat?','Una colaboración entre artistas en un tema','Una pausa en el beat','Un premio de batalla'],
 ['¿Qué es un ad-lib?','Una frase corta de apoyo entre las barras','Un cambio de beat','El estribillo'],
 ['¿Qué es un freestyle?','Rapear improvisando, sin letra escrita','Un beat sin bajo','Una batalla por equipos'],
 ['¿Qué es un estribillo?','La parte que se repite en la canción','El primer verso','El final sin música'],
 ['¿Qué es una base instrumental?','La música sobre la que se rapea','Una rima forzada','Un micrófono sin cable'],
 ['¿Qué es el puente de una canción?','Una sección distinta que une dos partes','El título','El último beat']];
const FM={id:999,t:'Entrenamiento',ch:0,i:0,pay:0,free:1,ready:1,k:'rimas',steps:[]};
window.hqLibre=()=>{if(!isA())return;SND.tap();HS().scr='libre';up()};
window.hqFree=k=>{if(!isA())return;const a=FREE.find(x=>x.k===k);if(!a)return;if(a.nx)return nxStart(k);FM.k=k;FM.t=a.n;
 const QI=x=>q(x[0],[[x[1],1],[x[2],0],[x[3],0]],{tipo:'Ingenio',tm:16});
 if(k==='rimas')FM.steps=shuf(RIMAS).slice(0,5).map(x=>rm(x[0],x[1],x[2],x[3],{tm:16}));
 else if(k==='ingenio')FM.steps=shuf(INGENIO).slice(0,5).map(QI);
 else if(k==='intruso')FM.steps=shuf(INTR).slice(0,5).map(x=>q('Dos de estas palabras riman entre sí y una no. ¿Cuál es la intrusa?',[[x[2],1,'',''],[x[0],0],[x[1],0]],{tipo:'Rima intrusa',tm:14}));
 else if(k==='cultura')FM.steps=shuf(CULT).slice(0,5).map(x=>q(x[0],[[x[1],1],[x[2],0],[x[3],0]],{tipo:'Cultura rap',tm:18}));
 else if(k==='rapido')FM.steps=shuf([...RIMAS.map(x=>rm(x[0],x[1],x[2],x[3],{tm:7})),...INGENIO.map(x=>q(x[0],[[x[1],1],[x[2],0],[x[3],0]],{tipo:'Relámpago',tm:7}))]).slice(0,8);
 else if(k==='ritmo')FM.steps=[be('Calentamiento de ritmo: toca ¡Ahora! cuando la barra blanca pase por lo verde. Mantén el compás.',6,4,.85)];
 else if(k==='ritmo2')FM.steps=[be('Maratón de ritmo: el compás va más rápido. Toca ¡Ahora! en lo verde: necesitas 6 de 8. No sueltes el compás.',8,6,.62)];
 else{const near=Object.keys(RV).map(r=>[r,Math.abs(rp(RV[r])-pow())]).sort((p,q2)=>p[1]-q2[1]);
  if(k==='torneo'){const tres=shuf(near.slice(0,6)).slice(0,3).map(x=>x[0]).sort((u,v)=>rp(RV[u])-rp(RV[v]));FM.steps=[...tres.map(r=>fi(r))]}
  else FM.steps=[fi(shuf(near.slice(0,4))[0][0])]}
 SND.tap();Object.assign(HS(),{scr:'play',mi:999,si:0,lost:0,found:0,coins:0,hu:0,boost:0,shield:0,eye:0,note:'',from:'libre',twk:'',rb:0,fxs:0,res:null});enter()};
function winFree(h,m,D){const a=FREE.find(x=>x.k===m.k)||FREE[0];
 if(a.mx!==undefined&&(h.lost||0)>a.mx)return fail('No llegaste a los aciertos necesarios. ¡Otra ronda de entrenamiento!');
 const t=today();if(!D.day||D.day.d!==t)D.day={d:t,n:0};const can=D.day.n<DAYCAP&&D.fr<FRCAP,perfect=!(h.lost>0);
 h.fgain=0;h.gold=0;h.capped=!can;
 if(can){const g=Math.min(FRCAP-D.fr,fmt1(a.pw*(perfect?2:1)));D.fr=fmt1(D.fr+g);h.fgain=fmt1(g);h.gold=(a.gp||100)*(perfect?2:1);earn(h.gold);h.pgf=pgOf(h.gold);D.day.n++}
 h.perfect=perfect;h.boost=0;h.shield=0;h.eye=0;sv();h.scr='win';SND.win();if(h.gold)setTimeout(()=>SND.coin(),500);up()}

/* ---------- power-ups ---------- */
const PU=[
 {id:'ojo',ic:'🔍',n:'Ojo de rival',d:'Muestra el % de cada barra y los puntos débiles',c:1000,w:'fight,fail,intro'},
 {id:'escudo',ic:'🛡️',n:'Escudo',d:'Anula 1 ronda perdida',c:2000,w:'fight,fail,intro'},
 {id:'boost',ic:'💪',n:'Subidón',d:'+10 de media durante esta misión',c:3000,w:'fight,fail,intro'},
 {id:'vida',ic:'❤️',n:'Otra oportunidad',d:'Reintenta desde el reto donde caíste',c:1500,w:'fail'},
 {id:'pase',ic:'🎟️',n:'Pase libre',d:'Salta el reto (pierdes 1 ★)',c:5000,w:'fail'}];
window.hqBuy=id=>{const D=lo(),h=HS(),p=PU.find(x=>x.id===id),m=M_(h.mi);if(!p||!m||D.pend<p.c)return;
 if(id==='boost'&&h.boost)return;if(id==='ojo'&&h.eye)return;if((id==='vida'||id==='pase')&&(h.scr!=='fail'||m.free))return;
 D.pend-=p.c;h.pu=1;SND.coin();
 if(id==='ojo'){h.eye=1;if(h.fight)h.fight.hint=true}
 else if(id==='escudo')h.shield=(h.shield||0)+1;
 else if(id==='boost')h.boost=1;
 else if(id==='vida'){sv();h.scr='play';h.si=h.failSi||0;return enter()}
 else if(id==='pase'){sv();h.scr='play';h.lost=(h.lost||0)+1;h.si=(h.failSi||0)+1;return enter()}
 sv();snap();R();setTimeout(post,20)};
const shopH=ctx=>{const D=lo(),h=HS(),m=M_(h.mi)||{},its=PU.filter(p=>p.w.split(',').includes(ctx)&&!(m.free&&(p.id==='vida'||p.id==='pase')));
 return `<div class="hqshop"><div class="hqsh"><b>🛒 Tienda de emergencia</b><span class="hqgold sm">${COIN} ${mny(D.pend)}</span></div><div class="hqsg">${its.map(p=>{const act=(p.id==='boost'&&h.boost)||(p.id==='ojo'&&h.eye),no=D.pend<p.c||act;
  return `<button class="hqpu${act?' act':''}" ${no?'disabled':''} onclick="hqBuy('${p.id}')"><span class="ic">${p.ic}</span><span class="tx"><b>${p.n}${p.id==='escudo'&&h.shield?' ×'+h.shield:''}</b><small>${p.d}</small></span><span class="pr">${act?'✔ activo':COIN+' '+mny(p.c)}</span></button>`}).join('')}</div></div>`};
const badges=()=>{const h=HS();const b=[h.boost?'💪 +10':'',h.eye?'🔍 Ojo':'',h.shield?'🛡️ ×'+h.shield:''].filter(Boolean);return b.length?`<div class="hqbad">${b.map(x=>`<span>${x}</span>`).join('')}</div>`:''};


/* ---------- guardado de la misión en curso (sobrevive a cerrar la app) ---------- */
const rkey=r=>Object.keys(RV).find(k=>RV[k]===r)||'';
function snap(){const h=HS(),m=M_(h.mi);if(!SL||!m||m.free||m.sec||h.scr!=='play')return;const D=lo(),f=h.fight;
 D.run={mi:h.mi,si:h.si,lost:h.lost||0,found:h.found||0,coins:h.coins||0,hu:h.hu||0,boost:h.boost||0,shield:h.shield||0,eye:h.eye||0,cbEv:h.cbEv||0,pu:h.pu||0,rb:h.rb||0,fxs:h.fxs||0,hid:h.hid||[],opts:h.opts||null,t0:h.t0||0,bs:0,fight:f?{...f,r:rkey(f.r)}:null};sv()}
window.hqResume=()=>{if(!isA())return;const D=lo(),r=D.run;if(!r||!M_(r.mi)){D.run=null;sv();return up()}
 const f=r.fight?{...r.fight,r:RV[r.fight.r]||null}:null;if(f&&!f.r){D.run=null;sv();return up()}
 SND.tap();Object.assign(HS(),{scr:'play',mi:r.mi,si:r.si,lost:r.lost,found:r.found,coins:r.coins,hu:r.hu,boost:r.boost,shield:r.shield,eye:r.eye,note:'',from:'home',twk:'',cbEv:r.cbEv,pu:r.pu,rb:r.rb||0,fxs:r.fxs||0,rx:null,fight:null,res:{opts:r.opts,hid:r.hid,fight:f,t0:DX().hc?r.t0:0}});
 if(r.bs)return fail('Abandonaste el minijuego a medias: cuenta como fallo.');enter()};

/* ---------- flujo ---------- */
const stp=()=>{const m=M_(HS().mi);while(HS().si<m.steps.length){const s=m.steps[HS().si];if(s.k==='say'&&s.w==='narr'){HS().si++;continue}if(s.if&&lo().flags[s.if[0]]!==s.if[1]){HS().si++;continue}if(s.ifnot&&lo().flags[s.ifnot[0]]===s.ifnot[1]){HS().si++;continue}return s}return null};
function enter(){const h=HS(),s=stp();clr();if(!s)return win();h.opts=null;h.fight=null;h.hid=[];const rs=h.res;h.res=null;
 if(s.k==='q'){h.opts=(rs&&rs.opts)||shuf(s.o.map((_,i)=>i).filter(i=>{const c=s.o[i].c;return !c||lo().flags[c[0]]===c[1]}));if(rs&&rs.hid)h.hid=rs.hid;if(s.tm){h.t0=(rs&&rs.t0)||Date.now();h.tmr=setTimeout(()=>{if(HS().scr==='play'&&stp()===s){if(M_(HS().mi).free){HS().lost=(HS().lost||0)+1;HS().note='⏱ Tiempo agotado.';SND.bad();nxt()}else fail('Se acabó el tiempo. Una buena respuesta no espera.')}},Math.max(0,tmx(s)*1000-(Date.now()-h.t0)))}}
 if(s.k==='f'){if(rs&&rs.fight)h.fight=rs.fight;else{h.fight={r:s.r,w:0,l:0,need:s.bo?3:2,ph:'intro',opts:pick(s.r),lost:0,rd:1,cb:0,la:'',mx:0,hint:!!s.hint||!!h.eye,rb:h.rb||0};h.rb=0}SND.voice(s.r.vox||200)}
 if(s.k==='say'){speak(s.t,s.w==='narr');SND.tap();if(s.fx&&!rs){if(s.fx.sh){h.shield=(h.shield||0)+s.fx.sh;h.fxs=(h.fxs||0)+s.fx.sh}if(s.fx.rb)h.rb=(h.rb||0)+s.fx.rb}}
 if(s.k==='lose'){const D=lo();D.items=D.items.filter(x=>x!==s.item);sv();SND.bad()}
 snap();up()}
const nxt=()=>{clr();HS().si++;enter()};
window.hqOpen=id=>{if(!isA()||!open_(id))return;const D=lo();
 if(D.run&&D.run.mi===id)return hqResume();
 if(D.run){if(DX().hc){alert('Hardcore: tienes una misión a medias. Debes terminarla antes de abrir otra.');return}if(!confirm('Tienes otra misión a medias. Si abres esta, pierdes ese avance. ¿Seguro?'))return;D.run=null;sv()}
 SND.tap();const m=M_(id);Object.assign(HS(),{scr:'intro',mi:id,si:0,lost:0,found:0,coins:0,hu:0,boost:0,shield:(DX().hc&&m.boss)?1:0,eye:0,note:'',from:'home',twk:'',cbEv:0,pu:0,rx:null,rb:0,fxs:0,fight:null,res:null});up()};
const sk0=()=>{const h=HS(),m=M_(h.mi);if(!m||!m.steps)return;while(h.si<m.steps.length){const s=m.steps[h.si];if(s&&s.k==='say'&&s.w==='narr'&&!s.fx&&!s.if&&!s.ifnot)h.si++;else break}};
window.hqStart=()=>{HS().cw=[];SND.whoosh();HS().scr='play';HS().si=0;sk0();enter()};
window.hqNext=()=>{SND.tap();nxt()};
window.hqExit=()=>{const m0=M_(HS().mi),sc0=!!m0.sec,fr=!!m0.free||sc0;if(!confirm(fr?'¿Salir? Tendrás que empezar de nuevo.':'¿Salir? Tu avance se guarda y podrás continuar la misión desde el inicio.'))return;if(!fr)snap();clr();if(sc0){HS().bt='f';HS().bn='';HS().bq=null}HS().rxHome=fr?null:pickRx('q');HS().scr=sc0?'barrio':fr?'libre':'home';up()};
window.hqRetry=()=>{const h=HS(),m=M_(h.mi);if(m.free)return hqFree(m.k);SND.tap();const fx=h.fxs||0;Object.assign(h,{scr:'play',si:0,lost:0,found:0,coins:0,hu:0,note:'',twk:'',rb:0,fxs:0,cbEv:0,res:null});h.shield=Math.max(0,(h.shield||0)-fx);sk0();enter()};
window.hqMap=()=>{clr();const m=M_(HS().mi);HS().boost=0;HS().shield=0;HS().eye=0;HS().scr=m&&m.sec?'barrio':m&&m.free?'libre':'home';if(m&&m.sec){HS().bt='f';HS().bn='';HS().bq=null}SND.tap();up()};
window.hqHome=()=>{HS().scr='home';SND.tap();up()};
window.hqSnd=()=>{SND.toggle();SND.tap();R();setTimeout(post,20)};
function fail(why){clr();const h=HS(),mm=M_(h.mi);if(mm&&!mm.free&&!mm.sec&&DX().hc)return hcDeath(why,mm);h.rx=mm&&!mm.free&&!mm.sec?pickRx('f'):null;if(mm&&!mm.free&&!mm.sec){lo().run=null;sv()}h.scr='fail';h.why=why;h.failSi=h.si;SND.lose();try{AX().BG.sfx.round(false)}catch(e){}up()}
function win(){clr();const h=HS(),m=M_(h.mi),D=lo();if(m.free)return winFree(h,m,D);if(m.sec)return winSec(h,m,D);
 const first=!D.done[m.id],st=h.lost===0?3:h.lost===1?2:1,pg0=D.pgp||0;
 let c=Math.round(first?DX().gold:DX().gold*REP)+(h.coins||0);h.stars=st;h.first=first;
 D.done[m.id]=Math.max(D.done[m.id]||0,st);const s1=stars();h.ms=[];
 while(D.sm<MS.length&&s1>=MS[D.sm][0]){h.ms.push(MS[D.sm]);c+=MS[D.sm][1];D.sm++}
 earnS(c);if(!paidHas(D.diff,m.id)){D.pgp=(D.pgp||0)+pgm(D.diff);paidSet(D.diff,m.id)}h.reward=c;h.mg=first?(DX().hc?1:.6):0;if(first)D.pow=fmt1(D.pow+h.mg);D.run=null;

 h.chEnd=m.i===4&&!D.ch[m.ch];if(h.chEnd){D.ch[m.ch]=1;earnS(100)}
 const out=[];if(st===3)sqAdd(m.ch,'perfect',m.id,out);if(!h.pu)sqAdd(m.ch,'nopu',m.id,out);for(let i=0;i<(h.cbEv||0);i++)sqAdd(m.ch,'combo',m.id+':'+i,out);h.sqs=out;h.pg=(D.pgp||0)-pg0;
 if(m.id===ALL.length)D.ends[allies().length>=4?'coral':'solo']=1;
 h.rx=pickRx(st===3?'w3':'w1');
 h.boost=0;h.shield=0;h.eye=0;
 sv();h.scr='win';try{AX().BG.sfx.round(true)}catch(e){}SND.win();setTimeout(()=>SND.coin(),550);up()}
window.hqAns=i=>{const s=stp();if(!s||s.k!=='q')return;const o=s.o[i],h=HS();
 if(!o.ok){if(M_(h.mi).free){h.lost=(h.lost||0)+1;const g=s.o.find(x=>x.ok);h.note='❌ Era: '+plain(g?g.t:'');SND.bad();return nxt()}return fail(o.why||'Esa no era la respuesta correcta.')}
 if(M_(h.mi).free)h.note='';SND.ok();if(o.fl){const f=o.fl.split('|');lo().flags[f[0]]=f[1];sv()}nxt()};
window.hqHint=()=>{const h=HS(),s=stp();if(!s||s.k!=='q')return;const free=lo().flags.chispa==='amigo'&&!h.hu,D=lo();
 if(!free&&D.pend<HINT)return;const bad=s.o.map((o,i)=>o.ok?-1:i).filter(i=>i>=0&&!h.hid.includes(i)&&(h.opts||[]).includes(i));if(!bad.length)return;
 h.hid.push(shuf(bad)[0]);if(free)h.hu=1;else{D.pend-=HINT;h.pu=1;sv()}SND.tap();snap();up()};
window.hqFind=y=>{const s=stp();if(!s||s.k!=='find')return;if(y){const D=lo();if(s.item&&!D.items.includes(s.item))D.items.push(s.item);if(s.col)colSet(s.col,1);HS().coins=(HS().coins||0)+(s.coins||0);HS().found=1;sv();SND.coin()}nxt()};
window.hqGive=()=>{const s=stp();if(s&&s.k==='give'){const D=lo();if(!D.items.includes(s.item))D.items.push(s.item);sv();SND.coin()}nxt()};

/* ---------- pelea ---------- */
function pick(r){const o=NA.filter(a=>a!==r.w);const set=shuf(o).slice(0,2);if(Math.random()<.8)set.push(r.w);else set.push(shuf(o.filter(a=>!set.includes(a)))[0]);return shuf(set)}
const ef=f=>{const b=f.rb||0;if(!f.x&&!b)return f.r;return {...f.r,p:f.r.p+(f.x?6:0)+b,w:f.x?f.x.w:f.r.w,s:f.x?f.x.s:f.r.s}};
const blk=a=>{const m0=M_(HS().mi);if(m0&&(m0.free||m0.sec))return 0;const f=HS().fight,mm=lo().mem||{};let p=0;if(f&&f.la===a)p+=8;const tot=Object.values(mm).reduce((x,y)=>x+y,0),top=Object.keys(mm).sort((x,y)=>mm[y]-mm[x])[0];if(top===a&&mm[a]>=6&&mm[a]/tot>=.4)p+=8;return p};
function odds(r,a){const c=card();let ab='';try{ab=AX().st(c).a}catch(e){}return Math.max(10,Math.min(90,Math.round(50+(pow()-rp(r))*1.6+Math.min(2,(HS().fight&&HS().fight.cb)||0)*8+(a===r.w?14:0)-(a===r.s?14:0)+(a===ab?6:0)-blk(a))))}
const WL=['¡{a} le pega fuerte a {r}!','¡Qué barra de {a}! {r} no supo qué responder.','¡{a} la rompe! Ronda para {n}.','¡Directo al blanco con {a}!'],LL=['{r} contraataca con todo y se lleva la ronda.','Esa barra de {a} no alcanzó. ¡Cuidado, {n}!','{r} lo vio venir y te frena en seco.'];
window.hqGo=()=>{const f=HS().fight;if(f){SND.whoosh();f.ph='pick';up()}};
window.hqPick=i=>{const f=HS().fight,h=HS();if(!f||f.ph!=='pick')return;const a=f.opts[i],p=odds(ef(f),a),w=Math.random()*100<p;f.a=a;f.p=p;f.win=w;f.ph='res';f.sh=0;
 const D=lo(),fr=M_(h.mi).free||M_(h.mi).sec;
 if(w){f.w++;f.cb=(f.cb>0&&f.la===a)?1:(f.cb||0)+1;f.la=a;f.mx=Math.max(f.mx||0,f.cb);if(f.cb>=2&&!fr)h.cbEv=(h.cbEv||0)+1;D.st.bc=Math.max(D.st.bc||0,f.cb);D.st.rw++;if(!fr){D.mem=D.mem||{};D.mem[a]=(D.mem[a]||0)+1}}
 else if(h.shield>0){h.shield--;f.sh=1}else{f.l++;f.lost++;h.lost=(h.lost||0)+1;f.cb=0;f.la='';D.st.rl++}
 let L=shuf(w?WL:LL)[0].split('{a}').join(a).split('{r}').join(f.r.n).split('{n}').join(cname());if(f.sh)L='¡El escudo te salvó! Esta ronda no cuenta.';f.line=L;
 f.q=String((w?f.r.hurt:f.r.hit)||'').split('{n}').join(cname());SND.hit(w||f.sh);if(w&&f.cb>=2)setTimeout(()=>SND.combo(),180);sv();snap();up()};
window.hqRound=()=>{const f=HS().fight;if(!f)return;if(f.w>=f.need)return nxt();if(f.l>=f.need)return fail('Perdiste la pelea contra '+f.r.n+'. Prueba otras barras o compra un power-up.');SND.tap();f.rd++;
 if(f.r.boss&&!f.x&&f.rd>=3){const r=f.r,xs=NA.filter(a=>a!==r.w&&a!==r.s);f.x={w:xs[hs(r.n+'x')%xs.length],s:r.w};SND.voice((r.vox||200)*.7);setTimeout(()=>SND.combo(),200)}
 f.opts=pick(ef(f));f.ph='pick';snap();up()};

/* ---------- minijuego de ritmo ---------- */
window.hqBeat=()=>{const s=stp();if(!s||s.k!=='b')return;{const D0=lo();if(D0.run&&D0.run.mi===HS().mi){D0.run.bs=1;sv()}}const o=document.createElement('div');o.className='hqbo';
 o.innerHTML=`<div class="hqbb"><b>🎧 Ritmo</b><div id="hqbt" class="hqbt">Toca ¡Ahora! cuando la barra blanca esté en lo verde</div><div class="hqbk" style="--sp:${bsp(s)}s"><i class="z"></i><i class="c"></i></div><button id="hqbn" class="hqbtn">¡Ahora!</button><small id="hqbr">Ronda 1 / ${s.rd}</small></div>`;document.body.appendChild(o);
 {const c=o.querySelector('.c'),dur=Math.max(200,bsp(s)*1000);let ok=0;try{c.animate([{left:'0px'},{left:'calc(100% - 10px)'}],{duration:dur,iterations:Infinity,direction:'alternate',easing:'linear'});ok=1}catch(e){}
  if(!ok){const t0=performance.now(),tk=()=>{if(!o.isConnected)return;const p=((performance.now()-t0)/dur)%2,x=p<1?p:2-p;c.style.left='calc('+(x*100)+'% - '+(x*10)+'px)';requestAnimationFrame(tk)};tk()}}
 let r=0,hit=0;const Q=x=>o.querySelector(x);
 Q('#hqbn').onclick=()=>{const a=Q('.c').getBoundingClientRect(),z=Q('.z').getBoundingClientRect(),m=a.left+a.width/2,ok=m>=z.left&&m<=z.right;if(ok){hit++;SND.ok()}else SND.bad();r++;Q('#hqbt').textContent=ok?'¡En el beat! 🔥':'Fallaste 😅';
  if(r<s.rd){Q('#hqbr').textContent='Ronda '+(r+1)+' / '+s.rd;return}
  Q('#hqbn').disabled=true;setTimeout(()=>{o.remove();if(hit>=bneed(s)){HS().lost=(HS().lost||0)+(s.rd-hit);nxt()}else fail('Perdiste el ritmo: '+hit+' de '+s.rd+' aciertos. Necesitabas '+bneed(s)+'.')},650)}};

/* ---------- reclamar monedas de la página (única escritura en la nube) ---------- */
window.hqClaim=async()=>{const D=lo();const n=Math.floor(D.pgp||0);if(!n||busy||!S.me)return;busy=1;try{const sh=shopS();const ok=await shopSave({...sh,bonus:Math.max(0,+(sh.bonus)||0)+n},'No se pudieron guardar las monedas.');if(ok){D.pgp=Math.max(0,(D.pgp||0)-n);sv();SND.coin()}}catch(e){console.error(e)}busy=0;R()};
const resetP=()=>{const D=lo();D.done={};D.flags={};D.items=[];D.pow=0;D.fr=0;D.g0=1;D.day={d:'',n:0};D.ch={};D.pro=0;D.sm=0;D.sq={};D.sqp={};D.ends={};D.st={rw:0,rl:0,bc:0};D.dl=0;D.run=null;D.mem={};D.soc={};D.gf='';D.fav={};D.sday={d:'',n:0}};
window.hqPickCard=id=>{const D=lo();D.card=id;D.pend=D.pend||0;resetP();sv();SND.tap();Object.assign(HS(),{scr:'pro',pi:0});up()};
window.hqPro=()=>{const h=HS();SND.tap();h.pi=(h.pi||0)+1;if(h.pi>=PRO.length){lo().pro=1;sv();h.scr='home'}up()};
window.hqChange=()=>{if(!confirm('Cambiar de protagonista borra todo tu progreso de la historia (media, monedas y misiones). Tus coleccionables se conservan. ¿Seguro?'))return;const D=lo();D.card='';resetP();sv();HS().scr='home';up()};

/* ---------- texto que se escribe solo + sonido ambiente ---------- */
let hqNA=0;
const hqForce=on=>{try{const c=document.documentElement.classList;if(on){if(c.contains('noanim')){c.remove('noanim');hqNA=1}}else if(hqNA){hqNA=0;if(window.VCFG&&window.VCFG.noAnim)c.add('noanim')}}catch(e){}};
document.addEventListener('vcfg',()=>hqForce(S.v==='historia'));setInterval(()=>hqForce(S.v==='historia'),400);
let twT=0;
function post(){try{
 hqForce(S.v==='historia');
 if(S.v!=='historia'){SND.amb('');clearInterval(twT);return}
 const h=HS(),inM=h.mi&&(h.scr==='intro'||h.scr==='play'||h.scr==='win'||h.scr==='fail'),m=inM?M_(h.mi):null;
 SND.amb(m?chOf(m).amb:h.scr==='barrio'?'calle':'');
 clearInterval(twT);const b=document.querySelector('.hqbub[data-tw]');if(!b)return;
 const full=b.getAttribute('data-tw')||'',key=h.mi+':'+h.si,av=document.querySelector('.hqs .hqav'),vf=+b.getAttribute('data-vx')||300;
 if(h.twk===key){b.textContent=full;return}
 b.classList.add('ty');b.textContent='';let i=0;if(av)av.classList.add('talk');
 const fin=()=>{clearInterval(twT);b.textContent=full;h.twk=key;if(av)av.classList.remove('talk')};
 b.onclick=fin;twT=setInterval(()=>{i++;b.textContent=full.slice(0,i);if(i%3===0)SND.blip(vf);if(i>=full.length)fin()},22)}catch(e){}}


/* ---------- dificultad (se elige una vez y queda fija) ---------- */
const DF={
 f:{n:'Fácil',ic:'🌱',rv:-8,tm:1.4,bt:-1,sp:1.15,gold:900,pr:.03,lv:[1,1,2],d:'Rivales más flojos, más tiempo y ritmo lento. Ideal para disfrutar la historia.'},
 n:{n:'Normal',ic:'⚔️',rv:0,tm:1,bt:0,sp:1,gold:1200,pr:.04,lv:[3,3,3],d:'Rivales, tiempos y ritmo normales. La experiencia pensada para jugar.'},
 d:{n:'Difícil',ic:'🔥',rv:18,tm:.7,bt:1,sp:.8,gold:1500,pr:.05,lv:[5,4,4],d:'Rivales mucho más fuertes, menos tiempo y ritmo rápido.'},
 h:{n:'Hardcore',ic:'💀',rv:18,tm:.7,bt:1,sp:.8,gold:1500,pr:.06,hc:1,lv:[5,4,4],d:'Igual que Difícil, pero si pierdes UNA misión se borra toda la historia. A cambio: +1.0 de media por misión y 🛡️ gratis en cada jefe.'}};
const DX=()=>DF[lo().diff]||DF.n;
/* monedas de historia (D.pend: se gastan en power-ups) y monedas de la página (D.pgp: se reclaman a la cuenta) */
const pgOf=n=>Math.round((n||0)*(DX().pr||.04));
const earn=n=>{const D=lo();D.pend=(D.pend||0)+n;D.pgp=(D.pgp||0)+pgOf(n)};
/* modo historia: las monedas de historia no generan monedas de página; la página paga solo por misión, UNA vez por dificultad y cuenta */
const earnS=n=>{const D=lo();D.pend=(D.pend||0)+n};
const PGM={f:150,n:200,d:250,h:250};
/* --- valores editables desde el panel de administrador (config/economia, campo «hi») --- */
let REP=.1,FAV=.6,HQD=null;
const hqDef=()=>HQD||(HQD={gold:{f:DF.f.gold,n:DF.n.gold,d:DF.d.gold,h:DF.h.gold},pg:{f:PGM.f,n:PGM.n,d:PGM.d,h:PGM.h},rep:10,fav:60,sq:SQR,call:CALL,pu:Object.fromEntries(PU.map(x=>[x.id,x.c]))});
const hqNum=(v,d,mx)=>{const n=Math.round(+v);return v!==''&&v!=null&&isFinite(n)&&n>=0&&n<=mx?n:d};
window.hqCfgApply=c=>{const d=hqDef();c=c&&typeof c==='object'?c:{};const g=c.gold||{},p=c.pg||{},u=c.pu||{};
 ['f','n','d','h'].forEach(k=>{DF[k].gold=hqNum(g[k],d.gold[k],1e6);PGM[k]=hqNum(p[k],d.pg[k],1e6)});
 REP=hqNum(c.rep,d.rep,100)/100;FAV=hqNum(c.fav,d.fav,300)/100;SQR=hqNum(c.sq,d.sq,1e6);CALL=hqNum(c.call,d.call,1e6);
 PU.forEach(x=>{x.c=hqNum(u[x.id],d.pu[x.id],1e6)})};
window.hqCfgGet=()=>{const d=hqDef();return {gold:{f:DF.f.gold,n:DF.n.gold,d:DF.d.gold,h:DF.h.gold},pg:{f:PGM.f,n:PGM.n,d:PGM.d,h:PGM.h},rep:Math.round(REP*100),fav:Math.round(FAV*100),sq:SQR,call:CALL,pu:Object.fromEntries(PU.map(x=>[x.id,x.c]))}};
window.hqCfgNames=()=>PU.map(x=>[x.id,x.ic+' '+x.n]);
const pgm=k=>PGM[k]!==undefined?PGM[k]:PGM.n;
const pkey=()=>'vfms_hist_paid_'+uid();
const paidGet=()=>{try{return JSON.parse(localStorage.getItem(pkey())||'{}')||{}}catch(e){return {}}};
const paidHas=(k,id)=>!!(paidGet()[k]||{})[id];
const paidSet=(k,id)=>{try{const p=paidGet();(p[k]=p[k]||{})[id]=1;localStorage.setItem(pkey(),JSON.stringify(p))}catch(e){}};
const pgv=d=>d.pgp!==undefined?d.pgp:Math.round((d.pend||0)*(DF[d.diff]||DF.n).pr);
const PGC='🪙';
const dm=()=>DX().rv;
const rp=r=>r.p+dm();
const inFree=()=>{const m=M_(HS().mi);return !!(m&&m.free)};
const tmx=s=>inFree()?s.tm:Math.max(6,Math.round(s.tm*DX().tm));
const bneed=s=>inFree()?s.need:Math.max(1,Math.min(s.rd,s.need+DX().bt));
const bsp=s=>inFree()?(s.sp||1):+((s.sp||1)*DX().sp).toFixed(2);
window.hqDiffPick=k=>{const D=lo();if(D.dl||!DF[k])return;if(k==='h'&&!confirm('HARDCORE: si pierdes una sola misión, se borra toda tu historia y empiezas de cero. ¿Seguro?'))return;D.diff=k;D.dl=1;sv();SND.tap();HS().scr='home';up()};
const dfLock=D=>{const x=DF[D.diff]||DF.n;return `<div class="hqdf1"><b>${x.ic} Dificultad: ${x.n}</b><small>🔒 Fija hasta que reinicies la historia · cada misión paga ${mny(x.gold)} ${COIN} + ${PGC} ${mny(pgm(D.diff))} (una vez por dificultad)${x.hc?' · una derrota borra todo':''}</small></div>`};
function vDiff(){const pips=n=>'<span class="hqpips">'+[1,2,3,4,5].map(i=>`<i class="${i<=n?'on':''}"></i>`).join('')+'</span>';
return `<div class="hqw"><div class="hqh hqdh2"><h2>🎚️ Elige tu dificultad</h2><p>Se elige <b>una sola vez</b>. Para cambiarla tendrás que reiniciar la historia.</p><p class="hqpgx">${COIN} <b>Monedas del modo historia</b>: se gastan en power-ups dentro del juego.<br>${PGC} <b>Monedas de la página</b>: se reclaman para tu cuenta. Cada dificultad paga distinto y solo una vez: cuando la superas, esa dificultad ya no vuelve a pagar.</p></div><div class="hqdl">${Object.keys(DF).map(k=>{const x=DF[k];return `<button class="hqdc k${k}" onclick="hqDiffPick('${k}')"><span class="hqdi">${x.ic}</span><span class="hqdb"><b><span class="hqdn">${x.n}${x.hc?'<em>sin segunda oportunidad</em>':''}</span><span class="hqdp">${COIN}<span>${mny(x.gold)}<small> por misión</small></span></span></b><span class="hqdp pg">${PGC}<span>${mny(pgm(k))}<small> a tu cuenta por misión · solo la 1.ª vez que superes esta dificultad</small></span></span><span class="hqds">${x.d}</span><span class="hqdm"><span><small>Rivales</small>${pips(x.lv[0])}</span><span><small>Presión</small>${pips(x.lv[1])}</span><span><small>Ritmo</small>${pips(x.lv[2])}</span></span></span></button>`}).join('')}</div></div>`}


/* ---------- partidas guardadas (3 slots) ---------- */
window.hqSlots=()=>{if(!isA())return;clr();SL=0;H=null;S.hs={scr:'slots'};SND.tap();up()};
window.hqSlot=n=>{if(!isA()||!(n>=1&&n<=3))return;SL=n;H=null;lo();S.hs={scr:'home'};SND.tap();up()};
window.hqDelSlot=n=>{const d=peek(n);if(!d)return;if(!confirm('¿Borrar la Partida '+n+'? Se pierde la carta, la historia y '+(pgv(d)?mny(pgv(d))+' monedas de la página sin reclamar':'todo su progreso')+'. No se puede deshacer.'))return;try{localStorage.removeItem(skey(n))}catch(e){}H=null;SND.tap();up()};
function vSlots(){
 return `<div class="hqw"><div class="hqh hqhero"><h2>📖 Modo Historia</h2><p>Elige una partida. Cada una guarda su propia carta, dificultad, decisiones, misiones y monedas.</p><small class="hqpv">📱 Tu avance se guarda en este dispositivo</small></div>`
 +[1,2,3].map(n=>{const d=peek(n);
  if(!d)return `<div class="hqsl empty" onclick="hqSlot(${n})"><div class="hqsn2">${n}</div><div class="hqsi"><b>Partida ${n}</b><small>Vacía · toca para empezar una historia nueva</small></div><span style="font-size:26px">＋</span></div>`;
  let c=null;try{c=AX().byId(d.card)}catch(e){}
  const x=d.dl?(DF[d.diff]||DF.n):null,nd=Object.keys(d.done||{}).length,st=Object.values(d.done||{}).reduce((a,b)=>a+b,0),ti=Object.keys(d.ch||{}).length;
  return `<div class="hqsl"><div class="hqsa" style="background-image:url('${esc(c&&c.img||'')}')"></div><div class="hqsi"><b>Partida ${n} · ${esc(c?c.n:'Leyenda')}</b><small>${x?x.ic+' '+x.n:'🎚️ Dificultad sin elegir'} · ${nd}/${ALL.length} misiones · ★ ${st}/90</small><small>🏅 ${ti}/${CH.length} títulos · ${PGC} ${mny(pgv(d))} sin reclamar${d.run&&M_(d.run.mi)?' · ⏸ misión en curso':''}</small></div><div class="hqsb"><button onclick="hqSlot(${n})">▶ Continuar</button><button class="del" onclick="hqDelSlot(${n})">🗑️ Borrar</button></div></div>`}).join('')
 +'</div>'}

/* ---------- hardcore: una derrota borra la historia ---------- */
function hcDeath(why,mm){const h=HS(),D=lo();h.res=null;h.dead={t:mm.t,why:why||'',n:nDone(),s:stars()};resetP();D.pro=1;sv();h.scr='dead';SND.lose();try{AX().BG.sfx.round(false)}catch(e){}up()}
window.hqRevive=()=>{HS().scr='home';SND.tap();up()};
function vDead(){const h=HS(),x=h.dead||{};return `<div class="hqw"><div class="hqs hqwn hqfl" style="--c1:#450a0a;--c2:#000">${sc('oscura')}<div class="hqpt">💀 HARDCORE · HAS CAÍDO</div><h1 class="hqttl">${esc(x.t||'')}</h1><div class="hqqt"><p>${T(x.why||'')}</p></div><div class="hqsub">Llegaste a ${x.n||0} misiones y ${x.s||0} ★. Tu historia se borró.</div><div class="hqsub">🧩 Tus coleccionables de esta partida se conservan.</div><div class="hqsub">Tus monedas sin reclamar se conservan.</div><button class="hqbtn" onclick="hqRevive()">Empezar de nuevo ▶</button></div></div>`}

/* ---------- misiones secundarias por capítulo ---------- */
let SQR=600;
const SQK=[['perfect','Impecable',t=>`3 ★ en ${t} misiones`,[2,2,3,3,3,3]],['nopu','Sin ayudas',t=>`pasa ${t} misiones sin power-ups ni pistas pagadas`,[2,2,2,3,3,3]],['combo','Rey del combo',t=>`COMBO x2 en ${t} peleas`,[1,1,2,2,3,3]]];
const sqTar=(ci,k)=>SQK.find(x=>x[0]===k)[3][ci];
const sqProg=(ci,k)=>((lo().sq||{})[ci+':'+k]||[]).length;
function sqAdd(ci,k,tok,out){const D=lo(),key=ci+':'+k,a=D.sq[key]||(D.sq[key]=[]);if(!a.includes(tok))a.push(tok);if(a.length>=sqTar(ci,k)&&!D.sqp[key]){D.sqp[key]=1;earnS(SQR);out.push(SQK.find(x=>x[0]===k)[1])}}
const sqH=ci=>`<div class="hqsq">${SQK.map(x=>{const t=sqTar(ci,x[0]),p=Math.min(sqProg(ci,x[0]),t),d=p>=t;return `<span class="${d?'ok':''}"><b>${d?'✔':'🎯'} ${x[1]}</b><small>${x[2](t)} · ${p}/${t}${d?'':' · +'+SQR+' '+COIN}</small></span>`}).join('')}</div>`;

/* ---------- reacciones de personajes ---------- */
const RXL={
 kora:{w3:['Eso se llama rapear con la barriga llena, {n}. ¡Hoy hay sopa doble!','Ni una rima fuera de lugar. Mamá Kora está orgullosa.'],w1:['Pasaste, pero con el alma en un hilo. Come algo y vuelve más fuerte, {n}.','Ganar es ganar, pero sé que puedes más.'],f:['Levántate, {n}. Nadie nace sabiendo rimar.','El que cae y vuelve es el que manda en el barrio.'],q:['¿Te saliste a medias? En mi esquina eso se arregla con sopa y paciencia.']},
 chispa:{w3:['¡Perfecto! Ni yo lo hubiera hecho más rápido, {n}.','¡Cero errores! Me quedé sin chistes, {n}.'],w1:['Uf, por poquito. Anota: toca practicar, {n}.','Pasamos… ¡y eso es lo que cuenta!'],f:['Calma, {n}: hasta las leyendas empiezan perdiendo.','Mira el lado bueno: ya sabes qué NO hacer.'],q:['¿Te fuiste a mitad? La misión espera. Yo, menos.']},
 luna:{w3:['Brillaste como la luna llena, {n}.','Impecable. La noche te aplaude.'],w1:['Con luz tenue, pero llegaste. Eso también es talento.','Pasaste raspando, {n}. La próxima brilla más.'],f:['Hasta la luna tiene noches oscuras, {n}.','Respira. Mañana sale otra vez.'],q:['Te fuiste antes del final… la noche seguirá aquí.']},
 mudo:{w3:['(levanta un cartel: «Perfecto»)','(cartel: «Te respeto»)'],w1:['(cartel: «Justo»)','(cartel: «Puedes más»)'],f:['(cartel: «Otra vez»)','(cartel: «Caer no es perder»)'],q:['(cartel: «¿Te rindes?»)']},
 valk:{w3:['No esperaba menos de ti, {n}. Impecable.','Así se rapea. Sin una grieta.'],w1:['Pasaste, pero te vi dudar, {n}.','Eso fue suerte. Demuéstrame que fue talento.'],f:['Si caes aquí, no llegas a la Arena Central, {n}.','Otra vez. Sin excusas.'],q:['¿Te vas? Los jefes no esperan, {n}.']},
 pixel:{w3:['Perfecto, {n}. Eso merece remix.','Cero fallos. Hasta yo me puse nervioso.'],w1:['Entró en el último compás, ¡pero entró!','Un poco desafinado, pero ganaste.'],f:['Se cortó el beat, {n}. Toca repetir la pista.','Fallaste el ritmo. Recalibra y otra vez.'],q:['Pausa en la pista… avísame cuando vuelvas.']},
 narr:{w3:['Sin un solo error. El barrio lo vio todo.'],w1:['Por los pelos, pero la historia sigue.'],f:['La derrota también enseña. Vuelve a intentarlo.'],q:['Saliste de la misión. La calle siempre espera.']}};
const pickRx=kind=>{const al=allies().map(a=>a[0]).filter(k=>RXL[k]);if(!al.length)return null;const pool=al,w=pool[Math.floor(Math.random()*pool.length)],ls=(RXL[w]&&RXL[w][kind])||RXL.narr[kind];return {w,t:ls[Math.floor(Math.random()*ls.length)]}};
const rxH=r=>r?`<div class="hqrx">${av(r.w)}<div><b>${esc(who(r.w))}</b><p>${esc(plain(r.t))}</p></div></div>`:'';

/* ---------- coleccionables: cada partida (slot) tiene los suyos y NO se borran con Hardcore ---------- */
const BARS=[
 ['b1','Un micro sin dueño','Empecé con un papel y un micro sin dueño,',2],
 ['b2','Más que un sueño','y aprendí que una barra puede más que un sueño.',3],
 ['b3','La sombra del estudio','En la sombra de un estudio dejé mi primer secreto,',6],
 ['b4','Cantaría por completo','una cinta que algún día cantaría por completo.',7],
 ['b5','La voz no se vende','Me dijeron que la voz no se compra ni se vende,',12],
 ['b6','El que olvida','y el que lo olvida, tarde o temprano se arrepiente.',13],
 ['b7','La rima invisible','Los amigos son la rima que no se ve en el papel,',17],
 ['b8','No te suelta','el que te sube al escenario y no te suelta de él.',19],
 ['b9','Siete arenas','Siete arenas me enseñaron lo que nadie quiso oír:',22],
 ['b10','Lo difícil es seguir','que ganar no es lo difícil, lo difícil es seguir.',24],
 ['b11','Que no se apague','Si encuentras mi cinta, no dejes que se apague;',26],
 ['b12','Quien lo cuida','el micro es de quien lo cuida, no de quien lo pague.',29]];
const favT=fr=>Math.max(1,Math.ceil(SEC.length*fr));
const MUR=[
 ['u1','🌼','Flores en la pared','Un ramo gigante pintado sobre el ladrillo.','f',.1],
 ['u2','🍲','La olla de Mamá Kora','Vapor, cucharón y media cuadra haciendo fila.','f',.3],
 ['u3','⚡','Chispa en pantalla rota','Un teléfono agrietado que graba toda la ciudad.','f',.5],
 ['u4','🤐','El cartel del Mudo','Una sola palabra, en letras enormes.','f',.75],
 ['u5','🎤','El micro prestado','El micrófono del barrio, gastado, sobre el puente.','f',1],
 ['u6','🌙','Luna sobre el río','Una voz que cruza el agua de noche.','a',10],
 ['u7','🦅','Alas de Valkiria','Un águila que no sabe perder.','a',25],
 ['u8','🪩','Noche de neón','El Eclipse, pintado con luces que no se apagan.','a',45],
 ['u9','🏟️','Las siete arenas','Siete puertas y un solo camino.','a',65],
 ['u10','👑','La corona vacía','El trono de la Arena Central, esperando a alguien.','a',85]];
const PH=[
 ['p1',1,'Tu primera victoria','Un micrófono prestado y el barrio mirando.'],
 ['p2',3,'Pantalla rota','El video de Chispa corre por toda la ciudad.'],
 ['p3',5,'Rey del Callejón','Tito Cuchillo, cara a cara.'],
 ['p4',7,'La cinta rota','El estudio guarda más de un secreto.'],
 ['p5',10,'Valkiria en vivo','Una ronda que nadie olvida.'],
 ['p6',15,'La Reina del Neón','La noche se rinde ante ti.'],
 ['p7',20,'La traición','El golpe que no viste venir.'],
 ['p8',25,'La séptima arena','La sombra del Maestro, frente a ti.'],
 ['p9',29,'La Arena Central','Miles de personas y una escalera.'],
 ['p10',30,'El Último Cypher','La noche que cambió la ciudad.']];
const REC=[
 ['ambar',[['n1','🪣','Cubeta de la abuela de Ámbar',35],['n2','🎨','Bote de pintura dorada',75]]],
 ['nora',[['n3','📓','Primera libreta de Nora',35],['n4','🪪','Credencial de prensa',75]]],
 ['valk',[['n5','🪶','Pluma de Valkiria',35],['n6','📜','Contrato roto con Don Vacío',75]]],
 ['luna',[['n7','🎼','Letra manuscrita de Luna',35],['n8','🌙','Collar de luna',75]]],
 ['yara',[['n9','🎀','Cinta de baile de Yara',35],['n10','🩰','Zapatillas con la cadena rota',75]]],
 ['kora',[['n11','🥄','Cucharón de Mamá Kora',35],['n12','📝','Receta secreta de la sopa',75]]],
 ['chispa',[['n13','📱','Pantalla rota de la suerte',35],['n14','🏆','Placa de los 12 mil seguidores',75]]],
 ['pelusa',[['n15','🧢','Gorra de la esquina',35],['n16','🧶','Pulsera del crew',75]]],
 ['mudo',[['n17','🪧','Cartel «Gracias»',35],['n18','📔','Libreta de barras del Mudo',75]]]];
const RIVK=Object.keys(RV);
const TABS=[['bar','🎙️','Barras',BARS.map(x=>x[0])],['mur','🎨','Murales',MUR.map(x=>x[0])],['fot','📸','Fotos',PH.map(x=>x[0])],['rec','🎁','Recuerdos',REC.reduce((a,r)=>a.concat(r[1].map(x=>x[0])),[])],['riv','💎','Rivales',RIVK.map(k=>'r_'+k)]];
const COLT=TABS.reduce((a,t)=>a+t[3].length,0);
const CR={bar:[600,'Archivista del Maestro'],mur:[500,'Pincel del Barrio'],fot:[500,'Lente de Nora'],rec:[700,'Corazón del Barrio'],riv:[800,'Coleccionista de rivales']};
let CALL=500;
const colN=t=>{const c=lo().col||{};return t?t[3].filter(i=>c[i]).length:TABS.reduce((a,x)=>a+x[3].filter(i=>c[i]).length,0)};
const colAll=()=>!!(lo().colr&&lo().colr.all);
function colSet(id,lv){const D=lo();D.col=D.col||{};const p=D.col[id]||0;if(p>=lv)return;D.col[id]=lv;(HS().cq=HS().cq||[]).push([id,lv,p?1:0])}
/* revisa condiciones y entrega lo que falte (se llama dentro de sv, es idempotente) */
function colScan(){const D=lo();if(!D||!SL)return;D.col=D.col||{};D.colr=D.colr||{};
 const gold=(D.diff==='d'||D.diff==='h')?2:1;
 Object.keys(D.done||{}).forEach(k=>{if(!(D.done[k]>0))return;const id=+k,m=ALL[id-1];if(!m)return;
  PH.forEach(p=>{if(p[1]===id)colSet(p[0],1)});
  (m.steps||[]).forEach(s=>{if(s.k==='f'){const rk=RIVK.find(q=>RV[q]===s.r);if(rk)colSet('r_'+rk,gold)}})});
 const nf=Object.keys(D.fav||{}).length;
 MUR.forEach(x=>{if(x[4]==='f'&&nf>=favT(x[5]))colSet(x[0],1);if(x[4]==='a'&&af('ambar')>=x[5])colSet(x[0],1)});
 REC.forEach(r=>r[1].forEach(x=>{if(af(r[0])>=x[3])colSet(x[0],1)}));
 const q=HS();
 TABS.forEach(t=>{if(!D.colr[t[0]]&&t[3].every(i=>D.col[i])){D.colr[t[0]]=1;earnS(CR[t[0]][0]);(q.cq=q.cq||[]).push(['rw:'+t[0],1,0])}});
 if(!D.colr.all&&TABS.every(t=>t[3].every(i=>D.col[i]))){D.colr.all=1;earnS(CALL);if(!paidHas('col','all')){D.pgp=(D.pgp||0)+CALL;paidSet('col','all')}(q.cq=q.cq||[]).push(['rw:all',1,0])}}
const cInfo=id=>{let x;if(x=BARS.find(a=>a[0]===id))return['🎙️','Barra del Maestro: '+x[1]];if(x=MUR.find(a=>a[0]===id))return[x[1],'Mural: '+x[2]];if(x=PH.find(a=>a[0]===id))return['📸','Foto de Nora: '+x[2]];for(const r of REC){const y=r[1].find(a=>a[0]===id);if(y)return[y[1],'Recuerdo: '+y[2]]}if(id.slice(0,2)==='r_'){const v=RV[id.slice(2)];if(v)return[v.e,'Carta de '+v.n]}return['🧩',id]};
const rwTxt=k=>k==='all'?'Leyenda del Modo Historia · +1 de media · +'+CALL+' monedas de la página':esc(CR[k][1])+' · +'+CR[k][0]+' monedas del modo historia';
/* aviso flotante (sale solo y se va solo) */
function takeCq(){const h=HS(),q=h.cq||[];if(!q.length)return '';h.cq=[];h.cw=(h.cw||[]).concat(q);
 const it=q.slice(0,4).map(a=>{if(a[0].slice(0,3)==='rw:')return `<div class="g"><span class="ic">🏆</span><span><b>¡Colección completa!</b><small>${rwTxt(a[0].slice(3))}</small></span></div>`;const i=cInfo(a[0]);return `<div class="${a[1]>1?'g':''}"><span class="ic">${i[0]}</span><span><b>${a[2]?'¡Versión dorada!':'¡Coleccionable nuevo!'}</b><small>${esc(i[1])}</small></span></div>`}).join('');
 return `<div class="hqcp">${it}${q.length>4?`<div><span class="ic">➕</span><span><b>+${q.length-4} más</b><small>Míralos en el Diario</small></span></div>`:''}</div>`}
/* bloque en la pantalla de victoria */
const colWin=h=>{const w=h.cw||[];if(!w.length)return '';return `<div class="hqcn"><b>🧩 Coleccionables nuevos</b>${w.map(a=>{if(a[0].slice(0,3)==='rw:')return `<span class="g">🏆 ${rwTxt(a[0].slice(3))}</span>`;const i=cInfo(a[0]);return `<span class="${a[1]>1?'g':''}">${i[0]} ${esc(i[1])}${a[2]?' · dorada':''}</span>`}).join('')}<small>Quedan guardados en el Diario de esta partida.</small></div>`};
(function(){if(document.getElementById('hqcol-css'))return;const s=document.createElement('style');s.id='hqcol-css';s.textContent=`
.hqcp{position:fixed;top:64px;left:50%;z-index:9999;width:min(92vw,420px);display:flex;flex-direction:column;gap:8px;pointer-events:none;animation:hqcpA 4.8s ease forwards}
.hqcp>div{display:flex;gap:10px;align-items:center;background:linear-gradient(135deg,#312e81,#6d28d9);border:1px solid #c4b5fd88;border-radius:14px;padding:10px 12px;box-shadow:0 10px 30px #000a;color:#fff}
.hqcp>div.g{background:linear-gradient(135deg,#92400e,#f59e0b);border-color:#fde68a}
.hqcp .ic{font-size:26px}.hqcp b{display:block;font-size:13px}.hqcp small{opacity:.85;font-size:11px}
@keyframes hqcpA{0%{opacity:0;transform:translate(-50%,-30px)}8%{opacity:1;transform:translate(-50%,0)}86%{opacity:1;transform:translate(-50%,0)}100%{opacity:0;transform:translate(-50%,-20px);visibility:hidden}}
.hqct{display:flex;gap:6px;overflow-x:auto;padding:4px 2px 8px;scrollbar-width:none}.hqct::-webkit-scrollbar{display:none}
.hqct button{flex:none;background:#0006;border:1px solid #ffffff22;color:#fff;border-radius:14px;padding:7px 12px;font:800 12px system-ui;display:flex;flex-direction:column;align-items:center;gap:1px;min-width:70px}
.hqct button small{font-size:10px;opacity:.75;font-weight:700}
.hqct button.on{background:linear-gradient(135deg,#6366f1,#a855f7);border-color:#fff8;box-shadow:0 0 14px #a855f788}
.hqpr{height:8px;border-radius:99px;background:#0007;overflow:hidden;margin-top:4px}.hqpr i{display:block;height:100%;background:linear-gradient(90deg,#22d3ee,#a855f7,#fbbf24);border-radius:99px}
.hqcg{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}
.hqci{background:#0005;border:1px solid #ffffff14;border-radius:14px;padding:10px 8px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:4px;min-height:112px;position:relative}
.hqci .ic{font-size:30px;width:52px;height:52px;border-radius:14px;background:#0007;display:flex;align-items:center;justify-content:center}
.hqci b{font-size:12px;line-height:1.2}.hqci small{font-size:10.5px;opacity:.78;line-height:1.25}
.hqci.ok{border-color:#4ade8077;box-shadow:inset 0 0 18px #4ade8018}
.hqci.unk{opacity:.62}.hqci.unk .ic{filter:grayscale(1) brightness(.4)}
.hqci.gold{border-color:#fbbf24;background:linear-gradient(160deg,#78350f99,#0006);box-shadow:0 0 16px #fbbf2455}
.hqci .bd{font-size:9px;font-weight:900;letter-spacing:1px;color:#fde68a}
.hqrw{background:linear-gradient(135deg,#1e1b4b,#312e81);border:1px solid #818cf855;border-radius:12px;padding:8px 10px;font-size:11.5px}.hqrw.ok{border-color:#4ade8088;background:linear-gradient(135deg,#052e16,#14532d)}
.hqst{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}.hqst div{background:#0005;border-radius:12px;padding:8px 10px}.hqst b{display:block;font-size:15px}.hqst small{font-size:10.5px;opacity:.75}
.hqcn{background:linear-gradient(135deg,#312e81aa,#6d28d9aa);border:1px solid #c4b5fd88;border-radius:14px;padding:10px 12px;margin:8px 0;display:flex;flex-direction:column;gap:5px;text-align:left}
.hqcn span{font-size:12px;font-weight:700}.hqcn span.g{color:#fde68a}.hqcn small{opacity:.75;font-size:10.5px}
.hqmu{background:linear-gradient(135deg,#be185d,#f59e0b,#22d3ee);border-radius:16px;padding:14px;text-align:center;box-shadow:0 0 24px #f472b677}.hqmu .ic{font-size:44px}.hqmu b{display:block;font-size:15px;margin:4px 0}.hqmu small{font-size:11.5px}
.hqcv{display:flex;flex-direction:column;gap:7px;text-align:left}.hqcv p{margin:0;font-size:13.5px;line-height:1.4}.hqcv .v{font-style:italic;color:#fde68a;border-left:3px solid #f59e0b;padding-left:9px}
`;document.head.appendChild(s)})();


/* ---------- rendimiento: mismas animaciones, menos trabajo para la GPU/CPU (PCs de pocos recursos) ---------- */
(function(){if(document.getElementById('hqperf-css'))return;const s=document.createElement('style');s.id='hqperf-css';s.textContent=`
html .hqsc{contain:layout paint style;isolation:isolate;transform:translateZ(0)}
html .hqsc svg.sk{shape-rendering:crispEdges}
html .hqsc .rain{inset:auto;left:0;top:-60px;width:calc(100% + 30px);height:calc(100% + 60px);background-position:0 0;animation:hqrainT .45s linear infinite;will-change:transform}
@keyframes hqrainT{from{transform:translate3d(0,0,0)}to{transform:translate3d(-30px,60px,0)}}
html .hqbub{backdrop-filter:none;-webkit-backdrop-filter:none;contain:layout style}
html .hqpcard .bg{will-change:transform;transform:translateZ(0)}
html .hqrc .e{will-change:filter,transform}
html .hqrc,html .hqpcard{contain:layout style}
html .hqdr,html .hqci{content-visibility:auto;contain-intrinsic-size:auto 56px}
html .cfw{contain:strict;transform:translateZ(0)}
`;document.head.appendChild(s)})();

/* ---------- tarjeta de presentación del inicio (ordenada) ---------- */
(function(){if(document.getElementById('hqhero-css'))return;const s=document.createElement('style');s.id='hqhero-css';s.textContent=`
html .hv{display:flex;flex-direction:column;gap:12px;padding:14px;border-radius:22px;position:relative;overflow:hidden;border:1px solid #c4b5fd44;box-shadow:0 18px 50px #1e1b4b99,inset 0 1px 0 #ffffff22}
html .hv::before{content:'';position:absolute;inset:0;background:radial-gradient(circle at 10% 0,#fde04726,transparent 42%),radial-gradient(circle at 100% 100%,#22d3ee1f,transparent 45%);pointer-events:none}
html .hv>*{position:relative}
.hv-top{display:flex;justify-content:space-between;align-items:center}
.hv-tag{font:900 11px system-ui;letter-spacing:2.5px;padding:6px 12px;border-radius:99px;background:#0006;box-shadow:inset 0 0 0 1px #ffffff26;color:#ddd6fe}
.hv-id{display:flex;gap:14px;align-items:center}
html .hv .hqcw{width:118px;flex:none}
.hv-info{min-width:0;flex:1;display:flex;flex-direction:column;gap:7px}
.hv-nm{font:900 21px/1.1 system-ui;overflow-wrap:anywhere}
html .hv .hqmed{gap:8px;align-items:center}
html .hv .hqmed span{font-size:58px}
html .hv .hqmed small{font:800 10px/1.3 system-ui;letter-spacing:1.5px;opacity:.85}
.hv-chips{display:flex;flex-wrap:wrap;gap:5px}
.hv-chips span{font:700 10.5px system-ui;padding:3px 8px;border-radius:99px;background:#0005;box-shadow:inset 0 0 0 1px #ffffff1f;white-space:nowrap}
.hv-prog{background:#0004;border-radius:14px;padding:10px 12px;display:flex;flex-direction:column;gap:6px;box-shadow:inset 0 0 0 1px #ffffff14}
.hv-pl{display:flex;justify-content:space-between;align-items:center;font:800 13px system-ui}
.hv-pl span{color:#fde047}
.hv-prog small{font-size:11px;opacity:.88}
html .hv-prog .hqbar{margin:0}
.hv-coins{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.hv-coins>div{background:#0005;border-radius:14px;padding:8px 10px;display:grid;grid-template-columns:auto 1fr;column-gap:8px;align-items:center;box-shadow:inset 0 0 0 1px #ffffff14}
.hv-coins>div>svg,.hv-coins>div>.hqcoin{font-size:24px;grid-row:span 2}
.hv-coins b{font:900 17px system-ui;color:#fde68a}
.hv-coins small{font-size:10px;opacity:.75;grid-column:2;line-height:1.2}
html .hv .hqbtn{margin:0;max-width:none}
html .hv .hv-main{padding:16px;font-size:17px;background:linear-gradient(135deg,#a78bfa,#7c3aed 55%,#5b21b6);box-shadow:0 8px 24px #7c3aed88,inset 0 1px 0 #ffffff55}
html .hv .hqbtn small{display:block;font:600 11px system-ui;opacity:.88;margin-top:2px}
.hv-two{display:grid;grid-template-columns:1fr 1fr;gap:10px}
html .hv .hv-two .hqbtn{padding:12px 8px;font-size:14px}
.hv-df,.hv-bag{background:#0005;border-radius:14px;box-shadow:inset 0 0 0 1px #ffffff1c;padding:9px 12px}
.hv-df summary,.hv-bag summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;gap:8px;align-items:center;font:800 13px system-ui}
.hv-df summary::-webkit-details-marker,.hv-bag summary::-webkit-details-marker{display:none}
.hv-df em,.hv-bag em{font:600 10.5px system-ui;opacity:.72;font-style:normal;text-align:right}
.hv-df small{display:block;margin-top:7px;font-size:11px;opacity:.88;line-height:1.45}
.hv-bag .hqit{margin-top:7px}
`;document.head.appendChild(s)})();

/* ---------- diario de la historia (con pestañas) ---------- */
window.hqDiario=()=>{if(!isA())return;SND.tap();const h=HS();h.dt=h.dt||'his';h.scr='diario';up()};
window.hqDT=t=>{HS().dt=t;SND.tap();up()};
window.hqCinta=()=>{if(colN(TABS[0])<BARS.length)return;SND.tap();HS().scr='cinta';up()};
const mHint=id=>{const m=ALL[id-1];return m?'Cap. '+(m.ch+1)+' · «'+m.t+'»':''};
const rivM=k=>ALL.find(m=>(m.steps||[]).some(s=>s.k==='f'&&s.r===RV[k]));
const dCard=(ok,ic,t,sub,cls,bd)=>`<div class="hqci ${ok?'ok':'unk'} ${cls||''}">${bd?`<span class="bd">${bd}</span>`:''}<span class="ic">${ok?ic:'❔'}</span><b>${t}</b><small>${sub}</small></div>`;
function vDiario(){const D=lo(),c=card(),h=HS(),st=D.st||{},tb=h.dt||'his',col=D.col||{},tot=colN(),pct=Math.round(tot/COLT*100);
 const rwH=k=>{const d=D.colr&&D.colr[k];return `<div class="hqrw ${d?'ok':''}">${d?'✅ Premio reclamado':'🎁 Premio al completar'}: +${CR[k][0]} ${COIN} · título «${esc(CR[k][1])}»</div>`};
 const tabs=`<div class="hqct"><button class="${tb==='his'?'on':''}" onclick="hqDT('his')">📖<span>Historia</span><small>${nDone()}/${ALL.length}</small></button>${TABS.map(t=>`<button class="${tb===t[0]?'on':''}" onclick="hqDT('${t[0]}')">${t[1]}<span>${t[2]}</span><small>${colN(t)}/${t[3].length}</small></button>`).join('')}</div>`;
 let body='';
 if(tb==='his'){
  const al=AL.map(a=>{const v=D.flags[a[0]],s=v===a[1]?'ok':v!==undefined?'no':'unk';return `<div class="hqdr ${s}"><span class="ic">${s==='unk'?'❔':a[3]}</span><div><b>${s==='unk'?'Aún no lo conoces':esc(a[2])}</b><small>${s==='ok'?'Aliado · '+esc(a[4]):s==='no'?'No conseguiste su apoyo':'Sigue la historia para descubrirlo'}</small></div></div>`}).join('');
  const ot=Object.keys(D.flags).filter(k=>!AL.some(a=>a[0]===k)).length,sqn=Object.keys(D.sqp||{}).length,sqt=CH.length*SQK.length;
  const E=[['coral','🎤','Reinas con toda tu gente','Llega al final con 4 o más aliados'],['solo','👑','Reinas en solitario','Llega al final con menos de 4 aliados']].map(e=>`<div class="hqdr ${D.ends&&D.ends[e[0]]?'ok':'unk'}"><span class="ic">${D.ends&&D.ends[e[0]]?e[1]:'❔'}</span><div><b>${D.ends&&D.ends[e[0]]?e[2]:'Final sin descubrir'}</b><small>${D.ends&&D.ends[e[0]]?'Final visto':e[3]}</small></div></div>`).join('');
  const ti=CH.map((x,i)=>`<div class="hqdr ${D.ch[i]?'ok':'unk'}"><span class="ic">${D.ch[i]?x.ic:'🔒'}</span><div><b>${D.ch[i]?esc(x.ti):'Título sin ganar'}</b><small>Capítulo ${i+1} · ${esc(x.n)}</small></div></div>`).join('');
  const tc=TABS.map(t=>{const d=D.colr&&D.colr[t[0]];return `<div class="hqdr ${d?'ok':'unk'}"><span class="ic">${d?t[1]:'🔒'}</span><div><b>${d?esc(CR[t[0]][1]):'Título de coleccionista'}</b><small>${d?'Colección de '+t[2].toLowerCase()+' completa':'Completa '+t[2].toLowerCase()+' ('+colN(t)+'/'+t[3].length+')'}</small></div></div>`}).join('')+`<div class="hqdr ${colAll()?'ok':'unk'}"><span class="ic">${colAll()?'🌟':'🔒'}</span><div><b>${colAll()?'Leyenda del Modo Historia':'Título final'}</b><small>${colAll()?'Todo coleccionado · +1 de media':'Completa las 5 colecciones: +1 de media y '+CALL+' monedas de la página'}</small></div></div>`;
  body=`<div class="hqdh">📊 Resumen</div><div class="hqst"><div><b>${nDone()}/${ALL.length}</b><small>Misiones</small></div><div><b>★ ${stars()}/90</b><small>Estrellas</small></div><div><b>${st.rw||0} / ${st.rl||0}</b><small>Rondas ganadas / perdidas</small></div><div><b>x${st.bc||0}</b><small>Mejor combo</small></div><div><b>${DX().ic} ${DX().n}</b><small>Dificultad</small></div><div><b>${sqn}/${sqt}</b><small>Secundarias</small></div><div><b>${Object.keys(D.flags).length}${ot?` (${ot} extra)`:''}</b><small>Decisiones guardadas</small></div><div><b>🧩 ${tot}/${COLT}</b><small>Coleccionables</small></div></div>
  <div class="hqdh">🤝 Aliados</div>${al}<div class="hqdh">🏅 Títulos de la historia</div>${ti}<div class="hqdh">🧩 Títulos de coleccionista</div>${tc}<div class="hqdh">🎬 Finales</div>${E}
  <div class="hqdh">🎒 Objetos</div><div class="hqqt"><small>${D.items.length?D.items.map(esc).join(' · '):'Todavía no tienes objetos.'}</small></div>`}
 else if(tb==='bar'){
  const ok=colN(TABS[0])>=BARS.length;
  body=`<div class="hqdh">🎙️ Barras del Maestro</div><div class="hqqt"><small>Versos sueltos de la cinta rota del Maestro Lírico, escondidos en los secretos de la historia (2 por capítulo). Busca los «🔎 Revisar».</small></div>${rwH('bar')}`+BARS.map((x,i)=>{const g=col[x[0]];return `<div class="hqdr ${g?'ok':'unk'}"><span class="ic">${g?'🎙️':'❔'}</span><div><b>Barra ${i+1} · ${g?esc(x[1]):'sin encontrar'}</b><small>${g?'«'+esc(x[2])+'»':'Pista: busca un secreto en '+esc(mHint(x[3]))}</small></div></div>`}).join('')+(ok?`<button class="hqbtn gold" onclick="hqCinta()">▶ Escuchar la cinta completa</button>`:`<div class="hqqt"><small>🔒 Junta las 12 barras para desbloquear la escena final del Maestro.</small></div>`)}
 else if(tb==='mur'){
  body=`<div class="hqdh">🎨 Murales de Ámbar</div><div class="hqqt"><small>Grafitis repartidos por la ciudad. Se consiguen con los favores del Barrio y subiendo el cariño de Ámbar (hablar y salir con ella).</small></div>${rwH('mur')}<div class="hqcg">`+MUR.map(x=>{const g=col[x[0]];return dCard(g,x[1],g?esc(x[2]):'Mural sin descubrir',g?esc(x[3]):(x[4]==='f'?'Pista: cumple '+favT(x[5])+' favor'+(favT(x[5])>1?'es':'')+' del Barrio':'Pista: sube el cariño de Ámbar a ❤️ '+x[5]))}).join('')+`</div>`+(colN(TABS[1])>=MUR.length?`<div class="hqmu"><span class="ic">🌆</span><b>Mural especial de Ámbar: «Ciudad a colores»</b><small>«Pinté esta pared pensando en ti, ${esc(c.n)}: la ciudad entera, por fin, con todos sus colores.»</small></div>`:`<div class="hqqt"><small>🔒 Completa la galería y Ámbar pintará algo especial.</small></div>`)}
 else if(tb==='fot'){
  body=`<div class="hqdh">📸 Fotos de Nora</div><div class="hqqt"><small>Momentos clave de tu historia. Se desbloquean solos al vivirlos: no hay que buscarlos.</small></div>${rwH('fot')}<div class="hqcg">`+PH.map(x=>{const g=col[x[0]];return dCard(g,'📸',g?esc(x[2]):'Momento sin vivir',g?esc(x[3]):'Pista: llega a «'+esc((ALL[x[1]-1]||{}).t||'')+'»')}).join('')+`</div>`}
 else if(tb==='rec'){
  body=`<div class="hqdh">🎁 Recuerdos de los NPC</div><div class="hqqt"><small>Objetos únicos que te dan al llegar a cierto nivel de cariño (2 por personaje). Habla, regala y sal con ellos.</small></div>${rwH('rec')}`+REC.map(r=>{const np=NPC[r[0]];return `<div class="hqdh">${np.e} ${esc(np.n)} · ❤️ ${af(r[0])}</div><div class="hqcg">`+r[1].map(x=>{const g=col[x[0]];return dCard(g,x[1],g?esc(x[2]):'Recuerdo sin conseguir',g?'Regalo de '+esc(np.n):'Pista: llega a ❤️ '+x[3]+' con '+esc(np.n))}).join('')+`</div>`}).join('')}
 else if(tb==='riv'){
  body=`<div class="hqdh">💎 Cartas de rivales</div><div class="hqqt"><small>Cada rival que derrotas deja su carta de coleccionista. Si lo derrotas en Difícil o Hardcore, sale la versión dorada.</small></div>${rwH('riv')}<div class="hqcg">`+RIVK.map(k=>{const v=RV[k],lv=col['r_'+k]||0,m=rivM(k);return dCard(lv,v.e,lv?esc(v.n):'Rival sin derrotar',lv?esc((RX[k]||{}).sig||'')+' · «'+esc(String(v.t).split('{n}').join(c.n))+'»':'Pista: derrótalo en '+esc(m?mHint(m.id):'la historia'),lv>1?'gold':'',lv>1?'★ DORADA ★':'')}).join('')+`</div>`}
 return `<div class="hqw"><div class="hqs hqlb" style="--c1:#1e1b4b;--c2:#020617">${sc('oscura')}<div class="hqbr"><button onclick="hqHome()">←</button><div class="hqbt2"><small>📔 Historia de ${esc(c.n)}</small><b>Diario</b></div>${sndBtn()}</div>
 <div class="hqlh"><div class="hqcw s">${pCard(c,1)}</div><div class="hqin"><b class="hqnm">${esc(c.n)}</b><small>${nDone()}/${ALL.length} misiones · ★ ${stars()}/90</small><small>🧩 Colección ${tot}/${COLT} · ${pct}%</small><div class="hqpr"><i style="width:${pct}%"></i></div></div></div>
 ${tabs}${body}</div></div>`}
/* escena final del Maestro (todas las barras) */
function vCinta(){const c=card();return `<div class="hqw"><div class="hqs hqlb" style="--c1:#451a03;--c2:#020617">${sc('estudio')}<div class="hqbr"><button onclick="hqDiario()">←</button><div class="hqbt2"><small>🎙️ Escena final</small><b>La cinta del Maestro</b></div>${sndBtn()}</div>
 <div class="hqqt hqcv"><span class="hqtag">Cinta recuperada</span><p>${esc(c?c.n:'')} junta el último trozo. Al unir los doce fragmentos, el casete vuelve a girar. Entre el ruido se oye una voz cansada, pero firme.</p>${BARS.map(x=>`<p class="v">«${esc(x[2])}»</p>`).join('')}<p>«Si estás oyendo esto, la cinta llegó a manos de alguien que la buscó verso por verso. La grabé antes de que me callaran, en un estudio que ya nadie recuerda.»</p><p>«No te dejo una receta. Te dejo una verdad: la voz no se compra, y quien la vende se queda sin nada que decir.»</p><p>«Cuando subas al escenario, no subas solo. Y cuando caigas, que alguien te oiga levantarte. Eso es todo el rap. Lo demás es ruido.»</p><p><b>— El Maestro Lírico</b></p></div><button class="hqbtn" onclick="hqDiario()">← Volver al Diario</button></div></div>`}
/* ---------- escenas animadas por lugar ---------- */
const sp=(n,col)=>Array.from({length:n},(_,i)=>`<i class="sp" style="left:${(i*37+11)%96}%;color:${col};animation-delay:-${(i*1.3)%6}s;animation-duration:${5+(i%4)}s"></i>`).join('');
const skyline=(fill,win,seed)=>{let s=seed||7;const r=()=>(s=(s*9301+49297)%233280)/233280;let x=0,o='';while(x<400){const w=18+r()*26,h=30+r()*70;o+=`<rect x="${x.toFixed(1)}" y="${(120-h).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}"/>`;for(let k=0;k<6;k++)if(r()>.4)o+=`<rect class="w" style="animation-delay:${(r()*4).toFixed(1)}s" x="${(x+3+r()*(w-8)).toFixed(1)}" y="${(120-h+4+r()*(h-12)).toFixed(1)}" width="3" height="3" fill="${win}"/>`;x+=w+2}return `<svg class="sk" viewBox="0 0 400 120" preserveAspectRatio="none">${o}</svg>`};
const sc=k=>{let b='';
 if(k==='calle')b=skyline('#0b1220','#fde047',7)+'<i class="car"></i><i class="car c2"></i>'+sp(8,'#cbd5e1');
 else if(k==='estudio')b='<i class="rec"></i><div class="eq">'+Array.from({length:14},(_,i)=>`<i style="--d:-${(i*.37%1.2).toFixed(2)}s;--h:${30+(i*47)%60}%"></i>`).join('')+'</div>'+sp(6,'#c4b5fd');
 else if(k==='club')b=[['#f472b6',-55,-8],['#22d3ee',50,6],['#a78bfa',-30,28],['#fde047',32,-20]].map(x=>`<i class="beam" style="background:linear-gradient(${x[0]}88,transparent 75%);--a1:${x[1]}deg;--a2:${x[2]}deg"></i>`).join('')+sp(12,'#f9a8d4');
 else if(k==='oscura')b=skyline('#050509','#475569',3)+'<i class="lamp"></i><i class="rain"></i>';
 else if(k==='arena')b='<i class="fl a"></i><i class="fl b"></i><i class="crowd"></i>'+sp(10,'#fdba74');
 else if(k==='central')b=[[-30,25],[30,-25],[-10,12]].map(x=>`<i class="spot" style="--a1:${x[0]}deg;--a2:${x[1]}deg"></i>`).join('')+'<i class="crowd"></i>'+sp(14,'#fde047');
 return `<div class="hqsc hqsc-${k}" aria-hidden="true">${b}</div>`};

/* ---------- componentes visuales ---------- */
const money=n=>`<span class="hqgold sm">${COIN} ${mny(n)}</span>`;
const sndBtn=()=>`<button class="hqsn" onclick="hqSnd()" aria-label="Sonido">${SND.isOn()?'🔊':'🔇'}</button>`;
const pCard=(c,sm)=>{const u=esc((c&&c.img)||''),D=lo(),n=Object.keys(D.ch||{}).length,ic=CH.map((x,i)=>D.ch&&D.ch[i]?x.ic:'').join('');return `<div class="hqpcard fr${n}${sm?' sm':''}"><div class="bg" style="background-image:url('${u}')"></div><div class="im" style="background-image:url('${u}')"></div><div class="tp"><span class="m">${pow()}</span><span class="rr">LEYENDA</span></div><div class="nm">${esc(c?c.n:'')}</div>${ic&&!sm?`<div class="ti">${ic}</div>`:''}</div>`};
const rvCard=(r,sm)=>`<div class="hqrc fx-${r.fx||'bob'}${sm?' sm':''}${r.boss?' boss':''}" style="--a:${(r.sk||[r.c])[0]};--b:${(r.sk||[r.c,'#0f172a'])[1]}"><div class="tp"><span class="m">${rp(r)}</span><span class="rr">${r.boss?'👑 JEFE':'RIVAL'}</span></div><div class="em"><span class="e">${r.e}</span><i class="orb">${r.x||''}</i></div><div class="nm"><b>${esc(r.n)}</b><small>${esc(r.a)}</small></div></div>`;
const rvSt=r=>NA.map(a=>[a,Math.max(20,Math.min(99,rp(r)+(a===r.s?14:a===r.w?-14:hs(r.n+a)%9-4)))]);
const av=w=>{if(w==='yo'){const c=card();return `<div class="hqav" style="background-image:url('${esc(c&&c.img||'')}');--g:#38bdf8"></div>`}const p=SP[w]||SP.narr;return `<div class="hqav" style="background:${p[2]}33;border-color:${p[2]};--g:${p[2]}">${p[0]}</div>`};
const who=w=>w==='yo'?cname():(SP[w]||SP.narr)[1];
const dots=m=>`<div class="hqdt">${m.steps.map((_,i)=>`<i class="${i<HS().si?'d':i===HS().si?'c':''}"></i>`).join('')}</div>`;
const confetti=()=>Array.from({length:34},(_,i)=>`<i class="cf" style="left:${(i*29+7)%100}%;background:${['#fde047','#f472b6','#22d3ee','#a78bfa','#4ade80'][i%5]};animation-delay:-${(i*.37)%4}s;animation-duration:${3+(i%4)*.6}s"></i>`).join('');

/* ---------- pantallas ---------- */
function vPick(){const l=legs();
 return `<div class="hqw"><button class="hqlk" style="margin:0 0 6px;text-align:left" onclick="hqSlots()">← Partidas</button><div class="hqh"><h2>📖 Modo Historia</h2><p>Elige a tu protagonista. <b>Tiene que ser una carta legendaria</b>: su nombre aparecerá en toda la historia. En la historia empieza con media ${BASEM} y la subes jugando.</p><small class="hqpv">📱 Tu avance se guarda en este dispositivo</small></div>`
 +(l.length?`<div class="hqg">${l.map(c=>`<div class="hqpc" onclick="hqPickCard('${c.id}')">${albCard(c,1,{})}<div class="hqpn">Elegir</div></div>`).join('')}</div>`:`<div class="hqh"><b>Aún no tienes ninguna carta legendaria.</b><p>Consigue una en los sobres o la tienda para desbloquear el modo historia.</p><small class="hqpv">Cartas detectadas: ${(()=>{try{return (AX().own()||[]).length}catch(e){return 'error: '+esc(e.message)}})()}</small></div>`)+'</div>'}
function vPro(){const h=HS();return `<div class="hqw"><div class="hqs hqpr" style="--c1:#1e1b4b;--c2:#020617">${sc('calle')}<div class="hqpt">PRÓLOGO · ${h.pi+1}/${PRO.length}</div><p class="hqpro">${T(PRO[h.pi])}</p><button class="hqbtn" onclick="hqPro()">${h.pi+1<PRO.length?'Continuar ▶':'Comenzar la historia ▶'}</button></div></div>`}
function vHome(){const rxh=HS().rxHome;HS().rxHome=null;const D=lo(),c=card(),nx=nextId(),tot=ALL.length,al=allies(),ts=stars(),nm=MS[D.sm],al2=al.filter(a=>a[0]!=='chispa').length*2;
  const dfx=DX(),nTit=Object.keys(D.ch).length,bagN=D.items.length+al.length+nTit;
  let h=`<div class="hqw hqhome"><div class="hqL"><div class="hqh hqhero hv">
<div class="hv-top"><span class="hv-tag">📖 MODO HISTORIA</span>${sndBtn()}</div>
<div class="hv-id"><div class="hqcw">${pCard(c)}</div><div class="hv-info"><b class="hv-nm">${esc(c.n)}</b><div class="hqmed"><span>${pow()}</span><small>MEDIA EN<br>HISTORIA</small></div><div class="hv-chips"><span>Base ${BASEM}</span><span>Historia +${fmt1(D.pow)}</span><span>Libre +${fmt1(D.fr)}</span><span>Aliados +${al2}</span>${D.gf?'<span>Pareja +2</span>':''}${colAll()?'<span>Leyenda +1</span>':''}</div></div></div>
<div class="hv-prog"><div class="hv-pl"><b>${nDone()}/${tot} misiones</b><span>★ ${ts}/90</span></div><div class="hqbar"><i style="width:${Math.round(nDone()/tot*100)}%"></i></div><small>${nm?`🎁 Próximo premio a las ${nm[0]} ★ · +${nm[1]} ${COIN}`:'🏆 ¡Ya reclamaste todos los premios!'}</small></div>
<div class="hv-coins"><div>${COIN}<b>${mny(D.pend)}</b><small>Monedas de historia</small></div><div>${PGC}<b>${mny(D.pgp)}</b><small>De la página por reclamar</small></div></div>`
  +(D.pgp>=1?`<button class="hqbtn gold" onclick="hqClaim()">💰 Reclamar ${mny(D.pgp)} monedas ${PGC} a la página</button>`:'')
  +(D.run&&M_(D.run.mi)?`<button class="hqbtn alt" onclick="hqResume()">⏸ Continuar misión en curso<small>${esc(M_(D.run.mi).t)} · paso ${D.run.si+1}/${M_(D.run.mi).steps.length}</small></button>`:'')
  +(nx?`<button class="hqbtn hv-main" onclick="hqOpen(${nx})">▶ Seguir historia<small>Misión ${nx} · ${esc(M_(nx).t)}</small></button>`:'<div class="hqmu">🏆 ¡Terminaste la historia! Puedes repetir misiones para mejorar tus estrellas.</div>')
  +`<div class="hv-two"><button class="hqbtn alt" onclick="hqLibre()">🏋️ Modo libre<small>Entrena y sube media</small></button><button class="hqbtn alt2" onclick="hqDiario()">📔 Diario<small>🧩 ${colN()}/${COLT} coleccionables</small></button></div>`
  +`<details class="hv-df"><summary><span>${dfx.ic} Dificultad: <b>${dfx.n}</b></span><em>🔒 fija · ver detalle</em></summary><small>Se mantiene hasta que reinicies la historia. Cada misión paga ${mny(dfx.gold)} ${COIN} + ${PGC} ${mny(pgm(D.diff))} (una vez por dificultad)${dfx.hc?' · una derrota borra todo':''}.</small></details>`
  +rxH(rxh)
  +(bagN?`<details class="hv-bag"><summary><span>🎒 Tus cosas</span><em>${D.items.length} objetos · ${al.length} contactos · ${nTit} títulos</em></summary>`
  +(D.items.length?`<div class="hqit">🎒 ${D.items.map(esc).join(' · ')}</div>`:'')
  +(al.length?`<div class="hqit">🤝 Contactos: ${al.map(a=>`${a[3]} ${esc(a[2])} (${esc(a[4])})`).join(' · ')}</div>`:'')
  +(nTit?`<div class="hqit">🏅 Títulos: ${CH.filter((_,i)=>D.ch[i]).map(x=>esc(x.ti)).join(' · ')}</div>`:'')
  +`</details>`:'')
  +`<small class="hqpv">📱 Tu avance se guarda en este dispositivo</small></div></div><div class="hqR">`;
 CH.forEach((ch,ci)=>{const okc=ch.ms.every(m=>done(m.id)),lk=!open_(ch.ms[0].id);h+=`<div class="hqch${lk?' lk':''}" style="--c1:${ch.c[0]};--c2:${ch.c[1]}"><div class="hqcn">${sc(ch.amb)}<span class="hqci">${ch.ic}</span><div class="hqct"><b>Capítulo ${ci+1} · ${esc(ch.n)}</b>${okc?' ✅':''}<small>${esc(ch.lugar)} · ${esc(ch.b)}</small></div></div>${sqH(ci)}<div class="hqml">`
  +ch.ms.map(m=>{const d=done(m.id),op=open_(m.id),cur=op&&!d;return `<button class="hqm${d?' ok':''}${cur?' cur':''}${m.boss?' boss':''}" ${op?`onclick="hqOpen(${m.id})"`:'disabled'}><span class="hqn">${m.boss?'👑':m.id}</span><span class="hqt"><b>${esc(m.t)}</b><small>${d?star(d):op?'Disponible':'🔒 Bloqueada'}</small></span><span class="hqr">${d?'✔':op?'▶':'🔒'}</span></button>`}).join('')+'</div></div>'});
 h+=`<button class="hqlk" onclick="hqSlots()">☰ Cambiar de partida</button><button class="hqlk" onclick="hqChange()">↺ Cambiar de protagonista / reiniciar esta partida</button></div></div>`;return h}
function vLibre(){const D=lo(),c=card(),t=today(),n=(D.day&&D.day.d===t)?D.day.n:0;
 return `<div class="hqw"><div class="hqs hqlb" style="--c1:${FCH.c[0]};--c2:${FCH.c[1]}">${sc('estudio')}<div class="hqbr"><button onclick="hqHome()">←</button><div class="hqbt2"><small>${FCH.ic} ${esc(FCH.lugar)}</small><b>Modo libre</b></div>${money(D.pend)}${sndBtn()}</div>
 <div class="hqlh"><div class="hqcw s">${pCard(c,1)}</div><div class="hqin"><b class="hqnm">${esc(c.n)}</b><div class="hqmed"><span>${pow()}</span><small>MEDIA EN HISTORIA</small></div><small>Subida por entrenamiento: <b>+${fmt1(D.fr)}</b> / +${FRCAP}</small><div class="hqbar"><i style="width:${Math.round(D.fr/FRCAP*100)}%"></i></div><small>Premios de hoy: ${n}/${DAYCAP}</small></div></div>
 <div class="hqqt"><small>Entrena para llegar más fuerte a las peleas. Aquí no hay castigo: si fallas, solo repites. Cada entrenamiento completo da media y monedas (hasta el límite diario). Los 🎲 Retos extra no dan premios: son solo diversión y récord personal.</small></div>
 <button class="hqbtn alt2" onclick="hqBarrio()">🏘️ El Barrio · NPCs, pareja y 15 favores (${favN()}/15)</button>
 ${FGR.map(g=>`<div class="hqdh" style="margin:14px 0 6px">${g[1]}</div>`+'<div class="hqag">'+FREE.filter(a=>a.g===g[0]).map(a=>`<button class="hqact" onclick="hqFree('${a.k}')"><span class="ic">${a.ic}</span><span class="tx"><b>${a.n}</b><small>${a.d}</small></span><span class="pr">${a.nx?'🏆 '+(recOf(a.k)?recOf(a.k)+(NXU[a.k]||''):'sin récord'):'+'+a.pw+'–'+fmt1(a.pw*2)+' media<br>'+COIN+' '+(a.gp||100)+'–'+(a.gp||100)*2}</span></button>`).join('')+'</div>').join('')}
 </div></div>`}
function vIntro(){const h=HS(),m=M_(h.mi),ch=chOf(m);if(m.sec)return vIntroS(m,ch);return `<div class="hqw"><div class="hqs hqin2" style="--c1:${ch.c[0]};--c2:${ch.c[1]}">${sc(ch.amb)}<div class="hqpt">${ch.ic} CAPÍTULO ${m.ch+1} · ${esc(ch.n).toUpperCase()}</div><div class="hqbig">${m.boss?'👑 JEFE':'MISIÓN '+m.id}</div><h1 class="hqttl">${esc(m.t)}</h1><div class="hqsub">${m.boss?'Misión final del capítulo':'Misión '+(m.i+1)+' de 5'} · Recompensa: ${mny(done(m.id)?Math.round(DX().gold*.2):DX().gold)} ${COIN} + ${PGC} ${paidHas(lo().diff,m.id)?'ya cobradas':mny(pgm(lo().diff))} · ${DX().ic} ${DX().n}</div><div class="hqsub">${esc(ch.b)}</div>${badges()}<details class="hqdet"><summary>🛒 Prepararme con power-ups</summary>${shopH('intro')}</details><button class="hqbtn" onclick="hqStart()">Comenzar ▶</button><button class="hqlk" onclick="hqMap()">← Volver</button></div></div>`}
function vQ(s,h){const free=lo().flags.chispa==='amigo'&&!h.hu,can=s.o.some(o=>!o.ok)&&s.o.length>2&&(free||lo().pend>=HINT)&&h.hid.length<s.o.length-2,el=h.t0?(Date.now()-h.t0)/1000:0;
 return (s.tm?`<div class="hqtm"><i style="animation-duration:${tmx(s)}s;animation-delay:-${el.toFixed(1)}s"></i></div>`:'')+`<div class="hqqt"><span class="hqtag">${esc(s.tipo||'Situación')}</span><p>${T(s.t)}</p></div>`
 +'<div class="hqopts">'+h.opts.filter(i=>!h.hid.includes(i)).map((i,k)=>`<button class="hqo" onclick="hqAns(${i})"><kbd class="hqk">${k+1}</kbd>${T(s.o[i].t)}</button>`).join('')+'</div>'
 +(s.o.some(o=>!o.ok)&&s.o.length>2?`<button class="hqhn" ${can?'':'disabled'} onclick="hqHint()">${free?'💡 Pista gratis (Chispa)':'💡 Pista (−'+HINT+' '+COIN+')'}</button>`:'')}
function vPlay(){const h=HS(),m=M_(h.mi),ch=chOf(m),s=stp();if(!s){h.scr=m.sec?'barrio':m.free?'libre':'home';return m.sec?vBarrio():m.free?vLibre():vHome()}let b='';
 const nt=h.note;h.note='';
 const top=`<div class="hqbr"><button onclick="hqExit()">✕</button><div class="hqbt2"><small>${ch.ic} ${esc(ch.lugar)} · ${m.free?'Entrenamiento':m.sec?'Favor':'Misión '+m.id}</small><b>${esc(m.t)}</b></div>${money(lo().pend)}${sndBtn()}</div>${dots(m)}${badges()}${nt?`<div class="hqnote">${esc(nt)}</div>`:''}`;
 if(s.k==='say'){const col=(SP[s.w]||SP.narr)[2],pos=s.w==='yo'?'r':'l';b=`<div class="hqsay"><div class="hqwho ${pos}" style="color:${col}">${av(s.w)}<b>${esc(who(s.w))}</b></div><div class="hqbub${s.w==='narr'?' nar':''}" style="--bc:${col}" data-tw="${esc(plain(s.t))}" data-vx="${vx(s.w)}">${T(s.t)}</div></div><button class="hqbtn" onclick="hqNext()">Continuar ▶</button>`}
 else if(s.k==='q')b=vQ(s,h);
 else if(s.k==='b')b=`<div class="hqqt"><span class="hqtag">Minijuego</span><p>${T(s.t)}</p><small>Necesitas ${bneed(s)} de ${s.rd} aciertos.</small></div><button class="hqbtn" onclick="hqBeat()">🎧 Empezar</button>`;
 else if(s.k==='find')b=`<div class="hqqt"><span class="hqtag">Secreto</span><p>${T(s.t)}</p></div><button class="hqbtn gold" onclick="hqFind(1)">🔎 Revisar</button><button class="hqlk" onclick="hqFind(0)">Seguir de largo</button>`;
 else if(s.k==='give')b=`<div class="hqqt"><span class="hqtag">Objeto nuevo</span><p>🎒 <b>${esc(s.item)}</b></p><small>${T(s.t)}</small></div><button class="hqbtn" onclick="hqGive()">Continuar ▶</button>`;
 else if(s.k==='lose')b=`<div class="hqqt"><span class="hqtag lose">Pérdida</span><p>💔 <b>${esc(s.item)}</b></p><small>${T(s.t)}</small></div><button class="hqbtn" onclick="hqNext()">Continuar ▶</button>`;
 else if(s.k==='f')b=vFight();
 return `<div class="hqw"><div class="hqs" style="--c1:${ch.c[0]};--c2:${ch.c[1]}">${sc(ch.amb)}${top}${b}</div></div>`}
function vFight(){const h=HS(),f=h.fight,r=ef(f),c=card();
 if(f.ph==='intro')return `<div class="hqrvi" style="--rc:${r.c}"><div class="hqrvt">${r.boss?'👑 JEFE':'RIVAL'}</div>${rvCard(r)}<div class="hqsig">Golpe especial: <b>${esc(r.sig||'—')}</b></div><p class="hqrvq">«${T(r.t)}»</p><div class="hqrvs"><span>Media ${rp(r)}</span><span>Primero a ${f.need}</span><span>Tu media ${pow()}</span></div>${f.hint?`<div class="hqst">${rvSt(r).map(([a,v])=>`<div class="${a===r.s?'s':a===r.w?'w':''}"><span>${a}</span><i><b style="width:${v}%"></b></i><em>${v}</em></div>`).join('')}</div>`:'<div class="hqhin">🔒 Estadísticas ocultas · compra el 🔍 Ojo de rival para verlas</div>'}</div>${badges()}<details class="hqdet"><summary>🛒 Power-ups</summary>${shopH('fight')}</details><button class="hqbtn" onclick="hqGo()">⚔️ ¡A pelear!</button>`;
 const pc=(f.need-f.l)/f.need*100,rc=(f.need-f.w)/f.need*100,res=f.ph==='res';
 let b=`<div class="hqarena"><div class="hqf1${res&&!f.win&&!f.sh?' hit':''}">${pCard(c,1)}<div class="hqhp"><i style="width:${pc}%"></i></div></div><div class="hqvs">VS</div><div class="hqf2${res&&f.win?' hit':''}">${rvCard(r,1)}<div class="hqhp r"><i style="width:${rc}%"></i></div></div></div><div class="hqrd">Ronda ${f.rd} · primero a ${f.need}${r.boss?' · 👑 JEFE':''}</div>${f.x?`<div class="hqph2">🔥 FASE 2 · ${esc(r.n)} cambió de estilo: ahora es fuerte en <b>${esc(r.s)}</b> y su punto débil es <b>${esc(r.w)}</b></div>`:''}`;
 if(f.hint&&!res)b+=`<div class="hqhin">✅ Débil: <b>${esc(r.w)}</b> &nbsp; ⚠️ Fuerte: <b>${esc(r.s)}</b></div>`;
 if(f.ph==='pick')b+=`<div class="hqqt"><p>Elige tu barra:</p></div>${f.opts.some(a=>blk(a))?'<div class="hqhin">🔒 El rival ya conoce algunas de tus barras: te cuesta más usarlas.</div>':''}`+(f.cb>0?`<div class="hqcb">🔥 COMBO x${f.cb} · +${Math.min(2,f.cb)*8}% a tu próxima barra${f.cb<2?' · usa una barra distinta para subirlo':''}</div>`:'')+'<div class="hqopts">'+f.opts.map((a,i)=>`<button class="hqo" onclick="hqPick(${i})"><kbd class="hqk">${i+1}</kbd>${esc(a)}${blk(a)?' <em class="hqbl">🔒 conocida</em>':''}${f.hint?` <em class="hqpc2">${odds(r,a)}%${a===r.w?' ✅':a===r.s?' ⚠️':''}</em>`:''}</button>`).join('')+'</div>'+badges()+`<details class="hqdet"><summary>🛒 Power-ups</summary>${shopH('fight')}</details>`;
 else b+=`<div class="hqres ${f.win||f.sh?'w':'l'}"><b>${f.sh?'¡ESCUDO ACTIVADO!':f.win?'¡RONDA TUYA!':'RONDA PERDIDA'}</b><span>Usaste ${esc(f.a)} · ${f.p}% de ganar</span><p>${esc(f.line)}</p>${f.q?`<small class="hqrq">${r.e} ${esc(r.n)}: «${esc(f.q)}»</small>`:''}</div>${f.cb>=2&&f.win?`<div class="hqcb${f.w>=f.need?' fin':''}">${f.w>=f.need?'💥 ¡GOLPE FINAL! ':'🔥 '}COMBO x${f.cb}</div>`:''}<button class="hqbtn" onclick="hqRound()">${f.w>=f.need?'¡Ganaste la pelea! Continuar ▶':f.l>=f.need?'Ver resultado ▶':'Siguiente ronda ▶'}</button>`;
 return b}
function ending(){const al=allies(),g=al.length>=4,n=cname();
 return `<div class="hqqt hqend"><span class="hqtag">${g?'FINAL: REINAS CON TODA TU GENTE':'FINAL: REINAS EN SOLITARIO'}</span><p>${g?`Cuando ${esc(n)} levanta el micrófono, la escena se llena: ${al.map(a=>a[3]+' '+esc(a[2])).join(', ')} suben a su lado al escenario. La Arena Central canta en coro, y el Cypher Eterno vuelve a ser de todos. Esa noche entiendes por qué tu carta era legendaria: nunca fue por tu voz, sino por todas las voces que supo juntar.`:`${esc(n)} sube al trono en solitario. Don Vacío cae, el Maestro Lírico sale del sótano y la ciudad canta su nombre. Pero cuando las luces se apagan, el escenario está vacío. Ganaste, pero por el camino dejaste a demasiada gente atrás. ¿Y si la próxima vez no vas a solas?`}</p><small>Aliados logrados: ${al.length}/6. Con 4 o más, el final es compartido. Repite misiones para cambiar tus decisiones (reiniciar borra todo).</small></div>`}
function vWin(){const h=HS(),m=M_(h.mi),D=lo(),nx=m.id+1,okn=!m.free&&ALL[nx-1]&&open_(nx),ch=chOf(m);if(m.sec)return vWinS(h,m,D);
 if(m.free)return `<div class="hqw"><div class="hqs hqwn win" style="--c1:#0f766e;--c2:#042f2e">${sc('estudio')}<div class="cfw">${confetti()}</div><div class="hqpt">ENTRENAMIENTO COMPLETO</div><h1 class="hqttl">${esc(m.t)}</h1>${h.perfect?'<div class="hqsub gold">⭐ ¡Perfecto! Premio doble</div>':''}${h.capped?`<div class="hqqt"><small>Ya llegaste al límite de premios (hoy o de media por entrenamiento). Puedes seguir entrenando por diversión.</small></div>`:`<div class="hqgl">+${mny(h.gold)} ${COIN}</div><div class="hqsub gold">${PGC} +${mny(h.pgf)} monedas de la página · +${h.fgain} de media</div>`}<div class="hqsub">Media actual: <b>${pow()}</b></div><button class="hqbtn" onclick="hqFree('${m.k}')">↻ Otra vez</button><button class="hqlk" onclick="hqMap()">← Modo libre</button></div></div>`;
 return `<div class="hqw"><div class="hqs hqwn win" style="--c1:#16a34a;--c2:#052e16">${sc(ch.amb)}<div class="cfw">${confetti()}</div><div class="hqpt">MISIÓN SUPERADA</div><h1 class="hqttl">${esc(m.t)}</h1>${colWin(h)}<div class="hqstr">${[1,2,3].map(i=>`<span class="${i<=h.stars?'on':''}" style="animation-delay:${.3+i*.3}s">★</span>`).join('')}</div><div class="hqgl">+${mny(h.reward)} ${COIN}</div><div class="hqsub">monedas del modo historia (para power-ups)${h.first?'':' (misión repetida)'}</div><div class="hqsub gold">${h.pg>0?PGC+' +'+mny(h.pg)+' monedas de la página (por reclamar)':PGC+' Esta misión ya pagó en esta dificultad'}</div><div class="hqsub">${h.chEnd?' · +100 '+COIN+' cofre del capítulo':''}${h.first?` · Media +${h.mg}`:''}</div>${(h.sqs||[]).map(n=>`<div class="hqsub gold">🎯 Secundaria «${n}» completa +${SQR} ${COIN}</div>`).join('')}${rxH(h.rx)}${(h.ms||[]).map(x=>`<div class="hqsub gold">⭐ ¡Premio por ${x[0]} estrellas! +${x[1]} ${COIN}</div>`).join('')}${h.chEnd?`<div class="hqqt"><span class="hqtag">Capítulo ${m.ch+1} completo · ${ch.ic}</span><p><b>${esc(ch.n)}</b> terminó. Título ganado: <b>${esc(ch.ti)}</b>.</p><small>${esc(ch.sum())}</small></div>`:''}${m.id===ALL.length?ending():''}${D.pgp>=1?`<button class="hqbtn gold" onclick="hqClaim()">💰 Reclamar ${mny(D.pgp)} monedas ${PGC} a la página</button>`:''}${okn?`<button class="hqbtn" onclick="hqOpen(${nx})">Siguiente misión ▶</button>`:''}<button class="hqlk" onclick="hqMap()">← Mapa de misiones</button></div></div>`}
function vFail(){const h=HS(),m=M_(h.mi),ch=chOf(m);return `<div class="hqw"><div class="hqs hqwn hqfl" style="--c1:#b91c1c;--c2:#2a0a0a">${sc(ch.amb)}<div class="hqpt">${m.free?'ENTRENAMIENTO FALLIDO':m.sec?'FAVOR FALLIDO':'MISIÓN FALLIDA'}</div><h1 class="hqttl">${esc(m.t)}</h1><div class="hqqt"><p>${T(h.why||'')}</p></div>${rxH(h.rx)}${badges()}${shopH('fail')}<button class="hqbtn" onclick="hqRetry()">↻ Repetir ${m.free?'entrenamiento':m.sec?'favor':'misión'}</button><button class="hqlk" onclick="hqMap()">← ${m.free?'Modo libre':m.sec?'El Barrio':'Mapa de misiones'}</button></div></div>`}
function view(){if(!isA())return `<div class="hqw"><div class="hqh"><b>Modo Historia</b><p>Todavía no está disponible.</p></div></div>`;const h=HS();if(!SL)return vSlots();lo();
 if(!lo().card||!card())return vPick();
 if(!lo().pro&&h.scr!=='pro')h.scr='pro';
 if(h.scr==='pro'){h.pi=h.pi||0;return vPro()}
 if(h.scr==='dead')return vDead();
 if(!lo().dl){if(nDone()>0){lo().dl=1;sv()}else return vDiff()}
 if(h.scr==='barrio')return vBarrio();if(h.scr==='libre')return vLibre();
 if(h.scr==='nx')return vNx();
 if(h.scr==='diario')return vDiario();if(h.scr==='cinta')return vCinta();
 if(h.scr==='intro')return vIntro();if(h.scr==='play')return vPlay();if(h.scr==='win')return vWin();if(h.scr==='fail')return vFail();
 return vHome()}
VIEW.historia=function(){try{const pp=takeCq();const r=view()+pp;setTimeout(post,20);return r}catch(e){console.error(e);return `<div class="card" style="padding:14px;margin:10px 0;word-break:break-word"><b>⚠️ Error en Modo Historia</b><p>Toma una captura y mándala.</p><small>${esc(String(e&&(e.message+' | '+(e.stack||''))).slice(0,500))}</small></div>`}};

/* ---------- barra de abajo (solo admin) y navegación ---------- */
{const _n=navH;navH=function(){let h=_n();if(!isA())return h;const on=S.v==='historia';if(on)h=h.replace(/ class="on"/g,' class=""').replace(/ aria-current="page"/g,'');
 const b=`<button class="${on?'on':''}" onclick="go('historia')" aria-label="Historia"${on?' aria-current="page"':''}><span class="ni" style="font-size:18px;line-height:20px">📖</span><span class="nl">Historia</span></button>`;
 return /onclick="go\('arena'\)"[^>]*>[\s\S]*?<\/button>/.test(h)?h.replace(/(<button[^>]*onclick="go\('arena'\)"[^>]*>[\s\S]*?<\/button>)/,'$1'+b):h+b}}
{const _g=go;go=function(v){if(v==='historia'){if(!isA())return;S.hs={scr:'slots'};SL=0;H=null;hqForce(1)}else{clr();SND.amb('');hqForce(0)}return _g.apply(this,arguments)}}

/* ---------- RETOS EXTRA del modo libre · sin premios, solo diversión y récord personal ---------- */
const NXU={orden:' pts',silabas:'/8',memoria:' beats',oculta:'/15',detective:'/5',quien:'/8',tema:' barras'};
const NXVERSOS=['Con el micrófono en la mano hago temblar el barrio','Mi flow cruza la ciudad como un rayo de noche','Sin miedo al escenario porque el ritmo me guía','Escribo cada barra con fuego en el corazón','La calle fue mi escuela y el beat mi maestro','Cuando suena la base nadie puede pararme','Rimo desde el alma y el público lo siente','Tiro la última barra y se cae el telón','No hay rival que me frene si el flow es de verdad','Mi voz es una chispa que prende el cypher entero'];
const NXSIL=[['casa',2],['ritmo',2],['fuego',2],['barrio',2],['canción',2],['ciudad',2],['poeta',3],['cantante',3],['rapero',3],['batalla',3],['palabra',3],['leyenda',3],['corazón',3],['tempestad',3],['campeón',3],['micrófono',4],['escenario',4],['estribillo',4],['improvisar',4],['melodía',4],['universo',4],['revolución',4],['relámpago',4],['murciélago',4],['imaginación',5],['competencia',5]];
const NXOCU=[
 ['cypher',['Es un círculo de raperos.','Cada uno improvisa por turnos.','Suele armarse en la calle, rodeado de gente.']],
 ['sample',['Es un trocito de otra canción.','Se recorta y se reutiliza en una base nueva.','En inglés significa «muestra».']],
 ['freestyle',['No hay papel ni letra escrita.','Rimas lo que se te ocurre en el momento.','Es el arte de improvisar sobre un beat.']],
 ['punchline',['Va al final de la barra.','Es la frase que remata y sorprende.','Si el público grita «¡ohhh!», fue una buena.']],
 ['estribillo',['Es la parte que se repite.','El público la canta contigo.','Va entre un verso y otro.']],
 ['beat',['Marca el pulso de la canción.','Es la base instrumental sobre la que rapeas.','Se mide en BPM.']],
 ['flow',['No es lo que dices, sino cómo lo dices.','Es cómo encajas las palabras en el ritmo.','En inglés significa «fluir».']],
 ['ad-lib',['Es una frase corta entre las barras.','«¡Yeah!» o «¡Skrrt!» son ejemplos.','Apoya a la voz principal.']],
 ['métrica',['Cuenta las sílabas de cada verso.','Si te pasas o te quedas corto, el verso suena torcido.','Es la medida de las barras.']],
 ['barra',['Un verso del rap se llama así.','Dieciséis de ellas forman una estrofa clásica.','Las escribes en tu libreta antes de rapearlas.']],
 ['rima',['Ocurre cuando dos finales suenan parecido.','«Canción» y «razón» tienen una.','Sin ella, la barra no cierra.']],
 ['micrófono',['Lo agarras con la mano para que te escuchen.','Sin él, el público no oye tu voz.','Mic, para abreviar.']]];
const NXDET=[
 {t:'El micrófono dorado desapareció del estudio entre las 9 y las 10 de la noche.',cl:['La puerta no estaba forzada: entraron con llave.','Solo Rulo y Dani tienen llave del estudio.','A esa hora Dani estaba en el escenario del club, con 200 testigos.'],s:['🧢 Rulo','🎧 Dani','👩‍🎤 Marga'],ok:0,fb:'Solo Rulo y Dani tenían llave, y Dani tiene coartada con 200 testigos. Fue Rulo.'},
 {t:'Alguien copió la letra inédita de la libreta y la subió con otro nombre.',cl:['La copia se escribió con tinta azul.','Rulo solo escribe con lápiz.','Marga tiene el brazo enyesado desde el lunes y no puede escribir.'],s:['🧢 Rulo','🎧 Dani','👩‍🎤 Marga'],ok:1,fb:'Rulo usa lápiz y Marga no puede escribir con el brazo enyesado. Quedaba Dani.'},
 {t:'Un beat inédito se filtró en internet a las 23:40.',cl:['Se subió desde la computadora del estudio, y hay que estar allí para usarla.','Rulo cerró el estudio y se fue a las 23:30.','Dani dormía en casa de su abuela, a 40 km.'],s:['🧢 Rulo','🎧 Dani','👩‍🎤 Marga'],ok:2,fb:'Rulo ya se había ido y Dani estaba lejos. Marga se quedó sola con la computadora.'},
 {t:'Apareció una pintada roja en la pared del club durante la madrugada.',cl:['Se hizo con pintura en aerosol.','Marga es alérgica al aerosol y nunca lo toca.','Dani estuvo toda la noche grabando en el estudio y la cámara de seguridad lo muestra.'],s:['🧢 Rulo','🎧 Dani','👩‍🎤 Marga'],ok:0,fb:'Marga no toca el aerosol y Dani aparece en cámara toda la noche. Fue Rulo.'},
 {t:'Alguien cortó el cable del sonido justo antes del concierto, entre las 5 y las 6 de la tarde.',cl:['El cable estaba cortado con tijeras, no roto.','Rulo y Marga estuvieron juntos en la prueba de sonido de 5 a 6, siempre a la vista del otro.','Dani llegó a las 5:15 «para ayudar», pero nadie lo vio hasta las 6.'],s:['🧢 Rulo','🎧 Dani','👩‍🎤 Marga'],ok:1,fb:'Rulo y Marga se vigilaban entre sí. Dani estuvo sin testigos durante casi una hora.'}];
const NXTEM=[['La ciudad de noche',['luz','calle','sueño']],['Mi primer micrófono',['miedo','voz','barrio']],['Un día de lluvia',['cielo','tiempo','ritmo']],['El escenario',['fuego','público','alma']],['La esquina de siempre',['historia','amigo','pared']],['Cuando nadie creía en mí',['fe','camino','fuerza']],['El club lleno',['bajo','noche','ola']],['Una batalla épica',['rival','golpe','corona']],['El viaje',['ruta','sol','maleta']],['La familia',['casa','abrazo','raíz']],['Un día de victoria',['trofeo','brillo','gloria']],['El estudio de grabación',['cabina','cable','eco']]];
const recOf=k=>((lo().rec||{})[k])||0;
const nxClr=()=>{const x=HS().nx;if(x){(x.ts||[]).forEach(clearTimeout);x.ts=[];if(x.iv){clearInterval(x.iv);x.iv=0}}};
const nxTm=(fn,ms)=>{const x=HS().nx;if(!x)return;const id=setTimeout(()=>{if(HS().nx===x&&HS().scr==='nx')fn()},ms);(x.ts=x.ts||[]).push(id)};
function nxEnd(score,max){const h=HS(),x=h.nx,D=lo();nxClr();D.rec=D.rec||{};const old=D.rec[x.k]||0;x.fin=1;x.score=score;x.max=max;x.old=old;x.nr=score>old;if(x.nr){D.rec[x.k]=score;sv();SND.win()}else SND.ok();up()}
window.hqNxExit=()=>{nxClr();const h=HS();h.nx=null;h.scr='libre';SND.tap();up()};
const nxRnd=()=>Math.floor(Math.random()*4);
function nxOrdInit(x){const w=x.v[x.i].split(' ');x.t=w;x.pl=[];x.pool=shuf(w.map((s,id)=>({w:s,id})));x.verr=0;x.done=0}
function nxQuienQs(){const D=lo(),lines=[];ALL.filter(m=>D.done[m.id]).forEach(m=>(m.steps||[]).forEach(s=>{if(s.k==='say'&&SP[s.w]&&s.w!=='narr'&&s.w!=='yo'&&!s.if&&!s.ifnot){const t=plain(s.t);if(t.length>=28&&t.length<=130)lines.push([s.w,s.t])}}));
 const ws=[...new Set(lines.map(l=>l[0]))];if(ws.length<4||lines.length<8)return null;
 const nm=w=>SP[w][0]+' '+SP[w][1];
 return shuf(lines).slice(0,8).map(l=>{const o=shuf([l[0],...shuf(ws.filter(w=>w!==l[0])).slice(0,3)]);return{tag:'¿Quién lo dijo?',t:'«'+T(l[1])+'»',o:o.map(nm),ok:o.indexOf(l[0]),fb:'Lo dijo '+nm(l[0])+'.'}})}
window.nxStart=k=>{if(!isA())return;nxClr();const D=lo();let x={k,i:0,sc:0,ph:'q',pick:null,ts:[],fin:0};
 if(k==='orden'){x.v=shuf(NXVERSOS).slice(0,5);x.err=0;nxOrdInit(x);x.max=500}
 else if(k==='silabas'){x.qs=shuf(NXSIL).slice(0,8).map(([w,n])=>{const c=shuf([n-2,n-1,n+1,n+2].filter(v=>v>=1)).slice(0,2),o=shuf([n,...c]);return{tag:'Cuenta las sílabas',t:'¿Cuántas sílabas tiene <b>'+esc(w)+'</b>?',o:o.map(String),ok:o.indexOf(n),fb:esc(w)+' = '+n+' sílabas.'}});x.max=8}
 else if(k==='oculta'){x.qs=shuf(NXOCU).slice(0,5).map(([w,cl],_,all)=>{const d=shuf(NXOCU.filter(z=>z[0]!==w)).slice(0,3).map(z=>z[0]),o=shuf([w,...d]);return{tag:'Palabra oculta',w,cl,ci:1,dis:[],o,ok:o.indexOf(w),t:w.replace(/[^- ]/g,'_').split('').join(' '),fb:'Era: '+w+'.'}});x.max=15}
 else if(k==='detective'){x.qs=shuf(NXDET).slice(0,5).map(c=>{const o=shuf(c.s.map((s,i)=>[s,i===c.ok]));return{tag:'Caso',t:'<p>'+esc(c.t)+'</p><ul class="nxcl">'+c.cl.map(z=>'<li>🔎 '+esc(z)+'</li>').join('')+'</ul><b>¿Quién fue?</b>',o:o.map(z=>z[0]),ok:o.findIndex(z=>z[1]),fb:c.fb}});x.max=5}
 else if(k==='quien'){const qs=nxQuienQs();if(!qs){SND.bad();alert('Completa algunas misiones de la historia para desbloquear este reto: usa frases de los personajes que ya conociste.');return}x.qs=qs;x.max=8}
 else if(k==='memoria'){x.seq=[nxRnd()];x.in=0;x.ph='ready'}
 else if(k==='tema'){const t=shuf(NXTEM)[0];x.th=t[0];x.wd=t[1];x.n=0;x.ph='ready'}
 SND.tap();Object.assign(HS(),{scr:'nx',nx:x});up()};
const nxFlash=i=>{const el=document.getElementById('nxp'+i);if(el){el.classList.add('on');setTimeout(()=>el.classList.remove('on'),300)}SND.pad(i)};
const nxMsg=t=>{const e=document.getElementById('nxms');if(e)e.textContent=t};
function nxShow(){const x=HS().nx;if(!x)return;x.in=0;x.ph='show';R();nxMsg('👀 Mira la secuencia…');x.seq.forEach((v,j)=>nxTm(()=>nxFlash(v),500+j*650));nxTm(()=>{x.ph='in';nxMsg('🎯 Tu turno: repite la secuencia')},500+x.seq.length*650)}
window.nxMGo=()=>{if(HS().nx)nxShow()};
window.nxM=i=>{const x=HS().nx;if(!x||x.k!=='memoria'||x.ph!=='in')return;nxFlash(i);
 if(i!==x.seq[x.in]){x.ph='end';SND.bad();nxTm(()=>nxEnd(x.seq.length-1,0),500);return}
 x.in++;if(x.in>=x.seq.length){x.ph='wait';nxMsg('✅ ¡Bien! Sigue más largo…');SND.ok();x.seq.push(nxRnd());nxTm(nxShow,1000)}};
window.nxO=id=>{const x=HS().nx;if(!x||x.k!=='orden'||x.done)return;const c=x.pool.find(z=>z.id===id);if(!c)return;
 if(c.w===x.t[x.pl.length]){x.pl.push(c.w);x.pool=x.pool.filter(z=>z.id!==id);SND.tap();if(!x.pool.length){x.gain=Math.max(20,100-20*x.verr);x.sc+=x.gain;x.done=1;SND.ok()}}
 else{x.err++;x.verr++;SND.bad()}R()};
window.nxONext=()=>{const x=HS().nx;if(!x)return;x.i++;if(x.i>=x.v.length)return nxEnd(x.sc,500);nxOrdInit(x);SND.tap();R()};
window.nxA=i=>{const x=HS().nx;if(!x||!x.qs||x.ph==='fb')return;const q=x.qs[x.i];
 if(x.k==='oculta'){if(i===q.ok){x.sc+=4-q.ci;x.pick=i;x.ph='fb';SND.ok()}else{q.dis.push(i);q.ci++;SND.bad();if(q.ci>3){x.pick=i;x.ph='fb'}}return R()}
 x.pick=i;if(i===q.ok){x.sc+=1;SND.ok()}else SND.bad();x.ph='fb';R()};
window.nxNext=()=>{const x=HS().nx;if(!x)return;x.i++;x.ph='q';x.pick=null;if(x.i>=x.qs.length)return nxEnd(x.sc,x.max);SND.tap();up()};
window.nxTGo=()=>{const x=HS().nx;if(!x)return;x.ph='run';x.t0=Date.now();x.n=0;SND.tap();R();x.iv=setInterval(()=>{const y=HS().nx;if(y!==x||HS().scr!=='nx'){clearInterval(x.iv);return}const left=Math.max(0,45-(Date.now()-x.t0)/1000),e=document.getElementById('nxtm'),b=document.getElementById('nxtb');if(e)e.textContent=Math.ceil(left)+'s';if(b)b.style.width=(left/45*100)+'%';if(left<=0){clearInterval(x.iv);x.iv=0;nxEnd(x.n,0)}},200)};
window.nxT1=()=>{const x=HS().nx;if(!x||x.ph!=='run')return;x.n++;SND.tap();const e=document.getElementById('nxn');if(e)e.textContent=x.n};
window.nxTEnd=()=>{const x=HS().nx;if(x&&x.ph==='run')nxEnd(x.n,0)};
function nxQview(x){const q=x.qs[x.i],fb=x.ph==='fb';let ex='';
 if(x.k==='oculta')ex='<ul class="nxcl">'+q.cl.slice(0,fb?3:q.ci).map(z=>'<li>💡 '+esc(z)+'</li>').join('')+'</ul><small>Menos pistas usas, más puntos: '+(fb?'':'ahora vale '+(4-q.ci))+'</small>';
 return `<div class="nxst">${x.i+1}/${x.qs.length} · ${x.sc} pts</div><div class="hqqt"><span class="hqtag">${esc(q.tag)}</span><p${x.k==='oculta'?' class="nxbig"':''}>${q.t}</p>${ex}</div><div class="hqopts">${q.o.map((o,i)=>{const bad=(q.dis||[]).includes(i);let c='hqo';if(fb){if(i===q.ok)c+=' nxok';else if(i===x.pick)c+=' nxno'}else if(bad)c+=' nxdis';return `<button class="${c}" ${fb||bad?'disabled':''} onclick="nxA(${i})"><kbd class="hqk">${i+1}</kbd>${esc(o)}</button>`}).join('')}</div>`+(fb?`<div class="hqnote">${x.pick===q.ok?'✅ ':'❌ '}${q.fb}</div><button class="hqbtn" onclick="nxNext()">${x.i+1>=x.qs.length?'Ver resultado ▶':'Siguiente ▶'}</button>`:'')}
function nxBody(x){
 if(x.fin)return `<div class="cfw">${x.nr?confetti():''}</div><div class="hqpt">RETO COMPLETO</div><h1 class="hqttl">${x.score}${NXU[x.k]||''}</h1>${x.nr?'<div class="hqsub gold">🏆 ¡NUEVO RÉCORD!</div>':`<div class="hqsub">🏆 Tu récord: <b>${recOf(x.k)}${NXU[x.k]||''}</b></div>`}${x.nr&&x.old?`<div class="hqsub">Antes: ${x.old}${NXU[x.k]||''}</div>`:''}<div class="hqqt"><small>Los retos extra no dan media ni monedas: son solo diversión y récord personal.</small></div><button class="hqbtn" onclick="nxStart('${x.k}')">↻ Otra vez</button><button class="hqlk" onclick="hqNxExit()">← Modo libre</button>`;
 if(x.k==='orden')return `<div class="nxst">Verso ${x.i+1}/${x.v.length} · ${x.sc} pts · ${x.err} errores</div><div class="hqqt"><span class="hqtag">Toca las palabras en orden</span><p class="nxln">${x.pl.length?esc(x.pl.join(' ')):'…'}</p></div>`+(x.done?`<div class="hqnote">✅ ¡Barra armada! +${x.gain} pts</div><button class="hqbtn" onclick="nxONext()">${x.i+1>=x.v.length?'Ver resultado ▶':'Siguiente barra ▶'}</button>`:`<div class="nxch">${x.pool.map(c=>`<button class="nxc" onclick="nxO(${c.id})">${esc(c.w)}</button>`).join('')}</div><small class="nxhi">Cada error resta 20 puntos de esa barra (mínimo 20).</small>`);
 if(x.qs)return nxQview(x);
 if(x.k==='memoria'){const ready=x.ph==='ready';return `<div class="nxst">Secuencia de ${x.seq.length} · Récord ${recOf('memoria')}</div><div class="hqqt"><p id="nxms">${ready?'Mira qué pads se iluminan y repítelos en orden. Cada ronda suma un beat más.':'…'}</p></div><div class="nxpads">${[0,1,2,3].map(i=>`<button class="nxp p${i}" id="nxp${i}" onclick="nxM(${i})"></button>`).join('')}</div>`+(ready?'<button class="hqbtn" onclick="nxMGo()">▶ Empezar</button>':'')}
 if(x.k==='tema'){const run=x.ph==='run';return `<div class="hqqt"><span class="hqtag">Tema libre</span><p class="nxbig">${esc(x.th)}</p><p>Palabras para rimar: ${x.wd.map(w=>'<b>'+esc(w)+'</b>').join(' · ')}</p><small>Rapea en voz alta (o en tu mente) y pulsa «+1 barra» cada vez que cierres una rima. Sin nota: solo cuentas tus barras contra el reloj. Récord: ${recOf('tema')}</small></div>`+(run?`<div class="hqtm"><i id="nxtb" style="width:100%;animation:none;transform:none"></i></div><div class="nxbig" id="nxtm">45s</div><button class="hqbtn" onclick="nxT1()">+1 barra · <span id="nxn">0</span></button><button class="hqlk" onclick="nxTEnd()">Terminar ya</button>`:'<button class="hqbtn" onclick="nxTGo()">⏱ Empezar 45 s</button>')}
 return ''}
function vNx(){const h=HS(),x=h.nx;if(!x){h.scr='libre';return vLibre()}const a=FREE.find(z=>z.k===x.k)||{n:'Reto'};
 return `<div class="hqw"><div class="hqs" style="--c1:#0f766e;--c2:#042f2e">${sc('estudio')}<div class="hqbr"><button onclick="hqNxExit()">✕</button><div class="hqbt2"><small>🎲 Reto extra · sin premios</small><b>${esc(a.n)}</b></div>${sndBtn()}</div>${nxBody(x)}</div></div>`}
{const st2=document.createElement('style');st2.textContent=`
.nxst{text-align:center;font:800 13px system-ui;opacity:.85;margin:8px 0}.nxbig{font-size:24px;font-weight:900;text-align:center}.nxln{font-size:19px;font-weight:800;min-height:28px}
.nxch{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:12px 0}.nxc{border:0;border-radius:12px;padding:12px 14px;font:800 15px system-ui;background:#ffffff1f;color:#fff;box-shadow:inset 0 0 0 1px #ffffff30;cursor:pointer}.nxc:hover{background:#ffffff33}
.nxhi{display:block;text-align:center;opacity:.7;margin-top:6px}.nxcl{margin:8px 0;padding-left:4px;list-style:none;font-size:14px;line-height:1.5}.nxcl li{margin:4px 0}
.hqo.nxok{background:#16a34a!important;box-shadow:inset 0 0 0 2px #86efac}.hqo.nxno{background:#b91c1c!important}.hqo.nxdis{opacity:.35}
.nxpads{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:14px auto;max-width:340px}.nxp{aspect-ratio:1;border:0;border-radius:20px;opacity:.55;cursor:pointer;transition:transform .08s,opacity .08s,box-shadow .08s}
.nxp.p0{background:#ef4444}.nxp.p1{background:#3b82f6}.nxp.p2{background:#22c55e}.nxp.p3{background:#eab308}.nxp.on{opacity:1;transform:scale(1.06);box-shadow:0 0 28px #fff9}
`;document.head.appendChild(st2)}

/* ---------- EL BARRIO (modo libre): NPCs, novia, citas, regalos, paseo y los 15 favores ---------- */
const SDAY=10,GIFTS=[['🌹','Rosa',150],['🎧','Auriculares',400],['🖌️','Set de pintura',700],['🎤','Micro grabado',900]];
const NPC={
 ambar:{n:'Ámbar',e:'🌸',c:'#fb7185',r:'Florista y grafitera',g:1,need:2,like:2,bio:'Vende flores de día y pinta muros de noche. Sueña con cubrir la ciudad de colores.',
  tk:[['Pinto de noche porque en la oscuridad el color se nota más.','«Como las rimas: brillan más cuando todo está callado»','«Ah, qué bien»','«Suena a que no tienes permiso para pintar»'],['Mi abuela vendía flores en esta misma esquina. Aún guardo su cubeta.','«Debió ser muy especial. Cuéntame de ella»','«Qué bonito»','«¿Y no ganas más con otro trabajo?»'],['Un día quiero pintar la Arena Central entera. ¿Te parece una locura?','«Para nada: yo ayudo con la primera pared»','«Quizá»','«Un poco, sí»']],
  y:'Contigo se me olvida hasta el cansancio.',x:'Mm… no esperaba eso de ti.',dc:'Llevo meses pensando en pedírtelo yo… Sí, quiero.'},
 nora:{n:'Nora',e:'📸',c:'#34d399',r:'Reportera del barrio',g:1,need:9,like:1,bio:'Graba para el canal de Chispa y quiere contar las historias que nadie cuenta.',
  tk:[['Siempre cargo la cámara, aunque no pase nada. ¿Tú qué cargas siempre?','«El micro. Y las ganas de contar algo»','«Las llaves, creo»','«Nada, me da pereza»'],['Mi editor dice que las historias del barrio no venden. Yo creo que sí.','«Yo soy una historia de barrio. Cuéntala»','«Seguro que tienes razón»','«Tu editor sabrá»'],['Si pudieras entrevistar a alguien, ¿a quién elegirías?','«Al Maestro Lírico, y tú harías las preguntas»','«A algún famoso»','«A nadie, odio las entrevistas»']],
  y:'Me gusta cómo cuentas las cosas. Eso no se finge.',x:'Apunto eso en mi libreta… de cosas raras.',dc:'Apago la cámara para decirte esto: sí, quiero.'},
 valk:{n:'Valkiria',e:'🦅',c:'#c084fc',r:'Rapera brillante',g:1,need:10,like:3,bio:'Orgullosa, rápida y odia perder. Rompió su contrato con Don Vacío.',
  tk:[['No me gusta perder. Tú lo sabes mejor que nadie.','«Por eso me gustas: nunca te rindes»','«Ya lo noté»','«Pues tendrás que acostumbrarte»'],['Rompí un contrato con Don Vacío. Nadie sabe lo que me costó.','«Yo sí lo sé. Fue valiente»','«Hiciste bien»','«Seguro que no fue para tanto»'],['Si te pido una revancha amistosa, ¿aceptas?','«Cuando quieras. Y esta vez, sin trucos»','«Depende del día»','«No me interesa perder el tiempo»']],
  y:'Tienes suerte de que yo no sonría con cualquiera.',x:'No me hagas arrepentirme de escucharte.',dc:'(sonríe de lado) Sí. Pero no esperes que te deje ganar.'},
 luna:{n:'Luna',e:'🌙',c:'#60a5fa',r:'Cantante del Eclipse',g:1,need:12,like:0,bio:'Canta, rima y toca lo que haga falta. Se enfrenta a los clubes para no firmar con Don Vacío.',
  tk:[['Canto de madrugada porque es cuando mi voz suena más sincera.','«Entonces quiero estar para escucharla»','«Debe sonar bien»','«Yo duermo de madrugada»'],['Tengo miedo de que los clubes me cierren las puertas por no firmar.','«Si te cierran una, abrimos otra juntos»','«Ya saldrá algo»','«Firma y ya»'],['Escribí una canción nueva. ¿Quieres ser quien la escuche primero?','«Sería un honor. Empieza»','«Si da tiempo»','«Mándala por mensaje»']],
  y:'Nadie me había escuchado así. Gracias.',x:'Vaya… eso dolió un poquito.',dc:'Tu voz y la mía, juntas para siempre. Sí.'},
 yara:{n:'Yara',e:'💃',c:'#f472b6',r:'Bailarina de las Arenas',g:1,need:22,like:1,bio:'Baila en el torneo clandestino. Tiene un escenario, pero también una cadena.',
  tk:[['Bailo para que el miedo no me alcance. ¿Y tú, cómo lo espantas?','«Rimando. Y pensando que no estoy sola»','«No lo espanto, lo ignoro»','«Yo no tengo miedo de nada»'],['Las Arenas me dieron un escenario, pero también una cadena.','«Rompamos esa cadena a ritmo de beat»','«Qué difícil»','«Tú aceptaste el trato»'],['Nunca bailé con alguien que sepa rimar. ¿Lo intentamos?','«Marca tú el paso y yo pongo la rima»','«Soy torpe bailando»','«Paso, me da vergüenza»']],
  y:'Contigo el compás sale solo.',x:'Se me cortó el paso, la verdad.',dc:'Sí. Bailemos esto también, juntos.'},
 kora:{n:'Mamá Kora',e:'👵',c:'#f59e0b',r:'La madre del barrio',g:0,need:2,like:0,bio:'Da de comer a medio barrio y siempre tiene un consejo.',
  tk:[['Hoy la sopa quedó mejor que nunca. Pruébala.','«Está espectacular. Repito»','«Está bien»','«Le falta sal»'],['En mi época se rimaba por el puro gusto, sin fama ni nada.','«Y así lo sigo haciendo yo»','«Otros tiempos»','«Hoy sin fama no se vive»'],['Come bien, duerme bien y no te metas con gente que no conoces.','«Sí, Mamá Kora. Gracias por cuidarme»','«Ya veremos»','«Sé cuidarme, no te preocupes»']],
  y:'Así se habla en esta casa.',x:'Hmpf. Come algo y piénsalo mejor.'},
 chispa:{n:'Chispa',e:'⚡',c:'#22d3ee',r:'Creador del canal',g:0,need:3,like:1,bio:'Graba todo lo que pasa en la ciudad con un teléfono de pantalla rota.',
  tk:[['Tengo 12 mil seguidores nuevos desde que subí tus barras. ¡Doce mil!','«¡Brindemos! Eso es mérito tuyo»','«Qué bien»','«No me importan los seguidores»'],['Se me rompió la pantalla otra vez. Pero sigue grabando.','«Te ayudo a arreglarla. Tu canal lo vale»','«Compra uno nuevo»','«Eso te pasa por descuidado»'],['¿Qué tema quieres que cubra primero para el canal?','«Las historias de la gente del barrio»','«Lo que sea»','«Mejor no cubras nada»']],
  y:'¡Eres la mejor, la mejor! ¡Lo voy a poner en el canal!',x:'Eso no lo grabo, que queda feo.'},
 pelusa:{n:'Pelusa',e:'🧢',c:'#f97316',r:'El de la esquina',g:0,need:1,like:3,bio:'Antes te quitaba el micrófono; ahora es de los tuyos.',
  tk:[['Mi hermano ya no me regaña por lo del micro. Dice que eres buena gente.','«Dile que cuando quiera practicamos juntos»','«Qué bien»','«Pues cuida mejor tus cosas»'],['Quiero ser rapero en serio, pero me da vergüenza escribir.','«Escribe la primera barra y yo te corrijo»','«Ya se te quitará»','«Entonces no lo intentes»'],['En el barrio dicen que ya nadie me para. ¿Será?','«Con el barrio de tu lado, nadie»','«Quién sabe»','«Los que presumen caen»']],
  y:'¡Eso, eso! Contigo sí se puede.',x:'Ey, no era para tanto…'},
 mudo:{n:'El Mudo',e:'🤐',c:'#a78bfa',r:'El que no habla',g:0,need:4,like:2,bio:'Habla con carteles. Escribe más de lo que dice.',
  tk:[['(cartel) «Escribí una barra anoche. Era mala.»','«Enséñamela. Las malas son el comienzo»','«Seguro que no tanto»','«Pues tírala»'],['(cartel) «Me gusta el silencio, pero a veces se hace largo.»','«Yo te acompaño en el silencio»','«Habla más»','«Rompe ese silencio ya»'],['(cartel) «¿Rapear sin voz cuenta?»','«Cuenta todo lo que se sienta»','«Algo así»','«No, necesita voz»']],
  y:'(cartel) «Gracias.»',x:'(cartel) «Auch.»'}};
const DATES=[
 ['Comen en un puesto de la esquina y {p} te pregunta qué sueño no le has contado a nadie.','«Que mi voz cambie algo… y compartirlo contigo»','«Llegar lejos con el rap»','«No lo sé, nunca pienso en eso»'],
 ['Caminan junto al río y {p} se queda mirando las luces de la ciudad.','«Le digo que esa vista es mejor con ella al lado»','«Hace frío, ¿no?»','«Saco el teléfono y reviso mis mensajes»'],
 ['Una banda toca en la plaza y {p} te invita a bailar.','«Acepto, aunque pise más de una vez»','«Mejor miramos desde aquí»','«Bailar es de gente sin nada que hacer»'],
 ['{p} te pregunta si de verdad crees en eso de que «la palabra no se compra».','«Con todo el corazón. Por eso sigo aquí»','«Eso dicen»','«Todo tiene su precio»'],
 ['En la puerta de su casa, {p} duda antes de despedirse.','«Le digo que la pasé genial y que quiero repetirlo»','«Buenas noches, nos vemos»','«Me voy sin decir nada»']];
const af=id=>(lo().soc||{})[id]||0;
const aff=(id,n)=>{const D=lo();D.soc=D.soc||{};D.soc[id]=Math.max(0,Math.min(100,(D.soc[id]||0)+n));sv()};
const capLeft=()=>{const D=lo(),t=today();if(!D.sday||D.sday.d!==t)D.sday={d:t,n:0};return SDAY-D.sday.n};
const useAct=()=>{capLeft();lo().sday.n++;sv()};
const npcOk=np=>done(np.need)>0;
const favN=()=>Object.keys(lo().fav||{}).length;
const stg=(np,a)=>(np.g?['Se conocen','Buenos amigos','Muy cercanos','Algo más que amigos','Inseparables']:['Conocidos','Colegas','Amigos','Familia elegida','Inseparables'])[Math.min(4,Math.floor(a/20))];
function winSec(h,m,D){const first=!D.fav[m.id];let c=(first?Math.round(m.pay*FAV):Math.round(m.pay*REP))+(h.coins||0);h.first=first;h.mg=0;h.pg=0;
 if(first){D.fav[m.id]=1;D.pow=fmt1(D.pow+.3);h.mg=.3;aff(m.npc,15)}
 earnS(c);h.reward=c;
 if(first&&!paidHas('fav',m.id)){D.pgp=(D.pgp||0)+100;paidSet('fav',m.id);h.pg=100}
 h.boost=0;h.shield=0;h.eye=0;h.rx=null;sv();h.scr='win';try{AX().BG.sfx.round(true)}catch(e){}SND.win();setTimeout(()=>SND.coin(),550);up()}
function vWinS(h,m,D){const ch=chOf(m);return `<div class="hqw"><div class="hqs hqwn win" style="--c1:#be185d;--c2:#500724">${sc(ch.amb)}<div class="cfw">${confetti()}</div><div class="hqpt">🤝 FAVOR CUMPLIDO</div><h1 class="hqttl">${esc(m.t)}</h1>${colWin(h)}<div class="hqgl">+${mny(h.reward)} ${COIN}</div><div class="hqsub">monedas del modo historia (para power-ups)${h.first?'':' (favor repetido)'}</div>${h.pg>0?`<div class="hqsub gold">${PGC} +${mny(h.pg)} monedas de la página (por reclamar)</div>`:''}${h.first?`<div class="hqsub gold">❤️ +15 de cariño con ${esc(who(m.npc))} · Media +${h.mg}</div>`:'<div class="hqsub">Repetir un favor ya no sube cariño ni media.</div>'}${D.pgp>=1?`<button class="hqbtn gold" onclick="hqClaim()">💰 Reclamar ${mny(D.pgp)} monedas ${PGC} a la página</button>`:''}<button class="hqbtn" onclick="hqMap()">🏘️ Volver al barrio</button></div></div>`}
function vIntroS(m,ch){const D=lo(),d=D.fav[m.id];return `<div class="hqw"><div class="hqs hqin2" style="--c1:${ch.c[0]};--c2:${ch.c[1]}">${sc(ch.amb)}<div class="hqpt">🤝 FAVOR · ${esc(who(m.npc)).toUpperCase()}</div><h1 class="hqttl">${esc(m.t)}</h1><div class="hqsub">${esc(m.b)}</div><div class="hqsub">Recompensa: ${mny(d?Math.round(m.pay*.2):m.pay)} ${COIN}${d?'':' + '+PGC+' 100 de la página (una vez)'} · ${DX().ic} ${DX().n}</div>${badges()}<details class="hqdet"><summary>🛒 Prepararme con power-ups</summary>${shopH('intro')}</details><button class="hqbtn" onclick="hqStart()">Comenzar ▶</button><button class="hqlk" onclick="hqMap()">← Volver</button></div></div>`}
window.hqBarrio=()=>{if(!isA())return;SND.tap();const h=HS();Object.assign(h,{scr:'barrio',bt:h.bt||'g',bn:'',bq:null,bmsg:''});up()};
window.hqBt=t=>{const h=HS();h.bt=t;h.bn='';h.bq=null;h.bmsg='';SND.tap();up()};
window.hqNpc=id=>{const h=HS();if(!NPC[id]||!npcOk(NPC[id]))return;h.bn=id;h.bq=null;h.bmsg='';SND.tap();up()};
window.hqNpcBack=()=>{const h=HS();h.bn='';h.bq=null;h.bmsg='';SND.tap();up()};
window.hqBqClose=()=>{HS().bq=null;SND.tap();up()};
window.hqWalk=()=>{const h=HS(),ids=Object.keys(NPC).filter(k=>npcOk(NPC[k]));if(!ids.length)return;const id=ids[Math.floor(Math.random()*ids.length)];h.bn=id;h.bq=null;h.bmsg='🚶 Paseando por el barrio te cruzas con '+NPC[id].n+'.';SND.whoosh();up()};
window.hqTalk=()=>{const h=HS(),np=NPC[h.bn];if(!np||capLeft()<=0)return;const tp=shuf(np.tk)[0];h.bmsg='';h.bq={k:'ask',d:0,t:tp[0],o:shuf([[tp[1],7],[tp[2],3],[tp[3],-3]])};SND.tap();up()};
window.hqDate=()=>{const h=HS(),np=NPC[h.bn];if(!np||!np.g||af(h.bn)<25||capLeft()<=0)return;const d=shuf(DATES)[0];h.bmsg='';h.bq={k:'ask',d:1,t:d[0].split('{p}').join(np.n),o:shuf([[d[1],12],[d[2],5],[d[3],-2]])};SND.tap();up()};
window.hqBq=i=>{const h=HS(),q0=h.bq,np=NPC[h.bn];if(!q0||q0.k!=='ask'||!np)return;const o=q0.o[i],g=q0.d?12:7,line=o[1]>=g?np.y:o[1]>0?'Mm… vale. Se agradece la sinceridad.':np.x;useAct();aff(h.bn,o[1]);h.bq={k:'res',d:q0.d,t:q0.t,pick:o[0],pts:o[1],line};if(o[1]>0)SND.ok();else SND.bad();up()};
window.hqGift=i=>{const h=HS(),np=NPC[h.bn],D=lo(),g=GIFTS[i];if(!np||!g||D.pend<g[2]||capLeft()<=0)return;D.pend-=g[2];const lk=np.like===i;aff(h.bn,lk?14:5);useAct();h.bq=null;h.bmsg=g[0]+' Le regalas '+g[1]+' a '+np.n+'. '+(lk?'¡Le encantó! (+14 ❤️)':'Lo agradece. (+5 ❤️)');SND.coin();sv();up()};
window.hqDecl=()=>{const h=HS(),np=NPC[h.bn],D=lo();if(!np||!np.g||af(h.bn)<70)return;if(D.gf){h.bmsg='Ya tienes pareja. Antes tendrías que terminar esa relación.';SND.bad();return up()}D.gf=h.bn;aff(h.bn,10);h.bq=null;h.bmsg='💘 '+np.n+': «'+np.dc+'» · Ahora es tu pareja (+2 de media).';SND.win();sv();up()};
window.hqBreak=()=>{const h=HS(),np=NPC[h.bn],D=lo();if(!np||D.gf!==h.bn)return;if(!confirm('¿Terminar tu relación con '+np.n+'? Perderás 35 de cariño y el +2 de media.'))return;D.gf='';aff(h.bn,-35);h.bq=null;h.bmsg='💔 Has terminado con '+np.n+'.';SND.bad();sv();up()};
window.hqFav=id=>{if(!isA())return;const m=M_(id);if(!m||!m.sec||!done(m.need))return;SND.tap();Object.assign(HS(),{scr:'intro',mi:id,si:0,lost:0,found:0,coins:0,hu:0,boost:0,shield:0,eye:0,note:'',from:'barrio',twk:'',cbEv:0,pu:0,rx:null,rb:0,fxs:0,fight:null,res:null});up()};
const aBtn=(ic,t,s,oc,dis,pr)=>`<button class="hqact" ${dis?'disabled':''} onclick="${oc}"><span class="ic">${ic}</span><span class="tx"><b>${t}</b><small>${s}</small></span>${pr?`<span class="pr">${pr}</span>`:''}</button>`;
function vNpc(id){const D=lo(),h=HS(),np=NPC[id],a=af(id),left=capLeft(),isGf=D.gf===id,q0=h.bq;
 let b=`<div class="hqlh"><div class="hqav" style="background:${np.c}33;border-color:${np.c};--g:${np.c}">${np.e}</div><div class="hqin"><b class="hqnm">${np.n}${isGf?' 💞':''}</b><small>${np.r}</small><small>${stg(np,a)} · ❤️ ${a}/100</small><div class="hqbar"><i style="width:${a}%"></i></div></div></div><div class="hqqt"><small>${np.bio}</small></div>${h.bmsg?`<div class="hqnote">${esc(h.bmsg)}</div>`:''}`;
 if(q0&&q0.k==='ask')return b+`<div class="hqqt"><span class="hqtag">${q0.d?'Cita':'Charla'}</span><p>${esc(q0.t)}</p></div><div class="hqopts">${q0.o.map((o,i)=>`<button class="hqo" onclick="hqBq(${i})"><kbd class="hqk">${i+1}</kbd>${esc(o[0])}</button>`).join('')}</div>`;
 if(q0&&q0.k==='res')return b+`<div class="hqqt"><span class="hqtag">${q0.d?'Cita':'Charla'}</span><p>${esc(q0.t)}</p><small>Tú: ${esc(q0.pick)}</small></div><div class="hqres ${q0.pts>0?'w':'l'}"><b>${q0.pts>0?'❤️ +'+q0.pts:'💔 '+q0.pts}</b><p>${np.e} ${esc(np.n)}: «${esc(q0.line)}»</p></div><button class="hqbtn" onclick="hqBqClose()">Seguir ▶</button>`;
 b+=`<div class="hqag">`+aBtn('💬','Hablar','Conversación corta: responde bien para subir el cariño.','hqTalk()',left<=0);
 if(np.g)b+=aBtn('☕','Salir juntos',a<25?'Necesitas ❤️ 25 para invitar.':'Una cita en el barrio. Hasta +12 de cariño.','hqDate()',left<=0||a<25);
 b+='</div><div class="hqdh" style="margin:14px 0 6px">🎁 Regalar (monedas del modo historia)</div><div class="hqag">'+GIFTS.map((g,i)=>aBtn(g[0],g[1],np.like===i?'Su favorito: +14 ❤️':'+5 ❤️','hqGift('+i+')',left<=0||D.pend<g[2],COIN+' '+g[2])).join('')+'</div>';
 if(np.g){b+='<div class="hqdh" style="margin:14px 0 6px">💞 Relación</div><div class="hqag">';
  if(isGf)b+=aBtn('💔','Terminar la relación','Perderás 35 de cariño y el +2 de media.','hqBreak()',false);
  else b+=aBtn('💘','Declararse',D.gf?'Ya tienes pareja.':a<70?'Necesitas ❤️ 70.':'Pídele que sean pareja.','hqDecl()',!!D.gf||a<70);
  b+='</div>'}
 const fv=SEC.filter(m=>m.npc===id),fd=fv.filter(m=>D.fav[m.id]).length;
 if(fv.length)b+=`<div class="hqqt"><small>🤝 Favores de ${esc(np.n)}: ${fd}/${fv.length} cumplidos. Los encuentras en la pestaña Favores.</small></div>`;
 return b}
function vBarrio(){const D=lo(),h=HS(),left=capLeft(),gf=D.gf&&NPC[D.gf];if(!h.bt)h.bt='g';
 const hd=`<div class="hqbr"><button onclick="${h.bn?'hqNpcBack()':'hqLibre()'}">←</button><div class="hqbt2"><small>🏘️ Modo libre</small><b>El Barrio</b></div>${money(D.pend)}${sndBtn()}</div>`;
 const st=`<div class="hqqt"><small>${gf?'💞 Pareja: <b>'+esc(gf.n)+'</b>':'💔 Sin pareja todavía'} · Acciones de hoy: <b>${left}/${SDAY}</b> · Favores: <b>${favN()}/15</b><br>Habla, regala y sal con la gente del barrio. Nuevos vecinos y los 15 favores se desbloquean al avanzar en la historia principal. Aquí no hay castigo.</small></div>`;
 let b='';
 if(h.bn)b=vNpc(h.bn);
 else{b=`<div class="hqtabs"><button class="${h.bt==='g'?'on':''}" onclick="hqBt('g')">👥 Gente</button><button class="${h.bt==='f'?'on':''}" onclick="hqBt('f')">🤝 Favores (${favN()}/15)</button></div>`;
  if(h.bt==='g'){const ids=Object.keys(NPC);
   b+=`<button class="hqbtn alt" onclick="hqWalk()" ${ids.some(k=>npcOk(NPC[k]))?'':'disabled'}>🚶 Pasear por el barrio · encuentra a alguien</button><div class="hqag">`+ids.map(k=>{const np=NPC[k],ok=npcOk(np),a=af(k);return ok?`<button class="hqact" onclick="hqNpc('${k}')"><span class="ic">${np.e}</span><span class="tx"><b>${np.n}${D.gf===k?' 💞':''}</b><small>${np.r} · ${stg(np,a)}</small><i class="hqbar" style="display:block;height:5px"><i style="width:${a}%"></i></i></span><span class="pr">❤️ ${a}</span></button>`:`<div class="hqact" style="opacity:.5;cursor:default"><span class="ic">🔒</span><span class="tx"><b>Alguien por conocer</b><small>Se desbloquea al terminar la misión ${np.need}: ${esc(ALL[np.need-1].t)}</small></span></div>`}).join('')+'</div>'}
  else b+='<div class="hqag">'+SEC.map(m=>{const op=done(m.need)>0,d=D.fav[m.id];return op?`<button class="hqact" onclick="hqFav(${m.id})"><span class="ic">${SP[m.npc][0]}</span><span class="tx"><b>${d?'✔ ':''}${esc(m.t)}</b><small>Con ${esc(SP[m.npc][1])} · ${esc(m.b)}</small></span><span class="pr">${d?'repetir<br>'+COIN+' '+Math.round(m.pay*.2):COIN+' '+mny(m.pay)}</span></button>`:`<div class="hqact" style="opacity:.5;cursor:default"><span class="ic">🔒</span><span class="tx"><b>Favor bloqueado</b><small>Termina la misión ${m.need}: ${esc(ALL[m.need-1].t)}</small></span></div>`}).join('')+'</div>'}
 return `<div class="hqw"><div class="hqs" style="--c1:#9d174d;--c2:#1e1b4b">${sc('calle')}${hd}${st}${b}</div></div>`}
{const st3=document.createElement('style');st3.textContent=`
.hqtabs{display:flex;gap:8px}.hqtabs button{flex:1;border:0;border-radius:12px;padding:11px;background:#0005;color:#fff;font:800 13px system-ui;cursor:pointer}.hqtabs button.on{background:linear-gradient(135deg,#ec4899,#be185d);box-shadow:0 0 0 2px #fde047}
.hqact:disabled{opacity:.45;cursor:default}.hqbtn:disabled{opacity:.5}
`;document.head.appendChild(st3)}

/* ---------- teclado (PC): 1-4 responden · Espacio/Enter continúan · Esc sale ---------- */
document.addEventListener('keydown',e=>{try{
 if(S.v!=='historia'||!isA()||e.ctrlKey||e.metaKey||e.altKey)return;
 const t=e.target;if(t&&/INPUT|TEXTAREA|SELECT/.test(t.tagName||''))return;
 const h=HS(),k=e.key,bn=document.getElementById('hqbn');
 if(bn){if((k===' '||k==='Enter')&&!bn.disabled){e.preventDefault();bn.click()}return}
 if(k==='Escape'){if(h.scr==='play'){e.preventDefault();window.hqExit()}else if(h.scr==='intro'){window.hqMap()}else if(h.scr==='nx'){window.hqNxExit()}else if(h.scr==='barrio'){if(h.bn||h.bq)window.hqNpcBack();else window.hqLibre()}else if(h.scr==='libre'||h.scr==='diario'){window.hqHome()}else if(h.scr==='cinta'){window.hqDiario()}return}
 if(h.scr!=='play'&&h.scr!=='intro'&&h.scr!=='win'&&h.scr!=='fail'&&h.scr!=='nx'&&h.scr!=='barrio')return;
 if(/^[1-4]$/.test(k)){const b=document.querySelectorAll('.hqw .hqopts .hqo')[+k-1];if(b){e.preventDefault();b.click()}return}
 if(k===' '||k==='Enter'){if(h.scr==='barrio')return;const bb=document.querySelector('.hqbub[data-tw]');if(bb&&bb.classList.contains('ty')&&bb.textContent.length<(bb.getAttribute('data-tw')||'').length){e.preventDefault();bb.click();return}
  const b=document.querySelector('.hqw .hqs > .hqbtn:not(.gold):not(.alt):not([disabled])');if(b){e.preventDefault();b.click()}}
}catch(er){}});

/* ---------- estilos ---------- */
const stl=document.createElement('style');stl.textContent=`
.hqw{max-width:720px;margin:0 auto;padding:12px 12px 130px;color:#fff;font-family:system-ui,sans-serif}
.hqh{background:linear-gradient(135deg,#312e81,#4c1d95);border-radius:20px;padding:16px;margin-bottom:12px;box-shadow:0 8px 24px #0006,inset 0 0 0 1px #ffffff25}
.hqh h2{margin:0 0 4px;font-size:21px}.hqh p{margin:6px 0;font-size:14px;opacity:.9}
.hqhero{background:radial-gradient(circle at 85% 0,#a855f755,transparent 55%),linear-gradient(135deg,#312e81,#4c1d95 60%,#2e1065)}
.hqpv{display:block;margin-top:8px;opacity:.6;font-size:11px}.hqmu{margin-top:12px;padding:12px;border-radius:12px;background:#fde04722;font-weight:800;font-size:14px;text-align:center}
.hqtop{display:flex;gap:14px;align-items:flex-start}.hqcw{width:124px;flex:none}.hqcw.s{width:96px}.hqin{min-width:0;flex:1;display:flex;flex-direction:column;gap:4px}
.hqtl{display:flex;align-items:center;justify-content:space-between;gap:6px}.hqtl h2{font-size:18px!important;margin:0!important}
.hqnm{font-size:17px}.hqmed{display:flex;align-items:baseline;gap:8px}.hqmed span{font:400 44px/1 Anton,Impact,system-ui;color:#fde047;text-shadow:0 3px 0 #0007}.hqmed small{font:800 10px system-ui;letter-spacing:1.5px;opacity:.8}
.hqbd{opacity:.75;font-size:11px;line-height:1.4}
.hqgold{display:inline-flex;align-items:center;gap:5px;align-self:flex-start;margin-top:4px;background:#0006;border-radius:99px;padding:4px 12px;font:900 14px system-ui;color:#fdba74;box-shadow:inset 0 0 0 1px #fb923c66}.hqgold small{font-weight:600;opacity:.8;font-size:10px;color:#fff}.hqgold.sm{margin:0;padding:3px 9px;font-size:12px;white-space:nowrap}
.hqsn{border:0;border-radius:10px;background:#0005;color:#fff;width:34px;height:34px;font-size:16px;cursor:pointer;flex:none}
.hqbar{height:8px;border-radius:99px;background:#0006;overflow:hidden;margin-top:4px}.hqbar i{display:block;height:100%;background:linear-gradient(90deg,#fde047,#f59e0b);border-radius:99px;transition:width .6s}
.hqbtn{display:block;width:100%;border:0;border-radius:14px;padding:14px;margin:12px 0 0;background:linear-gradient(135deg,#8b5cf6,#6d28d9);color:#fff;font:900 15px system-ui;box-shadow:0 6px 16px #0005;cursor:pointer;transition:transform .12s}.hqbtn:active{transform:scale(.97)}
.hqbtn.gold{background:linear-gradient(135deg,#fde047,#f59e0b);color:#3b2300}.hqbtn.alt{background:linear-gradient(135deg,#14b8a6,#0f766e)}.hqbtn:disabled{opacity:.5}
.hqlk{display:block;width:100%;background:none;border:0;color:#fff;opacity:.7;padding:12px;margin-top:6px;font:700 13px system-ui;cursor:pointer}
.hqit{margin-top:10px;font-size:12px;background:#0004;border-radius:10px;padding:8px 10px;line-height:1.5}
/* carta del protagonista: la foto se ve completa */
.hqpcard{position:relative;width:100%;border-radius:16px;overflow:hidden;background:#0b0f1f;isolation:isolate;box-shadow:0 0 0 2px #fde047,0 8px 22px #000a,0 0 24px #fbbf2455}
.hqpcard .bg{position:absolute;inset:-12px;background:center/cover;filter:blur(14px) brightness(.5);z-index:-1}
.hqpcard .im{aspect-ratio:4/5;background:center/contain no-repeat}
.hqpcard .tp{position:absolute;top:5px;left:7px;right:7px;display:flex;justify-content:space-between;align-items:flex-start}
.hqpcard .m{font:400 24px/1 Anton,Impact,system-ui;color:#fde047;text-shadow:0 2px 0 #000c}.hqpcard .rr{font:900 8px system-ui;letter-spacing:1px;background:#fde047;color:#3b2300;border-radius:5px;padding:2px 5px}
.hqpcard .nm{padding:6px 6px 7px;background:linear-gradient(135deg,#78350f,#b45309 50%,#78350f);text-align:center;font:900 13px system-ui;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hqpcard::after{content:'';position:absolute;inset:0;background:linear-gradient(115deg,transparent 40%,#ffffff33 50%,transparent 60%);background-size:250% 100%;animation:hqsh 4s linear infinite;pointer-events:none}
.hqpcard.sm .m{font-size:18px}.hqpcard.sm .nm{font-size:11px;padding:4px}
@keyframes hqsh{from{background-position:150% 0}to{background-position:-100% 0}}
/* capítulos */
.hqch{border-radius:20px;padding:12px;margin:12px 0;background:linear-gradient(160deg,var(--c1),var(--c2));box-shadow:0 8px 20px #0006,inset 0 0 0 1px #ffffff22}.hqch.lk{filter:saturate(.45) brightness(.8)}
.hqcn{position:relative;overflow:hidden;display:flex;gap:10px;align-items:center;margin-bottom:10px;padding:10px;border-radius:14px;background:#0003;min-height:64px}.hqcn>*:not(.hqsc){position:relative;z-index:1}
.hqci{font-size:30px;width:48px;height:48px;border-radius:14px;background:#0006;display:flex;align-items:center;justify-content:center;flex:none;animation:hqfloat 3s ease-in-out infinite}.hqct b{font-size:16px}.hqct small{display:block;opacity:.85;margin-top:2px;font-size:12px}
.hqml{display:flex;flex-direction:column;gap:8px}
.hqm{display:flex;align-items:center;gap:10px;text-align:left;border:0;border-radius:14px;padding:10px 12px;background:#00000055;color:#fff;font-family:system-ui;transition:transform .12s}
.hqm:not(:disabled){cursor:pointer}.hqm:not(:disabled):active{transform:scale(.98)}.hqm.cur{background:#ffffff26;box-shadow:0 0 0 2px #fde047;animation:hqp 1.8s ease-in-out infinite}.hqm.ok{background:#16a34a55}.hqm.boss .hqn{background:#fde047;color:#3b2300}
.hqn{width:34px;height:34px;border-radius:50%;background:#ffffff30;display:flex;align-items:center;justify-content:center;font:900 14px system-ui;flex:none}
.hqt{flex:1;min-width:0}.hqt b{display:block;font-size:14px}.hqt small{opacity:.8;font-size:11px}.hqr{font-size:15px}
.hqg{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:12px}.hqpc{cursor:pointer;text-align:center}.hqpn{margin-top:6px;font:900 12px system-ui;background:#8b5cf6;border-radius:10px;padding:6px}
/* pantalla de juego */
.hqs{position:relative;overflow:hidden;isolation:isolate;border-radius:22px;padding:14px;background:linear-gradient(160deg,var(--c1),var(--c2));box-shadow:0 10px 28px #0007,inset 0 0 0 1px #ffffff22;min-height:70vh;display:flex;flex-direction:column;gap:10px}
.hqs>*:not(.hqsc){position:relative;z-index:1}
.hqbr{display:flex;align-items:center;gap:8px}.hqbr button{border:0;border-radius:10px;background:#0005;color:#fff;width:34px;height:34px;font-size:16px;flex:none;cursor:pointer}.hqbt2{flex:1;min-width:0}.hqbt2 small{display:block;opacity:.7;font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.hqbt2 b{font-size:15px}
.hqdt{display:flex;gap:4px}.hqdt i{flex:1;height:4px;border-radius:4px;background:#ffffff30;transition:background .3s}.hqdt i.d{background:#fde047}.hqdt i.c{background:#fff}
.hqsay{flex:1;display:flex;flex-direction:column;gap:12px;justify-content:center;animation:hqin .35s ease-out}
.hqwho{display:flex;align-items:center;gap:12px}.hqwho.r{flex-direction:row-reverse}.hqwho b{font-size:16px;text-shadow:0 2px 6px #000a}
.hqav{width:72px;height:72px;border-radius:50%;border:3px solid #fff5;display:flex;align-items:center;justify-content:center;font-size:36px;background:#334155 center 18%/cover no-repeat;flex:none;box-shadow:0 0 22px var(--g,#fff3);animation:hqfloat 3.2s ease-in-out infinite}.hqav.talk{animation:hqtalk .28s ease-in-out infinite alternate}
.hqbub{min-height:84px;background:#000a;border-radius:6px 20px 20px 20px;padding:16px;font-size:17px;line-height:1.5;box-shadow:inset 0 0 0 1px #ffffff20,inset 4px 0 0 var(--bc,#fff3);cursor:pointer;backdrop-filter:blur(2px)}.hqbub.nar{font-style:italic;background:#000b}
.hqbub:empty::after{content:attr(data-tw)}.hqbub.ty:empty::after{content:none}
.hqqt{background:#0007;border-radius:16px;padding:14px;animation:hqin .35s ease-out}.hqqt p{margin:6px 0 2px;font-size:17px;line-height:1.45}.hqqt small{opacity:.75;display:block;margin-top:6px;line-height:1.45}
.hqtag{display:inline-block;background:#fde047;color:#3b2300;border-radius:8px;padding:2px 9px;font:900 11px system-ui}.hqtag.lose{background:#f87171;color:#450a0a}
.hqend{border:2px solid #fde047;margin-top:4px}
.hqo{display:block;width:100%;text-align:left;border:0;border-radius:14px;padding:14px;background:#ffffff22;color:#fff;font:700 15px/1.35 system-ui;box-shadow:inset 0 0 0 1px #ffffff30;cursor:pointer;animation:hqin .35s ease-out}.hqo:active{transform:scale(.98);background:#ffffff40}.hqpc2{float:right;font-style:normal;font-weight:900;color:#fde047}
.hqhn{display:block;width:100%;border:0;border-radius:12px;padding:10px;background:#fde04722;color:#fde047;font:800 13px system-ui;cursor:pointer}.hqhn:disabled{opacity:.35}
.hqnote{background:#fde04733;border-radius:10px;padding:8px 10px;font:800 13px system-ui;animation:hqin .3s}
.hqbad{display:flex;gap:6px;flex-wrap:wrap}.hqbad span{background:#22c55e44;border-radius:99px;padding:3px 10px;font:800 11px system-ui;box-shadow:inset 0 0 0 1px #4ade8088}
.hqtm{height:6px;border-radius:6px;background:#0006;overflow:hidden}.hqtm i{display:block;height:100%;width:100%;background:linear-gradient(90deg,#22c55e,#fde047,#ef4444);transform-origin:left;animation:hqtm linear forwards}
.hqpt{font:900 11px system-ui;letter-spacing:2px;opacity:.85;text-align:center}.hqpro{flex:1;display:flex;align-items:center;font-size:19px;line-height:1.6;animation:hqin .6s ease-out;margin:0}
.hqpr{justify-content:center}
.hqin2,.hqwn{align-items:stretch;justify-content:center;text-align:center}.hqbig{font:900 18px system-ui;letter-spacing:4px;color:#fde047;animation:hqz .6s ease-out}.hqttl{margin:0;font:400 38px/1.05 Anton,Impact,system-ui;letter-spacing:1px;text-shadow:0 4px 0 #0007;animation:hqz .8s ease-out}.hqsub{opacity:.9;font-size:13px}.hqsub.gold{color:#fde047;font-weight:800;opacity:1}
.hqstr{font-size:46px;letter-spacing:6px;color:#ffffff44}.hqstr span{display:inline-block;opacity:0;animation:hqstar .6s cubic-bezier(.2,1.6,.4,1) forwards}.hqstr span.on{color:#fde047;text-shadow:0 0 18px #fde047aa}.hqstr span:not(.on){opacity:.35;animation:none}
.hqgl{font:400 40px Anton,Impact,system-ui;color:#fdba74;text-shadow:0 3px 0 #0008,0 0 24px #ea580c99;animation:hqz .7s .9s ease-out both}
.hqs>.cfw{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:0}.cf{position:absolute;top:-12px;width:8px;height:14px;border-radius:2px;animation:hqcf 4s linear infinite}
/* rival */
.hqrvi{text-align:center;padding:16px 12px;border-radius:18px;background:radial-gradient(circle at 50% 25%,var(--rc),#0b1020 75%);box-shadow:inset 0 0 0 2px #fff3;animation:hqz .55s ease-out}
.hqrvt{font:900 11px system-ui;letter-spacing:4px;color:#fde047;margin-bottom:8px}.hqrvi .hqrc{width:min(60%,210px);margin:0 auto}
.hqsig{margin-top:10px;font-size:12px;opacity:.9}.hqrvq{font-style:italic;font-size:16px;margin:10px 6px 8px}.hqrvs{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}.hqrvs span{background:#0007;border-radius:99px;padding:4px 12px;font:800 11px system-ui}
.hqrc{position:relative;border-radius:16px;overflow:hidden;background:linear-gradient(160deg,var(--a),var(--b));box-shadow:0 0 0 2px #ffffff55,0 8px 22px #000a;text-align:center}.hqrc.boss{box-shadow:0 0 0 2px #fde047,0 0 24px #fde04766,0 8px 22px #000a}
.hqrc .tp{display:flex;justify-content:space-between;align-items:flex-start;padding:6px 8px}.hqrc .m{font:400 26px/1 Anton,Impact,system-ui;color:#fff;text-shadow:0 2px 0 #000b}.hqrc .rr{font:900 8px system-ui;letter-spacing:1px;background:#000a;border-radius:5px;padding:2px 6px}
.hqrc .em{position:relative;height:104px;display:flex;align-items:center;justify-content:center}.hqrc .e{font-size:68px;filter:drop-shadow(0 6px 10px #000a)}.hqrc .orb{position:absolute;font-style:normal;font-size:20px;left:50%;top:50%;animation:hqorb 4s linear infinite}
.hqrc .nm{padding:8px 6px;background:#000a}.hqrc .nm b{display:block;font:400 17px Anton,Impact,system-ui;letter-spacing:.5px}.hqrc .nm small{opacity:.8;font-size:10px}
.hqrc.sm .em{height:70px}.hqrc.sm .e{font-size:46px}.hqrc.sm .m{font-size:18px}.hqrc.sm .nm b{font-size:13px}.hqrc.sm .nm small{display:none}.hqrc.sm .orb{font-size:14px}
.fx-bob .e{animation:hqfloat 2.4s ease-in-out infinite}.fx-shake .e{animation:hqshk 1.4s ease-in-out infinite}.fx-glow .e{animation:hqglow 2s ease-in-out infinite alternate}.fx-fade .e{animation:hqfade 3s ease-in-out infinite}
.fx-glitch .e{animation:hqglit 2.2s steps(1) infinite}.fx-pulse .e{animation:hqpul2 1.6s ease-in-out infinite}.fx-ice .e{animation:hqglow 2.6s ease-in-out infinite alternate;filter:drop-shadow(0 0 12px #7dd3fc)}.fx-flame .e{animation:hqflame 1.2s ease-in-out infinite alternate}
.hqarena{display:grid;grid-template-columns:1fr auto 1fr;gap:8px;align-items:center}.hqf1,.hqf2{display:flex;flex-direction:column;gap:6px}.hqf1.hit,.hqf2.hit{animation:hqhit .5s}
.hqvs{font:400 28px Anton,Impact,system-ui;color:#fde047;text-shadow:0 0 16px #f59e0b;animation:hqpul2 1s ease-in-out infinite}
.hqhp{height:9px;border-radius:9px;background:#0007;overflow:hidden;box-shadow:inset 0 0 0 1px #fff3}.hqhp i{display:block;height:100%;background:linear-gradient(90deg,#16a34a,#4ade80);transition:width .5s}.hqhp.r i{background:linear-gradient(90deg,#dc2626,#f87171)}
.hqst{display:grid;gap:4px;margin:10px 4px 0;font-size:11px}.hqst div{display:grid;grid-template-columns:96px 1fr 26px;gap:6px;align-items:center;text-align:left}.hqst i{height:7px;border-radius:7px;background:#0006;overflow:hidden}.hqst i b{display:block;height:100%;background:#94a3b8}.hqst .s i b{background:#f87171}.hqst .w i b{background:#4ade80}.hqst em{font-style:normal;font-weight:800}
.hqrd{text-align:center;font:900 13px system-ui;opacity:.85}.hqhin{text-align:center;font-size:12px;background:#0006;border-radius:10px;padding:6px;margin-top:8px}
.hqres{border-radius:16px;padding:14px;text-align:center;animation:hqz .45s ease-out}.hqres.w{background:#16a34a77}.hqres.l{background:#dc262677}.hqres b{display:block;font-size:20px}.hqres span{font-size:12px;opacity:.85}.hqres p{margin:8px 0 0;font-size:15px}.hqrq{display:block;margin-top:6px;font-style:italic;opacity:.9}
/* tienda / power-ups / libre */
.hqdet{margin-top:8px;background:#0005;border-radius:14px;padding:4px 10px}.hqdet summary{cursor:pointer;padding:9px 0;font:800 13px system-ui;list-style:none}.hqdet summary::-webkit-details-marker{display:none}
.hqshop{margin:10px 0}.hqsh{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;font-size:14px}.hqsg{display:grid;gap:8px}
.hqpu,.hqact{display:flex;align-items:center;gap:10px;width:100%;border:0;border-radius:14px;padding:10px 12px;background:#ffffff1c;color:#fff;text-align:left;font-family:system-ui;box-shadow:inset 0 0 0 1px #ffffff2a;cursor:pointer}.hqpu:disabled{opacity:.45;cursor:default}.hqpu.act{background:#22c55e44;opacity:1}
.hqpu .ic,.hqact .ic{font-size:26px;width:40px;height:40px;border-radius:12px;background:#0005;display:flex;align-items:center;justify-content:center;flex:none}.hqpu .tx,.hqact .tx{flex:1;min-width:0}.hqpu b,.hqact b{display:block;font-size:14px}.hqpu small,.hqact small{opacity:.8;font-size:11px}.hqpu .pr,.hqact .pr{font:900 12px system-ui;color:#fde047;white-space:nowrap}
.hqlb{gap:12px}.hqlh{display:flex;gap:12px;align-items:center;background:#0005;border-radius:16px;padding:12px}.hqact{margin-top:0;animation:hqin .4s ease-out both}.hqact:active{transform:scale(.98)}
.hqbo{position:fixed;inset:0;background:#000b;z-index:99;display:flex;align-items:center;justify-content:center}.hqbb{background:#1e1b4b;border-radius:18px;padding:18px;width:min(92vw,360px);text-align:center;color:#fff}
.hqbt{margin-top:8px;font-size:14px}.hqbk{position:relative;height:26px;border-radius:13px;background:#334155;margin:14px 0;overflow:hidden}.hqbk .z{position:absolute;left:38%;width:24%;top:0;bottom:0;background:#22c55e88}.hqbk .c{position:absolute;top:2px;bottom:2px;width:10px;border-radius:5px;background:#fff;left:0}
/* escenas animadas */
.hqsc{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:0;opacity:.6}
.hqsc svg.sk{position:absolute;left:0;right:0;bottom:0;width:100%;height:55%}.hqsc svg .w{animation:hqwin 3s ease-in-out infinite alternate}
.hqsc .car{position:absolute;bottom:5%;left:-10%;width:26px;height:4px;border-radius:4px;background:#fde047;box-shadow:0 0 12px 4px #fde04788,40px 0 0 #ef4444;animation:hqcar 9s linear infinite}.hqsc .car.c2{animation-duration:14s;animation-delay:-5s;bottom:2%;background:#f8fafc}
.hqsc .eq{position:absolute;left:8%;right:8%;bottom:4%;height:55%;display:flex;gap:5px;align-items:flex-end}.hqsc .eq i{flex:1;height:20%;background:linear-gradient(#c4b5fd,#7c3aed);border-radius:3px 3px 0 0;animation:hqeq 1s ease-in-out infinite alternate;animation-delay:var(--d)}
.hqsc .rec{position:absolute;top:10px;right:12px;width:10px;height:10px;border-radius:50%;background:#ef4444;box-shadow:0 0 10px #ef4444;animation:hqblink 1.2s steps(2) infinite}
.hqsc .beam{position:absolute;top:-10%;left:40%;width:34%;height:130%;transform-origin:50% 0;clip-path:polygon(45% 0,55% 0,100% 100%,0 100%);animation:hqbeam 4s ease-in-out infinite alternate;mix-blend-mode:screen}
.hqsc .lamp{position:absolute;top:0;left:18%;width:3px;height:26%;background:#000a}.hqsc .lamp::after{content:'';position:absolute;left:-60px;top:100%;width:123px;height:260px;background:linear-gradient(#fde04799,transparent);clip-path:polygon(40% 0,60% 0,100% 100%,0 100%);animation:hqfl 4s infinite}
.hqsc .rain{position:absolute;inset:0;background:repeating-linear-gradient(105deg,transparent 0 12px,#9cc9ff55 12px 13px);background-size:30px 60px;animation:hqrain .45s linear infinite;opacity:.5}
.hqsc .crowd{position:absolute;left:0;right:0;bottom:0;height:34%;background:radial-gradient(circle at 11px 9px,#000a 8px,transparent 9px),radial-gradient(ellipse at 11px 32px,#000a 13px,transparent 14px);background-size:22px 34px;animation:hqbob .8s ease-in-out infinite alternate}
.hqsc .fl{position:absolute;top:-40px;width:150px;height:150px;border-radius:50%;background:radial-gradient(#fffa,#fde04744 50%,transparent 70%);animation:hqpul 2.4s ease-in-out infinite alternate}.hqsc .fl.a{left:6%}.hqsc .fl.b{right:6%;animation-delay:-1.2s}
.hqsc .spot{position:absolute;bottom:-10%;left:45%;width:26%;height:130%;transform-origin:50% 100%;background:linear-gradient(#7dd3fc66,#ffffff00);clip-path:polygon(0 0,100% 0,60% 100%,40% 100%);animation:hqbeam 5s ease-in-out infinite alternate;mix-blend-mode:screen}
.hqsc .sp{position:absolute;bottom:-6px;width:4px;height:4px;border-radius:50%;background:currentColor;box-shadow:0 0 8px currentColor;opacity:0;animation:hqup 6s linear infinite}
@keyframes hqm{from{left:0}to{left:calc(100% - 10px)}}@keyframes hqin{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}@keyframes hqz{from{opacity:0;transform:scale(.8)}to{opacity:1;transform:none}}@keyframes hqtm{from{transform:scaleX(1)}to{transform:scaleX(0)}}@keyframes hqp{50%{box-shadow:0 0 0 4px #fde04755}}
@keyframes hqfloat{50%{transform:translateY(-5px)}}@keyframes hqtalk{from{transform:scale(1)}to{transform:scale(1.07) translateY(-2px)}}@keyframes hqstar{from{opacity:0;transform:scale(0) rotate(-90deg)}to{opacity:1;transform:none}}
@keyframes hqcf{to{transform:translateY(560px) rotate(540deg)}}@keyframes hqshk{0%,100%{transform:none}25%{transform:translateX(-4px) rotate(-3deg)}75%{transform:translateX(4px) rotate(3deg)}}
@keyframes hqglow{from{filter:drop-shadow(0 0 4px #fff6)}to{filter:drop-shadow(0 0 18px #fff)}}@keyframes hqfade{50%{opacity:.35}}@keyframes hqglit{0%,86%,100%{transform:none}88%{transform:translateX(-6px) skewX(8deg);filter:hue-rotate(90deg)}92%{transform:translateX(6px)}}
@keyframes hqpul2{50%{transform:scale(1.08)}}@keyframes hqflame{from{filter:drop-shadow(0 0 4px #f97316)}to{filter:drop-shadow(0 -6px 16px #ef4444)}}@keyframes hqorb{from{transform:rotate(0) translateX(46px) rotate(0)}to{transform:rotate(360deg) translateX(46px) rotate(-360deg)}}
@keyframes hqhit{0%,100%{transform:none;filter:none}20%{transform:translateX(-8px);filter:brightness(2) saturate(2)}40%{transform:translateX(8px)}60%{transform:translateX(-5px)}80%{transform:translateX(5px)}}
@keyframes hqwin{0%{opacity:.1}100%{opacity:1}}@keyframes hqcar{to{left:110%}}@keyframes hqeq{to{height:var(--h)}}@keyframes hqblink{50%{opacity:.15}}@keyframes hqbeam{from{transform:rotate(var(--a1))}to{transform:rotate(var(--a2))}}
@keyframes hqfl{0%,100%,46%{opacity:1}48%{opacity:.2}50%{opacity:.9}52%{opacity:.15}54%{opacity:1}}@keyframes hqrain{to{background-position:-30px 60px}}@keyframes hqbob{to{transform:translateY(-5px)}}@keyframes hqpul{to{opacity:.4;transform:scale(1.2)}}@keyframes hqup{10%{opacity:1}to{transform:translateY(-280px);opacity:0}}
.hqcb{text-align:center;font:900 14px system-ui;color:#3b2300;background:linear-gradient(135deg,#fde047,#f59e0b);border-radius:12px;padding:8px;animation:hqz .35s ease-out;box-shadow:0 0 18px #f59e0b88}.hqcb.fin{background:linear-gradient(135deg,#f472b6,#f59e0b,#fde047);font-size:16px;animation:hqz .4s ease-out,hqpul2 .8s .4s ease-in-out infinite}
.hqdf{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:10px}.hqdf button{border:0;border-radius:12px;padding:8px 4px;background:#0005;color:#fff;font-family:system-ui;cursor:pointer;box-shadow:inset 0 0 0 1px #ffffff22}.hqdf button b{display:block;font-size:13px}.hqdf button small{display:block;font-size:9px;opacity:.75;margin-top:2px;line-height:1.25}.hqdf button.on{background:linear-gradient(135deg,#8b5cf6,#6d28d9);box-shadow:0 0 0 2px #fde047}
.hqdf1{margin-top:10px;background:#0005;border-radius:12px;padding:9px 12px;box-shadow:inset 0 0 0 1px #ffffff22}.hqdf1 b{display:block;font-size:13px}.hqdf1 small{opacity:.8;font-size:11px}
.hqph2{margin:8px 0;padding:8px 10px;border-radius:12px;background:linear-gradient(135deg,#7f1d1d,#b91c1c);font-size:12px;text-align:center;box-shadow:0 0 18px #ef444488;animation:hqpul2 2.2s ease-in-out infinite}
.hqbl{font-style:normal;font-size:10px;opacity:.9;background:#0006;border-radius:6px;padding:1px 5px;margin-left:4px;white-space:nowrap}
.hqsl{display:flex;gap:12px;align-items:center;background:linear-gradient(135deg,#1e1b4b,#312e81);border-radius:16px;padding:12px;margin-top:10px;box-shadow:inset 0 0 0 1px #ffffff25,0 6px 16px #0005}
.hqsl.empty{background:#0004;box-shadow:inset 0 0 0 2px #ffffff30;cursor:pointer}
.hqsl .hqsa{width:58px;height:74px;border-radius:12px;background:#0006 center/cover no-repeat;flex:none;box-shadow:0 0 0 2px #fde047}
.hqsl .hqsn2{width:58px;height:58px;border-radius:14px;background:#0006;display:flex;align-items:center;justify-content:center;font:400 28px Anton,Impact,system-ui;color:#fde047;flex:none}
.hqsl .hqsi{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px}.hqsl .hqsi b{font-size:15px}.hqsl .hqsi small{opacity:.8;font-size:11px;line-height:1.4}
.hqsl .hqsb{display:flex;flex-direction:column;gap:6px;flex:none}.hqsl .hqsb button{border:0;border-radius:10px;padding:9px 11px;font:800 12px system-ui;color:#fff;cursor:pointer;background:linear-gradient(135deg,#8b5cf6,#6d28d9)}.hqsl .hqsb button.del{background:#7f1d1d}
.hqbtn.alt2{background:linear-gradient(135deg,#6366f1,#4338ca)}
.hqsq{display:grid;gap:6px;margin-bottom:10px}.hqsq span{background:#0004;border-radius:10px;padding:7px 10px;font-size:11px;box-shadow:inset 0 0 0 1px #ffffff1c}.hqsq span.ok{background:#16a34a44}.hqsq b{display:block;font-size:12px}.hqsq small{opacity:.8}
.hqrx{display:flex;gap:10px;align-items:center;text-align:left;background:#0007;border-radius:14px;padding:10px;margin-top:10px;animation:hqin .4s ease-out;box-shadow:inset 0 0 0 1px #ffffff22}.hqrx .hqav{width:48px;height:48px;font-size:24px;animation:none}.hqrx b{font-size:13px}.hqrx p{margin:2px 0 0;font-size:14px;line-height:1.4;font-style:italic}
.hqdh{font:900 13px system-ui;letter-spacing:1px;margin-top:4px;opacity:.9}.hqdr{display:flex;gap:10px;align-items:center;background:#0005;border-radius:12px;padding:8px 10px}.hqdr .ic{font-size:22px;width:36px;height:36px;border-radius:10px;background:#0006;display:flex;align-items:center;justify-content:center;flex:none}.hqdr b{display:block;font-size:13px}.hqdr small{opacity:.75;font-size:11px}.hqdr.unk{opacity:.55}.hqdr.no{opacity:.75}.hqdr.ok{box-shadow:inset 0 0 0 1px #4ade8066}
.hqpcard .ti{padding:3px 4px;background:#000c;text-align:center;font-size:13px;letter-spacing:3px}
.hqpcard.fr1{box-shadow:0 0 0 2px #4ade80,0 8px 22px #000a,0 0 24px #4ade8088}.hqpcard.fr2{box-shadow:0 0 0 2px #22d3ee,0 8px 22px #000a,0 0 24px #22d3ee88}.hqpcard.fr3{box-shadow:0 0 0 3px #a78bfa,0 8px 22px #000a,0 0 28px #a78bfaaa}.hqpcard.fr4{box-shadow:0 0 0 3px #f472b6,0 8px 22px #000a,0 0 28px #f472b6aa}.hqpcard.fr5{box-shadow:0 0 0 3px #fb923c,0 8px 22px #000a,0 0 30px #fb923ccc}.hqpcard.fr6{animation:hqrb 3s linear infinite}
@keyframes hqrb{0%{box-shadow:0 0 0 3px #f87171,0 0 32px #f87171cc}20%{box-shadow:0 0 0 3px #fde047,0 0 32px #fde047cc}40%{box-shadow:0 0 0 3px #4ade80,0 0 32px #4ade80cc}60%{box-shadow:0 0 0 3px #22d3ee,0 0 32px #22d3eecc}80%{box-shadow:0 0 0 3px #a78bfa,0 0 32px #a78bfacc}100%{box-shadow:0 0 0 3px #f87171,0 0 32px #f87171cc}}

/* moneda del modo historia */
.hqcoin{width:1.2em;height:1.2em;vertical-align:-.22em;display:inline-block;flex:none;filter:drop-shadow(0 1px 1px #0009)}
.hqgold .hqcoin,.hqgl .hqcoin,.hqdp .hqcoin{animation:hqcf 3.2s ease-in-out infinite}
@keyframes hqcf{0%,70%,100%{transform:none}85%{transform:scaleX(.15)}}
/* pantalla de dificultad */
.hqdl{display:flex;flex-direction:column;gap:12px}
.hqdc{position:relative;overflow:hidden;display:flex;align-items:center;gap:12px;width:100%;text-align:left;border:0;border-radius:20px;padding:14px;color:#fff;font-family:system-ui;cursor:pointer;background:linear-gradient(135deg,var(--a),var(--b));box-shadow:0 8px 20px #0006,inset 0 0 0 1px #ffffff2e;transition:transform .15s;animation:hqin .5s both}
.hqdc:nth-child(2){animation-delay:.08s}.hqdc:nth-child(3){animation-delay:.16s}.hqdc:nth-child(4){animation-delay:.24s}
.hqdc:active{transform:scale(.97)}
.hqdc::after{content:'';position:absolute;inset:0;background:linear-gradient(115deg,transparent 40%,#ffffff22 50%,transparent 60%);background-size:250% 100%;animation:hqsh 5s linear infinite;pointer-events:none}
.hqdc.kf{--a:#15803d;--b:#052e16;--p:#86efac}.hqdc.kn{--a:#4f46e5;--b:#1e1b4b;--p:#a5b4fc}.hqdc.kd{--a:#ea580c;--b:#431407;--p:#fdba74}.hqdc.kh{--a:#b91c1c;--b:#0a0000;--p:#fca5a5;animation:hqin .5s .32s both,hqhc 2s 1s ease-in-out infinite}
.hqdi{flex:none;width:56px;height:56px;border-radius:17px;background:#0005;display:flex;align-items:center;justify-content:center;font-size:32px;box-shadow:inset 0 0 0 1px #ffffff33}
.hqdb{flex:1;min-width:0;display:flex;flex-direction:column;gap:6px}
.hqdb>b{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
.hqdn{font-size:19px;font-weight:900;display:flex;flex-wrap:wrap;align-items:center;gap:6px}
.hqdn em{font:800 8.5px system-ui;font-style:normal;letter-spacing:1px;text-transform:uppercase;background:#fecaca;color:#450a0a;border-radius:6px;padding:2px 6px}
.hqdp{display:inline-flex;align-items:center;gap:5px;background:#0006;border-radius:99px;padding:3px 10px 3px 7px;font:900 13px system-ui;color:#fdba74;box-shadow:inset 0 0 0 1px #fb923c55}.hqdp small{font-weight:600;font-size:9px;color:#fff;opacity:.75}
.hqds{font-size:12px;opacity:.9;line-height:1.4}
.hqdm{display:flex;gap:12px;flex-wrap:wrap;margin-top:2px}.hqdm>span{display:flex;flex-direction:column;gap:3px}.hqdm small{font:800 9px system-ui;letter-spacing:.8px;text-transform:uppercase;opacity:.7}
.hqpips{display:flex;gap:3px}.hqpips i{width:13px;height:6px;border-radius:3px;background:#ffffff30}.hqpips i.on{background:var(--p);box-shadow:0 0 6px var(--p)}
@keyframes hqhc{50%{box-shadow:0 8px 20px #0006,0 0 0 2px #ef4444,0 0 26px #ef4444aa}}
.hqopts{display:flex;flex-direction:column;gap:10px}.hqag{display:flex;flex-direction:column;gap:12px}.hqk{display:none}
.hqpgl{display:block;font:700 11px system-ui;color:#fde68a;margin-top:2px}.hqpgx{font-size:12px!important;line-height:1.6;background:#0004;border-radius:10px;padding:8px 10px}
.hqdp.pg{align-self:flex-start;color:#fde68a;box-shadow:inset 0 0 0 1px #facc1555}
@media(min-width:700px){.hqw{padding-top:24px}.hqbub{font-size:19px}.hqttl{font-size:52px}}
@media(min-width:1000px){
.hqw{max-width:1240px;padding:28px 32px 90px}
.hqhome{display:grid;grid-template-columns:400px minmax(0,1fr);gap:22px;align-items:start}
.hqL{position:sticky;top:14px;max-height:calc(100vh - 28px);overflow:auto;scrollbar-width:none}.hqL::-webkit-scrollbar{display:none}
.hqR .hqch{margin:0 0 16px}.hqR .hqml{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}
.hqR .hqsq{grid-template-columns:repeat(3,minmax(0,1fr))}
.hqcw{width:150px}.hqmed span{font-size:54px}
.hqs{padding:28px 40px;min-height:78vh;gap:16px}
.hqsay{display:grid;grid-template-columns:230px minmax(0,1fr);gap:34px;align-items:center}
.hqsay .hqwho{flex-direction:column;justify-content:center;text-align:center;gap:10px}.hqsay .hqwho.r{order:2}
.hqsay:has(.hqwho.r){grid-template-columns:minmax(0,1fr) 230px}
.hqsay .hqav{width:190px;height:190px;font-size:96px;border-width:4px}.hqsay .hqwho b{font-size:20px}
.hqsay .hqbub{min-height:170px;font-size:23px;padding:26px 30px;display:flex;align-items:center}
.hqqt p{font-size:20px}.hqqt{padding:20px 24px}
.hqopts{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:12px}
.hqo{font-size:17px;padding:18px 20px;display:flex;align-items:center;gap:12px;min-height:76px}
.hqk{display:inline-flex;align-items:center;justify-content:center;flex:none;min-width:26px;height:26px;border-radius:7px;background:#0007;font:900 12px system-ui;box-shadow:inset 0 0 0 1px #fff4}
.hqarena{max-width:820px;width:100%;margin:0 auto;gap:34px}.hqf1,.hqf2{max-width:250px;width:100%;margin:0 auto}
.hqrvi{display:grid;grid-template-columns:minmax(0,230px) minmax(0,1fr);gap:8px 28px;align-items:center;text-align:left;padding:24px 28px}
.hqrvi>*{grid-column:2}.hqrvi .hqrvt{margin:0}.hqrvi .hqrc{grid-column:1;grid-row:1/7;width:100%}.hqrvi .hqrvs{justify-content:flex-start}.hqrvi .hqst{margin:10px 0 0}
.hqrvq{font-size:19px}
.hqdl{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.hqag{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
.hqg{grid-template-columns:repeat(auto-fill,minmax(180px,1fr))}
.hqsl{max-width:860px;margin-left:auto;margin-right:auto}
.hqbtn{max-width:520px;margin-left:auto;margin-right:auto}.hqhome .hqbtn{max-width:none}
.hqttl{font-size:60px}.hqpro{font-size:24px;max-width:860px;margin-left:auto;margin-right:auto}
.hqbar{height:10px}
.hqbtn:hover,.hqo:hover,.hqpu:not(:disabled):hover,.hqact:hover,.hqdc:hover,.hqpc:hover,.hqm:not(:disabled):hover,.hqsl:hover,.hqhn:not(:disabled):hover,.hqsb button:hover{filter:brightness(1.14);transform:translateY(-2px)}
.hqlk:hover{opacity:1}.hqbub:hover{box-shadow:inset 0 0 0 1px #ffffff40,inset 4px 0 0 var(--bc,#fff3)}
}
`;
document.head.appendChild(stl);
})();
