import React from 'react';
import {useCurrentFrame, interpolate} from 'remotion';

export const C = {
  ink: '#0a0720',
  skyTop: '#06041a',
  skyMid: '#171046',
  skyLow: '#2b1e64',
  amber: '#ffb64a',
  amberHi: '#ffe2a6',
  amberDeep: '#ff8a1f',
  teal: '#2fc2b0',
  green: '#4fe08a',
  blue: '#86ccff',
  chalk: '#f3ecdb',
  cream: '#efe2c0',
  skin: '#d6a071',
  skin2: '#c08a5c',
  hoodie: '#2f8f88',
  hoodie2: '#226b66',
  road: '#0d0924',
  wall: '#251d53',
  wall2: '#2f2563',
  wood: '#6a4a2e',
  wood2: '#4a3220',
  blood: '#e2574a',
  pink: '#f29bb0',
};

export const FONT_TITLE = '"Noto Kufi Arabic","Noto Sans Arabic","DejaVu Sans",sans-serif';
export const FONT_BODY = '"Noto Naskh Arabic","Noto Sans Arabic","DejaVu Sans",serif';
export const FONT_SANS = '"Noto Sans Arabic","Noto Naskh Arabic","DejaVu Sans",sans-serif';

export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const rnd = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
export const useRamp = (a: number, b: number, from = 0, to = 1) => {
  const f = useCurrentFrame();
  return interpolate(f, [a, b], [from, to], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
};

export const Defs: React.FC = () => (
  <defs>
    <linearGradient id="skyg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#06041a" />
      <stop offset="0.55" stopColor="#171046" />
      <stop offset="1" stopColor="#2b1e64" />
    </linearGradient>
    <radialGradient id="gAmber">
      <stop offset="0" stopColor="#ffd27f" stopOpacity="0.95" />
      <stop offset="0.45" stopColor="#ffa62e" stopOpacity="0.42" />
      <stop offset="1" stopColor="#ff9a1f" stopOpacity="0" />
    </radialGradient>
    <radialGradient id="gGreen">
      <stop offset="0" stopColor="#8dffc0" stopOpacity="0.9" />
      <stop offset="0.45" stopColor="#3edb86" stopOpacity="0.38" />
      <stop offset="1" stopColor="#2bbf6d" stopOpacity="0" />
    </radialGradient>
    <radialGradient id="gCool">
      <stop offset="0" stopColor="#cfe9ff" stopOpacity="0.9" />
      <stop offset="0.5" stopColor="#7cc7ff" stopOpacity="0.35" />
      <stop offset="1" stopColor="#5aa9ff" stopOpacity="0" />
    </radialGradient>
    <radialGradient id="gKey">
      <stop offset="0" stopColor="#ffe8b0" stopOpacity="0.85" />
      <stop offset="0.5" stopColor="#ffb64a" stopOpacity="0.35" />
      <stop offset="1" stopColor="#ff9a1f" stopOpacity="0" />
    </radialGradient>
    <linearGradient id="gWall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#1a143f" />
      <stop offset="1" stopColor="#120d2f" />
    </linearGradient>
    <linearGradient id="gWarm" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#2a1b3f" />
      <stop offset="1" stopColor="#1a0f2a" />
    </linearGradient>
    <linearGradient id="gBrass" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#ffe0a0" />
      <stop offset="0.5" stopColor="#e2a94f" />
      <stop offset="1" stopColor="#b97e30" />
    </linearGradient>
  </defs>
);

export const Sky: React.FC<{frame?: number; moonX?: number; moonY?: number; stars?: number}> = ({
  frame = 0, moonX = 1650, moonY = 170, stars = 46,
}) => (
  <g>
    <rect x={-200} y={-200} width={2320} height={1480} fill="url(#skyg)" />
    {Array.from({length: stars}).map((_, i) => {
      const x = 40 + rnd(i) * 1840;
      const y = 30 + rnd(i + 100) * 470;
      const r = 1.4 + rnd(i + 200) * 2.2;
      const tw = 0.55 + 0.45 * Math.sin(frame * 0.045 + i * 1.7);
      return <circle key={i} cx={x} cy={y} r={r} fill="#dfe6ff" opacity={0.35 + 0.5 * tw} />;
    })}
    <g transform={`translate(${moonX},${moonY})`}>
      <circle r={78} fill="#f3e3ac" opacity={0.16} />
      <circle r={54} fill="#f5e6b4" />
      <circle cx={22} cy={-10} r={46} fill="#151045" />
    </g>
  </g>
);

export const LampPole: React.FC<{x?: number; on?: number; flicker?: number; h?: number}> = ({
  x = 980, on = 1, flicker = 0, h = 520,
}) => {
  const fl = flicker > 0 ? 0.55 + 0.45 * Math.abs(Math.sin(flicker * 1.9)) : 1;
  const o = clamp01(on) * fl;
  return (
    <g transform={`translate(${x},830)`}>
      <rect x={-8} y={-h} width={16} height={h} fill="#0d0a24" />
      <path d={`M 0 ${-h} Q 10 ${-h - 46} 66 ${-h - 40}`} fill="none" stroke="#0d0a24" strokeWidth={13} strokeLinecap="round" />
      <ellipse cx={74} cy={-h - 36} rx={34} ry={13} fill="#151130" />
      {o > 0.02 && <circle cx={74} cy={-h - 22} r={120} fill="url(#gAmber)" opacity={o * 0.75} />}
      <ellipse cx={74} cy={-h - 24} rx={22} ry={9} fill={o > 0.3 ? '#ffe4a8' : '#2a2450'} />
    </g>
  );
};

const Win: React.FC<{x: number; y: number; w: number; h: number; lit?: number; frame?: number; head?: number; green?: boolean}> = ({
  x, y, w, h, lit = 0, frame = 0, head = 0, green = false,
}) => {
  const fl = lit > 0.5 && lit < 1 ? 0.92 + 0.08 * Math.sin(frame * 0.2) : 1;
  const fill = green ? '#9dffc7' : '#ffe0a0';
  return (
    <g>
      <rect x={x - 6} y={y - 6} width={w + 12} height={h + 12} rx={10} fill="#0a0720" />
      <rect x={x} y={y} width={w} height={h} rx={6} fill="#120e33" />
      {lit > 0.02 && <rect x={x} y={y} width={w} height={h} rx={6} fill={fill} opacity={clamp01(lit) * fl} />}
      {head > 0.05 && (
        <g opacity={head}>
          <ellipse cx={x + w / 2} cy={y + h * 0.72} rx={w * 0.24} ry={h * 0.2} fill="#0f0b28" />
          <circle cx={x + w / 2} cy={y + h * 0.44} r={w * 0.17} fill="#0f0b28" />
        </g>
      )}
      <line x1={x + w / 2} y1={y} x2={x + w / 2} y2={y + h} stroke="#0a0720" strokeWidth={7} />
      <line x1={x} y1={y + h / 2} x2={x + w} y2={y + h / 2} stroke="#0a0720" strokeWidth={7} />
    </g>
  );
};

const Door: React.FC<{x: number; y: number; w?: number; h?: number; fill?: string; arch?: boolean}> = ({
  x, y, w = 104, h = 176, fill = '#3b2a4d',
}) => (
  <g>
    <path d={`M ${x} ${y + h} L ${x} ${y + w / 2} Q ${x + w / 2} ${y - 10} ${x + w} ${y + w / 2} L ${x + w} ${y + h} Z`}
      fill={fill} stroke={C.ink} strokeWidth={10} strokeLinejoin="round" />
    <line x1={x + w / 2} y1={y + 16} x2={x + w / 2} y2={y + h} stroke="#0a0720" strokeWidth={6} opacity={0.6} />
    <circle cx={x + w * 0.72} cy={y + h * 0.56} r={7} fill="#ffcf7a" />
  </g>
);

export type StreetProps = {
  frame?: number;
  lit?: number;        // your house (B) light 0..1
  pharm?: number;      // pharmacy green light 0..1
  heads?: number;      // silhouettes in neighbours' windows
  lamp?: number;       // street lamp on 0..1
  showLamp?: boolean;
  lampFlicker?: number;
  stars?: number;      // number of glowing chalk stars (0..6)
  lanternDots?: number; // number of small lanterns along walls (0..10)
  litZainab?: number;  // head silhouette in your window
  dim?: number;        // overall dimming 0..1 (1 = normal)
};

export const Street: React.FC<StreetProps> = ({
  frame = 0, lit = 0, pharm = 0, heads = 0, lamp = 0, showLamp = true, lampFlicker = 0, stars = 0, lanternDots = 0,
  litZainab = 0, dim = 1,
}) => {
  const GY = 830;
  const houses = [
    {x: 40, w: 340, top: 430, fill: '#231b4e'},
    {x: 430, w: 420, top: 350, fill: '#2c2360'},
    {x: 890, w: 300, top: 480, fill: '#211a4a'},
    {x: 1220, w: 270, top: 500, fill: '#261e54'},
    {x: 1530, w: 340, top: 430, fill: '#2a245a'},
  ];
  const starPos = [
    [470, 660], [840, 690], [900, 690], [1225, 700], [1300, 660], [1530, 690],
  ];
  const lanternPos = [
    [110, 600], [330, 585], [700, 520], [840, 560], [960, 600], [1180, 575], [1290, 560],
    [1440, 585], [1620, 560], [1800, 575],
  ];
  return (
    <g opacity={dim}>
      <Sky frame={frame} />
      {/* far skyline */}
      <g fill="#150f3a" opacity={0.9}>
        <rect x={0} y={620} width={260} height={210} />
        <rect x={240} y={680} width={180} height={150} />
        <rect x={760} y={660} width={160} height={170} />
        <rect x={1150} y={690} width={180} height={140} />
        <rect x={1360} y={650} width={190} height={180} />
        <rect x={1860} y={610} width={80} height={220} />
      </g>
      {/* palm */}
      <g transform="translate(1880,830)">
        <path d="M 0 0 C 6 -120 10 -210 4 -300" stroke="#181240" strokeWidth={22} fill="none" />
        {[-1, -0.55, 0, 0.55, 1].map((d, i) => (
          <path key={i} d={`M 4 -300 Q ${4 + d * 120} ${-360 + Math.abs(d) * 60} ${4 + d * 200} ${-300 + Math.abs(d) * 120}`}
            stroke="#1c1548" strokeWidth={26} fill="none" strokeLinecap="round" />
        ))}
      </g>
      <g transform="translate(20,830) scale(-0.8,0.8)">
        <path d="M 0 0 C 6 -120 10 -210 4 -300" stroke="#181240" strokeWidth={22} fill="none" />
        {[-1, -0.55, 0, 0.55, 1].map((d, i) => (
          <path key={i} d={`M 4 -300 Q ${4 + d * 120} ${-360 + Math.abs(d) * 60} ${4 + d * 200} ${-300 + Math.abs(d) * 120}`}
            stroke="#1c1548" strokeWidth={26} fill="none" strokeLinecap="round" />
        ))}
      </g>

      {/* glows behind houses */}
      {lit > 0.02 && <circle cx={640} cy={500} r={430} fill="url(#gAmber)" opacity={clamp01(lit) * 0.85} />}
      {pharm > 0.02 && <circle cx={1700} cy={520} r={420} fill="url(#gGreen)" opacity={clamp01(pharm) * 0.9} />}
      {showLamp && lamp > 0.02 && <circle cx={980 + 74} cy={830 - 520 - 22} r={170} fill="url(#gAmber)" opacity={clamp01(lamp) * 0.5} />}

      {/* houses */}
      {houses.map((h, i) => (
        <g key={i}>
          <rect x={h.x} y={h.top} width={h.w} height={GY - h.top} fill={h.fill} stroke={C.ink} strokeWidth={10} />
          <rect x={h.x - 14} y={h.top - 20} width={h.w + 28} height={26} rx={5} fill={h.fill} stroke={C.ink} strokeWidth={8} />
        </g>
      ))}
      {/* bits & signals */}
      <rect x={672} y={286} width={74} height={56} rx={10} fill="#3a2f6b" stroke={C.ink} strokeWidth={8} />
      <line x1={672} y1={314} x2={746} y2={314} stroke="#0a0720" strokeWidth={5} />
      <g transform="translate(470,300)">
        <line x1={0} y1={40} x2={0} y2={0} stroke="#0a0720" strokeWidth={6} />
        <circle cx={0} cy={-8} r={26} fill="#3a2f6b" stroke={C.ink} strokeWidth={7} />
      </g>
      <rect x={1130} y={430} width={60} height={50} rx={8} fill="#352b66" stroke={C.ink} strokeWidth={7} />
      <rect x={1600} y={366} width={64} height={54} rx={8} fill="#352b66" stroke={C.ink} strokeWidth={7} />

      {/* wires */}
      <path d="M 0 250 Q 480 330 980 260 Q 1460 330 1920 240" fill="none" stroke="#0d0a26" strokeWidth={4} opacity={0.85} />
      <path d="M 0 286 Q 640 380 1280 300 Q 1600 350 1920 292" fill="none" stroke="#0d0a26" strokeWidth={3} opacity={0.7} />

      {/* windows: houses other than B */}
      <Win x={110} y={480} w={92} h={110} lit={0} frame={frame} head={heads * 0.9} />
      <Win x={240} y={470} w={92} h={110} lit={0} frame={frame} head={heads} />
      <Win x={950} y={530} w={84} h={100} lit={0} frame={frame} head={heads * 0.8} />
      <Win x={1080} y={530} w={84} h={100} lit={0} frame={frame} head={0} />
      <Win x={1262} y={548} w={78} h={92} lit={0} frame={frame} head={heads * 0.6} />
      <Win x={1390} y={548} w={78} h={92} lit={0} frame={frame} head={heads} />

      {/* your house B: big window + door */}
      <g>
        <rect x={556} y={452} width={178} height={160} rx={8} fill="#0a0720" />
        <rect x={564} y={460} width={162} height={144} rx={6} fill="#120e33" />
        {lit > 0.02 && <rect x={564} y={460} width={162} height={144} rx={6} fill="#ffdc95" opacity={clamp01(lit)} />}
        {lit > 0.25 && litZainab > 0.05 && (
          <g opacity={clamp01(litZainab) * clamp01(lit)}>
            <circle cx={645} cy={528} r={26} fill="#3a2440" />
            <path d="M 600 604 Q 645 552 690 604 Z" fill="#3a2440" />
          </g>
        )}
        <line x1={645} y1={460} x2={645} y2={604} stroke="#0a0720" strokeWidth={7} />
        <line x1={564} y1={532} x2={726} y2={532} stroke="#0a0720" strokeWidth={7} />
        <rect x={556} y={452} width={178} height={160} rx={8} fill="none" stroke={C.ink} strokeWidth={10} />
      </g>
      <Door x={760} y={640} w={110} h={190} fill="#4a3352" />
      {/* small window on B right */}
      <Win x={760} y={470} w={70} h={84} lit={lit} frame={frame} />
      {/* house A/C/D doors */}
      <Door x={176} y={660} w={96} h={170} fill="#3a2b4f" />
      <Door x={1010} y={680} w={90} h={150} fill="#33264a" />
      <Door x={1320} y={690} w={86} h={140} fill="#32254a" />

      {/* pharmacy */}
      <g>
        <rect x={1570} y={470} width={260} height={150} rx={8} fill={pharm > 0.02 ? '#0d3a2a' : '#120e33'} stroke={C.ink} strokeWidth={10} />
        <rect x={1580} y={480} width={240} height={130} rx={6} fill={pharm > 0.02 ? '#7bf0aa' : '#171236'} opacity={0.25 + 0.75 * clamp01(pharm)} />
        <Door x={1668} y={640} w={110} h={190} fill="#2c5a4a" />
        {/* sign */}
        <rect x={1596} y={398} width={208} height={62} rx={12} fill="#0f3a2c" stroke={C.ink} strokeWidth={8} />
        <text x={1700} y={442} textAnchor="middle" fontFamily={FONT_TITLE} fontSize={30} fontWeight={800} fill="#9dffc7">صيدلية الحي</text>
        {/* crescent cross symbol */}
        <circle cx={1560} cy={398} r={26} fill={pharm > 0.05 ? '#5cf092' : '#1e5c42'} stroke={C.ink} strokeWidth={7} />
      </g>

      {/* ground */}
      <rect x={-200} y={GY} width={2320} height={320} fill={C.road} />
      <rect x={-200} y={GY} width={2320} height={14} fill="#1b1540" />
      <path d={`M -200 ${GY + 120} L 2120 ${GY + 120}`} stroke="#221a4d" strokeWidth={6} strokeDasharray="60 50" opacity={0.6} />

      {/* lamp pole */}
      {showLamp && <LampPole x={980} on={lamp} h={520} flicker={lampFlicker} />}

      {/* chalk stars on walls */}
      {starPos.slice(0, Math.max(0, Math.round(stars))).map(([sx, sy], i) => (
        <ChalkStar key={i} x={sx} y={sy} s={0.85} p={1} glow={0.6} />
      ))}
      {/* lantern dots */}
      {lanternPos.slice(0, Math.max(0, Math.round(lanternDots))).map(([lx, ly], i) => (
        <g key={i} transform={`translate(${lx},${ly + Math.sin(frame * 0.06 + i * 1.3) * 5})`}>
          <circle cx={0} cy={20} r={90} fill="url(#gAmber)" opacity={0.6} />
          <rect x={-13} y={-12} width={26} height={40} rx={6} fill="#ffd98a" stroke={C.ink} strokeWidth={5} />
          <rect x={-15} y={-18} width={30} height={8} rx={3} fill="#3a2a1c" />
          <line x1={0} y1={-18} x2={0} y2={-34} stroke={C.ink} strokeWidth={4} />
        </g>
      ))}
    </g>
  );
};

export const ChalkStar: React.FC<{x: number; y: number; s?: number; p?: number; glow?: number; color?: string}> = ({
  x, y, s = 1, p = 1, glow = 0.5, color = '#dcefff',
}) => {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? 40 : 17;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    pts.push(`${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`);
  }
  const d = 'M ' + pts.join(' L ') + ' Z';
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {glow > 0 && <circle r={70} fill="url(#gCool)" opacity={glow * clamp01(p)} />}
      <path d={d} fill="none" stroke={color} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round"
        strokeDasharray={320} strokeDashoffset={320 * (1 - clamp01(p))} opacity={0.95} />
    </g>
  );
};

