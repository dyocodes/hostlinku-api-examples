# Hostlinku 4 プロトコル API クックブック

[![CI](https://github.com/dyocodes/hostlinku-api-examples/actions/workflows/ci.yml/badge.svg)](https://github.com/dyocodes/hostlinku-api-examples/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

[English](README.md) | [Bahasa Indonesia](README.id.md) | **日本語** | [简体中文](README.zh-CN.md)

[Hostlinku](https://hostlinku.com) AI ゲートウェイの**全 4 ワイヤプロトコル**（Chat Completions / Responses / Anthropic Messages + `count_tokens` / **Google Gemini Native `/v1beta`**）と関数呼び出しの **curl / Node.js / Python / 公式 SDK** サンプル集です。

```bash
export HOSTLINKU_API_KEY=sk-your-api-key
bash examples/curl/models.sh
node examples/node/gemini.mjs
STREAM=1 python examples/python/chat.py
```

API キーは [Hostlinku Console](https://console.hostlinku.cloud/api-keys/) で発行できます。1 つのキーですべての **Dedicated** / **Performance** モデルを利用できます。

## ライセンス

[MIT](LICENSE)
