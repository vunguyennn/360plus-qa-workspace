import { FileBlob, SpreadsheetFile } from '@oai/artifact-tool';
import fs from 'node:fs/promises';
const dir='F:/Claude/Reports/SpecPacks/NAMCONV_Claude/';
const wb=await SpreadsheetFile.importXlsx(await FileBlob.load(dir+'Naming_Convention_Test_Cases_NAMCONV_SiteOffCleanup_Partial.xlsx'));
const sh=wb.worksheets.getItem('Test Cases');
const restore='Restore changed settings and any recorded Site Devices search only when safe; Save as needed, reload and reread. Record unresolved if restoration is unverified, then stop.';
for(let row=157;row<=172;row++){
 const n=row-18,id=`TC-NAMCONV-${n}`, cell=sh.getRange(`F${row}`), lines=cell.values[0][0].split('\n');
 if(sh.getRange(`A${row}`).values[0][0]!==id) throw Error(id);
 const v=(n-139)%4,dup=v===1||v===3;
 if(lines.length!==(v===1?9:8)) throw Error('steps '+id);
 lines[0]+=' Before changes, verify the current-run synthetic fixtures, edit and restoration of the original unique subject name are authorized and safe; otherwise record BLOCKED and stop without changes.';
 lines[1]+=' If settings Save, reload or reread fails or the outcome is uncertain, do not proceed or blindly retry; reread actual settings if possible. '+restore;
 lines[2]+=' If the Site is unavailable, record the blocker and '+restore;
 lines[3]+=' If the subject or entry cannot be identified, record Q-030 and the blocker; '+restore;
 lines[4]+=' If the control is unavailable, record Q-030. Cancel any unsaved edit and verify closure; if closure is unverified, record unresolved and stop without changing settings. Once closed, '+restore;
 if(dup) lines[5]='6. Before entering the duplicate, recheck current exact active-bug exclusions. If the exact scenario matches a New/Active bug, record SKIPPED_ACTIVE_BUG, cancel any unsaved edit and verify closure; if closure is unverified, record unresolved and stop without changing settings. Once closed, '+restore+' Otherwise enter AI_QA_TEST_NAMCONV_REF in Device Name and move focus away.';
 const outcome='If Save is disabled, unauthorized or unsafe, record the blocker and validation, cancel without Save and verify closure; if closure is unverified, record unresolved and stop without changing settings. Once closed, inspect both IDs and actual names/scope. If identity or outcome is unknown or an unexpected change occurred, record unresolved and stop without further changes. If no change occurred, '+restore+' If Save is enabled, authorized and safe and no exact active bug applies, Save once. If completion is uncertain, do not retry or assume failure; safely close the edit if possible, then reload and inspect both IDs. If closure, identity or outcome is unverified, record unresolved and stop without changing records or settings.';
 lines[6]='7. '+(v===1?'Record duplicate feedback and Save availability. Cancellation and reload alone do not establish server-side rejection. ':'')+'Recheck exact active-bug exclusions. If this exact scenario now matches a New/Active bug, record SKIPPED_ACTIVE_BUG, cancel without Save and verify closure; if closure is unverified, record unresolved and stop without changing settings. Once closed, '+restore+' Otherwise '+outcome;
 if(v===1) lines[7]='8. Verify edit closure, reload and compare subject and reference names by ID. If closure, either identity or actual outcome is unverified, record unresolved and stop without changing records or settings.';
 const last=lines.length-1;
 lines[last]=`${last+1}. Reread the subject and reference by recorded IDs and establish actual outcome. If identity or outcome is unknown, record unresolved and stop without changing records or settings. If the subject already has its original name, do not Save a name restoration. If the name changed, restore its original unique name only through an authorized safe flow${v===3?' while Unique Device is Off':''}; Save, reload and reread both IDs. If restoration${v===3?' or collision removal':''} cannot be verified, record unresolved and stop without restoring settings. Once safe, restore changed Naming settings and recorded Site Devices search as needed; Save, reload and reread, record unresolved if unverified, retain fixtures and record audit residue.`;
 cell.values=[[lines.join('\n')]];
}
const pic=await wb.render({sheetName:'Test Cases',range:'A158:G158',scale:0.5,format:'png'});
await fs.writeFile('F:/Claude/Workspace/namconv_dec07_artifact/site_edit_after.png',new Uint8Array(await pic.arrayBuffer()));
await (await SpreadsheetFile.exportXlsx(wb)).save(dir+'NAMCONV_SiteEdit_artifact_rejected.xlsx');
console.log('changed 16');
