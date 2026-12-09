import type {Sfx} from '../../kit/VoiceTrack';
import {cue, T} from './script';

export const SFX: Sfx[] = [
  {at: cue(1, .32), name: 'click', vol: .36},
  {at: cue(4, .57), name: 'pop', vol: .28},
  {at: cue(7, .60), name: 'click', vol: .35},
  {at: cue(10, .55), name: 'chime', vol: .35},
  {at: cue(11, .49), name: 'click', vol: .38},
  {at: cue(11, .63), name: 'ding', vol: .34},
  {at: cue(14, .24), name: 'pop', vol: .26},
  {at: cue(15, .48), name: 'ding', vol: .25},
  {at: T.endStart + 6, name: 'chime', vol: .45},
];
