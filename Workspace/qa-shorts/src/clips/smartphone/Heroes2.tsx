import React from 'react';
import { C, Ap, Fl, Ic, Card, Bars, Pill, Label, Bubble, Badge, Person, Robot, Phone, ListScreen, DetailScreen, Doc, Folder, Sheet, Magnifier, Ladybug, prog } from './art';
import type { HP } from './Heroes';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const Au: React.FC<{ u: number; at: number; dx?: number; dy?: number; sc?: number; children?: React.ReactNode }> = ({ u, at, dx, dy, sc, children }) => (
  <Ap t={u * 100} d={at * 100} k={3} dx={dx} dy={dy} sc={sc}>{children}</Ap>
);

/* ───────── two phones with the same name (quiz / feedback) ───────── */
export const TwoPhones: React.FC<HP & { v: 'quiz' | 'feedback' }> = ({ t, u, pz = 0, v }) => {
  const sweep = prog(u, 0.2, 0.75);
  const onA = sweep < 0.5;
  const hiId = v === 'feedback' ? u > 0.25 : sweep > 0.15;
  const mx = lerp(250, 560, sweep);
  return (
    <g>
      <Au u={u} at={0.02} dx={-30}>
        <Fl t={t} amp={4}><Phone x={90} y={70} w={240} h={470} r={-3}><DetailScreen w={220} h={450} name="Smartphone" id="ID 4F2A" hiId={hiId && (v === 'feedback' || onA)} fields={2} /></Phone></Fl>
      </Au>
      <Au u={u} at={0.1} dx={30}>
        <Fl t={t} amp={4} ph={2}><Phone x={470} y={70} w={240} h={470} r={3}><DetailScreen w={220} h={450} name="Smartphone" id="ID 9C71" hiId={hiId && (v === 'feedback' || !onA)} fields={2} /></Phone></Fl>
      </Au>
      <Au u={u} at={0.08} sc={0.5}><g transform="translate(400 90)"><circle r={42} fill={C.warnBg} stroke={C.warn} strokeWidth={4} /><Ic n="question" x={-21} y={-21} size={42} color={C.warn} sw={3} /></g></Au>
      {v === 'quiz' ? (
        <>
          {u > 0.15 && u < 0.8 && <g transform={`translate(${mx - 60} ${lerp(318, 322, 0.5)})`}><Magnifier x={0} y={0} s={0.9} r={-8} /></g>}
          {pz > 0 && (
            <Ap t={pz * 100} d={0} k={4}>
              <g transform="translate(400 560)">
                <circle r={38} fill="#fff" stroke={C.line} strokeWidth={3} />
                <circle r={28} fill="none" stroke={C.line} strokeWidth={8} />
                <circle r={28} fill="none" stroke={C.gradTo} strokeWidth={8} strokeLinecap="round" strokeDasharray={2 * Math.PI * 28} strokeDashoffset={2 * Math.PI * 28 * pz} transform="rotate(-90)" />
              </g>
            </Ap>
          )}
        </>
      ) : (
        <Au u={u} at={0.4} dy={-20}>
          <g transform="translate(400 500)"><Robot x={0} y={0} s={0.55} t={t} talk /></g>
          <Bubble x={250} y={440} w={300} h={80} tail="b"><Ic n="link" x={22} y={18} size={44} color={C.primary} /><Label x={190} y={50} text="Ghi cả ID" size={26} /></Bubble>
        </Au>
      )}
    </g>
  );
};

