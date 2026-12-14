import React from 'react';
import { C, Fl, Ic, Card, Pill, Label, Person, Cursor, Robot, prog } from '../smartphone/art';
import { HP, Au, Chip, Laptop, Win, APP_W, APP_H, lerp } from '../smartphone/web';

export type { HP };

/* ───────── the 360 Plus "Broadcast Events" web screens (drawn, 600 x 360) ───────── */
export type BcRow = { t: string; s: 'Draft' | 'Sent' | 'Scheduled' | 'Active' | 'Completed' | 'Canceled'; id: string; hl?: boolean };
export const ROWS: BcRow[] = [
  { t: 'Diễn tập ca sáng', s: 'Sent', id: '1042' },
  { t: 'Kiểm tra hệ thống', s: 'Scheduled', id: '1038' },
  { t: 'Thông báo bảo trì', s: 'Draft', id: '1031' },
  { t: 'Họp toàn công ty', s: 'Sent', id: '1027' },
];
export type BcProps = {
  view?: 'list' | 'form';
  // form
  when?: string; err?: boolean; ghost?: boolean; hiErr?: boolean; hiField?: boolean; hiBtn?: 0 | 1 | 2 | 3; press?: 0 | 1 | 2;
  title?: string; status?: string; fid?: string; saved?: boolean;
  // list
  rows?: BcRow[]; hi?: number; menu?: boolean; menuHi?: number; newRow?: boolean; newId?: string; dimRows?: boolean;
  cur?: { x: number; y: number; tap?: number } | null; dim?: boolean;
};
const ST = {
  Draft: { bg: C.warnBg, fg: C.warn },
  Sent: { bg: C.okBg, fg: C.ok },
  Scheduled: { bg: C.soft, fg: C.primary },
  Active: { bg: C.okBg, fg: C.ok },
  Completed: { bg: '#E4E9F6', fg: '#2F3F73' },
  Canceled: { bg: C.coralBg, fg: C.coral },
};
const NAV = ['layers', 'bell', 'laptop', 'list', 'shield'];
export const BcApp: React.FC<BcProps> = ({
  view = 'list', when, err, ghost, hiErr, hiField, hiBtn = 0, press = 0, title = 'Diễn tập ca sáng', status, fid, saved,
  rows = ROWS, hi = -1, menu, menuHi = 1, newRow, newId = '1058', dimRows, cur, dim,
}) => {
  const list = newRow ? [{ t: 'Diễn tập ca sáng', s: 'Draft' as const, id: newId, hl: true }, ...rows].slice(0, 4) : rows;
  return (
    <g>
      <rect width={APP_W} height={APP_H} fill="#fff" />
      <rect y={40} width={60} height={APP_H - 40} fill={C.soft} />
      <line x1={0} y1={40} x2={APP_W} y2={40} stroke={C.line} strokeWidth={2} />
      <circle cx={26} cy={20} r={11} fill={C.gradTo} />
      <rect x={210} y={9} width={230} height={22} rx={11} fill={C.soft} />
      <Ic n="search" x={220} y={11} size={18} color={C.sub} sw={2.8} />
      <rect x={246} y={17} width={90} height={7} rx={3.5} fill={C.line} />
      <circle cx={APP_W - 26} cy={20} r={13} fill={C.skin2} />
      {NAV.map((ic, i) => (
        <g key={ic}>
          {i === 1 && <rect x={8} y={56 + i * 52} width={44} height={44} rx={14} fill={C.primary} />}
          <Ic n={ic} x={19} y={67 + i * 52} size={22} color={i === 1 ? '#fff' : C.sub} sw={2.6} />
        </g>
      ))}
      {view === 'list' && (
        <g>
          <text x={84} y={70} dominantBaseline="central" fontSize={22} fontWeight={800} fill={C.ink} letterSpacing="-0.02em">Broadcast Events</text>
          <rect x={84} y={92} width={210} height={30} rx={15} fill={C.soft} />
          <Ic n="search" x={94} y={98} size={18} color={C.sub} sw={2.8} />
          <rect x={120} y={104} width={100} height={7} rx={3.5} fill={C.line} />
          <rect x={410} y={90} width={166} height={34} rx={17} fill={C.primary} />
          <text x={493} y={107} textAnchor="middle" dominantBaseline="central" fontSize={16} fontWeight={800} fill="#fff">+ New Broadcast</text>
          <rect x={84} y={134} width={492} height={26} rx={8} fill={C.soft} />
          {[['Tiêu đề', 100], ['Trạng thái', 320], ['ID', 470]].map(([tx, x]) => (
            <text key={tx as string} x={x as number} y={147} dominantBaseline="central" fontSize={14} fontWeight={800} fill={C.sub}>{tx}</text>
          ))}
          {list.map((r, i) => {
            const lit = i === hi || !!r.hl;
            const y = 166 + i * 44;
            const st = ST[r.s];
            return (
              <g key={i} opacity={dimRows && !lit ? 0.45 : 1}>
                <rect x={84} y={y} width={492} height={36} rx={12} fill={lit ? C.soft : '#fff'} stroke={lit ? C.gradTo : C.line} strokeWidth={lit ? 3 : 2} />
                <text x={100} y={y + 18} dominantBaseline="central" fontSize={17} fontWeight={800} fill={C.ink}>{r.t}</text>
                <rect x={318} y={y + 6} width={92} height={24} rx={12} fill={st.bg} />
                <text x={364} y={y + 18} textAnchor="middle" dominantBaseline="central" fontSize={14} fontWeight={800} fill={st.fg}>{r.s}</text>
                <text x={470} y={y + 18} dominantBaseline="central" fontSize={16} fontWeight={800} fill={C.gradTo}>{r.id}</text>
                {[0, 1, 2].map((d) => <circle key={d} cx={552} cy={y + 10 + d * 8} r={2.6} fill={C.sub} />)}
              </g>
            );
          })}
          {menu && (
            <g transform={`translate(380 ${166 + Math.max(0, hi) * 44 + 34})`}>
              <rect y={6} width={196} height={138} rx={16} fill="rgba(31,36,41,0.14)" />
              <rect width={196} height={138} rx={16} fill="#fff" stroke={C.line} strokeWidth={2.5} />
              {['Details', 'Make a Copy', 'Cancel Event'].map((tx, i) => (
                <g key={tx} transform={`translate(8 ${8 + i * 41})`}>
                  <rect width={180} height={36} rx={10} fill={i === menuHi ? C.soft : '#fff'} stroke={i === menuHi ? C.gradTo : 'none'} strokeWidth={3} />
                  <text x={14} y={18} dominantBaseline="central" fontSize={17} fontWeight={800} fill={i === menuHi ? C.primary : C.ink}>{tx}</text>
                </g>
              ))}
            </g>
          )}
        </g>
      )}
      {view === 'form' && (
        <g>
          <text x={84} y={68} dominantBaseline="central" fontSize={22} fontWeight={800} fill={C.ink} letterSpacing="-0.02em">Broadcast Event</text>
          {status && (
            <g>
              <rect x={290} y={54} width={92} height={28} rx={14} fill={ST[status as 'Draft'].bg} />
              <text x={336} y={68} textAnchor="middle" dominantBaseline="central" fontSize={15} fontWeight={800} fill={ST[status as 'Draft'].fg}>{status}</text>
            </g>
          )}
          {fid && <text x={396} y={68} dominantBaseline="central" fontSize={17} fontWeight={800} fill={C.gradTo}>ID {fid}</text>}
          <rect x={84} y={90} width={492} height={36} rx={12} fill="#fff" stroke={C.line} strokeWidth={2.5} />
          <text x={100} y={108} dominantBaseline="central" fontSize={17} fontWeight={800} fill={C.ink}>{title}</text>
          <text x={84} y={150} dominantBaseline="central" fontSize={15} fontWeight={800} fill={C.sub}>Thời điểm gửi</text>
          <rect x={84} y={162} width={290} height={44} rx={14} fill="#fff" stroke={hiField ? C.warn : C.line} strokeWidth={hiField ? 5 : 2.5} />
          <Ic n="cal" x={96} y={172} size={24} color={C.sub} sw={2.6} />
          {when ? <text x={134} y={185} dominantBaseline="central" fontSize={22} fontWeight={800} fill={C.ink}>{when}</text> : <rect x={134} y={180} width={100} height={8} rx={4} fill={C.line} />}
          {err && (
            <g>
              <Ic n="x" x={86} y={214} size={22} color={C.coral} sw={3.4} />
              <text x={114} y={226} dominantBaseline="central" fontSize={15.5} fontWeight={800} fill={C.coral}>Scheduled date and time must be in the future</text>
            </g>
          )}
          {ghost && !err && <text x={114} y={226} dominantBaseline="central" fontSize={15.5} fontWeight={800} fill={C.line}>Scheduled date and time must be in the future</text>}
          {hiErr && <rect x={80} y={212} width={500} height={30} rx={10} fill="none" stroke={err ? C.coral : C.warn} strokeWidth={4} strokeDasharray={err ? undefined : '10 8'} />}
          {[0, 1].map((i) => <rect key={i} x={84} y={252 + i * 16} width={i ? 260 : 400} height={8} rx={4} fill={C.line} opacity={0.7} />)}
          {/* the two buttons */}
          <rect x={84} y={294} width={236} height={46} rx={23} fill={C.primary} transform={press === 1 ? 'translate(0 3)' : undefined} />
          <text x={202} y={317} textAnchor="middle" dominantBaseline="central" fontSize={19} fontWeight={800} fill="#fff" transform={press === 1 ? 'translate(0 3)' : undefined}>Schedule for Later</text>
          <rect x={334} y={294} width={190} height={46} rx={23} fill="#fff" stroke={C.gradTo} strokeWidth={3} transform={press === 2 ? 'translate(0 3)' : undefined} />
          <text x={429} y={317} textAnchor="middle" dominantBaseline="central" fontSize={19} fontWeight={800} fill={C.primary} transform={press === 2 ? 'translate(0 3)' : undefined}>Save as Draft</text>
          {(hiBtn === 1 || hiBtn === 3) && <rect x={78} y={288} width={248} height={58} rx={29} fill="none" stroke={C.warn} strokeWidth={5} />}
          {(hiBtn === 2 || hiBtn === 3) && <rect x={328} y={288} width={202} height={58} rx={29} fill="none" stroke={C.warn} strokeWidth={5} />}
          {saved && (
            <g>
              <rect x={410} y={52} width={166} height={32} rx={16} fill={C.okBg} />
              <Ic n="check" x={420} y={56} size={24} color={C.ok} sw={3.4} />
              <text x={450} y={68} dominantBaseline="central" fontSize={16} fontWeight={800} fill={C.ok}>Đã lưu nháp</text>
            </g>
          )}
        </g>
      )}
      {dim && <rect width={APP_W} height={APP_H} fill="rgba(255,255,255,0.7)" />}
      {cur && <Cursor x={cur.x} y={cur.y} tap={cur.tap ?? 0} />}
    </g>
  );
};

