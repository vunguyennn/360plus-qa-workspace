import React from 'react';
import { C, Fl, Ic, Card, Bars, Label, Badge, Doc, Sheet, Folder, Cursor, prog } from '../smartphone/art';
import { HP, Au, Chip, chipW, lerp, winW, winH } from '../smartphone/web';
import { BcWin, BcProps, ClockFace, Codex, Who2, Stat, Role } from '../bcevent/Bc';
import { Top, TONE, Tone } from '../bcevent/Bc2';

/* ───────── Broadcast Event statuses ───────── */
export type StName = 'Draft' | 'Scheduled' | 'Active' | 'Completed' | 'Canceled';
export const ST_C: Record<StName, [string, string, string]> = {
  Draft: [C.warnBg, C.warn, 'edit'],
  Scheduled: [C.soft, C.primary, 'clock'],
  Active: [C.okBg, C.ok, 'play'],
  Completed: ['#E4E9F6', '#2F3F73', 'check'],
  Canceled: [C.coralBg, C.coral, 'x'],
};
const NW = 180;
const NH = 84;
const POS: Record<StName, [number, number]> = { Draft: [120, 200], Scheduled: [380, 200], Active: [640, 200], Completed: [640, 400], Canceled: [380, 530] };
const NSTAGE: Record<StName, number> = { Draft: 0, Scheduled: 1, Active: 2, Completed: 4, Canceled: 5 };

const StNode: React.FC<{ id: StName; u: number; t: number; stage: number; lit?: StName | null }> = ({ id, u, t, stage, lit }) => {
  if (NSTAGE[id] > stage) return null;
  const [bg, fg, ic] = ST_C[id];
  const [x, y] = POS[id];
  const on = lit === id;
  const k = on ? 1.1 + 0.025 * Math.sin(t / 5) : 1;
  const body = (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <rect x={-NW / 2} y={-NH / 2 + 7} width={NW} height={NH} rx={26} fill="rgba(31,36,41,0.12)" />
      <rect x={-NW / 2} y={-NH / 2} width={NW} height={NH} rx={26} fill={bg} stroke={on ? C.warn : fg} strokeWidth={on ? 7 : 4} />
      <Ic n={ic} x={-NW / 2 + 14} y={-14} size={28} color={fg} sw={3} />
      <text x={-NW / 2 + 50} y={2} dominantBaseline="central" fontSize={id === 'Scheduled' || id === 'Completed' ? 21 : 24} fontWeight={800} fill={C.ink} letterSpacing="-0.03em">{id}</text>
    </g>
  );
  return NSTAGE[id] === stage ? <Au u={u} at={0.04} sc={0.6}>{body}</Au> : body;
};
const Arrow: React.FC<{ d: string; head: string; show: boolean; fresh: boolean; u: number; color?: string; dash?: boolean }> = ({ d, head, show, fresh, u, color = C.gradTo, dash }) => {
  if (!show) return null;
  const g = (
    <g fill="none" stroke={color} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round">
      <path d={d} strokeDasharray={dash ? '2 12' : undefined} />
      <path d={head} />
    </g>
  );
  return fresh ? <Au u={u} at={0.12}>{g}</Au> : g;
};
/* The state diagram, revealed stage by stage: 0 Draft, 1 Scheduled, 2 Active, 3 Send Now, 4 Completed, 5 Canceled. */
export const StatusFlow: React.FC<HP & { stage: number; lit?: StName | null; children?: React.ReactNode }> = ({ t, u, stage, lit = null, children }) => {
  const s = stage;
  return (
    <g>
      <Arrow d="M216 200 H284" head="M270 188 L284 200 L270 212" show={s >= 1} fresh={s === 1} u={u} />
      <Arrow d="M476 200 H544" head="M530 188 L544 200 L530 212" show={s >= 2} fresh={s === 2} u={u} />
      <Arrow d="M120 156 C170 46 590 46 640 156" head="M626 142 L640 156 L654 144" show={s >= 3} fresh={s === 3} u={u} color={C.ok} />
      <Arrow d="M640 246 V352" head="M628 338 L640 352 L652 338" show={s >= 4} fresh={s === 4} u={u} />
      <Arrow d="M380 246 V478" head="M368 464 L380 478 L392 464" show={s >= 5} fresh={s === 5} u={u} color={C.coral} dash />
      <Arrow d="M570 244 C540 330 500 400 448 486" head="M465 475 L448 486 L450 466" show={s >= 5} fresh={s === 5} u={u} color={C.coral} dash />
      {s >= 1 && <Au u={u} at={s === 1 ? 0.3 : 0}><Chip x={250} y={126} mid text="Lên lịch" size={18} fill="#fff" color={C.sub} stroke={C.line} /></Au>}
      {s >= 2 && <Au u={u} at={s === 2 ? 0.3 : 0}><Chip x={510} y={126} mid text="Đã gửi" size={18} fill="#fff" color={C.sub} stroke={C.line} /></Au>}
      {s >= 3 && <Au u={u} at={s === 3 ? 0.3 : 0}><Chip x={380} y={88} mid text="Send Now" icon="play" size={24} fill={C.okBg} color={C.ok} /></Au>}
      {s >= 4 && <Au u={u} at={s === 4 ? 0.3 : 0}><Chip x={656} y={296} text="Complete" size={18} fill="#fff" color={C.sub} stroke={C.line} /></Au>}
      {s >= 5 && <Au u={u} at={s === 5 ? 0.3 : 0}><Chip x={398} y={372} text="Cancel" size={19} fill="#fff" color={C.coral} stroke={C.coralBg} /></Au>}
      {(['Draft', 'Scheduled', 'Active', 'Completed', 'Canceled'] as StName[]).map((id) => <StNode key={id} id={id} u={u} t={t} stage={s} lit={lit} />)}
      {children}
    </g>
  );
};

/* Same event, four statuses in a row (with the same ID). */
export const StatusChain: React.FC<HP & { upTo: number; id?: string; checks?: boolean }> = ({ t, u, upTo, id = '1058', checks }) => {
  const names: StName[] = ['Draft', 'Scheduled', 'Active', 'Completed'];
  const xs = [100, 300, 500, 700];
  return (
    <g>
      <Au u={u} at={0.02} dy={-14}><Chip x={400} y={90} mid text={`Cùng một event · ID ${id}`} icon="link" size={28} fill={C.hookKey} color={C.ink} /></Au>
      {names.map((n, i) => {
        if (i > upTo) return null;
        const [bg, fg, ic] = ST_C[n];
        const fresh = i === upTo;
        const g = (
          <g transform={`translate(${xs[i]} 290)`}>
            <circle r={66} cy={6} fill="rgba(31,36,41,0.10)" />
            <circle r={66} fill={bg} stroke={fg} strokeWidth={5} />
            <Ic n={ic} x={-24} y={-40} size={48} color={fg} sw={3} />
            <text y={30} textAnchor="middle" dominantBaseline="central" fontSize={n === 'Completed' || n === 'Scheduled' ? 18 : 23} fontWeight={800} fill={C.ink}>{n}</text>
            {checks && !fresh && <Badge x={46} y={-46} n="check" r={20} />}
          </g>
        );
        return (
          <g key={n}>
            {i > 0 && (fresh ? <Au u={u} at={0.05}><path d={`M${xs[i - 1] + 72} 290 H${xs[i] - 72}`} stroke={C.gradTo} strokeWidth={6} strokeLinecap="round" strokeDasharray="2 12" /></Au> : <path d={`M${xs[i - 1] + 72} 290 H${xs[i] - 72}`} stroke={C.ok} strokeWidth={6} strokeLinecap="round" />)}
            {fresh ? <Au u={u} at={0.1} sc={0.5}>{g}</Au> : g}
          </g>
        );
      })}
      <g transform={`translate(${lerp(xs[0], xs[Math.max(0, upTo)], 1)} 400)`}><Ic n="pin" x={-18} y={-18} size={36} color={C.primary} sw={3} /></g>
    </g>
  );
};

