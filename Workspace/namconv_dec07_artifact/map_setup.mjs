import { FileBlob, SpreadsheetFile } from '@oai/artifact-tool';
import fs from 'node:fs/promises';
const dir='F:/Claude/Reports/SpecPacks/NAMCONV_Claude/';
const wb=await SpreadsheetFile.importXlsx(await FileBlob.load(dir+'Naming_Convention_Test_Cases_NAMCONV_MapCreateSafety_Partial.xlsx'));
const sheet=wb.worksheets.getItem('Test Cases');
for(let row=60;row<=68;row++){
 const id=sheet.getRange(`A${row}`).values[0][0];
 if(id!==`TC-NAMCONV-0${row-8}`) throw Error('unexpected '+id);
 const cell=sheet.getRange(`F${row}`), lines=cell.values[0][0].split('\n');
 if(!lines[1].startsWith('2. ')) throw Error('unexpected '+id);
 const failure=' If setting Save, reload or reread fails or its persisted state is uncertain, do not proceed with this case or blindly retry. Record what is known and reread actual settings if possible. Restore the recorded original settings and known view only when current state and restoration are known and safe; Save as needed, reload and reread. If state or restoration cannot be verified, record unresolved. Stop this case after recovery or if recovery is unsafe.';
 if(row===64){
  const a='Check exact active-bug exclusions.';
  if(!lines[1].includes(a)) throw Error('skip missing '+id);
  lines[1]=lines[1].replace(a,failure+' Check current exact active-bug exclusions. If this exact scenario matches a New/Active bug, record SKIPPED_ACTIVE_BUG, restore settings and known view only when safe, Save as needed, reload and reread, record unresolved if unverified, then stop.');
 } else lines[1]+=failure;
 if(row>=65){
  const a='If Save is enabled and restoration is safe, Save once.';
  if(!lines[5].includes(a)) throw Error('save missing '+id);
  lines[5]=lines[5].replace('Save is disabled or authorized restoration is unsafe or unavailable','Save is disabled, the attempted edit is unauthorized, or authorized restoration is unsafe or unavailable');
  lines[5]=lines[5].replace(a,'If Save is enabled and both the attempted edit and the restoration are authorized and safe, Save once.');
 }
 cell.values=[[lines.join('\n')]];
}
const preview=await wb.render({sheetName:'Test Cases',range:'A64:G64',scale:0.5,format:'png'});
await fs.writeFile('F:/Claude/Workspace/namconv_dec07_artifact/map_setup_after.png',new Uint8Array(await preview.arrayBuffer()));
await (await SpreadsheetFile.exportXlsx(wb)).save(dir+'NAMCONV_MapSetup_artifact_rejected.xlsx');
console.log('changed 9');
