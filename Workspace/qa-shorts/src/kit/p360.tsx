import React from 'react';
import { loadFont } from '@remotion/google-fonts/Roboto';
import { snap } from '../anim';

// LEGACY (Vu 2026-12-16: style này bị loại, KHÔNG dùng cho clip mới). Chỉ còn vì src/clips/bcevent/wide import. 360 Plus WEB product UI, dựng bằng code theo ảnh chụp workspace thật (Devices, Home, Action Alerts, Map, History, Sign in).
// Thiết kế ở khổ gốc P_W x P_H (1913x900 = cửa sổ trình duyệt desktop). Cảnh video đặt nó vào bằng <ProductScale>.
// Màu/cỡ chữ là ước lượng từ ảnh: sửa ở P (một chỗ), đừng ghi cứng trong cảnh.

export const { fontFamily: productFont } = loadFont('normal', { weights: ['400', '500', '700'], subsets: ['latin', 'latin-ext', 'vietnamese'] });

export const P_W = 1913;
export const P_H = 900;

export const P = {
  blue: '#1F6FEB',        // chữ số lớn, link, nút +, mục menu đang chọn
  blueDeep: '#1B4FD8',    // banner "What's New" (gradient xuống #1E40C8)
  blueSoft: '#E4ECFB',    // nền mục menu đang chọn, ô icon
  blueBorder: '#9DBCF2',  // viền thẻ thống kê đang chọn
  page: '#F4F6FB',        // nền trang
  panel: '#F0F3FA',       // nền menu cấp 2 (Manage, Alert Center...)
  card: '#FFFFFF',
  line: '#E3E7EF',
  ink: '#1F2937',
  sub: '#6B7280',
  green: '#1FB155',       // Active, Resolved
  red: '#E5453A',         // Unassigned, huy hiệu thông báo
  amber: '#F5A524',       // Assigned, Reviews
  archivedBlue: '#1E6FF2',
  gray: '#6B7280',
};

type IconName = 'home' | 'folder' | 'bell' | 'collects' | 'grid' | 'map' | 'chart' | 'globe' | 'gear' | 'plus' | 'search' | 'download' | 'device' | 'camera' | 'wave' | 'watch' | 'target' | 'list' | 'filter' | 'check' | 'alertbox' | 'user' | 'chev';
const PATHS: Record<IconName, string> = {
  home: 'M3 11l9-8 9 8v10h-6v-6H9v6H3z',
  folder: 'M3 6h6l2 2h10v11H3z',
  bell: 'M6 9a6 6 0 0112 0c0 6 2 7 2 7H4s2-1 2-7M10 20a2 2 0 004 0',
  collects: 'M4 7h16v12H4zM8 7V4h8v3M9 13l2 2 4-4',
  grid: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  map: 'M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14',
  chart: 'M3 17l6-6 4 4 8-8',
  globe: 'M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
  gear: 'M12 8a4 4 0 100 8 4 4 0 000-8zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2',
  plus: 'M12 5v14M5 12h14',
  search: 'M11 4a7 7 0 100 14 7 7 0 000-14zM16 16l5 5',
  download: 'M12 3v12M7 10l5 5 5-5M4 20h16',
  device: 'M8 3h8a1 1 0 011 1v16a1 1 0 01-1 1H8a1 1 0 01-1-1V4a1 1 0 011-1zM11 18h2',
  camera: 'M3 8h12v8H3zM15 11l6-3v8l-6-3',
  wave: 'M8 8a5 5 0 000 8M16 8a5 5 0 010 8M12 11v2',
  watch: 'M9 3h6l1 4H8zM9 21h6l1-4H8zM8 7h8v10H8z',
  target: 'M12 4a8 8 0 100 16 8 8 0 000-16zM12 9a3 3 0 100 6 3 3 0 000-6z',
  list: 'M8 6h12M8 12h12M8 18h12M4 6h1M4 12h1M4 18h1',
  filter: 'M4 6h16M7 12h10M10 18h4',
  check: 'M5 12l5 5 9-10',
  alertbox: 'M5 4h14v16H5zM12 8v5M12 16v1',
  user: 'M12 4a4 4 0 100 8 4 4 0 000-8zM4 20c0-4 4-6 8-6s8 2 8 6',
  chev: 'M9 6l6 6-6 6',
};
export const PIcon: React.FC<{ name: IconName; size?: number; color?: string; fill?: boolean; sw?: number }> = ({ name, size = 24, color = P.ink, fill, sw = 1.8 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill ? color : 'none'} stroke={color} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
    <path d={PATHS[name]} />
  </svg>
);

