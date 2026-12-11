import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {snap, visible} from '../../anim';
import {fontFamily} from '../../font';
import {EndCard} from '../../kit/EndCard';
import {Backdrop} from '../../kit/Fx';
import {Hook} from '../../kit/Hook';
import {Lift} from '../../kit/Lift';
import {Pointer} from '../../kit/Pointer';
import {Sub, type SubLine} from '../../kit/Sub';
import {Card, Chip, IcCheck, IcDoc, IcList, IcQuestion, IcSpark, IconBox, Txt} from '../../kit/ui';
import {grad, safe, theme} from '../../theme';
import {chapters, storyboard, type Row, type Shot} from './storyboard';
import timing from './timing.json';

export const TOTAL = timing.total;
export const beats = timing.scenes.flatMap((scene, chapter) => scene.beats.map((beat, part) => {
  if (scene.beats.length !== storyboard[chapter].length) {
    throw new Error(`Chapter ${chapter} has ${scene.beats.length} narration passages and ${storyboard[chapter].length} visual beats`);
  }
  return {
    ...beat,
    chapter,
    part,
    entry: part === 0 ? scene.from : beat.from - 6,
    exit: scene.beats[part + 1] ? scene.beats[part + 1].from - 6 : scene.to,
    shot: storyboard[chapter][part],
  };
}));

const captions: SubLine[] = beats.map(({from, frames, shot}, index) => ({
  start: from + 2,
  end: Math.min(from + frames, from + 155, (beats[index + 1]?.from ?? TOTAL) - 16),
  text: shot.caption,
  tone: shot.style === 'compare' ? 'grad' : 'card',
}));

