import script from './script.json';
import timing from './timing.json';

export type Chunk = { text: string; start: number; end: number };
export type Sc = {
  idx: number;
  section: string;
  secIdx: number;
  week: number;
  step: string;
  part: number;
  headline: string;
  kind: string;
  points: string[];
  pause: number;
  start: number; // first spoken frame
  t0: number; // first frame the scene is drawn (scene 0 starts at 0 so frame 0 is never empty)
  end: number; // next scene's start
  speechEnd: number;
  first: boolean; // first scene of its chapter
  sentences: { start: number; end: number }[];
  chunks: Chunk[];
};

export const SC: Sc[] = script.scenes.map((s, i) => {
  const t = timing.scenes[i];
  return {
    idx: i,
    section: s.section,
    secIdx: s.secIdx,
    week: s.week,
    step: s.step,
    part: s.part,
    headline: s.headline,
    kind: s.kind,
    points: s.points,
    pause: s.pause,
    start: t.start,
    t0: i === 0 ? 0 : t.start,
    end: t.end,
    speechEnd: t.speechEnd,
    first: i === 0 || script.scenes[i - 1].secIdx !== s.secIdx,
    sentences: t.sentences.map((x) => ({ start: x.start, end: x.end })),
    chunks: t.sentences.flatMap((x) => x.chunks),
  };
});

export const T = timing;
export const HOOK = 'QA xác minh *build mới*|rồi viết test case';
export const HOOK_UNTIL = 60;
export const CHAPTERS = timing.chapters;

// When point k of n shows up inside a scene.
export const appear = (s: Sc, k: number, n: number) =>
  Math.round(s.t0 + 14 + (k / Math.max(1, n)) * Math.max(30, s.speechEnd - s.t0 - 30) * 0.85);

export const sceneAt = (f: number): Sc => {
  let cur = SC[0];
  for (const s of SC) if (s.t0 <= f) cur = s;
  return cur;
};
