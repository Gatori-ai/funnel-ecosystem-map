#!/bin/bash
# Double-click to start Project Mapping System on macOS. It opens the map in your browser.
# The first start installs what it needs, which takes a minute. Keep this window open while
# you use the map; close it to stop.
cd "$(dirname "$0")" || exit 1
if ! command -v node >/dev/null 2>&1; then
  echo "Project Mapping System needs Node 20 or later. Install it from https://nodejs.org, then double-click this file again."
  read -r -p "Press Return to close."
  exit 1
fi
npm start
read -r -p "Project Mapping System stopped. Press Return to close."
