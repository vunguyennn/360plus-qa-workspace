import {Act} from '../four-tabs-v4/Act';
import timing from './timing.json';
import {snap} from '../../anim';
import React from 'react';
import script from './script.en.json';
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
function Toolbar({active,stop=false,dim=false}:{active:number;stop?:boolean;dim?:boolean}){
 const icons=[
 <><path d="M2 7Q2 5 4 5H8L10 3H15L17 5H20Q22 5 22 7V19Q22 21 20 21H4Q2 21 2 19Z"/><circle cx="12" cy="13" r="4.5" fill="none" stroke="white" strokeWidth="1.8"/></>,
 <><rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18V22" stroke="currentColor" strokeWidth="2" fill="none"/></>,
 stop?<rect x="4" y="4" width="16" height="16" rx="2" fill={red}/>:<path d="M2 6H15V18H2ZM16 10L21 6V18L16 14Z"/>,
 <g stroke="currentColor" strokeWidth="1.9" fill="none"><circle cx="12" cy="12" r="8"/><path d="M12 1V4M12 20V23M1 12H4M20 12H23M2 2L22 22" strokeLinecap="round"/></g>,
 <g stroke="currentColor" strokeWidth="1.9" fill="none"><rect x="8" y="4" width="8" height="16" rx="1"/><path d="M5 7V17M19 7V17M2 9V15M22 9V15"/></g>,
 <><path d="M2 7Q2 5 4 5H8L10 3H15L17 5H20Q22 5 22 7V19Q22 21 20 21H4Q2 21 2 19Z"/><path fill="white" d="M5 13L9 9V12H15V9L19 13L15 17V14H9V17Z"/></>,
 <>{[6,12,18].map(y=><circle key={y} cx="12" cy={y} r="1.9"/>)}</>
 ];
 return <>{R(0,0,308,47,'#f4f5f9',4)}{icons.map((icon,j)=><g key={j} transform={`translate(${22+44*j} 23)`} color="#202126" fill="currentColor" opacity={dim&&j<2?.3:1}>
 {active===j&&<rect x="-19" y="-19" width="38" height="38" rx="7" fill="#e4ebff" stroke={blue} strokeWidth="1.8"/>}
 <g transform="translate(-12 -12)">{icon}</g></g>)}</>
}

