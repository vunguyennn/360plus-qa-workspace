import React from 'react';
import { C, Fl, Ic, Card, Bars, Pill, Label, Bubble, Badge, Doc, Sheet, Magnifier, Folder, Ladybug, Cursor, prog } from '../smartphone/art';
import { HP, Au, Chip, chipW, Win, winW, winH, Note, Chain, Badge2, Call, lerp } from '../smartphone/web';
import { GptApp } from '../smartphone/web';
import { BcLap, BcWin, BcApp, BcProps, Who2, Codex, ClockFace, Stat, Role } from './Bc';

export type Tone = 'ok' | 'warn' | 'bad' | 'hook' | 'info' | 'solid';
export const TONE: Record<Tone, [string, string]> = {
  ok: [C.okBg, C.ok], warn: [C.warnBg, C.warn], bad: [C.coralBg, C.coral], hook: [C.hookKey, C.ink], info: [C.soft, C.primary], solid: [C.primary, '#fff'],
};

/* A centred row of chips that appear one after another. */
export const Chips: React.FC<{ u: number; items: [string, string, Tone?][]; y: number; size?: number; at?: number; gap?: number }> = ({ u, items, y, size = 26, at = 0.3, gap = 14 }) => {
  const w = items.map(([ic, tx]) => chipW(tx, size, !!ic));
  const total = w.reduce((a, b) => a + b, 0) + gap * (items.length - 1);
  let x = 400 - total / 2;
  return (
    <g>
      {items.map(([ic, tx, tone = 'info'], i) => {
        const cx = x;
        x += w[i] + gap;
        return <Au key={i} u={u} at={at + i * 0.18} dy={14}><Chip x={cx} y={y} text={tx} icon={ic} size={size} fill={TONE[tone][0]} color={TONE[tone][1]} /></Au>;
      })}
    </g>
  );
};
export const Top: React.FC<{ u: number; text: string; icon?: string; tone?: Tone; y?: number; size?: number; at?: number }> = ({ u, text, icon, tone = 'solid', y = 20, size = 30, at = 0.02 }) => (
  <Au u={u} at={at} dy={-14}><Chip x={400} y={y} mid text={text} icon={icon} size={size} fill={TONE[tone][0]} color={TONE[tone][1]} /></Au>
);

/* ───────── message from dev / reply from QA ───────── */
export const ChatCard: React.FC<HP & { v: 'in' | 'out'; s?: number; y?: number }> = ({ t, u, v, s = 1, y = 50 }) => {
  const lines = v === 'in' ? ['Build mới lên QA rồi.', 'Schedule for Later đã đổi.', 'Trước 15:30 báo mình nhé.'] : ['Build A thiếu thông báo', 'khi nhập giờ đã qua.', 'Kèm bước tái hiện và ảnh.', 'Luồng lưu nháp vẫn đúng.'];
  const h = 120 + lines.length * 56;
  const col = v === 'in' ? C.coral : C.primary;
  return (
    <g transform={`translate(${400 - 270 * s} ${y}) scale(${s})`}>
      <Au u={u} at={0.02} dy={26}>
        <Fl t={t} amp={3}>
          <Card x={0} y={0} w={540} h={h} r={30}>
            <circle cx={58} cy={58} r={34} fill={col} />
            <Ic n="person" x={38} y={38} size={40} color="#fff" sw={2.8} />
            <text x={108} y={46} dominantBaseline="central" fontSize={30} fontWeight={800} fill={C.ink}>{v === 'in' ? 'Dev' : 'QA'}</text>
            <text x={108} y={78} dominantBaseline="central" fontSize={22} fontWeight={700} fill={C.sub}>{v === 'in' ? 'Tin nhắn' : 'Phản hồi'}</text>
            {v === 'in' ? <Chip x={350} y={30} text="14:00" icon="clock" size={26} fill={C.soft} color={C.primary} /> : <Chip x={308} y={30} text="Kèm ảnh" icon="camera" size={26} fill={C.okBg} color={C.ok} />}
            {lines.map((l, i) => (
              <Au key={i} u={u} at={0.12 + i * 0.16} dx={-16}>
                <text x={34} y={132 + i * 56} dominantBaseline="central" fontSize={30} fontWeight={800} fill={C.ink} letterSpacing="-0.02em">{l}</text>
              </Au>
            ))}
          </Card>
        </Fl>
      </Au>
      {v === 'in' && <Au u={u} at={0.7} dy={14}><Chip x={270} y={h + 30} mid text="Hạn phản hồi 15:30" icon="flag" size={30} fill={C.hookKey} color={C.ink} /></Au>}
    </g>
  );
};

export const TimeBar: React.FC<HP> = ({ t, u }) => {
  const p = prog(u, 0.1, 0.7);
  return (
    <g>
      <Au u={u} at={0.02} dy={-14}><Chip x={400} y={30} mid text="1 giờ 30 phút" icon="clock" size={32} fill={C.hookKey} color={C.ink} /></Au>
      <rect x={80} y={170} width={640} height={26} rx={13} fill={C.line} />
      <rect x={80} y={170} width={Math.max(26, 640 * p)} height={26} rx={13} fill={C.gradTo} />
      <g transform={`translate(${80 + 640 * p} 183)`}><circle r={30} fill="#fff" stroke={C.primary} strokeWidth={5} /><Ic n="clock" x={-17} y={-17} size={34} color={C.primary} sw={2.8} /></g>
      <Label x={80} y={150} text="14:00" size={34} anchor="start" />
      <Label x={720} y={150} text="15:30" size={34} anchor="end" />
      <Au u={u} at={0.45} dy={20}><Chip x={400} y={262} mid text="Đủ bằng chứng để phản hồi" icon="camera" size={30} fill={C.primary} color="#fff" /></Au>
      <Au u={u} at={0.62}><Label x={400} y={372} text="10 bước theo dõi" size={30} color={C.sub} /></Au>
      {Array.from({ length: 10 }, (_, i) => (
        <Au key={i} u={u} at={0.64 + i * 0.03} sc={0.5}>
          <g transform={`translate(${76 + i * 72} 440)`}>
            <circle r={29} fill={i === 9 ? C.ok : '#fff'} stroke={i === 9 ? C.ok : C.gradTo} strokeWidth={4} />
            <text textAnchor="middle" dominantBaseline="central" y={1} fontSize={26} fontWeight={800} fill={i === 9 ? '#fff' : C.primary}>{i + 1}</text>
          </g>
        </Au>
      ))}
    </g>
  );
};

