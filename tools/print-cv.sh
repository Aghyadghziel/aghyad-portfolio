#!/usr/bin/env bash
# Prints /cv to public/Aghyad-Ghziel-CV.pdf so the PDF and the site can never
# disagree. Run after changing anything in src/resources/content.tsx.
#
#   npm run build && ./tools/print-cv.sh
set -euo pipefail

PORT=${PORT:-3412}
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
CHROME=${CHROME:-"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"}
# `./tools/print-cv.sh ai-video` prints /cv/ai-video to the AI video CV instead.
VARIANT=${1:-}
if [ "$VARIANT" = "ai-video" ]; then
  PAGE="/cv/ai-video"; OUT="$ROOT/public/Aghyad-Ghziel-AI-Video-CV.pdf"
else
  PAGE="/cv"; OUT="$ROOT/public/Aghyad-Ghziel-CV.pdf"
fi

npx next start -p "$PORT" >/tmp/cv-server.log 2>&1 &
SERVER=$!
trap 'kill $SERVER 2>/dev/null || true' EXIT

for _ in $(seq 1 40); do
  if curl -sf "http://localhost:$PORT$PAGE" >/dev/null; then break; fi
  sleep 0.5
done

"$CHROME" --headless --disable-gpu --no-pdf-header-footer \
  --print-to-pdf="$OUT" "http://localhost:$PORT$PAGE"

echo "Wrote $OUT"
