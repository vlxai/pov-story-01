import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate} from 'remotion';
import {
  C, Defs, Street, WallBg, Person, Thing, GateDoor, ShopBg, PhonePhoto, Ledger, SpreadMap, clamp01,
} from './art';
import {Camera, Fade, Vignette, Bubble, ChalkText, RuleCard, TitleCard, Tag} from './ui';

export type SP = {dur: number; ph: number[]};
const A = (ph: number[], i: number) => (i < ph.length ? ph[i] : ph[ph.length - 1] || 0);
const rm = (f: number, a: number, b: number, from = 0, to = 1) =>
  interpolate(f, [a, b], [from, to], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

const Frame: React.FC<{dur: number; cam: any; svg: React.ReactNode; html?: React.ReactNode}> = ({dur, cam, svg, html}) => (
  <AbsoluteFill style={{backgroundColor: '#05030f', overflow: 'hidden'}}>
    <Camera dur={dur} keys={cam}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, display: 'block'}}>
        <Defs />
        {svg}
      </svg>
      {html}
    </Camera>
    <Fade dur={dur} />
    <Vignette />
  </AbsoluteFill>
);

const Desk: React.FC<{y?: number}> = ({y = 820}) => (
  <g>
    <rect x={-200} y={y} width={2320} height={40} fill="#4a3626" stroke={C.ink} strokeWidth={12} />
    <rect x={-200} y={y + 40} width={2320} height={300} fill="#221819" />
  </g>
);

/* S01 — the charger photo */
export const S01: React.FC<SP> = ({dur, ph}) => {
  const f = useCurrentFrame();
  return (
    <Frame dur={dur} cam={[[0, 1.02, 0, 0], [0.5, 1.06, -30, 10], [1, 1.12, -70, 20]]}
      svg={<g>
        <WallBg warm={0.25} />
        <Person kind="you" x={360} y={940} s={1.15} mood="worried" arm="out" frame={f} />
        <PhonePhoto x={1250} y={520} s={1.0} frame={f} />
      </g>}
      html={<>
        <Tag x={120} y={110} at={0} text="١٠:٠٠ مساءً" color="#cfc4f2" size={36} />
        <ChalkText x={300} y={120} w={960} at={A(ph, 2)} text="مَن حفر الاسم؟" size={78} color="#ffc46b" />
        <Bubble x={140} y={250} w={720} at={A(ph, 3)} name="سجاد" text="والله ما أدري… أول ما فتحته الصبح، لقيته هيج." kind="talk" />
      </>} />
  );
};

/* S02 — the pen */
export const S02: React.FC<SP> = ({dur, ph}) => {
  const f = useCurrentFrame();
  return (
    <Frame dur={dur} cam={[[0, 1.0, 0, 0], [0.5, 1.05, 20, 10], [1, 1.1, 0, 20]]}
      svg={<g>
        <WallBg warm={0.15} />
        <Desk y={760} />
        <Person kind="friend" x={1420} y={900} s={1.05} flip mood="calm" frame={f} />
        <Person kind="you" x={380} y={900} s={1.05} mood="worried" frame={f} />
        <Thing kind="pen" x={920} y={520} s={1.6} rot={-14} glow={0.5} frame={f} showName={rm(f, A(ph, 2), A(ph, 2) + 14)} />
      </g>}
      html={<>
        <Tag x={120} y={110} at={0} text="يمكن مزحة؟" color="#cfc4f2" size={38} />
        <Bubble x={130} y={150} w={560} at={A(ph, 3)} name="أنت" text="عمر، شنو هذا؟" kind="talk" />
        <Bubble x={1110} y={150} w={560} at={A(ph, 4)} name="عمر" text="والله مو أنا." kind="talk" />
      </>} />
  );
};

/* S03 — the tea glass (waiting at the window) */
export const S03: React.FC<SP> = ({dur, ph}) => {
  const f = useCurrentFrame();
  const show = rm(f, A(ph, 3), A(ph, 3) + 16);
  return (
    <Frame dur={dur} cam={[[0, 1.04, 40, 0], [0.5, 1.05, 10, 0], [1, 1.12, -40, 10]]}
      svg={<g>
        <WallBg warm={0.35} />
        {/* window frame we watch from */}
        <rect x={-40} y={150} width={520} height={640} fill="#0b0820" stroke={C.ink} strokeWidth={18} />
        <rect x={-20} y={170} width={480} height={600} fill="#150f36" />
        <Person kind="you" x={210} y={800} s={0.9} mood="worried" frame={f} opacity={0.55} />
        <Person kind="umm" x={1300} y={920} s={1.08} arm="out" mood="calm" frame={f} />
        <Thing kind="glass" x={1300} y={610} s={1.1} glow={show * 0.5} showName={show} frame={f} />
      </g>}
      html={<>
        <Tag x={100} y={100} at={0} text="كاسة شاي" color="#cfc4f2" size={38} />
        <Bubble x={170} y={120} w={680} at={A(ph, 4)} name="أم صباح" text="شوف، اسم حسن على الكاسة!" kind="talk" />
      </>} />
  );
};

/* S04 — scraping, returning, sticker */
export const S04: React.FC<SP> = ({dur, ph}) => {
  const f = useCurrentFrame();
  const p1 = A(ph, 1), p2 = A(ph, 2);
  const vanish = rm(f, 20, 70, 1, 0);
  const showName = f < p1 ? vanish : f < p2 ? rm(f, p1, p1 + 14) : rm(f, p1, p1 + 14);
  const sticker = f >= p2;
  const knifeX = rm(f, 10, 60, -160, 160);
  return (
    <Frame dur={dur} cam={[[0, 1.04, 0, 0], [0.5, 1.08, 0, 10], [1, 1.12, -20, 20]]}
      svg={<g>
        <WallBg warm={0.3} />
        <Desk y={780} />
        <Thing kind="glass" x={960} y={520} s={1.9} glow={0.4} showName={sticker ? 0 : showName} frame={f} />
        {sticker && <g>
          <rect x={820} y={470} width={280} height={110} rx={14} fill="#efe2c0" stroke={C.ink} strokeWidth={10} transform="rotate(-4 960 525)" />
        </g>}
        {f < 80 && <g transform={`translate(${960 + knifeX},470) rotate(-30)`}>
          <rect x={-90} y={-16} width={190} height={30} rx={10} fill="#c9ccd6" stroke={C.ink} strokeWidth={10} />
          <rect x={-140} y={-20} width={60} height={38} rx={10} fill="#2a2238" stroke={C.ink} strokeWidth={8} />
        </g>}
      </g>}
      html={<>
        <Tag x={120} y={110} at={10} text="كشطته بالسكين…" color="#cfc4f2" size={36} />
        <Tag x={120} y={200} at={p1} text="رجع، أوضح من أول مرة" color="#86ccff" size={42} />
        {sticker ? <ChalkText x={820} y={480} w={280} at={p2} text="حسن" size={62} color="#c0562a" /> : null}
        <Tag x={1180} y={110} at={p2} text="حتى على اللزقة" color="#ffc46b" size={40} />
      </>} />
  );
};

