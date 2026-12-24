/* ===== Cabezones: un muñeco por MC, con la foto de su carta ===== */
(function(){
let CFG={},loaded=false,q='',filtro='all',votesBusy=false,adm={k:''},admMsg='';
const key=n=>String(n||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9ñ]/g,'');
/* Todas las cartas (fijas y del panel) agrupadas por MC; manda la más reciente */
function lista(){const m=new Map();ALB.forEach(c=>{if(!c||!c.img)return;const k=key(c.n),o=m.get(k);const p=BASE[k]&&BASE[k].y;if(!o||(String(o.y)!==p&&(String(c.y)===p||String(c.y)>String(o.y))))m.set(k,c)});
 return [...m].map(([k,c])=>({k,n:c.n,lg:c.lg,img:c.img})).sort((a,b)=>a.n.localeCompare(b.n,'es'))}
/* MCs de tus votos (en parejas cuenta cada uno) */
var KEEP=[],TIT='',perfil='';
function votados(votos){const s=new Set(votos===undefined?KEEP:[]);((votos===undefined?S.myVotes:votos)||[]).filter(v=>v.mz!==0).forEach(v=>[v.a,v.b].forEach(n=>{if(!n)return;s.add(key(n));String(n).split(/\s*(?:\/|&|\+|,)\s*/).forEach(p=>s.add(key(p)))}));return s}
function cargar(){
 if(!loaded&&window.FB&&FB.db){loaded=true;FB.fm.getDoc(FB.fm.doc(FB.db,'config','cabezones')).then(d=>{CFG=(d.exists()&&d.data().m)||{};if(S.v==='cabezones'||(S.v==='admin'&&S.admTab==='cartas'))R()}).catch(()=>{loaded=false})}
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
const OPT={f:['Diseño',['Masculino','Femenino']],s:['Piel',['Clara','Muy clara','Morena','Tostada','Oscura']],h:['Peinado',['Corto en punta','Rapado','Rizado','Largo','Gorra','Calvo','Gorro','Degradado','Rizos largos','Recogido']],hc:['Color de pelo',['Negro','Castaño','Castaño claro','Rubio','Pelirrojo','Canoso','Platino','Rubio rosado']],b:['Barba',['Sin barba','Perilla','Barba completa','Bigote']],r:['Accesorio',['Ninguno','Cadena','Gafas','Gafas y cadena','Gafas de sol','Gafas de sol y cadena']],c:['Ropa',['Negra','Blanca','Roja','Azul','Verde','Morada','Naranja','Amarilla','Gris']],gc:['Color de gorra',['Como la ropa','Negra','Blanca','Roja','Azul','Verde','Morada','Naranja','Amarilla','Gris']],x:['Seña propia',['Ninguna','Máscara','Bandera','Medalla','Franja en la ropa','Pañuelo','Tatuajes','Trofeo','Tapabocas']],m:['Mueca',['Media sonrisa','Sonrisa abierta','Serio','Sorprendido']]};
const BASE={
gazir:{y:'2021-2022',hc:0,h:7,x:2},bnet:{y:'2020',h:7,hc:2,b:1,r:1,x:7},chuty:{y:'2024',h:7,hc:1,b:2,c:0,x:7},
aczino:{y:'2019',s:2,h:4,gc:2,c:1,x:4},wos:{y:'2018',h:7,hc:2,m:1},toylokazo:{y:'2021-2022',c:8,x:1},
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
  `<circle cx="100" cy="24" r="19"/><path d="M46 80C36 18 164 18 154 80Q140 46 100 46T46 80Z"/>`][t.h]||'';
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
 ${melena}
 <path d="M76 222H124L121 264H104L100 232L96 264H79Z" fill="#19181e" ${K}/><path d="M79 262H97V276Q97 280 92 280H68Q66 266 79 262ZM103 262H121Q134 266 132 280H108Q103 280 103 276Z" fill="#34333b" ${K}/>
 <path d="${F?'M80 156Q100 148 120 156L126 172Q108 194 132 226H68Q92 194 74 172Z':'M80 156Q100 148 120 156L126 172L130 224H70L74 172Z'}" fill="${rp}" ${K}/><path d="M80 157Q63 164 60 212H73L81 176ZM120 157Q137 164 140 212H127L119 176Z" fill="${rp}" ${K}/>
 <circle cx="66" cy="219" r="9" fill="${sk}" ${K}/><circle cx="134" cy="219" r="9" fill="${sk}" ${K}/><path d="M87 144H113V160H87Z" fill="${rp}" ${K}/>${cadena}
 <circle cx="46" cy="94" r="13" fill="${sk}" ${K}/><circle cx="154" cy="94" r="13" fill="${sk}" ${K}/><path d="${cara}" fill="${sk}" ${K}/>
 ${cejas}<g fill="#1c1411"><ellipse cx="76" cy="91" rx="8" ry="10"/><ellipse cx="124" cy="91" rx="8" ry="10"/></g><g fill="#fff"><circle cx="79" cy="87" r="3.2"/><circle cx="127" cy="87" r="3.2"/></g>
 ${ln('M99 98Q94 112 103 112','#0004',3.5)}${F?'':barba+boca}${fem}<g fill="${hc}" ${K}>${pelo}</g>${aros}${gafas}${extra}</svg>`}
function muneco(c,on,i,f){const l=L.find(x=>x.i===c.lg)||{c:'#e53935',c2:'#b71c1c'};
 return `<div data-k="${c.k}" class="cbz${on?'':' off'}" style="--c1:${l.c};--c2:${l.c2};--d:${-(i%9)*.31}s"><div class="cbz-fig">${svg(f||rasgos(c.k))}</div>${on?'':'<span class="cbz-q">?</span>'}<div class="cbz-base"><b>${esc(c.n)}</b></div></div>`}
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
const NIV=['Burbuja de chat','Reacciones','Marco','Banner','Controles','Planilla','Tabla','Vitrina','Animación de envío','Título'];
const par=(a,b)=>[key(a),key(b)].sort().join('|');
function totales(k){const s=new Set();try{for(const x in SEASON_JOR)SEASON_JOR[x].forEach(j=>j.b.forEach(b=>{if(votados([{a:b[0],b:b[1]}]).has(k))s.add(x+'|'+par(b[0],b[1]))}))}catch(e){}return s.size}
function metas(k){const N=Math.min(totales(k)||20,20);let p=0;return BASE_N.map(b=>p=Math.max(p+1,Math.ceil(N*b/20)))}
function votosDe(k,l=S.myVotes){return new Set((l||[]).filter(v=>v.mz!==0&&votados([v]).has(k)).map(v=>bkey(v))).size}
const nivel=(k,l)=>{const n=votosDe(k,l);return metas(k).filter(m=>n>=m).length};
/* marco, banner y título: se registran en la app para que los demás también los vean */
let reg=false;
function registrar(){if(reg||!window.FB)return;reg=true;let css='@keyframes mzaro{50%{box-shadow:0 0 0 3px var(--a),0 0 0 6px #fde047,0 0 18px 6px var(--a)}}';
 lista().forEach(c=>{const id='mz_'+c.k,l=L.find(x=>x.i===c.lg)||{},a=ROPA[rasgos(c.k).c]||'#1d4ed8',b=l.c||'#6d28d9';
  FRAME_IDS.push(id);TITLES[id]={t:'Maestro de '+c.n};TT_TIER[id]='leg';
  css+=`.fr-${id},.frw-${id}>.av{--a:${a};box-shadow:0 0 0 3px #fde047,0 0 0 6px var(--a),0 0 12px 4px var(--a);animation:mzaro 2.4s ease-in-out infinite}.bn-${id}{background:radial-gradient(circle at 85% 20%,#fde04788,transparent 35%),repeating-linear-gradient(115deg,transparent 0 22px,#ffffff14 22px 26px),linear-gradient(135deg,${a},#0b1026 55%,${b})!important}.bn-${id}::after{content:${JSON.stringify(c.n.toUpperCase().replace(/[<>]/g,''))};position:absolute;right:12px;bottom:6px;font-weight:900;font-size:28px;color:#ffffff55;pointer-events:none}`});
 const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
 if(typeof bnOf==='function'){const o=bnOf;bnOf=u=>{const x=u&&u.shop;return x&&x.v>=2&&String(x.bn).startsWith('mz_')?'bn-'+x.bn:o(u)}}}
/* si bajas de nivel, se quita */
function revisar(){const x=S.me&&S.me.shop;if(!x||!S.myVotes)return;const q={};[['frame',3],['bn',4],['title',10]].forEach(([f,n])=>{const id=String(x[f]||'');if(id.startsWith('mz_')&&nivel(id.slice(3))<n)q[f]=''});if(Object.keys(q).length)shopSave({...x,...q})}
const ref=()=>FB.fm.doc(FB.db,'users',S.me.uid);
let sync='';
async function mzGuardar(extra){try{await FB.fm.setDoc(ref(),extra,{merge:true})}catch(e){console.error(e)}}
async function cargarPerfil(){if(!S.me||perfil===S.me.uid||!window.FB||!FB.db)return;const u=perfil=S.me.uid;KEEP=[];TIT='';sync='';
 try{const d=await FB.fm.getDoc(ref()),x=d.exists()?d.data():{};KEEP=x.cbz||[];TIT=x.cbzT||'';sync=u;if(S.v==='cabezones')R()}catch(e){perfil=''}}
function conservar(){if(!S.me||sync!==S.me.uid||!S.myVotes)return;const t=[...votados()];if(t.length>KEEP.length){KEEP=t;mzGuardar({cbz:t})}}
/* tiempo en la batalla */
const tk=b=>'cbz_t_'+S.me.uid+'_'+par(b.a,b.b);
const seg=b=>{try{return +localStorage.getItem(tk(b))||0}catch(e){return 0}};
const mmss=t=>Math.floor(t/60)+':'+String(t%60).padStart(2,'0');
let chipEl=null;
let vuelta=0;
setInterval(()=>{registrar();cargarPerfil();conservar();if(++vuelta%10===0)revisar();
 const ver=S.me&&S.v==='vote'&&S.bt&&S.bt.a&&document.visibilityState!=='hidden';
 if(!ver){if(chipEl){chipEl.remove();chipEl=null}return}
 const t=seg(S.bt)+1;try{localStorage.setItem(tk(S.bt),t)}catch(e){}
 if(!chipEl){chipEl=document.createElement('div');chipEl.className='cbz-time';document.body.appendChild(chipEl)}
 chipEl.textContent=t<MIN?'⏱ '+mmss(MIN-t)+' para que cuente':'✅ Ya cuenta para cabezón'},1000);
function mzAviso(t){const e=document.createElement('div');e.className='cbz-time';e.style.bottom='130px';e.textContent=t;document.body.appendChild(e);setTimeout(()=>e.remove(),5000)}
function envio(){let k='';try{k=localStorage.getItem('cbz_fx_'+S.me.uid)}catch(e){}const c=k&&lista().find(x=>x.k===k);if(!c||nivel(k)<9)return;
 const e=document.createElement('div');e.className='cbz-fx';e.innerHTML=`<div>${muneco(c,true,0)}<b>¡VOTO ENVIADO!</b></div>`;document.body.appendChild(e);setTimeout(()=>e.remove(),2200)}
function ficha(k){const c=lista().find(x=>x.k===k);if(!c)return;const tengo=votados().has(k),n=votosDe(k),m=metas(k),N=totales(k),lv=m.filter(x=>n>=x).length,sig=m[lv];
 const el=document.createElement('div');el.className='cbz-ov cbz-win';
 const fila=(t,i)=>{const ok=i<lv,usar=ok&&[2,3,8,9].includes(i);return `<li class="${ok?'ok':''}"><i>${ok?'✓':i+1}</i><span>${i===9?'Título «Maestro de '+esc(c.n)+'»':t}<small>${N&&N<10&&m[i]>N?'Se abre al añadir batallas':m[i]+(m[i]===1?' batalla':' batallas')}${[2,3,8,9].includes(i)?'':' · diseño en camino'}</small></span>${usar?`<button class="btn" data-u="${i}">Usar</button>`:''}</li>`};
 el.innerHTML=`<div class="cbz-msg"><div style="width:150px;margin:auto">${muneco(c,tengo,0)}</div><b>Maestría nivel ${lv}/10</b><div class="cbz-bar"><i style="width:${sig?Math.min(100,n*100/sig):100}%"></i></div><p>${sig?`${n}/${sig} · te faltan ${sig-n} para el nivel ${lv+1}`:'¡Maestría completa!'}</p><ul class="cbz-lv">${NIV.map(fila).join('')}</ul><button class="btn" data-x>Cerrar</button></div>`;
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.u==='8'){try{localStorage.setItem('cbz_fx_'+S.me.uid,k)}catch(x){}b.textContent='En uso'}
  else if(['2','3','9'].includes(b.dataset.u)){const f={2:'frame',3:'bn',9:'title'}[b.dataset.u];
   if(!(S.me.shop&&S.me.shop.v>=2)){mzAviso('Abre la Tienda una vez y vuelve a tocar «Usar»');return}
   if(f==='title'){TIT='Maestro de '+c.n;mzGuardar({cbzT:TIT})}
   shopSave({...S.me.shop,[f]:'mz_'+k});b.textContent='En uso'}else if('x'in b.dataset){el.remove();R()}};
 document.body.appendChild(el)}
