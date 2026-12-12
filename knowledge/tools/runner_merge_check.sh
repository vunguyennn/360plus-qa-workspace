#!/usr/bin/env bash
# Check that every data-testid in the lines a helper ADDED to guided-steps.js appears in its findings file; print missing ones.
# Usage: runner_merge_check.sh <helper ext/guided-steps.js> <findings.md>...
new=$1; shift
base=/f/Claude/Tools/QAChromeExtension/guided-steps.js
ids=$(diff "$base" "$new" | grep '^>' | grep -o -E "sidebar-item-[a-z]+-[A-Za-z0-9_.-]+|data-testid[^\"']*[\"'][^\"']+|\[data-testid(\^|\\$)?=\"[^\"]+\"|[a-z0-9-]+-(button|select|link|trigger|input|panel|toggle)[a-z0-9-]*" | sed -E "s/.*=\"?//;s/\"//g" | sort -u)
missing=0
for id in $ids; do
  [ ${#id} -lt 8 ] && continue
  grep -q -F -- "$id" "$@" || { echo "NOT IN FINDINGS: $id"; missing=1; }
done
echo "checked $(echo "$ids" | wc -w) ids, missing=$missing"
