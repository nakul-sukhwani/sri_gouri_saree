# LocalLift — Master Specification v1.2 (PRD, TRD, Design System, Build Order, Agent Rules, Security)
**Version:** 1.2 (D5 resolved & schema patched) · **Date:** 2026-12-11 · **Owner:** Nakul · **Status:** Template build may start now. Pilot and sales are gated by the validation gate (§1.8).
**Editing:** fill every `{{placeholder}}`. IDs (F, US, R, D) are stable; cite them in tasks, tests and agent prompts. A change log is in Appendix A.

---

## 1. PRD — Product Requirements & Strategy

### 1.1 Summary & Positioning
* **Problem (hypothesis, validate in §1.8):** Local cafes, gyms, restaurants and retail MSMEs are hard to find on Google "near me" searches, have poor or no websites, and lose high-intent enquiries.
* **Solution:** Fast, mobile-first, SEO-engineered websites built from one reusable template plus a per-niche preset, plus the local-SEO setup around it (§1.7).
* **USP:** Technical and local SEO done by default: strict JSON-LD, Google Business Profile alignment, guarded local pages, Core Web Vitals pass.
* **Positioning:** *For* {{cafes, gyms, restaurants, shops}} *who* {{lose customers who cannot find them online}}, LocalLift *is* {{an SEO-first website service}} *that* {{brings calls and walk-ins}}. *Unlike* {{DIY builders and generic agencies}}, *we* {{set up schema, GBP and local pages by default}}. *Not for:* {{large e-commerce, app development}}.
* **Honest Promise Rule:** Never promise "rank #1" or "100% indexed". Google decides indexing and ranking. Promise what you control: Lighthouse Perf ≥ 90 and SEO = 100, every page submitted in the sitemap, valid schema, GBP aligned, monthly report of calls, direction requests and Search Console data.

### 1.2 Personas
| Persona | When I… | I want… | So that… |
|---|---|---|---|
| Owner (buyer) | my phone is not ringing | to show up on "near me" searches | I get more customers |
| Visitor (mobile, local) | I am outside looking for a place | hours, location, prices in 2 taps | I decide fast |
| Operator (you/team) | a client signs | to launch from config in ≤ 3 days | I scale without rework |

### 1.3 Goals, Non-Goals & Targets
* **MVP goals:** ship template in ≤ 3 weeks; launch 1 pilot client; sign first 3 paying clients within 60 days of pilot launch.
* **Non-goals (v1):** online payments, full food ordering, billing/inventory apps, native apps, multi-language (Hindi later).

| Metric | Target | Measured with |
|---|---|---|
| Lighthouse mobile Perf / SEO / A11y / Best Practices | ≥ 90 / 100 / ≥ 95 / ≥ 95 | Lighthouse CI |
| Core Web Vitals (LCP / INP / CLS, field data) | < 2.5 s / < 200 ms / < 0.1 | Search Console CWV report (needs traffic) |
| Time to launch a new client | ≤ 3 days after content received | Your tracker |
| Pages indexed | ≥ 90% of submitted pages within 30 days; investigate every exception | Search Console |
| Client outcomes (90 days) | Set after baseline: calls, WhatsApp clicks, direction requests, GBP views | Analytics events + GBP Insights |

### 1.4 Niche Presets (Editable)
| | Cafe | Restaurant | Gym | Retail / Clothing |
|---|---|---|---|---|
| **Schema type** | `CafeOrCoffeeShop` | `Restaurant` | `HealthClub` | `ClothingStore` / `Store` |
| **Core pages** | Home, Menu, Gallery, Offers, About, Contact | Home, Menu, Gallery, Reserve/Order, About, Contact | Home, Programs, Trainers, Plans, Timetable, Contact | Home, Collections, Offers, Gallery, About, Contact |
| **Primary CTA** | Call · Directions · WhatsApp | Call · Reserve · Zomato/Swiggy | Book Free Trial · WhatsApp | Call · WhatsApp Catalogue · Directions |
| **Local pages** | "cafe near {{landmark}}" | "{{cuisine}} restaurant near {{landmark}}" | "gym near {{landmark}}" | "{{product}} shop near {{landmark}}" |
| **Niche data in config** | menu, cuisine, amenities | menu, cuisine, delivery links | plans, trainers, timetable, facilities | categories, collections, catalogue link |
| **Phase 2 add-on** | Table booking, loyalty QR | Online reservations | Class booking, reminders | WhatsApp catalogue, billing tool |

*To add a niche: copy `src/niches/cafe.ts`, add a branch to the config union (§2.3), register it. Change nothing else.*