export const BrassKey: React.FC<{x: number; y: number; s?: number; rot?: number; glow?: number; frame?: number}> = ({
  x, y, s = 1, rot = -14, glow = 0.6, frame = 0,
}) => {
  const pulse = 0.75 + 0.25 * Math.sin(frame * 0.08);
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
      {glow > 0 && <circle cx={-20} cy={0} r={330} fill="url(#gKey)" opacity={clamp01(glow) * pulse} />}
      <circle cx={-150} cy={0} r={86} fill="none" stroke={C.ink} strokeWidth={50} />
      <circle cx={-150} cy={0} r={86} fill="none" stroke="url(#gBrass)" strokeWidth={34} />
      <circle cx={-150} cy={0} r={40} fill="#120d33" stroke={C.ink} strokeWidth={8} />
      <rect x={-76} y={-28} width={330} height={56} rx={26} fill="url(#gBrass)" stroke={C.ink} strokeWidth={12} />
      <rect x={196} y={20} width={34} height={74} rx={8} fill="url(#gBrass)" stroke={C.ink} strokeWidth={10} />
      <rect x={240} y={20} width={34} height={52} rx={8} fill="url(#gBrass)" stroke={C.ink} strokeWidth={10} />
      <rect x={-40} y={-16} width={210} height={12} rx={6} fill="#fff2cf" opacity={0.35} />
    </g>
  );
};

