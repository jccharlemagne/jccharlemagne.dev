#!/bin/sh
# Génère public/cv-jccharlemagne.pdf depuis la page /cv/ (Chrome headless, macOS) :
# build du site, serveur de preview temporaire, impression en PDF.
set -eu

CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
PORT=4329
cd "$ROOT"

pnpm exec astro build >/dev/null
pnpm exec astro preview --port "$PORT" >/dev/null 2>&1 &
SERVER=$!
trap 'kill "$SERVER" 2>/dev/null || true' EXIT

# Attend que le serveur réponde (10 s au plus).
i=0
until curl -fs "http://localhost:$PORT/cv/" >/dev/null; do
  i=$((i + 1))
  [ "$i" -gt 50 ] && echo "Le serveur de preview ne répond pas." >&2 && exit 1
  sleep 0.2
done

"$CHROME" --headless --disable-gpu --no-pdf-header-footer --virtual-time-budget=3000 \
  --print-to-pdf="$ROOT/public/cv-jccharlemagne.pdf" "http://localhost:$PORT/cv/" >/dev/null 2>&1

echo "public/cv-jccharlemagne.pdf généré."
