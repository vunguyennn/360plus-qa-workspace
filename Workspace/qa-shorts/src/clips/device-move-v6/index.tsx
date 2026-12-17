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
import {notes} from './refs';
import {C,Devices,Move,Box,origin,project,subsite,archived,phone,Ico,Logo,type IconName} from './ui';
const LW = 1920, LH = 1080, PRE = 8;
const SC = timing.scenes;
const TOTAL = timing.total;
export const DEVICE_MOVE_FRAMES = TOTAL;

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
    {x:330,label:origin,sub:'Original location',at:0},
    {x:960,label:'Move Device',sub:'Choose an option',at:tw(0,0,3)},
    {x:1590,label:'Destination',sub:'Project or subsite',at:tw(0,0,8)},
  ];
  const sig = ((f - tw(0, 0, 3)) / 70) % 1;
  const go = f > tw(0, 0, 3);

  return (
    <>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 150, display: 'flex', justifyContent: 'center', opacity: snap(f + PRE, 14) }}>
        <div style={{ background: hookGrad, color: '#fff', fontSize: 84, fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1.1, borderRadius: 34, padding: '26px 56px', boxShadow: '0 24px 56px rgba(22,38,63,.35)', transform: `translateY(${(1 - snap(f + PRE, 14)) * -24}px)` }}>
          Move a <span style={{color:theme.hookKey}}>device</span>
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
               <IconBox size={144} tone={i===2?'ok':'grad'}><Ico n={['device','arrow','project'][i]} s={82} c={i===2?theme.ok:'white'}/></IconBox>
              </div>
              <Txt size={37} weight={800} style={{ marginTop: 16 }}>{n.label}</Txt>
              <Txt size={26} weight={500} color={theme.sub} style={{ marginTop: 4 }}>{n.sub}</Txt>
            </Card>
          </div>
        );
      })}
      <Sparkles x={960} y={560} from={tw(0,0,3)+PRE}/>
      {[false,true].map(old=>{
        const start=old?tw(0,1,9):tw(0,1,4);
        return <Box key={String(old)} x={old?180:180+1260*snap(f-start,32)} y={765} w={300} style={{textAlign:'center',fontSize:31,fontWeight:800,color:old?'#6740ae':theme.ok,background:old?'#efe6ff':theme.okBg,borderRadius:38,padding:'12px 0',opacity:snap(f-start,10)}}>{old?'Archived':'Active'}</Box>
      })}
    </>
  );
};

