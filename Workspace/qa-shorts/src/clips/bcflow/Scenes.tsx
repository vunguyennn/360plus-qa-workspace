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
  let fs = chars > 80 ? 28 : chars > 55 ? 31 : 33;
  // Estimated wrapped row count: three rows would run into the caption box, so tighten the pills.
  const rowsOf = (size: number) => {
    let rows = 1;
    let used = 0;
    for (const p of s.points) {
      const w = 48 + 26 + p.length * size * 0.55;
      if (used > 0 && used + 14 + w > CW) { rows++; used = w; } else used += (used > 0 ? 14 : 0) + w;
    }
    return rows;
  };
  const tight = rowsOf(fs) >= 3;
  if (tight) fs = Math.min(fs, 28);
  return (
    <div style={{ position: 'absolute', left: X0, top: 1270, width: CW, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: tight ? 10 : 14 }}>
      {s.points.map((p, k) => {
        const from = appear(s, k, n);
        const q = snap(f - from, 12);
        const last = f >= from && (k === n - 1 || f < appear(s, k + 1, n));
        return (
          <div
            key={k}
            style={{
              opacity: q, transform: `translateY(${(1 - q) * 18}px) scale(${0.92 + 0.08 * q})`,
              display: 'flex', alignItems: 'center', gap: 12, padding: tight ? '8px 22px' : '12px 24px', borderRadius: 40,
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

// One-line text that shrinks to fit the full width (max 36px, min 22px, then ellipsis).
const FitLine: React.FC<{ text: string }> = ({ text }) => {
  const ref = React.useRef<HTMLSpanElement>(null);
  const [fs, setFs] = React.useState(Math.min(36, Math.max(22, Math.floor(CW / (text.length * 0.56)))));
  React.useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.fontSize = '36px';
    const w = el.offsetWidth;
    setFs(Math.max(22, Math.min(36, Math.floor((36 * (CW - 4)) / Math.max(1, w)))));
  }, [text]);
  return (
    <div style={{ width: CW, overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>
      <span ref={ref} style={{ display: 'inline-block', fontSize: fs, fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.25, color: theme.primary }}>
        {text}
      </span>
    </div>
  );
};

/* ───────── chapter bar: label, one segment per chapter of the current part ───────── */
export const ChapterBar: React.FC = () => {
  const f = useCurrentFrame();
  const s = sceneAt(f);
  const inPart = CHAPTERS.filter((c) => c.part === s.part);
  const pos = inPart.findIndex((c) => c.secIdx === s.secIdx);
  const ch = inPart[pos];
  const frac = interpolate(f, [ch.start, ch.end ?? ch.start + 1], [0, 1], clamp);
  const n = inPart.length;
  const gap = 8;
  const segW = (CW - (n - 1) * gap) / n;
  const pop = snap(f - (s.first ? s.t0 : -999), 14);
  const label = (s.step ? s.step + ' · ' : '') + s.section;
  return (
    <>
      <div style={{ position: 'absolute', left: X0, top: 440, width: CW, transform: `scale(${1 + (s.first ? 0.04 * (1 - pop) : 0)})`, transformOrigin: 'left center' }}>
        <FitLine text={label} />
      </div>
      <div style={{ position: 'absolute', left: X0, top: 516, width: CW, textAlign: 'right' }}>
        <Txt size={26} weight={700} color={theme.sub}>Phần {s.part} · {pos + 1}/{n}</Txt>
      </div>
      <div style={{ position: 'absolute', left: X0, top: 496, width: CW, display: 'flex', gap }}>
        {inPart.map((c, k) => {
          const fill = k < pos ? 1 : k === pos ? frac : 0;
          return (
            <div key={c.secIdx} style={{ width: segW, height: 12, borderRadius: 6, background: theme.line, overflow: 'hidden' }}>
              <div style={{ width: `${fill * 100}%`, height: '100%', background: k < pos ? theme.ok : grad }} />
            </div>
          );
        })}
      </div>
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
