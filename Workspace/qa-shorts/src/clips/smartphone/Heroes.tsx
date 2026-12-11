import React from 'react';
import { C, Ap, Fl, At, Ic, Card, Bars, Pill, Label, Bubble, Badge, Person, Robot, Phone, ListScreen, DetailScreen, Cursor, Doc, Folder, Sheet, Magnifier, prog } from './art';

export type HP = { t: number; u: number; pz?: number };
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
// Appear when the scene has played `at` (0..1) of its narration.
const Au: React.FC<{ u: number; at: number; dx?: number; dy?: number; sc?: number; children?: React.ReactNode }> = ({ u, at, dx, dy, sc, children }) => (
  <Ap t={u * 100} d={at * 100} k={3} dx={dx} dy={dy} sc={sc}>{children}</Ap>
);

const Callout: React.FC<{ x: number; y: number; icon: string; label: string; lit?: boolean; color?: string }> = ({ x, y, icon, label, lit, color = C.primary }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={48} cy={4} fill="rgba(31,36,41,0.10)" />
    <circle r={48} fill={lit ? color : '#fff'} stroke={lit ? color : C.line} strokeWidth={3} />
    <Ic n={icon} x={-23} y={-23} size={46} color={lit ? '#fff' : color} sw={2.6} />
    <Label x={0} y={92} text={label} size={27} />
  </g>
);

/* ───────── phone list → detail, and the edit/save/reopen flow ───────── */
export const Tour: React.FC<HP & { mode?: 'tour' | 'edit'; labels?: string[] }> = ({ t, u, mode = 'tour', labels = ['Danh sách', 'Chi tiết', 'Thao tác'] }) => {
  if (mode === 'edit') {
    const changed = u > 0.3;
    const saved = u > 0.56;
    const reopened = u > 0.78;
    return (
      <g>
        <Fl t={t} amp={4}>
          <Phone x={270} y={30} w={260} h={540}>
            <DetailScreen w={240} h={520} value={changed ? 'Giá trị B' : 'Giá trị A'} changed={changed} saved={saved} hiId />
          </Phone>
        </Fl>
        {changed && !saved && <Cursor x={lerp(470, 400, prog(u, 0.3, 0.5))} y={lerp(300, 505, prog(u, 0.3, 0.5))} tap={prog(u, 0.5, 0.56)} />}
        <Callout x={110} y={150} icon="doc" label="Ghi ban đầu" lit={u < 0.3} />
        <Callout x={110} y={380} icon="edit" label="Thao tác" lit={u >= 0.3 && u < 0.7} />
        <Callout x={690} y={265} icon="eye" label="Mở lại" lit={u >= 0.7} color={C.ok} />
        {reopened && <Ap t={t} d={0} sc={0.6}><Badge x={520} y={90} n="check" r={34} /></Ap>}
      </g>
    );
  }
  const slide = prog(u, 0.42, 0.52);
  const mv = prog(u, 0.08, 0.34);
  return (
    <g>
      <Fl t={t} amp={4}>
        <Phone x={270} y={30} w={260} h={540}>
          <g transform={`translate(${-slide * 240} 0)`}><ListScreen w={240} h={520} hi={u > 0.3 ? 1 : -1} rows={6} /></g>
          <g transform={`translate(${(1 - slide) * 240} 0)`}><DetailScreen w={240} h={520} /></g>
        </Phone>
      </Fl>
      {slide < 0.05 && <Cursor x={lerp(560, 410, mv)} y={lerp(500, 296, mv)} tap={prog(u, 0.36, 0.46)} />}
      <Au u={u} at={0.05} dx={-30}><Callout x={110} y={150} icon="search" label={labels[0]} lit={u < 0.45} /></Au>
      <Au u={u} at={0.5} dx={30}><Callout x={690} y={265} icon="doc" label={labels[1]} lit={u >= 0.5 && u < 0.8} /></Au>
      <Au u={u} at={0.72} dx={-30}><Callout x={110} y={400} icon="edit" label={labels[2]} lit={u >= 0.8} /></Au>
    </g>
  );
};

