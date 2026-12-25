"""Official Anthropic Python SDK pointed at Hostlinku.

Note: the Anthropic SDK base_url has NO /v1 suffix (the SDK appends /v1/messages itself).

pip install -r requirements.txt
"""
import os

import anthropic

client = anthropic.Anthropic(
    base_url=os.environ.get("HOSTLINKU_BASE_URL", "https://api.hostlinku.com").rstrip("/"),
    api_key=os.environ["HOSTLINKU_API_KEY"],
)
model = os.environ.get("HOSTLINKU_MODEL", "claude-haiku-5-5")

count = client.messages.count_tokens(
    model=model,
    messages=[{"role": "user", "content": "Estimate these input tokens for free."}],
)
print("input_tokens:", count.input_tokens)

message = client.messages.create(
    model=model,
    max_tokens=256,
    messages=[{"role": "user", "content": "Explain what an API gateway is in two sentences."}],
)
print(message.content[0].text)
