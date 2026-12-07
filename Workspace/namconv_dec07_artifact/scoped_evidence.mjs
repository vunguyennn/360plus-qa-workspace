import { FileBlob, SpreadsheetFile } from '@oai/artifact-tool';
import fs from 'node:fs/promises';
const dir='F:/Claude/Reports/SpecPacks/NAMCONV_Claude/';
const wb=await SpreadsheetFile.importXlsx(await FileBlob.load(dir+'Naming_Convention_Test_Cases_NAMCONV_ProjectSmartphoneSafety_Partial.xlsx'));
const sh=wb.worksheets.getItem('Test Cases');
for(let n=140;n<=200;n+=4){
 const row=n+18,id=`TC-NAMCONV-${n}`,cell=sh.getRange(`F${row}`),l=cell.values[0][0].split('\n');
 if(sh.getRange(`A${row}`).values[0][0]!==id) throw Error(id);
 const i=n<155?6:5;
 if(!l[i].includes('Record duplicate feedback and Save availability')) throw Error('unexpected '+id);
 l[i]=l[i].replace('Record duplicate feedback and Save availability','Preserve duplicate validation, Save availability and any post-Save outcome as evidence before cleanup');
 cell.values=[[l.join('\n')]];
}
const pic=await wb.render({sheetName:'Test Cases',range:'A158:G158',scale:0.5,format:'png'});
await fs.writeFile('F:/Claude/Workspace/namconv_dec07_artifact/scoped_evidence_after.png',new Uint8Array(await pic.arrayBuffer()));
await (await SpreadsheetFile.exportXlsx(wb)).save(dir+'NAMCONV_ScopedEvidence_artifact_rejected.xlsx');
console.log('changed 16');