const tips=[
'Loose bolt|Watch the swing|Kelly’s Smartphone|One device',
'Choose a command|Take Photo|Hear the rattle|Watch the sign',
'Audio or video|Record Only|Files only|Stream Only|Collects only|Both uploads|Audio Stop|Video • Stream Only',
'Send once|Icon 3|Pending|Command Queue|New entry|Request 701|Follow the ID',
'Queued|Open the iPhone app|Android • Background|Processed|Toolbar may lag|Stop Video',
'Same device|First three icons|Two controls dim|Stop Video|Icons 4 through 7|Switch or vibrate|Confirm with Kelly',
'Location|One timestamp|Repeated updates|End updates|Icon 4 • Tracking',
'Check permissions|Two screen options|Check the SOS event',
'Diagnostics|Selected files|Disconnect|Permanent removal|Confirm the scope',
'Hover first|Stop Video|Wait for the camera|Request 702|Two commands',
'Kelly’s phone|Activity timeline|Location|Configuration|Command sent|Read in time order',
'One request|Time and event|Phone receives push|Request 701|Follow the sequence',
'Location update|Archive|History preserved|Restore',
'Captured media|Photo|Video|Audio|Match the time',
'Earlier in the session|Live|SOS example|Emergency content|Routine check',
'Another viewer|Share Live Link|Live restrictions|Stream ended|If permitted',
'Share Live Link|Recipients|Alex • Maintenance|Include Map',
'Recipient|Forwarded link|Anyone with the link|Require a PIN|30 hours • Example|Preview|Alex’s view',
'Device uploads|Two earlier uploads|Before the stream|No new file|Files only|Both tabs',
'Diagnostic file|Verify details|Uploading|Complete|Optional fields',
'Local copy|Edit Details|Evidence locked|Web copy|Phone copy',
'Command|Log|Collects|Files'
].map(s=>s.split('|'));
const mint='#dcf5ed',gray='#f3f6fa',muted='#59708b',amber='#ffefc9';
const center=(x:number,y:number,t:string,z=21,c=ink)=>T(x,y,t,z,c,'middle');
const badge=(x:number,y:number,w:number,t:string,c=green,z=18)=><g>{R(x,y,w,36,c,9)}{center(x+w/2,y+24,t,z,'white')}</g>;
const ring=(x:number,y:number,f:number,r=24)=><circle cx={x} cy={y} r={r} fill="none" stroke="#2e65ef" strokeWidth="4" strokeDasharray={r*4+' '+r*3} transform={'rotate('+f*7+' '+x+' '+y+')'}/>;
function MapView({p}:{p:number}){
 const x=122+388*p,y=119-60*p;
 return <g>{R(0,0,640,176,'#e3ead8')}
 <path d="M0 80H640M150 0L220 176M418 0L466 176M30 165L580 0" stroke="white" strokeWidth="16"/>
 <path d="M0 15Q290 30 320 87T640 145" stroke="#a4d7f0" strokeWidth="24" fill="none"/>
 <path d={'M122 119L'+x+' '+y} stroke={blue} strokeWidth="6" strokeDasharray="10 5"/>
 <g transform={'translate('+x+' '+y+')'}><path d="M0 0 Q-38 -44 0 -44 Q38 -44 0 0" fill={red}/><circle cy="-27" r="7" fill="white"/></g>
 {T(513,37,'Gate 3',21)}{T(29,150,'West path',17,muted)}</g>
}
type View={i:number;f:number;cue:number;beat:number;clicked:boolean};
export function Frame({i,f,cue:c,beat,clicked}:View){
 const scene=script.scenes[i],tab=rail.indexOf(scene.meta.tab),tip=tips[i][c];
 const at=(k:number,w:string)=>timing.scenes[i].cues[k].words.find(a=>a.w.toLowerCase().replace(/[^a-z]/g,'')===w)!.s;
 const rise=snap(beat,14);
 const mode=[-1,0,0,1,1,2,-1,1][c];
 const flip=i===5&&c===5&&f>=at(5,'vibrate');
 const actor=i===0&&!c?14:i===1?[0,14,2,19][c]:i===2?[0,1,0,2,0,3,4,19][c]:
 i===4&&c===1?0:i===5?(c<2?0:c===5&&!flip?7:c>=5?17:19):i===6?[0,10,11,12,0][c]:
 i===7?[0,f<at(1,'black')?6:5,8][c]:i===8?[13,9,16,15,15][c]:i===9?21:i===13?[0,14,0,2,0][c]:i===14&&c<2?19:0;
 const n=i===4&&c===1?4:tab===1?28:i===19?41:i===20&&c===1?44:0;
 const heading=(s:string)=>T(84,193,s,19,green);
 const row=(y:number,a:string,b:string,on:boolean,h=62)=><g>{R(80,y,682,h,on?mint:gray,10)}
 {on&&R(80,y,6,h,green,3)}{T(100,y+h/2+7,a,21,on?green:ink)}{T(740,y+h/2+7,b,19,on?green:muted,'end')}</g>;
 const gate=(x:number,y:number,k:number,live=true)=><g transform={'translate('+x+' '+y+') scale('+k+')'}><Gate f={live?f:0}/></g>;
 const body=()=>{
 if(i===0)return <>{heading('MANAGE    /    DEVICES    /    KELLY’S SMARTPHONE')}
 {gate(80,232,.9,false)}{gate(438,232,.9)}
 {center(242,439,'Photo  •  Loose bolt',21)}{center(600,439,'Video  •  Movement',21)}
 <circle cx="157" cy="256" r={19+3*Math.sin(f/6)} stroke={red} strokeWidth="4" fill="none"/>
 {c<2?badge(247,471,350,'Gate 3    /    Maintenance check'):['Manage','Devices','Kelly’s Smartphone'].map((s,j)=><g key={j} opacity={c>2||f>=at(2,['manage','devices','kellys'][j])?1:.4}>{badge(83+211*j,473,j===2?250:187,s,j===2?green:blue)}</g>)}</>;
 if(i===1)return <>{heading('COMMAND    /    CHOOSE WHAT YOU NEED')}
 <g transform="translate(87 219) scale(1.44)"><Toolbar active={c-1}/></g>
 {['Photo - Collect','Audio Start','Video Start'].map((s,j)=><g key={j}>{R(88,318+j*69,260,57,c===j+1?green:soft)}{T(108,354+j*69,s,21,c===j+1?'white':ink)}</g>)}
 {c===2?<>{R(377,318,381,193,ink)}{wave(451,416,'#72e1cc',f)}</>:gate(382,318,1,c===3)}</>;
 if(i===2&&c===0)return <>{heading('TOOLBAR    /    AUDIO AND VIDEO')}
 {['Audio','Video'].map((s,j)=><g key={j} opacity={j===Number(f>=at(0,'video'))?1:.66}>
 <g transform={'translate('+(79+j*346)+' 223) scale(1.08)'}><Toolbar active={j+1}/></g>
 {['Stream Only','Stream and Record','Record Only'].map((m,k)=><g key={k}>{R(80+j*346,293+k*70,334,64,gray,6)}{T(92+j*346,333+k*70,'Start '+s+' ('+m+')',18)}</g>)}</g>)}</>;
 if(i===2)return <>{heading('AUDIO START    /    VIDEO START')}
 {['After stopping','Files','Collects'].map((s,j)=><g key={j}>{T([97,463,617][j],244,s,22,blue)}</g>)}
 {['Record Only','Stream Only','Stream and Record'].map((s,j)=><g key={j}>
 {R(80,260+72*j,681,63,mode===j?mint:gray)}{T(98,301+72*j,s,22)}
 {[j!==1,j!==0].map((yes,k)=><g key={k} transform={'translate('+(mode===j?(rise-1)*44:0)+' 0)'}>{center(489+k*170,301+72*j,yes?k?'✓ Collect':'✓ File':'—',21,yes?green:muted)}</g>)}</g>)}
 {badge(84,489,675,['Choose one mode','Record on the phone','After Stop → File','Watch or listen live','After Stop → Collect','After Stop → File + Collect','Audio Stop → End audio','Video Start (Stream Only)'][c],blue)}</>;
 if([3,4,9].includes(i)){
 const stop=i===9,sent=i===3?clicked:true,done=i===9?clicked&&f>=at(2,'return'):false;
 const greenRow=stop||i===4&&f>=at(3,'green'),square=stop?!done:i===4&&f>=at(5,'red');
 const pending=stop?clicked&&!done:sent&&!square;
 const line=(y:number,id:number,name:string,time:string,ok:boolean)=><g>{R(80,y,681,48,ok?mint:amber,9)}
 {T(100,y+32,''+id,20,blue)}{T(200,y+32,name,20)}{T(412,y+32,time,19)}{T(599,y+32,ok?'Processed':'Queued',20,ok?green:'#935500')}</g>;
 return <>{T(82,184,'Kelly’s Smartphone',18,green)}
 <g transform="translate(231 185) scale(1.5)"><Toolbar active={pending?-1:2} stop={square} dim={square}/></g>
 {pending&&ring(396,220,f,27)}
 {stop&&!clicked?badge(300,263,192,'Stop Video',ink):<>{R(81,279,681,65,soft)}{T(97,319,'Step 1',19,blue)}{T(190,319,stop?'Video Stop':'Video Start (Stream Only)',21)}{badge(632,293,111,'Send',sent?'#8997ab':blue)}</>}
 {T(82,383,'Command Queue',23)}
 {stop&&clicked&&line(400,702,'Video Stop','6:42:56 AM',done)}
 {sent&&line(stop&&clicked?458:400,701,'Video Start','6:42:08 AM',greenRow)}
 {(!stop||!clicked)&&line(sent?458:400,700,'Take Photo','5:18:12 AM',true)}
 {i===3&&c>=5&&<rect x="88" y="403" width="66" height="42" rx="9" stroke={blue} strokeWidth="3" fill="none"/>}</>}

 if(i===5){
 const running=c>1;
 const focus=c===1?(f<at(1,'audio')?0:f<at(1,'video')?1:2):c===4?(f<at(4,'vibrate')?3:f<at(4,'toggle')?4:f<at(4,'quick')?5:6):c>=5?c===6||flip?4:5:2;
 const labels=['Take Photo','Start Audio',running?'Stop Video':'Start Video','Start / Stop Live Tracking','Vibrate','Toggle Camera','Quick Actions'];
 return <>{heading(running?'TOOLBAR    /    VIDEO RUNNING':'TOOLBAR    /    BEFORE VIDEO')}
 <g transform="translate(85 212) scale(2.18)"><Toolbar active={focus} stop={running} dim={running}/></g>
 {labels.map((s,j)=><g key={j}>{center(133+96*j,350,String(j+1),20,j===focus?green:muted)}</g>)}
 {badge(88,373,665,labels[focus],blue,22)}
 {c===5&&!flip?<><g transform="translate(150 423) scale(.55)"><Gate f={f}/></g><g transform="translate(463 423) scale(.55)"><Gate f={f} old/></g>{center(406,488,'↔',35)}</>:center(420,480,['Kelly’s Smartphone','Photo     •     Audio     •     Video','Photo and audio unavailable','Red square  →  Stop Video','Tracking    /    Vibrate    /    Camera    /    More','Vibrate  →  Phone buzzes','Did you feel the vibration?'][c],23)}</>}
 if(i===6)return <>{heading('LOCATION    /    KELLY’S SMARTPHONE')}
 <g transform="translate(90 220) scale(1.22)"><Toolbar active={3} stop dim/></g>
 {badge(483,230,277,c===2?'Stop Live Tracking':'Start Live Tracking',blue)}
 <g transform="translate(100 295)"><MapView p={c<2?0:c===2?snap(beat,95):1}/></g>
 {center(420,516,['Gate 3   •   Location options','Get Last Known Position   •   6:40 AM','Live Tracking - Start    •    5 minutes','Live Tracking - Stop    •    Last update','3   Stop Video     •     4   Live Tracking'][c],22)}</>;
 if(i===7)return <>{heading('DEVICE OPTIONS    /    SEPARATE EXAMPLES')}
 <g transform="translate(90 223)"><Phone x={5} label="Boss Mode" mode="Cover"/><Phone x={160} label="Black" dark/></g>
 {['Boss Mode - Enable','Boss Mode (Black) - Enable','Cancel SOS'].map((s,j)=><g key={j}>{R(404,231+88*j,357,74,j===c?soft:gray)}{T(425,277+j*88,s,21,j===2?red:ink)}</g>)}
 {center(582,512,c===2?'Confirm the event first':'Check device support',18,muted)}</>;
 if(i===8)return <>{heading('DEVICE MANAGEMENT    /    CHECK THE SCOPE')}
 {['Log File Upload','Delete Files from Device','Unregister','Remote Wipe'].map((s,j)=><g key={j}>{row(216+69*j,s,['Send a diagnostic file','Selected files','Disconnect the app','Remove collected data'][j],j===c,59)}</g>)}
 {badge(80,497,682,c>=3?'Remote Wipe is permanent. Confirm the device first.':'Examples only    •    No request sent',c>=3?red:blue)}</>;
 if(i===10||i===11){
 const history=i===10,active=history?4-c:3-c;
 const data=history?[['6:42 AM','Sam sent Video Start'],['6:41 AM','Device configuration updated'],['6:40 AM','New location reported at Gate 3']]:
 [['6:42:15 AM','Server response    •    701'],['6:42:09 AM','Phone received the push message'],['6:42:08 AM','Sam requested Video Start    •    701']];
 return <>{heading('LOG    /    KELLY’S SMARTPHONE')}
 {T(108,249,'Created',20,blue)}{T(306,249,'Description',20,blue)}
 {data.map(([date,title],j)=><g key={j}>{R(80,266+80*j,680,70,j===active||!history&&c>=3&&j!==1?mint:gray)}
 {T(105,310+80*j,date,20)}{T(306,310+80*j,title,20)}
 <circle cx="275" cy={303+80*j} r="7" fill={j===active?green:blue}/></g>)}
 {center(428,534,history?'Earliest event at the bottom':'Request 701    •    Read from the bottom up',18,green)}</>}
 if(i===12){
 const restored=c===3&&f>=at(3,'restore'),archived=c>=2&&!restored;
 return <>{heading('LOG    /    LOCATION UPDATE')}
 <g transform="translate(102 210) scale(1 .59)"><MapView p={1}/></g>
 <g fontStyle={archived?'italic':'normal'} opacity={archived?.66:1}>{row(320,'6:40 AM     •     Gate 3','',c===0)}</g>
 {c>0&&badge(586,334,153,c===1?'Archive':restored?'Restored':c===2?'Archived':'Restore',archived?muted:blue)}
 {row(421,archived?'Archived history':'Active history','Location update',true,82)}</>}
 if(i===13)return <>{heading('COLLECTS    /    THREE EXAMPLES')}
 {['Photo','Video','Audio'].map((s,j)=>{const x=75+j*233;return <g key={j}>{R(x,224,222,282,c===j+1?mint:gray)}
 {center(x+111,266,s,23)}{j<2?gate(x+7,296,.575,j===1&&c===2):<>{R(x+7,296,208,110,ink)}<g transform={'translate('+(x+14)+' 350) scale(.83)'}>{wave(0,0,'#85eddd',c===3?f:0)}</g></>}
 {j===0&&<circle cx={x+56} cy="312" r="12" stroke={red} strokeWidth="3" fill="none"/>}
 {j===1&&c!==2&&<><circle cx={x+111} cy="350" r="24" fill={ink}/>{center(x+112,357,'▶',18,'white')}</>}
 {center(x+111,466,['5:18 AM','6:42 AM','7:10 AM'][j],20,c===4?green:ink)}</g>})}</>;
 if(i===14){
 const sos=c===2||c===3;
 return <>{heading(sos?'COLLECTS    /    SEPARATE EMERGENCY EXAMPLE':'COLLECTS    /    GATE 3')}
 {R(178,218,486,260,ink)}
 {f<at(1,'picture')?ring(422,350,f):sos?<g transform="translate(178 218) scale(1.35)"><Gate f={f} old/></g>:gate(178,218,1.35,c!==4)}
 {badge(188,229,102,sos?'SOS':c===4?'Video':'Live',c===4?blue:red)}
 {center(422,521,sos?'Linked to an emergency event':c===4?'Routine check  •  Saved video':'Earlier  •  During the stream',22)}</>}
 if(i===15)return <>{heading('COLLECTS    /    AVAILABLE ACTIONS')}
 {['Live','Saved video'].map((s,j)=><g key={j} opacity={j===Number(c>=3)?1:.62}>
 {gate(88+349*j,212,.83,j===0)}{badge(99+349*j,224,j?158:91,s,j?blue:red)}
 {['Share Live Link','Download','Delete'].slice(0,j?3:1).map((l,k)=><g key={k}>
 {R(88+j*349,383+k*48,299,44,k?gray:soft,6)}{T(112+j*349,412+k*48,l,20,k===2?red:k?ink:blue)}</g>)}
 {!j&&<>{center(237,467,'While streaming',19,muted)}{center(237,503,'No download or deletion',19,muted)}</>}</g>)}</>;
 if(i===16||i===17){
 const rec=i===16,preview=!rec&&c>=5,map=!rec&&c===6;
 const stage=rec?0:preview?2:1;
 return <>{heading(map?'ALEX’S VIEW    /    VIDEO AND MAP':'Share Live Link')}
 {!map&&['Recipients','Permissions','Preview'].map((s,j)=><g key={j}>{center(196+j*222,242,s,20,stage===j?blue:muted)}{stage===j&&R(123+j*222,252,146,4,blue)}</g>)}
 {rec?<>{['Mobile Number','Email Address','User or AD Group'].map((s,j)=><g key={j}>{R(85+j*227,285,215,65,c===1?soft:gray,8)}{T(99+j*227,324,s,18)}</g>)}
 {R(85,371,667,67,gray)}{T(100,412,'Recipients',19,muted)}{c>=2&&badge(225,386,258,'Alex  •  Maintenance')}
 {R(96,475,52,25,clicked?blue:'#adbdcf')}<circle cx={clicked?135:109} cy="487" r="10" fill="white"/>{T(160,494,'Include Map',19)}
 </>:preview?<>{map?<><g transform="translate(100 367) scale(1 .92)"><MapView p={1}/></g>{gate(283,209,.77)}</>:<>{gate(246,271,.97)}{badge(616,481,125,'Share',blue)}</>}</>:<>
 {['Anyone with the live link','Only people with the PIN'].map((s,j)=><g key={j}>{R(83,279+j*63,671,54,j===Number(clicked)?soft:gray)}
 <circle cx="115" cy={306+j*63} r="10" fill="white" stroke={blue} strokeWidth="2"/>{j===Number(clicked)&&<circle cx="115" cy={306+j*63} r="6" fill={blue}/>}{T(146,313+j*63,s,21)}</g>)}
 {row(435,'Link expires in',c<4?'Choose duration':'30    Hours',c===4)}</>}</>;
 }

 if(i===18||i===19){
 const earlier=i===18,upload=!earlier&&c===2;
 return <>{heading(earlier?'FILES    /    UPLOADED TODAY':'FILES    /    DIAGNOSTIC EXAMPLE')}
 {['Name','Type','Size','Date Added'].map((s,j)=><g key={j}>{T([103,381,489,611][j],250,s,18,blue)}</g>)}
 {(earlier?[['Gate.txt','TXT','2 KB','3:57 AM'],['Gate.zip','ZIP','5 MB','3:57 AM']]:[['Device-log.zip','ZIP','3 MB','7:15 AM']]).map((r,j)=><g key={j} opacity={upload?.52:1}>
 {R(80,269+j*72,680,61,c===1?mint:gray)}
 {r.map((s,k)=><g key={k}>{T([103,381,489,611][k],307+j*72,s,21)}</g>)}</g>)}
 {upload&&ring(324,299,f,18)}
 {!earlier&&row(348,c<4?'Upload status':'No Description',c===2?'In progress':c>=4?'No Location':c===3?'Complete':'Device-log.zip',c===3)}
 {row(440,(earlier?['Two earlier uploads','Uploaded Today','Video started','Stream Only','Record Only','Stream and Record']:['Maintenance request','Check all four fields','Wait for completion','Open file details','Optional information'])[c],(earlier?['Kelly’s Smartphone','2 files','6:42 AM','Collect only','File only','File + Collect']:['Diagnostics','ZIP archive','Uploading','3 MB','Upload complete'])[c],true,72)}</>}
 if(i===20)return <>{heading('FILES    /    WHICH COPY?')}
 {['Phone','Web','Sam’s laptop'].map((s,j)=>{const x=190+230*j;return <g key={j} opacity={(c===4?0:c===0?2:1)===j?1:.55}>
 {R(x-102,222,204,184,soft)}{R(x-42,246,84,94,'white',6)}
 <path d={'M'+(x-23)+' 275h46m-46 17h46m-46 17h32'} stroke={blue} strokeWidth="5" strokeLinecap="round"/>
 {center(x,379,s,22)}</g>})}
 {c===0&&<g transform={'translate('+snap(beat,45)*220+' 0)'}>{badge(378,280,85,'ZIP')}</g>}
 {row(438,['Download','Edit Details','App evidence','Delete','Delete Files from Device'][c],['Save a local copy','Name, description, location','Cannot edit','Web file only','Phone command'][c],true,75)}</>;
 return <>{heading('KELLY’S SMARTPHONE    /    QUICK RECAP')}
 {rail.map((s,j)=><g key={j}>{row(214+79*j,s,['What should the phone do?','What happened and when?','What can I watch or share?','Which files arrived?'][j],j===c,67)}</g>)}</>;
 };
 return <svg width="1920" height="1080" viewBox="0 0 1200 675" fontFamily="Arial" style={{position:'relative'}}>
 {R(48,22,1104,62)}{center(614,65,scene.title,scene.title.length>29?33:37,blue)}{T(1125,61,pad(i+1)+' / 22',19,green,'end')}
 {rail.map((s,j)=>{const sel=i===21?c:tab;return <g key={j}>{R(51+j*277,99,266,31,j<sel?green:j===sel?blue:'white')}{center(184+j*277,121,(j<sel?'✓  ':'')+s,18,j<=sel?'white':ink)}</g>})}
 {R(51,138,1097*(i+1)/22,4,green)}
 {R(51,150,742,403)}{body()}
 {R(818,151,327,65)}{center(981,191,i===21?'Four tabs':i===0?'Gate 3':'Kelly’s Smartphone',23)}
 <g transform={'translate(0 '+(1-rise)*6+')'}>{R(818,229,327,61,blue)}{center(981,268,tip,tip.length>20?20:23,'white')}</g>
 {i===21?<>{[14,0].map((id,j)=><g key={j} transform={'translate('+(816+j*170)+' 347) scale(.5)'}><Act id={id} n={0} f={f} cue={c} beat={beat} clicked={false}/></g>)}</>:<g transform="translate(850 302) scale(.83)"><Act id={actor} n={n} f={f} cue={actor===19&&c===4?1:c} beat={actor===17&&flip?f-at(5,'vibrate'):beat} clicked={actor===19?i!==2:clicked}/></g>}
 </svg>
}

