#!/usr/bin/env bash
# Installs the app on an iPhone simulator, opens every screen by deep link and fails if the app crashes.
set -euo pipefail

app="$1"
bundle="com.konradxmalinowski.StudiujWLodzi"
mkdir -p screenshots

device="$(xcrun simctl list devices available | grep -E '^ +iPhone 16 \(' | tail -1 | grep -oE '[0-9A-F-]{36}')"
xcrun simctl boot "$device"
xcrun simctl bootstatus "$device" -b

# Without this entry iOS asks for confirmation before it opens a custom scheme.
prefs="$HOME/Library/Developer/CoreSimulator/Devices/$device/data/Library/Preferences"
mkdir -p "$prefs"
defaults write "$prefs/com.apple.launchservices.schemeapproval" \
  "com.apple.CoreSimulator.CoreSimulatorBridge-->studiujwlodzi" "$bundle"
xcrun simctl shutdown "$device"
xcrun simctl boot "$device"
xcrun simctl bootstatus "$device" -b

xcrun simctl install "$device" "$app"
pid="$(xcrun simctl launch "$device" "$bundle" | awk '{print $NF}')"
sleep 15

for screen in '' study lodz scholarship costs discounts 'modal?map=campuses'; do
  xcrun simctl openurl "$device" "studiujwlodzi:///$screen"
  case "$screen" in modal*) sleep 25 ;; *) sleep 8 ;; esac
  name="${screen:-home}"
  xcrun simctl io "$device" screenshot "screenshots/${name%%\?*}.png"
  if ! kill -0 "$pid" 2> /dev/null; then
    echo "App is not running after opening '$name'"
    find "$HOME/Library/Logs/DiagnosticReports" -name '*.ips' -exec head -c 6000 {} \;
    exit 1
  fi
done
