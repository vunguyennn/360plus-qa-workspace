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
import timing from './timing.json';
import {Frame} from './ui';


const SC=timing.scenes;
const tw=(i:number,c:number,k:number)=>SC[i].cues[c].words[k].s;
const effects:Sfx[]=[{at:3,name:'chime',vol:.20}];
const pointers:WP[][]=[];
const clicks:Record<number,number>={};
SC.forEach((s,i)=>{
 if(i)effects.push({at:s.start+1,name:'swipe',vol:.11});
 const n=i;
 const pointer=(c:number,word:string,x:number,y:number,click=true)=>{
   const k=s.cues[c].words.findIndex(w=>w.w.replace(/[.,]/g,'').toLowerCase()===word);
   if(k<0)throw new Error('Missing cue '+word+' in '+s.title);
   const at=tw(i,c,k),xx=x*1.6,yy=y*1.6;
   pointers.push([{at:at-23,x:xx+110,y:yy+76},{at,x:xx,y:yy,click},{at:at+16,x:xx,y:yy}]);
   if(click){effects.push({at,name:'click',vol:.19});clicks[i]=at}
 };
 if(n===3)pointer(0,'send',693,312);
 if(n===9){pointer(0,'hovers',396,220,false);pointer(2,'clicks',396,220)}
 if(n===12)pointer(1,'archive',670,352);
 if(n===16)pointer(3,'map',119,487);
 if(n===17)pointer(3,'second',115,368);
 if([4,13,18].includes(n))effects.push({at:tw(i,2,0),name:'ding',vol:.14});
});
effects.push({at:timing.total-95,name:'chime',vol:.2});
function Captions({f}:{f:number}){
  const c = timing.captions.find((x) => f >= x.from && f <= x.to);
  if (!c) return null;
  const e = 1;
  return (
    <div style={{ position: 'absolute', left: 140, right: 140, bottom: 54, display: 'flex', justifyContent: 'center', opacity: e, transform: `translateY(${(1 - e) * 12}px)` }}>
      <Card style={{ padding: '14px 40px', borderRadius: 26, whiteSpace:'nowrap', fontSize: 48, fontWeight: 800, letterSpacing: '-0.03em', color: theme.ink, textAlign: 'center', lineHeight: 1.18 }}>
        {c.words.map((w, k) => {
          const act = f >= w.s && f < w.e;
          return <span key={k} style={{ color: act ? theme.primary : theme.ink }}>{k?' ':''}{w.w}</span>;
        })}
      </Card>
    </div>
  );
};


const Clip=()=>{
 const f=useCurrentFrame();
 const i=SC.findIndex(s=>f<s.end),s=SC[i];
 const cue=Math.max(0,s.cues.filter(c=>f>=c.words[0].s).length-1);
 const beat=f-tw(i,cue,0);
 const end=timing.total-95;
 const entering=snap(f-s.start+6,14);
 const exiting=1-snap(f-s.end+7,8);
 const closing=f>=end;
 return <AbsoluteFill style={{background:theme.bg,fontFamily}}>
   <Backdrop width={1920} height={1080}/>
   {closing?<AbsoluteFill style={{justifyContent:'center',alignItems:'center',gap:52}}>
    <PlusLogo s={64}/><div style={{fontWeight:800,fontSize:75,color:theme.ink}}>A live check at Gate 3</div>
    <div style={{display:'flex',gap:21}}>{['Command','Log','Collects','Files'].map((name,j)=>
     <Card key={name} style={{padding:'30px 39px',fontWeight:800,fontSize:40,color:theme.primary,opacity:snap(f-end-3*j,12)}}>{name}</Card>)}</div>
    <Confetti x={925} y={328} from={end}/>
   </AbsoluteFill>:<>
    <AbsoluteFill style={{opacity:entering*exiting,transform:`translateX(${(1-entering)*30}px)`}}>
     <Frame i={i} f={f} cue={cue} beat={beat} clicked={f>=clicks[i]}/>
     <div style={{position:'absolute',left:125,top:62}}><PlusLogo/></div>
    </AbsoluteFill>
    {pointers.map((wps,j)=><Pointer key={j} wps={wps}/>)}
    <Captions f={f}/>
   </>}
   <VoiceTrack clip="four-tabs-v5" total={timing.total} items={timing.items} sfx={effects} musicBase={.55}/>
 </AbsoluteFill>
};
export const FourTabsFinalV5=()=> <Composition id="four-tabs-v5" component={Clip} width={1920} height={1080} durationInFrames={timing.total} fps={30}/>;