/* S05 — the return rule */
export const S05: React.FC<SP> = ({dur, ph}) => {
  const f = useCurrentFrame();
  const p2 = A(ph, 2), p3 = A(ph, 3), p4 = A(ph, 4), p5 = A(ph, 5);
  const gx = f < p2 ? 1090 : f < p3 ? rm(f, p2, p2 + 22, 1090, 700) : rm(f, p3, p3 + 22, 700, 1090);
  const show = f < p2 + 6 ? 1 : f < p3 + 6 ? 0 : rm(f, p3 + 6, p3 + 18);
  return (
    <Frame dur={dur} cam={[[0, 1.02, 0, 0], [0.5, 1.04, 0, 10], [1, 1.0, 0, 0]]}
      svg={<g>
        <WallBg warm={0.2} />
        <Person kind="you" x={540} y={920} s={1.05} mood="calm" frame={f} />
        <Person kind="umm" x={1340} y={920} s={1.02} flip mood="calm" frame={f} />
        <Thing kind="glass" x={gx} y={560} s={1.15} glow={show * 0.5} showName={show} frame={f} />
      </g>}
      html={<>
        <Bubble x={130} y={100} w={640} at={A(ph, 1)} name="أنت" text="ممكن ترجّعين الكاسة؟" kind="talk" />
        <RuleCard x={80} y={250} w={1100} at={p4} num="١" text="كل شي تعطيه أحد… اسمك ينطبع عليه" />
        <RuleCard x={80} y={430} w={1100} at={p5} num="٢" text="الاسم يروح فقط إذا رجع الغرض لإيدك" color="#9dffc7" />
      </>} />
  );
};

/* S06 — the list */
export const S06: React.FC<SP> = ({dur, ph}) => {
  const f = useCurrentFrame();
  const p1 = A(ph, 1), p2 = A(ph, 2), p3 = A(ph, 3);
  const items = [
    {k: 'jacket', x: 560, y: 500, s: 1.05},
    {k: 'book', x: 1000, y: 480, s: 0.95},
    {k: 'headphones', x: 1420, y: 520, s: 0.95},
  ];
  return (
    <Frame dur={dur} cam={[[0, 1.03, 30, 0], [0.5, 1.02, 0, 0], [1, 1.06, -30, 0]]}
      svg={<g>
        <WallBg warm={0.2} />
        {items.map((it, i) => {
          const t = p2 + i * 16;
          const show = 1 - rm(f, t, t + 18);
          return <Thing key={i} kind={it.k} x={it.x} y={it.y} s={it.s} glow={show * 0.45} showName={show} frame={f} />;
        })}
      </g>}
      html={<>
        <Tag x={120} y={110} at={0} text="شكد غرض أعطيت بحياتك؟" color="#cfc4f2" size={40} />
        <Tag x={520} y={850} at={p1} text="جاكيت علي" color="#ffe2a6" size={34} />
        <Tag x={960} y={850} at={p1 + 8} text="كتاب حسنين" color="#ffe2a6" size={34} />
        <Tag x={1340} y={850} at={p1 + 16} text="سماعات بنت خالتك" color="#ffe2a6" size={34} />
        <Tag x={560} y={230} at={p3} text="الحل: رجّع كل شي" color="#9dffc7" size={48} />
      </>} />
  );
};

/* S07 — the envelope (cliffhanger 1) */
export const S07: React.FC<SP> = ({dur, ph}) => {
  const f = useCurrentFrame();
  const p3 = A(ph, 3), p4 = A(ph, 4);
  return (
    <Frame dur={dur} cam={[[0, 1.02, 0, 0], [0.6, 1.1, 0, 30], [1, 1.2, 0, 70]]}
      svg={<g>
        <WallBg warm={0.12} />
        <Desk y={760} />
        <Person kind="you" x={1600} y={900} s={1.05} flip mood="worried" frame={f} />
        <Thing kind="envelope" x={900} y={520} s={1.55} rot={-4} glow={0.55} showName={rm(f, A(ph, 2), A(ph, 2) + 14)} frame={f} />
      </g>}
      html={<>
        <Tag x={120} y={110} at={0} text="طاولة المطبخ… بالليل" color="#cfc4f2" size={36} />
        <ChalkText x={300} y={120} w={1300} at={p3} text="الظرف ما خرج من إيدك…" size={62} color="#f3ecdb" />
        <ChalkText x={260} y={200} w={1400} at={p4} text="فمن وين طلع الاسم؟" size={86} color="#ffc46b" />
      </>} />
  );
};

/* S08 — mother's answer */
export const S08: React.FC<SP> = ({dur, ph}) => {
  const f = useCurrentFrame();
  const p2 = A(ph, 2), p3 = A(ph, 3), p5 = A(ph, 5);
  return (
    <Frame dur={dur} cam={[[0, 1.02, 0, 0], [0.5, 1.05, -20, 0], [1, 1.08, -40, 0]]}
      svg={<g>
        <WallBg warm={0.7} />
        <Person kind="mother" x={520} y={920} s={1.05} arm="out" mood="worried" frame={f} />
        <Person kind="you" x={1400} y={920} s={1.05} flip mood="worried" frame={f} />
        <Thing kind="envelope" x={960} y={560} s={1.0} rot={4} glow={0.35} frame={f} />
      </g>}
      html={<>
        <Bubble x={110} y={110} w={860} at={p2} out={p3 - 2} name="أمك" text="هذا الظرف؟ عطيته أم صباح أمس، حطيت فيه وصفة الدوا." kind="talk" />
        <Bubble x={1130} y={140} w={640} at={p3} out={p5 - 2} name="أنت" text="شلون؟ أنا أعطيتك إياه قبل شهر." kind="talk" />
        <ChalkText x={460} y={860} w={1000} at={p5} text="يعني الاسم… يمشي" size={64} color="#86ccff" />
      </>} />
  );
};

/* S09 — the date bag spreads the name */
export const S09: React.FC<SP> = ({dur, ph}) => {
  const f = useCurrentFrame();
  const p = rm(f, A(ph, 1), A(ph, 4) + 20);
  return (
    <Frame dur={dur} cam={[[0, 1.0, 0, 0], [0.5, 1.05, -30, 0], [1, 1.08, 30, 0]]}
      svg={<g>
        <SpreadMap p={p} frame={f} />
      </g>}
      html={<>
        <Tag x={120} y={100} at={0} text="كيس تمر" color="#ffe2a6" size={38} />
        <Tag x={120} y={180} at={A(ph, 1)} text="رغيف… كاسة… حلاوة" color="#ffe2a6" size={38} />
        <Tag x={1180} y={100} at={A(ph, 3)} text="أي واحد يستلم منك → كل شي يعطيه" color="#86ccff" size={36} />
        <Tag x={620} y={940} at={A(ph, 4)} text="بقعة حبر تمشي بالزقاق" color="#ffc46b" size={42} />
      </>} />
  );
};

