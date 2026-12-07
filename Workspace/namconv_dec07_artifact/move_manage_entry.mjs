import { FileBlob, SpreadsheetFile } from '@oai/artifact-tool';
import fs from 'node:fs/promises';
const dir='F:/Claude/Reports/SpecPacks/NAMCONV_Claude/';
const wb=await SpreadsheetFile.importXlsx(await FileBlob.load(dir+'Naming_Convention_Test_Cases_NAMCONV_MoveSettingsGuard_Partial.xlsx'));
const sh=wb.worksheets.getItem('Test Cases');
for(let n=203;n<=234;n++){
  const row=n+19, id=`TC-NAMCONV-${n}`, cell=sh.getRange(`F${row}`);
  if(sh.getRange(`A${row}`).values[0][0]!==id) throw Error(id);
  let v=cell.values[0][0];
  const old='Open Manage > Devices > subject Quick Actions > Move Device; choose ';
  if(v.split(old).length!==2) throw Error(`unexpected entry ${id}`);
  v=v.replace(old,'Open Manage > Devices > subject Quick Actions > Move Device. If the subject or Move entry is unavailable, record BLOCKED. If a dialog opened, close it safely without Save and verify it closed; if closure or actual state is uncertain, record unresolved and stop without changing settings. Otherwise restore changed settings and view only when safe, Save as needed, reload and reread; stop this case. If entry is available, choose ');
  cell.values=[[v]];
}
wb.recalculate();
const pic=await wb.render({sheetName:'Test Cases',range:'A222:G222',scale:0.5,format:'png'});
await fs.writeFile('F:/Claude/Workspace/namconv_dec07_artifact/move_manage_entry.png',new Uint8Array(await pic.arrayBuffer()));
await (await SpreadsheetFile.exportXlsx(wb)).save(dir+'Naming_Convention_Test_Cases_NAMCONV_MoveManageEntry_Partial.xlsx');
console.log('32 Move Manage entry Steps revised');
