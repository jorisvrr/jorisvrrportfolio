import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { CaseStudy } from "@/components/case/CaseStudy";
import { Collection } from "@/components/case/Collection";
import { hasPage, projectIn } from "@/content/projects";
import { entryOf } from "@/content/registry";
import { LanguageSync } from "@/lib/i18n/client";
import { getDictionary, getLang } from "@/lib/i18n/server";
import { pageMetadata } from "@/lib/metadata";

/**
 * /work/[slug] — one route for every entry in content/registry.ts: a case
 * study, or the collection of smaller websites. An address that is not in
 * the registry does not exist. A draft has no page yet, and goes back to the
 * home page rather than showing an empty one.
 */
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { lang, t } = await getDictionary();
  const entry = entryOf(slug);
  if (!entry) return { title: t.common.notFound.metaTitle, robots: { index: false, follow: true } };
  if (!hasPage(slug)) return { robots: { index: false, follow: true } };

  const page = { lang, t, path: `/work/${slug}`, type: "article" as const };
  if (entry.kind === "collection") {
    return pageMetadata({
      ...page,
      ...t.work.collection.seo,
      image: { url: "/work/web-collection-og.jpg", alt: t.home.work.items[slug].alt },
    });
  }
  const p = projectIn(t, slug)!;
  return {
    ...pageMetadata({
      ...page,
      title: p.seo?.title ?? p.title,
      description: p.seo?.description ?? p.context?.[0] ?? p.type,
      image: p.ogImage ? { url: p.ogImage, alt: p.heroMedia?.alt ?? p.title } : undefined,
    }),
    // Development case studies exist to test the sections, not to be indexed.
    ...(p.devOnly ? { robots: { index: false, follow: false } } : {}),
  };
}

export default async function WorkPage({ params }: Props) {
  const { slug } = await params;
  const entry = entryOf(slug);
  if (!entry) notFound();
  if (!hasPage(slug)) redirect("/");
  return (
    <main className="case-route">
      <LanguageSync rendered={await getLang()} />
      {entry.kind === "collection" ? <Collection slug={slug} /> : <CaseStudy slug={slug} />}
    </main>
  );
}