export const AdoToForm: React.FC<HP> = ({ t, u }) => (
  <g>
    <Au u={u} at={0.02} dx={-30}>
      <Fl t={t} amp={3}>
        <Card x={14} y={120} w={290} h={330} r={26}>
          <path d="M0 52 V26 Q0 0 26 0 H264 Q290 0 290 26 V52z" fill="#2B6CB0" />
          <text x={24} y={28} dominantBaseline="central" fontSize={25} fontWeight={800} fill="#fff">Azure DevOps</text>
          <Pill x={20} y={76} text="User Story" fill={C.okBg} color={C.ok} size={24} />
          <text x={20} y={150} fontSize={26} fontWeight={800} fill={C.ink}>Broadcast Event</text>
          <text x={20} y={186} fontSize={26} fontWeight={800} fill={C.primary}>Schedule for Later</text>
          <Bars x={20} y={228} w={250} n={3} gap={20} h={10} />
          <Chip x={20} y={310} text="Task" icon="list" size={22} />
        </Card>
      </Fl>
    </Au>
    <Au u={u} at={0.3}><path d="M318 290 H386" stroke={C.gradTo} strokeWidth={7} strokeLinecap="round" strokeDasharray="2 12" /><path d="M372 276 L388 290 L372 304" fill="none" stroke={C.gradTo} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" /></Au>
    <Au u={u} at={0.4} dx={30}><BcWin t={t} x={404} y={150} s={0.62} label="Trang 360 Plus" view="form" hiBtn={3} /></Au>
  </g>
);

export const ClockForm: React.FC<HP & { h?: number; m?: number; sec?: number; when: string; label: string; q?: boolean }> = ({ t, u, h = 14, m = 0, sec, when, label, q = true }) => (
  <g>
    <Au u={u} at={0.02} dx={-30}><ClockFace x={150} y={250} r={92} h={h} m={m} sec={sec} /></Au>
    <Au u={u} at={0.2} dy={14}><Chip x={150} y={380} mid text={label} icon="clock" size={label.length > 8 ? 24 : 30} fill={C.hookKey} color={C.ink} /></Au>
    <Au u={u} at={0.15} dx={30}><BcWin t={t} x={316} y={130} s={0.6} view="form" when={when} hiField label="Form Schedule" /></Au>
    {q && <Au u={u} at={0.5} sc={0.4}><g transform="translate(285 200)"><circle r={34} fill={C.hookKey} /><Ic n="question" x={-19} y={-19} size={38} color={C.ink} sw={3.2} /></g></Au>}
  </g>
);

/* A time axis: now in the middle. */
export const TimeAxis: React.FC<HP & { v: 'zone' | 'pts' }> = ({ t, u, v }) => (
  <g>
    <Au u={u} at={0.02}><rect x={60} y={288} width={680} height={14} rx={7} fill={C.line} /></Au>
    {v === 'zone' ? (
      <g>
        <Au u={u} at={0.15} dx={-20}><rect x={50} y={218} width={290} height={50} rx={14} fill={C.coralBg} /><Label x={195} y={252} text="Giờ đã qua · báo lỗi" size={25} color={C.coral} /></Au>
        <Au u={u} at={0.4} dx={20}><rect x={460} y={218} width={290} height={50} rx={14} fill={C.okBg} /><Label x={605} y={252} text="Tương lai · hợp lệ" size={25} color={C.ok} /></Au>
      </g>
    ) : (
      <g>
        <Au u={u} at={0.15} sc={0.4}><g transform="translate(170 295)"><circle r={36} fill={C.coral} /><Ic n="x" x={-20} y={-20} size={40} color="#fff" sw={4} /></g></Au>
        <Au u={u} at={0.35} sc={0.4}><g transform="translate(630 295)"><circle r={36} fill={C.ok} /><Ic n="check" x={-20} y={-20} size={40} color="#fff" sw={4} /></g></Au>
        <Au u={u} at={0.15} dy={14}><Label x={170} y={232} text="13:30" size={36} /></Au>
        <Au u={u} at={0.35} dy={14}><Label x={630} y={232} text="14:30" size={36} /></Au>
        <Au u={u} at={0.6} dy={14}><Chip x={400} y={400} mid text="Sát giờ hiện tại · chờ BA" icon="clock" size={28} fill={C.soft} color={C.primary} /></Au>
      </g>
    )}
    <Au u={u} at={0.05} sc={0.5}>
      <g transform="translate(400 295)"><circle r={44} fill="#fff" stroke={C.primary} strokeWidth={6} /><Ic n="clock" x={-24} y={-24} size={48} color={C.primary} sw={2.8} /></g>
      <Label x={400} y={366} text="14:00 hiện tại" size={28} />
    </Au>
    {v === 'zone' && <Au u={u} at={0.6} dy={14}><Chip x={400} y={440} mid text="Theo múi giờ User Profile" icon="person" size={28} fill={C.soft} color={C.primary} /></Au>}
  </g>
);

export const DocFan: React.FC<HP> = ({ t, u }) => {
  const items: [string, string][] = [['doc', 'User Story'], ['check', 'Tiêu chí'], ['layers', 'Mockup'], ['shield', 'Business rules']];
  return (
    <g>
      <Top u={u} text="QA đưa cho Codex" icon="spark" />
      {items.map(([ic, lb], i) => (
        <Au key={lb} u={u} at={0.1 + i * 0.16} dy={30}>
          <Fl t={t} amp={3} ph={i}>
            <Doc x={30 + i * 184} y={130} w={160} h={230} lines={6} hi={[1]} r={(i - 1.5) * 3} />
            <circle cx={110 + i * 184} cy={235} r={34} fill="#fff" stroke={C.gradTo} strokeWidth={3} />
            <Ic n={ic} x={92 + i * 184} y={217} size={36} />
          </Fl>
          <Label x={110 + i * 184} y={410} text={lb} size={i === 3 ? 24 : 27} />
        </Au>
      ))}
      <Codex x={400} y={470} s={0.5} t={t} u={u} at={0.7} />
    </g>
  );
};
export const TwoDocs: React.FC<HP & { a: [string, string, string]; b: [string, string, string] }> = ({ t, u, a, b }) => (
  <g>
    {[a, b].map(([title, ic, chip], i) => (
      <Au key={title} u={u} at={0.05 + i * 0.25} dy={30}>
        <Fl t={t} amp={3} ph={i}>
          <Doc x={60 + i * 400} y={50} w={280} h={330} lines={8} hi={[2, 3]} title={title} />
          <circle cx={200 + i * 400} cy={250} r={44} fill="#fff" stroke={C.gradTo} strokeWidth={4} />
          <Ic n={ic} x={176 + i * 400} y={226} size={48} />
        </Fl>
        <Chip x={200 + i * 400} y={410} mid text={chip} icon={ic} size={28} fill={C.soft} color={C.primary} />
      </Au>
    ))}
    <Au u={u} at={0.55} sc={0.4}><g transform="translate(400 215)"><circle r={36} fill={C.hookKey} /><Ic n="link" x={-20} y={-20} size={40} color={C.ink} sw={3} /></g></Au>
  </g>
);
export const TwoClocks: React.FC<HP> = ({ t, u }) => (
  <g>
    <Au u={u} at={0.02} dx={-30}><ClockFace x={190} y={230} r={96} h={14} m={0} /></Au>
    <Au u={u} at={0.3} dx={30}><ClockFace x={610} y={230} r={96} h={8} m={15} color={C.warn} /></Au>
    <Au u={u} at={0.1} dy={14}><Label x={190} y={380} text="Giờ trên máy" size={30} /></Au>
    <Au u={u} at={0.35} dy={14}><Label x={610} y={380} text="Múi giờ tài khoản QA" size={28} /></Au>
    <Au u={u} at={0.55} sc={0.4}><g transform="translate(400 230)"><circle r={40} fill={C.hookKey} /><Ic n="swap" x={-22} y={-22} size={44} color={C.ink} sw={3} /></g></Au>
    <Au u={u} at={0.7} dy={14}><Chip x={400} y={450} mid text="Tương lai tính theo đồng hồ nào?" icon="question" size={28} fill={C.warnBg} color={C.warn} /></Au>
  </g>
);
export const Conflict: React.FC<HP> = ({ t, u }) => (
  <g>
    <Au u={u} at={0.02} dx={-30}><Fl t={t} amp={3}><Doc x={50} y={70} w={260} h={330} lines={8} hi={[2, 3]} title="Tài liệu A" /></Fl></Au>
    <Au u={u} at={0.2} dx={30}><Fl t={t} amp={3} ph={2}><Doc x={490} y={70} w={260} h={330} lines={8} hi={[5, 6]} title="Tài liệu B" accent={C.coral} /></Fl></Au>
    <Au u={u} at={0.45} sc={0.4}><g transform="translate(400 235)"><circle r={44} fill={C.hookKey} /><text textAnchor="middle" dominantBaseline="central" y={2} fontSize={52} fontWeight={800} fill={C.ink}>≠</text></g></Au>
    <Au u={u} at={0.65} dy={14}><Chip x={400} y={450} mid text="Dẫn cả hai đoạn vào câu hỏi" icon="link" size={28} fill={C.primary} color="#fff" /></Au>
  </g>
);

