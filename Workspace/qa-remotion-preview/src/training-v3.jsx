import React from 'react';
import {AbsoluteFill, Composition, OffthreadVideo, Sequence, interpolate, registerRoot, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

const ink = '#142c25';
const mint = '#dceee6';
const paper = '#f7f8f2';
const moss = '#235c48';

function Card({text, position, progress}) {
  return <div style={{flex: 1, display: 'flex', alignItems: 'center', padding: '24px 32px',
    minHeight: 112, borderRadius: 20, background: position === 0 ? '#fff' : mint,
    border: '1px solid #b8d1c5', color: ink, fontSize: 29, fontWeight: 650,
    lineHeight: 1.21, opacity: 0.75 + 0.25 * progress,
    transform: `translateY(${10 * (1 - progress)}px)`}}>{text}</div>;
}

function TrainingScene({scene, duration}) {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const absoluteFrame = scene.start + frame;
  const caption = scene.captions.find(({start, end}) => start <= absoluteFrame && absoluteFrame < end);
  const progress = spring({frame, fps, config: {damping: 20, stiffness: 128}});
  const sectionProgress = interpolate(absoluteFrame, [0, duration], [0, 100], {extrapolateRight: 'clamp'});
  return <AbsoluteFill style={{background: paper, color: ink, fontFamily: 'Segoe UI, Arial, sans-serif'}}>
    <div style={{position: 'absolute', top: 34, left: 58, right: 58, display: 'flex', alignItems: 'center', gap: 14,
      fontSize: 18, fontWeight: 700}}>
      <span>360 Plus</span><span style={{color: '#688578'}}> / </span><span style={{color: moss}}>{scene.section}</span>
      <span style={{marginLeft: 'auto', color: moss, fontSize: 16}}>{scene.title}</span>
    </div>
    <div style={{position: 'absolute', left: 58, right: 58, top: 76, height: 476, borderRadius: 27,
      background: 'linear-gradient(135deg,#1a4838,#102c24)', overflow: 'hidden', color: '#fff',
      boxShadow: '0 18px 44px #16312724'}}>
      {scene.footage ? <>
        <div style={{position: 'absolute', width: 728, height: 404, top: 36, right: 30, borderRadius: 16,
          background: '#fff', overflow: 'hidden', border: '1px solid #b8d1c5'}}>
          <OffthreadVideo src={staticFile(scene.footage)} muted style={{width: '100%', height: '100%', objectFit: 'contain'}}/>
        </div>
        <div style={{position: 'absolute', top: 62, left: 42, width: 326}}>
          <div style={{fontSize: 17, color: '#bde5d4', fontWeight: 650}}>QUAY MÀN HÌNH PROJECT</div>
          <h1 style={{fontSize: 45, lineHeight: 1.06, margin: '14px 0 20px'}}>{scene.headline}</h1>
          <div style={{fontSize: 25, lineHeight: 1.32}}>{scene.left}</div>
          <div style={{fontSize: 22, lineHeight: 1.32, color: '#bde5d4', marginTop: 13}}>{scene.right}</div>
        </div>
      </> : <>
        <div style={{position: 'absolute', top: 32, right: 42, fontSize: 16, color: '#bde5d4'}}>MINH HỌA QUY TRÌNH</div>
        <div style={{position: 'absolute', top: 91, left: 48, right: 48}}>
          <h1 style={{fontSize: 59, margin: 0, lineHeight: 1.08, letterSpacing: -1.6}}>{scene.headline}</h1>
        </div>
        <div style={{position: 'absolute', left: 47, right: 47, bottom: 62, display: 'flex', alignItems: 'stretch', gap: 20}}>
          <Card text={scene.left} position={0} progress={progress}/>
          <Card text={scene.right} position={1} progress={progress}/>
        </div>
      </>}
    </div>
    <div style={{position: 'absolute', left: 70, right: 70, top: 573, height: 89, display: 'grid',
      placeItems: 'center', padding: '0 25px', textAlign: 'center', color: ink,
      fontSize: 28, fontWeight: 630, lineHeight: 1.32, background: '#fff',
      borderRadius: 16, border: '1px solid #d8e2da', opacity: caption ? 1 : 0}}>{caption?.text}</div>
    <div style={{position: 'absolute', left: 58, right: 58, bottom: 23, height: 5,
      borderRadius: 3, background: '#dae8e0'}}>
      <div style={{width: `${sectionProgress}%`, height: 5, borderRadius: 3, background: '#2f8564'}}/>
    </div>
  </AbsoluteFill>;
}

function TrainingVideo({scenes, duration}) {
  return <AbsoluteFill>{scenes.map((scene) => <Sequence key={scene.start} from={scene.start}
    durationInFrames={scene.end - scene.start} name={scene.headline}>
    <TrainingScene scene={scene} duration={duration}/>
  </Sequence>)}</AbsoluteFill>;
}

function Root() {
  return <Composition id="QATrainingV3" component={TrainingVideo} width={1280} height={720} fps={24}
    durationInFrames={1} defaultProps={{scenes: [], duration: 1}}
    calculateMetadata={({props}) => ({durationInFrames: props.duration})}/>;
}

registerRoot(Root);