/* Laptop that shows the Broadcast Events screen. */
export const BcLap: React.FC<{ t: number; x?: number; y?: number; s?: number; r?: number } & BcProps> = ({ t, x = 86, y = 100, s = 1, r = 0, ...app }) => (
  <g transform={`translate(${x + 314 * (1 - s)} ${y + 200 * (1 - s)}) scale(${s}) rotate(${r} 314 200)`}>
    <g style={{ transform: `translateY(${Math.sin(t / 26) * 4}px)` }}>
      <Laptop x={0} y={0}><BcApp {...app} /></Laptop>
    </g>
  </g>
);
/* Browser window with the Broadcast Events screen. */
export const BcWin: React.FC<{ t?: number; x: number; y: number; s?: number; r?: number; label?: string; tint?: string } & BcProps> = ({ t = 0, x, y, s = 0.56, r = 0, label, tint, ...app }) => (
  <Fl t={t} amp={3}><Win x={x} y={y} s={s} r={r} label={label} tint={tint}><BcApp {...app} /></Win></Fl>
);

/* ───────── people ───────── */
export type Role = 'qa' | 'dev' | 'ba' | 'auto';
const LOOK = {
  qa: { skin: C.skin1, hair: C.hair1, shirt: C.primary, style: 'bun' as const, name: 'QA', w: 70 },
  dev: { skin: C.skin3, hair: C.hair1, shirt: C.coral, style: 'short' as const, name: 'Dev', w: 76 },
  ba: { skin: C.skin2, hair: C.hair2, shirt: C.warn, style: 'long' as const, name: 'BA', w: 64 },
  auto: { skin: C.skin1, hair: C.hair3, shirt: C.ok, style: 'cap' as const, name: 'Automation', w: 150 },
};
export const Who2: React.FC<{ k: Role; x: number; y: number; s?: number; flip?: boolean; talk?: boolean; t: number; u: number; at?: number }> = ({ k, x, y, s = 1.1, flip, talk, t, u, at = 0.05 }) => (
  <Au u={u} at={at} dy={24}>
    <Fl t={t} amp={3} ph={x}>
      <Person x={x} y={y} s={s} flip={flip} mouth={talk ? (Math.floor(t / 7) % 2 ? 'open' : 'smile') : 'smile'} skin={LOOK[k].skin} hair={LOOK[k].hair} shirt={LOOK[k].shirt} style={LOOK[k].style} />
    </Fl>
    <Pill x={x - LOOK[k].w / 2} y={y + 138 * s - 8} text={LOOK[k].name} fill="#fff" color={LOOK[k].shirt} size={22} w={LOOK[k].w} />
  </Au>
);
export const Codex: React.FC<{ x: number; y: number; s?: number; t: number; u: number; at?: number; talk?: boolean; name?: string }> = ({ x, y, s = 0.9, t, u, at = 0.05, talk, name = 'Codex' }) => (
  <Au u={u} at={at} dy={24}>
    <Fl t={t} amp={3} ph={x}><Robot x={x} y={y} s={s} t={t} talk={talk} /></Fl>
    <Pill x={x - (name.length * 7 + 22)} y={y + 128 * s} text={name} fill="#fff" color={C.primary} size={22} w={name.length * 14 + 44} />
  </Au>
);

