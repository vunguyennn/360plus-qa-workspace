import React from 'react';
import {AbsoluteFill, Composition, registerRoot, useCurrentFrame} from 'remotion';
import {DevicesWeb} from './clips/device-register-mobile/DevicesWeb';
import {pop, snap} from './anim';
import {VoiceTrack, type Sfx} from './kit/VoiceTrack';
import {IcCheck, IcDoc, IcList} from './kit/ui';
import timing from '../out/device-move-v4-timing.json';

const script = timing.scenes;

const blue = '#2452d7';
const purple = '#693ab4';
const sceneSteps = [
  'Device Management', 'Select a device', 'Compare both options', 'Without archiving',
  'Without archiving', 'Verify assignment', 'Verify destination', 'With archiving',
  'With archiving', 'With archiving', 'Verify assignment', 'Verify destination',
  'Verify source archive', 'Post-move checklist',
];
const recap = [
  {label: 'Manage → Devices', detail: 'Check Subsite/Project', Icon: IcList, color: blue},
  {label: 'Destination → Devices', detail: 'Confirm the Active record', Icon: IcCheck, color: '#008274'},
  {label: 'Original Project → Devices', detail: 'Confirm Archived, if selected', Icon: IcDoc, color: purple},
];
const options = [
  'Move the device without archiving',
  'Archive the device as part of the move process',
];
const actions = [
  {scene: 1, at: 90, x: 1145, y: 548},
  {scene: 1, at: 165, x: 1336, y: 550},
  {scene: 3, at: 52, x: 1124, y: 418},
  {scene: 3, at: 120, x: 1720, y: 558},
  {scene: 4, at: 84, x: 1310, y: 530},
  {scene: 4, at: 199, x: 1717, y: 805},
  {scene: 7, at: 68, x: 1124, y: 485},
  {scene: 8, at: 75, x: 1245, y: 685},
  {scene: 8, at: 126, x: 1717, y: 760},
  {scene: 9, at: 75, x: 1310, y: 530},
  {scene: 9, at: 164, x: 1717, y: 805},
  {scene: 5, at: 183, x: 1430, y: 526},
  {scene: 6, at: 156, x: 1310, y: 523},
  {scene: 10, at: 189, x: 1430, y: 526},
  {scene: 11, at: 145, x: 1310, y: 523},
  {scene: 12, at: 226, x: 1310, y: 523},
];
const checks: Record<number, {scope: 'Manage' | 'Project' | 'Subsite'; destination: string; phone: string; archived?: boolean}> = {
  5: {scope: 'Manage', destination: 'Demo Project B', phone: 'Kelly’s Smartphone'},
  6: {scope: 'Project', destination: 'Demo Project B', phone: 'Kelly’s Smartphone'},
  10: {scope: 'Manage', destination: 'Demo Subsite B', phone: 'Bob’s Smartphone'},
  11: {scope: 'Subsite', destination: 'Demo Subsite B', phone: 'Bob’s Smartphone'},
  12: {scope: 'Project', destination: 'Demo Project A', phone: 'Bob’s Smartphone - Archived', archived: true},
};
const sfx: Sfx[] = [
  ...script.map((entry, index): Sfx => ({
    at: entry.start * 30 + 1,
    name: index === 0 || index === 13 ? 'chime' : checks[index] ? 'ding' : 'swipe',
    vol: 0.19,
  })),
  ...actions.map((action): Sfx => ({at: script[action.scene].start * 30 + action.at, name: 'click', vol: 0.22})),
];

