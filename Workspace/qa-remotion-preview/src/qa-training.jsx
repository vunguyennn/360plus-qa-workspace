import React from 'react';
import {AbsoluteFill, Easing, Sequence, interpolate, spring, useCurrentFrame} from 'remotion';
import {trainingChapters} from './qa-training-story.js';

export const trainingFps=24;
export const trainingDuration=300;
const navy='#14213d', blue='#425fba', blueLight='#e9efff', lime='#e0f3ba', white='#fffefa', gray='#55647e', lilac='#e4ddfa', mint='#dcf5e9';
const ease={extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.inOut(Easing.cubic)};
const tween=(f,a,b)=>interpolate(f,[a,b],[0,1],ease);
const mix=(a,b,t)=>a+(b-a)*t;
const bridge=12;
const accents={flow:'#e4ddfa',grid:'#cfeddc',chat:'#dce7fd',calendar:'#f7e4bf',daily:'#dcf1d3',case:'#f9dfd7',pilot:'#e8ddfa'};
const dailyLabels=['Mục tiêu','Hỏi AI','Thực hành','Tự trả lời','Ghi lại'];
const palette={flow:'#f7f4ec',grid:'#eff5f0',chat:'#f0f3fb',calendar:'#faf3e8',daily:'#f4f7eb',case:'#fff1e9',pilot:'#f3edf9'};
const focusAt={flow:42,grid:47,chat:70,calendar:55,daily:53,case:59,pilot:58};
const iconsFor={flow:'route',grid:'grid',chat:'chat',calendar:'learn',daily:'check',case:'doc',pilot:'clock'};
const focusMotion=(f,start,hold)=>tween(f,start,start+11)*(1-tween(f,hold,hold+16));

function Impact({f,x,y,at,color=blue}){
  const life=(f-at)/20;
  if(life<=0||life>=1)return null;
  return <div style={{position:'absolute',left:x,top:y,width:0,height:0,pointerEvents:'none',zIndex:7}}>
    <div style={{position:'absolute',left:-10,top:-10,width:20,height:20,border:'2px solid '+color,borderRadius:'50%',opacity:1-life,transform:`scale(${1+life*3.1})`}}/>
    {Array.from({length:5},(_,i)=>{
      const angle=(i/5)*Math.PI*2;
      return <div key={i} style={{position:'absolute',left:Math.cos(angle)*life*35,top:Math.sin(angle)*life*35,width:9,height:3,background:color,borderRadius:10,opacity:1-life,transform:`rotate(${angle}rad)`}}/>;
    })}
  </div>;
}

function Badge({children,fill=blueLight}){
  return <span style={{display:'inline-block',background:fill,color:navy,borderRadius:30,padding:'7px 12px',fontSize:14,fontWeight:800}}>{children}</span>;
}

function App({title,tag,children,x=0,y=0,w=1156,h=402,style={}}){
  return <div style={{position:'absolute',left:x,top:y,width:w,height:h,borderRadius:21,overflow:'hidden',color:navy,background:white,border:'1px solid #ccd7e7',boxShadow:'0 15px 26px #283c572b, 0 3px 4px #283c571b',...style}}>
    <div style={{height:47,display:'flex',alignItems:'center',gap:7,padding:'0 17px',background:'#e8eefb',borderBottom:'1px solid #d5e1f6'}}>
      {['#ff9a99','#ffd07a','#88d9a8'].map(c=><span key={c} style={{width:8,height:8,borderRadius:10,background:c}}/>)}
      <strong style={{fontSize:16,marginLeft:9}}>{title}</strong>
      <span style={{marginLeft:'auto',fontSize:13,fontWeight:780,letterSpacing:1.15,color:gray}}>{tag}</span>
    </div>
    {children}
  </div>;
}

function Icon({name='doc',color=blue,size=57}){
  const paths={
    doc:'M12 4h19l9 9v32H12zM29 4v12h11M19 23h14m-14 8h14m-14 8h9',
    chat:'M7 9h36v26H21L8 43v-8H7zM14 18h21m-21 9h14',
    check:'M9 24l10 10L42 11',
    grid:'M7 8h36v35H7zM7 19h36M19 19v24m12-24v24',
    learn:'M4 16l21-10 21 10-21 10zM12 21v13q13 10 26 0V21',
    route:'M6 37h12V11h24M34 4l9 7-9 8',
    clock:'M25 5a20 20 0 1 0 0 40 20 20 0 1 0 0-40M25 13v13l10 5',
  };
  return <svg viewBox="0 0 50 50" width={size} height={size}><path d={paths[name]} fill="none" stroke={color} strokeWidth="3.3" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}

