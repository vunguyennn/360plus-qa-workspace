import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import script from '../src/clips/smartphone-overview/script.en.json';

const ink='#16263F', indigo='#3E5192', mint='#008678', red='#d64248', blue='#2370ee';
const times=['0:00','0:12','0:32','0:55','1:13','1:28','1:54','2:12','2:31','2:46'];
const lines=['Where did Kelly’s phone last report?','Demo Park  ·  Updated 9 seconds ago','100% battery  ·  31.6% storage free','Camera on  ·  Photo Library off','The house marks the managing project.','Red dot = stopped. Pulsing ring = SOS.','Check the time on the audio clip.','Match the phone to its asset ID.','Kelly is the person linked to the phone.','Look up the commands. No SMS sent.'];
const rect=(x:number,y:number,w:number,h:number,c:string,r=12)=><rect x={x} y={y} width={w} height={h} rx={r} fill={c}/>;
const txt=(x:number,y:number,s:string,n=20,c=ink)=><text x={x} y={y} fill={c} fontSize={n} fontWeight="bold">{s}</text>;
const circle=(x:number,y:number,r:number,c:string)=><circle cx={x} cy={y} r={r} fill={c}/>;
function Actor({kelly:k=false,x=0,y=0,scale=1}){
 const skin=k?'#ab5439':'#f2ad76', hair=k?'#391f32':ink;
 return <g transform={`translate(${x} ${y}) scale(${scale})`}>
 {circle(83,88,79,k?'#a8e5d3':'#c8d5fa')}
 {k&&circle(57,37,34,hair)}
 {circle(82,68,49,hair)}
 <path d="M10 173Q13 114 80 112Q149 111 155 173Z" fill={k?mint:indigo}/>
 {rect(67,92,31,40,skin,15)}
 {circle(47,78,10,skin)}{circle(119,78,10,skin)}
 {rect(48,34,71,81,skin,34)}
 <path d="M40 70Q36 14 89 20Q127 20 125 63Q98 61 79 42Q64 63 40 70" fill={hair}/>
 {!k&&<g stroke={ink} fill="none" strokeWidth="4"><circle cx="70" cy="74" r="14"/><circle cx="106" cy="74" r="14"/><path d="M84 73h8"/></g>}
 {circle(72,74,3,hair)}{circle(107,74,3,hair)}
 <path d="M79 94q11 10 21 -2" stroke="white" strokeWidth="4" strokeLinecap="round" fill="none"/>
 {k?<>{circle(46,86,5,'#ffcc55')}<g transform="rotate(12 141 136)">{rect(123,103,36,62,blue,7)}{circle(132,112,4,'white')}{rect(116,134,25,22,skin)}</g></>:<>{rect(9,122,130,51,'#899ed5',6)}{circle(75,148,6,'white')}{rect(1,168,152,6,ink)}</>}
 </g>
}
function Picture({i}:{i:number}){
 const k=[1,3,7,8].includes(i);
 return <g transform="translate(16 52)">
 {rect(0,0,564,178,i===5?'#fce8dd':k?'#e2f4eb':'#e7ecfb',18)}
 <Actor kelly={k} x={15} y={3}/>
 {i===0?<><Actor kelly x={375} y={3}/>{txt(219,147,'Location?',22,mint)}{txt(194,68,'Alex   →   Kelly',23)}{txt(193,111,'Battery?',26,indigo)}</>:
 <g transform="translate(203 14)">
 {rect(0,0,340,150,'white',16)}
 {(i===1||i===5)&&<>
 {rect(6,6,328,138,'#f4e4c5')}{rect(24,20,104,84,'#addcae')}
 <path d="M4 115L330 36M105 6L155 145M266 5L281 145M10 54L330 125" fill="none" stroke="white" strokeWidth="10"/>
 <path d="M17 144 Q139 79 227 130T333 123" stroke="#8bc9ea" strokeWidth="18" fill="none"/>
 {i===5?<>{circle(173,73,65,'#ffaca7')}{circle(173,73,54,red)}{circle(173,73,46,'white')}</>:<>{rect(12,12,130,34,'white')}{txt(21,36,'Demo Park',19)}{rect(214,98,110,40,mint)}{txt(237,125,'0m 9s',22,'white')}</>}
 {circle(173,73,37,blue)}{rect(159,49,28,48,'white',5)}{rect(162,53,22,36,blue,2)}{circle(146,46,12,'white')}{circle(146,46,9,red)}
 </>}
 {i===2&&<>{rect(25,24,80,36,mint,6)}{rect(106,32,7,20,mint,3)}{txt(130,52,'100%',30,mint)}{txt(25,96,'80 GB used',20)}{txt(182,96,'36.9 GB free',20,mint)}{rect(25,110,290,16,mint)}{rect(25,110,198,16,indigo)}</>}
 {i===3&&<>{txt(20,53,'Camera',23)}{txt(20,115,'Photo Library',23)}{rect(229,23,88,42,mint)}{rect(229,85,88,42,'#5a647a')}{txt(256,52,'On',22,'white')}{txt(256,114,'Off',22,'white')}</>}
 {i===4&&<><path fill={indigo} d="M19 44l26 -23 26 23h-8v21H28V44Z"/><path stroke={mint} strokeWidth="5" fill="none" d="M58 88L30 105L58 122"/>{circle(58,88,8,mint)}{circle(30,105,8,mint)}{circle(58,122,8,mint)}{txt(86,53,'Demo Project A    ···',23)}{txt(86,113,'Demo Project B    ···',23)}</>}
 {i===6&&<>{txt(21,39,'10:42 AM',21)}{rect(239,12,82,36,red)}{txt(257,38,'SOS',21,'white')}{circle(53,93,30,indigo)}<path d="M46 79v28l21 -14Z" fill="white"/>{Array.from({length:32},(_,j)=>{const a=7+28*Math.sin(j*.42)**2;return <rect key={j} x={103+j*6.7} y={94-a} width="4" height={a*2} rx="2" fill={mint}/>})}</>}
 {i===7&&<>{txt(21,34,'Device Name',17,indigo)}{txt(21,65,'Kelly’s Smartphone',26)}{txt(21,99,'Fixed Asset ID',17,indigo)}{txt(21,130,'DEMO-014',25)}</>}
 {i===8&&<><Actor kelly x={10} y={10} scale={.73}/>{txt(162,65,'Full Name',19,indigo)}{txt(162,105,'Kelly',34)}</>}
 {i===9&&<>{txt(22,43,'Get Position (Server)',22)}{txt(22,83,'Get Battery (Server)',22)}{txt(22,125,'Live Link     /     Help',19,indigo)}</>}
 </g>}
 </g>
}
const board=<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="1630" fontFamily="Arial">
 {rect(0,0,1280,1630,'#faf8f4',0)}
 {txt(33,53,'Smartphone Overview',40)}{txt(34,88,'360° Plus    /    Alex at the desk    +    Kelly at Demo Park',21,indigo)}
 {txt(892,62,'STORYBOARD     /     03:00     /     EN',19,mint)}
 {script.scenes.map(({title},i)=><g key={title} transform={`translate(${32+i%2*620} ${116+Math.floor(i/2)*300})`}>
 {rect(0,4,596,280,'#e9e4da',22)}{rect(0,0,596,280,'white',22)}
 {txt(20,36,String(i+1).padStart(2,'0'),22,mint)}{txt(66,37,title,26)}{txt(518,36,times[i],19,indigo)}
 <Picture i={i}/>{txt(20,262,lines[i],21)}
 </g>)}
 </svg>;
console.log(renderToStaticMarkup(board));

