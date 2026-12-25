#!/usr/bin/env node
// Structured JSON output + function calling recipe on POST /v1/chat/completions.
// Node.js >= 18, zero dependencies. Works with Dedicated (deepseek-v4-1-flash) or Performance models.

const apiKey = process.env.HOSTLINKU_API_KEY;
if (!apiKey) {
  console.error("Set HOSTLINKU_API_KEY (see .env.example).");
  process.exit(1);
}
const base = (process.env.HOSTLINKU_BASE_URL ?? "https://api.hostlinku.com").replace(/\/+$/, "").replace(/\/v1$/, "");
const model = process.env.HOSTLINKU_MODEL ?? "deepseek-v4-1-flash";

const res = await fetch(`${base}/v1/chat/completions`, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${apiKey}`,
    "User-Agent": "hostlinku-api-examples/0.2.0",
  },
  body: JSON.stringify({
    model,
    max_tokens: 256,
    tools: [
      {
        type: "function",
        function: {
          name: "lookup_order_status",
          description: "Fetch shipment status by order ID.",
          parameters: {
            type: "object",
            properties: { orderId: { type: "string" } },
            required: ["orderId"],
          },
        },
      },
    ],
    tool_choice: "auto",
    messages: [{ role: "user", content: "Check the delivery status for order ORD-4021." }],
  }),
});

if (!res.ok) {
  console.error(`HTTP ${res.status}: ${await res.text()}`);
  process.exit(1);
}

const data = await res.json();
const msg = data.choices?.[0]?.message;
console.log("tool_calls:", JSON.stringify(msg?.tool_calls ?? [], null, 2));
console.log("content:", msg?.content ?? null);
console.log("hostlinku:", data.hostlinku);
