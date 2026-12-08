import React from 'react';
import {AbsoluteFill, Easing, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

const ink='#131621', white='#fffbee', violet='#ae9bff', lime='#d9ff6d', peach='#ff9c8b', blue='#9bdcff';
const snappy={extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.out(Easing.cubic)};
const mono='"Cascadia Mono", Consolas, monospace';
const shots=[
  {id:'inbox',time:7,tag:'TÌNH HUỐNG',title:['Yêu cầu mới tới.','QA bắt đầu từ đâu?'],caption:'Alert Center cần được kiểm thử. QA phải biến yêu cầu thành các bước có thể chạy.',color:lime},
  {id:'pack',time:8,tag:'01 · TẠO TEST CASE',title:['Gom nguồn trước.','Hỏi AI sau.'],caption:'QA đưa yêu cầu, giao diện và quy tắc vào Spec Pack để AI có căn cứ.',color:violet},
  {id:'sheet',time:10,tag:'01 · TẠO TEST CASE',title:['Có bản nháp.','Xem từng case.'],caption:'AI soạn bản nháp. QA kiểm tra bước thực hiện, kết quả mong đợi và nguồn của từng kỳ vọng.',color:lime},
  {id:'question',time:9,tag:'01 · TẠO TEST CASE',title:['Hủy trước khi lưu.','Kỳ vọng là gì?'],caption:'Khi tài liệu chưa nêu hành vi, QA gửi câu hỏi cho BA. Chỉ cập nhật case sau khi có xác nhận.',color:peach},
  {id:'compare',time:8,tag:'02 · HỌC SẢN PHẨM',title:['Cùng một ảnh.','Sao khác nút?'],caption:'Trong ví dụ Collects, một tài khoản thấy Download, tài khoản còn lại thì không.',color:blue},
  {id:'mentor',time:10,tag:'02 · HỌC SẢN PHẨM',title:['QA trả lời trước.','AI góp ý sau.'],caption:'QA Academy giúp QA tập điều tra. Tình huống này cần đối chiếu thêm cấu hình và ngữ cảnh.',color:violet},
  {id:'gate',time:8,tag:'VAI TRÒ CỦA QA',title:['Có căn cứ rồi','mới quyết định.'],caption:'QA duyệt case trước khi chạy và xác minh điều kiện trước khi kết luận lỗi.',color:lime},
  {id:'pilot',time:11,tag:'ĐỀ XUẤT THỬ NGHIỆM',title:['Thử trên','một tính năng.'],caption:'Đo thời gian đến bộ case được duyệt và mức hỗ trợ QA mới cần để xử lý tình huống.',color:peach},
];
export const storyFrames=shots.reduce((total,shot)=>total+shot.time*30,0);

function Panel({children,x,y,w,h,fill=white,angle=0,delay=0,style={}}){
  const frame=useCurrentFrame();
  const {fps}=useVideoConfig();
  const enter=spring({frame:frame-delay,fps,config:{damping:21,stiffness:145}});
  const float=Math.sin((frame+x)/26)*3;
  return <div style={{position:'absolute',left:x,top:y,width:w,height:h,background:fill,color:ink,border:'2px solid '+ink,borderRadius:22,padding:'17px 22px',boxSizing:'border-box',boxShadow:'7px 8px 0 #12151e',opacity:Math.min(1,enter*2.1),transform:`translateY(${(1-enter)*44+float}px) rotate(${angle+(1-enter)*7}deg) scale(${.92+enter*.08})`,...style}}>{children}</div>;
}

function Micro({children}){
  return <div style={{fontFamily:mono,fontSize:15,fontWeight:750,letterSpacing:1.15}}>{children}</div>;
}

function Text({children,size=30}){
  return <div style={{fontSize:size,fontWeight:820,lineHeight:1.08,marginTop:7}}>{children}</div>;
}

function Pill({children,fill=ink,color=white}){
  return <span style={{display:'inline-block',borderRadius:30,padding:'7px 13px',background:fill,color,fontWeight:750,fontSize:16}}>{children}</span>;
}

function Route({d,delay=0,color=lime}){
  const f=useCurrentFrame();
  const draw=interpolate(f,[delay,delay+28],[0,1],snappy);
  return <svg viewBox="0 0 710 430" style={{position:'absolute',inset:0,width:'100%',height:'100%',overflow:'visible'}}>
    <path d={d} pathLength={1} fill="none" stroke={color} strokeWidth={4} strokeLinecap="round" strokeDasharray={1} strokeDashoffset={1-draw}/>
    <path d={d} fill="none" stroke="white" strokeWidth={2} strokeLinecap="round" strokeDasharray="3 15" strokeDashoffset={-f*.7} opacity={draw*.7}/>
  </svg>;
}

function GridCard({n,allowed,delay,x,fill}){
  return <Panel x={x} y={100} w={300} h={265} delay={delay} fill={fill} angle={allowed?-4:4}>
    <Micro>TÀI KHOẢN {n}</Micro>
    <div style={{margin:'14px 0 17px',height:100,borderRadius:11,overflow:'hidden',background:'#dfecf5'}}>
      <svg viewBox="0 0 250 112" width="100%" height="100%" preserveAspectRatio="none">
        <circle cx="203" cy="30" r="13" fill="#ffe59c"/><path d="M0 97L60 36 125 94 164 59 250 104V112H0Z" fill="#a594ff"/><path d="M0 98L49 72 110 102 182 83 250 104V112H0Z" fill="#6350b3"/>
      </svg>
    </div>
    {allowed?<Pill>↓ Download</Pill>:<Pill fill="#ffcdbf" color={ink}>Không thấy Download</Pill>}
  </Panel>;
}

function Diagram({shot}){
  const f=useCurrentFrame();
  const focus=f<86?0:f<168?1:2;
  switch(shot.id){
    case 'inbox': return <>
      <Route d="M110 230 H220 Q260 230 260 275 V350 H515" delay={24}/>
      <Panel x={14} y={62} w={316} h={130} fill={peach} angle={-7}><Micro>↘ YÊU CẦU MỚI</Micro><Text>Alert Center</Text></Panel>
      <Panel x={346} y={122} w={311} h={180} delay={28} angle={5}><Micro>WORKBOOK · CHƯA CÓ CASE</Micro>
        {[1,2,3].map(i=><div key={i} style={{height:14,borderRadius:4,background:'#e7e4dc',marginTop:13,width:`${88-i*8}%`}}/>)}
      </Panel>
      <Panel x={256} y={311} w={300} h={83} fill={lime} delay={48} angle={-3}><Text size={24}>Từ đâu ra test case?</Text></Panel>
    </>;
    case 'pack': return <>
      <Route d="M241 110 Q350 110 380 212 M244 221 H380 M241 332 Q350 332 380 225" delay={24} color={violet}/>
      {['Yêu cầu','Giao diện','Quy tắc'].map((item,i)=><Panel key={item} x={21+i*12} y={58+i*104} w={227} h={80} fill={[lime,blue,peach][i]} angle={i-3} delay={i*14}><Text size={26}>{item}</Text></Panel>)}
      <Panel x={383} y={110} w={295} h={225} fill={violet} angle={4} delay={65}>
        <Micro>QA → PROJECT AI</Micro><Text size={47}>Spec Pack</Text><div style={{marginTop:19,fontWeight:660,fontSize:21}}>Soạn case.<br/>Ghi rõ nguồn.</div>
      </Panel>
    </>;
    case 'sheet': return <>
      <Panel x={17} y={61} w={662} h={300} fill={white} delay={1} style={{padding:0,overflow:'hidden'}}>
        <div style={{padding:'15px 19px',background:lime,display:'flex',justifyContent:'space-between'}}><Micro>ALERT CENTER · WORKBOOK</Micro><Micro>BẢN NHÁP</Micro></div>
        <div style={{padding:'17px'}}>
          <Micro>VÍ DỤ · TC-ALT-01</Micro>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:7,marginTop:14}}>
            {['Steps','Expected Result','Source'].map((label,i)=><div key={label} style={{border:'2px solid '+ink,borderRadius:11,background:i===focus?[blue,lime,violet][i]:'#f2efe4',padding:'12px 10px',minHeight:122,transform:`translateY(${i===focus?-5+Math.sin(f/13)*2:0}px)`}}>
              <Micro>{label}</Micro><div style={{marginTop:10,fontSize:20,lineHeight:1.2,fontWeight:740}}>{['Chọn một cảnh báo.','Chi tiết cảnh báo hiển thị.','Spec Pack · Yêu cầu'][i]}</div>
            </div>)}
          </div>
        </div>
      </Panel>
      <Panel x={318} y={337} w={306} h={69} delay={56} fill={lime} angle={-4}><Micro>✓ QA ĐỐI CHIẾU NGUỒN</Micro></Panel>
    </>;
    case 'question': return <>
      <Route d="M155 178 C155 271 254 280 274 280 H552" delay={28} color={peach}/>
      <Panel x={27} y={63} w={374} h={140} delay={4} fill={white} angle={-4}><Micro>EXPECTED RESULT</Micro><Text>Tài liệu chưa nêu</Text><div style={{marginTop:11,fontWeight:670}}>Bấm Hủy thì dữ liệu ra sao?</div></Panel>
      <Panel x={239} y={205} w={398} h={84} delay={46} angle={4} fill={peach}><Text size={24}>QA gửi câu hỏi cho BA</Text></Panel>
      <Panel x={326} y={319} w={336} h={70} delay={115} fill={lime} angle={-2}><Micro>XÁC NHẬN → CẬP NHẬT CASE</Micro></Panel>
    </>;
    case 'compare': return <>
      <GridCard n="A" x={24} allowed delay={3} fill={white}/>
      <GridCard n="B" x={367} delay={21} fill={blue}/>
      <Panel x={236} y={49} w={241} h={59} fill={violet} delay={39} angle={-2}><Micro>CÙNG MỘT ẢNH COLLECTS</Micro></Panel>
      <Panel x={270} y={353} w={206} h={66} fill={peach} delay={85} angle={3}><Micro>BÁO BUG NGAY?</Micro></Panel>
    </>;
    case 'mentor': return <>
      <Route d="M160 114 H446 Q509 114 509 177 V263" color={violet} delay={18}/>
      <Panel x={17} y={66} w={424} h={118} fill={white} angle={-3}><Micro>QA ACADEMY · BÀI TẬP</Micro><Text size={24}>Vì sao nút Download có thể bị ẩn?</Text></Panel>
      <Panel x={256} y={187} w={405} h={92} fill={blue} angle={4} delay={47}><Micro>QA TRẢ LỜI</Micro><Text size={25}>Role · Permission</Text></Panel>
      <Panel x={49} y={288} w={469} h={105} delay={110} fill={violet} angle={-3}><Micro>AI MENTOR GỢI Ý KIỂM TRA THÊM</Micro><Text size={27}>Cấu hình · Ngữ cảnh</Text></Panel>
    </>;
    case 'gate': return <>
      <Route d="M160 128 Q170 224 329 229 M542 126 Q530 230 370 229 M349 230 V337" delay={36}/>
      <Panel x={21} y={60} w={276} h={115} fill={violet} angle={-5}><Micro>AI</Micro><Text size={25}>Bản nháp & góp ý</Text></Panel>
      <Panel x={393} y={65} w={272} h={112} fill={blue} angle={5} delay={18}><Micro>QA</Micro><Text size={25}>Đối chiếu & xác minh</Text></Panel>
      <Panel x={193} y={232} w={314} h={143} fill={lime} angle={-2} delay={65}><Micro>QUYẾT ĐỊNH</Micro><Text size={33}>Duyệt case<br/>hoặc làm rõ</Text></Panel>
    </>;
    case 'pilot': return <>
      <Route d="M100 116 H342 Q368 116 368 149 V290 H607" color={peach} delay={5}/>
      <Panel x={25} y={65} w={475} h={130} fill={lime} angle={-4}><Micro>01 · THỬ TẠO TEST CASE</Micro><Text size={26}>Đo thời gian đến bộ case được duyệt</Text></Panel>
      <Panel x={193} y={233} w={480} h={137} fill={violet} angle={4} delay={52}><Micro>02 · THỬ ONBOARDING</Micro><Text size={26}>Đo mức hỗ trợ QA mới cần</Text></Panel>
    </>;
  }
}

