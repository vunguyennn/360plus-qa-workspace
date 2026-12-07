import { FileBlob, SpreadsheetFile } from '@oai/artifact-tool';
import fs from 'node:fs/promises';
const dir='F:/Claude/Reports/SpecPacks/NAMCONV_Claude/';
const wb=await SpreadsheetFile.importXlsx(await FileBlob.load(dir+'Naming_Convention_Test_Cases_NAMCONV_MoveManageEntryPreserved_Partial.xlsx'));
const sh=wb.worksheets.getItem('Test Cases');
for(let n=235;n<=298;n++){
  const row=n+19, id=`TC-NAMCONV-${n}`, cell=sh.getRange(`F${row}`);
  if(sh.getRange(`A${row}`).values[0][0]!==id) throw Error(id);
  let v=cell.values[0][0];
  const old='In that unavailable branch, restore any changed settings and known view state only when safe;';
  if(v.split(old).length!==2) throw Error(`unexpected entry ${id}`);
  v=v.replace(old,'In that unavailable branch, if a dialog opened, close it safely without Save and verify it closed. If closure or actual state is uncertain, record unresolved and stop without changing settings. Otherwise restore any changed settings and known view state only when safe;');
  cell.values=[[v]];
}
wb.recalculate();
const pic=await wb.render({sheetName:'Test Cases',range:'A254:G254',scale:0.5,format:'png'});
await fs.writeFile('F:/Claude/Workspace/namconv_dec07_artifact/move_map_dashboard_entry.png',new Uint8Array(await pic.arrayBuffer()));
await (await SpreadsheetFile.exportXlsx(wb)).save(dir+'NAMCONV_MoveMapDashboardEntry_artifact_rejected.xlsx');
console.log('64 Move Map/Dashboard entry Steps revised');
