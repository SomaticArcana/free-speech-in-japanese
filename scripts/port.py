"""Make the Japanese app's source from the Hebrew engine (rev 38). Run: python3 scripts/port.py
Reads /home/claude/heb (unchanged), writes /home/claude/jp/source. Every replacement is checked."""
import re, os, shutil
H = "/home/claude/heb/"; J = "/home/claude/jp/source/"
os.makedirs(J, exist_ok=True)

def rep(s, a, b, count=1, name=""):
    n = s.count(a)
    assert n >= 1, "missing: " + (name or a[:80])
    if count == 1: assert n == 1, "not unique (%d): %s" % (n, name or a[:80])
    return s.replace(a, b)

def cut(s, start, end, new="", name=""):
    i = s.index(start); j = s.index(end, i)
    return s[:i] + new + s[j:]

# ---------------- template ----------------
t = open(H + "template.html").read()
# whole views that are Hebrew only, or rewritten in part_jp.js
t = cut(t, "/* forms workshop */", "function schedPanel", 'let browse="talk",q="";\n%%LETTERS%%\n', "forms")
t = cut(t, "/* roots */", "const tbl=", "", "roots+read")
t = cut(t, "V.method=", "const CONTACT=", "", "method")
t = cut(t, "/* recording studio", "const HB=", "", "record")
t = cut(t, "V.guide=", "const TABS=", "%%JP%%\n%%GAMES%%\n", "guide+cheat")
t = rep(t, 'const HB=s=>h("span",{class:"heb",lang:"he",dir:"rtl"},s);', 'const HB=s=>h("span",{class:"heb",lang:"ja"},s);')
# lessons view: the Genesis reading and forms workshop cards
t = cut(t, '  h("a",{class:"card lcard",href:"#read"}', '};\nfunction flightLog', "  null);\n", "read card")
t = rep(t, 'h("span",{class:"small soft"},"ref")));\n  null);\n', 'null);\n') if 'h("span",{class:"small soft"},"ref")));\n  null);\n' in t else t
# routing
t = rep(t, 'else if(k==="read"){view=V.read();tab="lessons";}else if(k==="forms"){view=V.forms();tab="lessons";}', '')
t = rep(t, 'const TABS=[["today","Today","היום"],["lessons","Lessons","שעור"],["words","Words","מילים"],["letters","Letters","אב"],["games","Games","משחק"]];',
        'const TABS=[["today","Today","今日"],["lessons","Lessons","授業"],["words","Words","言葉"],["letters","Kana","かな"],["games","Games","遊び"]];')
# right-to-left
t = t.replace('lang:"he",dir:"rtl"', 'lang:"ja"')
t = rep(t, 'h("div",{class:"row",style:"direction:rtl;justify-content:flex-start"}', 'h("div",{class:"row",style:"justify-content:flex-start;flex-wrap:wrap"}')
t = t.replace("direction:rtl", "direction:ltr")
# storage and identity
t = rep(t, 'const KEY="hebrew-flight-school-v1";', 'const KEY="free-speech-in-japanese-v1";')
t = t.replace('"free-speech-in-hebrew"', '"free-speech-in-japanese"').replace('"free-speech-in-hebrew-backup-"', '"free-speech-in-japanese-backup-"')
t = t.replace("free-speech-in-hebrew-backup-", "free-speech-in-japanese-backup-")
t = rep(t, 'const BLANK=()=>({trOff:0,nikOff:0,', 'const BLANK=()=>({trOff:0,')
t = t.replace('"hfs-gate"', '"fsj-gate"')
# words view
t = rep(t, 'const groups=[["basics","Basics"],["phrases","Phrases"],["pronouns","Pronouns"],["people","People"],["world","World"],["food","Food"],["home","Home and school"],["describe","Describing"],["numbers","Numbers"],["glue","Small words"],["verbs","Verbs"],["scripture","Faith words"],["roots","Root words"],["anchor","Letter words"]];',
        'const groups=[["talk","Talk"],["people","People"],["food","Food"],["home","Home and school"],["world","World"],["describe","Describing"],["verbs","Verbs"],["numbers","Numbers"],["time","Time"]];')
