#!/usr/bin/env python3
"""POST /v1/messages (Anthropic Messages, standard library only). Set STREAM=1 for SSE."""
import json
import os
import sys
import urllib.error
import urllib.request

API_KEY = os.environ.get("HOSTLINKU_API_KEY")
if not API_KEY:
    sys.exit("Set HOSTLINKU_API_KEY (see .env.example)")
BASE = os.environ.get("HOSTLINKU_BASE_URL", "https://api.hostlinku.com").rstrip("/").removesuffix("/v1")
MODEL = os.environ.get("HOSTLINKU_MODEL", "claude-haiku-5-5")
STREAM = os.environ.get("STREAM") == "1"

body = {
    "model": MODEL,
    "stream": STREAM,
    "max_tokens": 256,
    "messages": [{"role": "user", "content": "Explain what an API gateway is in two sentences."}],
}
req = urllib.request.Request(
    f"{BASE}/v1/messages",
    data=json.dumps(body).encode("utf-8"),
    headers={
        "Content-Type": "application/json",
        "x-api-key": API_KEY,
        "anthropic-version": "2023-06-01",
        "User-Agent": "hostlinku-api-examples/0.2.0",
    },
    method="POST",
)

try:
    with urllib.request.urlopen(req, timeout=120) as resp:
        if not STREAM:
            data = json.load(resp)
            text = next((b.get("text", "") for b in data.get("content", []) if b.get("type") == "text"), "")
            print(text)
            print("x-request-id:", resp.headers.get("x-request-id"), "| usage:", data.get("usage"), "| hostlinku:", data.get("hostlinku"))
        else:
            for raw in resp:
                line = raw.decode("utf-8").strip()
                if not line.startswith("data:"):
                    continue
                evt = json.loads(line[5:].strip())
                if evt.get("type") == "content_block_delta" and evt.get("delta", {}).get("text"):
                    print(evt["delta"]["text"], end="", flush=True)
                elif evt.get("type") == "error":
                    sys.exit(f"\nstream error: {evt.get('error')}")
            print()
except urllib.error.HTTPError as err:
    sys.exit(f"HTTP {err.code}: {err.read().decode('utf-8', 'replace')}")
