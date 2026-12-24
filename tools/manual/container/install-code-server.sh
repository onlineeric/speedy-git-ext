#!/usr/bin/env bash
# Install code-server from npm into the current directory.
#
# The package's own postinstall downloads ripgrep from GitHub, which a restricted
# network refuses, so its steps are run here with the distribution's ripgrep instead.
set -euo pipefail

version=$1
export npm_config_nodedir=/opt/node

npm install --prefix . --ignore-scripts --legacy-peer-deps "code-server@${version}"
app=$PWD/node_modules/code-server
(cd "$app" && npm rebuild argon2)

cd "$app/lib/vscode"
npm install --omit=dev --ignore-scripts --legacy-peer-deps
mkdir -p node_modules/@vscode/ripgrep/bin
ln -sf /usr/bin/rg node_modules/@vscode/ripgrep/bin/rg

# Only what the server loads on Linux.
for module in node-pty @vscode/spdlog @vscode/fs-copyfile @vscode/native-watchdog \
              @parcel/watcher kerberos @vscode/deviceid @vscode/sqlite3; do
  if [ -d "node_modules/$module" ]; then npm rebuild "$module"; fi
done

if [ -f extensions/package.json ]; then
  (cd extensions && npm install --omit=dev --ignore-scripts --legacy-peer-deps)
fi

node "$app/out/node/entry.js" --version
npm cache clean --force
