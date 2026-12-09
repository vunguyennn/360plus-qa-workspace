import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import { snap, pop, visible } from '../../anim';
import { Sparkles } from '../../kit/Fx';
import { theme, grad } from '../../theme';
import { In, Rise } from '../../kit/In';
import { Lift, Rect } from '../../kit/Lift';
import { Card, Chip, Txt, Bar, IconBox, IcCheck, IcDoc, IcSpark, IcArrowDown, IcList, IcPerson } from '../../kit/ui';
import { Pointer } from '../../kit/Pointer';
import { sc, nw, T } from './script';
import { P_PICK } from './pointer';

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

// Three bouncing dots: "AI is working".
const Dots: React.FC<{ from: number; to: number }> = ({ from, to }) => {
  const f = useCurrentFrame();
  if (f < from || f > to) return null;
  const o = interpolate(f, [from, from + 6, to - 6, to], [0, 1, 1, 0], clamp);
  return (
    <div style={{ display: 'flex', gap: 8, opacity: o, marginLeft: 6 }}>
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          style={{ width: 13, height: 13, borderRadius: 7, background: theme.gradTo, transform: `translateY(${-Math.abs(Math.sin(f / 5 - i * 0.7)) * 12}px)` }}
        />
      ))}
    </div>
  );
};

// Scene shell: slides in from the right, out to the left, pushes in very slowly.
const Scene: React.FC<{ from: number; to: number; children: React.ReactNode }> = ({ from, to, children }) => {
  const f = useCurrentFrame();
  const o = visible(f, from, to, 8);
  if (o <= 0) return null;
  const x = (1 - snap(f - from, 16)) * 70 - interpolate(f, [to - 8, to], [0, 1], clamp) * 70;
  const push = 1 + 0.02 * interpolate(f, [from, to], [0, 1], clamp);
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: o, transform: `translateX(${x}px) scale(${push})`, transformOrigin: '540px 1000px' }}>
      {children}
    </div>
  );
};

const ArrowBounce: React.FC = () => {
  const f = useCurrentFrame();
  return <div style={{ transform: `translateY(${Math.sin(f / 5) * 7}px)` }}><IcArrowDown size={48} /></div>;
};

/* ───────── Week bar (stays on screen the whole clip) ───────── */
const W2 = sc(11).start - 8;
const W3 = sc(12).start - 8;
const WEEKS = ['Tuần 1', 'Tuần 2', 'Tuần 3'];

const WeekBar: React.FC = () => {
  const f = useCurrentFrame();
  const cur = f < W2 ? 0 : f < W3 ? 1 : 2;
  const fill = interpolate(f, [0, sc(10).end, W2 + 40, sc(12).end, sc(14).start], [0.06, 0.33, 0.37, 0.66, 1], clamp);
  return (
    <>
      <div style={{ position: 'absolute', left: 140, top: 520, width: 800, display: 'flex', gap: 25 }}>
        {WEEKS.map((w, i) => {
          const start = i === 0 ? -40 : i === 1 ? W2 : W3;
          const p = snap(f - start, 12);
          const active = i === cur;
          const done = i < cur;
          return (
            <div
              key={w}
              style={{
                width: 250, height: 76, borderRadius: 38, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12,
                background: active ? grad : done ? theme.okBg : theme.soft,
                color: active ? '#fff' : done ? theme.ok : theme.sub,
                fontSize: 36, fontWeight: 800, letterSpacing: '-0.03em', boxSizing: 'border-box',
                boxShadow: active ? `0 12px 30px ${theme.shadow}` : 'none',
                transform: `scale(${active ? 0.94 + 0.06 * p : 1})`,
              }}
            >
              {done && <IcCheck size={30} color={theme.ok} from={i === 0 ? W2 : W3} />}
              {w}
            </div>
          );
        })}
      </div>
      <div style={{ position: 'absolute', left: 140, top: 614, width: 800, height: 10, borderRadius: 5, background: theme.line, overflow: 'hidden' }}>
        <div style={{ width: `${fill * 100}%`, height: '100%', borderRadius: 5, background: grad }} />
      </div>
    </>
  );
};

