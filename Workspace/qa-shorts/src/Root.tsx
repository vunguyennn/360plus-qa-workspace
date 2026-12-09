import React from 'react';
import { Composition, Sequence, AbsoluteFill } from 'remotion';
import { W, H, FPS } from './theme';
import { TestcaseClip, TESTCASE_FRAMES, TESTCASE_SHEET } from './clips/testcase';

const SCALE = 0.3;
const Sheet: React.FC<{ Clip: React.FC<{ silent?: boolean }>; frames: number[] }> = ({ Clip, frames }) => (
  <AbsoluteFill style={{ background: '#cfd3d9' }}>
    {frames.map((fr, i) => (
      <div
        key={i}
        style={{
          position: 'absolute',
          left: 10 + (i % 4) * (W * SCALE + 10),
          top: 10 + Math.floor(i / 4) * (H * SCALE + 10),
          width: W * SCALE,
          height: H * SCALE,
          overflow: 'hidden',
        }}
      >
        <div style={{ width: W, height: H, transform: `scale(${SCALE})`, transformOrigin: '0 0', position: 'relative' }}>
          <Sequence from={-fr} layout="none"><Clip silent /></Sequence>
        </div>
      </div>
    ))}
  </AbsoluteFill>
);

export const Root: React.FC = () => (
  <>
    <Composition id="testcase" component={TestcaseClip} width={W} height={H} fps={FPS} durationInFrames={TESTCASE_FRAMES} />
    <Composition
      id="testcase-sheet"
      component={() => <Sheet Clip={TestcaseClip} frames={TESTCASE_SHEET} />}
      width={Math.round(4 * (W * SCALE + 10) + 10)}
      height={Math.round(2 * (H * SCALE + 10) + 10)}
      fps={FPS}
      durationInFrames={1}
    />
  </>
);
