import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import { snap, visible } from '../../anim';
import { Sparkles } from '../../kit/Fx';
import { theme, grad } from '../../theme';
import { In, Rise, Placed } from '../../kit/In';
import { Lift, Rect } from '../../kit/Lift';
import {
  Card, Chip, Txt, Bar, IconBox, IcCheck, IcDoc, IcSpark, IcQuestion, IcArrowDown, IcList, IcPerson,
} from '../../kit/ui';
import { Pointer } from '../../kit/Pointer';
import { sc } from './script';
import { P_SETUP, P_SOURCE, P_REVIEW } from './pointer';

// Three bouncing dots: "AI is working".
const Dots: React.FC<{ from: number; to: number }> = ({ from, to }) => {
  const f = useCurrentFrame();
  if (f < from || f > to) return null;
  const o = interpolate(f, [from, from + 6, to - 6, to], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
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

// Scene shell: slides in from the right, slides out to the left, and pushes in very slowly while it plays.
const Scene: React.FC<{ from: number; to: number; children: React.ReactNode }> = ({ from, to, children }) => {
  const f = useCurrentFrame();
  const o = visible(f, from, to, 8);
  if (o <= 0) return null;
  const x = (1 - snap(f - from, 16)) * 70 - interpolate(f, [to - 8, to], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) * 70;
  const push = 1 + 0.02 * interpolate(f, [from, to], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        opacity: o,
        transform: `translateX(${x}px) scale(${push})`,
        transformOrigin: '540px 1000px',
      }}
    >
      {children}
    </div>
  );
};

// A light "checking" band sweeping down the inventory board.
const ScanBand: React.FC = () => {
  const f = useCurrentFrame();
  const a = sc(2).start + 30;
  const b = a + 56;
  if (f < a - 2 || f > b + 2) return null;
  const y = interpolate(f, [a, b], [-140, 840], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <div style={{ position: 'absolute', left: 140, top: 520, width: 800, height: 840, borderRadius: 28, overflow: 'hidden', pointerEvents: 'none', zIndex: 3 }}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: y, height: 140, background: `linear-gradient(180deg, transparent, ${theme.gradTo}33, transparent)` }} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: y + 68, height: 4, background: theme.gradTo, opacity: 0.55 }} />
    </div>
  );
};

const ArrowBounce: React.FC = () => {
  const f = useCurrentFrame();
  return <div style={{ transform: `translateY(${Math.sin(f / 5) * 7}px)` }}><IcArrowDown size={48} /></div>;
};

const WORDS: [string, boolean][] = [
  ['Người', false], ['dùng', false], ['chọn', false], ['Hủy', true], ['trước', false],
  ['khi', false], ['lưu', false], ['thì', false], ['sao?', false],
];
// Placeholder bars while AI "is listing questions", then the question types in word by word.
const QText: React.FC<{ done?: boolean }> = ({ done }) => {
  const f = useCurrentFrame();
  const t0 = sc(9).start + 2;
  const sk = done ? 0 : 1 - snap(f - t0, 8);
  return (
    <div style={{ position: 'absolute', left: 28, top: 130, width: 744 }}>
      <div style={{ position: 'absolute', top: 10, opacity: sk, display: 'flex', flexDirection: 'column', gap: 16 }}>
        <Bar w={700} h={22} />
        <Bar w={520} h={22} />
      </div>
      <div style={{ fontSize: 50, fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.16, color: theme.ink }}>
        {WORDS.map(([w, key], i) => {
          const p = done ? 1 : snap(f - (t0 + i * 2), 10);
          return (
            <span
              key={i}
              style={{
                display: 'inline-block',
                marginRight: '0.28em',
                opacity: p,
                transform: `translateY(${(1 - p) * 18}px)`,
                color: key ? theme.primary : theme.ink,
              }}
            >
              {w}
            </span>
          );
        })}
      </div>
    </div>
  );
};

/* ───────── Scene A: feature inventory ───────── */
const FEATURES = ['Alert Center', 'Collects', 'Quyền Download', 'Tính năng mới', 'Tính năng mới'];
const rowBox = (i: number): Rect => ({ x: 168, y: 620 + i * 144, w: 744, h: 128 });

