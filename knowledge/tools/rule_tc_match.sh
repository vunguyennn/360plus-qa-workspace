#!/bin/bash
# rule_tc_match.sh - K5: match every ADO digest rule to the team test cases by shared rare words (heuristic, NOT proof of coverage).
# Output: Test_Cases/Rule_TC_Map.tsv (rule, ADO id, module file, status, ratio, best case, 2nd case, text) and Test_Cases/Rule_TC_Coverage.md (counts per module).
# Status: COVERED ratio >= 0.50, WEAK >= 0.28, GAP below. Run again after digests change (about 1 minute).
cd /f/Claude/knowledge || exit 1
R=$(mktemp); OUT=Test_Cases/Rule_TC_Map.tsv
for f in ADO_Digest/Rules_0?_?*.md; do m=$(basename "$f" .md | sed 's/^Rules_//'); grep '^- \*\*' "$f" | sed -E "s/^- \*\*([^*]+)\*\* \(ADO ([0-9]+)\) (.*)$/\1\t\2\t$m\t\3/" ; done > "$R"
awk -F'\t' -v OUT="$OUT" '
function tok(s, arr,   n,i,w,parts,k){ delete arr; s=tolower(s); gsub(/[^a-z0-9]+/," ",s); n=split(s,parts," "); k=0
  for(i=1;i<=n;i++){ w=parts[i]; if(length(w)<4||(w in stop)||w ~ /^[0-9]+$/) continue; if(!(w in arr)){arr[w]=1;k++} } return k }
BEGIN{ n=split("verify should when user users that with from this their there which display displays shown shows show must have been into then also only each same after before does description click clicks button page items item list data value values field fields case cases test tests create created update select selected name the and for are not can will its has was were than any all one two new use used using via per other more most because while where what them they sign open opens opened expected behavior",x," "); for(i=1;i<=n;i++) stop[x[i]]=1 }
FILENAME ~ /cases.tsv/ { if(FNR==1) next; N++; cid[N]=$1; tok($6" "$8" "$9, t); for(w in t){ df[w]++; post[w]=post[w] " " N } next }
{ id=$1; ado=$2; mod=$3; txt=$4; k=tok(txt, rt); if(k==0){ next }
  delete acc; den=0
  for(w in rt){ d=df[w]+0; idf=log((N+1)/(d+1))+0.5; den+=idf; if(d>0 && d<=N*0.15){ m=split(post[w],ps," "); for(j=1;j<=m;j++) acc[ps[j]]+=idf } }
  b1=0;b2=0;c1="";c2=""; for(c in acc){ v=acc[c]; if(v>b1){b2=b1;c2=c1;b1=v;c1=c} else if(v>b2){b2=v;c2=c} }
  ratio=(den>0)? b1/den : 0; st=(ratio>=0.50)?"COVERED":((ratio>=0.28)?"WEAK":"GAP")
  printf "%s\t%s\t%s\t%s\t%.2f\t%s\t%s\t%s\n", id, ado, mod, st, ratio, (c1?cid[c1]:"-"), (c2?cid[c2]:"-"), substr(txt,1,140) > OUT }
' Test_Cases/cache/cases.tsv "$R"
rm -f "$R"
{ echo "# Rule to test-case coverage (K5, heuristic, $(date +%F))"; echo
  echo "Method: each ADO digest rule (\`ADO_Digest\Rules_*.md\`) is matched to team test cases (\`Test_Cases\cache\cases.tsv\`) by shared rare words (idf weighted, ratio of the rule's words found in the best case). COVERED >= 0.50, WEAK >= 0.28, GAP below (GAP % is an upper bound: wording differences hide real coverage). This finds likely gaps and candidates, it does not prove that a rule is or is not tested: check the candidate case with \`tools\tc_lookup.ps1 <ID>\`. Bug-derived rules (ids B1xx-16xxxx) describe an expected fix, not a requirement. Full list: \`Test_Cases\Rule_TC_Map.tsv\`; rerun \`tools\rule_tc_match.sh\`."; echo
  echo "| Module | Rules | COVERED | WEAK | GAP | GAP % |"; echo "|---|---|---|---|---|---|"
  awk -F'\t' '{n[$3]++; s[$3,$4]++; T++; S[$4]++} END{for(m in n) printf "| %s | %d | %d | %d | %d | %d%% |\n", m, n[m], s[m,"COVERED"], s[m,"WEAK"], s[m,"GAP"], 100*s[m,"GAP"]/n[m]; printf "| **Total** | %d | %d | %d | %d | %d%% |\n", T, S["COVERED"], S["WEAK"], S["GAP"], 100*S["GAP"]/T}' "$OUT" | sort
} > Test_Cases/Rule_TC_Coverage.md
wc -l "$OUT"; tail -n +5 Test_Cases/Rule_TC_Coverage.md
# requirement-type rules (ids like B002-RULE-01, not bug-derived) from recent sources (ADO >= 150000) with no matching test case
{ echo; echo "## Requirement rules from ADO items 150000 and above with no matching test case (GAP, up to 80, by module)"; echo; echo "| Rule | ADO | Module | Best candidate | Ratio | Rule text |"; echo "|---|---|---|---|---|---|"
  awk -F'\t' '$4=="GAP" && $2>=150000 && $1 !~ /^B[0-9]+-[0-9]+$/ && $1 !~ /^B[0-9]+-ADO-/' Test_Cases/Rule_TC_Map.tsv | sort -t$'\t' -k3,3 -k5,5nr | head -80 | awk -F'\t' '{printf "| %s | %s | %s | %s | %s | %s |\n",$1,$2,substr($3,1,2),$6,$5,substr($8,1,110)}'
} >> Test_Cases/Rule_TC_Coverage.md
