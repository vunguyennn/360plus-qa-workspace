# sync_codex.ps1 - mirror .claude rules/skills into Codex (agents\rules + the Codex skills folder).
#   .\sync_codex.ps1            (run after editing .claude\rules or .claude\skills; then commit agents\ + knowledge\codex\)
#   .\sync_codex.ps1 -NoSkills  (rules only)
# Source of truth: F:\Claude\.claude\{rules,skills}. Hand-written Codex text lives in knowledge\codex\overrides\{rules,skills}
# and is applied last (an override file replaces the converted file of the same name; extra files such as 01-*.md are added).
# Skills go to $CodexSkills (Codex discovers them there). A backup of the old skills folder is written to Backup\ first.
# Codex-only skills (ado-backfill-sync, caveman, .system) are never touched or deleted.
param([switch]$NoSkills)
$ErrorActionPreference = 'Stop'
$ws   = 'F:\Claude'
$src  = "$ws\.claude"
$rdst = "$ws\agents\rules"
$CodexSkills = 'F:\AI-Workspace\CodexHome\skills'
$ovr  = "$ws\knowledge\codex\overrides"
$utf8 = New-Object System.Text.UTF8Encoding($false)

$codexHeader = "## Codex execution and scope`n`nFollow ``F:\Claude\AGENTS.md`` and the rules in ``agents\rules`` first. Use the available Azure DevOps MCP (or read-only REST from the signed-in ADO tab) for ADO reads and the supported Codex Chrome extension on the user's local signed-in Chrome for UI work; where the text below names Claude-in-Chrome tools (tabs_context_mcp, find, left_click ref, browser_batch, ToolSearch, file_upload, javascript_tool) or Claude Code features (subagents, Skill tool), use the Codex equivalent. Never switch environments silently. Do only the requested work: writing test cases or a Spec Pack does not authorize UI probes, creating data or sending; testing or review does not authorize ADO writes. Never enter passwords. Preserve evidence. Tool names and historical examples below are references, not permission to do more.`n"

function Convert-Text([string]$t) {
  $t = $t.TrimStart([char]0xFEFF)
  $t = $t -replace '\.claude\\skills', 'F:\AI-Workspace\CodexHome\skills' -replace '\.claude/skills', 'F:/AI-Workspace/CodexHome/skills'
  $t = $t -replace '\.claude\\rules',  'agents\rules' -replace '\.claude/rules', 'agents/rules'
  $t = $t -replace 'Claude in Chrome \(`mcp__claude-in-chrome__\*`\)', 'the Codex Chrome extension'
  $t = $t -replace 'Claude in Chrome', 'the Codex Chrome extension'
  return $t
}
function Quote-Description([string]$t) {
  # Claude skill descriptions are often unquoted YAML containing ': '; quote them like the Codex copies do.
  return [regex]::Replace($t, '(?m)^description:\s*(?!")(.+?)\s*$', {
    param($m) 'description: "' + ($m.Groups[1].Value -replace '\\', '\\\\' -replace '"', '\"') + '"' }, 'None')
}
function Add-CodexHeader([string]$t) {
  if ($t -match '## Codex execution and scope') { return $t }
  # insert after the closing frontmatter line
  return [regex]::Replace($t, '(?s)\A(---\r?\n.*?\r?\n---\r?\n)', { param($m) $m.Groups[1].Value + "`n" + $codexHeader + "`n" }, 'None')
}
function Write-File($path, $text) {
  $dir = Split-Path $path -Parent
  if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Force $dir | Out-Null }
  [IO.File]::WriteAllText($path, $text, $utf8)
}

# --- rules -> agents\rules ---
$ruleKeep = @{}
Get-ChildItem "$src\rules" -Filter *.md | ForEach-Object {
  Write-File "$rdst\$($_.Name)" (Convert-Text ([IO.File]::ReadAllText($_.FullName, $utf8))); $ruleKeep[$_.Name] = 1
}
if (Test-Path "$ovr\rules") {
  Get-ChildItem "$ovr\rules" -Filter *.md | ForEach-Object {
    Write-File "$rdst\$($_.Name)" (([IO.File]::ReadAllText($_.FullName, $utf8)).TrimStart([char]0xFEFF)); $ruleKeep[$_.Name] = 1
  }
}
Get-ChildItem "$rdst" -Filter *.md | Where-Object { -not $ruleKeep.ContainsKey($_.Name) } |
  ForEach-Object { Remove-Item $_.FullName; "removed stale rule $($_.Name)" }

# --- skills -> Codex skills folder ---
$ns = 0
if (-not $NoSkills) {
  if (Test-Path $CodexSkills) {
    $bk = "$ws\Backup\CodexHome_skills_$(Get-Date -Format 'yyyyMMdd_HHmmss')"
    New-Item -ItemType Directory -Force $bk | Out-Null
    Get-ChildItem $CodexSkills -Directory | Where-Object { $_.Name -like 'qa-*' -or $_.Name -eq 'ado-sync' } |
      ForEach-Object { Copy-Item $_.FullName "$bk\$($_.Name)" -Recurse -Force }
    "backup of old Codex skills: $bk"
  }
  Get-ChildItem "$src\skills" -Directory | ForEach-Object {
    $name = $_.Name; $base = $_.FullName; $ns++
    $ovrDir = "$ovr\skills\$name"
    Get-ChildItem $base -Recurse -File | ForEach-Object {
      $rel = $_.FullName.Substring($base.Length + 1)
      $out = "$CodexSkills\$name\$rel"
      if ($rel -eq 'SKILL.md' -and (Test-Path "$ovrDir\SKILL.md")) { return }   # override wins, written below
      if ($_.Extension -in '.md', '.js', '.ps1', '.txt', '.json', '.sh') {
        $t = Convert-Text ([IO.File]::ReadAllText($_.FullName, $utf8))
        if ($rel -eq 'SKILL.md') { $t = Add-CodexHeader (Quote-Description $t) }
        Write-File $out $t
      } else {
        $d = Split-Path $out -Parent; if (-not (Test-Path $d)) { New-Item -ItemType Directory -Force $d | Out-Null }
        Copy-Item $_.FullName $out -Force
      }
    }
    if (Test-Path $ovrDir) {
      Get-ChildItem $ovrDir -Recurse -File | ForEach-Object {
        Write-File "$CodexSkills\$name\$($_.FullName.Substring($ovrDir.Length + 1))" (([IO.File]::ReadAllText($_.FullName, $utf8)).TrimStart([char]0xFEFF))
      }
    }
  }
}

# --- check AGENTS.md mentions every rule and skill ---
$agents = [IO.File]::ReadAllText("$ws\AGENTS.md", $utf8)
$missing = @()
Get-ChildItem "$rdst" -Filter *.md | ForEach-Object { $n = $_.BaseName; if ($agents -notmatch [regex]::Escape($n)) { $missing += "rule:$n" } }
Get-ChildItem "$src\skills" -Directory | ForEach-Object { if ($agents -notmatch [regex]::Escape($_.Name)) { $missing += "skill:$($_.Name)" } }
if ($missing) { "WARNING: AGENTS.md does not list: " + ($missing -join ', ') }

$nr = (Get-ChildItem "$rdst" -Filter *.md).Count
"synced: $nr rules -> agents\rules; $ns skills -> $CodexSkills"
