import type { Metadata, Viewport } from "next";
import { SITE, SOCIALS } from "@/content/site";
import { SkipLink } from "@/components/site/SkipLink";
import { LanguageProvider } from "@/lib/i18n/client";
import { getDictionary } from "@/lib/i18n/server";
import type { Lang } from "@/lib/i18n/config";
import type { Dictionary } from "@/locales";
import { display, mono, sans } from "./fonts";
import "./globals.css";

// Icons come from the file conventions in app/: favicon.ico, icon.png and
// apple-icon.png, all cut from the supplied logo. The social preview is
// public/og-image.jpg: the hero itself, at 1200 x 630. Titles, descriptions
// and previews are each page's own (lib/metadata.ts).
export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDictionary();
  const m = t.common.meta;
  return {
    metadataBase: new URL(SITE.origin),
    title: { default: m.title, template: `%s · ${SITE.name}` },
    description: m.description,
    keywords: m.keywords,
    authors: [{ name: SITE.name, url: SITE.origin }],
    creator: SITE.name,
    publisher: SITE.name,
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

/**
 * Structured data: the site and the person it belongs to, said once and
 * only with what the page itself says. A student, of HBO-ICT, at one school,
 * who went to another before it; no job title and no employer.
 */
const PERSON_ID = `${SITE.origin}/#person`;
const structured = (lang: Lang, t: Dictionary) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE.origin}/#website`,
      url: SITE.origin,
      name: SITE.name,
      description: t.common.meta.description,
      inLanguage: lang,
      author: { "@id": PERSON_ID },
      publisher: { "@id": PERSON_ID },
    },
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: SITE.name,
      url: SITE.origin,
      email: `mailto:${SITE.email}`,
      image: `${SITE.origin}/portrait-820.webp`,
      description: t.common.meta.person,
      affiliation: { "@type": "CollegeOrUniversity", name: SITE.education.school[lang] },
      alumniOf: { "@type": "EducationalOrganization", name: SITE.education.before },
      address: { "@type": "PostalAddress", addressLocality: SITE.locality, addressCountry: "NL" },
      knowsAbout: t.common.meta.knowsAbout,
      sameAs: SOCIALS.filter((s) => s.id !== "youtube").map((s) => s.href),
    },
  ],
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f2f1ed" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a09" },
  ],
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const { lang, t } = await getDictionary();
  return (
    <html lang={lang} className={`${sans.variable} ${display.variable} ${mono.variable}`}>
      <body>
        {/* Nothing here that is not already on the page. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structured(lang, t)) }}
        />
        <LanguageProvider initial={lang}>
          <SkipLink />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
