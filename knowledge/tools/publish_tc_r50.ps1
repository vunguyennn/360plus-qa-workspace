<#
.SYNOPSIS
  Publish the latest test-case workbook over the matching R5.0 file in F:\Test Case Knowledge, run the manual
  knowledge sync, then commit and push the sync state. Last step of a workbook batch (user rule 2026-11-25:
  do it without asking).
.DESCRIPTION
  1. Validates: source is an .xlsx outside the knowledge folder; target is an EXISTING *R5.0*.xlsx under
     F:\Test Case Knowledge (this script never creates files in the user's folder or touches other modules).
  2. Guards the user's edits: the target's current MD5 must equal the MD5 recorded in
     knowledge\Manual_Knowledge\.state.tsv (= what the last sync saw). If it differs the user (or someone) changed
     the file since: stop, unless -Force. Also stops when Excel has the target open (~$ lock file).
  3. Optional -Check runs knowledge\tools\check_tc_xlsx.ps1 on the source (V3.5 structure) and stops on FAIL.
  4. Backs up the old target to F:\Claude\Workspace\Backup\R50\ (git-ignored), copies, verifies MD5 source == target.
  5. Runs bash knowledge/tools/manual_kb_sync.sh (detects the changed file, extracts text of changed docx/txt/md).
  6. Stages ONLY knowledge/Manual_Knowledge/.state.tsv and knowledge/Manual_Knowledge/src, refuses if anything
     else is already staged, commits and pushes (never force). -NoCommit stops after the sync.
  Prints one summary line at the end for the batch report.
.PARAMETER Source   Latest workbook (repo copy = source of truth), e.g. Reports\SpecPacks\DLA_Claude\...Round3.xlsx
.PARAMETER Target   R5.0 file to overwrite, e.g. "F:\Test Case Knowledge\Device - Archive Log\Device_Log_Archive_Test_Cases_R5.0.xlsx"
.PARAMETER Label    Name used in the commit message (default: the target's module folder name)
.PARAMETER Note     Short note for the commit message, e.g. "139 cases, list controls"
.PARAMETER Check    Run check_tc_xlsx.ps1 on the source first
.PARAMETER Force    Overwrite although the target changed since the last sync (the old file is still backed up)
.PARAMETER DryRun   Print the plan and the checks, change nothing
.PARAMETER NoCommit Copy and sync but do not commit or push
.PARAMETER CoAuthor Attribution trailer for the commit message
.EXAMPLE
  powershell -File F:\Claude\knowledge\tools\publish_tc_r50.ps1 `
    -Source F:\Claude\Reports\SpecPacks\DLA_Claude\360Plus_Device_Log_Archive_Test_Cases_DLA_Round3_20261125.xlsx `
    -Target "F:\Test Case Knowledge\Device - Archive Log\Device_Log_Archive_Test_Cases_R5.0.xlsx" `
    -Note "165 cases" -Check
#>
param(
  [Parameter(Mandatory = $true)][string]$Source,
  [Parameter(Mandatory = $true)][string]$Target,
  [string]$Label = '',
  [string]$Note = '',
  [switch]$Check,
  [switch]$Force,
  [switch]$DryRun,
  [switch]$NoCommit,
  [string]$CoAuthor = 'Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>'
)
$ErrorActionPreference = 'Stop'
$ws     = 'F:\Claude'
$root   = 'F:\Test Case Knowledge'
$state  = "$ws\knowledge\Manual_Knowledge\.state.tsv"
$backup = "$ws\Workspace\Backup\R50"

function Stop-Publish([string]$msg) { Write-Output "STOP: $msg"; exit 1 }
function Get-Md5([string]$p) { (Get-FileHash -LiteralPath $p -Algorithm MD5).Hash.ToLower() }

# ---- 1. validate paths ----
if (-not (Test-Path -LiteralPath $Source -PathType Leaf)) { Stop-Publish "source not found: $Source" }
if (-not (Test-Path -LiteralPath $Target -PathType Leaf)) { Stop-Publish "target does not exist (this script never creates files in $root): $Target" }
$src = (Resolve-Path -LiteralPath $Source).Path
$tgt = (Resolve-Path -LiteralPath $Target).Path
if ($src -notmatch '\.xlsx$') { Stop-Publish 'source must be an .xlsx' }
if ($tgt -notmatch '\.xlsx$' -or (Split-Path $tgt -Leaf) -notmatch 'R5\.0') { Stop-Publish 'target must be an existing *R5.0*.xlsx' }
if (-not $tgt.StartsWith("$root\", [StringComparison]::OrdinalIgnoreCase)) { Stop-Publish "target must be under $root" }
if ($src.StartsWith("$root\", [StringComparison]::OrdinalIgnoreCase)) { Stop-Publish 'source must be the repo copy, not a file inside the knowledge folder' }
if ($src -eq $tgt) { Stop-Publish 'source and target are the same file' }
$rel = $tgt.Substring($root.Length + 1).Replace('\', '/')
if (-not $Label) { $Label = (Split-Path (Split-Path $tgt -Parent) -Leaf) }

# ---- 2. guard the user's edits ----
$lock = Join-Path (Split-Path $tgt -Parent) ('~$' + (Split-Path $tgt -Leaf))
if (Test-Path -LiteralPath $lock) { Stop-Publish "target is open in Excel (lock file $lock). Close it first." }
$tgtMd5 = Get-Md5 $tgt
$srcMd5 = Get-Md5 $src
$recorded = $null
if (Test-Path -LiteralPath $state) {
  foreach ($line in Get-Content -LiteralPath $state -Encoding UTF8) {
    $f = $line -split "`t", 2
    if ($f.Count -eq 2 -and $f[1] -eq $rel) { $recorded = $f[0]; break }
  }
}
$edited = ($null -eq $recorded) -or ($recorded -ne $tgtMd5)
Write-Output "Target : $rel"
Write-Output "MD5    : source $srcMd5 | target now $tgtMd5 | recorded at last sync $(if ($recorded) { $recorded } else { '(none)' })"
$needCopy = ($srcMd5 -ne $tgtMd5)
if (-not $needCopy) { Write-Output 'Target already equals source: copy skipped, sync and commit still run.' }
if ($needCopy -and $edited -and -not $Force) {
  Stop-Publish 'target differs from the last synced state (edited by the user, or never synced). Read the change first (run manual_kb_sync.sh --check); use -Force only after the user agreed. Nothing was changed.'
}