function Cursor({x,y,ring=0}){
  return <div style={{position:'absolute',left:x,top:y,zIndex:5,pointerEvents:'none'}}>
    {ring>0&&<div style={{position:'absolute',left:-13,top:-13,width:25,height:25,border:'3px solid '+blue,borderRadius:20,transform:`scale(${1+ring*2})`,opacity:1-ring}}/>}
    <svg width="25" height="30" viewBox="0 0 25 30"><path d="M2 1v24l6-6 5 9 4-2-5-9h10z" fill={navy} stroke="white" strokeWidth="2" strokeLinejoin="round"/></svg>
  </div>;
}

function Flow({data,f}){
  return <>
    <svg viewBox="0 0 1156 402" width="100%" height="100%" style={{position:'absolute',inset:0}}>
      {[0,1].map(i=><path key={i} d={`M${270+386*i} 192h155`} stroke="#a1b4ff" strokeWidth="5" strokeDasharray="9 11" strokeDashoffset={-f*.8} fill="none"/>)}
    </svg>
    {data.map((item,i)=>{
      const show=tween(f,9+i*24,28+i*24);
      return <div key={item} style={{position:'absolute',left:31+i*386,top:72+9*(i%2),width:309,height:244,padding:'26px 22px',borderRadius:20,background:[blueLight,lilac,lime][i],color:navy,display:'grid',alignContent:'center',justifyItems:'center',gap:20,textAlign:'center',fontSize:32,lineHeight:1.08,fontWeight:830,opacity:show,transform:`translateY(${(1-show)*31+Math.sin((f+i*13)/24)*4}px)`,boxShadow:'0 17px 30px #080e225e'}}>
        <Icon name={['doc','chat','check'][i]} size={67}/>{item}
      </div>;
    })}
  </>;
}

function Grid({data,f,label}){
  const active=Math.min(Math.max(0,data.length-2),Math.max(0,Math.floor((f-25)/35)));
  const pick=tween(f,26+35*active,47+35*active);
  const selection=tween(f,22,41);
  const cursorY=126+61*mix(Math.max(0,active-1),active,pick);
  const focus=focusMotion(f,47,115);
  return <App title={label.includes('TRAINING')?'Bài thực hành · QA mới':'Danh mục QA · Bảng tính'} tag="360 PLUS" x={39} y={15} w={1078} h={366} style={{transform:`scale(${1+.065*focus})`,transformOrigin:`51% ${38+18*active}%`}}>
    <div style={{margin:'21px 24px',display:'grid',gridTemplateColumns:'1fr 1.28fr 1.04fr',border:'1px solid #d8e6de',borderRadius:11,overflow:'hidden'}}>
      {data.flatMap((row,i)=>row.map((text,j)=>{
        const show=i===0?1:tween(f,8+i*12,23+i*12);
        return <div key={i+'-'+j} style={{height:i===0?48:61,padding:'10px 15px',display:'flex',alignItems:'center',borderBottom:'1px solid #dae7df',borderRight:'1px solid #dae7df',background:i===0?'#176448':i===active+1?mint:i%2===0?'#f4f8f6':white,color:i===0?'white':navy,opacity:show*(i===0||i===active+1?1:1-.56*focus),transform:`translateX(${(1-show)*18}px)`,fontSize:i===0?17:20,fontWeight:i===0||i===active+1?800:650}}>{text}</div>;
      }))}
    </div>
    <div style={{position:'absolute',left:26,top:118+61*mix(Math.max(0,active-1),active,pick),width:mix(3,1024,selection),height:59,border:'2px solid #1f9670',borderRadius:8,opacity:selection,pointerEvents:'none'}}/>
    <Cursor x={mix(255,680,selection)} y={cursorY+19}/>
    <Impact f={f} x={680} y={cursorY+19} at={45+active*35} color="#1f9670"/>
  </App>;
}

