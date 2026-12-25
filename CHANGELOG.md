# Changelog

## 0.2.0 - 2026-12-25

- Added **Google Gemini Native (`/v1beta`)** examples across `curl` (`examples/curl/gemini.sh`), Node.js (`examples/node/gemini.mjs`), Python (`examples/python/gemini.py`), and official `google-genai` SDK (`examples/python/sdk_gemini.py`).
- Added `examples/curl/models.sh`, `examples/curl/count_tokens.sh`, and function-calling recipe `examples/node/tools.mjs`.
- Updated `sdk_anthropic.py` to demonstrate free `count_tokens` alongside `messages.create`.
- Removed retired Economy mode references and updated active model defaults (`gpt-6-3-astra`, `claude-haiku-5-5`, `gemini-4-hydrogen`, `deepseek-v4-1-flash`), Console URL (`console.hostlinku.cloud`), and error docs link (`docs.hostlinku.com/faqs/errors`).
- Added `x-request-id` logging across Node.js and Python examples.

## 0.1.0 - 2026-11-18

- Initial release.
- curl, Node.js (>= 18, no dependencies) and Python (standard library) examples for
  `POST /v1/chat/completions`, `POST /v1/messages` and `POST /v1/responses`, each with
  optional SSE streaming (`STREAM=1`).
- Python examples using the official OpenAI and Anthropic SDKs.
- CI that checks syntax only (no API calls, no secrets).
