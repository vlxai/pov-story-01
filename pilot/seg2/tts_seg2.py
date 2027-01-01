#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Segment 2 voice: edge-tts per phrase with per-phrase prosody (rate/pitch),
word-level timing, merged 48k mono wav, SRT, loudness report, ASR check and
the list of Arabic voices edge-tts offers (to compare options)."""
import asyncio, json, os, re, subprocess, sys, wave, difflib
import numpy as np
import edge_tts

HERE = os.path.dirname(os.path.abspath(__file__))
SR = 48000

cfg = json.load(open(os.path.join(HERE, "script.json"), encoding="utf-8"))
phrases = cfg["phrases"]
voices = cfg["voices"]


def ff(src, dst):
    subprocess.run(["ffmpeg", "-y", "-hide_banner", "-loglevel", "error", "-i", src,
                    "-ar", str(SR), "-ac", "1", "-c:a", "pcm_s16le", dst], check=True)


async def synth(ph, out_mp3):
    v = dict(voices[ph["speaker"]])
    v.update({k: ph[k] for k in ("voice", "rate", "pitch") if k in ph})
    comm = edge_tts.Communicate(ph["text"], v["voice"], rate=v.get("rate", "+0%"),
                                pitch=v.get("pitch", "+0Hz"), boundary="WordBoundary")
    words = []
    with open(out_mp3, "wb") as f:
        async for ch in comm.stream():
            if ch["type"] == "audio":
                f.write(ch["data"])
            elif ch["type"] == "WordBoundary":
                words.append({"w": ch["text"], "start": ch["offset"] / 1e7,
                              "end": (ch["offset"] + ch["duration"]) / 1e7})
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
    tmp = os.path.join(HERE, "_tmp")
    os.makedirs(tmp, exist_ok=True)
    parts = []
    for ph in phrases:
        mp3 = os.path.join(tmp, ph["id"] + ".mp3")
        wav = os.path.join(tmp, ph["id"] + ".wav")
        words = await synth(ph, mp3)
        ff(mp3, wav)
        sr, a = read_wav(wav)
        a, off = trim(a, sr)
        words = [{"w": x["w"], "start": max(0.0, x["start"] - off), "end": max(0.05, x["end"] - off)}
                 for x in words]
        parts.append((ph, words, a))
        print(ph["id"], ph["speaker"], round(len(a) / sr, 2), "s", len(words), "words", flush=True)

    t = float(cfg.get("lead", 0.5))
    tail = float(cfg.get("tail", 0.8))
    total_est = t + sum(len(a) / SR for _, _, a in parts) + sum(p.get("gap", 0.25) for p, _, _ in parts) + tail
    buf = np.zeros(int(round(total_est * SR)) + SR, dtype=np.float32)
    out_phrases = []
    for i, (ph, words, a) in enumerate(parts):
        start = t
        end = start + len(a) / SR
        s0 = int(round(start * SR))
        buf[s0:s0 + len(a)] += a.astype(np.float32)
        w2 = [{"w": x["w"], "start": round(start + x["start"], 3),
               "end": round(start + min(x["end"], len(a) / SR), 3)} for x in words]
        out_phrases.append({"id": ph["id"], "speaker": ph["speaker"], "text": ph["text"],
                            "start": round(start, 3), "end": round(end, 3),
                            "rate": ph.get("rate"), "pitch": ph.get("pitch"), "words": w2})
        t = end + float(ph.get("gap", 0.25))
    total = t - float(phrases[-1].get("gap", 0.25)) + tail
    n = int(round(total * SR))
    buf = buf[:n]
    buf = np.clip(buf, -32000, 32000).astype(np.int16)
    raw_wav = os.path.join(HERE, "voice_raw.wav")
    with wave.open(raw_wav, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes(buf.tobytes())

    r = subprocess.run(["ffmpeg", "-hide_banner", "-i", raw_wav, "-af", "ebur128=peak=true",
                        "-f", "null", "-"], capture_output=True, text=True)
    loud = re.findall(r"I:\s*(-?[\d.]+)\s*LUFS", r.stderr)[-1] if "LUFS" in r.stderr else "?"

    voice_mp3 = os.path.join(HERE, "voice.mp3")
    subprocess.run(["ffmpeg", "-y", "-hide_banner", "-loglevel", "error", "-i", raw_wav,
                    "-af", "loudnorm=I=-16:TP=-1.5:LRA=11", "-ar", str(SR), "-ac", "2",
                    "-c:a", "libmp3lame", "-b:a", "192k", voice_mp3], check=True)

    nwords = sum(len(p["words"]) for p in out_phrases)
    speech_s = sum(p["end"] - p["start"] for p in out_phrases)
    wpm = nwords / speech_s * 60 if speech_s else 0
    timing = {"voice_engine": "edge-tts", "voices": voices, "lead": cfg.get("lead", 0.5),
              "total": round(total, 3), "phrases": out_phrases,
              "stats": {"words": nwords, "speech_s": round(speech_s, 2),
                        "wpm_speaking": round(wpm, 1), "voice_lufs": loud}}
    json.dump(timing, open(os.path.join(HERE, "voice_timing.json"), "w", encoding="utf-8"),
              ensure_ascii=False, indent=1)

    def ts(x):
        x = max(0, int(round(x * 1000)))
        return f"{x//3600000:02d}:{(x%3600000)//60000:02d}:{(x%60000)//1000:02d},{x%1000:03d}"
    with open(os.path.join(HERE, "seg2.srt"), "w", encoding="utf-8") as f:
        for i, p in enumerate(out_phrases, 1):
            f.write(f"{i}\n{ts(p['start'])} --> {ts(p['end'])}\n{p['text']}\n\n")

    try:
        allv = await edge_tts.list_voices()
        ar = [v for v in allv["Voices"] if v["Locale"].startswith("ar-")]
        with open(os.path.join(HERE, "voices_ar.txt"), "w", encoding="utf-8") as f:
            for v in sorted(ar, key=lambda x: x["ShortName"]):
                f.write(f"{v['ShortName']:28s} {v['Gender']:6s} {v.get('VoiceTag', {}).get('VoicePersonalities', '')}\n")
        print("arabic voices:", len(ar))
    except Exception as e:
        print("voice list failed", e)

    try:
        from faster_whisper import WhisperModel
        model = WhisperModel("small", device="cpu", compute_type="int8")
        segs, _ = model.transcribe(raw_wav, language="ar", beam_size=5)
        heard = " ".join(s.text.strip() for s in segs)
        with open(os.path.join(HERE, "asr.txt"), "w", encoding="utf-8") as f:
            f.write(heard + "\n")

        def norm(s):
            s = re.sub(r"[\u064B-\u0652\u0640]", "", s)
            s = re.sub(r"[إأآا]", "ا", s)
            s = re.sub(r"ى", "ي", s)
            s = re.sub(r"ة", "ه", s)
            s = re.sub(r"[^\w\s]", " ", s)
            return [w for w in s.split() if w]

        ref = norm(" ".join(p["text"] for p in out_phrases))
        hyp = norm(heard)
        sm = difflib.SequenceMatcher(a=ref, b=hyp)
        errs = []
        for tag, i1, i2, j1, j2 in sm.get_opcodes():
            if tag != "equal":
                errs.append((tag, " ".join(ref[i1:i2]), " ".join(hyp[j1:j2])))
        wer = 1 - sm.ratio()
        with open(os.path.join(HERE, "asr_report.txt"), "w", encoding="utf-8") as f:
            f.write(f"words_ref={len(ref)} words_hyp={len(hyp)} diff_ratio={wer:.3f}\n")
            for e in errs:
                f.write(f"{e[0]}: REF[{e[1]}] HYP[{e[2]}]\n")
        print("ASR diff", round(wer, 3), "replacements", len(errs))
    except Exception as e:
        print("ASR failed:", repr(e)[:300])

    print("TOTAL", round(total, 2), "s", "wpm", round(wpm, 1), "voice_lufs", loud, flush=True)


asyncio.run(main())