### 1.5 Functional Requirements & User Stories
| ID | Requirement | Done when (testable) | Pri |
|---|---|---|---|
| F1 | Config-driven site: `site.config.ts` validated by Zod drives pages, metadata and schema | Invalid config fails the build with a clear message | P0 |
| F2 | Niche preset system (sections, schema type, copy templates) | New niche = new preset file only | P0 |
| F3 | Core pages: Home, About, Services/Menu/Plans, Gallery, Offers, Contact, custom 404 | All render from config, no hardcoded client data | P0 |
| F4 | Mobile sticky bar: Call (`tel:`), WhatsApp (`wa.me` prefilled), Directions | Works on a real phone; tap targets ≥ 44 px | P0 |
| F5 | Lead form → email to owner + WhatsApp deep-link; honeypot, Turnstile, rate limit | Test lead reaches inbox in < 1 min; bot script blocked | P0 |
| F6 | `sitemap.xml`, `robots.txt`, canonical URLs, OG images | Sitemap lists every indexable route | P0 |
| F7 | JSON-LD per page: one LocalBusiness subtype (name, url, image, telephone, address, geo, hours, priceRange, sameAs, `hasMap`), `BreadcrumbList`, `hasMenu`/`servesCuisine` where relevant | Passes Rich Results Test and `schema.test.ts` | P0 |
| F8 | Locality landing pages with mandatory unique MDX copy, **doorway-page guard** (§1.7) | CI fails on thin or near-duplicate pages | P1 (Post-Pilot) |
| F9 | Image pipeline (`next/image`, AVIF/WebP, hero ≤ 150 KB), self-hosted fonts | Budget in §2.4 passes | P0 |
| F10 | Analytics with event tracking (§1.9) + Search Console + Bing Webmaster | Events visible in dashboard | P0 |
| F11 | Privacy policy + form consent checkbox | Live and linked in footer and form | P0 |
| F12 | Non-production hosts send `noindex` | Preview URLs return `X-Robots-Tag: noindex` | P0 |
| F13 | Canonical host policy (one of www/non-www, trailing-slash rule, 301s) | Redirect test passes | P0 |
| F14 | Blog/updates (MDX) | — | P1 |
| F15 | Owner admin panel (Phase 2 DB + auth) | — | P1 |
| F16 | Review-request QR + short link; GBP reviews shown as visible content | — | P1 |
| F17 | Booking/order links or integration | — | P1 |
| F18 | Auto monthly SEO report (Search Console API) | — | P2 |
| F19 | Multi-tenant SaaS dashboard | — | P2 |

| ID | User story | Acceptance |
|---|---|---|
| US1 | As a visitor I can call or WhatsApp in one tap | Links work; sticky bar visible on mobile |
| US2 | As a visitor I can see location, hours and directions | Map, address, hours on Contact; directions link opens Maps |
| US3 | As a visitor I can send an enquiry | Valid form reaches owner; invalid input rejected |
| US4 | As an owner I am told about every lead | Email delivered; failure shows visitor a WhatsApp fallback and alerts you |
| US5 | As Google I can crawl and understand the site | Sitemap, canonical, valid schema |
| US6 | As an operator I can launch a client from config | Valid config builds; invalid fails clearly |
| US7 | As an owner I can see results | Events + Search Console + GBP connected |

### 1.6 Contact & Location (mandatory on every site)
Shown in the header/footer, on the Contact page, in the sticky bar and in schema.

| Field | Rule |
|---|---|
| Business name | Exactly as on Google Business Profile |
| Phone | `tel:+91XXXXXXXXXX`, clickable (10 digits after `+91` covers mobiles and STD+landline numbers without spaces/leading `0`) |
| WhatsApp | `https://wa.me/91XXXXXXXXXX?text=<prefilled>` |
| Email | **Server-only** (`contact.email`): used by `/api/lead`, never in DOM or JSON-LD. If the owner insists on a public address, use optional `publicEmail` (obfuscated, still not in JSON-LD) |
| Address | Street, locality, city, state, 6-digit PIN |
| Geo | Latitude + longitude (schema `geo`) |
| Map | Lazy iframe + "Get directions" link |
| Hours | Per day, plus `specialHours` for holidays; mirrored in schema |
| Social | Instagram, Facebook, YouTube, Zomato/Swiggy/Justdial as relevant (`sameAs`) |
| Landmark/parking | One line for "near me" relevance |

**NAP rule:** Name, Address and Phone must be character-identical on the site, schema, Google Business Profile and every directory.

### 1.7 Local SEO Operations (part of the service, not just code)
* **Google Business Profile:** claim and verify (verification can take days, start it in week 1 of onboarding); correct primary and secondary categories; services/products; attributes; hours and special hours; at least 10 real photos; description; weekly or monthly posts; link to the site with UTM (`?utm_source=gbp&utm_medium=organic`).
* **Citations:** Bing Places, Apple Business Connect, Justdial, Sulekha, Facebook page; Zomato/Swiggy for food; relevant trade directories for retail. NAP identical everywhere.
* **Reviews:** QR code and short link to the Google review form; reply to every review. Never offer incentives for reviews and never filter who is asked ("review gating"); Google's policies prohibit both.
* **Keyword research per client:** seed from Google autocomplete, competitor titles, GBP search queries; after launch, from Search Console queries. Store in `clients/<slug>/keywords.md`.
* **Locality pages (doorway-page guard, post-pilot):** near-duplicate pages that only swap a place name can be treated as spam. Rules: only neighbourhoods the business really serves; at most 5 at launch; each page ≥ 250 unique words with useful local content (how to reach from there, landmarks, parking, relevant offer); CI fails on word count below 250 or high overlap with another page (e.g. > 60% shared 5-word sequences). Thin pages are `noindex` until fixed.
* **Content cadence:** 1 genuine local update per month (event, offer, festival menu, class change).

