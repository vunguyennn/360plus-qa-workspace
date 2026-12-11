import React from 'react';
import { Composition, Sequence, AbsoluteFill } from 'remotion';
import { W, H, FPS } from './theme';
import { TestcaseClip, TESTCASE_FRAMES, TESTCASE_SHEET } from './clips/testcase';
import { TrainingClip, TRAINING_FRAMES, TRAINING_SHEET } from './clips/training';
import { SmartphoneClip, SMARTPHONE_FRAMES, SMARTPHONE_SHEET, SMARTPHONE_ALL } from './clips/smartphone';

const SCALE = 0.3;
const sheetW = Math.round(4 * (W * SCALE + 10) + 10);
const sheetH = (n: number) => Math.round(Math.ceil(n / 4) * (H * SCALE + 10) + 10);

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
      width={sheetW}
      height={sheetH(TESTCASE_SHEET.length)}
      fps={FPS}
      durationInFrames={1}
    />
    <Composition id="training" component={TrainingClip} width={W} height={H} fps={FPS} durationInFrames={TRAINING_FRAMES} />
    <Composition
      id="training-sheet"
      component={() => <Sheet Clip={TrainingClip} frames={TRAINING_SHEET} />}
      width={sheetW}
      height={sheetH(TRAINING_SHEET.length)}
      fps={FPS}
      durationInFrames={1}
    />
    <Composition id="smartphone" component={SmartphoneClip} width={W} height={H} fps={FPS} durationInFrames={SMARTPHONE_FRAMES} />
    <Composition
      id="smartphone-sheet"
      component={() => <Sheet Clip={SmartphoneClip} frames={SMARTPHONE_SHEET} />}
      width={sheetW}
      height={sheetH(SMARTPHONE_SHEET.length)}
      fps={FPS}
      durationInFrames={1}
    />
    {SMARTPHONE_ALL.map((fr, i) => (
      <Composition
        key={i}
        id={`smartphone-all-${i}`}
        component={() => <Sheet Clip={SmartphoneClip} frames={fr} />}
        width={sheetW}
        height={sheetH(fr.length)}
        fps={FPS}
        durationInFrames={1}
      />
    ))}
  </>
);
