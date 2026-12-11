import React from 'react';
import { C, Fl, Ic, Card, Bars, Label, Bubble, Badge, Person, Robot, Doc, Sheet, Magnifier, Cursor, Ladybug, prog } from './art';
import { HP, lerp, Au, Chip, Call, Lap, App, Win, winW, winH, Badge2, Note } from './web';
import { Who } from './Heroes';
import { ChipRow } from './Vig';

/* ───────── people ───────── */
export const LeadTest: React.FC<HP> = ({ t, u }) => (
  <g>
    <Au u={u} at={0.02} dy={-20}><Chip x={400} y={22} mid text="Kiểm tra AI Mentor" icon="check" size={30} fill={C.primary} color="#fff" /></Au>
    <Who k="lead" x={110} y={290} s={1.1} talk t={t} u={u} />
    <Au u={u} at={0.08} dx={40}><Robot x={690} y={280} s={1.2} t={t} talk={u > 0.5} /></Au>
    {[1, 2, 3].map((n) => (
      <Au key={n} u={u} at={0.2 + n * 0.2} sc={0.5}>
        <g transform={`translate(${270 + (n - 1) * 130} 300)`}>
          <circle r={50} cy={6} fill="rgba(31,36,41,0.10)" /><circle r={50} fill={n === 1 ? C.primary : n === 2 ? C.gradTo : C.ok} />
          <text textAnchor="middle" dominantBaseline="central" y={2} fontSize={50} fontWeight={800} fill="#fff">{n}</text>
        </g>
      </Au>
    ))}
    <Au u={u} at={0.8} dy={20}><Label x={400} y={430} text="Ba câu hỏi" size={30} /></Au>
  </g>
);
export const QuizBot: React.FC<HP> = ({ t, u }) => (
  <g>
    <Au u={u} at={0.02} dx={-30}><Robot x={170} y={290} s={1.3} t={t} talk={u < 0.5} /></Au>
    <Au u={u} at={0.15} dx={30}>
      <Card x={320} y={60} w={430} h={400} r={30}>
        <Chip x={24} y={20} text="Quiz" icon="question" size={26} />
        <Bars x={30} y={100} w={360} n={2} gap={22} h={12} />
        {['A', 'B', 'C'].map((l, i) => {
          const pick = i === 1 && u > 0.6;
          return (
            <g key={l} transform={`translate(24 ${186 + i * 76})`}>
              <rect width={382} height={60} rx={20} fill={pick ? C.okBg : '#fff'} stroke={pick ? C.ok : C.line} strokeWidth={3} />
              <circle cx={34} cy={30} r={20} fill={pick ? C.ok : C.soft} />
              <text x={34} y={31} textAnchor="middle" dominantBaseline="central" fontSize={22} fontWeight={800} fill={pick ? '#fff' : C.primary}>{l}</text>
              <rect x={72} y={26} width={200 + i * 20} height={9} rx={4.5} fill={C.line} />
              {pick && <Badge2 x={346} y={30} r={18} />}
            </g>
          );
        })}
      </Card>
    </Au>
  </g>
);
export const QuizAsk: React.FC<HP> = ({ t, u }) => (
  <g>
    <Who k="qa" x={140} y={290} t={t} u={u} />
    <Au u={u} at={0.15} dx={-20}><Bubble x={230} y={90} w={340} h={110} tail="l"><Ic n="question" x={22} y={28} size={54} color={C.primary} sw={2.8} /><text x={96} y={56} dominantBaseline="central" fontSize={30} fontWeight={800} fill={C.ink}>Cho em một quiz</text></Bubble></Au>
    <Au u={u} at={0.1} dx={40}><Robot x={660} y={290} s={1.15} t={t} talk={u > 0.5} /></Au>
    <Au u={u} at={0.55} dy={30}><Card x={280} y={310} w={290} h={150} r={26}><Ic n="spark" x={22} y={22} size={40} color={C.gradTo} /><Bars x={30} y={84} w={230} n={2} gap={22} h={12} /></Card></Au>
  </g>
);
export const Explain: React.FC<HP> = ({ t, u }) => (
  <g>
    <Who k="qa" x={130} y={290} talk t={t} u={u} say="flag" />
    <Au u={u} at={0.1} dy={20}><Fl t={t} amp={3} ph={1}><Person x={670} y={290} s={1.2} flip style="cap" skin={C.skin3} shirt={C.coral} /></Fl><Chip x={670} y={448} mid text="Người mới" size={22} fill="#fff" color={C.coral} /></Au>
    <Au u={u} at={0.2} dy={30}><Win x={244} y={170} s={0.5}><App view={u > 0.55 ? 'detail' : 'list'} hi={1} showId /></Win></Au>
    <Au u={u} at={0.5} sc={0.5}><g transform="translate(670 170)"><circle r={36} fill={C.hookKey} /><Ic n="question" x={-20} y={-20} size={40} color={C.ink} sw={3} /></g></Au>
  </g>
);
export const Variant: React.FC<HP> = ({ t, u }) => (
  <g>
    <Who k="lead" x={90} y={290} s={1.05} talk t={t} u={u} />
    {[['db', 'Dữ liệu khác', 230], ['person', 'Tài khoản khác', 530]].map(([ic, lb, x], i) => (
      <Au key={lb as string} u={u} at={0.2 + i * 0.25} dy={30}>
        <Card x={x as number} y={130} w={240} h={260} r={28}>
          <circle cx={120} cy={90} r={52} fill={C.soft} /><Ic n={ic as string} x={90} y={60} size={60} color={C.primary} sw={2.6} />
          <text x={120} y={188} textAnchor="middle" dominantBaseline="central" fontSize={25} fontWeight={800} fill={C.ink}>{lb}</text>
        </Card>
      </Au>
    ))}
    <Au u={u} at={0.45} sc={0.5}><g transform={`translate(512 260) rotate(${t * 2})`}><circle r={0} /></g><Ic n="swap" x={478} y={238} size={44} color={C.gradTo} sw={3} /></Au>
  </g>
);
export const Review2: React.FC<HP> = ({ t, u }) => (
  <g>
    <Who k="lead" x={100} y={270} s={1.05} t={t} u={u} />
    <Who k="qa" x={700} y={270} s={1.05} flip t={t} u={u} at={0.1} />
    <Au u={u} at={0.15} dy={30}><Sheet x={240} y={70} w={320} h={300} cols={3} rows={4} newCol={1} ticks={[0, 1, 2, 3]} /></Au>
    <Au u={u} at={0.6} dy={20}><Chip x={400} y={430} mid text="Feedback đã được áp dụng" icon="check" size={26} fill={C.okBg} color={C.ok} /></Au>
  </g>
);
export const Reviewer: React.FC<HP & { text: string; icon: string }> = ({ t, u, text, icon }) => (
  <g>
    <Who k="lead" x={140} y={270} s={1.2} t={t} u={u} />
    <Au u={u} at={0.15} dy={30}><Fl t={t} amp={3}><Doc x={330} y={90} w={270} h={340} lines={9} hi={u > 0.4 ? [1, 2] : []} title="Ghi chú" /></Fl></Au>
    {u > 0.3 && <Cursor x={lerp(660, 560, prog(u, 0.3, 0.6))} y={lerp(430, 190, prog(u, 0.3, 0.6))} tap={prog(u, 0.6, 0.7)} />}
    <Au u={u} at={0.55} dy={20}><Chip x={400} y={490} mid text={text} icon={icon} size={27} fill={C.primary} color="#fff" /></Au>
  </g>
);
export const Receiver: React.FC<HP> = ({ t, u }) => (
  <g>
    <Who k="qa" x={140} y={270} s={1.2} t={t} u={u} />
    <Au u={u} at={0.15} dy={30}>
      <Card x={310} y={70} w={430} h={340} r={28}>
        <Chip x={22} y={18} text="Task Smartphone" icon="list" size={24} />
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(24 ${92 + i * 76})`}>
            <rect width={382} height={60} rx={16} fill={i === 1 && u > 0.5 ? C.hookKey : C.soft} opacity={i === 1 && u > 0.5 ? 0.7 : 1} />
            <circle cx={30} cy={30} r={16} fill={i === 0 ? C.ok : i === 1 ? C.warn : C.line} />
            <Bars x={62} y={20} w={250} n={2} gap={16} h={9} />
          </g>
        ))}
      </Card>
    </Au>
    {u > 0.2 && <Cursor x={lerp(700, 600, prog(u, 0.2, 0.55))} y={lerp(440, 235, prog(u, 0.2, 0.55))} tap={prog(u, 0.55, 0.65)} />}
    <Au u={u} at={0.6} dy={20}><Chip x={525} y={450} mid text="Tiếp tục từ đây" icon="flag" size={27} fill={C.primary} color="#fff" /></Au>
  </g>
);
export const Authority: React.FC<HP> = ({ t, u }) => (
  <g>
    <Who k="pm" x={110} y={290} s={1.05} t={t} u={u} />
    <Who k="lead" x={690} y={290} s={1.05} flip t={t} u={u} at={0.1} />
    <Au u={u} at={0.15} dy={30}>
      <Card x={240} y={90} w={320} h={340} r={30}>
        <circle cx={160} cy={100} r={58} fill={C.soft} /><Ic n="person" x={128} y={68} size={64} color={C.primary} sw={2.6} />
        <text x={160} y={216} textAnchor="middle" dominantBaseline="central" fontSize={28} fontWeight={800} fill={C.ink}>Ai chốt kết quả?</text>
        <Chip x={160} y={262} mid text="Theo quy trình" icon="shield" size={24} fill={C.okBg} color={C.ok} />
        {u > 0.6 && <Badge2 x={270} y={40} r={26} />}
      </Card>
    </Au>
  </g>
);

/* ───────── documents and boards ───────── */
export const DocCheck: React.FC<HP> = ({ t, u }) => (
  <g>
    <Au u={u} at={0.02} dy={30}><Doc x={250} y={60} w={300} h={380} lines={10} hi={u > 0.4 ? [3, 4] : []} title="Tài liệu được dẫn" /></Au>
    <Au u={u} at={0.2} dx={40}><g transform={`translate(${lerp(560, 470, prog(u, 0.2, 0.6))} ${lerp(420, 230, prog(u, 0.2, 0.6))})`}><Magnifier x={0} y={0} s={1} r={-8} /></g></Au>
    {u > 0.65 && <Au u={u} at={0.7} sc={0.4}><Badge2 x={590} y={90} r={34} /></Au>}
    <Au u={u} at={0.1} dy={20}><Chip x={400} y={492} mid text="Kiểm tra lại nguồn" icon="search" size={27} /></Au>
  </g>
);
export const GapBoard: React.FC<HP> = ({ t, u }) => (
  <g>
    <Au u={u} at={0.02} dy={30}>
      <Card x={90} y={60} w={620} h={400} r={30}>
        <Chip x={26} y={22} text="Knowledge Gaps" icon="list" size={28} />
        {[0, 1, 2].map((i) => {
          const lit = i === 1;
          return (
            <g key={i} transform={`translate(26 ${104 + i * 100})`}>
              <rect width={568} height={82} rx={22} fill={lit ? C.warnBg : '#fff'} stroke={lit ? C.warn : C.line} strokeWidth={lit ? 4 : 3} />
              <circle cx={44} cy={41} r={20} fill={lit ? C.warn : C.soft} />
              {lit ? <Ic n="question" x={32} y={29} size={24} color="#fff" sw={3.4} /> : <Ic n="check" x={32} y={29} size={24} color={C.ok} sw={3.4} />}
              <rect x={82} y={30} width={lit ? 120 : 230} height={9} rx={4.5} fill={C.line} /><rect x={82} y={48} width={lit ? 80 : 150} height={8} rx={4} fill={C.line} />
              {lit && u > 0.3 && <Au u={u} at={0.3} dx={20}><Chip x={238} y={19} text="Needs Clarification" size={24} fill="#fff" color={C.warn} stroke={C.warn} /></Au>}
            </g>
          );
        })}
      </Card>
    </Au>
  </g>
);
export const Channel: React.FC<HP> = ({ t, u }) => (
  <g>
    <Au u={u} at={0.02} dy={30}>
      <Card x={90} y={40} w={620} h={430} r={30}>
        <Chip x={26} y={20} text="Kênh onboarding" icon="users" size={26} />
        {[[C.skin1, 280], [C.skin3, 360], [C.skin2, 300]].map(([sk, w], i) => (
          <Au key={i} u={u} at={0.18 + i * 0.22} dx={i === 1 ? 30 : -30}>
            <g transform={`translate(26 ${104 + i * 112})`}>
              <circle cx={30} cy={36} r={28} fill={sk as string} />
              <rect x={74} width={w as number} height={72} rx={22} fill={i === 2 ? C.okBg : C.soft} />
              <Bars x={96} y={20} w={(w as number) - 46} n={2} gap={18} h={10} color={i === 2 ? C.ok : C.gradTo} />
              {i === 2 && u > 0.7 && <Badge2 x={74 + (w as number) + 30} y={36} r={20} />}
            </g>
          </Au>
        ))}
      </Card>
    </Au>
  </g>
);
export const PointUpdate: React.FC<HP> = ({ t, u }) => (
  <g>
    <Au u={u} at={0.02} dy={30}>
      <Card x={110} y={40} w={580} h={440} r={30}>
        <Chip x={26} y={22} text="Task Smartphone" icon="list" size={28} />
        {['Hôm qua', 'Giữa tuần', 'Hôm nay'].map((d, i) => (
          <g key={d} transform={`translate(26 ${110 + i * 108})`}>
            <rect width={528} height={90} rx={22} fill={i === 1 && u > 0.55 ? C.hookKey : C.soft} opacity={i === 1 && u > 0.55 ? 0.8 : 1} />
            <circle cx={44} cy={45} r={24} fill={i === 1 ? C.warn : C.primary} /><Ic n="edit" x={32} y={33} size={24} color="#fff" sw={3} />
            <text x={90} y={30} dominantBaseline="central" fontSize={24} fontWeight={800} fill={C.ink}>{d}</text>
            <Bars x={90} y={50} w={380} n={2} gap={16} h={9} color={C.line} />
          </g>
        ))}
      </Card>
    </Au>
    {u > 0.2 && <Cursor x={lerp(700, 480, prog(u, 0.2, 0.55))} y={lerp(500, 330, prog(u, 0.2, 0.55))} tap={prog(u, 0.55, 0.65)} />}
  </g>
);
export const WeekSheet: React.FC<HP & { week: 4 | 7 }> = ({ t, u, week }) => (
  <g>
    <Au u={u} at={0.02} dy={-20}><Chip x={400} y={20} mid text={`Tuần ${week}`} icon="cal" size={32} fill={week === 7 ? C.primary : '#fff'} color={week === 7 ? '#fff' : C.primary} stroke={C.line} /></Au>
    <Au u={u} at={0.1} dy={30}><Fl t={t} amp={3}><Sheet x={150} y={100} w={500} h={300} cols={week === 4 ? 2 : 4} rows={4} ticks={week === 4 ? [0] : [0, 1, 2, 3]} newCol={week === 7 ? 1 : -1} /></Fl></Au>
    {week === 4 ? <Au u={u} at={0.5} dy={20}><Chip x={400} y={440} mid text="Mới ghi tên thiết bị" icon="question" size={28} fill={C.warnBg} color={C.warn} /></Au> : <ChipRow u={u} y={440} items={[['list', 'ID'], ['layers', 'Build'], ['camera', 'Evidence']]} size={28} from={0.3} />}
  </g>
);
export const Compare: React.FC<HP> = ({ t, u }) => (
  <g>
    <Au u={u} at={0.02} dx={-30}><Doc x={70} y={40} w={230} h={310} lines={7} title="Bug cũ" accent={C.coral} /></Au>
    <Au u={u} at={0.15} dx={30}><Doc x={500} y={40} w={230} h={310} lines={7} title="Task" /></Au>
    <Au u={u} at={0.3} sc={0.4}><g transform="translate(400 195)"><circle r={44} fill={C.hookKey} /><Ic n="swap" x={-24} y={-24} size={48} color={C.ink} sw={2.8} /></g></Au>
    <ChipRow u={u} y={420} items={[['db', 'Dữ liệu'], ['layers', 'Build'], ['doc', 'Yêu cầu']]} size={28} from={0.4} />
  </g>
);
export const BugRead: React.FC<HP> = ({ t, u }) => (
  <g>
    <Au u={u} at={0.02} dy={30}><Doc x={90} y={90} w={250} h={340} lines={8} title="Bug cũ" accent={C.coral} /></Au>
    <Au u={u} at={0.1} sc={0.5}><Ladybug x={320} y={100} s={0.95} r={14} /></Au>
    <Who k="qa" x={650} y={300} s={1.15} flip talk t={t} u={u} at={0.2} />
    <Au u={u} at={0.3} dx={20}><Bubble x={370} y={290} w={230} h={100} tail="r"><Ic n="chat" x={18} y={26} size={44} color={C.primary} /><text x={134} y={50} textAnchor="middle" dominantBaseline="central" fontSize={26} fontWeight={800} fill={C.ink}>Kể lại</text></Bubble></Au>
  </g>
);
export const Missing: React.FC<HP> = ({ t, u }) => (
  <g>
    <Au u={u} at={0.02} dy={20}>
      <rect x={180} y={60} width={440} height={320} rx={30} fill={C.soft} stroke={C.gradTo} strokeWidth={6} strokeDasharray="16 14" />
      <Ic n="laptop" x={320} y={140} size={160} color={C.gradTo} sw={1.4} />
      <g transform="translate(560 90)"><circle r={36} fill={C.coral} /><Ic n="x" x={-18} y={-18} size={36} color="#fff" sw={4} /></g>
    </Au>
    <Au u={u} at={0.4} dy={20}><Chip x={400} y={430} mid text="Thiếu smartphone mẫu" icon="list" size={30} fill={C.warnBg} color={C.warn} /></Au>
  </g>
);
export const ScreenFlow: React.FC<HP> = ({ t, u }) => (
  <g>
    <Au u={u} at={0.02} dy={-20}><Chip x={400} y={36} mid text="Một thay đổi" icon="spark" size={32} fill={C.primary} color="#fff" /></Au>
    {[
      [20, 'list', 'Danh sách'],
      [292, 'detail', 'Chi tiết'],
      [564, 'menu', 'Màn hình khác'],
    ].map(([x, v, lb], i) => (
      <Au key={lb as string} u={u} at={0.12 + i * 0.25} dy={30}><Fl t={t} amp={3} ph={i}><Win x={x as number} y={150} s={0.34} label={lb as string}><App view={v as 'list'} hi={1} nav={i === 2 ? 3 : 2} showId /></Win></Fl></Au>
    ))}
    {[236, 508].map((x, i) => (
      <Au key={x} u={u} at={0.3 + i * 0.25}><path d={`M${x + 8} 232 H${x + 40}`} stroke={C.gradTo} strokeWidth={7} strokeLinecap="round" /><path d={`M${x + 30} 216 L${x + 46} 232 L${x + 30} 248`} fill="none" stroke={C.gradTo} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" /></Au>
    ))}
  </g>
);
export const Shutter: React.FC<HP> = ({ t, u }) => {
  const flash = Math.max(0, 1 - Math.abs(u - 0.4) * 18);
  return (
    <g>
      <Lap t={t} y={80} s={0.82} view="detail" showId hiId value="Giá trị B" changed />
      {flash > 0 && <rect x={80} y={120} width={640} height={340} rx={20} fill="#fff" opacity={flash * 0.9} />}
      <Au u={u} at={0.2} sc={0.5}><g transform="translate(690 90)"><circle r={42} fill={C.primary} /><Ic n="camera" x={-22} y={-22} size={44} color="#fff" sw={2.6} /></g></Au>
      <Au u={u} at={0.5} dy={20}><Chip x={400} y={520} mid text="Evidence ở từng điểm xác minh" icon="camera" size={26} fill="#fff" stroke={C.line} /></Au>
    </g>
  );
};
export const Tabs: React.FC<HP> = ({ t, u }) => (
  <g>
    <Lap t={t} y={110} view="detail" showId hiId />
    <ChipRow u={u} y={34} items={[['list', 'Task'], ['doc', 'Tài liệu'], ['camera', 'Evidence']]} size={28} />
  </g>
);
export const MentorDoc: React.FC<HP> = ({ t, u }) => (
  <g>
    <Au u={u} at={0.02} dx={-30}><Robot x={140} y={300} s={1.1} t={t} talk={u < 0.4} /></Au>
    <Au u={u} at={0.15} dy={30}><Doc x={250} y={110} w={200} h={300} lines={8} hi={[2, 3]} title="Tài liệu" /></Au>
    <Au u={u} at={0.45}><path d="M456 260 H486" stroke={C.gradTo} strokeWidth={7} strokeLinecap="round" /></Au>
    <Au u={u} at={0.5} dx={30}><Win x={492} y={170} s={0.48}><App view="list" hi={1} /></Win></Au>
    <Au u={u} at={0.65} dy={20}><Chip x={642} y={410} mid text="Môi trường QA" icon="shield" size={24} fill={C.okBg} color={C.ok} /></Au>
  </g>
);
