import React from 'react';
import {AbsoluteFill, Composition, registerRoot, useCurrentFrame} from 'remotion';
import {DevicesWeb} from './clips/device-register-mobile/DevicesWeb';
import {pop, snap} from './anim';
import {VoiceTrack, type Sfx} from './kit/VoiceTrack';
import {IcCheck, IcDoc, IcList} from './kit/ui';
import script from '../flows/device-move.en.json';
import timing from '../out/device-move-timing.json';

const blue = '#2452d7';
const purple = '#693ab4';
const recap = [
  {label: 'Open Move Device', detail: 'Manage → Devices', Icon: IcList, color: blue},
  {label: 'Choose a move option', detail: 'Keep or archive the record', Icon: IcDoc, color: purple},
  {label: 'Save and verify', detail: 'Check the destination', Icon: IcCheck, color: '#008274'},
];
const options = [
  'Move the device without archiving',
  'Archive the device as part of the move process',
];
const actions = [
  {scene: 1, at: 90, x: 1145, y: 548},
  {scene: 1, at: 165, x: 1336, y: 550},
  {scene: 2, at: 52, x: 1124, y: 418},
  {scene: 2, at: 120, x: 1720, y: 558},
  {scene: 3, at: 84, x: 1310, y: 530},
  {scene: 3, at: 199, x: 1717, y: 805},
  {scene: 5, at: 68, x: 1124, y: 485},
  {scene: 6, at: 75, x: 1245, y: 685},
  {scene: 6, at: 126, x: 1717, y: 760},
  {scene: 7, at: 75, x: 1310, y: 530},
  {scene: 7, at: 164, x: 1717, y: 805},
];
const sfx: Sfx[] = [
  ...script.map((entry, index): Sfx => ({
    at: entry.start * 30 + 1,
    name: index === 0 || index === 9 ? 'chime' : index === 4 || index === 8 ? 'ding' : 'swipe',
    vol: 0.19,
  })),
  ...actions.map((action): Sfx => ({at: script[action.scene].start * 30 + action.at, name: 'click', vol: 0.22})),
];

