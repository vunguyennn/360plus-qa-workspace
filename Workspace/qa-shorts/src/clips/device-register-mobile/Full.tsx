import React from 'react';
import { AbsoluteFill, Composition, interpolate, useCurrentFrame } from 'remotion';
import { snap } from '../../anim';
import { fontFamily } from '../../font';
import { Card, Chip, IcArrowDown, IcCheck, IcDoc, IcList, Txt } from '../../kit/ui';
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

const dashboardGroups = ['All Devices', 'Cameras', 'Smartphones', 'Smartwatches', 'Trackers'];
const dashboardColors = ['#4069ee', '#008eae', '#6650d8', '#077a73', '#ae4b8a'];
const deviceOptions = ['Camera', 'Smartphone', 'Smartwatch', 'Tracker / LBS'];

function CueRing({ frame, at, left, top, hold = 36 }: { frame: number; at: number; left: number; top: number; hold?: number }) {
  const travel = snap(frame - at + 18, 18);
  const pulse = interpolate(frame, [at, at + 25], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return <>
    {travel > 0 && frame < at + hold && <div style={{
      position: 'absolute', left, top, width: 26, height: 36,
      transform: `translate(${(1 - travel) * 88}px, ${(1 - travel) * 46}px)`,
      background: '#182b63', clipPath: 'polygon(0 0, 0 93%, 31% 72%, 51% 100%, 66% 90%, 49% 60%, 92% 56%)',
    }} />}
    {pulse > 0 && pulse < 1 && <div style={{
      position: 'absolute', left, top, width: 22 + pulse * 95, height: 22 + pulse * 95,
      transform: 'translate(-50%, -50%)', borderRadius: '50%',
      border: `4px solid ${uiBlue}`, opacity: 1 - pulse,
    }} />}
  </>;
}

function DevicesPrototype({ local, picking }: { local: number; picking: boolean }) {
  const menuOpen = picking && local >= 26;
  const devicesSelected = picking || local >= 93;
  const manageActive = !picking && local >= 26;
  return <Enter frame={local} slideX={-62}>
    <div style={{ width: 1010, position: 'relative', paddingBottom: 16 }}>
      <div style={{
        background: '#edf2f9', height: 565, border: '12px solid #142446', borderRadius: '25px 25px 10px 10px',
        boxSizing: 'border-box', overflow: 'hidden', position: 'relative',
      }}>
        <div style={{ height: 51, background: '#fff', borderBottom: `1px solid ${uiLine}`, display: 'flex', alignItems: 'center', gap: 25, padding: '0 22px' }}>
          <Txt size={23} color={uiBlue} weight={800}>360° Plus</Txt>
          <div style={{ border: `1px solid ${uiLine}`, borderRadius: 5, padding: '5px 11px', width: 365 }}>
            <Txt size={16} color={theme.sub}>Search or run a command…</Txt>
          </div>
        </div>
        <div style={{ height: 33, display: 'flex', alignItems: 'center', gap: 23, background: '#fff', paddingLeft: 14 }}>
          {['Action Alerts', 'Broadcast Events', 'Customize', 'Devices', 'Event History', 'Map'].map(label => <Txt key={label} size={14} color={label === 'Devices' ? uiBlue : theme.sub}>{label}</Txt>)}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '66px 183px 1fr', height: 456 }}>
          <div style={{ borderRight: `1px solid ${uiLine}`, background: '#f7f9fd', paddingTop: 13 }}>
            {['Home', 'Reports', 'Manage', 'Settings'].map(label => <div key={label} style={{
              padding: '13px 3px', textAlign: 'center', background: label === 'Manage' && (manageActive || picking) ? '#dee8ff' : undefined,
            }}><Txt size={13} color={label === 'Manage' ? uiBlue : theme.sub}>{label}</Txt></div>)}
          </div>
          <div style={{ background: '#f5f7fc', padding: '15px 10px', borderRight: `1px solid ${uiLine}` }}>
            <Txt size={25} weight={800}>Manage</Txt>
            <div style={{ margin: '19px 0 8px' }}><Txt size={12} color={theme.sub}>DEVICES & RESOURCES</Txt></div>
            <div style={{
              borderLeft: `4px solid ${devicesSelected ? uiBlue : 'transparent'}`, background: devicesSelected ? '#dfe8ff' : '#f0f3f9',
              padding: '11px 7px', borderRadius: 3,
              boxShadow: manageActive && !devicesSelected ? '0 0 0 3px #8cabff' : undefined,
            }}><Txt size={19} color={uiBlue}>Devices</Txt></div>
            {['MAP & SHARING', 'Live Links', 'Map Elements', 'USERS & ACCESS', 'Users'].map((label,i) => <div key={label} style={{ marginTop: i === 0 || i === 3 ? 18 : 10 }}>
              <Txt size={i === 0 || i === 3 ? 12 : 15} color={theme.sub}>{label}</Txt>
            </div>)}
          </div>
          <div style={{ padding: '11px 13px', background: '#edf2f9', position: 'relative' }}>
            <Txt size={16} color={uiBlue}>Manage › Devices</Txt>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 5, margin: '11px 0 8px' }}>
              {dashboardGroups.map((label, i) => <div key={label} style={{ padding: '13px 5px', background: '#fff', borderRadius: 6, border: `1px solid ${uiLine}` }}>
                <Txt size={14} color={dashboardColors[i]} weight={800}>{label}</Txt>
              </div>)}
            </div>
            <div style={{ background: '#fff', borderRadius: 7, border: `1px solid ${uiLine}`, overflow: 'hidden' }}>
              <div style={{ display: 'flex', padding: '8px 10px', alignItems: 'center', justifyContent: 'space-between' }}>
                <Txt size={16} color={theme.sub}>Search by device name or invite code</Txt>
                <div style={{
                  width: 34, height: 34, borderRadius: 17, background: uiBlue, display: 'grid', placeItems: 'center',
                  boxShadow: picking ? '0 0 0 5px #d8e3ff' : undefined,
                }}><Txt size={24} color="#fff">+</Txt></div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1.7fr 0.8fr 1fr', padding: '9px 12px', borderTop: `1px solid ${uiLine}` }}>
                {['Device Name', 'Status', 'Fixed Asset ID'].map(label => <Txt key={label} size={15} color={theme.sub}>{label}</Txt>)}
              </div>
              {['Demo Lobby Camera', 'Field Smartphone', 'Demo Safety Watch', 'Warehouse Tracker'].map((label,index) => <div key={label} style={{
                display: 'grid', gridTemplateColumns: '1.7fr 0.8fr 1fr', alignItems: 'center',
                padding: '9px 12px', borderTop: `1px solid ${uiLine}`,
              }}>
                <Txt size={16} color={dashboardColors[index]}>{label}</Txt>
                <Txt size={14} color="#157347">Active</Txt>
                <Txt size={14} color={theme.sub}>—</Txt>
              </div>)}
            </div>
            {menuOpen && <div style={{
              position: 'absolute', right: 20, top: 117, width: 205, background: '#fff',
              border: '3px solid #76a0ff', borderRadius: 10, overflow: 'hidden', boxShadow: '0 8px 25px #29416155',
              transformOrigin: 'top right', transform: `scale(${0.92 + snap(local - 26, 12) * 0.08})`,
            }}>
              {deviceOptions.map((label, i) => <div key={label} style={{
                background: i === 1 && local >= 41 ? '#dfeaff' : '#fff', padding: '10px 12px', display: 'flex', gap: 9, alignItems: 'center',
              }}>
                <div style={{ width: 9, height: 9, borderRadius: 8, background: dashboardColors[i] }} />
                <Txt size={18} color={i === 1 ? uiBlue : theme.ink} weight={i === 1 ? 800 : 600}>{label}</Txt>
              </div>)}
            </div>}
          </div>
        </div>
        {picking ? <>
          <CueRing frame={local} at={26} left={944} top={183} hold={19} />
          <CueRing frame={local} at={65} left={894} top={260} />
        </> : <>
          <CueRing frame={local} at={32} left={39} top={191} />
          <CueRing frame={local} at={96} left={147} top={174} />
        </>}
      </div>
      <div style={{ position: 'absolute', bottom: 0, left: -23, right: -23, height: 20, background: '#607496', borderRadius: '4px 4px 24px 24px' }} />
    </div>
  </Enter>;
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
  if (phase === 0) return <DevicesPrototype local={local} picking />;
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
          {index === 0 && <Field label="Device type" value="Smartphone selected" />}
          {index === 1 && <Field label="Details" value="Device name and app selected" />}
          {index === 2 && <Enter frame={local} delay={18}>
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
    case 2: return <DevicesPrototype local={local} picking={false} />;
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
