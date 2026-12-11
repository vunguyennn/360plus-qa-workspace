import React from 'react';
import {AbsoluteFill, Composition, Sequence, interpolate, registerRoot, useCurrentFrame} from 'remotion';

const palette = {ink: '#152a31', muted: '#546a6e', line: '#d9e4df', paper: '#f3f6ef',
  teal: '#086457', wash: '#e5f5eb', dark: '#193836', lemon: '#d9e9a2'};
const learning = ['Foundation', 'Core Features', 'Business Rules', 'QA Testing', 'Advanced QA'];
const weeks = ['Khám phá', 'Demo', 'Đọc task', 'Viết case', 'Thực thi', 'Retest', 'Tự phụ trách', 'Review'];
const agenda = ['10′  QA mới', '15′  QA Lead', '10′  PM'];

function Tag({children}) {
  return <div style={{fontSize: 15, color: palette.teal, fontWeight: 750, marginBottom: 12}}>{children}</div>;
}

function DeviceDiagram({points}) {
  return <div style={{display: 'grid', gridTemplateColumns: '1fr 177px', gap: 18, width: '100%'}}>
    <div style={{background: '#fff', borderRadius: 16, border: '1px solid #c6dbd1', padding: 21}}>
      <div style={{fontSize: 17, fontWeight: 750, color: palette.teal}}>Devices / Smartphone</div>
      <div style={{margin: '20px 0 10px', color: palette.muted, fontSize: 15}}>Thiết bị mẫu</div>
      {['Smartphone mẫu A', 'Smartphone mẫu B'].map((name, index) =>
        <div key={name} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          padding: '12px 10px', marginBottom: 7, fontSize: 16, borderRadius: 8,
          background: index === 0 ? palette.wash : '#f5f7f4'}}>
          <span>{name}</span><span style={{color: palette.teal}}>{index === 0 ? 'Đang chọn' : '›'}</span>
        </div>)}
    </div>
    <div style={{background: palette.dark, borderRadius: 22, color: '#fff', padding: '17px 15px',
      minHeight: 217, border: '4px solid #44635b'}}>
      <div style={{height: 4, width: 36, borderRadius: 8, background: '#9fbaad', margin: '0 auto 19px'}} />
      <div style={{color: palette.lemon, fontSize: 14, fontWeight: 700}}>Thiết bị mẫu A</div>
      {points.slice(0, 3).map((line) => <div key={line} style={{fontSize: 15, lineHeight: 1.2, marginTop: 13}}>{line}</div>)}
    </div>
  </div>;
}

function Steps({points, numbered = true}) {
  return <div style={{display: 'grid', gap: 12, width: '100%'}}>
    {points.map((point, i) => <div key={point} style={{display: 'flex', gap: 15, alignItems: 'center',
      padding: '14px 20px', minHeight: 54, borderRadius: 12, fontSize: 21, fontWeight: 650,
      background: i % 2 === 0 ? '#fff' : palette.wash, border: `1px solid ${palette.line}`}}>
      {numbered && <span style={{height: 31, minWidth: 31, display: 'grid', placeItems: 'center',
        borderRadius: 24, background: palette.wash, color: palette.teal, fontSize: 15}}>{i + 1}</span>}{point}
    </div>)}
  </div>;
}

function Timeline({names, active}) {
  return <div style={{display: 'grid', gridTemplateColumns: `repeat(${names.length}, minmax(0, 1fr))`, gap: 7}}>
    {names.map((name, i) => <div key={name} style={{background: active === i ? palette.teal : '#e4eee7',
      borderRadius: 9, padding: '10px 5px', textAlign: 'center', fontWeight: 700, lineHeight: 1.13,
      fontSize: names.length > 5 ? 13 : 15, color: active === i ? '#fff' : palette.ink}}>{name}</div>)}
  </div>;
}

