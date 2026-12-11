import React from 'react';
import { C, Ap, Fl, Ic, Card, Bars, Label, Bubble, Badge, Person, Robot, Doc, Folder, Sheet, Magnifier, Ladybug, Cursor, prog } from './art';
import { HP, lerp, Au, Chip, chipW, Call, Lap, App, Win, winW, winH, Worker, Chain, Note, Ring, Badge2, tw, AppProps } from './web';
import { Who } from './Heroes';

const dash = (a: [number, number], b: [number, number], col = C.gradTo) => (
  <path d={`M${a[0]} ${a[1]} L${b[0]} ${b[1]}`} stroke={col} strokeWidth={5} strokeDasharray="2 12" strokeLinecap="round" fill="none" />
);

/* A row of chips, centred; the chip at the current point of the beat is lit. */
export const ChipRow: React.FC<{ u: number; items: [string, string][]; y: number; size?: number; seq?: boolean; gap?: number; lit?: number; from?: number }> = ({ u, items, y, size = 26, seq = true, gap = 14, lit, from = 0.05 }) => {
  let s = size;
  const total = (z: number) => items.reduce((a, [ic, tx]) => a + chipW(tx, z, !!ic), 0) + gap * (items.length - 1);
  while (total(s) > 770 && s > 18) s -= 1;
  let x = 400 - total(s) / 2;
  const n = items.length;
  const cur = lit ?? (seq ? Math.min(n - 1, Math.floor((u - from) * (n + 0.2))) : -1);
  return (
    <g>
      {items.map(([ic, tx], i) => {
        const w = chipW(tx, s, !!ic);
        const at = from + (i / n) * 0.7;
        const on = i === cur;
        const el = (
          <Au key={i} u={u} at={at} dy={20}>
            <Chip x={x} y={y} text={tx} icon={ic || undefined} size={s} fill={on ? C.primary : '#fff'} color={on ? '#fff' : C.primary} stroke={on ? C.primary : C.line} />
          </Au>
        );
        x += w + gap;
        return el;
      })}
    </g>
  );
};

/* ───────── desk scenes ───────── */
export const Hello: React.FC<HP> = ({ t, u }) => (
  <g>
    <Au u={u} at={0.05} dy={-20}><Chip x={400} y={24} mid text="Devices › Smartphone" icon="laptop" size={32} fill={C.primary} color="#fff" /></Au>
    <g transform="translate(-20 40)"><Worker t={t} x={280} y={230} s={1.45} talk={u > 0.3} /></g>
    <Au u={u} at={0.25} dx={40}><Win x={440} y={160} s={0.52}><App view="list" hi={u > 0.7 ? 1 : -1} /></Win></Au>
  </g>
);
export const EnvDesk: React.FC<HP> = ({ t, u }) => (
  <g>
    <g transform="translate(-30 30)"><Worker t={t} x={250} y={230} s={1.4} /></g>
    <Au u={u} at={0.1} dx={40}><Chip x={420} y={70} text="Môi trường QA" icon="shield" size={28} fill={C.okBg} color={C.ok} /></Au>
    <Au u={u} at={0.35} dx={40}><Chip x={420} y={160} text="Tài khoản QA" icon="person" size={28} fill={C.soft} color={C.primary} /></Au>
    <Au u={u} at={0.6} dx={40}><Chip x={420} y={250} text="Thiết bị mẫu" icon="list" size={28} fill={C.warnBg} color={C.warn} /></Au>
    <Au u={u} at={0.8} sc={0.5}><Badge2 x={700} y={360} r={30} /></Au>
  </g>
);
export const Handbook: React.FC<HP> = ({ t, u }) => (
  <g>
    <Who k="qa" x={130} y={270} t={t} u={u} say="book" />
    <Au u={u} at={0.15} dy={30}><Doc x={250} y={150} w={170} h={230} lines={7} title="Handbook" hi={u > 0.45 ? [2, 3] : []} /></Au>
    <Au u={u} at={0.4} dy={30}>
      <Card x={450} y={190} w={150} h={190} r={22}>
        {[0, 1, 2].map((i) => (<g key={i} transform={`translate(16 ${22 + i * 54})`}><Ic n="question" size={30} color={C.warn} sw={3} /><Bars x={40} y={10} w={80} n={1} h={9} /></g>))}
      </Card>
    </Au>
    <Au u={u} at={0.7} dx={30}><Who k="pm" x={690} y={270} flip t={t} u={u} at={0} say="chat" /></Au>
    <Au u={u} at={0.15}><Chip x={250} y={440} text="Ghi câu hỏi" icon="edit" size={26} /></Au>
  </g>
);
export const Org: React.FC<HP> = ({ t, u }) => {
  const nodes: [number, number, string, string][] = [[130, 120, 'layers', 'Phần việc'], [670, 120, 'person', 'QA Lead'], [130, 430, 'list', 'Task ở đâu'], [670, 430, 'chat', 'Liên hệ ai']];
  return (
    <g>
      {nodes.map(([x, y], i) => <Au key={i} u={u} at={0.1 + i * 0.2}>{dash([400, 290], [x, y])}</Au>)}
      <Fl t={t} amp={3}><Person x={400} y={250} s={1.1} style="bun" skin={C.skin2} hair={C.hair2} /></Fl>
      {nodes.map(([x, y, ic, lb], i) => <Au key={lb} u={u} at={0.08 + i * 0.2} sc={0.6}><Call x={x} y={y} icon={ic} label={lb} lit={u > 0.1 + i * 0.2 && u < 0.3 + i * 0.2} /></Au>)}
    </g>
  );
};
export const Assign: React.FC<HP> = ({ t, u }) => (
  <g>
    <Who k="lead" x={110} y={270} s={1.1} talk={u < 0.5} t={t} u={u} />
    <Who k="qa" x={690} y={270} s={1.1} flip t={t} u={u} at={0.15} />
    <Au u={u} at={0.15} dy={30}>
      <Card x={235} y={90} w={330} h={380} r={28}>
        <Chip x={24} y={20} text="Bài thực hành" icon="flag" size={26} />
        {[['search', 'Khám phá'], ['arrow', 'Chọn luồng'], ['play', 'Demo lại']].map(([ic, lb], i) => (
          <Au key={lb} u={u} at={0.3 + i * 0.2} dx={20}>
            <g transform={`translate(24 ${106 + i * 86})`}>
              <circle cx={32} cy={32} r={32} fill={C.soft} /><Ic n={ic} x={16} y={16} size={32} color={C.primary} sw={2.8} />
              <Label x={84} y={34} text={lb} size={28} anchor="start" />
              <rect x={84} y={52} width={150} height={8} rx={4} fill={C.line} />
            </g>
          </Au>
        ))}
      </Card>
    </Au>
  </g>
);

