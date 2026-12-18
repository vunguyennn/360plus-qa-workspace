import {bundle} from '@remotion/bundler';
import {renderStill,selectComposition,openBrowser} from '@remotion/renderer';
import fs from 'node:fs';
import path from 'node:path';
const opts={browserExecutable:'C:/Program Files/Google/Chrome/Application/chrome.exe',chromeMode:'chrome-for-testing',timeoutInMilliseconds:120000};
const data=JSON.parse(fs.readFileSync('src/clips/smartphone-overview/timing.json'));
const folder='out/so-stills-v2';
fs.mkdirSync(folder,{recursive:true});
const serveUrl=await bundle({entryPoint:path.resolve('src/clips/smartphone-overview/entry.ts'),publicDir:path.resolve('out/so-public')});
const browser=await openBrowser('chrome',opts);
try{
const settings={...opts,serveUrl,puppeteerInstance:browser};
const composition=await selectComposition({...settings,id:'flow-smartphone-overview'});
const list=data.scenes.flatMap((s,i)=>s.cues.flatMap((c,j)=>[Math.floor(c.start+c.dur*.55),c.start+c.dur-9]));
list.push(data.total-43);
fs.writeFileSync('out/so-frames-v2.json',JSON.stringify(list));
const order=list.map((_,i)=>i).sort((a,b)=>Number(b>=156)-Number(a>=156));
let n=0;
await Promise.all(Array.from({length:2},async()=>{while(n<list.length){
 const k=order[n++],frame=list[k];
 await renderStill({...settings,composition,frame,scale:.5,output:path.resolve(folder,k+'.png')});
 if(k%10===0)console.log(k,frame);
}}));
}finally{await browser.close({silent:true})}
