import type { Sfx } from '../../kit/VoiceTrack';
import { clicksOf } from '../../kit/Pointer';
import { sc, nw, T } from './script';
import { P_PICK } from './pointer';

// Sound effects lined up with the picture (frames).
export const SFX: Sfx[] = [
  // documents drop in
  { at: sc(1).start + 8, name: 'pop', vol: 0.35 },
  { at: sc(1).start + 26, name: 'pop', vol: 0.3 },
  { at: sc(1).start + 44, name: 'pop', vol: 0.3 },
  // academy card, goal
  { at: sc(2).start, name: 'swipe', vol: 0.4 },
  { at: sc(2).start + 22, name: 'pop', vol: 0.4 },
  // daily loop
  { at: sc(4).start - 8, name: 'swipe', vol: 0.45 },
  { at: sc(4).start + 12, name: 'pop', vol: 0.35 },
  { at: sc(4).start + 44, name: 'pop', vol: 0.35 },
  { at: sc(4).start + 76, name: 'pop', vol: 0.35 },
  // AI hint card
  { at: sc(5).start, name: 'pop', vol: 0.45 },
  { at: sc(5).start + 10, name: 'chime', vol: 0.4 },
  // quiz: two accounts, button on A only
  { at: sc(6).start - 8, name: 'swipe', vol: 0.45 },
  { at: sc(6).start + 20, name: 'pop', vol: 0.35 },
  { at: sc(6).start + 34, name: 'pop', vol: 0.35 },
  { at: sc(7).start + 16, name: 'pop', vol: 0.45 },
  { at: sc(7).start + 30, name: 'chime', vol: 0.3 },
  { at: sc(8).start, name: 'swipe', vol: 0.4 },
  { at: sc(9).start, name: 'swipe', vol: 0.4 },
  { at: sc(9).start + 12, name: 'chime', vol: 0.35 },
  // end of week
  { at: sc(10).start - 8, name: 'swipe', vol: 0.45 },
  { at: sc(10).start + 40, name: 'ding', vol: 0.35 },
  { at: sc(10).start + 76, name: 'ding', vol: 0.35 },
  { at: sc(10).start + 112, name: 'ding', vol: 0.35 },
  { at: sc(10).start + 130, name: 'pop', vol: 0.45 },
  // week 2
  { at: sc(11).start - 8, name: 'swipe', vol: 0.45 },
  { at: sc(11).start + 14, name: 'pop', vol: 0.35 },
  { at: sc(11).start + 26, name: 'pop', vol: 0.35 },
  { at: sc(11).start + 38, name: 'pop', vol: 0.35 },
  { at: sc(11).start + 100, name: 'pop', vol: 0.4 },
  // week 3
  { at: sc(12).start - 8, name: 'swipe', vol: 0.45 },
  { at: sc(12).start + 44, name: 'ding', vol: 0.35 },
  { at: sc(12).start + 84, name: 'ding', vol: 0.35 },
  { at: sc(12).start + 124, name: 'ding', vol: 0.35 },
  { at: sc(13).start, name: 'pop', vol: 0.4 },
  { at: sc(13).start + 50, name: 'ding', vol: 0.4 },
  // trial group, adjust
  { at: sc(14).start - 8, name: 'swipe', vol: 0.45 },
  { at: sc(14).start + 14, name: 'pop', vol: 0.4 },
  { at: sc(14).start + 70, name: 'chime', vol: 0.35 },
  // Project AI, ask the AI, quiz before feedback
  { at: nw(2).start + 4, name: 'swipe', vol: 0.4 },
  { at: nw(2).start + 24, name: 'pop', vol: 0.4 },
  { at: nw(2).start + 30, name: 'chime', vol: 0.35 },
  { at: nw(5).start - 4, name: 'swipe', vol: 0.45 },
  { at: nw(5).start + 34, name: 'pop', vol: 0.4 },
  { at: nw(5).start + 70, name: 'chime', vol: 0.35 },
  { at: nw(7).start, name: 'pop', vol: 0.4 },
  { at: nw(7).start + 40, name: 'ding', vol: 0.35 },
  // rule: AI does not update knowledge from the learner
  { at: nw(9).start - 8, name: 'swipe', vol: 0.45 },
  { at: nw(9).start, name: 'pop', vol: 0.45 },
  { at: nw(10).start, name: 'swipe', vol: 0.4 },
  { at: nw(11).start, name: 'swipe', vol: 0.4 },
  { at: nw(11).start + 16, name: 'pop', vol: 0.45 },
  { at: nw(12).start, name: 'pop', vol: 0.4 },
  { at: nw(12).start + 26, name: 'ding', vol: 0.4 },
  // AI result, two branches
  { at: nw(17).start, name: 'swipe', vol: 0.4 },
  { at: nw(17).start + 40, name: 'chime', vol: 0.35 },
  { at: nw(18).start, name: 'pop', vol: 0.4 },
  { at: nw(18).start + 36, name: 'pop', vol: 0.4 },
  // trial in training
  { at: nw(23).start - 8, name: 'swipe', vol: 0.45 },
  { at: nw(23).start + 34, name: 'ding', vol: 0.35 },
  { at: nw(23).start + 70, name: 'ding', vol: 0.35 },
  { at: nw(23).start + 104, name: 'ding', vol: 0.35 },
  { at: nw(23).start + 120, name: 'pop', vol: 0.4 },
  // end card
  { at: T.endStart, name: 'swipe', vol: 0.45 },
  { at: T.endStart + 6, name: 'chime', vol: 0.5 },
  { at: T.endStart + 8, name: 'pop', vol: 0.45 },
  // cursor taps
  ...clicksOf(P_PICK).map((at): Sfx => ({ at, name: 'click', vol: 0.5 })),
  { at: sc(3).start + 44, name: 'ding', vol: 0.35 },
];
