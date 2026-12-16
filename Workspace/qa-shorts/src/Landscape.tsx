import React from 'react';
import { AbsoluteFill } from 'remotion';
import { W, H } from './theme';

// Khung ngang 16:9 (YouTube/web). Cảnh, phụ đề, giọng, nhạc giữ y như bản short;
// chỉ đổi khung hình: bản dọc 1080x1920 đặt vừa chiều cao ở giữa,
// hai bên là chính cảnh đó phóng to, làm mờ (bản câm để không phát tiếng hai lần).
export const LW = 1920;
export const LH = 1080;

type ClipC = React.FC<{ silent?: boolean }>;

export const Landscape: React.FC<{ Clip: ClipC }> = ({ Clip }) => {
  const s = LH / H; // 0.5625
  const bgScale = LW / W; // phủ kín chiều ngang
  return (
    <AbsoluteFill style={{ background: '#16263F', overflow: 'hidden' }}>
      <AbsoluteFill style={{ filter: 'blur(36px) brightness(0.62) saturate(1.1)', transform: 'scale(1.06)' }}>
        <div
          style={{
            position: 'absolute',
            width: W,
            height: H,
            left: (LW - W * bgScale) / 2,
            top: (LH - H * bgScale) / 2,
            transform: `scale(${bgScale})`,
            transformOrigin: '0 0',
          }}
        >
          <Clip silent />
        </div>
      </AbsoluteFill>
      <div
        style={{
          position: 'absolute',
          width: W,
          height: H,
          left: (LW - W * s) / 2,
          top: 0,
          transform: `scale(${s})`,
          transformOrigin: '0 0',
          boxShadow: '0 0 120px rgba(0,0,0,0.45)',
        }}
      >
        <Clip />
      </div>
    </AbsoluteFill>
  );
};
