import React from 'react';
import {AbsoluteFill, Sequence, Easing, interpolate, spring, useCurrentFrame} from 'remotion';

const navy='#16223b', dark='#0f172b', blue='#5267f6', ice='#edf1ff', lime='#d6f689', paper='#fffefd', muted='#586882', mint='#d9f2e4';
const ease={extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.inOut(Easing.cubic)};
const shots=[
  {seconds:8,label:'01 / SPEC PACK',title:'Gom tài liệu vào Project',actions:[[0,'QA nhận yêu cầu'],[45,'Chọn tài liệu nguồn'],[150,'Đính kèm Spec Pack']]},
  {seconds:8,label:'02 / AI',title:'Tạo bản nháp test case',actions:[[0,'Gửi yêu cầu cho AI'],[75,'AI soạn từng dòng'],[155,'Mở bản nháp']]},
  {seconds:10,label:'03 / WORKBOOK',title:'Rà từng kỳ vọng',actions:[[0,'Mở workbook'],[48,'Kiểm tra Steps'],[102,'Đối chiếu Expected Result'],[158,'Mở Source'],[220,'Gửi câu hỏi cho BA']]},
  {seconds:12,label:'04 / QA ACADEMY',title:'Vì sao nút Download biến mất?',actions:[[0,'So sánh hai tài khoản'],[93,'QA kiểm tra Role và Permission'],[202,'AI gợi ý kiểm tra cấu hình'],[283,'Xác minh trước khi báo bug']]},
  {seconds:5,label:'BƯỚC TIẾP THEO',title:'Thử trên một tính năng',actions:[[0,'Thử với một tính năng']]},
];
export const workflowFrames=shots.reduce((sum,shot)=>sum+30*shot.seconds,0);
const move=(f,from,to)=>interpolate(f,[from,to],[0,1],ease);
const mix=(from,to,t)=>from+(to-from)*t;
const pop=(f,at)=>spring({frame:f-at,fps:30,config:{damping:22,stiffness:143}});
const ui={border:'1px solid #d7e0f0',borderRadius:12,background:'#f5f7fc',color:navy};

function Window({name,tag,x,y,w,h,children,style={}}){
  return <div style={{position:'absolute',left:x,top:y,width:w,height:h,overflow:'hidden',background:paper,color:navy,borderRadius:18,border:'1px solid #cbd6ef',boxShadow:'0 18px 38px #0b12364d',...style}}>
    <div style={{height:47,display:'flex',alignItems:'center',padding:'0 16px',gap:8,background:'#e8eefc',borderBottom:'1px solid #d4dff5',fontWeight:780,fontSize:17}}>
      {['#fe918f','#ffc972','#81dba5'].map(c=><i key={c} style={{width:8,height:8,background:c,borderRadius:10}}/>)}
      <span style={{marginLeft:8}}>{name}</span><span style={{marginLeft:'auto',fontSize:12,fontWeight:800,letterSpacing:1,color:muted}}>{tag}</span>
    </div>{children}
  </div>;
}

function Cursor({x,y,click=0}){
  return <div style={{position:'absolute',left:x,top:y,zIndex:10,pointerEvents:'none',filter:'drop-shadow(0 2px 2px #13234c70)'}}>
    {click>0&&<div style={{position:'absolute',left:-12,top:-12,width:24,height:24,border:'3px solid '+blue,borderRadius:30,opacity:1-click,transform:`scale(${1+click*2.2})`}}/>}
    <svg width="25" height="32" viewBox="0 0 25 32"><path d="M2 2v25l6-7 5 10 4-2-5-10h10z" stroke="white" strokeWidth="2" strokeLinejoin="round" fill={navy}/></svg>
  </div>;
}
const pulse=(f,t)=>f>t&&f<t+20?(f-t)/20:0;

function Doc({label,x,y,scale=1,angle=0,color=blue}){
  return <div style={{position:'absolute',left:x,top:y,width:140,height:100,borderRadius:12,background:paper,display:'grid',alignContent:'center',justifyItems:'center',gap:7,color:navy,boxShadow:'0 8px 20px #0b163455',transform:`rotate(${angle}deg) scale(${scale})`,fontSize:17,fontWeight:800}}>
    <svg width="29" height="29" viewBox="0 0 32 32"><path d="M7 2h12l7 7v21H7z" fill={color} opacity=".28"/><path d="M7 2h12l7 7v21H7zM18 2v8h8M11 16h10m-10 6h10" fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round"/></svg>
    {label}
  </div>;
}