# ---- 3. optional structure check ----
if ($Check) {
  Write-Output '-- check_tc_xlsx.ps1 on source --'
  $out = & powershell -NoProfile -File "$ws\knowledge\tools\check_tc_xlsx.ps1" -Path $src 2>&1
  $out | Select-Object -Last 6 | ForEach-Object { Write-Output "   $_" }
  if ($LASTEXITCODE -ne 0) { Stop-Publish 'workbook check FAILED; fix the workbook first (nothing was changed).' }
}

if ($DryRun) {
  $plan = if ($needCopy) { "back up target to $backup, copy source over target, verify MD5, " } else { '' }
  Write-Output "DRYRUN: would ${plan}run manual_kb_sync.sh$(if (-not $NoCommit) { ', commit and push .state.tsv + src' })."
  exit 0
}

# ---- 4. backup, copy, verify ----
$newMd5 = $tgtMd5
if ($needCopy) {
  New-Item -ItemType Directory -Force -Path $backup | Out-Null
  $stamp = Get-Date -Format 'yyyyMMdd_HHmmss'
  $bak = Join-Path $backup ("{0}_{1}" -f $stamp, (Split-Path $tgt -Leaf))
  Copy-Item -LiteralPath $tgt -Destination $bak
  try { Copy-Item -LiteralPath $src -Destination $tgt -Force } catch { Stop-Publish "copy failed (file locked?): $($_.Exception.Message). The old target is unchanged or backed up at $bak" }
  $newMd5 = Get-Md5 $tgt
  if ($newMd5 -ne $srcMd5) {
    Copy-Item -LiteralPath $bak -Destination $tgt -Force
    Stop-Publish 'MD5 mismatch after copy; the old target was restored from the backup.'
  }
  Write-Output "Copied : MD5 verified $newMd5 (backup $bak)"
}

# ---- 5. manual knowledge sync ----
$bash = (Get-Command bash -ErrorAction SilentlyContinue).Source
if (-not $bash) {
  # Git for Windows ships bash next to git (F:\Git\bin\bash.exe or <git root>\usr\bin\bash.exe)
  $git = (Get-Command git -ErrorAction SilentlyContinue).Source
  if ($git) {
    $gitRoot = Split-Path (Split-Path $git -Parent) -Parent
    foreach ($c in @("$gitRoot\bin\bash.exe", "$gitRoot\usr\bin\bash.exe", 'F:\Git\bin\bash.exe', 'F:\Git\usr\bin\bash.exe')) { if (Test-Path -LiteralPath $c) { $bash = $c; break } }
  }
}
if (-not $bash) { Stop-Publish 'bash not found in PATH; run `bash knowledge/tools/manual_kb_sync.sh` yourself, then commit .state.tsv' }
Push-Location $ws
try {
  Write-Output '-- manual_kb_sync.sh --'
  & $bash 'knowledge/tools/manual_kb_sync.sh' 2>&1 | ForEach-Object { Write-Output "   $_" }
  if ($NoCommit) { Write-Output "NOCOMMIT: $Label R5.0 published and synced; commit knowledge/Manual_Knowledge/.state.tsv yourself."; exit 0 }

  # ---- 6. commit + push (only the sync state) ----
  $staged = @(git diff --cached --name-only)
  if ($staged.Count -gt 0) { Stop-Publish "other files are already staged ($($staged -join ', ')); commit or unstage them first. Sync state is not committed." }
  git add -- 'knowledge/Manual_Knowledge/.state.tsv' 'knowledge/Manual_Knowledge/src'
  $staged = @(git diff --cached --name-only)
  if ($staged.Count -eq 0) { Write-Output "Sync state unchanged, nothing to commit. $Label R5.0 = latest workbook."; exit 0 }
  $subject = "Manual knowledge sync: $Label R5.0 = latest workbook" + $(if ($Note) { " ($Note)" } else { '' })
  git commit -q -m $subject -m $CoAuthor
  if ($LASTEXITCODE -ne 0) { Stop-Publish 'git commit failed' }
  git push 2>&1 | ForEach-Object { Write-Output "   $_" }
  if ($LASTEXITCODE -ne 0) { Stop-Publish 'git push FAILED (auth or non-fast-forward). Commit is local; do not force-push, report to the user.' }
  Write-Output "DONE: $Label R5.0 = latest workbook (MD5 $newMd5), sync committed and pushed ($($staged.Count) file(s)): $subject"
} finally { Pop-Location }
