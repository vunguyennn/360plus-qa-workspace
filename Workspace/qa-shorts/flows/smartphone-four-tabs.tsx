import React from 'react';
import fs from 'node:fs';
import {renderToStaticMarkup} from 'react-dom/server';
import {Person} from '../src/clips/broadcast-events/Guide';
const scenes=[
['Meet the team','1–2, 23','Can you see the gate?','goal','Connect Kelly’s phone to the gate and Sam’s laptop with three signal dots. Follow Sam through Manage › Devices to Kelly’s Smartphone. Point to Step 1 and then the shortcuts above the tabs.',
'Kelly needs to show Sam a loose sign at the gate.',
'Can he see it live in 360° Plus?',
'Under Manage, open Devices and select Kelly’s Smartphone.',
'Use Command to choose an action, or check the shortcuts above the tabs.'],
['Check the phone','24','Is the app open?','handoff','Cut away to two phones. Kelly brings the iPhone app forward. Hold amber until she does. Show Android separately as a possibility. Return to the same iPhone for the demonstration.',
'First, check that Kelly has the app open on her iPhone.',
'If it’s in the background, the command stays queued.',
'On Android, the app can process commands in the background.',
'That can still take time.'],
['Choose a video mode','3, 25–28, 41–44','Live or playback?','step','Scroll the four menu groups in order. Pause on the three video modes. Select Stream Only, close the menu, then click Send once. Fade Send to gray.',
'Sam only needs a live view.',
'For playback alone, choose Record Only.',
'To watch now and save a copy, choose Stream and Record.',
'For this check, select Video Start, Stream Only.',
'Click Send once.'],
['Follow the request','4, 30–32, 38','Should I send it again?','locate','Dim icons one through six. Spin a pink ring on the video camera. Change the same row from amber to green and clear Step 1 before the ring ends. Then reveal the red square. Briefly reopen the menu with Video Start disabled and Video Stop available.',
'Watch the video camera while the request is queued.',
'In Command Queue, the same row turns green when it’s processed.',
'The ring can still be spinning, so don’t send it again.',
'Wait for the red square to replace the camera.',
'The video start options are now disabled.'],
['Match the ID in Log','6–8, 33','Which rows belong together?','locate','Carry demo ID 701 from Queue. Trace bottom to top past a dim Ping row. Connect Requested and Server with a blue line. Pause on the matching digits.',
'Open Log and read from the oldest entry upward.',
'Find the request ID from Command Queue.',
'A push notification entry shows that the phone picked up the request.',
'Match the same ID on the server entry.',
'Now check the picture.'],
['Wait for the picture','9–12, 34','Can Sam see it now?','result','Show the Live tile above older captures. Hold black for a beat, then reveal the gate. Swing the sign by its remaining bolt. Sam nods only after he sees the sign move.',
'Open Collects and look for the Live badge.',
'The picture can take a moment to appear.',
'There it is! The sign is swinging from one bolt.',
'Now Sam can see what Kelly meant.'],
['Check earlier uploads','13–15, 35','Did the stream create these?','locate','Keep the square visible as Files loads. Resolve gray rows into two cards and two matching rows. Line up 3:57 AM against the 6:42 AM session. Keep the ZIP progress indicator.',
'Open Files while the video is still running.',
'These two cards and the rows below show the same two uploads.',
'Check Date Added.','Both files arrived well before this stream began.',
'The red square is still there.'],
['Stop the video','29–30, 36','Which control stops video?','step','Return to Collects. Contrast position four with position three. Hold the Stop Video tooltip before one centered click. Keep the picture through the click. Fade controls and rotate the ring around the square until the camera returns.',
'Back in Collects, the crosshair controls location tracking.',
'Move one place left and hover over the red square.',
'When the tooltip says Stop Video, click once.',
'Wait for the camera icon to return.'],
['Verify both commands','37, 39–40','Did it stop?','recap','Show “Stream has been stopped.” Refresh to remove Live. Return to Command Queue with the newer row above the older one. End once with PlusLogo, six beats (Send, Queue, Log, Collects, Files, Stop), confetti and a three-second hold.',
'Collects confirms that the stream has stopped.',
'Back in Command Queue, look for two processed commands.',
'Video Start and Video Stop each have their own ID.',
'A play button alone doesn’t confirm a saved recording.',
'For live video and playback, choose Stream and Record.']
];
const rail=['Team','Phone','Mode','Queue','Log','Collects','Files','Stop','Verify'];
const ink='#192c4c',blue='#4055a1',green='#047863',red='#ca384b',soft='#edf2ff';
const logo='data:image/png;base64,'+fs.readFileSync('public/brand/360-plus.png').toString('base64');
const R=(x,y,w,h,c='white',r=14)=><rect x={x} y={y} width={w} height={h} fill={c} rx={r}/>;
const T=(x,y,s,z=21,c=ink,a='start')=><text x={x} y={y} fill={c} fontSize={z} textAnchor={a} fontWeight={700}>{s}</text>;
const P=(x,y,k,s=1)=><g transform={`translate(${x} ${y}) scale(${s})`}><Person kelly={k} f={k?62:80} beat={10}/></g>;
function Gate(){return <g>
{R(0,0,360,192,'#ace1ef')}<circle cx="301" cy="41" r="26" fill="#fff4ad"/>
<path d="M0 128Q50 32 159 115T360 67V176H0" fill="#54b69c"/>
{R(0,156,360,36,'#8096ad',0)}
{Array.from({length:15},(_,i)=><path key={i} d={`M${i*24+10} 92v71`} stroke="#33516b" strokeWidth="6"/>)}
<path d="M0 102H360M0 147H360M65 166V26H271V166" stroke={ink} strokeWidth="12" fill="none"/>
<g transform="rotate(13 85 27)">{R(76,17,164,60,'#ffc457',6)}{T(158,59,'GATE  3',32,ink,'middle')}<circle cx="85" cy="27" r="5" fill={ink}/></g>
<path d="M232 103l14 15m-2-23 17 8" stroke="#fff" strokeWidth="5" strokeLinecap="round"/></g>}
function Board({i}){
const tab=i<4||i===8?1:i===4?3:i===6?5:4;
const rows=(data)=>data.map(([a,b,c],j)=><g key={j}>{R(102,278+j*53,664,47,j%2?'#f7f9fd':soft,6)}{T(116,308+j*53,a,18,blue)}{T(235,308+j*53,b,18)}{T(751,308+j*53,c,18,green,'end')}</g>);
return <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675" fontFamily="Arial">
{R(0,0,1200,675,'#fff8ec',0)}<circle cx="1135" cy="330" r="195" fill="#fee9d6"/><circle cx="65" cy="485" r="178" fill="#e2f2ea"/>
{R(238,22,724,62)}{T(600,66,scenes[i][0],38,blue,'middle')}
{rail.map((n,j)=><g key={j}>{R(51+j*123,99,115,28,j<i?green:j===i?blue:'white')}{T(108+j*123,119,(j<i?'✓ ':j+1+' ')+n,16,j<=i?'white':ink,'middle')}</g>)}
{R(51,150,742,403)}
{i===0?<>{P(68,243,true,.93)}{P(589,243,false,.93)}<g transform="translate(269 230) scale(.85)"><Gate/></g>{T(165,462,'Kelly  /  Field',22,green,'middle')}{T(682,462,'Sam  /  Web',22,blue,'middle')}{T(422,204,'One loose sign',25,ink,'middle')}{T(422,515,'Manage   ›   Devices   ›   Kelly’s Smartphone',22,blue,'middle')}</>:i===1?<>{['iPhone','Android'].map((v,j)=><g key={j} transform={`translate(${92+345*j} 185)`}>{R(0,0,150,325,ink,24)}{R(7,8,136,309,j?'#d8f6e9':soft,19)}{R(47,14,56,10,ink)}{T(75,78,v,24,ink,'middle')}<image href={logo} x="15" y="135" width="120" height="24"/>{T(75,255,j?'Background':'Open app',18,blue,'middle')}{T(164,133,j?'May process':'Queued',21,j?green:'#9c6200')}{T(164,170,j?'while in the':'until the app',19)}{T(164,198,j?'background':'is open',19)}</g>)}</>:<>
<image href={logo} x="75" y="164" width="120" height="24"/>{T(211,183,'Devices   ›   Kelly’s Smartphone',16)}
<g transform="translate(547 176)" stroke={ink} strokeWidth="2.4" fill="none" strokeLinejoin="round" strokeLinecap="round" opacity={i===3?.55:1}>
<g opacity={i>=4&&i<=7?.28:1}><path d="M0-6H6L9-10H14L17-6H22V9H0Z"/><circle cx="11" r="5"/><rect x="37" y="-10" width="8" height="13" rx="4"/><path d="M33 0q8 16 16 0M41 7v4"/></g>
{i>=4&&i<=7?R(62,-9,18,18,red,2):<path d="M61-7H75V7H61ZM76-2l7-4V6l-7-4Z"/>}
{i===3&&<circle cx="71" r="15" stroke={red} strokeDasharray="72 28"/>}
<circle cx="102" r="8"/><path d="M102-12v24M90 0h24M93-10l18 20M126-8h11V8h-11ZM122-4v8M141-4v8M154-3q6-14 16 0l-1-6M170 3q-6 14-16 0l1 6"/>
{[187,194,201].map(x=><circle key={x} cx={x} r="1.4" fill={ink}/>)}</g>
{['Overview','Command','Config','Log','Collects','Files'].map((s,j)=><g key={s}>{T(90+j*113,226,s,18,j===tab?blue:'#788397')}{j===tab&&R(88+j*113,233,95,4,blue)}</g>)}
{i===2?<>{T(105,275,'Step 1',19)}{['Video Start (Record Only)','Video Start (Stream Only)','Video Start (Stream and Record)','Video Stop'].map((s,j)=><g key={j}>{R(105,290+j*48,520,46,j===1?blue:soft,5)}{T(121,320+j*48,s,21,j===1?'white':j===3?'#8792a6':ink)}</g>)}{R(647,338,112,46,'#235be1',7)}{T(703,369,'Send',22,'white','middle')}</>:i===4?<>{T(116,266,'Time',16)}{T(235,266,'Description',16)}{rows([['6:42:15','Server - Start Video (Stream Only)','ID 701'],['6:42:11','Ping',''],['6:42:09','Message picked up from Push Notification',''],['6:42:08','Requested   ·   StartOnlyVideo 0','ID 701']])}<path d="M691 316h-9v135h9" fill="none" stroke={blue} strokeWidth="3"/></>:i===6?<>{['TXT','ZIP'].map((v,j)=><g key={v}>{R(106+j*326,261,311,103,soft)}{T(131+j*326,306,v,28,blue)}{T(131+j*326,340,'Uploaded Today',18)}</g>)}{T(116,400,'File Name',17)}{T(235,400,'Type',17)}{T(751,400,'Date Added',17,ink,'end')}<g transform="translate(0 139)">{rows([['Gate.txt','TXT','3:57 AM'],['Gate.zip','ZIP','3:57 AM']])}</g></>:i===5||i===7?<>{i===7&&<>{R(554,245,131,34,ink,6)}{T(619,268,'Stop Video',17,'white','middle')}</>}{T(98,273,'Collects',21)}<g transform="translate(99 287) scale(1.21)"><Gate/>{R(9,8,54,23,red,5)}{T(36,25,'Live',16,'white','middle')}</g>{T(560,329,'December 18',20)}{R(560,349,191,93,ink,8)}{Array.from({length:37},(_,j)=>{const h=6+49*Math.sin(j*.71)**4;return <rect key={j} x={565+j*5} y={396-h/2} width="3" height={h} fill="white"/>})}{T(561,473,'3:28 AM',17)}</>:<>{T(107,266,'Command Queue',21)}{rows([...(i===8?[['6:42:56','Video Stop','Processed  ·  702']]:[]),['6:42:08','Video Start (Stream Only)','Processed  ·  701']])}{R(103,421,662,93,'#e0f6ee')}{T(434,479,i===8?'701   Start      →      702   Stop':'Queued     →     Processed',29,green,'middle')}</>}
</>}
{R(818,165,327,102)}{T(838,197,'0'+(i+1)+'   /   '+rail[i].toUpperCase(),16,green)}{T(838,239,scenes[i][2],i===4?18:20)}
{R(818,283,327,75,blue)}{T(981,329,['One phone, four tabs','iOS   /   Android','Stream Only','Wait for the square','Request ID  701','Live   →   Picture','3:57 AM   <   6:42 AM','3  Video    ·    4  Tracking','Two different IDs'][i],23,'white','middle')}
{i===0? <g>{T(840,431,'Command   →   Log',24)}{T(840,489,'Collects   →   Files',24)}</g>:P(820,380,i===1||i===5,.86)}{i!==0&&T(1005,476,i===1||i===5?'Kelly':'Sam',26)}{i!==0&&T(1005,505,i===1||i===5?'Field':'Operator',18,green)}
{R(51,585,1094,65)}{T(598,628,scenes[i][[5,5,9,6,6,7,7,7,6][i]],28,blue,'middle')}</svg>}
let t=0;
const time=n=>Math.floor(n/60)+':'+String(n%60).padStart(2,'0');
const script={voice:'en-US-AvaMultilingualNeural',rate:'+10%',scenes:[]};
const md=['# Smartphone four tabs | A live check at Gate 3','Flow ID smartphone-four-tabs · 1920×1080 · 30 fps · Ava +10% · English · draft 1','Goal — Follow a single video request across Command, Log, Collects and Files, then verify the stop independently. Kelly is in the field and Sam operates the web console. Source — Guides/Smartphone_4_Tabs.pdf. Page numbers below refer to this guide. Demo identifiers and artwork only.','Device Move v6 layout with PlusLogo. Use the SOS voice pipeline after approval. Bind each sentence to one visible beat via tw and highlight one word at a time at 48 px. Keep the web frame fixed, with full navigation in wide shots and crops for reading. Use VoiceTrack with ducking, a click at each actual press and a chime at the close. Timings are estimates.'];
const frames=[];
const body=scenes.map(([title,pages,question,type,action,...lines],i)=>{
 const start=time(t);t+=Math.ceil(lines.join(' ').split(' ').length/2.65+lines.length*.45+(i===8?3:0));
 const span=start+' – '+time(t);
 script.scenes.push({id:rail[i].toLowerCase(),title,pre:i?0.3:0.5,post:i===8?3:0.5,cues:lines.map(text=>({text}))});
 md.push('## '+(i+1)+'. '+title+' | '+span+' | '+type+' | pp. '+pages+'\n\n'+question+' '+action+'\n\n'+lines.map((s,j)=>(j+1)+'. '+s).join('\n'));
 const f=renderToStaticMarkup(<Board i={i}/>);frames.push(f);
 return '<article id="s'+i+'"><small>0'+(i+1)+' / 09　 ·　 '+span+'　 ·　 PDF '+pages+'</small><h2>'+title+'</h2>'+f+'<aside>'+action+'</aside><ol>'+lines.map(s=>'<li>'+s+'</li>').join('')+'</ol><a href="#top">↑ All scenes</a></article>';
}).join('');
const menu=['Audio Start (Record Only)','Audio Start (Stream Only)','Audio Start (Stream and Record)','Audio Stop','Boss Mode (Black) - Enable','Boss Mode - Enable','Camera - Toggle','Cancel SOS','Delete Files from Device','Get Last Known Position','Live Tracking - Start','Live Tracking - Stop','Log File Upload','Photo - Collect','Remote Wipe','Unregister','Vibrate','Video Start (Record Only)','Video Start (Stream Only)','Video Start (Stream and Record)','Video Stop'];
md.push('## Menu reference for scene 3 · PDF 25–28, 41–44','Show in the scroll only. Availability varies by phone and permissions. Do not activate other commands. Position six on the toolbar has no verified tooltip. Leave it unlabeled. During video, dim Audio Start, Audio Stop, Photo - Collect and all Video Start entries. Keep Camera - Toggle and Log File Upload enabled. The audio example on page 38 belongs to a separate request.',menu.map((s,j)=>(j+1)+'. '+s).join('\n'));
fs.writeFileSync('flows/smartphone-four-tabs.md',md.join('\n\n')+'\n');
fs.mkdirSync('src/clips/smartphone-four-tabs',{recursive:true});
fs.writeFileSync('src/clips/smartphone-four-tabs/script.en.json',JSON.stringify(script,null,2)+'\n');
const base='../../Reports/Smartphone_Four_Tabs_Storyboard_v1';
fs.writeFileSync(base+'.html','<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Gate 3 | Smartphone four tabs</title><style>body{background:#eaf0f6;color:#192c4c;font:18px/1.5 Arial;margin:auto;max-width:1120px}article,header{background:white;border-radius:22px;padding:3%;margin:22px}article>svg{width:100%;height:auto}small,a{color:#08745e;font-weight:bold}h1,h2{margin:.4em 0}aside{background:#edf2ff;padding:16px;border-left:5px solid #4055a1}nav{display:flex;gap:16px;flex-wrap:wrap}a{text-decoration:none}a:hover{text-decoration:underline}@media print{article{break-before:page;font-size:14px}a{display:none}}</style><header id="top"><small>360° PLUS　 /　 SMARTPHONE　 /　 STORYBOARD 01</small><h1>A live check at Gate 3</h1>9 scenes · About '+time(t)+' · Ava · English · 16:9<p>Kelly spots a loose sign. Follow Sam across four tabs to see it live and verify the stream has stopped. These drawings use sample data. Each frame is followed by motion notes and narration.</p><nav>'+rail.map((n,j)=>'<a href="#s'+j+'">'+(j+1)+' '+n+'</a>').join('')+'</nav></header>'+body+'</html>');
console.log(time(t),script.scenes.flatMap(s=>s.cues).length);
require('sharp')(Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="1500" height="855" viewBox="0 0 3660 2085"><rect width="3660" height="2085" fill="#cdd6e4"/>'+frames.map((f,i)=>'<g transform="translate('+(10+i%3*1220)+' '+(10+Math.floor(i/3)*695)+')">'+f+'</g>').join('')+'</svg>')).png().toFile(base+'.png');
