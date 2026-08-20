/**
 * Brand registry — the parent-platform seam (V17).
 *
 * Bertrand Brands is the parent/holding company. Northern Web Studio is the first
 * public-facing business unit operated by it, and it owns the site root: NWS pages
 * live at `/`, `/website-foundation`, `/work`… so `northernwebstudio.ca` serves them
 * with no rewrite. Bertrand Brands lives at `/bertrand-brands`.
 *
 * Every brand-bound fact that used to be hardcoded in BaseLayout / headers / schema
 * belongs here. Adding a second business unit later should mean adding an entry to
 * this file plus a page tree — not editing the layout again.
 */

export type BrandId = 'bertrand-brands' | 'northern-web-studio';

export interface Brand {
  id: BrandId;
  /** Public-facing name, as a customer would say it. */
  name: string;
  /** Absolute origin this brand's canonicals and OG URLs are built from. */
  origin: string;
  /** Site root for this brand's pages, relative to the deployed project. */
  base: string;
  /** Shown in the footer / legal pages only. Empty for the parent itself. */
  legalLine: string;
  phone: string;
  /** tel: href form. */
  phoneHref: string;
  email: string;
  ogImage: string;
  ogImageAlt: string;
  /** value for <html data-theme> — NWS is the daylight brand, Bertrand is dark-only. */
  theme: 'dark' | 'light';
  /** <meta name="theme-color"> */
  themeColor: string;
  /** iOS home-screen title. */
  appleTitle: string;
  /** <html data-brand> — the CSS scoping hook (mirrors the existing data-theme mechanism). */
  brandAttr: string;
  nav: { href: string; label: string }[];
}

export const bertrandBrands: Brand = {
  id: 'bertrand-brands',
  name: 'Bertrand Brands',
  origin: 'https://bertrandbrands.ca',
  base: '/bertrand-brands',
  legalLine: '',
  phone: '(705) 413-3705',
  phoneHref: 'tel:+17054133705',
  email: 'hello@bertrandgroup.ca',
  ogImage: 'https://bertrandbrands.ca/og-image.png',
  ogImageAlt: 'Bertrand Brands | Brand & Web Systems',
  // V18: light. The homepage set this direction and the subpages follow it, so the
  // dark-only lock from V16 is retired. The light palette in tokens.css is aligned
  // to public/styles/home.css — change them together or the site splits in two.
  theme: 'light',
  themeColor: '#F7F6F3',
  appleTitle: 'BG Brands',
  brandAttr: 'bb',
  nav: [
    { href: '/services', label: 'Services' },
    { href: '/work', label: 'Work' },
    { href: '/bertrand-brands#about', label: 'About' },
  ],
};

export const northernWebStudio: Brand = {
  id: 'northern-web-studio',
  name: 'Northern Web Studio',
  origin: 'https://northernwebstudio.ca',
  base: '',
  legalLine: 'Northern Web Studio is operated by Bertrand Brands.',
  phone: '(705) 413-3705',
  phoneHref: 'tel:+17054133705',
  email: 'hello@northernwebstudio.ca',
  ogImage: 'https://northernwebstudio.ca/og-northern-web-studio.png',
  ogImageAlt: 'Northern Web Studio — professional websites for Northern Ontario small businesses',
  theme: 'light',
  themeColor: '#FAF7F1',
  appleTitle: 'Northern Web Studio',
  brandAttr: 'nws',
  nav: [
    { href: '/website-foundation', label: 'Website Foundation' },
    { href: '/website-care', label: 'Website Care' },
    { href: '/work', label: 'Work' },
    { href: '/process', label: 'Process' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
  ],
};

export const brands: Record<BrandId, Brand> = {
  'bertrand-brands': bertrandBrands,
  'northern-web-studio': northernWebStudio,
};

/** Build an absolute canonical for a brand. `path` is root-relative, e.g. '/work'. */
export function canonical(brand: Brand, path = '/'): string {
  const clean = path === '/' ? '' : path.replace(/\/$/, '');
  return `${brand.origin}${clean}`;
}

/**
 * Hostnames that count as "production" for analytics. Both brands are served from
 * the same Vercel project, so the allowlist in BaseLayout must cover both origins —
 * otherwise NWS silently records nothing.
 */
export const PROD_HOSTS = [
  'bertrandbrands.ca',
  'www.bertrandbrands.ca',
  'northernwebstudio.ca',
  'www.northernwebstudio.ca',
];