function Visual({scene, frame}) {
  const delay = interpolate(frame, [0, 14], [12, 0], {extrapolateRight: 'clamp'});
  const {headline, kind, points, week} = scene;
  const isWeekly = scene.section.startsWith('06.');
  return <div style={{width: 568, minHeight: 300, display: 'flex', flexDirection: 'column',
    justifyContent: 'center', transform: `translateY(${delay}px)`}}>
    {isWeekly && <div style={{marginBottom: 16}}><Timeline names={weeks} active={week - 1}/></div>}
    {kind === 'device' ? <><Tag>Sơ đồ minh họa Smartphone</Tag><DeviceDiagram points={points}/></> :
      kind === 'path' ? <><Tag>Lộ trình QA Academy</Tag><Timeline names={learning} active={learning.indexOf(headline)}/>
        {points[0] !== 'Learning Path' && <div style={{marginTop: 20}}><Steps points={points} numbered={false}/></div>}</> :
      kind === 'prompt' || kind === 'quiz' ? <div style={{background: palette.dark, color: '#fff',
        minHeight: 213, borderRadius: 20, padding: '25px 30px'}}>
        <div style={{color: palette.lemon, fontWeight: 750, fontSize: 17, marginBottom: 16}}>
          {kind === 'quiz' ? 'Câu hỏi thực hành' : 'Câu hỏi minh họa'}
        </div>
        {points.map((p) => <div key={p} style={{fontSize: 25, lineHeight: 1.27, marginBottom: 13}}>{p}</div>)}
      </div> :
      kind === 'compare' ? <><Tag>Đối chiếu thông tin</Tag><div style={{display: 'grid',
        gridTemplateColumns: '1fr 1fr', gap: 12}}>
        {points.slice(0, 2).map((p) => <div key={p} style={{background: '#fff', borderRadius: 13, padding: 18,
          minHeight: 136, border: `1px solid ${palette.line}`, fontSize: 23, fontWeight: 660,
          display: 'flex', alignItems: 'center'}}>{p}</div>)}
      </div>{points[2] && <div style={{marginTop: 14, padding: '12px 16px', background: palette.wash,
        borderRadius: 10, color: palette.teal, fontSize: 18, fontWeight: 700}}>{points[2]}</div>}</> :
      <>{kind === 'review' && <div style={{marginBottom: 16}}><Timeline names={agenda} active={/^(10|15) phút/.test(headline) ?
        (headline.includes('PM') ? 2 : headline.startsWith('15') ? 1 : 0) : -1}/></div>}
        <Steps points={points} numbered={kind !== 'review'}/></>}
  </div>;
}

function Shot({scene, duration, frame}) {
  const absolute = scene.start + frame;
  const caption = scene.captions.find(({start, end}) => start <= absolute && absolute < end);
  const week = scene.week ? `Tuần ${scene.week} · ` : '';
  return <AbsoluteFill style={{fontFamily: 'Segoe UI, Arial, sans-serif', background: palette.paper, color: palette.ink}}>
    <div style={{position: 'absolute', left: 58, top: 31, right: 58, display: 'flex', justifyContent: 'space-between',
      alignItems: 'center', color: palette.teal, fontSize: 18, fontWeight: 780}}>
      <div>360 Plus QA Academy</div><div>{scene.section}</div>
    </div>
    <div style={{position: 'absolute', left: 58, right: 58, top: 76, bottom: 161, borderRadius: 26,
      background: '#dceee4', display: 'flex', alignItems: 'center', padding: '28px 42px', gap: 38,
      border: `1px solid ${palette.line}`, overflow: 'hidden'}}>
      <div style={{flex: 1, minWidth: 0}}>
        <div style={{color: palette.teal, fontSize: 17, fontWeight: 760, marginBottom: 20}}>{week}Devices &gt; Smartphone</div>
        <div style={{fontSize: scene.headline.length > 34 ? 45 : 55, lineHeight: 1.08,
          letterSpacing: -1.4, fontWeight: 780}}>{scene.headline}</div>
      </div>
      <Visual scene={scene} frame={frame}/>
    </div>
    <div style={{position: 'absolute', top: 578, left: 69, right: 69, height: 84, padding: '0 26px',
      background: '#fff', border: `1px solid ${palette.line}`, borderRadius: 14, display: 'grid',
      placeItems: 'center', fontSize: 27, lineHeight: 1.25, fontWeight: 650, textAlign: 'center',
      opacity: caption ? 1 : 0}}>{caption?.text}</div>
    <div style={{position: 'absolute', left: 58, right: 58, bottom: 25, height: 4, background: '#dbe5d9'}}>
      <div style={{height: 4, width: `${100 * absolute / duration}%`, background: palette.teal}}/>
    </div>
  </AbsoluteFill>;
}

function TimedShot({scene, duration}) {
  const frame = useCurrentFrame();
  return <Shot scene={scene} duration={duration} frame={frame}/>;
}

function Video({scenes, duration}) {
  return <AbsoluteFill>{scenes.map((scene) => <Sequence key={scene.start} name={scene.headline}
    from={scene.start} durationInFrames={scene.end - scene.start}><TimedShot scene={scene} duration={duration}/></Sequence>)}</AbsoluteFill>;
}

function Snapshot({scenes, duration, snapshots}) {
  const frame = snapshots[useCurrentFrame()];
  const scene = scenes.find((item) => item.start <= frame && frame < item.end);
  return scene ? <Shot scene={scene} duration={duration} frame={frame - scene.start}/> : null;
}

function Root() {
  return <><Composition id="QATrainingV6" component={Video} width={1280} height={720}
    fps={24} durationInFrames={2} defaultProps={{scenes: [], duration: 2}}
    calculateMetadata={({props}) => ({durationInFrames: props.duration})}/>
    <Composition id="QATrainingV6Snapshots" component={Snapshot} width={1280} height={720}
      fps={24} durationInFrames={1} defaultProps={{scenes: [], duration: 1, snapshots: [0]}}
      calculateMetadata={({props}) => ({durationInFrames: props.snapshots.length})}/></>;
}

registerRoot(Root);
