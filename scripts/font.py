"""Subset Noto Sans CJK JP (SIL OFL) to the Japanese characters the app uses."""
import glob,re,subprocess
from fontTools.ttLib import TTCollection
F="/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc"
c=TTCollection(F);idx=[i for i,f in enumerate(c.fonts) if "JP" in f["name"].getDebugName(4)][0]
txt="".join(open(p,encoding="utf8").read() for p in glob.glob("site/*.js")+glob.glob("source/*"))
ch=sorted(set(re.findall(r"[　-ヿ㐀-鿿＀-￯]",txt)))
open("/tmp/chars.txt","w").write("".join(ch)+"ーゃゅょっ゛゜")
subprocess.run(["pyftsubset",F,"--font-number=%d"%idx,"--text-file=/tmp/chars.txt","--flavor=woff2","--output-file=site/fonts/jpk.woff2","--layout-features=*"],check=True)
import os;print(len(ch),"characters,",os.path.getsize("site/fonts/jpk.woff2")//1024,"KB, font index",idx)
