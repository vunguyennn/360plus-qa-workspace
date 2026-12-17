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
import { Refs } from './refs';
import {
  ACT_ITEMS, ActivityDrawer, AppWindow, BASE_RULES, Btn, C, CONTENT, CityMap, Chipx, EmailCard, Field, Ico, Menu, OverviewTiles, PH, Phone, PhoneCountdown,
  PhoneMap, PhoneStatus, ProjectsList, RadioRow, RulesGrid, SmsThread, Toggle, WIN, WZ, Wizard, Avatar, Logo, railY, roboto, sideItemY, type IconName,
} from './ui';

const LW = 1920, LH = 1080, PRE = 8;
const SC = timing.scenes;
const TOTAL = timing.total;
export const SOS_RULE_FRAMES = TOTAL;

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
    { x: 330, label: 'SOS sent', sub: 'From Kelly’s Smartphone', at: tw(0, 0, 14) },
    { x: 960, label: 'Active rule matches', sub: 'Device and event checked', at: tw(0, 0, 7) },
    { x: 1590, label: 'Kelly receives the alert', sub: 'Activity · Email · Text', at: tw(0, 0, 11) },
  ];
  const sig = ((f - tw(0, 0, 15)) / 70) % 1;
  const go = f > tw(0, 0, 15);
  const kelly = snap(f - tw(0, 1, 7), 14);
  return (
    <>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 150, display: 'flex', justifyContent: 'center', opacity: snap(f + PRE, 14) }}>
        <div style={{ background: hookGrad, color: '#fff', fontSize: 84, fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1.1, borderRadius: 34, padding: '26px 56px', boxShadow: '0 24px 56px rgba(22,38,63,.35)', transform: `translateY(${(1 - snap(f + PRE, 14)) * -24}px)` }}>
          Set up a <span style={{ color: theme.hookKey }}>rule</span>, receive an <span style={{ color: theme.hookKey }}>alert</span>
        </div>
      </div>
      <div style={{ position: 'absolute', left: 330, right: 330, top: 560, height: 0, borderTop: `5px dotted ${theme.gradTo}`, opacity: 0.5 * snap(f - tw(0, 0, 11), 20) }} />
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
                {i === 0 && <div style={{ width: 118, height: 170, borderRadius: 24, background: '#1c2742', padding: 8, boxSizing: 'border-box' }}><div style={{ height: '100%', borderRadius: 17, background: '#fff', display: 'grid', placeItems: 'center' }}><div style={{ background: C.red, color: '#fff', fontWeight: 700, fontSize: 24, borderRadius: 24, padding: '8px 18px', boxShadow: `0 0 0 ${10 * Math.abs(Math.sin(f / 14))}px rgba(224,57,47,.2)` }}>SOS</div></div></div>}
                {i === 1 && (
                  <div style={{ width: 330, background: '#fff', border: `2px solid ${theme.line}`, borderRadius: 16, padding: '14px 18px', fontFamily: roboto, textAlign: 'left', boxShadow: '0 4px 14px rgba(20,30,60,.12)' }}>
                    <div style={{ fontSize: 15, color: C.gray }}>Rule</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 4 }}><span style={{ fontSize: 28, fontWeight: 500 }}>SOS</span><span style={{ marginLeft: 'auto', background: C.green, color: '#fff', borderRadius: 7, padding: '4px 16px', fontSize: 17, fontWeight: 500 }}>Active</span></div>
                    <div style={{ marginTop: 12, fontSize: 16, color: C.gray }}>Trigger · SOS</div>
                    <div style={{ fontSize: 16, color: C.gray }}>Alert · Action Alert</div>
                  </div>
                )}
                {i === 2 && (
                  <div style={{ width: 330, background: '#fff', border: `2px solid ${theme.line}`, borderRadius: 16, padding: '14px 16px', fontFamily: roboto, textAlign: 'left', boxShadow: '0 4px 14px rgba(20,30,60,.12)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 19, fontWeight: 500 }}>Activity<span style={{ marginLeft: 'auto', opacity: kelly }}><Avatar s={30} /></span></div>
                    <div style={{ display: 'flex', gap: 12, marginTop: 12, alignItems: 'center', transform: `translateY(${(1 - kelly) * -10}px)`, opacity: 0.25 + 0.75 * kelly }}>
                      <div style={{ width: 42, height: 42, borderRadius: 21, background: C.red, color: '#fff', fontSize: 12, fontWeight: 700, display: 'grid', placeItems: 'center' }}>SOS</div>
                      <div><div style={{ fontSize: 17, fontWeight: 500 }}>SOS Action Alert</div><div style={{ fontSize: 13.5, color: C.gray }}>Triggered from Kelly’s Smartphone</div></div>
                    </div>
                    <div style={{ marginTop: 12, height: 8, borderRadius: 4, background: theme.line, width: '70%' }} />
                  </div>
                )}
              </div>
              <Txt size={37} weight={800} style={{ marginTop: 16 }}>{n.label}</Txt>
              <Txt size={26} weight={500} color={theme.sub} style={{ marginTop: 4 }}>{n.sub}</Txt>
            </Card>
          </div>
        );
      })}
      <Sparkles x={960} y={560} from={tw(0, 0, 15)} />
    </>
  );
};