document.addEventListener&&document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('#cbzgrid [data-k]');if(t&&S.me)ficha(t.dataset.k)});
function preparar(v){const t=seg({a:v.a,b:v.b});return t>=MIN?1:0}
async function alGuardar(orig,args,v,nuevo){if(!S.me)return orig.apply(B,args);
 const c=preparar(v);if(c)v.mz=1;else if(nuevo)v.mz=0;
 let prev=null;try{prev=(await B.votesOfUser(S.me.uid)).slice()}catch(e){}
 const antes=prev&&new Set([...KEEP,...votados(prev)]),ks=[...votados([{a:v.a,b:v.b}])],lv=prev?ks.map(k=>nivel(k,prev)):[];
 await orig.apply(B,args);
 try{if(!c){if(nuevo)mzAviso('Voto guardado. No cuenta para cabezón: faltaban '+mmss(MIN-seg(v)));return}
  localStorage.removeItem(tk(v));if(!prev)return;
  S.myVotes=(await B.votesOfUser(S.me.uid)).slice();
  const nuevos=lista().filter(x=>ks.includes(x.k)&&!antes.has(x.k));
  if(nuevos.length){localStorage.setItem('cbz_visto_'+S.me.uid,'1');setTimeout(()=>celebrar(nuevos),600)}
  ks.forEach((k,i)=>{const x=lista().find(y=>y.k===k),n=nivel(k);if(x&&n>lv[i])mzAviso('⭐ '+x.n+': maestría nivel '+n)});
  conservar();envio()}catch(e){console.error(e)}}
