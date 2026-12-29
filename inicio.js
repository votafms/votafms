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
/* ===== Celular: el mismo orden y detalle que en PC ===== */
(function(){
const v=VIEW.home;VIEW.home=function(){const h=v.apply(this,arguments);if(!S.me)return h;
 try{const t=document.createElement('template');t.innerHTML=h;
  /* progreso debajo de cada liga */
  t.content.querySelectorAll('.in-main .lt2').forEach(b=>{const m=/openLg\('([^']+)'\)/.exec(b.getAttribute('onclick')||'');const l=m&&L.find(x=>x.i===m[1]);if(!l||b.querySelector('.in-pc'))return;
   const p=lgProg(l);const s=document.createElement('small');s.className='in-pc';s.textContent=p.tot?Math.round(p.done*100/p.tot)+'%':'\u00a0';b.appendChild(s)});
  return t.innerHTML}catch(e){console.error('inicio',e);return h}};
const s=document.createElement('style');s.textContent=`
@media(max-width:899px){
html .in-g{gap:26px}
html .in-g .in-main,html .in-g .in-side{gap:16px}
html .in-main .lgrid2{grid-template-columns:repeat(3,minmax(0,1fr));gap:14px 10px}
html .in-main .lgrid2>.lt2.lt2.lt2{grid-column:auto;min-width:0;min-height:0!important;padding:20px 4px 10px!important;align-items:center;text-align:center;gap:5px;transform:none!important;animation:none!important}
html .in-main .lgrid2 .lt2 .lt2-h{justify-content:center;margin:0}
html .in-main .lgrid2 .lt2 b{font-size:14px!important;letter-spacing:0;max-width:100%;overflow-wrap:anywhere}
html .in-main .lgrid2 .lt2 .in-pc{font-size:12px}
/* próximas jornadas: una fila limpia dentro de cada tarjeta */
html .in-main .nxl.hs{margin:0;padding:2px 2px 12px;gap:12px}
html .in-main .nxl.hs>.nxr.nxr{flex:0 0 100%;box-sizing:border-box;display:flex!important;flex-direction:row!important;align-items:center;gap:10px;padding:20px 12px 12px!important;min-width:0}
html .in-main .nxr>*{flex:0 0 auto;margin:0}
html .in-main .nxr>span[style]{flex:1 1 0!important;min-width:0;overflow-wrap:anywhere}
html .in-main .nxr .nxc{display:none}
}
@media(max-width:340px){html .in-main .lgrid2{grid-template-columns:repeat(2,minmax(0,1fr))}}`;
document.head.appendChild(s);
})();