// Step circles joined by arrows; step k lights up at starts[k] and stays lit.
const Loop: React.FC<{ y: number; labels: string[]; starts: number[]; size?: number; tones?: ('grad' | 'ok')[] }> = ({
  y, labels, starts, size = 190, tones,
}) => {
  const f = useCurrentFrame();
  const xs = [270, 540, 810];
  return (
    <>
      {xs.slice(0, -1).map((x, k) => {
        const p = snap(f - starts[k + 1] + 8, 10);
        return (
          <div key={`l${k}`} style={{ position: 'absolute', left: x + size / 2 + 8, top: y + size / 2 - 5, width: xs[k + 1] - x - size - 16, height: 10, borderRadius: 5, background: theme.line, overflow: 'hidden' }}>
            <div style={{ width: `${p * 100}%`, height: '100%', background: theme.gradTo }} />
          </div>
        );
      })}
      {labels.map((t, k) => {
        const p = snap(f - starts[k], 10);
        const lit = f >= starts[k];
        const tone = tones?.[k] ?? 'grad';
        const now = lit && (k === labels.length - 1 || f < starts[k + 1]);
        const ring = now ? 1 + Math.sin((f - starts[k]) / 4) * 0.025 : 1;
        return (
          <div key={t} style={{ position: 'absolute', left: xs[k] - size / 2, top: y, width: size, textAlign: 'center' }}>
            <div
              style={{
                width: size, height: size, borderRadius: size / 2, boxSizing: 'border-box',
                background: lit ? (tone === 'ok' ? theme.ok : grad) : theme.card,
                border: `4px solid ${lit ? 'transparent' : theme.line}`,
                boxShadow: lit ? `0 14px 34px ${theme.shadow}` : 'none',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transform: `scale(${(0.9 + 0.1 * p) * ring})`,
              }}
            >
              <div style={{ color: lit ? '#fff' : theme.sub, fontSize: 36, fontWeight: 800, letterSpacing: '-0.03em' }}>{k + 1}</div>
            </div>
            <Txt size={38} color={lit ? theme.ink : theme.sub} style={{ marginTop: 14, whiteSpace: 'nowrap', marginLeft: -40, marginRight: -40 }}>{t}</Txt>
          </div>
        );
      })}
    </>
  );
};

const Tick: React.FC<{ y: number; text: string; from: number; w?: number; x?: number }> = ({ y, text, from, w = 744, x = 168 }) => (
  <In from={from - 6} box={{ x, y, w, h: 100 }}>
    <div
      style={{
        width: '100%', height: '100%', boxSizing: 'border-box', background: theme.bg, border: `2px solid ${theme.line}`,
        borderRadius: 22, display: 'flex', alignItems: 'center', padding: '0 24px', gap: 22,
      }}
    >
      <IconBox size={64} tone="ok"><IcCheck size={34} color={theme.ok} from={from} /></IconBox>
      <Txt size={42}>{text}</Txt>
    </div>
  </In>
);

/* ───────── Scene A (s1 to s3): new QA, documents, QA Academy, pick Collects ───────── */
const DOCS = [
  { x: 140, y: 930, r: -3 }, { x: 540, y: 960, r: 2 },
  { x: 150, y: 1100, r: 2 }, { x: 530, y: 1120, r: -2 },
  { x: 140, y: 1270, r: -2 }, { x: 545, y: 1290, r: 3 },
];

const ModuleRow: React.FC<{ k: number }> = ({ k }) => {
  const f = useCurrentFrame();
  const t = sc(3).start + 40;
  const picked = k === 0 && f >= t;
  const p = snap(f - t, 10);
  return (
    <In from={sc(3).start + k * 8} dy={30} box={{ x: 168, y: 1150 + k * 120, w: 744, h: 100 }}>
      <div
        style={{
          width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 22, display: 'flex', alignItems: 'center',
          padding: '0 24px', gap: 22,
          background: picked ? theme.soft : theme.bg,
          border: `${picked ? 4 : 2}px solid ${picked ? theme.gradTo : theme.line}`,
        }}
      >
        <IconBox size={64} tone={picked ? 'grad' : 'soft'}>
          {picked ? <IcCheck size={34} from={t} /> : <IcList size={34} color={theme.primary} />}
        </IconBox>
        {k === 0 ? <Txt size={44} style={{ flex: 1 }}>Collects</Txt> : <Bar w={k === 1 ? 300 : 230} h={22} style={{ flex: 'none' }} />}
        {picked && (
          <div style={{ marginLeft: 'auto', opacity: p, transform: `scale(${0.85 + 0.15 * p})` }}>
            <Chip text="Phần đầu tiên" tone="ok" size={30} />
          </div>
        )}
      </div>
    </In>
  );
};

