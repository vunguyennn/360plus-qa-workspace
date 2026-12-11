import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import { snap, visible } from '../../anim';
import { theme, grad } from '../../theme';
import { In } from '../../kit/In';
import { Card, Chip, Txt, Bar, IconBox, IcCheck, IcSpark, IcQuestion, IcArrowDown, IcPerson, IcDoc } from '../../kit/ui';
import { SC, CHAPTERS, appear, sceneAt, Sc } from './data';

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const X0 = 140;
const CW = 800;
const Y0 = 640;

const sv = { fill: 'none', strokeWidth: 3.2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
const IcPhone: React.FC<{ size?: number; color?: string }> = ({ size = 36, color = '#fff' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...sv} stroke={color}>
    <rect x="7" y="2.5" width="10" height="19" rx="2.4" /><path d="M11 18.5h2" />
  </svg>
);

// Index of the last point that has already appeared (-1 before the first).
const activeOf = (f: number, s: Sc) => {
  const n = s.points.length;
  let a = -1;
  for (let k = 0; k < n; k++) if (f >= appear(s, k, n)) a = k;
  return a;
};

// A single point, as a wide row.
const Pt: React.FC<{ text: string; lit?: boolean }> = ({ text, lit }) => (
  <div
    style={{
      display: 'flex', alignItems: 'center', gap: 20, width: CW, minHeight: 104, boxSizing: 'border-box',
      padding: '18px 30px', borderRadius: 30,
      background: lit ? grad : theme.card, color: lit ? '#fff' : theme.ink,
      border: `2px solid ${lit ? 'transparent' : theme.line}`,
      boxShadow: `0 10px 26px ${theme.shadow}`,
      fontSize: 38, fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1.16,
    }}
  >
    <div style={{ width: 16, height: 16, borderRadius: 8, flexShrink: 0, background: lit ? '#fff' : theme.gradTo }} />
    <div>{text}</div>
  </div>
);

/* ───────── device: a mock list of devices ───────── */
const Device: React.FC<{ s: Sc }> = ({ s }) => {
  const f = useCurrentFrame();
  const n = s.points.length;
  const act = Math.max(0, activeOf(f, s));
  return (
    <>
      <In from={s.t0 + 2} box={{ x: X0, y: Y0, w: CW, h: 440 }} bob={s.idx}>
        <Card style={{ width: CW, height: 440, padding: 30 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <IconBox size={80}><IcPhone size={44} /></IconBox>
            <div style={{ flex: 1 }}>
              <Txt size={42} weight={800}>Smartphone</Txt>
              <Txt size={28} weight={600} color={theme.sub}>Devices</Txt>
            </div>
            <Chip text="Minh họa" tone="warn" size={26} />
          </div>
          {[0, 1, 2].map((r) => {
            const lit = r === Math.min(2, act);
            return (
              <div
                key={r}
                style={{
                  marginTop: 16, height: 84, borderRadius: 24, boxSizing: 'border-box', padding: '0 24px',
                  display: 'flex', alignItems: 'center', gap: 20,
                  background: lit ? theme.soft : theme.card,
                  border: `3px solid ${lit ? theme.gradTo : theme.line}`,
                  transform: `scale(${lit ? 1.015 : 1})`,
                }}
              >
                <IconBox size={52} tone={lit ? 'grad' : 'soft'}><IcPhone size={30} color={lit ? '#fff' : theme.primary} /></IconBox>
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <Bar w={r === 1 ? 300 : 360} h={16} from={s.t0 + 8 + r * 5} />
                  <Bar w={r === 2 ? 170 : 230} h={13} from={s.t0 + 12 + r * 5} />
                </div>
                {lit && <Chip text="Đang xem" tone="soft" size={24} />}
              </div>
            );
          })}
        </Card>
      </In>
      {s.points.map((p, k) => (
        <In key={k} from={appear(s, k, n)} box={{ x: X0, y: Y0 + 470 + k * 114, w: CW, h: 100 }}>
          <Pt text={p} lit={k === act} />
        </In>
      ))}
    </>
  );
};

/* ───────── flow: numbered steps joined by arrows ───────── */
const Flow: React.FC<{ s: Sc }> = ({ s }) => {
  const f = useCurrentFrame();
  const n = s.points.length;
  const act = activeOf(f, s);
  const cardH = 156;
  const gap = 62;
  const top = Y0 + ((3 - n) * (cardH + gap)) / 2;
  return (
    <>
      {s.points.map((p, k) => {
        const y = top + k * (cardH + gap);
        const from = appear(s, k, n);
        const lit = k === act;
        const done = k < act;
        return (
          <React.Fragment key={k}>
            <In from={from} box={{ x: X0, y, w: CW, h: cardH }} bob={k + s.idx}>
              <Card
                style={{
                  width: CW, height: cardH, padding: '0 32px', display: 'flex', alignItems: 'center', gap: 28,
                  border: `3px solid ${lit ? theme.gradTo : theme.line}`,
                  transform: `scale(${lit ? 1.02 : 1})`,
                }}
              >
                <div
                  style={{
                    width: 84, height: 84, borderRadius: 42, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: done ? theme.ok : lit ? grad : theme.soft,
                    color: lit || done ? '#fff' : theme.primary, fontSize: 40, fontWeight: 800,
                  }}
                >
                  {done ? <IcCheck size={42} from={from + 10} /> : k + 1}
                </div>
                <Txt size={42} weight={700} style={{ flex: 1 }}>{p}</Txt>
              </Card>
            </In>
            {k < n - 1 && (
              <In from={appear(s, k + 1, n) - 4} box={{ x: X0 + CW / 2 - 24, y: y + cardH + 6, w: 48, h: 50 }}>
                <div style={{ transform: `translateY(${Math.sin(f / 5) * 5}px)` }}><IcArrowDown size={48} /></div>
              </In>
            )}
          </React.Fragment>
        );
      })}
    </>
  );
};

/* ───────── prompt: a question card typed out line by line ───────── */
const Typed: React.FC<{ text: string; from: number; size?: number }> = ({ text, from, size = 42 }) => {
  const f = useCurrentFrame();
  const shown = Math.floor(interpolate(f, [from, from + Math.max(24, text.length * 1.1)], [0, text.length], clamp));
  const done = shown >= text.length;
  return (
    <div style={{ fontSize: size, fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1.2, color: theme.ink }}>
      {text.slice(0, shown)}
      {!done && <span style={{ display: 'inline-block', width: 4, height: size * 0.9, marginLeft: 4, background: theme.gradTo, verticalAlign: 'middle' }} />}
    </div>
  );
};

const Prompt: React.FC<{ s: Sc }> = ({ s }) => {
  const f = useCurrentFrame();
  const n = s.points.length;
  const act = activeOf(f, s);
  return (
    <>
      <In from={s.t0 + 2} box={{ x: X0, y: Y0, w: CW, h: 640 }} bob={s.idx}>
        <Card style={{ width: CW, height: 640, padding: 34 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 26 }}>
            <IconBox size={76}><IcQuestion size={42} /></IconBox>
            <Txt size={38} weight={800} style={{ flex: 1 }}>Câu hỏi</Txt>
            <Chip text="Minh họa" tone="warn" size={26} />
          </div>
          {s.points.map((p, k) => (
            <div key={k} style={{ marginBottom: 26, opacity: f >= appear(s, k, n) ? 1 : 0, borderLeft: `6px solid ${k === act ? theme.gradTo : theme.line}`, paddingLeft: 22 }}>
              <Typed text={p} from={appear(s, k, n)} />
            </div>
          ))}
          <div style={{ position: 'absolute', left: 34, right: 34, bottom: 34, display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 12 }}>
              <Bar w="100%" h={14} from={s.t0 + 20} />
              <Bar w="62%" h={14} from={s.t0 + 26} />
            </div>
            <IconBox size={76}><IcSpark size={40} /></IconBox>
          </div>
        </Card>
      </In>
    </>
  );
};

/* ───────── path: the five learning levels ───────── */
const LEVELS = ['Foundation', 'Core Features', 'Business Rules', 'QA Testing', 'Advanced QA'];
const Path: React.FC<{ s: Sc }> = ({ s }) => {
  const f = useCurrentFrame();
  const own = LEVELS.indexOf(s.headline);
  const sweep = own < 0 ? Math.floor(interpolate(f, [s.t0 + 20, s.speechEnd - 40], [0, LEVELS.length], clamp)) : -1;
  const n = s.points.length;
  return (
    <>
      {LEVELS.map((name, k) => {
        const y = Y0 + k * 100;
        const lit = own >= 0 ? k === own : k === Math.min(sweep, LEVELS.length - 1);
        const done = own >= 0 ? k < own : k < sweep;
        return (
          <In key={name} from={s.t0 + 4 + k * 4} box={{ x: X0, y, w: CW, h: 88 }}>
            <div
              style={{
                width: CW, height: 88, borderRadius: 28, boxSizing: 'border-box', padding: '0 30px', display: 'flex', alignItems: 'center', gap: 24,
                background: lit ? grad : theme.card, color: lit ? '#fff' : theme.ink,
                border: `3px solid ${lit ? 'transparent' : done ? theme.ok : theme.line}`,
                boxShadow: lit ? `0 14px 32px ${theme.shadow}` : 'none', transform: `scale(${lit ? 1.025 : 1})`,
              }}
            >
              <div
                style={{
                  width: 56, height: 56, borderRadius: 28, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: lit ? 'rgba(255,255,255,0.25)' : done ? theme.okBg : theme.soft, fontSize: 30, fontWeight: 800,
                  color: lit ? '#fff' : done ? theme.ok : theme.primary,
                }}
              >
                {done ? <IcCheck size={30} color={theme.ok} /> : k + 1}
              </div>
              <Txt size={40} weight={800} color={lit ? '#fff' : theme.ink}>{name}</Txt>
            </div>
          </In>
        );
      })}
      {own >= 0 &&
        s.points.map((p, k) => (
          <In key={k} from={appear(s, k, n)} box={{ x: X0, y: Y0 + 520 + k * 118, w: CW, h: 100 }}>
            <Pt text={p} lit={k === activeOf(f, s)} />
          </In>
        ))}
    </>
  );
};

/* ───────── quiz: question, answer box, optional countdown ───────── */
const Quiz: React.FC<{ s: Sc }> = ({ s }) => {
  const f = useCurrentFrame();
  const ringFrom = s.speechEnd;
  const ringTo = s.pause ? s.end - 14 : 0;
  const p = s.pause ? interpolate(f, [ringFrom, ringTo], [0, 1], clamp) : 0;
  const R = 70;
  const C = 2 * Math.PI * R;
  return (
    <>
      <In from={s.t0 + 2} box={{ x: X0, y: Y0, w: CW, h: 330 }} bob={s.idx}>
        <Card style={{ width: CW, height: 330, padding: 34 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 18, marginBottom: 22 }}>
            <Chip text="Quiz" tone="grad" size={32} />
            <IcQuestion size={40} color={theme.primary} />
          </div>
          <Txt size={50} weight={800}>{s.points[0]}</Txt>
        </Card>
      </In>
      <In from={s.t0 + 20} box={{ x: X0, y: Y0 + 360, w: CW, h: 260 }}>
        <Card style={{ width: CW, height: 260, padding: 34, borderStyle: 'dashed' }}>
          <Txt size={32} weight={700} color={theme.sub}>Bạn tự trả lời trước</Txt>
          <div style={{ marginTop: 26, display: 'flex', flexDirection: 'column', gap: 18 }}>
            <Bar w="92%" h={18} from={s.t0 + 40} />
            <Bar w="70%" h={18} from={s.t0 + 46} />
            <Bar w="40%" h={18} from={s.t0 + 52} />
          </div>
          <div style={{ position: 'absolute', right: 34, bottom: 30, width: 4, height: 44, background: theme.gradTo, opacity: Math.floor(f / 12) % 2 }} />
        </Card>
      </In>
      {s.points[1] && (
        <In from={appear(s, 1, 2)} box={{ x: X0, y: Y0 + 650, w: CW, h: 110 }}>
          <Pt text={s.points[1]} />
        </In>
      )}
      {s.pause > 0 && (
        <In from={ringFrom + 10} box={{ x: X0, y: Y0 + 660, w: CW, h: 220 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 36, height: 220 }}>
            <svg width={170} height={170} viewBox="0 0 170 170">
              <circle cx={85} cy={85} r={R} fill="none" stroke={theme.line} strokeWidth={14} />
              <circle
                cx={85} cy={85} r={R} fill="none" stroke={theme.gradTo} strokeWidth={14} strokeLinecap="round"
                strokeDasharray={C} strokeDashoffset={C * p} transform="rotate(-90 85 85)"
              />
            </svg>
            <Txt size={46} weight={800}>Dừng vài giây,<br />tự trả lời</Txt>
          </div>
        </In>
      )}
    </>
  );
};

/* ───────── compare: two cards and a conclusion ───────── */
const Mini: React.FC<{ text: string; from: number; y: number; tone?: 'a' | 'b'; lit?: boolean }> = ({ text, from, y, tone = 'a', lit }) => (
  <In from={from} box={{ x: X0, y, w: CW, h: 230 }} bob={y}>
    <Card
      style={{
        width: CW, padding: '26px 32px', display: 'flex', alignItems: 'center', gap: 26,
        border: `3px solid ${lit ? theme.gradTo : theme.line}`,
      }}
    >
      <IconBox size={78} tone={tone === 'a' ? 'soft' : 'grad'}>
        {tone === 'a' ? <IcDoc size={42} color={theme.primary} /> : <IcPhone size={42} />}
      </IconBox>
      <div style={{ flex: 1 }}>
        <Txt size={42} weight={800}>{text}</Txt>
        <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <Bar w={440} h={13} from={from + 6} />
          <Bar w={290} h={13} from={from + 10} />
        </div>
      </div>
    </Card>
  </In>
);

const Compare: React.FC<{ s: Sc }> = ({ s }) => {
  const f = useCurrentFrame();
  const n = s.points.length;
  const act = activeOf(f, s);
  const a = appear(s, 0, n);
  const b = appear(s, 1, n);
  return (
    <>
      <Mini text={s.points[0]} from={a} y={Y0} tone="a" lit={act === 0} />
      <In from={b - 6} box={{ x: X0 + CW / 2 - 130, y: Y0 + 232, w: 260, h: 64 }}>
        <Chip text="đối chiếu" tone="soft" size={32} style={{ width: 260, textAlign: 'center', boxSizing: 'border-box' }} />
      </In>
      <Mini text={s.points[1]} from={b} y={Y0 + 320} tone="b" lit={act === 1} />
      {s.points[2] && (
        <In from={appear(s, 2, n)} box={{ x: X0, y: Y0 + 620, w: CW, h: 130 }}>
          <div
            style={{
              width: CW, minHeight: 120, borderRadius: 30, boxSizing: 'border-box', padding: '22px 32px', display: 'flex', alignItems: 'center', gap: 22,
              background: theme.okBg, border: `3px solid ${theme.ok}`, color: theme.ok, fontSize: 40, fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.16,
            }}
          >
            <IcCheck size={46} color={theme.ok} from={appear(s, 2, n) + 6} />
            <div>{s.points[2]}</div>
          </div>
        </In>
      )}
    </>
  );
};

/* ───────── week: eight-week map ───────── */
const WEEK_NAMES = ['Khám phá', 'Demo luồng', 'Đọc task', 'Test Case', 'Evidence', 'Bug · Retest', 'Tự làm task', 'Review'];
const Week: React.FC<{ s: Sc }> = ({ s }) => {
  const f = useCurrentFrame();
  const cur = Math.floor(interpolate(f, [s.t0 + 20, s.speechEnd - 20], [0, 8], clamp));
  return (
    <>
      <In from={s.t0 + 2} box={{ x: X0, y: Y0, w: CW, h: 110 }}>
        <Txt size={46} weight={800} style={{ textAlign: 'center' }}>{s.points[0]}</Txt>
      </In>
      {WEEK_NAMES.map((name, k) => {
        const col = k % 2;
        const row = Math.floor(k / 2);
        const x = X0 + col * 410;
        const y = Y0 + 110 + row * 142;
        const lit = k === Math.min(cur, 7);
        const done = k < cur;
        return (
          <In key={name} from={s.t0 + 8 + k * 5} box={{ x, y, w: 390, h: 126 }}>
            <div
              style={{
                width: 390, height: 126, borderRadius: 28, boxSizing: 'border-box', padding: '16px 24px',
                background: lit ? grad : theme.card, color: lit ? '#fff' : theme.ink,
                border: `3px solid ${lit ? 'transparent' : done ? theme.ok : theme.line}`, boxShadow: `0 10px 26px ${theme.shadow}`,
                transform: `scale(${lit ? 1.03 : 1})`,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <div style={{ fontSize: 30, fontWeight: 800, color: lit ? '#fff' : theme.primary }}>Tuần {k + 1}</div>
                {done && <IcCheck size={30} color={theme.ok} />}
              </div>
              <Txt size={36} weight={800} color={lit ? '#fff' : theme.ink} style={{ marginTop: 8 }}>{name}</Txt>
            </div>
          </In>
        );
      })}
      <In from={s.t0 + 60} box={{ x: X0, y: Y0 + 700, w: CW, h: 100 }}>
        <Txt size={38} weight={700} color={theme.sub} style={{ textAlign: 'center' }}>{s.points[1]}</Txt>
      </In>
    </>
  );
};

/* ───────── review: a checklist, plus the 35-minute split in the final assessment ───────── */
const Review: React.FC<{ s: Sc }> = ({ s }) => {
  const f = useCurrentFrame();
  const n = s.points.length;
  const mins = /phút/.test(s.headline);
  const seg = /QA mới/.test(s.headline) ? 0 : /QA Lead/.test(s.headline) ? 1 : 2;
  const rowsTop = mins ? Y0 + 190 : Y0;
  return (
    <>
      {mins && (
        <In from={s.t0 + 2} box={{ x: X0, y: Y0, w: CW, h: 160 }}>
          <div style={{ display: 'flex', gap: 10, width: CW }}>
            {[['10 phút', 'QA trình bày', 10], ['15 phút', 'QA Lead', 15], ['10 phút', 'PM', 10]].map(([t, who, w], k) => (
              <div key={k} style={{ flex: Number(w), borderRadius: 24, padding: '20px 14px', boxSizing: 'border-box', textAlign: 'center', background: k === seg ? grad : theme.soft, color: k === seg ? '#fff' : theme.primary }}>
                <div style={{ fontSize: 36, fontWeight: 800, letterSpacing: '-0.03em' }}>{t}</div>
                <div style={{ fontSize: 26, fontWeight: 700, opacity: 0.85, marginTop: 6 }}>{who}</div>
              </div>
            ))}
          </div>
        </In>
      )}
      <In from={s.t0 + 8} box={{ x: X0, y: rowsTop, w: CW, h: 130 + n * 150 }} bob={s.idx}>
        <Card style={{ width: CW, height: 130 + n * 150, padding: 32 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 18, marginBottom: 14 }}>
            <Chip text="Checklist" tone="grad" size={30} />
          </div>
          {s.points.map((p, k) => {
            const from = appear(s, k, n);
            const on = f >= from;
            return (
              <div key={k} style={{ display: 'flex', alignItems: 'center', gap: 24, height: 150 }}>
                <div style={{ width: 70, height: 70, borderRadius: 22, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: on ? theme.ok : theme.soft, border: `3px solid ${on ? theme.ok : theme.line}` }}>
                  {on && <IcCheck size={40} from={from + 4} />}
                </div>
                <Txt size={42} weight={700} color={on ? theme.ink : theme.sub} style={{ flex: 1 }}>{p}</Txt>
              </div>
            );
          })}
        </Card>
      </In>
    </>
  );
};

const KINDS: Record<string, React.FC<{ s: Sc }>> = {
  device: Device, flow: Flow, prompt: Prompt, path: Path, quiz: Quiz, compare: Compare, week: Week, review: Review,
};

// Scene shell: slides in from the right, out to the left, pushes in very slowly.
const Scene: React.FC<{ s: Sc }> = ({ s }) => {
  const f = useCurrentFrame();
  const from = s.idx === 0 ? -8 : s.t0;
  const o = visible(f, from, s.end, 8);
  if (o <= 0) return null;
  const x = (1 - snap(f - from, 16)) * 70 - interpolate(f, [s.end - 8, s.end], [0, 1], clamp) * 70;
  const push = 1 + 0.02 * interpolate(f, [s.t0, s.end], [0, 1], clamp);
  const View = KINDS[s.kind] ?? Flow;
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: o, transform: `translateX(${x}px) scale(${push})`, transformOrigin: '540px 1000px' }}>
      <View s={s} />
    </div>
  );
};

export const Scenes: React.FC = () => {
  const f = useCurrentFrame();
  const cur = sceneAt(f).idx;
  return (
    <>
      {SC.slice(Math.max(0, cur - 1), cur + 2).map((s) => <Scene key={s.idx} s={s} />)}
    </>
  );
};

/* ───────── chapter bar: label, eight segments, and the eight weeks inside chapter 06 ───────── */
export const ChapterBar: React.FC = () => {
  const f = useCurrentFrame();
  const s = sceneAt(f);
  const ch = CHAPTERS.find((c) => c.secIdx === s.secIdx)!;
  const frac = interpolate(f, [ch.start, ch.end ?? ch.start + 1], [0, 1], clamp);
  const segW = (CW - 7 * 10) / 8;
  const pop = snap(f - (s.first ? s.t0 : -999), 14);
  return (
    <>
      <div style={{ position: 'absolute', left: X0, top: 440, width: CW, display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', transform: `scale(${1 + (s.first ? 0.04 * (1 - pop) : 0)})`, transformOrigin: 'left center' }}>
        <Txt size={36} weight={800} color={theme.primary}>{String(s.secIdx).padStart(2, '0')} · {s.section}</Txt>
        <Txt size={30} weight={700} color={theme.sub}>{s.secIdx}/8</Txt>
      </div>
      <div style={{ position: 'absolute', left: X0, top: 496, width: CW, display: 'flex', gap: 10 }}>
        {Array.from({ length: 8 }, (_, k) => {
          const n = k + 1;
          const fill = n < s.secIdx ? 1 : n === s.secIdx ? frac : 0;
          return (
            <div key={k} style={{ width: segW, height: 12, borderRadius: 6, background: theme.line, overflow: 'hidden' }}>
              <div style={{ width: `${fill * 100}%`, height: '100%', background: n < s.secIdx ? theme.ok : grad }} />
            </div>
          );
        })}
      </div>
      {s.week > 0 && (
        <div style={{ position: 'absolute', left: X0, top: 540, width: CW, display: 'flex', gap: 10 }}>
          {Array.from({ length: 8 }, (_, k) => {
            const n = k + 1;
            const active = n === s.week;
            const done = n < s.week;
            return (
              <div
                key={k}
                style={{
                  width: segW, height: 56, borderRadius: 28, display: 'flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box',
                  background: active ? grad : done ? theme.okBg : theme.soft, color: active ? '#fff' : done ? theme.ok : theme.sub,
                  fontSize: 28, fontWeight: 800, letterSpacing: '-0.03em', boxShadow: active ? `0 10px 24px ${theme.shadow}` : 'none',
                  transform: `scale(${active ? 1.06 : 1})`,
                }}
              >
                T{n}
              </div>
            );
          })}
        </div>
      )}
    </>
  );
};

/* ───────── narration caption (bottom) ───────── */
export const Caption: React.FC = () => {
  const f = useCurrentFrame();
  const s = sceneAt(f);
  const c = [...SC[Math.max(0, s.idx - 1)].chunks, ...s.chunks].filter((x) => f >= x.start - 2 && f < x.end + 8).pop();
  if (!c) return null;
  const inP = snap(f - (c.start - 2), 8);
  const out = interpolate(f, [c.end + 2, c.end + 8], [1, 0], clamp);
  const q = inP * out;
  return (
    <div style={{ position: 'absolute', left: X0, width: CW, bottom: 290, display: 'flex', justifyContent: 'center', opacity: q, transform: `translateY(${(1 - q) * 18}px)`, zIndex: 30 }}>
      <div
        style={{
          background: 'rgba(255,255,255,0.97)', color: theme.ink, fontSize: 38, fontWeight: 700, letterSpacing: '-0.025em', lineHeight: 1.22,
          borderRadius: 34, padding: '22px 34px', textAlign: 'center', boxShadow: '0 18px 44px rgba(31,36,41,0.14)', boxSizing: 'border-box', maxWidth: CW,
        }}
      >
        {c.text}
      </div>
    </div>
  );
};
