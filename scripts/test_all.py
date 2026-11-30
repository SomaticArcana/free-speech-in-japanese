"""Smoke and regression tests for Hebrew Flight School. Run: python3 scripts/test_all.py (needs the site served on :8765)."""
import asyncio,json,sys
from playwright.async_api import async_playwright
import os as _os;U=_os.environ.get("URL","http://localhost:8765/index.html?nogate"); fails=[]
def ok(name,cond,extra=""):
    print(("PASS " if cond else "FAIL ")+name,extra); 
    if not cond: fails.append(name)
async def main():
    async with async_playwright() as p:
        import os;eng=os.environ.get("ENGINE","chromium")
        if eng=="chromium":
            b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--use-fake-ui-for-media-stream","--use-fake-device-for-media-stream","--autoplay-policy=no-user-gesture-required"]);pg=await b.new_page(viewport={"width":int(os.environ.get("VW","390")),"height":int(os.environ.get("VH","800"))},reduced_motion=os.environ.get("RM","no-preference"))
        elif eng=="webkit":
            b=await p.webkit.launch();ctx=await b.new_context(**p.devices["iPhone 13"]);pg=await ctx.new_page()
        else:
            b=await p.firefox.launch();pg=await b.new_page(viewport={"width":int(os.environ.get("VW","390")),"height":int(os.environ.get("VH","800"))},reduced_motion=os.environ.get("RM","no-preference"))
        print("engine:",eng,b.version); errs=[]
        pg.on("pageerror",lambda e: errs.append(str(e)))
        await pg.goto(U); await pg.wait_for_timeout(1200)
        n=await pg.evaluate("LESSONS.length")
        bad=[]
        for i in range(1,n+1):
            await pg.goto(U+"#lesson-%d"%i); await pg.wait_for_timeout(90)
            tx=await pg.inner_text("body")
            if "undefined" in tx or "[object" in tx or "Step 4" not in tx or await pg.locator(".wcard").count()<5: bad.append(i)
        ok("all %d lessons render"%n,not bad,str(bad))
        for v in ["lessons","words","letters","roots","read","forms","method"]:
            await pg.goto(U+"#"+v); await pg.wait_for_timeout(300)
            w=await pg.evaluate("[document.documentElement.scrollWidth,innerWidth]"); ok("no sideways scroll: "+v,w[0]<=w[1],str(w))
        ok("lesson data: every word and sample has audio",await pg.evaluate("LESSONS.every(l=>[...l.words,...l.sample].every(id=>W[id]&&W[id].a))"))
        ok("no word taught twice",await pg.evaluate("(()=>{const a=LESSONS.flatMap(l=>l.words);return new Set(a).size===a.length})()"))
        ok("audio clip decodes",await pg.evaluate("srcFor('te').then(u=>!!u)"))
        pl=await pg.evaluate("srcFor('te').then(u=>new Promise(res=>{const a=new Audio(u);a.muted=true;a.onplaying=()=>res('playing');a.onerror=()=>res('error '+(a.error&&a.error.code));a.play().catch(e=>res('rejected '+e.name));setTimeout(()=>res('timeout'),4000);}))")
        ok("a clip actually plays",pl=="playing",pl)
        ok("FSRS library loaded",await pg.evaluate("!!window.FSRSLIB&&(mkSched(),!!sched)"))
        r=await pg.evaluate("""()=>{S.cards={};grade('te',true,3);const first=S.cards.te.d-today();const seed=id=>{S.cards[id]={b:2,d:today(),n:today()-3}};['te','basar','pri','lekhem'].forEach(seed);grade('te',true,3);const a=S.cards.te.d-today();grade('basar',true,4);const e=S.cards.basar.d-today();grade('pri',true,2);const hd=S.cards.pri.d-today();grade('lekhem',false,1);const ag=S.cards.lekhem.d-today();S.cards.mayim={b:2,d:today(),n:today()-3};
          S.cards.ken={b:3,d:today(),n:today()-9};grade('ken',true,3);const mig=S.cards.ken.d-today();return {first:first,good:a,easy:e,hard:hd,again:ag,migrated:mig,log:S.log[today()],recall:recallNow(S.cards.te)}}""")
        ok("FSRS intervals ordered again<=hard<=good<=easy",r["again"]<=r["hard"]<=r["good"]<=r["easy"] and r["again"]<=1,json.dumps(r))
        ok("old box card migrates and moves forward",r["migrated"]>=4,str(r["migrated"]))
        ok("a new word always returns next day",r["first"]==1)
        ok("flight log counts answers",r["log"]>=6)
        m=await pg.evaluate("""()=>{const a={saved:10,start:5,cards:{x:{b:3,d:9,u:100}},lessons:{0:{s1:1,done:1}},letters:{a:1},log:{1:5}},b={saved:20,start:7,cards:{x:{b:1,d:3,u:40},z:{b:2,d:4,u:60}},lessons:{0:{s2:1}},letters:{b:1},log:{1:2,2:3}};const m=merge(a,b);return [m.start,m.cards.x.b,Object.keys(m.cards).length,m.lessons[0].s1&&m.lessons[0].s2,m.log[1],m.log[2]]}""")
        ok("progress merge keeps both sides",m==[5,3,2,1,5,3],str(m))
        await pg.goto(U+"#lesson-1"); await pg.wait_for_timeout(300); await pg.click('button:has-text("Start the drill")'); await pg.wait_for_timeout(4600)
        ok("4-second timer auto-reveals",await pg.locator('button:has-text("in time")').count()==1)
        await pg.click('button:has-text("End")')
        await pg.goto(U+"#words"); await pg.wait_for_timeout(400)
        ok("scheduler panel shows",await pg.locator('text=How the scheduler sees you').count()==1 and await pg.locator('text=Shakiest words right now').count()==1)
        await pg.click('button:has-text("I have 5 min")'); await pg.wait_for_timeout(300); ok("timed session starts","5-MINUTE SESSION" in (await pg.inner_text("body")).upper()); 
        await pg.goto(U+"#lessons"); await pg.wait_for_timeout(300); ok("flight log shows",await pg.locator('text=Practice log').count()>=1)
        await pg.goto(U+"#read"); await pg.wait_for_timeout(300); ok("reading reveal locked",await pg.locator("#rev").is_disabled())
        await pg.goto(U+"#method"); await pg.wait_for_timeout(5200)
        dg=await pg.evaluate("JSON.stringify({pack:DG.pack&&DG.pack.ok,play:DG.play,store:DG.store,fsrs:DG.fsrs,errs:DG.errs.length})"); ok("self-inspection reports",'"pack":true' in dg and '"play":"ok"' in dg and '"errs":0' in dg,dg)
        ok("self-inspection card shows",await pg.locator('text=Device check').count()>=1)
        if len(sys.argv)>1: await pg.locator('.card:has-text("Device check")').first.screenshot(path=sys.argv[1].replace('.png','_insp.png'))
        ok("no JavaScript errors",not errs,str(errs[:3]))
        if len(sys.argv)>1:
            await pg.goto(U+"#words"); await pg.wait_for_timeout(400); await pg.screenshot(path=sys.argv[1],full_page=True)
            await pg.goto(U+"#lessons"); await pg.wait_for_timeout(400); await pg.locator('.card:has-text("Practice log")').first.screenshot(path=sys.argv[1].replace('.png','_log.png'))
        await b.close()
asyncio.run(main()); print("\n%d failed"%len(fails)); sys.exit(1 if fails else 0)