/* S10 — mother stops, the neighbour knocks */
export const S10: React.FC<SP> = ({dur, ph}) => {
  const f = useCurrentFrame();
  const p1 = A(ph, 1), p4 = A(ph, 4), p6 = A(ph, 6);
  return (
    <Frame dur={dur} cam={[[0, 1.02, 0, 0], [0.5, 1.05, -20, 10], [1, 1.1, -60, 20]]}
      svg={<g>
        <WallBg warm={0.55} />
        <Person kind="mother" x={420} y={920} s={1.0} mood="worried" frame={f} />
        <Person kind="you" x={760} y={930} s={1.02} flip mood="worried" frame={f} />
        <Person kind="kid" x={1300} y={920} s={1.35} arm="out" mood="calm" frame={f} />
        <Thing kind="bread" x={1300} y={600} s={0.8} glow={rm(f, p6, p6 + 10) * 0.5} showName={rm(f, p6, p6 + 10)} frame={f} />
      </g>}
      html={<>
        <Bubble x={110} y={110} w={760} at={p1} out={A(ph, 2) - 2} name="أمك" text="شنو هذا الكلام؟ الناس راح تحسبنا بخلا." kind="talk" />
        <Bubble x={980} y={120} w={560} at={p4} out={p6 - 2} name="ولد أم صباح" text="هذا من أمي، من عشانا." kind="talk" />
        <Tag x={1030} y={330} at={p6} text="وعلى الرغيف: حسن" color="#ffc46b" size={46} />
      </>} />
  );
};

/* S11 — Abu Safaa and the old law */
export const S11: React.FC<SP> = ({dur, ph}) => {
  const f = useCurrentFrame();
  const p4 = A(ph, 4), p5 = A(ph, 5);
  return (
    <Frame dur={dur} cam={[[0, 1.02, 20, 0], [0.5, 1.05, 0, 0], [1, 1.0, 0, 10]]}
      svg={<g>
        <ShopBg frame={f} signText="الاسم على الشي، ضمان" />
        <Person kind="abu" x={1350} y={880} s={1.05} mood="calm" frame={f} />
        <Person kind="you" x={430} y={900} s={1.05} mood="worried" frame={f} />
        <Thing kind="paper" x={900} y={640} s={0.85} rot={-4} showName={rm(f, p4, p4 + 12)} glow={rm(f, p4, p4 + 12) * 0.3} frame={f} />
      </g>}
      html={<>
        <Tag x={120} y={110} at={0} text="دكانة أبو صفاء" color="#cfc4f2" size={38} />
        <Bubble x={960} y={120} w={620} at={p5} name="أبو صفاء" text="هذا حساب." kind="talk" />
      </>} />
  );
};

/* S12 — the bill grows */
export const S12: React.FC<SP> = ({dur, ph}) => {
  const f = useCurrentFrame();
  const p2 = A(ph, 2), p3 = A(ph, 3), p4 = A(ph, 4);
  return (
    <Frame dur={dur} cam={[[0, 1.0, 0, 0], [0.5, 1.04, -30, 10], [1, 1.08, 40, 10]]}
      svg={<g>
        <ShopBg frame={f} signText="" />
        <Thing kind="paper" x={380} y={620} s={0.8} rot={-8} showName={1} frame={f} />
        <Thing kind="paper" x={520} y={680} s={0.7} rot={6} showName={1} frame={f} />
        <Thing kind="box" x={980} y={620} s={0.8} glow={rm(f, p2, p2 + 12) * 0.35} showName={rm(f, p2, p2 + 12)} stamp frame={f} />
        <Thing kind="box" x={1500} y={620} s={0.75} glow={rm(f, p3, p3 + 12) * 0.35} showName={rm(f, p3, p3 + 12)} stamp frame={f} />
        {f > p4 - 4 && <g opacity={rm(f, p4 - 4, p4 + 10)}>
          <GateDoor x={1560} y={900} s={0.42} glow={0.4} frame={f} />
        </g>}
      </g>}
      html={<>
        <Tag x={120} y={110} at={0} text="الحساب" color="#ffb0a0" size={44} />
        <Tag x={300} y={220} at={A(ph, 1)} text="دفعت" color="#cfc4f2" size={36} />
        <Tag x={820} y={250} at={p2} text="كيس سماد… كفر سيارة… باب دكانة" color="#ffe2a6" size={38} />
        <Tag x={300} y={330} at={p4} text="من شاحن… لباب" color="#ffc46b" size={52} />
      </>} />
  );
};

/* S13 — Zainab and the school */
export const S13: React.FC<SP> = ({dur, ph}) => {
  const f = useCurrentFrame();
  const p1 = A(ph, 1), p2 = A(ph, 2), p3 = A(ph, 3), p4 = A(ph, 4), p5 = A(ph, 5);
  return (
    <Frame dur={dur} cam={[[0, 1.04, 40, 0], [0.5, 1.06, 0, 0], [1, 1.1, -50, 10]]}
      svg={<g>
        <WallBg warm={0.45} />
        <rect x={-200} y={150} width={2320} height={420} fill="#2a2158" opacity={0.35} />
        <Person kind="zainab" x={840} y={920} s={1.5} mood="sad" tear={rm(f, 0, 30)} frame={f} />
        {[[1180, 900, 0.95], [1400, 910, 0.9], [1600, 920, 0.86]].map(([x, y, s], i) => (
          <Person key={i} kind="kid" x={x} y={y} s={s} flip mood="calm" frame={f + i * 7} />
        ))}
        {[0, 1, 2].map((i) => (
          <Thing key={i} kind="pencil" x={420 + i * 40} y={560 + i * 50} s={0.6} rot={-20 + i * 25}
            showName={rm(f, p3 + i * 6, p3 + 14 + i * 6)} glow={0} frame={f} />
        ))}
        <Thing kind="pencil" x={900} y={600} s={0.7} rot={12} showName={rm(f, p2, p2 + 12)} frame={f} />
      </g>}
      html={<>
        <Bubble x={1080} y={110} w={560} at={p1} out={p3 - 2} name="البنات" text="أخوج اسمه على كل شي!" kind="talk" />
        <Bubble x={110} y={110} w={560} at={p4} out={p5 - 2} name="أنت" text="زينب، وقفي!" kind="shout" />
        <Bubble x={330} y={220} w={720} at={p5} name="زينب" text="إنت اللي تعطيني كل شي!" kind="shout" />
      </>} />
  );
};

