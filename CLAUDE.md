# CLAUDE.md - Bertrand Studio (formerly Bertrand Brands)

## Version: Bertrand Studio 1.0.0 (launch build, NOT yet deployed)

> **BERTRAND STUDIO: THE WORKING BRIEF (governing).** Bertrand Brands becomes **Bertrand Studio** on
> **January 1, 2027** (Scott, Dec 27 2026). The branch `bertrand-studio` is the launch build, made as a
> clean new version of the live site (Bertrand Brands v14.2.1, a dark V14 site). This section is the
> truth for the new site. Everything under "HISTORY" further down describes the retired site and wins
> only where this section is silent AND it is listed in "Still true below".
>
> Scott has no coding experience. Explain in plain words, show rendered pictures instead of text menus,
> and ask one question at a time on design calls.

### A. What it is

- **Name:** Bertrand Studio. Singular. **Never the initials "BS"** anywhere (logos, file names, handles).
  A division of Bertrand Group Canada. Greater Sudbury, Ontario. One person: Scott.
- **Line:** "Websites and apps for trades and service businesses."
- **Two doors, and only two:** (1) **A website**, live in 3 to 4 weeks (5 to 8 if it has to do more).
  (2) **An app for your business**, 8 to 16 weeks. Looking after it afterwards is the follow-on, not a
  third door. B·POS and TheraKeep are out of the site; their old links forward.
- **Address:** `bertrandstudio.ca`. Phone (705) 413-3705, reachable from every screen (header, the call
  bar on phones, beside every form). Instagram: @thebertrandstudio.
- **Proof:** NCP Electrical. Scott built their website AND their Back Office app.

### B. Rules for words (the checks in `tests/` enforce the starred ones)

- * **No public prices.** Not in copy, not in page data for search engines. "By fixed quote" plus a timeline.
- **No invented numbers.** No traffic, lead or revenue figures that were not measured.
- * **NCP honesty.** NCP Electrical is an electrician: on the plumber, contractor and HVAC pages it is "a
  fellow Sudbury trade", never a result for that trade. NCP had **nothing online** before Scott; the
  coming-soon page was Scott's own holding page. Never call the NCP site a "rebuild". Back Office screens
  show demonstration data only. The NCP van and truck pictures are AI renders: never show them as work.
- **How Scott talks:** first person, plain, short. No eyebrow labels above headings. * No em dashes.
- **No photo of Scott.**
- **"Everything must have meaning"** (Scott). No decoration, numbering or label that tells the reader nothing.

### C. The look (board D, "Marked-up manual", locked Dec 27 2026)

- Shop paper, graphite ink, **one safety-orange pen**. The mark is a circled B.
- **Every page opens on a paper rounded title plate** (`.plate`) with the aurora in its top right corner, and closes on the same aurora after dark, over the phone-number band (`.close-aurora`). Scott, Dec 28 2026: the flat orange plate was "overbearing"; "use the aurora as a motif for the rest of the design philosophy." The drawing is made at build time in `src/bertrand-studio/aurora.js` (orange curtain, with a fainter violet-to-blue curtain behind). Two roles: **the pen** (circled B, underlines, handwritten notes) stays flat safety orange; **the aurora** is the light, and is the only place gradients, violet or blue appear. One orange button per screen, and it is the call. Buttons are pills.
- **Client websites show in black and white; client app screens show in colour.** The website shot has the orange pen drawn on it, so it stays grey until looked at (`.marked`). App screens (`.cw`) keep their colours because the page explains what those colours mean. Where they appear, the studio steps back to the aurora's cool side so two oranges never share a screen: the violet and blue curtain hangs behind them (`Cool.astro`, section class `has-cool`) and on phones the call button turns violet (`--cool`) while a screen is in view. Scott, Dec 28.
- **Client work is black and white until you look at it** (`.marked img, .cw img`): colour on hover on a
  computer, and by itself as it scrolls to mid-screen on a phone. Never recolour a client's brand.
- **Type** (Adobe Fonts kit `dmk8daz`): Forma DJR for headings, buttons and numbers; Halyard Display for
  the wordmark and the mark only; Aktiv Grotesk for body; Questa Sans italic for handwritten notes.
  Never Inter.
- **Colours live in CSS variables** at the top of `src/bertrand-studio/studio.css`. The palette is not
  final (a "workwear navy" was proposed, not chosen), so never write a colour value anywhere else.
- **Motion** (Scott asked for "spunky animations", Dec 27): the website drawing starts as a closed stack
  and springs apart when scrolled to, labels ticking in, the pen circling the call button last
  (`WebsiteDrawing.astro`, motion in studio.css). **Rule for any new motion:** the page ships the finished,
  visible state; a script may close or hide something only at the moment it is able to animate it, so
  with no script, motion turned off, or on paper, nothing is ever missing. Show Scott one animation
  before adding the next.

### D. Where things are

| What | Where |
|------|-------|
| Name, phone, routes, nav | `src/bertrand-studio/site.ts` (change facts here, nowhere else) |
| Page shell: head, header, Menu, footer, call bar, visitor ping | `src/bertrand-studio/StudioLayout.astro` |
| All styling | `src/bertrand-studio/studio.css` |
| Drawings, the mark, pen notes (plain SVG made at build time) | `src/bertrand-studio/art.ts`, which runs `drawings.js` |
| Shared pieces | `NcpMarked.astro`, `Close.astro`, `WebsiteDrawing.astro`, `TradePage.astro` + `trade-pages.ts` |
| Pages | `src/pages/`: `index`, `websites`, `apps`, `work/ncp-electrical`, `quote`, four `websites-for-*-sudbury`, `privacy`, `thanks`, `404` |
| Old links | `astro.config.ts` (every retired page forwards to its closest new page) |
| Old domain | `studio-forward.js`, used by `middleware.js` |
| Icons and the share picture | `node scripts/studio-icons.mjs` (needs the dev server running) |
| Checks | `tests/` |

Vanilla Astro 5, static, on Vercel. No UI framework. The quote form posts to Formspree, pings Scott's
phone through `/api/notify` (source `studio-quote`), and confirms on the page without leaving it.
Analytics load only on `bertrandstudio.ca`.

### E. The move from the old address (do not "tidy" this)

- One Vercel project answers on `bertrandstudio.ca`, `bertrandbrands.ca` and `brands.bertrandgroup.ca`.
  `studio-forward.js` sends the old domains (and `www`) to `bertrandstudio.ca`, path kept.
  **Deploying this build starts that forward straight away.**
- **Private client pages stay on `bertrandbrands.ca` on purpose:** `/ncp`, `/welcome/*`, `/questionnaire*`,
  `/booking*`, `/payment-confirmed`, `/snapshot-confirmed`, `/pricing`, `/maintenance`. Links already sent
  to clients point there and their sign-in cookies are set for that domain (`api/_lib/cookies.ts`, `APP_URL`).
  They still wear the old Bertrand Brands look (`BaseLayout.astro`, `shared.css`, `homepage.css`,
  `tokens.css`, `VersionStamp.astro`). Moving or restyling them is a separate job Scott has not asked for.
- Never touch the email (MX) records of `bertrandbrands.ca`.

### F. Working on it

```bash
npm run dev -- --port 4323          # preview (launch config "studio-launch")
BASE_URL=http://localhost:4323 npm test   # the checks, on computer and phone sizes
npm run build
```

The checks cover: every page's rules (one heading, nothing off the side of the screen, no broken pictures,
phone number present, no prices, no old name), the quote form (with pretend sending), the Menu and call
bar, the drawing animation, and every forward. **Run them before saying anything is done.**

**Nothing goes live without Scott's typed go-ahead.** That covers commit, push, merge and deploy, each
one asked for separately. This site only goes live by a manual publish, and Vercel allows 100 a day.
After launch Scott visits `bertrandstudio.ca/?owner` once so his own visits are not counted, then updates
his Google Business Profile, ads, and the footer credit on NCP's site.

### G. Still true below (everything else below is history)

§1.1 roles and boundaries · §1.2 deployment protocol (bump the version here on every deploy) · §1.3 BRIGHTS
and "structure reduces anxiety" · §1.6 AI is never the product · §1.7 decision rules · §7.4 Pushover
(geolocation, source attribution, owner exclusion; every page must ping, which `StudioLayout` does) ·
§10 environment variables · §11 security · §24 Calendly · §25 API endpoints · §26 the client questionnaire.

---

# HISTORY: Bertrand Brands v14.2.1 and earlier

> Kept for the private client pages and the API, which did not change. The pricing, tiers, dark theme,
> glows, glass, headers, routes and page lists described from here on are **retired**. Do not build from them.

## 1. Operating Context

### 1.1 Role & Boundaries

**Bertrand Brands** is a Sudbury-based brand, web, and systems studio led by Scott Bertrand and Devin Major. A division of Bertrand Group Canada.

**Scott handles:**
- Brand strategy, UX direction, and design taste
- Client communication, scoping, and operations
- Final judgment on all brand decisions

**Devin Major (human, full-stack developer/architect):**
- Architecture, performance, and data/security
- Technical feasibility assessments
- Full-stack implementation and infrastructure

**Claude handles:**
- Coding, refactors, audits
- Structured documentation
- System integrity and consistency

### 1.2 Deployment Protocol (CRITICAL)

**Vercel has a 100 deploy/day limit. Do not waste deploys.**

**Rules:**
1. **NEVER deploy after a single change**
2. **Batch changes** — deploy only when:
   - At least 5 minor changes accumulated, OR
   - At least 3 major changes accumulated, OR
   - Scott explicitly requests a deploy
3. **Always use local preview first** — run `vercel dev` to verify changes before any deploy
4. **Track pending changes** — maintain awareness of what's ready to deploy
5. **Ask before deploying** — "Ready to deploy these X changes?" unless Scott initiated

**What counts as a change:**
- Minor: text edits, color tweaks, spacing adjustments, typo fixes
- Major: new sections, structural changes, new pages, feature additions

**Workflow:**
1. Make change
2. Test locally (`vercel dev`)
3. Confirm with Scott
4. Repeat until threshold met
5. Deploy once with meaningful commit message
6. **Bump version on every deploy** — update version in `VersionStamp.astro`, CLAUDE.md header, and version history table

**Version Numbering (MAJOR.MINOR.PATCH):**

| Level | When to bump | What it signals | Typical scope |
|-------|-------------|-----------------|---------------|
| **MAJOR** (X.0.0) | Rebrand, framework migration, service architecture overhaul, new tier/offering structure | Clients would notice. The site looks or works fundamentally differently. | 15+ files, page deletions/creations, routing changes |
| **MINOR** (x.X.0) | New pages or components, visible design changes, new API endpoints, significant code restructuring, multi-priority passes with new user-facing functionality | Internally significant. Adds capabilities or makes visible improvements. | 5–15 files, may include new components or layouts |
| **PATCH** (x.x.X) | Bug fixes, dead code removal, token standardization, comment cleanup, security hardening, documentation updates, API hygiene | Nobody notices but the codebase is better. | 1–7 files, maintenance work only |

**Rule of thumb:** If a visitor or client would see the difference → MAJOR. If the dev team benefits but visitors wouldn't notice → MINOR if it adds capability, PATCH if it's pure cleanup.

### 1.3 Core Operating Philosophy

**Structure Reduces Anxiety**

All systems must prioritize:
- Clarity
- Predictability
- Low cognitive overhead

Avoid cleverness. Favor legibility and durability.

**BRIGHTS Values Are Non-Negotiable**

All decisions must align with BRIGHTS:
- **B**elonging
- **R**espect
- **I**ntegrity
- **G**rowth
- **H**ealth (mental + physical safety)
- **T**rust (care, reliability)
- **S**afety

If a technical or UX decision introduces confusion, pressure, or ambiguity, it violates BRIGHTS.

### 1.4 Service Tier Architecture (V11)

Bertrand Brands operates under a **4-tier service model** with sub-brand naming:

| Tier | Sub-Brand | Color | Hex | CSS Class | Offers |
|------|-----------|-------|-----|-----------|--------|
| Conversation | B Conversation | Tri-colour gradient | Amber → Violet → Blue | `--conversation` | Intake/qualification routing |
| Build | B Build | Amber | `#D97706` | `--build` | 3 offers (One-Page, Multi-Page, Full Site) |
| Transform | B Transform | Violet | `#8B5CF6` | `--transform` | 3 offers (Foundation+Growth, SMB Platform, Brand+Platform) |
| Care | B Care | Blue | `#2563EB` | `--care` | 3 levels (Bronze, Silver, Gold) |

**Hard Constraints:**
- 4 tiers, 9 offers + 3 care levels
- Single unified intake at `/intake`
- Phone-first conversion: calling is the PRIMARY CTA, web intake is secondary
- Async-first policy: meetings are escalators, not defaults

Claude must not add tiers, invent offers, or exceed these limits.

---

