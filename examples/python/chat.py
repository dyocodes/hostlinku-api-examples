#!/usr/bin/env python3
"""POST /v1/chat/completions (standard library only). Set STREAM=1 for SSE."""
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
    "max_tokens": 256,
    "messages": [{"role": "user", "content": "Explain what an API gateway is in two sentences."}],
}
if STREAM:
    body["stream_options"] = {"include_usage": True}

req = urllib.request.Request(
    f"{BASE}/v1/chat/completions",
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
            print(data["choices"][0]["message"]["content"])
            print("x-request-id:", resp.headers.get("x-request-id"), "| usage:", data.get("usage"), "| hostlinku:", data.get("hostlinku"))
        else:
            for raw in resp:
                line = raw.decode("utf-8").strip()
                if not line.startswith("data:"):
                    continue
                payload = line[5:].strip()
                if payload == "[DONE]":
                    continue
                evt = json.loads(payload)
                choices = evt.get("choices") or []
                delta = choices[0].get("delta", {}).get("content") if choices else None
                if delta:
                    print(delta, end="", flush=True)
            print()
except urllib.error.HTTPError as err:
    sys.exit(f"HTTP {err.code}: {err.read().decode('utf-8', 'replace')}")
