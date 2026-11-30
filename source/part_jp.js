/* ======================= Free Speech in Japanese: guide, cheat sheet, method ======================= */
const CH_PAT=[["Thing + kudasai",["ocha","kudasai"],"Green tea, please."],
 ["This + (very) + word + desu",["kore","totemo","oishii","desu"],"This is very tasty."],
 ["Add ka for a question",["toire","doko","desu","ka"],"Where is the toilet?"],
 ["Topic + wa + word + desu",["watashi","wa","gakusei","desu"],"I am a student."],
 ["Question word where the answer goes",["kanojo","wa","dare","desu","ka"],"Who is she?"],
 ["Thing + ga + suki desu",["watashi","wa","neko","ga","suki","desu"],"I like cats."],
 ["Person wa, thing o, verb last",["kare","wa","sakana","o","taberu"],"He eats fish."],
 ["Place + ni + iku",["tomodachi","wa","eki","ni","iku"],"My friend goes to the station."],
 ["Mo means also",["kanojo","mo","honya","ni","iku"],"She goes to the bookshop too."],
 ["Time word first",["ashita","watashi","wa","gakkou","ni","iku"],"Tomorrow I go to school."],
 ["Price question",["keeki","wa","ikura","desu","ka"],"How much is the cake?"]];
const CH_GRP=[["People",["watashi","anata","kare","kanojo","tomodachi","sensei","gakusei"]],["Question words",["nani","doko","dare","ikura","ka"]],["Small words that do the work",["wa","ga","o","ni","mo","desu","kudasai"]]];
const KROWS=[["","vowels"],["k","k row"],["s","s row"],["t","t row"],["n","n row"],["h","h row"],["m","m row"],["y","y row"],["r","r row"],["w","w row"]];
const playLine=ids=>h("button",{class:"btn opt",onclick:()=>playSeq(ids)},h("span",{class:"pics"},ids.map(id=>pic(id,"sm"))),h("span",{},h("span",{class:"heb",lang:"ja",style:"font-size:1.15rem;display:block"},ids.map(id=>W[id].he).join(" ")),h("span",{class:"tr",html:ids.map(id=>trHtml(W[id].tr)).join(" ")})));

