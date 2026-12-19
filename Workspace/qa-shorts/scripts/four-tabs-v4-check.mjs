// Run after sos-rule-voice.py four-tabs-v4. Keep adjacent caption windows disjoint.
import fs from 'node:fs';
import assert from 'node:assert/strict';
const dir='src/clips/four-tabs-v4/';
const script=JSON.parse(fs.readFileSync(dir+'script.en.json'));
const t=JSON.parse(fs.readFileSync(dir+'timing.json'));
const stamp=f=>new Date(Math.round(f*1000/30)).toISOString().slice(11,23).replace('.',',');
const src=script.scenes.flatMap(s=>s.cues.map(c=>c.text)).join(' ');
assert.equal(src,t.captions.flatMap(c=>c.words.map(w=>w.w)).join(' '));
assert.equal(script.scenes.length,49);
assert.equal(t.items.length,202);
assert.deepEqual([...new Set(script.scenes.map(s=>s.meta.ch))],[0,1,2,3]);
assert(script.scenes.every((s,i)=>s.meta.ch===(i<30?0:i<37?1:i<43?2:3)));
for(const [i,c] of t.captions.entries()){
 if(i)c.from=Math.max(c.from,t.captions[i-1].to+1);
 assert(c.from<c.to && c.to<t.total);
}
fs.writeFileSync(dir+'timing.json',JSON.stringify(t,null,1)+'\n');
const srt=t.captions.map((c,i)=>(i+1)+'\n'+stamp(c.from)+' --> '+stamp(c.to+1)+'\n'+c.words.map(w=>w.w).join(' '));
fs.writeFileSync('out/four-tabs-v4.en.srt',srt.join('\n\n')+'\n');
const sample=[[1,0],[2,0],[2,1],[2,2],[2,3],[2,4],[2,5],[2,6],[3,1],[4,1],[4,2],[7,1],[8,1],[9,1],[13,1],[14,1],[17,1],[20,0],[23,0],[24,1],[26,1],[28,2],[30,1],[37,2],[43,2],[48,4]].map(([i,c])=>{
 const a=t.scenes[i].cues[c];return a.words.find(w=>['Send','click'].includes(w.w)&&i===28)?.s??a.start+Math.floor(a.dur*.53)
});
fs.writeFileSync('out/v4frames.txt',sample.join(','));
console.log(t.total,stamp(t.total),srt.length,[1,30,37,43,48].map(i=>stamp(t.scenes[i].start)));
