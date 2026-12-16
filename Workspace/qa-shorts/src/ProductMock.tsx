import React from 'react';
import { AbsoluteFill, Composition, useCurrentFrame } from 'remotion';
import { snap } from './anim';
import { fontFamily } from './font';
import { theme, hookGrad, FPS } from './theme';
import { Backdrop } from './kit/Fx';
import { DevicesScreen, ProductScale } from './kit/p360';

// Mockup 5 giây: giao diện 360 Plus thật (kit/p360) trong cảnh ngang 1920x1080, đúng style video (hook, thẻ, phụ đề).
export const ProductMock: React.FC = () => {
  const f = useCurrentFrame();
  const hook = snap(f, 10);
  const win = snap(f - 8, 16);
  const cap = snap(f - 100, 10);
  return (
    <AbsoluteFill style={{ background: theme.bg, fontFamily }}>
      <Backdrop />
      <div style={{ position: 'absolute', top: 40, left: 0, width: 1920, display: 'flex', justifyContent: 'center', opacity: hook, transform: `translateY(${(1 - hook) * -16}px)` }}>
        <div style={{ background: hookGrad, color: '#fff', fontSize: 64, fontWeight: 800, letterSpacing: '-0.04em', borderRadius: 28, padding: '20px 40px', boxShadow: '0 24px 56px rgba(22,38,63,0.35)' }}>
          Thiết bị nào đang <span style={{ color: theme.hookKey }}>hoạt động?</span>
        </div>
      </div>
      <div style={{ opacity: win, transform: `translateY(${(1 - win) * 30}px) scale(${0.96 + 0.04 * win})`, transformOrigin: '50% 40%' }}>
        <ProductScale width={1560} x={180} y={170}><DevicesScreen frame={f - 10} highlight={f > 70 ? 1 : undefined} /></ProductScale>
      </div>
      <div style={{ position: 'absolute', bottom: 28, left: 0, width: 1920, display: 'flex', justifyContent: 'center', opacity: cap }}>
        <div style={{ background: '#fff', borderRadius: 26, padding: '14px 40px', fontSize: 50, fontWeight: 800, color: theme.ink, letterSpacing: '-0.03em', boxShadow: `0 16px 40px ${theme.shadow}` }}>
          Trang <span style={{ color: theme.primary }}>Devices</span> của 360 Plus
        </div>
      </div>
    </AbsoluteFill>
  );
};
export const ProductMockComp = () => <Composition id="product-mock" component={ProductMock} width={1920} height={1080} fps={FPS} durationInFrames={150} />;
