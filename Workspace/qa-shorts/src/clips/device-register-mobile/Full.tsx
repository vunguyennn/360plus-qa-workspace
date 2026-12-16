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
const laptopScreenAspect = 16 / 10;
const phoneScreenAspect = 9 / 19.5;
const phoneDesignWidth = 392;
const phoneSoloWidth = 248;
const phoneToLaptopWidth = 0.247;
const sharedLaptopWidth = 760;
const sharedPhoneWidth = Math.round(sharedLaptopWidth * phoneToLaptopWidth);
const closeupWidth = 410;
const deviceGap = 58;
const registerTap = 35;
const registeringAt = 43;

function enteredCode(local: number) {
  const length = Math.max(0, Math.floor((local - 86) / 4));
  return code.slice(0, length);
}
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

function Panel({ title, children, width, phone = false }: {
  title: string; children: React.ReactNode; width?: number; phone?: boolean;
}) {
  const content = (
    <>
      <Txt size={phone ? 39 : 49} weight={800}>{title}</Txt>
      <div style={{ marginTop: 19, display: 'grid', gap: 14 }}>{children}</div>
    </>
  );
  const deviceWidth = width ?? (phone ? phoneSoloWidth : 900);
  if (phone) {
    const scale = deviceWidth / phoneDesignWidth;
    const deviceHeight = deviceWidth / phoneScreenAspect;
    return (
      <div style={{ width: deviceWidth, height: deviceHeight, position: 'relative' }}>
        <Card style={{
          width: phoneDesignWidth, height: phoneDesignWidth / phoneScreenAspect,
          padding: '23px 31px 28px', borderRadius: 55, border: `10px solid ${theme.ink}`,
          display: 'flex', flexDirection: 'column', position: 'absolute', inset: '0 auto auto 0',
          transform: `scale(${scale})`, transformOrigin: 'top left',
        }}>
          <div style={{ width: 72, height: 12, borderRadius: 8, background: theme.ink, margin: '0 auto 43px' }} />
          {content}
          <div style={{ height: 6, width: 105, margin: 'auto auto 0', borderRadius: 6, background: theme.line }} />
        </Card>
      </div>
    );
  }
  return (
    <div style={{ width: deviceWidth, paddingBottom: 20, position: 'relative' }}>
      <Card style={{
        position: 'relative', height: deviceWidth / laptopScreenAspect,
        border: `12px solid ${theme.ink}`, borderRadius: '28px 28px 12px 12px',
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

function Action({ label, local, at, size = 34 }: { label: string; local: number; at: number; size?: number }) {
  const cursor = snap(local - at + 16, 16);
  const ripple = interpolate(local, [at, at + 20], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  return (
    <div style={{ position: 'relative', justifySelf: 'start', lineHeight: 0, marginTop: 5 }}>
      <Chip text={label} tone="grad" size={size} />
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

function DeviceRow({ local, reveal, reported = false, width }: {
  local: number; reveal?: boolean; reported?: boolean; width?: number;
}) {
  return <Panel title="Devices" width={width}>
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

function Phone({ local, mode, width }: {
  local: number; mode: 'store' | 'entry' | 'register' | 'welcome'; width?: number;
}) {
  const value = mode === 'entry' ? enteredCode(local) : code;
  const registering = mode === 'register' && local >= registeringAt;
  const title = mode === 'store' ? 'Play Store' : '360 Plus';
  return <Panel title={title} phone width={width}>
    {mode === 'store' ? <>
      <Enter frame={local} delay={13}><Field label="Search" value="360 Plus" /></Enter>
      <Enter frame={local} delay={27}><Txt size={37}>360 Plus</Txt></Enter>
      <Action label="Install" local={local} at={97} />
    </> : mode === 'welcome' ? <>
      <Enter frame={local} delay={14}><Txt size={46} color={theme.primary}>Welcome</Txt></Enter>
      <Enter frame={local} delay={27}><Chip text="Get Started" size={31} tone="grad" /></Enter>
    </> : registering ? <>
      <Enter frame={local - registeringAt}><Txt size={33}>Registering Device</Txt></Enter>
      <div style={{
        border: `5px solid ${theme.line}`, borderTopColor: theme.primary,
        width: 48, height: 48, borderRadius: '50%', marginTop: 12,
        transform: `rotate(${local * 12}deg)`,
      }} />
    </> : <>
      <Field label="Invite Code" value={value} active />
      <Field label="Domain Name" value="Your workspace domain" />
      <Action label="Register" local={local} at={999} />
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

function Closeup({ local, register = false }: { local: number; register?: boolean }) {
  const value = register ? code : enteredCode(local);
  return <Card style={{ width: closeupWidth, minHeight: 330, padding: 32, display: 'grid', alignContent: 'start', gap: 19 }}>
    <Txt size={29} color={theme.sub}>360 Plus</Txt>
    {register && local >= registeringAt
      ? <Txt size={37} weight={800}>Registering Device</Txt>
      : <>
        <Txt size={41} weight={800}>Invite Code</Txt>
        <div style={{
          minHeight: 80, border: `3px solid ${theme.primary}`, borderRadius: 17,
          background: theme.soft, padding: '12px 21px', boxSizing: 'border-box',
        }}>
          <Txt size={42} weight={800}>{value || (Math.floor(local / 12) % 2 === 0 ? '│' : ' ')}</Txt>
        </div>
        <Action label="Register" local={local} at={register ? registerTap : 999} size={39} />
      </>}
  </Card>;
}

function Bridge({ local, mode }: { local: number; mode: 'open' | 'entry' | 'welcome' }) {
  const entry = mode === 'entry';
  const move = snap(local - 49, 37);
  const bridgeOpacity = snap(local - 17, 20);
  const zoomOpacity = snap(local - 23, 18);
  const rowWidth = sharedLaptopWidth + sharedPhoneWidth + deviceGap + (entry ? closeupWidth + deviceGap : 0);
  const rowLeft = (LW - 320 - rowWidth) / 2;
  const sourceX = rowLeft + 48;
  const phoneX = rowLeft + sharedLaptopWidth + deviceGap;
  const targetX = phoneX + 25;
  return <>
    <svg width={1600} height={595} style={{ position: 'absolute', inset: 0 }}>
      <path d={`M ${phoneX - deviceGap - 3} 266 Q ${phoneX - 30} 214 ${phoneX + 17} 191`}
        fill="none" stroke={theme.primary} strokeWidth={4} strokeDasharray="5 11"
        strokeLinecap="round" strokeDashoffset={-local / 2} opacity={bridgeOpacity * 0.65} />
      {entry && <path d={`M ${phoneX + sharedPhoneWidth - 5} 191 h 19 l 47 53`}
        fill="none" stroke={theme.primary} strokeWidth={3} opacity={zoomOpacity * 0.7} />}
    </svg>
    <div style={{ display: 'flex', alignItems: 'center', gap: deviceGap }}>
      <Enter frame={local}>
        {mode === 'open'
          ? <Panel title="360 Plus Web" width={sharedLaptopWidth}><Chip text="Create a smartphone" size={32} /></Panel>
          : entry
            ? <Panel title="Invite Code" width={sharedLaptopWidth}>
              <Txt size={34}>{device}</Txt>
              <Chip text={code} tone="grad" size={38} style={{ justifySelf: 'start' }} />
            </Panel>
            : <DeviceRow local={local} reported width={sharedLaptopWidth} />}
      </Enter>
      <Enter frame={local} delay={12}>
        {mode === 'open'
          ? <Panel title="360 Plus" phone width={sharedPhoneWidth}><Chip text="Register" size={34} /></Panel>
          : <Phone local={local} mode={mode} width={sharedPhoneWidth} />}
      </Enter>
      {entry && <Enter frame={local} delay={23}><Closeup local={local} /></Enter>}
    </div>
    {entry && local >= 49 && local < 86 && (
      <div style={{
        position: 'absolute', left: sourceX + (targetX - sourceX) * move,
        top: 246 - 71 * move - 125 * Math.sin(Math.PI * move),
        opacity: 1 - snap(local - 77, 9),
      }}><Chip text={code} size={29} tone="grad" /></div>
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
    case 7: return <div style={{ display: 'flex', alignItems: 'center' }}>
      <Enter frame={local}><Phone local={local} mode="register" /></Enter>
      <svg width={deviceGap} height={90} style={{ opacity: snap(local - 6, 16) * 0.7 }}>
        <path d={`M 0 60 h 17 L ${deviceGap} 26`} fill="none" stroke={theme.primary} strokeWidth={3} />
      </svg>
      <Enter frame={local} delay={6}><Closeup local={local} register /></Enter>
    </div>;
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
