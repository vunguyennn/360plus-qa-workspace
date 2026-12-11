import React, { useId } from 'react';
import { snap } from '../../anim';
import { theme } from '../../theme';

/* Small flat-illustration kit (SVG, palette from theme). Every piece is drawn in a local coordinate
   system and positioned with x/y, so a hero scene is just a composition of these. */

export const C = {
  ...theme,
  navy2: '#1F2A44',
  skin1: '#F2C9A5',
  skin2: '#D9A07A',
  skin3: '#B9784F',
  hair1: '#2B2A33',
  hair2: '#6B3F2A',
  hair3: '#C9A04A',
  coral: '#E8765C',
  coralBg: '#FCE6E0',
  sky: '#CFE0FF',
  paper: '#FFFFFF',
};

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const prog = (t: number, a: number, b: number) => clamp01((t - a) / Math.max(1e-6, b - a));

/* ── motion wrappers ── */
// Appear at frame d (relative to the scene): fade + slide + grow.
export const Ap: React.FC<{ t: number; d?: number; dx?: number; dy?: number; sc?: number; k?: number; children?: React.ReactNode }> = ({
  t, d = 0, dx = 0, dy = 18, sc = 0.92, k = 14, children,
}) => {
  const p = snap(t - d, k);
  if (p <= 0.001) return null;
  return (
    <g style={{ opacity: Math.min(1, p * 1.4), transform: `translate(${(1 - p) * dx}px, ${(1 - p) * dy}px) scale(${sc + (1 - sc) * p})`, transformBox: 'fill-box', transformOrigin: 'center' }}>
      {children}
    </g>
  );
};
// Idle float.
export const Fl: React.FC<{ t: number; amp?: number; ph?: number; children?: React.ReactNode }> = ({ t, amp = 5, ph = 0, children }) => (
  <g style={{ transform: `translateY(${Math.sin(t / 26 + ph) * amp}px)` }}>{children}</g>
);
// Placed group.
export const At: React.FC<{ x: number; y: number; s?: number; r?: number; children?: React.ReactNode }> = ({ x, y, s = 1, r = 0, children }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>{children}</g>
);