const status = (i: number, f: number) => {
  const s2 = sc(2).start + 40;
  const s3 = sc(3).start + 30;
  if (f < s2) return i >= 3 ? { t: 'Mới', tone: 'soft' as const, at: -30 } : null;
  if (i === 0) return f >= s3 ? { t: 'Cần cập nhật', tone: 'warn' as const, at: s3 } : { t: 'Đã có', tone: 'ok' as const, at: s2 };
  if (i === 1) return { t: 'Thiếu', tone: 'warn' as const, at: s2 + 8 };
  if (i === 2) return { t: 'Đã có', tone: 'ok' as const, at: s2 + 16 };
  return { t: 'Thiếu', tone: 'warn' as const, at: s2 + 24 + (i - 3) * 8 };
};

const FeatureRow: React.FC<{ i: number }> = ({ i }) => {
  const f = useCurrentFrame();
  const st = status(i, f);
  const p = st ? snap(f - st.at, 10) : 0;
  const dt = st ? f - st.at : 99;
  const shake = st && st.tone === 'warn' && dt >= 0 && dt < 18 ? Math.sin(dt * 1.9) * 6 * (1 - dt / 18) : 0;
  return (
    <In from={i >= 3 ? sc(1).start + 8 + (i - 3) * 12 : -40} dy={i >= 3 ? 50 : 24} box={rowBox(i)}>
      <div
        style={{
          width: '100%', height: '100%', boxSizing: 'border-box', background: theme.bg,
          border: `2px solid ${theme.line}`, borderRadius: 22, display: 'flex', alignItems: 'center',
          padding: '0 24px', gap: 22,
        }}
      >
        <IconBox size={76} tone={i < 3 ? 'grad' : 'soft'}>
          <IcList size={38} color={i < 3 ? '#fff' : theme.primary} />
        </IconBox>
        <Txt size={44} style={{ flex: 1 }}>{FEATURES[i]}</Txt>
        {st && (
          <div style={{ transform: `translateX(${shake}px) scale(${0.85 + 0.15 * p})`, opacity: Math.min(1, p * 2) }}>
            <Chip text={st.t} tone={st.tone} size={32} />
          </div>
        )}
      </div>
    </In>
  );
};

