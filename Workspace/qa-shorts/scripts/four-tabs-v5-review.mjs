// Variant of stills.mjs with a single browser and a short decoded preview.
import {bundle} from '@remotion/bundler';
import {openBrowser,renderStill,selectComposition,renderMedia} from '@remotion/renderer';
import path from 'node:path';
import fs from 'node:fs';
const dir='out/v5-public';
fs.mkdirSync(dir,{recursive:true});
for(const sub of ['sfx','brand','four-tabs-v5']){
 fs.mkdirSync(dir+'/'+sub,{recursive:true});
 for(const f of fs.readdirSync('public/'+sub))if(/\.(png|mp3)$/.test(f))fs.copyFileSync('public/'+sub+'/'+f,dir+'/'+sub+'/'+f);
}
fs.copyFileSync('public/music.mp3',dir+'/music.mp3');
const serveUrl=await bundle({entryPoint:path.resolve('src/clips/four-tabs-v5/entry.ts'),publicDir:path.resolve(dir)});
const opts={browserExecutable:'C:/Program Files/Google/Chrome/Application/chrome.exe',chromeMode:'chrome-for-testing',timeoutInMilliseconds:120000};
const browser=await openBrowser('chrome',opts);
try{
 const common={...opts,serveUrl,puppeteerInstance:browser};
 const composition=await selectComposition({...common,id:'four-tabs-v5'});
 const frames=fs.readFileSync('out/v5frames.txt','utf8').trim().split(',').map(Number);
 for(const [j,frame] of frames.entries()){
  if(process.argv.includes('--sample')&&![0,8,29,34,42,111].includes(j))continue;
  await renderStill({...common,composition,frame,output:path.resolve('out/v5still-'+String(j).padStart(3,'0')+'.png')});
  console.log(j,frame);
 }
 await renderMedia({...common,composition,outputLocation:path.resolve('out/v5-sample.mp4'),codec:'h264',colorSpace:'bt709',crf:16,pixelFormat:'yuv420p',concurrency:3,frameRange:[frames[16]-20,frames[16]+69]});
}finally{await browser.close({silent:true})}

