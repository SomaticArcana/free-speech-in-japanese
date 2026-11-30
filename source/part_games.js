/* ======================= NIGHT-STAGE GAMES ======================= */
const STG_HI=(()=>{try{return (devicePixelRatio||1)>=1.5&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&!!document.createElement("canvas").getContext("webgl2");}catch(e){return false;}})();
const STG=STG_HI?{sky:"media/stage/sky@2.webp",tree:"media/stage/tree@2.webp",lab:"media/stage/lab@2.webp",theater:"media/stage/theater@2.webp",path:"media/stage/path@2.webp",dial:"media/stage/dial@2.webp",armillary:"media/stage/armillary.webp"}
 :{sky:"media/stage/sky.webp",tree:"media/stage/tree.webp",lab:"media/stage/lab.webp",theater:"media/stage/theater.webp",path:"media/stage/path.webp",dial:"media/stage/dial.webp",armillary:"media/stage/armillary.webp"};
const G={tok:0,ac:null,stream:null,an:null,lvl:0,ta:null,cache:{},offs:[],sr:null};
const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
G.SR=window.SpeechRecognition||window.webkitSpeechRecognition;
G.on=f=>G.offs.push(f);
G.ctx=()=>{if(!G.ac){const A=window.AudioContext||window.webkitAudioContext;if(!A)return null;G.ac=new A();}if(G.ac.state==="suspended")G.ac.resume();return G.ac;};
G.stop=()=>{G.tok++;G.offs.splice(0).forEach(f=>{try{f();}catch(e){}});if(G.sr){try{G.sr.abort();}catch(e){}G.sr=null;}
 if(G.stream)G.stream.getTracks().forEach(t=>t.stop());G.stream=null;G.an=null;G.lvl=0;try{player.pause();}catch(e){}document.body.classList.remove("staged");if(typeof LL!=="undefined")LL.stop();};
G.sleep=ms=>new Promise(r=>setTimeout(r,ms));
G.mic=async()=>{if(G.stream)return G.stream;if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return null;const tok=G.tok;
 try{const s=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}});
  if(tok!==G.tok){s.getTracks().forEach(t=>t.stop());return null;}G.stream=s;const ac=G.ctx();
  if(ac){const src=ac.createMediaStreamSource(s);G.an=ac.createAnalyser();G.an.fftSize=1024;src.connect(G.an);}}catch(e){G.stream=null;}
 return G.stream;};
G.lt=0;G.level=()=>{const now=performance.now(),dt=Math.min(100,now-(G.lt||now));G.lt=now;if(!G.an){G.lvl*=Math.exp(-dt/600);return G.lvl;}if(!G.ta||G.ta.length!==G.an.fftSize)G.ta=new Float32Array(G.an.fftSize);G.an.getFloatTimeDomainData(G.ta);
 let s=0;for(let i=0;i<G.ta.length;i++)s+=G.ta[i]*G.ta[i];const l=Math.min(1,Math.sqrt(s/G.ta.length)*7);const a=1-Math.exp(-dt/(l>G.lvl?40:600));G.lvl+=(l-G.lvl)*a;return G.lvl;};
G.rec=()=>{if(!G.stream||!window.MediaRecorder)return null;const ch=[];let mr;try{mr=new MediaRecorder(G.stream);}catch(e){return null;}
 mr.ondataavailable=e=>{if(e.data&&e.data.size)ch.push(e.data);};const ac=G.ctx();const at=ac?ac.currentTime:0;mr.start();
 const stop=()=>new Promise(r=>{const fin=()=>r(new Blob(ch,{type:mr.mimeType||"audio/webm"}));if(mr.state==="inactive")return fin();mr.onstop=fin;try{mr.stop();}catch(e){fin();}});
 G.on(()=>{try{if(mr.state!=="inactive")mr.stop();}catch(e){}});return {at,stop};};
G.decode=ab=>new Promise((res,rej)=>{const ac=G.ctx();if(!ac)return rej(0);const p=ac.decodeAudioData(ab.slice(0),res,rej);if(p&&p.catch)p.catch(rej);});
G.native=async id=>{const k=id+"|"+S.voice;if(G.cache[k])return G.cache[k];const u=await srcAny(id);if(!u)return null;
 try{const r=await fetch(u);return G.cache[k]=await G.decode(await r.arrayBuffer());}catch(e){return null;}};
G.concat=(bufs,gap=.14)=>{const ac=G.ctx(),sr=ac.sampleRate,g=Math.round(gap*sr);const marks=[];let n=0;bufs.forEach(b=>{marks.push(n/sr);n+=b.length+g;});
 const out=ac.createBuffer(1,Math.max(1,n),sr),d=out.getChannelData(0);let o=0;bufs.forEach(b=>{d.set(b.getChannelData(0),o);o+=b.length+g;});out.marks=marks;return out;};
G.play=(buf,when,gain=1,dest)=>{const ac=G.ctx();const s=ac.createBufferSource();s.buffer=buf;const g=ac.createGain();g.gain.value=gain;s.connect(g);g.connect(dest||ac.destination);
 s.start(when||ac.currentTime);G.on(()=>{try{s.stop();}catch(e){}});return {s,g,end:new Promise(r=>s.onended=r)};};
G.chime=ok=>{const ac=G.ctx();if(!ac)return;const t=ac.currentTime;(ok?[523.25,783.99]:[196]).forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain();o.type="sine";o.frequency.value=f;
 g.gain.setValueAtTime(0,t+i*.13);g.gain.linearRampToValueAtTime(ok?.14:.1,t+i*.13+.02);g.gain.exponentialRampToValueAtTime(.0001,t+i*.13+(ok?1:.6));o.connect(g);g.connect(ac.destination);o.start(t+i*.13);o.stop(t+i*.13+1.1);});
 try{navigator.vibrate&&navigator.vibrate(ok?18:[50,40,50]);}catch(e){}};
G.verb=()=>{const ac=G.ctx(),sr=ac.sampleRate,len=Math.floor(sr*2.4),ir=ac.createBuffer(2,len,sr);for(let c=0;c<2;c++){const d=ir.getChannelData(c);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,3.2);}
 const cv=ac.createConvolver();cv.buffer=ir;cv.connect(ac.destination);return cv;};
G.peaks=(arr,n)=>{const out=new Float32Array(n),step=arr.length/n;let mx=0;for(let i=0;i<n;i++){let m=0;const a=Math.floor(i*step),b=Math.floor((i+1)*step);for(let j=a;j<b;j+=3){const v=Math.abs(arr[j]);if(v>m)m=v;}out[i]=m;if(m>mx)mx=m;}if(mx>0)for(let i=0;i<n;i++)out[i]/=mx;return out;};
function drawWaves(cv,lanes,total,mark){const dpr=Math.min(2,devicePixelRatio||1),w=cv.clientWidth||320,hh=cv.clientHeight||150;cv.width=w*dpr;cv.height=hh*dpr;const c=cv.getContext("2d");c.setTransform(-dpr,0,0,dpr,w*dpr,0);const lh=hh/lanes.length;const labels=[];
 lanes.forEach((L,k)=>{if(!L.buf)return;const cy=lh*k+lh/2,x0=Math.max(0,L.off/total*w),x1=Math.min(w,(L.off+L.buf.duration)/total*w),n=Math.max(2,Math.floor(x1-x0)),pk=G.peaks(L.buf.getChannelData(0),n);
  const gr=c.createLinearGradient(0,cy-lh/2,0,cy+lh/2);gr.addColorStop(0,"rgba(0,0,0,0)");gr.addColorStop(.5,L.color);gr.addColorStop(1,"rgba(0,0,0,0)");c.fillStyle=gr;
  for(let i=0;i<n;i+=2){const a=Math.max(.025,pk[i])*lh*.42;c.fillRect(x0+i,cy-a,1.2,a*2);}
  labels.push([L.label,lh*k+12]);});
 if(mark!=null){const x=mark/total*w;c.strokeStyle="rgba(233,194,122,.7)";c.setLineDash([3,4]);c.beginPath();c.moveTo(x,0);c.lineTo(x,hh);c.stroke();}
 c.setTransform(dpr,0,0,dpr,0,0);c.setLineDash([]);c.fillStyle="rgba(233,228,255,.6)";c.font="600 10px system-ui,sans-serif";c.textAlign="right";labels.forEach(([t,y])=>c.fillText(t,w-4,y));}
/* the phone listens (he-IL) where the browser can; you always have the final word */
G.listen=(ms=5000,opt={})=>new Promise(res=>{if(!G.SR||G.srBroken)return res(null);let r;try{r=new G.SR();}catch(e){return res(null);}
 r.lang="ja-JP";r.continuous=!!opt.long;r.interimResults=true;r.maxAlternatives=5;let fin=[],alts=[],live="",done=false;
 const end=()=>{if(done)return;done=true;clearTimeout(t);try{r.stop();}catch(e){}if(G.sr===r)G.sr=null;res({text:(fin.join(" ")+" "+live).trim(),alts});};
 r.onresult=e=>{fin=[];alts=[];live="";for(let i=0;i<e.results.length;i++){const x=e.results[i];if(x.isFinal)fin.push(x[0].transcript);else live+=" "+x[0].transcript;for(let j=0;j<x.length;j++)alts.push(x[j].transcript);}if(opt.interim)opt.interim((fin.join(" ")+live).trim());};
 r.onerror=e=>{if(/not-allowed|service-not-allowed|language-not-supported|audio-capture/.test(e.error))G.srBroken=true;end();};
 r.onend=end;G.sr=r;const t=setTimeout(end,ms);try{r.start();}catch(e){end();}});
const hnorm=s=>String(s||"").replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96)).replace(/[\s、。！？!?,.・ー]/g,"");
G.heard=(res,id)=>{if(!res||!W[id])return false;const tg=[hnorm(W[id].he),W[id].kj?hnorm(W[id].kj):null].filter(Boolean);const pool=[res.text,...(res.alts||[])].map(hnorm);
 return pool.some(s=>tg.some(t=>s.includes(t)));};
