import React from 'react';
import { useCurrentFrame } from 'remotion';
import { snap } from '../anim';
import { theme, grad } from '../theme';

export const Card: React.FC<{ style?: React.CSSProperties; children?: React.ReactNode }> = ({ style, children }) => (
  <div
    style={{
      background: theme.card,
      border: `2px solid ${theme.line}`,
      borderRadius: 28,
      boxShadow: `0 10px 30px ${theme.shadow}`,
      boxSizing: 'border-box',
      ...style,
    }}
  >
    {children}
  </div>
);

type Tone = 'ok' | 'warn' | 'soft' | 'grad';
export const Chip: React.FC<{ text: string; tone?: Tone; size?: number; style?: React.CSSProperties }> = ({
  text,
  tone = 'soft',
  size = 30,
  style,
}) => {
  const map: Record<Tone, { bg: string; fg: string }> = {
    ok: { bg: theme.okBg, fg: theme.ok },
    warn: { bg: theme.warnBg, fg: theme.warn },
    soft: { bg: theme.soft, fg: theme.primary },
    grad: { bg: grad, fg: '#fff' },
  };
  const c = map[tone];
  return (
    <div
      style={{
        background: c.bg,
        color: c.fg,
        fontSize: size,
        fontWeight: 700,
        letterSpacing: '-0.02em',
        lineHeight: 1.1,
        padding: `${size * 0.3}px ${size * 0.6}px`,
        borderRadius: size,
        whiteSpace: 'nowrap',
        display: 'inline-block',
        ...style,
      }}
    >
      {text}
    </div>
  );
};

export const Txt: React.FC<{
  size?: number;
  weight?: number;
  color?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}> = ({ size = 40, weight = 700, color = theme.ink, style, children }) => (
  <div
    style={{
      fontSize: size,
      fontWeight: weight,
      color,
      letterSpacing: '-0.03em',
      lineHeight: 1.16,
      ...style,
    }}
  >
    {children}
  </div>
);

// Skeleton text line: grows in (when `from` is given) and carries a moving shimmer.
export const Bar: React.FC<{ w: number | string; h?: number; from?: number; style?: React.CSSProperties }> = ({
  w,
  h = 18,
  from,
  style,
}) => {
  const f = useCurrentFrame();
  const g = from === undefined ? 1 : snap(f - from, 16);
  const width = typeof w === 'number' ? w * g : w;
  return (
    <div
      style={{
        width,
        height: h,
        borderRadius: h,
        background: theme.line,
        position: 'relative',
        overflow: 'hidden',
        opacity: Math.min(1, g * 3),
        ...style,
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: `${((f * 1.7) % 150) - 30}%`,
          width: '30%',
          background: 'linear-gradient(100deg, rgba(255,255,255,0), rgba(255,255,255,0.7), rgba(255,255,255,0))',
        }}
      />
    </div>
  );
};

export const IconBox: React.FC<{ size?: number; children: React.ReactNode; tone?: 'grad' | 'soft' | 'ok' | 'warn' }> = ({
  size = 76,
  children,
  tone = 'grad',
}) => {
  const bg = tone === 'grad' ? grad : tone === 'ok' ? theme.okBg : tone === 'warn' ? theme.warnBg : theme.soft;
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.3,
        background: bg,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
    >
      {children}
    </div>
  );
};

const sv = { fill: 'none', strokeWidth: 3.2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
// With `from` the tick is drawn on, stroke by stroke.
export const IcCheck: React.FC<{ size?: number; color?: string; from?: number }> = ({ size = 36, color = '#fff', from }) => {
  const f = useCurrentFrame();
  const p = from === undefined ? 1 : snap(f - from, 12);
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...sv} stroke={color}>
      <path d="M5 12.5l4.5 4.5L19 7.5" strokeDasharray={22} strokeDashoffset={22 * (1 - p)} />
    </svg>
  );
};
export const IcDoc: React.FC<{ size?: number; color?: string }> = ({ size = 36, color = '#fff' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...sv} stroke={color}>
    <path d="M7 3h7l4 4v14H7z" /><path d="M14 3v4h4M10 12h5M10 16h5" />
  </svg>
);
export const IcSpark: React.FC<{ size?: number; color?: string }> = ({ size = 36, color = '#fff' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...sv} stroke={color}>
    <path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" />
  </svg>
);
export const IcQuestion: React.FC<{ size?: number; color?: string }> = ({ size = 36, color = '#fff' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...sv} stroke={color}>
    <path d="M9 9a3 3 0 1 1 4.5 2.6c-1 .6-1.5 1.2-1.5 2.4M12 17.5v.1" />
  </svg>
);
export const IcArrowDown: React.FC<{ size?: number; color?: string }> = ({ size = 48, color = theme.primary }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...sv} stroke={color}><path d="M12 4v15M6 13l6 6 6-6" /></svg>
);
export const IcList: React.FC<{ size?: number; color?: string }> = ({ size = 36, color = '#fff' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...sv} stroke={color}><path d="M8 6h12M8 12h12M8 18h12M4 6v.1M4 12v.1M4 18v.1" /></svg>
);
export const IcPerson: React.FC<{ size?: number; color?: string }> = ({ size = 36, color = '#fff' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...sv} stroke={color}><circle cx="12" cy="8" r="3.5" /><path d="M5 20c0-4 3-6 7-6s7 2 7 6" /></svg>
);