/* ───────── messages ───────── */
export const Chat: React.FC<HP & { from: 'dev' | 'qa'; lines: string[]; chip?: [string, string, string?]; photo?: boolean; y?: number }> = ({ t, u, from, lines, chip, photo, y = 90 }) => {
  const h = 110 + lines.length * 54;
  const col = from === 'dev' ? C.coral : C.primary;
  return (
    <g transform={`translate(130 ${y})`}>
      <Au u={u} at={0.02} dy={26}>
        <Fl t={t} amp={3}>
          <Card x={0} y={0} w={540} h={h} r={30}>
            <circle cx={56} cy={52} r={32} fill={col} />
            <Ic n="person" x={37} y={33} size={38} color="#fff" sw={2.8} />
            <text x={104} y={42} dominantBaseline="central" fontSize={29} fontWeight={800} fill={C.ink}>{from === 'dev' ? 'Dev' : 'QA'}</text>
            <text x={104} y={72} dominantBaseline="central" fontSize={21} fontWeight={700} fill={C.sub}>{from === 'dev' ? 'Tin nhắn 14:00' : 'Phản hồi'}</text>
            {lines.map((l, i) => (
              <Au key={i} u={u} at={0.12 + i * 0.16} dx={-16}><text x={30} y={128 + i * 54} dominantBaseline="central" fontSize={29} fontWeight={800} fill={C.ink} letterSpacing="-0.02em">{l}</text></Au>
            ))}
          </Card>
        </Fl>
      </Au>
      {photo && <Au u={u} at={0.6} dx={30}><BcWin t={t} x={330} y={h + 14} s={0.34} view="list" rows={[{ t: 'Diễn tập ca sáng', s: 'Active', id: '1058', hl: true }]} label="" /><Badge x={330 + winW(0.34) - 4} y={h + 20} n="camera" r={24} fill={C.primary} /></Au>}
      {chip && <Au u={u} at={0.7} dy={14}><Chip x={photo ? 150 : 270} y={h + (photo ? 70 : 26)} mid text={chip[0]} icon={chip[1]} size={28} fill={chip[2] === 'ok' ? C.okBg : C.hookKey} color={chip[2] === 'ok' ? C.ok : C.ink} /></Au>}
    </g>
  );
};

/* Documents flying to Codex. */
export const DocRow: React.FC<HP & { items: [string, string][]; to?: 'codex' | 'ai' }> = ({ t, u, items, to = 'codex' }) => {
  const n = items.length;
  const gap = 720 / n;
  return (
    <g>
      {items.map(([ic, lb], i) => (
        <Au key={lb} u={u} at={0.08 + i * 0.14} dy={30}>
          <Fl t={t} amp={3} ph={i}>
            <Doc x={50 + i * gap} y={90} w={Math.min(150, gap - 16)} h={200} lines={5} hi={[1]} r={(i - (n - 1) / 2) * 3} />
            <circle cx={50 + i * gap + Math.min(150, gap - 16) / 2} cy={190} r={30} fill="#fff" stroke={C.gradTo} strokeWidth={3} />
            <Ic n={ic} x={50 + i * gap + Math.min(150, gap - 16) / 2 - 16} y={174} size={32} />
          </Fl>
          <Label x={50 + i * gap + Math.min(150, gap - 16) / 2} y={330} text={lb} size={n > 4 ? 21 : 24} />
        </Au>
      ))}
      <Au u={u} at={0.65} dy={20}><Codex x={400} y={430} s={0.55} t={t} u={u} name={to === 'ai' ? 'AI' : 'Codex'} /></Au>
    </g>
  );
};

/* ───────── Test cases ───────── */
export const StatusCards: React.FC<HP & { hi?: number }> = ({ t, u, hi = -1 }) => {
  const items: [StName, string, string][] = [['Draft', 'Lưu và mở lại', 'Nhãn Draft'], ['Scheduled', 'Trước và sau giờ gửi', 'Nhãn Scheduled'], ['Active', 'Complete và Cancel', 'Hai nút ở Active'], ['Completed', 'Danh sách và History', 'Event Completed']];
  return (
    <g>
      {items.map(([n, l1, l2], i) => {
        const [bg, fg, ic] = ST_C[n];
        const x = 20 + (i % 2) * 390;
        const y = 50 + Math.floor(i / 2) * 230;
        if (hi >= 0 && i > hi) return null;
        const Wrap: React.FC<{ children?: React.ReactNode }> = ({ children }) => (i < hi ? <g>{children}</g> : <Au u={u} at={0.02} dy={24}>{children}</Au>);
        return (
          <Wrap key={n}>
            <g opacity={hi >= 0 && hi !== i ? 0.45 : 1} transform={`translate(${x} ${y})`}>
              <Fl t={t} amp={3} ph={i}>
                <Card x={0} y={0} w={370} h={200} r={28} stroke={hi === i ? C.warn : C.line}>
                  <circle cx={62} cy={62} r={38} fill={bg} />
                  <Ic n={ic} x={40} y={40} size={44} color={fg} sw={3} />
                  <text x={116} y={60} dominantBaseline="central" fontSize={34} fontWeight={800} fill={C.ink} letterSpacing="-0.03em">{n}</text>
                  <Chip x={24} y={112} text={l1} size={22} fill={bg} color={fg} />
                  <text x={28} y={176} dominantBaseline="central" fontSize={21} fontWeight={700} fill={C.sub}>{l2}</text>
                </Card>
              </Fl>
            </g>
          </Wrap>
        );
      })}
    </g>
  );
};

/* The cancel case: old version stops at "Canceled", the new step goes past the old send time. */
export const CancelTimeline: React.FC<HP & { stage: number }> = ({ t, u, stage }) => {
  const steps: [string, string, string][] = [['x', 'Hủy event', 'Cancel'], ['eye', 'Thấy Canceled', 'Case cũ'], ['clock', 'Qua giờ gửi cũ', 'Bước mới'], ['search', 'Mở theo ID', 'Bước mới']];
  const xs = [100, 300, 500, 700];
  return (
    <g>
      <Top u={u} text="Case hủy lịch" icon="list" tone="info" size={28} />
      {steps.map(([ic, lb, tag], i) => {
        const show = i < 2 || stage >= 2 + (i - 2) * 0.01;
        const vis = i < 2 ? true : stage >= 2;
        if (!vis) return null;
        const isNew = i >= 2;
        const col = isNew ? C.ok : C.primary;
        const fresh = (i === 1 && stage === 1) || (isNew && stage === 2 && i === 2) || (i === 3 && stage >= 3);
        void show;
        const g = (
          <g transform={`translate(${xs[i]} 270)`}>
            <circle r={58} cy={6} fill="rgba(31,36,41,0.10)" />
            <circle r={58} fill={isNew ? C.okBg : '#fff'} stroke={col} strokeWidth={5} />
            <Ic n={ic} x={-24} y={-24} size={48} color={col} sw={3} />
            <text y={-82} textAnchor="middle" fontSize={24} fontWeight={800} fill={C.ink}>{lb}</text>
            <Chip x={0} y={76} mid text={tag} size={20} fill={isNew ? C.okBg : C.soft} color={isNew ? C.ok : C.primary} />
          </g>
        );
        return (
          <g key={lb}>
            {i > 0 && <path d={`M${xs[i - 1] + 62} 270 H${xs[i] - 62}`} stroke={isNew ? C.ok : C.gradTo} strokeWidth={6} strokeLinecap="round" strokeDasharray="2 12" />}
            {fresh ? <Au u={u} at={0.05 + (i - 1) * 0.15} sc={0.5}>{g}</Au> : g}
          </g>
        );
      })}
      {stage >= 1 && stage < 2 && <Au u={u} at={0.45} sc={0.5}><g transform="translate(300 420)"><circle r={36} fill={C.coral} /><Ic n="stop" x={-20} y={-20} size={40} color="#fff" sw={3} /></g></Au>}
      {stage >= 1 && stage < 2 && <Au u={u} at={0.55} dy={14}><Chip x={300} y={466} mid text="Case cũ dừng ngay ở đây" size={24} fill={C.coralBg} color={C.coral} /></Au>}
      {stage >= 3 && <Au u={u} at={0.5} dy={14}><Chip x={400} y={450} mid text="History có Event Sent không?" icon="question" size={25} fill={C.hookKey} color={C.ink} /></Au>}
    </g>
  );
};

