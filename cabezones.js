/* ===== Cabezones: un muñeco por MC, con la foto de su carta ===== */
(function(){
let CFG={},loaded=false,q='',filtro='all',votesBusy=false,adm={k:''},admMsg='';
const key=n=>String(n||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9ñ]/g,'');
/* Todas las cartas (fijas y del panel) agrupadas por MC; manda la más reciente */
function lista(){const m=new Map();ALB.forEach(c=>{if(!c||!c.img)return;const k=key(c.n);if(k.startsWith('toylo'))return;const o=m.get(k);const p=BASE[k]&&BASE[k].y;if(!o||(String(o.y)!==p&&(String(c.y)===p||String(c.y)>String(o.y))))m.set(k,c)});
 return [...m].map(([k,c])=>({k,n:c.n,lg:c.lg,img:c.img})).sort((a,b)=>a.n.localeCompare(b.n,'es'))}
/* MCs de tus votos (en parejas cuenta cada uno) */
var KEEP=[],TIT='',perfil='';
/* total de cabezones de un usuario (para Rendimiento) */
window.cbzCuenta=(votos,guardados)=>{const s=new Set([...(guardados||KEEP),...votados(votos||[])]);return lista().filter(c=>s.has(c.k)).length};
function votados(votos){const s=new Set(votos===undefined?KEEP:[]);((votos===undefined?S.myVotes:votos)||[]).filter(v=>v.mz!==0).forEach(v=>(window.odNombres?odNombres(v):[v.a,v.b]).forEach(n=>{if(!n)return;s.add(key(n));String(n).split(/\s*(?:\/|&|\+|,)\s*/).forEach(p=>s.add(key(p)))}));if([...s].some(x=>x.startsWith('toylo')))s.add('jaze');return s}
function cargar(){
 if(!loaded&&FB&&FB.db){loaded=true;FB.fm.getDoc(FB.fm.doc(FB.db,'config','cabezones')).then(d=>{CFG=(d.exists()&&d.data().m)||{};if(S.v==='cabezones'||(S.v==='admin'&&S.admTab==='cartas'))R()}).catch(()=>{loaded=false})}
 if(S.me&&!S.myVotes&&!votesBusy){votesBusy=true;cleanMine().then(v=>{S.myVotes=v;votesBusy=false;if(S.v==='cabezones'){R();aviso()}}).catch(()=>{votesBusy=false})}
 else if(S.me&&S.myVotes)setTimeout(aviso,0)}
/* Un solo aviso con los que ya tienes */
function aviso(){try{if(window.cbzTouring)return;const k='cbz_visto_'+S.me.uid;if(localStorage.getItem(k))return;const v=votados(),n=lista().filter(c=>v.has(c.k)).length;if(!n)return;localStorage.setItem(k,'1');
 const el=document.createElement('div');el.className='cbz-ov';el.innerHTML=`<div class="cbz-msg"><b>🎉 ¡Tienes ${n} cabezón${n===1?'':'es'}!</b><p>Se desbloquearon con las batallas que ya votaste.</p><button class="btn">Ver mi colección</button></div>`;el.onclick=()=>el.remove();document.body.appendChild(el)}catch(e){}}
/* Muñeco dibujado: cada rasgo se elige en el panel */
const DEF={s:0,h:0,hc:1,b:0,r:0,c:0,m:0,gc:0,x:0,f:0};
const SKIN=['#f4c6a1','#fbdcc4','#d9a074','#b07650','#7a4d33'];
const HC=['#1d1613','#6b4224','#a9713d','#e3bd63','#b5462c','#d9d9d9','#efe6c8','#f2b8a8'];
const ROPA=['#232228','#e8e8ea','#b91c1c','#1d4ed8','#15803d','#6d28d9','#b45309','#facc15','#9ca3af'];
const OPT={f:['Diseño',['Masculino','Femenino']],s:['Piel',['Clara','Muy clara','Morena','Tostada','Oscura']],h:['Peinado',['Corto en punta','Rapado','Rizado','Largo','Gorra','Calvo','Gorro','Degradado','Rizos largos','Recogido','Mohicano','Trenzas','Afro','Tupé','Raya al lado','Flequillo','Coleta alta','Melena lisa','Dos coletas','Moño alto','Corte bob']],hc:['Color de pelo',['Negro','Castaño','Castaño claro','Rubio','Pelirrojo','Canoso','Platino','Rubio rosado']],b:['Barba',['Sin barba','Perilla','Barba completa','Bigote']],r:['Accesorio',['Ninguno','Cadena','Gafas','Gafas y cadena','Gafas de sol','Gafas de sol y cadena']],c:['Ropa',['Negra','Blanca','Roja','Azul','Verde','Morada','Naranja','Amarilla','Gris']],gc:['Color de gorra',['Como la ropa','Negra','Blanca','Roja','Azul','Verde','Morada','Naranja','Amarilla','Gris']],x:['Seña propia',['Ninguna','Máscara','Bandera','Medalla','Franja en la ropa','Pañuelo','Tatuajes','Trofeo','Tapabocas']],m:['Mueca',['Media sonrisa','Sonrisa abierta','Serio','Sorprendido']]};
const BASE={
gazir:{y:'2021-2022',hc:0,h:7,x:2},bnet:{y:'2020',h:7,hc:2,b:1,r:1,x:7},chuty:{y:'2024',h:7,hc:1,b:2,c:0,x:7},
aczino:{y:'2019',s:2,h:4,gc:2,c:1,x:4},wos:{y:'2018',h:7,hc:2,m:1},
mecha:{y:'2024',h:6,gc:1,c:1,x:5},papo:{y:'2021-2022',h:7,hc:1,b:2,r:1},vallest:{y:'2023',s:2,h:4,gc:9,c:7,x:7},
elmenor:{y:'2024',h:7,hc:0,c:2,x:6,m:3},teorema:{y:'2019',s:2,h:2,hc:0,r:3,m:1},jaze:{y:'2020',h:8,hc:0,c:1,m:2},
nitro:{y:'2021-2022',s:2,h:7,hc:0,b:1,m:2},loboestepario:{y:'2023',s:2,h:9,hc:1,b:2,r:1,c:8,x:6},
replik:{y:'2018',h:1,hc:1,c:1,m:1},stuart:{y:'2020',h:7,hc:6,x:7,m:2},dani:{y:'2018',h:7,hc:7,c:7},
walls:{y:'2018',h:4,gc:1,hc:1,m:1},trueno:{y:'2019',h:2,hc:0,x:3},ricto:{y:'2020',s:2,h:6,gc:9,hc:0,b:2,c:1,m:1},
rapder:{y:'2020',s:2,h:7,b:1,c:8,x:7},larrix:{y:'2023',h:7,hc:1,c:1,x:7},letra:{y:'2023',s:2,h:4,gc:1,c:0,x:7},skill:{y:'2023',s:2,h:2,hc:0,c:0,m:1},sweetpain:{y:'2020',s:2,h:7,hc:0,b:2,c:0,x:4},
marithea:{y:'2023',f:1,s:4,h:8,hc:0,c:5,m:1},nekroos:{y:'2021-2022',s:2,h:7,hc:0,c:8,m:1},mnak:{y:'2021-2022',s:2,h:6,gc:1,b:2,r:1,c:7},cacha:{y:'2023',s:2,h:0,hc:7,r:1,c:0,x:6},mp:{y:'2023',s:2,h:4,gc:1,c:0,x:4},
dybbuk:{y:'2024',h:7,hc:1,b:2,c:0,x:6},skiper:{y:'2021-2022',s:2,h:7,hc:0,c:5,m:3},chang:{y:'2023',s:2,h:3,hc:0,r:3,c:1,x:4},mks:{y:'2019',h:7,hc:0,r:1,c:1,m:1},jonybeltran:{y:'2023',s:2,h:1,hc:0,b:1,c:0,x:6},
zasko:{y:'2019',h:4,gc:1,hc:1,b:2,r:1,c:1,x:3},skone:{y:'2017',s:1,h:0,hc:4,c:2,m:2},filosofo:{y:'2021-2022',s:2,h:6,gc:2,hc:3,b:1,c:1,x:6},lokillo:{y:'2021-2022',s:2,h:7,hc:0,b:2,c:7},vijaykesh:{y:'2021-2022',h:3,hc:0,c:3,m:1},
acertijo:{y:'2019',h:7,hc:1,c:3,x:7},rc:{y:'2020',s:2,h:7,hc:0,r:2,c:0,m:1},metalinguistica:{y:'2023',s:2,h:2,hc:0,c:1,x:4},pepegrillo:{y:'2020',s:3,h:6,gc:2,b:2,r:5,c:1},reverse:{y:'2023',s:2,h:2,hc:0,c:3,x:4},
basek:{y:'2021-2022',s:2,h:4,gc:1,hc:0,b:2,c:1,m:2},sub:{y:'2019',h:0,hc:2,r:1,c:5,x:6},drose:{y:'2019',s:2,h:7,hc:0,c:0,m:2},klan:{y:'2020',s:2,h:4,gc:1,b:1,r:1,c:0,x:5},dtoke:{y:'2023',h:4,gc:2,hc:1,b:2,c:1,x:6},
joqqer:{y:'2021-2022',s:2,h:4,gc:6,hc:0,b:2,c:0,m:2},blon:{y:'2018',s:2,h:2,hc:1,b:1,c:1},nacho:{y:'2020',s:2,h:7,hc:0,c:0},stick:{y:'2020',s:2,h:1,b:2,c:6,x:4},jessepungaz:{y:'2023',h:8,hc:0,r:5,c:1},
anubis:{y:'2023',h:4,gc:1,c:0,m:1},kian:{y:'2021-2022',s:2,h:7,hc:0,c:1,m:1},jota:{y:'2020',s:2,h:6,gc:2,b:1,c:1,x:4},rodamiento:{y:'2023',s:3,h:2,hc:0,r:2,c:2},sarasocas:{y:'2021-2022',f:1,h:3,hc:1,c:2,m:1},
alek:{y:'2024',s:3,h:2,hc:0,c:0},dominic:{y:'2023',s:2,h:6,gc:2,c:4,m:3},errece:{y:'2017',h:4,gc:1,b:1,c:0},kaiser:{y:'2019',s:2,h:1,b:1,c:7,x:4},ctz:{y:'2023',h:0,hc:0,c:0,m:1},
carpediem:{y:'2021-2022',h:4,gc:4,c:1,x:7},puppy:{y:'2023',s:4,h:1,c:1,m:2},dante:{y:'2021-2022',s:2,h:4,gc:4,b:2,c:7},arkano:{y:'2017',h:7,hc:2,c:8,m:1},tata:{y:'2021-2022',h:6,gc:4,hc:0,b:2,c:0,x:6},
exodolirical:{y:'2023',s:3,h:2,hc:0,c:3,x:4},blackcode:{y:'2023',s:2,h:6,gc:2,b:1,r:1,c:2,x:4},invert:{y:'2017',h:4,gc:3,r:1,c:0,m:1},bta:{y:'2019',h:7,hc:3,c:6,x:4},jackadrenalina:{y:'2019',h:7,hc:0,c:0,m:2},
tirpa:{y:'2020',s:2,h:7,hc:0,b:2,c:3},yoiker:{y:'2020',s:2,h:9,hc:0,b:2,c:1,x:6},strike:{y:'2020',s:2,h:1,c:4,m:1},snk:{y:'2023',s:2,h:4,gc:1,c:0},tomcrowley:{y:'2021-2022',h:7,hc:2,b:2,c:8},
bigkillah:{y:'2021-2022',s:2,h:4,gc:1,b:2,c:8},le33:{y:'2023',s:1,h:7,hc:0,c:0,m:2},coloso:{y:'2023',s:2,h:7,hc:0,b:2,c:8},zaina:{y:'2021-2022',h:7,hc:2,c:8},diegomc:{y:'2023',s:2,h:7,hc:0,c:6},
sawielekipo:{y:'2021-2022',h:7,hc:1,b:2,r:4,c:0},zaki:{y:'2023',s:2,h:6,gc:2,c:1},airon:{y:'2023',s:3,h:4,gc:1,b:1,r:1,c:0,x:6},zticma:{y:'2021-2022',s:2,h:7,hc:0,r:1,c:3,m:1},newera:{y:'2020',h:7,hc:6,c:0},
katra:{y:'2021-2022',s:2,h:6,gc:2,b:2,r:5,c:0},gsony:{y:'2023',s:2,h:4,gc:1,c:8,x:6},mrego:{y:'2021-2022',s:2,h:7,hc:0,b:2,r:4,c:1},lancerlirical:{y:'2021-2022',s:2,h:4,gc:1,b:2,c:0,x:6},aricarrillo:{y:'2023',s:3,h:6,gc:6,c:1},
force:{y:'2019',h:7,hc:5,c:0,m:2},wolf:{y:'2020',s:2,h:7,hc:0,c:3,x:4},jokker:{y:'2020',s:2,h:4,gc:1,c:8,x:4},naista:{y:'2021-2022',s:2,h:7,hc:6,b:2,c:8,m:2},yartzi:{y:'2023',s:3,h:1,r:5,c:0},
aldahir:{y:'2023',s:3,h:4,gc:2,c:8,x:6},kenzingle:{y:'2023',s:2,h:4,gc:5,b:1,c:8},hander:{y:'2021-2022',s:2,h:4,gc:1,b:1,c:1},mounts:{y:'2023',h:7,hc:1,r:2,c:1},kmbra:{y:'2024',s:2,h:6,gc:1,b:2,c:0},
potencia:{y:'2019',s:2,h:4,gc:1,r:3,c:0,m:2},stigma:{y:'2019',s:2,h:7,hc:0,c:0},garza:{y:'2020',s:2,h:4,gc:1,c:0},litzen:{y:'2020',s:2,h:7,hc:0,c:1,m:2},mito:{y:'2023',s:2,h:7,hc:0,c:1,x:4},
dac:{y:'2023',s:1,h:7,hc:0,c:3,m:2},nasircatriel:{y:'2024',s:2,h:4,gc:9,c:6},ritmodelia:{y:'2023',s:2,h:5,b:1,r:4,c:8},jno:{y:'2021-2022',s:2,h:4,gc:1,b:2,r:2,c:0},erreka:{y:'2021-2022',s:2,h:4,gc:2,b:2,c:2},
eleven:{y:'2021-2022',s:2,h:7,hc:0,b:1,c:0,x:6},majestic:{y:'2023',s:2,h:7,hc:0,c:1,m:1},mcklopedia:{y:'2019',h:2,hc:0,c:0,m:1},khan:{y:'2020',h:4,gc:1,c:8,x:8},esezeta:{y:'2020',s:2,h:2,hc:0,c:1},
bone:{y:'2020',s:2,h:7,hc:0,b:1,c:0,x:6},choque:{y:'2020',s:2,h:4,gc:1,r:1,c:0},ramset:{y:'2020',s:2,h:7,hc:0,c:1,x:4},jaff:{y:'2023',s:2,h:1,c:7,r:1},barto:{y:'2024',s:2,h:4,gc:1,b:1,c:8},
switch:{y:'2023',s:2,h:7,hc:1,c:1},satim:{y:'2023',s:2,h:6,gc:1,c:0,m:1},nasho:{y:'2023',s:2,h:7,hc:0,c:1,x:6},jairwong:{y:'2023',s:3,h:7,hc:0,r:1,c:1},gavyria:{y:'2021-2022',s:2,h:2,hc:0,r:2,c:2},
nko:{y:'2021-2022',s:2,h:9,hc:0,b:2,r:1,c:0},rbn:{y:'2023',s:2,h:4,gc:2,c:5,x:6},jesuslc:{y:'2023',h:7,hc:1,b:2,m:2,c:0},michu:{y:'2024',h:7,hc:1,b:1,c:0,x:4},lobolopez:{y:'2023',s:2,h:4,gc:1,r:2,c:0,m:2},
ghost:{y:'2021-2022',s:2,h:4,gc:2,c:0,m:2},pieropistas:{y:'2023',s:2,h:4,gc:2,r:4,c:2},racso:{y:'2023',h:4,gc:3,r:1,c:5}};
const rasgos=k=>{const b=BASE[k],c=CFG[k];return{...DEF,...b,...(b&&b.f&&c&&c.f==null?{}:c)}};
function svg(t){const sk=SKIN[t.s]||SKIN[0],hc=HC[t.hc]||HC[0],rp=ROPA[t.c]||ROPA[0],gc=ROPA[t.gc-1]||rp,K='stroke="#1c1411" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"',ln=(d,c,w)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
 const pelo=[`<path d="M45 82C40 32 68 18 86 17Q104 2 128 15C158 20 161 52 155 82L144 55L132 47L122 58L111 45L99 60L86 45L73 56L66 45Q53 58 45 82Z"/>`,
  `<path d="M46 74C44 8 156 8 154 74Q140 38 100 38T46 74Z" opacity=".85"/>`,
  `<path d="M46 80C28 70 34 46 48 44C44 22 68 14 78 22C86 6 114 6 122 20C136 10 160 24 152 44C168 50 170 72 154 80Q148 48 100 48T46 80Z"/>`,
  `<path d="M46 80C36 2 164 2 154 80L166 150Q150 160 144 140L148 70Q112 66 90 42Q76 66 52 72L56 140Q50 160 34 150Z"/>`,
  `<path d="M45 62C44 4 156 4 155 62Z" fill="${gc}"/><path d="M42 60Q100 44 182 66Q178 78 150 72Q100 58 42 72Z" fill="${gc}"/>`,'',
  `<path d="M45 70C38 0 162 0 155 70Z" fill="${gc}"/><path d="M43 56Q100 44 157 56V74Q100 62 43 74Z" fill="${gc}"/>`,
  `<path d="M49 68C40 30 70 14 102 20C120 4 156 22 152 68Q142 44 124 48Q84 58 62 46Q52 54 49 68Z"/>`,
  `<path d="M42 118C18 96 26 66 42 54C38 26 68 12 86 22C98 4 128 8 134 26C160 24 172 52 158 66C178 84 172 112 154 120L148 74Q128 58 112 66Q94 46 76 66Q62 60 52 78L54 112Z"/>`,
  `<circle cx="100" cy="24" r="19"/><path d="M46 80C36 18 164 18 154 80Q140 46 100 46T46 80Z"/>`][t.h]||(window.PELOS&&PELOS[t.h]?`<path d="${PELOS[t.h][1]}"/>`:'');
 const barba=[``,ln('M84 119Q100 111 116 119',hc,6)+ln('M89 138Q100 144 111 138',hc,8),`<path d="M47 98Q62 112 78 112Q100 104 122 112Q138 112 153 98Q150 150 100 152Q50 150 47 98ZM86 122Q100 136 114 122Z" fill="${hc}" fill-rule="evenodd"/>`,ln('M82 119Q100 109 118 119',hc,7)][t.b]||'';
 const boca=[ln('M88 126Q101 133 114 123','#1c1411',4),`<path d="M84 122Q100 144 116 122Z" fill="#7f1d1d" ${K}/>`,ln('M88 127H112','#1c1411',4),`<ellipse cx="100" cy="128" rx="8" ry="10" fill="#7f1d1d" ${K}/>`][t.m]||'';
 const gafas=t.r==2||t.r==3?`<g fill="none" ${K}><circle cx="76" cy="90" r="15"/><circle cx="124" cy="90" r="15"/><path d="M91 90H109"/></g>`:t.r>3?`<path d="M56 80H96L92 100Q76 108 62 100ZM104 80H144L138 100Q124 108 108 100ZM96 84H104" fill="#111" ${K}/>`:'';
 const cadena=[1,3,5].includes(+t.r)?ln('M86 160Q92 196 100 204Q108 196 114 160','#f2c14e',4)+`<path d="M93 203H107V216L100 224L93 216Z" fill="#f7d77a" ${K}/>`:'';
 const extra=({
 1:`<path d="M52 44Q100 30 148 44V140Q100 158 52 140Z" fill="#8d99a6" ${K}/><circle cx="74" cy="86" r="18" fill="#2f3a1c" stroke="#c9a227" stroke-width="7"/><circle cx="126" cy="86" r="18" fill="#2f3a1c" stroke="#c9a227" stroke-width="7"/><path d="M66 116Q100 134 134 116Q130 142 100 144Q70 142 66 116Z" fill="#111" ${K}/>${ln('M76 123v9M90 128v10M110 128v10M124 123v9','#fff',6)}<path d="M92 36V14H108V36Z" fill="#b7791f" ${K}/>`,
 3:ln('M84 160L100 196L116 160','#f2c14e',5)+`<circle cx="100" cy="207" r="15" fill="#f2c14e" ${K}/>`,
 4:ln('M76 170L100 196L124 170','#7c3aed',11),
 5:`<path d="M82 148Q100 164 118 148L122 162L110 170L114 212H102L98 170L78 162Z" fill="#d9a441" ${K}/>`,
 6:ln('M64 190l8 6M63 202l9 3M130 192l8-5M129 204l9-2M88 146l6 8M112 146l-6 8','#2f5d62',3.5),
 7:`<path d="M134 176H184Q182 210 165 214V232H176V242H142V232H153V214Q136 210 134 176Z" fill="#d8dee6" ${K}/><circle cx="134" cy="219" r="9" fill="${sk}" ${K}/>`,
 8:`<path d="M66 112Q100 100 134 112L128 142Q100 154 72 142Z" fill="#111" ${K}/>${ln('M66 112L48 96M134 112L152 96','#111',3)}`})[t.x]||'';
 const F=+t.f===1;
 const melena=F&&(t.h==3||t.h==8)?`<path d="M48 60C20 90 40 130 26 190Q48 210 74 192L100 150L126 192Q152 210 174 190C160 130 180 90 152 60Z" fill="${hc}" ${K}/>`:'';
 const cara=F?'M49 62C49 24 151 24 151 62V98C150 126 122 150 100 152C78 150 50 126 49 98Z':'M47 62C47 24 153 24 153 62V100C153 135 128 150 100 152C72 150 47 135 47 100Z';
 const cejas=F?ln('M65 74Q76 66 88 72',hc,3.5)+ln('M112 72Q124 66 135 74',hc,3.5):ln('M66 75Q76 69 87 74',hc,6)+ln('M113 74Q124 69 134 75',hc,6);
 const fem=F?ln('M68 86L59 80M70 82L65 74M132 86L141 80M130 82L135 74','#1c1411',3.5)+`<g fill="#f43f5e" opacity=".35"><ellipse cx="65" cy="110" rx="11" ry="7"/><ellipse cx="135" cy="110" rx="11" ry="7"/></g><path d="M86 125Q93 118 100 123Q107 118 114 125Q100 140 86 125Z" fill="#d6336c" ${K}/>`:'';
 const aros=F?'<g fill="none" stroke="#f2c14e" stroke-width="4"><circle cx="43" cy="115" r="9"/><circle cx="157" cy="115" r="9"/></g>':'';
 return `<svg viewBox="0 0 200 290" width="100%" aria-hidden="true"><ellipse cx="100" cy="279" rx="62" ry="9" fill="#0006"/>
 ${t.x==2?`<path d="M74 160Q30 190 26 262Q100 244 174 262Q170 190 126 160Z" fill="#38bdf8" ${K}/>${ln('M46 214H74M126 214H158M48 186V246','#fde047',7)}`:''}
 ${melena}${t.under||''}
 <path d="M76 222H124L121 264H104L100 232L96 264H79Z" fill="#19181e" ${K}/><path d="M79 262H97V276Q97 280 92 280H68Q66 266 79 262ZM103 262H121Q134 266 132 280H108Q103 280 103 276Z" fill="#34333b" ${K}/>
 <path d="${F?'M80 156Q100 148 120 156L126 172Q108 194 132 226H68Q92 194 74 172Z':'M80 156Q100 148 120 156L126 172L130 224H70L74 172Z'}" fill="${rp}" ${K}/><path d="M80 157Q63 164 60 212H73L81 176ZM120 157Q137 164 140 212H127L119 176Z" fill="${rp}" ${K}/>
 <circle cx="66" cy="219" r="9" fill="${sk}" ${K}/><circle cx="134" cy="219" r="9" fill="${sk}" ${K}/><path d="M87 144H113V160H87Z" fill="${rp}" ${K}/>${cadena}${t.body||''}
 <circle cx="46" cy="94" r="13" fill="${sk}" ${K}/><circle cx="154" cy="94" r="13" fill="${sk}" ${K}/><path d="${cara}" fill="${sk}" ${K}/>
 ${cejas}<g fill="#1c1411"><ellipse cx="76" cy="91" rx="8" ry="10"/><ellipse cx="124" cy="91" rx="8" ry="10"/></g><g fill="#fff"><circle cx="79" cy="87" r="3.2"/><circle cx="127" cy="87" r="3.2"/></g>
 ${ln('M99 98Q94 112 103 112','#0004',3.5)}${F?'':barba+boca}${fem}<g fill="${hc}" ${K}>${pelo}</g>${aros}${gafas}${extra}${t.head||''}${t.fin||''}</svg>`}
window.cbzSvg=(k,o)=>svg({...rasgos(k),...o});window.cbzFem=k=>+rasgos(k).f===1;window.cbzPeloBase=k=>+rasgos(k).h;window.cbzPiel=k=>SKIN[rasgos(k).s]||SKIN[0];
function muneco(c,on,i,f){const l=L.find(x=>x.i===c.lg)||{c:'#e53935',c2:'#b71c1c'};
 return `<div data-k="${c.k}" class="cbz${on?'':' off'}" style="--c1:${l.c};--c2:${l.c2};--d:${-(i%9)*.31}s"><div class="cbz-fig">${f?svg(f):vestir(c.k,svg(rasgos(c.k)))}</div>${on?'':'<span class="cbz-q">?</span>'}<div class="cbz-base"><b>${esc(c.n)}</b></div></div>`}
function vestir(k,x,caja){return window.skVestir?skVestir(k,x,caja!==false):x}
function grid(){const v=votados(),k=key(q);const l=lista().filter(c=>(!k||c.k.includes(k))&&(filtro==='all'||(filtro==='si')===v.has(c.k)));
 return l.map((c,i)=>muneco(c,v.has(c.k),i)).join('')||'<p class="mu">No hay cabezones con ese filtro.</p>'}
function cabezonesV(){
 if(!S.me)return `<div class="hero"><span class="kicker">Cabezones</span><h1>Tu vitrina de MCs</h1><p>Crea una cuenta y vota batallas para coleccionarlos.</p></div>`;
 cargar();const all=lista(),v=votados(),n=all.filter(c=>v.has(c.k)).length,pc=all.length?Math.round(n*100/all.length):0;
 const chip=(k,t)=>`<button class="${filtro===k?'on':''}" onclick="cbzF('${k}')">${t}</button>`;
 return `<div class="cbz-hero"><h1>CABEZONES</h1><p>Vota una batalla de un MC (5 min mínimo) y es tuyo. Tócalo para ver su maestría.</p>${TIT?`<p>🏅 ${esc(TIT)}</p>`:''}<button class="cbz-help" onclick="cbzTour()">¿Cómo funciona?</button><br><b>${n}<small>/${all.length}</small></b><div class="cbz-bar"><i style="width:${pc}%"></i></div></div>
 <div class="alch">${chip('all','Todos')}${chip('si','Los míos')}${chip('no','Me faltan')}</div>
 <input class="alq" placeholder="Buscar MC…" value="${esc(q)}" oninput="cbzQ(this.value)">
 <div class="cbz-grid" id="cbzgrid">${S.myVotes?grid():'<p class="mu">Cargando tus votos…</p>'}</div>`}
window.cbzF=k=>{filtro=k;R()};
window.cbzQ=t=>{q=t;const g=document.getElementById('cbzgrid');if(g)g.innerHTML=grid()};
/* ---- Panel: armar el muñeco ---- */
function prev(){const c=lista().find(x=>x.k===adm.k);return c?`<div style="max-width:170px;margin:10px auto">${muneco(c,true,0,adm)}</div>`:''}
let aq='',pend=false;
const hecho=k=>!!(CFG[k]&&CFG[k].h!=null);
/* ¿el nombre contiene lo buscado con una sola letra cambiada? (Bmet → Bnet) */
const casi=(k,q)=>q.length>2&&[...k].some((_,i)=>{const t=k.slice(i,i+q.length);return t.length===q.length&&[...t].filter((x,j)=>x!==q[j]).length===1});
const filtrados=()=>{const q=key(aq),l=lista().filter(c=>!pend||!hecho(c.k));if(!q)return l;const e=l.filter(c=>c.k.includes(q));return e.length?e:l.filter(c=>casi(c.k,q))};
const aviso2=()=>{if(!aq)return '';const f=filtrados();return f.length?'Encontrados: '+f.slice(0,4).map(c=>esc(c.n)).join(', ')+(f.length>4?'…':'')+'. Elígelo en la lista.':'No hay ningún MC con ese nombre.'};
function opciones(){const f=filtrados(),act=adm.k&&!f.some(c=>c.k===adm.k)&&lista().find(c=>c.k===adm.k);
 return `<option value="">Elige un MC… (${f.length})</option>`+(act?[act,...f]:f).map(c=>`<option value="${c.k}"${c.k===adm.k?' selected':''}>${esc(c.n)}${hecho(c.k)?' ✅':''}</option>`).join('')}
/* MC anterior (-1) o siguiente (1) dentro del filtro, por orden alfabético */
function vecino(d){const f=filtrados();if(!f.length)return '';const all=lista().map(c=>c.k),i=all.indexOf(adm.k),o=d>0?f:[...f].reverse();const n=o.find(c=>i<0||(all.indexOf(c.k)-i)*d>0)||o[0];return n.k}
function panel(){cargar();const l=lista(),sel=k=>`<label class="mu" style="display:block">${OPT[k][0]}<select class="alq" onchange="cbzA('${k}',this.value)">${OPT[k][1].map((t,i)=>`<option value="${i}"${adm[k]===i?' selected':''}>${t}</option>`).join('')}</select></label>`,c=l.find(x=>x.k===adm.k),n=l.filter(x=>hecho(x.k)).length;
 return `<div class="card" style="margin-bottom:12px"><h3>🗿 Crear cabezones</h3><p class="mu">Revisados: ${n} de ${l.length}</p>
 <input class="alq" placeholder="Buscar MC…" value="${esc(aq)}" oninput="cbzAQ(this.value)"><p class="mu" id="cbzres">${aviso2()}</p><label class="mu" style="display:flex;align-items:center;gap:8px;margin:6px 0"><input type="checkbox" style="width:20px;height:20px;margin:0;flex:none"${pend?' checked':''} onchange="cbzPend(this.checked)"> Solo sin revisar</label>
 <select class="alq" id="cbzsel" onchange="cbzSel(this.value)">${opciones()}</select>
 <div style="display:flex;gap:8px;margin:8px 0"><button class="btn" onclick="cbzIr(-1)">Anterior</button><button class="btn" onclick="cbzIr(1)">Siguiente</button></div>
 ${c?`<p class="mu">Foto de referencia</p><img src="${c.img}" alt="" style="display:block;max-width:130px;margin:auto;border-radius:12px"><div id="cbzprev">${prev()}</div>${Object.keys(OPT).map(sel).join('')}<button class="btn" onclick="cbzSave()">Guardar muñeco</button> <button class="btn" onclick="cbzSave(1)">Guardar y siguiente</button>${CFG[c.k]?' <button class="btn" onclick="cbzReset()">Restaurar original</button>':''}`:''}<p class="mu">${admMsg}</p></div>`}
window.cbzAQ=t=>{aq=t;const e=document.getElementById('cbzsel');if(e)e.innerHTML=opciones();const r=document.getElementById('cbzres');if(r)r.innerHTML=aviso2()};
window.cbzPend=v=>{pend=v;R()};
window.cbzIr=d=>{const k=vecino(d);if(k)cbzSel(k)};
const guardar=(k,p)=>FB.fm.setDoc(FB.fm.doc(FB.db,'config','cabezones'),{m:{[k]:p}},{merge:true});
window.cbzReset=async()=>{const k=adm.k;if(!confirm('¿Volver al diseño original? Se borran tus cambios de este muñeco.'))return;try{await guardar(k,null);delete CFG[k];adm={...rasgos(k),k};admMsg='✅ Restaurado'}catch(e){admMsg='❌ No se pudo restaurar'}R()};
window.cbzSel=k=>{adm={...rasgos(k),k};admMsg='';R()};
window.cbzA=(k,v)=>{adm[k]=+v;document.getElementById('cbzprev').innerHTML=prev()};
window.cbzSave=async sig=>{const k=adm.k,p={};Object.keys(DEF).forEach(x=>p[x]=adm[x]);const next=sig?vecino(1):'';try{await guardar(k,p);CFG[k]=p;admMsg='✅ Guardado';if(next&&next!==k){adm={...rasgos(next),k:next};admMsg='✅ Guardado el anterior'}}catch(e){admMsg='❌ No se pudo guardar: revisa las reglas de Firestore (config/cabezones)'}R()};
if(typeof cartasAdminV==='function'){const a=cartasAdminV;cartasAdminV=function(){return panel()+a()}}
/* ---- Apartado y botón junto al Álbum ---- */
/* ---- Animación al desbloquear cabezones nuevos al votar ---- */
function celebrar(nuevos){const n=nuevos.length,el=document.createElement('div');el.className='cbz-ov cbz-win';
 el.innerHTML=`<div class="cbz-msg"><b>🎉 ¡Desbloqueaste ${n===1?'un nuevo cabezón':n+' nuevos cabezones'}!</b><div class="cbz-row">${nuevos.map((c,i)=>`<div class="cbz-pop" style="animation-delay:${.25+i*.35}s">${muneco(c,true,i)}</div>`).join('')}</div><button class="btn">¡Genial!</button></div>`;
 el.querySelector('button').onclick=()=>el.remove();document.body.appendChild(el)}
/* ---- Maestrías ---- */
const MIN=300,BASE_N=[1,2,3,4,5,7,9,12,16,20];
const NIV=['Burbuja de chat','Reacciones','Foto de perfil','Banner','Controles','Planilla','Tabla','Vitrina','Animación de envío','Título'];
const par=(a,b)=>[key(a),key(b)].sort().join('|');
let TOT=null;
function totales(k){if(!TOT){TOT={};try{const v=new Set();for(const x in SEASON_JOR)SEASON_JOR[x].forEach(j=>j.b.forEach(b=>{const id=x+'|'+par(b[0],b[1]);if(v.has(id))return;v.add(id);votados([{a:b[0],b:b[1]}]).forEach(m=>TOT[m]=(TOT[m]||0)+1)}))}catch(e){TOT=null;return 0}}return TOT[k]||0}
function metas(k){const N=Math.min(totales(k)||20,20);let p=0;return BASE_N.map(b=>p=Math.max(p+1,Math.ceil(N*b/20)))}
function votosDe(k,l=S.myVotes){return new Set((l||[]).filter(v=>v.mz!==0&&votados([v]).has(k)).map(v=>bkey(v))).size}
const nivel=(k,l)=>{const n=votosDe(k,l);return metas(k).filter(m=>n>=m).length};
/* marco, banner y título: se registran en la app para que los demás también los vean */
const reg=new Set();let enganchado=false,hoja=null;
/* burbuja, reacciones y vitrina en las pantallas de la app */
const mzId=v=>/^mz_[a-z0-9]+$/.test(v||'')?v:'';
function reacciones(){const c=RX&&S.myVotes&&nivel(RX)>=2&&lista().find(x=>x.k===RX),n=c?c.n.replace(/[<>&"'\\]/g,''):'';return c?['🔥 '+n,'👑 '+n,'😮 ¡Uff!','🎤 ¡Barras!']:[]}
function enganchar(){
 if(typeof chatMsgsH==='function'){const o=chatMsgsH;chatMsgsH=function(){const h=o.apply(this,arguments),c=S.chat;if(!c)return h;
  if(c.mzb===undefined){c.mzb='';B.getUser(c.uid).then(u=>{c.mzb=mzId(u&&u.shop&&u.shop.bub);if(c.mzb&&S.chat===c)chatPaint(true)}).catch(()=>{})}
  const yo=mzId(S.me&&S.me.shop&&S.me.shop.bub);return h.replace(/class="cb (u|m)/g,(m,w)=>{const b=w==='u'?yo:c.mzb;return b?m+' mzb '+b:m})}}
 const botones=(box,enviar)=>{const l=reacciones(),sig=l.join();if(!box||box.dataset.mz===sig)return;box.dataset.mz=sig;box.querySelectorAll('.mzr').forEach(b=>b.remove());l.forEach(t=>{const b=document.createElement('button');b.className='nxr mzr';b.textContent=t;b.onclick=()=>enviar(t);box.appendChild(b)})};
 if(typeof duChatEl==='function'){const o=duChatEl;duChatEl=function(){const el=o.apply(this,arguments);botones(el.querySelector('#durxt'),t=>duReact(t));return el}}
 setInterval(()=>{const i=document.getElementById('cin');if(!i||!window.nxSend)return;let box=document.getElementById('mzqr');if(!box){box=document.createElement('div');box.id='mzqr';box.className='nxqr';const bar=i.closest('.iabar')||i.parentNode;bar.parentNode.insertBefore(box,bar)}botones(box,t=>window.nxSend(t))},700);
 const vit=(html,id)=>html.replace('nxvit vit_oro','nxvit '+id);
 if(typeof profileHead==='function'){const o=profileHead;profileHead=function(u,isMe,uid){const id=!isMe&&mzId(u&&u.shop&&u.shop.vit);return id?vit(o.call(this,{...u,shop:{...u.shop,vit:'vit_oro'}},isMe,uid),id):o.apply(this,arguments)}}
 if(window.nxVitMe){const o=window.nxVitMe;window.nxVitMe=()=>{const x=S.me&&S.me.shop,id=mzId(x&&x.vit);if(!id)return o();const v=x.vit;x.vit='vit_oro';try{return vit(o(),id)}finally{x.vit=v}}}}
function registrar(){return;/* ya no hay recompensas */if(!FB)return;const nuevos=lista().filter(c=>!reg.has(c.k));if(!nuevos.length)return;let css=hoja?'':'@keyframes mzaro{50%{box-shadow:0 0 0 3px var(--a),0 0 0 6px #fde047,0 0 18px 6px var(--a)}}';
 nuevos.forEach(c=>{reg.add(c.k);const id='mz_'+c.k,l=L.find(x=>x.i===c.lg)||{},a=ROPA[rasgos(c.k).c]||'#1d4ed8',b=l.c||'#6d28d9';
  TITLES[id]={t:'Maestro de '+c.n,ic:'🏅'};TT_TIER[id]='leg';
  css+=`.cb.mzb.${id}{background:linear-gradient(135deg,${a},#0b1026 60%,${b})!important;color:#fff!important;border:2px solid #fde047!important;border-radius:18px 4px 18px 4px!important;box-shadow:0 0 12px ${a}!important}.cb.mzb.${id}::before{content:"⭐ "}.cb.mzb.${id} *{color:#fff!important}.nxvit.${id}{border:3px solid #fde047;background:linear-gradient(160deg,${a},#0b1026 60%,${b});box-shadow:0 0 20px ${a}}.bn-${id}{background:radial-gradient(circle at 85% 20%,#fde04788,transparent 35%),repeating-linear-gradient(115deg,transparent 0 22px,#ffffff14 22px 26px),linear-gradient(135deg,${a},#0b1026 55%,${b})!important}.bn-${id}::after{content:${JSON.stringify(c.n.toUpperCase().replace(/[<>]/g,''))};position:absolute;right:12px;bottom:6px;font-weight:900;font-size:28px;color:#ffffff55;pointer-events:none}`});
 if(!hoja){hoja=document.createElement('style');document.head.appendChild(hoja)}hoja.appendChild(document.createTextNode(css));
 if(enganchado)return;enganchado=true;
 enganchar();
 if(typeof bnOf==='function'){const o=bnOf;bnOf=u=>{const x=u&&u.shop;return x&&x.v>=2&&String(x.bn).startsWith('mz_')?'bn-'+x.bn:o(u)}}}
/* si bajas de nivel, se quita */
function revisar(){const x=S.me&&S.me.shop;if(!x)return;const q={};['bub','bn','vit','title','frame'].forEach(f=>{if(String(x[f]||'').startsWith('mz_'))q[f]=''});if(Object.keys(q).length)shopSave({...x,...q})}
const ref=()=>FB.fm.doc(FB.db,'users',S.me.uid);
let sync='';
async function mzGuardar(extra){try{await FB.fm.setDoc(ref(),extra,{merge:true})}catch(e){console.error(e)}}
async function cargarPerfil(){if(!S.me||perfil===S.me.uid||!FB||!FB.db)return;const u=perfil=S.me.uid;KEEP=[];CL=[];TIT=SK=PL=TB=RX=FK=FS=F0='';sync='';
 try{const d=await FB.fm.getDoc(ref()),x=d.exists()?d.data():{};KEEP=x.cbz||[];FK=x.cbzF||'';FS=x.cbzFs||'';F0=x.cbzF0||'';sync=u;
  /* quien usaba un cabezón como foto recupera la suya */
  if(FK&&FS===firma(S.me.foto))ponerFoto(FK,true);if(S.v==='cabezones')R()}catch(e){perfil=''}}
function conservar(){if(!S.me||sync!==S.me.uid||!S.myVotes)return;const t=[...votados()];if(t.length>KEEP.length){KEEP=t;mzGuardar({cbz:t})}}
/* tiempo en la batalla */
const tk=b=>'cbz_t_'+S.me.uid+'_'+par(b.a,b.b);
const seg=b=>{try{return +localStorage.getItem(tk(b))||0}catch(e){return 0}};
const mmss=t=>Math.floor(t/60)+':'+String(t%60).padStart(2,'0');
let chipEl=null;
let vuelta=0;
setInterval(()=>{registrar();cargarPerfil();conservar();pintar();if(++vuelta%10===0)revisar();
 let ver=S.me&&S.v==='vote'&&S.bt&&S.bt.a&&document.visibilityState!=='hidden';
 /* sin contador si los dos MCs ya están en maestría máxima */
 if(ver&&S.myVotes){const ks=[...votados([{a:S.bt.a,b:S.bt.b,j:S.bt.j}])];if(ks.length&&ks.every(k=>nivel(k)>=NIV.length))ver=false}
 if(!ver){if(chipEl){chipEl.remove();chipEl=null}return}
 const t=seg(S.bt)+1;try{localStorage.setItem(tk(S.bt),t)}catch(e){}
 if(!chipEl){chipEl=document.createElement('div');chipEl.className='cbz-time cbz-mini';document.body.appendChild(chipEl)}
 chipEl.textContent=t<MIN?'🧩 '+mmss(MIN-t):'🧩 ✅'},1000);
function mzAviso(t){const e=document.createElement('div');e.className='cbz-time';e.style.bottom='130px';e.textContent=t;document.body.appendChild(e);setTimeout(()=>e.remove(),5000)}
function envio(){let k='';try{k=localStorage.getItem('cbz_fx_'+S.me.uid)}catch(e){}const c=k&&lista().find(x=>x.k===k);if(!c||nivel(k)<9)return;
 const e=document.createElement('div');e.className='cbz-fx';e.innerHTML=`<div>${muneco(c,true,0)}<b>¡VOTO ENVIADO!</b></div>`;document.body.appendChild(e);setTimeout(()=>e.remove(),2200)}
const PREMIO={0:['💬','Burbuja'],1:['🔥','Reacciones'],6:['📊','Tabla'],7:['🏆','Vitrina'],2:['📸','Foto de perfil'],3:['🚩','Banner'],4:['🎛️','Controles'],5:['📋','Planilla'],8:['🎆','Animación de envío'],9:['🏅','Título']};
let SK='',PL='',TB='',RX='',estilo=null;
/* controles y planilla con los colores del MC */
function pintar(){return;/* ya no hay recompensas */if(!S.me){if(estilo)estilo.textContent='';return}let css='';
 const col=k=>{const c=lista().find(x=>x.k===k),l=c&&L.find(x=>x.i===c.lg)||{};return c&&{n:c.n.replace(/["\\<>]/g,''),a:ROPA[rasgos(k).c]||'#1d4ed8',b:l.c||'#6d28d9'}};
 const q=SK&&S.myVotes&&nivel(SK)>=5&&col(SK),p=PL&&S.myVotes&&nivel(PL)>=6&&col(PL),R0='html:root body ';
 const t=TB&&S.myVotes&&nivel(TB)>=7&&col(TB);
 if(t)css+=`${R0}.std,${R0}.stbl i{background-color:${t.a}33!important;border-bottom:2px solid ${t.a}!important}${R0}.sth,${R0}.stbl i.h{background-color:${t.a}88!important;color:#fff!important;border-bottom:2px solid #fde047!important}${R0}.stbl{outline:3px solid ${t.a};outline-offset:3px;border-radius:10px;box-shadow:0 0 22px ${t.a}}`;
 if(q)css+=['.pk button','.cell','.nxk'].map(x=>R0+x).join()+`{border-radius:14px!important;border:2px solid #fde047!important;background:linear-gradient(160deg,${q.a},#0b1026 70%,${q.b})!important;color:#fff!important;text-shadow:0 1px 3px #000;box-shadow:0 4px 0 #0008,inset 0 0 10px ${q.a}!important}${R0}.cell *{color:inherit!important}${R0}.cell.sel,${R0}.pk button.on{background:linear-gradient(160deg,#fde047,#f59e0b)!important;color:#111!important;text-shadow:none;outline:3px solid #fff!important}`;
 if(p)css+=`${R0}.pl-card{border:3px solid ${p.a}!important;border-radius:22px!important;background:repeating-linear-gradient(115deg,transparent 0 26px,#ffffff0a 26px 30px),linear-gradient(180deg,${p.a}55,#0b1026 45%,${p.b}44)!important;box-shadow:0 0 0 2px #fde047,0 0 24px ${p.a}!important;color:#fff!important;--tx:#fff;--mu:#cbd5e1}${R0}.pl-card .pl-head{border-bottom:2px solid #fde047!important}${R0}.pl-card .pl-kicker{color:#fde047!important}${R0}.pl-card .pl-title::after{content:" · ${p.n}";color:#fde047}`;
 if(!estilo){estilo=document.createElement('style');document.head.appendChild(estilo)}if(estilo.textContent!==css)estilo.textContent=css}
const RAR=[['Común','#9ca3af'],['Rara','#38bdf8'],['Épica','#c084fc'],['Legendaria','#fbbf24']];
const rar=i=>RAR[[0,0,1,1,1,2,2,2,3,3][i]];
const tag=i=>`<em class="mz-rar" style="--rr:${rar(i)[1]}">${rar(i)[0]}</em>`;
const CAMPO={0:'bub',3:'bn',7:'vit',9:'title'};
let CL=[];
const reclamado=(k,i)=>CL.includes(k+':'+i);
const fx=()=>{try{return localStorage.getItem('cbz_fx_'+S.me.uid)}catch(e){return ''}};
const enUso=(i,k)=>i===1?RX===k:i===6?TB===k:i===4?SK===k:i===5?PL===k:i===8?fx()===k:i===2?FK===k&&FS===firma(S.me.foto):((S.me.shop||{})[CAMPO[i]]===('mz_'+k));
async function reclamar(k,niveles){if(!S.me||sync!==S.me.uid){mzAviso('Espera un momento y vuelve a tocar');return false}
 const ids=niveles.filter(i=>!reclamado(k,i)).map(i=>k+':'+i);if(!ids.length)return true;
 try{await FB.fm.setDoc(ref(),{cbzC:FB.fm.arrayUnion(...ids)},{merge:true});CL=[...CL,...ids];mzAviso('🎁 Enviado a tu baúl');return true}catch(e){console.error(e);mzAviso('No se pudo reclamar. Revisa tu conexión');return false}}
async function usar(i,k){const c=lista().find(x=>x.k===k);if(!c)return false;const q=enUso(i,k);
 if(i===2){if(!await ponerFoto(k,q))return false}
 else if(i===1||i===6){if(i===1)RX=q?'':k;else TB=q?'':k;await mzGuardar({cbzR:RX,cbzTb:TB});pintar()}
 else if(i===4||i===5){if(i===4)SK=q?'':k;else PL=q?'':k;await mzGuardar({cbzS:SK,cbzP:PL});pintar()}
 else if(i===8){try{localStorage.setItem('cbz_fx_'+S.me.uid,q?'':k)}catch(e){return false}}
 else{if(!(S.me.shop&&S.me.shop.v>=2)){mzAviso('Abre la Tienda una vez y vuelve a tocar «Usar»');return false}
  registrar();if(!await shopSave({...S.me.shop,[CAMPO[i]]:q?'':'mz_'+k},'No se pudo poner la recompensa.'))return false;
  if(i===9){TIT=q?'':'Maestro de '+c.n;mzGuardar({cbzT:TIT})}}
 mzAviso(q?'Quitado':'✓ Puesto · se ve en '+DONDE[i].toLowerCase());return true}
/* foto de perfil: la cabeza del cabezón; guarda la foto anterior para poder volver */
let FK='',FS='',F0='';
const firma=u=>u?u.length+u.slice(-40):'';
const cabeza=k=>vestir(k,svg(rasgos(k)),false).replace('viewBox="0 0 200 290"','viewBox="8 0 184 184"');
function fotoDe(k){const c=lista().find(x=>x.k===k),l=L.find(x=>x.i===c.lg)||{};
 let t=cabeza(k).replace(/<svg([^>]*)>/,(m,a)=>'<svg'+a.replace(/\s(width|height)="[^"]*"/g,'')+(a.includes('xmlns=')?'':' xmlns="http://www.w3.org/2000/svg"')+' width="256" height="256">');
 return new Promise((ok,mal)=>{const im=new Image();im.onload=()=>{const v=document.createElement('canvas');v.width=v.height=256;const g=v.getContext('2d'),d=g.createLinearGradient(0,0,256,256);d.addColorStop(0,ROPA[rasgos(k).c]||'#1d4ed8');d.addColorStop(1,l.c||'#6d28d9');g.fillStyle=d;g.fillRect(0,0,256,256);g.drawImage(im,0,0,256,256);ok(v.toDataURL('image/jpeg',.88))};im.onerror=mal;im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(t)})}
async function ponerFoto(k,quitar){try{const uid=S.me.uid,puesta=FK&&FS===firma(S.me.foto),antes=puesta?F0:S.me.foto||'';
  const foto=quitar?F0:await fotoDe(k),p={foto,cbzF:quitar?'':k,cbzFs:quitar?'':firma(foto),cbzF0:quitar?'':antes};
  await B.updateUser(uid,p);FK=p.cbzF;FS=p.cbzFs;F0=p.cbzF0;S.me={...S.me,foto};if(S.pf&&S.pf[uid])S.pf[uid].foto=foto;R();return true}
 catch(e){console.error(e);mzAviso('No se pudo cambiar la foto. Revisa tu conexión');return false}}
/* aviso llamativo arriba al subir de maestría; se muestran de uno en uno */
const cola=[];
function avisoTop(k,i){cola.push([k,i]);if(cola.length===1)sigAviso()}
function sigAviso(){const [k,i]=cola[0]||[],c=lista().find(x=>x.k===k);if(!c)return;
 const e=document.createElement('button');e.className='mz-top-aviso';e.style.setProperty('--rr',rar(i)[1]);
 e.innerHTML=`<i>${PREMIO[i][0]}</i><span><b>¡Desbloqueaste la maestría ${RANGOS[i][0]} de ${esc(c.n)}!</b>Recompensa: ${PREMIO[i][1]} ${tag(i)}<small>Toca aquí para reclamarla</small></span>`;
 const fin=()=>{clearTimeout(t);e.remove();cola.shift();sigAviso()},t=setTimeout(fin,6000);
 e.onclick=()=>{document.querySelectorAll('.mz-pr,.mz-full').forEach(x=>x.remove());fin();ficha(k)};document.body.appendChild(e)}
/* apertura del cofre al ganar una recompensa */
function premio(k,i){const c=lista().find(x=>x.k===k);if(!c)return;const [ic,n]=PREMIO[i],el=document.createElement('div');el.className='cbz-ov cbz-win mz-pr';
 el.innerHTML=`<div class="mz-rayos"></div><div class="cbz-msg"><div class="mz-cofre"><i></i><u></u><span>${ic}</span></div><small>RECOMPENSA DE MAESTRÍA · NIVEL ${i+1}</small><b>${i===9?'Maestro de '+esc(c.n):n+' '+esc(c.n)}</b><br>${tag(i)}<div style="width:110px;margin:8px auto">${muneco(c,true,0)}</div><button class="btn" data-u>Reclamar</button> <button class="btn" data-x>Seguir</button></div>`;
 el.onclick=async e=>{const b=e.target.closest('button');if(!b)return;if('u'in b.dataset){if(await reclamar(k,[i]))el.remove()}else el.remove()};document.body.appendChild(el)}
window.mzBaul=()=>{if(!S.me)return;registrar();document.querySelectorAll('.mz-baul').forEach(x=>x.remove());
 const el=document.createElement('div');el.className='cbz-ov cbz-win mz-baul';
 const pintarBaul=()=>{const items=[];lista().forEach(c=>{for(let i=9;i>=0;i--)if(reclamado(c.k,i))items.push({c,i})});items.sort((a,b)=>b.i-a.i);
  el.innerHTML=`<div class="cbz-msg"><b>🎁 Tu baúl (${items.length})</b><ul class="cbz-lv">${items.map(({c,i})=>`<li class="ok" style="border-color:${rar(i)[1]}"><i>${PREMIO[i][0]}</i><span>${PREMIO[i][1]} ${tag(i)}<small>${esc(c.n)}</small></span><button class="btn" data-u="${i}" data-m="${c.k}">${enUso(i,c.k)?'Quitar':'Usar'}</button></li>`).join('')||'<p>Aún está vacío. Reclama recompensas en la maestría de un MC.</p>'}</ul><button class="btn" data-x>Cerrar</button></div>`};
 el.onclick=async e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.u){b.disabled=true;await usar(+b.dataset.u,b.dataset.m);const y=el.scrollTop;pintarBaul();el.scrollTop=y}else{el.remove();if(!document.querySelector('.mz-full'))R()}};
 pintarBaul();document.body.appendChild(el)};
/* premios de maestría dentro del Baúl principal */
window.mzMain=()=>{return '';registrar();cargar();mzOrdenCss();
 const g=lista().map(c=>({c,l:[9,8,7,6,5,4,3,2,1,0].filter(i=>reclamado(c.k,i))})).filter(x=>x.l.length).sort((a,b)=>b.l.length-a.l.length||a.c.n.localeCompare(b.c.n,'es'));
 return g.map(({c,l},p)=>{const usa=l.filter(i=>enUso(i,c.k)).length,ab=c.k in mzAb?mzAb[c.k]:(g.length<3||!p);
  return `<details class="mzg"${ab?' open':''} ontoggle="mzAbrir('${c.k}',this.open)"><summary><span class="mzg-av">${cabeza(c.k)}</span><span class="mzg-t"><b>${esc(c.n)}</b><small>${l.length} de 10 premios${usa?` · ${usa} en uso`:''}</small><u><i style="width:${l.length*10}%"></i></u></span><em>▾</em></summary><div class="mzg-g">${l.map(i=>{const on=enUso(i,c.k);return `<div class="mzg-c${on?' on':''}" style="--rr:${rar(i)[1]};--a:#1d4ed8;--b:#6d28d9"><div class="mzg-n"><span>Nivel ${i+1}</span>${tag(i)}</div><div class="mz-prev">${vista(i,c)}</div><b>${PREMIO[i][0]} ${PREMIO[i][1]}</b><button class="btn" onclick="mzPoner(${i},'${c.k}')">${on?'✓ En uso · Quitar':'Usar'}</button></div>`}).join('')}</div></details>`}).join('')};
const mzAb={};window.mzAbrir=(k,v)=>{mzAb[k]=v};
let mzOn=0;function mzOrdenCss(){if(mzOn)return;mzOn=1;const s=document.createElement('style');s.textContent=`
.mzg{grid-column:1/-1;min-width:0;border-radius:22px;border:2px solid #a78bfa;background:linear-gradient(135deg,#312e81,#14112e);overflow:hidden;box-shadow:0 0 18px #7c3aed55}
.mzg summary{display:flex;align-items:center;gap:12px;padding:12px;cursor:pointer;list-style:none;color:#fff}.mzg summary::-webkit-details-marker{display:none}
.mzg-av{flex:none;width:58px;height:58px;border-radius:50%;overflow:hidden;border:3px solid #fde047;box-shadow:0 0 14px #fde04788}.mzg-av svg{width:100%!important;height:100%!important}
.mzg-t{flex:1;min-width:0;display:flex;flex-direction:column;gap:4px}.mzg-t b{font-size:18px;text-transform:uppercase}.mzg-t small{opacity:.8}.mzg-t u{display:block;height:7px;border-radius:9px;background:#ffffff26;overflow:hidden}.mzg-t u i{display:block;height:100%;background:linear-gradient(90deg,#22d3ee,#fde047)}
.mzg em{font-style:normal;font-size:20px;transition:transform .2s}.mzg[open] em{transform:rotate(180deg)}
.mzg-g{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;padding:0 10px 12px}
.mzg-c{display:flex;flex-direction:column;gap:7px;min-width:0;padding:8px;border-radius:18px;border:2px solid var(--rr);background:#0b0920;color:#fff;text-align:center}
.mzg-c.on{box-shadow:0 0 16px var(--rr),inset 0 0 18px #ffffff14}.mzg-n{display:flex;justify-content:space-between;align-items:center;min-height:22px;font-size:11px;opacity:.9}
.mzg-c .mz-prev{margin:0;border-radius:12px;background:#07060f}.mzg-c>b{font-size:13px;line-height:1.25;min-height:33px;display:flex;align-items:center;justify-content:center}.mzg-c .btn{margin:auto 0 0;width:100%}`;document.head.appendChild(s)}
window.mzPoner=async(i,k)=>{await usar(i,k);R()};
const RANGOS=[['Oyente','#9ca3af'],['Seguidor','#a3e635'],['Fan','#34d399'],['Fiel','#22d3ee'],['Conocedor','#60a5fa'],['Experto','#a78bfa'],['Veterano','#f472b6'],['Élite','#fb923c'],['Maestro','#f87171'],['Leyenda','#fde047']];
const DONDE=['Tus mensajes en el chat','Duelos y chat con amigos','Tu foto de perfil','La cabecera de tu perfil','Los botones para puntuar','Tu hoja de votación','Las tablas de liga','Las cartas que enseñas en tu perfil','Cada vez que envías un voto','Junto a tu nombre'];
/* emblema propio de cada rango */
const ICO=['<path d="M30 54v-6a20 20 0 0 1 40 0v6" fill="none" stroke="#fff" stroke-width="6"/><rect x="26" y="50" width="12" height="20" rx="5"/><rect x="62" y="50" width="12" height="20" rx="5"/>',
'<path d="M43 68V34l26-6v34" fill="none" stroke="#fff" stroke-width="6"/><circle cx="36" cy="68" r="9"/><circle cx="62" cy="62" r="9"/>',
'<path d="M52 24c4 14 20 20 20 36a22 22 0 0 1-44 0c0-10 6-15 9-20 1 8 5 10 8 11-3-10 1-20 7-27z"/>',
'<path d="M50 76C20 57 24 32 39 32c6 0 10 4 11 8 1-4 5-8 11-8 15 0 19 25-11 44z"/>',
'<path d="M24 34q16-6 24 4v34q-9-8-24-4zM76 34q-16-6-24 4v34q9-8 24-4z"/>',
'<rect x="39" y="22" width="22" height="36" rx="11"/><path d="M32 46a18 18 0 0 0 36 0M50 65v12M38 77h24" fill="none" stroke="#fff" stroke-width="5"/>',
'<path d="M28 40l22-14 22 14v10L50 36 28 50zM28 58l22-14 22 14v10L50 54 28 68zM40 76l10-6 10 6-10 6z"/>',
'<path d="M34 30h32l12 16-28 34-28-34z"/><path d="M22 46h56M38 30l-4 16 16 34 16-34-4-16" fill="none" stroke="#0005" stroke-width="3"/>',
'<path d="M24 68l-4-36 18 16 12-24 12 24 18-16-4 36z"/><rect x="24" y="72" width="52" height="8" rx="3"/>',
'<path d="M50 22l8 18 20 2-15 14 5 20-18-11-18 11 5-20-15-14 20-2z"/>'];
function emblema(i,t){if(i<0)i=0;const c=RANGOS[i][1],id='mzg'+i+'_'+t;
 const alas=i>=6?`<path d="M14 36L-12 22l8 18-14-2 14 16-10 2 24 14zM86 36l26-14-8 18 14-2-14 16 10 2-24 14z" fill="${c}" stroke="#fff8" stroke-width="2"/>`:'';
 const gemas=Array.from({length:Math.min(3,Math.floor(i/3)+1)},(_,g,a)=>0).map((_,g,a)=>`<path d="M${50+(g-(a.length-1)/2)*16} 90l6 7-6 8-6-8z" fill="#fff" stroke="${c}" stroke-width="2"/>`).join('');
 const forma=i<3?'M50 6a43 43 0 1 1-.1 0z':i<6?'M50 4l40 22v46L50 96 10 72V26z':'M50 2l40 14v36c0 24-18 38-40 46-22-8-40-22-40-46V16z';
 return `<svg width="${t}" height="${t}" viewBox="-20 -4 140 114" style="filter:drop-shadow(0 0 ${i>=4?7:3}px ${c})"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".25" stop-color="${c}"/><stop offset="1" stop-color="#17132b"/></linearGradient></defs>${alas}<path d="${forma}" fill="url(#${id})" stroke="${c}" stroke-width="5"/><path d="${forma}" fill="none" stroke="#fff9" stroke-width="2" transform="translate(7 7) scale(.86)"/><g fill="#fff">${ICO[i]}</g>${gemas}</svg>`}
function vista(i,c){mzvCss();const n=esc(c.n),yo=esc((S.me&&S.me.u)||'Tú'),av=`<span class="v-av">${cabeza(c.k)}</span>`,fig=`<span class="v-fig">${vestir(c.k,svg(rasgos(c.k)),false)}</span>`;
 const tabla=(t,f)=>`<div class="v-tab"><b>${t}</b>${f.map(x=>`<p><span>${x[0]}</span><span>${x[1]}</span></p>`).join('')}</div>`;
 return `<div class="mzv v${i}">`+[`<div class="v-bub">¡Menuda barra! 🔥</div><div class="v-row">${av}<small>${yo}</small></div>`,
 `${av}<div class="v-rx"><i>🔥</i><i>😮</i><i>👑</i></div>`,`${av}<small>${yo}</small>`,
 `${av}<b class="v-big">${n}</b><small>${yo}</small>`,
 `<small>Tu puntuación</small><div class="v-keys">${[0,1,2,3,4].map(x=>`<b${x===3?' class="on"':''}>${x}</b>`).join('')}</div>`,
 tabla('Planilla '+n,[['Easy','3 · 2'],['Hard','3 · 2'],['Temáticas','3 · 2']]),
 tabla('Tabla '+n,[['1. MC 1','9'],['2. MC 2','6'],['3. MC 3','3']]),
 `<div class="v-shelf">${fig}${fig}${fig}</div><small>Vitrina de ${n}</small>`,
 `${av}<b class="v-ok">✓ ¡Voto enviado!</b>`,`${av}<b class="v-tit">🏅 Maestro de ${n}</b><small>${yo}</small>`][i]+'</div>'}
let mzvOn=0;function mzvCss(){if(mzvOn)return;mzvOn=1;const s=document.createElement('style');s.textContent=`
.mz-prev{box-sizing:border-box;height:160px!important;min-height:0!important;padding:0!important;display:block!important;overflow:hidden}
.mzv{box-sizing:border-box;height:100%;width:100%;padding:8px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:7px;text-align:center;color:#fff;line-height:1.2}
.mzv *{box-sizing:border-box}.mzv small{font-size:11px;opacity:.85;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.mzv .v-av{display:block;flex:none;width:72px;height:72px;border-radius:50%;overflow:hidden;border:3px solid #fde047;background:linear-gradient(135deg,var(--a),var(--b))}
.mzv svg{display:block;width:100%!important;height:100%!important;margin:0!important;content-visibility:visible}
.mzv .v-bub{font-size:12px;font-weight:700;padding:8px 11px;border-radius:14px 14px 14px 2px;border:2px solid #fde047;background:linear-gradient(135deg,var(--a),var(--b))}
.mzv .v-row{display:flex;align-items:center;gap:6px;max-width:100%}.mzv .v-row .v-av{width:52px;height:52px}
.mzv .v-rx{display:flex;gap:6px}.mzv .v-rx i{font-style:normal;font-size:18px;width:34px;height:34px;display:grid;place-items:center;border-radius:50%;border:2px solid var(--a);background:#ffffff14}
.mzv.v2 .v-av{width:100px;height:100px}
.mzv.v3{background:repeating-linear-gradient(115deg,transparent 0 20px,#ffffff14 20px 24px),linear-gradient(135deg,var(--a),#0b1026 55%,var(--b))}.mzv.v3 .v-av{width:60px;height:60px}
.mzv .v-big{font-size:17px;text-transform:uppercase;max-width:100%;overflow-wrap:anywhere}
.mzv .v-keys{display:grid;grid-template-columns:repeat(5,1fr);gap:3px;width:100%;max-width:170px}
.mzv .v-keys b{padding:12px 0;border-radius:8px;border:2px solid var(--a);font-size:13px}.mzv .v-keys b.on{background:var(--a);border-color:#fde047}
.mzv .v-tab{width:100%;max-width:200px;border:2px solid var(--a);border-radius:12px;overflow:hidden;font-size:11px;text-align:left}
.mzv .v-tab>b{display:block;padding:7px 8px;background:linear-gradient(135deg,var(--a),var(--b));white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mzv .v-tab p{display:flex;justify-content:space-between;gap:4px;margin:0;padding:6px 8px;border-top:1px solid #ffffff1f;opacity:1}
.mzv .v-shelf{display:flex;align-items:flex-end;justify-content:center;width:100%;max-width:180px;padding:6px 2px 0;border-bottom:8px solid #b7791f;border-radius:4px;background:linear-gradient(#ffffff05,#ffffff1c)}
.mzv .v-fig{width:33.3%;height:76px}.mzv .v-fig:nth-child(2){height:100px}
.mzv .v-ok{font-size:12px;padding:7px 10px;border-radius:99px;background:#16a34a}
.mzv .v-tit{font-size:12px;padding:7px 9px;border-radius:12px;border:2px solid #fde047;background:linear-gradient(135deg,var(--a),var(--b));max-width:100%}`;document.head.appendChild(s)}

function ficha(k){registrar();const c=lista().find(x=>x.k===k);if(!c)return;const tengo=votados().has(k),n=votosDe(k),m=metas(k),N=totales(k),lv=m.filter(x=>n>=x).length,sig=m[lv];
 const l=L.find(x=>x.i===c.lg)||{},a=ROPA[rasgos(c.k).c]||'#1d4ed8',r=RANGOS[lv-1]||['Sin rango','#6b7280'];
 const pct=sig?Math.min(100,n*100/sig):100;
 const carta=(t,i)=>{const ok=i<lv,listo=true,cerrado=N&&N<10&&m[i]>N;
  return `<article class="mz-card${ok?' ok':''}" style="--r:${RANGOS[i][1]}"><header>${emblema(i,42)}<b>Nivel ${i+1} · ${RANGOS[i][0]}</b><span>${ok?'✓ Conseguido':'🔒 '+(cerrado?'Faltan batallas':m[i]+(m[i]===1?' batalla':' batallas'))}</span></header>
  <div class="mz-prev">${vista(i,c)}</div><h3>${NIV[i]}</h3>${tag(i)}<p>Se ve en: ${DONDE[i].toLowerCase()}</p>${!listo?'<button class="mz-b" disabled>Próximamente</button>':ok?(reclamado(k,i)?`<button class="mz-b mz-ya" data-baul>✓ En tu baúl</button>`:`<button class="mz-b" data-c="${i}">Reclamar</button>`):`<button class="mz-b" disabled>${cerrado?'Se abre al añadir batallas':'Te faltan '+(m[i]-n)}</button>`}</article>`};
 const el=document.createElement('div');el.className='mz-full';el.style.cssText=`--a:${a};--b:${l.c||'#6d28d9'}`;
 el.innerHTML=`<div class="mz-in"><button class="mz-x" data-x>✕ Volver</button>
 <section class="mz-top"><div class="mz-hero">${muneco(c,tengo,0)}</div><small>MAESTRÍA DE ${esc(c.n.toUpperCase())}</small><div class="mz-emb">${emblema(lv-1,130)}</div><h2 style="color:${r[1]}">${r[0]}</h2><p>Nivel ${lv} de 10</p>
 <div class="mz-bar"><i style="width:${pct}%"></i></div><p>${sig?`${n} de ${sig} batallas · faltan ${sig-n} para ser <b>${RANGOS[lv][0]}</b>`:'¡Maestría completa!'}</p>
 <div class="mz-stats"><div><b>${n}</b>votadas</div><div><b>${N||'–'}</b>existen</div><div><b>${lv}/10</b>rango</div></div></section>
 <div class="mz-ruta">${RANGOS.map((x,i)=>`<div class="${i<lv?'hecho':''}" style="--r:${x[1]}">${emblema(i,66)}${x[0]}<small>${m[i]}</small></div>`).join('')}</div></div>`;
 el.onclick=async e=>{const b=e.target.closest('button');if(!b)return;
  if('x'in b.dataset){el.remove();R();return}
  if('baul'in b.dataset){mzBaul();return}
  const todo='all'in b.dataset;if(!todo&&!b.dataset.c)return;b.disabled=true;
  if(await reclamar(k,todo?[...Array(lv).keys()]:[+b.dataset.c])){const y=el.scrollTop;el.remove();ficha(k);document.querySelector('.mz-full').scrollTop=y}else b.disabled=false};
 document.body.appendChild(el)}
document.addEventListener&&document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('#cbzgrid [data-k]');if(t&&S.me)ficha(t.dataset.k)});
/* tras votar: rango y barra de cada MC de la batalla */
function progreso(ks,lvAntes,antes,nota){const tengo=votados(),filas=ks.map((k,i)=>{const c=lista().find(x=>x.k===k);if(!c)return '';
  const n=votosDe(k),m=metas(k),lv=m.filter(x=>n>=x).length,sig=m[lv],r=RANGOS[lv-1]||['Sin rango','#9ca3af'],pct=sig?Math.min(100,n*100/sig):100,nuevo=tengo.has(k)&&antes&&!antes.has(k);
  const aviso=nuevo?`🔓 ¡Desbloqueaste la maestría de ${esc(c.n)}!`:lv>lvAntes[i]?`⬆️ ¡Subiste a ${r[0]}!`:'';
  return `<div class="pg-mc" style="--r:${r[1]}">${aviso?`<div class="pg-av">${aviso}</div>`:''}<div class="pg-top"><span class="pg-cara">${cabeza(k)}</span><span class="pg-n"><b>${esc(c.n)}</b><small>${r[0]} · nivel ${lv} de 10</small></span>${emblema(lv-1,52)}</div><div class="pg-bar"><i style="width:${pct}%"></i></div><small>${sig?`${n} de ${sig} batallas · ${sig-n===1?'falta 1':'faltan '+(sig-n)} para ${RANGOS[lv][0]}`:'¡Maestría completa!'}</small></div>`}).join('');
 if(!filas)return;document.querySelectorAll('.pg-ov').forEach(x=>x.remove());
 const el=document.createElement('div');el.className='pg-ov';el.innerHTML=`<div class="pg-caja"><h2>Tu maestría</h2>${nota?`<p class="pg-nota">${nota}</p>`:''}${filas}<button class="btn">Seguir</button></div>`;
 el.querySelector('button').onclick=()=>el.remove();document.body.appendChild(el)}
{const st=document.createElement('style');st.textContent=`.pg-ov{position:fixed;inset:0;z-index:9600;display:flex;align-items:flex-end;justify-content:center;background:#000a}
.pg-caja{box-sizing:border-box;width:100%;max-width:460px;max-height:92%;overflow:auto;padding:16px 14px calc(16px + env(safe-area-inset-bottom,0px));border-radius:24px 24px 0 0;border:2px solid #fde047;border-bottom:0;background:linear-gradient(165deg,#2a1c5c,#0a0718 70%);box-shadow:0 0 40px #a78bfa88;color:#fff;animation:pgSube .4s cubic-bezier(.2,1.2,.4,1)}
.pg-caja h2{margin:0 0 10px;text-align:center;color:#fde047}.pg-nota{margin:0 0 10px;text-align:center;font-size:12px;color:#fca5a5}
.pg-mc{margin-bottom:10px;padding:10px;border-radius:16px;border:2px solid var(--r);background:#ffffff0d;box-shadow:0 0 14px color-mix(in srgb,var(--r) 45%,transparent)}
.pg-av{margin-bottom:8px;text-align:center;font-weight:900;color:#fde047}.pg-top{display:flex;align-items:center;gap:10px}
.pg-cara{flex:0 0 54px;height:54px;border-radius:50%;overflow:hidden;border:2px solid var(--r)}.pg-cara svg{width:100%;height:100%;display:block}
.pg-n{flex:1;min-width:0;display:flex;flex-direction:column}.pg-n b{font-size:17px}.pg-n small{color:var(--r);font-weight:800}
.pg-bar{height:12px;margin:8px 0 5px;border-radius:99px;overflow:hidden;background:#ffffff1f}.pg-bar i{display:block;height:100%;background:linear-gradient(90deg,var(--r),#fff);animation:pgLlena .9s ease-out}
.pg-mc>small{font-size:12px;color:#cbd5e1}.pg-caja .btn{width:100%;margin:4px 0 0}
@keyframes pgSube{from{transform:translateY(100%)}}@keyframes pgLlena{from{width:0}}`;document.head.appendChild(st)}
function preparar(v){const t=seg({a:v.a,b:v.b});return t>=MIN?1:0}
async function alGuardar(orig,args,v,nuevo){if(!S.me)return orig.apply(B,args);
 const c=preparar(v);if(c)v.mz=1;else if(nuevo)v.mz=0;
 let prev=null;try{prev=(await B.votesOfUser(S.me.uid)).slice()}catch(e){}
 const antes=prev&&new Set([...KEEP,...votados(prev)]),ks=[...votados([{a:v.a,b:v.b,j:v.j}])],lv=prev?ks.map(k=>nivel(k,prev)):[];
 await orig.apply(B,args);
 try{if(!c){if(nuevo&&prev){S.myVotes=(await B.votesOfUser(S.me.uid)).slice();progreso(ks,lv,antes,'Este voto no cuenta: faltaban '+mmss(MIN-seg(v))+' en la batalla.')}return}
  localStorage.removeItem(tk(v));if(!prev)return;
  S.myVotes=(await B.votesOfUser(S.me.uid)).slice();

  if(nuevos.length){localStorage.setItem('cbz_visto_'+S.me.uid,'1');setTimeout(()=>celebrar(nuevos),600)}
  conservar();progreso(ks,lv,antes,'')}catch(e){console.error(e)}}
const _add=B.addVote,_up=B.updateVote;
B.addVote=function(v){return alGuardar(_add,[v],v,true)};
if(_up)B.updateVote=function(id,v){return alGuardar(_up,[id,v],v,false)};
/* ---- Buscador en las listas de votos (tuyas y de otros perfiles) ---- */
const busca={};
const clave=from=>from+'|'+(from==='user'?S.uid:'');
function filtrar(from){const box=document.getElementById('mzv-'+from);if(!box)return;const k=key(busca[clave(from)]||''),list=(from==='perfil'?S.myVotes:S.uVotes)||[];let n=0;
 box.querySelectorAll('.vrow').forEach((r,i)=>{const v=list[i]||{},si=!k||key(v.a||'').includes(k)||key(v.b||'').includes(k)||key(r.textContent).includes(k);r.style.display=si?'':'none';if(si)n++});
 box.querySelectorAll('.vscroll~.mu').forEach(x=>x.style.display=k?'none':'');
 const c=box.querySelector('.mz-cnt');c.textContent=k?(n?n+(n===1?' batalla':' batallas')+' · de la más reciente a la más antigua':'No hay votos de ese MC'):''}
window.mzBusca=(from,t)=>{busca[clave(from)]=t;filtrar(from)};
if(typeof voteList==='function'){const o=voteList;voteList=function(list,from){const h=o.apply(this,arguments);if(!list||!list.length)return h;setTimeout(()=>filtrar(from),0);
 return `<div id="mzv-${from}"><input class="alq" placeholder="Buscar MC en los votos…" value="${esc(busca[clave(from)]||'')}" oninput="mzBusca('${from}',this.value)"><div class="mz-cnt mu" style="font-size:12px;margin:6px 0"></div>${h}</div>`}}
VIEW.cabezones=cabezonesV;
window.skMios=()=>{cargar();const v=votados();return lista().filter(c=>v.has(c.k))};
window.skDibujo=k=>svg(rasgos(k));window.skCara=k=>svg(rasgos(k)).replace('viewBox="0 0 200 290"','viewBox="8 0 184 184"');
window.skNombre=k=>(lista().find(c=>c.k===k)||{}).n;
const _n=navH;navH=function(){let h=_n();if(S.v==='cabezones')h=h.replace(/ class="on"/g,' class=""').replace(/ aria-current="page"/g,'');const b=`<button class="cbz-nav ${S.v==='cabezones'?'on':''}" onclick="go('cabezones')" aria-label="Cabezones"><span class="ni"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="9" r="7"/><path d="M9 22v-4a3 3 0 0 1 6 0v4M9.5 8h.01M14.5 8h.01M9.5 11.5q2.500 2 5 0"/></svg></span><span class="nl">Cabezones</span></button>`;
 const i=h.indexOf('aria-label="Álbum"'),j=i<0?-1:h.indexOf('</button>',i);return j<0?h+b:h.slice(0,j+9)+b+h.slice(j+9)};
const st=document.createElement('style');st.textContent=`
@media (max-width:1099px){.nav{overflow:visible!important}.nav button.cbz-nav{position:absolute!important;right:4px;bottom:calc(100% + 12px);flex:none!important;width:auto!important;max-width:none!important;height:46px!important;padding:0 16px 0 12px!important;display:flex!important;flex-direction:row!important;gap:7px!important;border-radius:999px!important;border:2px solid #fde047!important;background:linear-gradient(135deg,#7c3aed,#3b1678)!important;color:#fff!important;box-shadow:0 6px 18px #0008!important}.nav button.cbz-nav .ni{width:22px!important;height:22px!important;background:none!important;box-shadow:none!important;color:#fde047!important}.nav button.cbz-nav .nl{display:inline!important;font:800 13px/1 system-ui,sans-serif!important;color:#fff!important}#app{padding-bottom:150px}}
.cbz-help{margin:0 0 6px;padding:6px 14px;border-radius:99px;border:1px solid #fff6;background:#0004;color:#fff;font:700 12px system-ui;cursor:pointer}
#cbztut{position:fixed;left:12px;right:12px;bottom:calc(env(safe-area-inset-bottom,0px) + 150px);z-index:100000;max-width:420px;margin:auto;padding:16px;border-radius:18px;background:#1e1036;color:#fff;border:2px solid #fde047;box-shadow:0 10px 40px #000}#cbztut p{margin:8px 0 12px;font-size:14px;line-height:1.45}#cbztut button{width:100%;padding:12px;border:0;border-radius:12px;background:#fde047;color:#1c1003;font:800 15px system-ui;cursor:pointer}#cbztut .sk{background:none;color:#cbbcf0;font-size:12px;padding:8px 0 0}
.cbz-hl{outline:4px solid #fde047!important;outline-offset:3px}

.cbz-hero{text-align:center;padding:18px 14px;border-radius:22px;margin-bottom:12px;color:#fff;background:radial-gradient(circle at 50% 0,#7c3aed,#1e1036 65%,#0b0714);box-shadow:0 0 30px rgba(124,58,237,.45)}
.cbz-hero h1{margin:0;font:900 34px/1 Impact,sans-serif;letter-spacing:.08em;color:#fde047;text-shadow:0 3px 0 #92400e,0 0 22px #f59e0b}.cbz-hero p{margin:6px 0;opacity:.85}.cbz-hero b{font-size:30px}.cbz-hero small{font-size:15px;opacity:.7}
.cbz-bar{height:10px;border-radius:9px;background:#0007;overflow:hidden;margin-top:6px}.cbz-bar i{display:block;height:100%;background:linear-gradient(90deg,#f59e0b,#fde047,#f472b6)}
.cbz-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:12px;margin-top:12px}
.cbz{position:relative;text-align:center;padding:10px 4px 6px;border-radius:18px;overflow:hidden;background:radial-gradient(ellipse at 50% -10%,#fff5,transparent 55%),linear-gradient(170deg,var(--c1),#0c0a14 60%,var(--c2));border:1px solid #fff3;content-visibility:auto;contain-intrinsic-size:190px;min-width:0}
.cbz-fig{animation:cbzb 2.4s ease-in-out var(--d) infinite;transform-origin:50% 100%}
@keyframes cbzb{25%{transform:rotate(-3deg)}75%{transform:rotate(3deg)}50%{transform:translateY(-4px)}}
.cbz-q{position:absolute;inset:0;display:grid;place-items:center;font:900 44px Impact,sans-serif;color:#fff}
.cbz-fig svg{display:block}
.cbz-base{margin-top:6px;padding:5px 3px;border-radius:9px;background:linear-gradient(180deg,#fde68a,#b45309);color:#1c1003;font-size:11px;text-transform:uppercase;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.cbz-base b{font-weight:900}
.cbz.off .cbz-fig{animation:none;filter:brightness(0);opacity:.55}.cbz.off .cbz-base{background:#333;color:#aaa}
.cbz-ov{position:fixed;inset:0;z-index:250;background:#000c;display:grid;place-items:center;padding:24px}.cbz-msg{text-align:center;color:#fff;padding:26px;border-radius:22px;background:linear-gradient(160deg,#7c3aed,#1e1036);font-size:18px}
.mz-pr .cbz-msg{animation:cbzpop .6s both;position:relative}.mz-pr small{display:block;color:#fde047;letter-spacing:1px}
.mz-rayos{position:fixed;left:50%;top:50%;width:200vmax;height:200vmax;margin:-100vmax;background:repeating-conic-gradient(#fde04722 0 8deg,transparent 8deg 20deg);animation:mzgira 14s linear infinite;pointer-events:none}
.mz-cofre{position:relative;width:110px;height:110px;margin:0 auto 10px}.mz-cofre i,.mz-cofre u{position:absolute;left:0;width:110px;border:4px solid #fde047;box-sizing:border-box;background:linear-gradient(#a16207,#713f12)}.mz-cofre i{bottom:0;height:55px;border-radius:6px 6px 16px 16px}.mz-cofre u{top:28px;height:30px;border-radius:30px 30px 4px 4px;transform-origin:left bottom;animation:mztapa .5s .7s forwards}
.mz-cofre span{position:absolute;left:0;width:100%;top:45px;font-size:44px;text-align:center;opacity:0;animation:mzsube .7s 1s forwards}
@keyframes mzgira{to{transform:rotate(1turn)}}@keyframes mztapa{to{transform:rotate(-55deg)}}@keyframes mzsube{to{opacity:1;transform:translateY(-40px) scale(1.2)}}
.mz-full{position:fixed;inset:0;z-index:100001;overflow:auto;color:#fff;text-align:center;background:radial-gradient(circle at 50% 0,var(--a),transparent 55%),#0b0918}
.mz-in{max-width:440px;margin:auto;padding:14px 14px 90px}.mz-x{display:block;background:#0008;color:#fff;border:1px solid #fff4;border-radius:99px;padding:9px 16px}
.mz-hero{width:190px;margin:8px auto}.mz-top h2{font-size:38px;margin:2px}.mz-top small{letter-spacing:2px;opacity:.8}
.mz-bar{height:16px;border-radius:99px;background:#ffffff22;overflow:hidden}.mz-bar i{display:block;height:100%;background:linear-gradient(90deg,#f59e0b,#fde047)}
.mz-stats{display:flex;gap:8px}.mz-stats div{flex:1;background:#ffffff14;border-radius:14px;padding:10px;font-size:12px}.mz-stats b{display:block;font-size:24px}
.mz-ruta{display:flex;overflow-x:auto;gap:8px;padding:18px 0}.mz-ruta div{flex:0 0 82px;font-size:12px;font-weight:700;opacity:.45;filter:grayscale(1)}.mz-ruta div.hecho{opacity:1;filter:none}.mz-ruta svg{display:block;margin:auto}.mz-ruta small{display:block;opacity:.7}.mz-emb{margin-top:8px}.mz-card header{align-items:center}
.mz-card{border:2px solid #ffffff22;border-radius:22px;padding:14px;margin-bottom:16px;background:#17132b}.mz-card.ok{border-color:var(--r);box-shadow:0 0 18px -6px var(--r)}
.mz-card header{display:flex;justify-content:space-between;gap:8px;font-size:13px}.mz-card header b{color:var(--r)}.mz-card h3{margin:10px 0 2px;font-size:22px}.mz-card p{margin:0 0 10px;opacity:.7;font-size:13px}
.mz-prev{position:relative;min-height:150px;margin-top:10px;border-radius:16px;background:#07060f;display:flex;align-items:center;justify-content:center;gap:10px;padding:10px;overflow:hidden}
.mz-m{width:74px;flex:none}.mz-m .cbz,.mz-hero .cbz{content-visibility:visible}
.mz-b{width:100%;padding:13px;border:0;border-radius:14px;font-weight:800;font-size:16px;background:#fde047;color:#111}.mz-b:disabled{background:#ffffff18;color:#fff9}
.mz-bub{background:linear-gradient(135deg,var(--a),var(--b));border:2px solid #fde047;border-radius:18px 18px 2px 18px;padding:12px 14px}
.mz-chips b{display:block;border:2px solid var(--a);border-radius:99px;padding:5px 12px;margin:5px}
.mz-aro{border-radius:50%;padding:14px;border:5px solid var(--a);box-shadow:0 0 0 4px #fde047,0 0 22px var(--a)}.mz-aro{width:104px;height:104px;overflow:hidden;box-sizing:border-box;padding:0}.mz-aro .mz-m{width:80px;margin-top:40px}
.mz-ban{width:100%;height:120px;border-radius:12px;background:repeating-linear-gradient(115deg,transparent 0 22px,#ffffff14 22px 26px),linear-gradient(135deg,var(--a),#0b1026 55%,var(--b));display:flex;flex-direction:column;justify-content:center}.mz-ban span{font-size:30px;font-weight:900}.mz-ban em{font-size:13px}
.mz-keys{display:flex;gap:8px}.mz-keys b{width:46px;padding:14px 0;border-radius:12px;border:2px solid var(--a)}.mz-keys b.on{background:var(--a);border-color:#fde047}
.mz-hoja{width:100%;text-align:left;border:2px solid var(--a);border-radius:12px;padding:10px}.mz-hoja p{display:flex;justify-content:space-between;margin:6px 0 0;border-bottom:1px solid #fff2;opacity:1}
.mz-salta{animation:mzsalta 1s infinite alternate}@keyframes mzsalta{to{transform:translateY(-14px) rotate(6deg)}}.mz-env{color:#fde047}
.mz-tit{border:3px solid #fde047;border-radius:16px;padding:16px 20px;font-size:20px;font-weight:900;background:linear-gradient(135deg,var(--a),var(--b))}.mz-tit small{display:block;font-size:12px}
.cbz-time{position:fixed;left:12px;bottom:84px;z-index:100002;pointer-events:none;background:#0e0b1aee;color:#fff;border:1px solid #fde047;border-radius:99px;padding:6px 12px;font-size:13px}
.cbz-time.cbz-mini{left:auto;right:8px;bottom:auto;top:calc(env(safe-area-inset-top,0px) + 96px);z-index:45;padding:4px 10px;font-size:11px}.cbz-time.cbz-mini::after{content:' Maestría';opacity:.7}
.cbz-fx{position:fixed;inset:0;z-index:100000;pointer-events:none;display:flex;align-items:center;justify-content:center;text-align:center;color:#fde047;font-size:24px}.cbz-fx>div{width:200px;animation:cbzpop .7s both}
.cbz-lv{list-style:none;padding:0;text-align:left}.cbz-lv li{display:flex;gap:10px;align-items:center;padding:8px;margin:6px 0;border-radius:14px;border:1px solid #8884;opacity:.55}.cbz-lv li.ok{opacity:1;border-color:#fde047}.cbz-lv i{width:26px;text-align:center;font-style:normal;font-weight:800}.cbz-lv span{flex:1}.cbz-lv small{display:block;opacity:.7}
#cbzgrid [data-k]{cursor:pointer}
.mz-rar{display:inline-block;font:800 10px/1 system-ui;text-transform:uppercase;padding:4px 8px;margin:2px 0;border-radius:99px;background:var(--rr);color:#111}
.mz-foto{width:112px;height:112px;border-radius:50%;overflow:hidden;background:linear-gradient(135deg,var(--a),var(--b))}.mz-foto svg{width:100%;height:100%;display:block}
.mz-ya{background:#ffffff22;color:#fff}
.mz-top-aviso{position:fixed;left:10px;right:10px;top:calc(env(safe-area-inset-top,0px) + 10px);z-index:100005;max-width:440px;margin:auto;display:flex;gap:12px;align-items:center;text-align:left;padding:14px;border-radius:18px;border:3px solid var(--rr);background:linear-gradient(135deg,#3b1678,#12091f);color:#fff;font:13px/1.35 system-ui;box-shadow:0 0 28px var(--rr);animation:mzbaja .5s cubic-bezier(.2,1.5,.4,1) both;cursor:pointer}
.mz-top-aviso i{font-style:normal;font-size:34px}.mz-top-aviso b{display:block;font-size:15px;color:#fde047}.mz-top-aviso small{display:block;opacity:.75}
@keyframes mzbaja{from{transform:translateY(-140%)}}
.cbz-win{z-index:100001;overflow:auto}.cbz-win .cbz-msg{width:100%;max-width:360px;box-sizing:border-box;border:2px solid #fde047}
.cbz-row{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin:18px 0}
.cbz-pop{width:130px;animation:cbzpop .7s cubic-bezier(.2,1.6,.4,1) both}.cbz-pop .cbz{content-visibility:visible}
@keyframes cbzpop{from{opacity:0;transform:scale(0) rotate(-25deg)}to{opacity:1;transform:none}}`;
document.head.appendChild(st);

/* ---- Tutorial: te lleva a Cabezones y explica cómo funciona (una vez por usuario) ---- */
(function(){const K=()=>'cbzTut1_'+(S.me?S.me.uid:'');let st=-1,box=null,seen=0;
const T=[['🗿 Nuevo: Cabezones','Cada MC ahora tiene su muñeco para coleccionar. Toca el botón morado «Cabezones», o el de aquí abajo.','Llévame'],
['🏆 Tu vitrina','Aquí están todos los MCs. El contador de arriba te dice cuántos tienes. Las siluetas negras con «?» te faltan.','Siguiente'],
['🔓 Cómo se consiguen','Vota una batalla de un MC y su cabezón es tuyo. Es gratis. En parejas, te llevas los dos.','Siguiente'],
['🔎 Encuéntralos','Usa «Los míos» o «Me faltan», o busca un MC por su nombre.','¡Entendido!']];
const clear=()=>{if(box)box.remove();box=null;document.querySelectorAll('.cbz-hl').forEach(x=>x.classList.remove('cbz-hl'))};
function end(){st=-1;window.cbzTouring=false;clear();try{localStorage.setItem(K(),'1')}catch(e){}}
function show(){clear();const t=T[st];box=document.createElement('div');box.id='cbztut';box.setAttribute('role','dialog');
 box.innerHTML=`<b>${t[0]}</b><p>${t[1]}</p><button data-n>${t[2]}</button>${st<3?'<button data-s class="sk">Saltar</button>':''}`;
 box.onclick=e=>{if(e.target.closest('[data-s]'))return end();if(!e.target.closest('[data-n]'))return;if(st===0)go('cabezones');else if(st===3)end();else{st++;show()}};
 document.body.appendChild(box);const h=document.querySelector(['.cbz-nav','.cbz-hero','.cbz-grid','.alch'][st]);if(h){h.classList.add('cbz-hl');if(st)h.scrollIntoView({behavior:'smooth',block:st===2?'start':'center'})}}
window.cbzTour=()=>{st=1;window.cbzTouring=true;show()};
const _g=go;go=function(v){_g.apply(this,arguments);if(st===0&&S.v==='cabezones'){st=1;setTimeout(show,350)}};
/* Espera a que no haya otro tutorial ni ventana abierta */
setInterval(()=>{if(!S.me){seen=0;if(box){clear();st=-1;window.cbzTouring=false}return}
 const busy=['msgov','lgov','alov','tutbox','clbox','clforce','cldup'].some(i=>document.getElementById(i))||document.querySelector('.cbz-ov');
 if(box){box.style.display=busy||(st>0&&S.v!=='cabezones')?'none':'';const h=st===0&&document.querySelector('.cbz-nav');if(h)h.classList.add('cbz-hl');return}
 if(!S._lgSeen||busy||S.v!=='home'){seen=0;return}if(!seen){seen=Date.now();return}
 let done=1;try{done=localStorage.getItem(K())}catch(e){}
 if(st<0&&!done&&Date.now()-seen>4000){st=0;window.cbzTouring=true;show()}},1000);
})();
})();
