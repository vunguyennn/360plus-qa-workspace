#!/usr/bin/env bash
# Run one Antigravity (agy) task under Vu's limits: 2 slots, medium effort, plain CLI print mode,
# only inside the scratch root OUTSIDE the repo (default F:/Claude_agy_work).
# Usage: agy-run.sh <neon|hydrogen> <workdir> <brief-file> <log-file>
# Exit: agy's own code; 64 bad slot/args, 66 bad workdir/brief or workdir outside the scratch root, 75 slot busy.
set -u
[ $# -eq 4 ] || { echo "usage: agy-run.sh <neon|hydrogen> <workdir> <brief-file> <log-file>" >&2; exit 64; }
slot=$1 wd=$2 brief=$3 log=$4
case "$slot" in
  neon) model=gemini-4-neon-medium ;;
  hydrogen) model=gemini-4-hydrogen-medium ;;
  sonnet) model=claude-sonnet-5-5-medium ;;  # Vu 2026-12-13: explicit one-off allowance for one Claude Sonnet 5.5 (medium) agy run
  *) echo "slot must be neon, hydrogen or sonnet (no other model is allowed)" >&2; exit 64 ;;
esac
[ -d "$wd" ] || { echo "no workdir: $wd" >&2; exit 66; }
[ -f "$brief" ] || { echo "no brief file: $brief" >&2; exit 66; }
here=$(cd "$(dirname "$0")" && pwd -P)
repo=$(cd "$here/../.." && pwd -P)
root="${AGY_WORK_ROOT:-$here/../../../Claude_agy_work}"
mkdir -p "$root" || exit 66
root_abs=$(cd "$root" && pwd -P)
case "$root_abs/" in "$repo"/*) echo "scratch root must be outside the repo $repo" >&2; exit 66 ;; esac
wd_abs=$(cd "$wd" && pwd -P)
case "$wd_abs" in
  "$root_abs"/?*) ;;
  *) echo "workdir must be inside $root_abs (scratch copies only)" >&2; exit 66 ;;
esac
brief_abs=$(cd "$(dirname "$brief")" && pwd -W 2>/dev/null || pwd)/$(basename "$brief")
agy="${AGY:-$LOCALAPPDATA/agy/bin/agy.exe}"
lock="${AGY_LOCK_DIR:-$HOME/.agy-locks}/$slot.lock"
mkdir -p "$(dirname "$lock")"
if ! mkdir "$lock" 2>/dev/null; then
  pid=$(cat "$lock/pid" 2>/dev/null)
  if [ -n "$pid" ] && kill -0 "$pid" 2>/dev/null; then echo "slot $slot busy (pid $pid)" >&2; exit 75; fi
  rm -rf "$lock" && mkdir "$lock" || { echo "slot $slot busy" >&2; exit 75; }
fi
echo $$ > "$lock/pid"
source "$here/runner_workplace.sh"
trap 'runner_workplace_stop; rm -rf "$lock"' EXIT
cd "$wd_abs" || exit 66
echo "agy-run slot=$slot model=$model wd=$wd_abs brief=$brief_abs start=$(date +%FT%T)" > "$log"
case "$slot" in neon|hydrogen) runner_workplace_start "agy-$slot" "${wd_abs##*/}" ;; esac
"$agy" -p "Read the task brief in the file $brief_abs and follow it exactly. Do only what it says." \
  --model "$model" --effort medium --print-timeout 5400s >> "$log" 2>&1
rc=$?
echo "agy-run end=$(date +%FT%T) exit=$rc" >> "$log"
exit $rc
