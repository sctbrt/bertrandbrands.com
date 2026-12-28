/**
 * The case study PDF is printed from the case study page itself (npm run
 * web02:pdf), so the two always say the same thing. This stamp is how the
 * build knows the PDF is still current: it is worked out from every word and
 * picture the PDF uses. When the PDF is made, its stamp is saved in
 * pdf-stamp.json. If the copy in content.ts or a picture changes afterwards,
 * the stamps no longer match and the build stops until the PDF is made again.
 */
import { createHash } from 'node:crypto';
import { site, caseStudy, ncpImages } from './content';
import placed from './placed-images.json';
import saved from './pdf-stamp.json';

export function caseStudyStamp(): string {
  const used = {
    site: { name: site.name, place: site.place, email: site.email },
    caseStudy,
    ncpImages,
    placed,
  };
  return createHash('sha256').update(JSON.stringify(used)).digest('hex').slice(0, 16);
}

/** Stops the build (or warns while previewing) if the PDF is out of date. */
export function checkPdfCurrent(stamp: string): void {
  if (saved.stamp === stamp) return;
  const msg =
    '[web-02 PDF] The case study PDF is out of date: the words or pictures changed since it was made. ' +
    'Run npm run web02:pdf to make it again, then build.';
  if (import.meta.env.PROD) throw new Error(msg);
  /* Quiet while npm run web02:pdf is making the new one. */
  if (!process.env.WEB02_MAKING_PDF) console.warn(msg);
}
