import { FileBlob, SpreadsheetFile } from '@oai/artifact-tool';
import fs from 'node:fs/promises';
const dir='F:/Claude/Reports/SpecPacks/NAMCONV_Claude/';
const wb=await SpreadsheetFile.importXlsx(await FileBlob.load(dir+'Naming_Convention_Test_Cases_NAMCONV_ArchiveShortSafety_Partial.xlsx'));
const sh=wb.worksheets.getItem('Test Cases');
const cases=[
 [111,'TC-NAMCONV-095',[
 '1. Record the synthetic device ID, original name and Manage list search/filter state. Before changing anything, verify the fixture, rename and restoration of its original name are authorized and safe; otherwise record BLOCKED and stop.',
 '2. Open Device Details and enter a distinct unused AI_QA_TEST_ name. If Save is disabled or the edit is unauthorized, record the blocker, cancel without Save and verify the edit closed; if closure is unverified, record unresolved and stop without changes. If Save is enabled and authorized, Save once. If completion is uncertain, do not retry or assume failure; safely close the edit if possible. Inspect the recorded ID, actual name and scope after closure or completion. If closure, identity or outcome is unverified, record unresolved and stop without further changes. If no rename occurred, record the blocker, restore known list state only when safe, verify it and stop. If the rename occurred, record the ID and saved name before reloading the list.',
 '3. Open Manage > Devices, locate the same ID and compare its displayed name with Device Details before and after reload. If the ID cannot be established, record unresolved and stop without changing records or view state.',
 '4. Restore the original name only through the authorized safe flow; Save, reload and reread the same ID. If identity, safety or restoration cannot be verified, record unresolved and stop without further changes. Once safe, restore known list search/filter state, reread it and record audit residue.'
 ]],
 [112,'TC-NAMCONV-096',[
 '1. Record the subject ID, original name and list search/filter state. Verify the fixture, rename and restoration of its original name are authorized and safe; otherwise record BLOCKED and stop without changes. Enter a distinct unused AI_QA_TEST_ name. If Save is disabled or unauthorized, cancel without Save, verify edit closure and record the blocker; if closure is unverified, record unresolved and stop. If enabled and authorized, Save once. If completion is uncertain, do not retry or assume failure; safely close the edit if possible. Inspect the recorded ID, name and scope after closure or completion. If closure, identity or outcome is unverified, record unresolved and stop without further changes. If no rename occurred, restore the known view only when safe, verify it and stop. Otherwise reread the renamed subject after reload.',
 '2. Filter Manage > Devices to the subject and record its ID/name and export scope. If the ID or scope cannot be established, record unresolved and stop without exporting or changing the record.',
 '3. Verify CSV is offered; if unavailable, record the format as NOT TESTED and continue to cleanup without exporting.',
 '4. If CSV is available, obtain the required download authorization before exporting. If authorization is unavailable, record BLOCKED and continue to cleanup without downloading. If authorized, export CSV and compare the subject identity and name field with Device Details and the list using the export verification workflow.',
 '5. Handle any downloaded file per the export verification workflow. Restore the original name only through the authorized safe flow; Save, reload and reread the same ID. If identity, safety or restoration is unverified, record unresolved and stop without further record or view changes. Once safe, restore the known list state and verify it; record audit residue.'
 ]]
];
for(const [row,id,lines] of cases){ if(sh.getRange(`A${row}`).values[0][0]!==id) throw Error(id); sh.getRange(`F${row}`).values=[[lines.join('\n')]]; }
const pic=await wb.render({sheetName:'Test Cases',range:'A112:G112',scale:0.5,format:'png'});
await fs.writeFile('F:/Claude/Workspace/namconv_dec07_artifact/downstream_after.png',new Uint8Array(await pic.arrayBuffer()));
await (await SpreadsheetFile.exportXlsx(wb)).save(dir+'NAMCONV_DownstreamShort_artifact_rejected.xlsx');
console.log('changed 2');
