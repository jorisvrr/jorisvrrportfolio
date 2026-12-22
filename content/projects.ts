import type { Dictionary } from "@/locales";
import { entryOf } from "@/content/registry";
import { DRAFTS } from "@/content/drafts";

/**
 * PROJECTS — what a case study is made of.
 *
 * Three places, each with one job: content/registry.ts decides what is
 * published and in which order, this file holds what is the same in every
 * language (links, technologies, images), and locales/<lang>/ holds what is
 * said. `projectIn` puts them together.
 *
 * TWO RULES HOLD IT TOGETHER:
 *
 * 1. Everything beyond the identity of a project is OPTIONAL. What is absent
 *    is omitted by every surface, never replaced by a guess, a dash or a
 *    filler line, so two projects can have completely different case studies.
 *
 * 2. Nothing here may be invented. MODUS is read off its running site,
 *    Circles comes from its own project records.
 */

export type Media = {
  /** the name of the source in media/work/, without its extension */
  src: string;
  alt: string;
  caption?: string;
  /** generated stand-in, not the real project: the interface says so */
  isPlaceholder?: boolean;
};

/** A few images that belong to one moment in the product, and what it is. */
export type Sequence = {
  id: string;
  title: string;
  body: string;
  /** phones stand side by side; wide ones take the full measure */
  layout: "phones" | "wide";
  shots: Media[];
};

/* ---- case-study sections. Every one optional; absent = the section is not
       rendered at all, for that project. ---------------------------------- */

export type ArchitectureNode = { id: string; label: string; kind?: "client" | "service" | "data" | "external"; note?: string };
export type ArchitectureEdge = { from: string; to: string; label?: string };
export type Architecture = { nodes: ArchitectureNode[]; edges: ArchitectureEdge[]; note?: string };

export type Entity = { name: string; fields?: string[]; note?: string };
export type Relation = { from: string; to: string; kind: "1-1" | "1-n" | "n-n"; note?: string };
export type DatabaseModel = { entities: Entity[]; relations?: Relation[]; note?: string };

/** The engineering thinking, not a list of technologies. */
export type Decision = {
  id: string;
  area: string;
  problem: string;
  decision: string;
  implementation?: string;
  result?: string;
};

export type CodeExample = {
  filename: string;
  language: string;
  code: string;
  /** 1-indexed lines to mark */
  highlight?: number[];
  note?: string;
};

export type Challenge = {
  title: string;
  problem: string;
  approach?: string;
  wrong?: string;
  solution?: string;
  learned?: string;
};

/** Measured, with where the number comes from. Never estimated. */
export type Metric = { label: string; value: string; source: string };

export type SectionId =
  | "context" | "problem" | "requirements" | "architecture" | "data"
  | "decisions" | "code" | "product" | "challenges" | "result";

/** Everything a project says, and so everything a locale file provides. */
export type ProjectText = {
  subtitle?: string;
  /** "Full-stack application", "Client website" — what kind of thing it is */
  type: string;
  role?: string[];
  year?: string;
  /** what the link to the live project is called, when "Live site" is vague */
  live?: string;
  heroAlt?: string;
  /** a section that goes by another name in this project */
  labels?: Partial<Record<SectionId, string>>;

  context?: string[];
  problems?: { title: string; body: string; media?: Media }[];
  requirements?: { functional?: string[]; nonFunctional?: string[] };
  architecture?: Architecture;
  database?: DatabaseModel;
  decisionsIntro?: string[];
  engineeringDecisions?: Decision[];
  codeExamples?: CodeExample[];
  product?: { body?: string[]; media?: Media[]; sequences?: Sequence[] };
  challenges?: Challenge[];
  result?: { body?: string[]; metrics?: Metric[]; media?: Media[]; link?: string };

  seo?: { title?: string; description?: string; keywords?: string[] };
};

/** What is true of a project in any language. */
export type ProjectFacts = {
  slug: string;
  title: string;
  technologies?: string[];
  liveUrl?: string;
  githubUrl?: string;
  /** an image name; what it shows is said by `heroAlt` */
  hero?: string;
  /** the social preview: a real JPEG, 1200 x 630, in public/ */
  ogImage?: string;
};

export type Project = ProjectFacts & ProjectText & {
  heroMedia?: Media;
  /**
   * The case study exists for development only: it exercises the section
   * components, and production behaves as though it were absent.
   */
  devOnly?: boolean;
};

/* ------------------------------------------------------------------ data */

const FACTS: ProjectFacts[] = [
  {
    slug: "circles",
    title: "Circles",
    technologies: [
      "Next.js 16", "React", "TypeScript", "PostgreSQL", "Supabase",
      "Realtime", "Resend", "Web Push", "Vercel", "Playwright",
    ],
    liveUrl: "https://joincircles.vip",
    hero: "circles-public-desktop",
    ogImage: "/work/circles-og.jpg",
  },
  {
    slug: "modus",
    title: "MODUS",
    technologies: ["TypeScript", "React", "Next.js", "Vercel"],
    liveUrl: "https://www.withmodus.co",
    hero: "modus-home",
    ogImage: "/work/modus-og.jpg",
  },
];

/** A project as it reads in one language. */
export function projectIn(t: Dictionary, slug: string): Project | null {
  const facts = FACTS.find((f) => f.slug === slug);
  const text = (t.projects as Record<string, ProjectText>)[slug];
  if (facts && text) {
    return {
      ...facts,
      ...text,
      heroMedia: facts.hero ? { src: facts.hero, alt: text.heroAlt ?? "" } : undefined,
    };
  }
  return DRAFTS.find((d) => d.slug === slug) ?? null;
}

/**
 * Whether an address has something to show. A draft only does in
 * development, and only when it has a development case study.
 */
export const hasPage = (slug: string) => {
  const entry = entryOf(slug);
  if (!entry) return false;
  if (entry.status !== "draft") return true;
  return process.env.NODE_ENV !== "production" && Boolean(DRAFTS.find((d) => d.slug === slug)?.devOnly);
};
