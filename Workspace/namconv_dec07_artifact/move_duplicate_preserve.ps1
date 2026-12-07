$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem
$root='F:\Claude\Reports\SpecPacks\NAMCONV_Claude'
$src=Join-Path $root 'Naming_Convention_Test_Cases_NAMCONV_MapDuplicateGuard_Partial.xlsx'
$out=Join-Path $root 'Naming_Convention_Test_Cases_NAMCONV_MoveDuplicateGuard_Partial.xlsx'
$values=Get-Content -Raw 'F:\Claude\Workspace\namconv_dec07_artifact\move_duplicate_values.json' | ConvertFrom-Json
Copy-Item -LiteralPath $src -Destination $out
$zip=[System.IO.Compression.ZipFile]::Open($out,[System.IO.Compression.ZipArchiveMode]::Update)
try {
 $e=$zip.GetEntry('xl/worksheets/sheet1.xml'); $reader=[IO.StreamReader]::new($e.Open()); try {$xml=$reader.ReadToEnd()} finally {$reader.Dispose()}; $e.Delete()
 foreach($prop in $values.PSObject.Properties){
  $coord=$prop.Name; $pattern='<c\b(?=[^>]*\br="'+$coord+'")[^>]*>.*?</c>'
  $m=[regex]::Match($xml,$pattern,[System.Text.RegularExpressions.RegexOptions]::Singleline); if(!$m.Success) {throw "Missing $coord"}
  $tag=$m.Value.Substring(0,$m.Value.IndexOf('>')); $tag=[regex]::Replace($tag,'\s+t="[^"]*"','')
  $new=$tag+' t="inlineStr"><is><t xml:space="preserve">'+[System.Security.SecurityElement]::Escape([string]$prop.Value)+'</t></is></c>'
  $xml=$xml.Substring(0,$m.Index)+$new+$xml.Substring($m.Index+$m.Length)
 }
 $e=$zip.CreateEntry('xl/worksheets/sheet1.xml'); $writer=[IO.StreamWriter]::new($e.Open(),[Text.UTF8Encoding]::new($false)); try {$writer.Write($xml)} finally {$writer.Dispose()}
} finally {$zip.Dispose()}
Write-Output "Created $out"




