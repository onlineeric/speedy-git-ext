#!/usr/bin/env bash
# Manage the tools image. start.sh already gets it when it is missing.
#
#   ./tools/demo-env-screenshots/image.sh prepare    pull the image, or build it
#   ./tools/demo-env-screenshots/image.sh publish    build it if needed and push it (needs `docker login ghcr.io`)
source "$(dirname "$0")/common.sh"

command=${1:-prepare}
[[ $command == prepare || $command == publish ]] || die "unknown command: $command"

ensure_docker
image=$(image_name)
ensure_image "$image"
[[ $command == publish ]] && docker push "$image"
echo "Image ready: $image"
