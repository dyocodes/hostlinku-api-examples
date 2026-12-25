#!/usr/bin/env node
// POST /v1/responses (OpenAI Responses, stateless, Node.js >= 18, zero dependencies).
// Set STREAM=1 to stream over SSE. Keep max_output_tokens >= 256 for reasoning models.

const apiKey = process.env.HOSTLINKU_API_KEY;
if (!apiKey) {
  console.error("Set HOSTLINKU_API_KEY (see .env.example).");
  process.exit(1);
}
const base = (process.env.HOSTLINKU_BASE_URL ?? "https://api.hostlinku.com").replace(/\/+$/, "").replace(/\/v1$/, "");
const model = process.env.HOSTLINKU_MODEL ?? "gpt-6-3-astra";
const stream = process.env.STREAM === "1";

const res = await fetch(`${base}/v1/responses`, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${apiKey}`,
    "User-Agent": "hostlinku-api-examples/0.2.0",
  },
  body: JSON.stringify({
    model,
    stream,
    store: false,
    max_output_tokens: 256,
    instructions: "Answer briefly.",
    input: "What is an API gateway?",
  }),
});

if (!res.ok) {
  console.error(`HTTP ${res.status} (x-request-id=${res.headers.get("x-request-id") ?? "-"}): ${await res.text()}`);
  process.exit(1);
}

if (!stream) {
  const data = await res.json();
  const message = (data.output ?? []).find((o) => o.type === "message");
  const text = (message?.content ?? []).find((p) => p.type === "output_text")?.text ?? `(status: ${data.status})`;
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
      if (evt.type === "response.output_text.delta" && evt.delta) process.stdout.write(evt.delta);
      else if (evt.type === "error") {
        console.error("\nstream error:", evt);
        process.exit(1);
      }
    }
  }
  process.stdout.write("\n");
}
