# pov-story-01 — «ماذا لو انطبع اسمك على كل شي تعطيه؟»

الحلقة الأولى من سلسلة «ماذا لو؟» على قناة Felix على يوتيوب: 32 مشهدًا وأربعة فصول، كل فصل ينتهي بمشهد تعليق. فيديو 1080p/30fps عربي بصيغة المخاطب، مبني بالكامل بالكود:
- النص والتوقيت: `story/phrases.json` (171 عبارة، 32 مشهدًا) + `scripts/tts.py`.
- الصوت: Piper TTS عربي (`ar_JO-kareem-medium`) لكل عبارة على حدة، مع قياس المدة الفعلية ودمجها في `public/narration.mp3`.
- الرسم والمونتاج: Remotion 4 (`src/`), طبقات فيكتور أصلية مرسومة بالكود.
- الترجمة: `docs/captions.ar.srt` (مقيسة من الصوت) + طبقة كابتشن داخل الفيديو.
- الرندر: GitHub Actions (`.github/workflows/render.yml`) بصريَّين: `preview` للقطات PNG و`final` للفيديو الكامل 1080p + الصورة المصغرة.

## التشغيل
1. `Actions → render-pov-episode → Run workflow`، اختر `preview` (يفتح لقطتين لكل مشهد + الصورة المصغرة) أو `final`.
2. الملفات الناتجة تُرفع كـ Artifact باسم `pov-episode-<mode>-<run_number>`:
   - `out/final.mp4` (النسخة النهائية مع الصوت)، `out/thumbnail.jpg`، `docs/captions.ar.srt`، `docs/scenes.json`، `out/qa_metrics.json`، `out/qa_audio.json`.
3. محليًا (اختياري): `npm install && python scripts/tts.py && npx remotion studio src/index.ts`.

## المستندات
- `docs/brief.md` — الموجز والفرضيات الثلاث واختيار الفرضية.
- `docs/beats.md` — الفصول والقرائن (الزرع والعودة).
- `docs/script.ar.md` — السكربت كاملًا.
- `docs/style-guide.md` — دليل الأسلوب والألوان والشخصيات والأصول.
- `docs/rights.md` — التراخيص ونسبة كل أصل.
- `docs/scenes.json` — لوحة المشاهد بتوقيت الصوت الفعلي (`timing_status: measured`).
- `docs/captions.ar.srt` — الترجمة العربية.

## النص والسرعة
- الراوي: Piper، `length_scale=1.0`، وقفة 0.40s بين العبارات و0.30s بين المشاهد، بداية 1.2s ونهاية 3.2s.
- السرعة تُقاس من الصوت الفعلي في `scripts/tts.py`؛ لا تقدير بعدد الكلمات.

## ملاحظات
- رخصة Remotion مجانية للأفراد/الفرق سيئة 3 أشخاص؛ الاستخدام هنا فردي.
- تفاصيل تراخيص الصوت والخطوط في `docs/rights.md`.
