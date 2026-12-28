/**
 * BB-Web-02 content. The single file Scott edits.
 *
 * Plain text only. Every string here lands on the page as written, so the
 * copy rules apply: short sentences, second person, no agency language, and
 * no em dashes or en dashes anywhere (the build fails if one gets in).
 *
 * Decisions locked Sep 13 2026:
 * D1 headline approved as drafted. D2 ladder renamed, fixed pricing carried
 * over from BB-Web-01. D3 trades lead.
 *
 * Addendum A, Dec 13 2026: D4 changed. NCP Electrical is named and leads the
 * proof, with its own case study (Mike Fulcher approved). Scott's job as
 * NCP's office manager is the point of the story: an embedded brand partner.
 * Nothing about NCP's customers, staff or money goes in this file; the build
 * stops if a price, phone number, email, address or job number gets in.
 *
 * Links are written as if the site were at the root: '/work' for a page,
 * '#start' for a homepage section. The build adds the preview address.
 */

export const site = {
  name: 'Bertrand Brands',
  group: 'Bertrand Group [Canada]',
  place: 'Greater Sudbury, Ontario',
  /** D8: an email link, no form at v1. Confirm this is the address to use. */
  email: 'hello@bertrandgroup.ca',
  year: 2026,
  version: 'V20 / Gate 3, Addendum A Gate 4 draft',
};

export const nav = {
  /** All links show on wide screens. One marked onPhone also shows on a phone, beside the Start button. */
  links: [
    { href: '#gap', label: 'Brand' },
    { href: '#help', label: 'Help' },
    { href: '#proof', label: 'Proof' },
    { href: '/work', label: 'Work', onPhone: true },
    { href: '#start', label: 'Start' },
  ] as { href: string; label: string; onPhone?: boolean }[],
  cta: { label: 'Start', href: '#start' },
};

export const hero = {
  eyebrow: 'Bertrand Brands, Greater Sudbury',
  headline: 'A brand is what your business decides on purpose. Most businesses never decide.',
  subhead:
    'I help trades and small businesses in Northern Ontario look like what they actually are, to the customers who hire them and the people they want to hire.',
  primaryCta: { label: 'Start a conversation', href: '#start' },
  secondaryCta: { label: 'See the work', href: '#proof' },
};

export const gap = {
  index: '01',
  label: 'The gap',
  heading: 'What most businesses have instead',
  items: [
    'A logo someone\'s nephew made in 2011.',
    'A name that says nothing about what you do or where.',
    'A truck, a website, a business card, and a Facebook page that were each designed by a different person in a different year.',
    'A job posting copied from a template, sent to the same three boards, getting the same three applicants.',
  ],
  closing: 'None of that is a brand. It is just what happened.',
};

export const twoAudiences = {
  index: '02',
  label: 'Two audiences',
  heading: 'Your brand has two audiences. You probably only built it for one.',
  left: {
    title: 'The people who buy from you.',
    body: 'What they see: the truck, the quote, the site, the invoice, how the phone gets answered. Whether it all looks like the same company.',
  },
  right: {
    title: 'The people who work for you, or might.',
    body: 'What they see: the job posting, the careers page, the first week, the uniform, the Facebook page, what your crew says about you at the supply counter. Whether any of it says "this is a place worth working."',
  },
  closing: 'Same brand. Same decisions. Most studios only design for the first audience. I have run the second.',
};

export interface Offer {
  id: string;
  name: string;
  summary: string;
  /** Max five render. A sixth onward is dropped with a build warning. */
  deliverables: string[];
  for: string;
  /** Omit to render no price. */
  price?: string;
  featured?: boolean;
  /** One line under the offer, linking to proof of it. */
  seeAlso?: { label: string; href: string };
}