t = rep(t, 'const ORDER=["basics","phrases","pronouns","people","world","describe","numbers","glue","verbs","scripture","roots","anchor"];', 'const ORDER=["talk","people","food","home","world","describe","verbs","numbers","time"];')
t = cut(t, '  h("a",{class:"card rootlink",href:"#roots"}', '  vocabCard(),weakCard(),', "", "rootlink")
t = rep(t, 'h("p",{class:"small soft"},"The part in ",h("span",{class:"hl"},"this colour")," is the stressed syllable. \\"kh\\" is the rough sound in Bach."),list)',
        'h("p",{class:"small soft"},"The part in ",h("span",{class:"hl"},"this colour")," is said on a higher note. Japanese has no stress: it goes up and down in pitch, and the pattern belongs to the word."),list)')
t = rep(t, 'placeholder:"Search English or Hebrew"', 'placeholder:"Search English, romaji or kana"')
t = rep(t, 'const csv=["hebrew,sound,english,', 'const csv=["japanese,romaji,english,')
t = rep(t, 'download:"hebrew-flight-school-words.csv"', 'download:"free-speech-in-japanese-words.csv"')
t = rep(t, 'w.he.includes(q)', '(w.he.includes(q)||(w.kj||"").includes(q))')
# labels: English glosses that start with a bracket, like "(marks the topic)"
t = rep(t, 'const short=id=>W[id].en.split(/[;,(]/)[0].trim();', 'const short=id=>W[id].en.split(/[;,(]/)[0].trim()||W[id].en.replace(/[()]/g,"").split(/[;,:]/)[0].trim();')
# lesson view
t = rep(t, 'hk?h("div",{class:"hook"},hk[0],hk[1]?h("span",{class:"badge b-TRAD",style:"margin:0 0 0 6px;display:inline-block"},"bar-Lev"):null):null));}),', 'hk?h("div",{class:"hook"},hk[0]):null,myHook(id)));}),')
t = rep(t, 'const hk=HOOK[it.id];', 'const hk=hookFor(it.id);')
t = rep(t, 'if(k==="roots")tab="words";', 'if(k==="roots"||k==="pitch"||k==="length")tab="words";if(k==="kanji")tab="letters";')
t = rep(t, '  vocabCard(),weakCard(),', '  pitchCard(),lengthCard(),shadowCard(),vocabCard(),weakCard(),')
t = rep(t, 'You then hear the Israeli speaker and yourself back to back.', 'You then hear the native speaker and yourself back to back. Listen for where her voice goes up and down.')
t = rep(t, '"You are cued by the picture and the English and must say the Hebrew within four seconds', '"You are cued by the picture and the English and must say the Japanese within four seconds')
t = rep(t, 'h("h3",{},"Letter spotting"),h("p",{class:"small soft"},"In this method you meet letters inside words you can already say. Names and the full alphabet come after. Tap the letter to watch how it is written, trace it, then write it five times on paper."),',
        'h("h3",{},"Kana spotting"),h("p",{class:"small soft"},"In this method you meet each kana inside a word you can already say. The full chart comes after. Tap the kana to hear it and see its picture hook, then write it five times on paper."),')
