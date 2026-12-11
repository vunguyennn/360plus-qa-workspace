import React from 'react';
import {AbsoluteFill, Composition, registerRoot, Sequence} from 'remotion';
import {FPS, H, W} from './theme';
import {BroadcastVerification, beats, TOTAL} from './clips/broadcast-verification';

const frames = [0, ...beats.filter(({part}) => part === 0).map(({from}) => from + 115), TOTAL - 24];
const columns = 4;
const cell = 240;
const height = Math.round(H * cell / W);
const Sheet: React.FC = () => (
  <AbsoluteFill style={{background: '#cfd3d9'}}>
    {frames.map((frame, index) => (
      <div key={frame} style={{
        position: 'absolute', top: 8 + Math.floor(index / columns) * (height + 8),
        left: 8 + (index % columns) * (cell + 8), width: cell, height, overflow: 'hidden',
      }}>
        <div style={{width: W, height: H, transform: `scale(${cell / W})`, transformOrigin: '0 0'}}>
          <Sequence from={-frame} layout="none"><BroadcastVerification /></Sequence>
        </div>
      </div>
    ))}
  </AbsoluteFill>
);

const Root: React.FC = () => (
  <>
    <Composition id="broadcast-verification" component={BroadcastVerification} width={W} height={H} fps={FPS} durationInFrames={TOTAL} />
    <Composition id="broadcast-verification-sheet" component={Sheet} width={columns * (cell + 8) + 8}
      height={Math.ceil(frames.length / columns) * (height + 8) + 8} fps={FPS} durationInFrames={1} />
  </>
);

registerRoot(Root);
