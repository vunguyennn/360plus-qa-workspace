import React from 'react';
import {AbsoluteFill,Composition,useCurrentFrame} from 'remotion';
import {snap} from '../../anim';
import {fontFamily} from '../../font';
import {Backdrop,Confetti} from '../../kit/Fx';
import {Pointer,type WP} from '../../kit/Pointer';
import {Card} from '../../kit/ui';
import {PlusLogo} from '../../kit/PlusLogo';
import {VoiceTrack,type Sfx} from '../../kit/VoiceTrack';
import {theme} from '../../theme';
import {Person} from '../broadcast-events/Guide';
import timing from './timing.json';
const SC=timing.scenes;
const questions=["Can you see the gate?","Is the app open?","Live or playback?","Should I send it again?","Which rows belong together?","Can Sam see it now?","Did the stream create these?","Which control stops video?","Did it stop?"];
const tw=(i:number,c:number,k:number)=>SC[i].cues[c].words[k].s;
const ranges=[[0,1],[0,2],[3,4],[1,3],[0,1],[0,2],[0,0],[0,3],[1,2]];
function edit(short:boolean){
 let total=0;
 const items:typeof timing.items=[],sfx:Sfx[]=[],wps:WP[][]=[];
 const cuts=SC.map((s,i)=>{
   const [a,b]=short?ranges[i]:[0,s.cues.length-1];
   const start=total,from=s.cues[a].start-8,offset=start-from;
   const last=s.cues[b];
   const end=last.start+last.dur+offset+(i===8?90:10);
   total=end;
   items.push(...s.cues.slice(a,b+1).map(c=>({file:c.file,dur:c.dur,start:c.start+offset})));
   sfx.push({at:start+2,name:i?'swipe':'chime',vol:i?.14:.2});
   const tap=(c:number,k:number,x:number,y:number)=>{
    if(c<a||c>b)return;
    const at=tw(i,c,k)+offset;
    sfx.push({at,name:'click',vol:.2});
    wps.push([{at:at-20,x:x*1.6+115,y:y*1.6+76},{at,x:x*1.6,y:y*1.6,click:true},{at:at+16,x:x*1.6,y:y*1.6}]);
   };
   if(i===2){tap(3,6,443,360);tap(4,1,702,360)}
   if(i===7)tap(2,6,618,176);
   if(i===5)sfx.push({at:tw(i,2,0)+offset,name:'ding',vol:.16});
   if(i===8)sfx.push({at:end-90,name:'chime',vol:.22});
   return {i,start,end,offset};
 });
 return {total,cuts,items,sfx,wps};
}
export const preview=edit(true),full=edit(false);
const rail=['Team','Phone','Mode','Queue','Log','Collects','Files','Stop','Verify'];
const ink='#192c4c',blue='#4055a1',green='#047863',red='#ca384b',soft='#edf2ff';

