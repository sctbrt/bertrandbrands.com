// THE MOVE TO BERTRANDSTUDIO.CA
//
// Used by middleware.js, which runs before every page request on Vercel.
//
// Bertrand Brands became Bertrand Studio on Jan 1 2027. This one project answers on the old
// addresses and the new one. A visitor to an old address is sent to the same page on the new
// one, and astro.config.ts then sends any retired page to its closest new page.
//
// A few private client pages stay on the old address on purpose. The links already sent to
// clients point there, and their sign-in cookies are set for bertrandbrands.ca
// (api/_lib/cookies.ts, and APP_URL in the api folder). Moving them is a separate job: until it
// is done, do not remove a path from STAYS_ON_OLD_ADDRESS.
const STUDIO_HOST = 'bertrandstudio.ca';
const OLD_HOSTS = ['bertrandbrands.ca', 'www.bertrandbrands.ca', 'brands.bertrandgroup.ca', 'www.brands.bertrandgroup.ca'];
const STAYS_ON_OLD_ADDRESS = /^\/(ncp|welcome|questionnaire|questionnaire-confirmed|booking|booking-confirmed|payment-confirmed|snapshot-confirmed|pricing|maintenance)(\/|$)/;
// Stylesheets, fonts and pictures are never forwarded: the private pages above load them from the old address.
const IS_FILE = /\.[a-z0-9]{2,5}$/i;

/** Where this request should be sent instead, or null if it is already in the right place. */
export function studioForward(hostname, url) {
    const host = hostname.split(':')[0].toLowerCase();
    const moved = OLD_HOSTS.includes(host) && !STAYS_ON_OLD_ADDRESS.test(url.pathname) && !IS_FILE.test(url.pathname);
    if (!moved && host !== `www.${STUDIO_HOST}`) return null;
    const to = new URL(url.toString());
    to.protocol = 'https:';
    to.hostname = STUDIO_HOST;
    to.port = '';
    return to.toString();
}
