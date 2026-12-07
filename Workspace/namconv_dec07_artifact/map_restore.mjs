import { FileBlob, SpreadsheetFile } from '@oai/artifact-tool';
import fs from 'node:fs/promises';
const dir='F:/Claude/Reports/SpecPacks/NAMCONV_Claude/';
const wb=await SpreadsheetFile.importXlsx(await FileBlob.load(dir+'Naming_Convention_Test_Cases_NAMCONV_MapSetupSafety_Partial.xlsx'));
const sh=wb.worksheets.getItem('Test Cases');
for(let row=64;row<=68;row++){
 const id=sh.getRange(`A${row}`).values[0][0], cell=sh.getRange(`F${row}`), lines=cell.values[0][0].split('\n');
 if(id!==`TC-NAMCONV-0${row-8}`) throw Error('unexpected '+id);
 if(row===64){
  let a='If Unique Map was On, verify safe unique rename of the new fixture while Off before creating duplicates; otherwise record BLOCKED.';
  if(!lines[0].includes(a)) throw Error('missing prerequisite');
  lines[0]=lines[0].replace(a,'Before changing settings or creating a duplicate, verify the reference and new fixture are approved for this case and that the Create and required cleanup are authorized. If Unique Map was On, also verify an authorized safe unique rename of the new fixture while Off and restoration of the original switch are available. If any prerequisite is unverified or unsafe, record BLOCKED and stop without changes.');
 } else {
  let a='After a verified closure or completion, reload both IDs and compare names; preserve evidence.';
  if(!lines[5].includes(a)) throw Error('missing outcome');
  lines[5]=lines[5].replace(a,'After a verified closure or completion, reload both IDs and compare names; preserve evidence. If either identity or actual outcome is unverified, record unresolved and stop without changing records or settings.');
 }
 cell.values=[[lines.join('\n')]];
}
const pic=await wb.render({sheetName:'Test Cases',range:'A64:G64',scale:0.5,format:'png'});
await fs.writeFile('F:/Claude/Workspace/namconv_dec07_artifact/map_restore_after.png',new Uint8Array(await pic.arrayBuffer()));
await (await SpreadsheetFile.exportXlsx(wb)).save(dir+'NAMCONV_MapRestore_artifact_rejected.xlsx');
console.log('changed 5');
