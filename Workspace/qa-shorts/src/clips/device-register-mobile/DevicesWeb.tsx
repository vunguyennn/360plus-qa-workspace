import React from 'react';
import { interpolate } from 'remotion';
import { snap } from '../../anim';
import { Txt } from '../../kit/ui';

const blue = '#244be8';
const ink = '#222a3b';
const gray = '#596273';
const line = '#dfe3eb';
const fullWidth = 1010;
const fullHeight = 584;

const shapes = {
  home: 'M3 10l9-7 9 7M5 9v11h5v-6h4v6h5V9',
  projects: 'M3 7h7l2 2h9v10H3zM3 7V5h7l2 2',
  bell: 'M6 16l1-3V9a5 5 0 0 1 10 0v4l1 3zM10 19h4',
  collect: 'M4 12h16l-2 8H6zM8 12l4-7 4 7M9 15v2m6-2v2',
  dashboard: 'M3 4h18v16H3zM3 10h18M10 10v10',
  envelope: 'M3 5h18v14H3zM3 6l9 7 9-7',
  report: 'M5 3h10l4 4v14H5zM8 16v2m4-6v6m4-8v8',
  globe: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM2 12h20M12 2c-5 5-5 15 0 20m0-20c5 5 5 15 0 20',
  settings: 'M4 6h16M4 12h16M4 18h16M8 3v6m8 0v6m-7 0v6',
  devices: 'M2 5h14v11H2zM5 19h6m5-9h6v11h-6z',
  link: 'm9 15 6-6m-6 9-2 2a4 4 0 0 1-6-6l5-5a4 4 0 0 1 5 0m4-3 2-2a4 4 0 0 1 6 6l-5 5a4 4 0 0 1-5 0',
  map: 'm3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3zm6-3v15m6-12v15',
  pin: 'M12 22s7-6 7-12a7 7 0 0 0-14 0c0 6 7 12 7 12zM12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm-7 8v-2a5 5 0 0 1 5-4h4a5 5 0 0 1 5 4v2z',
  team: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20v-2a5 5 0 0 1 5-4h2a5 5 0 0 1 5 4v2zm13-14a3 3 0 1 1 1 6m0 2a5 5 0 0 1 4 4v2',
  camera: 'M3 6h13v12H3zM16 10l5-3v10l-5-3',
  phone: 'M7 2h10v20H7zM10 19h4',
  watch: 'M9 2h6l1 5H8zm-1 15h8l-1 5H9zM7 7h10v10H7z',
  target: 'M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm0-20v5m0 14v5M0 12h5m14 0h5m-7 0a5 5 0 1 0-10 0 5 5 0 0 0 10 0Z',
  search: 'M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14zm5-2 6 6',
  download: 'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',
  filter: 'M4 6h16M7 12h10m-7 6h4',
  columns: 'M3 4h18v16H3zM9 4v16m6-16v16',
  chevron: 'm14 5-7 7 7 7',
  more: 'M5 12h.1m6.9 0h.1m6.9 0h.1',
  plus: 'M12 5v14M5 12h14',
  battery: 'M5 5h14v16H5zm5-3h4m-6 16h8',
};
type IconName = keyof typeof shapes;

function Symbol({ name, size = 16, color = gray }: { name: IconName; size?: number; color?: string }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color}
    strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
    <path d={shapes[name]} />
  </svg>;
}

const rail: [string, IconName][] = [
  ['Home', 'home'], ['Project Portal', 'projects'], ['Alert Center', 'bell'], ['Collects', 'collect'],
  ['Dashboards', 'dashboard'], ['Mass Notification', 'envelope'], ['Reports', 'report'], ['Manage', 'globe'],
];
const sidebar: { label: string; links: [string, IconName][] }[] = [
  { label: 'DEVICES & RESOURCES', links: [['Devices', 'devices']] },
  { label: 'MAP & SHARING', links: [['KML Network Links', 'link'], ['Live Links', 'link'], ['Map Elements', 'map']] },
  { label: 'INTEGRATIONS', links: [['FEMA IPAWS', 'pin']] },
  { label: 'USERS & ACCESS', links: [['Users', 'user']] },
  { label: 'SPACES', links: [['Sites', 'home'], ['Subsites', 'projects'], ['Teams', 'team'], ['Projects', 'projects']] },
];
const categories: [string, IconName, number][] = [
  ['All Devices', 'devices', 6], ['Cameras', 'camera', 1], ['Smartphones', 'phone', 3],
  ['Smartwatches', 'watch', 1], ['Trackers', 'target', 1],
];
const types: [string, IconName][] = [['Camera','camera'], ['Smartphone','phone'], ['Smartwatch','watch'], ['Tracker / LBS','target']];
const rows: { name: string; icon: IconName; color: string; active?: boolean }[] = [
  { name: 'Demo Lobby Camera', icon: 'camera', color: '#087df3', active: true },
  { name: 'Field Smartphone', icon: 'phone', color: '#087df3', active: true },
  { name: 'Backup Smartphone', icon: 'phone', color: '#5b7392' },
  { name: 'Demo Safety Watch', icon: 'watch', color: '#297dca', active: true },
  { name: 'Warehouse Tracker', icon: 'target', color: '#dd4b81', active: true },
  { name: 'Spare Smartphone', icon: 'phone', color: '#297dca', active: true },
];

