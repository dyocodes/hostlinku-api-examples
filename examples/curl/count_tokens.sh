#!/usr/bin/env bash
set -euo pipefail

# Free token count endpoint (no USD deduction; used by Claude Code auto-compact).
: "${HOSTLINKU_API_KEY:?Set HOSTLINKU_API_KEY (see .env.example)}"
BASE="${HOSTLINKU_BASE_URL:-https://api.hostlinku.com}"
BASE="${BASE%/}"
MODEL="${HOSTLINKU_MODEL:-claude-haiku-5-5}"

curl -fsS "${BASE}/v1/messages/count_tokens" \
  -H "Content-Type: application/json" \
  -H "x-api-key: ${HOSTLINKU_API_KEY}" \
  -H "anthropic-version: 2023-06-01" \
  -H "User-Agent: hostlinku-api-examples/0.2.0" \
  -d "{\"model\":\"${MODEL}\",\"messages\":[{\"role\":\"user\",\"content\":\"Count how many input tokens this message uses.\"}]}"
echo
