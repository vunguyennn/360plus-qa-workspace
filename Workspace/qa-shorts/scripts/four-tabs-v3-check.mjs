// Run after sos-rule-voice.py four-tabs-v3. Keep adjacent caption windows disjoint.
import fs from 'node:fs';
import assert from 'node:assert/strict';
const dir='src/clips/four-tabs-v3/';
const script=JSON.parse(fs.readFileSync(dir+'script.en.json'));
const t=JSON.parse(fs.readFileSync(dir+'timing.json'));
const stamp=f=>new Date(Math.round(f*1000/30)).toISOString().slice(11,23).replace('.',',');
const src=script.scenes.flatMap(s=>s.cues.map(c=>c.text)).join(' ');
assert.equal(src,t.captions.flatMap(c=>c.words.map(w=>w.w)).join(' '));
assert.equal(script.scenes.length,49);
assert.equal(t.items.length,199);
assert.deepEqual([...new Set(script.scenes.map(s=>s.meta.ch))],[0,1,2,3]);
assert(script.scenes.every((s,i)=>s.meta.ch===(i<30?0:i<37?1:i<43?2:3)));
for(const [i,c] of t.captions.entries()){
 if(i)c.from=Math.max(c.from,t.captions[i-1].to+1);
 assert(c.from<c.to && c.to<t.total);
}
fs.writeFileSync(dir+'timing.json',JSON.stringify(t,null,1)+'\n');
const srt=t.captions.map((c,i)=>(i+1)+'\n'+stamp(c.from)+' --> '+stamp(c.to+1)+'\n'+c.words.map(w=>w.w).join(' '));
fs.writeFileSync('out/four-tabs-v3.en.srt',srt.join('\n\n')+'\n');
const sample=[0,6,7,8,9,24,25,26,28,30,32,37,43,48].map(i=>t.scenes[i].cues.at(-1).start+25);
sample.push(t.total-39);
for (const [i,c] of [[13,0],[14,2],[17,1],[20,0],[23,0],[26,1],[28,2],[37,2],[14,1]]) {
 const cue=t.scenes[i].cues[c];
 const key=cue.words.find(w=>w.w==='Send'||w.w==='click');
 sample.push(key?key.s:cue.start+Math.floor(cue.dur*.62));
}
fs.writeFileSync('out/v3frames.txt',sample.join(','));
console.log(t.total, stamp(t.total),srt.length, [1,30,37,43,48].map(i=>stamp(t.scenes[i].start)));
for (const i of [26,28,33,39,44,46])console.log(t.scenes[i].cues.map(c=>c.words.map(w=>w.w+'@'+w.s).join(' ')).join('\n'));