G.canHear=()=>!!G.SR&&!G.srBroken;
const svgEl=html=>{const d=document.createElement("div");d.innerHTML=html.trim();return d.firstElementChild;};
function gHe(txt,cls,style,ll){const a={class:"ghe "+(cls||"")+(ll?" ll":""),lang:"ja",style:style||""};if(ll){a["data-ll"]=ll.mode||"draw";if(ll.dur)a["data-lldur"]=ll.dur;if(ll.delay)a["data-lldelay"]=ll.delay;}return h("div",a,txt);}
G.win=(st,el)=>{if(el)LL.settle(el);if(st&&st.attract&&el){const b=el.getBoundingClientRect();if(b.width)st.attract(b.left+b.width/2,b.top+b.height/2,900);}};
G.lose=el=>{if(el)LL.miss(el,1600);};
function thumb(up){return h("span",{html:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10v11H3V10zM7 10l4-8c1.7 0 2.6 1 2.3 2.7L12.6 9H19a2 2 0 0 1 2 2.3l-1.4 7.5A2.5 2.5 0 0 1 17.1 21H7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"'+(up?'':' transform="rotate(180 12 12)"')+'/></svg>'});}
/* the listening ring: shows the phone is listening, grows with your voice */
async function hearYou(st,ms,opt={}){const live=h("div",{class:"gsmall",style:"min-height:1.4em"},"");const ring=h("div",{class:"ring"},h("span",{},opt.label||"Speak"));
 if(!G.canHear())return null;st.foot.replaceChildren(h("div",{class:"stack",style:"align-items:center;gap:8px"},ring,live,h("button",{class:"nbtn ghost",onclick:()=>{if(G.sr)try{G.sr.stop();}catch(e){}}},"Done")));
 let quiet=performance.now(),said=false;const hz=setInterval(()=>{if(G.lvl>.2){quiet=performance.now();st.el.classList.remove("hold");}else if(!said&&performance.now()-quiet>2500)st.el.classList.add("hold");},200);G.on(()=>clearInterval(hz));
 const res=await G.listen(ms,{long:opt.long,interim:t=>{said=true;st.el.classList.remove("hold");live.textContent="";live.append(gHe(t,"","font-size:1.3rem"));}});clearInterval(hz);st.el.classList.remove("hold");return res;}
/* your verdict: the phone suggests, you decide */
function verdict(o){let done;const p=new Promise(r=>done=r);const res=o.res,ok=o.ok;const kids=[];
 if(res===undefined||res===null)kids.push(h("p",{class:"gmeta"},o.self||"Hear the native voice, then be honest with yourself."));
 else if(!res.text)kids.push(h("p",{class:"gmeta"},"The phone did not catch any words. Your call."));
 else kids.push(h("div",{class:"gsmall"},"The phone heard"),gHe(res.text,"heard"),h("p",{class:"gmeta"},ok?"That sounds like it.":"That is not the word it expected. Phones mishear, so you decide."));
 const yes=h("button",{class:"nbtn"+(ok!==false?" lead":""),onclick:()=>done(true)},thumb(1),o.yes||"I said it");
 const no=h("button",{class:"nbtn ghost",onclick:()=>done(false)},thumb(0),o.no||"Not yet");
 const btns=[o.ids?h("button",{class:"nbtn ghost",onclick:()=>playSeq(o.ids)},"Hear it"):null,yes,no].filter(Boolean);
 return {el:h("div",{class:"glass fadein",style:"max-width:360px"},...kids),btns,done:p};}
function motes(cv,st){const c=cv.getContext("2d");let w=0,hh=0;const dpr=Math.min(2,devicePixelRatio||1),P=[];
 const fit=()=>{w=cv.clientWidth;hh=cv.clientHeight;cv.width=w*dpr;cv.height=hh*dpr;c.setTransform(dpr,0,0,dpr,0,0);};
 const born=y=>P.push({x:Math.random()*w,y:y==null?hh*(.6+Math.random()*.45):y,r:.5+Math.random()*1.6,v:.12+Math.random()*.4,life:0,max:260+Math.random()*380,ph:Math.random()*6.28});
 let acc=0,att=null;st.attract=(x,y,ms)=>{att={x,y,until:performance.now()+ms};};const bgEl=st.el.querySelector(".bg"),born0=performance.now();const tick=()=>{if(!st.alive())return;if(!w){fit();for(let i=0;i<24;i++)born(Math.random()*hh);}const L=G.level();st.el.style.setProperty("--lvl",L.toFixed(3));const tn=performance.now();if(bgEl&&!RM&&tn-born0>1600){if(!bgEl.dataset.br){bgEl.dataset.br=1;bgEl.style.transition="filter 1.2s ease-in-out,opacity 1.4s ease";}bgEl.style.transform="scale("+(1+.006*(1+Math.sin(tn/4200*6.283))*(.4+.6*L)).toFixed(4)+")";}const pull=att&&tn<att.until;
  c.clearRect(0,0,w,hh);if(!RM){acc+=.05+L*1.4;while(acc>1&&P.length<150){acc--;born();}c.globalCompositeOperation="lighter";
  for(let i=P.length-1;i>=0;i--){const p=P[i];p.life++;p.y-=p.v*(1+L*2.4);p.x+=Math.sin((p.life+p.ph*60)/70)*.22;if(pull){const dx=att.x-p.x,dy=att.y-p.y,dd=dx*dx+dy*dy;if(dd<160*160){p.x+=dx*.07;p.y+=dy*.07;p.life=Math.min(p.life,p.max*.5);}}const f=p.life/p.max;
   if(f>=1||p.y<-8){P.splice(i,1);continue;}const al=Math.sin(Math.PI*f)*(.5+.35*Math.sin(p.life/9+p.ph));
   c.fillStyle="rgba(255,226,170,"+(al*.18).toFixed(3)+")";c.beginPath();c.arc(p.x,p.y,p.r*3.2,0,6.283);c.fill();
   c.fillStyle="rgba(255,244,214,"+al.toFixed(3)+")";c.beginPath();c.arc(p.x,p.y,p.r*.9,0,6.283);c.fill();}}
  requestAnimationFrame(tick);};
 const rs=()=>{w=0;};addEventListener("resize",rs);G.on(()=>removeEventListener("resize",rs));requestAnimationFrame(tick);}
function stageView(o){G.stop();const tok=G.tok;document.body.classList.add("staged");
 const body=h("div",{class:"sbody"}),foot=h("div",{class:"sfoot"}),fx=h("canvas",{class:"fx","aria-hidden":"true"});
 const el=h("section",{class:"nstage "+(o.cls||""),"aria-label":o.en},h("div",{class:"bg",style:o.bg?"background-image:url("+STG[o.bg]+")":""}),fx,
  h("header",{class:"sbar"},h("div",{class:"stitle"},gHe(o.he,"sth"),h("div",{class:"sten"},o.en)),h("button",{class:"sx","aria-label":"Leave "+o.en,onclick:()=>{location.hash="#games";}},h("span",{"aria-hidden":"true"},"×"))),body,foot);
 const st={el,body,foot,fx,tok,alive:()=>tok===G.tok,set:(b,f)=>{body.replaceChildren(...[].concat(b).filter(Boolean));foot.replaceChildren(...[].concat(f||[]).filter(Boolean));}};
 if(o.cls&&o.cls.includes("ndark")){(function lv(){if(!st.alive())return;el.style.setProperty("--lvl",G.level().toFixed(3));requestAnimationFrame(lv);})();}else motes(fx,st);
 requestAnimationFrame(()=>requestAnimationFrame(()=>el.classList.add("nin")));LL.start(st);
 setTimeout(()=>{if(st.alive())o.run(st);},0);return el;}
const GS=k=>{S.games=S.games||{};return S.games[k]=S.games[k]||{};};
const gDone=()=>Math.max(2,nextLesson());
const gLearned=()=>learnedIds(gDone()-1).filter(id=>W[id]&&W[id].a);
const gPicWords=()=>{const a=gLearned().filter(id=>PIC[id]);return a.length>=6?a:LWORDS.filter(id=>PIC[id]).slice(0,30);};
const gIntro=(st,lines,go,label,extra)=>st.set([h("div",{class:"glass fadein",style:"max-width:360px;text-align:start"},...lines.map(l=>typeof l==="string"?h("p",{class:"gmeta",style:"margin:.4em 0"},l):l)),extra],[h("button",{class:"nbtn lead",onclick:go},label||"Begin")]);
/* ---------- 1. Drop-Out Duet ---------- */
function duetRibbons(st,nat,dropAt,t0){const cv=h("canvas",{class:"ribbons","aria-hidden":"true"});const ac=G.ctx(),N=320,env=G.peaks(nat.getChannelData(0),N),T=nat.duration+1.4,mine=new Float32Array(N).fill(-1);
 let parts=null,tint=0,dropped=false,herA=1,last=performance.now();
 const loop=()=>{if(!st.alive()||!cv.isConnected)return;requestAnimationFrame(loop);const now=performance.now(),dt=Math.min(.05,(now-last)/1000);last=now;
  const dpr=Math.min(2,devicePixelRatio||1),w=cv.clientWidth,hh=cv.clientHeight;if(!w)return;if(cv.width!==Math.round(w*dpr)){cv.width=Math.round(w*dpr);cv.height=Math.round(hh*dpr);}
  const c=cv.getContext("2d");c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,w,hh);c.globalCompositeOperation="lighter";
  const t=ac.currentTime-t0,X=s=>w-6-(s/T)*(w-12),yH=hh*.30,yM=hh*.74,amp=hh*.2;
  const k=Math.floor(t/T*N);if(k>=0&&k<N){const pv=k>0&&mine[k-1]>=0?mine[k-1]:G.lvl;mine[k]=pv*.6+G.lvl*.4;}
  if(t>=dropAt&&!dropped){dropped=true;parts=[];const i0=Math.floor(dropAt/nat.duration*N);for(let n=0;n<64;n++){const i=Math.max(0,i0-Math.floor(Math.random()*N*.18));const s=i/N*nat.duration;parts.push({x:X(s),y:yH+(Math.random()*2-1)*env[i]*amp,vy:-10*Math.random(),vx:(Math.random()-.5)*14,a:1});}}
  if(dropped)herA=Math.max(.18,herA-dt/.25);
  const band=(get,cy,col,n)=>{c.beginPath();let first=true;for(let i=0;i<n;i++){const v=get(i);if(v<0)continue;const x=X(i/N*(nat.duration));const a=Math.max(.04,v)*amp;if(first){c.moveTo(x,cy-a);first=false;}else c.lineTo(x,cy-a);}
   for(let i=n-1;i>=0;i--){const v=get(i);if(v<0)continue;c.lineTo(X(i/N*nat.duration),cy+Math.max(.04,v)*amp);}c.closePath();c.globalAlpha=.42;c.fillStyle=col;c.shadowColor=col;c.shadowBlur=10;c.fill();c.globalAlpha=1;c.lineWidth=1.2;c.strokeStyle=col;c.stroke();c.shadowBlur=0;};
  const herN=Math.max(0,Math.min(N,Math.floor(Math.min(t,dropAt)/nat.duration*N)));
  band(i=>env[i],yH,"rgba(239,208,143,"+(.55*herA).toFixed(3)+")",herN);
  const mk=Math.min(N,Math.max(0,k+1));band(i=>Math.min(1,mine[i]*.9),yM,tint>0?"rgba(239,208,143,.55)":"rgba(201,196,239,.5)",mk);tint=Math.max(0,tint-dt);
  if(parts){for(const q of parts){if(q.a<=0)continue;q.vy+=30*dt*4;q.y+=q.vy*dt;q.x+=q.vx*dt;if(q.y>=yM){q.a=0;tint=1;continue;}c.fillStyle="rgba(255,236,190,"+q.a.toFixed(2)+")";c.beginPath();c.arc(q.x,q.y,1.6,0,6.283);c.fill();}}};
 requestAnimationFrame(loop);return cv;}
V["g-duet"]=()=>stageView({he:"デュエット",en:"Drop-Out Duet",bg:"sky",run:async st=>{const gs=GS("duet");
 const pool=LESSONS.map((l,i)=>({i,ids:l.sample})).filter(x=>x.i<gDone()&&x.ids.length>=2&&x.ids.every(id=>W[id]&&W[id].a));
 let k=pool.length-1;
 const level=()=>Math.min(2,Math.floor((gs.n||0)/3));
 const meaning=ids=>{const p=CH_PAT.find(p=>p[1].join()===ids.join());return p?p[2]:ids.map(short).join(" · ");};
 const beads=(ids,drop,hide,mode)=>h("div",{class:"beads"},...ids.map((id,j)=>h("div",{class:"bead"+(hide&&j>=drop?" hide":""),"data-j":j},(()=>{const g=gHe(W[id].he,"","",{mode:mode||"draw",delay:mode?0:j*180});if(hide&&j>=drop)g.dataset.llalpha="0.25";return g;})(),h("span",{class:"gsmall tr",html:trHtml(W[id].tr)}))));
 const intro=()=>{const ids=pool[k].ids,L=level(),drop=L===0?Math.ceil(ids.length/2):1;
  st.set([h("p",{class:"gmeta fadein",style:"max-width:330px"},"Speak with her. "+(L===0?"Halfway through":"After the first word")+" her voice fades, and you carry the sentence home"+(L===2?" from memory":"")+"."),
   beads(ids,drop,false),h("div",{class:"gsmall"},meaning(ids)),h("div",{class:"horizon"}),h("p",{class:"gsmall"},"Earbuds help, so the phone hears only you.")],
   [h("button",{class:"nbtn ghost",onclick:()=>playSeq(ids)},"Listen first"),pool.length>1?h("button",{class:"nbtn ghost",onclick:()=>{k=(k+pool.length-1)%pool.length;intro();}},"Other sentence"):null,h("button",{class:"nbtn lead",onclick:()=>go(ids,drop,L===2)},"Begin the duet")]);};
 const go=async(ids,drop,hide)=>{st.set([h("p",{class:"gmeta"},"Getting her voice ready")],[]);
  const bufs=[];for(const id of ids){const b=await G.native(id);if(!st.alive())return;if(!b){st.set([h("p",{class:"gmeta"},"A recording did not load. Check the connection and try again.")],[h("button",{class:"nbtn",onclick:intro},"Back")]);return;}bufs.push(b);}
  const nat=G.concat(bufs),dropAt=nat.marks[drop];await G.mic();if(!st.alive())return;
  const bd=beads(ids,drop,hide,"etched"),hz=h("div",{class:"horizon"});let rib=null;st.set([h("div",{class:"gsmall"},"Ready"),bd,hz],[h("div",{class:"ring"},h("span",{},"Duet"))]);
  for(let c=3;c>0;c--){st.body.firstChild.textContent=String(c);await G.sleep(600);if(!st.alive())return;}
  st.body.firstChild.textContent="Together";const ac=G.ctx(),rec=G.rec(),t0=ac.currentTime+.15;rib=duetRibbons(st,nat,dropAt,t0);hz.replaceWith(rib);
  const p=G.play(nat,t0,1);p.g.gain.setValueAtTime(1,t0+Math.max(0,dropAt-.25));p.g.gain.linearRampToValueAtTime(0.0001,t0+dropAt);
  hz.classList.add("sing");nat.marks.forEach((m,j)=>setTimeout(()=>{if(!st.alive())return;const b=bd.children[j];if(!b)return;b.classList.add(j<drop?"on":"you");const lw=b.querySelector(".ll"),wd=bufs[j].duration*1000;if(lw){if(j<drop)LL.draw(lw,Math.max(260,wd*.9));else{lw.dataset.llalpha="1";LL.voice(lw,Math.max(420,wd*1.2));}}if(j===drop){hz.classList.remove("sing");st.body.firstChild.textContent="Now you";}},(t0-ac.currentTime+m)*1000));
  const total=nat.duration+1.6;let stopNow;const early=new Promise(r=>stopNow=r);
  st.foot.replaceChildren(h("div",{class:"ring"},h("span",{},"You")),h("button",{class:"nbtn ghost",onclick:()=>stopNow()},"Done"));
  await Promise.race([G.sleep(total*1000+200),early]);if(!st.alive())return;
  const blob=rec?await rec.stop():null;gs.n=(gs.n||0)+1;save();
  let mine=null;if(blob&&blob.size>500){try{mine=await G.decode(await blob.arrayBuffer());}catch(e){}}if(!st.alive())return;
  const off=rec?t0-rec.at:0;result(ids,nat,mine,off,dropAt);};
 const result=(ids,nat,mine,off,dropAt)=>{const cv=h("canvas",{class:"waves"});
  const lanes=[{buf:nat,off:0,color:"rgba(239,208,143,.95)",label:"Native voice"},{buf:mine,off:-off,color:"rgba(201,196,239,.9)",label:"You"}];
  const total=Math.max(nat.duration,mine?mine.duration-off:0)+.2;
  st.set([h("div",{class:"glass fadein",style:"width:min(92vw,380px)"},h("div",{class:"gsmall",style:"text-align:start"},"Gold is her full sentence. Lavender is you. The dashes mark where she went quiet."),cv),
   mine?null:h("p",{class:"gmeta"},"No recording this time, so there is nothing to compare. Check microphone permission in Settings."),
   h("p",{class:"gmeta"},GS("duet").n%3===0&&GS("duet").n<=6?"Next round she fades out sooner.":"Listen for the rhythm more than single sounds.")],
   [mine?h("button",{class:"nbtn ghost",onclick:async()=>{const a=G.play(nat);await a.end;await G.sleep(400);if(st.alive())G.play(mine,0,1.2);}},"Her, then you"):null,
    mine?h("button",{class:"nbtn",onclick:()=>{const ac=G.ctx(),t=ac.currentTime+.05;G.play(mine,t,1.2);G.play(nat,t+Math.max(0,off),.85);}},"Together"):null,
    h("button",{class:"nbtn lead",onclick:intro},"Again")]);
  requestAnimationFrame(()=>drawWaves(cv,lanes,total,dropAt));};
 if(!pool.length){st.set([h("p",{class:"gmeta"},"Finish lesson 1 first. The duet uses the sentences you have already learned.")],[h("a",{class:"nbtn",href:"#lessons"},"Go to lessons")]);return;}
 intro();}});
/* ---------- 2. Four-Second Fuse ---------- */
const FIGS=[{name:"lamp",pts:[[.12,.62],[.3,.78],[.62,.78],[.86,.56],[.62,.48],[.3,.48],[.9,.26]],e:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,0],[3,6]]},
 {name:"menorah",pts:[[.5,.98],[.5,.56],[.5,.14],[.36,.2],[.64,.2],[.22,.2],[.78,.2],[.08,.2],[.92,.2]],e:[[0,1],[1,2],[1,3],[1,4],[1,5],[1,6],[1,7],[1,8]]},
 {name:"dove",pts:[[.08,.5],[.24,.42],[.46,.56],[.74,.5],[.94,.36],[.44,.18],[.62,.62]],e:[[0,1],[1,2],[2,3],[3,4],[2,5],[5,3],[3,6]]},
 {name:"ship",pts:[[.08,.7],[.92,.7],[.76,.88],[.24,.88],[.5,.7],[.5,.08],[.82,.6]],e:[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,4]]}];
function fuseSky(st,n){const box=h("div",{class:"fsky","aria-hidden":"true"});const regs=[];
 for(let p=0;p<n;p++){const f=FIGS[p%4],s=svgEl('<svg viewBox="0 0 100 70"><g class="ln"></g><g class="st"></g></svg>');const r=h("div",{class:"freg"},s,h("span",{},"Player "+(p+1)));box.append(r);regs.push({f,s,r,got:0});}
 st.el.append(box);G.on(()=>box.remove());
 const P=(f,i)=>[6+f.pts[i][0]*88,4+f.pts[i][1]*58];
 const draw=(rg,full)=>{const f=rg.f;let ln="",sv="";const k=full?f.pts.length:Math.min(rg.got,f.pts.length);
  f.e.forEach(([a,b])=>{const on=a<k&&b<k;if(on||full){const A=P(f,a),B=P(f,b);ln+='<line x1="'+A[0]+'" y1="'+A[1]+'" x2="'+B[0]+'" y2="'+B[1]+'" class="'+(on?"on":"faint")+'"/>';}});
  f.pts.forEach((_,i)=>{const A=P(f,i);if(i<k)sv+='<circle cx="'+A[0]+'" cy="'+A[1]+'" r="2.3" class="star"/>';else if(full)sv+='<circle cx="'+A[0]+'" cy="'+A[1]+'" r="1" class="ghost"/>';});
  rg.s.querySelector(".ln").innerHTML=ln;rg.s.querySelector(".st").innerHTML=sv;};
 return {regs,target:p=>{const rg=regs[p],i=Math.min(rg.got,rg.f.pts.length-1),A=P(rg.f,i),b=rg.s.getBoundingClientRect();return [b.left+A[0]/100*b.width,b.top+A[1]/70*b.height];},
  add:p=>{regs[p].got++;draw(regs[p]);},complete:p=>{regs[p].r.classList.add("lead");draw(regs[p],true);},focus:p=>regs.forEach((r,i)=>r.r.classList.toggle("cur",i===p))};}
