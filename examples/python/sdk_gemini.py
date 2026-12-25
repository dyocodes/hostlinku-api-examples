"""Official Google GenAI Python SDK (`google-genai`) pointed at Hostlinku.

pip install -r requirements.txt
"""
import os

from google import genai
from google.genai import types

base_url = os.environ.get("HOSTLINKU_BASE_URL", "https://api.hostlinku.com").rstrip("/")
model = os.environ.get("HOSTLINKU_MODEL", "gemini-4-hydrogen")

client = genai.Client(
    api_key=os.environ["HOSTLINKU_API_KEY"],
    http_options=types.HttpOptions(base_url=base_url, api_version="v1beta"),
)

response = client.models.generate_content(
    model=model,
    contents="Name the capital of Japan.",
    config=types.GenerateContentConfig(max_output_tokens=512),
)
print(response.text)
