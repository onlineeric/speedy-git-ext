#!/usr/bin/env bash
# Remove one demo environment, or all of them.
#
#   ./tools/demo-env-screenshots/stop.sh [name | --all]
source "$(dirname "$0")/common.sh"

if [[ ${1:-} == --all ]]; then
  containers=$(docker ps --all --quiet --filter 'name=^speedy-git-manual-')
else
  containers=$(container_name "${1:-default}")
fi
[[ -z $containers ]] && exit 0
# shellcheck disable=SC2086 # one argument per container
docker rm --force $containers
