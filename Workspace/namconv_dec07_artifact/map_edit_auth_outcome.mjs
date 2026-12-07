import { FileBlob, SpreadsheetFile } from '@oai/artifact-tool';
import fs from 'node:fs/promises';
const dir='F:/Claude/Reports/SpecPacks/NAMCONV_Claude/';
const wb=await SpreadsheetFile.importXlsx(await FileBlob.load(dir+'Naming_Convention_Test_Cases_NAMCONV_ArchiveSkipGuard_Partial.xlsx'));
const sh=wb.worksheets.getItem('Test Cases');
for(let n=57;n<=60;n++){
 const row=n+8, id=`TC-NAMCONV-${String(n).padStart(3,'0')}`;
 if(sh.getRange(`A${row}`).values[0][0]!==id) throw Error(id);
 const cell=sh.getRange(`F${row}`); let v=cell.values[0][0];
 const a='1. Open Settings > General > Naming Convention and record the original settings.';
 const b='1. Open Settings > General > Naming Convention and record the original settings and known view state. Before changing settings, confirm that the selected synthetic subject and reference are current-run case-owned fixtures or specifically approved existing fixtures, and that the settings change, duplicate edit and safe restoration are authorized. Record IDs, original names and scope and a safe restoration plan. If authorization, identity or safe restoration is unresolved, record BLOCKED and stop before changes.';
 const c='If no active bug applies but Save is disabled, the attempted edit is unauthorized, or authorized restoration is unsafe or unavailable, record the observed blocker without claiming server rejection, cancel without Save and verify the edit form closed.';
 const d='If no active bug applies and Save is disabled, record the UI blocking and preserve evidence; server-side rejection is unverified. If Save is enabled but the attempted edit or restoration is unauthorized or unsafe, record BLOCKED before Save. In either case, cancel without Save and verify the edit form closed.';
 if(v.split(a).length!==2 || v.split(c).length!==2) throw Error(`unexpected ${id}`);
 cell.values=[[v.replace(a,b).replace(c,d)]];
}
wb.recalculate();
let pic=await wb.render({sheetName:'Test Cases',range:'A65:G65',scale:0.5,format:'png'});
await fs.writeFile('F:/Claude/Workspace/namconv_dec07_artifact/map_edit_auth_outcome.png',new Uint8Array(await pic.arrayBuffer()));
await (await SpreadsheetFile.exportXlsx(wb)).save(dir+'NAMCONV_MapEditAuth_artifact_working.xlsx');
console.log('Updated four Map edit Steps');
