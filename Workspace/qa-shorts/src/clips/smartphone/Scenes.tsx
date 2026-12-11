import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import { snap, visible } from '../../anim';
import { theme, grad } from '../../theme';
import { In } from '../../kit/In';
import { Txt } from '../../kit/ui';
import { SC, CHAPTERS, appear, sceneAt, Sc } from './data';
import { BEATS } from './Beats';

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const X0 = 140;
const CW = 800;
const Y0 = 630;

// Short tags under the illustration (the points of the storyboard).
const Tags: React.FC<{ s: Sc }> = ({ s }) => {
  const f = useCurrentFrame();
  const n = s.points.length;
  const chars = s.points.reduce((a, p) => a + p.length, 0);
  const fs = chars > 80 ? 28 : chars > 55 ? 31 : 33;
  return (
    <div style={{ position: 'absolute', left: X0, top: 1270, width: CW, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 14 }}>
      {s.points.map((p, k) => {
        const from = appear(s, k, n);
        const q = snap(f - from, 12);
        const last = f >= from && (k === n - 1 || f < appear(s, k + 1, n));
        return (
          <div
            key={k}
            style={{
              opacity: q, transform: `translateY(${(1 - q) * 18}px) scale(${0.92 + 0.08 * q})`,
              display: 'flex', alignItems: 'center', gap: 12, padding: '12px 24px', borderRadius: 40,
              background: last ? grad : theme.card, color: last ? '#fff' : theme.ink,
              border: `2px solid ${last ? 'transparent' : theme.line}`, boxShadow: `0 8px 22px ${theme.shadow}`,
              fontSize: fs, fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1.15, maxWidth: CW, boxSizing: 'border-box',
            }}
          >
            <div style={{ width: 14, height: 14, borderRadius: 7, flexShrink: 0, background: last ? '#fff' : theme.gradTo }} />
            <div>{p}</div>
          </div>
        );
      })}
    </div>
  );
};

const Hero: React.FC<{ s: Sc }> = ({ s }) => {
  const f = useCurrentFrame();
  const beats = BEATS[s.idx];
  const starts = beats.map(([si, , off], i) => (i === 0 ? s.t0 : s.sentences[si].start + (off ?? 0)));
  let j = 0;
  for (let i = 0; i < beats.length; i++) if (f >= starts[i]) j = i;
  const endOf = (i: number) => (i + 1 < beats.length ? starts[i + 1] : s.pause ? s.end - 14 : s.speechEnd);
  const draw = (i: number, frame: number) => {
    const t = Math.max(0, frame - starts[i]);
    const u = Math.max(0, Math.min(1, t / Math.max(40, endOf(i) - starts[i])));
    const pz = s.pause && i === beats.length - 1 ? Math.max(0, Math.min(1, (frame - s.speechEnd) / Math.max(1, s.end - 14 - s.speechEnd))) : 0;
    return beats[i][1]({ t, u, pz });
  };
  const since = f - starts[j];
  const inn = j === 0 ? 1 : Math.min(1, since / 8);
  return (
    <svg width={CW} height={600} viewBox="0 0 800 600" style={{ position: 'absolute', left: X0, top: Y0, overflow: 'visible', transform: 'scale(1.1)', transformOrigin: '50% 45%' }}>
      <circle cx={400} cy={300} r={290} fill={theme.soft} opacity={0.65} />
      <ellipse cx={400} cy={575} rx={300} ry={16} fill="rgba(31,36,41,0.06)" />
      {j > 0 && since < 8 && <g opacity={1 - inn}>{draw(j - 1, starts[j] - 1)}</g>}
      <g opacity={inn} transform={`translate(${(1 - inn) * 24} 0)`}>{draw(j, f)}</g>
    </svg>
  );
};

// Scene shell: slides in from the right, out to the left, pushes in very slowly.
const Scene: React.FC<{ s: Sc }> = ({ s }) => {
  const f = useCurrentFrame();
  const from = s.idx === 0 ? -8 : s.t0;
  const o = visible(f, from, s.end, 8);
  if (o <= 0) return null;
  const x = (1 - snap(f - from, 16)) * 70 - interpolate(f, [s.end - 8, s.end], [0, 1], clamp) * 70;
  const push = 1 + 0.02 * interpolate(f, [s.t0, s.end], [0, 1], clamp);
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: o, transform: `translateX(${x}px) scale(${push})`, transformOrigin: '540px 1000px' }}>
      <Hero s={s} />
      <Tags s={s} />
    </div>
  );
};

