import React from 'react';
import { loadFont } from '@remotion/google-fonts/Roboto';

export const { fontFamily: roboto } = loadFont('normal', { weights: ['400', '500', '700'], subsets: ['latin'] });

export const C = {
  blue: '#2452d7', ink: '#222a3b', gray: '#596273', line: '#dfe3eb', bg: '#f4f6f9', sel: '#e8eefc',
  green: '#1f9d55', orange: '#f5a623', red: '#e0392f', soft: '#eef1f8',
};

const shapes: Record<string, string> = {
  home: 'M3 10l9-7 9 7M5 9v11h5v-6h4v6h5V9',
  project: 'M3 7h7l2 2h9v10H3zM3 7V5h7l2 2',
  bell: 'M6 16l1-3V9a5 5 0 0 1 10 0v4l1 3zM10 19h4',
  collect: 'M4 12h16l-2 8H6zM8 12l4-7 4 7M9 15v2m6-2v2',
  dash: 'M3 4h18v16H3zM3 10h18M10 10v10',
  map: 'm3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3zm6-3v15m6-12v15',
  report: 'M4 18l5-6 4 3 7-9M4 21h16',
  globe: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM2 12h20M12 2c-5 5-5 15 0 20m0-20c5 5 5 15 0 20',
  gear: 'M4 6h16M4 12h16M4 18h16M8 3v6m8 0v6m-7 0v6',
  grid: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  ctrl: 'M4 4h16v16H4zM9 4v16M4 10h5M4 15h5',
  device: 'M7 2h10v20H7zM10 19h4',
  pin: 'M12 22s7-6 7-12a7 7 0 0 0-14 0c0 6 7 12 7 12zM12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
  file: 'M7 3h7l4 4v14H7zM14 3v4h4',
  note: 'M5 3h14v18H5zM8 8h8M8 12h8M8 16h5',
  warrant: 'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM9 12l2 2 4-4',
  target: 'M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16zm0-4a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
  rules: 'M4 7h9M17 7h3M4 17h3M11 17h9M15 4v6M9 14v6',
  members: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20v-2a5 5 0 0 1 5-4h2a5 5 0 0 1 5 4v2z',
  search: 'M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14zm5-2 6 6',
  plus: 'M12 5v14M5 12h14',
  more: 'M5 12h.1m6.9 0h.1m6.9 0h.1',
  mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
  chat: 'M4 5h16v11H9l-5 4z',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  tri: 'M12 3l10 18H2zM12 10v5m0 3v.1',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm-7 8v-2a5 5 0 0 1 5-4h4a5 5 0 0 1 5 4v2z',
  chev: 'M6 9l6 6 6-6',
  close: 'M6 6l12 12M18 6L6 18',
  pencil: 'M4 20l4-1 11-11-3-3L5 16zM14 7l3 3',
  help: 'M9 9a3 3 0 1 1 4.5 2.6c-1 .6-1.5 1.2-1.5 2.4M12 17.5v.1',
  arrow: 'M4 12h16M14 6l6 6-6 6',
  sos: 'M12 3l10 18H2z',
  watch: 'M9 2h6l1 5H8zm-1 15h8l-1 5H9zM7 7h10v10H7z',
  checkin: 'M5 12.5l4.5 4.5L19 7.5',
};
export type IconName = keyof typeof shapes;
export const Ico: React.FC<{ n: IconName; s?: number; c?: string; w?: number }> = ({ n, s = 20, c = C.gray, w = 1.9 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
    <path d={shapes[n]} />
  </svg>
);

/* ───────────────────────── web app shell ───────────────────────── */
export const WIN = { w: 1180, h: 640, head: 56, rail: 92, side: 218 };
export const RAIL: [string, IconName][] = [['Home', 'home'], ['Project', 'project'], ['Alert Center', 'bell'], ['Collects', 'collect'], ['Dashboards', 'dash'], ['Map', 'map'], ['Reports', 'report'], ['Manage', 'globe']];
export const railY = (i: number) => WIN.head + 14 + i * 64 + 30;

const GROUPS: { label: string; items: [string, IconName][] }[] = [
  { label: 'GENERAL', items: [['Overview', 'grid'], ['Controller', 'ctrl'], ['Devices', 'device'], ['Map Elements', 'map'], ['Alerts', 'bell']] },
  { label: 'EVIDENCE', items: [['Collects', 'collect'], ['Files', 'file'], ['Notes', 'note'], ['Warrants', 'warrant'], ['Targets', 'target']] },
  { label: 'ANALYTICS', items: [['Dashboards', 'dash'], ['Reports', 'report']] },
  { label: 'SETTINGS', items: [['Details', 'gear'], ['Rules', 'rules'], ['Members', 'members'], ['Offline Maps', 'map']] },
];
const MANAGE_GROUPS: { label: string; items: [string, IconName][] }[] = [
  { label: 'DEVICES & RESOURCES', items: [['Devices', 'device']] },
  { label: 'MAP & SHARING', items: [['Live Links', 'pin'], ['Map Elements', 'map']] },
  { label: 'USERS & ACCESS', items: [['Users', 'user']] },
  { label: 'SPACES', items: [['Sites', 'home'], ['Subsites', 'project'], ['Teams', 'members'], ['Projects', 'project']] },
];
export const SIDE_ROW = 38;
export const SIDE_LABEL = 40;
/** y of a sidebar item (relative to the sidebar list top, before scroll) */
export const sideItemY = (mode: 'project' | 'manage', name: string) => {
  let y = 54;
  for (const g of mode === 'project' ? GROUPS : MANAGE_GROUPS) {
    y += SIDE_LABEL;
    for (const [n] of g.items) {
      if (n === name) return y + SIDE_ROW / 2;
      y += SIDE_ROW;
    }
  }
  return 0;
};

export const Logo: React.FC<{ s?: number }> = ({ s = 26 }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontFamily: roboto }}>
    <div style={{ width: s * 1.3, height: s * 0.9, borderRadius: s, background: '#1f3fb8', position: 'relative' }}>
      <div style={{ position: 'absolute', left: s * 0.28, top: s * 0.22, width: s * 0.74, height: s * 0.46, borderRadius: s, border: '3px solid #fff', borderRightColor: 'transparent' }} />
    </div>
    <div style={{ fontSize: s, color: C.ink, letterSpacing: '-0.02em' }}><b style={{ fontWeight: 500 }}>360°</b> Plus</div>
  </div>
);

