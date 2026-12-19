import React from 'react';
import {snap} from '../../anim';
const ink='#192c4c', teal='#047863',red='#c93847',blue='#4055a1';
type Pt=[number,number];
type Props={id:number;n:number;f:number;cue:number;beat:number;clicked:boolean};
function line(a:Pt,b:Pt,color:string,w:number){return <path d={`M${a.join(' ')}L${b.join(' ')}`} stroke={color} strokeWidth={w} strokeLinecap="round"/>}
// Solve the elbow from the shoulder and wrist so the hand holds the object throughout a gesture.
function arm(a:Pt,b:Pt,side:number,cloth:string,skin:string){
 const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.max(1,Math.hypot(dx,dy));
 const h=Math.sqrt(Math.max(0,43**2-d*d/4))*side;
 const m:Pt=[(a[0]+b[0])/2-h*dy/d,(a[1]+b[1])/2+h*dx/d];
 return <>{line(a,m,cloth,22)}{line(m,b,skin,15)}<circle cx={b[0]} cy={b[1]} r="10" fill={skin}/></>;
}
function Head({kelly,f,nod,alert}:{kelly:boolean;f:number;nod:number;alert:boolean}){
 const hair=kelly?'#462942':'#1a2944',skin=kelly?'#ffbd8c':'#bf714e';
 const blink=Math.max(.07,Math.min(1,Math.abs(((f+26)%112)-50)/3));
 return <g fill="none">
 {kelly&&<path d="M40 131Q26 91 39 54C49 2 129 0 143 56L151 146Z" fill={hair}/>}
    <g transform={`rotate(${nod} 95 119)`}>
      {kelly&&<circle cx="64" cy="29" r="25" fill={hair}/>}
      <path d="M46 86Q27 23 86 18Q151 10 141 85Z" fill={hair}/>
      <circle cx="49" cy="83" r="11" fill={skin}/><circle cx="137" cy="83" r="11" fill={skin}/>
      <path d="M49 66C49 20 135 19 137 66V85Q136 119 96 124Q55 124 50 86Z" fill={skin}/>
      <path d={kelly?'M42 85Q32 29 84 18Q148 16 143 83L126 64Q96 63 78 41Q69 63 52 68Z':'M46 83Q25 27 68 19Q96 3 143 25L133 39L145 43L137 78L121 51Q83 62 61 50Z'} fill={hair}/>
      <path d="M66 70Q73 66 81 69M108 69Q116 65 123 70" stroke={hair} strokeWidth="3.3" strokeLinecap="round"/>
      {[75,115].map(x=><ellipse key={x} cx={x+3} cy="81" rx="4" ry={5.6*blink} fill={ink}/>)}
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
 const t=snap(beat,22),phase=f/5;
 const moving=walk&&(id===11||cue===0),step=moving?Math.sin(phase):0;
 const up=cue===0?t:1, pulse=Math.sin(Math.PI*t);
 const shaking=id===17&&cue!==1&&beat>4&&beat<67;
 const alert=warning||shaking||id===12&&cue===0;
 const lift=video?up*(cue>1&&[14,18,20].includes(id)?.22:1):audio?.75*up:shaking?.86:walk?.3:.52+.22*pulse;
 const hand:Pt=[183+lift*13+(shaking?3*Math.sin(f*2):0),177-75*lift+Math.sin(f/11)*2];
 const x=kelly?92:102;
 const left:Pt=kelly?[x-36+17*step,190-9*Math.abs(step)-10*pulse]:
 warning?[x-74+4*Math.sin(f/9),179-58*up+6*pulse]:audio?[x-51,177-95*up]:[x-21,198+4*Math.sin(f/2)];
 const right:Pt=kelly?hand:warning?[x+61,168+8*pulse]:[x+74,201+4*Math.sin(f/3)-13*pulse];
 const pan=moving?(f*1.8)%124:0;
 const tilt=shaking?-11:warning?-7+4*Math.sin(f/7):audio&&!kelly?-12+4*Math.sin(f/6):4+6*pulse+Math.sin(f/13)*2;
 const phoneAngle=id===7?8+165*snap(beat,35):video?8+79*lift:id===5||id===6?9-22*pulse:9;
 const labels:Record<number,string>={1:'REC',2:'LIVE',3:'LIVE + REC',4:'STOP',5:'BLACK',6:'BOSS MODE',7:'FLIP',8:'SOS',9:'REVIEW',10:'LAST FIX',11:'TRACK',12:'STOP GPS',13:'LOG',14:'PHOTO',15:'REVIEW',16:'UNLINK?',17:'BUZZ',18:'REC',19:'LIVE',20:'LIVE + REC',21:'STOP'};
 const tag=n===35&&cue>=3?'COLLECT':id===19&&cue===4?'COLLECT':id===19&&!clicked?'SELECT':labels[id]||({4:'OPEN APP',28:'HISTORY',31:'SMS',35:'LIVE',41:'UPLOAD',42:'TAGS',44:'EDIT'} as Record<number,string>)[n]||'REVIEW';
 const liftY=moving?-4*Math.abs(Math.cos(phase)):0;
 const tap=Math.sin(f/3);
 const bg=kelly?'#d9f3f2':'#e1e9fb';
 return <svg width="320" height="302" viewBox="0 0 320 302" overflow="hidden">
 <rect x="1" y="1" width="318" height="300" rx="22" fill={bg}/>
 {kelly?<><circle cx="259" cy="49" r="25" fill="#ffdc79"/>
 <path d="M1 181Q63 87 154 155T319 112V249H1" fill="#a9ded0"/>
 {[0,1,2,3].map(j=><g key={j} transform={`translate(${j*124-pan} 176)`}>
 <rect x="19" width="9" height="64" fill="#739594"/><path d="M2 20L24-45L46 20Z" fill="#52ac9b"/></g>)}
 <path d="M1 240H319V278H1Z" fill="#97c6be"/>
 {video&&<g transform="translate(256 105)">
 <path d="M-27 126V0H45V126" stroke={ink} strokeWidth="6" fill="none"/>
 <g transform={`rotate(${9+7*Math.sin(f/13)} -23 0)`}><rect x="-29" y="-6" width="76" height="34" rx="5" fill="#ffbd44"/><circle cx="-23" r="2.5" fill={ink}/><text x="9" y="16" fontSize="15" fontWeight="bold" textAnchor="middle" fill={ink}>GATE 3</text></g></g>}
 </>:<><rect x="184" y="21" width="113" height="122" rx="9" fill="#bad4f8"/>{[0,1,2,3].map(j=><rect key={j} x={189+26*j} y={79-j%3*19} width="23" height={60+j%3*19} fill="#8eace0"/>)}<path d="M240 21V143M184 79H297" stroke="white" strokeWidth="6"/>
 <rect x="34" y="107" width="122" height="152" rx="32" fill="#415780"/></>}
 <ellipse cx={x} cy={273} rx="82" ry="9" fill="#214566" opacity=".13"/>
 <g transform={`translate(0 ${liftY})`}>
 {kelly&&[-1,1].map(j=>{
  const z=j*step,foot:Pt=[x+j*15+z*28,268-(moving?14*Math.max(0,j*Math.cos(phase)):0)];
  const knee:Pt=[x+j*14+z*12+(moving?10:0),227];
  return <g key={j}>{line([x+j*12,184],knee,j===1?ink:blue,23)}{line(knee,foot,j===1?ink:blue,19)}{line(foot,[foot[0]+15,foot[1]],ink,13)}</g>
 })}
 <rect x={x-31} y="113" width="68" height="84" rx="17" fill={cloth}/>
 {line([x,102],[x,123],skin,24)}
 <g transform={`translate(${x-72} 27) scale(.76)`}><Head kelly={kelly} f={f} nod={tilt} alert={alert}/></g>
 <path d={`M${x-18} 121l18 15 16-15 -6 23 -10-8 -11 8Z`} fill="white"/>
 {arm([x-24,140],left,1,cloth,skin)}
 {arm([x+29,139],right,1,cloth,skin)}
 {kelly?<g transform={`translate(${hand[0]} ${hand[1]})`}>
 <g transform={`rotate(${phoneAngle})`}>
 <rect x="-16" y="-42" width="32" height="57" rx="7" fill={ink}/>
 <rect x="-13" y="-39" width="26" height="51" rx="5" fill={id===5&&up>.8?'#080e17':id===6&&up>.8?'#596483':'#4a679b'}/>
 <circle cx="-6" cy="-32" r="4" fill="#10243b"/><circle cx="-7" cy="-33" r="1.5" fill="white"/>
 {id===14&&<circle cx="-6" cy="-32" r={18*pulse} opacity={pulse} fill="white"/>}
 </g>
 <path d="M-9-6q-8-16 1-16l10 12h9q8 13-8 17h-8Z" fill={skin}/>
 {shaking&&[0,1,2].map(j=><path key={j} d={`M${24+j*7} -42q14 22 0 42`} fill="none" stroke={blue} strokeWidth="3"/>)}
 </g>:<>
 {warning&&<g transform={`translate(${left.join(' ')})`}><rect x="-11" y="-16" width="22" height="26" rx="9" fill={skin}/>{[-9,-3,3,9].map((x,j)=><g key={j}>{line([x,-6],[x,-23-(j%3)*3],skin,6)}</g>)}</g>}
 <path d="M140 207H274L302 132H176Z" fill={ink}/><path d="M158 201H269L294 139H183Z" fill="#344d7f"/>
 <circle cx="222" cy="171" r="11" fill="#bcd5ff"/>
 <rect x="69" y="203" width="212" height="9" rx="4" fill="#7995c2"/>
 <rect x="8" y="212" width="303" height="21" rx="4" fill="#b88057"/>
 <path d="M36 233V282M281 233V282" stroke="#74523f" strokeWidth="14"/>
 </>}
 </g>

 {audio&&<g>{Array.from({length:10},(_,j)=><g key={j}>{line([173+10*j,56],[173+10*j,56+(id===4?1:14*Math.sin(f/4+j*7))],teal,5)}</g>)}</g>}
 {walk||id===10?<g transform={`translate(${222+step*12} ${88+4*tap})`}><path d="M0 20Q-31-18 0-18Q31-18 0 20" fill={red}/><circle cy="-5" r="6" fill="white"/></g>:null}
 {warning&&<g transform={`translate(231 61) scale(${1+.07*pulse})`}><path d="M0-27L29 23H-29Z" fill={red}/><text x="0" y="15" fontSize="32" fontWeight="bold" fill="white" textAnchor="middle">!</text></g>}
 {id===13&&<g transform={`translate(214 ${119-(f%48)*1.7})`}><rect width="46" height="35" rx="5" fill="white"/><text x="8" y="22" fontSize="14" fill={blue}>LOG</text></g>}
 {id===21&&<rect x="213" y="44" width="39" height="39" rx="5" fill={clicked?teal:red}/>}
 {id===19&&<circle cx="234" cy="68" r={10+2*tap} fill={clicked?red:blue}/>}
 <rect x="10" y="269" width="300" height="32" rx="12" fill={warning?red:ink}/>
 <text x="160" y="291" fill="white" fontSize="17" fontWeight="bold" textAnchor="middle">{kelly?'Kelly':'Sam'}　•　{tag}</text>
 </svg>
}