export const help = {
  index: '03',
  label: 'How I help',
  heading: 'Three ways to work together',
  ctaPrefix: 'Ask about',
  offers: [
    {
      id: 'foundation',
      name: 'Foundation',
      summary: 'Decide what the business is, then make everything look like it.',
      deliverables: [
        'A name that means something',
        'A mark',
        'A colour and type system you can maintain without me',
        'The first applications: truck, site, quote template, business card',
      ],
      for: 'A business that has never decided, or whose defaults are costing them work.',
      price: '$2,500 CAD',
      featured: true,
    },
    {
      id: 'employer-brand',
      name: 'Employer brand',
      summary: 'The same brand, facing the people you want to hire.',
      deliverables: [
        'A careers page and job postings that sound like you',
        'A written answer to "why should an apprentice pick us"',
        'A first-week onboarding kit',
        'A hiring process a busy owner can actually run',
      ],
      for: 'A business that is hiring, or losing people, and cannot say why anyone should stay.',
      price: 'From $5,000 CAD',
      seeAlso: { label: 'See how this works at NCP Electrical', href: '/work/ncp-electrical' },
    },
    {
      id: 'care',
      name: 'Care',
      summary: 'Someone keeps it consistent after it is built. Monthly.',
      deliverables: [
        'New collateral as the business needs it',
        'Social templates',
        'Site updates',
        'Seasonal job postings',
      ],
      for: 'A business that has a brand and no one to keep it consistent.',
      price: 'From $350/month CAD',
    },
  ] as Offer[],
};

/** Only NCP Electrical may be Client; the build stops if anything else is. */
export type ProofTag = 'Client' | 'Concept' | 'In-house';

export interface ProofCardContent {
  slug: string;
  name: string;
  descriptor: string;
  tag: ProofTag;
  /** Path under /public. Missing renders a surface-2 block with the name. */
  thumbnail?: string;
  /** Where the card's name links to. */
  href?: string;
}

export const proof = {
  index: '04',
  label: 'Proof',
  heading: 'Work',
  /** The top slot: NCP Electrical, the one client case study. */
  teaser: {
    slug: 'ncp-electrical',
    image: 'IMG-06' as ImageCode,
    eyebrow: 'Case study: NCP Electrical',
    headline: 'From no brand to 3 to 5 leads a week',
    line: 'A Sudbury electrical contractor, branded from the inside out.',
    link: { label: 'Read the case study', href: '/work/ncp-electrical' },
  },
  /** Below the teaser. Concept or In-house only: NCP is the one client. */
  cards: [
    {
      slug: 'dayhouse',
      name: 'Dayhouse',
      descriptor: 'Behavioral cafe brand: DNA, pricing logic, menu rules.',
      tag: 'Concept',
    },
    {
      slug: 'il-pomo',
      name: 'Il Pomo',
      descriptor: 'Modern Italian-American pasta house: menu, layout, business plan.',
      tag: 'Concept',
    },
    {
      slug: 'colour-system',
      name: 'Bertrand Brands colour system',
      descriptor: 'Fixed Constraints 02, the system this site is built on.',
      tag: 'In-house',
    },
  ] as ProofCardContent[],
  disclaimer:
    'Concepts are unbuilt ventures developed inside Bertrand Group. They are shown for thinking, not as client work.',
};

export const start = {
  index: '05',
  label: 'Start',
  heading: 'One conversation, no pitch',
  body: 'Tell me what your business is and what is not working. If I can help, I will say how and what it costs. If I cannot, I will say that too.',
  cta: { label: 'Email Scott' },
  subjectPrefix: 'Bertrand Brands',
};

/* ------------------------------------------------------------------------
   Addendum A: the Work page and the NCP Electrical case study.
   The case study PDF is made from this same copy, so the two always match.
   ------------------------------------------------------------------------ */

