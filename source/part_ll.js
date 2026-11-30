/* ======================= LIVING LETTER ENGINE (rev 30) =======================
   Every hero Hebrew word on the night stage is drawn by light. The browser shapes the word
   (so vowel marks sit exactly right), we turn it into a signed-distance texture (consonants in
   red, vowel marks in green), and one WebGL2 shader lights all words in a single overlay canvas.
   States: etched -> drawing (right to left, a bead at the front) -> lit -> breathing (voice) -> settled.
   Tier A: WebGL2. Tier B: CSS (clip reveal, etched outline, glow). Tier C: reduced motion, lit only. */
const LL=(()=>{
 const items=new WeakMap();let gl=null,cv=null,pg=null,U={},st=null,raf=0,tier="?",fr=0,slow=0,lastT=0,building=false;
 const RMQ=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;
 const VS=`#version 300 es
in vec2 p;uniform vec4 uR;uniform vec2 uV;out vec2 v;
void main(){v=p;vec2 xy=uR.xy+p*uR.zw;vec2 c=xy/uV*2.0-1.0;gl_Position=vec4(c.x,-c.y,0.0,1.0);}`;
 const FS=`#version 300 es
precision highp float;in vec2 v;out vec4 o;
uniform sampler2D uT;uniform vec2 uTP;uniform float uSp,uEm,uProg,uMProg,uVoice,uSettle,uRest,uTime,uEtch,uAlpha,uBeadOn;uniform vec2 uBead;
vec2 h2(vec2 p){p=vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3)));return -1.0+2.0*fract(sin(p)*43758.5453);}
float sn(vec2 p){const float K1=0.366025404,K2=0.211324865;vec2 i=floor(p+(p.x+p.y)*K1);vec2 a=p-i+(i.x+i.y)*K2;float m=step(a.y,a.x);vec2 q=vec2(m,1.0-m);vec2 b=a-q+K2;vec2 c=a-1.0+2.0*K2;
 vec3 h=max(0.5-vec3(dot(a,a),dot(b,b),dot(c,c)),0.0);vec3 n=h*h*h*h*vec3(dot(a,h2(i)),dot(b,h2(i+q)),dot(c,h2(i+1.0)));return dot(n,vec3(70.0));}
void main(){
 vec2 px=v*uTP;float em=uEm;
 float wob=sn(px/em*3.2+vec2(uTime*0.07,uTime*0.05))*0.006*em;
 float dc=(texture(uT,v).r-0.5)*2.0*uSp+wob;
 float drop=(1.0-smoothstep(0.0,1.0,uMProg))*0.10*em;
 float dm=(texture(uT,v-vec2(0.0,drop/uTP.y)).g-0.5)*2.0*uSp+wob*0.6;
 float ma=smoothstep(0.0,0.4,uMProg)*0.82;
 float front=uProg,soft=7.0/uTP.x;
 float rev=1.0-smoothstep(front-soft,front+soft,v.x);
 float bc=clamp(dc+0.5,0.0,1.0),bm=clamp(dm+0.5,0.0,1.0)*ma;
 float d=max(dc,dm);
 vec3 deep=vec3(0.722,0.537,0.243),body=vec3(0.937,0.816,0.561),core=vec3(1.0,0.945,0.812);
 float e=smoothstep(0.0,0.07*em,dc),cc=smoothstep(0.04*em,0.11*em,dc);
 float bright=(1.0+0.6*uSettle)*uRest;
 vec3 C=vec3(0.0);float A=0.0;
 float lit=max(bc,bm)*rev;
 float hal=(0.22+0.5*uVoice)*exp(-max(-d,0.0)/(0.12*em))*(1.0-lit)*rev*0.6;
 C+=vec3(0.937,0.78,0.47)*hal;A+=hal*0.8;
 vec3 lc=mix(mix(deep,body,e),core,cc)*bright;
 C=C*(1.0-lit)+lc*lit;A=A*(1.0-lit)+lit;
 float et=(1.0-rev)*uEtch*((1.0-smoothstep(0.0,1.4,abs(d)))*0.40+step(0.0,d)*0.05);
 C+=deep*et;A=min(1.0,A+et);
 vec2 bd=(px-uBead*uTP)/(0.07*em);float bead=uBeadOn*exp(-dot(bd,bd))*1.3;
 C+=core*bead;A=min(1.0,A+bead*0.9);
 o=vec4(C,A)*uAlpha;}`;
 function sh(t,s){const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(x);return x;}
 function initGL(){try{cv=document.createElement("canvas");cv.className="llcv";cv.setAttribute("aria-hidden","true");gl=cv.getContext("webgl2",{premultipliedAlpha:true,antialias:false,alpha:true});if(!gl)return false;
  pg=gl.createProgram();gl.attachShader(pg,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pg,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pg);if(!gl.getProgramParameter(pg,gl.LINK_STATUS))throw gl.getProgramInfoLog(pg);
  gl.useProgram(pg);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),gl.STATIC_DRAW);const loc=gl.getAttribLocation(pg,"p");gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
  ["uR","uV","uT","uTP","uSp","uEm","uProg","uMProg","uVoice","uSettle","uRest","uTime","uEtch","uAlpha","uBeadOn","uBead"].forEach(n=>U[n]=gl.getUniformLocation(pg,n));
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);return true;}catch(e){gl=null;cv=null;return false;}}
 /* Felzenszwalb exact distance transform */
 function edt(g,w,h){const n=Math.max(w,h),f=new Float64Array(n),d=new Float64Array(n),vv=new Int32Array(n),z=new Float64Array(n+1),I=1e20;
  const pass=(len)=>{let k=0;vv[0]=0;z[0]=-I;z[1]=I;for(let q=1;q<len;q++){let s=((f[q]+q*q)-(f[vv[k]]+vv[k]*vv[k]))/(2*q-2*vv[k]);while(s<=z[k]){k--;s=((f[q]+q*q)-(f[vv[k]]+vv[k]*vv[k]))/(2*q-2*vv[k]);}k++;vv[k]=q;z[k]=s;z[k+1]=I;}
   k=0;for(let q=0;q<len;q++){while(z[k+1]<q)k++;const r=q-vv[k];d[q]=r*r+f[vv[k]];}};
  for(let x=0;x<w;x++){for(let y=0;y<h;y++)f[y]=g[y*w+x];pass(h);for(let y=0;y<h;y++)g[y*w+x]=d[y];}
  for(let y=0;y<h;y++){for(let x=0;x<w;x++)f[x]=g[y*w+x];pass(w);for(let x=0;x<w;x++)g[y*w+x]=d[x];}}
 function sdf(a,w,h,sp){const I=1e20,o=new Float64Array(w*h),i=new Float64Array(w*h);for(let k=0;k<w*h;k++){const on=a[k]>127;o[k]=on?0:I;i[k]=on?I:0;}edt(o,w,h);edt(i,w,h);
  const out=new Uint8ClampedArray(w*h);for(let k=0;k<w*h;k++){const dd=Math.sqrt(i[k])-Math.sqrt(o[k])-(a[k]>127?0.5:-0.5);out[k]=Math.max(0,Math.min(255,Math.round((0.5+dd/(2*sp))*255)));}return out;}
 function fontOf(el){const s=getComputedStyle(el);return [s.fontStyle,s.fontWeight,s.fontSize,s.fontFamily];}
 function build(el,it){const txt=el.textContent.trim();if(!txt)return false;const dpr=Math.min(2,devicePixelRatio||1);const[fs,fw,fz,ff]=fontOf(el);const px=parseFloat(fz)*dpr;
  const c=document.createElement("canvas"),x=c.getContext("2d",{willReadFrequently:true});const font=fs+" "+fw+" "+px+"px "+ff;x.font=font;x.direction="ltr";
  const m=x.measureText(txt),asc=m.fontBoundingBoxAscent||m.actualBoundingBoxAscent||px*.8,des=m.fontBoundingBoxDescent||m.actualBoundingBoxDescent||px*.25;
  const sp=Math.max(10,px*0.45),pad=Math.ceil(sp+2);const W=Math.ceil(m.width+2*pad),H=Math.ceil(asc+des+2*pad);if(W*H>1.6e6)return false;
  c.width=W;c.height=H;const draw=t=>{x.clearRect(0,0,W,H);x.font=font;x.direction="ltr";x.textAlign="left";x.textBaseline="alphabetic";x.fillStyle="#fff";x.fillText(t,pad,pad+asc);return x.getImageData(0,0,W,H).data;};
  const full=draw(txt),bare=draw(txt.replace(/[֑-ׇ]/g,""));const A=new Uint8Array(W*H),B=new Uint8Array(W*H);
  for(let k=0;k<W*H;k++){const f=full[k*4+3],b=bare[k*4+3];A[k]=b;B[k]=(f>127&&b<60)?255:0;}
  const ra=sdf(A,W,H,sp),ga=sdf(B,W,H,sp);const rgba=new Uint8Array(W*H*4);for(let k=0;k<W*H;k++){rgba[k*4]=ra[k];rgba[k*4+1]=ga[k];rgba[k*4+3]=255;}
  const cy=new Float32Array(W);for(let xx=0;xx<W;xx++){let s=0,n=0;for(let y=0;y<H;y++)if(A[y*W+xx]>127){s+=y;n++;}cy[xx]=n?s/n/H:-1;}
  const tx=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tx);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,W,H,0,gl.RGBA,gl.UNSIGNED_BYTE,rgba);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  Object.assign(it,{tx,W,H,sp,em:px,dpr,cy,txt});return true;}
 function item(el){let it=items.get(el);if(it)return it;const mode=el.dataset.ll||"draw",n=[...el.textContent.replace(/[֑-ׇ\s]/g,"")].length;
  it={mode,prog:mode==="draw"||mode==="etched"?0:1,start:performance.now()+(+el.dataset.lldelay||0),dur:+el.dataset.lldur||(320+110*n),settle:-1,rest:1,voice:0,tx:null};
  if(mode==="draw")it.anim="draw";if(RMQ())it.prog=1;items.set(el,it);return it;}
 function tick(now){if(!st||!st.alive())return;raf=requestAnimationFrame(tick);const dt=Math.min(64,now-(lastT||now));lastT=now;
  const els=st.el.querySelectorAll(".ll"),lvl=G.lvl||0;let built=0;
  if(gl){const w=innerWidth,h=innerHeight,dpr=Math.min(2,devicePixelRatio||1);if(cv.width!==Math.round(w*dpr)||cv.height!==Math.round(h*dpr)){cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);}
   gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform2f(U.uV,w,h);gl.uniform1f(U.uTime,now/1000);gl.uniform1f(U.uVoice,lvl);gl.uniform1i(U.uT,0);
   fr++;if(fr>30&&fr<150&&dt>24)slow++;if(fr===150&&slow>60){downgrade();return;}}
  els.forEach(el=>{const it=item(el);
   if(it.anim==="draw"&&now>=it.start){it.prog=Math.min(1,(now-it.start)/it.dur);if(it.prog>=1)it.anim=null;}
   else if(it.anim==="voice"){it.prog=Math.min(1,it.prog+dt/it.dur*sstep(.10,.25,lvl));if(it.prog>=1)it.anim=null;}
   let pulse=0;if(it.settle>=0){const k=(now-it.settle)/900;if(k>=1){it.settle=-1;it.rest=1.15;}else{pulse=k<.2?k/.2:1-easeOut((k-.2)/.8);it.rest=1+.15*Math.min(1,k/.2);}}
   const mp=Math.max(0,Math.min(1,(it.prog*it.dur-120)/(it.dur*.5+200)));
   if(!gl){el.style.setProperty("--llp",it.prog.toFixed(3));el.style.setProperty("--llb",(1+.6*pulse)*it.rest);el.classList.add("llb");return;}
   if(!it.tx){if(built||it.fail)return;built=1;let ok=false;try{ok=build(el,it);}catch(e){ok=false;}if(!ok){it.fail=1;el.classList.add("llno");return;}}
   const r=document.createRange();r.selectNodeContents(el);const rs=r.getClientRects();if(rs.length!==1){el.classList.remove("llon");return;}const b=rs[0];if(!b.width||b.bottom<0||b.top>innerHeight)return;
   el.classList.add("llon");const sc=1+.035*lvl,qw=it.W/it.dpr*sc,qh=it.H/it.dpr*sc,cx=b.left+b.width/2,cyy=b.top+b.height/2;
   gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,it.tx);gl.uniform4f(U.uR,cx-qw/2,cyy-qh/2,qw,qh);gl.uniform2f(U.uTP,it.W,it.H);gl.uniform1f(U.uSp,it.sp);gl.uniform1f(U.uEm,it.em);
   gl.uniform1f(U.uProg,it.prog);gl.uniform1f(U.uMProg,it.prog>=1?1:mp);gl.uniform1f(U.uSettle,pulse);gl.uniform1f(U.uRest,it.rest);gl.uniform1f(U.uEtch,1);gl.uniform1f(U.uAlpha,+(el.dataset.llalpha||1));
   let on=0,bx=0,by=0;if(it.prog>0&&it.prog<1){bx=it.prog;const col=Math.round(bx*it.W);for(let k=0;k<12;k++){const a=it.cy[col+k],c2=it.cy[col-k];if(a>=0){by=a;on=1;bx=(col+k)/it.W;break;}if(c2>=0){by=c2;on=1;bx=(col-k)/it.W;break;}}}
   gl.uniform1f(U.uBeadOn,on);gl.uniform2f(U.uBead,bx,by);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);});}
 const sstep=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);},easeOut=t=>1-Math.pow(1-t,5);
 function downgrade(){if(cv)cv.remove();gl=null;cv=null;tier="B";if(st)st.el.querySelectorAll(".llon").forEach(e=>e.classList.remove("llon"));}
 return {
  get tier(){return tier;},
  start(s){st=s;fr=0;slow=0;lastT=0;if(tier==="?")tier=RMQ()?"C":(initGL()?"A":"B");else if(tier==="A"&&!gl&&!initGL())tier="B";
   if(gl&&cv){s.el.append(cv);s.el.classList.add("llgl");}cancelAnimationFrame(raf);raf=requestAnimationFrame(tick);},
  stop(){cancelAnimationFrame(raf);st=null;if(cv)cv.remove();},
  draw(el,dur,delay){const it=item(el);it.prog=0;it.anim="draw";it.start=performance.now()+(delay||0);if(dur)it.dur=dur;if(RMQ())it.prog=1;},
  voice(el,dur){const it=item(el);it.anim="voice";if(dur)it.dur=dur;if(RMQ())it.prog=1;},
  etch(el){const it=item(el);it.prog=0;it.anim=null;},
  lit(el){const it=item(el);it.prog=1;it.anim=null;},
  settle(el){const it=item(el);if(it.prog<1){it.prog=1;it.anim=null;}it.settle=performance.now();},
  miss(el,dur){const it=item(el);it.prog=0;it.anim="draw";it.start=performance.now()+250;it.dur=dur||1600;}};})();
