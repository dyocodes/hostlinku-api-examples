# Hostlinku 4-Protocol API Cookbook

[![CI](https://github.com/dyocodes/hostlinku-api-examples/actions/workflows/ci.yml/badge.svg)](https://github.com/dyocodes/hostlinku-api-examples/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

**English** | [Bahasa Indonesia](README.id.md) | [日本語](README.ja.md) | [简体中文](README.zh-CN.md)

Runnable **curl**, **Node.js**, **Python**, and **official SDK** recipes for all **four wire protocols** supported by the [Hostlinku](https://hostlinku.com) AI Gateway — including **Google Gemini Native (`/v1beta`)**, free Anthropic `count_tokens`, and function calling.

| Protocol | Endpoint | Auth header | Default example slug |
|---|---|---|---|
| OpenAI Chat Completions | `POST /v1/chat/completions` | `Authorization: Bearer` | `gpt-6-3-astra` |
| OpenAI Responses (stateless) | `POST /v1/responses` | `Authorization: Bearer` | `gpt-6-3-astra` |
| Anthropic Messages | `POST /v1/messages` & `/v1/messages/count_tokens` | `x-api-key` | `claude-haiku-5-5` |
| Google Gemini Native | `POST /v1beta/models/{model}:generateContent` / `:streamGenerateContent?alt=sse` | `x-goog-api-key` | `gemini-4-hydrogen` |
| Tool calling (Chat) | `POST /v1/chat/completions` | `Authorization: Bearer` | `deepseek-v4-1-flash` (Dedicated) |

> One API key accesses all active **Dedicated** (direct GPU) and **Performance** models; each model routes automatically to its assigned tier.

## Quick start

1. Create an API key in the [Hostlinku Console](https://console.hostlinku.cloud/api-keys/).
2. Export your key (never commit it):

   ```bash
   export HOSTLINKU_API_KEY=sk-your-api-key
   ```

3. Run any recipe (add `STREAM=1` for SSE streaming on chat/messages/responses/gemini):

   ```bash
   bash examples/curl/models.sh
   bash examples/curl/count_tokens.sh
   node examples/node/gemini.mjs
   STREAM=1 node examples/node/chat.mjs
   node examples/node/tools.mjs
   python examples/python/gemini.py
   ```

For the official SDK scripts (`sdk_openai.py`, `sdk_anthropic.py`, `sdk_gemini.py`):

```bash
pip install -r examples/python/requirements.txt
python examples/python/sdk_gemini.py
```

## Layout

```text
examples/
  curl/    models.sh  chat.sh  messages.sh  count_tokens.sh  responses.sh  gemini.sh
  node/    chat.mjs   messages.mjs  responses.mjs  gemini.mjs  tools.mjs
  python/  chat.py    messages.py   responses.py   gemini.py
           sdk_openai.py  sdk_anthropic.py  sdk_gemini.py  requirements.txt
```

## Notes

- **Base URLs:** OpenAI SDKs use `https://api.hostlinku.com/v1`; Anthropic SDK, Claude Code, and Google GenAI SDK (`api_version="v1beta"`) use `https://api.hostlinku.com` (no `/v1`).
- **Gemini SSE:** `data:` frames carry JSON chunks with no `[DONE]` sentinel. Errors after streaming starts appear as an `error` JSON object inside the stream.
- **Debugging:** Every script prints `x-request-id` when available. Match it in Console → Request Logs or see [Common errors](https://docs.hostlinku.com/faqs/errors).
- **Verification scope:** All scripts pass syntax checks in CI (`bash -n`, `node --check`, `py_compile`). Validate with your own key; running inference examples incurs normal USD token charges.

## Related repos

- OpenAPI 3.1 & Postman: <https://github.com/dyocodes/hostlinku-openapi>
- Budget simulator: <https://github.com/dyocodes/hostlinku-cost-calculator>
- Latency & TPS benchmark: <https://github.com/dyocodes/hostlinku-gateway-benchmark>
- Docs: <https://docs.hostlinku.com/api-reference>

## License

[MIT](LICENSE)