/* Big number card. */
export const Big: React.FC<HP & { n: string; label: string; chips?: [string, string, Tone?][]; sub?: string }> = ({ t, u, n, label, chips, sub }) => (
  <g>
    <Au u={u} at={0.03} sc={0.7}>
      <Fl t={t} amp={3}>
        <Card x={150} y={60} w={500} h={340} r={36}>
          <text x={250} y={140} textAnchor="middle" dominantBaseline="central" fontSize={150} fontWeight={800} fill={C.primary} letterSpacing="-0.05em">{n}</text>
          <text x={250} y={236} textAnchor="middle" dominantBaseline="central" fontSize={34} fontWeight={800} fill={C.ink}>{label}</text>
          {sub && <Chip x={250} y={262} mid text={sub} size={22} fill={C.soft} color={C.primary} />}
        </Card>
      </Fl>
    </Au>
    {chips && chips.map(([ic, tx, tone = 'info'], i) => <Au key={tx} u={u} at={0.3 + i * 0.18} dy={14}><Chip x={400} y={440 + i * 66} mid text={tx} icon={ic} size={26} fill={TONE[tone][0]} color={TONE[tone][1]} /></Au>)}
  </g>
);

/* Priority bars: Critical 20, High 30, Medium 30, Low 40. */
export const PriBars: React.FC<HP & { upTo: number }> = ({ t, u, upTo }) => {
  const rows: [string, number, string][] = [['Critical', 20, C.coral], ['High', 30, C.warn], ['Medium', 30, C.primary], ['Low', 40, C.gradTo]];
  return (
    <g>
      <Au u={u} at={0.02} dy={-14}><Chip x={400} y={40} mid text="120 case" icon="list" size={30} fill={C.soft} color={C.primary} /></Au>
      {rows.map(([lb, n, col], i) => {
        if (i > upTo) return null;
        const fresh = i === upTo;
        const w = (n / 40) * 470;
        const g = (
          <g transform={`translate(40 ${120 + i * 112})`}>
            <text x={0} y={36} dominantBaseline="central" fontSize={30} fontWeight={800} fill={C.ink}>{lb}</text>
            <rect x={190} y={8} width={510} height={56} rx={28} fill={C.line} opacity={0.6} />
            <rect x={190} y={8} width={Math.max(40, fresh ? w * prog(u, 0.05, 0.6) : w)} height={56} rx={28} fill={col} />
            <text x={190 + 30} y={37} dominantBaseline="central" fontSize={30} fontWeight={800} fill="#fff">{n}</text>
          </g>
        );
        return <g key={lb}>{g}</g>;
      })}
    </g>
  );
};

/* Template columns of a test case row. */
export const Cols: React.FC<HP & { labels: string[]; title?: string }> = ({ t, u, labels, title = 'Một dòng test case' }) => (
  <g>
    <Top u={u} text={title} icon="list" tone="info" size={28} />
    <Au u={u} at={0.08} dy={24}>
      <Fl t={t} amp={3}>
        <Card x={40} y={100} w={720} h={380} r={30}>
          {labels.map((lb, i) => {
            const col = i % 2;
            const row = Math.floor(i / 2);
            return (
              <Au key={lb} u={u} at={0.15 + (i * 0.7) / labels.length} dx={-18}>
                <g transform={`translate(${28 + col * 340} ${28 + row * 86})`}>
                  <rect width={316} height={68} rx={18} fill={i === labels.length - 1 ? C.okBg : C.soft} />
                  <Ic n={['pin', 'flag', 'db', 'list', 'eye', 'link', 'book', 'doc'][i % 8]} x={18} y={18} size={32} color={i === labels.length - 1 ? C.ok : C.primary} sw={2.8} />
                  <text x={64} y={34} dominantBaseline="central" fontSize={labels.length > 6 ? 23 : 25} fontWeight={800} fill={C.ink} letterSpacing="-0.02em">{lb}</text>
                </g>
              </Au>
            );
          })}
        </Card>
      </Fl>
    </Au>
  </g>
);

/* One case, two sheets: the workbook row and its row in the report share the same code. */
export const CaseLink: React.FC<HP> = ({ t, u }) => (
  <g>
    <Au u={u} at={0.03} dx={-30}>
      <Card x={20} y={90} w={350} h={250} r={26}>
        <Chip x={20} y={18} text="Workbook" icon="list" size={24} fill={C.soft} color={C.primary} />
        <g transform="translate(20 96)"><rect width={310} height={64} rx={14} fill="#fff" stroke={C.warn} strokeWidth={4} /><text x={18} y={32} dominantBaseline="central" fontSize={26} fontWeight={800} fill={C.ink}>TC-BE-017</text><Bars x={190} y={24} w={100} n={2} gap={14} h={8} /></g>
        <Bars x={30} y={190} w={280} n={2} gap={20} h={9} />
      </Card>
    </Au>
    <Au u={u} at={0.2} dx={30}>
      <Card x={430} y={90} w={350} h={250} r={26}>
        <Chip x={20} y={18} text="Report" icon="doc" size={24} fill={C.okBg} color={C.ok} />
        <g transform="translate(20 96)"><rect width={310} height={64} rx={14} fill="#fff" stroke={C.warn} strokeWidth={4} /><text x={18} y={32} dominantBaseline="central" fontSize={26} fontWeight={800} fill={C.ink}>TC-BE-017</text><Stat x={176} y={14} k="Fail" size={22} /></g>
        <Bars x={30} y={190} w={280} n={2} gap={20} h={9} />
      </Card>
    </Au>
    <Au u={u} at={0.5} sc={0.4}><g transform="translate(400 215)"><circle r={38} fill={C.hookKey} /><Ic n="link" x={-20} y={-20} size={40} color={C.ink} sw={3} /></g></Au>
    <Au u={u} at={0.65} dy={14}><Chip x={400} y={420} mid text="Cùng mã case · tìm lại từng dòng" icon="search" size={27} fill={C.soft} color={C.primary} /></Au>
  </g>
);

/* Run order. */
export const Queue: React.FC<HP> = ({ t, u }) => {
  const items: [string, string, string][] = [['Critical', '20', C.coral], ['High', '30', C.warn], ['Medium', '30', C.primary], ['Low', '40', C.gradTo]];
  const cur = Math.min(3, Math.floor(u * 4.4));
  return (
    <g>
      <Au u={u} at={0.02} dy={-14}><Chip x={400} y={40} mid text="QA duyệt · Codex chạy theo thứ tự" icon="check" size={26} fill={C.okBg} color={C.ok} /></Au>
      {items.map(([lb, n, col], i) => i > cur ? null : (
        <Au key={lb} u={u} at={Math.max(0.05, i / 4.4)} dy={24}>
          <g transform={`translate(${24 + i * 192} 150)`}>
            <Fl t={t} amp={3} ph={i}>
              <Card x={0} y={0} w={176} h={230} r={26} stroke={i === cur ? C.warn : C.line}>
                <circle cx={88} cy={78} r={46} fill={col} opacity={0.15} />
                <text x={88} y={80} textAnchor="middle" dominantBaseline="central" fontSize={50} fontWeight={800} fill={col}>{n}</text>
                <text x={88} y={162} textAnchor="middle" dominantBaseline="central" fontSize={26} fontWeight={800} fill={C.ink}>{lb}</text>
                {i < cur && <Badge x={150} y={20} n="check" r={20} />}
              </Card>
            </Fl>
            {i < cur && <path d={`M182 115 h20`} stroke={C.gradTo} strokeWidth={6} strokeLinecap="round" />}
          </g>
        </Au>
      ))}
      <Au u={u} at={0.7} dy={14}><Chip x={400} y={450} mid text="Xong nhóm này mới sang nhóm sau" icon="arrowdown" size={26} fill={C.soft} color={C.primary} /></Au>
    </g>
  );
};

