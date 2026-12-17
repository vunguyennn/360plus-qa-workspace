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
        <div style={{ position: 'relative', zIndex: 2, background: '#fff', padding: '16px 16px 0', fontSize: 19, fontWeight: 500, height: 54, boxSizing: 'border-box' }}>{mode === 'project' ? crumb[0] : 'Manage'}</div>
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
export const Btn: React.FC<{ label: string; kind?: 'primary' | 'ghost' | 'outline' | 'disabled'; hot?: number }> = ({ label, kind = 'ghost', hot = 0 }) => (
  <div style={{
    height: 48, padding: '0 22px', display: 'grid', placeItems: 'center', fontSize: 22, fontWeight: 500, borderRadius: 8, whiteSpace: 'nowrap',
    color: kind === 'primary' ? '#fff' : kind === 'disabled' ? '#9aa4b5' : kind === 'outline' ? C.blue : C.ink,
    background: kind === 'primary' ? C.blue : kind === 'disabled' ? '#e6e9ef' : '#fff',
    border: kind === 'outline' ? `1.5px solid ${C.blue}` : '1.5px solid transparent',
    boxShadow: hot ? `0 0 0 ${3 + hot * 6}px rgba(36,82,215,${0.35 * hot})` : 'none',
    transform: `scale(${1 - 0.04 * hot})`,
  }}>{label}</div>
);

