"""Build site/data.js (words), icons.js, lessons.js and letters.js (kana) for Free Speech in Japanese."""
import json, os, re, sys
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + "/"
sys.path.insert(0, R + "scripts")
from words import W, PHRASES
from lessons_jp import UNITS, LESSONS
from kana_jp import KANA
from kanji_jp import KANJI, COMBOS
from words import LEN

# ---------- pitch accent (kanjium, CC BY-SA 4.0) ----------
acc = {}
for l in open(R + "dl_kanjium/accents.txt", encoding="utf8"):
    p = l.rstrip("\n").split("\t")
    if len(p) >= 3: acc.setdefault(p[0], []).append((p[1], p[2]))
MANUAL = {"kudasai": 3, "iie": 3, "arigatou": 2, "desu": 1, "ii": 1, "totemo": 0, "konnichiwa": 0, "ohayou": 0,
          "konbanwa": 0, "sumimasen": 4, "sayounara": 4, "doko": 1, "koko": 0, "anata": 2, "ikura": 1,
          "koohii": 3, "keeki": 1, "ee": 1, "un": 1, "sou": 1, "hai": 1, "san": 0, "toire": 1, "kore": 0}
PARTICLE = {"wa", "ga", "o", "ni", "mo", "ka"}
kata2hira = lambda s: "".join(chr(ord(c) - 0x60) if "ァ" <= c <= "ヶ" else c for c in s)

def morae(k):
    out = []
    for c in k:
        if c in "ゃゅょャュョぁぃぅぇぉァィゥェォ" and out: out[-1] += c
        else: out.append(c)
    return out

# ---------- kana to romaji (Hepburn, long vowels doubled as in the word list) ----------
T = {}
base = "あa い i う u え e お o か ka き ki く ku け ke こ ko さ sa し shi す su せ se そ so た ta ち chi つ tsu て te と to な na に ni ぬ nu ね ne の no は ha ひ hi ふ fu へ he ほ ho ま ma み mi む mu め me も mo や ya ゆ yu よ yo ら ra り ri る ru れ re ろ ro わ wa を o ん n が ga ぎ gi ぐ gu げ ge ご go ざ za じ ji ず zu ぜ ze ぞ zo だ da ぢ ji づ zu で de ど do ば ba び bi ぶ bu べ be ぼ bo ぱ pa ぴ pi ぷ pu ぺ pe ぽ po".replace("あa","あ a").split()
for i in range(0, len(base), 2): T[base[i]] = base[i + 1]
for c, r in [("きゃ","kya"),("きゅ","kyu"),("きょ","kyo"),("しゃ","sha"),("しゅ","shu"),("しょ","sho"),("ちゃ","cha"),("ちゅ","chu"),("ちょ","cho"),("じゃ","ja"),("じゅ","ju"),("じょ","jo"),("にゃ","nya"),("にょ","nyo"),("ひゃ","hya"),("みゃ","mya"),("りゃ","rya"),("りょ","ryo"),("ぎょ","gyo"),("びょ","byo")]: T[c] = r

def roma_mora(ms):
    out = []
    for i, m in enumerate(ms):
        if m == "っ": out.append("#"); continue
        if m == "ー": out.append(out[-1][-1] if out else ""); continue
        out.append(T[m])
    # small tsu doubles the next consonant
    for i, r in enumerate(out):
        if r == "#": out[i] = out[i + 1][0] if i + 1 < len(out) else ""
    return out

def pitch(n, a):
    if n == 1: return [a != 0] if a is not None else [False]
    if a == 0: return [False] + [True] * (n - 1)
    if a == 1: return [True] + [False] * (n - 1)
    return [False] + [True] * (a - 1) + [False] * (n - a)

def accent_for(w):
    wid, kana, kanji = w[0], w[1], w[2]
    if wid in PARTICLE: return None
    if wid in MANUAL: return MANUAL[wid]
    h = kata2hira(kana)
    for key in [kanji, kana]:
        for rd, a in acc.get(key, []) if key else []:
            if rd == h:
                m = re.search(r"\d+", a)
                if m: return int(m.group())
    return "?"

