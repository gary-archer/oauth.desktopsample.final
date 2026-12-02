#!/bin/bash

###############################################################
# A script to produce a release build of the desktop app's code
###############################################################

cd "$(dirname "${BASH_SOURCE[0]}")"

#
# Prepare the dist folder
#
rm -rf dist 2>/dev/null
mkdir dist

#
# Build the main side of the Electron app
#
echo 'Building main code ...'
BUILD='release' npx rolldown --config build/main/rolldown.config.ts
if [ $? -ne 0 ]; then
  echo 'Problem encountered building the main side of the desktop app'
  exit 1
fi

#
# Build the renderer side of the Electron app
#
echo
echo 'Building renderer code ...'
BUILD='release' npx rolldown --config build/renderer/rolldown.config.ts
if [ $? -ne 0 ]; then
  echo 'Problem encountered building the renderer side of the desktop app'
  exit 1
fi
