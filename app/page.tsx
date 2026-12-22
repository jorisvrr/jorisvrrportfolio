import type { Metadata } from "next";
import { Scroll } from "@/components/site/Scroll";
import { Crosshair } from "@/components/site/Crosshair";
import { Weight } from "@/components/site/Weight";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Work } from "@/components/site/Work";
import { Focus } from "@/components/site/Focus";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { LanguageSync } from "@/lib/i18n/client";
import { getDictionary, getLang } from "@/lib/i18n/server";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, t } = await getDictionary();
  const { title, description } = t.common.meta;
  return pageMetadata({ lang, t, path: "/", title, description });
}

/**
 * One page, read from a light state into a dark one.
 *
 * Everything is server-rendered HTML, in the visitor's language. What says
 * something in two languages also runs on the client, so that switching
 * changes the words in place.
 *
 * The last stretch sits inside `.descent`, which is what carries the page's
 * visual system from day into night as it is scrolled.
 */
export default async function IndexPage() {
  return (
    <>
      <LanguageSync rendered={await getLang()} />
      <Nav />
      <main>
        <Hero />
        <About />
        <Work />
        <div className="descent">
          {/* The page turns here. It is deliberately empty: the change from
              the light world to the dark one happens while there is nothing
              to read, so it is watched rather than read through. */}
          <div className="fall" data-fall aria-hidden="true" />
          <Focus />
          <Contact />
          <Footer />
        </div>
      </main>
      <Scroll />
      <Crosshair />
      <Weight />
    </>
  );
}