const actions:WP[][]=SC.map((_,i)=>{
 const b=(c:number,k:number,x:number,y:number,wiz=false):WP=>({at:tw(i,c,k),...(wiz?wzPt:winPt)(x,y),click:true});
 const nav=(k:number)=>[b(0,k,46,550),b(0,i===10?5:4,176,169)];
 const next=(c:number,k:number)=>b(c,k,932,570,true);
 switch(i){
 case 1:return [b(0,1,46,550),b(0,4,177,169),b(2,3,1127,400),b(2,9,1002,466)];
 case 3:return [b(1,1,73,185,true),next(1,8)];
 case 4:return [b(1,1,970,292,true),b(1,5,223,406,true),next(2,9)];
 case 5:return [...nav(2),b(0,6,436,265)];
 case 6:return [b(0,6,177,245)];
 case 7:return [...nav(2),b(1,3,1127,400),b(1,6,1002,466),b(2,3,73,263,true)];
 case 8:return [b(0,0,270,490,true),next(1,6)];
 case 9:return [b(0,1,970,292,true),b(0,3,223,452,true),next(1,10)];
 case 10:return nav(2);
 case 11:return [b(0,7,177,245)];
 case 12:return [b(0,2,177,245),b(1,0,435,265)];
 default:return [];
 }
});
const Walk:React.FC<{i:number;f:number}>=({i,f})=>{
 const t=(c:number,k:number)=>tw(i,c,k);
 const bob=i>=7, a=actions[i];
 const wizard=[2,3,4,8,9].includes(i)||(i===7&&f>=a[3].at+18);
 const access=i===4||i===9;
 const place=i===6?project:i===11?subsite:i===12?origin:'Manage';
 const name=i===12?archived:phone(bob);
 const open=i===1||i===7;
 const at=(n:number)=>a[n]?.at??9999;
 const choose=at(1);
 const press=a[a.length-1]?.at??9999;
 const entry=i===8?typed('Archive',f,t(0,1),5):'';
 const focus=access?(f<at(0)?0:f<t(i===4?2:1,2)?1:3):i===8?3:i===7&&f>=t(4,2)?2:-1;
 const selected=i===8||i===7&&f>=press?2:i===3&&f>=at(0)?1:0;
 const hotAt=i===1?t(1,1):i===7?t(0,7):i===12?t(1,3):t(i===4||i===9?0:1,0);
 const q=i===5?typed(name,f,t(0,6),2):i===12?typed(name,f,t(1,0),2):'';
 const paths:WP[][]=[];
 for(const v of a){
   let path=paths[paths.length-1];
   if(!path||v.at-path[path.length-1].at>48){
     path=[{at:v.at-18,x:v.x+(v.x>940?-95:95),y:v.y-45}];
     paths.push(path);
   }
   path.push(v);
 }
 for(const path of paths){
   const last=path[path.length-1];
   path.push({at:last.at+15,x:last.x,y:last.y});
 }
 const ring=(x:number,y:number,w:number,h:number,start:number,end?:number)=><Ring {...{x,y,w,h,f,at:start,to:end}}/>;
 const result=i===5||i===10;
 const showAt=place==='Manage'?at(1):at(0);
 return <>
 {wizard?<Put p={WZ_P} f={f} at={i===7?at(3)+18:-8} bob={0} style={{boxShadow:'0 18px 60px #24365930',borderRadius:22}}>
   <Move bob={bob} access={access} choice={selected} entry={entry} target={f<choose+5?origin:bob?subsite:project} dropdown={access?snap(f-at(0),8)*(1-snap(f-choose,6)):0} focus={focus} press={snap(f-press,5)*(1-snap(f-press-6,8))}/>
   {i===2&&<>{ring(44,155,946,54,t(0,1),t(1,1))}{ring(44,233,946,54,t(1,1))}</>}
   {(i===2||i===3)&&(()=>{
     const split=i===2&&f>=t(1,1);
     const start=i===3?t(0,3):split?t(1,1):t(0,1);
     const travel=snap(f-(i===3?t(0,5):split?t(2,2):t(0,5)),25);
     const copy=split?snap(f-t(1,5),12):0;
     const badge:React.CSSProperties={position:'absolute',top:67,borderRadius:30,fontWeight:700,fontSize:23,padding:'10px 0',width:224,textAlign:'center'};
     return <Box x={70} y={350} w={880} style={{opacity:snap(f-start,12),height:144,borderRadius:24,background:'#f5f7ff',border:'2px dashed #c6d1f1',fontFamily}}>
       <Box x={46} y={20} w={224} style={{textAlign:'center',fontSize:24,fontWeight:700}}>Original project</Box>
       <Box x={610} y={20} w={224} style={{textAlign:'center',fontSize:24,fontWeight:700}}>Destination</Box>
       <Box x={288} y={87} w={297} style={{borderTop:'4px dotted #aebae1'}}><div style={{position:'absolute',right:-14,top:-21}}><Ico n="arrow" s={38} c={theme.primary}/></div></Box>
       <div style={{...badge,left:46,opacity:copy,background:'#e6dcff',color:'#603aa7'}}>Archived</div>
       <div style={{...badge,left:46+564*travel,opacity:split?travel:1,background:theme.okBg,color:theme.ok}}>{split?'New active record':'Same record'}</div>
     </Box>
   })()}
   {i===3&&<>{ring(40,25,450,40,t(0,1),t(1,0))}{ring(44,155,946,54,t(1,0),t(1,6))}</>}
   {i===7&&<>{ring(44,233,946,54,t(2,2),t(3,0))}{ring(40,403,530,31,t(3,0),t(4,0))}{ring(36,312,968,81,t(4,0))}</>}
   {i===8&&<>{ring(36,442,968,81,t(0,0),t(1,0))}{ring(862,546,132,45,t(1,0))}</>}
   {access&&<>{ring(36,245,968,87,choose+6,t(bob?1:2,0))}{ring(36,431,968,87,t(bob?1:2,0),press-14)}</>}
   {i===9&&f>=t(2,0)&&<Box x={40} y={540} w={715} style={{height:7,background:C.line,borderRadius:10}}><div style={{width:100*ramp(f,t(2,0),t(2,8))+'%',background:theme.ok,height:7,borderRadius:10}}/></Box>}
 </Put>:<Put p={WIN_P} f={f} bob={0} style={{boxShadow:'0 18px 60px #24365930',borderRadius:16}}>
  <Devices place={place} name={name} source={open} query={q} menu={open?snap(f-at(2),9):0} hot={snap(f-hotAt,12)} show={0.72+0.28*snap(f-showAt,10)}/>
  {ring(334,364,804,66,hotAt,open?at(2):hotAt+36)}
  {result&&ring(873,319,205,112,i===5?t(1,5):t(2,1))}
  {i===10&&ring(728,380,92,38,t(1,2),t(2,0))}
  {place!=='Manage'&&ring(728,378,i===12?112:90,39,i===6?t(1,4):i===11?t(1,9):t(2,4))}
  {i===12&&ring(116,68,172,35,t(0,5),t(1,0))}
 </Put>}
 {notes[i===7&&wizard?13:i].map(([c,k,icon,title,sub,ok],j)=>
   <Note key={title} at={t(c,k)} y={262+152*j} f={f} icon={icon} title={title} sub={sub} tone={ok?'ok':'grad'} hot={snap(f-t(c,k),6)*(1-snap(f-t(c,k)-8,10))}/>)}
 {paths.map((wps,k)=><Ptr key={k} wps={wps}/>)}
 </>;
};
const EndScene: React.FC<{ f: number }> = ({ f }) => {
  const e = snap(f + PRE, 14);
  const lp = pop(f + 6);
  return (
    <>
      <Confetti x={960} y={420} from={tw(13,2,12)+PRE} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 150, display: 'flex', justifyContent: 'center', transform: `scale(${lp}) rotate(${(1 - Math.min(1, lp)) * -40}deg)` }}>
        <Logo s={64} />
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 290, textAlign: 'center', background:hookGrad,margin:"0 auto",width:850,borderRadius:34,padding:"20px 0",fontSize:84, fontWeight: 800, letterSpacing: '-0.05em', color: '#fff', opacity: e, transform: `translateY(${(1 - e) * 30}px)` }}>
        Verify <span style={{color:theme.hookKey}}>every move</span>
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 470, display: 'flex', justifyContent: 'center', gap: 26 }}>
        {[['Device','device'],['Destination','project'],['Name','pencil'],['Active','check'],['Source','project'],['Archived','file']].map(([t, ic], i) => {
          const p = snap(f - [tw(13,0,5),tw(13,0,8),tw(13,1,2),tw(13,1,9),tw(13,2,4),tw(13,2,8)][i], 14);
          return <div key={t} style={{ opacity: p, transform: `translateY(${(1 - p) * 22}px)`, width: 230 }}><Card style={{ padding: '22px 10px', textAlign: 'center' }}><div style={{ display: 'flex', justifyContent: 'center' }}><IconBox size={72} tone={i === 5 ? 'ok' : 'grad'}><Ico n={ic as IconName} s={40} c={i === 5 ? theme.ok : '#fff'} w={2.2} /></IconBox></div><Txt size={31} weight={800} style={{ marginTop: 10 }}>{t}</Txt></Card></div>;
        })}
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 690, display: 'flex', justifyContent: 'center', opacity: snap(f - tw(13,2,4), 14) }}>
        <div style={{ background: theme.primary, color: '#fff', fontSize: 40, fontWeight: 800, borderRadius: 50, padding: '18px 56px', transform: `scale(${0.94 + 0.06 * pop(f - tw(13,2,4))})` }}>Check the source only if you archived</div>
      </div>
    </>
  );
};