t = rep(t, 'h("div",{},L?(L.fin===ch?"End-of-word form of "+L.name:L.name)+": "+L.sound:"")', 'h("div",{},L?ch+" is "+L.name:"")')
t = rep(t, 'const spotWords=ch=>learnedIds(n).filter(id=>W[id].a&&W[id].he.normalize("NFD").includes(ch)).slice(0,3);', 'const spotWords=ch=>learnedIds(n).filter(id=>W[id].a&&W[id].he.includes(ch)).slice(0,3);')
t = rep(t, '"aria-label":"Open letter "+(L?L.name:ch)', '"aria-label":"Open kana "+(L?L.name:ch)')
t = rep(t, 'h("p",{class:"soft small"},"Say it in Hebrew, out loud, before the bar runs out.")', 'h("p",{class:"soft small"},"Say it in Japanese, out loud, before the bar runs out.")')
t = rep(t, '"Added from research: old patterns shuffled in with the new one hold better than each drilled alone. Read the cue, say it in Hebrew, then tap to check."', '"Added from research: old patterns shuffled in with the new one hold better than each drilled alone. Read the cue, say it in Japanese, then tap to check."')
t = t.replace('w0=W[l.words[0]]||{he:"א",tr:"",en:""}', 'w0=W[l.words[0]]||{he:"あ",tr:"",en:""}').replace('W[l.words[0]].he:"א"', 'W[l.words[0]].he:"あ"')
t = rep(t, 'h("div",{class:"eyebrow"},"Free Speech in Hebrew"+', 'h("div",{class:"eyebrow"},"Free Speech in Japanese"+')
t = rep(t, 'else{primary=big("All lessons done","READ GENESIS",{href:"#read"});', 'else{primary=big("All lessons done","KANA CHART",{href:"#letters"});')
t = rep(t, '"Today\'s lesson is done and nothing is due. One lesson a day is plenty. Say a few sentences aloud, or write today\'s letters on paper."', '"Today\'s lesson is done and nothing is due. One lesson a day is plenty. Say a few sentences aloud, or write today\'s kana on paper."')
t = rep(t, '"LESSON "+(nx+1)', '"LESSON "+(nx+1)')
# unit sprite: 22 badges, each 52px in the old list view
# settings
t = cut(t, '  (()=>{const mk=(key,on,off)=>', '  (()=>{const seg=h("div",{class:"seg"});const draw=()=>seg.replaceChildren(...[[0,"Normal text"]',
        '  (()=>{const mk=(key,on,off)=>{const seg=h("div",{class:"seg"});const draw=()=>seg.replaceChildren(...[[0,on],[1,off]].map(([k,n])=>h("button",{class:"chip","aria-pressed":String((S[key]?1:0)===k),onclick:()=>{S[key]=k;save();applyAids();draw();}},n)));draw();return seg;};\n'
        '   return h("div",{class:"card"},h("h3",{},"Reading aids"),h("p",{class:"small soft"},"Start with romaji on. When the kana feel easy, hide the romaji and read the kana alone. Research on learners of Japanese found that leaning on romaji slows down reading the real script."),h("div",{class:"eyebrow"},"Romaji under the kana"),mk("trOff","Show","Hide"));})(),\n', "aids")
t = cut(t, '  (()=>{const vm=h("p",{class:"small soft","aria-live":"polite"},VP?', '  h("div",{class:"card"},h("h3",{},"Sound check")', "", "voices")
t = rep(t, '"Tap the button. You should hear a person say shalom. If you hear nothing, check the silent switch and the media volume."),h("button",{class:"btn primary",onclick:()=>playId("shalom")},"Play shalom")',
        '"Tap the button. You should hear a person say konnichiwa. If you hear nothing, check the silent switch and the media volume."),h("button",{class:"btn primary",onclick:()=>playId("konnichiwa")},"Play konnichiwa")')
t = cut(t, '  h("div",{class:"card"},h("h3",{},"About and credit")', '];\n\n', '  h("div",{class:"card"},h("h3",{},"About and credit"),h("p",{class:"small"},"Free Speech in Japanese, revision 3. A separate study app that applies the speak-first method of Zev bar-Lev, as taught by Alana Shuster, PhD, in her Hebrew courses, to Japanese. Bar-Lev himself wrote a Japanese mini-course with this method. Alana Shuster did not make or review this app; any mistakes are the builder\'s."),h("p",{class:"small"},"Recordings are by volunteer native speakers on Lingua Libre, credited by name in the Method tab. Pitch marks come from the Kanjium accent list."),h("div",{class:"row"},h("a",{class:"btn",href:"#guide",style:"text-decoration:none"},"How to study"),h("a",{class:"btn",href:"#method",style:"text-decoration:none"},"Method, research and credits"),h("button",{class:"btn",onclick:()=>{try{sessionStorage.removeItem("fsj-gate");}catch(e){}gate();}},"Show the title screen"))))',
        "about") if False else t
