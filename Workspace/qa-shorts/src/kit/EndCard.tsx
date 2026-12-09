import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import { snap, pop } from '../anim';
import { theme, grad, safe, W, H } from '../theme';

export const END_FRAMES = 100;

// Placeholder wordmark (no logo file supplied): gradient rounded square with "360".
const Logo: React.FC<{ size: number }> = ({ size }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: size * 0.28,
      background: grad,
      color: '#fff',
      fontSize: size * 0.4,
      fontWeight: 800,
      letterSpacing: '-0.05em',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: `0 20px 50px ${theme.shadow}`,
    }}
  >
    360
  </div>
);

export const EndCard: React.FC<{
  start: number;
  brand: string;
  tagline: string;
  pill: string;
  cta: string;
}> = ({ start, brand, tagline, pill, cta }) => {
  const g = useCurrentFrame();
  const f = g - start;
  if (f < 0) return null;
  const bg = interpolate(f, [0, 8], [0, 1], { extrapolateRight: 'clamp' });
  const lp = pop(f);
  const rot = (1 - Math.min(1, lp)) * -40;
  const tag = snap(f - 22);
  const pillP = snap(f - 30);
  const ctaP = pop(f - 40);
  const beat = 1 + Math.max(0, Math.sin((f - 60) / 9)) * 0.025 * (f > 60 ? 1 : 0);
  return (
    <div style={{ position: 'absolute', inset: 0, width: W, height: H, background: theme.bg, opacity: bg, zIndex: 60 }}>
      <div style={{ position: 'absolute', top: 470, left: 0, width: W, display: 'flex', justifyContent: 'center' }}>
        <div style={{ transform: `scale(${lp}) rotate(${rot}deg)` }}>
          <Logo size={230} />
        </div>
      </div>
      <div
        style={{
          position: 'absolute', top: 760, left: safe.x0, width: safe.w,
          display: 'flex', justifyContent: 'center', fontSize: 120, fontWeight: 800,
          letterSpacing: '-0.05em', color: theme.ink, lineHeight: 1.1,
        }}
      >
        {brand.split('').map((c, i) => {
          const p = snap(f - 10 - i * 2);
          return (
            <span key={i} style={{ display: 'inline-block', whiteSpace: 'pre', opacity: p, transform: `translateY(${(1 - p) * 40}px)` }}>
              {c}
            </span>
          );
        })}
      </div>
      <div
        style={{
          position: 'absolute', top: 930, left: safe.x0, width: safe.w, textAlign: 'center',
          fontSize: 42, fontWeight: 600, color: theme.sub, letterSpacing: '-0.02em', lineHeight: 1.25,
          opacity: tag, transform: `translateY(${(1 - tag) * 24}px)`,
        }}
      >
        {tagline}
      </div>
      <div
        style={{
          position: 'absolute', top: 1090, left: 0, width: W, display: 'flex', justifyContent: 'center',
          opacity: pillP, transform: `translateY(${(1 - pillP) * 24}px)`,
        }}
      >
        <div
          style={{
            background: theme.soft, color: theme.primary, fontSize: 36, fontWeight: 700,
            padding: '16px 36px', borderRadius: 40, letterSpacing: '-0.02em',
          }}
        >
          {pill}
        </div>
      </div>
      <div style={{ position: 'absolute', top: 1220, left: 0, width: W, display: 'flex', justifyContent: 'center' }}>
        <div
          style={{
            background: grad, color: '#fff', fontSize: 46, fontWeight: 800, letterSpacing: '-0.03em',
            padding: '30px 64px', borderRadius: 80, boxShadow: `0 18px 44px ${theme.shadow}`,
            transform: `scale(${Math.max(0, ctaP) * beat})`, opacity: Math.min(1, ctaP * 2),
          }}
        >
          {cta}
        </div>
      </div>
    </div>
  );
};
