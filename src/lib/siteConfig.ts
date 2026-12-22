/** Central brand / domain config for DHgate Tracking */
export const SITE_ORIGIN = "https://dhgatetracking.org";

export const BRAND = {
  name: "DHgate Tracking",
  shortName: "DHgate Tracking",
  keyword: "dhgate tracking",
  domain: "dhgatetracking.org",
  email: "contact@dhgatetracking.org",
  twitter: "@dhgatetracking",
  tagline: "Track Your Order by Number",
  description:
    "Paste your DHgate tracking number to follow DHLink, Yanwen, USPS, and Royal Mail in one timeline. Copy the tracking number from My Orders.",
} as const;

export const HOME_TITLE = "DHgate Tracking: Track Your Order by Number";

/** Official DHgate marketplace site (optional outbound link) */
export const OFFICIAL_URL = "https://www.dhgate.com";

export const ROUTES = {
  home: "/",
  about: "/about-us",
  blog: "/blog",
  contact: "/contact-us",
  privacy: "/privacy-policy",
  disclaimer: "/disclaimer",
} as const;

/** Canonical article URL path, e.g. /blog/dhgate-stuck-in-customs */
export function articlePath(slug: string): string {
  return `/blog/${slug}`;
}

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
    slug: "dhlink-tracking",
    title: "DHLink Tracking in English: How to Follow a DHgate Parcel",
    metaTitle: "DHLink Tracking in English: DHgate Parcels Explained (2026)",
    description:
      "DHLink tracking for DHgate orders: which number to use, Chinese tracker labels in English, quiet first scans, and last-mile handoff to USPS, Royal Mail, or UniUni.",
    date: "2026-12-22",
    image: "/images/blog-dhlink-tracking.webp",
    related: [
      "dhgate-last-mile-tracking-number",
      "dhgate-yanwen-yunexpress-tracking",
      "dhgate-tracking-shows-no-updates-yet",
    ],
  },
  {
    slug: "dhgate-invalid-tracking-number",
    title: "Invalid or Fake DHgate Tracking Number: How to Check & Dispute",
    metaTitle: "Invalid or Fake DHgate Tracking Number? Check & Dispute (2026)",
    description:
      "DHgate tracking number invalid, fake, or missing after shipped? Test the code, spot wrong-city scans, and use DHgate’s Invalid tracking number dispute.",
    date: "2026-12-22",
    image: "/images/blog-dhgate-invalid-tracking-number.webp",
    related: [
      "where-to-find-dhgate-tracking-number",
      "dhgate-tracking-shows-no-updates-yet",
      "dhgate-dispute-when-tracking-stuck",
    ],
  },
  {
    slug: "dhgate-last-mile-tracking-number",
    title: "DHgate Last-Mile Tracking: When the Tracking Number Changes",
    metaTitle: "DHgate Last-Mile Tracking & Second Tracking Number (2026)",
    description:
      "DHgate tracking number changed after customs? Learn how last-mile handoff works, which USPS, Royal Mail, or UniUni number to track, and what to do if local tracking is blank.",
    date: "2026-12-22",
    image: "/images/blog-dhgate-last-mile-tracking-number.webp",
    related: [
      "dhlink-tracking",
      "dhgate-tracking-statuses-explained",
      "dhgate-delivered-but-not-received",
    ],
  },
  {
    slug: "dhgate-stuck-in-customs",
    title: "DHgate Package Stuck in Customs? What It Means & What To Do",
    metaTitle: "DHgate Stuck in Customs? Hold, Seizure & What To Do (2026)",
    description:
      "DHgate package stuck in customs? Learn what customs holds mean, how long to wait, duty notices vs phishing, and when to contact the seller or dispute.",
    date: "2026-08-11",
    image: "/images/blog-dhgate-stuck-in-customs.webp",
    related: [
      "dhgate-tracking-statuses-explained",
      "dhgate-dispute-when-tracking-stuck",
      "dhgate-last-mile-tracking-number",
    ],
  },
  {
    slug: "where-to-find-dhgate-tracking-number",
    title: "Where to Find Your DHgate Tracking Number (My Orders Guide)",
    metaTitle: "Where to Find DHgate Tracking Number in My Orders (2026)",
    description:
      "Where is your DHgate tracking number? Find it in My Orders on web and app, fix missing numbers after shipped, and track it in one place.",
    date: "2026-12-22",
    image: "/images/blog-where-to-find-dhgate-tracking-number.webp",
    related: [
      "how-to-track-your-dhgate-order-in-2026",
      "dhlink-tracking",
      "dhgate-invalid-tracking-number",
    ],
  },
  {
    slug: "dhgate-dispute-when-tracking-stuck",
    title: "DHgate Tracking Stuck? When to Open a Dispute & Get a Refund",
    metaTitle: "DHgate Tracking Stuck? When to Open a Dispute (2026)",
    description:
      "DHgate tracking stuck or not updating? Learn when to wait, when to open a dispute, what evidence to attach, and how to protect buyer refunds.",
    date: "2026-12-22",
    image: "/images/blog-dhgate-dispute-when-tracking-stuck.webp",
    related: [
      "dhgate-invalid-tracking-number",
      "dhgate-tracking-shows-no-updates-yet",
      "dhgate-delivered-but-not-received",
    ],
  },
  {
    slug: "dhgate-yanwen-yunexpress-tracking",
    title: "DHgate Yanwen & YunExpress Tracking: What Buyers Should Know",
    metaTitle: "DHgate Yanwen & YunExpress Tracking Explained (2026)",
    description:
      "DHgate order shows Yanwen or YunExpress? Learn how partner-carrier tracking works, why updates go quiet, and how to follow last-mile handoffs.",
    date: "2026-08-08",
    image: "/images/blog-dhgate-yanwen-yunexpress-tracking.webp",
    related: [
      "dhlink-tracking",
      "dhgate-shipping-methods-guide",
      "dhgate-last-mile-tracking-number",
    ],
  },
  {
    slug: "how-long-does-dhgate-take",
    title: "How Long Does DHgate Take to Deliver? Times by Country & Service",
    metaTitle: "How Long Does DHgate Take? Delivery Times by Country (2026)",
    description:
      "How long does DHgate take to deliver? See realistic delivery times by country and service — express, standard, and economy — plus what causes delays.",
    date: "2026-07-27",
    image: "/images/blog-how-long-does-dhgate-take.webp",
    related: [
      "dhgate-shipping-methods-guide",
      "dhgate-stuck-in-customs",
      "dhgate-tracking-shows-no-updates-yet",
    ],
  },
  {
    slug: "dhgate-tracking-statuses-explained",
    title: "DHgate Tracking Statuses Explained: Customs, Arrived & Out for Delivery",
    metaTitle: "DHgate Tracking Statuses Explained (Customs, Arrived, Delivery)",
    description:
      "Decode DHgate tracking statuses: customs, arrived at destination, out for delivery, exceptions, and what to do at each stage of your shipment.",
    date: "2026-07-26",
    image: "/images/blog-dhgate-tracking-statuses-explained.webp",
    related: [
      "dhgate-last-mile-tracking-number",
      "dhgate-stuck-in-customs",
      "dhgate-delivered-but-not-received",
    ],
  },
  {
    slug: "dhgate-delivered-but-not-received",
    title: "DHgate Says Delivered But I Didn't Receive It? What to Do",
    metaTitle: "DHgate Delivered But Not Received? What to Do (2026)",
    description:
      "DHgate tracking says delivered but you got nothing? Check alternate locations, spot fake scans, contact the last-mile carrier, and open a dispute in time.",
    date: "2026-12-22",
    image: "/images/blog-dhgate-delivered-but-not-received.webp",
    related: [
      "dhgate-invalid-tracking-number",
      "dhgate-last-mile-tracking-number",
      "dhgate-dispute-when-tracking-stuck",
    ],
  },
  {
    slug: "dhgate-tracking-shows-no-updates-yet",
    title: 'DHgate Tracking Shows "No Updates Yet"? Causes, Wait Times & Fixes',
    metaTitle: 'DHgate Tracking Not Updating? Causes, Wait Times & Fixes (2026)',
    description:
      "DHgate tracking shows no updates yet? Learn why scans stall, how long to wait, and when to message the seller or open an Invalid tracking number dispute.",
    date: "2026-12-22",
    image: "/images/blog-dhgate-tracking-shows-no-updates-yet.webp",
    related: [
      "dhgate-invalid-tracking-number",
      "dhlink-tracking",
      "dhgate-dispute-when-tracking-stuck",
    ],
  },
  {
    slug: "how-to-track-your-dhgate-order-in-2026",
    title: "How to Track a DHgate Order in 2026",
    metaTitle: "How to Track a DHgate Order in 2026: Number, App & Delays",
    description:
      "How to track a DHgate order in 2026: find the real tracking number, follow it after shipping, and know when a blank first scan is still normal.",
    date: "2026-12-22",
    image: "/images/blog-how-to-track-your-dhgate-order-in-2026.webp",
    related: [
      "where-to-find-dhgate-tracking-number",
      "dhlink-tracking",
      "dhgate-tracking-shows-no-updates-yet",
    ],
  },
  {
    slug: "dhgate-shipping-methods-guide",
    title: "DHgate Shipping Methods Guide: DHLink, Seller Defined & Express",
    metaTitle: "DHgate Shipping Methods: DHLink, Seller Defined & Express (2026)",
    description:
      "Compare DHgate shipping methods buyers actually see: DHLink, Seller Defined, ePacket, Yanwen, YunExpress, and express couriers, plus the tracking quality of each.",
    date: "2026-12-22",
    image: "/images/blog-dhgate-shipping-methods-guide.webp",
    related: [
      "dhlink-tracking",
      "how-long-does-dhgate-take",
      "dhgate-yanwen-yunexpress-tracking",
    ],
  },
] as const;

export function relatedArticles(slug: string, limit = 3) {
  const current = ARTICLES.find((article) => article.slug === slug);
  const preferred = (current?.related ?? [])
    .map((relatedSlug) => ARTICLES.find((article) => article.slug === relatedSlug))
    .filter((article): article is (typeof ARTICLES)[number] => Boolean(article));
  if (preferred.length >= limit) return preferred.slice(0, limit);
  const extras = ARTICLES.filter(
    (article) => article.slug !== slug && !preferred.some((item) => item.slug === article.slug),
  );
  return [...preferred, ...extras].slice(0, limit);
}

export const HOME_FAQS = [
  {
    q: "Where do I find my DHgate tracking number?",
    a: "Log in to DHgate, open My Orders, select the shipped order, then copy the number under Logistics / Tracking. Paste it into our tracker for multi-carrier updates. See the full My Orders guide if the number is missing after “shipped.”",
  },
  {
    q: "What should I do if my DHgate package is stuck in customs?",
    a: "Confirm the latest scan, check email for legitimate duty or document requests, and ask the seller for an invoice if needed. Customs queues can take days to weeks. Open a dispute before buyer protection expires if the parcel is seized or never clears.",
  },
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
