import { FileBlob, SpreadsheetFile } from '@oai/artifact-tool';
import fs from 'node:fs/promises';
const dir='F:/Claude/Reports/SpecPacks/NAMCONV_Claude/';
const wb=await SpreadsheetFile.importXlsx(await FileBlob.load(dir+'Naming_Convention_Test_Cases_NAMCONV_MoveFixtureCleanup_Partial.xlsx'));
const sh=wb.worksheets.getItem('Test Cases');
let count=0;
for(let n=208;n<=296;n+=8){
 const row=n+19;
 if(sh.getRange(`A${row}`).values[0][0]!==`TC-NAMCONV-${n}`) throw Error(`ID ${n}`);
 const cell=sh.getRange(`F${row}`), v=cell.values[0][0];
 const old='Once closure is verified, restore changed settings and known view safely with Save, reload and reread; record unresolved if restoration cannot be verified.';
 const replacement='Once closure is verified, reload and inspect subject and reference by their recorded IDs, names and scopes and check for any identifiable archive result. If identity or actual state is uncertain or changed, record the state and archive/audit residue, stop without changing records or settings, and follow up on the authorized cleanup plan. If the recorded state is unchanged and restoration is safe, restore changed settings and known view with Save, reload and reread; record unresolved if restoration cannot be verified.';
 if(!v.includes('complete its confirmation') || v.split(old).length!==2) throw Error(`branch ${n}`);
 cell.values=[[v.replace(old,replacement)]]; count++;
}
if(count!==12) throw Error(`count ${count}`);
wb.recalculate();
const pic=await wb.render({sheetName:'Test Cases',range:'A227:G227',scale:0.5,format:'png'});
await fs.writeFile('F:/Claude/Workspace/namconv_dec07_artifact/move_archive_skip_guard.png',new Uint8Array(await pic.arrayBuffer()));
await (await SpreadsheetFile.exportXlsx(wb)).save(dir+'NAMCONV_ArchiveSkip_artifact_working.xlsx');
console.log(`Updated ${count} archive skip branches`);
