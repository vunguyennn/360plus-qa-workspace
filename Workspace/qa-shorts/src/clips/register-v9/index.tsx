import React from 'react';
import { AbsoluteFill, Composition, Sequence, interpolate, useCurrentFrame } from 'remotion';
import { snap, pop, inOut } from '../../anim';
import { fontFamily } from '../../font';
import { Backdrop, Confetti, Sparkles } from '../../kit/Fx';
import { Pointer, type WP } from '../../kit/Pointer';
import { Card, Chip, IconBox, Txt } from '../../kit/ui';
import { VoiceTrack, type Sfx } from '../../kit/VoiceTrack';
import { FPS, hookGrad, theme } from '../../theme';
import timing from './timing.json';
import {AppWindow,Menu,Btn,Field,Box,C,Ico,Logo,roboto,type IconName} from '../device-move-v6/ui';
const LW = 1920, LH = 1080, PRE = 8;
const SC = timing.scenes;
const TOTAL = timing.total;
export const REGISTER_FRAMES = TOTAL;

/* ─── helpers ─── */
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const ramp = (f: number, a: number, b: number) => clamp01((f - a) / (b - a));
const typed = (s: string, f: number, at: number, per = 4) => s.slice(0, Math.max(0, Math.min(s.length, Math.floor((f - at) / per) + 1)));
const stageOf = (x0: number, y0: number, s: number) => (wx: number, wy: number) => ({ x: x0 + s * wx, y: y0 + s * wy });

/* Positions of product blocks on the stage */
const WIN_P = { x: 96, y: 232, s: 1.0 };
const WZ_P = { x: 90, y: 224, s: 1.06 };
const winPt = stageOf(WIN_P.x, WIN_P.y, WIN_P.s);
const wzPt = stageOf(WZ_P.x, WZ_P.y, WZ_P.s);

const Put: React.FC<{ p: { x: number; y: number; s: number }; f: number; at?: number; bob?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ p, f, at = -8, bob = 4, children, style }) => {
  const e = snap(f - at, 16);
  return (
    <div style={{ position: 'absolute', left: p.x, top: p.y, transformOrigin: '0 0', transform: `translateY(${(1 - e) * 30 + Math.sin(f / 42) * bob}px) scale(${p.s * (0.97 + 0.03 * e)})`, opacity: e, ...style }}>{children}</div>
  );
};

const Ptr: React.FC<{ wps: WP[] }> = ({ wps }) => <Pointer wps={wps.map((w) => ({ ...w, at: w.at + PRE }))} />;

/* Right column explainer card */
const Note: React.FC<{ f: number; at: number; icon: IconName; title: string; sub?: string; x?: number; y: number; w?: number; tone?: 'grad' | 'ok' | 'warn' | 'soft'; hot?: number; out?: number; compact?: boolean; tsize?: number }> = ({
  f, at, icon, title, sub, x = 1310, y, w = 520, tone = 'grad', hot = 0, out, compact = false, tsize,
}) => {
  const e = snap(f - at, 14) * (out === undefined ? 1 : 1 - snap(f - out, 10));
  if (e <= 0.001) return null;
  const col = tone === 'ok' ? theme.ok : tone === 'warn' ? theme.warn : '#fff';
  const ib = compact ? 58 : 72;
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, opacity: e, transform: `translateX(${(1 - e) * 36}px) scale(${1 + 0.02 * hot})` }}>
      <Card style={{ padding: compact ? '0 22px' : '0 26px', height: compact ? 92 : 118, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: compact ? 18 : 22, overflow: 'hidden', borderColor: hot ? theme.primary : theme.line, boxShadow: hot ? `0 12px 36px rgba(62,81,146,.32)` : undefined }}>
        <IconBox size={ib} tone={tone}><Ico n={icon} s={ib * 0.55} c={tone === 'grad' ? '#fff' : col} w={2.2} /></IconBox>
        <div style={{ minWidth: 0 }}>
          <Txt size={tsize ?? (compact ? 34 : 38)} weight={800} style={{ whiteSpace: 'nowrap' }}>{title}</Txt>
          {sub && <Txt size={compact ? 24 : 27} weight={500} color={theme.sub} style={{ marginTop: 2, whiteSpace: 'nowrap' }}>{sub}</Txt>}
        </div>
      </Card>
    </div>
  );
};

