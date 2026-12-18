import React from 'react';
import {snap} from '../../anim';
import {Ico} from '../device-move-v6/ui';
import {theme} from '../../theme';

// Two roles in the same drill. Joint rotations are relative to each character.
export function Person({kelly, f, beat, alert=false}:{
  kelly:boolean; f:number; beat:number; alert?:boolean;
}) {
  const ink='#192c4c',hair=kelly?'#462942':'#1a2944',skin=kelly?'#ffbd8c':'#bf714e';
  const top=kelly?'#0d9488':'#465ec4';
  const blink=Math.max(.07,Math.min(1,Math.abs(((f+26)%112)-50)/3));
  const nod=Math.sin(f/24)*2+4*Math.sin(Math.PI*snap(beat,18));
  const lift=Math.sin(f/18)*2+9*Math.sin(Math.PI*snap(beat,23));
  return <svg width="204" height="190" viewBox="0 0 204 190" fill="none">
    <circle cx="101" cy="99" r="84" fill={kelly?'#ccefe8':'#dbe3ff'}/>
    <ellipse cx="103" cy="181" rx="91" ry="7" fill="#263860" opacity=".13"/>
    {kelly&&<path d="M40 131Q26 91 39 54C49 2 129 0 143 56L151 146Z" fill={hair}/>}
    <path d="M23 180Q24 125 78 119H108Q163 121 169 180Z" fill={top}/>
    <path d="M73 107V129Q93 151 112 129V104" fill={skin}/>
    <path d="M73 109Q94 137 112 118V103Z" fill="#80352b" opacity=".23"/>
    <path d="M67 121L94 143L83 155L53 128ZM116 121L94 143L106 155L131 128Z" fill="#fff" opacity=".92"/>
    <g transform={`rotate(${nod} 95 119)`}>
      {kelly&&<circle cx="64" cy="29" r="25" fill={hair}/>}
      <path d="M46 86Q27 23 86 18Q151 10 141 85Z" fill={hair}/>
      <circle cx="49" cy="83" r="11" fill={skin}/><circle cx="137" cy="83" r="11" fill={skin}/>
      <path d="M49 66C49 20 135 19 137 66V85Q136 119 96 124Q55 124 50 86Z" fill={skin}/>
      <path d={kelly?'M42 85Q32 29 84 18Q148 16 143 83L126 64Q96 63 78 41Q69 63 52 68Z':'M46 83Q25 27 68 19Q96 3 143 25L133 39L145 43L137 78L121 51Q83 62 61 50Z'} fill={hair}/>
      <path d="M66 70Q73 66 81 69M108 69Q116 65 123 70" stroke={hair} strokeWidth="3.3" strokeLinecap="round"/>
      {[75,115].map(x=><ellipse key={x} cx={x} cy="81" rx="4" ry={5.6*blink} fill={ink}/>)}
      <path d="M95 82L92 92L98 93" stroke="#9d503b" strokeWidth="2.5" strokeLinecap="round"/>
      <path d={alert?'M85 105Q96 99 106 105':'M83 102Q95 114 108 101'} stroke={hair} strokeWidth="3.2" strokeLinecap="round"/>
      {kelly?<><circle cx="48" cy="94" r="5" fill="#ffce51"/><circle cx="138" cy="94" r="5" fill="#ffce51"/></>:<>
        <path d="M40 76C31 -3 154 -3 148 75" stroke={ink} strokeWidth="7"/>
        <rect x="33" y="69" width="17" height="31" rx="8" fill="#5171ce"/>
        <rect x="138" y="69" width="17" height="31" rx="8" fill="#5171ce"/>
        <path d="M146 92Q151 112 119 110" stroke={ink} strokeWidth="4"/>
        <rect x="112" y="106" width="13" height="8" rx="4" fill={ink}/>
      </>}
    </g>
    {kelly?<g transform={`rotate(${-lift} 144 174)`}>
      <path d="M125 178L146 139L173 151L162 180Z" fill="#07756e"/>
      <rect x="146" y="94" width="43" height="73" rx="9" fill={ink} transform="rotate(9 167 131)"/>
      <circle cx="159" cy="103" r="4" fill="#90a4c7"/>
      <path d="M139 152Q132 125 144 127L151 142L173 146Q185 151 175 165L156 171Z" fill={skin}/>
    </g>:<g transform={`translate(0 ${Math.sin(f/9)})`}>
      <path d="M35 132H156L147 181H44Z" fill="#293c62"/>
      <circle cx="96" cy="156" r="8" fill="#c8d8ff"/>
      <rect x="28" y="177" width="135" height="6" rx="3" fill="#647ca9"/>
    </g>}
  </svg>;
}

const labels=[
  '', 'Find the drill','List tools','Drill template','Write the alert','Choose a mode',
  'Add questions','Set the rule','Team list','Select the team','Verify reach',
  'Set delivery','Alert received','Read only','Request help','Answer survey',
  'Review replies','Send an update','Update received','Drill complete','Reminder off','Event actions'
];
const icons=['','search','gear','note','pencil','chat','plus','rules','members','members','check',
  'watch','bell','file','tri','note','report','mail','check','check','close','grid'];

export function Guide({i,f,q,age}:{i:number;f:number;q:number;age:number}){
  const kelly=(i>=12&&i<=15)||(i===18&&q===0);
  const help=i===14&&q===2;
  const done=(i===14&&q===3&&age>29)||(i===15&&q===4&&age>51);
  const c=help?'#da463d':done||kelly?'#087d73':theme.primary;
  const travel=snap(age,27);
  const fly=(i===12&&q<3)||(i===18&&q===0)||(i===17&&q===3)||done;
  const p=done?snap(age-(i===14?29:51),27):travel;
  const x=kelly&&!done?293*(1-p):293*p;
  const enter=snap(f+8,16);
  return <div style={{position:'absolute',left:1314,top:676,width:510,height:204,
    opacity:enter,transform:`translateY(${(1-enter)*18}px)`}}>
    <Person kelly={kelly} f={f} beat={age} alert={help}/>
    <div style={{position:'absolute',left:202,top:62,width:300,background:'white',
      padding:'15px 18px',boxSizing:'border-box',borderRadius:'22px 22px 22px 4px',
      boxShadow:'0 8px 22px #24314f19',color:theme.ink}}>
      <div style={{display:'flex',alignItems:'center',gap:10,fontSize:21,fontWeight:700,color:c}}>
        <div style={{display:'flex',transform:`rotate(${Math.sin(age/3)*12*(1-travel)}deg)`}}>
          <Ico n={done?'check':icons[i]} c={c} s={27}/>
        </div>
        {kelly?'Kelly':i===3||i===8?'Admin':'Sender'}
      </div>
      <div style={{fontWeight:800,fontSize:27,marginTop:6,letterSpacing:'-0.03em'}}>
        {done?'Reply sent':i===18&&q>0?'Track replies':labels[i]}
      </div>
    </div>
    {fly&&<div style={{position:'absolute',left:160+x,top:54-48*Math.sin(p*Math.PI),
      opacity:Math.sin(p*Math.PI),borderRadius:22,padding:8,display:'flex',background:c,
      transform:`rotate(${(p-.5)*24}deg)`}}><Ico n={done?'check':q===2?'chat':'mail'} c="white" s={34}/></div>}
  </div>;
}
