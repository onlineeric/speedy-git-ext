# Paths shared by the scripts that run inside the container.
MANUAL_DIR=/repo/tools/manual
export WORK_DIR=/work
USER_DATA_DIR=$WORK_DIR/user-data
EXTENSIONS_DIR=$WORK_DIR/extensions
READY_FILE=$WORK_DIR/ready
PORT=8080

code_server() {
  node /opt/code-server/node_modules/code-server/out/node/entry.js \
    --user-data-dir "$USER_DATA_DIR" --extensions-dir "$EXTENSIONS_DIR" "$@"
}
