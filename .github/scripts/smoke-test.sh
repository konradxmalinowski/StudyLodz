#!/usr/bin/env bash
# Installs the APK, opens every screen by deep link and fails if the app crashes.
set -euo pipefail

apk="$1"
package="com.konradxmalinowski.StudiujWLodzi"
mkdir -p screenshots

adb install -r "$apk"
adb logcat -c
adb shell settings put system screen_off_timeout 1800000

for screen in '' study lodz scholarship costs discounts 'modal?map=campuses'; do
  adb shell am start -W -a android.intent.action.VIEW -d "'studiujwlodzi:///$screen'" "$package"
  case "$screen" in modal*) sleep 25 ;; *) sleep 8 ;; esac
  name="${screen:-home}"
  adb exec-out screencap -p > "screenshots/${name%%\?*}.png"
  if ! adb shell pidof "$package" > /dev/null; then
    echo "App is not running after opening '$name'"
    adb logcat -d -s AndroidRuntime:E ReactNativeJS:E
    adb logcat -d -b crash | tail -150
    adb logcat -d | grep -iE "lowmemorykiller|am_kill|ActivityManager: (Kill|Process)|chromium" | tail -40
    exit 1
  fi
done

if adb logcat -d -s AndroidRuntime:E | grep -q "FATAL EXCEPTION"; then
  adb logcat -d -s AndroidRuntime:E
  exit 1
fi
