import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring, useVideoConfig} from 'remotion';
import {C, FONT_BODY, FONT_SANS, FONT_TITLE, clamp01} from './art';
import timing from './generated/timing.json';

type CamKey = [number, number, number, number]; // [progress, scale, tx, ty]

export const Camera: React.FC<{dur: number; keys: CamKey[]; children: React.ReactNode}> = ({dur, keys, children}) => {
  const f = useCurrentFrame();
  const p = Math.min(0.9999, Math.max(0, f / Math.max(1, dur)));
  let i = 0;
  while (i < keys.length - 1 && p > keys[i + 1][0]) i++;
  const a = keys[i];
  const b = keys[Math.min(i + 1, keys.length - 1)];
  const k = b[0] === a[0] ? 0 : Math.min(1, Math.max(0, (p - a[0]) / (b[0] - a[0])));
  const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
  const sc = a[1] + (b[1] - a[1]) * e;
  const tx = a[2] + (b[2] - a[2]) * e;
  const ty = a[3] + (b[3] - a[3]) * e;
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080,
      transform: `translate(${tx}px, ${ty}px) scale(${sc})`, transformOrigin: '50% 50%'}}>
      {children}
    </div>
  );
};

export const Fade: React.FC<{dur: number}> = ({dur}) => {
  const f = useCurrentFrame();
  const inO = interpolate(f, [0, 5], [1, 0], {extrapolateRight: 'clamp'});
  const outO = interpolate(f, [Math.max(0, dur - 5), dur], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return <AbsoluteFill style={{backgroundColor: '#05030f', opacity: Math.max(inO, outO), pointerEvents: 'none'}} />;
};

export const Vignette: React.FC = () => (
  <>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 46%, rgba(0,0,0,0) 42%, rgba(4,2,14,0.55) 100%)', pointerEvents: 'none'}} />
    <AbsoluteFill style={{background: 'linear-gradient(to top, rgba(4,2,14,0.82) 0%, rgba(4,2,14,0.25) 16%, rgba(0,0,0,0) 30%)', pointerEvents: 'none'}} />
  </>
);

const SPEAKERS: Record<string, string> = {
  leila: 'د. ليلى', sajjad: 'سجاد', abu_safaa: 'أبو صفاء', zainab: 'زينب', kid: 'ولد أم صباح', you: 'أنت', mother: 'أمك',
};

export const Captions: React.FC = () => {
  const f = useCurrentFrame();
  const phrases: any[] = (timing as any).phrases || [];
  let cur: any = null;
  for (const p of phrases) {
    if (f >= p.start_f - 2 && f < p.end_f + 2) { cur = p; break; }
  }
  if (!cur) return null;
  const o = Math.min(
    interpolate(f, [cur.start_f - 2, cur.start_f + 2], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
    interpolate(f, [cur.end_f - 1, cur.end_f + 3], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
  );
  const name = SPEAKERS[cur.speaker] || '';
  return (
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 46, display: 'flex', justifyContent: 'center', pointerEvents: 'none'}}>
      <div dir="rtl" style={{maxWidth: 1560, padding: '14px 40px 18px', borderRadius: 22, background: 'rgba(8,6,24,0.74)',
        border: '2px solid rgba(255,220,150,0.18)', opacity: o, textAlign: 'center'}}>
        {name ? <span style={{fontFamily: FONT_TITLE, fontWeight: 800, fontSize: 34, color: '#ffc46b', marginLeft: 14}}>{name}:</span> : null}
        <span style={{fontFamily: FONT_SANS, fontWeight: 700, fontSize: 46, lineHeight: 1.5, color: '#fff7e2'}}>{cur.text}</span>
      </div>
    </div>
  );
};

export const Bubble: React.FC<{x: number; y: number; w?: number; at?: number; out?: number; text: string;
  name?: string; kind?: 'talk' | 'shout' | 'whisper'; tail?: 'right' | 'left' | 'none'; color?: string}> = ({
  x, y, w = 560, at = 0, out, text, name, kind = 'talk', tail = 'right', color = '#fff7e2',
}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: Math.max(0, f - at), fps, config: {damping: 14, stiffness: 180, mass: 0.7}});
  const o = out != null ? interpolate(f, [out - 4, out], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 1;
  if (f < at - 1) return null;
  const bg = kind === 'shout' ? 'rgba(60,12,20,0.92)' : kind === 'whisper' ? 'rgba(16,14,40,0.86)' : 'rgba(245,236,214,0.95)';
  const fg = kind === 'talk' ? '#1a1233' : '#fff7e2';
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o * Math.min(1, s * 1.2),
      transform: `scale(${0.86 + 0.14 * s})`, transformOrigin: tail === 'left' ? '0% 100%' : '100% 100%'}}>
      <div style={{background: bg, border: `5px solid ${C.ink}`, borderRadius: 26, padding: '14px 24px 16px',
        boxShadow: '0 10px 0 rgba(6,4,20,0.45)'}}>
        {name ? <div style={{fontFamily: FONT_TITLE, fontWeight: 800, fontSize: 28, color: kind === 'talk' ? '#7a4a10' : '#ffc46b', direction: 'rtl'}}>{name}</div> : null}
        <div dir="rtl" style={{fontFamily: FONT_BODY, fontWeight: 700, fontSize: kind === 'shout' ? 46 : 42, lineHeight: 1.45, color: fg}}>{text}</div>
      </div>
    </div>
  );
};

