# preflight.ps1 - chay dau phien QA (khong dung browser). In tom tat de khoi doc nhieu file.
#   .\preflight.ps1
$ws = 'F:\Claude'
Write-Output '== Build log (dong cuoi) =='
Get-Content "$ws\Workspace\QA_Build_Version.md" -Encoding UTF8 -Tail 2
Write-Output "`n== Handoff / checkpoint moi nhat =="
Get-ChildItem "$ws\knowledge\session-state" -File | Where-Object { $_.Name -match '^(HANDOFF|checkpoint)' } |
  Sort-Object LastWriteTime -Descending | Select-Object -First 2 | ForEach-Object { '{0}  ({1:yyyy-MM-dd HH:mm})' -f $_.Name, $_.LastWriteTime }
$q = "$ws\knowledge\Open_BA_Questions.md"
if (Test-Path $q) {
  $open = (Select-String -Path $q -Pattern '^\|\s*BA-\d+.*\|\s*OPEN\s*\|' -Encoding UTF8).Count
  Write-Output "`n== Cau hoi BA dang mo: $open (knowledge\Open_BA_Questions.md) =="
}
$pq = "$ws\knowledge\Pending_QA_Items.md"
if (Test-Path $pq) {
  $po = (Select-String -Path $pq -Pattern '^\|\s*PQ-\d+.*\|\s*OPEN\s*\|' -Encoding UTF8).Count
  Write-Output "== Viec QA con treo: $po (knowledge\Pending_QA_Items.md) =="
}
$l = "$ws\Workspace\Test_Data_Ledger.md"
if (Test-Path $l) {
  $act = (Select-String -Path $l -Pattern '\|\s*Active\s*\|' -Encoding UTF8).Count
  Write-Output "== Event Active con lai trong ledger: $act (Workspace\Test_Data_Ledger.md) =="
}
# ---- Kho ADO (Codex cap nhat moi ngay): phat hien thay doi, tu dong dong bo digest, hien muc moi chua duyet ----
Write-Output "`n== Kho F:\360Plus_QA_Knowledge =="
$null = & powershell -NoProfile -ExecutionPolicy Bypass -File "$ws\knowledge\tools\kb_sync.ps1" -Check -Quiet
if ($LASTEXITCODE -eq 10) {
  Write-Output 'Nguon DA DOI -> dang dong bo digest...'
  & powershell -NoProfile -ExecutionPolicy Bypass -File "$ws\knowledge\tools\kb_sync.ps1"
} elseif ($LASTEXITCODE -eq 0) { Write-Output 'Khong doi so voi digest lan truoc.' }
$cl = "$ws\knowledge\ADO_Digest\Changelog.md"
if (Test-Path $cl) {
  $c = [IO.File]::ReadAllText($cl, [Text.Encoding]::UTF8)
  $n = ([regex]::Matches($c, '\(UNREVIEWED\)')).Count
  if ($n -gt 0) {
    Write-Output "CO $n muc UNREVIEWED trong knowledge\ADO_Digest\Changelog.md -> doc muc dau, cap nhat knowledge lien quan (skill qa-kb-review), roi chay kb_sync.ps1 -MarkReviewed"
    $c.Split("`n") | Select-Object -Skip 2 -First 22 | ForEach-Object { if ($_.Length -gt 200) { $_.Substring(0, 200) } else { $_ } }
  } else { Write-Output 'Changelog: khong co muc UNREVIEWED.' }
}
# ---- Team test cases (F:\Claude\Test Cases): incremental digest; only changed files are re-read (about 1 s when nothing changed) ----
Write-Output "`n== Test Cases =="
& powershell -NoProfile -ExecutionPolicy Bypass -File "$ws\knowledge\tools\build_tc_digest.ps1" | Select-Object -Last 2
$tcl = "$ws\knowledge\Test_Cases\Changelog.md"
if (Test-Path $tcl) { $nn = ([regex]::Matches([IO.File]::ReadAllText($tcl, [Text.Encoding]::UTF8), '\(UNREVIEWED\)')).Count; if ($nn) { Write-Output "Test Cases: $nn muc UNREVIEWED -> chi doc muc dau, tra ID bang tc_lookup.ps1 -Part name/exp, roi build_tc_digest.ps1 -MarkReviewed"; [IO.File]::ReadAllLines($tcl, [Text.Encoding]::UTF8) | Select-Object -Skip 2 -First 8 } }
Write-Output "`n== Note module cu (bug state qua 14 ngay) =="
& powershell -NoProfile -ExecutionPolicy Bypass -File "$ws\knowledge\tools\kb_stale.ps1"
Write-Output "`n== Index ticket ADO (chi dung lai khi co item moi) =="
& bash "$ws/knowledge/tools/ado_item_index.sh" --ensure
Write-Output "`n== Thu muc F:\Test Case Knowledge (manual, chi liet ke file doi) =="
& bash "$ws/knowledge/tools/manual_kb_sync.sh"
Write-Output "`n== Note module: so voi mau chuan (kb_note_check) =="
& bash "$ws/knowledge/tools/kb_note_check.sh" | Select-Object -Last 1
Write-Output "`n== Index tieu de knowledge (kb_find) =="
& bash "$ws/knowledge/tools/kb_find.sh" --build
Write-Output "`n== Quet story moi =="
& powershell -NoProfile -ExecutionPolicy Bypass -File "$ws\knowledge\tools\story_coverage.ps1"
Write-Output @'

== Viec can lam trong browser (mot lan, khong chup anh) ==
1. tabs_context_mcp (createIfEmpty). QA tab = qaweb360plus; ADO tab = appvity.visualstudio.com (REST chi chay o tab ADO).
2. Avatar > About: doc build; so voi dong cuoi o tren. Khac nhau -> ghi Workspace\QA_Build_Version.md va nhac "build drift" (qa-core).
3. Doc state cac bug can loai tru (Knowledge: Open_BA_Questions / handoff) bang MOT lan workitemsbatch (references\ado-rest-snippets.md).
4. Story moi: o tab ADO chay knowledge\tools\ado_new_stories.js (SINCE = ngay o tren) -> story_coverage.ps1 -Ids "<window._nsIds>"
   -> ghi story NO SUITE (bo KVD/Logistics/infra/mobile) vao Test_Cases\Coverage_Gaps.md -> story_coverage.ps1 -MarkScanned.
   Viet test case cho story moi: ado_export_stories.js (hoi user truoc khi tai file) -> ado_export_to_txt.ps1 -> make_tc_xlsx.ps1.
'@
