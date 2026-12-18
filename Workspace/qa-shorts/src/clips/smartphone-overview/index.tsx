import {Avenue} from './Avenue';
import React from 'react';
import { AbsoluteFill, Composition, Sequence, interpolate, useCurrentFrame } from 'remotion';
import { snap, pop, inOut } from '../../anim';
import { fontFamily } from '../../font';
import { Backdrop, Confetti, Sparkles } from '../../kit/Fx';
import { Pointer, type WP } from '../../kit/Pointer';
import { Card, Chip, IconBox, Txt } from '../../kit/ui';
import { VoiceTrack, type Sfx } from '../../kit/VoiceTrack';
import { FPS, hookGrad, theme } from '../../theme';
import timing from './timing.json';
import {Screen} from './Screen';
import {ActivityArt,activities} from './Motion';
import {Person} from '../broadcast-events/Guide';
import {PlusLogo} from '../../kit/PlusLogo';
import {Ico} from '../device-move-v6/ui';
const LW=1920,LH=1080,PRE=8,SC=timing.scenes,TOTAL=timing.total;
const clamp01=(n:number)=>Math.min(1,Math.max(n,0));
const STEPS=['Location','Health','Permissions','Access','Map','Collects','Device','Person','SMS'];
const STEP_OF=[-1,0,0,1,1,1,1,1,2,3,4,4,4,5,6,7,8,8];
const SCENES=SC.map((_,i)=>({C:({f}:{f:number})=><Walk i={i} f={f}/>}));
const Pill: React.FC<{ title: string; f: number }> = ({ title, f }) => {
  const words = title.split(' ');
  const last = words.pop();
  const e = snap(f + PRE, 14);
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: 44, display: 'flex', justifyContent: 'center', opacity: e, transform: `translateY(${(1 - e) * -18}px)` }}>
      <Card style={{ padding: '14px 40px', fontSize: 58, fontWeight: 800, letterSpacing: '-0.04em', color: theme.ink, borderRadius: 30 }}>{words.join(' ')} <span style={{ color: theme.primary }}>{last}</span></Card>
    </div>
  );
};
const StepChips: React.FC<{ cur: number; f: number }> = ({ cur, f }) => (
  <div style={{ position: 'absolute', left: 0, right: 0, top: 158, display: 'flex', justifyContent: 'center', gap: 10, opacity: snap(f + PRE, 12) }}>
    {STEPS.map((s, i) => (
      <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 8, height: 40, padding: '0 16px', borderRadius: 20, background: i === cur ? theme.primary : i < cur ? theme.okBg : '#fff', color: i === cur ? '#fff' : i < cur ? theme.ok : theme.sub, border: `2px solid ${i === cur ? theme.primary : i < cur ? '#bfe0cf' : theme.line}`, fontSize: 22, fontWeight: 700, letterSpacing: '-0.02em' }}>
        {i < cur ? <Ico n="check" s={18} c={theme.ok} w={3.2} /> : <span style={{ opacity: 0.75 }}>{i + 1}</span>}{s}
      </div>
    ))}
  </div>
);

const SceneWrap: React.FC<{ i: number }> = ({ i }) => {
  const sc = SC[i];
  const g = useCurrentFrame();
  const f = g - PRE;
  const dur = sc.end - sc.start + 2 * PRE;
  const fin = i === 0 ? 1 : clamp01((g - PRE + 2) / 6);
  const fout = i === SC.length - 1 ? 1 : 1 - clamp01((g - (dur - PRE - 6)) / 8);
  const op = Math.min(fin, fout);
  const Comp = SCENES[i].C;
  return (
    <AbsoluteFill style={{ opacity: op }}>
      {<Pill title={i===2&&f>=sc.cues[7].words[0].s-sc.start?"Follow a phone in New York":sc.title} f={f} />}
      {<StepChips cur={STEP_OF[i]} f={f} />}
      <Comp f={f} />
    </AbsoluteFill>
  );
};

