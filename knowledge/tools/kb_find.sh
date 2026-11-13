#!/bin/bash
# kb_find.sh - find where our knowledge lives without reading it. Run from anywhere.
#   kb_find.sh <keyword>          headings (file:line) matching the keyword, max 25, from knowledge/KB_Headings.tsv
#   kb_find.sh --body <keyword>   files containing the keyword with hit counts (top 12), then read only a range
#   kb_find.sh --build            rebuild the heading index (about 2 s)
# Then read just the section: sed -n '<line>,<line+40>p' <file>   (never whole files).
cd /f/Claude || exit 1; IDX=knowledge/KB_Headings.tsv
if [ "$1" = "--build" ]; then
  grep -rn --include=*.md -E '^#{1,3} ' knowledge Reports Workspace .claude/rules .claude/skills 2>/dev/null | grep -v -E 'knowledge/(ADO_Digest|Test_Cases)/|KB_Headings' | sed -E 's/^([^:]+):([0-9]+):#+ /\1\t\2\t/' > "$IDX"
  echo "built $(wc -l < "$IDX") headings -> $IDX"; exit 0
fi
[ -f "$IDX" ] || { echo "no index; run --build"; exit 2; }
if [ "$1" = "--body" ]; then
  grep -rIic --include=*.md -- "$2" knowledge Reports Workspace .claude 2>/dev/null | grep -v ':0$' | grep -v -E 'ADO_Digest|Test_Cases/' | sort -t: -k2,2nr | head -12; exit 0
fi
grep -i -- "$1" "$IDX" | head -25 | cut -c1-170
