import { FileBlob, SpreadsheetFile } from '@oai/artifact-tool';
import fs from 'node:fs/promises';
const dir='F:/Claude/Reports/SpecPacks/NAMCONV_Claude/';
const wb=await SpreadsheetFile.importXlsx(await FileBlob.load(dir+'Naming_Convention_Test_Cases_NAMCONV_MovePreInput_Partial.xlsx'));
const sh=wb.worksheets.getItem('Test Cases');
for(let n=203;n<=298;n++){
 const row=n+19,id=`TC-NAMCONV-${n}`,cell=sh.getRange(`F${row}`);
 if(sh.getRange(`A${row}`).values[0][0]!==id) throw Error(id);
 let v=cell.values[0][0];
 const old='as separate saves if needed; reload and reread';
 if(v.split(old).length!==2) throw Error('unexpected setting branch '+id);
 v=v.replace(old,'separately if needed; verify each Save before proceeding. If it fails or is uncertain, do not retry or continue the case: inspect actual settings, record unresolved and restore only if safe. Reload and reread');
 cell.values=[[v]];
}
const pic=await wb.render({sheetName:'Test Cases',range:'A222:G222',scale:0.5,format:'png'});
await fs.writeFile('F:/Claude/Workspace/namconv_dec07_artifact/move_settings_guard.png',new Uint8Array(await pic.arrayBuffer()));
await (await SpreadsheetFile.exportXlsx(wb)).save(dir+'NAMCONV_MoveSettingsGuard_artifact_rejected.xlsx');
console.log('changed 96');
