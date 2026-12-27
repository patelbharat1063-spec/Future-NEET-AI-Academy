// Future NEET AI Academy — Cloudflare Workers AI gateway
// Deploy with the AI binding in wrangler.toml. Never put provider secrets in the browser.
const cors = (origin, allowed) => ({
  "Access-Control-Allow-Origin": allowed === "*" ? "*" : (origin === allowed ? origin : allowed),
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Vary": "Origin"
});
export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const allowed = env.ALLOWED_ORIGIN || "*";
    const headers = cors(origin, allowed);
    if (request.method === "OPTIONS") return new Response(null, { headers });
    const json = (body, status = 200) => new Response(JSON.stringify(body), {
      status, headers: { ...headers, "Content-Type": "application/json; charset=utf-8" }
    });
    if (request.method !== "POST") return json({ error: "Use POST." }, 405);
    if (allowed !== "*" && origin !== allowed) return json({ error: "Origin not allowed." }, 403);
    if (!env.AI) return json({ error: "Cloudflare Workers AI binding is missing." }, 503);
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
    const total = messages.reduce((n, m) => n + m.content.length, 0);
    if (total > 16000) return json({ error: "Conversation is too long. Start a new chat." }, 413);
    try {
      const result = await env.AI.run("@cf/meta/llama-3.1-8b-instruct", {
        messages, max_tokens: 900, temperature: 0.35
      });
      const reply = result?.response || result?.choices?.[0]?.message?.content || "";
      if (!reply) return json({ error: "Model returned no response." }, 502);
      return json({ reply });
    } catch (error) {
      return json({ error: "AI generation failed. Free-tier capacity may be unavailable.", detail: String(error).slice(0, 300) }, 502);
    }
  }
};