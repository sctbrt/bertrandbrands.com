/**
 * Where the redesign lives. It previews under /web-02 until Gate 5 moves it
 * to the site root. At Gate 5, BASE becomes '' and every link follows.
 */
export const BASE = '/web-02';
export const home = BASE || '/';

/**
 * Turns a content href into a real one. '#gap' is a homepage section,
 * '/work' is a page of the redesign, anything else (mailto, https) passes
 * through untouched. Content stays written as if the site were at the root.
 */
export function link(href: string): string {
  if (href.startsWith('#')) return `${home}${href}`;
  if (href.startsWith('/')) return `${BASE}${href}`;
  return href;
}

/** The case study PDF: where it is served, and the name it downloads as. */
export const caseStudyPdf = {
  href: '/work/ncp-electrical.pdf',
  fileName: 'bertrand-brands-ncp-electrical-case-study.pdf',
};
