import {Act} from './Act';
import React from 'react';
import {Person} from '../broadcast-events/Guide';
import script from './script.en.json';
type Shot=typeof script.scenes[number]['meta'];
export const rail=['Command','Log','Collects','Files'];
const pad=(n:number)=>String(n).padStart(2,'0');
const ink='#192c4c',blue='#4055a1',green='#047863',red='#ca384b',soft='#edf2ff';

const R=(x:number,y:number,w:number,h:number,c='white',r=14)=><rect x={x} y={y} width={w} height={h} fill={c} rx={r}/>;
const T=(x:number,y:number,s:string,z=21,c=ink,a:'middle'|'start'|'end'='start')=><text x={x} y={y} fill={c} fontSize={z} textAnchor={a} fontWeight={700}>{s}</text>;

function Gate({old=false,f=0}){return <g>
{R(0,0,360,192,'#ace1ef')}<circle cx="301" cy="41" r="26" fill="#fff4ad"/>
<path d="M0 128Q50 32 159 115T360 67V176H0" fill="#54b69c"/>
{R(0,156,360,36,'#8096ad',0)}
{Array.from({length:15},(_,i)=><path key={i} d={`M${i*24+10} 92v71`} stroke="#33516b" strokeWidth="6"/>)}
<path d="M0 102H360M0 147H360M65 166V26H271V166" stroke={ink} strokeWidth="12" fill="none"/>
<g transform={`rotate(${11+Math.sin(f/12)*8} 85 27)`}>{R(76,17,164,60,'#ffc457',6)}{T(158,59,old?'WEST':'GATE  3',32,ink,'middle')}<circle cx="85" cy="27" r="5" fill={ink}/></g>
<path d="M232 103l14 15m-2-23 17 8" stroke="#fff" strokeWidth="5" strokeLinecap="round"/></g>}

