import React from 'react';
import { C, Ap, Fl, Ic, Card, Bars, Pill, Label, Bubble, Badge, Person, Robot, Doc, Folder, Sheet, Magnifier, Ladybug, prog } from './art';
import { HP, lerp, Au } from './web';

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
          <Ic n="laptop" x={14} y={14} size={34} />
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
  const pts = Array.from({ length: n }, (_, i) => [(v === 'journey' ? 120 : 70) + (i * (v === 'journey' ? 560 : 660)) / (n - 1), 330 + (i % 2 ? -70 : 70) + (v === 'journey' ? (i % 2 ? -10 : 10) : 0)] as const);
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
      <g transform={`translate(${wx} ${wy - (v === 'weeks' ? 118 : 160)})`}><Fl t={t} amp={4}><Person x={0} y={0} s={0.5} style="bun" mouth="open" /></Fl></g>
      {v === 'weeks' && <Ap t={t} d={20}><g transform="translate(640 60)"><Ic n="trophy" size={72} color={C.warn} fill={C.hookKey} sw={2} /></g></Ap>}
      {v === 'weeks' && <Ap t={t} d={10}><g transform="translate(60 60)"><Ic n="laptop" size={64} color={C.primary} sw={2.2} /></g></Ap>}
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
      <Ap t={t} d={8}><g transform="translate(372 270)"><Ic n="laptop" size={56} color={C.primary} sw={2.6} /></g></Ap>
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
