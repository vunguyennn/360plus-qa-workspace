import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import { snap } from '../anim';
import { theme } from '../theme';

export type Rect = { x: number; y: number; w: number; h: number };

// "Lift": rest of the frame dims to 50%, the element scales 1.045, gets a shadow and a light sweep.
// `rect` is the exact pixel box of the element; children draw the same element on top.
export const Lift: React.FC<{
  rect: Rect;
  from: number;
  to: number;
  radius?: number;
  children: React.ReactNode;
}> = ({ rect, from, to, radius = 20, children }) => {
  const f = useCurrentFrame();
  if (f < from - 1 || f >= to) return null;
  const pIn = snap(f - from, 12);
  const pOut = interpolate(f, [to - 7, to], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const p = pIn * pOut;
  const sweep = interpolate(f, [from + 4, from + 24], [-0.4, 1.4], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `rgba(31,36,41,${0.5 * p})`,
          zIndex: 20,
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: rect.x,
          top: rect.y,
          width: rect.w,
          height: rect.h,
          zIndex: 21,
          transform: `scale(${1 + 0.045 * p})`,
          borderRadius: radius,
          boxShadow: `0 ${26 * p}px ${64 * p}px rgba(31,36,41,${0.38 * p})`,
          overflow: 'hidden',
          background: theme.card,
        }}
      >
        <div style={{ position: 'absolute', left: -rect.x, top: -rect.y, width: 1080, height: 1920 }}>{children}</div>
        <div
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: `${sweep * 100}%`,
            width: '30%',
            background: 'linear-gradient(100deg, rgba(255,255,255,0), rgba(255,255,255,0.55), rgba(255,255,255,0))',
            transform: 'skewX(-12deg)',
          }}
        />
      </div>
    </>
  );
};