### 1.8 Business Model & Validation Gate
* **Validation gate:** interview 5 local owners before selling beyond the pilot; continue only if ≥ 3 of 5 say they would pay. Record answers in a table: business, current website, what they pay now, biggest pain (quote), would pay (₹).
* **Pricing hypotheses (validate):** Starter ₹8–12K + ₹1.5K/mo · Growth ₹15–20K + ₹3K/mo · Pro ₹25K+ + ₹5K/mo. Pilot: free or ₹2–3K in exchange for a written testimonial and before/after numbers.
* **Unit economics (fill per client):** revenue (build + monthly) {{}} · domain {{}} · hosting plan (~$5/mo Cloudflare Workers Paid shared across clients) · email/analytics tools {{}} · your hours × value {{}} · margin {{}} · break-even clients {{}}.
* **Hosting terms (D5 resolved):** Vercel Hobby strictly forbids commercial/client sites, and Vercel Pro ($20/mo/seat) squeezes ₹1.5K/mo Starter margins. **Cloudflare Workers Paid ($5/mo base, 10M requests/mo, 30M CPU ms/mo, $0 egress)** allows commercial client work on one account across many low-traffic local sites.

### 1.9 Analytics Plan
Tool: Umami (cloud or self-hosted) for privacy-friendly pageviews **and custom events**; plus Search Console and Bing Webmaster. Ad-blockers can block third-party analytics scripts, so proxy Umami through a first-party path (e.g. rewrite `/u/script.js`) where feasible and cross-check with Search Console, server-side `/api/lead` logs, and GBP Insights.

| Event | Trigger | Why |
|---|---|---|
| `click_call` | `tel:` link | Calls driven |
| `click_whatsapp` | `wa.me` link | Chats driven |
| `click_directions` | Maps link | Walk-in intent |
| `submit_lead` | form success | Leads |
| `view_menu` / `view_plans` | page view | Interest |

Microsoft Clarity sets cookies and records sessions: **off by default**, enable only with a consent banner and with input masking.

### 1.10 Client Intake (collect before building)
Business name, niche, locality, address + Maps link, phone, WhatsApp, notification email, hours + holiday hours, logo, brand colours, **at least 10 original landscape photos** (exterior, interior, food/equipment/products, team), menu/price list/plans, three-line USP / About story, 2–3 competitors, social links, domain (client must own it), GBP manager access, testimonials, GST/FSSAI if they want it shown, consent for you to publish their photos. *No photos? Run a phone-photo session with a shot list before build; do not use stock images.*

### 1.11 Risk Register
| ID | Risk | L | I | Mitigation |
|---|---|---|---|---|
| R1 | Slow SEO results disappoint client | H | H | Report leading indicators; no-guarantee clause in contract |
| R2 | Client delays content/photos | H | M | Intake checklist, deadline, photo session |
| R3 | Locality pages judged doorway/thin | M | H | Guard in §1.7, max 5 pages (post-pilot) |
| R4 | One template change breaks many clients | M | H | CI builds every client; canary deploy (§2.2) |
| R5 | Lead emails land in spam or fail silently | M | H | SPF/DKIM/DMARC, fallback, CC ops mailbox, monthly test lead |
| R6 | Hosting terms or cost surprise | L | M | Resolved in D5: Cloudflare Workers Paid ($5/mo, $0 egress) |
| R7 | Low demand | M | H | Validation gate |
| R8 | Leaked key / hijacked account | L | H | §6 controls |

---

## 2. Architecture & TRD

### 2.1 Tech Stack
| Layer | Choice | Reason |
|---|---|---|
| Framework | Next.js (App Router) + TypeScript strict | SSG/ISR for crawlers, Metadata API, one codebase |
| Styling | Tailwind CSS + CSS variables | Small bundle, per-client theming |
| Content | `site.config.ts` + MDX in Git (Phase 1) | No database to run or secure |
| Validation | Zod | One source of truth for config and API input |
| Lead delivery | `/api/lead` + Resend | Transactional email; needs verified sending domain |
| Spam/abuse | Honeypot + Cloudflare Turnstile + Upstash Redis rate limit | Serverless-safe (no in-memory state) |
| Maps | Embedded map iframe (lazy) from `https://www.google.com/maps/embed...` | No Maps JS billing surprises |
| Analytics | Umami + Search Console + Bing Webmaster | Events without cookies |
| Quality | Vitest, Playwright, Lighthouse CI, Sentry | Automated gates |
| Hosting | **Decision D5 (RESOLVED):** Cloudflare Workers Paid ($5/mo base, $0 egress) via `@opennextjs/cloudflare` | Allows commercial client sites, keeps `/api/lead`, Middleware headers (`noindex`/301s), and ISR in one repo at minimal per-client cost |
| Images | Pre-optimized WebP/AVIF (`images: { unoptimized: true }`) at MVP; optional Cloudflare Images binding (`IMAGES` in `wrangler.jsonc`) later | Zero extra image transformation cost at MVP; keeps hero ≤ 150 KB |
| Phase 2 | PostgreSQL (Neon/Supabase) + Auth.js/Supabase Auth | Only when clients need an admin panel |