/* ───────── Academy ───────── */
export const AcaProject: React.FC<HP> = ({ t, u }) => (
  <g>
    <Au u={u} at={0.02} dy={30}><Fl t={t} amp={4}><Folder x={210} y={110} w={380} h={270} label="Project" /></Fl></Au>
    <Au u={u} at={0.3} dy={20}><Chip x={400} y={420} mid text="360 Plus QA Academy" icon="book" size={30} fill="#fff" stroke={C.line} /></Au>
    {u > 0.2 && <Cursor x={lerp(640, 470, prog(u, 0.2, 0.6))} y={lerp(470, 280, prog(u, 0.2, 0.6))} tap={prog(u, 0.6, 0.72)} />}
  </g>
);
export const AcaHub: React.FC<HP> = ({ t, u }) => (
  <g>
    <Au u={u} at={0.02} dy={-20}><Chip x={400} y={26} mid text="Knowledge Hub" icon="book" size={32} fill={C.primary} color="#fff" /></Au>
    {[[120, 190, -8], [300, 160, 0], [480, 190, 8]].map(([x, y, r], i) => (
      <Au key={i} u={u} at={0.15 + i * 0.2} dy={40}><Fl t={t} amp={3} ph={i}><Doc x={x} y={y} w={190} h={250} lines={6} r={r} title={['Tính năng A', 'Tính năng B', 'Tính năng C'][i]} /></Fl></Au>
    ))}
    <Au u={u} at={0.75} sc={0.4}><g transform="translate(650 130)"><circle r={44} fill={C.hookKey} /><Ic n="layers" x={-24} y={-24} size={48} color={C.ink} sw={2.6} /></g></Au>
  </g>
);
export const AcaMentor: React.FC<HP> = ({ t, u }) => (
  <g>
    <Au u={u} at={0.02} dx={-30}><Robot x={190} y={270} s={1.35} t={t} talk={u > 0.1} /></Au>
    {[['search', 'Tìm đúng tài liệu', C.primary], ['book', 'Giải thích thuật ngữ', C.gradTo], ['chat', 'Đặt câu hỏi', C.ok]].map(([ic, lb, col], i) => (
      <Au key={lb} u={u} at={0.2 + i * 0.22} dx={40}><Chip x={340} y={90 + i * 120} text={lb} icon={ic} size={26} fill="#fff" color={col} stroke={C.line} /></Au>
    ))}
  </g>
);

