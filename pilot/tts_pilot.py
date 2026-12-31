#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Generate the 30s pilot voice track with edge-tts, per-speaker cast,
word-level timings, a merged 48k wav and an SRT. Trims silence per phrase."""
import asyncio, json, os, subprocess, wave
import numpy as np
import edge_tts

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PILOT = os.path.join(ROOT, "pilot")
SR = 48000

cfg = json.load(open(os.path.join(PILOT, "script.json"), encoding="utf-8"))
phrases = cfg["phrases"]
voices = cfg["voices"]


def ff(src, dst):
    subprocess.run(["ffmpeg", "-y", "-hide_banner", "-loglevel", "error", "-i", src,
                    "-ar", str(SR), "-ac", "1", "-c:a", "pcm_s16le", dst], check=True)


async def synth(ph, out_mp3):
    v = voices[ph["speaker"]]
    comm = edge_tts.Communicate(ph["text"], v["voice"], rate=v.get("rate", "+0%"),
                                pitch=v.get("pitch", "+0Hz"), boundary="WordBoundary")
    words = []
    with open(out_mp3, "wb") as f:
        async for ch in comm.stream():
            if ch["type"] == "audio":
                f.write(ch["data"])
            elif ch["type"] == "WordBoundary":
                words.append({"w": ch["text"], "start": ch["offset"] / 1e7, "end": (ch["offset"] + ch["duration"]) / 1e7})
    return words


def read_wav(path):
    with wave.open(path, "rb") as w:
        assert w.getsampwidth() == 2 and w.getnchannels() == 1
        sr = w.getframerate()
        a = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16)
    return sr, a


def trim(a, sr):
    idx = np.where(np.abs(a.astype(np.int32)) > 500)[0]
    if len(idx) == 0:
        return a, 0.0
    s = max(0, idx[0] - int(0.03 * sr))
    e = min(len(a), idx[-1] + int(0.06 * sr))
    return a[s:e], s / sr


async def main():
    tmp = os.path.join(PILOT, "_tmp")
    os.makedirs(tmp, exist_ok=True)
    parts = []
    for ph in phrases:
        mp3 = os.path.join(tmp, ph["id"] + ".mp3")
        wav = os.path.join(tmp, ph["id"] + ".wav")
        words = await synth(ph, mp3)
        ff(mp3, wav)
        sr, a = read_wav(wav)
        a, off = trim(a, sr)
        words = [{"w": x["w"], "start": max(0.0, x["start"] - off), "end": max(0.05, x["end"] - off)} for x in words]
        parts.append((ph, words, a))
        print(ph["id"], ph["speaker"], round(len(a) / sr, 2), "s", len(words), "words", flush=True)

    t = float(cfg.get("lead", 0.5))
    total_est = t + sum(len(a) / SR for _, _, a in parts) + sum(p.get("gap", 0.25) for p, _, _ in parts) + cfg.get("tail", 0.8)
    buf = np.zeros(int(round(total_est * SR)) + SR, dtype=np.float32)
    out_phrases = []
    for i, (ph, words, a) in enumerate(parts):
        start = t
        end = start + len(a) / SR
        s0 = int(round(start * SR))
        buf[s0:s0 + len(a)] += a.astype(np.float32)
        w2 = [{"w": x["w"], "start": round(start + x["start"], 3), "end": round(start + min(x["end"], len(a) / SR), 3)} for x in words]
        out_phrases.append({"id": ph["id"], "speaker": ph["speaker"], "text": ph["text"],
                            "start": round(start, 3), "end": round(end, 3), "words": w2})
        t = end + float(ph.get("gap", 0.25))
    total = t - float(phrases[-1].get("gap", 0.25)) + float(cfg.get("tail", 0.8))
    n = int(round(total * SR))
    buf = buf[:n]
    buf = np.clip(buf, -32000, 32000).astype(np.int16)
    raw_wav = os.path.join(PILOT, "voice_raw.wav")
    with wave.open(raw_wav, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(buf.tobytes())
    out_mp3 = os.path.join(PILOT, "voice.mp3")
    subprocess.run(["ffmpeg", "-y", "-hide_banner", "-loglevel", "error", "-i", raw_wav,
                    "-af", "loudnorm=I=-16:TP=-1.5:LRA=11", "-ar", str(SR), "-ac", "2",
                    "-c:a", "libmp3lame", "-b:a", "192k", out_mp3], check=True)
    timing = {"voice_engine": "edge-tts", "voices": voices, "lead": cfg.get("lead", 0.5),
              "total": round(total, 3), "phrases": out_phrases}
    json.dump(timing, open(os.path.join(PILOT, "voice_timing.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)

    def ts(x):
        x = max(0, int(round(x * 1000)))
        return f"{x//3600000:02d}:{(x%3600000)//60000:02d}:{(x%60000)//1000:02d},{x%1000:03d}"
    with open(os.path.join(PILOT, "pilot.srt"), "w", encoding="utf-8") as f:
        for i, p in enumerate(out_phrases, 1):
            f.write(f"{i}\n{ts(p['start'])} --> {ts(p['end'])}\n{p['text']}\n\n")
    print("TOTAL", round(total, 2), "s", flush=True)


asyncio.run(main())