### 2.2 Multi-Client Strategy & Repo Layout
One template repo with per-client folders (`/clients/<slug>/`) selected at build time by `CLIENT_SLUG`. Each client still gets its own isolated Cloudflare Worker deployment (`wrangler.<slug>.jsonc` or dynamic `wrangler` env). Template and SEO upgrades reach every client from one codebase.

**Trade-offs and controls:**
| Concern | Control |
|---|---|
| A template change can break every client | CI builds and Lighthouse-checks clients on every PR; release by tag; deploy to one canary client first |
| All client data sits in one repo | Private repo, only trusted collaborators; never put secrets in `/clients` |
| Asset & bundle leakage across clients | `scripts/sync-client.mjs` wipes gitignored root `/public`, copies `/clients/<slug>/public/*` into `/public`, and updates a static generated alias/entry so Webpack/Turbopack never bundles all `/clients/*` folders via dynamic `import()` |
| Rebuild only what changed | CI matrix / path filter compares changed paths against `CLIENT_SLUG` |
| Client leaves or wants their code | `scripts/export-client.sh <slug>` produces a standalone repo with `/clients/<slug>/public` moved to `/public` |

```text
/clients
  /<client-slug>        # site.config.ts, /content (MDX), /public (assets), keywords.md
  /demo-cafe            # fixture client used by tests and demos
/public                 # gitignored; populated per build by scripts/sync-client.mjs
/src
  /app                  # routes (page.tsx, contact/, [locality]/, api/lead/)
  /components           # ui/ + sections/ (Hero, Menu, Plans, ContactBlock, StickyBar)
  /config               # site.schema.ts, loader.ts (reads generated active-client entry), theme-check.ts
  /niches               # cafe.ts, restaurant.ts, gym.ts, retail.ts
  /lib                  # seo.ts, jsonld.ts, rate-limit.ts, contrast.ts
/scripts                # sync-client.mjs, slop-lint.mjs, export-client.sh
/tests                  # unit (schema, seo, locality) + e2e (Playwright)
AGENTS.md  CLAUDE.md  .env.example  wrangler.jsonc  .github/workflows/ci.yml  lighthouserc.json
```

