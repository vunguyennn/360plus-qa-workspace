import script from './script.json';
import timing from './timing.json';

export const S = script.sentences.map((s, i) => ({
  ...s,
  start: timing.items[i].start,
  end: timing.items[i].start + timing.items[i].dur,
}));

// The scenes were first drawn for the approved 14 sentences. `sc(n)` still means "the n-th of those 14";
// `nw(k)` is the k-th sentence of the full 24-sentence script (used for the sentences added later).
const OLD = [1, 3, 4, 6, 8, 13, 14, 15, 16, 19, 20, 21, 22, 24];
export const sc = (n: number) => S[OLD[n - 1] - 1];
export const nw = (k: number) => S[k - 1];
export const T = timing;
export const HOOK = script.hook;
export const HOOK_UNTIL = script.hookUntil;
export const SUBS = S.map((s) => ({ start: s.start, end: s.end, text: s.sub }));
