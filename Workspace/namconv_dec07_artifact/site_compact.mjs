import { FileBlob, SpreadsheetFile } from '@oai/artifact-tool';
import fs from 'node:fs/promises';
const dir='F:/Claude/Reports/SpecPacks/NAMCONV_Claude/';
const wb=await SpreadsheetFile.importXlsx(await FileBlob.load(dir+'Naming_Convention_Test_Cases_NAMCONV_ScopedEvidence_Partial.xlsx'));
const sh=wb.worksheets.getItem('Test Cases');
for(const [row,n] of [[158,140],[162,144],[166,148],[170,152]]){
 const id=`TC-NAMCONV-${n}`,cell=sh.getRange(`F${row}`),l=cell.values[0][0].split('\n');
 if(sh.getRange(`A${row}`).values[0][0]!==id || l.length!==9) throw Error(id);
 const subject=l[3].match(/subject (Camera|Smartphone|Smartwatch|Tracker) by name and ID/); if(!subject) throw Error('type '+id);
 const a='Safely restore settings/search; Save as needed, reload, reread and stop. Record any unresolved restoration.';
 l[0]='1. Open Settings > General > Naming Convention; record original settings. Verify current-run fixtures, edit and original-name restoration are authorized and safe; otherwise record BLOCKED and stop.';
 l[1]='2. If Unique Device is Off, verify enabling and restoring it are safe; otherwise record BLOCKED before Save. Set it On, Save if changed, reload and reread. If Save or verification fails or is uncertain, do not retry; reread actual settings if possible. '+a;
 l[2]='3. Open Manage > Sites and the prepared Site. If unavailable, record BLOCKED and '+a;
 l[3]=`4. Open Devices, record the search and open subject ${subject[1]} by name and ID. If unavailable, record Q-030 and `+a;
 l[4]='5. Open Overview > Device Details and locate Device Name. If unavailable, record Q-030; cancel any unsaved edit and verify closure. If unverified, record unresolved and stop without changing settings. Once closed, '+a;
 l[5]='6. Recheck exact active-bug exclusions before input. If this scenario matches a New/Active bug, record SKIPPED_ACTIVE_BUG, cancel without Save and verify closure; if unverified, record unresolved and stop without changing settings. Once closed, '+a+' Otherwise enter AI_QA_TEST_NAMCONV_REF and move focus away.';
 l[6]='7. Preserve validation, Save availability and post-Save outcome as evidence before cleanup; cancellation does not prove server rejection. Recheck bug scope. For an exact New/Active bug record SKIPPED_ACTIVE_BUG; for disabled, unauthorized or unsafe Save record the blocker. In either no-Save branch cancel, verify closure and inspect both IDs/names/scope; if closure/outcome is unverified or unexpectedly changed, record unresolved and stop. If unchanged, '+a+' Otherwise Save once only when enabled, authorized and safe. If completion is uncertain, do not retry or assume failure; safely close if possible and reload both IDs. If closure, identity or outcome is unverified, record unresolved and stop.';
 l[7]='8. Verify edit closure; reload and compare both IDs and names. If closure, identity or outcome is unverified or the reference changed, record unresolved and stop without changing records or settings.';
 l[8]='9. If the subject changed, restore its original unique name by authorized safe Save; reload and reread both IDs. If unchanged, do not Save a name restoration. If identity or restoration is unverified, record unresolved and stop. Once safe, restore changed settings and recorded Site search; Save as needed, reload and reread. Record unresolved if unverified; retain fixtures and audit residue.';
 cell.values=[[l.join('\n')]];
}
const pic=await wb.render({sheetName:'Test Cases',range:'A158:G158',scale:0.5,format:'png'});
await fs.writeFile('F:/Claude/Workspace/namconv_dec07_artifact/site_compact_after.png',new Uint8Array(await pic.arrayBuffer()));
await (await SpreadsheetFile.exportXlsx(wb)).save(dir+'NAMCONV_SiteCompact_artifact_rejected.xlsx');
console.log('changed 4');
