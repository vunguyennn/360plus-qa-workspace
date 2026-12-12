#!/usr/bin/env bash
# Dispatch a P2 offline "write hints + tests" task for one workbook to a Codex agent.
# Usage: runner_hints.sh <a1..a4> <workbook-id> <Workbook.xlsx> <inventory.md> <findings.md>
set -eu
agent=$1 id=$2 wb=$3 inv=$4 fin=$5
d=/f/Claude_codex_work/$agent/$id-P2
mkdir -p "$d/ext" "$d/Test Cases"
cp -r /f/Claude/Tools/QAChromeExtension/* "$d/ext/"
cp "/f/Claude/Test Cases/$wb" "$d/Test Cases/"; cp "/f/Claude/Test Cases/Rules_Note_Submitted_Automation_Test_Cases.xlsx" "$d/Test Cases/"
cp "$inv" "$d/inventory.md"; cp "$fin" "$d/findings.md"; git -C /f/Claude rev-parse HEAD > "$d/BASE_COMMIT"
cat > "$d/brief.md" <<EOB
# Brief — P2 hints + tests for workbook $id (Codex agent $agent; offline copy, no browser, no git)
Inputs: \`findings.md\` (DOM probe facts, selectors verified by a helper), \`inventory.md\` (case/step list, has-hint flags, GUIDE-CANDIDATE worklist), \`ext/\` (QA Runner extension copy: study \`ext/guided-steps.js\` and the tests \`ext/tests/nav_hints.test.cjs\`, \`sites_hints.test.cjs\`), \`Test Cases/$wb\`. Use Node (C:\\Program Files\\nodejs\\node.exe), not Python.
Task: for each GUIDE-CANDIDATE step text without a hint whose target is PROBED in \`findings.md\`, add a hint to \`ext/guided-steps.js\` in the existing style: one single control, selector copied from the findings (never invented), scoped by path/route, \`visibleOnly\` where the existing hints use it. No hint for NOT REACHABLE, compound, hover/keyboard, typing, save/create/delete, send, trigger, checked-state, or judging steps. Prefer an instruction-text map like \`sitesSteps\`; never change the behaviour of existing hints. NEVER hard-code a record id seen during the probe (project 17240, site 16709, subsite id): use `:id` in `path`, `\\d+` in route regexes and prefix/suffix matches (`[data-testid^=...][data-testid$=...]`) for test ids that embed an id, so the hint works on any record. Be careful with steps whose meaning depends on the current page/state (page N, previous vs next): skip those. Add \`ext/tests/${id//-/_}_hints.test.cjs\` (target present -> resolves; absent or on the destination route -> no arrow; manual steps stay without a hint). Test command, must pass: \`cd ext && node --test --test-isolation=none --test-timeout=15000 tests/*.test.cjs\`.
Deliver \`mapping.md\` (case, step, text, selector or MANUAL/NOT REACHABLE + reason, counts), edited \`ext/guided-steps.js\`, the new test, \`report.md\` with honest test output. Edit nothing else.
EOB
cd /f/Claude
( CODEX_AGENT=$agent bash knowledge/tools/codex-run.sh terra "$d" "$d/brief.md" "$d/run.log" >/dev/null 2>&1 & )
echo "launched $agent -> $d"
