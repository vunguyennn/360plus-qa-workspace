Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem
$base='F:\Claude\Reports\SpecPacks\NAMCONV_Claude\Naming_Convention_Test_Cases_NAMCONV_'
$a=[IO.Compression.ZipFile]::OpenRead($base+'MapDuplicateGuard_Partial.xlsx');$b=[IO.Compression.ZipFile]::OpenRead($base+'MoveDuplicateGuard_Partial.xlsx')
try {
 $an=@($a.Entries | ForEach-Object FullName | Sort-Object);$bn=@($b.Entries | ForEach-Object FullName | Sort-Object);if(Compare-Object $an $bn){throw 'entry names differ'}
 foreach($name in $an){$s1=$a.GetEntry($name).Open();$s2=$b.GetEntry($name).Open();try {$m1=[IO.MemoryStream]::new();$m2=[IO.MemoryStream]::new();$s1.CopyTo($m1);$s2.CopyTo($m2);if($name -eq 'xl/worksheets/sheet1.xml'){$t1=[Text.Encoding]::UTF8.GetString($m1.ToArray());$t2=[Text.Encoding]::UTF8.GetString($m2.ToArray());foreach($row in @(84,87,90,93,97)){$pat='<c\b(?=[^>]*\br="F'+$row+'")[^>]*>.*?</c>';$t1=[regex]::Replace($t1,$pat,'<changed/>',[System.Text.RegularExpressions.RegexOptions]::Singleline);$t2=[regex]::Replace($t2,$pat,'<changed/>',[System.Text.RegularExpressions.RegexOptions]::Singleline)};if($t1 -cne $t2){throw 'Unexpected worksheet changes'}} else {if([Convert]::ToBase64String($m1.ToArray()) -cne [Convert]::ToBase64String($m2.ToArray())){throw "Changed $name"}}} finally {$s1.Dispose();$s2.Dispose();$m1.Dispose();$m2.Dispose()}}
 'Verified all other ZIP content and worksheet XML unchanged.'
} finally {$a.Dispose();$b.Dispose()}




