import React, { useId } from 'react';
import { C, Ap, Ic, Label, Card, Bars, Person, Cursor, prog } from './art';

export type HP = { t: number; u: number; pz?: number };
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
// Appear when the beat has played `at` (0..1) of its narration.
export const Au: React.FC<{ u: number; at: number; dx?: number; dy?: number; sc?: number; children?: React.ReactNode }> = ({ u, at, dx, dy, sc, children }) => (
  <Ap t={u * 100} d={at * 100} k={3} dx={dx} dy={dy} sc={sc}>{children}</Ap>
);

/* Text width estimate for Be Vietnam Pro 800 (slightly generous so pills never clip their text). */
export const tw = (text: string, size: number) => text.length * size * 0.6;

/* A pill with an optional icon and perfectly centred text. x is the left edge, or the centre when mid. */
export const Chip: React.FC<{ x: number; y: number; text: string; icon?: string; fill?: string; color?: string; size?: number; mid?: boolean; stroke?: string; ic?: string }> = ({
  x, y, text, icon, fill = C.soft, color = C.primary, size = 26, mid, stroke, ic,
}) => {
  const h = size * 1.9;
  const iw = icon ? size * 1.5 : 0;
  const w = iw + tw(text, size) + size * 1.3;
  return (
    <g transform={`translate(${mid ? x - w / 2 : x} ${y})`}>
      <rect width={w} height={h} rx={h / 2} fill={fill} stroke={stroke ?? 'none'} strokeWidth={stroke ? 3 : 0} />
      {icon && <Ic n={icon} x={size * 0.55} y={h / 2 - size * 0.55} size={size * 1.1} color={ic ?? color} sw={2.8} />}
      <text x={iw + (w - iw) / 2} y={h / 2 + 1} textAnchor="middle" dominantBaseline="central" fontSize={size} fontWeight={800} fill={color} letterSpacing="-0.02em">{text}</text>
    </g>
  );
};
export const chipW = (text: string, size = 26, icon = false) => (icon ? size * 1.5 : 0) + tw(text, size) + size * 1.3;

/* Round icon callout with a label under it. */
export const Call: React.FC<{ x: number; y: number; icon: string; label?: string; lit?: boolean; color?: string; r?: number; size?: number }> = ({ x, y, icon, label, lit, color = C.primary, r = 46, size = 26 }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} cy={5} fill="rgba(31,36,41,0.10)" />
    <circle r={r} fill={lit ? color : '#fff'} stroke={lit ? color : C.line} strokeWidth={3} />
    <Ic n={icon} x={-r * 0.5} y={-r * 0.5} size={r} color={lit ? '#fff' : color} sw={2.6} />
    {label && <Label x={0} y={r + 38} text={label} size={size} />}
  </g>
);

/* ───────── laptop + the 360 Plus web app ───────── */
export const Laptop: React.FC<{ x: number; y: number; w?: number; h?: number; children?: React.ReactNode }> = ({ x, y, w = 600, h = 360, children }) => {
  const id = useId().replace(/:/g, '');
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx={(w + 28) / 2} cy={h + 58} rx={(w + 140) / 2} ry={13} fill="rgba(31,36,41,0.10)" />
      <rect width={w + 28} height={h + 28} rx={24} fill={C.navy2} />
      <circle cx={(w + 28) / 2} cy={7} r={2.6} fill="#5B6785" />
      <clipPath id={id}><rect x={14} y={14} width={w} height={h} rx={8} /></clipPath>
      <g clipPath={`url(#${id})`}><g transform="translate(14 14)">{children}</g></g>
      <path d={`M-36 ${h + 28} H${w + 64} Q${w + 64} ${h + 50} ${w + 52} ${h + 50} H-24 Q-36 ${h + 50} -36 ${h + 28}z`} fill="#C9CFE0" />
      <rect x={(w + 28) / 2 - 50} y={h + 28} width={100} height={9} rx={4.5} fill="#AEB6CC" />
    </g>
  );
};