/* ───────── Codex driving the browser ───────── */
export type StepState = 'done' | 'now' | 'todo';
export const Split: React.FC<HP & { code: string; steps: [StepState, string][]; right: React.ReactNode; badge?: [string, StName | 'Fail' | 'Pass']; build?: string }> = ({ t, u, code, steps, right, badge, build }) => (
  <g>
    <Au u={u} at={0.02} dx={-24}>
      <Fl t={t} amp={2}>
        <Card x={8} y={40} w={316} h={500} r={28}>
          <Codex x={70} y={64} s={0.5} t={t} u={1} at={0} />
          <Chip x={128} y={34} text={code} size={19} fill={C.soft} color={C.primary} />
          {build && <Chip x={20} y={168} text={build} icon="layers" size={19} fill={C.hookKey} color={C.ink} />}
          {steps.map(([st, tx], i) => st === 'todo' ? null : (
            <g key={tx} transform={`translate(18 ${(build ? 228 : 184) + i * 64})`}>
              <rect width={282} height={54} rx={14} fill={st === 'now' ? C.soft : '#fff'} stroke={st === 'now' ? C.gradTo : C.line} strokeWidth={st === 'now' ? 3.5 : 2} />
              {st === 'done' ? <Ic n="check" x={12} y={13} size={28} color={C.ok} sw={3.4} /> : st === 'now' ? <Ic n="play" x={12} y={13} size={28} color={C.primary} sw={3} /> : <circle cx={26} cy={27} r={9} fill={C.line} />}
              <text x={52} y={28} dominantBaseline="central" fontSize={tx.length <= 17 ? 20 : tx.length <= 20 ? 18 : 16.5} fontWeight={800} fill={C.ink} letterSpacing="-0.02em">{tx}</text>
            </g>
          ))}
        </Card>
      </Fl>
    </Au>
    <Au u={u} at={0.12} dx={28}>{right}</Au>
    {badge && (
      <Au u={u} at={0.5} sc={0.5}>
        <g transform="translate(566 470)">
          {badge[1] === 'Fail' || badge[1] === 'Pass' ? <Stat x={-70} y={-24} k={badge[1]} size={30} /> : <Chip x={0} y={-26} mid text={badge[0]} icon={ST_C[badge[1] as StName][2]} size={32} fill={ST_C[badge[1] as StName][0]} color={ST_C[badge[1] as StName][1]} stroke={ST_C[badge[1] as StName][1]} />}
        </g>
      </Au>
    )}
  </g>
);
/* Browser panel for the right side of Split. */
export const Br: React.FC<{ t: number; app: BcProps; label?: string; y?: number }> = ({ t, app, label, y = 130 }) => <BcWin t={t} x={344} y={y} s={0.74} label={label} {...app} />;

/* Clock that runs past the old send time. */
export const ClockRun: React.FC<HP & { from: number; to: number; mark?: number; text?: string; chip?: [string, string, Tone?] }> = ({ t, u, from, to, mark = 30, text = 'Giờ gửi cũ', chip }) => {
  const m = lerp(from, to, prog(u, 0.1, 0.8));
  const hh = 14 + Math.floor(m / 60);
  const mm = m % 60;
  const past = m >= mark;
  const ang = (mark / 60) * 360;
  return (
    <g>
      <Au u={u} at={0.02} sc={0.7}>
        <ClockFace x={400} y={230} r={130} h={14} m={mm} color={past ? C.coral : C.primary} />
        <g transform={`translate(400 230) rotate(${ang})`}><circle cy={-112} r={13} fill={C.warn} /><path d="M0 -150 v-22" stroke={C.warn} strokeWidth={5} strokeLinecap="round" /></g>
      </Au>
      <Au u={u} at={0.1} dy={14}><Chip x={400} y={420} mid text={`${hh}:${String(Math.floor(mm)).padStart(2, '0')}`} icon="clock" size={36} fill={past ? C.coralBg : C.soft} color={past ? C.coral : C.primary} /></Au>
      <Au u={u} at={0.1} dy={14}><Chip x={400 + 215} y={96} mid text={`${text} 14:${mark}`} size={22} fill={C.warnBg} color={C.warn} /></Au>
      {chip && <Au u={u} at={0.7} dy={14}><Chip x={400} y={500} mid text={chip[0]} icon={chip[1]} size={27} fill={TONE[chip[2] ?? 'info'][0]} color={TONE[chip[2] ?? 'info'][1]} /></Au>}
    </g>
  );
};

/* ───────── History ───────── */
export type HRow = { label: string; time: string; tone: 'ok' | 'bad' | 'info' | 'warn'; hl?: boolean; ghost?: boolean };
export const HistoryPanel: React.FC<HP & { rows: HRow[]; id?: string; title?: string; x?: number; w?: number; y?: number; compact?: boolean }> = ({ t, u, rows, id = '1058', title = 'History', x = 100, w = 600, y = 70, compact }) => {
  const rh = compact ? 70 : 92;
  const h = 100 + rows.length * rh;
  return (
    <g>
      <Au u={u} at={0.02} dy={24}>
        <Card x={x} y={y} w={w} h={h} r={28}>
          <Chip x={22} y={20} text={title} icon="list" size={26} fill={C.soft} color={C.primary} />
          <Chip x={w - 22 - chipW(`ID ${id}`, 24, false)} y={22} text={`ID ${id}`} size={24} fill={C.hookKey} color={C.ink} />
          {rows.map((r, i) => {
            const [bg, fg] = TONE[r.tone];
            return (
              <Au key={i} u={u} at={0.15 + i * 0.22} dx={-18}>
                <g transform={`translate(20 ${86 + i * rh})`} opacity={r.ghost ? 0.5 : 1}>
                  <rect width={w - 40} height={rh - 12} rx={16} fill={r.hl ? bg : '#fff'} stroke={r.hl ? fg : C.line} strokeWidth={r.hl ? 4 : 2} strokeDasharray={r.ghost ? '10 8' : undefined} />
                  <circle cx={34} cy={(rh - 12) / 2} r={18} fill={bg} />
                  <Ic n={r.tone === 'bad' ? 'x' : r.tone === 'ok' ? 'check' : 'clock'} x={22} y={(rh - 12) / 2 - 12} size={24} color={fg} sw={3.2} />
                  <text x={68} y={(rh - 12) / 2} dominantBaseline="central" fontSize={27} fontWeight={800} fill={C.ink} letterSpacing="-0.02em">{r.label}</text>
                  <text x={w - 60} y={(rh - 12) / 2} textAnchor="end" dominantBaseline="central" fontSize={23} fontWeight={800} fill={C.sub}>{r.time}</text>
                </g>
              </Au>
            );
          })}
        </Card>
      </Au>
    </g>
  );
};
export const HistoryPair: React.FC<HP & { shots?: boolean }> = ({ t, u, shots }) => (
  <g>
    <Au u={u} at={0.02} dx={-26}>
      <Card x={14} y={70} w={376} h={330} r={26}>
        <Chip x={18} y={16} text="Build trước" icon="layers" size={22} fill={C.coralBg} color={C.coral} />
        {[['Event Canceled', 'info'], ['Event Sent', 'bad']].map(([l, tone], i) => (
          <g key={l} transform={`translate(18 ${84 + i * 86})`}><rect width={340} height={72} rx={14} fill={tone === 'bad' ? C.coralBg : '#fff'} stroke={tone === 'bad' ? C.coral : C.line} strokeWidth={3} /><text x={20} y={36} dominantBaseline="central" fontSize={25} fontWeight={800} fill={C.ink}>{l}</text></g>
        ))}
        <Stat x={18} y={266} k="Fail" size={24} />
      </Card>
    </Au>
    <Au u={u} at={0.2} dx={26}>
      <Card x={410} y={70} w={376} h={330} r={26}>
        <Chip x={18} y={16} text="Build đã sửa" icon="layers" size={22} fill={C.okBg} color={C.ok} />
        {[['Event Canceled', 'info']].map(([l], i) => (
          <g key={l} transform={`translate(18 ${84 + i * 86})`}><rect width={340} height={72} rx={14} fill="#fff" stroke={C.line} strokeWidth={3} /><text x={20} y={36} dominantBaseline="central" fontSize={25} fontWeight={800} fill={C.ink}>{l}</text></g>
        ))}
        <g transform="translate(18 170)"><rect width={340} height={72} rx={14} fill="none" stroke={C.line} strokeWidth={3} strokeDasharray="10 8" /><text x={20} y={36} dominantBaseline="central" fontSize={23} fontWeight={800} fill={C.sub}>Không có Event Sent</text></g>
        <Stat x={18} y={266} k="Pass" size={24} />
      </Card>
    </Au>
    {shots && <Au u={u} at={0.55} sc={0.4}><Badge x={380} y={76} n="camera" r={26} fill={C.primary} /></Au>}
    {shots && <Au u={u} at={0.65} sc={0.4}><Badge x={776} y={76} n="camera" r={26} fill={C.primary} /></Au>}
    <Au u={u} at={0.6} dy={14}><Chip x={400} y={460} mid text="So bằng chứng hai build" icon="swap" size={28} fill={C.hookKey} color={C.ink} /></Au>
  </g>
);

