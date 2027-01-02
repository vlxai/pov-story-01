# -*- coding: utf-8 -*-
import asyncio, json, os, subprocess, sys
import edge_tts

OUT = os.path.join(os.path.dirname(__file__), "out")
os.makedirs(OUT, exist_ok=True)

# (id, role, voice, rate, text_for_tts, caption)
LINES = [
 ("L01","narrator","ar-SA-HamedNeural","-4%","في ليلة من ليالي كانون، وقفت أمام باب بيت أمك.","في ليلة من ليالي كانون، وقفت أمام باب بيت أمك."),
 ("L02","narrator","ar-SA-HamedNeural","-4%","طرقت الباب.","طرقت الباب."),
 ("L03","mom","ar-IQ-RanaNeural","-6%","منو؟","منو؟"),
 ("L04","you","ar-IQ-BasselNeural","-2%","أنا… ماشي. أشوفك بكرة، إن شاء الله.","أنا… ماشي. أشوفك بكرة، إن شاء الله."),
 ("L05","mom","ar-IQ-RanaNeural","-10%","بكرة.","بكرة."),
 ("L06","narrator","ar-SA-HamedNeural","-6%","ولم تفتح الباب.","ولم تفتح الباب."),
 ("L07","narrator","ar-SA-HamedNeural","-4%","لماذا؟","لماذا؟"),
 ("L08","narrator","ar-SA-HamedNeural","-4%","لأنك قلت بكرة، للمرة المائة.","لأنك قلت «بكرة» للمرة المائة."),
 ("L09","narrator","ar-SA-HamedNeural","-6%","وهذه قصتك.","وهذه قصتك."),
 ("L10","narrator","ar-SA-HamedNeural","-4%","قبل أربعة أشهر، في بازار الموصل القديم، مدّ لك أبو يوسف دفتراً. مائة ورقة.","قبل أربعة أشهر، في بازار الموصل القديم، مدّ لك أبو يوسف دفتراً… مائة ورقة."),
 ("L11","narrator","ar-SA-HamedNeural","-4%","كل مرة تقول بكرة، تنحرق ورقة.","كل مرة تقول «بكرة»… تنحرق ورقة."),
]
FALLBACK = {"ar-SA-HamedNeural":["ar-EG-ShakirNeural","ar-SA-HamedNeural"],
            "ar-IQ-RanaNeural":["ar-SA-ZariyahNeural","ar-EG-SalmaNeural"],
            "ar-IQ-BasselNeural":["ar-SA-HamedNeural"]}

async def synth(line_id, voice, rate, text, path):
    last = None
    for v in [voice]+FALLBACK.get(voice,[]):
        try:
            c = edge_tts.Communicate(text, v, rate=rate)
            await c.save(path)
            if os.path.getsize(path) > 1500:
                return v
        except Exception as e:
            last = e
    raise RuntimeError(f"{line_id}: {last}")

def dur(path):
    out = subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",path]).decode().strip()
    return float(out)

async def main():
    man=[]
    for lid, role, voice, rate, tts, cap in LINES:
        p = os.path.join(OUT, f"{lid}.mp3")
        used = await synth(lid, voice, rate, tts, p)
        d = dur(p)
        man.append(dict(id=lid, role=role, voice=used, rate=rate, text=tts, caption=cap, dur=round(d,3), file=f"{lid}.mp3"))
        print(lid, used, d, flush=True)
    json.dump(man, open(os.path.join(OUT,"manifest.json"),"w",encoding="utf-8"), ensure_ascii=False, indent=1)
    total = sum(m["dur"] for m in man)
    print("TOTAL", round(total,2))
    open(os.path.join(OUT,"durations.txt"),"w").write("\n".join(f"{m['id']} {m['dur']}" for m in man))

asyncio.run(main())
