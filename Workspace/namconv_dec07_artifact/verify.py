from pathlib import Path
import openpyxl,zipfile
root=Path(r'F:\Claude\Reports\SpecPacks\NAMCONV_Claude')
src=root/'Naming_Convention_Test_Cases_NAMCONV_ShortDuplicateCancel_Partial.xlsx'
dst=root/'Naming_Convention_Test_Cases_NAMCONV_ShortSetupPreserved_Partial.xlsx'
a=openpyxl.load_workbook(src); b=openpyxl.load_workbook(dst)
x=a.active;y=b.active
diff=[c.coordinate for row in y for c in row if x[c.coordinate].value!=c.value]
expected=['F'+str(i) for i in list(range(82,94))+[95,96,97]]
assert diff==expected,(len(diff),diff)
assert x.auto_filter.ref==y.auto_filter.ref and x.freeze_panes==y.freeze_panes
assert all(x[c.coordinate].style_id==c.style_id for row in y for c in row)
with zipfile.ZipFile(src) as za,zipfile.ZipFile(dst) as zb:
    assert za.namelist()==zb.namelist()
    assert all(za.read(n)==zb.read(n) for n in za.namelist() if n!='xl/worksheets/sheet1.xml')
print('15 intended Steps cells only; styles, filter, freeze, and all other zip parts preserved')
