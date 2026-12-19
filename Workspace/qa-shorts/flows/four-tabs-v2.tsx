import React from 'react';
import fs from 'node:fs';
import {renderToStaticMarkup} from 'react-dom/server';
import {Person} from '../src/clips/broadcast-events/Guide';
const ink='#192c4c',blue='#4055a1',green='#047863',red='#ca384b',soft='#edf2ff';
const logo='data:image/png;base64,'+fs.readFileSync('public/brand/360-plus.png').toString('base64');
const R=(x,y,w,h,c='white',r=14)=><rect x={x} y={y} width={w} height={h} fill={c} rx={r}/>;
const T=(x,y,s,z=21,c=ink,a='start')=><text x={x} y={y} fill={c} fontSize={z} textAnchor={a} fontWeight={700}>{s}</text>;
const P=(x,y,k,s=1)=><g transform={`translate(${x} ${y}) scale(${s})`}><Person kelly={k} f={k?62:80} beat={10}/></g>;
function Gate({old=false}){return <g>
{R(0,0,360,192,'#ace1ef')}<circle cx="301" cy="41" r="26" fill="#fff4ad"/>
<path d="M0 128Q50 32 159 115T360 67V176H0" fill="#54b69c"/>
{R(0,156,360,36,'#8096ad',0)}
{Array.from({length:15},(_,i)=><path key={i} d={`M${i*24+10} 92v71`} stroke="#33516b" strokeWidth="6"/>)}
<path d="M0 102H360M0 147H360M65 166V26H271V166" stroke={ink} strokeWidth="12" fill="none"/>
<g transform="rotate(13 85 27)">{R(76,17,164,60,'#ffc457',6)}{T(158,59,old?'WEST':'GATE  3',32,ink,'middle')}<circle cx="85" cy="27" r="5" fill={ink}/></g>
<path d="M232 103l14 15m-2-23 17 8" stroke="#fff" strokeWidth="5" strokeLinecap="round"/></g>}

