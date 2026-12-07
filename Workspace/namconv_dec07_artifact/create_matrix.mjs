import { FileBlob, SpreadsheetFile } from '@oai/artifact-tool';
import fs from 'node:fs/promises';
const dir='F:/Claude/Reports/SpecPacks/NAMCONV_Claude/';
const wb=await SpreadsheetFile.importXlsx(await FileBlob.load(dir+'Naming_Convention_Test_Cases_NAMCONV_HistoryShortSafety_Partial.xlsx'));
const sh=wb.worksheets.getItem('Test Cases');
const recovery='Restore changed settings and known view only when current state and restoration are known and safe; Save as needed, reload and reread. If state or restoration is unverified, record unresolved. Stop this case.';
for(let row=124;row<=139;row++){
 const n=row-17, id=`TC-NAMCONV-${n}`, cell=sh.getRange(`F${row}`);
 if(sh.getRange(`A${row}`).values[0][0]!==id) throw Error(id);
 const lines=cell.values[0][0].split('\n'); if(lines.length!==7) throw Error('steps '+id);
 const variant=(n-107)%4, duplicate=variant===1||variant===3, uniqueOnDuplicate=variant===1;
 const split='Prepare an authorized same-type synthetic';
 if(!lines[0].includes(split)) throw Error('reference prerequisite '+id);
 lines[0]=lines[0].replace(split,'Before preparing a reference, changing settings or creating data, verify the reference, Create, fixture retention and required cleanup are authorized and safe; otherwise record BLOCKED and stop without changes. Prepare an authorized same-type synthetic');
 lines[1]+=' If settings Save, reload or reread fails or its outcome is uncertain, do not continue or blindly retry; reread actual settings if possible. '+recovery;
 lines[2]+=' If entry or required inputs are unavailable or unknown, record the blocker without guessing; cancel any open wizard and verify closure. If closure is unverified, record unresolved and stop without changing settings. Once closed, '+recovery;
 if(duplicate){
  lines[3]='4. Recheck current exact active-bug exclusions before entering the duplicate. If this exact scenario matches a New/Active bug, record SKIPPED_ACTIVE_BUG, cancel without Create and verify wizard closure. If closure is unverified, record unresolved and stop without changing settings. Once closed, '+recovery+' Otherwise enter the reference Device Name and attempt to proceed; record validation and availability.';
 }
 const guard='If the wizard cannot proceed, required inputs or authorization are unavailable, or Create is disabled, record the actual blocker, cancel without Create and verify closure; if closure is unverified, record unresolved and stop without changing settings. Once closed, inspect the reference by ID and do not claim a subject was created; '+recovery;
 const create='With the authorized project selected and Create enabled and authorized, Create once. If completion is uncertain, do not retry or assume failure; safely close the wizard if possible and inspect actual records in the intended scope. If closure, outcome or the new subject identity cannot be established, record unresolved and stop without changing records or settings. If no subject was created and that outcome is verified, record the blocker; '+recovery+' If created, record its ID.';
 if(uniqueOnDuplicate){
  lines[4]='5. Record whether duplicate validation actually blocked progression. If the duplicate was not blocked, do not submit it: cancel without Create and verify closure; if closure is unverified, record unresolved and stop without changing settings. Once closed, leave server rejection unverified; '+recovery+' If the duplicate was blocked, enter a distinct unused AI_QA_TEST_ name. Advance through the wizard only while controls permit and select an authorized project at Access if reachable. '+guard+' '+create;
 }else lines[4]='5. Advance through the wizard only while controls permit and select an authorized project at Access if reachable. '+guard+' '+create;
 lines[5]='6. Verify the wizard is closed, then reload and inspect the created subject and reference by recorded IDs, names and scope. If closure, either identity or actual outcome cannot be verified, record unresolved and stop without changing records or settings; do not infer persistence.';
 if(variant!==3) lines[6]='7. Restore changed settings and known view only when safe; Save as needed, reload and reread. If restoration is unverified, record unresolved and stop. Retain approved fixtures and record audit/history residue.';
 else lines[6]=lines[6].replace('Once safe, restore changed settings and known view state by Save, reload and reread; retain created fixtures and record audit/history residue.','Once safe, restore changed settings and known view state by Save, reload and reread; if restoration is unverified, record unresolved and stop. Retain approved fixtures and record audit/history residue.');
 cell.values=[[lines.join('\n')]];
}
const pic=await wb.render({sheetName:'Test Cases',range:'A125:G125',scale:0.5,format:'png'});
await fs.writeFile('F:/Claude/Workspace/namconv_dec07_artifact/create_matrix_after.png',new Uint8Array(await pic.arrayBuffer()));
await (await SpreadsheetFile.exportXlsx(wb)).save(dir+'NAMCONV_CreateMatrix_artifact_rejected.xlsx');
console.log('changed 16');