/* ───────── prompt typed step by step ───────── */
export const PromptStep: React.FC<HP & { k: number }> = ({ t, u, k }) => {
  const lines = [260, 560, 560, 420];
  return (
    <g>
      <Card x={60} y={26} w={680} h={248} r={32}>
        <Ic n="spark" x={26} y={22} size={40} color={C.gradTo} />
        <Chip x={78} y={20} text="AI QA Mentor" size={24} />
        {lines.map((w, i) => {
          const f = i < k ? 1 : i === k ? prog(u, 0.05, 0.85) : 0;
          return <rect key={i} x={30} y={92 + i * 36} width={w * f} height={14} rx={7} fill={i === k ? C.gradTo : C.line} opacity={i === k ? 0.8 : 1} />;
        })}
        {i0(k, u, t) && <rect x={30 + lines[k] * prog(u, 0.05, 0.85)} y={86} width={4} height={26} fill={C.primary} />}
        <g transform="translate(548 190)"><rect width={116} height={48} rx={24} fill={C.primary} /><Ic n="arrow" x={40} y={11} size={26} color="#fff" sw={3} /></g>
      </Card>
      {k === 0 && <Au u={u} at={0.1} dy={30}><Person x={400} y={400} s={0.8} style="bun" skin={C.skin1} /><Chip x={400} y={512} mid text="Mới tìm hiểu Smartphone" icon="person" size={26} fill="#fff" stroke={C.line} /></Au>}
      {k === 1 && <Au u={u} at={0.1} dy={30}><Win x={259} y={300} s={0.45}><App view="list" hi={1} /></Win><Chip x={400} y={528} mid text="Dùng để làm gì?" icon="question" size={26} fill={C.hookKey} color={C.ink} /></Au>}
      {k === 2 && [['list', 'Danh sách', 170], ['doc', 'Chi tiết', 400], ['edit', 'Quản lý', 630]].map(([ic, lb, x], i) => <Au key={lb as string} u={u} at={0.1 + i * 0.25} sc={0.6}><Call x={x as number} y={390} icon={ic as string} label={lb as string} r={46} /></Au>)}
      {k === 3 && <ChipRow u={u} y={380} items={[['doc', 'Tên tài liệu'], ['link', 'Mục cần đọc'], ['check', 'Điều kiện']]} size={26} />}
    </g>
  );
};
const i0 = (k: number, u: number, t: number) => prog(u, 0.05, 0.85) < 1 && Math.floor(t / 10) % 2 === 0;

/* ───────── five questions around one screen ───────── */
export const FiveQ: React.FC<HP> = ({ t, u }) => {
  const P: [number, number][] = [[110, 150], [270, 60], [530, 60], [690, 150], [400, 545]];
  const cols = [C.primary, C.gradTo, C.ok, C.warn, C.coral];
  return (
    <g>
      <Lap t={t} s={0.55} view="list" hi={1} />
      {P.map(([x, y], i) => (
        <Au key={i} u={u} at={0.08 + i * 0.16} sc={0.5}>
          {dash([x, y], [400, 300], C.line)}
          <circle cx={x} cy={y + 5} r={46} fill="rgba(31,36,41,0.10)" />
          <circle cx={x} cy={y} r={46} fill={cols[i]} />
          <text x={x} y={y + 1} textAnchor="middle" dominantBaseline="central" fontSize={42} fontWeight={800} fill="#fff">{i + 1}</text>
          <Ic n="question" x={x + 22} y={y - 62} size={32} color={cols[i]} sw={3.4} />
        </Au>
      ))}
    </g>
  );
};

/* ───────── laptop views with a story ───────── */
// Cursor path inside the app: from (x0,y0) to (x1,y1) between a..b, tapping at b..b+0.08.
const cur = (u: number, a: number, b: number, x0: number, y0: number, x1: number, y1: number) => (u < a ? null : { x: lerp(x0, x1, prog(u, a, b)), y: lerp(y0, y1, prog(u, a, b)), tap: prog(u, b, b + 0.1) });

export const LapList: React.FC<HP & { chips?: [string, string][]; zoom?: boolean }> = ({ t, u, chips }) => (
  <g>
    <Lap t={t} y={90} view="list" hi={u > 0.5 ? 1 : -1} cur={cur(u, 0.15, 0.55, 520, 260, 300, 205)} showId={u > 0.5} />
    {chips && <ChipRow u={u} y={540} items={chips} size={26} />}
  </g>
);
export const LapOpen: React.FC<HP> = ({ t, u }) => {
  const open = u > 0.45;
  return (
    <g>
      <Lap t={t} y={90} view={open ? 'detail' : 'list'} hi={1} showId cur={open ? null : cur(u, 0.1, 0.4, 500, 250, 300, 215)} hiId={open && u > 0.7} />
      <Au u={u} at={0.5} dy={-14}><Chip x={400} y={30} mid text="Mở chi tiết" icon="eye" size={30} fill={C.primary} color="#fff" /></Au>
    </g>
  );
};
export const LapMenu: React.FC<HP> = ({ t, u }) => (
  <g>
    <Lap t={t} y={90} view="menu" hi={1} cur={cur(u, 0.2, 0.6, 520, 120, 520, 330)} />
    <Au u={u} at={0.3} dy={-14}><Chip x={400} y={28} mid text="Cần quyền riêng" icon="lock" size={30} fill={C.warnBg} color={C.warn} /></Au>
  </g>
);
export const LapEdit: React.FC<HP & { step: 'before' | 'edit' | 'saved' | 'reopen' | 'restore' }> = ({ t, u, step }) => {
  const val = step === 'before' ? 'Giá trị A' : step === 'restore' ? (u > 0.5 ? 'Giá trị A' : 'Giá trị B') : 'Giá trị B';
  const changed = step === 'edit' || step === 'saved' || step === 'reopen' || (step === 'restore' && u <= 0.5);
  return (
    <g>
      <Lap t={t} y={90} view="detail" showId hiId={step === 'before'} value={val} changed={changed} saved={step === 'saved' && u > 0.5} cur={step === 'edit' ? cur(u, 0.15, 0.6, 540, 120, 150, 322) : null} />
      <Au u={u} at={0.05} dy={-14}>
        <Chip x={400} y={28} mid text={{ before: 'Ghi giá trị ban đầu', edit: 'Thực hiện thao tác', saved: 'Lưu thay đổi', reopen: 'Mở lại để kiểm tra', restore: 'Hoàn nguyên dữ liệu' }[step]} icon={{ before: 'doc', edit: 'edit', saved: 'save', reopen: 'eye', restore: 'loop' }[step]} size={28} fill={step === 'reopen' ? C.ok : C.primary} color="#fff" />
      </Au>
      {step === 'reopen' && <Au u={u} at={0.5} sc={0.4}><Badge2 x={640} y={120} r={34} /></Au>}
    </g>
  );
};
export const Notes: React.FC<HP & { title: string; rows: [string, string, string?][] }> = ({ u, title, rows }) => <g><Note u={u} x={150} y={40} w={500} title={title} rows={rows} /></g>;

