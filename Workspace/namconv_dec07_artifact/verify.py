from pathlib import Path
import openpyxl,zipfile,sys
root=Path(r'F:\Claude\Reports\SpecPacks\NAMCONV_Claude')
if len(sys.argv)>1:
    src=root/sys.argv[1];dst=root/sys.argv[2]; rows=[int(n) for n in sys.argv[3].split(',')]
else:
    src=root/'Naming_Convention_Test_Cases_NAMCONV_ShortDuplicateCancel_Partial.xlsx'
    dst=root/'Naming_Convention_Test_Cases_NAMCONV_ShortSetupPreserved_Partial.xlsx'
    rows=list(range(82,94))+[95,96,97]
a=openpyxl.load_workbook(src); b=openpyxl.load_workbook(dst)
x=a.active;y=b.active
diff=[c.coordinate for row in y for c in row if x[c.coordinate].value!=c.value]
expected=['F'+str(i) for i in rows]
assert diff==expected,(len(diff),diff)
assert x.auto_filter.ref==y.auto_filter.ref and x.freeze_panes==y.freeze_panes
assert all(x[c.coordinate].style_id==c.style_id for row in y for c in row)
with zipfile.ZipFile(src) as za,zipfile.ZipFile(dst) as zb:
    assert za.namelist()==zb.namelist()
    assert all(za.read(n)==zb.read(n) for n in za.namelist() if n!='xl/worksheets/sheet1.xml')
print(f'{len(rows)} intended Steps cells only; styles, filter, freeze, and all other zip parts preserved')