/* ───────── clock ───────── */
export const ClockFace: React.FC<{ x: number; y: number; r?: number; h: number; m: number; color?: string; sec?: number }> = ({ x, y, r = 70, h, m, color = C.primary, sec }) => {
  const am = ((m + (sec ?? 0) / 60) / 60) * 360;
  const ah = (((h % 12) + m / 60) / 12) * 360;
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r + 8} cy={6} fill="rgba(31,36,41,0.10)" />
      <circle r={r + 8} fill="#fff" stroke={color} strokeWidth={6} />
      {Array.from({ length: 12 }, (_, i) => <line key={i} x1={0} y1={-r + 6} x2={0} y2={-r + (i % 3 === 0 ? 20 : 13)} stroke={C.sub} strokeWidth={i % 3 === 0 ? 4 : 2.5} strokeLinecap="round" transform={`rotate(${i * 30})`} />)}
      <line x1={0} y1={0} x2={0} y2={-r * 0.5} stroke={C.ink} strokeWidth={7} strokeLinecap="round" transform={`rotate(${ah})`} />
      <line x1={0} y1={0} x2={0} y2={-r * 0.74} stroke={color} strokeWidth={5} strokeLinecap="round" transform={`rotate(${am})`} />
      {sec !== undefined && <line x1={0} y1={8} x2={0} y2={-r * 0.8} stroke={C.coral} strokeWidth={2.5} strokeLinecap="round" transform={`rotate(${(sec / 60) * 360})`} />}
      <circle r={7} fill={color} />
    </g>
  );
};

/* ───────── status chips ───────── */
export const Stat: React.FC<{ x: number; y: number; k: 'Fail' | 'Pass' | 'Blocked' | 'Chờ BA' | 'Not Tested'; size?: number }> = ({ x, y, k, size = 24 }) => {
  const m = { Fail: [C.coralBg, C.coral, 'x'], Pass: [C.okBg, C.ok, 'check'], Blocked: [C.warnBg, C.warn, 'stop'], 'Chờ BA': [C.soft, C.primary, 'clock'], 'Not Tested': [C.soft, C.sub, 'question'] }[k];
  return <Chip x={x} y={y} text={k} icon={m[2]} size={size} fill={m[0]} color={m[1]} />;
};

export { lerp, prog };
