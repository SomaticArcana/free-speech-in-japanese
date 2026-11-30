# The first 20 kanji: pictures and simple signs, each tied to words the learner already says.
# clip = a native recording of the kanji's own word; words = app word ids that use it.
KANJI = [
("一","one","One stick: one.",None,["ichi","hitotsu"]),
("二","two","Two sticks: two.",None,["futatsu"]),
("三","three","Three sticks: three.",None,["san","mittsu"]),
("五","five","A spool wound between two lines. Just remember: five.",None,["go","itsutsu"]),
("十","ten","A cross. Ten fingers, crossed: ten.",None,["juu"]),
("人","person","A person walking: two legs.","kj_hito",["nihonjin","hitori"]),
("日","sun, day","The sun: once a circle with a dot, squared off over the centuries.","kj_hi",["kyou","nihonjin"]),
("月","moon, month","A crescent moon with two streaks of cloud.","kj_tsuki",[]),
("木","tree","A tree: trunk, branches and roots.","kj_ki",[]),
("山","mountain","Three peaks.",None,["yama"]),
("川","river","Three streams flowing down.","kj_kawa",[]),
("水","water","Water splashing out from a central stream.",None,["mizu"]),
("火","fire","A fire with sparks flying from it.","kj_hi2",[]),
("口","mouth","An open mouth, squared.","kj_kuchi",[]),
("目","eye","An eye, stood up on its end.","kj_me",[]),
("本","book, origin","A tree with a mark at its root: the origin. It also means book.",None,["hon","nihonjin","honya"]),
("大","big","A person with arms stretched wide: this big.",None,["ookii","daisuki","daijoubu"]),
("小","small","A small thing and two little bits beside it.",None,["chiisai"]),
("上","up, above","A mark above the line.","kj_ue",[]),
("下","down, below","A mark below the line.","kj_shita",[]),
]
# keys inside bigger kanji: bar-Lev's "semantic keys"
COMBOS = [("好","女 woman + 子 child","like, fond of: the kanji in suki"),
          ("明","日 sun + 月 moon","bright"),
          ("林","木 + 木","a grove: two trees"),
          ("森","木 + 木 + 木","a forest: three trees"),
          ("休","人 person + 木 tree","rest: a person leaning on a tree"),
          ("男","田 field + 力 strength","man: strength in the field")]
