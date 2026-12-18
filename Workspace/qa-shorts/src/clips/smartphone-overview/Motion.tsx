import React from 'react';

export const activities=['Vehicle','Walking','Running','Static','Bicycling'];
export const directions=[
 'Kelly rides in a car. Rotate the wheels and slide the trees past the window.',
 'Alternate Kelly’s steps and swing the opposite arm forward. Keep one foot on the path.',
 'Lean Kelly forward and lengthen her stride. Show a brief flight phase between footfalls.',
 'Settle both shoes on the ground. Let Kelly blink while the scenery holds still.',
 'Keep both hands on the handlebar. Rotate the crank, pedals and wheels together.'
];
const hair='#43273e',skin='#ffb586',top='#00887e',ink='#203452',shoe='#f16045';
const dot=(x:number,y:number,r:number,c:string)=><circle cx={x} cy={y} r={r} fill={c}/>;
const stroke=(d:string,c:string,w:number)=><path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round"/>;
function Head({x,y,helmet=false}:{x:number,y:number,helmet?:boolean}){
 return <g transform={`translate(${x} ${y})`}>
 {dot(-9,-4,25,hair)}{dot(-24,-24,13,hair)}
 <path d="M-22 0Q-20-24 0-21Q19-21 18 0L22 5L18 7Q17 24 0 21Q-18 19-22 0" fill={skin}/>
 <path d="M-25 9Q-38-25-7-28Q15-29 18-12Q5-10-5-17Q-6-1-25 9" fill={hair}/>
 {dot(-17,4,6,skin)}{dot(-18,10,3,'#ffd64b')}{dot(9,-1,2.5,ink)}
 {stroke('M5-7Q9-10 13-7',hair,2)}{stroke('M5 10Q10 14 15 9',hair,2)}
 {helmet&&<>{stroke('M-18-5L-5 20L8 21',ink,3)}<path d="M-35-3Q-35-36 -5-34Q19-34 25-11Z" fill="#f77141"/>{stroke('M-23-20l12-4m9-1l10 2','white',3)}</>}
 </g>
}
function Wheel({x,y,r,a}:{x:number,y:number,r:number,a:number}){
 return <g transform={`translate(${x} ${y}) rotate(${a})`}>
 <circle r={r} fill="#ffffff88" stroke={ink} strokeWidth="6"/>
 {[0,45,90,135].map(a=><path key={a} d={`M0 -${r}V${r}`} transform={`rotate(${a})`} stroke="#90a3b6" strokeWidth="1.6"/>)}
 {dot(0,0,5,ink)}</g>
}
function Car({f}:{f:number}){
 return <g>
 <path d="M16 179L23 131L52 122L83 82Q89 74 107 74H151Q166 74 178 86L205 122L233 129Q246 133 246 154V180Z" fill="#3769ce"/>
 <path d="M62 122L90 86H155Q163 86 169 95L190 122Z" fill="#e6f7ff"/>
 <g transform="translate(119 103) scale(.55)"><path d="M-36 35Q-10-5 27 35Z" fill={top}/><Head x={0} y={-4}/></g>
 {stroke('M143 83L148 122','#3769ce',7)}
 {stroke('M113 114L125 122',ink,3)}
 {stroke('M21 165H241','#204ca0',4)}{stroke('M87 134h14M157 134h14','#cde6ff',4)}
 {stroke('M227 139h12','#ffe688',7)}
 {[61,201].map(x=><g key={x}>{dot(x,178,25,ink)}{dot(x,178,14,'#dce6ee')}{dot(x,178,6,'#7793b6')}{dot(x+10*Math.sin(f*.38),178-10*Math.cos(f*.38),3,'white')}</g>)}
 </g>
}
function Kelly({pose:p,f}:{pose:number,f:number}){
 const bike=p===4,run=p===2,walk=p===1;
 const [x,y]=bike?[153,52]:run?[155,47]:walk?[133,45]:[135,45];
 const hip=bike?[103,120]:run?[119,119]:[124,122];
 const legs=bike?['M103 120L144 128L115 179','M103 120L158 103L145 148']:
 run?['M119 119L87 150L38 126','M119 119L169 134L196 178']:
 walk?['M124 122L106 158L76 194','M124 122L151 158L180 195']:
 ['M124 122L113 159L109 195','M124 122L136 159L145 195'];
 const arms=bike?['M143 83L162 108L180 105','M137 81L149 109L181 106']:
 run?['M138 80L99 96L77 75','M136 82L166 103L192 72']:
 walk?['M126 81L106 106L82 118','M126 81L149 106L174 113']:
 ['M125 80L105 108L106 135','M129 80L147 108L146 136'];
 const feet=bike?[[115,179,4],[145,148,12]]:run?[[38,126,58],[196,178,-12]]:walk?[[76,194,23],[180,195,-12]]:[[109,195,0],[145,195,0]];
 const a=2*Math.PI*f/(run?20:walk?32:36);
 const joint=(x:number,y:number,u:number,v:number,len:number,sign:number)=>{
   const dx=u-x,dy=v-y,L=Math.hypot(dx,dy),k=sign*Math.sqrt(Math.max(0,len*len-L*L/4))/L;
   return [(x+u)/2+dy*k,(y+v)/2-dx*k];
 };
 if(p!==3) for(let n=0;n<2;n++){
   const t=(bike?a:-a)+n*Math.PI,z=Math.cos(t),lift=Math.max(0,Math.sin(t));
   const u=bike?130+20*z:124+(run?52:34)*z;
   const v=bike?157+20*Math.sin(t):run?195-52*lift-18*z*z:195-18*lift-3*z*z;
   const knee=joint(hip[0],hip[1],u,v,bike?36:40,1);
   legs[n]='M'+hip.join(' ')+'L'+knee.join(' ')+'L'+u+' '+v;
   feet[n]=[u,v,bike?4:lift*40-z*13];
   if(!bike){
     const sx=run?140:126,ex=sx-(run?31:21)*z,ey=81+Math.sqrt(1089-(ex-sx)**2);
     arms[n]='M'+sx+' 81L'+ex+' '+ey+'L'+(ex+(run?22:9)-z*13)+' '+(ey+(run?-8:17)+z*13);
   }
 }
 const leg=(n:number)=><>{stroke(legs[n],(run||walk?!n:n)?ink:'#476384',15)}
 <g transform={`translate(${feet[n][0]} ${feet[n][1]}) rotate(${feet[n][2]})`}><path d="M-8-4H5L18 2Q22 8 16 8H-8Z" fill={shoe}/>{stroke('M-8 8H18','white',3)}</g></>;
 return <>
 {bike&&<><Wheel x={59} y={160} r={41} a={f*9}/><Wheel x={204} y={160} r={41} a={f*9}/></>}
 {leg(run||walk?1:0)}
 {bike&&<>{stroke('M59 160L103 120L130 164L59 160L103 120L177 120L130 164M177 120L204 160M177 120L172 106L185 106','#e65733',6)}{stroke('M87 120H113M166 105H186',ink,5)}{stroke('M'+feet[0][0]+' '+(feet[0][1]+7)+'L'+feet[1][0]+' '+(feet[1][1]+7),ink,5)}{dot(130,164,9,ink)}</>}
 {leg(run||walk?0:1)}
 {stroke(arms[0],'#dd8961',11)}
 {stroke(`M${x-6} ${y+10}L${x-10} ${y+36}`,skin,16)}
 {stroke(`M${hip[0]} ${hip[1]-6}L${x-10} ${y+37}`,top,37)}
 {stroke(arms[1],skin,12)}{stroke(arms[1].split('L').slice(0,2).join('L'),'#00a79a',16)}
 <g transform={`translate(0 ${p===3?Math.sin(f/14)*1.4:0})`}><Head x={x} y={y} helmet={bike}/></g>
 </>;
}
export function ActivityArt({pose,f}:{pose:number,f:number}){
 return <g>
 <rect width="260" height="224" rx="16" fill="#e2f4fc"/>
 {dot(216,34,20,'#ffd979')}
 <path d="M0 130Q41 83 111 130T260 105V192H0Z" fill="#badfd0"/>
 <clipPath id="trees"><rect width="260" height="185"/></clipPath><g clipPath="url(#trees)">{[26,228].map((x,i)=><g key={x} transform={`translate(${(x+29000-f*[4,1,2,0,3][pose])%290-15-x} 0)`}>{stroke(`M${x} 94v88`,'#85ad9b',6)}<ellipse cx={x} cy={i?115:90} rx={21} ry={40} fill="#86ccaf"/></g>)}</g>
 <path d="M0 174Q60 157 125 170T260 161V206H0Z" fill="#82bba0"/>
 <rect y="185" width="260" height="33" rx="9" fill={pose===0?'#a7b8cb':'#ebd7bc'}/>
 <ellipse cx={130} cy={204} rx={100} ry={6} fill="#1b385b" opacity=".15"/>
 {pose===0?<Car f={f}/>:<Kelly pose={pose} f={f}/>}
 {(pose===2||pose===0||pose===4)&&stroke('M11 67H48M27 81H59M8 95H30','white',4)}
 </g>
}
export function Glyph({pose}:{pose:number}){
 return <g stroke="white" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" fill="none">
 {pose===0?<><path d="M2 11H22V18H2ZM4 11L6 5H18L20 11M5 18V20M19 18V20"/>{dot(6,14.5,1,'white')}{dot(18,14.5,1,'white')}</>:
 pose===4?<><circle cx="5" cy="17" r="4"/><circle cx="20" cy="17" r="4"/>{dot(14,3,2,'white')}<path d="M18 10L14 9L12 6L8 11L13 14V19"/></>:
 <>{dot(pose===2?16:12,3,2.5,'white')}<path d={pose===1?'M12 7L10 14L6 22M10 14L16 17L17 22M5 13L7 8L12 7L18 12':pose===2?'M14 7L10 13L6 18L1 16M10 13L17 14L21 21M5 9L9 6L17 10L22 5':'M12 7V14L10 22M12 14L15 22M6 4L12 10L18 13'}/></>}
 </g>
}
