import { next, rewrite } from '@vercel/functions';
import { studioForward } from './studio-forward.js';

// ─── MAINTENANCE MODE ───────────────────────────────────
// Set to true to gate the entire site behind /maintenance.
// Bypass: visit any page with ?bypass to set a cookie and skip the gate.
const MAINTENANCE_MODE = false;
// ────────────────────────────────────────────────────────

// ─── KNOWN BOTS (bypass geo-fence for SEO & ads) ─────
// These bots must reach your actual content for indexing,
// ad verification, and social media link previews.
const BOT_PATTERNS = [
    'googlebot', 'google-inspectiontool', 'adsbot-google', 'mediapartners-google',
    'apis-google', 'google-safety',
    'bingbot', 'msnbot', 'adidxbot',
    'facebookexternalhit', 'facebot',
    'twitterbot',
    'linkedinbot',
    'slackbot', 'slack-imgproxy',
    'whatsapp',
    'pinterestbot',
    'discordbot',
    'applebot',
    'duckduckbot',
    'yandexbot',
    'baiduspider',
    'ia_archiver',
    'semrushbot', 'ahrefsbot', 'dotbot', 'rogerbot', 'screaming frog',
    'gtmetrix', 'pagespeed', 'lighthouse',
    'uptimerobot', 'pingdom', 'statuscake',
    'vercel-edge-functions',
];

function isKnownBot(userAgent) {
    if (!userAgent) return false;
    const ua = userAgent.toLowerCase();
    return BOT_PATTERNS.some(bot => ua.includes(bot));
}
// ────────────────────────────────────────────────────────

// ─── GEO-BLOCKED RESPONSE ──────────────────────────────
// Minimal on-brand 451 page for visitors from blocked regions.
const GEO_BLOCKED_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Not available here | Bertrand Studio</title>
    <meta name="robots" content="noindex, nofollow">
    <style>
        *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
            background: #F5F2EA;
            color: #222;
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            text-align: center;
            padding: 2rem;
        }
        .geo-block { max-width: 420px; }
        .geo-block__title { font-size: 1.25rem; font-weight: 700; margin-bottom: 0.75rem; }
        .geo-block__message { font-size: 1rem; color: #4A4945; line-height: 1.6; }
    </style>
</head>
<body>
    <main class="geo-block">
        <h1 class="geo-block__title">This site serves Canadian clients only.</h1>
        <p class="geo-block__message">Bertrand Studio is based in Sudbury, Ontario and works with businesses across Canada. If you think you are seeing this by mistake, email hello@bertrandgroup.ca</p>
    </main>
</body>
</html>`;
// ────────────────────────────────────────────────────────

export const config = {
    matcher: '/((?!api|assets|styles|scripts|components|favicon|apple-touch|og-image|robots|sitemap|llms|fonts).*)',
};

// Old addresses forward to bertrandstudio.ca. The rule lives in studio-forward.js so it can be tested.

export default function middleware(request) {
    const hostname = request.headers.get('host') || '';
    const url = new URL(request.url);

    // Old addresses, and www, go to bertrandstudio.ca (see studio-forward.js).
    const forward = studioForward(hostname, url);
    if (forward) return Response.redirect(forward, 301);

    if (hostname.startsWith('group.')) {
        return Response.redirect('https://bertrandgroup.ca', 301);
    }

    // ─── Geo-fencing (country allowlist) ────────────────────
    // Env var format: "CA" or "CA,US" (comma-separated ISO country codes)
    // Empty or unset = no geo-fencing (all countries allowed).
    // Bypass cookie and ?bypass param skip the check.
    const allowedCountries = (process.env.GEO_ALLOWED_COUNTRIES || '')
        .split(',')
        .map(c => c.trim().toUpperCase())
        .filter(Boolean);

    if (allowedCountries.length > 0) {
        const cookies = request.headers.get('cookie') || '';
        const hasGeoBypass = cookies.includes('bb_geo_bypass=1');
        // Magic-link session holders bypass geo — they've been authorized
        // by the admin who issued their link, so country of access doesn't
        // matter. Covers pricing gate, booking gate, and questionnaire.
        const hasMagicLinkSession = /\bbb_(pricing|booking|questionnaire)_session=/.test(cookies);

        if (!hasGeoBypass && !hasMagicLinkSession && !url.searchParams.has('bypass')) {
            // Let known bots through so Google can index, ads can verify,
            // and social platforms can generate link previews.
            const userAgent = request.headers.get('user-agent') || '';
            if (!isKnownBot(userAgent)) {
                const country = (request.headers.get('x-vercel-ip-country') || '').toUpperCase();

                if (country && !allowedCountries.includes(country)) {
                    return new Response(GEO_BLOCKED_HTML, {
                        status: 451,
                        headers: { 'Content-Type': 'text/html; charset=utf-8' },
                    });
                }
            }
        }
    }
    // ─────────────────────────────────────────────────────

    // ─── Maintenance gate ───────────────────────────────
    if (MAINTENANCE_MODE) {
        // Allow the maintenance page itself
        if (url.pathname === '/maintenance') {
            return next();
        }

        // ?bypass sets a cookie to skip the gate (for owner/dev access)
        if (url.searchParams.has('bypass')) {
            const response = next();
            response.headers.set('Set-Cookie', 'bb_maintenance_bypass=1; Path=/; Max-Age=86400; SameSite=Lax');
            return response;
        }

        // Check for bypass cookie
        const cookies = request.headers.get('cookie') || '';
        if (cookies.includes('bb_maintenance_bypass=1')) {
            return next();
        }

        // Rewrite everything else to the maintenance page
        return rewrite('/maintenance');
    }
    // ────────────────────────────────────────────────────

    return next();
}
