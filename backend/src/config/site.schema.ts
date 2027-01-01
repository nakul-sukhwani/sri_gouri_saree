import { z } from "zod";

const day = z.enum(["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]);
const time24 = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Use HH:MM 24h format");
const hexColor = z.string().regex(/^#[0-9A-Fa-f]{6}$/);
const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
const assetPath = z.string().startsWith("/");
const rupees = z.number().int().nonnegative();

const GalleryImage = z.object({
  src: assetPath,
  alt: z.string().min(5).max(140),
  title: z.string().max(60).optional(),
  category: z.string().min(1).max(40).optional(),
  caption: z.string().max(120).optional(),
  featured: z.boolean().default(false),
});

const Testimonial = z.object({
  author: z.string().min(1).max(80),
  text: z.string().min(10).max(320),
  avatar: assetPath.optional(),
  source: z.enum(["Google", "Direct"]).default("Google"),
});

const MenuItem = z.object({
  name: z.string().min(1),
  description: z.string().max(160).optional(),
  price: rupees,
  veg: z.boolean().optional(),
  image: assetPath.optional(),
});

const MenuSection = z.object({
  title: z.string().min(1),
  items: z.array(MenuItem).min(1),
});

const Plan = z.object({
  name: z.string().min(1),
  price: rupees,
  period: z.enum(["month", "quarter", "year", "session"]),
  features: z.array(z.string().min(1)).min(1),
});

const Trainer = z.object({
  name: z.string().min(1),
  role: z.string().min(1),
  photo: assetPath.optional(),
  bio: z.string().max(300).optional(),
});

const ClassSlot = z.object({
  name: z.string().min(1),
  days: z.array(day).min(1),
  time: time24,
  level: z.string().optional(),
});

const Collection = z.object({
  title: z.string().min(1),
  description: z.string().max(200).optional(),
  image: assetPath.optional(),
});

const Occasion = z.object({
  title: z.string().min(2).max(40),
  subtitle: z.string().max(40).default("Collections"),
  image: assetPath.optional(),
  href: z.string().startsWith("/").optional(),
});

const Offer = z.object({
  title: z.string().min(1),
  details: z.string().max(200),
  validTill: isoDate.optional(),
});

const BaseConfig = z.object({
  name: z.string().min(2),
  domain: z.string().url(),
  tagline: z.string().max(80),
  heroHeadline: z.string().min(5).max(80).optional(),
  description: z.string().min(50).max(155),
  priceRange: z.enum(["₹", "₹₹", "₹₹₹"]),
  theme: z.object({
    primary: hexColor,
    accent: hexColor,
    surface: hexColor.default("#FAF7F2"),
    surfaceTint: hexColor.default("#F7EFEA"),
    darkSurface: hexColor.default("#0F1A11"),
    highlight: hexColor.default("#8CC63F"),
    fontHeading: z.enum(["inter", "playfair", "space-grotesk", "dm-sans"]).default("dm-sans"),
    heroVariant: z.enum(["split", "editorial", "full-bleed"]).default("split"),
  }),
  assets: z.object({
    logo: assetPath,
    heroImage: assetPath,
    heroVideo: assetPath.optional(),
    atelierImage: assetPath.optional(),
    ogImage: assetPath.optional(),
    gallery: z.array(GalleryImage).default([]),
  }),
  about: z
    .object({
      headline: z.string().min(5).max(100),
      story: z.string().min(50).max(1200),
      highlights: z.array(z.string().min(3).max(120)).max(5).default([]),
    })
    .optional(),
  testimonials: z.array(Testimonial).default([]),
  contact: z.object({
    phone: z.string().regex(/^\+91\d{10}$/, "Use +91 followed by 10 digits (no spaces or leading 0)"),
    whatsapp: z.string().regex(/^91\d{10}$/, "Use 91 followed by 10 digits"),
    email: z.string().email(),
    publicEmail: z.string().email().optional(),
  }),
  location: z.object({
    street: z.string().min(2),
    locality: z.string().min(2),
    city: z.string().min(2),
    state: z.string().min(2),
    pin: z.string().regex(/^\d{6}$/),
    lat: z.number().min(-90).max(90),
    lng: z.number().min(-180).max(180),
    mapsUrl: z.string().url(),
    mapsEmbedUrl: z
      .string()
      .url()
      .refine(
        (u) => u.startsWith("https://www.google.com/maps/embed"),
        "Must be a Google Maps Embed URL (https://www.google.com/maps/embed...)"
      ),
    landmark: z.string().optional(),
  }),
  hours: z
    .array(
      z.object({
        days: z.array(day).min(1),
        opens: time24,
        closes: time24,
      })
    )
    .min(1),
  specialHours: z
    .array(
      z.object({
        date: isoDate,
        opens: time24.optional(),
        closes: time24.optional(),
        note: z.string().optional(),
      })
    )
    .default([]),
  social: z.record(z.string(), z.string().url()).default({}),
  gbp: z.object({ profileUrl: z.string().url(), reviewUrl: z.string().url() }).optional(),
  legal: z
    .object({
      legalName: z.string().optional(),
      gst: z.string().regex(/^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/).optional(),
      fssai: z.string().regex(/^\d{14}$/).optional(),
    })
    .optional(),
  offers: z.array(Offer).default([]),
  occasions: z.array(Occasion).default([]),
  localities: z.array(z.string()).max(5).default([]),
  keywords: z.array(z.string()).default([]),
});

export const SiteConfig = z.discriminatedUnion("niche", [
  BaseConfig.extend({
    niche: z.literal("cafe"),
    servesCuisine: z.array(z.string().min(1)).min(1),
    amenities: z.array(z.string()).default([]),
    menu: z.array(MenuSection).min(1),
  }),
  BaseConfig.extend({
    niche: z.literal("restaurant"),
    servesCuisine: z.array(z.string().min(1)).min(1),
    menu: z.array(MenuSection).min(1),
    deliveryLinks: z
      .object({
        zomato: z.string().url().optional(),
        swiggy: z.string().url().optional(),
      })
      .optional(),
    reservationUrl: z.string().url().optional(),
  }),
  BaseConfig.extend({
    niche: z.literal("gym"),
    facilities: z.array(z.string().min(1)).min(1),
    plans: z.array(Plan).min(1),
    trainers: z.array(Trainer).default([]),
    timetable: z.array(ClassSlot).default([]),
  }),
  BaseConfig.extend({
    niche: z.literal("retail"),
    categories: z.array(z.string().min(1)).min(1),
    collections: z.array(Collection).default([]),
    catalogueUrl: z.string().url().optional(),
  }),
]);

export type SiteConfig = z.infer<typeof SiteConfig>;
export type SiteTheme = SiteConfig["theme"];
export type PublicContact = Omit<SiteConfig["contact"], "email">;
type DistributiveOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;
export type PublicSiteConfig = DistributiveOmit<SiteConfig, "contact"> & { contact: PublicContact };
