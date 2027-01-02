/* ===== Apartados del panel que antes salían sueltos arriba, y menos trabajo para el celular ===== */
(function(){
const P={esp:['✨ Cartas especiales','ADM_ESP'],rach:['🔥 Rachas','ADM_RACH'],herr:['🐢 Modo PC lenta','ADM_HERR'],rx:['😄 Reacciones','ADM_RX'],uso:['👁 Quién usa','ADM_USO'],act:['📊 Opiniones y cartas','ADM_ACT'],enc:['📊 Encuestas','ADM_ENC']};
Object.entries(P).forEach(([k,[n]])=>{if(!ADM_TABS.some(x=>x[0]===k))ADM_TABS.push([k,n])});
const base=VIEW.admin;VIEW.admin=function(){const w=S.admTab;if(!isAdmin()||!P[w])return base.apply(this,arguments);
 S.admTab='cal';let h;try{h=base.apply(this,arguments)}finally{S.admTab=w}
 const t=document.createElement('template');t.innerHTML=h;const k=[...t.content.children],i=k.findIndex(x=>x.classList.contains('seg'));
 const cuerpo=window[P[w][1]]?window[P[w][1]]():'';return i<0?h+cuerpo:k.slice(0,i+1).map(x=>x.outerHTML).join('')+cuerpo};
/* en el panel las animaciones no se repiten sin fin; con la página oculta se pausan */
const st=document.createElement('style');st.textContent=`body.en-admin *,body.en-admin *:before,body.en-admin *:after{animation-iteration-count:1!important}
body.en-admin #app .card{content-visibility:auto;contain-intrinsic-size:auto 160px}
body.pausa *,body.pausa *:before,body.pausa *:after{animation-play-state:paused!important}`;document.head.appendChild(st);
const marca=()=>{document.body.classList.toggle('en-admin',S.v==='admin');document.body.classList.toggle('pausa',document.hidden)};
document.addEventListener('visibilitychange',marca);
if(document.getElementById('app'))new MutationObserver(marca).observe(document.getElementById('app'),{childList:true});
})();
