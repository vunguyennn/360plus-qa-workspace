# Sourced by Runner launchers after acquiring the agent lock.
runner_workplace_start() {
  local slot=$1 task=$2 owner=$$
  local dir="$repo/Tools/QAChromeExtension/workplace/.activity"
  local marker="$dir/$slot.active"
  mkdir -p "$dir" || return 0
  printf '%s\n' "$task" > "$marker" || return 0
  (
    while kill -0 "$owner" 2>/dev/null; do
      touch "$marker" || break
      sleep 3
    done
  ) </dev/null >/dev/null 2>&1 &
  workplace_heartbeat=$!
  workplace_marker=$marker
}

runner_workplace_stop() {
  if [ -n "${workplace_heartbeat:-}" ]; then
    kill "$workplace_heartbeat" 2>/dev/null || true
    wait "$workplace_heartbeat" 2>/dev/null || true
    rm -f -- "$workplace_marker"
  fi
}
