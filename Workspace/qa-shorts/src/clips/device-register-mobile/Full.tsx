import React from 'react';
import { AbsoluteFill, Composition, interpolate, useCurrentFrame } from 'remotion';
import { snap } from '../../anim';
import { fontFamily } from '../../font';
import { Card, Chip, Txt } from '../../kit/ui';
import { VoiceTrack } from '../../kit/VoiceTrack';
import { LH, LW } from '../../Landscape';
import { FPS, theme } from '../../theme';
import script from './full.en.json';
import timing from './full-timing.json';

const id = 'flow-device-register-mobile';
const device = 'Kelly’s Smartphone';
const code = 'DEMO123';
const project = 'Demo Project A';
const uiBlue = '#244be8';
const uiLine = '#d4d9e3';
const storyboard = { navy: '#0e1b38', blue: '#193366', pale: '#eff4fc', accent: '#a9c2ff' };
const setupSteps = ['Choose Smartphone', 'Fill in Details', 'Set Access and save'];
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

function Enter({ frame, delay = 0, slideX = 0, children }: {
  frame: number; delay?: number; slideX?: number; children: React.ReactNode;
}) {
  const p = snap(frame - delay, 16);
  return <div style={{ opacity: p, transform: `translate(${(1 - p) * slideX}px, ${(1 - p) * 24}px)` }}>{children}</div>;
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
      <Chip text={label} tone="grad" size={size} style={{ borderRadius: 8, background: uiBlue }} />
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
  return <Panel title="Manage › Devices" width={width}>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
      {['All Devices', 'Cameras', 'Smartphones', 'Smartwatches'].map((label) => (
        <div key={label} style={{
          border: `1px solid ${uiLine}`, borderRadius: 9, padding: '12px 8px',
          background: label === 'Smartphones' ? '#eef2ff' : '#f9fafc',
        }}><Txt size={18} color={uiBlue}>{label}</Txt></div>
      ))}
    </div>
    <div style={{ padding: '9px 12px', border: `1px solid ${uiLine}`, borderRadius: 8 }}>
      <Txt size={20} color={theme.sub}>Search by device name or invite code</Txt>
    </div>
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

function AppField({ label, value, active = false }: { label: string; value: string; active?: boolean }) {
  return <div style={{ borderBottom: `2px solid ${active ? uiBlue : uiLine}`, paddingBottom: 7 }}>
    <Txt size={19} color={active ? uiBlue : theme.sub}>{label}</Txt>
    <Txt size={25}>{value || ' '}</Txt>
  </div>;
}

function Phone({ local, mode, width }: {
  local: number; mode: 'store' | 'entry' | 'register' | 'welcome'; width?: number;
}) {
  const value = mode === 'entry' ? enteredCode(local) : code;
  const registering = mode === 'register' && local >= registeringAt;
  return <Panel title={mode === 'store' ? 'Play Store' : '360 Plus'} phone width={width}>
    {mode === 'store' ? <>
      <Enter frame={local} delay={13}>
        <Txt size={23} color={uiBlue}>‹ Search</Txt>
        <div style={{ display: 'flex', alignItems: 'center', gap: 15, margin: '24px 0 15px' }}>
          <Chip text="360+" tone="grad" size={30} style={{ borderRadius: 14, background: uiBlue }} />
          <Txt size={35} weight={800}>360 Plus</Txt>
        </div>
      </Enter>
      <Enter frame={local} delay={27}><Action label="Install" local={local} at={97} size={27} /></Enter>
      <div style={{ height: 2, background: uiLine, margin: '12px 0' }} />
      <Txt size={29} weight={800}>Preview</Txt>
      <div style={{ display: 'flex', gap: 10 }}>
        {[0, 1].map((i) => <div key={i} style={{
          width: 126, height: 172, borderRadius: 13, padding: 12, background: i ? '#eef2ff' : '#e2eaff',
        }}><Txt size={21} color={uiBlue}>360 Plus</Txt></div>)}
      </div>
    </> : mode === 'welcome' ? <>
      <Enter frame={local} delay={14}>
        <div style={{
          height: 470, borderRadius: 17, background: '#7283e9', display: 'grid',
          justifyItems: 'center', alignContent: 'center', gap: 24, textAlign: 'center',
        }}>
          <div style={{ width: 83, height: 83, display: 'grid', placeItems: 'center', borderRadius: '50%', background: '#91a0ef' }}>
            <Txt size={33} color="#fff">✓</Txt>
          </div>
          <Txt size={47} color="#fff" weight={800}>Welcome</Txt>
        </div>
      </Enter>
      <Enter frame={local} delay={29}><Action label="Get Started" local={local} at={999} size={23} /></Enter>
    </> : <div style={{ height: 570, position: 'relative', background: '#f4f5fa', padding: 12, boxSizing: 'border-box' }}>
      <div style={{ display: 'grid', gap: 22, paddingTop: 122 }}>
        <AppField label="Invite Code" value={value} active />
        <AppField label="Domain Name" value="Your workspace domain" />
      </div>
      <div style={{ position: 'absolute', bottom: 27, left: 12, right: 12 }}>
        <div style={{ background: uiBlue, borderRadius: 7, padding: '14px 0', textAlign: 'center' }}>
          <Txt size={23} color="#fff" weight={800}>REGISTER</Txt>
        </div>
      </div>
      {registering && <div style={{
        position: 'absolute', inset: 0, background: '#191d29dd', color: '#fff',
        display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 42, gap: 17,
      }}>
        <Txt size={27} color="#fff">Registering Device</Txt>
        <div style={{
          border: '4px solid #ffffff60', borderTopColor: '#fff', width: 32, height: 32,
          borderRadius: '50%', transform: `rotate(${local * 12}deg)`,
        }} />
      </div>}
    </div>}
  </Panel>;
}

function DetailField({ label, value, wide, select, marker }: {
  label: string; value?: string; wide?: boolean; select?: boolean; marker?: string;
}) {
  return <div style={{
    position: 'relative', gridColumn: wide ? 'span 2' : undefined,
    border: `1.5px solid ${uiLine}`, borderRadius: 8, height: 59,
    padding: '14px 14px 5px', boxSizing: 'border-box',
  }}>
    <div style={{ position: 'absolute', top: -12, left: 11, background: '#fff', padding: '0 5px' }}>
      <Txt size={19} color={theme.sub}>{label}</Txt>
    </div>
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      {marker && <div style={{ width: 22, height: 22, borderRadius: 11, background: uiBlue, color: '#fff', fontSize: 16, textAlign: 'center' }}>{marker}</div>}
      <Txt size={23} weight={600}>{value || ' '}</Txt>
      {select && <span style={{ marginLeft: 'auto', color: theme.sub, fontSize: 22 }}>▾</span>}
    </div>
  </div>;
}

function SmartphoneDetails({ local }: { local: number }) {
  return <Enter frame={local}>
    <Card style={{ width: 1090, padding: '24px 33px 17px', boxShadow: '0 12px 37px #1d305532' }}>
      <Txt size={37} weight={800}>New Smartphone</Txt>
      <div style={{ display: 'flex', gap: 37, marginTop: 10, borderBottom: `1px solid ${uiLine}` }}>
        <div style={{ borderBottom: `4px solid ${uiBlue}`, padding: '0 9px 5px' }}><Txt size={24} color={uiBlue}>Details</Txt></div>
        <Txt size={24} color={theme.sub}>Access</Txt>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px 18px', marginTop: 20 }}>
        <DetailField label="Device Name*" value={local >= 12 ? device : ''} wide />
        <DetailField label="App Name*" value={local >= 38 ? '360° Plus Mobile' : ''} select />
        <DetailField label="Device Template" value="System Template" select />
        <DetailField label="Device Mobile Number" value="+1" select />
        <DetailField label="Email" />
        <DetailField label="Fixed Asset ID (optional)" wide />
        <DetailField label="Marker Color*" value="Blue" marker=" " select />
        <DetailField label="Marker Icon*" value="Smartphone" marker="▯" select />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'end', gap: 21, marginTop: 9 }}>
        <Txt size={22} color={theme.sub}>Cancel</Txt>
        <Action label="Next" at={151} local={local} size={26} />
      </div>
    </Card>
  </Enter>;
}

