import React from 'react';
import timing from './timing.json';
import {C,Ico,Logo,roboto} from '../device-move-v6/ui';
import {snap} from '../../anim';
import {Pointer} from '../../kit/Pointer';
import {Note} from './index';
import {Guide} from './Guide';

const SC=timing.scenes;
const notes=[
'',
'bell|Alert Center|Broadcast Events;grid|Five statuses|Check the date range;search|Search by title|North Wing',
'gear|Filter|Category and priority;ctrl|Columns|Sort, show or hide;file|Export|CSV, Excel or JSON',
'gear|Settings|Templates › Broadcasts;note|Drill check-in|Reusable details;check|Set as default|Optional',
'plus|New event|Start with +;pencil|North Wing drill|Ask for a check-in;file|Drill.pdf|Attach instructions',
'bell|Delivery|At least one channel;chat|Quick check-in|Standard Response;note|Custom questions|One extra step',
'plus|Add question|Questionnaire · Step 2;help|Single Selection|Yes or No;pin|Short Text|Ask for a location;grid|Multi-Select|One or more answers',
'rules|Display rule|Use an earlier answer;check|Show location|Only when Yes;note|Check order|Keep Q1 first',
'gear|Settings|Customize;members|North Wing team|Seven recipients;check|Active list|Ready to reuse',
'members|Add recipients|People and devices;globe|Workspace scope|Check both options;check|Recipient List|North Wing team',
'note|Event Details|Verify the message;members|Check the counts|Review each channel;check|Seven recipients|Only the drill team',
'pencil|Draft|Edit later;watch|Scheduled|Check the time zone;check|Active|Delivery starts',
'bell|Activity & Push|Open the alert;mail|Email and SMS|Same broadcast;file|Drill.pdf|Read the instructions',
'bell|Drill reminder|Information only;file|Open the PDF|No reply needed',
'mail|Respond|Open the message;tri|Need Help|Add a location;check|Submit Response|Look for confirmation',
'help|Visible questions|Follow the prompts;pin|East entrance|Location appears;check|Required fields|Answer before sending',
'report|Response rate|Check the event;tri|Two need help|Read the comments;note|Drill survey|One reply out of seven',
'pencil|Reason|New meeting point;members|Who needs it?|Check the audience;mail|Send Now|Review the update',
'bell|Activity|Updated instructions;check|Acknowledged|Kelly has replied;report|History|Track the follow-up',
'check|Complete|Record the reason;mail|Notify the team?|Choose a follow-up;report|Completed|History is available',
'close|Cancel|Separate reminder;mail|Optional notice|Explain the change;report|Event History|Confirm Canceled',
'file|All five states|Copy and view history;watch|Before delivery|Edit or delete;check|After delivery|Review the outcome'
];
// Cue index, spoken word index and pointer destination in the product area.
type Tap=[number,number,number,number];
const clicks:Record<number,Tap[]>={
1:[[0,1,55,245],[0,5,210,143],[2,6,908,99]],2:[[1,1,1090,98],[2,2,400,345],[3,2,987,99]],
4:[[0,5,1110,253],[1,2,605,186],[3,1,132,487],[4,3,245,558]],
5:[[1,7,891,387],[3,1,905,450],[3,8,1090,586]],
6:[[0,3,590,447],[0,8,886,281],[1,7,370,483],[2,3,286,344],[2,6,857,570],[3,0,1103,170],[4,3,370,483],[4,9,854,572]],
7:[[1,2,287,450],[4,12,1090,585]],
9:[[3,7,340,430],[4,5,1088,585]],10:[[3,3,974,586],[4,7,1090,586]],
11:[[0,2,636,584],[1,4,76,310],[4,5,76,197],[4,9,1030,584]],
12:[[1,6,422,183]],13:[[1,4,555,463]],14:[[0,4,725,505],[2,2,233,389],[3,2,860,558]],
15:[[1,1,442,224],[1,6,230,224],[2,8,395,409],[4,5,836,555]],
16:[[0,6,1011,101],[1,4,771,197]],17:[[1,5,600,257],[3,11,1075,581]],
18:[[0,9,861,563]],19:[[0,8,430,143],[1,1,298,221],[2,6,97,221],[3,6,1020,581]],
20:[[1,4,97,221],[3,1,298,221],[4,1,1020,581]]
};
const time=(i:number,c:number,w=0)=>SC[i].cues[c].words[w].s-SC[i].start;
export const taps=Object.entries(clicks).flatMap(([i,arr])=>arr.map(([c,w])=>SC[+i].start+time(+i,c,w)));
const blue=C.blue, ink=C.ink, muted=C.gray, green='#08784c', red='#c63330', line='2px solid '+C.line;
type CSS=React.CSSProperties;
const white='#fff', soft='#f4f7fc';
const statuses=['Draft','Scheduled','Active','Completed','Canceled'],colors=['#7653cb','#0878dc','#149951','#177a54',red];
const badge=(s:string,color=blue)=><span style={{padding:'6px 14px',borderRadius:10,background:color,color:white,fontWeight:700,fontSize:21,display:'inline-block'}}>{s}</span>;
const icon=(n:string,c=blue,s=28)=><Ico n={n} c={c} s={s}/>;
const panel:CSS={background:white,border:line,borderRadius:14};
const name='North Wing drill',team='North Wing team',question='Do you need help?',place='East entrance';
export const Walk=({i,f}:{i:number;f:number})=>{
const sc=SC[i], t=(c:number,w=0)=>time(i,c,w), after=(c:number,w=0)=>f>=t(c,w);
const q=Math.max(0,sc.cues.filter(c=>f>=c.words[0].s-sc.start-3).length-1);
const age=f-t(q), progress=snap(age,16);
const stage:React.ReactNode[]=[];
const box=(x:number,y:number,w:number,h:number,children:React.ReactNode,css:CSS={},hot=false)=>{
stage.push(<div key={stage.length} style={{position:'absolute',left:x,top:y,width:w,height:h,display:'flex',alignItems:'center',gap:12,fontSize:24,boxSizing:'border-box',...css,...(hot?{outline:'4px solid '+blue,outlineOffset:3,boxShadow:'0 0 0 '+(6+4*Math.sin(f/6))+'px #295bff18'}:{})}}>{children}</div>);
};
const txt=(x:number,y:number,w:number,v:React.ReactNode,size=24,color=ink,bold=false)=>box(x,y,w,40,v,{fontSize:size,color,fontWeight:bold?700:400});
const type=(s:string,c:number,w=0,d=30)=>s.slice(0,Math.max(0,Math.ceil((f-t(c,w))*s.length/d)));
const field=(x:number,y:number,w:number,label:string,value:string,hot=false,drop=false,h=69)=>box(x,y,w,h,<><span style={{position:'absolute',left:12,top:-13,fontSize:19,color:hot?blue:muted,padding:'0 6px',background:white}}>{label}</span>{value}{drop&&icon('chev',muted,21)}</>,{...panel,padding:'7px 17px 0',justifyContent:'space-between',fontSize:23},hot);
const btn=(x:number,y:number,w:number,s:string,active=true,hot=false)=>box(x,y,w,50,s,{background:active?blue:'#e1e5ed',borderRadius:10,color:active?white:muted,justifyContent:'center',fontSize:22,fontWeight:700},hot);
const radio=(v:boolean)=> <span style={{width:24,height:24,borderRadius:20,border:'3px solid '+(v?blue:muted),background:v?blue:white,boxShadow:'inset 0 0 0 4px white',boxSizing:'border-box'}}/>;
const web=(title:string)=>{
box(0,0,1180,66,<><Logo s={24}/><span style={{marginLeft:110,display:'flex',gap:14,alignItems:'center',background:white,border:line,borderRadius:8,padding:'8px 20px',width:510,fontSize:20,color:muted}}>{icon('search',muted,22)} Search or run a command…</span><div style={{flex:1}}/>{icon('bell')}{icon('chat')}{icon('user')}</>,{padding:'0 25px',background:soft,borderBottom:line});
txt(32,78,870,'Alert Center   ›   Broadcast Events'+(title?'   ›   '+title:''),24,blue,true);
};
const wizard=(step:number,five=false)=>{
txt(32,12,800,'Create Broadcast Event',29,ink,true);
let labels=['Details',...(five?['Questionnaire']:[]),'Recipients','Review','Send or Schedule'];
labels.forEach((v,k)=>box(32+k*(five?217:278),66,k===labels.length-1?263:193,44,<><b style={{background:k<=step?blue:'#9299a5',color:white,borderRadius:25,padding:'5px 11px'}}>{k<step?'✓':k+1}</b>{v}</>,{fontSize:21,fontWeight:700,color:k<=step?ink:muted}));
box(0,550,1180,90,null,{borderTop:line});
txt(step===3?552:635,565,180,'Save as Draft',21,ink,true);txt(step===3?744:837,565,95,'Cancel',21);
if(step)txt(step===3?857:952,565,75,'Back',21);
if(step<3||five)btn(1032,560,116,'Next',(i!==4||q===4)&&(i!==9||q>=3)&&(i!==5||q>0||age>35),(i===5&&q===2)||(i===10&&q===4));
};
const delivery=(mode:string,on=true)=>{
box(776,137,370,392,null,panel);txt(800,151,316,'Delivery',26,ink,true);
['Activity & Push Notification','Email','SMS'].forEach((l,j)=>{
box(800,214+j*54,326,44,<>{icon(['bell','mail','chat'][j],muted,22)}{l}<div style={{marginLeft:'auto',width:41,height:22,background:on?'#94acf4':'#ddd',borderRadius:20}}><div style={{marginLeft:on?17:0,background:on?blue:muted,width:24,height:24,borderRadius:20}}/></div></>,{fontSize:18,fontWeight:500});
});field(799,406,320,'Response Mode',mode,i===5,true);
};
const list=(empty=false)=>{
web('');box(0,128,108,512,null,{background:soft,borderRight:line});
['Home','Project','Alert Center','Collects','Dashboards','Map'].forEach((v,j)=>box(1,135+j*76,105,73,<>{icon(['home','project','bell','collect','dash','map'][j],j===2?blue:muted)}{v}</>,{fontSize:16,background:j===2?C.sel:soft,flexDirection:'column',gap:4,justifyContent:'center',color:j===2?blue:ink}));
['Broadcast Events','Insights & KPIs','Info Alerts','Action Alerts'].forEach((v,j)=>box(110,128+j*56,186,52,v,{fontSize:19,paddingLeft:14,color:j?ink:blue,background:j?white:C.sel},i===1&&!j&&!q));
['Today','Week','Month','All'].forEach((v,k)=>box(608+k*83,76,78,43,v,{...panel,fontSize:19,justifyContent:'center',background:k===(empty?0:3)?C.sel:white}));
box(970,75,184,44,<>{icon('file')}{icon('more')} Filter {icon('gear')}</>,{fontSize:21},i===2&&q===1);
['All Broadcast',...statuses].forEach((v,k)=>box(310+k*142,140,133,75,<>{v}<b style={{fontSize:30,color:colors[k-1]||blue}}>{empty?0:[5,1,1,3,0,0][k]}</b></>,{...panel,fontSize:18,fontWeight:700,flexDirection:'column',gap:2,justifyContent:'center',background:i===1&&q===1&&after(1,Math.min(3+k*2,sc.cues[1].words.length-1))?C.sel:white}));
box(318,232,620,45,<>{icon('search')}{i===1&&q===3?type('North Wing',3):'Search by title'}</>,{color:muted},i===1&&q===3);
box(1088,231,44,44,icon('plus',white,24),{display:'grid',placeItems:'center',borderRadius:30,background:blue},i===4);
if(empty){txt(599,403,380,'No results found',29,muted,true);return}
const data=[name,'Drill reminder','Drill survey','Team briefing','Shift change'];
if(i===2&&q>=2)data.sort();
['Broadcast Title','Status','Category','Priority'].forEach((s,k)=>txt([320,568,754,976][k],292,225,s+(i===2&&k===0&&q===2?' ↑':''),21,ink,true));
data.forEach((s,k)=>{if(i===1&&q===3&&age>18&&k)return;
let m=s==='Team briefing'?1:s==='Shift change'?0:2;
box(311,342+k*55,837,54,null,{borderTop:line});txt(320,348+k*55,245,s,22);txt(568,348+k*55,180,badge(statuses[m],colors[m]));txt(754,348+k*55,200,'Test / Drill',21);txt(976,348+k*55,155,'Normal     ⋯',21);
});
};
if(i===1||i===2||(i===4&&!after(0,6))){
list(i===1&&!after(2,6));
if(i===2){
const options=[['Date range','Today','Week','Month','All','Custom Date Range'],['Filter','Category  ·  Test / Drill','Priority  ·  Normal'],['Show / Hide Columns','✓   Broadcast Title','✓   Status','✓   Category',age>40?'□   Priority':'✓   Priority'],['Export','CSV','Excel','JSON']][q];
box(786,129,363,options.length*60+24,options.map((o,k)=><div key={o} style={{padding:'12px 18px',fontWeight:k?500:700,color:k?ink:blue,background:k&&k===1+Math.floor(Math.max(age,0)/22)%(options.length-1)?C.sel:white,borderRadius:10}}>{o}</div>),{...panel,display:'block',padding:10,boxShadow:'0 16px 44px #1234'});
}
}else if(i===4||i===5){
const custom=i===5&&q===3&&after(3,1);
wizard(0,custom);delivery(custom?'Questionnaire':'Standard Response',i!==5||q>0||age>35);
const ready=i===5;
field(36,145,702,'Broadcast Template',ready||after(1,2)?'Drill check-in':'No Template Selected',i===4&&q===1,true);
field(36,234,702,'Title *',ready?name:type(name,2),i===4&&q===2&&age<35);
field(36,320,702,'Subtitle *',ready?'Team check-in':type('Team check-in',2,5),i===4&&q===2&&age>=35&&age<65);
field(36,403,702,'Message *',ready?'Please confirm you received this drill notice.':type('Please confirm you received this drill notice.',2,8),i===4&&q===2&&age>=65);
txt(40,483,205,ready||after(3,2)?'✓  Drill.pdf':'↑  Upload PDF',21,blue,true);
txt(255,483,240,ready||after(4,2)?'Test / Drill  ▾':'Category *',22,ink,true);
txt(510,483,202,ready||after(4,4)?'Normal  ▾':'Priority *',22,ink,true);
if(i===4&&q===4&&age<55)box(470,253,251,224,['Critical','High','Normal','Low'].map(v=><div key={v} style={{padding:11,background:v==='Normal'?C.sel:white}}>{v}</div>),{...panel,padding:10,display:'block',boxShadow:'0 10px 30px #1233'});
if(i===5&&q===1)box(796,298,332,184,['None','Standard Response','Questionnaire'].map((v,j)=><div key={j} style={{padding:12,background:j===1?C.sel:white}}>{v}</div>),{...panel,padding:8,display:'block',boxShadow:'0 10px 30px #1233'});
}else if(i===6||(i===7&&(q<2||q===4))){
const rule=i===7;
const short=rule||q===3;
const multi=!rule&&q===4;
const empty=!rule&&f<t(2,6);
const showEditor=rule?q<2:(f>t(0,3)&&f<t(2,6))||(f>t(3)&&f<t(4,9));
wizard(1,true);
box(34,132,1112,392,null,panel);
box(36,133,1107,75,<>{icon('search',muted)} Search by Question</>,{borderBottom:line,paddingLeft:23,color:muted,fontSize:22});
box(1081,148,44,44,icon('plus',white,24),{display:'grid',placeItems:'center',borderRadius:24,background:blue});
if(empty){
  box(390,254,400,63,icon('note',muted,54),{justifyContent:'center'});
  box(340,319,500,45,'No questions',{justifyContent:'center',fontWeight:700});
  box(258,369,664,40,'Get started by adding the first question.',{justifyContent:'center',color:muted,fontSize:21});
  box(473,424,234,48,<>{icon('plus')} Add question</>,{...panel,color:blue,justifyContent:'center',fontSize:22},!showEditor);
  btn(1032,560,116,'Next',false);
}else{
  const count=rule||f>=t(4,9)?3:multi?2:1;
  [question,'Where are you?','How can we reach you?'].slice(0,count).forEach((s,k)=>{
    box(57,221+87*k,1057,80,<>{icon('more',muted)} <b>{k+1}</b> {s}<div style={{flex:1}}/>{badge(['Single Selection','Short Text','Multi-Select'][k],muted)}</>,{borderBottom:line});
  });
}
if(showEditor){
  const required=!rule&&q===2&&after(2,3);
  const enabled=rule&&q===1&&after(1,2);
  const y=short&&!enabled?66:0;
  const value=rule?'Where are you?':short?type('Where are you?',3,1,25):multi?type('How can we reach you?',4,0,29):type(question,1,0,34);
  const choices=multi?['Email','SMS']:['Yes','No'];
  const a=multi?after(4,4):!short&&after(1,8);
  const b=multi?after(4,7):!short&&after(1,10);
  box(0,0,1180,640,null,{background:'#10182663'});
  box(216,13+y,748,612-y*2,null,{background:white,borderRadius:18,boxShadow:'0 18px 54px #0d19333b'});
  txt(248,25+y,640,'New Question',27,ink,true);
  field(249,85+y,682,'Question *',value,!rule&&q===1&&age<42,false,56);
  field(249,164+y,682,'Helper Text','',false,false,51);
  txt(255,212+y,664,'Additional guidance to help answer the question.',17,muted);
  field(249,259+y,682,'Answer Type *',short?'Short Text':multi?'Multi-Select':after(0,6)?'Single Selection':'Short Text',!rule&&q!==1&&q!==2,true,55);
  ['Required','Display Rule'].forEach((v,k)=>{
    const on=k?enabled:required;
    const inactive=k&&empty;
    box(256,326+y+43*k,330,38,<><div style={{width:48,height:20,borderRadius:20,background:on?'#99b4ff':'#dadde4'}}>
      <div style={{width:26,height:26,borderRadius:20,background:on?blue:muted,transform:'translate('+(on?23:0)+'px,-3px)',color:white,textAlign:'center',fontSize:19}}>{on?'✓':'−'}</div>
    </div>{v}</>,{fontSize:21,opacity:inactive?.43:1,color:on?blue:ink,fontWeight:on?700:400});
  });
  if(!short&&after(0,6)){
    box(248,416,684,115,null,panel);
    txt(265,419,600,'Answer Options',21,ink,true);
    box(265,466,178,46,<>{icon('plus',blue,23)}Add option</>,{...panel,justifyContent:'center',fontSize:20,color:blue});
    if(a)box(462,465,194,47,choices[0],{...panel,justifyContent:'center',background:soft});
    if(b)box(674,465,224,47,choices[1],{...panel,justifyContent:'center',background:soft});
  }
  if(enabled){
    txt(256,424,660,'Conditionally Visible',23,blue,true);
    if(after(1,8))box(255,475,669,54,<>{icon('rules')} Q1   ·   {question}</>,{...panel,paddingLeft:18,background:soft});
  }
  txt(612,553-y,104,'Cancel',21);
  btn(730,548-y,201,'Add Question',!!value&&(short||b));
}
}else if([3,7,8].includes(i)){
const steps:Record<number,string[][]>={
3:[['gear','Settings','Templates   ›   Broadcasts'],['pencil','Drill check-in','North Wing team'],['note','Broadcast details','Title, message and response mode'],['help','Questionnaire','Include questions if needed'],['members','Recipients and delivery','North Wing team   ·   Push, email, SMS'],['check','Set as default','Saved template   ·   Optional']],
7:[['pin','Where are you?','Short Text   ·   Display Rule'],['rules','Conditionally Visible','Q1   ·   Single Selection'],['check','Q1   is equal to   Yes',age>39?'Yes    →    Show location':'No    →    Hide location'],['grid','Drag to reorder','Move contact options   ·   Remove extras'],['note','Check dependencies','Q1 comes before the location question']],
8:[['gear','Settings','Customize   ›   Recipient Lists'],['members',team,'Kelly and six teammates   ·   Save'],['check','Manage list',age<32?'Edit members':age<70?'Deactivate list':'Activate list   →   Ready to use']]
};
const arr=steps[i];txt(55,27,1070,sc.title,35,blue,true);
const first=Math.max(0,q-2);
arr.slice(first,first+3).forEach(([ic,a,b],k)=>{
const ix=k+first,hot=ix===q,y=108+163*k;
box(100,y+60,4,165*(k===2?0:1),null,{background:C.line});
box(63,y+28,78,78,icon(ic,ix<=q?white:blue,40),{borderRadius:44,background:ix<=q?blue:C.sel,justifyContent:'center'});
box(177+(hot?28*(1-progress):0),y,933,137,<><strong style={{fontSize:31}}>{a}</strong><div style={{color:muted,fontSize:26}}>{b}</div></>,{...panel,paddingLeft:35,flexDirection:'column',justifyContent:'center',alignItems:'flex-start',background:hot?soft:white,opacity:ix<=q?1:.48},hot);
});
}else if(i===9||(i===10&&q===3&&age>45)){
wizard(1);txt(38,123,800,'Add recipients',26,ink,true);
['User or AD Group','Security Role','Smartphone','Mobile Number','Email Address'].forEach((s,k)=>field(38+k%3*370,189+85*Math.floor(k/3),347,s,'',q===(k<3?0:1)));
txt(39,341,550,'□   Include all workspace users',22,q===2?blue:ink);
txt(556,341,580,'□   Include all workspace smartphones',22,q===2?blue:ink);
field(39,401,691,'Recipient List',q>=3?team:'',q===3,true);
if(q>=3)box(38,484,1100,55,<>{icon('members')} {team}   ·   7 <div style={{flex:1}}/>{i===10&&age<77?'Extra contact    ×':'✓   Selected'}</>,{...panel,padding:'0 20px',color:green});
}else if(i===10){
wizard(2);
const fixed=q>=4;
txt(40,135,690,'Event Details',27,ink,true);
field(40,209,654,'Title',name,q===0);
txt(45,297,660,'Please confirm you received this drill notice.',24);
txt(45,354,700,'Test / Drill     •     Normal     •     Standard Response',22,blue,true);
txt(45,411,600,'Drill.pdf',23,blue,true);
if(q===1)txt(45,471,680,'For a survey, check the questions here.',23,muted);
box(732,147,415,376,null,panel,q>=2);
txt(754,168,386,'Recipients & Delivery Channels',23,ink,true);
['Total Selected','Mobile App (Push)','Email','SMS'].forEach((v,k)=>{
txt(755,233+60*k,267,v,23,muted);txt(1081,233+60*k,58,String([fixed?7:8,4,fixed?2:3,1][k]),25,!fixed&&k===0?red:ink,true)});
}else if(i===11){
wizard(3);const later=q>0&&q<4;
box(41,145,1097,108,<>{radio(!later)}{icon('mail')}<b>Send Now</b>   ·   Deliver immediately</>,{...panel,paddingLeft:22,background:later?white:C.sel},q===4);
box(41,273,1097,245,null,{...panel,background:later?soft:white});
box(64,285,900,50,<>{radio(later)}<b>Schedule for Later</b></>);
field(70,365,270,'Date',later?'Jan 15, 2027':'',q===1);
field(360,365,250,'Time',later?'10:00 AM':'',q===1);
field(630,365,475,'Time Zone','(UTC−05:00) Eastern Time',q===2);
if(q===3)txt(70,456,900,<>{badge('Scheduled')} {icon('arrow')} 10:00 AM {icon('arrow')} {age>55&&badge('Active',green)}</>);
if(!later)btn(925,560,223,'Send Broadcast Now',true,q===4);
if(q===4&&after(4,10))txt(50,564,300,badge('Active',green));
if(q===0)txt(50,564,400,badge('Draft   →   Edit',colors[0]));
}else if(i===12){
web('Activity');
['Activity & Push','Email','SMS'].forEach((v,k)=>{
const selected=q===1?k===0:q===2?k===(age<64?1:2):q===3?k===1:true;
box(38,157+k*138,428,107,<>{icon(['bell','mail','chat'][k],blue,39)}<div><b>{v}</b><div style={{fontSize:20,color:muted,marginTop:8}}>{['Activity panel or mobile push','Kelly’s inbox','Link on Kelly’s phone'][k]}</div></div></>,{...panel,paddingLeft:27,background:selected?C.sel:white},selected);
});
box(510,133,621,471,null,panel);box(551,162,540,46,<Logo s={24}/>,{justifyContent:'center'});
txt(562,246,510,name,34,ink,true);txt(562,303,500,'Team check-in',24,muted);
txt(562,354,559,'Please confirm you received this drill notice.',23);
txt(562,421,480,'Additional Info (PDF)    Drill.pdf',24,blue,true);
btn(562,507,329,'Respond to Broadcast',true,q===3);
}else if([13,14,15,18].includes(i)){
const isQ=i===15,none=i===13,loop=i===18;
const success=i===14&&q===3&&age>29||isQ&&q===4&&age>51||loop&&q===0&&age>81;
if(loop&&q>0){
web('Event History');txt(48,152,800,name,33,ink,true);
['Follow-up','Event Sent'].forEach((v,k)=>box(47,238+k*93,1084,78,<>{icon(k?'mail':'check',green)}<b>{v}</b><div style={{flex:1}}/>{k?'Team check-in':'New meeting point'}{badge('Active',green)}</>,{...panel,padding:'0 29px'},q===1&&!k));
txt(50,469,1080,q===2?'Continue monitoring the drill':'Kelly    ·    Acknowledged',29,green,true);
}else if(i===14&&q===0&&age<50){
box(140,50,900,531,null,panel);box(180,98,820,54,<Logo s={24}/>,{justifyContent:'center'});
box(150,206,880,63,name,{justifyContent:'center',fontSize:39,fontWeight:700});
box(150,295,880,64,'Please confirm you received this drill notice.',{justifyContent:'center',fontSize:26});
box(150,379,880,48,'Additional Info (PDF)    Drill.pdf',{justifyContent:'center',color:blue});btn(412,473,356,'Respond to Broadcast',true,true);
}else{
box(126,20,928,600,null,{...panel,background:soft});
txt(160,42,850,none?'Broadcast Event':'Respond to Broadcast',26,ink,true);
txt(160,101,870,<>{icon('bell',red,32)} {none?'Drill reminder':isQ?'Drill survey':name}</>,30,ink,true);
if(isQ){
const yes=q>1||q===1&&after(1,6);
txt(164,153,808,<>{question} {badge(q?'✓ Required':'Required',q?green:red)}</>,23,ink,true);
box(174,202,800,50,<>{radio(yes)} Yes <span style={{width:113}}/>{radio(q===1&&!yes)} No</>);
const reveal=snap(f-t(1,6),16);
if(yes){
  const start=stage.length;
  field(165,276,849,'Where are you?',type(place,2),q===2);
  const fieldNode=stage.splice(start);
  stage.push(<div key={start} style={{position:'absolute',inset:0,opacity:reveal,transform:`translateY(${(reveal-1)*18}px)`}}>{fieldNode}</div>);
}
txt(168,268+91*reveal,800,'How can we reach you?',22,muted);
txt(168,306+91*reveal,800,after(2,6)?'☑  Email            ☑  SMS':'□  Email            □  SMS',23,blue,true);
field(166,454,846,'Additional Comments (Optional)',type('I’m near the doors.',4),q===4,false,58);
}else{
txt(161,165,866,loop?'Meet the coordinator at the east entrance.':none?'Please read the drill instructions before the exercise.':'Please confirm you received this drill notice.',25);
txt(162,none?291:211,851,'Test / Drill     •     Normal',23,muted);
txt(162,none?441:249,850,'Additional Info (PDF)     Drill.pdf',23,blue,true);
if(!none){
['Acknowledge Message','Need Help'].forEach((s,k)=>{
const hot=loop?!k:q>=2&&!!k;
box(165,301+k*69,850,57,<>{icon(k?'tri':'check',k?red:green)}<b>{s}</b></>,{...panel,fontSize:22,paddingLeft:20,background:hot?k?'#ffe6e3':'#def6e8':white,borderColor:hot?k?red:green:C.line});
});
field(166,458,846,'Additional Comments (Optional)',loop?'Received.':type('I’m at the east entrance.',2,4),false,false,58);
}
}
if(!none){btn(764,539,249,'Submit Response',loop||q>=(isQ?3:2));if(success)txt(167,546,571,'✓   Response submitted successfully.',23,green,true)}
}
}else if(i===16){
const survey=q>=3;
web(survey?'Drill survey':name);btn(927,75,214,'View Details',true,q===0);
const labels=survey?['All Recipients','Responded','No Response']:['All Recipients','Acknowledged','Need Help','No Response'];
const width=1110/labels.length;
labels.forEach((s,k)=>box(35+width*k,147,width-14,119,<><span>{s}</span><strong style={{fontSize:32}}>{(survey?['7','1  (14.3%)','6  (85.7%)']:['7','0','2  (28.6%)','5  (71.4%)'])[k]}</strong></>,{...panel,flexDirection:'column',alignItems:'flex-start',justifyContent:'center',paddingLeft:21,fontWeight:700,color:s==='Need Help'?red:ink},q===1&&k===2||q===3&&k===1));
['Name','Response','Response Time',survey?'Questionnaire Answers':'Additional Comments'].forEach((v,k)=>txt([45,244,493,745][k],300,389,v,22,ink,true));
['Kelly','Alex','Sam'].forEach((v,k)=>{
const responded=survey?k===0:k<2;
box(35,350+70*k,1105,65,null,{background:q===2&&!k?C.sel:white,borderTop:line});
txt(52,363+k*70,174,v,23,ink,true);txt(244,363+70*k,239,badge(responded?survey?'Responded':'Need Help':'No Response',responded?survey?green:red:'#bb6000'));txt(493,363+70*k,222,responded?'10:0'+(k+1)+' AM':'—');
txt(745,363+70*k,382,k?'—':survey?'Yes   ·   East entrance':'I’m at the east entrance.',22);
});
txt(45,574,1090,'Complete Broadcast          Send Follow-Up          Cancel Broadcast          History',23,blue,true);
}else if([17,19,20].includes(i)){
const follow=i===17,end=i===19,cancel=i===20;
const title=follow?'Send Follow-Up':end?'Complete Broadcast':'Cancel Broadcast';
const reason=follow?'Meeting point changed':end?'Drill finished':'Duplicate reminder';
const silent=end&&q===1||cancel&&q>=3;
txt(32,22,840,title,30,ink,true);
field(39,103,696,(follow?'Follow-up':end?'Complete':'Cancel')+' Reason *',type(reason,follow?1:0),q===(follow?1:0),false,79);
if(!follow)box(62,195,650,51,<>{radio(!silent)}Send Follow-up <span style={{width:21}}/>{radio(silent)}No Follow-up</>);
if(!silent){
delivery(cancel?'None':end?'Standard Response':'Standard Response');
field(39,follow?228:260,696,'Recipients *',follow&&q>=2&&after(2,5)?'Need Help   (2)':'All original recipients   (7)',follow?q===2:q===2,true);
field(39,follow?322:351,696,'Title *',cancel?'Drill reminder':name);
field(39,follow?419:441,696,'Message *',type(follow?'Meet the coordinator at the east entrance.':end?'The drill is over. Thank you.':'Please disregard this reminder.',cancel?2:3),q===(cancel?2:3),false,80);
}else txt(52,300,970,'No additional notification will be sent.',26,muted);
btn(895,556,250,follow?'Send Now':title,q>=(follow||end?3:2));
if(follow)txt(44,553,560,'Drill.pdf     •     Test / Drill     •     Normal',22,blue);
if(!follow&&q===4&&age>22){
stage.length=0;web('Event History');
txt(46,163,810,end?name:'Drill reminder',32,ink,true);
['Activity','Status','Category','Priority','Recipients'].forEach((v,k)=>txt([48,343,556,770,939][k],245,256,v,22,muted,true));
[end?'Event Completed':'Event Canceled','Event Sent'].forEach((v,j)=>{
box(42,304+j*82,1083,77,null,{borderTop:line,background:j?white:soft});txt(50,321+82*j,279,v,23,ink,true);txt(343,321+82*j,200,badge(j?'Active':end?'Completed':'Canceled',j||end?green:red));txt(556,321+82*j,207,'Test / Drill');txt(770,321+82*j,135,'Normal');txt(939,321+82*j,144,'7 of 7');
});
txt(51,514,1057,end?'View Details       •       Send Follow-Up       •       View History':'View Details       •       View History',25,blue,true);
}
}else if(i===21){
txt(46,35,1095,'Make a Copy    ·    View History',31,blue,true);
txt(46,87,1095,'Available for every status',23,muted);
statuses.forEach((s,k)=>{
const hot=q===3?k<2:q===5?k>=3:k===[-1,0,1,0,2,3][q];
box(45,155+89*k,1090,74,null,{...panel,background:hot?C.sel:white},hot);
txt(63,170+89*k,200,badge(s,colors[k]));
txt(264,170+89*k,850,['Edit   ·   Save as Draft   ·   Send Now   ·   Schedule for Later   ·   Delete','Edit   ·   Update Schedule   ·   Cancel   ·   Delete   ·   Auto-send','View Details   ·   Monitor   ·   Send Follow-Up   ·   Complete   ·   Cancel','View Details   ·   Send Follow-Up','View Details'][k],22,ink,hot);
});
}
const ns=notes[i].split(';');
return <>
<div style={{position:'absolute',left:96,top:232,width:1180,height:640,fontFamily:roboto,color:ink,background:white,borderRadius:24,overflow:'hidden',boxShadow:'0 18px 50px #27385a26',border:'1px solid #dde3ed'}}>{stage}</div>
{ns.map((n,k)=>{
const [ic,title,sub]=n.split('|'),c=i===6?[0,1,3,4][k]:Math.round(k*(sc.cues.length-1)/ns.length),at=t(c);
return <Note key={k} compact={i===6} icon={ic} title={title} sub={sub} y={i===6?228+k*112:242+k*148} at={at} f={f} tone={ic==='check'?'ok':ic==='tri'?'warn':'grad'} hot={q===c?progress*(1-snap(age-22,12)):0}/>;
})}
<Guide i={i} f={f} q={q} age={age}/>
{(clicks[i]||[]).map(([c,w,x,y],k)=>{
const at=t(c,w)+8;
if(i===6&&k>0&&f<t(clicks[i][k-1][0],clicks[i][k-1][1])+21)return null;
return <Pointer key={k} wps={[{at:at-22,x:x+25,y:y+65},{at,x:x+96,y:y+232,click:true},{at:at+21,x:x+111,y:y+243}]}/>;
})}
</>;
};
