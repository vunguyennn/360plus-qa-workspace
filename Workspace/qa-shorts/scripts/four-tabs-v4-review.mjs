// Variant of stills.mjs with a single browser and a short decoded preview.
import {bundle} from '@remotion/bundler';
import {openBrowser,renderStill,selectComposition,renderMedia} from '@remotion/renderer';
import path from 'node:path';
import fs from 'node:fs';
const dir='out/v4-public';
fs.mkdirSync(dir,{recursive:true});
for(const sub of ['sfx','brand','four-tabs-v4']){
 fs.mkdirSync(dir+'/'+sub,{recursive:true});
 for(const f of fs.readdirSync('public/'+sub))if(/\.(png|mp3)$/.test(f))fs.copyFileSync('public/'+sub+'/'+f,dir+'/'+sub+'/'+f);
}
fs.copyFileSync('public/music.mp3',dir+'/music.mp3');
const serveUrl=await bundle({entryPoint:path.resolve('src/clips/four-tabs-v4/entry.ts'),publicDir:path.resolve(dir)});
const opts={browserExecutable:'C:/Program Files/Google/Chrome/Application/chrome.exe',chromeMode:'chrome-for-testing',timeoutInMilliseconds:120000};
const browser=await openBrowser('chrome',opts);
try{
 const common={...opts,serveUrl,puppeteerInstance:browser};
 const composition=await selectComposition({...common,id:'four-tabs-v4'});
 const frames=fs.readFileSync('out/v4frames.txt','utf8').trim().split(',').map(Number);
 for(const [j,frame] of frames.entries()){
  await renderStill({...common,composition,frame,output:path.resolve('out/v4still-'+String(j).padStart(2,'0')+'.png')});
  console.log(j,frame);
 }
 await renderMedia({...common,composition,outputLocation:path.resolve('out/v4-sample.mp4'),codec:'h264',colorSpace:'bt709',crf:16,pixelFormat:'yuv420p',concurrency:3,frameRange:[frames[12]-20,frames[12]+69]});
}finally{await browser.close({silent:true})}

