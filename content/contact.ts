/**
 * THE CHANNELS — how to reach me, the same in every language. What they are
 * called is in locales/<lang>/home.ts, under `channels`.
 */
import { CONTACT_DETAILS, SITE, SOCIALS } from "@/content/site";

const social = (id: string) => SOCIALS.find((s) => s.id === id)!.href;

export const CHANNELS = [
  { id: "email", value: SITE.email, href: `mailto:${SITE.email}` },
  { id: "phone", value: CONTACT_DETAILS.phone.value, href: CONTACT_DETAILS.phone.href },
  { id: "linkedin", value: "in/jorisvnrijn", href: social("linkedin") },
  { id: "instagram", value: "@jorisvrr", href: social("instagram") },
] as const;

/** The subjects of the form, by the value it works with. */
export const TOPICS = ["projects", "design", "creative", "business", "opportunities", "other"] as const;
export type Topic = (typeof TOPICS)[number];
