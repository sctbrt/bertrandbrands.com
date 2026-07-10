# V16 Port — Title/Meta Spec (price-free, conversation-first)

The six URLs that survive the port keep their own addresses and get these heads.
Rules: no dollar amounts anywhere (Jul 8 decision), no em dashes, buyer language on
search-facing surfaces (the §23 demand-capture exemption), 50-60 char titles,
~150-155 char descriptions.

## / (homepage)
- **Title (keep):** Sudbury Website Design & Business Systems | Bertrand Brands
- **Description (replace — current one is fine but generic):**
  Websites, lead systems, and business tools for Sudbury trades and service businesses.
  One person, start to finish. Fixed quotes in writing, no hourly billing.
- **Schema:** ProfessionalService + areaServed (existing) + **FAQPage** using the five
  homepage questions (wire through FAQ.astro's schema option).

## /services
- **Title:** Web Design Services for Sudbury Businesses | Bertrand Brands
- **Description:** Three clear scopes: Website Foundation, Website + Lead System, and
  Custom Business Systems. Scoped to your business and quoted in writing before work starts.
- Currently: "Sudbury Web Design Services & Pricing" + dollar amounts. Both must go.

## /services/website-foundation
- **Title (keep):** Website Foundation for Sudbury Businesses | Bertrand Brands
- **Description:** A credible website that explains the work, loads fast, and makes
  calling easy. Local SEO groundwork included. Scoped and quoted in writing for Sudbury
  service businesses.

## /services/lead-system
- **Title (keep):** Website + Lead System for Sudbury Businesses | Bertrand Brands
- **Description:** Quote requests, booking, tracking, and follow-up shaped into one path.
  Every call, form, and email lands in one place. Nothing gets missed.

## /services/business-systems
- **Title (keep):** Custom Business Systems for Sudbury Businesses | Bertrand Brands
- **Description:** Private portals and internal tools for jobs, records, tasks, documents,
  and team visibility. Built around the way your Sudbury business actually works.

## /sudbury
- **Title (keep):** Sudbury Website Design for Service Businesses | Bertrand Brands
- **Description:** Sudbury web design for contractors, trades, clinics, and local service
  businesses. Fixed scope, a clear quote in writing, typically launched in weeks.

## Port-time cleanup (from the Jul 10 audit)
- offers.ts price fields: stop rendering them publicly (data may stay for internal use)
- 13 legacy wrappers (/build*, /transform*, /care*, /compare): convert to real 301s,
  killing the redirect-then-canonical two-hop
- /group: add to sitemap.xml or leave out deliberately (decide once)
- Keep: robots.txt, sitemap (privacy removed Jul 10), X-Robots-Tag on /brand-explore +
  /brand-assets (added Jul 10), webdriver intro skip (added Jul 10)
