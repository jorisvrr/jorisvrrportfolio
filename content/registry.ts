/**
 * THE PROJECT REGISTRY — the one place that decides what is published.
 *
 * The home page, the "More work" at the end of a page, the routes and the
 * sitemap all read this list. Nothing else keeps an order or a status.
 *
 *   published  has a page, may be featured, recommended and in the sitemap
 *   archived   keeps its page at its address, and is offered nowhere
 *   draft      has no page yet; its address goes back to the home page
 */
export type Status = "published" | "archived" | "draft";

export type Entry = {
  slug: string;
  title: string;
  /** a case study, or the collection of smaller websites */
  kind: "case" | "collection";
  status: Status;
  /** the position on the home page; absent = not featured */
  featured?: number;
  /** what the preview is made of, by image name (content/media.json) */
  cover?: { base: string; over?: string; layout: "single" | "pair" | "device" };
  /** an address that may run on top of the preview (components/site/WorkLive) */
  live?: string;
};

export const REGISTRY: Entry[] = [
  {
    slug: "circles",
    title: "Circles",
    kind: "case",
    status: "published",
    featured: 1,
    // the public site, with the member platform on a phone in front of it
    cover: { base: "circles-public-desktop", over: "circles-today-mobile", layout: "device" },
  },
  {
    slug: "web-collection",
    title: "Web Collection",
    kind: "collection",
    status: "published",
    featured: 2,
    cover: { base: "bebo-home-desktop", over: "bagel-home-desktop", layout: "pair" },
  },
  {
    // To feature it again: "published", a `featured` position, nothing else.
    slug: "modus",
    title: "MODUS",
    kind: "case",
    status: "archived",
    cover: { base: "modus-home", layout: "single" },
    live: "https://www.withmodus.co/?embed=1",
  },
  { slug: "jorisvrr", title: "jorisvrr.com", kind: "case", status: "draft" },
  { slug: "java-backend", title: "Java / Backend", kind: "case", status: "draft" },
];

export const routeOf = (e: Entry) => `/work/${e.slug}`;
export const entryOf = (slug: string) => REGISTRY.find((e) => e.slug === slug);

export const PUBLISHED = REGISTRY.filter((e) => e.status === "published");
export const FEATURED = PUBLISHED.filter((e) => e.featured).sort((a, b) => a.featured! - b.featured!);

/** "01", from the position on the home page; nothing for what is not on it. */
export const numberOf = (slug: string) => {
  const i = FEATURED.findIndex((e) => e.slug === slug);
  return i < 0 ? null : String(i + 1).padStart(2, "0");
};

/** What to look at next: the featured entry after this one, going round, and
 *  never the page itself. From an archived page, the first one. */
export const nextAfter = (slug: string): Entry | null => {
  const i = FEATURED.findIndex((e) => e.slug === slug);
  const next = FEATURED[(i + 1) % FEATURED.length];
  return next && next.slug !== slug ? next : null;
};
