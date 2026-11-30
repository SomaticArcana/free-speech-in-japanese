import json,sys,os,subprocess,numpy as np
def load(f):
    b=subprocess.run(['ffmpeg','-v','error','-i',f,'-f','f32le','-ac','1','-ar','16000','-'],capture_output=True).stdout
    return np.frombuffer(b,np.float32)
from faster_whisper import WhisperModel
sys.path.insert(0,'scripts');from words import W;from kana_jp import K
m=WhisperModel("medium",device="cpu",compute_type="int8")
exp={w[0]:(w[1],w[2],w[3]) for w in W};K46=[k[0] for k in K]
out={}
for f in sorted(os.listdir('audio')):
    n=f[:-4];segs,_=m.transcribe(load('audio/'+f),language="ja",beam_size=5,vad_filter=False,initial_prompt=None)
    txt="".join(s.text for s in segs).strip();out[n]=txt
    e=exp.get(n) or (K46[int(n[1:])],"",K[int(n[1:])][1])
    print(n,"|",e[0],e[1],"|",txt,flush=True)
json.dump(out,open('data/asr.json','w'),ensure_ascii=False)
