/* ===== Fundas de sobres. Carga después de extras.js =====
   Usa element.animate para que haya animación (suave) aunque estén desactivadas en Ajustes. */
(function(){
const rich=()=>!(window.VCFG&&window.VCFG.noAnim);
const RC={com:'#cbd5e1',rar:'#38bdf8',epi:'#c084fc',leg:'#fde047'};
const anim=(e,k,o)=>{try{return e.animate(k,o)}catch(x){}};
const vibra=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};
/* FMS Internacional, World Series y World Cup: funda y apertura propias */
const ESP={in:{e:'🌎',n:'INTERNACIONAL',p:['✦','✧'],col:'#facc15'},ws:{e:'★',n:'WORLD SERIES',p:['★','✶'],col:'#e9d5ff'},wc:{e:'🏆',n:'WORLD CUP',p:['▮','●'],col:'#fff'}};
const COF=['#facc15','#ef4444','#22c55e','#38bdf8','#fff'];
function particulas(el,k){const s=ESP[k],b=el.getBoundingClientRect(),x=b.left+b.width/2,y=b.top+b.height/2;
 for(let i=0;i<28;i++){const q=document.createElement('i'),a=i/28*Math.PI*2,d=70+(i%4)*40,dx=Math.cos(a)*d,dy=Math.sin(a)*d;q.className='fnd-p';q.textContent=s.p[i%2];q.style.cssText=`left:${x}px;top:${y}px;color:${k==='wc'?COF[i%5]:s.col}`;document.body.appendChild(q);
  const fin=k==='wc'?`translate(${dx}px,${dy+220}px) rotate(${i*70}deg)`:k==='ws'?`translate(${-dy*1.3}px,${dx*1.3}px) scale(1.8)`:`translate(${dx*1.4}px,${dy*1.4}px)`;
  anim(q,[{transform:'none',opacity:1},{transform:`translate(${dx}px,${dy-(k==='wc'?90:0)}px)`,opacity:1,offset:.5},{transform:fin,opacity:0}],{duration:1100,easing:'ease-out',fill:'forwards'});setTimeout(()=>q.remove(),1150)}}
function abreEsp(el,k,r){if(r){vibra([30,40,60]);particulas(el,k)}
 const m={in:[{transform:'none'},{transform:'scale(1.12)',offset:.4},{transform:'scaleX(0) scale(1.12)',opacity:0}],
  ws:[{transform:'none'},{transform:'rotateY(720deg) scale(1.15)',offset:.75},{transform:'rotateY(900deg) scale(0)',opacity:0}],
  wc:[{transform:'none'},{transform:'translateY(24px) scale(1.05,.9)',offset:.3},{transform:'translateY(-240px) scale(.8)',opacity:0}]},
  suave={in:'scaleX(.6)',ws:'rotate(12deg) scale(.85)',wc:'translateY(-30px)'};
 anim(el,r?m[k]:[{opacity:1},{opacity:0,transform:suave[k]}],{duration:r?750:420,fill:'forwards'})}
function funda(c){const l=L.find(x=>x.i===c.lg)||{c:'#e53935',c2:'#b71c1c',i:''},[a,b]=albCols(c,l);
 const s=ESP[c.lg];return `<button class="fnd${s?' f-'+c.lg:''}" data-lg="${s?c.lg:''}" style="--a:${a};--b:${b}" aria-label="Abrir sobre"><i class="fnd-t"></i><span class="fnd-c"><b>VOTAFMS</b><em>${s?s.e:'?'}</em>${s?`<small>${s.n}</small>`:''}</span><i class="fnd-s"></i></button>`}
/* rasga la parte de arriba y saca la funda */
function rasgar(el,fin){if(el.dataset.a)return;el.dataset.a=1;const r=rich(),t=el.querySelector('.fnd-t'),k=el.dataset.lg;
 if(k){abreEsp(el,k,r);setTimeout(fin,r?800:420);return}
 if(r){vibra(30);anim(t,[{transform:'none'},{transform:'translate(60%,-90%) rotate(28deg)',opacity:0}],{duration:380,easing:'ease-in',fill:'forwards'});
  anim(el,[{transform:'none'},{transform:'rotate(-4deg) scale(1.04)'},{transform:'rotate(4deg) scale(1.08)'},{transform:'scale(.6)',opacity:0}],{duration:600,delay:150,fill:'forwards'})}
 else anim(el,[{opacity:1},{opacity:0,transform:'translateY(14px)'}],{duration:380,fill:'forwards'});
 setTimeout(fin,r?700:380)}
function late(el){if(rich())anim(el,[{filter:'brightness(1)',transform:'scale(1)'},{filter:'brightness(1.3)',transform:'scale(1.04)'},{filter:'brightness(1)',transform:'scale(1)'}],{duration:1400,iterations:Infinity})}
function capa(id){['alov','al10','fndov'].forEach(i=>{const o=document.getElementById(i);if(o)o.remove()});const el=document.createElement('div');el.id=id;document.body.appendChild(el);return el}
/* efecto según rareza */
function efecto(donde,r){const col=RC[r]||RC.com,g=document.createElement('div');
 if(!rich()){g.className='fnd-fx';g.style.background=`radial-gradient(circle,${col}88,transparent 65%)`;donde.appendChild(g);anim(g,[{opacity:0},{opacity:1},{opacity:0}],{duration:900,fill:'forwards'});return}
 if(r==='com'||r==='rar')return;
 g.className='fnd-fx';g.style.background=r==='leg'?'#fff':col;donde.appendChild(g);anim(g,[{opacity:.9},{opacity:0}],{duration:r==='leg'?800:500,fill:'forwards'});
 if(r==='leg'){vibra([80,50,160]);try{SFX.coin()}catch(e){}anim(donde,[0,-9,9,-7,7,-4,4,0].map(x=>({transform:`translateX(${x}px)`})),{duration:600})}}
window.fundaUno=(c,n)=>{const el=capa('fndov');el.className='fnd-ov';el.innerHTML=funda(c);const f=el.firstElementChild;late(f);
 anim(f,[{opacity:0,transform:'translateY(40px)'},{opacity:1,transform:'none'}],{duration:350});
 f.onclick=()=>rasgar(f,()=>{el.remove();albReveal(c,n);const a=document.getElementById('alov');if(!a)return;a.classList.add('fd');if(c.r==='leg')a.classList.add('fd-leg');
  if(!rich())anim(a.querySelector('.alrev'),[{opacity:0,transform:'scale(.85)'},{opacity:1,transform:'none'}],{duration:450});efecto(a,c.r)})};
window.fundaDiez=(got,al)=>{const el=capa('fndov');el.className='fnd-ov fnd-10';let quedan=got.length;
 const fin=()=>{el.remove();albReveal10(got,al)};
 el.innerHTML=`<div class="fnd-g">${got.map(g=>`<div class="fnd-h">${funda(g.c)}</div>`).join('')}</div><button class="btn fnd-all">Abrir todas</button>`;
 const todas=el.querySelector('.fnd-all');todas.onclick=fin;
 el.querySelectorAll('.fnd-h').forEach((h,i)=>{const f=h.firstElementChild,g=got[i];anim(f,[{opacity:0,transform:'translateY(30px)'},{opacity:1,transform:'none'}],{duration:300,delay:i*(rich()?70:0),fill:'backwards'});
  f.onclick=()=>rasgar(f,()=>{h.innerHTML=albCard(g.c,al[g.c.id]);anim(h.firstElementChild,rich()?[{transform:'rotateY(90deg) scale(.7)'},{transform:'none'}]:[{opacity:0},{opacity:1}],{duration:400});efecto(h,g.c.r);if(!--quedan){todas.textContent='Continuar'}})})};
const st=document.createElement('style');st.textContent=`
.fnd-ov{position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.92);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:14px;overflow:auto}
.fnd{position:relative;width:180px;aspect-ratio:5/7;padding:0;border:0;background:none;cursor:pointer;flex:none}
.fnd-c,.fnd-t{position:absolute;left:0;right:0;background:linear-gradient(135deg,var(--a),var(--b));border:2px solid #ffffffaa}
.fnd-t{top:0;height:14%;border-radius:12px 12px 0 0;border-bottom:2px dashed #fff}.fnd-c{top:14%;bottom:0;border-top:0;border-radius:0 0 12px 12px;display:flex;flex-direction:column;align-items:center;justify-content:space-around;color:#fff;text-shadow:0 2px 4px #0008}
.fnd-c b{font:900 15px system-ui;letter-spacing:2px}.fnd-c em{font:900 56px system-ui;font-style:normal}
.fnd-c small{font:900 11px system-ui;letter-spacing:1px}.fnd-h .fnd-c small{font-size:8px;letter-spacing:0}.fnd-p{position:fixed;z-index:100000;pointer-events:none;font:normal 18px system-ui}
.f-in .fnd-c,.f-in .fnd-t{background:repeating-linear-gradient(45deg,#0000 0 12px,#facc1522 12px 14px),linear-gradient(135deg,var(--a),var(--b));border-color:#facc15;color:#facc15}
.f-ws .fnd-c,.f-ws .fnd-t{background:radial-gradient(#fff 1px,#0000 2px) 0 0/22px 26px,linear-gradient(160deg,var(--a),#1e1147 55%,var(--b));border-color:#e9d5ff}
.f-wc .fnd-c,.f-wc .fnd-t{background:repeating-conic-gradient(from 0deg at 50% 45%,#fff2 0 10deg,#0000 10deg 20deg),linear-gradient(180deg,var(--a),var(--b));border-color:#fde047}
.fnd-s{position:absolute;inset:0;border-radius:12px;background:linear-gradient(115deg,#fff0 35%,#fff4 48%,#fff0 60%);pointer-events:none}
.fnd-g{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;width:min(100%,360px);margin-top:auto}.fnd-h{position:relative;min-width:0;display:flex;align-items:center;justify-content:center}.fnd-h .fnd{width:100%}.fnd-h .fnd-c b{font-size:10px}.fnd-h .fnd-c em{font-size:32px}.fnd-h>.alk{width:100%}
.fnd-all{margin-bottom:auto!important;width:min(100%,320px)}
.fnd-10{justify-content:flex-start}.fnd-10 .fnd-g{flex:none;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));width:min(100%,880px);margin-top:auto}
.fnd-10 .fnd-all{flex:none;position:sticky;bottom:0;z-index:5;background:#7c3aed;color:#fff;border:2px solid #fde047}
.fnd-fx{position:absolute;inset:0;pointer-events:none;z-index:4;opacity:0}
.alov.fd .alpk,.alov.fd .alfl{display:none}.alov.fd.rich .alrev{animation-delay:.1s}.alov.fd.rich .alburst i{animation-delay:.15s!important}.alov.fd.rich .alact{animation-delay:1s}.alov.fd.t-com .alburst{display:none}.alov.fd-leg{background:#000}`;document.head.appendChild(st);
})();
