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
import { SUBS, HOOK, HOOK_UNTIL, T, sc, nw } from './script';

export const TRAINING_FRAMES = T.total;
export const TRAINING_SHEET = [
  30, nw(2).start + 90, sc(2).start + 60, sc(3).start + 60,
  nw(5).start + 130, sc(4).start + 110, nw(7).start + 100, sc(5).start + 100,
  nw(9).start + 90, nw(10).start + 90, nw(11).start + 100, nw(12).start + 60,
  sc(7).start + 70, nw(17).start + 90, nw(18).start + 100, sc(10).start + 140,
  sc(11).start + 150, sc(13).start + 90, nw(23).start + 110, sc(14).start + 120,
];

export const TrainingClip: React.FC<{ silent?: boolean }> = ({ silent }) => (
  <AbsoluteFill style={{ background: theme.bg, fontFamily }}>
    <Backdrop />
    <Scenes />
    <Hook text={HOOK} until={HOOK_UNTIL} />
    <Sub lines={SUBS} hideUntil={HOOK_UNTIL} />
    <EndCard
      start={T.endStart}
      brand="360° Plus"
      tagline="Học theo lộ trình, có người hướng dẫn"
      pill="Thử với một nhóm tính năng"
      cta="Thử lộ trình training QA"
    />
    {!silent && <VoiceTrack clip="training" items={T.items} total={T.total} sfx={SFX} />}
  </AbsoluteFill>
);
