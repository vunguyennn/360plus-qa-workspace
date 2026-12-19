const fs=require('node:fs'),ts=require('typescript');
for (const ext of ['.tsx','.ts']) require.extensions[ext]=(m,f)=>m._compile(ts.transpileModule(fs.readFileSync(f,'utf8'),{compilerOptions:{jsx:ts.JsxEmit.React,module:ts.ModuleKind.CommonJS,esModuleInterop:true,target:ts.ScriptTarget.ES2020}}).outputText,f);
require('./smartphone-four-tabs.tsx');

