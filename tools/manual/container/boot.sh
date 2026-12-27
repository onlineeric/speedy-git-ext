#!/usr/bin/env bash
# Container entry point: build the extension once, then keep a clean demo running.
set -euo pipefail
source "$(dirname "$0")/env.sh"

mkdir -p "$WORK_DIR"
rm -f "$READY_FILE"
# The symbols that some controls use, such as the ones in the Compare panel. Without a network they show as boxes.
(apt-get update -qq && apt-get install -y -qq --no-install-recommends fonts-noto-color-emoji fonts-symbola) > /dev/null 2>&1 \
  || echo "Could not install the symbol fonts."
bash "$MANUAL_DIR/container/build-extension.sh"
bash "$MANUAL_DIR/container/generate-test-repo.sh"
bash "$MANUAL_DIR/container/reset-demo.sh"
touch "$READY_FILE"
echo "Ready."
exec sleep infinity