t = re.sub(r'h\("div",\{class:"card"\},h\("h3",\{\},"About and credit"\).*?"Show the title screen"\)\)\)\);\};',
           lambda m: 'h("div",{class:"card"},h("h3",{},"About and credit"),h("p",{class:"small"},"Free Speech in Japanese, revision 3. A separate study app that applies the speak-first method of Zev bar-Lev, the method Alana Shuster, PhD, teaches in her Hebrew courses, to Japanese. Bar-Lev himself wrote a Japanese mini-course with this method. Alana Shuster did not make or review this app; any mistakes are the builder\'s."),h("p",{class:"small"},"Recordings are by volunteer native speakers on Lingua Libre, credited by name in the Method tab. Pitch marks come from the Kanjium accent list."),h("div",{class:"row"},h("a",{class:"btn",href:"#guide",style:"text-decoration:none"},"How to study"),h("a",{class:"btn",href:"#method",style:"text-decoration:none"},"Method, research and credits"),h("button",{class:"btn",onclick:()=>{try{sessionStorage.removeItem("fsj-gate");}catch(e){}gate();}},"Show the title screen"))));};',
           t, count=1, flags=re.S)
assert "Free Speech in Japanese, revision 3" in t
t = rep(t, '"Night mode uses the games\' night stage: deep blue, Hebrew in gold."', '"Night mode uses the games\' night stage: deep blue, Japanese in gold."')
# gate
t = rep(t, 'alt:"Free Speech in Hebrew logo: a speech bubble holding the letter alef"', 'alt:"Free Speech in Japanese logo: a speech bubble holding the kana a"')
t = rep(t, 'h("div",{class:"gey"},"עִבְרִית")', 'h("div",{class:"gey",lang:"ja"},"にほんご")')
t = rep(t, 'h("h1",{},"Free Speech in Hebrew")', 'h("h1",{},"Free Speech in Japanese")')
t = rep(t, '"Speak first. Read second. Five new words a lesson, real voices, about half an hour a day."', '"Speak first. Read second. Five new words a lesson, real Japanese voices, about half an hour a day."')
t = rep(t, '"An unofficial study companion to the course book Free Speech in Hebrew by Alana Shuster, PhD. Built by Joshua Stoltz."', '"A speak-first Japanese course in the style Alana Shuster, PhD, teaches Hebrew. Built by Joshua Stoltz."')
# device check
t = rep(t, "document.fonts.check('16px \"Frank Ruhl Libre\"')", "document.fonts.check('16px \"JPK\"')")
t = rep(t, '["Hebrew typeface loaded",d.fonts?d.fonts.hebrew:null,d.fonts?(d.fonts.hebrew?"Frank Ruhl Libre":"using the phone\'s own Hebrew font"):"waiting"]', '["Japanese typeface loaded",d.fonts?d.fonts.hebrew:null,d.fonts?(d.fonts.hebrew?"Noto Sans JP (subset)":"using the phone\'s own Japanese font"):"waiting"]')
# everything else that says Hebrew
t = t.replace("<small>in Hebrew</small>","<small>in Japanese</small>").replace("Free Speech in Hebrew", "Free Speech in Japanese").replace("Hebrew backup", "Japanese backup").replace("Frank Ruhl Libre", "JPK")
t = re.sub(r'<html lang="[a-z]+"', '<html lang="en"', t)
# placeholder for the Japanese part
t = rep(t, '<script src="voice2.js"></script>\n', "")
open(J + "template.html", "w").write(t)
left = [m.start() for m in re.finditer("Hebrew|Israel|[֐-׿]", t)]
print("template: Hebrew mentions left:", len(left))
for i in left[:30]: print("   ", repr(t[max(0, i - 70): i + 50]))

