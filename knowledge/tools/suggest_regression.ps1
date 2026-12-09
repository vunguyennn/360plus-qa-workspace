<#
.SYNOPSIS
Build a regression shortlist for a locally indexed Azure DevOps User Story or Task.
.EXAMPLE
.\knowledge\tools\suggest_regression.ps1 161201
.EXAMPLE
.\knowledge\tools\suggest_regression.ps1 160260 -Keyword 'Interactive Dashboard' -MaxCases 10 -MaxBugs 20
.EXAMPLE
.\knowledge\tools\suggest_regression.ps1 161201 | Set-Content -Encoding UTF8 ./regression-161201.md
.NOTES
Writes Markdown to stdout. Uses the local ADO snapshot, coverage script, TC cache and knowledge indexes.
Run the workspace preflight if the local indexes need refreshing. Verify requirements and bug states in ADO before testing.
#>
[CmdletBinding()]
param(
    [Parameter(Mandatory, Position = 0)][ValidateRange(1, 2147483647)][int]$Id,
    [string[]]$Keyword,
    [ValidateRange(1, 100)][int]$MaxCases = 15,
    [ValidateRange(1, 150)][int]$MaxBugs = 20
)

$ErrorActionPreference = 'Stop'
. "$PSScriptRoot\ado_paths.ps1"
$workspace = (Resolve-Path "$PSScriptRoot\..\..").Path
$ado = Get-AdoPaths
$itemIndex = Join-Path $workspace 'knowledge/ADO_Digest/Items_Index.tsv'
$caseIndex = Join-Path $workspace 'knowledge/Test_Cases/cache/cases.tsv'
$headingsIndex = Join-Path $workspace 'knowledge/KB_Headings.tsv'
$coverageGaps = Join-Path $workspace 'knowledge/Test_Cases/Coverage_Gaps.md'
$impactMap = Join-Path $workspace 'knowledge/360Plus_Impacted_Areas_Map.md'

function Format-Text([string]$Value) {
    return (($Value -replace '\s+', ' ').Trim() -replace '([\\`*_\[\]<>|])', '\$1')
}

function Get-Words([string]$Text) {
    return @([regex]::Matches($Text.ToLowerInvariant(), '[a-z][a-z0-9]{2,}') |
        ForEach-Object Value |
        Where-Object { $_ -notin @('the', 'and', 'with', 'when', 'for', 'from', 'into', 'plus', 'verify', 'configuration', 'changes', 'update', 'fix', 'support') } |
        ForEach-Object { if ($_.Length -gt 4 -and $_ -match '[^sui]s$') { $_.Substring(0, $_.Length - 1) } else { $_ } } |
        Select-Object -Unique)
}

function Get-MatchScore([string]$Text) {
    foreach ($term in $searchTerms) {
        if ($term.Pattern.IsMatch($Text)) { return $term.Score }
    }
    return 0
}

function Format-AdoLink([int]$ItemId) {
    return "[ADO $ItemId](https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/$ItemId)"
}

function Get-AdoLinks([int]$ItemId) {
    $dossier = Join-Path $ado.Sources "$ItemId.md"
    if (Test-Path -LiteralPath $dossier -PathType Leaf) {
        foreach ($line in [IO.File]::ReadLines($dossier)) {
            if ($line -match '^-\s+System\.LinkTypes\.(Hierarchy-Reverse|Hierarchy-Forward|Related):\s+\[ADO\s+(\d+)\]') {
                [pscustomobject]@{ Id = [int]$Matches[2]; Kind = $Matches[1]; From = $ItemId }
            }
        }
    }
}

function Get-ParentStory([object[]]$Links) {
    foreach ($link in $Links) {
        if ($link.Kind -eq 'Hierarchy-Reverse' -and $items[$link.Id].Type -eq 'User Story') {
            $link
        }
    }
}