export type AppProps = {
  view?: 'list' | 'detail' | 'menu'; hi?: number; stale?: boolean; value?: string; changed?: boolean; saved?: boolean;
  id?: string; showId?: boolean; hiId?: boolean; name?: string; nav?: number; rows?: number; fields?: number;
  cur?: { x: number; y: number; tap?: number } | null; dim?: boolean; warn?: boolean;
};
export const APP_W = 600;
export const APP_H = 360;
const NAV = ['layers', 'bell', 'laptop', 'list', 'shield'];
export const App: React.FC<AppProps> = ({
  view = 'list', hi = 1, stale, value, changed, saved, id = 'ID 4F2A', showId, hiId, name = 'Smartphone A', nav = 2, rows = 4, fields = 4, cur, dim, warn,
}) => (
  <g>
    <rect width={APP_W} height={APP_H} fill="#fff" />
    <rect y={40} width={60} height={APP_H - 40} fill={C.soft} />
    <rect width={APP_W} height={40} fill="#fff" />
    <line x1={0} y1={40} x2={APP_W} y2={40} stroke={C.line} strokeWidth={2} />
    <circle cx={26} cy={20} r={11} fill={C.gradTo} />
    <rect x={210} y={9} width={230} height={22} rx={11} fill={C.soft} />
    <Ic n="search" x={220} y={11} size={18} color={C.sub} sw={2.8} />
    <rect x={246} y={17} width={90} height={7} rx={3.5} fill={C.line} />
    <circle cx={APP_W - 26} cy={20} r={13} fill={C.skin2} />
    {NAV.map((ic, i) => (
      <g key={ic}>
        {i === nav && <rect x={8} y={56 + i * 52} width={44} height={44} rx={14} fill={C.primary} />}
        <Ic n={ic} x={19} y={67 + i * 52} size={22} color={i === nav ? '#fff' : C.sub} sw={2.6} />
      </g>
    ))}
    {view !== 'detail' && (
      <g>
        <text x={84} y={72} dominantBaseline="central" fontSize={22} fontWeight={800} fill={C.ink} letterSpacing="-0.02em">Devices › Smartphone</text>
        <rect x={84} y={90} width={210} height={30} rx={15} fill={C.soft} />
        <Ic n="search" x={94} y={96} size={18} color={C.sub} sw={2.8} />
        <rect x={120} y={102} width={100} height={7} rx={3.5} fill={C.line} />
        <rect x={304} y={90} width={70} height={30} rx={15} fill={C.soft} />
        <Ic n="list" x={326} y={96} size={18} color={C.sub} sw={2.6} />
        <rect x={456} y={90} width={120} height={30} rx={15} fill={C.primary} />
        <rect x={476} y={102} width={50} height={7} rx={3.5} fill="#fff" opacity={0.9} />
        <circle cx={556} cy={105} r={3.4} fill="#fff" />
        <rect x={84} y={134} width={492} height={26} rx={8} fill={C.soft} />
        {[100, 300, 410, 500].map((x, i) => <rect key={i} x={x} y={143} width={i === 0 ? 80 : 50} height={7} rx={3.5} fill={C.line} />)}
        {Array.from({ length: rows }, (_, i) => {
          const lit = i === hi;
          const y = 166 + i * 44;
          return (
            <g key={i}>
              <rect x={84} y={y} width={492} height={36} rx={12} fill={lit ? C.soft : '#fff'} stroke={lit ? C.gradTo : C.line} strokeWidth={lit ? 3 : 2} />
              <rect x={94} y={y + 6} width={24} height={24} rx={7} fill={lit ? C.primary : C.soft} />
              <rect x={100} y={y + 12} width={12} height={9} rx={2} fill="#fff" />
              <rect x={130} y={y + 14} width={110 + (i % 3) * 14} height={8} rx={4} fill={lit ? C.primary : C.line} />
              {lit && showId ? <text x={300} y={y + 19} dominantBaseline="central" fontSize={18} fontWeight={800} fill={C.gradTo}>{id.replace('ID ', '')}</text> : <rect x={300} y={y + 14} width={50} height={8} rx={4} fill={C.line} />}
              <circle cx={433} cy={y + 18} r={6} fill={stale && lit ? C.warn : i % 2 ? C.line : C.ok} />
              {[0, 1, 2].map((d) => <circle key={d} cx={548 + 0} cy={y + 10 + d * 8} r={2.6} fill={C.sub} />)}
              {warn && lit && <Ic n="question" x={462} y={y + 5} size={26} color={C.warn} sw={3.2} />}
            </g>
          );
        })}
      </g>
    )}
    {view === 'menu' && (
      <g transform={`translate(372 ${166 + hi * 44 + 34})`}>
        <rect y={6} width={200} height={140} rx={16} fill="rgba(31,36,41,0.14)" />
        <rect width={200} height={140} rx={16} fill="#fff" stroke={C.line} strokeWidth={2.5} />
        {[['eye', C.primary], ['edit', C.primary], ['lock', C.warn]].map(([ic, col], i) => (
          <g key={ic} transform={`translate(10 ${10 + i * 42})`}>
            <rect width={180} height={36} rx={10} fill={i === 1 ? C.soft : '#fff'} />
            <Ic n={ic} x={10} y={6} size={24} color={col} sw={2.6} />
            <rect x={48} y={14} width={90 - i * 10} height={8} rx={4} fill={i === 2 ? C.line : C.gradTo} opacity={i === 2 ? 1 : 0.6} />
          </g>
        ))}
      </g>
    )}
    {view === 'detail' && (
      <g>
        <Ic n="arrow" x={84} y={58} size={22} color={C.primary} sw={3} />
        <text x={116} y={69} dominantBaseline="central" fontSize={26} fontWeight={800} fill={C.ink} letterSpacing="-0.02em">{name}</text>
        <rect x={84} y={92} width={108} height={28} rx={14} fill={hiId ? C.hookKey : C.soft} stroke={hiId ? C.warn : 'none'} strokeWidth={2.5} />
        <text x={138} y={107} textAnchor="middle" dominantBaseline="central" fontSize={18} fontWeight={800} fill={hiId ? C.ink : C.primary}>{id}</text>
        <rect x={204} y={92} width={86} height={28} rx={14} fill={C.okBg} />
        <circle cx={222} cy={106} r={6} fill={C.ok} />
        <rect x={236} y={102} width={42} height={7} rx={3.5} fill={C.ok} opacity={0.6} />
        {Array.from({ length: fields }, (_, i) => {
          const x = 84 + (i % 2) * 250;
          const y = 140 + Math.floor(i / 2) * 66;
          const isVal = i === 0 && value;
          return (
            <g key={i}>
              <rect x={x} y={y} width={242} height={54} rx={14} fill={isVal && changed ? C.okBg : '#fff'} stroke={isVal && changed ? C.ok : C.line} strokeWidth={2.5} />
              <rect x={x + 14} y={y + 11} width={50} height={7} rx={3.5} fill={C.line} />
              {isVal ? <text x={x + 14} y={y + 38} dominantBaseline="central" fontSize={20} fontWeight={800} fill={changed ? C.ok : C.ink}>{value}</text> : <rect x={x + 14} y={y + 33} width={110 + (i % 2) * 30} height={8} rx={4} fill={C.line} />}
            </g>
          );
        })}
        <rect x={84} y={APP_H - 58} width={124} height={40} rx={20} fill={saved ? C.ok : C.primary} />
        <text x={146} y={APP_H - 38} textAnchor="middle" dominantBaseline="central" fontSize={19} fontWeight={800} fill="#fff">{saved ? 'Đã lưu' : 'Lưu'}</text>
        <rect x={220} y={APP_H - 58} width={104} height={40} rx={20} fill={C.soft} stroke={C.line} strokeWidth={2} />
        <rect x={244} y={APP_H - 41} width={56} height={7} rx={3.5} fill={C.line} />
      </g>
    )}
    {dim && <rect width={APP_W} height={APP_H} fill="rgba(255,255,255,0.7)" />}
    {cur && <Cursor x={cur.x} y={cur.y} tap={cur.tap ?? 0} />}
  </g>
);

