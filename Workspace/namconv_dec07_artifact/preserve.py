from pathlib import Path
from zipfile import ZipFile
import re, html
import sys
import openpyxl

root=Path(r'F:\Claude\Reports\SpecPacks\NAMCONV_Claude')
if len(sys.argv)>1:
    src=root/sys.argv[1]; draft=root/sys.argv[2]; out=root/sys.argv[3]
    rows=[int(n) for n in sys.argv[4].split(',')]
else:
    src=root/'Naming_Convention_Test_Cases_NAMCONV_ShortDuplicateCancel_Partial.xlsx'
    draft=root/'Naming_Convention_Test_Cases_NAMCONV_ShortSetupSafety_Partial.xlsx'
    out=root/'Naming_Convention_Test_Cases_NAMCONV_ShortSetupPreserved_Partial.xlsx'
    rows=list(range(82,94))+[95,96,97]
ws=openpyxl.load_workbook(draft,read_only=True,data_only=True).active
values={f'F{r}':ws[f'F{r}'].value for r in rows}
with ZipFile(src) as inp, ZipFile(out,'w') as dst:
    for item in inp.infolist():
        data=inp.read(item.filename)
        if item.filename=='xl/worksheets/sheet1.xml':
            text=data.decode('utf-8')
            for coord,value in values.items():
                pattern=rf'<c\b(?=[^>]*\br="{coord}")[^>]*>.*?</c>'
                def replace(m):
                    old=m.group(0)
                    tag=old[:old.index('>')]
                    tag=re.sub(r'\s+t="[^"]*"','',tag)
                    return tag+' t="inlineStr"><is><t xml:space="preserve">'+html.escape(value,quote=False)+'</t></is></c>'
                text,count=re.subn(pattern,replace,text,count=1,flags=re.DOTALL)
                if count!=1: raise ValueError(f'Missing {coord}')
            data=text.encode('utf-8')
        dst.writestr(item,data)
print('updated',len(values),out)