/* ── icons (24×24 stroke paths) ── */
const IC: Record<string, string> = {
  spark: 'M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  x: 'M6 6l12 12M18 6L6 18',
  question: 'M9 9a3 3 0 1 1 4.5 2.6c-1 .6-1.5 1.2-1.5 2.4M12 17.5v.1',
  search: 'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM15.5 15.5L20 20',
  clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2',
  camera: 'M4 8h3l1.5-2h7L17 8h3v11H4zM12 10a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z',
  bug: 'M9 7a3 3 0 0 1 6 0M8 9h8v6a4 4 0 0 1-8 0zM4 10l4 1.5M20 10l-4 1.5M4 18l4-2M20 18l-4-2M12 9v10',
  doc: 'M7 3h7l4 4v14H7zM14 3v4h4M10 12h5M10 16h5',
  flag: 'M6 21V4M6 4h11l-2 4 2 4H6',
  trophy: 'M8 4h8v5a4 4 0 0 1-8 0zM8 6H4v2a3 3 0 0 0 4 3M16 6h4v2a3 3 0 0 1-4 3M12 13v4M8 20h8M10 17h4',
  book: 'M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2zM4 19V5M8 7h6',
  shield: 'M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z',
  layers: 'M12 3l9 5-9 5-9-5zM3 13l9 5 9-5',
  link: 'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1',
  arrow: 'M4 12h15M13 6l6 6-6 6',
  down: 'M12 4v15M6 13l6 6 6-6',
  loop: 'M20 8a8 8 0 0 0-14-2M4 4v4h4M4 16a8 8 0 0 0 14 2M20 20v-4h-4',
  phone: 'M5 5h14a1 1 0 0 1 1 1v9H4V6a1 1 0 0 1 1-1zM2 19h20M9.5 15v4M14.5 15v4',
  laptop: 'M5 5h14a1 1 0 0 1 1 1v9H4V6a1 1 0 0 1 1-1zM2 19h20M9.5 15v4M14.5 15v4',
  pin: 'M12 21s-6-5.5-6-10a6 6 0 0 1 12 0c0 4.5-6 10-6 10zM12 8.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z',
  mail: 'M3 6h18v13H3zM3 7l9 7 9-7',
  db: 'M5 6c0-1.7 3.1-3 7-3s7 1.3 7 3-3.1 3-7 3-7-1.3-7-3zM5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3',
  play: 'M8 5l11 7-11 7z',
  chart: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
  folder: 'M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z',
  swap: 'M4 8h14M14 4l4 4-4 4M20 16H6M10 12l-4 4 4 4',
  users: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 19c0-3 2.7-5 6-5s6 2 6 5M17 11a2.5 2.5 0 1 0 0-5M17 14c2.5 0 4.5 1.6 4.5 4',
  chat: 'M4 5h16v11H9l-5 4z',
  cal: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',
  stop: 'M8 3h8l5 5v8l-5 5H8l-5-5V8zM8 12h8',
  person: 'M12 4.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zM5 20c0-4 3-6 7-6s7 2 7 6',
  list: 'M8 6h12M8 12h12M8 18h12M4 6v.1M4 12v.1M4 18v.1',
  edit: 'M4 20h4L19 9l-4-4L4 16zM13 7l4 4',
  eye: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
  lock: 'M6 11h12v9H6zM9 11V8a3 3 0 0 1 6 0v3',
  bell: 'M6 17V11a6 6 0 0 1 12 0v6l2 2H4zM10 21h4',
  at: 'M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM16 12v1.5a2.5 2.5 0 0 0 5 0V12a9 9 0 1 0-3.5 7',
  save: 'M5 4h12l3 3v13H5zM8 4v5h8V4M8 20v-6h8v6',
  star: 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z',
  target: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM12 11a1 1 0 1 0 0 2 1 1 0 0 0 0-2z',
};
export const Ic: React.FC<{ n: keyof typeof IC | string; x?: number; y?: number; size?: number; color?: string; fill?: string; sw?: number }> = ({
  n, x = 0, y = 0, size = 32, color = C.primary, fill = 'none', sw = 2.4,
}) => (
  <g transform={`translate(${x} ${y}) scale(${size / 24})`} fill={fill} stroke={color} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
    <path d={IC[n]} />
  </g>
);

