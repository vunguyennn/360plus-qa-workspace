import React from 'react';
import { AbsoluteFill, Composition, useCurrentFrame } from 'remotion';
import { snap } from './anim';
import { fontFamily } from './font';
import { theme, hookGrad, FPS } from './theme';
import { Backdrop } from './kit/Fx';
import { Card, Chip, IcList, IconBox, Txt } from './kit/ui';

// Mockup 5 giây, bố cục ngang thật 1920x1080 (cảnh "Test case 360 Plus" của clip testcase).
const beats = [
  { label: 'Đã có', text: 'Case nào đã được viết?', at: 40, tone: undefined },
  { label: 'Cần sửa', text: 'Case nào cần cập nhật?', at: 62, tone: undefined },
  { label: 'Còn thiếu', text: 'Tình huống nào chưa kiểm tra?', at: 84, tone: 'warn' as const },
];

export const WideMock: React.FC = () => {
  const f = useCurrentFrame();
  const hook = snap(f, 10);
  const head = snap(f - 20, 12);
  const sub = snap(f - 100, 10);
  const words = 'Mỗi case đều cần một câu trả lời'.split(' ');
  return (
    <AbsoluteFill style={{ background: theme.bg, fontFamily }}>
      <Backdrop />
      <div style={{ position: 'absolute', top: 70, left: 0, width: 1920, display: 'flex', justifyContent: 'center', opacity: hook, transform: `translateY(${(1 - hook) * -16}px)` }}>
        <div style={{ background: hookGrad, color: '#fff', fontSize: 72, fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1.12, textAlign: 'center', borderRadius: 30, padding: '26px 44px', boxShadow: '0 24px 56px rgba(22,38,63,0.35)' }}>
          Test case nào <span style={{ color: theme.hookKey }}>đã có?</span> Case nào còn <span style={{ color: theme.hookKey }}>thiếu?</span>
        </div>
      </div>
      <div style={{ position: 'absolute', left: 160, top: 290, width: 1600, opacity: head, transform: `translateY(${(1 - head) * 24}px)` }}>
        <Card style={{ padding: 40, height: 400 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <IconBox size={72}><IcList size={40} /></IconBox>
            <Txt size={52}>Test case 360 Plus</Txt>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 28, marginTop: 36 }}>
            {beats.map((b) => {
              const p = snap(f - b.at, 12);
              return (
                <div key={b.label} style={{ opacity: p, transform: `translateY(${(1 - p) * 28}px) scale(${0.94 + 0.06 * p})`, background: theme.bg, border: `2px solid ${theme.line}`, borderRadius: 24, padding: '24px 28px', height: 190, boxSizing: 'border-box' }}>
                  <Chip text={b.label} tone={b.tone} size={30} />
                  <Txt size={40} style={{ marginTop: 16 }}>{b.text}</Txt>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
      <div style={{ position: 'absolute', bottom: 80, left: 0, width: 1920, display: 'flex', justifyContent: 'center', opacity: sub }}>
        <div style={{ background: theme.card, borderRadius: 28, padding: '20px 44px', fontSize: 58, fontWeight: 800, color: theme.ink, letterSpacing: '-0.03em', boxShadow: `0 16px 40px ${theme.shadow}` }}>
          {words.map((w, i) => {
            const q = snap(f - 102 - i * 2, 9);
            return <span key={i} style={{ display: 'inline-block', margin: '0 0.13em', opacity: q, transform: `translateY(${(1 - q) * 16}px)`, color: i > 4 ? theme.primary : undefined }}>{w}</span>;
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const WideMockComp = () => (
  <Composition id="wide-mock" component={WideMock} width={1920} height={1080} fps={FPS} durationInFrames={150} />
);