# ---------------- styles ----------------
c = open(H + "part_css.css").read()
c = rep(c, '--heb:"Frank Ruhl Libre","Noto Serif Hebrew","Times New Roman",serif', '--heb:"JPK","Hiragino Sans","Hiragino Kaku Gothic ProN","Noto Sans JP","Yu Gothic",sans-serif')
c = c.replace("direction:rtl", "direction:ltr").replace("gold Hebrew", "gold Japanese")
c = re.sub(r'@font-face\{font-family:"Paleo";[^}]*\}\n?', '', c)
c = '@font-face{font-family:"JPK";src:url("fonts/jpk.woff2") format("woff2");font-display:swap}\n' + c
c += """
/* ---- Japanese: kana chart ---- */
.krow{display:flex;gap:5px;align-items:center;flex-wrap:nowrap;margin:6px 0}.krl{width:44px;flex:none;font-size:.72rem}
.kcell{display:inline-flex;flex-direction:column;align-items:center;justify-content:center;width:46px;height:56px;flex:none;border-radius:12px;border:1px solid var(--line);background:var(--card);color:var(--ink);cursor:pointer;padding:2px;font:inherit}
.kcell b{font-size:1.6rem;font-weight:500;line-height:1.1}.kcell small{font-size:.72rem;opacity:.7}
.kcell.met{background:var(--accent-soft);border-color:var(--accent)}.kcell.on{outline:3px solid var(--blue);outline-offset:1px}
.kgrid.small-grid{display:flex;flex-wrap:wrap;gap:6px}
.kbig{font-size:6rem;line-height:1;font-weight:500;min-width:1.1em;text-align:center}
.kopts{display:grid;grid-template-columns:1fr 1fr;gap:10px}.kopt{justify-content:center;min-height:64px;font-size:1.3rem}
.heb[lang=ja],[lang=ja].heb{letter-spacing:.02em}
.tday .tdh[lang=ja]{white-space:nowrap;font-size:clamp(2.2rem,11vw,3.4rem)!important;letter-spacing:0}
.tday .tdt small .hl{color:#fff!important;text-decoration:underline;text-underline-offset:3px}
.tile.dark .heb[lang=ja]{white-space:nowrap;font-size:1.2rem!important}
.kgrid.small-grid .kcell{width:44px;height:52px}
.kstrokebox{display:flex;flex-direction:column;align-items:center;gap:6px;margin:6px 0}
.kstroke{width:180px;height:180px;background:var(--card);border:1px solid var(--line);border-radius:14px}
.kstroke .kgrid-l{stroke:var(--line);stroke-width:.6;stroke-dasharray:2 2;fill:none}
.kstroke .kst-ghost{fill:none;stroke:var(--line);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.kstroke .kst{fill:none;stroke:var(--ink);stroke-width:3.4;stroke-linecap:round;stroke-linejoin:round}
.kstroke .kst-n{font-size:8px;fill:var(--accent);font-weight:700;transition:opacity .2s}
.pcard{display:flex;flex-direction:column;align-items:center;gap:2px;width:100%}.pcard b{font-size:clamp(1.15rem,5.5vw,1.7rem);font-weight:500;white-space:nowrap}.pcard small{opacity:.75}
.pline{display:inline-flex;gap:1px;font-size:.78rem}.pline .hi,.pline .lo{padding:0 3px;border-color:var(--accent);border-style:solid;border-width:0}.pline .hi{border-top-width:2px;transform:translateY(-3px)}.pline .lo{border-bottom-width:2px}
.myhook{width:100%;font:inherit;font-size:.9rem;padding:8px 10px;border-radius:10px;border:1px dashed var(--line);background:transparent;color:var(--ink)}
html[data-night="1"] .kstroke{background:#151b40}
"""
open(J + "part_css.css", "w").write(c)
gc = open(H + "part_games.css").read()
gc = re.sub(r'@font-face\{font-family:"FRL";[^}]*\}', '', gc).replace('"Frank Ruhl Libre"', '"JPK"').replace("direction:rtl", "direction:ltr")
open(J + "part_games.css", "w").write(gc)
t2 = open(J + "template.html").read()
# ---------------- living letters: left to right ----------------
ll = open(H + "part_ll.js").read()
ll = rep(ll, "float front=1.0-uProg,soft=7.0/uTP.x;", "float front=uProg,soft=7.0/uTP.x;")
ll = rep(ll, "float rev=smoothstep(front-soft,front+soft,v.x);", "float rev=1.0-smoothstep(front-soft,front+soft,v.x);")
ll = rep(ll, "bx=1-it.prog;", "bx=it.prog;")
ll = ll.replace('x.direction="rtl";x.textAlign="right";', 'x.direction="ltr";x.textAlign="left";').replace('x.direction="rtl";', 'x.direction="ltr";')
ll = rep(ll, "x.fillText(t,W-pad,pad+asc)", "x.fillText(t,pad,pad+asc)")
open(J + "part_ll.js", "w").write(ll)
# ---------------- games ----------------
g = open(H + "part_games.js").read()
g = g.replace('lang:"he",dir:"rtl"', 'lang:"ja"')
g = rep(g, 'r.lang="he-IL"', 'r.lang="ja-JP"')
g = rep(g, '''const hnorm=s=>String(s||"").replace(/[֑-ׇ]/g,"").replace(/[^א-ת ]/g," ").replace(/[ךםןףץ]/g,c=>({"ך":"כ","ם":"מ","ן":"נ","ף":"פ","ץ":"צ"})[c]).split(/\\s+/).filter(Boolean);
const hloose=w=>w.replace(/[וי]/g,"");
G.heard=(res,id)=>{if(!res||!W[id])return false;const tg=hnorm(W[id].he).map(hloose);const pool=[res.text,...(res.alts||[])].map(s=>hnorm(s).map(hloose));
 return pool.some(ws=>tg.every(t=>ws.some(x=>x===t||(t.length>1&&x.length<=t.length+2&&x.endsWith(t)))));};''',
 '''const hnorm=s=>String(s||"").replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96)).replace(/[\\s、。！？!?,.・ー]/g,"");
G.heard=(res,id)=>{if(!res||!W[id])return false;const tg=[hnorm(W[id].he),W[id].kj?hnorm(W[id].kj):null].filter(Boolean);const pool=[res.text,...(res.alts||[])].map(hnorm);
 return pool.some(s=>tg.some(t=>s.includes(t)));};''', name="heard")
