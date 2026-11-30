"""Turn the staged Lingua Libre recordings into audio/*.mp3 and one pack file with byte offsets.
Only loudness and silence at the ends are changed; the voice itself is untouched."""
import json, os, re, subprocess, sys
R = "/home/claude/jp/"; IN = "/mnt/user-data/uploads/HebrewAudio/jp/l1/"
os.makedirs(R + "audio", exist_ok=True); os.makedirs(R + "site/media", exist_ok=True)
names = sorted(f[:-4] for f in os.listdir(IN) if f.endswith(".wav"))
report = {}
for n in names:
    inp = IN + n + ".wav"; out = R + "audio/%s.mp3" % n
    trim = "silenceremove=start_periods=1:start_threshold=-55dB:start_silence=0.08,areverse,silenceremove=start_periods=1:start_threshold=-55dB:start_silence=0.15,areverse"
    r = subprocess.run(["ffmpeg", "-hide_banner", "-i", inp, "-af", trim + ",volumedetect", "-f", "null", "-"], capture_output=True, text=True).stderr
    mx = float(re.search(r"max_volume: (-?[\d.]+) dB", r).group(1)); gain = min(14.0, -1.5 - mx)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", inp, "-af", trim + ",volume=%.2fdB,apad=pad_dur=0.06" % gain, "-ac", "1", "-ar", "44100", "-c:a", "libmp3lame", "-b:a", "96k", out], check=True)
    d = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", out], capture_output=True, text=True).stdout)
    report[n] = round(d, 2)
idx = {}; buf = b""
for n in names:
    b = open(R + "audio/%s.mp3" % n, "rb").read(); idx[n] = [len(buf), len(b)]; buf += b
open(R + "site/media/pack.mp3", "wb").write(buf)
json.dump(idx, open(R + "data/pack.json", "w"))
short = {k: v for k, v in report.items() if v < 0.35}; long_ = {k: v for k, v in report.items() if v > 2.5}
print(len(idx), "clips,", round(len(buf) / 1e6, 2), "MB; very short:", short, "very long:", long_)
