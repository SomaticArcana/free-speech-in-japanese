"""Plain website build: no Claude account needed, installable (manifest + service worker), works offline after first visit."""
import os,shutil,json,hashlib
from PIL import Image
S='/home/claude/jp/site/';D='/home/claude/jp/web/'
os.makedirs(D+'media/stage',exist_ok=True);os.makedirs(D+'fonts',exist_ok=True)
files=['data.js','fsrs.js','icons.js','lessons.js','letters.js','media/pack.mp3','media/logo.webp','media/logo-s.webp','media/badges.webp','fonts/jpk.woff2','fonts/NotoSansCJK-OFL.txt']+['media/stage/'+f for f in sorted(os.listdir(S+'media/stage'))]
if os.path.exists(S+'media/pack2.mp3'): files.append('media/pack2.mp3')
elif os.path.exists(D+'media/pack2.mp3'): os.remove(D+'media/pack2.mp3')
for f in files: shutil.copyfile(S+f,D+f)
t=open(S+'index.html').read()
def rep(a,b):
    global t
    assert a in t,a[:60];t=t.replace(a,b)
rep('</head>','<link rel="manifest" href="manifest.webmanifest"><meta name="theme-color" content="#f7f6f2"><link rel="apple-touch-icon" href="icon-180.png"><link rel="icon" href="icon-192.png"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Free Speech">\n<script>if("serviceWorker" in navigator)addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));</script>\n</head>')
rep('"Your progress is saved on this device. Open it signed in to Claude and it follows you everywhere."','"Your progress is saved on this device. To move it to another device, use Save a backup file in Settings."')
rep('It needs an internet connection the first time each day to load the recordings.','After the first visit it also works without an internet connection.')
open(D+'index.html','w').write(t)
logo=Image.open('/home/claude/jp/site/media/logo.webp').convert('RGBA');c=logo.crop(logo.getbbox())
for n in (512,192,180):
    bg=Image.new('RGBA',(n,n),(247,246,242,255));s=int(n*0.66);l=c.copy();l.thumbnail((s,s),Image.LANCZOS);bg.alpha_composite(l,((n-l.size[0])//2,(n-l.size[1])//2));bg.convert('RGB').save(D+'icon-%d.png'%n)
json.dump({"name":"Free Speech in Japanese","short_name":"Free Speech","description":"Speak-first Japanese, in the method Alana Shuster teaches for Hebrew.","start_url":"./","scope":"./","display":"standalone","background_color":"#f7f6f2","theme_color":"#f7f6f2","icons":[{"src":"icon-192.png","sizes":"192x192","type":"image/png","purpose":"any maskable"},{"src":"icon-512.png","sizes":"512x512","type":"image/png","purpose":"any maskable"}]},open(D+'manifest.webmanifest','w'),indent=1)
allf=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png']+files
h=hashlib.sha1(b''.join(open(D+(f if f!='./' else 'index.html'),'rb').read() for f in allf)).hexdigest()[:10]
open(D+'sw.js','w').write('''const C="fsj-%s";const F=%s;
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)));});
'''%(h,json.dumps(allf)))
open(D+'.nojekyll','w').write('')
print(sorted(os.listdir(D)),round(sum(os.path.getsize(os.path.join(r,f)) for r,_,fs in os.walk(D) for f in fs)/1e6,2),'MB')