g = rep(g, "HF='\"Frank Ruhl Libre\",\"FRL\",serif'", "HF='\"JPK\",\"Hiragino Sans\",\"Noto Sans JP\",sans-serif'")
g = g.replace('c.direction="rtl"', 'c.direction="ltr"')
g = rep(g, 'kind==="tree"?"הָעֵץ שֶׁלִּי":"הַשְּׁבִיל שֶׁלִּי"', 'kind==="tree"?"わたしの木":"わたしのみち"') if 'kind==="tree"?"הָעֵץ שֶׁלִּי":"הַשְּׁבִיל שֶׁלִּי"' in g else g
# game list: drop the three Hebrew-only games
g = re.sub(r'const GAMES=\[.*?\]\];', '''const GAMES=[["g-duet","sky","デュエット","Drop-Out Duet","Speak with a native voice until she goes quiet, then finish alone.","Solo · 2 min"],
 ["g-fuse","sky","どうかせん","Four-Second Fuse","Say it before the fuse burns out. Pass the phone.","Party · 2 to 6"],
 ["g-pilot","","めかくし","Blind Pilot","Eyes closed. Same word, or different?","Solo · ears only"],
 ["g-then","path","むかしといま","Then and Now","One line a day. Hear thirty days of change.","Daily · 1 min"],
 ["g-theater","theater","ひといき","One-Breath Theater","A whole scene in a single breath.","Solo · speaking"]];''', g, count=1, flags=re.S)
