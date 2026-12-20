import React from 'react';
import {Composition} from 'remotion';
import {Donde, FPS, DURACION} from './Donde';
export const Root: React.FC = () => <Composition id="Donde" component={Donde} durationInFrames={Math.round(DURACION*FPS)} fps={FPS} width={1080} height={1920}/>;