/* ───────── list phone + detail phone ───────── */
export type LDV = 'stale' | 'bug' | 'match' | 'docscreen' | 'ac';
export const ListDetail: React.FC<HP & { v: LDV }> = ({ t, u, v }) => {
  const changed = v === 'stale' || v === 'bug';
  if (v === 'docscreen') {
    return (
      <g>
        <Au u={u} at={0.02} dx={-30}><Doc x={30} y={50} w={260} h={420} lines={10} hi={[1, 2, 5, 6, 8]} title="Tài liệu" /></Au>
        <Au u={u} at={0.1} dx={30}><Fl t={t} amp={4}><Phone x={470} y={40} w={250} h={500}><ListScreen w={230} h={480} hi={1} rows={5} /></Phone></Fl></Au>
        {[
          [290, 130, 490, 200, 'target', 0.3],
          [290, 220, 490, 300, 'phone', 0.5],
          [290, 330, 490, 420, 'lock', 0.7],
        ].map(([x1, y1, x2, y2, ic, at], i) => (
          <Au key={i} u={u} at={at as number}>
            <path d={`M${x1} ${y1} C${(x1 as number) + 90} ${y1}, ${(x2 as number) - 90} ${y2}, ${x2} ${y2}`} fill="none" stroke={C.gradTo} strokeWidth={5} strokeDasharray="2 12" strokeLinecap="round" />
            <g transform={`translate(${((x1 as number) + (x2 as number)) / 2} ${((y1 as number) + (y2 as number)) / 2})`}><circle r={30} fill="#fff" stroke={C.gradTo} strokeWidth={3} /><Ic n={ic as string} x={-17} y={-17} size={34} /></g>
          </Au>
        ))}
      </g>
    );
  }
  if (v === 'ac') {
    return (
      <g>
        <Au u={u} at={0.02} dx={-30}><Doc x={20} y={90} w={250} h={380} lines={9} hi={[1, 2, 6]} title="AC" /></Au>
        <Au u={u} at={0.25} dx={30}><Phone x={330} y={60} w={200} h={400} r={-3}><ListScreen w={180} h={380} hi={1} rows={4} /></Phone></Au>
        <Au u={u} at={0.45} dx={30}><Phone x={570} y={100} w={200} h={400} r={3}><DetailScreen w={180} h={380} value="Mới" changed fields={2} /></Phone></Au>
        {u > 0.65 && <Au u={u} at={0.7} sc={0.4}><g transform="translate(450 540)"><circle r={36} fill={C.hookKey} /><Ic n="question" x={-18} y={-18} size={36} color={C.ink} sw={3} /></g></Au>}
        <Au u={u} at={0.2}><Label x={430} y={40} text="Ảnh hưởng ở đâu?" size={30} color={C.primary} /></Au>
      </g>
    );
  }
  return (
    <g>
      <Au u={u} at={0.02} dx={-30}>
        <Fl t={t} amp={4}><Phone x={90} y={70} w={240} h={470} r={-3}><ListScreen w={220} h={450} hi={1} rows={5} stale={changed} tag={v === 'match'} ids={['ID 4F2A']} /></Phone></Fl>
      </Au>
      <Au u={u} at={0.15} dx={30}>
        <Fl t={t} amp={4} ph={2}><Phone x={470} y={70} w={240} h={470} r={3}><DetailScreen w={220} h={450} value={changed ? 'Giá trị mới' : undefined} changed={changed} hiId={v === 'match'} fields={2} /></Phone></Fl>
      </Au>
      {v === 'match' ? (
        <>
          <Au u={u} at={0.4} sc={0.4}><g transform="translate(400 300)"><circle r={40} fill={C.hookKey} /><Ic n="link" x={-22} y={-22} size={44} color={C.ink} sw={2.8} /></g></Au>
          <Au u={u} at={0.3} sc={0.4}><Ic n="camera" x={266} y={60} size={50} color={C.primary} fill="#fff" /></Au>
          <Au u={u} at={0.55} sc={0.4}><Ic n="camera" x={650} y={60} size={50} color={C.primary} fill="#fff" /></Au>
          {Math.floor(u * 40) % 8 === 0 && u > 0.3 && <rect x={90} y={70} width={240} height={470} rx={46} fill="#fff" opacity={0.5} />}
        </>
      ) : (
        <>
          <Au u={u} at={0.45} sc={0.4}><g transform="translate(400 280)"><circle r={38} fill={v === 'bug' ? C.coralBg : C.warnBg} stroke={v === 'bug' ? C.coral : C.warn} strokeWidth={4} /><Ic n={v === 'bug' ? 'x' : 'clock'} x={-20} y={-20} size={40} color={v === 'bug' ? C.coral : C.warn} sw={3.2} /></g></Au>
          <Au u={u} at={0.3}><Pill x={330} y={20} text="giá trị mới" fill={C.okBg} color={C.ok} size={22} /></Au>
          {v === 'bug' && <Au u={u} at={0.6} sc={0.4}><Ladybug x={400} y={560} s={0.9} /></Au>}
        </>
      )}
    </g>
  );
};

