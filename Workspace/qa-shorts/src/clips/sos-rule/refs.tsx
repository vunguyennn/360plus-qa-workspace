import React from 'react';
import { snap, pop } from '../../anim';
import { Card, Chip, IconBox, Txt } from '../../kit/ui';
import { theme } from '../../theme';
import timing from './timing.json';
import { C, CityMap, Ico, TRIGGERS, type IconName } from './ui';

export const REFS_IDX = 3;
const sc = timing.scenes[REFS_IDX];
const cues = sc.cues.map((c) => ({ s: c.start - sc.start, d: c.dur }));
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const ramp = (f: number, a: number, b: number) => clamp01((f - a) / (b - a));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

type Kind = 'flow' | 'geofence' | 'proximity' | 'route';
type Spec = { trig: string; kind: Kind; src: { icon: IconName; label: string; badge?: string }; items: { icon: IconName; t: string }[] };
// cue 0 is the introduction; cues 1..9 follow the nine options in order
const SPECS: Spec[] = [
  { trig: '', kind: 'flow', src: { icon: 'device', label: 'Event' }, items: [] },
  { trig: 'Check-in', kind: 'flow', src: { icon: 'checkin', label: 'Registered phone', badge: 'Check-in' }, items: [{ icon: 'device', t: 'Registered smartphone' }, { icon: 'check', t: 'Send a Check-in that matches' }] },
  { trig: 'Collect', kind: 'flow', src: { icon: 'collect', label: 'Registered phone', badge: 'Collect' }, items: [{ icon: 'device', t: 'Registered smartphone' }, { icon: 'collect', t: 'Submit a matching Collect' }] },
  { trig: 'Note Submitted', kind: 'flow', src: { icon: 'note', label: 'In the project', badge: 'New Note' }, items: [{ icon: 'note', t: 'Create a new Note' }, { icon: 'check', t: 'No smartphone needed' }] },
  { trig: 'Geofence', kind: 'geofence', src: { icon: 'device', label: '' }, items: [{ icon: 'device', t: 'Registered smartphone' }, { icon: 'map', t: 'Map Elements → Geofence' }, { icon: 'pin', t: 'Phone location meets the condition' }] },
  { trig: 'Proximity', kind: 'proximity', src: { icon: 'device', label: '' }, items: [{ icon: 'device', t: 'Registered smartphone' }, { icon: 'target', t: 'Map Elements → POI' }, { icon: 'pin', t: 'Distance from the POI' }] },
  { trig: 'Route', kind: 'route', src: { icon: 'device', label: '' }, items: [{ icon: 'device', t: 'Registered smartphone' }, { icon: 'map', t: 'Map Elements → Route' }, { icon: 'pin', t: 'Location relative to the route' }] },
  { trig: 'SOS', kind: 'flow', src: { icon: 'sos', label: 'Registered phone', badge: 'SOS' }, items: [{ icon: 'device', t: 'Registered smartphone' }, { icon: 'sos', t: 'Send the SOS event' }] },
  { trig: 'Device Specific', kind: 'flow', src: { icon: 'watch', label: 'Registered phone', badge: 'Device event' }, items: [{ icon: 'device', t: 'Registered smartphone' }, { icon: 'ctrl', t: 'Pick an event it can report' }] },
  { trig: 'FEMA IPAWS', kind: 'flow', src: { icon: 'tri', label: 'Incoming', badge: 'IPAWS alert' }, items: [{ icon: 'check', t: 'App registration is optional' }, { icon: 'tri', t: 'Incoming IPAWS alert' }] },
];

const ART = { x: 96, y: 322, w: 900, h: 548 };

const TrigRow: React.FC<{ cur: string; f: number }> = ({ cur, f }) => (
  <div style={{ position: 'absolute', left: 96, right: 96, top: 222, display: 'flex', gap: 10, justifyContent: 'space-between', opacity: snap(f + 8, 12) }}>
    {TRIGGERS.map((t) => {
      const on = t === cur;
      return (
        <div key={t} style={{ height: 54, display: 'flex', alignItems: 'center', padding: '0 20px', borderRadius: 27, fontSize: 27, fontWeight: 800, letterSpacing: '-0.02em', whiteSpace: 'nowrap', background: on ? theme.primary : '#fff', color: on ? '#fff' : theme.sub, border: `2px solid ${on ? theme.primary : theme.line}`, transform: `scale(${on ? 1.06 : 1})`, boxShadow: on ? '0 10px 24px rgba(62,81,146,.35)' : 'none' }}>{t}</div>
      );
    })}
  </div>
);