function flyStar(st,from,to){const s=h("div",{class:"flystar"});s.style.left=from[0]+"px";s.style.top=from[1]+"px";st.el.append(s);
 requestAnimationFrame(()=>requestAnimationFrame(()=>{s.style.transform="translate("+(to[0]-from[0])+"px,"+(to[1]-from[1])+"px) scale(.6)";s.style.opacity=".2";}));return G.sleep(950).then(()=>s.remove());}
function dial(n,p,prev){const R=78,ang=i=>(-90-i*360/n)*Math.PI/180;let s='<svg class="ndial" viewBox="-100 -100 200 200"><circle r="'+R+'" class="groove"/>';
 for(let i=0;i<n;i++){const a=ang(i);s+='<text x="'+(Math.cos(a)*(R+16)).toFixed(1)+'" y="'+(Math.sin(a)*(R+16)+4).toFixed(1)+'" text-anchor="middle" class="'+(i===p?"on":"")+'">P'+(i+1)+'</text>';}
 s+='<circle class="emb" r="5"/></svg>';const el=svgEl(s),em=el.querySelector(".emb");const a0=ang(prev),a1=ang(p)+(p<=prev&&n>1?-2*Math.PI:0),t0=performance.now();
 const go=()=>{const k=Math.min(1,(performance.now()-t0)/900),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2,a=a0+(a1-a0)*e,rr=R-14;em.setAttribute("cx",(Math.cos(a)*rr).toFixed(1));em.setAttribute("cy",(Math.sin(a)*rr).toFixed(1));if(k<1&&el.isConnected!==false)requestAnimationFrame(go);};requestAnimationFrame(go);return el;}
V["g-fuse"]=()=>stageView({he:"どうかせん",en:"Four-Second Fuse",bg:"dial",run:st=>{const gs=GS("fuse");let n=gs.players||2,rounds=gs.rounds||3,T=gs.T||4;
 const setup=()=>{if(typeof fov!=="undefined")fov.replaceChildren();st.body.style.justifyContent="";const np=h("b",{},String(n)),nr=h("b",{},String(rounds));
  const tg=h("div",{class:"gtog"},...[[4,"4 seconds, the method's rule"],[6,"6 seconds, gentle"]].map(([v,l])=>h("button",{"aria-pressed":String(T===v),onclick:e=>{T=v;[...tg.children].forEach(b=>b.setAttribute("aria-pressed",String(b===e.currentTarget)));}},l)));
  st.set([h("div",{class:"glass fadein",style:"max-width:360px"},h("p",{class:"gmeta"},"A picture appears and the fuse starts to burn. Say the Japanese word before it goes out. Then pass the phone. The others judge with a thumb."),
    h("div",{class:"gsmall"},"Players"),h("div",{class:"gstep"},h("button",{"aria-label":"Fewer players",onclick:()=>{n=Math.max(1,n-1);np.textContent=n;}},"−"),np,h("button",{"aria-label":"More players",onclick:()=>{n=Math.min(6,n+1);np.textContent=n;}},"+")),
    h("div",{class:"gsmall",style:"margin-top:10px"},"Turns each"),h("div",{class:"gstep"},h("button",{"aria-label":"Fewer turns",onclick:()=>{rounds=Math.max(1,rounds-1);nr.textContent=rounds;}},"−"),nr,h("button",{"aria-label":"More turns",onclick:()=>{rounds=Math.min(10,rounds+1);nr.textContent=rounds;}},"+")),
    h("div",{class:"gsmall",style:"margin-top:10px"},"Fuse"),tg)],
   [h("button",{class:"nbtn lead",onclick:()=>{gs.players=n;gs.rounds=rounds;gs.T=T;save();play();}},"Light the first fuse")]);};
 let score,deck,turn,sky=null,prevP=0;
 const fov=h("div",{class:"fov","aria-hidden":"false"});st.el.insertBefore(fov,st.body);
 const geom=()=>{const vw=st.el.clientWidth,vh=st.el.clientHeight,pw=Math.max(vw,vh*.5625),ph=pw/.5625,top=(vh-ph)/2;return {cx:vw/2,cy:top+ph*.47,pw};};
 const at=(el,g,w)=>{el.style.position="absolute";el.style.left=g.cx+"px";el.style.top=g.cy+"px";if(w)el.style.width=w+"px";el.style.transform="translate(-50%,-50%)";return el;};
 const ring=(p,prev)=>{const g=geom(),Rn=.318*g.pw,Re=.351*g.pw,S=2*.42*g.pw,ang=i=>(-90-i*360/n)*Math.PI/180;let s='<svg class="nring" viewBox="'+(-S/2)+' '+(-S/2)+' '+S+' '+S+'" width="'+S+'" height="'+S+'">';
  for(let i=0;i<n;i++){const a=ang(i);s+='<text x="'+(Math.cos(a)*Rn).toFixed(1)+'" y="'+(Math.sin(a)*Rn+4).toFixed(1)+'" text-anchor="middle" class="'+(i===p?"on":"")+'">P'+(i+1)+'</text>';}
  s+='<circle class="emb" r="5"/></svg>';const el=at(svgEl(s),g),em=el.querySelector(".emb");const a0=ang(prev),a1=ang(p)+(p<=prev&&n>1?-2*Math.PI:0),t0=performance.now();
  const go=()=>{const k=Math.min(1,(performance.now()-t0)/900),q=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2,a=a0+(a1-a0)*q;em.setAttribute("cx",(Math.cos(a)*Re).toFixed(1));em.setAttribute("cy",(Math.sin(a)*Re).toFixed(1));if(k<1&&st.alive())requestAnimationFrame(go);};requestAnimationFrame(go);return el;};
 const play=async()=>{score=Array(n).fill(0);deck=shuffle(gPicWords());turn=0;prevP=0;if(sky)sky.regs.forEach(r=>r.r.remove());sky=fuseSky(st,n);await G.mic();if(st.alive())next();};
 const next=()=>{fov.replaceChildren();st.body.style.justifyContent="";if(turn>=n*rounds)return end();const p=turn%n;sky.focus(p);
  if(n>1){const g=geom(),card=at(h("div",{class:"dcard"},h("div",{class:"gsmall"},"Pass the phone to"),h("div",{style:"font-size:1.7rem;color:var(--sg-hi);margin:4px 0"},"Player "+(p+1)),h("div",{class:"gsmall"},"Score "+score[p])),g,.5*g.pw);
   fov.append(ring(p,prevP),card);st.set([],[h("button",{class:"nbtn lead",onclick:()=>fuse(p)},"Ready")]);prevP=p;}else fuse(p);};
 const fuse=async p=>{const id=deck[turn%deck.length];turn++;fov.replaceChildren();const g=geom();
  const svg=svgEl('<svg class="fuse" viewBox="0 0 200 200"><defs><linearGradient id="fz" x1="0" x2="1"><stop offset="0" stop-color="#b8893e"/><stop offset="1" stop-color="#fff1cf"/></linearGradient></defs><path d="M100 8 A92 92 0 1 0 100.1 8" fill="none" stroke="rgba(201,196,239,.18)" stroke-width="2"/><path class="live" d="M100 8 A92 92 0 1 0 100.1 8" fill="none" stroke="url(#fz)" stroke-width="3" stroke-linecap="round"/></svg>');
  const em=h("div",{class:"ember"}),pc=pic(id),medal=at(h("div",{class:"medal"},svg,pc,em),g,.615*g.pw);fov.append(medal);
  st.body.style.justifyContent="flex-start";st.set([h("div",{class:"gsmall"},n>1?"Player "+(p+1):"Say it before the fuse burns out")],[h("div",{class:"ring"},h("span",{},"Say it"))]);
  const live=svg.querySelector(".live"),len=live.getTotalLength();live.style.strokeDasharray=len;let lit=false,t0=performance.now();
  const place=f=>{const pt=live.getPointAtLength(Math.min(len,f*len)),r=medal.getBoundingClientRect(),k=r.width/200;em.style.left=(pt.x*k)+"px";em.style.top=(pt.y*k)+"px";live.style.strokeDashoffset=String(-f*len);};
  let res=null;const L=G.canHear()?G.listen(T*1000+1400,{interim:t=>{if(!lit&&G.heard({text:t},id)){lit=true;em.classList.add("lit");G.chime(true);}}}).then(r=>res=r):Promise.resolve();
  await new Promise(r=>{const step=()=>{if(!st.alive())return r();const f=(performance.now()-t0)/(T*1000);if(lit||f>=1){place(Math.min(1,f));return r();}place(f);requestAnimationFrame(step);};requestAnimationFrame(step);});
  if(!st.alive())return;if(!lit){em.classList.add("out");try{G.sr&&G.sr.stop();}catch(e){}}await L;if(!st.alive())return;
  const ok=lit||G.heard(res,id);
  const v=verdict({res,ok:G.canHear()?ok:undefined,ids:[id],yes:"Got it",no:"Not yet",self:"Hear the word. The group decides."});
  pc.classList.add("fadepic");const hw=at(gHe(W[id].he,"","font-size:2.8rem",{mode:lit?"draw":"etched",dur:lit?500:0}),g);fov.append(hw);
  st.body.style.justifyContent="flex-end";st.set([h("div",{class:"gmeta",html:trHtml(W[id].tr)+" · "+W[id].en}),v.el],v.btns);playId(id);if(!lit)G.lose(hw);else setTimeout(()=>G.win(st,hw),550);
  const good=await v.done;if(!st.alive())return;if(good){score[p]++;G.chime(true);G.win(st,hw);await flyStar(st,[g.cx,g.cy],sky.target(p));if(!st.alive())return;sky.add(p);}next();};
 const end=()=>{const order=score.map((s,i)=>[s,i]).sort((a,b)=>b[0]-a[0]);gs.games=(gs.games||0)+1;save();sky.focus(-1);if(order[0][0]>0)sky.complete(order[0][1]);
  st.set([h("div",{class:"glass fadein board"},h("div",{class:"gsmall",style:"border:0;justify-content:center"},n>1?"Standings":"Your score"),...order.map(([s,i],r)=>h("div",{},h("span",{},(r===0&&n>1?"★ ":"")+"Player "+(i+1)),h("b",{},s+" of "+rounds))))],
   [h("button",{class:"nbtn ghost",onclick:setup},"Change players"),h("button",{class:"nbtn lead",onclick:play},"Play again")]);};
 setup();}});
/* ---------- 3. Blind Pilot ---------- */
const hClusters=s=>{const out=[];for(const ch of s){if(/[\u0591-\u05C7]/.test(ch)&&out.length)out[out.length-1]+=ch;else out.push(ch);}return out;};
const hBase=c=>({"ך":"כ","ם":"מ","ן":"נ","ף":"פ","ץ":"צ"})[c[0]]||c[0];
function diffPair(a,b){const A=hClusters(a),B=hClusters(b),n=A.length,m=B.length,L=Array.from({length:n+1},()=>new Int16Array(m+1));
 for(let i=n-1;i>=0;i--)for(let k=m-1;k>=0;k--)L[i][k]=hBase(A[i])===hBase(B[k])?L[i+1][k+1]+1:Math.max(L[i+1][k],L[i][k+1]);
 const ka=new Set(),kb=new Set();let i=0,k=0;while(i<n&&k<m){if(hBase(A[i])===hBase(B[k])){ka.add(i);kb.add(k);i++;k++;}else if(L[i+1][k]>=L[i][k+1])i++;else k++;}
 const mk=(C,keep)=>h("div",{class:"ghe dword",lang:"ja"},...C.map((c,x)=>/\s/.test(c)?c:h("span",{class:keep.has(x)?"":"df"},c)));return [mk(A,ka),mk(B,kb)];}
function flightPath(st,log){const n=log.length,pts=log.map((ok,i)=>{const x=92-i*(84/Math.max(1,n-1)),y=46-Math.sin(i/Math.max(1,n-1)*Math.PI)*22+((i*37)%9-4);return [x,y,ok];});
 let s='<svg class="fpath" viewBox="0 0 100 70" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><polyline points="'+pts.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ')+'" class="fl"/>';
 pts.forEach((p,i)=>{s+=p[2]?'<g class="fs" style="animation-delay:'+(i*.2).toFixed(1)+'s"><line x1="'+(p[0]-3)+'" y1="'+p[1]+'" x2="'+(p[0]+3)+'" y2="'+p[1]+'"/><line x1="'+p[0]+'" y1="'+(p[1]-3)+'" x2="'+p[0]+'" y2="'+(p[1]+3)+'"/><circle cx="'+p[0]+'" cy="'+p[1]+'" r="1.25"/></g>':'<circle class="fm" cx="'+p[0]+'" cy="'+p[1]+'" r=".6" style="animation-delay:'+(i*.2).toFixed(1)+'s"/>';});
 const el=svgEl(s+'</svg>');const fl=el.querySelector(".fl");requestAnimationFrame(()=>{const L=fl.getTotalLength();fl.style.strokeDasharray=L;fl.style.strokeDashoffset=L;requestAnimationFrame(()=>{fl.style.transition="stroke-dashoffset 2.4s cubic-bezier(.4,0,.2,1)";fl.style.strokeDashoffset=0;});});return el;}
let PILOT_PAIRS=null;
/* room check: only when the microphone is already allowed, so a listening game never asks for it */
async function roomLoud(){try{if(!navigator.permissions)return false;const p=await navigator.permissions.query({name:"microphone"});if(p.state!=="granted")return false;}catch(e){return false;}
 await G.mic();if(!G.an)return false;const v=[];for(let i=0;i<14;i++){await G.sleep(80);v.push(G.level());}v.sort((a,b)=>a-b);return v[Math.floor(v.length/2)]>.12;}
function pilotPairs(){if(PILOT_PAIRS)return PILOT_PAIRS;const ws=(window.WORDS||[]).filter(w=>w.a&&!/[ _]/.test(w.tr)&&w.tr.length>=2);
 const key=w=>w.tr.toLowerCase().replace(/[^a-z]/g,"");const lev=(a,b)=>{if(Math.abs(a.length-b.length)>2)return 9;let p=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c;}return p[b.length];};
 const out={1:[],2:[],3:[]};for(let i=0;i<ws.length;i++)for(let j=i+1;j<ws.length;j++){const a=key(ws[i]),b=key(ws[j]);if(a===b)continue;const d=lev(a,b);
  if(d===1)out[3].push([ws[i].id,ws[j].id]);else if(d===2)out[2].push([ws[i].id,ws[j].id]);else if(d===3&&Math.abs(a.length-b.length)<=1)out[1].push([ws[i].id,ws[j].id]);}
 return PILOT_PAIRS=out;}
