# Cookbook API 4-Protokol Hostlinku

[![CI](https://github.com/dyocodes/hostlinku-api-examples/actions/workflows/ci.yml/badge.svg)](https://github.com/dyocodes/hostlinku-api-examples/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

[English](README.md) | **Bahasa Indonesia** | [日本語](README.ja.md) | [简体中文](README.zh-CN.md)

Contoh siap jalan dalam **curl**, **Node.js**, **Python**, dan **SDK resmi** untuk seluruh **empat protokol wire** gateway AI [Hostlinku](https://hostlinku.com), termasuk **Google Gemini Native (`/v1beta`)**, `count_tokens` gratis, dan function calling.

Satu API key dari [Hostlinku Console](https://console.hostlinku.cloud/api-keys/) mengakses semua model aktif **Dedicated** (direct GPU) dan **Performance**.

```bash
export HOSTLINKU_API_KEY=sk-your-api-key
bash examples/curl/models.sh
bash examples/curl/count_tokens.sh
node examples/node/gemini.mjs
STREAM=1 node examples/node/chat.mjs
node examples/node/tools.mjs
```

Catatan:

- SDK OpenAI memakai `https://api.hostlinku.com/v1`; SDK Anthropic dan Google GenAI (`api_version="v1beta"`) memakai `https://api.hostlinku.com` tanpa `/v1`.
- Referensi error: <https://docs.hostlinku.com/faqs/errors>.
- Setiap skrip menampilkan `x-request-id` untuk pencocokan log di Console.

## Lisensi

[MIT](LICENSE)