/* S1 open project rules */
const SIDE_TOP = WIN.head;
const rulesY = sideItemY('project', 'Rules');
const S1_SCROLL = rulesY - 360;
const P1: WP[] = (() => {
  const man = winPt(46, railY(7));
  const row = winPt(CONTENT.x + 300, CONTENT.y + 4 + 66 + 38 + 28);
  const rules = winPt(WIN.rail + 100, SIDE_TOP + rulesY - S1_SCROLL);
  const plus = winPt(CONTENT.x + CONTENT.w - 16 - 16 - 22, CONTENT.y + 4 + 11 + 22);
  return [
    { at: 0, x: 1100, y: 700 }, { at: tw(1, 0, 1) + 4, x: man.x, y: man.y, click: true },
    { at: tw(1, 0, 6) + 14, x: row.x, y: row.y, click: true },
    { at: tw(1, 1, 9) + 18, x: rules.x - 40, y: rules.y - 80 }, { at: tw(1, 1, 11) + 12, x: rules.x, y: rules.y, click: true },
    { at: tw(1, 2, 2) + 6, x: plus.x, y: plus.y, click: true },
  ];
})();
const Open: React.FC<{ f: number }> = ({ f }) => {
  const ph2 = f >= tw(1, 0, 8) + 16; // overview
  const ph3 = f >= tw(1, 1, 11) + 22; // rules grid
  const scroll = interpolate(f, [tw(1, 1, 2), tw(1, 1, 8) + 20], [0, S1_SCROLL], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const swap = (a: number) => snap(f - a, 10);
  const dlg = snap(f - (tw(1, 2, 5)), 14);
  const click1 = f >= tw(1, 0, 1) + 4;
  return (
    <>
      <Put p={WIN_P} f={f}>
        <AppWindow mode={ph2 ? 'project' : 'manage'} rail={ph2 ? 1 : click1 ? 7 : 1} side={ph3 ? 'Rules' : ph2 ? 'Overview' : 'Projects'} scroll={ph2 ? scroll : 0}
          crumb={ph3 ? ['Manage', 'Projects', 'Demo Project A', 'Rules'] : ph2 ? ['Manage', 'Projects', 'Demo Project A'] : ['Manage']}>
          <div style={{ position: 'absolute', inset: 0, opacity: ph3 ? 0 : 1 - (ph2 ? swap(tw(1, 0, 8) + 16) : 0) }}><ProjectsList hot={f >= tw(1, 0, 5) ? 0 : -1} /></div>
          <div style={{ position: 'absolute', inset: 0, opacity: ph3 ? 0 : ph2 ? swap(tw(1, 0, 8) + 16) : 0 }}><OverviewTiles /></div>
          <div style={{ position: 'absolute', inset: 0, opacity: ph3 ? swap(tw(1, 1, 11) + 22) : 0 }}><RulesGrid plus={ramp(f, tw(1, 2, 2) + 6, tw(1, 2, 2) + 26)} /></div>
        </AppWindow>
      </Put>
      {dlg > 0.01 && (
        <div style={{ position: 'absolute', left: 280, top: 300, opacity: dlg, transform: `scale(${0.82 + 0.18 * dlg})`, transformOrigin: '50% 50%', zIndex: 8 }}>
          <div style={{ width: 760, height: 280, borderRadius: 14, background: '#fff', boxShadow: '0 18px 60px rgba(20,30,60,.35)', padding: '26px 34px', fontFamily: roboto, fontSize: 28, fontWeight: 500 }}>New Rule<div style={{ marginTop: 26, height: 14, width: '70%', borderRadius: 7, background: C.line }} /><div style={{ marginTop: 18, height: 14, width: '45%', borderRadius: 7, background: C.line }} /></div>
        </div>
      )}
      <Note f={f} at={tw(1, 0, 1)} icon="globe" title="Manage → Projects" sub="Pick project or subsite" y={262} out={tw(1, 1, 0)} />
      <Note f={f} at={tw(1, 1, 4)} icon="rules" title="Settings → Rules" sub="Scroll the left sidebar" y={262} />
      <Note f={f} at={tw(1, 2, 2)} icon="plus" title="New Rule" sub="Click the + button" y={414} />
      <Ptr wps={P1} />
    </>
  );
};

/* S2 details */
const dBtn = (f: number, at: number) => ramp(f, at, at + 10) * (1 - ramp(f, at + 12, at + 22));
const P2: WP[] = (() => {
  const name = wzPt(300, 126 + 80), next = wzPt(WZ.w - 30 - 40, WZ.h - 44);
  return [{ at: 10, x: 900, y: 760 }, { at: tw(2, 0, 2) + 2, x: name.x, y: name.y, click: true }, { at: tw(2, 1, 3) + 8, x: next.x, y: next.y, click: true }];
})();
const Details: React.FC<{ f: number }> = ({ f }) => {
  const val = typed('SOS', f, tw(2, 0, 9), 9);
  return (
    <>
      <Put p={WZ_P} f={f}>
        <Wizard step={1} footer={<><Btn label="Cancel" /><Btn label="Next" kind="primary" hot={dBtn(f, tw(2, 1, 3) + 8)} /></>}>
          <div style={{ fontSize: 17, color: C.gray, marginTop: 4 }}>Name your rule and add an optional description.</div>
          <div style={{ marginTop: 22 }}><Field label="Name*" value={val} focus={f >= tw(2, 0, 2) + 2} caret={val.length > 0 && val.length < 4 || (f % 30 < 15 && f > tw(2, 0, 2))} ph="Name*" /></div>
          <div style={{ marginTop: 28 }}><Field label="Description" h={170} ph="Description" style={{ alignItems: 'flex-start', paddingTop: 20 }} /></div>
        </Wizard>
      </Put>
      <Note f={f} at={tw(2, 0, 3)} icon="rules" title="Name" sub="We’ll call this rule SOS" y={300} hot={ramp(f, tw(2, 0, 9), tw(2, 0, 9) + 10)} />
      <Note f={f} at={tw(2, 1, 0)} icon="note" title="Description" sub="Optional · leave it blank" y={452} tone="soft" />
      <Ptr wps={P2} />
    </>
  );
};

/* S3 trigger */
const TR = { sosRadio: [0, 0] as [number, number] };
const radioX = (idx: number) => {
  // approximate x centre of radio i inside wizard body (body is 932 wide)
  const widths = [96, 82, 148, 100, 104, 74, 62, 130, 104];
  const total = widths.reduce((a, b) => a + b, 0) + 9 * 28;
  const gap = (972 - total) / 8;
  let x = 0;
  for (let i = 0; i < idx; i++) x += widths[i] + 28 + gap;
  return 34 + x + 10;
};
const P3: WP[] = (() => {
  const sos = wzPt(radioX(6), 126 + 60);
  const dev = wzPt(34 + 200, 126 + 100 + 64 + 30);
  const kelly = wzPt(34 + 150, 126 + 100 + 64 + 62 + 4 + 40 + 40 + 23);
  const all = wzPt(34 + 150, 126 + 100 + 64 + 62 + 4 + 6 + 20);
  const cond = wzPt(34 + 700, 126 + 100 + 64 + 30);
  const sosChk = wzPt(34 + 560, 126 + 100 + 64 + 62 + 4 + 6 + 46 + 40 + 46 + 23);
  const next = wzPt(WZ.w - 30 - 40, WZ.h - 44);
  return [
    { at: tw(4, 1, 0), x: 1000, y: 700 }, { at: tw(4, 1, 4) + 2, x: sos.x, y: sos.y, click: true },
    { at: tw(4, 2, 1) + 6, x: dev.x, y: dev.y, click: true }, { at: tw(4, 2, 12) + 8, x: kelly.x, y: kelly.y, click: true },
    { at: tw(4, 3, 1) + 4, x: all.x, y: all.y },
    { at: tw(4, 4, 1) + 20, x: cond.x, y: cond.y, click: true }, { at: tw(4, 4, 4) + 14, x: sosChk.x, y: sosChk.y, click: true },
    { at: tw(4, 4, 8) + 6, x: next.x, y: next.y, click: true },
  ];
})();
const Trigger: React.FC<{ f: number }> = ({ f }) => {
  const picked = f >= tw(4, 1, 4) + 2;
  const sweep = ramp(f, tw(4, 0, 10), tw(4, 0, 13) + 20) * 9;
  const sel = picked ? 'SOS' : '';
  const devOpen = f >= tw(4, 2, 1) + 6 && f < tw(4, 2, 12) + 14;
  const allOpen = f >= tw(4, 3, 0) && f < tw(4, 3, 15) + 10;
  const kellyChosen = f >= tw(4, 2, 12) + 8;
  const condOpen = f >= tw(4, 4, 1) + 20 && f < tw(4, 4, 6) + 14;
  const sosChecked = f >= tw(4, 4, 4) + 14;
  const panel = snap(f - (tw(4, 1, 4) + 8), 14);
  return (
    <>
      <Put p={WZ_P} f={f}>
        <Wizard step={2} footer={<><Btn label="Cancel" /><Btn label="Back" /><Btn label="Next" kind={sosChecked ? 'primary' : 'disabled'} hot={dBtn(f, tw(4, 4, 8) + 6)} /></>}>
          <div style={{ fontSize: 17, color: C.gray, marginTop: 4 }}>Choose a trigger, then further define it with the options below. <Ico n="help" s={18} c={C.gray} /></div>
          <div style={{ marginTop: 22, position: 'relative' }}>
            <RadioRow sel={sel} />
            {!picked && <div style={{ position: 'absolute', left: 0, right: 0, top: -6, height: 40, pointerEvents: 'none' }}>{/* sweep highlight */}
              <div style={{ position: 'absolute', left: radioX(Math.min(8, Math.floor(sweep))) - 14, top: 0, width: 140, height: 40, borderRadius: 20, background: 'rgba(36,82,215,.1)', border: `2px solid rgba(36,82,215,.35)`, opacity: sweep > 0 && sweep < 9.5 ? 1 : 0 }} />
            </div>}
          </div>
          <div style={{ marginTop: 36, border: `1.5px solid ${C.line}`, borderRadius: 8, padding: '18px 22px', height: 188, opacity: panel, transform: `translateY(${(1 - panel) * 16}px)`, position: 'relative' }}>
            <div style={{ fontSize: 17, color: C.gray }}>Trigger Details</div>
            <div style={{ display: 'flex', gap: 24, marginTop: 24 }}>
              <Field label="When These Devices*" value={kellyChosen ? 'Kelly’s Smartphone' : ''} ph="When These Devices*" w={500} dd focus={devOpen || allOpen} />
              <Field label="Meet These Conditions" value={sosChecked ? 'SOS' : ''} ph="Meet These Conditions" w={380} dd focus={condOpen} />
            </div>
          </div>
          {(devOpen || allOpen) && (
            <Menu w={500} style={{ left: 22, top: 126 + 100 + 64 + 62 - 112 + 6 }} items={[
              { t: 'All devices in Demo Project A', k: 'item', on: allOpen },
              { t: 'Individual Devices', k: 'head' },
              { t: 'Kelly’s Smartphone', k: 'item', on: devOpen && f >= tw(4, 2, 11) },
            ]} />
          )}
          {condOpen && (
            <Menu w={440} style={{ left: 546, top: 126 + 100 + 64 + 62 - 112 + 6 }} items={[
              { t: 'Select All', k: 'check' }, { t: 'Individual Conditions', k: 'head' },
              { t: 'SOS', k: 'check', checked: sosChecked, on: true }, { t: 'SOS Duress', k: 'check' }, { t: 'SOS Cancelled', k: 'check' }, { t: 'SOS Fall Detection (Apple Watch Only)', k: 'check' },
            ]} />
          )}
        </Wizard>
      </Put>
      <Note f={f} at={tw(4, 0, 10)} icon="rules" title="Nine trigger options" sub="Check-in … FEMA IPAWS" y={262} out={tw(4, 1, 4)} />
      <Note f={f} at={tw(4, 1, 4) + 4} icon="sos" title="Trigger: SOS" sub="Selected for this example" y={262} tone="warn" />
      <Note f={f} at={tw(4, 2, 8)} icon="device" title="One device" sub="Under Individual Devices" y={414} hot={ramp(f, tw(4, 2, 12), tw(4, 2, 12) + 12)} />
      <Note f={f} at={tw(4, 3, 8)} icon="project" title="All devices" sub="Whole project or subsite" y={566} tone="soft" hot={ramp(f, tw(4, 3, 8), tw(4, 3, 8) + 12)} />
      <Ptr wps={P3} />
    </>
  );
};

/* S4 alert */
const P4: WP[] = (() => {
  const at = wzPt(34 + 150, 126 + 44 + 31);
  const info = wzPt(34 + 100, 126 + 44 + 62 + 4 + 46 + 24);
  const act = wzPt(34 + 100, 288);
  const live = wzPt(34 + 150, 126 + 128 + 31);
  const next = wzPt(WZ.w - 30 - 40, WZ.h - 44);
  return [
    { at: tw(5, 1, 0), x: 1000, y: 720 }, { at: tw(5, 1, 3) + 4, x: at.x, y: at.y, click: true },
    { at: tw(5, 2, 4) + 10, x: act.x, y: act.y, click: true },
    { at: tw(5, 3, 4) + 4, x: live.x, y: live.y, click: true },
    { at: tw(5, 4, 6) + 6, x: next.x, y: next.y, click: true },
  ];
})();
const AlertStep: React.FC<{ f: number }> = ({ f }) => {
  const menuOpen = f >= tw(5, 1, 3) + 6 && f < tw(5, 2, 4) + 16;
  const picked = f >= tw(5, 2, 4) + 12;
  const liveSet = f >= tw(5, 3, 4) + 10;
  const sweepInfo = f >= tw(5, 1, 7) && f < tw(5, 1, 12);
  const sweepAct = f >= tw(5, 1, 13) && f < tw(5, 2, 4) + 6;
  return (
    <>
      <Put p={WZ_P} f={f}>
        <Wizard step={3} footer={<><Btn label="Cancel" /><Btn label="Back" /><Btn label="Next" kind={liveSet ? 'primary' : 'disabled'} hot={dBtn(f, tw(5, 4, 6) + 6)} /></>}>
          <div style={{ fontSize: 17, color: C.gray, marginTop: 4 }}>Choose an alert type, then further define it with the options below. <Ico n="help" s={18} c={C.gray} /></div>
          <div style={{ display: 'flex', gap: 20, marginTop: 20, position: 'relative' }}>
            <Field label="Alert Type*" value={picked ? 'Action Alert' : ''} ph="Alert Type*" w={310} dd focus={menuOpen} />
            <Field label="Alert Assignee" ph="Alert Assignee" w={310} />
            <Field label="Task List" value="None" w={310} dd />
          </div>
          <div style={{ display: 'flex', gap: 20, marginTop: 22 }}>
            <Field label="Include Live Link" value={liveSet ? 'Collect and Map Live Link' : ''} ph="Include Live Link" w={310} dd focus={f >= tw(5, 3, 4) + 4 && !liveSet} />
            <Field label="Live Link Viewing Permissions*" value={liveSet ? 'Anyone' : ''} ph="Live Link Viewing Permissions*" w={310} dd />
            <Field label="Audio Notification" ph="Audio Notification" w={310} dd />
          </div>
          <div style={{ marginTop: 26, display: 'grid', gap: 14 }}><Toggle label="Flash While Unassigned" /><Toggle label="Repeat Audio Notification" /></div>
          <div style={{ marginTop: 18, fontSize: 17, color: C.gray }}>Advanced (optional): ⌄</div>
          {menuOpen && <Menu w={310} style={{ left: 0, top: 20 + 62 + 4 }} items={[{ t: 'Info Alert', on: sweepInfo }, { t: 'Action Alert', on: sweepAct }]} />}
        </Wizard>
      </Put>
      {/* explainer: event → rule → alert chain, then Info/Action cards */}
      {f < tw(5, 1, 0) + 40 && (
        <>
          <Note f={f} at={tw(5, 0, 3)} icon="sos" title="Event matches" sub="An SOS event arrives" y={262} out={tw(5, 1, 0) + 20} />
          <Note f={f} at={tw(5, 0, 6)} icon="rules" title="Active rule" sub="The rule is switched on" y={414} out={tw(5, 1, 0) + 20} />
          <Note f={f} at={tw(5, 0, 11)} icon="bell" title="Alert is sent" sub="Type set in this step" y={566} tone="warn" out={tw(5, 1, 0) + 20} />
        </>
      )}
      <Note f={f} at={tw(5, 1, 7)} icon="help" title="Info Alert" sub="Share information" y={262} tone="soft" hot={sweepInfo ? 1 : 0} />
      <Note f={f} at={tw(5, 1, 13)} icon="tri" title="Action Alert" sub="Someone follows up" y={414} tone="warn" hot={sweepAct || picked ? 1 : 0} />
      <Note f={f} at={tw(5, 3, 5)} icon="pin" title="Live Link" sub="Collect and Map Live Link" y={566} tone="ok" />
      <Ptr wps={P4} />
    </>
  );
};

/* S5 recipients */
const P5: WP[] = (() => {
  const user = wzPt(34 + 780, 126 + 31), item = wzPt(34 + 780, 126 + 31 + 62 + 40);
  const mail = wzPt(34 + 460, 126 + 31), mob = wzPt(34 + 150, 126 + 31);
  return [
    { at: 6, x: 1000, y: 700 }, { at: tw(6, 0, 2) + 4, x: user.x, y: user.y, click: true }, { at: tw(6, 0, 7) + 6, x: item.x, y: item.y, click: true },
    { at: tw(6, 1, 2) + 6, x: mail.x, y: mail.y, click: true }, { at: tw(6, 1, 6) - 2, x: mob.x, y: mob.y, click: true },
  ];
})();
const Recipients: React.FC<{ f: number }> = ({ f }) => {
  const q = typed('Kelly', f, tw(6, 0, 4) - 2, 5);
  const userOn = f >= tw(6, 0, 7) + 6;
  const email = typed('kelly@example.com', f, tw(6, 1, 3) + 2, 2);
  const emailOn = f >= tw(6, 1, 5) - 8;
  const mobT = typed('(212) 555-0142', f, tw(6, 1, 6) + 2, 3);
  const mobOn = f >= tw(6, 1, 7) + 6;
  const searchOpen = f >= tw(6, 0, 4) && !userOn;
  const chips = [userOn && 'Kelly', emailOn && 'kelly@example.com', mobOn && '+1 (212) 555-0142'].filter(Boolean) as string[];
  const all = snap(f - tw(6, 2, 4), 12);
  return (
    <>
      <Put p={WZ_P} f={f}>
        <Wizard step={4} footer={<><Btn label="Cancel" /><Btn label="Back" /><Btn label="Save but Don’t Activate" kind="outline" /><Btn label="Save and Activate" kind="primary" /></>}>
          <div style={{ display: 'flex', gap: 20, marginTop: 6, position: 'relative' }}>
            <Field label="Mobile Number" value={f >= tw(6, 1, 6) - 2 && !mobOn ? `+1  ${mobT}` : ''} ph="+1  ▾" w={310} focus={f >= tw(6, 1, 6) - 2 && !mobOn} />
            <Field label="Email Address" value={email.length && !emailOn ? email : ''} ph="Email Address" w={310} focus={f >= tw(6, 1, 2) + 6 && !emailOn} />
            <Field label="User or AD Group" value={q && !userOn ? q : ''} ph="User or AD Group" w={310} focus={f >= tw(6, 0, 2) + 4 && !userOn} />
            {searchOpen && q.length >= 2 && <Menu w={310} style={{ left: 660, top: 68 }} items={[{ t: 'Kelly', k: 'user', on: f >= tw(6, 0, 7) }]} />}
          </div>
          <div style={{ marginTop: 26, position: 'relative' }}>
            <div style={{ border: `1.5px solid ${all > 0 ? theme.gradTo : '#b6bdca'}`, borderRadius: 6, height: 98, padding: '28px 18px 0', display: 'flex', gap: 12, boxShadow: all > 0 ? '0 0 0 5px rgba(96,118,194,.25)' : 'none' }}>
              {chips.map((c) => <Chipx key={c} t={c} />)}
            </div>
            <div style={{ position: 'absolute', left: 12, top: -11, padding: '0 5px', background: '#fff', fontSize: 13.5, color: C.gray }}>Recipients</div>
            <div style={{ fontSize: 13.5, color: C.gray, margin: '6px 0 0 4px' }}>Msg&Data rates may apply.</div>
          </div>
          <div style={{ display: 'flex', gap: 20, marginTop: 14 }}>
            <Field label="Recipients by Security Role" ph="Recipients by Security Role" w={470} />
            <Field label="Security Roles Alerted by" value="Email, SMS, Activity & Push Notifications" w={482} dd />
          </div>
        </Wizard>
      </Put>
      <Note f={f} at={tw(6, 0, 7) + 6} icon="user" title="Kelly" sub="Selected user" y={262} />
      <Note f={f} at={tw(6, 1, 5) - 8} icon="mail" title="kelly@example.com" sub="Email address" y={414} tone="soft" />
      <Note f={f} at={tw(6, 1, 7) + 6} icon="chat" title="+1 (212) 555-0142" sub="Mobile number" y={566} tone="soft" />
      {/* channels */}
      {[['Activity', 'bell', 7], ['Email', 'mail', 9], ['Text', 'chat', 12]].map(([t, ic, wi], i) => {
        const e = snap(f - tw(6, 3, wi as number), 14);
        return (
          <div key={t as string} style={{ position: 'absolute', left: 1290 + i * 190, top: 716, width: 170, opacity: e, transform: `translateY(${(1 - e) * 24}px)` }}>
            <Card style={{ padding: '16px 0', textAlign: 'center' }}><div style={{ display: 'flex', justifyContent: 'center' }}><IconBox size={60} tone="ok"><Ico n={ic as IconName} s={32} c={theme.ok} w={2.2} /></IconBox></div><Txt size={30} weight={800} style={{ marginTop: 8 }}>{t as string}</Txt></Card>
          </div>
        );
      })}
      <Ptr wps={P5} />
    </>
  );
};

/* S6 save + activate */
const P6: WP[] = (() => {
  const act = wzPt(WZ.w - 30 - 95, WZ.h - 44), save = wzPt(WZ.w - 30 - 190 - 10 - 118, WZ.h - 44);
  return [{ at: 6, x: 1000, y: 720 }, { at: tw(7, 0, 5) + 18, x: act.x, y: act.y, click: true }];
})();
const Activate: React.FC<{ f: number }> = ({ f }) => {
  const clickAt = tw(7, 0, 5) + 18;
  const closed = f >= clickAt + 10;
  const rowIn = snap(f - (clickAt + 22), 18);
  const hot = ramp(f, tw(7, 0, 13) - 8, tw(7, 0, 13) + 6);
  const dlg = 1 - snap(f - clickAt - 6, 10);
  return (
    <>
      {closed && (
        <Put p={{ ...WIN_P, s: 0.98 }} f={f} at={clickAt + 6}>
          <AppWindow mode="project" rail={1} side="Rules" scroll={S1_SCROLL} crumb={['Manage', 'Projects', 'Demo Project A', 'Rules']}>
            <RulesGrid sos={{ name: 'SOS', status: 'Active', created: '2026-12-17', trigger: 'SOS', type: 'Smartphone' }} sosIn={rowIn} hotSos={hot > 0.5 ? 1 : 0} />
          </AppWindow>
        </Put>
      )}
      {!closed && (
        <div style={{ opacity: dlg }}>
          <Put p={WZ_P} f={f}>
            <Wizard step={4} footer={<><Btn label="Cancel" /><Btn label="Back" /><Btn label="Save but Don’t Activate" kind="outline" /><Btn label="Save and Activate" kind="primary" hot={dBtn(f, clickAt)} /></>}>
              <div style={{ display: 'flex', gap: 20, marginTop: 6 }}>
                <Field label="Mobile Number" ph="+1  ▾" w={310} /><Field label="Email Address" ph="Email Address" w={310} /><Field label="User or AD Group" ph="User or AD Group" w={310} />
              </div>
              <div style={{ marginTop: 26, position: 'relative' }}>
                <div style={{ border: `1.5px solid ${theme.gradTo}`, borderRadius: 6, height: 98, padding: '28px 18px 0', display: 'flex', gap: 12, boxShadow: `0 0 0 ${5 * ramp(f, 2, 12)}px rgba(96,118,194,.25)` }}>
                  <Chipx t="Kelly" /><Chipx t="kelly@example.com" /><Chipx t="+1 (212) 555-0142" />
                </div>
                <div style={{ position: 'absolute', left: 12, top: -11, padding: '0 5px', background: '#fff', fontSize: 13.5, color: C.gray }}>Recipients</div>
              </div>
              <div style={{ display: 'flex', gap: 20, marginTop: 36 }}>
                <Field label="Recipients by Security Role" ph="Recipients by Security Role" w={470} /><Field label="Security Roles Alerted by" value="Email, SMS, Activity & Push Notifications" w={482} dd />
              </div>
            </Wizard>
          </Put>
        </div>
      )}
      <Note f={f} at={tw(7, 0, 5)} icon="check" title="Save and Activate" sub="The rule becomes Active" y={262} tone="ok" hot={ramp(f, tw(7, 0, 13), tw(7, 0, 13) + 10)} />
      <Note f={f} at={tw(7, 1, 2)} icon="rules" title="Save but Don’t Activate" tsize={31} sub="Inactive until turned on" y={414} tone="warn" hot={ramp(f, tw(7, 1, 8), tw(7, 1, 8) + 10)} />
      <Ptr wps={P6} />
    </>
  );
};

/* S7 phone */
const PHONE_P = { x: 470, y: 218, s: 0.97 };
const phPt = stageOf(PHONE_P.x, PHONE_P.y, PHONE_P.s);
const P7: WP[] = (() => {
  const map = phPt(PH.w * 0.37, PH.h - 31), sos = phPt(PH.w - 52 - 11, PH.h - 62 - 28 - 11);
  return [{ at: 10, x: 1000, y: 800 }, { at: tw(8, 0, 3) + 6, x: map.x, y: map.y, click: true }, { at: tw(8, 0, 9) + 8, x: sos.x, y: sos.y, click: true }];
})();
const PhoneScene: React.FC<{ f: number }> = ({ f }) => {
  const tapAt = tw(8, 0, 9) + 8;
  const cdStart = tw(8, 1, 0) - 18;
  const statusAt = tw(8, 1, 4) + 8;
  const initAt = tw(8, 2, 8) + 10;
  const stage = f < tapAt + 16 ? 'map' : f < statusAt ? 'count' : f < initAt ? 'check' : 'done';
  const num = f < cdStart + 34 ? 3 : f < cdStart + 62 ? 2 : 1;
  const e = snap(f, 16);
  const steps = [['Open the Map tab', 'map', tw(8, 0, 3)], ['Tap SOS', 'sos', tapAt], ['Countdown', 'tri', cdStart], ['Checking SOS status', 'search', statusAt], ['SOS initiated', 'check', initAt]];
  const screen = (big: boolean) => (
    <>
      {stage === 'map' && <PhoneMap pulse={((f / 50) % 1)} sosHot={ramp(f, tapAt - 6, tapAt + 10)} />}
      {stage === 'count' && <PhoneCountdown n={num} />}
      {(stage === 'check' || stage === 'done') && <PhoneStatus initiated={stage === 'done'} pulse={(f / 50) % 1} />}
    </>
  );
  return (
    <>
      <Put p={PHONE_P} f={f} bob={3}><Phone bg={stage === 'count' ? '#e03c31' : '#fff'}>{screen(false)}</Phone></Put>
      {/* progress list */}
      {steps.map(([t, ic, at], i) => {
        const on = f >= (at as number);
        const cur = on && (i === steps.length - 1 || f < (steps[i + 1][2] as number));
        const e2 = snap(f - 10 - i * 5, 14);
        return (
          <div key={t as string} style={{ position: 'absolute', left: 96, top: 270 + i * 118, width: 340, opacity: e2, transform: `translateX(${(1 - e2) * -30}px)` }}>
            <Card style={{ padding: '16px 18px', display: 'flex', alignItems: 'center', gap: 14, borderColor: cur ? theme.primary : theme.line, background: on ? '#fff' : '#f6f3ec' }}>
              <IconBox size={54} tone={on ? (i === 4 ? 'ok' : 'grad') : 'soft'}><Ico n={on && i !== 4 ? 'check' : (ic as IconName)} s={28} c={on ? (i === 4 ? theme.ok : '#fff') : theme.sub} w={2.4} /></IconBox>
              <Txt size={27} weight={on ? 800 : 600} color={on ? theme.ink : theme.sub}>{t as string}</Txt>
            </Card>
          </div>
        );
      })}
      {/* lens: enlarged key state */}
      <Lens f={f} stage={stage} num={num} tapAt={tapAt} statusAt={statusAt} initAt={initAt} />
      <Ptr wps={P7} />
    </>
  );
};
const Lens: React.FC<{ f: number; stage: string; num: number; tapAt: number; statusAt: number; initAt: number }> = ({ f, stage, num, tapAt, statusAt, initAt }) => {
  const e = snap(f - tw(8, 0, 6), 16);
  const L = { x: 930, y: 330, w: 800, h: 430 };
  const red = stage === 'count';
  return (
    <div style={{ position: 'absolute', left: L.x, top: L.y, width: L.w, height: L.h, opacity: e, transform: `translateX(${(1 - e) * 40}px)` }}>
      <Card style={{ width: '100%', height: '100%', overflow: 'hidden', position: 'relative', borderColor: red ? C.red : theme.line, background: red ? '#e03c31' : '#fff' }}>
        {stage === 'map' && (
          <div style={{ padding: 36, display: 'flex', alignItems: 'center', gap: 36, height: '100%', boxSizing: 'border-box' }}>
            <div style={{ fontFamily: roboto, display: 'flex', gap: 14, alignItems: 'center' }}>
              <div style={{ fontSize: 26, fontWeight: 500, color: C.blue, border: `3px solid ${C.blue}`, borderRadius: 40, padding: '14px 26px' }}>Check-in</div>
              <div style={{ fontSize: 26, fontWeight: 500, color: C.red, border: `3px solid ${C.red}`, borderRadius: 40, padding: '14px 26px', whiteSpace: 'nowrap' }}>Timed SOS</div>
              <div style={{ fontSize: 34, fontWeight: 700, color: '#fff', background: C.red, borderRadius: 44, padding: '18px 50px', boxShadow: `0 0 0 ${ramp(f, tapAt - 6, tapAt + 14) * 24}px rgba(224,57,47,.22)` }}>SOS</div>
            </div>
          </div>
        )}
        {stage === 'count' && (
          <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#fff', fontFamily: roboto }}>
            <div style={{ fontSize: 34, fontWeight: 500 }}>Contacting emergency services in</div>
            <div style={{ marginTop: 20, width: 230, height: 230, borderRadius: '50%', background: 'rgba(255,255,255,.2)', display: 'grid', placeItems: 'center' }}>
              <div style={{ width: 160, height: 160, borderRadius: '50%', background: '#fbe3e1', color: '#e03c31', fontSize: 110, fontWeight: 700, display: 'grid', placeItems: 'center' }}>{num}</div>
            </div>
          </div>
        )}
        {(stage === 'check' || stage === 'done') && (
          <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: roboto, gap: 26 }}>
            <div style={{ fontSize: 40, fontWeight: 500, color: stage === 'done' ? C.red : C.ink }}>{stage === 'done' ? 'SOS has been INITIATED' : 'Checking SOS Status…'}</div>
            {stage === 'check' && <div style={{ width: 460, height: 10, borderRadius: 5, background: '#f6b9b4', overflow: 'hidden' }}><div style={{ width: '38%', height: '100%', background: C.red, marginLeft: `${((f * 3) % 140) - 38}%` }} /></div>}
            {stage === 'done' && <div style={{ width: 96, height: 96, borderRadius: '50%', background: theme.okBg, display: 'grid', placeItems: 'center', transform: `scale(${pop(f - initAt)})` }}><Ico n="check" s={58} c={theme.ok} w={2.8} /></div>}
          </div>
        )}
      </Card>
    </div>
  );
};

