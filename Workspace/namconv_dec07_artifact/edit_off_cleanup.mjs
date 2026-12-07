import { FileBlob, SpreadsheetFile } from '@oai/artifact-tool';
import fs from 'node:fs/promises';
const dir='F:/Claude/Reports/SpecPacks/NAMCONV_Claude/';
const wb=await SpreadsheetFile.importXlsx(await FileBlob.load(dir+'Naming_Convention_Test_Cases_NAMCONV_CreateMatrixProgress_Partial.xlsx'));
const sh=wb.worksheets.getItem('Test Cases');
for(const [row,id] of [[144,'TC-NAMCONV-126'],[148,'TC-NAMCONV-130'],[152,'TC-NAMCONV-134'],[156,'TC-NAMCONV-138']]){
 if(sh.getRange(`A${row}`).values[0][0]!==id) throw Error(id);
 const cell=sh.getRange(`F${row}`), lines=cell.values[0][0].split('\n');
 if(!lines[6].includes('skip all name-restoration Saves')) throw Error('unexpected '+id);
 lines[6]='7. Reread subject and reference by recorded IDs and establish actual outcome. If identity or outcome is unknown, record unresolved and stop without changing records or settings. If the subject already has its original name, do not Save a name restoration. If the name changed, restore its original unique name while Unique Device is Off only through an authorized safe flow; Save, reload and reread both IDs. If restoration or collision removal cannot be verified, record unresolved and stop without restoring an originally On switch. Once safe, restore changed settings and known view only as needed; Save, reload and reread, record unresolved if unverified, retain fixtures and record audit/history residue.';
 cell.values=[[lines.join('\n')]];
}
const pic=await wb.render({sheetName:'Test Cases',range:'A144:G144',scale:0.5,format:'png'});
await fs.writeFile('F:/Claude/Workspace/namconv_dec07_artifact/edit_off_after.png',new Uint8Array(await pic.arrayBuffer()));
await (await SpreadsheetFile.exportXlsx(wb)).save(dir+'NAMCONV_EditOff_artifact_rejected.xlsx');
console.log('changed 4');