export const Scenes: React.FC = () => {
  const f = useCurrentFrame();
  const cur = sceneAt(f).idx;
  return (
    <>
      {SC.slice(Math.max(0, cur - 1), cur + 2).map((s) => <Scene key={s.idx} s={s} />)}
    </>
  );
};

/* ───────── chapter bar: label, eight segments, and the eight weeks inside chapter 06 ───────── */
export const ChapterBar: React.FC = () => {
  const f = useCurrentFrame();
  const s = sceneAt(f);
  const ch = CHAPTERS.find((c) => c.secIdx === s.secIdx)!;
  const frac = interpolate(f, [ch.start, ch.end ?? ch.start + 1], [0, 1], clamp);
  const segW = (CW - 7 * 10) / 8;
  const pop = snap(f - (s.first ? s.t0 : -999), 14);
  return (
    <>
      <div style={{ position: 'absolute', left: X0, top: 440, width: CW, display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', transform: `scale(${1 + (s.first ? 0.04 * (1 - pop) : 0)})`, transformOrigin: 'left center' }}>
        <Txt size={36} weight={800} color={theme.primary}>{String(s.secIdx).padStart(2, '0')} · {s.section}</Txt>
        <Txt size={30} weight={700} color={theme.sub}>{s.secIdx}/8</Txt>
      </div>
      <div style={{ position: 'absolute', left: X0, top: 496, width: CW, display: 'flex', gap: 10 }}>
        {Array.from({ length: 8 }, (_, k) => {
          const n = k + 1;
          const fill = n < s.secIdx ? 1 : n === s.secIdx ? frac : 0;
          return (
            <div key={k} style={{ width: segW, height: 12, borderRadius: 6, background: theme.line, overflow: 'hidden' }}>
              <div style={{ width: `${fill * 100}%`, height: '100%', background: n < s.secIdx ? theme.ok : grad }} />
            </div>
          );
        })}
      </div>
      {s.week > 0 && (
        <div style={{ position: 'absolute', left: X0, top: 540, width: CW, display: 'flex', gap: 10 }}>
          {Array.from({ length: 8 }, (_, k) => {
            const n = k + 1;
            const active = n === s.week;
            const done = n < s.week;
            return (
              <div
                key={k}
                style={{
                  width: segW, height: 56, borderRadius: 28, display: 'flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box',
                  background: active ? grad : done ? theme.okBg : theme.soft, color: active ? '#fff' : done ? theme.ok : theme.sub,
                  fontSize: 28, fontWeight: 800, letterSpacing: '-0.03em', boxShadow: active ? `0 10px 24px ${theme.shadow}` : 'none',
                  transform: `scale(${active ? 1.06 : 1})`,
                }}
              >
                T{n}
              </div>
            );
          })}
        </div>
      )}
    </>
  );
};

/* ───────── narration caption (bottom) ───────── */
export const Caption: React.FC = () => {
  const f = useCurrentFrame();
  const s = sceneAt(f);
  const c = [...SC[Math.max(0, s.idx - 1)].chunks, ...s.chunks].filter((x) => f >= x.start - 2 && f < x.end + 8).pop();
  if (!c) return null;
  const inP = snap(f - (c.start - 2), 8);
  const out = interpolate(f, [c.end + 2, c.end + 8], [1, 0], clamp);
  const q = inP * out;
  return (
    <div style={{ position: 'absolute', left: X0, width: CW, bottom: 290, display: 'flex', justifyContent: 'center', opacity: q, transform: `translateY(${(1 - q) * 18}px)`, zIndex: 30 }}>
      <div
        style={{
          background: 'rgba(255,255,255,0.97)', color: theme.ink, fontSize: 38, fontWeight: 700, letterSpacing: '-0.025em', lineHeight: 1.22,
          borderRadius: 34, padding: '22px 34px', textAlign: 'center', boxShadow: '0 18px 44px rgba(31,36,41,0.14)', boxSizing: 'border-box', maxWidth: CW,
        }}
      >
        {c.text}
      </div>
    </div>
  );
};
