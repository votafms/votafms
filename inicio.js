/* ===== Inicio (Ligas) ordenado. En PC: ligas a la izquierda y tu panel a la derecha. ===== */
(function(){
window.inMs=()=>{S.inMs=!S.inMs;R()};
const v=VIEW.home;VIEW.home=function(){const h=v.apply(this,arguments);if(!S.me)return h;
 const t=document.createElement('template');t.innerHTML=h;
 const kids=[];[...t.content.children].forEach(k=>k.classList.contains('hm-top')?kids.push(...k.children):kids.push(k));
 const top=[],main=[],side=[],p={};
 for(let i=0;i<kids.length;i++){const k=kids[i],c=k.classList,tx=k.textContent.trim();
  if(c.contains('hero'))p.hero=k;else if(c.contains('stkc'))p.racha=k;else if(c.contains('pfbox'))p.pase=k;else if(c.contains('bzbox'))p.baul=k;
  else if(c.contains('shs'))p.tienda=k;else if(/^\S{0,3}\s*Misiones diarias/.test(tx))p.ms=k;
  else if(c.contains('sec')&&/progreso/i.test(tx))i++; /* el progreso ya sale en cada liga */
  else if(c.contains('sec')&&/Accesos|Clanes/.test(tx))side.push(k);
  else if(c.contains('hm-acts')||c.contains('libre')||c.contains('clcard'))side.push(k);
  else main.push(k)}
 /* primero la próxima jornada y después las ligas */
 main.sort((a,b)=>b.classList.contains('cdw')-a.classList.contains('cdw'));
 const tile=(el,n,sub,go,ic)=>el?`<button class="in-t" onclick="${go}"><i>${el.querySelector&&el.querySelector('svg')?el.querySelector('svg').outerHTML:ic}</i><b>${n}</b><small>${sub}</small></button>`:'';
 const num=(el,re)=>((el&&el.textContent.match(re))||[])[1]||'';
 const cobra=p.ms&&p.ms.querySelector('[onclick^="msClaim"],[onclick^="lgClaim"]');
 const tiles=`<div class="in-tiles">${tile(p.pase,'Pase',num(p.pase,/Nivel\s*(\d+\/\d+)/),"go('pase')",'🎁')}${tile(p.baul,'Baúl',num(p.baul,/(\d+)\s*objeto/),"go('baul')",'🧰')}${p.ms?`<button class="in-t${S.inMs?' on':''}" onclick="inMs()"><i>🎯</i><b>Misiones</b><small>${cobra?'¡Cobrar!':num(p.ms,/(\d\/3)/)}</small></button>`:''}${tile(p.tienda||{},'Tienda','',"go('tienda')",'🛍️')}</div>`;
 const html=a=>a.filter(Boolean).map(x=>x.outerHTML).join('');
 return `<div class="in-g"><div class="in-top">${html([p.hero,p.racha])}${tiles}${S.inMs?html([p.ms]):''}</div><div class="in-main">${html(main)}</div><div class="in-side">${html(side)}</div></div>`};
const s=document.createElement('style');s.textContent=`
.in-g{grid-column:1/-1;display:flex;flex-direction:column;gap:18px}.in-top,.in-main,.in-side{display:flex;flex-direction:column;gap:12px;min-width:0}.in-g .in-top>*{margin:0}
.in-tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(68px,1fr));gap:8px}
.in-t{display:flex;flex-direction:column;align-items:center;gap:2px;min-width:0;padding:10px 4px;border:1px solid var(--bd);border-radius:16px;background:var(--bg2);color:inherit}.in-t.on{border-color:#fde047}
.in-t i{display:grid;place-items:center;width:44px;height:40px;font-style:normal;font-size:28px}.in-t i svg{width:44px!important;height:40px!important}.in-t b{font-size:12.5px}.in-t small{font-size:11px;opacity:.75;min-height:14px}
@media(min-width:900px){.in-g{display:grid;grid-template-columns:minmax(0,1.9fr) minmax(290px,1fr);grid-template-areas:'main top' 'main side';grid-template-rows:auto 1fr;gap:16px 24px;align-items:start}.in-top{grid-area:top}.in-main{grid-area:main}.in-side{grid-area:side}}`;
document.head.appendChild(s);
})();
/* ===== Celular compacto y tarjeta de batallas que va pasando ===== */
(function(){
const pend=()=>{const n=new Date(),hoy=n.toLocaleDateString('sv');return CAL.filter(e=>e.k==='next'&&(!e.dt||e.dt>=hoy)).sort((a,b)=>(a.dt||'9999').localeCompare(b.dt||'9999'))
 .flatMap(e=>(e.b||[]).map(b=>({e,b:batOf(e,b)}))).filter(x=>x.b.a&&x.b.b)};
let i=0;
function pinta(el){const l=pend();if(!l.length)return;const {e,b}=l[i%l.length];
 const d=e.dt?Math.round((new Date(e.dt+'T12:00:00')-new Date().setHours(12,0,0,0))/864e5):null,f=e.dt?mesCorto(e.dt):null;
 el.setAttribute('onclick',`openLg('${e.i}')`);
 el.innerHTML=`<span class="nxf-t"><span>${esc(e.n)}</span><span>${d==null?'':d===0?'Hoy':d===1?'Mañana':'Faltan '+d+' días'}</span></span><b>${esc(b.a)} vs ${esc(b.b)}</b><span class="nxf-t"><span>${f?f.d+' '+f.m+' · ':''}${esc(e.s||e.d||'')}</span><i>Ver jornada</i></span>`}
setInterval(()=>{const el=document.querySelector('.in-main .nxf');if(!el||document.hidden)return;i++;pinta(el)},4000);
const v=VIEW.home;VIEW.home=function(){const h=v.apply(this,arguments);if(!S.me)return h;
 try{const t=document.createElement('template');t.innerHTML=h;const r=t.content,main=r.querySelector('.in-main'),side=r.querySelector('.in-side'),g=r.querySelector('.in-g');if(!g)return h;
  r.querySelectorAll('.in-main .lt2').forEach(b=>{const m=/openLg\('([^']+)'\)/.exec(b.getAttribute('onclick')||''),l=m&&L.find(x=>x.i===m[1]);if(!l)return;const p=lgProg(l),s=document.createElement('small');s.className='in-pc';s.textContent=p.tot?Math.round(p.done*100/p.tot)+'%':'\u00a0';b.appendChild(s)});
  main.querySelectorAll('.nxl').forEach(x=>{const a=x.previousElementSibling;if(a&&a.classList.contains('sec'))a.remove();x.remove()});
  const card=main.querySelector('.nxf'),mas=[...main.querySelectorAll('.sec')].find(x=>/Más batallas/.test(x.textContent));
  if(card){pinta(card);if(mas)mas.after(card)}else if(mas)mas.remove();
  const libres=side.querySelectorAll('.libre'),sec=[...side.querySelectorAll('.sec')].find(x=>/Accesos/.test(x.textContent));
  if(sec&&libres.length){const a=document.createElement('div');a.className='in-acc';libres.forEach(x=>a.appendChild(x));sec.after(a);side.querySelectorAll('.hm-acts').forEach(x=>x.remove())}
  const nuevo=main.querySelector('[onclick^="guiaAbrir"]');if(nuevo){nuevo.classList.add('in-new');g.appendChild(nuevo)}
  return t.innerHTML}catch(e){console.error('inicio',e);return h}};
const s=document.createElement('style');s.textContent=`
.in-acc{display:grid;grid-template-columns:1fr 1fr;gap:8px}html .in-acc>.libre.libre{margin:0;min-width:0}.in-g .in-new{order:4}
@media(max-width:899px){
html .in-g{gap:12px}html .in-g .in-top,html .in-g .in-main,html .in-g .in-side{gap:9px}
.in-g .in-top{order:1}.in-g .in-side{order:2}.in-g .in-main{order:3}
html .in-g .sec{margin:8px 2px 2px}
html .in-g .hero.hero{padding:12px 14px;margin:0;min-height:0}html .in-g .hero h1{font-size:30px;margin:4px 0}html .in-g .hero p{margin:0;font-size:13px}html .in-g .hm-st{margin-top:6px}
html .in-g .in-top .stkc{padding-top:8px;padding-bottom:8px;min-height:0}
html .in-g .in-t{padding:6px 2px}
html .in-g .in-acc{grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
html .in-g .in-acc>.libre.libre{padding:16px 4px 8px!important;text-align:center}
html .in-acc .row{flex-direction:column;gap:4px}html .in-acc .row>svg,html .in-acc .mu{display:none}
html .in-acc .lbi{width:38px;height:38px;font-size:20px}html .in-acc b{font-size:11.5px!important;line-height:1.2;display:block}
html .in-g .clcard{padding-top:8px;padding-bottom:8px;margin:0}
html .in-g .cdw{padding:10px 14px;margin:0}html .in-g .cdn{font-size:24px;margin:4px 0 2px}
html .in-main .lgrid2{grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
html .in-main .lgrid2>.lt2.lt2.lt2{grid-column:auto;min-width:0;min-height:0!important;padding:16px 2px 7px!important;align-items:center;text-align:center;gap:3px;transform:none!important;animation:none!important}
html .in-main .lgrid2 .lt2 .lt2-h{justify-content:center;margin:0}
html .in-main .lgrid2 .lt2 b{font-size:11px!important;letter-spacing:0;max-width:100%;overflow-wrap:anywhere}html .in-main .lgrid2 .lt2 .in-pc{font-size:11px}
}`;
document.head.appendChild(s);
})();