/* People ↔ robot and a speech bubble. */
export type Act = Role | 'codex' | 'ai';
export const Actor: React.FC<{ k: Act; x: number; y: number; s: number; flip?: boolean; t: number; u: number; at?: number; talk?: boolean }> = ({ k, x, y, s, flip, t, u, at, talk }) =>
  k === 'codex' || k === 'ai' ? <Codex x={x} y={y} s={s * 0.85} t={t} u={u} at={at} talk={talk} name={k === 'ai' ? 'AI' : 'Codex'} /> : <Who2 k={k} x={x} y={y} s={s} flip={flip} talk={talk} t={t} u={u} at={at} />;
export const Say: React.FC<HP & { w: Act; l?: Act; lines: string[]; icon?: string }> = ({ t, u, w, l, lines, icon = 'chat' }) => {
  const h = 52 + lines.length * 46;
  return (
    <g>
      <Actor k={w} x={130} y={290} s={1.2} t={t} u={u} talk />
      {l && <Actor k={l} x={680} y={360} s={0.95} flip t={t} u={u} at={0.3} />}
      <Au u={u} at={0.12} dx={-26}>
        <Bubble x={250} y={50} w={500} h={h} tail="l" fill={C.soft} stroke={C.gradTo}>
          <Ic n={icon} x={20} y={h / 2 - 25} size={50} color={C.primary} sw={2.6} />
          {lines.map((ln, i) => <text key={i} x={86} y={36 + i * 46 + 14} dominantBaseline="central" fontSize={27} fontWeight={800} fill={C.ink} letterSpacing="-0.02em">{ln}</text>)}
        </Bubble>
      </Au>
    </g>
  );
};

/* Row of option cards (icon, title, sub). */
export const Cards3: React.FC<HP & { items: [string, string, string?][]; n?: number; tones?: Tone[]; y?: number; hi?: number }> = ({ t, u, items, n = items.length, tones, y = 90, hi = -1 }) => {
  const cw = n === 2 ? 340 : 232;
  const gap = n === 2 ? 40 : 26;
  const x0 = 400 - (n * cw + (n - 1) * gap) / 2;
  return (
    <g>
      {items.slice(0, n).map(([ic, ti, sub], i) => {
        const [bg, fg] = TONE[tones?.[i] ?? 'info'];
        return (
          <Au key={ti + i} u={u} at={0.05 + i * 0.2} dy={30}>
            <g opacity={hi >= 0 && hi !== i ? 0.4 : 1}>
              <Fl t={t} amp={3} ph={i}>
                <Card x={x0 + i * (cw + gap)} y={y} w={cw} h={330} r={28} stroke={hi === i ? C.warn : C.line}>
                  <circle cx={cw / 2} cy={92} r={52} fill={bg} />
                  <Ic n={ic} x={cw / 2 - 28} y={64} size={56} color={fg} sw={2.6} />
                  <text x={cw / 2} y={198} textAnchor="middle" dominantBaseline="central" fontSize={cw > 300 ? 32 : 28} fontWeight={800} fill={C.ink} letterSpacing="-0.02em">{ti}</text>
                  {sub && <Chip x={cw / 2} y={238} mid text={sub} size={cw > 300 ? 25 : 22} fill={bg} color={fg} />}
                  <Bars x={cw / 2 - 70} y={296} w={140} n={1} h={9} />
                </Card>
              </Fl>
            </g>
          </Au>
        );
      })}
    </g>
  );
};

export const SheetBot: React.FC<HP> = ({ t, u }) => {
  const p = prog(u, 0.2, 0.8);
  return (
    <g>
      <Au u={u} at={0.02} dx={-30}><Fl t={t} amp={3}><Sheet x={30} y={120} w={330} h={290} cols={3} rows={5} ticks={[0, 1, 3]} /></Fl></Au>
      <Au u={u} at={0.02} dy={-14}><Chip x={195} y={50} mid text="Bộ case hiện có" icon="list" size={28} fill={C.soft} color={C.primary} /></Au>
      <Au u={u} at={0.1} dy={30}><Doc x={400} y={130} w={160} h={240} lines={7} hi={[1, 2]} title="Yêu cầu" /></Au>
      <Au u={u} at={0.2} dx={30}><Codex x={680} y={250} s={1.0} t={t} u={u} at={0.2} /></Au>
      {u > 0.2 && u < 0.9 && <g transform={`translate(${lerp(110, 480, p)} ${lerp(240, 260, p)})`}><Magnifier x={0} y={0} s={0.8} r={-8} /></g>}
    </g>
  );
};

