import React from 'react';
import { AbsoluteFill, Composition, useCurrentFrame } from 'remotion';
import { snap } from '../../../anim';
import { fontFamily } from '../../../font';
import { LH, LW } from '../../../Landscape';
import { Backdrop, Sparkles } from '../../../kit/Fx';
import { Card, Chip, IcCheck, IcDoc, IcList, IcQuestion, IconBox, Txt } from '../../../kit/ui';
import { P, PIcon, ProductScale, ProductWindow } from '../../../kit/p360';
import { VoiceTrack } from '../../../kit/VoiceTrack';
import { FPS, hookGrad, theme } from '../../../theme';
import script from './script.en.json';
import timing from './timing.json';
import shortScript from './script.15s.en.json';
import shortTiming from './timing.15s.json';

const id = 'bcevent-wide-preview-en';
const shortId = 'bcevent-wide-preview-15s-en';
const productWidth = 1580;
const panel = {
  title: 'Alert Center',
  groups: [{ items: [
    { label: 'Broadcast Events', icon: 'bell' as const, active: true },
    { label: 'Insights & KPIs', icon: 'chart' as const },
    { label: 'Info Alerts', icon: 'alertbox' as const },
    { label: 'Action Alerts', icon: 'list' as const },
  ] }],
};

const checks = [
  { title: 'Schedule for Later', detail: 'Choose a send time', icon: 'watch' },
  { title: '14:30', detail: 'Valid future time', icon: 'check' },
  { title: '13:30', detail: 'Past time. Show a field error.', icon: 'alertbox' },
  { title: 'Save as Draft', detail: 'Leave the send time blank', icon: 'list' },
] as const;

const Field: React.FC<{ label: string; children: React.ReactNode; highlight?: boolean; invalid?: boolean }> = ({
  label, children, highlight, invalid,
}) => (
  <div>
    <div style={{ fontWeight: 700, fontSize: 25, marginBottom: 10 }}>{label}</div>
    <div style={{
      minHeight: 66, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 20px', background: P.card, fontSize: 32,
      border: `2px solid ${invalid ? P.red : highlight ? P.blue : P.line}`,
      boxShadow: highlight ? `0 0 0 5px ${P.blueSoft}` : undefined,
    }}>{children}</div>
  </div>
);

