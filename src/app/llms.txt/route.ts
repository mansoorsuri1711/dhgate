import { ARTICLES, BRAND, OFFICIAL_URL, ROUTES, SITE_ORIGIN, articlePath } from "@/lib/siteConfig";

export function GET() {
  const primaryArticles = ARTICLES.map(
    (a) => `- [${a.title}](${SITE_ORIGIN}${articlePath(a.slug)}): ${a.description}`
  ).join("\n");

  const body = `# ${BRAND.name}

> Independent free DHgate package tracking and delivery help. Not affiliated with DHgate or its parent companies.

## Primary pages

- [${BRAND.name}](${SITE_ORIGIN}/): Free DHgate order tracker
- [Blog](${SITE_ORIGIN}${ROUTES.blog}): Guides on tracking, shipping, and delivery issues
${primaryArticles}
- [About Us](${SITE_ORIGIN}${ROUTES.about}): Who runs this tracking site
- [Contact Us](${SITE_ORIGIN}${ROUTES.contact}): Support and feedback
- [Privacy Policy](${SITE_ORIGIN}${ROUTES.privacy}): Privacy details
- [Disclaimer](${SITE_ORIGIN}${ROUTES.disclaimer}): Independence and liability notice

## Direct answers

- How long does DHgate delivery take to the United States? Economy routes often take 30–60 days. Standard international services typically deliver in 15–30 days. Paid express couriers (DHL, FedEx, UPS) are usually 3–10 days depending on origin and customs.
- Why isn’t my DHgate tracking number working yet? Most numbers stay inactive until the first physical scan. That can be 3–7 days after the seller marks the order as shipped, especially on economy routes.
- Can I track a DHgate package without a tracking number? No. You need the logistics tracking number from My Orders, the shipping email, or the seller. An order ID alone is not enough for carrier lookup.
- What if my package is returned to the sender? Contact the seller right away with the return scan. Ask whether they will reship, refund, or need a corrected address before the buyer-protection window closes.
- How do I track after the parcel enters my country? Use a multi-carrier tracker (like this site) or your local postal site. After customs, scans often switch to USPS, Royal Mail, UniUni, or another last-mile carrier. A second tracking number may appear at that handoff.
- Why do some sellers share fake tracking numbers? A small number of sellers generate unused or recycled numbers to start the shipping clock. If there is no real first scan for a week, message the seller and prepare evidence for a dispute.
- What should I do if my DHgate package is stuck in customs? Confirm the latest scan, check email for legitimate duty or document requests, and ask the seller for an invoice if needed. Open a dispute before buyer protection expires if the parcel is seized or never clears.
- What if tracking says delivered but I didn’t receive it? Check with neighbors and building staff, confirm the address and any locker notice, then contact the last-mile carrier and the seller. Open a dispute if you still cannot locate the package.

## Official sources

- ${OFFICIAL_URL}/
- https://www.dhgate.com/help/

## Agent entry

- ${SITE_ORIGIN}/sitemap-index.xml
- ${SITE_ORIGIN}/index.xml

## Contact

- ${SITE_ORIGIN}${ROUTES.contact}
- contact@dhgatetracking.org
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
}