export const ChalkText: React.FC<{x: number; y: number; w?: number; at?: number; out?: number; text: string;
  size?: number; color?: string; font?: string; align?: 'center' | 'right' | 'left'; glow?: boolean; rotate?: number; weight?: number}> = ({
  x, y, w = 600, at = 0, out, text, size = 64, color = C.chalk, font = FONT_TITLE, align = 'center', glow = true, rotate = 0, weight = 800,
}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: Math.max(0, f - at), fps, config: {damping: 16, stiffness: 140, mass: 0.8}});
  const o = out != null ? interpolate(f, [out - 5, out], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 1;
  if (f < at - 1) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o * Math.min(1, s * 1.25),
      transform: `rotate(${rotate}deg) scale(${0.9 + 0.1 * s})`, textAlign: align, direction: 'rtl'}}>
      <span style={{fontFamily: font, fontWeight: weight, fontSize: size, color,
        textShadow: glow ? `0 0 18px ${color}66, 0 0 4px rgba(0,0,0,0.6)` : '0 4px 0 rgba(0,0,0,0.45)'}}>{text}</span>
    </div>
  );
};

export const RuleCard: React.FC<{x: number; y: number; w: number; at: number; num: string; text: string; color?: string}> = ({
  x, y, w, at, num, text, color = C.amber,
}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: Math.max(0, f - at), fps, config: {damping: 15, stiffness: 150, mass: 0.7}});
  if (f < at - 1) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: Math.min(1, s * 1.3),
      transform: `translateX(${(1 - s) * 60}px)`}}>
      <div dir="rtl" style={{display: 'flex', alignItems: 'center', gap: 22, background: 'rgba(10,8,28,0.78)',
        border: `4px solid ${color}`, borderRadius: 24, padding: '20px 28px'}}>
        <div style={{flex: '0 0 auto', width: 76, height: 76, borderRadius: 38, background: color, color: C.ink,
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT_TITLE, fontWeight: 900, fontSize: 44}}>{num}</div>
        <div style={{fontFamily: FONT_TITLE, fontWeight: 800, fontSize: 46, color: '#fff7e2', lineHeight: 1.4}}>{text}</div>
      </div>
    </div>
  );
};

export const TitleCard: React.FC<{at: number; line1: string; line2: string; sub?: string; atSub?: number}> = ({at, line1, line2, sub, atSub}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s1 = spring({frame: Math.max(0, f - at), fps, config: {damping: 18, stiffness: 120, mass: 0.9}});
  const s2 = spring({frame: Math.max(0, f - at - 10), fps, config: {damping: 18, stiffness: 120, mass: 0.9}});
  const o = interpolate(f, [at, at + 10], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center', opacity: o, background: 'rgba(5,3,18,0.55)', direction: 'rtl'}}>
      <div style={{fontFamily: FONT_TITLE, fontWeight: 900, fontSize: 96, color: '#fff3d6', opacity: Math.min(1, s1 * 1.2),
        transform: `scale(${0.92 + 0.08 * s1})`, textShadow: '0 8px 0 rgba(0,0,0,0.45)', textAlign: 'center'}}>{line1}</div>
      <div style={{fontFamily: FONT_TITLE, fontWeight: 900, fontSize: 96, color: C.amber, opacity: Math.min(1, s2 * 1.2),
        transform: `scale(${0.92 + 0.08 * s2})`, textShadow: '0 8px 0 rgba(0,0,0,0.45)', textAlign: 'center', marginTop: 8}}>{line2}</div>
      {sub ? <div style={{marginTop: 34, fontFamily: FONT_BODY, fontWeight: 700, fontSize: 46, color: '#dcd2f5', letterSpacing: 2}}>{sub}</div> : null}
    </div>
  );
};

export const Tag: React.FC<{x: number; y: number; at?: number; text: string; color?: string; size?: number}> = ({x, y, at = 0, text, color = '#ffd98a', size = 34}) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [at, at + 8], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  if (f < at) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: o, direction: 'rtl'}}>
      <div style={{fontFamily: FONT_TITLE, fontWeight: 800, fontSize: size, color, background: 'rgba(8,6,24,0.72)',
        border: `3px solid ${color}55`, borderRadius: 14, padding: '6px 18px'}}>{text}</div>
    </div>
  );
};