const wave=(x:number,y:number,c:string,f=0)=><g>{Array.from({length:39},(_,j)=>{const h=6+66*Math.sin(j*.67+f/6)**4*Math.sin(j*.14)**2;return <rect key={j} x={x+6*j} y={y-h/2} width="4" height={h} rx="2" fill={c}/>})}</g>;
function Phone({x,label,dark=false,mode='360°'}:{x:number;label:string;dark?:boolean;mode?:string}){return <g>{R(x,14,110,238,ink,19)}{R(x+6,20,98,226,dark?'#070a10':soft,15)}{R(x+34,25,42,9,ink)}{!dark&&T(x+55,138,mode,mode.length>6?14:22,blue,'middle')}{T(x+55,282,label,18,ink,'middle')}</g>}
function Art({s,f,cue,beat,clicked}:{s:Shot;f:number;cue:number;beat:number;clicked:boolean}){
 const {art,id,n}=s;
 if(art==='history')return <>
 {R(5,5,303,290,soft)}{T(24,39,'Example timeline',20,blue)}
 <path d="M44 82V243" stroke="#b5c6e5" strokeWidth="5"/>
 {['Location','Command','Config'].map((name,j)=><g key={j} opacity={cue===0||cue>3||cue===j+1?1:.45} transform={`translate(44 ${83+j*77})`}>
 <circle r="23" fill={[green,blue,'#b05c17'][j]}/>
 <g stroke="white" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
 {j===0?<><path d="M0 14Q-20-12 0-12Q20-12 0 14Z"/><circle cy="-3" r="3"/></>:j===1?<path d="M-12-10L13 0 -12 10 -7 0Z M-7 0H12"/>:<path d="M-12-8H12M-12 0H12M-12 8H12M-7-11V-5M6-3V3M-2 5V11"/>}
 </g>{T(39,7,['8:10','8:12','8:15'][j],19,blue)}{T(106,7,name,20)}
 </g>)}</>;
 if(art==='phones')return <><Phone x={23} label="iOS" mode="Open app"/><Phone x={175} label="Android" mode="Background"/></>;
 if(art==='phone')return <><Phone x={97} label={id===17?'Ask Kelly':id===16?'Registration':'Display mode'} dark={id===5} mode={id===6?'••••':id===16?'Unlinked':'Vibrate'}/>{id===17&&[0,1,2].map(j=><path key={j} d={`M${80-10*j} 93q-18 30 0 66M${224+10*j} 93q18 30 0 66`} fill="none" stroke={green} strokeWidth="4"/>)}</>;
 if(art==='audio')return <>{R(15,38,277,144,ink)}{id===4?R(36,109,232,4,'#66e4be'):wave(38,110,'#66e4be',f)}{['LIVE','RECORD'].map((l,j)=>{let yes=j?id===1||id===3:id===2||id===3;return <g key={j}>{R(16+j*146,199,128,52,yes?green:'#e2e6ee')}{T(80+j*146,232,l,20,yes?'white':'#657083','middle')}</g>})}</>;
 if(art==='alert')return <><path d="M153 28L260 206H46Z" fill={id===15?red:'#e69c29'} stroke="white" strokeWidth="8"/>{T(153,170,'!',96,'white','middle')}{T(153,252,id===15?'Review only':'Check event ID',22,red,'middle')}</>;
 if(art==='map')return <>{R(17,29,274,215,'#d7efe3')}<path d="M18 162L289 71M77 29L132 244M166 29L237 244M21 227L288 146" stroke="white" strokeWidth="16"/><path d="M299 212Q138 185 241 20" stroke="#99d3f2" strokeWidth="18" fill="none"/>{id!==10&&<path d="M48 151L117 127L135 196L195 175" stroke={blue} strokeDasharray="7 4" strokeDashoffset={id===11?-f/3:0} strokeWidth="6" fill="none"/>}<path d="M195 176q-65-80 0-80q65 0 0 80" fill={red}/><circle cx="195" cy="130" r="10" fill="white"/>{T(150,278,id===10?'Last report • 6:25 AM':n===39?'Demo Project A':'Location updates',19,ink,'middle')}</>;
 if(n===35&&cue>=3)return <>{R(12,32,280,230,soft)}{T(152,74,'Collects',24,blue,'middle')}<g transform="translate(53 88) scale(.55)"><Gate/></g>{T(152,230,'Video  •  6:42 AM',19,ink,'middle')}</>;
 if(n===35&&cue<3&&(cue<2||beat<40))return <>{R(9,45,289,154,ink)}{R(19,56,59,30,red)}{T(48,78,'Live',18,'white','middle')}<circle cx="153" cy="123" r="24" fill="none" stroke="white" strokeWidth="4" strokeDasharray="102 49" transform={`rotate(${f*7} 153 123)`}/>{T(153,250,'Waiting for video',20,ink,'middle')}</>;
 if(n===26&&clicked)return <>{R(6,23,296,243,soft)}{T(24,66,'Command Queue',22,ink)}{T(24,108,'701   •   Video Start',21)}{T(24,153,cue<2||cue===2&&beat<45?'Queued':'Processed',22,cue<2||cue===2&&beat<45?'#985305':green)}{cue>=3?R(134,187,37,37,red,3):<circle cx="152" cy="206" r="22" stroke={red} fill="none" strokeWidth="4" strokeDasharray="100 39" transform={`rotate(${f*8} 152 206)`}/>}</>;
 if(n===26)return <>{R(5,32,296,224,soft)}{T(25,72,'Step 1',20,blue)}{R(20,92,266,57,'white',6)}{T(32,127,'Video Start (Stream Only)',18)}{R(156,171,128,52,blue,8)}{T(220,204,'Send',22,'white','middle')}</>;
 if(n===40)return <>{R(17,44,272,211,soft)}{T(38,83,'Download',24,blue)}{T(38,126,'✓   SHA-256 Hashing',19,green)}{T(38,163,'✓   Encryption',19,green)}{R(36,183,231,45)}{T(48,212,'Zip Password',18)}</>;
 if(n===44)return <>{R(15,33,276,231,soft)}{T(33,74,'Gate.txt',25,blue)}{T(33,115,'No Location',19)}{T(33,153,'No Description',19)}{R(32,181,190,51,blue)}{T(49,214,'Edit Details',21,'white')}</>;
 if(art==='files')return <>{(n===45?['TXT','TXT']:n===16?['LOG','CSV']:['TXT','ZIP']).map((l,j)=><g key={j} transform={`translate(${28+144*j} 64)`}><path d="M0 0H65L102 37V139H0Z" fill={n===41&&j===1?"#a5afbd":j?blue:green}/><path d="M65 0V37H102" fill="#bcd9fa"/>{T(51,93,l,28,'white','middle')}{T(51,174,n===16?(j?'Log export':'Phone log'):n===45?(j?'Phone':'Web'):n===15?'Local.'+l.toLowerCase():'Gate.'+l.toLowerCase(),18,ink,'middle')}{j===1&&n===41&&<circle transform={`rotate(${f*7} 92 130)`} cx="92" cy="130" r="17" fill="white" stroke="#276af1" strokeWidth="6" strokeDasharray="80 30"/>}</g>)}</>;
 if(art==='toolbar')return <>{R(10,50,286,174,soft)}<g transform="translate(23 130) scale(1.31)" stroke={ink} strokeWidth="2.4" fill="none" strokeLinecap="round">
<g opacity={n!==3&&!(n===46&&cue===3&&beat>=18)?.28:1}><path d="M0-6H6L9-10H14L17-6H22V9H0Z"/><circle cx="11" r="5"/><rect x="37" y="-10" width="8" height="13" rx="4"/><path d="M33 0q8 16 16 0M41 7v4"/></g>
{n!==3&&!(n===46&&cue===3&&beat>=18)?R(62,-9,18,18,red,2):<path d="M61-7H75V7H61ZM76-2l7-4V6l-7-4Z"/>}

<circle cx="102" r="8"/><path d="M102-12v24M90 0h24M93-10l18 20M126-8h11V8h-11ZM122-4v8M141-4v8M154-3q6-14 16 0l-1-6M170 3q-6 14-16 0l1 6"/>
{[187,194,201].map(x=><circle key={x} cx={x} r="1.4" fill={ink}/>)}</g>

{n===46&&(cue===1||cue===2&&!clicked)&&<>{R(47,63,135,37,ink)}{T(114,88,'Stop Video',18,'white','middle')}</>}{n===46&&clicked&&!(cue===3&&beat>=18)&&<circle cx={116} cy={130} r={22} stroke={red} strokeWidth={3} fill='none' strokeDasharray='105 35' transform={`rotate(${f*9} 116 130)`}/>}{Array.from({length:7},(_,j)=><g key={j}>{T(38+j*38,187,''+(j+1),16,j===2?red:ink,'middle')}</g>)}{T(152,263,n===3?'3 • Video':n===46&&cue===3&&beat>=18?'Stream stopped':'3 • Stop Video',21,blue,'middle')}</>;
 if(['gate','video','media'].includes(art))return <><g transform="translate(10 48) scale(.8)"><Gate f={id===14||n===36?0:f} old={n===38||n===36}/>{(n===35||id===20)&&<>{R(12,10,66,32,red)}{T(45,33,'Live',21,'white','middle')}</>}{(n===38||id===18||art==='media')&&<><circle cx="180" cy="96" r="32" fill={ink}/><path d="M171 76L199 96L171 116Z" fill="white"/></>}</g>{art==='media'?wave(35,248,blue):T(153,251,n===38?'Earlier video • 3:57 AM':id===14?'Single photo':'Gate 3',20,ink,'middle')}</>;
 if(art==='queue'||art==='log')return <>{[0,1,2].map((j)=><g key={j}>{R(17,43+73*j,273,60,j===1?'#fff1d4':soft)}<circle cx="46" cy={73+73*j} r="11" fill={n===47&&j<2?green:[green,'#d99317',blue][j]}/>{T(70,80+73*j,(n===30?['Server • 701','Push received','Requested • 701']:n===47?['Stop • 702','Start • 701','Review both IDs']:n===5?['Processed','Queued','Search by ID']:n===29?['StartOnlyAudio 0','ID 700','6:28:11 AM']:['Event rows','Review status','Export'])[j],18)}</g>)}</>;
 const labels=({2:['Manage','Devices','Kelly’s Smartphone'],6:['CSV','Excel','Date • Time'],31:['SMS','Incoming','Dec 18'],32:['Active','Archived','Clear'],33:['SMS • Active','SMS • Archived','Undo'],37:['Photo • 3:57 AM','Video • 3:57 AM','West Gate'],42:['Gate.txt','+ Field','Search: Field'],43:['TXT • < 1 KB','Date Added','Purge Date']} as Record<number,string[]>)[n];
 return <>{R(16,26,276,240,soft)}{labels.map((l,j)=><g key={j}>{R(28,44+j*72,252,58,j===Math.min(2,cue)?blue:'white',8)}{T(47,81+j*72,l,20,j===Math.min(2,cue)?'white':ink)}</g>)}</>;
}

