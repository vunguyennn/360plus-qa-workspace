import { FileBlob, SpreadsheetFile } from '@oai/artifact-tool';
import fs from 'node:fs/promises';
const dir='F:/Claude/Reports/SpecPacks/NAMCONV_Claude/';
const wb=await SpreadsheetFile.importXlsx(await FileBlob.load(dir+'Naming_Convention_Test_Cases_NAMCONV_DeviceDuplicateSafety_Partial.xlsx'));
const sh=wb.worksheets.getItem('Test Cases');
for(let row=108;row<=109;row++){
 const id=sh.getRange(`A${row}`).values[0][0], cell=sh.getRange(`F${row}`), lines=cell.values[0][0].split('\n');
 if(id!==`TC-NAMCONV-0${row-15}` || lines.length!==7) throw Error(id);
 lines[0]+=' Before changing settings, verify this specific Archive Move and retained Archived record and audit residue are authorized, and that settings restoration is safe. If not, record BLOCKED and stop without changes. If this exact scenario matches a current New/Active bug, record SKIPPED_ACTIVE_BUG and stop without changes.';
 lines[1]+=' If Save, reload or reread fails or settings state is uncertain, do not proceed or blindly retry. Reread actual settings if possible; restore originals and known view only when current state and restoration are known and safe. Save as needed, reload and reread; record unresolved if unverified, then stop.';
 lines[2]+=' If the entry or subject cannot be identified, record the blocker; close any unsaved wizard and verify closure before restoring settings and known view only when safe. Save as needed, reload and reread; record unresolved if closure or restoration is unverified, then stop.';
 lines[3]+=' If the scenario is not allowed or confirmation or destination cannot be completed safely, cancel without Save and verify wizard closure. If closure is unverified, record unresolved and stop without changing settings. Once closed, restore settings and known view only when safe, Save as needed, reload and reread; record unresolved if unverified, then stop.';
 lines[4]='5. Recheck exact active-bug exclusions and authorization. If the exact scenario now matches a New/Active bug, record SKIPPED_ACTIVE_BUG. If Save is disabled or the Archive Move is unauthorized or unsafe, record the actual blocker. In either no-Save branch cancel without Save and verify wizard closure; if closure is unverified, record unresolved and stop without changing settings. Once closed, reread the original subject ID and scope; restore settings and known view only when safe, Save as needed, reload and reread, record unresolved if unverified, and stop. In the separate authorized safe enabled-Save branch with no matching active bug, Save once. If completion is uncertain, do not retry or assume failure; safely close the wizard if possible and inspect original ID, destination and source for actual Active and Archived records. If closure, outcome or identity is unverified, record unresolved and stop without changing records or settings.';
 lines[5]='6. Find the destination Active and any source Archived records; record IDs, names and access and compare with the original ID without assuming the relationship. If the actual outcome or required identity cannot be established, record unresolved and stop without further changes.';
 lines[6]='7. Restore original Naming settings and known view only when safe; Save as needed, reload and reread. If restoration is unverified, record unresolved and stop. Retain approved records and record audit/history and archived-record residue.';
 cell.values=[[lines.join('\n')]];
}
const pic=await wb.render({sheetName:'Test Cases',range:'A108:G108',scale:0.5,format:'png'});
await fs.writeFile('F:/Claude/Workspace/namconv_dec07_artifact/archive_after.png',new Uint8Array(await pic.arrayBuffer()));
await (await SpreadsheetFile.exportXlsx(wb)).save(dir+'NAMCONV_ArchiveShort_artifact_rejected.xlsx');
console.log('changed 2');