V.guide=()=>h("div",{class:"stack"},
 h("div",{},h("div",{class:"eyebrow"},"Start here"),h("h1",{},"How to study")),gnav("guide"),
 h("div",{class:"card"},h("h3",{},"The idea in three lines"),tbl(["Rule","What it means for you"],[
  ["Speak first, read second","You say a word many times before you worry about its kana. Reading is easy once the word is already in your mouth."],
  ["Few words, many sentences","Each lesson adds about five words. The work is combining them with every word you already own."],
  ["Out loud, every time","Whispering counts. Reading silently does not. Your mouth has to learn this, not only your eyes."]])),
 h("div",{class:"card"},h("h3",{},"One lesson, four steps"),h("p",{class:"small soft"},"Every lesson has the same four steps. Do them in order, in one sitting."),tbl(["Step","What you do","Do not"],[
  ["1. Word-play, 3 min","Meet the new words. Hear each one, read its memory hook, say it aloud three times, copying the ups and downs of her voice.","Do not write anything down yet."],
  ["2. Word-quiz, 5 min","See a picture, say the Japanese within four seconds, then check. Older words are mixed in on purpose.","Do not peek. A miss teaches more than a peek."],
  ["3. Pattern-drill, 5 min","One rule and one sample sentence. Hear it, then say it without looking. Swap one word at a time.","Do not study the rule. Copy the sample."],
  ["4. Free speech, 5 min","Three short rounds of making your own sentences aloud, using any word you own.","Do not aim for correct. Aim for many."]]),
  h("p",{class:"small"},"After the four steps the lesson shows you two or three kana inside the words you just learned. Tap one to hear it and see its picture hook, then write it on paper.")),
 h("div",{class:"card"},h("h3",{},"Reading the romaji"),tbl(["You see","It means"],[
  [h("span",{class:"tr",html:trHtml("haSHI")}),"The coloured part is said on a higher note. hashi with the second half high is bridge; HAshi, first half high, is chopsticks."],
  ["Double vowels: koohii, ookii","Hold the sound twice as long. Short and long change the word."],
  ["Double consonants: gakkou","A tiny pause before the k, like the gap in \"book case\"."],
  ["u and i, very soft","In desu and suki the u is almost silent: dess, ski. Copy the recording, not the spelling."],
  ["r","A light tap of the tongue, between r, l and d."]])),
 h("div",{class:"card"},h("h3",{},"A good day"),h("p",{class:"small soft"},"About 30 minutes. If you only have ten, do the first two rows."),tbl(["Order","What","Minutes","Where"],[
  ["1","Review whatever is due","5 to 10","Today: the review tile"],
  ["2","Warm-up, then one new lesson","15 to 20","Lessons tab"],
  ["3","Kana from that lesson, on screen then on paper","5","Kana tab"],
  ["4","Say five sentences about your real day","2","Anywhere, out loud"]]),
  h("p",{class:"small"},"One new lesson a day is plenty. On a busy day, do only the review. The review is what makes words stay.")),
 h("div",{class:"card"},h("h3",{},"What each tab is for"),tbl(["Tab","Use it when"],[
  ["Today","Every day: it shows the one next step."],["Lessons","You are ready for the next lesson, or want to repeat an old one."],
  ["Words","You want to look a word up, hear it again, run a timed review, or train your ear for pitch."],
  ["Kana","You are learning to read and write: hiragana and katakana with sounds, picture hooks, stroke order and drills."],
  ["Games","You want more speaking practice in a different shape."]])),
 h("div",{class:"card"},h("h3",{},"Habits that work"),tbl(["Do","Why"],[
  ["Study every day, briefly","Ten minutes daily beats an hour on Sunday. Sleep between sessions is when words settle."],
  ["Answer within four seconds","A word you need ten seconds to find is not yet yours."],
  ["Copy the melody, not just the sounds","Pitch is part of each word. Repeating after a native voice is what teaches it."],
  ["Record yourself and compare","Your ear corrects your mouth faster than any explanation."],
  ["Use the memory hooks, then let them go","A hook gets the word in. After a week you will not need it."],
  ["Talk to yourself in Japanese","Name what you eat, who is here, what you like. Real use is the point."]])),
 h("div",{class:"card"},h("h3",{},"Habits to avoid"),tbl(["Avoid","Do this instead"],[
  ["Memorising lists (one to ten, the kana chart in order)","Learn them a few at a time inside words, the way the lessons give them."],
  ["Reading only romaji","Look at the kana every time. Hide romaji in Settings once the kana feel familiar."],
  ["Two or three new lessons in a day","One lesson, then review."],
  ["Studying grammar tables","Copy the sample sentence and swap one word at a time."],
  ["Waiting until you feel ready to speak","Speak badly, today."]])),
 h("div",{class:"card"},h("h3",{},"What to expect, honestly"),tbl(["After","You can"],[
  ["Unit A, about a week","Order food and drink, greet people, ask where things are, say what is good."],
  ["Unit B","Say who you and others are, ask who someone is, say what you like."],
  ["Units C and D, about a month in all","Tell simple stories about eating, going and seeing, say when, and ask prices."],["Units E and F","Ask for things by number, count people, and keep a conversation going the Japanese way."],["Unit G, about a week","Speak politely with -masu: greet, thank, and describe your day to anyone."]]),
  h("p",{class:"small"},"Not yet in this app: the negative (-masen) and past (-mashita) endings, adjectives that change form, and kanji. Use the plain verb with friends and the -masu form with everyone else. Nothing here replaces a teacher who can hear you.")),
 roadmapCard(),
 h("a",{class:"btn primary",href:"#cheat",style:"text-decoration:none;text-align:center"},"Open the cheat sheet"));