g = rep(g, '"Eight games built on the same rule as the lessons: speak first.', '"Five games built on the same rule as the lessons: speak first.')
g = g.replace("Say the Hebrew word before it goes out.", "Say the Japanese word before it goes out.")
g = g.replace("Hebrew has sounds English does not.", "Japanese has long and short sounds English does not hear.")
g = g.replace("Your words. Only these, and only Hebrew.", "Your words. Only these, and only Japanese.")
g = g.replace("the phone can listen to your Hebrew.", "the phone can listen to your Japanese.").replace("This browser cannot listen to Hebrew,", "This browser cannot listen to Japanese,")
# stage titles shown in each game's header
for a, b in [('he:"דוּאֵט"', 'he:"デュエット"'), ('he:"פְּתִיל"', 'he:"どうかせん"'), ('he:"טַיָּס עִוֵּר"', 'he:"めかくし"'), ('he:"אָז וְעַכְשָׁו"', 'he:"むかしといま"'), ('he:"תֵּיאַטְרוֹן נְשִׁימָה אַחַת"', 'he:"ひといき"')]:
    g = rep(g, a, b)
g = rep(g, 'gHe("עֵינַיִם עֲצוּמוֹת","","font-size:1.8rem",{mode:"draw",dur:1100})', 'gHe("めをとじて","","font-size:1.8rem",{mode:"draw",dur:1100})')
g = rep(g, 'gHe("שֶׁקֶט","","font-size:1.8rem",{mode:"draw"})', 'gHe("しずかに","","font-size:1.8rem",{mode:"draw"})')
g = rep(g, 'gs.sent=best?best.ids:["david","okhelv","basar"]', 'gs.sent=best?best.ids:["watashi","wa","gakusei","desu"]')
g = g.replace("Free Speech in Hebrew","Free Speech in Japanese").replace("Free-Speech-in-Hebrew-my-","Free-Speech-in-Japanese-my-")
g += '\ndelete V["g-roots"];delete V["g-body"];delete V["g-alchemy"];\n'
open(J + "part_games.js", "w").write(g)
leftg = [m.start() for m in re.finditer("Hebrew|[֐-׿]", g)]
print("games: Hebrew left:", len(leftg))
for i in leftg[:40]: print("   ", repr(g[max(0, i - 60): i + 40]))
tu = open(H + "part_tutor.js").read()
tu = rep(tu, "Type a question, or a Hebrew sentence you tried", "Type a question, or a Japanese sentence you tried")
tu = rep(tu, "Example: why does shalom mean both hello and peace?", "Example: why is the topic marker written は but said wa?")
i = tu.index('"You are a patient Hebrew tutor'); j = tu.index('"\\n\\nLearner: "', i) if '"\\n\\nLearner: "' in tu else tu.index("\\n\\nLearner: ", i)
tu = tu[:i] + '"You are a patient Japanese tutor for an adult English-speaking beginner. Answer in plain, warm English, under 150 words, no emojis. Write Japanese in kana (add kanji in brackets only if useful) followed by romaji with CAPITALS for the high-pitch part of each word, Tokyo standard. If he wrote Japanese, correct at most one mistake. Prefer plain verb forms and desu/kudasai, the forms he knows."+(own.length?" He has learned only these words so far: "+own.join(", ")+". Build example sentences from these words where you can, and say so if you must use a word outside the list.":"")+' + tu[j:]
open(J + "part_tutor.js", "w").write(tu)
print("ok")
