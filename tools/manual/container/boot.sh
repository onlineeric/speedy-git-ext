#!/usr/bin/env bash
# Container entry point: build the extension once, then keep a clean demo running.
set -euo pipefail
source "$(dirname "$0")/env.sh"

mkdir -p "$WORK_DIR"
rm -f "$READY_FILE"
bash "$MANUAL_DIR/container/build-extension.sh"
bash "$MANUAL_DIR/container/generate-test-repo.sh"
bash "$MANUAL_DIR/container/reset-demo.sh"
touch "$READY_FILE"
echo "Ready."
exec sleep infinity