V.cheat=()=>h("div",{class:"stack"},
 h("div",{},h("div",{class:"eyebrow"},"Quick reference"),h("h1",{},"Cheat sheet")),gnav("cheat"),
 h("div",{class:"card"},h("h3",{},"How Japanese is written"),tbl(["Script","Use"],[["Hiragana","The 46 round kana. Small words, endings, and any word before you know its kanji."],["Katakana","The same sounds in angular shapes, for borrowed words: コーヒー koohii, ケーキ keeki, トイレ toire."],["Kanji","Characters borrowed from Chinese for most nouns and verb stems. Shown small beside each word for now."],["Romaji","Latin letters. A help to start, not how Japanese is written."]])),
 h("div",{class:"card"},h("h3",{},"The 46 hiragana"),h("div",{class:"kgrid small-grid"},LETTERS.map((k,i)=>h("button",{class:"kcell",onclick:()=>openLetter(i)},h("b",{class:"heb",lang:"ja"},k.ch),h("small",{},k.name))))),
 h("div",{class:"card"},h("h3",{},"Sentence patterns"),h("p",{class:"small soft"},"Copy the sample and swap one word at a time. Tap a sample to hear it word by word."),
  CH_PAT.filter(p=>p[1].every(i=>W[i])).map(p=>h("div",{class:"stack",style:"gap:4px;margin:8px 0"},h("div",{class:"eyebrow"},p[0]),playLine(p[1]),h("div",{class:"small soft"},p[2])))),
 CH_GRP.map(g=>h("div",{class:"card"},h("h3",{},g[0]),tbl(["Japanese","Say","Meaning"],g[1].filter(i=>W[i]).map(i=>[h("button",{class:"btn opt",onclick:()=>playId(i),"aria-label":"Play "+W[i].tr.toLowerCase()},HB(W[i].he)),h("span",{class:"tr",html:trHtml(W[i].tr)}),W[i].en])))),
 h("div",{class:"card"},h("h3",{},"Remember"),tbl(["Rule","Example"],[
  ["The verb comes last","kare wa sakana o taberu: he fish eats"],
  ["Verbs do not change for I, you, he or she","watashi wa taberu, kanojo wa taberu"],
  ["No word for \"a\" or \"the\"","neko: a cat, the cat"],
  ["は is said wa when it marks the topic; を is said o","watashi wa, ringo o"],
  ["Leave out what is obvious","Doko desu ka? Where is it? No \"it\" needed"],
  ["ka makes a question","Gakusei desu ka? Are you a student?"]])),
 cultureCard());

