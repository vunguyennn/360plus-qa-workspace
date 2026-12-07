import {FileBlob,SpreadsheetFile} from '@oai/artifact-tool'; import fs from 'node:fs/promises';
let d='F:/Claude/Reports/SpecPacks/NAMCONV_Claude/'; let a=await SpreadsheetFile.importXlsx(await FileBlob.load(d+'Naming_Convention_Test_Cases_NAMCONV_MapDuplicateGuard_Partial.xlsx'));let b=await SpreadsheetFile.importXlsx(await FileBlob.load(d+'Naming_Convention_Test_Cases_NAMCONV_MoveDuplicateGuard_Partial.xlsx'));
let x=a.worksheets.getItem('Test Cases'), y=b.worksheets.getItem('Test Cases');let diff=[];
for(let row=1;row<=1700;row+=100){let end=Math.min(row+99,1700);let u=x.getRange(`A${row}:J${end}`).values,v=y.getRange(`A${row}:J${end}`).values; for(let i=0;i<u.length;i++)for(let j=0;j<10;j++)if(u[i][j]!==v[i][j])diff.push(String.fromCharCode(65+j)+(row+i));}
if(JSON.stringify(diff)!==JSON.stringify(['F84','F87','F90','F93','F97']))throw Error(JSON.stringify(diff)); console.log('Only intended cells changed: '+diff.join(', '));let img=await b.render({sheetName:'Test Cases',range:'A84:G84',scale:0.5,format:'png'});await fs.writeFile('F:/Claude/Workspace/namconv_dec07_artifact/move_duplicate_guard.png',new Uint8Array(await img.arrayBuffer()));



