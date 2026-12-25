#!/usr/bin/env python3
"""POST /v1/responses (OpenAI Responses, stateless, standard library only). Set STREAM=1 for SSE."""
import json
import os
import sys
import urllib.error
import urllib.request

API_KEY = os.environ.get("HOSTLINKU_API_KEY")
if not API_KEY:
    sys.exit("Set HOSTLINKU_API_KEY (see .env.example)")
BASE = os.environ.get("HOSTLINKU_BASE_URL", "https://api.hostlinku.com").rstrip("/").removesuffix("/v1")
MODEL = os.environ.get("HOSTLINKU_MODEL", "gpt-6-3-astra")
STREAM = os.environ.get("STREAM") == "1"

body = {
    "model": MODEL,
    "stream": STREAM,
    "store": False,
    "max_output_tokens": 256,
    "instructions": "Answer briefly.",
    "input": "What is an API gateway?",
}
req = urllib.request.Request(
    f"{BASE}/v1/responses",
    data=json.dumps(body).encode("utf-8"),
    headers={
        "Content-Type": "application/json",
        "Authorization": f"Bearer {API_KEY}",
        "User-Agent": "hostlinku-api-examples/0.2.0",
    },
    method="POST",
)

try:
    with urllib.request.urlopen(req, timeout=120) as resp:
        if not STREAM:
            data = json.load(resp)
            message = next((o for o in data.get("output", []) if o.get("type") == "message"), None)
            text = next((p["text"] for p in (message or {}).get("content", []) if p.get("type") == "output_text"), None)
            print(text if text is not None else f"(status: {data.get('status')})")
            print("x-request-id:", resp.headers.get("x-request-id"), "| usage:", data.get("usage"), "| hostlinku:", data.get("hostlinku"))
        else:
            for raw in resp:
                line = raw.decode("utf-8").strip()
                if not line.startswith("data:"):
                    continue
                evt = json.loads(line[5:].strip())
                if evt.get("type") == "response.output_text.delta":
                    print(evt["delta"], end="", flush=True)
                elif evt.get("type") == "error":
                    sys.exit(f"\nstream error: {evt}")
            print()
except urllib.error.HTTPError as err:
    sys.exit(f"HTTP {err.code}: {err.read().decode('utf-8', 'replace')}")