/* S14 — the stamp at Abu Safaa's */
export const S14: React.FC<SP> = ({dur, ph}) => {
  const f = useCurrentFrame();
  const p2 = A(ph, 2), p4 = A(ph, 4), p5 = A(ph, 5);
  const stampY = 500 + Math.abs(Math.sin(f * 0.22)) * 60;
  return (
    <Frame dur={dur} cam={[[0, 1.03, -30, 0], [0.5, 1.05, 0, 0], [1, 1.09, 40, 10]]}
      svg={<g>
        <ShopBg frame={f} signText="" />
        <Person kind="abu" x={1380} y={880} s={1.05} mood="happy" frame={f} />
        {[[470, 600, 0.6], [820, 640, 0.66]].map(([x, y, s], i) => (
          <Thing key={i} kind="box" x={x} y={y} s={s} stamp showName={rm(f, p2 + i * 10, p2 + 14 + i * 10)} frame={f} />
        ))}
        <g transform={`translate(1220,${stampY})`}>
          <rect x={-40} y={0} width={80} height={30} rx={6} fill="#7a1f1f" stroke={C.ink} strokeWidth={8} />
          <rect x={-14} y={-70} width={28} height={70} rx={8} fill="#4a3324" stroke={C.ink} strokeWidth={8} />
          <circle cx={0} cy={-78} r={22} fill="#4a3324" stroke={C.ink} strokeWidth={8} />
        </g>
        {[[300, 860, 0.74], [600, 870, 0.78], [900, 870, 0.8]].map(([x, y, s], i) => (
          <Person key={i} kind="neighbor" x={x} y={y} s={s} mood="calm" frame={f + i * 9} opacity={0.9} />
        ))}
      </g>}
      html={<>
        <Tag x={120} y={110} at={0} text="طابور على زيت ودقيق" color="#cfc4f2" size={38} />
        <Tag x={1100} y={110} at={A(ph, 1)} text="«على اسم حسن… والباقي بعدين»" color="#ffe2a6" size={34} />
        <Tag x={420} y={250} at={p4} text="يطبع… مو يحفر" color="#ffb0a0" size={44} />
        <ChalkText x={380} y={860} w={1160} at={p5} text="اسمك… صار عملة" size={80} color="#ffc46b" />
      </>} />
  );
};

/* S15 — confronting Abu Safaa */
export const S15: React.FC<SP> = ({dur, ph}) => {
  const f = useCurrentFrame();
  const p1 = A(ph, 1), p2 = A(ph, 2), p3 = A(ph, 3), p4 = A(ph, 4);
  return (
    <Frame dur={dur} cam={[[0, 1.02, 0, 0], [0.5, 1.05, 30, 0], [1, 1.08, 60, 0]]}
      svg={<g>
        <ShopBg frame={f} signText="" />
        <Person kind="you" x={520} y={920} s={1.08} mood="determined" frame={f} />
        <Person kind="abu" x={1380} y={900} s={1.08} flip mood="happy" arm="out" frame={f} />
        <g transform="translate(1180,640) rotate(-20)">
          <rect x={-40} y={0} width={80} height={30} rx={6} fill="#7a1f1f" stroke={C.ink} strokeWidth={8} />
          <rect x={-14} y={-70} width={28} height={70} rx={8} fill="#4a3324" stroke={C.ink} strokeWidth={8} />
          <circle cx={0} cy={-78} r={22} fill="#4a3324" stroke={C.ink} strokeWidth={8} />
        </g>
      </g>}
      html={<>
        <Bubble x={100} y={100} w={860} at={p1} out={p2 - 2} name="أبو صفاء" text="شنو خايف؟ اسمك صار ضمان، وأنا اللي أبيع على اسمك." kind="talk" />
        <Bubble x={1080} y={140} w={640} at={p2} out={p3 - 2} name="أنت" text="أنا ما أعطيتك لا رغيف ولا دوا." kind="talk" />
        <Bubble x={100} y={100} w={660} at={p3} out={p4 - 2} name="أبو صفاء" text="ومين قال إني أكتبه؟ أنا أطبع." kind="talk" />
        <ChalkText x={100} y={840} w={1100} at={p4} text="للاسم قانون… وللاسم مزوّرين" size={60} color="#ffc46b" />
      </>} />
  );
};

/* S16 — the forged name doesn't erase (cliffhanger 2) */
export const S16: React.FC<SP> = ({dur, ph}) => {
  const f = useCurrentFrame();
  const p1 = A(ph, 1), p2 = A(ph, 2), p3 = A(ph, 3), p4 = A(ph, 4), p5 = A(ph, 5);
  const ring = 0.5 + 0.5 * Math.sin(f * 0.2);
  return (
    <Frame dur={dur} cam={[[0, 1.03, 0, 0], [0.5, 1.08, 0, 10], [1, 1.12, 0, 20]]}
      svg={<g>
        <WallBg warm={0.2} />
        <Desk y={780} />
        <Person kind="you" x={420} y={940} s={1.08} mood="worried" arm="out" frame={f} />
        <Thing kind="box" x={1080} y={520} s={1.15} stamp showName={1} glow={0.4} frame={f} />
        {f > p1 && f < p4 && <circle cx={1080} cy={520} r={230 + ring * 40} fill="none" stroke="#86ccff" strokeWidth={8} opacity={0.25 + 0.35 * ring} />}
      </g>}
      html={<>
        <Tag x={120} y={110} at={p1} text="ينذوب؟" color="#86ccff" size={42} />
        <Tag x={120} y={110} at={p2} out={p3} text="ما ذاب." color="#ff9b8a" size={50} />
        <Tag x={120} y={110} at={p3} out={p4} text="ولا مرة ثانية…" color="#cfc4f2" size={40} />
        <ChalkText x={160} y={800} w={1500} at={p4} text="الحقيقي يرجع… والمزوّر ما ينمحي" size={64} color="#ffc46b" />
      </>} />
  );
};

/* S17 — collecting what he truly gave */
export const S17: React.FC<SP> = ({dur, ph}) => {
  const f = useCurrentFrame();
  const p1 = A(ph, 1), p2 = A(ph, 2), p3 = A(ph, 3);
  const faded = rm(f, p1, p2 + 20);
  const items = [
    {k: 'jacket', x: 380, y: 520, s: 0.9}, {k: 'book', x: 760, y: 500, s: 0.85},
    {k: 'headphones', x: 1140, y: 520, s: 0.85}, {k: 'bread', x: 1500, y: 520, s: 0.7},
  ];
  return (
    <Frame dur={dur} cam={[[0, 1.02, 0, 0], [0.5, 1.04, -20, 0], [1, 1.06, 10, 0]]}
      svg={<g>
        <WallBg warm={0.2} />
        {items.map((it, i) => (
          <Thing key={i} kind={it.k} x={it.x} y={it.y} s={it.s} showName={1 - faded} glow={(1 - faded) * 0.4} frame={f} />
        ))}
      </g>}
      html={<>
        <Tag x={120} y={110} at={0} text="كل شي أعطيته بيدي" color="#cfc4f2" size={38} />
        <div style={{position: 'absolute', left: 660, top: 150, direction: 'rtl', opacity: rm(f, p2, p2 + 12)}}>
          <div style={{fontFamily: '"Noto Kufi Arabic",sans-serif', fontWeight: 900, fontSize: 150, color: '#ffc46b'}}>٢٢<span style={{color: '#6b628f'}}> / ٣٠</span></div>
        </div>
        <Tag x={620} y={880} at={p3} text="وبقيت ثلاثة" color="#ff9b8a" size={52} />
      </>} />
  );
};