export const Field: React.FC<{ label: string; value?: string; w?: number | string; h?: number; focus?: boolean; dd?: boolean; ph?: string; caret?: boolean; style?: React.CSSProperties; valueColor?: string }> = ({
  label, value = '', w = '100%', h = 62, focus, dd, ph, caret, style, valueColor,
}) => (
  <div style={{ position: 'relative', width: w, height: h, border: `${focus ? 2.5 : 1.5}px solid ${focus ? C.blue : '#b6bdca'}`, borderRadius: 6, background: '#fff', boxSizing: 'border-box', padding: '0 16px', display: 'flex', alignItems: 'center', ...style }}>
    {(value || focus) ? (
      <>
        <div style={{ position: 'absolute', left: 12, top: -11, padding: '0 5px', background: '#fff', fontSize: 17, color: focus ? C.blue : C.gray }}>{label}</div>
        <div style={{ fontSize: 23, color: valueColor ?? C.ink, display: 'flex', alignItems: 'center' }}>{value}{caret && <span style={{ width: 2, height: 24, background: C.blue, marginLeft: 2 }} />}</div>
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
export const phone = (bob:boolean) => (bob?'Bob':'Kelly')+'’s Smartphone';
export const origin='Demo Project A', project='Demo Project B', subsite='Demo Subsite B';
export const archived=phone(true)+' - Archived';
export const Box:React.FC<{x:number;y:number;w:number;children:React.ReactNode;style?:React.CSSProperties}>=({x,y,w,children,style})=>
  <div style={{position:'absolute',left:x,top:y,width:w,...style}}>{children}</div>;

export const Devices:React.FC<{place:string;name:string;source:boolean;query:string;menu:number;hot:number;show:number}>=({place,name,source,query,menu,hot,show})=>{
  const manage=place==='Manage', old=name===archived;
  const dest=source?origin:manage ? (name===phone(true)?subsite:project) : place;
  return <AppWindow mode={manage?'manage':'project'} rail={manage?7:1} side="Devices" crumb={[place,'Devices']}>
    <Box x={24} y={20} w={820} style={{opacity:show, transform:'translateY('+((1-show)*14)+'px)'}}>
      <div style={{display:'flex',alignItems:'center',gap:12,fontSize:28,fontWeight:500}}><Ico n="device" s={30} c={C.blue}/>Devices</div>
      <div style={{display:'flex',gap:14,marginTop:18}}>
        {['All Devices','Cameras','Smartphones','Smartwatches','Trackers'].map((l,i)=><div key={l} style={{flex:1,borderBottom:'3px solid '+(i?C.line:C.blue),padding:'10px 0',textAlign:'center',color:i?C.gray:C.blue,fontSize:18,fontWeight:500}}>{l}</div>)}
      </div>
      <div style={{display:'flex',alignItems:'center',marginTop:22,gap:12,height:48,paddingLeft:14,borderRadius:8,border:'1px solid '+C.line,color:query?C.ink:C.gray,fontSize:20}}>
        <Ico n="search" s={23}/>{query||'Search by device name or invite code'}
        <div style={{marginLeft:'auto',borderRadius:24,background:C.blue,padding:10,height:24}}><Ico n="plus" c="white" s={24}/></div>
      </div>
      <Box x={0} y={190} w={820}>
        {['Device Name',name,...(query?[]:['Demo Camera','Demo Tracker'])].map((v,i)=>{
          const active=i===1;
          return <div key={v} style={{height:i?76:52,boxSizing:'border-box',display:'grid',alignItems:'center',gridTemplateColumns:'386px 148px 224px 1fr',paddingLeft:12,borderBottom:'1px solid '+C.line,background:active?'rgba(36,82,215,'+hot*.09+')':i?'white':C.bg,fontSize:i?21:18,fontWeight:i?400:500}}>
            <div style={{display:'flex',gap:9,alignItems:'center'}}>{!!i&&<Ico n={active?'device':'pin'} s={24} c={C.blue}/>}{v}</div>
            <div>{i?<span style={{fontSize:19,fontWeight:500,borderRadius:18,padding:'6px 15px',color:active&&old?'#6840b5':'#087549',background:active&&old?'#eee7ff':'#ddf8ea'}}>{active&&old?'Archived':'Active'}</span>:'Status'}</div>
            <div style={{color:active?C.blue:C.ink,fontWeight:active?500:400}}>{i?dest:'Subsite/Project'}</div>
            {!!i&&<Ico n="more" s={26}/>}
          </div>
        })}
      </Box>
    </Box>
    {menu>0&&<Menu w={234} items={[{t:'Move Device',on:true}]} style={{top:337,right:32,opacity:menu,transform:'translateY('+((1-menu)*-10)+'px)'}}/>}
  </AppWindow>
};

export const Move:React.FC<{bob:boolean;access:boolean;choice:number;entry:string;target:string;dropdown:number;focus:number;press:number}>=({bob,access,choice,entry,target,dropdown,focus,press})=>{
 const disabled=!access&&(!choice||(choice===2&&entry!=='Archive'));
 return <div style={{position:'relative',width:1040,height:620,background:'#fff',borderRadius:22,fontFamily:roboto,color:C.ink}}>
   <Box x={38} y={26} w={960} style={{fontSize:34,fontWeight:500,display:'flex',justifyContent:'space-between'}}>Move {phone(bob)}<Ico n="close" s={28}/></Box>
   <Box x={40} y={90} w={960} style={{display:'flex',alignItems:'center',gap:24,fontSize:24,fontWeight:500}}>
    <span style={{color:access?C.gray:C.blue}}>① Archive</span><div style={{flex:1,height:2,background:C.line}}/><span style={{color:access?C.blue:C.gray}}>② Access</span>
   </Box>
   {access?<>
     {['Workspace','Subsite & Project','Target','Device Name'].map((label,k)=><Box key={label} x={40} y={166+k*93} w={960}>
       <Field label={label} value={['Demo Workspace',target,'None',phone(bob)][k]} dd={k<3} focus={focus===k} h={68}/>
     </Box>)}
     {dropdown>0&&<Menu w={956} style={{top:330,left:41,opacity:dropdown}} items={[origin,project,subsite].map(t=>({t,on:t===(bob?subsite:project)}))}/>}
   </>:<>
     {['Move the device without archiving','Archive the device as part of the move process'].map((label,k)=>
       <Box key={label} x={40} y={152+k*78} w={960} style={{display:'flex',alignItems:'center',height:66,gap:18,paddingLeft:20,boxSizing:'border-box',borderRadius:10,fontSize:26,background:choice===k+1?C.sel:C.bg}}>
        <div style={{width:20,height:20,borderRadius:20,border:'3px solid '+(choice===k+1?C.blue:C.gray),background:choice===k+1?C.blue:'white',boxShadow:'inset 0 0 0 4px white'}}/>{label}
       </Box>)}
     {choice===2&&<>
       <Box x={40} y={326} w={960}><Field label="Archive Name" value={archived} focus={focus===2}/></Box>
       <Box x={40} y={405} w={960} style={{color:'#bb381f',fontSize:22}}>Have all records been uploaded from this device?</Box>
       <Box x={40} y={456} w={960}><Field label="Type Archive" value={entry} focus={focus===3} caret={focus===3&&entry.length<7}/></Box>
     </>}
   </>}
   <Box x={862} y={546} w={138}><Btn label={access?'Save':'Next'} kind={disabled?'disabled':'primary'} hot={press}/></Box>
 </div>
};


