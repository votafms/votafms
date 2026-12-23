/* ===== Cabezones: un muñeco por MC, con la foto de su carta ===== */
(function(){
let CFG={},loaded=false,q='',filtro='all',votesBusy=false,adm={k:'',z:1.7,x:50,y:22},admMsg='';
const key=n=>String(n||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9ñ]/g,'');
/* Todas las cartas (fijas y del panel) agrupadas por MC; manda la más reciente */
function lista(){const m=new Map();ALB.forEach(c=>{if(!c||!c.img)return;const k=key(c.n),o=m.get(k);if(!o||String(c.y)>String(o.y))m.set(k,c)});
 return [...m].map(([k,c])=>({k,n:c.n,lg:c.lg,img:c.img})).sort((a,b)=>a.n.localeCompare(b.n,'es'))}
/* MCs de tus votos (en parejas cuenta cada uno) */
function votados(){const s=new Set();(S.myVotes||[]).forEach(v=>[v.a,v.b].forEach(n=>{if(!n)return;s.add(key(n));String(n).split(/\s*(?:\/|&|\+|,)\s*/).forEach(p=>s.add(key(p)))}));return s}
function cargar(){
 if(!loaded&&window.FB&&FB.db){loaded=true;FB.fm.getDoc(FB.fm.doc(FB.db,'config','cabezones')).then(d=>{CFG=(d.exists()&&d.data().m)||{};if(S.v==='cabezones')R()}).catch(()=>{loaded=false})}
 if(S.me&&!S.myVotes&&!votesBusy){votesBusy=true;cleanMine().then(v=>{S.myVotes=v;votesBusy=false;if(S.v==='cabezones'){R();aviso()}}).catch(()=>{votesBusy=false})}
 else if(S.me&&S.myVotes)setTimeout(aviso,0)}
/* Un solo aviso con los que ya tienes */
function aviso(){try{const k='cbz_visto_'+S.me.uid;if(localStorage.getItem(k))return;const v=votados(),n=lista().filter(c=>v.has(c.k)).length;if(!n)return;localStorage.setItem(k,'1');
 const el=document.createElement('div');el.className='cbz-ov';el.innerHTML=`<div class="cbz-msg"><b>🎉 ¡Tienes ${n} cabezón${n===1?'':'es'}!</b><p>Se desbloquearon con las batallas que ya votaste.</p><button class="btn">Ver mi colección</button></div>`;el.onclick=()=>el.remove();document.body.appendChild(el)}catch(e){}}
function muneco(c,on,i,f){const l=L.find(x=>x.i===c.lg)||{c:'#e53935',c2:'#b71c1c'},p=f||CFG[c.k]||{z:1.7,x:50,y:22};
 return `<div class="cbz${on?'':' off'}" style="--c1:${l.c};--c2:${l.c2};--d:${-(i%9)*.31}s"><div class="cbz-fig">
 <div class="cbz-head"><i style="background-image:url('${c.img}');transform-origin:${+p.x}% ${+p.y}%;transform:scale(${+p.z});background-position:${+p.x}% ${+p.y}%"></i>${on?'':'<span>?</span>'}</div>
 <div class="cbz-body"><em></em><em></em></div><div class="cbz-legs"></div></div><div class="cbz-base"><b>${esc(c.n)}</b></div></div>`}
function grid(){const v=votados(),k=key(q);const l=lista().filter(c=>(!k||c.k.includes(k))&&(filtro==='all'||(filtro==='si')===v.has(c.k)));
 return l.map((c,i)=>muneco(c,v.has(c.k),i)).join('')||'<p class="mu">No hay cabezones con ese filtro.</p>'}
function cabezonesV(){
 if(!S.me)return `<div class="hero"><span class="kicker">Cabezones</span><h1>Tu vitrina de MCs</h1><p>Crea una cuenta y vota batallas para coleccionarlos.</p></div>`;
 cargar();const all=lista(),v=votados(),n=all.filter(c=>v.has(c.k)).length,pc=all.length?Math.round(n*100/all.length):0;
 const chip=(k,t)=>`<button class="${filtro===k?'on':''}" onclick="cbzF('${k}')">${t}</button>`;
 return `<div class="cbz-hero"><h1>CABEZONES</h1><p>Vota una batalla de un MC y es tuyo.</p><b>${n}<small>/${all.length}</small></b><div class="cbz-bar"><i style="width:${pc}%"></i></div></div>
 <div class="alch">${chip('all','Todos')}${chip('si','Los míos')}${chip('no','Me faltan')}</div>
 <input class="alq" placeholder="Buscar MC…" value="${esc(q)}" oninput="cbzQ(this.value)">
 <div class="cbz-grid" id="cbzgrid">${S.myVotes?grid():'<p class="mu">Cargando tus votos…</p>'}</div>`}
window.cbzF=k=>{filtro=k;R()};
window.cbzQ=t=>{q=t;const g=document.getElementById('cbzgrid');if(g)g.innerHTML=grid()};
/* ---- Panel: ajustar el encuadre ---- */
function prev(){const c=lista().find(x=>x.k===adm.k);return c?`<div style="max-width:170px;margin:10px auto">${muneco(c,true,0,adm)}</div>`:''}
function panel(){cargar();const l=lista(),r=(k,t,a,b,s)=>`<label class="mu" style="display:block">${t}<input type="range" style="width:100%" min="${a}" max="${b}" step="${s}" value="${adm[k]}" oninput="cbzA('${k}',this.value)"></label>`;
 return `<div class="card" style="margin-bottom:12px"><h3>🗿 Cabezones: encuadre</h3><select class="alq" onchange="cbzSel(this.value)"><option value="">Elige un MC…</option>${l.map(c=>`<option value="${c.k}"${c.k===adm.k?' selected':''}>${esc(c.n)}</option>`).join('')}</select>
 <div id="cbzprev">${prev()}</div>${adm.k?r('z','Zoom',1,4,.05)+r('x','Izquierda / derecha',0,100,1)+r('y','Arriba / abajo',0,100,1)+'<button class="btn" onclick="cbzSave()">Guardar encuadre</button>':''}<p class="mu">${admMsg}</p></div>`}
window.cbzSel=k=>{adm={k,z:1.7,x:50,y:22,...CFG[k]};adm.k=k;admMsg='';R()};
window.cbzA=(k,v)=>{adm[k]=+v;document.getElementById('cbzprev').innerHTML=prev()};
window.cbzSave=async()=>{const p={z:adm.z,x:adm.x,y:adm.y};try{await FB.fm.setDoc(FB.fm.doc(FB.db,'config','cabezones'),{m:{[adm.k]:p}},{merge:true});CFG[adm.k]=p;admMsg='✅ Guardado'}catch(e){admMsg='❌ No se pudo guardar: revisa las reglas de Firestore (config/cabezones)'}R()};
if(typeof cartasAdminV==='function'){const a=cartasAdminV;cartasAdminV=function(){return panel()+a()}}
/* ---- Apartado y botón junto al Álbum ---- */
VIEW.cabezones=cabezonesV;
const _n=navH;navH=function(){const h=_n(),b=`<button class="${S.v==='cabezones'?'on':''}" onclick="go('cabezones')" aria-label="Cabezones"><span class="ni"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="9" r="7"/><path d="M9 22v-4a3 3 0 0 1 6 0v4M9.5 8h.01M14.5 8h.01M9.5 11.5q2.500 2 5 0"/></svg></span><span>Cabezones</span></button>`;
 const i=h.indexOf('aria-label="Álbum"'),j=i<0?-1:h.indexOf('</button>',i);return j<0?h+b:h.slice(0,j+9)+b+h.slice(j+9)};
const st=document.createElement('style');st.textContent=`
.cbz-hero{text-align:center;padding:18px 14px;border-radius:22px;margin-bottom:12px;color:#fff;background:radial-gradient(circle at 50% 0,#7c3aed,#1e1036 65%,#0b0714);box-shadow:0 0 30px rgba(124,58,237,.45)}
.cbz-hero h1{margin:0;font:900 34px/1 Impact,sans-serif;letter-spacing:.08em;color:#fde047;text-shadow:0 3px 0 #92400e,0 0 22px #f59e0b}.cbz-hero p{margin:6px 0;opacity:.85}.cbz-hero b{font-size:30px}.cbz-hero small{font-size:15px;opacity:.7}
.cbz-bar{height:10px;border-radius:9px;background:#0007;overflow:hidden;margin-top:6px}.cbz-bar i{display:block;height:100%;background:linear-gradient(90deg,#f59e0b,#fde047,#f472b6)}
.cbz-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:12px;margin-top:12px}
.cbz{position:relative;text-align:center;padding:10px 4px 6px;border-radius:18px;overflow:hidden;background:radial-gradient(ellipse at 50% -10%,#fff5,transparent 55%),linear-gradient(170deg,var(--c1),#0c0a14 60%,var(--c2));border:1px solid #fff3;content-visibility:auto;contain-intrinsic-size:170px;min-width:0}
.cbz-fig{animation:cbzb 2.4s ease-in-out var(--d) infinite;transform-origin:50% 100%}
@keyframes cbzb{25%{transform:rotate(-3deg)}75%{transform:rotate(3deg)}50%{transform:translateY(-4px)}}
.cbz-head{position:relative;z-index:2;width:86%;max-width:120px;aspect-ratio:1;margin:auto;border-radius:48% 48% 44% 44%;overflow:hidden;border:3px solid #fff;box-shadow:0 6px 14px #000a,0 0 16px var(--c1)}
.cbz-head i{position:absolute;inset:0;background-size:cover}.cbz-head span{position:absolute;inset:0;display:grid;place-items:center;font:900 40px Impact,sans-serif;color:#fff}
.cbz-body{position:relative;width:38%;height:34px;margin:-5px auto 0;border-radius:14px 14px 6px 6px;background:linear-gradient(180deg,var(--c1),#15121f);border:2px solid #0008}
.cbz-body:after{content:'';position:absolute;left:32%;right:32%;top:3px;height:13px;border:2px solid #fbbf24;border-top:0;border-radius:0 0 20px 20px}
.cbz-body em{position:absolute;top:6px;width:9px;height:27px;border-radius:8px;background:var(--c2)}.cbz-body em:first-child{left:-10px;transform:rotate(12deg)}.cbz-body em:last-child{right:-10px;transform:rotate(-12deg)}
.cbz-legs{width:30%;height:17px;margin:auto;background:linear-gradient(90deg,#16131f 42%,transparent 42% 58%,#16131f 58%);border-bottom:5px solid #fff;border-radius:0 0 6px 6px}
.cbz-base{margin-top:6px;padding:5px 3px;border-radius:9px;background:linear-gradient(180deg,#fde68a,#b45309);color:#1c1003;font-size:11px;text-transform:uppercase;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.cbz-base b{font-weight:900}
.cbz.off .cbz-head i{filter:brightness(0)}.cbz.off .cbz-fig{animation:none;filter:brightness(.45) grayscale(1)}.cbz.off .cbz-base{background:#333;color:#aaa}
.cbz-ov{position:fixed;inset:0;z-index:250;background:#000c;display:grid;place-items:center;padding:24px}.cbz-msg{text-align:center;color:#fff;padding:26px;border-radius:22px;background:linear-gradient(160deg,#7c3aed,#1e1036);font-size:18px}`;
document.head.appendChild(st);
})();