/* S8 match */
const Match: React.FC<{ f: number }> = ({ f }) => {
  const nodes = [
    { x: 190, t: 'Phone', sub: 'Kelly’s Smartphone', ic: 'device' as IconName, at: 8 },
    { x: 590, t: 'Active rule', sub: 'SOS', ic: 'rules' as IconName, at: tw(9, 0, 1) },
    { x: 990, t: 'Action Alert', sub: 'Chosen in Step three', ic: 'tri' as IconName, at: tw(9, 1, 7) },
    { x: 1390, t: 'Kelly’s Activity', sub: 'New notification', ic: 'bell' as IconName, at: tw(9, 2, 0) },
  ];
  const checks = [['Device', 'Kelly’s Smartphone', tw(9, 0, 5)], ['Event', 'SOS', tw(9, 0, 8)]];
  const matched = snap(f - tw(9, 1, 1), 14);
  return (
    <>
      {nodes.slice(0, -1).map((n, i) => {
        const a = nodes[i + 1].at;
        const prog = ramp(f, a - 18, a + 4);
        return <div key={i} style={{ position: 'absolute', left: n.x + 340, top: 560, width: 60, height: 0, borderTop: `5px dotted ${theme.gradTo}`, transformOrigin: '0 0', opacity: prog, zIndex: 0 }} />;
      })}
      {nodes.map((n, i) => {
        const e = snap(f - n.at, 16);
        return (
          <div key={n.t} style={{ position: 'absolute', left: n.x, top: 330 + (1 - e) * 36, width: 340, opacity: e, transform: `scale(${0.95 + 0.05 * e})` }}>
            <Card style={{ padding: '26px 22px', textAlign: 'center', borderColor: i === 1 && matched > 0.5 ? theme.ok : theme.line, boxShadow: i === 1 && matched > 0.5 ? '0 14px 36px rgba(46,125,91,.28)' : undefined }}>
              <div style={{ display: 'flex', justifyContent: 'center' }}><IconBox size={96} tone={i === 1 && matched > 0.5 ? 'ok' : 'grad'}><Ico n={n.ic} s={54} c={i === 1 && matched > 0.5 ? theme.ok : '#fff'} w={2.2} /></IconBox></div>
              <Txt size={38} weight={800} style={{ marginTop: 16 }}>{n.t}</Txt>
              <Txt size={27} weight={500} color={theme.sub} style={{ marginTop: 4 }}>{n.sub}</Txt>
              {i === 1 && checks.map(([k, v, at], j) => {
                const ce = snap(f - (at as number), 12);
                return (
                  <div key={k as string} style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: j === 0 ? 20 : 8, padding: '8px 12px', borderRadius: 14, background: theme.okBg, opacity: ce, transform: `scale(${0.94 + 0.06 * ce})`, textAlign: 'left' }}>
                    <Ico n="check" s={26} c={theme.ok} w={3} /><Txt size={24} weight={700} color={theme.ok}>{k as string}: {v as string}</Txt>
                  </div>
                );
              })}
            </Card>
          </div>
        );
      })}
      {/* travelling pulses */}
      {[0, 1, 2].map((i) => {
        const a = nodes[i + 1].at - 22;
        const p = ramp(f, a, a + 22);
        return p > 0 && p < 1 ? <div key={i} style={{ position: 'absolute', left: nodes[i].x + 340 + p * 60 - 14, top: 548, width: 28, height: 28, borderRadius: 14, background: theme.hookKey, boxShadow: '0 0 0 8px rgba(255,216,77,.35)', zIndex: 3 }} /> : null;
      })}
      <div style={{ position: 'absolute', left: 590, top: 800, width: 340, display: 'flex', justifyContent: 'center', opacity: matched }}><Chip text="Match" tone="ok" size={34} /></div>
      <Sparkles x={1560} y={450} from={tw(9, 2, 5)} />
    </>
  );
};

