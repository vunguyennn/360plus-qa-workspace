import React from 'react';
import { useCurrentFrame } from 'remotion';
import { inOut, snap } from '../anim';
import type { Rect } from './Lift';

// Standard entrance: opacity = snap, translateY (1-p)*24, scale 0.94 -> 1. Exit reverses.
// With `box` the wrapper sits at that page rectangle and children use local coordinates.
export const In: React.FC<{
  from: number;
  to?: number;
  box?: Rect;
  style?: React.CSSProperties;
  dy?: number;
  dx?: number; // fly in from the side
  rot?: number; // degrees at the start of the entrance
  bob?: number; // idle float: pass a phase seed to enable (about 4 px)
  children?: React.ReactNode;
}> = ({ from, to, box, style, dy = 24, dx = 0, rot = 0, bob, children }) => {
  const f = useCurrentFrame();
  const q = inOut(f, from, to);
  if (q <= 0.001) return null;
  const idle = bob === undefined ? 0 : Math.sin(f / 30 + bob) * 4 * q;
  return (
    <div
      style={{
        position: 'absolute',
        ...(box ? { left: box.x, top: box.y, width: box.w, height: box.h } : {}),
        opacity: q,
        transform: `translate(${(1 - q) * dx}px, ${(1 - q) * dy + idle}px) rotate(${(1 - q) * rot}deg) scale(${0.94 + 0.06 * q})`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

// Inline (non-absolute) entrance for chips inside flex rows.
export const Rise: React.FC<{ from: number; children?: React.ReactNode; style?: React.CSSProperties }> = ({
  from,
  children,
  style,
}) => {
  const f = useCurrentFrame();
  const p = snap(f - from, 12);
  return (
    <div style={{ opacity: p, transform: `scale(${0.9 + 0.1 * p})`, display: 'inline-block', ...style }}>{children}</div>
  );
};

// A page-positioned box without animation (used for the Lift copy).
export const Placed: React.FC<{ box: Rect; children?: React.ReactNode }> = ({ box, children }) => (
  <div style={{ position: 'absolute', left: box.x, top: box.y, width: box.w, height: box.h }}>{children}</div>
);
