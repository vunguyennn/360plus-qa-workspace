#!/bin/bash
# kb_note_check.sh - list module notes and the standard sections (templates/Module_Note_Template.md) they lack. Report only, no edits.
cd /f/Claude/knowledge || exit 1
secs=("Scope and entry path" "Sources" "Business rules" "Messages and validation" "Settings dependencies" "Roles and permissions" "Test data" "Bug state" "Known pitfalls" "Design reference" "Test cases")
tot=0; full=0
for f in $(ls *_Notes.md | sort -u); do
  [ -f "$f" ] || continue; case "$f" in Time_Handling_Notes.md|Favorites_*|Broadcast_Manual*|Project_Tabs_Manual*) continue;; esac
  miss=0; list=""
  for s in "${secs[@]}"; do grep -qiE "^##+ .*$s" "$f" || { miss=$((miss+1)); list="$list; $s"; }; done
  tot=$((tot+1)); [ $miss -eq 0 ] && full=$((full+1))
  printf '%-48s missing %2d%s\n' "$f" $miss "$([ $miss -gt 0 ] && [ "$1" = "-v" ] && echo " :$list")"
done > /tmp/notecheck.txt
sort -k3 -n /tmp/notecheck.txt; echo "Notes checked: $tot; fully standard: $full"