if (-not (Test-Path -LiteralPath $itemIndex -PathType Leaf)) {
    throw 'ADO item index is missing. Run workspace preflight and try again.'
}
$items = @{}
foreach ($line in [IO.File]::ReadLines($itemIndex)) {
    $row = $line -split "`t", 6
    if ($row.Count -eq 6 -and $row[0] -match '^\d+$') {
        $items[[int]$row[0]] = [pscustomobject]@{ Type = $row[1]; State = $row[2]; Changed = $row[4]; Title = $row[5] }
    }
}
$item = $items[$Id]
if (-not $item) { throw "ADO $Id was not found in the local item index. Check the ID or refresh the snapshot." }
if ($item.Type -notin @('User Story', 'Task')) { throw "ADO $Id is a $($item.Type). Supply a User Story or Task ID." }

$links = @(Get-AdoLinks $Id)
$storyId = if ($item.Type -eq 'User Story') { $Id }
$parent = $null
if ($item.Type -eq 'Task') {
    $parent = Get-ParentStory $links | Select-Object -First 1
    $storyId = $parent.Id
}
if ($storyId -and $storyId -ne $Id) { $links += @(Get-AdoLinks $storyId) }

$topicTitle = if ($storyId) { $items[$storyId].Title } else { $item.Title }
$topic = (($topicTitle -replace '^\s*PLUS-\d+\s*', '') -split '>' | Select-Object -Last 1).Trim()
$phrases = if ($Keyword) { $Keyword } else { $topic -replace '\s*-\s*(BE|FE)\s*$', '' }
$searchTerms = @(foreach ($phrase in $phrases) {
    $words = @(Get-Words $phrase)
    if ($words.Count) {
        $checks = foreach ($word in $words) {
            $plural = if ($word.Length -ge 4 -and $word -match '[^sui]$') { 's?' } else { '' }
            "(?=.*(?<![a-z0-9])$word$plural(?![a-z0-9]))"
        }
        [pscustomobject]@{ Label = $phrase; Score = $words.Count; Pattern = [regex]::new('^' + ($checks -join ''), 'IgnoreCase') }
    }
})
$searchTerms = @($searchTerms | Sort-Object -Property Score -Descending)
$scopeIds = @($Id, $storyId) | Where-Object { $_ } | Select-Object -Unique
$scopePattern = '\b(?:' + ($scopeIds -join '|') + ')\b'

"# Regression suggestions for ADO $Id"
''
"- $(Format-AdoLink $Id) ($($item.Type)): $(Format-Text $item.Title)"
if ($parent) { "- Parent: $(Format-AdoLink $storyId) - $(Format-Text $items[$storyId].Title) (hierarchy in dossier $($parent.From).md)" }
if (-not $storyId) { '- Parent story could not be resolved from the local task dossier. Suggestions use the task title and its available links.' }
'- Sources are local snapshots. Check current requirements and bug states in ADO before selecting cases to run.'
if ($searchTerms) { "- Search terms: $((@($searchTerms | ForEach-Object { Format-Text $_.Label })) -join ', ')" }