/* ── shapes ── */
export const Card: React.FC<{ x: number; y: number; w: number; h: number; r?: number; fill?: string; stroke?: string; sh?: boolean; children?: React.ReactNode }> = ({
  x, y, w, h, r = 24, fill = C.card, stroke = C.line, sh = true, children,
}) => (
  <g transform={`translate(${x} ${y})`}>
    {sh && <rect x={0} y={8} width={w} height={h} rx={r} fill="rgba(31,36,41,0.10)" />}
    <rect width={w} height={h} rx={r} fill={fill} stroke={stroke} strokeWidth={2.5} />
    {children}
  </g>
);
export const Bars: React.FC<{ x: number; y: number; w: number; n?: number; gap?: number; h?: number; color?: string }> = ({ x, y, w, n = 2, gap = 14, h = 9, color = C.line }) => (
  <g>
    {Array.from({ length: n }, (_, i) => (
      <rect key={i} x={x} y={y + i * gap} width={w * (i === n - 1 && n > 1 ? 0.62 : 1)} height={h} rx={h / 2} fill={color} />
    ))}
  </g>
);
export const Pill: React.FC<{ x: number; y: number; text: string; fill?: string; color?: string; size?: number; w?: number }> = ({
  x, y, text, fill = C.soft, color = C.primary, size = 22, w,
}) => {
  const ww = w ?? text.length * size * 0.56 + size * 1.5;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={ww} height={size * 1.7} rx={size * 0.85} fill={fill} />
      <text x={ww / 2} y={size * 1.18} textAnchor="middle" fontSize={size} fontWeight={800} fill={color} letterSpacing="-0.02em">{text}</text>
    </g>
  );
};
export const Label: React.FC<{ x: number; y: number; text: string; size?: number; color?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number }> = ({
  x, y, text, size = 28, color = C.ink, anchor = 'middle', weight = 800,
}) => (
  <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={weight} fill={color} letterSpacing="-0.02em">{text}</text>
);
export const Bubble: React.FC<{ x: number; y: number; w: number; h: number; tail?: 'l' | 'r' | 'b'; fill?: string; stroke?: string; children?: React.ReactNode }> = ({
  x, y, w, h, tail = 'b', fill = C.card, stroke = C.line, children,
}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect y={6} width={w} height={h} rx={26} fill="rgba(31,36,41,0.08)" />
    <rect width={w} height={h} rx={26} fill={fill} stroke={stroke} strokeWidth={2.5} />
    {tail === 'b' && <path d={`M${w * 0.22} ${h - 1} l16 22 l16 -22z`} fill={fill} stroke={stroke} strokeWidth={2.5} strokeLinejoin="round" />}
    {tail === 'l' && <path d={`M1 ${h * 0.6} l-22 14 l22 6z`} fill={fill} stroke={stroke} strokeWidth={2.5} strokeLinejoin="round" />}
    {tail === 'r' && <path d={`M${w - 1} ${h * 0.6} l22 14 l-22 6z`} fill={fill} stroke={stroke} strokeWidth={2.5} strokeLinejoin="round" />}
    {tail === 'b' && <rect x={w * 0.22 + 3} y={h - 5} width={26} height={8} fill={fill} />}
    {children}
  </g>
);
export const Badge: React.FC<{ x: number; y: number; n: string; r?: number; fill?: string; color?: string; size?: number }> = ({ x, y, n, r = 22, fill = C.ok, color = '#fff', size = 22 }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill={fill} />
    {n.length <= 2 && /^[0-9?!]+$/.test(n) ? <text y={size * 0.36} textAnchor="middle" fontSize={size} fontWeight={800} fill={color}>{n}</text> : <Ic n={n} x={-r * 0.6} y={-r * 0.6} size={r * 1.2} color={color} sw={3} />}
  </g>
);

/* ── people ── */
type PersonProps = { x: number; y: number; s?: number; skin?: string; hair?: string; shirt?: string; style?: 'short' | 'long' | 'bun' | 'cap'; mouth?: 'smile' | 'open' | 'flat'; flip?: boolean; tie?: boolean };
export const Person: React.FC<PersonProps> = ({ x, y, s = 1, skin = C.skin1, hair = C.hair1, shirt = C.primary, style = 'short', mouth = 'smile', flip, tie }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <ellipse cx={0} cy={124} rx={70} ry={9} fill="rgba(31,36,41,0.10)" />
    {style === 'long' && <rect x={-48} y={-34} width={96} height={104} rx={42} fill={hair} />}
    <path d="M-64 122 Q-64 54 0 54 Q64 54 64 122 Z" fill={shirt} />
    <path d="M-16 54 L0 78 L16 54z" fill="#fff" opacity={0.9} />
    {tie && <path d="M0 76 l-7 10 l7 28 l7 -28z" fill={C.coral} />}
    <rect x={-12} y={32} width={24} height={26} rx={8} fill={skin} />
    <circle cx={0} cy={0} r={42} fill={skin} />
    {style === 'short' && <path d="M-44 -4 Q-46 -52 0 -52 Q46 -52 44 -4 Q32 -30 4 -28 Q-26 -26 -44 -4z" fill={hair} />}
    {style === 'long' && <path d="M-44 4 Q-48 -52 0 -52 Q48 -52 44 4 Q34 -30 0 -30 Q-34 -30 -44 4z" fill={hair} />}
    {style === 'bun' && (<><circle cx={0} cy={-58} r={17} fill={hair} /><path d="M-44 -2 Q-46 -50 0 -50 Q46 -50 44 -2 Q30 -28 0 -28 Q-30 -28 -44 -2z" fill={hair} /></>)}
    {style === 'cap' && (<><path d="M-46 -8 Q-46 -54 0 -54 Q46 -54 46 -8z" fill={shirt} /><rect x={-4} y={-14} width={58} height={12} rx={6} fill={shirt} /></>)}
    <circle cx={-15} cy={6} r={5} fill={C.ink} />
    <circle cx={15} cy={6} r={5} fill={C.ink} />
    <circle cx={-27} cy={20} r={7} fill={C.coral} opacity={0.25} />
    <circle cx={27} cy={20} r={7} fill={C.coral} opacity={0.25} />
    {mouth === 'smile' && <path d="M-12 20 Q0 32 12 20" fill="none" stroke={C.ink} strokeWidth={4} strokeLinecap="round" />}
    {mouth === 'open' && <path d="M-11 19 Q0 38 11 19z" fill={C.ink} />}
    {mouth === 'flat' && <path d="M-9 24 H9" stroke={C.ink} strokeWidth={4} strokeLinecap="round" />}
  </g>
);

