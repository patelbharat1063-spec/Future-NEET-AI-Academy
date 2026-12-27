// Future NEET AI Academy — Cloudflare Workers AI gateway
const PRIMARY_MODEL = "@cf/zai-org/glm-4.7-flash";
const FALLBACK_MODEL = "@cf/meta/llama-3.3-70b-instruct-fp8-fast";
const ALLOWED_ORIGIN = "https://patelbharat1063-spec.github.io";

const cors = () => ({
  "Access-Control-Allow-Origin": ALLOWED_ORIGIN,
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Vary": "Origin"
});

function extractText(result) {
  if (typeof result === "string") return result.trim();
  if (!result || typeof result !== "object") return "";
  const candidates = [
    result.response,
    result.output_text,
    result.text,
    result.content,
    result.choices?.[0]?.message?.content,
    result.choices?.[0]?.text,
    result.result?.response,
    result.result?.output_text,
    result.result?.text,
    result.result?.choices?.[0]?.message?.content
  ];
  for (const value of candidates) {
    if (typeof value === "string" && value.trim()) return value.trim();
    if (Array.isArray(value)) {
      const joined = value.map(part => typeof part === "string" ? part : part?.text || "").join("").trim();
      if (joined) return joined;
    }
  }
  return "";
}

export default {
  async fetch(request, env) {
    const headers = cors();
    const json = (body, status = 200) => new Response(JSON.stringify(body), {
      status,
      headers: { ...headers, "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }
    });

    if (request.method === "OPTIONS") return new Response(null, { headers });
    const url = new URL(request.url);
    if (request.method === "GET" && url.pathname === "/health") {
      return json({ status: "online", worker: "future-neet-ai", aiBinding: !!env.AI, primaryModel: PRIMARY_MODEL, fallbackModel: FALLBACK_MODEL });
    }
    if (request.method !== "POST") return json({ error: "Use POST for chat or GET /health for connection check." }, 405);
    if (request.headers.get("Origin") !== ALLOWED_ORIGIN) return json({ error: "Origin not allowed." }, 403);
    if (!env.AI) return json({ error: "Workers AI binding is missing." }, 503);

    let body;
    try { body = await request.json(); } catch { return json({ error: "Invalid JSON." }, 400); }
    if (!Array.isArray(body.messages) || body.messages.length < 1 || body.messages.length > 12) {
      return json({ error: "Send between 1 and 12 chat messages." }, 400);
    }
    const messages = body.messages.map(m => ({
      role: ["system", "user", "assistant"].includes(m.role) ? m.role : "user",
      content: String(m.content || "").slice(0, 5000)
    }));
    if (messages.some(m => !m.content.trim())) return json({ error: "Empty message." }, 400);
    if (messages.reduce((n, m) => n + m.content.length, 0) > 16000) {
      return json({ error: "Conversation is too long. Start a new chat." }, 413);
    }

    const errors = [];
    for (const model of [PRIMARY_MODEL, FALLBACK_MODEL]) {
      try {
        const result = await env.AI.run(model, model === PRIMARY_MODEL ? { messages, max_tokens: 1600, temperature: 0.35, chat_template_kwargs: { enable_thinking: false, clear_thinking: true } } : { messages, max_tokens: 1600, temperature: 0.35 });
        const reply = extractText(result);
        if (reply) return json({ reply, model });
        errors.push(model + ": empty/unrecognised output " + JSON.stringify(result).slice(0, 300));
      } catch (error) {
        errors.push(model + ": " + String(error).slice(0, 300));
      }
    }
    return json({ error: "Both AI models failed to return readable text.", detail: errors.join(" | ") }, 502);
  }
};
