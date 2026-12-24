#!/usr/bin/env bash
# Start a demo environment with the extension built from the current source.
# Run it again after a source change: it replaces the running environment.
#
#   ./tools/manual/start.sh [name]     name defaults to "default"
source "$(dirname "$0")/common.sh"

name=${1:-default}
container=$(container_name "$name")
ensure_docker
image=$(image_name)
ensure_image "$image"

docker rm --force "$container" > /dev/null 2>&1 || true
mkdir -p "$MANUAL_DIR/images"
docker run --detach --name "$container" --platform linux/amd64 --shm-size 1g \
  --volume "$REPO_DIR:/repo:ro" --volume "$MANUAL_DIR/images:/images" \
  --publish 127.0.0.1::8080 "$image" > /dev/null

echo "Building the extension from the current source..."
until docker exec "$container" test -f /work/ready 2> /dev/null; do
  if [[ $(docker inspect --format '{{.State.Running}}' "$container") != true ]]; then
    docker logs --tail 40 "$container" >&2
    die "the environment \"$name\" failed to start."
  fi
  sleep 1
done

port=$(docker port "$container" 8080/tcp | head -1 | sed 's/.*://')
echo "Ready: $name"
echo "Open it in a browser: http://127.0.0.1:$port/?folder=/home/demo/projects/acme-shop"