/* ───────── two windows side by side ───────── */
export const Pair2: React.FC<HP & {
  left: AppProps; right: AppProps; capL?: string; capR?: string; mid?: { icon: string; color: string; fill: string; at?: number; text?: string };
  idL?: string; idR?: string; idAt?: number; scan?: boolean; ring?: boolean; badgeL?: string; badgeR?: string; sy?: number;
}> = ({ t, u, pz = 0, left, right, capL, capR, mid, idL, idR, idAt = 0.3, scan, ring, badgeL, badgeR, sy = 90 }) => {
  const s = 0.56;
  const sweep = prog(u, 0.2, 0.8);
  const mx = lerp(180, 600, sweep);
  return (
    <g>
      <Au u={u} at={0.02} dx={-30}><Fl t={t} amp={3}><Win x={20} y={sy} s={s} r={-1.5} label={capL}><App {...left} /></Win></Fl></Au>
      <Au u={u} at={0.1} dx={30}><Fl t={t} amp={3} ph={2}><Win x={800 - winW(s) - 20} y={sy} s={s} r={1.5} label={capR}><App {...right} /></Win></Fl></Au>
      {mid && <Au u={u} at={mid.at ?? 0.4} sc={0.4}><g transform={`translate(400 ${sy + winH(s) / 2})`}><circle r={40} fill={mid.fill} stroke={mid.color} strokeWidth={4} /><Ic n={mid.icon} x={-20} y={-20} size={40} color={mid.color} sw={3.2} /></g></Au>}
      {idL && u > idAt && <Au u={u} at={idAt} dy={14}><Chip x={20 + winW(s) / 2} y={sy + winH(s) + 52} mid text={idL} size={30} fill={C.hookKey} color={C.ink} stroke={C.warn} /></Au>}
      {idR && u > idAt + 0.15 && <Au u={u} at={idAt + 0.15} dy={14}><Chip x={800 - winW(s) / 2 - 20} y={sy + winH(s) + 52} mid text={idR} size={30} fill={C.hookKey} color={C.ink} stroke={C.warn} /></Au>}
      {scan && u > 0.2 && u < 0.85 && <g transform={`translate(${mx - 30} ${sy + 60})`}><Magnifier x={0} y={0} s={0.85} r={-8} /></g>}
      {ring && pz > 0 && <Ap t={pz * 100} d={0} k={4}><Ring x={400} y={sy + winH(s) + 150} u={1 - pz} text={String(Math.max(1, Math.ceil((1 - pz) * 3)))} r={36} /></Ap>}
      {badgeL && <Au u={u} at={0.45} sc={0.4}><Badge x={winW(s) - 30} y={sy + 10} n={badgeL} r={26} fill={badgeL === 'x' ? C.coral : C.ok} /></Au>}
      {badgeR && <Au u={u} at={0.6} sc={0.4}><Badge x={800 - 26} y={sy + 10} n={badgeR} r={26} fill={badgeR === 'x' ? C.coral : C.ok} /></Au>}
    </g>
  );
};
export const D = (id: string, o: AppProps = {}): AppProps => ({ view: 'detail', id, name: 'Smartphone', fields: 2, hiId: true, ...o });

/* ───────── doc ↔ screen ───────── */
export const DocLap: React.FC<HP & { rows?: [string, string][]; app?: AppProps }> = ({ t, u, app = { view: 'list', hi: 1 }, rows = [['target', 'Mục đích'], ['pin', 'Ở đâu'], ['lock', 'Điều kiện']] }) => (
  <g>
    <Au u={u} at={0.02} dx={-30}><Doc x={10} y={80} w={230} h={400} lines={10} hi={[1, 2, 5, 6, 8]} title="Tài liệu" /></Au>
    <Au u={u} at={0.1} dx={30}><Fl t={t} amp={3}><Win x={400} y={100} s={0.62}><App {...app} /></Win></Fl></Au>
    {rows.map(([ic, lb], i) => {
      const y = 170 + i * 120;
      return (
        <Au key={lb} u={u} at={0.3 + i * 0.2}>
          {dash([240, y], [392, 180 + i * 90])}
          <g transform={`translate(316 ${(y + 180 + i * 90) / 2})`}><circle r={32} fill="#fff" stroke={C.gradTo} strokeWidth={3} /><Ic n={ic} x={-18} y={-18} size={36} /></g>
        </Au>
      );
    })}
    <Au u={u} at={0.6}><ChipRow u={1} y={510} items={rows.map(([ic, lb]) => [ic, lb] as [string, string])} size={24} seq={false} /></Au>
  </g>
);