function Folder({x,y,w,h,fill=blue}){
  return <svg width={w} height={h} viewBox="0 0 290 180" style={{position:'absolute',left:x,top:y,overflow:'visible',filter:'drop-shadow(0 12px 15px #112c524d)'}}>
    <path d="M5 45V23Q5 14 19 14h85l27 24h143q11 0 11 13v110q0 12-14 12H18Q5 173 5 160Z" fill="#889bfd"/>
    <path d="M5 63q0-11 12-11h255q13 0 13 11v101q0 12-13 12H18Q5 176 5 164Z" fill={fill}/>
    <path d="m120 110 17 17 31-33" stroke="#fff" strokeWidth="9" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    <text x="145" y="156" fill="white" fontSize="20" textAnchor="middle" fontWeight="800">SPEC PACK</text>
  </svg>;
}

function Gather(){
  const f=useCurrentFrame();
  const lift=move(f,142,210);
  return <>
    <Window name="Tệp của QA" tag="ALERT CENTER" x={45} y={57} w={430} h={322}>
      {['Yêu cầu','Giao diện','Quy tắc'].map((v,i)=><div key={v} style={{margin:'13px 16px',padding:'13px 15px',...ui,background:f>36+24*i?ice:'#f7f9fe',borderColor:f>36+24*i?'#8297ff':'#d7e0f0',fontWeight:750}}>▤　{v}</div>)}
    </Window>
    <Window name="Project AI" tag="TẠO TEST CASE" x={650} y={35} w={470} h={345}>
      <div style={{height:217,display:'grid',placeItems:'center',color:muted,fontSize:19,fontWeight:750}}>{lift>.85?'Spec Pack đã đính kèm':'Thả tài liệu vào đây'}</div>
      <div style={{...ui,margin:'0 19px',padding:'13px 15px',borderStyle:'dashed',borderColor:'#879dff',display:'flex',justifyContent:'space-between'}}><span>{lift>.85?'▤　Alert Center · Spec Pack':'＋　Đính kèm'}</span><b>↑</b></div>
    </Window>
    <Folder x={mix(435,772,lift)} y={mix(241,127,lift)+Math.sin(f/16)*3} w={mix(250,200,lift)} h={mix(154,124,lift)}/>
    {['Yêu cầu','Giao diện','Quy tắc'].map((label,i)=>{
      const t=move(f,43+25*i,87+25*i);
      return <div key={label} style={{position:'absolute',inset:0,opacity:(1-move(f,85+25*i,92+25*i))*move(f,41+25*i,55+25*i),pointerEvents:'none'}}>
        <Doc label={label} x={mix(156,491,t)} y={mix(107+47*i,245,t)-78*Math.sin(Math.PI*t)} scale={mix(.8,.45,t)} angle={mix(-9,12,t)} color={[blue,'#36aa7f','#e28748'][i]}/>
      </div>;
    })}
    <Cursor x={mix(225,892,lift)+Math.sin(f/14)*2} y={mix(276,313,lift)} click={pulse(f,209)}/>
  </>;
}

const rows=[
  ['ALT-01','Mở một cảnh báo','Thấy chi tiết cảnh báo','Spec Pack · §1'],
  ['ALT-02','Lọc theo loại','Chỉ hiện loại đã chọn','Spec Pack · §2'],
  ['ALT-03','Chỉnh sửa → Hủy','Chưa xác nhận','Cần hỏi BA'],
];
function Table({frame,reveal=false,review=false}){
  const col=frame<102?1:frame<158?2:3;
  const widths='92px 1fr 1.12fr 1fr';
  return <div style={{padding:'13px 17px'}}>
    <div style={{display:'grid',gridTemplateColumns:widths,background:'#19734f',color:'white',borderRadius:'8px 8px 0 0',fontWeight:780,fontSize:16}}>
      {['ID','Steps','Expected Result','Source'].map(c=><div key={c} style={{padding:'11px 9px'}}>{c}</div>)}
    </div>
    {rows.map((r,i)=><div key={r[0]} style={{display:'grid',gridTemplateColumns:widths,opacity:reveal?move(frame,86+20*i,103+20*i):1,transform:`translateY(${reveal?(1-pop(frame,86+20*i))*15:0}px)`}}>
      {r.map((c,j)=><div key={c} style={{minHeight:49,display:'flex',alignItems:'center',padding:'3px 8px',border:'1px solid #dfe8e3',background:review&&i===0&&j===col?'#c9f7db':i===2&&j>1?'#fff1d4':i%2?'#eff7f3':'white',fontSize:15,fontWeight:i===0?780:600,color:navy}}>{c}</div>)}
    </div>)}
  </div>;
}

