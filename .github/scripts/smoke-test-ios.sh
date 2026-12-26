#!/usr/bin/env bash
# Installs the app on an iPhone simulator, then taps through every screen and checks its heading.
set -euo pipefail

app="$1"
mkdir -p screenshots

device="$(xcrun simctl list devices available | grep -E '^ +iPhone 16 \(' | tail -1 | grep -oE '[0-9A-F-]{36}')"
xcrun simctl boot "$device"
xcrun simctl bootstatus "$device" -b > /dev/null
xcrun simctl install "$device" "$app"

if ! maestro --device "$device" test .maestro/ios-screens.yaml; then
  xcrun simctl io "$device" screenshot screenshots/failure.png
  find "$HOME/Library/Logs/DiagnosticReports" -name '*.ips' -exec head -c 6000 {} \;
  exit 1
fi
