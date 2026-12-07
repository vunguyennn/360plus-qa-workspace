import { FileBlob, SpreadsheetFile } from '@oai/artifact-tool';
import fs from 'node:fs/promises';
const dir='F:/Claude/Reports/SpecPacks/NAMCONV_Claude/';
const wb=await SpreadsheetFile.importXlsx(await FileBlob.load(dir+'Naming_Convention_Test_Cases_NAMCONV_MoveFixtureAuth_Partial.xlsx'));
const sh=wb.worksheets.getItem('Test Cases');
for(let n=203;n<=298;n++){
 const row=n+19, id=`TC-NAMCONV-${n}`, cell=sh.getRange(`F${row}`);
 if(sh.getRange(`A${row}`).values[0][0]!==id) throw Error(id);
 let v=cell.values[0][0];
 const old='Retain fixtures and record archive, audit and history residue.';
 if(v.split(old).length!==2) throw Error(id);
 v=v.replace(old,'Compare the subject ID, name and scope with the recorded initial state. If changed, use only the preauthorized cleanup plan when safe; reload and verify identity, name and scope. If cleanup or verification is unsafe or unavailable, stop and record the unresolved state. Retain fixtures and archive copies; record archive, audit and history residue.');
 cell.values=[[v]];
}
wb.recalculate();
const pic=await wb.render({sheetName:'Test Cases',range:'A225:G225',scale:0.5,format:'png'});
await fs.writeFile('F:/Claude/Workspace/namconv_dec07_artifact/move_fixture_cleanup.png',new Uint8Array(await pic.arrayBuffer()));
await (await SpreadsheetFile.exportXlsx(wb)).save(dir+'NAMCONV_MoveFixtureCleanup_artifact_rejected.xlsx');
console.log('96 Move cleanup Steps revised');
