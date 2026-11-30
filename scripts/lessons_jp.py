# Free Speech in Japanese: Level 1 lessons, built on Zev bar-Lev's Sheltered Initiation Language Learning.
# About five words per lesson, one rule, one sample sentence. Hooks are original sound-alike lines.
UNITS = [
 ["A", "Pre-language: ask, then tell", "No word changes form in this unit. You only put words side by side, and end with desu or kudasai."],
 ["B", "As for me: the topic", "One new idea: wa (written は) names what you are talking about. Then ga, for what you like."],
 ["C", "Tell a story", "Verbs, in their plain form. One new small word per lesson: o for the thing, ni for the place, mo for also."],
 ["D", "Numbers and time, a few at a time", "The method never teaches one to ten in a row. A few numbers, then today and tomorrow, then prices."],
 ["F", "Counting things", "Japanese has its own counting words for things. The general one, -tsu, works for almost anything up to ten. Learned a few at a time, inside requests."],
 ["G", "Listening the Japanese way", "Japanese listeners answer all the time while the other person talks: ee, un, sou. Saying nothing sounds like you stopped listening."],
 ["E", "Polite verbs: -masu", "One new idea: the polite ending -masu. It works for every verb and every person, and it is how you speak to anyone you do not know well. Every sentence here is a native speaker saying it whole."],
]

L = []
def les(u, t, goal, words, hook, rule, slots, sample, talk, loud=0):
    L.append(dict(u=u, t=t, goal=goal, words=words, hook=hook, rule=rule, slots=slots, sample=sample, talk=talk, loud=loud))

les("A","Order a drink","Ask for what you want.",["ocha","mizu","koohii","keeki","kudasai"],
 {"ocha":["OH, CHA-cha! A dance with a cup of green tea: ocha."],
  "mizu":["ME, ZOOming to the tap for water: mizu."],
  "koohii":["Coffee, said the Japanese way, every sound spelled out: koohii."],
  "keeki":["Cake, said the Japanese way with a long first vowel: keeki."],
  "kudasai":["COULD-a-SIGH: could I have it? Kudasai, please give me."]},
 "Name the thing, then kudasai. That is a complete, polite request.",["thing","kudasai"],["ocha","kudasai"],
 "Order everything you know, one sentence each. Then order it again, louder.",1)

les("A","Yes, no, thanks","Accept or refuse what is offered.",["hai","iie","arigatou","sushi","gohan"],
 {"hai":["HI! Wave and say yes: hai."],
  "iie":["EE-EH? No way. Shake your head: iie."],
  "arigatou":["Alley GATOR thanks you for the sushi: arigatou."],
  "sushi":["Sushi is the same word in English."],
  "gohan":["GO, HAN Solo, eat your rice: gohan."]},
 "Answer an offer with hai or iie, then arigatou.",["hai / iie","arigatou"],["iie","arigatou"],
 "A waiter offers you every food and drink you know. Take some, refuse others, then order something else.")

les("A","This is good","Point at something and judge it.",["kore","desu","ii","oishii","totemo"],
 {"kore":["CORE of the apple: THIS one. Point as you say it: kore."],
  "desu":["DESk. Say it short, almost dess: desu, it is."],
  "ii":["EEE, good! A long ee: ii."],
  "oishii":["OH, EASY, it's delicious: oishii."],
  "totemo":["A TOTEM pole, very very tall: totemo."]},
 "Kore, then the judging word, then desu. Totemo goes in front of the word it strengthens.",["kore","(totemo)","word","desu"],["kore","totemo","oishii","desu"],
 "Point at each food and drink you know and judge it: good, tasty, very tasty.")

les("A","Hello and goodbye","Greet people at any time of day.",["konnichiwa","ohayou","konbanwa","sumimasen","sayounara"],
 {"konnichiwa":["CON-NEE-CHEE-WA: hello, any time of day."],
  "ohayou":["OHIO! Good morning: ohayou."],
  "konbanwa":["CON, BAN the night: good evening, konbanwa."],
  "sumimasen":["SUE ME, MA'AM, SORRY: sumimasen. It also means excuse me."],
  "sayounara":["SIGH, YO, NARA: goodbye, said at a long parting."]},
 "A greeting stands alone. No other word is needed.",["greeting"],["konbanwa"],
 "Walk through a whole day out loud: greet the morning, the afternoon and the evening. Bump into someone, then say goodbye.")

