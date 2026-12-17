#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
: "${PHONE_SHOP_KEYSTORE:?Set PHONE_SHOP_KEYSTORE}"
: "${PHONE_SHOP_KEY_PASSWORD:?Set PHONE_SHOP_KEY_PASSWORD}"
export ANDROID_HOME="${ANDROID_HOME:-$HOME/Library/Android/sdk}"
gradle="${GRADLE:-gradle}"
if ! command -v "$gradle" >/dev/null; then
  candidates=("$HOME"/.gradle/wrapper/dists/gradle-8.14.3-all/*/gradle-8.14.3/bin/gradle)
  gradle="${candidates[0]}"
fi
variant="${SHOP_VARIANT:-release}"
case "$variant" in
 debug) task=assembleDebug ;;
 release) task=assembleRelease ;;
 *) exit 2 ;;
esac
"$gradle" "$task"
out="${1:-build/phone-shop.apk}"
mkdir -p "$(dirname "$out")"
cp "build/outputs/apk/$variant/OriginalShop-$variant.apk" "$out"