const Ring: React.FC<{ x: number; y: number; w: number; h: number; f: number; at: number; to?: number; r?: number }> = ({ x, y, w, h, f, at, to, r = 12 }) => {
  const e = snap(f - at, 12) * (to === undefined ? 1 : 1 - snap(f - to, 10));
  if (e <= 0.001) return null;
  const pulse = 1 + Math.sin((f - at) / 6) * 0.012;
  return <div style={{ position: 'absolute', left: x - 8, top: y - 8, width: w + 16, height: h + 16, borderRadius: r + 6, border: `5px solid ${theme.gradTo}`, boxShadow: `0 0 0 6px rgba(96,118,194,.18)`, opacity: e, transform: `scale(${pulse})`, pointerEvents: 'none', zIndex: 20 }} />;
};

/* ═══════════ Scenes ═══════════ */

const tw = (si: number, c: number, i: number) => SC[si].cues[c].words[i].s - SC[si].start; // local frame of a word

/* S0 intro */
const Intro: React.FC<{ f: number }> = ({ f }) => {
  const nodes: { x: number; label: string; sub: string; at: number }[] = [
    {x:330,label:'Install',sub:'360° Plus',at:0},
    {x:960,label:'Create a device',sub:'Get the Invite Code',at:tw(0,0,3)},
    {x:1590,label:'Register',sub:'On your smartphone',at:tw(0,0,5)},
  ];
  const sig = ((f - tw(0, 0, 3)) / 70) % 1;
  const go = f > tw(0, 0, 3);

  return (
    <>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 150, display: 'flex', justifyContent: 'center', opacity: snap(f + PRE, 14) }}>
        <div style={{ background: hookGrad, color: '#fff', fontSize: 84, fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1.1, borderRadius: 34, padding: '26px 56px', boxShadow: '0 24px 56px rgba(22,38,63,.35)', transform: `translateY(${(1 - snap(f + PRE, 14)) * -24}px)` }}>
          Register a <span style={{color:theme.hookKey}}>smartphone</span>
        </div>
      </div>
      <div style={{ position: 'absolute', left: 330, right: 330, top: 560, height: 0, borderTop: `5px dotted ${theme.gradTo}`, opacity: 0.5 * snap(f - tw(0, 0, 3), 20) }} />
      {go && [0, 1].map((k) => {
        const p = clamp01((sig + k * 0.5) % 1);
        return <div key={k} style={{ position: 'absolute', left: 330 + p * 1260 - 14, top: 547, width: 28, height: 28, borderRadius: 14, background: theme.hookKey, boxShadow: '0 0 0 8px rgba(255,216,77,.35)', opacity: Math.sin(p * Math.PI) }} />;
      })}
      {nodes.map((n, i) => {
        const e = snap(f - n.at, 16);
        return (
          <div key={n.label} style={{ position: 'absolute', left: n.x - 220, top: 380 + (1 - e) * 40 + Math.sin(f / 36 + i) * 6, width: 440, opacity: e, transform: `scale(${0.94 + 0.06 * e})` }}>
            <Card style={{ padding: '30px 24px 28px', textAlign: 'center' }}>
              <div style={{ display: 'flex', justifyContent: 'center', height: 182, alignItems: 'center' }}>
               <IconBox size={144} tone={i===2?'ok':'grad'}><Ico n={['device','note','check'][i]} s={82} c={i===2?theme.ok:'white'}/></IconBox>
              </div>
              <Txt size={37} weight={800} style={{ marginTop: 16 }}>{n.label}</Txt>
              <Txt size={26} weight={500} color={theme.sub} style={{ marginTop: 4 }}>{n.sub}</Txt>
            </Card>
          </div>
        );
      })}
      <Sparkles x={960} y={560} from={tw(0,0,3)+PRE}/>
      </>);
};
const device='Kelly’s Smartphone', code='DEMO123';
const tap=(i:number,k:number,x:number,y:number,c=0):WP=>({at:tw(i,c,k),x,y,click:true});
const actions:WP[][]=[
 [],[],[tap(2,6,142,782),tap(2,9,270,401)],
 [tap(3,2,1224,497),tap(3,6,1050,602)],
 [tap(4,2,366,398),tap(4,6,553,486),tap(4,9,324,556),tap(4,6,1072,826,1)],
 [tap(5,4,172,531),tap(5,9,1072,826)],[],[],[],[tap(9,1,881,660)],[],[]
];
const tips:[number,number,string,string,string,boolean?][][]=[
 [],[[0,3,'device','Android','Google Play'],[0,9,'device','iPhone','App Store']],
 [[0,4,'globe','On the web','360° Plus'],[0,6,'gear','Manage','Left navigation'],[0,9,'device','Devices','Devices & Resources']],
 [[0,2,'plus','Add a device','Use the plus button'],[0,6,'device','Smartphone','Choose the device type']],
 [[0,2,'pencil','Device Name',device],[0,6,'device','App Name','360° Plus Mobile'],[1,0,'check','Review details','Fixed Asset ID optional',true]],
 [[0,1,'members','Access','Project or subsite'],[0,4,'project','Project','Demo Project A'],[0,9,'check','Save','Create the device',true]],
 [[0,0,'search','Devices','Find the new row'],[0,5,'device','New device',device]],
 [[0,2,'device','Same row',device],[0,7,'note','Invite Code',code]],
 [[0,2,'device','On your phone','Open 360° Plus'],[0,7,'pencil','Invite Code','Use the web value']],
 [[0,1,'device','Register','Tap on your phone'],[0,4,'watch','Please wait','Registering Device']],
 [[0,1,'check','Welcome','On the phone',true],[0,4,'report','Last Report','Check the web row',true]]
];
const Grid:React.FC<{i:number;f:number;enter:number;hot:number;menu:boolean;reported:boolean}>=({i,f,enter,hot,menu,reported})=>{
 const added=i>5;
 const rows=[...(added?[device]:[]),'Demo Camera','Demo Tracker'];
 return <AppWindow mode="manage" rail={7} side="Devices" crumb={['Manage','Devices']}>
  <Box x={24} y={20} w={820}>
   <div style={{display:'flex',gap:12,alignItems:'center',fontSize:28,fontWeight:500}}><Ico n="device" s={30} c={C.blue}/>Devices</div>
   <div style={{display:'flex',gap:14,marginTop:18}}>
    {['All Devices','Cameras','Smartphones','Smartwatches','Trackers'].map((v,k)=><div key={v} style={{flex:1,fontSize:18,textAlign:'center',padding:'10px 0',color:k?C.gray:C.blue,borderBottom:'3px solid '+(k?C.line:C.blue)}}>{v}</div>)}
   </div>
   <div style={{display:'flex',height:48,alignItems:'center',paddingLeft:14,gap:12,marginTop:22,border:'1px solid '+C.line,borderRadius:8,fontSize:20,color:C.gray}}>
    <Ico n="search"/>Search by device name or invite code
    <div style={{marginLeft:'auto',display:'grid',placeItems:'center',flex:'0 0 44px',width:44,height:44,borderRadius:'50%',background:C.blue}}><Ico n="plus" c="white" s={24}/></div>
   </div>
   <Box x={0} y={190} w={820}>
    {['Device Name',...rows].map((v,k)=>{
      const match=v===device;
      return <div key={v} style={{display:'grid',gridTemplateColumns:'284px 127px 175px 188px 1fr',height:!k?52:match?76*enter:76,opacity:match?enter:1,transform:match?'translateX('+((1-enter)*50)+'px)':undefined,paddingLeft:13,alignItems:'center',fontSize:k?21:19,fontWeight:k?400:500,background:!k?C.bg:match?C.sel:'white',borderBottom:'1px solid '+C.line}}>
       <div style={{display:'flex',alignItems:'center',gap:8}}>{k>0&&<Ico n={match?'device':'pin'} c={C.blue}/>}{v}</div>
       <div>{k?<span style={{borderRadius:18,background:'#ddf8ea',color:'#087549',padding:'5px 13px'}}>Active</span>:'Status'}</div>
       <div style={{color:match?C.blue:C.ink,fontWeight:match?700:500,transform:match?'scale('+(1+hot*.05)+')':undefined}}>{k?match?code:'—':'Invite Code'}</div>
       <div style={{color:match&&reported?'#087549':C.ink}}>{k?match&&reported?'Recent report':'—':'Last Report'}</div>
       {k>0&&<Ico n="more"/>}
      </div>
    })}
   </Box>
  </Box>
  {menu&&<Menu w={265} style={{right:38,top:193}} items={['Camera','Smartphone','Smartwatch','Tracker / LBS'].map(t=>({t,on:t==='Smartphone'}))}/>}
 </AppWindow>
};
const Form:React.FC<{access:boolean;value:string;drop:boolean;app:boolean;selected:boolean;press:number}>=({access,value,drop,app,selected,press})=>
 <div style={{width:1040,height:620,background:'white',borderRadius:22,fontFamily:roboto,color:C.ink}}>
  <Box x={40} y={22} w={960} style={{fontSize:34,fontWeight:500}}>New Smartphone</Box>
  <Box x={40} y={80} w={960} style={{display:'flex',gap:40,fontSize:24,borderBottom:'1px solid '+C.line}}>
    {['Details','Access'].map((v,k)=><div key={v} style={{color:k===+access?C.blue:C.gray,paddingBottom:5,borderBottom:k===+access?'4px solid '+C.blue:'none'}}>{v}</div>)}
  </Box>
  {!access?<Box x={40} y={134} w={960} style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'22px 18px'}}>
    <Field label="Device Name*" value={value} focus={!app&&!drop} style={{gridColumn:'span 2'}}/>
    <Field label="App Name*" value={app?'360° Plus Mobile':''} dd focus={drop}/>
    <Field label="Device Template" value="System Template" dd/>
    <Field label="Device Mobile Number" value="+1" dd/><Field label="Email"/>
    <Field label="Fixed Asset ID" style={{gridColumn:'span 2'}}/>
    <Field label="Marker Color*" value="Blue" dd/><Field label="Marker Icon*" value="Smartphone" dd/>
    {drop&&<Menu w={469} style={{top:149,left:0}} items={[{t:'360° Plus Mobile',on:true}]}/>}
  </Box>:<Box x={40} y={146} w={960}>
   <div style={{height:56,display:'flex',alignItems:'center',gap:14,paddingLeft:18,fontSize:23,background:C.bg}}><Ico n="search"/>Search</div>
   {['Subsite & Project','Demo Project A','Demo Subsite B','Demo Project C'].map((n,k)=>
    <div key={n} style={{display:'grid',gridTemplateColumns:'80px 1fr 227px',alignItems:'center',height:k?78:60,borderBottom:'1px solid '+C.line,background:k===1&&selected?C.sel:'white',fontSize:24,fontWeight:k?400:500}}>
     <div style={{textAlign:'center',color:C.blue,fontSize:32}}>{k?k===1&&selected?'◉':'○':''}</div><span>{n}</span><span>{k?k===2?'Subsite':'Project':'Type'}</span>
    </div>)}
  </Box>}
  <Box x={860} y={545} w={135}><Btn label={access?'Save':'Next'} kind={(access?selected:app)?'primary':'disabled'} hot={press}/></Box>
 </div>;