function Chat({data,f}){
  const [app,prompt,items]=data;
  const project=app==='Project AI';
  const transfer=tween(f,12,42), type=tween(f,project?26:13,project?64:50), submit=tween(f,65,87);
  const focus=focusMotion(f,70,113);
  return <>
    <App title="ChatGPT" tag="GIAO DIỆN MINH HỌA" x={45} y={7} w={687} h={354} style={{transform:`translateX(${-9*focus}px) scale(${1+.09*focus})`,transformOrigin:'39% 42%',zIndex:2}}>
      <div style={{display:'flex',alignItems:'center',gap:11,margin:'14px 22px',fontWeight:820}}><span style={{background:'#202123',color:'white',borderRadius:30,padding:'6px 9px'}}>✳</span><span>ChatGPT　›　{project?'Project Test Case':'QA Academy'}</span></div>
      <div style={{margin:'0 23px 17px 84px',minHeight:85,borderRadius:17,padding:'17px 20px',background:'#f1f1f1',lineHeight:1.35,fontSize:23,fontWeight:700}}>{prompt.slice(0,Math.ceil(prompt.length*type))}<span style={{opacity:Math.floor(f/6)%2&&submit<1?1:0}}>▏</span></div>
      <div style={{margin:'0 25px',padding:'12px 17px',background:'#fff',border:'1px solid #ececec',borderRadius:13,opacity:tween(f,50,63),transform:`translateY(${12*(1-submit)}px)`}}>
        <strong>✳ ChatGPT</strong>　{submit<.8?`Đang đọc nguồn${'.'.repeat(1+Math.floor(f/5)%3)}`:project?'Bộ test case và câu hỏi cần làm rõ':'Gợi ý kèm nguồn tham khảo'}
      </div>
      <Cursor x={mix(474,628,submit)} y={207}/>
      <Impact x={628} y={207} f={f} at={69}/>
    </App>
    <App title={app==='QA Academy'?'Tài liệu và thao tác':'Đầu vào và đầu ra'} tag="NGUỒN" x={759} y={27} w={357} h={310} style={{opacity:1-.44*focus,transform:`scale(${1-.06*focus})`,transformOrigin:'right center'}}>
      {items.map((item,i)=>{
        const appear=tween(f,39+i*14,59+i*14);
        return <div key={item} style={{display:'flex',alignItems:'center',gap:11,padding:'10px 12px',minHeight:54,margin:'12px 14px 0',borderRadius:11,background:i===0?blueLight:'#f1f6ff',opacity:appear,transform:`translateX(${26*(1-appear)}px)`,fontSize:18,fontWeight:700}}>
          <span style={{flex:'0 0 25px'}}><Icon name={i?'check':'doc'} size={24}/></span>{item}
        </div>;
      })}
    </App>
    {project&&f<51&&<div style={{position:'absolute',left:mix(812,413,transfer),top:mix(112,189,transfer)-79*Math.sin(Math.PI*transfer),transform:`rotate(${mix(-10,4,transfer)}deg) scale(${mix(.92,.73,transfer)})`,opacity:tween(f,7,14)*(1-tween(f,43,51)),zIndex:7}}>
      <Badge fill={lime}>▤　Spec Pack</Badge>
    </div>}
  </>;
}

function Calendar({data,f,last}){
  const [period,goal,a,b]=data;
  const days=last?['T2','T3','T4','T5','T6']:['Bắt đầu','Tài liệu','Môi trường','Hỏi AI','Bài tập'];
  const now=last?Math.min(4,Math.floor(f/20)):Math.min(4,Math.floor(f/31));
  return <App title="Lộ trình training · Tuần 1" tag={period} x={36} y={9} w={1084} h={370}>
    <div style={{display:'grid',gridTemplateColumns:'repeat(5,1fr)',gap:9,margin:'17px 20px'}}>
      {days.map((day,i)=><div key={day} style={{textAlign:'center',borderRadius:12,background:i===now?lime:i<now?mint:blueLight,padding:'13px 4px',fontSize:18,fontWeight:820,transform:`translateY(${i===now?Math.sin(f/7)*2:0}px)`}}>{i<now?'✓ ':''}{day}</div>)}
    </div>
    <div style={{display:'flex',gap:21,margin:'20px'}}>
      <div style={{flex:'0 0 39%',minHeight:180,borderRadius:17,background:blueLight,padding:'18px 23px'}}>
        <Icon name="learn"/><h2 style={{fontSize:30,margin:'10px 0 0',lineHeight:1.04}}>{goal}</h2>
      </div>
      <div style={{flex:1,display:'grid',alignContent:'center',gap:11}}>
        {[a,b].map((v,i)=><div key={v} style={{borderRadius:13,background:i?mint:'#f2f5ff',padding:'15px 18px',opacity:tween(f,16+i*21,35+i*21),fontSize:22,fontWeight:760}}><span style={{color:blue,marginRight:8}}>{i+1}.</span>{v}</div>)}
      </div>
    </div>
  </App>;
}