const Node: React.FC<{ x: number; y: number; icon: IconName; title: string; sub?: string; tone?: 'grad' | 'ok' | 'warn' | 'soft'; e: number; hot?: boolean }> = ({ x, y, icon, title, sub, tone = 'grad', e, hot }) => (
  <div style={{ position: 'absolute', left: x - 125, top: y + (1 - e) * 26, width: 250, opacity: e, textAlign: 'center', transform: `scale(${0.94 + 0.06 * e})` }}>
    <Card style={{ padding: '22px 12px 20px', borderColor: hot ? theme.ok : theme.line, boxShadow: hot ? '0 14px 36px rgba(46,125,91,.3)' : undefined }}>
      <div style={{ display: 'flex', justifyContent: 'center' }}><IconBox size={92} tone={tone}><Ico n={icon} s={52} c={tone === 'grad' ? '#fff' : tone === 'ok' ? theme.ok : theme.warn} w={2.2} /></IconBox></div>
      <Txt size={30} weight={800} style={{ marginTop: 12 }}>{title}</Txt>
      {sub && <Txt size={24} weight={500} color={theme.sub} style={{ marginTop: 2 }}>{sub}</Txt>}
    </Card>
  </div>
);

const Flow: React.FC<{ g: number; spec: Spec; generic?: boolean }> = ({ g, spec, generic }) => {
  const e0 = snap(g - 6, 14), e1 = snap(g - 22, 14), e2 = snap(g - 38, 14);
  const p = ramp(g, 40, 100);
  const hot = p >= 1;
  const y = 170;
  return (
    <>
      <div style={{ position: 'absolute', left: 200, right: 200, top: y + 80, borderTop: `5px dotted ${theme.gradTo}`, opacity: 0.5 * e1 }} />
      {p > 0 && p < 1 && <div style={{ position: 'absolute', left: 200 + p * 500 - 14, top: y + 66, width: 28, height: 28, borderRadius: 14, background: theme.hookKey, boxShadow: '0 0 0 8px rgba(255,216,77,.35)', opacity: Math.sin(p * Math.PI) }} />}
      <Node x={140} y={y} icon={generic ? 'device' : spec.src.icon} title={generic ? 'Event' : spec.src.badge || spec.src.label} sub={generic ? 'What happened' : spec.src.label} e={e0} />
      <Node x={450} y={y} icon="rules" title="Active rule" sub="Checks the event" tone={hot ? 'ok' : 'grad'} e={e1} hot={hot} />
      <Node x={760} y={y} icon="bell" title="Alert" sub="Sent to recipients" tone="warn" e={e2} />
      {hot && !generic && <div style={{ position: 'absolute', left: 0, right: 0, top: y + 280, display: 'flex', justifyContent: 'center', transform: `scale(${pop(g - 100)})` }}><Chip text="Event matches the rule" tone="ok" size={32} /></div>}
    </>
  );
};

