/** Central brand / domain config for DHgate Tracking */
export const SITE_ORIGIN = "https://dhgatetracking.org";

export const BRAND = {
  name: "DHgate Tracking",
  shortName: "DHgate Tracking",
  keyword: "dhgate tracking",
  domain: "dhgatetracking.org",
  email: "contact@dhgatetracking.org",
  twitter: "@dhgatetracking",
  tagline: "Track Orders & Shipments Worldwide",
  description:
    "DHgate Tracking helps you track DHgate orders and packages worldwide with real-time shipment updates, multi-carrier status, and clear delivery timelines.",
} as const;

/** Official DHgate marketplace site (optional outbound link) */
export const OFFICIAL_URL = "https://www.dhgate.com";

export const ROUTES = {
  home: "/",
  about: "/about-us",
  blog: "/category/blog",
  contact: "/contact-us",
  privacy: "/privacy-policy",
  disclaimer: "/disclaimer",
} as const;

export const IMAGES = {
  logo: "/images/dhgate-tracking-logo.webp",
  favicon: "/favicon.webp",
  brandLogo: "/images/dhgate-tracking-logo.webp",
  banner: "/images/home-dhgate-tracking.webp",
  og: "/images/og-image.webp",
  ogSquare: "/feature/og-image-square.webp",
  twitter: "/feature/twitter-card.webp",
  website: "/images/home-dhgate-tracking.webp",
} as const;

export const ARTICLES = [
  {
    slug: "how-long-does-dhgate-take",
    title: "How Long Does DHgate Take to Deliver? Times by Country & Service",
    metaTitle: "How Long Does DHgate Take? Delivery Times by Country (2026)",
    description:
      "How long does DHgate take to deliver? See realistic delivery times by country and service — express, standard, and economy — plus what causes delays.",
    date: "2026-07-27",
    image: "/images/blog-how-long-does-dhgate-take.webp",
  },
  {
    slug: "dhgate-tracking-statuses-explained",
    title: "DHgate Tracking Statuses Explained: Customs, Arrived & Out for Delivery",
    metaTitle: "DHgate Tracking Statuses Explained (Customs, Arrived, Delivery)",
    description:
      "Decode DHgate tracking statuses: customs, arrived at destination, out for delivery, exceptions, and what to do at each stage of your shipment.",
    date: "2026-07-26",
    image: "/images/blog-dhgate-tracking-statuses-explained.webp",
  },
  {
    slug: "fake-dhgate-tracking-scam",
    title: "Fake DHgate Tracking & Scam Warning Signs: How to Spot Bad Numbers",
    metaTitle: "Fake DHgate Tracking Scam? Warning Signs & How to Verify",
    description:
      "Is DHgate tracking a scam? Learn warning signs of fake or reused tracking numbers, phishing customs fees, and how to verify your shipment safely.",
    date: "2026-07-26",
    image: "/images/blog-fake-dhgate-tracking-scam.webp",
  },
  {
    slug: "dhgate-delivered-but-not-received",
    title: "DHgate Says Delivered But I Didn't Receive It? What to Do",
    metaTitle: "DHgate Delivered But Not Received? What to Do (2026)",
    description:
      "DHgate tracking says delivered but you got nothing? Check alternate locations, spot fake scans, contact the last-mile carrier, and open a dispute in time.",
    date: "2026-07-25",
    image: "/images/blog-dhgate-delivered-but-not-received.webp",
  },
  {
    slug: "dhgate-tracking-shows-no-updates-yet",
    title: 'DHgate Tracking Shows "No Updates Yet"?',
    metaTitle: 'DHgate Tracking Shows "No Updates Yet"? Causes & Fixes',
    description:
      "DHgate tracking shows no updates yet? Learn why it happens, how long to wait, and proven ways to track your shipment correctly.",
    date: "2026-04-15",
    image: "/images/blog-dhgate-tracking-shows-no-updates-yet.webp",
  },
  {
    slug: "how-to-track-your-dhgate-order-in-2026",
    title: "How to Track Your DHgate Shipment in 2026? A Complete Guide",
    metaTitle: "How to Track Your DHgate Shipment in 2026? A Complete Guide",
    description:
      "Track your DHgate order in 2026 with our step-by-step guide. Learn how to check status, delivery time, and fixes for delays.",
    date: "2026-03-20",
    image: "/images/blog-how-to-track-your-dhgate-order-in-2026.webp",
  },
  {
    slug: "how-to-track-your-dhgate-shipment-guide",
    title: "How to Track Your DHgate Package with DHgateTracking.org",
    metaTitle: "How to Track Your DHgate Package? A Step-by-Step Guide",
    description:
      "Learn how to track DHgate packages using your tracking number, fix common tracking issues, and understand realistic delivery times.",
    date: "2025-12-15",
    image: "/images/blog-how-to-track-your-dhgate-shipment-guide.webp",
  },
  {
    slug: "dhgate-shipping-methods-guide",
    title: "DHgate Shipping Methods Guide | Express, Economy & International Options",
    metaTitle: "DHgate Shipping Methods Guide | A Detailed Comparison",
    description:
      "Compare DHgate shipping methods and related international options with average delivery times, tracking quality, and when to choose each method.",
    date: "2025-12-01",
    image: "/images/blog-dhgate-shipping-methods-guide.webp",
  },
] as const;

export const HOME_FAQS = [
  {
    q: "How long does DHgate take to deliver to the United States?",
    a: "Economy routes often take 30–60 days, standard international services typically deliver in 15–30 days, and express courier options can complete delivery in about 3–10 days depending on origin and customs. See our full country and service delivery-time guide for more destinations.",
  },
  {
    q: "Why hasn’t my DHgate tracking number started working?",
    a: "Tracking numbers activate when the carrier receives and scans the package, which may take 3–7 days after a seller marks an order as shipped.",
  },
  {
    q: "Can I track DHgate packages without a tracking number?",
    a: "No. Accurate tracking requires the unique tracking number assigned to your shipment.",
  },
  {
    q: "What happens if my DHgate package is returned to the sender?",
    a: "If your package returns to the sender, contact the seller or shipper immediately to understand why and request a reshipment or refund options.",
  },
  {
    q: "How do I track DHgate orders after they enter my country?",
    a: "Once the parcel clears customs, it often transfers to a local postal or courier network. Universal trackers and the local carrier’s site usually show the most timely last-mile updates.",
  },
  {
    q: "Why do some sellers provide fake tracking numbers?",
    a: "A small number of dishonest sellers provide invalid or unrelated numbers to look like they shipped. Cross-check the number on multiple platforms and contact support if it never activates.",
  },
  {
    q: "What should I do if my DHgate package shows delivered, but I didn’t receive it?",
    a: "Check with neighbors and building staff, confirm the delivery address and any locker or pickup notice, then contact the local last-mile carrier and the seller. Open a dispute or claim if you still cannot locate the package. See our full guide: DHgate delivered but not received.",
  },
  {
    q: "Can I speed up DHgate shipping after ordering?",
    a: "Once a shipment is in transit, you usually cannot upgrade to a faster service. Choose express options before checkout when speed matters.",
  },
  {
    q: "How accurate are DHgate estimated delivery dates?",
    a: "Estimated dates are useful guidance based on typical transit times, but customs, weather, and peak seasons can push real delivery later.",
  },
] as const;

export const SOCIAL = {
  facebook: "https://www.facebook.com/",
  twitter: "https://x.com/",
  instagram: "https://www.instagram.com/",
  youtube: "https://www.youtube.com/",
} as const;
