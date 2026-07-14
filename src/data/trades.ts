// Phase 5 trade-specific demand landers (/websites-for-{trade}-sudbury).
// Buyer-language SEO copy (§23 demand-capture exemption). Rendered by
// src/components/TradeLanderPage.astro. The offer is always the Website Foundation.

export interface TradeLander {
  slug: string;
  trade: string;      // plural lowercase noun as it reads mid-sentence
  tradeCap: string;
  title: string;
  metaDescription: string;
  ogTitle: string;
  ogDescription: string;
  kicker: string;
  headline: string;
  heroSummary: string;
  proofHeading: string;
  proofFraming: string;
  whyCall: string[];
  closeHeading: string;
}

export const tradeLanders: TradeLander[] = [
  {
    slug: 'websites-for-electricians-sudbury',
    trade: 'electricians',
    tradeCap: 'Electricians',
    title: 'Websites for Electricians in Sudbury | Northern Web Studio',
    metaDescription: 'Website design for Sudbury electricians. A complete Website Foundation that explains panel upgrades, renovations, and service work, and makes calling or requesting a quote easy on mobile.',
    ogTitle: 'Websites for Electricians in Sudbury',
    ogDescription: 'A complete, fixed-scope website that makes a Sudbury electrical contractor look established and makes the next step obvious for residential and commercial customers.',
    kicker: 'Sudbury electrician websites & local SEO',
    headline: 'A proper website for a Sudbury electrical contractor ready to look established.',
    heroSummary: 'A complete website for Sudbury electricians that explains the work clearly, from panel upgrades and renovations to service calls, and makes calling or requesting a quote obvious.',
    proofHeading: 'A local electrical contractor turned into a clearer web presence.',
    proofFraming: 'NCP Electrical is a Greater Sudbury electrical contractor we moved from a placeholder “coming soon” page to a credible website that explains their work.',
    whyCall: [
      'Homeowners and property managers can see that you handle licensed, ESA-inspected work before they call, message, or ask for a quote.',
      'The site can lay out your services plainly, panel upgrades, renovation and new-build wiring, and residential and commercial service, so people reach out for the right job.',
      'Your website supports how electrical work already gets found in Sudbury: referrals, Google searches, Facebook, truck lettering, and word of mouth.',
      'When someone needs an electrician on their phone, calling or requesting a quote is the obvious next step, not a hunt through a dated page.',
    ],
    closeHeading: 'Have a Sudbury electrical business that needs a clearer website?',
  },
  {
    slug: 'websites-for-plumbers-sudbury',
    trade: 'plumbers',
    tradeCap: 'Plumbers',
    title: 'Websites for Plumbers in Sudbury | Northern Web Studio',
    metaDescription: 'A complete website for Sudbury plumbers. Show your service area, explain drain, water heater, and emergency work, and make calling or booking a quote obvious. By fixed quote.',
    ogTitle: 'Websites for Plumbers in Sudbury',
    ogDescription: 'A Website Foundation for Sudbury plumbers that need a credible website, clear service list, and an obvious call path for emergency and scheduled work.',
    kicker: 'Sudbury plumber websites & local SEO',
    headline: 'A website for a Sudbury plumber that customers can trust when the water is running.',
    heroSummary: 'A complete website for Sudbury plumbers that lists the work clearly, shows the areas you cover, and makes calling for an emergency or a scheduled quote the obvious next step.',
    proofHeading: 'A local trades business turned into a clearer web presence.',
    proofFraming: 'NCP Electrical is a Greater Sudbury electrical contractor, not a plumber, but it shows the same Website Foundation a fellow local trades business would get: a placeholder page turned into a credible, clearly structured website.',
    whyCall: [
      'A customer with a leak or a backed-up drain can see that you handle their exact problem before they call, instead of scrolling past you.',
      'Your website supports how plumbers actually get found here: referrals, repeat customers, Google searches, Facebook, and the number on the truck.',
      'Clear pages for emergency service, drains and sewers, water heaters, renovations, and residential and commercial work give Google better local signals across Greater Sudbury.',
      'Calling is one obvious tap on mobile, because most plumbing customers are searching from a phone in the middle of the problem.',
    ],
    closeHeading: 'Run a Sudbury plumbing business that needs a clearer website?',
  },
  {
    slug: 'websites-for-general-contractors-sudbury',
    trade: 'general contractors',
    tradeCap: 'General Contractors',
    title: 'General Contractor Websites in Sudbury | Northern Web Studio',
    metaDescription: 'Website design for Sudbury general contractors. A complete website that shows your past renovations, builds, and additions clearly and makes homeowners comfortable calling you.',
    ogTitle: 'Websites for General Contractors in Sudbury',
    ogDescription: 'A complete website for Greater Sudbury general contractors — show your work, explain your process, and make it easy for homeowners to reach you about a project.',
    kicker: 'Sudbury general contractor websites & local SEO',
    headline: 'A proper website for a Sudbury general contractor homeowners can trust with a big job.',
    heroSummary: 'A complete website for Greater Sudbury general contractors that shows the renovations, additions, and custom builds you have finished, explains how you work, and makes it easy for a homeowner to start a conversation about their project.',
    proofHeading: 'A local referral business turned into a clearer web presence.',
    proofFraming: 'NCP Electrical is a fellow Greater Sudbury trades contractor we moved from a placeholder page to a credible website — the same Website Foundation a general contractor would get.',
    whyCall: [
      'A homeowner deciding who to trust with a renovation or addition can see your finished work and understand how you run a project before they ever call.',
      'Your website supports how contractors already get hired here: referrals, word of mouth, Google searches, Facebook, job signs, and the truck in the driveway.',
      'A clear project gallery and plain description of the work you take on lets you attract the jobs you want and screen out the ones you don’t.',
      'The page structure gives Google clearer local signals for renovation, addition, and custom-build searches across Greater Sudbury and nearby Northern Ontario.',
    ],
    closeHeading: 'Have a Sudbury contracting business that needs a website homeowners take seriously?',
  },
  {
    slug: 'websites-for-hvac-companies-sudbury',
    trade: 'HVAC companies',
    tradeCap: 'HVAC Companies',
    title: 'HVAC Company Websites in Sudbury | Northern Web Studio',
    metaDescription: 'Website design for Sudbury HVAC companies. A complete Website Foundation that explains furnace, heat pump, and AC work and makes booking a service call clear on any phone.',
    ogTitle: 'Website Design for Sudbury HVAC Companies',
    ogDescription: 'A Website Foundation for Sudbury HVAC companies that need to look established, explain heating and cooling work, and make the service call obvious.',
    kicker: 'Sudbury HVAC website design & local SEO',
    headline: 'A proper website for a Sudbury HVAC company customers trust when the heat goes out.',
    heroSummary: 'A complete website for Sudbury HVAC companies that need to look established, explain furnace, heat pump, and AC work plainly, and make booking a service call obvious. Fixed scope, launched in 3–4 weeks, quoted after a short call.',
    proofHeading: 'A fellow Greater Sudbury trade, built into a clearer web presence.',
    proofFraming: 'NCP Electrical is a Greater Sudbury electrical contractor, not an HVAC company, but it is the same Website Foundation an HVAC company would get: a fellow trade moved from a placeholder page to a credible website.',
    whyCall: [
      'Customers can see that you handle furnaces, heat pumps, and AC, and understand your maintenance plans before they ever call.',
      'When a furnace quits on a cold Northern Ontario night, the website makes the emergency service call obvious instead of sending people to a competitor.',
      'The page structure gives Google clearer local signals for heating and cooling searches across Greater Sudbury, New Sudbury, Val Caron, and the outlying communities.',
      'It supports how people already find an HVAC company here: referrals, Google searches, Facebook, and the truck in the driveway.',
    ],
    closeHeading: 'Run a Sudbury HVAC company that needs a clearer website?',
  },
];

export function getTrade(slug: string): TradeLander {
  const found = tradeLanders.find((item) => item.slug === slug);
  if (!found) throw new Error(`Unknown trade lander: ${slug}`);
  return found;
}