function DeviceMoveWide() {
  const frame = useCurrentFrame();
  const scene = script.reduce((current, item, index) => frame >= item.start * 30 ? index : current, 0);
  const local = frame - script[scene].start * 30;
  const archive = scene === 5 || scene === 6;
  const access = scene === 3 || scene === 7;
  const warning = archive && scene === 6;
  const confirmed = warning && local >= 75;
  const accent = scene < 5 ? blue : purple;
  const reveal = snap(local, 14);
  const title = script[scene].title;
  const cue = timing.cues.find((entry) => frame >= entry.start && frame < entry.start + entry.dur);
  const words = cue?.text.split(' ') ?? [];
  const dialog = archive || access || scene === 2;
  const laptop = dialog || scene === 1;
  const intro = scene === 0;
  const end = scene === 9;
  const summaries: Record<number, [string, string][]> = {
    4: [['Demo Project A', 'Kelly’s Smartphone moved out'], ['Demo Project B', 'Kelly’s Smartphone · Active']],
    8: [['Demo Project A', 'Bob’s Smartphone · Archived'], ['Demo Subsite B', 'Bob’s Smartphone · Active']],
  };

  return (
    <AbsoluteFill style={{fontFamily: 'Segoe UI, sans-serif', color: intro ? '#fff' : '#172746', background: intro ? 'linear-gradient(125deg,#142446,#25418a 63%,#673ab0)' : 'linear-gradient(125deg,#edfaff,#f4eeff 65%,#fff3e5)'}}>
      <AbsoluteFill style={{background: `radial-gradient(ellipse at ${80 + Math.sin(frame / 115) * 8}% 16%, #b29aff40, transparent 47%), radial-gradient(ellipse at ${15 + Math.cos(frame / 140) * 6}% 92%, #56d1d040, transparent 41%)`}} />
      <div style={{position: 'absolute', top: 71, left: 145, right: 145, display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <strong style={{fontSize: 57, opacity: reveal, transform: `translateY(${-16 * (1 - reveal)}px)`}}>{title}</strong>
        <span style={{fontSize: 30, color: intro ? '#b7d5ff' : accent, fontWeight: 700}}>360° Plus · Move Device</span>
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
        <DevicesWeb local={0} mode="navigate" width={1060} fieldPhoneName={scene < 5 ? 'Kelly’s Smartphone' : 'Bob’s Smartphone'} />
      </div>}
      {scene === 1 && <div style={{position: 'absolute', top: 435, right: 144, width: 560, padding: 36, borderRadius: 20, background: '#fff', boxShadow: '0 16px 55px #17274636', fontSize: 35, opacity: reveal}}>
        <div style={{fontSize: 27, color: '#52607a'}}>Kelly’s Smartphone · Row menu (…)</div>
        <div style={{color: blue, fontWeight: 700, marginTop: 16}}>Move Device</div>
      </div>}
      {summaries[scene] && <div style={{position: 'absolute', left: 145, right: 145, top: 335, display: 'flex', alignItems: 'center', gap: 65, opacity: reveal}}>
        {summaries[scene].map(([label, details], index) => <div key={label} style={{flex: 1, minHeight: 235, color: '#172746', background: '#fff', padding: 42, borderRadius: 24, borderTop: `7px solid ${index === 0 ? blue : purple}`, boxShadow: '0 12px 30px #1727461a', opacity: snap(local - index * 16, 14), transform: `translateY(${24 * (1 - snap(local - index * 16, 14))}px)`}}>
          <div style={{fontSize: 39, fontWeight: 750}}>{label}</div>
          <div style={{fontSize: 33, marginTop: 21, lineHeight: 1.3}}>{details}</div>
        </div>)}
        <div style={{position: 'absolute', left: '50%', transform: 'translateX(-50%)', padding: '3px 12px', borderRadius: 20, background: '#eef0ff', color: accent, fontWeight: 800, fontSize: 32, opacity: snap(local - 23)}}>→</div>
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
        <div style={{fontSize: 34, fontWeight: 750}}>Move {scene < 5 ? 'Kelly’s' : 'Bob’s'} Smartphone</div>
        <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 25, margin: '21px 0 25px', fontWeight: 700}}>
          <span style={{color: access ? '#52607a' : accent}}>① Archive</span><span style={{color: access ? accent : '#52607a'}}>② Access</span>
        </div>
        {access ? (
          <>
            {[
              ['Workspace', 'Demo Workspace'],
              ['Subsite & Project', scene === 3 ? 'Demo Project B' : 'Demo Subsite B'],
              ['Target', 'None'],
              ['Device Name', scene === 3 ? 'Kelly’s Smartphone' : 'Bob’s Smartphone'],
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
              const selected = index === (archive || (scene === 2 && local < 52) ? 1 : 0);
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
      {cue && <div style={{position: 'absolute', bottom: 68, left: 195, right: 195, textAlign: 'center', color: '#172746', fontSize: 33, lineHeight: 1.16, fontWeight: 750, padding: '14px 24px', background: '#ffffffed', borderRadius: 22}}>
        {words.map((word, index) => {
          const entrance = snap(frame - cue.start - index * 2, 9);
          return <span key={index} style={{display: 'inline-block', margin: '0 0.13em', opacity: entrance, transform: `translateY(${8 * (1 - entrance)}px)`, color: index >= words.length - 2 ? accent : undefined}}>{word}</span>;
        })}
      </div>}
      <div style={{position: 'absolute', left: 145, right: 145, bottom: 36, display: 'flex', gap: 9}}>
        {script.map((entry, index) => <div key={entry.start} style={{height: 5, borderRadius: 5, flex: 1, background: index <= scene ? (scene === 0 || scene === 9 ? '#a4c8ff' : accent) : '#95a5c355'}} />)}
      </div>
      <VoiceTrack clip="flow-device-move" items={timing.cues} total={timing.total} musicBase={0.7} sfx={sfx} />
    </AbsoluteFill>
  );
}

registerRoot(() => <Composition id="device-move-wide" component={DeviceMoveWide} width={1920} height={1080} fps={30} durationInFrames={timing.total} />);