/* ───────── people with a question / hand-off ───────── */
export const AskCard: React.FC<HP & { who: 'lead' | 'pm' | 'qa'; icon: string; text: string; min?: number; color?: string }> = ({ t, u, who, icon, text, min, color = C.primary }) => (
  <g>
    <Who k={who} x={150} y={270} s={1.3} talk t={t} u={u} />
    <Who k="qa" x={680} y={400} s={0.9} flip t={t} u={u} at={0.3} />
    <Au u={u} at={0.15} dx={-30}>
      <Bubble x={270} y={70} w={490} h={170} tail="l" fill={C.soft} stroke={C.gradTo}>
        <circle cx={80} cy={85} r={46} fill="#fff" stroke={color} strokeWidth={4} /><Ic n={icon} x={52} y={57} size={56} color={color} sw={2.8} />
        <text x={150} y={86} dominantBaseline="central" fontSize={32} fontWeight={800} fill={C.ink} letterSpacing="-0.02em">{text}</text>
      </Bubble>
    </Au>
    {min && <Au u={u} at={0.05}><Ring x={440} y={450} u={u} text={`${min}'`} r={44} /></Au>}
  </g>
);
export const Hand: React.FC<HP & { from: 'lead' | 'pm'; icon: string; text: string }> = ({ t, u, from, icon, text }) => {
  const m = prog(u, 0.3, 0.75);
  return (
    <g>
      <Who k={from} x={120} y={270} s={1.15} talk={u < 0.5} t={t} u={u} />
      <Who k="qa" x={680} y={270} s={1.15} flip t={t} u={u} at={0.1} />
      <Au u={u} at={0.15}>
        <g transform={`translate(${lerp(230, 410, m)} ${lerp(260, 250, m) - Math.sin(m * Math.PI) * 30}) rotate(${(1 - m) * -6})`}>
          <rect y={8} width={170} height={190} rx={24} fill="rgba(31,36,41,0.14)" />
          <rect width={170} height={190} rx={24} fill="#fff" stroke={C.gradTo} strokeWidth={4} />
          <circle cx={85} cy={62} r={40} fill={C.soft} /><Ic n={icon} x={57} y={34} size={56} color={C.primary} sw={2.6} />
          <Label x={85} y={150} text={text} size={26} />
        </g>
      </Au>
      {m > 0.95 && <Au u={u} at={0.8} sc={0.4}><Badge2 x={560} y={110} r={32} /></Au>}
    </g>
  );
};
export const Choose: React.FC<HP & { items: [string, string][]; pick: number; title?: string }> = ({ t, u, items, pick, title }) => (
  <g>
    {title && <Au u={u} at={0.02}><Chip x={400} y={24} mid text={title} icon="flag" size={30} fill={C.primary} color="#fff" /></Au>}
    {items.map(([ic, lb], i) => {
      const x = 80 + i * 220;
      const on = i === pick && u > 0.5;
      return (
        <Au key={lb} u={u} at={0.1 + i * 0.12} dy={30}>
          <g transform={`translate(${x} ${on ? 150 : 190})`}>
            <rect y={8} width={200} height={250} rx={28} fill="rgba(31,36,41,0.12)" />
            <rect width={200} height={250} rx={28} fill={on ? C.okBg : '#fff'} stroke={on ? C.ok : C.line} strokeWidth={on ? 5 : 3} />
            <circle cx={100} cy={84} r={48} fill={on ? '#fff' : C.soft} /><Ic n={ic} x={70} y={54} size={60} color={on ? C.ok : C.primary} sw={2.6} />
            <Label x={100} y={190} text={lb} size={27} />
            {on && <Badge2 x={176} y={28} r={22} />}
          </g>
        </Au>
      );
    })}
  </g>
);

