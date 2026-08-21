export type OfferKey = 'website-foundation' | 'lead-system' | 'business-systems';

export interface StudioOffer {
  id: OfferKey;
  name: string;
  shortName: string;
  route: string;
  legacyRoute: string;
  intakeHref: string;
  accent: string;
  accentRgb: string;
  price: string;
  priceValue: number;
  timeline: string;
  eyebrow: string;
  headline: string;
  summary: string;
  bestFor: string[];
  outcomes: string[];
  process: string[];
  boundaries: string[];
  featured?: boolean;
}

export const studioOffers: StudioOffer[] = [
  {
    id: 'website-foundation',
    name: 'Website Foundation',
    shortName: 'Website',
    route: '/services/website-foundation',
    legacyRoute: '/build',
    intakeHref: '/intake?service=website-foundation',
    accent: '#C97B1E',
    accentRgb: '201, 123, 30',
    price: '$2,500 CAD',
    priceValue: 2500,
    timeline: '3–4 weeks',
    eyebrow: 'The clear first step',
    headline: 'A credible website for a Sudbury business customers can understand quickly.',
    summary: 'A complete website for Sudbury and Northern Ontario service businesses that need to look established, explain the work clearly, and make calling or requesting a quote obvious.',
    bestFor: [
      'Sudbury owner-operated service businesses',
      'Trades, clinics, contractors, and local teams relying on referrals, Facebook, or Google',
      'Companies replacing an outdated or improvised website',
    ],
    outcomes: [
      'Custom 4–6 page website',
      'Mobile-first design and development',
      'Clear services, proof, FAQ, and call path',
      'Contact form and basic lead routing',
      'Local SEO, analytics, and Google-ready foundation',
      'Content shaping and light brand refinement',
    ],
    process: [
      'Business and content intake',
      'Structure and visual direction',
      'Design and development',
      'Review, polish, and launch',
    ],
    boundaries: [
      'One clear scope and two review rounds',
      'No custom software, CRM, or automation',
      'New identity systems and photography are separate',
    ],
    featured: true,
  },
  {
    id: 'lead-system',
    name: 'Website + Lead System',
    shortName: 'Lead System',
    route: '/services/lead-system',
    legacyRoute: '/transform',
    intakeHref: '/intake?service=lead-system',
    accent: '#7C3AED',
    accentRgb: '124, 58, 237',
    price: 'From $5,000 CAD',
    priceValue: 5000,
    timeline: '5–8 weeks',
    eyebrow: 'Website plus customer flow',
    headline: 'Turn interest into organized, qualified inquiries.',
    summary: 'A larger website for Sudbury service businesses with quote intake, booking, tracking, and follow-up designed as one connected customer journey.',
    bestFor: [
      'Businesses ready to generate leads consistently',
      'Teams losing inquiries between contact and follow-up',
      'Companies preparing to advertise or expand',
    ],
    outcomes: [
      'Custom 6–10 page website',
      'Structured quote, intake, or booking flow',
      'Lead qualification and routing logic',
      'CRM setup or integration',
      'Automated acknowledgement and follow-up',
      'Analytics and conversion event tracking',
    ],
    process: [
      'Demand and customer-flow diagnosis',
      'Content, UX, and system direction',
      'Design, development, and integration',
      'QA, measurement setup, and launch',
    ],
    boundaries: [
      'Third-party software fees are separate',
      'Complex data migration is scoped separately',
      'Advertising management is not included',
    ],
  },
  {
    id: 'business-systems',
    name: 'Custom Business Systems',
    shortName: 'Business Systems',
    route: '/services/business-systems',
    legacyRoute: '/care',
    intakeHref: '/intake?service=business-systems',
    accent: '#2563EB',
    accentRgb: '37, 99, 235',
    price: 'From $8,500 CAD',
    priceValue: 8500,
    timeline: '8–16 weeks',
    eyebrow: 'Operational infrastructure',
    headline: 'Turn scattered admin into a private back-office system.',
    summary: 'Custom portals and operational systems for Sudbury and Northern Ontario operators who need jobs, customers, tasks, documents, and notes organized in one branded place.',
    bestFor: [
      'Growing teams running work through texts, spreadsheets, inboxes, and paper notes',
      'Service businesses that need one place to track jobs, records, tasks, and documents',
      'Operators who want better visibility before hiring full-time administrative help',
    ],
    outcomes: [
      'Private branded portal shaped around the business',
      'Dashboard for active work, records, tasks, and recent updates',
      'Client, contact, job, project, document, and note structure',
      'Simple roles and secure user access',
      'Configurable labels, statuses, and module names',
      'Documentation, launch support, and team onboarding',
    ],
    process: [
      'Operational discovery and current-system review',
      'Module map, data structure, and interface prototype',
      'Phased build of the core portal foundation',
      'Launch, training, and stabilization',
    ],
    boundaries: [
      'Scope is fixed after discovery',
      'Advanced accounting, payroll, inventory, and complex automation are later phases',
      'Infrastructure, storage, authentication, and vendor costs are separate',
    ],
  },
];

export const studioSupport = {
  name: 'Ongoing Studio Support',
  route: '/services#support',
  intakeHref: '/intake?service=ongoing-support',
  price: 'From $350/month CAD',
  summary: 'After launch, Sudbury and remote clients can reserve monthly capacity for maintenance, improvements, landing pages, and systems work.',
  points: [
    'Defined monthly capacity',
    'Async request queue',
    'Documented releases',
    'Priority based on active needs',
  ],
};

export function getOffer(id: OfferKey): StudioOffer {
  const offer = studioOffers.find((item) => item.id === id);
  if (!offer) throw new Error(`Unknown offer: ${id}`);
  return offer;
}
