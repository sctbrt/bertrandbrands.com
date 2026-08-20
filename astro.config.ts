import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';

export default defineConfig({
  output: 'static',
  adapter: vercel(),
  site: 'https://bertrandbrands.ca',
  trailingSlash: 'never',
  build: {
    format: 'file',
  },
  vite: {
    css: {
      devSourcemap: true,
    },
  },
  redirects: {
    // V18: Bertrand Brands owns the root again. The V17 NWS pages that lived at
    // /about, /process and /contact are gone; these paths return to homepage
    // anchors, which is what they were before V17. /process has no section of its
    // own on the new homepage — "how I work" is the four rules in the About band.
    '/about': { destination: '/#about', status: 302 },
    '/process': { destination: '/#about', status: 302 },
    '/how-it-works': { destination: '/#about', status: 301 },
    '/contact': { destination: '/#contact', status: 302 },

    // NWS's two offer pages duplicated the Bertrand service pages. One canonical each.
    '/website-foundation': { destination: '/services/website-foundation', status: 301 },
    '/website-care': { destination: '/services#support', status: 301 },

    // V17: /about, /process and /contact are now REAL Northern Web Studio pages at the
    // site root. The old redirects to the Bertrand homepage anchors are gone — leaving
    // them would have shadowed three of NWS's seven pages.

    // V17: the Bertrand Brands homepage moved off the root to make room for NWS.
    '/bertrand-brands/about': { destination: '/bertrand-brands#about', status: 302 },
    '/bertrand-brands/process': { destination: '/bertrand-brands#process', status: 302 },
    '/bertrand-brands/contact': { destination: '/bertrand-brands#contact', status: 302 },

    '/portal': { destination: 'https://clients.bertrandbrands.ca', status: 302 },
    '/client-portal': { destination: 'https://clients.bertrandbrands.ca', status: 302 },
    '/login': { destination: 'https://clients.bertrandbrands.ca', status: 302 },

    // V10→V11 redirect (permanent)
    '/start': { destination: '/intake', status: 301 },

    // Convenience (temporary)
    '/start-here': { destination: '/intake', status: 302 },
    '/brand-website-starter-map': { destination: '/services', status: 302 },

    // V10 service redirects (permanent)
    '/book': { destination: '/intake', status: 301 },
    '/focus-studio': { destination: '/services/website-foundation', status: 301 },
    '/core-services': { destination: '/services/lead-system', status: 301 },
    '/core-systems': { destination: '/services/business-systems', status: 301 },
    '/exploratory': { destination: '/intake', status: 301 },
    '/clarity-session': { destination: '/intake', status: 301 },
    '/starter-site': { destination: '/services/website-foundation', status: 301 },
    '/one-page-redesign': { destination: '/services/website-foundation', status: 301 },
    '/brandmark': { destination: '/services/website-foundation', status: 301 },
    '/brand-system-reset': { destination: '/services/lead-system', status: 301 },
    '/digital-platform-build': { destination: '/services/business-systems', status: 301 },
    '/integrated-brand-platform': { destination: '/services/business-systems', status: 301 },
    '/website-conversion-snapshot': { destination: '/intake', status: 301 },
    '/brand-clarity-diagnostic': { destination: '/intake', status: 301 },

    // Intake redirects (permanent)
    '/intake/exploratory': { destination: '/intake', status: 301 },
    '/intake/website-conversion-snapshot': { destination: '/intake', status: 301 },
    '/intake/brand-clarity-diagnostic': { destination: '/intake', status: 301 },

    // Legacy route redirects (permanent → /intake)
    '/direction-session': { destination: '/intake', status: 301 },
    '/business-clarity-call': { destination: '/intake', status: 301 },
    '/brand-clarity-call': { destination: '/intake', status: 301 },
    '/website-clarity-call': { destination: '/intake', status: 301 },
    '/founders-direction-check': { destination: '/intake', status: 301 },
    '/founders-check': { destination: '/intake', status: 301 },
    '/intake/direction-session': { destination: '/intake', status: 301 },
    '/intake/business-clarity-call': { destination: '/intake', status: 301 },
    '/intake/brand-clarity-call': { destination: '/intake', status: 301 },
    '/intake/website-clarity-call': { destination: '/intake', status: 301 },
    '/intake/founders-check': { destination: '/intake', status: 301 },

    // Campaign aliases (permanent)
    '/sudbury-brand-website-clarity': { destination: '/sudbury', status: 301 },
    '/sudbury-small-business-website-leads': { destination: '/sudbury', status: 301 },
    '/website-snapshot-review': { destination: '/intake', status: 301 },
    '/intake/website-snapshot-review': { destination: '/intake', status: 301 },

    // Tier migration (permanent → new tier pages)
    '/strategic-brand-review': { destination: '/transform/brand-platform', status: 301 },
    '/brand-reset': { destination: '/transform/brand-platform', status: 301 },
    '/full-brand-platform-reset': { destination: '/transform/brand-platform', status: 301 },

    // V10 package → tier redirects (permanent)
    '/packages': { destination: '/services', status: 301 },
    '/packages/starter': { destination: '/services/website-foundation', status: 301 },
    '/packages/refresh': { destination: '/services/lead-system', status: 301 },
    '/packages/platform': { destination: '/services/business-systems', status: 301 },

    // Color → name redirects (permanent)
    '/amber': { destination: '/build', status: 301 },
    '/amber/starter-onepage': { destination: '/build/starter-onepage', status: 301 },
    '/amber/starter-multipage': { destination: '/build/starter-multipage', status: 301 },
    '/amber/fullsite-booking': { destination: '/build/fullsite-booking', status: 301 },
    '/violet': { destination: '/transform', status: 301 },
    '/violet/foundation-growth': { destination: '/transform/foundation-growth', status: 301 },
    '/violet/smb-platform': { destination: '/transform/smb-platform', status: 301 },
    '/violet/brand-platform': { destination: '/transform/brand-platform', status: 301 },
    '/blue': { destination: '/care', status: 301 },
    '/blue/bronze': { destination: '/care/bronze', status: 301 },
    '/blue/silver': { destination: '/care/silver', status: 301 },
    '/blue/gold': { destination: '/care/gold', status: 301 },
  },
});