export const Robot: React.FC<{ x: number; y: number; s?: number; t?: number; talk?: boolean }> = ({ x, y, s = 1, t = 0, talk }) => {
  const id = useId().replace(/:/g, '');
  const blink = Math.floor(t / 4) % 38 === 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={C.gradFrom} /><stop offset="1" stopColor={C.gradTo} /></linearGradient></defs>
      <ellipse cx={0} cy={118} rx={62} ry={9} fill="rgba(31,36,41,0.10)" />
      <line x1={0} y1={-52} x2={0} y2={-74} stroke={C.primary} strokeWidth={5} strokeLinecap="round" />
      <circle cx={0} cy={-80} r={8} fill={C.hookKey} />
      <rect x={-34} y={52} width={68} height={58} rx={22} fill={`url(#${id})`} />
      <Ic n="spark" x={-14} y={64} size={28} color="#fff" sw={2.6} />
      <rect x={-56} y={-52} width={112} height={96} rx={32} fill={`url(#${id})`} />
      <rect x={-42} y={-38} width={84} height={58} rx={22} fill="#fff" />
      {blink ? (<><path d="M-28 -10 h16 M12 -10 h16" stroke={C.primary} strokeWidth={5} strokeLinecap="round" /></>) : (<><circle cx={-19} cy={-10} r={9} fill={C.primary} /><circle cx={19} cy={-10} r={9} fill={C.primary} /><circle cx={-16} cy={-13} r={3} fill="#fff" /><circle cx={22} cy={-13} r={3} fill="#fff" /></>)}
      {talk ? <ellipse cx={0} cy={10} rx={9} ry={5 + Math.abs(Math.sin(t / 3)) * 4} fill={C.primary} /> : <path d="M-10 9 Q0 17 10 9" fill="none" stroke={C.primary} strokeWidth={4} strokeLinecap="round" />}
      <circle cx={-62} cy={-4} r={9} fill={C.gradTo} /><circle cx={62} cy={-4} r={9} fill={C.gradTo} />
    </g>
  );
};

