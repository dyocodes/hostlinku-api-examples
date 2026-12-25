#!/usr/bin/env node
// POST /v1/messages (Anthropic Messages, Node.js >= 18, zero dependencies).
// Set STREAM=1 to stream over SSE.

const apiKey = process.env.HOSTLINKU_API_KEY;
if (!apiKey) {
  console.error("Set HOSTLINKU_API_KEY (see .env.example).");
  process.exit(1);
}
const base = (process.env.HOSTLINKU_BASE_URL ?? "https://api.hostlinku.com").replace(/\/+$/, "").replace(/\/v1$/, "");
const model = process.env.HOSTLINKU_MODEL ?? "claude-haiku-5-5";
const stream = process.env.STREAM === "1";

const res = await fetch(`${base}/v1/messages`, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "x-api-key": apiKey,
    "anthropic-version": "2023-06-01",
    "User-Agent": "hostlinku-api-examples/0.2.0",
  },
  body: JSON.stringify({
    model,
    stream,
    max_tokens: 256,
    messages: [{ role: "user", content: "Explain what an API gateway is in two sentences." }],
  }),
});

if (!res.ok) {
  console.error(`HTTP ${res.status} (x-request-id=${res.headers.get("x-request-id") ?? "-"}): ${await res.text()}`);
  process.exit(1);
}

if (!stream) {
  const data = await res.json();
  const text = (data.content ?? []).find((b) => b.type === "text")?.text ?? "";
  console.log(text);
  console.log("x-request-id:", res.headers.get("x-request-id"), "| usage:", data.usage, "| hostlinku:", data.hostlinku);
} else {
  const decoder = new TextDecoder();
  let buf = "";
  for await (const chunk of res.body) {
    buf += decoder.decode(chunk, { stream: true });
    let nl;
    while ((nl = buf.indexOf("\n")) >= 0) {
      const line = buf.slice(0, nl).trim();
      buf = buf.slice(nl + 1);
      if (!line.startsWith("data:")) continue;
      const evt = JSON.parse(line.slice(5).trim());
      if (evt.type === "content_block_delta" && evt.delta?.text) process.stdout.write(evt.delta.text);
      else if (evt.type === "error") {
        console.error("\nstream error:", evt.error);
        process.exit(1);
      }
    }
  }
  process.stdout.write("\n");
}
