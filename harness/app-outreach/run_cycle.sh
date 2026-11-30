#!/bin/bash
# Launched by launchd. Wraps run.ts with a lock, kill switch, code update,
# per-run log, log pruning and a notification on failure.
# `claude` must be the ~/.claude-accounts/bin wrapper: it unlocks the login keychain and fails over between the two
# plan accounts. Calling ~/.local/bin/claude directly uses the default config, whose login has expired ("Failed to
# authenticate: OAuth session expired"), so every search/research/draft call failed. Keep the wrapper FIRST on PATH.
# launchd starts with a minimal PATH, so it must be set here rather than inherited.
export PATH="$HOME/.claude-accounts/bin:$HOME/.local/bin:/opt/homebrew/bin:/usr/bin:/bin"
# The mini's network black-holes IPv6 to Cloudflare; prefer IPv4 for node fetches under launchd.
export NODE_OPTIONS="${NODE_OPTIONS:-} --dns-result-order=ipv4first"
export HOME="${HOME:-/Users/$(id -un)}"
set -uo pipefail

BASE="$HOME/.kreativekoala-outreach"
REPO="$HOME/kreativekoala-outreach-harness/repo"
mkdir -p "$BASE/logs"
LOG="$BASE/logs/run_$(date +%Y%m%d_%H%M%S).log"

[ -f "$BASE/STOP" ] && { echo "$(date) STOP file present, not running" >> "$BASE/logs/skipped.log"; exit 0; }

# One lock per worker (OUTREACH_WORKER) or per app (OUTREACH_APP_KEY) so a few runs can go side by side; a run without either takes the shared lock.
LOCK="$BASE/lock${OUTREACH_WORKER:+-w$OUTREACH_WORKER}${OUTREACH_APP_KEY:+-$OUTREACH_APP_KEY}"
if ! mkdir "$LOCK" 2>/dev/null; then
  PID=$(cat "$LOCK/pid" 2>/dev/null || echo 0)
  if kill -0 "$PID" 2>/dev/null; then echo "$(date) previous run still active (pid $PID), skipping" >> "$BASE/logs/skipped.log"; exit 0; fi
  rm -rf "$LOCK"; mkdir "$LOCK"
fi
echo $$ > "$LOCK/pid"
trap 'rm -rf "$LOCK"' EXIT

set -a; . "$BASE/env"; set +a

# Fail fast and loudly if the one hard dependency is missing, instead of letting
# tsx die with an opaque spawnSync ENOENT and burning the run.
if ! command -v claude >/dev/null 2>&1; then
  echo "$(date) FATAL: 'claude' not on PATH ($PATH) — this harness is CLI-only" >> "$LOG"
  osascript -e 'display notification "claude CLI not found on PATH. See ~/.kreativekoala-outreach/logs" with title "Kreative Koala outreach"' 2>/dev/null
  exit 3
fi

( cd "$REPO" && git pull -q --ff-only ) >> "$LOG" 2>&1 || echo "git pull failed; using existing code" >> "$LOG"

cd "$REPO/harness/app-outreach" || exit 1
../../node_modules/.bin/tsx run.ts >> "$LOG" 2>&1
RC=$?

find "$BASE/logs" -name 'run_*.log' -mtime +30 -delete 2>/dev/null
[ $RC -ne 0 ] && osascript -e 'display notification "App-outreach run failed. See ~/.kreativekoala-outreach/logs" with title "Kreative Koala outreach"' 2>/dev/null
exit $RC