const BroadcastEventWindow: React.FC<{ phase: number; progress: number }> = ({ phase, progress }) => {
  const invalid = phase === 2;
  const draft = phase === 3;
  const time = phase === 1 ? '14:30' : invalid ? '13:30' : 'Select date and time';

  return (
    <ProductWindow rail="Alert Center" panel={panel} crumbs={['Alert Center', 'Broadcast Events']}
      shortcuts={['Broadcast Events', 'Action Alerts']} clock="14:00">
      <div style={{ padding: '32px 38px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 30 }}>
          <div style={{ fontSize: 47, fontWeight: 700 }}>Broadcast Event</div>
          <div style={{ background: P.blueSoft, color: P.blueDeep, borderRadius: 8, padding: '10px 18px', fontSize: 24, fontWeight: 700 }}>
            Illustration
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 375px', gap: 28 }}>
          <div style={{ background: P.card, borderRadius: 14, padding: 30, minHeight: 490 }}>
            <div style={{ display: 'grid', gap: 25 }}>
              <Field label="Event title">Morning drill</Field>
              <Field label="Send time" highlight={phase === 0}>
                Schedule for Later <PIcon name="chev" size={28} color={P.sub} />
              </Field>
              <div style={{ minHeight: 143 }}>
                <Field label="Scheduled date and time" highlight={phase === 1} invalid={invalid}>
                  <span style={{ color: phase === 1 || invalid ? P.ink : P.sub }}>{time}</span>
                  <PIcon name="watch" size={32} color={invalid ? P.red : P.sub} />
                </Field>
                {invalid && <div style={{
                  marginTop: 13, fontSize: 25, fontWeight: 700, color: P.red, opacity: progress,
                }}>Scheduled date and time must be in the future</div>}
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <div style={{
                padding: '14px 24px', fontSize: 27, fontWeight: 700, borderRadius: 10,
                border: `2px solid ${P.blue}`, background: draft ? P.blue : P.card,
                color: draft ? P.card : P.blue, boxShadow: draft ? `0 0 0 6px ${P.blueSoft}` : undefined,
              }}>Save as Draft</div>
            </div>
          </div>
          <div style={{ background: P.card, borderRadius: 14, padding: '27px 24px', alignSelf: 'start' }}>
            <div style={{ fontSize: 29, fontWeight: 700, marginBottom: 12 }}>What to verify</div>
            <div style={{ fontSize: 23, color: P.sub, marginBottom: 19 }}>
              {draft ? 'Time zone from User Profile' : 'Reference time: 14:00'}
            </div>
            {checks.map((check, index) => {
              const current = phase === index;
              const color = index === 2 && current ? P.red : current ? P.blueDeep : P.ink;
              return (
                <div key={check.title} style={{
                  display: 'grid', gridTemplateColumns: '34px 1fr', alignItems: 'start', gap: 10,
                  borderRadius: 11, padding: '13px 10px', marginTop: 6,
                  background: current && index === 2 ? '#FFF2F0' : current ? P.blueSoft : P.card,
                  color,
                }}>
                  <PIcon name={check.icon} size={27} color={color} />
                  <div>
                    <div style={{ fontSize: 27, fontWeight: 700 }}>{check.title}</div>
                    {current && <div style={{ color: P.sub, fontSize: 21, marginTop: 5, opacity: progress }}>{check.detail}</div>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </ProductWindow>
  );
};

const BroadcastWidePreview: React.FC<{ short?: boolean }> = ({ short }) => {
  const voice = short ? shortTiming.items : timing.items;
  const copy = short ? shortScript : script;
  const frame = useCurrentFrame();
  const phase = Math.max(0, voice.filter(({ start }) => start <= frame).length - 1);
  const cue = voice[phase];
  const caption = frame >= cue.start && frame < cue.start + cue.dur ? copy.sentences[phase] : '';
  const enter = snap(frame + 8, 17);
  const progress = snap(frame - cue.start + 5, 14);
  const words = caption.split(' ');

  return (
    <AbsoluteFill style={{ background: theme.bg, fontFamily }}>
      <Backdrop width={LW} height={LH} />
      <div style={{ position: 'absolute', top: 43, width: LW, display: 'flex', justifyContent: 'center' }}>
        <div style={{
          background: hookGrad, borderRadius: 27, color: '#fff', padding: '16px 40px',
          fontSize: 61, lineHeight: 1.1, fontWeight: 800, letterSpacing: '-0.04em',
          boxShadow: '0 18px 48px rgba(22,38,63,.28)',
        }}>Schedule a <span style={{ color: theme.hookKey }}>Broadcast Event</span></div>
      </div>
      {short ? (
        <>
          <div style={{ position: 'absolute', top: 300, left: 174, width: 750 }}>
            {checks.map((check, index) => {
              const active = index === phase;
              const reveal = snap(frame - 4 - index * 10, 13);
              return <div key={check.title} style={{
                display: 'flex', alignItems: 'center', gap: 20, marginBottom: 14, opacity: reveal,
                transform: `translateX(${(1 - reveal) * -28}px)`,
                color: active ? theme.primary : theme.ink, fontWeight: 800, fontSize: 42,
              }}>
                <IconBox size={63} tone={active ? 'grad' : 'soft'}>
                  <IcList size={32} color={active ? '#fff' : theme.primary} />
                </IconBox>{check.title}
              </div>;
            })}
            <div style={{ width: 600, height: 8, borderRadius: 9, background: theme.line, marginTop: 25 }}>
              <div style={{ width: `${frame / (copy.durationInFrames - 1) * 100}%`, height: 8, borderRadius: 9, background: theme.primary }} />
            </div>
          </div>
          <div style={{ position: 'absolute', top: 285, left: 915, width: 810, opacity: enter,
            transform: `translateY(${Math.sin(frame / 14) * 7 + (1 - enter) * 30}px) rotate(-2deg)` }}>
            <Card style={{ padding: 42, minHeight: 412 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
                <IconBox size={84}><IcDoc size={46} /></IconBox>
                <Txt size={52} weight={800}>Broadcast Event</Txt>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 26, marginTop: 48,
                opacity: progress, transform: `translateY(${(1 - progress) * 22}px) scale(${0.94 + 0.06 * progress})` }}>
                <IconBox size={88} tone={phase === 2 ? 'warn' : phase === 1 ? 'ok' : 'soft'}>
                  {phase === 2 ? <IcQuestion color={theme.warn} size={46} /> : phase === 1
                    ? <IcCheck color={theme.ok} size={46} /> : <IcList color={theme.primary} size={46} />}
                </IconBox>
                <Txt size={phase === 1 || phase === 2 ? 93 : 56} weight={800}>{checks[phase].title}</Txt>
              </div>
              {(phase === 1 || phase === 2) && <Txt size={30} color={theme.sub} style={{ marginTop: 18 }}>Reference time · 14:00</Txt>}
              <Chip text="Illustration" size={23} style={{ position: 'absolute', bottom: 28, right: 36 }} />
            </Card>
          </div>
          <div style={{
            position: 'absolute', top: 738, left: 958,
            opacity: progress, transform: `translateY(${(1 - progress) * 24}px) rotate(2deg)`,
          }}><Chip text={checks[phase].detail} size={37} tone={phase === 2 ? 'warn' : phase === 1 ? 'ok' : 'soft'} /></div>
          {phase === 1 && <Sparkles x={1650} y={612} from={cue.start + 10} />}
        </>
      ) : <AbsoluteFill style={{ opacity: enter, transform: `translateY(${(1 - enter) * 18}px)` }}>
        <ProductScale width={productWidth} x={(LW - productWidth) / 2} y={154}>
          <BroadcastEventWindow phase={phase} progress={progress} />
        </ProductScale>
      </AbsoluteFill>}
      {caption && (
        <div style={{
          position: 'absolute', top: 914, insetInline: 160, display: 'flex', justifyContent: 'center', alignItems: 'start',
        }}>
          <div style={{
            maxWidth: 1440, background: theme.card, borderRadius: 23, padding: '12px 36px',
            textAlign: 'center', textWrap: 'balance',
            fontSize: 45, lineHeight: 1.16, letterSpacing: '-0.025em', color: theme.ink,
            fontWeight: 800, boxShadow: `0 10px 30px ${theme.shadow}`,
          }}>
            {words.map((word, index) => {
              const pop = snap(frame - cue.start - index * 2, 9);
              return <span key={index} style={{
                display: 'inline-block', marginInline: '0.12em', opacity: pop,
                color: index >= words.length - 2 ? theme.primary : undefined,
                transform: `translateY(${(1 - pop) * 9}px)`,
              }}>{word}</span>;
            })}
          </div>
        </div>
      )}
      <VoiceTrack clip={short ? shortId : id} items={voice} total={copy.durationInFrames} musicBase={0.65} sfx={[
        { at: 4, name: 'chime', vol: 0.20 },
        ...voice.slice(1).map(({ start }) => ({ at: start, name: 'pop' as const, vol: 0.15 })),
      ]} />
    </AbsoluteFill>
  );
};

export const BroadcastWidePreviewComp = () => (
  <>
    <Composition id={id} component={BroadcastWidePreview} width={LW} height={LH} fps={FPS} durationInFrames={script.durationInFrames} />
    <Composition id={shortId} component={() => <BroadcastWidePreview short />} width={LW} height={LH}
      fps={FPS} durationInFrames={shortScript.durationInFrames} />
  </>
);