const Phone:React.FC<{value:string;busy:boolean;welcome:boolean;f:number}>=({value,busy,welcome,f})=>
 <Box x={190} y={220} w={326} style={{height:672,boxSizing:'border-box',border:'11px solid #17223c',borderRadius:46,background:'#fff',overflow:'hidden',boxShadow:'0 20px 50px #17326630'}}>
   <Box x={105} y={10} w={94} style={{height:15,borderRadius:14,background:'#17223c'}}>{null}</Box>
   <Box x={79} y={58} w={145}><Logo s={24}/></Box>
   {welcome?<><Box x={12} y={150} w={280} style={{background:'#7283e9',height:335,borderRadius:23,display:'grid',placeContent:'center',textAlign:'center',gap:25,color:'#fff',fontSize:40,fontWeight:800}}><div>✓</div>Welcome</Box>
   <Box x={18} y={535} w={268}><Btn kind="primary" label="Get Started"/></Box></>:<>
   <Box x={18} y={192} w={268}><Field label="Invite Code" focus value={value} caret={!busy&&value.length<7}/></Box>
   <Box x={18} y={286} w={268}><Field label="Domain Name" value="demo.example.com"/></Box>
   <Box x={18} y={535} w={268}><Btn kind="primary" label="REGISTER"/></Box>
   {busy&&<Box x={0} y={0} w={304} style={{height:650,background:'#141d32dd',display:'grid',placeContent:'center',justifyItems:'center',color:'white',fontSize:25,gap:20}}>Registering Device<div style={{width:40,height:40,border:'5px solid #ffffff66',borderTopColor:'white',borderRadius:30,transform:'rotate('+f*12+'deg)'}}/></Box>}
   </>}
 </Box>;
