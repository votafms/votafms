/* Grafitis: cofres, colección, venta, guía, título y trofeo */
(function(){
const TROFEO='data:image/webp;base64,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';
const R_=[ /* nombre, estrellas, peso %, precio, color, latas */
['Tiza',1,24,25,'#9ca3af','Barra Flow Rima Beat Mic Real Calle Rap Tema Pista Jurado Voto'],
['Marcador',1,20,40,'#cbd5e1','Punch Métrica Doble Ego Respeto Crew Barrio Estilo Verso Ritmo Bombo Caja Loop Scratch Plaza Tarima Grito Mano Turno Compás Skill Tinta Parche Libre Ole'],
['Sticker',2,16,50,'#ffffff','Fuego Rayo Clave Nivel Final Gallo Duelo Ronda Toque Vibra Sudor Hambre Calma Furia Truco Jugada Golpe Remate Filo Poder Aire Sangre Puro Vivo Acote'],
['Plantilla',2,13,60,'#d6a05c','Doblete Triplete Kickback Plantilla Ingenio Presencia Puesta Personaje Termas Deluxe Minuto Acapella Cypher Bloque Asfalto Metro Esquina Azotea Muro Ladrillo Vagón Túnel'],
['Spray',3,10,75,'#4ade80','Brutal Letal Crudo Bestia Titán Volcán Trueno Huracán Cobra Lobo Pantera Halcón Tigre Dragón Cometa Meteoro Avalancha Ciclón Chispa Humo'],
['Bomba',3,7,80,'#3b82f6','Recital Reloj Imperio Dinastía Cumbre Corona Trono Reinado Gloria Honor Leyenda Maestro Oráculo Fénix Kraken Atlas'],
['Mural',4,5,100,'#a855f7','Olimpo Eclipse Nova Galaxia Aurora Cosmos Infinito Eterno Mítico Supremo Réplica Resurgir'],
['Wildstyle',4,3,120,'#ec4899','Prime Apex Zenit Génesis Vórtice Quasar Nebula Órbita Pulsar'],
['Neón',5,1.5,130,'#22d3ee','Neón Ultra Hiper Astral Láser Plasma'],
['Leyenda',5,.5,150,'#facc15','Goat Inmortal Rey']];
const L_=[];R_.forEach((r,i)=>r[5].split(' ').forEach((n,j)=>L_.push({id:i+'_'+j,n,r:i,j})));
const gf=()=>Object.assign({o:{},n:0,d:'',c:0,k:[],rep:0},shopS().gf||{});
const save=(g,extra)=>shopSave(Object.assign({},shopS(),{gf:g},extra||{}),'No se pudo guardar tus grafitis.');
const tengo=g=>Object.keys(g.o).length, full=g=>tengo(g)>=L_.length;

const pts=(x,y,n,a,b)=>Array.from({length:n*2},(_,i)=>{const t=i*Math.PI/n-Math.PI/2,q=i%2?b:a;return (x+q*Math.cos(t)).toFixed(1)+','+(y+q*Math.sin(t)).toFixed(1)}).join(' ');
const rayos=(x,y,l,col,op)=>Array.from({length:12},(_,i)=>{const a=i*Math.PI/6,p=t=>`${(x+l*Math.cos(t)).toFixed(0)} ${(y+l*Math.sin(t)).toFixed(0)}`;return `<path d="M${x} ${y}L${p(a)} ${p(a+.25)}Z" fill="${col}" opacity="${op}"/>`}).join('');
function lata(c,off){const r=c.r,j=c.j,n=r*13+j,h=(n*67)%360,S=r==0?35:r==3?45:85,L=r==0?58:r==3?60:55;
 const a=off?'#39324c':r==9?'#f5b82e':r==8?'#1b1630':`hsl(${h} ${S}% ${L}%)`,b=r==3?'#2a2030':r==9?['#8e1238','#1d2a6b','#5b1a7a'][j%3]:`hsl(${(h+150)%360} 85% 60%)`,neon=`hsl(${h} 95% 60%)`,k='#110b1c',uid='gc'+r+'_'+j;
 let s=`<svg viewBox="0 0 100 130" width="100%"><clipPath id="${uid}"><rect x="29" y="40" width="42" height="72" rx="6"/></clipPath>`;
 if(!off){if(r>=6)s+=rayos(50,70,90,r==9?'#ffe58a':neon,.28);
  if(r==2)s+=`<path d="M22 40q0-30 28-30t28 30v72q0 10-10 10H32q-10 0-10-10z" fill="#fff"/>`;
  if(r>=4)s+=`<g fill="${r==9?'#ffe58a':neon}"><circle cx="17" cy="27" r="9"/><circle cx="27" cy="21" r="10"/><circle cx="25" cy="31" r="8"/>${[[12,55],[86,30],[90,80],[14,100],[82,108],[74,16]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="2"/>`).join('')}</g>`;
  if(r>=7&&r!=8)s+=`<path d="M30 55L4 46 20 70 3 92 30 86M70 55L96 46 80 70 97 92 70 86" fill="${neon}" stroke="${k}" stroke-width="2.5"/>`;}
 s+=`<g stroke="${k}" stroke-width="2.5"${r==8&&!off?` style="filter:drop-shadow(0 0 4px ${neon})"`:''}><path d="M30 38q2-15 20-15t20 15z" fill="#d5d8e6"/><rect x="45" y="15" width="10" height="9" fill="#d5d8e6"/><rect x="28" y="38" width="44" height="76" rx="7" fill="${a}"/></g>`;
 if(!off){const col=r==8?neon:b,m=n%4;
  s+=`<g clip-path="url(#${uid})" stroke="${col}" stroke-width="5" fill="none" opacity=".85">`+[[50,62,74,86,98].map(y=>`<path d="M28 ${y}h44"/>`).join(''),[36,47,58,69].map(x=>`<path d="M${x} 38v76"/>`).join(''),[55,75,95].map(y=>`<path d="M28 ${y}q6-8 11 0t11 0 11 0 11 0"/>`).join(''),[50,68,86,104,122].map(y=>`<path d="M26 ${y}l48-26"/>`).join('')][m]+'</g>';
  if(r>=1&&r!=2&&r!=3)s+=`<path d="M36 40v${10+n%9}M48 40v6M62 40v${8+n%13}" stroke="${col}" stroke-width="4" stroke-linecap="round"/>`;}
 s+=`<path d="M26 38h48M26 114h48" stroke="#d5d8e6" stroke-width="5" stroke-linecap="round"/>`;
 if(off)return s+`<text x="50" y="86" fill="#aaa" font-size="30" font-weight="800" text-anchor="middle">?</text></svg>`;
 const emb=(x,y)=>{const f=[[5,9,4],[4,10,4],[8,9,6],[3,10,8],[6,9,7],[10,9,7],[5,8,8],[12,9,6]][n%8];return `<polygon points="${pts(x,y,...f)}" fill="#fff" stroke="${k}" stroke-width="1.5"/>`};
 if(r<5)s+=`<circle cx="50" cy="74" r="13" fill="${r==9?b:k}" opacity=".8"/>`+emb(50,74);
 else{const m=j%3,mal=m==0;
  s+=`<g fill="#fff" stroke="${k}" stroke-width="2"><circle cx="41" cy="63" r="7"/><circle cx="59" cy="63" r="7"/></g><circle cx="42" cy="64" r="3" fill="${k}"/><circle cx="58" cy="64" r="3" fill="${k}"/>`;
  if(mal)s+=`<path d="M32 51l16 7M68 51l-16 7" stroke="${k}" stroke-width="3.5"/><rect x="39" y="75" width="22" height="9" rx="3" fill="#fff" stroke="${k}" stroke-width="2"/><path d="M41 79.5h18M46 75v9M54 75v9" stroke="${k}"/>`;
  else{s+=`<path d="M39 76q11 ${m==1?16:9} 22 0z" fill="#6b1030" stroke="${k}" stroke-width="2"/>`;if(m==2)s+=`<path d="M50 80q0 12 7 8t0-9z" fill="#ff6b95" stroke="${k}" stroke-width="1.5"/>`}
  s+=emb(50,100)}
 if(r>=6)s+=`<path d="M28 82L15 90 11 70M72 82l13 8 4-20" fill="none" stroke="#d5d8e6" stroke-width="4"/><g fill="#fff" stroke="${k}" stroke-width="2"><circle cx="11" cy="68" r="6"/><circle cx="89" cy="68" r="6"/></g>`;
 if(r==9||(r==7&&j%3==0))s+=`<path d="M32 23l-4-19 13 10 9-13 9 13 13-10-4 19z" fill="#ffd23f" stroke="${k}" stroke-width="2.5"/><circle cx="50" cy="16" r="3" fill="#e11d48"/>`;
 return s+'</svg>'}

const CF=[['Madera','#a0622f','#5f3418','#9aa0ac','#3a2220','#c98a4b'],['Plata','#a9b9d0','#6d7b94','#eef2ff','#172a4d','#7fb0e8'],['Oro','#eda817','#a56f0c','#ffe88f','#4a2e07','#ffd23f'],['Cristal','#7d31d4','#4d1a8a','#ff8be0','#2c0f52','#c77dff'],['Fuego','#5c1622','#360a12','#f5bb2c','#55150a','#ff7a1e']];
const cofre=s=>{const[,a,o,b,,luz]=CF[s-1],k='#150c1e';
 const remache=(x,y)=>`<circle cx="${x}" cy="${y}" r="3.5" fill="${b}" stroke="${k}" stroke-width="1.5"/>`;
 return `<svg viewBox="0 0 240 210" width="100%" style="overflow:visible">
 ${s==5?'<g class="gfll"><path d="M34 180Q6 130 40 92Q40 122 54 130Q46 74 92 40Q86 78 108 90Q112 46 140 24Q136 70 164 92Q176 74 172 54Q212 96 196 132Q208 124 214 104Q236 150 206 180Z" fill="#ff7a1a"/><path d="M52 180Q38 140 62 118Q68 142 82 146Q76 104 118 72Q112 112 140 124Q146 104 160 96Q154 130 176 140Q190 132 192 120Q210 156 188 180Z" fill="#ffd54a"/></g>':''}
 ${s==4?'<g fill="#d9a6ff" stroke="#150c1e" stroke-width="3" stroke-linejoin="round"><path d="M48 182L12 132 24 102 54 140ZM192 182L228 132 216 102 186 140Z"/><path d="M48 150L30 84 48 66 62 120ZM192 150L210 84 192 66 178 120Z" opacity=".85"/></g>':''}
 <g stroke="${k}" stroke-width="4" stroke-linejoin="round">
  <ellipse class="gfin" cx="120" cy="112" rx="70" ry="13" fill="${luz}"/>
  <path d="M48 112H192V178Q192 190 180 190H60Q48 190 48 178Z" fill="${a}"/>
  <path d="M48 166H192V178Q192 190 180 190H60Q48 190 48 178Z" fill="${o}"/>
  <path d="M68 112h18v78H68ZM154 112h18v78h-18Z" fill="${b}"/></g>
 <path d="M90 132H150M90 150H150" stroke="${o}" stroke-width="4" stroke-linecap="round"/>
 ${[124,154,178].map(y=>remache(77,y)+remache(163,y)).join('')}
 <g class="gftp"><g stroke="${k}" stroke-width="4" stroke-linejoin="round">
  <path d="M42 112V96Q42 54 88 54H152Q198 54 198 96V112Z" fill="${a}"/>
  <path d="M68 112V58h18v54ZM154 112V58h18v54Z" fill="${b}"/>
  <rect x="38" y="102" width="164" height="16" rx="5" fill="${b}"/></g>
  <path d="M54 82Q60 66 78 64M96 64H144" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".45"/>
  ${s==5?`<path d="M90 56L84 22 104 38 120 12 136 38 156 22 150 56Z" fill="${b}" stroke="${k}" stroke-width="4" stroke-linejoin="round"/>`:''}
  <path d="M100 98H140V128Q140 144 120 148Q100 144 100 128Z" fill="${b}" stroke="${k}" stroke-width="4" stroke-linejoin="round"/>
  ${s>=3?`<polygon points="${pts(120,120,2,14,8)}" fill="${['#22d3ee','#ff3d6e','#5eead4'][s-3]}" stroke="${k}" stroke-width="2.5"/>`:`<circle cx="120" cy="117" r="6" fill="${k}"/><path d="M120 119v13" stroke="${k}" stroke-width="5" stroke-linecap="round"/>`}
 </g></svg>`};

function sortear(g){const libres=r=>L_.filter(c=>c.r==r&&(!g.o[c.id]||g.o[c.id][0]+g.o[c.id][1]<3));
 const rs=R_.map((x,i)=>i).filter(i=>libres(i).length);let t=Math.random()*rs.reduce((s,i)=>s+R_[i][2],0),r=rs[0];
 for(const i of rs){t-=R_[i][2];if(t<0){r=i;break}}
 const l=libres(r),nu=l.filter(c=>!g.o[c.id]),re=l.filter(c=>g.o[c.id]);
 const p=nu.length&&(!re.length||g.rep>=2||Math.random()<.8)?nu:re;return p[Math.floor(Math.random()*p.length)]}

const capa=h=>{const d=document.createElement('div');d.className='gfov';d.innerHTML=h;document.body.appendChild(d);return d};
const mueve=(e,k,ms)=>e&&e.animate&&e.animate(k,{duration:ms,easing:'ease-out'});
const anim=e=>mueve(e,[{transform:'scale(.3) rotate(-12deg)'},{transform:'scale(1.15) rotate(5deg)'},{transform:'none'}],500);
function chispas(d,col,n){for(let i=0;i<n;i++){const p=document.createElement('i');p.style.cssText=`position:absolute;left:50%;top:45%;width:9px;height:9px;border-radius:${i%2?'50%':'2px'};background:${i%3?col:'#fff'};pointer-events:none`;d.appendChild(p);const t=Math.random()*6.28,q=90+Math.random()*180;
 const an=mueve(p,[{transform:'none',opacity:1},{transform:`translate(${Math.cos(t)*q}px,${Math.sin(t)*q}px) rotate(400deg)`,opacity:0}],700+Math.random()*600);if(an)an.onfinish=()=>p.remove();else p.remove()}}
const estrellas=n=>`<div class="gfst">${'★'.repeat(n)}<i>${'★'.repeat(5-n)}</i></div>`;
let abriendo=false;
const espera=ms=>new Promise(r=>setTimeout(r,ms));
const juega=(e,k,ms,o)=>{if(e&&e.animate)e.animate(k,Object.assign({duration:ms,easing:'ease-in-out'},o));return espera(ms)};
const tiembla=(e,f,ms)=>juega(e,[0,-1,1,-1,1,-.6,.6,0].map(v=>({transform:`translateX(${v*f}px) rotate(${v*f/3}deg)`})),ms);
window.gfAbrir=async()=>{const g=gf();if(abriendo||g.n<1||full(g))return;abriendo=true;
 const c=sortear(g),o={...g.o},nueva=!o[c.id];o[c.id]=nueva?[0,0]:[o[c.id][0]+1,o[c.id][1]];
 if(!await save({...g,o,n:g.n-1,rep:nueva?0:g.rep+1})){abriendo=false;return}
 const fin=R_[c.r][1],col=R_[c.r][4],pasos=[0,0,0,0];for(let i=1;i<fin;i++)pasos[Math.floor(Math.random()*4)]++;
 let s=1,t=0,ocupado=true;
 const d=capa(`<div class="gfst">${'<span>★</span>'.repeat(5)}</div><div class="gfesc"><div class="gfray"></div><div class="gfsom"></div><div class="gfonda"></div><div class="gfbox"><div class="gfflo">${cofre(1)}</div></div></div><b class="gfnom"></b><div class="gfq">${'<span></span>'.repeat(4)}</div><small>Toca para mejorar el cofre</small>`);
 const $=q=>d.querySelector(q),esc_=$('.gfesc'),box=$('.gfbox'),flo=$('.gfflo');
 const marca=()=>{d.style.setProperty('--luz',CF[s-1][5]);$('.gfnom').textContent='Cofre de '+CF[s-1][0].toLowerCase();
  d.querySelectorAll('.gfst span').forEach((e,i)=>{if(i<s&&!e.classList.contains('on')){e.classList.add('on');juega(e,[{transform:'scale(2.4)'},{transform:'scale(1)'}],320)}});
  $('.gfray').style.opacity=s>1?.15+s*.08:0};
 marca();
 await juega(box,[{transform:'translateY(-70vh)'},{transform:'translateY(0) scale(1.14,.84)',offset:.65},{transform:'translateY(-14px) scale(.96,1.05)',offset:.82},{transform:'none'}],620);
 ocupado=false;
 d.onclick=async()=>{if(ocupado)return;
  if(t>4){d.remove();abriendo=false;R();return}
  ocupado=true;
  if(t<4){const sube=pasos[t],punto=d.querySelectorAll('.gfq span')[t];t++;
   await juega(box,[{transform:'none'},{transform:'scale(1.12,.86)'}],130,{fill:'forwards'});
   box.getAnimations?.().forEach(a=>a.cancel());
   if(sube){juega(box,[{transform:'scale(1.12,.86)'},{transform:'translateY(-46px) scale(.92,1.1)',offset:.45},{transform:'translateY(0) scale(1.12,.88)',offset:.8},{transform:'none'}],560);
    await espera(240);s+=sube;flo.innerHTML=cofre(s);marca();
    juega($('.gfonda'),[{transform:'scale(.3)',opacity:.9},{transform:'scale(2.2)',opacity:0}],550,{easing:'ease-out'});
    juega(flo,[{filter:'brightness(3)'},{filter:'brightness(1)'}],320);chispas(d,CF[s-1][5],12+s*6);await espera(320)}
   else await tiembla(box,7,380);
   punto.className=sube?'si':'no';punto.textContent=sube?'▲':'–';
   if(t==4)$('small').textContent='Toca para abrirlo';
   ocupado=false;return}
  t++;$('small').textContent='';$('.gfq').style.visibility='hidden';
  flo.style.animation='none';
  await tiembla(box,5,380);await tiembla(box,11,420);
  const tapa=$('.gftp');
  juega(tapa,[{transform:'none'},{transform:'translateY(-58px) rotate(-9deg) scaleY(.6)',offset:.7},{transform:'translateY(-48px) rotate(-7deg) scaleY(.6)'}],420,{fill:'forwards',easing:'ease-out'});
  esc_.classList.add('abierto');chispas(d,col,fin*18);
  await juega($('.gfin'),[{filter:'brightness(1)'},{filter:'brightness(2.5)'}],420,{fill:'forwards'});
  const premio_=document.createElement('div');premio_.className='gfsale';premio_.innerHTML=lata(c);esc_.appendChild(premio_);
  juega(box,[{transform:'none',opacity:1},{transform:'translateY(22px) scale(.68)',opacity:.3}],600,{fill:'forwards'});
  await juega(premio_,[{transform:'translate(-50%,60px) scale(.2)',opacity:0},{transform:'translate(-50%,-34px) scale(1.12)',opacity:1,offset:.7},{transform:'translate(-50%,-14px) scale(1)',opacity:1}],750,{easing:'ease-out'});
  premio_.style.transform='translate(-50%,-14px)';
  $('.gfray').style.opacity=.2+fin*.1;d.style.setProperty('--luz',col);
  $('.gfnom').innerHTML=`<span style="color:${col}">${R_[c.r][0]}</span><br><span class="gfn2">${c.n}</span>`;
  juega($('.gfnom'),[{transform:'translateY(16px)',opacity:0},{transform:'none',opacity:1}],300);
  $('small').textContent=(nueva?'¡Nuevo grafiti!':'Repetido, puedes venderlo.')+' Toca para cerrar';
  if(fin>=4)chispas(d,col,fin*14);
  await espera(250);ocupado=false}};

window.gfVender=async id=>{const g=gf(),x=g.o[id];if(!x||x[0]<1||x[1]>=3)return;const c=L_.find(c=>c.id==id);
 await save({...g,o:{...g.o,[id]:[x[0]-1,x[1]+1]}},{bonus:(+shopS().bonus||0)+R_[c.r][3]})};
window.gfReclamar=async()=>{const g=gf(),s=shopS(),own=Array.isArray(s.own)?s.own:[];if(!full(g)||g.claim)return;
 if(await save({...g,claim:1},{own:[...new Set([...own,'lk_vitrina','title_maestrog'])]})){const d=capa(`<img src="${TROFEO}" width="260"><h2>Maestro de los grafitis</h2><div>El trofeo está en tu vitrina y el título en tu baúl.</div><small>Toca para cerrar</small>`);anim(d.firstChild);d.onclick=()=>d.remove()}};

TITLES.maestrog={t:'Maestro de los grafitis',ic:'🎨'};TT_TIER.maestrog='leg';
const titulo=()=>{const s=shopS(),en=s.title==='maestrog';return `<button class="btn" onclick="shopEq('title','${en?'':'maestrog'}')">${en?'✓ Título en uso · Quitar':'Equipar título: Maestro de los grafitis'}</button>`};
const premio=g=>`<div class="card" style="text-align:center"><img src="${TROFEO}" width="130" style="${g.claim?'':'filter:grayscale(.7)'}"><br><b>Maestro de los grafitis</b><div class="mu">Completa los 150 y gana este título y trofeo.</div>${g.claim?titulo():full(g)?'<button class="btn" onclick="gfReclamar()">Reclamar</button>':''}</div>`;
let ver='todos',rar='',ord='rareza',q='';
const filtradas=g=>{const t=q.trim().toLowerCase();let l=L_.filter(c=>{const x=g.o[c.id];return (rar===''||c.r==rar)&&(!t||(x&&c.n.toLowerCase().includes(t)))&&(ver=='todos'||(ver=='tengo'&&x)||(ver=='faltan'&&!x)||(ver=='rep'&&x&&x[0]>0))});
 return l.sort((a,b)=>ord=='nombre'?a.n.localeCompare(b.n,'es'):ord=='comun'?a.r-b.r:b.r-a.r)};
const mini=(g,c)=>{const x=g.o[c.id],col=x?R_[c.r][4]:'#453d5c';return `<button style="--c:${col}" onclick="gfVer('${c.id}')">${lata(c,!x)}<b>${x?c.n:'???'}</b><small>${x?(x[0]?'x'+(x[0]+1):'✓'):R_[c.r][0]}</small></button>`};
const rejilla=()=>{const g=gf();return filtradas(g).map(c=>mini(g,c)).join('')||'<p class="mu" style="grid-column:1/-1">No hay grafitis con ese filtro.</p>'};
window.gfF=(k,v)=>{if(k=='v')ver=v;if(k=='r')rar=v;if(k=='o')ord=v;R()};
window.gfQ=t=>{q=t;const e=document.getElementById('gf5');if(e)e.innerHTML=rejilla()};
window.gfVer=id=>{document.querySelector('.gffi')?.remove();const g=gf(),c=L_.find(c=>c.id==id),x=g.o[id],r=R_[c.r];
 const d=capa(`<b style="color:${r[4]}">${r[0]} ${'★'.repeat(r[1])}</b><div class="gfpr">${lata(c,!x)}</div><h2>${x?c.n:'???'}</h2>${x?`<div>Repetidos: ${x[0]} · Vendido ${x[1]}/3</div>${x[0]>0&&x[1]<3?`<button class="btn" data-v>Vender por ${r[3]} monedas</button>`:''}`:'<div>Aún no lo tienes.</div>'}<button class="btn s">Cerrar</button>`);d.classList.add('gffi');
 d.onclick=async e=>{if(e.target.dataset.v!=null){d.remove();await gfVender(id);R();gfVer(id)}else if(e.target===d||e.target.classList.contains('s'))d.remove()}};
VIEW.grafitis=function(){if(!S.me)return '<div class="card">Crea una cuenta para coleccionar grafitis.</div>';
 const g=gf(),n=tengo(g),op=(o,v)=>o.map(([k,t])=>`<option value="${k}" ${v===k?'selected':''}>${t}</option>`).join('');
 return `<h1>Grafitis</h1><div class="es-r"><div><b>${n}/150</b><small>${Math.round(n/1.5)}% completado</small></div><div><b>${g.d==new Date().toDateString()?g.c:0}/15</b><small>Cofres de hoy</small></div></div><progress max="150" value="${n}" style="width:100%"></progress>
 ${g.n>0&&!full(g)?`<button class="btn" onclick="gfAbrir()">Abrir cofre (${g.n})</button>`:''}${premio(g)}
 <div class="gfch">${[['todos','Todos'],['tengo','Tengo'],['faltan','Me faltan'],['rep','Repetidos']].map(([k,t])=>`<button class="${ver==k?'on':''}" onclick="gfF('v','${k}')">${t}</button>`).join('')}</div>
 <input class="alq" placeholder="Buscar grafiti" value="${esc(q)}" oninput="gfQ(this.value)" style="width:100%">
 <div class="gfch"><select class="alq" onchange="gfF('r',this.value)">${op([['','Todas las rarezas'],...R_.map((r,i)=>[String(i),r[0]])],rar)}</select><select class="alq" onchange="gfF('o',this.value)">${op([['rareza','Más raros'],['comun','Más comunes'],['nombre','Nombre']],ord)}</select></div>
 <div class="gf5" id="gf5">${rejilla()}</div>`};

const MINIMO=180,TK='gf_tiempo';
const leeT=()=>{try{return JSON.parse(localStorage.getItem(TK))||{}}catch(e){return {}}};
let tiempos=leeT();
const guardaT=()=>{try{const k=Object.keys(tiempos);while(k.length>40)delete tiempos[k.shift()];localStorage.setItem(TK,JSON.stringify(tiempos))}catch(e){}};
const clave=()=>{try{const b=S.bt||{};return JSON.stringify([S.me.uid,S.lg,S.temp,b.a,b.b,b.j,b.y,!!S.duelOn])}catch(e){return ''}};
const mmss=n=>Math.floor(n/60)+':'+String(n%60).padStart(2,'0');
const puede=g=>!full(g)&&!(g.d==new Date().toDateString()&&g.c>=15);
let antes=Date.now();
setInterval(()=>{const ahora=Date.now(),paso=Math.min(ahora-antes,2000)/1000;antes=ahora;
 let chip=document.getElementById('gfchip');
 if(!S.me||S.v!='vote'||S.editId||(S.libre&&!S.duelOn)||full(gf())){chip?.remove();return}
 const ponlo=(clase,txt)=>{if(!chip){chip=document.createElement('div');chip.id='gfchip';document.body.appendChild(chip)}
  const h=document.getElementById('top');chip.style.top=Math.max(8,(h?h.getBoundingClientRect().bottom:60)+8)+'px';chip.className=clase;chip.textContent=txt};
 if(!puede(gf())){ponlo('','🎁 Ya tienes los 15 cofres de hoy');return}
 const k=clave();if(!document.hidden){tiempos[k]=Math.min(MINIMO,(tiempos[k]||0)+paso);guardaT()}
 const falta=Math.ceil(MINIMO-(tiempos[k]||0));
 ponlo(falta>0?'':'listo',falta>0?'🎁 Cofre: faltan '+mmss(falta)+' de 3:00':'🎁 Cofre listo: guarda tu voto')},1000);

const push=pushVote;pushVote=async function(v){const duelo=S.duelOn,editando=S.editId,kt=S.me?clave():'';await push.apply(this,arguments);
 if(!S.me||S.last!==v||editando||S.dupNote||v.imp||(v.free&&!duelo))return;
 const g=gf(),hoy=new Date().toDateString(),k=bkey(v)+(v.free?'|'+v.ts:''),c=g.d==hoy?g.c:0;
 if(full(g)||c>=15||g.k.includes(k))return;
 const llevo=tiempos[kt]||0;delete tiempos[kt];guardaT();document.getElementById('gfchip')?.remove();
 if(llevo<MINIMO){const m='Voto guardado. Sin cofre: hay que estar 3 minutos votando.';if(typeof drToast=='function')drToast(m);return}
 if(await save({...g,d:hoy,c:c+1,n:g.n+1,k:[...g.k,k]}))gfAbrir()};

const nv=navH;navH=function(){let x=nv.apply(this,arguments);if(S.v=='grafitis')x=x.replace('class="on"','class=""');
 return x+`<button class="${S.v=='grafitis'?'on':''}" onclick="go('grafitis')" aria-label="Grafitis"><span class="ni">🎨</span><span class="nl">Grafitis</span></button>`};
const vt=vitrinaH;vitrinaH=function(){const h=vt.apply(this,arguments);return h&&gf().claim?`<div class="card" style="text-align:center"><img src="${TROFEO}" width="110"><br><b>Maestro de los grafitis</b></div>`+h:h};
const bz=VIEW.baul;VIEW.baul=function(){return bz.apply(this,arguments)+(S.me&&gf().claim?titulo():'')};

const GUIA=`<svg class="gu-p" viewBox="0 0 100 140" aria-label="El Dios del Freestyle"><path d="M18 140Q18 80 50 78Q82 80 82 140Z" fill="#a16207" stroke="#160f12" stroke-width="2.5" stroke-linejoin="round"/>
<g class="gu-brazo"><path d="M70 92L90 62L90 46L96 46L96 64L80 100Z" fill="#fde047" stroke="#160f12" stroke-width="2.5" stroke-linejoin="round"/></g>
<path d="M22 52Q22 40 30 30L30 22H70Q70 32 72 34Q78 34 80 26Q92 50 76 68Q64 82 45 80Q22 76 22 52Z" fill="#fde047" stroke="#160f12" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M31 28L27 4L40 14L50 0L60 14L73 4L69 28Z" fill="#fbbf24" stroke="#160f12" stroke-width="2.5" stroke-linejoin="round"/><circle cx="50" cy="20" r="4" fill="#ef4444"/>
<path d="M30 45Q46 46 46 58Q31 58 30 45ZM70 45Q54 46 54 58Q69 58 70 45Z" fill="none" stroke="#160f12" stroke-width="2.5" stroke-linejoin="round"/><path class="gu-m" d="M40 64H60Q50 78 40 64Z" fill="#7f1d1d" stroke="#160f12" stroke-width="2.5" stroke-linejoin="round"/></svg>`;
const habla=(txt,si,no,fin)=>{const d=document.createElement('div');d.className='gu';d.style.pointerEvents='auto';d.innerHTML=`<div class="gu-b">${GUIA}<div class="gu-t"><b style="color:#ffc83d">El Dios del Freestyle</b><p>${txt}</p><button>${si}</button>${no?`<button class="gu-x">${no}</button>`:''}</div></div>`;document.body.appendChild(d);
 const[a,b]=d.querySelectorAll('button');a.onclick=()=>{d.remove();fin(1)};if(b)b.onclick=()=>{d.remove();fin(0)}};
let guiando=false;setInterval(()=>{if(guiando||abriendo||!S.me||!S.me.shop||S.v!='home'||gf().tut||document.querySelector('.gu,.gfov,#tutbox,#waov,#premov'))return;guiando=true;
 habla('¡Nuevo apartado: grafitis! Te llevo a verlo.','Ir a Grafitis','Saltar tutorial',ir=>{save({...gf(),tut:1});if(!ir)return;go('grafitis');
  habla('Vota en ligas o duelos, quédate al menos 3 minutos en la votación y gana cofres, hasta 15 al día. Tienes 4 toques para subirlos de estrella. Junta las 150 latas y serás Maestro de los grafitis.','Entendido','',()=>{})})},1500);

const st=document.createElement('style');st.textContent=`#nav{display:flex!important}#nav button{flex:1;min-width:0}
.gfov{overflow:hidden;position:fixed;inset:0;z-index:9999;background:rgba(15,9,28,.96);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:20px}
.gfst{display:flex;gap:4px;font-size:38px;line-height:1}.gfst span{color:#453d5c}.gfst span.on{color:#ffd83d;text-shadow:0 0 12px #ffb300}
.gfesc{position:relative;width:min(86vw,320px);aspect-ratio:1/1;flex:none}
.gfbox{position:absolute;left:0;right:0;bottom:4%;z-index:1;transform-origin:50% 100%}.gfflo{animation:gfflota 2.4s ease-in-out infinite}
.gfray{position:absolute;inset:-35%;border-radius:50%;opacity:0;transition:opacity .4s;background:repeating-conic-gradient(var(--luz,#fff) 0 9deg,transparent 9deg 30deg);-webkit-mask:radial-gradient(circle,#000 15%,transparent 68%);mask:radial-gradient(circle,#000 15%,transparent 68%);animation:gfgira 16s linear infinite}
.gfsom{position:absolute;left:18%;right:18%;bottom:5%;height:8%;border-radius:50%;background:#0009;filter:blur(6px)}
.gfonda{position:absolute;inset:18%;border-radius:50%;border:6px solid var(--luz,#fff);opacity:0}
.gftp{transform-box:fill-box;transform-origin:50% 100%}.gfin{opacity:0}.abierto .gfin{opacity:1}
.gfsale{position:absolute;left:50%;top:6%;width:52%;z-index:2;filter:drop-shadow(0 0 18px var(--luz,#fff))}
.gfnom{position:relative;z-index:3;font-size:24px;min-height:62px}.gfsale svg{-webkit-mask:radial-gradient(closest-side,#000 82%,transparent);mask:radial-gradient(closest-side,#000 82%,transparent)}.gfn2{color:#fff;font-size:30px}
.gfpr{width:190px}.gfq{display:flex;gap:10px}.gfq span{width:34px;height:34px;border-radius:50%;border:2px solid #6b5f8c;font-weight:900;display:flex;align-items:center;justify-content:center}.gfq .si{background:#ffc42e;border-color:#ffc42e;color:#6b3a05}.gfq .no{background:#2a2142;color:#8d83a8}
#gfchip{position:fixed;left:50%;transform:translateX(-50%);z-index:8000;box-shadow:0 4px 14px #0008;pointer-events:none;white-space:nowrap;padding:6px 14px;border-radius:20px;background:#1d172eee;color:#fff;font-size:13px;font-weight:700;border:1px solid #6b5f8c}#gfchip.listo{background:#ffc42e;color:#3a2204;border-color:#ffc42e}
@keyframes gfflota{50%{transform:translateY(-8px)}}@keyframes gfgira{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.gfflo,.gfray{animation:none}}
.gf5{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;margin-top:8px}.gf5 button{display:flex;flex-direction:column;min-width:0;padding:2px;border:2px solid var(--c);border-radius:10px;background:#110d22;color:#fff;overflow:hidden}.gf5 b{font-size:9px}.gf5 small{font-size:8px;opacity:.7}.gfg{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.gfg>div{border:2px solid;border-radius:14px;padding:6px;text-align:center;background:#1d172e;color:#fff;display:flex;flex-direction:column}.gfg small{font-size:10px}
.gfch{display:flex;gap:6px;margin:8px 0}.gfch select{flex:1;min-width:0}.gfch button{flex:1;border-radius:20px;border:0;padding:8px 2px;background:#2a2142;color:#fff}.gfch .on{background:#ec4899}`;document.head.appendChild(st);
try{R()}catch(e){}
})();
