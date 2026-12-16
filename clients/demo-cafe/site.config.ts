import type { SiteConfig } from "../../backend/src/config/site.schema";

const demoCafeConfig: SiteConfig = {
  niche: "cafe",
  name: "Roast & Crumb",
  domain: "https://roastandcrumb.example.com",
  tagline: "Small-Batch Coffee & Sourdough Bakes.",
  description:
    "Specialty pour-over coffee, artisanal sourdough toast, and quiet workspace seating in Indiranagar, Bengaluru.",
  priceRange: "₹₹",
  theme: {
    primary: "#0F1A11",
    accent: "#B45309",
    surface: "#FAF7F2",
    surfaceTint: "#F5EFE6",
    darkSurface: "#0F1A11",
    highlight: "#8CC63F",
    fontHeading: "playfair",
    heroVariant: "split",
  },
  assets: {
    logo: "/logo.svg",
    heroImage: "/hero.svg",
    gallery: [
      {
        src: "/gallery/coffee-1.svg",
        alt: "Freshly pulled espresso with latte art",
        title: "House Espresso",
        category: "Coffee",
        featured: true,
      },
      {
        src: "/gallery/bake-1.svg",
        alt: "Warm sourdough croissants on wooden tray",
        title: "Butter Croissants",
        category: "Bakery",
        featured: true,
      },
      {
        src: "/gallery/coffee-2.svg",
        alt: "Iced pour-over brew in glass carafe",
        title: "Chikmagalur Pour-Over",
        category: "Coffee",
        featured: true,
      },
      {
        src: "/gallery/space-1.svg",
        alt: "Sunlit indoor cafe seating with wooden tables",
        title: "Indoor Seating",
        category: "Space",
        featured: true,
      },
    ],
  },
  about: {
    headline: "Neighbourhood Roastery & All-Day Bakery in Indiranagar",
    story:
      "We roast single-estate Chikmagalur beans in small batches every Tuesday and bake naturally leavened sourdough each morning at 6 AM.",
    highlights: ["Single-Estate Beans", "Morning Sourdough", "High-Speed Wi-Fi", "Quiet Garden Patio"],
  },
  testimonials: [
    {
      author: "Rohan Mehta",
      text: "Best pour-over in Indiranagar and crisp flaky croissants every morning.",
      source: "Google",
    },
  ],
  contact: {
    phone: "+919845012345",
    whatsapp: "919845012345",
    email: "owner-cafe@example.com",
  },
  location: {
    street: "12th Main Road, HAL 2nd Stage",
    locality: "Indiranagar",
    city: "Bengaluru",
    state: "Karnataka",
    pin: "560038",
    lat: 12.9716,
    lng: 77.6412,
    mapsUrl: "https://maps.google.com/?q=12.9716,77.6412",
    mapsEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.0!2d77.6412!3d12.9716!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU4JzE3LjgiTiA3N8KwMzgnMjguMyJF!5e0!3m2!1sen!2sin!4v1700000000000",
    landmark: "Opposite 12th Main Park",
  },
  hours: [{ days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], opens: "07:30", closes: "22:00" }],
  specialHours: [],
  social: { instagram: "https://instagram.com/roastandcrumb.demo" },
  offers: [
    { title: "Morning Baker's Combo", details: "Filter coffee + butter croissant before 10:30 AM." },
    { title: "Weekend Pour-Over Tasting", details: "Sample two single-estate roasts every Saturday morning." },
  ],
  localities: [],
  keywords: ["specialty coffee indiranagar", "sourdough cafe bengaluru"],
  servesCuisine: ["Specialty Coffee", "Artisan Bakery"],
  amenities: ["Wi-Fi", "Outdoor Seating", "Vegan Milk Options"],
  menu: [
    {
      title: "Coffee Bar",
      items: [
        { name: "Chikmagalur Pour-Over", description: "Light roast single estate", price: 220, veg: true },
        { name: "Flat White", description: "Double ristretto with microfoam", price: 240, veg: true },
      ],
    },
    {
      title: "Morning Bakery",
      items: [{ name: "Cultured Butter Croissant", description: "24-hour laminated dough", price: 180, veg: true }],
    },
  ],
};

export default demoCafeConfig;