/* ───────── Results ───────── */
export const ResultFile: React.FC<HP> = ({ t, u }) => (
  <g>
    <Au u={u} at={0.03} dx={-30}><Codex x={140} y={210} s={1.0} t={t} u={u} at={0.03} /></Au>
    <Au u={u} at={0.25} dy={26}>
      <Fl t={t} amp={4}>
        <g transform="translate(400 70)">
          <Sheet x={0} y={0} w={330} h={290} cols={4} rows={6} ticks={[0, 1, 2, 4]} />
          <Chip x={165} y={316} mid text="Test Execution Report.xlsx" icon="doc" size={22} fill={C.okBg} color={C.ok} />
        </g>
      </Fl>
    </Au>
    <Au u={u} at={0.45}><path d="M250 240 H392" stroke={C.gradTo} strokeWidth={6} strokeLinecap="round" strokeDasharray="2 12" /></Au>
  </g>
);
export const Totals: React.FC<HP & { groups?: boolean }> = ({ t, u, groups }) => {
  const rows: [string, number, number, string][] = [['Critical', 18, 2, C.coral], ['High', 28, 2, C.warn], ['Medium', 29, 1, C.primary], ['Low', 39, 1, C.gradTo]];
  return (
    <g>
      <Au u={u} at={0.02} sc={0.7}>
        <Card x={30} y={20} w={340} h={150} r={28} fill={C.okBg} stroke={C.ok}>
          <Ic n="check" x={24} y={34} size={52} color={C.ok} sw={3.4} />
          <text x={96} y={64} dominantBaseline="central" fontSize={78} fontWeight={800} fill={C.ok} letterSpacing="-0.04em">114</text>
          <text x={96} y={122} dominantBaseline="central" fontSize={32} fontWeight={800} fill={C.ink}>Pass</text>
        </Card>
      </Au>
      <Au u={u} at={0.18} sc={0.7}>
        <Card x={430} y={20} w={340} h={150} r={28} fill={C.coralBg} stroke={C.coral}>
          <Ic n="x" x={24} y={34} size={52} color={C.coral} sw={3.4} />
          <text x={96} y={64} dominantBaseline="central" fontSize={78} fontWeight={800} fill={C.coral} letterSpacing="-0.04em">6</text>
          <text x={96} y={122} dominantBaseline="central" fontSize={32} fontWeight={800} fill={C.ink}>Fail</text>
        </Card>
      </Au>
      {groups && (
        <Au u={u} at={0.35} dy={24}>
          <Card x={30} y={196} w={740} h={330} r={28}>
            <text x={370} y={34} textAnchor="middle" dominantBaseline="central" fontSize={22} fontWeight={800} fill={C.sub}>Theo nhóm ưu tiên · dữ liệu minh họa</text>
            {rows.map(([lb, p, f, col], i) => (
              <Au key={lb} u={u} at={0.45 + i * 0.12} dx={-16}>
                <g transform={`translate(24 ${64 + i * 62})`}>
                  <rect width={692} height={52} rx={14} fill="#fff" stroke={C.line} strokeWidth={2} />
                  <rect x={0} y={0} width={10} height={52} rx={5} fill={col} />
                  <text x={30} y={27} dominantBaseline="central" fontSize={26} fontWeight={800} fill={C.ink}>{lb}</text>
                  <Stat x={300} y={7} k="Pass" size={20} />
                  <text x={440} y={27} dominantBaseline="central" fontSize={28} fontWeight={800} fill={C.ok}>{p}</text>
                  <Stat x={510} y={7} k="Fail" size={20} />
                  <text x={640} y={27} dominantBaseline="central" fontSize={28} fontWeight={800} fill={C.coral}>{f}</text>
                </g>
              </Au>
            ))}
          </Card>
        </Au>
      )}
    </g>
  );
};
export const ProgressRun: React.FC<HP> = ({ t, u }) => {
  const stops = [20, 50, 80, 120];
  const k = u < 0.2 ? 0 : u < 0.45 ? 1 : u < 0.7 ? 2 : u < 0.95 ? 3 : 4;
  const n = k === 0 ? 8 : stops[k - 1];
  const segs: [string, number, string][] = [['Critical', 20, C.coral], ['High', 30, C.warn], ['Medium', 30, C.primary], ['Low', 40, C.gradTo]];
  let acc = 0;
  return (
    <g>
      <Au u={u} at={0.02} sc={0.7}>
        <text x={400} y={120} textAnchor="middle" dominantBaseline="central" fontSize={120} fontWeight={800} fill={C.primary} letterSpacing="-0.04em">{n}<tspan fontSize={54} fill={C.sub}>/120</tspan></text>
      </Au>
      <g transform="translate(60 230)">
        <rect width={680} height={44} rx={22} fill={C.line} opacity={0.6} />
        {segs.map(([lb, c, col]) => {
          const x0 = acc;
          acc += c;
          const filled = Math.max(0, Math.min(c, n - x0));
          return (
            <g key={lb}>
              <rect x={(x0 / 120) * 680 + 2} y={0} width={Math.max(0, (filled / 120) * 680 - 4)} height={44} rx={16} fill={col} />
              <text x={((x0 + c / 2) / 120) * 680} y={78} textAnchor="middle" fontSize={24} fontWeight={800} fill={C.ink}>{lb}</text>
            </g>
          );
        })}
      </g>
      <Au u={u} at={0.15} dy={14}><Chip x={400} y={400} mid text="Chạy lần lượt theo ưu tiên" icon="play" size={28} fill={C.soft} color={C.primary} /></Au>
      <Au u={u} at={0.4} dy={14}><Chip x={400} y={470} mid text="Lưu ảnh ở những bước cần xem kỹ" icon="camera" size={26} fill={C.hookKey} color={C.ink} /></Au>
    </g>
  );
};
export const ReportRows: React.FC<HP & { rows: [string, 'Fail' | 'Pass' | 'Blocked' | 'Chờ BA' | 'Not Tested', string?][]; hi?: number; filter?: string }> = ({ t, u, rows, hi = -1, filter }) => {
  const rh = 92;
  return (
    <g>
      <Au u={u} at={0.02} dy={-14}><Chip x={30} y={28} text="Test Execution Report" icon="doc" size={26} fill={C.soft} color={C.primary} /></Au>
      {filter && <Au u={u} at={0.2} dy={-14}><Chip x={770 - chipW(filter, 24, true)} y={30} text={filter} icon="search" size={24} fill={C.hookKey} color={C.ink} /></Au>}
      {rows.map(([n, k, note], i) => {
        const lit = i === hi;
        return (
          <Au key={n} u={u} at={0.1 + i * 0.13} dx={-16}>
            <g transform={`translate(30 ${100 + i * rh})`} opacity={hi >= 0 && !lit ? 0.4 : 1}>
              <rect width={740} height={rh - 12} rx={16} fill={lit ? C.soft : '#fff'} stroke={lit ? C.warn : C.line} strokeWidth={lit ? 4 : 2} />
              <text x={24} y={note ? 26 : (rh - 12) / 2} dominantBaseline="central" fontSize={25} fontWeight={800} fill={C.ink}>{n}</text>
              {note && <text x={24} y={56} dominantBaseline="central" fontSize={20} fontWeight={700} fill={C.sub}>{note}</text>}
              <Stat x={520} y={(rh - 12) / 2 - 22} k={k} size={24} />
            </g>
          </Au>
        );
      })}
    </g>
  );
};
export const FailRow: React.FC<HP & { hiField?: number[] }> = ({ t, u, hiField = [] }) => {
  const cells: [string, string, string][] = [['Expected', 'Còn Canceled', C.ok], ['Actual', 'Active · có Event Sent', C.coral], ['ID', '1058', C.ink], ['Build', 'Build trước', C.ink], ['Múi giờ', 'Tài khoản QA', C.ink], ['Giờ gửi cũ', '14:30', C.ink]];
  return (
    <g>
      <Au u={u} at={0.02} dy={24}>
        <Card x={30} y={30} w={740} h={470} r={28}>
          <Chip x={24} y={20} text="Hủy lịch cũ" icon="clock" size={28} fill={C.soft} color={C.primary} />
          <Stat x={318} y={20} k="Fail" size={28} />
        </Card>
      </Au>
      {cells.map(([lb, v, col], i) => (
        <Au key={lb} u={u} at={0.15 + i * 0.1} dx={-16}>
          <g transform={`translate(${54 + (i % 2) * 360} ${118 + Math.floor(i / 2) * 112})`}>
            <rect width={340} height={96} rx={16} fill={hiField.includes(i) ? C.hookKey : '#fff'} opacity={hiField.includes(i) ? 0.55 : 1} stroke={hiField.includes(i) ? C.warn : C.line} strokeWidth={hiField.includes(i) ? 4 : 2} />
            <text x={18} y={26} dominantBaseline="central" fontSize={20} fontWeight={800} fill={C.sub}>{lb}</text>
            <text x={18} y={64} dominantBaseline="central" fontSize={v.length > 14 ? 24 : 29} fontWeight={800} fill={col}>{v}</text>
          </g>
        </Au>
      ))}
    </g>
  );
};
export const FailMark: React.FC<HP> = ({ t, u }) => (
  <g>
    <Au u={u} at={0.03} dy={24}>
      <Card x={60} y={60} w={680} h={110} r={26}>
        <text x={28} y={56} dominantBaseline="central" fontSize={30} fontWeight={800} fill={C.ink}>Hủy lịch cũ · giờ gửi 14:30</text>
        <Au u={u} at={0.3} sc={0.4}><Stat x={456} y={32} k="Fail" size={30} /></Au>
      </Card>
    </Au>
    {[['Ngay sau khi hủy', 'Canceled'], ['Sau giờ gửi cũ', 'Active']].map(([cap, st], i) => (
      <Au key={cap} u={u} at={0.45 + i * 0.2} dy={26}>
        <g transform={`translate(${60 + i * 350} 220)`}>
          <BcWin t={t} x={0} y={0} s={0.5} view="list" rows={[{ t: 'Diễn tập ca sáng', s: st as 'Canceled', id: '1058', hl: true }]} label="" />
          <Badge x={winW(0.5) - 8} y={6} n="camera" r={24} fill={C.primary} />
          <Chip x={winW(0.5) / 2} y={winH(0.5) + 22} mid text={cap} size={24} fill={st === 'Active' ? C.coralBg : C.soft} color={st === 'Active' ? C.coral : C.primary} />
        </g>
      </Au>
    ))}
  </g>
);
export const BugCard: React.FC<HP> = ({ t, u }) => {
  const f: [string, string][] = [['list', 'Bước tái hiện'], ['check', 'Expected: Canceled'], ['x', 'Actual: có Event Sent'], ['camera', 'Ảnh hai mốc']];
  return (
    <g>
      <Au u={u} at={0.02} dy={26}>
        <Fl t={t} amp={3}>
          <Card x={90} y={30} w={620} h={440} r={30}>
            <Pill2 />
            <text x={150} y={70} dominantBaseline="central" fontSize={29} fontWeight={800} fill={C.ink} letterSpacing="-0.02em">Event đã hủy vẫn được gửi</text>
            <Bars x={30} y={118} w={540} n={2} gap={20} h={10} />
            {f.map(([ic, tx], i) => (
              <Au key={tx} u={u} at={0.2 + i * 0.14} dy={12}>
                <Chip x={28} y={176 + i * 62} text={tx} icon={ic} size={22} fill={i === 2 ? C.coralBg : i === 1 ? C.okBg : C.soft} color={i === 2 ? C.coral : i === 1 ? C.ok : C.primary} />
              </Au>
            ))}
          </Card>
        </Fl>
      </Au>
    </g>
  );
};
const Pill2: React.FC = () => <g><circle cx={60} cy={64} r={30} fill={C.coralBg} /><Ic n="bug" x={42} y={46} size={36} color={C.coral} sw={2.8} /></g>;

