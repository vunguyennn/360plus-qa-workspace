import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import { snap } from '../anim';
import { theme, W, H } from '../theme';

// Slow drifting colour blobs + a faint dot grid: keeps the light background alive.
export const Backdrop: React.FC<{ width?: number; height?: number }> = ({ width = W, height = H }) => {
  const f = useCurrentFrame();
  const blobs = [
    { x: 150, y: 420, r: 340, c: theme.gradTo, o: 0.17, sx: 0.012, sy: 0.009, ph: 0 },
    { x: 930, y: 1000, r: 380, c: theme.primary, o: 0.13, sx: 0.009, sy: 0.013, ph: 2 },
    { x: 260, y: 1560, r: 320, c: theme.hookKey, o: 0.2, sx: 0.011, sy: 0.01, ph: 4 },
    { x: 860, y: 1700, r: 280, c: theme.gradTo, o: 0.14, sx: 0.013, sy: 0.008, ph: 1 },
  ];
  return (
    <div style={{ position: 'absolute', inset: 0, width, height, overflow: 'hidden' }}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `radial-gradient(${theme.line} 2px, transparent 2.5px)`,
          backgroundSize: '54px 54px',
          backgroundPosition: `0px ${(f * 0.45) % 54}px`,
          opacity: 0.55,
        }}
      />
      {Array.from({ length: 14 }).map((_, i) => {
        // little outline shapes (ring / plus / square) rising slowly with a gentle sway and spin
        const speed = 0.5 + (i % 4) * 0.22;
        const size = 22 + (i % 3) * 14;
        const x = (70 + ((i * 197) % 940)) * width / W + Math.sin(f / 40 + i) * 18;
        const y = height + 80 - ((f * speed + i * 330) % (height + 160));
        const o = interpolate(y, [0, 200, height - 200, height], [0, 0.45, 0.45, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
        const col = i % 2 ? theme.gradTo : theme.hookKey;
        return (
          <div key={`s${i}`} style={{ position: 'absolute', left: x, top: y, opacity: o, transform: `rotate(${f * (1 + (i % 3)) * 0.6 + i * 30}deg)` }}>
            {i % 3 === 0 && <div style={{ width: size, height: size, borderRadius: '50%', border: `4px solid ${col}` }} />}
            {i % 3 === 1 && (
              <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={col} strokeWidth="4" strokeLinecap="round">
                <path d="M12 3v18M3 12h18" />
              </svg>
            )}
            {i % 3 === 2 && <div style={{ width: size, height: size, borderRadius: 6, border: `4px solid ${col}` }} />}
          </div>
        );
      })}
      {blobs.map((b, i) => {
        const x = b.x * width / W + Math.sin(f * b.sx + b.ph) * 70;
        const y = b.y * height / H + Math.cos(f * b.sy + b.ph) * 60;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: x - b.r,
              top: y - b.r,
              width: b.r * 2,
              height: b.r * 2,
              borderRadius: '50%',
              background: `radial-gradient(circle, ${b.c} 0%, transparent 68%)`,
              opacity: b.o,
            }}
          />
        );
      })}
    </div>
  );
};

const Star: React.FC<{ size: number; color: string }> = ({ size, color }) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z" fill={color} />
  </svg>
);

// A short burst of little stars around (x, y), starting at frame `from`.
export const Sparkles: React.FC<{ x: number; y: number; from: number; n?: number; spread?: number }> = ({
  x,
  y,
  from,
  n = 7,
  spread = 90,
}) => {
  const f = useCurrentFrame();
  const colors = [theme.hookKey, theme.gradTo, theme.warn];
  return (
    <>
      {Array.from({ length: n }).map((_, i) => {
        const t = f - from - i * 2;
        if (t < 0 || t > 34) return null;
        const a = (i / n) * Math.PI * 2 + i * 0.7;
        const d = snap(t, 24) * (spread * (0.7 + (i % 3) * 0.2));
        const o = interpolate(t, [0, 6, 22, 34], [0, 1, 1, 0], { extrapolateRight: 'clamp' });
        const s = 16 + (i % 3) * 8;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: x + Math.cos(a) * d - s / 2,
              top: y + Math.sin(a) * d - s / 2 - t * 0.8,
              opacity: o,
              transform: `rotate(${t * 6}deg) scale(${0.6 + 0.4 * snap(t, 12)})`,
              zIndex: 30,
            }}
          >
            <Star size={s} color={colors[i % colors.length]} />
          </div>
        );
      })}
    </>
  );
};

// Confetti burst from (x, y), deterministic.
export const Confetti: React.FC<{ x: number; y: number; from: number; n?: number }> = ({ x, y, from, n = 30 }) => {
  const f = useCurrentFrame();
  const colors = [theme.hookKey, theme.gradTo, theme.ok, theme.warn, theme.primary];
  return (
    <>
      {Array.from({ length: n }).map((_, i) => {
        const t = f - from;
        if (t < 0 || t > 80) return null;
        const ang = (i * 137.5 * Math.PI) / 180;
        const speed = 7 + (i % 5) * 2.6;
        const px = x + Math.cos(ang) * speed * t * 0.9;
        const py = y + Math.sin(ang) * speed * t * 0.9 - 18 * Math.min(t, 12) + 0.5 * 0.7 * t * t;
        const o = interpolate(t, [0, 4, 52, 80], [0, 1, 1, 0], { extrapolateRight: 'clamp' });
        const s = 14 + (i % 4) * 5;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: px,
              top: py,
              width: s,
              height: i % 3 === 0 ? s : s * 0.5,
              borderRadius: i % 3 === 0 ? s : 3,
              background: colors[i % colors.length],
              opacity: o,
              transform: `rotate(${t * (6 + (i % 4) * 3) + i * 40}deg)`,
              zIndex: 5,
            }}
          />
        );
      })}
    </>
  );
};
