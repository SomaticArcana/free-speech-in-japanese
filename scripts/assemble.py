"""Build site/index.html from the source parts. Run from the project root: python3 scripts/assemble.py"""
import os
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
S=R+('source/' if os.path.exists(R+'source/template.html') else '')
t=open(S+'template.html').read()
t=t.replace('%%CSS%%',open(S+'part_css.css').read()).replace('%%LETTERS%%',open(S+'part_letters.js').read()).replace('%%JP%%',open(S+'part_jp.js').read()).replace('%%TUTOR%%',open(S+'part_tutor.js').read()).replace('%%GCSS%%',open(S+'part_games.css').read()).replace('%%GAMES%%',open(S+'part_ll.js').read()+'\n'+open(S+'part_games.js').read())
out=R+('app/' if os.path.exists(R+'app') else 'site/')+'index.html'
open(out,'w').write(t); print('wrote',out,len(t),'bytes')
