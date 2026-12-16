import React from 'react';
import { AbsoluteFill, Composition, interpolate, useCurrentFrame } from 'remotion';
import { snap } from '../../anim';
import { fontFamily } from '../../font';
import { Card, Chip, IcArrowDown, IcCheck, IcDoc, IcList, Txt } from '../../kit/ui';
import { VoiceTrack } from '../../kit/VoiceTrack';
import { LH, LW } from '../../Landscape';
import { FPS, theme } from '../../theme';
import { DevicesWeb } from './DevicesWeb';
import script from './full.en.json';
import timing from './full-timing.json';

const id = 'flow-device-register-mobile';
const device = 'Kelly’s Smartphone';
const code = 'DEMO123';
const project = 'Demo Project A';
const uiBlue = '#244be8';
const uiLine = '#d4d9e3';
const storyboard = { navy: '#0e1b38', blue: '#193366', pale: '#eff4fc', accent: '#a9c2ff' };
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

function SmartphoneAccess({ local }: { local: number }) {
  const choices = ['Demo Project A', 'Demo Subsite B', 'Demo Project C'];
  return <Enter frame={local}>
    <Card style={{ width: 1090, padding: '25px 33px 21px', boxShadow: '0 12px 37px #1d305532' }}>
      <Txt size={37} weight={800}>New Smartphone</Txt>
      <div style={{ display: 'flex', gap: 37, marginTop: 10, borderBottom: `1px solid ${uiLine}` }}>
        <Txt size={24} color={theme.sub}>Details</Txt>
        <div style={{ borderBottom: `4px solid ${uiBlue}`, padding: '0 9px 5px' }}><Txt size={24} color={uiBlue}>Access</Txt></div>
      </div>
      <div style={{ background: '#e9edf3', padding: '12px 19px', marginTop: 21 }}><Txt size={24}>⌕　Search</Txt></div>
      <div style={{ display: 'grid', gridTemplateColumns: '72px 1fr 240px', padding: '13px 10px', borderBottom: `1px solid ${uiLine}` }}>
        <span /><Txt size={24} weight={800}>Subsite &amp; Project</Txt><Txt size={24} weight={800}>Type</Txt>
      </div>
      {choices.map((name, index) => {
        const chosen = index === 0 && local >= 54;
        return <div key={name} style={{
          display: 'grid', gridTemplateColumns: '72px 1fr 240px', alignItems: 'center', padding: '14px 10px',
          borderBottom: `1px solid ${uiLine}`, background: chosen ? '#f2f6ff' : '#fff',
        }}>
          <div style={{ width: 23, height: 23, marginLeft: 10, borderRadius: '50%', border: `2px solid ${chosen ? uiBlue : '#737f92'}`, display: 'grid', placeItems: 'center' }}>
            {chosen && <div style={{ width: 12, height: 12, background: uiBlue, borderRadius: '50%' }} />}
          </div>
          <Txt size={25}>{name}</Txt><Txt size={23} color={theme.sub}>{index === 1 ? 'Subsite' : 'Project'}</Txt>
        </div>;
      })}
      <div style={{ display: 'flex', justifyContent: 'end', alignItems: 'center', gap: 19, marginTop: 16 }}>
        <Txt size={21} color={theme.sub}>Cancel</Txt><Txt size={21} color={theme.sub}>Back</Txt>
        <div style={{ border: `1px solid ${uiLine}`, padding: '9px 12px', borderRadius: 7 }}><Txt size={20} color={uiBlue}>Save and Create Another</Txt></div>
        <Action label="Save" at={113} local={local} size={26} />
      </div>
    </Card>
  </Enter>;
}

