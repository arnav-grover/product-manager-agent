#!/bin/bash

cleanup() {
  echo ""
  echo "Shutting down..."
  kill $SERVER_PID $CANVAS_PID 2>/dev/null
  exit 0
}

trap cleanup SIGINT SIGTERM

DIR="$(dirname "$0")"

echo "Starting server on :3001..."
cd "$DIR/server" && npm run dev &
SERVER_PID=$!

echo "Starting canvas on :5173..."
cd "$DIR/canvas" && npm run dev &
CANVAS_PID=$!

echo ""
echo "PM Agent Workspace running:"
echo "  Server: http://localhost:3001"
echo "  Canvas: http://localhost:5173"
echo ""
echo "Press Ctrl+C to stop."

wait
