#!/usr/bin/env node
// POST /v1/chat/completions (Node.js >= 18, zero dependencies).
// Set STREAM=1 to stream over SSE.

const apiKey = process.env.HOSTLINKU_API_KEY;
if (!apiKey) {
  console.error("Set HOSTLINKU_API_KEY (see .env.example).");
  process.exit(1);
}
const base = (process.env.HOSTLINKU_BASE_URL ?? "https://api.hostlinku.com").replace(/\/+$/, "").replace(/\/v1$/, "");
const model = process.env.HOSTLINKU_MODEL ?? "gpt-6-3-astra";
const stream = process.env.STREAM === "1";

const res = await fetch(`${base}/v1/chat/completions`, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${apiKey}`,
    "User-Agent": "hostlinku-api-examples/0.2.0",
  },
  body: JSON.stringify({
    model,
    stream,
    ...(stream ? { stream_options: { include_usage: true } } : {}),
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
  console.log(data.choices?.[0]?.message?.content ?? "");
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
      const raw = line.slice(5).trim();
      if (raw === "[DONE]") continue;
      const evt = JSON.parse(raw);
      const delta = evt.choices?.[0]?.delta?.content;
      if (delta) process.stdout.write(delta);
    }
  }
  process.stdout.write("\n");
}
