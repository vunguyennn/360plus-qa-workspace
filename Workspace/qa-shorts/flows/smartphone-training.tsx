import {ActivityArt,Glyph,activities,directions} from './smartphone-activity';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import fs from 'node:fs';
import {Person} from '../src/clips/broadcast-events/Guide';

const logo='data:image/png;base64,'+fs.readFileSync('public/brand/360-plus.png').toString('base64');
const navy='#192c4c',primary='#3e5192',blue='#255ce0',green='#07825a',red='#ce3945',gray='#62718a',gold='#a66400',line='#e5ebf4',pale='#edf3ff';
const labels=['Location','Health','Permissions','Access','Map','Collects','Device','Person','SMS'];
const source=fs.readFileSync('flows/smartphone-training.txt','utf8').trim().split(/\r?\n\r?\n/);
let seconds=0;
const time=(n:number)=>Math.floor(n/60)+':'+String(n%60).padStart(2,'0');
const shots=source.map((entry,i)=>{
 const [header,action,...speech]=entry.split(/\r?\n/);
 const [title,step,pages,name,a,b,prompt]=header.split('|');
 const start=time(seconds);
 seconds+=Math.round(speech.join(' ').split(/\s+/).length*0.399)+(i===17?5:0);
 return {title,step:+step,pages,name,a,b,prompt,start,end:time(seconds),action,speech};
});
const script={voice:'en-US-AvaMultilingualNeural',rate:'+10%',scenes:shots.map((s,i)=>({
 id:'training'+String(i+1).padStart(2,'0'),title:s.title,pre:i===0?.5:.25,post:i===17?3:.5,
 cues:s.speech.map((text,j)=>i===17&&j===2?{text,pre:2}:{text})
}))};
fs.writeFileSync('src/clips/smartphone-overview/script.en.json',JSON.stringify(script,null,2)+'\n');
const R=(x:number,y:number,w:number,h:number,c='white',r=8)=><rect x={x} y={y} width={w} height={h} fill={c} rx={r}/>;
const C=(x:number,y:number,r:number,c:string)=><circle cx={x} cy={y} r={r} fill={c}/>;
const T=(x:number,y:number,s:string,z=16,c=navy,w=700,center=false)=><text x={x} y={y} fill={c} fontSize={z} fontWeight={w} textAnchor={center?'middle':'start'}>{s}</text>;
const badge=(x:number,y:number,w:number,s:string,c=primary)=><>{R(x,y,w,32,c,16)}{T(x+w/2,y+22,s,16,'white',700,true)}</>;
const field=(x:number,y:number,w:number,l:string,v:string,c=navy)=><>{R(x,y,w,74,'#f2f6fc')}{T(x+14,y+24,l,15,gray)}{T(x+14,y+55,v,22,c)}</>;
function MapView({halo=false,mini=false}){
 return <g transform={mini?'translate(0 93) scale(.55 .62)':'translate(0 0)'}>
 {R(0,0,540,215,'#ede5d7')}{R(120,22,180,102,'#b2dfb7')}
 <path d="M10 168L524 33M85 0L143 212M190 0L258 214M280 0L349 215M400 0L460 215M0 30L540 138M0 80L540 188M16 105L380 0" fill="none" stroke="white" strokeWidth="10"/>
 <path d="M5 194Q115 116 270 177T535 145" fill="none" stroke="#8ccaf1" strokeWidth="23"/>
 {R(106,42,127,34)}{T(117,65,'Demo Park',20,green)}
 {halo&&<>{C(295,106,73,'#ff9c94')}{C(295,106,60,red)}{C(295,106,48,'white')}</>}
 {C(295,106,37,'white')}{C(295,106,33,blue)}{R(282,84,26,44)}{R(285,88,20,33,blue,3)}{C(270,82,12,'white')}{C(270,82,9,red)}
 {['+','−','⛶'].map((v,i)=><g key={v}>{R(9,10+i*38,34,34)}{T(26,35+i*38,v,23,navy,700,true)}</g>)}
 {!mini&&<>{R(12,169,78,32)}{T(21,191,'Layers',17)}{R(356,8,174,34)}{T(368,31,'Go Invisible',16)}{R(476,16,43,18,'#bac4d3',10)}{C(486,25,7,'white')}</>}
 </g>
}
function Screen({i,pose}:{i:number,pose:number}){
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
 if(i===0||i===17)return <>
 {['Location','Device Health','Permissions','Access'].map((l,j)=><g key={l}>{R(j*136,0,130,83,pale)}{T(j*136+9,22,l,14)}{T(j*136+9,46,['Demo Park','100% battery','Camera   On','Demo Project A'][j],14,blue)}{T(j*136+9,68,['0m 9s','31.6% free','Photo Library Off','Home'][j],14,green)}</g>)}
 <MapView mini/>{['Latest Collects','Device Details','Person Details','SMS Commands'].map((l,j)=><g key={l}>{R(306,93+34*j,234,30,'#edf1f8')}{T(316,114+34*j,l,15)}{T(512,113+34*j,'⌄',18)}</g>)}</>;
 return <>{T(0,19,panel,21,primary)}
 <g transform="translate(0 33)">
 {i===1&&<>{['Speed','Heading','Accuracy','Altitude'].map((l,j)=><g key={l}>{field(136*j,0,130,l,['0 kn','180° S','26 ft','59 ft'][j],blue)}</g>)}{T(5,108,'Demo Park',23)}{T(5,136,'Latitude     /     Longitude     /     Grid reference',17,gray)}{badge(0,158,114,'0m 9s',green)}{badge(126,158,117,'Stopped',red)}</>}
 {i===2&&['Recent location','No new position for five minutes','Recent and stopped'].map((v,j)=><g key={v}>{R(0,63*j,540,56,'#f3f6fb')}{T(12,35+j*63,v,17)}{badge(310,12+j*63,103,['0m 9s','5m 12s','0m 2s'][j],j===1?gray:green)}{j===2&&badge(420,138,110,'Stopped',red)}</g>)}
 {i===3&&<>{rows([['Device Model','iPhone 16 Pro'],['OS Version','27.2.1'],['Manufacturer','Apple'],['App Version','5.0.99 (iOS)']])}{badge(0,168,100,'Wi-Fi',gray)}{badge(110,168,100,'Static',gray)}</>}
 {i===5&&<>{[green,gold,gray].map((c,j)=><g key={c}>{R(180*j,0,170,183,'#f2f6fc')}{R(180*j+60,34,50,78,c,6)}{R(180*j+75,26,20,10,c,2)}{j===1&&<path d="M270 42L247 79H263L257 103L283 65H267Z" fill="white"/>}{j===2&&R(380,15,130,106,'#f2f6fc',4)}{T(85+180*j,148,['100%','Charging','No reading'][j],21,c,700,true)}</g>)}</>}
 {i===6&&<>{T(0,29,'80 GB of 116.9 GB used',24)}{T(392,29,'31.6% free',24,green)}
 {R(0,48,540,29,green)}{R(0,48,369,29,primary)}{T(0,109,'80 GB used',18,primary)}{T(370,109,'36.9 GB free',18,green)}
 {['Above 20%','11% to 20%','10% or less'].map((s,j)=><g key={s}>{badge(180*j,144,170,s,[green,gold,red][j])}</g>)}</>}
 {i===7&&<>{['4','3','2','1','0'].map((v,j)=><g key={v}>{T(16,j*40+22,v,20)}{['Wi-Fi','Cell'].map((s,k)=><g key={s}>{badge(54+k*120,j*40,108,s,[green,green,gold,red,red][j])}</g>)}</g>)}{field(310,8,230,'No strength data','Wi-Fi',gray)}{T(318,122,'Cell can indicate',18)}{T(318,152,'4G or 5G',24,blue)}</>}
 {i===8&&['Activity','Camera','Location','Mic','Notifications','Photo Library'].map((v,j)=><g key={v}>{R(0,j*34,540,30,j===1||j===5?pale:'#f6f8fb')}{T(14,j*34+21,v,17)}{T(464,j*34+21,j===5?'Off':'On',18,j===5?gray:green)}</g>)}
 {i===9&&<>{['Demo Project A','Demo Project B'].map((v,j)=><g key={v}>{R(0,80*j,540,68,pale)}{T(77,43+j*80,v,23)}{T(485,42+j*80,'•••',20,gray)}</g>)}<path fill={primary} d="M15 34L38 14L61 34H55V53H21V34Z"/><path d="M50 100L25 115L50 130" stroke={blue} strokeWidth="5" fill="none"/>{C(50,100,7,blue)}{C(25,115,7,blue)}{C(50,130,7,blue)}{T(4,182,'Example with shared access',17,gray)}</>}
 {(i===10||i===12)&&<g transform="scale(1 .92)"><MapView halo={i===12}/></g>}
 {i===11&&['Moving','Stopped','Unresponsive','No motion data'].map((v,j)=><g key={v} transform={`translate(${274*(j%2)} ${99*Math.floor(j/2)})`}>{R(0,0,264,90,pale)}{C(44,45,27,blue)}{R(35,28,18,34)}{R(38,31,12,25,blue,2)}{j<3&&C(23,24,10,'white')}{j<3&&C(23,24,8,[green,red,gray][j])}{T(86,52,v,19)}</g>)}
 {i===13&&[0,1].map(j=><g key={j} transform={`translate(${j*274} 0)`}>{R(0,0,266,187,'#192435')}{R(12,11,52,24,red,3)}{T(21,29,'SOS',15,'white')}{T(99,30,j?'10:31 PM':'10:33 PM',17,'white')}{Array.from({length:60},(_,n)=>{const h=4+36*Math.sin(.53*n+j)**2;return <rect key={n} x={11+n*4.1} y={102-h} width={2.5} height={2*h} fill="#adbfda"/>})}{C(133,102,24,'white')}<path d="M126 88v28l20 -14Z" fill={navy}/></g>)}
 {i===14&&<>{rows([['Device Name','Kelly’s Smartphone'],['Fixed Asset ID *',''],['Marker Icon','Smartphone'],['Marker Color','Blue',blue]])}{badge(325,167,100,'Cancel',gray)}{T(0,189,'Fixed Asset ID is required.',17,red)}{badge(436,167,104,'Save','#8290a5')}</>}
 {i===15&&<>{C(49,48,45,pale)}{C(49,34,15,gray)}<path d="M20 74Q49 34 78 74Z" fill={gray}/>{badge(118,31,180,'Choose Image')}{badge(310,31,106,'Clear',gray)}{field(0,112,540,'Full Name','Kelly')}</>}
 {i===16&&['Live Link','Help','Get Position (Server)','Get Battery (Server)'].map((v,j)=><g key={v}>{R(0,49*j,540,44,j>1?pale:'#f7f8fa')}{T(15,49*j+29,v,19,j>1?blue:navy)}</g>)}
 </g></>;
}

