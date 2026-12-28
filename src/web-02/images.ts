/**
 * Which NCP images are on the site. placed-images.json is written by the
 * image script (npm run web02:images) and never edited by hand. An image
 * code missing from it renders as a labelled grey box.
 */
import placedJson from './placed-images.json';

export interface PlacedImage {
  /** Served path without the width and extension, e.g. /assets/work/ncp-electrical/ncp-hero */
  base: string;
  /** Widths written, smallest first. Each has a .webp and a .jpg. */
  widths: number[];
  width: number;
  height: number;
}

const placed = placedJson as Record<string, PlacedImage | undefined>;

export function placedImage(code: string): PlacedImage | undefined {
  return placed[code];
}

/** The largest JPEG of an image, for the social share card. */
export function largestJpg(code: string): string | undefined {
  const img = placed[code];
  return img ? `${img.base}-${img.widths[img.widths.length - 1]}.jpg` : undefined;
}
