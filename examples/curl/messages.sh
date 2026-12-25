#!/usr/bin/env bash
set -euo pipefail

: "${HOSTLINKU_API_KEY:?Set HOSTLINKU_API_KEY (see .env.example)}"
BASE="${HOSTLINKU_BASE_URL:-https://api.hostlinku.com}"
BASE="${BASE%/}"
MODEL="${HOSTLINKU_MODEL:-claude-haiku-5-5}"
STREAM="${STREAM:-0}"

if [ "$STREAM" = "1" ]; then
  curl -fsS -N "${BASE}/v1/messages" \
    -H "Content-Type: application/json" \
    -H "x-api-key: ${HOSTLINKU_API_KEY}" \
    -H "anthropic-version: 2023-06-01" \
    -H "User-Agent: hostlinku-api-examples/0.2.0" \
    -d "{\"model\":\"${MODEL}\",\"stream\":true,\"max_tokens\":256,\"messages\":[{\"role\":\"user\",\"content\":\"Explain what an API gateway is in two sentences.\"}]}"
else
  curl -fsS "${BASE}/v1/messages" \
    -H "Content-Type: application/json" \
    -H "x-api-key: ${HOSTLINKU_API_KEY}" \
    -H "anthropic-version: 2023-06-01" \
    -H "User-Agent: hostlinku-api-examples/0.2.0" \
    -d "{\"model\":\"${MODEL}\",\"max_tokens\":256,\"messages\":[{\"role\":\"user\",\"content\":\"Explain what an API gateway is in two sentences.\"}]}"
fi
echo
