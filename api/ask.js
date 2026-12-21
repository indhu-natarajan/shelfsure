// Vercel serverless function: matches a free-text request to the curated product cards.
// The AI may ONLY choose from the card ids it is given — it never invents products.
// Works with either GEMINI_API_KEY (free from Google AI Studio) or ANTHROPIC_API_KEY.
// If no key is set, it returns 204 and the app falls back to its built-in keyword search.

// Tries several Gemini models in turn, so a busy model (503) or a retired one (404) doesn't break the app.
const MODELS = (process.env.GEMINI_MODEL ? [process.env.GEMINI_MODEL] : [])
  .concat(["gemini-flash-lite-latest", "gemini-flash-latest", "gemini-2.5-flash-lite"]);   // lite first: fast enough for one sentence, answered when flash was busy

async function callGemini(prompt) {
  let lastErr;
  const started = Date.now();
  for (const model of MODELS) {
    if (Date.now() - started > 7000) break;   // keep the whole answer under ~8 s
    try {
      const r = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/models/" + model + ":generateContent",
        { method: "POST", signal: AbortSignal.timeout(5000), headers: { "Content-Type": "application/json", "x-goog-api-key": process.env.GEMINI_API_KEY },
          body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { responseMimeType: "application/json", temperature: 0.2 } }) });
      const j = await r.json();
      if (!r.ok) { lastErr = new Error(model + " " + r.status + ": " + (j?.error?.message || "error")); if (r.status === 400 || r.status === 403) throw lastErr; continue; }
      const text = j?.candidates?.[0]?.content?.parts?.[0]?.text || "";
      if (text) return { text, model };
    } catch (e) { lastErr = e; if (/ 40[03]:/.test(e.message)) throw e; }
  }
  throw lastErr || new Error("no model answered");
}

module.exports = async function handler(req, res) {
  // Health check: open /api/ask in a browser to see whether the AI is connected (never shows the key).
  if (req.method === "GET") {
    const out = { gemini_key_set: !!process.env.GEMINI_API_KEY, anthropic_key_set: !!process.env.ANTHROPIC_API_KEY,
      supabase_set: !!(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_KEY), model: process.env.GEMINI_MODEL || "gemini-flash-lite-latest" };
    if (process.env.GEMINI_API_KEY) {
      try { const g = await callGemini('Reply with JSON only: {"ok": true}'); out.test_reply = g.text.slice(0, 80); out.model_used = g.model; }
      catch (e) { out.error = String(e.message).slice(0, 300); }
    }
    return res.status(200).json(out);
  }
  if (req.method !== "POST") return res.status(405).end();
  const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});
  const query = String(body.query || "").slice(0, 200);
  const catalogue = Array.isArray(body.catalogue) ? body.catalogue.slice(0, 60) : [];
  if (!query || !catalogue.length) return res.status(400).json({ error: "missing query" });

  const ids = catalogue.map(c => c.id);
  const prompt =
`You help newcomers in Finland pick everyday products in Finnish supermarkets.
Here are the ONLY product cards that exist (id, name, Finnish name, aliases, summary):
${catalogue.map(c => `- ${c.id}: ${c.name} (${c.fi}). Aliases: ${(c.aliases || []).join(", ")}. Summary: ${c.summary || ""}`).join("\n")}

User request: "${query}"

Rules:
- Choose up to 3 card ids from the list above that best answer the request, best first. Never invent ids.
- If nothing fits, return an empty list and an empty reply.
- If the request names a use or a need (e.g. "cream for Indian sweets", "milk for chai"), write ONE short sentence (max 25 words) that answers it directly: the product type and the Finnish word to look for on the pack. Use only facts from the card summaries.
- If the request is just a product name (e.g. "milk", "laundry"), return an empty reply.
- Never say "open the card". No brands, no prices, no medical advice, no dashes.
Reply with JSON only: {"ids": ["..."], "reply": "..."}`;

  try {
    let text = "";
    if (process.env.GEMINI_API_KEY) {
      text = (await callGemini(prompt)).text;
    } else if (process.env.ANTHROPIC_API_KEY) {
      const r = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-api-key": process.env.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01" },
        body: JSON.stringify({ model: process.env.ANTHROPIC_MODEL || "claude-haiku-5-5", max_tokens: 200, messages: [{ role: "user", content: prompt }] })
      });
      const j = await r.json();
      text = j?.content?.[0]?.text || "";
    } else {
      return res.status(204).end();
    }
    const m = text.match(/\{[\s\S]*\}/);
    const out = m ? JSON.parse(m[0]) : {};
    const safeIds = (out.ids || []).filter(id => ids.includes(id)).slice(0, 3);
    return res.status(200).json({ ids: safeIds, reply: String(out.reply || "").slice(0, 300) });
  } catch (e) {
    console.error("ask failed:", e && e.message);
    return res.status(204).end();
  }
};
