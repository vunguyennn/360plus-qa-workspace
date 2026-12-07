import { FileBlob, SpreadsheetFile } from '@oai/artifact-tool';
import fs from 'node:fs/promises';
const dir='F:/Claude/Reports/SpecPacks/NAMCONV_Claude/';
const wb=await SpreadsheetFile.importXlsx(await FileBlob.load(dir+'Naming_Convention_Test_Cases_NAMCONV_TeamEditSafety_Partial.xlsx'));
const sh=wb.worksheets.getItem('Test Cases');
const restore='Restore changed settings and recorded Team search only when safe; Save as needed, reload and reread. If unverified, record unresolved. Stop.';
const cancel='Cancel any unsaved edit and verify closure; if unverified, record unresolved and stop without changing settings. Once closed, ';
const save='Recheck exact active-bug exclusions. For an exact New/Active bug record SKIPPED_ACTIVE_BUG; for disabled, unauthorized or unsafe Save record the blocker. In either no-Save branch cancel and verify closure; if unverified, record unresolved and stop without changing settings. Inspect both IDs and actual names/scope; if identity/outcome is unverified or an unexpected change occurred, record unresolved and stop. If unchanged, '+restore+' Otherwise Save once only when enabled, authorized and safe. If completion is uncertain, do not retry or assume failure; safely close the edit if possible and reload both IDs. If closure, identity or outcome is unverified, record unresolved and stop without further changes.';
for(const [row,n] of [[193,175],[194,176],[195,177]]){
 const id=`TC-NAMCONV-${n}`,cell=sh.getRange(`F${row}`),l=cell.values[0][0].split('\n');
 if(sh.getRange(`A${row}`).values[0][0]!==id || l.length!==(n===176?10:9)) throw Error(id);
 l[0]='1. Before preparing fixtures or changing settings, verify both current-run synthetic fixtures, the edit and restoration of the original unique subject name are authorized and safe; otherwise record BLOCKED and stop without changes. '+l[0].slice(3);
 if(n===176) l[0]='1. Before changes, verify fixture preparation, edit and original-name restoration are authorized and safe; otherwise record BLOCKED and stop. Prepare current-run Smartphone reference AI_QA_TEST_NAMCONV_REF and subject AI_QA_TEST_NAMCONV_OLD.';
 l[2]+=' If settings Save, reload or reread fails or its outcome is uncertain, do not proceed or blindly retry; reread actual settings if possible. '+restore;
 l[3]='4. Open the subject Smartphone Device Details through Team and locate Device Name edit. If the specified Team entry or editable name is unavailable, record BLOCKED under Q-030; do not substitute another entry or infer persistence. '+cancel+restore;
 if(n===176){
  l[4]='5. Before entering the duplicate, recheck current exact active-bug exclusions. If the exact scenario matches a New/Active bug, record SKIPPED_ACTIVE_BUG; '+cancel+restore+' Otherwise enter AI_QA_TEST_NAMCONV_REF as the subject name.';
  l[5]='6. Record duplicate feedback and Save availability; cancellation does not prove server rejection. Recheck exact active-bug exclusions. For an exact New/Active bug record SKIPPED_ACTIVE_BUG, cancel and verify closure; if unverified, record unresolved and stop without changing settings. Once closed, '+restore+' If Save is disabled, cancel and verify closure; if unverified, record unresolved and stop without changing settings. If enabled but unauthorized or unsafe, record the blocker, cancel and verify closure; if unverified, record unresolved and stop. Once closed, '+restore+' If enabled, authorized and safe, Save once. If completion is uncertain, do not retry or assume failure; safely close if possible and reload both IDs. If closure, identity or outcome is unverified, record unresolved and stop without further changes.';
  l[6]='7. Verify edit closure, reload and inspect both IDs, names and scope. If closure, identity or outcome is unverified, the reference changed or the subject has an unexpected third name, record unresolved and stop without changes. If a duplicate persisted, restore the original unique subject name through an authorized safe Save, reload and reread both IDs; if unverified, record unresolved and stop without restoring settings.';
  l[7]='8. Reopen the same Team subject and enter AI_QA_TEST_NAMCONV_NEW. If the entry is unavailable, record Q-030 and '+restore+' Otherwise '+save;
  l[8]='9. Verify edit closure, reload and reopen both devices by ID; if closure, identity or outcome is unverified, record unresolved and stop without changes.';
 }else{
  l[5]='6. '+save;
  l[6]='7. Verify edit closure and reload; if closure is unverified, record unresolved and stop without changing settings.';
  l[7]='8. Reopen both devices by ID; if either identity or actual outcome is unverified, record unresolved and stop without changes.';
 }
 const last=l.length-1;
 l[last]=`${last+1}. Compare both IDs and names; if identity or outcome is unknown, record unresolved and stop. If unchanged, do not Save a name restoration. If changed, restore the original unique name through an authorized safe Save, reload and reread both IDs. If unverified, record unresolved and stop without restoring settings. Once safe, restore changed settings and Team search as needed; Save, reload and reread, record unresolved if unverified, retain fixtures and record audit residue.`;
 cell.values=[[l.join('\n')]];
}
const pic=await wb.render({sheetName:'Test Cases',range:'A194:G194',scale:0.5,format:'png'});
await fs.writeFile('F:/Claude/Workspace/namconv_dec07_artifact/team_smartphone_after.png',new Uint8Array(await pic.arrayBuffer()));
await (await SpreadsheetFile.exportXlsx(wb)).save(dir+'NAMCONV_TeamSmartphone_artifact_rejected.xlsx');
console.log('changed 3');
