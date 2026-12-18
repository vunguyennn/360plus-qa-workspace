const fs=require('fs'),ts=require('typescript'),assert=require('node:assert');
require.extensions['.ts']=require.extensions['.tsx']=(m,f)=>m._compile(ts.transpileModule(fs.readFileSync(f,'utf8'),{compilerOptions:{jsx:ts.JsxEmit.React,module:ts.ModuleKind.CommonJS,esModuleInterop:true,target:ts.ScriptTarget.ES2020}}).outputText,f);
const {trace}=require('../src/clips/smartphone-overview/Avenue.tsx');
const {Collects}=require('../src/clips/smartphone-overview/Examples.tsx');
const React=require('react'),{renderToStaticMarkup}=require('react-dom/server');
const t=require('../src/clips/smartphone-overview/timing.json');
let start=t.scenes[2].cues[7].words[0].s;
let end=t.scenes[2].cues[13].words.find(w=>w.w==='stops').s,prev,streets=new Set(),speeds=new Set();
for(let j=start;j<t.scenes[2].end;j++){
 const a=trace(j-start,end-start);
 if(prev)assert(a.p>=prev.p && +a.lat<=+prev.lat && +a.lon<=+prev.lon);
 assert((a.stop&&a.speed===0)===(j>=end));
 if(!prev)assert(Math.abs(a.p*241)<1,"Start within a metre of the intersection"); if(j>=end)assert.equal(a.p,1);
 streets.add(a.street);speeds.add(a.speed);prev=a;
}
assert.deepEqual([...streets],[63,62,61,60]);
console.log(start,end,'street sequence',...streets,'mph range',Math.min(...speeds),Math.max(...speeds));
for(let q=0;q<6;q++){
 const result=renderToStaticMarkup(React.createElement('svg',null,React.createElement(Collects,{q,f:50})));
 assert.equal((result.match(/>Live</g)||[]).length,q<4?1:0);
 assert(!result.includes('SOS'));
}
console.log('Checked all six Collects grid states');
