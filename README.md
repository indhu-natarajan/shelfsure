# PickRight (formerly ShelfSure)

**Shop like you've lived here for years.**
PickRight helps newcomers in Finland pick the right everyday product in a Finnish supermarket. It shows the real package, the Finnish words printed on it, and which one to take, at both S Group and K Group stores.

Live app: **https://shelfsure-six.vercel.app** (works best on a phone; can be added to the home screen)

---

## The problem

Finnish labels and dozens of lookalike packages make simple shopping hard when you are new here. In interviews with newcomers (1.5 to 6 years in Finland), every one of them had bought the wrong product at least once: fat-free milk that burns when boiled for chai, whipping cream instead of cooking cream, fabric softener instead of detergent. Most survived the first weeks thanks to a friend who walked them through the store.

Existing tools don't close the gap:
- **Translators** give you the word, not the package. On the shelf, the word on the pack often doesn't match.
- **ChatGPT / Gemini** guess what is on a Finnish shelf and sometimes invent products. Getting a sure answer takes several back-and-forth messages and photos.
- **Store apps** (K-Ruoka, S-kaupat) show long half-Finnish result lists. A search for "cream" returns 40+ items.

PickRight is the friend's walkthrough, in your pocket.

## Who it is for

One user: a newcomer in their first months in Finland who shops at Prisma, S-market, Alepa, K-Market or K-Citymarket and does not read Finnish yet.

One journey: *"I need X" → see the right package → find it on the shelf → buy the right one.*

## What it does

| Feature | What the user gets |
|---|---|
| **Search in plain English** | Type "cooking cream", "milk for chai" or "laundry". Results update as you type. |
| **AI helper (grounded)** | Understands free-text requests ("cream for curry") and points to the right card. It can only choose from our checked cards, never invent a product. |
| **Product cards** | Real photos taken in the stores, the Finnish words to look for, and a short "which one and why". |
| **Picks for both chains** | Everyday pick, budget pick and good alternatives, separately for S Group and K Group, with the price and the date we checked it. |
| **Don't confuse with** | Photos of the lookalikes sitting next to it (e.g. whipping cream next to cooking cream, fabric softener next to detergent). |
| **Shopping-list planner** | Paste a whole list. See the package for every item we cover, and a clear "not covered yet" for the rest. |
| **My list** | Save picks, then mark *Found it* / *Couldn't find* / *Bought the wrong one* in the store. |
| **One-tap "Found it"** | A bar on every card, plus a gentle "Did you find it?" when you come back to the app. |
| **Share a card** | Send a card to a friend who just moved here (WhatsApp / native share). |
| **Installable** | Add to home screen: opens full-screen with its own icon, like an app. |

Covered today: 21 everyday basics: milk, yogurt, quark, cooking/whipping/sour cream, cottage cheese, butter, eggs, oats, flour, bread, oil, laundry liquid, washing powder, colour catchers, stain remover, dish liquid, dishwasher tablets, rinse aid, drain cleaner. About 175 photos, all taken by hand at Prisma (29 Nov 2026) and K-Citymarket (28 Nov 2026).

## How it works

```
Phone browser
   │  index.html + app.js + data.js  (static, no build step)
   │
   ├── local search  ── aliases, whole-word matching, typo-tolerant prefix
   │
   ├── /api/ask  (Vercel function) ── Gemini (fallback across models, optional Claude)
   │        prompt includes ONLY the card catalogue → returns card ids + one sentence
   │        ids are filtered against the catalogue → the AI cannot add products
   │
   └── /api/log  (Vercel function) ── Supabase `events` table
            anonymous events: search, open_card, add_to_list, shelf_result, plan, share
```

- **Content** lives in `data.js`: one object per product card (Finnish words, picks per chain, lookalikes, tips). Every product, word and price comes from a photo.
- **No accounts, no personal data.** A random session id groups anonymous events. The list is stored on the phone (localStorage).
- **Usage data answers the product questions:** what people search for that we don't cover (`search`, `plan.missing`), which cards work in the store (`shelf_result`), whether people share (`share_card`).

## Tech

- Vanilla HTML / CSS / JavaScript, hash routing, mobile-first, PWA manifest
- Vercel (static hosting + 2 serverless functions in `/api`)
- Google Gemini API (`gemini-flash-latest` with fallbacks) for the AI helper
- Supabase (Postgres + REST) for anonymous usage events
- Built with Claude as a pair-builder

## Project structure

```
index.html        app shell (top bar, view, bottom tabs)
style.css         design system (phone-width layout, cards, sheets)
app.js            views: onboarding, search, card, list, planner, info
data.js           21 curated product cards
img/              product photos (480×640)
api/ask.js        grounded AI matching
api/log.js        anonymous events → Supabase
supabase.sql      events table + views
manifest.json     installable app
```

## Run it yourself

1. Fork and import into Vercel (no build settings needed).
2. Run `supabase.sql` in your Supabase project.
3. Add environment variables in Vercel → Settings → Environment Variables:
   - `GEMINI_API_KEY` (free from Google AI Studio), or `ANTHROPIC_API_KEY`
   - `SUPABASE_URL`, `SUPABASE_SERVICE_KEY`
4. Redeploy. The app also works without these: keyword search and the list still work. The keys add AI answers and usage data.

## What's next

- More categories, starting with what users asked for and we don't cover (from `plan.missing` and searches)
- Re-checking prices monthly, using "Couldn't find" taps as the signal for which cards are out of date
- Lidl and Tokmanni
- Finnish-language learning moments: one word per trip

Made by a newcomer, for newcomers. Feedback: schedules.fin@gmail.com
