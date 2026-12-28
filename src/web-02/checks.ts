/**
 * Build checks for the BB-Web-02 copy (Addendum A, privacy rules and client
 * labelling). Each check throws, which stops the build with a plain message
 * saying what to fix and where. The image files have their own check in
 * scripts/web-02-privacy.mjs.
 *
 * These catch what a pattern can catch: money, phone numbers, emails, job or
 * quote numbers, street addresses. Names and faces cannot be caught this way,
 * so Claude still reads every line and looks at every image by eye.
 */

const RULES: { name: string; test: RegExp }[] = [
  { name: 'a dollar amount', test: /\$\s?\d/ },
  { name: 'an amount in a currency', test: /\d\s?(CAD|USD)\b/i },
  { name: 'an hourly rate', test: /\d\s?(\/|per\s)\s?(hr|hour)\b/i },
  { name: 'a percentage, which could be a markup', test: /\d\s?%/ },
  { name: 'a phone number', test: /\(?\b\d{3}\)?[\s.-]?\d{3}[\s.-]\d{4}\b/ },
  { name: 'an email address', test: /[\w.+-]+@[\w-]+\.[a-z]{2,}/i },
  { name: 'a job, quote or invoice number', test: /\b(job|quote|invoice|work order|po)\s*(no\.?|number|#)?\s*#?\d{2,}|#\s?\d{2,}/i },
  {
    name: 'a street address',
    test: /\b\d{1,5}\s+([A-Z][a-z]+\s){1,3}(Street|St|Road|Rd|Avenue|Ave|Drive|Dr|Boulevard|Blvd|Lane|Ln|Crescent|Cres|Court|Ct|Way|Highway|Hwy)\b/,
  },
];

function walk(value: unknown, path: string, hits: string[]): void {
  if (typeof value === 'string') {
    for (const rule of RULES) {
      if (rule.test.test(value)) hits.push(`  ${path} looks like it holds ${rule.name}: "${value}"`);
    }
  } else if (Array.isArray(value)) {
    value.forEach((item, i) => walk(item, `${path}[${i}]`, hits));
  } else if (value && typeof value === 'object') {
    for (const [key, item] of Object.entries(value)) walk(item, `${path}.${key}`, hits);
  }
}

/** Stops the build if any text under `value` looks like a private NCP detail. */
export function checkPrivate(label: string, value: unknown): void {
  const hits: string[] = [];
  walk(value, label, hits);
  if (hits.length) {
    throw new Error(
      `[web-02 privacy] Nothing about NCP's customers, staff or money may appear on the site.\n` +
        `Fix these lines in src/web-02/content.ts:\n${hits.join('\n')}`,
    );
  }
}

/**
 * The only work that may be labelled as client work. Add a slug here only
 * when a second real client has approved being shown.
 */
const CLIENT_SLUGS = ['ncp-electrical'];

/** Stops the build if anything other than NCP is tagged as client work. */
export function checkClientTags(cards: { slug: string; name: string; tag: string }[]): void {
  const wrong = cards.filter((c) => c.tag === 'Client' && !CLIENT_SLUGS.includes(c.slug));
  if (wrong.length) {
    throw new Error(
      `[web-02] Only NCP Electrical may be tagged Client. Tag these Concept or In-house instead: ` +
        wrong.map((c) => c.name).join(', '),
    );
  }
}