export const Lantern: React.FC<{x: number; y: number; s?: number; glow?: number; frame?: number; rot?: number}> = ({
  x, y, s = 1, glow = 1, frame = 0, rot = 0,
}) => (
  <g transform={`translate(${x},${y}) rotate(${rot + Math.sin(frame * 0.07) * 3}) scale(${s})`}>
    <circle cx={0} cy={40} r={190} fill="url(#gAmber)" opacity={clamp01(glow) * 0.8} />
    <path d="M -34 -50 Q 0 -110 34 -50" fill="none" stroke={C.ink} strokeWidth={11} strokeLinecap="round" />
    <rect x={-40} y={-54} width={80} height={22} rx={7} fill="#3a2a1c" stroke={C.ink} strokeWidth={9} />
    <rect x={-32} y={-32} width={64} height={104} rx={12} fill="#ffd98a" stroke={C.ink} strokeWidth={9} />
    <rect x={-40} y={72} width={80} height={20} rx={7} fill="#3a2a1c" stroke={C.ink} strokeWidth={9} />
    <circle cx={0} cy={44} r={13} fill="#fff8e0" />
  </g>
);

export type PersonKind = 'you' | 'zainab' | 'mother' | 'leila' | 'haj' | 'abu' | 'kid' | 'neighbor' | 'shadow' | 'cousin' | 'friend' | 'umm' | 'teacher' | 'clerk';
export type PersonProps = {
  kind?: PersonKind;
  x: number;
  y: number;
  s?: number;
  flip?: boolean;
  mood?: 'calm' | 'worried' | 'sad' | 'shock' | 'happy' | 'determined' | 'tired';
  arm?: 'down' | 'out' | 'up' | 'point' | 'hold' | 'chalk';
  hold?: 'none' | 'key' | 'lantern' | 'chalk' | 'box';
  frame?: number;
  opacity?: number;
  bob?: boolean;
  tear?: number;
};

