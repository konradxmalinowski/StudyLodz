#!/usr/bin/env bash
# Installs the app on an iPhone simulator, then taps through every screen and checks its heading.
set -euo pipefail

app="$1"
bundle="com.konradxmalinowski.StudiujWLodzi"
mkdir -p screenshots
marker="$(mktemp)"

device="$(xcrun simctl list devices available | grep -E '^ +iPhone 16 \(' | tail -1 | grep -oE '[0-9A-F-]{36}')"
xcrun simctl boot "$device"
xcrun simctl bootstatus "$device" -b > /dev/null
xcrun simctl install "$device" "$app"

status=0
maestro --device "$device" test .maestro/ios-screens.yaml || status=$?
find . "$HOME/.maestro/tests" -maxdepth 6 -name '*.png' -newer "$marker" -not -path './screenshots/*' -exec cp {} screenshots/ \;

if [ "$status" -ne 0 ]; then
  xcrun simctl io "$device" screenshot screenshots/failure.png
  maestro --device "$device" hierarchy | grep -E '"(accessibilityText|text|title)" : "[^"]' || true
  find "$HOME/Library/Logs/DiagnosticReports" -name '*.ips' -exec head -c 6000 {} \;
  exit 1
fi

# Reading the map's web view stalls Maestro on a machine without a GPU, so the last screen is checked from outside.
sleep 60
xcrun simctl io "$device" screenshot screenshots/modal.png
if ! xcrun simctl spawn "$device" launchctl list | grep -q "$bundle"; then
  echo "App is not running after opening the map"
  exit 1
fi
