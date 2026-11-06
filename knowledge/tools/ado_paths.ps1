# ado_paths.ps1 - resolve the F:\360Plus_QA_Knowledge layout (dot-source it: . "$PSScriptRoot\ado_paths.ps1").
# New layout first (knowledge\, sync\, reports\), old layout as fallback (ADO_Knowledge\, Sync_State\batch_*\, Execution_Reports\).
# Spec: F:\Claude\Reports\ADO_Sync_Restructure\ADO_Sync_Structure_Spec.md (section 4, read contract).
function Get-AdoPaths([string]$Root = 'F:\360Plus_QA_Knowledge') {
  $new = Test-Path "$Root\knowledge\00_Master_Index.md"
  $k = if ($new) { "$Root\knowledge" } else { "$Root\ADO_Knowledge" }
  if (Test-Path "$Root\sync\business_rules.jsonl") { $rules = @("$Root\sync\business_rules.jsonl") }
  else { $rules = @(Get-ChildItem "$Root\Sync_State" -Directory -Filter 'batch_*' -ErrorAction SilentlyContinue | ForEach-Object { Join-Path $_.FullName 'business_rules.jsonl' } | Where-Object { Test-Path $_ }) }
  if (Test-Path "$Root\sync\workflows.json") { $wf = @("$Root\sync\workflows.json") }
  else { $wf = @(Get-ChildItem "$Root\Sync_State" -Directory -Filter 'batch_*' -ErrorAction SilentlyContinue | ForEach-Object { Join-Path $_.FullName 'workflows.json' } | Where-Object { Test-Path $_ }) }
  $reports = if (Test-Path "$Root\reports") { "$Root\reports" } else { "$Root\Execution_Reports" }
  $last = 0
  if (Test-Path "$Root\sync\state.json") { try { $last = [int](Get-Content "$Root\sync\state.json" -Raw | ConvertFrom-Json).lastBatch } catch { $last = 0 } }
  if (-not $last) {
    foreach ($r in Get-ChildItem $reports -Filter 'Batch_*_Execution_Report.md' -File -ErrorAction SilentlyContinue) {
      $m = [regex]::Match($r.Name, '^Batch_(\d+)_'); if ($m.Success -and [int]$m.Groups[1].Value -gt $last) { $last = [int]$m.Groups[1].Value }
    }
  }
  [pscustomobject]@{
    Root = $Root; Layout = $(if ($new) { 'new' } else { 'old' })
    Knowledge = $k; Sources = "$k\Sources"
    MasterIndex = "$k\00_Master_Index.md"; BugFile = "$k\10_Bug_Regression_Knowledge.md"; GapFile = "$k\11_Knowledge_Gaps.md"
    RuleFiles = $rules; WorkflowFiles = $wf; Reports = $reports; LastBatch = $last
  }
}