function Generate(){
  const f=useCurrentFrame();
  const send=move(f,32,54), result=move(f,69,104), shift=move(f,155,208);
  const prompt='Tạo test case từ Spec Pack. Ghi rõ nguồn.';
  return <>
    <Window name="Project AI" tag="ALERT CENTER" x={mix(72,37,shift)} y={42} w={mix(570,456,shift)} h={331} style={{transform:`scale(${1-.06*shift})`,transformOrigin:'left center'}}>
      <div style={{margin:'18px 20px 10px',fontSize:15,color:muted,fontWeight:750}}>▤　Alert Center · Spec Pack</div>
      <div style={{...ui,background:ice,margin:'0 17px',padding:'15px',transform:`translateY(${-4*send}px)`,fontSize:20,fontWeight:740,minHeight:53}}>{prompt.slice(0,Math.floor(prompt.length*move(f,2,37)))}</div>
      <div style={{margin:'22px 22px',fontWeight:750,fontSize:19,opacity:result}}>✓　Bản nháp đã tạo</div>
      <div style={{margin:'0 21px',padding:'9px 12px',...ui,display:'inline-block',opacity:result}}>▤　Alert Center · Test Cases</div>
    </Window>
    <Window name="Bảng tính" tag="BẢN NHÁP" x={mix(625,504,shift)} y={80-shift*30} w={647} h={285} style={{opacity:result,transform:`scale(${.77+.16*shift})`,transformOrigin:'left top'}}>
      <Table frame={f} reveal/>
    </Window>
    <Cursor x={mix(481,499,shift)} y={mix(193,247,shift)} click={pulse(f,37)||pulse(f,197)}/>
  </>;
}

function Review(){
  const f=useCurrentFrame();
  const source=move(f,155,186);
  const question=move(f,214,241);
  const pos=f<102?move(f,32,49):f<158?move(f,86,103):move(f,141,159);
  const [from,to]=f<102?[227,272]:f<158?[272,428]:[428,582];
  return <>
    <Window name="Bảng tính · Alert Center" tag="QA REVIEW" x={55} y={43} w={770} h={341} style={{transform:`scale(${1+.025*Math.sin(f/57)})`,transformOrigin:'left center'}}>
      <div style={{fontSize:14,fontWeight:780,color:'#217555',padding:'11px 17px 0'}}>◫　TEST CASES</div>
      <Table frame={f} review={f>43}/>
    </Window>
    <Window name="Spec Pack" tag="NGUỒN" x={mix(980,854,source)} y={62} w={289} h={272} style={{opacity:source}}>
      <div style={{padding:'14px 16px',fontSize:17,fontWeight:770,lineHeight:1.4}}>
        <div style={{padding:'9px 11px',background:mint,borderRadius:9}}>§1 · Mở chi tiết cảnh báo</div>
        <div style={{padding:'12px 9px'}}>§2 · Lọc cảnh báo</div>
        <div style={{padding:'9px 11px',background:'#fff1d4',borderRadius:9,opacity:question}}>Hủy trước khi lưu: chưa nêu</div>
      </div>
    </Window>
    <div style={{position:'absolute',left:825,top:318,background:'#fbcf82',color:navy,borderRadius:22,padding:'12px 20px',fontSize:18,fontWeight:820,opacity:question,transform:`translateY(${30*(1-question)}px)`}}>↗ Câu hỏi gửi BA</div>
    <Cursor x={mix(from,to,pos)} y={179+Math.sin(f/36)*6} click={pulse(f,47)||pulse(f,101)||pulse(f,157)||pulse(f,222)}/>
  </>;
}

function Landscape(){
  return <svg viewBox="0 0 335 120" width="100%" height="100%" preserveAspectRatio="none"><rect width="335" height="120" fill="#dfe9fb"/><circle cx="264" cy="33" r="15" fill="#ffcd7b"/><path d="M0 102l88-66 56 47 53-38 138 65v10H0z" fill="#8c9efa"/><path d="M0 104l80-36 76 34 76-22 103 28v12H0z" fill="#516bc8"/></svg>;
}

function Collects(){
  const f=useCurrentFrame();
  const slide=move(f,75,114), answers=move(f,156,184), coach=move(f,201,235), inspect=move(f,282,308);
  return <>
    {[true,false].map((allowed,i)=><Window key={i} name="Collects" tag={'TÀI KHOẢN '+(i?'B':'A')} x={mix(127+i*455,49+i*316,slide)} y={81+i*17} w={mix(365,294,slide)} h={241}>
      <div style={{height:113,margin:'14px 15px 7px',borderRadius:9,overflow:'hidden'}}><Landscape/></div>
      <div style={{margin:'8px 15px',padding:'8px 12px',width:'fit-content',borderRadius:8,background:allowed?blue:'#ffe6d3',color:allowed?'white':navy,fontSize:15,fontWeight:800}}>{allowed?'↓ Download':'Không có Download'}</div>
    </Window>)}
    <Window name="QA Academy" tag="TÌNH HUỐNG" x={mix(905,699,slide)} y={40} w={439} h={346} style={{opacity:slide}}>
      <div style={{margin:'15px 17px 7px',padding:'10px 13px',...ui,fontSize:18,fontWeight:780}}>Vì sao nút Download không hiện?</div>
      <div style={{margin:'10px 18px 6px 79px',padding:'10px 13px',borderRadius:13,background:ice,opacity:answers,fontWeight:760}}>QA: So sánh Role và Permission.</div>
      <div style={{margin:'9px 74px 6px 18px',padding:'10px 13px',borderRadius:13,background:mint,opacity:coach,fontWeight:760}}>AI: Kiểm tra thêm cấu hình và phạm vi Project.</div>
      <div style={{margin:'12px 18px',padding:'9px 14px',background:lime,borderRadius:13,fontWeight:800,opacity:inspect}}>✓ Đối chiếu cấu hình trước khi báo bug</div>
    </Window>
    <Cursor x={mix(mix(215,699,move(f,30,69)),845,slide)+60*coach} y={mix(291,179,slide)+71*coach} click={pulse(f,32)||pulse(f,71)||pulse(f,180)||pulse(f,301)}/>
  </>;
}

