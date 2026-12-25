/* Orden de Tienda, Comunidad y Logros. Se carga al final; para deshacerlo, quita su <script> en index.html. */
(function(){
const css=document.createElement('style');css.textContent=`
.od-t{margin:18px 2px 10px;font-size:17px;font-weight:900}
.od-car{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none}
.od-car>.suitb{flex:0 0 86%;margin:0;scroll-snap-align:start}
.od-car>.suitb:only-child{flex-basis:100%}
.od-g{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-bottom:14px}
.od-c{display:flex;flex-direction:column;align-items:flex-start;gap:3px;padding:14px;border-radius:18px;border:1px solid var(--bd);background:var(--bg2);color:inherit;text-align:left}
.od-c i{font-style:normal;font-size:28px}.od-c b{font-size:14.5px}.od-c small{opacity:.7}
.od-chips{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 14px}
.od-chips button{padding:9px 13px;border-radius:99px;border:1px solid var(--bd);background:var(--bg2);color:inherit;font-weight:800}
.od-chips button.on{background:#F59E0B;border-color:#F59E0B;color:#1F1300}
.axs .axsh[role=button]{cursor:pointer;padding:12px 4px;margin:0}
.axs .axsh[role=button] em:after{content:' ▾'}
.axs.od-x .axsh em:after{content:' ▴'}
.axs:not(.od-x)>.axg{display:none}
.axs:not(.od-x){margin-top:6px}
@media (min-width:760px){
.od-car{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));overflow:visible}
.od-g{grid-template-columns:repeat(3,minmax(0,1fr))}}`;
document.head.appendChild(css);

const edit=(html,fn)=>{try{const t=document.createElement('template');t.innerHTML=html;fn(t.content);return t.innerHTML}catch(e){console.error('orden',e);return html}};
const $=(r,s)=>[...r.querySelectorAll(s)];
const mk=(tag,cls,html)=>{const e=document.createElement(tag);e.className=cls;e.innerHTML=html||'';return e};

/* Tienda: portada por categorías y limitados en un carrusel */
window.odShop=k=>{S.shopTab=k;R();window.scrollTo(0,0)};
const tienda=VIEW.tienda;
VIEW.tienda=function(){const h=tienda.apply(this,arguments);if(!S.me)return h;
 return edit(h,r=>{const tabs=r.querySelector('.shtabs');if(!tabs)return;
  /* lo comprado vive en el baúl (boosts y escudos se pueden recomprar) */
  const mine=id=>{const it=SHOP.filter(x=>x.id===id)[0];return !!it&&it.k!=='boost'&&shopOwns(id)};
  $(r,'.shi.own').forEach(x=>{if(!x.classList.contains('wide'))x.remove()});
  $(r,'.suitb').forEach(x=>{const m=/shopOpen\('([^']+)'\)/.exec(x.getAttribute('onclick')||'');if(m&&mine(m[1]))x.remove()});
  if((S.shopTab||'all')!=='all'){
   $(r,'.shhd').forEach(hd=>{const list=hd.nextElementSibling;if(S.shopTab!=='boost'){const e=hd.querySelector('em');if(e)e.remove()}
    if(list&&list.classList.contains('shg')&&!list.children.length){const m=mk('button','od-c','<b>Ya tienes todo lo de aquí</b><small>Toca para ir a tu baúl</small>');m.setAttribute('onclick',"go('baul')");list.replaceWith(m)}});
  const b=mk('button','back','‹ Todas las categorías');b.setAttribute('onclick',"odShop('all')");tabs.before(b);return}
  const ban=$(r,'.suitb');
  if(ban.length){const car=mk('div','od-car');car.setAttribute('onscroll','S._odx=this.scrollLeft');ban.forEach(x=>car.appendChild(x));
   tabs.before(mk('div','od-t','Por tiempo limitado'),car);
   setTimeout(()=>{const c=document.querySelector('.od-car');if(c)c.scrollLeft=S._odx||0})}
  const g=mk('div','od-g');
  $(r,'.shhd').forEach(hd=>{const name=hd.querySelector('b').textContent,k=SHOP_ORD.find(x=>SHOP_NM[x]===name);if(!k)return;
   const list=hd.nextElementSibling,grid=list&&list.classList.contains('shg')?list:null;
   if(!grid||grid.children.length){const sp=name.indexOf(' '),c=mk('button','od-c',`<i>${name.slice(0,sp)}</i><b>${esc(name.slice(sp+1))}</b>`);
    c.setAttribute('onclick',`odShop('${k}')`);g.appendChild(c)}
   if(grid)grid.remove();hd.remove()});
  if(g.children.length){tabs.before(mk('div','od-t','Categorías'),g);tabs.remove()}})};

/* Comunidad: una sola liga a la vez */
window.odLg=i=>{S.odLg=i;R()};
const comu=VIEW.comunidad;
VIEW.comunidad=function(){return edit(comu.apply(this,arguments),r=>{const l=$(r,'.clg');if(l.length<2)return;
 const sel=Math.min(S.odLg||0,l.length-1),chips=mk('div','od-chips');
 l.forEach((x,i)=>{const b=mk('button',i===sel?'on':'',esc(x.querySelector('.clh b').textContent.replace('FMS ','')));b.setAttribute('onclick',`odLg(${i})`);b.setAttribute('aria-pressed',i===sel);chips.appendChild(b)});
 l[0].before(chips);l.forEach((x,i)=>{if(i!==sel)x.remove()})})};

/* Logros: categorías que se abren y cierran (sin redibujar, para no perder la posición) */
window.odAx=el=>{const s=el.parentNode,o=s.classList.toggle('od-x');(S.odAx=S.odAx||{})[el.firstElementChild.textContent]=o;el.setAttribute('aria-expanded',o)};
const logros=achSheet;
achSheet=function(){return edit(logros.apply(this,arguments),r=>$(r,'.axs').forEach(s=>{if(!s.querySelector('.axg'))return;
 const h=s.querySelector('.axsh'),o=!!(S.odAx||{})[h.firstElementChild.textContent];
 h.setAttribute('role','button');h.setAttribute('tabindex','0');h.setAttribute('aria-expanded',o);
 h.setAttribute('onclick','odAx(this)');h.setAttribute('onkeydown',"if(event.key==='Enter')odAx(this)");if(o)s.classList.add('od-x')}))};
if(S.v==='tienda'||S.v==='comunidad')R();
})();