export const Person: React.FC<PersonProps> = ({
  kind = 'you', x, y, s = 1, flip = false, mood = 'calm', arm = 'down', hold = 'none',
  frame = 0, opacity = 1, bob = true, tear = 0,
}) => {
  const cfg: Record<string, any> = {
    you: {skin: '#d39a6a', top: C.hoodie, top2: C.hoodie2, legs: '#1d2747', hair: '#16121c', k: 1.0, ex: 'hoodie'},
    zainab: {skin: '#e2ad80', top: '#f0b84a', top2: '#d99a2c', legs: '#e8e0cf', hair: '#1b1420', k: 0.66, ex: 'ribbon'},
    mother: {skin: '#d8a274', top: '#1c1836', top2: '#151230', legs: '#17132e', hair: '#e6dcc4', k: 1.0, ex: 'hijab'},
    leila: {skin: '#d9a77c', top: '#f3f0e6', top2: '#d8d3c4', legs: '#2c7d78', hair: '#2f9a90', k: 0.97, ex: 'hijabGlasses'},
    haj: {skin: '#c9966a', top: '#e9e2d0', top2: '#cfc6ae', legs: '#e9e2d0', hair: '#d6d6dd', k: 1.0, ex: 'beardCap'},
    abu: {skin: '#cf9a6c', top: '#5b7f6a', top2: '#476353', legs: '#2a2f45', hair: '#1a1418', k: 1.02, ex: 'apronMustache'},
    kid: {skin: '#dba87c', top: '#c96a5a', top2: '#a9544a', legs: '#2b3555', hair: '#191320', k: 0.56, ex: 'none'},
    neighbor: {skin: '#c9976c', top: '#3a305f', top2: '#2c244c', legs: '#1c1a38', hair: '#141020', k: 0.95, ex: 'none'},
    shadow: {skin: '#0f0b28', top: '#0f0b28', top2: '#0f0b28', legs: '#0f0b28', hair: '#0f0b28', k: 0.95, ex: 'none'},
    cousin: {skin: '#d39a6a', top: '#7d3a3a', top2: '#5c2a2a', legs: '#1d2747', hair: '#16121c', k: 1.0, ex: 'hoodie'},
    friend: {skin: '#c98f5e', top: '#5c7a3f', top2: '#46602f', legs: '#2b3555', hair: '#1a1418', k: 1.0, ex: 'none'},
    umm: {skin: '#d8a274', top: '#3f6b52', top2: '#2f5340', legs: '#1c1a38', hair: '#7d5f43', k: 0.95, ex: 'hijab'},
    teacher: {skin: '#cf9a6c', top: '#2e3a5c', top2: '#222c46', legs: '#1c2240', hair: '#141020', k: 1.0, ex: 'none'},
    clerk: {skin: '#d0a074', top: '#3d5a7a', top2: '#2d4560', legs: '#20263f', hair: '#191320', k: 0.98, ex: 'none'},
  };
  const c = cfg[kind] || cfg.you;
  const K = c.k * s;
  const bobY = bob ? Math.sin(frame * 0.06 + x * 0.01) * 3 : 0;
  let hand: [number, number] = [80, -172];
  if (arm === 'out') hand = [128, -232];
  if (arm === 'up') hand = [72, -336];
  if (arm === 'point') hand = [150, -290];
  if (arm === 'hold') hand = [96, -214];
  if (arm === 'chalk') hand = [116, -252];
  if (hold === 'key') hand = [86, -300];
  if (hold === 'lantern') hand = [96, -214];
  if (hold === 'chalk') hand = [116, -252];

  const eyeR = mood === 'shock' ? 9 : 6;
  const brow = mood === 'worried' || mood === 'sad'
    ? 'M -34 -398 L -12 -390 M 34 -398 L 12 -390'
    : mood === 'shock'
      ? 'M -34 -404 L -10 -402 M 34 -404 L 10 -402'
      : mood === 'determined'
        ? 'M -34 -392 L -10 -400 M 34 -392 L 10 -400'
        : 'M -32 -398 L -10 -398 M 32 -398 L 10 -398';
  const mouth = {calm: 'M -14 -326 Q 0 -318 14 -326', happy: 'M -18 -328 Q 0 -306 18 -328',
    worried: 'M -12 -322 Q 0 -330 12 -322', sad: 'M -16 -320 Q 0 -334 16 -320',
    shock: 'ELL', determined: 'M -14 -324 L 14 -324', tired: 'M -14 -322 Q 0 -328 14 -322'}[mood] || 'M -14 -326 Q 0 -318 14 -326';

  const isShadow = kind === 'shadow';
  return (
    <g transform={`translate(${x},${y + bobY}) scale(${flip ? -K : K},${K})`} opacity={opacity}>
      {/* legs */}
      <line x1={-26} y1={-165} x2={-30} y2={-14} stroke={c.legs} strokeWidth={40} strokeLinecap="round" />
      <line x1={26} y1={-165} x2={30} y2={-14} stroke={c.legs} strokeWidth={40} strokeLinecap="round" />
      <ellipse cx={-34} cy={-2} rx={34} ry={15} fill="#0d0a1e" />
      <ellipse cx={34} cy={-2} rx={34} ry={15} fill="#0d0a1e" />
      {/* left arm */}
      <line x1={-62} y1={-286} x2={-82} y2={-176} stroke={c.top} strokeWidth={30} strokeLinecap="round" />
      <circle cx={-84} cy={-170} r={16} fill={c.skin} stroke={isShadow ? c.skin : C.ink} strokeWidth={isShadow ? 0 : 8} />
      {/* torso */}
      <path d="M -70 -302 Q 0 -332 70 -302 L 58 -158 Q 0 -136 -58 -158 Z" fill={c.top} stroke={isShadow ? 'none' : C.ink} strokeWidth={12} strokeLinejoin="round" />
      {c.ex === 'hoodie' && <path d="M -52 -300 Q 0 -316 52 -300 L 48 -262 Q 0 -276 -48 -262 Z" fill={C.cream} opacity={0.9} />}
      {c.ex === 'apronMustache' && <path d="M -40 -258 L 40 -258 L 46 -156 Q 0 -142 -46 -156 Z" fill="#7a5c3e" stroke={C.ink} strokeWidth={8} />}
      {/* right arm */}
      <line x1={62} y1={-286} x2={hand[0]} y2={hand[1]} stroke={c.top} strokeWidth={30} strokeLinecap="round" />
      <circle cx={hand[0]} cy={hand[1]} r={16} fill={c.skin} stroke={isShadow ? c.skin : C.ink} strokeWidth={isShadow ? 0 : 8} />
      {/* held lantern */}
      {hold === 'lantern' && <Lantern x={hand[0] + 4} y={hand[1] + 44} s={0.4} glow={1} frame={frame} />}
      {hold === 'key' && (
        <g transform={`translate(${hand[0] + 8},${hand[1] - 12}) rotate(-18) scale(0.36)`}>
          <circle cx={-60} cy={0} r={46} fill="none" stroke={C.amber} strokeWidth={22} />
          <circle cx={-60} cy={0} r={22} fill="#120d33" />
          <rect x={-20} y={-16} width={200} height={32} rx={14} fill={C.amber} stroke={C.ink} strokeWidth={10} />
          <rect x={120} y={12} width={22} height={44} rx={6} fill={C.amber} stroke={C.ink} strokeWidth={8} />
        </g>
      )}
      {hold === 'chalk' && <rect x={hand[0] - 4} y={hand[1] - 44} width={14} height={44} rx={4} fill="#f6f1e2" stroke={C.ink} strokeWidth={5} transform={`rotate(12 ${hand[0]} ${hand[1]})`} />}
      {/* neck + head */}
      <rect x={-16} y={-336} width={32} height={36} fill={c.skin} />
      {c.ex === 'hijab' && (
        <path d="M -66 -352 Q -64 -432 0 -436 Q 64 -432 66 -352 Q 78 -292 44 -262 L -44 -262 Q -78 -292 -66 -352 Z" fill={c.hair} stroke={C.ink} strokeWidth={11} />
      )}
      {c.ex === 'hijabGlasses' && (
        <path d="M -66 -352 Q -64 -434 0 -438 Q 64 -434 66 -352 Q 76 -296 48 -268 L -48 -268 Q -76 -296 -66 -352 Z" fill={c.hair} stroke={C.ink} strokeWidth={11} />
      )}
      <circle cx={0} cy={-362} r={52} fill={c.skin} stroke={isShadow ? 'none' : C.ink} strokeWidth={12} />
      {(c.ex === 'hoodie' || c.ex === 'ribbon' || c.ex === 'apronMustache' || c.ex === 'none') && (
        <path d="M -52 -376 Q -50 -422 0 -424 Q 50 -422 52 -376 Q 28 -398 0 -396 Q -28 -398 -52 -376 Z" fill={c.hair} />
      )}
      {c.ex === 'ribbon' && <path d="M 30 -412 L 62 -430 L 58 -396 Z" fill={C.pink} stroke={C.ink} strokeWidth={7} />}
      {c.ex === 'beardCap' && (
        <g>
          <path d="M -50 -372 Q -48 -414 0 -416 Q 48 -414 50 -372 Z" fill="#f1ece0" stroke={C.ink} strokeWidth={10} />
          <path d="M -40 -336 Q 0 -292 40 -336 Q 22 -320 0 -322 Q -22 -320 -40 -336 Z" fill="#e4e1e8" stroke={C.ink} strokeWidth={8} />
        </g>
      )}
      {c.ex === 'apronMustache' && <path d="M -22 -334 Q 0 -346 22 -334" fill="none" stroke={C.ink} strokeWidth={8} strokeLinecap="round" />}
      {c.ex === 'hijabGlasses' && (
        <g fill="none" stroke={C.ink} strokeWidth={6}>
          <circle cx={-19} cy={-366} r={17} />
          <circle cx={19} cy={-366} r={17} />
          <line x1={-2} y1={-366} x2={2} y2={-366} />
        </g>
      )}
      {!isShadow && c.ex !== 'hijab' && (
        <g>
          <circle cx={-18} cy={-364} r={eyeR} fill={C.ink} />
          <circle cx={18} cy={-364} r={eyeR} fill={C.ink} />
          <path d={brow} fill="none" stroke={C.ink} strokeWidth={6} strokeLinecap="round" />
          {mouth === 'ELL' ? <ellipse cx={0} cy={-324} rx={11} ry={14} fill={C.ink} />
            : <path d={mouth} fill="none" stroke={C.ink} strokeWidth={7} strokeLinecap="round" />}
          {tear > 0 && <ellipse cx={-24} cy={-320 + tear * 26} rx={5} ry={9} fill="#9fd8ff" opacity={0.9} />}
        </g>
      )}
      {!isShadow && c.ex === 'hijab' && (
        <g>
          <circle cx={-15} cy={-364} r={eyeR} fill={C.ink} />
          <circle cx={15} cy={-364} r={eyeR} fill={C.ink} />
          <path d={brow} fill="none" stroke={C.ink} strokeWidth={6} strokeLinecap="round" />
          {mouth === 'ELL' ? <ellipse cx={0} cy={-324} rx={10} ry={13} fill={C.ink} />
            : <path d={mouth} fill="none" stroke={C.ink} strokeWidth={7} strokeLinecap="round" />}
        </g>
      )}
    </g>
  );
};