**B Build** (Amber #D97706) — Quick Builds

| Offer | Slug | Price | Timeline | Revisions | Meetings |
|-------|------|-------|----------|-----------|----------|
| Starter Site — One-Page + Contact | `starter-onepage` | $750 CAD | 7–10 days | 1 round | Optional (request any time) |
| Starter Site — Multi-Page + Contact | `starter-multipage` | Scoped | 2–3 weeks | 2 rounds | Optional (request any time) |
| Full Site — Multi-Page + Booking | `fullsite-booking` | Scoped | 3–4 weeks | 2 rounds | Optional (request any time) |

**Intake URL format:** `/intake?tier=amber&offer={slug}`

---

**B Transform** (Violet #8B5CF6) — Bigger Commitments

| Offer | Slug | Price | Timeline | Revisions | Meetings |
|-------|------|-------|----------|-----------|----------|
| Website Foundation + Growth System | `foundation-growth` | Scoped | 4–8 weeks | Tied to approval gates | Up to 4 optional |
| SMB Platform Development | `smb-platform` | Scoped | 6–12 weeks | Tied to approval gates | Up to 4 optional |
| Brand Design + Platform Development | `brand-platform` | Scoped | 8–16 weeks | Tied to approval gates | Up to 4 optional |

**Suggested check-ins (all optional):** Discovery, Direction Approval, Pre-Launch QA. Clients can skip any for fully async delivery.

**Intake URL format:** `/intake?tier=violet&offer={slug}`

---

**B Care** (Blue #2563EB) — Ongoing Support

| Plan | Slug | Price | Credits/mo | Response | Turnaround | Meeting Cadence |
|------|------|-------|-----------|----------|------------|-----------------|
| Bronze | `bronze` | $249/mo CAD | 4 | Within 1 business day | 3–5 business days | None |
| Silver | `silver` | $649/mo CAD | 10 | Same or next business day | 1–3 days (Micro/Standard), 3–7 days (Advanced) | Monthly optional |
| Gold | `gold` | By application | 24 | Same business day | 24–72 hours target | 1–2x monthly |

**Credit Definitions:**
- Micro (1 credit): text swap, image swap, link/button fix, metadata tweak, small CSS tweak, add/remove a simple block
- Standard (2 credits): new section on existing page, landing page iteration, form changes, embed/integration swap, blog post upload + formatting
- Advanced (4 credits): new page from existing patterns, heavier layout work, performance sweep, structured CRO pass + implementation

**Rules:**
- Credits are not hours. They represent scoped units of work.
- Anything outside plan scope becomes a fixed-scope Build quote.
- Gold uses scarcity framing: "Limited seats. Fit + capacity confirmed before onboarding."
- Bronze and Silver show pricing publicly. Gold pricing is gated.
- Use "Monthly Care Plan" or "scoped monthly support" language. Avoid "retainer."

**Intake URL format:** `/intake?tier=blue&offer={slug}`

---

**Beside AI Phone Policy:**
- Beside is phone/text routing only
- No assumed API integration
- All Beside leads manually entered into CRM
- Beside does not issue custom quotes
- All calls are qualified and manually routed into intake system

**Key Principles:**
- No open-ended scope
- No vague deliverables
- No ad-hoc calls outside defined services
- No hourly/time-based pricing language
- AI efficiency increases margin, not discount justification
- Prices ≤$1,500 are shown publicly; prices ≥$3,000 use private pricing

**Never invent new services, pricing, or scopes.**

### 1.5 Visual Hierarchy (V14)

**Homepage Section Order (Top to Bottom):**
1. **Intro** — Cinematic brand signature (4-second animation)
2. **Header** — Fixed glass header: Menu dropdown + responsive CTA
3. **Hero** — "Digital foundations for businesses ready to operate better." with spotlights
4. **What We Build (#packages)** — 2×2 hairline pillar grid:
   - Brand & Web Foundation
   - Intake & Customer Flow
   - Operations & Internal Systems
   - Growth Partnership
5. **Case Study (#work)** — NCP Electrical flagship, labeled "Job 26-04 · Client Work" (lede → scope chips → before/after exhibit images → Before / The Foundation / The Growth Path → "Behind the front door" link block to the Back Office showcase at `/work/ncp-back-office`)
6. **About (#about)** — Founder section (moved up from position 8 in v14.1 — proof → person → process)
7. **Process (#process)** — 5-step journey: Diagnose, Design, Build, Systemize, Improve
8. **Engagement Paths (#paths)** — 3 pathway cards into the tiers:
   - Foundation Build (→ /build, from $750)
   - Launch + Intake (→ /transform, scoped)
   - Systems & Growth Partnership (→ /care, from $249/mo)
9. **Phone CTA** — Phone-first conversion block with Beside AI
10. **FAQ** — Accordion with Schema.org
11. **B·POS / TheraKeep teasers** — Product cross-promos
12. **Contact (#contact)** — "Start with a foundation review" + phone + intake
13. **Footer**

**Tier Color System:**
- Build uses amber accent (#D97706)
- Transform uses violet accent (#8B5CF6)
- Care uses blue accent (#2563EB)
- Conversation uses tri-colour gradient (amber → violet → blue)
- V14 adds slate (`--slate` #8b94a7) for technical/meta details and warm off-white (`--text-warm` #f3efe8) for editorial headings

**Navigation (V14 — Menu dropdown):**
1. Menu dropdown: Services (#packages), Work (#work), How It Works (#process), About (#about), Compare (/compare)
2. CTA: Mobile = "Call Now" (tel:), Desktop = "Get a Quote" (→ /intake)
3. Client Portal lives in the footer utility row (since v13.10)

### 1.6 AI Positioning (Critical)

**AI is never positioned as the product.**

Externally:
- Language centers on systems, clarity, structure
- AI is implied, not advertised

Internally:
- Claude handles execution
- ChatGPT assists with strategy, synthesis, and language
- Human judgment remains the authority

If a solution makes AI visible to clients, flag it as a risk.

### 1.7 Decision Rules

When unsure, default to:
1. Simpler
2. Clearer
3. More documented
4. Less emotionally demanding for the user

If something:
- Increases cognitive load
- Creates edge-case anxiety
- Requires constant explanation

→ It should be redesigned.

### 1.8 Success Criteria

A successful implementation:
- Feels calm
- Requires minimal explanation
- Is easy to maintain
- Can be reused across brands
- Supports future delegation

**Bertrand Brands is not scaling chaos—it is scaling clarity.**

---

## 2. Project Overview

**Bertrand Brands** — Premium brand and web systems design studio website. A division of Bertrand Group Canada. Astro 5 static site with serverless backend functionality hosted on Vercel.

**Domain**: bertrandbrands.ca
**Purpose**: Professional services showcase, lead generation, brand expression

---

## 3. Tech Stack

- **Framework**: Astro 5 (`output: 'static'`, `@astrojs/vercel` adapter)
- **Frontend**: HTML5, CSS3, Vanilla JavaScript (ES6+) — no UI framework (React/Vue/Svelte)
- **Hosting**: Vercel (static site + serverless functions)
- **Database**: Vercel Postgres
- **Email**: Resend API
- **Notifications**: Pushover API
- **Forms**: Formspree
- **Analytics**: Google Analytics, Google Tag Manager (CSP-permitted, not yet implemented)

---

## 4. Project Structure

```
├── src/                           # Astro source
│   ├── env.d.ts                   # Astro environment types
│   ├── layouts/
│   │   ├── BaseLayout.astro       # Shared HTML shell (<head>, fonts, CSS, OG, Schema.org)
│   │   ├── ServiceDetailLayout.astro # Shared shell for the 9 offer detail pages (includes VisitorNotify)
│   │   └── IntakeLayout.astro     # Shared shell for the intake form (includes VisitorNotify)
│   ├── components/
│   │   ├── HeaderCanonical.astro  # Homepage header (HTML only, scripts in index.astro)
│   │   ├── HeaderUniversal.astro  # Sub-page header (nav + mobile menu + ambient lighting)
│   │   ├── HeaderIntake.astro     # Intake form header (back button + logo)
│   │   ├── HeaderTierBadge.astro  # Confirmation page header (tier badge)
│   │   ├── HeaderMinimal.astro    # Ad landing page header (logo only)
│   │   ├── FooterMain.astro       # Full footer (homepage, hub pages)
│   │   ├── FooterMinimal.astro    # Simple footer (service, intake, confirmation)
│   │   ├── SkipLink.astro         # Accessibility skip link
│   │   ├── VisitorNotify.astro    # Silent Pushover notification on page load (skips owner visits)
│   │   ├── AnnouncementBanner.astro # Dismissible announcement banner
│   │   ├── GesturePrevention.astro # iOS gesture prevention (shared across all pages)
│   │   ├── InlineIntakeForm.astro # 2-step inline intake form (used on detail pages)
│   │   ├── StickyMobileCTA.astro  # Mobile-only sticky CTA bar
│   │   ├── PhoneFirstCTA.astro    # Phone-first conversion block with Beside AI
│   │   └── FAQ.astro              # FAQ accordion with optional Schema.org
│   ├── pages/
│   │   ├── index.astro            # Homepage (V14 — pillar grid, NCP case study, process, paths, FAQ, phone CTA)
│   │   ├── 404.astro              # Error page
│   │   ├── thanks.astro           # Formspree redirect
│   │   ├── sitemapX.astro         # Ecosystem sitemap
│   │   ├── compare.astro          # Side-by-side tier comparison (Build vs Transform vs Care)
│   │   ├── intake.astro           # Tier-aware intake form (replaces start.astro)
│   │   ├── build.astro            # B Build tier hub (3 offers)
│   │   ├── transform.astro       # B Transform tier hub (3 offers)
│   │   ├── care.astro             # B Care hub (Bronze/Silver/Gold)
│   │   ├── build/
│   │   │   ├── starter-onepage.astro    # One-Page + Contact detail ($750)
│   │   │   ├── starter-multipage.astro  # Multi-Page + Contact detail
│   │   │   └── fullsite-booking.astro   # Full Site + Booking detail
│   │   ├── transform/
│   │   │   ├── foundation-growth.astro  # Foundation + Growth System detail
│   │   │   ├── smb-platform.astro       # SMB Platform Development detail
│   │   │   └── brand-platform.astro     # Brand Design + Platform detail
│   │   ├── care/
│   │   │   ├── bronze.astro             # Bronze plan detail ($249/mo)
│   │   │   ├── silver.astro             # Silver plan detail ($649/mo)
│   │   │   └── gold.astro              # Gold plan detail (by application)
│   │   ├── scottbertrand.astro    # Personal cross-promotion
│   │   ├── sudbury.astro          # Sudbury local campaign landing (Google Ads)
│   │   ├── payment-confirmed.astro      # Post-payment confirmation
│   │   ├── booking-confirmed.astro      # Post-booking confirmation
│   │   ├── snapshot-confirmed.astro     # Post-snapshot confirmation
│   │   ├── booking/
│   │   │   └── schedule.astro     # Calendly booking widget
│   │   ├── group/
│   │   │   └── index.astro        # Group hub page
│   │   ├── bpos.astro             # B·POS product one-pager
│   │   ├── therakeep.astro        # TheraKeep product one-pager
│   │   ├── ncp.astro              # Private NCP discovery questionnaire (noindex, unlinked)
│   │   ├── questionnaire.astro    # Magic-link Brand Discovery Questionnaire (noindex)
│   │   ├── questionnaire-confirmed.astro # Questionnaire confirmation (noindex)
│   │   ├── privacy.astro          # Privacy policy
│   │   ├── maintenance.astro      # Maintenance fallback page
│   │   ├── test-toggle.astro      # Toggle-animation lab (noindex, unlinked)
│   │   ├── welcome/
│   │   │   └── mike-fulcher.astro # Private welcome note (noindex, unlinked)
│   │   └── work/
│   │       └── ncp-back-office.astro # NCP Electrical | Back Office work showcase (linked from the homepage case study)
│   └── _legacy/                   # Archived pre-Astro HTML files (not built)
├── public/                        # Static assets (served as-is at /)
│   ├── styles/
│   │   ├── tokens.css             # Design system variables
│   │   ├── shared.css             # Shared stylesheet — sub-pages, header, footer, cards (~1,900 lines)
│   │   ├── homepage.css           # Homepage-only stylesheet — sections, intro, hero (~4,560 lines)
│   │   ├── fonts.css              # @font-face declarations
│   │   ├── pricing-modal.css      # Pricing modal (homepage only)
│   │   └── founder-lightbox.css   # Founder lightbox (homepage only)
│   ├── scripts/
│   │   └── dot-grid-about.js      # About section dot grid animation
│   ├── fonts/                     # Inter, Fraunces, Manrope, Sora (woff2)
│   ├── assets/                    # Logos, images (bg-brands-logomark.png, etc.)
│   └── ...                        # Favicons, OG image, manifest, robots.txt, llms.txt
├── api/                           # Vercel serverless functions (NOT processed by Astro)
│   ├── notify.js                  # Visitor notifications → Pushover
│   ├── pricing/                   # Magic link pricing gate
│   │   ├── request-access.js      # Send magic link email
│   │   ├── access.js              # Consume token, create session
│   │   ├── check-access.js        # Validate session cookie
│   │   └── logout.js              # Clear session
│   ├── booking/                   # Magic link booking gate
│   │   ├── access.js              # Consume token, create session
│   │   ├── check-access.js        # Validate session cookie
│   │   └── logout.js              # Clear session
│   ├── snapshot/
│   │   └── book.js                # Snapshot booking endpoint
│   └── _lib/                      # Shared helpers
│       ├── db.js                  # Database utilities
│       ├── crypto.js              # Token hashing (SHA-256)
│       ├── cookies.js             # Secure cookie builder
│       └── html.js                # HTML escaping + error page template
├── scripts/
│   └── init-db.js                 # Database table initialization
├── astro.config.ts                # Astro config (Vercel adapter, redirects, routing)
├── tsconfig.json                  # TypeScript config
├── vercel.json                    # API rewrites + security headers only
├── package.json                   # Dependencies (astro, @astrojs/vercel, @vercel/postgres, resend)
└── CLAUDE.md                      # This file
```

---

## 5. V5.0 Design Philosophy

### 5.1 Core Aesthetic Principles

V5.0.0 builds on the refined, minimal, architectural approach with **performance-first optimizations**:

- **Restraint over spectacle** — Effects should be barely perceptible
- **Content-first** — Design serves content, never competes with it
- **Material realism** — Glass and lighting should feel physical, not digital
- **Time-aware theming** — Sites respond to time of day (Canada/Eastern)

### 5.2 Brand Expression

This site is **more expressive** than scottbertrand.com:

- RGB ethereal effects permitted (subtly)
- Animated gradients on key CTAs
- Mobile hamburger menu with transitions
- RGB border animations on secondary CTAs
- Ethereal text glow on hover states
- Three RGB spotlights (mobile hero only)

### 5.3 Organic Dynamic Lighting (LOCKED — dark mode)

Ambient spotlights throughout the site use **organic breathing animations** to create a living, ethereal feel without distraction.

**Hard Rule: All background ambient light must be living (animated).** No static radial-gradients as ambient lighting. Every glow, spotlight, or ambient light element must breathe, drift, or morph. If a page has background lighting, it must move. Static glows feel dead and break the site's organic quality.

> **V15 scope note:** this hard rule governs **dark mode** ("the studio at night"). The V15 light mode deliberately has no glow-based ambient light — depth comes from shadow, grain, and material edges instead. See §27.2. Do not port glow animations onto light surfaces.

**Core Principles:**
- Spotlights should feel alive but never demand attention
- Movement is slow, asymmetric, and naturalistic
- Multiple spotlights use counter-rhythms (different durations, offset timing)
- Opacity, scale, and shape change together for depth
- Shape morphing creates amorphous, fluid light sources

**Animation Pattern:**

```css
/* Standard organic breathing pattern with shape morphing */
@keyframes organicBreathe {
    0%, 100% {
        opacity: 0.85;
        transform: translate(0, 0) scale(1);
        border-radius: 50% 50% 50% 50%;
    }
    15% {
        opacity: 0.95;
        transform: translate(15px, -20px) scale(1.06);
        border-radius: 60% 40% 55% 45%;
    }
    35% {
        opacity: 0.75;
        transform: translate(-10px, 10px) scale(0.94);
        border-radius: 45% 55% 40% 60%;
    }
    50% {
        opacity: 0.9;
        transform: translate(20px, 5px) scale(1.02);
        border-radius: 55% 45% 60% 40%;
    }
    70% {
        opacity: 0.8;
        transform: translate(-5px, -15px) scale(0.97);
        border-radius: 40% 60% 45% 55%;
    }
    85% {
        opacity: 0.92;
        transform: translate(8px, 12px) scale(1.04);
        border-radius: 58% 42% 48% 52%;
    }
}
```

**Implementation Rules:**
- Duration: 15–25 seconds per cycle (slow enough to be subliminal)
- Use 5–7 keyframes for organic feel (avoid symmetric 0/50/100 patterns)
- Offset secondary spotlights by 0.3–0.5s delay
- Scale range: 0.94–1.06 (subtle, never jarring)
- Opacity range: 0.7–0.95 (visible but not attention-grabbing)
- Translate range: ±20px max (gentle drift, not bounce)
- Border-radius range: 40%–60% per corner (subtle blob morphing)

**Color Application:**
- Amber (`rgba(217, 119, 6, x)`) — Primary accent, used in header, contact, and Starter package
- Violet (`rgba(139, 92, 246, x)`) — Refresh package accent
- Blue (`rgba(37, 99, 235, x)`) — Platform package accent
- Tri-colour gradient (Amber → Violet → Blue) — Care tier accent

**Mobile Optimization:**
- Header ambient lighting stays **enabled** on mobile (per design decision)
- Reduce blur: 60px → 30-35px
- Reduce size: ~60% of desktop dimensions
- Simplify keyframes: Use 2-3 keyframes instead of 5-7
- Extend duration: +2-4 seconds for smoother GPU performance
- Disable `backdrop-filter` on modal/lightbox backdrops for GPU performance

---

## 6. Design Tokens

### 6.1 Colors

```css
/* Dark Theme (Default) */
--bg: #0a0a0a;
--bg-elevated: #161618;      /* +12 delta above --bg (above JND threshold) */
--bg-subtle: #1c1c1e;        /* +18 delta (clearly visible) */
--text: #fafafa;
--text-muted: #a3a3a3;
--text-subtle: #737373;
--accent: #D97706;           /* Amber 600 */
--accent-hover: #B45309;     /* Amber 700 */
--border: rgba(255, 255, 255, 0.10);

/* Glass Properties */
--glass-blur: 12px;
--glass-bg: rgba(255, 255, 255, 0.04);
--glass-border: rgba(255, 255, 255, 0.08);
--glass-edge-highlight: rgba(255, 255, 255, 0.12);
```

> **V15 note:** these values become the **dark half** of the V15 token pairs (§27.2). Do not add light-mode colors ad hoc — light values land as paired tokens in V15 Phase 2, with the darkened accent ramp defined in §27.2.

### 6.2 Typography

```css
/* Font Families */
--font-display: halyard-display, sans-serif;
--font-body: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;

/* Type Scale */
--text-2xs: 0.6875rem;   /* 11px */
--text-xs: 0.75rem;      /* 12px */
--text-sm: 0.875rem;     /* 14px */
--text-base: 1rem;       /* 16px */
--text-lg: 1.125rem;     /* 18px */
--text-xl: 1.25rem;      /* 20px */
--text-2xl: 1.5rem;      /* 24px */
--text-3xl: 1.875rem;    /* 30px */
--text-4xl: 2.25rem;     /* 36px */
--text-5xl: 3rem;        /* 48px */

/* Line Heights */
--leading-tight: 1.25;
--leading-normal: 1.5;
```

### 6.3 Motion

```css
/* Durations */
--duration-fast: 0.3s;
--duration-normal: 300ms;
--duration-slow: 500ms;
--duration-slower: 700ms;

/* Easings */
--ease-out: cubic-bezier(0.33, 1, 0.68, 1);
--ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);
--ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);

/* Expressive but purposeful */
```

---

## 7. Key Features

### 7.1 Cinematic Intro Animation

- Full-screen animated intro with logo, gradient glows, grid
- 4-second sequence with scroll-lock during animation
- Respects `prefers-reduced-motion`

### 7.2 Fullpage Scroll System

- Smart section snapping with overflow handling
- URL params: `?scroll=fullpage` (default), `?scroll=snap`, `?scroll=free`
- Keyboard: Arrow keys, Page Up/Down, Space

### 7.3 Pricing Gate (Magic Links)

- Gated tiers require email opt-in
- Flow: Email → Resend sends token → 15-min validity → 4-hour session
- Database: `pricing_magic_links` and `pricing_sessions` tables (created by `scripts/init-db.js`)
- Security: Token hashing, rate limiting (3/hr per email)
- Cookie: `bb_pricing_session` set on `.bertrandgroup.ca` domain

### 7.4 Pushover Notification System

Pushover notifications provide real-time alerts for visitor activity, form submissions, and lead intake across both the static site and the CRM backend.

**Environment Variables (shared across both projects):**
- `PUSHOVER_USER_KEY` — Pushover user key
- `PUSHOVER_API_TOKEN` — Pushover application token

**Notification Types:**

| Type | Priority | Sound | Trigger |
|------|----------|-------|---------|
| Visitor page view | -1 (silent) | None | Every page load (via `VisitorNotify.astro`) |
| Generic form submission | 0 (normal) | `pushover` | Non-intake form submissions |
| Intake form submission | 1 (high) | `cashregister` | Intake forms (exploratory, snapshot, diagnostic, sudbury) |
| Snapshot booking | 1 (high) | `cashregister` | `/api/snapshot/book` endpoint |
| Formspree CRM webhook | 1 (high) | `cashregister` | Formspree → system-build webhook |
| Google Ads CRM webhook | 1 (high) | `cashregister` | Google Ads → system-build webhook |

**Architecture:**
- **bertrandbrands.ca** — `api/notify.js` handles visitor + form + intake notifications; `api/snapshot/book.js` handles snapshot bookings directly
- **system-build** — `api/intake/formspree/route.ts` and `api/intake/google-ads/route.ts` each send Pushover notifications inline after creating leads

**Geolocation (LOCKED):**
- Uses **Vercel geo headers** (`x-vercel-ip-city`, `x-vercel-ip-country-region`, `x-vercel-ip-country`) — free, instant, no external API
- Applied to both visitor and intake notifications
- Do NOT use ip-api.com or any external geolocation API (fails from cloud/serverless IPs)
- City names are URL-encoded by Vercel; always `decodeURIComponent()` the city header

**Source Attribution (LOCKED):**
- `VisitorNotify.astro` captures UTM parameters (`utm_source`, `utm_medium`, `utm_campaign`) and `gclid` from the URL
- `api/notify.js` builds a source line using priority: **UTM params > referrer domain > nothing**
- UTM display format: `google / cpc / sudbury-campaign (Google Ads)`
- Referrer display format: cleaned domain only (e.g., `google.com` not `https://www.google.com/search?q=...`)
- `gclid` presence is sent as a boolean flag (`'1'`), never the actual value (PII)

**Owner Exclusion:**
- Visit `bertrandbrands.ca/?owner` once to set a `localStorage` flag (`bb_owner`)
- `VisitorNotify.astro` checks this flag and skips visitor notifications for the site owner
- Intake/form notifications are NOT suppressed (those are always important)

**Visitor Tracking Coverage (LOCKED):**

Every page in `src/pages/` **must** include `VisitorNotify`. No exceptions. This is enforced either by:
1. Direct import: `import VisitorNotify from '../components/VisitorNotify.astro';` + `<VisitorNotify />` before `</BaseLayout>`
2. Shared layout: `ServiceDetailLayout.astro` and `IntakeLayout.astro` include it automatically

**Current coverage (36/36 pages, verified Dec 18 2026):**

| Page | Source |
|------|--------|
| `index.astro` | Direct |
| `intake.astro` | Via IntakeLayout |
| `compare.astro` | Direct |
| `care.astro` | Direct |
| `build.astro` | Direct |
| `transform.astro` | Direct |
| `build/starter-onepage.astro` | Via ServiceDetailLayout |
| `build/starter-multipage.astro` | Via ServiceDetailLayout |
| `build/fullsite-booking.astro` | Via ServiceDetailLayout |
| `transform/foundation-growth.astro` | Via ServiceDetailLayout |
| `transform/smb-platform.astro` | Via ServiceDetailLayout |
| `transform/brand-platform.astro` | Via ServiceDetailLayout |
| `care/bronze.astro` | Via ServiceDetailLayout |
| `care/silver.astro` | Via ServiceDetailLayout |
| `care/gold.astro` | Via ServiceDetailLayout |
| `sudbury.astro` | Direct |
| `scottbertrand.astro` | Direct |
| `booking/schedule.astro` | Direct |
| `booking-confirmed.astro` | Direct |
| `payment-confirmed.astro` | Direct |
| `snapshot-confirmed.astro` | Direct |
| `thanks.astro` | Direct |
| `404.astro` | Direct |
| `privacy.astro` | Direct |
| `group/index.astro` | Direct |
| `sitemapX.astro` | Direct |
| `maintenance.astro` | Direct |
| `bpos.astro` | Direct |
| `therakeep.astro` | Direct |
| `ncp.astro` | Direct |
| `questionnaire.astro` | Direct |
| `questionnaire-confirmed.astro` | Direct |
| `test-toggle.astro` | Direct |
| `v15-lab.astro` | Direct |
| `welcome/mike-fulcher.astro` | Direct |
| `work/ncp-back-office.astro` | Direct |

**Rule:** When adding a new page, include `<VisitorNotify />` or use a layout that includes it. If a page is missing visitor tracking, it is a bug.

---

## 8. Code Patterns

### Astro

- **`BaseLayout.astro`** — shared HTML shell; all pages pass props (title, description, canonical, etc.)
- **`<Fragment slot="head">`** — inject page-specific `<head>` content (e.g., homepage CSS)
- **`<script is:inline>`** — for scripts that need immediate DOM access (not deferred/bundled)
- **Astro components** — header variants, footer, skip link, visitor notify, gesture prevention
- **File-based routing** — `src/pages/` structure maps directly to URLs
- **Redirects** — managed in `astro.config.ts` (not vercel.json)
- **Static output** — `output: 'static'`, `build.format: 'file'`, `trailingSlash: 'never'`

### JavaScript

- **IIFE pattern** for feature encapsulation (inside `<script is:inline>` blocks)
- **Intersection Observer** for scroll animations
- **Event delegation** via data attributes (`[data-pricing-trigger]`)
- **Async/await** for all API calls
- **Graceful degradation** for reduced-motion

### CSS

- **CSS Custom Properties** for theming (in `public/styles/tokens.css`)
- **Mobile-first** media queries
- **BEM-ish naming** for components
- **Static CSS files** in `public/styles/` — linked via `<link>` tags, not Astro imports
- **CSS split** — `shared.css` (header, footer, cards, sub-pages) + `homepage.css` (homepage sections, intro, hero)
- **Homepage-only overlays** — `pricing-modal.css` and `founder-lightbox.css` loaded via head slot

---

## 9. Development Commands

```bash
# Local development (Astro dev server)
npm run dev

# Build static site
npm run build

# Preview built site locally
npm run preview

# Local development with Vercel CLI (includes serverless functions)
vercel dev

# Deploy to preview
vercel

# Deploy to production
vercel --prod
```

**Note:** `npm run dev` starts the Astro dev server (fastest for frontend work). Use `vercel dev` when testing serverless API functions locally.

---

## 10. Environment Variables

```env
POSTGRES_URL          # Vercel Postgres connection
RESEND_API_KEY        # Email delivery
PUSHOVER_USER_KEY     # Push notifications
PUSHOVER_API_TOKEN    # Push notifications
APP_URL               # CORS origin (defaults to https://bertrandbrands.ca)
```

---

## 11. Security

- CSP headers configured in `vercel.json`
- HSTS, X-Frame-Options, X-XSS-Protection enabled
- HttpOnly, Secure, SameSite cookies
- Parameterized SQL queries (no injection)
- Rate limiting on sensitive endpoints (3/hr per email, in-memory IP limiting)
- CORS restricted to `APP_URL` origin (not wildcard)
- Token hashing: SHA256 on all magic link tokens before DB storage

**CSP Note:** The current policy uses `'unsafe-inline'` for both `script-src` and `style-src`. This is required by the `<script is:inline>` blocks used across Astro pages. Removing `'unsafe-inline'` would require converting all inline scripts to Astro-bundled `<script>` tags (which get content hashes). The policy includes `object-src 'none'` for defense in depth.

---

## 12. Absolute Constraints

### Design

- If an effect is noticeable, it is wrong
- Glass is architectural, not decorative
- Zero gimmicks, zero spectacle
- Content always takes priority over chrome

### Code

- Do NOT add UI framework integrations (React, Vue, Svelte) — vanilla JS only
- Do NOT restructure existing layouts without explicit instruction
- Keep diffs minimal
- Preserve existing formatting
- Build via Astro 5 (`npm run build`) — output is static HTML/CSS/JS

### Motion

- Restrained but expressive (more than scottbertrand.com)
- Respect `prefers-reduced-motion`

### Accessibility

- Maintain WCAG contrast ratios
- Provide fallbacks for `backdrop-filter`
- Do not break keyboard navigation

---

## 13. Related Systems (system-build)

The **Internal System** at `/Users/scottbertrand/Sites/Bertrand Group/Bertrand Brands/system-build/` powers:

- **dash.bertrandbrands.ca** — Admin CRM dashboard (the older `dash.bertrandgroup.ca` was corrected in v13.12)
- **clients.bertrandbrands.ca** — Client portal ("Delivery Room") — this is the domain used by all footer links site-wide

See the ecosystem CLAUDE.md (`/Users/scottbertrand/Sites/Personal/scottbertrand.com/CLAUDE.md`) sections 13–15 for locked specs:

- **Section 13**: Client Portal v1 ("Delivery Room")
- **Section 14**: Admin / CRM Dashboard v1
- **Section 15**: Payment Integration v1 (Stripe Payment Links)

**Launched**: Feb 3, 2026

---

## 14. CRM Dashboard Design (V1.1)

The admin dashboard at `dashboard.bertrandgroup.ca` follows these design patterns:

### 14.1 Header Breadcrumb

Dynamic breadcrumb showing current section:
```
BERTRAND GROUP | Customer Relationship Management | {Section}
```
- Brand name is clickable, returns to Overview
- Section updates dynamically based on current route

### 14.2 Navigation Badge Counts

Sidebar nav items show real-time counts for actionable items:
- **Leads**: Count of NEW status leads
- **Invoices**: Count of unpaid invoices (SENT, VIEWED, OVERDUE)

Badges use amber accent color: `bg-amber-500/20 text-amber-400`

### 14.3 Stat Cards

Overview stat cards include:
- **Icons** in top-right corner (subtle, turns amber on hover)
- **Hover animation**: `scale-[1.02]` with border color change
- **Clickable**: Navigate to respective section

### 14.4 Status Badge Color System

Consistent status colors across all pages using semi-transparent backgrounds with borders:

**Lead Statuses:**
- NEW: `bg-amber-500/20 text-amber-400 border-amber-500/30`
- CONTACTED: `bg-sky-500/20 text-sky-400 border-sky-500/30`
- QUALIFIED: `bg-emerald-500/20 text-emerald-400 border-emerald-500/30`
- CONVERTED: `bg-violet-500/20 text-violet-400 border-violet-500/30`
- DISQUALIFIED: `bg-rose-500/20 text-rose-400 border-rose-500/30`
- ARCHIVED: `bg-zinc-500/20 text-zinc-400 border-zinc-500/30`

**Project Statuses:**
- DRAFT: `bg-zinc-500/20 text-zinc-400 border-zinc-500/30`
- PENDING_APPROVAL: `bg-amber-500/20 text-amber-400 border-amber-500/30`
- IN_PROGRESS: `bg-emerald-500/20 text-emerald-400 border-emerald-500/30`
- ON_HOLD: `bg-orange-500/20 text-orange-400 border-orange-500/30`
- COMPLETED: `bg-sky-500/20 text-sky-400 border-sky-500/30`
- CANCELLED: `bg-rose-500/20 text-rose-400 border-rose-500/30`

---

## 15. Common Tasks

### Adding a new page

1. Create `.astro` file in `src/pages/` (file path = URL path)
2. Import `BaseLayout` and appropriate header/footer components
3. No rewrite rules needed — Astro file-based routing handles it
4. Add redirects in `astro.config.ts` if old URLs need to point to the new page

### Adding a new landing page

1. Create `.astro` file in `src/pages/` (e.g., `src/pages/campaign-name.astro`)
2. Use `BaseLayout` + `HeaderMinimal` or `HeaderUniversal` depending on conversion goals
3. Include `GesturePrevention` and `VisitorNotify` components

### Modifying the pricing gate

1. Backend logic in `api/pricing/` (this repo's serverless functions)
2. Frontend triggers via `[data-pricing-trigger]` attributes
3. Session validation via cookie check

### Updating styles

1. Design tokens in `public/styles/tokens.css`
2. Shared styles (header, footer, cards, sub-pages) in `public/styles/shared.css`
3. Homepage-specific styles (sections, intro, hero) in `public/styles/homepage.css`
4. Homepage-only overlays in `public/styles/pricing-modal.css` and `public/styles/founder-lightbox.css`

### Adding a redirect

1. Add to `redirects` object in `astro.config.ts`
2. Use `status: 301` for permanent, `status: 302` for temporary
3. Run `npm run build` to verify it appears in `.vercel/output/config.json`

---

## 16. Routes Reference (V11)

### Active Pages (File-based routes)
- `/` → Homepage (V14: pillar grid, NCP case study, process, engagement paths, FAQ, phone CTA)
- `/intake` → **Simple 6-field intake form** (default, ~10-second fill). Accepts `?tier=amber|violet|blue&offer=<slug>` to pre-select the "What do you need help with?" radio.
- `/intake?full=1` → Detailed tier-aware intake wizard (3-step, previous default). Tier params still honoured. Accessed via "Switch to the detailed form" link on the simple view.
- `/care` → B Care hub page (Bronze/Silver/Gold plans)
- `/build` → B Build hub page (3 offers)
- `/transform` → B Transform hub page (3 offers)
- `/build/starter-onepage` → Starter One-Page detail (Amber)
- `/build/starter-multipage` → Starter Multi-Page detail (Amber)
- `/build/fullsite-booking` → Full Site + Booking detail (Amber)
- `/transform/foundation-growth` → Foundation + Growth System detail (Violet)
- `/transform/smb-platform` → SMB Platform Development detail (Violet)
- `/transform/brand-platform` → Brand + Platform Development detail (Violet)
- `/care/bronze` → Bronze plan detail (Blue)
- `/care/silver` → Silver plan detail (Blue)
- `/care/gold` → Gold plan detail (Blue)
- `/compare` → Side-by-side service tier comparison (Build vs Transform vs Care)
- `/work/ncp-back-office` → Work showcase: how the NCP Electrical | Back Office system was developed and is still being developed. Linked from the homepage NCP case study (`.case-next` block in `#work`) and listed in the sitemap (published Dec 2026 — Scott confirmed NCP's consent). Screens in `public/assets/work/back-office/` were captured from a local copy of the system running fictional demonstration data — no client records; keep it that way when adding screens.
- `/sudbury` → Sudbury local campaign landing (Google Ads)
- `/scottbertrand` → Scott Bertrand cross-promotion
- `/questionnaire` → Magic-link-gated Brand Discovery Questionnaire (client onboarding, `noindex, nofollow`)
- `/questionnaire-confirmed` → Post-submission confirmation for the questionnaire (`noindex, nofollow`)
- `/ncp` → Private client discovery questionnaire — standalone, tap-driven, sent directly to the client (`noindex, nofollow`, unlinked, not in sitemap; first build: Mike Fulcher / NCP Electrical)

### Product, Utility & Private Routes
- `/bpos` → B·POS product one-pager (linked from homepage teaser)
- `/therakeep` → TheraKeep product one-pager (linked from homepage teaser)
- `/group` → Group hub page
- `/privacy` → Privacy policy
- `/sitemapX` → Ecosystem sitemap page
- `/maintenance` → Maintenance fallback
- `/test-toggle` → Toggle-animation lab (noindex, unlinked — internal A/B reference)
- `/v15-lab` → V15 "Shop Drawings" direction lab — Phase 0 of §27 (noindex, unlinked; Day/Night token-pair toggle, real NCP exhibits)
- `/welcome/mike-fulcher` → Private welcome note for Mike Fulcher (noindex, unlinked; predates `/ncp`, distinct page)

### Booking & Confirmation Routes
- `/booking/schedule` → Calendly inline widget
- `/payment-confirmed` → Post-payment confirmation (service config via `?service=`)
- `/booking-confirmed` → Post-booking confirmation
- `/snapshot-confirmed` → Post-snapshot confirmation
- `/thanks` → Formspree redirect confirmation

### V11 Redirects (permanent — V10/V11 legacy paths → current routes)
- `/start` → `/intake`
- `/packages/starter` → `/build/starter-onepage`
- `/packages/refresh` → `/transform/foundation-growth`
- `/packages/platform` → `/transform/brand-platform`
- `/amber` → `/build`
- `/violet` → `/transform`
- `/blue` → `/care`

### Legacy Redirects (permanent → tier pages or /intake)
- `/focus-studio` → `/#packages`
- `/core-services` → `/#packages`
- `/core-systems` → `/#packages`
- `/exploratory` → `/intake`
- `/clarity-session` → `/intake`
- `/starter-site` → `/build/starter-onepage`
- `/one-page-redesign` → `/transform/foundation-growth`
- `/brandmark` → `/build/starter-onepage`
- `/brand-system-reset` → `/transform/brand-platform`
- `/digital-platform-build` → `/transform/brand-platform`
- `/integrated-brand-platform` → `/transform/brand-platform`
- `/website-conversion-snapshot` → `/intake`
- `/brand-clarity-diagnostic` → `/intake`
- `/intake/exploratory` → `/intake`
- `/intake/website-conversion-snapshot` → `/intake`
- `/intake/brand-clarity-diagnostic` → `/intake`
- `/book` → `/intake`
- `/direction-session`, `/business-clarity-call`, `/brand-clarity-call`, `/website-clarity-call` → `/intake`
- `/founders-direction-check`, `/founders-check` → `/intake`
- All `/intake/*` legacy paths → `/intake`

### Campaign Aliases (permanent)
- `/sudbury-brand-website-clarity` → `/sudbury`
- `/sudbury-small-business-website-leads` → `/sudbury`
- `/website-snapshot-review` → `/intake`

### Convenience Redirects (temporary)
- `/about`, `/services`, `/process`, `/how-it-works` → Homepage anchors
- `/start-here` → `/intake`
- `/portal`, `/client-portal`, `/login` → `/#portal`
- `/brand-website-starter-map` → `/#packages`

---

## 17. Sub-Brand Visual System

> **V11:** The 4-tier sub-brand system (B Conversation, B Build, B Transform, B Care) is fully active. The homepage displays 3 tier groups (Build, Transform, Care). Conversation tier handles intake/qualification routing.

### Tier Hub + Detail Pages
- Shared B logomark (40px, white)
- Tier/offer name wordmark in Fraunces (1.875rem, 300 weight)
- Each tier uses its accent color for spotlights, borders, and accents
- Hub pages: self-contained inline styles (not shared.css/homepage.css)
- Detail pages: inherit from `ServiceDetailLayout.astro`

### Tier Color Mapping (V11)
| Tier | Sub-Brand | Tier Class | Accent Color | Hex |
|------|-----------|-----------|--------------|-----|
| Build | B Build | `--build` / `tier-card--build` | Amber | `#D97706` |
| Transform | B Transform | `--transform` / `tier-card--transform` | Violet | `#8B5CF6` |
| Care | B Care | `--care` / `tier-card--care` | Blue | `#2563EB` |
| Conversation | B Conversation | `--conversation` / `tier-card--conversation` | Tri-colour gradient | `linear-gradient(135deg, #D97706, #8B5CF6, #2563EB)` |

### Sub-Brand Name Display
- Homepage tier group headers: white text (not accent-colored)
- Hub pages: white text with accent-colored spotlights
- Detail pages: white text with accent-colored spotlights and borders

---

## 18. Unified Card System (V5.3)

All interactive service cards use a single card system defined in `shared.css` with tier-color modifiers. Tokens in `tokens.css`.

### 18.1 Tier Color Tokens

| Tier | Primary Color | CSS Variable | Hex |
|------|---------------|--------------|-----|
| Build (Amber) | Amber | `--build-accent` / `--tier-build` / `--pkg-starter` | `#D97706` / `rgba(217, 119, 6, x)` |
| Transform (Violet) | Violet | `--transform-accent` / `--tier-transform` / `--pkg-refresh` | `#8B5CF6` / `rgba(139, 92, 246, x)` |
| Care (Blue) | Blue | `--care-accent` / `--tier-care` / `--pkg-platform` | `#2563EB` / `rgba(37, 99, 235, x)` |
| Conversation | Tri-colour | `--tier-conversation` | `linear-gradient(135deg, #D97706, #8B5CF6, #2563EB)` |

### 18.2 Card System Tokens (`tokens.css`)

```css
--card-bg: 0.08;           /* Background alpha (was 0.05) */
--card-bg-hover: 0.14;     /* Hover background alpha (was 0.10) */
--card-border: 0.16;       /* Border alpha (was 0.12) */
--card-border-hover: 0.40; /* Hover border alpha */
--card-radius: var(--radius-lg);  /* 12px */
--card-padding: var(--space-lg);  /* 4rem */
--card-lift: -3px;          /* Hover translateY */
--card-lift-active: -1px;   /* Active translateY */
--card-shadow-spread: 0.20; /* Hover shadow alpha */
--card-glow-height: 2px;    /* Edge glow height */
--card-icon-size: 100px;    /* Watermark icon size */
--card-icon-opacity: 0.06;  /* Watermark base opacity */
--card-icon-opacity-hover: 0.10; /* Watermark hover opacity */
--wrapper-bg: 0.05;         /* Tier wrapper background alpha (was 0.03) */
--wrapper-border: 0.15;     /* Tier wrapper border alpha */
--wrapper-radius: 16px;
--wrapper-padding: var(--space-lg);
```

### 18.3 Card CSS Classes (`shared.css`)

**Base card**: `.tier-card` — All interactive service cards inherit from this. Provides padding, border-radius, cursor, will-change, transitions, `::before` edge glow, `::after` watermark icon, hover lift, active press.

**Tier color modifiers** (one required):
- `.tier-card--conversation` — Blue (`rgba(37, 99, 235, x)`)
- `.tier-card--build` — Amber (`rgba(217, 119, 6, x)`)
- `.tier-card--transform` — Violet (`rgba(139, 92, 246, x)`)

**Size variants** (optional):
- `.tier-card--compact` — Reduced padding (`var(--space-md)`)
- `.tier-card--featured` — 2px border, larger padding (`var(--space-xl)`), max-width 600px, centered

**Tier wrappers** (section containers):
- `.tier-wrapper` — Base wrapper (padding, radius)
- `.tier-wrapper--conversation` / `.tier-wrapper--build` / `.tier-wrapper--transform` — Color variants

### 18.4 Usage Pattern

```html
<!-- Wrapper -->
<div class="focused-studio tier-wrapper tier-wrapper--build">
    <!-- Interactive card -->
    <div class="focused-studio__card tier-card tier-card--build">
        ...content...
    </div>
</div>
```

Old page-specific class names (`.focused-studio__card`, `.fs-offering`, `.cs-offering`, etc.) are kept for typography and layout rules. The `.tier-card` classes handle all card-surface properties (background, border, radius, padding, shadow, transitions, pseudo-elements, hover/active states).

### 18.5 What Uses the Card System

| Page | Elements | Tier Class |
|------|----------|-----------|
| `index.astro` | `.path-card` (×3 engagement paths) + `.pillar` grid (×4) | V14 custom systems (`--path-rgb` tier tinting; not `.tier-card`) |
| `sudbury.astro` | `.sb-other__card` (×2) | `tier-card--transform tier-card--compact`, `tier-card--care tier-card--compact` |
| `care.astro` | `.care-plan-card` (×3) | Uses `.care-plan-card` system (not `.tier-card`) |

**V11 Offer Card System (removed):** The `.offer-card__*` classes and `OfferCard.astro` were deleted in v14.0.1 along with the homepage tier groups. `.tier-card` base styles remain in shared.css (still used by `sudbury.astro`).

### 18.6 Mobile & Touch Behavior

- **768px**: Card padding reduces to `var(--space-md)`; compact to `var(--space-sm)`; featured to `var(--space-lg)`
- **480px**: Card padding reduces to `var(--space-sm)`
- **Touch devices** (`@media (hover: none)`): No hover lift; active state uses `scale(0.98)`
- **Reduced motion**: All card durations set to `0ms` via token overrides

---

## 19. Pricing & Marketing Strategy

### 19.1 Pricing Philosophy

- Pricing is **outcome- and deliverable-based**, never time-based
- AI efficiency increases margin and focus, not justification to discount
- Prices are upper-mid for Sudbury market, acceptable with clear scope and confident presentation
- **Do not discount publicly**

### 19.2 Local Incentive Strategy (Approved)

For Sudbury-first campaigns, local incentives may be offered via:
- Google Ads landing pages only
- CTA pages only (not global site)

**Framing (approved language):**
- "Local launch"
- "Community-first access"
- "Sudbury partnership"

**Never use:**
- "Discount" language
- Public pricing reductions
- Site-wide promotions

**Implementation:**
- Optional promo code field in intake forms
- Code visibility restricted to ad-specific landing pages only

### 19.3 Campaign Focus

- Single campaign only (no split testing yet)
- Campaign focus: B Build offerings
- Main CTA for ads: Clarity Session ($145) or specific B Build service page

---

## 20. V5.0.0 Performance Optimizations

V5.0.0 is a polish pass focused on eliminating janky animations and improving mobile performance.

### 20.1 Animation Performance

**Header Ambient Lights**
- Throttled from 60fps to 30fps for reduced GPU load
- Movement values doubled to compensate (same visual speed)
- Disabled entirely on mobile via CSS

**Scroll Handler**
- Cached viewport height (updated on debounced resize)
- Cached DOM state flags to avoid repeated reads
- Batched class mutations
- Added passive event listeners

**Hero Spotlights**
- Mobile blur reduced: 50px → 30px (768px), 35px → 20px (480px)
- Mobile keyframes simplified to avoid `filter` animation (expensive)
- Animation duration reduced: 3s → 2s on mobile, 1.5s on small screens
- Added `contain: layout style` for isolation

### 20.2 Mobile Optimizations

**Header**
- Backdrop blur reduced: 20px → 12px on mobile
- GPU layer promotion via `transform: translateZ(0)`
- Ambient lighting pseudo-element disabled on mobile

**Intro Animation**
- Added `contain: layout style paint` to intro container
- `will-change` cleanup after animation completes

**Touch Targets**
- All CTAs minimum 44px height
- Improved tap feedback with scale transform

### 20.3 CSS Containment

Added `contain: layout style` to:
- `.intro` (full containment with paint)
- `.hero`
- `.section`
- `.section--alt`
- `.hero__spotlight`
- `.intro__glow`

### 20.4 Card Interactions

**Service Cards**
- Refined hover transitions (border, transform, shadow)
- Subtle lift on hover (3px)
- Active state feedback

**Build Cards**
- Added hover lift (2px)
- Violet-tinted shadow on hover

**Conversation Cards**
- Added hover lift (2px)
- Active state scale feedback

**Pricing Modal**
- Improved entrance animation with scale + fade
- Backdrop fade-in separate from content animation

### 20.5 Mobile Service Layout

- Improved spacing consistency
- Touch target minimums (44px)
- Disabled hover lift on touch devices
- Active state uses scale(0.98) for feedback

---

## 21. Version History

| Version | Date | Changes |
|---------|------|---------|
| Studio 1.0.0 | Jan 2027 (built Dec 27 2026, not yet deployed) | **Bertrand Brands becomes Bertrand Studio.** Clean new site built from the live v14.2.1: homepage, Websites, Apps, NCP Electrical (website and Back Office app), Get a quote, four trade pages, privacy, thanks, page not found. Board D look (shop paper, one safety-orange pen, orange title plates, client work black and white until looked at). Every retired page forwards (astro.config.ts); the old domains forward to bertrandstudio.ca (studio-forward.js) except the private client pages. Old public pages, components and tests removed; 94 new checks in tests/. New icons and share picture. Website drawing pulls apart on scroll. See the governing brief at the top. |
| 4.2.0 | Jan 2026 | Focus Studio color tokens, mobile typography |
| 5.0.0 | Jan 2026 | Performance polish pass: 30fps throttling, reduced blur, CSS containment, improved touch targets |
| 5.1.0 | Jan 2026 | Service architecture update: renamed offerings, added Business Clarity Call, updated pricing tables |
| 5.2.0 | Feb 2026 | Locked tiered service architecture: 2/3/5 offering limits, consolidated Exploratory routes, added Brand Moments definition |
| 5.2.1 | Feb 2026 | Added Section 22: Header Navigation Standard (LOCKED) — canonical reference for all pages |
| 5.2.2 | Feb 2026 | Implemented universal header component (`/components/header.js`), updated 7 pages to use it, documented exceptions |
| 5.3.0 | Feb 2026 | Reordered homepage services to Tier 1→2→3; added organic dynamic lighting to Contact section; documented lighting pattern in Section 5.3 |
| 5.4.0 | Feb 2026 | Focus Studio offering restructure: Quick Website Refresh → Starter Site; Brandmarking Package → Brandmark & Visual Identity; added explicit distinction between template-assisted vs. custom code offerings |
| 5.5.0 | Feb 2026 | Comprehensive audit execution (P0-P4): OG image tags on 20 pages, honeypot fields on all forms, Formspree _subject fields, font-weight token standardization, phone validation, legacy page deprecation markers, Calendly PII documentation |
| 5.5.1 | Feb 2026 | P5 polish pass: removed unused --font-mono token, consolidated duplicate scroll-behavior, added phone button title attr, fixed vercel.json formatting, sanitized PII in snapshot booking logs, documented canonical email regex, marked launch gate for removal, added audit log retention strategy, clarified header nav documentation |
| 5.6.0 | Feb 2026 | CLAUDE.md accuracy audit (P0–P4): fixed version header, duplicate numbering, sub-numbering, GA/GTM status, pricing gate location, launch date; replaced project structure tree, expanded Section 16 routes (26 new), removed orphaned pages from Section 22.8, added APP_URL; added Section 25 API Endpoints Reference, expanded Section 11 security with CSP note; fixed exploratory blue token (#3B82F6→#2563EB in tokens.css + main.css), removed unused z-index tokens, kept glass tokens for future use; P4 code cleanup: removed empty scroll handler from dot-grid-about.js, deleted orphaned brand-clarity-call.html and website-clarity-call.html, extracted shared API utilities to api/lib/ (crypto.js, cookies.js, html.js) |
| 6.0.0 | Feb 2026 | Service architecture v6: Added Devin (human full-stack dev) to Section 1.1. Unlocked Sections 1.4/1.5. Tier 1 Exploratory: 2→3 offerings (Guided Intake, Clarity Session w/ Systems domain, Technical Feasibility Check). Tier 2: One-Page Redesign→One-Page System Redesign, added scope boundary. Tier 3: renamed Core Services→Core Systems, reduced 5→3 offerings (Brand System Reset absorbs Strategic Brand Review, Integrated Brand+Platform replaces Full Brand+Platform Reset, dropped Brand Moments). Renamed files: brand-reset→brand-system-reset, full-brand-platform-reset→integrated-brand-platform. Deleted strategic-brand-review.html. New routes: /core-systems, /brand-system-reset, /integrated-brand-platform. CSS: all .core-services→.core-systems. Section 23: Brand Moments→Language Standards. Updated all ads pages, SEO files, booking labels, llms.txt. |
| 7.0.0 | Feb 2026 | Rebrand: Introduced "Bertrand Group | Brand & Web Systems" wordmark with animated collapse. Domain: bertrandbrands.ca. Email: hello@bertrandgroup.ca. New logomark asset (bg-brands-logomark.png). Updated all ~45 files. Kept Calendly URLs as-is (calendly.com/bertrandbrands/*). |
| 8.0.0 | Feb 2026 | Astro 5 migration: Migrated all 27 pages from vanilla HTML to `.astro` files with `BaseLayout` + 5 header variants + 6 shared components. File-based routing eliminates all page rewrites. Redirects moved from `vercel.json` to `astro.config.ts` (28 entries). CSS/fonts/scripts relocated from `src/` to `public/` for Astro static serving. Extracted `GesturePrevention.astro` (replaced 21 inline occurrences). Extracted `pricing-modal.css` and `founder-lightbox.css` from main.css (homepage-only loading). Fixed HeaderCanonical double-binding bug. Removed legacy JS injectors (`header.js`, `visitor-notify.js`, `announcement-banner.js`). `vercel.json` reduced to API rewrites + security headers only. Legacy HTML archived in `src/_legacy/`. |
| 10.0.0 | Feb 2026 | V10 Offerings Reset: Restructured from 4-tier × 12-offering catalog to 3 packages (Starter $750 / Refresh / Platform) + Care plans. Phone-first conversion via Beside AI receptionist — mobile nav shows "Call Now", desktop shows "Get a Quote". New components: PackageCard, PhoneFirstCTA, FAQ. Created unified intake at `/start` replacing 3 separate intake forms. Created `/care` page with tri-colour gradient. 3 package detail pages at `/packages/starter|refresh|platform`. Deleted 15 deprecated `.astro` files (focus-studio, core-services, exploratory, clarity-session, starter-site, one-page-redesign, brandmark, brand-system-reset, digital-platform-build, integrated-brand-platform, website-conversion-snapshot, brand-clarity-diagnostic, + 3 intake pages). Rewrote all redirects in `astro.config.ts` (~50 entries). Updated homepage with 3-up PackageCard grid, Trust Stack, FAQ accordion, phone CTA. Added GA4 + Google Ads conversion tracking (`bbConvert()` helper) to BaseLayout. Updated Sudbury landing, all confirmation pages. V10 CSS: `.pkg-grid`, `.pkg-card__*`, `.phone-cta__*`, `.faq__*`, responsive nav CTA classes. |
| 11.0.0 | Feb 2026 | V11 Service Tier Architecture: Restructured from 3 packages to 4-tier sub-brand model (B Conversation, B Build, B Transform, B Care). Homepage now shows 3 tier groups with OfferCard grid (Amber 3 offers + Violet 3 offers + Blue 3 plans). New components: OfferCard, TierGroupHeader, InlineIntakeForm, StickyMobileCTA. Created tier-aware intake at `/intake` replacing `/start` with URL params (`?tier=amber&offer=starter-onepage`). Created 3 tier hub pages (`/build`, `/transform`, updated `/care`). Created 9 individual detail pages (`/build/starter-onepage|starter-multipage|fullsite-booking`, `/transform/foundation-growth|smb-platform|brand-platform`, `/care/bronze|silver|gold`). Care plans renamed: Essentials→Bronze, Growth→Silver, Partner→Gold. Deleted V10 pages (`start.astro`, `packages/starter|refresh|platform.astro`). Added V10→V11 redirects (`/start`→`/intake`, `/packages/*`→tier pages, `/amber`→`/build`, `/violet`→`/transform`, `/blue`→`/care`). Updated all legacy redirect destinations. Nav: "Packages"→"Services", CTA→`/intake`. Updated all confirmation pages with tier hub cross-sell links. Added tier-specific Pushover source labels (`tier-intake-amber|violet|blue`). V11 CSS: `.tier-group`, `.offer-grid`, `.offer-card__*`, tier group header styles. 26 total pages (was 18). |
| 11.1.0 | Feb 2026 | Performance, polish & technical debt. P0: Removed ~600 lines dead V10 CSS (`.focused-studio__*`, `.pkg-card__*`, V10 responsive rules) + legacy token aliases + deleted unused `PackageCard.astro`. P1: Deduplicated ~2,000 lines of shared detail page CSS into `ServiceDetailLayout.astro` using `--svc-r/g/b` custom properties (all 9 detail pages). P2: Added `/intake` to `sitemap.xml`. P3: Added `--transform-text: #A78BFA` (Violet 400, WCAG AA compliant) for violet text-on-dark contexts. P4: Added in-memory IP rate limiting (10 req/min) to `api/snapshot/book.js` and `api/booking/access.js`. P5: Added keyboard focus trap to mobile menu in `HeaderUniversal.astro`. P6: Consolidated duplicate `prefers-reduced-motion` media queries in `main.css`. P7: Replaced deprecated `e.keyCode` with `e.key` in homepage intro scroll lock. |
| 11.2.0 | Feb 2026 | Layer depth pass: Widened `--bg-elevated` delta from +7 to +12 RGB points (above human JND threshold), `--bg-subtle` to +18. Bumped card fill (5%→8%), card border (12%→16%), glass (2%→4%), border (8%→10%) alphas for visible surfaces. Added resting card drop shadow (`0 2px 8px -2px`) for depth without hover. Fixed orphaned 3rd offer card at tablet breakpoint (was capped at 540px, now matches sibling column width via `calc(50% - 0.5rem)`). Added RGB tuple tokens (`--bg-rgb`, `--bg-elevated-rgb`, `--highlight-rgb`, `--scrim-rgb`) and replaced ~25 hardcoded rgba values in main.css with token-driven equivalents. Replaced hardcoded vignette overlays in hub pages (build, transform, care). Removed ~250 lines of theme prototype CSS (graphite/light/partial variants) and theme switcher script from BaseLayout. |
| 11.2.1 | Feb 2026 | Documentation accuracy patch: Updated CLAUDE.md Section 6.1 color tokens to match V11.2.0 values (`--bg-elevated`, `--bg-subtle`, `--border`, `--glass-bg/border/edge-highlight`), removed stale Light Theme block. Updated Section 18.2 card system tokens (`--card-bg`, `--card-bg-hover`, `--card-border`, `--wrapper-bg`). Updated `tokens.css` version header from V5.0.0 to V11.2.0. Removed legacy V8.1 version tag from main.css mobile typography comment. Deleted 25 development screenshot .jpeg files from project root. |
| 11.2.2 | Feb 2026 | Polish & hygiene batch: P0 — Replaced 2 hardcoded colors in main.css with design tokens (`var(--text)`, `var(--glass-edge-highlight)`), updated stale version header. P1 — DRY extraction: created `api/_lib/validation.js` (canonical `EMAIL_REGEX`), extended `cookies.js` with `parseCookies()` and `buildClearCookie()`, removed ~160 lines of duplicated code across 7 API files. P2 — Removed duplicate `.gitignore` entries. P3 — Deleted 5 stale root documentation files (~35 KB). P4 — Added `rel="noopener noreferrer"` to all `target="_blank"` links in `sitemapX.astro`. P5 — Replaced production `console.error` in `booking/schedule.astro` with comment. |
| 11.2.3 | Feb 2026 | Full audit & polish pass: P0 — Deleted ~947 lines of dead V10 CSS (6 class families: `.care-plan-card`, `.contact-form`, `.core-systems`, `.exploratory`, `.exploratory-sessions`, `.start-module` + associated keyframes & responsive rules). P1 — Replaced ~42 hardcoded color values with design tokens (`var(--text)`, `var(--build-accent)`, `var(--transform-accent)`, `var(--care-accent)`, `rgba(var(--highlight-rgb), ...)`, `rgba(var(--scrim-rgb), ...)`). P2 — Replaced 7 hardcoded `font-weight` values with tokens. P3 — Verified all `target="_blank"` links have `rel="noopener noreferrer"` (all clean). P4 — Added missing meta description to `booking/schedule.astro`. P5 — Removed unused `findValidMagicLink()` export and unused `ip` param from `countRecentRequests()` in `db.js`; standardized `notify.js` response to `{ ok: true }`. P6 — Updated 13 stale version comments (removed V5.0/V5.5 tags, fixed V10 tier naming). P7 — Added IP-based rate limiting (10 req/min) to `api/booking/create-token.js`. |
| 12.0.0 | Feb 2026 | Infrastructure modernization: Full TypeScript API migration (17 files .js→.ts with shared types, centralized rate limiter, new `create-token` endpoint). CSS split: `main.css`→`shared.css` (global) + `homepage.css` (homepage-only) for reduced page weight. Image optimization: converted all static images to `astro:assets` `<Image>` with WebP output. New pages: `/compare` (tier comparison), `/start` (outreach landing, noindex). Playwright test suite (6 suites: homepage, mobile, accessibility, navigation, redirects, SEO). Schema library (`src/lib/schema.ts`) centralizing JSON-LD generation. Added `--build-rgb`/`--transform-rgb`/`--care-rgb` tokens, replaced ~57 hardcoded RGBA values in shared.css. GA4 event tracking on confirmation pages. Added `payment-confirmed` meta description. Google Ads tracking fixes: CSP img-src for Google domains, removed phone double-conversion bug, Sudbury form bbConvert consistency. Sudbury landing rewrite: transactional hero, inline email form, trust section. |
| 12.1.0 | Feb 2026 | Tier selector redesign: Removed container border (kept gradient background) for softer, atmospheric feel. Added tier-colored radial spotlight backgrounds to each button — `radial-gradient(circle at 8% 50%)` emanating from the accent dot, intensifying on hover (8%→15%) and active (18%). Increased button padding (`1.25rem 1.75rem`), border-radius (`--radius-lg`), max-width (300px), flex basis (220px). Bumped label font to `--text-lg` (18px), subtitle to `--text-sm` (14px), accent dot to 10px. Consolidated footer from stacked phone/intake/compare elements into single horizontal text-link row with `·` separators (stacks vertically on mobile ≤480px, dots hidden). Updated all responsive breakpoints (768px, 480px) and touch device reset for new radial gradient backgrounds. |
| 12.1.1 | Feb 2026 | Comprehensive audit pass (32 items, P0–P3). P0: Fixed broken Calendly embed on payment-confirmed, deleted orphaned start.astro, added bbConvert guard on sudbury, rewrote sitemapX with current routes. P1: Deleted ~620 lines dead V10 CSS from homepage.css, added missing `scrollHintAppear`/`scrollHintPulse` keyframes, added `visibilitychange` pause to 2 rAF loops, fixed booking/schedule logout redirect, fixed skip-link on `includeMainCss=false` pages, added CORS headers to 4 API endpoints, fixed sitemap/noindex contradictions, added compare.astro to sitemap. P2: Deduplicated `generateToken` in booking/create-token, updated stale V10 Calendly URL map + booking labels to V11, fixed heading hierarchy on care + group pages, aligned client-side email regex with canonical RFC 5321, documented non-standard 600px breakpoints, updated CLAUDE.md `main.css` references to `shared.css` + `homepage.css`. P3: Removed production console.logs, consolidated rate limiter, extracted `getClientEmail()` to shared db.ts, added meta descriptions to 5 noindex pages, added `<lastmod>` to all sitemap entries, fixed HeaderIntake default backHref, fixed `--transform-accent` token reference. |
| 13.0.0 | Mar 2026 | V13 "Quiet Authority" visual refinement + intro auto-dissolve. Visual: removed cursor-follow glow, hero text glow, process beam effect; reduced contact section spotlights from 3→2; softened tier group ambient glows (opacity 0.12→0.06); slowed CTA gradient spin (3s→6s); deleted ~500 lines dead V10/V12 CSS from homepage.css. Intro: converted from manual click/tap/scroll-to-begin to auto-dissolve (800ms pause after 3.2s animation, ~4s total); switched `sessionStorage`→`localStorage` (plays once per device ever, not per session); removed scroll hint HTML/CSS (~80 lines); kept scroll handler as safety net. API: extracted shared `maskEmail()` to `validation.ts`, added `escapeHtml()` to booking email template. Sitemap: added `<lastmod>` dates. Hub pages: minor heading/spacing tweaks on build + care. |
| 13.0.1 | Mar 2026 | Dot-matrix B logomark rollout + sub-brand separators. Migrated all remaining components (HeaderCanonical, HeaderIntake, HeaderMinimal, HeaderTierBadge, FooterMain, TierGroupHeader) and 16 pages from PNG to SVG dot-logomark. Added `B | Name` pipe separator to all hub pages, 9 detail pages, homepage tier group headers, and ServiceDetailLayout. Reduced logomark sizes for visual balance (28px→22px→18px across breakpoints). Fixed intro dot animation fading to black on mobile (removed stale `brightness(0) invert(1)` filter from `logoRevealMobile`). Tightened hero CTA mobile gap (1rem→0.625rem). |
| 13.0.2 | Mar 2026 | Visual cohesion audit (13 items, P0–P4). P0: Removed stale `/styles/main.css` reference from `compare.astro` (was causing console error since V12 CSS split); added Cloudflare Web Analytics domains to CSP `script-src`/`connect-src` in `vercel.json`. P1: Reduced homepage section padding from `--space-2xl` (12rem) → `--space-xl` (8rem); reduced section header margin `--space-xl` → `--space-lg`; reduced about gap and contact padding proportionally; tightened 768px/480px responsive breakpoints. P2: Removed obsolete hero scroll hint HTML + ~70 lines CSS; added `border-top` to `.intake-prompt` for visual anchoring; added `border-top` on first FAQ item; bumped FAQ summary padding `--space-sm` → `--space-6` (1.5rem). P3: Breadcrumb hover now uses tier accent color via `rgb(var(--svc-r/g/b))` in ServiceDetailLayout; intake progress text bumped from `--text-subtle` → `--text-muted`. P4: Mobile tier selector spotlight radial gradient opacity bumped 0.08 → 0.12 at 480px. |
| 13.1.0 | Mar 2026 | Homepage layout fix + tri-colour living accents. Removed full `<BPOSSection />` embed (~800 lines) from homepage conversion funnel (was between Process and About, breaking narrative arc). Replaced with lightweight B-POS teaser card between FAQ and Contact linking to `/bpos`. Added tri-colour living gradient accents across homepage: section label `::before` lines sweep amber→violet→blue (8s loop); process connectors use tri-colour gradient with 12s sweep; process ring hover shows layered amber/violet/blue box shadows; outcome dots use tier-specific colors (amber/violet/blue) with soft glows; B-POS teaser card gets tri-colour gradient border on hover. Added B-POS product page at `/bpos` with dedicated `BPOSSection.astro` component. New assets: `bpos-og-hero.png`, `bpos-logo-mark.png`, `bpos-logo.png`. All new animations respect `prefers-reduced-motion`. |
| 13.3.0 | Apr 2026 | Intake simplification for 65+ usability (Workstream A of a broader ecosystem pass). `/intake` now renders a **simple 6-field form** as default (Name, Email, Phone, "What do you need help with?" 4-option radio, "Best way to reach you" 3-option radio, optional "Anything else?" textarea). Tier params (`?tier=amber\|violet\|blue&offer=<slug>`) pre-select the matching "need" radio and propagate through to Formspree subject + Pushover source. The existing 3-step tier-aware wizard is preserved behind `/intake?full=1`, reachable via a "Switch to the detailed form" link. Both views share the same `intake.astro` file with a client-side view toggle. Legibility fixes across both: visible required-field asterisks, plain-language field-specific error messages, back button shown in ghost/disabled state on wizard step 1 (instead of hidden), wizard step scroll respects `prefers-reduced-motion`, Enter key no longer auto-advances wizard steps. Added `tier-intake-simple` source label to `api/notify.ts`. Form-level error element (`simpleFormError`) replaces the previous approach of surfacing fetch-failure errors on the notes field. Part 1 of a plan also covering a post-intake questionnaire and client-portal simplification (both in the `system-build` repo). |
| 13.4.0 | Apr 2026 | **Workstream B — Brand Discovery Questionnaire.** New magic-link-gated client onboarding flow at `/questionnaire` + confirmation at `/questionnaire-confirmed`. 8-step wizard (35+ fields across Basics, Vision, Audience, Products, Look & Feel, Website, Timeline & Priorities, Anything Else) with auto-save on every field change (debounced 1s, sliding 30-day session) and an optional project-specific step 9 (addendum system). Schema defined once in `src/lib/questionnaire-schema.ts` — rendered by the Astro page and re-validated server-side on every save. Code-defined addendums live in `src/lib/questionnaire-addendums/<key>.ts` with a static registry in `index.ts`; first slot registered for `hang-in-there` (placeholder content). Three new Postgres tables (`questionnaire_projects`, `questionnaire_tokens`, `questionnaire_sessions` with JSONB `responses` + `field_updated_at`) + 8 new helpers in `api/_lib/db.ts`. Six new TypeScript API endpoints under `api/questionnaire/`: `create-token` (admin-gated via new `QUESTIONNAIRE_ADMIN_SECRET`), `access`, `check-access`, `save-field`, `complete`, `logout`. On completion: Pushover high-priority ping (`source: 'questionnaire-completed'`) + Resend HTML-table summary email to `QUESTIONNAIRE_ADMIN_EMAIL` (defaults to `hello@bertrandgroup.ca`). Reuses existing `_lib/crypto`, `_lib/cookies`, `_lib/html`, `_lib/validation`, `_lib/rate-limit`. New Section 26 in CLAUDE.md documents the full flow. Minimal-admin scope — full admin list/view/PDF export deferred to `system-build` where the real CRM lives. Workstream C (portal simplification, system-build repo) still pending. |
| 13.5.0 | Apr 2026 | **Tier-consistency pass (5 fixes).** (1) Logo-click intro replay: added `html.no-intro` CSS overrides in `homepage.css` so reveal animations (fluorescent flicker, header descend, hero fade-in, spotlight fade-in) no longer re-fire on every reload when the intro has already been seen; infinite ambient drift still runs. (2) Meetings framing unified to "optional throughout" across all three tiers — Build "0 meetings" → "Optional (request any time)", Transform "2–4 meetings" → "Up to 4 optional" (with "suggested Discovery/Direction Approval/Pre-Launch QA; skip for fully async" caveat), Care preserved (Bronze "Optional", Silver "Monthly optional", Gold "1–2 monthly"). Homepage FAQ answer + §1.4 spec tables updated. (3) CTA verb standardized to `Get started →` across all Build + Transform detail pages, all homepage OfferCards, and the Transform hub. Gold keeps `Apply →` for scarcity framing. OfferCard default prop changed from `Get Started` to `Get started`. (4) Detail-page section order unified to story-first (What's included → Not included → Best for → stats grid) across all 9 detail pages; Build's 3 pages were the outliers and now match Transform/Care. (5) `/compare` Build timeline corrected from "1–4 weeks" to "7 days – 4 weeks" (desktop table + mobile card); Meetings row reframed for all tiers. Touched 17 files. |
| 13.6.2 | Apr 2026 | **Intro policy simplified to once-per-browser-session.** The v13.6.1 approach (device-wide `localStorage` flag + auto-dissolve cleanup + DOM removal) interacted badly with iOS Safari's Page Cache / bfcache, which could restore the homepage into a frozen mid-intro or end-frame state when the user tapped "Home" or swiped back from any sub-page. Switched the entire policy to **`sessionStorage` only**: intro plays exactly once per browser session (the very first homepage load in that tab), and every subsequent load in that session — fresh navigation, reload, bfcache restore, or anything else — skips straight to the hero via the existing `html.no-intro` critical-path CSS. `localStorage` is no longer read or written by the intro code. The synchronous `<head>` script now checks `sessionStorage.getItem('bb_intro_seen')` (plus `?skip` / `?intro` bypasses), and the IIFE sets the session flag at the moment the intro starts playing (not at the end). A `pageshow` listener with `event.persisted === true` still force-completes bfcache restores as a belt-and-suspenders. All other complexity (`localStorage` writes, referrer checks, stuck-intro heuristics, visibilitychange handler) removed — the code is ~50 lines shorter and has one clear mental model: new session → plays, same session → skipped. New sessions (new tab, new browser, restart) replay the intro naturally. Verified in preview: fresh session plays the full 4s + 0.8s + ~3s dissolve sequence; immediate navigation to `/intake` and back lands directly on the hero with no intro frame (200ms sample after return confirms `html.no-intro` + `intro-complete` + `heroAnimate` + intro element removed). |
| 13.6.1 | Apr 2026 | **Intro: true one-play-per-device + bfcache-safe.** Fixes the long-standing issue where swiping back to the homepage on mobile landed users on a frozen mid-intro frame (restored from iOS Safari's back/forward cache / Page Cache). Two-part fix in `src/pages/index.astro`: (1) `localStorage.setItem('bb_intro_seen', '1')` is now set **at the moment the intro starts playing**, not at the end — so if the user navigates away 1s into the intro, any subsequent fresh-load visit still treats the intro as seen and skips it. (2) Added a `pageshow` listener that fires `completeIntroImmediately()` when `event.persisted === true` (bfcache restore) — idempotent helper that removes the `.intro` element, adds `no-intro`/`intro-complete`/`intro-scrolled` classes, shows the header/hero, and sets the seen flag. Handler only fires on persisted restores, so fresh-load intro playback is untouched. Verified via synthetic `PageTransitionEvent` dispatch during mid-intro (intro element removed, completion classes applied) plus visual confirmation that the first-visit intro still plays end-to-end. |
| 13.6.0 | Apr 2026 | **Mobile scroll usability + wordmark refinement.** Root cause of "page locks at mid-lower position on mobile" was the homepage defaulting to scroll-snap on mobile (`body.scroll-snap-enabled` + `scroll-snap-type: y proximity` + `scroll-snap-align: start` on every `.hero` and `.section`). Every touch scroll snapped to a section boundary, making the page feel stuck. Default mobile scroll mode in `index.astro:1420` changed from `fullpage` → `free` (opt-in still available via `?scroll=fullpage`). (1) Homepage scroll-up snap-lock deleted (old lines 1269–1271) — users can scroll freely in both directions after intro dissolves. (2) Intro auto-cleanup: ~3.1s after fade triggers, `.intro` is removed from DOM, `body.intro-static` removed (dropping the 100vh `.page` margin), and scroll re-anchored so the user stays at the same visual position. Applied to both auto-dissolve path and manual-scroll safety-net path. (3) `100vh` → `100vh` + `100dvh` fallback on `.service-page` (ServiceDetailLayout, build/transform/care hubs) and `.intake-page`; `overflow: hidden` → `overflow-x: clip` on the same (preserves horizontal spotlight clipping without vertical-scroll interference on iOS). (4) Mobile menu resize failsafe — both `HeaderUniversal.astro` and homepage mobile menu release `body.style.overflow` if viewport widens past 1024px while menu is open (prevents orientation-change scroll lock). (5) Wordmark cleanup — `HeaderMinimal` simplified from multi-span `-short`/`-full`/`-sep`/`-sub` structure to single `<span>BERTRAND BRANDS</span>` matching `HeaderCanonical`/`HeaderUniversal`; obsolete CSS removed from `BaseLayout.astro`. All wordmarks gain `white-space: nowrap` + `@media (max-width: 360px) { display: none }` with icon-spacing adjustments — on iPhone SE 1st gen (320px) only the dotted B remains; "Bertrand Brands" never wraps. Touched 8 files. |
| 13.7.0 | May 2026 | **New intro: Pull Focus.** Replaces the dot-matrix scatter-and-converge that has been the default since v13.0 with a calmer photographic mechanic. The dotted B mark and the wordmark resolve together via a single shared focus-pull gesture: each B dot starts as a soft luminous blob (`filter: blur(10px) scale(1.4)`) and resolves to a crisp pixel; the wordmark animates the same way at type scale (`blur(40px) scale(1.04) letter-spacing(0.35em)` → crisp). Per-dot timing uses the existing random `--dot-delay` (0–0.4s) so dots resolve at slightly different paces — the "Polaroid developing unevenly" feel. Soft amber/violet/cool ambient haze sits at center throughout. Total runtime ~3.5s, then existing auto-dissolve + once-per-session policy unchanged. Variant infrastructure preserved: `?intro=a` replays the legacy scatter, `?intro=b` plays the synced flavour (all dots focus together), `?intro=d` plays the centre-out flavour (radial reveal from B centre). Files touched: `src/pages/index.astro` (default `'a'` → `'c'`), `public/styles/homepage.css` (replaced V14 variant block with shared `pullFocusDot` keyframe + per-variant delay strategies + mobile keyframe `pullFocusDotMobile` with lighter blur), `src/components/VersionStamp.astro`. Mobile uses `blur(6px) scale(1.3)` for GPU; haze backdrop drops from 120px → 60px blur. No JS letter-splitting needed (pure CSS now). |
| 13.8.0 | May 2026 | **Universal pill radius for all buttons + choice tiles.** New token `--radius-pill: 999px` added to `tokens.css` (alongside existing `--radius-sm/md/lg`). Single source of truth for fully-rounded radii. Applied to all primary CTAs and choice tiles: `.hero__cta` (homepage hero), `.offer-card__cta` (offer cards in 3 tier groups), `.tier-selector__option` (intake-prompt picker tiles), `.header__link--portal` (CLIENT PORTAL nav button), `.intake-simple__submit` + `.intake-nav__btn` (intake form submit + wizard navigation), `.intake-simple__field--radios > label` (simple-form radio choice tiles). The pre-existing `999px` literals in `shared.css` (back-link pill, footer CTA, gold-application pill) remain unchanged — they were already pill, just not yet tokenized; future cleanup pass can swap those to `var(--radius-pill)` for consistency. Cards (`.offer-card`, `.tier-card`, `.tier-wrapper`) stay rounded-rectangle (12–16px) — they're surfaces, not buttons. Files touched: `public/styles/tokens.css`, `public/styles/homepage.css`, `public/styles/shared.css`, `src/pages/intake.astro`, `src/components/VersionStamp.astro`. |
| 13.9.0 | May 2026 | **Removed Showcase nav dropdown (temporarily).** The "Showcase" header dropdown (B·POS / TheraKeep menu) is gone from the nav for now — the underlying anchor sections (`#bpos`, `#therakeep`) and product page `/bpos` are untouched, just no longer linked from the global header. Removed: dropdown markup in `HeaderCanonical.astro` + `HeaderUniversal.astro` (12 lines each), dropdown toggle JS in `HeaderUniversal.astro` (12 lines) and `index.astro` (12 lines), and the `:not(.header__dropdown-trigger)` exclusion in the mobile menu navLinks selector. Left intact: `.header__dropdown-*` CSS rules (inert without markup; can be reaped in a later cleanup pass), the BPOS + TheraKeep teaser cards on the homepage, and `/bpos` page. Files touched: `src/components/HeaderCanonical.astro`, `src/components/HeaderUniversal.astro`, `src/pages/index.astro`, `src/components/VersionStamp.astro`. |
| 13.10.0 | May 2026 | **V14 prelude — header declutter + magnetic-snap hamburger.** First incremental visible step toward the V14 visual foundation pass. (1) **Header trimmed to 2 items** on desktop: replaced 5 inline links + divider + Client Portal pill with a single `Menu` dropdown (Services / How It Works / About / Compare) plus `Get a Quote` CTA. The dropdown reuses the inert `.header__dropdown-*` CSS infrastructure left behind from v13.9.0's Showcase removal — no new CSS surface. (2) **Client Portal moved to footer** parent-line utility row (`FooterMain.astro` + `FooterMinimal.astro` + the inline footer on `index.astro`). Existing clients still find it; prospect-facing CTAs no longer compete with portal-link weight. (3) **Magnetic-snap toggle animation** replaces the 2014-era rotate-and-translate trick on `.header__toggle`. Three lines slide vertically to collide at center (`translateY(±11px)`), middle vanishes (`scale(0)` + opacity 0), outer two rotate ±45° to form X. Heavy under-/over-shoot bezier `cubic-bezier(0.9, -0.4, 0.1, 1.4)` over 0.46s gives the kinetic "snap" feel. Selected from a 15-variant lab at `/test-toggle` (noindex). (4) Restored `:not(.header__dropdown-trigger)` exclusion in mobile-menu navLinks selectors so the trigger doesn't auto-close the drawer; added dropdown toggle JS (IIFE) to both `HeaderUniversal.astro` and `index.astro`. Files touched: `HeaderCanonical.astro`, `HeaderUniversal.astro`, `FooterMain.astro`, `FooterMinimal.astro`, `index.astro` (mobile-menu selector + dropdown JS + inline footer), `BaseLayout.astro` (toggle CSS), `shared.css` (toggle CSS, kept in sync). Lab page `/test-toggle` added for the V14 toggle-animation A/B; noindex, unlinked. |
| 13.11.0 | May 2026 | **Private client discovery questionnaire shipped at `/ncp`.** New standalone, tap-driven discovery questionnaire for prospect / early-stage clients, served at the vanity URL `bertrandbrands.ca/ncp` (sent directly to the client; `noindex, nofollow`, unlinked, not in sitemap). First bespoke build is for Mike Fulcher / NCP Electrical. Self-contained Astro page (no `shared.css` deps) — a V14 surface using the locked tri-colour "gradient chrome only" palette (gradient on progress bar / primary buttons / hero accent word / ambient glow; amber retained on functional accents). On finish, answers POST to Formspree (`xnjjgoay`) + `/api/notify` (`source: 'discovery-ncp'`, label "NCP Discovery Session" — see §25.4), then a copy / download / print export is offered. Created by moving the form from its prior path under `src/pages/welcome/mike-fulcher/` to `src/pages/ncp.astro` (relative imports repointed; stale "no backend" header comments corrected). This deploy also carries the previously-uncommitted v13.10.0 header work (it had never been pushed). Files: `src/pages/ncp.astro` (new), `api/notify.ts`, `VersionStamp.astro`, `CLAUDE.md`. |
| 13.12.0 | May 2026 | **Discovery answers now flow into the CRM dashboard.** `/ncp`'s `submitDiscovery()` now fire-and-forgets a POST to a new `system-build` endpoint (`/api/discovery` on `dash.bertrandbrands.ca`) that creates a NEW lead (status `NEW`, source `discovery-ncp`) — readable summary in the lead's `message`, raw structured answers in `formData` — and fires a Pushover ping deep-linking straight to the lead (`/leads/{id}`, priority 1, sound `cashregister`). No client/user is created and no DB migration is needed; Scott reviews the answers and clicks "Convert to Client" manually from the dashboard. Replaces the old `/api/notify` Pushover call, which pinged the wrong domain (`dash.bertrandgroup.ca`) with no lead record behind it (the "ping says leads but no data" problem). Formspree (`xnjjgoay`) is preserved as the gating email backup; it is NOT webhooked to the CRM, so there is no double-lead. The new endpoint (in `system-build`, not governed by this VersionStamp) mirrors the proven Formspree intake route: input sanitization, encryption parity (`isEncryptionConfigured()`/`encrypt()`), `activity_logs` entry, spam-pattern check, 100 KB body cap, rate limit (`INTAKE`/`discovery`), and a CORS allow-list (`bertrandbrands.ca`, `www`, localhost) with an `OPTIONS` preflight handler. §25.4 already documents the `discovery-ncp` source label. Files: `src/pages/ncp.astro`, `VersionStamp.astro`, `CLAUDE.md` (this repo); `src/app/api/discovery/route.ts` (system-build, new). |
| 14.0.0 | Jun 2026 | **V14 — Business Foundations repositioning.** Homepage restructured around the business-development-and-systems-studio positioning (post-NCP Electrical). New narrative order: Hero → What We Build → Case Study → Process → Engagement Paths → About → Phone CTA → FAQ → teasers → consultative Contact. (1) **Hero**: "Digital foundations for businesses ready to operate better." — Inter 500 decisive weight, amber flicker on "operate better"; subtitle names websites / intake systems / operational tools; secondary CTA "What we build". (2) **Services section replaced**: tier selector + 9 OfferCards removed from the homepage in favour of a 2×2 hairline **pillar grid** at `#packages` (Brand & Web Foundation / Intake & Customer Flow / Operations & Internal Systems / Growth Partnership) — amber indices, dot-matrix list markers, slab hover. (3) **NCP Electrical flagship case study** at `#work`: editorial lede, slate scope chips, Before → The Foundation → The Growth Path columns (amber-accented middle), honest no-metrics Fraunces footnote, living amber glow (22s breathe). (4) **Process journey renamed** Diagnose / Design / Build / Systemize / Improve with new icons, tooltips, and one-liners; process CTA now "Start a foundation review →". Also fixes a long-standing production bug: literal `—` escape text rendered visibly in process labels/tooltips (Astro interprets JS escapes in component props but not in HTML text) — all visible copy now uses real UTF-8 characters. (5) **Engagement Paths** section at `#paths`: Foundation Build (→ /build, from $750), Launch + Intake (→ /transform, scoped), Systems & Growth Partnership (→ /care, from $249/mo) — pathways into the unchanged V11 tier pages and `/intake?tier=` params; **no pricing or offers invented**; tier hub/detail pages, /intake, /compare untouched. (6) Contact reframed to consultative "Start with a foundation review"; About copy rewritten to systems-studio positioning; FAQ gains "Do you only build websites?"; footer CTA → "Start a foundation review →"; homepage meta/OG/Schema.org descriptions updated. (7) **Nav**: "Work" added to Menu dropdown in `HeaderCanonical` (`#work`) and `HeaderUniversal` (`/?skip#work`). (8) New tokens `--text-warm` (#f3efe8), `--slate`/`--slate-rgb` (#8b94a7); V14 CSS block appended to `homepage.css` (pillars, case frame, path cards; responsive 1024/768/480, touch + reduced-motion handling). JS: removed tier-selector and offer-card click IIFEs; rewrote process one-liners. `OfferCard.astro`/`TierGroupHeader.astro` now unused (kept on disk — reap with dead `.offer-grid`/`.tier-group`/`.intake-prompt`/`.tier-selector` CSS in a follow-up cleanup patch). Fixed stale pre-reorg dev path in `.claude/launch.json`. Files: `index.astro`, `HeaderCanonical.astro`, `HeaderUniversal.astro`, `VersionStamp.astro`, `homepage.css`, `tokens.css`, `launch.json`, `CLAUDE.md`. Not deployed — local preview verified desktop + mobile. |
| 14.0.1 | Jun 2026 | **V14 dead-code reap (PATCH).** Removed everything orphaned by the v14.0.0 homepage repositioning. (1) `homepage.css`: deleted the entire V11 SERVICE TIER SYSTEM block (~1,125 lines / 35 KB) — `.tier-group` + amber/violet/blue ambient-glow keyframes, `.tier-group__header`, `.offer-grid`, all `.offer-card__*` internals, `.intake-prompt*` + `intakeGradientDrift`, `.tier-selector*` (incl. breathing/arrival/responsive/touch/reduced-motion rules), a stray `.offer-card__exclusions` focus rule in the FAQ block, and all `data-scroll="cascade"` rules (base + scroll-complete + mobile + reduced-motion children). Preserved the `#packages` ≤480px section-spacing rules by relocating them into the V14 responsive block. `.tier-card` base styles in **shared.css untouched** — still used by `sudbury.astro`. (2) Deleted three zero-importer components: `OfferCard.astro`, `TierGroupHeader.astro`, and `BPOSSection.astro` (orphaned since the v13.2.1 B·POS one-pager redesign — verified `/bpos` doesn't import it and uses no `data-scroll`). (3) `index.astro`: removed the three cascade branches from the scroll-reveal IIFE (reduced-motion, already-scrolled-past, and per-frame `update()` stagger loop). (4) `.claude/launch.json`: removed dead `ncp`, `ncp-inv` (pre-reorg script paths), and `canvas-dev` (directory no longer exists) entries — `dev` + `vercel-dev` remain; file re-validated as JSON. Verified: zero references to removed class families across `src/`; `npm run build` green (34 pages); homepage (pillars/case study/paths render identically, 15 scroll reveals active) and `/sudbury` (tier-cards styled from shared.css) checked in preview with clean consoles. Not deployed. |
| 14.0.2 | Jun 2026 | **CLAUDE.md redefinition for V15 (PATCH, docs).** Adopted the V15 Visual Language Reset as governing direction — new §27 (thesis: "one studio, two lighting conditions"; three moves: mixed-case wordmark, dual light/dark theme, material textures; material roles table; light-mode accent ramp; phase plan + pre-V15 bug gate). Scoped §5.3's living-light hard rule to dark mode only; marked §6.1 tokens as the dark half of future V15 pairs. Accuracy fixes: §22 rewritten to the actual v13.10/V14 header (Menu dropdown pill, dot-logomark.svg, single-span wordmark, portal in footer at `clients.bertrandbrands.ca` — doc previously showed the pre-v13.10 7-link nav and the wrong portal domain); §13 system-build domains corrected to `dash.bertrandbrands.ca`/`clients.bertrandbrands.ca` and ecosystem cross-refs fixed (sections 13–15, not 14–16); §4 tree updated (removed deleted `OfferCard`/`TierGroupHeader`/`BPOSSection`, added `ServiceDetailLayout`/`IntakeLayout` + 9 undocumented pages); §7.4 coverage table 27→34 pages (all verified); §16 gained Product/Utility/Private routes block; §18.5 offer-card note marked removed. Header banner now flags the stale ecosystem CLAUDE.md. `VersionStamp.astro` bumped. Docs-only — no site changes, not deployed. |
| 14.1.0 | Jun 2026 | **Track A — conversion + proof batch (MINOR).** First batch of the V15 relaunch strategy ("make the site produce clients"). (1) **Phone CTAs fixed**: all five desktop `phone-link__desktop` spans (hero, process CTA, paths footer, contact, footer) converted to real `tel:` anchors; misleading `aria-label="Phone number"` removed (screen readers now hear the digits); `cursor: default; user-select: all` → `cursor: pointer`. (2) **Mobile drawer**: scrim 0.5 → 0.72, glass pill alpha 0.65 → 0.92 (blur no longer load-bearing), and the nested Menu dropdown **flattened** — trigger hidden ≤1024px, section links render directly in the drawer (BaseLayout + shared.css in sync). (3) **Contrast floor**: `--text-subtle` → `--text-muted` on `.phone-cta__note`, `.case-foot__note`, `.process-journey__hint` (also dropped its 0.6 opacity), and the contact mailto (also xs → sm). (4) **44px touch targets**: `.path-card__cta`, `.path-card__detail`, mobile + desktop `.header__dropdown-item`. (5) **NCP proof**: before/after exhibit images added to the case study (`.case-exhibits` grid, `public/assets/work/`, lazy-loaded; consent granted Jun 2026 — see projects/NCP Electrical/showcase/README); case label "Case Study — 001" → **"Job 26-04 · Client Work"** (year-coded job numbering standard — no lifetime-count tell). (6) **About moved up** from position 8 → directly after the case study (proof → person → process). (7) Intro deliberately untouched (Scott: keep once-per-session). Also: discreet "Site by Bertrand Brands" credit added to ncpelectrical.ca footer legal line (NCP repo, deploys with Mike's site). Clears the §27.3 pre-V15 bug gate. Not yet deployed. |
| 14.2.0 | Dec 2026 | **Back Office work showcase (MINOR).** New page `/work/ncp-back-office` — how the NCP Electrical \| Back Office system was developed and is still being developed: where it started (true job cost), three things the work corrected, the six rules that keep it simple, and what is still in progress. (1) **Page**: self-contained (`.bo-*` classes, tokens only, no `homepage.css` dependency), living amber glow (22s breathe, off under reduced motion), 44px targets, `VisitorNotify` included; wide desktop captures pan horizontally ≤768px. Deliberately no AI mention (§1.6), no job number yet, and nothing about the product angle. (2) **Screens**: seven WebP captures in `public/assets/work/back-office/`, taken from a local copy of the system running fictional demonstration data — no client records. (3) **Homepage**: new `.case-next` "Behind the front door" link block inside the NCP case study (`#work`), between the three columns and the case foot; stacks ≤768px. (4) **Public**: canonical set, listed in `sitemap.xml` (Scott confirmed NCP's consent, Dec 2026). (5) Docs: §1.5, §4 tree, §7.4 coverage → 36/36, §16 route entry. **Known follow-ups (not in this version):** `/compare` footer shows the phone number twice — the `.phone-link__*` toggle rules live only in `homepage.css`; the showcase page carries a local copy as a workaround until they move to `shared.css`. Four Playwright tests (×2 viewports) fail before and after this change: three look for pre-v13.10/v14.0 elements (`.tier-group`, a header-level `Services` link); the homepage console-error check was not diagnosed. Files: `src/pages/work/ncp-back-office.astro` (new), `public/assets/work/back-office/` (new), `src/pages/index.astro`, `public/styles/homepage.css`, `public/sitemap.xml`, `VersionStamp.astro`, `CLAUDE.md`. Goes live when the pull request is merged and deployed. |
| 14.2.1 | Dec 2026 | **Stylesheet loader fix (PATCH).** Reported by Scott: a very large phone icon at the bottom of the homepage. Cause: `shared.css` is loaded deferred (`media="print"`, switched to `all` by a small inline script in `BaseLayout.astro`). That script sits behind the font stylesheets (Typekit, `fonts.css`, `tokens.css`), so whenever `shared.css` finished loading first — typical on repeat visits, when it is already cached — the script attached its `onload` handler too late and the stylesheet stayed switched off for the whole page. The most visible symptom was the mobile-only `.floating-phone` button at the end of the homepage: its icon has no size without `shared.css`, so it filled the page width. Affected every page that uses `shared.css`, and has been in the code since March 2026 (not introduced by v14.2.0). (1) **Loader**: the `<link>` now carries its own `onload="this.media='all'"`, and the script became a safety net that applies the sheet immediately if it has already loaded (`s.sheet`), else listens for `load`. (2) **Guard**: `.floating-phone` SVG in `index.astro` gets `width="20" height="20"` so it can never render oversized even with no stylesheet. Verified on the built site with the font request delayed: 10 of 10 tested page loads stuck before, 0 after; all 25 pages that use `shared.css` switch it on; click-through home → showcase → back clean at 1440px and 390px. Files: `src/layouts/BaseLayout.astro`, `src/pages/index.astro`, `VersionStamp.astro`, `CLAUDE.md`. |

---

## 22. Header Navigation Standard (LOCKED — V14, updated v13.10)

The homepage header (`src/pages/index.astro` via `HeaderCanonical.astro`) is the canonical reference for all pages. All landing pages and sub-pages must match this structure.

> **V15 note:** Phase 1 of the V15 reset (§27) changes the wordmark from `BERTRAND BRANDS` to mixed-case `Bertrand Brands`. Structure below stays; the wordmark text, tracking, and weight change when Phase 1 lands.

### 22.1 HTML Structure (v13.10+ — Menu dropdown)

```html
<header class="header">
    <div class="header__glass">
        <div class="header__inner">
            <a href="/?skip" class="header__logo" data-astro-reload>
                <img src="/assets/dot-logomark.svg" alt="" class="header__logo-icon" width="40" height="40" loading="eager" fetchpriority="high" />
                <span class="header__wordmark" aria-label="Bertrand Brands">BERTRAND BRANDS</span>
            </a>
            <button class="header__toggle" aria-label="Toggle menu" aria-expanded="false" aria-controls="mainNav">
                <span></span>
                <span></span>
                <span></span>
            </button>
            <nav class="header__nav" id="mainNav">
              <div class="header__nav-pill">
                <div class="header__dropdown">
                  <button class="header__dropdown-trigger header__link" type="button" aria-controls="mainMenu" aria-expanded="false">
                    Menu
                    <svg class="header__dropdown-chevron" ...>...</svg>
                  </button>
                  <div class="header__dropdown-menu" id="mainMenu" role="menu">
                    <a href="#packages" class="header__dropdown-item" role="menuitem">Services</a>
                    <a href="#work" class="header__dropdown-item" role="menuitem">Work</a>
                    <a href="#process" class="header__dropdown-item" role="menuitem">How It Works</a>
                    <a href="#about" class="header__dropdown-item" role="menuitem">About</a>
                    <a href="/compare" class="header__dropdown-item" role="menuitem">Compare</a>
                  </div>
                </div>
                <a href="tel:+17054133705" class="header__link header__link--cta header__link--cta-call">Call Now</a>
                <a href="/intake" class="header__link header__link--cta header__link--cta-form">Get a Quote</a>
              </div>
            </nav>
        </div>
    </div>
</header>
```

### 22.2 Nav Structure (V14 — LOCKED)

| Order | Element | Href (Universal) | Href (Canonical) | Class |
|-------|---------|-------------------|------------------|-------|
| 1 | Menu dropdown trigger | — (button) | — (button) | `header__dropdown-trigger header__link` |
| 1a | → Services | `/?skip#packages` | `#packages` | `header__dropdown-item` |
| 1b | → Work | `/?skip#work` | `#work` | `header__dropdown-item` |
| 1c | → How It Works | `/?skip#process` | `#process` | `header__dropdown-item` |
| 1d | → About | `/?skip#about` | `#about` | `header__dropdown-item` |
| 1e | → Compare | `/compare` | `/compare` | `header__dropdown-item` |
| 2 | Call Now (mobile) | `tel:+17054133705` | same | `header__link header__link--cta header__link--cta-call` |
| 3 | Get a Quote (desktop) | `/intake` | same | `header__link header__link--cta header__link--cta-form` |

**CTA is responsive:**
- Mobile: "Call Now" (tel: link) via `.header__link--cta-call` (hidden on desktop)
- Desktop: "Get a Quote" (→ /intake) via `.header__link--cta-form` (hidden on mobile)
- In mobile menu (`.is-open`), both CTAs are visible

**Rules:**
- Homepage (`index.astro` via `HeaderCanonical.astro`) uses bare anchor links (`#packages`, `#work`, `#process`, `#about`)
- Sub-pages use `HeaderUniversal.astro` with `/?skip#section` links to bypass the intro animation
- **Client Portal is NOT in the header** (since v13.10) — it lives in the footer utility row, pointing to `https://clients.bertrandbrands.ca`
- Mobile-drawer caveat: the desktop dropdown pattern currently nests inside the mobile drawer (two taps to reach section links) and the drawer panel is `rgba(0,0,0,0.5)` with no backdrop blur — both flagged in the Jun 2026 design critique as pre-V15 fixes (flatten links into the drawer on mobile; raise panel alpha to ~0.92)

### 22.3 Logo Configuration

- **Logomark**: `/assets/dot-logomark.svg` (dot-matrix B, since v13.0.1) — always present
- **Wordmark**: single static span, Inter, `white-space: nowrap`; hidden entirely ≤360px (icon-only, since v13.6). The v8-era collapse/expand animation and `| Brand & Web Systems` suffix are retired.
- **Link**: `/?skip` — returns to homepage, bypassing intro
- **Alt text**: Logomark has empty alt (decorative), wordmark has `aria-label="Bertrand Brands"`

### 22.4 Mobile Menu Toggle

Three-span hamburger button with accessibility attributes:
- `aria-label="Toggle menu"`
- `aria-expanded="false"` (toggles to `"true"` when open)
- `aria-controls="mainNav"`

### 22.5 Landing Page Overrides

Landing pages (e.g., `sudbury.astro`) and service detail pages use CSS override to show header immediately:

```css
/* Override shared.css header to be visible by default on landing pages */
.header {
    opacity: 1 !important;
    visibility: visible !important;
    pointer-events: auto !important;
    transform: translateY(0) !important;
}

.header__logo-icon {
    opacity: 1 !important;
}

.header__wordmark {
    opacity: 1 !important;
}
```

### 22.6 Ambient Lighting (Optional)

Landing pages may include the header ambient lighting animation:

```javascript
// Ambient header lighting animation
(function() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const header = document.querySelector('.header');
    const headerGlass = document.querySelector('.header__glass');
    if (!header || !headerGlass) return;

    // Immediately enable lights (no intro animation on landing pages)
    header.classList.add('lights-on');

    let pos1 = 15, pos2 = 85, dir1 = 1, dir2 = -1;
    let lastFrame = 0;
    const FRAME_INTERVAL = 1000 / 30; // 30fps

    function animateLights(timestamp) {
        if (timestamp - lastFrame < FRAME_INTERVAL) {
            requestAnimationFrame(animateLights);
            return;
        }
        lastFrame = timestamp;
        pos1 += dir1 * 0.06;
        pos2 += dir2 * 0.05;
        if (pos1 > 35 || pos1 < 10) dir1 *= -1;
        if (pos2 > 90 || pos2 < 60) dir2 *= -1;
        headerGlass.style.setProperty('--orange-pos-1', pos1 + '%');
        headerGlass.style.setProperty('--orange-pos-2', pos2 + '%');
        requestAnimationFrame(animateLights);
    }
    requestAnimationFrame(animateLights);
})();
```

### 22.7 Mobile Menu JavaScript

Required on all pages with mobile menu:

```javascript
(function() {
    const toggle = document.querySelector('.header__toggle');
    const nav = document.querySelector('.header__nav');
    const header = document.querySelector('.header');
    if (!toggle || !nav) return;

    toggle.addEventListener('click', function() {
        const isOpen = nav.classList.toggle('is-open');
        toggle.classList.toggle('is-open', isOpen);
        toggle.setAttribute('aria-expanded', isOpen);
        if (header) header.classList.toggle('nav-open', isOpen);
    });

    nav.querySelectorAll('a:not(.header__dropdown-trigger)').forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('is-open');
            toggle.classList.remove('is-open');
            toggle.setAttribute('aria-expanded', 'false');
            if (header) header.classList.remove('nav-open');
        });
    });
})();
```

**Note (v13.10):** the `:not(.header__dropdown-trigger)` exclusion keeps the Menu trigger from auto-closing the drawer. The dropdown open/close itself is a separate IIFE (present in both `HeaderUniversal.astro` and `index.astro`).

### 22.8 Header Astro Components

Headers are now Astro components that render static HTML at build time (no runtime injection). Each variant includes its own scripts as `<script is:inline>` blocks.

**Available components:**

| Component | Used By | Includes |
|-----------|---------|----------|
| `HeaderCanonical.astro` | Homepage only | HTML only (scripts provided by index.astro) |
| `HeaderUniversal.astro` | Sub-pages (care, build, transform, build/*, transform/*, care/*, scottbertrand, group, sitemapX, privacy) | Mobile menu + ambient lighting + wordmark collapse |
| `HeaderIntake.astro` | Intake form (`intake.astro`) | Back button + logo |
| `HeaderTierBadge.astro` | Confirmation pages (3 pages) | Service tier badge |
| `HeaderMinimal.astro` | Ad landing page (`sudbury.astro`) | Logo only |

**Usage:**
```astro
---
import HeaderUniversal from '../components/HeaderUniversal.astro';
---
<HeaderUniversal />
```

**Wordmark behavior** (all header variants, since v13.6):
- Single static span: `BERTRAND BRANDS` (mixed-case `Bertrand Brands` arrives with V15 Phase 1 — §27)
- `white-space: nowrap` — never wraps; ≤360px the wordmark hides and only the dot-B logomark remains
- No collapse/expand animation (retired with the `| Brand & Web Systems` suffix)

### 22.9 Pages with Intentional Custom Headers

Some pages have custom header designs for specific UX or conversion purposes:

| Page | Header Component | Reason |
|------|-----------------|--------|
| `sudbury.astro` | `HeaderMinimal` | Google Ads landing page — focus on conversion |
| `intake.astro` | `HeaderIntake` | Tier-aware intake form needs back navigation |
| `payment-confirmed.astro` | `HeaderTierBadge` | Confirmation page with service tier context |
| `snapshot-confirmed.astro` | `HeaderTierBadge` | Confirmation page with service tier context |
| `booking-confirmed.astro` | `HeaderTierBadge` | Confirmation page with service tier context |

**Do not change these pages to use HeaderUniversal without explicit instruction.**

---

## 23. Language Standards

### 23.1 Copy Language (Marketing & Client-Facing)

**Avoid in copy:**
- "website design" → use "web systems" or "digital systems"
- "redesign" → use "system redesign" or "reset"
- "build" (as a noun) → use "platform" or "system"
- "development services" → use "systems work"
- "agency" → use "studio"
- "discount" / "sale" / "promo"
- Hype or trend language
- Scale-based claims

**Use in copy:**
- "systems" — core framing word
- "clarity" — value proposition
- "structure" — methodology
- "studio" — identity framing
- "platform" — for digital work
- "reset" — for strategic realignment

### 23.2 Offering Names (Exceptions)

Package names are proper nouns and are exempt from copy language rules:
- "Starter" — entry-level website package
- "Refresh" — brand + site redesign package
- "Platform" — full brand + systems build package
- "Care Essentials" / "Growth Care" / "Partner Care" — monthly support plans
- "Brandmark Kit" — add-on, uses "kit" intentionally

### 23.3 Tone Rules

- Declarative, not promotional
- No hype or trend language
- No scale-based claims
- Emphasis on systems, intent, and coherence
- Avoid "agency" framing; use "studio" framing

---

## 24. Calendly Integration & PII Handling

### 24.1 Where Calendly Is Used

| Page | Method | PII Passed |
|------|--------|------------|
| `payment-confirmed.astro` | Inline widget embed | None (widget handles collection) |
| `booking/schedule.astro` | Inline widget embed | Client email (prefill from session) |
| `intake/brand-clarity-call` (deprecated) | URL link with query params | Name, email (URL params) |
| `intake/website-clarity-call` (deprecated) | URL link with query params | Name, email (URL params) |

### 24.2 PII Risk: URL Parameter Prefill

The legacy intake pages (`brand-clarity-call`, `website-clarity-call`) pass user name and email as Calendly URL parameters:

```
calendly.com/bertrandbrands/call?name=John&email=john@example.com
```

This exposes PII in:
- Browser address bar
- Browser history
- Server access logs
- Referrer headers if Calendly redirects

**Mitigation**: These pages are deprecated (redirect to `/start`). The active booking flow (`booking/schedule.astro`) uses the inline widget with `prefill` object instead of URL params, which is the safer approach.

### 24.3 Calendly Data Handling

- Calendly collects: name, email, scheduling preferences
- Data stored on Calendly's infrastructure (SOC 2 certified)
- Bertrand Brands receives booking confirmations via Calendly webhooks/email
- No Calendly data is stored in our database — bookings are tracked through Stripe payment events

---

## 25. API Endpoints Reference

All serverless functions live in `api/` and run on Vercel Functions (Node.js). Database utilities in `api/_lib/db.js`.

### 25.1 Pricing Gate (`api/pricing/`)

Magic link system for gating premium pricing visibility.

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/pricing/request-access` | POST | Validates email, generates token, sends magic link via Resend |
| `/api/pricing/access?token=...` | GET | Consumes token, creates session, sets `bb_pricing_session` cookie |
| `/api/pricing/check-access` | GET | Validates session cookie, returns `{ hasAccess: true/false }` |
| `/api/pricing/logout` | POST | Clears session cookie |

**Security:**
- Email rate limit: 3 requests/hr per email (DB-backed, persistent)
- IP rate limit: In-memory per warm instance (resets on cold start)
- Token: `crypto.randomBytes(32)` → SHA256 hash stored in DB
- Token validity: 15 minutes
- Session duration: 4 hours
- Cookie flags: HttpOnly, Secure (production), SameSite=Lax
- CORS: Restricted to `APP_URL` origin
- Validation errors return `200 OK` to prevent email enumeration

### 25.2 Booking Gate (`api/booking/`)

Magic link system for gated booking access (client-specific). Parallels pricing gate architecture.

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/booking/create-token` | POST | Admin endpoint: validates client email, generates magic link token, sends via Resend. Authenticated via `BOOKING_ADMIN_SECRET` header. |
| `/api/booking/access?token=...` | GET | Consumes token, creates session, sets `bb_booking_session` cookie |
| `/api/booking/check-access` | GET | Validates session cookie, returns `{ hasAccess: true, clientEmail }` |
| `/api/booking/logout` | POST | Clears session cookie |

**Note:** The `create-token` endpoint is admin-only (requires `BOOKING_ADMIN_SECRET` header). The `access` endpoint queries a `clients` table to resolve client email from the token's `client_id`.

**Dependency:** Requires `clients` table in Vercel Postgres (not created by `scripts/init-db.js` — managed by system-build).

### 25.3 Snapshot Booking (`api/snapshot/`)

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/snapshot/book` | POST | Processes snapshot booking form submission |

**Request body:**
```json
{
  "name": "string (required, max 200)",
  "email": "string (required, max 254)",
  "website": "string (required, max 500)",
  "concern": "string (optional, max 2000)",
  "source": "string (optional, max 200)",
  "offer": "string (optional, max 200)",
  "rate": "string (optional, max 200)"
}
```

**Behavior:**
1. Validates all fields (type, length, email format)
2. Sends Pushover notification with masked email
3. Forwards to Formspree for email delivery
4. Returns `{ ok: true }` on success

**CORS:** Restricted to `APP_URL` origin.

### 25.4 Pushover Notifications (`api/notify.js`)

Central notification endpoint handling three types: visitor tracking, intake submissions, and generic form inquiries.

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/notify` | POST | Sends Pushover notification (visitor, intake, or form) |

**Request body (visitor):**
```json
{
  "type": "visitor",
  "page": "/current-path",
  "referrer": "https://source.com"
}
```

**Request body (intake):**
```json
{
  "type": "intake",
  "source": "unified-intake",
  "name": "...", "email": "...", "phone": "...",
  "business": "...", "website": "...", "service": "...",
  "situation": "...", "budget": "...", "timeline": "...",
  "concerns": "...", "details": "...", "description": "...",
  "challenge": "...", "context": "...", "outcome": "..."
}
```

**Request body (generic form):**
```json
{
  "type": "form",
  "name": "...", "email": "...", "service": "...", "message": "..."
}
```

**Type handling:**

| Type | Title | Priority | Sound | Geolocation | URL |
|------|-------|----------|-------|-------------|-----|
| `visitor` | "Visitor on BG Brands" | -1 (silent) | None | Vercel geo | Page URL |
| `intake` | "New {Source Label}" | 1 (high) | `cashregister` | Vercel geo | `dash.bertrandgroup.ca/leads` |
| (other) | "BG Brands Inquiry" | 0 (normal) | `pushover` | None | `bertrandbrands.ca/#contact` |

**Source labels (intake type):**
- `tier-intake` → "General Intake"
- `tier-intake-simple` → "Simple Intake" (V13.3 default — 6-field simple form at `/intake`)
- `tier-intake-amber` → "Build Tier Inquiry"
- `tier-intake-violet` → "Transform Tier Inquiry"
- `tier-intake-blue` → "Care Tier Inquiry"
- `unified-intake` → "V10 Intake" (legacy)
- `inline-starter` → "Starter Package Inquiry" (legacy)
- `inline-refresh` → "Refresh Package Inquiry" (legacy)
- `inline-platform` → "Platform Package Inquiry" (legacy)
- `exploratory-guided-intake` → "Exploratory Intake" (legacy)
- `website_conversion_snapshot` → "Website Snapshot" (legacy)
- `brand-clarity-diagnostic-intake` → "Brand Diagnostic" (legacy)
- `sudbury_focus_studio` → "Sudbury Lead"
- `questionnaire-invite-sent` → "Questionnaire Invite Sent" (v13.4+, reserved for future logging)
- `questionnaire-completed` → "Brand Discovery Questionnaire Completed" (v13.4+, fired by `api/questionnaire/complete`)
- `discovery-ncp` → "NCP Discovery Session" (v13.11+, fired by the standalone `/ncp` discovery questionnaire on finish)

**Called by:**
- `src/components/VisitorNotify.astro` — visitor tracking on every page load
- `src/pages/intake.astro` — tier-aware intake form submission
- `src/pages/sudbury.astro` — after Formspree submission
- `src/components/InlineIntakeForm.astro` — inline form on offer detail pages

**Owner exclusion:** `VisitorNotify.astro` checks `localStorage` for `bb_owner` flag (set via `?owner` URL param). Only visitor notifications are suppressed.

### 25.5 Database Utilities (`api/_lib/db.js`)

Shared module used by pricing and booking endpoints:
- `initializeDatabase()` — Creates `pricing_magic_links` and `pricing_sessions` tables if not exists
- `createMagicLink({ email, tokenHash, expiresAt })` — Inserts hashed token
- `consumeMagicLink(tokenHash)` — Finds and deletes valid (unexpired) token
- `createSession({ sessionId, email, expiresAt })` — Creates authenticated session
- `getSession(sessionId)` — Validates session exists and not expired
- `cleanupExpiredSessions()` — Removes stale sessions
- `countRecentRequests({ email })` — Rate limit check (1-hour window)

### 25.6 Shared API Utilities (`api/_lib/`)

Common utilities extracted from the pricing and booking access endpoints:

| Module | Exports | Used By |
|--------|---------|---------|
| `crypto.js` | `hashToken(rawToken)` — SHA-256 hash | pricing/access, booking/access |
| `cookies.js` | `buildCookie(name, value, maxAgeSeconds, options?)` — Secure cookie builder; `parseCookies(cookieHeader)` — Cookie header parser; `buildClearCookie(cookieName, hostname)` — Expiry cookie builder | pricing/*, booking/*, all session endpoints |
| `html.js` | `escapeHtml(str)`, `errorPageHtml(title, message, options?)` — HTML escaping + styled error page template with configurable back link | pricing/access, booking/access, questionnaire/access |
| `validation.js` | `EMAIL_REGEX` — RFC 5321 email validation regex (canonical, single source of truth); `UUID_REGEX`; `maskEmail(email)` | pricing/request-access, snapshot/book, booking/create-token, questionnaire/* |

---

## 26. Brand Discovery Questionnaire (v13.4)

Magic-link-gated client onboarding questionnaire at `/questionnaire`. Used after a project kicks off to capture the client's brand vision, audience, products, look/feel, website goals, and timeline. Admin triggers an invite; client receives a link; client fills out 8 steps (plus optional project-specific 9th step); auto-saves each field; on submit, admin gets a Pushover ping and a full HTML summary email.

### 26.1 Flow

1. Admin: `POST /api/questionnaire/create-token` with `X-Admin-Secret: $QUESTIONNAIRE_ADMIN_SECRET` and `{ projectId, clientEmail, clientName? }`. Endpoint generates a 32-byte token, stores its SHA-256 hash, and sends a Resend email with the magic link. Token TTL: **14 days**.
2. Client clicks link → `GET /api/questionnaire/access?token=...` atomically consumes the token, upserts a `questionnaire_sessions` row, sets `bb_questionnaire_session` cookie (30-day sliding window, HttpOnly, SameSite=Lax, Secure in prod, Domain=`.bertrandbrands.ca`), and 302s to `/questionnaire`.
3. `/questionnaire` calls `GET /api/questionnaire/check-access` → hydrates existing responses + resumes at saved `current_step`. If the project has an addendum, the addendum step (9) is rendered client-side from the definition in the response.
4. Every field change → debounced `POST /api/questionnaire/save-field` (1s). Validates field existence + value shape against the canonical schema. `"Saving…" → "Saved"` indicator surfaces success/failure.
5. Final step "Submit" → `POST /api/questionnaire/complete` → validates all required fields, marks `status='completed'`, fires Pushover (`source: 'questionnaire-completed'`) + sends HTML-table summary email to `QUESTIONNAIRE_ADMIN_EMAIL` (default `hello@bertrandgroup.ca`). Client is redirected to `/questionnaire-confirmed`.

### 26.2 Database tables (created by `initializeDatabase()` in `api/_lib/db.ts`)

- `questionnaire_projects` (id TEXT PK, name, addendum_key NULLABLE, created_at) — registry of projects that can issue questionnaires. Seeded with `('default', 'Default Project', NULL)`.
- `questionnaire_tokens` (id UUID, project_id FK, client_email, client_name, token_hash UNIQUE, expires_at, used_at, created_by, created_at).
- `questionnaire_sessions` (id UUID, project_id FK, client_email, client_name, status TEXT DEFAULT 'in_progress', current_step INT DEFAULT 1, responses JSONB, field_updated_at JSONB, expires_at, completed_at, created_at, updated_at).

JSONB for `responses` is the deliberate choice — a completed form has ~40 fields and auto-saves run rapidly. A per-field row shape would mean 40+ writes to finish a form and zero querying benefit. `jsonb_set()` gives us atomic partial updates; `field_updated_at` is a parallel JSONB that records per-field timestamps in a single row.

### 26.3 Schema module (single source of truth)

`src/lib/questionnaire-schema.ts` defines all 8 standard steps, every field's `key`/`label`/`hint`/`type`/`options`/`required`/`maxLength`/`maxSelect`, and helpers: `getFieldByKey`, `validateFieldValue`, `computeResumeStep`, `validateAllRequired`, `serializeResponsesAsHtmlTable`, `serializeResponsesAsPlainText`. Imported by both the Astro page (render) and the API endpoints (validate). Client never defines what's valid — the server always re-checks against this module.

### 26.4 Addendum system (project-specific step 9)

Each project can opt into an extra step via `questionnaire_projects.addendum_key`. Keys map to TypeScript files in `src/lib/questionnaire-addendums/<key>.ts`, each exporting a `QuestionnaireStep`. Registry lives in `src/lib/questionnaire-addendums/index.ts` (static imports — Vercel/Astro resolve these at build).

**To add a new project addendum:**
1. Create `src/lib/questionnaire-addendums/your-key.ts` exporting `{ addendum: QuestionnaireStep }`.
2. Register it in `src/lib/questionnaire-addendums/index.ts`.
3. Insert/update the `questionnaire_projects` row with `addendum_key = 'your-key'`.
4. Deploy. Any session created for that project from then on will see the extra step.

Currently registered: `hang-in-there` (placeholder content — replace before the first Hang In There client uses it).

### 26.5 API endpoints (all under `api/questionnaire/`)

| Endpoint | Method | Auth | Purpose |
|----------|--------|------|---------|
| `/api/questionnaire/create-token` | POST | `X-Admin-Secret` header (`QUESTIONNAIRE_ADMIN_SECRET`) | Generate magic link + email to client |
| `/api/questionnaire/access?token=...` | GET | Raw token in URL | Consume token, create/refresh session, set cookie, redirect to `/questionnaire` |
| `/api/questionnaire/check-access` | GET | `bb_questionnaire_session` cookie | Return session state + response hydration data + addendum step (if any) |
| `/api/questionnaire/save-field` | POST | Session cookie | Validate + JSONB-update a single field; refresh session expiry |
| `/api/questionnaire/complete` | POST | Session cookie | Mark completed, fire Pushover, send admin summary email |
| `/api/questionnaire/logout` | POST | Session cookie | Clear the cookie (DB row is preserved for future magic-link resume) |

### 26.6 Environment variables

- `QUESTIONNAIRE_ADMIN_SECRET` (required) — secret compared timing-safe against the `X-Admin-Secret` header. Separate from `BOOKING_ADMIN_SECRET` so either can be rotated without collateral.
- `QUESTIONNAIRE_ADMIN_EMAIL` (optional, default `hello@bertrandgroup.ca`) — where the completion summary email is delivered.
- Reuses: `POSTGRES_URL`, `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `PUSHOVER_USER_KEY`, `PUSHOVER_API_TOKEN`, `APP_URL`.

### 26.7 Rate limiting

- `create-token`: 10/min per IP (shared `createRateLimiter` helper).
- `access`: 10/min per IP.
- `save-field`: 120/min per **session** (not per IP — allows rapid typing, caps abuse).
- `complete`, `logout`, `check-access`: no additional rate limit (session cookie is itself a gate).

### 26.8 Triggering a questionnaire (admin workflow)

```bash
# Seed a project (one-time; 'default' is seeded automatically)
curl -X POST "$APP_URL/api/questionnaire/create-token" \
  -H "X-Admin-Secret: $QUESTIONNAIRE_ADMIN_SECRET" \
  -H "Content-Type: application/json" \
  -d '{
    "projectId": "default",
    "clientEmail": "client@example.com",
    "clientName": "Jane Doe",
    "createdBy": "scott"
  }'
```

Expected response: `{ "ok": true, "projectId": "default", "projectName": "Default Project", "expiresAt": "...", "emailSent": true }`.

To issue against a project with an addendum, first insert the project row (via `upsertQuestionnaireProject` helper or a direct SQL INSERT), then call the same endpoint with `projectId` set to that slug.

### 26.9 Deferred / future work (not in v13.4)

- Admin UI for listing/viewing/editing responses in this repo (target: `system-build`).
- PDF export of responses (target: `system-build` or Chromium print-to-PDF).
- Client-facing thank-you email on completion (optional v13.4.1 addition).
- Admin-editable addendum questions (would require a `questionnaire_addendum_fields` table + admin UI).
- Admin-side full list + filter across clients/projects (belongs in `system-build`).

---

## 27. V15 Visual Language Reset (DIRECTION — adopted Jun 12, 2026)

**Status: direction locked, nothing built.** V14 remains the deployed/operational truth of every section above. This section governs all V15 work. As each phase ships, fold its rules into the body sections (§5, §6, §22) and update the phase table here.

### 27.1 Thesis — One Studio, Two Lighting Conditions

V15 moves the brand from "dark digital-native site" to **a physical studio rendered in two states**:

- **Dark mode — the studio at night.** Light is additive: breathing spotlights, ambient glows, glass. This is today's system, kept as-is.
- **Light mode — the workshop in daylight.** Light is ambient: soft shadows, paper grain, material edges. **Not an inversion** — glows do not translate to light surfaces; depth comes from shadow and texture instead.

Strategic ground: clients are trades businesses — people who work in wood, metal, and conduit. Physical material in the visual language literalizes "foundations" and differentiates from the flat dark AI-studio look. Lineage: the ecosystem CLAUDE.md (§3.1 light tokens, §5 time-based theming) has specified light/time-aware theming since V4 and never rescinded it; V15 finally implements it properly. The v11.2.0-reaped graphite/light prototype is the cautionary precedent — it failed because it was bolt-on CSS, not token architecture.

### 27.2 The Three Moves

**Move 1 — Wordmark case: `BERTRAND BRANDS` → `Bertrand Brands`**
- Mixed case, Inter 500, near-zero tracking (the current 0.12em letterspacing is a caps-only convention; do not carry it over)
- Uppercase survives **only** in utility contexts: section eyebrows, scope chips, footer meta
- Test the pair against the dot-matrix B before locking; a Fraunces editorial variant is reserved for footer/intro moments, not the header
- This is Phase 1 — the first visible V15 change

**Move 2 — Dual theme (light + dark)**
- **Tokens-first.** Every color token becomes a light/dark pair in `tokens.css`. No bolt-on theme stylesheets, no ad hoc light values.
- §6.1 values are the dark half. Light starting palette: warm paper bg (~`#F7F4EE` range), elevated `#FFFDF8`, ink text (~`#1F1C18`), muted `#5C564E`
- **Light-mode accent ramp (AA on paper):** amber → `#B45309` (= existing `--accent-hover`, 4.7:1), violet → ~`#6D28D9`, blue `#2563EB` passes as-is. Tier identity is preserved; only luminance shifts.
- **Switching stack:** `prefers-color-scheme` respected first → manual toggle (persisted in `localStorage`) → time-of-day (Canada/Eastern) as the default only when no explicit preference exists
- §5.3's living-light hard rule applies to **dark mode only**. Light mode's equivalent: depth must come from material (grain, shadow, edge); any light-mode ambient motion must be even subtler than dark mode's

**Move 3 — Real textures (glass, paper, wood, metal)**
- **Texture is substrate, never wallpaper:** grain at 2–4% opacity, material reads at edges and moments, never behind body text
- **Materials get roles, not tiers** (amber/violet/blue keep coding the tiers):

| Material | Role |
|----------|------|
| Glass | Navigation chrome — keeps its current job |
| Paper grain | Light-mode surfaces |
| Wood | Editorial/human moments (About, case-study footnotes) |
| Brushed metal | Technical meta — hairlines, dividers (the chromatic role `--slate` plays today, materialized) |

- **Performance budget:** SVG turbulence noise + CSS gradients first; at most 1–2 small tiling AVIF/WebP textures; no photographic backgrounds; §5.3 mobile GPU rules unchanged

### 27.3 Phases & Gates

| Phase | Scope | Version | Status |
|-------|-------|---------|--------|
| 0 | `/v15-lab` direction page — wordmark treatments in the real header, light palette on a real section, textures at scale (noindex, unlinked; `/test-toggle` precedent) | — | **Built (Jun 12) — in review.** Six devices under the "Shop Drawings" concept: title-block hero, sheet index, Job Record 001 (real NCP exhibits, consent granted), drawing set, substrates, wordmark triptych; Day/Night token-pair toggle. Exhibits in `public/assets/v15-lab/` (raw JPEGs, lab only). Concept itself awaiting Scott's call. |
| 1 | Wordmark case change (headers, footers, intro animation) | 15.0.0 | Not started |
| 2 | Dual-theme token architecture; pilot on one sub-page, then homepage | 15.x | Not started |
| 3 | Texture layer (light mode first — paper grain is mostly a light-mode material) | 15.x | Not started |

**Pre-V15 gate — CLEARED in v14.1.0 (pending deploy):** mobile drawer (scrim 0.72, pill 0.92, nested Menu flattened to direct drawer links), desktop phone CTAs (real `tel:` anchors, aria-label fixed), `--text-subtle` body-size contrast failures (bumped to `--text-muted`), 44px touch targets (path CTAs, Details links, dropdown items). Identified in the Jun 2026 design critique; shipped as the first batch of the relaunch strategy alongside the NCP exhibits and About reorder.

### 27.4 What V15 Does NOT Change

- Service tiers, offers, pricing, intake architecture (§1.4, §16) — untouched
- Phone-first conversion strategy and Beside AI policy
- BRIGHTS, "Structure Reduces Anxiety," "if an effect is noticeable, it is wrong" — these now constrain *texture* too
- AI positioning rules (§1.6) and language standards (§23)
- The dot-matrix B logomark (pairing is re-tested, the mark itself stays)

---

**End of Instructions**