const SceneA: React.FC = () => (
  <Scene from={-20} to={nw(5).start - 6}>
    <In from={-40} box={{ x: 140, y: 680, w: 800, h: 190 }}>
      <Card style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', padding: '0 32px', gap: 26 }}>
        <IconBox size={96}><IcPerson size={52} /></IconBox>
        <div>
          <Txt size={50}>QA mới vào team</Txt>
          <Txt size={32} color={theme.sub} weight={600}>Nhiều tính năng, nhiều tài liệu</Txt>
        </div>
      </Card>
    </In>
    {DOCS.map((d, i) => (
      <In key={i} from={sc(1).start + 4 + i * 14} to={nw(2).start + 14} dy={-70} rot={d.r * 3} bob={i} box={{ x: d.x, y: d.y, w: 395, h: 150 }}>
        <Card style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', padding: '0 22px', gap: 18, transform: `rotate(${d.r}deg)` }}>
          <IconBox size={64} tone="soft"><IcDoc size={34} color={theme.primary} /></IconBox>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <Bar w={180} h={18} />
            <Bar w={120} h={18} />
          </div>
        </Card>
      </In>
    ))}
    <In from={nw(2).start} to={sc(2).start + 8} dy={50} bob={0.9} box={{ x: 140, y: 930, w: 800, h: 420 }}>
      <Card style={{ width: '100%', height: '100%' }}>
        <div style={{ position: 'absolute', left: 28, top: 28, display: 'flex', alignItems: 'center', gap: 20 }}>
          <IconBox size={84}><IcSpark size={44} /></IconBox>
          <Txt size={52}>Project AI</Txt>
        </div>
        <div style={{ position: 'absolute', left: 28, top: 150 }}>
          <Rise from={nw(2).start + 24}><Chip text="Toàn bộ kiến thức 360 Plus" tone="grad" size={38} /></Rise>
        </div>
        <div style={{ position: 'absolute', left: 28, top: 250, display: 'flex', gap: 18 }}>
          {[0, 1, 2, 3, 4].map((k) => (
            <Rise key={k} from={nw(2).start + 40 + k * 8}>
              <IconBox size={84} tone="soft"><IcDoc size={44} color={theme.primary} /></IconBox>
            </Rise>
          ))}
        </div>
        <Sparkles x={620} y={176} from={nw(2).start + 30} n={7} />
      </Card>
    </In>
    <In from={sc(2).start} dy={50} box={{ x: 140, y: 920, w: 800, h: 660 }}>
      <Card style={{ width: '100%', height: '100%' }}>
        <div style={{ position: 'absolute', left: 28, top: 28, display: 'flex', alignItems: 'center', gap: 20 }}>
          <IconBox size={76}><IcSpark size={40} /></IconBox>
          <Txt size={48}>QA Academy</Txt>
        </div>
        <div style={{ position: 'absolute', left: 28, top: 126 }}>
          <Rise from={sc(2).start + 22}><Chip text="Mục tiêu tuần đầu" tone="warn" size={34} /></Rise>
        </div>
      </Card>
    </In>
    {[0, 1, 2].map((k) => <ModuleRow key={k} k={k} />)}
    <Pointer wps={P_PICK} />
    <Sparkles x={250} y={1200} from={sc(3).start + 42} n={7} />
  </Scene>
);