const Captions: React.FC = () => {
  const f = useCurrentFrame();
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

const sfx: Sfx[] = (() => {
  const out: Sfx[] = [{ at: 4, name: 'chime', vol: 0.2 }];
  SC.forEach((s, i) => { if (i > 0) out.push({ at: s.start + 2, name: 'swipe', vol: 0.14 }); });

  [10,13,14,15,16].forEach(i=>out.push({at:SC[i].cues[0].words[0].s+12,name:'click',vol:.13}));
  ([[2,4,'off'],[8,9,'off'],[10,8,'on'],[10,10,'off']] as const).forEach(([i,q,key])=>{
    const w=SC[i].cues[q].words.find(w=>w.w.toLowerCase().replace(/[^a-z]/g,'')===key);
    if(w)out.push({at:w.s,name:'click',vol:.15});
  });
  for(const [q,word] of [[11,'attributes'],[13,'list'],[13,'ten'],[15,'close'],[15,'again'],[16,'off'],[17,'back'],[17,'tails']] as const){
    const at=SC[10].cues[q].words.find(w=>w.w.toLowerCase().replace(/[^a-z]/g,'')===word)?.s;
    if(at)out.push({at,name:'click',vol:.14});
  }
  [4,6,17].forEach(i=>out.push({at:SC[i].end-32,name:"ding",vol:0.18}));
  out.push({at:SC[17].start+4,name:'chime',vol:0.22});
  return out;
})();

export const SmartphoneOverviewClip: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: theme.bg, fontFamily }}>
      <Backdrop width={LW} height={LH} />
      {SC.map((s, i) => (
        <Sequence key={s.id} from={s.start - PRE} durationInFrames={s.end - s.start + 2 * PRE} layout="none"><SceneWrap i={i} /></Sequence>
      ))}
      <Captions />
      <VoiceTrack clip="smartphone-overview" items={timing.items} total={TOTAL} musicBase={0.55} sfx={sfx} />
    </AbsoluteFill>
  );
};

