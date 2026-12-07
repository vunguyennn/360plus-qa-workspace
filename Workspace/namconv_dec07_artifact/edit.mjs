import fs from 'node:fs/promises';
import { FileBlob, SpreadsheetFile } from '@oai/artifact-tool';
const src='F:/Claude/Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_ShortDuplicateCancel_Partial.xlsx';
const wb=await SpreadsheetFile.importXlsx(await FileBlob.load(src));
const sheet=wb.worksheets.getItem('Test Cases');
const pic=await wb.render({sheetName:'Test Cases',range:'A82:G82',scale:0.5,format:'png'});
await fs.writeFile('F:/Claude/Workspace/namconv_dec07_artifact/before.png',new Uint8Array(await pic.arrayBuffer()));
console.log('imported',sheet.getRange('A82').values[0][0]);
const moves=new Set([70,71,73,74,76,77,79,80,82,83]);
const duplicates=new Set([72,75,78,81,84]);
let changed=0;
for (const row of [...Array.from({length:12},(_,i)=>82+i),95,96,97]) {
  const id=sheet.getRange(`A${row}`).values[0][0];
  const n=Number(id.slice(-3));
  if (!moves.has(n) && !duplicates.has(n)) throw Error(`Unexpected ID ${id}`);
  let v=sheet.getRange(`F${row}`).values[0][0];
  let lines=v.split('\n');
  if(lines.length!==7 || !lines[1].startsWith('2. ') || !lines[6].startsWith('7. ')) throw Error(`Unexpected steps ${id}`);
  if(moves.has(n)) lines[0]+=' Before changing settings or moving, verify that the fixture and intended Move are authorized and a safe, authorized restoration of its original ID, name and scope is available; if not, record BLOCKED and stop without changes.';
  lines[1]+=' If setup Save, reload or reread fails or the persisted state is uncertain, do not continue to Move or blindly retry. Record what is known, reread the actual settings if possible, and restore the recorded original settings and known view only if their current state and restoration are known and safe. Save as needed, reload and reread; if state or restoration cannot be verified, record unresolved and stop without further changes.';
  if(duplicates.has(n)) {
    if(!lines[6].includes('Restore any changed settings by Save/reload/reread and restore known view state; retain fixtures and record audit residue.')) throw Error(`Unexpected cleanup ${id}`);
    lines[6]='7. Check the actual subject and reference IDs, names and scope after cancellation. Restore changed settings and known view only if safe; Save as needed, reload and reread each original value. If identity, safety or restoration cannot be verified, record unresolved and stop without further changes. Retain fixtures and record audit residue.';
  }
  sheet.getRange(`F${row}`).values=[[lines.join('\n')]];
  changed++;
}
if(changed!==15) throw Error(`Unexpected count ${changed}`);
const after=await wb.render({sheetName:'Test Cases',range:'A82:G82',scale:0.5,format:'png'});
await fs.writeFile('F:/Claude/Workspace/namconv_dec07_artifact/after.png',new Uint8Array(await after.arrayBuffer()));
await (await SpreadsheetFile.exportXlsx(wb)).save('F:/Claude/Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_ShortSetupSafety_Partial.xlsx');
console.log('changed',changed);