/* ───────── Playwright ───────── */
export const TestRun: React.FC<HP & { title?: string; build?: string; lines?: string[] }> = ({ t, u, title = 'Playwright', build = 'Build mới', lines = ['Draft: lưu và mở lại', 'Scheduled: trước và sau giờ gửi', 'Active: Complete và Cancel', 'Canceled: sau giờ gửi cũ', 'Completed: danh sách và History'] }) => (
  <g>
    <Au u={u} at={0.02} dy={24}>
      <Fl t={t} amp={2}>
        <g transform="translate(60 40)">
          <rect y={8} width={680} height={96 + lines.length * 62 + 52} rx={26} fill="rgba(31,36,41,0.14)" />
          <rect width={680} height={96 + lines.length * 62 + 52} rx={26} fill={C.navy2} />
          <circle cx={30} cy={28} r={7} fill="#FF7B72" /><circle cx={52} cy={28} r={7} fill="#F2C94C" /><circle cx={74} cy={28} r={7} fill="#5ED08B" />
          <text x={110} y={30} dominantBaseline="central" fontSize={22} fontWeight={800} fill="#B9C3E6">{title} · {build}</text>
          {lines.map((l, i) => {
            const at = 0.12 + i * 0.14;
            const done = u > at + 0.1;
            return (
              <Au key={l} u={u} at={at} dx={-14}>
                <g transform={`translate(34 ${84 + i * 62})`}>
                  {done ? <Ic n="check" x={0} y={-4} size={34} color="#5ED08B" sw={3.6} /> : <circle cx={16} cy={13} r={9} fill="#6C78A8" />}
                  <text x={56} y={14} dominantBaseline="central" fontSize={26} fontWeight={700} fill="#fff" letterSpacing="-0.02em">{l}</text>
                </g>
              </Au>
            );
          })}
          <Au u={u} at={0.88} sc={0.5}><Chip x={34} y={96 + lines.length * 62 + 4} text="Chạy lại khi có build mới" icon="loop" size={22} fill="#5ED08B" color={C.navy2} /></Au>
        </g>
      </Fl>
    </Au>
  </g>
);
export const PwFlow: React.FC<HP & { stage: number }> = ({ t, u, stage }) => {
  const items: [string, string, string][] = [['list', '140 case', 'do AI soạn'], ['check', 'QA review', 'duyệt bộ case'], ['db', 'Playwright', 'test tự động']];
  const xs = [140, 400, 660];
  return (
    <g>
      {items.map(([ic, lb, sub], i) => {
        if (i > stage) return null;
        const fresh = i === stage;
        const g = (
          <g transform={`translate(${xs[i]} 250)`}>
            <circle r={84} cy={8} fill="rgba(31,36,41,0.10)" />
            <circle r={84} fill={i === 2 ? C.okBg : '#fff'} stroke={i === 2 ? C.ok : C.gradTo} strokeWidth={5} />
            <Ic n={ic} x={-26} y={-52} size={52} color={i === 2 ? C.ok : C.primary} sw={3} />
            <text y={18} textAnchor="middle" dominantBaseline="central" fontSize={23} fontWeight={800} fill={C.ink}>{lb}</text>
            <text y={50} textAnchor="middle" dominantBaseline="central" fontSize={16} fontWeight={700} fill={C.sub}>{sub}</text>
          </g>
        );
        return (
          <g key={lb}>
            {i > 0 && <path d={`M${xs[i - 1] + 90} 250 H${xs[i] - 90}`} stroke={C.gradTo} strokeWidth={6} strokeLinecap="round" strokeDasharray="2 12" />}
            {fresh ? <Au u={u} at={0.05} sc={0.5}>{g}</Au> : g}
          </g>
        );
      })}
    </g>
  );
};