export const Avatar: React.FC<{ s?: number; letter?: string }> = ({ s = 34, letter = 'K' }) => (
  <div style={{ width: s, height: s, borderRadius: '50%', background: '#2452d7', color: '#fff', fontWeight: 500, fontSize: s * 0.5, display: 'grid', placeItems: 'center', flexShrink: 0 }}>{letter}</div>
);

export const AppWindow: React.FC<{
  mode: 'project' | 'manage';
  rail: number;
  side: string;
  scroll?: number;
  crumb: string[];
  children?: React.ReactNode;
  drawer?: React.ReactNode;
  sidePulse?: string;
}> = ({ mode, rail, side, scroll = 0, crumb, children, drawer, sidePulse }) => {
  const groups = mode === 'project' ? GROUPS : MANAGE_GROUPS;
  return (
    <div style={{ position: 'relative', width: WIN.w, height: WIN.h, background: '#fff', borderRadius: 16, overflow: 'hidden', fontFamily: roboto, color: C.ink, border: `1.5px solid ${C.line}` }}>
      {/* header */}
      <div style={{ height: WIN.head, display: 'flex', alignItems: 'center', gap: 28, padding: '0 20px', borderBottom: `1px solid ${C.line}`, background: '#fff' }}>
        <Logo s={24} />
        <div style={{ flex: 1, maxWidth: 520, height: 36, borderRadius: 10, background: C.bg, border: `1px solid ${C.line}`, display: 'flex', alignItems: 'center', gap: 10, padding: '0 14px', color: '#8590a2', fontSize: 15 }}>
          <Ico n="search" s={18} c="#8590a2" /> Search or run a command…
          <span style={{ marginLeft: 'auto', fontSize: 12, border: `1px solid ${C.line}`, borderRadius: 6, padding: '1px 7px' }}>Ctrl K</span>
        </div>
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 20, fontSize: 14, color: C.gray }}>
          10:24 AM EST
          <div style={{ position: 'relative' }}><Ico n="bell" s={22} c={C.gray} /><div style={{ position: 'absolute', right: -6, top: -7, width: 16, height: 16, borderRadius: 8, background: C.red, color: '#fff', fontSize: 10, display: 'grid', placeItems: 'center' }}>1</div></div>
          <Avatar s={32} />
        </div>
      </div>
      <div style={{ position: 'absolute', top: WIN.head, left: 0, bottom: 0, width: WIN.rail, borderRight: `1px solid ${C.line}`, background: '#fff' }}>
        {RAIL.map(([label, ic], i) => {
          const on = i === rail;
          return (
            <div key={label} style={{ height: 64, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 3, marginTop: i === 0 ? 14 : 0, background: on ? C.sel : 'transparent', borderLeft: `4px solid ${on ? C.blue : 'transparent'}`, color: on ? C.blue : C.gray }}>
              <Ico n={ic} s={24} c={on ? C.blue : C.gray} />
              <div style={{ fontSize: 12.5 }}>{label}</div>
            </div>
          );
        })}
      </div>
      <div style={{ position: 'absolute', top: WIN.head, left: WIN.rail, bottom: 0, width: WIN.side, borderRight: `1px solid ${C.line}`, overflow: 'hidden', background: '#fff' }}>
        <div style={{ position: 'relative', zIndex: 2, background: '#fff', padding: '16px 16px 0', fontSize: 19, fontWeight: 500, height: 54, boxSizing: 'border-box' }}>{mode === 'project' ? 'Demo Project A' : 'Manage'}</div>
        <div style={{ position: 'absolute', top: 54, left: 0, right: 0, bottom: 0, overflow: 'hidden' }}>
        <div style={{ transform: `translateY(${-scroll}px)` }}>
          {groups.map((g) => (
            <div key={g.label}>
              <div style={{ height: SIDE_LABEL, padding: '18px 16px 0', fontSize: 12.5, color: '#707b8d', letterSpacing: '0.06em', fontWeight: 500, boxSizing: 'border-box' }}>{g.label}</div>
              {g.items.map(([name, ic]) => {
                const on = name === side;
                return (
                  <div key={name} style={{ height: SIDE_ROW, display: 'flex', alignItems: 'center', gap: 14, padding: '0 16px', fontSize: 16, background: on ? C.sel : sidePulse === name ? '#f3f6ff' : 'transparent', borderLeft: `4px solid ${on ? C.blue : 'transparent'}`, color: on ? C.blue : C.ink, fontWeight: on ? 500 : 400, boxSizing: 'border-box' }}>
                    <Ico n={ic} s={20} c={on ? C.blue : C.gray} />{name}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
        </div>
      </div>
      <div style={{ position: 'absolute', top: WIN.head, left: WIN.rail + WIN.side, right: 0, bottom: 0, background: C.bg }}>
        <div style={{ height: 44, display: 'flex', alignItems: 'center', gap: 10, padding: '0 20px', fontSize: 14.5, color: C.gray }}>
          <Ico n="home" s={18} c={C.gray} />
          {crumb.map((c, i) => <React.Fragment key={i}><span style={{ color: '#9aa4b5' }}>›</span><span style={{ color: i === crumb.length - 1 ? C.ink : C.gray }}>{c}</span></React.Fragment>)}
        </div>
        <div style={{ position: 'absolute', top: 44, left: 0, right: 0, bottom: 0 }}>{children}</div>
      </div>
      {drawer}
    </div>
  );
};
export const CONTENT = { x: WIN.rail + WIN.side, y: WIN.head + 44, w: WIN.w - WIN.rail - WIN.side, h: WIN.h - WIN.head - 44 };

const ProjCard: React.FC<{ style?: React.CSSProperties; children?: React.ReactNode }> = ({ style, children }) => (
  <div style={{ background: '#fff', borderRadius: 12, boxShadow: '0 1px 4px rgba(20,30,60,.12)', ...style }}>{children}</div>
);

export const ProjectsList: React.FC<{ hot?: number }> = ({ hot = -1 }) => {
  const rows = [['Demo Project A', 'Project', '12'], ['Demo Project B', 'Project', '8'], ['Demo Subsite A', 'Subsite', '5'], ['Demo Subsite B', 'Subsite', '9'], ['Training Sandbox', 'Project', '4']];
  return (
    <div style={{ padding: '4px 16px' }}>
      <ProjCard style={{ height: 528 }}>
        <div style={{ height: 66, display: 'flex', alignItems: 'center', padding: '0 20px', gap: 12, fontSize: 24, fontWeight: 500 }}>Projects & Subsites
          <div style={{ marginLeft: 'auto', width: 260, height: 38, border: `1px solid ${C.line}`, borderRadius: 8, display: 'flex', alignItems: 'center', gap: 8, padding: '0 12px', fontSize: 15, color: '#8590a2', fontWeight: 400 }}><Ico n="search" s={18} c="#8590a2" />Search</div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 140px 120px', padding: '8px 20px', fontSize: 14, color: C.gray, borderBottom: `1px solid ${C.line}`, borderTop: `1px solid ${C.line}` }}><span>Name</span><span>Type</span><span>Members</span></div>
        {rows.map(([n, t, m], i) => (
          <div key={n} style={{ display: 'grid', gridTemplateColumns: '1fr 140px 120px', padding: '0 20px', height: 56, alignItems: 'center', fontSize: 17, borderBottom: `1px solid ${C.line}`, background: hot === i ? C.sel : '#fff', fontWeight: hot === i ? 500 : 400 }}>
            <span>{n}</span><span style={{ color: C.gray }}>{t}</span><span style={{ color: C.gray }}>{m}</span>
          </div>
        ))}
      </ProjCard>
    </div>
  );
};

export const OverviewTiles: React.FC = () => (
  <div style={{ padding: '4px 16px', display: 'grid', gridTemplateColumns: '1fr 1fr 1.05fr', gap: 14 }}>
    <ProjCard style={{ height: 250, padding: 18 }}>
      <div style={{ fontSize: 19, fontWeight: 500 }}>Info Alerts</div>
      <div style={{ textAlign: 'center', marginTop: 28 }}><Ico n="help" s={44} c={C.blue} /><div style={{ fontSize: 18, fontWeight: 500, marginTop: 8 }}>No info alerts</div><div style={{ fontSize: 13, color: C.gray, marginTop: 6 }}>Info alerts you are a recipient of will appear here.</div></div>
    </ProjCard>
    <ProjCard style={{ height: 250, padding: 18 }}>
      <div style={{ fontSize: 19, fontWeight: 500 }}>Action Alerts</div>
      <div style={{ textAlign: 'center', marginTop: 28 }}><Ico n="bell" s={44} c={C.blue} /><div style={{ fontSize: 18, fontWeight: 500, marginTop: 8 }}>No action alerts</div><div style={{ fontSize: 13, color: C.gray, marginTop: 6 }}>Action alerts you are a recipient of will appear here.</div></div>
    </ProjCard>
    <ProjCard style={{ height: 250, padding: 18 }}>
      <div style={{ fontSize: 19, fontWeight: 500, marginBottom: 12 }}>Files</div>
      {[['Site_Document.doc', 'DOC | 32 KB'], ['Field_Briefing.mp4', 'MP4 | 6.5 MB'], ['Project_Export.zip', 'ZIP | 7.6 MB']].map(([a, b]) => (
        <div key={a} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '9px 0' }}><Ico n="file" s={26} c={C.blue} /><div><div style={{ fontSize: 15, fontWeight: 500 }}>{a}</div><div style={{ fontSize: 12.5, color: C.gray }}>{b}</div></div></div>
      ))}
    </ProjCard>
    <ProjCard style={{ gridColumn: '1 / span 2', height: 230, padding: 18, overflow: 'hidden' }}>
      <div style={{ fontSize: 19, fontWeight: 500 }}>Live Map</div>
      <div style={{ marginTop: 10, height: 150, borderRadius: 8, overflow: 'hidden' }}><CityMap w={560} h={150} /></div>
    </ProjCard>
    <ProjCard style={{ height: 230, padding: 18 }}><div style={{ fontSize: 19, fontWeight: 500 }}>Collects</div></ProjCard>
  </div>
);

export type RuleRow = { name: string; status: 'Active' | 'Inactive'; created: string; trigger: string; type: string };
export const BASE_RULES: RuleRow[] = [
  { name: 'Downtown intake note', status: 'Inactive', created: '2026-12-15', trigger: 'Note Submitted', type: '' },
  { name: 'Vehicle tracker', status: 'Inactive', created: '2026-12-14', trigger: 'Device Specific', type: 'Tracker' },
  { name: 'City Hall boundary', status: 'Inactive', created: '2026-12-12', trigger: 'Geofence', type: 'Smartphone, Tracker' },
  { name: 'Shift device events', status: 'Inactive', created: '2026-12-11', trigger: 'Device Specific', type: 'Smartphone' },
  { name: 'Site photo check', status: 'Inactive', created: '2026-12-10', trigger: 'Collect', type: 'Smartphone' },
  { name: 'Morning check-in', status: 'Inactive', created: '2026-12-09', trigger: 'Check-in', type: 'Smartphone, Smartwatch' },
  { name: 'Weather advisory', status: 'Inactive', created: '2026-12-08', trigger: 'FEMA IPAWS', type: '' },
];
export const RULES_PLUS = { x: CONTENT.w - 16 - 40, y: 60 };
export const RulesGrid: React.FC<{ sos?: RuleRow | null; sosIn?: number; plus?: number; hotSos?: number }> = ({ sos = null, sosIn = 1, plus = 0, hotSos = 0 }) => {
  const cols = '44px 232px 112px 122px 148px 1fr 36px';
  const rows = sos ? [sos, ...BASE_RULES.slice(0, 6)] : BASE_RULES.slice(0, 7);
  return (
    <div style={{ padding: '4px 16px' }}>
      <ProjCard style={{ height: 528, overflow: 'hidden', position: 'relative' }}>
        <div style={{ height: 66, display: 'flex', alignItems: 'center', padding: '0 20px', gap: 12, color: '#8590a2', fontSize: 17 }}><Ico n="search" s={22} c="#8590a2" />Search by rule name</div>
        <div style={{ position: 'absolute', right: 16, top: 11, width: 44, height: 44, borderRadius: 22, background: C.blue, display: 'grid', placeItems: 'center', boxShadow: `0 0 0 ${plus * 10}px rgba(36,82,215,${0.22 * (1 - plus)})` }}><Ico n="plus" s={26} c="#fff" w={2.4} /></div>
        <div style={{ display: 'grid', gridTemplateColumns: cols, height: 44, alignItems: 'center', fontSize: 14, color: C.gray, borderTop: `1px solid ${C.line}`, borderBottom: `1px solid ${C.line}`, padding: '0 8px', fontWeight: 500 }}>
          <span /><span>Rule Name</span><span>Status</span><span>Created ↓</span><span>Trigger</span><span>Device Type</span><span />
        </div>
        {rows.map((r, i) => {
          const isSos = !!sos && i === 0;
          const h = isSos ? 50 * sosIn : 50;
          return (
            <div key={r.name} style={{ display: 'grid', gridTemplateColumns: cols, height: h, alignItems: 'center', fontSize: 15.5, borderBottom: `1px solid ${C.line}`, padding: '0 8px', overflow: 'hidden', opacity: isSos ? sosIn : 1, background: isSos && hotSos ? '#f1f6ff' : '#fff', boxShadow: isSos && hotSos ? 'inset 0 0 0 2px #2452d7' : 'none' }}>
              <div style={{ width: 18, height: 18, border: `2px solid ${C.gray}`, borderRadius: 3, marginLeft: 10 }} />
              <span style={{ fontWeight: 500 }}>{r.name}</span>
              <span><span style={{ display: 'inline-block', padding: '3px 20px', borderRadius: 6, fontSize: 14, fontWeight: 500, color: '#fff', background: r.status === 'Active' ? C.green : C.orange }}>{r.status}</span></span>
              <span style={{ color: C.gray }}>{r.created}</span><span>{r.trigger}</span><span style={{ color: C.gray, whiteSpace: 'nowrap', overflow: 'hidden' }}>{r.type}</span>
              <Ico n="more" s={20} c={C.gray} />
            </div>
          );
        })}
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 52, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 22, padding: '0 22px', fontSize: 14, color: C.gray, background: '#fff', borderTop: `1px solid ${C.line}` }}>Items per page: <b style={{ fontWeight: 400, color: C.ink }}>25 ▾</b>&nbsp; 1 – {rows.length} of {rows.length}</div>
      </ProjCard>
    </div>
  );
};

/* ───────────────────────── wizard ───────────────────────── */
export const WZ = { w: 1040, h: 620 };
const Step: React.FC<{ n: number; label: string; state: 'done' | 'on' | 'todo' }> = ({ n, label, state }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 9, background: '#fff', padding: '0 10px', zIndex: 1 }}>
    <div style={{ width: 28, height: 28, borderRadius: '50%', background: state === 'todo' ? '#6b7280' : C.blue, color: '#fff', display: 'grid', placeItems: 'center', fontSize: 15, fontWeight: 500 }}>
      {state === 'done' ? <Ico n="pencil" s={15} c="#fff" /> : n}
    </div>
    <span style={{ fontSize: 17, color: state === 'on' ? C.ink : C.gray, fontWeight: state === 'on' ? 500 : 400 }}>{label}</span>
  </div>
);

