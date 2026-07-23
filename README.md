# Awaaz Delhi

An independent noticeboard for the Delhi student protests: verified updates, how to get
there, safety and rights. Built to be read on a phone, in a
hurry, on bad network.

Next.js 16 (App Router) · React 19 · Tailwind CSS 4 · TypeScript.

```bash
npm install
npm run dev      # http://localhost:3000
```

> **Note:** if hydration seems dead in `npm run dev` (buttons don't respond), check
> whether Next's HMR websocket is reachable. In sandboxed shells it can be blocked, which
> stops dev hydration. `npm run build && npm start` is unaffected.

## Pages

| Route       | What it's for                                                     |
| ----------- | ----------------------------------------------------------------- |
| `/`         | Hero, live status card, feed teaser, demands, helplines           |
| `/updates`  | Full feed with trust/topic filters, auto-refreshing every minute  |
| `/reach`    | Assembly points, nearest metro + gate + walking time, day-of tips |
| `/advisory` | Do / know / don't, plus what to do if you're stopped              |
| `/demands`  | What is being asked for, in plain language                        |
| `/help`     | Tappable helplines, heat first-aid                                |
| `/method`   | Verification rules, label definitions, how to submit              |

## The trust model

This is the point of the site, so it's enforced in code rather than left to editorial
habit. Every update carries a `confidence`:

| Label        | Bar                                                            |
| ------------ | -------------------------------------------------------------- |
| `verified`   | 2+ independent credible sources, **or** a first-party document |
| `developing` | 1 credible source, still firming up                            |
| `unverified` | circulating widely, we could not confirm it                    |
| `false`      | checked and debunked                                           |

The ingest endpoint rejects any item claiming `verified` with an empty `sources` array
(`422`). Two outlets running the same agency copy is one source, not two — that judgement
lives in the scraper.

## Wiring up the scraper

The scraper is a separate project. It talks to exactly one endpoint.

**Contract:** it sends its _complete current list_, and the store is replaced wholesale.
Dedupe, ranking, and source-counting stay in the scraper, next to the raw data — the site
just renders what it's given.

```bash
curl -X POST http://localhost:3000/api/updates \
  -H "authorization: Bearer $INGEST_TOKEN" \
  -H "content-type: application/json" \
  -d '{
    "updates": [{
      "id": "stable-id-from-scraper",
      "headline": "...",
      "summary": "1-3 plain sentences",
      "category": "protest|police|official|legal|logistics|media",
      "confidence": "verified|developing|unverified|false",
      "occurredAt": "2026-07-23T09:15:00+05:30",
      "location": "Jantar Mantar",
      "pinned": false,
      "scrapedFrom": "source-adapter-name",
      "sources": [
        { "name": "The Hindu", "url": "https://...",
          "publishedAt": "2026-07-23T09:40:00+05:30", "official": false }
      ]
    }]
  }'
```

Responses: `200 {ok, count}` · `401` bad token · `422 {errors[]}` with a per-field message
· `503` if `INGEST_TOKEN` is unset (fail closed — an unset token never means "open").

`GET /api/updates` is the public read used by the live feed, returning
`{updates, seed, updatedAt}`.

### Storage — MongoDB

Updates live in a MongoDB collection (`updates`). Set `MONGODB_URI` (Atlas or a local
mongod) and optionally `MONGODB_DB` (defaults to `awaaz`) — see `.env.example`.

Everything reads and writes through `src/lib/source.ts`; `src/lib/mongo.ts` owns the
connection. Nothing else in the app touches storage, so swapping databases again means
editing those two files and nothing more.

Notes on the design:

- **The client is cached across dev hot-reloads** (on `globalThis`) so reloads don't leak
  connection pools. Connection is lazy — a missing `MONGODB_URI` fails on first request
  with a clear message, not at boot.
- **Reads degrade, writes don't.** If the DB is unreachable, `getUpdates` falls back to the
  seed placeholders (banner on) and logs loudly, so a DB blip shows sample data rather than
  500ing a noticeboard people rely on. `POST /api/updates` does **not** swallow the error —
  a failed write returns 500 so the scraper knows it didn't land.
- **`replaceUpdates` is a transactional swap** on Atlas / replica sets, so a reader never
  sees a half-written feed. On a standalone mongod (no transactions) it falls back to a
  plain delete-then-insert with a sub-second empty window — fine for a single writer.
- A unique index on `id` makes the full-replace identity guarantee real; a batch with a
  duplicate `id` is rejected rather than silently merged.

## Seed data

`src/lib/data/seed.ts` holds placeholder updates so the UI renders before the scraper
exists. **None of it is reporting.** While the store is empty, an amber "Sample data"
banner shows site-wide; it disappears the moment real items land. Empty the `updates`
collection to get back to seed state.

The non-update content in that file — protest sites, advisories, helplines, demands — is
hand-maintained and stays there. Only `updates` come from the scraper.

## Config

```
MONGODB_URI           required — where updates are stored (Atlas or mongod)
MONGODB_DB            database name (default: awaaz)
INGEST_TOKEN          required for POST /api/updates
NEXT_PUBLIC_SITE_URL  absolute URLs in sitemap.xml
```

Copy `.env.example` to `.env.local`.

## Design notes

- **Theme** is class-driven (`.dark` on `<html>`), set pre-paint by an inline script in
  the root layout so returning dark-mode visitors never see a cream flash.
- **`.panel-ink`** (in `globals.css`) is the dark poster panel. It stays dark in both
  themes by re-pointing `--bg` / `--fg` locally, so every `text-bg` / `border-bg/20`
  inside keeps working. Amber on cream fails contrast, which is why it doesn't invert.
- **Timestamps** render absolute during SSR and switch to relative after hydration, via
  `useNow()` (`src/lib/useNow.ts`) — a shared `useSyncExternalStore` clock whose server
  snapshot is `null`. One timer for the whole page, and no hydration mismatch.
- Every route is `force-dynamic`. Stale protest information is worse than none.

## Not done yet

- Submission form on `/method#submit` — needs a decision on how the team wants tips.
- Corrections log. The rules promise visible corrections; there's no UI for them.
- The "Right now" status card on the home page is hardcoded copy, not data.
