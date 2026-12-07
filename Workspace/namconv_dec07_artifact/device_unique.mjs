import { FileBlob, SpreadsheetFile } from '@oai/artifact-tool';
import fs from 'node:fs/promises';
const dir='F:/Claude/Reports/SpecPacks/NAMCONV_Claude/';
const wb=await SpreadsheetFile.importXlsx(await FileBlob.load(dir+'Naming_Convention_Test_Cases_NAMCONV_MapRestoreGuard_Partial.xlsx'));
const sh=wb.worksheets.getItem('Test Cases');
for(let row=99;row<=102;row++){
 const id=sh.getRange(`A${row}`).values[0][0], cell=sh.getRange(`F${row}`), lines=cell.values[0][0].split('\n');
 if(id!==`TC-NAMCONV-0${row-14}` || lines.length!==7) throw Error(id);
 lines[0]+=' Before changes, verify the subject and reference are approved and that the edit and restoration of the original unique subject name are authorized and safe; otherwise record BLOCKED and stop without changes.';
 lines[1]+=' If Save, reload or reread fails or persisted settings are uncertain, do not proceed or blindly retry. Reread actual settings if possible; restore originals and known view only when current state and restoration are known and safe. Save as needed, reload and reread; record unresolved if unverified, and stop this case.';
 lines[2]+=' If the entry or subject cannot be identified, record the blocker, restore changed settings and known view only when safe, Save as needed, reload and reread; record unresolved if unverified, and stop.';
 lines[4]='5. If Save is disabled or the edit is unauthorized, record the blocker, cancel the unsaved edit and verify closure; if closure is unverified, record unresolved and stop without changing settings. If enabled and authorized, Save once. If completion is uncertain, do not retry or assume failure; safely close the edit if possible, then reload and inspect the recorded subject ID and scope. If closure, identity or outcome cannot be established, record unresolved and stop without changing records or settings. Otherwise reload and reread the actual subject name by ID.';
 lines[5]='6. If the subject name changed, restore its original unique name only through an authorized safe flow; Save, reload and reread by ID. If identity, restoration or Save/reload/reread is unverified, record unresolved and stop without further changes. Once safe, restore changed Naming settings by Save, reload and reread.';
 lines[6]='7. Restore known view state only when safe and verify it; record unresolved if restoration is unverified. Retain fixtures and record audit residue.';
 cell.values=[[lines.join('\n')]];
}
const pic=await wb.render({sheetName:'Test Cases',range:'A99:G99',scale:0.5,format:'png'});
await fs.writeFile('F:/Claude/Workspace/namconv_dec07_artifact/device_unique_after.png',new Uint8Array(await pic.arrayBuffer()));
await (await SpreadsheetFile.exportXlsx(wb)).save(dir+'NAMCONV_DeviceUnique_artifact_rejected.xlsx');
console.log('changed 4');
