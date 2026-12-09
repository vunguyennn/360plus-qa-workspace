import React from 'react';
import { useCurrentFrame } from 'remotion';
import { snap } from '../anim';
import { theme, grad, safe } from '../theme';

export type SubLine = { start: number; end: number; text: string; tone?: 'card' | 'grad' };

// `*word*` = accent colour, `|` = line break.
// Words pop up one after another (2 frames apart); accent words land with a slightly bigger hop.
const parse = (text: string, tone: 'card' | 'grad', f: number, from: number) => {
  const key = tone === 'grad' ? theme.subKeyOnGrad : theme.primary;
  let n = 0;
  return text.split('|').map((line, li) => (
    <div key={li}>
      {line.split('*').map((part, i) =>
        part
          .split(' ')
          .filter(Boolean)
          .map((w, wi) => {
            const accent = i % 2 === 1;
            const p = snap(f - from - 2 - n++ * 2, 9);
            return (
              <span
                key={`${i}-${wi}`}
                style={{
                  display: 'inline-block',
                  margin: '0 0.13em',
                  color: accent ? key : undefined,
                  opacity: p,
                  transform: `translateY(${(1 - p) * (accent ? 26 : 16)}px) scale(${0.9 + 0.1 * p})`,
                }}
              >
                {w}
              </span>
            );
          }),
      )}
    </div>
  ));
};

export const Sub: React.FC<{ lines: SubLine[]; hideUntil?: number }> = ({ lines, hideUntil = 0 }) => {
  const f = useCurrentFrame();
  const size = 60;
  return (
    <>
      {lines.map((l, i) => {
        const from = Math.max(l.start - 4, hideUntil);
        const to = l.end + 10;
        if (f < from || f >= to) return null;
        const inP = snap(f - from, 10);
        const outP = f > to - 6 ? (to - f) / 6 : 1;
        const q = inP * outP;
        const tone = l.tone ?? 'card';
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              top: 190,
              left: safe.x0,
              width: safe.w,
              display: 'flex',
              justifyContent: 'center',
              opacity: q,
              transform: `translateY(${(1 - q) * 24}px) scale(${0.94 + 0.06 * q})`,
              zIndex: 40,
            }}
          >
            <div
              style={{
                background: tone === 'grad' ? grad : 'rgba(255,255,255,0.97)',
                color: tone === 'grad' ? '#fff' : theme.ink,
                fontSize: size,
                fontWeight: 800,
                letterSpacing: '-0.03em',
                lineHeight: 1.16,
                borderRadius: size * 0.5,
                padding: `${size * 0.3}px ${size * 0.5}px`,
                boxShadow: '0 18px 44px rgba(31,36,41,0.14)',
                textAlign: 'center',
                maxWidth: safe.w,
                boxSizing: 'border-box',
              }}
            >
              {parse(l.text, tone, f, from)}
            </div>
          </div>
        );
      })}
    </>
  );
};