V.method=()=>{const counts={};(window.WORDS||[]).forEach(w=>{if(w.a&&w.sp)counts[w.sp]=(counts[w.sp]||0)+1;});
 return h("div",{class:"stack"},
 h("div",{},h("div",{class:"eyebrow"},"Why it is built this way"),h("h1",{},"The method, the research")),gnav("method"),
 h("div",{class:"card"},h("h3",{},"Does Alana's method work for Japanese?"),
  h("p",{},"Yes. The method is Zev bar-Lev's Sheltered Initiation Language Learning (SILL), the one Alana Shuster teaches for Hebrew. Bar-Lev wrote SILL mini-courses for about thirty languages, Japanese among them, and published a paper on his Japanese mini-course in 1997. His own SILL website offered sample lessons in Hebrew, Italian and Japanese."),
  tbl(["SILL principle","How it lands in Japanese"],[
   ["Speak from the first minute; reading follows","Unchanged. Every lesson is spoken first; kana appear inside words you already say."],
   ["About five words a lesson, one sample sentence","Unchanged. "+LESSONS.length+" lessons, "+(window.WORDS||[]).length+" words and phrases."],
   ["One grammar idea at a time","Japanese suits this well. The small marker words (wa, ga, o, ni, mo) arrive one per lesson."],
   ["One basic verb form for every person","Even easier than Hebrew: Japanese verbs never change for I, you, he or she. This app uses the plain form, the one the dictionary lists and stories use."],
   ["Never teach lists in a row","Numbers come a few at a time (1, 3, 5, 10), days and times are mixed with other words."],
   ["Memory hooks (bar-Lev calls them associations)","Kept, and optional. Every word and every kana has a sound-alike hook."]])),
 h("div",{class:"card"},h("h3",{},"What had to change for Japanese"),tbl(["Difference from Hebrew","What the app does"],[
   ["Pitch accent. Japanese words have a fixed melody that can change the meaning (hashi: bridge or chopsticks). Most courses never teach it.","Every romaji spelling shows the high part in colour, taken from the Kanjium accent list. Step 1 asks you to copy the melody of a native voice."],
   ["Three scripts instead of one","Hiragana first, with picture hooks and animated stroke order. Katakana second, same sounds, same tab. Kanji wait."],
   ["Polite and plain speech","Unit A uses desu and kudasai, which are polite. Stories use the plain verb, natural among friends. Unit E adds the polite -masu ending, one idea for every verb, taught with native recordings of whole sentences because the polite forms were only recorded inside sentences."],
   ["No stress, many long and short vowels","The guide explains doubled letters. The Blind Pilot game trains telling near-identical words apart."]])),
 h("div",{class:"card"},h("h3",{},"The research behind the extra features"),tbl(["Finding","Source","In the app"],[
   ["Picture-and-sound hooks are a long-used way to learn hiragana quickly, and have been tested in classroom studies","Quackenbush and Ohso, Hiragana in 48 Minutes (1983); later studies of kana mnemonics","Kana tab hooks (written new for this app)"],
   ["Learners do not pick up pitch accent from input alone","Shport, American learners of Tokyo Japanese","Pitch shown on every word"],
   ["Repeat-after-the-model practice improved learners' word accent, with a large effect; classroom teaching alone did not","Yoshida and Fukada, online repetition study","Record me, Drop-Out Duet"],
   ["Listening practice with a visual accent line is a tested way to train pitch","Ochiai, JALT Journal","Coloured high part in romaji; the Pitch ears drill with a melody line"],
   ["Relying on romaji can hurt recognising the real script","Trinity College Dublin thesis on Japanese vocabulary learning","Kana always shown; romaji can be hidden"],
   ["Practice testing and spaced review beat rereading","Dunlosky and others, 2013","Word-quiz, FSRS reviews"],
   ["Saying words aloud beats reading them silently (the production effect)","MacLeod and others","Every step is out loud"],["Shadowing (speaking along with a native voice) improved learners' Japanese rhythm and melody","Studies in Onsei Kenkyu (2015) and Sonu (2018)","Shadowing on the Words tab; Drop-Out Duet"],["Held sounds and small pauses (っ) are hard for English speakers to hear, pauses most of all; listening training with real words helps","Motohashi-Saigo and Hardison; studies of American learners","Length ears drill"],["Japanese listeners answer constantly (aizuchi), and learners carry over their own habits","Maynard; studies of learners' listening behaviour","Unit F, Keep the talk going"],["Breaking kanji into meaningful parts helped learners remember them, though too much extra visual detail can hurt","Flaherty and Noguchi (JALT Journal); Hou and Jiang (2022)","First kanji: one character at a time, parts shown only where they help"],["The general counter -tsu covers most things up to ten","Standard teaching grammars","Unit E, Counting things"],["Studies differ on whether a hook you make yourself beats one you are given, so the app offers both","Keyword-method research (Atkinson; Levin and Pressley)","A given hook, plus a box for your own"]]),
  h("p",{class:"small"},"Links: ",src("https://languagebazaar.sdsu.edu/SILL_Language_Lessons/","bar-Lev's SILL page"),", ",src("https://languagebazaar.sdsu.edu/Bibliog.html","his bibliography"),", ",src("https://journals.ku.edu/iallt/article/download/8533/8042","Yoshida and Fukada"),", ",src("https://www.dijtokyo.org/wp-content/uploads/2016/09/165-187_ACQUISITION-OF-JAPANESE-PITCH-ACCENT-BY-AMERICAN-LEARNERS_43-Heinrich_Sugita-11.pdf","Shport"),", ",src("https://jalt-publications.org/sites/default/files/pdf-article/jj46.2-art2.pdf","Ochiai"),", ",src("https://www.tara.tcd.ie/bitstreams/590a0eca-8705-4310-a577-2d21eebf6ca1/download","TCD thesis"),", ",src("https://cir.nii.ac.jp/crid/1390009224882398592","kana mnemonics study"),", ",src("https://www.jstage.jst.go.jp/article/onseikenkyu/19/3/19_KJ00010220645/_article/-char/ja","shadowing and rhythm"),", ",src("https://scholarspace.manoa.hawaii.edu/bitstream/10125/44179/1/13_02_motohashisaigohardison.pdf","geminate training"),", ",src("https://jalt-publications.org/sites/default/files/pdf-article/jj-20.2-art4.pdf","kanji teaching approaches"),".")),
 h("div",{class:"card"},h("h3",{},"The voices, and how they were checked"),
  h("p",{class:"small"},"Every word and kana sound is a real recording by a volunteer on Lingua Libre, a Wikimedia project. Nothing is synthesised and nothing is altered except for loudness and trimming silence."),
  h("p",{class:"small"},"To check that the voices are native and use standard Tokyo pitch, 15 recordings of word pairs that differ only in pitch were measured (for example hashi, chopsticks, against hashi, bridge). All 15 rose or fell exactly as the dictionary says, across all three speakers."),
  tbl(["Speaker","Recordings in the app","Licence"],Object.entries(counts).map(([k,n])=>[k,String(n),(window.CREDITS||{})[k]||""]).concat([["Fukujinzuke (kana sounds)","46","CC BY 4.0"]])),
  h("p",{class:"small soft"},"Pitch data: Kanjium accent list (CC BY-SA 4.0). Icons: Tabler Icons (MIT). Scheduler: ts-fsrs (MIT).")),
 inspection());};

