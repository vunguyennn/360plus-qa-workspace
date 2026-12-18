import React from 'react';
import {snap} from '../../anim';

const ink='#182d4d',accent='#275ed6',muted='#63758d',green='#087857';
const text=(x:number,y:number,s:string,z=17,c=ink)=><text x={x} y={y} fontSize={z} fill={c} fontWeight={700}>{s}</text>;
const rect=(x:number,y:number,w:number,h:number,c='#f1f5fb',r=10)=><rect x={x} y={y} width={w} height={h} rx={r} fill={c}/>;
function Toggle({x,y,t}:{x:number,y:number,t:number}){
 return <g transform={`translate(${x} ${y})`}>{rect(0,0,49,27,t>.5?'#10a570':'#b5c2d1',14)}
 <circle cx={14+21*t} cy={13.5} r="11" fill="white"/></g>
}
export function Units({q,f}:{q:number,f:number}){
 const distance=q>=6,metric=q===7&&f>=0;
 return <>
 {text(0,23,'Workspace units',22,accent)}{text(325,23,'Workspace Administrator',16,muted)}
 {text(0,57,'Speed',18)}
 {['Metric','Imperial','Knots'].map((v,j)=><g key={v} transform={`translate(${j*183} 69)`}>
 {rect(0,0,172,63,(distance?j===2:q===5&&j===Math.min(2,Math.floor(Math.max(f,0)/60)))?'#d8e8ff':'#f2f5fb')}
 {text(14,24,v)}{text(14,49,['km/h','mph','kn'][j],20,accent)}</g>)}
 {text(0,163,'Distance',18)}
 {['Metric','Imperial'].map((v,j)=><g key={v} transform={`translate(${j*183} 176)`}>
 {rect(0,0,172,67,distance&&j===Number(!metric)?'#dbf4ea':'#f2f5fb')}
 {text(14,24,v)}{text(14,52,['m   /   km','ft   /   mi'][j],19,green)}</g>)}
 {rect(366,176,172,67,'#243f76')}{text(378,199,'Speed · Accuracy',16,'white')}{text(378,228,metric?'0 kn  ·  8 m':'0 kn  ·  26 ft',20,'white')}
 </>
}
export function Tracking({q,f}:{q:number,f:number}){
 const after=q>4||q===4&&f>=0;
 const progress=q===4?snap(f,10):after?1:0;
 const old=q===2||q===3;
 return <>
 {text(0,24,'Location',23,accent)}
 {rect(0,40,538,107)}{text(20,77,'Demo Park',23)}{text(20,111,'Last location update',17,muted)}
 {rect(216,72,140,44,old||after?'#78879b':'#088458',23)}
 <circle cx="238" cy="94" r="10" fill="none" stroke="white" strokeWidth="2"/>
 <path d="M238 87V94L243 97" stroke="white" strokeWidth="2" fill="none"/>
 {text(257,101,old?'5m 12s':q>=4?'0m 2s':'0m 9s',21,'white')}
 {rect(373,72,146,44,'#ce3945',23)}{text(406,101,'Stopped',20,'white')}
 {rect(0,161,538,75,'#edf2ff')}{text(20,206,'Live Tracking',20)}
 {text(210,206,after?'Off':'On',21,after?muted:green)}
 {rect(362,177,155,43,after?accent:'#384963',12)}{text(415,205,after?'Start':'Stop',20,'white')}
 {q===4&&<circle cx="439" cy="198" r={12+progress*48} stroke="#ffbf4c" strokeWidth="4" fill="none" opacity={1-progress}/>}
 </>
}
export function PermissionDemo({q,f}:{q:number,f:number}){
 const t=q<9?0:q>9?1:snap(f,10);
 const updated=q===10&&f>=0;
 return <>
 {rect(26,0,115,248,ink,20)}{rect(31,5,105,238,'white',16)}{rect(65,9,37,7,ink,4)}
 {text(40,40,'Settings',16)}{text(40,65,'360° Plus',15,accent)}
 {rect(35,84,97,33,'#edf2ff',5)}{text(38,105,'Camera',12)}
 <g transform="translate(93 91) scale(.72)"><Toggle x={0} y={0} t={1-t}/></g>
 {text(40,146,'Mic',13)}{text(38,180,'Location',11)}
 {['Mic','Location'].map((s,j)=><g key={s} transform={`translate(93 ${132+j*34}) scale(.72)`}><Toggle x={0} y={0} t={1}/></g>)}
 {rect(61,233,45,4,ink,2)}
 <path d="M132 101H188" stroke={accent} strokeDasharray="5 4" strokeWidth="2"/>
 {text(184,33,'Phone settings',19,muted)}
 {rect(182,58,352,83)}{text(204,109,'Camera',25)}{text(354,108,t>.5?'Off':'On',20,t>.5?muted:green)}
 <g transform="translate(433 81) scale(1.45)"><Toggle x={0} y={0} t={1-t}/></g>
 {rect(182,160,352,74,'#e7efff')}{text(198,185,'Overview  /  Permissions',16,accent)}
 {text(198,217,'Camera',20)}{rect(445,191,66,32,updated?'#65768e':green,16)}{text(463,214,updated?'Off':'On',18,'white')}
 </>
}
function Landscape({kind,f}:{kind:number,f:number}){
 const sky=['#aeddf2','#ffcf90','#afdfe5'][kind];
 return <g>
 {rect(0,0,263,92,sky,3)}
 <circle cx={kind===1?67:207} cy="30" r="19" fill="#fff2b0"/>
 <path d="M0 73L74 19L110 54L163 10L263 70V92H0Z" fill={kind===1?'#b66963':'#598896'}/>
 <path d="M141 28L163 10L187 29L171 25L166 30L158 24Z" fill="#fff"/>
 <path d="M0 58Q95 40 164 72T263 48V92H0Z" fill={kind===1?'#6f586d':'#367f66'}/>
 {rect(0,72,263,20,'#54aabf',0)}
 {kind===0?<g transform={`translate(${74+Math.max(0,f)*.85} 58)`}><path d="M0 17H34L28 23H6Z" fill="#eb724c"/><path d="M15 14V-9L0 14ZM18 14V-6L30 14Z" fill="white"/></g>:
 kind===1?<g><path d="M148 71V45L168 30L190 45V71Z" fill="#ffe9bb"/><path d="M140 48L168 26L198 48Z" fill="#ae403a"/>{rect(163,51,10,20,ink,0)}</g>:
 [36,57,203,226].map((x,j)=><path key={x} d={`M${x} ${j%2?24:12}l-19 60h38Z`} fill="#114f4c"/>)}
 </g>
}
export function Collects({q,f}:{q:number,f:number}){
 const live=q<3?0:q===3?1:-1;
 return <>
 {text(0,20,'Latest Collects',21,accent)}
 {['Audio','Video','PNG','JPEG'].map((label,j)=><g key={label} transform={`translate(${j%2*275} ${30+Math.floor(j/2)*109})`}>
 {j===0?<>{rect(0,0,263,92,'#182337',4)}
 {Array.from({length:54},(_,k)=>{const h=3+19*Math.sin(.59*k+(live===0?.11*f:0))**2;return <rect key={k} x={7+k*4.66} width="2.5" y={48-h} height={2*h} fill="#b1d7f4"/>})}</>:<Landscape kind={j-1} f={live===1?Math.max(0,f):90}/>}
 {j<2&&j!==live&&<>{rect(165,6,92,22,'#192940cc',10)}{text(175,22,j===0?'10:31 PM':'10:32 PM',14,'white')}
 <circle cx="132" cy="47" r="20" fill="white"/><path d="M126 36V58L144 47Z" fill={ink}/></>}
 {j===live&&<>{rect(6,5,48,22,'#dc3535',4)}{text(15,21,'Live',14,'white')}</>}
 {rect(6,66,66,23,'#15283f',5)}{text(13,83,label,15,'white')}
 {j>=2&&<>{rect(165,6,92,22,'#192940cc',10)}{text(175,22,j===2?'10:30 PM':'10:29 PM',14,'white')}</>}
 </g>)}
 </>
}