export const Btn: React.FC<{ label: string; kind?: 'primary' | 'ghost' | 'outline' | 'disabled'; hot?: number }> = ({ label, kind = 'ghost', hot = 0 }) => (
  <div style={{
    height: 44, padding: '0 22px', display: 'grid', placeItems: 'center', fontSize: 16, fontWeight: 500, borderRadius: 8, whiteSpace: 'nowrap',
    color: kind === 'primary' ? '#fff' : kind === 'disabled' ? '#9aa4b5' : kind === 'outline' ? C.blue : C.ink,
    background: kind === 'primary' ? C.blue : kind === 'disabled' ? '#e6e9ef' : '#fff',
    border: kind === 'outline' ? `1.5px solid ${C.blue}` : '1.5px solid transparent',
    boxShadow: hot ? `0 0 0 ${3 + hot * 6}px rgba(36,82,215,${0.35 * hot})` : 'none',
    transform: `scale(${1 - 0.04 * hot})`,
  }}>{label}</div>
);

export const Wizard: React.FC<{ step: 1 | 2 | 3 | 4; footer: React.ReactNode; children: React.ReactNode }> = ({ step, footer, children }) => (
  <div style={{ position: 'relative', width: WZ.w, height: WZ.h, background: '#fff', borderRadius: 14, fontFamily: roboto, color: C.ink, boxShadow: '0 18px 60px rgba(20,30,60,.28)', border: `1.5px solid ${C.line}` }}>
    <div style={{ padding: '24px 34px 0', fontSize: 25, fontWeight: 500 }}>New Rule</div>
    <div style={{ position: 'relative', margin: '24px 24px 0', height: 34, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div style={{ position: 'absolute', left: 30, right: 30, top: 17, height: 1.5, background: C.line }} />
      {[['Details'], ['Trigger'], ['Alert'], ['Recipients']].map(([l], i) => <Step key={l} n={i + 1} label={l} state={i + 1 < step ? 'done' : i + 1 === step ? 'on' : 'todo'} />)}
    </div>
    <div style={{ position: 'absolute', left: 34, right: 34, top: 126, bottom: 86 }}>{children}</div>
    <div style={{ position: 'absolute', right: 30, bottom: 22, display: 'flex', gap: 10, alignItems: 'center' }}>{footer}</div>
  </div>
);

export const Field: React.FC<{ label: string; value?: string; w?: number | string; h?: number; focus?: boolean; dd?: boolean; ph?: string; caret?: boolean; style?: React.CSSProperties; valueColor?: string }> = ({
  label, value = '', w = '100%', h = 62, focus, dd, ph, caret, style, valueColor,
}) => (
  <div style={{ position: 'relative', width: w, height: h, border: `${focus ? 2.5 : 1.5}px solid ${focus ? C.blue : '#b6bdca'}`, borderRadius: 6, background: '#fff', boxSizing: 'border-box', padding: '0 16px', display: 'flex', alignItems: 'center', ...style }}>
    {(value || focus) ? (
      <>
        <div style={{ position: 'absolute', left: 12, top: -11, padding: '0 5px', background: '#fff', fontSize: 13.5, color: focus ? C.blue : C.gray }}>{label}</div>
        <div style={{ fontSize: 19, color: valueColor ?? C.ink, display: 'flex', alignItems: 'center' }}>{value}{caret && <span style={{ width: 2, height: 24, background: C.blue, marginLeft: 2 }} />}</div>
      </>
    ) : <div style={{ fontSize: 18, color: '#8d96a7' }}>{ph ?? label}</div>}
    {dd && <div style={{ marginLeft: 'auto' }}><Ico n="chev" s={22} c={C.gray} /></div>}
  </div>
);

export const Menu: React.FC<{ w: number; items: { t: string; k?: 'head' | 'item' | 'check' | 'user'; on?: boolean; checked?: boolean }[]; style?: React.CSSProperties }> = ({ w, items, style }) => (
  <div style={{ position: 'absolute', width: w, background: '#fff', borderRadius: 8, boxShadow: '0 10px 34px rgba(20,30,60,.28)', border: `1px solid ${C.line}`, padding: '6px 0', zIndex: 5, fontFamily: roboto, ...style }}>
    {items.map((it, i) => (
      <div key={i} style={{ height: it.k === 'head' ? 40 : 46, display: 'flex', alignItems: 'center', gap: 14, padding: '0 20px', fontSize: it.k === 'head' ? 16 : 18, fontWeight: it.k === 'head' ? 700 : 400, color: it.k === 'head' ? C.ink : it.on ? C.blue : C.ink, background: it.on ? C.sel : '#fff' }}>
        {it.k === 'check' && <div style={{ width: 20, height: 20, borderRadius: 3, border: `2px solid ${it.checked ? C.blue : C.gray}`, background: it.checked ? C.blue : '#fff', display: 'grid', placeItems: 'center' }}>{it.checked && <Ico n="check" s={14} c="#fff" w={3} />}</div>}
        {it.k === 'user' && <Avatar s={30} letter="K" />}
        {it.t}
        {it.k === 'user' && <span style={{ marginLeft: 'auto', fontSize: 14, color: C.gray }}>User</span>}
      </div>
    ))}
  </div>
);

export const TRIGGERS = ['Check-in', 'Collect', 'Note Submitted', 'Geofence', 'Proximity', 'Route', 'SOS', 'Device Specific', 'FEMA IPAWS'];
export const RadioRow: React.FC<{ sel: string; size?: number }> = ({ sel, size = 15.5 }) => (
  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', fontSize: size, fontFamily: roboto }}>
    {TRIGGERS.map((t) => (
      <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 7, whiteSpace: 'nowrap' }}>
        <div style={{ width: 20, height: 20, borderRadius: '50%', border: `2px solid ${t === sel ? C.blue : C.gray}`, display: 'grid', placeItems: 'center' }}>{t === sel && <div style={{ width: 10, height: 10, borderRadius: '50%', background: C.blue }} />}</div>
        {t}{t === 'Note Submitted' && <span style={{ fontSize: 10, fontWeight: 700, color: C.blue, background: '#dbe5ff', borderRadius: 4, padding: '2px 5px' }}>NEW</span>}
      </div>
    ))}
  </div>
);

