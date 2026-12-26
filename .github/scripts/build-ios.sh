#!/usr/bin/env bash
# Builds the release app without signing: "simulator" makes an .app, "device" makes an .ipa.
set -euo pipefail

target="$1"
workspace="$(ls -d ios/*.xcworkspace)"
scheme="$(basename "$workspace" .xcworkspace)"

case "$target" in
  simulator) sdk=iphonesimulator; destination='generic/platform=iOS Simulator' ;;
  device) sdk=iphoneos; destination='generic/platform=iOS' ;;
  *) echo "Usage: $0 simulator|device"; exit 2 ;;
esac

xcodebuild -workspace "$workspace" -scheme "$scheme" -configuration Release \
  -sdk "$sdk" -destination "$destination" -derivedDataPath "build-ios/$target" \
  ARCHS=arm64 ONLY_ACTIVE_ARCH=NO CODE_SIGNING_ALLOWED=NO -quiet

if [ "$target" = device ]; then
  rm -rf Payload && mkdir Payload
  cp -R build-ios/device/Build/Products/Release-iphoneos/*.app Payload/
  zip -qry StudiujWLodzi-unsigned.ipa Payload
fi
