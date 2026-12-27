#!/usr/bin/env bash
# Take the screenshots of one or more chapters, or of all of them.
# Each chapter starts from a freshly created demo.
#
#   ./tools/demo-env-screenshots/shoot.sh [--name <name>] [chapter...]
source "$(dirname "$0")/common.sh"

name=default
if [[ ${1:-} == --name ]]; then
  name=${2:?--name needs a value}
  shift 2
fi
container=$(container_name "$name")
ensure_docker
docker exec "$container" test -f /work/ready 2> /dev/null \
  || die "\"$name\" is not running. Start it first: ./tools/demo-env-screenshots/start.sh $name"

docker exec "$container" node /repo/tools/demo-env-screenshots/shots/run.mjs "$@"
