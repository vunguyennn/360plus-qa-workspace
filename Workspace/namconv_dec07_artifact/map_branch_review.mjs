import {FileBlob,SpreadsheetFile} from '@oai/artifact-tool';
import fs from 'node:fs/promises';
const p='F:/Claude/Reports/SpecPacks/NAMCONV_Claude/Naming_Convention_Test_Cases_NAMCONV_MapCreateAuth_Partial.xlsx';
const w=await SpreadsheetFile.importXlsx(await FileBlob.load(p)); const s=w.worksheets.getItem('Test Cases'); const out={};
function replace(v,a,b,id){if(v.split(a).length!==2) throw Error('Unexpected '+id+': '+a);return v.replace(a,b)}
for(let n=56;n<=60;n++){
 let row=n+8,id=`TC-NAMCONV-${String(n).padStart(3,'0')}`; if(s.getRange(`A${row}`).values[0][0]!==id)throw Error(id); let v=s.getRange(`F${row}`).values[0][0];
 if(n===56){
 v=replace(v,'verify the reference and new fixture are approved for this case','confirm the reference is a current-run case-owned fixture or a specifically approved existing fixture and the new fixture is authorized for this case',id);
 v=replace(v,'Find the prepared authorized current-run Geofence by ID and verify its name is AI_QA_TEST_NAMCONV_REF in the approved Project.','Find the prepared authorized Geofence by its recorded ID and verify its name is AI_QA_TEST_NAMCONV_REF in the approved Project. If its identity, name or scope cannot be verified, record BLOCKED and do not open the creation form; restore changed settings and known view only when safe, Save as needed, reload and reread, record unresolved if unverified, then stop.',id);
 }else{
 v=replace(v,'Otherwise open the prepared ', 'Otherwise verify both the reference and subject by their recorded IDs, names and Project scopes. If either cannot be verified, record BLOCKED, restore changed settings and known search only when safe, Save as needed, reload and reread, record unresolved if unverified, then stop. Open the prepared ',id);
 v=replace(v,'If no active bug applies and Save is disabled, record the UI blocking and preserve evidence; server-side rejection is unverified. If Save is enabled but the attempted edit or restoration is unauthorized or unsafe, record BLOCKED before Save. In either case, cancel without Save and verify the edit form closed. If closure is unverified, record unresolved and stop without changing settings. If Save is enabled and both the attempted edit and the restoration are authorized and safe, Save once.', 'If no active bug applies and Save is disabled, record the UI blocking and preserve evidence; server-side rejection is unverified. Cancel without Save and verify the edit form closed; if closure is unverified, record unresolved and stop without changing settings. Otherwise, if Save is enabled but the attempted edit or restoration is unauthorized or unsafe, record BLOCKED before Save, cancel without Save and verify the edit form closed; if closure is unverified, record unresolved and stop without changing settings. Otherwise, if Save is enabled and both the attempted edit and restoration are authorized and safe, Save once.',id);
 }
 out[`F${row}`]=v;
}
await fs.writeFile('F:/Claude/Workspace/namconv_dec07_artifact/map_branch_values.json',JSON.stringify(out)); console.log('prepared '+Object.keys(out).join(','));
