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
import {Walk,taps} from './ui';
import {Person} from './Guide';
import {Ico,Logo,type IconName} from '../device-move-v6/ui';
const LW = 1920, LH = 1080, PRE = 8;
const SC = timing.scenes;
const TOTAL = timing.total;
export const BROADCAST_FRAMES = TOTAL;

/* ─── helpers ─── */
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
/* Right column explainer card */
export const Note: React.FC<{ f: number; at: number; icon: IconName; title: string; sub?: string; x?: number; y: number; w?: number; tone?: 'grad' | 'ok' | 'warn' | 'soft'; hot?: number; out?: number; compact?: boolean; tsize?: number }> = ({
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

const tw = (si: number, c: number, i: number) => SC[si].cues[c].words[i].s - SC[si].start; // local frame of a word

/* S0 intro */
const Intro: React.FC<{ f: number }> = ({ f }) => {
  const nodes: { x: number; label: string; sub: string; at: number }[] = [
    {x:330,label:'North Wing drill',sub:'Send a broadcast',at:0},
    {x:960,label:'Kelly',sub:'Open the notification',at:tw(0,0,3)},
    {x:1590,label:'Need Help',sub:'Find the request',at:tw(0,0,8)},
  ];
  const sig = ((f - tw(0, 0, 3)) / 70) % 1;
  const go = f > tw(0, 0, 3);

  return (
    <>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 150, display: 'flex', justifyContent: 'center', opacity: snap(f + PRE, 14) }}>
        <div style={{ background: hookGrad, color: '#fff', fontSize: 84, fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1.1, borderRadius: 34, padding: '26px 56px', boxShadow: '0 24px 56px rgba(22,38,63,.35)', transform: `translateY(${(1 - snap(f + PRE, 14)) * -24}px)` }}>
          Broadcast <span style={{color:theme.hookKey}}>Events</span>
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
               {i<2?<Person kelly={i===1} f={f} beat={f-n.at}/>:<div style={{transform:`scale(${1+0.06*Math.sin(f/6)})`}}><IconBox size={144} tone="warn"><Ico n="tri" s={82} c="#d64b31"/></IconBox></div>}
              </div>
              <Txt size={37} weight={800} style={{ marginTop: 16 }}>{n.label}</Txt>
              <Txt size={26} weight={500} color={theme.sub} style={{ marginTop: 4 }}>{n.sub}</Txt>
            </Card>
          </div>
        );
      })}
      <Sparkles x={960} y={560} from={tw(0,0,3)+PRE}/>
    </>
  );
};
const EndScene: React.FC<{ f: number }> = ({ f }) => {
  const e = snap(f + PRE, 14);
  const lp = pop(f + 6);
  return (
    <>
      <Confetti x={960} y={420} from={tw(22,1,10)+PRE} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 150, display: 'flex', justifyContent: 'center', transform: `scale(${lp}) rotate(${(1 - Math.min(1, lp)) * -40}deg)` }}>
        <Logo s={64} />
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 290, textAlign: 'center', background:hookGrad,margin:"0 auto",width:850,borderRadius:34,padding:"20px 0",fontSize:84, fontWeight: 800, letterSpacing: '-0.05em', color: '#fff', opacity: e, transform: `translateY(${(1 - e) * 30}px)` }}>
        Broadcast <span style={{color:theme.hookKey}}>Events</span>
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 470, display: 'flex', justifyContent: 'center', gap: 26 }}>
        {[['Find','search'],['Compose','pencil'],['Review','note'],['Deliver','mail'],['Respond','chat'],['Follow up','check']].map(([t, ic], i) => {
          const p = snap(f - [tw(22,0,0),tw(22,0,2),tw(22,0,6),tw(22,0,9),tw(22,1,1),tw(22,1,4)][i], 14);
          return <div key={t} style={{ opacity: p, transform: `translateY(${(1 - p) * 22}px)`, width: 230 }}><Card style={{ padding: '22px 10px', textAlign: 'center' }}><div style={{ display: 'flex', justifyContent: 'center' }}><IconBox size={72} tone={i === 5 ? 'ok' : 'grad'}><Ico n={ic as IconName} s={40} c={i === 5 ? theme.ok : '#fff'} w={2.2} /></IconBox></div><Txt size={31} weight={800} style={{ marginTop: 10 }}>{t}</Txt></Card></div>;
        })}
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 690, display: 'flex', justifyContent: 'center', opacity: snap(f - tw(22,1,10), 14) }}>
        <div style={{ background: theme.primary, color: '#fff', fontSize: 40, fontWeight: 800, borderRadius: 50, padding: '18px 56px', transform: `scale(${0.94 + 0.06 * pop(f - tw(22,1,10))})` }}>Check the final status in History</div>
      </div>
    </>
  );
};

/* ═══════════ chrome ═══════════ */
const STEPS=['Open','Details','Questions','Recipients','Review','Respond','Monitor','Follow-up','Close'];
const STEP_OF=[-1,0,0,1,1,1,2,2,3,3,4,4,5,5,5,5,6,7,7,8,8,8,-1];
const SCENES=SC.map((_,i)=>({C:i===0?Intro:i===22?EndScene:({f}:{f:number})=><Walk i={i} f={f}/>}));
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
  taps.forEach(at=>out.push({at,name:"click",vol:0.17}));
  [14,15,19,20].forEach(i=>out.push({at:SC[i].end-32,name:"ding",vol:0.18}));
  out.push({at:SC[22].start+4,name:'chime',vol:0.22});
  return out;
})();

export const BroadcastEventsClip: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: theme.bg, fontFamily }}>
      <Backdrop width={LW} height={LH} />
      {SC.map((s, i) => (
        <Sequence key={s.id} from={s.start - PRE} durationInFrames={s.end - s.start + 2 * PRE} layout="none"><SceneWrap i={i} /></Sequence>
      ))}
      <Captions />
      <VoiceTrack clip="broadcast-events" items={timing.items} total={TOTAL} musicBase={0.55} sfx={sfx} />
    </AbsoluteFill>
  );
};

export const BroadcastEventsComp: React.FC = () => (
  <Composition id="flow-broadcast-events" component={BroadcastEventsClip} width={LW} height={LH} fps={FPS} durationInFrames={TOTAL} />
);
