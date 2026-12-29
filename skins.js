/* ===== Vestidor de Cabezones: skins y cajas. Carga después de cabezones.js ===== */
(function(){
const K='stroke="#1c1411" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"';
const p=(d,f,extra='')=>`<path d="${d}" fill="${f}" ${K} ${extra}/>`,c=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${K}/>`,l=(d,col,w)=>`<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const torso=(f,d='')=>p('M78 160Q100 150 122 160L134 228H66Z',f)+d;
const SLOTS=[['traje','⭐ Icónico'],['pelo','✂️ Pelo'],['gorro','👑 Cabeza'],['cara','🕶️ Cara'],['cuello','⛓️ Cuello'],['ropa','👕 Ropa'],['espalda','🦸 Espalda'],['caja','📦 Caja']];
const I={
gorro:[['corona','Corona de Campeón',600,p('M52 46L46 4L76 26L100 0L124 26L154 4L148 46Z','#fbbf24')+c(100,32,6,'#ef4444')],
 ['gorra','Gorra Plana',200,p('M48 52C46 8 154 8 152 52Z','#dc2626')+p('M118 40H188Q190 56 168 56H120Z','#991b1b')],
 ['lana','Gorro de Lana',150,p('M46 58C40-4 160-4 154 58Z','#2563eb')+p('M44 44H156V62H44Z','#1d4ed8')+c(100,8,10,'#fff')],
 ['fiesta','Gorro de Fiesta',200,p('M70 42L100 0L130 42Z','#a855f7')+c(100,6,7,'#fde047')+l('M82 26L116 22M76 36L124 33','#fde047',4)],
 ['cascos','Cascos de Estudio',350,l('M42 92C30 0 170 0 158 92','#111827',12)+p('M30 74H52V118H30Z','#22d3ee')+p('M148 74H170V118H148Z','#22d3ee')]],
cara:[['oscuras','Gafas Oscuras',200,p('M54 80H96L92 104H60Z','#111827')+p('M104 80H146L140 104H108Z','#111827')+l('M96 86H104','#1c1411',5)],
 ['estrella','Gafas Estrella',350,[76,124].map(x=>p(`M${x} 72l6 13 14 2-10 10 3 14-13-7-13 7 3-14-10-10 14-2z`,'#f472b6','fill-opacity=".85"')).join('')],
 ['antifaz','Antifaz',250,`<path d="M48 82Q100 68 152 82Q150 112 122 106L100 96L78 106Q50 112 48 82ZM64 92a12 10 0 1 0 24 0a12 10 0 1 0-24 0M112 92a12 10 0 1 0 24 0a12 10 0 1 0-24 0" fill="#7c3aed" fill-rule="evenodd" ${K}/>`],
 ['payaso','Nariz de Payaso',100,c(100,110,12,'#ef4444')],
 ['pintura','Pintura de Guerra',150,l('M54 108L78 114M56 118L76 122M146 108L122 114M144 118L124 122','#ef4444',5)]],
cuello:[['cadena','Cadena de Oro',400,l('M76 160Q84 204 100 206Q116 204 124 160','#fbbf24',8)+c(100,212,11,'#fbbf24')],
 ['micro','Colgante Micro',300,l('M80 160L100 196L120 160','#cbd5e1',4)+c(100,200,9,'#94a3b8')+p('M95 208H105L102 228H98Z','#111827')],
 ['pajarita','Pajarita',100,p('M76 154L100 164L124 154V180L100 170L76 180Z','#ef4444')+c(100,167,6,'#991b1b')],
 ['bufanda','Bufanda',200,p('M70 152Q100 172 130 152L132 168Q100 190 68 168Z','#16a34a')+p('M110 172H128L132 214H114Z','#15803d')]],
ropa:[['dorada','Chaqueta Dorada',600,torso('#eab308',l('M100 160V228','#1c1411',4)+l('M80 176L92 222M120 176L108 222','#fef08a',5))],
 ['camiseta','Camiseta FMS',150,torso('#111827','<text x="100" y="204" font-size="22" font-weight="900" text-anchor="middle" fill="#fde047">FMS</text>')],
 ['chandal','Chándal Retro',250,torso('#2563eb',l('M80 164L72 226M120 164L128 226','#fff',7)+l('M100 160V228','#fff',3))],
 ['traje','Traje de Gala',400,torso('#1f2937',p('M86 156L100 196L114 156Z','#fff')+p('M96 166H104L108 196L100 206L92 196Z','#dc2626'))],
 ['basket','Camiseta de Básquet',250,torso('#dc2626','<text x="100" y="210" font-size="32" font-weight="900" text-anchor="middle" fill="#fff">10</text>')]],
espalda:[['capa','Capa Real',400,p('M72 160L24 264Q100 246 176 264L128 160Z','#b91c1c')],
 ['alas','Alas de Ángel',600,p('M76 170Q20 110 4 150Q26 156 14 176Q36 176 28 200Q56 196 46 220L80 204Z','#f8fafc')+p('M124 170Q180 110 196 150Q174 156 186 176Q164 176 172 200Q144 196 154 220L120 204Z','#f8fafc')],
 ['fuego','Aura de Fuego',500,p('M20 262Q4 200 36 170Q34 196 50 200Q36 140 70 120L130 120Q164 140 150 200Q166 196 164 170Q196 200 180 262Z','#f97316','opacity=".85"')]],
caja:[['clasica','Caja Clásica',150,['#dc2626','#7f1d1d']],['neon','Caja Neón',300,['#7c3aed','#22d3ee']],['oro','Caja de Oro',600,['#ca8a04','#fde047']],['hielo','Caja Hielo',300,['#0369a1','#bae6fd']]]};
const esc=s=>String(s).replace(/[&<>"']/g,x=>'&#'+x.charCodeAt(0)+';');
I.traje=Object.entries(window.TRAJES||{}).map(([k,t])=>['tr_'+k,t[0],2000,'']);
I.pelo=Object.entries(window.PELOS||{}).map(([h,v])=>['pelo'+h,v[0],v[2],'']);
const datos=()=>{const s=(S.me&&shopS().csk)||{};return{own:s.own||[],on:s.on||{}}};
const busca=(slot,id)=>(I[slot]||[]).find(x=>x[0]===id);
function caja(inner,[a,b],nombre){return `<rect x="4" y="2" width="192" height="284" rx="12" fill="${a}" fill-opacity=".25"/><g transform="translate(22 36) scale(.78)">${inner}</g><path d="M14 36H186V258H14Z" fill="#fff" fill-opacity=".07" stroke="${b}" stroke-width="4"/><path d="M24 46L60 46L24 130Z" fill="#fff" opacity=".18"/><rect x="4" y="2" width="192" height="34" rx="12" fill="${a}" stroke="${b}" stroke-width="3"/><rect x="4" y="258" width="192" height="28" rx="10" fill="${a}" stroke="${b}" stroke-width="3"/><text x="100" y="25" font-size="17" font-weight="900" text-anchor="middle" fill="#fff">VOTAFMS</text><text x="100" y="277" font-size="14" font-weight="900" text-anchor="middle" fill="#fff">${esc(String(nombre).toUpperCase())}</text>`}
/* viste el SVG de un cabezón; conCaja=false para las caras pequeñas */
window.skVestir=(k,svg,conCaja=true,prueba)=>{const on={...datos().on[k],...prueba};if(!Object.values(on).some(Boolean))return svg;
 const ropa=on.traje&&window.cbzTrajeSvg&&cbzTrajeSvg(k),h=on.pelo?+on.pelo.slice(4):window.cbzPeloBase?cbzPeloBase(k):0,
 aplasta=on.gorro&&on.gorro!=='cascos'&&[0,2,4,6,9,10,12,13,16,19].includes(h), /* bajo un gorro no asoman gorras ni peinados altos */
 nuevo=ropa||((on.pelo||aplasta)&&window.cbzSvg&&cbzSvg(k,{h:aplasta?1:h}));
 if(nuevo)svg=svg.slice(0,svg.indexOf('>')+1)+nuevo.slice(nuevo.indexOf('>')+1);
 const de=s=>{if(ropa&&s!=='caja')return '';const x=busca(s,on[s]);return x?x[3]:''};
 const ini=svg.indexOf('>')+1,fin=svg.lastIndexOf('</svg>');let in_=svg.slice(ini,fin);
 const corte=in_.indexOf('/>')+2;in_=in_.slice(0,corte)+de('espalda')+in_.slice(corte)+de('ropa')+de('cuello')+de('cara')+de('gorro');
 const x=conCaja&&busca('caja',on.caja);
 return svg.slice(0,ini)+(x?caja(in_,x[3],(window.skNombre&&skNombre(k))||k):in_)+'</svg>'};
let mc='',tab='gorro',ocupado=false;
window.skMC=k=>{mc=k;R()};window.skTab=t=>{tab=t;R()};
window.skUsar=async id=>{if(ocupado||!S.me)return;const d=datos(),it=busca(tab,id),tiene=d.own.includes(id);
 if(!tiene&&coinBal()<it[2])return achFail('Te faltan monedas: cuesta '+it[2]+'.');
 if(!tiene&&it[2]&&!confirm('¿Comprar «'+it[1]+'» por '+it[2]+' monedas?'))return;
 ocupado=true;try{const s=shopS(),mio={...d.on[mc]},puesto=mio[tab]===id;mio[tab]=puesto&&tiene?'':id;
  if(mio[tab]&&tab!=='caja')(tab==='traje'?['gorro','cara','cuello','ropa','espalda','pelo']:['traje']).forEach(x=>mio[x]='');
  await shopSave({...s,spent:(s.spent||0)+(tiene?0:it[2]),csk:{own:tiene?d.own:[...d.own,id],on:{...d.on,[mc]:mio}}},'No se pudo guardar la skin.')}
 finally{ocupado=false;R()}};
function vestidor(){if(!S.me)return '<div class="card">Entra en tu cuenta para vestir a tus cabezones.</div>';
 const mios=window.skMios?skMios():[];
 const volver='<button class="btn s" style="width:auto" onclick="go(\'cabezones\')">← Cabezones</button>';
 if(!mios.length)return volver+'<div class="card" style="margin-top:10px">Vota batallas para desbloquear tu primer cabezón.</div>';
 if(!mios.some(x=>x.k===mc))mc=mios[0].k;
 const d=datos(),on=d.on[mc]||{};
 return `${volver}<div class="vs-esc"><h2>VESTIDOR</h2><div class="vs-big">${skVestir(mc,skDibujo(mc))}</div><small><i class="coin"></i> ${coinBal()}</small></div>
 <div class="vs-fila">${mios.map(x=>`<button class="vs-mc${x.k===mc?' on':''}" onclick="skMC('${x.k}')">${skVestir(x.k,skCara(x.k),false)}<small>${esc(x.n)}</small></button>`).join('')}</div>
 <div class="vs-tabs">${SLOTS.map(([s,n])=>`<button class="vs-tab${s===tab?' on':''}" onclick="skTab('${s}')">${n}</button>`).join('')}</div>
 <div class="vs-grid${tab==='traje'?' tr':''}">${tab==='traje'&&!I.traje.some(x=>x[0]==='tr_'+mc)?'<p class="mu">Este MC aún no tiene traje icónico.</p>':''}${I[tab].filter(x=>tab==='traje'?x[0]==='tr_'+mc:tab!=='pelo'||PELOS[x[0].slice(4)][3].includes(cbzFem(mc)?'f':'m')).map(([id,n,precio])=>{const tiene=d.own.includes(id),puesto=on[tab]===id;return `<div class="vs-it${puesto?' on':''}"><div>${skVestir(mc,skDibujo(mc),true,{gorro:'',cara:'',cuello:'',ropa:'',espalda:'',caja:'',traje:'',pelo:'',[tab]:id})}</div><b>${n}</b><button class="btn" onclick="skUsar('${id}')">${puesto&&tiene?'✓ Quitar':tiene?'Poner':'<i class="coin"></i> '+precio}</button></div>`}).join('')}</div>`}
VIEW.vestidor=vestidor;
const v0=VIEW.cabezones;VIEW.cabezones=function(){const h=v0.apply(this,arguments);return S.me?`<button class="vs-entrar" onclick="go('vestidor')">👕 VESTIDOR · Skins y cajas</button>`+h:h};
const st=document.createElement('style');st.textContent=`
.vs-grid.tr{grid-template-columns:minmax(0,1fr)}.vs-grid.tr .vs-it svg{display:block;width:min(100%,250px);margin:auto}.vs-grid.tr b{font-size:16px}
.vs-entrar{width:100%;padding:16px;margin:0 0 14px;border:2px solid #fde047;border-radius:20px;background:linear-gradient(100deg,#7c3aed,#db2777,#f59e0b);color:#fff;font:900 17px system-ui;box-shadow:0 0 22px #db277788;cursor:pointer}
.vs-esc{text-align:center;color:#fff;margin:10px 0;padding:14px;border-radius:26px;background:radial-gradient(circle at 50% 30%,#a855f7,#1e1147 62%,#0b0720);box-shadow:inset 0 0 40px #0008}.vs-esc h2{margin:0;letter-spacing:4px;color:#fde047}.vs-big{width:min(250px,70%);margin:8px auto}
.vs-fila{display:flex;gap:8px;overflow-x:auto;padding:4px 0 10px}.vs-mc,.vs-tab{flex:none;border:2px solid var(--bd);border-radius:16px;background:var(--bg2);color:inherit;cursor:pointer}.vs-mc{width:76px;padding:4px}.vs-mc small{display:block;font-size:10px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.vs-tab{padding:9px 2px;font-weight:800;font-size:12px}.vs-mc.on,.vs-tab.on{border-color:#fde047;box-shadow:0 0 12px #fde04788}
.vs-tabs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin:0 0 10px}.vs-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.vs-it{display:flex;flex-direction:column;gap:6px;padding:6px;border-radius:14px;border:2px solid #6d28d9;background:#0f0a26;color:#fff;text-align:center}.vs-it.on{border-color:#fde047;box-shadow:0 0 16px #fde04777}.vs-it b{font-size:11px;line-height:1.2}.vs-it .btn{margin-top:auto;width:100%;padding:7px 2px;font-size:12px;white-space:nowrap}`;document.head.appendChild(st);
})();
