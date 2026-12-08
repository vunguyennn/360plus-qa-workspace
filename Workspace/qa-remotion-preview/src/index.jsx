import React from 'react';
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
  const rows=[['TC-FORM-001','Nhập tên hợp lệ → Lưu','Bản ghi xuất hiện trong danh sách','AC-01'],['TC-FORM-002','Để trống tên → Lưu','Hiển thị thông báo bắt buộc','AC-02'],['TC-FORM-003','Thay đổi tên → Hủy','Cần BA xác nhận hành vi','Q-001']];
  if(!workbook)return <div style={{height:'100%',background:'#fff',padding:'42px 64px'}}>
    <div style={kicker}>ĐẦU VÀO</div>
    <div style={{fontSize:37,fontWeight:750,margin:'15px 0 22px'}}>Tạo test case từ Spec Pack</div>
    <div style={{borderRadius:16,padding:'18px 24px',width:490,background:'#edf5f1',fontSize:24}}>▤   Form Spec Pack · dữ liệu mẫu</div>
    <div style={{marginTop:28,fontSize:23,color:'#465964'}}>Luồng chính  ·  Kiểm tra trường bắt buộc  ·  Câu hỏi mở</div>
  </div>;
  return <div style={{height:'100%',background:'#fff',padding:'26px 33px'}}>
    <div style={{fontSize:30,fontWeight:750,marginBottom:20}}>Workbook · Test Cases</div>
    <div style={{display:'grid',gridTemplateColumns:'165px 260px 330px 120px',fontSize:19}}>
      {['ID','Steps','Expected Result','Source'].map(x=><div key={x} style={{background:teal,color:'#fff',padding:'15px 12px',fontWeight:750}}>{x}</div>)}
      {rows.flatMap((row,i)=>row.map((cell,j)=><div key={i+'-'+j} style={{height:62,padding:'12px',background:i===0?mint:i%2?'#f4f7f5':'white',borderBottom:'1px solid #d8e0db',fontWeight:i===0?700:400}}>{cell}</div>))}
    </div>
    <div style={{marginTop:16,fontSize:18,color:'#496258'}}>Trạng thái · Chờ QA review</div>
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
        <strong style={{marginLeft:10}}>{source?(workbook?'Workbook':'360 Plus Test Case Enhanced'):'Bản xem trước chuyển động'}</strong>
      </div>
      <div style={{height:433,overflow:'hidden'}}>
        <div style={{width:'100%',height:'100%',transform:`scale(${scale})`,transformOrigin:'12% 40%'}}>
          {source?<Sequence key={source} from={workbook?119:0} layout="none"><Video src={staticFile(source)} muted style={{width:'100%',height:'100%',objectFit:'contain',background:'#fff'}}/></Sequence>:<Example workbook={workbook}/>}
        </div>
      </div>
    </div>
    <Img src={staticFile('thu.png')} style={{position:'absolute',left:35,top:463,width:169,borderRadius:100,boxShadow:'0 8px 25px #17392e32'}}/>
    <div style={{position:'absolute',left:216,top:609,padding:'10px 20px',borderRadius:30,background:ink,color:'#fff',fontSize:21,fontWeight:700}}>{text}</div>
    {!source&&<div style={{position:'absolute',right:85,top:623,color:'#526861',fontSize:17,fontWeight:700}}>MINH HỌA · CHỜ CẢNH QUAY THẬT</div>}
  </AbsoluteFill>;
}

function Preview({footage,workbookFootage}){
  return <AbsoluteFill style={{background:'radial-gradient(ellipse at 92% 17%, #d8eee3 0%, transparent 49%), #faf4e9',fontFamily:'Segoe UI, Arial, sans-serif',color:ink,overflow:'hidden'}}>
    <div style={{position:'absolute',left:57,top:38,...kicker}}>360 PLUS QA</div>
    <div style={{position:'absolute',right:68,top:41,fontSize:17,letterSpacing:3,color:teal,fontWeight:700}}>TẠO TEST CASE</div>
    <Sequence durationInFrames={98}><Opening/></Sequence>
    <Sequence from={80}><Demo footage={footage} workbookFootage={workbookFootage}/></Sequence>
    <Audio src={staticFile('original-mix.wav')}/>
  </AbsoluteFill>;
}

registerRoot(()=> <Composition id="ThuPreview" component={Preview} defaultProps={{footage:'',workbookFootage:''}} width={1280} height={720} fps={30} durationInFrames={360}/>);