const Walk:React.FC<{i:number;f:number}>=({i,f})=>{
 const t=(k:number,c=0)=>tw(i,c,k);
 const a=actions[i];
 const v=i===8?typed(code,f,t(5),4):code;
 const busy=i===9&&f>=t(1)+12, welcome=i===10&&f>=t(1);
 const highlight=(x:number,y:number,w:number,h:number,at:number,to?:number)=><Ring {...{x,y,w,h,f,at,to}}/>;
 return <>
 {i===1&&<>
   <Box x={235} y={290} w={850} style={{display:'flex',justifyContent:'center',opacity:snap(f,12)}}><Logo s={65}/></Box>
   {['Google Play','App Store'].map((name,k)=>{
    const progress=snap(f-t(k?9:3),15);
    return <Box key={name} x={190+k*510} y={475} w={440} style={{opacity:progress,transform:'translateY('+(1-progress)*35+'px)'}}>
      <Card style={{padding:36,textAlign:'center'}}><div style={{display:'flex',justifyContent:'center'}}><IconBox size={94} tone={k?'grad':'ok'}><Ico n="device" s={55} c={k?'white':theme.ok}/></IconBox></div>
      <Txt size={42} weight={800} style={{marginTop:20}}>{name}</Txt><Txt size={32} color={theme.sub}>{k?'iPhone':'Android'}</Txt></Card>
    </Box>})}
 </>}
 {[2,3,6,7].includes(i)&&<Put p={WIN_P} f={f} bob={0} style={{boxShadow:'0 18px 60px #24365930',borderRadius:16}}>
   <Grid i={i} f={f} enter={i===6?snap(f-t(2),18):1} hot={i===7?snap(f-t(7),12):0} menu={i===3&&f>=t(2)+3} reported={false}/>
   {i===2&&<>{highlight(5,523,81,52,t(5),t(8))}{highlight(102,151,191,32,t(8))}</>}
   {i===6&&highlight(338,365,810,65,t(5))}
   {i===7&&<>{highlight(338,365,810,65,t(2),t(4))}{highlight(748,319,155,114,t(4))}</>}
 </Put>}
 {(i===4||i===5)&&<Put p={WZ_P} f={f} bob={0} style={{boxShadow:'0 18px 60px #24365930',borderRadius:22}}>
  <Form access={i===5} value={i===4?typed(device,f,t(2),2):device} drop={i===4&&f>=t(6)&&f<t(9)+6} app={i===4&&f>=t(9)+6} selected={i===5&&f>=t(4)} press={snap(f-a[a.length-1].at,6)*(1-snap(f-a[a.length-1].at-8,8))}/>
  {i===4&&highlight(40,387,950,55,t(0,1),t(4,1))}
  {i===5&&highlight(43,267,948,65,t(4),t(7))}
 </Put>}
 {i>=8&&<>
  <Phone value={v} busy={busy} welcome={welcome} f={f}/>
  <Box x={523} y={i===9?790:458} w={i===9?153:103} style={{borderTop:'5px dotted '+theme.gradTo,transformOrigin:'left',transform:i===9?'rotate(-39deg)':undefined,opacity:i===10?0:1}}>{null}</Box>
  {i===8&&<div style={{position:'absolute',top:448,left:640-122*ramp(f,t(5),t(8)),width:23,height:23,borderRadius:23,background:theme.hookKey,opacity:Math.sin(Math.PI*ramp(f,t(5),t(8)))}}/>}
  <Box x={624} y={332} w={560} style={{opacity:snap(f+6,14)}}>
   <Card style={{padding:'35px 42px',height:420,boxSizing:'border-box'}}>
    <Txt size={32} weight={800} color={theme.primary}>{i===9?'On your phone':'Manage → Devices'}</Txt>
    <Txt size={37} weight={800} style={{marginTop:17}}>{device}</Txt>
    <div style={{borderTop:'2px solid '+C.line,margin:'24px 0'}}/>
    <Txt size={28} color={theme.sub}>{i===10?'Last Report':'Invite Code'}</Txt>
    <Txt size={i===10?49:60} weight={800} color={i===10?theme.ok:C.blue}>{i===10?(f>=t(4)?'Recent report':'—'):i===9?v:code}</Txt>
    {i===9?<div style={{marginTop:21,display:'grid',placeItems:'center',height:74,borderRadius:12,background:C.blue,color:'white',fontSize:32,fontWeight:800}}>{busy?'Registering Device':'REGISTER'}</div>:
      <div style={{marginTop:23,display:'flex',alignItems:'center',gap:16,color:theme.sub,fontSize:28}}><Ico n={i===10?'check':'device'} c={theme.ok} s={34}/>{i===10?'On the web':'Enter on your phone'}</div>}
   </Card>
  </Box>
  {i===8&&highlight(219,410,268,79,t(5))}
  {i===10&&highlight(662,505,472,99,t(4))}
 </>}
 {tips[i].map(([c,k,icon,title,sub,ok],j)=><Note key={title} f={f} at={t(k,c)} icon={icon} title={title} sub={sub} tone={ok?'ok':'grad'} y={262+j*152}/>)}
 {a.map((p,k)=><Ptr key={k} wps={[{at:p.at-11,x:p.x+75,y:p.y-38},p,{at:p.at+11,x:p.x,y:p.y}]}/>)}
 </>;
};
const EndScene: React.FC<{ f: number }> = ({ f }) => {
  const e = snap(f + PRE, 14);
  const lp = pop(f + 6);
  return (
    <>
      <Confetti x={960} y={420} from={tw(11,0,11)+PRE} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 150, display: 'flex', justifyContent: 'center', transform: `scale(${lp}) rotate(${(1 - Math.min(1, lp)) * -40}deg)` }}>
        <Logo s={64} />
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 290, textAlign: 'center', background:hookGrad,margin:"0 auto",width:850,borderRadius:34,padding:"20px 0",fontSize:84, fontWeight: 800, letterSpacing: '-0.05em', color: '#fff', opacity: e, transform: `translateY(${(1 - e) * 30}px)` }}>
        Phone <span style={{color:theme.hookKey}}>registered</span>
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 470, display: 'flex', justifyContent: 'center', gap: 26 }}>
        {[['Install','device'],['Devices','grid'],['Create','plus'],['Invite Code','note'],['Register','check'],['Welcome','user']].map(([t, ic], i) => {
          const p = snap(f - [0,2,3,8,11,14].map(k=>tw(11,0,k))[i], 14);
          return <div key={t} style={{ opacity: p, transform: `translateY(${(1 - p) * 22}px)`, width: 230 }}><Card style={{ padding: '22px 10px', textAlign: 'center' }}><div style={{ display: 'flex', justifyContent: 'center' }}><IconBox size={72} tone={i === 5 ? 'ok' : 'grad'}><Ico n={ic as IconName} s={40} c={i === 5 ? theme.ok : '#fff'} w={2.2} /></IconBox></div><Txt size={31} weight={800} style={{ marginTop: 10 }}>{t}</Txt></Card></div>;
        })}
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 690, display: 'flex', justifyContent: 'center', opacity: snap(f - tw(11,0,11), 14) }}>
        <div style={{ background: theme.primary, color: '#fff', fontSize: 40, fontWeight: 800, borderRadius: 50, padding: '18px 56px', transform: `scale(${0.94 + 0.06 * pop(f - tw(11,0,11))})` }}>Check Last Report on the web</div>
      </div>
    </>
  );
};

