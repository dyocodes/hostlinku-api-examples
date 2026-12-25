#!/usr/bin/env python3
"""POST /v1beta/models/{model}:generateContent (Google Gemini Native, stdlib only).

Set STREAM=1 to call :streamGenerateContent?alt=sse. Gemini SSE frames have no [DONE] marker.
"""
import json
import os
import sys
import urllib.error
import urllib.parse
import urllib.request

API_KEY = os.environ.get("HOSTLINKU_API_KEY")
if not API_KEY:
    sys.exit("Set HOSTLINKU_API_KEY (see .env.example)")
BASE = os.environ.get("HOSTLINKU_BASE_URL", "https://api.hostlinku.com").rstrip("/")
MODEL = os.environ.get("HOSTLINKU_MODEL", "gemini-4-hydrogen")
STREAM = os.environ.get("STREAM") == "1"

encoded = urllib.parse.quote(MODEL, safe="")
url = (
    f"{BASE}/v1beta/models/{encoded}:streamGenerateContent?alt=sse"
    if STREAM
    else f"{BASE}/v1beta/models/{encoded}:generateContent"
)

body = {
    "contents": [{"role": "user", "parts": [{"text": "Name the capital of Japan."}]}],
    "generationConfig": {"maxOutputTokens": 512},
}
req = urllib.request.Request(
    url,
    data=json.dumps(body).encode("utf-8"),
    headers={
        "Content-Type": "application/json",
        "x-goog-api-key": API_KEY,
        "User-Agent": "hostlinku-api-examples/0.2.0",
    },
    method="POST",
)

try:
    with urllib.request.urlopen(req, timeout=120) as resp:
        if not STREAM:
            data = json.load(resp)
            parts = data.get("candidates", [{}])[0].get("content", {}).get("parts", [])
            print("".join(p.get("text", "") for p in parts))
            print("x-request-id:", resp.headers.get("x-request-id"), "| modelVersion:", data.get("modelVersion"), "| hostlinku:", data.get("hostlinku"))
        else:
            for raw in resp:
                line = raw.decode("utf-8").strip()
                if not line.startswith("data:"):
                    continue
                evt = json.loads(line[5:].strip())
                if evt.get("error"):
                    sys.exit(f"\nstream error: {evt['error']}")
                parts = evt.get("candidates", [{}])[0].get("content", {}).get("parts", [])
                for part in parts:
                    if part.get("text"):
                        print(part["text"], end="", flush=True)
            print()
except urllib.error.HTTPError as err:
    sys.exit(f"HTTP {err.code}: {err.read().decode('utf-8', 'replace')}")
