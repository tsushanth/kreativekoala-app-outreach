#!/bin/bash
# Idempotent installer, run ON the Mac mini. Sparse-clones only what the
# harness needs, installs its dependencies, and (re)loads the launch agent.
set -euo pipefail
BASE="$HOME/.kreativekoala-outreach"; ROOT="$HOME/kreativekoala-outreach-harness"; LABEL=com.kreativekoala.app-outreach
export PATH="/opt/homebrew/bin:/usr/bin:/bin"
mkdir -p "$BASE/logs" "$ROOT"
[ -d "$ROOT/repo/.git" ] || git clone -q --depth 1 https://github.com/tsushanth/kreativekoala-app-outreach.git "$ROOT/repo"
cd "$ROOT/repo"
git pull -q --ff-only
npm install --no-audit --no-fund --loglevel=error
[ -f "$BASE/env" ] || { echo "missing $BASE/env (see README.md)"; exit 1; }
chmod 600 "$BASE/env"
U=$(id -u)
# Two workers (one Claude call at a time each) splitting the apps; MeetingMind and Gaugemint stay out (see README.md).
install_worker() { # label worker apps
  sed -e "s|__HOME__|$HOME|g" -e "s|__LABEL__|$1|g" -e "s|__WORKER__|$2|g" -e "s|__APPS__|$3|g" harness/app-outreach/com.kreativekoala.app-outreach.plist.template > "$HOME/Library/LaunchAgents/$1.plist"
  launchctl bootout gui/$U/$1 2>/dev/null || true
  launchctl enable gui/$U/$1
  launchctl bootstrap gui/$U "$HOME/Library/LaunchAgents/$1.plist"
  echo "installed and loaded $1"
}
install_worker com.kreativekoala.app-outreach 1 voxkey,pixora,gymlog,simplyapply
install_worker com.kreativekoala.app-outreach-b 2 scribeai,vibebuild,tidymail
