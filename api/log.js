// Vercel serverless function: stores anonymous usage events in Supabase (table "events").
// Events: first_visit, choose_chain, search, ai_answer, open_card, add_to_list, shelf_result, feedback.
// No personal data is collected — only a random session id.
// Needs env vars SUPABASE_URL and SUPABASE_SERVICE_KEY. Without them it silently does nothing.

module.exports = async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();
  const url = process.env.SUPABASE_URL, key = process.env.SUPABASE_SERVICE_KEY;
  if (!url || !key) return res.status(204).end();
  let body = req.body;
  try { if (typeof body === "string") body = JSON.parse(body); } catch (e) { body = {}; }
  body = body || {};
  const row = {
    type: String(body.type || "").slice(0, 40),
    session: String(body.session || "").slice(0, 20),
    chain: body.chain === "K" || body.chain === "S" ? body.chain : null,
    data: body.data && typeof body.data === "object" ? body.data : {}
  };
  if (!row.type) return res.status(400).end();
  try {
    await fetch(url.replace(/\/$/, "") + "/rest/v1/events", {
      method: "POST",
      headers: Object.assign(
        { "Content-Type": "application/json", apikey: key, Prefer: "return=minimal" },
        // new-style keys (sb_secret_…) go only in the apikey header; legacy JWT keys also need Authorization
        key.startsWith("sb_") ? {} : { Authorization: "Bearer " + key }
      ),
      body: JSON.stringify(row)
    });
  } catch (e) {}
  return res.status(204).end();
};
