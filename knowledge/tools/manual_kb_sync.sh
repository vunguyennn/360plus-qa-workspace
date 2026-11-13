#!/bin/bash
# manual_kb_sync.sh - incremental sync of F:\Test Case Knowledge (user-maintained). Reads NOTHING that did not change.
#   manual_kb_sync.sh            detect new/changed/removed files by md5, extract text of changed .docx/.txt/.md into knowledge/Manual_Knowledge/src/, print only NAMES + sizes
#   manual_kb_sync.sh --check    detect only (no extraction)
# Then read ONLY the listed src/*.txt (or grep them with kb_find.sh --body). State: knowledge/Manual_Knowledge/.state.tsv (md5<TAB>relative path)
SRC="/f/Test Case Knowledge"; D=/f/Claude/knowledge/Manual_Knowledge; ST=$D/.state.tsv; mkdir -p "$D/src"; touch "$ST"
[ -d "$SRC" ] || { echo "source folder missing: $SRC"; exit 2; }
NEW=$(mktemp); chg=0
cd "$SRC" && find . -type f -print0 | sort -z | while IFS= read -r -d '' f; do printf '%s\t%s\n' "$(md5sum "$f" | cut -c1-32)" "${f#./}"; done > "$NEW"
while IFS=$'\t' read -r h p; do
  old=$(awk -F'\t' -v p="$p" '$2==p{print $1}' "$ST")
  if [ -z "$old" ]; then tag=NEW; elif [ "$old" != "$h" ]; then tag=CHANGED; else continue; fi
  n=$(echo "$p" | sed 's#[/ ]#_#g;s#\.[^.]*$##'); out="$D/src/$n.txt"; echo "$tag  $p  ($(stat -c %s "$SRC/$p") bytes) -> knowledge/Manual_Knowledge/src/$n.txt"
  [ "$1" = "--check" ] && continue
  case "$p" in
    *.docx) unzip -p "$SRC/$p" word/document.xml 2>/dev/null | sed -e 's#</w:p>#\n#g' -e 's#</w:tc>#\t#g' -e 's#<[^>]*>##g' -e 's/&amp;/\&/g;s/&lt;/</g;s/&gt;/>/g;s/&quot;/"/g' | grep -v '^\s*$' > "$out";;
    *.txt|*.md) cp "$SRC/$p" "$out";;
    *) echo "  (not extracted: $p)";;
  esac
done < "$NEW" | tee /tmp/manual_kb_changes.txt
while IFS=$'\t' read -r h p; do grep -qF "	$p" "$NEW" || echo "REMOVED  $p"; done < "$ST"
[ "$1" = "--check" ] || cp "$NEW" "$ST"
[ -s /tmp/manual_kb_changes.txt ] || echo "Manual_Knowledge: no change ($(wc -l < "$ST") files tracked)"
rm -f "$NEW"