/* Workbook table: [col1, col2, mark]. */
type WbRow = [string, string, ('ok' | 'gap' | 'wait' | '')?];
export const Wb: React.FC<HP & { head: [string, string]; rows: WbRow[]; hi?: number; still?: boolean }> = ({ t, u, head, rows, hi = -1, still }) => {
  const rh = 78;
  const h = 62 + rows.length * rh;
  const A: React.FC<{ at: number; children?: React.ReactNode }> = ({ at, children }) => (still ? <g>{children}</g> : <Au u={u} at={at} dx={-16}>{children}</Au>);
  return (
    <g transform={`translate(0 ${Math.max(0, (480 - h) / 2) - 10})`}>
      <A at={0.02}>
        <Card x={40} y={40} w={720} h={h} r={26}>
          <path d="M0 56 V26 Q0 0 26 0 H694 Q720 0 720 26 V56z" fill={C.primary} />
          <text x={30} y={29} dominantBaseline="central" fontSize={24} fontWeight={800} fill="#fff">{head[0]}</text>
          <text x={275} y={29} dominantBaseline="central" fontSize={24} fontWeight={800} fill="#fff">{head[1]}</text>
        </Card>
      </A>
      {rows.map(([a, b, mk], i) => {
        const y = 40 + 62 + i * rh - 4;
        const lit = i === hi;
        return (
          <A key={i} at={0.12 + i * 0.14}>
            <g transform={`translate(40 ${y})`} opacity={hi >= 0 && !lit ? 0.45 : 1}>
              <rect x={10} y={0} width={700} height={rh - 10} rx={14} fill={mk === 'gap' ? C.warnBg : lit ? C.soft : '#fff'} stroke={lit ? C.gradTo : mk === 'gap' ? C.warn : C.line} strokeWidth={lit || mk === 'gap' ? 3 : 2} />
              <text x={30} y={(rh - 10) / 2} dominantBaseline="central" fontSize={26} fontWeight={800} fill={C.ink}>{a}</text>
              <text x={275} y={(rh - 10) / 2} dominantBaseline="central" fontSize={26} fontWeight={800} fill={mk === 'gap' ? C.warn : C.sub}>{b}</text>
              {mk === 'ok' && <Badge x={660} y={(rh - 10) / 2} n="check" r={22} />}
              {mk === 'gap' && <Badge x={660} y={(rh - 10) / 2} n="question" r={22} fill={C.warn} />}
              {mk === 'wait' && <Badge x={660} y={(rh - 10) / 2} n="clock" r={22} fill={C.primary} />}
            </g>
          </A>
        );
      })}
    </g>
  );
};

/* Why three cases: a window plus the consequence. */
export const Risk: React.FC<HP & { k: 0 | 1 | 2 }> = ({ t, u, k }) => {
  const P: BcProps[] = [
    { view: 'form', when: '13:30', hiErr: true },
    { view: 'form', when: '14:30', err: true, hiErr: true },
    { view: 'form', hiBtn: 2, press: 2 },
  ];
  const txt = ['Thiếu phản hồi tại bước nhập', 'Bị chặn ngay ở luồng chính', 'Mất cách lưu việc đang làm dở'];
  const ic = ['bell', 'lock', 'save'];
  return (
    <g>
      <Au u={u} at={0.02} dy={20}><BcWin t={t} x={170} y={60} s={0.74} r={k === 1 ? 1 : -1} {...P[k]} /></Au>
      <Au u={u} at={0.3} sc={0.4}><Badge x={170 + winW(0.74) - 10} y={70} n="x" r={32} fill={C.coral} /></Au>
      <Au u={u} at={0.45} dy={16}><Chip x={400} y={60 + winH(0.74) + 50} mid text={txt[k]} icon={ic[k]} size={28} fill={C.coralBg} color={C.coral} /></Au>
    </g>
  );
};

/* One test case written out. */
export const CaseCard: React.FC<HP & { title: string; rows: [string, string, string[]][]; tag?: string }> = ({ t, u, title, rows, tag }) => {
  const rh = (r: [string, string, string[]]) => 54 + r[2].length * 34;
  let y = 96;
  const ys = rows.map((r) => { const v = y; y += rh(r) + 12; return v; });
  const h = y + 14;
  return (
    <g transform={`translate(0 ${Math.max(0, (520 - h) / 2)})`}>
      <Au u={u} at={0.02} dy={26}>
        <Fl t={t} amp={3}>
          <Card x={80} y={10} w={640} h={h} r={28}>
            <Chip x={24} y={22} text={title} icon="list" size={27} fill={C.soft} color={C.primary} />
            {tag && <Chip x={640 - 24 - chipW(tag, 22, false)} y={26} text={tag} size={22} fill={C.okBg} color={C.ok} />}
            {rows.map((r, i) => (
              <Au key={i} u={u} at={0.15 + i * 0.22} dx={20}>
                <g transform={`translate(24 ${ys[i]})`}>
                  <circle cx={28} cy={28} r={28} fill={C.soft} />
                  <Ic n={r[0]} x={13} y={13} size={30} sw={2.6} />
                  <text x={74} y={14} dominantBaseline="central" fontSize={21} fontWeight={800} fill={C.sub}>{r[1]}</text>
                  {r[2].map((ln, j) => <text key={j} x={74} y={46 + j * 34} dominantBaseline="central" fontSize={27} fontWeight={800} fill={C.ink} letterSpacing="-0.02em">{ln}</text>)}
                </g>
              </Au>
            ))}
          </Card>
        </Fl>
      </Au>
    </g>
  );
};
export const CASES: Record<string, { title: string; tag?: string; rows: [string, string, string[]][] }> = {
  past: { title: 'Case · giờ đã qua', rows: [['clock', 'Đầu vào', ['13:30 · đồng hồ 14:00']], ['eye', 'Mong đợi', ['Lỗi "Scheduled date and', 'time must be in the future"']], ['link', 'Nguồn', ['Yêu cầu: giờ ở tương lai']]] },
  future: { title: 'Case · giờ tương lai', rows: [['clock', 'Đầu vào', ['14:30 · đồng hồ 14:00']], ['eye', 'Mong đợi', ['Form chấp nhận giá trị']], ['link', 'Nguồn', ['Yêu cầu: giờ ở tương lai']]] },
  draft: { title: 'Case · lưu nháp', rows: [['edit', 'Đầu vào', ['Schedule for Later,', 'để trống giờ']], ['eye', 'Mong đợi', ['Save as Draft, mở lại', 'thấy đúng bản nháp']], ['link', 'Nguồn', ['Quy tắc Save as Draft']]] },
  copyNew: { title: 'Case · bản sao', rows: [['pin', 'Đầu vào', ['Event mẫu và ID gốc']], ['eye', 'Mong đợi', ['Draft mới, ID khác ID gốc,', 'form Details mở']], ['link', 'Nguồn', ['BA xác nhận (minh họa)']]] },
  copyOrig: { title: 'Case · bản gốc', rows: [['pin', 'Đầu vào', ['Mở lại bằng ID gốc']], ['eye', 'Mong đợi', ['Tiêu đề, trạng thái', 'như trước khi sao chép']], ['link', 'Nguồn', ['BA xác nhận (minh họa)']]] },
};

export const Trio: React.FC<HP & { hi?: number }> = ({ t, u, hi = -1 }) => {
  const W3: [string, BcProps, string][] = [
    ['Giờ đã qua', { view: 'form', when: '13:30', hiErr: true }, 'Có thông báo?'],
    ['Giờ tương lai', { view: 'form', when: '14:30', hiField: true }, 'Form chấp nhận?'],
    ['Lưu nháp', { view: 'form', hiBtn: 2, saved: true }, 'Mở lại được?'],
  ];
  return (
    <g>
      <Top u={u} text="Một form · ba câu hỏi" icon="question" tone="info" size={28} />
      {W3.map(([cap, p, q], i) => (
        <Au key={cap} u={u} at={0.08 + i * 0.16} dy={26}>
          <g opacity={hi >= 0 && hi !== i ? 0.35 : 1}>
            <BcWin t={t} x={10 + i * 264} y={120} s={0.4} label={cap} {...p} />
            <Chip x={136 + i * 264} y={400} mid text={q} size={24} fill={hi === i ? C.hookKey : C.soft} color={hi === i ? C.ink : C.primary} />
          </g>
        </Au>
      ))}
    </g>
  );
};