''
'## Existing suite and suggested test cases'
$suites = @()
if ($storyId) {
    $coverage = & "$PSScriptRoot\story_coverage.ps1" -Ids $storyId | Select-Object -First 1
    "- Coverage lookup: $(Format-Text $coverage) (``knowledge/tools/story_coverage.ps1``)."
    if (Test-Path -LiteralPath $coverageGaps) {
        $suites = @([IO.File]::ReadLines($coverageGaps) | ForEach-Object {
            $cells = $_ -split '\|'
            if ($cells.Count -ge 5 -and $cells[1] -match "\b$storyId\b" -and $cells[3].Trim() -match '^`?([A-Z][A-Z0-9-]+)(?:`|\s|$)') {
                $Matches[1]
            }
        } | Select-Object -Unique)
    }
}
if ($suites) { "- Story suite from ``knowledge/Test_Cases/Coverage_Gaps.md``: $($suites -join ', ')." }
if (Test-Path -LiteralPath $caseIndex -PathType Leaf) {
    $cases = @(foreach ($line in [IO.File]::ReadLines($caseIndex)) {
        $row = $line -split "`t", 7
        if ($row.Count -lt 6 -or $row[0] -notmatch '-\d+$') { continue }
        $suite = $row[0] -replace '-\d+$', ''
        $inSuite = $suite -in $suites
        $score = Get-MatchScore "$($row[2]) $($row[5])"
        if ($inSuite -or $score) {
            $priority = [array]::IndexOf(@('Critical', 'High', 'Medium', 'Low'), $row[3])
            if ($priority -lt 0) { $priority = 4 }
            [pscustomobject]@{ Id = $row[0]; Source = $row[1]; Priority = $row[3]; Title = $row[5]; InSuite = $inSuite; Score = $score; Rank = $priority }
        }
    })
    foreach ($case in ($cases | Sort-Object -Property @{ Expression = 'InSuite'; Descending = $true }, Rank, @{ Expression = 'Score'; Descending = $true }, Id | Select-Object -First $MaxCases)) {
        $reason = if ($case.InSuite) { 'story suite' } else { 'keyword match' }
        "- **$($case.Id)** [$($case.Priority)] $(Format-Text $case.Title) - $reason, ``knowledge/Test_Cases/$($case.Source)``."
    }
    if (-not $cases.Count) { '- No matching cases in the local TC cache. Try a more specific `-Keyword` or review the linked suite manually.' }
    if ($cases.Count -gt $MaxCases) { "- Showing $MaxCases of $($cases.Count) candidates. Use ``-MaxCases`` to show more." }
} else {
    '- TC cache is missing. Run `knowledge/tools/build_tc_digest.ps1` to restore case lookup.'
}

''
'## Impacted areas to review'
$areas = @()
if (Test-Path -LiteralPath $impactMap -PathType Leaf) {
    $mapLines = [IO.File]::ReadAllLines($impactMap)
    $areas = @(for ($i = 0; $i -lt $mapLines.Count; $i++) {
        if ($mapLines[$i] -notmatch '^#{2,3}\s+(.+)$') { continue }
        $heading = $Matches[1]
        $start = $i
        while ($i + 1 -lt $mapLines.Count -and $mapLines[$i + 1] -notmatch '^#{1,3}\s') { $i++ }
        if ($i -eq $start) { continue }
        $body = @($mapLines[($start + 1)..$i] | Where-Object { $_.Trim() })
        $score = Get-MatchScore $heading
        $mentionsId = ($body -join ' ') -match $scopePattern
        if ($score -or $mentionsId) {
            [pscustomobject]@{ Heading = $heading; Line = $start + 1; Body = $body; Score = $score; MentionsId = $mentionsId }
        }
    })
}
foreach ($area in ($areas | Sort-Object -Property @{ Expression = 'MentionsId'; Descending = $true }, @{ Expression = 'Score'; Descending = $true }, Line)) {
    "- **$(Format-Text $area.Heading)** - ``knowledge/360Plus_Impacted_Areas_Map.md:$($area.Line)``"
    foreach ($surface in $area.Body) {
        if ($surface -match '^\|(?:\s*[-:]+\s*\||\s*Surface\s*\|)') { continue }
        if ($surface -match '^\|\s*(.+?)\s*\|\s*(.+?)\s*\|\s*$') { $surface = "$($Matches[1]) - $($Matches[2])" }
        "  - $(Format-Text ($surface -replace '^-\s+', ''))"
    }
}
if (-not $areas.Count) { '- No map section matched. Read the ADO requirements and verify downstream surfaces manually.' }

