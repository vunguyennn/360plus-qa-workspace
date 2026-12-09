import React from 'react';
import { Sequence, staticFile, interpolate, useCurrentFrame } from 'remotion';
import { Audio } from '@remotion/media';

export type VoiceItem = { start: number; dur: number; file: string };
export type Sfx = { at: number; name: 'pop' | 'click' | 'whoosh' | 'chime' | 'ding'; vol?: number };

// Voice per sentence + music ducked to 0.28 while talking (6-frame ramps), faded out at the end.
export const VoiceTrack: React.FC<{
  clip: string;
  items: VoiceItem[];
  total: number;
  music?: string;
  musicBase?: number;
  sfx?: Sfx[];
}> = ({ clip, items, total, music = 'music.mp3', musicBase = 0.9, sfx = [] }) => {
  const f = useCurrentFrame();
  let talk = 0;
  for (const it of items) {
    const w = interpolate(f, [it.start - 6, it.start, it.start + it.dur, it.start + it.dur + 6], [0, 1, 1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    talk = Math.max(talk, w);
  }
  const duck = 1 - 0.72 * talk;
  const fade = interpolate(f, [total - 24, total], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <>
      <Audio src={staticFile(music)} volume={musicBase * duck * fade} loop />
      {items.map((it, i) => (
        <Sequence key={i} from={it.start} durationInFrames={it.dur + 2} layout="none">
          <Audio src={staticFile(`${clip}/${it.file}`)} />
        </Sequence>
      ))}
      {sfx.map((s, i) => (
        <Sequence key={`x${i}`} from={Math.max(0, s.at)} durationInFrames={30} layout="none">
          <Audio src={staticFile(`sfx/${s.name}.mp3`)} volume={s.vol ?? 0.5} />
        </Sequence>
      ))}
    </>
  );
};