/* ───────── documents: needs-confirmation, bug card ───────── */
export const DocGap: React.FC<HP> = ({ t, u }) => (
  <g>
    <Au u={u} at={0.02} dy={30}><Fl t={t} amp={3}><Doc x={240} y={40} w={320} h={440} lines={11} hi={u > 0.3 ? [3, 4] : []} title="Yêu cầu" /></Fl></Au>
    <Au u={u} at={0.2} dx={40}><g transform={`translate(${lerp(640, 440, prog(u, 0.2, 0.5))} ${lerp(420, 240, prog(u, 0.2, 0.5))})`}><Magnifier x={0} y={0} s={1.1} r={-10} /></g></Au>
    <Au u={u} at={0.55} sc={0.5}><g transform="translate(150 450) rotate(-9)"><rect x={-4} y={-4} width={330} height={78} rx={20} fill={C.coralBg} stroke={C.coral} strokeWidth={5} /><Label x={161} y={50} text="Needs Confirmation" size={31} color={C.coral} /></g></Au>
    <Au u={u} at={0.7} sc={0.4}><g transform="translate(640 130)"><circle r={46} fill={C.hookKey} /><Ic n="question" x={-24} y={-24} size={48} color={C.ink} sw={3.2} /></g></Au>
  </g>
);
export const BugCard: React.FC<HP> = ({ t, u }) => (
  <g>
    <Au u={u} at={0.02} dy={30}>
      <Fl t={t} amp={3}>
        <Card x={80} y={40} w={640} h={520} r={30}>
          <Ladybug x={90} y={90} s={0.8} />
          <Pill x={160} y={46} text="Bug · Smartphone" fill={C.coralBg} color={C.coral} size={26} />
          <Bars x={166} y={118} w={400} n={2} gap={18} h={11} />
          {[['phone', 'Môi trường'], ['list', 'Bước tái hiện']].map(([ic, lb], i) => (
            <Au key={lb} u={u} at={0.2 + i * 0.2}>
              <g transform={`translate(30 ${176 + i * 110})`}>
                <circle cx={30} cy={30} r={30} fill={C.soft} /><Ic n={ic} x={14} y={14} size={32} />
                <Label x={80} y={26} text={lb} size={24} anchor="start" color={C.sub} />
                <Bars x={80} y={44} w={420} n={2} gap={14} h={9} />
              </g>
            </Au>
          ))}
          <Au u={u} at={0.62} dy={20}>
            <g transform="translate(30 400)">
              <rect width={284} height={96} rx={18} fill={C.okBg} stroke={C.ok} strokeWidth={3} />
              <Label x={20} y={36} text="Expected" size={24} anchor="start" color={C.ok} />
              <Bars x={20} y={52} w={230} n={2} gap={14} h={9} color={C.ok} />
              <rect x={304} width={276} height={96} rx={18} fill={C.coralBg} stroke={C.coral} strokeWidth={3} />
              <Label x={324} y={36} text="Actual" size={24} anchor="start" color={C.coral} />
              <Bars x={324} y={52} w={222} n={2} gap={14} h={9} color={C.coral} />
            </g>
          </Au>
        </Card>
      </Fl>
    </Au>
  </g>
);

