#!/usr/bin/env bash
# 3-way merge of a helper's guided-steps.js (P2 dir) into the repo, using the commit it was copied from.
# Usage: runner_merge.sh <P2-dir>   -> writes F:/Claude_codex_work/_merge/merged.js; exit 0 clean, 1 conflicts
set -eu
d=$1; m=/f/Claude_codex_work/_merge; mkdir -p $m
base=$(cat "$d/BASE_COMMIT")
git -C /f/Claude show "$base:Tools/QAChromeExtension/guided-steps.js" > $m/base.js
cp /f/Claude/Tools/QAChromeExtension/guided-steps.js $m/cur.js
git merge-file -p $m/cur.js $m/base.js "$d/ext/guided-steps.js" > $m/merged.js && echo clean || echo "CONFLICTS: resolve $m/merged.js"
