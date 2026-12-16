#!/usr/bin/env bash
# Run one Codex CLI task under Vu's limits: up to 5 concurrent agents (a1..a5, env CODEX_AGENT, default a1; Vu 2026-12-12), one run per agent, medium effort, two allowed models,
# user config/MCP/plugins ignored, workspace-write sandbox, only inside the scratch root OUTSIDE the repo
# (default F:/Claude_codex_work).
# Usage: codex-run.sh <luna|terra> <workdir> <brief-file> <log-file> [chrome]
#   chrome: Chrome lane (rule codex-helpers): load the user config for the browser plugin, MCP azure-devops forced off.
# Env: CODEX_AGENT=a1|a2|a3|a4|a5 picks the agent lock (same CODEX_HOME/account; never read auth files).
# Exit: codex's own code; 64 bad slot/args/agent, 66 bad workdir/brief or workdir outside the scratch root, 75 busy.
set -u
[ $# -eq 4 ] || { [ $# -eq 5 ] && [ "$5" = chrome ]; } || { echo "usage: codex-run.sh <luna|terra> <workdir> <brief-file> <log-file> [chrome]" >&2; exit 64; }
slot=$1 wd=$2 brief=$3 log=$4 mode=${5:-offline}
if [ "$mode" = chrome ]; then
  config_args=(-c 'mcp_servers.azure-devops.enabled=false' --ignore-rules)
else
  config_args=(--ignore-user-config --ignore-rules)
fi
case "$slot" in
  luna) model=gpt-6-luna ;;
  terra) model=gpt-6.1-terra ;;
  *) echo "slot must be luna or terra (no other model is allowed)" >&2; exit 64 ;;
esac
[ -d "$wd" ] || { echo "no workdir: $wd" >&2; exit 66; }
[ -f "$brief" ] || { echo "no brief file: $brief" >&2; exit 66; }
here=$(cd "$(dirname "$0")" && pwd -P)
repo=$(cd "$here/../.." && pwd -P)
root="${CODEX_WORK_ROOT:-$here/../../../Claude_codex_work}"
mkdir -p "$root" || exit 66
root_abs=$(cd "$root" && pwd -P)
case "$root_abs/" in "$repo"/*) echo "scratch root must be outside the repo $repo" >&2; exit 66 ;; esac
wd_abs=$(cd "$wd" && pwd -P)
case "$wd_abs" in
  "$root_abs"/?*) ;;
  *) echo "workdir must be inside $root_abs (scratch copies only)" >&2; exit 66 ;;
esac
wd_win=$(cd "$wd" && pwd -W 2>/dev/null || pwd)
brief_abs=$(cd "$(dirname "$brief")" && pwd -W 2>/dev/null || pwd)/$(basename "$brief")
if [ -n "${CODEX:-}" ]; then
  codex=("$CODEX")
else
  # The standalone npm CLI has no MSIX package identity. Keep the Desktop
  # runtime selectors out of that child while retaining its workspace sandbox.
  codex=(env -u CODEX_WINDOWS_REGISTERED_CORE -u CODEX_WINDOWS_SANDBOX_PACKAGE_FAMILY "$APPDATA/npm/codex")
fi
agent="${CODEX_AGENT:-a1}"
case "$agent" in a1|a2|a3|a4|a5) ;; *) echo "CODEX_AGENT must be a1..a5" >&2; exit 64 ;; esac
lock="${CODEX_LOCK_DIR:-$HOME/.codex-locks}/codex-$agent.lock"
mkdir -p "$(dirname "$lock")"
if ! mkdir "$lock" 2>/dev/null; then
  pid=$(cat "$lock/pid" 2>/dev/null)
  if [ -n "$pid" ] && kill -0 "$pid" 2>/dev/null; then echo "codex busy (pid $pid)" >&2; exit 75; fi
  rm -rf "$lock" && mkdir "$lock" || { echo "codex busy" >&2; exit 75; }
fi
echo $$ > "$lock/pid"
source "$here/runner_workplace.sh"
trap 'runner_workplace_stop; rm -rf "$lock"' EXIT
cd "$wd_abs" || exit 66
echo "codex-run agent=$agent slot=$slot model=$model mode=$mode wd=$wd_win brief=$brief_abs start=$(date +%FT%T)" > "$log"
case "$agent" in a1|a2|a3) runner_workplace_start "codex-$agent" "${wd_abs##*/}" ;; esac
# --ignore-user-config also drops [windows] sandbox from config.toml (then Codex falls back to read-only), so it is set here.
# </dev/null: without it codex exec waits for stdin to close.
timeout 5400 "${codex[@]}" exec -m "$model" -c 'model_reasoning_effort="medium"' -c 'windows.sandbox="unelevated"' \
  -s workspace-write -C "$wd_win" --skip-git-repo-check --ephemeral \
  "${config_args[@]}" \
  "Read the task brief in the file $brief_abs and follow it exactly. Do only what it says." </dev/null >> "$log" 2>&1
rc=$?
echo "codex-run end=$(date +%FT%T) exit=$rc" >> "$log"
exit $rc
