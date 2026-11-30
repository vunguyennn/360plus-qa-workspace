# codex_chrome_check.ps1 - verify (and with -Fix repair) the Codex @Chrome prerequisites.
# Root cause found 2026-11-30: plugins\cache\openai-bundled\{browser,chrome}\<ver>\skills was EMPTY after the
# 2026-11-26 plugin re-cache. Without the control-chrome skill listed in the session, Codex does not offer the
# Chrome backend (agent.browsers.get("chrome")) and falls back to Computer Use, which stops with
# "cannot determine the current Chrome URL". See knowledge\case-studies or Reports\Codex_Chrome_Debug_20261130.md.
# Read-only by default. -Fix copies the skill files from the plugin's own marketplace source (same version).
param([switch]$Fix)
$home_ = if ($env:CODEX_HOME) { $env:CODEX_HOME } else { 'F:\AI-Workspace\CodexHome' }
$mkt   = Join-Path $home_ '.tmp\bundled-marketplaces\openai-bundled\plugins'
$cache = Join-Path $home_ 'plugins\cache\openai-bundled'
$bad = 0
foreach ($p in 'browser','chrome') {
  $src = Join-Path $mkt "$p\skills"
  $ver = (Get-Content (Join-Path $mkt "$p\.codex-plugin\plugin.json") -Raw | ConvertFrom-Json).version
  $dst = Join-Path $cache "$p\$ver\skills"
  if (-not (Test-Path $src)) { "[WARN] $p : no marketplace source skills at $src"; continue }
  foreach ($f in Get-ChildItem $src -Recurse -File) {
    $rel = $f.FullName.Substring($src.Length); $d = "$dst$rel"
    $ok = (Test-Path $d) -and ((Get-FileHash $d -Algorithm MD5).Hash -eq (Get-FileHash $f.FullName -Algorithm MD5).Hash)
    if ($ok) { "[OK]   $p$rel (v$ver)" }
    else {
      $bad++
      if ($Fix) { New-Item -ItemType Directory -Force -Path (Split-Path $d) | Out-Null; Copy-Item $f.FullName $d -Force; "[FIXED] $p$rel (v$ver)" }
      else { "[MISSING] $p$rel (v$ver) - run with -Fix, then start a NEW Codex chat" }
    }
  }
}
# Chrome side: extension per profile and running native hosts (more than one host = extension active in 2 profiles)
$ud = Join-Path $env:LOCALAPPDATA 'Google\Chrome\User Data'
$prof = Get-ChildItem $ud -Directory -ErrorAction SilentlyContinue | Where-Object { Test-Path "$($_.FullName)\Extensions\hehggadaopoacecdllhhajmbjkdcmajg" } | Select-Object -ExpandProperty Name
"Extension installed in profiles: $($prof -join ', ')"
$hosts = @(Get-Process extension-host -ErrorAction SilentlyContinue).Count
"Running native hosts: $hosts" + $(if ($hosts -gt 1) { '  [WARN] extension is active in more than one Chrome profile; use the profile that holds the signed-in QA tabs' } else { '' })
if ($bad -gt 0 -and -not $Fix) { exit 1 } else { exit 0 }