/** The Work page (/work). Featured work first; more cards can be added later. */
export const workPage = {
  title: 'Work | Bertrand Brands',
  heading: 'Work',
  intro: 'Brands built to hold up in the real business.',
  featured: [
    {
      slug: 'ncp-electrical',
      name: 'NCP Electrical',
      summary: 'A Sudbury electrical contractor, branded from the inside out.',
      tags: ['Identity', 'Website', 'Fleet', 'Documents'],
      image: 'IMG-01' as ImageCode,
      href: '/work/ncp-electrical',
      linkLabel: 'Read the case study',
    },
  ],
  /** Heading over the Concept and In-house cards, which come from the proof list above. */
  othersHeading: 'Concepts and in-house work',
};

/** The case study page (/work/ncp-electrical), top to bottom in eight blocks. */
export const caseStudy = {
  title: 'NCP Electrical case study | Bertrand Brands',
  description:
    "How Bertrand Brands built NCP Electrical's brand from inside the business: identity, website, trucks and quotes, and 3 to 5 new leads a week.",
  /** Also the picture shown when the page is shared. */
  shareImage: 'IMG-01' as ImageCode,

  // 1. Hero
  hero: {
    eyebrow: 'Case study',
    headline: 'NCP Electrical: a brand built from inside the business',
    image: 'IMG-01' as ImageCode,
  },

  // 2. Quick facts
  facts: [
    { label: 'Client', value: 'NCP Electrical, Greater Sudbury, Ontario' },
    { label: 'Industry', value: 'Electrical contracting' },
    { label: 'Scope', value: 'Brand identity, website, Google Business Profile, fleet wrap and merch, quotes and rate sheets' },
    { label: 'Relationship', value: "Embedded brand partner. I also run NCP's office." },
  ],

  // 3. The starting point
  startingPoint: {
    heading: 'The starting point',
    paragraphs: [
      'NCP Electrical grew out of Nickel City Properties, and the only logo it had still belonged to that older business. As an electrical contractor, NCP had no identity of its own: no website, no Google listing and no reviews. New customers found it through word of mouth or not at all.',
    ],
  },

  // 4. Working from the inside (the pull out, the page's main argument)
  inside: {
    heading: 'Working from the inside',
    paragraphs: [
      "Most brand projects end at handoff. This one didn't, because I work at NCP. As office manager I write the quotes, send the invoices, field the service calls and help hire the crew. Every piece of the brand gets used in the real business, every day, and gets fixed when it doesn't hold up.",
      "That's how I want to work with every client: learn how the business actually runs first, then build a brand that fits it.",
    ],
  },

  // 5. What I built
  built: {
    heading: 'What I built',
    parts: [
      {
        heading: 'A distinct identity',
        body: "A monogram and a full set of lockups, built around an isometric cyan lattice with orange accents. The lattice is the signature: it makes NCP recognizable even when the name isn't visible.",
        images: ['IMG-02', 'IMG-03'] as ImageCode[],
      },
      {
        heading: 'Website and Google',
        body: 'ncpelectrical.ca gives NCP a professional front door, with a contact form that sends leads straight to the office. A new Google Business Profile puts NCP in local search, and a short link, ncpelectrical.ca/review, makes it easy for happy customers to leave a review.',
        images: ['IMG-04', 'IMG-05'] as ImageCode[],
      },
      {
        heading: 'Trucks and merch',
        body: 'A fleet wrap designed so you can spot an NCP truck on the road before you read the name. Hats and patches carry the same mark onto the crew.',
        images: ['IMG-06', 'IMG-07'] as ImageCode[],
      },
      {
        heading: 'Business documents',
        body: "Branded quotes and rate sheets that look as considered as the truck. Scope and pricing are laid out clearly, so customers know what they're paying for, and NCP reads as the established contractor it is.",
        images: ['IMG-08'] as ImageCode[],
      },
    ],
  },

  // 6. Results
  results: {
    heading: 'Results',
    stats: [
      { figure: '0 to growing', line: 'Google reviews, starting from none' },
      { figure: '3 to 5', line: 'new leads a week from the website, mostly the contact form, the rest by phone' },
      { figure: 'Listed', line: 'a findable business on Google where there was none' },
      { figure: '1 brand', line: 'consistent across trucks, crew, website and every quote' },
    ],
  },

  // 7. Call to action. The main button is the same email link as the homepage (D8).
  cta: {
    heading: 'What this could mean for your business',
    body: "If you run a trade or a local service business, your brand has to work on a truck door, a quote, a Google listing and a job site, not just on a business card. I build brands that hold up in all of those places, because I've done it from the inside.",
    primary: { label: 'Email Scott', emailTopic: 'NCP case study' },
    secondary: { label: 'Download the case study (PDF)' },
  },

  // 8. Next link
  next: { label: 'Back to all work', href: '/work' },

  // The PDF only. Its last page carries the email (D8, the same label as the
  // button above) and the address of this page.
  pdf: {
    urlLabel: 'Read it online',
    url: 'bertrandbrands.ca/work/ncp-electrical',
  },
};

