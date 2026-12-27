#!/usr/bin/env bash
# Recreate the demo repositories and restart code-server with fresh editor state,
# so that no screenshot depends on what ran before it.
set -euo pipefail
source "$(dirname "$0")/env.sh"

# All of its processes: an extension host that outlives the server still runs Git in the old repositories.
pkill -f /opt/code-server || true
while pgrep -f /opt/code-server > /dev/null; do sleep 0.2; done

rm -rf "$USER_DATA_DIR"
mkdir -p "$USER_DATA_DIR/User"
cp "$MANUAL_DIR/container/settings.json" "$USER_DATA_DIR/User/settings.json"
node "$MANUAL_DIR/demo/create-demo-repos.mjs"

code_server --auth none --bind-addr "0.0.0.0:$PORT" --disable-update-check --disable-telemetry \
  > "$WORK_DIR/code-server.log" 2>&1 &
disown
for _ in $(seq 60); do
  if curl -fs -o /dev/null "http://127.0.0.1:$PORT/healthz"; then exit 0; fi
  sleep 0.5
done
echo "code-server did not start:" >&2
tail -20 "$WORK_DIR/code-server.log" >&2
exit 1