/* ───────── Part 2 ───────── */
export const ChannelForm: React.FC<HP & { on: boolean[]; warn?: boolean; nextLocked?: boolean; blocked?: boolean; fresh?: number; still?: boolean; warnStill?: boolean }> = ({ t, u: u0, on, warn, nextLocked, blocked, fresh = -1, still, warnStill }) => {
  const ch: [string, string][] = [['mail', 'Email'], ['phone', 'SMS'], ['bell', 'Push'], ['chat', 'Voice']];
  const u = still ? 1 : u0; // card already on screen from the previous beat: no pop-in again
  return (
    <g>
      <Au u={u} at={0.02} dy={20}>
        <Card x={60} y={10} w={680} h={560} r={30}>
          <g transform="translate(24 22)">
            {['Details', 'Recipients', 'Review'].map((s, i) => (
              <g key={s} transform={`translate(${i * 210} 0)`} opacity={i === 0 ? 1 : 0.55}>
                <rect width={196} height={48} rx={24} fill={i === 0 ? C.primary : C.soft} stroke={blocked && i === 1 ? C.coral : 'none'} strokeWidth={4} />
                <text x={98} y={25} textAnchor="middle" dominantBaseline="central" fontSize={22} fontWeight={800} fill={i === 0 ? '#fff' : C.sub}>{`${i + 1}. ${s}`}</text>
              </g>
            ))}
          </g>
          <text x={28} y={116} dominantBaseline="central" fontSize={24} fontWeight={800} fill={C.sub}>Kênh gửi</text>
          {ch.map(([ic, lb], i) => {
            const isOn = on[i];
            return (
              <g key={lb} transform={`translate(28 ${140 + i * 72})`}>
                <rect width={624} height={60} rx={16} fill="#fff" stroke={warn && !on.some(Boolean) ? C.coral : C.line} strokeWidth={warn && !on.some(Boolean) ? 3.5 : 2} />
                <Ic n={ic} x={18} y={16} size={32} color={isOn ? C.primary : C.sub} sw={2.8} />
                <text x={68} y={33} dominantBaseline="central" fontSize={26} fontWeight={800} fill={C.ink}>{lb}</text>
                <g transform={`translate(520 14)`}>
                  <rect width={84} height={38} rx={19} fill={isOn ? C.ok : C.line} />
                  <circle cx={isOn ? 65 : 19} cy={19} r={15} fill="#fff" />
                </g>
                {fresh === i && <rect x={-6} y={-6} width={636} height={76} rx={20} fill="none" stroke={C.warn} strokeWidth={5} />}
              </g>
            );
          })}
          {warn && (
            <Au u={warnStill ? 1 : u0} at={0.1} dy={10}>
              <g transform="translate(28 440)">
                <Ic n="x" x={0} y={-2} size={28} color={C.coral} sw={3.6} />
                <text x={38} y={12} dominantBaseline="central" fontSize={23} fontWeight={800} fill={C.coral}>Enable at least one delivery channel.</text>
              </g>
            </Au>
          )}
          <g transform="translate(470 486)">
            <rect width={190} height={52} rx={26} fill={nextLocked ? C.line : C.primary} />
            {nextLocked && <Ic n="lock" x={14} y={11} size={30} color={C.sub} sw={3} />}
            <text x={nextLocked ? 110 : 95} y={27} textAnchor="middle" dominantBaseline="central" fontSize={24} fontWeight={800} fill={nextLocked ? C.sub : '#fff'}>Next</text>
          </g>
        </Card>
      </Au>
      {blocked && <Au u={u0} at={0.1} sc={0.5}><g transform="translate(724 22)"><circle r={34} fill={C.coral} /><Ic n="stop" x={-20} y={-20} size={40} color="#fff" sw={3} /></g></Au>}
    </g>
  );
};
export const Clash: React.FC<HP & { hi?: 0 | 1 | null; small?: boolean; still?: boolean }> = ({ t, u: u0, hi = null, small, still }) => {
  const u = still ? 1 : u0; // both documents are already on screen from the previous beat
  return (
  <g transform={small ? 'translate(0 -30) scale(1)' : undefined}>
    <Au u={u} at={0.02} dx={-30}>
      <g opacity={hi === 1 ? 0.4 : 1}>
        <Fl t={t} amp={3}><Doc x={40} y={60} w={290} h={330} lines={8} hi={[3, 4]} title="Requirement" /></Fl>
        <Chip x={185} y={420} mid text="Draft tạo ngay khi bấm" icon="list" size={22} fill={hi === 0 ? C.hookKey : '#fff'} color={hi === 0 ? C.ink : C.primary} stroke={C.line} />
      </g>
    </Au>
    <Au u={u} at={0.2} dx={30}>
      <g opacity={hi === 0 ? 0.4 : 1}>
        <Fl t={t} amp={3} ph={2}><Doc x={470} y={60} w={290} h={330} lines={8} hi={[5, 6]} title="Luồng thiết kế" accent={C.coral} /></Fl>
        <Chip x={615} y={420} mid text="Chỉ sau Save as Draft" icon="save" size={22} fill={hi === 1 ? C.hookKey : '#fff'} color={hi === 1 ? C.ink : C.primary} stroke={C.line} />
      </g>
    </Au>
    <Au u={u} at={0.45} sc={0.4}><g transform="translate(400 225)"><circle r={44} fill={C.hookKey} /><text textAnchor="middle" dominantBaseline="central" y={2} fontSize={52} fontWeight={800} fill={C.ink}>≠</text></g></Au>
  </g>
  );
};
export const PromptBox: React.FC<HP & { text: string; sent?: boolean }> = ({ t, u, text, sent }) => {
  const n = Math.round(text.length * prog(u, 0.04, 0.45));
  return (
    <g>
      <Au u={u} at={0.02} dy={20}>
        <Card x={50} y={150} w={700} h={170} r={34}>
          <text x={34} y={62} dominantBaseline="central" fontSize={text.length > 28 ? 29 : 34} fontWeight={800} fill={C.ink} letterSpacing="-0.02em">{text.slice(0, n)}<tspan fill={C.primary}>{Math.floor(t / 12) % 2 && !sent ? '|' : ''}</tspan></text>
          <Chip x={34} y={106} text="Project · Quy tắc test case" icon="book" size={19} fill={C.soft} color={C.primary} />
          <g transform="translate(610 92)"><circle r={32} cx={30} cy={30} fill={n >= text.length ? C.primary : C.line} /><Ic n="arrowdown" x={14} y={14} size={32} color="#fff" sw={3.4} /></g>
        </Card>
      </Au>
      <Au u={u} at={0.6} dy={14}><Chip x={400} y={400} mid text="Chỉ một câu" icon="chat" size={30} fill={C.hookKey} color={C.ink} /></Au>
    </g>
  );
};
export const FileHand: React.FC<HP & { question?: boolean; still?: boolean }> = ({ t, u: u0, question, still }) => {
  const u = still ? 1 : u0;
  return (
  <g>
    <Au u={u} at={0.03} dx={-30}><Codex x={130} y={230} s={1.0} t={t} u={u} at={0.03} name="AI" /></Au>
    <Au u={u} at={0.2} dy={26}>
      <Fl t={t} amp={4}>
        <Sheet x={290} y={110} w={230} h={210} cols={3} rows={4} ticks={question ? [0, 1] : [0, 1, 2, 3]} />
        <Chip x={405} y={340} mid text="Workbook.xlsx" icon="doc" size={22} fill={C.okBg} color={C.ok} />
      </Fl>
    </Au>
    <Au u={u} at={0.4} dx={30}><Who2 k="qa" x={650} y={250} s={1.1} flip t={t} u={u} at={0.4} /></Au>
    {question && (
      <Au u={u0} at={0.55} dy={20}>
        <Card x={250} y={400} w={300} h={90} r={24} fill={C.warnBg} stroke={C.warn}>
          <Ic n="question" x={18} y={22} size={46} color={C.warn} sw={3} />
          <text x={78} y={45} dominantBaseline="central" fontSize={25} fontWeight={800} fill={C.ink}>Câu hỏi đi kèm</text>
        </Card>
      </Au>
    )}
  </g>
  );
};
export const KnowFolder: React.FC<HP> = ({ t, u }) => (
  <g>
    <Au u={u} at={0.02} dy={26}><Fl t={t} amp={3}><Folder x={240} y={160} w={320} h={220} label="knowledge" /></Fl></Au>
    {([['list', 'Workbook', 120, 80], ['doc', 'Report', 620, 80], ['check', 'Xác nhận', 120, 460], ['link', 'Nguồn kỳ vọng', 590, 460]] as [string, string, number, number][]).map(([ic, tx, x, y], i) => (
      <Au key={tx} u={u} at={0.15 + i * 0.18} dy={14}><Chip x={x} y={y} mid text={tx} icon={ic} size={28} fill="#fff" color={C.primary} stroke={C.line} /></Au>
    ))}
  </g>
);
export const Branch: React.FC<HP & { stage: number }> = ({ t, u, stage }) => {
  // Items of earlier stages are already on screen: only the current stage animates in.
  const A: React.FC<{ k: number; at: number; dy?: number; sc?: number; children?: React.ReactNode }> = ({ k, at, dy, sc, children }) => (k < stage ? <g>{children}</g> : <Au u={u} at={at} dy={dy} sc={sc}>{children}</Au>);
  return (
    <g>
      {stage >= 0 && <A k={0} at={0.02} sc={0.6}><g transform="translate(110 150)"><circle r={64} fill="#fff" stroke={C.gradTo} strokeWidth={5} /><Ic n="doc" x={-22} y={-50} size={44} /><text y={22} textAnchor="middle" dominantBaseline="central" fontSize={19} fontWeight={800} fill={C.ink}>Spec Pack</text></g></A>}
      {stage >= 0 && <A k={0} at={0.1}><path d="M180 150 H260" stroke={C.gradTo} strokeWidth={6} strokeLinecap="round" /></A>}
      {stage >= 0 && <A k={0} at={0.15} sc={0.6}><g transform="translate(330 150)"><circle r={64} fill="#fff" stroke={C.gradTo} strokeWidth={5} /><Ic n="chat" x={-22} y={-50} size={44} /><text y={22} textAnchor="middle" dominantBaseline="central" fontSize={19} fontWeight={800} fill={C.ink}>Prompt</text></g></A>}
      {stage >= 1 && <A k={1} at={0.1}><path d="M400 150 H470" stroke={C.gradTo} strokeWidth={6} strokeLinecap="round" /></A>}
      {stage >= 1 && <A k={1} at={0.15} sc={0.6}><g transform="translate(560 150)"><circle r={78} fill={C.okBg} stroke={C.ok} strokeWidth={5} /><Ic n="list" x={-22} y={-56} size={44} color={C.ok} /><text y={24} textAnchor="middle" dominantBaseline="central" fontSize={21} fontWeight={800} fill={C.ink}>Workbook</text></g></A>}
      {stage >= 2 && <A k={2} at={0.1}><path d="M530 224 V285 H255 V330" fill="none" stroke={C.ok} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" /></A>}
      {stage >= 2 && <A k={2} at={0.2} dy={20}><Card x={90} y={330} w={330} h={150} r={26} fill={C.okBg} stroke={C.ok}><Ic n="check" x={24} y={38} size={52} color={C.ok} sw={3.4} /><text x={90} y={60} dominantBaseline="central" fontSize={29} fontWeight={800} fill={C.ink}>Đủ rõ</text><text x={90} y={102} dominantBaseline="central" fontSize={25} fontWeight={800} fill={C.ok}>QA dùng ngay</text></Card></A>}
      {stage >= 3 && <A k={3} at={0.1}><path d="M595 224 V330" fill="none" stroke={C.warn} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="2 12" /></A>}
      {stage >= 3 && <A k={3} at={0.2} dy={20}><Card x={445} y={330} w={300} h={190} r={26} fill={C.warnBg} stroke={C.warn}><Ic n="question" x={22} y={30} size={50} color={C.warn} sw={3.2} /><text x={84} y={54} dominantBaseline="central" fontSize={27} fontWeight={800} fill={C.ink}>Câu hỏi</text><text x={26} y={106} dominantBaseline="central" fontSize={23} fontWeight={800} fill={C.warn}>QA trả lời →</text><text x={26} y={146} dominantBaseline="central" fontSize={23} fontWeight={800} fill={C.ok}>AI cập nhật case</text></Card></A>}
    </g>
  );
};
export { Cursor, Role };

export const CompleteDlg: React.FC<HP> = ({ t, u }) => (
  <g>
    <Au u={u} at={0.05} dy={24}>
      <Card x={354} y={110} w={440} h={330} r={30}>
        <Chip x={22} y={20} text='Complete Broadcast' icon='flag' size={25} fill={C.soft} color={C.primary} />
        <text x={26} y={106} dominantBaseline='central' fontSize={22} fontWeight={800} fill={C.sub}>Follow-up</text>
        {[['Follow-up', false], ['No Follow-up', true]].map(([lb, on], i) => (
          <g key={String(lb)} transform={`translate(26 ${132 + i * 70})`}>
            <rect width={388} height={56} rx={16} fill={on ? C.soft : '#fff'} stroke={on ? C.warn : C.line} strokeWidth={on ? 4 : 2} />
            <circle cx={30} cy={28} r={13} fill='#fff' stroke={on ? C.primary : C.line} strokeWidth={4} />
            {on && <circle cx={30} cy={28} r={7} fill={C.primary} />}
            <text x={60} y={29} dominantBaseline='central' fontSize={24} fontWeight={800} fill={C.ink}>{String(lb)}</text>
          </g>
        ))}
        <g transform='translate(226 262)'><rect width={188} height={50} rx={25} fill={C.primary} /><text x={94} y={26} textAnchor='middle' dominantBaseline='central' fontSize={23} fontWeight={800} fill='#fff'>Complete</text></g>
      </Card>
    </Au>
  </g>
);