const _add=B.addVote,_up=B.updateVote;
B.addVote=function(v){return alGuardar(_add,[v],v,true)};
if(_up)B.updateVote=function(id,v){return alGuardar(_up,[id,v],v,false)};
VIEW.cabezones=cabezonesV;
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
.cbz-time{position:fixed;left:12px;bottom:84px;z-index:100002;pointer-events:none;background:#0e0b1aee;color:#fff;border:1px solid #fde047;border-radius:99px;padding:6px 12px;font-size:13px}
.cbz-fx{position:fixed;inset:0;z-index:100000;pointer-events:none;display:flex;align-items:center;justify-content:center;text-align:center;color:#fde047;font-size:24px}.cbz-fx>div{width:200px;animation:cbzpop .7s both}
.cbz-lv{list-style:none;padding:0;text-align:left}.cbz-lv li{display:flex;gap:10px;align-items:center;padding:8px;margin:6px 0;border-radius:14px;border:1px solid #8884;opacity:.55}.cbz-lv li.ok{opacity:1;border-color:#fde047}.cbz-lv i{width:26px;text-align:center;font-style:normal;font-weight:800}.cbz-lv span{flex:1}.cbz-lv small{display:block;opacity:.7}
#cbzgrid [data-k]{cursor:pointer}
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
