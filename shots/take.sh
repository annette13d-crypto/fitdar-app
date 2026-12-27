#!/bin/bash
# Usage: take.sh <Fitdar.app> <output folder>. One picture per device, language and screen.
APP=$1; OUT=$2; ONLY=$3; mkdir -p "$OUT"
RUNTIME=$(xcrun simctl list runtimes | grep -E '^iOS' | grep -v unavailable | tail -1 | grep -oE 'com\.apple\.\S+')
xcrun simctl list devicetypes > "$OUT/devicetypes.txt"; echo "$RUNTIME" > "$OUT/runtime.txt"
type_of() { for n in "$@"; do grep -F "$n (" "$OUT/devicetypes.txt" | head -1 | grep -oE 'com\.apple\.[^)]+' && return; done; }
run() { # folder, screens, device names in order of preference
  local dir=$1 screens=$2 id; shift 2
  [[ -z $ONLY || $ONLY == "$dir" ]] || return 0
  local t; t=$(type_of "$@"); id=$(xcrun simctl create "shots $dir" "$t" "$RUNTIME") || { echo "::warning::no device for $dir ($t)"; return; }
  xcrun simctl boot "$id"; xcrun simctl bootstatus "$id" > /dev/null
  local t9=9:41; [[ $dir == ipad* ]] && t9=2027-01-12T09:41:00.000+02:00 # an iPad also shows the date
  xcrun simctl status_bar "$id" override --time "$t9" --batteryState charged --batteryLevel 100 --wifiBars 3 --cellularBars 4 --operatorName ''
  xcrun simctl install "$id" "$APP"
  # The first start of a simulator can take minutes; its own start screen is a small picture.
  for i in $(seq 40); do
    xcrun simctl launch --terminate-running-process "$id" com.fitdar.app -shot t-search -lang he; sleep 10
    xcrun simctl io "$id" screenshot /tmp/first.png 2> /dev/null; [[ $(stat -f %z /tmp/first.png) -gt 150000 ]] && break
  done
  for lang in he ar en ru; do
    date; mkdir -p "$OUT/$dir/$lang"; 
    for s in $screens; do
      for try in 1 2 3; do
        xcrun simctl launch --terminate-running-process "$id" com.fitdar.app -shot "$s" -lang "$lang" -AppleLanguages "($lang)" -AppleLocale "${lang}_IL" > /dev/null
        case $s in t-map) sleep 16 ;; *) sleep 7 ;; esac
        xcrun simctl io "$id" screenshot "$OUT/$dir/$lang/$s.png" 2> /dev/null
        [[ $(stat -f %z "$OUT/$dir/$lang/$s.png") -gt 150000 ]] && break
      done
    done
  done
  date; xcrun simctl shutdown "$id"
}
run iphone-6.9 "t-map t-search t-place t-service t-ticket t-home t-activity p-home" 'iPhone 17 Pro Max' 'iPhone 16 Pro Max'
run iphone-6.3 "t-map" 'iPhone 17 Pro' 'iPhone 16 Pro'
run iphone-6.5 "t-map" 'iPhone 14 Plus' 'iPhone 13 Pro Max'
run ipad-13 "t-search t-place t-service t-ticket t-home t-activity p-home" 'iPad Pro 13-inch (M5)' 'iPad Pro 13-inch (M4)'
find "$OUT" -name '*.png' | wc -l
