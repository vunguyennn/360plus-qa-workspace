#!/usr/bin/env bash
# Block until a helper run finishes that is not yet in the handled list; print its log path. Usage: runner_wait.sh [mark]
# `mark` = add every currently finished log to the handled list (call after processing).
H=/tmp/runner_handled.txt; touch $H
logs() { ls /f/Claude_codex_work/*/*/run.log /f/Claude_codex_work/*/run.log /f/Claude_agy_work/*/run.log 2>/dev/null; }
if [ "${1:-}" = mark ]; then for l in $(logs); do grep -q -E "(codex|agy)-run end" $l && echo $l >> $H; done; sort -u $H -o $H; exit 0; fi
while true; do for l in $(logs); do grep -q -E "(codex|agy)-run end" $l 2>/dev/null && ! grep -qx $l $H && { echo "DONE: $l"; tail -n1 $l | cut -c1-90; exit 0; }; done; sleep 15; done
