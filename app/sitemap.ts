import type { MetadataRoute } from "next";
import { PUBLISHED, routeOf } from "@/content/registry";
import { SITE } from "@/content/site";
import { LANGS, pathIn } from "@/lib/i18n/config";

/**
 * The home page, the contact page, and every project that is published
 * (content/registry.ts), each with its address in both languages. An
 * archived page keeps working but is not offered here.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const at = (path: string) => SITE.origin + path;
  const page = (path: string, changeFrequency: "monthly" | "yearly", priority: number) => ({
    url: at(path),
    lastModified: now,
    changeFrequency,
    priority,
    alternates: { languages: Object.fromEntries(LANGS.map((l) => [l, at(pathIn(path, l))])) },
  });
  return [
    page("/", "monthly", 1),
    page("/contact", "yearly", 0.7),
    ...PUBLISHED.map((e) => page(routeOf(e), "monthly", 0.8)),
  ];
}