function Daily({data,f}){
  const [number,stage,task,next]=data;
  const active=Number(number)-1;
  const reveal=tween(f,26,61);
  return <>
    <App title="Kế hoạch hôm nay" tag="LẶP MỖI NGÀY" x={26} y={12} w={300} h={373}>
      <div style={{position:'absolute',left:12,top:57+56*mix(Math.max(0,active-1),active,tween(f,5,27)),width:274,height:45,borderRadius:10,background:lime}}/>
      {dailyLabels.map((v,i)=><div key={v} style={{position:'relative',display:'flex',gap:11,alignItems:'center',fontSize:19,fontWeight:780,borderRadius:10,margin:'10px 12px',padding:'11px',background:i<active?mint:i>active?'#f0f4fc':'transparent'}}>
        <span style={{width:26,textAlign:'center',color:blue}}>{i<active?'✓':String(i+1).padStart(2,'0')}</span>{v}
      </div>)}
    </App>
    <App title={active===1||active===3?'QA Academy':active===2?'360 Plus · Training':'Nhật ký training'} tag={stage.toUpperCase()} x={352} y={12} w={775} h={374}>
      <div style={{padding:'24px 29px'}}>
        <Icon name={['route','chat','grid','check','doc'][active]} size={65}/>
        <div style={{marginTop:15,fontSize:34,fontWeight:860,letterSpacing:-.5,lineHeight:1.1,opacity:tween(f,6,26),transform:`translateY(${(1-tween(f,6,26))*12}px)`}}>{task}</div>
        <div style={{display:'inline-block',marginTop:20,padding:'13px 16px',background:blueLight,borderRadius:13,fontSize:22,fontWeight:750,opacity:reveal,transform:`translateY(${17*(1-reveal)}px)`}}>{next}</div>
      </div>
      <Cursor x={mix(229,507,reveal)} y={234} ring={f>58&&f<78?(f-58)/20:0}/>
      <Impact x={507} y={234} f={f} at={62}/>
    </App>
  </>;
}

function PreviewImage(){
  return <svg viewBox="0 0 320 125" width="100%" height="100%" preserveAspectRatio="none"><rect width="320" height="125" fill="#dee8ff"/><circle cx="247" cy="29" r="14" fill="#ffd784"/><path d="M0 108l88-68 54 49 47-38 131 58v16H0z" fill="#92a7f8"/><path d="M0 117l86-41 78 36 58-23 98 24v12H0z" fill="#576bc5"/></svg>;
}

function Case({data,f,first}){
  const [stage,goal,a,b]=data;
  const inspect=focusMotion(f,59,116);
  return <>
    <App title={first?'Collects · Môi trường training':'QA Academy · Bài thực hành'} tag={stage.toUpperCase()} x={29} y={17} w={1089} h={371}>
      <div style={{fontSize:27,fontWeight:840,margin:'16px 22px'}}>{goal}</div>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:14,margin:'0 22px'}}>
        {[a,b].map((v,i)=>{
          const reveal=tween(f,13+i*22,32+i*22);
          return <div key={v} style={{minHeight:139,borderRadius:13,border:'1px solid #d4dff4',overflow:'hidden',background:i&&first?'#fff3e6':blueLight,opacity:reveal*(i?1:1-.53*inspect),transform:`translateY(${20*(1-reveal)}px) scale(${1+(i?.042*inspect:0)})`,transformOrigin:'right bottom',boxShadow:i?`0 7px 19px #463827${inspect>.2?'31':'00'}`:'none'}}>
            {first?<div style={{height:126}}><PreviewImage/></div>:<div style={{padding:'14px 17px 0'}}><Icon name={i?'check':'grid'} size={38}/></div>}
            <div style={{fontSize:20,fontWeight:790,padding:'14px 15px'}}>{v}</div>
          </div>;
        })}
      </div>
      <Cursor x={mix(206,703,tween(f,51,97))} y={first?250:221} ring={f>92&&f<112?(f-92)/20:0}/>
    </App>
  </>;
}

