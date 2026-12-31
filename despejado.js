/* Pantalla de voto despejada en el celular: lo secundario va dentro de «Opciones» (no se borra nada) */
(()=>{
const movil=()=>matchMedia('(max-width:899px)').matches;
const activo=()=>S.v==='vote'&&S.bt&&S.firstSet&&!rlSoon();
const _vbar=vbarH,_link=linkAreaH,_imp=impCardH;
/* con video ya puesto, «Cambiar link» pasa a Opciones */
linkAreaH=function(b){return activo()&&b.y&&!S.lkEdit?'':_link.apply(this,arguments)};
impCardH=function(){return activo()?'':_imp.apply(this,arguments)};
vbarH=function(b,ytA){
 if(activo()&&S.vopt==null)S.vopt=false;
 const h=_vbar.apply(this,arguments);
 if(!activo())return h;
 const t=document.createElement('template');t.innerHTML=h;
 const barra=t.content.querySelector('.vbar'),panel=t.content.querySelector('.vopts');
 if(!barra)return h;
 const pc=!movil();
 if(!panel)return pc?barra.outerHTML:barra.querySelector('.vgear').outerHTML;
 const seg=pc?null:barra.querySelector('#fmtseg');
 if(pc)panel.querySelectorAll('#vpa,[onclick^="vfsToggle"]').forEach(x=>x.remove());
 const link=b.y&&!S.lkEdit?_link(b).replace('onclick="','onclick="S.vopt=false;'):'';
 return `<div id="dsp-f" onclick="S.vopt=false;R()"></div><div id="dsp"><div class="dsp-t"><b>Opciones</b><button class="btn s sm" onclick="S.vopt=false;R()">Cerrar ✕</button></div>${b.j?`<div class="mu">${esc(b.j)}</div>`:''}${seg?seg.outerHTML:''}${panel.outerHTML}${link}${_imp()}</div>`+(pc?barra.outerHTML:barra.querySelector('.vgear').outerHTML);
};
/* en PC: debajo del video van la voz, video grande y YouTube */
const _vote=VIEW.vote;
VIEW.vote=function(){
 const h=_vote.apply(this,arguments);
 if(!activo()||movil())return h;
 const t=document.createElement('template');t.innerHTML=h;
 const izq=t.content.querySelector('.vleft'),yt=vytH();
 if(!izq)return h;
 izq.insertAdjacentHTML('beforeend',`<div class="dsp-bajo"><div id="dsp-voz"></div>${yt?`<button class="btn s vchip" onclick="vfsToggle()">⛶ Video grande</button>${yt}`:''}</div>`);
 return t.innerHTML;
};
/* al elegir una acción del panel, se cierra solo */
document.addEventListener('click',e=>{if(e.target.closest('#dsp .vchips button,#dsp .vchips a'))setTimeout(()=>{S.vopt=false;R()},50)});
const css=document.createElement('style');
css.textContent=`@media (max-width:899px){
body[data-v=vote] .cbz-time,body[data-v=vote] #cntm{display:none!important}
.vw .vleft{display:contents}
.vw .vmatch{padding:6px 10px;margin-bottom:8px}
.vw .vmatch .match>.pl>:not(.n),.vw .vmatch .vj{display:none}
.vw .vmatch .match{margin:0}
.vw .video{position:sticky;top:var(--dsp-top,60px);z-index:20;background:#000}
body.hd .vw .video{top:env(safe-area-inset-top,0px)}
.vw #vbar>.vgear{margin:0 0 10px auto!important;display:flex!important;width:max-content!important;gap:6px}
.vw #vbar>.vgear span{display:inline!important}
#dsp-f{position:fixed;inset:0;background:#0009;z-index:9000}
#dsp{position:fixed;left:0;right:0;bottom:0;max-height:75vh;overflow:auto;z-index:9001;background:#1d1540;color:#fff;border-radius:20px 20px 0 0;padding:14px 14px calc(20px + env(safe-area-inset-bottom,0px))}
#dsp .dsp-t{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}
body.votando #vz{position:fixed;left:12px;right:12px;bottom:calc(80px + env(safe-area-inset-bottom,0px));z-index:800;margin:0;align-items:center;pointer-events:none}
body.votando #vz button,body.votando #vz span{pointer-events:auto}
body.votando #app{padding-bottom:150px}
}`;
css.textContent+=`@media (min-width:900px){
.vw .vmatch{padding:10px}
.vw .vmatch .match>.pl>:not(.n),.vw .vmatch .vj{display:none}
.vw .vmatch .match{margin:0}
.vw #vbar .vbar{align-items:center}
.vw #vbar .vgear span{display:inline!important}
.vw #vbar .vgear{width:max-content!important;gap:6px}
.dsp-bajo{display:flex;gap:10px;flex-wrap:wrap;align-items:flex-start;margin-top:12px}
.dsp-bajo>.btn{width:auto!important;margin:0!important}
.dsp-bajo #vz{margin:0}
#dsp-f{position:fixed;inset:0;background:#0009;z-index:9000}
#dsp{position:fixed;top:0;right:0;bottom:0;width:400px;overflow:auto;z-index:9001;background:#1d1540;color:#fff;padding:18px}
#dsp .dsp-t{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px}
}
@media (max-width:899px){.dsp-bajo{display:none}}`;
css.textContent+=`@media (min-width:900px){body[data-v=vote] .vw>.back{margin:0 0 6px}}`;
document.head.appendChild(css);
setInterval(()=>{const h=document.getElementById('top');if(h&&h.offsetHeight)document.documentElement.style.setProperty('--dsp-top',h.offsetHeight+'px')},1000);
})();
