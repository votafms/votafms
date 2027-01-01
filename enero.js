/* Pase de enero 2027 «Nueva Era»: dibujos, animaciones y efectos */
(()=>{
const oro='#ffd76a',an=(t,v,d,x='')=>`<animateTransform attributeName="transform" type="${t}" values="${v}" dur="${d}s" repeatCount="indefinite" ${x}/>`;
const fuego=(x,y,c,d)=>`<g transform="translate(${x} ${y})"><g stroke="${c}" stroke-width="3" stroke-linecap="round">${[0,45,90,135,180,225,270,315].map(a=>`<path d="M0-7V-17" transform="rotate(${a})"/>`).join('')}${an('scale','.2;1.3;.2',d)}</g></g>`;
/* reloj: las agujas llegan a las 12 y estallan los fuegos */
window.pfReloj=`<svg viewBox="0 0 120 120" aria-hidden="true">${fuego(20,24,'#f472b6',2)}${fuego(100,22,'#22d3ee',2.6)}${fuego(102,98,'#a78bfa',2.3)}<circle cx="60" cy="64" r="42" fill="#12103a" stroke="${oro}" stroke-width="8"/>${[0,90,180,270].map(a=>`<path d="M60 28v7" stroke="${oro}" stroke-width="4" transform="rotate(${a} 60 64)"/>`).join('')}<path d="M60 64V34" stroke="#fff" stroke-width="4" stroke-linecap="round">${an('rotate','-90 60 64;0 60 64;0 60 64',3,'keyTimes="0;.7;1"')}</path><path d="M60 64V44" stroke="${oro}" stroke-width="6" stroke-linecap="round"/><circle cx="60" cy="64" r="5" fill="#fff"/></svg>`;
const rey=`<svg viewBox="0 0 120 120">${fuego(18,26,'#f472b6',2)}${fuego(102,30,'#22d3ee',2.4)}<path d="M38 66 18 112h84L82 66Z" fill="#7e1d6d" stroke="${oro}" stroke-width="4"/><circle cx="60" cy="54" r="22" fill="#fcd9b6"/><circle cx="52" cy="52" r="3"/><circle cx="68" cy="52" r="3"/><path d="M50 62q10 9 20 0" fill="none" stroke="#111" stroke-width="3"/><path d="M38 36V12l11 12 11-18 11 18 11-12v24Z" fill="${oro}" stroke="#b45309" stroke-width="3"/><text x="60" y="100" text-anchor="middle" font-size="20" font-weight="900" fill="${oro}">27</text></svg>`;
window.pfArt={suit_rey:rey,reloj:`<div class="pfav fr-reloj">👤</div>`,brindis:`<div class="pfav fr-brindis">👤</div>`};
/* traje de la mascota */
SUITS.suit_rey={ids:['rey_corona','rey_capa','rey_aura'],end:Date.parse('2027-02-01'),f1:oro,f2:'#7e22ce'};
[['rey_corona','Corona 2027','👑','head'],['rey_capa','Capa Real','🦸','back'],['rey_aura','Aura de Fuegos','🎆','aura']].forEach(([id,n,ic,slot])=>OUTFITS.push({id,n,ic,slot,need:99999,set:'suit_rey'}));
STK_ART.rey_corona=`<path d="M44 70V40l13 13 13-21 13 21 13-13v30Z" fill="${oro}" stroke="#b45309" stroke-width="3"/><circle cx="70" cy="56" r="4" fill="#dc2626">${an('translate','0 0;0 -2;0 0',1.5)}</circle>`;
STK_ART.rey_capa=`<path d="M52 126Q24 150 22 182Q70 166 118 182Q116 150 88 126Z" fill="#7e1d6d" stroke="${oro}" stroke-width="4">${an('skewX','-3;3;-3',2.4)}</path>`;
STK_ART.rey_aura=fuego(20,60,'#f472b6',1.8)+fuego(122,50,'#22d3ee',2.2)+fuego(24,140,oro,2.6)+fuego(118,140,'#a78bfa',2);
/* Reacciones y nombre con insignia */
/* estos envuelven funciones que se crean después */
document.addEventListener('DOMContentLoaded',()=>{
const _claim=window.pfClaim;window.pfClaim=async function(n){await _claim(n);
 if(n===3&&shopOwns('pf_e3')){const s=shopS();if(!(s.rx||{}).fz_copa){const t=Date.now();await shopSave({...s,rx:{...s.rx,fz_copa:t,fz_fuego:t,fz_27:t}},'No se pudieron dar las reacciones.')}}};
const _nom=ngCls;window.ngCls=function(u){const sh=u&&u.shop;return (_nom(u)||'')+(sh&&sh.ins==='pf_e9'?' ins27':'')};
const marcas=()=>{const s=(S.me&&S.me.shop)||{};document.body.classList.toggle('bub27',s.bub==='pf_e5')};setInterval(marcas,1000);
/* efectos al votar */
const _fx=shopFx;window.shopFx=function(id,v){
 if(!/^fx_pfe/.test(id))return _fx.apply(this,arguments);
 const c=document.createElement('div');c.className='fx27';document.body.appendChild(c);
 const boom=()=>{try{SFX.horn()}catch(e){}for(let k=0;k<6;k++){const x=10+Math.random()*80,y=10+Math.random()*60,col=['#ffd76a','#f472b6','#22d3ee','#a78bfa'][k%4];for(let i=0;i<18;i++){const p=document.createElement('i'),a=i*.349;p.style.cssText=`left:${x}%;top:${y}%;background:${col}`;c.appendChild(p);if(p.animate)p.animate([{opacity:1},{transform:`translate(${Math.cos(a)*90}px,${Math.sin(a)*90+30}px)`,opacity:0}],{duration:1200,delay:k*250,fill:'both'})}}};
 if(id==='fx_pfe10'){[3,2,1].forEach((n,i)=>setTimeout(()=>{c.innerHTML=`<b>${n}</b>`;try{SFX.pop()}catch(e){}},i*700));setTimeout(()=>{c.innerHTML='<b>¡2027!</b>';boom()},2100)}else boom();
 setTimeout(()=>c.remove(),5000)};
});
const cielo=`url("data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="390" height="160">'+fuego(70,40,'#f472b6',2)+fuego(220,30,'#22d3ee',2.6)+fuego(330,60,oro,2.2)+'<path fill="#0b0826" d="M0 160V100h40V80h35v40h30V70h45v50h35V95h40v30h35V75h40v45h40V90h50v70Z"/></svg>')}")`;
const css=document.createElement('style');css.textContent=`
.pfhero{background:linear-gradient(135deg,#0b0826,#4c1d95)!important}
.pfav{width:64px;height:64px;border-radius:50%;display:grid;place-items:center;font-size:32px;background:#334155}
.fr-reloj{border:3px solid transparent!important;box-shadow:0 0 0 3px ${oro},0 0 0 7px #12103a,0 0 0 9px ${oro};animation:r27 3s linear infinite}
@keyframes r27{0%,100%{outline:3px dashed ${oro};outline-offset:10px}50%{outline:3px dashed #fff;outline-offset:13px}}
.fr-brindis{box-shadow:0 0 0 3px ${oro},0 0 14px 5px ${oro};animation:b27 1.6s ease-in-out infinite}
@keyframes b27{50%{box-shadow:0 0 0 3px #fff3c4,0 0 24px 10px ${oro}}}
.ins27::after{content:'2027';-webkit-text-fill-color:#1c1411;display:inline-block;margin-left:5px;padding:1px 6px;font-size:10px;font-weight:900;background:${oro};clip-path:polygon(15% 0,85% 0,100% 50%,85% 100%,15% 100%,0 50%);vertical-align:middle}
body.bub27 .cb.u{background:#4c1d95!important;color:#fff!important;border:2px solid ${oro};position:relative}body.bub27 .cb.u::before{content:'〰️🎊〰️';position:absolute;top:-11px;right:6px;font-size:12px;animation:s27 1.2s ease-in-out infinite alternate}
@keyframes s27{to{transform:translateY(-3px) rotate(6deg)}}
.pfbg-e{background:${cielo} bottom/390px 160px repeat-x,linear-gradient(#0b0826,#4a1d5e)!important}
.pf-pl.pf-e15{background:linear-gradient(160deg,#0b0826,#2a1660)!important;border:2px solid ${oro}!important;color:#fff;animation:p27 2.4s ease-in-out infinite}
.pf-pl.pf-e15::before{content:'🎆 🕛 🎇';display:block;text-align:center;font-size:24px;animation:s27 1s ease-in-out infinite alternate}
.pf-pl.pf-e15 button,.pf-pl.pf-e15 [onclick^="pick"]{border-color:${oro}!important}
@keyframes p27{50%{box-shadow:0 0 26px ${oro}}}
.fx27{position:fixed;inset:0;z-index:9999;pointer-events:none;overflow:hidden}.fx27 i{position:absolute;width:7px;height:7px;border-radius:50%}.fx27 b{position:absolute;top:38%;width:100%;text-align:center;font-size:84px;color:${oro};text-shadow:0 0 24px #b45309}`;
document.head.appendChild(css);
})();
