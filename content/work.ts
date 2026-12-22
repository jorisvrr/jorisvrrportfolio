/**
 * PROJECT MEDIA — what the site actually serves.
 *
 * Content names an image by its source in media/work/, without the extension.
 * scripts/encode-media.py writes the WebP variants and records in media.json
 * how large the source is and which variants exist; this turns a name into
 * the attributes of an <img>, and the browser picks the file.
 */
import manifest from "@/content/media.json";

type Known = { width: number; height: number; widths: number[] };
const IMAGES = manifest as Record<string, Known>;

/** An image that is named in the content but not supplied yet is not one. */
export const hasImage = (name?: string): name is string => Boolean(name && IMAGES[name]);

export const imageProps = (name: string | undefined, sizes: string) => {
  const m = name ? IMAGES[name] : undefined;
  if (!m) return null;
  const at = (w: number) => `/work/${name}-${w}.webp`;
  return {
    src: at(m.widths.find((w) => w >= 960) ?? m.widths[0]),
    srcSet: m.widths.map((w) => `${at(w)} ${w}w`).join(", "),
    sizes,
    width: m.width,
    height: m.height,
  };
};

/** The full measure of a case study. */
export const COLUMN = "(max-width: 900px) 100vw, min(1100px, 100vw - 120px)";
