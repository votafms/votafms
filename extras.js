
/* ===== POLISH-3 (solo visual): brasas flotantes + chispas al tocar. No toca ninguna función de la app ===== */
(function(){try{
var D=document,W=window,H=D.documentElement;if(!D.body)return;
function mq(q){try{return !!(W.matchMedia&&W.matchMedia(q).matches)}catch(e){return false}}
function light(){return mq('(prefers-color-scheme: light)')&&H.getAttribute('data-theme')!=='dark'}
var mobile=!mq('(hover:hover) and (pointer:fine)');
function mkc(id,z){var c=D.createElement('canvas');c.id=id;c.setAttribute('aria-hidden','true');c.style.cssText='position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:'+z;D.body.appendChild(c);return c}
function rgbVar(n,d){var v=(getComputedStyle(H).getPropertyValue(n)||'').trim();return /^\d+\s*,\s*\d+\s*,\s*\d+$/.test(v)?v.replace(/\s/g,''):d}
function sprite(rgb,sz){var c=D.createElement('canvas');c.width=c.height=sz;var x=c.getContext('2d'),g=x.createRadialGradient(sz/2,sz/2,0,sz/2,sz/2,sz/2);g.addColorStop(0,'rgba('+rgb+',1)');g.addColorStop(.28,'rgba('+rgb+',.55)');g.addColorStop(1,'rgba('+rgb+',0)');x.fillStyle=g;x.fillRect(0,0,sz,sz);return c}

/* ---- Brasas que suben por detrás de la app ---- */
var cv=mkc('fxb',-1),cx=cv.getContext('2d'),w=1,h=1,N=mobile?40:84,P=[],sp=[],lastCol='',lastC=0,t0=0,raf=0;
function size(){w=cv.width=Math.max(1,W.innerWidth);h=cv.height=Math.max(1,W.innerHeight)}
function cols(){var a=rgbVar('--acr','234,179,8'),b=rgbVar('--acr2','250,204,21'),k=a+'|'+b;if(k!==lastCol){lastCol=k;sp=[sprite(a,64),sprite(b,64),sprite('255,244,200',64)]}}
function spawn(p,init){var r=Math.random();p.x=Math.random()*w;p.y=init?Math.random()*h:h+30+Math.random()*80;p.s=10+Math.random()*(mobile?24:30);p.vy=14+Math.random()*36;p.sw=Math.random()*6.283;p.sa=8+Math.random()*24;p.sf=.4+Math.random()*.9;p.k=r<.55?0:(r<.9?1:2);p.a=.35+Math.random()*.55;p.tw=Math.random()*6.283}
function frame(t){raf=0;if(D.hidden)return;if(H.classList.contains('noanim')||H.classList.contains('perf-lo')){cx.clearRect(0,0,w,h);return}
 if(t-t0<30){raf=requestAnimationFrame(frame);return}
 var dt=Math.min(.05,((t-t0)/1000)||.016);t0=t;if(t-lastC>1500){lastC=t;cols()}
 cx.clearRect(0,0,w,h);var L=light();cx.globalCompositeOperation=L?'source-over':'lighter';var k=L?.55:1,ts=t/1000;
 var nP=H.classList.contains('perf-mid')?(P.length>>1):P.length;for(var i=0;i<nP;i++){var p=P[i];p.y-=p.vy*dt;p.x+=Math.sin(ts*p.sf+p.sw)*p.sa*dt;if(p.y<-40)spawn(p,false);
  var edge=Math.max(0,Math.min(1,Math.min((h-p.y)/80,p.y/160))),al=p.a*(.62+.38*Math.sin(ts*2+p.tw))*edge*k;if(al<=.01)continue;
  cx.globalAlpha=al;cx.drawImage(sp[p.k],p.x-p.s/2,p.y-p.s/2,p.s,p.s)}
 cx.globalAlpha=1;raf=requestAnimationFrame(frame)}
function start(){if(raf||D.hidden)return;t0=performance.now();raf=requestAnimationFrame(frame)}
size();cols();for(var i=0;i<N;i++){var q={};spawn(q,true);P.push(q)}
var rt=0;W.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(size,150)});
D.addEventListener('visibilitychange',function(){if(!D.hidden)start()});D.addEventListener('vcfg',function(){if(!H.classList.contains('noanim'))start()});
start();

/* ---- Chispas y onda al tocar un botón o tarjeta ---- */
var tc=null,tx=null,tw=0,th=0,tp=[],rings=[],tr=false,tl=0;
function tsize(){tw=tc.width=Math.max(1,W.innerWidth);th=tc.height=Math.max(1,W.innerHeight)}
function tloop(t){var dt=Math.min(.05,((t-tl)/1000)||.016);tl=t;tx.clearRect(0,0,tw,th);
 tx.globalCompositeOperation=light()?'source-over':'lighter';var i,p;
 for(i=rings.length-1;i>=0;i--){p=rings[i];p.t+=dt;var q=p.t/.5;if(q>=1){rings.splice(i,1);continue}
  var e=1-Math.pow(1-q,3);tx.beginPath();tx.arc(p.x,p.y,p.max*e,0,6.283);tx.lineWidth=.8+3*(1-q);tx.strokeStyle='rgba('+p.c+','+(.9*(1-q))+')';tx.stroke()}
 for(i=tp.length-1;i>=0;i--){p=tp[i];p.life+=dt;if(p.life>=p.max){tp.splice(i,1);continue}
  p.vy+=520*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;var f=1-p.life/p.max;tx.beginPath();tx.arc(p.x,p.y,p.s*(.4+.6*f),0,6.283);tx.fillStyle='rgba('+p.c+','+f+')';tx.fill()}
 if(!rings.length&&!tp.length){tx.clearRect(0,0,tw,th);tr=false;return}
 requestAnimationFrame(tloop)}
function burst(x,y,small){if(H.classList.contains('noanim'))return;if(!tc){tc=mkc('fxt',90);tx=tc.getContext('2d');W.addEventListener('resize',function(){if(tc)tsize()})}
 var a=rgbVar('--acr','234,179,8'),b=rgbVar('--acr2','250,204,21');
 rings.push({x:x,y:y,t:0,c:b,max:small?34:64});
 if(!small){for(var i=0;i<16;i++){var g=Math.random()*6.283,v=90+Math.random()*190;tp.push({x:x,y:y,vx:Math.cos(g)*v,vy:Math.sin(g)*v-60,life:0,max:.45+Math.random()*.35,c:(i%3?a:'255,244,200'),s:1.6+Math.random()*2.6})}}
 if(!tr){tr=true;tsize();tl=performance.now();requestAnimationFrame(tloop)}}
var dn=null;
D.addEventListener('pointerdown',function(e){dn={x:e.clientX,y:e.clientY,t:Date.now()}},{passive:true,capture:true});
D.addEventListener('pointerup',function(e){var d=dn;dn=null;if(!d)return;
 if(Math.abs(e.clientX-d.x)>12||Math.abs(e.clientY-d.y)>12||Date.now()-d.t>600)return;
 var t=e.target;if(!t||!t.closest||/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))return;
 var el=t.closest('button,a,[onclick],[role="button"],summary,label');if(!el)return;
 burst(e.clientX,e.clientY,!!el.closest('.kpg,.pk,.cell,.seg,.shtabs,.steps,.stepbar,.nav'))},{passive:true,capture:true});
}catch(e){}})();

/* ===== Duelo: video solo del anfitrión · planilla 0,5 · borradores · nombres en el chat ===== */
function duC(u){let h=0;for(const c of String(u))h=(h*31+c.charCodeAt(0))>>>0;return 'hsl('+(h%360)+',80%,62%)'}
const _vytH0=vytH;vytH=function(){let h=_vytH0.apply(this,arguments);try{if(duOn()){h+='<div class="mu" style="font-size:12px;margin:-4px 0 10px">🎬 El video va sincronizado: si alguien pausa, reanuda o adelanta, le pasa a todos.</div>'}}catch(e){}return h};
const drId=k=>String(k).replace(/[^a-z0-9|]/gi,'_').slice(0,120);
const drKeyNow=()=>bkey({free:!!S.libre,l:S.lg,temp:S.temp,a:S.bt.a,b:S.bt.b,lx:S.bt.lx});
function drToast(t){try{const el=document.createElement('div');el.style.cssText='position:fixed;left:50%;bottom:90px;transform:translateX(-50%);z-index:99999;background:var(--cd);color:var(--tx);border:1px solid var(--ac);border-radius:14px;padding:10px 16px;font:700 13px/1.3 inherit;box-shadow:var(--sh);max-width:86vw;text-align:center';el.textContent=t;document.body.appendChild(el);setTimeout(()=>el.remove(),3800)}catch(e){}}
const DR_TTL=36e5;
function drPurge(){const D=S.dr;if(!D)return false;let ch=false;Object.keys(D.m).forEach(k=>{const d=D.m[k];if(!d||!(Date.now()-(d.ts||0)<=DR_TTL)){delete D.m[k];ch=true}});if(ch)drStore();return ch}
function drMap(){if(!S.me)return {};if(!S.dr||S.dr.uid!==S.me.uid){let m={};try{m=JSON.parse(localStorage.getItem('vfms_dr_'+S.me.uid)||'{}')||{}}catch(e){}S.dr={uid:S.me.uid,m,sync:0};drSync()}drPurge();return S.dr.m}
async function drSync(){const D=S.dr;if(!D||D.sync||!FB||!S.me)return;D.sync=1;try{const fm=FB.fm,sn=await fm.getDoc(fm.doc(FB.db,'users',D.uid)),r=(sn.exists()&&sn.data().drafts)||{};let ch=false;Object.keys(r).forEach(k=>{if(r[k]&&(!D.m[k]||(r[k].ts||0)>(D.m[k].ts||0))){D.m[k]=r[k];ch=true}});if(ch){drPurge();drStore(true);R()}}catch(e){}}
function drStore(localOnly){const D=S.dr;if(!D)return;try{localStorage.setItem('vfms_dr_'+D.uid,JSON.stringify(D.m))}catch(e){}if(localOnly)return;try{FB.fm.updateDoc(FB.fm.doc(FB.db,'users',D.uid),{drafts:D.m}).catch(()=>{})}catch(e){}}
const drList=()=>Object.values(drMap()).sort((x,y)=>(y.ts||0)-(x.ts||0));
function saveDraft(){if(!S.me)return openAuth('create');if(!S.bt||S.fmt!=='actual'||!hasScores()||S.duelOn)return;const m=drMap(),k=drKeyNow();
 m[drId(k)]={k,l:S.lg,free:!!S.libre,temp:S.temp||'2026',a:S.bt.a,b:S.bt.b,j:S.bt.j||'',y:S.bt.y||null,sc:JSON.stringify(S.sc),rep:S.rep||null,hf:S.hf?1:0,dif:S.dif||null,first:S.first||0,fmt:'actual',ri:S.ri||0,pi:S.pi||0,ts:Date.now()};
 drStore();S.drOn=false;drToast('Votación guardada ⏸ Tienes 1 hora para retomarla desde Inicio o abriendo esa batalla');go('home')}
function drApply(){S.drOn=false;if(S.v!=='vote'||S.editId||S.duelOn||!S.me||!S.bt)return;const k=drKeyNow(),d=drMap()[drId(k)];if(!d||d.k!==k)return;
 let sc;try{sc=JSON.parse(d.sc)}catch(e){return}if(!Array.isArray(sc)||!sc[0])return;
 const l=curL();
 if(d.fmt==='antigua'){
  const rds=fmtRounds('antigua',l);let n=rds.length;
  if(d.rep==='voted'&&sc.length===n+1){rds.push(REP);n++}
  if(sc.length!==n||!rds.every((rd,i)=>sc[i]&&sc[i][0]&&sc[i][1]&&sc[i][0].length===szOf(rd)&&sc[i][1].length===szOf(rd)))return;
  S.fmt='antigua';S.hf=0;S.rounds=rds}
 else{
  {const _n=(fmtRounds('actual',l),ACT.length);if(sc[0][0].length!==_n)return}
  S.fmt='actual';S.hf=d.hf?1:0;S.rounds=fmtRounds('actual',l);if(d.rep==='voted'&&sc[1]&&sc[1][0])S.rounds.push(sc[1][0].length===1?REPA:REPA6)}
 S.sc=sc;S.rep=d.rep||null;S.dif=d.dif||S.dif;S.first=d.first||0;S.firstSet=true;
 S.ri=Math.max(0,Math.min(S.rounds.length-1,d.ri|0));S.pi=Math.max(0,d.pi|0);
 if(S.fmt!=='actual'&&S.rounds[S.ri]&&S.pi>=S.rounds[S.ri].p.length)S.pi=0;
 S.sheet=null;S.selA=null;S.selB=null;S.drOn=true;S.drDone=null;VKEY=null;R();drToast('Retomaste tu votación donde la dejaste ▶')}
function drDiscard(){if(!confirm('¿Descartar lo que llevabas y empezar de cero?'))return;const m=drMap();delete m[drId(drKeyNow())];drStore();S.drOn=false;start(S.bt)}
function drResume(i){const d=drList()[i];if(!d)return;S.lg=d.l;S.err='';start({a:d.a,b:d.b,j:d.j,y:d.y,libre:!!d.free,temp:d.temp,first:d.first})}
const _start0=start;start=function(b){S.drDone=null;_start0(b);try{drApply()}catch(e){}};
const _pv0=pushVote;pushVote=async function(v){await _pv0(v);try{if(S.last===v){const m=drMap(),i=drId(bkey(v));S.drDone=i;if(m[i]){delete m[i];drStore()}}}catch(e){}};
const _rm0=refreshMine;refreshMine=async function(){await _rm0.apply(this,arguments);try{S.dr=null;drMap()}catch(e){}};
const _homeV5=homeV;homeV=function(){let h=_homeV5();try{const ks=S.me?drList():[];if(ks.length){const mk='<div class="sec"><span>Ligas</span>',card=(d,i)=>{const l=L.find(x=>x.i===d.l);let sc=[];try{sc=JSON.parse(d.sc)}catch(e){}const t=[].concat(...sc.map(rd=>[].concat((rd&&rd[0])||[],(rd&&rd[1])||[]))),fl=t.filter(x=>x!=null).length,mn=Math.max(1,Math.ceil((DR_TTL-(Date.now()-(d.ts||0)))/6e4));return `<button class="card nxr" onclick="drResume(${i})">${l?logo(l,40):''}<span style="flex:1;min-width:0;text-align:left"><b style="display:block">${esc(d.a)} vs ${esc(d.b)}</b><span class="mu" style="font-size:12.5px">${d.free?'Batalla libre':esc(l?l.n:'')} · ${fl} de ${t.length} casillas · te quedan ${mn} min</span></span><span class="nxc">›</span></button>`},blk='<div class="sec"><span>⏸ Votaciones a medias</span><span>'+ks.length+'</span></div><div class="nxl hs">'+ks.map(card).join('')+'</div>';h=h.includes(mk)?h.replace(mk,blk+mk):blk+h}}catch(e){}return h};

/* ===== Video: latido del anfitrión (mantiene a todos juntos) ===== */
setInterval(()=>{const D=S.dul;if(!D||!D.live||D.role!=='host'||D.ls!==1||!D.lts)return;duPub('play',D.lt+(Date.now()-D.lts)/1000,{hb:1})},4000);

/* ===== Voz del duelo con varias personas (malla WebRTC: cada par se conecta entre sí) ===== */
V.peers={};V.selfT=null;
const vcPk=(a,b)=>a<b?a+'_'+b:b+'_'+a;
function vcPeer(u){return V.peers[u]||(V.peers[u]={pc:null,sid:null,out:[],outT:null,iceN:0,gotAns:false,t:0,st:'',audio:null,sp:false,spT:null,busy:false,done:new Set()})}
function vcClosePeer(u){const p=V.peers[u];if(!p)return;if(p.pc){try{p.pc.ontrack=p.pc.onicecandidate=p.pc.onconnectionstatechange=null;p.pc.close()}catch(e){}p.pc=null}clearInterval(p.spT);clearTimeout(p.outT);p.sp=false;p.out=[];p.iceN=0;p.gotAns=false;p.sid=null;p.st='';if(p.audio){p.audio.srcObject=null;try{p.audio.remove()}catch(e){}p.audio=null}}
function vcClosePc(){Object.keys(V.peers).forEach(vcClosePeer);V.peers={};clearInterval(V.selfT);V.selfT=null;V.speaking=false;vcSpk()}
function vcWatch2(stream,cb){try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return null;V.ac=V.ac||new AC();if(V.ac.state==='suspended')V.ac.resume().catch(()=>{});const an=V.ac.createAnalyser();an.fftSize=256;V.ac.createMediaStreamSource(stream).connect(an);const buf=new Uint8Array(an.frequencyBinCount);return setInterval(()=>{an.getByteFrequencyData(buf);let m=0;for(let i=0;i<buf.length;i++)m+=buf[i];cb(m/buf.length>14)},200)}catch(e){return null}}
function vcNewPc(u,sid){const P=vcPeer(u);if(P.pc){try{P.pc.close()}catch(e){}P.pc=null}P.out=[];P.iceN=0;P.gotAns=false;const pc=new RTCPeerConnection({iceServers:DU_ICE});P.pc=pc;P.sid=sid;P.st='conectando';
 V.stream.getTracks().forEach(t=>pc.addTrack(t,V.stream));
 pc.onicecandidate=e=>{if(e.candidate){P.out.push(JSON.stringify(e.candidate));clearTimeout(P.outT);P.outT=setTimeout(()=>vcFlushIce(u),120)}};
 pc.ontrack=e=>{if(!P.audio){const a=document.createElement('audio');a.autoplay=true;a.setAttribute('playsinline','');a.style.display='none';document.body.appendChild(a);P.audio=a}const st=e.streams[0];P.audio.srcObject=st;P.audio.muted=!V.spk;P.audio.play().then(()=>{V.needTap=false;voiceUI()}).catch(()=>{V.needTap=true;voiceUI()});clearInterval(P.spT);P.spT=vcWatch2(st,s=>{if(s!==P.sp){P.sp=s;voiceUI()}})};
 pc.onconnectionstatechange=()=>{const c=pc.connectionState;if(c==='connected')V.err='';P.st=c==='connected'?'conectado':((c==='failed'||c==='disconnected')?'reconectando':'conectando');voiceUI();
  if(c==='failed')setTimeout(()=>{if(P.pc===pc&&pc.connectionState==='failed')vcRestartPeer(u)},1500);
  else if(c==='disconnected')setTimeout(()=>{if(P.pc===pc&&pc.connectionState!=='connected')vcRestartPeer(u)},6000)};
 return pc}
function vcRestartPeer(u){if(!V.joined||!S.me)return;vcClosePeer(u);const P=V.peers[u];if(P)P.t=0;if(S.me.uid>u)vcPub({['vc.'+S.me.uid+'.t']:Date.now()});duVoiceSync()}
function vcRestart(){Object.keys(V.peers).forEach(vcRestartPeer)}
async function vcFlushIce(u){const P=V.peers[u];if(!P||!P.out.length||!S.me)return;const c=P.out.splice(0),me=S.me.uid,pk=vcPk(me,u),au=FB.fm.arrayUnion;
 const val=au?au(...c):[...((((vcDoc()||{}).ice2||{})[pk]||{})[me]||[]),...c];await vcPub({['ice2.'+pk+'.'+me]:val})}
function vcDrainIce(){const d=vcDoc();if(!d||!S.me)return;Object.keys(V.peers).forEach(u=>{const P=V.peers[u];if(!P||!P.pc||!P.pc.remoteDescription)return;const arr=(((d.ice2||{})[vcPk(S.me.uid,u)])||{})[u]||[];while(P.iceN<arr.length){const c=arr[P.iceN++];try{P.pc.addIceCandidate(JSON.parse(c)).catch(()=>{})}catch(e){}}})}
async function vcPair(d,me,u,pv){const P=vcPeer(u),pk=vcPk(me,u),r=(d.rtc2||{})[pk]||{};if(P.busy)return;
 if(me<u){
  if(!P.pc||P.t!==pv.t){P.busy=true;try{P.t=pv.t;const sid=String(Date.now()),pc=vcNewPc(u,sid);let o=await pc.createOffer();o={type:o.type,sdp:vcOpus(o.sdp)};await pc.setLocalDescription(o);await vcPub({['rtc2.'+pk]:{sid,offer:o},['ice2.'+pk+'.'+me]:[],['ice2.'+pk+'.'+u]:[]})}catch(e){V.err='No se pudo conectar la voz.';vcClosePeer(u)}P.busy=false;setTimeout(duVoiceSync,300)}
  else if(r.sid===P.sid&&r.answer&&!P.gotAns&&P.pc.signalingState==='have-local-offer'){P.gotAns=true;try{await P.pc.setRemoteDescription(r.answer)}catch(e){}}
 }else if(r.sid&&r.offer&&!P.done.has(r.sid)){
  P.busy=true;P.done.add(r.sid);try{const pc=vcNewPc(u,r.sid);await pc.setRemoteDescription(r.offer);let a=await pc.createAnswer();a={type:a.type,sdp:vcOpus(a.sdp)};await pc.setLocalDescription(a);await vcPub({['rtc2.'+pk+'.answer']:a})}catch(e){V.err='No se pudo conectar la voz.';vcClosePeer(u)}P.busy=false;setTimeout(duVoiceSync,300)}}
async function duVoiceSync(){const D=S.dul,d=D&&D.d;if(!V.joined||!d||!S.me||!V.stream)return;const me=S.me.uid,pls=duPlayers(d).filter(p=>p.uid!==me),ids=new Set(pls.map(p=>p.uid));
 Object.keys(V.peers).forEach(u=>{if(!ids.has(u)||!(d.vc&&d.vc[u]&&d.vc[u].on)){vcClosePeer(u);delete V.peers[u]}});
 for(const p of pls){const pv=d.vc&&d.vc[p.uid];if(pv&&pv.on)await vcPair(d,me,p.uid,pv)}
 vcDrainIce()}
function vcPeersOn(){const d=vcDoc(),me=S.me&&S.me.uid;return d?duPlayers(d).filter(p=>p.uid!==me&&d.vc&&d.vc[p.uid]&&d.vc[p.uid].on):[]}
function vcFriendLine(){const d=vcDoc(),me=S.me&&S.me.uid;if(!d||!me)return '';if(duPlayers(d).length<2)return 'Estás solo en la sala.';const on=vcPeersOn();if(!on.length)return 'Nadie más activó la voz todavía.';
 const bad=on.filter(p=>{const P=V.peers[p.uid];return !P||P.st!=='conectado'});if(bad.length===on.length)return '⏳ Conectando con '+on.map(p=>'@'+esc(p.n)).join(', ')+'…';
 const sp=on.filter(p=>{const P=V.peers[p.uid];return P&&P.sp});if(sp.length)return '🎙️ Habla: '+sp.map(p=>'@'+esc(p.n)).join(', ');
 return '🔊 En voz: '+on.map(p=>'@'+esc(p.n)).join(', ')+(bad.length?' · conectando '+bad.length+'…':'')}
function voiceSpk(){V.spk=!V.spk;Object.values(V.peers).forEach(P=>{if(P.audio)P.audio.muted=!V.spk});voiceUI()}
function voiceTap(){Object.values(V.peers).forEach(P=>{if(P.audio)P.audio.play().then(()=>{V.needTap=false;voiceUI()}).catch(()=>{})});if(V.ac&&V.ac.state==='suspended')V.ac.resume().catch(()=>{})}
function vcSpk(){const D=S.dul,d=D&&D.d;let el=document.getElementById('duspk');const pls=d?duPlayers(d):[],me=S.me&&S.me.uid;
 const on=pls.filter(p=>d.vc&&d.vc[p.uid]&&d.vc[p.uid].on),show=!!(d&&d.st!=='done'&&me&&pls.length>2&&on.length&&(S.v==='duel'||S.v==='vote'||S.v==='res'));
 if(!show){if(el)el.hidden=true;return}
 if(!el){el=document.createElement('div');el.id='duspk';el.className='duspk';document.body.appendChild(el)}
 const h=on.map(p=>{const pv=d.vc[p.uid],sp=p.uid===me?(V.joined&&V.speaking):!!(V.peers[p.uid]&&V.peers[p.uid].sp);return `<div class="dsp${sp?' on':''}${pv.mic?'':' off'}"><span class="dsa" style="--c:${duC(p.uid)}">${avX(p.uid,p.n,'')}</span><b>${esc(p.uid===me?'Tú':p.n)}</b></div>`}).join('');
 if(el._h!==h){el.innerHTML=h;el._h=h}el.hidden=false}
function voiceUI(){const el=document.getElementById('duch');
 if(V.joined&&V.stream&&!V.selfT)V.selfT=vcWatch2(V.stream,s=>{if(V.speaking!==s){V.speaking=s;vcSpk()}});
 if(el){const box=el.querySelector('#duchvc');if(box){const on=vcPeersOn();let h;
  if(!V.joined)h=`<button class="duv-join" onclick="voiceJoin()">🎙️ Activar voz</button>${V.err?`<div class="duv-err">${esc(V.err)}</div>`:`<div class="duv-sub">Tu micrófono empieza apagado. Usa audífonos para evitar eco.${on.length?' Ya están en la voz: '+on.map(p=>'@'+esc(p.n)).join(', ')+'.':''}</div>`}`;
  else h=`<div class="duv-row"><button class="duv-mic${V.mic?' on':''}" onclick="voiceMic()">${V.mic?'🔴 Micrófono ENCENDIDO':'🎙️ Micrófono apagado'}</button><button class="duv-sp${V.spk?'':' off'}" onclick="voiceSpk()" aria-label="Sonido">${V.spk?'🔊':'🔇'}</button><button class="duv-x" onclick="voiceStop()">Salir</button></div><div class="duv-st">${vcFriendLine()}</div>${V.needTap?'<button class="duv-join" onclick="voiceTap()">Toca aquí para activar el audio</button>':''}${V.err?`<div class="duv-err">${esc(V.err)}</div>`:''}`;
  if(box.dataset.h!==h){box.innerHTML=h;box.dataset.h=h}
  const mb=el.querySelector('#duchm');if(mb){mb.hidden=!V.joined;mb.className='duch-mb'+(V.mic?' on':'');mb.textContent=V.mic?'🔴':'🎙️';mb.setAttribute('aria-label',V.mic?'Apagar micrófono':'Encender micrófono')}}}
 vcSpk()}

/* ===== Duelos: traspaso de anfitrión · invitar a varios · reconexión · avisos y límite · reacciones · más orden ===== */
const duLsKey=()=>'vfms_durj_'+(S.me?S.me.uid:'');
const _duSub9=duSub;duSub=function(c,r){_duSub9(c,r);try{localStorage.setItem(duLsKey(),c)}catch(e){}};
const _duEnd9=duEnd;duEnd=function(m){if(!/conexi/.test(m||''))try{localStorage.removeItem(duLsKey())}catch(e){}_duEnd9(m)};
/* 1) Si el anfitrión sale, el mando pasa al siguiente jugador (la sala solo se cierra si queda solo) */
async function duLeave(){const D=S.dul;if(!D)return;if(D.live&&!confirm('¿Salir del duelo?'))return;const me=S.me.uid,d=D.d;
 try{const rest=d?duPlayers(d).filter(p=>p.uid!==me):[];let up;
  if(D.role==='host'){if(rest.length){const nx=rest[0];up={host:nx.uid,hu:nx.n,['pl.'+nx.uid]:null,['sh.'+me]:false,['pv.'+me]:null,['vc.'+me]:null,['sv.'+me]:null};if(d.guest){up.guest=null;up.gu=''}}else up={st:'done'}}
  else{up={['pl.'+me]:null,['sh.'+me]:false,['pv.'+me]:null,['vc.'+me]:null};if(d&&d.guest===me){up.guest=null;up.gu=''}}
  FB.fm.updateDoc(duRef(D.code),up).catch(()=>{})}catch(e){}duEnd('')}
/* 3) Invitar a varios a la vez + enlace de WhatsApp */
S.diSel=S.diSel||{};
function diTog(u,on){S.diSel[u]=!!on;const b=document.getElementById('dimb');if(b){const n=Object.values(S.diSel).filter(Boolean).length;b.disabled=!n;b.textContent=n?'Invitar a '+n+' seleccionado'+(n>1?'s':''):'Selecciona amigos'}}
async function diMulti(){const ids=Object.keys(S.diSel).filter(u=>S.diSel[u]);S.diSel={};for(const u of ids)await diInvite(u)}
function duWa(){const D=S.dul;if(!D)return;const t='⚔️ Te invito a un duelo en VotaFMS. Entra a «Duelo con amigo» → «Tengo un código» y escribe: '+D.code+'\n'+location.href.split('#')[0];window.open('https://wa.me/?text='+encodeURIComponent(t),'_blank')}
diPanel=function(){const D=S.dul;if(!D||D.live||D.role!=='host'||!D.d||duPlayers(D.d).length>=DU_MAX||!S.me)return '';
 const me=S.me.uid,now=Date.now(),inRoom=new Set(duPlayers(D.d).map(x=>x.uid));
 const acc=(S.fr||[]).filter(f=>f.status==='accepted').map(f=>f.from===me?{uid:f.to,u:f.toName}:{uid:f.from,u:f.fromName}).filter(o=>!inRoom.has(o.uid));
 const on=o=>{const i=presInfo(o.uid);return i&&i.on?1:0};acc.sort((a,b)=>on(b)-on(a)||String(a.u).localeCompare(String(b.u)));
 const rows=acc.length?acc.map(o=>{const sent=(S.diSent[o.uid]||0)>now;
  return `<label class="frow" style="cursor:pointer"><span style="display:flex;align-items:center;gap:8px;min-width:0"><input type="checkbox" ${S.diSel[o.uid]?'checked':''} ${sent?'disabled':''} onchange="diTog('${esc(o.uid)}',this.checked)">${withDot(o.uid,avX(o.uid,o.u))}<span style="text-align:left;min-width:0">@${esc(o.u)}${presLine(o.uid)}</span></span>${sent?'<span class="fbtn sent">Enviada…</span>':''}</label>`}).join(''):'<div class="mu">Todavía no tienes amigos agregados. Pásale el código a quien quieras que entre.</div>';
 const n=Object.values(S.diSel).filter(Boolean).length;
 return `<div class="du-sec">Invitar amigos</div><div class="card" style="padding:6px 16px;max-height:240px;overflow:auto">${rows}</div><div class="durow"><button class="btn" id="dimb" style="margin:0;flex:2" ${n?'':'disabled'} onclick="diMulti()">${n?'Invitar a '+n+' seleccionado'+(n>1?'s':''):'Selecciona amigos'}</button><button class="btn s" style="margin:0;flex:1" onclick="duWa()">💬 WhatsApp</button></div><div class="mu" style="font-size:12px;margin:6px 2px 12px">A tus amigos les sale un aviso arriba por 10 segundos, sin código.</div>`};
/* 4) Reconexión: si se cayó el internet o cerraste la app, vuelves a tu sala */
function rjHide(){const e=document.getElementById('durj');if(e)e.remove()}
async function duRjCheck(){if(!S.me||!FB||S.dul)return rjHide();let c='';try{c=localStorage.getItem(duLsKey())||''}catch(e){}if(c.length!==6)return rjHide();
 try{const sn=await FB.fm.getDoc(duRef(c));if(S.dul)return;const d=sn.exists()&&sn.data();if(!d||d.st==='done'||!duPlayers(d).some(p=>p.uid===S.me.uid)){try{localStorage.removeItem(duLsKey())}catch(e){}return rjHide()}
  if(document.getElementById('durj'))return;const e=document.createElement('div');e.id='durj';e.innerHTML='<span>⚔️ Tu duelo sigue abierto · '+c+'</span><button onclick="duRj(\''+c+'\')">Volver</button><button class="x" onclick="try{localStorage.removeItem(duLsKey())}catch(e){}rjHide()">✕</button>';document.body.appendChild(e)}catch(e){}}
async function duRj(c){rjHide();S.duc=S.duc||{mode:'liga',lg:'es',temp:'',ji:'',bi:'',a:'',b:'',y:'',fmt:'actual',tp:'auto',sel:null,code:''};S.duc.code=c;B.getLinks().then(l=>{S.links=l}).catch(()=>{});await duJoin();if(!S.dul){S.duv='join';go('duel')}}
{const _w9=watchDuelInv;watchDuelInv=function(){_w9();duRjCheck()}}
setInterval(duRjCheck,20000);window.addEventListener('online',()=>setTimeout(duRjCheck,800));
/* Mensajes especiales por el mismo chat de la sala (sin campos nuevos en Firestore) */
function duPush(m){const D=S.dul;if(!D||!D.d||!S.me)return;const now=Date.now(),me=S.me.uid;m={id:now.toString(36)+Math.random().toString(36).slice(2,5),ts:now,n:S.me.u,...m};
 const arr=[...((D.d.ch||{})[me]||[]).filter(x=>x.k!=='react'||now-x.ts<15000).slice(-59),m];D.d.ch=D.d.ch||{};D.d.ch[me]=arr;D.chatSig='';duChatSync();FB.fm.updateDoc(duRef(D.code),{['ch.'+me]:arr}).catch(()=>{})}
const _duMsgs9=duMsgs;duMsgs=function(){return _duMsgs9().filter(m=>m.k!=='react')};
/* 5) Avisar a los que faltan + límite de tiempo (lo pone el anfitrión) */
function duNudge(){const D=S.dul,d=D&&D.d;if(!d)return;const rd=d.rd||1,m=duPlayers(d).filter(p=>p.uid!==S.me.uid&&!(d.sv&&d.sv[p.uid]===rd));if(!m.length)return;
 duPush({k:'nudge',to:m.map(p=>p.uid),t:'🔔 Faltan por votar: '+m.map(p=>'@'+p.n).join(', ')});drToast('Aviso enviado')}
async function duLim(){const D=S.dul;if(!D||D.role!=='host')return;const v=prompt('¿Cuántos minutos para votar esta batalla? (déjalo vacío para quitar el límite)','3');if(v===null)return;const m=parseFloat(String(v).replace(',','.'));
 try{await FB.fm.updateDoc(duRef(D.code),{lim:(m>0&&m<=60)?{end:Date.now()+Math.round(m*60000),rd:D.d.rd||1}:null})}catch(e){drToast('No se pudo poner el límite')}}
const _duBH9=duBarH;duBarH=function(){const h=_duBH9(),D=S.dul;if(!h||!D||!D.d||!S.me)return h;const d=D.d,host=d.host===S.me.uid,rd=d.rd||1,lim=d.lim&&d.lim.rd===rd?d.lim:null,
 miss=duPlayers(d).filter(p=>p.uid!==S.me.uid&&!(d.sv&&d.sv[p.uid]===rd));
 let x='<div class="durow">'+(lim?'<span class="pill next" id="dulim" data-e="'+lim.end+'">⏱</span>':'');
 if(host)x+='<button class="dut" '+(miss.length?'':'disabled')+' onclick="duNudge()">🔔 Falta'+(miss.length>1?'n':'')+' '+miss.length+'</button><button class="dut" onclick="duLim()">⏱ '+(lim?'Cambiar':'Límite')+'</button>';
 return h.replace(/<\/div>$/,x+'</div></div>')};
setInterval(()=>{const e=document.getElementById('dulim');if(!e)return;const s=Math.max(0,Math.round((+e.dataset.e-Date.now())/1000));e.textContent=s?'⏱ '+Math.floor(s/60)+':'+String(s%60).padStart(2,'0'):'⏰ Se acabó el tiempo';if(!s&&S.dul&&S.dul.tz!==e.dataset.e){S.dul.tz=e.dataset.e;try{SFX.notif()}catch(x){}}},1000);
/* 6) Reacciones rápidas con emojis (flotan en la pantalla de todos) */
const RX=['🔥','👏','🤯','😂','😴','👎'];
function duReact(e){const D=S.dul;if(!D||!S.me)return;const n=Date.now();if(n-(D.rxT||0)<700)return;D.rxT=n;duPush({k:'react',t:e});duFloat(e,S.me.u)}
function duFloat(e,n){const el=document.createElement('div');el.className='durx';el.style.left=(8+Math.random()*78)+'%';el.innerHTML='<b>'+e+'</b><small>@'+esc(n)+'</small>';document.body.appendChild(el);setTimeout(()=>el.remove(),2600)}
function duFx(){const D=S.dul;if(!D||!D.d||!S.me)return;const ch=D.d.ch||{},me=S.me.uid,first=!D.fx;D.fx=D.fx||new Set();
 Object.keys(ch).forEach(u=>(ch[u]||[]).forEach(m=>{if(!m.id||D.fx.has(m.id))return;D.fx.add(m.id);if(first||u===me)return;
  if(m.k==='react')duFloat(m.t,m.n||'');else if(m.k==='nudge'&&(m.to||[]).includes(me)){drToast('🔔 @'+(m.n||'')+' te avisa: ¡falta tu voto!');try{SFX.notif();navigator.vibrate&&navigator.vibrate(120)}catch(e){}}}))}