les("A","Questions","Turn anything into a question.",["ka","nani","doko","toire","koko"],
 {"ka":["A crow at the end asks: KA? Ka turns a sentence into a question."],
  "nani":["NANNY, what is it? Nani."],
  "doko":["DOCK, O, where is the boat? Doko."],
  "toire":["The toilet, from English, said the Japanese way: toire."],
  "koko":["COCOa is right HERE: koko."]},
 "Put ka on the end and the sentence becomes a question. Your voice can stay level.",["word","desu","ka"],["toire","doko","desu","ka"],
 "Ask where everything you know is. Then answer: koko desu.")

les("B","I and you","Say who you are.",["wa","watashi","anata","sensei","gakusei"],
 {"wa":["WAh, as for this! Written は, said wa. It names your topic."],
  "watashi":["WHAT A SHEep, it's me: watashi."],
  "anata":["ANNA, TA! You: anata. Japanese often leaves it out."],
  "sensei":["SENSAY: the teacher, who says sensible things."],
  "gakusei":["GOT CASH, SAY? A student never does: gakusei."]},
 "Topic, then wa, then what it is, then desu. Watashi wa gakusei desu: as for me, I am a student.",["topic","wa","word","desu"],["watashi","wa","gakusei","desu"],
 "Tell everyone what you are and what they are. Then ask them: ... desu ka?")

les("B","Who is she?","Talk about other people.",["tomodachi","kare","kanojo","nihonjin","dare"],
 {"tomodachi":["TOM O' DOCHI, my friend: tomodachi."],
  "kare":["CAR, eh? He drives it: kare."],
  "kanojo":["CAN O' JOE? She has one: kanojo."],
  "nihonjin":["NIHON is Japan, JIN is person: nihonjin."],
  "dare":["DARE you ask who? Dare."]},
 "The same pattern with a new topic. A question word goes where the answer will go.",["topic","wa","dare / word","desu","(ka)"],["kanojo","wa","dare","desu","ka"],
 "Point at people in a photo. Ask who each one is, then answer for them.")

les("B","I like it","Say what you like and dislike.",["suki","daisuki","kirai","ga","inu","neko"],
 {"suki":["SKI? I like it: suki."],
  "daisuki":["DIE for SKIing: I love it, daisuki."],
  "kirai":["KEY, RYE bread? I hate it: kirai."],
  "ga":["GAh, that one! Ga points at the thing you like."],
  "inu":["IN, NEW dog: inu."],
  "neko":["NECK O' the cat: neko."]},
 "The thing, then ga, then suki desu. Put watashi wa in front if you want: as for me.",["(watashi wa)","thing","ga","suki / kirai","desu"],["watashi","wa","neko","ga","suki","desu"],
 "Go through every word you own and say whether you like it, love it or hate it.")

les("C","Eat and drink","Tell what someone eats.",["taberu","nomu","o","ringo","sakana"],
 {"taberu":["TABLE, RUe: at the table we eat, taberu."],
  "nomu":["NO MOOre to drink: nomu."],
  "o":["OH, that! Written を, said o. It marks the thing that gets eaten."],
  "ringo":["RINGO Starr eats an apple: ringo."],
  "sakana":["SOCK IN A fish: sakana."]},
 "Person wa, thing o, then the verb, always last. The verb does not change for I, you, he or she.",["person","wa","thing","o","verb"],["kare","wa","sakana","o","taberu"],
 "Tell a story about your friends: who eats what, who drinks what. This plain verb form is how you talk to friends and tell stories.")

les("C","Go and come","Say where people go.",["iku","kuru","ni","gakkou","eki"],
 {"iku":["EEK, a mouse! I go: iku."],
  "kuru":["COO-ROO, the pigeon comes home: kuru."],
  "ni":["KNEE first to the place: ni, to."],
  "gakkou":["GOT CO-workers at school? Gakkou."],
  "eki":["EH, KEY? Left it at the station: eki."]},
 "Place, then ni, then iku or kuru.",["person","wa","place","ni","iku / kuru"],["tomodachi","wa","eki","ni","iku"],
 "Send everyone you know somewhere. Who goes to school, who comes home?")

les("C","See and read","Say what someone sees.",["miru","hon","yama","umi","ie"],
 {"miru":["ME, ROO! I see the kangaroo: miru."],
  "hon":["HONk if you love books: hon."],
  "yama":["YAH, MA, look at that mountain: yama."],
  "umi":["OO, ME in the sea: umi."],
  "ie":["EE-EH, my house: ie. Two clear sounds."]},
 "The same o pattern with a new verb.",["person","wa","thing","o","miru"],["watashi","wa","yama","o","miru"],
 "Describe a day trip: what you see on the way, where you go.")

