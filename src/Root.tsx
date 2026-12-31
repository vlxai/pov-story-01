import React from 'react';
import {Composition, Still} from 'remotion';
import {PovStory} from './PovStory';
import {Thumbnail} from './Thumbnail';
import timing from './generated/timing.json';

const T: any = timing;

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="PovStory" component={PovStory} durationInFrames={Math.max(60, T.total_frames || 60)} fps={30} width={1920} height={1080} />
    <Still id="Thumbnail" component={Thumbnail} width={1280} height={720} />
  </>
);