function Pilot({data,f}){
  return <div style={{position:'absolute',top:36,left:26,right:26,display:'grid',gridTemplateColumns:'1fr 1fr',gap:22}}>
    {[0,1].map(i=>{
      const show=tween(f,8+16*i,31+16*i);
      return <div key={i} style={{minHeight:262,borderRadius:22,padding:'31px',background:i?lime:lilac,color:navy,opacity:show,transform:`translateY(${(1-show)*33+Math.sin((f+i*16)/24)*4}px)`,boxShadow:'0 15px 28px #07112a68'}}>
        <Icon name={i?'learn':'clock'} size={61}/><div style={{fontSize:36,fontWeight:860,margin:'14px 0'}}>{data[2*i]}</div>
        <div style={{fontSize:27,fontWeight:700,lineHeight:1.15}}>{data[2*i+1]}</div>
      </div>;
    })}
  </div>;
}

function Beat({mode,data,chapterLabel,index,duration}){
  const f=useCurrentFrame();
  const [cue,...details]=data;
  const enter=tween(f,0,bridge);
  const leave=tween(f,duration,duration+bridge);
  const drift=Math.sin(f/41)*2.5;
  const shift=index%2?-1:1;
  const focus=focusMotion(f,focusAt[mode],Math.min(duration-22,focusAt[mode]+54));
  const lift=spring({frame:f,fps:trainingFps,config:{damping:19,stiffness:155,mass:.67}});
  const zoom=.956+.044*lift+.036*focus-.027*leave;
  return <>
    <div style={{position:'absolute',inset:0,opacity:enter*(1-leave),transform:`translate3d(${shift*(34*(1-enter)-28*leave)}px,${drift+43*(1-lift)-29*leave}px,0) scale(${zoom})`,transformOrigin:mode==='chat'?'32% 50%':mode==='case'?'71% 50%':'50% 49%'}}>
      {mode==='flow'&&<Flow data={details} f={f}/>}
      {mode==='grid'&&<Grid data={details} f={f} label={chapterLabel}/>}
      {mode==='chat'&&<Chat data={details} f={f}/>}
      {mode==='calendar'&&<Calendar data={details} f={f} last={chapterLabel.includes('CUỐI')}/>}
      {mode==='daily'&&<Daily data={details} f={f}/>}
      {mode==='case'&&<Case data={details} f={f} first={index===0&&chapterLabel.includes('DOWNLOAD')}/>}
      {mode==='pilot'&&<Pilot data={details} f={f}/>}
    </div>
    <div style={{position:'absolute',left:0,right:0,top:416,display:'flex',justifyContent:'center',transform:`translateY(${(1-lift)*25-11*leave}px)`,opacity:enter*(1-leave)}}>
      <div style={{background:white,borderRadius:15,boxShadow:'0 7px 19px #283c572a',border:'1px solid #ffffff',padding:'11px 19px',fontSize:21,fontWeight:850,display:'flex',alignItems:'center',gap:11}}>
        <span style={{width:11,height:11,borderRadius:20,background:accents[mode],border:'1px solid #253b763b',transform:`scale(${1+.23*focus})`}}/>{cue}
      </div>
    </div>
  </>;
}

const trainingMap=['Ngày đầu','Mỗi ngày','Tuần 1','Tuần 2','Tuần 3'];
function TrainingMap({chapter,f}){
  if(!chapter.label.startsWith('TRAINING'))return null;
  const index=chapter.start<129?0:chapter.start<185?1:chapter.start<214?2:chapter.start<245?3:4;
  const slide=tween(f,6,24);
  return <div style={{position:'absolute',left:62,top:127,display:'flex',alignItems:'center',gap:10}}>
    {trainingMap.map((v,i)=><div key={v} style={{color:i===index?navy:i<index?'#1e7053':gray,background:i===index?lime:i<index?'#ebf7ee':'transparent',padding:'4px 12px',borderRadius:20,fontSize:14,fontWeight:790,transform:`translateY(${i===index?(1-slide)*9:0}px)`}}>{i<index?'✓ ':''}{v}</div>)}
  </div>;
}