choice = json.load(open(R + "data/choice.json"))
WORDS, missing = [], []
for w in W:
    wid, kana, kanji, rom, en, g = w[:6]
    ms = morae(kata2hira(kana))
    rs = roma_mora(ms)
    if wid in ("konnichiwa", "konbanwa"): rs[-1] = "wa"
    if wid == "wa": rs = ["wa"]
    joined = "".join(rs)
    if joined != rom.replace(" ", ""): print("ROMAJI CHECK", wid, joined, rom)
    if wid in PHRASES:
        tr = rom[:-4] + "MAsu" if rom.endswith("masu") else rom
        sp, title = choice[wid]
        WORDS.append({"id": wid, "he": kana, "kj": kanji, "tr": tr, "en": en, "g": g, "a": 1 if os.path.exists(R + "audio/%s.mp3" % wid) else 0, "acc": None, "sp": sp, "ph": 1})
        continue
    a = accent_for(w)
    if a == "?": missing.append(wid); a = None
    hi = pitch(len(ms), a) if a is not None else [False] * len(ms)
    tr = "".join(r.upper() if h_ else r for r, h_ in zip(rs, hi))
    sp, title = choice[wid]
    WORDS.append({"id": wid, "he": kana, "kj": kanji, "tr": tr, "en": en, "g": g, "a": 1 if os.path.exists(R + "audio/%s.mp3" % wid) else 0,
                  "acc": a, "sp": sp})
if missing: print("NO ACCENT", missing)

# ---------- kana spotting: up to three new hiragana per lesson, met inside its words ----------
seen = set(); byid = {w["id"]: w for w in WORDS}
for l in LESSONS:
    sp = []
    for wid in l["words"]:
        for c in byid[wid]["he"]:
            if c in KANA and c not in seen and c not in sp and len(sp) < 3: sp.append(c)
    seen.update(sp); l["spot"] = sp

# ---------- icons (Tabler, MIT) ----------
D = "/home/claude/heb/icons/package/icons/outline/"
PIC = {}
for w in W:
    spec = w[7]
    if spec.startswith("T:"): PIC[w[0]] = spec; continue
    for name in spec.split("|") + ["circle"]:
        f = D + name + ".svg"
        if os.path.exists(f):
            s = open(f).read(); s = re.sub(r"^.*?<svg[^>]*>", "", s, flags=re.S); s = s.replace("</svg>", "")
            s = re.sub(r'<path stroke="none" d="M0 0h24v24H0z" fill="none"\s*/>', "", s).strip()
            PIC[w[0]] = re.sub(r"\s+", " ", s)
            if name == "circle" and spec != "circle": print("ICON FALLBACK", w[0], spec)
            break

# ---------- pitch pairs: same sounds, different melody (all checked by measuring the pitch) ----------
PITCH = [[["p_hashi_c","箸","HAshi","chopsticks"],["p_hashi_b","橋","haSHI","bridge"]],
         [["p_ame_r","雨","Ame","rain"],["p_ame_c","飴","aME","candy"]],
         [["p_ima_n","今","Ima","now"],["p_ima_l","居間","iMA","living room"]],
         [["p_asa_m","朝","Asa","morning"],["p_asa_h","麻","aSA","hemp"]],
         [["p_aki_a","秋","Aki","autumn"],["p_aki_v","空き","aKI","an empty space"]]]
# ---------- credits ----------
CREDITS = {"Fukujinzuke": "Fukujinzuke (Lingua Libre, CC BY 4.0)", "葵心": "葵心 (Lingua Libre, CC0)", "Zsrtrgh": "Zsrtrgh (Lingua Libre, CC BY-SA 4.0)"}

os.makedirs(R + "site", exist_ok=True)
PACK = json.load(open(R + "data/pack.json")) if os.path.exists(R + "data/pack.json") else {}
open(R + "site/data.js", "w").write("window.WORDS=" + json.dumps(WORDS, ensure_ascii=False) + ";\nwindow.CREDITS=" + json.dumps(CREDITS, ensure_ascii=False) + ";\nwindow.PACK=" + json.dumps(PACK) + ";\n")
open(R + "site/icons.js", "w").write("window.PIC=" + json.dumps(PIC, ensure_ascii=False) + ";\n")
open(R + "site/lessons.js", "w").write("// Lessons follow Zev bar-Lev's Sheltered Initiation Language Learning, the method Alana Shuster teaches, applied to Japanese.\nwindow.UNITS=" + json.dumps(UNITS, ensure_ascii=False) + ";\nwindow.LESSONS=" + json.dumps(LESSONS, ensure_ascii=False) + ";\n")
open(R + "site/letters.js", "w").write("window.LETTERS=" + json.dumps(KANA_LIST := [dict(ch=k, **v) for k, v in KANA.items()], ensure_ascii=False) + ";\nwindow.ROOTS=[];window.STROKES=" + open(R + "data/strokes.json").read() + ";\nwindow.PITCH=" + json.dumps(PITCH, ensure_ascii=False) + ";\nwindow.LEN=" + json.dumps(LEN, ensure_ascii=False) + ";\nwindow.KANJI=" + json.dumps(KANJI, ensure_ascii=False) + ";\nwindow.COMBOS=" + json.dumps(COMBOS, ensure_ascii=False) + ";\n")
print(len(WORDS), "words,", len(LESSONS), "lessons,", len(PIC), "icons,", sum(w["a"] for w in WORDS), "with audio")
for w in WORDS[:12]: print(w["id"], w["tr"], w["acc"])