const rail=['Start','Command','Audio','Device','Tracking','Video','Log','Collects','Files'];
const menu=['Audio Start (Record Only)','Audio Start (Stream Only)','Audio Start (Stream and Record)','Audio Stop','Boss Mode (Black) - Enable','Boss Mode - Enable','Camera - Toggle','Cancel SOS','Delete Files from Device','Get Last Known Position','Live Tracking - Start','Live Tracking - Stop','Log File Upload','Photo - Collect','Remote Wipe','Unregister','Vibrate','Video Start (Record Only)','Video Start (Stream Only)','Video Start (Stream and Record)','Video Stop'];
const base='../../Reports/Smartphone_Four_Tabs_Storyboard_v2';
const time=t=>Math.floor(t/60)+':'+String(t%60).padStart(2,'0');
let total=0;
const shots=fs.readFileSync('flows/four-tabs-v2.txt','utf8').trim().split(/\r?\n\r?\n/).map((entry,i)=>{
 const [head,...lines]=entry.split(/\r?\n/),note=lines.pop();
 const [name,ch,pg,art,q,answer,...steps]=head.split('|'),n=i+1,id=Number(name)||0,title=id?menu[id-1]:name;
 const start=total;total+=Math.ceil(lines.join(' ').split(' ').length/2.8+.55*lines.length)+(n===48?3:0);
 const tab=n===1?'Start':n===48?'Recap':n===46?'Collects':n===47?'Command':+ch<6?'Command':rail[ch];
 if(!title||steps.length!==3||!note||lines.length<2)throw Error(head);
 return {n,id,title,ch:+ch,pg,art,q,answer,steps,note,lines,tab,span:time(start)+' – '+time(total)};
});
const cmds=shots.filter(s=>s.id).sort((a,b)=>a.id-b.id);
if(cmds.length!==21||cmds.some((s,i)=>s.id!==i+1))throw Error('Menu mismatch');
const wave=(x,y,c)=><g>{Array.from({length:39},(_,j)=>{const h=6+66*Math.sin(j*.67)**4*Math.sin(j*.14)**2;return <rect key={j} x={x+6*j} y={y-h/2} width="4" height={h} rx="2" fill={c}/>})}</g>;
function Phone({x,label,dark=false,mode='360°'}){return <g>{R(x,14,110,238,ink,19)}{R(x+6,20,98,226,dark?'#070a10':soft,15)}{R(x+34,25,42,9,ink)}{!dark&&T(x+55,138,mode,mode.length>6?14:22,blue,'middle')}{T(x+55,282,label,18,ink,'middle')}</g>}
function Art({s}){
 const {art,id,n}=s;
 if(art==='history')return <>
 {R(5,5,303,290,soft)}{T(24,39,'Example timeline',20,blue)}
 <path d="M44 82V243" stroke="#b5c6e5" strokeWidth="5"/>
 {['Location','Command','Config'].map((name,j)=><g key={j} transform={`translate(44 ${83+j*77})`}>
 <circle r="23" fill={[green,blue,'#b05c17'][j]}/>
 <g stroke="white" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
 {j===0?<><path d="M0 14Q-20-12 0-12Q20-12 0 14Z"/><circle cy="-3" r="3"/></>:j===1?<path d="M-12-10L13 0 -12 10 -7 0Z M-7 0H12"/>:<path d="M-12-8H12M-12 0H12M-12 8H12M-7-11V-5M6-3V3M-2 5V11"/>}
 </g>{T(39,7,['8:10','8:12','8:15'][j],19,blue)}{T(106,7,name,20)}
 </g>)}</>;
 if(art==='phones')return <><Phone x={23} label="iOS" mode="Open app"/><Phone x={175} label="Android" mode="Background"/></>;
 if(art==='phone')return <><Phone x={97} label={id===17?'Ask Kelly':id===16?'Registration':'Display mode'} dark={id===5} mode={id===6?'••••':id===16?'Unlinked':'Vibrate'}/>{id===17&&[0,1,2].map(j=><path key={j} d={`M${80-10*j} 93q-18 30 0 66M${224+10*j} 93q18 30 0 66`} fill="none" stroke={green} strokeWidth="4"/>)}</>;
 if(art==='audio')return <>{R(15,38,277,144,ink)}{id===4?R(36,109,232,4,'#66e4be'):wave(38,110,'#66e4be')}{['LIVE','SAVE'].map((l,j)=>{let yes=j?id===1||id===3:id===2||id===3;return <g key={j}>{R(16+j*146,199,128,52,yes?green:'#e2e6ee')}{T(80+j*146,232,l,20,yes?'white':'#657083','middle')}</g>})}</>;
 if(art==='alert')return <><path d="M153 28L260 206H46Z" fill={id===15?red:'#e69c29'} stroke="white" strokeWidth="8"/>{T(153,170,'!',96,'white','middle')}{T(153,252,id===15?'Review only':'Check event ID',22,red,'middle')}</>;
 if(art==='map')return <>{R(17,29,274,215,'#d7efe3')}<path d="M18 162L289 71M77 29L132 244M166 29L237 244M21 227L288 146" stroke="white" strokeWidth="16"/><path d="M299 212Q138 185 241 20" stroke="#99d3f2" strokeWidth="18" fill="none"/>{id!==10&&<path d="M48 151L117 127L135 196L195 175" stroke={blue} strokeDasharray="7 4" strokeWidth="6" fill="none"/>}<path d="M195 176q-65-80 0-80q65 0 0 80" fill={red}/><circle cx="195" cy="130" r="10" fill="white"/>{T(150,278,id===10?'Last report • 6:25 AM':n===39?'Demo Project A':'Location updates',19,ink,'middle')}</>;
 if(n===26)return <>{R(5,32,296,224,soft)}{T(25,72,'Step 1',20,blue)}{R(20,92,266,57,'white',6)}{T(32,127,'Video Start (Stream Only)',18)}{R(156,171,128,52,blue,8)}{T(220,204,'Send',22,'white','middle')}<path d="M240 196l4 37 9-10 15 1Z" fill={ink} stroke="white" strokeWidth="2"/></>;
 if(n===40)return <>{R(17,44,272,211,soft)}{T(38,83,'Download',24,blue)}{T(38,126,'✓   SHA-256 Hashing',19,green)}{T(38,163,'✓   Encryption',19,green)}{R(36,183,231,45)}{T(48,212,'Zip Password',18)}</>;
 if(n===44)return <>{R(15,33,276,231,soft)}{T(33,74,'Gate.txt',25,blue)}{T(33,115,'No Location',19)}{T(33,153,'No Description',19)}{R(32,181,190,51,blue)}{T(49,214,'Edit Details',21,'white')}</>;
 if(art==='files')return <>{(n===45?['TXT','TXT']:n===16?['LOG','CSV']:['TXT','ZIP']).map((l,j)=><g key={j} transform={`translate(${28+144*j} 64)`}><path d="M0 0H65L102 37V139H0Z" fill={j?blue:green}/><path d="M65 0V37H102" fill="#bcd9fa"/>{T(51,93,l,28,'white','middle')}{T(51,174,n===16?(j?'Log export':'Phone log'):n===45?(j?'Phone':'Web'):n===15?'Local.'+l.toLowerCase():'Gate.'+l.toLowerCase(),18,ink,'middle')}{j===1&&n===41&&<circle cx="92" cy="130" r="17" fill="white" stroke="#276af1" strokeWidth="6" strokeDasharray="80 30"/>}</g>)}</>;
 if(art==='toolbar')return <>{R(10,50,286,174,soft)}<g transform="translate(23 130) scale(1.31)" stroke={ink} strokeWidth="2.4" fill="none" strokeLinecap="round">
<g opacity={n!==3?.28:1}><path d="M0-6H6L9-10H14L17-6H22V9H0Z"/><circle cx="11" r="5"/><rect x="37" y="-10" width="8" height="13" rx="4"/><path d="M33 0q8 16 16 0M41 7v4"/></g>
{n!==3?R(62,-9,18,18,red,2):<path d="M61-7H75V7H61ZM76-2l7-4V6l-7-4Z"/>}

<circle cx="102" r="8"/><path d="M102-12v24M90 0h24M93-10l18 20M126-8h11V8h-11ZM122-4v8M141-4v8M154-3q6-14 16 0l-1-6M170 3q-6 14-16 0l1 6"/>
{[187,194,201].map(x=><circle key={x} cx={x} r="1.4" fill={ink}/>)}</g>

{Array.from({length:7},(_,j)=><g key={j}>{T(38+j*38,187,''+(j+1),16,j===2?red:ink,'middle')}</g>)}{T(152,263,n===3?'3 • Video':'3 • Stop Video',21,blue,'middle')}</>;
 if(['gate','video','media'].includes(art))return <><g transform="translate(10 48) scale(.8)"><Gate old={n===38||n===36}/>{(n===35||id===20)&&<>{R(12,10,66,32,red)}{T(45,33,'Live',21,'white','middle')}</>}{(n===38||id===18||art==='media')&&<><circle cx="180" cy="96" r="32" fill={ink}/><path d="M171 76L199 96L171 116Z" fill="white"/></>}</g>{art==='media'?wave(35,248,blue):T(153,251,n===38?'Earlier video • 3:57 AM':id===14?'Single photo':'Gate 3',20,ink,'middle')}</>;
 if(art==='queue'||art==='log')return <>{[0,1,2].map((j)=><g key={j}>{R(17,43+73*j,273,60,j===1?'#fff1d4':soft)}<circle cx="46" cy={73+73*j} r="11" fill={n===47&&j<2?green:[green,'#d99317',blue][j]}/>{T(70,80+73*j,(n===30?['Server • 701','Push received','Requested • 701']:n===47?['Stop • 702','Start • 701','Review both IDs']:n===5?['Processed','Queued','Search by ID']:n===29?['StartOnlyAudio 0','ID 700','6:28:11 AM']:['Event rows','Review status','Export'])[j],18)}</g>)}</>;
 const labels=({2:['Manage','Devices','Kelly’s Smartphone'],6:['CSV','Excel','Date • Time'],31:['SMS','Incoming','Dec 18'],32:['Active','Archived','Clear'],33:['SMS • Active','SMS • Archived','Undo'],37:['Photo • 3:57 AM','Video • 3:57 AM','West Gate'],42:['Gate.txt','+ Field','Search: Field'],43:['TXT • < 1 KB','Date Added','Purge Date']})[n];
 return <>{R(16,26,276,240,soft)}{labels.map((l,j)=><g key={j}>{R(28,44+j*72,252,58,j===1?blue:'white',8)}{T(47,81+j*72,l,20,j===1?'white':ink)}</g>)}</>;
}