/* S9 activity */
const bell = winPt(WIN.w - 20 - 32 - 16, 28);
const P9: WP[] = [{ at: 6, x: 1000, y: 800 }, { at: tw(10, 0, 2) + 10, x: winPt(WIN.w - 98, 28).x, y: winPt(WIN.w - 98, 28).y, click: true }];
const ActivityScene: React.FC<{ f: number }> = ({ f }) => {
  const open = snap(f - (tw(10, 0, 2) + 14), 16);
  const hot = ramp(f, tw(10, 0, 7), tw(10, 0, 7) + 10);
  const dev = ramp(f, tw(10, 1, 3), tw(10, 1, 4) + 8);
  const p = { ...WIN_P, s: 0.98 };
  return (
    <>
      <Put p={p} f={f}>
        <AppWindow mode="project" rail={1} side="Rules" scroll={S1_SCROLL} crumb={['Manage', 'Projects', 'Demo Project A', 'Rules']}
          drawer={<div style={{ position: 'absolute', right: 0, top: WIN.head, transform: `translateX(${(1 - open) * 380}px)` }}><ActivityDrawer h={WIN.h - WIN.head} hot={hot > 0.5 ? 1 : 0} /></div>}>
          <RulesGrid sos={{ name: 'SOS', status: 'Active', created: '2026-12-17', trigger: 'SOS', type: 'Smartphone' }} />
        </AppWindow>
      </Put>
      {/* enlarged notification */}
      {(() => {
        const e = snap(f - tw(10, 0, 8), 16);
        return (
          <div style={{ position: 'absolute', left: 1290, top: 262, width: 530, opacity: e, transform: `translateX(${(1 - e) * 40}px)` }}>
            <Card style={{ padding: 26, fontFamily: roboto }}>
              <div style={{ display: 'flex', gap: 18, alignItems: 'flex-start' }}>
                <div style={{ width: 72, height: 72, borderRadius: '50%', background: C.red, color: '#fff', fontWeight: 700, fontSize: 21, display: 'grid', placeItems: 'center', flexShrink: 0 }}>SOS</div>
                <div>
                  <div style={{ fontSize: 34, fontWeight: 700 }}>SOS Action Alert</div>
                  <div style={{ fontSize: 26, color: C.gray, marginTop: 6, lineHeight: 1.3 }}>SOS alert triggered from <span style={{ color: C.ink, fontWeight: 700, background: dev ? 'rgba(96,118,194,.25)' : 'transparent', borderRadius: 6, padding: '0 6px', boxShadow: dev ? `0 0 0 3px ${theme.gradTo}` : 'none' }}>Kelly’s Smartphone</span></div>
                </div>
              </div>
            </Card>
          </div>
        );
      })()}
      <Note f={f} at={tw(10, 2, 3)} icon="mail" title="Email" sub="Next: check the email" y={466} tone="soft" />
      <Note f={f} at={tw(10, 2, 5)} icon="chat" title="Text" sub="Then the text message" y={618} tone="soft" />
      <Ptr wps={P9} />
    </>
  );
};

