#!/usr/bin/env bash
# Dispatch a P1 read-only DOM probe of one Runner workbook to a Codex agent (QA Runner master plan).
# Usage: runner_probe.sh <a1|a2|a3|a4> <port> <workbook-id> <inventory.md> [reference-findings.md]
# Creates F:/Claude_codex_work/<agent>/<id>-P1, writes the brief, launches codex-run.sh (terra) in the background.
set -eu
agent=$1 port=$2 id=$3 inv=$4 ref=${5:-}
d=/f/Claude_codex_work/$agent/$id-P1
mkdir -p "$d"
node /f/Claude/knowledge/tools/chrome_one_tab.mjs $port >/dev/null 2>&1 || node /f/Claude/knowledge/tools/chrome_maximize.mjs $port >/dev/null 2>&1 || true
cp /f/Claude/knowledge/tools/cdp.mjs /f/Claude/knowledge/tools/chrome_one_tab.mjs "$d/"; cp "$inv" "$d/inventory.md"
[ -n "$ref" ] && cp "$ref" "$d/reference_findings.md"
cp /f/Claude_agy_work/chrome_probe/findings.md "$d/earlier_findings.md"
cat > "$d/brief.md" <<EOB
# Brief — P1 read-only DOM probe for workbook $id (Codex agent $agent, Chrome port $port)
Read \`inventory.md\` section 4 (deduplicated GUIDE-CANDIDATE worklist by page) and the known selectors in \`earlier_findings.md\`$( [ -n "$ref" ] && echo " and \`reference_findings.md\` (a sibling page already probed: reuse its confirmed selectors, probe only what differs on this page, and say which controls are identical)" ). Drive ONLY your own Chrome: \`node cdp.mjs $port tabs|new|nav|eval|shot|click|key|close\` (script here; Node at C:\\Program Files\\nodejs\\node.exe). Site https://qaweb360plus.360awareqa.com/ only; reach pages through the sidebar (deep links render blank on some routes); ONE TAB ONLY (rule one-tab-per-profile): the launcher already left exactly one tab in your Chrome (check with \`tabs\`); work only in that tab and move it with \`nav\`. Never open a second tab; if a click opens another tab or popup, close it and continue in your tab. If you find more than one tab at the start, run \`node chrome_one_tab.mjs $port\` (script here) once to close the extras. Do NOT close the last tab at the end (closing it quits Chrome): leave it on the QA home page. Never use another port.
For each worklist item record: route, control label, data-testid or stable selector, match count, visible, enabled, rect (x,y,w,h), screenshot in \`shots/\`, PROBED or NOT REACHABLE with reason. Group by page like the inventory. Prefer one DOM \`eval\` returning all controls of a page as JSON over many clicks. Open filter panels, menus, dialogs, tabs, then Esc/Cancel. Row checkboxes and bulk selects: read, never tick. Detail pages need a record: open the first row of the list (read only) and say which record.
FULL SCREEN (rule probe-fullscreen): your Chrome window is maximized (viewport about 1536x728). Never shrink or resize it; if the viewport is smaller, maximize it again; write "viewport WxH" at the top of findings.md.
HARD LIMITS: read-only. No Save/Create/Delete/Archive/Assign/Send/Import/Export-download, no typing except a search box (clear it after), no sign-in or passwords, no other sites, no chrome:// pages, no settings. Remembered UI state (page size, sort, filters, columns) you change must be restored exactly and listed. If a sign-in page shows: stop and report. Stop after 2 identical failures per target; max 45 minutes.
Deliver \`findings.md\` (facts only, no verdicts) and \`report.md\` (what you changed and restored; what you left open: only the one tab, on the QA home page).
EOB
[ -n "${EXTRA:-}" ] && printf "\n## Addendum\n%s\n" "$EXTRA" >> "$d/brief.md"
cd /f/Claude
( CODEX_AGENT=$agent bash knowledge/tools/codex-run.sh terra "$d" "$d/brief.md" "$d/run.log" chrome >/dev/null 2>&1 & )
echo "launched $agent -> $d"
