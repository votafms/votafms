/* VotaFMS: pantalla Ligas compacta. Solo recoloca lo que ya existe, así los botones y animaciones siguen igual. */
(()=>{
const css=`
#lgx,#lgx .lcol,#lgx .lsec{display:flex;flex-direction:column;gap:10px;min-width:0}
#lgx .lcol{display:contents}
#lgx .l-top{order:1}#lgx .l-four{order:2}#lgx .l-next{order:3}#lgx .l-lig{order:4}#lgx .l-acts{order:5}#lgx .l-clan{order:6}#lgx .l-rest{order:7}
#lgx .sec{margin:6px 0 0}#lgx .cgrp:not(.cl){display:block}
#lgx .hm-top{display:grid;grid-template-columns:minmax(0,1fr);gap:8px}
#lgx .hm-top>.hero{margin:0;padding:14px 16px;min-height:0}
#lgx .hero .kicker,#lgx .hero>p{display:none}
#lgx .hero h1{font-size:30px;margin:0 76px 6px 0}
#lgx .hm-top>.stkc{margin:0;padding-top:6px;padding-bottom:6px;min-height:0}
#lgx .lg4{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
#lgx .lg4>button{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:2px;width:100%;min-width:0;height:88px;min-height:0;margin:0;padding:6px 2px;border-radius:18px}
#lgx .lg4>button>:not(svg):not(.lgl):not(i){display:none!important}
#lgx .lg4>button>svg{width:52px;height:46px;flex:none;margin:0}
#lgx .lgl{font-size:12px;font-weight:800;line-height:1.15;text-align:center;position:relative;z-index:1}
#lgx .lgl small{display:block;font-size:10.5px;opacity:.85}
#lgx .lgm{border:1px solid rgba(var(--acr),.5);background:#12291f;color:#fff;cursor:pointer}
#lgx .lgm i{font-size:32px;font-style:normal;line-height:46px}
#lgx .l-four .msbox{margin:0}#lgx .l-four:not(.open) .msbox{display:none}
#lgx .lcar{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;align-items:stretch}
#lgx .lcar>*{flex:0 0 88%;margin:0;scroll-snap-align:start}
#lgx .lcar>:only-child{flex-basis:100%}
#lgx .lgrid{grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
#lgx .lgrid .lt2{grid-column:auto;padding:8px 2px;min-height:0;border-radius:16px;align-items:center;text-align:center}
#lgx .lgrid .lt2-h{display:flex;justify-content:center;align-items:center;width:54px;height:54px;margin:0 auto 4px;border-radius:50%;padding:0;position:relative}
#lgx .lgrid .lt2-h[data-p]::before{content:"";position:absolute;inset:0;border-radius:50%;background:conic-gradient(#fff calc(var(--p)*1%),#0006 0);-webkit-mask:radial-gradient(closest-side,transparent 84%,#000 86%);mask:radial-gradient(closest-side,transparent 84%,#000 86%)}
#lgx .lgrid .lt2 b{font-size:11.5px;line-height:1.15;overflow-wrap:anywhere}
#lgx .lgrid .lt2 em{display:block;font-size:10px;font-style:normal;font-weight:800}
#lgx .hm-acts{gap:8px;margin:0}
#lgx .hm-acts .card.libre{min-height:0;padding:10px;margin:0}
#lgx .hm-acts .card.libre .row{flex-direction:row;align-items:center;gap:8px}
#lgx .hm-acts .card.libre .row>svg,#lgx .hm-acts .mu{display:none}
#lgx .hm-acts .lbi{width:36px;height:36px;border-radius:12px;font-size:18px;flex:none}
#lgx .hm-acts b{font-size:13px}
#lgx .lhint{text-align:center;font-size:12px;color:#ffd24a}
/* Más aire y arreglos */
#lgx,#lgx .lsec{gap:14px}
#lgx .sec{margin:14px 0 2px}
#lgx .lg4{gap:10px}
#lgx .lg4>button{height:96px}
#lgx .lg4>button>i{display:block}
#lgx .lcar{gap:24px}
#lgx .lcar>*{flex:0 0 100%!important;box-sizing:border-box;min-width:0}
#lgx .lcar>.nxr{display:grid!important;grid-template-columns:auto auto minmax(0,1fr) auto;align-items:center;align-content:center;gap:12px;padding:16px}
#lgx .lcar>.nxr .nxc{position:static;margin:0}
#lgx .lgrid{gap:14px 10px}
#lgx .lgrid .lt2{padding:22px 4px 12px!important;justify-content:flex-start;gap:6px}
#lgx .lgrid .lt2-h{width:100%;height:58px;margin:0;border-radius:0}
#lgx .lgrid .lt2-h::before{display:none}
#lgx .lgrid .lt2-h img{width:42px!important;height:48px!important;object-fit:contain}
#lgx .lgrid .lt2 b{color:#fff;text-shadow:0 1px 4px #000c}
#lgx .lgrid .lt2 em{color:#fff;text-shadow:0 1px 4px #000c}
@media(min-width:900px){
#lgx{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,1fr);gap:20px;align-items:start}
#lgx .lcol{display:flex}
#lgx .lgrid{grid-template-columns:repeat(6,minmax(0,1fr));gap:12px}
#lgx{column-gap:28px}
}`;
document.head.appendChild(Object.assign(document.createElement('style'),{id:'lgx-css',textContent:css}));
const el=c=>Object.assign(document.createElement('div'),{className:c});
let open=false;
function arrange(){
 const app=document.getElementById('app');
 if(!app||S.v!=='home'||app.querySelector(':scope>#lgx')||!app.querySelector('.hm-top'))return;
 const q=s=>app.querySelector(s), root=el(''), A=el('lcol'), B=el('lcol'); root.id='lgx';
 const box={};['next','lig','rest'].forEach(n=>A.appendChild(box[n]=el('lsec l-'+n)));
 ['top','four','acts','clan'].forEach(n=>B.appendChild(box[n]=el('lsec l-'+n)));
 root.append(A,B);
 const top=q('.hm-top'), pf=q('.pfbox'), bz=q('.bzbox'), ms=q('.msbox'), shop=q('.shs');
 const cds=[...app.querySelectorAll('.cdw')], jor=[...app.querySelectorAll('.nxr')], nxf=q('.nxf');
 const pct={};app.querySelectorAll('.rg').forEach(b=>pct[b.getAttribute('onclick')]=parseInt(b.textContent,10));
 box.top.appendChild(top);
 /* Pase, Baúl, Misiones y Tienda en una fila */
 const row=el('lg4');box.four.appendChild(row);
 const chip=(b,name,sub)=>{if(!b)return;let l=b.querySelector(':scope>.lgl');if(!l){l=document.createElement('span');l.className='lgl';b.appendChild(l)}l.innerHTML=name+(sub?'<small>'+sub+'</small>':'');row.appendChild(b)};
 const find=(b,re)=>b&&(b.textContent.match(re)||[])[0];
 chip(pf,'Pase',find(pf,/\d+\/\d+/));
 chip(bz,'Baúl',find(bz,/\d+(?= objetos)/));
 if(ms){const m=document.createElement('button');m.className='lgm';m.innerHTML='<i>🎯</i>';m.setAttribute('aria-expanded',open);
  m.onclick=()=>{open=box.four.classList.toggle('open');m.setAttribute('aria-expanded',open)};
  chip(m,'Misiones',find(ms,/\d\/3/));box.four.appendChild(ms);box.four.classList.toggle('open',open)}
 chip(shop,'Tienda');
 /* Todas las jornadas en un solo carrusel */
 const car=el('lcar');car.append(...cds,...jor);if(car.children.length)box.next.appendChild(car);
 if(car.children.length>1)box.next.appendChild(Object.assign(el('lhint'),{textContent:'Desliza: '+car.children.length+' próximas jornadas'}));
 /* Secciones */
 app.querySelectorAll('.sec').forEach(h=>{
  const g=h.nextElementSibling&&!h.nextElementSibling.classList.contains('sec')?h.nextElementSibling:null, t=h.textContent.trim();
  if(/progreso|Próximas jornadas/i.test(t)){h.remove();if(g)g.remove();return}
  let to='rest';
  if(/^Ligas/i.test(t)){to='lig';if(g){g.classList.remove('cl');h.classList.remove('cl');
    const grid=g.classList.contains('lgrid2')?g:g.querySelector('.lgrid2');
    if(grid){grid.classList.add('lgrid');grid.querySelectorAll('.lt2').forEach(b=>{const p=pct[b.getAttribute('onclick')],logo=b.querySelector('.lt2-h');
      if(p!=null&&logo&&!b.querySelector('em')){logo.dataset.p=p;logo.style.setProperty('--p',p);b.appendChild(Object.assign(document.createElement('em'),{textContent:p+'%'}))}})}}}
  else if(/Accesos/i.test(t))to='acts';
  else if(/Clanes/i.test(t))to='clan';
  else if(!g||(!g.children.length&&g.classList.contains('cgrp'))){h.remove();if(g)g.remove();return}
  box[to].appendChild(h);if(g)box[to].appendChild(g)});
 /* Cualquier otra cosa se conserva al final */
 [...app.children].forEach(k=>{if(!/^(SCRIPT|STYLE)$/.test(k.tagName)&&!(k.classList.contains('cgrp')&&!k.children.length))box.rest.appendChild(k)});
 /* El próximo cruce va debajo de «Más batallas» */
 if(nxf){if(![...box.rest.querySelectorAll('.sec')].some(h=>/Más batallas/i.test(h.textContent))){const h=el('sec');h.innerHTML='<span>Más batallas</span>';box.rest.prepend(h)}
  [...box.rest.querySelectorAll('.sec')].find(h=>/Más batallas/i.test(h.textContent)).after(nxf)}
 app.appendChild(root);
}
/* La tarjeta de «Más batallas» va pasando por las batallas del calendario */
const CADA=4000;
let turno=0;
function cruces(){
 const hoy=new Date();hoy.setHours(0,0,0,0);
 const ev=CAL.filter(e=>e.k==='next').sort((a,b)=>(a.dt||'9999').localeCompare(b.dt||'9999'));
 const fut=ev.filter(e=>!e.dt||new Date(e.dt+'T12:00:00')>=hoy);
 return (fut.length?fut:ev).flatMap(e=>(e.b||[]).map(x=>{try{const b=batOf(e,x);return b.a&&b.b?{e,vs:b.a+' vs '+b.b}:null}catch(_){return null}}).filter(Boolean));
}
function pinta(anima){
 const c=document.querySelector('#lgx .nxf'), l=cruces();
 if(!c||!l.length)return;
 const {e,vs}=l[turno%l.length], f=e.dt?mesCorto(e.dt):null;
 const d=e.dt?Math.round((new Date(e.dt+'T12:00:00')-new Date().setHours(12,0,0,0))/864e5):-1;
 const t=c.querySelectorAll('.nxf-t');if(t.length<2)return;
 let b=c.querySelector(':scope>b');if(!b){b=document.createElement('b');t[1].before(b)}
 t[0].children[0].textContent=e.n;
 t[0].children[1].textContent=d<0?'':d===0?'Hoy':d===1?'Mañana':'Faltan '+d+' días';
 b.textContent=vs;
 t[1].children[0].textContent=(f?f.d+' '+f.m+' · ':'')+(e.s||e.d||'');
 c.setAttribute('onclick',"openLg('"+e.i+"')");
 if(anima&&b.animate&&!matchMedia('(prefers-reduced-motion:reduce)').matches)
  [t[0],b,t[1].children[0]].forEach(n=>n.animate([{opacity:0,transform:'translateX(18px)'},{opacity:1,transform:'none'}],{duration:350,easing:'ease-out'}));
}
setInterval(()=>{if(document.hidden||!document.querySelector('#lgx .nxf'))return;turno++;try{pinta(true)}catch(e){console.error('ligas.js',e)}},CADA);
const run=()=>{try{arrange();pinta(false)}catch(e){console.error('ligas.js',e)}};
const r0=R;R=function(){const r=r0.apply(this,arguments);run();return r};
new MutationObserver(run).observe(document.getElementById('app'),{childList:true});
run();
})();
