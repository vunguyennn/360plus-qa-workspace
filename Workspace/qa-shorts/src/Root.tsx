import {SmartphoneOverviewComp} from './clips/smartphone-overview';
import { RegisterV9Comp } from './clips/register-v9';
import React from 'react';
import { Composition, Sequence, AbsoluteFill } from 'remotion';
import { W, H, FPS } from './theme';
import { Landscape, LW, LH } from './Landscape';
import { WideMockComp } from './WideMock';
import { DeviceRegisterMobileFullComp } from './clips/device-register-mobile/Full';
import { DeviceRegisterMobilePreviewComp } from './clips/device-register-mobile';
import { TrainingWidePreviewComp } from './clips/training/wide';
import { FourTabs } from './clips/smartphone-four-tabs';
import { FourTabsFinal } from './clips/four-tabs-v3';
import { FourTabsFinalV4 } from './clips/four-tabs-v4';
import { FourTabsFinalV5 } from './clips/four-tabs-v5';
import { DeviceMoveV6Comp } from './clips/device-move-v6';
import { BroadcastEventsComp } from './clips/broadcast-events';
import { SosRuleComp } from './clips/sos-rule';
import { BroadcastWidePreviewComp } from './clips/bcevent/wide';
import { TestcaseClip, TESTCASE_FRAMES, TESTCASE_SHEET } from './clips/testcase';
import { TrainingClip, TRAINING_FRAMES, TRAINING_SHEET } from './clips/training';
import { BcEventClip, BCEVENT_FRAMES, BCEVENT_SHEET, BCEVENT_BEATS } from './clips/bcevent';
import { BcFlowClip, BCFLOW_FRAMES, BCFLOW_SHEET, BCFLOW_BEATS } from './clips/bcflow';
import { SmartphoneClip, SMARTPHONE_FRAMES, SMARTPHONE_SHEET, SMARTPHONE_ALL, SMARTPHONE_BEATS } from './clips/smartphone';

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

const HeroSheet: React.FC<{ frames: number[]; Clip?: React.FC<{ silent?: boolean }> }> = ({ frames, Clip = SmartphoneClip }) => (
  <AbsoluteFill style={{ background: '#cfd3d9' }}>
    {frames.map((fr, i) => (
      <div key={i} style={{ position: 'absolute', left: 10 + (i % 3) * 450, top: 10 + Math.floor(i / 3) * 430, width: 440, height: 420, overflow: 'hidden', background: '#fff' }}>
        <div style={{ width: W, height: H, transform: 'translate(-50px, -295px) scale(0.5)', transformOrigin: '0 0', position: 'relative' }}>
          <Sequence from={-fr} layout="none"><Clip silent /></Sequence>
        </div>
      </div>
    ))}
  </AbsoluteFill>
);
const HS_N = 18;
const HS_COUNT = Math.ceil(SMARTPHONE_BEATS.length / HS_N);
const BC_COUNT = Math.ceil(BCEVENT_BEATS.length / HS_N);
const BF_COUNT = Math.ceil(BCFLOW_BEATS.length / HS_N);

export const Root: React.FC = () => (
  <>
    <WideMockComp />
    <SosRuleComp />
    <DeviceMoveV6Comp />
    <FourTabs />
    <FourTabsFinal />
    <FourTabsFinalV4 />
    <FourTabsFinalV5 />
    <BroadcastEventsComp />
    <SmartphoneOverviewComp />
    <RegisterV9Comp />
    <TrainingWidePreviewComp />
    <DeviceRegisterMobilePreviewComp />
    <DeviceRegisterMobileFullComp />
    <BroadcastWidePreviewComp />
    {([
      ['testcase', TestcaseClip, TESTCASE_FRAMES],
      ['training', TrainingClip, TRAINING_FRAMES],
      ['smartphone', SmartphoneClip, SMARTPHONE_FRAMES],
      ['bcevent', BcEventClip, BCEVENT_FRAMES],
      ['bcflow', BcFlowClip, BCFLOW_FRAMES],
    ] as const).map(([id, Clip, frames]) => (
      <Composition key={id} id={`${id}-wide`} component={() => <Landscape Clip={Clip} />} width={LW} height={LH} fps={FPS} durationInFrames={frames} />
    ))}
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
    <Composition id="bcevent" component={BcEventClip} width={W} height={H} fps={FPS} durationInFrames={BCEVENT_FRAMES} />
    <Composition
      id="bcevent-sheet"
      component={() => <Sheet Clip={BcEventClip} frames={BCEVENT_SHEET} />}
      width={sheetW}
      height={sheetH(BCEVENT_SHEET.length)}
      fps={FPS}
      durationInFrames={1}
    />
    <Composition id="bcflow" component={BcFlowClip} width={W} height={H} fps={FPS} durationInFrames={BCFLOW_FRAMES} />
    <Composition id="bcflow-sheet" component={() => <Sheet Clip={BcFlowClip} frames={BCFLOW_SHEET} />} width={sheetW} height={sheetH(BCFLOW_SHEET.length)} fps={FPS} durationInFrames={1} />
    {Array.from({ length: BF_COUNT }, (_, i) => {
      const fr = BCFLOW_BEATS.slice(i * HS_N, (i + 1) * HS_N).map((b) => b.frame);
      return <Composition key={i} id={`bcflow-hero-${i}`} component={() => <HeroSheet frames={fr} Clip={BcFlowClip} />} width={1360} height={Math.ceil(fr.length / 3) * 430 + 10} fps={FPS} durationInFrames={1} />;
    })}
    {Array.from({ length: BC_COUNT }, (_, i) => {
      const fr = BCEVENT_BEATS.slice(i * HS_N, (i + 1) * HS_N).map((b) => b.frame);
      return (
        <Composition key={i} id={`bcevent-hero-${i}`} component={() => <HeroSheet frames={fr} Clip={BcEventClip} />} width={1360} height={Math.ceil(fr.length / 3) * 430 + 10} fps={FPS} durationInFrames={1} />
      );
    })}
    {Array.from({ length: HS_COUNT }, (_, i) => {
      const fr = SMARTPHONE_BEATS.slice(i * HS_N, (i + 1) * HS_N).map((b) => b.frame);
      return (
        <Composition key={i} id={`smartphone-hero-${i}`} component={() => <HeroSheet frames={fr} />} width={1360} height={Math.ceil(fr.length / 3) * 430 + 10} fps={FPS} durationInFrames={1} />
      );
    })}
  </>
);
