import React from 'react';
import {Composition} from 'remotion';
import {Salmita} from './Video';
export const Root: React.FC = () => (
  <Composition id="Salmita" component={Salmita} durationInFrames={510} fps={30} width={1080} height={1920} />
);