### 2.3 Config Schema (`src/config/site.schema.ts`)
The build **must fail** if `SiteConfig.parse()` fails. Canonical implementation lives in [site.schema.ts](file:///home/nakul/Documents/Project_Idea/src/config/site.schema.ts).

Changes from v1.1 → v1.2:
* Added `assets.gallery` (`GalleryImage[]`: `{ src, alt, caption? }`), `about` (`headline`, `story`, `highlights`), and `testimonials` (`author`, `text`, `source`) so Core pages (F3) and Intake (§1.10) have typed config homes.
* Added `.min(1)` on `hours` and `hours[].days` so empty opening-hours arrays fail the build instead of producing broken JSON-LD.
* Added `.refine()` on `location.mapsEmbedUrl` requiring `https://www.google.com/maps/embed` so clients cannot break the iframe or CSP with shortlinks or raw HTML.
* **`theme-check.ts` (called by the loader, unit-tested):** WCAG contrast ratio ≥ 4.5:1 for text on `surface` and for button text on `accent`/`primary`; throw with a readable message if not. Overnight hours (e.g. `18:00`–`03:00`) are valid; for 24-hour days use `00:00`–`23:59`.

### 2.4 SEO & Performance
* **Metadata:** `generateMetadata` per route: title ≤ 60 chars, description ≤ 155, canonical = `domain + path`. Pattern: `{{Primary keyword}} in {{Locality}} | {{Brand}}`.
* **JSON-LD:** exactly one LocalBusiness block per page, generated only from config. Escape `<` as `\u003c`. Never mark up self-collected reviews as the business's own `aggregateRating`. Tests: required fields present, types from `schema-dts`, no duplicate blocks. Rich Results Test is a manual pre-launch step.
* **Indexing control:** production host only is indexable. Preview and staging send `X-Robots-Tag: noindex` via Next.js Middleware (F12). One canonical host, 301 from the other; consistent trailing-slash rule (F13).
* **Technical:** server-rendered HTML; one `<h1>` per page; alt text; HTTPS; custom 404; sitemap and robots generated from routes.
* **Budget:** JS ≤ 120 KB gz/page · hero ≤ 150 KB · ≤ 2 font families (`display: swap`) · page ≤ 1 MB.

### 2.5 Lead Flow & Reliability
`Form (client Zod) → POST /api/lead` → require `Content-Type: application/json`, same-origin check (`Origin` header matched against normalized `config.domain` or preview allowlist), body ≤ 10 KB → parse & server Zod strict (reject unknown keys), strip CR/LF → verify Turnstile → rate limit (Upstash sliding window 5 per 10 min; keys: IP and **SHA-256 of the phone**, never plaintext) → Resend email to owner → 200 → success screen with prefilled WhatsApp link.
* **Limiter outage:** fail open (Turnstile still required), log to Sentry. Losing a real lead is worse than a brief weaker limit.
* **Email failure:** return an error state that shows Call and WhatsApp buttons; alert you in Sentry.
* **Deliverability:** verify the sending domain (SPF, DKIM, DMARC); send from `leads@{{your-domain}}`; do **not** set visitor `Reply-To` (form collects only name, phone, message per §6.5); optionally set `Reply-To` to `OPS_CC_EMAIL`; for the first 30 days CC an ops mailbox; send a monthly test lead per client.
* **Sentry:** `sendDefaultPii: false` and a `beforeSend` that drops request bodies, so phone numbers and messages are never stored.

### 2.6 Environment Variables (`.env.example`, placeholders only)
`CLIENT_SLUG`, `NEXT_PUBLIC_SITE_ENV` (production|preview), `RESEND_API_KEY`, `LEAD_FROM_EMAIL`, `OPS_CC_EMAIL`, `TURNSTILE_SECRET`, `NEXT_PUBLIC_TURNSTILE_SITEKEY`, `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`, `NEXT_PUBLIC_UMAMI_ID`, `SENTRY_DSN`. Server secrets never use the `NEXT_PUBLIC_` prefix.

---

## 3. Design System & UI Reference

**Approved Visual Reference:** [UI_REFERENCE.md](file:///home/nakul/Documents/Project_Idea/docs/UI_REFERENCE.md) · [ui-reference.jpg](file:///home/nakul/Documents/Project_Idea/docs/references/ui-reference.jpg)

All client sites follow the reference layout structure (dark top bar, clean white nav, full-bleed dark editorial hero with blended photo, tinted 4-item highlight strip, 4-column showcase grid, 2-column spotlight banners, 4-item trust strip, circular category thumbnails, split testimonial + callback/enquiry card, and dark footer) **without e-commerce/shopping flows** (no cart, login, wishlist hearts, or product checkout; replaced by an updatable Gallery driven by `assets.gallery` in `site.config.ts`).

* **Banned patterns:**
  * No emoji in headings, buttons, navigation or feature lists. Crisp monochrome/accent icons (`lucide-react`, ~1.5 px stroke) sparingly. Veg/non-veg marks must be rendered as crisp CSS/SVG squares with inner dots (never `🟢`/`🔴` emojis).
  * No card-in-card layouts or heavy drop shadows (`shadow-xl`/`shadow-2xl`). Use subtle 1 px hairline borders (`border-neutral-200/80`) and whitespace.
  * No floating pill badges above every heading, and no generic purple/indigo/cyan gradients or neon glows.
  * Card radius follows the reference (`rounded-xl` / `rounded-2xl` on photo/feature cards, `rounded-full` on pill CTAs and circular category thumbnails).
* **Craft rules:**
  * Typography first: high-character display font (Playfair Display for cafes/restaurants, Space Grotesk for gyms, DM Sans for retail) with a clean body font; `tracking-tight` headings, `leading-relaxed` body.
  * Reference-aligned palette: warm ivory main surface (`#FAF7F2`), soft tinted surface (`#F7EFEA`), deep forest/charcoal dark surface (`#0F1A11`), and brand accent (`#E91E63` default or client brand accent) via CSS variables. Contrast ≥ 4.5:1.
  * Real photography only, consistent ratios (`aspect-[3/4]` for gallery cards, `aspect-[4/3]` or `aspect-square` for categories), no stock overlays.
  * Accessibility: visible focus states, keyboard navigation, `prefers-reduced-motion` respected, no motion that blocks reading.
* **Make it checkable:** `scripts/slop-lint.mjs` runs in CI and fails on `shadow-xl|shadow-2xl|from-purple|via-indigo|to-cyan` in `src/`, and on emoji codepoints in `src/components` and `src/app` (explicitly allowing `₹` `\u20B9`, typographic punctuation, and arrows; config content is exempt). Add a 10-point manual review (hierarchy, spacing, photo quality, copy, contrast, mobile 360 px) before each client launch.

---

## 4. Build Order & Execution Plan
**Two parallel tracks.** Content and GBP verification take the longest, so start Track B on day 1. Defer Step 8 (MDX locality pages + doorway guard) until after the pilot launches so Track A does not delay Track B.

| # | Step | Output | Done when |
|---|---|---|---|
| **B0** | Pick niche #1 + locality; list 30 weak/no-site businesses; schedule 5 owner interviews | `positioning.md`, lead list | 2-line pitch ready; interviews booked |
| **B1** | Interviews (validation gate §1.8); pick the pilot client; start intake + photos + GBP verification | Interview table | ≥ 3 of 5 would pay; pilot agreed |
| **1** | Repo + tooling: Next.js, `@opennextjs/cloudflare`, TS strict, Tailwind, ESLint, Prettier, Vitest, Husky + gitleaks, `sync-client`, `slop-lint` | Template repo | `npm run check` passes |
| **2** | `AGENTS.md` + `CLAUDE.md` (`@AGENTS.md`) + skills | Agent guardrails | Agent follows rules on a test task |
| **3** | Config schema + loader + `theme-check` + niche presets + `demo-cafe` fixture | `site.schema.ts`, `niches/` | Invalid config fails build |
| **4** | Design tokens (CSS vars from `config.theme`) + layout shell (Header, Footer, StickyBar) | Shell | Clean at 360 px, from config |
| **5** | Core pages (Home, Services/Menu/Plans, Gallery, Offers, About, Contact, 404) | Working site | Zero hardcoded client data; slop-lint + manual review pass |
| **6** | SEO layer: Metadata API, `JsonLd`, sitemap, robots, OG image, Middleware `noindex` + canonical host | SEO module | Rich Results Test + `schema.test.ts` green |
| **7** | Lead flow (§2.5): form, API, Turnstile, Upstash, Resend, map | Enquiry flow | Test lead in inbox; bot script blocked; failure fallback shown |
| **8** | Performance, a11y and security hardening (§6) + Playwright smoke e2e | Headers, CSP, Lighthouse report | Perf ≥ 90, SEO = 100, A11y ≥ 95 |
| **9** | CI/CD (`demo-cafe` + active clients), Sentry, Umami, Cloudflare Workers deploy pipeline | Pipeline | PR blocks on any failing gate |
| **10** | Pilot: build from intake → GBP + citations → domain cutover → Search Console + Bing | Live client site | Indexed; first tracked lead |
| **11** | 30-day metrics + testimonial → case study → outreach | Case study | 1 shareable proof |
| **12** | **Post-pilot scale:** Locality pages + MDX + 5-gram doorway guard (F8) + multi-client CI matrix | `/[locality]` routes | Word-count and overlap tests pass |
| **13** | Phase-2 backlog (admin, bookings, reports) driven by client asks | Roadmap | Prioritised by real requests |

**Indicative timeline:** Week 1 = B0, B1, steps 1–3. Week 2 = steps 4–7. Week 3 = steps 8–9, pilot content ready. Week 4 = step 10.

---

## 5. `AGENTS.md` (copy into repo root; put `@AGENTS.md` in `CLAUDE.md`)
Keep it short and falsifiable; add a rule only when the agent keeps getting something wrong. Add tiny nested `AGENTS.md` files in `src/app/api/` and `src/niches/` for local rules.

```markdown
# AGENTS.md — LocalLift

## Project
SEO-first, config-driven websites for local MSMEs (cafes, gyms, restaurants, retail) in India.
Stack: Next.js App Router + @opennextjs/cloudflare, TypeScript strict, Tailwind, Zod, Upstash Redis, Resend. No DB in Phase 1.
Approved packages: next, react, tailwindcss, zod, lucide-react, @opennextjs/cloudflare, wrangler,
@upstash/ratelimit, @upstash/redis, resend, @sentry/nextjs, schema-dts, vitest, playwright, @lhci/cli.

## Commands
- `CLIENT_SLUG=<slug> npm run dev` · `npm run check` (typecheck+lint+unit+slop-lint) · `npm run build`
- `npm run e2e` · `npm run lh` · Always run `npm run check` before declaring a task done.

## Non-negotiables
1. Client data lives ONLY in `/clients/<slug>/`. Never hardcode NAP, hours or prices in components.
2. Work on one client at a time; never edit another `/clients/<slug>/` folder; never import `/clients/*` dynamically.
3. NAP and JSON-LD come from config. Exactly ONE LocalBusiness JSON-LD block per page.
4. `contact.email` is server-only: never in DOM, props sent to client, or JSON-LD.
5. Every page: one `<h1>`, unique title ≤60 chars, description ≤155, canonical via `generateMetadata`.
6. Static/ISR rendering by default. No client-only rendering for SEO text.
7. Images: `next/image` with width/height and alt; pre-optimized WebP/AVIF; hero ≤150 KB in `/clients/<slug>/public`.
8. Maps: lazy `<iframe>` only (`https://www.google.com/maps/embed...`); never the Maps JS API.
9. API routes: Zod strict, same-origin check, Turnstile, Upstash rate limit (no in-memory state), JSON content-type, 10 KB cap.
10. No `dangerouslySetInnerHTML` except in `JsonLd` (escape `<` to `\u003c`).
11. No packages outside the approved list without asking; justify any >10 KB gz.
12. Never commit secrets or edit `.env*` except `.env.example`. No destructive commands (`rm -rf`, force-push, DB drops) without approval.

## UI rules (slop-lint enforces some)
- Follow `docs/UI_REFERENCE.md` (no shopping cart, wishlist, or checkout UI; Home uses the updatable Gallery preview).
- No emojis in UI (use SVG veg/non-veg dots). No card-in-card, no `shadow-xl`/`2xl`, no purple/indigo/cyan gradients.
- Colours via `var(--color-primary)` / `var(--color-accent)` / `var(--color-surface)` / `var(--color-surface-tint)` / `var(--color-dark-surface)`; contrast ≥ 4.5:1.
- Mobile-first; tap targets ≥ 44px; body text ≥ 16px.

## Code & workflow
- No `any`. Server Components by default; `"use client"` only for interactivity.
- Functions ≤ 40 lines, files preferably < 250 lines. Named exports except Next route files.
- Tasks touching >2 files: give a plan (≤8 lines) and wait for approval.
- Smallest diff possible; no unrelated refactors. Add tests for logic you change.
- Ambiguous requirement: ask ONE question; do not guess.
- Commits: `type(scope): message`, one logical change each.

## Known pitfalls
- Duplicate LocalBusiness JSON-LD hurts SEO.
- Preview/staging must send X-Robots-Tag: noindex via Middleware. Don't import heavy libraries into client components (120 KB gz budget).
```

---

## 6. Security & Compliance Spec

### 6.1 Transport & Headers
* HTTPS everywhere; HSTS `max-age=31536000; includeSubDomains` after testing.
* **CSP:** `JSON-LD` blocks are data and are not blocked by `script-src`, but Next.js inline hydration scripts are. Because Cloudflare Workers (`@opennextjs/cloudflare`) runs Middleware per request or uses static/ISR caching, evaluate per-request nonces for dynamic routes vs `'unsafe-inline'` for cached SSG/ISR pages as a **documented, accepted risk**, mitigated by React escaping, the `dangerouslySetInnerHTML` ban and a tight allowlist. `style-src 'unsafe-inline'` is acceptable.
* Allowlist by what the **browser** loads: `script-src` (Turnstile `challenges.cloudflare.com`, Umami host/first-party proxy), `frame-src` (Turnstile, `https://www.google.com/maps/embed`), `connect-src 'self'` + Umami + Sentry ingest. Resend is called from the server, so it does not belong in `connect-src`. `frame-ancestors 'none'`.
* Also: `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` (camera, microphone, geolocation off). Test CSP in report-only mode first.

### 6.2 Application
* `/api/lead` rules in §2.5. Same-origin check, no open redirects, generic error messages to users, details only to Sentry (without bodies).
* No uploads in Phase 1. If added later: type and size allowlist, rename, store off-server, scan.

### 6.3 Secrets & Supply Chain
* Secrets only in host environment variables; `.env.example` has placeholders. `gitleaks` pre-commit and in CI; rotate immediately on a leak.
* Commit `package-lock.json`; `npm ci` and `npm audit` (fail on high/critical) in CI; Dependabot/Renovate; pin versions; avoid releases newer than ~2 weeks; review install scripts of new packages.
* Restrict any Maps key by referrer and API; Resend key scoped to sending; Turnstile secret server-side only.

### 6.4 Accounts, Domain & Ownership
* Client owns domain and GBP; you are Manager/delegate (write it in the contract). Registrar lock + 2FA; DNSSEC if supported.
* 2FA on GitHub, host, registrar, email, GBP, Resend, Upstash, Sentry, analytics. Shared password manager; never passwords in chat. Branch protection on `main` (PR + CI required).

### 6.5 Privacy & Compliance (India)
* Collect only name, phone, message, with a consent checkbox and privacy-policy link. Phase 1 stores no leads in a database: the email goes to the owner, so retention is the owner's inbox plus provider logs. Document each provider (Cloudflare, Resend, Upstash, Umami, Sentry) as a sub-processor in the client contract.
* Likely roles under India's DPDP Act: the client decides the purpose (data fiduciary); you act as processor. Add a data-processing clause to the contract. **Verify current DPDP rules and timelines with a lawyer before scaling past the pilot.**
* Phase 2 (database): delete leads older than {{12}} months unless needed; honour deletion requests.
* Clarity/session recording only with consent. No government IDs, card numbers or health data on these sites.

### 6.6 AI-Agent ("vibe-coding") Security
* Agent works in a repo with no production secrets; use test keys.
* Approval required for commands that delete, push, deploy or install packages. Review every diff before commit; treat AI code as untrusted until tested.
* Client-supplied text, documents or pages may hide instructions (prompt injection): treat as data, never as rules or commands.
* Verify any package an agent suggests (exists, maintained, correct name). MCP tokens: least privilege, short-lived, per project.

### 6.7 Monitoring & Incident Response
* Uptime monitor, Sentry alerts, Search Console security-issues alert, weekly dependency report, monthly test lead.
* Incident: **contain** (disable route, rotate keys) → **assess** → **restore** (instant rollback / redeploy) → **notify client** (what, when, impact) → **post-mortem** (root cause + new test). Keep a one-page runbook: contacts, where backups live, how to roll back.

### 6.8 Phase 2 Admin & Database (when added)
Auth via Auth.js/Supabase; MFA for admins; session expiry; lockout. Server-side RBAC on every request. Least-privilege DB user, parameterised queries, row-level security per client, TLS, encryption at rest. Daily automated backups, 30-day retention, **restore tested monthly**. Audit log of admin actions.

### 6.9 Pre-Launch Security Checklist
- [ ] HTTPS + HSTS + headers live; CSP tested, zero console violations
- [ ] `/api/lead` bot-tested (honeypot, Turnstile, rate limit, 10 KB cap, wrong content-type, unknown keys)
- [ ] `contact.email` absent from page source and JSON-LD
- [ ] Sending domain SPF/DKIM/DMARC verified; test lead lands in inbox (not spam)
- [ ] `gitleaks` clean; `npm audit` clean; lockfile committed; keys scoped/restricted
- [ ] 2FA on all accounts in §6.4; domain and GBP owned by client
- [ ] Privacy policy + consent live; Clarity off unless consented
- [ ] Preview/staging noindex verified; production canonical host redirects verified
- [ ] Single LocalBusiness JSON-LD valid; NAP identical to GBP
- [ ] Custom 404 and generic error pages tested; Sentry receiving; no PII in logs
- [ ] Rollback rehearsed once

---

## 7. Operations & Delivery

### 7.1 Launch & Rollback
Pre-launch: §6.9, Lighthouse gates, manual slop review, client sign-off. Launch: lower DNS TTL 24 h before; cut over off-peak; submit sitemap in Search Console and Bing; test the live lead flow; verify analytics events. Rollback: Cloudflare Workers instant version rollback to the last good deploy. Watch Sentry and uptime for 72 h.

### 7.2 Support & Maintenance
Support hours {{Mon–Sat 10–7}} · first response {{≤ 24 h}} · site down {{≤ 4 h}}. Included: hosting, uptime, security updates, {{2}} content edits/month (text/price/hours updates, not new pages or redesigns). Extra edits {{₹/hr}}. Quarterly dependency and SEO review.

### 7.3 Contract Essentials (lawyer to review)
Scope and revisions · payment terms (e.g. 50% advance) · client owns domain, GBP and content · your license to use their photos · data-processing clause and sub-processor list · SEO **no-guarantee** clause (no ranking promises) · SLA · termination and handover (export script) · who pays hosting.

### 7.4 Definition of Done (every feature)
- [ ] Acceptance criteria met · [ ] `npm run check` green · [ ] tests added
- [ ] Lighthouse + slop-lint gates pass · [ ] a11y checked (keyboard, contrast, alt)
- [ ] Schema valid, NAP from config · [ ] relevant §6.9 items checked
- [ ] Diff reviewed · [ ] this spec updated · [ ] merged via PR

---

## 8. Decision Log
| ID | Date | Decision | Alternatives | Reason |
|---|---|---|---|---|
| D1 | 2026-12-04 | Static/ISR, config-driven Next.js; no DB in Phase 1 | WordPress, headless CMS | Speed, security, SEO |
| D2 | 2026-12-04 | Single repo with `/clients/<slug>/`, one deploy per client | One fork per client | One codebase to upgrade; controls in §2.2 |
| D3 | 2026-12-04 | Client owns domain + GBP | Agency owns | Trust, easy handover |
| D4 | 2026-12-04 | Postgres + auth only in Phase 2 | DB from day 1 | Avoid needless complexity |
| D5 | **2026-12-11** | **Cloudflare Workers Paid ($5/mo) via `@opennextjs/cloudflare` + pre-optimized images (`unoptimized: true` at MVP)** | Vercel Pro ($20/mo/seat), Static Export + separate Worker | Commercial use allowed, $0 egress, supports `/api/lead` + Middleware (`noindex`/301) in one codebase, protects ₹1.5K/mo Starter margins |
| D6 | 2026-12-04 | Umami for events (first-party proxy preferred); Clarity off by default | Cloudflare Web Analytics only; Clarity on | Need conversion events and fewer consent issues |
| D7 | 2026-12-04 | `contact.email` server-only | Show email publicly | Spam and scraping risk; optional `publicEmail` exists |
| D8 | 2026-12-04 | Max 5 locality pages, doorway guard (deferred to post-pilot Step 12) | Many keyword-swapped pages | Spam-policy risk; focus MVP on GBP + core pages |

**Glossary:** NAP name-address-phone · GBP Google Business Profile · CWV Core Web Vitals · SSG/ISR static generation / incremental regeneration · JSON-LD structured-data format · DPDP India's Digital Personal Data Protection Act.

---

## Appendix A — Review Log (v1.1 → v1.2)
| Issue in v1.1 | Fix in v1.2 |
|---|---|
| Decision D5 open; Vercel Hobby prohibits commercial use & Option C splits `/api/lead`, headers, and redirects | Resolved D5 to **Cloudflare Workers Paid ($5/mo) + `@opennextjs/cloudflare`** with pre-optimized WebP/AVIF assets (`images: { unoptimized: true }`) |
| `SiteConfig` missing `gallery`, `about`, and `testimonials` fields required by F3 & §1.10 | Added `assets.gallery`, `about`, and `testimonials` to [site.schema.ts](file:///home/nakul/Documents/Project_Idea/src/config/site.schema.ts) |
| `hours` / `days` could pass as empty arrays; `mapsEmbedUrl` accepted shortlinks/raw HTML | Added `.min(1)` on `hours`/`days` and `https://www.google.com/maps/embed` `.refine()` |
| `/clients/<slug>/public` vs root `/public` + dynamic `import()` bundle leakage | Added `scripts/sync-client.mjs` wipe-and-copy + static generated entry in §2.2 |
| §2.5 `Reply-To` visitor email contradicted §6.5 (no email collected on form) | Clarified §2.5: no visitor `Reply-To`; verify `Origin` against normalized `config.domain` |
| Locality MDX pages & 5-gram doorway guard bloated 3-week MVP | Moved Step 8 to post-pilot Step 12 (`P1`); kept `localities: []` in schema |
| Strict `200 lines` file limit & naive emoji check risked breaking on `₹` or veg marks | Softened file limit to `< 250 lines`; mandated SVG veg marks and `₹`-safe `slop-lint` |

## Appendix B — Add Next
Competitor teardown (3 local agencies) · keyword sheet per niche · pricing page and one-page offer · outreach scripts and audit template · monthly report template · case-study template · 10-point manual design review sheet · sample privacy policy and contract (lawyer-reviewed) · Hindi version plan · booking/order integration spec · billing + inventory app spec (later product).
