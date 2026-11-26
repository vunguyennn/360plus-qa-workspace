# sync_antigravity.ps1 - mirror .claude rules/skills into .agent for Antigravity and build the one-file prompt bundle.
#   .\sync_antigravity.ps1            (run after editing .claude\rules or .claude\skills, then commit .agent + bundle)
# Source of truth: F:\Claude\.claude\{rules,skills}. Authored (never overwritten): .agent\rules\NN-*.md, .agent\workflows\*.
# Overrides applied last: knowledge\antigravity\overrides\{rules,skills}.
$ErrorActionPreference = 'Stop'
$ws   = 'F:\Claude'
$src  = "$ws\.claude"
$dst  = "$ws\.agent"
$ovr  = "$ws\knowledge\antigravity\overrides"
$utf8 = New-Object System.Text.UTF8Encoding($false)

function Convert-Text([string]$t) {
  $t = $t -replace '\.claude\\skills', '.agent\skills' -replace '\.claude/skills', '.agent/skills'
  $t = $t -replace '\.claude\\rules',  '.agent\rules'  -replace '\.claude/rules',  '.agent/rules'
  $t = $t -replace 'F:\\Claude\\CLAUDE\.md', 'F:\Claude\GEMINI.md'
  $t = $t -replace 'Claude in Chrome', 'the browser tool (Antigravity browser, see rule 00-antigravity-tool-mapping)'
  return $t
}
function Add-RuleFrontmatter([string]$t) {
  if ($t.TrimStart().StartsWith('---')) { return $t }
  $first = ($t -split "`r?`n" | Where-Object { $_ -match '^#\s' } | Select-Object -First 1) -replace '^#\s*', ''
  $first = ($first -replace '"', "'")
  return "---`ntrigger: always_on`ndescription: $first`n---`n`n$t"
}
function Write-File($path, $text) {
  $dir = Split-Path $path -Parent
  if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Force $dir | Out-Null }
  [IO.File]::WriteAllText($path, $text, $utf8)
}

# --- rules ---
$ruleKeep = @{}
Get-ChildItem "$src\rules" -Filter *.md | ForEach-Object {
  $t = Add-RuleFrontmatter (Convert-Text ([IO.File]::ReadAllText($_.FullName, $utf8)))
  Write-File "$dst\rules\$($_.Name)" $t; $ruleKeep[$_.Name] = 1
}
if (Test-Path "$ovr\rules") {
  Get-ChildItem "$ovr\rules" -Filter *.md | ForEach-Object {
    $t = Add-RuleFrontmatter ([IO.File]::ReadAllText($_.FullName, $utf8))
    Write-File "$dst\rules\$($_.Name)" $t; $ruleKeep[$_.Name] = 1
  }
}
Get-ChildItem "$dst\rules" -Filter *.md | Where-Object { $_.Name -notmatch '^\d\d-' -and -not $ruleKeep.ContainsKey($_.Name) } |
  ForEach-Object { Remove-Item $_.FullName; "removed stale rule $($_.Name)" }

