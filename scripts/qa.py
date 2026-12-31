#!/usr/bin/env python3
# -*- coding: utf-8 -*-
import json, os, re, subprocess, sys

os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
F = "out/final.mp4"
if not os.path.exists(F):
    print("no final file"); sys.exit(1)
timing = json.load(open("out/timing.json", encoding="utf-8"))
pr = subprocess.run(["ffprobe", "-v", "error", "-show_streams", "-show_format", "-of", "json", F],
                    capture_output=True, text=True, check=True)
p = json.loads(pr.stdout)
dur = float(p["format"]["duration"])
vol = subprocess.run(["ffmpeg", "-hide_banner", "-i", F, "-af", "volumedetect", "-f", "null", "-"], capture_output=True, text=True)
mv = re.search(r"mean_volume: ([-\d.]+) dB", vol.stderr)
xv = re.search(r"max_volume: ([-\d.]+) dB", vol.stderr)
ln = subprocess.run(["ffmpeg", "-hide_banner", "-i", F, "-af", "loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"],
                    capture_output=True, text=True)
im = re.search(r'"input_i"\s*:\s*"([-\d.]+)"', ln.stderr)
v = [s for s in p["streams"] if s["codec_type"] == "video"][0]
a = [s for s in p["streams"] if s["codec_type"] == "audio"]
M = {
    "duration_s": round(dur, 2), "duration_min": round(dur / 60, 2),
    "timing_total_s": round(timing["total_ms"] / 1000, 2),
    "duration_diff_s": round(abs(dur - timing["total_ms"] / 1000), 2),
    "frames": int(v.get("nb_frames", 0)) if v.get("nb_frames") else None,
    "video": {"codec": v.get("codec_name"), "w": v.get("width"), "h": v.get("height"), "fps": v.get("r_frame_rate"), "pix_fmt": v.get("pix_fmt")},
    "audio": [{"codec": s.get("codec_name"), "rate": s.get("sample_rate"), "ch": s.get("channels")} for s in a],
    "mean_volume_db": float(mv.group(1)) if mv else None,
    "max_volume_db": float(xv.group(1)) if xv else None,
    "integrated_lufs": float(im.group(1)) if im else None,
    "size_mb": round(os.path.getsize(F) / 1e6, 2),
}
json.dump(M, open("out/qa_metrics.json", "w", encoding="utf-8"), ensure_ascii=False, indent=2)
print(json.dumps(M, ensure_ascii=False, indent=2))