const SceneA: React.FC = () => (
  <Scene from={-20} to={sc(5).start}>
    <In from={-40} box={{ x: 140, y: 520, w: 800, h: 840 }}>
      <Card style={{ width: '100%', height: '100%' }}>
        <Txt size={40} color={theme.sub} style={{ position: 'absolute', left: 28, top: 30 }}>Danh mục tính năng</Txt>
      </Card>
    </In>
    {FEATURES.map((_, i) => <FeatureRow key={i} i={i} />)}
    <ScanBand />
    <Sparkles x={206} y={1456} from={sc(4).start + 8} />
    <In from={sc(4).start} dy={60} bob={1} box={{ x: 140, y: 1390, w: 800, h: 210 }}>
      <Card style={{ width: '100%', height: '100%' }}>
        <div style={{ position: 'absolute', left: 28, top: 28, display: 'flex', alignItems: 'center', gap: 20 }}>
          <IconBox size={76}><IcSpark size={40} /></IconBox>
          <Txt size={44}>AI soạn bản nháp</Txt>
          <Dots from={sc(4).start + 6} to={sc(4).end} />
        </div>
        <div style={{ position: 'absolute', left: 28, top: 138, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <Bar w={700} from={sc(4).start + 10} />
          <Bar w={520} from={sc(4).start + 20} />
        </div>
      </Card>
    </In>
  </Scene>
);

/* ───────── Scene B: Project, Spec Pack, workbook ───────── */
const PROJ: Rect = { x: 140, y: 540, w: 800, h: 220 };
const SPEC: Rect = { x: 140, y: 790, w: 800, h: 250 };
const WB: Rect = { x: 140, y: 1070, w: 800, h: 530 };
const ROW_Y = (k: number) => 1226 + k * 108;
const SRC = ['Yêu cầu', 'Giao diện', 'Quy tắc'];
export const SRC_RECT: Rect = { x: 676, y: 1148, w: 262, h: 410 };

const SourceCol: React.FC<{ done?: boolean }> = ({ done }) => {
  const f = useCurrentFrame();
  const b = sc(7).start + 14;
  return (
    <>
      <Txt size={30} color={theme.sub} style={{ position: 'absolute', left: 700, top: 1176, width: 212, opacity: done ? 1 : snap(f - (sc(7).start - 4), 10) }}>Nguồn</Txt>
      {SRC.map((t, k) => {
        const p = done ? 1 : snap(f - (b + k * 14), 10);
        return (
          <div
            key={k}
            style={{
              position: 'absolute', left: 700, top: ROW_Y(k) + 18, opacity: p,
              transform: `scale(${0.9 + 0.1 * p})`, transformOrigin: '0 50%',
            }}
          >
            <Chip text={t} tone="grad" size={28} />
          </div>
        );
      })}
    </>
  );
};

const SceneB: React.FC = () => (
  <Scene from={sc(5).start - 8} to={sc(8).start - 2}>
    <In from={sc(5).start - 8} bob={0.5} box={PROJ}>
      <Card style={{ width: '100%', height: '100%' }}>
        <div style={{ position: 'absolute', left: 28, top: 28, display: 'flex', alignItems: 'center', gap: 22 }}>
          <IconBox size={84}><IcList size={42} /></IconBox>
          <div>
            <Txt size={30} weight={600} color={theme.sub}>Project ChatGPT</Txt>
            <Txt size={46}>Test case 360 Plus</Txt>
          </div>
        </div>
        <div style={{ position: 'absolute', left: 28, top: 140 }}>
          <Rise from={sc(5).start + 50}><Chip text="Quy chuẩn viết test case của team" size={30} /></Rise>
        </div>
      </Card>
    </In>
    <In from={sc(6).start} dx={-170} rot={-4} bob={2} box={SPEC}>
      <Card style={{ width: '100%', height: '100%' }}>
        <div style={{ position: 'absolute', left: 28, top: 28, display: 'flex', alignItems: 'center', gap: 22 }}>
          <IconBox size={84}><IcDoc size={42} /></IconBox>
          <div>
            <Txt size={46}>Spec Pack</Txt>
            <Txt size={34} weight={600} color={theme.sub}>Alert Center</Txt>
          </div>
        </div>
        <div style={{ position: 'absolute', left: 28, top: 152, display: 'flex', gap: 14 }}>
          {['Yêu cầu', 'Giao diện', 'Quy tắc'].map((t, k) => (
            <Rise key={t} from={sc(6).start + 60 + k * 22}><Chip text={t} size={30} /></Rise>
          ))}
        </div>
      </Card>
    </In>
    <In from={sc(7).start - 8} dy={70} box={WB}>
      <Card style={{ width: '100%', height: '100%' }}>
        <Txt size={40} style={{ position: 'absolute', left: 28, top: 24 }}>Bộ test case</Txt>
        <div style={{ position: 'absolute', right: 28, top: 28 }}><Chip text="Minh họa" size={24} /></div>
        <Txt size={30} color={theme.sub} style={{ position: 'absolute', left: 28, top: 106 }}>Bước</Txt>
        <Txt size={30} color={theme.sub} style={{ position: 'absolute', left: 270, top: 106 }}>Kỳ vọng</Txt>
        {[0, 1, 2].map((k) => (
          <div key={k} style={{ position: 'absolute', left: 28, top: ROW_Y(k) - WB.y, width: 744, height: 92, borderTop: `2px solid ${theme.line}` }}>
            <Bar w={190} from={sc(7).start + 4 + k * 10} style={{ position: 'absolute', left: 0, top: 22 }} />
            <Bar w={130} from={sc(7).start + 8 + k * 10} style={{ position: 'absolute', left: 0, top: 54 }} />
            <Bar w={230} from={sc(7).start + 6 + k * 10} style={{ position: 'absolute', left: 242, top: 22 }} />
            <Bar w={160} from={sc(7).start + 10 + k * 10} style={{ position: 'absolute', left: 242, top: 54 }} />
          </div>
        ))}
      </Card>
    </In>
    <SourceCol />
    <Pointer wps={P_SETUP} />
    <Pointer wps={P_SOURCE} />
    <Lift rect={SRC_RECT} from={sc(7).start + 62} to={sc(7).end + 8} radius={22}>
      <SourceCol done />
    </Lift>
  </Scene>
);

/* ───────── Scene C: question, BA answer, updated case ───────── */
const QBOX: Rect = { x: 140, y: 540, w: 800, h: 330 };
const QLIFT: Rect = { x: 140, y: 740, w: 800, h: 330 };
// Question card sits mid-screen while alone, then slides up when the BA answer arrives.
const QWrap: React.FC = () => {
  const f = useCurrentFrame();
  const y = QLIFT.y + (QBOX.y - QLIFT.y) * snap(f - (sc(10).start - 6), 16);
  return (
    <In from={sc(8).start - 4} box={QBOX} style={{ top: y }}><QuestionCard /></In>
  );
};
const QuestionCard: React.FC<{ done?: boolean }> = ({ done }) => (
  <Card style={{ width: '100%', height: '100%' }}>
    <div style={{ position: 'absolute', left: 28, top: 28, display: 'flex', alignItems: 'center', gap: 20 }}>
      <IconBox size={76} tone="warn"><IcQuestion size={40} color={theme.warn} /></IconBox>
      <Txt size={36} weight={600} color={theme.sub}>AI hỏi lại</Txt>
      {!done && <Dots from={sc(8).start + 14} to={sc(9).start + 6} />}
    </div>
    <div style={{ position: 'absolute', right: 28, top: 36 }}><Chip text="Chưa rõ" tone="warn" size={30} /></div>
    <QText done={done} />
  </Card>
);

const SceneC: React.FC = () => (
  <Scene from={sc(8).start - 8} to={sc(11).start - 12}>
    <QWrap />
    <In from={sc(10).start} dx={170} rot={3} bob={1.5} box={{ x: 140, y: 910, w: 800, h: 300 }}>
      <Card style={{ width: '100%', height: '100%' }}>
        <div style={{ position: 'absolute', left: 28, top: 28, display: 'flex', alignItems: 'center', gap: 22 }}>
          <div
            style={{
              width: 84, height: 84, borderRadius: 42, background: grad, color: '#fff', fontSize: 34,
              fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
          >
            BA
          </div>
          <Txt size={42}>Câu trả lời của BA</Txt>
        </div>
        <div style={{ position: 'absolute', left: 28, top: 140, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <Bar w={700} from={sc(10).start + 14} />
          <Bar w={480} from={sc(10).start + 24} />
        </div>
        <div style={{ position: 'absolute', left: 28, top: 218 }}>
          <Rise from={sc(10).start + 60}><Chip text="Nguồn xác nhận" tone="ok" size={30} /></Rise>
        </div>
      </Card>
    </In>
    <In from={sc(10).start + 76} style={{ left: 516, top: 1230 }}><ArrowBounce /></In>
    <In from={sc(10).start + 90} dy={70} bob={3} box={{ x: 140, y: 1300, w: 800, h: 290 }}>
      <Card style={{ width: '100%', height: '100%' }}>
        <div style={{ position: 'absolute', left: 28, top: 28, display: 'flex', alignItems: 'center', gap: 20 }}>
          <IconBox size={76} tone="ok"><IcCheck size={40} color={theme.ok} /></IconBox>
          <Txt size={42}>Test case đã cập nhật</Txt>
        </div>
        <div style={{ position: 'absolute', left: 28, top: 138, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <Bar w={700} from={sc(10).start + 104} />
          <Bar w={540} from={sc(10).start + 114} />
        </div>
        <div style={{ position: 'absolute', left: 28, top: 214 }}><Chip text="Nguồn: BA xác nhận" tone="ok" size={30} /></div>
      </Card>
    </In>
    <Lift rect={QLIFT} from={sc(9).start + 24} to={sc(9).end + 2} radius={28}>
      <Placed box={QLIFT}><QuestionCard done /></Placed>
    </Lift>
  </Scene>
);

/* ───────── Scene D: review and roles ───────── */
const CHECKS = ['Phạm vi', 'Các bước', 'Kết quả mong đợi'];
const RoleCard: React.FC<{ icon: React.ReactNode; title: string; l1: string; l2: string }> = ({ icon, title, l1, l2 }) => (
  <Card style={{ width: '100%', height: '100%' }}>
    <div style={{ position: 'absolute', left: 28, top: 30, display: 'flex', alignItems: 'center', gap: 22 }}>
      {icon}
      <Txt size={54} weight={800}>{title}</Txt>
    </div>
    <Txt size={42} weight={600} color={theme.sub} style={{ position: 'absolute', left: 28, top: 150, width: 744 }}>
      {l1}<br />{l2}
    </Txt>
  </Card>
);

const SceneD: React.FC = () => (
  <Scene from={sc(11).start - 12} to={sc(12).end + 20}>
    <In from={sc(11).start - 8} to={sc(12).start - 2} bob={0.8} box={{ x: 140, y: 640, w: 800, h: 480 }}>
      <Card style={{ width: '100%', height: '100%' }}>
        <div style={{ position: 'absolute', left: 28, top: 28, display: 'flex', alignItems: 'center', gap: 20 }}>
          <IconBox size={76}><IcPerson size={40} /></IconBox>
          <Txt size={46}>QA review</Txt>
        </div>
        {CHECKS.map((t, k) => (
          <div key={t} style={{ position: 'absolute', left: 28, top: 140 + k * 108 }}>
            <Rise from={sc(11).start + 36 + k * 36}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
                <IconBox size={64} tone="ok"><IcCheck size={34} color={theme.ok} from={sc(11).start + 42 + k * 36} /></IconBox>
                <Txt size={44}>{t}</Txt>
              </div>
            </Rise>
          </div>
        ))}
      </Card>
    </In>
    <In from={sc(11).start + 140} to={sc(12).start - 2} style={{ left: 516, top: 1146 }}><ArrowBounce /></In>
    <In from={sc(11).start + 150} to={sc(12).start - 2} dy={50} bob={2.2} box={{ x: 140, y: 1220, w: 800, h: 160 }}>
      <div
        style={{
          width: '100%', height: '100%', borderRadius: 28, background: grad, color: '#fff', display: 'flex',
          alignItems: 'center', justifyContent: 'center', fontSize: 48, fontWeight: 800, letterSpacing: '-0.03em',
          boxShadow: `0 18px 44px ${theme.shadow}`,
        }}
      >
        Bàn giao team automation
      </div>
    </In>
    <Pointer wps={P_REVIEW} />
    <Sparkles x={210} y={772} from={sc(12).start + 10} n={8} />
    <In from={sc(12).start} dx={-170} rot={-3} bob={1} box={{ x: 140, y: 700, w: 800, h: 330 }}>
      <RoleCard
        icon={<IconBox size={84}><IcSpark size={44} /></IconBox>}
        title="AI"
        l1="Hỗ trợ soạn thảo,"
        l2="nêu câu hỏi còn thiếu"
      />
    </In>
    <In from={sc(12).start + 60} dx={170} rot={3} bob={2.4} box={{ x: 140, y: 1070, w: 800, h: 330 }}>
      <RoleCard
        icon={<IconBox size={84} tone="ok"><IcCheck size={44} color={theme.ok} from={sc(12).start + 74} /></IconBox>}
        title="QA + BA"
        l1="Xác nhận yêu cầu,"
        l2="chịu trách nhiệm kết quả cuối"
      />
    </In>
  </Scene>
);

export const Scenes: React.FC = () => (
  <>
    <SceneA />
    <SceneB />
    <SceneC />
    <SceneD />
  </>
);