/* A chat-assistant web app (generic mock of the ChatGPT page): sidebar with projects, chat area. */
export const GptApp: React.FC<{ hi?: number; inProject?: boolean; cur?: { x: number; y: number; tap?: number } | null }> = ({ hi = 1, inProject, cur }) => (
  <g>
    <rect width={APP_W} height={APP_H} fill="#fff" />
    <rect width={176} height={APP_H} fill="#F3F4F8" />
    <text x={18} y={30} dominantBaseline="central" fontSize={22} fontWeight={800} fill={C.ink} letterSpacing="-0.02em">ChatGPT</text>
    <rect x={14} y={56} width={148} height={32} rx={12} fill="#fff" stroke={C.line} strokeWidth={2} />
    <Ic n="edit" x={24} y={62} size={20} color={C.sub} sw={2.6} /><rect x={54} y={68} width={70} height={8} rx={4} fill={C.line} />
    <rect x={18} y={104} width={60} height={8} rx={4} fill={C.sub} opacity={0.5} />
    {[0, 1, 2].map((i) => (
      <g key={i} transform={`translate(14 ${122 + i * 44})`}>
        <rect width={148} height={36} rx={12} fill={i === hi ? '#fff' : 'none'} stroke={i === hi ? C.gradTo : 'none'} strokeWidth={3} />
        <Ic n="folder" x={10} y={7} size={22} color={i === hi ? C.primary : C.sub} sw={2.4} />
        <rect x={42} y={14} width={i === hi ? 86 : 60 + i * 16} height={8} rx={4} fill={i === hi ? C.primary : C.line} />
      </g>
    ))}
    <rect x={18} y={262} width={50} height={8} rx={4} fill={C.sub} opacity={0.5} />
    {[0, 1].map((i) => <rect key={i} x={18} y={286 + i * 28} width={110 - i * 20} height={8} rx={4} fill={C.line} />)}
    {inProject ? (
      <g>
        <Ic n="folder" x={200} y={22} size={26} color={C.primary} sw={2.4} />
        <text x={236} y={36} dominantBaseline="central" fontSize={22} fontWeight={800} fill={C.ink} letterSpacing="-0.02em">360 Plus QA Academy</text>
        {[0, 1, 2].map((i) => <rect key={i} x={200} y={90 + i * 40} width={i === 1 ? 300 : 380} height={12} rx={6} fill={i === 1 ? C.gradTo : C.line} opacity={i === 1 ? 0.6 : 1} />)}
      </g>
    ) : (
      <g>
        <rect x={286} y={110} width={200} height={14} rx={7} fill={C.line} />
        <rect x={236} y={140} width={300} height={10} rx={5} fill={C.line} opacity={0.7} />
      </g>
    )}
    <rect x={200} y={APP_H - 74} width={376} height={48} rx={24} fill="#fff" stroke={C.line} strokeWidth={3} />
    <rect x={222} y={APP_H - 54} width={150} height={8} rx={4} fill={C.line} />
    <circle cx={548} cy={APP_H - 50} r={16} fill={C.primary} /><Ic n="arrow" x={540} y={APP_H - 58} size={16} color="#fff" sw={3.4} />
    {cur && <Cursor x={cur.x} y={cur.y} tap={cur.tap ?? 0} />}
  </g>
);