/* ═══════════ chrome ═══════════ */
const STEPS=['Install','Devices','Add','Details','Access','Find','Code','Register','Verify'];
const STEP_OF=[-1,0,1,2,3,4,5,6,6,7,8,-1];
const SCENES=SC.map((_,i)=>({C:i===0?Intro:i===11?EndScene:({f}:{f:number})=><Walk i={i} f={f}/>}));
const Pill: React.FC<{ title: string; f: number }> = ({ title, f }) => {
  const words = title.split(' ');
  const last = words.pop();
  const e = snap(f + PRE, 14);
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: 44, display: 'flex', justifyContent: 'center', opacity: e, transform: `translateY(${(1 - e) * -18}px)` }}>
      <Card style={{ padding: '14px 40px', fontSize: 58, fontWeight: 800, letterSpacing: '-0.04em', color: theme.ink, borderRadius: 30 }}>{words.join(' ')} <span style={{ color: theme.primary }}>{last}</span></Card>
    </div>
  );
};
const StepChips: React.FC<{ cur: number; f: number }> = ({ cur, f }) => (
  <div style={{ position: 'absolute', left: 0, right: 0, top: 158, display: 'flex', justifyContent: 'center', gap: 10, opacity: snap(f + PRE, 12) }}>
    {STEPS.map((s, i) => (
      <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 8, height: 40, padding: '0 16px', borderRadius: 20, background: i === cur ? theme.primary : i < cur ? theme.okBg : '#fff', color: i === cur ? '#fff' : i < cur ? theme.ok : theme.sub, border: `2px solid ${i === cur ? theme.primary : i < cur ? '#bfe0cf' : theme.line}`, fontSize: 22, fontWeight: 700, letterSpacing: '-0.02em' }}>
        {i < cur ? <Ico n="check" s={18} c={theme.ok} w={3.2} /> : <span style={{ opacity: 0.75 }}>{i + 1}</span>}{s}
      </div>
    ))}
  </div>
);

