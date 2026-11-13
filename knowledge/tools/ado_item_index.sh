#!/bin/bash
# ado_item_index.sh - build/query the one-line-per-item ADO index (cheap lookup of old tickets).
# Ensure: ado_item_index.sh --ensure   (rebuild only when the digest has more dossiers than the index; preflight calls this)
# Build : ado_item_index.sh --build        (reads headers of dossiers in F:\360Plus_QA_Knowledge\ADO_Knowledge -> knowledge/ADO_Digest/Items_Index.tsv)
# Query : ado_item_index.sh [--type Bug|"User Story"|Task|Epic|Feature] [--state S] [--oldest N] [--newest N] [--id N] [--grep text]
# Columns: id <TAB> type <TAB> state <TAB> created(YYYY-MM-DD) <TAB> changed(YYYY-MM-DD) <TAB> title
SRC=/f/360Plus_QA_Knowledge/ADO_Knowledge; OUT=/f/Claude/knowledge/ADO_Digest/Items_Index.tsv
if [ "$1" = "--ensure" ]; then
  n=$(grep -o 'dossiers [0-9]*' /f/Claude/knowledge/ADO_Digest/Changelog.md | head -1 | grep -o '[0-9]*$'); have=$(wc -l < "$OUT" 2>/dev/null || echo 0)
  if [ -n "$n" ] && [ "$n" -gt "$have" ]; then echo "Items_Index: $have < dossiers $n -> rebuilding"; exec bash "$0" --build; else echo "Items_Index: up to date ($have items)"; fi; exit 0
fi
if [ "$1" = "--build" ]; then
  find "$SRC" -regex '.*/[0-9]+\.md' -print0 | xargs -0 awk '
    FNR==1{ if(id!="") emit(); id=FILENAME; sub(/.*\//,"",id); sub(/\.md$/,"",id); t=$0; sub(/^# [0-9]+: /,"",t); ty=st=cr=ch=""; n=0 }
    FNR<=14{ if($0 ~ /^- Type: /){ty=substr($0,9)} else if($0 ~ /^- State: /){st=substr($0,10); sub(/ \(.*/,"",st)} else if($0 ~ /^- Created: /){cr=substr($0,12,10)} else if($0 ~ /^- Changed: /){ch=substr($0,12,10)} }
    function emit(){ print id "\t" ty "\t" st "\t" cr "\t" ch "\t" t }
    END{ if(id!="") emit() }' | sort -t$'\t' -k1,1n -k5,5r | awk -F'\t' '!s[$1]++' > "$OUT"
  echo "built $(wc -l < "$OUT") items -> $OUT"; exit 0
fi
[ -f "$OUT" ] || { echo "no index; run --build"; exit 2; }
type=; state=; old=; new=; id=; g=
while [ $# -gt 0 ]; do case "$1" in --type) type=$2;; --state) state=$2;; --oldest) old=$2;; --newest) new=$2;; --id) id=$2;; --grep) g=$2;; esac; shift 2; done
res=$(awk -F'\t' -v ty="$type" -v st="$state" -v id="$id" -v g="$g" '(ty==""||$2==ty)&&(st==""||$3==st)&&(id==""||$1==id)&&(g==""||tolower($0) ~ tolower(g))' "$OUT")
if [ -n "$old" ]; then echo "$res" | awk -F'\t' '$4!=""' | sort -t$'\t' -k4,4 -k1,1n | head -"$old"
elif [ -n "$new" ]; then echo "$res" | sort -t$'\t' -k1,1nr | head -"$new"
else echo "$res" | head -40; fi