/* ═══════════ chrome ═══════════ */
const STEPS=['Device','Options','Move','Project','Verify','Archive','Subsite','Active','Source'];
const STEP_OF=[-1,0,1,2,3,4,4,5,5,6,7,7,8,-1];
const SCENES=SC.map((_,i)=>({C:i===0?Intro:i===13?EndScene:({f}:{f:number})=><Walk i={i} f={f}/>}));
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
  [[6,1,4],[11,1,9],[12,2,4]].forEach(([i,c,k])=>out.push({at:SC[i].start+tw(i,c,k),name:'ding',vol:0.18}));
  out.push({at:SC[13].start+4,name:'chime',vol:0.22});
  return out;
})();

export const DeviceMoveV6Clip: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: theme.bg, fontFamily }}>
      <Backdrop width={LW} height={LH} />
      {SC.map((s, i) => (
        <Sequence key={s.id} from={s.start - PRE} durationInFrames={s.end - s.start + 2 * PRE} layout="none"><SceneWrap i={i} /></Sequence>
      ))}
      <Captions />
      <VoiceTrack clip="device-move-v6" items={timing.items} total={TOTAL} musicBase={0.55} sfx={sfx} />
    </AbsoluteFill>
  );
};

export const DeviceMoveV6Comp: React.FC = () => (
  <Composition id="device-move-v6" component={DeviceMoveV6Clip} width={LW} height={LH} fps={FPS} durationInFrames={TOTAL} />
);
