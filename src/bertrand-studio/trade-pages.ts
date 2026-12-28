/**
 * The four trade pages: /websites-for-{trade}-sudbury.
 *
 * These are the pages people land on from a Google search like "websites for plumbers Sudbury",
 * so the headings use the words a buyer would type. Everything else is in Scott's own voice.
 *
 * Honesty rules (do not loosen):
 * - NCP Electrical is an electrical contractor. On the other three pages it is shown as a fellow
 *   Sudbury trade, never as a result for that trade.
 * - NCP had nothing online before. Never say their site replaced an older one.
 * - No prices, and no traffic or lead numbers.
 */
export interface TradePage {
  slug: string;
  /** Used for the quote form's ?trade= tag. */
  key: string;
  /** Plural, as it reads mid-sentence. */
  trade: string;
  /** Singular with its article: "an electrician". */
  one: string;
  title: string;
  description: string;
  h1: string;
  lede: string;
  points: { h: string; p: string }[];
  pages: string[];
  proofHeading: string;
  proof: string;
  closeHeading: string;
}

export const tradePages: TradePage[] = [
  {
    slug: 'websites-for-electricians-sudbury',
    key: 'electricians',
    trade: 'electricians',
    one: 'an electrician',
    title: 'Websites for electricians in Sudbury | Bertrand Studio',
    description: 'Website design for Sudbury electricians. Your services explained plainly, your licence up front and your number one tap away. Fixed quote, usually live in 3 to 4 weeks.',
    h1: 'Websites for electricians in Sudbury',
    lede: 'A website that says what kind of electrical work you do, shows you\u2019re licensed, and makes calling you one tap on a phone. I built one for NCP Electrical, and I can build yours.',
    points: [
      { h: 'It says what you do, job by job', p: 'Panel upgrades, EV chargers, renovations, service calls. Each one gets a plain explanation, so people call about the right job.' },
      { h: 'It shows you\u2019re the real thing', p: 'Your licence, your insurance and photos of your own work go where people look first. A homeowner wants to know that before anyone goes near the panel.' },
      { h: 'The number is always in reach', p: 'On a phone, your number is a button at the top of every screen. If you take emergency calls, that line comes first.' },
      { h: 'It\u2019s set up for local searches', p: 'Each service and each area you cover gets a page of its own, which is what Google looks for when someone nearby searches for it.' },
    ],
    pages: ['A homepage that says what you do in one line', 'A page for each main service', 'The areas you cover', 'About the business, with your licence and insurance', 'A short quote form that comes straight to you'],
    proofHeading: 'The one I built for NCP Electrical',
    proof: 'NCP is a family-run electrical contractor in Greater Sudbury. They had nothing online when I started. The site has been live since June 2026.',
    closeHeading: 'Run an electrical business in Sudbury? Call me',
  },
  {
    slug: 'websites-for-plumbers-sudbury',
    key: 'plumbers',
    trade: 'plumbers',
    one: 'a plumber',
    title: 'Websites for plumbers in Sudbury | Bertrand Studio',
    description: 'Website design for Sudbury plumbers. It names the problems you fix, shows where you work and puts your number one tap away. Fixed quote, usually live in 3 to 4 weeks.',
    h1: 'Websites for plumbers in Sudbury',
    lede: 'When someone has a leak, they call the first plumber who looks like they can fix it. Your website should say what you fix, show where you work, and put your number one tap away.',
    points: [
      { h: 'It names the problem they have', p: 'Leaks, drains, water heaters, renovations. Someone with water on the floor should see their problem on your site before they have to scroll.' },
      { h: 'Emergency calls come first', p: 'If you take after-hours calls, that number sits at the top of every screen. If you don\u2019t, the site says when you\u2019re open, so nobody is left guessing.' },
      { h: 'It shows where you work', p: 'The areas you cover are listed plainly. That saves you calls from two hours away, and it\u2019s what Google looks for in a local search.' },
      { h: 'A short form for jobs that can wait', p: 'For a renovation or a new water heater, people can send a few details and you call back when you\u2019re off the tools.' },
    ],
    pages: ['A homepage that says what you fix in one line', 'A page for each main service', 'Emergency and after-hours, if you offer it', 'The areas you cover', 'A short quote form that comes straight to you'],
    proofHeading: 'One I built for a fellow Sudbury trade',
    proof: 'NCP Electrical is an electrical contractor, not a plumber. I\u2019m showing it because the job is the same: a local trade whose customers call when something needs fixing. They had nothing online when I started.',
    closeHeading: 'Run a plumbing business in Sudbury? Call me',
  },
  {
    slug: 'websites-for-general-contractors-sudbury',
    key: 'general-contractors',
    trade: 'general contractors',
    one: 'a general contractor',
    title: 'Websites for general contractors in Sudbury | Bertrand Studio',
    description: 'Website design for Sudbury general contractors. Your finished work up front, how you run a job explained, and an easy way for homeowners to reach you. Fixed quote.',
    h1: 'Websites for general contractors in Sudbury',
    lede: 'A homeowner about to spend real money on a renovation wants to see your finished work first. Your website should show it, say how you run a job, and make it easy to start a conversation.',
    points: [
      { h: 'Your finished work, up front', p: 'Photos of real jobs, grouped the way customers think about them: kitchens, additions, basements, new builds.' },
      { h: 'It says how you run a job', p: 'What happens after the first call, who is on site, how changes get handled. It answers the worries people have before they ask.' },
      { h: 'It brings in the jobs you want', p: 'Saying plainly what you take on, and what you don\u2019t, means fewer calls about work that isn\u2019t yours.' },
      { h: 'An easy way to start', p: 'Your number at the top of every screen, and a short form for people who would rather send the details of their project first.' },
    ],
    pages: ['A homepage with your best finished work', 'A page for each kind of job you take on', 'How a job goes, from first call to final walk-through', 'About the business and the people on site', 'A short form for starting a project'],
    proofHeading: 'One I built for a fellow Sudbury trade',
    proof: 'NCP Electrical is an electrical contractor, not a general contractor. I\u2019m showing it because it\u2019s the same kind of business: a Sudbury trade that gets its work through referrals and reputation. They had nothing online when I started.',
    closeHeading: 'Run a contracting business in Sudbury? Call me',
  },
  {
    slug: 'websites-for-hvac-companies-sudbury',
    key: 'hvac',
    trade: 'HVAC companies',
    one: 'an HVAC company',
    title: 'Websites for HVAC companies in Sudbury | Bertrand Studio',
    description: 'Website design for Sudbury HVAC companies. Furnace, heat pump and AC work explained plainly, with your service number one tap away. Fixed quote, usually live in 3 to 4 weeks.',
    h1: 'Websites for HVAC companies in Sudbury',
    lede: 'When the furnace quits in January, nobody shops around for long. Your website should say what you service, show that you cover their area, and put your number one tap away.',
    points: [
      { h: 'It says what you install and service', p: 'Furnaces, heat pumps, air conditioning, maintenance plans. Each one gets a plain explanation, so people know to call you for it.' },
      { h: 'The no-heat call comes first', p: 'If you take emergency calls, that number sits at the top of every screen, on every page.' },
      { h: 'It shows where you go', p: 'Sudbury, the Valley, the outlying communities. Listing the areas you cover is what Google looks for in a local search.' },
      { h: 'It changes with the season', p: 'Furnace season and cooling season want different things up front. The site is built so swapping them is a small change.' },
    ],
    pages: ['A homepage that says what you service in one line', 'A page each for heating, cooling and maintenance', 'Emergency service, if you offer it', 'The areas you cover', 'A short form for booking a service call or a quote'],
    proofHeading: 'One I built for a fellow Sudbury trade',
    proof: 'NCP Electrical is an electrical contractor, not an HVAC company. I\u2019m showing it because the job is the same: a local trade whose customers call when something stops working. They had nothing online when I started.',
    closeHeading: 'Run an HVAC company in Sudbury? Call me',
  },
];

export function getTradePage(slug: string): TradePage {
  const found = tradePages.find((t) => t.slug === slug);
  if (!found) throw new Error(`Unknown trade page: ${slug}`);
  return found;
}