V["g-pilot"]=()=>stageView({he:"めかくし",en:"Blind Pilot",cls:"ndark",run:st=>{const gs=GS("pilot");const lvl=()=>Math.min(3,gs.lvl||1);
 const intro=()=>gIntro(st,[gHe("めをとじて","","font-size:1.8rem",{mode:"draw",dur:1100}),"Eyes closed. The screen goes dark. You hear two words.",
  "Swipe left if they are the same word. Swipe right if they are different. You can also tap the left or right half, or use the arrow keys.",
  "Twelve pairs a flight. Score ten and the pairs get closer: one sound apart.",h("div",{class:"gsmall"},"Level "+lvl()+" of 3 · best "+(gs.best||0)+" of 12")],fly,"Take off");
 const fly=async(force)=>{if(force!==true&&await roomLoud()){if(!st.alive())return;st.set([h("div",{class:"glass fadein",style:"max-width:340px"},gHe("しずかに","","font-size:1.8rem",{mode:"draw"}),h("p",{class:"gmeta"},"The room sounds loud. Blind Pilot trains very fine differences, and noise hides them."),h("p",{class:"gsmall"},"Headphones or a quieter spot will make every flight count."))],[h("button",{class:"nbtn ghost",onclick:intro},"Back"),h("button",{class:"nbtn lead",onclick:()=>fly(true)},"Fly anyway")]);return;}
  if(!st.alive())return;const pairs=pilotPairs()[lvl()],trials=[];for(let i=0;i<12;i++){const pr=pairs[Math.floor(Math.random()*pairs.length)];const same=Math.random()<.5;const a=pr[Math.random()<.5?0:1];trials.push(same?{a,b:a,same}:{a:pr[0],b:pr[1],same});}const log=[];
  const pulse=h("div",{class:"pulse"}),pad=h("div",{class:"pilot"},h("span",{class:"side pl"},"same"),h("span",{class:"side pr2"},"different"),pulse);
  st.set([],[]);st.el.append(pad);G.on(()=>pad.remove());let score=0;const miss=[];
  const blip=()=>{pulse.classList.remove("go");void pulse.offsetWidth;pulse.classList.add("go");};
  const answer=()=>new Promise(r=>{let x0=null;const fin=v=>{pad.onpointerdown=pad.onpointerup=null;removeEventListener("keydown",kd);r(v);};
   const kd=e=>{if(e.key==="ArrowLeft")fin("same");else if(e.key==="ArrowRight")fin("diff");else if(e.key===" ")fin("again");};addEventListener("keydown",kd);G.on(()=>removeEventListener("keydown",kd));
   pad.onpointerdown=e=>{x0=e.clientX;};pad.onpointerup=e=>{const dx=e.clientX-(x0==null?e.clientX:x0);const w=pad.clientWidth;if(Math.abs(dx)>50)fin(dx<0?"same":"diff");else fin(e.clientX<w/2?"same":"diff");};});
  await G.sleep(900);
  for(let i=0;i<trials.length;i++){const t=trials[i];if(!st.alive())return;
   for(;;){blip();await playId(t.a);await G.sleep(550);if(!st.alive())return;blip();await playId(t.b);if(!st.alive())return;const v=await answer();if(!st.alive())return;if(v==="again")continue;
    const ok=(v==="same")===t.same;G.chime(ok);log.push(ok);if(ok)score++;else miss.push(t);break;}
   await G.sleep(700);}
  pad.remove();gs.flights=(gs.flights||0)+1;gs.best=Math.max(gs.best||0,score);let up=false;if(score>=10&&lvl()<3){gs.lvl=lvl()+1;up=true;}save();
  const bgL=st.el.querySelector(".bg");bgL.style.backgroundImage="url("+STG.sky+")";st.el.classList.remove("ndark");st.el.classList.add("landed");
  st.set([flightPath(st,log),h("div",{class:"glass fadein land",style:"max-width:360px"},h("div",{style:"font-size:2.4rem;color:var(--sg-hi)"},score+" of 12"),h("div",{class:"gsmall"},"Level "+lvl()+" of 3"),h("p",{class:"gmeta"},up?"Clean landing. Next flight the pairs are closer.":score>=8?"Good ears. Ten opens the next level.":"Japanese has long and short sounds English does not hear. Every flight trains them."),
    miss.length?h("div",{style:"text-align:start"},h("div",{class:"gsmall"},"The ones that got past you"),...miss.map(t=>h("div",{class:"row",style:"justify-content:space-between;padding:6px 0;border-bottom:1px solid rgba(201,196,239,.12)"},
     h("button",{class:"nbtn ghost",style:"min-height:38px;padding:6px 12px",onclick:async()=>{await playId(t.a);await G.sleep(400);playId(t.b);}},"Hear"),h("span",{class:"gmeta"},t.same?"the same word":"two different words"),t.same?gHe(W[t.a].he,"","font-size:1.2rem"):h("div",{class:"row",style:"gap:10px"},...diffPair(W[t.a].he,W[t.b].he))))):null)],
   [h("button",{class:"nbtn ghost",onclick:()=>{st.el.classList.add("ndark");st.el.classList.remove("landed");intro();}},"Back"),h("button",{class:"nbtn lead",onclick:()=>{st.el.classList.add("ndark");st.el.classList.remove("landed");fly();}},"Fly again")]);};
 intro();}});
/* ---------- pen drawing: letters written stroke by stroke in true order (the Letters tab's own models) ---------- */
function penDraw(g,ch,o={}){const st=typeof STROKES!=="undefined"&&STROKES[ch];g.innerHTML="";if(!st)return Promise.resolve();const NS="http://www.w3.org/2000/svg";
 const paths=st.map(pts=>{const pa=document.createElementNS(NS,"path");pa.setAttribute("d","M"+pts.map(q=>q[0]+" "+q[1]).join(" L"));pa.setAttribute("class","pen");g.append(pa);return pa;});
 const nib=document.createElementNS(NS,"circle");nib.setAttribute("r",o.nib||6);nib.setAttribute("class","nib");g.append(nib);
 if(RM){nib.remove();return Promise.resolve();}
 const Ls=paths.map(pa=>{const L=pa.getTotalLength();pa.style.strokeDasharray=L;pa.style.strokeDashoffset=L;return L;});
 return new Promise(res=>{let i=0,t0=performance.now()+(o.delay||0);const step=now=>{if(!g.isConnected)return res();if(now<t0){requestAnimationFrame(step);return;}
  const L=Ls[i],dur=(o.speed||1)*(140+L*4.2),k=Math.min(1,(now-t0)/dur),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;paths[i].style.strokeDashoffset=String(L*(1-e));const pt=paths[i].getPointAtLength(L*e);nib.setAttribute("cx",pt.x);nib.setAttribute("cy",pt.y);
  if(k>=1){i++;t0=now+90;if(i>=paths.length){nib.style.transition="opacity .5s";nib.style.opacity="0";return res();}}requestAnimationFrame(step);};requestAnimationFrame(step);});}
/* ---------- voice glow: an element brightens with the live microphone level ---------- */
function voiceGlow(el,o={}){if(RM||!el)return ()=>{};let on=true;const k=o.k||1.6,b=o.blur||14;
 (function f(){if(!on||!el.isConnected){el.style.filter="";return;}const l=G.level();el.style.filter="brightness("+(1+l*k).toFixed(3)+") drop-shadow(0 0 "+(l*b).toFixed(1)+"px rgba(255,214,150,.9))";requestAnimationFrame(f);})();
 return ()=>{on=false;el.style.transition="filter .5s";el.style.filter="";setTimeout(()=>{el.style.transition="";},600);};}
/* ---------- path stones: the Then and Now plate, one stone per take (positions projected from the Blender camera) ---------- */
function pathStones(n,today){const C=[0,-6.5,2.0],a=81*Math.PI/180,F=[0,Math.sin(a),-Math.cos(a)],U=[0,Math.cos(a),Math.sin(a)],tv=0.6,th=0.6*1080/1920;
 let s='<svg class="ov stones" viewBox="0 0 540 960" aria-hidden="true"><defs><radialGradient id="stg"><stop offset="0" stop-color="#fff6dd" stop-opacity=".95"/><stop offset=".5" stop-color="#ffd58a" stop-opacity=".55"/><stop offset="1" stop-color="#ffb84d" stop-opacity="0"/></radialGradient></defs>';
 for(let i=Math.min(30,n)-1;i>=0;i--){const t=i/29,P=[Math.sin(t*4.2)*1.6*(1-t*.5)-.6*(1-t),-2+t*42,.11],d=[P[0]-C[0],P[1]-C[1],P[2]-C[2]];
  const z=d[1]*F[1]+d[2]*F[2],x=.5+(d[0]/z)/(2*th),y=.5-((d[1]*U[1]+d[2]*U[2])/z)/(2*tv),L=Math.hypot(...d),rx=(.32*(1-.35*t)/z)/(2*th)*540*1.5,ry=rx*Math.max(.12,1.15*(-d[2])/L);
  s+='<ellipse class="st'+(i===n-1&&today?' new':'')+'" cx="'+(x*540).toFixed(1)+'" cy="'+(y*960).toFixed(1)+'" rx="'+rx.toFixed(1)+'" ry="'+ry.toFixed(1)+'" fill="url(#stg)" style="animation-delay:'+(i*.04).toFixed(2)+'s"/>';}
 return svgEl(s+'</svg>');}
/* ---------- keepsake: a still of the learner's OWN tree or path, drawn on canvas from their data ---------- */
async function keepsake(kind,data){const W0=1080,H0=1920,cv=document.createElement("canvas");cv.width=W0;cv.height=H0;const c=cv.getContext("2d"),S=2;
 const img=new Image();img.src=kind==="tree"?STG.tree:STG.path;await img.decode().catch(()=>{});c.drawImage(img,0,0,W0,H0);
 try{await document.fonts.load('44px "Frank Ruhl Libre"');}catch(e){}const HF='"JPK","Hiragino Sans","Noto Sans JP",sans-serif';
 if(kind==="tree"){const TX=270,TY=345,found=data.found;const gr=c.createLinearGradient(0,TY*S,0,(TY-300)*S);gr.addColorStop(0,"#b8893e");gr.addColorStop(1,"#fff1cf");
  found.forEach((id,i)=>{const x=hsh(id),th=((x%150)-75)*Math.PI/180,r=150+((x>>>8)%150),ex=TX+r*Math.sin(th),ey=TY-r*Math.cos(th)-20;
   c.save();c.scale(S,S);c.strokeStyle=gr;c.lineWidth=2.4;c.lineCap="round";c.shadowColor="rgba(255,214,150,.9)";c.shadowBlur=10;
   c.stroke(new Path2D("M"+TX+" "+TY+" C"+TX+" "+(TY-r*.45)+" "+(ex*.6+TX*.4)+" "+(ey+50)+" "+ex+" "+ey));
   c.fillStyle="#fff1cf";c.shadowBlur=14;c.beginPath();c.arc(ex,ey,4.5,0,6.283);c.fill();c.restore();});
  c.save();c.scale(S,S);c.font="20px "+HF;c.textAlign="center";c.direction="ltr";c.fillStyle="rgba(239,208,143,.85)";c.shadowColor="rgba(0,0,0,.6)";c.shadowBlur=6;
  const boxes=[];found.slice().reverse().forEach(id=>{const x=hsh(id),th=((x%150)-75)*Math.PI/180,r=150+((x>>>8)%150),ex=TX+r*Math.sin(th),ey=TY-r*Math.cos(th)-20;const w=c.measureText(W[id].he).width,bx=Math.max(w/2+8,Math.min(540-w/2-8,ex)),by=ey-12;const bb=[bx-w/2-4,by-20,bx+w/2+4,by+6];if(boxes.some(q=>!(bb[2]<q[0]||bb[0]>q[2]||bb[3]<q[1]||bb[1]>q[3])))return;boxes.push(bb);c.fillText(W[id].he,bx,by);});c.restore();}
 else{const svgS=pathStones(data.n,false);const C=[0,-6.5,2.0];[...svgS.querySelectorAll("ellipse")].forEach(e=>{const cx=+e.getAttribute("cx")*S,cy=+e.getAttribute("cy")*S,rx=+e.getAttribute("rx")*S,ry=+e.getAttribute("ry")*S;
   c.save();c.translate(cx,cy);c.scale(1,ry/rx);const g=c.createRadialGradient(0,0,0,0,0,rx);g.addColorStop(0,"rgba(255,246,221,.95)");g.addColorStop(.5,"rgba(255,213,138,.55)");g.addColorStop(1,"rgba(255,184,77,0)");c.fillStyle=g;c.globalCompositeOperation="lighter";c.beginPath();c.arc(0,0,rx,0,6.283);c.fill();c.restore();});
  c.save();c.font="64px "+HF;c.textAlign="center";c.direction="ltr";c.fillStyle="#efd08f";c.shadowColor="rgba(255,214,150,.8)";c.shadowBlur=24;c.fillText(data.line,W0/2,470);c.restore();}
 const band=c.createLinearGradient(0,H0-330,0,H0);band.addColorStop(0,"rgba(5,6,16,0)");band.addColorStop(.45,"rgba(5,6,16,.82)");band.addColorStop(1,"rgba(5,6,16,.95)");c.fillStyle=band;c.fillRect(0,H0-330,W0,330);
 c.textAlign="center";c.fillStyle="#efd08f";c.font="58px "+HF;c.direction="ltr";c.fillText(kind==="tree"?"わたしの木":"わたしのみち",W0/2,H0-180);c.direction="ltr";
 c.fillStyle="rgba(232,228,255,.85)";c.font="500 30px system-ui,sans-serif";const d=new Date().toLocaleDateString(undefined,{year:"numeric",month:"long",day:"numeric"});
 c.fillText((kind==="tree"?"My tree · "+data.found.length+" word"+(data.found.length===1?"":"s")+" caught":"My path · "+data.n+" of 30 takes")+" · "+d,W0/2,H0-118);
 c.fillStyle="rgba(232,228,255,.5)";c.font="24px system-ui,sans-serif";c.fillText("Free Speech in Japanese",W0/2,H0-66);
 const blob=await new Promise(r=>cv.toBlob(r,"image/png"));const name="Free-Speech-in-Japanese-my-"+kind+".png";
 try{const f=new File([blob],name,{type:"image/png"});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:kind==="tree"?"My tree":"My path"});return;}}catch(e){if(e&&e.name==="AbortError")return;}
 const a=h("a",{href:URL.createObjectURL(blob),download:name});document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},4000);}
/* ---------- 4. Root Detective ---------- */
const FAM=()=>(window.ROOTS||[]).map(r=>({r,ids:(r.w||[]).filter(id=>W[id]&&W[id].a)})).filter(f=>f.ids.length>=2);
const hsh=s=>{let x=2166136261;for(const c of s){x^=c.charCodeAt(0);x=Math.imul(x,16777619);}return x>>>0;};
function treeSvg(found,newest){const TX=270,TY=345;let s='<svg class="ov" viewBox="0 0 540 960" aria-hidden="true"><defs><linearGradient id="brg" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#b8893e"/><stop offset="1" stop-color="#fff1cf"/></linearGradient><filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>';
 found.forEach((id,i)=>{const x=hsh(id),th=((x%150)-75)*Math.PI/180,r=150+((x>>>8)%150),ex=TX+r*Math.sin(th),ey=TY-r*Math.cos(th)-20;
  const d="M"+TX+" "+TY+" C"+TX+" "+(TY-r*.45)+" "+(ex*.6+TX*.4)+" "+(ey+50)+" "+ex.toFixed(1)+" "+ey.toFixed(1);const L=r*1.25;const nw=id===newest;
  s+='<path class="branch'+(nw?' grow':'')+'" d="'+d+'" stroke-width="'+(nw?3.4:2.4)+'" style="stroke-dasharray:'+L+';--len:'+L+'"/>';
  s+='<g class="leaf'+(nw?' fadein':'')+'" style="'+(nw?'animation-delay:1.2s':'')+'"><circle cx="'+ex.toFixed(1)+'" cy="'+ey.toFixed(1)+'" r="'+(nw?7:4.5)+'" fill="#fff1cf" filter="url(#glow)"/>'+(i>=found.length-6?'<text x="'+ex.toFixed(1)+'" y="'+(ey-12).toFixed(1)+'" text-anchor="middle" style="opacity:'+(nw?1:.6)+'">'+W[id].he+'</text>':'')+'</g>';});
 [[456,797],[270,799],[87,797]].forEach((p,i)=>{s+='<g class="seedp" id="seed'+i+'" transform="translate('+(p[0]-21)+' '+(p[1]-23)+') scale(.42)"></g>';});
 return svgEl(s+'</svg>');}