function Create({ current }: { current: number }) {
  const [pickAt, detailsAt, accessAt] = script.scenes[3].cues.map((cue) => Math.round(cue.at * FPS));
  if (current < detailsAt) return <Enter frame={current-pickAt+8} slideX={-48}><DevicesWeb local={current-pickAt} mode="pick" /></Enter>;
  if (current < accessAt) return <SmartphoneDetails local={current-detailsAt} />;
  return <SmartphoneAccess local={current-accessAt} />;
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
  const sourceX = rowLeft + 550;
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
            ? <DevicesWeb local={local} mode="code" width={sharedLaptopWidth} />
            : <DevicesWeb local={local} mode="report" width={sharedLaptopWidth} />}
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

const recapSteps = [
  { label: 'Install', hint: 'Play Store', color: '#176dbe', fill: '#dcefff', icon: 'download' },
  { label: 'Create', hint: 'New Smartphone', color: '#6a40c5', fill: '#eee3ff', icon: 'create' },
  { label: 'Find the code', hint: 'Devices grid', color: '#08796a', fill: '#d8f5ec', icon: 'search' },
  { label: 'Register', hint: '360 Plus app', color: '#b04b53', fill: '#ffe8e3', icon: 'check' },
] as const;

function StepIcon({ kind, color }: { kind: typeof recapSteps[number]['icon']; color: string }) {
  if (kind === 'download') return <IcArrowDown size={63} color={color} />;
  if (kind === 'create') return <IcDoc size={63} color={color} />;
  if (kind === 'check') return <IcCheck size={63} color={color} />;
  return <svg width={63} height={63} viewBox="0 0 64 64" fill="none" stroke={color} strokeWidth={5} strokeLinecap="round">
    <circle cx="27" cy="26" r="15" /><path d="M38 38l14 14" />
  </svg>;
}

