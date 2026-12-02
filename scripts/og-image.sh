#!/bin/sh
# Génère les images statiques avec Chrome headless (macOS) :
# - public/og-default.png (1200 × 630) depuis scripts/og-image.html ;
# - public/apple-touch-icon.png (180 × 180) depuis public/favicon.svg, sans coins arrondis
#   (iOS applique son propre masque).
set -eu

CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

shot() {
  "$CHROME" --headless --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
    --default-background-color=00000000 --virtual-time-budget=2000 \
    --window-size="$2" --screenshot="$3" "file://$1" >/dev/null 2>&1
}

shot "$ROOT/scripts/og-image.html" 1200,630 "$ROOT/public/og-default.png"

# Chrome headless impose une largeur de fenêtre minimale : on rend en 600 × 600, puis on réduit
# avec sips (macOS).
sed 's/rx="12"/rx="0"/' "$ROOT/public/favicon.svg" >"$TMP/icon.svg"
shot "$TMP/icon.svg" 600,600 "$TMP/icon.png"
sips -z 180 180 "$TMP/icon.png" --out "$ROOT/public/apple-touch-icon.png" >/dev/null

echo "public/og-default.png et public/apple-touch-icon.png générés."
