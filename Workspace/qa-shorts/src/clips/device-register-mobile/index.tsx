import React from 'react';
import { AbsoluteFill, Composition, interpolate, useCurrentFrame } from 'remotion';
import { snap } from '../../anim';
import { fontFamily } from '../../font';
import { LH, LW } from '../../Landscape';
import { Backdrop } from '../../kit/Fx';
import { Card, Chip, Txt } from '../../kit/ui';
import { VoiceTrack } from '../../kit/VoiceTrack';
import { FPS, hookGrad, theme } from '../../theme';
import script from './script.en.json';
import timing from './timing.json';

const id = 'device-register-mobile-preview';
const code = 'A1B2-C3D4';
const [handoff, register] = timing.items;
const transferAt = handoff.start + Math.round(handoff.dur * 0.57);
const transferEnd = transferAt + 28;
const tapAt = register.start + 13;

const Preview: React.FC = () => {
  const frame = useCurrentFrame();
  const webIn = snap(frame, 16);
  const phoneIn = snap(frame - 10, 17);
  const move = snap(frame - transferAt, 28);
  const ripple = interpolate(frame, [tapAt, tapAt + 24], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const cueIndex = frame >= register.start ? 1 : 0;
  const cue = timing.items[cueIndex];

  return (
    <AbsoluteFill style={{ background: theme.bg, fontFamily }}>
      <Backdrop width={LW} height={LH} />
      <div style={{
        position: 'absolute', top: 80, alignSelf: 'center', background: hookGrad, color: '#fff',
        fontSize: 68, fontWeight: 800, padding: '20px 44px', borderRadius: 30,
        transform: 'translateY(' + (1 - webIn) * -14 + 'px)',
      }}>
        Register with an <span style={{ color: theme.hookKey }}>Invite Code</span>
      </div>
      <svg width={LW} height={LH} style={{ position: 'absolute' }}>
        <path d="M 788 510 C 950 400, 1070 400, 1240 510" fill="none" stroke={theme.primary}
          strokeWidth={5} strokeDasharray="6 14" strokeLinecap="round"
          opacity={snap(frame - 30, 18) * 0.55} strokeDashoffset={-frame / 2} />
      </svg>
      <Card style={{
        position: 'absolute', left: 190, top: 310, width: 630, height: 390, padding: 42,
        boxSizing: 'border-box', opacity: webIn, transform: 'translateY(' + (1 - webIn) * 28 + 'px)',
      }}>
        <Chip text="360 Plus Web" tone="grad" size={27} />
        <div style={{ marginTop: 30 }}><Txt size={52} weight={800}>Devices</Txt></div>
        <div style={{ marginTop: 24 }}><Txt size={33}>Kelly’s Smartphone</Txt></div>
        <div style={{ marginTop: 20, display: 'flex', alignItems: 'center', gap: 24 }}>
          <Txt size={32} color={theme.sub}>Invite Code</Txt>
          <Chip text={code} tone="grad" size={30} />
        </div>
      </Card>
      <Card style={{
        position: 'absolute', left: 1210, top: 230, width: 460, height: 540, padding: 28,
        boxSizing: 'border-box', border: '10px solid ' + theme.ink, borderRadius: 56,
        opacity: phoneIn, transform: 'translateY(' + ((1 - phoneIn) * 38 + Math.sin(frame / 18) * 4) + 'px)',
      }}>
        <div style={{ margin: '0 auto 39px', width: 82, height: 8, borderRadius: 8, background: theme.line }} />
        <Txt size={50} weight={800}>360 Plus</Txt>
        <div style={{ marginTop: 48, marginBottom: 12 }}><Txt size={31} color={theme.sub}>Invite Code</Txt></div>
        <div style={{
          height: 78, display: 'flex', alignItems: 'center', padding: '0 18px', borderRadius: 18,
          background: theme.soft, border: '2px solid ' + theme.line,
        }}>
          {frame >= transferEnd && <Txt size={35} weight={800}>{code}</Txt>}
        </div>
        <div style={{
          position: 'relative', marginTop: 32, textAlign: 'center', background: theme.primary,
          color: '#fff', borderRadius: 22, padding: '15px 0', fontSize: 37, fontWeight: 800,
          transform: 'scale(' + (1 - Math.sin(ripple * Math.PI) * 0.06) + ')',
        }}>
          Register
          {ripple > 0 && ripple < 1 && <div style={{
            position: 'absolute', left: '50%', top: '50%', width: 80 + 120 * ripple,
            height: 80 + 120 * ripple, border: '4px solid ' + theme.primary, borderRadius: '50%',
            opacity: 1 - ripple, transform: 'translate(-50%, -50%)',
          }} />}
        </div>
      </Card>
      {frame >= transferAt && frame < transferEnd && (
        <div style={{
          position: 'absolute', left: 573 + 669 * move, top: 548 - 77 * Math.sin(Math.PI * move) - 77 * move,
        }}><Chip text={code} tone="grad" size={32} /></div>
      )}
      <div style={{ position: 'absolute', left: 194, top: 731 }}>
        <Txt size={28} color={theme.sub}>Illustration</Txt>
      </div>
      {frame >= cue.start && frame < cue.start + cue.dur && (
        <Card style={{
          position: 'absolute', bottom: 83, alignSelf: 'center', maxWidth: 1260,
          padding: '15px 36px', textAlign: 'center', fontSize: 48, fontWeight: 800,
        }}>
          {script.sentences[cueIndex].split(' ').map((word, index) => (
            <span key={index} style={{
              display: 'inline-block', margin: '0 0.13em',
              opacity: snap(frame - cue.start - index * 2, 8),
            }}>{word}</span>
          ))}
        </Card>
      )}
      <VoiceTrack clip={id} items={timing.items} total={timing.total} musicBase={0.48}
        sfx={[{ at: transferEnd, name: 'pop', vol: 0.14 }, { at: tapAt, name: 'click', vol: 0.22 }]} />
    </AbsoluteFill>
  );
};

export const DeviceRegisterMobilePreviewComp = () => (
  <Composition id={id} component={Preview} width={LW} height={LH} fps={FPS} durationInFrames={timing.total} />
);