/* S18 — the inhaler */
export const S18: React.FC<SP> = ({dur, ph}) => {
  const f = useCurrentFrame();
  const p3 = A(ph, 3), p4 = A(ph, 4), p5 = A(ph, 5);
  return (
    <Frame dur={dur} cam={[[0, 1.03, 20, 0], [0.5, 1.06, 60, 10], [1, 1.14, 120, 20]]}
      svg={<g>
        <WallBg warm={0.3} />
        <Person kind="you" x={440} y={930} s={1.06} mood="worried" frame={f} />
        <Person kind="umm" x={1300} y={920} s={1.08} flip arm="out" mood="worried" frame={f} />
        <Person kind="kid" x={1600} y={935} s={1.2} flip mood="worried" frame={f} opacity={0.95} />
        <Thing kind="inhaler" x={1050} y={560} s={1.15} glow={0.4} showName={1} frame={f} />
      </g>}
      html={<>
        <Bubble x={110} y={110} w={820} at={p3} out={p4 - 2} name="أم صباح" text="ابني ياخذه بالليل. الجو بارد، وما عنده غيره." kind="talk" />
        <Bubble x={1000} y={130} w={720} at={p4} name="أنت" text="لازم يرجع… إذا ما رجع، اسمي ما يرجعلي." kind="whisper" />
        <Tag x={620} y={930} at={p5} text="سكتوا…" color="#cfc4f2" size={42} />
      </>} />
  );
};

/* S19 — the blank signature */
export const S19: React.FC<SP> = ({dur, ph}) => {
  const f = useCurrentFrame();
  const p1 = A(ph, 1), p2 = A(ph, 2), p3 = A(ph, 3), p4 = A(ph, 4), p5 = A(ph, 5), p6 = A(ph, 6);
  const penX = rm(f, p1, p3 + 20, 820, 1020);
  return (
    <Frame dur={dur} cam={[[0, 1.03, 60, 0], [0.5, 1.06, 40, 10], [1, 1.12, 60, 20]]}
      svg={<g>
        <WallBg warm={0.5} />
        <Desk y={760} />
        <Person kind="you" x={380} y={940} s={1.05} mood="worried" arm="out" frame={f} />
        <Person kind="clerk" x={1560} y={900} s={1.05} flip mood="calm" frame={f} />
        <Thing kind="paper" x={960} y={480} s={1.15} rot={-2} blank showName={0} frame={f} />
        <g transform={`translate(${penX},330) rotate(28)`}>
          <rect x={-90} y={-16} width={180} height={32} rx={14} fill="#2f6fd0" stroke={C.ink} strokeWidth={10} />
          <path d="M 90 -12 L 120 0 L 90 12 Z" fill="#d9d2bd" stroke={C.ink} strokeWidth={8} />
        </g>
      </g>}
      html={<>
        <Tag x={120} y={110} at={0} text="ورقة التسجيل" color="#cfc4f2" size={38} />
        <Tag x={1000} y={880} at={p2} text="الورقة بيضة" color="#ff9b8a" size={46} />
        <Bubble x={1050} y={60} w={520} at={p4} out={p5 - 2} name="الموظف" text="اسمك منو؟" kind="talk" />
        <Bubble x={110} y={120} w={460} at={p5} out={p6 - 2} name="أنت" text="حسن." kind="talk" />
        <Bubble x={1050} y={60} w={620} at={p5 + 12} name="الموظف" text="أنا ما أشوف شي." kind="talk" />
        <ChalkText x={380} y={870} w={1160} at={p6} text="الاسم بدا يكمل برّه" size={66} color="#ffc46b" />
      </>} />
  );
};

/* S20 — Haj Abboud's old ledger */
export const S20: React.FC<SP> = ({dur, ph}) => {
  const f = useCurrentFrame();
  const p1 = A(ph, 1), p2 = A(ph, 2), p3 = A(ph, 3), p4 = A(ph, 4), p5 = A(ph, 5);
  return (
    <Frame dur={dur} cam={[[0, 1.02, 0, 0], [0.5, 1.05, 20, 0], [1, 1.08, -20, 10]]}
      svg={<g>
        <WallBg warm={0.2} />
        <Desk y={800} />
        <Person kind="haj" x={1440} y={900} s={1.05} flip mood="calm" arm="out" frame={f} />
        <Person kind="you" x={330} y={930} s={1.05} mood="worried" frame={f} />
        <Ledger x={880} y={520} s={1.05} frame={f} />
      </g>}
      html={<>
        <ChalkText x={560} y={110} w={800} at={p1} text="دفتر الحارة" size={44} color="#cfc4f2" />
        <ChalkText x={620} y={250} w={680} at={p2} text="الحجية" size={84} color="#ffd98a" />
        <Bubble x={100} y={110} w={900} at={p5} name="الحاج عبود" text="اسمك على كل باب… واسمك منكسر." kind="talk" />
        <Tag x={1000} y={880} at={p3} text="كانت تعرف الثمن" color="#ffe2a6" size={36} />
      </>} />
  );
};

/* S21 — the alley gate */
export const S21: React.FC<SP> = ({dur, ph}) => {
  const f = useCurrentFrame();
  const p1 = A(ph, 1), p2 = A(ph, 2), p3 = A(ph, 3), p4 = A(ph, 4);
  const opacity = f < p3 ? 1 : f < p4 ? interpolate(f, [p3, p3 + 24], [1, 0.18], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})
    : interpolate(f, [p4, p4 + 20], [0.18, 1.15], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <Frame dur={dur} cam={[[0, 1.02, 0, 40], [0.4, 1.08, 0, 70], [0.75, 1.03, 0, 40], [1, 1.14, 0, 90]]}
      svg={<g>
        <Street frame={f} lit={0} pharm={0} lamp={0} showLamp={false} dim={0.32} />
        <GateDoor x={960} y={940} s={0.98} glow={0.4} frame={f} nameOpacity={opacity} />
        {f > p3 && f < p4 && [0, 1, 2, 3, 4, 5].map((i) => (
          <circle key={i} cx={760 + i * 80} cy={560 + Math.sin(f * 0.3 + i) * 30} r={16} fill="#bfe9ff" opacity={0.7} />
        ))}
      </g>}
      html={<>
        <Tag x={120} y={110} at={0} text="باب الزقاق" color="#cfc4f2" size={38} />
        <Tag x={120} y={200} at={p2} text="أبو صفاء نحته" color="#ffb0a0" size={38} />
        <Tag x={120} y={110} at={p3} out={p4} text="غسلته بالماي والصابون…" color="#86ccff" size={36} />
        <ChalkText x={360} y={120} w={1200} at={p4} text="أعمق من قبل" size={72} color="#ffc46b" />
      </>} />
  );
};

