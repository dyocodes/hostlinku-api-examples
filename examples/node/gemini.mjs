#!/usr/bin/env node
// POST /v1beta/models/{model}:generateContent (or :streamGenerateContent?alt=sse when STREAM=1).
// Google Gemini Native surface on Hostlinku (Node.js >= 18, zero dependencies).
// Note: Gemini SSE frames emit JSON chunks without a `[DONE]` sentinel.

const apiKey = process.env.HOSTLINKU_API_KEY;
if (!apiKey) {
  console.error("Set HOSTLINKU_API_KEY (see .env.example).");
  process.exit(1);
}
const base = (process.env.HOSTLINKU_BASE_URL ?? "https://api.hostlinku.com").replace(/\/+$/, "").replace(/\/v1(?:beta)?$/, "");
const model = process.env.HOSTLINKU_MODEL ?? "gemini-4-hydrogen";
const stream = process.env.STREAM === "1";

const url = stream
  ? `${base}/v1beta/models/${encodeURIComponent(model)}:streamGenerateContent?alt=sse`
  : `${base}/v1beta/models/${encodeURIComponent(model)}:generateContent`;

const res = await fetch(url, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "x-goog-api-key": apiKey,
    "User-Agent": "hostlinku-api-examples/0.2.0",
  },
  body: JSON.stringify({
    contents: [{ role: "user", parts: [{ text: "Name the capital of Japan and one landmark there." }] }],
    generationConfig: { maxOutputTokens: 512 },
  }),
});

if (!res.ok) {
  console.error(`HTTP ${res.status} (x-request-id=${res.headers.get("x-request-id") ?? "-"}): ${await res.text()}`);
  process.exit(1);
}

if (!stream) {
  const data = await res.json();
  const text = (data.candidates?.[0]?.content?.parts ?? []).map((p) => p.text ?? "").join("");
  console.log(text);
  console.log("x-request-id:", res.headers.get("x-request-id"), "| modelVersion:", data.modelVersion, "| hostlinku:", data.hostlinku);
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
      if (evt.error) {
        console.error("\nstream error:", evt.error);
        process.exit(1);
      }
      for (const part of evt.candidates?.[0]?.content?.parts ?? []) {
        if (part.text) process.stdout.write(part.text);
      }
    }
  }
  process.stdout.write("\n");
}
