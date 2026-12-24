# Shared by start.sh, shoot.sh and stop.sh. Runs on the host.
set -euo pipefail

MANUAL_DIR=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)
REPO_DIR=$(cd "$MANUAL_DIR/../.." && pwd)
IMAGE_REPOSITORY=${MANUAL_IMAGE_REPOSITORY:-ghcr.io/onlineeric/speedy-git-manual}

# Git Bash on Windows would otherwise rewrite container paths such as /repo.
export MSYS_NO_PATHCONV=1

die() { echo "Error: $*" >&2; exit 1; }

container_name() {
  [[ $1 =~ ^[a-z0-9][a-z0-9-]*$ ]] || die "a name uses lowercase letters, digits and hyphens: $1"
  echo "speedy-git-manual-$1"
}

# The tag is a hash of everything the image is built from except the lockfiles, so
# a changed Dockerfile can never run on an old image. A changed lockfile only makes
# the container download the difference.
image_name() {
  local hash
  hash=$(cat "$MANUAL_DIR/Dockerfile" "$MANUAL_DIR/container/install-code-server.sh" \
    "$MANUAL_DIR/container/fonts.conf" | git hash-object --stdin)
  echo "$IMAGE_REPOSITORY:${hash:0:12}"
}

# Claude's cloud machines install Docker without starting it.
ensure_docker() {
  command -v docker > /dev/null || die "Docker is not installed."
  docker info > /dev/null 2>&1 && return
  if [[ ${CLAUDE_CODE_REMOTE:-} == true ]] && command -v dockerd > /dev/null; then
    echo "Starting Docker..."
    (setsid dockerd > /tmp/dockerd.log 2>&1 &)
    for _ in $(seq 30); do docker info > /dev/null 2>&1 && return; sleep 1; done
  fi
  die "Docker is not running."
}

# Use the local image, else the published one, else build it.
ensure_image() {
  local image=$1
  docker image inspect "$image" > /dev/null 2>&1 && return
  echo "Looking for $image..."
  docker pull --quiet "$image" 2> /dev/null && return
  build_image "$image"
}

build_image() {
  local args=(--tag "$1" --file "$MANUAL_DIR/Dockerfile" --platform linux/amd64 --provenance=false)
  [[ -n ${MANUAL_BASE_IMAGE:-} ]] && args+=(--build-arg "BASE_IMAGE=$MANUAL_BASE_IMAGE")
  # A proxy on this machine's loopback is only reachable from the host network.
  if [[ -n ${HTTPS_PROXY:-} ]]; then
    args+=(--network host --build-arg HTTPS_PROXY --build-arg NO_PROXY)
    [[ -f ${SSL_CERT_FILE:-} ]] && args+=(--secret "id=proxy_ca,src=$SSL_CERT_FILE")
  fi
  echo "Building $1 (first time only)..."
  DOCKER_BUILDKIT=1 docker build "${args[@]}" "$REPO_DIR"
}