/* Report table. */
const NAMES = ['Giờ đã qua', 'Giờ tương lai', 'Lưu nháp', 'Thiếu điều kiện chạy', 'Sát giờ hiện tại'];
const RA: ('Fail' | 'Pass' | 'Blocked' | 'Chờ BA')[] = ['Fail', 'Pass', 'Pass', 'Blocked', 'Chờ BA'];
const RB: (('Fail' | 'Pass' | 'Blocked' | 'Chờ BA') | '')[] = ['Pass', 'Pass', 'Pass', '', ''];
export const Rep: React.FC<HP & { hi?: number; still?: boolean; ab?: boolean; evid?: boolean; head?: string }> = ({ t, u, hi = -1, still, ab, evid, head = 'Build A' }) => {
  const rh = 76;
  const A: React.FC<{ at: number; children?: React.ReactNode }> = ({ at, children }) => (still ? <g>{children}</g> : <Au u={u} at={at} dx={-16}>{children}</Au>);
  return (
    <g>
      <A at={0.02}>
        <Card x={30} y={36} w={740} h={96 + 5 * rh} r={28}>
          <Chip x={24} y={20} text={`Báo cáo · ${ab ? 'Build A và B' : head}`} icon="doc" size={26} fill={C.soft} color={C.primary} />
          {ab && <text x={500} y={52} textAnchor="middle" fontSize={22} fontWeight={800} fill={C.sub}>Build A</text>}
          {ab && <text x={640} y={52} textAnchor="middle" fontSize={22} fontWeight={800} fill={C.primary}>Build B</text>}
        </Card>
      </A>
      {NAMES.map((n, i) => {
        const lit = i === hi;
        const y = 36 + 80 + i * rh;
        return (
          <A key={n} at={0.1 + i * 0.12}>
            <g transform={`translate(30 ${y})`} opacity={hi >= 0 && !lit ? 0.4 : 1}>
              <rect x={14} y={0} width={712} height={rh - 10} rx={14} fill={lit ? C.soft : '#fff'} stroke={lit ? C.warn : C.line} strokeWidth={lit ? 4 : 2} />
              <text x={34} y={(rh - 10) / 2} dominantBaseline="central" fontSize={26} fontWeight={800} fill={C.ink}>{n}</text>
              {!ab && <Stat x={470} y={(rh - 10) / 2 - 24} k={RA[i]} size={25} />}
              {ab && <Stat x={400} y={(rh - 10) / 2 - 20} k={RA[i]} size={20} />}
              {ab && RB[i] !== '' && <Stat x={540} y={(rh - 10) / 2 - 20} k={RB[i] as 'Pass'} size={20} />}
              {ab && RB[i] === '' && <text x={604} y={(rh - 10) / 2} textAnchor="middle" dominantBaseline="central" fontSize={26} fontWeight={800} fill={C.line}>—</text>}
              {evid && i === 0 && <g transform="translate(660 6)"><circle cx={24} cy={24} r={26} fill={C.primary} /><Ic n="camera" x={10} y={10} size={28} color="#fff" sw={2.6} /></g>}
            </g>
          </A>
        );
      })}
    </g>
  );
};

export const RowDetail: React.FC<HP> = ({ t, u }) => {
  const cells: [string, string, string][] = [['Expected', 'Có thông báo lỗi', C.ok], ['Actual', 'Không có thông báo lỗi', C.coral], ['Giờ tham chiếu', '14:00', C.ink], ['Múi giờ', 'Tài khoản QA', C.ink], ['Build', 'Build A', C.ink]];
  return (
    <g>
      <Au u={u} at={0.02} dy={26}>
        <Card x={30} y={40} w={740} h={470} r={28}>
          <Chip x={24} y={20} text="Giờ đã qua" icon="clock" size={28} fill={C.soft} color={C.primary} />
          <Stat x={296} y={20} k="Fail" size={28} />
        </Card>
      </Au>
      {cells.map(([lb, v, col], i) => (
        <Au key={lb} u={u} at={0.15 + i * 0.12} dx={-16}>
          <g transform={`translate(54 ${124 + i * 76})`}>
            <rect width={350} height={66} rx={14} fill="#fff" stroke={C.line} strokeWidth={2} />
            <text x={18} y={19} dominantBaseline="central" fontSize={19} fontWeight={800} fill={C.sub}>{lb}</text>
            <text x={18} y={46} dominantBaseline="central" fontSize={26} fontWeight={800} fill={col}>{v}</text>
          </g>
        </Au>
      ))}
      <Au u={u} at={0.6} dx={30}><BcWin t={t} x={428} y={150} s={0.5} label="Ảnh tại bước nhập" view="form" when="13:30" hiErr /></Au>
      <Au u={u} at={0.7} sc={0.4}><Badge x={428 + winW(0.5) - 6} y={156} n="camera" r={28} fill={C.primary} /></Au>
    </g>
  );
};

export const OneRow: React.FC<HP & { photo?: boolean }> = ({ t, u, photo }) => {
  const cells: [string, string, string][] = [['Giờ trên form', '13:30', C.ink], ['Giờ tham chiếu', '14:00', C.ink], ['Kết quả', 'Fail', C.coral]];
  return (
    <g>
      <Top u={u} text="Một dòng trong báo cáo" icon="doc" tone="info" size={28} />
      <Au u={u} at={0.1} dy={26}>
        <Card x={20} y={110} w={760} h={150} r={26}>
          {cells.map(([lb, v, col], i) => (
            <Au key={lb} u={u} at={0.2 + i * 0.16} dy={10}>
              <g transform={`translate(${24 + i * 248} 24)`}>
                <rect width={228} height={104} rx={16} fill={i === 2 ? C.coralBg : C.soft} />
                <text x={114} y={30} textAnchor="middle" dominantBaseline="central" fontSize={21} fontWeight={800} fill={C.sub}>{lb}</text>
                <text x={114} y={72} textAnchor="middle" dominantBaseline="central" fontSize={38} fontWeight={800} fill={col}>{v}</text>
              </g>
            </Au>
          ))}
        </Card>
      </Au>
      {photo && (
        <g>
          <Au u={u} at={0.62} dy={20}><BcWin t={t} x={228} y={290} s={0.48} view="form" when="13:30" hiErr label="Ảnh tại đúng bước" /></Au>
          <Au u={u} at={0.7} sc={0.4}><Badge x={228 + winW(0.48) - 6} y={296} n="camera" r={26} fill={C.primary} /></Au>
        </g>
      )}
    </g>
  );
};

