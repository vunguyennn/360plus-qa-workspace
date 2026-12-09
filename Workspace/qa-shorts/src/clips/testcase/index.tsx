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
import { SUBS, HOOK, HOOK_UNTIL, S, T, cue } from './script';

export const TESTCASE_FRAMES = T.total;
export const TESTCASE_SHEET = [
  0,
  ...S.flatMap((_, i) => i === 10 ? [.4, .56, .9].map(p => cue(i + 1, p)) : [cue(i + 1, .9)]),
  T.endStart + 75,
];

export const TestcaseClip: React.FC<{ silent?: boolean }> = ({ silent }) => (
  <AbsoluteFill style={{ background: theme.bg, fontFamily }}>
    <Backdrop />
    <Scenes />
    <Hook text={HOOK} until={HOOK_UNTIL} />
    <Sub lines={SUBS} hideUntil={HOOK_UNTIL} />
    <EndCard
      start={T.endStart}
      brand="360° Plus"
      tagline="AI soạn nháp, BA xác nhận"
      pill="QA viết case có thể kiểm chứng"
      cta="Thử quy trình test case"
    />
    {!silent && <VoiceTrack clip="testcase" items={T.items} total={T.total} sfx={SFX} />}
  </AbsoluteFill>
);
