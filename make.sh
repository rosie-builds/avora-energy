#!/bin/sh
set -e
cd "$(dirname "$0")"
node build.mjs
python3 images.py