/* ───────── test-case sheets ───────── */
export const SheetHero: React.FC<HP & { v: 'cases' | 'update' | 'ba' }> = ({ t, u, v }) => {
  if (v === 'ba')
    return (
      <g>
        <Au u={u} at={0.02} dx={-30}>
          <text x={175} y={46} textAnchor="middle" fontSize={26} fontWeight={800} fill={C.sub}>Tuần 4</text>
          <Sheet x={30} y={70} w={290} h={330} cols={2} rows={4} ticks={[0]} />
        </Au>
        <Au u={u} at={0.4}><g transform="translate(335 235)"><circle r={32} fill={C.primary} /><Ic n="arrow" x={-18} y={-18} size={36} color="#fff" sw={3} /></g></Au>
        <Au u={u} at={0.5} dx={30}>
          <text x={625} y={46} textAnchor="middle" fontSize={26} fontWeight={800} fill={C.primary}>Tuần 7</text>
          <Sheet x={400} y={70} w={370} h={330} cols={4} rows={4} newCol={1} ticks={[0, 1, 2, 3]} />
        </Au>
        <Au u={u} at={0.75}><Pill x={150} y={450} text="Thêm ID · build · evidence" fill={C.okBg} color={C.ok} size={28} /></Au>
      </g>
    );
  const ticks = [0, 1, 2, 3, 4].filter((i) => u > 0.35 + i * 0.12);
  return (
    <g>
      <Au u={u} at={0.02} dy={30}>
        <Fl t={t} amp={3}><Sheet x={100} y={50} w={600} h={380} cols={4} rows={5} newCol={v === 'update' && u > 0.25 ? 1 : -1} ticks={v === 'cases' ? ticks : [0, 1, 2, 3, 4]} /></Fl>
      </Au>
      {v === 'update' && (
        <>
          <Au u={u} at={0.25}><Pill x={230} y={455} text="+ Thông tin nhận diện" fill={C.hookKey} color={C.ink} size={28} /></Au>
          <Au u={u} at={0.5} dx={40}><g transform={`translate(${lerp(640, 300, prog(u, 0.5, 0.75))} ${lerp(500, 120, prog(u, 0.5, 0.75))}) rotate(-35)`}><Ic n="edit" size={64} color={C.primary} fill="#fff" sw={2.4} /></g></Au>
        </>
      )}
      {v === 'cases' && (
        <>
          <Au u={u} at={0.15}><g transform="translate(60 470)"><Ic n="doc" size={38} /><Label x={50} y={30} text="Chi tiết" size={26} anchor="start" /></g></Au>
          <Au u={u} at={0.25}><g transform="translate(270 470)"><Ic n="list" size={38} /><Label x={50} y={30} text="Danh sách" size={26} anchor="start" /></g></Au>
          <Au u={u} at={0.85} sc={0.5}><Badge x={620} y={490} n="check" r={30} /></Au>
        </>
      )}
    </g>
  );
};

/* ───────── blocker ───────── */
export const Blocker: React.FC<HP> = ({ t, u }) => (
  <g>
    <Au u={u} at={0.02} dx={-30}>
      <g transform="translate(70 70)">
        <rect width={230} height={450} rx={44} fill={C.soft} stroke={C.gradTo} strokeWidth={5} strokeDasharray="14 12" />
        <Ic n="phone" x={65} y={150} size={100} color={C.gradTo} sw={1.6} />
        <Label x={115} y={330} text="Thiếu thiết bị mẫu" size={22} color={C.sub} />
      </g>
    </Au>
    <Au u={u} at={0.2} sc={0.4}><g transform="translate(300 100)"><Ic n="stop" x={-34} y={-34} size={68} color="#fff" fill={C.coral} sw={2} /><Ic n="x" x={-16} y={-16} size={32} color="#fff" sw={3.6} /></g></Au>
    <Au u={u} at={0.4} dx={40}><Person x={560} y={170} s={0.8} style="long" skin={C.skin2} hair={C.hair2} shirt={C.ok} /><Bubble x={440} y={20} w={96} h={72} tail="b"><Ic n="bell" x={26} y={14} size={44} color={C.warn} /></Bubble></Au>
    <Au u={u} at={0.65} dy={30}><Fl t={t} amp={4}><Phone x={520} y={300} w={170} h={290} r={4}><ListScreen w={150} h={270} hi={1} rows={3} /></Phone></Fl></Au>
    {u > 0.8 && <Au u={u} at={0.82} sc={0.4}><Badge x={700} y={310} n="check" r={26} /></Au>}
  </g>
);