V["g-roots"]=()=>stageView({he:"בַּלָּשׁ הַשָּׁרָשִׁים",en:"Root Detective",bg:"",run:st=>{const gs=GS("roots");gs.found=gs.found||[];const fams=FAM();
 const plate=h("div",{class:"plate",style:"background-image:url("+STG.tree+")"});st.el.insertBefore(plate,st.fx.nextSibling);st.body.style.justifyContent="flex-start";
 const redraw=nw=>{plate.replaceChildren(treeSvg(gs.found,nw));};redraw();
 const sap=async()=>{const s=svgEl('<svg class="ov sap" viewBox="0 0 540 960" aria-hidden="true"><path d="M87 797 C140 760 230 725 270 690 L270 345"/><path d="M270 799 L270 345"/><path d="M456 797 C400 760 310 725 270 690 L270 345"/></svg>');plate.append(s);
  s.querySelectorAll("path").forEach(pa=>{const L=pa.getTotalLength();pa.style.strokeDasharray=L;pa.style.strokeDashoffset=L;requestAnimationFrame(()=>requestAnimationFrame(()=>{pa.style.transition="stroke-dashoffset 1.1s cubic-bezier(.65,0,.35,1)";pa.style.strokeDashoffset=0;}));});
  await G.sleep(1150);s.style.transition="opacity .6s";s.style.opacity="0";setTimeout(()=>s.remove(),700);};
 const firefly=id=>{const f=gHe(W[id].he,"firefly","");st.el.append(f);G.on(()=>f.remove());setTimeout(()=>f.remove(),1500);};
 const seedRow=k=>h("div",{class:"seedrow",role:"img","aria-label":"Case "+k+" of 10"},...Array.from({length:10},(_,i)=>h("i",{class:i<k?"on":""})));
 const seeds=async(letters,instant)=>{for(let i=0;i<letters.length;i++){const g=plate.querySelector("#seed"+i);if(!g)continue;const pr=penDraw(g,({"ך":"כ","ם":"מ","ן":"נ","ף":"פ","ץ":"צ"})[letters[i]]||letters[i],{speed:instant?.001:.6});if(!instant)await pr;}};
 const intro=()=>gIntro(st,["You hear two words. Are they one family, grown from the same three-letter root, or is it a trick?",
   h("p",{class:"gmeta",style:"margin:.4em 0"},"Answer out loud in Hebrew: ",h("b",{lang:"he",class:"ghe",style:"font-size:1.3rem"},"כֵּן")," ken for one family, ",h("b",{lang:"he",class:"ghe",style:"font-size:1.3rem"},"לֹא")," lo for a trick."),
   "Every family you catch grows a branch of light on the tree.",h("div",{class:"gsmall"},gs.found.length+" branches so far · "+fams.length+" families to find"),gs.found.length?h("button",{class:"nbtn ghost",style:"min-height:38px;padding:6px 14px;margin-top:10px",onclick:()=>keepsake("tree",{found:gs.found})},"Save my tree"):null],round,"Start the case");
 let qi=0,score=0;
 const trial=()=>{const f=fams[Math.floor(Math.random()*fams.length)];const same=Math.random()<.5;const sh=shuffle(f.ids);
  if(same)return {f,a:sh[0],b:sh[1],same};
  const letters=f.r.r.split("-");const others=fams.filter(g=>g!==f).map(g=>({g,score:g.r.r.split("-").filter(c=>letters.includes(c)).length})).sort((x,y)=>y.score-x.score||Math.random()-.5);
  const g=others[Math.floor(Math.random()*Math.min(4,others.length))].g;const o=shuffle(g.ids)[0];return Math.random()<.5?{f,g,a:sh[0],b:o,same}:{f,g,a:o,b:sh[0],same};};
 const round=()=>{qi=0;score=0;ask();};
 const ask=async()=>{if(qi>=10)return end();qi++;const t=trial();const o1=h("div",{class:"orb"},"1"),o2=h("div",{class:"orb"},"2");
  st.set([seedRow(qi),h("div",{class:"orbs"},o1,o2)],[]);
  await G.sleep(500);o1.classList.add("on");await playId(t.a);o1.classList.remove("on");await G.sleep(450);if(!st.alive())return;o2.classList.add("on");await playId(t.b);o2.classList.remove("on");if(!st.alive())return;
  let said=null;
  const pick=v=>{said=v;if(G.sr)try{G.sr.abort();}catch(e){}};
  const btns=[h("button",{class:"nbtn ghost",onclick:async()=>{await playId(t.a);await G.sleep(400);playId(t.b);}},"Again"),h("button",{class:"nbtn",onclick:()=>pick(true)},"כֵּן · family"),h("button",{class:"nbtn",onclick:()=>pick(false)},"לֹא · trick")];
  st.foot.replaceChildren(...btns);
  if(G.canHear()){await G.mic();const ring=h("div",{class:"ring"},h("span",{},"ken or lo"));st.body.append(ring);const lv=[...plate.querySelectorAll(".leaf")];const unglow=voiceGlow(lv[lv.length-1],{k:2.2,blur:18});G.on(unglow);
   while(said===null&&st.alive()){const r=await G.listen(4000);if(said!==null||!st.alive())break;if(!r){break;}const ws=[r.text,...(r.alts||[])].map(x=>hnorm(x).join(" ")).join(" | ");
    if(/(^|\s)(כנ|קנ|כנה)(\s|$|\|)/.test(ws))said=true;else if(/(^|\s)(לא|לו|לה)(\s|$|\|)/.test(ws))said=false;}
   ring.remove();unglow();}
  while(said===null&&st.alive())await G.sleep(120);if(!st.alive())return;
  const ok=said===t.same;G.chime(ok);if(ok)score++;
  const fam=t.same?t.f:null;let nw=null;if(ok&&t.same){[t.a,t.b].forEach(id=>{if(!gs.found.includes(id)){gs.found.push(id);nw=id;}});save();}
  await seeds(t.f.r.r.split("-"));if(!st.alive())return;if(nw){await sap();if(!st.alive())return;redraw(nw);seeds(t.f.r.r.split("-"),true);}if(ok&&!t.same)firefly(t.f.ids.includes(t.a)?t.b:t.a);
  st.set([h("div",{class:"gsmall"},ok?(t.same?"Same family. A branch grows.":"Well caught. A trick."):(t.same?"They were one family.":"A trick: two families.")),
   h("div",{class:"glass fadein",style:"max-width:340px"},...[t.a,t.b].map((id,k)=>h("div",{class:"row",style:"justify-content:space-between;gap:10px;padding:4px 0"},h("span",{class:"gmeta"},W[id].en),gHe(W[id].he,"rw","font-size:1.6rem",{mode:"draw",delay:k*350}))),
    h("div",{class:"gsmall",style:"margin-top:6px"},t.same?"Root "+t.f.r.r+": "+t.f.r.en:"Roots "+t.f.r.r+" ("+t.f.r.en+") and "+t.g.r.r+" ("+t.g.r.en+")"))],
   [h("button",{class:"nbtn lead",onclick:ask},qi>=10?"See the tree":"Next case")]);save();if(ok)setTimeout(()=>{if(st.alive())st.body.querySelectorAll(".rw").forEach(e=>G.win(st,e));},1500);};
 const end=()=>{gs.cases=(gs.cases||0)+1;gs.best=Math.max(gs.best||0,score);save();const famsFound=new Set(gs.found.map(id=>(ROOT_OF[id]||{}).r)).size;
  st.set([h("div",{class:"glass fadein"},h("div",{style:"font-size:2.2rem;color:var(--sg-hi)"},score+" of 10"),h("p",{class:"gmeta"},gs.found.length+" branches · "+famsFound+" of "+fams.length+" families on your tree."))],[h("button",{class:"nbtn ghost",onclick:intro},"Rules"),h("button",{class:"nbtn lead",onclick:round},"Another case")]);};
 intro();}});
/* ---------- 5. Body Hebrew ---------- */
function trailsToWord(st,fig,word){const src=fig.trailPts();if(RM||!src.length||!word)return;const b=word.getBoundingClientRect();if(!b.width)return;
 const cv=h("canvas",{class:"tw","aria-hidden":"true"});st.el.append(cv);const dpr=Math.min(2,devicePixelRatio||1),W=innerWidth,H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;const c=cv.getContext("2d");c.scale(dpr,dpr);
 const P=src.slice(0,90).map((s,i)=>{const tx=b.right-(i/Math.max(1,Math.min(90,src.length)-1))*b.width*.9-b.width*.05,ty=b.top+b.height*(.35+.3*Math.random());return {x:s[0],y:s[1],sx:s[0],sy:s[1],tx,ty,d:Math.random()*180,a:.4+.6*s[2]};});
 const t0=performance.now(),T=900;const step=now=>{if(!st.alive()||!cv.isConnected)return;c.clearRect(0,0,W,H);c.globalCompositeOperation="lighter";let live=false;
  P.forEach(q=>{const k=Math.max(0,Math.min(1,(now-t0-q.d)/T)),e=1-Math.pow(1-k,3);if(k<1)live=true;const x=q.sx+(q.tx-q.sx)*e,y=q.sy+(q.ty-q.sy)*e-Math.sin(Math.PI*e)*40;
   c.strokeStyle="rgba(239,208,143,"+(.35*q.a*(1-k*.6)).toFixed(3)+")";c.lineWidth=1.4;c.beginPath();c.moveTo(q.x,q.y);c.lineTo(x,y);c.stroke();q.x=x;q.y=y;
   c.fillStyle="rgba(255,241,207,"+(q.a*(1-Math.max(0,k-.85)/.15)).toFixed(3)+")";c.beginPath();c.arc(x,y,1.6,0,6.283);c.fill();});
  if(live)requestAnimationFrame(step);else cv.remove();};requestAnimationFrame(step);}
const PB={x:0,y:0,s:1,t:0,h:0,uaL:-14,faL:-8,uaR:14,faR:8,thL:-7,shL:-4,thR:7,shR:4,wheel:0};
const SIT={y:30,thL:90,shL:2,thR:86,shR:-2};
const MOVES={
 yoshev:{a:{},b:{...SIT,uaL:15,faL:70,uaR:20,faR:75,t:-6},p:2600,prop:"chair"},
 okhelv:{a:{uaR:25,faR:200},b:{uaR:30,faR:120},p:1200,prop:"plate"},
 shata:{a:{uaR:60,faR:200,h:-8},b:{uaR:95,faR:222,h:-26},p:1800,prop:"cup"},
 halakh:{a:{uaL:22,faL:10,uaR:-22,faR:-30,thL:-24,shL:-40,thR:24,shR:8},b:{uaL:-22,faL:-30,uaR:22,faR:10,thL:24,shL:8,thR:-24,shR:-40},p:1100},
 rats:{a:{t:14,uaL:45,faL:130,uaR:-50,faR:-110,thL:-35,shL:-80,thR:45,shR:15,y:-4},b:{t:14,uaL:-50,faL:-110,uaR:45,faR:130,thL:45,shL:15,thR:-35,shR:-80,y:-4},p:560},
 ba:{a:{uaL:22,faL:10,uaR:-22,faR:-30,thL:-20,shL:-30,thR:20,shR:6},b:{uaL:-22,faL:-30,uaR:22,faR:10,thL:20,shL:6,thR:-20,shR:-30},p:1100,approach:1},
 natan:{a:{uaR:15,faR:30},b:{uaR:80,faR:88},p:1800,prop:"gift"},
 omer:{a:{uaR:25,faR:200},b:{uaR:55,faR:110},p:1400,prop:"say"},
 diber:{a:{uaR:25,faR:200,uaL:-30,faL:-110},b:{uaR:60,faR:110,uaL:-60,faL:-120},p:1300,prop:"say"},
 raa:{a:{uaR:150,faR:255,h:-14,t:-4},b:{uaR:150,faR:255,h:14,t:4},p:2600},
 ahav:{a:{uaL:-25,faL:140,uaR:25,faR:220},b:{uaL:-25,faL:140,uaR:25,faR:220,s:1.06},p:1000,prop:"heart"},
 bone:{a:{uaR:130,faR:175,t:3},b:{uaR:55,faR:70,t:6},p:650,prop:"brick"},
 ofe:{a:{t:16,uaL:-25,faL:20,uaR:25,faR:-20},b:{t:20,uaL:-35,faL:40,uaR:35,faR:-40},p:900,prop:"dough"},
 nosea:{a:{...SIT,uaL:40,faL:90,uaR:45,faR:95,wheel:-22},b:{...SIT,uaL:40,faL:90,uaR:45,faR:95,wheel:22},p:1800,prop:"wheel"},
 shomer:{a:{thL:-14,thR:14,uaL:-30,faL:85,uaR:30,faR:-85,h:-16},b:{thL:-14,thR:14,uaL:-30,faL:85,uaR:30,faR:-85,h:16},p:2600},
 ratsa:{a:{uaR:120,faR:130},b:{uaR:140,faR:152,y:-6,uaL:-20},p:1600,prop:"star"},
 yakhol:{a:{uaL:-95,faL:-170,uaR:95,faR:170},b:{uaL:-95,faL:-186,uaR:95,faR:186,s:1.05},p:1100}};
function poseAt(m,ms){const k=.5-.5*Math.cos(2*Math.PI*(ms%m.p)/m.p),A={...PB,...m.a},B={...PB,...m.b},o={};for(const f in PB)o[f]=A[f]+(B[f]-A[f])*k;if(m.approach)o.s=.62+.4*((ms%3200)/3200);return o;}
function figurePath(o){const R=a=>a*Math.PI/180,seg=(p,a,l)=>[p[0]+Math.sin(R(a))*l*o.s,p[1]+Math.cos(R(a))*l*o.s];const hip=[o.x,20+o.y],N=seg(hip,180+o.t,58),sh=seg(N,o.t,7),hd=seg(N,180+o.t+o.h*.6,19);
 const SL=[sh[0]-9*o.s,sh[1]],SR=[sh[0]+9*o.s,sh[1]],HL=[hip[0]-6*o.s,hip[1]],HR=[hip[0]+6*o.s,hip[1]];
 const eL=seg(SL,o.uaL,30),hL=seg(eL,o.faL,28),eR=seg(SR,o.uaR,30),hR=seg(SR,o.uaR,30),hR2=seg(eR,o.faR,28),kL=seg(HL,o.thL,34),fL=seg(kL,o.shL,34),kR=seg(HR,o.thR,34),fR=seg(kR,o.shR,34);
 const P=pts=>"M"+pts.map(p=>p[0].toFixed(1)+" "+p[1].toFixed(1)).join(" L");
 return {d:[P([hip,N]),P([SL,SR]),P([SL,eL,hL]),P([SR,eR,hR2]),P([HL,kL,fL]),P([HR,kR,fR]),P([HL,HR])].join(" "),hd,hL,hR:hR2,N,hip,s:o.s,wheel:o.wheel,fL,fR,J:[N,SL,SR,eL,eR,hL,hR2,HL,HR,kL,kR,fL,fR]};}