function DeviceMoveWide() {
  const frame = useCurrentFrame();
  const scene = script.reduce((current, item, index) => frame >= item.start * 30 ? index : current, 0);
  const local = frame - script[scene].start * 30;
  const archive = scene === 7 || scene === 8;
  const access = scene === 4 || scene === 9;
  const warning = scene === 8;
  const confirmed = warning && local >= 75;
  const accent = scene < 7 ? blue : purple;
  const reveal = snap(local, 14);
  const title = script[scene].title;
  const cue = timing.captions.find((entry) => frame >= entry.start && frame < entry.start + entry.dur);
  const words = cue?.text.split(' ') ?? [];
  const dialog = archive || access || scene === 3;
  const laptop = dialog || scene === 1;
  const intro = scene === 0;
  const end = scene === 13;
  const check = checks[scene];
  const action = actions.find((entry) => entry.scene === scene && Math.abs(local - entry.at) < 23);
  const spotlight = action ? Math.max(0, 1 - Math.abs(local - action.at) / 23) : 0;
  const flowProgress = frame / (timing.total - 1);

  return (
    <AbsoluteFill style={{fontFamily: 'Segoe UI, sans-serif', color: intro ? '#fff' : '#172746', background: intro ? 'linear-gradient(125deg,#142446,#25418a 63%,#673ab0)' : 'linear-gradient(125deg,#edfaff,#f4eeff 65%,#fff3e5)'}}>
      <AbsoluteFill style={{background: `radial-gradient(ellipse at ${80 + Math.sin(frame / 115) * 8}% 16%, #b29aff40, transparent 47%), radial-gradient(ellipse at ${15 + Math.cos(frame / 140) * 6}% 92%, #56d1d040, transparent 41%)`}} />
      <div style={{position: 'absolute', width: 430, height: 430, right: -155, top: 65, opacity: intro ? 0.27 : 0.16, borderRadius: '50%', border: `2px solid ${intro ? '#cbd5ff' : accent}`, boxShadow: `0 0 0 30px ${intro ? '#cbd5ff30' : accent + '18'},0 0 0 61px ${intro ? '#cbd5ff18' : accent + '0c'}`, transform: `translateY(${22 * Math.sin(frame / 95)}px)`}} />
      <div style={{position: 'absolute', width: 280, height: 150, bottom: 110, left: -65, opacity: intro ? 0.26 : 0.16, backgroundImage: `radial-gradient(${intro ? '#b5d0ff' : accent} 1.7px, transparent 1.9px)`, backgroundSize: '18px 18px', transform: `translateY(${13 * Math.sin(frame / 85)}px) rotate(-14deg)`}} />
      <div style={{position: 'absolute', top: 71, left: 145, right: 145, display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <strong style={{fontSize: 57, opacity: reveal, transform: `translateY(${-16 * (1 - reveal)}px)`}}>{title}</strong>
        <span style={{fontSize: 30, color: intro ? '#b7d5ff' : accent, fontWeight: 700}}>360° Plus · Move Device</span>
      </div>
      <div style={{position: 'absolute', top: 150, left: 145, display: 'flex', gap: 10, alignItems: 'center', opacity: snap(local - 3), transform: `translateX(${-18 * (1 - reveal)}px)`}}>
        <span style={{display: 'inline-grid', placeItems: 'center', minWidth: 32, height: 32, borderRadius: 16, padding: '0 4px', background: intro ? '#a8c5ff' : accent, color: intro ? '#172746' : '#fff', fontSize: 18, fontWeight: 800}}>{scene + 1}</span>
        <span style={{borderRadius: 20, background: intro ? '#ffffff24' : '#fff', color: intro ? '#fff' : accent, fontSize: 22, fontWeight: 750, padding: '5px 15px'}}>{sceneSteps[scene]}</span>
      </div>
      {intro && <>
        <div style={{position: 'absolute', top: 330, left: 145, width: 640, opacity: reveal}}>
          <div style={{fontSize: 52, lineHeight: 1.14, fontWeight: 780}}>Move to another<br/>Project or Subsite</div>
          <div style={{fontSize: 30, marginTop: 30, color: '#c5dcff'}}>Move without archiving · Move and archive</div>
        </div>
        <div style={{position: 'absolute', top: 262, right: 105, opacity: snap(local - 10, 18), transform: `translateX(${40 * (1 - snap(local - 10, 18))}px)`}}>
          <DevicesWeb local={0} mode="navigate" width={855} fieldPhoneName="Kelly’s Smartphone" />
        </div>
      </>}
      {laptop && <div style={{position: 'absolute', top: 218, left: 135, opacity: reveal, transform: `translateY(${18 * (1 - reveal)}px)`}}>
        <DevicesWeb local={0} mode="navigate" width={1060} fieldPhoneName={scene < 7 ? 'Kelly’s Smartphone' : 'Bob’s Smartphone'} />
      </div>}
      {scene === 1 && <div style={{position: 'absolute', top: 435, right: 144, width: 560, padding: 36, borderRadius: 20, background: '#fff', boxShadow: '0 16px 55px #17274636', fontSize: 35, opacity: reveal}}>
        <div style={{fontSize: 27, color: '#52607a'}}>Kelly’s Smartphone · Row menu (…)</div>
        <div style={{color: blue, fontWeight: 700, marginTop: 16}}>Move Device</div>
      </div>}
      {scene === 2 && <div style={{position: 'absolute', left: 145, right: 145, top: 325, display: 'flex', alignItems: 'stretch', gap: 45}}>
        {options.map((label, index) => <div key={label} style={{flex: 1, minHeight: 240, color: '#172746', background: '#fff', padding: 38, borderRadius: 24, borderTop: `7px solid ${index === 0 ? blue : purple}`, boxShadow: '0 12px 30px #1727461a', opacity: snap(local - index * 220, 18), transform: `translateY(${24 * (1 - snap(local - index * 220, 18))}px)`}}>
          <div style={{fontSize: 32, fontWeight: 750}}>{label}</div>
          <div style={{fontSize: 27, marginTop: 25, lineHeight: 1.3}}>{index === 0 ? 'Same Active record → Destination' : 'Archived record at source → New Active record at destination'}</div>
          <div style={{display: 'flex', gap: 16, alignItems: 'center', marginTop: 28, opacity: snap(local - index * 220 - 35, 16)}}>
            <span style={{padding: '8px 13px', background: '#eef1ff', color: index ? purple : blue, borderRadius: 15, fontSize: 23, fontWeight: 750}}>{index ? 'Archived · Source' : 'Active · Source'}</span>
            <span style={{fontSize: 30, transform: `translateX(${7 * Math.sin(local / 13)}px)`}}>→</span>
            <span style={{padding: '8px 13px', background: '#e6f8ed', color: '#156341', borderRadius: 15, fontSize: 23, fontWeight: 750}}>{index ? 'New Active record' : 'Same Active record'}</span>
          </div>
        </div>)}
      </div>}
      {check && <div style={{position: 'absolute', top: 204, left: 145, opacity: reveal}}>
        <DevicesWeb local={local} mode="navigate" width={1030} fieldPhoneName={check.phone} verification={check} />
        <div style={{position: 'absolute', width: 120 * snap(local - 20, 26), left: 935, top: 321, borderTop: `3px dashed ${accent}`}} />
        <div style={{position: 'absolute', top: 133, left: 1045, width: 495, padding: 26, background: '#fff', borderRadius: 22, boxShadow: '0 12px 35px #17274630', opacity: snap(local - 24, 14), transform: `translateX(${20 * (1 - snap(local - 24, 14))}px)`}}>
          <div style={{fontSize: 25, color: '#52607a'}}>{check.scope === 'Manage' ? 'Manage → Devices' : `${check.destination} → Devices`}</div>
          <div style={{fontSize: 28, fontWeight: 750, margin: '16px 0'}}>{check.phone}</div>
          <div style={{background: '#eef2ff', borderLeft: `5px solid ${accent}`, padding: '13px 17px', borderRadius: 8}}>
            <div style={{fontSize: 23, color: '#52607a'}}>{check.scope === 'Manage' ? 'Subsite/Project' : 'Status'}</div>
            <div style={{fontSize: 30, color: accent, fontWeight: 750}}>{check.scope === 'Manage' ? check.destination : check.archived ? 'Archived' : 'Active'}</div>
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: 10, marginTop: 20, color: '#008274', fontWeight: 750, fontSize: 22, opacity: snap(local - (actions.find((entry) => entry.scene === scene)?.at ?? 150) - 8, 13)}}>
            <IcCheck size={29} color="#008274" />{check.scope === 'Manage' ? 'Destination matches' : check.archived ? 'Archive found at source' : 'Active record found'}
          </div>
        </div>
      </div>}
      {end && <>
        <div style={{position: 'absolute', top: 396, left: 410, right: 410, borderTop: '4px dashed #9aabd5'}} />
        <div style={{position: 'absolute', top: 324, left: 164, right: 164, display: 'flex', gap: 45}}>
          {recap.map(({label, detail, Icon, color}, index) => {
            const entry = snap(local - index * 22, 16);
            return <div key={label} style={{flex: 1, textAlign: 'center', opacity: entry, transform: `translateY(${20 * (1 - entry)}px)`}}>
              <div style={{width: 145, height: 145, margin: '0 auto 24px', display: 'grid', placeItems: 'center', background: '#fff', border: `4px solid ${color}`, borderRadius: '50%'}}>
                <Icon size={66} color={color} />
              </div>
              <div style={{fontSize: 32, fontWeight: 780, color}}>{label}</div>
              <div style={{fontSize: 25, marginTop: 9}}>{detail}</div>
            </div>;
          })}
        </div>
        <div style={{position: 'absolute', top: 686, left: 760, right: 760, padding: '18px 24px', textAlign: 'center', background: '#172746', color: '#fff', borderRadius: 35, fontSize: 38, fontWeight: 790, opacity: snap(local - 90, 14), transform: `scale(${0.94 + 0.06 * pop(local - 90)} )`}}>360° Plus</div>
      </>}
      {dialog && <div style={{position: 'absolute', top: 232, right: 111, width: 748, padding: '31px 39px', background: '#fff', borderRadius: 25, boxShadow: '0 16px 55px #17274636', opacity: reveal}}>
        <div style={{fontSize: 34, fontWeight: 750}}>Move {scene < 7 ? 'Kelly’s' : 'Bob’s'} Smartphone</div>
        <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 25, margin: '21px 0 25px', fontWeight: 700}}>
          <span style={{color: access ? '#52607a' : accent}}>① Archive</span><span style={{color: access ? accent : '#52607a'}}>② Access</span>
        </div>
        {access ? (
          <>
            {[
              ['Workspace', 'Demo Workspace'],
              ['Subsite & Project', scene === 4 ? 'Demo Project B' : 'Demo Subsite B'],
              ['Target', 'None'],
              ['Device Name', scene === 4 ? 'Kelly’s Smartphone' : 'Bob’s Smartphone'],
            ].map(([label, value]) => (
              <div key={label} style={{border: `2px solid ${label === 'Subsite & Project' ? accent : '#e0e6ef'}`, padding: '8px 16px', marginBottom: 10, borderRadius: 9}}>
                <div style={{fontSize: 20, color: '#52607a'}}>{label}</div>
                <div style={{fontSize: 27, marginTop: 2}}>{value}</div>
              </div>
            ))}
          </>
        ) : (
          <>
            {options.map((option, index) => {
              const selected = index === (archive || (scene === 3 && local < 52) ? 1 : 0);
              return (
                <div key={option} style={{fontSize: 25, marginBottom: 12, borderRadius: 10, padding: '11px 13px', background: selected ? accent + '14' : '#f6f8fc'}}>
                  <span style={{color: accent, marginRight: 12}}>{selected ? '◉' : '○'}</span>{option}
                </div>
              );
            })}
            {archive && (
              <>
                <div style={{border: '2px solid #e0e6ef', borderRadius: 9, padding: '10px 14px', fontSize: 24}}>Archive Name · Bob’s Smartphone - Archived</div>
                <div style={{background: '#fff1f0', color: '#922c2c', borderRadius: 8, padding: '10px 14px', fontSize: 23, margin: '12px 0'}}>Have all records been uploaded from this device?</div>
                <div style={{border: `2px solid ${accent}`, borderRadius: 9, padding: '10px 14px', fontSize: 26}}>{confirmed ? 'Archive' : 'Type Archive'}</div>
              </>
            )}
          </>
        )}
        <div style={{display: 'flex', justifyContent: 'flex-end', marginTop: 19}}>
          <div style={{fontSize: 25, fontWeight: 700, padding: '10px 26px', background: archive && !confirmed ? '#e3e7ee' : accent, color: archive && !confirmed ? '#536078' : '#fff', borderRadius: 9, transform: `scale(${confirmed ? 0.94 + 0.06 * pop(local - 75) : 1})`}}>{access ? 'Save' : 'Next'}</div>
        </div>
      </div>}
      {actions.filter((action) => action.scene === scene && local >= action.at - 15 && local < action.at + 21).map(({at, x, y}) => {
        const travel = snap(local - at + 15, 15);
        const ripple = Math.max(0, (local - at) / 21);
        return <div key={at} style={{position: 'absolute', left: x, top: y, transform: `translate(${(1 - travel) * 100}px,${(1 - travel) * 55}px)`}}>
          {local >= at && <div style={{position: 'absolute', width: 42, height: 42, left: -21, top: -21, border: `4px solid ${accent}`, borderRadius: '50%', transform: `scale(${0.45 + ripple})`, opacity: 1 - ripple}} />}
          <div style={{width: 30, height: 36, background: '#172746', clipPath: 'polygon(0 0, 0 89%, 27% 65%, 45% 100%, 61% 92%, 46% 60%, 87% 60%)'}} />
        </div>;
      })}
      {action && spotlight > 0 && <div style={{position: 'absolute', left: action.x - 37, top: action.y - 37, width: 74, height: 74, border: `2px solid ${accent}`, borderRadius: '50%', opacity: spotlight * 0.56, boxShadow: `0 0 22px ${accent}55`, pointerEvents: 'none'}} />}
      {cue && <div style={{position: 'absolute', bottom: 68, left: 195, right: 195, textAlign: 'center', color: '#172746', fontSize: 33, lineHeight: 1.16, fontWeight: 750, padding: '14px 24px', background: '#ffffffed', borderRadius: 22}}>
        {words.map((word, index) => {
          const entrance = snap(frame - cue.start - index * 2, 9);
          return <span key={index} style={{display: 'inline-block', margin: '0 0.13em', opacity: entrance, transform: `translateY(${8 * (1 - entrance)}px)`, color: index >= words.length - 2 ? accent : undefined}}>{word}</span>;
        })}
      </div>}
      <div style={{position: 'absolute', left: 145, right: 145, bottom: 36, display: 'flex', gap: 9}}>
        {script.map((entry, index) => <div key={entry.start} style={{height: 5, borderRadius: 5, flex: 1, background: index <= scene ? (scene === 0 || scene === 9 ? '#a4c8ff' : accent) : '#95a5c355'}} />)}
      </div>
      <div style={{position: 'absolute', bottom: 25, left: 145, width: 1630, height: 2, opacity: 0.65, background: '#95a5c330'}}>
        <div style={{width: `${flowProgress * 100}%`, height: '100%', background: intro ? '#a4c8ff' : accent}} />
      </div>
      <VoiceTrack clip="flow-device-move-v4" items={timing.cues} total={timing.total} musicBase={0.7} sfx={sfx} />
    </AbsoluteFill>
  );
}

registerRoot(() => <Composition id="device-move-wide" component={DeviceMoveWide} width={1920} height={1080} fps={30} durationInFrames={timing.total} />);