/* ---------- board (لوحة الحي) ---------- */
export const BOARD = {x: 130, y: 250, w: 600, h: 470};
export const BoardSvg: React.FC<{x?: number; y?: number; w?: number; h?: number; nail?: number}> = ({
  x = BOARD.x, y = BOARD.y, w = BOARD.w, h = BOARD.h, nail = 0,
}) => (
  <g>
    <rect x={x - 26} y={y - 26} width={w + 52} height={h + 52} rx={18} fill="#3a2a20" stroke={C.ink} strokeWidth={12} />
    <rect x={x} y={y} width={w} height={h} rx={8} fill="#143a30" stroke={C.ink} strokeWidth={10} />
    <rect x={x + 14} y={y + 14} width={w - 28} height={h - 28} rx={6} fill="none" stroke="#1f5546" strokeWidth={6} />
    {/* nails */}
    <circle cx={x + 30} cy={y + 30} r={8} fill="#8b8b98" />
    <circle cx={x + w - 30} cy={y + 30} r={8} fill="#8b8b98" />
    <circle cx={x + 30} cy={y + h - 30} r={8} fill="#8b8b98" />
    <circle cx={x + w - 30} cy={y + h - 30} r={8} fill="#8b8b98" />
    {nail > 0 && (
      <g opacity={clamp01(nail)}>
        <circle cx={x + w + 110} cy={y + 120} r={12} fill="#8b8b98" stroke={C.ink} strokeWidth={6} />
      </g>
    )}
  </g>
);

/* ---------- interior wall ---------- */
export const WallBg: React.FC<{warm?: number; floor?: boolean; frame?: number}> = ({warm = 0, floor = true, frame = 0}) => (
  <g>
    <rect x={-200} y={-200} width={2320} height={1480} fill={warm > 0 ? 'url(#gWarm)' : 'url(#gWall)'} />
    {warm > 0 && <circle cx={960} cy={420} r={760} fill="url(#gAmber)" opacity={0.32 * clamp01(warm)} />}
    {/* faint brick lines */}
    {Array.from({length: 9}).map((_, r) => (
      <g key={r} opacity={0.16}>
        <line x1={-200} y1={90 + r * 76} x2={2120} y2={90 + r * 76} stroke="#5a4a9c" strokeWidth={3} />
        {Array.from({length: 14}).map((_, k) => (
          <line key={k} x1={-160 + k * 160 + (r % 2) * 80} y1={90 + r * 76} x2={-160 + k * 160 + (r % 2) * 80} y2={166 + r * 76} stroke="#5a4a9c" strokeWidth={3} />
        ))}
      </g>
    ))}
    {floor && (
      <g>
        <rect x={-200} y={830} width={2320} height={320} fill="#150f33" />
        <rect x={-200} y={820} width={2320} height={18} fill="#241a52" />
        <line x1={-200} y1={840} x2={2120} y2={840} stroke={C.ink} strokeWidth={10} />
      </g>
    )}
  </g>
);

/* ---------- old fuse box ---------- */
export const FuseBox: React.FC<{x: number; y: number; s?: number; glow?: number; keyIn?: number; frame?: number}> = ({
  x, y, s = 1, glow = 0, keyIn = 0, frame = 0,
}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {glow > 0.02 && <circle cx={0} cy={40} r={360} fill="url(#gAmber)" opacity={clamp01(glow) * 0.85} />}
    <rect x={-150} y={-150} width={300} height={380} rx={16} fill="#2b2544" stroke={C.ink} strokeWidth={14} />
    <rect x={-124} y={-124} width={248} height={328} rx={10} fill="#1b1632" stroke={C.ink} strokeWidth={8} />
    <rect x={-96} y={-92} width={192} height={90} rx={8} fill="#3a3357" stroke={C.ink} strokeWidth={7} />
    <circle cx={-50} cy={-47} r={26} fill="#241d3a" stroke={C.ink} strokeWidth={6} />
    <circle cx={50} cy={-47} r={26} fill="#241d3a" stroke={C.ink} strokeWidth={6} />
    {/* lever */}
    <rect x={-74} y={30} width={148} height={40} rx={10} fill="#42375f" stroke={C.ink} strokeWidth={7} />
    <rect x={-66} y={36} width={56} height={28} rx={6} fill={glow > 0.3 ? '#ffcf7a' : '#6b5c93'} />
    {/* keyhole */}
    <circle cx={0} cy={140} r={34} fill="#120e28" stroke={C.ink} strokeWidth={8} />
    <rect x={-10} y={140} width={20} height={44} rx={5} fill="#120e28" />
    {keyIn > 0.02 && (
      <g opacity={clamp01(keyIn)} transform="translate(0,140)">
        <circle cx={-150} cy={0} r={70} fill="none" stroke={C.amber} strokeWidth={30} />
        <rect x={-96} y={-20} width={280} height={40} rx={16} fill="url(#gBrass)" stroke={C.ink} strokeWidth={10} />
        <circle cx={0} cy={0} r={60} fill="url(#gKey)" opacity={0.8} />
      </g>
    )}
    {/* cables */}
    <path d="M -150 -100 Q -230 -110 -230 30 L -230 240" fill="none" stroke="#0d0a24" strokeWidth={16} />
    <path d="M 150 -60 Q 230 -70 230 60 L 230 240" fill="none" stroke="#0d0a24" strokeWidth={16} />
  </g>
);

/* ---------- grandmother's sewing box table ---------- */
export const SewingBox: React.FC<{x: number; y: number; s?: number; frame?: number; lid?: number}> = ({
  x, y, s = 1, frame = 0, lid = 1,
}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-420} y={-30} width={840} height={70} rx={14} fill="#3a2a20" stroke={C.ink} strokeWidth={12} />
    <rect x={-420} y={40} width={840} height={220} fill="#241a1a" />
    {/* tin body */}
    <rect x={-300} y={-150} width={600} height={150} rx={14} fill="#3c5a6b" stroke={C.ink} strokeWidth={12} />
    <rect x={-286} y={-136} width={572} height={48} rx={8} fill="#2c4453" />
    <text x={0} y={-98} textAnchor="middle" fontFamily={FONT_TITLE} fontSize={30} fill="#cfe9f5" fontWeight={700}>خياطة</text>
    {/* lid opened behind */}
    <g transform={`translate(0,-150) rotate(${-lid * 60})`} opacity={0.98}>
      <rect x={-300} y={-40} width={600} height={44} rx={14} fill="#456a7e" stroke={C.ink} strokeWidth={12} />
    </g>
    {/* contents */}
    <g transform="translate(0,-150)">
      <rect x={-240} y={-52} width={110} height={56} rx={10} fill="#c9973f" stroke={C.ink} strokeWidth={8} />
      <line x1={-230} y1={-30} x2={-140} y2={-30} stroke="#8a6422" strokeWidth={8} />
      <path d="M -120 -20 L -10 -120 M -96 -44 L -24 -104" stroke="#cfe0ff" strokeWidth={10} strokeLinecap="round" />
      <circle cx={-140} cy={-48} r={9} fill="#e8e8f0" stroke={C.ink} strokeWidth={4} />
      <rect x={20} y={-50} width={120} height={56} rx={10} fill="#7e5a9c" stroke={C.ink} strokeWidth={8} />
      {/* chalk stick */}
      <rect x={160} y={-34} width={120} height={18} rx={8} fill="#f6f1e2" stroke={C.ink} strokeWidth={6} transform="rotate(-8 220 -25)" />
      <circle cx={-180} cy={-10} r={12} fill="#d9b25e" stroke={C.ink} strokeWidth={5} />
    </g>
  </g>
);

/* ---------- pharmacy interior / front ---------- */
export const PharmacyFridge: React.FC<{x: number; y: number; s?: number; glow?: number; frame?: number; open?: number}> = ({
  x, y, s = 1, glow = 1, frame = 0, open = 0,
}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {glow > 0.02 && <circle cx={0} cy={-120} r={420} fill="url(#gGreen)" opacity={clamp01(glow) * 0.8} />}
    <rect x={-150} y={-330} width={300} height={440} rx={18} fill="#d9e6e2" stroke={C.ink} strokeWidth={14} />
    <rect x={-124} y={-304} width={248} height={388} rx={10} fill={glow > 0.03 ? '#bff5d4' : '#2a3350'} opacity={0.35 + 0.65 * clamp01(glow)} />
    {/* shelves & vials */}
    {[-250, -160, -70].map((sy, i) => (
      <g key={i}>
        <line x1={-112} y1={sy + 60} x2={112} y2={sy + 60} stroke="#3a6b58" strokeWidth={5} />
        {[-80, -30, 20, 70].map((vx, k) => (
          <g key={k}>
            <rect x={vx} y={sy + 14} width={30} height={46} rx={6} fill={k % 2 ? '#7de3a8' : '#e9f5ef'} stroke={C.ink} strokeWidth={5} />
            <rect x={vx + 6} y={sy} width={18} height={16} rx={4} fill="#4b5a78" stroke={C.ink} strokeWidth={4} />
          </g>
        ))}
      </g>
    ))}
    <rect x={-150} y={-330} width={300} height={440} rx={18} fill="none" stroke={C.ink} strokeWidth={14} />
    {/* opened glass door */}
    <g transform={`translate(-150,-310) skewY(${open * -12})`} opacity={0.9}>
      <rect x={0} y={0} width={26 + open * 150} height={400} rx={8} fill="#9fe6c4" opacity={0.25} stroke={C.ink} strokeWidth={10} />
    </g>
    <rect x={-120} y={110} width={240} height={40} rx={10} fill="#43597a" stroke={C.ink} strokeWidth={10} />
  </g>
);