const route: [number, number][] = [[0.08, 0.82], [0.3, 0.62], [0.52, 0.55], [0.78, 0.3], [0.92, 0.18]];
const along = (pts: [number, number][], t: number): [number, number] => {
  const seg = pts.length - 1, k = Math.min(seg - 1, Math.floor(t * seg)), u = t * seg - k;
  return [lerp(pts[k][0], pts[k + 1][0], u), lerp(pts[k][1], pts[k + 1][1], u)];
};
const MapArt: React.FC<{ g: number; d: number; kind: Kind }> = ({ g, d, kind }) => {
  const t = ramp(g, d * 0.22, d * 0.78);
  const dev: [number, number] = kind === 'route' ? along(route, t) : kind === 'geofence' ? [lerp(0.16, 0.74, t), lerp(0.26, 0.54, t)] : [lerp(0.14, 0.52, t), lerp(0.22, 0.5, t)];
  const done = t >= 1;
  const W = ART.w, H = ART.h - 70;
  return (
    <div style={{ position: 'absolute', left: 0, top: 0, width: W, height: ART.h, borderRadius: 26, overflow: 'hidden' }}>
      <CityMap w={W} h={H} geofence={kind === 'geofence'} poi={kind === 'proximity'} route={kind === 'route' ? ramp(g, 4, d * 0.22) : 0} dev={dev} labels={false} />
      {kind === 'proximity' && (
        <svg width={W} height={H} style={{ position: 'absolute', left: 0, top: 0 }}>
          <line x1={W * dev[0]} y1={H * dev[1]} x2={W * 0.7} y2={H * 0.5} stroke="#2452d7" strokeWidth={4} strokeDasharray="4 8" strokeLinecap="round" />
        </svg>
      )}
      <div style={{ position: 'absolute', left: 20, top: 18, transform: `scale(${snap(g - 8, 14)})`, transformOrigin: '0 0' }}>
        <Chip text={kind === 'geofence' ? 'Map Elements → Geofence' : kind === 'proximity' ? 'Map Elements → POI' : 'Map Elements → Route'} tone="soft" size={28} />
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 70, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18, fontSize: 30, fontWeight: 800, color: done ? theme.ok : theme.sub, letterSpacing: '-0.02em' }}>
        <Ico n={done ? 'check' : 'device'} s={34} c={done ? theme.ok : theme.sub} w={2.6} />
        {done ? (kind === 'geofence' ? 'Phone is inside the geofence → rule matches' : kind === 'proximity' ? 'Phone is within range of the POI → rule matches' : 'Phone follows the route → rule matches') : 'Registered phone moving…'}
      </div>
    </div>
  );
};

export const Refs: React.FC<{ f: number }> = ({ f }) => {
  let ci = 0;
  cues.forEach((c, i) => { if (f >= c.s - 6) ci = i; });
  const spec = SPECS[ci];
  const g = f - cues[ci].s;
  const d = cues[ci].d;
  const art = snap(g + 6, 14);
  return (
    <>
      <TrigRow cur={spec.trig} f={f} />
      <div style={{ position: 'absolute', left: ART.x, top: ART.y, width: ART.w, height: ART.h, opacity: art, transform: `translateY(${(1 - art) * 24}px)` }}>
        <Card style={{ width: '100%', height: '100%', position: 'relative', overflow: 'hidden', borderRadius: 26 }}>
          {spec.kind === 'flow' ? <Flow g={g} spec={spec} generic={ci === 0} key={ci} /> : <MapArt g={g} d={d} kind={spec.kind} key={ci} />}
        </Card>
      </div>
      <div style={{ position: 'absolute', left: 1030, top: ART.y, width: 794, opacity: art }}>
        <Card style={{ padding: '26px 34px', minHeight: ART.h - 40 }}>
          <Txt size={40} weight={800} color={theme.primary}>{ci === 0 ? 'Pick one trigger' : `${spec.trig}: get ready`}</Txt>
          {ci === 0 && <Txt size={32} weight={600} color={theme.sub} style={{ marginTop: 18 }}>The trigger decides which event the rule watches for. Each one needs something different on your side.</Txt>}
          {spec.items.map((it, i) => {
            const e = snap(g - d * (0.14 + 0.27 * i), 14);
            return (
              <div key={it.t} style={{ display: 'flex', alignItems: 'center', gap: 22, marginTop: 24, opacity: e, transform: `translateX(${(1 - e) * 34}px)` }}>
                <IconBox size={78} tone={i === 0 ? 'grad' : 'soft'}><Ico n={it.icon} s={44} c={i === 0 ? '#fff' : theme.primary} w={2.2} /></IconBox>
                <Txt size={38} weight={800} style={{ lineHeight: 1.12 }}>{it.t}</Txt>
              </div>
            );
          })}
        </Card>
      </div>
    </>
  );
};