export const BugDraft: React.FC<HP & { full?: boolean }> = ({ t, u, full }) => {
  const f: [string, string][] = [['layers', 'Build A'], ['clock', 'Múi giờ'], ['list', 'Bước nhập 13:30'], ['check', 'Mong đợi: có lỗi'], ['x', 'Thực tế: không lỗi'], ['camera', 'Ảnh tại bước']];
  return (
    <g>
      <Au u={u} at={0.02} dy={26}>
        <Fl t={t} amp={3}>
          <Card x={110} y={30} w={620} h={470} r={30}>
            <Ladybug x={80} y={86} s={0.8} />
            <Pill x={150} y={34} text="Bug · bản nháp" fill={C.coralBg} color={C.coral} size={26} />
            <Bars x={156} y={110} w={380} n={2} gap={18} h={11} />
            {f.map(([ic, tx], i) => (
              <Au key={tx} u={u} at={full ? 0.1 + i * 0.1 : 0.9} dy={12}>
                <Chip x={28 + (i % 2) * 300} y={176 + Math.floor(i / 2) * 92} text={tx} icon={ic} size={24} fill={i === 4 ? C.coralBg : i === 3 ? C.okBg : C.soft} color={i === 4 ? C.coral : i === 3 ? C.ok : C.primary} />
              </Au>
            ))}
          </Card>
        </Fl>
      </Au>
      <Codex x={70} y={400} s={0.7} t={t} u={u} at={0.15} />
    </g>
  );
};

export const DupCheck: React.FC<HP> = ({ t, u }) => {
  const p = prog(u, 0.2, 0.85);
  return (
    <g>
      <Top u={u} text="Kiểm tra ticket trùng" icon="search" tone="info" size={30} />
      <Au u={u} at={0.1} dy={26}>
        <Card x={130} y={110} w={540} h={330} r={28}>
          {[0, 1, 2, 3].map((i) => (
            <g key={i} transform={`translate(24 ${24 + i * 74})`}>
              <rect width={492} height={58} rx={14} fill="#fff" stroke={C.line} strokeWidth={2} />
              <Ic n="bug" x={14} y={13} size={32} color={C.coral} sw={2.4} />
              <Bars x={64} y={18} w={300} n={2} gap={16} h={9} />
              <circle cx={448} cy={29} r={9} fill={i % 2 ? C.line : C.ok} />
            </g>
          ))}
        </Card>
      </Au>
      {u > 0.2 && <g transform={`translate(${lerp(200, 520, p)} ${lerp(150, 330, p)})`}><Magnifier x={0} y={0} s={1.0} r={-8} /></g>}
    </g>
  );
};

export const Alert: React.FC<HP & { icon: string; tone?: Tone; lines: string[]; y?: number }> = ({ t, u, icon, tone = 'info', lines, y }) => {
  const h = 70 + lines.length * 50;
  const yy = y ?? (500 - h) / 2;
  const [bg, fg] = TONE[tone];
  return (
    <Au u={u} at={0.05} dy={26}>
      <Fl t={t} amp={3}>
        <Card x={60} y={yy} w={680} h={h} r={30} fill={bg} stroke={fg}>
          <circle cx={92} cy={h / 2} r={48} fill="#fff" stroke={fg} strokeWidth={4} />
          <Ic n={icon} x={64} y={h / 2 - 28} size={56} color={fg} sw={2.8} />
          {lines.map((l, i) => <text key={i} x={168} y={h / 2 + (i - (lines.length - 1) / 2) * 50} dominantBaseline="central" fontSize={32} fontWeight={800} fill={C.ink} letterSpacing="-0.02em">{l}</text>)}
        </Card>
      </Fl>
    </Au>
  );
};

export const TwoRules: React.FC<HP> = ({ t, u }) => (
  <g>
    <Au u={u} at={0.05} sc={0.5}><Call x={200} y={210} icon="clock" label="Lên lịch" lit={u < 0.5} r={64} size={32} /></Au>
    <Au u={u} at={0.1} dy={14}><Chip x={200} y={370} mid text="cần giờ hợp lệ" size={27} fill={C.soft} color={C.primary} /></Au>
    <Au u={u} at={0.5} sc={0.5}><Call x={600} y={210} icon="save" label="Lưu nháp" lit={u >= 0.5} r={64} size={32} color={C.ok} /></Au>
    <Au u={u} at={0.55} dy={14}><Chip x={600} y={370} mid text="giữ việc đang dở" size={27} fill={C.okBg} color={C.ok} /></Au>
  </g>
);

export const TimelineAB: React.FC<HP & { show: 0 | 1 | 2 | 3 }> = ({ t, u, show }) => {
  const nodes: [string, string, string, string][] = [['x', 'Build A', 'Thiếu thông báo', C.coral], ['check', 'Build B', 'Thông báo đã hiện', C.ok], ['clock', 'Chờ BA', 'Sát giờ hiện tại', C.primary]];
  const n = show === 3 ? 3 : 2;
  const xs = n === 3 ? [130, 400, 670] : [210, 590];
  return (
    <g>
      <rect x={60} y={222} width={680} height={10} rx={5} fill={C.line} />
      {nodes.slice(0, n).map(([ic, ti, sub, col], i) => {
        const on = show === 0 ? false : show === 1 ? i === 0 : true;
        return (
          <Au key={ti} u={u} at={0.05 + i * 0.12} sc={0.6}>
            <g transform={`translate(${xs[i]} 227)`} opacity={on || show === 0 ? 1 : 0.35}>
              <circle r={56} cy={5} fill="rgba(31,36,41,0.10)" />
              <circle r={56} fill={on ? col : '#fff'} stroke={col} strokeWidth={5} />
              <Ic n={ic} x={-28} y={-28} size={56} color={on ? '#fff' : col} sw={3} />
              <text y={-84} textAnchor="middle" fontSize={32} fontWeight={800} fill={C.ink}>{ti}</text>
              <Chip x={0} y={78} mid text={sub} size={24} fill={on ? TONE[i === 0 ? 'bad' : i === 1 ? 'ok' : 'info'][0] : C.soft} color={on ? col : C.sub} />
            </g>
          </Au>
        );
      })}
    </g>
  );
};