const R=(x:number,y:number,w:number,h:number,c='white',r=14)=><rect x={x} y={y} width={w} height={h} fill={c} rx={r}/>;
const T=(x:number,y:number,s:string,z=21,c=ink,a:'start'|'middle'|'end'='start')=><text x={x} y={y} fill={c} fontSize={z} textAnchor={a} fontWeight={700}>{s}</text>;
function Gate({f}:{f:number}){return <g>
{R(0,0,360,192,'#ace1ef')}<circle cx="301" cy="41" r="26" fill="#fff4ad"/>
<path d="M0 128Q50 32 159 115T360 67V176H0" fill="#54b69c"/>
{R(0,156,360,36,'#8096ad',0)}
{Array.from({length:15},(_,i)=><path key={i} d={`M${i*24+10} 92v71`} stroke="#33516b" strokeWidth="6"/>)}
<path d="M0 102H360M0 147H360M65 166V26H271V166" stroke={ink} strokeWidth="12" fill="none"/>
<g transform={`rotate(${10+8*Math.sin(f/12)} 85 27)`}>{R(76,17,164,60,'#ffc457',6)}{T(158,59,'GATE  3',32,ink,'middle')}<circle cx="85" cy="27" r="5" fill={ink}/></g>
<path d="M232 103l14 15m-2-23 17 8" stroke="#fff" strokeWidth="5" strokeLinecap="round"/></g>}
function Board({i,f}:{i:number;f:number}){
const sc=SC[i], cue=Math.max(0,sc.cues.filter(c=>c.start<=f).length-1);
const beat=f-sc.cues[cue].start, at=(c:number,k=0)=>sc.cues[c].words[k].s;
const P=(x:number,y:number,k:boolean,s=1)=><g transform={`translate(${x} ${y}) scale(${s})`}><Person kelly={k} f={f} beat={beat}/></g>;
const wait=i===3&&f<at(3,3)||i===7&&f>=at(2,6)&&f<at(3,6);
const square=i===3&&!wait||i>=4&&i<=6||i===7&&f<at(3,6);
const stopped=i===7&&!square||i===8&&cue===0;
const live=i===5||i===7||stopped;
const sent=i===2&&f>=at(4,1);
const processed=f>=at(1,i===3?7:0);
const mode=cue===1?0:cue===2?2:1;
const ring=(x:number,y:number,w:number,h:number)=><rect x={x} y={y} width={w} height={h} rx={9} fill="none" stroke="#657ee6" strokeWidth={3+Math.sin(f/5)}/>;

const tab=stopped?4:i<4||i===8?1:i===4?3:i===6?5:4;
const rows=(data:string[][])=>data.map(([a,b,c],j)=><g key={j}>{R(102,278+j*53,664,47,j%2?'#f7f9fd':soft,6)}{T(116,308+j*53,a,18,blue)}{T(235,308+j*53,b,18)}{T(751,308+j*53,c,18,c.includes('Queued')?'#a15c00':green,'end')}</g>);
return <svg style={{position:'relative'}} xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1200 675" fontFamily="Arial">
{R(238,22,724,62)}{T(600,66,sc.title,38,blue,'middle')}
{rail.map((n,j)=><g key={j}>{R(51+j*123,99,115,28,j<i?green:j===i?blue:'white')}{T(108+j*123,119,(j<i?'✓ ':j+1+' ')+n,16,j<=i?'white':ink,'middle')}</g>)}
{R(51,150,742,403)}<g opacity={snap(f-sc.start+5,14)}>
{i===0?<>{P(68,243,true,.93)}{P(589,243,false,.93)}<g transform="translate(269 230) scale(.85)"><Gate f={f}/></g>{T(165,462,'Kelly  /  Field',22,green,'middle')}{T(682,462,'Sam  /  Web',22,blue,'middle')}{T(422,204,'One loose sign',25,ink,'middle')}{T(422,515,'Manage   ›   Devices   ›   Kelly’s Smartphone',22,blue,'middle')}</>:i===1?<>{['iPhone','Android'].map((v,j)=><g key={j} opacity={j&&cue<2?.24:1} transform={`translate(${92+345*j} 185)`}>{R(0,0,150,325,ink,24)}{R(7,8,136,309,j?'#d8f6e9':soft,19)}{R(47,14,56,10,ink)}{T(75,78,v,24,ink,'middle')}{R(39,122,72,72,j?green:blue,18)}{T(75,166,'360°',24,'white','middle')}{T(75,255,j?'Background':'Open app',18,blue,'middle')}{T(164,133,j?'May process':'Queued',21,j?green:'#9c6200')}{T(164,170,j?'while in the':'until the app',19)}{T(164,198,j?'background':'is open',19)}</g>)}</>:<>
{T(211,183,'Devices   ›   Kelly’s Smartphone',16)}
<g transform="translate(547 176)" stroke={ink} strokeWidth="2.4" fill="none" strokeLinejoin="round" strokeLinecap="round" opacity={wait?.46:1}>
<g opacity={square?.28:1}><path d="M0-6H6L9-10H14L17-6H22V9H0Z"/><circle cx="11" r="5"/><rect x="37" y="-10" width="8" height="13" rx="4"/><path d="M33 0q8 16 16 0M41 7v4"/></g>
{square?R(62,-9,18,18,red,2):<path d="M61-7H75V7H61ZM76-2l7-4V6l-7-4Z"/>}
{wait&&<circle transform={`rotate(${f*10} 71 0)`} cx="71" r="15" stroke={red} strokeDasharray="72 28"/>}
<circle cx="102" r="8"/><path d="M102-12v24M90 0h24M93-10l18 20M126-8h11V8h-11ZM122-4v8M141-4v8M154-3q6-14 16 0l-1-6M170 3q-6 14-16 0l1 6"/>
{[187,194,201].map(x=><circle key={x} cx={x} r="1.4" fill={ink}/>)}</g>
{['Overview','Command','Config','Log','Collects','Files'].map((s,j)=><g key={s}>{T(90+j*113,226,s,18,j===tab?blue:'#788397')}{j===tab&&R(88+j*113,233,95,4,blue)}</g>)}
{i===2?<>{T(105,275,'Step 1',19)}{['Video Start (Record Only)','Video Start (Stream Only)','Video Start (Stream and Record)','Video Stop'].map((s,j)=><g key={j}>{R(105,290+j*48,520,46,j===mode?blue:soft,5)}{T(121,320+j*48,s,21,j===mode?'white':j===3?'#8792a6':ink)}</g>)}{R(647,338,112,46,sent?'#a2a9ba':'#235be1',7)}{T(703,369,'Send',22,'white','middle')}</>:i===4?<>{T(116,266,'Time',16)}{T(235,266,'Description',16)}{rows([['6:42:15','Server - Start Video (Stream Only)','ID 701'],['6:42:11','Ping',''],['6:42:09','Message picked up from Push Notification',''],['6:42:08','Requested   ·   StartOnlyVideo 0','ID 701']])}<path d="M691 316h-9v135h9" fill="none" stroke={blue} strokeWidth="3"/></>:i===6?<>{['TXT','ZIP'].map((v,j)=><g key={v}>{R(106+j*326,261,311,103,soft)}{T(131+j*326,306,v,28,blue)}{T(131+j*326,340,'Uploaded Today',18)}</g>)}{T(116,400,'File Name',17)}{T(235,400,'Type',17)}{T(751,400,'Date Added',17,ink,'end')}<g transform="translate(0 139)">{rows([['Gate.txt','TXT','3:57 AM'],['Gate.zip','ZIP','3:57 AM']])}</g></>:live?<>{i===7&&f>=at(1,5)&&f<at(2,6)&&<>{R(554,245,131,34,ink,6)}{T(619,268,'Stop Video',17,'white','middle')}</>}{T(98,273,'Collects',21)}<g transform="translate(99 287) scale(1.21)">{stopped||i===5&&f<at(2)?<>{R(0,0,360,192,ink)}{stopped?T(180,105,"Stream has been stopped.",21,"white","middle"):<circle cx="180" cy="96" r="18" stroke="white" fill="none" strokeWidth="4" strokeDasharray="76 40" transform={`rotate(${f*8} 180 96)`}/>}</>:<Gate f={f}/>}{!stopped&&<>{R(9,8,54,23,red,5)}{T(36,25,'Live',16,'white','middle')}</>}</g>{T(560,329,'December 18',20)}{R(560,349,191,93,ink,8)}{Array.from({length:37},(_,j)=>{const h=6+49*Math.sin(j*.71)**4;return <rect key={j} x={565+j*5} y={396-h/2} width="3" height={h} fill="white"/>})}{T(561,473,'3:28 AM',17)}</>:<>{T(107,266,'Command Queue',21)}{rows([...(i===8?[['6:42:56','Video Stop','Processed  ·  702']]:[]),['6:42:08','Video Start (Stream Only)',processed||i===8?'Processed  ·  701':'Queued  ·  701']])}{R(103,421,662,93,'#e0f6ee')}{T(434,479,i===8?'701   Start      →      702   Stop':!processed?'Queued':square?'Video session active':'Processed',29,green,'middle')}</>}
</>}
</g><g transform={`translate(${(1-snap(beat,12))*14} 0)`}>{R(818,165,327,102)}{T(838,197,'0'+(i+1)+'   /   '+rail[i].toUpperCase(),16,green)}{T(838,239,questions[i],i===4?18:20)}
{R(818,283,327,75,blue)}{T(981,329,['One phone, four tabs','iOS   /   Android','Stream Only',square?'Video active':processed?'Wait for the square':'Request sent','Request ID  701',f<SC[5].cues[2].start?'Wait for the picture':'Live   →   Picture','3:57 AM   <   6:42 AM',stopped?'Stream stopped':'3  Video    ·    4  Tracking','Two different IDs'][i],23,'white','middle')}
{i===0? <g>{T(840,431,'Command   →   Log',24)}{T(840,489,'Collects   →   Files',24)}</g>:P(820,380,i===1||i===5,.86)}{i!==0&&T(1005,476,i===1||i===5?'Kelly':'Sam',26)}{i!==0&&T(1005,505,i===1||i===5?'Field':'Operator',18,green)}
</g>
{i===0&&<>{[0,1,2].map(j=><circle key={j} cx={250+(f*3+j*18)%340} cy={420} r={5} fill={blue}/>)}{cue>=2&&ring(171,480,502,51)}</>}
{i===1&&ring(cue<2?85:430,178,164,340)}
{i===2&&cue===4&&ring(642,332,122,59)}
{i===3&&cue===1&&ring(97,274,675,55)}
{i===3&&cue>1&&ring(599,157,38,38)}{i===4&&ring(97,274+[3,3,2,0,0][cue]*53,675,55)}
{i===5&&cue===0&&ring(103,291,78,36)}
{i===6&& (cue===0||cue===4?ring(601,159,34,33):cue===1?ring(100,255,650,115):ring(615,376,153,141))}
{i===7&&!stopped&&ring(f<at(1,3)?632:601,159,34,33)}
{i===8&&!stopped&&ring(97,cue===2?326:274,675,cue===2?55:110)}
</svg>}
function Clip({short}:{short:boolean}){
 const frame=useCurrentFrame(),e=short?preview:full;
 const {i,offset}=e.cuts.find(c=>frame<c.end)!;
 const f=frame-offset,closing=frame>=e.total-90;
 return <AbsoluteFill style={{background:theme.bg,fontFamily}}>
 <Backdrop width={1920} height={1080}/>
 {closing?<AbsoluteFill style={{alignItems:'center',justifyContent:'center',gap:55}}>
 <PlusLogo s={64}/><div style={{fontSize:76,fontWeight:800,color:ink}}>One live check, four tabs</div>
 <div style={{display:'flex',gap:18}}>{['Send','Queue','Log','Collects','Files','Stop'].map((n,j)=><Card key={n} style={{padding:'30px 40px',fontSize:38,fontWeight:800,color:blue,opacity:snap(frame-e.total+90-j*4,12)}}>{n}</Card>)}</div>
 <Confetti x={950} y={370} from={e.total-90}/></AbsoluteFill>:<>
 <Board i={i} f={f}/>
 {i>=2&&<div style={{position:'absolute',left:136,top:259}}><PlusLogo/></div>}
 {e.wps.map((wps,j)=><Pointer key={j} wps={wps}/>)}
 <Captions f={f}/></>}
 <VoiceTrack clip="smartphone-four-tabs" total={e.total} items={e.items} sfx={e.sfx} musicBase={.55}/>
 </AbsoluteFill>
}
const Short=()=> <Clip short/>;
const Long=()=> <Clip short={false}/>;
export const FourTabs=()=> <>
<Composition id="four-tabs-preview" component={Short} durationInFrames={preview.total} width={1920} height={1080} fps={30}/>
<Composition id="four-tabs" component={Long} durationInFrames={full.total} width={1920} height={1080} fps={30}/>
</>;
function Captions({f}:{f:number}){
  const c = timing.captions.find((x) => f >= x.from && f <= x.to);
  if (!c) return null;
  const e = 1;
  return (
    <div style={{ position: 'absolute', left: 140, right: 140, bottom: 54, display: 'flex', justifyContent: 'center', opacity: e, transform: `translateY(${(1 - e) * 12}px)` }}>
      <Card style={{ padding: '14px 40px', borderRadius: 26, fontSize: 48, fontWeight: 800, letterSpacing: '-0.03em', color: theme.ink, textAlign: 'center', lineHeight: 1.18 }}>
        {c.words.map((w, k) => {
          const act = f >= w.s && f < w.e;
          return <span key={k} style={{ color: act ? theme.primary : theme.ink }}>{k?' ':''}{w.w}</span>;
        })}
      </Card>
    </div>
  );
};