export const SmartphoneOverviewComp: React.FC = () => (
  <Composition id="flow-smartphone-overview" component={SmartphoneOverviewClip} width={LW} height={LH} fps={FPS} durationInFrames={TOTAL} />
);
// Each cue selects a region in the 540 x 250 detail view. Second targets follow spoken keywords.
const targets:Record<string,number[]>={
 speedUnits:[0,69,538,63],distanceUnits:[0,176,538,67],ageBadge:[216,72,140,44],tracking:[362,177,155,43],motionBadge:[373,72,146,44],
 phone:[182,58,352,83],reported:[182,160,352,74],streamAudio:[0,30,263,92],streamVideo:[275,30,263,92],imagePNG:[0,139,263,92],imageJPEG:[275,139,263,92],
 cards:[0,0,538,83],panels:[0,93,540,133],park:[0,0,130,82],power:[136,0,130,82],map:[0,93,298,133],list:[306,93,234,132],
 metrics:[0,33,538,74],speed:[0,33,130,74],heading:[136,33,130,74],accuracy:[272,33,130,74],altitude:[408,33,130,74],address:[0,114,475,63],
 recent:[0,33,540,56],old:[0,96,540,56],stopped:[0,159,540,56],model:[0,33,265,74],os:[275,33,265,74],maker:[0,120,265,74],app:[275,120,265,74],state:[0,201,210,32],
 activity:[290,177,234,54],config:[0,138,540,74],both:[0,45,540,74],
 full:[0,33,170,183],charge:[180,33,170,183],blank:[360,33,170,183],
 used:[0,33,293,40],free:[385,33,155,40],bar:[0,80,540,76],green:[0,176,170,34],yellow:[180,176,170,34],red:[360,176,170,34],
 wifi:[54,33,108,192],cell:[174,33,108,192],scale:[0,33,290,192],gray:[310,41,230,74],gen:[310,128,230,74],
 rights:[429,33,105,201],first:[0,33,540,166],photo:[0,203,540,30],android:[0,44,540,163],
 home:[0,33,540,68],shared:[0,113,540,68],dots:[475,121,52,48],
 pin:[250,90,90,87],zoom:[9,41,34,104],layers:[12,188,78,30],invisible:[356,40,174,32],sos:[220,62,150,137],dot:[254,93,31,31],
 moving:[0,33,264,90],stop:[274,33,264,90],unresponsive:[0,132,264,90],missing:[274,132,264,90],
 ordinary:[274,33,266,187],tile:[0,33,266,187],times:[0,33,540,48],wave:[0,89,265,90],tag:[10,42,58,29],play:[105,106,56,56],
 save:[436,200,104,32],cancel:[325,200,100,32],error:[0,199,280,35],marker:[0,120,540,74],names:[0,33,540,74],
 portrait:[0,33,98,96],name:[0,145,540,74],choose:[118,64,180,32],clear:[310,64,106,32],role:[0,148,488,55],
 commands:[0,33,540,191],link:[0,33,540,44],help:[0,82,540,44],position:[0,131,540,44],battery:[0,180,540,44]
};
for(let j=0;j<6;j++)targets['p'+j]=[0,33+j*34,540,30];
const beats=[
 'park/battery/power - - cards panels',
 'metrics speed/heading/heading accuracy accuracy/altitude/altitude speedUnits speedUnits distanceUnits distanceUnits address address',
 'ageBadge ageBadge ageBadge ageBadge tracking ageBadge motionBadge - - - - - - - -',
 '- - model/manufacturer/maker os app state',
 'activity activity activity activity activity activity both config config both both',
 'full charge charge full blank blank full/bolt/charge',
 'free used bar free green yellow red',
 'wifi wifi cell gen scale scale gray gray',
 'rights p0 p1/location/p2 p3/notifications/p4 first photo android rights phone phone reported',
 'home home home shared dots home',
 '- pin zoom layers - - - - invisible - invisible - - - - - - - -',
 'moving moving moving/red/stop unresponsive unresponsive missing stop',
 'dot pin sos dot sos sos',
 '- - streamAudio streamVideo imagePNG/jpeg/imageJPEG streamVideo times times wave tag ordinary tag play - list',
 'names marker save os error error save/cancel/cancel list',
 'portrait name name choose/clear/clear - role',
 'commands - link/help/help position/get/battery commands commands list',
 'park map park power map'
].map(s=>s.split(' '));
const prompts=[
 'Where do I start?|Four cards|Five panels',
 'Which direction?|Check the units|Read the address',
 'Still current?|Age of the report|Tracking mode',
 'Which version?|Model and OS|App version',
 'Why Static?|Activity State|Update intervals',
 'Is it charging?|Battery level|Charging icon',
 'What is left?|80 GB used|31.6% free',
 'Is gray offline?|Wi-Fi or Cell|Signal strength',
 'Where do I edit?|Camera access|Photo Library',
 'Which row?|Home project|Shared access',
 'Where is the pin?|Match the location|Map tools',
 'Why is it red?|Blue phone icon|Motion dot',
 'Is help needed?|Dot means stopped|Ring means SOS',
 'Which is newer?|Live and recorded|Compare times',
 'Why is Save off?|Device Name|Fixed Asset ID',
 'Whose phone?|Full Name|Role permissions',
 'Which command?|Check the target|Read only',
 'What can we tell?|Read the time|Look for the ring'
].map(s=>s.split('|'));
const hints=[
 'Last location · Battery|Manage › Devices|Kelly’s Smartphone|Read across the top|Map and four panels',
 'First card on the left|0 kn · 180° south|Position precision|26 ft versus 59 ft|Workspace Administrator|Metric · Imperial · Knots|Metric or Imperial|Knots and meters|Compare coordinates|Demo Park',
 'Read elapsed time|Nine seconds ago|Five minutes or more|Await a new position|Tracking off · Gray|Last report 2s ago|Motion status|New York City|Fifth Avenue|Updated coordinates|Nearest cross street|Speed and heading|Time since update|East 60th Street|Still reporting',
 'Second card|Battery and storage|Apple · iPhone 16 Pro|Operating system|5.0.99 for iOS|Connection · Activity',
 'Phone activity|Vehicle|Walking|Running|Static|Bicycling|Static and Stopped|Config › Activity Based|Time between readings|Check app support|Before version 4.0',
 '100% battery|Look for the bolt|Hover for Charging|Status may be unknown|No data received|0% is a reading|Number and bolt',
 'Look at free space|116.9 GB total|116.9 − 80 = 36.9|36.9 GB free|Above 20%|11% through 20%|Includes exactly 10%',
 'Read the label first|Wireless network|Mobile data|4G or 5G?|Same scale for both|4–3 · 2 · 1–0|Strength unknown|Check connectivity',
 'Read across each row|Activity is a permission|Camera and position|Sound and alerts|Five permissions on|Saved photos off|Android examples|Reported by the app|Settings on the phone|Camera switched off|Overview updates',
 'Who manages it?|House icon|Demo Project A|Shared example|Actions vary by role|Move changes access',
 'Expand the map|Find Demo Park|Zoom or full screen|Change the layer|Share Live Link|Playback|Location history|Where available|Go Invisible on|Marker hidden|Marker visible|Display Attributes|Current Location|10 Minutes|Recent positions|Close and reopen|Breadcrumbs off|Tails off|Arrows only',
 'Upper-left corner|Device color|Moving or stopped|Gray dot|About 5–6 minutes|No motion status|Static can coexist',
 'Check the border|Watch the edge|Active SOS|Still stopped|Two separate signals|Look for a pulse',
 'First panel on right|One live collect|Live audio|Live video|PNG and JPEG images|Saved video|Read both times|Two minutes apart|Audio recordings|SOS recording|Ordinary audio|Check the map|Authorized audio only|Empty example|Collapse the panel',
 'Check inventory|Match the map icon|Check required fields|Missing asset ID|Read the error|Check all fields|Apply or discard|Review only',
 'Linked person|Kelly|Kelly’s Smartphone|Select or remove|Apply or discard|Check your role',
 'Supported commands|Verify the number|Link and assistance|Location and battery|Varies by product|No message sent|Four headings',
 'Green time · Red dot|Take a moment|Stopped · 9s ago|100% battery|Pulsing red ring'
].map(s=>s.split('|'));
function Walk({i,f}:{i:number,f:number}){
 const sc=SC[i],g=sc.start+f;
 const tw=(j:number,word='')=>sc.cues[j].words.find(w=>w.w.toLowerCase().replace(/[^a-z]/g,'')===word)?.s??sc.cues[j].words[0].s;
 let q=0;
 while(q+1<sc.cues.length&&g>=tw(q+1))q++;
 const age=g-tw(q),e=snap(age,10),[first,word,second]=beats[i][q].split('/');
 const switchAt=word?(i===16&&q===3?sc.cues[q].words.filter(w=>w.w==="Get")[1].s:tw(q,word)):Infinity;
 const box=targets[g>=switchAt?second:first];
 const expand=[10,13,14,15,16].includes(i)&&q===0;
 const shown=expand&&age<12;
 const hover=!!box&&[1,2,3,5,6,7,8,9,10,13,14,15,16].includes(i);
 const px=box?146+2*(box[0]+box[2]*.88):0,py=box?343+2*(box[1]+box[3]*.8):0;
 const key=i===1&&q===7?'metric':i===2&&q===4?'off':i===8&&q===9?'off':i===8&&q===10?'reports':i===10&&q===8?'on':i===10&&q===10?'off':'';
 const tap=key!==''&&!(i===8&&q===10||i===1);
 const event=i===10&&q>=11?tw(q,['attributes','breadcrumbs','ten','map','close','off','back','arrows'][q-11].toLowerCase()):key?tw(q,key):tw(q);
 const at=PRE+Math.max(tw(q),g>=switchAt?switchAt:0)-sc.start;
 const clickX=i===2?1024:i===8?1085:1140,clickY=i===2?740:i===8?544:455;
 const tapAt=event-sc.start+PRE;
 const attrClicks:WP[]=[];
 if(i===10&&q>=11){
   const target=(frame:number,x:number,y:number)=>{
     const n=frame-sc.start+PRE;
     attrClicks.push({at:n-10,x:x-44,y:y+37},{at:n,x,y,click:true},{at:n+10,x,y});
   };
   if(q===11||q===15)target(event,1158,366);
   if(q===15)target(tw(q,'again'),1158,366);
   if(q===13){target(tw(q,'list'),1173,664);target(event,977,737);}
   if(q===16||q===17)target(event,889,460);
   if(q===17)target(tw(q,'tails'),889,534);
 }
 const tx=i===10?698:1170,ty=i===10?527:559+(i-13)*68;
 const pose=q>=1&&q<=5?q-1:3;
 const avenue=i===2&&q>=7;
 const active=i===4&&q>=1&&q<=5;
 const k=[4,5,7,8,12,15].includes(i);
 const [prompt,a,b]=avenue?["What changed?","Live Tracking on","Location + map"]:i===10&&q>=11?['What stays visible?','Breadcrumbs','Tails']:prompts[i];
 const end=i===17&&g>sc.end-93;
 const open=i===0&&q<3;
 const promptText=avenue?prompt:i===10&&q===6?'Past locations':i===2&&q>=4?'Tracking off':i===8&&q>=9?'Camera off':i===15&&q===4?'Save or Cancel':prompt;
 return <>
 <Card style={{position:'absolute',left:96,top:232,width:1180,height:640,boxSizing:'border-box',overflow:'hidden',borderRadius:26}}>
 <div style={{display:'flex',gap:32,alignItems:'center',height:84,paddingLeft:32,borderBottom:'2px solid #e6eaf3',fontSize:27,fontWeight:700,color:'#526681'}}>
 <PlusLogo s={24}/>{['Manage','Devices','Smartphones','Overview'].map((v,j)=><span key={v} style={{color:open&&q>0&&j<2*q?'#2452d7':'#526681'}}>{j?'›  ':''}{v}</span>)}</div>
 <svg width="1100" height="514" viewBox="-5 -4 550 257" style={{position:'absolute',left:40,top:103,fontFamily:'Arial'}}>
 {avenue?<Avenue elapsed={g-tw(7)} duration={tw(13,'stops')-tw(7)} q={q}/>:<Screen i={shown?0:i} pose={pose} q={q} secondary={i===10&&q===15?g-tw(q,"again"):i===10&&q===17?g-tw(q,"tails"):i===10&&q===13?g-tw(q,"list"):0} f={i===12?g-tw(2):i===13&&q<6?g-tw(q):g-event}/>}
 {box&&!shown&&<rect x={box[0]-3} y={box[1]-3} width={box[2]+6} height={box[3]+6} rx={10} fill="#5682ff" fillOpacity={.05} stroke="#3264da" strokeWidth={2.3+1.7*(1-snap(g>=switchAt?g-switchAt:age,18))} opacity={.76+.24*Math.cos(f/12)}/>}
 </svg>
 </Card>
 {attrClicks.length>0&&<Pointer wps={attrClicks}/>}
 {expand&&<Pointer wps={[{at,x:tx-70,y:ty+32},{at:at+12,x:tx,y:ty,click:true},{at:at+25,x:tx,y:ty}]}/>}
 {tap&&<Pointer wps={[{at:tapAt-14,x:clickX-80,y:clickY+60},{at:tapAt,x:clickX,y:clickY,click:true},{at:tapAt+22,x:clickX,y:clickY}]}/>}
 {hover&&!expand&&!tap&&<Pointer wps={[{at,x:px+36,y:py+36},{at:at+13,x:px,y:py},{at:at+48,x:px,y:py}]}/>}
 {active?<Card style={{position:'absolute',left:1310,top:232,width:520,height:640,borderRadius:28,overflow:'hidden'}}>
 <svg width="520" height="640" viewBox="0 0 260 320"><text x="16" y="29" fill="#00887e" fontWeight="800" fontSize="15">KELLY</text>
 <text x="201" y="29" fill="#62718a" fontWeight="700" fontSize="15">{q?q+' / 5':''}</text>
 <g transform="translate(0 41)"><ActivityArt pose={pose} f={Math.max(0,age)}/></g>
 <text x="130" y="299" textAnchor="middle" fill={theme.primary} fontWeight="800" fontSize={22+2*e}>{activities[pose]}</text></svg></Card>:
 <>
 {[a,b].map((label,j)=><Card key={j} style={{position:'absolute',top:260+147*j,left:1310,width:520,height:118,borderRadius:25,display:'flex',alignItems:'center',gap:20,fontSize:35,fontWeight:800,letterSpacing:'-1px',color:theme.ink}}>
 <div style={{marginLeft:22,width:62,height:62,background:j?'#008464':theme.primary,color:'white',borderRadius:40,display:'grid',placeItems:'center'}}>{j+1}</div>{label}</Card>)}
 <div key={q} style={{position:'absolute',top:557,left:1310,background:theme.primary,color:'white',width:520,height:80,borderRadius:22,display:'grid',placeItems:'center',fontSize:31,fontWeight:700,letterSpacing:'-.7px',transform:'translateY('+(1-e)*12+'px)',opacity:.65+.35*e}}>{i===10&&q===17&&g<tw(q,'tails')?'Breadcrumbs on':hints[i][q]}</div>
 <div style={{position:'absolute',top:676,left:1314,display:'flex',alignItems:'center'}}><Person kelly={k} f={f} beat={age} alert={i===12}/>
 <Card style={{width:300,padding:'18px 16px',boxSizing:'border-box',fontSize:26,fontWeight:800,color:theme.ink}}><div style={{color:k?'#008464':theme.primary,fontSize:22}}>{k?'Kelly':'Alex'}</div>{promptText}</Card></div>
 </>}
 {end&&<AbsoluteFill style={{background:theme.bg,alignItems:'center',justifyContent:'center',opacity:snap(g-sc.end+93,16)}}><Backdrop width={1920} height={1080}/><div style={{position:'relative',display:'grid',justifyItems:'center',gap:48}}><PlusLogo s={64}/><Card style={{padding:'30px 68px',background:hookGrad,fontSize:80,color:'white',fontWeight:800}}>Smartphone Overview</Card></div></AbsoluteFill>}
 </>;
}
