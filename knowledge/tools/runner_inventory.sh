#!/usr/bin/env bash
# Dispatch a P0 offline inventory of several workbooks to a Codex agent (QA Runner master plan).
# Usage: runner_inventory.sh <a1..a4> <label> <workbook.xlsx> [<workbook.xlsx> ...]   (file names inside F:/Claude/Test Cases)
set -eu
agent=$1 label=$2; shift 2
d=/f/Claude_codex_work/$agent/$label-P0
mkdir -p "$d/ext" "$d/Test Cases"
cp -r /f/Claude/Tools/QAChromeExtension/* "$d/ext/"
for f in "$@"; do cp "/f/Claude/Test Cases/$f" "$d/Test Cases/"; done
cp /f/Claude_codex_work/inv2/inv.mjs "$d/inv_reference.mjs"
cat > "$d/brief.md" <<EOB
# Brief — P0 inventory of workbooks (Codex agent $agent; offline, no browser, no git, no Excel COM)
Inputs: every .xlsx in \`Test Cases/\` and \`ext/\` (copy of the QA Runner extension; read \`ext/guided-steps.js\`, \`ext/workbook.mjs\`, \`ext/tests/hints_new.test.cjs\`). Use Node (full path C:\\Program Files\\nodejs\\node.exe), NOT Python or PowerShell for parsing. \`inv_reference.mjs\` is a working inventory script from an earlier round: copy it to \`inv.mjs\`, adapt, run it. The extension's parser \`ext/workbook.mjs\` reads Runner workbooks; files it rejects are NOT Runner format: say why and stop for that file.
For EACH workbook write \`inventory_<short-name>.md\` with: (1) format check, (2) counts: cases, steps, existing hints (call \`forStep\` in a node vm context as the tests do), candidates, manual, (3) step table: case id | step no | text | has hint | class GUIDE-CANDIDATE (pure navigation/open/click of a menu, tab, dialog, list, button) or MANUAL (sign-in, typing, Save/Create/Delete, send, trigger, assign, device/stream, judging a result) + short reason, (4) section "4. Deduplicated GUIDE-CANDIDATE Probe Worklist (grouped by page/route)" with distinct step texts, times used, has-hint. Also \`summary.md\` one row per workbook. Check every output file exists before finishing. Facts only; do not edit \`ext/\`.
EOB
cd /f/Claude
( CODEX_AGENT=$agent bash knowledge/tools/codex-run.sh terra "$d" "$d/brief.md" "$d/run.log" >/dev/null 2>&1 & )
echo "launched $agent -> $d"
