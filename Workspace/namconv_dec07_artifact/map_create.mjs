import fs from 'node:fs/promises';
import { FileBlob, SpreadsheetFile } from '@oai/artifact-tool';
const dir='F:/Claude/Reports/SpecPacks/NAMCONV_Claude/';
const wb=await SpreadsheetFile.importXlsx(await FileBlob.load(dir+'Naming_Convention_Test_Cases_NAMCONV_ShortSetupPreserved_Partial.xlsx'));
const sheet=wb.worksheets.getItem('Test Cases');
for(let row=60;row<=63;row++){
  const id=sheet.getRange(`A${row}`).values[0][0];
  if(id!==`TC-NAMCONV-0${row-8}`) throw Error('unexpected '+id);
  const cell=sheet.getRange(`F${row}`), parts=cell.values[0][0].split('\n');
  if(parts.length!==7 || !parts[5].startsWith('6. Enter AI_QA_TEST_NAMCONV_REF') || !parts[6].startsWith('7. Cancel the unsaved creation')) throw Error('unexpected '+id);
  parts[5]='6. Recheck current exact active-bug exclusions before entering the duplicate. If this exact scenario matches a New/Active bug, record SKIPPED_ACTIVE_BUG, cancel without saving and verify form closure. If closure is unverified, record unresolved and stop without changing settings. Once closed, restore changed settings and known search only when safe, Save as needed, reload and reread each original value, record unresolved if unverified, then stop. Otherwise enter AI_QA_TEST_NAMCONV_REF in Name and move focus away; record validation and whether Next or Create is available.';
  parts[6]='7. Cancel the unsaved creation and verify form closure. If closure is unverified, record unresolved and stop without changing settings. Record whether a blocking validation was actually observed. Cancellation alone does not establish that the server would reject Save; if the UI allows continuation, leave persistence unverified. Verify the reference by its recorded ID and name. Restore changed settings and known search only when safe; Save as needed, reload and reread each original value. If identity, safety or restoration cannot be verified, record unresolved and stop without further changes. Retain the reference and record audit residue.';
  cell.values=[[parts.join('\n')]];
}
const pic=await wb.render({sheetName:'Test Cases',range:'A61:G61',scale:0.5,format:'png'});
await fs.writeFile('F:/Claude/Workspace/namconv_dec07_artifact/map_after.png',new Uint8Array(await pic.arrayBuffer()));
await (await SpreadsheetFile.exportXlsx(wb)).save(dir+'NAMCONV_MapCreate_artifact_rejected.xlsx');
console.log('changed 4');