function NavRow({ label, name, selected = false, compact = false }: {
  label: string; name: IconName; selected?: boolean; compact?: boolean;
}) {
  return <div style={{
    minHeight: compact ? 29 : 23, display: 'flex', alignItems: 'center',
    flexDirection: compact ? 'column' : 'row', justifyContent: compact ? 'center' : undefined,
    gap: compact ? 2 : 6, padding: compact ? '3px 2px' : '0 7px',
    background: selected ? '#e3ebff' : undefined,
    borderLeft: `3px solid ${selected ? blue : 'transparent'}`,
  }}>
    <Symbol name={name} size={compact ? 14 : 13} color={selected ? blue : gray} />
    <Txt size={compact ? 9 : 11} color={selected ? blue : gray} weight={selected ? 800 : 600} style={{ textAlign: 'center' }}>{label}</Txt>
  </div>;
}

function ClickCue({ frame, at, x, y, hold = 22 }: { frame: number; at: number; x: number; y: number; hold?: number }) {
  const p = snap(frame - at + 17, 17);
  const wave = interpolate(frame, [at, at + 18], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return <>
    {p > 0 && frame < at + hold && <div style={{
      position: 'absolute', left: x, top: y, width: 22, height: 28, zIndex: 4,
      transform: `translate(${(1-p)*62}px,${(1-p)*36}px)`, background: '#172543',
      clipPath: 'polygon(0 0,0 97%,33% 70%,54% 100%,71% 91%,54% 58%,89% 56%)',
    }} />}
    {wave > 0 && wave < 1 && <div style={{
      position: 'absolute', left: x, top: y, width: 18+wave*62, height: 18+wave*62,
      border: `3px solid ${blue}`, borderRadius: '50%', opacity: 1-wave,
      transform: 'translate(-50%,-50%)', zIndex: 3,
    }} />}
  </>;
}

function TypeMenu({ local }: { local: number }) {
  return <div style={{
    position: 'absolute', top: 151, right: 15, width: 177, border: '2px solid #7da1ff', borderRadius: 8,
    background: 'white', boxShadow: '0 8px 22px #23365c4a', overflow: 'hidden', zIndex: 2,
    transformOrigin: 'top right', transform: `scale(${0.9+0.1*snap(local-26, 12)})`,
  }}>
    {types.map(([label,name], index) => <div key={label} style={{
      display: 'flex', alignItems: 'center', gap: 9, padding: '8px 11px',
      background: index === 1 && local >= 42 ? '#e7eeff' : '#fff',
    }}>
      <Symbol name={name} size={16} color={index === 1 ? blue : gray} />
      <Txt size={15} color={index === 1 ? blue : ink} weight={index === 1 ? 800 : 600}>{label}</Txt>
    </div>)}
  </div>;
}

export function DevicesWeb({ local, mode, width = fullWidth, fieldPhoneName, verification }: {
  local: number; mode: 'navigate' | 'pick' | 'new' | 'code' | 'report'; width?: number; fieldPhoneName?: string;
  verification?: {scope: 'Manage' | 'Project' | 'Subsite'; destination: string; phone: string; archived?: boolean};
}) {
  const scale = width / fullWidth;
  const lookup = mode !== 'navigate' && mode !== 'pick';
  const selected = mode !== 'navigate' || local >= 94;
  const shownRows = lookup ? [{ name: 'Kelly’s Smartphone', icon: 'phone' as const, color: '#087df3', active: true }, ...rows.slice(0,5)] : rows.map((row) =>
    row.name === 'Field Smartphone' && fieldPhoneName ? {...row, name: fieldPhoneName, active: !verification?.archived} : row);
  const grid = lookup ? '29px 2fr .78fr .52fr 1fr 1fr 25px' : '29px 2fr .8fr 1.05fr 1.25fr 25px';
  const headers = lookup ? ['Device Name','Status','Battery','Invite Code','Last Report'] : ['Device Name','Status','Fixed Asset ID',verification ? 'Subsite/Project' : 'Target'];
  return <div style={{ width, height: fullHeight * scale, position: 'relative' }}>
    <div style={{
      width: fullWidth, height: fullHeight, position: 'absolute', top: 0, left: 0,
      transformOrigin: 'top left', transform: `scale(${scale})`,
    }}>
      <div style={{
        height: 564, border: '12px solid #142446', borderRadius: '25px 25px 10px 10px',
        boxSizing: 'border-box', overflow: 'hidden', position: 'relative', background: '#f1f4f9',
      }}>
        <div style={{ height: 44, background: '#fff', display: 'flex', alignItems: 'center', gap: 22, padding: '0 14px' }}>
          <Txt size={23} color={blue} weight={800}>360° Plus</Txt>
          <div style={{ border: `1px solid ${line}`, borderRadius: 4, padding: '6px 9px', width: 319, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Symbol name="search" size={14} /><Txt size={13} color={gray}>Search or run a command…</Txt>
          </div>
          <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 12 }}>
            <Symbol name="settings" /><Symbol name="bell" /><Symbol name="user" />
          </div>
        </div>
        <div style={{ height: 33, display: 'flex', alignItems: 'center', gap: 18, background: '#fff', paddingLeft: 13 }}>
          {(['Action Alerts','Broadcast Events','Customize','Devices','Event History','Map'] as const).map((label,i) => <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <Symbol name={(['bell','envelope','settings','devices','report','map'] as const)[i]} size={12} color={label === 'Devices' ? blue : gray} />
            <Txt size={12} color={label === 'Devices' ? blue : gray}>{label}</Txt>
          </div>)}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '62px 153px 1fr', height: 463 }}>
          <div style={{ borderRight: `1px solid ${line}`, background: '#f7f8fc', display: 'flex', flexDirection: 'column', paddingTop: 2 }}>
            {rail.map(([label,name]) => <NavRow key={label} label={label} name={name} compact selected={label === 'Manage' && (selected || local >= 29)} />)}
            <div style={{ marginTop: 'auto' }}><NavRow label="Settings" name="settings" compact /></div>
          </div>
          <div style={{ background: '#f5f7fb', borderRight: `1px solid ${line}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 10px' }}>
              <Txt size={19} weight={800}>{verification?.scope === 'Project' ? verification.destination : 'Manage'}</Txt><Symbol name="chevron" size={13} />
            </div>
            {sidebar.map(section => <div key={section.label} style={{ marginTop: 8 }}>
              <div style={{ margin: '0 0 3px 9px' }}><Txt size={9} color={gray} weight={800}>{section.label}</Txt></div>
              {section.links.map(([label,name]) => <NavRow key={label} label={label} name={name} selected={verification?.scope === 'Subsite' ? label === 'Subsites' : label === 'Devices' && (selected || !!verification)} />)}
            </div>)}
          </div>
          <div style={{ position: 'relative', padding: '8px 11px', background: '#f1f4f9' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}><Symbol name="home" size={13} />
                <Txt size={13} color={gray}>{verification && verification.scope !== 'Manage' ? `› ${verification.scope}s › ${verification.destination} ›` : '› Manage ›'}</Txt><Txt size={13} color={blue}>Devices</Txt>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '3px 7px', border: `1px solid ${line}`, borderRadius: 5 }}><Symbol name="filter" size={13} /><Txt size={12}>Filter</Txt></div>
            </div>
            {verification?.scope === 'Subsite' && <div style={{display: 'flex', gap: 22, padding: '8px 5px 0'}}>
              <Txt size={12}>Overview</Txt><span style={{borderBottom: `2px solid ${blue}`}}><Txt size={12} color={blue}>Devices</Txt></span><Txt size={12}>Map Elements</Txt>
            </div>}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 6, margin: '9px 0' }}>
              {categories.map(([label,name,count], i) => <div key={label} style={{
                position: 'relative', background: '#fff', padding: '7px 6px', minHeight: 55,
                border: `1px solid ${i === 0 ? '#9ab2fc' : line}`, borderRadius: 7,
              }}>
                <Txt size={25} color={blue} weight={800}>{count}</Txt>
                <Txt size={12} weight={800}>{label}</Txt>
                <div style={{ display: 'grid', placeItems: 'center', position: 'absolute', right: 6, top: 9, width: 26, height: 26, background: '#e2eaff', borderRadius: 13 }}>
                  <Symbol name={name} size={15} color={blue} />
                </div>
              </div>)}
            </div>
            <div style={{ border: `1px solid ${line}`, borderRadius: 8, background: 'white', overflow: 'hidden' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 7, padding: '6px 9px' }}>
                <Symbol name="search" size={17} /><Txt size={14} color={gray}>{verification && local >= 32 ? verification.phone : 'Search by device name or invite code'}</Txt>
                <div style={{ marginLeft: 'auto', display: 'flex', gap: 11, alignItems: 'center' }}>
                  <Symbol name="download" size={17} /><div style={{ background: blue, width: 30, height: 30, borderRadius: 16, display: 'grid', placeItems: 'center' }}><Symbol name="plus" size={21} color="white" /></div>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: grid, alignItems: 'center', padding: '7px 8px', borderTop: `1px solid ${line}` }}>
                <div style={{ width: 11, height: 11, border: '1px solid #7b8190', borderRadius: 2 }} />
                {headers.map(label => <Txt key={label} size={12} color={gray}>{label}</Txt>)}
                <Symbol name="columns" size={14} />
              </div>
              {shownRows.map((row,i) => {
                const verifyRow = !!verification && row.name === verification.phone;
                const highlight = (lookup && i === 0) || verifyRow;
                return <div key={row.name} style={{
                  display: 'grid', gridTemplateColumns: grid, alignItems: 'center', padding: '4px 8px', height: 31,
                  boxSizing: 'border-box', borderTop: `1px solid ${line}`,
                  background: highlight ? '#edf3ff' : '#fff',
                  boxShadow: highlight && mode !== 'new' ? 'inset 0 0 0 2px #6b95ff' : undefined,
                  opacity: highlight ? snap(local-8,15) : 1, transform: highlight ? `translateY(${(1-snap(local-8,15))*11}px)` : undefined,
                }}>
                  <div style={{ width: 11, height: 11, border: '1px solid #7b8190', borderRadius: 2 }} />
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <div style={{ width: 21, height: 21, background: row.color, borderRadius: 11, display: 'grid', placeItems: 'center', flexShrink: 0 }}><Symbol name={row.icon} size={13} color="#fff" /></div>
                    <Txt size={12} color={ink} weight={highlight ? 800 : 600}>{row.name}</Txt>
                  </div>
                  <div style={{ justifySelf: 'start', background: row.active ? '#d8f6df' : '#e4ecff', borderRadius: 4, padding: '2px 5px' }}>
                    <Txt size={11} color={row.active ? '#176b38' : '#2757a9'}>{row.active ? 'Active' : 'Archived'}</Txt>
                  </div>
                  {lookup ? <>
                    <Symbol name="battery" size={13} color="#2d9b51" />
                    <Txt size={13} color={highlight ? blue : gray} weight={highlight ? 800 : 600}>{highlight ? 'DEMO123' : '—'}</Txt>
                    <Txt size={12} color={highlight && mode === 'report' ? '#176b38' : gray}>{highlight && mode === 'report' ? 'Recent report' : '—'}</Txt>
                  </> : <><Txt size={12} color={gray}>—</Txt><Txt size={12} color={verifyRow ? blue : gray} weight={verifyRow ? 800 : 600}>{verifyRow ? verification?.destination : 'Demo Project A'}</Txt></>}
                  <Symbol name="more" size={15} color={ink} />
                </div>;
              })}
              <div style={{ display: 'flex', justifyContent: 'end', alignItems: 'center', gap: 13, padding: '8px 13px', borderTop: `1px solid ${line}` }}>
                <Txt size={11} color={gray}>Items per page: 25</Txt><Txt size={11} color={gray}>1–6 of 6</Txt><Txt size={15} color={gray}>‹　›</Txt>
              </div>
            </div>
            {mode === 'pick' && local >= 26 && <TypeMenu local={local} />}
          </div>
        </div>
        {mode === 'navigate' && !verification && <>
          <ClickCue frame={local} at={32} x={31} y={342} />
          <ClickCue frame={local} at={96} x={129} y={143} />
        </>}
        {mode === 'pick' && <>
          <ClickCue frame={local} at={26} x={949} y={213} hold={18} />
          <ClickCue frame={local} at={65} x={904} y={278} />
        </>}
      </div>
      <div style={{ position: 'absolute', bottom: 0, left: -18, right: -18, height: 20, background: '#607496', borderRadius: '4px 4px 25px 25px' }} />
    </div>
  </div>;
}