export const PharmacyFront: React.FC<{x?: number; y?: number; s?: number; lit?: number; frame?: number}> = ({
  x = 960, y = 830, s = 1, lit = 1, frame = 0,
}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {lit > 0.02 && <circle cx={0} cy={-330} r={520} fill="url(#gGreen)" opacity={clamp01(lit) * 0.85} />}
    <rect x={-470} y={-520} width={940} height={520} rx={16} fill="#26335c" stroke={C.ink} strokeWidth={16} />
    <rect x={-430} y={-480} width={400} height={280} rx={10} fill={lit > 0.05 ? '#7bf0aa' : '#1b2a4a'} opacity={0.22 + 0.7 * clamp01(lit)} stroke={C.ink} strokeWidth={12} />
    <rect x={30} y={-480} width={400} height={440} rx={10} fill={lit > 0.05 ? '#8ff3b6' : '#16233f'} opacity={0.16 + 0.72 * clamp01(lit)} stroke={C.ink} strokeWidth={12} />
    <line x1={-20} y1={-480} x2={-20} y2={-40} stroke={C.ink} strokeWidth={12} />
    {/* sign */}
    <rect x={-430} y={-640} width={860} height={110} rx={18} fill="#0f3a2c" stroke={C.ink} strokeWidth={14} />
    <text x={0} y={-566} textAnchor="middle" fontFamily={FONT_TITLE} fontSize={64} fontWeight={800} fill="#9dffc7">صيدلية الحي</text>
    {/* crescent */}
    <circle cx={-390} cy={-660} r={40} fill="#5cf092" stroke={C.ink} strokeWidth={10} />
  </g>
);

/* ---------- top-down neighbourhood map ---------- */
export const NeighborhoodMap: React.FC<{frame?: number; switchP?: number; youDim?: number; pharmLit?: number}> = ({
  frame = 0, switchP = 0, youDim = 0, pharmLit = 0,
}) => {
  const you = {x: 640, y: 620};
  const pharm = {x: 1420, y: 430};
  const path = 'M 640 620 L 900 620 L 900 470 L 1230 470 L 1230 430 L 1420 430';
  const len = 1100;
  return (
    <g>
      <rect x={-200} y={-200} width={2320} height={1480} fill="#0d0a26" />
      {/* alley band */}
      <path d="M -200 560 L 2120 560" stroke="#1d1748" strokeWidth={120} />
      <path d="M 900 -200 L 900 1280" stroke="#1d1748" strokeWidth={90} />
      <path d="M 1230 -200 L 1230 1280" stroke="#1d1748" strokeWidth={70} />
      {/* house blocks */}
      {[
        [300, 300, 420, 200], [740, 280, 330, 200], [1020, 300, 300, 200], [1020, 700, 300, 220],
        [200, 700, 420, 220], [740, 700, 500, 220],
      ].map(([x, y, w, h], i) => (
        <rect key={i} x={x} y={y} width={w} height={h} rx={14} fill="#221b4d" stroke="#0a0720" strokeWidth={10} />
      ))}
      {/* your house */}
      <g>
        <rect x={540} y={540} width={200} height={160} rx={14} fill={youDim > 0.5 ? '#2a2255' : '#5a3a20'} stroke={C.ink} strokeWidth={12} />
        <text x={640} y={610} textAnchor="middle" fontFamily={FONT_TITLE} fontSize={34} fill={C.cream}>بيتك</text>
        {youDim < 0.6 && <circle cx={640} cy={600} r={170} fill="url(#gAmber)" opacity={(1 - youDim) * 0.8} />}
      </g>
      {/* pharmacy */}
      <g>
        <rect x={1330} y={330} width={180} height={160} rx={14} fill={pharmLit > 0.5 ? '#1f6a4a' : '#221b4d'} stroke={C.ink} strokeWidth={12} />
        <text x={1420} y={420} textAnchor="middle" fontFamily={FONT_TITLE} fontSize={30} fill={pharmLit > 0.5 ? '#bdffd8' : C.cream}>الصيدلية</text>
        {pharmLit > 0.02 && <circle cx={1420} cy={410} r={230} fill="url(#gGreen)" opacity={clamp01(pharmLit) * 0.95} />}
      </g>
      {/* board */}
      <rect x={380} y={520} width={70} height={80} rx={8} fill="#143a30" stroke={C.ink} strokeWidth={8} />
      {/* path of light */}
      <path d={path} fill="none" stroke="#7cc7ff" strokeWidth={10} strokeDasharray="28 24" opacity={0.85}
        strokeDashoffset={-frame * 3} />
      <path d={path} fill="none" stroke="#ffe2a6" strokeWidth={14} strokeDasharray={len}
        strokeDashoffset={len * (1 - clamp01(switchP))} opacity={0.9} />
      <circle cx={you.x} cy={you.y} r={22} fill="#ffb64a" stroke={C.ink} strokeWidth={8} opacity={1 - youDim} />
      <circle cx={pharm.x} cy={pharm.y} r={22} fill="#4fe08a" stroke={C.ink} strokeWidth={8} opacity={clamp01(pharmLit)} />
    </g>
  );
};

/* ---------- chalk wall closeup (stars drawn on the alley wall) ---------- */
export const WallClose: React.FC<{frame?: number; warm?: number}> = ({frame = 0, warm = 0}) => (
  <g>
    <rect x={-200} y={-200} width={2320} height={1480} fill="#231b4c" />
    {Array.from({length: 7}).map((_, r) => (
      <g key={r} opacity={0.22}>
        <line x1={-200} y1={140 + r * 108} x2={2120} y2={140 + r * 108} stroke="#4d3f8a" strokeWidth={4} />
        {Array.from({length: 9}).map((_, k) => (
          <line key={k} x1={-120 + k * 260 + (r % 2) * 130} y1={140 + r * 108} x2={-120 + k * 260 + (r % 2) * 130} y2={248 + r * 108} stroke="#4d3f8a" strokeWidth={4} />
        ))}
      </g>
    ))}
    <rect x={-200} y={880} width={2320} height={260} fill="#120d30" />
    <rect x={-200} y={870} width={2320} height={16} fill="#2a2158" />
    {/* doors along the wall */}
    <Door x={1480} y={470} w={210} h={400} fill="#3e2f52" />
    <Door x={120} y={470} w={190} h={400} fill="#3a2b4e" />
    {warm > 0.02 && <circle cx={960} cy={520} r={820} fill="url(#gAmber)" opacity={0.18 * warm + 0.06 * Math.sin(frame * 0.05)} />}
  </g>
);

/* ---------- glass box with the key, hanging by the board ---------- */
export const GlassBox: React.FC<{x: number; y: number; s?: number; frame?: number; glow?: number}> = ({x, y, s = 1, frame = 0, glow = 0.5}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {glow > 0 && <circle cx={0} cy={0} r={220} fill="url(#gKey)" opacity={clamp01(glow) * 0.55} />}
    <line x1={0} y1={-160} x2={0} y2={-96} stroke="#8b8b98" strokeWidth={8} />
    <rect x={-120} y={-96} width={240} height={190} rx={16} fill="#bfe9ff" opacity={0.14} stroke={C.ink} strokeWidth={12} />
    <rect x={-120} y={-96} width={240} height={190} rx={16} fill="none" stroke="#b8e4ff" strokeWidth={4} opacity={0.5} />
    <g transform="translate(0,0) rotate(-10) scale(0.42)">
      <circle cx={-120} cy={0} r={76} fill="none" stroke={C.amber} strokeWidth={34} />
      <circle cx={-120} cy={0} r={32} fill="#120d33" />
      <rect x={-60} y={-24} width={300} height={48} rx={20} fill="url(#gBrass)" stroke={C.ink} strokeWidth={10} />
      <rect x={190} y={16} width={30} height={64} rx={7} fill="url(#gBrass)" stroke={C.ink} strokeWidth={8} />
    </g>
    <rect x={-130} y={90} width={260} height={26} rx={8} fill="#3a2a20" stroke={C.ink} strokeWidth={8} />
  </g>
);