/* Laptop that shows the app. (lx, ly) is the lid's top-left in the hero frame. */
export const Lap: React.FC<{ t: number; x?: number; y?: number; s?: number; r?: number } & AppProps> = ({ t, x = 86, y = 100, s = 1, r = 0, ...app }) => (
  <g transform={`translate(${x + 314 * (1 - s)} ${y + 200 * (1 - s)}) scale(${s}) rotate(${r} 314 200)`}>
    <g style={{ transform: `translateY(${Math.sin(t / 26) * 4}px)` }}>
      <Laptop x={0} y={0}><App {...app} /></Laptop>
    </g>
  </g>
);

/* Browser window that holds a scaled copy of the app (for side-by-side screens). */
export const Win: React.FC<{ x: number; y: number; s?: number; r?: number; children?: React.ReactNode; tint?: string; label?: string }> = ({ x, y, s = 0.6, r = 0, children, tint, label }) => {
  const id = useId().replace(/:/g, '');
  const w = APP_W * s + 12;
  const h = APP_H * s + 40;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r} ${w / 2} ${h / 2})`}>
      <rect y={9} width={w} height={h} rx={18} fill="rgba(31,36,41,0.12)" />
      <rect width={w} height={h} rx={18} fill={C.navy2} />
      <circle cx={20} cy={17} r={5} fill="#FF7B72" /><circle cx={36} cy={17} r={5} fill="#F2C94C" /><circle cx={52} cy={17} r={5} fill="#5ED08B" />
      <rect x={72} y={8} width={w - 92} height={18} rx={9} fill="rgba(255,255,255,0.16)" />
      <clipPath id={id}><rect x={6} y={34} width={APP_W * s} height={APP_H * s} rx={8} /></clipPath>
      <g clipPath={`url(#${id})`}><g transform={`translate(6 34) scale(${s})`}>{children}</g></g>
      {tint && <rect x={6} y={34} width={APP_W * s} height={APP_H * s} rx={8} fill={tint} opacity={0.18} />}
      {label && <Label x={w / 2} y={h + 40} text={label} size={28} />}
    </g>
  );
};
export const winW = (s: number) => APP_W * s + 12;
export const winH = (s: number) => APP_H * s + 40;

