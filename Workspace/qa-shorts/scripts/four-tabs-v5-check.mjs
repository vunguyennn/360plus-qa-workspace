// Run after sos-rule-voice.py four-tabs-v5. Keep adjacent caption windows disjoint.
import fs from 'node:fs';
import assert from 'node:assert/strict';
const dir='src/clips/four-tabs-v5/';
const script=JSON.parse(fs.readFileSync(dir+'script.en.json'));
const t=JSON.parse(fs.readFileSync(dir+'timing.json'));
const stamp=f=>new Date(Math.round(f*1000/30)).toISOString().slice(11,23).replace('.',',');
const src=script.scenes.flatMap(s=>s.cues.map(c=>c.text)).join(' ');
assert.equal(src,t.captions.flatMap(c=>c.words.map(w=>w.w)).join(' '));
assert.equal(script.scenes.length,22);
assert.equal(t.items.length,115);
assert(script.scenes.every((s,i)=>s.meta.tab===(i===0?'Intro':i<10?'Command':i<13?'Log':i<18?'Collects':i<21?'Files':'Recap')));
for(const [i,c] of t.captions.entries()){
 if(i)c.from=Math.max(c.from,t.captions[i-1].to+1);
 assert(c.from<c.to && c.to<t.total);
}
fs.writeFileSync(dir+'timing.json',JSON.stringify(t,null,1)+'\n');
const srt=t.captions.map((c,i)=>(i+1)+'\n'+stamp(c.from)+' --> '+stamp(c.to+1)+'\n'+c.words.map(w=>w.w).join(' '));
fs.writeFileSync('out/four-tabs-v5.en.srt',srt.join('\n\n')+'\n');
const sample=t.scenes.flatMap(s=>s.cues.map(c=>c.start+Math.floor(c.dur*.71)));
fs.writeFileSync('out/v5frames.txt',sample.join(','));
console.log(t.total,stamp(t.total),srt.length,[1,10,13,18,21].map(i=>stamp(t.scenes[i].start)));
