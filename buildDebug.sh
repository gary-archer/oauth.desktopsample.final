#!/bin/bash

#############################################################
# A script to produce a debug build of the desktop app's code
#############################################################

cd "$(dirname "${BASH_SOURCE[0]}")"

#
# Build the main side of the Electron app
#
echo 'Running rolldown main build ...'
BUILD='debug' npx rolldown --config build/main/rolldown.config.ts
if [ $? -ne 0 ]; then
  echo 'Problem encountered building the main side of the desktop app'
  read -n 1
  exit 1
fi

#
# Build renderer code and run a live reload server as child processes
#
npx tsx tools/buildRenderer.ts
if [ $? -ne 0 ]; then
  read -n 1
  exit 1
fi

#
# Wait for completion
#
read -n 1
