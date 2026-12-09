import React from 'react';
import {QAApproved} from './qa-approved.jsx';
import {QAStory, storyFrames} from './qa-story.jsx';
import {QAWorkflow, workflowFrames} from './qa-workflow.jsx';
import {QATraining, trainingDuration, trainingFps} from './qa-training.jsx';
import {Audio, Video} from '@remotion/media';
import {AbsoluteFill, Composition, Easing, Img, interpolate, registerRoot, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

const ink='#142a3b', teal='#067965', paper='#faf4e9', mint='#cfe8db';
const limit={extrapolateLeft:'clamp',extrapolateRight:'clamp'};
const curve={...limit,easing:Easing.inOut(Easing.cubic)};
const kicker={fontSize:20,fontWeight:700,letterSpacing:4,color:teal};

function Opening(){
  const f=useCurrentFrame();
  const {fps}=useVideoConfig();
  const gather=spring({frame:f-28,fps,config:{damping:24,stiffness:115}});
  const exit=interpolate(f,[80,97],[1,0],limit);
  return <AbsoluteFill style={{opacity:exit}}>
    <div style={{position:'absolute',left:82,top:173,width:425}}>
      <div style={kicker}>01 / SPEC PACK</div>
      <div style={{fontSize:61,lineHeight:1.07,fontWeight:760,marginTop:18}}>Từ yêu cầu<br/>đến test case</div>
    </div>
    <Img src={staticFile('thu.png')} style={{position:'absolute',left:94,top:344,width:280,borderRadius:140,transform:`translateY(${Math.sin(f/13)*7}px)`}}/>
    <div style={{position:'absolute',left:560,top:546,background:'#fff',padding:'12px 20px',borderRadius:16,color:teal,fontSize:21,fontWeight:700}}>Thư đưa Spec Pack vào AI</div>
    {['Yêu cầu','Giao diện','Quy tắc'].map((label,i)=><div key={label} style={{position:'absolute',left:548+i*145,top:214+i*79,transform:`translate(${gather*(235-i*125)}px,${gather*(140-i*74)}px) scale(${1-gather*.75})`,opacity:1-gather,background:['#fff','#e4f3ee','#f8dcaa'][i],padding:'19px 25px',borderRadius:14,fontSize:24,fontWeight:700,boxShadow:'0 20px 45px #142a3b22'}}>▤  {label}</div>)}
    <div style={{position:'absolute',left:605,top:254,width:400,height:212,borderRadius:28,background:teal,color:'#fff',opacity:gather,transform:`scale(${.83+.17*gather})`,display:'grid',placeItems:'center',fontSize:46,fontWeight:750,boxShadow:'0 24px 62px #06796542'}}>▤　Spec Pack</div>
  </AbsoluteFill>;
}

function Example({workbook}){
  const rows=[
    ['DEMO-01','Open Alert Center and select an alert.','The selected alert’s details are shown.','Spec Pack'],
    ['DEMO-02','Apply a filter, then clear it.','The list returns to the unfiltered view.','Spec Pack'],
  ];
  if(!workbook)return <div style={{height:'100%',background:'#f9fbfa',padding:'22px 42px'}}>
    <div style={{fontSize:17,color:teal,fontWeight:700}}>ChatGPT <span style={{color:'#627772',fontWeight:500}}> / Project</span></div>
    <div style={{fontSize:34,fontWeight:750,margin:'7px 0 18px'}}>Viết test case Alert Center</div>
    <div style={{marginLeft:'auto',width:720,borderRadius:18,padding:'15px 24px',background:'#e5f2ec',fontSize:23}}>
      <div style={{fontSize:18,fontWeight:750,color:teal,marginBottom:6}}>▤　Alert Center · Spec Pack</div>
      Dựa trên Spec Pack, tạo test case và ghi rõ nguồn cho từng kịch bản.
    </div>
    <div style={{marginTop:24,fontSize:18,fontWeight:750}}>ChatGPT</div>
    <div style={{marginTop:4,fontSize:22}}>Bản nháp sẵn sàng để QA rà soát.</div>
    <div style={{display:'inline-block',marginTop:12,border:'1px solid #c7dcd2',borderRadius:12,padding:'10px 18px',fontSize:20,color:teal,fontWeight:700}}>▤　Alert Center · Workbook Rev06</div>
  </div>;
  return <div style={{height:'100%',background:'#fff',padding:'20px 36px'}}>
    <div style={{fontSize:17,color:teal,fontWeight:700}}>ChatGPT / Xem trước tệp</div>
    <div style={{fontSize:32,fontWeight:750,margin:'6px 0 20px'}}>Alert Center · Workbook Rev06</div>
    <div style={{display:'grid',gridTemplateColumns:'136px 265px 330px 130px',fontSize:21}}>
      {['ID','Steps','Expected Result','Source'].map(x=><div key={x} style={{background:teal,color:'#fff',padding:'13px 12px',fontWeight:750}}>{x}</div>)}
      {rows.flatMap((row,i)=>row.map((cell,j)=><div key={i+'-'+j} style={{minHeight:84,padding:'13px 12px',background:i===0?mint:'#f4f7f5',borderBottom:'1px solid #d8e0db',fontWeight:i===0?650:400}}>{cell}</div>))}
    </div>
    <div style={{marginTop:14,fontSize:18,color:'#496258'}}>Test Cases · Dữ liệu mẫu</div>
  </div>;
}

function Demo({footage,workbookFootage}){
  const f=useCurrentFrame();
  const into=interpolate(f,[0,17],[0,1],curve);
  const workbook=f>=119;
  const scale=interpolate(f,[119,165],[1,1.08],curve);
  const source=workbook?workbookFootage:footage;
  const text=workbook?'Kiểm tra kết quả và nguồn':'AI đề xuất kịch bản kiểm thử';
  return <AbsoluteFill style={{opacity:into,transform:`translateY(${(1-into)*23}px)`}}>
    <div style={{position:'absolute',left:197,top:113,width:1000,height:478,borderRadius:22,overflow:'hidden',border:'5px solid #ffffff',boxShadow:'0 25px 65px #17392e35',background:'#fff'}}>
      <div style={{height:45,display:'flex',alignItems:'center',gap:9,background:ink,color:'#fff',padding:'0 18px',fontSize:16}}>
        {['#f1a58d','#f7d680','#a8dcc8'].map(c=><span key={c} style={{width:10,height:10,borderRadius:10,background:c}}/>)}
        <strong style={{marginLeft:10}}>{workbook?'Workbook':'360 Plus Test Case Enhanced'}</strong>
      </div>
      <div style={{height:433,overflow:'hidden'}}>
        <div style={{width:'100%',height:'100%',transform:`scale(${scale})`,transformOrigin:'12% 40%'}}>
          {source?<Sequence key={source} from={workbook?119:0} layout="none"><Video src={staticFile(source)} muted style={{width:'100%',height:'100%',objectFit:'contain',background:'#fff'}}/></Sequence>:<Example workbook={workbook}/>}
        </div>
      </div>
    </div>
    <Img src={staticFile('thu.png')} style={{position:'absolute',left:35,top:463,width:169,borderRadius:100,boxShadow:'0 8px 25px #17392e32'}}/>
    <div style={{position:'absolute',left:216,top:609,padding:'10px 20px',borderRadius:30,background:ink,color:'#fff',fontSize:21,fontWeight:700}}>{text}</div>
    {!source&&<div style={{position:'absolute',right:85,top:623,color:'#526861',fontSize:17,fontWeight:700}}>MINH HỌA GIAO DIỆN CHATGPT</div>}
  </AbsoluteFill>;
}

function Preview({footage,workbookFootage,silent=false}){
  return <AbsoluteFill style={{background:'radial-gradient(ellipse at 92% 17%, #d8eee3 0%, transparent 49%), #faf4e9',fontFamily:'Segoe UI, Arial, sans-serif',color:ink,overflow:'hidden'}}>
    <div style={{position:'absolute',left:57,top:38,...kicker}}>360 PLUS QA</div>
    <div style={{position:'absolute',right:68,top:41,fontSize:17,letterSpacing:3,color:teal,fontWeight:700}}>TẠO TEST CASE</div>
    <Sequence durationInFrames={98}><Opening/></Sequence>
    <Sequence from={80}><Demo footage={footage} workbookFootage={workbookFootage}/></Sequence>
    {!silent&&<Audio src={staticFile('original-mix.wav')}/>}
  </AbsoluteFill>;
}

const chapters=[
  {start:0,end:9,section:'TEST CASE',title:'Feature mới. Thử từ đâu?',beats:[['YÊU CẦU MỚI','Kiểm tra thao tác Lưu và Hủy'],['THƯ','Mình nên bắt đầu từ đâu?']]},
  {start:9,end:20,section:'SPEC PACK',title:'Gom nguồn vào Spec Pack',beats:[['YÊU CẦU','Tiêu chí chấp nhận'],['GIAO DIỆN','Luồng thao tác và quyền'],['QUY TẮC','Điều kiện và giới hạn']]},
  {start:32,end:45,section:'TEST CASE',title:'Đối chiếu từng test case',beats:[['STEPS','Nhập tên hợp lệ rồi chọn Lưu.'],['EXPECTED RESULT','Bản ghi xuất hiện trong danh sách.'],['SOURCE','Đối chiếu yêu cầu gốc.']]},
  {start:45,end:59,section:'TEST CASE',title:'Nếu bấm Hủy trước khi lưu?',beats:[['THƯ','Trạng thái nào sẽ được giữ?'],['CÂU HỎI MỞ','Ghi lại điểm cần BA xác nhận.'],['CẬP NHẬT','Sửa case liên quan và giữ mã.']]},
  {start:59,end:69,section:'QA ACADEMY',title:'Ngày đầu tiên của Thư',beats:[['QA ACADEMY','Học theo từng chức năng.'],['THƯ','Mình bắt đầu với Collects.']]},
  {start:69,end:83,section:'QA ACADEMY',title:'Hỏi AI Mentor về Collects',beats:[['THƯ','Collects dùng để làm gì?'],['AI MENTOR','Mục đích, ví dụ và điểm cần test'],['NGUỒN','Tài liệu của module Collects']],capture:'collects'},
  {start:83,end:95,section:'QA ACADEMY',title:'Trả lời trước, nhận góp ý sau',beats:[['TÌNH HUỐNG','Vì sao nút Download không hiện?'],['TRẢ LỜI','Kiểm tra Role và Permission.'],['GÓP Ý','Đối chiếu cấu hình và yêu cầu.']],capture:'quiz'},
  {start:95,end:107,section:'QA REVIEW',title:'QA duyệt trước khi chạy test',beats:[['KIỂM TRA NGUỒN','Đối chiếu test case với yêu cầu.'],['LÀM RÕ','Xác nhận các điểm chưa có quy định.'],['DUYỆT','QA Lead duyệt bộ case trước thực thi.']]},
  {start:107,end:122,section:'BƯỚC TIẾP THEO',title:'Thử trên một feature',beats:[['TEST CASE','Đo thời gian đến bộ case được duyệt.'],['ONBOARDING','Đo kết quả bài tập và mức hỗ trợ.']]},
];
const fps=30;
const backdrop='radial-gradient(ellipse at 92% 17%, #d8eee3 0%, transparent 49%), #faf4e9';

function Chapter({chapter,capture}){
  const frame=useCurrentFrame();
  const duration=(chapter.end-chapter.start)*fps;
  const enter=interpolate(frame,[0,18],[0,1],curve);
  const sectionProgress=(frame+1)/duration;
  const beatGap=Math.floor((duration-70)/chapter.beats.length);
  const currentBeat=Math.min(chapter.beats.length-1,Math.max(0,Math.floor((frame-24)/beatGap)));
  const pulse=(Math.sin(frame/21)+1)/2;
  const showVideo=Boolean(capture);
  return <AbsoluteFill style={{background:backdrop,overflow:'hidden'}}>
    <div style={{position:'absolute',width:650,height:650,borderRadius:'50%',left:-260,top:288,background:'#f4dacc',transform:`translate(${sectionProgress*85}px, ${pulse*16}px)`,opacity:.58}}/>
    <div style={{position:'absolute',left:57,top:38,...kicker}}>360 PLUS QA</div>
    <div style={{position:'absolute',right:68,top:41,...kicker,fontSize:17}}>{chapter.section}</div>
    <div style={{position:'absolute',left:64,top:99,fontSize:showVideo?43:56,fontWeight:760,letterSpacing:-1,opacity:enter,transform:`translateY(${(1-enter)*22}px)`}}>{chapter.title}</div>
    <Img src={staticFile('thu.png')} style={{position:'absolute',left:showVideo?56:104,top:(showVideo?419:264)-pulse*14,width:showVideo?163:264,borderRadius:'50%',boxShadow:'0 18px 46px #142a3b26',transform:`rotate(${Math.sin(frame/31)*2}deg)`}}/>
    {showVideo ? <div style={{position:'absolute',left:226,top:177,width:988,height:462,borderRadius:20,border:'5px solid white',overflow:'hidden',background:'#fff',boxShadow:'0 20px 50px #142a3b29',opacity:enter,transform:`translateY(${(1-enter)*20}px)`}}>
      <Video src={staticFile(capture)} muted style={{width:'100%',height:'100%',objectFit:'contain',transform:`scale(${1+sectionProgress*.035})`}}/>
    </div> : <div style={{position:'absolute',left:460,top:205,width:740,display:'grid',gap:15}}>
      {chapter.beats.map(([label,body],i)=>{
        const reveal=spring({frame:frame-24-i*beatGap,fps,config:{damping:24,stiffness:105}});
        const emphasis=i===currentBeat;
        return <div key={label} style={{opacity:reveal,transform:`translateX(${(1-reveal)*88+(emphasis?pulse*5:0)}px)`,borderRadius:17,padding:'13px 24px',background:emphasis?'#e0f2e9':'#fff',borderLeft:`6px solid ${emphasis?teal:'#b5d3c7'}`,boxShadow:'0 10px 26px #142a3b15'}}>
          <div style={{...kicker,letterSpacing:2,fontSize:16,marginBottom:5}}>{label}</div>
          <div style={{fontSize:27,fontWeight:650}}>{body}</div>
        </div>;
      })}
    </div>}
    {chapter.capture&&<div style={{position:'absolute',right:68,bottom:52,color:teal,fontSize:17,fontWeight:750}}>{showVideo?'QA ACADEMY · GHI MÀN HÌNH':'QA ACADEMY · ĐANG CHỜ CẢNH QUAY'}</div>}
    <div style={{position:'absolute',left:64,right:64,bottom:27,height:5,borderRadius:6,background:'#d9e6dc'}}>
      <div style={{width:`${sectionProgress*100}%`,height:'100%',borderRadius:6,background:teal}}/>
    </div>
  </AbsoluteFill>;
}

function FullVideo({collects='',quiz='',soundtrack='full-mix.wav'}){
  const captures={collects,quiz};
  return <AbsoluteFill style={{fontFamily:'Segoe UI, Arial, sans-serif',color:ink,background:paper}}>
    {chapters.map(chapter=><Sequence key={chapter.start} from={chapter.start*fps} durationInFrames={(chapter.end-chapter.start)*fps} name={chapter.title}>
      <Chapter chapter={chapter} capture={captures[chapter.capture]}/>
    </Sequence>)}
    <Sequence from={20*fps} durationInFrames={12*fps} name="Project và workbook Rev06"><Preview silent/></Sequence>
    <Audio src={staticFile(soundtrack)}/>
  </AbsoluteFill>;
}

registerRoot(()=> <>
  <Composition id="ThuPreview" component={Preview} defaultProps={{footage:'',workbookFootage:''}} width={1280} height={720} fps={fps} durationInFrames={360}/>
  <Composition id="ThuFull" component={FullVideo} defaultProps={{collects:'',quiz:'',soundtrack:'full-mix.wav'}} width={1280} height={720} fps={fps} durationInFrames={122*fps}/>
  <Composition id="QAStory" component={QAStory} width={1280} height={720} fps={fps} durationInFrames={storyFrames}/>
  <Composition id="QAWorkflow" component={QAWorkflow} width={1280} height={720} fps={fps} durationInFrames={workflowFrames}/>
  <Composition id="QAApproved" component={QAApproved} width={1280} height={720} fps={24} durationInFrames={7200}/>
  <Composition id="QATraining" component={QATraining} width={1280} height={720} fps={trainingFps} durationInFrames={trainingDuration*trainingFps}/>
</>);