/* ───────── first task: QA at the desk ───────── */
export const Desk: React.FC<HP> = ({ t, u }) => (
  <g>
    <rect x={40} y={470} width={720} height={26} rx={13} fill={C.sky} />
    <Fl t={t} amp={3}><Person x={300} y={260} s={1.5} style="bun" skin={C.skin2} hair={C.hair2} mouth={u > 0.5 ? 'open' : 'smile'} /></Fl>
    <g>
      <rect x={196} y={350} width={208} height={128} rx={14} fill={C.navy2} />
      <rect x={204} y={358} width={192} height={112} rx={8} fill={C.gradTo} opacity={0.25} />
      <Ic n="spark" x={278} y={388} size={44} color="#fff" sw={2.6} />
      <rect x={168} y={474} width={264} height={12} rx={6} fill="#C9CFE0" />
    </g>
    <Au u={u} at={0.1} dx={40}>
      <Phone x={520} y={170} w={170} h={330} r={6}>
        <ListScreen w={150} h={310} hi={u > 0.6 ? 1 : -1} rows={3} />
      </Phone>
    </Au>
    <Au u={u} at={0.3} dy={-20}><Bubble x={470} y={30} w={230} h={92} tail="b"><Ic n="person" x={20} y={26} size={40} color={C.primary} /><Label x={138} y={64} text="Tài khoản QA" size={26} /></Bubble></Au>
    <Au u={u} at={0.5} dy={-20}><Pill x={60} y={70} text="Môi trường QA" fill={C.okBg} color={C.ok} size={26} /></Au>
    <Au u={u} at={0.7} dy={-20}><Pill x={90} y={140} text="Thiết bị mẫu" fill={C.warnBg} color={C.warn} size={26} /></Au>
  </g>
);

