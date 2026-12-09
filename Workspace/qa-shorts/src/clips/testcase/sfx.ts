import type { Sfx } from '../../kit/VoiceTrack';
import { clicksOf } from '../../kit/Pointer';
import { sc, T } from './script';
import { P_SETUP, P_SOURCE, P_REVIEW } from './pointer';

// Sound effects lined up with the picture (frames).
export const SFX: Sfx[] = [
  // rows drop in
  { at: sc(1).start + 8, name: 'pop', vol: 0.35 },
  { at: sc(1).start + 20, name: 'pop', vol: 0.35 },
  // scan, AI draft
  { at: sc(2).start + 30, name: 'whoosh', vol: 0.25 },
  { at: sc(4).start, name: 'pop', vol: 0.45 },
  { at: sc(4).start + 8, name: 'chime', vol: 0.4 },
  // scene changes
  { at: sc(5).start - 8, name: 'whoosh', vol: 0.45 },
  { at: sc(6).start, name: 'whoosh', vol: 0.4 },
  { at: sc(7).start - 8, name: 'pop', vol: 0.4 },
  { at: sc(8).start - 8, name: 'whoosh', vol: 0.45 },
  // BA answer, updated case
  { at: sc(10).start, name: 'whoosh', vol: 0.4 },
  { at: sc(10).start + 90, name: 'pop', vol: 0.45 },
  { at: sc(10).start + 100, name: 'ding', vol: 0.4 },
  { at: sc(11).start - 12, name: 'whoosh', vol: 0.45 },
  { at: sc(11).start + 150, name: 'pop', vol: 0.45 },
  // roles
  { at: sc(12).start, name: 'whoosh', vol: 0.4 },
  { at: sc(12).start + 10, name: 'chime', vol: 0.4 },
  { at: sc(12).start + 60, name: 'whoosh', vol: 0.4 },
  // end card
  { at: T.endStart, name: 'whoosh', vol: 0.45 },
  { at: T.endStart + 6, name: 'chime', vol: 0.5 },
  { at: T.endStart + 8, name: 'pop', vol: 0.45 },
  // cursor taps
  ...[...clicksOf(P_SETUP), ...clicksOf(P_SOURCE)].map((at): Sfx => ({ at, name: 'click', vol: 0.5 })),
  ...clicksOf(P_REVIEW).map((at): Sfx => ({ at: at + 4, name: 'ding', vol: 0.35 })),
];