function Chapter({chapter,duration,index,hasNext}){
  const f=useCurrentFrame();
  const wipe=tween(f,0,bridge);
  const title=tween(f,2,23);
  const land=spring({frame:f,fps:trainingFps,config:{damping:20,stiffness:140}});
  return <AbsoluteFill style={{overflow:'hidden',color:navy,background:palette[chapter.mode],fontFamily:'Segoe UI, Arial, sans-serif',opacity:index>0?wipe:1,transform:index>0&&wipe<1?`translateY(${19*(1-wipe)}px)`:undefined}}>
    <AbsoluteFill style={{background:`radial-gradient(ellipse at ${51+10*Math.sin(f/67)}% 42%, #ffffff 0%, ${palette[chapter.mode]} 60%, ${palette[chapter.mode]} 100%)`}}/>
    <AbsoluteFill style={{backgroundImage:'radial-gradient(#9caed942 1px, transparent 1px)',backgroundSize:'26px 26px',backgroundPosition:`${f*.45}px ${f*.25}px`,opacity:.42}}/>
    <div style={{position:'absolute',left:62,top:28,fontSize:14,color:'white',background:navy,padding:'7px 13px',borderRadius:22,letterSpacing:1.25,fontWeight:790}}>{chapter.label}　·　360 PLUS QA</div>
    <div style={{position:'absolute',right:62,top:31,fontSize:13,color:gray}}>MINH HỌA QUY TRÌNH</div>
    <div style={{position:'absolute',left:61,top:63,fontSize:49,letterSpacing:-1.05,fontWeight:870,maxWidth:1100,transform:`translateY(${19*(1-title)}px)`,opacity:title}}>{chapter.title}</div>
    <div style={{position:'absolute',right:74,top:62,width:67,height:67,borderRadius:20,display:'grid',placeItems:'center',background:accents[chapter.mode],boxShadow:'0 6px 17px #17284b21',transform:`translateY(${-21*(1-land)+3*Math.sin(f/30)}px) rotate(${-7+7*land}deg) scale(${.72+.28*land})`}}>
      <Icon name={iconsFor[chapter.mode]} size={37}/>
    </div>
    <TrainingMap chapter={chapter} f={f}/>
    <div style={{position:'absolute',left:62,top:chapter.label.startsWith('TRAINING')?177:164,width:1156,height:469}}>
      {chapter.beats.map((beat,i)=>{
        const start=Math.round(duration*i/chapter.beats.length);
        const end=Math.round(duration*(i+1)/chapter.beats.length);
        const tail=i<chapter.beats.length-1||hasNext?bridge:0;
        return <Sequence key={beat[0]} layout="none" from={start} durationInFrames={end-start+tail} name={beat[0]}>
          <Beat mode={chapter.mode} data={beat} chapterLabel={chapter.label} index={i} duration={end-start}/>
        </Sequence>;
      })}
    </div>
    <div style={{position:'absolute',left:62,right:62,bottom:28,height:4,borderRadius:20,background:'#c7d1e8'}}><div style={{height:'100%',borderRadius:20,width:`${100*Math.min(1,(f+1)/duration)}%`,background:blue}}/></div>
  </AbsoluteFill>;
}

export function QATraining(){
  return <AbsoluteFill>
    {trainingChapters.map((chapter,i)=>{
      const end=trainingChapters[i+1]?.start??trainingDuration;
      const duration=(end-chapter.start)*trainingFps;
      return <Sequence key={chapter.label} name={chapter.title} from={chapter.start*trainingFps} durationInFrames={duration+(trainingChapters[i+1]?bridge:0)}>
        <Chapter chapter={chapter} duration={duration} index={i} hasNext={Boolean(trainingChapters[i+1])}/>
      </Sequence>;
    })}
  </AbsoluteFill>;
}
