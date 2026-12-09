import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import { snap } from '../anim';
import { theme } from '../theme';

// A cursor that glides between waypoints and taps (ripple + press). `at` = frame the pointer is at (x, y).
export type WP = { at: number; x: number; y: number; click?: boolean };

export const clicksOf = (wps: WP[]) => wps.filter((w) => w.click).map((w) => w.at);

export const Pointer: React.FC<{ wps: WP[] }> = ({ wps }) => {
  const f = useCurrentFrame();
  const first = wps[0].at;
  const last = wps[wps.length - 1].at;
  if (f < first - 1 || f > last + 1) return null;

  let i = 0;
  while (i < wps.length - 1 && f >= wps[i + 1].at) i++;
  const a = wps[i];
  const b = wps[Math.min(i + 1, wps.length - 1)];
  const moving = i < wps.length - 1;
  const d = Math.max(6, Math.min(22, b.at - a.at - 6));
  const p = moving ? snap(f - (a.at + 4), d) : 1;
  const x = moving ? a.x + (b.x - a.x) * p : a.x;
  const y = moving ? a.y + (b.y - a.y) * p : a.y;
  const idle = moving && p > 0.98 ? 1 : 0;
  const jx = Math.sin(f / 9) * 3 * idle;
  const jy = Math.cos(f / 11) * 3 * idle;
  const opacity = interpolate(f, [first, first + 6, last - 10, last], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // press: scale dips just after each click frame
  let press = 0;
  for (const w of wps) {
    if (!w.click) continue;
    const t = f - w.at;
    if (t >= 0 && t < 5) press = Math.max(press, t < 2 ? t / 2 : (5 - t) / 3);
  }

  return (
    <>
      {wps.map((w, k) => {
        if (!w.click) return null;
        const t = f - w.at;
        if (t < 0 || t > 18) return null;
        const r = 10 + 56 * snap(t, 14);
        return (
          <div
            key={k}
            style={{
              position: 'absolute',
              left: w.x - r,
              top: w.y - r,
              width: r * 2,
              height: r * 2,
              borderRadius: '50%',
              border: `5px solid ${theme.gradTo}`,
              opacity: 1 - t / 18,
              boxSizing: 'border-box',
              zIndex: 35,
            }}
          />
        );
      })}
      <div
        style={{
          position: 'absolute',
          left: x + jx,
          top: y + jy,
          opacity,
          transform: `translate(-4px, -2px) scale(${1 - 0.14 * press})`,
          transformOrigin: '4px 2px',
          filter: 'drop-shadow(0 6px 8px rgba(31,36,41,0.3))',
          zIndex: 36,
        }}
      >
        <svg width="46" height="46" viewBox="0 0 30 40">
          <path d="M4 2 L4 30 L11 23.5 L15.5 35 L21 32.5 L16.5 21.5 L26 21 Z" fill="#fff" stroke={theme.ink} strokeWidth="2.4" strokeLinejoin="round" />
        </svg>
      </div>
    </>
  );
};