const Browser: React.FC<{shot: Shot; reveal: number}> = ({shot, reveal}) => {
  const [reference, input, result] = shot.clock!;
  const inputShown = reveal > 0.4;
  return (
    <Card style={{overflow: 'hidden', height: 532}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 15, height: 86, background: theme.navy, padding: '0 27px'}}>
        {[theme.gradTo, theme.subKeyOnGrad, theme.soft].map(color => (
          <div key={color} style={{width: 13, height: 13, borderRadius: 13, background: color}} />
        ))}
        <Txt size={28} color="white" style={{marginLeft: 12}}>360° Plus · Broadcast Event</Txt>
        <Chip text="Minh họa" size={22} style={{marginLeft: 'auto'}} />
      </div>
      <div style={{padding: '30px 32px'}}>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
          <Txt size={37}>Schedule for Later</Txt>
          <Chip text={`QA · ${reference}`} size={24} />
        </div>
        <div style={{marginTop: 26, height: 202, border: `2px solid ${theme.line}`, borderRadius: 18, background: theme.card, padding: '16px 20px', boxSizing: 'border-box'}}>
          <Txt size={27} color={theme.sub}>Scheduled date and time</Txt>
          <div style={{marginTop: 12, padding: '12px 16px', background: theme.soft, borderRadius: 14}}>
            <Txt size={46} style={{fontVariantNumeric: 'tabular-nums'}}>{inputShown ? input : '––:––'}</Txt>
          </div>
          {inputShown && result === 'error' && (
            <Txt size={25} color={theme.warn} style={{marginTop: 10}}>Scheduled date and time must be in the future</Txt>
          )}
          {inputShown && result === 'future' && (
            <Txt size={25} color={theme.ok} style={{marginTop: 10}}>Giá trị hợp lệ trên form</Txt>
          )}
        </div>
        <div style={{marginTop: 28, display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <Chip text="Save as Draft" size={26} />
          <Chip text="Schedule" size={26} tone="grad" />
        </div>
      </div>
    </Card>
  );
};

const Rows: React.FC<{rows: Row[]; frame: number; start: number; style: Shot['style']}> = ({rows, frame, start, style}) => (
  <div style={{display: 'grid', gap: 15}}>
    {rows.map(([label, text, tone = 'soft'], index) => {
      const p = snap(frame - start - index * 11);
      return (
        <Card key={label + text} style={{
          padding: style === 'browser' ? '17px 22px' : '21px 24px', display: 'flex', alignItems: 'center', gap: 19,
          opacity: p, transform: `translateY(${24 * (1 - p)}px) scale(${0.94 + 0.06 * p})`,
          background: style === 'compare' && tone === 'warn' ? theme.warnBg : theme.card,
        }}>
          <IconBox size={55} tone={tone}>
            {tone === 'ok' ? <IcCheck size={28} color={theme.ok} /> : tone === 'warn' ? <IcQuestion size={29} color={theme.warn} /> :
              style === 'document' ? <IcDoc size={28} color={theme.primary} /> : <IcList size={28} color={theme.primary} />}
          </IconBox>
          <div style={{minWidth: 0}}>
            <Txt size={25} color={tone === 'warn' ? theme.warn : theme.primary}>{label}</Txt>
            <Txt size={style === 'browser' ? 31 : 37} style={{marginTop: 5}}>{text}</Txt>
          </div>
        </Card>
      );
    })}
  </div>
);

const Scene: React.FC<{beat: typeof beats[number]}> = ({beat}) => {
  const f = useCurrentFrame();
  const {shot, entry, exit, from, frames, chapter, part} = beat;
  const arrival = snap(f - entry, 14);
  const opacity = f < exit - 7 ? arrival : visible(f, entry, exit, 7);
  const click = from + (chapter === 6 && part === 1 ? 70 : 19);
  const reveal = snap(f - click, 14);
  const boost = (chapter === 6 && part === 1) || (chapter === 9 && part === 0);
  const frame = (
    <div style={{position: 'absolute', top: 346, left: safe.x0, width: safe.w}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 13, minHeight: 50}}>
        {chapter > 0 && chapter <= 10 ? <Chip text={String(chapter).padStart(2, '0')} size={26} tone="grad" /> : <IcSpark color={theme.primary} size={31} />}
        <Txt size={28} color={theme.primary}>{chapters[chapter]}</Txt>
      </div>
      <Txt size={62} weight={800} style={{margin: '20px 0 25px'}}>{shot.title}</Txt>
      {shot.style === 'browser' && <Browser shot={shot} reveal={reveal} />}
      {shot.style === 'message' && (
        <div style={{width: '100%', height: 5, borderRadius: 10, background: grad, marginBottom: 20}} />
      )}
      {shot.style === 'cases' && (
        <div style={{display: 'flex', justifyContent: 'space-between', padding: '0 10px 17px'}}>
          <Txt size={23} color={theme.sub}>TEST CASE</Txt><Txt size={23} color={theme.sub}>EXPECTED RESULT</Txt>
        </div>
      )}
      <div style={{marginTop: shot.style === 'browser' ? 18 : 0}}>
        <Rows rows={shot.rows} frame={f} start={from + (shot.style === 'browser' ? 95 : 3)} style={shot.style} />
      </div>
    </div>
  );
  return (
    <>
      <AbsoluteFill style={{opacity, transform: `translateY(${(1 - arrival) * 24}px)`}}>{frame}</AbsoluteFill>
      {shot.style === 'browser' && <Pointer wps={[
        {at: click - 15, x: 790, y: 615}, {at: click, x: 706, y: 805, click: true},
        {at: click + 23, x: 706, y: 805},
      ]} />}
      {boost && (
        <Lift rect={{x: 173, y: 719, w: 734, h: 202}} from={click + 28} to={Math.min(click + 100, from + frames)} radius={18}>
          {frame}
        </Lift>
      )}
      {chapter > 0 && chapter <= 10 && (
        <div style={{position: 'absolute', left: safe.x0, top: 1490, width: safe.w}}>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(10, 1fr)', gap: 9}}>
            {Array.from({length: 10}, (_, index) => (
              <div key={index} style={{height: 8, borderRadius: 10, background: index < chapter ? theme.primary : theme.line}} />
            ))}
          </div>
          <Txt size={22} color={theme.sub} style={{marginTop: 14, textAlign: 'center'}}>Broadcast Event · {chapter}/10</Txt>
        </div>
      )}
    </>
  );
};

export const BroadcastVerification: React.FC = () => {
  const f = useCurrentFrame();
  const beat = beats.find(({entry, exit}) => f >= entry && f < exit);
  return (
    <AbsoluteFill style={{background: theme.bg, fontFamily}}>
      <Backdrop />
      {beat && <Scene beat={beat} />}
      <Hook text="15:30, *build*|sao rồi?" until={48} />
      <Sub lines={captions} hideUntil={48} />
      <EndCard start={timing.endStart} brand="360° Plus" tagline="Từ yêu cầu đến bằng chứng" pill="Broadcast Event" cta="Xác minh build với Codex" />
    </AbsoluteFill>
  );
};
