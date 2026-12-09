import { interpolate, spring } from 'remotion';
export const FPS = 30;

// Fast in, then STOP, no bounce: used for almost everything.
export const snap = (f: number, dur = 14) =>
  f < 0 ? 0 : spring({ frame: f, fps: FPS, durationInFrames: dur, config: { damping: 200 } });

// Light bounce: ONLY for the logo and buttons.
export const pop = (f: number) =>
  f < 0 ? 0 : spring({ frame: f, fps: FPS, config: { damping: 11, stiffness: 160, mass: 0.7 } });

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

// Visible in [from, to), fading in/out over `edge` frames.
export const visible = (f: number, from: number, to: number, edge = 6) => {
  const e = Math.max(0.5, Math.min(edge, (to - from) / 2 - 0.5));
  return interpolate(f, [from, from + e, to - e, to], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
};

// Entrance progress p (snap) times exit progress (6 frames before `to`).
export const inOut = (f: number, from: number, to?: number, dur = 14, out = 6) => {
  const p = snap(f - from, dur);
  if (to === undefined) return p;
  const o = interpolate(f, [to - out, to], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return p * o;
};
