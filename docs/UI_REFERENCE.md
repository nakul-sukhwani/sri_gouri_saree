# LocalLift — UI Reference Blueprint

**Reference Asset:** [ui-reference.jpg](file:///home/nakul/Documents/Project_Idea/docs/references/ui-reference.jpg)

This document defines the exact visual layout, palette, typography, and section structure taken from the reference screenshot, adapted for **local MSME showcase & lead generation** (no e-commerce/shopping flow) with an **updatable Gallery**.

---

## 1. Visual Tokens (Exact Reference Palette & Surface Rules)

| Token | Reference Hex | Usage |
|---|---|---|
| `surface` | `#FAF7F2` | Main page warm ivory background |
| `surfaceTint` | `#F7EFEA` | Category strip & testimonial card background |
| `darkSurface` | `#0F1A11` | Top bar, Hero banner, Enquiry/Updates banner, Footer |
| `primary` | `#0F1A11` | Primary headings & dark structural surfaces |
| `accent` | `#E91E63` | Primary pill CTAs, eyebrow highlights, icon accents, active states |
| `highlight` | `#8CC63F` | Optional secondary display highlight on dark hero/footer |
| Text on light | `#1A1A1A` / `#525252` | Body copy & muted metadata (contrast ≥ 4.5:1) |
| Text on dark | `#FFFFFF` / `#D4D4D4` | Hero, announcement bar, and footer copy |

* **Borders & Elevation:** Subtle 1 px borders (`border-neutral-200/80`) and soft photo card framing (`rounded-xl` / `rounded-2xl` matching the reference screenshot); avoid heavy `shadow-xl`/`shadow-2xl` drop shadows.
* **Buttons:** Pill-shaped dark/accent outline or solid CTAs (`rounded-full`) with subtle right arrow (`lucide-react` `ArrowRight`), matching the hero and spotlight banners.
* **Icons & Marks:** Crisp 1.5 px monochrome/accent line icons (`lucide-react`); zero emojis in UI chrome.

---

## 2. What Changed From the Reference (No Shopping → Updatable Gallery)

| Reference Element | Removed (No Shopping) | Replaced With (LocalLift) |
|---|---|---|
| Top bar `"Free Shipping All Over India \| Easy Returns."` | Shipping / returns copy | Local store info from config (e.g. landmark + daily hours: `Open Daily 10:00 AM – 9:00 PM · {{Landmark}}`) |
| Header right icons (Search, Account, Cart bag `0`) | Search bar, login, shopping bag | Direct local CTAs: `Call` + `WhatsApp` (or `Directions`), keeping header uncluttered |
| Hero CTA `"Shop Now →"` | Checkout/shop action | `"Explore Gallery →"` (or `"Visit Store →"` / niche primary CTA) |
| `"NEW ARRIVALS"` 4-card product grid (wishlist hearts + `₹` prices) | Wishlist hearts, `₹` prices, product purchase links | **`OUR GALLERY` 4-column showcase** (`assets.gallery` where `featured: true` or latest 4) linking to `/gallery` |
| 2-column `"Shop Sarees →"` / `"Shop Suits →"` banners | Shopping links | Collection/Gallery category spotlights (`"Explore Sarees →"` → `/gallery?category=Sarees`) |
| `"WHY CHOOSE..."` items `"Free Shipping"` & `"Secure Payments"` | E-commerce shipping/payments | Local trust pillars (e.g. `Curated Quality`, `In-Store Styling`, `Custom Fitting`, `Easy Directions`) |
| `"Stay Updated"` newsletter email form | Newsletter database | Quick **Callback / WhatsApp Enquiry** box (Name + Phone → `/api/lead` or `wa.me` deep-link, no DB) |

---

## 3. Section-by-Section Layout Blueprint (Top → Bottom)

1. **Top Utility Strip (`#0F1A11`, ~36 px height)**
   * Left: Local store hours / landmark line (`config.location.landmark` + today's hours).
   * Right: `Follow Us:` + social icon links (`config.social`).

2. **Header Navigation (`#FFFFFF`, sticky)**
   * Left: Client logo (`config.assets.logo`) + brand wordmark (`config.name`).
   * Center: `Home`, `Collections` (or niche core route), `Gallery`, `Offers`, `About Us`, `Contact`.
   * Right: Compact `Call` + `WhatsApp` action links (no cart, account, or search icons).

3. **Hero Banner (full-bleed `#0F1A11` container with subtle botanical line motif on left + blended right-side editorial photo)**
   * Left column: Small uppercase eyebrow (`WELCOME TO`), bold display brand/headline, tagline/specialty list (`Suits • Sarees • Kurtis` or niche equivalent), and one pill CTA (`Explore Gallery →`).
   * Right column: `config.assets.heroImage` (`next/image`, `priority`, ≤ 150 KB).

4. **4-Item Highlight Strip (`#F7EFEA`, `rounded-xl`, vertical 1 px dividers)**
   * 4 niche categories or highlights side-by-side (line icon on left, 2-line label on right) — clicks filter `/gallery?category=...` or jump to the niche showcase section.

5. **Updatable Gallery Preview (`OUR GALLERY` + `View All →` header with side rules)**
   * 4-column responsive grid (`grid-cols-2 lg:grid-cols-4 gap-4`) on `#FAF7F2` background.
   * Each card renders a crisp `aspect-[3/4]` image (`rounded-xl`), optional `title` and `category` label underneath (zero prices, zero heart icons).
   * Clicking opens a clean lightbox or navigates to `/gallery`.

6. **2-Column Collection / Spotlight Banners**
   * Two side-by-side `rounded-2xl` dark-gradient photo cards (`aspect-[16/9]` or `h-64`) with bold title, short subtitle, and pill CTA (`Explore →` linking to filtered `/gallery` or `/offers`).

7. **`WHY CHOOSE {{BRAND}}?` Trust Strip**
   * Centered section title flanked by thin divider lines + 4 horizontal icon-and-label trust items driven from config (`about.highlights` / niche defaults).

8. **`TRENDING NOW` / Featured Categories Circular Row**
   * Centered section title + `View All →` + up to 6 circular (`rounded-full`) photo thumbnails (`aspect-square`, subtle border) with centered label underneath, linking to `/gallery?category=...`.

9. **Split Bottom Row: Testimonial Card + Quick Enquiry / Callback Box**
   * **Left (`~45%`, `#F7EFEA`, `rounded-2xl`):** Circular customer photo (`testimonial.avatar`), accent quote mark, quote text, 5-star visual rating (HTML/CSS only—never `aggregateRating` JSON-LD), and `— Author`.
   * **Right (`~55%`, `#0F1A11`, `rounded-2xl`):** Styled identically to the `"Stay Updated"` banner, adapted into a fast **Request a Callback / Store Enquiry** (Name + 10-digit Phone + consent notice → `/api/lead` or WhatsApp fallback).

10. **Dark Footer (`#0F1A11` with subtle botanical line art on bottom-right)**
    * 4-column grid: Brand logo + tagline (`config.tagline`), `Quick Links`, `Our Collection` / categories, and `Follow Us` + full NAP address/phone/hours.
    * Bottom hairline copyright bar (`© {year} {config.name}. All Rights Reserved.`).

11. **Mobile Sticky Action Bar (Mobile `< md` only, per F4)**
    * Fixed bottom bar with `Call`, `WhatsApp`, and `Directions` buttons (≥ 44 px tap targets).

---

## 4. Dedicated Updatable `/gallery` Page Design

To update any client's gallery in under 2 minutes without touching component code:
1. Drop optimized WebP/AVIF photos into `/clients/<slug>/public/gallery/`.
2. Add or edit entries in `assets.gallery` inside `/clients/<slug>/site.config.ts`:
   ```ts
   {
     src: "/gallery/banarasi-red.webp",
     alt: "Crimson Banarasi silk saree with gold zari border",
     title: "Banarasi Silk Saree",
     category: "Sarees",
     caption: "Handloom zari weave — available in-store",
     featured: true, // shows in the 4-card Home preview
   }
   ```
3. On `/gallery`:
   * Category filter pills (`All`, plus unique `category` values derived automatically from `assets.gallery`) via URL query (`?category=...`) or lightweight client state.
   * Clean masonry/grid (`grid-cols-2 md:grid-cols-3 lg:grid-cols-4`) with lightbox preview and direct `"Enquire on WhatsApp about this"` deep-link prefilled with the image `title`.