/* ── phone ── */
export const SCREEN_W = 240;
export const Phone: React.FC<{ x: number; y: number; w?: number; h?: number; r?: number; children?: React.ReactNode; dim?: boolean }> = ({ x, y, w = 260, h = 520, r = 0, children, dim }) => {
  const id = useId().replace(/:/g, '');
  const iw = w - 20;
  const ih = h - 20;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r} ${w / 2} ${h / 2})`}>
      <rect x={0} y={14} width={w} height={h} rx={46} fill="rgba(31,36,41,0.12)" />
      <rect width={w} height={h} rx={46} fill={C.navy2} />
      <rect x={10} y={10} width={iw} height={ih} rx={36} fill="#fff" />
      <clipPath id={id}><rect x={10} y={10} width={iw} height={ih} rx={36} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <g transform="translate(10 10)">
          <rect width={iw} height={ih} fill={C.paper} />
          {children}
          <rect width={iw} height={40} fill="#fff" />
          <text x={26} y={28} fontSize={15} fontWeight={800} fill={C.ink}>9:41</text>
          <rect x={iw - 54} y={16} width={26} height={13} rx={4} fill="none" stroke={C.ink} strokeWidth={2} />
          <rect x={iw - 51} y={19} width={17} height={7} rx={2} fill={C.ink} />
          <rect x={iw / 2 - 36} y={8} width={72} height={20} rx={10} fill={C.navy2} />
          <rect x={iw / 2 - 52} y={ih - 14} width={104} height={6} rx={3} fill={C.navy2} opacity={0.85} />
          {dim && <rect width={iw} height={ih} fill="rgba(255,255,255,0.65)" />}
        </g>
      </g>
    </g>
  );
};

// Screens (drawn in the phone's inner coordinates; inner width = phone w - 20).
export const ListScreen: React.FC<{ w: number; h: number; hi?: number; rows?: number; title?: string; tag?: boolean; stale?: boolean; ids?: string[] }> = ({
  w, h, hi = -1, rows = 5, title = 'Smartphone', tag, stale, ids = [],
}) => (
  <g>
    <text x={22} y={76} fontSize={24} fontWeight={800} fill={C.ink} letterSpacing="-0.02em">{title}</text>
    <rect x={18} y={90} width={w - 36} height={34} rx={17} fill={C.soft} />
    <Ic n="search" x={28} y={96} size={22} color={C.sub} sw={2.6} />
    <rect x={60} y={103} width={w * 0.3} height={8} rx={4} fill={C.line} />
    {Array.from({ length: rows }, (_, i) => {
      const y = 140 + i * 74;
      if (y + 64 > h - 20) return null;
      const lit = i === hi;
      return (
        <g key={i} transform={`translate(14 ${y})`}>
          <rect width={w - 28} height={64} rx={18} fill={lit ? C.soft : '#fff'} stroke={lit ? C.gradTo : C.line} strokeWidth={lit ? 3 : 2} />
          <rect x={12} y={12} width={40} height={40} rx={12} fill={lit ? C.primary : C.soft} />
          <Ic n="phone" x={20} y={20} size={24} color={lit ? '#fff' : C.primary} sw={2.6} />
          <rect x={64} y={16} width={w * 0.3 + (i % 3) * 8} height={10} rx={5} fill={lit ? C.primary : C.line} />
          {tag && lit && ids[0] ? <text x={64} y={50} fontSize={14} fontWeight={800} fill={C.gradTo}>{ids[0]}</text> : <rect x={64} y={36} width={w * 0.18} height={8} rx={4} fill={C.line} />}
          <circle cx={w - 54} cy={32} r={6} fill={stale && lit ? C.warn : i % 2 ? C.line : C.ok} />
        </g>
      );
    })}
  </g>
);
export const DetailScreen: React.FC<{ w: number; h: number; name?: string; id?: string; value?: string; changed?: boolean; saved?: boolean; hiId?: boolean; fields?: number }> = ({
  w, h, name = 'Smartphone A', id = 'ID 4F2A', value, changed, saved, hiId, fields = 3,
}) => (
  <g>
    <Ic n="arrow" x={20} y={54} size={24} color={C.primary} sw={2.8} />
    <text x={54} y={74} fontSize={22} fontWeight={800} fill={C.ink} letterSpacing="-0.02em">Chi tiết</text>
    <rect x={18} y={92} width={w - 36} height={120} rx={22} fill={C.soft} />
    <rect x={w / 2 - 28} y={108} width={56} height={90} rx={12} fill="#fff" stroke={C.gradTo} strokeWidth={3} />
    <rect x={w / 2 - 12} y={186} width={24} height={4} rx={2} fill={C.gradTo} />
    <text x={22} y={246} fontSize={21} fontWeight={800} fill={C.ink} letterSpacing="-0.02em">{name}</text>
    <g transform="translate(22 258)">
      <rect width={96} height={30} rx={15} fill={hiId ? C.hookKey : C.soft} stroke={hiId ? C.warn : 'none'} strokeWidth={2.5} />
      <text x={48} y={21} textAnchor="middle" fontSize={15} fontWeight={800} fill={hiId ? C.ink : C.primary}>{id}</text>
    </g>
    {Array.from({ length: fields }, (_, i) => {
      const y = 308 + i * 56;
      if (y + 44 > h - 90) return null;
      const isVal = i === 0 && value;
      return (
        <g key={i} transform={`translate(18 ${y})`}>
          <rect width={w - 36} height={44} rx={14} fill={isVal && changed ? C.okBg : '#fff'} stroke={isVal && changed ? C.ok : C.line} strokeWidth={2} />
          <rect x={14} y={10} width={44} height={7} rx={3.5} fill={C.line} />
          {isVal ? <text x={14} y={36} fontSize={15} fontWeight={800} fill={changed ? C.ok : C.ink}>{value}</text> : <rect x={14} y={25} width={w * 0.34} height={8} rx={4} fill={C.line} />}
        </g>
      );
    })}
    <g transform={`translate(18 ${h - 78})`}>
      <rect width={w - 36} height={44} rx={22} fill={saved ? C.ok : C.primary} />
      <text x={(w - 36) / 2} y={29} textAnchor="middle" fontSize={18} fontWeight={800} fill="#fff">{saved ? 'Đã lưu' : 'Lưu'}</text>
    </g>
  </g>
);

export const Cursor: React.FC<{ x: number; y: number; tap?: number }> = ({ x, y, tap = 0 }) => (
  <g transform={`translate(${x} ${y})`}>
    {tap > 0 && tap < 1 && <circle r={10 + tap * 44} fill="none" stroke={C.gradTo} strokeWidth={5 * (1 - tap)} opacity={1 - tap} />}
    <g transform={`scale(${1 - 0.12 * Math.sin(Math.min(1, tap * 2) * Math.PI)})`}>
      <path d="M0 0 L0 38 L10 29 L18 46 L26 42 L18 26 L32 26z" fill="#fff" stroke={C.ink} strokeWidth={3} strokeLinejoin="round" />
    </g>
  </g>
);

/* ── objects ── */
export const Doc: React.FC<{ x: number; y: number; w?: number; h?: number; lines?: number; hi?: number[]; title?: string; r?: number; accent?: string }> = ({
  x, y, w = 200, h = 250, lines = 7, hi = [], title, r = 0, accent = C.primary,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${r} ${w / 2} ${h / 2})`}>
    <rect y={8} width={w} height={h} rx={18} fill="rgba(31,36,41,0.10)" />
    <path d={`M0 18 Q0 0 18 0 H${w - 44} L${w} 44 V${h - 18} Q${w} ${h} ${w - 18} ${h} H18 Q0 ${h} 0 ${h - 18}z`} fill="#fff" stroke={C.line} strokeWidth={2.5} strokeLinejoin="round" />
    <path d={`M${w - 44} 0 V26 Q${w - 44} 44 ${w - 26} 44 H${w}`} fill={C.soft} stroke={C.line} strokeWidth={2.5} />
    {title && <text x={20} y={44} fontSize={20} fontWeight={800} fill={accent}>{title}</text>}
    {Array.from({ length: lines }, (_, i) => {
      const ly = (title ? 64 : 34) + i * 26;
      if (ly + 12 > h - 14) return null;
      const lit = hi.includes(i);
      return (
        <g key={i}>
          {lit && <rect x={12} y={ly - 7} width={w - 24} height={22} rx={8} fill={C.hookKey} opacity={0.7} />}
          <rect x={20} y={ly} width={(w - 40) * (i % 3 === 2 ? 0.6 : 1)} height={8} rx={4} fill={lit ? C.ink : C.line} opacity={lit ? 0.55 : 1} />
        </g>
      );
    })}
  </g>
);
export const Folder: React.FC<{ x: number; y: number; w?: number; h?: number; label?: string; color?: string }> = ({ x, y, w = 200, h = 150, label, color = C.gradTo }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect y={8} width={w} height={h} rx={20} fill="rgba(31,36,41,0.10)" />
    <path d={`M0 22 Q0 0 22 0 H${w * 0.38} L${w * 0.46} 22 H${w - 22} Q${w} 22 ${w} 44 V${h - 20} Q${w} ${h} ${w - 20} ${h} H20 Q0 ${h} 0 ${h - 20}z`} fill={color} />
    <rect y={44} width={w} height={h - 44} rx={20} fill={C.primary} opacity={0.18} />
    {label && <text x={w / 2} y={h * 0.7} textAnchor="middle" fontSize={26} fontWeight={800} fill="#fff">{label}</text>}
  </g>
);
export const Sheet: React.FC<{ x: number; y: number; w?: number; h?: number; cols?: number; rows?: number; hiCol?: number; ticks?: number[]; newCol?: number }> = ({
  x, y, w = 360, h = 300, cols = 3, rows = 5, hiCol = -1, ticks = [], newCol = -1,
}) => {
  const cw = w / cols;
  const rh = (h - 44) / rows;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect y={8} width={w} height={h} rx={18} fill="rgba(31,36,41,0.10)" />
      <rect width={w} height={h} rx={18} fill="#fff" stroke={C.line} strokeWidth={2.5} />
      <path d={`M0 44 V18 Q0 0 18 0 H${w - 18} Q${w} 0 ${w} 18 V44z`} fill={C.primary} />
      {Array.from({ length: cols }, (_, c) => (
        <g key={c}>
          {(c === hiCol || c === newCol) && <rect x={c * cw + 3} y={46} width={cw - 6} height={h - 50} rx={10} fill={C.hookKey} opacity={0.35} />}
          <rect x={c * cw + 14} y={18} width={cw * 0.5} height={9} rx={4.5} fill="#fff" opacity={0.85} />
          {c > 0 && <line x1={c * cw} y1={0} x2={c * cw} y2={h} stroke={C.line} strokeWidth={2} />}
        </g>
      ))}
      {Array.from({ length: rows }, (_, r) => (
        <g key={r}>
          <line x1={0} y1={44 + r * rh} x2={w} y2={44 + r * rh} stroke={C.line} strokeWidth={2} />
          {Array.from({ length: cols }, (_, c) => (
            <rect key={c} x={c * cw + 14} y={44 + r * rh + rh / 2 - 4} width={cw * (0.3 + ((r * 3 + c) % 4) * 0.1)} height={8} rx={4} fill={C.line} />
          ))}
          {ticks.includes(r) && <Ic n="check" x={w - 40} y={44 + r * rh + rh / 2 - 13} size={26} color={C.ok} sw={3.4} />}
        </g>
      ))}
    </g>
  );
};
export const Ladybug: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={38} ry={40} fill="rgba(31,36,41,0.12)" />
    <ellipse cx={0} cy={-2} rx={36} ry={38} fill={C.coral} />
    <path d="M0 -40 V36" stroke={C.ink} strokeWidth={3} />
    <circle cx={0} cy={-44} r={16} fill={C.ink} />
    <circle cx={-16} cy={-12} r={7} fill={C.ink} /><circle cx={16} cy={-12} r={7} fill={C.ink} />
    <circle cx={-18} cy={14} r={6} fill={C.ink} /><circle cx={18} cy={14} r={6} fill={C.ink} />
    <path d="M-8 -58 L-16 -72 M8 -58 L16 -72" stroke={C.ink} strokeWidth={3} strokeLinecap="round" />
    <path d="M-34 -14 L-52 -22 M34 -14 L52 -22 M-34 8 L-54 10 M34 8 L54 10 M-30 26 L-48 38 M30 26 L48 38" stroke={C.ink} strokeWidth={3} strokeLinecap="round" />
  </g>
);
export const Magnifier: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <circle cx={0} cy={0} r={46} fill="rgba(255,255,255,0.35)" stroke={C.primary} strokeWidth={10} />
    <path d="M32 34 L74 78" stroke={C.primary} strokeWidth={14} strokeLinecap="round" />
    <path d="M-26 -14 A32 32 0 0 1 -6 -32" fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.9} />
  </g>
);
export const Tag: React.FC<{ x: number; y: number; text: string; fill?: string; color?: string; size?: number }> = ({ x, y, text, fill = C.hookKey, color = C.ink, size = 20 }) => (
  <Pill x={x} y={y} text={text} fill={fill} color={color} size={size} />
);
