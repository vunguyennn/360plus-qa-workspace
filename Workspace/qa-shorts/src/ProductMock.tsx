import React from 'react';
import { AbsoluteFill, Composition, useCurrentFrame } from 'remotion';
import { snap, pop } from './anim';
import { fontFamily } from './font';
import { theme, hookGrad, FPS } from './theme';
import { Backdrop, Sparkles } from './kit/Fx';
import { Pointer } from './kit/Pointer';
import { DevicesScreen, ProductCrop, StatCard, Pill, PIcon, P, productFont } from './kit/p360';

// Mockup 5 giây v2: giao diện 360 Plus chỉ là MỘT mẫu nhỏ nổi trong cảnh; còn lại là chuỗi bước, thẻ nổi, huy hiệu, con trỏ, lấp lánh.
const NODES = [
  { icon: 'device' as const, label: 'Thiết bị', at: 18 },
  { icon: 'bell' as const, label: 'Cảnh báo', at: 40 },
  { icon: 'chart' as const, label: 'Báo cáo', at: 62 },
];

export const ProductMock: React.FC = () => {
  const f = useCurrentFrame();
  const hook = snap(f, 10);
  const win = snap(f - 12, 16);
  const cap = snap(f - 100, 10);
  const bob = Math.sin(f / 14) * 7;
  const lineP = snap(f - 24, 40);
  const winX = 1010, winY = 230, winW = 700;
  const regionH = 470; // vùng cắt: thẻ thống kê + vài hàng
  const sc = winW / 733;
  return (
    <AbsoluteFill style={{ background: theme.bg, fontFamily }}>
      <Backdrop />
      <div style={{ position: 'absolute', top: 44, left: 0, width: 1920, display: 'flex', justifyContent: 'center', opacity: hook, transform: `translateY(${(1 - hook) * -16}px)` }}>
        <div style={{ background: hookGrad, color: '#fff', fontSize: 64, fontWeight: 800, letterSpacing: '-0.04em', borderRadius: 28, padding: '20px 40px', boxShadow: '0 24px 56px rgba(22,38,63,0.35)' }}>
          Thiết bị nào đang <span style={{ color: theme.hookKey }}>hoạt động?</span>
        </div>
      </div>

      {/* chuỗi bước bên trái */}
      <svg style={{ position: 'absolute', left: 0, top: 0 }} width={1920} height={1080}>
        <line x1={250} y1={470} x2={250 + 620 * lineP} y2={470} stroke={theme.gradTo} strokeWidth={10} strokeLinecap="round" strokeDasharray="1 22" />
      </svg>
      {NODES.map((n, i) => {
        const p = pop(f - n.at);
        const lit = f >= n.at + 6;
        return (
          <div key={n.label} style={{ position: 'absolute', left: 170 + i * 310, top: 380, width: 160, whiteSpace: 'nowrap', textAlign: 'center', transform: `scale(${p})`, opacity: Math.min(1, p * 2) }}>
            <div style={{ width: 130, height: 130, margin: '0 auto', borderRadius: 65, background: lit ? 'linear-gradient(135deg,#3E5192,#6076C2)' : '#fff', border: `3px solid ${lit ? 'transparent' : theme.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 14px 34px ${theme.shadow}` }}>
              <PIcon name={n.icon} size={64} color={lit ? '#fff' : theme.primary} sw={1.7} />
            </div>
            <div style={{ marginTop: 16, fontSize: 36, fontWeight: 800, color: theme.ink, letterSpacing: '-0.02em' }}>{n.label}</div>
          </div>
        );
      })}

      {/* thẻ nổi: số liệu */}
      {(() => { const p = pop(f - 52); return (
        <div style={{ position: 'absolute', left: 300, top: 700, transform: `translateY(${bob * 0.6}px) scale(${p}) rotate(-3deg)`, fontFamily: productFont }}>
          <StatCard value="1943" label="All Devices" icon="list" selected w={300} h={150} />
        </div>
      ); })()}

      {/* mẫu giao diện nhỏ */}
      <div style={{ position: 'absolute', left: winX, top: winY, opacity: win, transform: `translateY(${(1 - win) * 40 + bob}px) rotate(${-2 * win}deg) scale(${0.9 + 0.1 * win})`, transformOrigin: '50% 50%' }}>
        <ProductCrop region={{ x: 367, y: 105, w: 733, h: regionH }} width={winW}>
          <DevicesScreen frame={f - 14} highlight={f > 88 ? 1 : undefined} />
        </ProductCrop>
      </div>
      <Pointer wps={[{ at: 60, x: 1500, y: 640 }, { at: 84, x: winX + 330 * sc, y: winY + 273 * sc, click: true }, { at: 104, x: winX + 330 * sc, y: winY + 273 * sc }]} />

      {/* bong bóng kết quả */}
      {(() => { const p = pop(f - 90); return (
        <div style={{ position: 'absolute', left: winX + 470, top: winY - 30, transform: `scale(${p}) translateY(${bob * -0.5}px)`, fontFamily: productFont }}>
          <div style={{ background: '#fff', borderRadius: 18, padding: '14px 20px', boxShadow: `0 16px 36px ${theme.shadow}`, display: 'flex', alignItems: 'center', gap: 12, fontSize: 24, fontWeight: 700 }}>
            <Pill text="Active" /> Kelly's Smartphone
          </div>
        </div>
      ); })()}
      {(() => { const p = pop(f - 70); return (
        <div style={{ position: 'absolute', left: winX + winW - 50, top: winY + 250 + bob, transform: `scale(${p})` }}>
          <div style={{ width: 70, height: 70, borderRadius: 35, background: P.red, color: '#fff', fontSize: 34, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 10px 24px rgba(229,69,58,.45)' }}>12</div>
        </div>
      ); })()}
      <Sparkles x={winX + 560} y={winY + 20} from={92} n={9} spread={110} />

      <div style={{ position: 'absolute', bottom: 36, left: 0, width: 1920, display: 'flex', justifyContent: 'center', opacity: cap }}>
        <div style={{ background: '#fff', borderRadius: 26, padding: '14px 40px', fontSize: 50, fontWeight: 800, color: theme.ink, letterSpacing: '-0.03em', boxShadow: `0 16px 40px ${theme.shadow}` }}>
          Từ <span style={{ color: theme.primary }}>thiết bị</span> đến <span style={{ color: theme.primary }}>báo cáo</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
export const ProductMockComp = () => <Composition id="product-mock" component={ProductMock} width={1920} height={1080} fps={FPS} durationInFrames={150} />;
