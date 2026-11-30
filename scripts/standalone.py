"""One self-contained HTML file: opens by double-click, no account, no server. Progress saves in that browser."""
import base64,re,os
S='/home/claude/jp/site/'
t=open(S+'index.html').read()
b64=lambda p:base64.b64encode(open(S+p,'rb').read()).decode()
for js in ['letters.js','data.js','lessons.js','icons.js','fsrs.js']:
    a='<script src="%s"></script>'%js;assert a in t,js
    t=t.replace(a,'<script>'+open(S+js).read().replace('</script','<\\/script')+'</script>')
def rep(a,b):
    global t
    assert a in t,a;t=t.replace(a,b)
if os.path.exists(S+'media/pack2.mp3'): rep('fetch("media/pack2.mp3")','fetch("data:audio/mpeg;base64,'+b64('media/pack2.mp3')+'")')
rep('fetch("media/pack.mp3")','fetch("data:audio/mpeg;base64,'+b64('media/pack.mp3')+'")')
rep('src:"media/logo.webp"','src:"data:image/webp;base64,'+b64('media/logo.webp')+'"')
rep('src="media/logo-s.webp"','src="data:image/webp;base64,'+b64('media/logo-s.webp')+'"')
rep('url(media/badges.webp)','url(data:image/webp;base64,'+b64('media/badges.webp')+')')
for f in sorted(os.listdir(S+'media/stage')):
    k='media/stage/'+f;u='data:image/webp;base64,'+b64(k);assert k in t,k;t=t.replace(k,u)
rep('url("fonts/jpk.woff2")','url("data:font/woff2;base64,'+b64('fonts/jpk.woff2')+'")')
open('/home/claude/jp/Free-Speech-in-Japanese.html','w').write(t);print(round(len(t)/1e6,2),'MB')
