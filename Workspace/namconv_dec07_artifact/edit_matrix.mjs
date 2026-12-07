import { FileBlob, SpreadsheetFile } from '@oai/artifact-tool';
import fs from 'node:fs/promises';
const dir='F:/Claude/Reports/SpecPacks/NAMCONV_Claude/';
const wb=await SpreadsheetFile.importXlsx(await FileBlob.load(dir+'Naming_Convention_Test_Cases_NAMCONV_EditOffCleanup_Partial.xlsx'));
const sh=wb.worksheets.getItem('Test Cases');
const restore='Restore changed settings and known view only when safe; Save as needed, reload and reread. Record unresolved if state or restoration is unverified, then stop.';
for(let row=141;row<=156;row++){
 const n=row-18,id=`TC-NAMCONV-${n}`,cell=sh.getRange(`F${row}`);
 if(sh.getRange(`A${row}`).values[0][0]!==id) throw Error(id);
 const lines=cell.values[0][0].split('\n'); if(lines.length!==7) throw Error(id);
 const v=(n-123)%4, dup=v===1||v===3;
 lines[0]+=' Before changes, verify that the fixtures, edit and restoration of the original unique subject name are authorized and safe; otherwise record BLOCKED and stop without changes.';
 lines[1]+=' If settings Save, reload or reread fails or its outcome is uncertain, do not proceed or blindly retry; reread actual settings if possible. '+restore;
 lines[2]+=' If the subject, entry or control is unavailable, record the blocker. Cancel any unsaved edit and verify closure; if closure is unverified, record unresolved and stop without changing settings. Once closed, '+restore;
 if(dup) lines[3]='4. Before entering the duplicate, recheck current exact active-bug exclusions. If this exact scenario matches a New/Active bug, record SKIPPED_ACTIVE_BUG, cancel any unsaved edit and verify closure; if closure is unverified, record unresolved and stop without changing settings. Once closed, '+restore+' Otherwise enter the reference name and blur; record feedback and Save availability.';
 const save='If Save is disabled, unauthorized or unsafe, record the blocker, cancel without Save and verify closure; if closure is unverified, record unresolved and stop without changing settings. Once closed, inspect both IDs and actual names/scope; if either identity or outcome is unknown or an unexpected change occurred, record unresolved and stop without further changes. If no change occurred, '+restore+' If Save is enabled, authorized and safe, Save once. If completion is uncertain, do not retry or assume failure; safely close the edit if possible and reload both IDs. If closure, outcome or identity is unverified, record unresolved and stop without changing records or settings.';
 if(v===1){
  lines[4]='5. Record the duplicate validation and Save availability. If duplicate Save is unexpectedly enabled, do not submit it; record persistence unverified, cancel without Save and verify closure. If closure is unverified, record unresolved and stop without changing settings. Once closed, inspect both IDs and actual names/scope; if identity or outcome is unverified or a change occurred, record unresolved and stop without changing settings. Otherwise '+restore+' If duplicate input is blocked, cancel without Save, verify closure and inspect the original subject and reference IDs and names. Cancellation alone does not prove server rejection. If closure or either identity/outcome is unverified or a change occurred, record unresolved and stop without changing settings. Reopen the subject; if the entry is unavailable, record the blocker and '+restore+' Otherwise enter a distinct unused AI_QA_TEST_ name. '+save;
 }else lines[4]='5. '+save;
 lines[5]='6. Reload and inspect subject and reference by recorded IDs, names and scope. If edit closure, either identity or actual outcome is unverified, record unresolved and stop without changing records or settings; do not infer persistence.';
 if(v!==3) lines[6]='7. If the subject name changed, restore its original unique name only through an authorized safe flow; Save, reload and reread both IDs. If identity, restoration or Save/reload/reread is unverified, record unresolved and stop without changing settings. If unchanged, do not Save a name restoration. Once safe, restore changed settings and known view as needed; Save, reload and reread, record unresolved if unverified, retain fixtures and record audit/history residue.';
 cell.values=[[lines.join('\n')]];
}
const pic=await wb.render({sheetName:'Test Cases',range:'A142:G142',scale:0.5,format:'png'});
await fs.writeFile('F:/Claude/Workspace/namconv_dec07_artifact/edit_matrix_after.png',new Uint8Array(await pic.arrayBuffer()));
await (await SpreadsheetFile.exportXlsx(wb)).save(dir+'NAMCONV_EditMatrix_artifact_rejected.xlsx');
console.log('changed 16');
