# Hostlinku 四协议 API 示例集

[![CI](https://github.com/dyocodes/hostlinku-api-examples/actions/workflows/ci.yml/badge.svg)](https://github.com/dyocodes/hostlinku-api-examples/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

[English](README.md) | [Bahasa Indonesia](README.id.md) | [日本語](README.ja.md) | **简体中文**

面向 [Hostlinku](https://hostlinku.com) AI 网关**全部四种线协议**（Chat Completions、Responses、Anthropic Messages + 免费 `count_tokens`、**Google Gemini Native `/v1beta`**）以及函数调用的 **curl / Node.js / Python / 官方 SDK** 可运行示例。

```bash
export HOSTLINKU_API_KEY=sk-your-api-key
bash examples/curl/models.sh
node examples/node/gemini.mjs
STREAM=1 python examples/python/chat.py
```

前往 [Hostlinku Console](https://console.hostlinku.cloud/api-keys/) 创建 API Key，单个 Key 即可访问所有启用的 **Dedicated** 与 **Performance** 模型。

## 许可证

[MIT](LICENSE)
