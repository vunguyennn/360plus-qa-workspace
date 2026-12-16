import React from 'react';
import { AbsoluteFill, Composition, interpolate, useCurrentFrame } from 'remotion';
import { snap } from '../../anim';
import { fontFamily } from '../../font';
import { Backdrop } from '../../kit/Fx';
import { Card, Chip, Txt } from '../../kit/ui';
import { VoiceTrack } from '../../kit/VoiceTrack';
import { LH, LW } from '../../Landscape';
import { FPS, hookGrad, theme } from '../../theme';
import script from './full.en.json';
import timing from './full-timing.json';

const id = 'flow-device-register-mobile';
const device = 'Kelly’s Smartphone';
const code = 'DEMO123';
const project = 'Demo Project A';
const stages = [
  'Android + web', 'Android', 'Web', 'Web', 'Web',
  'Web', 'Web → phone', 'Phone', 'Web + phone', '360 Plus',
];

function Enter({ frame, delay = 0, children }: {
  frame: number; delay?: number; children: React.ReactNode;
}) {
  const p = snap(frame - delay, 16);
  return <div style={{ opacity: p, transform: `translateY(${(1 - p) * 24}px)` }}>{children}</div>;
}

function Panel({ title, children, width = 900, phone = false }: {
  title: string; children: React.ReactNode; width?: number; phone?: boolean;
}) {
  const content = (
    <>
      <Txt size={phone ? 39 : 49} weight={800}>{title}</Txt>
      <div style={{ marginTop: 19, display: 'grid', gap: 14 }}>{children}</div>
    </>
  );
  if (phone) {
    return (
      <Card style={{
        width, minHeight: 488, padding: '18px 29px 24px', borderRadius: 48,
        border: `8px solid ${theme.ink}`, display: 'flex', flexDirection: 'column',
      }}>
        <div style={{ width: 72, height: 7, borderRadius: 5, background: theme.ink, margin: '0 auto 19px' }} />
        {content}
        <div style={{ height: 5, width: 105, margin: 'auto auto 0', borderRadius: 6, background: theme.line }} />
      </Card>
    );
  }
  return (
    <div style={{ width, paddingBottom: 20, position: 'relative' }}>
      <Card style={{
        position: 'relative', border: `12px solid ${theme.ink}`, borderRadius: '28px 28px 12px 12px',
        padding: '33px 35px 29px',
      }}>
        <div style={{
          position: 'absolute', left: '50%', top: 8, width: 9, height: 9,
          transform: 'translateX(-50%)', borderRadius: '50%', background: theme.line,
        }} />
        {content}
      </Card>
      <div style={{
        position: 'absolute', bottom: 0, left: -23, right: -23, height: 23,
        borderRadius: '4px 4px 32px 32px', background: theme.ink, boxShadow: `0 9px 18px ${theme.shadow}`,
      }}>
        <div style={{ width: '17%', height: 7, borderRadius: '0 0 8px 8px', margin: '0 auto', background: theme.line }} />
      </div>
    </div>
  );
}

function Field({ label, value, active = false }: { label: string; value?: string; active?: boolean }) {
  return (
    <div style={{
      background: active ? theme.soft : theme.bg, border: `2px solid ${active ? theme.primary : theme.line}`,
      borderRadius: 18, padding: '10px 18px', minHeight: 68, boxSizing: 'border-box',
    }}>
      <Txt size={24} color={theme.sub}>{label}</Txt>
      {value && <Txt size={31} weight={800}>{value}</Txt>}
    </div>
  );
}

