import script from './script.json';
import timing from './timing.json';

export const S = script.sentences.map((s, i) => ({
  ...s,
  start: timing.items[i].start,
  end: timing.items[i].start + timing.items[i].dur,
}));
export const sc = (n: number) => S[n - 1];
export const cue = (n: number, fraction: number) => {
  const {start, end} = sc(n);
  return start + Math.round((end - start) * fraction);
};
export const T = timing;
export const HOOK = script.hook;
export const HOOK_UNTIL = script.hookUntil;
export const SUBS = S.map((s) => ({ start: s.start, end: s.end, text: s.sub }));