/* S10 email */
const EmailScene: React.FC<{ f: number }> = ({ f }) => {
  const hs = ramp(f, tw(11, 0, 5), tw(11, 0, 7)) * (1 - ramp(f, tw(11, 0, 8), tw(11, 0, 9)) * 0.0);
  const hd = ramp(f, tw(11, 0, 9), tw(11, 0, 10));
  const hb = ramp(f, tw(11, 1, 5), tw(11, 1, 6) + 8) * (0.6 + 0.4 * Math.abs(Math.sin(f / 10)));
  return (
    <>
      <Put p={{ x: 530, y: 236, s: 1.08 }} f={f}><EmailCard w={860} hotSubject={hs} hotDevice={hd} hotBtn={hb} /></Put>
      <Note f={f} at={tw(11, 0, 6)} icon="mail" title="Subject" sub="SOS Action Alert" x={64} y={300} w={400} compact />
      <Note f={f} at={tw(11, 0, 9)} icon="device" title="Device name" sub="Kelly’s Smartphone" x={64} y={414} w={400} compact tone="soft" />
      <Note f={f} at={tw(11, 1, 5)} icon="arrow" title="Open 360° Plus" sub="Button in the email" x={1500} y={700} w={380} compact tone="warn" />
    </>
  );
};

/* S11 text message */
const SmsScene: React.FC<{ f: number }> = ({ f }) => {
  const marks = [tw(12, 0, 7), tw(12, 0, 10), tw(12, 0, 13), tw(12, 0, 17)];
  const shown = marks.filter((m) => f >= m - 10).length;
  const hot = marks.reduce((acc, m, i) => (f >= m - 6 && f < (marks[i + 1] ?? 9999) - 6 ? i : acc), -1);
  const chain: [string, IconName, number][] = [['Phone', 'device', tw(12, 1, 8)], ['Activity', 'bell', tw(12, 1, 10)], ['Email', 'mail', tw(12, 1, 11)], ['Text', 'chat', tw(12, 1, 13)]];
  return (
    <>
      <Put p={{ x: 140, y: 232, s: 1.1 }} f={f}><SmsThread w={600} shown={shown} hot={f < tw(12, 1, 0) ? hot : -1} /></Put>
      {[['Alert', 'bell', 0], ['Live Link', 'pin', 1], ['Location', 'map', 2], ['Additional Info', 'file', 3]].map(([t, ic, i]) => (
        <Note key={t as string} f={f} at={marks[i as number] - 6} icon={ic as IconName} title={t as string} x={840} y={262 + (i as number) * 112} w={440} compact tone={hot === i ? 'grad' : 'soft'} hot={hot === i ? 1 : 0} />
      ))}
      {chain.map(([t, ic, at], i) => {
        const e = snap(f - at, 14);
        return (
          <React.Fragment key={t}>
            {i > 0 && <div style={{ position: 'absolute', left: 1346 + (i - 1) * 124 + 100, top: 650, width: 24 * e, borderTop: `5px dotted ${theme.gradTo}` }} />}
            <div style={{ position: 'absolute', left: 1346 + i * 124, top: 600 + (1 - e) * 24, opacity: e, width: 100 }}>
              <Card style={{ padding: '16px 0', textAlign: 'center' }}><div style={{ display: 'flex', justifyContent: 'center' }}><IconBox size={64} tone={i === 0 ? 'grad' : 'ok'}><Ico n={ic} s={34} c={i === 0 ? '#fff' : theme.ok} w={2.2} /></IconBox></div><Txt size={22} weight={800} style={{ marginTop: 6 }}>{t}</Txt></Card>
            </div>
          </React.Fragment>
        );
      })}
      {f >= tw(12, 1, 5) && <div style={{ position: 'absolute', left: 1346, top: 520, width: 520, opacity: snap(f - tw(12, 1, 5), 14) }}><Txt size={38} weight={800} color={theme.primary}>Trace the SOS</Txt></div>}
    </>
  );
};

