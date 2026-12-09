import React from 'react';
import { AbsoluteFill } from 'remotion';
import { theme } from '../../theme';
import { fontFamily } from '../../font';
import { Sub } from '../../kit/Sub';
import { Hook } from '../../kit/Hook';
import { EndCard } from '../../kit/EndCard';
import { VoiceTrack } from '../../kit/VoiceTrack';
import { Backdrop } from '../../kit/Fx';
import { Scenes } from './Scenes';
import { SFX } from './sfx';
import { SUBS, HOOK, HOOK_UNTIL, T } from './script';

export const TESTCASE_FRAMES = T.total;
export const TESTCASE_SHEET = [100, 235, 610, 790, 945, 1190, 1520, 1580];

export const TestcaseClip: React.FC<{ silent?: boolean }> = ({ silent }) => (
  <AbsoluteFill style={{ background: theme.bg, fontFamily }}>
    <Backdrop />
    <Scenes />
    <Hook text={HOOK} until={HOOK_UNTIL} />
    <Sub lines={SUBS} hideUntil={HOOK_UNTIL} />
    <EndCard
      start={T.endStart}
      brand="360° Plus"
      tagline="AI soạn nháp, QA và BA xác nhận"
      pill="Thử với một nhóm tính năng"
      cta="Thử quy trình test case"
    />
    {!silent && <VoiceTrack clip="testcase" items={T.items} total={T.total} sfx={SFX} />}
  </AbsoluteFill>
);