const pad=n=>String(n).padStart(2,'0');
function Frame({s}){
 const k=[4,7,9,11,12,13,17,20,21,22,35,38,39].includes(s.n),both=s.n===1||s.n===48;
 const cap=s.lines[0];
 const caption=cap;
 return <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675" fontFamily="Arial">
 {R(0,0,1200,675,'#fff8eb',0)}<circle cx="70" cy="500" r="200" fill="#dcf2e9"/><circle cx="1120" cy="140" r="220" fill="#fee7d3"/>
 {R(48,22,1104,62)}<image href={logo} x="69" y="41" width="120" height="24"/>
 {T(614,65,s.title,s.title.length>29?34:37,blue,'middle')}{T(1125,61,pad(s.n)+' / 48',19,green,'end')}
 {rail.map((n,j)=><g key={j}>{R(51+j*123,99,115,28,j<s.ch?green:j===s.ch?blue:'white')}{T(108+j*123,119,(j<s.ch?'✓ ':'')+(j===8?'Files + Stop':n),16,j<=s.ch?'white':ink,'middle')}</g>)}
 {R(51,150,742,403)}{T(80,195,s.tab.toUpperCase()+'    /    '+(s.id?'COMMAND '+pad(s.id)+' OF 21':'KELLY’S SMARTPHONE'),19,green)}
 <g transform="translate(65 219)"><Art s={s}/></g>
 {s.steps.map((l,j)=><g key={j}>{R(387,231+96*j,380,80,j===1?soft:'#f4f7f9')}<circle cx="412" cy={271+j*96} r="15" fill={j===1?blue:green}/>{T(412,277+j*96,''+(j+1),16,'white','middle')}{T(439,278+96*j,l,Math.min(21,Math.floor(555/l.length)),ink)}</g>)}
 {R(818,165,327,88)}{T(838,218,s.q,s.q.length>24?18:21)}
 {R(818,278,327,75,[8,15].includes(s.id)?red:blue)}{T(981,325,s.answer,s.answer.length>20?21:24,'white','middle')}
 {both?<>{P(813,371,true,.8)}{P(979,371,false,.8)}{T(895,548,'Kelly',19,green,'middle')}{T(1060,548,'Sam',19,blue,'middle')}</>:<>{P(821,375,k,.9)}{T(1010,458,k?'Kelly':'Sam',27)}{T(1010,490,k?'Field':'Operator',18,green)}</>}
 {R(51,583,1094,68)}{T(600,627,caption,Math.min(28,Math.floor(1820/caption.length)),blue,'middle')}</svg>
}
const frames=shots.map(s=>renderToStaticMarkup(<Frame s={s}/>));
const intro='48 scenes · 21 commands · '+time(total)+' estimated · English narration and captions · Ava +10% · 1920 × 1080 · 30 fps';
const spec=['# A live check at Gate 3 | Smartphone four tabs v2',intro,'Source — Guides/Smartphone_4_Tabs.pdf pp. 1–44. Device history examples in scene 28 follow Vu’s clarification, including configuration updates. Recreated teaching diagrams with demo data. No live operations. Kelly and Sam follow video 701, then stop 702. Audio 700 and the earlier West Gate clip are separate examples. The numbered command index preserves the sample phone’s menu order. Availability depends on the phone, workspace and permissions.','Device Move v6 layout, PlusLogo, one-line 48 px captions, WordBoundary highlights. Use the existing SOS per-sentence pipeline after approval. Show a visible change on every cue. Hold the last frame for three seconds. The nine progress labels are chapters. Reference cards are outside the product interface. For shots 27–45 retain the video indicator in the main timeline, pause it during explanatory cutaways.','## Command index',cmds.map(s=>s.id+'. '+s.title+' → scene '+s.n).join('\n'),...shots.map(s=>'## '+s.n+'. '+s.title+' | '+s.span+' | '+s.tab+' | PDF '+s.pg+'\n\n'+s.q+' '+s.answer+'\n\n'+s.steps.join(' → ')+'\n\n'+s.note+'\n\n'+s.lines.map((l,j)=>(j+1)+'. '+l).join('\n'))];
fs.writeFileSync('flows/smartphone-four-tabs-v2.md',spec.join('\n\n')+'\n');
fs.writeFileSync('flows/four-tabs-v2.en.json',JSON.stringify({voice:'en-US-AvaMultilingualNeural',rate:'+10%',scenes:shots.map(s=>({id:'shot-'+pad(s.n),title:s.title,pre:s.n===1?.5:.3,post:s.n===48?3:.5,cues:s.lines.map(text=>({text}))}))},null,2)+'\n');
const link=s=>'<a href="#s'+s.n+'">'+pad(s.id||s.n)+'　'+s.title+'</a>';
const page=`<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Smartphone • Four tabs • Storyboard v2</title>
<style>*{box-sizing:border-box}body{margin:auto;background:#e9eff5;color:#192c4c;font:17px/1.55 Arial;max-width:1120px}article,header{margin:22px 2%;padding:3%;background:white;border-radius:23px}article>svg{width:100%;height:auto;display:block}nav{background:#192c4c;position:sticky;top:0;padding:12px;display:flex;gap:2%;justify-content:center;flex-wrap:wrap;z-index:2}nav a{color:white}article,section{scroll-margin-top:95px}a{color:#3754a3;font-weight:bold;text-decoration:none}a:hover{text-decoration:underline}small{color:#06755e;font-weight:bold}h1,h2{line-height:1.17;margin:12px 0 20px}.links{display:grid;grid-template-columns:repeat(auto-fit,minmax(285px,1fr));gap:7px;font-size:15px}.links a{background:#edf2ff;padding:9px;border-radius:8px}aside{border-left:4px solid #00816a;background:#eaf8f3;padding:16px;margin:16px 0}footer{display:flex;justify-content:space-between}ol{padding-left:24px}li{margin-bottom:4px}@media print{nav,footer{display:none}article{break-before:page;margin:0;padding:0}body{font-size:11pt;background:white}article>svg{max-height:48vh}}</style>
<nav><a href="#top">Tổng quan</a><a href="#commands">21 lệnh</a><a href="#s2">Command</a><a href="#s28">Log</a><a href="#s35">Collects</a><a href="#s41">Files</a><a href="#s46">Stop Video</a></nav>
<header id="top"><small>360° PLUS　 /　 SMARTPHONE　 /　 STORYBOARD V2</small><h1>A live check at Gate 3</h1><b>${intro}</b><p>Kelly phát hiện biển báo bị lỏng. Sam cần xem trực tiếp, đối chiếu phản hồi của điện thoại và kiểm tra phiên đã dừng. Các ví dụ phụ dùng dữ liệu minh họa. Mỗi cảnh có một hình chính, chỉ dẫn chuyển động tiếng Việt và lời đọc tiếng Anh.</p><p>Thời lượng ước tính. Số cạnh tên lệnh là thứ tự trong menu mẫu của PDF. Các máy khác có thể hiển thị danh sách khác tùy thiết bị, quyền và workspace.</p><section id="commands"><h2>21 lệnh theo thứ tự trong PDF</h2><div class="links">${cmds.map(link).join('')}</div></section><h2>Tra cứu từng thao tác</h2><div class="links">${shots.filter(s=>!s.id).map(link).join('')}</div></header>
${shots.map((s,j)=>'<article id="s'+s.n+'"><small>SCENE '+pad(s.n)+' / 48　 ·　 '+s.span+'　 ·　 '+s.tab+'　 ·　 PDF '+s.pg+'</small><h2>'+s.title+'</h2>'+frames[j]+'<aside>'+s.note+'</aside><b>Ava · English narration</b><ol lang="en">'+s.lines.map(l=>'<li>'+l+'</li>').join('')+'</ol><footer><a href="#s'+Math.max(1,s.n-1)+'">← Trước</a><a href="#commands">21 lệnh</a><a href="#'+(s.n===48?'top':'s'+(s.n+1))+'">'+(s.n===48?'Về đầu':'Tiếp →')+'</a></footer></article>').join('')}</html>`;
fs.writeFileSync(base+'.html',page);
console.log(intro,shots.flatMap(s=>s.lines).length);
const sharp=require('sharp');
async function grid(indices,cols,w,path){
 const h=Math.ceil(indices.length/cols)*695;
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+Math.round(w*h/(cols*1220))+'" viewBox="0 0 '+cols*1220+' '+h+'"><rect width="100%" height="100%" fill="#cdd6e4"/>'+indices.map((v,i)=>'<g transform="translate('+(10+i%cols*1220)+' '+(10+Math.floor(i/cols)*695)+')">'+frames[v-1]+'</g>').join('')+'</svg>';
 await sharp(Buffer.from(svg)).png().toFile(path+'.png');
}
(async()=>{await grid([1,8,15,22,28,35,41,46,47],3,1650,base);await grid([28],1,1440,base+'_Log');await grid(cmds.map(s=>s.n),3,2100,base+'_Commands');for(let j=0;j<4;j++)await grid(shots.slice(j*12,j*12+12).map(s=>s.n),3,1320,'out/four-v2-'+j)})();