/**
 * The eight NCP images (Addendum A image list). Scott supplies every one;
 * until a file is placed, the page shows a grey box of the right shape.
 * Alt text is read aloud by screen readers: describe the picture, no dashes.
 * The alt text below is drafted from the image list and gets checked
 * against each real picture when it arrives.
 */
export interface CaseImage {
  /** The file name Scott supplies. */
  file: string;
  /** Width to height. The grey box follows it. */
  ratio: string;
  /** Smallest size that stays sharp, in pixels, width then height. */
  min: [number, number];
  /** What the picture should show (from the image list). */
  shows: string;
  alt: string;
}

export const ncpImages = {
  'IMG-01': {
    file: 'ncp-hero.jpg',
    ratio: '16:9',
    min: [2400, 1350],
    shows: 'Hero: the NCP lattice with the monogram, or the wrapped truck',
    alt: 'The NCP Electrical monogram on its cyan lattice',
  },
  'IMG-02': {
    file: 'ncp-identity-lockups.png',
    ratio: '4:3',
    min: [1600, 1200],
    shows: 'Monogram and primary lockup on dark and light',
    alt: 'The NCP Electrical monogram and primary lockup, shown on a dark and a light background',
  },
  'IMG-03': {
    file: 'ncp-identity-lattice.png',
    ratio: '4:3',
    min: [1600, 1200],
    shows: 'Isometric cyan lattice with orange accents, including the globe version',
    alt: 'The isometric NCP lattice in cyan with orange accents, including the globe version',
  },
  'IMG-04': {
    file: 'ncp-website.png',
    ratio: '16:10',
    min: [2400, 1500],
    shows: 'ncpelectrical.ca homepage, desktop and phone',
    alt: 'The ncpelectrical.ca homepage on a desktop screen and on a phone',
  },
  'IMG-05': {
    file: 'ncp-google-profile.png',
    ratio: '4:5',
    min: [1200, 1500],
    shows: 'Google Business Profile listing, private details removed',
    alt: "NCP Electrical's Google Business Profile listing",
  },
  'IMG-06': {
    file: 'ncp-truck.jpg',
    ratio: '3:2',
    min: [2400, 1600],
    shows: 'The wrapped fleet truck',
    alt: 'An NCP Electrical truck in the lattice fleet wrap',
  },
  'IMG-07': {
    file: 'ncp-merch.jpg',
    ratio: '1:1',
    min: [1500, 1500],
    shows: 'Hat and patch',
    alt: 'A crew hat and a patch carrying the NCP mark',
  },
  'IMG-08': {
    file: 'ncp-documents.png',
    ratio: '4:5',
    min: [1200, 1500],
    shows: 'One branded quote and the rate sheet header, private details blurred',
    alt: 'A branded NCP quote and the header of its rate sheet, with private details blurred',
  },
} satisfies Record<string, CaseImage>;

export type ImageCode = keyof typeof ncpImages;

/** mailto with a pre-filled subject. Offer name or "General". */
export function mailto(topic: string = 'General'): string {
  const subject = `${start.subjectPrefix}: ${topic}`;
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;
}