function Action({ label, local, at }: { label: string; local: number; at: number }) {
  const cursor = snap(local - at + 16, 16);
  const ripple = interpolate(local, [at, at + 20], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  return (
    <div style={{ position: 'relative', justifySelf: 'start', lineHeight: 0, marginTop: 5 }}>
      <Chip text={label} tone="grad" size={34} />
      {cursor > 0 && local < at + 26 && (
        <div style={{
          position: 'absolute', top: '55%', left: '61%', width: 29, height: 36,
          clipPath: 'polygon(0 0, 0 95%, 34% 72%, 56% 100%, 68% 91%, 52% 59%, 93% 55%)',
          background: theme.ink, transform: `translate(${(1 - cursor) * 85}px,${(1 - cursor) * 60}px)`, opacity: cursor,
        }} />
      )}
      {ripple > 0 && ripple < 1 && (
        <div style={{
          position: 'absolute', top: '55%', left: '61%', width: 18 + 110 * ripple, height: 18 + 110 * ripple,
          border: `4px solid ${theme.primary}`, borderRadius: '50%', opacity: 1 - ripple,
          transform: 'translate(-50%, -50%)',
        }} />
      )}
    </div>
  );
}

function DeviceRow({ local, reveal, reported = false }: { local: number; reveal?: boolean; reported?: boolean }) {
  return <Panel title="Devices" width={reported ? 710 : 900}>
    <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr', columnGap: 20 }}>
      <Txt size={27} color={theme.sub}>Device</Txt>
      <Txt size={27} color={theme.sub}>{reported ? 'Last Report' : 'Invite Code'}</Txt>
    </div>
    <Enter frame={local} delay={13}>
      <div style={{
        display: 'grid', gridTemplateColumns: '1.1fr 1fr', alignItems: 'center', columnGap: 20,
        background: theme.soft, borderRadius: 18, padding: 20,
        boxShadow: reveal ? `inset 0 0 0 2px ${theme.primary}` : undefined,
      }}>
        <Txt size={34}>{device}</Txt>
        <Txt size={32} color={reveal ? theme.primary : theme.sub}>{reported ? 'Recent report' : code}</Txt>
      </div>
    </Enter>
    <div style={{ height: 10, background: theme.line, width: '80%', borderRadius: 12 }} />
    <div style={{ height: 10, background: theme.line, width: '58%', borderRadius: 12 }} />
  </Panel>;
}

function Phone({ local, mode }: { local: number; mode: 'store' | 'entry' | 'register' | 'welcome' }) {
  const typing = mode === 'entry' ? Math.max(0, Math.min(code.length, Math.floor((local - 69) / 4))) : code.length;
  const registering = mode === 'register' && local >= 43;
  const title = mode === 'store' ? 'Play Store' : '360 Plus';
  return <Panel title={title} phone width={392}>
    {mode === 'store' ? <>
      <Enter frame={local} delay={13}><Field label="Search" value="360 Plus" /></Enter>
      <Enter frame={local} delay={27}><Txt size={37}>360 Plus</Txt></Enter>
      <Action label="Install" local={local} at={97} />
    </> : mode === 'welcome' ? <>
      <Enter frame={local} delay={14}><Txt size={46} color={theme.primary}>Welcome</Txt></Enter>
      <Enter frame={local} delay={27}><Chip text="Get Started" size={31} tone="grad" /></Enter>
    </> : registering ? <>
      <Enter frame={local - 43}><Txt size={33}>Registering Device</Txt></Enter>
      <div style={{
        border: `5px solid ${theme.line}`, borderTopColor: theme.primary,
        width: 48, height: 48, borderRadius: '50%', marginTop: 12,
        transform: `rotate(${local * 12}deg)`,
      }} />
    </> : <>
      <Field label="Invite Code" value={code.slice(0, typing)} active />
      <Field label="Domain Name" value="Your workspace domain" />
      <Action label="Register" local={local} at={mode === 'register' ? 35 : 999} />
    </>}
  </Panel>;
}

function Create({ current }: { current: number }) {
  const accessAt = Math.round(script.scenes[3].cues[2].at * FPS);
  const detailsAt = Math.round(script.scenes[3].cues[1].at * FPS);
  if (current >= accessAt) {
    const local = current - accessAt;
    return <Enter frame={local}>
      <Panel title="New Smartphone">
        <Chip text="Access" size={29} style={{ justifySelf: 'start' }} />
        <Enter frame={local} delay={22}>
          <Field label="Project or subsite" value={local >= 59 ? '●  ' + project : '○  ' + project} active={local >= 59} />
        </Enter>
        <Action label="Save" at={115} local={local} />
      </Panel>
    </Enter>;
  }
  if (current >= detailsAt) {
    const local = current - detailsAt;
    return <Enter frame={local}>
      <Panel title="New Smartphone">
        <Chip text="Details" size={29} style={{ justifySelf: 'start' }} />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 15 }}>
          <Enter frame={local} delay={9}><Field label="Device Name" value={device} /></Enter>
          <Enter frame={local} delay={28}><Field label="Fixed Asset ID" value="DEMO-1001" /></Enter>
        </div>
        <Enter frame={local} delay={62}><Field label="App Name" value="360° Plus Mobile" active /></Enter>
        <Action label="Next" at={165} local={local} />
      </Panel>
    </Enter>;
  }
  const local = current - Math.round(script.scenes[3].start * FPS);
  return <Enter frame={local}>
    <Panel title="Devices">
      <Action label="+" at={26} local={local} />
      <Enter frame={local} delay={37}><Chip text="Smartphone" tone="grad" size={33} /></Enter>
    </Panel>
  </Enter>;
}

function LinkLine({ local }: { local: number }) {
  return <svg width={330} height={110} style={{ position: 'absolute', left: '48%', top: '33%' }}>
    <path d="M 8 84 Q 154 4 320 70" fill="none" stroke={theme.primary} strokeWidth={5}
      strokeDasharray="6 14" strokeLinecap="round" strokeDashoffset={-local / 2} opacity={snap(local - 16, 22) * 0.6} />
  </svg>;
}