/* ───────── people scenes ───────── */
const LOOK = {
  qa: { skin: C.skin1, hair: C.hair1, shirt: C.primary, style: 'bun' as const },
  pm: { skin: C.skin2, hair: C.hair2, shirt: C.ok, style: 'long' as const },
  lead: { skin: C.skin3, hair: C.hair1, shirt: C.warn, style: 'short' as const, tie: true },
};
const ROLE = { qa: 'QA mới', pm: 'PM', lead: 'QA Lead' };
const Who: React.FC<{ k: 'qa' | 'pm' | 'lead'; x: number; y: number; s?: number; flip?: boolean; say?: string; talk?: boolean; t: number; u: number; at?: number }> = ({
  k, x, y, s = 1.2, flip, say, talk, t, u, at = 0.05,
}) => (
  <Au u={u} at={at} dy={24}>
    <Fl t={t} amp={3} ph={x}>
      <Person x={x} y={y} s={s} flip={flip} mouth={talk ? (Math.floor(t / 7) % 2 ? 'open' : 'smile') : 'smile'} {...LOOK[k]} />
    </Fl>
    <Pill x={x - 44} y={y + 138 * s - 8} text={ROLE[k]} fill="#fff" color={LOOK[k].shirt} size={22} w={88 + (k === 'lead' ? 24 : 0)} />
    {say && (
      <g transform={`translate(${x + (flip ? -150 : 40)} ${y - 118 * s})`}>
        <Bubble x={0} y={0} w={92} h={70} tail={flip ? 'r' : 'l'}><Ic n={say} x={26} y={15} size={40} color={C.primary} /></Bubble>
      </g>
    )}
  </Au>
);
const Timer: React.FC<{ x: number; y: number; min: number; u: number }> = ({ x, y, min, u }) => {
  const R = 50;
  const Cc = 2 * Math.PI * R;
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={62} fill="#fff" stroke={C.line} strokeWidth={3} />
      <circle r={R} fill="none" stroke={C.line} strokeWidth={10} />
      <circle r={R} fill="none" stroke={C.gradTo} strokeWidth={10} strokeLinecap="round" strokeDasharray={Cc} strokeDashoffset={Cc * (1 - u)} transform="rotate(-90)" />
      <text y={9} textAnchor="middle" fontSize={26} fontWeight={800} fill={C.ink}>{min}'</text>
    </g>
  );
};
const MiniScreen: React.FC<{ x: number; y: number; w?: number; h?: number; hi?: number; u?: number }> = ({ x, y, w = 280, h = 200, hi = 1, u = 1 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect y={8} width={w} height={h} rx={18} fill="rgba(31,36,41,0.10)" />
    <rect width={w} height={h} rx={18} fill={C.navy2} />
    <rect x={8} y={8} width={w - 16} height={h - 16} rx={12} fill="#fff" />
    {[0, 1, 2].map((i) => (
      <g key={i} transform={`translate(22 ${24 + i * 54})`}>
        <rect width={w - 44} height={42} rx={12} fill={i === hi ? C.soft : '#fff'} stroke={i === hi ? C.gradTo : C.line} strokeWidth={2.5} />
        <rect x={10} y={8} width={26} height={26} rx={8} fill={i === hi ? C.primary : C.soft} />
        <rect x={48} y={11} width={90 + i * 14} height={8} rx={4} fill={C.line} />
        <rect x={48} y={25} width={60} height={7} rx={3.5} fill={C.line} />
      </g>
    ))}
    {u > 0.5 && <Ic n="check" x={w - 70} y={64} size={26} color={C.ok} sw={3.4} />}
  </g>
);

export type MeetV = 'tag' | 'pm' | 'check' | 'demo' | 'feedback' | 'priority' | 'final' | 'present' | 'lead' | 'pmq' | 'verdict' | 'follow';
export const Meet: React.FC<HP & { v: MeetV }> = ({ t, u, v }) => {
  const talk = Math.floor(u * 6) % 2 === 0;
  if (v === 'pm')
    return (
      <g>
        <Au u={u} at={0.1} dy={30}>
          <Card x={270} y={110} w={260} h={250} r={22}>
            <Pill x={20} y={16} text="Dự án" fill={C.soft} size={20} />
            {[0, 1, 2].map((c) => (
              <g key={c} transform={`translate(${16 + c * 82} 76)`}>
                <rect width={72} height={150} rx={12} fill={C.soft} />
                {[0, 1, 2].slice(0, 3 - c).map((r) => <rect key={r} x={8} y={10 + r * 44} width={56} height={34} rx={8} fill={c === 2 ? C.okBg : '#fff'} stroke={c === 2 ? C.ok : C.line} strokeWidth={2} />)}
              </g>
            ))}
          </Card>
        </Au>
        <Au u={u} at={0.45}><Pill x={270} y={470} text="Nhận việc · Báo blocker" fill={C.warnBg} color={C.warn} size={24} /></Au>
        <Who k="pm" x={170} y={250} say="doc" talk={talk} t={t} u={u} />
        <Who k="qa" x={630} y={250} flip say="question" t={t} u={u} at={0.15} />
      </g>
    );
  if (v === 'check')
    return (
      <g>
        <Who k="lead" x={150} y={250} say="search" t={t} u={u} />
        <Au u={u} at={0.08} dx={40}><Robot x={650} y={230} s={1.2} t={t} talk={talk} /></Au>
        <Au u={u} at={0.1} dy={30}>
          <Card x={250} y={90} w={300} h={330} r={24}>
            {[['link', 'Nguồn'], ['question', 'Chỗ thiếu'], ['chat', 'Quiz']].map(([ic, lb], i) => (
              <g key={ic} transform={`translate(24 ${26 + i * 100})`}>
                <circle cx={32} cy={32} r={32} fill={C.soft} />
                <Ic n={ic} x={14} y={14} size={36} color={C.primary} />
                <Label x={84} y={44} text={lb} size={28} anchor="start" />
                {u > 0.25 + i * 0.22 && <Badge x={246} y={32} n="check" r={22} />}
              </g>
            ))}
          </Card>
        </Au>
      </g>
    );
  if (v === 'demo' || v === 'present')
    return (
      <g>
        <Who k="qa" x={140} y={270} say={v === 'demo' ? 'flag' : 'phone'} talk={talk} t={t} u={u} />
        <Au u={u} at={0.1} dy={30}><MiniScreen x={260} y={90} w={320} h={230} hi={u > 0.5 ? 2 : 1} u={u} /></Au>
        <Who k="lead" x={680} y={290} s={1.05} flip say="question" t={t} u={u} at={0.3} />
        {v === 'present' && <Au u={u} at={0.05}><Timer x={420} y={440} min={10} u={u} /></Au>}
      </g>
    );
  if (v === 'feedback' || v === 'lead')
    return (
      <g>
        <Who k="lead" x={210} y={240} s={1.45} talk={talk} t={t} u={u} />
        <Au u={u} at={0.15} dx={-30}><Bubble x={400} y={40} w={340} h={100} tail="l"><Ic n="question" x={22} y={26} size={48} color={C.primary} /><Bars x={90} y={32} w={220} n={2} /></Bubble></Au>
        <Au u={u} at={0.45} dx={-30}><Bubble x={400} y={190} w={340} h={100} tail="l"><Ic n="question" x={22} y={26} size={48} color={C.coral} /><Bars x={90} y={32} w={200} n={2} /></Bubble></Au>
        <Who k="qa" x={620} y={430} s={0.9} flip t={t} u={u} at={0.3} />
        {v === 'lead' && <Au u={u} at={0.05}><Timer x={430} y={470} min={15} u={u} /></Au>}
      </g>
    );
  if (v === 'tag')
    return (
      <g>
        <Who k="qa" x={130} y={260} say="question" t={t} u={u} />
        <Who k="lead" x={670} y={260} flip s={1.2} t={t} u={u} at={0.15} />
        <Au u={u} at={0.3} dy={20}><Bubble x={250} y={50} w={300} h={90} tail="b"><Ic n="at" x={20} y={20} size={50} color={C.primary} /><Label x={190} y={58} text="QA Lead · PM" size={26} /></Bubble></Au>
        <Au u={u} at={0.6} dy={30}><Doc x={330} y={250} w={140} h={170} lines={4} title="Task" /><Badge x={470} y={256} n="check" r={26} /></Au>
      </g>
    );
  if (v === 'follow')
    return (
      <g>
        <Who k="lead" x={160} y={250} s={1.15} talk={talk} t={t} u={u} />
        <Who k="qa" x={640} y={250} s={1.15} flip t={t} u={u} at={0.1} />
        <Au u={u} at={0.15} dy={-20}><Bubble x={250} y={60} w={110} h={80} tail="l"><Ic n="question" x={30} y={18} size={46} color={C.primary} /></Bubble></Au>
        <Au u={u} at={0.45} dy={-20}><Bubble x={440} y={60} w={110} h={80} tail="r"><Ic n="check" x={30} y={18} size={46} color={C.ok} sw={3.2} /></Bubble></Au>
        <Au u={u} at={0.1}><Timer x={400} y={420} min={15} u={u} /></Au>
      </g>
    );
  if (v === 'pmq')
    return (
      <g>
        <Who k="pm" x={160} y={250} s={1.15} talk={talk} t={t} u={u} />
        <Who k="qa" x={640} y={250} s={1.15} flip t={t} u={u} at={0.1} />
        <Au u={u} at={0.15} dy={-20}><Bubble x={250} y={60} w={110} h={80} tail="l"><Ic n="bell" x={30} y={18} size={46} color={C.warn} /></Bubble></Au>
        <Au u={u} at={0.45} dy={-20}><Bubble x={440} y={60} w={110} h={80} tail="r"><Ic n="list" x={30} y={18} size={46} color={C.primary} /></Bubble></Au>
        <Au u={u} at={0.1}><Timer x={400} y={420} min={10} u={u} /></Au>
      </g>
    );
  if (v === 'priority') {
    const sw = prog(u, 0.45, 0.65);
    const slots = [0, 1, 2].map((i) => 96 + i * 120);
    const ord = [[0, 2], [1, 1], [2, 0]];
    const items = [['search', 'Tìm và mở', C.primary], ['doc', 'Báo phần còn mở', C.warn], ['camera', 'Rủi ro', C.coral]];
    return (
      <g>
        <Who k="pm" x={150} y={250} say="bell" talk={talk} t={t} u={u} />
        <Au u={u} at={0.1} dy={30}>
          <Card x={320} y={60} w={420} h={400} r={26}>
            <Pill x={24} y={20} text="Ưu tiên" fill={C.soft} size={22} />
            {items.map(([ic, lb, col], i) => (
              <g key={lb} transform={`translate(24 ${slots[ord[i][0]] + 36 + (slots[ord[i][1]] - slots[ord[i][0]]) * sw - 96 + 60})`}>
                <rect width={372} height={96} rx={20} fill={i === 2 && sw > 0.5 ? C.soft : '#fff'} stroke={i === 2 && sw > 0.5 ? C.gradTo : C.line} strokeWidth={3} />
                <circle cx={52} cy={48} r={30} fill={C.soft} />
                <Ic n={ic} x={34} y={30} size={36} color={col} />
                <Label x={100} y={58} text={lb} size={28} anchor="start" />
              </g>
            ))}
          </Card>
        </Au>
      </g>
    );
  }
  if (v === 'final')
    return (
      <g>
        <rect x={110} y={410} width={580} height={30} rx={15} fill={C.sky} />
        <Who k="pm" x={190} y={240} s={1.1} say="cal" t={t} u={u} />
        <Who k="lead" x={400} y={220} s={1.1} t={t} u={u} at={0.15} />
        <Who k="qa" x={610} y={240} s={1.1} flip t={t} u={u} at={0.3} />
        <Au u={u} at={0.5} dy={20}><Doc x={330} y={400} w={140} h={150} lines={3} r={-4} title="Task" /></Au>
      </g>
    );
  // verdict
  const ok = [0.25, 0.5, 0.75].map((a) => u > a);
  return (
    <g>
      <Who k="pm" x={120} y={300} s={0.95} t={t} u={u} />
      <Who k="lead" x={680} y={300} s={0.95} flip t={t} u={u} at={0.1} />
      <Au u={u} at={0.1} dy={30}>
        <Card x={250} y={50} w={300} h={400} r={26}>
          <Label x={150} y={52} text="Biên bản" size={30} color={C.primary} />
          {['Evidence', 'Lý do', 'Ví dụ'].map((lb, i) => (
            <g key={lb} transform={`translate(24 ${86 + i * 78})`}>
              <rect width={252} height={62} rx={16} fill={C.soft} />
              <Label x={20} y={40} text={lb} size={25} anchor="start" />
              {ok[i] && <Badge x={216} y={31} n="check" r={20} />}
            </g>
          ))}
          <rect x={24} y={330} width={252} height={14} rx={7} fill={C.line} />
        </Card>
      </Au>
      <Au u={u} at={0.8} sc={0.4}><g transform="translate(540 380) rotate(-12)"><circle r={52} fill={C.okBg} stroke={C.ok} strokeWidth={5} /><Ic n="doc" x={-24} y={-24} size={48} color={C.ok} sw={2.8} /></g></Au>
    </g>
  );
};

/* ───────── Academy: Project → Knowledge Hub → AI Mentor ───────── */
export const Academy: React.FC<HP> = ({ t, u }) => (
  <g>
    <Au u={u} at={0.02} dy={30}><Folder x={40} y={190} w={190} h={150} label="Project" /></Au>
    <Au u={u} at={0.3} dy={30}>
      <Doc x={300} y={150} w={120} h={150} lines={4} r={-8} />
      <Doc x={350} y={170} w={120} h={150} lines={4} r={6} title="Hub" />
      <g transform="translate(400 330)"><circle r={36} fill={C.hookKey} /><Ic n="book" x={-20} y={-20} size={40} color={C.ink} sw={2.6} /></g>
    </Au>
    <Au u={u} at={0.6} dx={40}><Robot x={660} y={250} s={1.25} t={t} talk={u > 0.7} /></Au>
    {[[230, 270, 300, 250], [470, 250, 580, 250]].map(([a, b, c, d], i) => (
      <Au key={i} u={u} at={0.28 + i * 0.3}>
        <path d={`M${a} ${b} L${c} ${d}`} stroke={C.gradTo} strokeWidth={5} strokeDasharray="4 14" strokeLinecap="round" fill="none" />
      </Au>
    ))}
    <Au u={u} at={0.8} dy={20}>
      <Pill x={520} y={50} text="Dẫn đúng nguồn" fill={C.okBg} color={C.ok} size={24} />
    </Au>
  </g>
);

/* ───────── chat / prompt / ticket ───────── */
export type ChatV = 'ask' | 'prompt' | 'ticket' | 'when';
export const Chat: React.FC<HP & { v: ChatV }> = ({ t, u, v }) => {
  if (v === 'ask')
    return (
      <g>
        <Au u={u} at={0.02} dx={-30}>
          <Person x={110} y={160} s={0.8} style="bun" skin={C.skin1} hair={C.hair1} shirt={C.primary} />
          <Bubble x={200} y={40} w={420} h={140} tail="l" fill={C.soft} stroke={C.gradTo}>
            <Ic n="question" x={26} y={28} size={56} color={C.primary} sw={2.8} />
            <Bars x={108} y={42} w={270} n={2} gap={20} h={12} color={C.gradTo} />
            <Ic n="phone" x={500} y={44} size={50} color={C.primary} />
          </Bubble>
        </Au>
        <Au u={u} at={0.4} dx={30}>
          <Robot x={690} y={340} s={0.95} t={t} talk={u > 0.45 && u < 0.85} />
          <Bubble x={90} y={250} w={470} h={250} tail="r">
            <Ic n="spark" x={24} y={22} size={40} color={C.gradTo} />
            <Pill x={80} y={20} text="Dựa trên Project" size={20} />
            <Bars x={26} y={96} w={400} n={3} gap={22} />
            {[0, 1].map((i) => (
              <g key={i} transform={`translate(${26 + i * 214} 176)`}>
                <rect width={196} height={52} rx={14} fill={C.soft} />
                <Ic n="doc" x={12} y={10} size={32} color={C.primary} />
                <Bars x={54} y={18} w={120} n={2} gap={12} h={7} />
              </g>
            ))}
          </Bubble>
        </Au>
      </g>
    );
  if (v === 'prompt') {
    const typed = prog(u, 0.08, 0.5);
    return (
      <g>
        <Au u={u} at={0.02} dy={30}>
          <Card x={60} y={40} w={680} h={330} r={34}>
            <Ic n="spark" x={28} y={26} size={44} color={C.gradTo} />
            <Pill x={86} y={26} text="AI QA Mentor" size={22} />
            {[0, 1, 2, 3].map((i) => (
              <rect key={i} x={30} y={104 + i * 44} width={Math.max(0, (i === 3 ? 360 : 610) * prog(typed, i / 4, (i + 1) / 4))} height={16} rx={8} fill={i % 2 ? C.line : C.gradTo} opacity={i % 2 ? 1 : 0.55} />
            ))}
            {typed < 1 && <rect x={30 + 610 * Math.min(1, typed * 4 % 1)} y={98} width={4} height={30} fill={C.primary} opacity={Math.floor(t / 10) % 2} />}
            <g transform="translate(560 250)"><rect width={120} height={56} rx={28} fill={u > 0.52 ? C.ok : C.primary} /><Label x={60} y={37} text={u > 0.52 ? 'Đã gửi' : 'Gửi'} size={24} color="#fff" /></g>
          </Card>
        </Au>
        {u > 0.5 && <Cursor x={lerp(660, 650, prog(u, 0.45, 0.5))} y={lerp(430, 290, prog(u, 0.35, 0.5))} tap={prog(u, 0.5, 0.58)} />}
        {[0, 1, 2].map((i) => (
          <Au key={i} u={u} at={0.6 + i * 0.1} dy={30}>
            <g transform={`translate(${60 + i * 232} 420)`}>
              <rect width={216} height={130} rx={22} fill="#fff" stroke={C.line} strokeWidth={3} />
              <Ic n={['doc', 'link', 'check'][i]} x={20} y={20} size={42} color={[C.primary, C.gradTo, C.ok][i]} />
              <Bars x={20} y={84} w={160} n={2} gap={16} h={9} />
            </g>
          </Au>
        ))}
      </g>
    );
  }
  if (v === 'ticket')
    return (
      <g>
        <Au u={u} at={0.02} dy={30}>
          <Card x={70} y={30} w={660} h={520} r={30}>
            <Pill x={26} y={24} text="Task Smartphone" fill={C.soft} size={24} />
            <Bars x={30} y={100} w={560} n={3} gap={22} />
            <rect x={26} y={200} width={608} height={2} fill={C.line} />
            <Person x={74} y={290} s={0.46} style="bun" />
            <g transform="translate(130 236)">
              <rect width={494} height={150} rx={22} fill={C.soft} stroke={C.gradTo} strokeWidth={3} />
              <Bars x={22} y={26} w={400} n={2} gap={20} h={11} color={C.gradTo} />
              {u > 0.35 && <Pill x={22} y={90} text="@QA Lead" fill="#fff" color={C.primary} size={22} />}
              {u > 0.5 && <g transform="translate(186 90)"><rect width={150} height={38} rx={19} fill="#fff" stroke={C.line} strokeWidth={2} /><Ic n="doc" x={10} y={5} size={28} /><rect x={46} y={15} width={86} height={8} rx={4} fill={C.line} /></g>}
            </g>
            <g transform="translate(450 410)"><rect width={170} height={60} rx={30} fill={u > 0.72 ? C.ok : C.primary} /><Label x={85} y={39} text={u > 0.72 ? 'Đã gửi' : 'Gửi'} size={26} color="#fff" /></g>
          </Card>
        </Au>
        {u > 0.6 && <Cursor x={lerp(660, 560, prog(u, 0.55, 0.7))} y={lerp(520, 460, prog(u, 0.55, 0.7))} tap={prog(u, 0.7, 0.78)} />}
      </g>
    );
  // when: two options
  const pick = u > 0.62 ? 1 : 0;
  return (
    <g>
      <Au u={u} at={0.02} dy={20}>
        <Bubble x={60} y={30} w={680} h={150} tail="b" fill={C.soft} stroke={C.gradTo}>
          <Ic n="question" x={28} y={44} size={64} color={C.primary} sw={2.8} />
          <Bars x={120} y={46} w={500} n={3} gap={22} h={13} color={C.gradTo} />
        </Bubble>
      </Au>
      {[
        ['clock', 'Ngay sau khi lưu', 90],
        ['loop', 'Sau khi tải lại', 420],
      ].map(([ic, lb, x], i) => (
        <Au key={lb as string} u={u} at={0.3 + i * 0.15} dy={30}>
          <g transform={`translate(${x} 290)`}>
            <rect y={8} width={300} height={190} rx={28} fill="rgba(31,36,41,0.10)" />
            <rect width={300} height={190} rx={28} fill={pick === i && u > 0.6 ? C.okBg : '#fff'} stroke={pick === i && u > 0.6 ? C.ok : C.line} strokeWidth={4} />
            <Ic n={ic as string} x={110} y={26} size={80} color={pick === i && u > 0.6 ? C.ok : C.primary} sw={2.4} />
            <Label x={150} y={160} text={lb as string} size={26} />
            {pick === i && u > 0.6 && <Badge x={268} y={34} n="check" r={22} />}
          </g>
        </Au>
      ))}
      <Au u={u} at={0.66} dy={20}><Person x={400} y={490} s={0.5} style="short" skin={C.skin3} shirt={C.warn} tie /></Au>
    </g>
  );
};

/* ───────── five levels as stairs ───────── */
const LV_ICONS = ['phone', 'search', 'shield', 'doc', 'layers'];
const LV_NAMES = ['Foundation', 'Core', 'Rules', 'QA Test', 'Advanced'];
export const Stairs: React.FC<HP & { level: number }> = ({ t, u, level }) => {
  const cur = level >= 0 ? level : Math.min(4, Math.floor(u * 5.2));
  const stepX = (i: number) => 48 + i * 142;
  const stepTop = (i: number) => 470 - i * 70;
  const wx = level >= 0 ? stepX(cur) + 63 : lerp(stepX(Math.max(0, cur)) + 63, stepX(Math.min(4, cur)) + 63, 0);
  return (
    <g>
      {Array.from({ length: 5 }, (_, i) => {
        const done = i < cur;
        const lit = i === cur;
        const top = stepTop(i);
        return (
          <Ap key={i} t={t} d={i * 5} dy={40}>
            <rect x={stepX(i)} y={top + 8} width={126} height={600 - top - 40} rx={16} fill="rgba(31,36,41,0.10)" />
            <rect x={stepX(i)} y={top} width={126} height={600 - top - 40} rx={16} fill={lit ? C.primary : done ? C.okBg : C.soft} stroke={lit ? C.primary : done ? C.ok : C.line} strokeWidth={3} />
            <Ic n={done ? 'check' : LV_ICONS[i]} x={stepX(i) + 38} y={top + 18} size={50} color={lit ? '#fff' : done ? C.ok : C.primary} sw={2.8} />
            <Label x={stepX(i) + 63} y={top + 98} text={LV_NAMES[i]} size={20} color={lit ? '#fff' : done ? C.ok : C.sub} />
            <Label x={stepX(i) + 63} y={top + 130} text={String(i + 1)} size={34} color={lit ? C.hookKey : C.line} />
          </Ap>
        );
      })}
      <g transform={`translate(${stepX(4) + 100} ${stepTop(4) - 92})`}><Ic n="flag" size={64} color={C.coral} fill={C.coral} sw={2.2} /></g>
      <Fl t={t} amp={5}><Person x={wx} y={stepTop(cur) - 74} s={0.62} style="bun" mouth="open" /></Fl>
    </g>
  );
};

/* ───────── three-step cycle ───────── */
export const Cycle: React.FC<HP & { icons: string[]; labels: string[]; center?: string }> = ({ t, u, icons, labels, center = 'phone' }) => {
  const P = [[400, 110], [640, 420], [160, 420]];
  const cur = Math.min(2, Math.floor(u * 3.2));
  return (
    <g>
      <Ap t={t} d={0} sc={0.7}><circle cx={400} cy={310} r={64} fill={C.soft} /><Ic n={center} x={372} y={282} size={56} color={C.gradTo} sw={2.2} /></Ap>
      {[0, 1, 2].map((i) => {
        const [x, y] = P[i];
        const [nx, ny] = P[(i + 1) % 3];
        return (
          <Au key={`a${i}`} u={u} at={0.06 + i * 0.08}>
            <path d={`M${lerp(x, nx, 0.28)} ${lerp(y, ny, 0.28)} Q${(x + nx) / 2 + (400 - (x + nx) / 2) * -0.35} ${(y + ny) / 2 + (310 - (y + ny) / 2) * -0.35} ${lerp(x, nx, 0.72)} ${lerp(y, ny, 0.72)}`} fill="none" stroke={i < cur ? C.ok : C.gradTo} strokeWidth={6} strokeLinecap="round" strokeDasharray={i < cur ? undefined : '2 14'} />
          </Au>
        );
      })}
      {P.map(([x, y], i) => {
        const lit = i === cur;
        const done = i < cur;
        return (
          <Ap key={i} t={t} d={i * 6} sc={0.5}>
            <circle cx={x} cy={y + 8} r={78} fill="rgba(31,36,41,0.10)" />
            <circle cx={x} cy={y} r={78} fill={lit ? C.primary : done ? C.okBg : '#fff'} stroke={lit ? C.primary : done ? C.ok : C.line} strokeWidth={4} />
            <Ic n={done ? 'check' : icons[i]} x={x - 28} y={y - 28} size={56} color={lit ? '#fff' : done ? C.ok : C.primary} sw={2.8} />
            <Label x={x} y={y + 120} text={labels[i]} size={26} />
          </Ap>
        );
      })}
    </g>
  );
};
