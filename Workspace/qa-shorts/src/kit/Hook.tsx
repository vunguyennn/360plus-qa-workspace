import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import { theme, hookGrad, safe } from '../theme';

// Frame 0 is already fully visible (no fade in). Text goes first, scene follows.
export const Hook: React.FC<{ text: string; until: number }> = ({ text, until }) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [until - 7, until], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  if (o <= 0) return null;
  const size = 76;
  const parts = text.split('|').map((line, li) => (
    <div key={li}>
      {line.split('*').map((p, i) =>
        i % 2 === 1 ? <span key={i} style={{ color: theme.hookKey }}>{p}</span> : <React.Fragment key={i}>{p}</React.Fragment>,
      )}
    </div>
  ));
  return (
    <div
      style={{
        position: 'absolute',
        top: 190,
        left: safe.x0,
        width: safe.w,
        display: 'flex',
        justifyContent: 'center',
        opacity: o,
        transform: `translateY(${(1 - o) * -16}px)`,
        zIndex: 50,
      }}
    >
      <div
        style={{
          background: hookGrad,
          color: '#fff',
          fontSize: size,
          fontWeight: 800,
          letterSpacing: '-0.04em',
          lineHeight: 1.12,
          textAlign: 'center',
          borderRadius: size * 0.42,
          padding: `${size * 0.36}px ${size * 0.5}px`,
          boxShadow: '0 24px 56px rgba(22,38,63,0.35)',
          boxSizing: 'border-box',
          maxWidth: safe.w,
        }}
      >
        {parts}
      </div>
    </div>
  );
};