const _duCS9=duChatSync;duChatSync=function(){_duCS9();try{duFx()}catch(e){}};
const _duCE9=duChatEl;duChatEl=function(){const el=_duCE9();if(!el.querySelector('#durxb')){el.querySelector('.duch-r').insertAdjacentHTML('afterbegin','<div class="durx-t" id="durxt" hidden>'+RX.map(e=>'<button onclick="duReact(\''+e+'\')">'+e+'</button>').join('')+'</div><button class="duch-b" id="durxb" onclick="var t=document.getElementById(\'durxt\');t.hidden=!t.hidden" aria-label="Reacciones">😀</button>')}return el};
/* Más orden: lo secundario va en bloques que se abren, las funciones son las mismas */
{const _duV9=duelV;duelV=function(){let h=_duV9();
 h=h.replace(/<div class="du-sec">Cómo funciona<\/div>(<div class="card du-steps">(?:<div class="du-step">[\s\S]*?<\/span><\/div>){3}<\/div>)/,(m,a)=>'<details class="duadv"><summary>¿Cómo funciona?</summary>'+a+'</details>');
 h=h.replace(/(<div class="du-sec"><i>3<\/i>Video<\/div>[\s\S]*?)(<div class="du-acts">)/,(m,a,b)=>'<details class="duadv" '+(S.duAdv?'open':'')+' ontoggle="S.duAdv=this.open"><summary>Más opciones · video y planilla</summary>'+a+'</details>'+b);
 h=h.replace(/<div class="du-sec">(Tu color de planilla · [^<]*)<\/div>(<div class="lpick">[\s\S]*?<\/div>)(?=<div class="du-acts">)/,(m,t,a)=>'<details class="duadv" '+(S.duCl?'open':'')+' ontoggle="S.duCl=this.open"><summary>'+t+'</summary>'+a+'</details>');
 return h.replace('Copiar código</button>','Copiar código</button> <button class="btn s sm" onclick="duWa()">💬 WhatsApp</button>')}}
{const st=document.createElement('style');st.textContent='.durow{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:10px 0 0}.durow .dut{margin:0;width:auto;flex:1}.durx{position:fixed;bottom:90px;z-index:99998;pointer-events:none;text-align:center;animation:durxu 2.6s ease-out forwards}.durx b{display:block;font-size:44px;line-height:1}.durx small{font:700 11px inherit;background:var(--cd);border-radius:8px;padding:1px 6px}@keyframes durxu{0%{opacity:0;transform:translateY(0) scale(.5)}15%{opacity:1;transform:translateY(-30px) scale(1.2)}100%{opacity:0;transform:translateY(-260px) scale(1)}}.durx-t{display:flex;gap:4px;background:var(--cd);border:1px solid var(--bd);border-radius:22px;padding:4px 6px;margin-bottom:6px}.durx-t button{background:none;border:0;font-size:24px;padding:4px;cursor:pointer}.durx-t[hidden]{display:none}#durj{position:fixed;left:50%;top:10px;transform:translateX(-50%);z-index:99997;display:flex;gap:8px;align-items:center;background:var(--cd);color:var(--tx);border:1px solid var(--ac);border-radius:16px;padding:8px 12px;font:700 13px inherit;box-shadow:var(--sh);max-width:92vw}#durj button{border:0;border-radius:10px;padding:6px 12px;font:800 13px inherit;background:var(--ac);color:#fff;cursor:pointer}#durj .x{background:none;color:var(--mu);padding:6px}details.duadv{margin:12px 0}details.duadv>summary{cursor:pointer;font-weight:800;padding:12px 14px;background:var(--bg2);border:1px solid var(--bd);border-radius:14px;list-style:none}details.duadv[open]>summary{margin-bottom:10px}';document.head.appendChild(st)}

/* ===== Álbum de freestylers: sobre misterioso en la tienda, cartas por temporada y animación de apertura ===== */
const ALB_IMG=["img/alb_base_00.jpg", "img/alb_base_01.jpg", "img/alb_base_02.jpg", "img/alb_base_03.jpg", "img/alb_base_04.jpg", "img/alb_base_05.jpg", "img/alb_base_06.jpg", "img/alb_base_07.jpg", "img/alb_base_08.jpg", "img/alb_base_09.jpg"];
const ALB=[['chuty','Chuty','leg'],['arkano','Arkano','rar'],['bta','BTA','com'],['blon','Blon','com'],['invert','Invert','rar'],['zasko','Zasko','epi'],['errece','Errece','rar'],['hander','Hander','com'],['mrego','Mr Ego','com'],['skone','Skone','epi']].map((x,i)=>({id:'es17_'+x[0],n:x[1],r:x[2],y:2017,lg:'es',img:ALB_IMG[i]}));
const ALB_IMG18=["img/alb_18_00.jpg","img/alb_18_01.jpg","img/alb_18_02.jpg","img/alb_18_03.jpg","img/alb_18_04.jpg","img/alb_18_05.jpg","img/alb_18_06.jpg","img/alb_18_07.jpg","img/alb_18_08.jpg","img/alb_18_09.jpg"];
ALB.push(...[['cacha','Cacha','rar'],['dani','Dani','leg'],['dtoke','Dtoke','rar'],['klan','Klan','com'],['wos','Wos','leg'],['papo','Papo','epi'],['replik','Replik','leg'],['trueno','Trueno','rar'],['mks','Mks','rar'],['stuart','Stuart','com']].map((x,i)=>({id:'ar18_'+x[0],n:x[1],r:x[2],y:2018,lg:'ar',img:ALB_IMG18[i]})));
const ALB_IMG18E=["img/alb_18e_00.jpg", "img/alb_18e_01.jpg", "img/alb_18e_02.jpg", "img/alb_18e_03.jpg", "img/alb_18e_04.jpg", "img/alb_18e_05.jpg", "img/alb_18e_06.jpg", "img/alb_18e_07.jpg", "img/alb_18e_08.jpg", "img/alb_18e_09.jpg"];
ALB.push(...[['arkano','Arkano','com'],['blon','Blon','rar'],['walls','Walls','leg'],['force','Force','com'],['chuty','Chuty','epi'],['skone','Skone','rar'],['errece','Errece','rar'],['bta','BTA','com'],['hander','Hander','com'],['zasko','Zasko','rar']].map((x,i)=>({id:'es18_'+x[0],n:x[1],r:x[2],y:2018,lg:'es',img:ALB_IMG18E[i]})));
const ALB_IMG19=["img/alb_19_00.jpg", "img/alb_19_01.jpg", "img/alb_19_02.jpg", "img/alb_19_03.jpg", "img/alb_19_04.jpg", "img/alb_19_05.jpg", "img/alb_19_06.jpg", "img/alb_19_07.jpg", "img/alb_19_08.jpg", "img/alb_19_09.jpg"];
ALB.push(...[['blon','Blon','rar'],['bnet','Bnet','leg'],['chuty','Chuty','epi'],['skone','Skone','rar'],['bta','BTA','rar'],['force','Force','com'],['walls','Walls','rar'],['errece','Errece','com'],['zasko','Zasko','epi'],['mrego','Mr Ego','com']].map((x,i)=>({id:'es19_'+x[0],n:x[1],r:x[2],y:2019,lg:'es',img:ALB_IMG19[i]})));
const ALB_IMG19A=["img/alb_19a_00.jpg", "img/alb_19a_01.jpg", "img/alb_19a_02.jpg", "img/alb_19a_03.jpg", "img/alb_19a_04.jpg", "img/alb_19a_05.jpg", "img/alb_19a_06.jpg", "img/alb_19a_07.jpg", "img/alb_19a_08.jpg", "img/alb_19a_09.jpg"];
ALB.push(...[['cacha','Cacha','epi'],['papo','Papo','epi'],['trueno','Trueno','leg'],['replik','Replik','rar'],['mks','Mks','epi'],['stuart','Stuart','epi'],['klan','Klan','com'],['dtoke','Dtoke','rar'],['nacho','Nacho','rar'],['sub','Sub','epi']].map((x,i)=>({id:'ar19_'+x[0],n:x[1],r:x[2],y:2019,lg:'ar',img:ALB_IMG19A[i]})));
const ALB_IMG19M=["img/alb_19m_00.jpg", "img/alb_19m_01.jpg", "img/alb_19m_02.jpg", "img/alb_19m_03.jpg", "img/alb_19m_04.jpg", "img/alb_19m_05.jpg", "img/alb_19m_06.jpg", "img/alb_19m_07.jpg", "img/alb_19m_08.jpg", "img/alb_19m_09.jpg"];
ALB.push(...[['aczino','Aczino','leg'],['jack','Jack Adrenalina','rar'],['jony','Jony Beltrán','epi'],['yoiker','Yoiker','com'],['lobo','Lobo Estepario','rar'],['mcklopedia','Mcklopedia','com'],['potencia','Potencia','com'],['rapder','Rapder','rar'],['rc','RC','rar'],['zticma','Zticma','com']].map((x,i)=>({id:'mx19_'+x[0],n:x[1],r:x[2],y:2019,lg:'mx',img:ALB_IMG19M[i]})));
const ALB_IMG19C=["img/alb_19c_00.jpg","img/alb_19c_01.jpg","img/alb_19c_02.jpg","img/alb_19c_03.jpg","img/alb_19c_04.jpg","img/alb_19c_05.jpg","img/alb_19c_06.jpg","img/alb_19c_07.jpg","img/alb_19c_08.jpg","img/alb_19c_09.jpg"];
ALB.push(...[['acertijo','Acertijo','epi'],['drose','Drose','epi'],['teorema','Teorema','leg'],['ricto','Ricto','epi'],['tomcrowley','Tom Crowley','com'],['pepegrillo','Pepe Grillo','com'],['stigma','Stigma','com'],['kaiser','Kaiser','rar'],['nitro','Nitro','com'],['elmenor','El Menor','rar']].map((x,i)=>({id:'cl19_'+x[0],n:x[1],r:x[2],y:2019,lg:'cl',img:ALB_IMG19C[i],x:x[0]==='teorema'?1:0})));
const ALB_IMG20=["img/alb_20_00.jpg", "img/alb_20_01.jpg", "img/alb_20_02.jpg", "img/alb_20_03.jpg", "img/alb_20_04.jpg", "img/alb_20_05.jpg", "img/alb_20_06.jpg", "img/alb_20_07.jpg", "img/alb_20_08.jpg", "img/alb_20_09.jpg"];
ALB.push(...[['gazir','Gazir','epi'],['bnet','Bnet','leg'],['sweetpain','Sweet Pain','epi'],['khan','Khan','com'],['errece','Errece','com'],['tirpa','Tirpa','rar'],['blon','Blon','com'],['mrego','Mr Ego','com'],['zasko','Zasko','rar'],['mnak','Mnak','rar']].map((x,i)=>({id:'es20_'+x[0],n:x[1],r:x[2],y:2020,lg:'es',img:ALB_IMG20[i]})));
const ALB_IMG20A=["img/alb_20a_00.jpg", "img/alb_20a_01.jpg", "img/alb_20a_02.jpg", "img/alb_20a_03.jpg", "img/alb_20a_04.jpg", "img/alb_20a_05.jpg", "img/alb_20a_06.jpg", "img/alb_20a_07.jpg", "img/alb_20a_08.jpg", "img/alb_20a_09.jpg"];
ALB.push(...[['stuart','Stuart','leg'],['papo','Papo','epi'],['cacha','Cacha','com'],['mks','Mks','com'],['dtoke','Dtoke','rar'],['mecha','Mecha','epi'],['wolf','Wolf','com'],['sub','Sub','com'],['nacho','Nacho','rar'],['klan','Klan','epi']].map((x,i)=>({id:'ar20_'+x[0],n:x[1],r:x[2],y:2020,lg:'ar',img:ALB_IMG20A[i]})));
const ALB_IMG20C=["img/alb_20c_00.jpg", "img/alb_20c_01.jpg", "img/alb_20c_02.jpg", "img/alb_20c_03.jpg", "img/alb_20c_04.jpg", "img/alb_20c_05.jpg", "img/alb_20c_06.jpg", "img/alb_20c_07.jpg", "img/alb_20c_08.jpg", "img/alb_20c_09.jpg"];
ALB.push(...[["acertijo", "Acertijo", "rar"], ["elmenor", "El Menor", "com"], ["esezeta", "Esezeta", "com"], ["jokker", "Jokker", "com"], ["joqqer", "Joqqer", "rar"], ["nitro", "Nitro", "epi"], ["pepegrillo", "Pepe Grillo", "epi"], ["ricto", "Ricto", "leg"], ["teorema", "Teorema", "com"], ["tomcrowley", "Tom Crowley", "com"]].map((x,i)=>({id:'cl20_'+x[0],n:x[1],r:x[2],y:2020,lg:'cl',img:ALB_IMG20C[i]})));
const ALB_IMG20M=["img/alb_20m_00.jpg", "img/alb_20m_01.jpg", "img/alb_20m_02.jpg", "img/alb_20m_03.jpg", "img/alb_20m_04.jpg", "img/alb_20m_05.jpg", "img/alb_20m_06.jpg", "img/alb_20m_07.jpg", "img/alb_20m_08.jpg", "img/alb_20m_09.jpg"];
ALB.push(...[["bone", "B-one", "com"], ["garza", "Garza", "com"], ["jonybeltran", "Jony Beltrán", "rar"], ["loboestepario", "Lobo Estepario", "epi"], ["potencia", "Potencia", "com"], ["rapder", "Rapder", "leg"], ["rc", "RC", "epi"], ["skiper", "Skiper", "rar"], ["yoiker", "Yoiker", "rar"], ["zticma", "Zticma", "com"]].map((x,i)=>({id:'mx20_'+x[0],n:x[1],r:x[2],y:2020,lg:'mx',img:ALB_IMG20M[i]})));
const ALB_IMG20P=["img/alb_20p_00.jpg", "img/alb_20p_01.jpg", "img/alb_20p_02.jpg", "img/alb_20p_03.jpg", "img/alb_20p_04.jpg", "img/alb_20p_05.jpg", "img/alb_20p_06.jpg", "img/alb_20p_07.jpg", "img/alb_20p_08.jpg", "img/alb_20p_09.jpg"];
ALB.push(...[["choque", "Choque", "com"], ["jaze", "Jaze", "leg"], ["jota", "Jota", "rar"], ["litzen", "Litzen", "com"], ["nekroos", "Nekroos", "epi"], ["newera", "New Era", "com"], ["ramset", "Ramset", "com"], ["skill", "Skill", "epi"], ["stick", "Stick", "rar"], ["strike", "Strike", "rar"]].map((x,i)=>({id:'pe20_'+x[0],n:x[1],r:x[2],y:2020,lg:'pe',img:ALB_IMG20P[i]})));
const ALBP=ALB.filter(c=>!c.x);
const ALB_RAR={com:['Común','#9aa4b2'],rar:['Raro','#3b82f6'],epi:['Épico','#a855f7'],leg:['Legendario','#f5b301']};
let ALB_P=200;const ALB_P0=200;
const ALB_SELL={com:50,rar:100,epi:250,leg:500};const ALB_SELL0={com:50,rar:100,epi:250,leg:500};
const ALB_ST={com:1,rar:2,epi:3,leg:4};
const albOwn=()=>{const a=shopS().alb;if(!a||typeof a!=='object')return {};if(!a.es17_walls)return a;const r={...a},w=r.es17_walls;delete r.es17_walls;r.es17_bta=(r.es17_bta||0)+w;return r};
function albFix(){const s=shopS();if(!S.me||S.albFixed||!s.alb||!s.alb.es17_walls)return;S.albFixed=true;setTimeout(()=>{shopSave({...shopS(),alb:albOwn()},'No se pudo actualizar tu álbum.')},300)}
const albFms=c=>((L.find(x=>x.i===c.lg)||{}).n||'FMS')+' '+c.y;
/* Color de la carta: sin color propio (o con el color suelto viejo de su liga) usa el degradado original de la liga, igual que las cartas 2017-2020 */
function albCols(c,l){const d=accentOf(l),k=String(c.col||'').toLowerCase(),k2=String(c.col2||'').toLowerCase(),hx=/^#[0-9a-f]{6}$/i,own=[d[0].toLowerCase(),d[1].toLowerCase()];
 if(!hx.test(k)||(own.includes(k)&&(!hx.test(k2)||own.includes(k2))))return d;return [c.col,hx.test(k2)?c.col2:c.col]}
function albCard(c,n,o){o=o||{};const l=L.find(x=>x.i===c.lg)||{c:'#e53935',c2:'#b71c1c',i:''},[a,b]=albCols(c,l);
 const lgi=LOGO[c.lg]?`<img class="alk-lgi" src="${LOGO[c.lg]}" alt="">`:'';
 if(o.locked)return `<div class="alk lock" style="--c1:${a};--c2:${b}"><div class="alk-in"><div class="alk-ph"><span class="alk-q">?</span></div><div class="alk-nm"><b>???</b><span>${c.y}</span></div></div></div>`;
 const [rn,rc]=ALB_RAR[c.r],st=ALB_ST[c.r],stars='★'.repeat(st)+'<u>'+'★'.repeat(4-st)+'</u>';
 return `<div class="alk k-${c.r}${o.big?' big':''}" style="--c1:${a};--c2:${b};--rc:${rc}"><div class="alk-in"><div class="alk-top">${lgi}<span class="alk-rr">${rn}</span></div><div class="alk-ph" style="background-image:url(${c.img})"><i class="alk-foil"></i><i class="alk-shine"></i>${n>1?`<b class="alk-x">x${n}</b>`:''}</div><div class="alk-nm"><b>${esc(c.n)}</b><span>${c.y}</span></div><div class="alk-ft"><span class="alk-st">${stars}</span></div></div></div>`}
async function albSell(id,fromRev){if(!S.me||S.albBusy)return;const c=ALB.find(x=>x.id===id),s=shopS(),al={...albOwn()};if(!c||(al[id]||0)<2)return;const k=al[id]-1,pr=penAmt(ALB_SELL[c.r])*k;
 if(!confirm('¿Vender '+(k===1?'1 copia repetida':'las '+k+' copias repetidas')+' de '+c.n+' ('+albFms(c)+') por '+pr+' monedas? Te quedas con 1.'))return;
 al[id]=1;S.albBusy=true;const bal=coinBal();
 const ok=await shopSave({...s,alb:al,bonus:Math.max(0,+(s.bonus)||0)+pr},'No se pudo vender la carta.');S.albBusy=false;
 if(ok){try{coinCount(bal,coinBal())}catch(e){}try{SFX.coin()}catch(e){}if(fromRev){const o=document.getElementById('alov');if(o)o.remove()}}}
function albReps(){const own=albOwn();let k=0,pr=0;ALB.forEach(c=>{const x=(own[c.id]||0)-1;if(x>0){k+=x;pr+=penAmt(ALB_SELL[c.r])*x}});return {k,pr}}
async function albSellAll(){if(!S.me||S.albBusy)return;const {k,pr}=albReps();if(!k)return;
 if(!confirm('¿Vender TODAS tus repetidas ('+k+(k===1?' carta':' cartas')+') por '+pr+' monedas? Te quedas con 1 de cada una.'))return;
 const s=shopS(),al={...albOwn()};ALB.forEach(c=>{if((al[c.id]||0)>1)al[c.id]=1});S.albBusy=true;const bal=coinBal();
 const ok=await shopSave({...s,alb:al,bonus:Math.max(0,+(s.bonus)||0)+pr},'No se pudieron vender las cartas.');S.albBusy=false;
 if(ok){try{coinCount(bal,coinBal())}catch(e){}try{SFX.coin()}catch(e){}}}
function albSellBar(){const {k,pr}=albReps();return k?`<button class="alsell" style="width:100%;margin:0 0 10px;padding:13px;font-size:14px" onclick="albSellAll()">Vender todas las repetidas (${k}) · <i class="coin"></i>${pr}</button>`:''}
async function albBuy(){if(!S.me||S.albBusy)return;const bal=coinBal();if(bal<ALB_P){try{achFail('Te faltan '+(ALB_P-bal)+' monedas.')}catch(e){}return}
 const s=shopS(),al={...albOwn()},c=albPick(al),had=al[c.id]||0;al[c.id]=had+1;S.albBusy=true;
 const ok=await shopSave({...s,alb:al,spent:(s.spent||0)+ALB_P},'No se pudo abrir el sobre.');S.albBusy=false;if(ok){coinCount(bal,coinBal());(window.fundaUno||albReveal)(c,had+1)}}
function albReveal(c,n){const rich=!(window.VCFG&&window.VCFG.noAnim),old=document.getElementById('alov');if(old)old.remove();const el=document.createElement('div');el.id='alov';el.className='alov '+(rich?'rich':'simple')+' t-'+c.r;
 const k=c.r==='leg'?30:c.r==='epi'?22:14,bal=coinBal();
 el.onclick=e=>{if(e.target===el)el.remove()};setTimeout(()=>el.classList.add('ready'),2900);el.innerHTML=`<button class="alxc" onclick="document.getElementById('alov').remove()" aria-label="Cerrar">✕</button><div class="alst">${rich?`<div class="alpk"><span>?</span></div><div class="alfl"></div><div class="alburst">${Array.from({length:k},(_,i)=>{const a=i/k*Math.PI*2,r=110+(i%4)*40;return `<i style="--x:${Math.round(Math.cos(a)*r)}px;--y:${Math.round(Math.sin(a)*r)}px;animation-delay:${1.25+(i%5)*.03}s"></i>`}).join('')}</div>${c.r==='leg'||c.r==='epi'?'<div class="alray"></div>':''}`:''}<div class="alrev">${albCard(c,n,{big:1})}<div class="altag">${n>1?'Repetida · ya tienes '+n:'¡Nueva en tu álbum!'}</div>${n>1?`<button class="btn s alsv" onclick="albSell('${c.id}',1)">Vender ${n>2?'repetidas ('+(n-1)+')':'repetida'} · <i class="coin"></i>${penAmt(ALB_SELL[c.r])*(n-1)}</button>`:''}</div><div class="alact"><button class="btn" onclick="document.getElementById('alov').remove()">Aceptar</button><button class="btn s" ${bal>=ALB_P?'':'disabled'} onclick="document.getElementById('alov').remove();albBuy()">Abrir otro · <i class="coin"></i>${ALB_P}</button></div></div>`;
 document.body.appendChild(el);try{SFX.notif()}catch(e){}if(rich&&(c.r==='leg'||c.r==='epi'))setTimeout(()=>{try{navigator.vibrate&&navigator.vibrate([60,40,120])}catch(e){}},1300)}
function albTile(){const bal=coinBal(),ok=bal>=ALB_P,ok10=bal>=ALB_P*10;return `<div class="alt"><div class="alth"><div class="altp"><i></i><i></i><span>?</span></div><div class="alti"><b>Sobre de freestylers</b><div class="mu">1 carta al azar.</div></div></div><div class="albb"><button class="shbuy alby${ok?'':' no'}" ${ok?'onclick="albBuy()"':'disabled'}>${ok?`Abrir 1 · <i class="coin"></i>${ALB_P}`:`Te faltan ${ALB_P-bal}`}</button><button class="shbuy alby${ok10?'':' no'}" ${ok10?'onclick="albBuyN(10)"':'disabled'}>${ok10?`Abrir 10 · <i class="coin"></i>${ALB_P*10}`:`10 sobres · ${ALB_P*10}`}</button></div></div>`}
async function albBuyN(n){if(!S.me||S.albBusy)return;const cost=ALB_P*n,bal=coinBal();if(bal<cost){try{achFail('Te faltan '+(cost-bal)+' monedas.')}catch(e){}return}
 const s=shopS(),al={...albOwn()},got=[];
 for(let k=0;k<n;k++){const c=albPick(al),had=al[c.id]||0;al[c.id]=had+1;got.push({c,nw:had===0})}
 S.albBusy=true;const ok=await shopSave({...s,alb:al,spent:(s.spent||0)+cost},'No se pudo abrir los sobres.');S.albBusy=false;
 if(ok){try{coinCount(bal,coinBal())}catch(e){}(window.fundaDiez||albReveal10)(got,al)}}
function albReveal10(got,al){const old=document.getElementById('alov');if(old)old.remove();const o10=document.getElementById('al10');if(o10)o10.remove();
 const ord={leg:0,epi:1,rar:2,com:3},list=got.map((g,i)=>({...g,i})).sort((a,b)=>ord[a.c.r]-ord[b.c.r]||a.i-b.i),nw=got.filter(g=>g.nw).length,bal=coinBal(),best=list[0].c.r;
 const el=document.createElement('div');el.id='al10';el.className='al10';el.onclick=e=>{if(e.target===el)el.remove()};
 el.innerHTML=`<div class="al10in"><div class="al10h"><b>Abriste ${got.length} sobres</b><span>${nw} nueva${nw===1?'':'s'} · ${got.length-nw} repetida${got.length-nw===1?'':'s'}</span></div><div class="al10g">${list.map(g=>`<div class="al10c">${albCard(g.c,al[g.c.id])}<div class="altag al10t${g.nw?' nw':''}">${g.nw?'¡Nueva!':'Repetida'}</div></div>`).join('')}</div><div class="alact" style="opacity:1;position:sticky;bottom:0"><button class="btn" onclick="document.getElementById('al10').remove()">Aceptar</button><button class="btn s" ${bal>=ALB_P*10?'':'disabled'} onclick="document.getElementById('al10').remove();albBuyN(10)">Abrir 10 más · <i class="coin"></i>${ALB_P*10}</button></div></div>`;
 document.body.appendChild(el);try{SFX.notif()}catch(e){}if(best==='leg'||best==='epi')setTimeout(()=>{try{navigator.vibrate&&navigator.vibrate([60,40,120])}catch(e){}},200)}
function albGrid(){const own=albOwn(),y=S.alY||'all',f=S.alF||'all',q=(S.alQ||'').trim().toLowerCase();
 const l=ALB.filter(c=>(y==='all'||String(c.y)===String(y))&&(f==='all'||albFms(c)===f)).filter(c=>!q||(own[c.id]&&c.n.toLowerCase().includes(q))).filter(c=>!S.alR||c.r===S.alR);
 if(S.alR)l.sort(cardSort);
 return l.length?l.map(c=>own[c.id]?`<div class="alw">${albCard(c,own[c.id])}${own[c.id]>1?`<button class="alsell" onclick="albSell('${c.id}')">Vender ${own[c.id]>2?'repetidas ('+(own[c.id]-1)+')':'repetida'} · <i class="coin"></i>${penAmt(ALB_SELL[c.r])*(own[c.id]-1)}</button>`:''}</div>`:(q?'':`<div class="alw">${albCard(c,0,{locked:1})}</div>`)).join(''):'<div class="mu" style="grid-column:1/-1">No hay cartas con ese filtro.</div>'}
const cardSort=(a,b)=>String(b.y).localeCompare(String(a.y))||albFms(a).localeCompare(albFms(b))||a.n.localeCompare(b.n,'es');
function rarH(sel,open,tog,pick){const v=ALB_RAR[sel];return `<div class="rarf"><button type="button" class="rarb" data-t="1" onclick="${tog}" style="--rc:${v?v[1]:'var(--bd)'}">${v?v[0]:'Buscar rareza'} ${open?'▴':'▾'}</button>${open?`<div class="raro">${[['',['Todas','var(--mu)']],...Object.entries(ALB_RAR)].map(([k,r])=>`<button type="button" class="${(sel||'')===k?'on':''}" data-r="${k}" onclick="${pick(k)}" style="--rc:${r[1]}">${r[0]}</button>`).join('')}</div>`:''}</div>`}
function albF(k,v){S[k]=v;if(k==='alY')S.alF='all';R()}
function albumV(){albFix();if(!S.me)return `<div class="hero"><span class="kicker">Álbum</span><h1>Colecciona freestylers</h1><p>Crea una cuenta para abrir sobres y completar tu álbum.</p></div><div style="height:14px"></div><button class="btn" onclick="openAuth('create')">Crear cuenta</button>`;
 const own=albOwn(),y=S.alY||'all',yrs=[...new Set(ALB.map(c=>c.y))].sort(),fl=[...new Set(ALB.filter(c=>y==='all'||String(c.y)===String(y)).map(albFms))],f=fl.includes(S.alF)?S.alF:'all',
 inS=ALB.filter(c=>(y==='all'||String(c.y)===String(y))&&(f==='all'||albFms(c)===f)),have=inS.filter(c=>own[c.id]).length,chip=(k,v,t,on)=>`<button class="${on?'on':''}" onclick="albF('${k}','${v}')">${t}</button>`;
 return `<h1 class="pg">🎴 Álbum</h1>${albTile()}
 <div class="alcn"><b>${have}/${inS.length}</b> cartas${y==='all'?'':' · temporada '+y}<span class="alpb"><i style="width:${inS.length?Math.round(have*100/inS.length):0}%"></i></span></div>
 <div class="alch">${chip('alY','all','Todas las temporadas',y==='all')}${yrs.map(t=>chip('alY',t,'Temporada '+t,String(y)===String(t))).join('')}</div>
 ${y==='all'?'':`<div class="alch">${chip('alF','all','Todas las FMS de '+y,f==='all')}${fl.map(t=>chip('alF',t,esc(t),f===t)).join('')}</div>`}
 ${albSellBar()}
 <input class="alq" placeholder="Buscar freestyler…" value="${esc(S.alQ||'')}" oninput="S.alQ=this.value;document.getElementById('algrid').innerHTML=albGrid()">
 ${rarH(S.alR,S.alRo,'S.alRo=!S.alRo;R()',k=>`S.alR='${k}';S.alRo=false;R()`)}
 <div class="algr" id="algrid">${albGrid()}</div>`}