/* ================= NEW EPISODE: things, gate, shop, phone ================= */
export const NAME = 'حسن';

// Generic prop with the engraved name.
export const Thing: React.FC<{kind: string; x: number; y: number; s?: number; rot?: number; glow?: number;
  frame?: number; showName?: number; stamp?: boolean; nameText?: string; blank?: boolean; wet?: number}> = ({
  kind, x, y, s = 1, rot = 0, glow = 0, frame = 0, showName = 1, stamp = false, nameText = NAME, blank = false, wet = 0,
}) => {
  const nm = showName > 0.01 && !blank ? (
    <text x={0} y={0} textAnchor="middle" fontFamily={FONT_TITLE} fontWeight={900} fill={stamp ? '#7a1f1f' : '#ffe2a6'}
      opacity={clamp01(showName)} fontSize={kind === 'paper' ? 54 : 40}>{nameText}</text>
  ) : null;
  let body: React.ReactNode = null;
  if (kind === 'charger') body = (
    <g>
      <rect x={-60} y={-80} width={120} height={150} rx={18} fill="#ece7dc" stroke={C.ink} strokeWidth={12} />
      <rect x={-28} y={-112} width={22} height={36} rx={5} fill="#b9b4aa" stroke={C.ink} strokeWidth={8} />
      <rect x={6} y={-112} width={22} height={36} rx={5} fill="#b9b4aa" stroke={C.ink} strokeWidth={8} />
      <path d="M 0 70 Q 60 130 20 190 Q -20 250 30 300" fill="none" stroke="#ece7dc" strokeWidth={14} strokeLinecap="round" />
      <g transform="translate(0,10) scale(0.62)">{nm}</g>
      <rect x={-60} y={-80} width={120} height={150} rx={18} fill="none" stroke={C.ink} strokeWidth={12} />
    </g>
  );
  if (kind === 'pen') body = (
    <g>
      <rect x={-170} y={-24} width={330} height={48} rx={20} fill="#2f6fd0" stroke={C.ink} strokeWidth={12} />
      <rect x={-170} y={-24} width={80} height={48} rx={18} fill="#1f4c96" stroke={C.ink} strokeWidth={12} />
      <path d="M 160 -18 L 205 0 L 160 18 Z" fill="#d9d2bd" stroke={C.ink} strokeWidth={10} strokeLinejoin="round" />
      <g transform="translate(10,-4) scale(0.5)">{nm}</g>
    </g>
  );
  if (kind === 'glass') body = (
    <g>
      <path d="M -70 -110 L 70 -110 L 48 110 Q 0 130 -48 110 Z" fill="#cfe8f2" opacity={0.55} stroke={C.ink} strokeWidth={12} strokeLinejoin="round" />
      <path d="M -58 -30 L 58 -30 L 40 100 Q 0 116 -40 100 Z" fill="#b5651d" opacity={0.85} />
      <rect x={-78} y={96} width={156} height={20} rx={8} fill="#8a6a3a" stroke={C.ink} strokeWidth={8} />
      <g transform="translate(0,-6) scale(0.58)">{nm}</g>
      {wet > 0.01 && <path d="M -80 -120 Q 0 -140 80 -120" fill="none" stroke="#bfe9ff" strokeWidth={8} opacity={wet} strokeDasharray="10 14" />}
    </g>
  );
  if (kind === 'envelope') body = (
    <g>
      <rect x={-190} y={-125} width={380} height={250} rx={10} fill="#b98a5c" stroke={C.ink} strokeWidth={12} />
      <path d="M -190 -125 L 0 30 L 190 -125" fill="none" stroke="#7a5636" strokeWidth={10} />
      <g transform="translate(100,80) scale(0.62)">{nm}</g>
    </g>
  );
  if (kind === 'inhaler') body = (
    <g>
      <rect x={-60} y={-150} width={86} height={190} rx={22} fill="#c9d4e6" stroke={C.ink} strokeWidth={12} />
      <rect x={-52} y={-142} width={70} height={60} rx={14} fill="#8a5aa8" />
      <path d="M -46 30 L 70 30 Q 100 30 100 70 L 100 120 Q 100 150 66 150 L -20 150 Q -50 150 -50 116 Z" fill="#3f7bbf" stroke={C.ink} strokeWidth={12} strokeLinejoin="round" />
      <g transform="translate(24,96) scale(0.5)">{nm}</g>
    </g>
  );
  if (kind === 'bread') body = (
    <g>
      <ellipse cx={0} cy={0} rx={180} ry={140} fill="#d9a45a" stroke={C.ink} strokeWidth={12} />
      <ellipse cx={-40} cy={-30} rx={150} ry={110} fill="#e6b877" opacity={0.7} />
      {[[-90, 40], [60, -50], [90, 60], [-20, -70]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={10} fill="#b9853f" opacity={0.7} />)}
      <g transform="translate(0,14) scale(0.75)">{nm}</g>
    </g>
  );
  if (kind === 'box') body = (
    <g>
      <rect x={-190} y={-130} width={380} height={260} rx={12} fill="#c79a62" stroke={C.ink} strokeWidth={12} />
      <rect x={-190} y={-130} width={380} height={44} fill="#a87d49" stroke={C.ink} strokeWidth={10} />
      <line x1={0} y1={-86} x2={0} y2={130} stroke="#8f693c" strokeWidth={8} />
      <g transform="translate(0,6) scale(0.95)">{nm}</g>
    </g>
  );
  if (kind === 'pencil') body = (
    <g>
      <rect x={-150} y={-18} width={270} height={36} rx={8} fill="#e2b93a" stroke={C.ink} strokeWidth={10} />
      <path d="M 120 -16 L 170 0 L 120 16 Z" fill="#e8d7b0" stroke={C.ink} strokeWidth={8} strokeLinejoin="round" />
      <rect x={-170} y={-18} width={40} height={36} rx={8} fill="#e2687a" stroke={C.ink} strokeWidth={8} />
      <g transform="translate(0,-2) scale(0.42)">{nm}</g>
    </g>
  );
  if (kind === 'paper') body = (
    <g>
      <rect x={-210} y={-150} width={420} height={300} rx={8} fill="#f4efe0" stroke={C.ink} strokeWidth={12} />
      {[0, 1, 2, 3].map((i) => <line key={i} x1={-170} y1={-90 + i * 52} x2={i === 2 ? 40 : 170} y2={-90 + i * 52} stroke="#9a93a8" strokeWidth={6} />)}
      {!blank && <g transform="translate(120,34) scale(0.8)">{nm}</g>}
      {blank && <line x1={40} y1={70} x2={170} y2={70} stroke="#9a93a8" strokeWidth={6} strokeDasharray="14 12" />}
    </g>
  );
  if (kind === 'book') body = (
    <g>
      <rect x={-190} y={-130} width={380} height={260} rx={10} fill="#2f6f7a" stroke={C.ink} strokeWidth={12} />
      <rect x={-170} y={-110} width={340} height={220} rx={6} fill="#f0ead3" stroke={C.ink} strokeWidth={8} />
      <line x1={0} y1={-110} x2={0} y2={110} stroke="#b3ab90" strokeWidth={6} />
    </g>
  );
  if (kind === 'headphones') body = (
    <g>
      <path d="M -120 -40 Q -120 -170 0 -170 Q 120 -170 120 -40" fill="none" stroke="#2f2a4e" strokeWidth={26} strokeLinecap="round" />
      <rect x={-160} y={-60} width={70} height={120} rx={24} fill="#3a3560" stroke={C.ink} strokeWidth={10} />
      <rect x={90} y={-60} width={70} height={120} rx={24} fill="#3a3560" stroke={C.ink} strokeWidth={10} />
      <g transform="translate(0,120) scale(0.6)">{nm}</g>
    </g>
  );
  if (kind === 'jacket') body = (
    <g>
      <path d="M -170 -120 L -60 -160 L 0 -110 L 60 -160 L 170 -120 L 150 130 L 50 120 L 40 20 L -40 20 L -50 120 L -150 130 Z" fill="#2f8f88" stroke={C.ink} strokeWidth={12} strokeLinejoin="round" />
      <g transform="translate(0,-40) scale(0.62)">{nm}</g>
    </g>
  );
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
      {glow > 0.01 && <circle cx={0} cy={0} r={260} fill="url(#gKey)" opacity={clamp01(glow) * (0.75 + 0.25 * Math.sin(frame * 0.09))} />}
      {body}
    </g>
  );
};

