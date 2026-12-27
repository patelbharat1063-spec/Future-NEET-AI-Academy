// Future NEET AI Academy — Cloudflare Workers AI gateway
const MODEL = "@cf/zai-org/glm-4.7-flash";
const ALLOWED_ORIGIN = "https://patelbharat1063-spec.github.io";
const cors = (origin) => ({
  "Access-Control-Allow-Origin": origin === ALLOWED_ORIGIN ? origin : ALLOWED_ORIGIN,
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Vary": "Origin"
});
export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const headers = cors(origin);
    const json = (body, status = 200) => new Response(JSON.stringify(body), {
      status, headers: { ...headers, "Content-Type": "application/json; charset=utf-8" }
    });
    if (request.method === "OPTIONS") return new Response(null, { headers });
    if (request.method !== "POST") return json({ error: "Use POST." }, 405);
    if (origin !== ALLOWED_ORIGIN) return json({ error: "Origin not allowed." }, 403);
    if (!env.AI) return json({ error: "Workers AI binding is missing." }, 503);
    let body;
    try { body = await request.json(); } catch { return json({ error: "Invalid JSON." }, 400); }
    if (!Array.isArray(body.messages) || body.messages.length < 1 || body.messages.length > 12) return json({ error: "Send between 1 and 12 chat messages." }, 400);
    const messages = body.messages.map(m => ({ role: ["system","user","assistant"].includes(m.role) ? m.role : "user", content: String(m.content || "").slice(0,5000) }));
    if (messages.some(m => !m.content.trim())) return json({ error: "Empty message." }, 400);
    if (messages.reduce((n,m)=>n+m.content.length,0)>16000) return json({ error: "Conversation is too long. Start a new chat." },413);
    try {
      const result = await env.AI.run(MODEL,{messages,max_tokens:1000,temperature:0.35});
      const reply=result?.response||result?.choices?.[0]?.message?.content||"";
      if(!reply)return json({error:"Model returned no response."},502);
      return json({reply});
    } catch(error) { return json({error:"AI generation failed. Free-tier capacity may be unavailable.",detail:String(error).slice(0,240)},502); }
  }
};