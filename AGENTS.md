# AGENTS.md — LocalLift

## Project
SEO-first, config-driven websites for local MSMEs (cafes, gyms, restaurants, retail) in India.
Structure: `frontend/` (Next.js App Router UI, pages, SEO components), `backend/` (Zod config/loader, niche presets, theme-check, Turnstile + Upstash + Resend lead handler, unit tests), `clients/<slug>/` (client configs & assets).
Stack: Next.js App Router + `@opennextjs/cloudflare`, TypeScript strict, Tailwind CSS, Zod, `lucide-react`, Upstash Redis, Resend. No DB in Phase 1.

## Commands
- `CLIENT_SLUG=<slug> npm run dev` · `npm run check` (sync + typecheck + lint + unit + slop-lint) · `CLIENT_SLUG=<slug> npm run build`
- Always run `npm run check` before declaring a task done.

## Non-negotiables
1. Frontend UI lives in `frontend/`; backend logic, config schemas, and lead API handlers live in `backend/`.
2. Client data lives ONLY in `/clients/<slug>/`. Never hardcode NAP, hours, or prices in components.
3. Work on one client at a time; never edit another `/clients/<slug>/` folder; never import `/clients/*` dynamically.
4. NAP and JSON-LD come from config. Exactly ONE LocalBusiness JSON-LD block per page.
5. `contact.email` is server-only: never in DOM, `PublicSiteConfig`, client props, or JSON-LD.
6. Every page: one `<h1>`, unique title ≤60 chars, description ≤155, canonical via `generateMetadata`.
7. Static/ISR rendering by default. No client-only rendering for SEO text.
8. Images: `next/image` with width/height and alt; pre-optimized WebP/AVIF; hero ≤150 KB in `/clients/<slug>/public`.
9. Maps: lazy `<iframe>` only (`https://www.google.com/maps/embed...`); never the Maps JS API.
10. API routes: Zod strict, same-origin check, Turnstile, Upstash rate limit (no in-memory state), JSON content-type, 10 KB cap.
11. No `dangerouslySetInnerHTML` except in `JsonLd` (escape `<` to `\u003c`).
12. Never commit secrets or edit `.env*` except `.env.example`.

## UI rules (`docs/UI_REFERENCE.md` & `slop-lint`)
- Follow `docs/UI_REFERENCE.md`: no shopping cart, wishlist, account, or checkout UI; Home uses the updatable Gallery preview (`assets.gallery`).
- No emojis in UI (use SVG veg/non-veg dots). No card-in-card, no `shadow-xl`/`2xl`, no purple/indigo/cyan gradients.
- Colours via CSS variables from `config.theme`; contrast ≥ 4.5:1.
- Mobile-first; tap targets ≥ 44px; body text ≥ 16px.

## Code & workflow
- No `any`. Server Components by default; `"use client"` only for interactivity.
- Functions ≤ 40 lines, files preferably < 250 lines. Smallest diff possible; add tests for logic you change.
