import { BEATS } from './Beats';
import React from 'react';
import { AbsoluteFill, Sequence, staticFile, interpolate, useCurrentFrame } from 'remotion';
import { Audio } from '@remotion/media';
import { theme } from '../../theme';
import { fontFamily } from '../../font';
import { Sub } from '../../kit/Sub';
import { Hook } from '../../kit/Hook';
import { EndCard } from '../../kit/EndCard';
import { Backdrop } from '../../kit/Fx';
import type { Sfx } from '../../kit/VoiceTrack';
import { Scenes, ChapterBar, Caption } from './Scenes';
import { SC, T, HOOK, HOOK_UNTIL, appear } from './data';

export const SMARTPHONE_FRAMES = T.total;

// Top pill = the scene headline; the accent goes on its last word.
const accent = (h: string) => {
  const w = h.split(' ');
  if (w.length === 1) return `*${h}*`;
  return `${w.slice(0, -1).join(' ')} *${w[w.length - 1]}*`;
};
const SUBS = SC.map((s, i) => ({
  start: s.start,
  end: (SC[i + 1]?.start ?? s.speechEnd + 14) - 10,
  text: accent(s.headline),
  tone: s.first ? ('grad' as const) : ('card' as const),
}));

const SFX: Sfx[] = SC.flatMap((s) => [
  { at: s.t0 + 2, name: s.first ? ('chime' as const) : ('swipe' as const), vol: s.first ? 0.4 : 0.28 },
  ...s.points.map((_, k) => ({ at: appear(s, k, s.points.length), name: 'pop' as const, vol: 0.2 })),
]);
const SPOKEN = SC.flatMap((s) => s.sentences);

const Voice: React.FC = () => {
  const f = useCurrentFrame();
  let talk = 0;
  for (const it of SPOKEN) {
    if (f < it.start - 8 || f > it.end + 8) continue;
    talk = Math.max(talk, interpolate(f, [it.start - 6, it.start, it.end, it.end + 6], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
  }
  const fade = interpolate(f, [T.total - 24, T.total], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <>
      <Audio src={staticFile('music.mp3')} volume={0.7 * (1 - 0.72 * talk) * fade} loop />
      <Audio src={staticFile('smartphone/narration.wav')} />
      {SFX.map((s, i) => (
        <Sequence key={i} from={Math.max(0, s.at)} durationInFrames={30} layout="none">
          <Audio src={staticFile(`sfx/${s.name}.mp3`)} volume={s.vol ?? 0.5} />
        </Sequence>
      ))}
    </>
  );
};

// One frame per scene kind, plus the hook, a chapter change and the end card.
const firstOf = (kind: string) => SC.find((s) => s.kind === kind)!;
export const SMARTPHONE_SHEET = [
  20,
  ...['device', 'flow', 'prompt', 'path', 'quiz', 'compare', 'week', 'review'].map((k) => {
    const s = firstOf(k);
    return s.t0 + Math.min(260, Math.round((s.speechEnd - s.t0) * 0.9));
  }),
  SC.find((s) => s.headline === 'Foundation')!.t0 + 200,
  SC.find((s) => s.week === 5)!.t0 + 160,
  SC.find((s) => /QA Lead trao đổi/.test(s.headline))!.t0 + 200,
  SC.find((s) => s.pause > 0)!.speechEnd + 60,
  T.endStart + 80,
];

// Every beat (one illustration per group of sentences) at ~80% of its length, for visual review.
export const SMARTPHONE_BEATS: { scene: number; beat: number; frame: number }[] = SC.flatMap((s) => {
  const b = BEATS[s.idx];
  const st = b.map(([si, , off], i) => (i === 0 ? s.t0 : s.sentences[si].start + (off ?? 0)));
  return b.map((_, i) => {
    const end = i + 1 < b.length ? st[i + 1] : s.pause ? s.end - 14 : s.speechEnd;
    return { scene: s.idx, beat: i, frame: Math.round(st[i] + (end - st[i]) * 0.8) };
  });
});
export const SMARTPHONE_ALL = [] as number[][];

export const SmartphoneClip: React.FC<{ silent?: boolean }> = ({ silent }) => (
  <AbsoluteFill style={{ background: theme.bg, fontFamily }}>
    <Backdrop />
    <ChapterBar />
    <Scenes />
    <Caption />
    <Hook text={HOOK} until={HOOK_UNTIL} />
    <Sub lines={SUBS} hideUntil={HOOK_UNTIL} />
    <EndCard
      start={T.endStart}
      brand="360° Plus"
      tagline="Từ ngày đầu đến task thực tế"
      pill="Lộ trình 8 tuần"
      cta="Thử lộ trình Smartphone"
    />
    {!silent && <Voice />}
  </AbsoluteFill>
);