/* ======================= Pitch ears: same sounds, different melody ======================= */
const pitchLine=tr=>{const ms=tr.match(/[A-Z]+|[a-z]+/g)||[];return h("span",{class:"pline","aria-hidden":"true"},ms.map(m=>h("span",{class:m===m.toUpperCase()?"hi":"lo"},m.toLowerCase())));};
V.pitch=()=>{const P=window.PITCH||[];const box=h("div",{class:"stack"});let i=0,right=0;const N=10;const trials=Array.from({length:N},()=>{const pr=P[Math.floor(Math.random()*P.length)];return {pr,k:Math.random()<.5?0:1};});
 const card=x=>h("span",{class:"pcard"},h("b",{class:"heb",lang:"ja"},x[1]),h("span",{class:"tr",html:trHtml(x[2])}),pitchLine(x[2]),h("small",{},x[3]));
 const intro=()=>box.replaceChildren(h("div",{},h("div",{class:"eyebrow"},"Ear training"),h("h1",{},"Pitch ears")),
  h("div",{class:"card"},h("p",{},"Japanese words have a melody. Some pairs sound the same except for it: hashi said high-low is chopsticks, low-high is bridge."),
   h("p",{class:"small soft"},"You hear one word and pick which one she said. All ten recordings are by the same native speaker, and each pair was checked by measuring her pitch. Research on learners of Japanese found that this kind of listening practice, with a picture of the melody, is what teaches pitch; hearing Japanese alone does not."),
   h("div",{class:"stack"},P.map(pr=>h("div",{class:"row",style:"gap:8px"},pr.map(x=>h("button",{class:"btn opt",style:"flex:1",onclick:async e=>{const u=await srcFor(x[0]);if(u){player.src=u;player.play().catch(()=>{});}}},card(x)))))),
   h("button",{class:"btn primary",onclick:step},"Start: "+N+" words")));
 const step=()=>{if(i>=N){box.replaceChildren(h("h1",{},"Pitch ears"),h("div",{class:"card"},h("div",{class:"score"},String(right),h("small",{}," / "+N)),h("p",{class:"small soft"},right>=9?"Your ears hear Japanese melody. Copy it when you speak.":"Normal for a beginner. A few rounds on different days and it starts to click.")),h("button",{class:"btn primary",onclick:()=>{route();}},"Again"),h("a",{class:"btn",href:"#words",style:"text-align:center;text-decoration:none"},"Back to Words"));S.pitchBest=Math.max(S.pitchBest||0,right);save();return;}
  const t=trials[i],target=t.pr[t.k];let done=false;const fb=h("p",{class:"small","aria-live":"polite"});
  const play=async()=>{const u=await srcFor(target[0]);if(u){player.src=u;player.play().catch(()=>{});}};
  box.replaceChildren(h("div",{class:"row",style:"justify-content:space-between"},h("span",{class:"eyebrow"},"Pitch ears · "+(i+1)+" of "+N),h("button",{class:"btn",onclick:()=>route()},"End")),
   h("div",{class:"card fc"},h("button",{class:"btn primary",onclick:play},"Play it again"),h("p",{class:"soft small"},"Which one did she say?"),fb),
   h("div",{class:"row",style:"gap:10px"},t.pr.map((x,j)=>h("button",{class:"btn opt",style:"flex:1",onclick:e=>{if(done)return;done=true;const ok=j===t.k;if(ok)right++;e.currentTarget.style.borderColor=ok?"var(--good)":"var(--bad)";fb.textContent=(ok?"Yes. ":"No: ")+"she said "+target[1]+", "+target[3]+".";setTimeout(()=>{i++;step();},ok?1100:2400);}},card(x)))));
  setTimeout(play,250);};
 intro();return box;};
