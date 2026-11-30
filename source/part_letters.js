/* ======================= Kana tab: hiragana and katakana, met inside words you own ======================= */
let kanaOpen=null;
const kanaIdx=ch=>LETTERS.findIndex(k=>k.ch===ch||k.kata===ch);
const kScript=()=>S.kscript==="kata"?"kata":"hira";
const kGlyph=k=>kScript()==="kata"?k.kata:k.ch;
async function playKana(i,btn){const u=await srcFor("k"+String(i).padStart(2,"0"));if(!u)return;if(btn)btn.classList.add("playing");try{player.pause();player.src=u;player.playbackRate=1;player.onended=()=>btn&&btn.classList.remove("playing");await player.play();}catch(e){if(btn)btn.classList.remove("playing");}}
function openLetter(i){kanaOpen=i;if(location.hash==="#letters"){route();setTimeout(()=>{const e=document.getElementById("kdet");if(e)e.scrollIntoView({behavior:"smooth",block:"start"});},50);}else location.hash="#letters";}
const kanaWords=k=>(window.WORDS||[]).filter(w=>w.a&&(w.he.includes(k.ch)||w.he.includes(k.kata)));
const kanaMet=()=>{const met=new Set();LESSONS.slice(0,nextLesson()).forEach(l=>(l.spot||[]).forEach(c=>met.add(c)));return met;};
/* stroke order, from KanjiVG (CC BY-SA 3.0): each stroke draws in turn, numbered */
function strokeBox(ch){const st=(window.STROKES||{})[ch]||[];if(!st.length)return null;const NS="http://www.w3.org/2000/svg";
 const svg=document.createElementNS(NS,"svg");svg.setAttribute("viewBox","0 0 109 109");svg.setAttribute("class","kstroke");svg.setAttribute("role","img");svg.setAttribute("aria-label","Stroke order for "+ch+", "+st.length+" stroke"+(st.length>1?"s":""));
 const grid=document.createElementNS(NS,"path");grid.setAttribute("d","M54.5 4V105M4 54.5H105");grid.setAttribute("class","kgrid-l");svg.append(grid);
 const paths=st.map(d=>{const g=document.createElementNS(NS,"path");g.setAttribute("d",d);g.setAttribute("class","kst-ghost");svg.append(g);const p=document.createElementNS(NS,"path");p.setAttribute("d",d);p.setAttribute("class","kst");svg.append(p);return p;});
 const nums=st.map((d,i)=>{const m=d.match(/M\s*([\d.]+)[ ,]([\d.]+)/);const t=document.createElementNS(NS,"text");t.setAttribute("x",m?(+m[1]-5):5);t.setAttribute("y",m?(+m[2]-3):10);t.setAttribute("class","kst-n");t.textContent=String(i+1);svg.append(t);return t;});
 let timers=[];const play=()=>{timers.forEach(clearTimeout);timers=[];const calm=document.documentElement.dataset.motion==="off";let t=200;
  paths.forEach((p,i)=>{const L=p.getTotalLength?p.getTotalLength():200;p.style.transition="none";p.style.strokeDasharray=L;p.style.strokeDashoffset=calm?0:L;nums[i].style.opacity=calm?1:0;
   if(calm)return;const dur=Math.max(380,L*9);timers.push(setTimeout(()=>{nums[i].style.opacity=1;p.style.transition="stroke-dashoffset "+dur+"ms ease-in-out";p.style.strokeDashoffset=0;},t));t+=dur+180;});};
 const btn=h("button",{class:"btn",onclick:play},"Draw it again");const box=h("div",{class:"kstrokebox"},svg,h("div",{class:"small soft"},st.length+" stroke"+(st.length>1?"s":"")+", in this order"),btn);
 requestAnimationFrame(()=>requestAnimationFrame(play));return box;}
