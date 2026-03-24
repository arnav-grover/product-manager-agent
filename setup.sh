#!/bin/bash
set -e

echo "Installing server dependencies..."
cd "$(dirname "$0")/server"
npm install

echo ""
echo "Installing canvas dependencies..."
cd "../canvas"
npm install

echo ""
echo "Setup complete! Run ./start.sh to start the workspace."
