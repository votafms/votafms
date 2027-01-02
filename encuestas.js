/* Encuestas: el admin la publica, cada usuario vota una vez y el admin ve los porcentajes.
   La encuesta va en config/economia (campo encu) y cada voto en el usuario (shop.enc). */
(function(){
let E=null,sel=-1,box=null,luego=0,res=null,msg='',busy=false,D={q:'',o:['','','']};
const h=s=>String(s??'').replace(/[&<>"']/g,x=>'&#'+x.charCodeAt(0)+';');
const leer=d=>{if(d&&d.encu!==undefined){try{E=d.encu?JSON.parse(d.encu):null}catch(e){E=null}}};
const prev=window.plApplyDoc;window.plApplyDoc=function(d){leer(d);return prev&&prev.apply(this,arguments)};
const cerrar=()=>{if(box){box.remove();box=null}};
function pintar(){box.innerHTML=`<div class="enc-c"><div class="enc-k">📊 ENCUESTA</div><h2>${h(E.q)}</h2>${E.o.map((t,i)=>`<button class="enc-o${sel===i?' on':''}" data-i="${i}"><b>${i+1}</b><span>${h(t)}</span></button>`).join('')}<button class="enc-v" ${sel<0?'disabled':''}>Votar</button><button class="enc-n">Ahora no</button></div>`;
 box.querySelectorAll('.enc-o').forEach(b=>b.onclick=()=>{sel=+b.dataset.i;pintar()});
 box.querySelector('.enc-n').onclick=()=>{luego=E.id;cerrar()};
 box.querySelector('.enc-v').onclick=async ev=>{const b=ev.target;b.disabled=true;b.textContent='Enviando…';
  if(await shopSave({...(S.me.shop||{}),enc:{id:E.id,o:sel}},'No se pudo guardar tu voto.')){box.innerHTML='<div class="enc-c"><h2>✅ ¡Gracias por votar!</h2></div>';setTimeout(cerrar,1500)}else pintar()}}
setInterval(()=>{const toca=E&&E.on&&S.me&&S.v!=='vote'&&luego!==E.id&&((S.me.shop||{}).enc||{}).id!==E.id;
 if(toca&&!box){sel=-1;box=document.createElement('div');box.className='enc';document.body.appendChild(box);pintar()}
 else if(!toca&&box&&!box.textContent.includes('Gracias'))cerrar()},2000);
const guardar=async(x,ok)=>{if(!isAdmin()||busy)return;busy=true;msg='Guardando…';R();
 try{const f=FB.fm;await f.setDoc(f.doc(FB.db,'config','economia'),{encu:JSON.stringify(x)},{merge:true});E=x;msg=ok}catch(e){msg='No se pudo guardar ('+(e.code||e.message)+')'}
 busy=false;R()};
window.encD=(k,v)=>{if(k==='q')D.q=v;else D.o[k]=v};
window.encMas=()=>{D.o.push('');R()};
window.encPublicar=async()=>{const q=D.q.trim(),o=D.o.map(x=>x.trim()).filter(Boolean);
 if(!q||o.length<2){msg='Escribe la pregunta y al menos 2 opciones.';R();return}
 if(E&&E.on&&!confirm('Ya hay una encuesta activa. ¿Reemplazarla?'))return;
 res=null;await guardar({id:Date.now(),q,o,on:1},'✓ Publicada. Los usuarios la verán al abrir la página.')};
window.encCerrar=()=>guardar({...E,on:0},'✓ Encuesta cerrada.');
window.encResultados=async()=>{if(!isAdmin()||busy)return;busy=true;msg='Contando votos…';R();
 try{const f=FB.fm,s=await f.getDocs(f.collection(FB.db,'users')),n=E.o.map(()=>0);
  s.docs.forEach(d=>{const v=(d.data().shop||{}).enc;if(v&&v.id===E.id&&n[v.o]!=null)n[v.o]++});res={id:E.id,n};msg=''}
 catch(e){msg='No se pudo leer ('+(e.code||e.message)+')'}
 busy=false;R()};
window.ADM_ENC=()=>{let r='';
 if(E){const t=res&&res.id===E.id?res.n.reduce((a,b)=>a+b,0):null;
  r=`<div class="card"><div class="mu">${E.on?'🟢 Activa':'🔴 Cerrada'}</div><b>${h(E.q)}</b>${E.o.map((o,i)=>{const n=t===null?null:res.n[i],p=t?Math.round(n*100/t):0;
   return `<div style="margin-top:10px">${i+1}. ${h(o)}${n===null?'':` <b>· ${p}% (${n})</b><div class="enc-b"><i style="width:${p}%"></i></div>`}</div>`}).join('')}${t===null?'':`<p><b>👥 ${t} usuario${t===1?' ha':'s han'} votado</b></p>`}
   <button class="btn" onclick="encResultados()">Ver resultados</button>${E.on?' <button class="btn s" onclick="encCerrar()">Cerrar encuesta</button>':''}</div>`}
 return `${msg?`<div class="card">${h(msg)}</div>`:''}${r}<div class="card"><b>Nueva encuesta</b><input class="enc-i" maxlength="140" placeholder="Pregunta" value="${h(D.q)}" oninput="encD('q',this.value)">${D.o.map((o,i)=>`<input class="enc-i" maxlength="80" placeholder="Opción ${i+1}" value="${h(o)}" oninput="encD(${i},this.value)">`).join('')}${D.o.length<5?'<button class="btn s" onclick="encMas()">+ Opción</button> ':''}<button class="btn" onclick="encPublicar()">Publicar</button></div>`};
const st=document.createElement('style');st.textContent=`.enc{position:fixed;inset:0;z-index:9400;background:#05030dd9;display:flex;padding:16px;overflow:auto}.enc-c{margin:auto;width:100%;max-width:400px;background:linear-gradient(160deg,#3b1d82,#171033);border:3px solid #fde047;border-radius:22px;padding:18px;color:#fff;display:flex;flex-direction:column;gap:10px;text-align:center}.enc-c h2{margin:0;overflow-wrap:anywhere}.enc-k{color:#fde047;font-weight:900}
.enc-o{display:flex;gap:12px;align-items:center;text-align:left;padding:12px;border-radius:14px;border:2px solid #ffffff40;background:#ffffff14;color:#fff;cursor:pointer}.enc-o.on{border-color:#22c55e;background:#22c55e55}.enc-o b{flex:none;width:28px;height:28px;line-height:28px;text-align:center;border-radius:50%;background:#fde047;color:#111}.enc-v{padding:14px;border:0;border-radius:14px;background:#22c55e;color:#06210f;font-weight:900;font-size:17px}.enc-v:disabled{opacity:.4}.enc-n{background:none;border:0;color:#c4b5fd;padding:6px}
.enc-i{display:block;box-sizing:border-box;width:100%;margin:8px 0;padding:12px;border-radius:10px;border:1px solid var(--bd);background:#0004;color:inherit}.enc-b{height:10px;border-radius:9px;background:#0005;overflow:hidden}.enc-b i{display:block;height:100%;background:#fde047}`;document.head.appendChild(st);
})();
