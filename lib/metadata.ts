import type { Metadata } from "next";
import { SITE } from "@/content/site";
import type { Dictionary } from "@/locales";
import { LANGS, pathIn, type Lang } from "@/lib/i18n/config";

/**
 * The head of a page: its own title and description, its address in both
 * languages, and a preview that says the same thing. A page that is titled
 * after itself gets the name behind it (app/layout.tsx); the home page's
 * title is already complete.
 */
export function pageMetadata({
  lang,
  t,
  path,
  title,
  description,
  image,
  type = "website",
}: {
  lang: Lang;
  t: Dictionary;
  path: string;
  title: string;
  description: string;
  image?: { url: string; alt: string };
  type?: "website" | "article";
}): Metadata {
  const home = path === "/";
  const full = home ? title : `${title} · ${SITE.name}`;
  const picture = image ?? { url: "/og-image.jpg", alt: t.common.meta.imageAlt };
  return {
    title: { absolute: full },
    description,
    alternates: {
      canonical: pathIn(path, lang),
      languages: {
        ...Object.fromEntries(LANGS.map((l) => [l, pathIn(path, l)])),
        "x-default": path,
      },
    },
    openGraph: {
      type,
      title: full,
      description,
      url: pathIn(path, lang),
      siteName: SITE.name,
      locale: lang === "nl" ? "nl_NL" : "en_US",
      alternateLocale: lang === "nl" ? "en_US" : "nl_NL",
      images: [{ ...picture, width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image", title: full, description, images: [picture] },
  };
}