/* S12 end card */
const EndScene: React.FC<{ f: number }> = ({ f }) => {
  const e = snap(f + PRE, 14);
  const lp = pop(f + 6);
  return (
    <>
      <Confetti x={960} y={420} from={8} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 150, display: 'flex', justifyContent: 'center', transform: `scale(${lp}) rotate(${(1 - Math.min(1, lp)) * -40}deg)` }}>
        <Logo s={64} />
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 290, textAlign: 'center', fontSize: 96, fontWeight: 800, letterSpacing: '-0.05em', color: theme.ink, opacity: e, transform: `translateY(${(1 - e) * 30}px)` }}>
        Rule <span style={{ color: theme.ok }}>active</span>. Alert <span style={{ color: theme.primary }}>received</span>.
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 470, display: 'flex', justifyContent: 'center', gap: 26 }}>
        {[['Set up', 'rules'], ['Trigger', 'sos'], ['Alert', 'tri'], ['Recipients', 'members'], ['Activate', 'check'], ['Verify', 'bell']].map(([t, ic], i) => {
          const p = snap(f - 18 - i * 6, 14);
          return <div key={t} style={{ opacity: p, transform: `translateY(${(1 - p) * 22}px)`, width: 230 }}><Card style={{ padding: '22px 10px', textAlign: 'center' }}><div style={{ display: 'flex', justifyContent: 'center' }}><IconBox size={72} tone={i === 5 ? 'ok' : 'grad'}><Ico n={ic as IconName} s={40} c={i === 5 ? theme.ok : '#fff'} w={2.2} /></IconBox></div><Txt size={31} weight={800} style={{ marginTop: 10 }}>{t}</Txt></Card></div>;
        })}
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 690, display: 'flex', justifyContent: 'center', opacity: snap(f - 60, 14) }}>
        <div style={{ background: theme.primary, color: '#fff', fontSize: 40, fontWeight: 800, borderRadius: 50, padding: '18px 56px', transform: `scale(${0.94 + 0.06 * pop(f - 60)})` }}>Try it with your own project</div>
      </div>
    </>
  );
};