export const Toggle: React.FC<{ label: string }> = ({ label }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 17 }}>
    <div style={{ width: 44, height: 22, borderRadius: 11, background: '#c9ced8', position: 'relative' }}><div style={{ position: 'absolute', left: 0, top: -2, width: 26, height: 26, borderRadius: 13, background: '#6b7280' }} /></div>{label}
  </div>
);

export const Chipx: React.FC<{ t: string; s?: number }> = ({ t, s = 17 }) => (
  <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, height: 36, padding: '0 8px 0 16px', borderRadius: 18, background: '#e6e9ef', fontSize: s, color: C.ink, fontFamily: roboto }}>
    {t}<div style={{ width: 20, height: 20, borderRadius: 10, background: '#6b7280', display: 'grid', placeItems: 'center' }}><Ico n="close" s={11} c="#fff" w={3} /></div>
  </div>
);

/* ───────────────────────── phone, map, messages ───────────────────────── */
export const CityMap: React.FC<{ w: number; h: number; marker?: boolean; pulse?: number; zoom?: number; labels?: boolean; geofence?: boolean; poi?: boolean; route?: number; dev?: [number, number] }> = ({
  w, h, marker = false, pulse = 0, zoom = 1, labels = true, geofence = false, poi = false, route = 0, dev,
}) => {
  const cx = w * 0.5, cy = h * 0.5;
  const S = (x: number, y: number) => `${cx + (x - 0.5) * w * zoom},${cy + (y - 0.5) * h * zoom}`;
  const streets: [number, number, number, number, number][] = [
    [0, 0.12, 1, 0.22, 7], [0, 0.42, 1, 0.5, 9], [0, 0.78, 1, 0.7, 7], [0.18, 0, 0.1, 1, 6], [0.55, 0, 0.62, 1, 9], [0.86, 0, 0.9, 1, 6], [0, 1, 1, 0.1, 10], [0.3, 0, 0.42, 1, 5], [0.72, 0, 0.78, 1, 5],
  ];
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ display: 'block', background: '#eef1ea' }}>
      <rect width={w} height={h} fill="#eceee8" />
      <polygon points={`${S(0.64, 0.46)} ${S(0.9, 0.42)} ${S(0.94, 0.66)} ${S(0.7, 0.72)}`} fill="#c9e3c0" />
      <polygon points={`${S(-0.05, 0.9)} ${S(0.3, 0.86)} ${S(0.25, 1.1)} ${S(-0.05, 1.1)}`} fill="#cde2f2" />
      {streets.map(([x1, y1, x2, y2, sw], i) => <line key={i} x1={cx + (x1 - 0.5) * w * zoom} y1={cy + (y1 - 0.5) * h * zoom} x2={cx + (x2 - 0.5) * w * zoom} y2={cy + (y2 - 0.5) * h * zoom} stroke="#fff" strokeWidth={sw * zoom} strokeLinecap="round" />)}
      {streets.map(([x1, y1, x2, y2, sw], i) => <line key={`o${i}`} x1={cx + (x1 - 0.5) * w * zoom} y1={cy + (y1 - 0.5) * h * zoom} x2={cx + (x2 - 0.5) * w * zoom} y2={cy + (y2 - 0.5) * h * zoom} stroke="#d4d7dd" strokeWidth={1} />)}
      {labels && (
        <g fontFamily={roboto} fontSize={Math.max(11, w / 40)} fill="#6b7280">
          <text x={cx + (0.67 - 0.5) * w * zoom} y={cy + (0.6 - 0.5) * h * zoom} fill="#4d7a43">City Hall Park</text>
          <text x={cx + (0.04 - 0.5) * w * zoom} y={cy + (0.4 - 0.5) * h * zoom}>Park Row</text>
          <text x={cx + (0.58 - 0.5) * w * zoom} y={cy + (0.2 - 0.5) * h * zoom}>Broadway</text>
        </g>
      )}
      {geofence && <polygon points={`${S(0.58, 0.4)} ${S(0.84, 0.36)} ${S(0.88, 0.64)} ${S(0.62, 0.7)}`} fill="rgba(105,58,180,.16)" stroke="#693ab4" strokeWidth={4} />}
      {poi && <><circle cx={cx + (0.7 - 0.5) * w * zoom} cy={cy + (0.5 - 0.5) * h * zoom} r={w * 0.19 * zoom} fill="rgba(36,82,215,.1)" stroke="#2452d7" strokeWidth={3} strokeDasharray="10 8" /><circle cx={cx + (0.7 - 0.5) * w * zoom} cy={cy + (0.5 - 0.5) * h * zoom} r={8} fill="#2452d7" /></>}
      {route > 0 && <polyline points={`${S(0.08, 0.82)} ${S(0.3, 0.62)} ${S(0.52, 0.55)} ${S(0.78, 0.3)} ${S(0.92, 0.18)}`} fill="none" stroke="#e8790c" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - route} />}
      {dev && <g transform={`translate(${cx + (dev[0] - 0.5) * w * zoom} ${cy + (dev[1] - 0.5) * h * zoom})`}><circle r={26} fill="rgba(36,82,215,.18)" /><circle r={11} fill="#2452d7" stroke="#fff" strokeWidth={3} /></g>}
      {marker && (
        <g transform={`translate(${cx} ${cy})`}>
          <circle r={14 + pulse * 30} fill="rgba(36,82,215,.18)" opacity={1 - pulse} />
          <circle r={9} fill="#2452d7" stroke="#fff" strokeWidth={3} />
        </g>
      )}
    </svg>
  );
};

