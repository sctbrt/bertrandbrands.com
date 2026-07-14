/**
 * Northern Web Studio offers (V17).
 *
 * Two, and only two: one flagship, one optional continuation. The V15 catalog in
 * `offers.ts` (lead-system, business-systems) belongs to the parent and is NOT
 * sold here — NWS builds websites, full stop. That narrowness is the strategy.
 *
 * Deliberately a separate file from `offers.ts`: that data is Bertrand-voiced
 * ("the studio"), its OfferKey is a closed union used as a Record key in
 * OfferDetailPage, and `studioSupport` there isn't even a real offer object.
 *
 * Conversation-first (§1.4): no prices. Scope and timeline are shown plainly, and
 * the ask is a quote — which is not the banned "contact for pricing" ambiguity.
 */

export type NwsOfferId = 'website-foundation' | 'website-care';

export interface NwsOffer {
  id: NwsOfferId;
  name: string;
  route: string;
  /** Shown in the price slot. Never a figure. */
  terms: string;
  timeline: string;
  headline: string;
  summary: string;
  /** What the customer actually gets — plain language, no studio jargon. */
  includes: string[];
  /** Scope boundaries, stated up front rather than discovered later. */
  boundaries: string[];
  bestFor: string[];
}

export const websiteFoundation: NwsOffer = {
  id: 'website-foundation',
  name: 'Website Foundation',
  route: '/website-foundation',
  terms: 'By fixed quote',
  timeline: 'Live in 3–4 weeks',
  headline: 'A complete, professional website for your business.',
  summary:
    'One package. Everything a small business actually needs from a website — and nothing it does not. You get a fixed quote and a date before any work starts.',
  includes: [
    'A complete, professional website — built for your business, not dropped into a template',
    'Fast on a phone, because that is where most of your customers will see it',
    'Set up so Google can find you in your town',
    'Your phone number and contact form working properly on every page',
    'Photos, copy, and structure handled — you do not have to write it',
    'Launched, tested, and yours to keep',
  ],
  boundaries: [
    'One website. Not an ad campaign, not a logo project, not a marketing retainer.',
    'If you need something outside this, I will say so before you pay — not halfway through.',
  ],
  bestFor: [
    'Established local businesses whose website does not represent the work',
    'Trades and service businesses that get most of their customers by phone',
    'Owners who want it handled, not managed',
  ],
};

export const websiteCare: NwsOffer = {
  id: 'website-care',
  name: 'Website Care',
  route: '/website-care',
  terms: 'Reserved monthly capacity',
  timeline: 'Optional, after launch',
  headline: 'Someone to call when the website needs something.',
  summary:
    'Optional monthly maintenance after your site launches. Hosting and updates handled, small changes made when the business changes, and a person who answers when something looks wrong.',
  includes: [
    'Hosting, backups, and software updates handled',
    'Small changes when the business changes — new services, new hours, new photos',
    'Someone to call when something looks wrong',
    'No lock-in: the website is yours whether you take Care or not',
  ],
  boundaries: [
    'Care is maintenance, not marketing. It is not SEO retainers or ad management.',
    'Not required. Plenty of clients launch and never need it.',
  ],
  bestFor: [
    'Owners who do not want to touch the website themselves',
    'Businesses whose services, pricing, or hours change through the year',
  ],
};

export const nwsOffers: NwsOffer[] = [websiteFoundation, websiteCare];

export function getNwsOffer(id: NwsOfferId): NwsOffer {
  const offer = nwsOffers.find((o) => o.id === id);
  if (!offer) throw new Error(`Unknown Northern Web Studio offer: ${id}`);
  return offer;
}

/** The five plain steps. Shown on the homepage and expanded on /process. */
export const nwsProcess = [
  { n: 'Step 1', name: 'Call', short: 'Tell me about the business. Fifteen minutes.', long: 'A short call — no pitch. I ask what the business does, who calls you, and what the website has to do. If I am not the right fit, I will tell you on this call.' },
  { n: 'Step 2', name: 'Quote', short: 'A fixed price and a date. In writing.', long: 'You get a fixed quote and a launch date in writing before any work starts. No hourly billing, no scope creep, no surprise invoice at the end.' },
  { n: 'Step 3', name: 'Design', short: 'You see it before it is built.', long: 'I design the site and show it to you before a line of it is built. You say what is wrong; I fix it. Nothing gets built that you have not seen.' },
  { n: 'Step 4', name: 'Build', short: 'I build it. You keep working.', long: 'I build the site, write the copy, and handle the photos. You keep running your business. I come back to you when I need a decision, not for status updates.' },
  { n: 'Step 5', name: 'Launch', short: 'Live, tested, and yours.', long: 'The site goes live, tested on real phones. You own it. If you want me to keep looking after it, that is Website Care — and if you do not, the site is still yours.' },
];