function Recap({ local }: { local: number }) {
  const line = snap(local - 13, 51);
  return <div style={{
    width: 1410, position: 'relative', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
    alignItems: 'start', marginTop: 94, textAlign: 'center',
  }}>
    <div style={{
      position: 'absolute', left: '12.5%', top: 70, width: `${75 * line}%`, height: 8,
      borderRadius: 9, background: 'linear-gradient(90deg,#7ebdff,#b59bff,#81d6ba,#ffad9e)',
    }} />
    {recapSteps.map(({ label, hint, color, fill, icon }, index) => (
      <Enter key={label} frame={local} delay={index * 14}>
        <div style={{
          width: 145, height: 145, borderRadius: 73, background: fill, margin: '0 auto',
          border: '7px solid #fff', boxSizing: 'border-box', boxShadow: '0 10px 27px #273c6e25',
          display: 'grid', placeItems: 'center', transform: `translateY(${Math.sin(local / 15 + index) * 4}px)`,
        }}><StepIcon kind={icon} color={color} /></div>
        <div style={{ marginTop: 24 }}><Txt size={41} color={color} weight={800}>{label}</Txt></div>
        <div style={{ marginTop: 9 }}><Txt size={27} color={theme.sub}>{hint}</Txt></div>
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
        <Txt size={80} color={sceneColors[1]} weight={800}>Install 360 Plus</Txt>
        <div style={{ marginTop: 22 }}><Txt size={43} color={theme.sub}>Open the Play Store on your Android phone.</Txt></div>
      </Enter>
      <Enter frame={local} delay={10}><Phone local={local} mode="store" /></Enter>
    </div>;
    case 2: return <Enter frame={local} slideX={-62}><DevicesWeb local={local} mode="navigate" /></Enter>;
    case 3: return <Create current={frame} />;
    case 4: return <Enter frame={local}><DevicesWeb local={local} mode="new" /></Enter>;
    case 5: return <>
      <Enter frame={local}><DevicesWeb local={local} mode="code" /></Enter>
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

const sceneColors = ['#80abff', '#087a73', '#244be8', '#6341cb', '#087587', '#683abe', '#2358c5', '#964384', '#147653', '#593ab1'];

function LightStage({ frame, dark, accent }: { frame: number; dark: boolean; accent: string }) {
  const drift = Math.sin(frame / 77);
  return <AbsoluteFill style={{
    overflow: 'hidden', background: dark
      ? 'linear-gradient(142deg,#14264b 0%,#203d79 58%,#3c3076 100%)'
      : 'linear-gradient(124deg,#fafdff 0%,#edf5ff 43%,#fbf2ff 76%,#fff5e8 100%)',
  }}>
    <div style={{ position: 'absolute', inset: 0, opacity: dark ? 0.19 : 0.3,
      background: 'radial-gradient(circle at 10% 18%,#7cded6,transparent 34%), radial-gradient(circle at 89% 78%,#ffb76c,transparent 34%)',
      transform: `translateX(${drift * 24}px) scale(1.09)`,
    }} />
    {[0,1,2,3].map((i) => <div key={i} style={{
      position: 'absolute', left: i < 2 ? 64 + i * 51 : 1760 + (i - 2) * 55,
      top: 286 + (i % 2) * 315, width: 22 + i * 6, height: 22 + i * 6,
      border: `3px solid ${accent}`, opacity: dark ? 0.29 : 0.18,
      borderRadius: i % 2 === 0 ? '50%' : 6,
      transform: `translateY(${Math.sin(frame / 31 + i) * 15}px) rotate(${frame * 0.28 + i * 20}deg)`,
    }} />)}
  </AbsoluteFill>;
}

function FullGuide() {
  const frame = useCurrentFrame();
  const index = script.scenes.filter((scene) => Math.round(scene.start * FPS) <= frame).length - 1;
  const scene = script.scenes[index];
  const local = frame - Math.round(scene.start * FPS);
  const cue = timing.items.find((item) => frame >= item.start && frame < item.start + item.dur);
  const intro = index === 0;
  const recap = index === 9;
  const dark = intro;
  const accent = sceneColors[index];
  return <AbsoluteFill style={{ background: storyboard.pale, fontFamily }}>
    <LightStage frame={frame} dark={dark} accent={accent} />
    {intro && <div style={{ position: 'absolute', inset: '0 0 0 57%', background: 'linear-gradient(160deg,#385ca4,#6355b2)', opacity: 0.54 }} />}
    <div style={{
      position: 'absolute', top: intro ? 179 : recap ? 131 : 74, left: 160,
      right: intro ? 1020 : 160, textAlign: intro ? 'left' : 'center',
    }}>
      {(intro || recap) && <Txt size={27} color={intro ? storyboard.accent : accent}>{intro ? '360 PLUS' : '360 PLUS  /  QUICK RECAP'}</Txt>}
      {index !== 1 && <div style={{ marginTop: intro || recap ? 26 : 0 }}>
        <Enter frame={local} slideX={intro ? -50 : 0}><Txt size={intro ? 104 : recap ? 82 : 61} weight={800} color={dark ? '#fff' : accent}>{scene.title}</Txt></Enter>
      </div>}
      {intro && <div style={{ marginTop: 33 }}><Txt size={39} color={storyboard.accent}>Android registration guide</Txt></div>}
    </div>
    {!intro && !recap && <div style={{
      position: 'absolute', top: 169, left: 160, display: 'flex', alignItems: 'center', gap: 9,
      background: '#fff', borderRadius: 25, padding: '6px 14px',
    }}>
      {index === 1 ? <IcArrowDown size={23} color={accent} /> : index === 8
        ? <IcCheck size={25} color={accent} /> : <IcList size={25} color={accent} />}
      <Txt size={25} color={accent}>{stages[index]}</Txt>
    </div>}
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
          color: i >= cue.text.split(' ').length - 2 ? (dark ? storyboard.blue : accent) : '#22345b',
        }}>{word}</span>)}
      </Card>
    )}
    <div style={{ position: 'absolute', bottom: 38, left: 160, right: 160, display: 'flex', gap: 9 }}>
      {script.scenes.map((entry, i) => <div key={entry.start} style={{
        flex: 1, height: 5, borderRadius: 4, background: i <= index ? sceneColors[i] : theme.line,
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
