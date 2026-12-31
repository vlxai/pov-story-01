import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import timing from './generated/timing.json';
import {SCENES} from './scenes';
import {Captions} from './ui';

const T: any = timing;

export const PovStory: React.FC = () => {
  const scenes: any[] = T.scenes || [];
  const phrases: any[] = T.phrases || [];
  return (
    <AbsoluteFill style={{backgroundColor: '#05030f'}}>
      {scenes.map((s) => {
        const dur = Math.max(1, s.end_f - s.start_f);
        const ph = phrases.filter((p) => p.scene === s.id).map((p) => Math.max(0, p.start_f - s.start_f));
        const Comp = SCENES[s.id];
        if (!Comp) return null;
        return (
          <Sequence key={s.id} from={s.start_f} durationInFrames={dur}>
            <Comp dur={dur} ph={ph} />
          </Sequence>
        );
      })}
      <Captions />
    </AbsoluteFill>
  );
};