const pitchCard=()=>h("a",{class:"card rootlink",href:"#pitch"},h("span",{class:"heb",lang:"ja"},"箸 橋"),h("span",{},h("b",{},"Pitch ears"),h("small",{},"Same sounds, different melody. Train your ear in two minutes."+(S.pitchBest?" Best: "+S.pitchBest+" of 10.":""))),h("span",{"aria-hidden":"true"},"›"));

/* ======================= your own memory hook: the one you make yourself sticks best ======================= */
function myHook(id){const cur=(S.myHook||{})[id]||"";const inp=h("input",{type:"text",maxlength:"120",value:cur,placeholder:"Make your own hook (optional)","aria-label":"Your own memory hook for "+W[id].tr.toLowerCase(),class:"myhook",onchange:e=>{S.myHook=S.myHook||{};const v=e.target.value.trim();if(v)S.myHook[id]=v;else delete S.myHook[id];save();}});return inp;}
const hookFor=id=>{const m=(S.myHook||{})[id];return m?[m]:HOOK[id];};

/* ======================= First kanji: pictures that became characters (bar-Lev's semantic keys) ======================= */
let kanjiOpen=null;
async function playClip(id,btn){const u=await srcFor(id);if(!u)return;if(btn)btn.classList.add("playing");try{player.pause();player.src=u;player.onended=()=>btn&&btn.classList.remove("playing");await player.play();}catch(e){if(btn)btn.classList.remove("playing");}}
V.kanji=()=>{const K=window.KANJI||[],i=kanjiOpen;
 const det=i!=null&&K[i]?(()=>{const [c,mean,hook,clip,ws]=K[i];return h("div",{class:"card kdet",id:"kdet"},
   h("div",{class:"row",style:"justify-content:space-between"},h("span",{class:"eyebrow"},"Kanji "+(i+1)+" of "+K.length),h("button",{class:"btn",onclick:()=>{kanjiOpen=null;route();}},"Close")),
   h("div",{class:"row",style:"gap:18px;align-items:center"},h("div",{class:"kbig heb",lang:"ja"},c),h("div",{class:"stack",style:"gap:6px"},h("div",{style:"font-size:1.4rem;font-weight:600"},mean),clip?h("button",{class:"play",html:ICON,"aria-label":"Play the word "+mean,onclick:e=>playClip(clip,e.currentTarget)}):null)),
   h("div",{class:"hook"},hook),strokeBox(c),
   ws.filter(id=>W[id]).length?[h("div",{class:"eyebrow"},"In words you can already say"),h("div",{class:"row",style:"flex-wrap:wrap"},ws.filter(id=>W[id]).map(id=>h("span",{class:"row",style:"gap:6px"},playBtn(id),W[id].kj?h("span",{class:"heb",lang:"ja",style:"font-size:1.2rem"},W[id].kj):null)))]:null,
   h("div",{class:"row"},i>0?h("button",{class:"btn",onclick:()=>{kanjiOpen=i-1;route();}},"‹ "+K[i-1][0]):null,i<K.length-1?h("button",{class:"btn",onclick:()=>{kanjiOpen=i+1;route();}},K[i+1][0]+" ›"):null));})():null;
 return h("div",{class:"stack"},
  h("div",{},h("div",{class:"eyebrow"},"Reading and writing"),h("h1",{},"First kanji")),
  h("div",{class:"seg"},h("a",{class:"chip",href:"#letters",style:"text-decoration:none"},"Kana"),h("a",{class:"chip","aria-current":"page",href:"#kanji",style:"text-decoration:none"},"First kanji")),
  h("div",{class:"card"},h("p",{},"Kanji are characters borrowed from Chinese. Many began as pictures. These 20 are pictures or simple signs, and most sit inside words you already say."),
   h("p",{class:"small soft"},"Japanese children learn 80 kanji in first grade, and the JLPT's first level, N5, expects about 100. Start with these after the hiragana feel easy. One at a time, out loud, with the word it lives in.")),
  det,
  h("div",{class:"card"},h("h3",{},"The 20"),h("div",{class:"kgrid small-grid"},K.map((k,j)=>h("button",{class:"kcell"+(j===i?" on":""),"aria-label":k[0]+", "+k[1],onclick:()=>{kanjiOpen=j;if(k[3])playClip(k[3]);route();setTimeout(()=>{const e=document.getElementById("kdet");if(e)e.scrollIntoView({behavior:"smooth",block:"start"});},50);}},h("b",{class:"heb",lang:"ja"},k[0]),h("small",{},k[1].split(/[ ,]/)[0]))))),
  h("div",{class:"card"},h("h3",{},"Keys inside bigger kanji"),h("p",{class:"small soft"},"Zev bar-Lev, who created the method, called these semantic keys: small picture parts that hint at a bigger character's meaning. Learning the parts first is how most kanji become readable. Studies of learners from alphabet languages found that breaking kanji into meaningful parts helps them remember."),
   tbl(["Kanji","Parts","Meaning"],(window.COMBOS||[]).map(([c,p,m])=>[h("span",{class:"heb",lang:"ja",style:"font-size:1.8rem"},c),p,m]))),
  h("p",{class:"small soft"},"Stroke order: KanjiVG, CC BY-SA 3.0."));};

