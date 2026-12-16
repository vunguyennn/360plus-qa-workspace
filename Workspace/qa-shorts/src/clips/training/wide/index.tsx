import React from 'react';
import { AbsoluteFill, Composition, useCurrentFrame } from 'remotion';
import { snap } from '../../../anim';
import { fontFamily } from '../../../font';
import { LH, LW } from '../../../Landscape';
import { Backdrop } from '../../../kit/Fx';
import { Card, Chip, IcDoc, IcList, IcPerson, IcSpark, IconBox, Txt } from '../../../kit/ui';
import { VoiceTrack } from '../../../kit/VoiceTrack';
import { FPS, hookGrad, theme } from '../../../theme';
import script from './script.en.json';
import timing from './timing.json';

const id = 'training-wide-preview';
const [opening, project] = timing.items;
const resources = [
  { label: 'Product features', Icon: IcList },
  { label: 'Reference docs', Icon: IcDoc },
];

const TrainingWidePreview: React.FC = () => {
  const frame = useCurrentFrame();
  const inProject = frame >= project.start;
  const cue = inProject ? project : opening;
  const sentence = script.sentences[inProject ? 1 : 0].split(' ');
  const lines = [sentence.slice(0, 7), sentence.slice(7)];
  const panel = snap(frame + 5, 15);
  const change = snap(frame - project.start, 12);

  return (
    <AbsoluteFill style={{ background: theme.bg, fontFamily }}>
      <Backdrop width={LW} height={LH} />
      <div style={{ position: 'absolute', inset: '78px 160px auto', display: 'flex', justifyContent: 'center' }}>
        <div style={{
          background: hookGrad, color: '#fff', fontSize: 72, fontWeight: 800,
          letterSpacing: '-0.04em', lineHeight: 1.12, textAlign: 'center', borderRadius: 30,
          padding: '23px 44px', boxShadow: '0 24px 56px rgba(22,38,63,0.35)',
          transform: `translateY(${(1 - panel) * -16}px)`,
        }}>
          New to <span style={{ color: theme.hookKey }}>360 Plus QA?</span>
        </div>
      </div>
      <div style={{
        position: 'absolute', inset: '280px 160px auto', display: 'grid',
        gridTemplateColumns: '500px 1fr', gap: 32, alignItems: 'stretch',
        opacity: panel, transform: `translateY(${(1 - panel) * 24}px)`,
      }}>
        <Card style={{ padding: 38, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 25 }}>
          <IconBox size={94}><IcPerson size={54} /></IconBox>
          <Txt size={64} weight={800}>A new<br />QA tester</Txt>
          <Txt size={36} weight={600} color={theme.sub}>Where should<br />they start?</Txt>
        </Card>
        <Card style={{ overflow: 'hidden', minHeight: 476 }}>
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            background: theme.soft, borderBottom: `2px solid ${theme.line}`, padding: '18px 32px',
          }}>
            <div style={{ display: 'flex', gap: 11 }}>
              {[0, 1, 2].map((key) => (
                <div key={key} style={{ width: 15, height: 15, borderRadius: '50%', background: theme.gradTo, opacity: 0.65 }} />
              ))}
            </div>
            <Txt size={30} color={theme.primary}>Illustration</Txt>
          </div>
          <div style={{ padding: '31px 36px 32px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 24 }}>
              <IconBox size={74}>{inProject ? <IcSpark size={42} /> : <IcList size={42} />}</IconBox>
              <Txt size={52} weight={800}>{inProject ? '360 Plus knowledge hub' : 'Learning 360 Plus'}</Txt>
            </div>
            {inProject && (
              <Chip text="ChatGPT project" tone="grad" size={32} style={{
                marginBottom: 18, opacity: change, transform: `translateY(${(1 - change) * 15}px)`,
              }} />
            )}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
              {resources.map(({ label, Icon }, index) => {
                const progress = snap(frame - 7 - index * 11, 14);
                return (
                  <div key={label} style={{
                    display: 'flex', alignItems: 'center', gap: 14, padding: '25px 20px',
                    background: theme.bg, border: `2px solid ${theme.line}`, borderRadius: 22,
                    opacity: progress, transform: `translateY(${(1 - progress) * 20}px)`,
                  }}>
                    <Icon size={38} color={theme.primary} />
                    <Txt size={38}>{label}</Txt>
                  </div>
                );
              })}
            </div>
          </div>
        </Card>
      </div>
      {frame >= cue.start && frame < cue.start + cue.dur && (
        <div style={{ position: 'absolute', inset: 'auto 160px 82px', display: 'flex', justifyContent: 'center' }}>
          <Card style={{ padding: '15px 38px', textAlign: 'center', color: theme.ink, fontSize: 56, fontWeight: 800, lineHeight: 1.1 }}>
            {lines.map((words, line) => (
              <div key={line}>
                {words.map((word, index) => {
                  const progress = snap(frame - cue.start - (line * 7 + index) * 2, 9);
                  return <span key={index} style={{
                    display: 'inline-block', margin: '0 0.12em', opacity: progress,
                    transform: `translateY(${(1 - progress) * 16}px)`,
                    color: line === 1 && index >= words.length - 2 ? theme.primary : undefined,
                  }}>{word}</span>;
                })}
              </div>
            ))}
          </Card>
        </div>
      )}
      <VoiceTrack clip={id} items={timing.items} total={timing.total} musicBase={0.53}
        sfx={[{ at: 5, name: 'chime', vol: 0.18 }, { at: project.start, name: 'pop', vol: 0.14 }]} />
    </AbsoluteFill>
  );
};

export const TrainingWidePreviewComp = () => (
  <Composition id={id} component={TrainingWidePreview} width={LW} height={LH} fps={FPS} durationInFrames={timing.total} />
);