VIEW.album=albumV;
{const _t=tiendaV;tiendaV=function(){const h=_t();return S.me?h.replace('<div class="shtabs">',albTile()+'<div class="shtabs">'):h}}
{const _n=navH;navH=function(){const h=_n(),b=`<button class="${S.v==='album'?'on':''}" onclick="go('album')" aria-label="Álbum"><span class="ni"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M8 17h8"/></svg></span><span class="nl">Álbum</span></button>`;return h.replace(/(<button class="[^"]*" onclick="go\('perfil'\)")/,b+'$1')}}
{const st=document.createElement('style');st.textContent=`.alc{position:relative;aspect-ratio:1;border-radius:14px;overflow:hidden;background:#111;border:2px solid var(--rc,#444);border-left:9px solid var(--c1);border-right:9px solid var(--c1);box-shadow:0 0 10px -2px var(--rc,transparent)}.alc .alp{position:absolute;inset:0;background-size:cover;background-position:center}.alc.lock{border-color:#333;box-shadow:none;filter:grayscale(1) brightness(.55)}.alc.lock .alp{display:flex;align-items:center;justify-content:center;font:900 44px inherit;color:#888;background:#1a1a1a}.aln{position:absolute;left:0;right:0;bottom:0;padding:18px 8px 6px;background:linear-gradient(transparent,rgba(0,0,0,.88));color:#fff;text-align:center;display:flex;flex-direction:column;line-height:1.15}.aln b{font-size:14px}.aln span{font-size:11px;opacity:.8}.alr{position:absolute;top:5px;left:5px;font:800 9px inherit;background:var(--rc);color:#000;border-radius:6px;padding:2px 6px}.alx{position:absolute;top:5px;right:5px;font-size:11px;background:#000a;color:#fff;border-radius:6px;padding:1px 6px}.r-epi,.r-leg{animation:alglow 2.4s ease-in-out infinite}@keyframes alglow{50%{box-shadow:0 0 22px 2px var(--rc)}}.alc.big{width:min(72vw,300px)}.algr{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:10px;margin-top:12px}.alch{display:flex;gap:6px;overflow-x:auto;padding:6px 0;scrollbar-width:none}.alch button{flex:none;border:1px solid var(--bd);background:var(--bg2);color:var(--tx);border-radius:999px;padding:8px 14px;font:700 13px inherit;cursor:pointer}.alch button.on{background:var(--ac);color:#fff;border-color:var(--ac)}.alq{width:100%;margin:6px 0;padding:12px;border-radius:14px;background:var(--bg2);color:var(--tx);border:1px solid var(--bd);font:inherit}.alcn{margin:10px 0 2px}.alt{display:flex;gap:12px;align-items:center;background:var(--cd);border:1px solid var(--bd);border-radius:16px;padding:12px;margin:10px 0}.altp{width:52px;height:64px;border-radius:10px;background:linear-gradient(145deg,#e53935,#7f1d1d);color:#fff;font:900 28px/64px inherit;text-align:center;flex:none}.alov{position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.88);display:flex;align-items:center;justify-content:center;overflow:hidden}.alst{position:relative;display:flex;flex-direction:column;align-items:center;gap:14px}.alrev{display:flex;flex-direction:column;align-items:center;gap:10px}.altag{font-weight:800;color:#fff}.alact{display:flex;gap:8px;width:min(86vw,320px)}.alact .btn{margin:0;flex:1}.alov.simple .alrev{animation:alfi .45s ease both}.alov.simple .alact{animation:alfi .45s .2s both}@keyframes alfi{from{opacity:0;transform:scale(.92)}}.alov.rich .alpk{position:absolute;top:50%;left:50%;width:150px;height:190px;margin:-95px 0 0 -75px;border-radius:16px;background:linear-gradient(145deg,#e53935,#7f1d1d);color:#fff;font:900 80px/190px inherit;text-align:center;box-shadow:0 0 40px #e53935;animation:alsh 1.2s ease-in-out both,alout .2s 1.2s forwards}@keyframes alsh{0%{transform:scale(.3) rotate(0)}15%{transform:scale(1)}30%{transform:rotate(-8deg)}45%{transform:rotate(8deg)}60%{transform:rotate(-12deg) scale(1.08)}80%{transform:rotate(12deg) scale(1.14)}100%{transform:rotate(0) scale(1.2)}}@keyframes alout{to{opacity:0;transform:scale(2)}}.alfl{position:fixed;inset:0;background:#fff;opacity:0;animation:alflash .5s 1.15s ease-out}@keyframes alflash{30%{opacity:.95}100%{opacity:0}}.alburst i{position:absolute;top:50%;left:50%;width:10px;height:10px;border-radius:50%;background:var(--rcb,#fc0);opacity:0;animation:alb 1s ease-out forwards}.t-leg .alburst i{background:#f5b301}.t-epi .alburst i{background:#a855f7}.t-rar .alburst i{background:#3b82f6}.t-com .alburst i{background:#cbd5e1}@keyframes alb{0%{opacity:1;transform:translate(0,0)}100%{opacity:0;transform:translate(var(--x),var(--y)) scale(.4)}}.alray{position:absolute;top:50%;left:50%;width:560px;height:560px;margin:-280px 0 0 -280px;background:repeating-conic-gradient(from 0deg,rgba(255,255,255,.22) 0 8deg,transparent 8deg 24deg);border-radius:50%;opacity:0;animation:alrs 8s 1.3s linear infinite,alfi .6s 1.3s forwards;-webkit-mask:radial-gradient(circle,#000 20%,transparent 70%);mask:radial-gradient(circle,#000 20%,transparent 70%)}.t-epi .alray{background:repeating-conic-gradient(rgba(168,85,247,.4) 0 8deg,transparent 8deg 24deg)}@keyframes alrs{to{transform:rotate(360deg)}}.alov.rich .alrev{position:relative;opacity:0;animation:alflip .9s 1.3s cubic-bezier(.2,1.3,.4,1) forwards}@keyframes alflip{0%{opacity:0;transform:perspective(700px) rotateY(180deg) scale(.4)}100%{opacity:1;transform:perspective(700px) rotateY(0) scale(1)}}.alov.rich .alact{opacity:0;animation:alfi .5s 2.3s forwards}`;document.head.appendChild(st)}

{const st=document.createElement('style');st.textContent='.alt{display:flex;flex-direction:column;align-items:stretch;gap:12px}.alt .alth{display:flex;flex-direction:row;align-items:center;gap:12px}.alt .alti{flex:1 1 auto;min-width:0;display:block}.alt .alti b{display:block;font-size:16px;line-height:1.25;white-space:normal;word-break:normal;overflow-wrap:normal}.alt .alti .mu{margin:4px 0 0;font-size:12px;line-height:1.4;white-space:normal;word-break:normal;overflow-wrap:normal}.alt .altp{display:flex;align-items:center;justify-content:center;flex:0 0 52px;width:52px;height:64px;line-height:1;font-size:28px}.alt .alby{display:flex;align-items:center;justify-content:center;gap:6px;width:100%;margin:0;flex:none;position:static}';document.head.appendChild(st)}

/* ===== Arreglo de la carta del álbum (ya siempre se puede cerrar) + Tienda animada en Inicio ===== */
{const st=document.createElement('style');st.textContent=`.alov.ready .alact,.alov.ready .alrev{opacity:1!important;animation:none!important;transform:none!important}.alov .alxc{position:fixed;top:max(14px,env(safe-area-inset-top));right:14px;z-index:3;width:42px;height:42px;border-radius:50%;border:0;background:#fff2;color:#fff;font:700 20px inherit;cursor:pointer}.shs{display:flex;align-items:center;gap:12px;width:100%;margin:12px 0;padding:10px 14px 10px 8px;border-radius:20px;border:1px solid var(--bd);background:radial-gradient(120% 140% at 0% 100%,rgba(var(--acr,34,197,94),.28),transparent 60%),var(--cd);color:var(--tx);text-align:left;cursor:pointer;overflow:hidden;position:relative}.shs:active{transform:scale(.985)}.shs-svg{flex:0 0 156px;width:156px;height:auto;overflow:visible}.shs-t{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px}.shs-t b{font-size:17px;line-height:1.2}.shs-t span{font-size:12px;color:var(--mu);line-height:1.35}.shs-t em{font-style:normal;font-weight:800;color:var(--ac);margin-top:4px}.shs-aw{transform-origin:50% 0;animation:shsaw 3.2s ease-in-out infinite}@keyframes shsaw{50%{transform:skewX(-2.2deg) scaleY(1.03)}}.shs-neon{animation:shsneon 2.6s steps(1) infinite}@keyframes shsneon{0%,100%{opacity:1}46%{opacity:1}48%{opacity:.25}50%{opacity:1}52%{opacity:.35}54%{opacity:1}}.shs-bob{animation:shsbob 2.4s ease-in-out infinite;transform-box:fill-box;transform-origin:center}@keyframes shsbob{50%{transform:translateY(-4px) rotate(3deg)}}.shs-coin{animation:shscoin 1.6s linear infinite;transform-box:fill-box;transform-origin:center}@keyframes shscoin{0%{transform:scaleX(1)}50%{transform:scaleX(.12)}100%{transform:scaleX(1)}}.shs-tw{animation:shstw 1.8s ease-in-out infinite;transform-box:fill-box;transform-origin:center}@keyframes shstw{0%,100%{opacity:0;transform:scale(.3)}50%{opacity:1;transform:scale(1.2)}}.shs-door{animation:shsdoor 5s ease-in-out infinite;transform-box:fill-box;transform-origin:left center}@keyframes shsdoor{0%,55%,100%{transform:scaleX(1)}68%,86%{transform:scaleX(.28)}}.shs-glow{animation:shsgl 3s ease-in-out infinite}@keyframes shsgl{50%{opacity:.55}}`;document.head.appendChild(st)}
function shopScene(){const ac='var(--ac,#22c55e)',stripes=Array.from({length:8},(_,i)=>`<rect x="${20+i*17.5}" y="26" width="17.5" height="22" fill="${i%2?'#f4f4f4':ac}"/>`).join(''),sc=Array.from({length:8},(_,i)=>`<circle cx="${28.75+i*17.5}" cy="48" r="8.75" fill="${i%2?'#f4f4f4':ac}"/>`).join('');
 return `<button class="shs" onclick="go('tienda')" aria-label="Entrar a la tienda"><svg class="shs-svg" viewBox="0 0 160 124" aria-hidden="true"><ellipse cx="80" cy="118" rx="70" ry="5" fill="#0006"/><rect x="18" y="44" width="124" height="72" rx="6" fill="#16231c" stroke="#ffffff22"/><rect x="26" y="62" width="60" height="42" rx="5" fill="#0c1612" stroke="${ac}" stroke-opacity=".6"/><rect class="shs-glow" x="26" y="62" width="60" height="42" rx="5" fill="${ac}" opacity=".18"/><g class="shs-bob"><rect x="33" y="72" width="16" height="22" rx="3" fill="#e53935"/><text x="41" y="88" font-size="13" font-weight="900" fill="#fff" text-anchor="middle">?</text></g><g class="shs-coin"><circle cx="66" cy="84" r="9" fill="#fbbf24" stroke="#b45309" stroke-width="2"/><circle cx="66" cy="84" r="4" fill="none" stroke="#b45309" stroke-width="1.5"/></g><rect x="96" y="66" width="38" height="50" rx="3" fill="#0c1612" stroke="#ffffff22"/><rect class="shs-glow" x="98" y="68" width="34" height="48" fill="#fde68a" opacity=".35"/><g class="shs-door"><rect x="96" y="66" width="38" height="50" rx="3" fill="#2a3b32" stroke="${ac}" stroke-opacity=".7"/><circle cx="127" cy="92" r="2.2" fill="#fbbf24"/></g><g class="shs-aw">${stripes}${sc}</g><rect x="42" y="4" width="76" height="20" rx="7" fill="#0b0b0b" stroke="${ac}" stroke-width="2"/><text class="shs-neon" x="80" y="19" font-size="13" font-weight="900" text-anchor="middle" fill="${ac}" letter-spacing="2" style="paint-order:stroke">TIENDA</text><g fill="#fde68a"><path class="shs-tw" d="M10 30l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/><path class="shs-tw" style="animation-delay:.7s" d="M150 52l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.6 4-1.6z"/><path class="shs-tw" style="animation-delay:1.2s" d="M142 14l1.4 3.4 3.4 1.4-3.4 1.4-1.4 3.4-1.4-3.4-3.4-1.4 3.4-1.4z"/></g></svg><div class="shs-t"><b>Tienda VotaFMS</b><span>Sobres de freestylers, marcos, títulos, colores y más.</span><em>Entrar ›</em></div></button>`}
{const _hShop=VIEW.home;VIEW.home=function(){const h=_hShop(),mk='<div class="sec"><span>Ligas</span>';try{const sc=shopScene();return h.includes(mk)?h.replace(mk,sc+mk):sc+h}catch(e){return h}}}

/* ===== Álbum: cartas coleccionables rediseñadas + venta de repetidas ===== */
{const st=document.createElement('style');st.textContent=`
.algr{grid-template-columns:repeat(auto-fill,minmax(138px,1fr))!important;gap:14px 12px!important}
.alw{display:flex;flex-direction:column;gap:6px;min-width:0}
.alk{--f1:#cbd5e1;--f2:#475569;position:relative;aspect-ratio:5/7;border-radius:16px;padding:5px;background:linear-gradient(150deg,var(--f1),var(--f2) 55%,var(--f1));box-shadow:0 6px 16px rgba(0,0,0,.4),0 0 0 1px rgba(255,255,255,.18) inset;isolation:isolate}
.alk.k-rar{--f1:#93c5fd;--f2:#1d4ed8;box-shadow:0 6px 18px rgba(29,78,216,.45),0 0 0 1px rgba(255,255,255,.25) inset}
.alk.k-epi{--f1:#e9d5ff;--f2:#7e22ce;box-shadow:0 8px 22px rgba(126,34,206,.55),0 0 0 1px rgba(255,255,255,.3) inset}
.alk.k-leg{--f1:#fef08a;--f2:#b45309;box-shadow:0 8px 26px rgba(245,179,1,.6),0 0 0 1px rgba(255,255,255,.4) inset}
.alk.k-epi,.alk.k-leg{animation:alkglow 2.6s ease-in-out infinite}
@keyframes alkglow{50%{box-shadow:0 8px 30px 3px var(--rc),0 0 0 1px rgba(255,255,255,.45) inset}}
.alk-in{position:relative;height:100%;border-radius:12px;overflow:hidden;display:flex;flex-direction:column;background:linear-gradient(170deg,var(--c1),#0b0b12 55%,var(--c2));padding:5px;gap:4px}
.alk-in:before{content:'';position:absolute;inset:0;background:repeating-linear-gradient(135deg,rgba(255,255,255,.05) 0 2px,transparent 2px 9px);pointer-events:none}
.alk-top{position:relative;display:flex;align-items:center;justify-content:space-between;gap:4px;min-height:20px;min-width:0}
.alk-lgi{flex:0 0 auto;height:20px;width:auto;max-width:34px;object-fit:contain;background:#fff;border-radius:6px;padding:2px 3px}
.alk-rr{font:900 7px/1 inherit;letter-spacing:.07em;text-transform:uppercase;color:#0b0b12;background:linear-gradient(90deg,var(--f1),var(--rc));padding:3px 6px;border-radius:999px;box-shadow:0 1px 4px rgba(0,0,0,.4);flex:0 1 auto;min-width:0;max-width:100%;overflow:hidden;white-space:nowrap}
.alk:not(.big) .alk-lgi{height:18px;max-width:28px}.alk:not(.big) .alk-rr{letter-spacing:.03em;padding:3px 5px}.alk.k-leg:not(.big) .alk-rr{font-size:6px;letter-spacing:.015em;padding:3px 4px}
.alk-ph{position:relative;flex:1;min-height:0;border-radius:9px;background-size:cover;background-position:center 22%;box-shadow:0 0 0 2px rgba(255,255,255,.55),0 0 0 3px rgba(0,0,0,.5),inset 0 -26px 24px -10px rgba(0,0,0,.55);overflow:hidden}
.alk-foil{position:absolute;inset:0;mix-blend-mode:screen;opacity:0;pointer-events:none}
.alk.k-rar .alk-foil{opacity:.35;background:linear-gradient(115deg,transparent 35%,rgba(147,197,253,.7) 50%,transparent 65%);background-size:260% 100%;animation:alkfoil 4.5s linear infinite}
.alk.k-epi .alk-foil{opacity:.5;background:linear-gradient(115deg,transparent 30%,rgba(216,180,254,.85) 48%,rgba(244,114,182,.5) 55%,transparent 70%);background-size:260% 100%;animation:alkfoil 3.6s linear infinite}
.alk.k-leg .alk-foil{opacity:.6;background:linear-gradient(115deg,rgba(255,0,128,.25),rgba(255,220,0,.45),rgba(0,220,255,.35),rgba(160,80,255,.35),rgba(255,0,128,.25));background-size:300% 100%;animation:alkfoil 3s linear infinite}
@keyframes alkfoil{from{background-position:130% 0}to{background-position:-130% 0}}
.alk-shine{position:absolute;inset:0;pointer-events:none;background:linear-gradient(160deg,rgba(255,255,255,.28),transparent 32%)}
.alk-x{position:absolute;top:5px;right:5px;font:900 11px/1 inherit;color:#fff;background:rgba(0,0,0,.72);border:1px solid rgba(255,255,255,.5);border-radius:999px;padding:4px 7px}
.alk-nm{position:relative;display:flex;flex-direction:column;align-items:center;text-align:center;line-height:1.1;padding:2px 2px 0}
.alk-nm b{font:900 15px/1.1 inherit;color:#fff;text-shadow:0 2px 6px rgba(0,0,0,.8);letter-spacing:.02em;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.alk-nm span{font:700 10px/1.2 inherit;color:rgba(255,255,255,.72);margin-top:2px}
.alk-ft{position:relative;display:flex;align-items:center;justify-content:center;padding:3px 3px 0;border-top:1px solid rgba(255,255,255,.18)}
.alk-st{font-size:11px;letter-spacing:1px;color:#fde047;text-shadow:0 0 6px rgba(253,224,71,.6)}.alk-st u{text-decoration:none;color:rgba(255,255,255,.22);text-shadow:none}
.alk-pr{font:800 10px/1 inherit;color:#fde68a}
.alk.lock{--f1:#3a3f4b;--f2:#171a21;box-shadow:none;filter:none;opacity:.85}
.alk.lock .alk-in{background:#14161c}
.alk.lock .alk-ph{display:flex;align-items:center;justify-content:center;background:repeating-linear-gradient(45deg,#1c1f27 0 8px,#171a21 8px 16px);box-shadow:inset 0 0 0 2px #2a2e38}
.alk-q{font:900 44px/1 inherit;color:#4b5263}
.alk.lock .alk-nm b{color:#6b7385;text-shadow:none}
.alk.big{width:min(72vw,290px);padding:7px;border-radius:22px}.alk.big .alk-in{border-radius:16px;padding:8px;gap:6px}
.alk.big .alk-nm b{font-size:24px}.alk.big .alk-nm span{font-size:12px}.alk.big .alk-rr{font-size:9px;padding:4px 8px}.alk.big .alk-lgi{height:28px;max-width:46px}.alk.big .alk-st{font-size:15px}.alk.big .alk-pr{font-size:13px}.alk.big .alk-x{font-size:13px}
.alsell{border:0;cursor:pointer;border-radius:10px;padding:8px 6px;font:800 11px/1.1 inherit;color:#1b1200;background:linear-gradient(180deg,#fde047,#f59e0b);box-shadow:0 2px 0 #92400e}.alsell:active{transform:translateY(1px);box-shadow:none}
.alsv{margin:0!important}
.alcn{display:flex;align-items:center;gap:10px;margin:12px 0 4px!important}.alcn b{font-size:18px}
.alpb{flex:1;height:9px;border-radius:999px;background:rgba(255,255,255,.1);overflow:hidden}.alpb i{display:block;height:100%;border-radius:999px;background:linear-gradient(90deg,var(--ac),var(--ac2,var(--ac)));box-shadow:0 0 10px var(--ac)}
.alt{background:radial-gradient(120% 140% at 0% 0%,rgba(229,57,53,.3),transparent 60%),radial-gradient(100% 120% at 100% 100%,rgba(245,179,1,.18),transparent 60%),var(--cd)!important;border:1px solid rgba(250,204,21,.4)!important;border-radius:20px!important;padding:14px!important}
.alt .altp{position:relative;flex:0 0 58px!important;width:58px!important;height:78px!important;border-radius:11px!important;background:linear-gradient(150deg,#ff6b5e,#b71c1c 55%,#7f1d1d)!important;border:2px solid #fde68a;box-shadow:0 8px 20px rgba(229,57,53,.55);transform:rotate(-6deg);font-size:32px!important;color:#fff;overflow:visible}
.alt .altp i{position:absolute;inset:0;border-radius:9px;background:linear-gradient(150deg,#ff6b5e,#b71c1c);border:2px solid #fde68a;z-index:-1}.alt .altp i:nth-child(1){transform:translate(7px,-5px) rotate(8deg);opacity:.55}.alt .altp i:nth-child(2){transform:translate(14px,-9px) rotate(16deg);opacity:.3}
.alt .altp span{position:relative;text-shadow:0 2px 6px rgba(0,0,0,.5)}
.alsp{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}.alsp span{display:flex;flex-direction:column;align-items:center;gap:2px;font:800 10px/1.1 inherit;border-radius:10px;padding:6px 2px;background:rgba(255,255,255,.06);border:1px solid currentColor}.alsp b{font-size:12px;color:#fde68a}
.alsp .c-com{color:#9aa4b2}.alsp .c-rar{color:#60a5fa}.alsp .c-epi{color:#c084fc}.alsp .c-leg{color:#f5b301}
.alspn{margin:-4px 0 0!important;font-size:11px!important;text-align:center}
.alov .alk.big{box-shadow:0 0 50px 6px var(--rc),0 10px 30px rgba(0,0,0,.6)}
`;document.head.appendChild(st)}

{const st=document.createElement('style');st.textContent=`.albb{display:flex;gap:8px}.alsell .coin,.alsv .coin,.btkm .coin,.pfap .coin,.shnote .coin{width:14px;height:14px;vertical-align:-2px}.alsell .coin::after{transform:scale(.8)}.albb .shbuy{flex:1;margin:0!important;white-space:nowrap}
.al10{position:fixed;inset:0;z-index:9999;background:rgba(5,5,10,.92);overflow-y:auto;-webkit-overflow-scrolling:touch;display:flex;justify-content:center}
.al10in{width:100%;max-width:520px;padding:18px 14px 0;display:flex;flex-direction:column;gap:14px}
.al10h{display:flex;flex-direction:column;align-items:center;gap:2px}.al10h b{font-size:20px}.al10h span{font-size:13px;opacity:.75}
.al10g{display:grid;grid-template-columns:repeat(2,1fr);gap:14px 12px}
.al10c{display:flex;flex-direction:column;gap:6px;align-items:stretch}
.al10t{position:static!important;text-align:center;font:800 11px/1 inherit;padding:6px;border-radius:999px;background:rgba(255,255,255,.1);color:#cbd5e1}.al10t.nw{background:linear-gradient(90deg,#22c55e,#86efac);color:#052e16}
.al10in .alact{display:flex;gap:10px;padding:12px 0 16px;background:linear-gradient(0deg,rgba(5,5,10,.95) 60%,transparent)}.al10in .alact .btn{flex:1}
`;document.head.appendChild(st)}

{const st=document.createElement('style');st.textContent=`.ngr.ngg{background-image:linear-gradient(90deg,#B45309,#FDE047,#FFFBD0,#F59E0B,#B45309);background-size:250% 100%;filter:drop-shadow(0 0 6px rgba(250,204,21,.55))}
.fr-holo{animation:frHolo 3s linear infinite}
@keyframes frHolo{0%,100%{box-shadow:0 0 0 2px #fff,0 0 0 3.5px #F0ABFC,0 0 12px 3px rgba(240,171,252,.7)}25%{box-shadow:0 0 0 2px #fff,0 0 0 3.5px #67E8F9,0 0 12px 3px rgba(103,232,249,.7)}50%{box-shadow:0 0 0 2px #fff,0 0 0 3.5px #FDE68A,0 0 12px 3px rgba(253,230,138,.7)}75%{box-shadow:0 0 0 2px #fff,0 0 0 3.5px #A5B4FC,0 0 12px 3px rgba(165,180,252,.7)}}
.frw-holo{background:conic-gradient(from var(--fa,0deg),#F0ABFC,#67E8F9,#FDE68A,#A5B4FC,#F9A8D4,#6EE7B7,#F0ABFC);box-shadow:0 0 26px rgba(103,232,249,.6),0 0 36px rgba(240,171,252,.45);animation-duration:2.2s}
.frw-holo::before,.frw-holo::after{color:#fff;text-shadow:0 0 6px #67E8F9,0 0 12px #F0ABFC}
`;document.head.appendChild(st)}
/* ===== Horario de las jornadas en la hora de cada país ===== */
const KICK={'es|2026-11-14':'2026-11-14T15:00:00-04:00','co|2026-11-14':'2026-11-14T19:30:00-04:00','ar|2026-11-21':'2026-11-21T17:30:00-04:00'};
const TZS=[['🇩🇴','Rep. Dominicana','America/Santo_Domingo'],['🇦🇷','Argentina','America/Argentina/Buenos_Aires'],['🇨🇱','Chile','America/Santiago'],['🇨🇴','Colombia','America/Bogota'],['🇲🇽','México','America/Mexico_City'],['🇵🇪','Perú','America/Lima'],['🇪🇸','España','Europe/Madrid'],['🇻🇪','Venezuela','America/Caracas'],['🇺🇾','Uruguay','America/Montevideo'],['🇪🇨','Ecuador','America/Guayaquil'],['🇵🇦','Panamá','America/Panama'],['🇨🇷','Costa Rica','America/Costa_Rica'],['🇧🇴','Bolivia','America/La_Paz'],['🇵🇾','Paraguay','America/Asuncion'],['🇺🇸','Miami (EE. UU.)','America/New_York']];
function kickOf(e){if(!e)return 0;if(e.tm&&e.dt){const t=Date.parse(e.dt+'T'+e.tm+':00'+(e.tz||'-04:00'));if(t)return t}const k=KICK[e.i+'|'+e.dt];return k?Date.parse(k):0}
const myTz=()=>{try{return Intl.DateTimeFormat().resolvedOptions().timeZone||'America/Santo_Domingo'}catch(e){return 'America/Santo_Domingo'}};
function fmtT(ms,tz){try{return new Intl.DateTimeFormat('es',{hour:'numeric',minute:'2-digit',hour12:true,timeZone:tz}).format(ms).replace(/\s/g,' ')}catch(e){return ''}}
function dayT(ms,tz){try{return new Intl.DateTimeFormat('en-CA',{timeZone:tz}).format(ms)}catch(e){return ''}}
function cdZones(k){const base=dayT(k,'America/Santo_Domingo');
 const row=z=>{const dd=dayT(k,z[2]),sh=dd>base?' <small>(+1 día)</small>':dd<base?' <small>(−1 día)</small>':'';return `<div class="ktr"><span>${z[0]} ${esc(z[1])}</span><span class="cdz"><b>${esc(fmtT(k,z[2]))}${sh}</b><small>ahora <i class="cdnow" data-tz="${z[2]}">${esc(fmtT(Date.now(),z[2]))}</i></small></span></div>`};
 const mine=myTz(),mr=`<div class="ktr me"><span>📍 Tu hora</span><span class="cdz"><b>${esc(fmtT(k,mine))}</b><small>ahora <i class="cdnow" data-tz="${mine}">${esc(fmtT(Date.now(),mine))}</i></small></span></div>`;
 return `<details class="cdzs"><summary>🌎 Hora de inicio y hora actual en cada país</summary><div class="ktab" style="border:0;margin:6px 0 0">${mr}${TZS.map(row).join('')}</div></details>`}
function kickLeft(ms){const d=ms-Date.now();if(d<=0)return d>-6*3600e3?'🔴 En directo ahora':'';const h=Math.floor(d/3600e3),m=Math.floor(d%3600e3/60e3);return h>=48?'':'Empieza en '+(h?h+' h ':'')+m+' min'}
function kickTable(k){const base=dayT(k,'America/Santo_Domingo'),mine=myTz();
 const row=(f,n,tz,me)=>{const dd=dayT(k,tz),sh=dd>base?' <small>(+1 día)</small>':dd<base?' <small>(−1 día)</small>':'';return `<div class="ktr${me?' me':''}"><span>${f} ${esc(n)}</span><b>${esc(fmtT(k,tz))}${sh}</b></div>`};
 return `<div class="ktab"><div class="mu" style="margin:10px 0 6px;font-weight:700">🕒 Horario en cada país</div>${row('📍','Tu hora',mine,true)}${TZS.map(z=>row(z[0],z[1],z[2],false)).join('')}</div>`}
{const _cc=calCard;calCard=function(e,ci){let h=_cc(e,ci);const k=kickOf(e);if(!k)return h;
 let lf=kickLeft(k);if(e.live===true)lf='🔴 En directo ahora';else if(e.live===false&&/^🔴/.test(lf))lf='';const chip=`<div class="ckick"><span>🕒 ${esc(fmtT(k,myTz()))} <small>tu hora</small></span><span class="ksep">·</span><span>${esc(fmtT(k,'America/Santo_Domingo'))} <small>RD</small></span>${lf?`<em>${esc(lf)}</em>`:''}</div>`;
 h=h.replace('<div style="margin-top:6px"><span class="pill',chip+'<div style="margin-top:6px"><span class="pill');
 return h.replace('<div class="cdet">','<div class="cdet">'+kickTable(k))}}
{const st=document.createElement('style');st.textContent=`.cdzs{margin-top:10px;border-top:1px dashed var(--bd);padding-top:8px}.cdzs summary{cursor:pointer;font-size:12.5px;font-weight:800;list-style:none}.cdzs summary::-webkit-details-marker{display:none}.cdz{display:flex;flex-direction:column;align-items:flex-end;line-height:1.25}.cdz small{opacity:.7;font-weight:600;font-size:11px}.cdz i{font-style:normal;font-variant-numeric:tabular-nums}.ckick{display:flex;flex-wrap:wrap;align-items:center;gap:4px 8px;margin-top:6px;font-size:12.5px;font-weight:800}.ckick small{font-weight:600;opacity:.65}.ckick .ksep{opacity:.4}.ckick em{font-style:normal;font-size:11px;font-weight:800;padding:2px 8px;border-radius:99px;background:rgba(var(--acr),.18);color:var(--ac)}.ktab{border-top:1px dashed var(--bd);margin-top:10px}.ktr{display:flex;justify-content:space-between;gap:10px;padding:7px 10px;border-radius:10px;font-size:13px}.ktr:nth-child(even){background:rgba(127,127,127,.07)}.ktr.me{background:rgba(var(--acr),.18);font-weight:800}.ktr b{font-variant-numeric:tabular-nums;white-space:nowrap}.ktr small{opacity:.7;font-weight:600}`;document.head.appendChild(st)}

/* ===== Navegación rediseñada: dock flotante de cristal (móvil) y menú lateral limpio (PC) ===== */
{const st=document.createElement('style');st.textContent=`
@media not all and (min-width:1100px) and (hover:hover) and (pointer:fine){
.nav{width:min(calc(100% - 20px),500px)!important;padding:6px!important;gap:2px!important;border-radius:30px!important;border:1px solid color-mix(in srgb,var(--ac) 30%,transparent)!important;background:linear-gradient(180deg,rgba(255,255,255,.07),transparent 45%),color-mix(in srgb,var(--navbg) 78%,transparent)!important;backdrop-filter:blur(22px) saturate(1.5)!important;-webkit-backdrop-filter:blur(22px) saturate(1.5)!important;box-shadow:0 18px 38px -10px rgba(0,0,0,.6),0 0 28px -12px rgba(var(--acr),.7),inset 0 1px 0 rgba(255,255,255,.08)!important;justify-content:space-between!important;align-items:center!important}
.nav button,.nav button.on{flex:0 1 38px!important;min-width:32px!important;height:46px!important;padding:0!important;flex-direction:row!important;justify-content:center!important;align-items:center!important;gap:0!important;border:0!important;border-radius:23px!important;background:none!important;box-shadow:none!important;color:color-mix(in srgb,var(--tx) 60%,transparent)!important;transition:flex .35s var(--spring,ease),background .25s ease,color .2s ease,transform .12s ease!important}
.nav button:active{transform:scale(.9)!important}
.nav button .ni,.nav button.on .ni{flex:0 0 auto!important;width:38px!important;height:46px!important;border-radius:0!important;background:none!important;box-shadow:none!important;color:inherit!important}
.nav button .ni svg{width:22px;height:22px}
.nav button .nl{display:none!important}
.nav button.on{flex:1 1 auto!important;padding:0 16px 0 0!important;background:linear-gradient(135deg,var(--ac),var(--ac2))!important;color:#1A1300!important;box-shadow:0 10px 24px -6px rgba(var(--acr),.75),inset 0 1px 0 rgba(255,255,255,.45)!important}
.nav button.on .ni{width:36px!important;color:#1A1300!important}
.nav button.on .nl{display:inline!important;font:800 12.5px/1 system-ui,-apple-system,sans-serif!important;letter-spacing:0!important;text-transform:none!important;white-space:nowrap;animation:navnl .25s ease-out both}
}
@media (min-width:1100px) and (hover:hover) and (pointer:fine){
.nav{border-radius:0!important;border:0!important;border-right:1px solid var(--bd)!important;box-shadow:none!important;background:color-mix(in srgb,var(--navbg) 90%,transparent)!important}
.nav button,.nav button.on{border-radius:14px!important;border:0!important}
.nav button.on{background:linear-gradient(135deg,var(--ac),var(--ac2))!important;box-shadow:0 10px 22px -8px rgba(var(--acr),.7)!important;color:#1A1300!important}
.nav button.on .nl{font-family:inherit!important;text-transform:none!important;letter-spacing:0!important;font-size:14.5px!important}
}`;document.head.appendChild(st)}

/* ===== PASE DE BATALLA mensual: La Familia (noviembre 2026) ===== */
{
let N=15;const PASS_M='2027-01',VPL=4,HALF=7,PSTART=Date.UTC(2027,0,1,12);let PRICE_FULL=4000,PRICE_HALF=2500;window.pfPrices=(f,h)=>{if(f>0)PRICE_FULL=f;if(h>0)PRICE_HALF=h};window.pfPricesGet=()=>[PRICE_FULL,PRICE_HALF];window.pfPricesDef=[4000,2500];
const MK=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')};
const RN={com:'Común',rar:'Raro',epi:'Épico',leg:'Legendario'};
const KEY={fr:'frame',su:'suitSel',rx:'rxSel',bub:'bub',ins:'ins',tt:'title',th:'pfth',pl:'pfpl',bn:'bn',bg:'pfbg',ng:'ng',fx:'fx'};
const PF0=[
{n:1,id:'pf_1',k:'tt',nm:'Título «El Primo»',tp:'Título',r:'com',ic:'🧑',ds:'Una etiqueta con tu título junto a tu nombre.'},
{n:2,id:'pf_2',k:'pl',nm:'Mantel de Cuadros',tp:'Planilla',r:'com',ic:'🧺',ds:'Tu planilla de votación sobre un mantel rojo y crema.'},
{n:3,id:'pf_3',k:'th',nm:'Sala de Abuela',tp:'Color',r:'rar',ic:'🛋️',ds:'Colores vino y crema para toda la app.'},
{n:4,id:'fx_pf4',k:'fx',nm:'Aplauso de la Tía',tp:'Efecto',r:'com',ic:'👏',ds:'Aplausos y silbidos al enviar tus puntajes.'},
{n:5,id:'bn_pf5',k:'bn',nm:'Álbum de Fotos',tp:'Tarjeta',r:'rar',ic:'📖',ds:'Tu tarjeta de perfil con fotos pegadas y esquinas doradas.'},
{n:6,id:'pf_6',k:'bg',nm:'Papel Tapiz',tp:'Fondo animado',r:'com',ic:'🌸',ds:'Flores que se mecen despacio detrás de la app.'},
{n:7,id:'ng_pf7',k:'ng',nm:'Apellido Ilustre',tp:'Nombre dorado',r:'epi',ic:'👑',ds:'Tu nombre en dorado con un brillo que lo cruza.'},
{n:8,id:'fx_pf8',k:'fx',nm:'Brindis Familiar',tp:'Efecto',r:'rar',ic:'🥂',ds:'Dos copas chocan y saltan chispas al votar.'},
{n:9,id:'pf_9',k:'tt',nm:'Título «Sobrino Estrella»',tp:'Título',r:'com',ic:'⭐',ds:'Un título con estrella junto a tu nombre.'},
{n:10,id:'pf_10',k:'th',nm:'Domingo en Casa',tp:'Color',r:'leg',ic:'🏡',ds:'Luz cálida de tarde con polvo flotando en toda la app.'},
{n:11,id:'pf_11',k:'pl',nm:'Receta de la Abuela',tp:'Planilla',r:'rar',ic:'📜',ds:'Tu planilla como una hoja de receta escrita a mano.'},
{n:12,id:'bn_pf12',k:'bn',nm:'Árbol Genealógico',tp:'Tarjeta',r:'epi',ic:'🌳',ds:'Tarjeta de perfil con un árbol de ramas y hojas.'},
{n:13,id:'fx_pf13',k:'fx',nm:'Foto de Grupo',tp:'Efecto',r:'rar',ic:'📸',ds:'Flash de cámara y una polaroid con tu resultado.'},
{n:14,id:'pf_14',k:'bg',nm:'Sobremesa',tp:'Fondo animado',r:'epi',ic:'☕',ds:'Vapor de café y luz de cocina detrás de la app.'},
{n:15,id:'fx_pf15',k:'fx',nm:'Llegó la Familia',tp:'Efecto',r:'leg',ic:'👨‍👩‍👧‍👦',ds:'La familia entra corriendo, aplaude y cae confeti dorado.'}];
PF0.push({n:16,id:'pf_16',k:'al',card:'cl19_teorema',nm:'Teorema 2019',tp:'Carta · FMS Chile 2019',r:'leg',ic:'🎴',ds:'Carta legendaria del Álbum.'});
TITLES.pf_1={t:'El Primo',ic:'🧑'};TITLES.pf_9={t:'Sobrino Estrella',ic:'⭐'};TT_TIER.pf_1='com';TT_TIER.pf_9='com';
/* ===== Pase de diciembre 2026: Navidad (15 premios; las cartas extra las añade el admin) ===== */
const PFD=[
{n:1,id:'pf_x1',k:'tt',nm:'Título «Duende»',tp:'Título',r:'com',ic:'🍪',ds:'Una etiqueta con tu título junto a tu nombre.'},
{n:2,id:'pf_x2',k:'pl',nm:'Bastón de Caramelo',tp:'Planilla',r:'com',ic:'🍬',ds:'Tu planilla de votación con bordes en franjas rojas y blancas.'},
{n:3,id:'pf_x3',k:'th',nm:'Pino Nevado',tp:'Color',r:'rar',ic:'🌲',ds:'Verde profundo con detalles crema para toda la app.'},
{n:4,id:'fx_pfx4',k:'fx',nm:'Campanadas',tp:'Efecto',r:'com',ic:'🔔',ds:'Campanas que se mecen y suenan al enviar tus puntajes.'},
{n:5,id:'bn_pfx5',k:'bn',nm:'Caja de Regalo',tp:'Tarjeta',r:'rar',ic:'🎁',ds:'Tu tarjeta de perfil envuelta con cinta y lazo dorado.'},
{n:6,id:'pf_x6',k:'bg',nm:'Chimenea',tp:'Fondo animado',r:'com',ic:'🧦',ds:'Fuego suave y brasas que suben detrás de la app.'},
{n:7,id:'ng_pfx7',k:'ng',nm:'Nombre de Hielo',tp:'Nombre helado',r:'epi',ic:'❄️',ds:'Tu nombre en azul cristal con un destello que lo cruza.'},
{n:8,id:'fx_pfx8',k:'fx',nm:'Guerra de Nieve',tp:'Efecto',r:'rar',ic:'⛄',ds:'Bolas de nieve chocan y estallan al votar.'},
{n:9,id:'pf_x9',k:'tt',nm:'Título «Reno Veloz»',tp:'Título',r:'com',ic:'🦌',ds:'Un título con reno junto a tu nombre.'},
{n:10,id:'pf_x10',k:'th',nm:'Aurora Polar',tp:'Color',r:'leg',ic:'🌌',ds:'Luces verdes y violetas en movimiento sobre toda la app.'},
{n:11,id:'pf_x11',k:'pl',nm:'Carta a Santa',tp:'Planilla',r:'rar',ic:'💌',ds:'Tu planilla como una carta con sello de cera navideño.'},
{n:12,id:'bn_pfx12',k:'bn',nm:'Bola de Cristal',tp:'Tarjeta',r:'epi',ic:'🔮',ds:'Tarjeta de perfil con una esfera de cristal y nieve cayendo.'},
{n:13,id:'fx_pfx13',k:'fx',nm:'Estrella en la Cima',tp:'Efecto',r:'rar',ic:'⭐',ds:'Una estrella corona un árbol con tu resultado.'},
{n:14,id:'pf_x14',k:'bg',nm:'Vuelo Nocturno',tp:'Fondo animado',r:'epi',ic:'🛷',ds:'Luna, estrellas y el trineo cruzando el cielo detrás de la app.'},
{n:15,id:'fx_pfx15',k:'fx',nm:'Llegó Santa',tp:'Efecto',r:'leg',ic:'🎅',ds:'Santa baja con su saco y llueven regalos.'}];
TITLES.pf_x1={t:'Duende',ic:'🍪'};TITLES.pf_x9={t:'Reno Veloz',ic:'🦌'};TT_TIER.pf_x1='com';TT_TIER.pf_x9='com';
PF0.push(...PFD);
/* ===== Pase de enero 2027: Nueva Era ===== */
const PF=[
{n:1,id:'pf_e1',k:'tt',nm:'Título «Primera Barra»',tp:'Título',r:'com',ic:'🎇',ds:'Tu título junto a tu nombre.'},
{n:2,id:'pf_e2',k:'th',nm:'Medianoche',tp:'Color',r:'com',ic:'🌃',ds:'Azul noche y dorado en toda la app.'},
{n:3,id:'pf_e3',k:'rx',nm:'Reacciones Fiesta',tp:'Reacciones',r:'com',ic:'🥂',ds:'Tres reacciones para tus duelos.'},
{n:4,id:'pf_e4',k:'th',nm:'Champán',tp:'Color',r:'rar',ic:'🍾',ds:'Crema y dorado en toda la app.'},
{n:5,id:'pf_e5',k:'bub',nm:'Serpentina',tp:'Burbuja de chat',r:'com',ic:'🎊',ds:'Tus mensajes con serpentinas animadas.'},
{n:6,id:'pf_e6',k:'tt',nm:'Título «Nueva Era»',tp:'Título',r:'rar',ic:'✨',ds:'Tu título junto a tu nombre.'},
{n:7,id:'reloj',k:'fr',nm:'Reloj de Medianoche',tp:'Marco',r:'epi',ic:'🕛',ds:'Un reloj dorado que gira alrededor de tu foto.'},
{n:8,id:'suit_rey',k:'su',nm:'Rey de Año Nuevo',tp:'Traje de mascota',r:'leg',ic:'👑',ds:'Corona, capa y fuegos para tu mascota de racha. Póntelo en la ropa de la mascota.'},
{n:9,id:'pf_e9',k:'ins',nm:'Insignia 2027',tp:'Insignia',r:'com',ic:'🏅',ds:'Una insignia junto a tu nombre.'},
{n:10,id:'fx_pfe10',k:'fx',nm:'Cuenta Regresiva',tp:'Sonido',r:'rar',ic:'⏱️',ds:'3, 2, 1 y estallido al votar.'},
{n:11,id:'fx_pfe11',k:'fx',nm:'Fuegos al votar',tp:'Efecto',r:'epi',ic:'🎆',ds:'Fuegos artificiales al votar.'},
{n:12,id:'pf_e12',k:'tt',nm:'Título «Propósito: Campeón»',tp:'Título',r:'com',ic:'🏆',ds:'Tu título junto a tu nombre.'},
{n:13,id:'brindis',k:'fr',nm:'Brindis Dorado',tp:'Marco',r:'rar',ic:'🍻',ds:'Aro dorado con copas que chocan.'},
{n:14,id:'pf_e14',k:'bg',nm:'Cielo de Pirotecnia',tp:'Fondo animado',r:'epi',ic:'🌆',ds:'Ciudad de noche con fuegos detrás de la app.'},
{n:15,id:'pf_e15',k:'pl',nm:'Medianoche 2027',tp:'Planilla',r:'leg',ic:'🕛',ds:'Planilla animada con reloj, fuegos y casillas doradas.'}];
TITLES.pf_e1={t:'Primera Barra',ic:'🎇'};TITLES.pf_e6={t:'Nueva Era',ic:'✨'};TITLES.pf_e12={t:'Propósito: Campeón',ic:'🏆'};TT_TIER.pf_e1='com';TT_TIER.pf_e6='rar';TT_TIER.pf_e12='com';
const PBG={pf_e14:{c:'pfbg-e'},pf_6:{c:'pfbg1'},pf_14:{c:'pfbg2'},pf_x6:{c:'pfbg3'},pf_x14:{c:'pfbg4'}};
function pfBgIn(id){
 if(id==='pf_14')return Array.from({length:7},(_,i)=>`<i style="left:${8+i*13}%;animation-delay:${i*.9}s"></i>`).join('');
 if(id==='pf_x6')return Array.from({length:14},(_,i)=>`<i style="left:${(i*7+5)%94}%;animation-delay:${((i*.7)%5).toFixed(1)}s;animation-duration:${4+(i%4)}s"></i>`).join('')+[14,46,78].map((x,i)=>`<b style="left:${x}%;animation-delay:${i*.8}s">🧦</b>`).join('');
 if(id==='pf_x14')return '<i class="pfsl">🛷</i>';
 return ''}
const pfNewPass=(s,t)=>{const c=s&&s.pass;let o=[];if(c&&c.t){if(c.m!==PASS_M)o=[...(Array.isArray(c.o)?c.o:[]),{m:c.m,t:c.t,lv:+c.lv||0}];else if(Array.isArray(c.o))o=c.o}const r={m:PASS_M,t,lv:t===2?N:Math.max(HALF,lvl())};if(o.length)r.o=o.slice(-12);return r};
window.pfEqId=async function(id){const it=PF.concat(PF0).find(x=>x.id===id);if(!it||!shopOwns(id))return;const s=shopS(),k=KEY[it.k];await shopSave({...s,[k]:s[k]===id?'':id},'No se pudo equipar.')};
/* --- vista previa a pantalla completa de un premio (antes y después de comprar) --- */
window.pfLook=function(n){const it=PF[n-1];if(!it||it.k==='al')return;const o=document.getElementById('pfrv');if(o)o.remove();
 const el=document.createElement('div');el.id='pfrv';el.className='pfrv pr-'+it.r;el.onclick=e=>{if(e.target===el)el.remove()};
 let big;
 if(it.k==='th'){const c=PTH[it.id];big=`<div class="pflkth" style="border-color:${c[0]}"><div style="background:linear-gradient(135deg,${c[0]},${c[1]})">VotaFMS</div><p><i style="background:${c[0]};width:72%"></i><i style="background:${c[1]};width:48%"></i></p><button style="background:${c[0]}">Votar</button></div>`}
 else if(it.k==='bg')big=`<div class="pfbgv ${PBG[it.id].c}" style="height:170px;border-radius:16px">${pfBgIn(it.id)}</div>`;
 else if(it.k==='fx')big=`<div class="pflkfx">${it.ic}</div>`;
 else big=`<div class="pflk2">${pfPv(it)}</div>`;
 el.innerHTML=`<div class="pfrvin"><div class="pfrvk">${RN[it.r]} · Nivel ${it.n}</div>${big}<div class="pfrvh">${it.nm}</div><div class="mu">${it.tp} · ${it.ds}</div><div class="pfrvb">${it.k==='fx'?`<button class="btn" onclick="document.getElementById('pfrv').remove();shopFx('${it.id}')">▶ Probar efecto</button>`:''}<button class="btn s" onclick="document.getElementById('pfrv').remove()">Cerrar</button></div></div>`;
 document.body.appendChild(el)};
/* --- efectos al votar de Navidad (4, 8, 13, 15) --- */
function pfFx2(id,v){try{id==='fx_pfx8'?SFX.pop():id==='fx_pfx15'?SFX.horn():SFX.sparkle()}catch(e){}
 const C=window.VCFG||{};if(C.noAnim||!document.body.animate)return;const L=document.createElement('div');L.style.cssText='position:fixed;inset:0;z-index:245;pointer-events:none;overflow:hidden';document.body.appendChild(L);
 const rn=Math.random,W=innerWidth,H=innerHeight,E=(t,css)=>{const e=document.createElement('i');e.textContent=t;e.style.cssText='position:absolute;font-style:normal;'+css;L.appendChild(e);return e},T=(t,css,fr,o)=>{const e=E(t,css);e.animate(fr,o);return e};
 const TX=(t,top,col,st)=>T(t,'left:50%;top:'+top+';white-space:nowrap;font:900 46px/1 Impact,sans-serif;color:'+col+';-webkit-text-stroke:3px '+st+';transform:translate(-50%,-50%)',[{transform:'translate(-50%,-50%) scale(0)',opacity:0},{transform:'translate(-50%,-50%) scale(1.2)',opacity:1,offset:.3},{transform:'translate(-50%,-50%) scale(1)',opacity:1,offset:.8},{opacity:0}],{duration:2300,delay:400,fill:'forwards'});
 let end=4600;
 if(id==='fx_pfx4'){[.14,.34,.5,.66,.86].forEach((x,i)=>T('🔔','left:'+x*100+'%;top:-6px;font-size:'+(40+(i%2)*14)+'px;transform-origin:50% 0;transform:translateX(-50%)',[{transform:'translateX(-50%) rotate(-28deg)',opacity:0},{transform:'translateX(-50%) rotate(28deg)',opacity:1,offset:.15},{transform:'translateX(-50%) rotate(-24deg)',offset:.3},{transform:'translateX(-50%) rotate(20deg)',offset:.45},{transform:'translateX(-50%) rotate(-14deg)',offset:.6},{transform:'translateX(-50%) rotate(8deg)',opacity:1,offset:.8},{transform:'translateX(-50%) rotate(0)',opacity:0}],{duration:2600,delay:i*140,fill:'forwards',easing:'ease-in-out'}));
  for(let i=0;i<24;i++)T(['♪','♫','✨'][i%3],'left:'+(8+rn()*84)+'%;top:'+(70+rn()*70)+'px;font-size:'+(18+rn()*16)+'px;color:#fde047;text-shadow:0 0 8px #f59e0b',[{transform:'translateY(0) scale(.4)',opacity:0},{transform:'translateY(40px) scale(1)',opacity:1,offset:.3},{transform:'translateY('+H*(.2+rn()*.25)+'px) scale(.8)',opacity:0}],{duration:1800+rn()*900,delay:300+rn()*1200,easing:'ease-out',fill:'forwards'});
  TX('¡Ding dong!','45%','#fde047','#14532d')}
 else if(id==='fx_pfx8'){const ball='width:26px;height:26px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#dbeafe 60%,#93c5fd);box-shadow:0 0 10px rgba(186,230,253,.9);';
  const cy=H*.42;
  for(let i=0;i<4;i++){const s=i%2===0,dx=(s?1:-1)*(W/2+17)+(s?-1:1)*i*9,d=i*230;
   T('',ball+'top:'+H*.82+'px;'+(s?'left:-30px':'right:-30px'),[{transform:'translate(0,0) rotate(0)',opacity:1},{transform:'translate('+dx/2+'px,'+(-H*.5)+'px) rotate(180deg)',offset:.5},{transform:'translate('+dx+'px,'+(cy-H*.82)+'px) rotate(360deg)',opacity:1,offset:.9},{transform:'translate('+dx+'px,'+(cy-H*.82)+'px) scale(1.5)',opacity:0}],{duration:1100,delay:d,easing:'ease-in-out',fill:'forwards'});
   setTimeout(()=>{if(!L.isConnected)return;const cx=W/2+(s?-1:1)*i*9;for(let k=0;k<14;k++){const a=rn()*6.283,r=40+rn()*90;T('','left:'+cx+'px;top:'+cy+'px;width:'+(5+rn()*6)+'px;height:'+(5+rn()*6)+'px;border-radius:50%;background:#fff;box-shadow:0 0 6px #bae6fd',[{transform:'translate(0,0) scale(1)',opacity:1},{transform:'translate('+Math.cos(a)*r+'px,'+(Math.sin(a)*r+30)+'px) scale(.3)',opacity:0}],{duration:800,fill:'forwards',easing:'ease-out'})}},d+1000)}
  T('❄️','left:50%;top:42%;font-size:84px;transform:translate(-50%,-50%)',[{transform:'translate(-50%,-50%) scale(0)',opacity:0},{transform:'translate(-50%,-50%) scale(0)',opacity:0,offset:.4},{transform:'translate(-50%,-50%) scale(1.2)',opacity:1,offset:.55},{transform:'translate(-50%,-50%) scale(1)',opacity:1,offset:.8},{opacity:0}],{duration:2600,delay:700,fill:'forwards'});end=4800}
 else if(id==='fx_pfx13'){const tr=document.createElement('div');tr.style.cssText='position:absolute;left:50%;top:46%;width:150px;transform:translate(-50%,-50%)';
  tr.innerHTML='<svg viewBox="0 0 120 140" style="display:block;width:100%"><path d="M60 14 82 54H38z" fill="#15803d"/><path d="M60 34 90 84H30z" fill="#16a34a"/><path d="M60 58 100 118H20z" fill="#22c55e"/><rect x="54" y="118" width="12" height="16" fill="#7c2d12"/><circle cx="50" cy="76" r="4" fill="#ef4444"/><circle cx="72" cy="100" r="4" fill="#fde047"/><circle cx="44" cy="106" r="4" fill="#60a5fa"/><circle cx="62" cy="52" r="3.5" fill="#fde047"/><circle cx="76" cy="70" r="3.5" fill="#ef4444"/></svg>';L.appendChild(tr);
  tr.animate([{transform:'translate(-50%,-35%) scale(.2)',opacity:0},{transform:'translate(-50%,-50%) scale(1)',opacity:1,offset:.22},{transform:'translate(-50%,-50%) scale(1)',opacity:1,offset:.85},{transform:'translate(-50%,-50%) scale(1)',opacity:0}],{duration:3200,fill:'forwards',easing:'cubic-bezier(.2,.9,.3,1.2)'});
  const st=T('⭐','left:50%;top:46%;margin-top:-92px;font-size:46px;line-height:1;filter:drop-shadow(0 0 12px #fde047)',[{transform:'translate(-50%,'+H*.6+'px) scale(.5) rotate(-180deg)',opacity:0},{transform:'translate(-50%,'+H*.6+'px) scale(.5) rotate(-180deg)',opacity:0,offset:.15},{transform:'translate(-50%,0) scale(1.5) rotate(0)',opacity:1,offset:.5},{transform:'translate(-50%,0) scale(1) rotate(0)',opacity:1,offset:.6},{transform:'translate(-50%,0) scale(1.15) rotate(0)',opacity:1,offset:.8},{transform:'translate(-50%,0) scale(1)',opacity:0}],{duration:3200,fill:'forwards',easing:'ease-out'});
  setTimeout(()=>{if(!L.isConnected)return;for(let k=0;k<22;k++){const a=rn()*6.283,r=40+rn()*90;T('✨','left:50%;top:calc(46% - 92px);font-size:'+(12+rn()*14)+'px',[{transform:'translate(-50%,-50%) scale(0)',opacity:0},{transform:'translate(calc(-50% + '+Math.cos(a)*r+'px),calc(-50% + '+Math.sin(a)*r+'px)) scale(1.1)',opacity:1,offset:.4},{transform:'translate(calc(-50% + '+Math.cos(a)*r*1.3+'px),calc(-50% + '+Math.sin(a)*r*1.3+'px)) scale(.3)',opacity:0}],{duration:1100,fill:'forwards'})}},1600);
  const txt=v&&v.ta!=null&&v.tb!=null?fmt(v.ta)+' – '+fmt(v.tb):'VotaFMS';TX(txt,'74%','#fde047','#14532d');end=4800}
 else{for(let i=0;i<34;i++){const w=4+rn()*5;const e=E('','top:-12px;left:'+rn()*100+'%;width:'+w+'px;height:'+w+'px;border-radius:50%;background:#fff;opacity:.9');e.animate([{transform:'translate(0,0)'},{transform:'translate('+(rn()-.5)*80+'px,'+(H+20)+'px)'}],{duration:2600+rn()*1800,delay:rn()*1400,easing:'linear',fill:'forwards'})}
  T('🎅','left:50%;top:0;font-size:78px;line-height:1',[{transform:'translate(-50%,-120px) rotate(-12deg)',opacity:0},{transform:'translate(-50%,'+H*.22+'px) rotate(6deg)',opacity:1,offset:.3},{transform:'translate(-50%,'+H*.2+'px) rotate(-4deg)',opacity:1,offset:.75},{transform:'translate(-50%,'+H*.2+'px)',opacity:0}],{duration:3600,fill:'forwards',easing:'ease-out'});
  for(let i=0;i<30;i++)T(['🎁','🍬','🧦','⭐','🔔'][i%5],'left:'+(8+rn()*84)+'%;top:'+H*.3+'px;font-size:'+(24+rn()*14)+'px',[{transform:'translateY(-20px) scale(.3)',opacity:0},{transform:'translateY(0) scale(1)',opacity:1,offset:.12},{transform:'translateY('+H*.7+'px) rotate('+(rn()*720-360)+'deg)',opacity:1,offset:.9},{opacity:0}],{duration:1800+rn()*1400,delay:900+rn()*1300,easing:'cubic-bezier(.4,0,.8,.6)',fill:'forwards'});
  TX('¡Jo, jo, jo!','62%','#fff','#b91c1c');end=5800}
 setTimeout(()=>L.remove(),end)}

const lp=()=>{const c=window.LIM_PASS;return c&&(c.s||c.e)&&!(c.e&&c.e<=PSTART)?c:null};const live=()=>{const c=lp();if(c){const n=Date.now();return (!c.s||n>=c.s)&&(!c.e||n<c.e)}return MK()===PASS_M};
const ps=()=>{const p=shopS().pass;return p&&p.m===PASS_M&&p.t&&live()?p:null};
const votes=()=>{const mv=S.myVotes;if(!mv)return S._pfv||0;if(S._pfvs===mv)return S._pfv;const m0=new Date();m0.setDate(1);m0.setHours(0,0,0,0);let n=0;try{n=splitDups(mv).keep.filter(v=>v&&!v.free&&(+v.ts||0)>=m0.getTime()).length}catch(e){}S._pfvs=mv;S._pfv=n;return n};
const lvl=()=>Math.min(N,Math.floor(votes()/VPL));
const open=n=>{const p=ps();return !!p&&(p.t===2||n<=HALF||lvl()>=Math.min(n,N))};
const effLv=()=>{const p=ps();return !p?0:p.t===2?N:Math.max(HALF,lvl())};
window.pfLive=live;window.pfMonth=PASS_M;window.pfFixedCards=()=>PF.filter(x=>x.k==='al'&&!x.dyn).map(x=>x.card);
/* Cartas que el admin mete al pase activo (config/pasecartas): se añaden como premios extra al final del pase */
window.PASS_CARDS_CFG=null;
window.pfCardsApply=function(){for(let i=PF.length-1;i>=0;i--)if(PF[i].dyn)PF.splice(i,1);const cfg=window.PASS_CARDS_CFG;
 if(cfg&&cfg.m===PASS_M&&Array.isArray(cfg.c))cfg.c.slice(0,6).forEach(id=>{const c=ALB.find(x=>x.id===id);if(!c||PF.some(x=>x.card===id))return;PF.push({n:PF.length+1,id:'pfc_'+PASS_M+'_'+id,k:'al',card:id,nm:c.n,tp:'Carta · '+albFms(c),r:c.r,ic:'🎴',ds:'Carta '+ALB_RAR[c.r][0].toLowerCase()+' del Álbum.',dyn:1})});
 N=PF.length;if(['pase','home'].includes(S.v))R()};
window.pfCardsLoad=async function(){const fm=FB.fm,d=await fm.getDoc(fm.doc(FB.db,'config','pasecartas'));window.PASS_CARDS_CFG=d.exists()?d.data():null;pfCardsApply()};
window.pfLvNow=effLv;window.pfSyncLv=()=>pfSyncLv();
const pfSyncLv=()=>{const p=ps();if(!p||!S.me||S.pfBusy||S._pfLvB)return;const L=effLv();if(L>(+p.lv||0)){S._pfLvB=true;shopSave({...shopS(),pass:{...p,lv:L}},'No se pudo guardar tu nivel del pase.').finally(()=>{S._pfLvB=false})}};
const daysLeft=()=>{const d=new Date();return Math.max(1,Math.ceil((new Date(d.getFullYear(),d.getMonth()+1,1)-d)/864e5))};
/* --- compras, reclamar, equipar --- */
window.pfBuy=async function(t){if(!S.me){openAuth('create');return}if(S.pfBusy||!live())return;const p=ps(),paid=p?(p.t===2?PRICE_FULL:PRICE_HALF):0,price=(t===2?PRICE_FULL:PRICE_HALF)-paid;if(price<=0)return;const bal=coinBal();if(bal<price){try{achFail('Te faltan '+(price-bal)+' monedas.')}catch(e){}return}
 S.pfBusy=true;const s=shopS();const ok=await shopSave({...s,spent:(s.spent||0)+price,pass:pfNewPass(s,t)},'No se pudo comprar el pase.');S.pfBusy=false;if(ok){try{coinCount(bal,coinBal())}catch(e){}try{SFX.notif()}catch(e){}pfBurst('¡Pase desbloqueado!',t===2?'Tienes todos los premios listos para reclamar.':'Los premios 1 al '+HALF+' ya están listos. El resto se gana votando.')}};
window.pfClaim=async function(n){const it=PF[n-1];if(!it||!S.me||S.pfBusy||!open(n)||shopOwns(it.id))return;S.pfBusy=true;const s=shopS();
 if(it.k==='al'){const c=ALB.find(x=>x.id===(it.card||'cl19_teorema'));if(!c){S.pfBusy=false;return}const al={...albOwn()};al[c.id]=(al[c.id]||0)+1;const ok=await shopSave({...s,own:[...(Array.isArray(s.own)?s.own:[]),it.id],alb:al},'No se pudo reclamar el premio.');S.pfBusy=false;if(ok){try{albReveal(c,al[c.id])}catch(e){}}return}
 const ok=await shopSave({...s,own:[...(Array.isArray(s.own)?s.own:[]),it.id]},'No se pudo reclamar el premio.');S.pfBusy=false;if(ok)pfReveal(it)};
window.pfEq=async function(n){const it=PF[n-1];if(!it||!shopOwns(it.id))return;const s=shopS(),k=KEY[it.k];await shopSave({...s,[k]:s[k]===it.id?'':it.id},'No se pudo equipar.')};
/* --- ganadores: animación al reclamar --- */
function pfBurst(h,p){const o=document.getElementById('pfrv');if(o)o.remove();const el=document.createElement('div');el.id='pfrv';el.className='pfrv';el.onclick=e=>{if(e.target===el)el.remove()};
 el.innerHTML=`<div class="pfrvin"><div class="pfrvh">${h}</div><div class="mu">${p}</div><button class="btn" onclick="document.getElementById('pfrv').remove()">Genial</button></div>`+Array.from({length:22},(_,i)=>`<i class="pfsp" style="left:${(i*37)%100}%;animation-delay:${(i%7)*.15}s">${['✨','🎉','🎆','🥂'][i%4]}</i>`).join('');document.body.appendChild(el)}
function pfReveal(it){const o=document.getElementById('pfrv');if(o)o.remove();const el=document.createElement('div');el.id='pfrv';el.className='pfrv pr-'+it.r;el.onclick=e=>{if(e.target===el)el.remove()};
 el.innerHTML=`<div class="pfrvin"><div class="pfrvk">${RN[it.r]}</div><div class="pfa xa${it.n} big"><span>${it.ic}</span></div><div class="pfrvh">${it.nm}</div><div class="mu">${it.tp} · ${it.ds}</div><div class="pfrvb"><button class="btn" onclick="document.getElementById('pfrv').remove();pfEq(${it.n})">Equipar ahora</button>${it.k==='fx'?`<button class="btn s" onclick="shopFx('${it.id}')">Probar</button>`:''}<button class="btn s" onclick="document.getElementById('pfrv').remove()">Cerrar</button></div></div>`+Array.from({length:it.r==='leg'?36:it.r==='epi'?24:14},(_,i)=>`<i class="pfsp" style="left:${(i*29)%100}%;animation-delay:${(i%9)*.12}s">${it.r==='leg'?['✨','🎊','🌟'][i%3]:['✨','❄️'][i%2]}</i>`).join('');
 document.body.appendChild(el);try{SFX.notif()}catch(e){}if(it.r==='leg'||it.r==='epi')try{navigator.vibrate&&navigator.vibrate([60,40,120])}catch(e){}}
/* --- efectos al votar (4, 8, 13, 15) --- */
function pfFx(id,v){try{id==='fx_pf4'?SFX.clap():id==='fx_pf8'?SFX.pop():id==='fx_pf13'?SFX.sparkle():SFX.horn()}catch(e){}
 const C=window.VCFG||{};if(C.noAnim||!document.body.animate)return;const L=document.createElement('div');L.style.cssText='position:fixed;inset:0;z-index:245;pointer-events:none;overflow:hidden';document.body.appendChild(L);
 const rn=Math.random,W=innerWidth,H=innerHeight,E=(t,css)=>{const e=document.createElement('i');e.textContent=t;e.style.cssText='position:absolute;font-style:normal;'+css;L.appendChild(e);return e},T=(t,css,fr,o)=>{const e=E(t,css);e.animate(fr,o);return e};
 if(id==='fx_pf4'){for(let i=0;i<26;i++)T(i%4?'👏':'🙌','left:'+rn()*92+'%;bottom:-40px;font-size:'+(26+rn()*26)+'px',[{transform:'translateY(0) scale(.4)',opacity:0},{transform:'translateY(-'+H*(.3+rn()*.4)+'px) scale(1.1) rotate('+(rn()*40-20)+'deg)',opacity:1,offset:.5},{transform:'translateY(-'+H*(.5+rn()*.4)+'px) scale(.9)',opacity:0}],{duration:1800+rn()*900,delay:rn()*700,easing:'ease-out',fill:'forwards'});
  T('¡Bravo!','left:50%;top:40%;font:900 54px/1 Impact,sans-serif;color:#fde047;-webkit-text-stroke:3px #7c1d2e;transform:translate(-50%,-50%)',[{transform:'translate(-50%,-50%) scale(0)',opacity:0},{transform:'translate(-50%,-50%) scale(1.2)',opacity:1,offset:.3},{transform:'translate(-50%,-50%) scale(1)',opacity:1,offset:.8},{opacity:0}],{duration:2300,fill:'forwards'})}
 else if(id==='fx_pf8'){const g=(s,x)=>T('🥂','top:45%;font-size:64px;'+(s?'left:-70px':'right:-70px'),[{transform:'translateX(0) scaleX('+(s?1:-1)+') rotate(0)'},{transform:'translateX('+x+'px) scaleX('+(s?1:-1)+') rotate('+(s?18:-18)+'deg)',offset:.45},{transform:'translateX('+(x-14)+'px) scaleX('+(s?1:-1)+') rotate('+(s?-6:6)+'deg)',offset:.52},{transform:'translateX('+(x-14)+'px) scaleX('+(s?1:-1)+')',opacity:1,offset:.85},{opacity:0}],{duration:2400,fill:'forwards'});
  g(1,W/2+10);g(0,-(W/2+10));for(let i=0;i<30;i++){const a=rn()*6.283,r=60+rn()*Math.min(W,420)*.5;T('✨','left:50%;top:48%;font-size:'+(12+rn()*16)+'px',[{transform:'translate(-50%,-50%) scale(0)',opacity:0},{transform:'translate(-50%,-50%) scale(0)',opacity:0,offset:.42},{transform:'translate(calc(-50% + '+Math.cos(a)*r+'px),calc(-50% + '+Math.sin(a)*r+'px)) scale(1.2)',opacity:1,offset:.6},{transform:'translate(calc(-50% + '+Math.cos(a)*r*1.3+'px),calc(-50% + '+Math.sin(a)*r*1.3+'px)) scale(.4)',opacity:0}],{duration:2400,fill:'forwards'})}}
 else if(id==='fx_pf13'){const f=document.createElement('div');f.style.cssText='position:absolute;inset:0;background:#fff';L.appendChild(f);f.animate([{opacity:0},{opacity:.95,offset:.12},{opacity:0}],{duration:700,fill:'forwards'});
  const txt=v&&v.ta!=null&&v.tb!=null?fmt(v.ta)+' – '+fmt(v.tb):'VotaFMS',p=document.createElement('div');p.innerHTML='<div style="font-size:54px;background:linear-gradient(135deg,#fde68a,#f59e0b);border-radius:6px;padding:18px 0">📸</div><b style="display:block;margin-top:8px;font:800 22px/1.1 cursive,sans-serif;color:#3b1d12">'+txt+'</b><small style="color:#7c4a2d">Foto de grupo</small>';
  p.style.cssText='position:absolute;left:50%;top:30%;width:170px;padding:10px 10px 12px;background:#fff;border-radius:6px;text-align:center;box-shadow:0 14px 30px rgba(0,0,0,.5)';L.appendChild(p);p.animate([{transform:'translate(-50%,-160%) rotate(-12deg) scale(.7)',opacity:0},{transform:'translate(-50%,0) rotate(-4deg) scale(1)',opacity:1,offset:.25},{transform:'translate(-50%,0) rotate(-4deg) scale(1)',opacity:1,offset:.8},{transform:'translate(-50%,20px) rotate(-4deg)',opacity:0}],{duration:3000,delay:250,fill:'forwards',easing:'cubic-bezier(.2,.8,.3,1)'})}
 else{['👵','👴','👨','👩','🧒','👧','🐕'].forEach((e,i)=>T(e,'left:-60px;bottom:'+(16+(i%3)*22)+'px;font-size:'+(i===6?36:46)+'px',[{transform:'translate(0,0)'},{transform:'translate('+W*.25+'px,-18px)',offset:.2},{transform:'translate('+W*.5+'px,0)',offset:.4},{transform:'translate('+W*.75+'px,-18px)',offset:.6},{transform:'translate('+(W+80)+'px,0)'}],{duration:2600,delay:i*160,easing:'ease-in-out',fill:'forwards'}));
  for(let i=0;i<60;i++){const w=6+rn()*6,e=E('','top:-20px;left:'+rn()*100+'%;width:'+w+'px;height:'+w*1.6+'px;border-radius:2px;background:'+['#fde047','#f59e0b','#fff3b0','#e11d48'][i%4]);e.animate([{transform:'translate(0,0) rotate(0)',opacity:1},{transform:'translate('+(rn()-.5)*160+'px,'+(H+30)+'px) rotate('+(360+rn()*540)+'deg)',opacity:1,offset:.9},{opacity:0}],{duration:2600+rn()*1400,delay:600+rn()*900,easing:'ease-in',fill:'forwards'})}}
 setTimeout(()=>L.remove(),4600)}
{const _f=shopFx;shopFx=function(id,v){return /^fx_pfx/.test(id)?pfFx2(id,v):/^fx_pf/.test(id)?pfFx(id,v):_f(id,v)}}
/* --- cosméticos equipados: tarjeta, nombre dorado, planilla, color y fondo --- */
{const _b=bnOf;bnOf=function(u){const sh=u&&u.shop;if(sh&&typeof sh==='object'&&sh.v>=2&&/^bn_pf/.test(sh.bn||''))return 'bn-'+sh.bn.slice(3);return _b(u)}}
{const _n=ngCls;ngCls=function(u){const sh=u&&u.shop;if(sh&&typeof sh==='object'&&sh.v>=2&&sh.ng==='ng_pf7')return 'ngr ngg pfng';if(sh&&typeof sh==='object'&&sh.v>=2&&sh.ng==='ng_pfx7')return 'ngr pfice pfng';return _n(u)}}
{const _p=plSpec;plSpec=function(){const s=S.me&&S.me.shop,id=s&&s.pfpl;if(id&&shopOwns(id)){const b=_p();return {cls:(b.cls?b.cls+' ':'')+'pf-pl pf-'+id.slice(3),style:b.style}}return _p()}}
{const _sp=setPl;setPl=async function(id){const s=shopS();if(s.pfpl&&id)await shopSave({...s,pfpl:''},'No se pudo cambiar la planilla.');return _sp(id)}}
{const _st=setTema;setTema=async function(id){const s=shopS();if(s.pfth)await shopSave({...s,pfth:''},'No se pudo cambiar el color.');return _st(id)}}
const PTH={pf_e2:['#3b5bdb','#ffd76a','59,91,219'],pf_e4:['#c9a24a','#fff3c4','201,162,74'],pf_x3:['#34a46f','#f1e8d0','52,164,111'],pf_x10:['#34d399','#a78bfa','52,211,153'],pf_3:['#d9576a','#fcd9a8','217,87,106'],pf_10:['#f59e0b','#fde68a','245,158,11']};
function pfApply(){const s=(S.me&&S.me.shop)||{},th=s.pfth&&shopOwns(s.pfth)?s.pfth:'',bg=s.pfbg&&shopOwns(s.pfbg)?s.pfbg:'',sig=th+'|'+bg;if(S._pfsig===sig)return;S._pfsig=sig;
 let st=document.getElementById('pfx');if(!st){st=document.createElement('style');st.id='pfx'}document.head.appendChild(st);
 st.textContent=th&&PTH[th]?`:root{--ac:${PTH[th][0]};--ac2:${PTH[th][1]};--acr:${PTH[th][2]}}`+(th==='pf_10'?'body:before{content:"";position:fixed;inset:0;z-index:1;pointer-events:none;background:radial-gradient(120% 80% at 80% 0%,rgba(253,186,116,.22),transparent 60%),radial-gradient(3px 3px at 20% 30%,#fde68a,transparent),radial-gradient(2px 2px at 60% 70%,#fff3c4,transparent),radial-gradient(3px 3px at 80% 40%,#fde68a,transparent),radial-gradient(2px 2px at 35% 85%,#fff3c4,transparent);background-size:100% 100%,260px 260px,340px 340px,300px 300px,220px 220px;animation:pfDust 18s linear infinite}':''):'';
 let b=document.getElementById('pfbg');if(!bg){if(b)b.remove();return}if(!b){b=document.createElement('div');b.id='pfbg';document.body.insertBefore(b,document.body.firstChild)}
 b.className=PBG[bg]?PBG[bg].c:'pfbg2';b.innerHTML=pfBgIn(bg)}
{const _a=applyTheme;applyTheme=function(){_a();try{pfApply()}catch(e){}}}
function pfApply2(){const s=(S.me&&S.me.shop)||{},th=s.pfth&&shopOwns(s.pfth)?s.pfth:'';if(S._pfsig2===th)return;S._pfsig2=th;let st=document.getElementById('pfx2');
 if(th!=='pf_x10'){if(st)st.remove();return}
 if(!st){st=document.createElement('style');st.id='pfx2';document.head.appendChild(st)}
 st.textContent='body:before{content:"";position:fixed;inset:0;z-index:1;pointer-events:none;background:linear-gradient(115deg,transparent 15%,rgba(52,211,153,.2) 35%,rgba(167,139,250,.2) 55%,transparent 75%),radial-gradient(90% 40% at 20% 0%,rgba(52,211,153,.18),transparent 70%),radial-gradient(80% 40% at 85% 5%,rgba(167,139,250,.18),transparent 70%);background-size:220% 100%,100% 100%,100% 100%;animation:pfAur 14s ease-in-out infinite alternate}@keyframes pfAur{from{background-position:0 0,0 0,0 0}to{background-position:100% 0,0 0,0 0}}'}
{const _a2=applyTheme;applyTheme=function(){_a2();try{pfApply2()}catch(e){}}}



/* ===== Admin: quién tiene el Pase de batalla ===== */
async function admPaseLoad(){if(!isAdmin())return;S.paseMsg='Cargando usuarios…';S.paseRows=null;R();
 try{const fm=FB.fm;let docs;
  try{docs=(await fm.getDocs(fm.collection(FB.db,'users'))).docs}catch(e1){docs=(await fm.getDocs(fm.query(fm.collection(FB.db,'users'),fm.limit(1000)))).docs}
  const us=docs.map(d=>({uid:d.id,...d.data()}));
  S.paseRows=us.map(u=>{const sh=u.shop&&typeof u.shop==='object'?u.shop:{},p=(sh.pass&&sh.pass.t?sh.pass:null)||(u.pz&&u.pz.t?u.pz:null);return {u:u.u||'(sin nombre)',t:p?(+p.t||0):0,m:p?p.m:'',ok:!!p,lv:p?(+p.lv||0):0}}).filter(x=>x.ok&&x.m===PASS_M).sort((a,b)=>(b.t-a.t)||a.u.localeCompare(b.u));S.paseTot=us.length;S.paseMsg=''}catch(e){S.paseMsg='Error: '+(e&&e.message||'desconocido')}R()}
window.admPaseLoad=admPaseLoad;
function paseAdmV(){const r=S.paseRows,full=r?r.filter(x=>x.t===2).length:0,half=r?r.filter(x=>x.t===1).length:0;
 return `<div class="sec"><span>🎆 Pase Nueva Era</span><span>${r?r.length+' de '+S.paseTot:'…'}</span></div>
 <button class="btn" onclick="admPaseLoad()">${r?'Actualizar lista':'Ver quién tiene el pase'}</button>
 ${S.paseMsg?`<div class="mu" style="margin:10px 0">${esc(S.paseMsg)}</div>`:''}
 ${r?`<div class="card"><div class="mu" style="margin:0 0 8px">Completo: <b>${full}</b> · Básico: <b>${half}</b></div>${r.length?r.map(x=>`<div class="row" style="padding:7px 0;border-top:1px solid var(--bd)"><b style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis">${esc(x.u)}</b><span class="mu">${x.t===2?'Completo':'Básico'} · Nv. ${x.lv}</span></div>`).join(''):'<div class="mu">Nadie ha comprado el pase todavía.</div>'}</div>`:''}`}
/* --- Medallas de pases en la tarjeta de perfil (una por cada pase comprado, en horizontal) --- */
{
const MG='<defs><linearGradient id="pmg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff2a8"/><stop offset=".45" stop-color="#fbbf24"/><stop offset="1" stop-color="#b45309"/></linearGradient></defs>';
const PMEDALS={'2027-01':{nm:'Pase Nueva Era · Enero 2027',svg:window.pfReloj},'2026-12':{nm:'Pase Navidad · Diciembre 2026',svg:'<svg viewBox="0 0 48 48" aria-hidden="true">'+MG+'<g fill="url(#pmg)"><path d="M24 2l1.7 3.5 3.8.5-2.8 2.7.7 3.8L24 10.6l-3.4 1.9.7-3.8L18.5 6l3.8-.5z"/><path d="M24 9 33 21H15z"/><path d="M24 15 36 30H12z"/><path d="M24 23 40 41H8z"/><rect x="21" y="40" width="6" height="6" rx="1"/></g><g fill="#1a1204"><circle cx="21" cy="29" r="1.8"/><circle cx="28" cy="35" r="1.8"/><circle cx="19" cy="37" r="1.8"/><circle cx="25" cy="22" r="1.6"/></g></svg>'},'2026-11':{nm:'Pase La Familia · Noviembre 2026',svg:'<svg viewBox="0 0 48 48" aria-hidden="true">'+MG+'<g fill="url(#pmg)"><path d="M24 4 44 21h-5v21H9V21H4z"/><rect x="33" y="8" width="5" height="9" rx="1"/></g><path d="M24 36c-6-4.6-9-7.4-9-11a4.6 4.6 0 0 1 9-1.4A4.6 4.6 0 0 1 33 25c0 3.600-3 6.400-9 11z" fill="#1a1204"/></svg>'}};
const css=document.createElement('style');css.textContent='.pmeds{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:10px}.pmed{display:flex;flex-direction:column;align-items:center;gap:2px;cursor:default}.pmed svg{width:38px;height:38px;display:block;filter:drop-shadow(0 0 5px rgba(251,191,36,.45))}.pmed b{font-size:10px;line-height:1;color:#fbbf24;font-weight:800;letter-spacing:.3px}';document.head.appendChild(css);
const meds=u=>{const sh=u&&u.shop,p0=(sh&&typeof sh==='object'&&sh.pass)||(u&&u.pz)||null,a=[];if(p0&&p0.m&&p0.t)a.push({k:p0.m,lv:Math.max(0,+p0.lv||0)});if(p0&&Array.isArray(p0.o))p0.o.forEach(x=>{if(x&&x.m&&x.t&&!a.some(y=>y.k===x.m))a.push({k:x.m,lv:Math.max(0,+x.lv||0)})});return a.filter(o=>PMEDALS[o.k]).sort((x,y)=>x.k<y.k?-1:1)};
const _ph=profileHead;profileHead=function(u,isMe,uid){const h=_ph(u,isMe,uid);try{const m=meds(u);if(!m.length)return h;const row='<div class="pmeds">'+m.map(o=>{const k=o.k,lv=isMe&&window.pfLvNow&&k===PASS_M?Math.max(o.lv,window.pfLvNow()):o.lv;return `<span class="pmed" title="${PMEDALS[k].nm} · Nivel ${lv}" aria-label="${PMEDALS[k].nm}, nivel ${lv}">${PMEDALS[k].svg}<b>Nv. ${lv}</b></span>`}).join('')+'</div>';return h.replace('<div class="card pinfo">','<div class="card pinfo">'+row)}catch(e){return h}};
}
/* --- caja animada en Ligas (arriba de todo) --- */
function pfBox(){if(!live())return '';const p=ps(),L=lvl();try{setTimeout(pfSyncLv,0)}catch(e){}
 const sub=p?`Nivel ${effLv()}/${N} · ${votes()} batallas votadas`:'Temporada Nueva Era · ¡Desbloquéalo!';
 return `<button class="pfbox" onclick="go('pase')" aria-label="Abrir el pase de batalla">${window.pfReloj.replace("<svg ","<svg class=\"pfsv\" ")}<span class="pftx"><em>${p?(p.t===2?'PASE COMPLETO':'PASE BÁSICO'):'NUEVO · ENERO'}</em><b>PASE DE BATALLA</b><span>${sub}</span><span class="pfbar"><i style="width:${Math.round(L*100/N)}%"></i></span></span><span class="pfgo">›</span></button>`}
{const _h=VIEW.home;VIEW.home=function(){const h=_h();try{return pfBox()+bzBox()+h}catch(e){return h}}}
/* --- pantalla del pase --- */
const pfEnd=()=>{const c=lp();if(c&&c.e)return c.e;const d=new Date();return new Date(d.getFullYear(),d.getMonth()+1,1).getTime()};
const pfEndTxt=()=>{try{return new Intl.DateTimeFormat('es',{day:'numeric',month:'long',hour:'numeric',minute:'2-digit',hour12:true,timeZone:'America/Santo_Domingo'}).format(pfEnd())+' (hora RD)'}catch(e){return 'fin de mes'}};
const pfTm=()=>{const d=new Date(),t=Math.max(0,pfEnd()-d),D=Math.floor(t/864e5),h=Math.floor(t%864e5/36e5),m=Math.floor(t%36e5/6e4),s=Math.floor(t%6e4/1e3),p=n=>String(n).padStart(2,'0');return D+'d '+p(h)+':'+p(m)+':'+p(s)};
setInterval(()=>{const e=document.getElementById('pftm');if(e)e.textContent=pfTm()},1000);
function pfPv(it){if(window.pfArt&&pfArt[it.id])return `<div class="shpv">${pfArt[it.id]}</div>`;const u=esc((S.me&&S.me.u)||'Tu nombre');
 if(it.k==='al'){const c=ALB.find(x=>x.id===(it.card||'cl19_teorema'));if(!c)return '<div class="shpv"></div>';return `<div class="shpv pfal">${albCard(c,1)}</div>`}
 if(it.k==='tt'){const T=TITLES[it.id];return `<div class="shpv"><div class="ptt tr-com"><span>${T.ic}</span>${esc(T.t)}</div></div>`}
 if(it.k==='fx')return `<div class="shpv"><div class="fxv">${it.ic}</div><button class="shtry" onclick="event.stopPropagation();shopFx('${it.id}')">▶ Probar</button></div>`;
 if(it.k==='ng')return `<div class="shpv"><div class="${it.id==='ng_pfx7'?'ngr pfice pfng':'ngr ngg pfng'}" style="font-size:24px;font-weight:900">${u}</div></div>`;
 if(it.k==='bn')return `<div class="shpv"><div class="bnv bn-${it.id.slice(3)}"></div></div>`;
 if(it.k==='th'){const c=PTH[it.id];return `<div class="shpv"><i class="tsw" style="background:linear-gradient(135deg,${c[0]},${c[1]})"></i></div>`}
 if(it.k==='bg')return `<div class="shpv"><div class="pfbgv ${PBG[it.id].c}">${pfBgIn(it.id)}</div></div>`;
 return `<div class="shpv"><div class="pf-pl pf-${it.id.slice(3)}" style="border-radius:12px;width:100%"><div class="plv"><div class="plvh"><span>${it.nm}</span></div><div class="plvb"><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="plvt"><b></b><b></b></div></div></div></div>`}
function pfTile(it){const own=shopOwns(it.id),op=open(it.n),p=ps(),eq=shopS()[KEY[it.k]]===it.id;let b;
 if(it.k==='al'&&own)b=`<button class="shbuy own" onclick="go('album')">Ver en el álbum</button>`;
 else if(own)b=eq?`<button class="shbuy eq" onclick="pfEq(${it.n})">✓ En uso · Quitar</button>`:`<button class="shbuy own" onclick="pfEq(${it.n})">Equipar</button>`;
 else if(op)b=`<button class="shbuy" onclick="pfClaim(${it.n})">Reclamar</button>`;
 else b=`<button class="shbuy no" disabled>🔒 ${p?'Faltan '+Math.max(1,Math.min(it.n,N)*VPL-votes())+' votos':'Compra el pase'}</button>`;
 return `<div class="pfc${own||op?'':' lk'}${it.k==='al'?' pfalc':''}"><div class="pflv${own?' d':op?' r':''}">LV.${it.n}</div><div class="shi${own?' own':''}${op&&!own?' pfrdy':''}"><span class="shrar r-${it.r}">${RN[it.r]}</span>${own?'<span class="shtag">Tuyo</span>':''}${it.k==='al'?pfPv(it):`<div onclick="pfLook(${it.n})" style="cursor:pointer">${pfPv(it)}</div>`}<div class="shbd"><b>${it.nm}</b><small class="mu">${it.tp}</small>${b}</div></div></div>`}
VIEW.pase=function(){const back=`<button class="back" onclick="go('home')">‹ Ligas</button>`;
 if(!live())return back+`<div class="hero"><span class="kicker">Pase de batalla</span><h1>Sin temporada activa</h1><p>El pase de este mes ya terminó. Los premios que reclamaste siguen en tu cuenta.</p></div>`;
 if(!S.me)return back+`<div class="hero"><span class="kicker">Pase de batalla</span><h1>Nueva Era 2027</h1><p>Crea una cuenta para conseguir el pase.</p></div><div style="height:14px"></div><button class="btn" onclick="openAuth('create')">Crear cuenta</button>`;
 const p=ps(),L=lvl(),bal=coinBal(),nx=L>=N?0:(L+1)*VPL-votes();
 const buy=(t,t1,t2,pr)=>{const ok=bal>=pr;return `<div class="pfpc${t===2?' best':''}"><b>${t1}</b><div class="mu">${t2}</div><button class="btn${ok?'':' s'}" ${ok?`onclick="pfBuy(${t})"`:'disabled'}>${ok?`Comprar · <i class="coin"></i>${pr}`:`Te faltan ${pr-bal}`}</button></div>`};
 const shop=!p?`<div class="pfpcs">${buy(2,'Pase completo','Todos los premios desbloqueados al instante.',PRICE_FULL)}${buy(1,'Pase básico',`Premios 1 al ${HALF} al instante; del ${HALF+1} al ${N} votando.`,PRICE_HALF)}</div>`:p.t===1?`<div class="pfpcs">${buy(2,'Desbloquear todo','Mejora al pase completo pagando solo la diferencia.',PRICE_FULL-PRICE_HALF)}</div>`:'';
 const side=`<div class="pfside"><div class="pfsi">${p?'🔓':'🔒'}</div><b>${p?(p.t===2?'PASE COMPLETO':'PASE BÁSICO'):'PASE BLOQUEADO'}</b><span>Desliza →</span></div>`;
 return back+`<div class="pfhero"><div class="pfh1">PASE DE BATALLA</div><div class="pfh2">Nueva Era 2027 · Enero <span class="pfbd">EDICIÓN LIMITADA</span></div><div class="pftm">⏳ Termina el ${pfEndTxt()} · <b id="pftm">${pfTm()}</b></div><div class="pfst2"><b>Nv. ${L}/${N}</b><span>${votes()} batallas este mes${nx?` · ${nx} para el nivel ${L+1}`:' · ¡Completado!'}</span></div><div class="pfbar big"><i style="width:${Math.round(L*100/N)}%"></i></div><div class="mu">Cada batalla votada, de cualquier liga, suma lo mismo: ${VPL} batallas = 1 nivel.</div></div>${shop}<div class="pftrk">${side}${PF.map(pfTile).join('')}</div><div class="mu" style="margin:6px 2px 20px">Los premios reclamados se quedan en tu cuenta al terminar el mes; los que no reclames desaparecen. Son solo cosméticos.</div>`};
{const st=document.createElement('style');st.textContent=`.pfal .alk{width:96px}.pfal .alk-nm b{font-size:11px}.pfc.pfalc.lk .shpv{filter:none}.pftrk{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x proximity;padding:14px 4px 14px;margin:0 -4px 8px;scrollbar-width:thin}.pftrk>*{scroll-snap-align:start}.pfc{flex:0 0 158px;display:flex;flex-direction:column;gap:6px}.pfc .shi{flex:1;width:auto}.pflv{align-self:flex-start;padding:3px 12px 3px 8px;border-radius:6px 14px 6px 6px;background:#334155;color:#fff;font:900 13px/1.2 Impact,'Arial Black',sans-serif;letter-spacing:.04em}.pflv.r{background:linear-gradient(90deg,#fde047,#f59e0b);color:#3b2a00}.pflv.d{background:#16a34a}.pfc.lk .shpv{filter:grayscale(.8) brightness(.65)}.shi.pfrdy{border-color:#fde047;box-shadow:0 0 18px -2px rgba(253,224,71,.7);animation:pfRdy 1.4s ease-in-out infinite}.pfc .shi{animation:none}
.pfside{flex:0 0 110px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;text-align:center;border-radius:18px;border:2px solid #f5c542;background:linear-gradient(160deg,#7c1d2e,#3b0f1a);color:#fff;padding:10px}.pfsi{font-size:38px}.pfside b{font:900 14px/1.1 Impact,'Arial Black',sans-serif;color:#fde047}.pfside span{font-size:11px;color:#fde7c8}
.pftm{margin:6px 0 10px;padding:7px 10px;border-radius:10px;background:rgba(0,0,0,.35);font-size:13px;color:#fde7c8}.pftm b{color:#fde047;font-variant-numeric:tabular-nums}.pfbd{display:inline-block;margin-left:6px;padding:2px 7px;border-radius:5px;background:#fff;color:#111;font:800 9px/1.3 inherit;letter-spacing:.06em;vertical-align:middle}
.pfbgv{position:relative;width:100%;height:84px;border-radius:12px;overflow:hidden;opacity:.9}.pfbgv.pfbg1{background-color:#3b0f1a}.pfbgv.pfbg2{background-color:#78350f}`;document.head.appendChild(st)}
/* --- Reclamar todo el pase de una vez (un solo guardado) --- */
const pfPend=()=>PF.slice(0,N).map((it,i)=>({it,n:i+1})).filter(x=>x.it&&open(x.n)&&!shopOwns(x.it.id));
window.pfClaimAll=async function(){if(!S.me||S.pfBusy||!live())return;const l=pfPend();if(!l.length)return;S.pfBusy=true;
 const s=shopS(),al={...albOwn()},ids=[];
 for(const {it} of l){if(it.k==='al'){const c=ALB.find(x=>x.id===(it.card||'cl19_teorema'));if(!c)continue;al[c.id]=(al[c.id]||0)+1}ids.push(it.id)}
 const extra={};if(ids.includes('pf_e3')&&!(s.rx||{}).fz_copa){const t=Date.now();extra.rx={...s.rx,fz_copa:t,fz_fuego:t,fz_27:t}}
 const ok=await shopSave({...s,...extra,own:[...(Array.isArray(s.own)?s.own:[]),...ids],alb:al},'No se pudieron reclamar los premios.');
 S.pfBusy=false;if(ok){R();pfTodos(l.map(x=>x.it).filter(it=>ids.includes(it.id)))}};
function pfTodos(l){const o=document.createElement('div');o.className='pfall';o.innerHTML=`<h2>🎉 ¡${l.length} premios reclamados!</h2><div>Ya son tuyos. Los objetos están en tu baúl${l.some(x=>x.k==='al')?' y las cartas en tu álbum':''}.</div><div class="pfallg">${l.map((it,i)=>`<div class="pr-${it.r}" style="animation-delay:${i*.12}s"><i>${it.ic||'🎁'}</i><b>${it.nm}</b></div>`).join('')}</div><button class="btn">Ir al baúl</button><button class="btn s">Cerrar</button>`;
 const [ir,no]=o.querySelectorAll('button');ir.onclick=()=>{o.remove();S.bzG='';go('baul')};no.onclick=()=>o.remove();document.body.appendChild(o);try{SFX.horn()}catch(e){}}
{const v=VIEW.pase;VIEW.pase=function(){const h=v.apply(this,arguments),k=S.me&&live()?pfPend().length:0;if(!k)return h;
 const b=`<button class="btn" style="width:100%;margin:0 0 10px" onclick="pfClaimAll()">🎁 Reclamar todo (${k})</button>`;
 return h.includes('<div class="pftrk')?h.replace('<div class="pftrk',b+'<div class="pftrk'):h+b}}
/* --- BAÚL: todo lo que has comprado o ganado, por apartados --- */
const BZ_G=['suit','frame','title','fx','color','pack','card','extra','bg'],BZ_N={suit:'👕 Trajes',frame:'🖼️ Marcos',title:'🏷️ Títulos',fx:'✨ Efectos',color:'🎨 Colores',pack:'📋 Planillas',card:'🪪 Tarjetas',extra:'💎 Extras',bg:'🌸 Fondos animados'},BZ_R=['leg','epi','rar','com'],BZ_RN={leg:'Legendario',epi:'Épico',rar:'Raro',com:'Común'};window.BZ_G=BZ_G;window.BZ_N=BZ_N;window.BZ_R=BZ_R;window.BZ_RN=BZ_RN;
function pfBzCard(it,i){const eq=shopS()[KEY[it.k]]===it.id;return `<div class="shi own" style="--i:${i}"><span class="shrar r-${it.r}">${RN[it.r]}</span><span class="shtag">Tuyo</span>${pfPv(it)}<div class="shbd"><b>${it.nm}</b>${eq?`<button class="shbuy eq" onclick="pfEqId('${it.id}')">✓ En uso · Quitar</button>`:`<button class="shbuy own" onclick="pfEqId('${it.id}')">Equipar</button>`}</div></div>`}
function bzList(){const o=[],gm={fr:'frame',su:'suit',rx:'extra',bub:'extra',ins:'extra',tt:'title',th:'color',pl:'pack',bn:'card',bg:'bg',ng:'extra',fx:'fx'};
 try{SHOP.filter(x=>shopOwns(x.id)&&x.k!=='boost').forEach(x=>o.push({g:BZ_G.includes(x.k)?x.k:'extra',r:shopRar(x.p0||x.p||0)[0],n:x.n||'',h:i=>shopCard(x,i)}))}catch(e){}
 PF0.concat(PF).forEach(it=>{if(it.k!=='al'&&shopOwns(it.id))o.push({g:gm[it.k],r:it.r,n:it.nm,h:i=>pfBzCard(it,i)})});return o}
const bzSvg=`<svg class="bzsv" viewBox="0 0 120 110" aria-hidden="true"><ellipse cx="60" cy="104" rx="46" ry="5" fill="#0006"/><g class="bzrays" opacity=".0"><path d="M60 60L20 6M60 60L60 0M60 60L100 6" stroke="#fde047" stroke-width="6" stroke-linecap="round"/></g><g class="bzgems"><text x="38" y="52" font-size="16">💎</text><text x="62" y="46" font-size="18">⭐</text><text x="80" y="54" font-size="14">👑</text></g><rect x="16" y="56" width="88" height="46" rx="7" fill="#7c3f12"/><g fill="#5b2c0b"><rect x="16" y="70" width="88" height="3"/><rect x="16" y="86" width="88" height="3"/></g><rect x="22" y="56" width="10" height="46" fill="#f5c542"/><rect x="88" y="56" width="10" height="46" fill="#f5c542"/><g class="bzlid"><path d="M16 56a44 22 0 0 1 88 0z" fill="#9a4f17"/><rect x="22" y="40" width="10" height="16" fill="#f5c542"/><rect x="88" y="40" width="10" height="16" fill="#f5c542"/></g><rect x="52" y="60" width="16" height="20" rx="4" fill="#fde047" stroke="#a16207" stroke-width="2"/><circle cx="60" cy="68" r="3" fill="#7c2d12"/><path d="M60 70v6" stroke="#7c2d12" stroke-width="2.5"/><g class="bzst" fill="#fff"><path d="M12 34l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/><path d="M106 26l2 4 4 2-4 2-2 4-2-4-4-2 4-2z"/></g></svg>`;
function bzBox(){if(!S.me)return '';const a=bzList(),lg=a.filter(x=>x.r==='leg').length;return `<button class="bzbox" onclick="go('baul')" aria-label="Abrir mi baúl">${bzSvg}<span class="pftx"><em>MI COLECCIÓN</em><b>BAÚL</b><span>${a.length?`${a.length} objeto${a.length===1?'':'s'}${lg?` · ${lg} legendario${lg===1?'':'s'}`:''}`:'Aquí aparece todo lo que consigas'}</span></span><span class="pfgo">›</span></button>`}
window.bzR=r=>{S.bzR=r;R()};
VIEW.baul=function(){const back=`<button class="back" onclick="go('home')">‹ Ligas</button>`;
 if(!S.me)return back+`<div class="hero"><span class="kicker">Baúl</span><h1>Tu colección</h1><p>Crea una cuenta para guardar todo lo que consigas.</p></div><div style="height:14px"></div><button class="btn" onclick="openAuth('create')">Crear cuenta</button>`;
 const all=bzList(),cnt=r=>all.filter(x=>x.r===r).length,G=bzGrupos(all);
 const tile=(k,t,n)=>`<button class="bzf${k==='uso'?' uso':''}" onclick="bzG('${k}')"><b>${t}</b><span>${n} objeto${n===1?'':'s'} ›</span></button>`;
 return back+`<div class="bzhero">${bzSvg}<div><div class="pfh1">MI BAÚL</div><div class="mu" style="color:#ddd6fe">${all.length} objeto${all.length===1?'':'s'} · ${cnt('leg')} legendario${cnt('leg')===1?'':'s'} · ${cnt('epi')} épico${cnt('epi')===1?'':'s'} · ${cnt('rar')} raro${cnt('rar')===1?'':'s'} · ${cnt('com')} común${cnt('com')===1?'':'es'}</div></div></div><div class="bzfs">${G.uso.length?tile('uso','✅ En uso ahora',G.uso.length):''}${BZ_G.map(g=>G[g].length?tile(g,BZ_N[g],G[g].length):'').join('')}</div><!--bz-->`};
const bzGrupos=all=>{const G={uso:all.filter(x=>/En uso|Quitar/.test(x.h(0)))};BZ_G.forEach(g=>G[g]=all.filter(x=>x.g===g));return G};
function bzCarpeta(){const g=S.bzG,f=S.bzR||'all',l=bzGrupos(bzList())[g]||[],ord=x=>BZ_R.indexOf(x.r);
 const v=l.filter(x=>f==='all'||x.r===f).sort((a,b)=>ord(a)-ord(b)||a.n.localeCompare(b.n)),n=S.bzN||6,mas=v.length-n;
 return `<button class="back" onclick="bzG('')">‹ Volver al baúl</button><h2>${g==='uso'?'✅ En uso ahora':BZ_N[g]}</h2><div class="seg s4 bzch">${[['all','Todo'],...BZ_R.map(r=>[r,BZ_RN[r]])].map(([k,t])=>`<button class="${f===k?'on':''}" onclick="bzR('${k}')">${t} ${k==='all'?l.length:l.filter(x=>x.r===k).length}</button>`).join('')}</div><div class="shg bzq">${v.slice(0,n).map((x,i)=>x.h(i)).join('')}</div>${mas>0?`<button class="btn" style="width:100%;margin-top:12px" onclick="bzMas()">Ver ${Math.min(6,mas)} más</button>`:''}${v.length?'':'<p class="mu">No hay objetos aquí.</p>'}`}
window.bzG=g=>{S.bzG=g;S.bzR='all';S.bzN=6;R();scrollTo(0,0)};
window.bzMas=()=>{S.bzN=(S.bzN||6)+6;R()};
addEventListener('load',()=>{const v=VIEW.baul;VIEW.baul=function(){if(S.me&&S.bzG&&S.v==='baul')return bzCarpeta();
 const [a,b]=v.apply(this,arguments).split('<!--bz-->');
 return a+(b?`<details class="bzx"${S.bzX?' open':''} ontoggle="S.bzX=this.open"><summary>🏅 Maestría, reacciones y vitrina</summary>${b}</details>`:'')}});
{const st=document.createElement('style');st.textContent=`.bzfs{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px}.bzf{display:flex;flex-direction:column;gap:4px;text-align:left;padding:14px;border-radius:16px;border:1px solid var(--bd);background:var(--cd);color:inherit;cursor:pointer}.bzf.uso{grid-column:1/-1;border:2px solid #fde047}.bzf span{font-size:12px;color:var(--mu)}
.bzq .shi,.bzq .shi *,.bzq .shi *:before,.bzq .shi *:after{animation:none!important;transition:none!important}.bzx summary{padding:14px;border-radius:16px;border:1px solid var(--bd);background:var(--cd);font-weight:800;cursor:pointer;margin-bottom:12px}
.pfall{position:fixed;inset:0;z-index:9500;background:#05030dee;display:flex;flex-direction:column;align-items:center;gap:12px;padding:30px 16px;overflow:auto;color:#fff;text-align:center}.pfall h2{margin:0;color:#fde047}.pfallg{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;width:100%;max-width:420px}.pfallg div{display:flex;flex-direction:column;gap:4px;padding:10px 4px;border-radius:14px;border:2px solid var(--rc);background:#1e1b24;font-size:11px;animation:pfPop .45s cubic-bezier(.2,1.6,.4,1) both}.pfallg i{font-size:32px;font-style:normal}.pfall .btn{width:100%;max-width:420px;flex:none}
@keyframes pfPop{from{opacity:0;transform:scale(.2) rotate(-12deg)}}`;document.head.appendChild(st)}
{const st=document.createElement('style');st.textContent=`.bzbox{position:relative;display:flex;align-items:center;gap:10px;width:100%;margin:0 0 14px;padding:8px 14px 8px 6px;border-radius:22px;border:2px solid #a78bfa;background:radial-gradient(120% 140% at 15% 0%,rgba(167,139,250,.4),transparent 55%),linear-gradient(135deg,#312e81,#1e1b4b);color:#fff;text-align:left;cursor:pointer;overflow:hidden;animation:bzGlow 2.8s ease-in-out infinite}
.bzbox:after{content:'';position:absolute;top:0;bottom:0;width:60px;left:-80px;background:linear-gradient(100deg,transparent,rgba(255,255,255,.3),transparent);transform:skewX(-20deg);animation:pfShine 4s ease-in-out infinite 1s}.bzbox:active{transform:scale(.985)}.bzbox .pftx em{color:#c4b5fd}.bzbox .pftx b{text-shadow:0 2px 0 #1e1b4b}.bzbox .pfgo{color:#c4b5fd}.bzbox .pftx>span{color:#ddd6fe}
.bzsv{flex:0 0 96px;width:96px;height:auto;overflow:visible;position:relative;z-index:1}.bzlid{transform-box:fill-box;transform-origin:0 100%;animation:bzLid 3.4s ease-in-out infinite}.bzrays{animation:bzRay 3.4s ease-in-out infinite}.bzgems{animation:bzGem 3.4s ease-in-out infinite}.bzst{animation:pfTw 1.6s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
@keyframes bzLid{0%,15%{transform:rotate(0)}32%,72%{transform:rotate(-38deg) translateY(-2px)}90%,100%{transform:rotate(0)}}@keyframes bzRay{0%,15%{opacity:0}32%,72%{opacity:.8}90%,100%{opacity:0}}@keyframes bzGem{0%,15%{transform:translateY(18px);opacity:0}35%,70%{transform:translateY(-12px);opacity:1}90%,100%{transform:translateY(18px);opacity:0}}@keyframes bzGlow{50%{box-shadow:0 0 26px 2px rgba(167,139,250,.6)}}
.bzhero{display:flex;align-items:center;gap:12px;padding:10px 16px 10px 8px;border-radius:20px;border:2px solid #a78bfa;background:radial-gradient(120% 140% at 15% 0%,rgba(167,139,250,.4),transparent 55%),linear-gradient(135deg,#312e81,#1e1b4b);color:#fff;margin:6px 0 14px}.bzhero .bzsv{flex-basis:92px;width:92px}.bzhero .pfh1{color:#ddd6fe;text-shadow:0 2px 0 #1e1b4b}
.bzch{margin:0 0 14px;overflow-x:auto}.bzch button{white-space:nowrap}.bzsec{margin-bottom:18px}.bzsec h3{display:flex;align-items:center;gap:8px;margin:0 0 10px;font-size:16px}.bzsec h3 em{font-style:normal;font-size:12px;padding:2px 9px;border-radius:99px;background:var(--cd2);color:var(--mu)}`;document.head.appendChild(st)}
/* --- estilos --- */
{const st=document.createElement('style');st.textContent=`
.pfbox{position:relative;display:flex;align-items:center;gap:10px;width:100%;margin:0 0 14px;padding:10px 14px 10px 6px;border-radius:22px;border:2px solid #f5c542;background:radial-gradient(120% 140% at 85% 0%,rgba(245,197,66,.38),transparent 55%),linear-gradient(135deg,#7c1d2e,#3b0f1a);color:#fff;text-align:left;cursor:pointer;overflow:hidden;animation:pfGlow 2.4s ease-in-out infinite}
.pfbox:before{content:'';position:absolute;inset:0;background:repeating-linear-gradient(45deg,rgba(255,255,255,.05) 0 10px,transparent 10px 20px);pointer-events:none}
.pfbox:after{content:'';position:absolute;top:0;bottom:0;width:60px;left:-80px;background:linear-gradient(100deg,transparent,rgba(255,255,255,.35),transparent);transform:skewX(-20deg);animation:pfShine 3.6s ease-in-out infinite}
.pfbox:active{transform:scale(.985)}.pfsv{flex:0 0 112px;width:112px;height:auto;overflow:visible;position:relative;z-index:1}
.pftx{position:relative;z-index:1;flex:1;min-width:0;display:flex;flex-direction:column;gap:3px}.pftx em{font:800 10px/1 inherit;font-style:normal;letter-spacing:.14em;color:#fde047}.pftx b{font:900 22px/1.05 Impact,'Arial Black',sans-serif;letter-spacing:.02em;color:#fff;text-shadow:0 2px 0 #3b0f1a}.pftx>span:not(.pfbar){font-size:12px;color:#fde7c8;line-height:1.3}
.pfbar{display:block;height:7px;border-radius:9px;background:rgba(0,0,0,.4);overflow:hidden;margin-top:4px}.pfbar i{display:block;height:100%;border-radius:9px;background:linear-gradient(90deg,#fde047,#f59e0b);transition:width .6s}.pfbar.big{height:10px;margin:10px 0 6px}
.pfgo{position:relative;z-index:1;font:900 30px/1 inherit;color:#fde047}
.pfld{transform-origin:20px 52px;animation:pfLid 3s ease-in-out infinite}.pfhs{animation:pfHouse 3s ease-in-out infinite}.pfst{animation:pfTw 1.6s ease-in-out infinite;transform-box:fill-box;transform-origin:center}.pfbx{animation:pfBox 3s ease-in-out infinite;transform-box:fill-box;transform-origin:center bottom}
@keyframes pfLid{0%,18%{transform:translate(0,0) rotate(0)}34%,70%{transform:translate(-6px,-14px) rotate(-16deg)}88%,100%{transform:translate(0,0) rotate(0)}}
@keyframes pfHouse{0%,18%{transform:translateY(26px);opacity:0}34%,70%{transform:translateY(-4px);opacity:1}88%,100%{transform:translateY(26px);opacity:0}}
@keyframes pfBox{0%,100%{transform:scale(1)}30%{transform:scale(1.04,.97)}}@keyframes pfTw{50%{transform:scale(1.5) rotate(20deg);opacity:.5}}
@keyframes pfGlow{50%{box-shadow:0 0 26px 2px rgba(245,197,66,.6)}}@keyframes pfShine{0%,55%{left:-80px}100%{left:120%}}
.pfhero{padding:16px;border-radius:20px;border:2px solid #f5c542;background:radial-gradient(120% 140% at 85% 0%,rgba(245,197,66,.3),transparent 55%),linear-gradient(135deg,#7c1d2e,#3b0f1a);color:#fff;margin:6px 0 14px}.pfh1{font:900 28px/1 Impact,'Arial Black',sans-serif;color:#fde047;text-shadow:0 2px 0 #3b0f1a}.pfh2{font-weight:800;margin:4px 0 6px}.pfhero .mu{color:#fde7c8}.pfst2{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;font-size:13px}.pfst2 span{color:#fde7c8}
.pfpcs{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px}.pfpc{padding:12px;border-radius:16px;border:1px solid var(--bd);background:var(--cd);display:flex;flex-direction:column;gap:6px}.pfpc.best{border:2px solid #f5c542;box-shadow:0 0 18px -4px rgba(245,197,66,.6)}.pfpc .btn{margin-top:auto}.pfpc:only-child{grid-column:1/-1}
.pfg{display:grid;grid-template-columns:1fr 1fr;gap:12px}.pft{position:relative;display:flex;flex-direction:column;gap:5px;padding:10px;border-radius:16px;background:var(--cd);border:2px solid var(--rc,#475569);min-width:0}.pft b{font-size:14px;line-height:1.2}.pft small{font-size:11px;color:var(--rc)}.pft p{margin:0;font-size:11px;line-height:1.35;color:var(--mu);flex:1}
.pr-com{--rc:#94a3b8}.pr-rar{--rc:#60a5fa}.pr-epi{--rc:#c084fc}.pr-leg{--rc:#fbbf24}.pft.pr-epi{box-shadow:0 0 14px -3px var(--rc)}.pft.pr-leg{box-shadow:0 0 20px -2px var(--rc);animation:pfGlow 2.4s ease-in-out infinite}.pft.rdy{animation:pfRdy 1.4s ease-in-out infinite}@keyframes pfRdy{50%{transform:scale(1.025)}}
.pfn{position:absolute;top:-8px;left:-6px;z-index:2;width:26px;height:26px;border-radius:50%;background:var(--rc);color:#111;font:900 13px/26px inherit;font-style:normal;text-align:center}
.pfa{position:relative;height:74px;border-radius:11px;overflow:hidden;display:flex;align-items:center;justify-content:center;background:#1e1b24}.pfa span{font-size:36px;position:relative;z-index:1;animation:pfBob 2.6s ease-in-out infinite}.pfa.lk{filter:grayscale(.85) brightness(.6)}.pfa.big{width:min(70vw,260px);height:160px;margin:10px auto}.pfa.big span{font-size:72px}@keyframes pfBob{50%{transform:translateY(-4px) rotate(4deg)}}
.pft.pr-epi .pfa:after,.pft.pr-leg .pfa:after,.pfrv .pfa:after{content:'';position:absolute;inset:0;background:linear-gradient(115deg,transparent 35%,rgba(255,255,255,.4) 50%,transparent 65%);background-size:260% 100%;animation:pfFoil 3.2s linear infinite}@keyframes pfFoil{from{background-position:130% 0}to{background-position:-130% 0}}
.a1,.a9{background:linear-gradient(135deg,#1f2937,#475569)}.a2{background:repeating-linear-gradient(0deg,rgba(220,38,38,.55) 0 9px,transparent 9px 18px),repeating-linear-gradient(90deg,rgba(220,38,38,.55) 0 9px,transparent 9px 18px),#fef3c7}.a3{background:linear-gradient(135deg,#7f1d1d,#fde7c8)}.a4,.a8,.a13{background:linear-gradient(135deg,#1e1b4b,#7c1d2e)}.a5{background:#92400e;box-shadow:inset 0 0 0 5px #f5c542}.a6{background:#fbcfe8}.a7{background:#111}.a7 span{filter:drop-shadow(0 0 8px #fbbf24)}.a10{background:linear-gradient(160deg,#f59e0b,#7c2d12)}.a11{background:repeating-linear-gradient(0deg,transparent 0 11px,rgba(120,53,15,.25) 11px 12px),#fef3c7}.a12{background:linear-gradient(160deg,#166534,#14532d)}.a14{background:linear-gradient(#78350f,#f59e0b)}.a15{background:linear-gradient(135deg,#b45309,#fde047)}
.pfb{width:100%;padding:8px;border-radius:10px;border:0;background:var(--ac);color:#1A1300;font-weight:800;cursor:pointer}.pfb.s{background:var(--bg2);color:var(--tx);border:1px solid var(--bd)}.pfb.on{background:#16a34a;color:#fff}.pfb.go{background:linear-gradient(90deg,#fde047,#f59e0b)}.pflk{font-size:12px;text-align:center;padding:8px;border-radius:10px;background:rgba(0,0,0,.25);color:var(--mu)}
.pfrv{position:fixed;inset:0;z-index:300;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 50% 40%,color-mix(in srgb,var(--rc,#f5c542) 40%,#000),rgba(0,0,0,.9) 70%);overflow:hidden;animation:pfIn .35s ease-out}@keyframes pfIn{from{opacity:0}}
.pfrvin{position:relative;z-index:2;text-align:center;padding:20px;max-width:340px;color:#fff;animation:pfPop .6s cubic-bezier(.2,1.4,.4,1)}@keyframes pfPop{from{transform:scale(.3);opacity:0}}.pfrvk{font:900 12px/1 inherit;letter-spacing:.2em;text-transform:uppercase;color:var(--rc,#fde047)}.pfrvh{font:900 26px/1.1 Impact,'Arial Black',sans-serif;margin:6px 0}.pfrvb{display:flex;flex-direction:column;gap:8px;margin-top:14px}
.pfsp{position:absolute;top:-30px;font-style:normal;font-size:22px;animation:pfFall 3.2s linear infinite;pointer-events:none}@keyframes pfFall{to{transform:translateY(110vh) rotate(360deg)}}
.pf-pl.pf-2{background:repeating-linear-gradient(0deg,rgba(220,38,38,.22) 0 14px,transparent 14px 28px),repeating-linear-gradient(90deg,rgba(220,38,38,.22) 0 14px,transparent 14px 28px),#fef3c7!important;--tx:#3b1d12;--mu:#7c4a2d;--cd:rgba(255,251,235,.92);--bg2:#fde7c8;--bd:#b4232f;border:3px solid #b4232f!important}
.pf-pl.pf-11{background:repeating-linear-gradient(0deg,transparent 0 27px,rgba(120,53,15,.2) 27px 28px),#fef3c7!important;--tx:#3b1d12;--mu:#7c4a2d;--cd:rgba(255,251,235,.9);--bg2:#fde7c8;--bd:#b45309;border:3px dashed #b45309!important;font-family:'Segoe Print','Comic Sans MS',cursive}
.pfng{position:relative}.pfng:after{content:'';position:absolute;top:0;bottom:0;width:30%;left:-40%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.8),transparent);animation:pfShine 3s ease-in-out infinite;-webkit-text-fill-color:initial;mix-blend-mode:overlay;pointer-events:none}
.pbn.bn-pf5,.bnv.bn-pf5{background:linear-gradient(135deg,#92400e,#451a03);box-shadow:inset 0 0 0 4px #f5c542,inset 0 0 0 7px #92400e}.pbn.bn-pf12,.bnv.bn-pf12{background:radial-gradient(circle at 20% 80%,#22c55e55,transparent 40%),radial-gradient(circle at 80% 20%,#f5c54255,transparent 40%),linear-gradient(160deg,#166534,#14532d);background-size:200% 200%,200% 200%,100% 100%;animation:bnMove 8s ease infinite}
#pfbg{position:fixed;inset:0;z-index:1;pointer-events:none;opacity:.3;overflow:hidden}.pfbg1{background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='90' height='90'%3E%3Cg fill='%23f472b6'%3E%3Ccircle cx='22' cy='14' r='7'/%3E%3Ccircle cx='32' cy='22' r='7'/%3E%3Ccircle cx='28' cy='34' r='7'/%3E%3Ccircle cx='16' cy='34' r='7'/%3E%3Ccircle cx='12' cy='22' r='7'/%3E%3C/g%3E%3Ccircle cx='22' cy='25' r='5' fill='%23fde047'/%3E%3Cpath d='M62 60q12-10 20 0q-10 10-20 0z' fill='%2322c55e'/%3E%3C/svg%3E");animation:pfSway 9s ease-in-out infinite alternate}@keyframes pfSway{from{background-position:0 0;transform:translateX(-8px)}to{background-position:45px 22px;transform:translateX(8px)}}
.pfbg2{background:radial-gradient(90% 60% at 50% 100%,rgba(253,186,116,.7),transparent 70%)}.pfbg2 i{position:absolute;bottom:-40px;width:46px;height:120px;border-radius:50%;background:rgba(255,255,255,.55);filter:blur(16px);animation:pfSteam 7s ease-in infinite}@keyframes pfSteam{from{transform:translateY(0) scaleX(.8);opacity:0}25%{opacity:.8}to{transform:translateY(-70vh) scaleX(1.6);opacity:0}}@keyframes pfDust{to{background-position:0 0,0 260px,0 340px,0 300px,0 220px}}`;document.head.appendChild(st)}
window.P27={PF,PF0,KEY,get tile(){return pfTile},set tile(f){pfTile=f}};
}

/* --- estilos del pase de Navidad --- */
{const st=document.createElement('style');st.textContent=`
.pfbox{background:radial-gradient(120% 140% at 85% 0%,rgba(245,197,66,.3),transparent 55%),linear-gradient(135deg,#14532d,#052e16)}.pfbox .pftx b{text-shadow:0 2px 0 #052e16}
.pfhero{background:radial-gradient(120% 140% at 85% 0%,rgba(245,197,66,.28),transparent 55%),linear-gradient(135deg,#14532d,#052e16)}.pfh1{text-shadow:0 2px 0 #052e16}.pfside{background:linear-gradient(160deg,#14532d,#052e16)}
.pfsv .pfor{animation:pfOr 1.8s ease-in-out infinite}.pfsv .pfor:nth-of-type(2n){animation-delay:.6s}.pfsv .pfor:nth-of-type(3n){animation-delay:1.1s}@keyframes pfOr{50%{opacity:.25}}
.xa1,.xa9{background:linear-gradient(135deg,#14532d,#166534)}.xa2{background:repeating-linear-gradient(45deg,#dc2626 0 12px,#fff 12px 24px)}.xa3{background:linear-gradient(135deg,#052e16,#34a46f)}.xa4,.xa8,.xa13{background:linear-gradient(135deg,#0c1a3d,#14532d)}.xa5{background:#b91c1c;box-shadow:inset 0 0 0 5px #f5c542}.xa6{background:linear-gradient(#3a0d0d,#ea580c)}.xa7{background:linear-gradient(135deg,#082f49,#0369a1)}.xa7 span{filter:drop-shadow(0 0 8px #bae6fd)}.xa10{background:linear-gradient(160deg,#064e3b,#6d28d9)}.xa11{background:repeating-linear-gradient(0deg,transparent 0 11px,rgba(37,99,235,.2) 11px 12px),#fff7e6}.xa12{background:radial-gradient(circle,#bae6fd55,transparent 55%),linear-gradient(160deg,#0f2a5a,#1e3a8a)}.xa14{background:linear-gradient(#0b1230,#1e3a8a)}.xa15{background:linear-gradient(135deg,#b91c1c,#fde047)}
.pf-pl.pf-x2{background:linear-gradient(#fff8f1,#fff8f1) padding-box,repeating-linear-gradient(45deg,#dc2626 0 10px,#fff 10px 20px) border-box!important;--tx:#3b1d12;--mu:#7c4a2d;--cd:rgba(255,255,255,.93);--bg2:#ffe4e6;--bd:#dc2626;border:6px solid transparent!important}
.pf-pl.pf-x11{background:radial-gradient(circle at 93% 7%,#dc2626 0 11px,#991b1b 12px 14px,transparent 15px),repeating-linear-gradient(0deg,transparent 0 27px,rgba(37,99,235,.2) 27px 28px),#fff7e6!important;--tx:#14391f;--mu:#4b6b53;--cd:rgba(255,251,240,.92);--bg2:#fde8c8;--bd:#b91c1c;border:3px double #b91c1c!important;font-family:'Segoe Print','Comic Sans MS',cursive}
.ngr.pfice{background-image:linear-gradient(90deg,#38bdf8,#e0f2fe,#fff,#7dd3fc,#38bdf8);background-size:250% 100%;filter:drop-shadow(0 0 6px rgba(125,211,252,.7))}
.pbn.bn-pfx5,.bnv.bn-pfx5{background:linear-gradient(90deg,transparent 45%,#f5c542 45% 55%,transparent 55%),linear-gradient(0deg,transparent 38%,#f5c542 38% 48%,transparent 48%),radial-gradient(ellipse 26px 15px at calc(50% - 22px) 12%,#fde047 0 55%,transparent 58%),radial-gradient(ellipse 26px 15px at calc(50% + 22px) 12%,#fde047 0 55%,transparent 58%),linear-gradient(135deg,#b91c1c,#7f1d1d);box-shadow:inset 0 0 0 3px rgba(255,255,255,.25)}
.pbn.bn-pfx12,.bnv.bn-pfx12{background:radial-gradient(circle at 82% 50%,rgba(186,230,253,.5) 0 30px,rgba(125,211,252,.28) 31px 34px,transparent 35px) 0 0/100% 100% no-repeat,radial-gradient(circle,#fff 0 1.6px,transparent 2.4px) 0 0/46px 46px,radial-gradient(circle,#e0f2fe 0 1.2px,transparent 2px) 18px 12px/31px 31px,linear-gradient(160deg,#0f2a5a,#1e3a8a);animation:pfSnowBn 9s linear infinite;box-shadow:inset 0 0 0 3px rgba(186,230,253,.45)}
@keyframes pfSnowBn{to{background-position:0 0,0 46px,18px 43px,0 0}}
.pfbg3{background:radial-gradient(90% 55% at 50% 108%,rgba(251,146,60,.9),rgba(220,38,38,.4) 48%,transparent 75%);animation:pfFlame 3s ease-in-out infinite alternate}@keyframes pfFlame{from{filter:brightness(.85)}to{filter:brightness(1.2)}}
.pfbg3 i{position:absolute;bottom:-8px;width:5px;height:5px;border-radius:50%;background:#fdba74;box-shadow:0 0 8px #fb923c;animation:pfEmber 5s ease-in infinite}@keyframes pfEmber{from{transform:translate(0,0) scale(1);opacity:0}15%{opacity:1}to{transform:translate(20px,-60vh) scale(.3);opacity:0}}
.pfbg3 b{position:absolute;top:-4px;font-size:30px;font-weight:400;transform-origin:50% 0;animation:pfSock 4s ease-in-out infinite alternate}@keyframes pfSock{from{transform:rotate(-7deg)}to{transform:rotate(7deg)}}
.pfbg4{background:radial-gradient(circle at 84% 13%,#fff7d6 0 14px,rgba(253,230,138,.55) 15px 26px,transparent 28px),radial-gradient(2px 2px at 12% 22%,#fff,transparent),radial-gradient(2px 2px at 30% 12%,#fff,transparent),radial-gradient(2px 2px at 52% 28%,#fff,transparent),radial-gradient(2px 2px at 70% 9%,#fff,transparent),radial-gradient(1.5px 1.5px at 22% 40%,#fff,transparent),radial-gradient(1.5px 1.5px at 62% 44%,#fff,transparent),linear-gradient(#0b1b4a,rgba(30,58,138,.5) 60%,transparent);animation:pfTwk 5s ease-in-out infinite alternate}@keyframes pfTwk{from{filter:brightness(.8)}to{filter:brightness(1.15)}}
.pfbg4 .pfsl{position:absolute;top:18%;left:0;font-style:normal;font-size:34px;animation:pfSleigh 16s linear infinite}@keyframes pfSleigh{from{transform:translate(-15vw,0) rotate(-6deg)}50%{transform:translate(50vw,-18px) rotate(4deg)}to{transform:translate(115vw,6px) rotate(-6deg)}}
.pfbgv.pfbg3{background-color:#3a0d0d}.pfbgv.pfbg4{background-color:#0b1230}.pfbgv.pfbg3 i{animation-name:pfEmberV}.pfbgv.pfbg4 .pfsl{animation:pfSleighV 6s linear infinite}
@keyframes pfEmberV{from{transform:translate(0,0) scale(1);opacity:0}15%{opacity:1}to{transform:translate(8px,-70px) scale(.3);opacity:0}}@keyframes pfSleighV{from{transform:translate(-30px,6px) rotate(-6deg)}to{transform:translate(260px,-4px) rotate(-2deg)}}
.pflk2{width:100%;margin:12px 0}.pflkfx{font-size:84px;margin:14px 0;animation:pfBob 2.6s ease-in-out infinite}
.pflkth{margin:12px auto;width:min(70vw,250px);border:2px solid;border-radius:16px;overflow:hidden;background:#10131c;text-align:left}.pflkth>div{padding:10px 12px;font-weight:900;color:#111}.pflkth p{margin:0;padding:12px;display:flex;flex-direction:column;gap:7px}.pflkth p i{display:block;height:8px;border-radius:6px}.pflkth button{display:block;margin:0 12px 12px;padding:8px 16px;border:0;border-radius:10px;color:#111;font-weight:800}
`;document.head.appendChild(st)}

/* ===== FMS World Series 2025: ronda extra 12x12 (6 patrones por MC) + insignia de micrófono del equipo ===== */
{
let ACT_BASE=null;
const WS12=()=>[{k:'12x12',max:10}];
/* Planilla actual de temporadas viejas: mismas rondas que su planilla antigua (todas de 0 a 10, la acapela de 0 a 4) */
const A10=(...n)=>n.map(k=>({k,max:10}));
const AC4={k:'ACAPELLA',max:4};
const ACT_OLD={'2017':[...A10('EASY','HARD','TEMÁTICA 1','TEMÁTICA 2','RANDOM','IDA','VUELTA'),AC4,...A10('DELUXE')]};
['2018','2019','2020','2021'].forEach(y=>{ACT_OLD[y]=ACT_OLD['2017'].map(x=>({...x}))});
ACT_OLD['2023']=[...A10('INCREMENTAL','RANDOM','IDA','VUELTA'),AC4,...A10('DELUXE')];
function actSync(l,t){let rows=null;const base=ACT_BASE||ACT.map(x=>({...x}));
 if(l&&l.i==='ws'&&t==='2025')rows=WS12().concat(base);
 else if(l&&l.i==='rl'&&!S.libre)rows=A10('ESTÍMULOS 1','ESTÍMULOS 2','IDA','VUELTA','DELUXE');
 else if(l&&l.i==='in'&&t==='2020'&&!S.libre&&!S.duelOn&&S.bt&&/Fase de grupos/.test(S.bt.j||''))rows=A10('INCREMENTAL','8X8');
 else if(!S.libre&&!S.duelOn&&ACT_OLD[t])rows=ACT_OLD[t];
 {const po=window.plAct&&window.plAct(l,t);if(po)rows=po}
 const ov=window.__actOvr;
 if(ov&&ov.join('|')!==(rows||base).map(x=>x.k).join('|'))rows=ov.map(k=>({k:String(k),max:/^ACAPELLA/i.test(k)?4:10}));
 if(rows){if(!ACT_BASE)ACT_BASE=base;ACT.splice(0,ACT.length,...rows.map(x=>({...x})))}
 else if(ACT_BASE){ACT.splice(0,ACT.length,...ACT_BASE);ACT_BASE=null}}
window.actRestore=function(){if(ACT_BASE){ACT.splice(0,ACT.length,...ACT_BASE);ACT_BASE=null}};
{const _fr=fmtRounds;fmtRounds=function(f,l){actSync(l,S.temp);const r=_fr(f,l);return(f!=='actual'&&!S.libre&&!S.duelOn&&l&&l.i==='ws'&&S.temp==='2025')?[{n:'12x12',p:[{c:6}]}].concat(r):r}}
{const _a=applyTheme;applyTheme=function(){if(S.v!=='vote'&&ACT_BASE)actSync(null,'');_a();try{bdLoad()}catch(e){}}}
/* --- insignia: micrófono dentro de un hexágono dorado, solo para quien tú le des desde Equipo --- */
function bdLoad(){if(S.bdg!==undefined||!S.me)return;S.bdg={};try{const j=JSON.parse(localStorage.getItem('vfms_bdg')||'null');if(j&&j.o&&Date.now()-j.at<216e5){S.bdg=j.o;return}}catch(e){}try{const fm=FB.fm;fm.getDocs(fm.collection(FB.db,'insignias')).then(q=>{const o={};q.docs.forEach(d=>{o[d.id]=1});S.bdg=o;try{localStorage.setItem('vfms_bdg',JSON.stringify({at:Date.now(),o}))}catch(e){}R()}).catch(()=>{})}catch(e){}}
const BD_SVG=window.BD_SVG='<svg viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="bdg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset=".5" stop-color="#f5c542"/><stop offset="1" stop-color="#a16207"/></linearGradient></defs><polygon points="12,1 21.5,6.5 21.5,17.5 12,23 2.5,17.5 2.5,6.5" fill="url(#bdg)"/><polygon points="12,3.6 19.3,7.8 19.3,16.2 12,20.4 4.7,16.2 4.7,7.8" fill="#15110a"/><polygon points="12,5 18,8.5 18,15.5 12,19 6,15.5 6,8.5" fill="none" stroke="#fff" stroke-width=".7" opacity=".9"/><rect x="10" y="7.2" width="4" height="7" rx="2" fill="#fde047"/><path d="M8.3 12.6a3.7 3.7 0 0 0 7.4 0M12 16.3v2" fill="none" stroke="#fde047" stroke-width="1.3" stroke-linecap="round"/></svg>';
{const _af=avFr;avFr=function(u,cls,fr){const h=_af(u,cls,fr);return(u&&u.uid&&S.bdg&&S.bdg[u.uid])?`<span class="vbw">${h}<i class="vbd" title="Equipo de la página">${BD_SVG}</i></span>`:h}}
window.collabBd=async function(uid,v){if(!isAdmin())return;const fm=FB.fm,c0=(S.collabs||[]).find(x=>x.uid===uid);
 try{if(v)await fm.setDoc(fm.doc(FB.db,'insignias',uid),{u:(c0&&c0.u)||'',ts:Date.now()});else await fm.deleteDoc(fm.doc(FB.db,'insignias',uid));
  await fm.setDoc(fm.doc(FB.db,'collabs',uid),{bd:!!v},{merge:true});if(c0)c0.bd=!!v;S.bdg=S.bdg||{};if(v)S.bdg[uid]=1;else delete S.bdg[uid];S.collabMsg=v?'Ahora tiene la insignia del micrófono en su foto.':'Ya no tiene la insignia.'}
 catch(e){S.collabMsg='No se pudo cambiar la insignia. ¿Ya publicaste la regla nueva «insignias» en Firestore?'}R()};
{const st=document.createElement('style');st.textContent='.vbw{position:relative;display:inline-flex;flex:none;vertical-align:middle;line-height:0}.vbd{position:absolute;top:-5px;left:-5px;width:42%;min-width:15px;max-width:26px;aspect-ratio:1;z-index:3;filter:drop-shadow(0 1px 2px rgba(0,0,0,.6));animation:vbPulse 3.2s ease-in-out infinite;pointer-events:none}.vbd svg{width:100%;height:100%;display:block}@keyframes vbPulse{50%{filter:drop-shadow(0 0 5px rgba(253,224,71,.9))}}';document.head.appendChild(st)}
}

/* Insignia también en la foto grande del perfil (ahí el perfil público no trae el uid dentro del usuario, pero sí se conoce por el punto de «activo ahora») */
{const _wd=withDot;withDot=function(uid,html){const h=_wd(uid,html);return(uid&&S.bdg&&S.bdg[uid]&&String(h).indexOf('vbd')<0)?`<span class="vbw">${h}<i class="vbd" title="Equipo de la página">${window.BD_SVG}</i></span>`:h}}
{const st=document.createElement('style');st.textContent='.pbn .vbd{width:38px;max-width:38px;top:-3px;left:-3px}.pbn .vbw{overflow:visible}';document.head.appendChild(st)}

/* ===== LUCK RAP + MASCOTA EVOLUTIVA + VITRINA ===== */
const LK_START=Date.parse('2026-11-16T12:00:00-04:00'),LK_COIN=300,LK_PITY=50;
const LK_W={leg:1,epi:3,rar:6.5,com:17.5},LK_RN={leg:'Legendario',epi:'Épico',rar:'Raro',com:'Común'},LK_RC={leg:'#F5B301',epi:'#A855F7',rar:'#3B82F6',com:'#9CA3AF'};
const LK=[
 {id:'frame_barrio',r:'com',n:'Marco Barrio',ic:'🧱',d:'Marco de ladrillo con brillo cálido.'},
 {id:'frame_calle',r:'rar',n:'Marco Neón Callejero',ic:'💡',d:'Aro que alterna rosa y celeste como un letrero de neón.'},
 {id:'title_novato',r:'com',n:'Título: Novato del Micro',ic:'🎙️',d:'Título para tu perfil.'},
 {id:'title_fantasma',r:'rar',n:'Título: Rimador Fantasma',ic:'👻',d:'Título para tu perfil.'},
 {id:'lk_vitrina',r:'epi',n:'Vitrina de trofeos',ic:'🏆',d:'Una vitrina en tu baúl para lucir los trofeos que te entregue el desarrollador.'},
 {id:'bn_asfalto',r:'com',n:'Fondo Asfalto',ic:'🛣️',d:'Fondo de perfil con textura de calle.'},
 {id:'bn_calle',r:'rar',n:'Fondo Neón Calle',ic:'🌃',d:'Fondo de perfil animado con luces de neón.'},
 {id:'title_voz',r:'com',n:'Título: Voz del Barrio',ic:'🏘️',d:'Título para tu perfil.'},
 {id:'lk_suerte',r:'rar',n:'Suerte legendaria · 3 días',ic:'🍀',d:'Durante 3 días tienes más probabilidad de sacar cartas legendarias en el álbum.'}];
TITLES.novato={t:'Novato del Micro',ic:'🎙️'};TITLES.vozbarrio={t:'Voz del Barrio',ic:'🏘️'};TITLES.fantasma={t:'Rimador Fantasma',ic:'👻'};
TT_TIER.novato='com';TT_TIER.vozbarrio='com';TT_TIER.fantasma='rar';FRAME_IDS.push('barrio','calle');
SHOP_BASE.push({id:'lk_vitrina',k:'extra',n:'Vitrina de trofeos',d:'Una vitrina en tu baúl para lucir los trofeos que te entregue el desarrollador.',p:1000,nw:1});
SHOP_BASE.push(
 {id:'frame_barrio',k:'frame',n:'Marco Barrio',d:'Marco de ladrillo con brillo cálido. Solo sale en la ruleta.',p:100,fr:'barrio',nw:1,until:1},
 {id:'frame_calle',k:'frame',n:'Marco Neón Callejero',d:'Aro que alterna rosa y celeste como un letrero de neón. Solo sale en la ruleta.',p:200,fr:'calle',nw:1,until:1},
 {id:'title_novato',k:'title',n:'Novato del Micro',d:'Título exclusivo de la ruleta. Aparece debajo de tu nombre.',p:100,tt:'novato',nw:1,until:1},
 {id:'title_voz',k:'title',n:'Voz del Barrio',d:'Título exclusivo de la ruleta. Aparece debajo de tu nombre.',p:100,tt:'vozbarrio',nw:1,until:1},
 {id:'title_fantasma',k:'title',n:'Rimador Fantasma',d:'Título exclusivo de la ruleta. Aparece debajo de tu nombre.',p:200,tt:'fantasma',nw:1,until:1},
 {id:'bn_asfalto',k:'extra',n:'Fondo Asfalto',d:'Tu perfil con textura de calle. Solo sale en la ruleta.',p:100,eq:['bn','bn_asfalto'],bn:'bn-asfalto',nw:1,until:1},
 {id:'bn_calle',k:'extra',n:'Fondo Neón Calle',d:'Tu perfil con luces de neón que se mueven. Solo sale en la ruleta.',p:200,eq:['bn','bn_calle'],bn:'bn-calle',nw:1,until:1});
_shopAll=null;
function lkS(){return (S.me&&S.me.lk)||{}}
function lkOwn(id){return (lkS().owned||[]).includes(id)||((id.indexOf('lk_')!==0||id==='lk_vitrina')&&shopOwns(id))}
function lkTickets(){if(!S.me||!S.myVotes)return 0;const n=S.myVotes.filter(v=>isLgVote(v)&&v.ts>=LK_START).length;return Math.max(0,n+(+lkS().bt||0)-(+lkS().spent||0))}
const tkSvg=(w=26)=>`<svg viewBox="0 0 40 26" width="${w}" height="${Math.round(w*26/40)}" aria-hidden="true" style="vertical-align:middle"><path d="M3 2h34a2 2 0 0 1 2 2v5a4 4 0 0 0 0 8v5a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2v-5a4 4 0 0 0 0-8V4a2 2 0 0 1 2-2z" fill="#FACC15" stroke="#CA8A04"/><rect x="17.5" y="5" width="5" height="10" rx="2.5" fill="#422006"/><path d="M14.5 12a5.5 5.5 0 0 0 11 0" fill="none" stroke="#422006" stroke-width="1.6" stroke-linecap="round"/><path d="M20 17.5V21M16.5 21h7" stroke="#422006" stroke-width="1.6" stroke-linecap="round"/></svg>`;
function lkDraw(own,pity){const pool=LK.filter(x=>!own.has(x.id));if(!pool.length)return null;let p=pool;
 if(pity>=LK_PITY-1){const hi=pool.filter(x=>x.r==='epi'||x.r==='leg');if(hi.length)p=hi;else{const rr=pool.filter(x=>x.r==='rar');if(rr.length)p=rr}}
 let k=Math.random()*p.reduce((a,x)=>a+LK_W[x.r],0);for(const x of p){if((k-=LK_W[x.r])<0)return x}return p[p.length-1]}
/* ===== Probabilidades de cartas (panel admin > Cartas): rareza y repetidas. Se guarda en config/economia (campos pk y pkTs), sin reglas nuevas de Firestore ===== */
const PK={ts:0,c:null};
function pkClean(c){if(!c||typeof c!=='object')return null;const r={};let s=0;for(const k of ['com','rar','epi','leg']){const v=+(c.r&&c.r[k]);if(!(v>=0&&v<=100))return null;r[k]=v;s+=v}if(!(s>0))return null;const p=c.p==null||c.p===''?null:+c.p;if(p!=null&&!(p>=0&&p<=100))return null;return {r,p}}
function pkSync(d){if(!d||d.pkTs===undefined||d.pkTs===PK.ts)return;let c=null;try{c=pkClean(JSON.parse(d.pk||'null'))}catch(e){}PK.ts=d.pkTs;PK.c=c;if(S.v==='admin')try{R()}catch(e){}}
/* Primero se elige la rareza (según los % del admin) y dentro de esa rareza se decide si sale repetida o nueva (según el % de repetidas). Si no hay nuevas (o no tienes ninguna de esa rareza) sale de lo que haya. */
function pkPick(pool,own,lucky){const C=PK.c;if(!C||!pool||!pool.length)return null;own=own||{};
 const by={com:[],rar:[],epi:[],leg:[]};pool.forEach(c=>{if(by[c.r])by[c.r].push(c)});
 const all=Object.keys(by).filter(k=>by[k].length),ks=all.filter(k=>C.r[k]>0),ks2=ks.length?ks:all;
 const w=ks2.map(k=>(ks.length?C.r[k]:1)*(lucky&&k==='leg'?4:1));
 let t=Math.random()*w.reduce((a,b)=>a+b,0),k=ks2[ks2.length-1];for(let i=0;i<ks2.length;i++){if((t-=w[i])<0){k=ks2[i];break}}
 const L=by[k],have=L.filter(c=>(own[c.id]||0)>0),neu=L.filter(c=>!((own[c.id]||0)>0));let src=L;
 if(C.p!=null){if(have.length&&neu.length)src=Math.random()*100<C.p?have:neu;else src=have.length?have:neu}
 return src[Math.floor(Math.random()*src.length)]}
function albPick(own){const on=S.me&&S.me.lk&&+S.me.lk.lg>Date.now();const q=pkPick(ALBP,own||albOwn(),on);if(q)return q;if(!on)return ALBP[Math.floor(Math.random()*ALBP.length)];const w=ALBP.map(c=>c.r==='leg'?4:1);let k=Math.random()*w.reduce((a,b)=>a+b,0);for(let i=0;i<ALBP.length;i++){if((k-=w[i])<0)return ALBP[i]}return ALBP[0]}
window.lkTog=()=>{if(S.lkBusy)return;S.lkPrem=!S.lkPrem;R()};
window.lkClose=()=>{const o=document.getElementById('lkov');if(o)o.remove();S.lkBusy=false;R()};
function lkParts(el,n){const f=['⭐','🎤','🪙','✨','🎶'];for(let i=0;i<n;i++){const s=document.createElement('span');s.className='lkfl';s.textContent=f[i%f.length];s.style.cssText=`left:${Math.random()*94}%;animation-duration:${2.4+Math.random()*2.4}s;animation-delay:${Math.random()*1.4}s`;el.appendChild(s)}}
function lkResult(got){const old=document.getElementById('lkov');if(old)old.remove();
 const ord={leg:0,epi:1,rar:2,com:3},l=[...got].sort((a,b)=>ord[a.r]-ord[b.r]),best=l[0],el=document.createElement('div');el.id='lkov';el.className='lkov t-'+best.r;el.style.setProperty('--rc',LK_RC[best.r]);
 const card=(x,i)=>`<div class="lkc t-${x.r}" style="--rc:${LK_RC[x.r]};--i:${i}"><i>${x.ic}</i><b>${esc(x.n)}</b><span>${LK_RN[x.r]}</span></div>`;
 el.innerHTML=`<div class="lkrays"></div><div class="lkst"><div class="lktt">${got.length>1?'¡Tus premios!':'¡Desbloqueaste!'}</div><div class="lkgr${l.length>1?' multi':''}">${l.map(card).join('')}</div><div class="lksb">Todo se guardó en tu Baúl 🎒</div><button class="btn" onclick="lkClose()">Seguir</button><button class="btn s" onclick="lkClose();go('baul')">Ver mi baúl</button></div>`;
 document.body.appendChild(el);lkParts(el,best.r==='leg'||best.r==='epi'?30:14);
 try{(best.r==='leg'||best.r==='epi')?SFX.ach():SFX.coin()}catch(e){}try{if(best.r==='leg'||best.r==='epi')navigator.vibrate&&navigator.vibrate([60,40,120])}catch(e){}}
async function lkSpin(n){return;/* Luck Rap eliminada */
 if(!S.me||S.lkBusy)return;const own=new Set(LK.filter(x=>lkOwn(x.id)).map(x=>x.id)),left=LK.length-own.size;if(left<=0)return;
 const cnt=1,tk=lkTickets(),useT=tk>=1,cost=useT?cnt:LK_COIN,b0=coinBal();
 if(!useT&&b0<cost){try{achFail('Te faltan '+(cost-b0)+' monedas.')}catch(e){}return}
 let pity=+lkS().pity||0;const got=[];for(let i=0;i<cnt;i++){const it=lkDraw(own,pity);own.add(it.id);got.push(it);pity=(it.r==='epi'||it.r==='leg')?0:pity+1}
 const fm=FB.fm,ref=fm.doc(FB.db,'users',S.me.uid),up={'lk.pity':pity,'lk.pulls':fm.increment(cnt),'lk.owned':fm.arrayUnion(...got.map(x=>x.id))};
 if(useT)up['lk.spent']=fm.increment(cnt);else up['shop.spent']=fm.increment(cost);
 const shIds=got.filter(x=>x.id.indexOf('lk_')!==0).map(x=>x.id);if(shIds.length)up['shop.own']=fm.arrayUnion(...shIds);
 let lg=+lkS().lg||0;if(got.some(x=>x.id==='lk_suerte')){lg=Math.max(Date.now(),lg)+3*864e5;up['lk.lg']=lg}
 S.lkBusy=true;document.querySelectorAll('.lkgo').forEach(b=>b.classList.add('off'));
 try{await fm.updateDoc(ref,up)}catch(e){console.error('lkSpin',e);S.lkBusy=false;try{achFail('No se pudo girar. Revisa tu conexión.')}catch(_){}R();return}
 const last=got[got.length-1],idx=LK.findIndex(x=>x.id===last.id),fast=document.documentElement.classList.contains('noanim');
 lqRun(idx,fast);
 try{SFX.notif()}catch(e){}
 setTimeout(()=>{const s=shopS(),r=lkS(),o=[...(r.owned||[]),...got.map(x=>x.id)];
  S.me={...S.me,shop:{...s,own:[...new Set([...(s.own||[]),...shIds])],spent:(+s.spent||0)+(useT?0:cost)},lk:{...r,pity,pulls:(+r.pulls||0)+cnt,owned:o,spent:(+r.spent||0)+(useT?cnt:0),lg}};
  if(!useT){try{coinCount(b0,coinBal())}catch(e){}}lkResult(got)},fast?150:4700)}
function lkWheel(){const cx=150,cy=150,r=136,P=(a,q)=>(cx+q*Math.cos(a)).toFixed(1)+' '+(cy+q*Math.sin(a)).toFixed(1);let s='';
 LK.forEach((x,i)=>{const a0=(-90+i*36)*Math.PI/180,a1=(-90+(i+1)*36)*Math.PI/180,am=(a0+a1)/2,o=lkOwn(x.id),d=`M${cx} ${cy}L${P(a0,r)}A${r} ${r} 0 0 1 ${P(a1,r)}Z`;
  s+=`<path d="${d}" fill="${LK_RC[x.r]}" stroke="#fff" stroke-width="2"/>`+(o?`<path d="${d}" fill="#000" opacity=".5"/>`:'')+`<text x="${(cx+94*Math.cos(am)).toFixed(1)}" y="${(cy+94*Math.sin(am)+8).toFixed(1)}" text-anchor="middle" font-size="24" opacity="${o?.55:1}">${o?'✓':x.ic}</text>`});
 let dots='';for(let i=0;i<20;i++){const a=i/20*6.283;dots+=`<circle class="lkd" style="animation-delay:${(i%2)*.5}s" cx="${(cx+144*Math.cos(a)).toFixed(1)}" cy="${(cy+144*Math.sin(a)).toFixed(1)}" r="3"/>`}
 return `<svg viewBox="0 0 300 300" class="lksv" role="img" aria-label="Ruleta de premios"><circle cx="150" cy="150" r="146" fill="#1c1400" stroke="#FACC15" stroke-width="4"/>${dots}<g id="lkwh" style="transform:rotate(${S.lkRot||0}deg);transform-origin:150px 150px">${s}</g><circle cx="150" cy="150" r="27" fill="#FACC15" stroke="#fff" stroke-width="3"/><rect x="145" y="136" width="10" height="18" rx="5" fill="#422006"/><path d="M139 150a11 11 0 0 0 22 0" fill="none" stroke="#422006" stroke-width="2.2" stroke-linecap="round"/><path d="M150 162v5" stroke="#422006" stroke-width="2.2"/><polygon points="136,0 164,0 150,30" fill="#EF4444" stroke="#fff" stroke-width="2.5"/></svg>`}
function lkPrem(){const ord={leg:0,epi:1,rar:2,com:3},l=[...LK].sort((a,b)=>ord[a.r]-ord[b.r]);
 return `<div class="lkpm">${l.map((x,i)=>{const o=lkOwn(x.id);return `<div class="lkpc ${o?'on':'lk'}" style="--rc:${LK_RC[x.r]};--i:${i}"><span class="lkpr">${LK_RN[x.r]}</span><i>${o?x.ic:'🔒'}</i><b>${esc(x.n)}</b><em>${o?'✓ Desbloqueado':'Bloqueado'}</em></div>`}).join('')}<div class="lkod">Probabilidad base: Legendario 1 % · Épico 3 % · Raro 26 % · Común 70 %. Cada premio sale una sola vez.</div></div>`}
function lkBody(){const back='';
 if(!S.me)return back+`<div class="hero"><span class="kicker">Ruleta</span><h1>Luck Rap</h1><p>Crea una cuenta para ganar tickets votando y girar la ruleta.</p></div><div style="height:14px"></div><button class="btn" onclick="openAuth('create')">Crear cuenta</button>`;
 const tk=lkTickets(),bal=coinBal(),left=LK.filter(x=>!lkOwn(x.id)).length,pity=Math.min(LK_PITY,+lkS().pity||0),hasM=lkOwn('lk_mascota'),lgOn=+lkS().lg>Date.now();
 const btn=(n,lab)=>{const useT=n===1?tk>=1:tk>=10,c=useT?n:LK_COIN*n,ok=left>0&&(useT||bal>=c);
  return `<button class="lkb lkb${n}${ok?'':' off'}" ${ok?`onclick="lkSpin(${n})"`:'disabled'}><b>${lab}</b><span>${useT?tkSvg(22)+' ×'+c:'<i class="coin"></i> '+c}</span></button>`};
 return back+`<div class="lkw"><div class="lkbn"><div class="lkbt"><b>LUCK RAP</b><button class="lkvp" onclick="lkTog()">VER PREMIOS ${S.lkPrem?'⌃':'⌄'}</button></div>
 <div class="lkart" style="--f1:#FACC15;--f2:#FDE68A"><div class="lkau"></div><div class="lkms">${stkSvg(30,true,['aura'])}</div><div class="lknm">MASCOTA EVOLUTIVA</div><div class="lkrr">${hasM?'✓ YA LA TIENES':'LEGENDARIO'}</div></div>
 <div class="lksu"><small>SUERTE</small><b>${pity}/${LK_PITY}</b></div></div>
 ${S.lkPrem?lkPrem():''}
 <div class="lkbal"><span class="lkch">${tkSvg(26)}<b>${tk}</b> ticket${tk===1?'':'s'}</span><span class="lkch"><i class="coin"></i><b>${bal}</b></span>${lgOn?'<span class="lkch lg">🍀 Suerte activa</span>':''}</div>
 <div class="lkwd">${lkWheel()}</div>
 <div class="lkbs">${btn(1,'1 GIRO')}${btn(10,'10 GIROS')}</div>
 <div class="mu lkin">${left>0?'Ganas 1 ticket por cada batalla de liga que votes. Sin tickets, giras con monedas: 300 por giro. Quedan '+left+' premios por conseguir.':'🎉 ¡Completaste la ruleta! Pronto habrá premios nuevos.'}</div></div><div style="height:24px"></div>`}
VIEW.luck=function(){return `<button class="back" onclick="go('home')">‹ Ligas</button><div class="card mu" style="text-align:center">Luck Rap ya no está disponible.</div>`};

/* ---- Luck Rap: tablero cuadrado estilo Free Fire (premios reales de la tienda, recompensa sale por fuera) ---- */
const LQ_RING=[[1,2],[1,3],[1,4],[2,4],[3,4],[4,3],[4,2],[4,1],[3,1],[2,1]];
function lqPv(x){const it=SHOP.find(s=>s.id===x.id);if(it)return shopPv(it);
 if(x.id==='lk_mascota')return `<div class="shpv"><div class="lqms">${stkSvg(30,true,['aura'])}</div></div>`;
 if(x.id==='lk_vitrina')return `<div class="shpv"><div class="lqvt"><i>🏆</i><i>🏆</i><i>🏆</i><i>🏆</i></div></div>`;
 return `<div class="shpv"><div class="lqlk">🍀<em>3 días</em></div></div>`}
function lqTile(x,i){const p=LQ_RING[i],o=lkOwn(x.id),hit=S.lkOut&&S.lkHit===i;
 return `<div class="lqt${o?' own':''}${hit?' hit':''}" style="grid-area:${p[0]}/${p[1]};--rc:${LK_RC[x.r]}"><div class="lqv">${lqPv(x)}</div>${o?'<b class="lqck">✓</b>':''}</div>`}
function lqBoard(){const hasM=lkOwn('lk_mascota'),pity=Math.min(LK_PITY,+lkS().pity||0);
 return `<div class="lqb"><div class="lqg">${LK.map(lqTile).join('')}<div class="lqd" style="grid-area:1/1">${tkSvg(32)}</div><div class="lqd" style="grid-area:4/4">🎤</div><div class="lqc" style="grid-area:2/2/4/4"><div class="lqau"></div><div class="lqms2">${stkSvg(30,true,['aura'])}</div><div class="lqnm">MASCOTA<br>EVOLUTIVA</div><div class="lqrr">${hasM?'✓ YA LA TIENES':'LEGENDARIO'}</div><button class="lqmd" onclick="lkTog()">MÁS DETALLES</button></div></div><div class="lqsu"><small>SUERTE</small><b>${pity}/${LK_PITY}</b></div></div>`}
function lqOut(){const g=S.lkOut;if(!g)return '';const ord={leg:0,epi:1,rar:2,com:3},l=[...g].sort((a,b)=>ord[a.r]-ord[b.r]);
 return `<div class="lqout">${l.map((x,i)=>`<div class="lqo" style="--rc:${LK_RC[x.r]};--i:${i}"><div class="lqov">${lqPv(x)}</div><div class="lqot"><em>${g.length>1?'¡Tu premio!':'¡Desbloqueaste!'}</em><b>${esc(x.n)}</b><span class="shrar r-${x.r}" style="position:static">${LK_RN[x.r]}</span></div></div>`).join('')}<div class="lqoa"><button class="btn sm" onclick="lkClose()">Seguir</button><button class="btn s sm" onclick="lkClose();go('baul')">Ver mi baúl</button></div></div>`}
function lqRun(idx,fast){S.lkOut=null;S.lkHit=idx;const old=document.querySelector('.lqout');if(old)old.remove();
 const T=[...document.querySelectorAll('.lqt')];T.forEach(t=>t.classList.remove('run','hit'));if(!T.length)return;
 if(fast){T[idx].classList.add('hit');return}
 const n=T.length,steps=n*2+idx+1;let i=0;
 (function go(){T.forEach(t=>t.classList.remove('run'));const p=i%n;T[p].classList.add('run');try{SFX.tap()}catch(e){}
  if(i>=steps-1){setTimeout(()=>{T[p].classList.remove('run');T[p].classList.add('hit')},120);return}
  const k=i/steps;i++;setTimeout(go,45+Math.pow(k,3)*330)})()}
lkResult=function(got){S.lkOut=got;S.lkBusy=false;R();
 const o=document.querySelector('.lqout');if(o&&o.scrollIntoView)try{o.scrollIntoView({block:'nearest',behavior:'smooth'})}catch(e){}
 const ord={leg:0,epi:1,rar:2,com:3},best=[...got].sort((a,b)=>ord[a.r]-ord[b.r])[0];
 try{(best.r==='leg'||best.r==='epi')?SFX.ach():SFX.coin()}catch(e){}try{if(best.r==='leg'||best.r==='epi')navigator.vibrate&&navigator.vibrate([60,40,120])}catch(e){}};
window.lkClose=()=>{const o=document.getElementById('lkov');if(o)o.remove();S.lkOut=null;S.lkBusy=false;R()};
lkPrem=function(){const ord={leg:0,epi:1,rar:2,com:3},l=[...LK].sort((a,b)=>ord[a.r]-ord[b.r]);
 return `<div class="lqpm">${l.map((x,i)=>{const o=lkOwn(x.id);return `<div class="shi lqpc${o?' own':''}" style="--i:${i}"><span class="shrar r-${x.r}">${LK_RN[x.r]}</span>${lqPv(x)}<div class="shbd"><b>${esc(x.n)}</b><span class="lqds">${esc(x.d)}</span><em class="${o?'ok':''}">${o?'✓ Desbloqueado':'Por ganar'}</em></div></div>`}).join('')}<div class="lkod" style="grid-column:1/-1">Probabilidad base: Legendario 1 % · Épico 3 % · Raro 26 % · Común 70 %. Cada premio sale una sola vez.</div></div>`};
lkBody=function(){
 if(!S.me)return `<div class="hero"><span class="kicker">Ruleta</span><h1>Luck Rap</h1><p>Crea una cuenta para ganar tickets votando y girar la ruleta.</p></div><div style="height:14px"></div><button class="btn" onclick="openAuth('create')">Crear cuenta</button>`;
 const tk=lkTickets(),bal=coinBal(),left=LK.filter(x=>!lkOwn(x.id)).length,lgOn=+lkS().lg>Date.now();
 const btn=(n,lab)=>{const useT=n===1?tk>=1:tk>=10,c=useT?n:LK_COIN*n,ok=left>0&&(useT||bal>=c);
  return `<button class="lkb lkb${n}${ok?'':' off'}" ${ok?`onclick="lkSpin(${n})"`:'disabled'}><b>${lab}</b><span>${useT?tkSvg(22)+' ×'+c:'<i class="coin"></i> '+c}</span></button>`};
 return `<div class="lkw"><div class="lqtop"><b>LUCK RAP</b><button class="lkvp" onclick="lkTog()">VER PREMIOS ${S.lkPrem?'⌃':'⌄'}</button></div>${S.lkPrem?lkPrem():''}${lqBoard()}${lqOut()}
 <div class="lkbal"><span class="lkch">${tkSvg(26)}<b>${tk}</b> ticket${tk===1?'':'s'}</span><span class="lkch"><i class="coin"></i><b>${bal}</b></span>${lgOn?'<span class="lkch lg">🍀 Suerte activa</span>':''}</div>
 <div class="lkbs">${btn(1,'1 GIRO')}${btn(10,'10 GIROS')}</div>
 <div class="mu lkin">${left>0?'Ganas 1 ticket por cada batalla de liga que votes. Sin tickets, giras con monedas: 300 por giro. Quedan '+left+' premios por conseguir.':'🎉 ¡Completaste la ruleta! Pronto habrá premios nuevos.'}</div></div><div style="height:24px"></div>`};
{const st=document.createElement('style');st.textContent=`
.lkw .lkbs,.lkw .lkbal,.lkw .lkin{max-width:340px;margin-left:auto;margin-right:auto}
.lqtop{display:flex;align-items:center;justify-content:space-between;max-width:340px;margin:0 auto 4px}.lqtop b{font:900 24px/1 Impact,'Arial Black',sans-serif;color:#FDE047;text-shadow:0 2px 0 #000}
.lqb{position:relative;max-width:340px;margin:8px auto 20px;padding:8px;border-radius:14px;border:2px solid #FACC15;background:radial-gradient(90% 70% at 50% 45%,rgba(250,204,21,.4),transparent 70%),linear-gradient(160deg,#111,#2a1f00);box-shadow:0 8px 24px rgba(0,0,0,.4)}
.lqg{display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(4,1fr);gap:5px;aspect-ratio:1}
.lqt,.lqd{position:relative;min-width:0;border-radius:9px;border:2px solid var(--rc,#FACC15);background:#14110a;overflow:hidden;display:grid;place-items:center;transition:transform .12s,box-shadow .12s,filter .12s}
.lqd{--rc:#FACC1566;font-size:26px;opacity:.9}
.lqv{zoom:.46;pointer-events:none;width:100%}.lqv .shpv{min-height:0;background:none;box-shadow:none;padding:0}
.lqt.own{filter:grayscale(.6) brightness(.7)}.lqck{position:absolute;right:3px;top:1px;color:#4ADE80;font-size:14px}
.lqt.run{transform:scale(1.08);box-shadow:0 0 0 3px #FDE047,0 0 16px #FACC15;filter:brightness(1.5);z-index:2}
.lqt.hit,.lqt.hit.own{transform:scale(1.1);filter:none;z-index:2;box-shadow:0 0 0 3px #fff,0 0 22px var(--rc);animation:lqHit .7s ease-in-out infinite alternate}@keyframes lqHit{to{box-shadow:0 0 0 3px #fff,0 0 34px var(--rc)}}
.lqc{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;border-radius:12px;border:2px solid #FACC15;background:radial-gradient(circle at 50% 35%,#FDE68A55,transparent 65%),linear-gradient(160deg,#3b2a00,#0d0a00);overflow:hidden;text-align:center}
.lqau{position:absolute;left:50%;top:34%;width:120px;height:120px;margin:-60px 0 0 -60px;border-radius:50%;background:radial-gradient(circle,rgba(250,204,21,.55),transparent 70%);animation:lqPu 2.4s ease-in-out infinite}@keyframes lqPu{50%{transform:scale(1.15);opacity:.7}}
.lqms2{position:relative;width:62px;z-index:1}
.lqnm{position:relative;z-index:1;font:900 15px/1 Impact,'Arial Black',sans-serif;color:#fff;text-shadow:0 2px 0 #000,0 0 12px rgba(250,204,21,.8)}
.lqrr{position:relative;z-index:1;font:800 10px/1 inherit;background:#F5B301;color:#422006;padding:2px 8px;border-radius:99px}
.lqmd{position:relative;z-index:1;margin-top:3px;border:0;background:linear-gradient(180deg,#FDE047,#F59E0B);color:#422006;font:900 10px/1 inherit;padding:5px 10px;border-radius:6px;cursor:pointer}
.lqsu{position:absolute;right:-2px;bottom:-12px;background:#FACC15;color:#422006;padding:4px 10px;border-radius:10px 0 10px 0;text-align:center;z-index:3}.lqsu small{display:block;font:800 9px/1 inherit}.lqsu b{font:900 15px/1.1 Impact,'Arial Black',sans-serif}
.lqms{width:90px}.lqvt{display:grid;grid-template-columns:1fr 1fr;gap:4px;padding:8px;border-radius:10px;background:linear-gradient(#1e3a5f66,#0b132066);border:2px solid #94A3B8;font-size:26px;text-align:center}.lqvt i{font-style:normal}
.lqlk{font-size:54px;text-align:center;filter:drop-shadow(0 0 12px #4ADE80)}.lqlk em{display:block;font:800 13px/1 inherit;font-style:normal;color:#86EFAC}
.lqpm{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;max-width:340px;margin:8px auto;padding:10px;border-radius:14px;background:#14110a;border:1px solid #FACC1555}
.lqpc{background:#1a1608;color:#fff;border-color:#FACC1555}.lqpm .shbd b{font-size:13px}.lqds{display:block;font-size:11px;opacity:.75;margin-bottom:6px;line-height:1.25}.lqpc em{font-style:normal;font-size:11px;font-weight:800;color:#FDE047}.lqpc em.ok{color:#4ADE80}.lqpm .shpv{min-height:96px}.lqpm .lkod{font-size:11px;opacity:.7;text-align:center}
.lqout{max-width:340px;margin:14px auto 4px;display:grid;gap:8px;animation:lqIn .5s cubic-bezier(.2,1.3,.4,1)}@keyframes lqIn{from{opacity:0;transform:translateY(-14px) scale(.9)}}
.lqo{display:flex;align-items:center;gap:10px;padding:6px 10px 6px 6px;border-radius:12px;border:2px solid var(--rc);background:linear-gradient(90deg,#2b0f4a,#12091f);box-shadow:0 0 18px var(--rc);color:#fff;animation:lqSp .8s cubic-bezier(.2,1,.3,1) both;animation-delay:calc(var(--i,0)*.12s)}@keyframes lqSp{from{opacity:0;transform:perspective(500px) rotateY(-180deg) scale(.5)}}
.lqov{width:92px;flex:none;zoom:.8}.lqov .shpv{min-height:76px;padding:4px;border-radius:10px}
.lqot{display:flex;flex-direction:column;gap:3px;align-items:flex-start;min-width:0}.lqot em{font:800 11px/1 inherit;font-style:normal;color:#C4B5FD;text-transform:uppercase}.lqot b{font-size:15px}
.lqoa{display:flex;gap:8px}.lqoa .btn{margin:0;flex:1}`;document.head.appendChild(st)}
function lkBox(){if(!S.me)return '';const tk=lkTickets(),left=LK.filter(x=>!lkOwn(x.id)).length;return `<button class="lkbox" onclick="go('luck')" aria-label="Abrir Luck Rap"><span class="lkbi">${tkSvg(54)}</span><span class="pftx"><em>PREMIOS EXCLUSIVOS</em><b>LUCK RAP</b><span>${tk} ticket${tk===1?'':'s'} · ${left} premio${left===1?'':'s'} por ganar</span></span><span class="pfgo">›</span></button>`}
/* ---- Luck Rap v2: ruleta circular, un solo botón de giro, atajo nuevo y objetos con diseño propio ---- */
const lqPt=(cx,cy,r,deg)=>{const a=(deg-90)*Math.PI/180;return [cx+r*Math.cos(a),cy+r*Math.sin(a)]};
const lqSl=(cx,cy,r,i,n)=>{const s=360/n,p=lqPt(cx,cy,r,i*s),q=lqPt(cx,cy,r,(i+1)*s);return `M${cx} ${cy}L${p[0].toFixed(1)} ${p[1].toFixed(1)}A${r} ${r} 0 0 1 ${q[0].toFixed(1)} ${q[1].toFixed(1)}Z`};
function lqWheel(){const n=LK.length,C=200,st=360/n;
 let s='<svg viewBox="0 0 400 400" aria-hidden="true"><defs><radialGradient id="lqsh" cx="50%" cy="50%" r="50%"><stop offset="38%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#000" stop-opacity=".45"/></radialGradient><linearGradient id="lqrm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FEF08A"/><stop offset=".5" stop-color="#F59E0B"/><stop offset="1" stop-color="#B45309"/></linearGradient></defs><circle cx="200" cy="200" r="198" fill="url(#lqrm)"/><circle cx="200" cy="200" r="176" fill="#1a1200"/>';
 for(let i=0;i<20;i++){const p=lqPt(C,C,187,i*18+9);s+=`<circle class="lqbl${i%2?' b':''}" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="4.6"/>`}
 LK.forEach((x,i)=>{const o=lkOwn(x.id),d=lqSl(C,C,170,i,n),t=lqPt(C,C,114,i*st+st/2),k=lqPt(C,C,152,i*st+st/2);
  s+=`<g opacity="${o?.38:1}"><path d="${d}" fill="${LK_RC[x.r]}" stroke="#1a1200" stroke-width="3"/>${i%2?`<path d="${d}" fill="#000" opacity=".17"/>`:''}<text x="${t[0].toFixed(1)}" y="${t[1].toFixed(1)}" font-size="42" text-anchor="middle" dominant-baseline="central" transform="rotate(${i*st+st/2} ${t[0].toFixed(1)} ${t[1].toFixed(1)})">${x.ic}</text></g>`;
  if(o)s+=`<circle cx="${k[0].toFixed(1)}" cy="${k[1].toFixed(1)}" r="11" fill="#16A34A" stroke="#fff" stroke-width="2"/><text x="${k[0].toFixed(1)}" y="${k[1].toFixed(1)}" font-size="14" font-weight="900" fill="#fff" text-anchor="middle" dominant-baseline="central">✓</text>`});
 s+='<circle cx="200" cy="200" r="170" fill="url(#lqsh)" pointer-events="none"/>';
 if(S.lkOut&&S.lkHit>=0&&LK[S.lkHit])s+=`<path class="lqhit" d="${lqSl(C,C,170,S.lkHit,n)}" fill="rgba(255,255,255,.18)" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>`;
 return s+'</svg>'}
const lqOverlay='<svg viewBox="0 0 400 400" aria-hidden="true"><defs><radialGradient id="lqhb" cx="50%" cy="35%" r="70%"><stop offset="0" stop-color="#4a2c00"/><stop offset="1" stop-color="#140c00"/></radialGradient></defs><polygon points="176,-16 224,-16 200,44" fill="#EF4444" stroke="#fff" stroke-width="5" stroke-linejoin="round"/><circle cx="200" cy="200" r="52" fill="#FACC15" stroke="#92400E" stroke-width="4"/><circle cx="200" cy="200" r="42" fill="url(#lqhb)"/><text x="200" y="202" font-size="40" text-anchor="middle" dominant-baseline="central">🎤</text></svg>';
function lqMini(){const n=LK.length;let s='<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="31" fill="#FACC15"/><circle cx="32" cy="32" r="28" fill="#1a1200"/>';LK.forEach((x,i)=>{s+=`<path d="${lqSl(32,32,26,i,n)}" fill="${LK_RC[x.r]}" stroke="#1a1200" stroke-width="1.4"/>`});return s+'<circle cx="32" cy="32" r="8" fill="#FACC15" stroke="#92400E" stroke-width="2"/></svg>'}
function lqStage(){const tk=lkTickets(),bal=coinBal(),left=LK.filter(x=>!lkOwn(x.id)).length,useT=tk>=1,ok=left>0&&(useT||bal>=LK_COIN);
 const cost=useT?tkSvg(22)+' ×1':'<i class="coin"></i> '+LK_COIN;
 return `<div class="lqstage"><div class="lqwh"><div class="lqrot" style="transform:rotate(${+S.lkRot||0}deg)">${lqWheel()}</div><div class="lqov2">${lqOverlay}</div></div><button class="lkgo${ok?'':' off'}" ${ok?'onclick="lkSpin(1)"':'disabled'}><span class="lkgl">${left>0?'GIRAR':'COMPLETA'}</span>${left>0?`<span class="lkgc">${cost}</span>`:''}</button></div>`}
lqRun=function(idx,fast){S.lkOut=null;S.lkHit=idx;const old=document.querySelector('.lqout');if(old)old.remove();
 const el=document.querySelector('.lqrot');if(!el)return;el.querySelectorAll('.lqhit').forEach(n=>n.remove());
 const st=360/LK.length,cur=+S.lkRot||0,jit=(Math.random()-.5)*st*.55,th=(360-((idx*st+st/2+jit)%360))%360,target=Math.ceil(cur/360)*360+360*5+th;S.lkRot=target;
 if(fast){el.style.transition='none';el.style.transform='rotate('+target+'deg)';return}
 void el.offsetWidth;el.style.transition='transform 4.4s cubic-bezier(.12,.62,.08,1)';el.style.transform='rotate('+target+'deg)';
 for(let k=0;k<24;k++)setTimeout(()=>{try{SFX.tap()}catch(e){}},4300*Math.pow(k/24,1.8))};
lkBody=function(){
 if(!S.me)return `<div class="hero"><span class="kicker">Ruleta</span><h1>Luck Rap</h1><p>Crea una cuenta para ganar tickets votando y girar la ruleta.</p></div><div style="height:14px"></div><button class="btn" onclick="openAuth('create')">Crear cuenta</button>`;
 const tk=lkTickets(),bal=coinBal(),left=LK.filter(x=>!lkOwn(x.id)).length,lgOn=+lkS().lg>Date.now();
 return `<div class="lkw"><div class="lqtop"><b>LUCK RAP</b><button class="lkvp" onclick="lkTog()">VER PREMIOS ${S.lkPrem?'⌃':'⌄'}</button></div>${S.lkPrem?lkPrem():''}${lqStage()}${lqOut()}
 <div class="lkbal"><span class="lkch">${tkSvg(26)}<b>${tk}</b></span><span class="lkch"><i class="coin"></i><b>${bal}</b></span><span class="lkch">🎁 <b>${left}/${LK.length}</b></span>${lgOn?'<span class="lkch lg">🍀 Suerte activa</span>':''}</div></div><div style="height:24px"></div>`};
lkBox=function(){if(!S.me)return '';const tk=lkTickets(),left=LK.filter(x=>!lkOwn(x.id)).length;
 return `<button class="lkx" onclick="go('luck')" aria-label="Abrir Luck Rap"><span class="lkxw">${lqMini()}</span><span class="lkxt"><em>PREMIOS EXCLUSIVOS</em><b>LUCK RAP</b><span>${left>0?left+' premio'+(left===1?'':'s')+' por ganar':'¡Ruleta completada!'}</span></span><span class="lkxk${tk>0?' on':''}">${tkSvg(24)}<b>${tk}</b></span></button>`};
{const st=document.createElement('style');st.textContent=`
.lkw{max-width:460px;margin:0 auto}.lkw .lqtop,.lkw .lqpm,.lkw .lqout,.lkw .lkbal{max-width:none}
.lqstage{position:relative;margin:12px 0 14px;padding:26px 14px 18px;border-radius:26px;border:2px solid #FACC15;background:radial-gradient(70% 55% at 50% 42%,rgba(250,204,21,.28),transparent 70%),linear-gradient(165deg,#1a1405,#0b0800);box-shadow:0 10px 30px rgba(0,0,0,.45),inset 0 0 40px rgba(250,204,21,.08)}
.lqwh{position:relative;width:min(100%,380px);aspect-ratio:1;margin:10px auto 18px}
.lqrot{width:100%;height:100%;will-change:transform;filter:drop-shadow(0 8px 16px rgba(0,0,0,.55))}.lqrot svg,.lqov2 svg{width:100%;height:100%;display:block}
.lqov2{position:absolute;inset:0;pointer-events:none}.lqov2 svg{overflow:visible;filter:drop-shadow(0 3px 4px rgba(0,0,0,.5))}
.lqbl{fill:#FDE047;animation:lqBk 1.2s steps(1) infinite}.lqbl.b{fill:#FDBA74;animation-delay:.6s}@keyframes lqBk{50%{fill:#8a6208}}
.lqhit{animation:lqHt .8s ease-in-out infinite alternate}@keyframes lqHt{to{opacity:.4}}
.lkgo{position:relative;display:flex;align-items:center;justify-content:center;gap:14px;width:min(100%,360px);margin:0 auto;padding:12px 22px;border:0;border-radius:18px;cursor:pointer;font-family:inherit;color:#3b1d00;background:linear-gradient(180deg,#FEF08A 0%,#FACC15 45%,#F59E0B 100%);box-shadow:0 6px 0 #92400E,0 12px 24px rgba(245,158,11,.4),inset 0 2px 0 rgba(255,255,255,.7);overflow:hidden;transition:transform .08s,box-shadow .08s}
.lkgo:before{content:'';position:absolute;top:0;bottom:0;left:-70px;width:50px;background:linear-gradient(100deg,transparent,rgba(255,255,255,.65),transparent);transform:skewX(-20deg);animation:lkgSh 3.2s ease-in-out infinite}@keyframes lkgSh{0%,55%{left:-70px}100%{left:120%}}
.lkgo:not(.off){animation:lkgP 2s ease-in-out infinite}@keyframes lkgP{50%{box-shadow:0 6px 0 #92400E,0 12px 34px rgba(250,204,21,.8),inset 0 2px 0 rgba(255,255,255,.7)}}
.lkgo:active{transform:translateY(5px);box-shadow:0 1px 0 #92400E,0 4px 10px rgba(245,158,11,.4),inset 0 2px 0 rgba(255,255,255,.7)}
.lkgl{position:relative;font:900 30px/1 Impact,'Arial Black',sans-serif;letter-spacing:.06em;text-shadow:0 2px 0 rgba(255,255,255,.55)}
.lkgc{position:relative;display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:99px;background:#2a1600;color:#FDE047;font:900 16px/1 inherit;box-shadow:inset 0 2px 4px rgba(0,0,0,.5)}
.lkgo.off{filter:grayscale(1);opacity:.5;pointer-events:none}
.lkx{position:relative;display:flex;align-items:center;gap:12px;width:100%;margin:0 0 14px;padding:10px 14px 10px 12px;border-radius:20px;border:2px solid #FACC15;background:radial-gradient(90% 160% at 12% 50%,rgba(250,204,21,.28),transparent 60%),linear-gradient(135deg,#1c1400,#2e2100);color:#fff;text-align:left;cursor:pointer;font-family:inherit;box-shadow:0 6px 18px rgba(0,0,0,.28)}.lkx:active{transform:scale(.985)}
.lkxw{position:relative;flex:0 0 62px;width:62px;height:62px;margin-top:6px}.lkxw:before{content:'';position:absolute;left:50%;top:-8px;margin-left:-6px;border:6px solid transparent;border-top:10px solid #EF4444;z-index:2}.lkxw svg{width:100%;height:100%;display:block;filter:drop-shadow(0 3px 4px rgba(0,0,0,.5));animation:lkxSp 14s linear infinite}@keyframes lkxSp{to{transform:rotate(360deg)}}
.lkxt{flex:1;min-width:0;display:flex;flex-direction:column;gap:4px}.lkxt em{font:800 11px/1 inherit;font-style:normal;letter-spacing:.08em;color:#FDE047}.lkxt b{font:900 26px/1 Impact,'Arial Black',sans-serif;letter-spacing:.03em;color:#fff;text-shadow:0 2px 0 #000}.lkxt span{font-size:12px;color:#FEF3C7;opacity:.85}
.lkxk{display:flex;align-items:center;gap:6px;padding:7px 12px;border-radius:99px;background:#2a1600;border:1.5px solid #FACC15;color:#FDE047}.lkxk b{font:900 16px/1 inherit}.lkxk.on{animation:lkxG 1.8s ease-in-out infinite}@keyframes lkxG{50%{box-shadow:0 0 14px rgba(250,204,21,.85)}}
.fr-barrio.fr-barrio{animation:none;outline:3px dashed #EA7A2B;outline-offset:1px;box-shadow:0 0 0 5px #4A1D0A,0 0 12px 3px rgba(194,65,12,.55)}
.fr-calle.fr-calle{outline:3px dotted #FACC15;outline-offset:2px;box-shadow:0 0 0 6px #14052b,0 0 14px 4px rgba(236,72,153,.6);animation:frCalle2 1.1s steps(1) infinite}@keyframes frCalle2{50%{outline-color:#F472B6;box-shadow:0 0 0 6px #14052b,0 0 14px 4px rgba(250,204,21,.6)}}
.ptt.pt-novato.pt-novato{color:#422006;background:linear-gradient(180deg,#FDE68A,#F59E0B);border:2px solid #B45309;box-shadow:0 3px 0 #78350F;text-shadow:none;transform:rotate(-2deg);animation:none}
.ptt.pt-vozbarrio.pt-vozbarrio{color:#fff;background:linear-gradient(135deg,#7f1d1d,#1c1917);border:2px dashed #FB7185;box-shadow:0 0 0 2px #1c1917;text-shadow:0 1px 0 #000;animation:none}
.ptt.pt-fantasma.pt-fantasma{color:#E0E7FF;background:rgba(199,210,254,.12);border:2px solid rgba(199,210,254,.55);box-shadow:0 0 16px rgba(199,210,254,.5);text-shadow:0 0 8px rgba(224,231,255,.9);animation:ptFl 3s ease-in-out infinite}@keyframes ptFl{50%{transform:translateY(-2px);opacity:.8}}
html .pbn.bn-asfalto,html .bnv.bn-asfalto{background:repeating-linear-gradient(90deg,transparent 0 26px,#FACC15 26px 46px) 0 55%/100% 5px no-repeat,radial-gradient(rgba(255,255,255,.09) 1px,transparent 1.5px) 0 0/8px 8px,linear-gradient(180deg,#4B5563,#1F2937 55%,#111827);animation:none}
html .pbn.bn-calle,html .bnv.bn-calle{background:radial-gradient(circle at 78% 18%,#FDE047 0 6%,transparent 7%),repeating-linear-gradient(90deg,#0b0620 0 16px,transparent 16px 40px) bottom/100% 55% no-repeat,repeating-linear-gradient(90deg,transparent 0 20px,#170a3a 20px 38px,transparent 38px 62px) bottom/100% 38% no-repeat,linear-gradient(180deg,#1e1b4b,#6d28d9 55%,#ec4899);animation:none}`;document.head.appendChild(st)}

/* ---- Baúl: cartas de ruleta + vitrina ---- */
BZ_G.push('lk');BZ_N.lk='🎰 Ruleta';
{const _bz=bzList;bzList=function(){const o=_bz();try{
 if(lkOwn('lk_suerte')){const lg=+lkS().lg||0,dl=Math.max(0,Math.ceil((lg-Date.now())/864e5));o.push({g:'lk',r:'rar',n:'Suerte legendaria',h:i=>`<div class="shi own" style="--i:${i}"><span class="shrar r-rar">Raro</span><span class="shtag">Tuyo</span><div class="shpv"><div class="fxv">🍀</div></div><div class="shbd"><b>Suerte legendaria</b><small class="mu">${dl?'Activa · quedan '+dl+' día'+(dl===1?'':'s'):'Terminada'}</small></div></div>`})}}catch(e){}return o}}
function vitrinaH(){if(!S.me||!lkOwn('lk_vitrina'))return '';const t=Array.isArray(S.me.trofeos)?S.me.trofeos:[];let sl='';
 for(let sh=0;sh<3;sh++){sl+=`<div class="vtsh">${[0,1,2,3].map(c=>{const x=t[sh*4+c];return x?`<div class="vts f"><i>${window.trImg?trImg(x.id,32):'🏆'}</i><b>${esc(x.n||'Trofeo')}</b></div>`:`<div class="vts"><i>🏆</i><b>Vacío</b></div>`}).join('')}</div>`}
 return `<div class="bzsec"><h3>🏆 Vitrina de trofeos <em>${Math.min(12,t.length)}/12</em></h3><div class="vtr"><div class="vtl l1"></div><div class="vtl l2"></div><div class="vtpl">VITRINA DE TROFEOS</div><div class="vtgl">${sl}<div class="vtsn"></div></div><div class="vtbs"></div></div><div class="mu" style="text-align:center;margin-top:8px;font-size:13px">Aquí se guardan los trofeos que te entregue el desarrollador. No cuenta en tu colección.</div></div>`}
{const _b=VIEW.baul;VIEW.baul=function(){const h=_b();if(!S.me)return h;const v=vitrinaH();if(!v)return h;const e='<div style="height:24px"></div>';return h.endsWith(e)?h.slice(0,-e.length)+v+e:h+v}}
/* ---- Estilos ---- */
{const st=document.createElement('style');st.textContent=`
.fr-barrio{box-shadow:0 0 0 2px #fff,0 0 0 3.5px #92400E,0 0 10px 2px rgba(180,83,9,.55)}
.fr-calle{animation:frCalle 2.2s ease-in-out infinite}@keyframes frCalle{0%,100%{box-shadow:0 0 0 2px #fff,0 0 0 3.5px #EC4899,0 0 12px 3px rgba(236,72,153,.75)}50%{box-shadow:0 0 0 2px #fff,0 0 0 3.5px #22D3EE,0 0 12px 3px rgba(34,211,238,.75)}}
.pbn.bn-asfalto,.bnv.bn-asfalto{background:repeating-linear-gradient(135deg,#1f2937 0 14px,#111827 14px 28px)}
.pbn.bn-calle,.bnv.bn-calle{background:linear-gradient(120deg,#EC4899,#6366F1,#22D3EE,#EC4899);background-size:300% 300%;animation:bnMove 6s ease infinite}
.lkbox{position:relative;display:flex;align-items:center;gap:10px;width:100%;margin:0 0 14px;padding:10px 14px 10px 12px;border-radius:22px;border:2px solid #FACC15;background:radial-gradient(120% 140% at 85% 0%,rgba(250,204,21,.4),transparent 55%),linear-gradient(135deg,#1c1400,#3a2a00);color:#fff;text-align:left;cursor:pointer;overflow:hidden;animation:lkGlow 2.6s ease-in-out infinite}.lkbox:active{transform:scale(.985)}
.lkbox:after{content:'';position:absolute;top:0;bottom:0;width:60px;left:-80px;background:linear-gradient(100deg,transparent,rgba(255,255,255,.3),transparent);transform:skewX(-20deg);animation:pfShine 4s ease-in-out infinite .5s}.lkbi{flex:0 0 58px;animation:lkWob 2.4s ease-in-out infinite}.lkbox .pftx em{color:#FDE047}.lkbox .pftx b{color:#fff;text-shadow:0 2px 0 #1c1400}.lkbox .pfgo{color:#FDE047}.lkbox .pftx>span{color:#FEF3C7}
@keyframes lkGlow{50%{box-shadow:0 0 26px 2px rgba(250,204,21,.55)}}@keyframes lkWob{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(6deg) scale(1.06)}}
.lkw{color:#fff}.lkbn{position:relative;border-radius:22px;border:2px solid #FACC15;background:radial-gradient(90% 70% at 50% 40%,rgba(250,204,21,.35),transparent 70%),linear-gradient(160deg,#111,#2a1f00);padding:12px 12px 14px;overflow:hidden}
.lkbt{display:flex;align-items:center;justify-content:space-between;gap:8px}.lkbt b{font:900 20px/1 Impact,'Arial Black',sans-serif;color:#FDE047;letter-spacing:.02em}.lkvp{border:0;border-radius:6px 0 0 6px;background:#FACC15;color:#422006;font:800 12px/1 inherit;padding:8px 10px;cursor:pointer}
.lkart{position:relative;text-align:center;padding:6px 0 0}.lkms{position:relative;width:130px;margin:0 auto;z-index:1}.lkau{position:absolute;left:50%;top:44%;width:190px;height:190px;margin:-95px 0 0 -95px;border-radius:50%;background:radial-gradient(circle,rgba(250,204,21,.6),transparent 68%);animation:mvPulse 2.4s ease-in-out infinite}
.lknm{position:relative;z-index:1;margin-top:4px;font:900 26px/1 Impact,'Arial Black',sans-serif;color:#fff;text-shadow:0 3px 0 #000,0 0 18px rgba(250,204,21,.7)}.lkrr{position:relative;z-index:1;display:inline-block;margin-top:6px;padding:4px 14px;border-radius:99px;background:#F5B301;color:#422006;font:800 12px/1.2 inherit}
.lksu{position:absolute;right:0;bottom:12px;background:#FACC15;color:#422006;padding:6px 12px 6px 16px;border-radius:12px 0 0 12px;text-align:center;z-index:2}.lksu small{display:block;font:800 10px/1 inherit}.lksu b{font:900 22px/1 Impact,'Arial Black',sans-serif}
.lkpm{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin:12px 0;padding:12px;border-radius:16px;background:#14110a;border:1px solid #FACC1555}.lkpc{position:relative;display:flex;flex-direction:column;align-items:center;gap:3px;text-align:center;padding:14px 8px 10px;border-radius:14px;border:2px solid var(--rc);background:linear-gradient(160deg,var(--rc)33,#0008);animation:lkPop .4s both;animation-delay:calc(var(--i)*40ms)}
.lkpc i{font-style:normal;font-size:30px}.lkpc b{font-size:13px}.lkpc em{font-style:normal;font-size:11px;font-weight:800;color:#FDE047}.lkpc.on em{color:#4ADE80}.lkpc.lk{filter:grayscale(.7);opacity:.8}.lkpr{position:absolute;top:-8px;left:50%;transform:translateX(-50%);padding:2px 8px;border-radius:99px;background:var(--rc);color:#fff;font:800 10px/1.4 inherit;white-space:nowrap}.lkod{grid-column:1/-1;font-size:11px;color:#a8a29e;text-align:center}
.lkbal{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:14px 0 4px}.lkch{display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:99px;background:#1c1400;border:1px solid #FACC1566;font-size:13px;color:#FEF3C7}.lkch b{color:#FDE047;font-size:15px}.lkch.lg{border-color:#4ADE80;color:#86EFAC}
.lkwd{max-width:320px;margin:6px auto}.lksv{width:100%;height:auto;display:block;overflow:visible}.lkd{fill:#FDE047;animation:lkBl 1s ease-in-out infinite}@keyframes lkBl{50%{opacity:.25}}
.lkbs{display:flex;gap:10px;margin-top:8px}.lkb{flex:1;border:0;border-radius:10px 4px 10px 4px;padding:10px 8px;cursor:pointer;font-family:inherit;display:flex;flex-direction:column;align-items:center;gap:4px;transform:skewX(-6deg);box-shadow:0 4px 0 rgba(0,0,0,.35)}.lkb b{font:900 16px/1 Impact,'Arial Black',sans-serif;letter-spacing:.03em}.lkb span{font-size:14px;font-weight:800;display:flex;align-items:center;gap:4px}
.lkb1{background:linear-gradient(180deg,#38BDF8,#0284C7);color:#fff}.lkb10{background:linear-gradient(180deg,#FDE047,#F59E0B);color:#422006}.lkb:active{transform:skewX(-6deg) translateY(2px)}.lkb.off{filter:grayscale(1);opacity:.5;cursor:not-allowed;pointer-events:none}.lkin{text-align:center;margin-top:12px;font-size:13px}
@keyframes lkPop{from{opacity:0;transform:translateY(8px) scale(.9)}}
.lkov{position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.88);overflow:hidden;animation:lkFade .3s}.lkrays{position:absolute;left:50%;top:50%;width:900px;height:900px;margin:-450px 0 0 -450px;background:repeating-conic-gradient(from 0deg,var(--rc)55 0 8deg,transparent 8deg 20deg);animation:lkSpinR 14s linear infinite;-webkit-mask:radial-gradient(circle,#000 0,transparent 62%);mask:radial-gradient(circle,#000 0,transparent 62%)}
.lkst{position:relative;z-index:1;width:min(92vw,380px);max-height:92vh;overflow-y:auto;text-align:center;padding:10px}.lktt{font:900 28px/1.1 Impact,'Arial Black',sans-serif;color:#FDE047;text-shadow:0 3px 0 #000;margin-bottom:12px;animation:lkPop .5s both}.lksb{color:#fff;font-size:14px;margin:12px 0}
.lkgr{display:grid;gap:10px;justify-items:center}.lkgr.multi{grid-template-columns:repeat(2,1fr)}.lkc{width:100%;max-width:240px;display:flex;flex-direction:column;align-items:center;gap:4px;padding:18px 10px;border-radius:18px;border:3px solid var(--rc);background:linear-gradient(160deg,var(--rc)55,#000c);color:#fff;box-shadow:0 0 30px var(--rc);animation:lkPop .6s both;animation-delay:calc(var(--i)*120ms + .15s)}.lkc i{font-style:normal;font-size:56px;animation:lkWob 2s ease-in-out infinite}.lkgr.multi .lkc i{font-size:34px}.lkc b{font-size:15px}.lkc span{padding:2px 10px;border-radius:99px;background:var(--rc);font:800 11px/1.5 inherit}
.lkfl{position:absolute;top:-30px;font-size:22px;animation:lkFall linear infinite;pointer-events:none}@keyframes lkFall{to{transform:translateY(110vh) rotate(360deg)}}@keyframes lkFade{from{opacity:0}}@keyframes lkSpinR{to{transform:rotate(360deg)}}
.lkov.t-leg .lkst,.lkov.t-epi .lkst{animation:lkShake .5s .2s}@keyframes lkShake{20%{transform:translateX(-6px)}40%{transform:translateX(6px)}60%{transform:translateX(-4px)}80%{transform:translateX(4px)}}
@keyframes mvPulse{0%,100%{transform:translate(-50%,-50%) scale(.9);opacity:.4}50%{transform:translate(-50%,-50%) scale(1.1);opacity:.75}}.lkau{animation-name:mvPulse}
.vtr{position:relative;border-radius:14px;padding:30px 12px 22px;background:radial-gradient(90% 60% at 50% 0%,#4c2a8a,transparent),linear-gradient(180deg,#1d1446,#0d0924);border:3px solid #f5c542;box-shadow:inset 0 0 0 2px #0d0924,inset 0 0 0 4px #8a5a12,0 0 18px rgba(245,197,66,.35),0 8px 20px rgba(0,0,0,.45);overflow:hidden}.vtpl{position:absolute;top:6px;left:50%;transform:translateX(-50%);padding:3px 14px;border-radius:99px;background:linear-gradient(100deg,#8a5200,#f5b81f 30%,#fff0a8 50%,#f5b81f 70%,#8a5200);color:#2a1700;font:900 11px/1.3 Impact,'Arial Black',sans-serif;letter-spacing:.08em;white-space:nowrap;z-index:3}
.vtl{position:absolute;top:0;width:90px;height:100%;background:linear-gradient(180deg,rgba(255,224,130,.38),transparent 80%);clip-path:polygon(40% 0,60% 0,100% 100%,0 100%);z-index:1;animation:lkBl 3.4s ease-in-out infinite}.vtl.l1{left:8%}.vtl.l2{right:8%;animation-delay:1.7s}
.vtgl{position:relative;border-radius:8px;background:linear-gradient(180deg,rgba(80,45,150,.55),rgba(18,12,48,.85));border:2px solid rgba(245,197,66,.55);padding:6px 4px;z-index:2;overflow:hidden}.vtsn{position:absolute;top:0;left:-60%;width:40%;height:100%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.18),transparent);transform:skewX(-18deg);animation:vtSh 5s ease-in-out infinite;pointer-events:none}
.vtsh{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;padding:8px 4px 6px;border-bottom:7px solid #d99a16;border-image:linear-gradient(90deg,#8a5200,#ffe58a,#f0ac18,#ffe58a,#8a5200) 1;box-shadow:0 5px 12px -3px rgba(255,210,90,.55)}.vtsh:last-of-type{margin-bottom:2px}.vts{display:flex;flex-direction:column;align-items:center;gap:2px;text-align:center;min-height:56px;justify-content:flex-end;background:radial-gradient(55% 22% at 50% 62%,rgba(255,220,120,.3),transparent)}.vts i{font-style:normal;font-size:26px;color:transparent;text-shadow:0 0 0 #7c66c4;opacity:.45}.vts b{font-size:9px;color:#c4b5fd;opacity:.7}.vts.f i{color:inherit;text-shadow:none;filter:drop-shadow(0 0 6px #ffd34d);opacity:1;animation:lkWob 2.6s ease-in-out infinite}.vts.f b{opacity:1;color:#fff}.vtbs{position:absolute;left:0;right:0;bottom:0;height:12px;background:linear-gradient(180deg,#ffe58a,#d99a16 40%,#6b4000);z-index:3}`;document.head.appendChild(st)}

/* ===== Tipo límite de eventos: el administrador cambia cuándo sale y cuándo se va cada artículo limitado ===== */
const LIM_ITEMS=[{id:'suit_familia',n:'Traje Noche en Familia',ic:'👕'},{id:'suit_neon',n:'Traje Neón Miami',ic:'🕶️'},{id:'pl_campeones',n:'Planilla Noche de Campeones',ic:'📋'},{id:'pl_kratos',n:'Planilla Furia de Kratos (legendaria)',ic:'🪓'},{id:'th_luz',n:'Luces de Diciembre (color)',ic:'❄️'},{id:'pase',n:'Pase de batalla',ic:'🏡'}];
const LIM_DEF={suit_familia:{s:SUIT_START,e:SUIT_END},suit_neon:{s:SUIT2_START,e:SUIT2_END},pl_campeones:{s:PACK_LIMIT_START,e:PACK_LIMIT_END},pl_kratos:{s:KRATOS_START,e:KRATOS_END},th_luz:{s:LUZ_START,e:LUZ_END},pase:{s:Date.parse('2027-01-01T00:00:00-04:00'),e:Date.parse('2027-02-01T00:00:00-04:00')}};
const LIM={ts:0,c:{}};
const limEff=id=>{const o=LIM.c[id],d=LIM_DEF[id];return o&&o.e>0&&(id!=='pase'||o.m===window.pfMonth)?{s:+o.s||0,e:+o.e}:{s:d.s,e:d.e}};
function limApplyAll(){const g=id=>limEff(id);let e;
 e=g('suit_familia');SUIT_START=e.s;SUIT_END=e.e;SUITS.suit_familia.end=e.e;
 e=g('suit_neon');SUIT2_START=e.s;SUIT2_END=e.e;SUITS.suit_neon.end=e.e;
 e=g('pl_campeones');PACK_LIMIT_START=e.s;PACK_LIMIT_END=e.e;
 e=g('pl_kratos');KRATOS_START=e.s;KRATOS_END=e.e;
 e=g('th_luz');LUZ_START=e.s;LUZ_END=e.e;
 SHOP_BASE.forEach(it=>{if(LIM_DEF[it.id]&&it.id!=='pase'){const k=g(it.id);it.until=k.e;it.from=k.s||0}});
 const p=LIM.c.pase;window.LIM_PASS=p&&p.e>0&&p.m===window.pfMonth?{s:+p.s||0,e:+p.e}:null;
 _shopAll=null;S._cev=null;S._ce=0}
function limSync(d){if(!d||d.limTs===undefined||d.limTs===LIM.ts)return;let c={};try{c=JSON.parse(d.lim||'{}')||{}}catch(e){}
 LIM.ts=d.limTs;LIM.c=c;limApplyAll();S.lim=null;if(!(S.v==='admin'&&S.admTab==='lim'))R()}
const limRD=ms=>ms>0?new Date(ms-4*3600e3).toISOString().slice(0,16):'';
const limMs=v=>v?Date.parse(v+':00-04:00'):0;
function limDur(ms){const m=Math.max(0,Math.floor(ms/6e4)),D=Math.floor(m/1440),H=Math.floor(m%1440/60);return (D?D+(D===1?' día ':' días '):'')+H+' h '+(m%60)+' min'}
function limStat(d){const n=Date.now();if(d.s&&n<d.s)return ['⏳ Aún no sale','Sale en '+limDur(d.s-n),'#f59e0b'];if(n>=d.e)return ['⛔ Ya salió de la tienda','Terminó hace '+limDur(n-d.e),'#ef4444'];return ['🟢 En la tienda','Se va en '+limDur(d.e-n),'#22c55e']}
function limDraft(id){const D=S.lim=S.lim||{d:{},rel:{},msg:'',busy:false};return D.d[id]||(D.d[id]={...limEff(id)})}
function limSet(id,f,v){const d=limDraft(id);if(f==='s')d.s=limMs(v);else if(v)d.e=limMs(v);S.lim.msg='Cambio sin guardar. Toca «Guardar límites» para publicarlo.';R()}
function limRel(id,f,v){const D=S.lim=S.lim||{d:{},rel:{},msg:'',busy:false};D.rel[id]=D.rel[id]||{};D.rel[id][f]=Math.max(0,parseInt(v,10)||0)}
function limApplyRel(id){const D=S.lim=S.lim||{d:{},rel:{},msg:'',busy:false},r=D.rel[id]||{},mins=(r.d||0)*1440+(r.h||0)*60+(r.m||0);if(mins<=0){D.msg='Pon días, horas o minutos (más de 0).';return R()}
 limDraft(id).e=Date.now()+mins*60000;D.msg='Terminará en '+limDur(mins*6e4)+'. Toca «Guardar límites» para publicarlo.';R()}
function limNow(id){limDraft(id).e=Date.now();S.lim.msg='Se quitará de la tienda al guardar.';R()}
function limReset(id){S.lim=S.lim||{d:{},rel:{},msg:'',busy:false};S.lim.d[id]={...LIM_DEF[id]};S.lim.msg='Horario original restablecido. Toca «Guardar límites» para publicarlo.';R()}
async function limSave(){if(!isAdmin()||(S.lim&&S.lim.busy))return;const D=S.lim=S.lim||{d:{},rel:{},msg:'',busy:false},c={};
 for(const x of LIM_ITEMS){const d=D.d[x.id],df=LIM_DEF[x.id];if(!d)continue;if(!(d.e>0)){D.msg='Falta la hora en que se va «'+x.n+'».';return R()}if(d.s&&d.s>=d.e){D.msg='En «'+x.n+'» la salida debe ser antes de que se vaya.';return R()}if(d.s!==df.s||d.e!==df.e)c[x.id]=x.id==='pase'?{s:d.s||0,e:d.e,m:window.pfMonth}:{s:d.s||0,e:d.e}}
 D.busy=true;D.msg='Guardando…';R();
 try{const fm=FB.fm,ts=Date.now();await fm.setDoc(fm.doc(FB.db,'config','economia'),{lim:JSON.stringify(c),limTs:ts,limBy:S.me.uid},{merge:true});LIM.ts=ts;LIM.c=c;limApplyAll();D.d={};D.msg='✓ Guardado. Los usuarios lo ven en unos minutos (al abrir la app o cada 10 min).'}
 catch(e){D.msg='No se pudo guardar ('+((e&&e.code)||'error')+'). ¿Publicaste la regla de config/economia en Firestore?'}
 D.busy=false;R()}
function limV(){const D=S.lim=S.lim||{d:{},rel:{},msg:'',busy:false};
 const inp='width:100%;margin:0 0 8px';
 const rows=LIM_ITEMS.map(x=>{const d=limDraft(x.id),r=D.rel[x.id]||{},st=limStat(d);
  const num=(f,ph)=>`<input type="number" min="0" inputmode="numeric" placeholder="${ph}" value="${r[f]||''}" oninput="limRel('${x.id}','${f}',this.value)" style="flex:1;min-width:0;margin:0;text-align:center">`;
  return `<div class="card"><div class="row" style="gap:8px;align-items:center;margin-bottom:6px"><b style="flex:1;min-width:0">${x.ic} ${esc(x.n)}</b><span class="pill" style="background:${st[2]};color:#fff">${st[0]}</span></div>
<div class="mu" style="margin:0 0 8px;font-size:12px">${esc(st[1])}</div>
<div class="mu" style="margin:0 0 4px;font-size:12px">🛒 Sale de la tienda (hora de República Dominicana; vacío = ya disponible)</div><input type="datetime-local" value="${limRD(d.s)}" onchange="limSet('${x.id}','s',this.value)" style="${inp}">
<div class="mu" style="margin:0 0 4px;font-size:12px">⛔ Se va de la tienda (hora RD)</div><input type="datetime-local" value="${limRD(d.e)}" onchange="limSet('${x.id}','e',this.value)" style="${inp}">
<div class="mu" style="margin:0 0 4px;font-size:12px">⏱️ O termina en… (cuenta desde ahora)</div><div class="row" style="gap:6px;margin:0 0 8px">${num('d','Días')}${num('h','Horas')}${num('m','Min')}<button class="btn s sm" style="width:auto;flex:0 0 auto;margin:0" onclick="limApplyRel('${x.id}')">Aplicar</button></div>
<div class="row" style="gap:8px"><button class="btn s sm" style="flex:1;margin:0" onclick="limNow('${x.id}')">Quitar ya</button><button class="btn s sm" style="flex:1;margin:0" onclick="limReset('${x.id}')">Horario original</button></div></div>`}).join('');
 return `<div class="sec"><span>⏳ Tipo límite de eventos</span><span>${LIM_ITEMS.length}</span></div><div class="mu" style="margin:0 2px 10px">Aquí cambias cuándo sale y cuándo se va cada artículo limitado de la tienda y el pase. Cuando llega la hora de irse, desaparece de la tienda: quien no lo consiguió ya no puede comprarlo y quien lo compró lo conserva.</div>${rows}<div class="card"><button class="btn sm" style="width:100%" onclick="limSave()" ${D.busy?'disabled':''}>Guardar límites</button>${D.msg?`<div class="mu" style="margin-top:8px">${esc(D.msg)}</div>`:''}</div>`}
{let sig='';setInterval(()=>{try{if(document.hidden)return;const n=Date.now(),g=LIM_ITEMS.map(x=>{const c=limEff(x.id);return c.s&&n<c.s?0:n<c.e?1:2}).join('');if(sig&&g!==sig){_shopAll=null;const a=document.activeElement;if(!(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)))R()}sig=g}catch(e){}},5000)}

/* ===== Modo rendimiento: quita lo que más hace lag en celular ===== */
(function(){
 if(window.__perfOn)return;window.__perfOn=1;
 const HV=/^(box-shadow|text-shadow|filter|backdrop-filter|background|background-position|background-size|width|height|top|left|right|bottom|inset|margin.*|padding.*|border.*|outline.*|clip-path|stroke-dashoffset|stroke-dasharray|font-size|letter-spacing|line-height)$/;
 const done=new Set();let el=null,t=0;
 function heavyNames(rules,out){for(const r of rules){try{if(r.type===7){let h=false;for(const kf of r.cssRules){const s=kf.style;for(let i=0;i<s.length;i++)if(HV.test(s[i])){h=true;break}if(h)break}if(h)out.add(r.name)}else if(r.cssRules)heavyNames(r.cssRules,out)}catch(e){}}}
 function kill(rules,hv,acc){for(const r of rules){try{if(r.type===1){const s=r.style,nm=s.animationName;if(nm&&nm!=='none'&&/infinite/.test(s.animationIterationCount||'')&&nm.split(',').some(n=>hv.has(n.trim()))&&!done.has(r.selectorText)){done.add(r.selectorText);acc.push(r.selectorText+'{animation:none!important}')}}else if(r.cssRules&&r.type!==7)kill(r.cssRules,hv,acc)}catch(e){}}}
 function run(){const hv=new Set(),acc=[];for(const sh of document.styleSheets){if(sh.ownerNode&&sh.ownerNode.id==='perfst')continue;let rs;try{rs=sh.cssRules}catch(e){continue}heavyNames(rs,hv)}
  for(const sh of document.styleSheets){if(sh.ownerNode&&sh.ownerNode.id==='perfst')continue;let rs;try{rs=sh.cssRules}catch(e){continue}kill(rs,hv,acc)}
  if(!el){el=document.createElement('style');el.id='perfst';el.textContent='*,*::before,*::after{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}.nav{background-color:color-mix(in srgb,var(--navbg) 94%,transparent)!important}.top{background-color:color-mix(in srgb,var(--navbg) 92%,transparent)!important}';document.head.appendChild(el)}
  if(acc.length)el.textContent+=acc.join('')}
 const later=()=>{clearTimeout(t);t=setTimeout(run,400)};
 run();window.addEventListener('load',()=>setTimeout(run,800));
 try{new MutationObserver(m=>{if(m.some(x=>[...x.addedNodes].some(n=>n.tagName==='STYLE'&&n.id!=='perfst')))later()}).observe(document.head,{childList:true})}catch(e){}
})();

/* ===== Misiones diarias (en Ligas) + Recompensa diaria de 7 días al entrar ===== */
const dKey=ms=>new Intl.DateTimeFormat('en-CA',{timeZone:'America/Santo_Domingo'}).format(ms==null?Date.now():ms);
const MS_POOL=[
 {id:'vote1',g:'a',ic:'🗳️',t:'Vota 1 ronda',ev:'vote',n:1,r:400},{id:'vote3',g:'a',ic:'🗳️',t:'Vota 3 rondas',ev:'vote',n:3,r:400},
 {id:'com1',g:'a',ic:'💬',t:'Escribe 1 comentario',ev:'com',n:1,r:400},{id:'libre',g:'a',ic:'🎤',t:'Entra a Batalla libre',ev:'v_libre',n:1,r:400},
 {id:'comu',g:'v',ic:'🌐',t:'Entra a Comunidad',ev:'v_comunidad',n:1,r:400},{id:'tienda',g:'v',ic:'🛍️',t:'Visita la Tienda',ev:'v_tienda',n:1,r:400},
 {id:'cal',g:'v',ic:'📅',t:'Revisa el Calendario',ev:'v_cal',n:1,r:400},{id:'vd',g:'v',ic:'🎬',t:'Abre un voto guardado',ev:'v_vd',n:1,r:400},
 {id:'search',g:'v',ic:'🔎',t:'Busca a un usuario',ev:'v_search',n:1,r:400},{id:'baul',g:'v',ic:'🧰',t:'Abre tu Baúl',ev:'v_baul',n:1,r:400},
 {id:'album',g:'v',ic:'🎴',t:'Abre tu Álbum',ev:'v_album',n:1,r:400},{id:'perfil',g:'v',ic:'👤',t:'Visita tu perfil',ev:'v_perfil',n:1,r:400},
 {id:'duel',g:'v',ic:'⚔️',t:'Entra a Duelo con amigo',ev:'v_duel',n:1,r:400},{id:'clanes',g:'v',ic:'🛡️',t:'Entra a Clanes',ev:'v_clanes',n:1,r:400}];
function msRnd(seed){let a=0;for(const c of seed)a=(a*31+c.charCodeAt(0))>>>0;return()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
function msToday(){const r=msRnd('fms'+dKey()),sh=a=>a.map(x=>[r(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
 const A=sh(MS_POOL.filter(x=>x.g==='a')),V=sh(MS_POOL.filter(x=>x.g==='v'));return [A[0],V[0],V[1]]}
const msLS=()=>'vfms_ms_'+(S.me&&S.me.uid);
function msProg(){try{const o=JSON.parse(localStorage.getItem(msLS())||'null');if(o&&o.k===dKey())return o}catch(e){}return {k:dKey(),p:{}}}
function msTick(ev,n){if(!S.me||!S.me.uid)return;try{const o=msProg();o.p[ev]=(o.p[ev]||0)+(n||1);localStorage.setItem(msLS(),JSON.stringify(o))}catch(e){}}
{const _go=go;go=function(v){const r=_go.apply(this,arguments);try{if(v!=='home'&&v!=='lg'&&v!=='vote')msTick('v_'+v)}catch(e){}return r};
 const _av=B.addVote;B.addVote=async function(){const r=await _av.apply(this,arguments);try{msTick('vote')}catch(e){}return r};
 const _ac=B.addComment;B.addComment=async function(){const r=await _ac.apply(this,arguments);try{msTick('com')}catch(e){}return r}}
function msDone(){const s=shopS();return (s.ms&&s.ms.k===dKey())?(s.ms.c||[]):[]}
async function msClaim(id){if(!S.me||S.msBusy)return;const m=msToday().find(x=>x.id===id);if(!m)return;const k=dKey(),s=shopS(),cl=msDone();if((msProg().p[m.ev]||0)<m.n||cl.includes(id))return;
 S.msBusy=true;const bal=coinBal(),pr=penAmt(m.r);
 const ok=await shopSave({...s,bonus:Math.max(0,+s.bonus||0)+pr,ms:{k,c:[...cl,id]}},'No se pudo reclamar la misión. Revisa tu conexión.');
 S.msBusy=false;if(ok){try{SFX.coin()}catch(e){}try{coinCount(bal,coinBal())}catch(e){}}}
function msBox(){if(!S.me)return '';const pg=msProg().p,cl=msDone(),L=msToday(),n=L.filter(m=>cl.includes(m.id)).length;
 const rows=L.map(m=>{const v=Math.min(m.n,pg[m.ev]||0),ok=v>=m.n,got=cl.includes(m.id);
  return `<div class="msr${got?' got':ok?' ok':''}"><span class="msi">${m.ic}</span><div class="msm"><b>${m.t}</b><div class="msb"><i style="width:${v*100/m.n}%"></i></div><small>${v}/${m.n}</small></div>${got?'<span class="msd">✓</span>':ok?`<button class="msc" onclick="msClaim('${m.id}')"><i class="coin"></i>+${m.r}</button>`:`<span class="msp"><i class="coin"></i>${m.r}</span>`}</div>`}).join('');
 return `<div class="msbox"><div class="mshd"><b>🎯 Misiones diarias</b><span>${n}/3 · cambian cada día</span></div>${rows}</div>`}
{const _h=VIEW.home;VIEW.home=function(){const h=_h();try{const i=h.indexOf('class="bzbox"');if(i<0)return msBox()+h;const j=h.indexOf('</button>',i)+9;return h.slice(0,j)+msBox()+h.slice(j)}catch(e){return h}}}
const LG_R=[200,300,400,500,700,900,1000];
function lgNext(){if(!S.me)return 0;const lg=shopS().lg||{};if(lg.k===dKey())return 0;return lg.k===dKey(Date.now()-864e5)?((+lg.d||0)%7)+1:1}
function lgShow(){const d=lgNext();if(!d||document.getElementById('lgov'))return;const el=document.createElement('div');el.id='lgov';
 const t=LG_R.map((r,i)=>{const n=i+1,c=n<d?'past':n===d?'cur':'fut';return `<div class="lgt ${c}${n===7?' big':''}"><small>Día ${n}</small><span>${n===7?'🎁':'<i class="coin"></i>'}</span><b>${r}</b>${n<d?'<em>✓</em>':''}</div>`}).join('');
 el.innerHTML=`<div class="lgc"><div class="lgh">🎁 Recompensa diaria</div><div class="lgs">Día ${d} de 7 · entra todos los días y la recompensa sube</div><div class="lgg">${t}</div><button class="lgb" id="lgbtn" onclick="lgClaim()"><i class="coin"></i> Reclamar +${LG_R[d-1]}</button><button class="lgx" onclick="lgClose()">Más tarde</button></div>`;document.body.appendChild(el)}
function lgClose(){const e=document.getElementById('lgov');if(e)e.remove()}
async function lgClaim(){const d=lgNext();if(!d||S.lgBusy)return;S.lgBusy=true;const b=document.getElementById('lgbtn');if(b)b.disabled=true;
 const s=shopS(),bal=coinBal(),pr=penAmt(LG_R[d-1]);
 const ok=await shopSave({...s,bonus:Math.max(0,+s.bonus||0)+pr,lg:{k:dKey(),d}},'No se pudo reclamar la recompensa diaria. Revisa tu conexión.');
 S.lgBusy=false;if(!ok){if(b)b.disabled=false;return}
 try{SFX.coin()}catch(e){}try{coinCount(bal,coinBal())}catch(e){}
 const c=document.querySelector('#lgov .lgc');if(c)c.innerHTML=`<div class="lgw"><div class="lgwc">🪙</div><b>+${pr}</b><small>¡Recompensa del día ${d} reclamada!</small></div>`;setTimeout(lgClose,1500)}
{const _R=R;R=function(){const r=_R.apply(this,arguments);try{if(!S._lgSeen&&S.me&&S.me.uid){S._lgSeen=true;setTimeout(lgShow,600)}}catch(e){}return r}}
{const st=document.createElement('style');st.textContent=`.msbox{margin:12px 0;padding:12px;border-radius:18px;border:1.5px solid color-mix(in srgb,var(--ac,#22c55e) 55%,transparent);background:linear-gradient(160deg,color-mix(in srgb,var(--ac,#22c55e) 12%,var(--cd,#14110a)),var(--cd,#14110a))}
.mshd{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}.mshd b{font-size:15px}.mshd span{font-size:11px;opacity:.7}
.msr{display:flex;align-items:center;gap:10px;padding:8px 6px;border-top:1px solid rgba(127,127,127,.18)}.msi{font-size:22px;width:34px;height:34px;display:grid;place-items:center;border-radius:10px;background:rgba(127,127,127,.14)}
.msm{flex:1;min-width:0}.msm b{display:block;font-size:13px}.msb{height:6px;border-radius:9px;background:rgba(127,127,127,.25);margin:5px 0 2px;overflow:hidden}.msb i{display:block;height:100%;background:var(--ac,#22c55e);border-radius:9px}.msm small{font-size:10.5px;opacity:.7}
.msp,.msc,.msd{flex:0 0 auto;font:800 12px/1 inherit;padding:8px 10px;border-radius:99px;display:flex;align-items:center;gap:4px;border:0}.msp{background:rgba(127,127,127,.16)}.msd{background:rgba(34,197,94,.2);color:#4ade80}
.msc{background:linear-gradient(180deg,#FDE047,#F59E0B);color:#422006;box-shadow:0 3px 0 #92400E;cursor:pointer}.msc:active{transform:translateY(2px);box-shadow:0 1px 0 #92400E}.msr.got{opacity:.6}
#lgov{position:fixed;inset:0;z-index:99999;display:grid;place-items:center;padding:16px;background:rgba(0,0,0,.72)}.lgc{width:min(94vw,420px);padding:18px 14px;border-radius:24px;text-align:center;color:var(--tx,#fff);background:linear-gradient(170deg,#2a2208,#0f0c03);border:2px solid #FACC15;box-shadow:0 0 40px -8px #FACC15;animation:lgp .35s ease-out}
.lgh{font:900 22px/1.1 Impact,'Arial Black',sans-serif;color:#FDE047;letter-spacing:.03em}.lgs{font-size:12px;opacity:.8;margin:6px 0 12px}.lgg{display:grid;grid-template-columns:repeat(4,1fr);gap:7px;margin-bottom:14px}
.lgt{position:relative;padding:8px 2px;border-radius:12px;background:rgba(255,255,255,.07);border:1.5px solid rgba(255,255,255,.12);display:flex;flex-direction:column;align-items:center;gap:3px}.lgt small{font-size:10px;opacity:.8}.lgt span{font-size:20px;line-height:1}.lgt b{font-size:14px}.lgt.big{grid-column:span 2;background:linear-gradient(160deg,#78350f,#b45309)}
.lgt.past{opacity:.55}.lgt em{position:absolute;top:3px;right:6px;font-style:normal;color:#4ade80;font-size:12px}.lgt.cur{border-color:#FDE047;background:rgba(250,204,21,.22);transform:scale(1.06)}.lgt.fut{opacity:.8}
.lgb{width:100%;border:0;border-radius:14px;padding:14px;font:900 16px/1 inherit;display:flex;align-items:center;justify-content:center;gap:8px;background:linear-gradient(180deg,#FDE047,#F59E0B);color:#422006;box-shadow:0 4px 0 #92400E;cursor:pointer}.lgb:disabled{opacity:.6}.lgx{margin-top:10px;background:none;border:0;color:inherit;opacity:.65;font-size:12px;cursor:pointer}
.lgw{padding:18px 0}.lgwc{font-size:54px;animation:lgb .6s ease-out}.lgw b{display:block;font:900 34px/1.1 inherit;color:#FDE047}.lgw small{opacity:.8}
@keyframes lgp{from{opacity:0;transform:scale(.88)}}@keyframes lgb{0%{transform:translateY(20px) scale(.5);opacity:0}60%{transform:translateY(-10px) scale(1.15)}}`;document.head.appendChild(st)}

/* ===== Economía: subir o bajar el % de todos los precios de un apartado a la vez ===== */
function catBar(k){const v=(S.ecoCp||{})[k]||'',m=S.ecoCm&&S.ecoCm.k===k?S.ecoCm.t:'';
 return `<div style="padding:8px 0 6px"><div class="mu" style="font-size:11px;margin-bottom:4px">Cambiar TODO este apartado a la vez</div><div class="row" style="gap:6px;align-items:center"><input class="alq" type="number" inputmode="decimal" min="0" placeholder="% (ej. 50)" value="${esc(String(v))}" oninput="(S.ecoCp=S.ecoCp||{})['${k}']=this.value" style="width:90px;margin:0;padding:8px 10px;text-align:right;flex:none"><button class="btn s sm" style="flex:1;margin:0" onclick="ecoCat('${k}',1)">⬆ Subir todo</button><button class="btn s sm" style="flex:1;margin:0" onclick="ecoCat('${k}',-1)">⬇ Bajar todo</button></div>${m?`<div class="mu" style="font-size:12px;margin-top:6px;color:#4ade80">${esc(m)}</div>`:''}</div>`}
function ecoCat(k,dir){const D=S.ecoD;if(!D)return;const p=+((S.ecoCp||{})[k]);
 if(!(p>0&&p<=1000&&(dir>0||p<100))){S.ecoCm={k,t:'Escribe un porcentaje válido (para bajar, menos de 100).'};return R()}
 const f=x=>Math.max(1,Math.round((+x||0)*(1+dir*p/100)));let n=0;
 if(k.startsWith('s_')){const kind=k.slice(2);SHOP.filter(it=>it.k===kind).forEach(it=>{D.prices[it.id]=f(D.prices[it.id]);n++})}
 else if(k==='alb'){D.alb.p=f(D.alb.p);n=1}
 else if(k==='pas'){D.pass.f=f(D.pass.f);D.pass.h=f(D.pass.h);n=2}
 S.ecoCm={k,t:(dir>0?'✓ Subido ':'✓ Bajado ')+p+'% a '+n+(n===1?' precio':' precios')+'. Pulsa «Guardar precios» abajo para aplicarlo.'};R()}

/* ===== Planilla rediseñada (patrón a patrón + flotante) y modo manual al importar ===== */
/* Importar: elegir el tipo de planilla dentro de la propia importación (así cualquier temporada, también la World Series, se puede rellenar por rondas o por casillas) */
function impFmtSeg(){const lock=hasScores(),cur=S.fmt==='actual'?(S.hf?'actual5':'actual'):'antigua';
 const bt=(k,t)=>`<button class="${cur===k?'on':''}${lock&&cur!==k?' dis':''}" ${lock&&cur!==k?'disabled aria-disabled="true"':''} onclick="impFmt('${k}')">${t}</button>`;
 return `<div style="margin:12px 0 0"><div style="font-weight:800;font-size:13px;margin-bottom:6px">Tipo de planilla de esta batalla</div><div class="seg s4" style="margin:0">${bt('antigua','Antigua')}${bt('actual','Actual')}${bt('actual5','Actual 0,5')}</div><div class="mu" style="font-size:12px;margin-top:6px;line-height:1.4">${cur==='antigua'?'Por rondas: escribes el total de cada ronda o casilla por casilla, con medios puntos y todos los máximos.':'5 casillas por MC: Random, Ida, Vuelta, Acapella y Deluxe.'}${lock?' Ya empezaste a puntuar esta batalla, por eso no se puede cambiar.':''}</div></div>`}
function impFmt(f){const I=S.imp;if(!I||I.busy||!I.sc||hasScores())return;const hf=f==='actual5'?1:0,ff=hf?'actual':f;if(S.fmt===ff&&!!S.hf===!!hf)return;
 setFmt(f);
 if(I.manual||!I.res||!I.res.a){impFillGrid({a:[],b:[]});I.found=[0,0];I.doubt={}}else{try{impApply(I.res)}catch(e){impFillGrid({a:[],b:[]})}}
 I.warn='';if(I.manual)I.view='ronda';impRender()}
function impManual(){const I=S.imp;if(!I||I.busy)return;impFillGrid({a:[],b:[]});I.res={};I.found=[0,0];I.hints=[];I.doubt={};I.manual=true;I.view='ronda';I.thumb='';I.step='edit';impRender()}
{const st=document.createElement('style');st.textContent=`
.arow:not(.pld *){grid-template-columns:76px 1fr 1fr;gap:6px;padding:6px;margin-bottom:6px;border-radius:14px;background:linear-gradient(90deg,rgba(255,255,255,.06),rgba(255,255,255,0))}
.arow:not(.pld *) .alab{font:800 10.5px/1.15 inherit;letter-spacing:.12em;text-transform:uppercase;color:var(--mu);padding-left:8px;border-left:3px solid var(--ac)}
.arow .cell:not(.pld .cell){height:54px;border:0;border-radius:10px 10px 5px 5px;background:rgba(255,255,255,.07);border-bottom:4px solid color-mix(in srgb,var(--ac) 40%,transparent);box-shadow:none;font:900 22px/1 Impact,'Arial Black',sans-serif;letter-spacing:.02em;color:var(--mu)}
.arow .cell.b:not(.pld .cell){border-bottom-color:color-mix(in srgb,var(--ac2) 40%,transparent)}
.arow .cell.set:not(.pld .cell){background:color-mix(in srgb,var(--ac) 30%,var(--bg2));border-bottom-color:var(--ac);color:var(--tx)}
.arow .cell.set.b:not(.pld .cell){background:color-mix(in srgb,var(--ac2) 30%,var(--bg2));border-bottom-color:var(--ac2)}
.arow .cell.sel:not(.pld .cell){outline:2px dashed var(--ac);outline-offset:2px;box-shadow:none}
.arow .cell.sel.b:not(.pld .cell){outline-color:var(--ac2)}
.arow .tot:not(.pld .tot){height:54px;border-radius:10px;background:var(--bg);box-shadow:none;border:2px solid var(--ac);color:var(--ac);font:900 24px/1 Impact,'Arial Black',sans-serif;letter-spacing:.04em}
.arow .tot:nth-child(3):not(.pld .tot){border-color:var(--ac2);color:var(--ac2)}
.fp{width:min(92vw,360px);border:0;border-radius:16px;background:var(--bg);box-shadow:0 0 0 2px var(--ac),0 14px 34px rgba(0,0,0,.55)}
.fp-h{background:var(--bg);color:var(--tx);padding:8px 10px;gap:10px;border-bottom:2px dashed color-mix(in srgb,var(--ac) 55%,transparent)}
.fp-h::before{content:'⠿';color:var(--ac);font-size:20px;line-height:1}
.fp-t{flex:1;min-width:0;font:900 11.5px/1 Impact,'Arial Black',sans-serif;letter-spacing:.09em;text-transform:uppercase;color:var(--ac)}
.fp-b button{width:30px;height:30px;border-radius:50%;background:rgba(255,255,255,.08);color:var(--tx);border:1px solid color-mix(in srgb,var(--ac) 55%,transparent)}
.fp.min{width:auto;max-width:80vw;border-radius:999px}.fp.min .fp-h{border-bottom:0}
`;document.head.appendChild(st)}


/* Enero 2027: vistas previas y equipar */
(()=>{
const {PF,KEY}=window.P27;
const oro='#ffd76a';
const box=h=>`<div class="shpv pv27">${h}</div>`;
Object.defineProperties(window.pfArt,{
reloj:{get:()=>box(avFr(S.me||{u:'T'},'lg','reloj'))},
brindis:{get:()=>box(avFr(S.me||{u:'T'},'lg','brindis'))},
suit_rey:{get:()=>box(`<div class="m27">${stkSvg(30,true,SUITS.suit_rey.ids)}</div>`)}});
Object.assign(window.pfArt,{
pf_e3:box(['🥂','🔥','🎆'].map((e,i)=>`<span class="rx27" style="animation-delay:${i*.25}s">${e}</span>`).join('')),
pf_e5:box('<div class="bb27"><i>〰️🎊〰️</i>¡Feliz 2027!</div>'),
pf_e9:box('<div class="nm27">Tu nombre<span class="ins27"></span></div>'),
pf_e15:box('<div class="pf-pl pf-e15" style="width:100%;border-radius:14px"><div class="plv"><div class="plvh"><span>Medianoche 2027</span></div><div class="plvb"><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="plvt"><b></b><b></b></div></div></div>')});
document.addEventListener('DOMContentLoaded',()=>{
const _eq=window.pfEq;window.pfEq=async function(n){const it=PF[n-1];if(!it||!S.me||!shopOwns(it.id))return;
 if(it.k==='rx'){const s=shopS(),t=Date.now();if(!(s.rx||{}).fz_copa)await shopSave({...s,rx:{...s.rx,fz_copa:t,fz_fuego:t,fz_27:t}},'No se pudieron dar las reacciones.');return}
 if(shopS()[KEY[it.k]]!==it.id){if(it.k==='th'&&S.me.tema)await setTema('co');if(it.k==='pl'&&S.me.pl)await setPl('')}
 return _eq(n)};
const _tile=P27.tile;P27.tile=function(it){const h=_tile(it);return it.id==='pf_e3'&&shopOwns(it.id)?h.replace(/<button class="shbuy (own|eq)"[^>]*>[^<]*<\/button>/,'<button class="shbuy eq" onclick="pfEq(3)">✓ En tus duelos 🎭</button>'):h};
const _pl=plSpec;plSpec=function(){return S.me&&S.me.shop&&S.me.shop.pfpl==='pf_e15'&&shopOwns('pf_e15')?{cls:'pf-pl pf-e15',style:''}:_pl()};
const TH={pf_e2:['#3b5bdb',oro,'59,91,219','255,215,106',228,55],pf_e4:['#c9a24a','#fff3c4','201,162,74','255,243,196',42,38]};
const _at=applyTheme;applyTheme=function(){_at();const s=(S.me&&S.me.shop)||{},c=s.pfth&&shopOwns(s.pfth)&&TH[s.pfth];let e=document.getElementById('thm27');
 if(!c){if(e)e.remove();return}
 if(!e){e=document.createElement('style');e.id='thm27'}
 const h=(l)=>`hsl(${c[4]},${c[5]}%,${l}%)`;
 const css=`:root{--ac:${c[0]};--ac2:${c[1]};--acr:${c[2]};--acr2:${c[3]};--bd:rgba(${c[2]},.28);--bg:${h(10)};--bg2:${h(14)};--cd:${h(18)};--cd2:${h(23)};--navbg:${h(8)}}`;
 if(e.textContent!==css)e.textContent=css;
 if(document.head.lastElementChild!==e)document.head.appendChild(e)};
applyTheme();
});
const a=(v,d)=>`<animate attributeName="opacity" values="${v}" dur="${d}s" repeatCount="indefinite"/>`;
const f=(x,y,c,d)=>`<g transform="translate(${x} ${y})"><g stroke="${c}" stroke-width="3" stroke-linecap="round">${[0,45,90,135,180,225,270,315].map(r=>`<path d="M0-6V-16" transform="rotate(${r})"/>`).join('')}<animateTransform attributeName="transform" type="scale" values=".2;1.2;.2" dur="${d}s" repeatCount="indefinite"/>${a('0;1;0',d)}</g></g>`;
const url=(w,h,b)=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${b}</svg>`)}")`;
const head=url(300,70,f(30,38,'#f472b6',2)+f(270,32,'#22d3ee',2.6)+f(215,22,'#a78bfa',2.3));
const st=document.createElement('style');st.textContent=`
.pv27{display:flex;align-items:center;justify-content:center;gap:8px;overflow:hidden}
.m27 svg{width:110px;height:120px;display:block}
.rx27{font-size:30px;animation:j27 1s ease-in-out infinite alternate}@keyframes j27{to{transform:translateY(-8px) scale(1.15)}}
.bb27{position:relative;background:#4c1d95;color:#fff;border:2px solid ${oro};border-radius:14px;padding:12px;font-weight:800;font-size:13px}.bb27 i{position:absolute;top:-11px;right:4px;font-style:normal;font-size:12px;animation:j27 1s infinite alternate}
.nm27{font-weight:900;font-size:16px;color:#fff}
.frw-reloj,.frw-brindis{position:relative;display:inline-block;margin:12px;border-radius:50%}
.frw-reloj>*,.frw-brindis>*{position:relative;z-index:1;border-radius:50%;display:grid;place-items:center}
.frw-reloj::before{content:'';position:absolute;inset:-9px;border-radius:50%;background:repeating-conic-gradient(${oro} 0 6deg,#12103a 6deg 30deg);animation:g27 8s linear infinite}
.frw-reloj::after{content:'🕛';position:absolute;top:-18px;left:50%;transform:translateX(-50%);z-index:2;font-size:18px}
.frw-brindis::before{content:'';position:absolute;inset:-6px;border-radius:50%;background:conic-gradient(${oro},#fff8d6,#b8860b,${oro},#fff8d6,#b8860b,${oro});animation:g27 4s linear infinite}
.frw-brindis::after{content:'🥂';position:absolute;right:-12px;bottom:-8px;z-index:2;font-size:24px;animation:j27 .8s ease-in-out infinite alternate}
@keyframes g27{to{transform:rotate(360deg)}}
.pf-pl.pf-e15{--tx:#fff;--mu:#c9c2f0}
.pf-pl.pf-e15::before{content:none!important}
.pf-pl.pf-e15 .plvh,.pf-pl.pf-e15 .pl-head{background:${head} center/cover,linear-gradient(135deg,#0b0826,#4c1d95)!important;color:${oro}!important;min-height:66px;display:flex;align-items:flex-end;border-bottom:2px solid ${oro}}
.pf-pl.pf-e15 .plvb i,.pf-pl.pf-e15 .plvt b{background:linear-gradient(110deg,#2a1660 35%,${oro} 50%,#2a1660 65%) 0/300% 100%!important;border:1px solid ${oro}!important;animation:br27 2.4s linear infinite}
@keyframes br27{from{background-position:100% 0}to{background-position:0 0}}
.pfbgv.pfbg-e{position:relative!important;width:100%;min-height:110px;background:${url(200,110,f(40,32,'#f472b6',2)+f(105,22,'#22d3ee',2.6)+f(165,40,oro,2.2)+'<path fill="#0b0826" d="M0 110V75h25V60h22v25h20V55h28v35h22V68h25v20h18V58h22v52Z"/>')} bottom/cover,linear-gradient(#0b0826,#5b2470)!important}
`;document.head.appendChild(st);
})();

/* Enero: equipar igual que en el resto de la app */
{const _w=stkWear;stkWear=function(fit){const w=_w(fit),f=Array.isArray(fit)?fit:[];[['rey_corona','head'],['rey_capa','back'],['rey_aura','aura']].forEach(([id,k])=>{if(f.includes(id))w[k]=(w[k]||'')+STK_ART[id]});return w}}
Object.defineProperty(window.pfArt,'suit_rey',{get:()=>`<div class="shpv pv27"><div class="m27" style="--f1:#ffd76a;--f2:#7e22ce">${stkSvg(0,true,SUITS.suit_rey.ids)}</div></div>`});
document.addEventListener('DOMContentLoaded',()=>{
const {PF,PF0,KEY}=window.P27;
const puesto=()=>SUITS.suit_rey.ids.every(i=>((S.me&&S.me.fit)||[]).includes(i));
const _eq=window.pfEq;window.pfEq=async function(n){const it=PF[n-1];if(!it||!S.me||!shopOwns(it.id))return;
 if(it.k==='su'){await suitEq(puesto()?0:1,'suit_rey');return}
 const s=shopS();
 if(it.k==='th'&&s.cth){await shopSave({...s,cth:''},'No se pudo cambiar el color.');if(s.pfth===it.id)return}
 if(it.k==='bg'&&s.cbg){await shopSave({...s,cbg:''},'No se pudo cambiar el fondo.');if(s.pfbg===it.id)return}
 return _eq(n)};
window.pfEqId=async function(id){const i=PF.findIndex(x=>x.id===id);if(i>=0)return window.pfEq(i+1);const it=PF0.find(x=>x.id===id);if(!it||!shopOwns(id))return;const s=shopS(),k=KEY[it.k];await shopSave({...s,[k]:s[k]===id?'':id},'No se pudo equipar.')};
const _t=P27.tile;P27.tile=function(it){let h=_t(it);const s=shopS();if(!shopOwns(it.id))return h;
 const usa=it.k==='su'?puesto():it.k==='th'?s.pfth===it.id&&!s.cth:it.k==='bg'?s.pfbg===it.id&&!s.cbg:null;
 return usa===null?h:h.replace(/<button class="shbuy (own|eq)"[^>]*>[^<]*<\/button>/,`<button class="shbuy ${usa?'eq':'own'}" onclick="pfEq(${it.n})">${usa?'✓ En uso · Quitar':'Equipar'}</button>`)};
});
{const st=document.createElement('style');st.textContent=`
.frw-reloj::before,.frw-brindis::before{-webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 9px),#000 calc(100% - 8px));mask:radial-gradient(farthest-side,transparent calc(100% - 9px),#000 calc(100% - 8px));z-index:2!important;pointer-events:none}
.pf-pl.pf-e15 .plv,.pf-pl.pf-e15 .pl-card{background:linear-gradient(160deg,#0b0826,#2a1660)!important}`;document.head.appendChild(st)}

/* Atuendos en la mascota de racha: todos los obtenidos, con vista completa y en orden */
document.addEventListener('DOMContentLoaded',()=>{
const nombre=s=>s==='suit_rey'?'Rey de Año Nuevo':((SHOP.find(x=>x.id===s)||{}).n||'Traje');
stkFitH=function(){
 const cur=Array.isArray(S.me&&S.me.fit)?S.me.fit:[],dias=stkDays();
 const sueltos=OUTFITS.filter(o=>!o.set).sort((a,b)=>a.need-b.need),mios=sueltos.filter(fitOk);
 const own=shopS().own||[],sets=[...new Set(OUTFITS.filter(o=>o.set&&fitOk(o)).map(o=>o.set))].sort((a,b)=>own.indexOf(a)-own.indexOf(b));
 const card=(ids,n,on,click)=>`<button class="at27${on?' on':''}" onclick="${click}"><span>${stkSvg(0,true,ids)}</span><b>${esc(n)}</b><em>${on?'✓ Puesto':'Poner'}</em></button>`;
 const completo=s=>{const ids=OUTFITS.filter(o=>o.set===s).map(o=>o.id),on=ids.every(i=>cur.includes(i));return card(ids,nombre(s),on,`suitEq(${on?0:1},'${s}')`)};
 const nx=sueltos.find(o=>!fitOk(o));
 return `<div class="sec"><span>Atuendos de tu mascota</span><span>${sets.length+mios.length} obtenidos</span></div><div class="card" style="--f1:#ffd76a;--f2:#7e22ce">${sets.length?`<b>Conjuntos (${sets.length})</b><div class="ag27">${sets.map(completo).join('')}</div>`:''}<b>Por racha (${mios.length}/${sueltos.length})</b><div class="ag27">${mios.map(o=>card([o.id],o.n,cur.includes(o.id),`stkToggleFit('${o.id}')`)).join('')}</div>${nx?`<div class="fh">Siguiente: ${nx.ic} ${esc(nx.n)}, a los ${nx.need} días de racha (llevas ${dias})</div>`:''}</div>`};
const st=document.createElement('style');st.textContent=`.ag27{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin:10px 0 16px}.at27{display:flex;flex-direction:column;align-items:center;gap:4px;padding:10px;border-radius:14px;border:2px solid var(--bd);background:var(--cd2);color:var(--tx);font:inherit;cursor:pointer}.at27 svg{width:96px;height:120px}.at27 em{font-style:normal;font-size:12px;color:var(--mu)}.at27.on{border-color:var(--ac)}.at27.on em{color:var(--ac);font-weight:800}`;document.head.appendChild(st);
});

/* Admin: botón para meter una carta al pase desde su propia fila */
document.addEventListener('DOMContentLoaded',()=>{
if(typeof cartasAdminV0!=='function')return;
window.cdAlPase=async function(id){
 if(!ALB.some(c=>c.id===id)){achFail('Esta carta no cargó bien. Edítala y vuelve a subir la imagen.');return}
 S.pfSel=id;await pfAdmAdd();if(!pfAdmIds().includes(id))achFail(S.pfMsg||'No se pudo añadir al pase.')};
const _v=cartasAdminV0;cartasAdminV0=function(){const h=_v();if(!(window.pfLive&&pfLive()))return h;const ids=pfAdmIds();
 return h.replace(/<button class="btn s sm" onclick="cdEdit\('([^']+)'\)">/g,(m,id)=>(ids.includes(id)?'<button class="btn s sm" disabled>✓ En el pase</button>':`<button class="btn s sm" onclick="cdAlPase('${id}')">Al pase</button>`)+m)};
});
{const st=document.createElement('style');st.textContent=`.pfalc .shpv{display:flex;justify-content:center;align-items:center}.pfalc .shpv .alk{width:224px!important;flex:none;zoom:.6;aspect-ratio:auto;height:auto}.pfalc .shpv .alk-ph{flex:none;height:auto;aspect-ratio:1/1;background-size:cover;background-position:center 20%}.pfalc .shpv .alk-nm b{font-size:19px!important}.pfalc .shrar{display:none}`;document.head.appendChild(st)}