/* ───────── retest on a new build ───────── */
export const Retest: React.FC<HP> = ({ t, u }) => (
  <g>
    <g transform={`rotate(${t * 1.6} 400 300)`} opacity={0.9}>
      <circle cx={400} cy={300} r={250} fill="none" stroke={C.gradTo} strokeWidth={6} strokeDasharray="6 22" strokeLinecap="round" />
    </g>
    <Au u={u} at={0.02} sc={0.8}><Phone x={290} y={50} w={220} h={440}><ListScreen w={200} h={420} hi={1} rows={4} /></Phone></Au>
    <Au u={u} at={0.1} dy={-20}><Pill x={280} y={500} text="Build mới" fill={C.hookKey} color={C.ink} size={30} /></Au>
    <Au u={u} at={0.45} dx={-30}><g transform="translate(110 200)"><circle r={52} fill="#fff" stroke={C.ok} strokeWidth={4} /><Ic n="list" x={-24} y={-24} size={48} color={C.ok} /><Badge x={38} y={-38} n="check" r={20} /></g></Au>
    <Au u={u} at={0.7} dx={30}><g transform="translate(690 200)"><circle r={52} fill="#fff" stroke={C.ok} strokeWidth={4} /><Ic n="doc" x={-24} y={-24} size={48} color={C.ok} /><Badge x={38} y={-38} n="check" r={20} /></g></Au>
    <Au u={u} at={0.05}><g transform="translate(130 460)"><Ic n="loop" size={56} color={C.primary} sw={2.6} /></g></Au>
  </g>
);

/* ───────── small task board ───────── */
export const Kanban: React.FC<HP> = ({ t, u }) => {
  const cols = ['Cần làm', 'Đang làm', 'Xong'];
  const k = prog(u, 0.25, 0.5) + prog(u, 0.55, 0.8);
  const cx = 30 + k * 250;
  return (
    <g>
      {cols.map((c, i) => (
        <Au key={c} u={u} at={i * 0.05} dy={30}>
          <g transform={`translate(${30 + i * 250} 50)`}>
            <rect width={236} height={460} rx={26} fill={i === 2 ? C.okBg : C.soft} />
            <Label x={118} y={44} text={c} size={26} color={i === 2 ? C.ok : C.primary} />
            {[0, 1].map((r) => (i === 0 && r === 0 ? null : (
              <g key={r} transform={`translate(18 ${70 + r * 110})`}>
                <rect width={200} height={92} rx={16} fill="#fff" stroke={C.line} strokeWidth={2.5} />
                <Bars x={16} y={22} w={140} n={2} gap={16} h={9} />
                {i === 2 && <Ic n="check" x={152} y={52} size={28} color={C.ok} sw={3.2} />}
              </g>
            )))}
          </g>
        </Au>
      ))}
      <Au u={u} at={0.15}>
        <g transform={`translate(${cx + 18} ${120 + Math.sin(k * Math.PI) * -10}) rotate(${Math.sin(k * 6) * 3})`}>
          <rect y={6} width={200} height={92} rx={16} fill="rgba(31,36,41,0.14)" />
          <rect width={200} height={92} rx={16} fill="#fff" stroke={C.gradTo} strokeWidth={4} />
          <Ic n="phone" x={14} y={14} size={34} />
          <Bars x={60} y={24} w={120} n={2} gap={16} h={9} />
          <rect x={16} y={70} width={168} height={8} rx={4} fill={C.line} /><rect x={16} y={70} width={168 * prog(k, 0, 2)} height={8} rx={4} fill={C.ok} />
        </g>
      </Au>
    </g>
  );
};