/* ───────── evidence / results ───────── */
export const Thumbs: React.FC<HP & { match?: boolean; unsure?: boolean }> = ({ t, u, match, unsure }) => (
  <g>
    <Au u={u} at={0.05} dx={-30}><Win x={6} y={80} s={0.6} r={-1.5} label="Chi tiết"><App {...D('ID 4F2A', { value: 'Giá trị B', changed: true })} /></Win><Ic n="camera" x={30} y={60} size={50} color={C.primary} fill="#fff" sw={2.4} /></Au>
    <Au u={u} at={0.3} dx={30}><Win x={422} y={80} s={0.6} r={1.5} label="Danh sách"><App view="list" hi={1} showId /></Win><Ic n="camera" x={760} y={60} size={50} color={C.primary} fill="#fff" sw={2.4} /></Au>
    {unsure && <Au u={u} at={0.5} sc={0.4}><g transform="translate(400 210)"><circle r={42} fill={C.warnBg} stroke={C.warn} strokeWidth={4} /><Ic n="question" x={-22} y={-22} size={44} color={C.warn} sw={3.2} /></g></Au>}
    {unsure && <Au u={u} at={0.7} dy={20}><Chip x={400} y={470} mid text="Cùng thiết bị hay không?" icon="question" size={28} fill={C.warnBg} color={C.warn} /></Au>}
    {match && <Au u={u} at={0.6} sc={0.4}><g transform="translate(400 210)"><circle r={42} fill={C.hookKey} /><Ic n="link" x={-22} y={-22} size={44} color={C.ink} sw={2.8} /></g></Au>}
    {match && <Au u={u} at={0.75} dy={20}><Chip x={400} y={470} mid text="Cùng một thiết bị" icon="check" size={30} fill={C.okBg} color={C.ok} /></Au>}
  </g>
);
export const Lanes: React.FC<HP> = ({ t, u }) => {
  const m = prog(u, 0.2, 0.9);
  return (
    <g>
      <Au u={u} at={0.02}><g transform="translate(40 90)"><rect width={720} height={170} rx={28} fill={C.coralBg} /><Chip x={24} y={18} text="Phần bị chặn" icon="stop" size={24} fill="#fff" color={C.coral} />
        <g transform="translate(560 40)"><Ic n="stop" size={86} color="#fff" fill={C.coral} sw={2} /><Ic n="x" x={27} y={27} size={32} color="#fff" sw={3.6} /></g>
        <rect x={24} y={104} width={470} height={22} rx={11} fill="#fff" /><rect x={24} y={104} width={150} height={22} rx={11} fill={C.coral} /></g></Au>
      <Au u={u} at={0.2}><g transform="translate(40 300)"><rect width={720} height={170} rx={28} fill={C.okBg} /><Chip x={24} y={18} text="Phần độc lập" icon="arrow" size={24} fill="#fff" color={C.ok} />
        <rect x={24} y={104} width={470} height={22} rx={11} fill="#fff" /><rect x={24} y={104} width={470 * m} height={22} rx={11} fill={C.ok} />
        <g transform={`translate(${24 + 470 * m + 10} 76)`}><Fl t={t} amp={3}><Person x={26} y={20} s={0.34} style="bun" mouth="open" /></Fl></g></g></Au>
    </g>
  );
};
export const Gauge: React.FC<HP> = ({ t, u }) => {
  const p = prog(u, 0.15, 0.8) * (25 / 30);
  const a0 = Math.PI;
  const R = 200;
  const pt = (k: number) => [400 + R * Math.cos(a0 + Math.PI * k), 360 + R * Math.sin(a0 + Math.PI * k)];
  const [x1, y1] = pt(0);
  const [x2, y2] = pt(p);
  const [x3, y3] = pt(1);
  const [tx, ty] = pt(25 / 30);
  return (
    <g>
      <path d={`M${x1} ${y1} A${R} ${R} 0 0 1 ${x3} ${y3}`} fill="none" stroke={C.line} strokeWidth={46} strokeLinecap="round" />
      <path d={`M${x1} ${y1} A${R} ${R} 0 0 1 ${x2} ${y2}`} fill="none" stroke={C.ok} strokeWidth={46} strokeLinecap="round" />
      <circle cx={tx} cy={ty} r={8} fill={C.ink} />
      <text x={400} y={340} textAnchor="middle" dominantBaseline="central" fontSize={92} fontWeight={800} fill={C.ink} letterSpacing="-0.03em">{Math.round(prog(u, 0.15, 0.8) * 25)}<tspan fontSize={50} fill={C.sub}> / 30</tspan></text>
      <Au u={u} at={0.6} dy={20}><Chip x={400} y={420} mid text="Mốc 25 trên 30" icon="target" size={30} fill={C.okBg} color={C.ok} /></Au>
    </g>
  );
};
export const Balance: React.FC<HP> = ({ t, u }) => {
  const tilt = lerp(0, -8, prog(u, 0.3, 0.7));
  const ang = (tilt * Math.PI) / 180;
  const L = 270;
  const l = { ex: 400 - L * Math.cos(ang), ey: 150 - L * Math.sin(ang) };
  const r = { ex: 400 + L * Math.cos(ang), ey: 150 + L * Math.sin(ang) };
  const Pan: React.FC<{ ex: number; ey: number; children?: React.ReactNode }> = ({ ex, ey, children }) => (
    <g>
      <path d={`M${ex} ${ey} L${ex - 90} ${ey + 150} M${ex} ${ey} L${ex + 90} ${ey + 150}`} stroke={C.navy2} strokeWidth={5} strokeLinecap="round" />
      <path d={`M${ex - 110} ${ey + 150} H${ex + 110} Q${ex + 90} ${ey + 196} ${ex} ${ey + 196} Q${ex - 90} ${ey + 196} ${ex - 110} ${ey + 150}z`} fill={C.primary} />
      <circle cx={ex} cy={ey} r={9} fill={C.navy2} />
      <g transform={`translate(${ex} ${ey + 108})`}>{children}</g>
    </g>
  );
  return (
    <g>
      <path d="M400 150 V470 M300 480 H500" stroke={C.navy2} strokeWidth={14} strokeLinecap="round" />
      <path d={`M${l.ex} ${l.ey} L${r.ex} ${r.ey}`} stroke={C.navy2} strokeWidth={14} strokeLinecap="round" />
      <circle cx={400} cy={150} r={16} fill={C.hookKey} stroke={C.navy2} strokeWidth={5} />
      <Pan ex={l.ex} ey={l.ey}>
        {['doc', 'camera', 'list'].map((ic, i) => <g key={ic} transform={`translate(${(i - 1) * 72} 0)`}><circle r={32} fill="#fff" stroke={C.line} strokeWidth={3} /><Ic n={ic} x={-17} y={-17} size={34} /></g>)}
      </Pan>
      <Pan ex={r.ex} ey={r.ey}><circle r={40} fill={C.ok} /><Ic n="check" x={-23} y={-23} size={46} color="#fff" sw={3.6} /></Pan>
      <Au u={u} at={0.5}><Chip x={400} y={522} mid text="Công việc và evidence cả kỳ" size={26} fill="#fff" stroke={C.line} /></Au>
    </g>
  );
};
export const TimeBar: React.FC<HP> = ({ t, u }) => {
  const segs: [number, string, string, string][] = [[10, 'QA mới', C.primary, 'person'], [15, 'QA Lead', C.warn, 'users'], [10, 'PM', C.ok, 'bell']];
  let x = 40;
  return (
    <g>
      <Au u={u} at={0.02}><Chip x={400} y={30} mid text="Buổi review 35 phút" icon="clock" size={32} fill="#fff" stroke={C.line} /></Au>
      {segs.map(([m, who, col, ic], i) => {
        const w = (720 * m) / 35;
        const g = prog(u, 0.15 + i * 0.22, 0.4 + i * 0.22);
        const el = (
          <g key={who} transform={`translate(${x} 200)`}>
            <rect y={8} width={w * g - 6} height={130} rx={26} fill="rgba(31,36,41,0.10)" />
            <rect width={Math.max(0, w * g - 6)} height={130} rx={26} fill={col} />
            {g > 0.9 && <><text x={(w - 6) / 2} y={62} textAnchor="middle" dominantBaseline="central" fontSize={46} fontWeight={800} fill="#fff">{m}'</text><Ic n={ic} x={(w - 6) / 2 - 17} y={90} size={34} color="#fff" sw={2.8} /></>}
          </g>
        );
        x += w;
        return el;
      })}
      <Au u={u} at={0.7}><g><Label x={40 + (720 * 5) / 35} y={380} text="Tóm tắt" size={26} /><Label x={40 + (720 * 17.5) / 35} y={380} text="QA Lead hỏi" size={26} /><Label x={40 + (720 * 30) / 35} y={380} text="PM hỏi" size={26} /></g></Au>
    </g>
  );
};
export const Envelope: React.FC<HP> = ({ t, u }) => (
  <g>
    <Au u={u} at={0.02} dy={20}><Who k="lead" x={110} y={250} s={1.05} t={t} u={u} /></Au>
    <Au u={u} at={0.1} dy={20}><Who k="qa" x={690} y={250} s={1.05} flip t={t} u={u} at={0.1} /></Au>
    <Au u={u} at={0.15} dy={20}>
      <g transform={`translate(${lerp(250, 290, prog(u, 0.2, 0.7))} 120)`}>
        <rect y={8} width={240} height={160} rx={20} fill="rgba(31,36,41,0.12)" />
        <rect width={240} height={160} rx={20} fill="#fff" stroke={C.line} strokeWidth={3} />
        <path d="M6 14 L120 100 L234 14" fill="none" stroke={C.gradTo} strokeWidth={5} strokeLinejoin="round" />
      </g>
    </Au>
    <ChipRow u={u} y={455} items={[['doc', 'Nội dung'], ['check', 'Tiêu chí'], ['clock', 'Thời lượng']]} size={27} from={0.3} />
  </g>
);
export const Restore: React.FC<HP> = ({ t, u }) => (
  <g>
    <Au u={u} at={0.05} dx={-20}><g transform="translate(110 160)"><rect y={8} width={230} height={150} rx={26} fill="rgba(31,36,41,0.10)" /><rect width={230} height={150} rx={26} fill={C.okBg} stroke={C.ok} strokeWidth={4} /><Label x={115} y={52} text="Giá trị B" size={34} color={C.ok} /><Label x={115} y={108} text="đã thao tác" size={24} color={C.sub} /></g></Au>
    <Au u={u} at={0.4} sc={0.5}><g transform={`translate(400 235) rotate(${-t * 4})`}><circle r={52} fill={C.hookKey} /><Ic n="loop" x={-28} y={-28} size={56} color={C.ink} sw={2.8} /></g></Au>
    <Au u={u} at={0.6} dx={20}><g transform="translate(460 160)"><rect y={8} width={230} height={150} rx={26} fill="rgba(31,36,41,0.10)" /><rect width={230} height={150} rx={26} fill="#fff" stroke={C.line} strokeWidth={4} /><Label x={115} y={52} text="Giá trị A" size={34} color={C.primary} /><Label x={115} y={108} text="ban đầu" size={24} color={C.sub} /></g></Au>
    <Au u={u} at={0.75} dy={20}><Chip x={400} y={400} mid text="Kiểm tra lại sau khi hoàn nguyên" icon="check" size={26} fill={C.okBg} color={C.ok} /></Au>
  </g>
);
export const Ramp: React.FC<HP> = ({ t, u }) => (
  <g>
    <Au u={u} at={0.02} dx={-30}><Win x={20} y={200} s={0.5}><App view="list" hi={1} /></Win><Label x={160} y={470} text="Khám phá" size={30} /></Au>
    <Au u={u} at={0.35}><path d="M340 300 H450" stroke={C.gradTo} strokeWidth={8} strokeLinecap="round" /><path d="M432 280 L458 300 L432 320" fill="none" stroke={C.gradTo} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" /></Au>
    <Au u={u} at={0.55} dx={30}>
      <Card x={480} y={130} w={290} h={300} r={28}>
        <Chip x={20} y={18} text="Task thực tế" icon="flag" size={24} fill={C.warnBg} color={C.warn} />
        <Bars x={24} y={96} w={240} n={3} gap={24} h={11} />
        <rect x={24} y={190} width={242} height={14} rx={7} fill={C.line} /><rect x={24} y={190} width={242 * prog(u, 0.6, 1)} height={14} rx={7} fill={C.ok} />
        <Badge x={236} y={256} n="check" r={26} />
      </Card>
    </Au>
  </g>
);
export const Calendar: React.FC<HP & { text: string; icon?: string; title?: string }> = ({ t, u, text, icon = 'laptop', title = 'Ngày mai' }) => (
  <g>
    <Au u={u} at={0.02} dy={30}>
      <Card x={90} y={100} w={290} h={330} r={30}>
        <path d="M0 30 Q0 0 30 0 H260 Q290 0 290 30 V84 H0z" fill={C.primary} />
        <Label x={145} y={58} text={title} size={34} color="#fff" />
        {Array.from({ length: 3 }, (_, i) => <g key={i} transform={`translate(30 ${120 + i * 66})`}><circle cx={18} cy={18} r={18} fill={i === 0 ? C.okBg : C.soft} /><Bars x={52} y={8} w={180} n={1} h={11} /></g>)}
        <Ic n="star" x={220} y={270} size={44} color={C.warn} fill={C.hookKey} sw={2.2} />
      </Card>
    </Au>
    <Au u={u} at={0.4}><path d="M400 265 H470" stroke={C.gradTo} strokeWidth={8} strokeLinecap="round" /><path d="M452 245 L478 265 L452 285" fill="none" stroke={C.gradTo} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" /></Au>
    <Au u={u} at={0.55} dx={30}><Call x={620} y={250} icon={icon} r={70} lit color={C.primary} /><Label x={620} y={390} text={text} size={28} /></Au>
  </g>
);
export const Plan: React.FC<HP> = ({ t, u }) => (
  <g>
    <Who k="lead" x={130} y={260} s={1.1} talk t={t} u={u} />
    <Au u={u} at={0.1} dx={30}>
      <Card x={290} y={50} w={470} h={440} r={30}>
        <Chip x={24} y={20} text="Task nhỏ của mình" icon="flag" size={26} />
        {[['doc', 'Tóm tắt yêu cầu'], ['db', 'Chuẩn bị dữ liệu'], ['shield', 'Ưu tiên theo rủi ro'], ['cal', 'Hẹn mốc review']].map(([ic, lb], i) => (
          <Au key={lb} u={u} at={0.2 + i * 0.17} dx={20}>
            <g transform={`translate(24 ${100 + i * 84})`}>
              <circle cx={30} cy={30} r={30} fill={C.soft} /><Ic n={ic} x={14} y={14} size={32} color={C.primary} sw={2.8} />
              <Label x={78} y={32} text={lb} size={27} anchor="start" />
              {u > 0.3 + i * 0.17 && <Badge2 x={410} y={30} r={20} />}
            </g>
          </Au>
        ))}
      </Card>
    </Au>
  </g>
);
export const Update: React.FC<HP> = ({ t, u }) => (
  <g>
    <Au u={u} at={0.02}><Win x={60} y={90} s={0.5}><App view="list" hi={1} /></Win></Au>
    <Au u={u} at={0.3} dy={20}>
      <Card x={420} y={90} w={330} h={270} r={28}>
        <Chip x={20} y={18} text="Tiến độ" icon="chart" size={24} />
        <g transform="translate(26 96)"><rect width={278} height={18} rx={9} fill={C.line} /><rect width={278 * prog(u, 0.4, 0.8)} height={18} rx={9} fill={C.ok} /></g>
        <Bars x={26} y={150} w={270} n={3} gap={24} h={11} />
      </Card>
    </Au>
    <Au u={u} at={0.65} sc={0.4}><g transform="translate(700 90) rotate(14)"><circle r={44} fill={C.hookKey} /><Ic n="bell" x={-24} y={-24} size={48} color={C.ink} sw={2.6} /></g></Au>
    <Au u={u} at={0.7} dy={20}><Chip x={400} y={440} mid text="Báo sớm khi thiếu điều kiện" icon="bell" size={27} fill={C.warnBg} color={C.warn} /></Au>
  </g>
);

export { Ladybug, Sheet, Ap, Cursor, Badge, Folder, Chain, Bubble, Card, tw };