function Bridge({ local, mode }: { local: number; mode: 'open' | 'entry' | 'welcome' }) {
  const move = snap(local - 58, 39);
  return <>
    <LinkLine local={local} />
    <div style={{ display: 'flex', alignItems: 'center', gap: 120 }}>
      <Enter frame={local}>
        {mode === 'open'
          ? <Panel title="360 Plus Web" width={660}><Chip text="Create a smartphone" size={32} /></Panel>
          : mode === 'entry'
            ? <Panel title="Invite Code" width={620}><Txt size={34}>{device}</Txt><Chip text={code} tone="grad" size={38} style={{ justifySelf: 'start' }} /></Panel>
            : <DeviceRow local={local} reported />}
      </Enter>
      <Enter frame={local} delay={12}>
        {mode === 'open'
          ? <Panel title="360 Plus" phone width={350}><Chip text="Register" size={34} /></Panel>
          : <Phone local={local} mode={mode} />}
      </Enter>
    </div>
    {mode === 'entry' && local >= 58 && local < 97 && (
      <div style={{
        position: 'absolute', left: 281 + 731 * move, top: 358 - 138 * move - 128 * Math.sin(Math.PI * move),
      }}><Chip text={code} size={32} tone="grad" /></div>
    )}
  </>;
}

function Recap({ local }: { local: number }) {
  return <div style={{ position: 'relative', display: 'flex', gap: 28 }}>
    {['Install', 'Create', 'Find the code', 'Register'].map((label, index) => (
      <Enter key={label} frame={local} delay={index * 13}>
        <Card style={{ padding: 29, width: 290 }}>
          <Chip text={String(index + 1)} size={34} tone="grad" />
          <div style={{ marginTop: 20 }}><Txt size={36}>{label}</Txt></div>
        </Card>
      </Enter>
    ))}
  </div>;
}

function Visual({ index, local, frame }: { index: number; local: number; frame: number }) {
  switch (index) {
    case 0: return <Bridge local={local} mode="open" />;
    case 1: return <Enter frame={local}><Phone local={local} mode="store" /></Enter>;
    case 2: return <Enter frame={local}>
      <Panel title="360 Plus Web">
        <Enter frame={local} delay={13}><Chip text="Manage" size={36} /></Enter>
        <Action label="Devices" local={local} at={100} />
      </Panel>
    </Enter>;
    case 3: return <Create current={frame} />;
    case 4: return <Enter frame={local}><DeviceRow local={local} /></Enter>;
    case 5: return <>
      <Enter frame={local}><DeviceRow local={local} reveal /></Enter>
      <Enter frame={local} delay={34}><Chip text={code} size={42} tone="grad" /></Enter>
    </>;
    case 6: return <Bridge local={local} mode="entry" />;
    case 7: return <Enter frame={local}><Phone local={local} mode="register" /></Enter>;
    case 8: return <Bridge local={local} mode="welcome" />;
    default: return <Recap local={local} />;
  }
}

function FullGuide() {
  const frame = useCurrentFrame();
  const index = script.scenes.filter((scene) => Math.round(scene.start * FPS) <= frame).length - 1;
  const scene = script.scenes[index];
  const local = frame - Math.round(scene.start * FPS);
  const cue = timing.items.find((item) => frame >= item.start && frame < item.start + item.dur);
  return <AbsoluteFill style={{ background: theme.bg, fontFamily }}>
    <Backdrop width={LW} height={LH} />
    <div style={{ position: 'absolute', top: 78, left: 160, right: 160, textAlign: 'center' }}>
      <div style={{
        display: 'inline-block', background: hookGrad, color: 'white', fontSize: 64,
        fontWeight: 800, padding: '17px 39px', lineHeight: 1.12, borderRadius: 28,
      }}>{scene.title}</div>
    </div>
    <div style={{ position: 'absolute', top: 202, left: 160, right: 160, display: 'flex', alignItems: 'center' }}>
      <Chip text={stages[index]} size={26} />
    </div>
    <div style={{
      position: 'absolute', top: 245, bottom: 240, left: 160, right: 160,
      display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 42,
    }}>
      <Visual index={index} local={local} frame={frame} />
    </div>
    {cue && (
      <Card style={{
        position: 'absolute', bottom: 78, alignSelf: 'center', maxWidth: 1330, padding: '14px 36px',
        textAlign: 'center', fontSize: 45, fontWeight: 800, lineHeight: 1.19,
      }}>
        {cue.text.split(' ').map((word, i) => <span key={i} style={{
          display: 'inline-block', margin: '0 0.12em', opacity: snap(frame - cue.start - 2 * i, 9),
        }}>{word}</span>)}
      </Card>
    )}
    <div style={{ position: 'absolute', bottom: 38, left: 160, right: 160, display: 'flex', gap: 9 }}>
      {script.scenes.map((entry, i) => <div key={entry.start} style={{
        flex: 1, height: 5, borderRadius: 4, background: i <= index ? theme.primary : theme.line,
      }} />)}
    </div>
    <VoiceTrack clip={id} items={timing.items} total={timing.total} musicBase={0.49} sfx={[
      { at: 10, name: 'chime', vol: 0.15 }, { at: 277, name: 'click', vol: 0.15 },
      { at: 536, name: 'click', vol: 0.15 }, { at: 914, name: 'click', vol: 0.15 },
      { at: 1357, name: 'pop', vol: 0.16 }, { at: 1475, name: 'click', vol: 0.18 },
      { at: 1574, name: 'chime', vol: 0.14 },
    ]} />
  </AbsoluteFill>;
}

export const DeviceRegisterMobileFullComp = () => (
  <Composition id={id} component={FullGuide} width={LW} height={LH} fps={FPS} durationInFrames={timing.total} />
);
