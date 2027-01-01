#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Segment 4 voice: runs the segment-2 TTS pipeline (edge-tts per phrase with
prosody, word timing, SRT, loudness and ASR) against pilot/seg4/script.json."""
import os
HERE = os.path.dirname(os.path.abspath(__file__))
src = os.path.join(HERE, "..", "seg2", "tts_seg2.py")
code = open(src, encoding="utf-8").read().replace("seg2.srt", "seg4.srt")
g = {"__name__": "__main__", "__file__": os.path.join(HERE, "tts_seg4.py")}
exec(compile(code, src, "exec"), g)