/* ======================= Length ears: long and short sounds change the word ======================= */
const lengthCard=()=>h("a",{class:"card rootlink",href:"#length"},h("span",{class:"heb",lang:"ja"},"ビル ビール"),h("span",{},h("b",{},"Length ears"),h("small",{},"biru is a building, biiru is beer. Train your ear for held sounds."+(S.lenBest?" Best: "+S.lenBest+" of 10.":""))),h("span",{"aria-hidden":"true"},"›"));
V.length=()=>{const P=window.LEN||[];const box=h("div",{class:"stack"});let i=0,right=0;const N=10;const trials=Array.from({length:N},()=>{const pr=P[Math.floor(Math.random()*P.length)];return {pr,k:Math.random()<.5?0:1};});
 const card=x=>h("span",{class:"pcard"},h("b",{class:"heb",lang:"ja"},x[1]),h("span",{class:"tr"},x[2]),h("small",{},x[3]));
 const play=async id=>{const u=await srcFor(id);if(u){player.src=u;player.play().catch(()=>{});}};
 const step=()=>{if(i>=N){box.replaceChildren(h("h1",{},"Length ears"),h("div",{class:"card"},h("div",{class:"score"},String(right),h("small",{}," / "+N)),h("p",{class:"small soft"},"Held sounds count as a full beat in Japanese. When you speak, hold them twice as long as feels natural.")),h("button",{class:"btn primary",onclick:()=>route()},"Again"),h("a",{class:"btn",href:"#words",style:"text-align:center;text-decoration:none"},"Back to Words"));S.lenBest=Math.max(S.lenBest||0,right);save();return;}
  const t=trials[i],target=t.pr[t.k];let done=false;const fb=h("p",{class:"small","aria-live":"polite"});
  box.replaceChildren(h("div",{class:"row",style:"justify-content:space-between"},h("span",{class:"eyebrow"},"Length ears · "+(i+1)+" of "+N),h("button",{class:"btn",onclick:()=>route()},"End")),
   h("div",{class:"card fc"},h("button",{class:"btn primary",onclick:()=>play(target[0])},"Play it again"),h("p",{class:"soft small"},"Short or held?"),fb),
   h("div",{class:"row",style:"gap:10px"},t.pr.map((x,j)=>h("button",{class:"btn opt",style:"flex:1",onclick:e=>{if(done)return;done=true;const ok=j===t.k;if(ok)right++;e.currentTarget.style.borderColor=ok?"var(--good)":"var(--bad)";fb.textContent=(ok?"Yes. ":"No: ")+"she said "+target[1]+", "+target[3]+".";setTimeout(()=>{i++;step();},ok?1100:2400);}},card(x)))));
  setTimeout(()=>play(target[0]),250);};
 box.replaceChildren(h("div",{},h("div",{class:"eyebrow"},"Ear training"),h("h1",{},"Length ears")),
  h("div",{class:"card"},h("p",{},"In Japanese every sound takes one beat, and a held sound takes two. obasan is an aunt; obaasan, with a held a, is a grandmother."),
   h("p",{class:"small soft"},"English speakers find this hard to hear, and the small pause in words like otto (husband) is harder than a long vowel. Listening practice with real words helps, so start here."),
   h("div",{class:"stack"},P.map(pr=>h("div",{class:"row",style:"gap:8px"},pr.map(x=>h("button",{class:"btn opt",style:"flex:1",onclick:()=>play(x[0])},card(x)))))),
   h("button",{class:"btn primary",onclick:step},"Start: "+N+" words")));
 return box;};