function propSvg(kind,f,ms){const g=(x,y)=>x.toFixed(1)+" "+y.toFixed(1),[hx,hy]=f.hR;switch(kind){
 case "chair":return '<path d="M-14 '+(f.hip[1]+4)+' h46 M-10 '+(f.hip[1]+4)+' v38 M28 '+(f.hip[1]+4)+' v38" class="pr"/>';
 case "cup":return '<rect x="'+(hx-5)+'" y="'+(hy-12)+'" width="10" height="13" rx="2" class="pr"/>';
 case "plate":return '<ellipse cx="'+(f.hL[0]+4)+'" cy="'+(f.hL[1]+2)+'" rx="14" ry="3.5" class="pr"/>';
 case "gift":return '<rect x="'+(hx-1)+'" y="'+(hy-14)+'" width="16" height="14" class="pr"/><path d="M'+g(hx+7,hy-14)+' v14" class="pr"/>';
 case "say":{const a=.3+.7*Math.abs(Math.sin(ms/260));return '<g style="opacity:'+a.toFixed(2)+'"><path d="M'+g(f.hd[0]+16,f.hd[1]-6)+' q6 6 0 12 M'+g(f.hd[0]+23,f.hd[1]-10)+' q9 10 0 20 M'+g(f.hd[0]+30,f.hd[1]-14)+' q12 14 0 28" class="pr"/></g>';}
 case "heart":{const c=[f.N[0],f.N[1]+14],k=1+.15*Math.sin(ms/160);return '<path transform="translate('+g(c[0],c[1])+') scale('+k.toFixed(2)+')" d="M0 5 C-9 -3 -6 -9 0 -4 C6 -9 9 -3 0 5Z" fill="rgba(255,190,120,.7)" class="pr"/>';}
 case "brick":return '<rect x="30" y="18" width="22" height="11" class="pr"/>';
 case "dough":return '<ellipse cx="'+((f.hL[0]+hx)/2).toFixed(1)+'" cy="'+(Math.max(f.hL[1],hy)+3).toFixed(1)+'" rx="15" ry="5" class="pr"/>';
 case "wheel":{const c=[(f.hL[0]+hx)/2,(f.hL[1]+hy)/2];return '<g transform="translate('+g(c[0],c[1])+') rotate('+f.wheel.toFixed(1)+')"><circle r="15" class="pr"/><path d="M-15 0h30M0 0v15" class="pr"/></g>';}
 case "star":return '<path d="M62 -112 l3 8 8 0 -6 5 2 8 -7 -5 -7 5 2 -8 -6 -5 8 0z" fill="rgba(255,226,170,.8)" class="pr"/>';}return "";}
function figure(){const box=svgEl('<svg class="figure" viewBox="-100 -120 200 220" aria-hidden="true"><defs><filter id="fg" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3"/></filter><filter id="fj" x="-200%" y="-200%" width="500%" height="500%"><feGaussianBlur stdDeviation="1.6"/></filter></defs><ellipse cx="0" cy="92" rx="46" ry="6" fill="rgba(233,194,122,.10)"/><g class="trail"></g><g class="soft" filter="url(#fg)"></g><g class="core"></g><g class="joints"></g></svg>');
 let raf=0,mv=null,t0=0;const TR={hL:[],hR:[],fL:[],fR:[],hd:[]},TL=84;
 const pl=pts=>pts.map(q=>q[0].toFixed(1)+","+q[1].toFixed(1)).join(" ");
 const draw=()=>{if(!mv)return;const ms=performance.now()-t0,f=figurePath(poseAt(mv,ms));
  const bones='<path d="'+f.d+'"/><circle cx="'+f.hd[0].toFixed(1)+'" cy="'+f.hd[1].toFixed(1)+'" r="'+(12*f.s).toFixed(1)+'"/>'+(mv.prop?propSvg(mv.prop,f,ms):"");
  box.querySelector(".soft").innerHTML=bones.replace(/class="pr"/g,"");box.querySelector(".core").innerHTML=bones;
  box.querySelector(".joints").innerHTML=f.J.map(q=>'<circle cx="'+q[0].toFixed(1)+'" cy="'+q[1].toFixed(1)+'" r="2.6"/>').join("");
  if(!mv.still&&!RM){[["hL",f.hL],["hR",f.hR],["fL",f.fL],["fR",f.fR],["hd",f.hd]].forEach(([k,q])=>{TR[k].push([q[0],q[1]]);if(TR[k].length>TL)TR[k].shift();});
   let s="";for(const k in TR){const a=TR[k],n=a.length;if(n<4)continue;for(let c=0;c<4;c++){const i0=Math.floor(n*c/4),i1=Math.min(n,Math.floor(n*(c+1)/4)+1);s+='<polyline points="'+pl(a.slice(i0,i1))+'" style="opacity:'+[.08,.18,.34,.6][c]+';stroke-width:'+[.5,.9,1.4,2][c]+'"/>';}}
   box.querySelector(".trail").innerHTML=s;}else box.querySelector(".trail").innerHTML="";
  raf=requestAnimationFrame(draw);};
 box.querySelector(".soft").setAttribute("style","stroke:rgba(233,194,122,.28);stroke-width:5;fill:none");box.querySelector(".core").setAttribute("style","stroke:rgba(255,241,207,.7);stroke-width:1.1;fill:none");
 box.querySelector(".joints").setAttribute("style","fill:#fff1cf;filter:drop-shadow(0 0 3px rgba(255,226,170,.95))");box.querySelector(".trail").setAttribute("style","fill:none;stroke:#efd08f;stroke-linecap:round;stroke-linejoin:round");
 const trailPts=()=>{const m=box.getScreenCTM();if(!m)return [];const pt=box.createSVGPoint(),out=[];for(const k in TR){const a=TR[k];for(let i=a.length-1;i>=0;i-=5){pt.x=a[i][0];pt.y=a[i][1];const q=pt.matrixTransform(m);out.push([q.x,q.y,i/a.length]);}}return out;};
 return {el:box,trailPts,show:(id,still)=>{mv=MOVES[id]?{...MOVES[id]}:null;if(still&&mv){mv={a:{},b:{},p:1000,still:1};}for(const k in TR)TR[k]=[];t0=performance.now();cancelAnimationFrame(raf);if(RM&&mv){const k=mv;mv={...k,p:1e9};}draw();},stop:()=>cancelAnimationFrame(raf)};}
V["g-body"]=()=>stageView({he:"עִבְרִית בַּגּוּף",en:"Body Hebrew",bg:"sky",run:st=>{const gs=GS("body");
 const all=Object.keys(MOVES).filter(id=>W[id]&&W[id].a),known=all.filter(id=>gLearned().includes(id)),pool=known.length>=5?known:all;
 const fig=figure();G.on(fig.stop);
 const intro=()=>{fig.show("ratsa");gIntro(st,["Two ways to play, turn and turn about.",h("p",{class:"gmeta",style:"margin:.4em 0"},h("b",{},"Act it. "),"She says a word. Stand up and do it with your whole body. Then the figure shows you."),
   h("p",{class:"gmeta",style:"margin:.4em 0"},h("b",{},"Say it. "),"The figure moves. You say the word."),"Moving while you learn a word helps it stick. Give the room a little space."],()=>{i=0;score=0;turn();},"Begin",fig.el);};
 let i=0,score=0;const order=()=>shuffle(pool);let q=order();
 const turn=async()=>{if(i>=8)return end();const id=q[i%q.length],act=i%2===0;i++;
  if(act){fig.show(id,true);fig.el.classList.add("dim");st.set([h("div",{class:"gsmall"},"Turn "+i+" of 8 · Act it"),fig.el,h("p",{class:"gmeta"},"Listen, then move.")],[h("button",{class:"nbtn ghost",onclick:()=>playId(id)},"Hear it again"),h("button",{class:"nbtn lead",onclick:reveal},"Show me")]);
   await G.sleep(500);if(st.alive())playId(id);
   async function reveal(){fig.el.classList.remove("dim");fig.show(id);st.foot.replaceChildren();await G.sleep(1900);if(!st.alive())return;const v=verdict({ids:[id],yes:"I moved like that",no:"Not quite",self:"Did your body match the figure?"});
    const bw=gHe(W[id].he,"","font-size:2.2rem",{mode:"draw",delay:750});st.set([h("div",{class:"gsmall"},"Turn "+i+" of 8"),fig.el,bw,h("div",{class:"gmeta",html:trHtml(W[id].tr)+" · "+W[id].en}),v.el],v.btns);requestAnimationFrame(()=>trailsToWord(st,fig,bw));v.done.then(async ok=>{if(ok){score++;G.win(st,bw);}G.chime(ok);await G.sleep(ok?800:0);if(st.alive())turn();});}}
  else{fig.el.classList.remove("dim");fig.show(id);st.set([h("div",{class:"gsmall"},"Turn "+i+" of 8 · Say it"),fig.el,h("p",{class:"gmeta"},"What is the figure doing? Say it in Hebrew.")],[h("button",{class:"nbtn lead",onclick:say},"Say it")]);
   async function say(){await G.mic();const unglow=voiceGlow(fig.el,{k:1.4,blur:22});const res=G.canHear()?await hearYou(st,4500):null;unglow();if(!st.alive())return;const ok=G.heard(res,id);const v=verdict({res,ok:res?ok:undefined,ids:[id]});
    const bw=gHe(W[id].he,"","font-size:2.2rem",{mode:ok?"draw":"etched",delay:ok?750:0});st.set([fig.el,bw,h("div",{class:"gmeta",html:trHtml(W[id].tr)+" · "+W[id].en}),v.el],v.btns);playId(id);if(!ok)G.lose(bw);else requestAnimationFrame(()=>trailsToWord(st,fig,bw));const good=await v.done;if(good){score++;G.win(st,bw);}G.chime(good);await G.sleep(good?800:0);if(st.alive())turn();}}};
 const end=()=>{gs.plays=(gs.plays||0)+1;save();fig.show("yakhol");st.set([fig.el,h("div",{class:"glass fadein"},h("div",{style:"font-size:2.2rem;color:var(--sg-hi)"},score+" of 8"),h("p",{class:"gmeta"},"Your body remembers more than you think."))],[h("button",{class:"nbtn lead",onclick:()=>{q=order();i=0;score=0;turn();}},"Again")]);};
 intro();}});
/* ---------- 6. Then and Now ---------- */
function spiral(env){let d="";const n=env.length;for(let i=0;i<n;i++){const t=i/(n-1),a=t*2.5*6.283,r=1.2+t*8.2+env[i]*2.4;d+=(i?"L":"M")+(12+Math.cos(a)*r).toFixed(2)+" "+(12+Math.sin(a)*r).toFixed(2);}
 return svgEl('<svg class="spiral" viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>');}
async function kv(key,val){const d=await idb();return new Promise((res,rej)=>{const x=d.transaction("kv",val===undefined?"readonly":"readwrite"),s=x.objectStore("kv");let out;
 if(val===undefined){const q=s.get(key);q.onsuccess=()=>out=q.result;}else if(val===null)s.delete(key);else s.put(val,key);x.oncomplete=()=>res(out);x.onerror=()=>rej(x.error);});}
V["g-then"]=()=>stageView({he:"むかしといま",en:"Then and Now",bg:"",run:async st=>{const gs=GS("then");const plate=h("div",{class:"plate",style:"background-image:url("+STG.path+")"});st.el.insertBefore(plate,st.fx.nextSibling);const lightStones=(n,td)=>{plate.replaceChildren(pathStones(n,td));};
 let takes=[];try{takes=(await kv("tn:list"))||[];}catch(e){}if(!st.alive())return;
 const opts=LESSONS.map((l,i)=>({i,ids:l.sample})).filter(x=>x.i<gDone()&&x.ids.every(id=>W[id]&&W[id].a));
 if(!gs.sent||!gs.sent.every(id=>W[id])){const best=opts.slice().sort((a,b)=>b.ids.length-a.ids.length)[0];gs.sent=best?best.ids:["watashi","wa","gakusei","desu"];save();}
 const getBuf=async t=>{const v=await kv("tn:"+t.day);if(!v)return null;try{return await G.decode(v.buf);}catch(e){return null;}};
 const home=()=>{const td=today(),has=takes.some(t=>t.day===td),n=takes.length;lightStones(n,has);
  const dots=h("div",{class:"dots"},...Array.from({length:30},(_,i)=>{const t=takes[i];const sp=t&&t.env?spiral(t.env):null;return h("button",{class:(t?"hasrec":"")+(t&&t.day===td?" today":"")+(sp?" sealed":""),"aria-label":t?"Take "+(i+1)+", play it":"Take "+(i+1)+", not recorded yet",onclick:async()=>{if(!t)return;const b=await getBuf(t);if(b&&st.alive())G.play(b,0,1.2);}},sp||String(i+1));}));
  const line=h("div",{class:"glass fadein",style:"max-width:360px"},h("div",{class:"gsmall"},"Your line, the same every day"),h("div",{class:"beads",style:"margin:8px 0"},...gs.sent.map((id,k)=>h("div",{class:"bead"},(()=>{const g=gHe(W[id].he,"","",{mode:"draw",delay:k*200});g.dataset.llalpha=(.35+.65*Math.min(1,n/30)).toFixed(2);return g;})(),h("span",{class:"gsmall tr",html:trHtml(W[id].tr)})))),
   h("button",{class:"nbtn ghost",style:"min-height:38px;padding:6px 14px",onclick:()=>playSeq(gs.sent)},"Hear it"),
   n<=1?h("button",{class:"nbtn ghost",style:"min-height:38px;padding:6px 14px;margin-inline-start:6px",onclick:pickLine},"Choose another line"):null);
  st.set([line,h("div",{class:"glass",style:"width:min(92vw,380px)"},h("div",{class:"gsmall",style:"margin-bottom:8px"},n>=30?"Thirty takes. The path is complete.":"Take "+n+" of 30"),dots,n?h("button",{class:"nbtn ghost",style:"min-height:36px;padding:5px 14px;margin-top:10px",onclick:()=>keepsake("path",{n,line:gs.sent.map(id=>W[id].he).join(" ")})},"Save my path"):null)],
   [n>=2?h("button",{class:"nbtn"+(has?" lead":""),onclick:compare},n>=30?"Day 1 and Day 30":"Then and now"):null,h("button",{class:"nbtn"+(has?" ghost":" lead"),onclick:record},has?"Record today again":"Record today's line")]);};
 const pickLine=()=>{st.set([h("div",{class:"glass",style:"max-width:360px;text-align:start"},h("div",{class:"gsmall"},"Pick the line you will say for thirty days"),...opts.slice(-10).reverse().map(o=>h("button",{class:"nbtn ghost",style:"display:block;width:100%;margin-top:8px;text-align:center",onclick:()=>{gs.sent=o.ids;save();home();}},gHe(o.ids.map(id=>W[id].he).join(" "),"","font-size:1.3rem"))))],[h("button",{class:"nbtn ghost",onclick:home},"Back")]);};
 const record=async()=>{const m=await G.mic();if(!st.alive())return;if(!m){st.set([h("p",{class:"gmeta"},"This game needs the microphone. Allow it for this site, then try again.")],[h("button",{class:"nbtn",onclick:home},"Back")]);return;}
  const r=G.rec();let stopNow;const early=new Promise(x=>stopNow=x);
  st.set([h("div",{class:"gsmall"},"Say your line"),h("div",{class:"beads"},...gs.sent.map(id=>h("div",{class:"bead on"},gHe(W[id].he)))),h("div",{class:"ring"},h("span",{},"Recording"))],[h("button",{class:"nbtn lead",onclick:()=>stopNow()},"Done")]);
  await Promise.race([early,G.sleep(15000)]);if(!st.alive())return;const blob=await r.stop();
  let buf=null,env=null;try{buf=await blob.arrayBuffer();const db=await G.decode(buf);env=Array.from(G.peaks(db.getChannelData(0),48)).map(v=>+v.toFixed(2));}catch(e){buf=null;}if(!st.alive())return;
  if(!buf){st.set([h("p",{class:"gmeta"},"That take did not record. Try once more.")],[h("button",{class:"nbtn",onclick:home},"Back")]);return;}
  const td=today();await kv("tn:"+td,{buf,mime:blob.type,sent:gs.sent});takes=takes.filter(t=>t.day!==td);takes.push({day:td,at:Date.now(),env});takes.sort((a,b)=>a.day-b.day);await kv("tn:list",takes);
  gs.n=takes.length;save();G.chime(true);if(st.alive())home();};
 const compare=async()=>{const first=takes[0],last=takes[Math.min(29,takes.length-1)];const [a,b]=await Promise.all([getBuf(first),getBuf(last)]);if(!st.alive()||!a||!b)return;
  const cv=h("canvas",{class:"waves"}),fmt=t=>new Date(t.at).toLocaleDateString(undefined,{month:"short",day:"numeric"});const ln=takes.indexOf(last)+1;
  st.set([h("div",{class:"glass fadein",style:"width:min(92vw,380px)"},h("div",{class:"gsmall",style:"text-align:start"},"Take 1, "+fmt(first)+" · Take "+ln+", "+fmt(last)),cv),
   h("p",{class:"gmeta",style:"max-width:330px"},ln>=30?"Thirty days of the same line. Listen to the first, then the last.":"Listen for smoother joins between words and a steadier rhythm.")],
   [h("button",{class:"nbtn",onclick:async()=>{const p=G.play(a,0,1.2);await p.end;await G.sleep(500);if(st.alive())G.play(b,0,1.2);}},"Then, now"),h("button",{class:"nbtn ghost",onclick:home},"Back")]);
  requestAnimationFrame(()=>drawWaves(cv,[{buf:a,off:0,color:"rgba(201,196,239,.85)",label:"Then"},{buf:b,off:0,color:"rgba(239,208,143,.95)",label:"Now"}],Math.max(a.duration,b.duration)+.1));
  const p=G.play(a,0,1.2);await p.end;await G.sleep(500);if(st.alive())G.play(b,0,1.2);};
 home();}});
