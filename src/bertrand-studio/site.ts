/**
 * Bertrand Studio facts used across the site. One place, so a number or an address never differs
 * between the header, the buttons, the call bar and the structured data.
 */
export const studio = {
  name: 'Bertrand Studio',
  tagline: 'Websites and apps for trades and service businesses',
  parent: 'Bertrand Group Canada',
  place: 'Greater Sudbury, Ontario',
  origin: 'https://bertrandstudio.ca',
  phone: { href: 'tel:+17054133705', label: '(705) 413-3705', schema: '+1-705-413-3705' },
  email: 'hello@bertrandgroup.ca',
  founder: 'Scott Bertrand',
  /** Existing clients sign in here. It keeps its old address until the portal itself moves. */
  portal: 'https://clients.bertrandbrands.ca',
};

export const routes = {
  home: '/',
  websites: '/websites',
  apps: '/apps',
  work: '/work/ncp-electrical',
  quote: '/quote',
  privacy: '/privacy',
};

/** Header links, in order. */
export const nav = [
  { href: routes.websites, label: 'Websites' },
  { href: routes.apps, label: 'Apps' },
  { href: routes.work, label: 'Work' },
  { href: '/#about', label: 'About' },
];

/** The four trade pages people land on from a search. Slugs were chosen by Scott (Jul 2026); do not rename. */
export const tradeLinks = [
  { href: '/websites-for-electricians-sudbury', label: 'Electricians' },
  { href: '/websites-for-plumbers-sudbury', label: 'Plumbers' },
  { href: '/websites-for-general-contractors-sudbury', label: 'General contractors' },
  { href: '/websites-for-hvac-companies-sudbury', label: 'HVAC companies' },
];

/** Google Ads and Analytics run only on the real address, never on previews or a laptop. */
export const analytics = {
  hosts: ['bertrandstudio.ca', 'www.bertrandstudio.ca'],
  ads: 'AW-17925090292',
  ga: 'G-CFMDTBXNV7',
  leadLabel: 'AW-17925090292/3B0-CJDv6vUbEPTXrONC',
  contactLabel: 'AW-17925090292/ueyZCPOf6_UbEPTXrONC',
};

/** Where the quote form posts. Same Formspree form the old site used, so leads keep arriving in the same inbox. */
export const FORM_ACTION = 'https://formspree.io/f/xnjjgoay';
