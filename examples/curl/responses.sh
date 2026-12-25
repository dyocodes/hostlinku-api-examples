#!/usr/bin/env bash
set -euo pipefail

: "${HOSTLINKU_API_KEY:?Set HOSTLINKU_API_KEY (see .env.example)}"
BASE="${HOSTLINKU_BASE_URL:-https://api.hostlinku.com}"
BASE="${BASE%/}"
MODEL="${HOSTLINKU_MODEL:-gpt-6-3-astra}"
STREAM="${STREAM:-0}"

if [ "$STREAM" = "1" ]; then
  curl -fsS -N "${BASE}/v1/responses" \
    -H "Content-Type: application/json" \
    -H "Authorization: Bearer ${HOSTLINKU_API_KEY}" \
    -H "User-Agent: hostlinku-api-examples/0.2.0" \
    -d "{\"model\":\"${MODEL}\",\"stream\":true,\"store\":false,\"max_output_tokens\":256,\"instructions\":\"Answer briefly.\",\"input\":\"What is an API gateway?\"}"
else
  curl -fsS "${BASE}/v1/responses" \
    -H "Content-Type: application/json" \
    -H "Authorization: Bearer ${HOSTLINKU_API_KEY}" \
    -H "User-Agent: hostlinku-api-examples/0.2.0" \
    -d "{\"model\":\"${MODEL}\",\"store\":false,\"max_output_tokens\":256,\"instructions\":\"Answer briefly.\",\"input\":\"What is an API gateway?\"}"
fi
echo
