#!/usr/bin/env bash
# Generate `test-repo` and its submodules once, as /work/test-repo. Every demo reset starts from a copy.
#
# The history is smaller than the generators' default and ends 40 days ago: the submodule commits
# are 30 days old, and the demo adds recent work after them.
set -euo pipefail
source "$(dirname "$0")/env.sh"

cd "$WORK_DIR/source"
export TEST_REPO_COMMITS=1200
TEST_REPO_LAST_COMMIT_TS=$(date --date='40 days ago' +%s)
export TEST_REPO_LAST_COMMIT_TS
echo "Generating the test repositories..."
pnpm exec tsx scripts/main.ts > /dev/null
pnpm exec tsx scripts/generate-submodule-repos.ts > /dev/null