/* S22 — the alley turns against him */
export const S22: React.FC<SP> = ({dur, ph}) => {
  const f = useCurrentFrame();
  const p1 = A(ph, 1), p2 = A(ph, 2), p3 = A(ph, 3), p4 = A(ph, 4);
  return (
    <Frame dur={dur} cam={[[0, 1.05, -60, 0], [0.5, 1.02, 0, 0], [1, 1.0, 20, 0]]}
      svg={<g>
        <Street frame={f} lit={0} pharm={0} lamp={0} showLamp={false} dim={0.4} />
        <GateDoor x={1320} y={900} s={0.55} glow={0.35} frame={f} />
        <Person kind="abu" x={1080} y={900} s={1.0} flip arm="point" mood="shock" frame={f} />
        {[[820, 920, 0.92], [640, 930, 0.88], [460, 940, 0.86]].map(([x, y, s], i) => (
          <Person key={i} kind="neighbor" x={x} y={y} s={s} mood="worried" frame={f + i * 8} opacity={0.92} />
        ))}
        <Person kind="you" x={190} y={950} s={1.12} mood="worried" frame={f} />
      </g>}
      html={<>
        <Bubble x={820} y={110} w={900} at={p2} out={p3 - 2} name="أبو صفاء" text="هذا حسن! يريد يرجّع الاسم عنكم!" kind="shout" />
        <Tag x={1000} y={330} at={p3} text="وقفوا عند الباب… ما خلّوا أحد يلمسه" color="#cfc4f2" size={34} />
        <ChalkText x={60} y={400} w={560} at={p4} text="وصرت وحدك" size={66} color="#ff9b8a" />
      </>} />
  );
};

/* S23 — three things left */
export const S23: React.FC<SP> = ({dur, ph}) => {
  const f = useCurrentFrame();
  const p1 = A(ph, 1), p2 = A(ph, 2), p3 = A(ph, 3), p4 = A(ph, 4), p5 = A(ph, 5);
  const revealed = rm(f, p1, p2 + 30);
  return (
    <Frame dur={dur} cam={[[0, 1.02, 0, 0], [0.5, 1.04, 20, 0], [1, 1.06, 40, 0]]}
      svg={<g>
        <WallBg warm={0.25} />
        <Desk y={800} />
        <Person kind="you" x={330} y={940} s={1.05} mood="worried" arm="out" frame={f} />
        <Thing kind="paper" x={760} y={480} s={1.0} rot={-3} showName={revealed} glow={revealed * 0.4} frame={f} />
        {f > p3 - 2 && <g opacity={rm(f, p3 - 2, p3 + 10)}>
          <Thing kind="inhaler" x={1240} y={430} s={0.7} showName={1} glow={0.3} frame={f} />
          <Thing kind="bread" x={1480} y={470} s={0.55} showName={1} glow={0.3} frame={f} />
          <GateDoor x={1380} y={820} s={0.35} glow={0.3} frame={f} />
        </g>}
      </g>}
      html={<>
        <Tag x={120} y={110} at={p1} text="٢٢ غرضًا رجع…" color="#9dffc7" size={40} />
        <Tag x={120} y={200} at={p2} text="والاسم طلع… حرف حرف" color="#ffc46b" size={40} />
        <Bubble x={100} y={330} w={760} at={p3} out={p4 - 2} name="الحاج عبود" text="رجّع الثلاثة، يرجع اسمك كامل." kind="talk" />
        <Bubble x={100} y={330} w={760} at={p4} out={p5 - 2} name="أنت" text="وإذا ما رجّعتها؟" kind="talk" />
        <Bubble x={700} y={120} w={860} at={p5} name="الحاج عبود" text="الاسم يضل ناقص… وما تكدر توقّع، ولا تمشي بورقة." kind="talk" />
      </>} />
  );
};

/* S24 — the decision (cliffhanger 3) */
export const S24: React.FC<SP> = ({dur, ph}) => {
  const f = useCurrentFrame();
  const p2 = A(ph, 2), p3 = A(ph, 3), p4 = A(ph, 4), p5 = A(ph, 5);
  const atGate = f < p4 - 2;
  return (
    <Frame dur={dur} cam={atGate ? [[0, 1.02, 0, 30], [0.5, 1.08, 0, 70], [1, 1.12, 0, 90]]
      : [[0, 1.02, 0, 0], [1, 1.08, 0, 10]]}
      svg={atGate ? <g>
        <Street frame={f} lit={0} pharm={0} lamp={0} showLamp={false} dim={0.35} />
        <GateDoor x={960} y={940} s={0.95} glow={0.45} frame={f} />
        <Person kind="you" x={360} y={950} s={1.12} mood="determined" frame={f} />
        <Person kind="haj" x={1560} y={940} s={1.0} flip mood="calm" frame={f} />
      </g> : <g>
        <WallBg warm={0.45} />
        <Desk y={760} />
        <Thing kind="paper" x={960} y={470} s={1.2} rot={-2} blank showName={0} frame={f} />
        <Person kind="you" x={380} y={940} s={1.06} mood="sad" arm="out" frame={f} />
      </g>}
      html={<>
        {atGate ? <>
          <Bubble x={100} y={110} w={900} at={p2} out={p3 - 2} name="أنت" text="بخاخ الولد ما آخذه… وباب الحارة ما آنزعه." kind="talk" />
          <ChalkText x={360} y={120} w={1200} at={p3} text="هذا اسمي… يضل على اللي يحتاجونه" size={66} color="#ffc46b" />
        </> : <>
          <Tag x={120} y={110} at={p4} text="ورقة التسجيل" color="#cfc4f2" size={38} />
          <Tag x={660} y={860} at={p5} text="وكتبت: حسن… وما طلع شي" color="#ff9b8a" size={48} />
        </>}
      </>} />
  );
};

/* S25 — true vs forged */
export const S25: React.FC<SP> = ({dur, ph}) => {
  const f = useCurrentFrame();
  const p2 = A(ph, 2), p3 = A(ph, 3);
  return (
    <Frame dur={dur} cam={[[0, 1.0, 0, 0], [0.5, 1.04, -20, 0], [1, 1.06, 20, 0]]}
      svg={<g>
        <WallBg warm={0.3} />
        <Desk y={820} />
        <Thing kind="bread" x={560} y={540} s={1.0} showName={1 - rm(f, p2 + 20, p2 + 50)} glow={0.3} frame={f} />
        <Thing kind="box" x={1300} y={540} s={0.95} stamp showName={1} glow={0.3} frame={f} />
        <Person kind="umm" x={330} y={940} s={1.0} mood="calm" frame={f} opacity={0.9} />
      </g>}
      html={<>
        <Tag x={120} y={110} at={0} text="أم صباح وزعت من جديد" color="#cfc4f2" size={38} />
        <ChalkText x={330} y={260} w={460} at={p2} text="يرجع → حقيقي" size={50} color="#9dffc7" />
        <ChalkText x={1070} y={260} w={460} at={p3} text="ما يرجع → ستامب" size={50} color="#ff9b8a" />
      </>} />
  );
};

