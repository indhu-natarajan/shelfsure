// Vercel serverless function: anonymous usage funnel for the deck (GTM / AARRR).
// Reads the Supabase "events" table with the server key and returns COUNTS only (no free-text feedback).
// Optional: ?since=2026-12-01T16:30:00Z to count only events after a time.
module.exports = async function handler(req, res) {
  const url = process.env.SUPABASE_URL, key = process.env.SUPABASE_SERVICE_KEY;
  if (!url || !key) return res.status(200).json({ error: "Supabase not configured" });
  const since = String((req.query && req.query.since) || "2026-11-30T00:00:00Z").replace(/[^0-9TZ:.\-+]/g, "");
  const headers = Object.assign({ apikey: key }, key.startsWith("sb_") ? {} : { Authorization: "Bearer " + key });
  let rows = [];
  try {
    const r = await fetch(url.replace(/\/$/, "") + "/rest/v1/events?select=created_at,type,session,data&created_at=gte." + encodeURIComponent(since) + "&order=created_at.asc&limit=20000", { headers });
    rows = await r.json();
    if (!Array.isArray(rows)) return res.status(200).json({ error: "query failed", detail: rows });
  } catch (e) { return res.status(200).json({ error: String(e) }); }

  const internal = new Set(rows.filter(e => e.type === "internal").map(e => e.session));
  rows = rows.filter(e => !internal.has(e.session));
  const by = {}; rows.forEach(e => { (by[e.type] = by[e.type] || new Set()).add(e.session); });
  const n = t => (by[t] ? by[t].size : 0);
  const sessions = new Set(rows.map(e => e.session));
  const days = {}; rows.forEach(e => { (days[e.session] = days[e.session] || new Set()).add(String(e.created_at).slice(0, 10)); });
  const returning = Object.values(days).filter(s => s.size > 1).length;
  const saved = new Set([...(by.add_to_list || []), ...(by.plan_add_all || [])]);
  const count = (arr, f) => { const m = {}; arr.forEach(x => { const k = f(x); if (k) m[k] = (m[k] || 0) + 1; }); return Object.entries(m).sort((a, b) => b[1] - a[1]).slice(0, 15); };
  const searches = rows.filter(e => e.type === "search");
  const shelf = rows.filter(e => e.type === "shelf_result" && e.data && e.data.result);
  res.setHeader("Cache-Control", "no-store");
  return res.status(200).json({
    since, excluded_internal_sessions: internal.size,
    funnel: {
      visitors: sessions.size,
      finished_intro: n("onboarding_done"),
      searched_or_planned: new Set([...(by.search || []), ...(by.plan || [])]).size,
      opened_a_card: n("open_card"),
      saved_to_list: saved.size,
      used_shopping_list_planner: n("plan"),
      tapped_found_it_or_not: n("shelf_result"),
      shared_a_card: n("share_card"),
      came_from_a_shared_link: rows.filter(e => e.type === "first_visit" && e.data && /s=share/.test(e.data.qs || "")).length,
      returned_another_day: returning,
      sent_feedback: n("feedback")
    },
    shelf_results: count(shelf, e => e.data.result),
    top_searches: count(searches, e => String(e.data.q || "").toLowerCase().trim()),
    searches_with_no_card: count(searches.filter(e => !(e.data.local_hits || []).length), e => String(e.data.q || "").toLowerCase().trim()),
    list_items_not_covered: count(rows.filter(e => e.type === "plan").flatMap(e => (e.data.missing || []).map(m => ({ m }))), x => String(x.m).toLowerCase().trim()),
    cards_opened: count(rows.filter(e => e.type === "open_card"), e => e.data.id)
  });
};