function Pilot(){
  const f=useCurrentFrame();
  return <>
    <svg width="1120" height="395" style={{position:'absolute',left:25,top:0}}><path d="M176 195H440Q510 195 535 150L585 83M442 195Q510 195 535 240L585 307" stroke="#9baeff" strokeWidth="4" strokeDasharray="7 10" strokeDashoffset={-f} fill="none"/></svg>
    <Folder x={140} y={123+Math.sin(f/19)*5} w={280} h={174}/>
    {['Tạo test case','Hướng dẫn QA mới'].map((title,i)=><Window key={title} name={title} tag="THỬ NGHIỆM" x={604} y={29+i*181} w={405} h={143} style={{transform:`translateX(${40*(1-pop(f,16+i*17))}px)`,opacity:move(f,16+i*17,29+i*17)}}>
      <div style={{fontSize:23,fontWeight:820,padding:'20px 24px'}}>{['Đo thời gian đến lúc duyệt','Đo mức hỗ trợ cần thiết'][i]}</div>
    </Window>)}
  </>;
}

const views=[Gather,Generate,Review,Collects,Pilot];
function Shot({shot,index}){
  const f=useCurrentFrame();
  const View=views[index];
  const entrance=move(f,0,16);
  const show=shot.actions.reduce((active,a)=>f>=a[0]?a:active,shot.actions[0]);
  const cue=move(f,show[0],show[0]+10);
  return <AbsoluteFill style={{fontFamily:'Segoe UI, Arial, sans-serif',color:'white',background:dark,overflow:'hidden'}}>
    <AbsoluteFill style={{background:`radial-gradient(ellipse at ${48+Math.sin(f/47)*18}% 52%, #263c79 0%, #162141 47%, #10182e 78%)`}}/>
    <AbsoluteFill style={{backgroundImage:'radial-gradient(#9db1ff49 1px, transparent 1px)',backgroundSize:'22px 22px',backgroundPosition:`${f*.55}px ${f*.28}px`,opacity:.52}}/>
    <div style={{position:'absolute',left:62,top:33,color:'#b0c1ff',fontSize:15,fontWeight:790,letterSpacing:2}}>{shot.label} <span style={{opacity:.5}}>　•　</span> 360 PLUS QA</div>
    <div style={{position:'absolute',right:64,top:35,color:'#bec9e7',fontSize:13}}>MINH HỌA QUY TRÌNH</div>
    <div style={{position:'absolute',left:61,top:65,fontSize:54,fontWeight:880,letterSpacing:-1.4,transform:`translateY(${(1-entrance)*16}px)`,opacity:.45+.55*entrance}}>{shot.title}</div>
    <div style={{position:'absolute',left:57,top:163,width:1165,height:426,transform:`translateY(${(1-entrance)*22}px) scale(${.97+.03*entrance+f*.00004})`,opacity:.25+.75*entrance,transformOrigin:'50% 52%'}}><View/></div>
    <div style={{position:'absolute',left:61,bottom:61,background:lime,color:navy,borderRadius:40,padding:'12px 20px',fontSize:22,fontWeight:825,opacity:.5+cue*.5,transform:`translateX(${(1-cue)*18}px)`}}>{show[1]}</div>
    <div style={{position:'absolute',left:61,right:61,bottom:33,height:4,borderRadius:10,background:'#b5c4ff46'}}><div style={{height:'100%',width:`${100*(f+1)/(30*shot.seconds)}%`,borderRadius:10,background:lime}}/></div>
  </AbsoluteFill>;
}

export function QAWorkflow(){
  let start=0;
  return <AbsoluteFill>
    {shots.map((shot,index)=>{
      const from=start;
      const duration=shot.seconds*30;
      start+=duration;
      return <Sequence key={shot.label} from={from} durationInFrames={duration} name={shot.title}><Shot shot={shot} index={index}/></Sequence>;
    })}
  </AbsoluteFill>;
}