/* ======================= Shadowing: speak along with her, at the same time ======================= */
const shadowCard=()=>{const done=LESSONS.slice(0,Math.max(1,nextLesson())).map(l=>l.sample).filter(s=>s.every(id=>W[id]&&W[id].a));let on=false;const st=h("span",{class:"small soft","aria-live":"polite"},"");
 const run=async b=>{if(on){on=false;b.textContent="Start shadowing";return;}on=true;b.textContent="Stop";for(let r=0;r<3&&on;r++)for(const s of done){if(!on)break;st.textContent=s.map(id=>W[id].tr.toLowerCase()).join(" ");await playSeq(s);await new Promise(x=>setTimeout(x,1400));}on=false;b.textContent="Start shadowing";st.textContent="";};
 return h("div",{class:"card"},h("h3",{},"Shadowing"),h("p",{class:"small soft"},"Speak along with her at the same moment, like an echo a split second behind. Studies with learners of Japanese found shadowing improves rhythm and melody. Each of your sample sentences plays three times, with a pause to say it alone."),
  h("button",{class:"btn primary",onclick:e=>run(e.currentTarget)},"Start shadowing"),st);};

/* ======================= Writing by hand ======================= */
const writingCard=()=>h("div",{class:"card"},h("h3",{},"Writing by hand"),tbl(["Rule","What it means"],[
 ["Stroke order","Top to bottom, left to right, horizontal before vertical when they cross. The animations show each kana's order."],
 ["Three stroke endings","Tome, a full stop; hane, a small flick; harai, a sweep that fades. Japan's Agency for Cultural Affairs told teachers not to be strict about which ending is used, so do not worry about perfection."],
 ["Print is not handwriting","Fonts join or split some strokes: き and さ are usually written with a break that print hides. Copy the stroke animation, not the font."],
 ["Squares","Every kana and kanji fills the same square. Japanese can be written left to right, or top to bottom in columns read from right to left."],
 ["Punctuation","。 is a full stop, 、 a comma, 「 」 quotation marks. No spaces between words."]]));

/* ======================= Roadmap ======================= */
const roadmapCard=()=>h("div",{class:"card"},h("h3",{},"The long road, honestly"),
 h("p",{class:"small soft"},"The US Foreign Service Institute rates Japanese among the hardest languages for English speakers, at about 2,200 classroom hours to professional level. Most learners track progress with the JLPT, a five-level test from N5 (easiest) to N1."),
 tbl(["Level","Words","Kanji","Study hours from zero, no kanji background"],[["N5","about 800","about 100","325 to 600"],["N4","about 1,500","about 300","575 to 1,000"],["N3","about 3,700","about 650","950 to 1,700"],["N1","about 10,000","about 2,000","3,000 to 4,800"]]),
 h("p",{class:"small"},"Where this app gets you: about "+(window.WORDS||[]).length+" words and phrases, all 92 kana and 20 first kanji, with a speaking habit most learners never build. That is a strong first step toward N5."));
const cultureCard=()=>h("div",{class:"card"},h("h3",{},"How Japanese is used"),tbl(["Custom","What to do"],[
 ["Answering while you listen","Say ee, un, sou desu ka every sentence or two. Silence can sound like you stopped listening."],
 ["Leave out you and I","Once the topic is clear, drop it. Saying anata a lot can sound blunt."],
 ["Names, not you","Call people by family name plus san, the polite title, for example Tanaka-san. Never put san on your own name."],
 ["Before and after meals","itadakimasu before eating, gochisousama deshita after."],
 ["Entering a home","Say ojama shimasu and take off your shoes at the door."],
 ["Saying no","Japanese often avoids a flat no. chotto... (it's a bit...) with a pause usually means no."]]));
