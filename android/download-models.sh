#!/bin/sh
set -eu
root=$(CDPATH= cd -- "$(dirname "$0")" && pwd)
assets="$root/app/src/main/assets"
libs="$root/app/libs"
mkdir -p "$assets" "$libs"

curl -fL --retry 3 -o "$libs/sherpa-onnx.aar" \
  "https://github.com/k2-fsa/sherpa-onnx/releases/download/v2.0.1/sherpa-onnx-2.0.1.aar"

fetch() {
  name=$1
  curl -fL --retry 3 -o "/tmp/${name}.tar.bz2" \
    "https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/${name}.tar.bz2"
  tar -xjf "/tmp/${name}.tar.bz2" -C "$assets"
  rm -rf "$assets/$name/espeak-ng-data"
  onnx=$(find "$assets/$name" -maxdepth 1 -name '*.onnx' | head -n 1)
  test -n "$onnx"
  test -f "$assets/$name/tokens.txt"
}

fetch vits-piper-it_IT-riccardo-x_low
fetch vits-piper-it_IT-paola-medium
