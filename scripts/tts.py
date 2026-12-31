#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Build the Arabic narration track and exact timing for the Remotion composition.

Reads story/phrases.json + story/scene_order.json, synthesises each phrase
(Piper ar_JO-kareem-medium, MIT engine; edge-tts fallback), measures every
phrase from the real audio, writes:
  public/narration.mp3
  src/generated/timing.json
  docs/captions.ar.srt
  docs/scenes.json  (from story/scenes.meta.json)
  out/preview_frames.txt
  out/chapters.txt
  out/qa_audio.json
"""
import json, os, re, subprocess, sys, wave, math
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
FPS = 30
SR = 48000
LEAD = 1.2
GAP = 0.40
SCENE_GAP = 0.30
TAIL = 3.2
PIPER_MODEL = os.environ.get("PIPER_MODEL", "models/ar_JO-kareem-medium.onnx")
LENGTH_SCALE = os.environ.get("LENGTH_SCALE", "1.0")
EDGE_VOICE = os.environ.get("EDGE_VOICE", "ar-IQ-BasselNeural")
PREVIEW_PER_SCENE = int(os.environ.get("PREVIEW_PER_SCENE", "2"))

AUD = "out/audio"
os.makedirs(AUD, exist_ok=True)
os.makedirs("public", exist_ok=True)
os.makedirs("src/generated", exist_ok=True)
os.makedirs("docs", exist_ok=True)

phrases = json.load(open("story/phrases.json", encoding="utf-8"))
scene_order = json.load(open("story/scene_order.json", encoding="utf-8"))


def run(cmd, **kw):
    print("+", " ".join(str(c) for c in cmd), flush=True)
    return subprocess.run(cmd, check=True, **kw)


def dur_of(p):
    r = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                        "-of", "default=nw=1:nk=1", p], capture_output=True, text=True)
    try:
        return float(r.stdout.strip())
    except Exception:
        return 0.0


ENGINE = None


VOICE = None


def get_voice():
    """Load Piper voice once (piper-tts >= 1.9: module piper_tts; older: piper)."""
    global VOICE
    if VOICE is not None:
        return VOICE
    for mod in ("piper_tts", "piper"):
        try:
            m = __import__(mod)
            if hasattr(m, "PiperVoice"):
                VOICE = m.PiperVoice.load(PIPER_MODEL)
                print("piper voice loaded via", mod, flush=True)
                return VOICE
        except Exception as e:
            print("piper load failed via", mod, repr(e)[:200], flush=True)
    return None


def _syn_config():
    Cfg = None
    for mod in ("piper_tts", "piper"):
        try:
            m = __import__(mod)
            if hasattr(m, "SynthesisConfig"):
                Cfg = m.SynthesisConfig
                break
        except Exception:
            pass
    if Cfg is None:
        return None
    for kw in ({"length_scale": float(LENGTH_SCALE), "sentence_silence": 0.1},
               {"length_scale": float(LENGTH_SCALE)}):
        try:
            return Cfg(**kw)
        except Exception:
            continue
    return None


def synth_piper(text, wav):
    v = get_voice()
    if v is None:
        return False
    cfg = _syn_config()
    try:
        with wave.open(wav, "wb") as wf:
            try:
                if cfg is not None:
                    v.synthesize_wav(text, wf, syn_config=cfg)
                else:
                    v.synthesize_wav(text, wf)
            except TypeError:
                if cfg is not None:
                    v.synthesize_wav(text, wf, cfg)
                else:
                    raise
        if os.path.exists(wav) and os.path.getsize(wav) > 1500:
            return True
    except Exception as e:
        print("piper synthesize failed:", repr(e)[:300], flush=True)
    # last resort: CLI (older piper-tts)
    cmd = ["piper", "--model", PIPER_MODEL, "--output_file", wav,
           "--length_scale", str(LENGTH_SCALE), "--sentence_silence", "0.08"]
    try:
        r = subprocess.run(cmd, input=text.encode("utf-8"), capture_output=True, timeout=180)
        if r.returncode == 0 and os.path.exists(wav) and os.path.getsize(wav) > 1500:
            return True
        print("piper CLI failed:", r.stderr.decode("utf-8", "ignore")[-200:], flush=True)
    except Exception as e:
        print("piper CLI missing:", repr(e)[:160], flush=True)
    return False


def synth_edge(text, wav):
    mp3 = wav[:-4] + ".mp3"
    run(["edge-tts", "--voice", EDGE_VOICE, "--rate=-4%", "--text", text, "--write-media", mp3])
    run(["ffmpeg", "-y", "-hide_banner", "-loglevel", "error", "-i", mp3,
         "-ar", str(SR), "-ac", "1", "-c:a", "pcm_s16le", wav])
    return os.path.exists(wav) and os.path.getsize(wav) > 1500


def synth(text, wav):
    global ENGINE
    if ENGINE in (None, "piper"):
        if synth_piper(text, wav):
            ENGINE = "piper"
            return "piper"
        if ENGINE is None:
            ENGINE = "edge"
    synth_edge(text, wav)
    return "edge"


def load_wav_mono(path):
    with wave.open(path, "rb") as w:
        ch, sw, sr, n = w.getnchannels(), w.getsampwidth(), w.getframerate(), w.getnframes()
        raw = w.readframes(n)
    if sw != 2:
        raise RuntimeError("unexpected sample width %s" % sw)
    a = np.frombuffer(raw, dtype=np.int16).astype(np.float32)
    if ch > 1:
        a = a.reshape(-1, ch).mean(axis=1)
    if sr != SR:
        m = int(round(len(a) * SR / sr))
        a = np.interp(np.linspace(0, len(a) - 1, m), np.arange(len(a)), a).astype(np.float32)
    if len(a) > 0:
        loud = np.abs(a) > 500
        idx = np.where(loud)[0]
        if len(idx) > 0:
            s0 = max(0, idx[0] - int(0.04 * SR))
            s1 = min(len(a), idx[-1] + int(0.08 * SR))
            a = a[s0:s1]
    return a.astype(np.int16)


def clean_for_tts(t):
    t = t.replace("...", "،").replace("…", "،")
    t = t.replace(" !", "!").replace(" ؟", "؟")
    return t.strip()


print("=== TTS ===", flush=True)
rng = np.random.default_rng(7)
clips = []
for i, ph in enumerate(phrases):
    wav = f"{AUD}/{ph['id']}.wav"
    used = synth(clean_for_tts(ph["text"]), wav)
    a = load_wav_mono(wav)
    clips.append(a)
    print(f"{ph['id']} {ph['scene']} {len(a)/SR:6.2f}s {used} | {ph['text'][:48]}", flush=True)

print("engine:", ENGINE, flush=True)
if ENGINE == "edge":
    print("WARNING: piper unavailable, using edge-tts fallback", flush=True)

t = LEAD
marks = []
scene_start = {}
prev_scene = None
for ph, a in zip(phrases, clips):
    if ph["scene"] != prev_scene:
        if prev_scene is not None:
            t += SCENE_GAP
        scene_start[ph["scene"]] = t
        prev_scene = ph["scene"]
    dur = len(a) / SR
    marks.append({"id": ph["id"], "scene": ph["scene"], "speaker": ph.get("speaker", "narrator"),
                  "text": ph["text"], "start": t, "end": t + dur})
    t = t + dur + GAP + float(ph.get("gap", 0))
end_speech = t - GAP
total_ms_raw = (end_speech + TAIL) * 1000.0
total_frames = int(math.ceil(total_ms_raw * FPS / 1000.0))
total_ms = total_frames / FPS * 1000.0
total_samples = int(round(total_frames / FPS * SR))

buf = np.zeros(total_samples, dtype=np.float32)
for m, a in zip(marks, clips):
    s0 = int(round(m["start"] * SR))
    s1 = min(total_samples, s0 + len(a))
    if s0 >= total_samples:
        continue
    buf[s0:s1] += a[: s1 - s0].astype(np.float32)

for k, m in enumerate(marks):
    if k % 6 == 3:
        g0 = int(round(m["end"] * SR)) + int(0.02 * SR)
        n = int(0.26 * SR)
        if g0 + n < total_samples:
            noise = rng.normal(0, 1, n).astype(np.float32)
            noise = np.convolve(noise, np.ones(30) / 30, mode="same")
            env = np.sin(np.pi * np.linspace(0, 1, n)) ** 2
            buf[g0:g0 + n] += noise * env * 260

buf = np.clip(buf, -32000, 32000).astype(np.int16)
full_wav = f"{AUD}/narration_full.wav"
with wave.open(full_wav, "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes(buf.tobytes())

run(["ffmpeg", "-y", "-hide_banner", "-loglevel", "error", "-i", full_wav,
     "-af", "loudnorm=I=-16:TP=-1.5:LRA=11",
     "-t", f"{total_ms/1000:.3f}", "-ar", str(SR), "-ac", "2",
     "-c:a", "libmp3lame", "-b:a", "192k", "public/narration.mp3"])
mp3_dur = dur_of("public/narration.mp3")
print("mp3 duration", mp3_dur, "target", total_ms / 1000.0, flush=True)


def f_of(ms):
    return int(round(ms * FPS / 1000.0))


ph_frames = []
for m in marks:
    ph_frames.append({"id": m["id"], "scene": m["scene"], "speaker": m["speaker"], "text": m["text"],
                      "start_f": f_of(m["start"] * 1000), "end_f": f_of(m["end"] * 1000),
                      "start_ms": int(round(m["start"] * 1000)), "end_ms": int(round(m["end"] * 1000))})

scene_ids = [s["id"] for s in scene_order]
scene_start_f = {sid: f_of(scene_start[sid] * 1000) for sid in scene_ids}
scene_start_f[scene_ids[0]] = 0
scenes_t = []
for i, sid in enumerate(scene_ids):
    st = scene_start_f[sid]
    en = scene_start_f[scene_ids[i + 1]] if i + 1 < len(scene_ids) else total_frames
    scenes_t.append({"id": sid, "start_f": st, "end_f": en,
                     "start_ms": int(round(st / FPS * 1000)), "end_ms": int(round(en / FPS * 1000))})

timing = {"fps": FPS, "total_frames": total_frames, "total_ms": int(round(total_ms)),
          "engine": ENGINE, "voice": PIPER_MODEL if ENGINE == "piper" else EDGE_VOICE,
          "scenes": scenes_t, "phrases": ph_frames}
json.dump(timing, open("src/generated/timing.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
json.dump(timing, open("out/timing.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)


def ts(x):
    x = max(0, int(round(x * 1000)))
    return f"{x//3600000:02d}:{(x%3600000)//60000:02d}:{(x%60000)//1000:02d},{x%1000:03d}"


def wrap(txt, width=42):
    words = txt.split()
    lines, cur = [], ""
    for w in words:
        if cur and len(cur) + 1 + len(w) > width:
            lines.append(cur); cur = w
        else:
            cur = (cur + " " + w).strip()
    if cur:
        lines.append(cur)
    if len(lines) > 2:
        mid = len(lines) // 2
        lines = [" ".join(lines[:mid]), " ".join(lines[mid:])]
    return lines


with open("docs/captions.ar.srt", "w", encoding="utf-8") as f:
    for i, m in enumerate(marks, 1):
        f.write(f"{i}\n{ts(m['start'])} --> {ts(m['end'])}\n" + "\n".join(wrap(m["text"])) + "\n\n")

meta = {}
if os.path.exists("story/scenes.meta.json"):
    for s in json.load(open("story/scenes.meta.json", encoding="utf-8")):
        meta[s["id"]] = s
out_scenes = {"title": "ماذا لو انطبع اسمك على كل شي تعطيه؟", "language": "ar",
              "timing_status": "measured", "fps": FPS, "scenes": []}
for st in scenes_t:
    sid = st["id"]
    mt = meta.get(sid, {})
    narr = " ".join(p["text"] for p in ph_frames if p["scene"] == sid)
    out_scenes["scenes"].append({
        "id": sid, "start_ms": st["start_ms"], "end_ms": st["end_ms"],
        "narration": narr, "visual": mt.get("visual", ""), "visual_key": mt.get("key", ""),
        "assets": mt.get("assets", []), "story_change": mt.get("story_change", "")})
json.dump(out_scenes, open("docs/scenes.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)

pf = []
for st in scenes_t:
    n = st["end_f"] - st["start_f"]
    for frac in ([0.28, 0.78] if PREVIEW_PER_SCENE == 2 else [0.15, 0.5, 0.85]):
        pf.append(st["start_f"] + max(1, int(n * frac)))
pf = sorted(set(min(total_frames - 1, p) for p in pf))
open("out/preview_frames.txt", "w").write(",".join(str(p) for p in pf))


def mmss(x):
    x = int(round(x))
    return f"{x//60}:{x%60:02d}"


chapters = []
for s, st in zip(scene_order, scenes_t):
    chapters.append(f"{mmss(st['start_ms']/1000)} — {s.get('chapter', s['key'])}")
open("out/chapters.txt", "w", encoding="utf-8").write("\n".join(chapters))

vol = subprocess.run(["ffmpeg", "-hide_banner", "-i", "public/narration.mp3", "-af", "volumedetect", "-f", "null", "-"],
                     capture_output=True, text=True)
mv = re.search(r"mean_volume: ([-\d.]+) dB", vol.stderr)
xv = re.search(r"max_volume: ([-\d.]+) dB", vol.stderr)
ln = subprocess.run(["ffmpeg", "-hide_banner", "-i", "public/narration.mp3", "-af",
                     "loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True)
im = re.search(r'"input_i"\s*:\s*"([-\d.]+)"', ln.stderr)
words = sum(len(re.findall(r"\S+", m["text"])) for m in marks)
qa = {"engine": ENGINE, "voice": timing["voice"], "total_duration_min": round(total_ms / 60000.0, 2),
      "total_frames": total_frames, "mp3_duration_s": round(mp3_dur, 2), "phrases": len(marks),
      "words": words, "words_per_sec": round(words / (total_ms / 1000.0), 2),
      "mean_volume_db": float(mv.group(1)) if mv else None, "max_volume_db": float(xv.group(1)) if xv else None,
      "integrated_lufs": float(im.group(1)) if im else None}
json.dump(qa, open("out/qa_audio.json", "w", encoding="utf-8"), ensure_ascii=False, indent=2)
print(json.dumps(qa, ensure_ascii=False, indent=2), flush=True)
print("DONE tts", flush=True)