/* ═══════════ chrome ═══════════ */
const STEPS = ['Open Rules', 'Details', 'Trigger', 'Alert', 'Recipients', 'Activate', 'Send SOS', 'Match', 'Verify'];
const STEP_OF = [-1, 0, 1, 2, 2, 3, 4, 5, 6, 7, 8, 8, 8, -1];
const SCENES: { C: React.FC<{ f: number }> }[] = [Intro, Open, Details, Refs, Trigger, AlertStep, Recipients, Activate, PhoneScene, Match, ActivityScene, EmailScene, SmsScene, EndScene].map((c) => ({ C: c }));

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
  const fin = i === 0 ? 1 : clamp01(g / (PRE + 4));
  const fout = i === SC.length - 1 ? 1 : 1 - clamp01((g - (dur - PRE - 4)) / (PRE + 4));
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
  const e = snap(f - c.from, 8);
  return (
    <div style={{ position: 'absolute', left: 140, right: 140, bottom: 54, display: 'flex', justifyContent: 'center', opacity: e, transform: `translateY(${(1 - e) * 12}px)` }}>
      <Card style={{ padding: '14px 40px', borderRadius: 26, fontSize: 48, fontWeight: 800, letterSpacing: '-0.03em', color: theme.ink, textAlign: 'center', lineHeight: 1.18 }}>
        {c.words.map((w, k) => {
          const act = f >= w.s && f <= w.e + 1;
          return <span key={k} style={{ display: 'inline-block', margin: '0 0.17em', color: act ? theme.primary : theme.ink }}>{w.w}</span>;
        })}
      </Card>
    </div>
  );
};

