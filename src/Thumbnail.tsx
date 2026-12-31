import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, Defs, Street, GateDoor, Thing, FONT_TITLE} from './art';

export const Thumbnail: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: '#06041a'}}>
    <svg viewBox="0 0 1280 720" width={1280} height={720} style={{position: 'absolute', left: 0, top: 0}}>
      <Defs />
      <g transform="scale(0.6667)">
        <Street frame={30} lit={0} litZainab={0} pharm={0} lamp={0} showLamp={false} heads={0} dim={0.55} />
        <GateDoor x={1250} y={1000} s={0.78} glow={0.55} frame={30} />
        <Thing kind="charger" x={330} y={760} s={0.9} rot={-10} glow={0.4} frame={30} />
      </g>
      <rect x={0} y={0} width={1280} height={360} fill="url(#thumbFade)" />
      <defs>
        <linearGradient id="thumbFade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#05031a" stopOpacity="0.97" />
          <stop offset="0.7" stopColor="#05031a" stopOpacity="0.78" />
          <stop offset="1" stopColor="#05031a" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
    <div dir="rtl" style={{position: 'absolute', left: 0, right: 0, top: 22, textAlign: 'center'}}>
      <div style={{fontFamily: FONT_TITLE, fontWeight: 900, fontSize: 86, lineHeight: 1.25, color: '#fff3d6', textShadow: '0 8px 0 rgba(0,0,0,0.55)'}}>ماذا لو انطبع اسمك</div>
      <div style={{fontFamily: FONT_TITLE, fontWeight: 900, fontSize: 90, lineHeight: 1.28, color: '#ffc46b', textShadow: '0 8px 0 rgba(0,0,0,0.55)'}}>على كل شي تعطيه؟</div>
    </div>
    <div dir="rtl" style={{position: 'absolute', left: 0, right: 0, bottom: 22, textAlign: 'center'}}>
      <div style={{fontFamily: FONT_TITLE, fontWeight: 800, fontSize: 34, color: '#fff3d6', textShadow: '0 4px 0 rgba(0,0,0,0.6)'}}>وما ينمحي… إلا إذا رجع الغرض لإيدك</div>
    </div>
  </AbsoluteFill>
);