function kanaDrill(mode){const met=[...kanaMet()];const pool=(met.length>=4?met:LETTERS.slice(0,10).map(k=>k.ch)).map(kanaIdx).filter(i=>i>=0);
 const items=shuffle(pool).slice(0,12);let i=0,right=0;const box=h("div",{class:"stack"});
 const step=()=>{if(i>=items.length){box.replaceChildren(h("h1",{},"Kana drill done"),h("div",{class:"card"},h("div",{class:"score"},String(right),h("small",{}," / "+items.length)),h("p",{class:"small soft"},"Write the ones you missed five times on paper, saying each one aloud.")),h("a",{class:"btn primary",href:"#letters",onclick:()=>setTimeout(route,0),style:"text-align:center;text-decoration:none"},"Back to the kana"));return;}
  const k=items[i],K=LETTERS[k];const opts=shuffle([k,...shuffle(pool.length>=4?pool:LETTERS.map((x,j)=>j)).filter(x=>x!==k).slice(0,3)]);const fb=h("p",{class:"small","aria-live":"polite"});let done=false;
  const pick=(o,b)=>{if(done)return;done=true;const ok=o===k;b.style.borderColor=ok?"var(--good)":"var(--bad)";if(ok)right++;const key=kGlyph(K);S.letters[key]=(S.letters[key]||0)+(ok?1:0);save();fb.textContent=kGlyph(K)+" is "+K.name+". "+(kScript()==="hira"?K.hook:"Katakana twin of "+K.ch+".");playKana(k);setTimeout(()=>{i++;step();},ok?1100:2600);};
  box.replaceChildren(h("div",{class:"row",style:"justify-content:space-between"},h("span",{class:"eyebrow"},(mode==="read"?"Read it":"Hear it")+" · "+(kScript()==="kata"?"katakana":"hiragana")+" · "+(i+1)+" of "+items.length),h("a",{class:"btn",href:"#letters",onclick:()=>setTimeout(route,0)},"End")),
   h("div",{class:"card fc",style:"min-height:170px"},mode==="read"?h("div",{class:"w heb",lang:"ja",style:"font-size:5rem"},kGlyph(K)):h("button",{class:"btn primary",onclick:e=>playKana(k,e.currentTarget)},"Play the sound again"),h("p",{class:"soft small"},mode==="read"?"Say it out loud, then pick its sound.":"Which kana did she say?"),fb),
   h("div",{class:"kopts"},opts.map(o=>h("button",{class:"btn opt kopt",onclick:e=>pick(o,e.currentTarget)},mode==="read"?LETTERS[o].name:h("span",{class:"heb",lang:"ja",style:"font-size:2rem"},kGlyph(LETTERS[o]))))));
  if(mode==="hear")setTimeout(()=>playKana(k),250);};
 step();$("#app").replaceChildren(box);window.scrollTo(0,0);}
