/**
 * THE FRAME: the hero and the footer.
 *
 * These two are English in every language, on purpose: they are the identity
 * of the site rather than something it explains, and both carry lang="en".
 * Everything else the site says lives in locales/<lang>/.
 */

import { SITE } from "@/content/site";

export const IDENTITY = {
  name: SITE.name,
  first: "Joris",
  last: "van Rijn",
  /** what the site is about, in a few words */
  discipline: "Technology, design & business",
  /** what I am, plainly: a student, of one thing, without a specialisation */
  role: "HBO-ICT student",
  school: "The Hague University of Applied Sciences",
  location: "Leiderdorp / NL",
  /** the hero's bottom-right system status */
  status: "Open to new projects",
  email: SITE.email,
  domain: SITE.domain,
} as const;

/**
 * The lines that run across the hero. They are the hero — not a heading
 * inside it — so there are five of them and they divide the whole height
 * between them, running in alternating directions at different speeds.
 *
 * What the work spans, from building it to what it is for.
 */
export const HERO_LINES = [
  { text: "SOFTWARE DEVELOPMENT", dir: 1 },
  { text: "WEB DESIGN & DEVELOPMENT", dir: -1 },
  { text: "VISUAL DESIGN", dir: 1 },
  { text: "BRANDING & CREATIVE DIRECTION", dir: -1 },
  { text: "BUSINESS × TECHNOLOGY", dir: 1 },
] as const;

export const FOOTER = {
  lines: ["Let's", "make", "something."],
  year: "2026",
} as const;
