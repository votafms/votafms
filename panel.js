/* ===== PANEL DE ADMINISTRADOR · navegación por categorías + pestaña «Modo historia» =====
   Va al final de index.html (después de historia.js). No cambia el contenido de ninguna pestaña:
   solo reemplaza la barra de 16 botones por categorías + subpestañas, y añade «Modo historia».
   Lo editable de historia se guarda en config/economia (campo «hi»), igual que «pl» y «ia»,
   así que no necesita reglas nuevas de Firestore. */
(function(){
 if(typeof adminV!=='function'||typeof ADM_TABS==='undefined'||typeof S==='undefined')return;
 if(!ADM_TABS.some(x=>x[0]==='hist'))ADM_TABS.push(['hist','📖 Modo historia']);

 const CATS=[
  ['cont','📅','Contenido',['cal','vid','plan','cartas','esp','hist']],
  ['eco','💰','Economía',['coins','eco','sorteo','pase','lim']],
  ['com','👥','Comunidad',['regalos','col','com','msg','ban','enc','clan','rach','act']],
  ['are','🎴','Medias',['arena']],
  ['pre','🏆','Premios',['trofeos','t27']],
  ['sys','⚙️','Sistema',['mnt','avi','ver','herr','rx','uso']]
 ];
 const lab=t=>{const m=String(t).match(/^([^\p{L}\p{N}]+)\s*(.*)$/u);return m?[m[1].trim(),m[2]]:['',String(t)]};
 const cats=()=>{const have=new Set(ADM_TABS.map(x=>x[0])),known=new Set();CATS.forEach(c=>c[3].forEach(k=>known.add(k)));
  const out=CATS.map(c=>({i:c[0],ic:c[1],n:c[2],ks:c[3].filter(k=>have.has(k))})).filter(c=>c.ks.length);
  const more=ADM_TABS.map(x=>x[0]).filter(k=>!known.has(k));if(more.length)out.push({i:'mas',ic:'✨',n:'Más',ks:more});return out};
 const catOf=k=>{const c=cats().find(x=>x.ks.includes(k));return c?c.i:'cont'};

 if(!document.getElementById('pn-css')){const st=document.createElement('style');st.id='pn-css';
  st.textContent='.pn-cats{display:grid;grid-template-columns:repeat(auto-fit,minmax(66px,1fr));gap:8px;margin:6px 0 10px}'
  +'.pn-cats button{display:flex;flex-direction:column;align-items:center;gap:5px;padding:12px 4px;border-radius:14px;border:1px solid var(--bd,rgba(255,255,255,.14));background:var(--bg2,rgba(255,255,255,.05));color:var(--tx,inherit);font:inherit;cursor:pointer}'
  +'.pn-cats i{font-style:normal;font-size:22px;line-height:1}.pn-cats b{font-size:12px;font-weight:800}'
  +'.pn-cats button.on{background:var(--ac);color:#111;border-color:transparent}'
  +'.pn-subs{display:flex;gap:6px;overflow-x:auto;padding:2px 0 12px;scrollbar-width:none}.pn-subs::-webkit-scrollbar{display:none}'
  +'.pn-subs button{flex:none;padding:9px 13px;border-radius:999px;border:1px solid var(--bd,rgba(255,255,255,.14));background:transparent;color:var(--tx,inherit);font:700 12.5px/1 inherit;cursor:pointer;white-space:nowrap}'
  +'.pn-subs button.on{background:color-mix(in srgb,var(--ac) 22%,transparent);border-color:var(--ac)}';
  document.head.appendChild(st)}

 function nav(tab){const cs=cats(),cur=cs.find(c=>c.ks.includes(tab))||cs[0],L=Object.fromEntries(ADM_TABS),last=S.admLast||{};
  const top='<div class="pn-cats">'+cs.map(c=>{const go=(last[c.i]&&c.ks.includes(last[c.i]))?last[c.i]:c.ks[0];
   return '<button class="'+(c===cur?'on':'')+'" onclick="pnGo(\''+go+'\')"><i>'+c.ic+'</i><b>'+c.n+'</b></button>'}).join('')+'</div>';
  const sub=cur.ks.length>=1?'<div class="pn-subs">'+cur.ks.map(k=>{const t=lab(L[k]);
   return '<button class="'+(k===tab?'on':'')+'" onclick="pnGo(\''+k+'\')">'+t[0]+' '+esc(t[1])+'</button>'}).join('')+'</div>':'';
  return top+sub}
 window.pnGo=k=>{S.admTab=k;S.admLast=S.admLast||{};S.admLast[catOf(k)]=k;R();try{window.scrollTo(0,0)}catch(e){}};

 /* ---------- Modo historia (editable) ---------- */
 let HI_TS=0;
 const hiOk=()=>typeof window.hqCfgGet==='function'&&typeof window.hqCfgApply==='function';
 const hiD=()=>S.hiD||(S.hiD=JSON.parse(JSON.stringify(window.hqCfgGet())));
 window.hiSet=(path,v)=>{const D=hiD(),p=path.split('.');let o=D;for(let i=0;i<p.length-1;i++)o=o[p[i]];o[p[p.length-1]]=v};
 const row=(t,path,val)=>'<div class="row" style="gap:8px;align-items:center;padding:6px 0;border-top:1px solid rgba(255,255,255,.08)"><span style="flex:1;min-width:0;font-size:13px">'+t+'</span>'
  +'<input class="alq" type="number" inputmode="numeric" min="0" value="'+esc(String(val))+'" oninput="hiSet(\''+path+'\',this.value)" style="width:92px;margin:0;padding:8px 10px;text-align:right;flex:none"></div>';
 const card=(t,b)=>'<div class="card"><b style="display:block;margin-bottom:2px">'+t+'</b>'+b+'</div>';
 function histV(){
  if(!hiOk())return '<div class="card mu" style="text-align:center">El modo historia no está cargado.</div>';
  const D=hiD(),dif=[['f','🌱 Fácil'],['n','⚔️ Normal'],['d','🔥 Difícil'],['h','💀 Hardcore']];
  return card('🪙 Monedas de historia por misión',dif.map(x=>row(x[1],'gold.'+x[0],D.gold[x[0]])).join(''))
   +card('🏠 Monedas de la página por misión (una vez por dificultad)',dif.map(x=>row(x[1],'pg.'+x[0],D.pg[x[0]])).join(''))
   +card('🎯 Otros pagos',row('Repetir una misión (% del pago)','rep',D.rep)+row('Favores del barrio (% del pago base)','fav',D.fav)+row('Reto de escuadra','sq',D.sq)+row('Coleccionar todo','call',D.call))
   +card('🛒 Precios de power-ups',window.hqCfgNames().map(x=>row(x[1],'pu.'+x[0],D.pu[x[0]])).join(''))
   +'<div class="row" style="gap:8px;margin-top:10px"><button class="btn" style="flex:2;margin:0" '+(S.hiBusy?'disabled':'')+' onclick="hiSave()">Guardar y publicar</button><button class="btn s" style="flex:1;margin:0" '+(S.hiBusy?'disabled':'')+' onclick="hiReset()">Originales</button></div>'
   +(S.hiMsg?'<div class="mu" style="font-size:13px;margin-top:8px">'+esc(S.hiMsg)+'</div>':'')};
 const hiWrite=async(cfgStr,after,okMsg)=>{S.hiBusy=true;S.hiMsg='Guardando…';R();
  try{const fm=FB.fm,ts=Date.now();await fm.setDoc(fm.doc(FB.db,'config','economia'),{hi:cfgStr,hiTs:ts,hiBy:S.me.uid},{merge:true});HI_TS=ts;after();S.hiMsg=okMsg}
  catch(e){S.hiMsg='No se pudo guardar ('+((e&&e.code)||'error')+').'}
  S.hiBusy=false;R()};
 window.hiSave=()=>{if(!isAdmin()||S.hiBusy||!hiOk())return;const D=hiD(),cfg={gold:{},pg:{},pu:{}};let bad=false;
  const n=(v,mx)=>{const x=Math.round(+v);if(v===''||v==null||!isFinite(x)||x<0||x>mx){bad=true;return 0}return x};
  ['f','n','d','h'].forEach(k=>{cfg.gold[k]=n(D.gold[k],1e6);cfg.pg[k]=n(D.pg[k],1e6)});
  cfg.rep=n(D.rep,100);cfg.fav=n(D.fav,300);cfg.sq=n(D.sq,1e6);cfg.call=n(D.call,1e6);
  Object.keys(D.pu).forEach(k=>{cfg.pu[k]=n(D.pu[k],1e6)});
  if(bad){S.hiMsg='Revisa los números: deben ser enteros desde 0 (los porcentajes hasta 100 o 300).';return R()}
  hiWrite(JSON.stringify(cfg),()=>{window.hqCfgApply(cfg);S.hiD=null},'✓ Guardado. Los usuarios lo reciben al abrir la página o en unos minutos.')};
 window.hiReset=()=>{if(!isAdmin()||S.hiBusy||!hiOk()||!confirm('¿Volver a los valores originales del modo historia?'))return;
  hiWrite('',()=>{window.hqCfgApply(null);S.hiD=null},'✓ Valores originales restablecidos.')};

 /* los usuarios reciben los valores junto con el resto de config/economia (sin lecturas extra) */
 {const _pa=window.plApplyDoc;window.plApplyDoc=function(d){let r;try{if(typeof _pa==='function')r=_pa.apply(this,arguments)}catch(e){console.error(e)}
  try{if(d&&typeof d==='object'&&d.hiTs!==undefined&&d.hiTs!==HI_TS&&hiOk()){HI_TS=d.hiTs;window.hqCfgApply(d.hi?JSON.parse(d.hi):null)}}catch(e){}
  return r}}

 /* ---------- el panel ---------- */
 /* Se conecta cuando ya cargó todo: así conserva las pestañas que otros archivos añaden a VIEW.admin */
 const montar=()=>{
 if(!ADM_TABS.some(x=>x[0]==='enc'))ADM_TABS.push(['enc','📊 Encuestas']);
 if(!ADM_TABS.some(x=>x[0]==='arena'))ADM_TABS.push(['arena','🎴 Medias']);
 const _prev=VIEW.admin||adminV;
 VIEW.admin=function(){
  const real=S.admTab,mine=real==='hist';
  if(mine)S.admTab='cal';
  let h;try{h=_prev.apply(this,arguments)}finally{S.admTab=real}
  if(typeof isAdmin==='function'&&!isAdmin())return h;
  const tp=document.createElement('template');tp.innerHTML=h;const kids=[...tp.content.children];
  const bi=kids.findIndex(k=>k.classList&&k.classList.contains('seg')&&String(k.innerHTML).indexOf('admTab(')>=0);
  if(bi<0)return h;
  const tab=ADM_TABS.some(x=>x[0]===real)?real:'cal';
  return kids.slice(0,bi).map(k=>k.outerHTML).join('')+nav(tab)+(mine?histV():kids.slice(bi+1).map(k=>k.outerHTML).join(''))};
 };
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',montar);else montar();
})();