les("C","Me too","Add also.",["mo","honya","kuru","daisuki"],
 {"mo":["MORE: me too, mo. It takes the place of wa."],
  "honya":["HON is book, YA is shop: honya, the bookshop."]},
 "Mo replaces wa or ga to mean also. Kanojo mo: she too.",["person","mo","..."],["kanojo","mo","honya","ni","iku"],
 "Your friend does something. Say that you do it too, and someone else too.")

les("D","A few numbers","Count to three, then five, then ten.",["ichi","san","go","juu"],
 {"ichi":["ITCHY: one mosquito bite, ichi."],
  "san":["The SUN has three letters: san."],
  "go":["GO with five fingers: go."],
  "juu":["JEW-el box with ten jewels: juu."]},
 "A number can stand alone, as an answer. Numbers come a few at a time, never one to ten in a row.",["number","desu"],["san","desu"],
 "Count things in the room using only the numbers you own.")

les("D","Now and later","Say when.",["ima","kyou","ashita","kinou"],
 {"ima":["I'M A-OK now: ima."],
  "kyou":["Queue, oh! Today: kyou."],
  "ashita":["ASH, HIT A ball tomorrow: ashita."],
  "kinou":["KEY, NO! Lost it yesterday: kinou."]},
 "A time word goes first, before everything else.",["time","person","wa","..."],["ashita","watashi","wa","gakkou","ni","iku"],
 "Tell your week: what you do today, where you go tomorrow. Use the plain verb for every day: it is a story.")

les("D","Morning and night","Talk about the time of day.",["asa","yoru","ohayou","konbanwa"],
 {"asa":["AHA, SAh, morning: asa."],
  "yoru":["YO, ROO, it's night: yoru."]},
 "Time words in front, as before.",["time","person","wa","thing","o","verb"],["asa","watashi","wa","koohii","o","nomu"],
 "Your whole day from asa to yoru: what you drink, eat and see.")

les("D","How much?","Ask a price and judge it.",["ikura","en","takai","yasui","ookii","chiisai"],
 {"ikura":["ICK, YOU'RA paying how much? Ikura."],
  "en":["The yen is said en in Japanese."],
  "takai":["TALK, EYE the price: expensive, takai."],
  "yasui":["YAH, SWEet, it's cheap: yasui."],
  "ookii":["OH, KEY! A big one: ookii."],
  "chiisai":["CHEESE EYE: a small cheese, chiisai."]},
 "Thing wa ikura desu ka? Answer with the price and en. Judge it with takai or yasui.",["thing","wa","ikura","desu","ka"],["keeki","wa","ikura","desu","ka"],
 "Shop for everything you own. Ask each price, answer it, and say if it is cheap, dear, big or small.",1)

les("E","Polite set phrases","Hear the polite ending in phrases you will use every day.",["masu","ohayougozaimasu","arigatougozaimasu","itadakimasu","onegaishimasu"],
 {"masu":["MAsu: the voice peaks on ma, and the u almost disappears: mas."],
  "ohayougozaimasu":["Ohayou, plus gozaimasu: the polite good morning, to anyone older or senior."],
  "arigatougozaimasu":["Arigatou, plus gozaimasu: the polite thank you."],
  "itadakimasu":["EAT A DOCK, I MUST: said before every meal, hands together."],
  "onegaishimasu":["OH, NEGATE, SHE MUST: please, when you ask someone to do something for you."]},
 "Polite Japanese ends in -masu, or -gozaimasu in set phrases. Same meaning, more respect.",["phrase"],["ohayougozaimasu"],
 "Greet a teacher, a shop owner and a stranger politely. Thank each one. Sit down to eat and say itadakimasu.")
les("E","Getting ready","Say what you put on, politely.",["shatsukimasu","kutsuhakimasu","boushikaburimasu","meganekakemasu","shawaaabimasu"],
 {"shatsukimasu":["Shatsu o kimasu: shirts, and anything else worn on the body, use kimasu."],
  "kutsuhakimasu":["Kutsu o hakimasu: shoes and trousers use hakimasu. HACK your way into your shoes."],
  "boushikaburimasu":["Boushi o kaburimasu: hats use kaburimasu. A CAB-RIDE in a hat."],
  "meganekakemasu":["Megane o kakemasu: glasses hang on your ears, kakemasu, hang."],
  "shawaaabimasu":["Shawaa o abimasu: you bathe in it. AH, BEAM, I'm clean."]},
 "Thing, o, then the polite verb. Japanese uses a different verb for each part of the body.",["(watashi wa)","thing o","verb-masu"],["asa","shawaaabimasu"],
 "Walk through your morning out loud, politely: shower, shirt, shoes, hat, glasses.")