export const BuildVs: React.FC<HP & { hi?: 'A' | 'B' | null; shots?: boolean }> = ({ t, u, hi = null, shots }) => (
  <g>
    <g opacity={hi === 'B' ? 0.35 : 1}>
      <Au u={u} at={0.02} dx={-30}><BcWin t={t} x={20} y={90} s={0.56} r={-1.5} view="form" when="13:30" hiErr label="Build A" /></Au>
      <Au u={u} at={0.3} dy={14}><Chip x={20 + winW(0.56) / 2} y={400} mid text="Vùng báo lỗi trống" icon="x" size={26} fill={C.coralBg} color={C.coral} /></Au>
    </g>
    <g opacity={hi === 'A' ? 0.35 : 1}>
      <Au u={u} at={0.15} dx={30}><BcWin t={t} x={800 - winW(0.56) - 20} y={90} s={0.56} r={1.5} view="form" when="13:30" err hiErr label="Build B" /></Au>
      <Au u={u} at={0.45} dy={14}><Chip x={800 - winW(0.56) / 2 - 20} y={400} mid text="Có thông báo lỗi" icon="check" size={26} fill={C.okBg} color={C.ok} /></Au>
    </g>
    {shots && <Au u={u} at={0.5} sc={0.4}><Badge x={20 + winW(0.56) - 8} y={98} n="camera" r={26} fill={C.primary} /></Au>}
    {shots && <Au u={u} at={0.65} sc={0.4}><Badge x={800 - 28} y={98} n="camera" r={26} fill={C.primary} /></Au>}
  </g>
);
export const RegRows: React.FC<HP> = ({ t, u }) => (
  <g>
    <Top u={u} text="Hai dòng regression" icon="loop" tone="info" size={28} />
    <Au u={u} at={0.08} dx={-26}><BcWin t={t} x={30} y={110} s={0.5} view="form" when="14:30" hiField label="Giờ tương lai" /></Au>
    <Au u={u} at={0.25} dx={26}><BcWin t={t} x={800 - winW(0.5) - 30} y={110} s={0.5} view="form" hiBtn={2} saved label="Lưu nháp" /></Au>
    <Au u={u} at={0.5} sc={0.4}><Badge x={30 + winW(0.5) - 8} y={118} n="check" r={26} /></Au>
    <Au u={u} at={0.65} sc={0.4}><Badge x={800 - 36} y={118} n="check" r={26} /></Au>
    <Chips u={u} y={400} at={0.55} size={25} items={[['check', 'Nhận giờ tương lai', 'ok'], ['check', 'Bản nháp mở lại', 'ok']]} />
  </g>
);

export const Archive: React.FC<HP> = ({ t, u }) => (
  <g>
    <Au u={u} at={0.02} dy={26}><Fl t={t} amp={3}><Folder x={250} y={170} w={300} h={210} label="Lần sau" /></Fl></Au>
    {([['doc', 'Bộ case', 130, 90], ['link', 'Nguồn xác nhận', 610, 90], ['bug', 'Ticket', 130, 460], ['camera', 'Bằng chứng', 630, 460]] as [string, string, number, number][]).map(([ic, tx, x, y], i) => (
      <Au key={tx} u={u} at={0.15 + i * 0.18} dy={14}><Chip x={x} y={y} mid text={tx} icon={ic} size={28} fill="#fff" color={C.primary} stroke={C.line} /></Au>
    ))}
  </g>
);
export const Loop: React.FC<HP> = ({ t, u }) => (
  <g>
    <Au u={u} at={0.02} dx={-30}><BcWin t={t} x={20} y={150} s={0.42} view="form" hiBtn={1} label="Release mới" /></Au>
    <Au u={u} at={0.3} sc={0.5}><g transform={`translate(400 250) rotate(${u * 360})`}><circle r={0} /></g><Call x={400} y={250} icon="loop" lit r={62} color={C.primary} /></Au>
    <Au u={u} at={0.15} dx={30}><Sheet x={800 - 270} y={150} w={250} h={190} cols={3} rows={4} ticks={[0, 1, 2]} /></Au>
    <Au u={u} at={0.5} dy={14}><Chip x={400} y={440} mid text="Lấy bộ case ra chạy lại" icon="play" size={28} fill={C.primary} color="#fff" /></Au>
  </g>
);

export const TwoPaths: React.FC<HP> = ({ t, u }) => (
  <g>
    <Au u={u} at={0.02} dx={-30}><BcWin t={t} x={4} y={150} s={0.5} view="list" hi={0} menu menuHi={1} /></Au>
    <Au u={u} at={0.2} dx={30}>
      <Card x={376} y={50} w={400} h={170} r={26}>
        <circle cx={60} cy={85} r={36} fill={C.okBg} /><Ic n="list" x={40} y={65} size={40} color={C.ok} sw={2.6} />
        <text x={116} y={70} dominantBaseline="central" fontSize={25} fontWeight={800} fill={C.ink}>Tạo ngay Draft mới</text>
        <text x={116} y={106} dominantBaseline="central" fontSize={23} fontWeight={700} fill={C.sub}>rồi mở form</text>
      </Card>
    </Au>
    <Au u={u} at={0.45} dx={30}>
      <Card x={376} y={300} w={400} h={170} r={26}>
        <circle cx={60} cy={85} r={36} fill={C.warnBg} /><Ic n="edit" x={40} y={65} size={40} color={C.warn} sw={2.6} />
        <text x={116} y={70} dominantBaseline="central" fontSize={25} fontWeight={800} fill={C.ink}>Chỉ mở form</text>
        <text x={116} y={106} dominantBaseline="central" fontSize={23} fontWeight={700} fill={C.sub}>lưu mới tạo bản ghi</text>
      </Card>
    </Au>
    <Au u={u} at={0.3}><path d="M330 290 Q352 200 372 150" fill="none" stroke={C.gradTo} strokeWidth={6} strokeLinecap="round" strokeDasharray="2 12" /><path d="M330 300 Q352 360 372 385" fill="none" stroke={C.gradTo} strokeWidth={6} strokeLinecap="round" strokeDasharray="2 12" /></Au>
    <Au u={u} at={0.65} sc={0.4}><g transform="translate(350 262)"><circle r={34} fill={C.hookKey} /><Ic n="question" x={-19} y={-19} size={38} color={C.ink} sw={3.2} /></g></Au>
  </g>
);
export const ReqDoc: React.FC<HP & { chip: string; icon?: string; top?: string; title?: string }> = ({ t, u, chip, icon = 'doc', top = 'Requirement', title = 'Copy a Broadcast' }) => (
  <g>
    <Top u={u} text={top} icon="doc" tone="info" size={30} />
    <Au u={u} at={0.08} dy={26}><Fl t={t} amp={3}><Doc x={180} y={100} w={440} h={340} lines={9} hi={[3]} title={title} /></Fl></Au>
    <Au u={u} at={0.45} dy={14}><Chip x={400} y={470} mid text={chip} icon={icon} size={28} fill={C.hookKey} color={C.ink} /></Au>
  </g>
);

export const GptRule: React.FC<HP & { full?: boolean }> = ({ t, u, full }) => (
  <g>
    <Top u={u} text="Project trong ChatGPT" icon="chat" size={30} />
    <Au u={u} at={0.08} dx={full ? 30 : 0} dy={20}><Fl t={t} amp={3}><Win x={full ? 400 : 190} y={110} s={full ? 0.56 : 0.72} label="ChatGPT"><GptApp hi={1} inProject /></Win></Fl></Au>
    {!full && <Au u={u} at={0.5} dy={14}><Chip x={400} y={480} mid text="Quy chuẩn viết test case của team" icon="book" size={27} fill={C.soft} color={C.primary} /></Au>}
    {full && (
      <g>
        {([['book', 'Quy chuẩn'], ['doc', 'Spec Pack'], ['list', 'Test case hiện có']] as [string, string][]).map(([ic, tx], i) => (
          <Au key={tx} u={u} at={0.1 + i * 0.2} dx={-20}><Chip x={14} y={150 + i * 110} text={tx} icon={ic} size={26} fill="#fff" color={C.primary} stroke={C.line} /></Au>
        ))}
        <Au u={u} at={0.5}><path d="M300 200 Q350 250 392 270" fill="none" stroke={C.gradTo} strokeWidth={6} strokeLinecap="round" strokeDasharray="2 12" /></Au>
      </g>
    )}
  </g>
);