/* S26 — the shop sign comes down */
export const S26: React.FC<SP> = ({dur, ph}) => {
  const f = useCurrentFrame();
  const p1 = A(ph, 1), p2 = A(ph, 2), p3 = A(ph, 3);
  const drop = rm(f, p1, p1 + 30);
  return (
    <Frame dur={dur} cam={[[0, 1.02, 20, 0], [0.5, 1.05, 0, 0], [1, 1.04, -10, 0]]}
      svg={<g>
        <ShopBg frame={f} signText="" />
        <Person kind="haj" x={560} y={900} s={1.05} arm="out" mood="determined" frame={f} />
        <Person kind="abu" x={1520} y={900} s={1.0} flip mood="sad" frame={f} />
        {[300, 760].map((x, i) => <Person key={i} kind="neighbor" x={x} y={940} s={0.85} mood="calm" frame={f + i * 7} opacity={0.85} />)}
      </g>}
      html={<>
        <div style={{position: 'absolute', left: 150, top: 180, width: 640, height: 170, direction: 'rtl', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 1 - drop, transform: `translateY(${drop * 220}px) rotate(${drop * 12}deg)`}}>
          <span style={{fontFamily: '"Noto Kufi Arabic",sans-serif', fontWeight: 900, fontSize: 52, color: '#ffd98a'}}>الاسم على الشي، ضمان</span>
        </div>
        <ChalkText x={120} y={120} w={1600} at={p1} text="الاسم ضمان… مو عملة" size={76} color="#ffc46b" />
        <div style={{position: 'absolute', left: 150, top: 180, width: 640, height: 170, direction: 'rtl', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: rm(f, p2, p2 + 14)}}>
          <span style={{fontFamily: '"Noto Kufi Arabic",sans-serif', fontWeight: 900, fontSize: 52, color: '#9fffc7'}}>بلا أسماء، بلا حساب</span>
        </div>
        <Tag x={1180} y={130} at={p3} text="وما حد اشترى منه" color="#cfc4f2" size={36} />
      </>} />
  );
};

/* S27 — mother at the window, Zainab at school */
export const S27: React.FC<SP> = ({dur, ph}) => {
  const f = useCurrentFrame();
  const p1 = A(ph, 1), p2 = A(ph, 2), p3 = A(ph, 3), p4 = A(ph, 4), p5 = A(ph, 5);
  const home = f < p3 - 2;
  return (
    <Frame dur={dur} cam={home ? [[0, 1.02, 0, 0], [1, 1.06, -20, 0]] : [[0, 1.04, 40, 0], [1, 1.08, -40, 0]]}
      svg={home ? <g>
        <WallBg warm={0.55} />
        <rect x={1150} y={200} width={520} height={480} fill="#0e0b26" stroke={C.ink} strokeWidth={16} />
        <rect x={1180} y={230} width={460} height={420} fill="#171236" />
        <Person kind="mother" x={760} y={910} s={1.1} mood="sad" frame={f} />
        <Person kind="you" x={1560} y={930} s={1.0} flip mood="calm" frame={f} opacity={0.9} />
      </g> : <g>
        <WallBg warm={0.45} />
        <rect x={-200} y={150} width={2320} height={420} fill="#2a2158" opacity={0.35} />
        <Person kind="zainab" x={900} y={920} s={1.45} mood="calm" frame={f} />
        {[[1240, 900, 0.9], [1450, 910, 0.86]].map(([x, y, s], i) => (
          <Person key={i} kind="kid" x={x} y={y} s={s} flip mood="calm" frame={f + i * 8} />
        ))}
      </g>}
      html={<>
        {home ? <>
          <Bubble x={1060} y={110} w={560} at={p1} out={p2 - 2} name="أمك" text="أنا اللي بديت؟" kind="talk" />
          <Bubble x={110} y={120} w={620} at={p2} name="أنت" text="لا يمه… أنا اللي عطيتك." kind="talk" />
        </> : <>
          <Bubble x={1080} y={110} w={600} at={p4} out={p5 - 2} name="صاحباتها" text="أخوج اسمه على كل شي؟" kind="talk" />
          <Bubble x={110} y={110} w={900} at={p5} name="زينب" text="اسمه على بخاخ الولد، وعلى باب الحارة. وهذا كافي." kind="talk" />
        </>}
      </>} />
  );
};

/* S28 — exam day, blank name */
export const S28: React.FC<SP> = ({dur, ph}) => {
  const f = useCurrentFrame();
  const p2 = A(ph, 2), p3 = A(ph, 3), p4 = A(ph, 4), p5 = A(ph, 5);
  return (
    <Frame dur={dur} cam={[[0, 1.02, 40, 0], [0.5, 1.05, 20, 10], [1, 1.1, -10, 20]]}
      svg={<g>
        <WallBg warm={0.5} />
        <Desk y={760} />
        <Person kind="you" x={380} y={940} s={1.06} mood="worried" frame={f} />
        <Person kind="teacher" x={1500} y={900} s={1.08} flip mood="calm" frame={f} />
        <Thing kind="paper" x={960} y={470} s={1.2} rot={-2} blank showName={0} frame={f} />
      </g>}
      html={<>
        <Tag x={120} y={110} at={0} text="ورقة الحضور" color="#cfc4f2" size={38} />
        <Tag x={700} y={860} at={A(ph, 1)} text="الطالب: فراغ" color="#ff9b8a" size={48} />
        <Bubble x={1180} y={110} w={460} at={p2} out={p3 - 2} name="المدرّس" text="اسمك؟" kind="talk" />
        <Bubble x={110} y={120} w={420} at={p3} out={p4 - 2} name="أنت" text="حسن." kind="talk" />
        <Bubble x={980} y={110} w={720} at={p4} name="المدرّس" text="الطالب بلا اسم… ما يقدر يمتحن." kind="talk" />
      </>} />
  );
};

