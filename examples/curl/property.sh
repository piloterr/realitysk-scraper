#!/usr/bin/env bash
# Reality.sk Property API – cURL example
# Usage: PILOTERR_API_KEY=your-key ./property.sh
set -euo pipefail

curl -sS --fail-with-body -G "https://api.piloterr.com/v2/realitysk/property" \
  -H "x-api-key: ${PILOTERR_API_KEY}" \
  --data-urlencode query=https://www.reality.sk/pozemky/na-predaj-pravidelny-obdlznikovy-pozemok-s-vymerou-404-m2-v-obci-velky-biel-priamo-pri-bielskom-jazere/JuOWhZ3wvmS/
