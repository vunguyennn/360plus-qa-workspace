import { FileBlob, SpreadsheetFile } from '@oai/artifact-tool';
import fs from 'node:fs/promises';
const dir='F:/Claude/Reports/SpecPacks/NAMCONV_Claude/';
const wb=await SpreadsheetFile.importXlsx(await FileBlob.load(dir+'Naming_Convention_Test_Cases_NAMCONV_TeamSmartphoneSafety_Partial.xlsx'));
const sh=wb.worksheets.getItem('Test Cases');
const restore='Restore settings and recorded search only when safe; Save as needed, reload and reread. If unverified, record unresolved. Stop.';
const closure='Cancel any unsaved edit and verify closure; if closure is unverified, record unresolved and stop without changing settings. Once closed, ';
const save='Recheck exact active-bug exclusions. For an exact New/Active bug record SKIPPED_ACTIVE_BUG; for disabled, unauthorized or unsafe Save record the blocker. In either no-Save branch cancel and verify closure; if unverified, record unresolved and stop without changing settings. Inspect both IDs and actual names/scope; if identity/outcome is unverified or an unexpected change occurred, record unresolved and stop. If unchanged, '+restore+' Otherwise Save once only when enabled, authorized and safe. If completion is uncertain, do not retry or assume failure; safely close the edit if possible and reload both IDs. If closure, identity or outcome is unverified, record unresolved and stop without further changes.';
for(const row of [205,206,207,208,209,211,212,213,214,215,216,217,218,219,220]){
 const n=row-18,id=`TC-NAMCONV-${n}`,cell=sh.getRange(`F${row}`),l=cell.values[0][0].split('\n'),v=(n-187)%4,dup=v===1||v===3;
 if(sh.getRange(`A${row}`).values[0][0]!==id || l.length!==(v===1?9:7)) throw Error(id);
 l[0]+=' Before changes, verify current-run fixtures, the edit and restoration of the original unique subject name are authorized and safe; otherwise record BLOCKED and stop without changes.';
 l[1]+=' If settings Save, reload or reread fails or the outcome is uncertain, do not proceed or blindly retry; reread actual settings if possible. '+restore;
 const type=l[4].includes('AI_QA_TEST_NAMCONV_REF')?'AI_QA_TEST_NAMCONV_REF':'AI_QA_TEST_NAMCONV_NEW';
 l[4]='5. If the specified entry or editable Device Name is unavailable, record BLOCKED under Q-030; do not substitute another entry or infer persistence. '+closure+restore+' Otherwise '+(dup?'before entering the duplicate, recheck current exact active-bug exclusions. If the exact scenario matches a New/Active bug, record SKIPPED_ACTIVE_BUG; '+closure+restore+' Otherwise ':'')+`enter ${type} in Device Name and move focus away.`;
 if(v===1){
  l[5]='6. Record duplicate feedback and Save availability; cancellation does not prove server rejection. Recheck exact active-bug exclusions. For an exact New/Active bug record SKIPPED_ACTIVE_BUG, cancel and verify closure; if unverified, record unresolved and stop without changing settings. Once closed, '+restore+' If Save is disabled, cancel and verify closure; if unverified, record unresolved and stop without changing settings. If enabled but unauthorized or unsafe, record the blocker, cancel and verify closure; if unverified, record unresolved and stop. Once closed, '+restore+' If enabled, authorized and safe, Save once. If completion is uncertain, do not retry or assume failure; safely close if possible and reload both IDs. If closure, identity or outcome is unverified, record unresolved and stop without further changes.';
  l[6]='7. Verify edit closure, reload and inspect subject and reference IDs, names and scope. If closure, identity or outcome is unverified, the reference changed, or the subject has an unexpected third name, record unresolved and stop without changing records or settings. If a duplicate persisted, restore the original unique subject name by an authorized safe Save, reload and reread both IDs; if restoration is unverified, record unresolved and stop without restoring settings.';
  l[7]='8. Reopen the same subject in this Project and enter AI_QA_TEST_NAMCONV_NEW. If the entry is unavailable, record Q-030 and '+restore+' Otherwise '+save+' Verify edit closure, reload and reread both IDs; if closure, identity or outcome is unverified, record unresolved and stop without further changes.';
 } else l[5]='6. '+save+' Verify edit closure, reload and compare both IDs and names; if closure, identity or outcome is unverified, record unresolved and stop without changing records or settings.';
 const last=l.length-1;
 l[last]=`${last+1}. Reread both IDs and establish actual outcome. If identity or outcome is unknown, record unresolved and stop without changing records or settings. If the subject already has its original name, do not Save a name restoration. If the name changed, restore its original unique name only through an authorized safe flow${v===3?' while Unique Device is Off':''}; Save, reload and reread both IDs. If restoration${v===3?' or collision removal':''} is unverified, record unresolved and stop without restoring settings. Once safe, restore changed settings and recorded Project search as needed; Save, reload and reread, record unresolved if unverified, retain fixtures and record audit residue.`;
 cell.values=[[l.join('\n')]];
}
const pic=await wb.render({sheetName:'Test Cases',range:'A206:G206',scale:0.5,format:'png'});
await fs.writeFile('F:/Claude/Workspace/namconv_dec07_artifact/project_edit_after.png',new Uint8Array(await pic.arrayBuffer()));
await (await SpreadsheetFile.exportXlsx(wb)).save(dir+'NAMCONV_ProjectEdit_artifact_rejected.xlsx');
console.log('changed 15');