function Create({ current }: { current: number }) {
  const [pickAt, detailsAt, accessAt] = script.scenes[3].cues.map((cue) => Math.round(cue.at * FPS));
  const phase = current >= accessAt ? 2 : current >= detailsAt ? 1 : 0;
  const local = current - [pickAt, detailsAt, accessAt][phase];
  if (phase === 1) return <SmartphoneDetails local={local} />;
  return <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 490px)', gap: 27 }}>
    {setupSteps.map((title, index) => (
      <Enter key={title} frame={current - pickAt + 17} delay={index * 9}>
        <Card style={{
          padding: 25, minHeight: 515, display: 'grid', alignContent: 'start', gap: 20,
          borderColor: index === phase ? theme.primary : theme.line,
          opacity: index === phase ? 1 : 0.76,
        }}>
          <Chip text={String(index + 1)} size={26} tone={index === phase ? 'grad' : 'soft'} style={{ justifySelf: 'start' }} />
          <Txt size={33} weight={800}>{title}</Txt>
          {index === 0 && <>
            <Enter frame={phase ? 100 : local} delay={9}><Action label="+" at={18} local={phase ? 100 : local} /></Enter>
            <Enter frame={phase ? 100 : local} delay={31}><Chip text="Smartphone" size={29} /></Enter>
          </>}
          {index === 1 && phase === 2 && <Field label="Details" value="Device name and app selected" />}
          {index === 2 && <Enter frame={phase === 2 ? local : 0} delay={18}>
            <Field label="Access" value={local >= 54 ? '●  ' + project : '○  ' + project} active={local >= 54} />
            <Action label="Save" at={113} local={local} size={30} />
          </Enter>}
        </Card>
      </Enter>
    ))}
  </div>;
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
        <Action label="REGISTER" local={local} at={register ? registerTap : 999} size={39} />
      </>}
  </Card>;
}