// ---------------- Khung cửa sổ sản phẩm ----------------
export type RailItem = { icon: IconName; label: string };
export const RAIL: RailItem[] = [
  { icon: 'home', label: 'Home' }, { icon: 'folder', label: 'Project Plural' }, { icon: 'bell', label: 'Alert Center' },
  { icon: 'collects', label: 'Collects' }, { icon: 'grid', label: 'Dashboards' }, { icon: 'map', label: 'Map' },
  { icon: 'chart', label: 'Reports' }, { icon: 'globe', label: 'Manage' },
];

const Logo: React.FC = () => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
    <div style={{ width: 34, height: 22, borderRadius: 12, background: '#2F5DB5' }} />
    <span style={{ fontSize: 26, fontWeight: 700, color: '#1D2540', letterSpacing: '-0.02em' }}>360<sup style={{ fontSize: 13 }}>°</sup><span style={{ fontWeight: 300 }}> Plus</span></span>
  </div>
);

export const ProductWindow: React.FC<{
  rail?: string;                                   // mục rail đang chọn, vd 'Manage'
  panel?: { title: string; groups: { heading?: string; items: { label: string; icon?: IconName; active?: boolean }[] }[] };
  crumbs?: string[];                               // vd ['Manage','Devices']
  shortcuts?: string[];
  clock?: string;
  hideTop?: boolean;
  children?: React.ReactNode;
}> = ({ rail = 'Home', panel, crumbs, shortcuts = ['Action Alerts', 'Broadcast Events', 'Customize', 'Devices', 'Event History', 'File Templates', 'Map'], clock = '1:53:16 (UTC-5.00) EST', children }) => {
  const railW = 86;
  const panelW = panel ? 281 : 0;
  const x0 = railW + panelW;
  return (
    <div style={{ position: 'relative', width: P_W, height: P_H, background: P.page, fontFamily: productFont, color: P.ink, overflow: 'hidden' }}>
      {/* thanh trên */}
      <div style={{ position: 'absolute', inset: '0 0 auto 0', height: 104, background: '#fff', borderBottom: `1px solid ${P.line}` }}>
        <div style={{ position: 'absolute', left: 24, top: 15 }}><Logo /></div>
        <div style={{ position: 'absolute', left: 332, top: 5, width: 944, height: 48, border: `1px solid ${P.line}`, borderRadius: 10, display: 'flex', alignItems: 'center', gap: 16, padding: '0 16px', boxSizing: 'border-box', color: '#9AA3B2', fontSize: 19 }}>
          <PIcon name="search" size={22} color="#6B7280" /> Search or run a command…
          <div style={{ marginLeft: 'auto', border: `1px solid ${P.line}`, borderRadius: 8, padding: '4px 10px', fontSize: 14, color: P.sub }}>Ctrl K</div>
        </div>
        <div style={{ position: 'absolute', right: 300, top: 17, fontSize: 19, fontWeight: 500 }}>{clock}</div>
        {[0, 1, 2, 3].map((i) => <div key={i} style={{ position: 'absolute', right: 245 - i * 46 + (i === 3 ? 0 : 0), top: 19, width: 24, height: 24, borderRadius: 12, background: i === 1 ? P.ink : '#4B5563', opacity: 0.85 }} />)}
        <div style={{ position: 'absolute', right: 16, top: 9, width: 40, height: 40, borderRadius: 20, background: 'linear-gradient(135deg,#9AA3B2,#D5DAE3)' }} />
        <div style={{ position: 'absolute', left: 24, top: 66, right: 24, display: 'flex', gap: 30, fontSize: 17, fontWeight: 500, whiteSpace: 'nowrap' }}>
          {shortcuts.map((s) => <span key={s} style={{ color: s === 'Devices' ? P.blue : P.ink, display: 'flex', alignItems: 'center', gap: 8 }}><span style={{ width: 18, height: 18, borderRadius: 4, background: s === 'Devices' ? P.blue : '#4B5563', opacity: 0.8 }} />{s}</span>)}
        </div>
      </div>
      {/* rail */}
      <div style={{ position: 'absolute', left: 0, top: 105, bottom: 0, width: railW, background: '#fff', borderRight: `1px solid ${P.line}` }}>
        {RAIL.map((r, i) => {
          const on = r.label === rail;
          return (
            <div key={r.label} style={{ height: 72, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 5, background: on ? P.blueSoft : 'transparent', borderRight: on ? `3px solid ${P.blue}` : 'none', color: on ? P.blue : P.ink, fontSize: 14 }}>
              <PIcon name={r.icon} size={26} color={on ? P.blue : P.ink} fill={on && (r.icon === 'home' || r.icon === 'globe' || r.icon === 'map')} />
              <span style={{ whiteSpace: 'nowrap' }}>{r.label}</span>
            </div>
          );
        })}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 66, borderTop: `1px solid ${P.line}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4, fontSize: 14 }}>
          <PIcon name="gear" size={26} /> Settings
        </div>
      </div>
      {/* menu cấp 2 */}
      {panel && (
        <div style={{ position: 'absolute', left: railW, top: 105, bottom: 0, width: panelW, background: P.panel, borderRight: `1px solid ${P.line}` }}>
          <div style={{ fontSize: 24, fontWeight: 500, padding: '12px 18px 14px' }}>{panel.title}</div>
          {panel.groups.map((g, gi) => (
            <div key={gi}>
              {g.heading && <div style={{ fontSize: 14, fontWeight: 700, color: P.sub, padding: '16px 18px 8px', letterSpacing: '0.01em' }}>{g.heading}</div>}
              {g.items.map((it) => (
                <div key={it.label} style={{ height: 45, display: 'flex', alignItems: 'center', gap: 14, padding: '0 18px', fontSize: 17, background: it.active ? P.blueSoft : 'transparent', color: it.active ? P.blue : P.ink, fontWeight: it.active ? 500 : 400 }}>
                  <PIcon name={it.icon ?? 'list'} size={22} color={it.active ? P.blue : P.ink} /> {it.label}
                </div>
              ))}
            </div>
          ))}
        </div>
      )}
      {/* nội dung */}
      <div style={{ position: 'absolute', left: x0, top: 105, right: 0, bottom: 0 }}>
        {crumbs && (
          <div style={{ height: 58, display: 'flex', alignItems: 'center', padding: '0 24px', gap: 12, fontSize: 17, color: P.sub, borderBottom: `1px solid ${P.line}`, background: '#fff' }}>
            <PIcon name="home" size={22} fill color="#4B5563" />{crumbs.map((c) => <React.Fragment key={c}><PIcon name="chev" size={16} color="#9AA3B2" />{c}</React.Fragment>)}
            <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8, border: `1px solid ${P.line}`, borderRadius: 8, padding: '8px 14px', color: P.ink, fontWeight: 500 }}><PIcon name="filter" size={20} /> Filter</div>
          </div>
        )}
        <div style={{ position: 'absolute', left: 0, right: 0, top: crumbs ? 58 : 0, bottom: 0 }}>{children}</div>
      </div>
    </div>
  );
};

// Đặt ProductWindow vào cảnh: scale theo bề rộng đích, canh giữa tại (cx, top).
export const ProductScale: React.FC<{ width: number; x: number; y: number; children: React.ReactNode; radius?: number }> = ({ width, x, y, children, radius = 14 }) => {
  const s = width / P_W;
  return (
    <div style={{ position: 'absolute', left: x, top: y, width, height: P_H * s, borderRadius: radius, overflow: 'hidden', boxShadow: '0 24px 60px rgba(22,38,63,.28)', border: '1px solid #D5DAE3' }}>
      <div style={{ width: P_W, height: P_H, transform: `scale(${s})`, transformOrigin: '0 0' }}>{children}</div>
    </div>
  );
};

// Mẫu nhỏ: chỉ cắt MỘT VÙNG của màn sản phẩm (x,y,w,h theo khổ gốc P_W x P_H) thành cửa sổ nổi nhỏ, KHÔNG chiếm cả khung hình.
export const ProductCrop: React.FC<{ region: { x: number; y: number; w: number; h: number }; width: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ region, width, children, style }) => {
  const s = width / region.w;
  return (
    <div style={{ width, height: region.h * s, overflow: 'hidden', borderRadius: 16, background: P.page, border: '1px solid #D5DAE3', boxShadow: '0 22px 50px rgba(22,38,63,.30)', position: 'relative', ...style }}>
      <div style={{ position: 'absolute', left: -region.x * s, top: -region.y * s, width: P_W, height: P_H, transform: `scale(${s})`, transformOrigin: '0 0' }}>{children}</div>
    </div>
  );
};