function Scene({shot,index}){
  const f=useCurrentFrame();
  const {fps}=useVideoConfig();
  const dur=shot.time*fps;
  const enter=interpolate(f,[0,15],[0,1],snappy);
  const exit=interpolate(f,[dur-10,dur-1],[0,1],snappy);
  const phase=shot.id==='pilot'?1:0;
  return <AbsoluteFill style={{overflow:'hidden',background:ink,color:white,fontFamily:'Segoe UI, Arial, sans-serif'}}>
    <AbsoluteFill style={{background:`radial-gradient(ellipse at ${65+Math.sin(f/49)*10}% 35%, ${phase?'#4b293a':'#292044'}, transparent 65%)`}}/>
    <AbsoluteFill style={{backgroundImage:'radial-gradient(#f9f1ff42 1px, transparent 1px)',backgroundSize:'25px 25px',backgroundPosition:`${f*.57}px ${f*.24}px`,opacity:.5}}/>
    <div style={{position:'absolute',left:56,top:32,display:'flex',alignItems:'center',gap:12}}>
      <div style={{background:white,color:ink,borderRadius:40,padding:'7px 11px',fontSize:15,fontWeight:900}}>QA</div>
      <Micro>360 PLUS / AI WORKFLOW</Micro>
    </div>
    <div style={{position:'absolute',right:57,top:39,color:shot.color}}><Micro>{shot.tag}</Micro></div>
    <div style={{position:'absolute',left:53,top:204,width:462,transform:`translateX(${-22*(1-enter)-exit*19}px)`,opacity:enter}}>
      {shot.title.map((word,i)=>{
        const rise=interpolate(f,[1+i*7,20+i*7],[0,1],snappy);
        return <div key={word} style={{fontWeight:900,fontSize:i===0?55:59,lineHeight:1.05,letterSpacing:-2.6,color:i?shot.color:white,transform:`translateY(${(1-rise)*24}px)`,opacity:rise}}>{word}</div>;
      })}
      <div style={{height:5,width:47+enter*96,background:shot.color,borderRadius:10,marginTop:20}}/>
    </div>
    <div style={{position:'absolute',left:518,top:111,width:710,height:430,opacity:enter,transform:`translateX(${(1-enter)*45-exit*13}px) scale(${1+f*.00007})`,transformOrigin:'55% 44%'}}>
      <Diagram shot={shot}/>
    </div>
    <div style={{position:'absolute',left:55,right:55,bottom:56,display:'flex',gap:18,alignItems:'baseline',padding:'19px 22px',border:'1px solid #ffffff33',background:'#15202b',borderRadius:16,opacity:enter}}>
      <span style={{color:shot.color,fontFamily:mono,fontWeight:800,fontSize:18}}>{String(index+1).padStart(2,'0')}</span>
      <span style={{fontSize:22,fontWeight:650}}>{shot.caption}</span>
    </div>
    <div style={{position:'absolute',left:55,right:55,bottom:30,height:3,borderRadius:10,background:'#ffffff35'}}>
      <div style={{height:'100%',width:`${100*(f+1)/dur}%`,borderRadius:10,background:shot.color}}/>
    </div>
    <div style={{position:'absolute',top:0,left:0,width:`${100*exit}%`,height:'100%',background:shot.color,opacity:exit*.95,pointerEvents:'none',transform:'skewX(-10deg) translateX(-75px)',transformOrigin:'bottom left'}}/>
  </AbsoluteFill>;
}

export function QAStory(){
  let start=0;
  return <AbsoluteFill style={{background:ink}}>
    {shots.map((shot,index)=>{
      const from=start;
      const duration=shot.time*30;
      start+=duration;
      return <Sequence key={shot.id} from={from} durationInFrames={duration} name={shot.title.join(' ')}>
        <Scene shot={shot} index={index}/>
      </Sequence>;
    })}
  </AbsoluteFill>;
}
