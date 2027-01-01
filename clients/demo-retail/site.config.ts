import type { SiteConfig } from "../../backend/src/config/site.schema";

const demoRetailConfig: SiteConfig = {
  niche: "retail",
  name: "Sri Gouri Saree",
  domain: "https://srigourisaree.example.com",
  tagline: "श्री गौरी साड़ी · Threads of tradition, woven with love",
  heroHeadline: "Sarees, Suits & Kurtis\nof Every Kind",
  description:
    "From everyday wear to festive and bridal collections, find all types of sarees, suits and kurtis at Sri Gouri Saree, Lucknow, with in-store styling.",
  priceRange: "₹₹",
  theme: {
    primary: "#1E1B1C",
    accent: "#7E2419",
    surface: "#E4CCCC",
    surfaceTint: "#DDC0BB",
    darkSurface: "#1E1B1C",
    highlight: "#C89D46",
    fontHeading: "playfair",
    heroVariant: "split",
  },
  assets: {
    logo: "/logo.webp",
    heroImage: "/gallery/bridal-couture.webp",
    ogImage: "/gallery/bridal-couture.webp",
    gallery: [
      {
        src: "/gallery/suit-emerald.webp",
        alt: "Emerald green embroidered designer suit set",
        title: "Emerald Designer Suit",
        category: "Designer Suits",
        caption: "Hand-embroidered festive suit set — available in-store",
        featured: true,
      },
      {
        src: "/gallery/saree-crimson.webp",
        alt: "Crimson Banarasi silk saree with gold zari weave",
        title: "Crimson Banarasi Saree",
        category: "Elegant Sarees",
        caption: "Pure silk weave with traditional gold zari border",
        featured: true,
      },
      {
        src: "/gallery/kurti-rose.webp",
        alt: "Blush pink embroidered chanderi kurti",
        title: "Chanderi Festive Kurti",
        category: "Trendy Kurtis",
        caption: "Lightweight daily & festive chanderi wear",
        featured: true,
      },
      {
        src: "/gallery/bridal-couture.webp",
        alt: "Crimson bridal silk lehenga-saree with antique gold zardozi embroidery",
        title: "Bridal Trousseau Couture",
        category: "Exclusive Collection",
        caption: "Handcrafted bridal zardozi drape — private appointments available",
        featured: true,
      },
      {
        src: "/gallery/suit-noir.webp",
        alt: "Charcoal black mirror-work occasion suit",
        title: "Evening Occasion Suit",
        category: "Exclusive Collection",
        caption: "Tailored festive silhouette with sheer dupatta",
        featured: false,
      },
      {
        src: "/gallery/saree-zari.webp",
        alt: "Crimson and gold zari Banarasi silk weave closeup",
        title: "Banarasi Zari Silk",
        category: "Elegant Sarees",
        caption: "Artisan handloom drape for weddings & celebrations",
        featured: false,
      },
      {
        src: "/gallery/suit-pastel.webp",
        alt: "Pastel sage and blush embroidered silk suit fabrics",
        title: "Pastel Festive Suits",
        category: "Designer Suits",
        caption: "Soft silk weaves with fine threadwork",
        featured: false,
      },
    ],
  },
  about: {
    headline: "Handcrafted Heritage in Johari Bazaar",
    story:
      "Located in the heart of Johari Bazaar, Sri Gouri Saree curates authentic Banarasi sarees, handloom silk weaves, Chikankari suits, and festive kurtis. Every piece is inspected in-person for fabric fall, zari purity, and comfort, paired with dedicated in-store fitting and personal styling.",
    highlights: [
      "Curated Handloom Quality",
      "Personal In-Store Styling",
      "Custom Tailoring & Fitting",
      "Easy Johari Bazaar Access",
    ],
  },
  testimonials: [
    {
      author: "Priya Sharma",
      text: "Absolutely loved the collection! Premium quality fabrics, genuine Banarasi weaves, and warm in-store styling help.",
      avatar: "/gallery/saree-crimson.webp",
      source: "Google",
    },
  ],
  contact: {
    phone: "+919026961745",
    whatsapp: "919026961745",
    email: "owner-private@example.com",
  },
  location: {
    street: "14 Johari Bazaar Main Road",
    locality: "Johari Bazaar",
    city: "Jaipur",
    state: "Rajasthan",
    pin: "302003",
    lat: 26.9124,
    lng: 75.8266,
    mapsUrl: "https://maps.google.com/?q=26.9124,75.8266",
    mapsEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3557.4!2d75.8266!3d26.9124!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDU0JzQ0LjYiTiA3NcKwNDknMzUuOCJF!5e0!3m2!1sen!2sin!4v1700000000000",
    landmark: "Near Hawa Mahal Gate, Johari Bazaar",
  },
  hours: [
    {
      days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      opens: "10:30",
      closes: "21:00",
    },
  ],
  specialHours: [{ date: "2026-11-08", note: "Diwali Evening Hours" }],
  social: {
    instagram: "https://instagram.com/srigourisaree.demo",
    facebook: "https://facebook.com/srigourisaree.demo",
  },
  offers: [
    {
      title: "Festive Bridal Trousseau Preview",
      details: "Complimentary custom blouse tailoring on bridal saree selections booked in-store.",
      validTill: "2026-12-31",
    },
    {
      title: "Weekend Styling Appointments",
      details: "Book a 30-minute private styling slot via WhatsApp for family wedding shopping.",
    },
  ],
  occasions: [
    {
      title: "Varlaxmi Vratam",
      subtitle: "Collections",
      image: "/occasions/varlaxmi-vratam.jpg",
      href: "/gallery?category=" + encodeURIComponent("Elegant Sarees"),
    },
    {
      title: "Baby Shower",
      subtitle: "Collections",
      image: "/occasions/baby-shower.jpg",
      href: "/gallery?category=" + encodeURIComponent("Elegant Sarees"),
    },
    {
      title: "Gifting Saree",
      subtitle: "Collections",
      image: "/occasions/gifting-saree.jpg",
      href: "/gallery?category=" + encodeURIComponent("Elegant Sarees"),
    },
    {
      title: "Dussehra & Durga Pooja",
      subtitle: "Collections",
      image: "/occasions/dussehra-pooja.jpg",
      href: "/gallery?category=" + encodeURIComponent("Exclusive Collection"),
    },
    {
      title: "Wedding",
      subtitle: "Collections",
      image: "/occasions/wedding.jpg",
      href: "/gallery?category=" + encodeURIComponent("Exclusive Collection"),
    },
    {
      title: "Engagement",
      subtitle: "Collections",
      image: "/occasions/engagement.jpg",
      href: "/gallery?category=" + encodeURIComponent("Designer Suits"),
    },
    {
      title: "Festival",
      subtitle: "Collections",
      image: "/occasions/festival.jpg",
      href: "/gallery?category=" + encodeURIComponent("Trendy Kurtis"),
    },
  ],
  localities: [],
  keywords: ["ethnic wear store jaipur", "banarasi sarees johari bazaar", "designer suits jaipur"],
  categories: ["Designer Suits", "Elegant Sarees", "Trendy Kurtis", "Exclusive Collection"],
  collections: [
    {
      title: "Trendy Sarees",
      description: "Timeless Elegance — Banarasi, Georgette & Pure Silk",
      image: "/collections/sarees-banner.webp",
    },
    {
      title: "Stylish Suits",
      description: "For Every Occasion — Handcrafted Festive & Bridal Sets",
      image: "/collections/suits-banner.webp",
    },
  ],
};

export default demoRetailConfig;