/* Desk with the QA at a laptop (back of the lid faces us). */
export const Worker: React.FC<{ t: number; x?: number; y?: number; s?: number; talk?: boolean }> = ({ t, x = 300, y = 260, s = 1.5, talk }) => (
  <g>
    <rect x={x - 260} y={y + 218} width={560} height={24} rx={12} fill={C.sky} />
    <g style={{ transform: `translateY(${Math.sin(t / 30) * 3}px)` }}><Person x={x} y={y} s={s} style="bun" skin={C.skin2} hair={C.hair2} mouth={talk ? 'open' : 'smile'} /></g>
    <rect x={x - 104} y={y + 90} width={208} height={128} rx={14} fill={C.navy2} />
    <rect x={x - 96} y={y + 98} width={192} height={112} rx={8} fill={C.gradTo} opacity={0.25} />
    <Ic n="spark" x={x - 22} y={y + 130} size={44} color="#fff" sw={2.6} />
    <rect x={x - 132} y={y + 218} width={264} height={12} rx={6} fill="#C9CFE0" />
  </g>
);

/* ───────── generic building blocks for the illustrations ───────── */
export const Zoom: React.FC<{ s: number; cx: number; cy: number; children?: React.ReactNode }> = ({ s, cx, cy, children }) => (
  <g transform={`translate(${cx} ${cy}) scale(${s}) translate(${-cx} ${-cy})`}>{children}</g>
);

