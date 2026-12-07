import { FileBlob, SpreadsheetFile } from '@oai/artifact-tool';
import fs from 'node:fs/promises';
const dir='F:/Claude/Reports/SpecPacks/NAMCONV_Claude/';
const wb=await SpreadsheetFile.importXlsx(await FileBlob.load(dir+'Naming_Convention_Test_Cases_NAMCONV_DownstreamShortSafety_Partial.xlsx'));
const sh=wb.worksheets.getItem('Test Cases');
const template=sh.getRange('F112').values[0][0];
for(const [row,id,format] of [[113,'TC-NAMCONV-097','Excel'],[114,'TC-NAMCONV-098','JSON']]){
 if(sh.getRange(`A${row}`).values[0][0]!==id) throw Error(id);
 sh.getRange(`F${row}`).values=[[template.replaceAll('CSV',format)]];
}
const rename='2. Verify the fixture, rename and restoration of its original unique name are authorized and safe; otherwise record BLOCKED and stop without changes. Enter a distinct unused AI_QA_TEST_ name. If Save is disabled or unauthorized, record the blocker, cancel without Save and verify edit closure; if closure is unverified, record unresolved and stop. If enabled and authorized, Save once. If completion is uncertain, do not retry or assume failure; safely close the edit if possible. Inspect the recorded ID, actual name and scope after closure or completion. If closure, identity or outcome is unverified, record unresolved and stop without further changes. If no rename occurred, restore the known view only when safe, verify it and stop. Otherwise reload and reread the renamed subject by ID.';
for(const [row,id] of [[116,'TC-NAMCONV-099'],[117,'TC-NAMCONV-100']]){
 if(sh.getRange(`A${row}`).values[0][0]!==id) throw Error(id);
 const cell=sh.getRange(`F${row}`), lines=cell.values[0][0].split('\n');
 if(!lines[1].startsWith('2. Rename')) throw Error('unexpected steps '+id);
 lines[1]=rename;
 const last=lines.length-1;
 lines[last]=`${last+1}. Restore the original name only through the authorized safe flow; Save, reload and reread the same ID. If identity, safety or restoration cannot be verified, record unresolved and stop without further record or view changes. Once safe, restore the known ${row===116?'search state':'map view'} where possible and verify it; retain fixture and record audit residue and any unresolved view.`;
 cell.values=[[lines.join('\n')]];
}
const pic=await wb.render({sheetName:'Test Cases',range:'A114:G114',scale:0.5,format:'png'});
await fs.writeFile('F:/Claude/Workspace/namconv_dec07_artifact/downstream_more_after.png',new Uint8Array(await pic.arrayBuffer()));
await (await SpreadsheetFile.exportXlsx(wb)).save(dir+'NAMCONV_DownstreamMore_artifact_rejected.xlsx');
console.log('changed 4');
