import { FileBlob, SpreadsheetFile } from '@oai/artifact-tool';
import fs from 'node:fs/promises';
const dir='F:/Claude/Reports/SpecPacks/NAMCONV_Claude/';
const wb=await SpreadsheetFile.importXlsx(await FileBlob.load(dir+'Naming_Convention_Test_Cases_NAMCONV_MoveEntryGuard_Partial.xlsx'));
const sh=wb.worksheets.getItem('Test Cases');
for(let n=203;n<=298;n++){
 const row=n+19, id=`TC-NAMCONV-${n}`, cell=sh.getRange(`F${row}`);
 if(sh.getRange(`A${row}`).values[0][0]!==id) throw Error(id);
 let v=cell.values[0][0];
 const lines=v.split('\n');
 if(!lines[0].startsWith('1. Identify an authorized synthetic ')||!lines[1].startsWith('2. ')) throw Error(id);
 lines[0]+=' Before changing settings or proceeding with Move or Archive, confirm authorization for the selected case-owned current-run fixtures (or a specifically approved existing fixture), settings changes, the planned action and cleanup. Record an authorized safe cleanup plan for the subject’s original name and scope and any archive residue; do not assume a reverse Move is available. If authorization or safe cleanup is unresolved, record BLOCKED before making changes.';
 cell.values=[[lines.join('\n')]];
}
wb.recalculate();
const pic=await wb.render({sheetName:'Test Cases',range:'A222:G222',scale:0.5,format:'png'});
await fs.writeFile('F:/Claude/Workspace/namconv_dec07_artifact/move_fixture_authorization.png',new Uint8Array(await pic.arrayBuffer()));
await (await SpreadsheetFile.exportXlsx(wb)).save(dir+'NAMCONV_MoveFixtureAuthorization_artifact_rejected.xlsx');
console.log('96 Move fixture authorization Steps revised');
