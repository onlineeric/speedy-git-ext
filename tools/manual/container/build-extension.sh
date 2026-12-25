#!/usr/bin/env bash
# Build the repository's current source and install it into code-server.
#
# Works on a copy: the repository is mounted read-only, and its node_modules may
# belong to another operating system.
set -euo pipefail
source "$(dirname "$0")/env.sh"

source_dir=$WORK_DIR/source
rm -rf "$source_dir" "$EXTENSIONS_DIR"
mkdir -p "$source_dir" "$EXTENSIONS_DIR"
tar -C /repo --exclude=.git --exclude=node_modules --exclude=./dist --exclude='*.vsix' \
    --exclude=./tools --exclude=./website --exclude='.env*' -cf - . | tar -C "$source_dir" -xf -

cd "$source_dir"
echo "Installing dependencies..."
pnpm install --frozen-lockfile --prefer-offline --reporter=append-only
(cd webview-ui && pnpm install --frozen-lockfile --prefer-offline --ignore-workspace --reporter=append-only)

echo "Building and packaging the extension..."
pnpm exec vsce package --no-dependencies --out "$WORK_DIR/speedy-git.vsix"
code_server --install-extension "$WORK_DIR/speedy-git.vsix" --force