/* S29 — the alley's paper */
export const S29: React.FC<SP> = ({dur, ph}) => {
  const f = useCurrentFrame();
  const p1 = A(ph, 1), p2 = A(ph, 2), p3 = A(ph, 3), p4 = A(ph, 4), p5 = A(ph, 5);
  return (
    <Frame dur={dur} cam={[[0, 1.02, -20, 0], [0.5, 1.05, 0, 0], [1, 1.06, 30, 0]]}
      svg={<g>
        <WallBg warm={0.55} />
        <Desk y={760} />
        <Person kind="haj" x={620} y={910} s={1.05} arm="out" mood="calm" frame={f} />
        <Person kind="teacher" x={1560} y={900} s={1.08} flip mood="calm" arm="out" frame={f} />
        <Person kind="you" x={260} y={940} s={1.0} mood="worried" frame={f} opacity={0.9} />
        <Thing kind="paper" x={1020} y={470} s={1.05} rot={2} showName={rm(f, p2, p2 + 14)} glow={rm(f, p2, p2 + 14) * 0.4} frame={f} />
      </g>}
      html={<>
        <Tag x={120} y={110} at={0} text="ورقة من خمسة عشر بيت" color="#9dffc7" size={40} />
        <Bubble x={110} y={130} w={880} at={p3} out={p4 - 2} name="الحاج عبود" text="إذا اسمك مو بالورقة الرسمية… حطه بورقتنا." kind="talk" />
        <ChalkText x={760} y={820} w={900} at={p4} text="«الطالب حسن… اسمه عندنا»" size={56} color="#ffe2a6" />
        <Bubble x={980} y={110} w={640} at={p5} name="المدرّس" text="الطالب حسن. مسموح." kind="talk" />
      </>} />
  );
};

/* S30 — the gate becomes a signature */
export const S30: React.FC<SP> = ({dur, ph}) => {
  const f = useCurrentFrame();
  const p2 = A(ph, 2), p3 = A(ph, 3);
  return (
    <Frame dur={dur} cam={[[0, 1.05, -40, 30], [0.5, 1.08, 0, 40], [1, 1.02, 30, 20]]}
      svg={<g>
        <Street frame={f} lit={0} pharm={0} lamp={0} showLamp={false} dim={0.35} />
        <GateDoor x={960} y={940} s={0.92} glow={0.55} frame={f} />
        {[[520, 930, 0.9], [1320, 935, 0.88], [1520, 940, 0.84]].map(([x, y, s], i) => (
          <Person key={i} kind="neighbor" x={x + Math.sin(f * 0.03 + i) * 30} y={y} s={s} mood="calm" frame={f + i * 8} opacity={0.9} />
        ))}
      </g>}
      html={<>
        <ChalkText x={300} y={110} w={1320} at={p2} text="اسمك… صار توقيع" size={70} color="#ffc46b" />
        <Tag x={560} y={210} at={p3} text="مو باب… توقيع" color="#ffe2a6" size={44} />
      </>} />
  );
};

/* S31 — the old photo (twist) */
export const S31: React.FC<SP> = ({dur, ph}) => {
  const f = useCurrentFrame();
  const p1 = A(ph, 1), p2 = A(ph, 2), p3 = A(ph, 3), p4 = A(ph, 4), p5 = A(ph, 5);
  return (
    <Frame dur={dur} cam={[[0, 1.02, 0, 0], [0.5, 1.08, 0, 40], [1, 1.16, 0, 70]]}
      svg={<g>
        <WallBg warm={0.12} />
        <Desk y={800} />
        {/* old photo */}
        <g transform="translate(980,470) rotate(-4)" opacity={rm(f, p1, p1 + 16)}>
          <rect x={-390} y={-330} width={780} height={660} rx={10} fill="#e9dcc0" stroke={C.ink} strokeWidth={14} />
          <rect x={-350} y={-290} width={700} height={580} rx={4} fill="#3a2f5c" />
          <g transform="translate(60,120) scale(0.5)">
            <GateDoor x={0} y={0} s={1.0} name="الحجية" glow={0.25} frame={f} />
          </g>
          <g transform="translate(-160,40)">
            <Person kind="mother" x={0} y={120} s={0.72} mood="calm" frame={f} />
          </g>
          <rect x={-350} y={-290} width={700} height={580} fill="#c89a4a" opacity={0.16} />
        </g>
        <Thing kind="envelope" x={300} y={700} s={0.7} rot={6} glow={0.3} frame={f} />
      </g>}
      html={<>
        <Tag x={120} y={110} at={0} text="ظرف ثانٍ… على الطاولة" color="#cfc4f2" size={38} />
        <ChalkText x={80} y={160} w={560} at={p4} text="«اللي يعطي بلا حساب، اسمه يمشي بلا حساب»" size={44} color="#ffe2a6" />
        <ChalkText x={120} y={330} w={520} at={p5} text="«مو إنت أول واحد»" size={66} color="#ffc46b" />
      </>} />
  );
};

/* S32 — the closing question */
export const S32: React.FC<SP> = ({dur, ph}) => {
  const f = useCurrentFrame();
  const p1 = A(ph, 1), p2 = A(ph, 2), p4 = A(ph, 4), p5 = A(ph, 5);
  return (
    <Frame dur={dur} cam={[[0, 1.08, -40, 20], [1, 1.0, 0, 0]]}
      svg={<g>
        <Street frame={f} lit={0} pharm={0} lamp={0} showLamp={false} dim={0.7} />
        <GateDoor x={960} y={940} s={0.88} glow={0.5} frame={f} />
        <rect x={-200} y={-200} width={2320} height={1480} fill="rgba(5,3,18,0.5)" />
        {f > p1 && <>
          <Thing kind="bread" x={300} y={300} s={0.6} showName={1} glow={0.3} frame={f} />
          <Thing kind="inhaler" x={1630} y={300} s={0.7} showName={1} glow={0.3} frame={f} />
        </>}
      </g>}
      html={<>
        <ChalkText x={160} y={470} w={1600} at={p2} text="اسمك على كل شي… وإنت ورقة بلا اسم" size={54} color="#cfc4f2" />
        <ChalkText x={160} y={560} w={1600} at={p4} text="والسؤال مو شنو صار بالاسم" size={62} color="#f3ecdb" />
        <ChalkText x={140} y={660} w={1640} at={p5} text="شنو أول شي تعطيه… وشنو آخر شي تتراجع عنه؟" size={64} color="#ffc46b" />
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 180, textAlign: 'center', opacity: rm(f, p5 + 40, p5 + 60), direction: 'rtl'}}>
          <span style={{fontFamily: '"Noto Kufi Arabic",sans-serif', fontWeight: 900, fontSize: 46, color: '#fff3d6'}}>ماذا لو؟</span>
          <span style={{fontFamily: '"Noto Naskh Arabic",serif', fontWeight: 700, fontSize: 38, color: '#cfc4f2'}}>  —  الحلقة الأولى: اسمك على كل شي</span>
        </div>
        <TitleCard at={p5 + 20} line1="ماذا لو انطبع اسمك" line2="على كل شي تعطيه؟" sub="" />
      </>} />
  );
};

export const SCENES: Record<string, React.FC<SP>> = {
  S01, S02, S03, S04, S05, S06, S07, S08, S09, S10, S11, S12, S13, S14, S15, S16,
  S17, S18, S19, S20, S21, S22, S23, S24, S25, S26, S27, S28, S29, S30, S31, S32,
};
