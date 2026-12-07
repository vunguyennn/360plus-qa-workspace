import { FileBlob, SpreadsheetFile } from '@oai/artifact-tool';
import fs from 'node:fs/promises';
const dir='F:/Claude/Reports/SpecPacks/NAMCONV_Claude/';
const wb=await SpreadsheetFile.importXlsx(await FileBlob.load(dir+'Naming_Convention_Test_Cases_NAMCONV_SiteCompact_Partial.xlsx'));
const sh=wb.worksheets.getItem('Test Cases');
for(let n=204;n<=296;n+=4){
 const row=n+19,id=`TC-NAMCONV-${n}`,cell=sh.getRange(`F${row}`);
 if(sh.getRange(`A${row}`).values[0][0]!==id) throw Error(id);
 let v=cell.values[0][0];
 const variants=['Enter the reference name and blur the field; record validation and Save availability. If the exact scenario is covered by an active bug','Enter the reference name and blur; record validation and Save availability. If the exact scenario is covered by an active bug'];
 const hits=variants.filter(x=>v.includes(x));if(hits.length!==1) throw Error('unexpected precheck '+id);
 v=v.replace(hits[0],'Before entering the duplicate, recheck current exact active-bug exclusions. If the exact scenario is covered by a New/Active bug');
 const branch='If the scenario is not covered by an active bug, record the actual validation and whether Save is disabled.';
 if(!v.includes(branch)) throw Error('unexpected branch '+id);
 v=v.replace(branch,'If the scenario is not covered by an active bug, enter the reference name and blur; record the actual validation and whether Save is disabled.');
 cell.values=[[v]];
}
const pic=await wb.render({sheetName:'Test Cases',range:'A223:G223',scale:0.5,format:'png'});
await fs.writeFile('F:/Claude/Workspace/namconv_dec07_artifact/move_preinput_after.png',new Uint8Array(await pic.arrayBuffer()));
await (await SpreadsheetFile.exportXlsx(wb)).save(dir+'NAMCONV_MovePreInput_artifact_rejected.xlsx');
console.log('changed 24');
