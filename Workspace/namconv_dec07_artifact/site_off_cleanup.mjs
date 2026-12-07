import { FileBlob, SpreadsheetFile } from '@oai/artifact-tool';
import fs from 'node:fs/promises';
const dir='F:/Claude/Reports/SpecPacks/NAMCONV_Claude/';
const wb=await SpreadsheetFile.importXlsx(await FileBlob.load(dir+'Naming_Convention_Test_Cases_NAMCONV_EditMatrixVerified_Partial.xlsx'));
const sh=wb.worksheets.getItem('Test Cases');
for(const [row,id] of [[160,'TC-NAMCONV-142'],[164,'TC-NAMCONV-146'],[168,'TC-NAMCONV-150'],[172,'TC-NAMCONV-154']]){
 if(sh.getRange(`A${row}`).values[0][0]!==id) throw Error(id);
 const cell=sh.getRange(`F${row}`), lines=cell.values[0][0].split('\n'),last=lines.length-1;
 if(!lines[last].includes('Once safe, If the subject name changed')) throw Error(id);
 lines[last]=`${last+1}. Reread the subject and reference by recorded IDs and establish actual outcome. If identity or outcome is unknown, record unresolved and stop without changing records or settings. If the subject already has its original name, do not Save a name restoration. If the name changed, restore its original unique name while Unique Device is Off only through an authorized safe flow; Save, reload and reread both IDs. If restoration or collision removal cannot be verified, record unresolved and stop without restoring an originally On switch. Once safe, restore changed Naming settings and recorded Site Devices search as needed; Save, reload and reread, record unresolved if unverified, retain fixtures and record audit residue.`;
 cell.values=[[lines.join('\n')]];
}
const pic=await wb.render({sheetName:'Test Cases',range:'A160:G160',scale:0.5,format:'png'});
await fs.writeFile('F:/Claude/Workspace/namconv_dec07_artifact/site_off_after.png',new Uint8Array(await pic.arrayBuffer()));
await (await SpreadsheetFile.exportXlsx(wb)).save(dir+'NAMCONV_SiteOff_artifact_rejected.xlsx');
console.log('changed 4');