const SceneWrap: React.FC<{ i: number }> = ({ i }) => {
  const sc = SC[i];
  const g = useCurrentFrame();
  const f = g - PRE;
  const dur = sc.end - sc.start + 2 * PRE;
  const fin = i === 0 ? 1 : clamp01((g - PRE + 2) / 6);
  const fout = i === SC.length - 1 ? 1 : 1 - clamp01((g - (dur - PRE - 6)) / 8);
  const op = Math.min(fin, fout);
  const Comp = SCENES[i].C;
  return (
    <AbsoluteFill style={{ opacity: op }}>
      {i !== 0 && i !== SC.length - 1 && <Pill title={sc.title} f={f} />}
      {STEP_OF[i] >= 0 && <StepChips cur={STEP_OF[i]} f={f} />}
      <Comp f={f} />
    </AbsoluteFill>
  );
};

const Captions: React.FC = () => {
  const f = useCurrentFrame();
  const c = timing.captions.find((x) => f >= x.from && f <= x.to);
  if (!c) return null;
  const e = 1;
  return (
    <div style={{ position: 'absolute', left: 140, right: 140, bottom: 54, display: 'flex', justifyContent: 'center', opacity: e, transform: `translateY(${(1 - e) * 12}px)` }}>
      <Card style={{ padding: '14px 40px', borderRadius: 26, fontSize: 48, fontWeight: 800, letterSpacing: '-0.03em', color: theme.ink, textAlign: 'center', lineHeight: 1.18 }}>
        {c.words.map((w, k) => {
          const act = f >= w.s && f < w.e;
          return <span key={k} style={{ color: act ? theme.primary : theme.ink }}>{k?' ':''}{w.w}</span>;
        })}
      </Card>
    </div>
  );
};

