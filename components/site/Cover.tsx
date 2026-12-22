import type { Entry } from "@/content/registry";
import { hasImage, imageProps } from "@/content/work";

/**
 * THE PREVIEW of a project: one screenshot, or two that belong together.
 *
 *   single  the image, at its own proportions
 *   pair    two websites, one standing in front of the other
 *   device  a website, with the same product on a phone in front of it
 *
 * A second image that has not been supplied yet is not missed: the preview
 * is then simply the first one. Used on the home page (twice: once as the
 * photograph, once inverted inside the lens) and at the end of a project.
 */
export function Cover({ cover, alt, sizes, eager }: { cover: Entry["cover"]; alt: string; sizes: string; eager?: boolean }) {
  if (!cover) return null;
  const base = imageProps(cover.base, sizes);
  if (!base) return null;
  const over = cover.layout !== "single" && hasImage(cover.over) ? imageProps(cover.over, sizes) : null;
  const how = { loading: eager ? undefined : ("lazy" as const), decoding: "async" as const, draggable: false };
  return (
    <span className="cover" data-layout={over ? cover.layout : "single"}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="cover__base" {...base} {...how} alt={alt} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {over ? <img className="cover__over" {...over} {...how} alt="" /> : null}
    </span>
  );
}