/* ───────── Scene A2 (new 5): ask the AI, answer from the Project ───────── */
const SceneA2: React.FC = () => (
  <Scene from={nw(5).start - 8} to={sc(4).start - 6}>
    <In from={nw(5).start - 4} dx={150} rot={2} box={{ x: 140, y: 690, w: 800, h: 200 }}>
      <Card style={{ width: '100%', height: '100%' }}>
        <div style={{ position: 'absolute', left: 28, top: 26, display: 'flex', alignItems: 'center', gap: 18 }}>
          <IconBox size={64}><IcPerson size={36} /></IconBox>
          <Txt size={40}>QA mới hỏi AI</Txt>
        </div>
        <div style={{ position: 'absolute', left: 28, top: 116, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Bar w={640} h={20} from={nw(5).start + 4} />
          <Bar w={440} h={20} from={nw(5).start + 12} />
        </div>
      </Card>
    </In>
    <In from={nw(5).start + 34} dx={-150} rot={-2} bob={1} box={{ x: 140, y: 930, w: 800, h: 620 }}>
      <Card style={{ width: '100%', height: '100%' }}>
        <div style={{ position: 'absolute', left: 28, top: 28, display: 'flex', alignItems: 'center', gap: 18 }}>
          <IconBox size={76}><IcSpark size={40} /></IconBox>
          <Txt size={44}>AI trả lời</Txt>
          <Dots from={nw(5).start + 40} to={nw(5).start + 80} />
        </div>
        <div style={{ position: 'absolute', left: 28, top: 140 }}>
          <Rise from={nw(5).start + 70}><Chip text="Dựa trên Project" tone="grad" size={36} /></Rise>
        </div>
        <div style={{ position: 'absolute', left: 28, top: 240, display: 'flex', flexDirection: 'column', gap: 22 }}>
          <Bar w={700} h={20} from={nw(5).start + 80} />
          <Bar w={560} h={20} from={nw(5).start + 90} />
        </div>
        <div style={{ position: 'absolute', left: 28, top: 360, width: 744, display: 'flex', flexDirection: 'column', gap: 16 }}>
          {[0, 1].map((k) => (
            <Rise key={k} from={nw(5).start + 120 + k * 18} style={{ display: 'block' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 18, background: theme.bg, border: `2px solid ${theme.line}`, borderRadius: 20, padding: '14px 20px' }}>
                <IconBox size={56} tone="soft"><IcDoc size={30} color={theme.primary} /></IconBox>
                <Txt size={36}>Tài liệu liên quan</Txt>
              </div>
            </Rise>
          ))}
        </div>
      </Card>
    </In>
    <Sparkles x={220} y={1000} from={nw(5).start + 72} />
  </Scene>
);

/* ───────── Scene B (s4, s5): daily loop and AI hint ───────── */
const SceneB: React.FC = () => (
  <Scene from={sc(4).start - 8} to={nw(9).start - 6}>
    <In from={sc(4).start - 4} box={{ x: 140, y: 680, w: 800, h: 80 }} style={{ display: 'flex', justifyContent: 'center' }}>
      <Chip text="Mỗi ngày" tone="soft" size={42} />
    </In>
    <Loop y={800} labels={['Học', 'Thực hành', 'Quiz']} starts={[sc(4).start + 12, sc(4).start + 44, sc(4).start + 76]} />
    <In from={nw(7).start} to={sc(5).start + 4} dy={60} bob={0.8} box={{ x: 140, y: 1150, w: 800, h: 430 }}>
      <Card style={{ width: '100%', height: '100%' }}>
        <div style={{ position: 'absolute', left: 28, top: 28, display: 'flex', alignItems: 'center', gap: 20 }}>
          <IconBox size={76}><IcSpark size={40} /></IconBox>
          <Txt size={46}>AI đưa quiz</Txt>
        </div>
        <div style={{ position: 'absolute', left: 28, top: 140, width: 744, display: 'flex', flexDirection: 'column', gap: 22 }}>
          <Rise from={nw(7).start + 20} style={{ display: 'block' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 20, background: theme.bg, border: `2px solid ${theme.line}`, borderRadius: 22, padding: '14px 22px' }}>
              <IconBox size={60} tone="ok"><IcCheck size={32} color={theme.ok} from={nw(7).start + 40} /></IconBox>
              <Txt size={40}>Bạn ấy tự trả lời trước</Txt>
            </div>
          </Rise>
          <Rise from={nw(7).start + 70} style={{ display: 'block' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 20, background: theme.bg, border: `2px solid ${theme.line}`, borderRadius: 22, padding: '14px 22px' }}>
              <IconBox size={60} tone="soft"><IcList size={32} color={theme.primary} /></IconBox>
              <Txt size={40}>Rồi mới xem góp ý</Txt>
            </div>
          </Rise>
        </div>
      </Card>
    </In>
    <In from={sc(5).start} to={nw(9).start - 8} dy={60} bob={1} box={{ x: 140, y: 1150, w: 800, h: 430 }}>
      <Card style={{ width: '100%', height: '100%' }}>
        <div style={{ position: 'absolute', left: 28, top: 28, display: 'flex', alignItems: 'center', gap: 20 }}>
          <IconBox size={76}><IcSpark size={40} /></IconBox>
          <Txt size={46}>AI nhận xét</Txt>
          <Dots from={sc(5).start + 6} to={sc(5).start + 40} />
        </div>
        <div style={{ position: 'absolute', left: 28, top: 140, display: 'flex', flexDirection: 'column', gap: 26 }}>
          <Rise from={sc(5).start + 30}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
              <Chip text="Điểm cần ôn" tone="warn" size={36} />
              <Bar w={300} from={sc(5).start + 34} />
            </div>
          </Rise>
          <Rise from={sc(5).start + 62}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
              <Chip text="Bài tiếp theo" tone="ok" size={36} />
              <Bar w={300} from={sc(5).start + 66} />
            </div>
          </Rise>
        </div>
      </Card>
    </In>
    <Sparkles x={200} y={1220} from={sc(5).start + 40} />
  </Scene>
);

/* ───────── Scene R (new 9 to 12): rule, the AI does not update its knowledge from the learner ───────── */
const SceneR: React.FC = () => {
  const f = useCurrentFrame();
  const shake = f >= nw(11).start + 16 && f < nw(11).start + 36 ? Math.sin((f - nw(11).start) * 2) * 6 * (1 - (f - nw(11).start - 16) / 20) : 0;
  return (
    <Scene from={nw(9).start - 8} to={sc(6).start - 6}>
      <In from={nw(9).start - 4} bob={0.5} box={{ x: 140, y: 680, w: 800, h: 170 }}>
        <div
          style={{
            width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 28, background: theme.warnBg, border: `4px solid ${theme.warn}`,
            display: 'flex', alignItems: 'center', gap: 24, padding: '0 30px',
          }}
        >
          <IconBox size={84} tone="warn"><IcSpark size={44} color={theme.warn} /></IconBox>
          <div>
            <Txt size={34} color={theme.warn}>Rule của Project</Txt>
            <Txt size={46}>AI không tự cập nhật kiến thức</Txt>
          </div>
        </div>
      </In>
      <In from={nw(10).start} dx={150} rot={2} bob={1} box={{ x: 140, y: 880, w: 800, h: 190 }}>
        <Card style={{ width: '100%', height: '100%', transform: `translateX(${shake}px)` }}>
          <div style={{ position: 'absolute', left: 28, top: 24, display: 'flex', alignItems: 'center', gap: 18 }}>
            <IconBox size={64}><IcPerson size={36} /></IconBox>
            <Txt size={38}>Người mới viết</Txt>
          </div>
          <Txt size={42} style={{ position: 'absolute', left: 28, top: 104, width: 744 }}>Workspace Admin không có quyền thấy Settings</Txt>
        </Card>
      </In>
      <In from={nw(11).start} dx={-150} rot={-2} bob={2} box={{ x: 140, y: 1100, w: 800, h: 250 }}>
        <Card style={{ width: '100%', height: '100%', border: `4px solid ${theme.warn}` }}>
          <div style={{ position: 'absolute', left: 28, top: 24, display: 'flex', alignItems: 'center', gap: 18 }}>
            <IconBox size={64}><IcSpark size={36} /></IconBox>
            <Txt size={38}>AI phản bác</Txt>
            <Dots from={nw(11).start + 6} to={nw(11).start + 30} />
          </div>
          <div style={{ position: 'absolute', left: 28, top: 104 }}>
            <Rise from={nw(11).start + 28}><Txt size={40}>Khác với kiến thức trong Project</Txt></Rise>
          </div>
          <div style={{ position: 'absolute', left: 28, top: 172, display: 'flex', gap: 16 }}>
            <Rise from={nw(11).start + 44}><Chip text="Không nghe theo" tone="warn" size={32} /></Rise>
            <Rise from={nw(11).start + 62}><Chip text="Đối chiếu kiến thức" tone="soft" size={32} /></Rise>
          </div>
        </Card>
      </In>
      <In from={nw(12).start} dy={50} bob={1.6} box={{ x: 140, y: 1380, w: 800, h: 180 }}>
        <Card style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', padding: '0 30px', gap: 24 }}>
          <IconBox size={84} tone="ok"><IcCheck size={44} color={theme.ok} from={nw(12).start + 26} /></IconBox>
          <div>
            <Txt size={34} color={theme.sub}>Kiến thức chỉ đổi khi</Txt>
            <Txt size={48}>Team xác nhận</Txt>
          </div>
        </Card>
      </In>
      <Sparkles x={250} y={1450} from={nw(12).start + 28} n={7} />
    </Scene>
  );
};

/* ───────── Scene C (s6 to s9): quiz about Download, two accounts ───────── */
const PAIR: Rect = { x: 140, y: 1120, w: 800, h: 440 };

// Drawn in page coordinates so the Lift copy matches exactly.
const AccountPair: React.FC = () => {
  const f = useCurrentFrame();
  const btn = pop(f - (sc(7).start + 16));
  const miss = snap(f - (sc(7).start + 30), 10);
  return (
    <>
      {[0, 1].map((k) => {
        const p = snap(f - (sc(6).start + 20 + k * 14), 12);
        const x = PAIR.x + k * 420;
        return (
          <div
            key={k}
            style={{
              position: 'absolute', left: x, top: PAIR.y, width: 380, height: PAIR.h, boxSizing: 'border-box',
              background: theme.card, border: `2px solid ${theme.line}`, borderRadius: 28, boxShadow: `0 10px 30px ${theme.shadow}`,
              opacity: p, transform: `translateY(${(1 - p) * 40}px)`,
            }}
          >
            <div style={{ position: 'absolute', left: 24, top: 26, display: 'flex', alignItems: 'center', gap: 16 }}>
              <IconBox size={72} tone={k === 0 ? 'grad' : 'soft'}><IcPerson size={40} color={k === 0 ? '#fff' : theme.primary} /></IconBox>
              <Txt size={40}>Tài khoản {k === 0 ? 'A' : 'B'}</Txt>
            </div>
            <div style={{ position: 'absolute', left: 24, top: 136, display: 'flex', flexDirection: 'column', gap: 16 }}>
              <Bar w={300} h={20} />
              <Bar w={220} h={20} />
            </div>
            <div style={{ position: 'absolute', left: 24, right: 24, top: 270, height: 120 }}>
              {k === 0 ? (
                <div
                  style={{
                    height: '100%', borderRadius: 24, background: grad, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 44, fontWeight: 800, letterSpacing: '-0.03em', transform: `scale(${Math.max(0, btn)})`, opacity: Math.min(1, btn * 2),
                  }}
                >
                  Download
                </div>
              ) : (
                <div
                  style={{
                    height: '100%', borderRadius: 24, border: `4px dashed ${theme.line}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center',
                    justifyContent: 'center', fontSize: 38, fontWeight: 700, color: theme.warn, opacity: miss,
                  }}
                >
                  Không có nút
                </div>
              )}
            </div>
          </div>
        );
      })}
    </>
  );
};

const Photo: React.FC = () => (
  <svg width="100%" height="100%" viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice">
    <rect width="400" height="220" fill={theme.soft} />
    <circle cx="300" cy="64" r="26" fill={theme.hookKey} />
    <path d="M0 220 L110 90 L190 170 L260 110 L400 220 Z" fill={theme.gradTo} opacity="0.75" />
    <path d="M0 220 L90 140 L170 220 Z" fill={theme.primary} opacity="0.8" />
  </svg>
);

const SceneC: React.FC = () => (
  <Scene from={sc(6).start - 8} to={sc(10).start - 6}>
    <In from={sc(6).start - 4} to={sc(8).start + 4} box={{ x: 140, y: 660, w: 800, h: 80 }} style={{ display: 'flex', justifyContent: 'center' }}>
      <Chip text="Quiz · Download" tone="grad" size={42} />
    </In>
    <In from={sc(6).start + 4} to={sc(8).start + 4} bob={0.6} box={{ x: 270, y: 770, w: 540, h: 240 }}>
      <Card style={{ width: '100%', height: '100%', overflow: 'hidden', padding: 10 }}>
        <div style={{ width: '100%', height: '100%', borderRadius: 20, overflow: 'hidden' }}><Photo /></div>
      </Card>
    </In>
    <In from={sc(6).start + 12} to={sc(8).start + 4} style={{ left: 304, top: 1030 }}><ArrowBounce /></In>
    <In from={sc(6).start + 16} to={sc(8).start + 4} style={{ left: 724, top: 1030 }}><ArrowBounce /></In>
    <AccountPair />
    <Lift rect={PAIR} from={sc(7).start + 34} to={sc(7).end - 2}>
      <AccountPair />
    </Lift>
    <In from={sc(8).start} to={nw(17).start + 4} dx={-150} rot={-2} bob={1} box={{ x: 140, y: 690, w: 800, h: 190 }}>
      <Card style={{ width: '100%', height: '100%' }}>
        <div style={{ position: 'absolute', left: 28, top: 26, display: 'flex', alignItems: 'center', gap: 18 }}>
          <IconBox size={64}><IcPerson size={36} /></IconBox>
          <Txt size={40}>QA mới trả lời</Txt>
        </div>
        <div style={{ position: 'absolute', left: 28, top: 112, display: 'flex', gap: 16 }}>
          <Rise from={sc(8).start + 26}><Chip text="So sánh vai trò" tone="soft" size={34} /></Rise>
          <Rise from={sc(8).start + 46}><Chip text="Quyền Download" tone="soft" size={34} /></Rise>
        </div>
      </Card>
    </In>
    <In from={nw(17).start} dx={-150} rot={-2} bob={1} box={{ x: 140, y: 690, w: 800, h: 190 }}>
      <Card style={{ width: '100%', height: '100%' }}>
        <div style={{ position: 'absolute', left: 28, top: 26, display: 'flex', alignItems: 'center', gap: 18 }}>
          <IconBox size={64}><IcSpark size={36} /></IconBox>
          <Txt size={40}>AI nhận xét kết quả</Txt>
          <Dots from={nw(17).start + 6} to={nw(17).start + 40} />
        </div>
        <div style={{ position: 'absolute', left: 28, top: 112, display: 'flex', gap: 16 }}>
          <Rise from={nw(17).start + 40}><Chip text="Đã xác minh" tone="ok" size={34} /></Rise>
          <Rise from={nw(17).start + 58}><Chip text="Xong quiz" tone="ok" size={34} /></Rise>
        </div>
      </Card>
    </In>
    <In from={nw(18).start} dy={50} bob={1.4} box={{ x: 140, y: 910, w: 380, h: 190 }}>
      <Card style={{ width: '100%', height: '100%', borderColor: theme.ok, borderWidth: 4 }}>
        <div style={{ position: 'absolute', left: 22, top: 22 }}><Chip text="Nắm vững" tone="ok" size={32} /></div>
        <Txt size={42} style={{ position: 'absolute', left: 22, top: 106 }}>Học tiếp</Txt>
      </Card>
    </In>
    <In from={nw(18).start + 36} dy={50} bob={2.2} box={{ x: 560, y: 910, w: 380, h: 190 }}>
      <Card style={{ width: '100%', height: '100%', borderColor: theme.warn, borderWidth: 4 }}>
        <div style={{ position: 'absolute', left: 22, top: 22 }}><Chip text="Chưa vững" tone="warn" size={32} /></div>
        <Txt size={42} style={{ position: 'absolute', left: 22, top: 106 }}>Ôn lại</Txt>
      </Card>
    </In>
    <In from={sc(9).start} to={nw(17).start + 4} dx={150} rot={2} bob={2} box={{ x: 140, y: 910, w: 800, h: 190 }}>
      <Card style={{ width: '100%', height: '100%' }}>
        <div style={{ position: 'absolute', left: 28, top: 26, display: 'flex', alignItems: 'center', gap: 18 }}>
          <IconBox size={64}><IcSpark size={36} /></IconBox>
          <Txt size={40}>AI góp ý thêm</Txt>
        </div>
        <div style={{ position: 'absolute', left: 28, top: 112, display: 'flex', gap: 16 }}>
          <Rise from={sc(9).start + 30}><Chip text="Project" tone="warn" size={34} /></Rise>
          <Rise from={sc(9).start + 50}><Chip text="Ngữ cảnh" tone="warn" size={34} /></Rise>
        </div>
      </Card>
    </In>
    <Sparkles x={760} y={1000} from={sc(9).start + 32} />
  </Scene>
);

/* ───────── Scene D (s10): end of week review ───────── */
const SceneD: React.FC = () => (
  <Scene from={sc(10).start - 8} to={sc(11).start - 6}>
    <In from={sc(10).start - 4} bob={0.5} box={{ x: 140, y: 680, w: 800, h: 560 }}>
      <Card style={{ width: '100%', height: '100%' }}>
        <div style={{ position: 'absolute', left: 28, top: 28, display: 'flex', alignItems: 'center', gap: 16 }}>
          <IconBox size={76}><IcPerson size={40} /></IconBox>
          <IconBox size={76} tone="soft"><IcPerson size={40} color={theme.primary} /></IconBox>
          <Txt size={44}>Cuối tuần xem lại</Txt>
        </div>
      </Card>
    </In>
    <Tick y={830} text="Nội dung đã học" from={sc(10).start + 40} />
    <Tick y={950} text="Kết quả quiz" from={sc(10).start + 76} />
    <Tick y={1070} text="Điểm còn vướng" from={sc(10).start + 112} />
    <In from={sc(10).start + 120} style={{ left: 516, top: 1260 }}><ArrowBounce /></In>
    <In from={sc(10).start + 128} dy={50} bob={2} box={{ x: 140, y: 1340, w: 800, h: 150 }}>
      <div
        style={{
          width: '100%', height: '100%', borderRadius: 28, background: grad, color: '#fff', display: 'flex', alignItems: 'center',
          justifyContent: 'center', fontSize: 50, fontWeight: 800, letterSpacing: '-0.03em', boxShadow: `0 18px 44px ${theme.shadow}`,
        }}
      >
        Mục tiêu tuần sau
      </div>
    </In>
    <Sparkles x={540} y={1340} from={sc(10).start + 132} n={8} />
  </Scene>
);

/* ───────── Scene E (s11): week 2, more conditions ───────── */
const SceneE: React.FC = () => (
  <Scene from={sc(11).start - 8} to={sc(12).start - 6}>
    <In from={sc(11).start - 2} box={{ x: 140, y: 680, w: 800, h: 80 }} style={{ display: 'flex', justifyContent: 'center' }}>
      <Txt size={40} color={theme.sub} weight={700}>Nhiều điều kiện hơn</Txt>
    </In>
    <div style={{ position: 'absolute', left: 140, top: 780, width: 800, display: 'flex', justifyContent: 'center', gap: 20 }}>
      <Rise from={sc(11).start + 14}><Chip text="Vai trò" tone="soft" size={42} /></Rise>
      <Rise from={sc(11).start + 26}><Chip text="Project" tone="soft" size={42} /></Rise>
      <Rise from={sc(11).start + 38}><Chip text="Ngữ cảnh" tone="soft" size={42} /></Rise>
    </div>
    <Loop y={950} labels={['Học', 'Quiz', 'Xác minh']} starts={[sc(11).start + 52, sc(11).start + 82, sc(11).start + 112]} tones={['grad', 'grad', 'ok']} />
    <In from={sc(11).start + 100} dy={50} bob={1.4} box={{ x: 140, y: 1310, w: 800, h: 170 }}>
      <Card style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22 }}>
        <IconBox size={84} tone="soft"><IcList size={44} color={theme.primary} /></IconBox>
        <Txt size={50}>Môi trường training</Txt>
      </Card>
    </In>
  </Scene>
);

/* ───────── Scene F (s12, s13): week 3, small task and evidence ───────── */
const SceneF: React.FC = () => (
  <Scene from={sc(12).start - 8} to={nw(23).start - 6}>
    <In from={sc(12).start - 4} bob={0.7} box={{ x: 140, y: 680, w: 800, h: 520 }}>
      <Card style={{ width: '100%', height: '100%' }}>
        <div style={{ position: 'absolute', left: 28, top: 28, display: 'flex', alignItems: 'center', gap: 20 }}>
          <IconBox size={76}><IcDoc size={40} /></IconBox>
          <Txt size={48}>Nhiệm vụ nhỏ</Txt>
        </div>
      </Card>
    </In>
    <Tick y={830} text="Đọc yêu cầu" from={sc(12).start + 44} />
    <Tick y={950} text="Đề xuất test case" from={sc(12).start + 84} />
    <Tick y={1070} text="Chạy thử một luồng" from={sc(12).start + 124} />
    <In from={sc(13).start} dy={60} bob={1} box={{ x: 140, y: 1260, w: 800, h: 150 }}>
      <Card style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', padding: '0 28px', gap: 22 }}>
        <IconBox size={76} tone="soft"><IcDoc size={40} color={theme.primary} /></IconBox>
        <Txt size={42} style={{ flex: 1 }}>Bài làm và bằng chứng</Txt>
      </Card>
    </In>
    <In from={sc(13).start + 18} style={{ left: 516, top: 1420 }}><ArrowBounce /></In>
    <In from={sc(13).start + 30} dy={60} bob={2} box={{ x: 140, y: 1480, w: 800, h: 130 }}>
      <Card style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', padding: '0 28px', gap: 22 }}>
        <IconBox size={72}><IcPerson size={40} /></IconBox>
        <Txt size={42} style={{ flex: 1 }}>Người hướng dẫn review</Txt>
        <IconBox size={64} tone="ok"><IcCheck size={34} color={theme.ok} from={sc(13).start + 50} /></IconBox>
      </Card>
    </In>
    <Sparkles x={880} y={1545} from={sc(13).start + 52} n={7} />
  </Scene>
);

/* ───────── Scene H (new 23): what the trial looks at in training ───────── */
const SceneH: React.FC = () => (
  <Scene from={nw(23).start - 8} to={sc(14).start - 6}>
    <In from={nw(23).start - 4} bob={0.6} box={{ x: 140, y: 680, w: 800, h: 580 }}>
      <Card style={{ width: '100%', height: '100%' }}>
        <div style={{ position: 'absolute', left: 28, top: 28, display: 'flex', alignItems: 'center', gap: 20 }}>
          <IconBox size={76}><IcPerson size={40} /></IconBox>
          <Txt size={46}>Thử nghiệm training</Txt>
        </div>
      </Card>
    </In>
    <Tick y={830} text="Tự thực hành" from={nw(23).start + 34} />
    <Tick y={950} text="Giải thích" from={nw(23).start + 70} />
    <Tick y={1070} text="Xác minh" from={nw(23).start + 104} />
    <In from={nw(23).start + 120} dy={50} bob={1.2} box={{ x: 140, y: 1320, w: 800, h: 150 }}>
      <Card style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22 }}>
        <Txt size={44} color={theme.sub}>QA mới làm được đến đâu?</Txt>
      </Card>
    </In>
  </Scene>
);

/* ───────── Scene G (s14): try a feature group, then adjust ───────── */
const Spin: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <svg width="96" height="96" viewBox="0 0 24 24" fill="none" stroke={theme.primary} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" style={{ transform: `rotate(${f * 3}deg)` }}>
      <path d="M20 12a8 8 0 1 1-2.6-5.9" /><path d="M20 4v5h-5" />
    </svg>
  );
};

const SceneG: React.FC = () => (
  <Scene from={sc(14).start - 8} to={T.endStart + 12}>
    <In from={sc(14).start - 2} bob={0.4} box={{ x: 140, y: 680, w: 800, h: 480 }}>
      <Card style={{ width: '100%', height: '100%' }}>
        <div style={{ position: 'absolute', left: 28, top: 28, display: 'flex', alignItems: 'center', gap: 20 }}>
          <IconBox size={76}><IcList size={40} /></IconBox>
          <Txt size={46}>Một nhóm tính năng</Txt>
        </div>
        <div style={{ position: 'absolute', left: 28, top: 150, display: 'flex', flexDirection: 'column', gap: 24 }}>
          <Bar w={700} from={sc(14).start + 14} />
          <Bar w={560} from={sc(14).start + 24} />
          <Bar w={640} from={sc(14).start + 34} />
        </div>
        <div style={{ position: 'absolute', left: 28, top: 380 }}>
          <Rise from={sc(14).start + 40}><Chip text="Thử trước" tone="soft" size={36} /></Rise>
        </div>
      </Card>
    </In>
    <In from={sc(14).start + 56} style={{ left: 516, top: 1190 }}><ArrowBounce /></In>
    <div style={{ position: 'absolute', left: 140, top: 1290, width: 800, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 28 }}>
      <Rise from={sc(14).start + 64}><Chip text="Kết quả thực tế" tone="ok" size={42} /></Rise>
      <Rise from={sc(14).start + 70}><Spin /></Rise>
      <Rise from={sc(14).start + 78}><Chip text="Điều chỉnh" tone="grad" size={42} /></Rise>
    </div>
  </Scene>
);

export const Scenes: React.FC = () => (
  <>
    <WeekBar />
    <SceneA />
    <SceneA2 />
    <SceneB />
    <SceneR />
    <SceneC />
    <SceneD />
    <SceneE />
    <SceneF />
    <SceneH />
    <SceneG />
    <MinhHoa />
  </>
);

const MinhHoa: React.FC = () => (
  <div style={{ position: 'absolute', left: 0, top: 1604, width: 1080, textAlign: 'center', fontSize: 28, fontWeight: 600, color: theme.sub, opacity: 0.75, letterSpacing: '-0.01em' }}>
    Minh họa
  </div>
);