const sfx: Sfx[] = (() => {
  const out: Sfx[] = [{ at: 4, name: 'chime', vol: 0.2 }];
  SC.forEach((s, i) => { if (i > 0) out.push({ at: s.start + 2, name: 'swipe', vol: 0.14 }); });
  actions.forEach((list,i)=>list.forEach(w=>out.push({at:SC[i].start+w.at,name:'click',vol:0.2})));
  [[6,0,5],[10,0,1]].forEach(([i,c,k])=>out.push({at:SC[i].start+tw(i,c,k),name:'ding',vol:0.18}));
  out.push({at:SC[11].start+4,name:'chime',vol:0.22});
  return out;
})();

export const RegisterV9Clip: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: theme.bg, fontFamily }}>
      <Backdrop width={LW} height={LH} />
      {SC.map((s, i) => (
        <Sequence key={s.id} from={s.start - PRE} durationInFrames={s.end - s.start + 2 * PRE} layout="none"><SceneWrap i={i} /></Sequence>
      ))}
      <Captions />
      <VoiceTrack clip="register-v9" items={timing.items} total={TOTAL} musicBase={0.55} sfx={sfx} />
    </AbsoluteFill>
  );
};

export const RegisterV9Comp: React.FC = () => (
  <Composition id="register-v9" component={RegisterV9Clip} width={LW} height={LH} fps={FPS} durationInFrames={TOTAL} />
);