/* big wooden alley gate with a carved name */
export const GateDoor: React.FC<{x?: number; y?: number; s?: number; name?: string; glow?: number; frame?: number;
  nameOpacity?: number; planks?: number}> = ({x = 960, y = 900, s = 1, name = NAME, glow = 0, frame = 0, nameOpacity = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M -480 0 L -480 -470 Q 0 -760 480 -470 L 480 0 Z" fill="#1b1438" stroke={C.ink} strokeWidth={18} />
    <rect x={-430} y={-520} width={424} height={520} rx={10} fill="#4a3324" stroke={C.ink} strokeWidth={14} />
    <rect x={6} y={-520} width={424} height={520} rx={10} fill="#422d20" stroke={C.ink} strokeWidth={14} />
    {[-360, -280, -200, -120, 80, 160, 240, 320].map((px, i) => (
      <line key={i} x1={px} y1={-512} x2={px} y2={-6} stroke="#2c1c12" strokeWidth={5} opacity={0.6} />
    ))}
    <rect x={-18} y={-520} width={36} height={520} fill="#2c1c12" />
    <circle cx={-50} cy={-200} r={24} fill="#8b6b3a" stroke={C.ink} strokeWidth={8} />
    <circle cx={50} cy={-200} r={24} fill="#8b6b3a" stroke={C.ink} strokeWidth={8} />
    {glow > 0.01 && <circle cx={0} cy={-300} r={330} fill="url(#gKey)" opacity={clamp01(glow) * (0.6 + 0.15 * Math.sin(frame * 0.08))} />}
    <text x={0} y={-250} textAnchor="middle" fontFamily={FONT_TITLE} fontWeight={900} fontSize={150} fill="#ffd98a"
      opacity={nameOpacity} style={{letterSpacing: 0}}>{name}</text>
  </g>
);

/* Abu Safaa's shop: shelves, jars, counter, sign board area */
export const ShopBg: React.FC<{frame?: number; signText?: string; signColor?: string; signSub?: string}> = ({frame = 0, signText, signColor = '#ffe2a6', signSub}) => (
  <g>
    <rect x={-200} y={-200} width={2320} height={1480} fill="#171130" />
    <rect x={-200} y={-200} width={2320} height={110} fill="#0f0b24" />
    {/* shelves */}
    {[0, 1, 2, 3].map((r) => (
      <g key={r}>
        <rect x={1080} y={150 + r * 170} width={760} height={16} fill="#4a3626" stroke={C.ink} strokeWidth={8} />
        {Array.from({length: 7}).map((_, k) => (
          <g key={k}>
            <rect x={1100 + k * 104} y={150 + r * 170 - 70} width={70} height={70} rx={8}
              fill={['#3f6b52', '#7d3a3a', '#3a5f8a', '#b8862f'][(r + k) % 4]} stroke={C.ink} strokeWidth={7} />
            <rect x={1120 + k * 104} y={150 + r * 170 - 96} width={30} height={28} rx={5} fill="#d9d2bd" stroke={C.ink} strokeWidth={6} />
          </g>
        ))}
      </g>
    ))}
    {/* wall sign board */}
    <rect x={90} y={130} width={760} height={210} rx={14} fill="#3a2a20" stroke={C.ink} strokeWidth={14} />
    <rect x={112} y={152} width={716} height={166} rx={8} fill="#123a30" stroke={C.ink} strokeWidth={8} />
    {/* counter */}
    <rect x={-200} y={760} width={2320} height={140} fill="#3a2a20" stroke={C.ink} strokeWidth={14} />
    <rect x={-200} y={900} width={2320} height={240} fill="#241a1a" />
    {signText ? <text x={470} y={262} textAnchor="middle" fontFamily={FONT_TITLE} fontWeight={900} fontSize={58} fill={signColor}>{signText}</text> : null}
    {signSub ? <text x={470} y={348} textAnchor="middle" fontFamily={FONT_SANS} fontWeight={700} fontSize={30} fill="#bfe9d0">{signSub}</text> : null}
  </g>
);

/* phone showing a photo message (S01) */
export const PhonePhoto: React.FC<{x: number; y: number; s?: number; frame?: number}> = ({x, y, s = 1, frame = 0}) => (
  <g transform={`translate(${x},${y}) rotate(-4) scale(${s})`}>
    <circle cx={0} cy={0} r={520} fill="url(#gCool)" opacity={0.28} />
    <rect x={-230} y={-420} width={460} height={840} rx={52} fill="#1d1a33" stroke={C.ink} strokeWidth={18} />
    <rect x={-206} y={-386} width={412} height={770} rx={36} fill="#0e0c22" />
    <rect x={-206} y={-386} width={412} height={80} rx={36} fill="#211c44" />
    <circle cx={-150} cy={-346} r={26} fill="#7d3a3a" />
    <text x={-100} y={-334} fontFamily={FONT_TITLE} fontWeight={800} fontSize={32} fill="#fff3d6">سجاد</text>
    {/* photo bubble */}
    <rect x={-180} y={-260} width={360} height={300} rx={22} fill="#2a2450" stroke="#3a3366" strokeWidth={6} />
    <g transform="translate(0,-110)">
      <Thing kind="charger" x={0} y={0} s={1.15} rot={-8} showName={1} glow={0.7} frame={frame} />
    </g>
    <rect x={-120} y={-160} width={240} height={60} rx={18} fill="#3a3366" />
    <text x={0} y={-118} textAnchor="middle" fontFamily={FONT_BODY} fontWeight={700} fontSize={28} fill="#e7dcff">شوف الشاحن</text>
  </g>
);

/* old ledger */
export const Ledger: React.FC<{x: number; y: number; s?: number; frame?: number}> = ({x, y, s = 1, frame = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-360} y={-240} width={720} height={480} rx={14} fill="#6a4a2e" stroke={C.ink} strokeWidth={14} />
    <rect x={-330} y={-214} width={320} height={428} rx={8} fill="#e8d9a8" stroke={C.ink} strokeWidth={8} />
    <rect x={10} y={-214} width={320} height={428} rx={8} fill="#ddcb95" stroke={C.ink} strokeWidth={8} />
    <line x1={0} y1={-214} x2={0} y2={214} stroke={C.ink} strokeWidth={10} />
    {Array.from({length: 7}).map((_, i) => (
      <g key={i} opacity={0.55}>
        <line x1={-300} y1={-160 + i * 50} x2={-60} y2={-160 + i * 50} stroke="#8f7b4a" strokeWidth={6} />
        <line x1={50} y1={-160 + i * 50} x2={280} y2={-160 + i * 50} stroke="#8f7b4a" strokeWidth={6} />
      </g>
    ))}
    <circle cx={-200} cy={40} r={46} fill="#ffd98a" opacity={0.25 + 0.1 * Math.sin(frame * 0.1)} />
  </g>
);

/* spread map: houses around an alley, name-tags spreading */
export const SpreadMap: React.FC<{p?: number; frame?: number}> = ({p = 0, frame = 0}) => {
  const houses = [
    [300, 360], [640, 330], [1000, 340], [1360, 360], [1650, 420],
    [360, 740], [700, 760], [1080, 750], [1400, 760], [1640, 720],
  ];
  return (
    <g>
      <rect x={-200} y={-200} width={2320} height={1480} fill="#0d0a26" />
      <path d="M -200 560 L 2120 560" stroke="#1d1748" strokeWidth={130} />
      <path d="M 860 -200 L 860 1280" stroke="#1d1748" strokeWidth={80} />
      {houses.map(([hx, hy], i) => {
        const th = (i + 1) / (houses.length + 1);
        const on = clamp01((p - th * 0.9) / 0.12);
        return (
          <g key={i}>
            <rect x={hx - 130} y={hy - 90} width={260} height={180} rx={16} fill="#221b4d" stroke={C.ink} strokeWidth={10} />
            {on > 0.02 && <circle cx={hx} cy={hy} r={190} fill="url(#gKey)" opacity={on * 0.55} />}
            <text x={hx} y={hy + 26} textAnchor="middle" fontFamily={FONT_TITLE} fontWeight={900} fontSize={58}
              fill="#ffd98a" opacity={on}>حسن</text>
          </g>
        );
      })}
      <circle cx={860} cy={560} r={70} fill="#2f8f88" stroke={C.ink} strokeWidth={12} />
      <text x={860} y={575} textAnchor="middle" fontFamily={FONT_TITLE} fontWeight={900} fontSize={40} fill="#fff3d6">بيتك</text>
    </g>
  );
};
