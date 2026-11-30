// Vercel serverless function: matches a free-text request to the curated product cards.
// The AI may ONLY choose from the card ids it is given — it never invents products.
// Works with either GEMINI_API_KEY (free from Google AI Studio) or ANTHROPIC_API_KEY.
// If no key is set, it returns 204 and the app falls back to its built-in keyword search.

module.exports = async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();
  const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});
  const query = String(body.query || "").slice(0, 200);
  const catalogue = Array.isArray(body.catalogue) ? body.catalogue.slice(0, 60) : [];
  if (!query || !catalogue.length) return res.status(400).json({ error: "missing query" });

  const ids = catalogue.map(c => c.id);
  const prompt =
`You help newcomers in Finland pick everyday products in Finnish supermarkets.
Here are the ONLY product cards that exist (id, name, Finnish name, aliases):
${catalogue.map(c => `- ${c.id}: ${c.name} (${c.fi}) — ${(c.aliases || []).join(", ")}`).join("\n")}

User request: "${query}"

Rules:
- Choose up to 3 card ids from the list above that best answer the request, best first. Never invent ids.
- If nothing fits, return an empty list.
- Write ONE short, friendly sentence (max 25 words) in plain English telling them which card to open and why. Do not mention brands or prices. Do not give medical advice.
Reply with JSON only: {"ids": ["..."], "reply": "..."}`;

  try {
    let text = "";
    if (process.env.GEMINI_API_KEY) {
      const r = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/models/" + (process.env.GEMINI_MODEL || "gemini-flash-latest") + ":generateContent?key=" + process.env.GEMINI_API_KEY,
        { method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { responseMimeType: "application/json", temperature: 0.2 } }) });
      const j = await r.json();
      text = j?.candidates?.[0]?.content?.parts?.[0]?.text || "";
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
    return res.status(204).end();
  }
};