/* ---------- 7. Root Alchemy ---------- */
function mould(he,root){const C=hClusters(he),R0=root.split("-").map(c=>hBase(c));let k=0;const slot=new Set();
 C.forEach((c,i)=>{if(k<R0.length&&hBase(c)===R0[k]){slot.add(i);k++;}});if(k<R0.length)return null;
 const el=h("div",{class:"mould",lang:"ja","aria-label":"Pattern for this word"},...C.map((c,i)=>/\s/.test(c)?h("span",{class:"gap"}," "):slot.has(i)?h("span",{class:"slot","data-c":c},"\u00A0"):h("span",{class:"fix"},c)));
 el.fill=async()=>{const s=[...el.querySelectorAll(".slot")];for(const x of s){x.textContent=x.dataset.c;x.classList.add("pour");await G.sleep(180);}};return el;}
const MOULD={mikhtav:"the mi- mould: a thing made by it",mikdash:"the mi- mould: a place for it",mispar:"the mi- mould: a thing",midbar:"the mi- mould: a place",mada:"the ma- mould: a field of it",mamlakha:"the ma- mould: a realm",
 mashmaut:"the -ut mould: an idea",malkhut:"the -ut mould: an idea",sifriya:"the -iya mould: a place full of it",talmid:"the ta- mould: a person",talmud:"the ta- mould: the thing done",sofer:"the doer mould: one who does it",okhelv:"the doer mould: doing it now",
 lamad:"he did it",diber:"he did it",ahav:"he did it",malka:"the -a ending: she",emuna:"the -a ending: an idea",ahava:"the -a ending: an idea",avoda:"the -a ending: an idea",khaya:"the -a ending: a living thing",
 kadosh:"a describing word",shalem:"a describing word",barukh:"a describing word",khai:"a describing word",khayim:"the -im ending",beit_sefer:"two words: a house of it",beit_hamikdash:"two words: the house of it",barukh_haba:"two words: a greeting",
 lekhaim:"le- added: a toast",shlomo:"a name",shma:"a command",shalom:"the plain mould",sefer:"the plain mould",ktav:"the plain mould",ktovet:"the plain mould",melekh:"the plain mould",eved:"the plain mould",berekh:"the plain mould",davar:"the plain mould",emet:"the plain mould",yeda:"the plain mould",daat:"the plain mould"};
const IMPOSSIBLE=[["מ-ל-כ","כ-ת-ב","A king's letter"],["ש-ל-מ","ב-ר-כ","A blessing for a whole, peaceful home"],["ל-מ-ד","ס-פ-ר","A student in the library"],["ד-ב-ר","א-מ-נ","Speaking the truth"],["ק-ד-ש","ש-מ-ע","Hearing something holy"],
 ["ח-י-ה","א-ה-ב","To life, and to love"],["ע-ב-ד","מ-ל-כ","The servant of a king"],["י-ד-ע","ס-פ-ר","Knowledge kept in a book"],["א-כ-ל","ב-ר-כ","A blessing over the food"],["כ-ת-ב","א-מ-נ","A letter you can trust"]];
V["g-alchemy"]=()=>stageView({he:"שָׁרָשִׁים חַיִּים",en:"Root Alchemy",bg:"",run:st=>{const gs=GS("alchemy");gs.made=gs.made||0;
 const arm=h("img",{class:"armil",src:STG.armillary,alt:""});const plate=h("div",{class:"plate",style:"background-image:url("+STG.lab+")"},h("div",{class:"melt-glow"}),arm);st.el.insertBefore(plate,st.fx.nextSibling);
 {let ang=0,lt=performance.now();const spin=()=>{if(!st.alive())return;const now=performance.now();ang+=(4+10*(G.lvl||0))*(now-lt)/1000;lt=now;if(!RM)arm.style.transform="translate(-50%,-50%) rotate("+ang.toFixed(2)+"deg)";requestAnimationFrame(spin);};requestAnimationFrame(spin);}st.body.style.justifyContent="flex-start";
 const met=new Set([...gLearned(),...Object.keys(S.cards||{})]);
 const fams=FAM().map(f=>({...f,ids:f.ids.filter(id=>MOULD[id])})).filter(f=>f.ids.length);
 let elig=fams.map(f=>({...f,ids:f.ids.filter(id=>met.has(id))})).filter(f=>f.ids.length);const apprentice=elig.reduce((a,f)=>a+f.ids.length,0)<4;if(apprentice)elig=fams;
 const glyph=r=>r.split("-").join("־");
 const coin=f=>h("button",{class:"coin","aria-label":"Root "+f.r.r+", "+f.r.en},h("b",{lang:"he"},glyph(f.r.r)));
 const crucible=()=>{const r=plate.getBoundingClientRect();return [r.left+r.width*.5,r.top+r.height*.43];};
 const meltInto=el=>{const b=el.getBoundingClientRect(),[cx,cy]=crucible();el.style.setProperty("--tx",(cx-b.left-b.width/2)+"px");el.style.setProperty("--ty",(cy-b.top-b.height/2)+"px");el.classList.add("melt");};
 const menu=()=>{const two=gs.made>=8,imp=gs.made>=16;
  st.set([h("div",{class:"glass fadein",style:"max-width:360px;text-align:start"},h("p",{class:"gmeta"},"Every Hebrew root is a living metal. A recipe asks for a new shape. Choose the right metal, drop it in the crucible, and speak the word to forge it."),
    apprentice?h("p",{class:"gsmall"},"Apprentice mode: you have not met many family words yet, so every family is open. Learn them on the Roots page."):null,
    h("div",{class:"gsmall"},gs.made+" words forged")),
   h("div",{class:"stack",style:"gap:10px;width:min(90vw,340px)"},h("button",{class:"nbtn lead",onclick:()=>forge(0)},"Forge a word"),
    h("button",{class:"nbtn"+(two?"":" ghost"),disabled:!two,onclick:()=>twoBreath()},two?"Two words, one breath":"Two words, one breath · forge 8 to open"),
    h("button",{class:"nbtn"+(imp?"":" ghost"),disabled:!imp,onclick:()=>impossible()},imp?"Impossible recipes":"Impossible recipes · forge 16 to open"))],[]);};
 const deal=f=>shuffle([f,...shuffle(elig.filter(g=>g.r!==f.r)).slice(0,3)]);
 const forge=async()=>{const f=elig[Math.floor(Math.random()*elig.length)],id=shuffle(f.ids)[0],hand=deal(f);const coins=hand.map(coin);
  const md=mould(W[id].he,f.r.r);const card=h("div",{class:"glass fadein recipe"},h("div",{class:"gsmall"},"Recipe"),h("div",{style:"font-size:1.35rem;color:var(--sg-hi);margin:4px 0"},W[id].en.split(";")[0]),md,h("div",{class:"gmeta"},MOULD[id]),h("div",{class:"gsmall",style:"margin-top:6px"},"Tap the metal it is made from."));
  st.set([card],[h("div",{class:"tray"},...coins)]);
  const chosen=await new Promise(r=>coins.forEach((c,i)=>c.onclick=()=>r(i)));if(!st.alive())return;
  if(hand[chosen]!==f){coins[chosen].classList.add("crack");G.chime(false);card.append(h("p",{class:"gmeta fadein"},"The metal will not hold that shape."));
   await G.sleep(1200);if(!st.alive())return;const again=await new Promise(r=>coins.forEach((c,i)=>{if(i!==chosen)c.onclick=()=>r(i);}));if(!st.alive())return;
   if(hand[again]!==f){coins[again].classList.add("crack");G.chime(false);card.lastChild.textContent="Not this one either. The recipe was made from "+glyph(f.r.r)+".";await G.sleep(1800);}}
  const ci=hand.indexOf(f);coins.forEach((c,i)=>{if(i!==ci)c.classList.add("used");});meltInto(coins[ci]);await G.sleep(1000);if(!st.alive())return;if(md){await md.fill();await G.sleep(300);if(!st.alive())return;}
  await G.mic();card.lastChild.textContent="Now speak the word.";let res=null;if(G.canHear())res=await hearYou(st,5000,{label:"Speak"});if(!st.alive())return;
  const ok=G.heard(res,id);const v=verdict({res,ok:res?ok:undefined,ids:[id],yes:"It held",no:"It cracked",self:"Say it, then hear the master's version."});st.set([card,v.el],v.btns);
  const good=await v.done;if(!st.alive())return;
  if(good){gs.made++;save();G.chime(true);const fw=gHe(W[id].he,"","font-size:3rem",{mode:"draw",dur:900});setTimeout(()=>G.win(st,fw),1000);st.set([fw,h("div",{class:"gmeta",html:trHtml(W[id].tr)+" · "+W[id].en}),h("div",{class:"gsmall"},"From "+glyph(f.r.r)+", "+f.r.en)],
    [h("button",{class:"nbtn ghost",onclick:menu},"Laboratory"),h("button",{class:"nbtn lead",onclick:forge},"Next recipe")]);playId(id);}
  else st.set([h("div",{class:"glass fadein recipe"},h("p",{class:"gmeta"},"The metal cooled before it held its shape. Hear how the master says it, then try another."),gHe(W[id].he,"mw","font-size:2rem",{mode:"etched"}))],
    [h("button",{class:"nbtn ghost",onclick:()=>{playId(id);const m=st.body.querySelector(".mw");if(m)G.lose(m);}},"Master's version"),h("button",{class:"nbtn lead",onclick:forge},"Next recipe")]);};
 const twoBreath=async()=>{const pool=elig.filter(f=>f.ids.length>=2);const f=(pool.length?pool:fams.filter(f=>f.ids.length>=2))[Math.floor(Math.random()*(pool.length||1))]||fams[0];const c=coin(f);
  st.set([h("div",{class:"glass fadein recipe"},h("div",{class:"gsmall"},"Recipe"),h("div",{style:"font-size:1.3rem;color:var(--sg-hi)"},"Two words from "+glyph(f.r.r)+" in one breath"),h("div",{class:"gmeta"},f.r.en)),c],[h("button",{class:"nbtn lead",onclick:go},"Drop it in")]);
  async function go(){meltInto(c);await G.sleep(900);await G.mic();const res=G.canHear()?await hearYou(st,7000,{long:1,label:"One breath"}):null;if(!st.alive())return;const got=f.ids.filter(id=>G.heard(res,id));
   const v=verdict({res,ok:res?got.length>=2:undefined,ids:f.ids.slice(0,3),yes:"It held",no:"It cracked",self:"Did you say two family words in one breath?"});
   st.set([h("div",{class:"glass recipe"},h("div",{class:"gsmall"},"The family"),...f.ids.map(id=>h("div",{class:"row",style:"justify-content:space-between;gap:10px"},h("span",{class:"gmeta"},W[id].en),gHe(W[id].he,got.includes(id)?"":"","font-size:1.4rem;"+(got.includes(id)?"":"opacity:.6"))))),v.el],v.btns);
   const good=await v.done;if(good){gs.made++;save();G.chime(true);}if(st.alive())menu();}};
 const impossible=async()=>{const ok=IMPOSSIBLE.filter(x=>fams.some(f=>f.r.r===x[0])&&fams.some(f=>f.r.r===x[1]));const x=ok[Math.floor(Math.random()*ok.length)];const fa=fams.find(f=>f.r.r===x[0]),fb=fams.find(f=>f.r.r===x[1]);
  const ca=coin(fa),cb=coin(fb);const ing=[...fa.ids,...fb.ids].filter(id=>met.has(id)||apprentice);
  st.set([h("div",{class:"glass fadein recipe"},h("div",{class:"gsmall"},"Impossible recipe"),h("div",{style:"font-size:1.3rem;color:var(--sg-hi);margin:4px 0"},x[2]),h("p",{class:"gmeta"},"There is no single right answer. Join the two metals in one spoken line a Hebrew speaker would understand."),
    h("div",{class:"inv"},...ing.map(id=>h("span",{},W[id].he)))),h("div",{class:"tray"},ca,cb)],[h("button",{class:"nbtn lead",onclick:go},"Begin")]);
  async function go(){meltInto(ca);meltInto(cb);await G.sleep(900);const m=await G.mic();const r=G.rec();const res=G.canHear()?await hearYou(st,10000,{long:1,label:"Speak"}):await new Promise(done=>{st.foot.replaceChildren(h("div",{class:"ring"},h("span",{},"Speak")),h("button",{class:"nbtn",onclick:()=>done(null)},"Done"));});
   if(!st.alive())return;const blob=r?await r.stop():null;let mine=null;try{if(blob&&blob.size>500)mine=await G.decode(await blob.arrayBuffer());}catch(e){}
   const got=ing.filter(id=>G.heard(res,id));const v=verdict({res,ok:undefined,yes:"A speaker would understand",no:"Not yet",self:"Hear yourself, then judge it as a Hebrew speaker would."});
   st.set([h("div",{class:"glass recipe"},h("div",{class:"gsmall"},x[2]),got.length?h("div",{class:"inv",style:"margin-top:8px"},...got.map(id=>h("span",{class:"used"},W[id].he))):null),v.el],[mine?h("button",{class:"nbtn ghost",onclick:()=>G.play(mine,0,1.2)},"Hear yourself"):null,...v.btns]);
   if(mine)G.play(mine,0,1.2);const good=await v.done;if(good){gs.made++;gs.impossible=(gs.impossible||0)+1;save();G.chime(true);}if(st.alive())menu();}};
 menu();}});