''
'## Bugs to review'
$linkedBugs = @($links | Where-Object { $_.Kind -in @('Related', 'Hierarchy-Forward') -and $items[$_.Id].Type -eq 'Bug' } | Group-Object Id)
$orderedBugs = $linkedBugs | Sort-Object -Property @{ Expression = { $items[[int]$_.Name].State -notin @('Active', 'New', 'Resolved') } }, @{ Expression = { $items[[int]$_.Name].Changed }; Descending = $true }, Name
foreach ($group in ($orderedBugs | Select-Object -First $MaxBugs)) {
    $bugId = [int]$group.Name
    $bug = $items[$bugId]
    $origins = @($group.Group.From | Sort-Object -Unique) -join ', '
    "- $(Format-AdoLink $bugId) - $(Format-Text $bug.Title) (snapshot state: $($bug.State); item changed: $($bug.Changed); linked from: $origins)."
}
if (-not $linkedBugs.Count) { '- No explicit bug links resolved in the local snapshot. Check ADO for additional or newer bugs.' }
if ($linkedBugs.Count -gt $MaxBugs) { "- Showing $MaxBugs of $($linkedBugs.Count) linked bugs. Use ``-MaxBugs`` to show more." }
$remaining = $MaxBugs - $linkedBugs.Count
if ($remaining -gt 0 -and ($searchTerms | Where-Object Score -ge 2)) {
    $linkedIds = @($linkedBugs | ForEach-Object { [int]$_.Name })
    $titleMatches = @(foreach ($entry in $items.GetEnumerator()) {
        if ($entry.Value.Type -ne 'Bug' -or $entry.Key -in $linkedIds) { continue }
        $score = Get-MatchScore $entry.Value.Title
        if ($score -ge 2) {
            [pscustomobject]@{ Id = $entry.Key; Item = $entry.Value; Score = $score }
        }
    })
    if ($titleMatches.Count) {
        "- **Title matches** ($([Math]::Min($remaining, $titleMatches.Count)) of $($titleMatches.Count)). Confirm relevance in ADO."
        $orderedMatches = $titleMatches | Sort-Object -Property @{ Expression = { $_.Item.State -notin @('Active', 'New', 'Resolved') } }, @{ Expression = 'Score'; Descending = $true }, @{ Expression = { $_.Item.Changed }; Descending = $true }, Id
        foreach ($match in ($orderedMatches | Select-Object -First $remaining)) {
            "  - $(Format-AdoLink $match.Id) - $(Format-Text $match.Item.Title) (snapshot state: $($match.Item.State); item changed: $($match.Item.Changed); source: ``knowledge/ADO_Digest/Items_Index.tsv``)."
        }
    }
}
$unresolved = @($links | Where-Object { -not $items.ContainsKey($_.Id) } | Select-Object -ExpandProperty Id -Unique)
if ($unresolved.Count) { "- $($unresolved.Count) linked items are missing from the local item index. Check the ADO relationship list." }

''
'## Knowledge references'
$references = @()
if (Test-Path -LiteralPath $headingsIndex -PathType Leaf) {
    $references = @(foreach ($line in [IO.File]::ReadLines($headingsIndex)) {
        $row = $line -split "`t", 3
        if ($row.Count -ne 3 -or $row[0] -notmatch '^(knowledge/|Reports/(?:SpecPacks/|[^/]+\.md))') { continue }
        $mentionsId = $row[2] -match $scopePattern
        $score = Get-MatchScore "$($row[0] -replace '[_-]', ' ') $($row[2])"
        if ($mentionsId -or $score) {
            [pscustomobject]@{ Path = $row[0]; Line = $row[1]; Heading = $row[2]; Score = $score; MentionsId = $mentionsId }
        }
    })
}
$seen = @{}
foreach ($ref in ($references | Sort-Object -Property @{ Expression = 'MentionsId'; Descending = $true }, @{ Expression = 'Score'; Descending = $true }, Path, @{ Expression = { [int]$_.Line } })) {
    if ($seen.ContainsKey($ref.Path) -or -not (Test-Path -LiteralPath (Join-Path $workspace $ref.Path) -PathType Leaf)) { continue }
    $seen[$ref.Path] = $true
    "- $(Format-Text $ref.Heading) - ``$($ref.Path):$($ref.Line)``"
    if ($seen.Count -ge 8) { break }
}
if (-not $seen.Count) { '- No matching source headings in `knowledge/KB_Headings.tsv`.' }