export const PairBc: React.FC<HP & { l: BcProps; r: BcProps; capL?: string; capR?: string; mid?: string; badge?: 'check' | 'x' | 'camera'; y?: number }> = ({ t, u, l, r, capL, capR, mid, badge, y = 100 }) => (
  <g>
    <Au u={u} at={0.02} dx={-30}><BcWin t={t} x={20} y={y} s={0.56} r={-1.5} label={capL} {...l} /></Au>
    <Au u={u} at={0.15} dx={30}><BcWin t={t} x={800 - winW(0.56) - 20} y={y} s={0.56} r={1.5} label={capR} {...r} /></Au>
    {mid && <Au u={u} at={0.45} sc={0.4}><g transform={`translate(400 ${y + winH(0.56) / 2})`}><circle r={38} fill={C.hookKey} /><Ic n={mid} x={-20} y={-20} size={40} color={C.ink} sw={3} /></g></Au>}
    {badge && <Au u={u} at={0.6} sc={0.4}><Badge x={800 - 28} y={y + 8} n={badge} r={26} fill={badge === 'x' ? C.coral : badge === 'camera' ? C.primary : C.ok} /></Au>}
  </g>
);
export const SameTitle: React.FC<HP> = ({ t, u }) => (
  <g>
    <Top u={u} text="Cùng tiêu đề · khác ID" icon="link" tone="hook" size={30} />
    <Au u={u} at={0.08} dy={26}>
      <Card x={50} y={120} w={700} h={270} r={28}>
        {[['Sent', '1042', 'Bản gốc'], ['Draft', '1058', 'Bản sao']].map(([st, id, nm], i) => (
          <g key={id} transform={`translate(24 ${24 + i * 112})`}>
            <rect width={652} height={96} rx={18} fill={i ? C.soft : '#fff'} stroke={i ? C.gradTo : C.line} strokeWidth={3} />
            <text x={24} y={34} dominantBaseline="central" fontSize={30} fontWeight={800} fill={C.ink}>Diễn tập ca sáng</text>
            <text x={24} y={70} dominantBaseline="central" fontSize={22} fontWeight={700} fill={C.sub}>{nm}</text>
            <Chip x={380} y={26} text={st} size={25} fill={st === 'Draft' ? C.warnBg : C.okBg} color={st === 'Draft' ? C.warn : C.ok} />
            <Chip x={500} y={26} text={`ID ${id}`} size={27} fill={C.hookKey} color={C.ink} stroke={C.warn} />
          </g>
        ))}
      </Card>
    </Au>
  </g>
);

export const Handover: React.FC<HP> = ({ t, u }) => (
  <g>
    <Who2 k="qa" x={130} y={250} s={1.2} talk t={t} u={u} />
    <Who2 k="auto" x={670} y={250} s={1.2} flip t={t} u={u} at={0.25} />
    <Au u={u} at={0.3} dy={20}><Fl t={t} amp={4}><Sheet x={290} y={150} w={220} h={190} cols={3} rows={4} ticks={[0, 1, 2]} /></Fl></Au>
    <Au u={u} at={0.5}><path d="M250 250 H282" stroke={C.gradTo} strokeWidth={6} strokeLinecap="round" /><path d="M518 250 H550" stroke={C.gradTo} strokeWidth={6} strokeLinecap="round" /></Au>
  </g>
);
export const ExpAct: React.FC<HP> = ({ t, u }) => (
  <g>
    <Au u={u} at={0.05} dx={-30}>
      <Card x={20} y={60} w={365} h={360} r={28} fill={C.okBg} stroke={C.ok}>
        <Chip x={22} y={22} text="Expected" icon="check" size={28} fill="#fff" color={C.ok} />
        {['Draft đã có', 'ngay sau', 'Make a Copy'].map((l, i) => <text key={i} x={28} y={130 + i * 52} dominantBaseline="central" fontSize={33} fontWeight={800} fill={C.ink}>{l}</text>)}
      </Card>
    </Au>
    <Au u={u} at={0.3} dx={30}>
      <Card x={415} y={60} w={365} h={360} r={28} fill={C.coralBg} stroke={C.coral}>
        <Chip x={22} y={22} text="Actual" icon="x" size={28} fill="#fff" color={C.coral} />
        {['Draft chỉ có', 'sau bước lưu'].map((l, i) => <text key={i} x={28} y={130 + i * 52} dominantBaseline="central" fontSize={33} fontWeight={800} fill={C.ink}>{l}</text>)}
      </Card>
    </Au>
    <Au u={u} at={0.6} dy={14}><Chip x={400} y={470} mid text="Ghi chính xác chỗ lệch" icon="flag" size={28} fill={C.hookKey} color={C.ink} /></Au>
  </g>
);
export const AiHelps: React.FC<HP> = ({ t, u }) => (
  <g>
    <Who2 k="qa" x={150} y={260} s={1.2} talk t={t} u={u} />
    <Codex x={650} y={250} s={1.0} t={t} u={u} at={0.2} name="AI" />
    <Au u={u} at={0.3} dy={20}><Fl t={t} amp={4}><Sheet x={290} y={130} w={220} h={200} cols={3} rows={4} ticks={[0, 2]} newCol={1} /></Fl></Au>
    <Au u={u} at={0.6} dy={14}><Chip x={400} y={470} mid text="Soạn nhanh · chỉ chỗ còn thiếu" icon="spark" size={28} fill={C.primary} color="#fff" /></Au>
  </g>
);
export const Close2: React.FC<HP> = ({ t, u }) => (
  <g>
    <Au u={u} at={0.05} dx={-30}>
      <Card x={14} y={80} w={370} h={340} r={28}>
        <Chip x={20} y={18} text="Schedule for Later" icon="doc" size={24} fill={C.soft} color={C.primary} />
        {(['Fail', 'Pass', 'Pass'] as const).map((k, i) => (
          <g key={i} transform={`translate(20 ${96 + i * 78})`}><rect width={330} height={64} rx={14} fill="#fff" stroke={C.line} strokeWidth={2} /><Bars x={16} y={22} w={130} n={2} gap={14} h={8} /><Stat x={186} y={14} k={k} size={22} /></g>
        ))}
      </Card>
    </Au>
    <Au u={u} at={0.3} dx={30}>
      <Card x={416} y={80} w={370} h={340} r={28}>
        <Chip x={20} y={18} text="Make a Copy" icon="list" size={24} fill={C.soft} color={C.primary} />
        <Sheet x={20} y={90} w={330} h={226} cols={3} rows={4} ticks={[0, 1, 2, 3]} />
      </Card>
    </Au>
    <Au u={u} at={0.6} dy={14}><Chip x={400} y={470} mid text="Báo cáo và workbook" icon="link" size={28} fill={C.hookKey} color={C.ink} /></Au>
  </g>
);
export { Cursor, BcApp };