export const PH = { w: 340, h: 700 };
export const Phone: React.FC<{ children: React.ReactNode; bg?: string }> = ({ children, bg = '#fff' }) => (
  <div style={{ position: 'relative', width: PH.w, height: PH.h, borderRadius: 54, background: '#1c2742', padding: 11, boxShadow: '0 24px 60px rgba(20,30,60,.35)', boxSizing: 'border-box' }}>
    <div style={{ position: 'relative', width: '100%', height: '100%', borderRadius: 44, overflow: 'hidden', background: bg, fontFamily: roboto }}>
      <div style={{ position: 'absolute', left: '50%', top: 10, width: 104, height: 28, borderRadius: 14, background: '#0b1020', transform: 'translateX(-50%)', zIndex: 20 }} />
      <div style={{ position: 'absolute', left: 26, top: 12, fontSize: 14, fontWeight: 700, color: bg === '#fff' ? C.ink : '#fff', zIndex: 20 }}>10:24</div>
      {children}
    </div>
  </div>
);

export const PhoneMap: React.FC<{ pulse?: number; sosHot?: number }> = ({ pulse = 0, sosHot = 0 }) => (
  <div style={{ position: 'absolute', inset: 0 }}>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 118 }}><CityMap w={318} h={560} marker pulse={pulse} labels /></div>
    <div style={{ position: 'absolute', left: 14, right: 14, top: 50, height: 40, borderRadius: 10, background: '#fff', boxShadow: '0 2px 8px rgba(0,0,0,.2)', display: 'flex', alignItems: 'center', gap: 8, padding: '0 12px', fontSize: 13.5, color: '#8590a2' }}><Ico n="search" s={16} c="#8590a2" />Search by place or address</div>
    <div style={{ position: 'absolute', left: 0, right: 0, bottom: 62, height: 56, background: 'rgba(255,255,255,.96)', display: 'flex', alignItems: 'center', justifyContent: 'space-around', padding: '0 10px' }}>
      {[['Check-in', C.blue], ['Timed SOS', C.red]].map(([t, c]) => <div key={t} style={{ fontSize: 13, fontWeight: 500, color: c, border: `1.5px solid ${c}`, borderRadius: 18, padding: '6px 10px', whiteSpace: 'nowrap' }}>{t}</div>)}
      <div style={{ fontSize: 14, fontWeight: 700, color: '#fff', background: C.red, borderRadius: 18, padding: '7px 18px', boxShadow: `0 0 0 ${sosHot * 12}px rgba(224,57,47,${0.3 * (1 - sosHot)})` }}>SOS</div>
    </div>
    <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 62, background: '#fff', borderTop: `1px solid ${C.line}`, display: 'flex', alignItems: 'center', justifyContent: 'space-around', fontSize: 11.5, color: C.gray }}>
      {[['Devices', 'device'], ['Map', 'map'], ['Files', 'file'], ['Menu', 'gear']].map(([t, i]) => <div key={t} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, color: t === 'Map' ? C.blue : C.gray }}><Ico n={i as IconName} s={22} c={t === 'Map' ? C.blue : C.gray} />{t}</div>)}
    </div>
  </div>
);