/* ---------- 8. One-Breath Theater ---------- */
function candleHouse(st){const cv=h("canvas",{class:"house","aria-hidden":"true"});const N=90,C=[];let target=0,litN=0,flare=0;
 const rows=[14,16,18,20,22];let k=0;rows.forEach((n,r)=>{for(let i=0;i<n;i++){C.push({r,x:(i+.5+(r%2?.5:0))/(n+.5),ph:Math.random()*6.28,f:6+Math.random()*4,lit:0,a:0});k++;}});
 const order=C.map((c,i)=>i).sort((a,b)=>(C[b].r-C[a].r)||Math.random()-.5);
 const loop=()=>{if(!st.alive()||!cv.isConnected)return;requestAnimationFrame(loop);const dpr=Math.min(2,devicePixelRatio||1),w=cv.clientWidth,hh=cv.clientHeight;if(!w)return;
  if(cv.width!==Math.round(w*dpr)){cv.width=Math.round(w*dpr);cv.height=Math.round(hh*dpr);}const c=cv.getContext("2d");c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,w,hh);
  while(litN<target&&litN<N){C[order[litN]].lit=1;litN++;}while(litN>target&&litN>0){litN--;C[order[litN]].lit=0;}
  const t=performance.now()/1000,L=G.lvl||0;flare=Math.max(0,flare-.016);c.globalCompositeOperation="lighter";
  C.forEach(q=>{const sc=.55+q.r*.11,y=hh*(.12+q.r*.19),x=w*(.04+q.x*.92);q.a+=((q.lit?1:0)-q.a)*.08;
   c.fillStyle="rgba(201,196,239,"+(.18*sc).toFixed(3)+")";c.fillRect(x-.5,y,1,2.5*sc);
   if(q.a>.02){const fl=(.85+.15*Math.sin(t*q.f+q.ph))*(1+.4*L+.6*flare)*q.a,r=1.6*sc;const g=c.createRadialGradient(x,y-r,0,x,y-r,r*5);g.addColorStop(0,"rgba(255,190,110,"+(.22*fl).toFixed(3)+")");g.addColorStop(1,"rgba(255,160,80,0)");c.fillStyle=g;c.beginPath();c.arc(x,y-r,r*5,0,6.283);c.fill();
    c.fillStyle="rgba(255,230,180,"+(.95*fl).toFixed(3)+")";c.beginPath();c.ellipse(x,y-r*1.1,r*.45,r*1.1,0,0,6.283);c.fill();}});};
 requestAnimationFrame(loop);return {el:cv,set:v=>{target=Math.max(0,Math.min(N,Math.round(v)));},add:v=>{target=Math.min(N,target+v);},get:()=>target,flare:()=>{flare=1;},N};}
function applause(){const ac=G.ctx();if(!ac)return;const len=ac.sampleRate*1.4,b=ac.createBuffer(1,len,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<len;i++){const t=i/len;d[i]=(Math.random()*2-1)*Math.sin(Math.PI*t)*(Math.random()<.3?1:.35);}
 const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();f.type="lowpass";f.frequency.value=1200;g.gain.value=.05;s.buffer=b;s.connect(f);f.connect(g);g.connect(ac.destination);s.start();}
function rose(){let s='<svg class="rose" viewBox="-20 -20 40 40" aria-hidden="true">';for(let i=0;i<12;i++){const a=i*30,r=i<6?9:15;s+='<path transform="rotate('+a+')" d="M0 0 C'+(r*.35)+' -'+(r*.45)+' '+(r*.2)+' -'+r+' 0 -'+r+' C-'+(r*.2)+' -'+r+' -'+(r*.35)+' -'+(r*.45)+' 0 0"/>';}return svgEl(s+'<circle r="2.2"/></svg>');}
V["g-theater"]=()=>stageView({he:"ひといき",en:"One-Breath Theater",bg:"theater",run:st=>{const gs=GS("theater");
 const spot=h("div",{class:"nspot"}),cl=h("div",{class:"curtain cl"}),cr=h("div",{class:"curtain cr"});st.el.insertBefore(spot,st.fx.nextSibling);const house=candleHouse(st),sw=h("div",{class:"stagewords"});st.el.insertBefore(house.el,spot.nextSibling);st.el.insertBefore(sw,house.el);st.el.append(cl,cr);let understood=false;
 const scenes=LESSONS.map((l,i)=>({i,l})).filter(x=>x.i<gDone()&&x.l.talk);let si=scenes.length-1,partner=false,mood=0;const MOODS=["plain","happy","angry","confused"];
 const inv=x=>{const own=x.l.words.filter(id=>W[id]&&W[id].a),prev=LESSONS.slice(0,x.i).flatMap(l=>l.words).filter(id=>W[id]&&W[id].a&&!own.includes(id));return [...own,...shuffle(prev).slice(0,Math.max(0,Math.min(3,7-own.length)))];};
 const secs=()=>8+Math.min(7,gs.n||0);
 let takes=[];
 const program=()=>{st.el.classList.add("nopen");sw.replaceChildren();house.set(0);understood=false;const x=scenes[si],items=inv(x);
  const tg=h("div",{class:"gtog"},...MOODS.map((m,i)=>h("button",{"aria-pressed":String(i===mood),onclick:e=>{mood=i;[...tg.children].forEach(b=>b.setAttribute("aria-pressed",String(b===e.currentTarget)));}},m)));
  const pt=h("button",{"aria-pressed":String(partner),onclick:()=>{partner=!partner;pt.setAttribute("aria-pressed",String(partner));}},"Silent partner speaks first");
  st.set([h("div",{class:"glass fadein",style:"max-width:360px"},h("div",{class:"gsmall"},"Tonight's scene · lesson "+(x.i+1)),h("p",{class:"gmeta",style:"color:#efeaff"},x.l.talk),
    h("div",{class:"gsmall",style:"margin-top:8px"},"Your words. Only these, and only Japanese."),h("div",{class:"inv",style:"margin-top:6px"},...items.map(id=>h("span",{title:W[id].en},W[id].he))),
    h("div",{class:"props",style:"margin-top:10px"},...items.filter(id=>PIC[id]).slice(0,5).map(id=>pic(id))),
    h("div",{class:"gsmall",style:"margin-top:10px"},"One breath: about "+secs()+" seconds. No fixing mid-sentence."),h("div",{class:"gtog",style:"margin-top:8px"},pt),h("div",{class:"gsmall",style:"margin-top:8px"},"Director's cut: play it"),tg)],
   [scenes.length>1?h("button",{class:"nbtn ghost",onclick:()=>{si=(si+scenes.length-1)%scenes.length;takes=[];program();}},"Other scene"):null,h("button",{class:"nbtn lead",onclick:()=>perform(x,items)},"Raise the curtain")]);};
 const breathRing=()=>{const s=svgEl('<svg class="breath" viewBox="0 0 160 160" aria-hidden="true"><circle cx="80" cy="80" r="70" stroke="rgba(201,196,239,.2)" stroke-width="2"/><circle class="bar" cx="80" cy="80" r="70" stroke="#efd08f" stroke-width="3" stroke-linecap="round" transform="rotate(-90 80 80)"/><circle class="in" cx="80" cy="80" r="40" fill="rgba(233,194,122,.08)" stroke="rgba(233,194,122,.4)"/></svg>');return s;};
 const perform=async(x,items)=>{await G.mic();if(!st.alive())return;
  if(partner){st.set([h("div",{class:"gsmall"},"Your partner speaks"),gHe(x.l.sample.map(id=>W[id].he).join(" "),"","font-size:1.8rem;opacity:.8")],[]);await playSeq(x.l.sample);await G.sleep(500);if(!st.alive())return;}
  st.el.classList.remove("nopen");st.set([h("div",{class:"gsmall"},"Breathe in")],[]);await G.sleep(1300);if(!st.alive())return;
  st.el.classList.add("nopen");await G.sleep(900);if(!st.alive())return;
  const ring=breathRing(),b=ring.querySelector(".bar"),inn=ring.querySelector(".in"),C=2*Math.PI*70;b.style.strokeDasharray=C;
  st.set([h("div",{class:"gsmall"},MOODS[mood]==="plain"?"Speak":"Speak, "+MOODS[mood]),ring],[h("button",{class:"nbtn ghost",onclick:()=>{stopNow();}},"Curtain")]);
  let stopNow;const early=new Promise(r=>stopNow=r);const r=G.rec();const T=secs()*1000,t0=performance.now();
  sw.replaceChildren();house.set(0);const seen=new Set();const onWord=t=>{items.forEach(id=>{if(!seen.has(id)&&G.heard({text:t},id)){seen.add(id);house.add(5+Math.floor(Math.random()*8));const g=gHe(W[id].he,"","font-size:2.1rem",{mode:"draw"});g.style.setProperty("--dx",((seen.size%2?1:-1)*(18+seen.size*14))+"px");sw.append(g);}});};
  let res=null;const L=G.canHear()?G.listen(T+600,{long:1,interim:onWord}).then(v=>res=v):Promise.resolve();
  (function anim(){if(!st.alive())return;const f=Math.min(1,(performance.now()-t0)/T);b.style.strokeDashoffset=String(C*f);inn.setAttribute("r",(40+18*Math.sin(Math.PI*f)+10*G.lvl).toFixed(1));if(f<1)requestAnimationFrame(anim);})();
  await Promise.race([G.sleep(T),early]);if(!st.alive())return;try{G.sr&&G.sr.stop();}catch(e){}
  const blob=r?await r.stop():null;st.el.classList.remove("nopen");await L;await G.sleep(1300);if(st.alive())st.el.classList.add("nopen");if(!st.alive())return;
  let mine=null;try{if(blob&&blob.size>500)mine=await G.decode(await blob.arrayBuffer());}catch(e){}
  const used=res?items.filter(id=>G.heard(res,id)):null;gs.n=(gs.n||0)+1;save();
  takes.push({mood:MOODS[mood],mine,used,blob});if(takes.length>3)takes.shift();review(x,items,takes[takes.length-1]);};
 const ghost=(tk,items)=>{if(!tk.mine)return;const ac=G.ctx(),verb=G.verb(),t=ac.currentTime+.1;G.play(tk.mine,t,1.15);const ids=(tk.used&&tk.used.length?tk.used:items);
  ids.forEach(async(id,i)=>{const b=await G.native(id);if(!b||!st.alive())return;const pan=ac.createStereoPanner?ac.createStereoPanner():null;const g=ac.createGain();g.gain.value=.32;
   if(pan){pan.pan.value=(i%2?1:-1)*(.3+.5*Math.random());g.connect(pan);pan.connect(verb);}else g.connect(verb);const s=ac.createBufferSource();s.buffer=b;s.connect(g);s.start(t+Math.random()*Math.max(.5,tk.mine.duration-1));G.on(()=>{try{s.stop();}catch(e){}});});};
 const review=(x,items,tk)=>{const checks=[["Someone was on stage",false],["They wanted something",false],["The scene had an ending",false]];
  if(tk.used===null)checks.unshift(["I used every word I could",false]);
  const verdictEl=h("div",{class:"gmeta",style:"font-size:1.05rem;color:#efeaff;margin-top:6px"});
  const upd=()=>{const pts=checks.filter(c=>c[1]).length+(tk.used?Math.min(1,tk.used.length/Math.max(1,items.length)*1.6):0);const yes=pts>=3;verdictEl.textContent=yes?"The audience understood.":"The audience is still waiting.";house.set(Math.max(tk.used?tk.used.length*8:0,house.N*Math.min(1,pts/4)));if(yes&&!understood){understood=true;house.flare();applause();}};
  const box=h("div",{class:"glass fadein",style:"max-width:360px"},h("div",{class:"gsmall"},"Curtain call · "+tk.mood),
   tk.used?h("div",{},h("div",{class:"gsmall",style:"margin-top:6px"},"Words the phone heard"),h("div",{class:"inv",style:"margin-top:6px"},...items.map(id=>h("span",{class:tk.used.includes(id)?"used":""},W[id].he)))):null,
   h("div",{class:"gtog",style:"margin-top:10px;flex-direction:column;align-items:stretch"},...checks.map(c=>{const b=h("button",{"aria-pressed":"false",onclick:()=>{c[1]=!c[1];b.setAttribute("aria-pressed",String(c[1]));upd();}},c[0]);return b;})),verdictEl,
   takes.length>1?h("div",{style:"margin-top:10px"},h("div",{class:"gsmall"},"Director's cut: choose the take for the show"),h("div",{class:"gtog"},...takes.map((t,i)=>h("button",{"aria-pressed":String(t===tk),onclick:async()=>{if(t.mine)G.play(t.mine,0,1.2);if(!st.el.querySelector(".rose"))st.el.append(rose());house.set(house.N);house.flare();if(t.blob){try{await kv("show:"+x.i,{buf:await t.blob.arrayBuffer(),mood:t.mood,at:Date.now()});gs.show=(gs.show||0)+1;save();}catch(e){}}}},"Take "+(i+1)+" · "+t.mood)))):null);
  upd();st.set([box],[tk.mine?h("button",{class:"nbtn",onclick:()=>ghost(tk,items)},"Ghost theater"):null,tk.mine?h("button",{class:"nbtn ghost",onclick:()=>G.play(tk.mine,0,1.2)},"Hear yourself"):null,h("button",{class:"nbtn lead",onclick:program},"Another take")]);
  if(tk.mine)ghost(tk,items);};
 if(!scenes.length){st.set([h("p",{class:"gmeta"},"Finish a lesson first. The theater uses the words you have learned.")],[h("a",{class:"nbtn",href:"#lessons"},"Go to lessons")]);return;}
 program();}});
/* ---------- the games hub (in the light app) ---------- */
const GAMES=[["g-duet","sky","デュエット","Drop-Out Duet","Speak with a native voice until she goes quiet, then finish alone.","Solo · 2 min"],
 ["g-fuse","sky","どうかせん","Four-Second Fuse","Say it before the fuse burns out. Pass the phone.","Party · 2 to 6"],
 ["g-pilot","","めかくし","Blind Pilot","Eyes closed. Same word, or different?","Solo · ears only"],
 ["g-then","path","むかしといま","Then and Now","One line a day. Hear thirty days of change.","Daily · 1 min"],
 ["g-theater","theater","ひといき","One-Breath Theater","A whole scene in a single breath.","Solo · speaking"]];
V.games=()=>h("div",{class:"stack"},h("div",{class:"eyebrow"},"Games"),h("h1",{},"Play out loud"),
 h("p",{class:"lede"},"Five games built on the same rule as the lessons: speak first. Each one opens a night stage. Use earbuds for the voice games if you can."),
 h("div",{class:"ghub"},...GAMES.map(g=>h("a",{class:"gcard",href:"#"+g[0],style:g[1]?"background-image:url("+STG[g[1]]+")":"background:#000"},h("span",{class:"gchip"},g[5]),gHe(g[2]),h("h3",{},g[3]),h("p",{},g[4])))),
 h("p",{class:"small soft"},G.canHear()?"On this device the phone can listen to your Japanese. It suggests, and you always have the final word.":"This browser cannot listen to Japanese, so the games ask you to judge yourself against the native voice. Chrome and Safari can listen."));

delete V["g-roots"];delete V["g-body"];delete V["g-alchemy"];