# --- skills ---
$skillKeep = @{}
Get-ChildItem "$src\skills" -Directory | ForEach-Object {
  $skillKeep[$_.Name] = 1
  $base = $_.FullName
  Get-ChildItem $base -Recurse -File | ForEach-Object {
    $out = "$dst\skills\" + $_.FullName.Substring("$src\skills\".Length)
    if ($_.Extension -in '.md', '.js', '.ps1', '.txt', '.json') {
      Write-File $out (Convert-Text ([IO.File]::ReadAllText($_.FullName, $utf8)))
    } else {
      $d = Split-Path $out -Parent; if (-not (Test-Path $d)) { New-Item -ItemType Directory -Force $d | Out-Null }
      Copy-Item $_.FullName $out -Force
    }
  }
}
if (Test-Path "$ovr\skills") {
  Get-ChildItem "$ovr\skills" -Recurse -File | ForEach-Object {
    $out = "$dst\skills\" + $_.FullName.Substring("$ovr\skills\".Length)
    Write-File $out ([IO.File]::ReadAllText($_.FullName, $utf8)); $skillKeep[($out.Substring("$dst\skills\".Length).Split('\')[0])] = 1
  }
}
Get-ChildItem "$dst\skills" -Directory -ErrorAction SilentlyContinue | Where-Object { -not $skillKeep.ContainsKey($_.Name) } |
  ForEach-Object { Remove-Item $_.FullName -Recurse -Force; "removed stale skill $($_.Name)" }

# --- one-file bundle (for pasting into any chat or for a Gemini project that cannot read the folder) ---
$b = New-Object System.Text.StringBuilder
[void]$b.AppendLine("# FULL PROMPT BUNDLE - F:\Claude QA workspace (generated $(Get-Date -Format 'yyyy-MM-dd HH:mm') by knowledge\tools\sync_antigravity.ps1; do not edit)")
[void]$b.AppendLine("Sections: 1 workspace instructions (GEMINI.md) · 2 rules · 3 skills (SKILL.md; reference/script files are read from .agent\skills\<name>\ on demand) · 4 workflows · 5 decisions · 6 case study index. Knowledge notes (22 MB) are NOT inlined: use INDEX.md + kb_find.sh.`n")
[void]$b.AppendLine("`n# 1. WORKSPACE INSTRUCTIONS (GEMINI.md)`n")
[void]$b.AppendLine([IO.File]::ReadAllText("$ws\GEMINI.md", $utf8))
[void]$b.AppendLine("`n# 2. RULES (always on)`n")
Get-ChildItem "$dst\rules" -Filter *.md | Sort-Object Name | ForEach-Object {
  $t = [IO.File]::ReadAllText($_.FullName, $utf8) -replace '(?s)^---.*?---\s*', ''
  [void]$b.AppendLine("`n## RULE FILE: $($_.Name)`n"); [void]$b.AppendLine($t)
}
[void]$b.AppendLine("`n# 3. SKILLS (load the matching one before acting)`n")
Get-ChildItem "$dst\skills" -Directory | Sort-Object Name | ForEach-Object {
  $f = "$($_.FullName)\SKILL.md"
  if (Test-Path $f) {
    [void]$b.AppendLine("`n## SKILL: $($_.Name)  (.agent\skills\$($_.Name)\SKILL.md)`n")
    [void]$b.AppendLine([IO.File]::ReadAllText($f, $utf8))
    $refs = Get-ChildItem $_.FullName -Recurse -File | Where-Object { $_.Name -ne 'SKILL.md' } | ForEach-Object { $_.FullName.Substring($dst.Length + 1) }
    if ($refs) { [void]$b.AppendLine("`nFiles of this skill (read on demand): " + ($refs -join '; ')) }
  }
}
[void]$b.AppendLine("`n# 4. WORKFLOWS`n")
Get-ChildItem "$dst\workflows" -Filter *.md | Sort-Object Name | ForEach-Object {
  [void]$b.AppendLine("`n## WORKFLOW: /$($_.BaseName)`n"); [void]$b.AppendLine([IO.File]::ReadAllText($_.FullName, $utf8))
}
[void]$b.AppendLine("`n# 5. DECISIONS (knowledge\Decisions.md)`n")
[void]$b.AppendLine([IO.File]::ReadAllText("$ws\knowledge\Decisions.md", $utf8))
[void]$b.AppendLine("`n# 6. CASE STUDY INDEX (knowledge\case-studies\INDEX.md; full files on demand)`n")
[void]$b.AppendLine([IO.File]::ReadAllText("$ws\knowledge\case-studies\INDEX.md", $utf8))
Write-File "$ws\knowledge\antigravity\FULL_PROMPT_BUNDLE.md" $b.ToString()

$nr = (Get-ChildItem "$dst\rules" -Filter *.md).Count
$ns = (Get-ChildItem "$dst\skills" -Directory).Count
$nw = (Get-ChildItem "$dst\workflows" -Filter *.md).Count
$sz = [math]::Round((Get-Item "$ws\knowledge\antigravity\FULL_PROMPT_BUNDLE.md").Length / 1KB)
"synced: $nr rules, $ns skills, $nw workflows; bundle $sz KB -> knowledge\antigravity\FULL_PROMPT_BUNDLE.md"
