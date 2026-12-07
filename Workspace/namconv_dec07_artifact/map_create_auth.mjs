import { FileBlob, SpreadsheetFile } from '@oai/artifact-tool';
import fs from 'node:fs/promises';
const dir='F:/Claude/Reports/SpecPacks/NAMCONV_Claude/';
const wb=await SpreadsheetFile.importXlsx(await FileBlob.load(dir+'Naming_Convention_Test_Cases_NAMCONV_MapEditAuth_Partial.xlsx'));
const sh=wb.worksheets.getItem('Test Cases');
for(let n=52;n<=55;n++){
 let row=n+8,id=`TC-NAMCONV-${String(n).padStart(3,'0')}`;
 if(sh.getRange(`A${row}`).values[0][0]!==id) throw Error(id);
 let cell=sh.getRange(`F${row}`),v=cell.values[0][0];
 let a='1. Open Settings > General > Naming Convention and record the original settings.';
 let b='1. Open Settings > General > Naming Convention and record the original settings and known view state. Before changing settings, confirm that the reference is a current-run case-owned synthetic fixture or a specifically approved existing fixture, and that the settings changes, unsaved creation attempt and safe cleanup are authorized. Record the reference ID, name and Project scope and a safe restoration plan. If authorization, identity, scope or safe restoration is unresolved, record BLOCKED and stop before changes.';
 let c='3. Open Manage > Map Elements and record the existing search.';
 let d='3. Open Manage > Map Elements and record the existing search. Locate the reference by its recorded ID and verify its name and Project scope before opening the create form. If it cannot be verified, record BLOCKED, restore changed settings and known search only when safe, Save as needed, reload and reread; record unresolved if restoration is unverified, then stop.';
 if(v.split(a).length!==2||v.split(c).length!==2)throw Error(id);
 cell.values=[[v.replace(a,b).replace(c,d)]];
}
wb.recalculate();
const pic=await wb.render({sheetName:'Test Cases',range:'A60:G60',scale:0.5,format:'png'});
await fs.writeFile('F:/Claude/Workspace/namconv_dec07_artifact/map_create_auth.png',new Uint8Array(await pic.arrayBuffer()));
await (await SpreadsheetFile.exportXlsx(wb)).save(dir+'NAMCONV_MapCreateAuth_artifact_working.xlsx');
console.log('Updated four Map create Steps');
