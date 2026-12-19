import React from 'react';
import {snap} from '../../anim';
const ink='#192c4c', teal='#047863',red='#c93847',blue='#4055a1';
type Pt=[number,number];
type Props={id:number;n:number;f:number;cue:number;beat:number;clicked:boolean};
function line(a:Pt,b:Pt,color:string,w:number){return <path d={`M${a.join(' ')}L${b.join(' ')}`} stroke={color} strokeWidth={w} strokeLinecap="round"/>}
function Head({kelly,f,nod,alert}:{kelly:boolean;f:number;nod:number;alert:boolean}){
 const hair=kelly?'#462942':'#1a2944',skin=kelly?'#ffbd8c':'#bf714e';
 const blink=Math.max(.07,Math.min(1,Math.abs(((f+26)%112)-50)/3));
 return <g fill="none" transform={`rotate(${nod} 95 119)`}>
 {kelly&&<path d="M40 131Q26 91 39 54C49 2 129 0 143 56L151 146Z" fill={hair}/>}
    <g>
      {kelly&&<circle cx="64" cy="29" r="25" fill={hair}/>}
      <path d="M46 86Q27 23 86 18Q151 10 141 85Z" fill={hair}/>
      <circle cx="49" cy="83" r="11" fill={skin}/><circle cx="137" cy="83" r="11" fill={skin}/>
      <path d="M49 66C49 20 135 19 137 66V85Q136 119 96 124Q55 124 50 86Z" fill={skin}/>
      <path d={kelly?'M42 85Q32 29 84 18Q148 16 143 83L126 64Q96 63 78 41Q69 63 52 68Z':'M46 83Q25 27 68 19Q96 3 143 25L133 39L145 43L137 78L121 51Q83 62 61 50Z'} fill={hair}/>
      <path d="M66 70Q73 66 81 69M108 69Q116 65 123 70" stroke={hair} strokeWidth="3.3" strokeLinecap="round"/>
      {[75,115].map(x=><ellipse key={x} cx={x+4} cy="83" rx="4" ry={5.6*blink} fill={ink}/>)}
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

 </g>
}
export function Act({id,n,f,cue,beat,clicked}:Props){
 const audio=id>=1&&id<=4,video=[7,14,18,19,20,21].includes(id),walk=id===11||id===12;
 const warning=[8,9,15,16].includes(id);
 const kelly=[1,3,5,6,7,10,11,12,14,17,18,20].includes(id)||n===4||n===35||n===38;
 const skin=kelly?'#ffbd8c':'#bf714e',cloth=kelly?'#07867d':'#465ec4';

 const t=snap(beat,24), up=cue===0?t:1,pulse=Math.sin(t*Math.PI);
 const moving=walk?(id===12&&cue>0?1-t:1):0;
 const phase=f*Math.PI/19;
 const step=Math.sin(phase)*moving;
 const shake=id===17&&cue!==1?Math.sin(beat*1.8)*snap(beat,6)*(1-snap(beat-36,10)):0;
 const shaking=Math.abs(shake)>.05;
 const breath=Math.sin(f/20);
 const alert=warning||id===17&&cue===0;
 const tilt=(warning?-2:kelly?3:4)+1.4*breath+2*pulse;
 const pan=walk?((id===12&&cue>0?f-beat+Math.min(beat,24)*(1-Math.min(beat,24)/48):f)*2.2)%124:0;
 const tap=Math.sin(f/3);
 const pants='#263c60',shoe='#101f38';
 const labels:Record<number,string>={1:'REC',2:'LIVE',3:'LIVE + REC',4:'STOP',5:'BLACK',6:'BOSS MODE',7:'FLIP',8:'SOS',9:'REVIEW',10:'LAST FIX',11:'TRACK',12:'STOP GPS',13:'LOG',14:'PHOTO',15:'REVIEW',16:'UNLINK?',17:'BUZZ',18:'REC',19:'LIVE',20:'LIVE + REC',21:'STOP'};
 const tag=n===35&&cue>=3?'COLLECT':id===19&&cue===4?'COLLECT':id===19&&!clicked?'SELECT':labels[id]||({4:'OPEN APP',28:'HISTORY',31:'SMS',35:'LIVE',41:'UPLOAD',42:'TAGS',44:'EDIT'} as Record<number,string>)[n]||'REVIEW';

 const bg=kelly?'#d9f3f2':'#e1e9fb';
 const limb=(a:Pt,m:Pt,b:Pt)=> <>{line(a,m,cloth,19)}{line(m,b,skin,13)}<circle cx={m[0]} cy={m[1]} r="7" fill={skin}/></>;
 const foot=(x:number,y:number)=><g transform={`translate(${x} ${y})`}><path d="M-10-9H8L13-5Q22-4 20 4H-10Z" fill={shoe}/><path d="M-9 4H20" stroke="#e5eafa" strokeWidth="2.8" strokeLinecap="round"/></g>;
 // The wrist stays at the base of the grip. Rotation is around the device centre.
 const aim=video?up*(cue>2?.3:cue===2?1-.7*t:1):0;
 const lift=video?aim:audio?.62*up:walk?.15:id===17?.6*up:.45*up+.10*pulse;
 const px=173+13*lift+shake*2,py=147-57*lift+breath*1.2;
 const angle=video?8+82*aim:5+3*breath+shake*3;
 const elbow:Pt=[139+12*lift,164-21*lift];
 const wrist:Pt=[px-13-8*aim,py+19-8*aim];
 const reach=audio&&id===2?up*(cue===2?1-t:1):0;
 const caution=warning?up*(cue>2?.52:cue===2?1-.48*t:1):0;
 const typing=(1-reach)*(1-caution);
 const palm:Pt=[105-42*reach-9*Math.sin(Math.PI*reach)-69*caution,163-90*reach-53*caution+typing*1.6*Math.sin(f*.55)];
 const upper:Pt=[61-19*reach-8*caution,152-34*reach-10*caution];
 const finger=1.5*Math.sin(f/3);
 return <svg width="320" height="302" viewBox="0 0 320 302" overflow="hidden">
 <rect x="1" y="1" width="318" height="300" rx="22" fill={bg}/>
 {kelly?<><circle cx="259" cy="49" r="25" fill="#ffdc79"/>
 <path d="M1 181Q63 87 154 155T319 112V249H1" fill="#a9ded0"/>
 {[0,1,2,3].map(j=><g key={j} transform={`translate(${j*124-(walk?pan:0)} 176)`}>
 <rect x="19" width="9" height="64" fill="#739594"/><path d="M2 20L24-45L46 20Z" fill="#52ac9b"/></g>)}
 <path d="M1 240H319V278H1Z" fill="#97c6be"/>
 {video&&<g transform="translate(256 105)">
 <path d="M-27 126V0H45V126" stroke={ink} strokeWidth="6" fill="none"/>
 <g transform={`rotate(${9+7*Math.sin(f/13)} -23 0)`}><rect x="-29" y="-6" width="76" height="34" rx="5" fill="#ffbd44"/><circle cx="-23" r="2.5" fill={ink}/><text x="9" y="16" fontSize="15" fontWeight="bold" textAnchor="middle" fill={ink}>GATE 3</text></g></g>}
 <ellipse cx="107" cy="261" rx="71" ry="6" fill="#183e54" opacity=".15"/>
 {[-1,1].map(j=>{
 const stride=j*step, swing=moving*Math.max(0,j*Math.cos(phase));
 const ankle:Pt=[99+j*17+stride*15,255-12*swing];
 const knee:Pt=[99+j*14+stride*8+9*swing,217-6*swing];
 return <g key={j}>{line([99+j*13,175],knee,pants,23)}{line(knee,[ankle[0],ankle[1]-8],pants,20)}{foot(...ankle)}</g>
 })}
 <g transform={`translate(0 ${breath-2*moving*Math.cos(phase*2)})`}>
 <rect x="67" y="104" width="65" height="80" rx="17" fill={cloth}/>
 {line([99,96],[99,117],skin,21)}
 <g transform="translate(35 23) scale(.68)"><Head kelly f={f} nod={tilt} alert={alert}/></g>
 <path d="M82 109l17 14 16-14 -6 20 -10-6 -11 6Z" fill="white"/>
 {limb([75,125],[58+7*step,158-3*pulse],[66+16*step,191-8*pulse])}
 <g transform={`translate(${66+16*step} ${191-8*pulse}) rotate(${-10-15*step})`}>
 <rect x="-7" y="-4" width="14" height="19" rx="7" fill={skin}/>{line([4,0],[9,6],skin,6)}</g>
 {limb([123,125],elbow,wrist)}
 <g transform={`translate(${px} ${py})`}>
 <path d={`M${wrist[0]-px} ${wrist[1]-py} Q-23 -3 -7 -8 L8 -3 7 9Q-6 12 ${wrist[0]-px} ${wrist[1]-py}`} fill={skin} stroke={skin} strokeWidth="10" strokeLinejoin="round"/>
 <g transform={`rotate(${angle})`}>
 <rect x="-15" y="-29" width="30" height="58" rx="6" fill="#526680" stroke={ink} strokeWidth="2"/>
 <rect x="-13" y="-27" width="26" height="54" rx="5" fill={id===5&&up>.8?'#080e17':id===6?'#596483':'#8296ae'}/>
 <rect x="-12" y="-25" width="13" height="16" rx="4" fill="#405475"/>
 {[-21,-14].map(y=><circle key={y} cx="-8" cy={y} r="3" fill={shoe} stroke="#d3e2ec" strokeWidth=".6"/>)}
 <circle cx="-2" cy="-21" r="1.6" fill="white"/>
 {id===14&&cue===1&&<circle cx="-2" cy="-21" r={22*pulse} opacity={pulse} fill="white"/>}
 </g>
 <g transform={`translate(${-14-10*aim} ${5-9*aim}) rotate(${-9+12*aim})`}>
 {[0,1,2].map(j=><rect key={j} x="-5" y={j*5} width={15-j*1.3} height="5.4" rx="2.7" stroke="#d98860" strokeWidth=".6" fill={skin}/>)}
 </g>
 {shaking&&[0,1,2].map(j=><path key={j} d={`M${24+j*6} -17q10 18 0 34`} fill="none" stroke={blue} strokeWidth="3"/>)}
 </g></g>
 </>:<>
 <rect x="178" y="14" width="120" height="116" rx="9" fill="#bad4f8"/>
 {[0,1,2,3].map(j=><rect key={j} x={184+27*j} y={78-j%3*19} width="23" height={48+j%3*19} fill="#8eace0"/>)}
 <path d="M240 14V130M178 70H298" stroke="white" strokeWidth="6"/>
 <ellipse cx="135" cy="257" rx="112" ry="9" fill="#203b61" opacity=".14"/>
 <path d="M77 192V244M40 253L77 243L113 253" stroke="#516785" strokeWidth="9" fill="none" strokeLinecap="round"/>
 <rect x="35" y="92" width="99" height="103" rx="18" fill="#526c97"/>
 <rect x="39" y="192" width="124" height="14" rx="7" fill="#354c73"/>
 {[0,1].map(j=>{
 const knee:Pt=[129+j*49,191],ankle:Pt=[124+j*60,253];
 return <g key={j}>{line([78+32*j,181],knee,pants,24)}{line(knee,[ankle[0],ankle[1]-8],pants,20)}{foot(...ankle)}</g>
 })}
 <rect x="66" y="98" width="72" height="82" rx="19" fill={cloth}/>
 {line([101,87],[101,104],skin,22)}
 <g transform={`translate(41 ${12+breath}) scale(.64)`}><Head kelly={false} f={f} nod={tilt-5*reach} alert={warning}/></g>
 <path d="M84 98l17 14 16-14 -6 21 -10-7 -11 7Z" fill="white"/>
 <path d="M25 182V260M292 182V260" stroke="#80563e" strokeWidth="12"/>
 <rect x="7" y="170" width="305" height="14" rx="4" fill="#b77d50"/>
 <rect x="80" y="163" width="134" height="8" rx="4" fill="#647ca9"/>
 {limb([130,116],[152,146],[178,161+finger])}
 {limb([74,116],upper,palm)}
 <g transform={`translate(${palm.join(' ')}) rotate(${-91*reach-98*caution})`}>
 <rect x="-4" y="-7" width="16" height="14" rx="6" fill={skin}/>
 {[0,1,2,3].map(j=><g key={j}>{line([8,-5+j*3.3],[15+3*Math.sin(j)+4*caution,-4+j*3.1+typing*finger],skin,3.8)}</g>)}
 {line([2,0],[10,-10],skin,5)}
 </g>
 <path d="M155 170H267L293 106H182Z" fill={ink}/><path d="M165 164H263L285 112H186Z" fill="#354f82"/>
 <circle cx="223" cy="139" r="9" fill="#c3dcff"/>
 </>}
 {audio&&<g>{Array.from({length:10},(_,j)=><g key={j}>{line([173+10*j,56],[173+10*j,56+(id===4?1:14*Math.sin(f/4+j*7))],teal,5)}</g>)}</g>}
 {walk||id===10?<g transform={`translate(${222+step*12} ${88+4*tap})`}><path d="M0 20Q-31-18 0-18Q31-18 0 20" fill={red}/><circle cy="-5" r="6" fill="white"/></g>:null}
 {warning&&<g transform={`translate(231 61) scale(${1+.07*pulse})`}><path d="M0-27L29 23H-29Z" fill={red}/><text x="0" y="15" fontSize="32" fontWeight="bold" fill="white" textAnchor="middle">!</text></g>}
 {id===13&&<g transform={`translate(214 ${80-(f%48)*1.7})`}><rect width="46" height="35" rx="5" fill="white"/><text x="8" y="22" fontSize="14" fill={blue}>LOG</text></g>}
 {id===21&&<rect x="213" y="35" width="39" height="39" rx="5" fill={clicked?teal:red}/>}
 {id===19&&<circle cx="234" cy="68" r={10+2*tap} fill={clicked?red:blue}/>}
 <rect x="10" y="269" width="300" height="32" rx="12" fill={warning?red:ink}/>
 <text x="160" y="291" fill="white" fontSize="17" fontWeight="bold" textAnchor="middle">{kelly?'Kelly':'Sam'}　•　{tag}</text>
 </svg>
}