// Horizontal chain of icon nodes with arrows between them. Node i lights up once the beat has reached i / n.
export const Chain: React.FC<{ u: number; t: number; items: [string, string][]; y?: number; r?: number; size?: number; color?: string }> = ({ u, t, items, y = 280, r, size, color = C.primary }) => {
  const n = items.length;
  const rr = r ?? (n <= 3 ? 56 : n === 4 ? 46 : 38);
  const ss = size ?? (n <= 3 ? 28 : n === 4 ? 25 : 22);
  const gap = (680 - rr * 2) / (n - 1);
  const xs = items.map((_, i) => 60 + rr + i * gap);
  const cur = Math.min(n - 1, Math.floor(u * (n + 0.4)));
  return (
    <g>
      {items.slice(0, -1).map((_, i) => (
        <Au key={i} u={u} at={(i + 0.6) / (n + 0.4)}>
          <path d={`M${xs[i] + rr + 8} ${y} H${xs[i + 1] - rr - 8}`} stroke={i < cur ? C.ok : C.gradTo} strokeWidth={6} strokeLinecap="round" strokeDasharray={i < cur ? undefined : '2 12'} />
          <path d={`M${xs[i + 1] - rr - 22} ${y - 11} L${xs[i + 1] - rr - 8} ${y} L${xs[i + 1] - rr - 22} ${y + 11}`} fill="none" stroke={i < cur ? C.ok : C.gradTo} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
        </Au>
      ))}
      {items.map(([ic, lb], i) => {
        const lit = i === cur;
        const done = i < cur;
        return (
          <Au key={i} u={u} at={i / (n + 0.4)} sc={0.6}>
            <g transform={`translate(${xs[i]} ${y})`}>
              <circle r={rr} cy={6} fill="rgba(31,36,41,0.10)" />
              <circle r={rr} fill={lit ? color : done ? C.okBg : '#fff'} stroke={lit ? color : done ? C.ok : C.line} strokeWidth={4} />
              <Ic n={ic} x={-rr * 0.5} y={-rr * 0.5} size={rr} color={lit ? '#fff' : done ? C.ok : color} sw={2.8} />
              {done && <Badge2 x={rr * 0.72} y={-rr * 0.72} r={17} />}
              <Label x={0} y={rr + 44} text={lb} size={ss} />
            </g>
          </Au>
        );
      })}
    </g>
  );
};

// A white card with a pill title and icon rows that appear one after another.
export const Note: React.FC<{ u: number; x?: number; y?: number; w?: number; title: string; rows: [string, string, string?][]; ok?: boolean; size?: number }> = ({ u, x = 150, y = 40, w = 500, title, rows, ok, size = 28 }) => {
  const rh = 104;
  const h = 96 + rows.length * rh;
  return (
    <Au u={u} at={0.02} dy={26}>
      <Card x={x} y={y} w={w} h={h} r={30}>
        <Chip x={26} y={22} text={title} fill={C.soft} size={size - 2} />
        {rows.map(([ic, lb, col], i) => (
          <Au key={lb} u={u} at={0.15 + (i * 0.7) / Math.max(1, rows.length)} dx={24}>
            <g transform={`translate(26 ${92 + i * rh})`}>
              <circle cx={36} cy={36} r={36} fill={C.soft} />
              <Ic n={ic} x={18} y={18} size={36} color={col ?? C.primary} sw={2.8} />
              <Label x={96} y={36} text={lb} size={size} anchor="start" />
              {ok && <Badge2 x={w - 96} y={36} />}
              <rect x={96} y={58} width={w - 96 - 90} height={10} rx={5} fill={C.line} />
            </g>
          </Au>
        ))}
      </Card>
    </Au>
  );
};
export const Badge2: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 22 }) => (
  <g transform={`translate(${x} ${y})`}><circle r={r} fill={C.ok} /><Ic n="check" x={-r * 0.6} y={-r * 0.6} size={r * 1.2} color="#fff" sw={3.4} /></g>
);

// Small round timer.
export const Ring: React.FC<{ x: number; y: number; u: number; text: string; r?: number }> = ({ x, y, u, text, r = 50 }) => {
  const Cc = 2 * Math.PI * r;
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r + 12} fill="#fff" stroke={C.line} strokeWidth={3} />
      <circle r={r} fill="none" stroke={C.line} strokeWidth={10} />
      <circle r={r} fill="none" stroke={C.gradTo} strokeWidth={10} strokeLinecap="round" strokeDasharray={Cc} strokeDashoffset={Cc * (1 - u)} transform="rotate(-90)" />
      <text textAnchor="middle" dominantBaseline="central" y={1} fontSize={r * 0.56} fontWeight={800} fill={C.ink}>{text}</text>
    </g>
  );
};

export { prog, Bars };