export const PhoneCountdown: React.FC<{ n: number }> = ({ n }) => (
  <div style={{ position: 'absolute', inset: 0, background: '#e03c31', color: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
    <div style={{ marginTop: 130, fontSize: 19, fontWeight: 500, textAlign: 'center', lineHeight: 1.3 }}>Contacting emergency<br />services in</div>
    <div style={{ marginTop: 60, width: 210, height: 210, borderRadius: '50%', background: 'rgba(255,255,255,.2)', display: 'grid', placeItems: 'center' }}>
      <div style={{ width: 130, height: 130, borderRadius: '50%', background: '#fbe3e1', color: '#e03c31', fontSize: 78, fontWeight: 700, display: 'grid', placeItems: 'center' }}>{n}</div>
    </div>
    <div style={{ position: 'absolute', bottom: 58, border: '1.5px solid #fff', borderRadius: 8, padding: '8px 22px', fontSize: 14, letterSpacing: '0.05em' }}>CANCEL SOS</div>
  </div>
);

export const PhoneStatus: React.FC<{ initiated: boolean; pulse?: number }> = ({ initiated, pulse = 0 }) => (
  <div style={{ position: 'absolute', inset: 0 }}>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 62 }}><CityMap w={318} h={640} marker pulse={pulse} labels={false} /></div>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 44, height: 44, background: '#fff', borderBottom: `1px solid ${C.line}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 16px', fontSize: 14, fontWeight: 500, color: initiated ? C.red : C.ink }}>
      {initiated ? 'SOS has been INITIATED' : 'Checking SOS Status…'}<span style={{ fontSize: 12, color: C.red }}>CANCEL</span>
    </div>
    {!initiated && <div style={{ position: 'absolute', left: 0, right: 0, top: 88, height: 4, background: '#f6b9b4' }}><div style={{ width: '45%', height: '100%', background: C.red }} /></div>}
  </div>
);

/* Activity drawer */
export const ACT_ITEMS: [string, string, string, 'sos' | 'dl' | 'warn'][] = [
  ['SOS Action Alert', 'SOS alert triggered from Kelly’s Smartphone', '10:24 AM', 'sos'],
  ['Download available', 'Demo_Project_Export.zip', '9:40 AM', 'dl'],
  ['Canceled Broadcast', 'Downtown safety drill', 'Yesterday', 'warn'],
  ['Respond to Broadcast', 'City Hall status check', 'Yesterday', 'warn'],
  ['Respond to Broadcast', 'Field office roll call', 'Monday', 'warn'],
  ['Updated Broadcast', 'Project weather advisory', 'Monday', 'warn'],
];
export const ActivityDrawer: React.FC<{ w?: number; h?: number; newAt?: number; hot?: number; unread?: boolean }> = ({ w = 360, h = 640, newAt = 1, hot = 0, unread = true }) => (
  <div style={{ width: w, height: h, background: '#fff', fontFamily: roboto, color: C.ink, borderLeft: `1px solid ${C.line}`, boxShadow: '-8px 0 24px rgba(20,30,60,.12)', overflow: 'hidden' }}>
    <div style={{ height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 22px', fontSize: 23, fontWeight: 500 }}>Activity<Ico n="close" s={22} c={C.gray} /></div>
    {ACT_ITEMS.map(([t, d, tm, k], i) => {
      const isNew = i === 0;
      return (
        <div key={i} style={{ position: 'relative', display: 'flex', gap: 14, padding: '14px 22px', borderBottom: `1px solid ${C.line}`, opacity: isNew ? newAt : 1, background: isNew && hot ? '#f1f6ff' : '#fff', boxShadow: isNew && hot ? 'inset 0 0 0 3px #2452d7' : 'none' }}>
          {isNew && unread && <div style={{ position: 'absolute', left: 8, top: 34, width: 8, height: 8, borderRadius: 4, background: C.blue }} />}
          <div style={{ width: 44, height: 44, borderRadius: '50%', display: 'grid', placeItems: 'center', background: k === 'sos' ? C.red : k === 'dl' ? C.blue : C.orange, color: '#fff', fontSize: k === 'sos' ? 12 : 0, fontWeight: 700, flexShrink: 0 }}>
            {k === 'sos' ? 'SOS' : k === 'dl' ? <Ico n="arrow" s={22} c="#fff" /> : <Ico n="tri" s={22} c="#fff" />}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 17, fontWeight: 500 }}>{t}<span style={{ fontSize: 12.5, color: C.gray, fontWeight: 400 }}>{tm}</span></div>
            <div style={{ fontSize: 14, color: C.gray, marginTop: 3, lineHeight: 1.3 }}>{d}</div>
          </div>
        </div>
      );
    })}
  </div>
);

export const EmailCard: React.FC<{ w?: number; hotSubject?: number; hotDevice?: number; hotBtn?: number }> = ({ w = 760, hotSubject = 0, hotDevice = 0, hotBtn = 0 }) => (
  <div style={{ width: w, background: '#fff', borderRadius: 14, boxShadow: '0 18px 60px rgba(20,30,60,.25)', overflow: 'hidden', fontFamily: roboto, color: C.ink, border: `1.5px solid ${C.line}` }}>
    <div style={{ height: 48, background: '#0f6cbd', color: '#fff', display: 'flex', alignItems: 'center', gap: 16, padding: '0 20px', fontSize: 19, fontWeight: 500 }}><Ico n="mail" s={22} c="#fff" />Outlook</div>
    <div style={{ padding: '20px 36px 0', display: 'flex', alignItems: 'center', gap: 14 }}>
      <div style={{ fontSize: 25, fontWeight: 500, padding: '2px 8px', borderRadius: 6, boxShadow: hotSubject ? `0 0 0 3px rgba(36,82,215,${hotSubject})` : 'none', background: hotSubject ? '#f1f6ff' : 'transparent' }}>SOS Action Alert</div>
    </div>
    <div style={{ padding: '10px 36px 0', display: 'flex', alignItems: 'center', gap: 12, fontSize: 15, color: C.gray }}><Avatar s={34} letter="3" />360° Aware<span style={{ marginLeft: 'auto' }}>To: Kelly</span></div>
    <div style={{ textAlign: 'center', padding: '24px 0 36px' }}>
      <Logo s={24} />
      <div style={{ margin: '26px auto 0', width: 88, height: 88, borderRadius: '50%', background: '#ee4b3f', color: '#fff', fontSize: 28, fontWeight: 700, display: 'grid', placeItems: 'center' }}>SOS</div>
      <div style={{ fontSize: 30, fontWeight: 700, marginTop: 18 }}>SOS Action Alert</div>
      <div style={{ fontSize: 20, marginTop: 16, display: 'inline-block', padding: '3px 10px', borderRadius: 6, background: hotDevice ? '#f1f6ff' : 'transparent', boxShadow: hotDevice ? `0 0 0 3px rgba(36,82,215,${hotDevice})` : 'none' }}>SOS action alert has been triggered from Kelly’s Smartphone.</div>
      <div style={{ margin: '26px auto 0', width: 250, height: 56, borderRadius: 8, background: '#ee4b3f', color: '#fff', fontSize: 20, fontWeight: 700, display: 'grid', placeItems: 'center', boxShadow: hotBtn ? `0 0 0 ${4 + hotBtn * 6}px rgba(238,75,63,${0.28 * hotBtn})` : 'none' }}>Open 360° Plus</div>
    </div>
  </div>
);

export const SmsThread: React.FC<{ w?: number; shown?: number; hot?: number }> = ({ w = 520, shown = 4, hot = -1 }) => {
  const msgs: [string, string][] = [['alert', 'SOS Action Alert: SOS action alert has been triggered from Kelly’s Smartphone.'], ['link', 'Live Link: https://example.link/live-demo'], ['loc', 'Location: New York City, NY\nEmergency:\nNon Emergency:'], ['info', 'Additional Info: https://example.link/info-demo']];
  return (
    <div style={{ width: w, background: '#fff', borderRadius: 14, boxShadow: '0 18px 60px rgba(20,30,60,.25)', overflow: 'hidden', fontFamily: roboto, color: C.ink, border: `1.5px solid ${C.line}` }}>
      <div style={{ padding: '18px 26px', borderBottom: `1px solid ${C.line}`, display: 'flex', alignItems: 'center', gap: 14 }}><Avatar s={42} letter="K" /><div><div style={{ fontSize: 21, fontWeight: 500 }}>Kelly</div><div style={{ fontSize: 14, color: C.gray }}>+1 (212) 555-0142</div></div></div>
      <div style={{ padding: '22px 26px', background: '#f7f8fb', minHeight: 330, display: 'flex', flexDirection: 'column', gap: 12 }}>
        {msgs.map(([k, t], i) => (
          <div key={k} style={{ opacity: i < shown ? 1 : 0, transform: `translateY(${i < shown ? 0 : 14}px)`, alignSelf: 'flex-start', maxWidth: '88%', background: '#e9ecf2', borderRadius: 18, padding: '12px 18px', fontSize: 18, lineHeight: 1.3, whiteSpace: 'pre-line', boxShadow: hot === i ? `0 0 0 4px rgba(36,82,215,.9)` : 'none', color: k === 'link' || k === 'info' ? '#1a55c8' : C.ink }}>{t}</div>
        ))}
      </div>
    </div>
  );
};
