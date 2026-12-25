#!/usr/bin/env bash
set -euo pipefail

: "${HOSTLINKU_API_KEY:?Set HOSTLINKU_API_KEY (see .env.example)}"
BASE="${HOSTLINKU_BASE_URL:-https://api.hostlinku.com}"
BASE="${BASE%/}"
MODEL="${HOSTLINKU_MODEL:-gemini-4-hydrogen}"
STREAM="${STREAM:-0}"

if [ "$STREAM" = "1" ]; then
  curl -fsS -N "${BASE}/v1beta/models/${MODEL}:streamGenerateContent?alt=sse" \
    -H "Content-Type: application/json" \
    -H "x-goog-api-key: ${HOSTLINKU_API_KEY}" \
    -H "User-Agent: hostlinku-api-examples/0.2.0" \
    -d '{"contents":[{"role":"user","parts":[{"text":"Name three benefits of SSE streaming."}]}],"generationConfig":{"maxOutputTokens":512}}'
else
  curl -fsS "${BASE}/v1beta/models/${MODEL}:generateContent" \
    -H "Content-Type: application/json" \
    -H "x-goog-api-key: ${HOSTLINKU_API_KEY}" \
    -H "User-Agent: hostlinku-api-examples/0.2.0" \
    -d '{"contents":[{"role":"user","parts":[{"text":"Name the capital of Japan."}]}],"generationConfig":{"maxOutputTokens":512}}'
fi
echo