/* ───────── review package ───────── */
export const Package: React.FC<HP> = ({ t, u }) => {
  const items: [string, string, number][] = [['doc', 'Yêu cầu', 90], ['list', 'Test Case', 270], ['camera', 'Evidence', 450], ['bug', 'Bug · Retest', 630]];
  return (
    <g>
      {items.map(([ic, lb, x], i) => {
        const p = prog(u, 0.1 + i * 0.16, 0.3 + i * 0.16);
        return (
          <Au key={lb} u={u} at={0.05 + i * 0.12} dy={-40}>
            <g transform={`translate(${x} ${lerp(40, 250, p)})`}>
              <rect y={8} width={140} height={160} rx={20} fill="rgba(31,36,41,0.10)" />
              <rect width={140} height={160} rx={20} fill="#fff" stroke={C.line} strokeWidth={3} />
              <circle cx={70} cy={56} r={36} fill={C.soft} /><Ic n={ic} x={46} y={32} size={48} color={i === 3 ? C.coral : C.primary} />
              <Label x={70} y={134} text={lb} size={22} />
            </g>
          </Au>
        );
      })}
      <Au u={u} at={0.05} dy={30}><Folder x={250} y={400} w={300} h={170} color={C.gradTo} /></Au>
      {u > 0.85 && <Au u={u} at={0.88} sc={0.4}><Badge x={520} y={420} n="check" r={30} /></Au>}
    </g>
  );
};

/* ───────── notebook (wrap-up and progress) ───────── */
export const Notebook: React.FC<HP & { v: 'wrap' | 'track' }> = ({ t, u, v }) => {
  const rows: [string, string, string][] = [['check', C.ok, 'Đã làm'], ['question', C.warn, 'Còn mở'], ['arrow', C.primary, 'Tiếp theo']];
  return (
    <g>
      <Au u={u} at={0.02} dy={30}>
        <Fl t={t} amp={3}>
          <g transform={`translate(${v === 'track' ? 30 : 110} 40)`}>
            <rect y={8} width={v === 'track' ? 440 : 580} height={500} rx={28} fill="rgba(31,36,41,0.10)" />
            <rect width={v === 'track' ? 440 : 580} height={500} rx={28} fill="#fff" stroke={C.line} strokeWidth={3} />
            <rect width={44} height={500} rx={22} fill={C.primary} opacity={0.12} />
            {Array.from({ length: 8 }, (_, i) => <circle key={i} cx={22} cy={40 + i * 58} r={9} fill={C.primary} opacity={0.5} />)}
            {rows.map(([ic, col, lb], i) => (
              <Au key={lb} u={u} at={0.15 + i * 0.22}>
                <g transform={`translate(80 ${40 + i * 150})`}>
                  <circle cx={34} cy={34} r={34} fill={i === 0 ? C.okBg : i === 1 ? C.warnBg : C.soft} />
                  <Ic n={ic} x={16} y={16} size={36} color={col} sw={3} />
                  <Label x={92} y={30} text={lb} size={28} anchor="start" color={col} />
                  <Bars x={92} y={48} w={v === 'track' ? 250 : 380} n={2} gap={16} h={10} />
                </g>
              </Au>
            ))}
          </g>
        </Fl>
      </Au>
      {v === 'track' && (
        <Au u={u} at={0.3} dx={40}>
          <g transform="translate(520 120)">
            {[0, 1, 2, 3].map((i) => {
              const h = (90 + i * 70) * prog(u, 0.3 + i * 0.12, 0.5 + i * 0.12);
              return <rect key={i} x={i * 66} y={340 - h} width={50} height={h} rx={14} fill={i === 3 ? C.primary : C.gradTo} opacity={0.5 + i * 0.16} />;
            })}
            <line x1={-8} y1={344} x2={268} y2={344} stroke={C.line} strokeWidth={4} strokeLinecap="round" />
            <Ic n="flag" x={216} y={-26} size={52} color={C.coral} fill={C.coral} sw={2} />
          </g>
        </Au>
      )}
    </g>
  );
};

