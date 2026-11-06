# Update the espanso build trigger (default ":b") with the build read from Avatar > About.
# Touches only the "replace" line that follows that trigger; makes a .bak copy first.
# Usage: update_espanso_build.ps1 -Build 5.0.0.1014 [-Trigger ":b"] [-DryRun]
param(
    [Parameter(Mandatory = $true)][string]$Build,
    [string]$Trigger = ':b',
    [string]$File = "$env:APPDATA\espanso\match\base.yml",
    [switch]$DryRun
)
$ErrorActionPreference = 'Stop'
if ($Build -notmatch '^\d+\.\d+\.\d+\.\d+$') { throw "Build '$Build' is not in the form 5.0.0.1014" }
$enc = New-Object Text.UTF8Encoding($false)
$text = [IO.File]::ReadAllText($File, [Text.Encoding]::UTF8)
$pattern = '(?m)(^\s*-\s*trigger:\s*"' + [regex]::Escape($Trigger) + '"\s*\r?\n\s*replace:\s*")([^"\r\n]*)(")'
$m = [regex]::Match($text, $pattern)
if (-not $m.Success) { throw "Trigger $Trigger not found in $File" }
$old = $m.Groups[2].Value
if ($old -eq $Build) { "Unchanged: $Trigger is already $Build"; return }
if ($DryRun) { "DryRun: $Trigger $old -> $Build"; return }
Copy-Item $File "$File.bak" -Force
$new = [regex]::Replace($text, $pattern, { param($x) $x.Groups[1].Value + $Build + $x.Groups[3].Value }, 'None')
[IO.File]::WriteAllText($File, $new, $enc)
"Updated: $Trigger $old -> $Build (backup: $File.bak)"