const sfx: Sfx[] = (() => {
  const out: Sfx[] = [{ at: 4, name: 'chime', vol: 0.2 }];
  SC.forEach((s, i) => { if (i > 0) out.push({ at: s.start + 2, name: 'swipe', vol: 0.14 }); });
  const wps: [number, WP[]][] = [[1, P1], [2, P2], [4, P3], [5, P4], [6, P5], [7, P6], [8, P7], [10, P9]];
  wps.forEach(([si, list]) => list.forEach((w) => { if (w.click) out.push({ at: SC[si].start + w.at + PRE, name: 'click', vol: 0.2 }); }));
  out.push({ at: SC[8].start + tw(8, 2, 8) + 10, name: 'ding', vol: 0.2 }, { at: SC[9].start + tw(9, 1, 1), name: 'ding', vol: 0.18 }, { at: SC[SC.length - 1].start + 4, name: 'chime', vol: 0.24 });
  return out;
})();

export const SosRuleClip: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: theme.bg, fontFamily }}>
      <Backdrop width={LW} height={LH} />
      {SC.map((s, i) => (
        <Sequence key={s.id} from={s.start - PRE} durationInFrames={s.end - s.start + 2 * PRE} layout="none"><SceneWrap i={i} /></Sequence>
      ))}
      <Captions />
      <VoiceTrack clip="sos-rule" items={timing.items} total={TOTAL} musicBase={0.55} sfx={sfx} />
    </AbsoluteFill>
  );
};

export const SosRuleComp: React.FC = () => (
  <Composition id="sos-rule" component={SosRuleClip} width={LW} height={LH} fps={FPS} durationInFrames={TOTAL} />
);