const sample=['Select Kelly’s Smartphone and open Overview.','Start with the Location card on the left.','Before relying on that address, check the time badge.','Move one card to the right, to Device Health.','Static means Kelly and her phone are still.','This phone reports a full battery.','Which number tells you how much space is left?','Read the connection type first.','The first five permissions are on.','Here, that’s Demo Project A.','Leave it off for this example.','The blue background belongs to this device.','Watch the edge of the blue marker.','Each tile represents a separate record.','Check the other required fields before saving.','The portrait and Full Name identify Kelly.','The list can vary by product.','What can you tell from those two signals?'];
function Frame({i,pose=3}:{i:number,pose?:number}){
 const s=shots[i],k=s.name==='Kelly';
 const caption=i===4?s.speech[pose+1]:sample[i];
 const focus=i===4?activities[pose]:caption.split(' ').pop()!;
 return <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="960" height="540" fontFamily="Arial">
 {R(0,0,960,540,'#faf8f4',0)}{C(868,78,74,'#f5efdd')}{C(91,433,70,'#e7f3ed')}
 {R(185,16,590,51)}{T(480,51,s.title,29,primary,700,true)}
 {labels.map((l,j)=>{const color=j+1===s.step?primary:j+1<s.step?green:'white';return <g key={l}>{R(40+98*j,78,94,23,color,11)}{T(87+j*98,94,(j+1<s.step?'✓ ':'')+l,12,color==='white'?navy:'white',700,true)}</g>})}
 {R(48,119,590,320,'#dbe2ec',12)}{R(48,116,590,320,'white',12)}
 <image x={65} y={131} width={75} height={15} href={logo}/>
 {T(158,144,'Manage   /   Devices   /   Smartphones   /   Overview',14,gray)}
 {R(64,157,552,2,line)}<g transform="translate(73 172)"><Screen i={i} pose={pose}/></g>
 {i===4?<g transform="translate(655 116)">
 {R(0,0,260,320,'white',15)}{T(16,29,'KELLY',14,green)}{T(204,29,(pose+1)+' / 5',14,gray)}
 <g transform="translate(0 41)"><ActivityArt pose={pose}/></g>
 {T(130,298,activities[pose],25,primary,700,true)}
 </g>:<>{[s.a,s.b].map((v,j)=><g key={v}>{R(655,134+j*76,260,59,'#e3e3de')}{R(655,131+j*76,260,59)}{C(683,160+j*76,16,j?green:primary)}{T(683,166+j*76,String(j+1),16,'white',700,true)}{T(709,166+j*76,v,17)}</g>)}
 <g transform="translate(657 338) scale(.5)"><Person kelly={k} f={73+i*4} beat={12} alert={i===12}/></g>
 {R(758,361,153,60)}{T(769,384,s.name,13,k?green:primary)}{T(769,407,s.prompt,14)}</>}
 {R(83,464,794,48)}<text x="480" y="496" fontSize="24" textAnchor="middle" fill={navy} fontWeight="bold">{caption.slice(0,caption.lastIndexOf(focus))}<tspan fill={primary}>{focus}</tspan>{caption.slice(caption.lastIndexOf(focus)+focus.length)}</text>
 </svg>;
}
const frames=shots.map((s,i)=>{
 if(!s.speech.includes(sample[i]))throw Error('Check caption '+i);
 return renderToStaticMarkup(<Frame i={i}/>);
});
const poses=activities.map((name,j)=>{
 if(!shots[4].speech[j+1].startsWith(name))throw Error(name);
 return renderToStaticMarkup(<Frame i={4} pose={j}/>);
});
const sequence=poses.map((svg,j)=>'<section><h3>05.'+(j+1)+' · '+activities[j]+'</h3>'+svg+'<p>'+directions[j]+'</p></section>').join('');
const base='../../Reports/Smartphone_Overview_Training_v3';
const intro='18 scenes · '+time(seconds)+' estimated · English narration and captions · Ava +10%';
const guide='Source: Guides/Smartphone_Overview.pdf, pages 1–19. These are illustrated training frames, with demo data and enlarged details. The last three expanded panels follow design examples. Their layout on the pictured iPhone is unconfirmed. No live operations or messages.';
const method='During scene 5 expand Kelly into the right column and replace the note cards with the action. Keep the Device Move rail and Broadcast Events v4 guide at lower right. Use the original 360° Plus artwork via PlusLogo in production. At 1920 × 1080 the web stage is 1180 × 640 at (96,232). Notes sit above the 204 × 190 character at (1314,676). Use the SOS voice script, WordBoundary timing and one VoiceTrack. Each sentence directs one highlight, reveal, pointer action or held comparison. Keep the map fixed during the SOS pulses. Estimated times use the Broadcast Events v4 speech rate. Confirm after synthesis.';
const caveats='Do not infer activity from speed, apply tracking-device battery colors to smartphones, or interpolate storage colors between 10% and 11%. Map dot colors here apply to Overview. The SOS pulse timing is illustrative. Keep codes, real identifiers and third-party imagery out of every frame.';
fs.writeFileSync('flows/smartphone-overview.md',['# Smartphone Overview | Training storyboard v3',intro,guide,method,caveats,...shots.map((s,i)=>'## '+(i+1)+'. '+s.title+' | '+s.start+'–'+s.end+' | PDF '+s.pages+'\n\n'+s.action+(i===4?'\n\n'+directions.map((d,j)=>'- '+activities[j]+' — '+d).join('\n'):'')+'\n\nRight guide — '+s.name+' · '+s.prompt+'\n\n'+s.speech.map((line,j)=>(j+1)+'. '+line).join('\n'))].join('\n\n')+'\n');
fs.writeFileSync(base+'.html',`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Smartphone Overview · Training storyboard</title>
<style>body{margin:0;background:#eef2f8;color:#192c4c;font:17px/1.55 Arial}main{max-width:1120px;margin:auto;padding:2vw}article,header{background:white;margin:24px auto;padding:3%;border-radius:20px}svg{width:100%;height:auto;display:block}svg svg{width:204px;height:190px}h1,h2{line-height:1.15;margin:12px 0 20px}b,summary,a{color:#3e5192}nav{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:6px}a{text-decoration:none}a:hover{text-decoration:underline}p{max-width:85ch}small{color:#087456;font-weight:bold}summary{cursor:pointer}aside{padding:12px 18px;background:#f1f6fc;border-left:4px solid #3e5192;margin:16px 0}li{margin-bottom:4px}@media print{article{break-before:page;margin:0}body{font-size:11pt}svg{max-height:45vh}a{display:none}}</style><main id="top"><header><small>360° PLUS &nbsp; / &nbsp; TRAINING STORYBOARD &nbsp; / &nbsp; V3</small><h1>Smartphone Overview</h1><b>${intro}</b><p>${guide}</p><nav>${shots.map((s,i)=>'<a href="#s'+i+'">'+s.start+' · '+s.title+'</a>').join('')}</nav></header>${shots.map((s,i)=>'<article id="s'+i+'"><small>SCENE '+(i+1)+' / 18 &nbsp; · &nbsp; '+s.start+' – '+s.end+' &nbsp; · &nbsp; PDF '+s.pages+'</small><h2>'+s.title+'</h2>'+(i===4?sequence:frames[i])+'<aside><b>On screen</b> &nbsp; '+s.action+'</aside><details open><summary><b>Ava · English narration</b></summary><ol>'+s.speech.map(l=>'<li>'+l+'</li>').join('')+'</ol></details><a href="#top">↑ All scenes</a></article>').join('')}<footer>${caveats}</footer></main></html>`);
const sharp=require('sharp');
async function output(){
 const cards=poses.map((f,j)=>'<g transform="translate(20 '+(20+560*j)+')">'+f+'</g>').join('');
 await sharp(Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="2820"><rect width="1000" height="2820" fill="#dce3ed"/>'+cards+'</svg>')).png().toFile(base+'_Activity.png');
 console.log(intro);
}
output();