V.letters=()=>{const met=kanaMet();const i=kanaOpen;const kata=kScript()==="kata";
 const sw=h("div",{class:"seg",role:"group","aria-label":"Which kana"},[["hira","Hiragana"],["kata","Katakana"]].map(([k,n])=>h("button",{class:"chip","aria-pressed":String(kScript()===k),onclick:()=>{S.kscript=k;save();route();}},n)));
 const det=i!=null&&LETTERS[i]?(()=>{const K=LETTERS[i],G=kGlyph(K),ws=kanaWords(K).slice(0,4),pb=h("button",{class:"play",html:ICON,"aria-label":"Play "+K.name,onclick:e=>playKana(i,e.currentTarget)});
  return h("div",{class:"card kdet",id:"kdet"},h("div",{class:"row",style:"justify-content:space-between"},h("span",{class:"eyebrow"},(K.row?K.row+" row":"vowels")+" · "+(kata?"katakana":"hiragana")),h("button",{class:"btn",onclick:()=>{kanaOpen=null;route();}},"Close")),
   h("div",{class:"row",style:"gap:18px;align-items:center"},h("div",{class:"kbig heb",lang:"ja"},G),h("div",{class:"stack",style:"gap:6px"},h("div",{style:"font-size:1.6rem;font-weight:600"},K.name),pb,h("div",{class:"small soft"},kata?"Hiragana: ":"Katakana: ",h("span",{class:"heb",lang:"ja",style:"font-size:1.4rem"},kata?K.ch:K.kata)))),
   kata?h("div",{class:"hook"},"Same sound as "+K.ch+". Katakana is sharper and straighter: it is used for borrowed words like コーヒー and names from abroad."):h("div",{class:"hook"},K.hook),
   strokeBox(G),
   ws.length?[h("div",{class:"eyebrow"},"In words you can say"),h("div",{class:"row",style:"flex-wrap:wrap"},ws.map(w=>playBtn(w.id)))]:null,
   h("p",{class:"small soft"},"Watch the strokes, trace them in the air with your finger, then write it five times on paper, saying it each time."),
   h("div",{class:"row"},i>0?h("button",{class:"btn",onclick:()=>{kanaOpen=i-1;route();}},"‹ "+kGlyph(LETTERS[i-1])):null,i<LETTERS.length-1?h("button",{class:"btn",onclick:()=>{kanaOpen=i+1;route();}},kGlyph(LETTERS[i+1])+" ›"):null));})():null;
 return h("div",{class:"stack"},
  h("div",{},h("div",{class:"eyebrow"},"Reading and writing"),h("h1",{},"Kana")),
  h("div",{class:"seg"},h("a",{class:"chip","aria-current":"page",href:"#letters",style:"text-decoration:none"},"Kana"),h("a",{class:"chip",href:"#kanji",style:"text-decoration:none"},"First kanji")),
  h("div",{class:"card"},h("p",{},"Japanese is written in kana, sound by sound. Each lesson shows you two or three hiragana inside words you can already say. ",h("b",{},String(met.size))," of 46 met so far, shown in colour. Tap any kana to hear it and watch it written."),
   sw,h("div",{class:"row"},h("button",{class:"btn primary",onclick:()=>kanaDrill("read")},"Read drill"),h("button",{class:"btn",onclick:()=>kanaDrill("hear")},"Listening drill")),
   kata?h("p",{class:"small soft"},"Learn katakana after the hiragana feel easy. The sounds are the same 46."):null),
  det,
  h("div",{class:"card"},h("h3",{},kata?"Katakana":"Hiragana"),
   KROWS.map(([r,name])=>{const row=LETTERS.map((k,j)=>[k,j]).filter(([k])=>k.row===r&&k.ch!=="ん");if(r==="w")row.push([LETTERS[kanaIdx("ん")],kanaIdx("ん")]);
    return h("div",{class:"krow"},h("span",{class:"krl small soft"},name),row.map(([k,j])=>h("button",{class:"kcell"+(met.has(k.ch)?" met":"")+(j===i?" on":""),"aria-label":kGlyph(k)+", "+k.name+(met.has(k.ch)?", met":""),onclick:()=>{kanaOpen=j;playKana(j);route();}},h("b",{class:"heb",lang:"ja"},kGlyph(k)),h("small",{},k.name))));})),
  h("div",{class:"card"},h("h3",{},"Marks that make new sounds"),tbl(["Mark","Change","Example"],[["Two dots ゛","k to g, s to z, t to d, h to b","か ka → が ga"],["Small circle ゜","h to p","は ha → ぱ pa"],["Small ゃ ゅ ょ","joins to the kana before it","ち chi + ゃ → ちゃ cha, as in おちゃ ocha"],["Small っ","a short pause, doubling the next sound","がっこう gakkou"],["ー in katakana","holds the vowel longer","コーヒー koohii"]])),
  writingCard(),
  h("p",{class:"small soft"},"Stroke order: KanjiVG, by Ulrich Apel and contributors, CC BY-SA 3.0."));};
