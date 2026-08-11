# DHgate Tracking (dhgatetracking.org)

Next.js package-tracking site for **https://dhgatetracking.org** — track DHgate orders and multi-carrier shipments with real-time updates.

## Stack

- Next.js 15 App Router + TypeScript
- Tailwind CSS + Outfit / Source Sans 3
- Markdown content in `src/content/`
- Tracking widget → `/api/track` (Cainiao, 17Track, TrackingMore, or WP ajax proxy)

## Scripts

```bash
npm run dev
npm run build
npm start
```

## Environment

Copy `.env.example` to `.env.local` and set:

- `TRACKING_PROVIDER` — default `cainiao`
- `TRACKING_API_KEY` + provider — optional paid APIs
- `NEXT_PUBLIC_ADSENSE_CLIENT` — your `ca-pub-…` ID
- `NEXT_PUBLIC_GA_MEASUREMENT_ID` — optional GA4

## Main URLs

| Path | Page |
|------|------|
| `/` | Home + tracker |
| `/category/blog` | Blog index |
| `/how-long-does-dhgate-take` | Article |
| `/dhgate-tracking-statuses-explained` | Article |
| `/fake-dhgate-tracking-scam` | Article |
| `/dhgate-delivered-but-not-received` | Article |
| `/dhgate-tracking-shows-no-updates-yet` | Article |
| `/how-to-track-your-dhgate-order-in-2026` | Article |
| `/how-to-track-your-dhgate-shipment-guide` | Article |
| `/dhgate-shipping-methods-guide` | Article |
| `/about-us` `/contact-us` `/privacy-policy` `/disclaimer` | Policy pages |
