import { FileBlob, SpreadsheetFile } from '@oai/artifact-tool';
import fs from 'node:fs/promises';
const dir='F:/Claude/Reports/SpecPacks/NAMCONV_Claude/';
const wb=await SpreadsheetFile.importXlsx(await FileBlob.load(dir+'Naming_Convention_Test_Cases_NAMCONV_DeviceUniqueSafety_Partial.xlsx'));
const sh=wb.worksheets.getItem('Test Cases');
for(let row=103;row<=106;row++){
 const id=sh.getRange(`A${row}`).values[0][0], cell=sh.getRange(`F${row}`), lines=cell.values[0][0].split('\n');
 if(id!==`TC-NAMCONV-0${row-14}` || lines.length!==7) throw Error(id);
 lines[0]+=' Before changes, verify both fixtures are approved and the attempted edit and restoration of the original unique subject name are authorized and safe; otherwise record BLOCKED and stop without changes.';
 lines[1]+=' If Save, reload or reread fails or persisted settings are uncertain, do not proceed or blindly retry. Reread actual settings if possible; restore originals and known view only when current state and restoration are known and safe. Save as needed, reload and reread; record unresolved if unverified, then stop.';
 lines[2]+=' If the entry or subject cannot be identified, record the blocker, restore changed settings and known view only when safe, Save as needed, reload and reread; record unresolved if unverified, then stop.';
 lines[3]='4. Before entering the duplicate, recheck current exact active-bug exclusions. If this exact scenario matches a New/Active bug, record SKIPPED_ACTIVE_BUG; if an unsaved edit is open, cancel without Save and verify closure. If closure is unverified, record unresolved and stop without changing settings. Once closed, restore changed settings and known view only when safe, Save as needed, reload and reread; record unresolved if unverified, then stop. Otherwise in Overview > Device Details enter the reference Smartphone name and move focus away.';
 lines[4]='5. Record feedback and Save availability. If Save is disabled, the edit is unauthorized or restoration is unsafe, record the actual blocker, cancel without Save and verify closure; if closure is unverified, record unresolved and stop without changing settings. Cancellation alone does not prove server rejection. If Save is enabled and the edit and restoration are authorized and safe, Save once. If completion is uncertain, do not retry or assume failure; safely close the edit if possible, reload both recorded IDs and inspect actual names and scope. If closure, outcome or either identity is unverified, record unresolved and stop without changing records or settings. Otherwise reload and compare both IDs.';
 lines[5]='6. Compare subject and reference names by ID and preserve evidence. If the subject changed, restore its original unique name only through an authorized safe flow; Save, reload and reread both IDs. If identity, restoration or Save/reload/reread is unverified, record unresolved and stop without further changes. Retain fixtures.';
 lines[6]='7. Once safe, restore changed Naming settings and known view; Save as needed, reload and reread. If restoration is unverified, record unresolved and stop; record audit residue.';
 cell.values=[[lines.join('\n')]];
}
const pic=await wb.render({sheetName:'Test Cases',range:'A103:G103',scale:0.5,format:'png'});
await fs.writeFile('F:/Claude/Workspace/namconv_dec07_artifact/device_duplicate_after.png',new Uint8Array(await pic.arrayBuffer()));
await (await SpreadsheetFile.exportXlsx(wb)).save(dir+'NAMCONV_DeviceDuplicate_artifact_rejected.xlsx');
console.log('changed 4');
