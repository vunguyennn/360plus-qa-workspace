import React from 'react';
import {AbsoluteFill, Composition, interpolate, registerRoot, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Audio} from '@remotion/media';
import {DevicesWeb} from './clips/device-register-mobile/DevicesWeb';
import script from '../flows/device-move.en.json';
import timing from '../out/device-move-timing.json';

const blue = '#2452d7';
const purple = '#693ab4';
const options = [
  'Move the device without archiving',
  'Archive the device as part of the move process',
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
  const reveal = interpolate(local, [0, 14], [0, 1], {extrapolateRight: 'clamp'});
  const title = script[scene].title;
  const caption = timing.cues.find((cue) => frame >= cue.start && frame < cue.start + cue.dur)?.text;
  const dialog = archive || access || scene === 2;
  const laptop = dialog || scene === 1;
  const summaries: Record<number, [string, string][]> = {
    0: [['Move the same record', 'The device stays Active at the destination.'], ['Move and archive', 'Keep a record at the source and create an Active record at the destination.']],
    4: [['Demo Project A', 'Kelly’s Smartphone moved out'], ['Demo Project B', 'Kelly’s Smartphone · Active']],
    8: [['Demo Project A', 'Bob’s Smartphone · Archived'], ['Demo Subsite B', 'Bob’s Smartphone · Active']],
    9: [['Move without archiving', 'Same device record'], ['Move and archive', 'Archived record at source · New Active record at destination']],
  };

  return (
    <AbsoluteFill style={{fontFamily: 'Segoe UI, sans-serif', color: '#172746', background: 'linear-gradient(125deg,#edfaff,#f4eeff 65%,#fff3e5)'}}>
      <div style={{position: 'absolute', top: 71, left: 145, right: 145, display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <strong style={{fontSize: 57}}>{title}</strong>
        <span style={{fontSize: 30, color: accent, fontWeight: 700}}>360° Plus · Move Device</span>
      </div>
      {laptop && <div style={{position: 'absolute', top: 218, left: 135, opacity: reveal, transform: `translateY(${18 * (1 - reveal)}px)`}}>
        <DevicesWeb local={0} mode="navigate" width={1060} />
      </div>}
      {scene === 1 && <div style={{position: 'absolute', top: 435, right: 144, width: 560, padding: 36, borderRadius: 20, background: '#fff', boxShadow: '0 16px 55px #17274636', fontSize: 35, opacity: reveal}}>
        <div style={{fontSize: 27, color: '#52607a'}}>Kelly’s Smartphone · Row menu (…)</div>
        <div style={{color: blue, fontWeight: 700, marginTop: 16}}>Move Device</div>
      </div>}
      {summaries[scene] && <div style={{position: 'absolute', left: 145, right: 145, top: 335, display: 'flex', alignItems: 'center', gap: 42, opacity: reveal}}>
        {summaries[scene].map(([label, details], index) => <div key={label} style={{flex: 1, minHeight: 235, background: '#fff', padding: 42, borderRadius: 24, borderTop: `7px solid ${index === 0 ? blue : purple}`, boxShadow: '0 12px 30px #1727461a'}}>
          <div style={{fontSize: 39, fontWeight: 750}}>{label}</div>
          <div style={{fontSize: 33, marginTop: 21, lineHeight: 1.3}}>{details}</div>
        </div>)}
      </div>}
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
              const selected = index === (archive ? 1 : 0);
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
          <div style={{fontSize: 25, fontWeight: 700, padding: '10px 26px', background: archive && !confirmed ? '#e3e7ee' : accent, color: archive && !confirmed ? '#536078' : '#fff', borderRadius: 9}}>{access ? 'Save' : 'Next'}</div>
        </div>
      </div>}
      {caption && <div style={{position: 'absolute', bottom: 61, left: 195, right: 195, textAlign: 'center', fontSize: 33, lineHeight: 1.16, fontWeight: 650, padding: '14px 24px', background: '#ffffffed', borderRadius: 22}}>{caption}</div>}
      {timing.cues.map((cue) => <Sequence key={cue.file} from={cue.start} durationInFrames={cue.dur} layout="none">
        <Audio src={staticFile(`flow-device-move/${cue.file}`)} />
      </Sequence>)}
    </AbsoluteFill>
  );
}

registerRoot(() => <Composition id="device-move-wide" component={DeviceMoveWide} width={1920} height={1080} fps={30} durationInFrames={timing.total} />);
