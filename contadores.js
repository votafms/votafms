/* Contadores de la votación en una sola columna, arriba a la derecha: cofre, cabezón y clan */
(()=>{
const st=document.createElement('style');
st.textContent=`#cnt-pila{position:fixed;right:8px;z-index:45;display:flex;flex-direction:column;align-items:flex-end;gap:4px;pointer-events:none}
#cnt-pila>*{position:static!important;transform:none!important;margin:0!important;padding:4px 10px!important;font:800 11px/1.3 inherit!important;font-family:inherit!important;white-space:nowrap;border-radius:99px!important;box-shadow:0 2px 8px #0008!important}
#cnt-pila>#gfchip{order:1}#cnt-pila>.cbz-mini{order:2}#cnt-pila>#cntm{order:3}
#cnt-pila>.cbz-mini::after{content:' Cabezón';opacity:.7}`;
document.head.appendChild(st);
const pila=document.createElement('div');pila.id='cnt-pila';document.body.appendChild(pila);
const juntar=()=>{document.querySelectorAll('body>#gfchip,body>.cbz-mini,body>#cntm').forEach(e=>pila.appendChild(e))};
const colocar=()=>{const h=document.getElementById('top');pila.style.top=Math.max(8,(h?h.getBoundingClientRect().bottom:0)+8)+'px'};
new MutationObserver(()=>{juntar();colocar()}).observe(document.body,{childList:true});
addEventListener('scroll',colocar,{passive:true});
setInterval(colocar,1000);juntar();colocar();
})();
