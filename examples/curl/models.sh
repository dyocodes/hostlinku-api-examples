#!/usr/bin/env bash
set -euo pipefail

: "${HOSTLINKU_API_KEY:?Set HOSTLINKU_API_KEY (see .env.example)}"
BASE="${HOSTLINKU_BASE_URL:-https://api.hostlinku.com}"
BASE="${BASE%/}"

curl -fsS "${BASE}/v1/models" \
  -H "Authorization: Bearer ${HOSTLINKU_API_KEY}" \
  -H "User-Agent: hostlinku-api-examples/0.2.0"
echo