export function Frame({i,f,cue,beat,clicked=false,logo}:{i:number;f:number;cue:number;beat:number;clicked?:boolean;logo?:string}){
 const scene=script.scenes[i],s=scene.meta;
 const P=(x:number,y:number,k:boolean,z=1)=><g transform={`translate(${x} ${y}) scale(${z})`}><Person kelly={k} f={f} beat={beat}/></g>;
 const active=s.n===28?Math.min(2,Math.max(0,cue-1)):s.n===30?[2,2,1,0,0][cue]:s.n===35?[0,0,1,2,2][cue]:s.n===26?[0,0,1,1,2][cue]:s.n===41?[0,0,0,1,2,1][cue]:Math.round(cue*2/(scene.cues.length-1));
 const progress=Math.max(0,Math.min(1,beat/11)), pop=1-Math.pow(1-progress,3);
 const lead=s.id>0&&s.id!==19&&s.id!==21;
 const actor=<Act id={s.id} n={s.n} f={f} cue={cue} beat={beat} clicked={clicked}/>;
 const table=s.n===49||s.n===48;
 const focus=s.n===49?cue-1:cue-2;
 const route=[1,2,3,18,19,20].includes(s.id)&&cue===scene.cues.length-1;
 const tab=s.n===1?'Overview':s.n===48?'Recap':rail[s.ch];

 const both=s.n===1||s.n===48;
 return <svg xmlns="http://www.w3.org/2000/svg" style={{position:"relative"}} width={logo?1200:1920} height={logo?675:1080} viewBox="0 0 1200 675" fontFamily="Arial">
 {logo&&<>{R(0,0,1200,675,'#fff8eb',0)}<circle cx="70" cy="500" r="200" fill="#dcf2e9"/><circle cx="1120" cy="140" r="220" fill="#fee7d3"/></>}
 {R(48,22,1104,62)}{logo&&<image href={logo} x="69" y="41" width="120" height="24"/>}
 {T(614,65,s.title,s.title.length>29?34:37,blue,'middle')}{T(1125,61,pad(i+1)+' / 49',19,green,'end')}
 {rail.map((n,j)=><g key={j}>{R(51+j*277,99,266,31,s.n===1?'white':s.n===48||j<s.ch?green:j===s.ch?blue:'white')}{T(184+j*277,121,(j<s.ch&&s.n!==1?'✓  ':'')+n,18,s.n!==1&&j<=s.ch?'white':ink,'middle')}</g>)}
 {R(51,138,1097*(i+1)/49,4,green)}
 {table?<>{R(51,150,742,403)}{T(85,200,'After stopping audio or video',27)}
 {['Mode','Files','Collects'].map((l,j)=><g key={j}>{T([90,483,674][j],251,l,21,blue,j?'middle':'start')}</g>)}
 {['Record Only','Stream Only','Stream and Record'].map((l,j)=><g key={j} opacity={focus<0||focus===j||i===48&&cue===4?1:.56}>
 {R(75,267+j*89,692,75,focus===j?'#dcf5ed':soft)}
 {T(94,313+j*89,l,24)}
 {[j!==1,j!==0].map((yes,k)=><g key={k}>{T(482+190*k,313+j*89,yes?(k?'Collect':'File'):'—',24,yes?green:'#8794a9','middle')}</g>)}
 </g>)}</>:<>
 {R(51,150,742,403)}{T(80,195,tab.toUpperCase()+'    /    '+(s.id?'COMMAND '+pad(s.id)+' OF 21':'KELLY’S SMARTPHONE'),19,green)}
 {lead&&<g transform="translate(62 217)">{actor}</g>}
 <g transform={lead?"translate(854 305) scale(.84)":"translate(65 219)"}>
 {route?<>{R(10,30,285,240,soft)}{T(153,78,'After Stop',23,blue,'middle')}{['Files','Collects'].map((l,j)=>{
 const yes=j?![1,18].includes(s.id):![2,19].includes(s.id);
 return <g key={l}>{R(28,104+74*j,248,60,yes?green:'#dce2eb')}{T(152,143+74*j,(yes?'✓   ':'—   ')+l,24,yes?'white':ink,'middle')}</g>
 })}</>:<Art s={s} f={f} cue={cue} beat={beat} clicked={clicked}/>}</g>
 {s.steps.map((l,j)=><g key={j} transform={`translate(${j===active?(1-pop)*14:0} 0)`}>{R(387,231+96*j,380,80,j===active?soft:'#f4f7f9')}<circle cx="412" cy={271+j*96} r="15" fill={j===active?blue:green}/>{T(412,277+j*96,''+(j+1),16,'white','middle')}{T(439,278+96*j,l,Math.min(21,Math.floor(555/l.length)),ink)}</g>)}
 <rect x="387" y={231+96*active} width="380" height="80" rx="14" fill="none" stroke={blue} strokeWidth={2+3*(1-pop)}/>
 </>}
 {R(818,151,327,65)}{T(838,191,s.q,s.q.length>24?18:21)}
 {R(818,229,327,61,[8,15].includes(s.id)?red:blue)}{T(981,268,s.answer,s.answer.length>20?21:24,'white','middle')}
 {both?<>{P(813,348,true,.8)}{P(979,348,false,.8)}{T(895,530,'Kelly',19,green,'middle')}{T(1060,530,'Sam',19,blue,'middle')}</>:!lead&&<g transform="translate(850 302) scale(.83)">{actor}</g>}
 {logo&&<>{R(51,583,1094,68)}{T(600,627,scene.cues[0].text,Math.min(28,Math.floor(1820/scene.cues[0].text.length)),blue,'middle')}</>}</svg>
}
