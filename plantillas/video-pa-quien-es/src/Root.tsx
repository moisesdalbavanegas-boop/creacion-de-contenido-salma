import React from 'react';
import {Composition} from 'remotion';
import {PaQuien, TOTAL} from './PaQuien';
export const Root: React.FC = () => (
  <Composition id="PaQuien" component={PaQuien} durationInFrames={TOTAL} fps={30} width={1080} height={1920} />
);