function Bridge({ local, mode }: { local: number; mode: 'entry' | 'welcome' }) {
  const entry = mode === 'entry';
  const move = snap(local - 49, 37);
  const bridgeOpacity = snap(local - 17, 20);
  const zoomOpacity = snap(local - 23, 18);
  const rowWidth = sharedLaptopWidth + sharedPhoneWidth + deviceGap + (entry ? closeupWidth + deviceGap : 0);
  const rowLeft = (LW - 320 - rowWidth) / 2;
  const sourceX = rowLeft + 430;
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
        {entry
            ? <DeviceRow local={local} reveal width={sharedLaptopWidth} />
            : <DeviceRow local={local} reported width={sharedLaptopWidth} />}
      </Enter>
      <Enter frame={local} delay={12}>
        <Phone local={local} mode={mode} width={sharedPhoneWidth} />
      </Enter>
      {entry && <Enter frame={local} delay={23}><Closeup local={local} /></Enter>}
    </div>
    {entry && local >= 49 && local < 86 && (
      <div style={{
        position: 'absolute', left: sourceX + (targetX - sourceX) * move,
        top: 233 - 32 * move - 125 * Math.sin(Math.PI * move),
        opacity: 1 - snap(local - 77, 9),
      }}><Chip text={code} size={29} tone="grad" /></div>
    )}
  </>;
}

function Recap({ local }: { local: number }) {
  const steps = [
    ['Install', 'Play Store'], ['Create', 'New Smartphone'],
    ['Find the code', 'Devices grid'], ['Register', '360 Plus app'],
  ];
  return <div style={{ position: 'relative', display: 'flex', gap: 32 }}>
    {steps.map(([label, hint], index) => (
      <Enter key={label} frame={local} delay={index * 13}>
        <Card style={{ padding: 32, width: 350, minHeight: 230, background: storyboard.blue, borderColor: '#315087' }}>
          <Chip text={String(index + 1).padStart(2, '0')} size={31} tone="grad" />
          <div style={{ marginTop: 22 }}><Txt size={40} color="#fff">{label}</Txt></div>
          <div style={{ marginTop: 12 }}><Txt size={27} color={storyboard.accent}>{hint}</Txt></div>
        </Card>
      </Enter>
    ))}
  </div>;
}

function Visual({ index, local, frame }: { index: number; local: number; frame: number }) {
  switch (index) {
    case 0: return <div style={{ position: 'absolute', left: 782, top: 144, display: 'flex', alignItems: 'center', gap: 43 }}>
      <Enter frame={local} slideX={-85}>
        <Panel title="Devices" width={590}><Chip text="360 Plus Web" size={31} /></Panel>
      </Enter>
      <svg width={43} height={20} style={{ position: 'absolute', left: 590 }}>
        <path d="M 1 10 H 42" stroke={storyboard.accent} strokeWidth={3} strokeDasharray="4 6"
          opacity={snap(local - 20, 18)} />
      </svg>
      <Enter frame={local} delay={12} slideX={85}><Panel title="360 Plus" phone width={150}>
        <Chip text="Register" size={34} />
      </Panel></Enter>
    </div>;
    case 1: return <div style={{ width: 1510, display: 'grid', gridTemplateColumns: '1fr 430px', alignItems: 'center' }}>
      <Enter frame={local}>
        <Txt size={80} weight={800}>Install 360 Plus</Txt>
        <div style={{ marginTop: 22 }}><Txt size={43} color={theme.sub}>Open the Play Store on your Android phone.</Txt></div>
      </Enter>
      <Enter frame={local} delay={10}><Phone local={local} mode="store" /></Enter>
    </div>;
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
  const intro = index === 0;
  const recap = index === 9;
  const dark = intro || recap;
  return <AbsoluteFill style={{ background: dark ? storyboard.navy : storyboard.pale, fontFamily }}>
    {intro && <div style={{ position: 'absolute', inset: '0 0 0 57%', background: storyboard.blue }} />}
    <div style={{
      position: 'absolute', top: intro ? 179 : recap ? 131 : 74, left: 160,
      right: intro ? 1020 : 160, textAlign: dark ? 'left' : 'center',
    }}>
      {dark && <Txt size={27} color={storyboard.accent}>{intro ? '360 PLUS' : '360 PLUS  /  QUICK RECAP'}</Txt>}
      {index !== 1 && <div style={{ marginTop: dark ? 26 : 0 }}>
        <Enter frame={local} slideX={intro ? -50 : 0}><Txt size={intro ? 104 : recap ? 82 : 61} weight={800} color={dark ? '#fff' : theme.ink}>{scene.title}</Txt></Enter>
      </div>}
      {intro && <div style={{ marginTop: 33 }}><Txt size={39} color={storyboard.accent}>Android registration guide</Txt></div>}
    </div>
    {!dark && <div style={{ position: 'absolute', top: 173, left: 160 }}><Chip text={stages[index]} size={26} /></div>}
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
