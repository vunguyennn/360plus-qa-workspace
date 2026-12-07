import { FileBlob, SpreadsheetFile } from '@oai/artifact-tool';
import fs from 'node:fs/promises';
const dir='F:/Claude/Reports/SpecPacks/NAMCONV_Claude/';
const wb=await SpreadsheetFile.importXlsx(await FileBlob.load(dir+'Naming_Convention_Test_Cases_NAMCONV_SiteEditSafety_Partial.xlsx'));
const sh=wb.worksheets.getItem('Test Cases');
for(const [row,id] of [[176,'TC-NAMCONV-158'],[180,'TC-NAMCONV-162'],[184,'TC-NAMCONV-166'],[188,'TC-NAMCONV-170'],[192,'TC-NAMCONV-174'],[200,'TC-NAMCONV-182'],[204,'TC-NAMCONV-186'],[208,'TC-NAMCONV-190'],[216,'TC-NAMCONV-198'],[220,'TC-NAMCONV-202']]){
 if(sh.getRange(`A${row}`).values[0][0]!==id) throw Error(id);
 const cell=sh.getRange(`F${row}`),lines=cell.values[0][0].split('\n'),last=lines.length-1;
 if(!lines[last].includes('Once safe, Restore subject name')) throw Error(id);
 lines[last]=`${last+1}. Reread subject and reference by recorded IDs and establish actual outcome. If identity or outcome is unknown, record unresolved and stop without changing records or settings. If the subject already has its original name, do not Save a name restoration. If the name changed, restore its original unique name while Unique Device is Off only through an authorized safe flow; Save, reload and reread both IDs. If restoration or collision removal cannot be verified, record unresolved and stop without restoring an originally On switch. Once safe, restore changed Naming settings and known search as needed; Save, reload and reread, record unresolved if unverified, retain fixtures and record audit residue.`;
 cell.values=[[lines.join('\n')]];
}
const pic=await wb.render({sheetName:'Test Cases',range:'A176:G176',scale:0.5,format:'png'});
await fs.writeFile('F:/Claude/Workspace/namconv_dec07_artifact/scoped_off_after.png',new Uint8Array(await pic.arrayBuffer()));
await (await SpreadsheetFile.exportXlsx(wb)).save(dir+'NAMCONV_ScopedOff_artifact_rejected.xlsx');
console.log('changed 10');