/* ───────── roads: eight weeks, and the whole journey ───────── */
export const Road: React.FC<HP & { v: 'weeks' | 'journey' }> = ({ t, u, v }) => {
  const n = v === 'weeks' ? 8 : 4;
  const pts = Array.from({ length: n }, (_, i) => [70 + (i * 660) / (n - 1), 330 + (i % 2 ? -70 : 70) + (v === 'journey' ? (i % 2 ? -10 : 10) : 0)] as const);
  const cur = Math.min(n - 1, u * n * 1.05);
  const wi = Math.floor(cur);
  const wx = lerp(pts[wi][0], pts[Math.min(n - 1, wi + 1)][0], cur - wi);
  const wy = lerp(pts[wi][1], pts[Math.min(n - 1, wi + 1)][1], cur - wi);
  const JI: [string, string][] = [['search', 'Tìm hiểu'], ['edit', 'Thực hành'], ['camera', 'Xác minh'], ['trophy', 'Trình bày']];
  return (
    <g>
      <path d={`M${pts.map(([x, y]) => `${x} ${y}`).join(' L')}`} fill="none" stroke={C.line} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M${pts.map(([x, y]) => `${x} ${y}`).join(' L')}`} fill="none" stroke={C.gradTo} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - cur / (n - 1)} />
      {pts.map(([x, y], i) => {
        const done = i < cur;
        const lit = i === Math.round(cur);
        const r = v === 'weeks' ? 38 : 62;
        return (
          <Ap key={i} t={t} d={i * 5} sc={0.5}>
            <circle cx={x} cy={y + 6} r={r} fill="rgba(31,36,41,0.10)" />
            <circle cx={x} cy={y} r={r} fill={lit ? C.primary : done ? C.okBg : '#fff'} stroke={lit ? C.primary : done ? C.ok : C.line} strokeWidth={4} />
            {v === 'weeks' ? <Label x={x} y={y + 9} text={`T${i + 1}`} size={26} color={lit ? '#fff' : done ? C.ok : C.sub} /> : <Ic n={JI[i][0]} x={x - 28} y={y - 28} size={56} color={lit ? '#fff' : done ? C.ok : C.primary} sw={2.6} />}
            {v === 'journey' && <Label x={x} y={y + r + 36} text={JI[i][1]} size={26} />}
          </Ap>
        );
      })}
      <g transform={`translate(${wx} ${wy - (v === 'weeks' ? 98 : 150)})`}><Fl t={t} amp={4}><Person x={0} y={0} s={0.5} style="bun" mouth="open" /></Fl></g>
      {v === 'weeks' && <Ap t={t} d={20}><g transform="translate(640 60)"><Ic n="trophy" size={72} color={C.warn} fill={C.hookKey} sw={2} /></g></Ap>}
      {v === 'weeks' && <Ap t={t} d={10}><g transform="translate(60 60)"><Ic n="phone" size={64} color={C.primary} sw={2.2} /></g></Ap>}
    </g>
  );
};

/* ───────── goal: find the right device ───────── */
export const Goal: React.FC<HP> = ({ t, u }) => {
  const dart = prog(u, 0.25, 0.45);
  return (
    <g>
      <Ap t={t} d={0} sc={0.6}>
        {[250, 190, 130, 70].map((r, i) => <circle key={r} cx={400} cy={300} r={r} fill={i % 2 ? C.soft : '#fff'} stroke={C.line} strokeWidth={4} />)}
      </Ap>
      <Ap t={t} d={8}><g transform="translate(372 270)"><Ic n="phone" size={56} color={C.primary} sw={2.6} /></g></Ap>
      {u > 0.25 && (
        <g transform={`translate(${lerp(720, 400, dart)} ${lerp(40, 296, dart)}) rotate(-135)`} opacity={dart > 0 ? 1 : 0}>
          <path d="M0 0 H110" stroke={C.ink} strokeWidth={6} strokeLinecap="round" />
          <path d="M110 0 l-26 -16 v32z" fill={C.coral} transform="translate(26 0) rotate(180 90 0)" />
          <path d="M96 0 l24 -18 M96 0 l24 18" stroke={C.coral} strokeWidth={8} strokeLinecap="round" />
        </g>
      )}
      <Au u={u} at={0.5} sc={0.4}><g transform={`translate(${lerp(620, 470, prog(u, 0.5, 0.75))} ${lerp(500, 340, prog(u, 0.5, 0.75))})`}><Magnifier x={0} y={0} s={1} r={-8} /></g></Au>
      <Au u={u} at={0.7} dy={20}><Pill x={90} y={500} text="ID khớp" fill={C.okBg} color={C.ok} size={28} /></Au>
    </g>
  );
};
