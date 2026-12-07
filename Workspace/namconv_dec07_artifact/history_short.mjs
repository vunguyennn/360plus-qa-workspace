import { FileBlob, SpreadsheetFile } from '@oai/artifact-tool';
import fs from 'node:fs/promises';
const dir='F:/Claude/Reports/SpecPacks/NAMCONV_Claude/';
const wb=await SpreadsheetFile.importXlsx(await FileBlob.load(dir+'Naming_Convention_Test_Cases_NAMCONV_DownstreamMoreSafety_Partial.xlsx'));
const sh=wb.worksheets.getItem('Test Cases');
for(let row=119;row<=122;row++){
 const id=sh.getRange(`A${row}`).values[0][0], cell=sh.getRange(`F${row}`), lines=cell.values[0][0].split('\n');
 if(id!==`TC-NAMCONV-${row-18}` || lines.length!==4) throw Error(id);
 lines[0]+=' If the required existing record or its identity is unavailable, record NOT TESTED and stop before changing the device. Do not generate notifications.';
 lines[1]='2. Verify the fixture, rename and restoration of its original unique name are authorized and safe; otherwise record BLOCKED and stop without changes. Enter a distinct unused AI_QA_TEST_ name. If Save is disabled or unauthorized, record the blocker, cancel without Save and verify edit closure; if closure is unverified, record unresolved and stop. If enabled and authorized, Save once. If completion is uncertain, do not retry or assume failure; safely close the edit if possible. Inspect the recorded device ID, actual name and scope after closure or completion. If closure, identity or outcome is unverified, record unresolved and stop without further changes. If no rename occurred, record the blocker and stop. Otherwise reload and reread the renamed device by ID.';
 lines[3]='4. Restore the original name only through the authorized safe flow; Save, reload and reread the same device ID. If identity, safety or restoration cannot be verified, record unresolved and stop without further changes. Retain the fixture and record audit residue; do not send or generate notifications.';
 cell.values=[[lines.join('\n')]];
}
const pic=await wb.render({sheetName:'Test Cases',range:'A119:G119',scale:0.5,format:'png'});
await fs.writeFile('F:/Claude/Workspace/namconv_dec07_artifact/history_after.png',new Uint8Array(await pic.arrayBuffer()));
await (await SpreadsheetFile.exportXlsx(wb)).save(dir+'NAMCONV_HistoryShort_artifact_rejected.xlsx');
console.log('changed 4');
