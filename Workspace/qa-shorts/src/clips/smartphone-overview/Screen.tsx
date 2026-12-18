import React from 'react';
import {Glyph,activities} from './Motion';
const navy='#192c4c',primary='#3e5192',blue='#255ce0',green='#07825a',red='#ce3945',gray='#62718a',gold='#a66400',line='#e5ebf4',pale='#edf3ff';
const R=(x:number,y:number,w:number,h:number,c='white',r=8)=><rect x={x} y={y} width={w} height={h} fill={c} rx={r}/>;
const C=(x:number,y:number,r:number,c:string)=><circle cx={x} cy={y} r={r} fill={c}/>;
const T=(x:number,y:number,s:string,z=16,c=navy,w=700,center=false)=><text x={x} y={y} fill={c} fontSize={z} fontWeight={w} textAnchor={center?'middle':'start'}>{s}</text>;
const badge=(x:number,y:number,w:number,s:string,c=primary)=><>{R(x,y,w,32,c,16)}{T(x+w/2,y+22,s,16,'white',700,true)}</>;
const field=(x:number,y:number,w:number,l:string,v:string,c=navy)=><>{R(x,y,w,74,'#f2f6fc')}{T(x+14,y+24,l,15,gray)}{T(x+14,y+55,v,22,c)}</>;
function MapView({halo=false,mini=false,pulse=1}){
 return <g transform={mini?'translate(0 93) scale(.55 .62)':'translate(0 0)'}>
 {R(0,0,540,215,'#ede5d7')}{R(120,22,180,102,'#b2dfb7')}
 <path d="M10 168L524 33M85 0L143 212M190 0L258 214M280 0L349 215M400 0L460 215M0 30L540 138M0 80L540 188M16 105L380 0" fill="none" stroke="white" strokeWidth="10"/>
 <path d="M5 194Q115 116 270 177T535 145" fill="none" stroke="#8ccaf1" strokeWidth="23"/>
 {R(106,42,127,34)}{T(117,65,'Demo Park',20,green)}
 {halo&&<g opacity={pulse}>{C(295,106,73,'#ff9c94')}{C(295,106,60,red)}{C(295,106,48,'white')}</g>}
 {C(295,106,37,'white')}{C(295,106,33,blue)}{R(282,84,26,44)}{R(285,88,20,33,blue,3)}{C(270,82,12,'white')}{C(270,82,9,red)}
 {['+','−','⛶'].map((v,i)=><g key={v}>{R(9,10+i*38,34,34)}{T(26,35+i*38,v,23,navy,700,true)}</g>)}
 {!mini&&<>{R(12,169,78,32)}{T(21,191,'Layers',17)}{R(356,8,174,34)}{T(368,31,'Go Invisible',16)}{R(476,16,43,18,'#bac4d3',10)}{C(486,25,7,'white')}</>}
 </g>
}
export function Screen({i,pose,q,f}:{i:number,pose:number,q:number,f:number}){
 if(i===0&&q===2)return <>{T(0,26,'Smartphones',24,primary)}{field(0,54,535,'Device Name','Kelly’s Smartphone')}{badge(0,154,145,'Overview',blue)}</>;
 if(i===4&&q>=6)return <>{T(0,20,"Device Health",21,primary)}{field(0,45,264,"Activity State",q<9?"Static":"Unavailable",gray)}{field(276,45,264,"Location","Stopped",red)}{field(0,138,540,"Config   /   Activity Based",q<9?"Update interval by activity":"Check settings and app version")}</>;
 if(i===4)return <>
 {T(0,19,'Device Health',22,primary)}
 {R(0,34,540,119,'#f3f6fb')}
 {T(16,63,'Device Model',15,gray)}{T(16,90,'iPhone 16 Pro',20)}
 {T(295,63,'App Version',15,gray)}{T(295,90,'5.0.99 (iOS)',20)}
 {T(16,130,'Manufacturer',15,gray)}{T(136,130,'Apple',17)}{T(295,130,'OS Version',15,gray)}{T(401,130,'27.2.1',17)}
 {R(0,166,540,76,'#e2edff',14)}
 {badge(25,188,92,'Wi-Fi',gray)}
 {T(142,211,'Activity State',19,primary)}
 {R(291,177,232,54,'#667a94',27)}
 <g transform="translate(316 187) scale(1.35)"><Glyph pose={pose}/></g>
 {T(364,212,activities[pose],25,'white')}
 </>;
 const panel=['Overview','Location','Location','Device Health','Activity State','Battery','Storage','Wi-Fi and Cell','Permissions','Access','Device Map','Motion Status','Device Map','Latest Collects','Device Details','Person Details','SMS Commands','Overview'][i];
 const rows=(data:string[][],cols=2)=>data.map(([l,v,c],j)=><g key={l}>{field((j%cols)*275,Math.floor(j/cols)*87,265,l,v,c)}</g>);
 if(i===0||i===17||i===13&&q===9||i===16&&q===6||i===14&&q===7)return <>
 {['Location','Device Health','Permissions','Access'].map((l,j)=><g key={l}>{R(j*136,0,130,83,pale)}{T(j*136+9,22,l,14)}{T(j*136+9,46,['Demo Park','100% battery','Camera   On','Demo Project A'][j],14,blue)}{T(j*136+9,68,['0m 9s','31.6% free','Photo Library Off','Home'][j],14,green)}</g>)}
 <MapView mini/>{['Latest Collects','Device Details','Person Details','SMS Commands'].map((l,j)=><g key={l}>{R(306,93+34*j,234,30,'#edf1f8')}{T(316,114+34*j,l,15)}{T(512,113+34*j,'⌄',18)}</g>)}</>;
 if(i===8&&q===6)return <>{T(0,23,"Android examples",23,primary)}{field(0,44,540,"Additional permission","Accessibility")}{field(0,133,540,"Additional permission","Display over other apps")}</>;
 return <>{T(0,19,panel,21,primary)}
 <g transform="translate(0 33)">
 {i===1&&<>{['Speed','Heading','Accuracy','Altitude'].map((l,j)=><g key={l}>{field(136*j,0,130,l,['0 kn','180° S','26 ft','59 ft'][j],blue)}</g>)}{T(5,108,'Demo Park',23)}{T(5,136,'Latitude     /     Longitude     /     Grid reference',17,gray)}{badge(0,158,114,'0m 9s',green)}{badge(126,158,117,'Stopped',red)}</>}
 {i===2&&['Recent location','No new position for five minutes','Recent and stopped'].map((v,j)=><g key={v}>{R(0,63*j,540,56,'#f3f6fb')}{T(12,35+j*63,v,17)}{badge(310,12+j*63,103,['0m 9s','5m 12s','0m 2s'][j],j===1?gray:green)}{j===2&&badge(420,138,110,'Stopped',red)}</g>)}
 {i===3&&q===1&&<>{field(0,0,265,"Battery","100%",green)}{field(275,0,265,"Storage","31.6% free",green)}</>}{i===3&&q!==1&&<>{rows([['Device Model','iPhone 16 Pro'],['OS Version','27.2.1'],['Manufacturer','Apple'],['App Version','5.0.99 (iOS)']])}{badge(0,168,100,'Wi-Fi',gray)}{badge(110,168,100,'Static',gray)}</>}
 {i===5&&<>{[green,gold,gray].map((c,j)=><g key={c}>{R(180*j,0,170,183,'#f2f6fc')}{R(180*j+60,34,50,78,c,6)}{R(180*j+75,26,20,10,c,2)}{j===1&&<path d="M270 42L247 79H263L257 103L283 65H267Z" fill="white"/>}{j===2&&R(380,15,130,106,'#f2f6fc',4)}{T(85+180*j,148,['100%','Charging','No reading'][j],21,c,700,true)}</g>)}</>}
 {i===6&&<>{T(0,29,'80 GB of 116.9 GB used',24)}{T(392,29,'31.6% free',24,green)}
 {R(0,48,540,29,green)}{R(0,48,369,29,primary)}{T(0,109,'80 GB used',18,primary)}{T(370,109,'36.9 GB free',18,green)}
 {['Above 20%','11% to 20%','10% or less'].map((s,j)=><g key={s}>{badge(180*j,144,170,s,[green,gold,red][j])}</g>)}</>}
 {i===7&&<>{['4','3','2','1','0'].map((v,j)=><g key={v}>{T(16,j*40+22,v,20)}{['Wi-Fi','Cell'].map((s,k)=><g key={s}>{badge(54+k*120,j*40,108,s,[green,green,gold,red,red][j])}</g>)}</g>)}{field(310,8,230,'No strength data','Wi-Fi',gray)}{T(318,122,'Cell can indicate',18)}{T(318,152,'4G or 5G',24,blue)}</>}
 {i===8&&['Activity','Camera','Location','Mic','Notifications','Photo Library'].map((v,j)=><g key={v}>{R(0,j*34,540,30,j===1||j===5?pale:'#f6f8fb')}{T(14,j*34+21,v,17)}{T(464,j*34+21,j===5?'Off':'On',18,j===5?gray:green)}</g>)}
 {i===9&&<>{['Demo Project A','Demo Project B'].slice(0,q<3?1:2).map((v,j)=><g key={v}>{R(0,80*j,540,68,pale)}{T(77,43+j*80,v,23)}{T(485,42+j*80,'•••',20,gray)}</g>)}<path fill={primary} d="M15 34L38 14L61 34H55V53H21V34Z"/>{q>=3&&<><path d="M50 100L25 115L50 130" stroke={blue} strokeWidth="5" fill="none"/>{C(50,100,7,blue)}{C(25,115,7,blue)}{C(50,130,7,blue)}{T(4,182,'Example with shared access',17,gray)}</>}</>}
 {(i===10||i===12)&&<g transform="scale(1 .92)"><MapView halo={i===12&&q>=2} pulse={.52+.48*Math.cos(f*Math.PI/30)}/>{i===10&&(q===4||q===5)&&<>{R(4,3,184,207)}{['Layers','Share Live Link','Playback','Street View'].map((l,j)=><g key={l}>{T(15,43+44*j,l,18,(q===4&&[1,2].includes(j)||q===5&&j===3)?blue:gray)}</g>)}</>}</g>}
 {i===11&&['Moving','Stopped','Unresponsive','No motion data'].map((v,j)=><g key={v} transform={`translate(${274*(j%2)} ${99*Math.floor(j/2)})`}>{R(0,0,264,90,pale)}{C(44,45,27,blue)}{R(35,28,18,34)}{R(38,31,12,25,blue,2)}{j<3&&C(23,24,10,'white')}{j<3&&C(23,24,8,[green,red,gray][j])}{T(86,52,v,19)}</g>)}
 {i===13&&q===8&&field(0,30,540,"Latest Collects","No records in this example")}{i===13&&q!==8&&[0,1].map(j=><g key={j} transform={`translate(${j*274} 0)`}>{R(0,0,266,187,'#192435')}{R(12,11,52,24,red,3)}{T(21,29,'SOS',15,'white')}{T(99,30,j?'10:31 PM':'10:33 PM',17,'white')}{Array.from({length:60},(_,n)=>{const h=4+36*Math.sin(.53*n+j)**2;return <rect key={n} x={11+n*4.1} y={102-h} width={2.5} height={2*h} fill="#adbfda"/>})}{C(133,102,24,'white')}<path d="M126 88v28l20 -14Z" fill={navy}/></g>)}
 {i===14&&<>{rows([['Device Name','Kelly’s Smartphone'],['Fixed Asset ID *',q>=2&&q<6?'':'DEMO-014'],['Marker Icon','Smartphone'],['Marker Color','Blue',blue]])}{badge(325,167,100,'Cancel',gray)}{q>=2&&q<6&&T(0,189,'Fixed Asset ID is required.',17,red)}{badge(436,167,104,'Save',q>=2&&q<6?'#8290a5':blue)}</>}
 {i===15&&<>{C(49,48,45,pale)}{C(49,34,15,gray)}<path d="M20 74Q49 34 78 74Z" fill={gray}/>{badge(118,31,180,'Choose Image')}{badge(310,31,106,'Clear',gray)}{q<5?field(0,112,540,'Full Name','Kelly'):T(0,150,'Check your role if Full Name is missing.',20,gray)}</>}
 {i===16&&['Live Link','Help','Get Position (Server)','Get Battery (Server)'].map((v,j)=><g key={v}>{R(0,49*j,540,44,j>1?pale:'#f7f8fa')}{T(15,49*j+29,v,19,j>1?blue:navy)}</g>)}
 </g></>;
}