les("E","Going out","Say how you get somewhere, politely.",["densyanorimasu","ekitsukimasu","michiarukimasu","hashiwatarimasu","densyaorimasu"],
 {"densyanorimasu":["Densha ni norimasu: you get ON the train, so ni. NO REAL MAS-ter drives it."],
  "ekitsukimasu":["Eki ni tsukimasu: you arrive AT the station, so ni again."],
  "michiarukimasu":["Michi o arukimasu: you walk ALONG the road, so o."],
  "hashiwatarimasu":["Hashi o watarimasu: WATER, I'M OVER it: you cross the bridge. Listen: bridge is haSHI, not HAshi, chopsticks."],
  "densyaorimasu":["Densha o orimasu: you get OFF, so o. OR I'M off the train."]},
 "Places you get on or arrive at take ni. Places you move along, across or off take o.",["time","place ni / o","verb-masu"],["ashita","densyanorimasu"],
 "Tell how you get to work or school, step by step, politely: walk, cross, get on, arrive.")
les("E","Daily life","Say everyday actions, politely.",["kusurinomimasu","koohiiiremasu","senseikikimasu","okaneoroshimasu","ojamashimasu","ittemairimasu"],
 {"kusurinomimasu":["Kusuri o nomimasu: medicine is drunk in Japanese, nomimasu, the polite form of nomu."],
  "koohiiiremasu":["Koohii o iremasu: you put coffee in the cup, so you make it."],
  "senseikikimasu":["Sensei ni kikimasu: you ask TO the teacher. KICK, I MUST ask."],
  "okaneoroshimasu":["Okane o oroshimasu: you lower money out of the bank: take it out."],
  "ojamashimasu":["Oh, JAM, sorry: excuse me for intruding, said stepping into someone's home."],
  "ittemairimasu":["Said when you leave home: I go, and I will come back."]},
 "Compare: nomu with friends, nomimasu with everyone else. The -masu form is the polite twin of every verb you know.",["time","thing o","verb-masu"],["ima","koohiiiremasu"],
 "Tell your day politely, from leaving home to coming back.")

les("F","One, two, three things","Ask for a number of things.",["hitotsu","futatsu","mittsu"],
 {"hitotsu":["HE TOTS one thing: hitotsu."],"futatsu":["FOOT, AT SUE: two feet, futatsu."],"mittsu":["MITTS: a pair of mitts, plus one, three: mittsu. Hold the tt."]},
 "Thing, then the count, then kudasai. No o or ga needed. The count goes after the thing.",["thing","count","kudasai"],["koohii","mittsu","kudasai"],
 "Order for a table of friends: two coffees, three cakes, one water.",1)
les("F","Four, five, and one person","Count to five, and count yourself.",["yottsu","itsutsu","hitori"],
 {"yottsu":["YACHTS: four of them, yottsu."],"itsutsu":["IT'S, IT'S, SUE: five, itsutsu."],"hitori":["HE TORI: he is alone, one person. People get their own count."]},
 "-tsu is for things. For people, hitori is one person.",["thing / person","count"],["ringo","itsutsu","kudasai"],
 "Look round the room and count everything up to five. Then say who is alone.")
les("G","Keep the talk going","Show you are listening.",["ee","un","sou","hontou","sugoi","daijoubu"],
 {"ee":["EH-EH, a soft yes: ee. Nod as you say it."],"un":["UN: the casual uh-huh, with friends."],"sou":["SO: that's so. Sou desu ka? Is that so?"],
  "hontou":["HONEST? Really: hontou."],"sugoi":["SUE GOOEY cake? Amazing: sugoi."],"daijoubu":["DIE, JOE? BOO! No, I'm OK: daijoubu."]},
 "While someone talks, answer every sentence or two: ee, sou desu ka, hontou, sugoi. It is not interrupting; it is listening.",["their sentence","ee / sou desu ka / sugoi"],["sou","desu","ka"],
 "Play a recording or a video of anyone talking. Answer it out loud the whole time, the Japanese way.")

# final order: counting (E), listening (F), polite verbs (G) come after unit D
REL = {"E": "G", "F": "E", "G": "F"}
for u in UNITS: u[0] = REL.get(u[0], u[0])
for l in L: l["u"] = REL.get(l["u"], l["u"])
UNITS = sorted(UNITS, key=lambda u: u[0])
LESSONS = sorted(L, key=lambda l: l["u"])
