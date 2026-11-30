# ShelfSure (working name)

Pick the right everyday product in Finnish supermarkets — before you reach the shelf.
Real package photos (taken by hand in K-Citymarket and Prisma), the Finnish words printed on them,
an everyday pick and a budget pick per store chain, and "don't confuse with" lookalikes.

## Structure
- `index.html`, `style.css`, `app.js` — the app (no build step)
- `data.js` — the 19 curated product cards (edit this to change picks, prices, tips)
- `img/` — product photos
- `api/ask.js` — AI matching for free-text requests (only chooses from the curated cards)
- `api/log.js` — anonymous usage events into Supabase
- `supabase.sql` — creates the `events` table

## Environment variables (Vercel → Settings → Environment Variables)
- `GEMINI_API_KEY` (free, Google AI Studio) — or `ANTHROPIC_API_KEY`
- `SUPABASE_URL`, `SUPABASE_SERVICE_KEY`
The app works without them (keyword search, list saved on the phone); they add AI answers and real usage data.
